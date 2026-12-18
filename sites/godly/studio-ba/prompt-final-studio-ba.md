# PROMPT FINAL — Commonplace Prime

Buat replika 1:1 situs Commonplace Prime (https://commonplaceprime.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero slider berputar otomatis tanpa klik | Load | Foto hero berubah di antara dua tampilan atas pertama tanpa scroll atau klik, dan H1 di teks halaman berubah antar tampilan (slide pertama, lalu kedua, lalu ketiga) — hero adalah slider yang berputar otomatis | Tidak ditiming | Terverifikasi |
| 2 | Langkah Process "1 PLAN" / "2 VISUALIZE" / "3 ENJOY" terlihat di homepage | Scroll | Langkah "1 PLAN", "2 VISUALIZE", "3 ENJOY" beserta copy-nya terlihat di homepage saat scroll ke bawah | Tidak ditiming | Terverifikasi |
| 3 | Trending — 4 artikel dengan tautan "Discover" | Scroll | Empat artikel di "TRENDING" beserta tautan "Discover" dan excerpt yang berakhir "[…]" terlihat di homepage saat scroll ke bawah | Tidak ditiming | Terverifikasi |
| 4 | Showcase / Our Work di homepage | Scroll | Proyek-proyek di "Showcase" terlihat di homepage saat scroll ke bawah (L33, L22, L42-43, XT Group, Harman, Perion, Spaces- Innovate, Plus 500, L31) beserta entri "Articles" | kartu all .3s ease; judul .5s ease; revealWidth .5s ease (.showcase-card) | Terverifikasi |
| 5 | "Ready to start a conversation?" — 4 langkah + 2 tombol | Scroll | Empat langkah bernomor beserta tombol "Download our portfolio" dan "Book a consultation" terlihat di homepage | 1 <video> autoplay+muted+loop+playsInline di .consultation__video | Terverifikasi |
| 6 | Formulir "Let's Create Your Office" di homepage | Load | Formulir "Your Name" / "Your Email" / "Your Message" dengan tombol hitam "Send" terlihat di homepage bagian bawah | Tidak ditiming | Terverifikasi |
| 7 | Tautan "View all" dan "Discover" | Klik | Tautan "View all" dan "Discover" tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol "Download our portfolio" / "Book a consultation" | Klik | Tombol "Download our portfolio" dan "Book a consultation" tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tautan footer / navigasi / ikon sosial | Klik | Tautan footer, navigasi, ikon sosial, dan tombol "Contact us" tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Menu hamburger di header | Klik | Tanda hamburger/menu di kanan atas header tidak diklik — tujuan dan perilakunya tidak terverifikasi | nav overlay all .3s ease; item stagger .1–1s, delay 0–.9s; garis hamburger .3s | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader yang terlihat | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog | Load | Tidak ada cookie dialog yang muncul di kunjungan ini | 0 elemen banner cookie di HTML mentah (hanya string JS plugin consent) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://commonplaceprime.example — dicek terminal 27 Nov 2026, homepage 148.070 byte, CSS 5 file, total 186.353 karakter (app.css tema 130.956 + chaty 34.134 + swiper-bundle 18.065 + contact-form-7 2.894 + wpcf7-redirect 316).
- Font: Cako (display), Poppins (body), Noto Sans Hebrew.
- Warna token: #fff, #212121, kuning #FFFF56, #DCDCDC, #E7CCB1.
- Prompt box / elemen utama: tidak ada prompt box. Header `header` position:fixed top:0, height 80px, transition all .3s ease. Menu overlay `nav` position:fixed top:-100vh, transition all .3s ease; item menu translateX(100vw) → 0, durasi stagger .1–1 detik, delay 0–.9 detik; garis hamburger transition .3s.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header | 0,3 detik | ease | header transition all .3s ease |
| Menu overlay (hamburger) | 0,3 detik; item .1–1 detik, delay 0–.9 detik | ease | nav transition all .3s; nav__list li stagger |
| Kartu Showcase | 0,3 detik; judul 0,5 detik | ease | .showcase-card transition all .3s; .showcase-card__title .5s |
| Judul Showcase fokus | 0,5 detik | ease | revealWidth 0.5s ease forwards |
| Overlay gambar kartu | 0,3 detik (delay 0,25 detik) | ease | .showcase-card__img::after transition all .3s |
| Teks latar halaman (about/contact/process) | 1 detik | cubic-bezier(0.075,0.82,0.165,1) | enterFromLeft 1s (bukan homepage) |
| Logo slider | 60 detik linear infinite | linear | .logo-slider .swiper-container line-slide 60s (bukan homepage) |
| Indikator carousel Stories | 5 detik linear | linear | .stories-carousel__indicator--current::after fullfillWidth 5s (bukan homepage) |
| Latar seksi kontak | 10 detik ease-in-out infinite alternate | ease-in-out | .contact-section__bg img moveBackAndForth 10s |
| Spinner Swiper (library) | 1 detik linear infinite | linear | swiper-preloader-spin 1s |
- Layout & mobile: breakpoint 576 / 768 / 992 / 1366 / 1920px; container hero max-width 1680px; radius tersering 50% lalu 6px / 4px.
- Yang BELUM TERAMATI: 2 `<video>` autoplay+muted+loop+playsInline TERVERIFIKASI di HTML mentah (1 di .consultation__video, 1 di .banner__video); 5 `<h1>` di HTML mentah (varian H1 hero yang berputar); interval autoplay slider hero TIDAK ada di CSS/HTML mentah (init Swiper ada di file JS tema yang tidak diunduh — file JS tidak masuk cakupan inspeksi ini); transisi slide hero di CSS tidak ada durasinya (`.hero__img` opacity 0, teks translateX ±100% — digerakkan JS, tanpa durasi di CSS); 0 'loader' di HTML mentah; 0 elemen banner cookie di HTML mentah (hanya string JS plugin consent/PixelYourSite); kartu Process tidak punya aturan transition/animation di CSS (miring saat scroll digerakkan JS).
