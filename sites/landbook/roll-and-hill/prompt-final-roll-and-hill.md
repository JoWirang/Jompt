# PROMPT FINAL — Verdant Market East

Buat replika 1:1 situs Verdant Market East (https://verdantmarketeast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar hero: kosong coklat gelap lalu foto sconce, lalu chandelier setelah reload | Load / Reload | Pada load pertama area hero hampir seluruhnya kosong coklat gelap — tidak ada gambar produk yang terlihat di screenshot pertama. Pada langkah scroll berikutnya terlihat foto di kanan bawah hero: sconce dinding ganda perunggu gelap. Setelah reload, foto hero berbeda: chandelier Fente dengan tiga kap silinder perunggu gelap, menyala dari dalam, termuat penuh dan terlihat jelas | Tidak ditiming | Terverifikasi |
| 2 | Header sticky | Scroll | Header bar coklat gelap tetap menempel di atas viewport di setiap screenshot yang diambil saat scroll ke bawah halaman | header-group sticky top-0 terverifikasi di HTML mentah (z-40); header transition-colors, duration-1000 (1 detik) untuk mobile-menu-open | Terverifikasi |
| 3 | Carousel hero 6 titik | Load | Enam titik carousel kecil terlihat di bawah hero pada load pertama, mengindikasikan carousel multi-slide, tetapi slide lain tidak diklik sehingga tidak terlihat secara visual | hero carousel autoplay interval 6 detik (data-autoplay-speed=6 di HTML mentah) | BELUM terverifikasi |
| 4 | Area gambar coklat gelap tetap solid | Scroll | Beberapa area gambar/video besar di seksi Fente, Fringe, Cloud, Jesse Shaw, "R&H INSTALLED", dan collections tetap coklat gelap solid di screenshot berurutan sementara caption-nya terlihat; tidak dapat dipastikan apakah itu gambar gelap yang disengaja, still video, atau loading lambat | 2 <video> autoplay+muted+playsInline terverifikasi di HTML mentah (video-section, dengan controls) | Terverifikasi |
| 5 | Carousel collections: counter "1 / 13" | Load | Seksi "EXPLORE COLLECTIONS" menampilkan counter "1 / 13" dan "SHOP ALL"; tiga belas koleksi terdaftar di teks halaman | carousel collections autoplay interval 8 detik (data-autoplay-speed=8 di HTML mentah) | Terverifikasi |
| 6 | Cart drawer "(YOUR CART IS EMPTY)" | Load | Cart drawer ada di struktur halaman dengan teks "(YOUR CART IS EMPTY)" dan tautan "SHOP NOW", tetapi tidak terlihat terbuka di screenshot mana pun | cart-drawer ada di HTML (fixed right-0, translate-x-full saat tertutup); tidak ada aturan transisi drawer di CSS | BELUM terverifikasi |
| 7 | /pricing, /about, /blog, /careers = 404 bermerek identik | Load | Keempat path mengembalikan halaman 404 bermerek coklat gelap yang identik: "Page not found." dengan tombol "TAKE ME HOME", di bawah header dan footer normal | Tidak ditiming | Terverifikasi |
| 8 | /contact = 404 server polos tanpa H1 | Load | Path /contact mengembalikan halaman error server putih polos yang BERBEDA: tanpa header/footer situs, tanpa H1, teks "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page." | Tidak ditiming | Terverifikasi |
| 9 | Field email newsletter + tombol SIGN UP | Load | Footer memuat field "Email" dan tombol "SIGN UP" (tidak dipakai); fungsi tidak terverifikasi | Tidak ditiming | Terverifikasi |
| 10 | Loader / cookie dialog / pop-up | Load | Tidak ada loader, cookie dialog, pop-up, atau dialog lain di titik mana pun selama kunjungan; halaman langsung ke hero | tidak ada elemen cookie di HTML mentah (hanya document.cookie di JS); loader halaman tidak ada — hanya swiper-lazy-preloader 1 detik linear infinite (bukan loader halaman) | TIDAK ada |
| 11 | Harga produk di homepage | Load | Tidak ada harga produk yang terlihat di mana pun di homepage pada seksi yang diobservasi | Tidak ada | TIDAK ada |
| 12 | Tujuan tautan "(FOLLOW)" di footer | Load | Heading "(FOLLOW)" terlihat tetapi tidak ada nama platform sosial atau tujuan yang muncul di bacaan teks, dan tidak ada yang diklik | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://verdantmarketeast.example — dicek terminal 27 Nov 2026, homepage 638.017 byte, CSS 2 file tema, total 169.023 karakter (custom.css 51.173 + main-DwiFzxJP.css 117.850); 2 file CSS pihak ketiga tidak dibedah (magical-mandatory-fees.css 13.359 + accelerated-checkout-backwards-compat.css 13.812, ekstensi Shopify).
- Font: GT America Standard (sans, woff2) + Rhymes Display / Rhymes Text (serif). H1: 0 <h1> di HTML mentah (konsisten dengan observasi — tidak ada H1 yang teridentifikasi).
- Warna token: coklat gelap #221712 (54×) / #372B26, krem-emas #d6c19d, abu #8d8175, latar #f6f3ec.
- Prompt box / elemen utama: header-group sticky top-0 (z-40) terverifikasi di HTML mentah; header transition-colors + duration-1000 (1 detik) untuk mobile-menu-open; cart-drawer fixed right-0, translate-x-full saat tertutup.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Hero carousel autoplay | interval 6 detik | — | HTML (hero-slider data-autoplay-speed=6) |
  | Carousel collections autoplay | interval 8 detik | — | HTML (data-autoplay-speed=8) |
  | Modal (micromodal) fade/slide | 0,3 detik | cubic-bezier(0,0,.2,1) | CSS (mmfadeIn/mmslideIn) |
  | Accordion max-height | 0,8 detik | cubic-bezier(.4,0,.2,1) | CSS |
  | Swiper lazy preloader spin | 1 detik linear infinite | linear | CSS (swiper-preloader-spin) |
  | Dash / rotator | 1,4 detik | ease-in-out / linear infinite | CSS (dash, rotator) |
  | Transisi umum | 0,15 / 0,2 / 0,3 detik | ease / cubic-bezier(.4,0,.2,1) 19× | CSS |
  | Marquee | 25 detik linear infinite | linear | CSS (.animate-marquee) — TIDAK dipakai di homepage (0 kemunculan di HTML), tidak dipetakan ke §8A |
- Layout & mobile: breakpoint 480 / 768 / 1024 / 1280 / 1440 / 1536 / 1600px; container max-w-1440; radius tersering 50% / 9999px.
- Yang BELUM TERAMATI: durasi pemuatan gambar hero (blank coklat gelap → foto; tidak ada durasi di CSS); durasi transisi cart-drawer (tidak ada aturan transisi drawer di CSS); durasi reveal area gambar coklat gelap (tidak ada aturan di CSS); tujuan tautan "(FOLLOW)" (bukan animasi).
- Temuan penting: 2 <video> autoplay+muted+playsInline terverifikasi di HTML mentah (video-section, dengan controls) — dicatat di §8A baris 4, status tidak diubah. Marquee 25 detik ada di CSS tetapi class-nya tidak dipakai di homepage — sengaja tidak dipetakan.
