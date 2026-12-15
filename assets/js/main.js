// Skrip utama Perpus.org (beranda, katalog, detail, wishlist, tema, dan navigasi)

const BOOKS = window.BOOKS || [];
const WISHLIST_KEY = "perpusWishlist";
const THEME_KEY = "perpusTheme";

function formatRupiah(nominal) {
    return "Rp " + Number(nominal).toLocaleString("id-ID");
}

function escapeHtml(text) {
    const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };
    return String(text).replace(/[&<>"']/g, function (char) {
        return map[char];
    });
}

function getWishlist() {
    try {
        const stored = localStorage.getItem(WISHLIST_KEY) || localStorage.getItem("ruangbacaWishlist");
        const parsed = JSON.parse(stored || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveWishlist(ids) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
    updateWishlistCount();
}

function updateWishlistCount() {
    const badge = document.getElementById("wishlistCount");
    if (badge) {
        badge.textContent = getWishlist().length;
    }
    
}

function renderBookCard(book) {
    const priceLabel = book.price === 0 ? "Gratis" : formatRupiah(book.price);
    const freeReadButton = book.id === 9
        ? `<a class="button button-dark catalog-read-button" href="baca.html?id=9">Baca buku gratis ↗</a>`
        : "";

    return `
        <article class="book-card">
            <a class="cover cover-${escapeHtml(book.color)}" href="detail.html?id=${book.id}" aria-label="Lihat ${escapeHtml(book.title)}">
                <span>${escapeHtml(book.category)}</span>
                <strong>${escapeHtml(book.cover)}</strong>
                <small>PERPUS.ORG • PILIHAN</small>
            </a>
            <div class="book-info">
                <div class="rating">
                    <span>★★★★★</span> ${book.rating.toFixed(1)}
                </div>
                <h3><a href="detail.html?id=${book.id}">${escapeHtml(book.title)}</a></h3>
                <p>${escapeHtml(book.author)}</p>
                <div class="book-bottom">
                    <strong>${priceLabel}</strong>
                    <a href="detail.html?id=${book.id}" aria-label="Detail buku">↗</a>
                </div>
                ${freeReadButton}
            </div>
        </article>
    `;
}

function initHomeFeatured() {
    const allBooks = window.BOOKS || [];

    // 1. Update angka statistik di Hero secara otomatis
    const statTotal = document.getElementById("statTotalBooks");
    const statFree = document.getElementById("statFreeBooks");
    const statCats = document.getElementById("statCategories");

    if (allBooks.length) {
        const freeCount = allBooks.filter(function (b) { return Number(b.price) === 0; }).length;
        const catCount = new Set(allBooks.map(function (b) { return b.category; })).size;
        if (statTotal) statTotal.textContent = allBooks.length + "+";
        if (statFree) statFree.textContent = String(freeCount);
        if (statCats) statCats.textContent = String(catCount);
    }

    // 2. Render Top Read Yesterday dengan warna sampul, rating & tombol baca
    const container = document.getElementById("featuredBooks");
    if (container && allBooks.length) {
        const topBooks = allBooks.slice(0, 4);
        container.innerHTML = topBooks.map(function (book, index) {
            const coverClass = "cover-" + (book.color || "sage");
            const isFree = Number(book.price) === 0;
            return `
                <article class="trending-card">
                    <div class="trending-cover ${coverClass}">
                        <div class="trending-top">
                            <span class="trend-rank"><b>#${index + 1}</b> Top Read</span>
                            <span class="trend-rating">★ ${book.rating}</span>
                        </div>

                        <div class="trending-body">
                            <span class="trend-cat">${escapeHtml(book.category)}</span>
                            <strong>${escapeHtml(book.title)}</strong>
                            <small>${escapeHtml(book.author)} · ${book.reviews} ulasan</small>
                            <p class="trend-desc">${escapeHtml(book.description)}</p>
                        </div>

                        <div class="trending-actions">
                            <a class="trend-btn-read" href="baca.html?id=${book.id}">
                                ${isFree ? "📖 Baca Gratis" : "📖 Pratinjau 3D"}
                            </a>
                            <a class="trend-btn-detail" href="detail.html?id=${book.id}">Detail</a>
                        </div>
                    </div>
                </article>
            `;
        }).join("");
    }

    // 3. Render 3 Rekomendasi Ebook Gratis Pilihan (prioritaskan buku orisinal ID 9, 32, 33)
    const freeContainer = document.getElementById("freeSpotlightBooks");
    if (freeContainer && allBooks.length) {
        const priorityIds = [9, 32, 33];
        let spotlight = priorityIds
            .map(function (id) { return allBooks.find(function (b) { return b.id === id; }); })
            .filter(Boolean);

        if (spotlight.length < 3) {
            const extraFree = allBooks.filter(function (b) {
                return Number(b.price) === 0 && !spotlight.some(function (s) { return s.id === b.id; });
            });
            spotlight = spotlight.concat(extraFree.slice(0, 3 - spotlight.length));
        }

        freeContainer.innerHTML = spotlight.map(function (book) {
            const coverClass = "cover-" + (book.color || "sage");
            return `
                <article class="free-spotlight-card">
                    <a class="free-mini-cover ${coverClass}" href="baca.html?id=${book.id}" aria-label="Baca ${escapeHtml(book.title)}">
                        <span class="free-pill">GRATIS</span>
                        <strong>${escapeHtml(book.title)}</strong>
                        <small>${escapeHtml(book.author)}</small>
                    </a>
                    <div class="free-card-info">
                        <span class="free-cat">${escapeHtml(book.category)} · ★ ${book.rating}</span>
                        <h3><a href="detail.html?id=${book.id}">${escapeHtml(book.title)}</a></h3>
                        <p>${escapeHtml(book.description)}</p>
                        <div class="free-card-footer">
                            <a class="button button-dark button-sm" href="baca.html?id=${book.id}">Mulai Membaca ↗</a>
                            <a class="text-link" href="detail.html?id=${book.id}">Info buku</a>
                        </div>
                    </div>
                </article>
            `;
        }).join("");
    }

    // 4. Interaksi Kutipan Hari Ini
    const quoteText = document.getElementById("dailyQuoteText");
    const quoteSource = document.getElementById("dailyQuoteSource");
    const quoteLink = document.getElementById("dailyQuoteLink");
    const nextQuoteBtn = document.getElementById("nextQuoteBtn");

    if (quoteText && quoteSource && quoteLink && nextQuoteBtn) {
        const quotes = [
            {
                text: "“Perubahan yang bertahan lama jarang lahir dari ledakan semangat. Ia tumbuh dari tindakan kecil yang cukup ringan untuk diulang besok pagi.”",
                source: "— Langkah Kecil, Perubahan Besar · Tim RuangBaca",
                id: 9
            },
            {
                text: "“Pulau ini hanya dapat dicapai oleh mereka yang cukup sabar membaca angin dan cukup berani percaya pada sahabatnya.”",
                source: "— Petualangan di Pulau Awan · Tim RuangBaca",
                id: 32
            },
            {
                text: "“Hutan hujan tidak meminta kita menyelamatkannya dalam sehari; ia hanya meminta kita berhenti merusaknya dan mulai merawat dari satu tunas kecil.”",
                source: "— Ekspedisi Hutan Hujan · Tim RuangBaca",
                id: 33
            },
            {
                text: "“Ketenangan batin dimulai saat kita berhenti menghabiskan energi untuk hal di luar kendali dan fokus pada respons terbaik kita hari ini.”",
                source: "— Filosofi Teras · Henry Manampiring",
                id: 1
            }
        ];

        let quoteIdx = 0;
        nextQuoteBtn.addEventListener("click", function () {
            quoteIdx = (quoteIdx + 1) % quotes.length;
            const current = quotes[quoteIdx];
            quoteText.textContent = current.text;
            quoteSource.textContent = current.source;
            quoteLink.href = "baca.html?id=" + current.id;
        });
    }
}

function initCatalogPage() {
    const catalogContainer = document.getElementById("catalogBooks");
    if (!catalogContainer) return;

    const params = new URLSearchParams(window.location.search);
    const searchInput = document.getElementById("searchInput");
    const categorySelect = document.getElementById("categorySelect");
    const quickLinks = document.getElementById("categoryQuickLinks");
    const resultCount = document.getElementById("resultCount");
    const noBooks = document.getElementById("noBooks");
    const filterForm = document.getElementById("filterForm");
    const resetButton = document.getElementById("resetFilter");

    const categories = [...new Set(BOOKS.map(function (book) {
        return book.category;
    }))].sort(function (a, b) {
        return a.localeCompare(b, "id");
    });

    if (categorySelect) {
        const options = categories.map(function (category) {
            return `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`;
        }).join("");
        categorySelect.innerHTML = `<option value="Semua">Semua kategori</option>` + options;
    }

    if (params.has("q") && searchInput) {
        searchInput.value = params.get("q");
    }

    if (params.has("category") && categories.includes(params.get("category")) && categorySelect) {
        categorySelect.value = params.get("category");
    }

    function renderQuickLinks(activeCategory) {
        if (!quickLinks) return;

        const allClass = activeCategory === "Semua" ? "category-chip active" : "category-chip";
        const links = categories.map(function (category) {
            const chipClass = activeCategory === category ? "category-chip active" : "category-chip";
            return `<a class="${chipClass}" href="katalog.html?category=${encodeURIComponent(category)}">${escapeHtml(category)}</a>`;
        }).join("");

        quickLinks.innerHTML = `<a class="${allClass}" href="katalog.html">Semua kategori</a>` + links;
    }

    function renderCatalog() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
        const selectedCategory = categorySelect ? categorySelect.value : "Semua";
        const freeOnly = params.get("free") === "1";

        renderQuickLinks(selectedCategory);

        const filteredBooks = BOOKS.filter(function (book) {
            const searchable = (book.title + " " + book.author + " " + book.category).toLowerCase();
            const matchQuery = !query || searchable.includes(query);
            const matchCategory = selectedCategory === "Semua" || book.category === selectedCategory;
            const matchFree = !freeOnly || Number(book.price) === 0;
            return matchQuery && matchCategory && matchFree;
        });

        const grouped = new Map();
        filteredBooks.forEach(function (book) {
            if (!grouped.has(book.category)) {
                grouped.set(book.category, []);
            }
            grouped.get(book.category).push(book);
        });

        const sortedGroups = [...grouped.entries()].sort(function (a, b) {
            return a[0].localeCompare(b[0], "id");
        });

        catalogContainer.innerHTML = sortedGroups.map(function (entry) {
            const category = entry[0];
            const items = entry[1];
            return `
                <section class="catalog-category" aria-label="Kategori ${escapeHtml(category)}">
                    <div class="section-heading catalog-category-heading">
                        <h2>${escapeHtml(category)}</h2>
                        <span>${items.length} buku</span>
                    </div>
                    <div class="book-grid">
                        ${items.map(renderBookCard).join("")}
                    </div>
                </section>
            `;
        }).join("");

        if (resultCount) {
            const freeLabel = freeOnly ? " (khusus gratis)" : "";
            resultCount.textContent = `${filteredBooks.length} buku ditemukan dalam ${grouped.size} kategori${freeLabel}`;
        }

        if (noBooks) {
            noBooks.hidden = filteredBooks.length !== 0;
        }
    }

    if (filterForm) {
        filterForm.addEventListener("submit", function (event) {
            event.preventDefault();
            renderCatalog();
        });
    }

    if (resetButton) {
        resetButton.addEventListener("click", function () {
            if (searchInput) searchInput.value = "";
            if (categorySelect) categorySelect.value = "Semua";
            params.delete("free");
            window.history.replaceState(null, "", window.location.pathname);
            renderCatalog();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", renderCatalog);
    }

    if (categorySelect) {
        categorySelect.addEventListener("change", renderCatalog);
    }

    renderCatalog();
}

function initDetailPage() {
    const detailContainer = document.getElementById("detailContent");
    if (!detailContainer) return;

    const id = Number(new URLSearchParams(window.location.search).get("id"));
    const book = BOOKS.find(function (item) {
        return item.id === id;
    });

    if (!book) {
        detailContainer.innerHTML = `
            <div class="empty-state">
                <h2>Buku tidak ditemukan.</h2>
                <p>Buku yang kamu cari belum tersedia di katalog.</p>
                <a class="button button-dark" href="katalog.html">Kembali ke katalog</a>
            </div>
        `;
        return;
    }

    const isSaved = getWishlist().includes(book.id);
    const priceLabel = book.price === 0 ? "Gratis" : formatRupiah(book.price);
    const readLabel = book.id === 9 ? "Baca buku lengkap ↗" : "Baca ringkasan buku ↗";
    const saveLabel = isSaved ? "✓ Tersimpan di wishlist" : "♡ Simpan ke wishlist";

    detailContainer.innerHTML = `
        <a class="back-link" href="katalog.html">← Kembali ke katalog</a>
        <section class="detail-layout">
            <div class="detail-cover cover-${escapeHtml(book.color)}">
                <span>${escapeHtml(book.category)}</span>
                <strong>${escapeHtml(book.cover)}</strong>
                <small>PERPUS.ORG • PILIHAN KURATOR</small>
            </div>
            <div class="detail-copy">
                <span class="eyebrow">${escapeHtml(book.category)} / PILIHAN KURATOR</span>
                <h1>${escapeHtml(book.title)}</h1>
                <p class="book-author">oleh ${escapeHtml(book.author)}</p>
                <div class="rating">
                    <span>★★★★★</span> ${book.rating.toFixed(1)} <small>(${book.reviews} ulasan)</small>
                </div>
                <p class="detail-description">${escapeHtml(book.description)}</p>
                <p class="price">${priceLabel}</p>
                <div class="detail-actions">
                    <a class="button button-dark" href="baca.html?id=${book.id}">${readLabel}</a>
                    <button class="button button-outline" id="saveBook" type="button">${saveLabel}</button>
                </div>
                <div class="review-box">
                    <span class="eyebrow">KUTIPAN PEMBACA</span>
                    <blockquote>“${escapeHtml(book.review)}”</blockquote>
                    <small>— Pembaca Perpus.org</small>
                </div>
            </div>
        </section>
    `;

    const saveButton = document.getElementById("saveBook");
    if (saveButton) {
        saveButton.addEventListener("click", function () {
            const ids = getWishlist();
            if (ids.includes(book.id)) {
                saveWishlist(ids.filter(function (savedId) {
                    return savedId !== book.id;
                }));
                saveButton.textContent = "♡ Simpan ke wishlist";
            } else {
                ids.push(book.id);
                saveWishlist(ids);
                saveButton.textContent = "✓ Tersimpan di wishlist";
            }
        });
    }
}

function initWishlistPage() {
    const wishlistContainer = document.getElementById("wishlistBooks");
    if (!wishlistContainer) return;

    const emptyState = document.getElementById("emptyWishlist");
    const notice = document.getElementById("wishlistNotice");

    function renderWishlist() {
        const ids = getWishlist();
        const savedBooks = BOOKS.filter(function (book) {
            return ids.includes(book.id);
        });

        wishlistContainer.innerHTML = savedBooks.map(function (book) {
            return `
                <article class="book-card">
                    <a class="cover cover-${escapeHtml(book.color)}" href="detail.html?id=${book.id}">
                        <span>${escapeHtml(book.category)}</span>
                        <strong>${escapeHtml(book.cover)}</strong>
                        <small>PERPUS.ORG</small>
                    </a>
                    <div class="book-info">
                        <h3><a href="detail.html?id=${book.id}">${escapeHtml(book.title)}</a></h3>
                        <p>${escapeHtml(book.author)}</p>
                        <button class="remove-link" type="button" data-remove="${book.id}">Hapus dari wishlist ×</button>
                    </div>
                </article>
            `;
        }).join("");

        if (emptyState) {
            emptyState.hidden = savedBooks.length !== 0;
        }
    }

    wishlistContainer.addEventListener("click", function (event) {
        const removeButton = event.target.closest("[data-remove]");
        if (!removeButton) return;

        const targetId = Number(removeButton.dataset.remove);
        const updated = getWishlist().filter(function (id) {
            return id !== targetId;
        });

        saveWishlist(updated);
        renderWishlist();

        if (notice) {
            notice.textContent = "Buku berhasil dihapus dari wishlist.";
            notice.hidden = false;
        }
    });

    renderWishlist();
}

function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("contactFeedback");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (feedback) {
            feedback.textContent = "Terima kasih! Pesan kamu berhasil dikirim (simulasi demo).";
        }
        form.reset();
    });
}

function initTheme() {
    const themeToggle = document.getElementById("themeToggle");

    function applyTheme(isDark, persist) {
        document.body.classList.toggle("dark", isDark);
        if (persist) {
            localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
        }
        if (themeToggle) {
            themeToggle.textContent = isDark ? "☀" : "☾";
            themeToggle.setAttribute("aria-pressed", String(isDark));
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"
            );
            themeToggle.title = isDark ? "Tema terang" : "Tema gelap";
        }
        window.dispatchEvent(new CustomEvent("perpus:themechange", {
            detail: { isDark: isDark }
        }));
    }

    const savedTheme = localStorage.getItem(THEME_KEY) || localStorage.getItem("ruangbacaTheme");
    applyTheme(savedTheme === "dark", false);

    if (!themeToggle) return;

    themeToggle.addEventListener("click", function () {
        const nextIsDark = !document.body.classList.contains("dark");
        applyTheme(nextIsDark, true);
    });
}

function initNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    const headerSearch = document.getElementById("headerSearch");
    const headerSearchInput = document.getElementById("headerSearchInput");
    if (headerSearch && headerSearchInput) {
        headerSearch.addEventListener("submit", function (event) {
            event.preventDefault();
            const query = headerSearchInput.value.trim();
            window.location.href = "katalog.html" + (query ? "?q=" + encodeURIComponent(query) : "");
        });
    }

    const triggers = document.querySelectorAll(".category-trigger");
    triggers.forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.stopPropagation();
            const dropdown = button.closest(".category-dropdown");
            if (!dropdown) return;

            const isOpen = dropdown.classList.toggle("active");
            button.setAttribute("aria-expanded", String(isOpen));
        });
    });

    document.addEventListener("click", function (event) {
        document.querySelectorAll(".category-dropdown").forEach(function (dropdown) {
            if (!dropdown.contains(event.target)) {
                dropdown.classList.remove("active");
                const trigger = dropdown.querySelector(".category-trigger");
                if (trigger) {
                    trigger.setAttribute("aria-expanded", "false");
                }
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    updateWishlistCount();
    initTheme();
    initNavigation();
    initHomeFeatured();
    initCatalogPage();
    initDetailPage();
    initWishlistPage();
    initContactForm();
});
