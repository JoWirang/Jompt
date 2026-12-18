Bangun ulang website Arunika Collective agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header transparan menjadi putih saat scroll | Scroll | Header transparan teks putih di atas hero, lalu latar putih teks hitam saat scroll; announcement bar scroll keluar dari viewport | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar scroll keluar | Scroll | Bar "Complimentary shipping on all US Ground orders" tidak lagi terlihat setelah scroll | Tidak ditiming | Terverifikasi |
| 3 | Carousel "SHOP THE LOOK" | Klik | Carousel "Slide 1 of 3" / "Look 01 / 03" dengan panah prev / next; hanya slide 1 terverifikasi; slide 2–3 TIDAK dibuka; autoplay TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 4 | Menu navigasi (Sale / Ready-to-Wear / Accessories / Discover) | Klik | Menu TIDAK dibuka; isi dropdown TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Form newsletter "Subscribe" | Isi | Field "Email address*" + tombol "Subscribe" + checkbox persetujuan tampil; TIDAK ADA yang diisi / dikirim | Tidak ditiming | BELUM terverifikasi |
| 6 | Section terungkap saat scroll | Scroll | Section-section terungkap saat scroll ke bawah; tidak ada animasi spesifik yang terukur | Tidak ditiming | BELUM terverifikasi |
| 7 | Tautan "Shop Now" / "Shop all" / kategori | Klik | TIDAK diklik; halaman tujuan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner | Load | Tidak ada loader, spinner, atau splash screen di load pertama maupun reload homepage dan kelima path | Tidak ada | TIDAK ada |
| 9 | Dialog cookie | Load | Tidak ada cookie dialog atau banner di screenshot maupun page text di halaman mana pun | Tidak ada | TIDAK ada |
| 10 | Video autoplay | Otomatis | Tidak ada video autoplay atau gerakan carousel yang teramati di stills | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arunikacollective.example — dicek terminal 27 Nov 2026, homepage 1.629.087 byte, CSS 20 file tema (t/1147), total 56.666 karakter + 19.046 karakter inline `<style>`. (2 file CSS pihak ketiga — orbe-flags, portable-wallets — tidak diunduh.)
- Font: Calibre (regular / bold / medium / regular-italic) + ZapfHumanist; woff2 calibre-regular.woff2, calibre-bold.woff2, calibre-medium.woff2, calibre-regular-italic.woff2, ZapfHumanist.woff2.
- Warna token: brand primary #f8f6f4, ink #000, dark #1A1919, danger #A80000, focus #0038FF, gray #DEDEDE, neutral #b8b8b8, light #F6F6F6.
- Prompt box / elemen utama: H1 `--hh-h1-font: 400 36px/1.2` HP / `400 48px/1.2` desktop; header `hh-sticky-header` (sticky, top 0), tanpa aturan transition di code; tombol default `transition: background-color var(--hh-duration-default), color var(--hh-duration-default)`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 200ms | - (--hh-duration-default, inline :root) | HTML inline |
  | Gambar media (.media > *) | 0.4s | cubic-bezier(.25,.46,.45,.94) | CSS (-base) |
  | Toggle-switch | 0.4s | - | CSS |
  | pulse | 2s | cubic-bezier(.4,0,.6,1) infinite | CSS |
  | recently-viewed-drawer-shimmer | 1.4s | ease-in-out infinite | CSS |
  | Scroll-reveal (.fadein) | tidak dapat dipetakan | - (--hh-anim-default memakai --hh-animation-duration yang bernilai "ms" tanpa angka, tidak valid) | CSS |
- Layout & mobile: breakpoint 750px / 990px (Shopify); grid featured-content 1 kolom HP / 3 kolom >=750px; radius tersering 50% (6x); `prefers-reduced-motion` ada (3 aturan).
- Yang BELUM TERAMATI: tidak ada aturan transition untuk header (perubahan transparan menjadi putih saat scroll tidak ada durasi di code); tidak ada konfigurasi Swiper untuk carousel "SHOP THE LOOK" (speed/autoplay tidak ada di HTML/CSS); tidak ada loader visual — 70 kemunculan kata "loader" di HTML semuanya modul shop-js, bukan loader; durasi reveal .fadein tidak valid (lihat tabel).
- Temuan video: 0 `<video>` di HTML mentah.
