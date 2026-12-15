/* ==========================================
   PERPUS.ORG - ENGINE BUKU KERTAS 3D (TERHUBUNG DATA.JS)
   Mendukung 35 Buku / 14 Kategori, Drag Lembar Real-Time, & Bookmark Otomatis
========================================== */

(function () {
    "use strict";

    const PROGRESS_KEY = "perpusBookProgress";
    const ORIGINAL_IDS = new Set([9, 28, 30, 31, 32, 33]);

    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text || "";
        return div.innerHTML;
    }

    function loadProgressMap() {
        try {
            return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}") || {};
        } catch (err) {
            return {};
        }
    }

    function saveProgress(bookId, sheetIndex) {
        try {
            const map = loadProgressMap();
            map[String(bookId)] = sheetIndex;
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
        } catch (err) {
            // Abaikan bila storage tidak tersedia
        }
    }

    function playPaperSound(enabled) {
        if (!enabled) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const duration = 0.16;
            const bufferSize = Math.floor(ctx.sampleRate * duration);
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);

            for (let i = 0; i < bufferSize; i++) {
                const t = i / bufferSize;
                const env = Math.sin(t * Math.PI) * (1 - t * 0.35);
                data[i] = (Math.random() * 2 - 1) * env * 0.14;
            }

            const noise = ctx.createBufferSource();
            noise.buffer = buffer;

            const filter = ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.setValueAtTime(1400, ctx.currentTime);
            filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + duration);
            filter.Q.value = 0.9;

            const gain = ctx.createGain();
            gain.gain.value = 0.24;

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            noise.start();
            noise.onended = () => ctx.close().catch(() => {});
        } catch (err) {
            // Abaikan bila browser membatasi audio
        }
    }

    /* Gabungkan metadata dari data.js dengan isi buku dari book-content.js */
    function resolveBookData(catalogBook) {
        const themes = window.COVER_COLOR_THEMES || {};
        const byId = (window.BOOK_BY_ID || {})[catalogBook.id] || null;
        const catPack = (window.CATEGORY_BOOKS || {})[catalogBook.category]
            || (window.CATEGORY_BOOKS || {})["Pengembangan Diri"];

        const isOriginal = ORIGINAL_IDS.has(Number(catalogBook.id));
        const rawPages = byId && byId.pages
            ? byId.pages
            : (catPack && typeof catPack.buildPages === "function" ? catPack.buildPages(catalogBook) : []);

        const toc = rawPages.map((p, idx) => ({
            label: p.chapterTag || `Bagian ${idx + 1}`,
            title: p.heading || p.runningTitle || `Halaman ${idx + 1}`,
            pageIndex: idx + 3
        }));

        const paddedId = String(catalogBook.id).padStart(4, "0");

        return {
            id: catalogBook.id,
            category: catalogBook.category,
            title: catalogBook.title,
            subtitle: (byId && byId.subtitle) || (catPack && catPack.subtitle) || `Bacaan ${catalogBook.category}`,
            author: catalogBook.author,
            publisher: "Perpus.org Press",
            city: "Indonesia",
            year: String(new Date().getFullYear()),
            edition: (byId && byId.edition) || (isOriginal ? "Edisi Orisinal Gratis" : "Edisi Pengantar & Ringkasan"),
            sizeSpec: "14 × 21 cm",
            isbn: (byId && byId.isbn) || `978-623-00-${paddedId}-${catalogBook.id % 10}`,
            coverTheme: themes[catalogBook.color] || themes.sage,
            emblemSvg: (catPack && catPack.emblemSvg) || "",
            blurb: catalogBook.description,
            endorsement: `“${catalogBook.review}”`,
            endorsementBy: `— Pembaca Perpus.org (★ ${Number(catalogBook.rating).toFixed(1)})`,
            isOriginal,
            toc,
            pages: rawPages
        };
    }

    function getActiveCatalogBook(overrideId) {
        const books = window.BOOKS || [];
        if (!books.length) return null;

        if (overrideId !== undefined && overrideId !== null) {
            const match = books.find((b) => String(b.id) === String(overrideId));
            if (match) return match;
        }

        const params = new URLSearchParams(window.location.search);
        const paramId = params.get("id");
        if (paramId) {
            const match = books.find((b) => String(b.id) === String(paramId));
            if (match) return match;
        }

        const paramCategory = (params.get("category") || params.get("kategori") || "").trim().toLowerCase();
        if (paramCategory) {
            const match = books.find((b) => b.category.toLowerCase() === paramCategory);
            if (match) return match;
        }

        return books.find((b) => b.id === 9) || books[0];
    }

    function renderFrontCover(book) {
        return `
            <div class="real-cover-frame">
                <div>
                    <div class="cover-kicker">${escapeHtml(book.category)}</div>
                </div>
                <div>
                    <div class="cover-emblem" aria-hidden="true">${book.emblemSvg}</div>
                    <h2 class="cover-main-title">${escapeHtml(book.title)}</h2>
                    <p class="cover-subtitle">${escapeHtml(book.subtitle)}</p>
                    <div class="cover-divider"></div>
                    <p class="cover-author-name">${escapeHtml(book.author)}</p>
                </div>
                <div class="cover-bottom-bar">
                    <button type="button" class="cover-open-cta" data-action="open-book">
                        Buka Buku &rarr;
                    </button>
                    <span class="cover-publisher">${escapeHtml(book.publisher)}</span>
                </div>
            </div>
        `;
    }

    function renderBackCover(book) {
        return `
            <div class="back-cover-frame">
                <div>
                    <div class="cover-kicker">${escapeHtml(book.category)} &bull; ${escapeHtml(book.sizeSpec)}</div>
                    <p class="back-cover-blurb">${escapeHtml(book.blurb)}</p>
                    <blockquote class="back-cover-quote">
                        ${escapeHtml(book.endorsement)}
                        <small>${escapeHtml(book.endorsementBy)}</small>
                    </blockquote>
                </div>
                <div class="back-cover-footer">
                    <div>
                        <button type="button" class="cover-open-cta" data-action="restart-book">
                            &larr; Baca Ulang
                        </button>
                    </div>
                    <div class="isbn-box" aria-label="ISBN ${escapeHtml(book.isbn)}">
                        <div class="isbn-bars"></div>
                        <span>ISBN ${escapeHtml(book.isbn)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    function renderEndpaper(book, isBack) {
        if (isBack) {
            return `
                <div class="ex-libris-plate">
                    <small>AKHIR BACAAN</small>
                    <h3>Terima Kasih Telah Membaca</h3>
                    <p>Tarik atau klik halaman ini untuk menutup sampul belakang buku.</p>
                </div>
            `;
        }
        return `
            <div class="ex-libris-plate">
                <small>EX LIBRIS &bull; PERPUS.ORG</small>
                <h3>${escapeHtml(book.title)}</h3>
                <p>${escapeHtml(book.edition)} &bull; ${escapeHtml(book.sizeSpec)}<br>Karya ${escapeHtml(book.author)}</p>
            </div>
        `;
    }

    function buildInnerPages(book) {
        const inner = [];

        inner.push({
            html: `
                <div class="book-page-inner">
                    <div class="inner-title-page">
                        <span class="book-chapter-tag">${escapeHtml(book.category)}</span>
                        <div>
                            <h1>${escapeHtml(book.title)}</h1>
                            <p>${escapeHtml(book.subtitle)}</p>
                            <div class="cover-divider"></div>
                            <strong style="font-size:13px;letter-spacing:1.4px;text-transform:uppercase;">
                                ${escapeHtml(book.author)}
                            </strong>
                        </div>
                        <div style="font-size:10px;letter-spacing:1.8px;text-transform:uppercase;color:var(--paper-muted);">
                            ${escapeHtml(book.publisher)} &bull; ${escapeHtml(book.year)}
                        </div>
                    </div>
                </div>
            `
        });

        const notice = book.isOriginal
            ? "Edisi baca digital orisinal yang ditulis khusus untuk koleksi gratis Perpus.org."
            : "Edisi ini menyajikan ringkasan dan panduan refleksi orisinal untuk mengenal tema buku sebelum membaca karya terbitan lengkapnya.";

        inner.push({
            html: `
                <div class="book-page-inner">
                    <div class="book-running-head">
                        <span>INFORMASI BUKU</span>
                        <span>KOLOFON</span>
                    </div>
                    <div class="colophon-box">
                        <p><strong>${escapeHtml(book.title)}</strong><br>${escapeHtml(book.subtitle)}</p>
                        <p>Penulis: ${escapeHtml(book.author)}<br>
                        Kategori: ${escapeHtml(book.category)}<br>
                        Penerbit: ${escapeHtml(book.publisher)}, ${escapeHtml(book.city)}<br>
                        Edisi: ${escapeHtml(book.edition)}, ${escapeHtml(book.year)}<br>
                        Ukuran Standar: ${escapeHtml(book.sizeSpec)}<br>
                        ISBN: ${escapeHtml(book.isbn)}</p>
                        <p>${escapeHtml(notice)}</p>
                    </div>
                    <div class="book-page-footer">
                        <span>${escapeHtml(book.publisher)}</span>
                        <span class="book-page-num">ii</span>
                    </div>
                </div>
            `
        });

        const tocHtml = book.toc
            .map((item) => {
                const displayPage = item.pageIndex - 2;
                return `
                    <li>
                        <button type="button" class="toc-item" data-goto-page="${item.pageIndex}">
                            <span>
                                <small>${escapeHtml(item.label)}</small>
                                ${escapeHtml(item.title)}
                            </span>
                            <span class="toc-page-num">${displayPage}</span>
                        </button>
                    </li>
                `;
            })
            .join("");

        inner.push({
            html: `
                <div class="book-page-inner">
                    <div class="book-running-head">
                        <span>${escapeHtml(book.title)}</span>
                        <span>DAFTAR ISI</span>
                    </div>
                    <div class="book-page-content">
                        <span class="book-chapter-tag">NAVIGASI BAB</span>
                        <h2>Daftar Isi</h2>
                        <ul class="toc-list">${tocHtml}</ul>
                    </div>
                    <div class="book-page-footer">
                        <span>Klik judul bab untuk melompat</span>
                        <span class="book-page-num">iii</span>
                    </div>
                </div>
            `
        });

        book.pages.forEach((p, idx) => {
            inner.push({
                html: `
                    <div class="book-page-inner">
                        <div class="book-running-head">
                            <span>${escapeHtml(book.title)}</span>
                            <span>${escapeHtml(p.runningTitle)}</span>
                        </div>
                        <div class="book-page-content">
                            ${p.chapterTag ? `<span class="book-chapter-tag">${escapeHtml(p.chapterTag)}</span>` : ""}
                            ${p.heading ? `<h2>${escapeHtml(p.heading)}</h2>` : ""}
                            ${p.body}
                        </div>
                        <div class="book-page-footer">
                            <span>${escapeHtml(book.author)}</span>
                            <span class="book-page-num">${idx + 1}</span>
                        </div>
                    </div>
                `
            });
        });

        if (inner.length % 2 !== 0) {
            inner.push({
                html: `
                    <div class="book-page-inner">
                        <div class="book-running-head">
                            <span>${escapeHtml(book.title)}</span>
                            <span>CATATAN PEMBACA</span>
                        </div>
                        <div class="book-page-content" style="display:grid;place-items:center;text-align:center;">
                            <div style="max-width:230px;color:var(--paper-muted);">
                                <p style="text-align:center;text-indent:0;font-style:italic;">“Satu halaman yang dibaca dengan tenang hari ini adalah bekal berharga bagi pikiran esok hari.”</p>
                            </div>
                        </div>
                        <div class="book-page-footer">
                            <span>PERPUS.ORG</span>
                            <span class="book-page-num">&mdash;</span>
                        </div>
                    </div>
                `
            });
        }

        return inner;
    }

    function buildGroupedBookOptions(activeId) {
        const books = window.BOOKS || [];
        const groups = new Map();
        books.forEach((b) => {
            if (!groups.has(b.category)) groups.set(b.category, []);
            groups.get(b.category).push(b);
        });

        return [...groups.entries()]
            .sort((a, b) => a[0].localeCompare(b[0], "id"))
            .map(([cat, list]) => {
                const opts = list
                    .map((item) => `<option value="${item.id}" ${item.id === activeId ? "selected" : ""}>${escapeHtml(item.title)} — ${escapeHtml(item.author)}</option>`)
                    .join("");
                return `<optgroup label="${escapeHtml(cat)}">${opts}</optgroup>`;
            })
            .join("");
    }

    let cleanupGlobalListeners = null;

    function mountBookReader(overrideId) {
        const container = document.getElementById("bookReaderMount");
        const catalogBook = getActiveCatalogBook(overrideId);
        if (!container || !catalogBook) return;

        if (typeof cleanupGlobalListeners === "function") {
            cleanupGlobalListeners();
            cleanupGlobalListeners = null;
        }

        const book = resolveBookData(catalogBook);
        document.title = `${book.title} — Perpus.org`;

        const backLink = document.getElementById("backToDetail");
        if (backLink) {
            backLink.href = `detail.html?id=${book.id}`;
        }

        const innerPages = buildInnerPages(book);

        container.innerHTML = `
            <div class="book-reader-wrapper" id="bookReaderWrapper" data-paper="cream">
                <div class="book-toolbar">
                    <div class="book-toolbar-group">
                        <button type="button" class="book-btn" id="bookPrevBtn">&larr; Lembar Sebelumnya</button>
                        <span class="book-page-status" id="bookPageStatus">Sampul Depan</span>
                        <button type="button" class="book-btn book-btn-primary" id="bookNextBtn">Buka Buku &rarr;</button>
                    </div>
                    <div class="book-toolbar-group">
                        <select class="book-select" id="bookCatalogSelect" aria-label="Pilih buku dari kategori">
                            ${buildGroupedBookOptions(book.id)}
                        </select>
                        <button type="button" class="book-btn" id="bookTocBtn">Daftar Isi</button>
                        <button type="button" class="book-btn" id="bookPaperBtn" title="Ganti jenis kertas">📜 Kertas Novel</button>
                        <button type="button" class="book-btn" id="bookFontDown" title="Perkecil huruf">A-</button>
                        <button type="button" class="book-btn" id="bookFontUp" title="Perbesar huruf">A+</button>
                        <button type="button" class="book-btn" id="bookSoundBtn" title="Suara kertas">🔊 Suara</button>
                    </div>
                </div>

                <div class="book-stage" id="bookStage">
                    <div class="book-3d is-closed-front" id="book3d"></div>
                </div>

                <p class="book-hint" id="bookHint">
                    Tarik halaman per lembar seperti kertas asli, klik tepi halaman, atau gunakan panah (&larr; / &rarr;).
                </p>
            </div>
        `;

        const wrapper = document.getElementById("bookReaderWrapper");
        if (book.coverTheme) {
            wrapper.style.setProperty("--cover-1", book.coverTheme.primary);
            wrapper.style.setProperty("--cover-2", book.coverTheme.secondary);
            wrapper.style.setProperty("--cover-3", book.coverTheme.deep);
            wrapper.style.setProperty("--cover-foil", book.coverTheme.foil);
        }

        const bookEl = document.getElementById("book3d");
        const prevBtn = document.getElementById("bookPrevBtn");
        const nextBtn = document.getElementById("bookNextBtn");
        const tocBtn = document.getElementById("bookTocBtn");
        const paperBtn = document.getElementById("bookPaperBtn");
        const statusEl = document.getElementById("bookPageStatus");
        const hintEl = document.getElementById("bookHint");
        const fontDownBtn = document.getElementById("bookFontDown");
        const fontUpBtn = document.getElementById("bookFontUp");
        const soundBtn = document.getElementById("bookSoundBtn");
        const catalogSelect = document.getElementById("bookCatalogSelect");

        const mobileQuery = window.matchMedia("(max-width: 820px)");
        const paperModes = [
            { id: "cream", label: "📜 Kertas Novel" },
            { id: "white", label: "📄 Kertas Putih" },
            { id: "night", label: "🌙 Sepia Malam" }
        ];
        let paperModeIdx = document.body.classList.contains("dark") ? 2 : 0;
        wrapper.setAttribute("data-paper", paperModes[paperModeIdx].id);
        paperBtn.textContent = paperModes[paperModeIdx].label;

        let sheets = [];
        const savedMap = loadProgressMap();
        let currentSheet = Number(savedMap[String(book.id)] || 0);
        let flipDepth = 120;
        let normalizeTimer = null;
        let soundEnabled = true;
        let fontScale = 1;

        function buildSheets() {
            const isMobile = mobileQuery.matches;
            bookEl.innerHTML = "";
            bookEl.classList.toggle("mobile-mode", isMobile);
            sheets = [];

            if (!isMobile) {
                const board = document.createElement("div");
                board.className = "book-board";
                const leftStack = document.createElement("div");
                leftStack.className = "paper-stack-left";
                const rightStack = document.createElement("div");
                rightStack.className = "paper-stack-right";
                const crease = document.createElement("div");
                crease.className = "book-center-crease";
                const ribbon = document.createElement("div");
                ribbon.className = "book-ribbon";
                bookEl.append(board, leftStack, rightStack, crease, ribbon);

                const specs = [
                    {
                        frontClass: "is-hardcover",
                        frontHtml: renderFrontCover(book),
                        backClass: "is-endpaper",
                        backHtml: renderEndpaper(book, false)
                    }
                ];

                for (let i = 0; i < innerPages.length; i += 2) {
                    specs.push({
                        frontClass: "is-paper",
                        frontHtml: innerPages[i].html,
                        backClass: "is-paper",
                        backHtml: innerPages[i + 1].html
                    });
                }

                specs.push({
                    frontClass: "is-endpaper",
                    frontHtml: renderEndpaper(book, true),
                    backClass: "is-hardcover",
                    backHtml: renderBackCover(book)
                });

                specs.forEach((spec, idx) => {
                    const sheet = document.createElement("div");
                    sheet.className = "book-sheet";
                    sheet.dataset.index = String(idx);
                    sheet.innerHTML = `
                        <div class="page-face page-front ${spec.frontClass}">
                            ${spec.frontHtml}
                            <div class="page-turn-fx"></div>
                            <div class="page-corner-curl"></div>
                        </div>
                        <div class="page-face page-back ${spec.backClass}">
                            ${spec.backHtml}
                            <div class="page-turn-fx"></div>
                            <div class="page-corner-curl"></div>
                        </div>
                    `;
                    bookEl.appendChild(sheet);
                    sheets.push(sheet);
                });
            } else {
                const mobileSpecs = [
                    { cls: "is-hardcover", html: renderFrontCover(book) },
                    ...innerPages.map((p) => ({ cls: "is-paper", html: p.html })),
                    { cls: "is-hardcover", html: renderBackCover(book) }
                ];

                mobileSpecs.forEach((spec, idx) => {
                    const sheet = document.createElement("div");
                    sheet.className = "book-sheet";
                    sheet.dataset.index = String(idx);
                    sheet.innerHTML = `
                        <div class="page-face page-front ${spec.cls}">
                            ${spec.html}
                            <div class="page-turn-fx"></div>
                            <div class="page-corner-curl"></div>
                        </div>
                    `;
                    bookEl.appendChild(sheet);
                    sheets.push(sheet);
                });
            }

            const maxStep = isMobile ? sheets.length - 1 : sheets.length;
            currentSheet = Math.max(0, Math.min(currentSheet, maxStep));
            applyState(true);
        }

        function normalizeZ() {
            const total = sheets.length;
            sheets.forEach((sheet, i) => {
                sheet.classList.remove("is-turning");
                sheet.style.removeProperty("--turn-shadow");
                sheet.style.zIndex = i < currentSheet ? String(i + 1) : String(total - i);
            });
        }

        function updatePaperStacks() {
            const totalPaperSheets = Math.max(1, sheets.length - 2);
            const turnedPaper = Math.max(0, Math.min(totalPaperSheets, currentSheet - 1));
            const ratio = turnedPaper / totalPaperSheets;
            const maxThickness = 11;
            wrapper.style.setProperty("--left-stack", `${Math.round(ratio * maxThickness)}px`);
            wrapper.style.setProperty("--right-stack", `${Math.round((1 - ratio) * maxThickness)}px`);
        }

        function applyState(instant) {
            const isMobile = mobileQuery.matches;
            const maxStep = isMobile ? sheets.length - 1 : sheets.length;

            sheets.forEach((sheet, i) => {
                sheet.style.transform = "";
                sheet.style.opacity = "";
                sheet.classList.toggle("flipped", i < currentSheet);
            });

            if (!isMobile) {
                bookEl.classList.toggle("is-closed-front", currentSheet === 0);
                bookEl.classList.toggle("is-closed-back", currentSheet === sheets.length);
                bookEl.classList.toggle("is-open", currentSheet > 0 && currentSheet < sheets.length);
                updatePaperStacks();
            } else {
                bookEl.classList.remove("is-closed-front", "is-closed-back", "is-open");
            }

            if (instant) normalizeZ();
            saveProgress(book.id, currentSheet);

            prevBtn.disabled = currentSheet <= 0;
            nextBtn.disabled = currentSheet >= maxStep;

            if (currentSheet === 0) {
                statusEl.textContent = "Sampul Depan";
                nextBtn.innerHTML = "Buka Buku &rarr;";
                hintEl.innerHTML = "Tarik sampul ke kiri atau klik untuk membuka buku.";
            } else if (currentSheet >= maxStep) {
                statusEl.textContent = "Sampul Belakang";
                nextBtn.innerHTML = "Selesai";
                hintEl.innerHTML = "Tarik ke kanan atau klik &ldquo;Baca Ulang&rdquo; untuk membuka kembali.";
            } else {
                nextBtn.innerHTML = "Lembar Berikutnya &rarr;";
                statusEl.textContent = isMobile
                    ? `Lembar ${currentSheet} / ${innerPages.length}`
                    : `Lembar ${currentSheet} / ${sheets.length - 1}`;
                hintEl.innerHTML = "Seret halaman per lembar dengan mouse/jari, klik tepi halaman, atau tekan panah (&larr; / &rarr;).";
            }
        }

        function flipSheetAnimated(targetSheet, nextIndex) {
            flipDepth += 1;
            targetSheet.style.zIndex = String(flipDepth);
            targetSheet.classList.add("is-turning");
            targetSheet.style.setProperty("--turn-shadow", "0.75");

            currentSheet = nextIndex;
            applyState(false);
            playPaperSound(soundEnabled);

            clearTimeout(normalizeTimer);
            normalizeTimer = setTimeout(normalizeZ, 900);
        }

        function goNext() {
            const maxStep = mobileQuery.matches ? sheets.length - 1 : sheets.length;
            if (currentSheet >= maxStep) return;
            flipSheetAnimated(sheets[currentSheet], currentSheet + 1);
        }

        function goPrev() {
            if (currentSheet <= 0) return;
            flipSheetAnimated(sheets[currentSheet - 1], currentSheet - 1);
        }

        function goToInnerPage(innerIndex) {
            const targetSheet = mobileQuery.matches
                ? innerIndex + 1
                : innerIndex % 2 === 0
                    ? Math.floor(innerIndex / 2) + 1
                    : Math.floor(innerIndex / 2) + 2;

            const maxStep = mobileQuery.matches ? sheets.length - 1 : sheets.length;
            currentSheet = Math.max(0, Math.min(targetSheet, maxStep));
            applyState(true);
            playPaperSound(soundEnabled);
        }

        /* Drag-to-flip real-time per lembar */
        let dragState = null;

        bookEl.addEventListener("pointerdown", (e) => {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            if (e.target.closest("button, a, select, .toc-item")) return;

            const isMobile = mobileQuery.matches;
            const rect = bookEl.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const maxStep = isMobile ? sheets.length - 1 : sheets.length;

            let direction = null;
            let sheetIndex = -1;

            if (isMobile) {
                if (relX >= rect.width * 0.35 && currentSheet < maxStep) {
                    direction = "next";
                    sheetIndex = currentSheet;
                } else if (relX < rect.width * 0.35 && currentSheet > 0) {
                    direction = "prev";
                    sheetIndex = currentSheet - 1;
                }
            } else {
                const face = e.target.closest(".page-face");
                if (!face) return;
                if (face.classList.contains("page-front") && currentSheet < maxStep) {
                    direction = "next";
                    sheetIndex = currentSheet;
                } else if (face.classList.contains("page-back") && currentSheet > 0) {
                    direction = "prev";
                    sheetIndex = currentSheet - 1;
                }
            }

            if (!direction || !sheets[sheetIndex]) return;

            dragState = {
                pointerId: e.pointerId,
                direction,
                sheetIndex,
                sheet: sheets[sheetIndex],
                startX: e.clientX,
                startY: e.clientY,
                startTime: Date.now(),
                pageWidth: isMobile ? rect.width : rect.width / 2,
                active: false,
                progress: 0
            };
        });

        function handlePointerMove(e) {
            if (!dragState || e.pointerId !== dragState.pointerId) return;

            const dx = e.clientX - dragState.startX;
            const dy = e.clientY - dragState.startY;

            if (!dragState.active) {
                if (Math.abs(dx) < 8) return;
                if (Math.abs(dy) > Math.abs(dx) * 1.15) {
                    dragState = null;
                    return;
                }
                dragState.active = true;
                flipDepth += 1;
                dragState.sheet.style.zIndex = String(flipDepth);
                dragState.sheet.classList.add("is-dragging");
            }

            const isMobile = mobileQuery.matches;
            const travel = Math.max(160, dragState.pageWidth * 1.15);

            let progress = 0;
            if (dragState.direction === "next") {
                progress = Math.max(0, Math.min(1, -dx / travel));
                const deg = isMobile ? -progress * 135 : -progress * 180;
                dragState.sheet.style.transform = `rotateY(${deg}deg)`;
                if (isMobile) dragState.sheet.style.opacity = String(Math.max(0.15, 1 - progress * 0.85));
            } else {
                progress = Math.max(0, Math.min(1, dx / travel));
                const deg = isMobile ? -(1 - progress) * 135 : -180 + progress * 180;
                dragState.sheet.style.transform = `rotateY(${deg}deg)`;
                if (isMobile) dragState.sheet.style.opacity = String(Math.max(0.25, progress));
            }

            dragState.sheet.style.setProperty("--turn-shadow", (Math.sin(progress * Math.PI) * 0.9).toFixed(2));
            dragState.progress = progress;
        }

        function finishDrag(e) {
            if (!dragState || e.pointerId !== dragState.pointerId) return;
            const state = dragState;
            dragState = null;

            if (!state.active) {
                if (state.direction === "next") goNext();
                else goPrev();
                return;
            }

            const elapsed = Math.max(1, Date.now() - state.startTime);
            const shouldCommit = state.progress >= 0.32 || (state.progress > 0.14 && elapsed < 260);

            state.sheet.classList.remove("is-dragging");
            state.sheet.classList.add("is-turning");

            if (shouldCommit) {
                currentSheet = state.direction === "next" ? currentSheet + 1 : currentSheet - 1;
                applyState(false);
                playPaperSound(soundEnabled);
            } else {
                applyState(false);
            }

            clearTimeout(normalizeTimer);
            normalizeTimer = setTimeout(normalizeZ, 900);
        }

        function handleKeyDown(e) {
            if (e.target.matches("input, textarea, select")) return;
            if (e.key === "ArrowRight") {
                e.preventDefault();
                goNext();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                goPrev();
            }
        }

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", finishDrag);
        window.addEventListener("pointercancel", finishDrag);
        document.addEventListener("keydown", handleKeyDown);
        mobileQuery.addEventListener("change", buildSheets);

        cleanupGlobalListeners = function () {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", finishDrag);
            window.removeEventListener("pointercancel", finishDrag);
            document.removeEventListener("keydown", handleKeyDown);
            mobileQuery.removeEventListener("change", buildSheets);
            clearTimeout(normalizeTimer);
        };

        bookEl.addEventListener("click", (e) => {
            const gotoBtn = e.target.closest("[data-goto-page]");
            if (gotoBtn) {
                e.stopPropagation();
                goToInnerPage(Number(gotoBtn.dataset.gotoPage));
                return;
            }

            const actionBtn = e.target.closest("[data-action]");
            if (actionBtn) {
                e.stopPropagation();
                if (actionBtn.dataset.action === "open-book") goNext();
                if (actionBtn.dataset.action === "restart-book") {
                    currentSheet = 0;
                    applyState(true);
                    playPaperSound(soundEnabled);
                }
            }
        });

        prevBtn.addEventListener("click", goPrev);
        nextBtn.addEventListener("click", goNext);
        tocBtn.addEventListener("click", () => goToInnerPage(2));

        if (catalogSelect) {
            catalogSelect.addEventListener("change", (e) => {
                const nextId = Number(e.target.value);
                const url = new URL(window.location.href);
                url.searchParams.set("id", String(nextId));
                window.history.replaceState({}, "", url.toString());
                mountBookReader(nextId);
            });
        }

        paperBtn.addEventListener("click", () => {
            paperModeIdx = (paperModeIdx + 1) % paperModes.length;
            wrapper.setAttribute("data-paper", paperModes[paperModeIdx].id);
            paperBtn.textContent = paperModes[paperModeIdx].label;
        });

        fontDownBtn.addEventListener("click", () => {
            fontScale = Math.max(0.85, +(fontScale - 0.1).toFixed(2));
            wrapper.style.setProperty("--font-scale", String(fontScale));
        });

        fontUpBtn.addEventListener("click", () => {
            fontScale = Math.min(1.3, +(fontScale + 0.1).toFixed(2));
            wrapper.style.setProperty("--font-scale", String(fontScale));
        });

        soundBtn.addEventListener("click", () => {
            soundEnabled = !soundEnabled;
            soundBtn.textContent = soundEnabled ? "🔊 Suara" : "🔇 Bisu";
        });

        buildSheets();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => mountBookReader());
    } else {
        mountBookReader();
    }
})();