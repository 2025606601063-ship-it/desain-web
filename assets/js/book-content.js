/* ==========================================
   PERPUS.ORG - ISI BUKU UNTUK SEMUA 14 KATEGORI & 35 BUKU DATA.JS
========================================== */

window.COVER_COLOR_THEMES = {
    sage:   { label: "Zamrud Klasik",   primary: "#1e5b53", secondary: "#123b36", deep: "#0a2420", foil: "#ebd08b", ribbon: "#b93d37" },
    blue:   { label: "Biru Tengah Malam", primary: "#1e3a5f", secondary: "#122540", deep: "#091426", foil: "#e8cf96", ribbon: "#c79a43" },
    orange: { label: "Terakota Hangat", primary: "#a84b2b", secondary: "#732f19", deep: "#45190b", foil: "#f6d992", ribbon: "#2d5d52" },
    plum:   { label: "Anggur Royal",    primary: "#633258", secondary: "#421e3b", deep: "#270f23", foil: "#f0d08a", ribbon: "#c98b3a" },
    cream:  { label: "Kopi Espresso",   primary: "#6e4e35", secondary: "#4a3220", deep: "#2d1d12", foil: "#f2d694", ribbon: "#9e3630" },
    yellow: { label: "Oker Antik",      primary: "#8f6a1e", secondary: "#614510", deep: "#3b2807", foil: "#fce5a6", ribbon: "#7b2626" },
    red:    { label: "Burgundy Klasik", primary: "#7d242e", secondary: "#52141b", deep: "#330a0f", foil: "#f1cf84", ribbon: "#c89d47" },
    dark:   { label: "Arang Obsidian",  primary: "#2a313b", secondary: "#191e26", deep: "#0e1217", foil: "#e6c782", ribbon: "#b53a35" },
    green:  { label: "Pinus Rimba",     primary: "#23543b", secondary: "#143625", deep: "#0a2015", foil: "#e9d086", ribbon: "#bd4238" }
};

/* Buku orisinal khusus berdasarkan ID di data.js */
window.BOOK_BY_ID = {
    9: {
        subtitle: "Seni Membangun Kebiasaan Baik Tanpa Tekanan",
        edition: "Edisi Orisinal Gratis • Cetakan Pertama",
        isbn: "978-623-00-0009-1",
        pages: [
            {
                runningTitle: "Pengantar",
                chapterTag: "PENGANTAR",
                heading: "Mengapa Niat Besar Sering Padam",
                body: `
                    <p class="drop-cap">Hampir setiap orang pernah mengalami malam yang penuh semangat. Kita menulis daftar resolusi rapi: mulai besok bangun pukul lima pagi, membaca lima puluh halaman, dan berolahraga satu jam penuh.</p>
                    <p>Selama tiga hari pertama, semuanya terasa mungkin. Namun pada hari keempat, tubuh terasa letih atau pekerjaan menumpuk. Masalahnya jarang pada kurangnya kemauan, melainkan karena langkah pertama terlalu berat untuk diulang setiap hari.</p>
                    <div class="book-quote">“Perubahan yang bertahan lama jarang lahir dari ledakan semangat. Ia tumbuh dari tindakan kecil yang cukup ringan untuk diulang besok pagi.”</div>
                `
            },
            {
                runningTitle: "Bab 1 · Kekuatan Sistem",
                chapterTag: "BAB 01",
                heading: "Ilusi Motivasi dan Kekuatan Sistem",
                body: `
                    <p class="drop-cap">Motivasi adalah tamu yang tidak pernah memberi jadwal kedatangan. Di hari bugar ia hadir penuh; di hari sibuk ia menghilang tanpa kabar.</p>
                    <p>Orang yang konsisten bukan manusia tanpa rasa malas. Mereka memindahkan beban dari <em>keinginan sesaat</em> menuju <em>sistem harian</em> yang sederhana dan berulang.</p>
                    <div class="book-callout"><strong>Prinsip Inti</strong>Jangan bertanya seberapa tinggi target bulan ini. Tanyakan sistem sekecil apa yang tetap sanggup dijaga di hari paling lelah.</div>
                `
            },
            {
                runningTitle: "Bab 2 · Aturan Dua Menit",
                chapterTag: "BAB 02",
                heading: "Aturan Dua Menit",
                body: `
                    <p class="drop-cap">Bagian tersulit dari kebiasaan baik adalah melewati ambang pintu untuk memulainya. Perkecil kebiasaan barumu hingga selesai kurang dari dua menit:</p>
                    <ul class="book-list">
                        <li>“Membaca satu bab” menjadi <strong>“membaca satu paragraf sebelum tidur”</strong>.</li>
                        <li>“Olahraga 45 menit” menjadi <strong>“peregangan dua menit setelah bangun”</strong>.</li>
                        <li>“Menulis catatan panjang” menjadi <strong>“menulis satu kalimat tentang hari ini”</strong>.</li>
                    </ul>
                `
            },
            {
                runningTitle: "Bab 3 · Menata Ruang",
                chapterTag: "BAB 03",
                heading: "Menata Ruang, Menata Pikiran",
                body: `
                    <p class="drop-cap">Lingkungan diam-diam mengarahkan keputusan kita sepanjang hari. Letakkan buku di meja yang langsung terlihat mata, dan beri sedikit hambatan pada kebiasaan yang menyita fokus seperti meletakkan ponsel jauh dari bantal.</p>
                    <div class="book-quote">“Disiplin yang tenang adalah menata meja sehingga pilihan baik menjadi jalan termudah.”</div>
                `
            },
            {
                runningTitle: "Bab 4 · Saat Hari Berat",
                chapterTag: "BAB 04",
                heading: "Jangan Lewatkan Dua Kali Beruntun",
                body: `
                    <p class="drop-cap">Melewatkan satu hari tidak merusak kebiasaan yang sudah dibangun berminggu-minggu. Yang merusak adalah keputusan berhenti total setelah satu hari terlewat.</p>
                    <p>Siapkan <em>versi darurat</em> untuk hari tersibuk: cukup buka satu halaman atau berjalan lima menit agar rantai kebiasaan tetap tersambung.</p>
                `
            },
            {
                runningTitle: "Penutup · Lembar Aksi",
                chapterTag: "PENUTUP",
                heading: "Lembar Aksi 30 Hari",
                body: `
                    <p class="drop-cap">Pilih <strong>satu kebiasaan saja</strong> untuk tiga puluh hari ke depan:</p>
                    <ul class="book-list">
                        <li><strong>1. Pasangkan pemicu:</strong> “Setelah [rutinitas lama], aku lakukan [langkah 2 menit].”</li>
                        <li><strong>2. Siapkan ruang:</strong> Taruh alat pendukung di depan mata.</li>
                        <li><strong>3. Tandai kalender:</strong> Beri centang sederhana tiap selesai.</li>
                    </ul>
                `
            }
        ]
    },

    32: {
        subtitle: "Kisah Persahabatan dan Peta Langit yang Hilang",
        edition: "Edisi Orisinal Gratis • Cetakan Pertama",
        isbn: "978-623-00-0032-9",
        pages: [
            {
                runningTitle: "Bab 1 · Mercusuar Lama",
                chapterTag: "BAB 01",
                heading: "Peta Kuning di Loteng Mercusuar",
                body: `
                    <p class="drop-cap">Angin pagi dari teluk membawa bau garam saat Nala, Bimo, dan Sari membersihkan loteng mercusuar tua milik kakek Nala. Di balik peti kompas berdebu, sebuah tabung tembaga terjatuh dan menggelinding ke kaki mereka.</p>
                    <p>Di dalamnya tergulung peta kain yang menggambar sebuah gugusan pulau melayang di atas kabut pagi: <strong>Pulau Awan</strong>, lengkap dengan catatan kecil tentang angin selatan yang hanya bertiup sebulan sekali.</p>
                `
            },
            {
                runningTitle: "Bab 2 · Perahu Layar Kecil",
                chapterTag: "BAB 02",
                heading: "Berlayar Menembus Kabut Perak",
                body: `
                    <p class="drop-cap">Dengan perahu layar biru yang mereka perbaiki bersama selama seminggu, ketiganya berangkat saat fajar. Bimo memegang kemudi, Sari membaca arah angin, sementara Nala mencocokkan bentuk karang dengan simbol pada peta.</p>
                    <p>Semakin jauh dari dermaga, kabut putih turun perlahan hingga permukaan laut tampak menyatu dengan langit. Tepat ketika mereka hampir berbalik arah, puncak tebing hijau bermahkota air terjun muncul di balik tirai awan.</p>
                `
            },
            {
                runningTitle: "Bab 3 · Jembatan Tali",
                chapterTag: "BAB 03",
                heading: "Tantangan di Lembah Gema",
                body: `
                    <p class="drop-cap">Pulau itu bukan pulau biasa—di puncak bukitnya tumbuh taman lonceng angin alami dari bambu liar yang berbunyi merdu tiap ditiup bayu laut. Namun jembatan kayu menuju puncak sudah lapuk di dua sisinya.</p>
                    <p>Alih-alih memaksakan diri menyeberang sendiri-sendiri, mereka menyusun papan cadangan dan saling mengikat tali pengaman. Langkah demi langkah terasa lebih ringan ketika dijaga bersama.</p>
                `
            },
            {
                runningTitle: "Bab 4 · Kompas Kakek",
                chapterTag: "BAB 04",
                heading: "Harta yang Sebenarnya",
                body: `
                    <p class="drop-cap">Di puncak Pulau Awan tidak ada peti emas, melainkan sebuah menara pandang kayu dengan teropong kuningan yang menghadap ke seluruh kepulauan di bawah awan. Di dindingnya terukir pesan sang kakek:</p>
                    <div class="book-quote">“Pulau ini hanya dapat dicapai oleh mereka yang cukup sabar membaca angin dan cukup berani percaya pada sahabatnya.”</div>
                    <p>Sore itu mereka pulang membawa peta yang kini punya tiga tanda tangan baru di sudut bawahnya.</p>
                `
            }
        ]
    },

    33: {
        subtitle: "Menelusuri Rimba Tropis dan Suara Alam",
        edition: "Edisi Orisinal Gratis • Cetakan Pertama",
        isbn: "978-623-00-0033-6",
        pages: [
            {
                runningTitle: "Bab 1 · Gerbang Rimba",
                chapterTag: "BAB 01",
                heading: "Di Bawah Kanopi Tiga Puluh Meter",
                body: `
                    <p class="drop-cap">Begitu tim peneliti muda melangkah melewati batas desa menuju hutan hujan, suhu udara langsung turun beberapa derajat. Sinar matahari pagi menembus dedaunan raksasa seperti sorot lampu panggung di atas lumut basah.</p>
                    <p>Rimba bukan ruang yang sunyi. Dari atas kanopi terdengar sahut-sahutan burung rangkong, sementara di lantai hutan serangga kecil bekerja tanpa henti mengurai daun gugur menjadi tanah subur.</p>
                `
            },
            {
                runningTitle: "Bab 2 · Sungai Jernih",
                chapterTag: "BAB 02",
                heading: "Jejak di Tepi Air",
                body: `
                    <p class="drop-cap">Di tepi sungai berbatu bening, Tari mencatat beragam anggrek liar dan tanaman paku yang tumbuh menempel di batang pohon tua. Setiap tanaman ternyata punya perannya sendiri dalam menahan air hujan agar tidak langsung turun menjadi banjir.</p>
                    <div class="book-callout"><strong>Catatan Lapangan</strong>Satu pohon besar di hutan hujan dapat menjadi rumah bagi ratusan jenis lumut, serangga, burung, dan mamalia kecil sekaligus.</div>
                `
            },
            {
                runningTitle: "Bab 3 · Malam di Pos Penjaga",
                chapterTag: "BAB 03",
                heading: "Simfoni Malam Hutan",
                body: `
                    <p class="drop-cap">Saat senja turun, giliran katak pohon dan jangkrik yang mengambil alih panggung. Pak Jaka, penjaga hutan setempat, bercerita bagaimana masyarakat adat menjaga wilayah hulu sungai lewat aturan panen bijak yang diwariskan turun-temurun.</p>
                    <p>Menjaga hutan bukan berarti melarang manusia dekat dengan alam, melainkan belajar hidup berdampingan tanpa mengambil melebihi kemampuan alam memulihkan diri.</p>
                `
            },
            {
                runningTitle: "Bab 4 · Pulang Membawa Pesan",
                chapterTag: "BAB 04",
                heading: "Menanam Kembali Harapan",
                body: `
                    <p class="drop-cap">Di hari terakhir ekspedisi, seluruh anggota tim ikut menanam bibit meranti dan buah hutan di tepi kawasan penyangga bersama anak-anak desa.</p>
                    <div class="book-quote">“Hutan hujan tidak meminta kita menyelamatkannya dalam sehari; ia hanya meminta kita berhenti merusaknya dan mulai merawat dari satu tunas kecil.”</div>
                `
            }
        ]
    }
};

/* Konten lengkap untuk SEMUA 14 KATEGORI di data.js */
window.CATEGORY_BOOKS = {
    "Pengembangan Diri": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#e8c06e" stroke-opacity="0.45" stroke-width="1.2"/><circle cx="94" cy="44" r="10" fill="#e8c06e" fill-opacity="0.88"/><path d="M32 98 H54 V84 H74 V70 H94 V58 H110" stroke="#fff7e2" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 62 Q58 46 66 64 Q50 68 40 62 Z" fill="#8fd6bd" fill-opacity="0.72"/></svg>`,
        subtitle: "Edisi Ringkasan & Panduan Praktis Pengembangan Diri",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar",
                chapterTag: "PENGANTAR BACAAN",
                heading: "Memahami Gagasan Utama",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} mengajak pembaca meninjau ulang cara kita mengambil keputusan, merespons tekanan, dan membentuk kebiasaan harian. ${book.description}</p>
                    <p>Membaca buku pengembangan diri paling efektif ketika tidak hanya berhenti pada rasa terinspirasi, tetapi langsung diterjemahkan menjadi satu percobaan kecil dalam rutinitas pekan ini.</p>
                    <div class="book-quote">“${book.review}”</div>
                `
            },
            {
                runningTitle: "Bab 1 · Pola Pikir",
                chapterTag: "BAB 01",
                heading: "Mengenali Apa yang Bisa Dikendalikan",
                body: `
                    <p class="drop-cap">Sebagian besar kelelahan mental muncul saat energi kita habis untuk mengkhawatirkan hal-hal di luar jangkauan tangan: reaksi orang lain, hasil instan, atau masa lalu yang tidak bisa diputar ulang.</p>
                    <p>Langkah pertama bertumbuh adalah memusatkan perhatian pada tiga hal yang sepenuhnya milikmu: kualitas persiapan, sikap saat menghadapi hambatan, dan konsistensi tindakan kecil setiap hari.</p>
                `
            },
            {
                runningTitle: "Bab 2 · Sistem Harian",
                chapterTag: "BAB 02",
                heading: "Membangun Ritme yang Realistis",
                body: `
                    <p class="drop-cap">Perubahan drastis sering kali cepat padam karena bertabrakan dengan jadwal nyata. Gantilah target ekstrem dengan kebiasaan mikro yang bisa dijalankan kurang dari lima menit.</p>
                    <ul class="book-list">
                        <li><strong>Tentukan pemicu jelas:</strong> Kaitkan kebiasaan baru setelah aktivitas yang sudah rutin dilakukan.</li>
                        <li><strong>Kurangi gesekan:</strong> Siapkan alat pendukung sebelum waktunya tiba.</li>
                        <li><strong>Rayakan kehadiran:</strong> Tetap hadir di hari sibuk jauh lebih penting daripada tampil sempurna sesekali.</li>
                    </ul>
                `
            },
            {
                runningTitle: "Bab 3 · Fokus & Prioritas",
                chapterTag: "BAB 03",
                heading: "Memilih yang Benar-Benar Penting",
                body: `
                    <p class="drop-cap">Sibuk sepanjang hari belum tentu berarti bergerak maju. Setiap pagi, pilih paling banyak tiga pekerjaan utama yang dampaknya paling besar bagi tujuan jangka panjangmu.</p>
                    <div class="book-callout"><strong>Latihan Singkat</strong>Tuliskan satu hal yang perlu kamu mulai minggu ini, dan satu gangguan yang rela kamu kurangi agar perhatianmu kembali utuh.</div>
                `
            },
            {
                runningTitle: "Bab 4 · Refleksi",
                chapterTag: "BAB 04",
                heading: "Evaluasi Tenang Setiap Akhir Pekan",
                body: `
                    <p class="drop-cap">Luangkan sepuluh menit setiap Minggu sore untuk menengok perjalanan sepekan tanpa menghakimi diri sendiri. Catat apa yang berjalan baik, hambatan apa yang muncul, dan penyesuaian kecil untuk pekan berikutnya.</p>
                    <p>Dengan siklus refleksi yang ramah, kegagalan kecil berubah menjadi data berharga untuk terus bertumbuh.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Langkah Pertama Setelah Menutup Buku",
                body: `
                    <p class="drop-cap">Gagasan terbaik di dalam <em>${book.title}</em> baru terasa manfaatnya ketika berpindah dari halaman kertas ke tindakan nyata.</p>
                    <div class="book-quote">“Tidak perlu menunggu kondisi sempurna. Mulai dari satu langkah paling sederhana yang sanggup kamu lakukan hari ini.”</div>
                `
            }
        ]
    },

    "Fiksi": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f0d28a" stroke-opacity="0.42" stroke-width="1.2"/><path d="M84 36 A22 22 0 1 0 84 74 A17 17 0 0 1 84 36 Z" fill="#f0d28a" fill-opacity="0.9"/><line x1="46" y1="84" x2="36" y2="104" stroke="#cfe3f7" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/><line x1="68" y1="86" x2="58" y2="106" stroke="#cfe3f7" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/><line x1="90" y1="84" x2="80" y2="104" stroke="#cfe3f7" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/></svg>`,
        subtitle: "Edisi Apresiasi & Pembacaan Tema Novel",
        buildPages: (book) => [
            {
                runningTitle: "Prolog",
                chapterTag: "PENGANTAR KISAH",
                heading: "Memasuki Dunia Cerita",
                body: `
                    <p class="drop-cap">Di dalam <strong>${book.title}</strong>, ${book.author} merangkai kisah yang menyentuh sisi paling manusiawi dari kehidupan. ${book.description}</p>
                    <p>Sebuah novel yang kuat tidak sekadar menceritakan peristiwa demi peristiwa, melainkan mengajak kita duduk di samping para tokohnya saat mereka menghadapi pilihan yang tak mudah.</p>
                    <div class="book-quote">“${book.review}”</div>
                `
            },
            {
                runningTitle: "Bagian 1 · Tokoh & Latar",
                chapterTag: "BAGIAN 01",
                heading: "Jejak Tokoh dan Ruang Ingatan",
                body: `
                    <p class="drop-cap">Setiap cerita fiksi berdiri di atas suasana latar yang hidup—mulai dari kota yang berubah oleh waktu, ruang keluarga yang menyimpan rahasia, hingga tempat-tempat sunyi tempat tokoh utama belajar memahami dirinya.</p>
                    <p>Perhatikan bagaimana detail-detail kecil seperti aroma hujan, percakapan singkat di meja makan, atau benda kenangan menjadi jembatan emosi sepanjang alur.</p>
                `
            },
            {
                runningTitle: "Bagian 2 · Konflik",
                chapterTag: "BAGIAN 02",
                heading: "Persimpangan Pilihan dan Kehilangan",
                body: `
                    <p class="drop-cap">Konflik utama dalam novel ini memperlihatkan bahwa tumbuh dewasa sering kali berarti menerima bahwa tidak semua hal dapat kita genggam selamanya. Persahabatan diuji oleh jarak, sementara kesetiaan diuji oleh zaman.</p>
                    <div class="book-callout"><strong>Sudut Pandang Pembaca</strong>Saat membaca fiksi, coba tanyakan: bila berada di posisi tokoh utama, keputusan apa yang kira-kira akan kamu ambil?</div>
                `
            },
            {
                runningTitle: "Bagian 3 · Makna",
                chapterTag: "BAGIAN 03",
                heading: "Harapan yang Menetap Setelah Halaman Terakhir",
                body: `
                    <p class="drop-cap">Bahkan di tengah perpisahan dan perubahan besar, selalu ada benang harapan yang membuat para tokohnya terus melangkah. Ingatan bukan beban yang menahan kaki, melainkan lentera agar kita tidak melupakan siapa diri kita.</p>
                    <p>Inilah alasan karya fiksi yang jujur sering terasa seperti cermin bagi pengalaman hidup pembacanya sendiri.</p>
                `
            }
        ]
    },

    "Cerita Pendek": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f3d48c" stroke-opacity="0.45" stroke-width="1.2"/><path d="M44 82 C44 62 96 62 96 82 C96 96 84 104 70 104 C56 104 44 96 44 82 Z" stroke="#fff5dc" stroke-width="2" fill="#f3d48c" fill-opacity="0.22"/><path d="M58 54 Q62 44 58 36 M72 52 Q76 42 72 34 M84 54 Q88 44 84 36" stroke="#f3d48c" stroke-width="1.8" stroke-linecap="round"/></svg>`,
        subtitle: "Edisi Apresiasi & Bacaan Cerita Pendek",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar",
                chapterTag: "PENGANTAR CERPEN",
                heading: "Kekuatan Kisah dalam Ruang Singkat",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} menunjukkan bagaimana cerita pendek mampu memadatkan emosi, ironi, dan perenungan dalam beberapa lembar halaman saja. ${book.description}</p>
                    <div class="book-quote">“${book.review}”</div>
                `
            },
            {
                runningTitle: "Bab 1 · Potongan Hidup",
                chapterTag: "PEMBACAAN 01",
                heading: "Satu Momen yang Mengubah Cara Pandang",
                body: `
                    <p class="drop-cap">Berbeda dengan novel yang membentangkan perjalanan panjang, cerita pendek memotret satu irisan kehidupan paling tajam. Dari satu percakapan atau satu kejadian sehari-hari, terbukalah pertanyaan besar tentang manusia dan nilai yang diyakininya.</p>
                    <p>Setiap kalimat dipilih hemat agar pembaca ikut mengisi ruang jeda di antara baris-barisnya.</p>
                `
            },
            {
                runningTitle: "Bab 2 · Simbol & Satir",
                chapterTag: "PEMBACAAN 02",
                heading: "Membaca Lapisan Makna di Balik Tokoh",
                body: `
                    <p class="drop-cap">Dalam tradisi cerpen Indonesia, objek sederhana—seperti secangkir kopi, bangunan tua, atau dialog warga—kerap menyimpan simbol tentang idealisme, keikhlasan, maupun kritik sosial yang halus namun mengena.</p>
                    <div class="book-callout"><strong>Tips Menikmati Cerpen</strong>Baca ulang paragraf penutup secara perlahan. Di situlah biasanya gema makna cerita menetap paling lama.</div>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "REFLEKSI",
                heading: "Gema Cerita di Keseharian",
                body: `
                    <p class="drop-cap">Cerita pendek yang baik tidak selesai saat titik terakhir tercapai; ia justru baru dimulai di dalam kepala pembacanya, mengajak kita melihat peristiwa sederhana di sekitar dengan mata yang lebih peka.</p>
                `
            }
        ]
    },

    "Sastra": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f0c978" stroke-opacity="0.45" stroke-width="1.2"/><path d="M96 34 C76 40 56 62 46 96 L56 98 C62 84 72 74 88 64 C78 66 70 68 62 72 C72 56 84 44 96 34 Z" fill="#f0c978" fill-opacity="0.86"/><path d="M36 106 H104" stroke="#fff5dc" stroke-opacity="0.7" stroke-width="1.6"/></svg>`,
        subtitle: "Edisi Pengantar & Kajian Karya Sastra Klasik",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar Sastra",
                chapterTag: "PENGANTAR",
                heading: "Mengapa Karya Sastra Tetap Hidup Lintas Zaman",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} berdiri sebagai bacaan sastra yang terus dibicarakan lintas generasi. ${book.description}</p>
                    <p>Karya sastra klasik bertahan lama karena persoalan yang diangkatnya—martabat manusia, kebebasan berpikir, identitas, dan kegelisahan batin—selalu menemukan gema baru di setiap zaman.</p>
                    <div class="book-quote">“${book.review}”</div>
                `
            },
            {
                runningTitle: "Bab 1 · Konteks Zaman",
                chapterTag: "KAJIAN 01",
                heading: "Membaca Zaman Melalui Suara Tokoh",
                body: `
                    <p class="drop-cap">Setiap karya sastra lahir dari kegelisahan sosial dan sejarah pada masanya. Dengan memahami latar zaman penulisnya, kita dapat menangkap mengapa keberanian bersuara dan memperjuangkan pendidikan menjadi tema yang begitu menyala.</p>
                `
            },
            {
                runningTitle: "Bab 2 · Konflik Batin",
                chapterTag: "KAJIAN 02",
                heading: "Paradoks Manusia dan Pilihan Moral",
                body: `
                    <p class="drop-cap">Tokoh dalam sastra besar jarang hitam-putih. Mereka ragu, jatuh, belajar, dan berdebat dengan nuraninya sendiri. Justru dari ketegangan batin itulah pembaca diajak melatih empati dan daya pikir kritis.</p>
                    <div class="book-callout"><strong>Pertanyaan Diskusi</strong>Nilai kemanusiaan apa dari kisah ini yang menurutmu masih sangat relevan dengan kehidupan masyarakat hari ini?</div>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Sastra Sebagai Ruang Dialog",
                body: `
                    <p class="drop-cap">Membaca <em>${book.title}</em> secara utuh kelak akan membuka lapisan bahasa dan emosi yang jauh lebih kaya. Jadikan ringkasan pengantar ini sebagai peta awal untuk menyelami karya lengkapnya.</p>
                `
            }
        ]
    },

    "Komik": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#fbe29d" stroke-opacity="0.45" stroke-width="1.2"/><rect x="34" y="38" width="32" height="30" rx="4" stroke="#fff6dd" stroke-width="2" fill="#fbe29d" fill-opacity="0.2"/><rect x="74" y="38" width="32" height="30" rx="4" stroke="#fff6dd" stroke-width="2"/><rect x="34" y="76" width="72" height="28" rx="4" stroke="#fff6dd" stroke-width="2" fill="#fbe29d" fill-opacity="0.14"/><path d="M56 54 L64 46 L60 54 L66 56 L58 62 Z" fill="#fbe29d"/></svg>`,
        subtitle: "Edisi Cerita Visual & Apresiasi Komik Indonesia",
        buildPages: (book) => [
            {
                runningTitle: "Panel Pembuka",
                chapterTag: "PENGANTAR KOMIK",
                heading: "Bercerita Lewat Gambar dan Dialog",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} membawa kesegaran khas komik Indonesia. ${book.description}</p>
                    <p>Dalam dunia komik, humor, aksi, dan nilai keberanian disampaikan lewat perpaduan ekspresi karakter, tempo antar-panel, dan dialog yang dekat dengan keseharian pembaca.</p>
                `
            },
            {
                runningTitle: "Episode 1 · Karakter",
                chapterTag: "EPISODE 01",
                heading: "Tokoh Ikonik yang Dekat dengan Pembaca",
                body: `
                    <p class="drop-cap">Kekuatan utama komik yang dicintai terletak pada karakter yang mudah diingat. Entah lewat tingkah jenaka menghadapi problem sehari-hari atau keteguhan membela kebenaran, tokohnya mencerminkan semangat dan tawa masyarakat kita.</p>
                    <div class="book-quote">“Di balik tawa dan panel penuh aksi, komik sering menyimpan pesan keberanian dan kepedulian sosial yang jujur.”</div>
                `
            },
            {
                runningTitle: "Episode 2 · Alur Panel",
                chapterTag: "EPISODE 02",
                heading: "Irama Cerita dari Panel ke Panel",
                body: `
                    <p class="drop-cap">Perhatikan bagaimana komikus membangun kejutan: panel lebar digunakan untuk adegan dramatis atau klimaks humor, sedangkan panel rapat mempercepat ketegangan aksi.</p>
                    <div class="book-callout"><strong>Tahukah Kamu?</strong>Komik Indonesia memiliki sejarah panjang sejak era komik wayang dan pahlawan super klasik hingga komik strip digital masa kini.</div>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Mendukung Karya Komikus Lokal",
                body: `
                    <p class="drop-cap">Membaca komik melatih imajinasi visual sekaligus kecintaan pada cerita lokal. Lanjutkan petualanganmu dengan membaca edisi komik terbitan resmi karya ${book.author}.</p>
                `
            }
        ]
    },

    "Bisnis dan Ekonomi": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f0c467" stroke-opacity="0.45" stroke-width="1.2"/><rect x="38" y="78" width="12" height="24" rx="2" fill="#9cd3db" fill-opacity="0.72"/><rect x="57" y="64" width="12" height="38" rx="2" fill="#c7e8ec" fill-opacity="0.82"/><rect x="76" y="50" width="12" height="52" rx="2" fill="#f0c467" fill-opacity="0.9"/><path d="M36 68 L58 54 L76 42 L102 32" stroke="#fff7e2" stroke-width="2" stroke-linecap="round"/></svg>`,
        subtitle: "Edisi Ringkasan Literasi Keuangan & Strategi Usaha",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar",
                chapterTag: "LITERASI FINANSIAL",
                heading: "Mengelola Uang dengan Kepala Dingin",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} membuka percakapan penting mengenai cara manusia memandang uang, risiko, dan keputusan ekonomi. ${book.description}</p>
                    <p>Keberhasilan finansial jarang ditentukan oleh kecerdasan berhitung semata, melainkan oleh perilaku, kesabaran, dan kedisiplinan menjaga arus kas dalam jangka panjang.</p>
                `
            },
            {
                runningTitle: "Bab 1 · Aset & Arus Kas",
                chapterTag: "BAB 01",
                heading: "Membedakan Aset Produktif dan Pengeluaran",
                body: `
                    <p class="drop-cap">Prinsip dasar keuangan sehat adalah memastikan aliran dana masuk lebih besar daripada pengeluaran konsumtif, lalu mengalihkan selisihnya ke dana darurat dan aset yang bertumbuh.</p>
                    <ul class="book-list">
                        <li><strong>Catat arus kas:</strong> Kenali pos pengeluaran terbesar setiap bulan.</li>
                        <li><strong>Sisihkan di awal:</strong> Tabung sebelum berbelanja, bukan dari sisa akhir bulan.</li>
                        <li><strong>Siapkan sabuk pengaman:</strong> Bangun dana darurat bertahap mulai dari 1 hingga 6 bulan kebutuhan wajib.</li>
                    </ul>
                `
            },
            {
                runningTitle: "Bab 2 · Psikologi Uang",
                chapterTag: "BAB 02",
                heading: "Mengenali Batas “Cukup”",
                body: `
                    <p class="drop-cap">Salah satu keterampilan keuangan paling sulit adalah berhenti membandingkan gaya hidup dengan orang lain. Mengetahui arti <em>cukup</em> melindungi kita dari keputusan spekulatif dan utang yang tidak perlu.</p>
                    <div class="book-callout"><strong>Prinsip Penting</strong>Waktu dan efek majemuk adalah sahabat terbaik investor yang sabar. Konsistensi kecil bertahun-tahun sering mengalahkan langkah tergesa-gesa.</div>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Evaluasi Keuangan Akhir Bulan",
                body: `
                    <p class="drop-cap">Luangkan dua puluh menit di akhir bulan untuk meninjau catatan keuanganmu. Uang yang terkelola rapi memberi ketenangan untuk berkarya dan mengambil peluang lebih baik.</p>
                    <div class="book-quote">“Ketenangan finansial lahir dari kejelasan angka dan kesabaran menjaga kebiasaan baik.”</div>
                `
            }
        ]
    },

    "Kisah Inspiratif": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f0d28a" stroke-opacity="0.45" stroke-width="1.2"/><path d="M70 28 L79 56 L108 56 L84 73 L93 102 L70 85 L47 102 L56 73 L32 56 L61 56 Z" fill="#f0d28a" fill-opacity="0.86"/></svg>`,
        subtitle: "Edisi Ringkasan & Refleksi Perjuangan Hidup",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar",
                chapterTag: "KISAH INSPIRATIF",
                heading: "Mimpi yang Tumbuh di Tengah Keterbatasan",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} mengingatkan kita bahwa keterbatasan awal tidak pernah menjadi batas akhir dari mimpi seseorang. ${book.description}</p>
                    <p>Kisah-kisah perjuangan yang hangat menyalakan kembali keyakinan bahwa ketekunan, doa, dan persahabatan mampu membuka pintu yang semula tampak mustahil.</p>
                `
            },
            {
                runningTitle: "Bab 1 · Keberanian Bermimpi",
                chapterTag: "BAB 01",
                heading: "Memeluk Cita-Cita Tanpa Malu",
                body: `
                    <p class="drop-cap">Langkah paling berani sering kali adalah berani menuliskan impian saat keadaan sekitar belum menjanjikan apa-apa. Dari keberanian kecil itulah muncul energi untuk belajar lebih giat dan bekerja lebih tekun.</p>
                    <div class="book-quote">“Bermimpilah dengan berani, lalu bayar mimpi itu dengan kerja keras yang jujur setiap hari.”</div>
                `
            },
            {
                runningTitle: "Bab 2 · Daya Tahan",
                chapterTag: "BAB 02",
                heading: "Dukungan Keluarga dan Sahabat",
                body: `
                    <p class="drop-cap">Tidak ada perjalanan panjang yang ditempuh benar-benar sendirian. Dalam kisah inspiratif ini, kehadiran guru yang percaya, orang tua yang tulus, dan sahabat seperjuangan menjadi penguat saat langkah terasa berat.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "REFLEKSI",
                heading: "Menyalakan Langkahmu Sendiri",
                body: `
                    <p class="drop-cap">Setelah membaca pengantar <em>${book.title}</em>, ingat kembali satu mimpi lama yang sempat kamu simpan. Apa satu tindakan kecil yang bisa kamu lakukan pekan ini untuk mendekatinya?</p>
                `
            }
        ]
    },

    "Sains dan Teknologi": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="52" stroke="#e8c87a" stroke-opacity="0.38" stroke-width="1" stroke-dasharray="4 4"/><ellipse cx="70" cy="70" rx="50" ry="19" transform="rotate(-28 70 70)" stroke="#e8c87a" stroke-opacity="0.82" stroke-width="1.5"/><ellipse cx="70" cy="70" rx="50" ry="19" transform="rotate(28 70 70)" stroke="#c7d8f5" stroke-opacity="0.6" stroke-width="1.2"/><circle cx="70" cy="70" r="11" fill="#e8c87a" fill-opacity="0.92"/></svg>`,
        subtitle: "Edisi Pengantar Sains Populer & Semesta",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar Sains",
                chapterTag: "SAINS & SEMESTA",
                heading: "Rasa Ingin Tahu Sebagai Awal Penemuan",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} membawa gagasan besar tentang alam semesta ke dalam bahasa yang akrab dan memikat. ${book.description}</p>
                    <p>Sains dimulai dari keberanian menengadah ke langit, mengamati pola alam secara cermat, lalu menguji setiap dugaan melalui bukti dan eksperimen.</p>
                `
            },
            {
                runningTitle: "Bab 1 · Cahaya & Waktu",
                chapterTag: "BAB 01",
                heading: "Ruang, Waktu, dan Kurir Cahaya",
                body: `
                    <p class="drop-cap">Di alam semesta yang mahaluas, cahaya melaju sekitar 300.000 kilometer per detik. Karena jarak antarbintang begitu jauh, memandang langit malam berarti menyaksikan cahaya masa lalu yang baru saja tiba di mata kita.</p>
                    <div class="book-callout"><strong>Fakta Menarik</strong>Cahaya Matahari membutuhkan sekitar delapan menit untuk mencapai Bumi, sedangkan cahaya dari galaksi Andromeda menempuh perjalanan sekitar 2,5 juta tahun.</div>
                `
            },
            {
                runningTitle: "Bab 2 · Gravitasi & Bintang",
                chapterTag: "BAB 02",
                heading: "Dapur Unsur di Jantung Bintang",
                body: `
                    <p class="drop-cap">Gravitasi menuntun awan gas membentuk bintang dan menjaga planet tetap berada pada orbitnya. Di dalam bintang purba, reaksi fusi menempa karbon, oksigen, dan besi—unsur yang kelak menyusun planet serta tubuh kita sendiri.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Menjaga Semangat Bertanya",
                body: `
                    <p class="drop-cap">Memahami luasnya semesta menumbuhkan kerendahan hati sekaligus kekaguman. Teruslah bertanya dan menelusuri karya ilmiah lengkapnya untuk memperdalam pemahamanmu.</p>
                    <div class="book-quote">“Semakin banyak kita mengetahui tentang semesta, semakin indah pertanyaan baru yang terbuka di hadapan kita.”</div>
                `
            }
        ]
    },

    "Sejarah": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#ecc574" stroke-opacity="0.48" stroke-width="1.2"/><circle cx="70" cy="70" r="38" stroke="#ecc574" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 4"/><path d="M70 24 L76 62 L114 70 L76 78 L70 116 L64 78 L26 70 L64 62 Z" fill="#ecc574" fill-opacity="0.84"/><circle cx="70" cy="70" r="6" fill="#3b170e" stroke="#fff2d0" stroke-width="1.4"/></svg>`,
        subtitle: "Edisi Pengantar Kajian Sejarah & Perjalanan Bangsa",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar Sejarah",
                chapterTag: "KAJIAN SEJARAH",
                heading: "Membaca Masa Lalu untuk Memahami Hari Ini",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} membuka jendela penting atas perubahan sosial, politik, dan kemanusiaan di Nusantara. ${book.description}</p>
                    <p>Sejarah bukan sekadar daftar tahun dan nama tokoh, melainkan cerita panjang tentang keputusan manusia yang jejaknya masih kita rasakan sampai sekarang.</p>
                `
            },
            {
                runningTitle: "Bab 1 · Jaringan Nusantara",
                chapterTag: "BAB 01",
                heading: "Perjumpaan Budaya dan Jalur Niaga",
                body: `
                    <p class="drop-cap">Sejak berabad-abad lampau, kepulauan Nusantara terhubung oleh jalur maritim dan perdagangan rempah. Bandar-bandar pelabuhan menjadi ruang pertemuan bahasa, gagasan, dan tradisi dari berbagai penjuru dunia.</p>
                `
            },
            {
                runningTitle: "Bab 2 · Perubahan Sosial",
                chapterTag: "BAB 02",
                heading: "Kritik Sosial dan Kesadaran Keadilan",
                body: `
                    <p class="drop-cap">Masa kolonial melahirkan ketimpangan berat, tetapi sekaligus memantik suara-suara kritis, pers, dan gerakan pendidikan yang menyatukan kesadaran kebangsaan.</p>
                    <div class="book-callout"><strong>Cara Membaca Sejarah</strong>Selalu perhatikan siapa yang bercerita, sumber apa yang digunakan, dan bagaimana satu peristiwa berdampak berbeda pada tiap lapisan masyarakat.</div>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Merawat Ingatan Kolektif",
                body: `
                    <p class="drop-cap">Bangsa yang belajar dari sejarahnya akan melangkah lebih bijak menatap masa depan. Jadikan pengantar ini pintu masuk untuk membaca buku sejarah secara utuh.</p>
                `
            }
        ]
    },

    "Pendidikan": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#e8c06e" stroke-opacity="0.45" stroke-width="1.2"/><path d="M34 52 C48 46 62 48 70 56 C78 48 92 46 106 52 V96 C92 90 78 92 70 100 C62 92 48 90 34 96 Z" stroke="#fff7e2" stroke-width="2" fill="#e8c06e" fill-opacity="0.2"/><line x1="70" y1="56" x2="70" y2="100" stroke="#e8c06e" stroke-width="1.6"/></svg>`,
        subtitle: "Edisi Ringkasan Pemikiran & Praktik Pendidikan",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar Pendidikan",
                chapterTag: "PENDIDIKAN",
                heading: "Belajar Sebagai Ruang Dialog yang Memerdekakan",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} mengajak pendidik, orang tua, dan pelajar memaknai ulang proses belajar. ${book.description}</p>
                    <p>Pendidikan yang hidup tidak memperlakukan murid sebagai gelas kosong yang sekadar diisi hafalan, melainkan manusia utuh yang memiliki rasa ingin tahu dan potensi unik.</p>
                `
            },
            {
                runningTitle: "Bab 1 · Dialog di Kelas",
                chapterTag: "BAB 01",
                heading: "Dari Hafalan Menuju Pemahaman",
                body: `
                    <p class="drop-cap">Ketika ruang kelas membuka kesempatan bertanya, berdiskusi, dan mengaitkan pelajaran dengan realitas sehari-hari, belajar berubah dari kewajiban yang melelahkan menjadi petualangan intelektual.</p>
                    <div class="book-quote">“Mengajar dengan hati dimulai saat pendidik mau mendengar lebih dulu sebelum menuntut murid mengerti.”</div>
                `
            },
            {
                runningTitle: "Bab 2 · Mengenali Potensi",
                chapterTag: "BAB 02",
                heading: "Setiap Pembelajar Punya Cara Tumbuh Sendiri",
                body: `
                    <p class="drop-cap">Kecerdasan manusia hadir dalam banyak bentuk—bahasa, logika, seni, gerak, maupun kepekaan sosial. Pendekatan belajar yang hangat menghargai proses dan keberanian mencoba, bukan semata angka di lembar ujian.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Menjadi Pembelajar Sepanjang Hayat",
                body: `
                    <p class="drop-cap">Sekolah hanyalah salah satu babak; semangat belajar yang jujur dan terbuka akan terus menemani kita di setiap tahap kehidupan.</p>
                `
            }
        ]
    },

    "Puisi": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f0cb84" stroke-opacity="0.45" stroke-width="1.2"/><path d="M70 36 C86 52 94 68 94 82 C94 96 83 106 70 106 C57 106 46 96 46 82 C46 68 54 52 70 36 Z" stroke="#fff6e0" stroke-width="2" fill="#f0cb84" fill-opacity="0.22"/><line x1="70" y1="54" x2="70" y2="104" stroke="#f0cb84" stroke-width="1.5"/></svg>`,
        subtitle: "Edisi Apresiasi Puisi & Bait Reflektif",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar Puisi",
                chapterTag: "APRESIASI PUISI",
                heading: "Mendengarkan Musik di Balik Kata",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} memperlihatkan betapa kata-kata yang hemat mampu menyimpan rasa yang luas. ${book.description}</p>
                    <p>Puisi tidak perlu dibaca tergesa-gesa. Baca perlahan, bila perlu dengan suara pelan, agar jeda antarbaris dan citraan alamnya terasa hidup.</p>
                `
            },
            {
                runningTitle: "Bait 1 · Citraan",
                chapterTag: "BACAAN 01",
                heading: "Kesederhanaan yang Menyentuh",
                body: `
                    <p class="drop-cap">Dalam puisi modern Indonesia, hujan, angin, senja, dan jalan sepi kerap digunakan untuk membicarakan kerinduan, ketabahan, maupun semangat kebebasan yang menyala.</p>
                    <div class="book-quote">“Di sela kata yang paling hening, sering kali tersimpan perasaan yang paling jujur.”</div>
                `
            },
            {
                runningTitle: "Bait 2 · Irama & Jeda",
                chapterTag: "BACAAN 02",
                heading: "Ruang Sunyi di Antara Larik",
                body: `
                    <p class="drop-cap">Setiap pembaca dapat menangkap gema yang berbeda dari satu puisi yang sama, sebab pengalaman hidup kita ikut berbicara saat membaca bait-baitnya.</p>
                    <div class="book-callout"><strong>Coba Praktikkan</strong>Tuliskan empat baris puisi singkatmu sendiri tentang suasana cuaca hari ini tanpa memikirkan rima yang rumit.</div>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Merawat Kepekaan Rasa",
                body: `
                    <p class="drop-cap">Membaca puisi melatih kita melambat dan memperhatikan hal-hal halus yang sering terlewat di hari yang sibuk.</p>
                `
            }
        ]
    },

    "Biografi": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f0c978" stroke-opacity="0.45" stroke-width="1.2"/><circle cx="70" cy="54" r="15" stroke="#fff6e0" stroke-width="2" fill="#f0c978" fill-opacity="0.22"/><path d="M42 102 C45 84 56 76 70 76 C84 76 95 84 98 102" stroke="#fff6e0" stroke-width="2" stroke-linecap="round"/></svg>`,
        subtitle: "Edisi Ringkasan Perjalanan Hidup & Keteladanan",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar Biografi",
                chapterTag: "BIOGRAFI & MEMOAR",
                heading: "Belajar dari Pengalaman Nyata Manusia",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} membawa pembaca menyusuri perjalanan hidup yang penuh keputusan penting, ujian keteguhan, dan pencarian makna. ${book.description}</p>
                    <p>Membaca biografi memberi kita kesempatan belajar dari pengalaman puluhan tahun seseorang hanya dalam beberapa jam membaca.</p>
                `
            },
            {
                runningTitle: "Bab 1 · Titik Balik",
                chapterTag: "BAB 01",
                heading: "Momen yang Membentuk Karakter",
                body: `
                    <p class="drop-cap">Di balik tokoh besar yang dikenal luas, selalu ada masa ragu, kegagalan, dan pengorbanan yang panjang. Titik balik biasanya hadir ketika mereka memilih tetap setia pada prinsip meski jalannya sepi.</p>
                    <div class="book-quote">“Karakter seseorang paling jelas terlihat bukan saat semuanya berjalan mudah, melainkan saat ia bertahan di tengah badai.”</div>
                `
            },
            {
                runningTitle: "Bab 2 · Pelajaran Hidup",
                chapterTag: "BAB 02",
                heading: "Nilai yang Bisa Dibawa Pulang",
                body: `
                    <p class="drop-cap">Dari perjalanan dalam buku ini, kita belajar tentang pentingnya pendidikan, keberanian memaafkan, serta tanggung jawab untuk memberi manfaat bagi sesama.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Menulis Babak Hidupmu Sendiri",
                body: `
                    <p class="drop-cap">Kita tidak perlu meniru hidup siapa pun secara persis; cukup ambil keberanian dan kejujuran mereka sebagai bekal menulis cerita hidup kita sendiri.</p>
                `
            }
        ]
    },

    "Kesehatan dan Gaya Hidup": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#e8c06e" stroke-opacity="0.45" stroke-width="1.2"/><path d="M70 100 C46 84 36 68 42 52 C48 38 64 42 70 54 C76 42 92 38 98 52 C104 68 94 84 70 100 Z" stroke="#fff7e2" stroke-width="2" fill="#8fd6bd" fill-opacity="0.32"/></svg>`,
        subtitle: "Edisi Panduan Rutinitas Sehat & Keseimbangan Hidup",
        buildPages: (book) => [
            {
                runningTitle: "Pengantar",
                chapterTag: "GAYA HIDUP SEHAT",
                heading: "Merawat Tubuh dan Pikiran Secara Seimbang",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} mengajak kita melihat kesehatan bukan sebagai program singkat, melainkan kebiasaan harian yang ramah dan berkelanjutan. ${book.description}</p>
                    <div class="book-quote">“${book.review}”</div>
                `
            },
            {
                runningTitle: "Bab 1 · Empat Pilar",
                chapterTag: "BAB 01",
                heading: "Tidur, Gerak, Makan, dan Ketenangan",
                body: `
                    <p class="drop-cap">Kesehatan harian bertumpu pada empat pilar sederhana yang saling menguatkan:</p>
                    <ul class="book-list">
                        <li><strong>Tidur teratur:</strong> Beri tubuh waktu pemulihan yang cukup setiap malam.</li>
                        <li><strong>Gerak ringan rutin:</strong> Jalan kaki, peregangan, atau aktivitas fisik menyenangkan.</li>
                        <li><strong>Makan penuh kesadaran:</strong> Perbanyak makanan utuh, air putih, dan berhenti sebelum kekenyangan.</li>
                        <li><strong>Jeda pikiran:</strong> Sisihkan waktu tenang dan relasi sosial yang hangat.</li>
                    </ul>
                `
            },
            {
                runningTitle: "Bab 2 · Makna Harian",
                chapterTag: "BAB 02",
                heading: "Menemukan Alasan Bangun Pagi dengan Gembira",
                body: `
                    <p class="drop-cap">Hidup yang panjang dan bugar erat kaitannya dengan rasa memiliki tujuan harian—melakukan hal yang kita sukai, bermanfaat bagi sekitar, dan dikerjakan dengan ritme tidak tergesa-gesa.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Mulai dari Satu Kebiasaan Sehat Hari Ini",
                body: `
                    <p class="drop-cap">Pilih satu langkah ringan hari ini: minum segelas air setelah bangun, berjalan sepuluh menit di sore hari, atau tidur tiga puluh menit lebih awal malam ini.</p>
                `
            }
        ]
    },

    "Petualangan": {
        emblemSvg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="70" r="54" stroke="#f4cf7a" stroke-opacity="0.45" stroke-width="1.2"/><path d="M28 96 L56 50 L74 76 L88 58 L112 96 Z" stroke="#fff7e2" stroke-width="2" fill="#f4cf7a" fill-opacity="0.22"/><circle cx="94" cy="42" r="8" fill="#f4cf7a" fill-opacity="0.88"/></svg>`,
        subtitle: "Edisi Cerita Petualangan & Penjelajahan",
        buildPages: (book) => [
            {
                runningTitle: "Bab 1 · Awal Perjalanan",
                chapterTag: "PETUALANGAN",
                heading: "Melangkah Keluar dari Batas Kebiasaan",
                body: `
                    <p class="drop-cap"><strong>${book.title}</strong> karya ${book.author} membawa kita menyusuri jalur-jalur baru yang penuh kejutan. ${book.description}</p>
                    <p>Setiap petualangan besar selalu berawal dari satu pertanyaan sederhana: apa yang ada di balik cakrawala sana?</p>
                `
            },
            {
                runningTitle: "Bab 2 · Kerja Sama",
                chapterTag: "BAB 02",
                heading: "Menghadapi Rintangan Bersama",
                body: `
                    <p class="drop-cap">Di alam bebas, rencana bisa berubah sewaktu-waktu oleh cuaca dan medan. Ketenangan, rasa ingin tahu, serta kekompakan tim menjadi bekal paling berharga melebihi peralatan apa pun.</p>
                `
            },
            {
                runningTitle: "Penutup",
                chapterTag: "PENUTUP",
                heading: "Pulang dengan Wawasan Baru",
                body: `
                    <p class="drop-cap">Pada akhirnya, petualangan bukan hanya tentang tempat baru yang dikunjungi, melainkan tentang keberanian dan rasa syukur yang kita bawa pulang.</p>
                    <div class="book-quote">“Dunia terlalu luas untuk hanya dilihat dari satu jendela.”</div>
                `
            }
        ]
    }
};