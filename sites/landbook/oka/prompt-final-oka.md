# PROMPT FINAL — Vespera 76

Buat replika 1:1 situs Vespera 76 (https://vespera76.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header TIDAK sticky — scrolls away | Scroll | Header terlihat di atas saat load pertama; di screenshot scroll header tidak terlihat menempel di atas viewport — header ikut scroll bersama halaman | header position:fixed di CSS; banner transparan→solid via class .hd-Banner-hasScrolled (JS), tanpa durasi transisi hide di CSS | Terverifikasi |
| 2 | Announcement bar berotasi antar pesan | Load / tab | Bar pengumuman menampilkan pesan berbeda di tab berbeda: "30% Off All Seating. Shop Now" di homepage, "Black Friday Sale. Up to 50% Off. Shop Now" di tab /blog | fade antar pesan 0.5 detik ease (opacity + visibility) | Terverifikasi |
| 3 | Gambar load progresif (pending lalu render) | Load | Beberapa gambar masih "pending" di screenshot awal; grid produk /blog mula-mula kotak abu-abu kosong lalu sebagian gambar ter-render (lampshade, cushion) | Tidak ditiming | Terverifikasi |
| 4 | Carousel "Slide left" / "Slide right" | Load | Carousel "Shop Sale Bestsellers" dan "Best in Class" menampilkan kontrol "Slide left" (disabled di awal) dan "Slide right" | Tidak ditiming | Terverifikasi |
| 5 | Cookie dialog muncul di semua tab + setelah reload | Load | Dialog "Vespera 76 Cookies Policy" hijau zaitun di tengah, menggelapkan halaman, tetap di tengah di setiap langkah scroll, muncul lagi di setiap tab baru dan setelah reload | dialog tidak ada di HTML mentah (diinjeksikan JS) — durasi tidak terukur di CSS | Terverifikasi |
| 6 | Tile Instagram @vespera76 tampil kotak abu-abu kosong | Load | Area Instagram menampilkan tile abu-abu polos — gambar posting tidak ter-render selama dialog cookie ada | Tidak ditiming | Terverifikasi |
| 7 | Submenu navigasi (BLACK FRIDAY, ROOMS, dst.) | Klik | Tombol submenu TIDAK diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | "Read more" intro /collections/all | Klik | Link "Read more" TIDAK diklik — versi panjang intro tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | QUICK ADD / wishlist / keranjang | Klik | Tombol "QUICK ADD", "Add to wishlist", dan keranjang TIDAK diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Newsletter "STAY CONNECTED" sign-up | Ketik / klik | Field Email + tombol "SIGN-UP" TIDAK dipakai — hasil sign-up tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada layar loading atau spinner terpisah; halaman langsung ke hero dengan gambar yang load progresif | Tidak ada | TIDAK ada |
| 12 | Pop-up newsletter / sign-in | Load / Scroll | Tidak ada pop-up newsletter atau sign-in selain dialog cookie; tidak ada modal lain yang muncul | tidak ada elemen pop-up newsletter di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### Sumber
- URL: https://vespera76.example — diperiksa 27 Nov 2026
- Homepage: 734.047 byte
- CSS: 3 file eksternal (graphenehc.css 3.108 byte; theme.css 327.029 byte; accelerated-checkout-backwards-compat.css 13.812 byte) + 9 `<style>` inline (6.111 karakter) — total 350.063 karakter
- 0 `<video>` di HTML mentah

### Font
- Domaine Display Narrow, Domaine Text, Segma (woff2 `domaine-display-narrow-regular.woff2`, `segma-regular.woff2` dkk.); fallback Helvetica Neue / Arial

### Warna token
- Hex paling sering: #f7f7f7 (9×), #e5e5e5 (4×), #f3f3ef (3×), #f1f1f1 (3×), #121212 (2×), #4f4f4f (2×)
- Token CSS: --Color_Brand, --Color_Background, --Color_Body (nilai di-set di file terpisah/inline)

### Prompt box / elemen utama
- H1 adalah logo SVG saja: `<h1 class="hd-Banner_Logo">` viewBox 0 0 83 30, tinggi 30px — tanpa font-size
- Header: `.hd-Header{position:fixed; inset-block-start:0; z-index:10}` (pointer-events:none); `.hd-Banner` backdrop-filter blur(10px); banner berubah transparan→solid via class `.hd-Banner-hasScrolled` (JS)
- DISKREPANSI: CSS menyatakan header position:fixed, tapi observasi browser melihat header ikut scroll menjauh — tidak ada aturan transisi hide di CSS; dicatat apa adanya, tanpa durasi hide
- Announcement bar: slide di-grid bertumpuk (grid-column:1; grid-row:1), digerakkan JS `announcement-bar.js`
- Carousel: Keen Slider (`.keen-slider`) — transform digerakkan JS, tanpa durasi transisi di CSS
- Instagram: section `shopify-section instagram_bzb6cY` ada di HTML, gambar dimuat JS (`instagram-scroll.js`)
- Keyframe `scrollingText` terdefinisi tapi TIDAK dipakai di CSS (legacy)

### Durasi & easing
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Announcement slide fade | 0.5 detik | ease | .hd-Announcement_Slide opacity + visibility |
| Transisi umum | 0.3 detik | ease | transform .3s ease, opacity .3s ease |
| Banner hover | 0.2 detik (color/background/border), 0.3 detik (transform) | ease | .hd-Banner |
| Spinner generik Shopify | 1 detik (LoadingLogo, CartLoadingLogo), 1.4 detik (shopify-dash) | — | theme.css keyframes |
| Keyframes lain (tanpa pemetaan) | — | — | GrowArrow, HighlightsLevitate, OverlayLevitate, ScrollingLevitate, NudgeImage, pswp-clockwise, shopify-rotator, acceleratedCheckoutLoadingSkeleton |

### Layout & mobile
- Breakpoint min-width 768 / 900.02 / 1200.02 / 1440 / 1600 px
- Radius paling sering: 4px (50×), 2px (43×), 50% (33×)
- prefers-reduced-motion: 0 aturan di CSS yang didownload

### Yang BELUM TERAMATI
- Durasi hide header saat scroll — CSS: position:fixed; observasi: header ikut scroll; tanpa nilai durasi hide di CSS
- Durasi carousel Keen Slider — transform digerakkan JS, tanpa durasi di CSS
- Durasi dialog cookie "Vespera 76 Cookies Policy" — dialog tidak ada di HTML mentah (diinjeksikan JS), durasi tidak terukur di CSS
- Durasi submenu / QUICK ADD / wishlist / newsletter — tidak ditemukan transisi di CSS
- Durasi progressive image loading — digerakkan JS
- Loader halaman: tidak ada elemen loader di homepage; spinner Shopify di atas adalah aset generik (cart/checkout), bukan loader halaman
