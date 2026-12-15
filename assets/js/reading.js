// Halaman baca buku dan ringkasan materi Perpus.org

document.addEventListener("DOMContentLoaded", function () {
    const root = document.getElementById("readingContent");
    const backLink = document.getElementById("backToDetail");
    if (!root) return;

    const id = Number(new URLSearchParams(window.location.search).get("id"));
    const books = window.BOOKS || [];
    const contents = window.BOOK_CONTENT || {};

    const book = books.find(function (item) {
        return item.id === id;
    });

    function buildFallbackContent(item) {
        return {
            subtitle: "Pengantar bacaan kategori " + item.category + ".",
            intro: item.description + " Materi ini merupakan pengantar orisinal untuk membantu pembaca mengenal topik dan menemukan gagasan utama sebelum membaca sumber atau karya lengkap.",
            sections: [
                [
                    "Mengenal topik",
                    item.description + " Mulailah dengan mencatat istilah, tokoh, atau gagasan yang paling menarik perhatianmu."
                ],
                [
                    "Gagasan utama",
                    "Saat membaca, perhatikan masalah utama, sudut pandang penulis, serta contoh yang digunakan untuk menjelaskan gagasan. Hubungkan informasi baru dengan pengetahuan yang sudah kamu miliki."
                ],
                [
                    "Refleksi dan penerapan",
                    "Tuliskan satu hal baru yang kamu pelajari dan satu pertanyaan lanjutan. Jika topiknya praktis, pilih langkah kecil yang aman dan realistis untuk dicoba."
                ]
            ],
            takeaways: [
                "Kenali gagasan utama bacaan.",
                "Catat informasi atau istilah penting.",
                "Lanjutkan dengan membaca karya atau sumber lengkap yang relevan."
            ],
            question: "Apa gagasan paling menarik dari pengantar ini, dan hal apa yang ingin kamu pelajari lebih lanjut?"
        };
    }

    const content = book ? (contents[id] || buildFallbackContent(book)) : null;

    if (!book || !content) {
        root.innerHTML = `
            <div class="empty-state">
                <h2>Materi tidak ditemukan.</h2>
                <p>Buku atau materi bacaan yang kamu pilih belum tersedia.</p>
                <a class="button button-dark" href="katalog.html">Kembali ke katalog</a>
            </div>
        `;
        return;
    }

    if (backLink) {
        backLink.href = "detail.html?id=" + id;
    }

    const isOriginalFreeBook = id === 9;
    const badgeLabel = isOriginalFreeBook
        ? "BUKU DIGITAL • EDISI GRATIS"
        : "MATERI PENGANTAR • RINGKASAN";
    const noticeText = isOriginalFreeBook
        ? "Buku digital orisinal yang ditulis untuk Perpus.org. Silakan dibaca gratis."
        : "Materi ini merupakan ringkasan dan pembahasan orisinal untuk membantu memahami tema buku, bukan teks lengkap atau salinan dari edisi terbitan.";

    const sectionsHtml = content.sections.map(function (section, index) {
        const number = String(index + 1).padStart(2, "0");
        return `
            <section class="reading-section">
                <span class="reading-number">${number}</span>
                <div>
                    <h2>${section[0]}</h2>
                    <p>${section[1]}</p>
                </div>
            </section>
        `;
    }).join("");

    const takeawaysHtml = content.takeaways.map(function (point) {
        return `<li>${point}</li>`;
    }).join("");

    root.innerHTML = `
        <header class="reading-heading">
            <span class="eyebrow">${badgeLabel}</span>
            <h1>${book.title}</h1>
            <p class="reading-author">${book.author} · ${book.category}</p>
            <p class="reading-subtitle">${content.subtitle}</p>
        </header>

        <div class="reading-notice">${noticeText}</div>

        <section class="reading-body">
            <h2>Pengantar</h2>
            <p>${content.intro}</p>

            ${sectionsHtml}

            <section class="takeaways">
                <h2>Poin penting</h2>
                <ul>${takeawaysHtml}</ul>
            </section>

            <section class="reflection">
                <span class="eyebrow">RENUNGAN PEMBACA</span>
                <h2>Coba pikirkan</h2>
                <p>${content.question}</p>
            </section>

            <div class="reading-actions">
                <a class="button button-dark" href="detail.html?id=${id}">Kembali ke detail buku</a>
                <a class="text-link" href="katalog.html">Pilih buku lain ↗</a>
            </div>
        </section>
    `;
});
