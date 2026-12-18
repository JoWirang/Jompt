Bangun ulang website Kopi Senja 14 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Pre-header banner rotasi 3 slide | Otomatis | Slide berbeda tampil di tiap load / view ("Black Friday - NOW LIVE", "The Gift Guide", "Free Returns & Exchanges"); durasi tidak terukur | Tidak ditiming | Terverifikasi |
| 2 | Header sticky | Scroll | Header tetap terlihat di atas setelah scroll ke Daily Deals; tidak hilang / mengecil / berubah warna di screenshot yang terlihat | Tidak ditiming | Terverifikasi |
| 3 | Dialog cookie "Your Privacy" | Load | Dialog muncul di tengah viewport di homepage dan setiap path yang termuat; muncul lagi setelah reload; TIDAK diklik | Tidak ditiming | Terverifikasi |
| 4 | Pop-up Black Friday | Load | Pop-up muncul di load pertama ("BLACK FRIDAY IS HERE!" / "UP TO 40% OFF EVERYTHING*"); TIDAK muncul lagi setelah reload; teaser "BLACK FRIDAY?" tersisa di kiri bawah | Tidak ditiming | Terverifikasi |
| 5 | Scroll macet setelah Daily Deals | Scroll | Setelah hero sampai "Daily Black Friday Deals", 12+ scroll kecil dan tombol End TIDAK menggerakkan viewport; tombol Home kembali ke atas; penyebab TIDAK terbukti | Tidak ditiming | Terverifikasi |
| 6 | Teaser "BLACK FRIDAY?" kiri bawah | Load | Teaser diagonal tetap di kiri bawah setelah pop-up tidak lagi tampil | Tidak ditiming | Terverifikasi |
| 7 | Carousel Daily Deals (prev / next) | Klik | Carousel produk dengan "Previous slide" disabled dan "Next slide" tersedia; TIDAK diklik; harga 4 item TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader | Load | Tidak ada loader atau teks loading yang terlihat | Tidak ada | TIDAK ada |
| 9 | Video "WINTER PENDING" autoplay | Otomatis | Elemen video tampil "Video — Unable to play media.", disabled; TIDAK ADA video bergerak yang teramati | 2 <video> di HTML mentah (hero-banner__video, loop + muted + playsinline, tanpa autoplay; src di data-src) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kopisenja14.example — dicek terminal 27 Nov 2026, homepage 450.592 byte, CSS 6 file, total 428.705 karakter + 21.370 karakter inline `<style>`. (1 file CSS pihak ketiga — portable-wallets — tidak diunduh.)
- Font: Geograph (sans; woff2 geograph-web-medium.woff2, geograph-web-regular.woff2) + Span Regular (serif); `--font-family-sans: 'Geograph', Helvetica, Arial, sans-serif`; `--font-family-serif: 'Span Regular', Garamond, 'Times New Roman', serif`.
- Warna token: #212121, #ffffff, #c8c8c7, #757575, #af0907 (merah), #3d4348, #f4f1ec.
- Prompt box / elemen utama: H1 TIDAK ada di HTML mentah (konsisten dengan observasi); pre-header banner `.pre-header-banner.splide`; hero memakai 2 `<video class="hero-banner__video">`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | splide-loading (spinner) | 1s | linear infinite | CSS (splide-core) |
  | cart-drawer-items-loading | 0.8s | linear infinite | CSS |
  | product-card-loading | 1.4s | linear infinite | CSS |
  | quick-view-loader-pulse | 1.1s | ease-in-out infinite | CSS |
  | algolia-filter-loading | 1.2s | ease-in-out infinite alternate | CSS |
  | main-collection-panel open / close | 0.18s | cubic-bezier(.2,0,0,1) / cubic-bezier(.4,0,1,1) | CSS |
  | page-lock-shake | 0.3s | ease | CSS |
  | design-system-spin / csv-table-pulse | 0.8s | - (var(--timing-slow), inline :root) | CSS + HTML inline |
  | Transisi umum | 0.3s (12x) | ease-out tersering (36x) | CSS |
- Layout & mobile: breakpoint 768px / 1024px; radius tersering 50% (24x); `prefers-reduced-motion` ada (28 aturan).
- Yang BELUM TERAMATI: interval rotasi pre-header banner (Splide; tidak ada autoplay/interval di HTML/CSS); durasi transisi slide carousel Daily Deals (Splide; speed diatur JS, tidak ada di CSS); transisi dialog cookie OneTrust (tidak ada transition/animation di onetrust-styles.css); pop-up Black Friday tidak ada di HTML mentah (diinjeksikan JS); tidak ada loader halaman — hanya spinner komponen dan script loader.
- Temuan video: 2 `<video>` di HTML mentah, keduanya `hero-banner__video` (loop + muted + playsinline, tanpa autoplay; src di `data-src`) — observasi browser mencatat video "Unable to play media" / disabled.
