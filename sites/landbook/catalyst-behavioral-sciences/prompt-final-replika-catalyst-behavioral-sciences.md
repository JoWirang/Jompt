Bangun ulang website Vespera 64 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Heading hero bergeser kiri-atas saat scroll | Scroll | Heading "Research Designed for Scrutiny." bergeser ke kiri dan ke atas, sebagian masuk ke bawah header pill dan sebagian keluar tepi kiri viewport dalam satu screenshot | Tidak ditiming | Terverifikasi |
| 2 | Entrance / reveal hero setelah reload | Load | Screenshot pertama setelah reload menunjukkan frame tengah (pita abu-abu + "Research Designed" terpotong), screenshot berikutnya menunjukkan hero penuh | page-in 0.4s cubic-bezier(.22,.6,.36,1), delay 80ms (view-transition, ::view-transition-new(root), index.css) | Terverifikasi |
| 3 | Teks /contact awalnya tumpang-tindih lalu menetap | Load | Screenshot pertama /contact: header pill tidak terlihat, label "Office" sangat samar, huruf "Miami, FL, USA" dan email tampak tumpang-tindih / terpotong; pengamatan berikutnya teks bersih dan terbaca penuh | page-in 0.4s cubic-bezier(.22,.6,.36,1), delay 80ms (view-transition, ::view-transition-new(root), index.css) | Terverifikasi |
| 4 | Header pill menempel di kiri atas saat scroll | Scroll | Pill putih "Vespera 64" + "Menu" tetap terlihat di semua screenshot scroll homepage dan /contact; sempat menutupi heading hero | Tidak ditiming | Terverifikasi |
| 5 | Layar putih kosong di load pertama (loader?) | Load | Seluruh screenshot scroll pertama blank putih; TIDAK ADA loader/spinner/teks loading yang terlihat, jadi penyebabnya (loading, animasi entrance, atau delay render) TIDAK terverifikasi | tidak ada loader layar di CSS/HTML mentah; yang ada .cursor-loader (spin 0.9s linear infinite, index.css) | BELUM terverifikasi |
| 6 | "Load more clients" membuka grid logo | Klik | Tombol bar abu-abu "Load more clients" TIDAK diklik; 42 logo di baliknya hanya ada di page text, TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 7 | Menu (tombol "Menu" di header pill) terbuka | Klik | Tombol "Menu" tampil collapsed; TIDAK diklik, isi menu TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Hover pada baris layanan (panah terisi hitam) | Hover | Panah di samping "Genericness" tampak terisi hitam saat kursor di atas baris; hover TIDAK diuji sengaja, status hover TIDAK terverifikasi | arrow-through 0.4s forwards (hover panah baris layanan, .home__services .list__link:hover .arrow svg, index.css) | BELUM terverifikasi |
| 9 | Dialog cookie / banner persetujuan | Load | Tidak ada dialog cookie, banner, atau teks cookie di screenshot maupun page text | Tidak ada | TIDAK ada |
| 10 | Carousel / video autoplay | Otomatis | Tidak ada carousel, tab, accordion, atau video di homepage | 2 <video> autoplay muted playsinline di HTML mentah (home-desktop.mp4 + home-mobile.mp4, hero, .home__hero__image) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera64.example — dicek terminal 27 Nov 2026, homepage 23.981 byte, CSS 1 file (dist/index.css?v=3), total 44.240 karakter.
- Font: NB Akademie — nb_akademieregular + nb_akademiemedium (font-face di index.css; file nb_akademie_regular-webfont.6816eb16.woff2, nb_akademie_medium-webfont.9e49ebc6.woff2).
- Warna token: #000 (28x), #fff (23x), #ececec (8x), #525252 (4x), #f7f7f7, #f1f1f1, #dadada33.
- Prompt box / elemen utama: tidak ada form/prompt box; hero H2 `.home__hero .title` (bukan H1 — H1 `sr-only`, tidak terlihat); hero 100svh, padding-top 48vh; header `.header` position fixed, opacity 0 awal (dimunculkan JS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Page-in (view-transition, ::view-transition-new(root)) | 0.4s, delay 80ms | cubic-bezier(.22,.6,.36,1) | index.css |
  | Page-out (view-transition, ::view-transition-old(root)) | 0.24s | cubic-bezier(.4,0,.2,1) | index.css |
  | Cross-fade | 0.12s | linear, both | index.css |
  | Arrow-down (hover ikon download About) | 0.4s | forwards | index.css |
  | Arrow-through (hover panah baris layanan) | 0.4s | forwards | index.css |
  | Cursor-loader spin (.cursor-loader svg) | 0.9s linear infinite | linear infinite | index.css |
  | Transisi umum | background-color 0.3s/0.4s; opacity 0.18s/0.3s/0.6s; transform 0.3s | var(--smooth) = cubic-bezier(.15,.9,.34,.95) | index.css |
- Layout & mobile: container max-width 1920px; H2 hero 9.6rem desktop (`.home__hero .title`), 7.6rem dasar (`.title`); H1 sr-only (ukuran visual tidak ada); breakpoint mobile width<=991px / desktop width>=992px, plus 1024/1400/1500/1800px; `prefers-reduced-motion: reduce` ada (2 aturan); radius tersering 50%, lalu 2.6rem, 1.4rem, 3rem, 2rem; font-size tersering 1.5rem, 1.2rem, 2rem, 4rem.
- Yang BELUM TERAMATI: durasi scroll-shift heading hero (JS-driven, tidak ada nilai di CSS); durasi muncul header pill (opacity 0 awal, dimunculkan JS); durasi buka menu "Menu" (tidak ada aturan durasi di CSS); durasi "Load more clients" (tidak ada aturan durasi di CSS); tidak ada dialog cookie di HTML mentah maupun CSS.
- Temuan penting: HTML mentah berisi 2 `<video>` autoplay muted playsinline di hero (videos/home-desktop.mp4 + videos/home-mobile.mp4, `.home__hero__image`, object-fit contain, object-position right center; versi mobile ditukar via CSS) — observasi browser mencatat TIDAK ADA video di homepage; grafis hero yang teramati (kolom vertikal + foto portrait) adalah isi video ini. Status §8A baris 10 TIDAK diubah (tetap "TIDAK ada") — perlu verifikasi ulang apakah video harus direplikasi.
