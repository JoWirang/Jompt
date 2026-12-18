# PROMPT FINAL — Framehouse Studio

Buat replika 1:1 situs Framehouse Studio (https://framehousestudio.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header menghilang setelah scroll pertama dan tidak kembali | Scroll | Header terlihat hanya di atas; setelah scroll 0.7 layar pertama header tidak terlihat lagi di screenshot mana pun dan tidak muncul kembali saat scroll ke bawah | header .nav_component position:fixed top:0 (terverifikasi di CSS); mekanisme sembunyi saat scroll tidak ada di CSS (IX2/JS) | Terverifikasi |
| 2 | Carousel testimoni berganti slide tanpa klik | Load / Scroll | Carousel testimoni menampilkan slide berbeda di tampilan berikutnya (slide 2, lalu slide Luke Colusso, lalu slide 1 setelah reload) — konsisten dengan pergantian tanpa klik, tetapi timing dan pemicunya tidak teramati | autoplay 15 detik (data-delay=15000), transisi slide 600ms ease (data-duration=600, data-animation=slide) | Terverifikasi |
| 3 | Screenshot pertama homepage kosong putih, lalu hero muncul | Load | Screenshot pertama homepage seluruhnya kosong putih, lalu hero muncul — tanpa teks loader atau spinner yang terlihat | preloader ADA di HTML mentah (.preloader + .preloader_lottie, tampil sekali/hari via cookie preloaderSeen=true, max-age 86400); durasi animasi Lottie tidak ada di CSS/HTML | Terverifikasi |
| 4 | Frame video Work hitam/diam, "Unable to play media." | Load | Tiga kartu Work hitam di screenshot; data halaman untuk ketiganya berbunyi "Unable to play media." | 3 video Work autoplay+loop+muted+playsInline terverifikasi di HTML mentah (data-src, src diisi JS) | Terverifikasi |
| 5 | Gambar-gambar "pending" saat scroll | Load | Beberapa gambar dilaporkan masih loading ("pending") saat sampling selama scroll, termasuk gambar Work dan ikon sosial footer | tidak ada durasi loading gambar di CSS; video/gambar dimuat lazy via JS (data-src) | Terverifikasi |
| 6 | Isi testimoni slide 1 dan 2 (selain Luke Colusso) | Scroll | Slide 1 dan 2 hanya terpotong di page text ("I want you all to know how FAB everyone was yesterday! They filming was great - they were fun, profe…" dan "Framehouse Studio truly brought the success stories of our Thryv customers to life through captivating v…") — tidak dilengkapi | Tidak ditiming | BELUM terverifikasi |
| 7 | Isi menu (hamburger "Menu") | Klik | Menu TIDAK dibuka — isinya tidak terverifikasi | menu .nav_menu backdrop-filter blur(26px); tidak ada durasi buka/tutup menu di CSS; link transition color .2s | BELUM terverifikasi |
| 8 | Tautan "See more", "Our Story", "Download report now" | Klik | Tautan TIDAK diklik — tujuan/isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Video hero dan video Work diputar / durasi | Load | Frame video tetap diam/hitam di screenshot; apakah video diputar, apa isinya saat bergerak, atau durasinya tidak terverifikasi | video hero autoplay+loop+muted+playsInline terverifikasi (data-src visual_domain_2025_-_looped_live_action_reel (1080p).mp4; src diisi JS); 13 <video> total (6 src langsung + 7 data-src) | BELUM terverifikasi |
| 10 | Halaman blog 2–5 dan isi lengkap artikel | Scroll | Hanya halaman 1 daftar blog yang diobservasi; halaman 2–5 dan isi artikel tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader bernama / splash screen | Load | Tidak ada teks loader atau spinner yang terlihat (screenshot pertama kosong putih, tetapi tidak ada loader yang dapat ditegaskan) | preloader ADA di HTML mentah (.preloader + .preloader_lottie); durasi animasi Lottie tidak ada di CSS/HTML | TIDAK ada |
| 12 | Cookie dialog | Load / Scroll | Tidak ada cookie dialog, announcement bar, atau pop-up yang terlihat | tidak ada elemen cookie dialog di HTML mentah (satu-satunya 'cookie' adalah cookie preloaderSeen untuk preloader) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://framehousestudio.example (redirect dari framehousestudio.example) — dicek terminal 27 Nov 2026. Homepage 155.479 byte. 1 file CSS eksternal (Webflow shared, 124.129 karakter) + 12 blok <style> inline (11.634 karakter) = total 135.763 karakter.

Font: Founders Grotesk X Condensed (heading, uppercase; .heading-style-h1 9rem desktop / 4rem / 3rem di breakpoint), PP Editorial New, Suisse Intl. H1 "We Craft" adalah gambar SVG (role=heading, aria-level 1) + <h1 id="titleId" class="page_title_hidden"> tersembunyi.

Warna token: #D3D3D3, #aaadb0, #ffdede, #f3f3f3 (sebagian besar nilai lain adalah default Webflow: #3898ec, #fafafa, #c8c8c8, #f0f0f0).

Prompt box / elemen utama: preloader (.preloader + .preloader_lottie, tampil sekali/hari via cookie preloaderSeen=true, max-age 86400); video hero (<video class="vimeo-wrapper vimeo-wrapper-home"> autoplay+loop+muted+playsInline, data-src visual_domain_2025_-_looped_live_action_reel (1080p).mp4) + 1 iframe hero (sizzle reel); slider testimoni Webflow (data-delay=15000, data-duration=600); header .nav_component position:fixed; menu .nav_menu (backdrop-filter blur 26px); 13 <video> total (semua autoplay).

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Slider testimoni (autoplay) | 15 detik | data-delay=15000 | HTML (atribut Webflow) |
| Slider testimoni (transisi slide) | 600ms | ease | HTML (data-duration=600) |
| Logo marquee (slide) | 35s | linear infinite | CSS |
| Spinner lightbox (spin) | 0.8s | linear infinite | CSS |
| Link menu (.nav_menu_link, color) | 0.2s | ease | CSS |
| Transisi generik | 0.2s / 0.3s / 0.4s | ease | CSS |
| Video hero + 3 video Work | autoplay+loop+muted+playsInline | — | HTML mentah (data-src, src diisi JS) |

Layout & mobile: breakpoint max-width 479/767/991px; .heading-style-h1 9rem desktop / 4rem / 3rem.

Yang BELUM TERAMATI: durasi animasi Lottie preloader tidak ada di CSS/HTML; mekanisme sembunyi header saat scroll tidak ada di CSS (IX2/JS); durasi buka/tutup menu tidak ada di CSS; tidak ada elemen cookie dialog di HTML mentah (satu-satunya "cookie" adalah cookie preloaderSeen untuk preloader).
