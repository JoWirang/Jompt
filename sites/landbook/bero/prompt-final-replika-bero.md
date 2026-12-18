Bangun ulang website Arunika East agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky | Scroll | Header utama tetap terlihat di atas saat scroll ke area Instagram / footer; announcement bar scroll keluar | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar scroll keluar | Scroll | Teks announcement tidak lagi terlihat saat scroll ke bawah | Tidak ditiming | Terverifikasi |
| 3 | Cookie bar bawah tetap | Load / Scroll | Cookie bar tetap di bawah viewport dari load pertama dan setelah reload; tidak memblokir scroll | Tidak ditiming | Terverifikasi |
| 4 | Hero carousel 4 slide | Klik / Otomatis | Slide 1 terpilih saat load dan setelah reload; tidak ada pergantian slide otomatis yang teramati; slide 2–4 TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 5 | Baris berulang "Made to be loved by all." | Otomatis | Kata-kata berulang di page text; apakah baris bergerak (marquee) TIDAK diklaim | Tidak ditiming | BELUM terverifikasi |
| 6 | Form newsletter "Subscribe" | Isi | Field "Email" + tombol "Subscribe" tampil; TIDAK ADA yang diisi / dikirim | Tidak ditiming | BELUM terverifikasi |
| 7 | Gambar "What everyone's drinking" | Klik | Baris gambar tanpa caption di page text; TIDAK diklik | instagram-marquee transition-opacity 500ms (fade-in saat load; gerakan marquee tidak terukur di CSS) | BELUM terverifikasi |
| 8 | Loader | Load | Tidak ada loader yang terlihat | Tidak ada | TIDAK ada |
| 9 | Video autoplay | Otomatis | Tidak ada video autoplay yang teramati; hero dan gambar tampil sebagai still di screenshot | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arunikaeast.example — dicek terminal 27 Nov 2026, homepage 1.249.220 byte, CSS 3 file, total 172.982 karakter + 11.791 karakter inline `<style>`. (2 file CSS pihak ketiga — portable-wallets, klaviyo — tidak diunduh.)
- Font: ABCArizonaFlare + ABCWhyte (Medium / Regular); woff2 ABCArizonaFlare-Variable.woff2, ABCWhyte-Medium.woff2, ABCWhyte-Regular.woff2.
- Warna token: #303030 (30x), #707070 (21x), #E0E0E0 (18x), #dfd5c4, #FFFFFF, #ef4444, #1f3521.
- Prompt box / elemen utama: H1 `.h1`: 2rem (32px) HP / 2.75rem (44px) / 3.5rem (56px) desktop; `<instagram-marquee>` class `transition-opacity duration-500`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | marquee-desktop / mobile (+reverse) | 28s | linear infinite | CSS (smart-marquee, >=1024px) |
  | scroll-x | 40s | linear infinite | CSS (class tidak dipakai di homepage) |
  | Modal mmfadeIn / mmslideIn / mmslideOut | 0.3s | cubic-bezier(0,0,.2,1) | CSS |
  | Loader spinner tombol | 1.2s | cubic-bezier(.5,0,.5,1) infinite | CSS |
  | poweredFadeIn | 1s (+delay 2s) | ease-in-out forwards | CSS |
  | skeleton-animation | 2s | infinite linear | CSS |
  | spin | 0.8s / 1s / 1.1s | linear infinite | CSS |
  | swiper-preloader-spin | 1s | infinite linear | CSS |
  | Transisi default | 150ms | cubic-bezier(.4,0,.2,1) tersering (20x) | CSS |
- Layout & mobile: breakpoint 640 / 768 / 1024 / 1280 / 1536 px; grid 2 kolom / lg:2 / lg:5 / xl:2; radius tersering 50% (11x); `prefers-reduced-motion` ada (1 aturan).
- Yang BELUM TERAMATI: tidak ada elemen smart-marquee di HTML mentah (marquee 28s tidak dipetakan ke baris §8A mana pun); teks "Made to be loved by all." tidak ada di HTML mentah (JS-rendered); tidak ada konfigurasi Swiper untuk hero carousel (speed/autoplay tidak ada di HTML); tidak ada aturan transition untuk header / cookie bar; loader 1.2s hanya spinner tombol add-to-cart / gift-bar (class hidden), bukan loader halaman.
- Temuan video: 0 `<video>` di HTML mentah.
