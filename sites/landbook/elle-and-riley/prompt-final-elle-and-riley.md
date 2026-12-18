# PROMPT FINAL — Solstice Roasters Nine

Buat replika 1:1 situs Solstice Roasters Nine (https://solsticeroastersnine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar hero kanan blank putih lalu tampil | Load | Saat load pertama gambar hero kiri terlihat sementara panel hero kanan blank putih; pada observasi berikutnya gambar kanan sudah tampil | img opacity 0 → tampil, transition 0.25 detik ease (aturan img generik di main.css; satu aturan img lain 0.5 detik) | Terverifikasi |
| 2 | Gambar "SHOP OUR COLLECTIONS" di 404 blank lalu termuat | Load | Saat pertama membuka /pricing, tiga gambar "SHOP OUR COLLECTIONS" blank putih/pending; pada re-observasi sudah termuat | img opacity 0 → tampil, transition 0.25 detik ease (aturan img generik di main.css; satu aturan img lain 0.5 detik) | Terverifikasi |
| 3 | Cookie banner tetap di bawah viewport saat scroll | Scroll | Cookie banner "COOKIES" tetap di bawah viewport di semua halaman dan menutupi bagian bawah footer | cookie banner (Cookiebot) transition all 0.6 detik ease-out (CSS tema); tombol 0.4 detik ease | Terverifikasi |
| 4 | Section muncul saat scroll | Scroll | Section-section tampak muncul seiring scroll halaman | tidak ada animasi reveal/scroll di CSS (0 'scroll-trigger', 0 kelas reveal); kemunculan = fade img 0.25 detik | Terverifikasi |
| 5 | Header bersembunyi saat scroll ke bawah | Scroll | Header terlihat di atas dan setelah dua scroll pertama, tidak terlihat dari sekitar 2,1 layar sampai footer, lalu terlihat lagi setelah reload — konsisten dengan header yang bersembunyi saat scroll, tapi TIDAK terverifikasi | 0 elemen <header> di HTML mentah; header berupa <div id=shopify-section-header>; tidak ada aturan sticky/transisi header di CSS (aturan sticky yang ada hanya account-nav/product-gallery) | BELUM terverifikasi |
| 6 | Announcement bar berotasi | Load | Teks "100% A-Grade Cashmere. Designed in New Zealand." muncul di page content pada satu observasi /pricing sementara screenshot menunjukkan "Shop Our Black Friday Sale" — rotasi dan timing TIDAK terverifikasi | rotasi 2 pesan: fadeIn 1 detik + tampil 5 detik + fadeOut 1 detik (jQuery inline showNextQuote di HTML mentah); bar transition all 0.4 detik ease | BELUM terverifikasi |
| 7 | Tujuan tombol "Shop Now" | Klik | Tombol "Shop Now" TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tujuan tautan "Discover", "Explore The Lookbook", "Read the Story" | Klik | Tautan TIDAK diklik — target URL sebenarnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks loading yang terlihat | 0 elemen spinner/preloader di HTML mentah ('loader' hanya file modul shop-js) | TIDAK ada |
| 10 | Video autoplay | Load | Hero dua panel berupa gambar diam; tidak ada video atau kontrol play yang terlihat | 0 <video> di HTML mentah | TIDAK ada |
| 11 | Pop-up selain cookie banner | Load / Scroll | Tidak ada pop-up lain selain cookie banner yang terlihat | newsletter pop-up nonaktif (liquid__newsletterPopupEnable=false); yang ada hanya account popup, search popup, wishlist modal (JS) | TIDAK ada |
| 12 | Animasi diskon / hitung harga | Load | Tidak ada harga "was", persentase diskon, atau animasi hitung yang terlihat | tidak ada animasi diskon/harga di CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeroastersnine.example — dicek terminal 27 Nov 2026, homepage 262.138 byte, CSS 6 file, total 597.801 karakter (Shopify: main.css, component-announcement-bar.css, swiper-bundle.min.css, roadmap-app style.css, accelerated-checkout-backwards-compat.css, typekit gzz7jng.css).
- Font: garamond-premier-pro / garamond-premier-pro-display (serif, H1) / neue-haas-grotesk-text (sans).
- Warna token: #000 / #ffffff (dominan), #333333; announcement bar bg #fff, teks #000; dialog Cookiebot bg #f7f9f2, teks #120d12.
- Prompt box / elemen utama: tidak ada prompt box; hero split dua panel (grid 1fr 1fr, tinggi 100vh); H1 .home-hero__title "Black Friday Sale".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Cookie banner (Cookiebot dialog) | 0,6 detik (all) | ease-out | CSS tema |
  | Tombol Cookiebot | 0,4 detik (all) | ease | CSS tema |
  | Announcement bar | 0,4 detik (all) | ease | component-announcement-bar.css |
  | Rotasi announcement (2 pesan, jQuery inline di HTML) | fadeIn 1 detik + tampil 5 detik + fadeOut 1 detik | — | HTML mentah (showNextQuote) |
  | Gambar fade-in (aturan img generik) | 0,25 detik / 0,5 detik (opacity/visibility) | ease | main.css |
  | Shimmer | 2 detik / 1,8 detik | ease-in-out infinite | CSS |
  | Spinner (spin) | 0,75 detik / 1 detik | linear / ease-in-out infinite | CSS |
  | Swiper preloader spin | 1 detik | linear infinite | CSS |
  | Lds-ellipsis | 0,6 detik | infinite | CSS |
- Layout & mobile: breakpoint max-width 767.98 / 991.98 / 768 / 899.98 px; H1 42px desktop / 40px (max-width:767.98px), line-height 40px/38px; hero grid 1 kolom HP (split 1fr 1fr desktop); radius tersering 50% (lingkaran) lalu 4px.
- Yang BELUM TERAMATI: tujuan tautan/tombol (tidak diklik); mekanisme header bersembunyi saat scroll (0 elemen <header> di HTML mentah; tidak ada aturan sticky/transisi header di CSS); harga/diskon (tidak ada animasi diskon di CSS); durasi kemunculan section saat scroll selain fade img generik.
