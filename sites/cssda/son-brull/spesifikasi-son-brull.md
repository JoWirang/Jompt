# Spesifikasi — Bramble Labs Two (batch 234, #1170)

Situs: https://bramblelabstwo.example (sub-halaman redirect ke /en/). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK via /en/; root / mengembalikan halaman challenge).

## §1 Ringkasan
- Homepage: preloader panel penutup coklat selebar layar dengan logo berlian putih di tengah, muncul di setiap pemuatan halaman. Pada pemuatan pertama panel masih menutupi seluruh viewport setelah menunggu 10 detik dan setelah delapan layar scrolling (listing di bawahnya ada, tetapi tidak ada yang terlihat). Setelah reload panel muncul lagi, lalu hilang selama menunggu 10 detik lebih lanjut, memperlihatkan hero. Tidak ada tindakan penutupan.
- Modal cookie: kotak putih di tengah + overlay peredup abu-abu di seluruh halaman, ada di homepage dan di setiap sub-halaman yang di-redirect, di setiap posisi scroll. Menawarkan "Accept", "Close", "Configure". TIDAK ditutup — tengah viewport tertutup dan konten di bawahnya terlihat melalui selubung abu-abu.
- TANPA sign-in wall, bot check, CAPTCHA, atau modal lain.
- Pengguliran bekerja; Home bekerja. Tidak ada gerakan horizontal (lebar 1919 px).
- Bagian atas (setelah preloader hilang): foto selebar penuh kolam renang luar ruangan dengan kursi berjemur, payung, pepohonan; kiri atas "Bramble Labs Two" + logo berlian; kanan atas lencana "MICHELIN 2026" dan "RELAIS & CHÂTEAUX"; toolbar vertikal tetap di tepi kanan ("Book now" + ikon restoran, spa, hadiah, penawaran); kanan bawah "EN" + ikon menu; tengah bawah "Swipe up"; kotak cookie di tengah.
- H1 SEEN "The place where time stops" (satu layar di bawah hero, foto kebun anggur, bukit, bangunan biara). Heading hero di atasnya adalah H2 "Your rural sanctuary in the heart of the Mediterranean" SEEN.
- Kamar (TANPA harga): Superior, Deluxe, Duplex Deluxe, Gran Deluxe, Premium Deluxe, Junior Suite, Deluxe with Terrace, Junior Suite with Terrace, Villa Suites. Layanan: "3\65 Restaurant", "Bistro / Bar", "Wellness sanctuary", "Luxury cycling", "Golf", "Bikes", "Gym", "Yoga", "Tennis". TANPA harga di mana pun.
- TANPA testimoni (tidak ada bagian/nama/teks testimoni di listing maupun screenshot).
- Footer: "+34 971 53 53 53"; "hello@bramblelabstwo.example"; "Crta. Palma - Pollença PM 220, Km 49'8 Pollença · Mallorca"; "© Bramble Labs Two 2026. All rights reserved."; tautan "Gifts", "Offers", "What's on", "FAQs", "Work with us", "Newsletter", "Legal advice", "Cookies policy", "Media", "Environmental Management Policy"; logo mitra "Mr & Mrs Smith", "Relais & Châteaux", "Michelin 2026", "Serra de Tramuntana"; strip "Programa Kit Digital" di paling bawah.
- Video: 0 di listing; mentah 1 (home2026.mp4). Iframe: 0 di listing; mentah 1 (GTM noscript tersembunyi).
- Kelima sub-halaman redirect ke https://bramblelabstwo.example — tidak ada halaman terpisah.

## §2 Struktur halaman
- `index.html` — homepage (preloader + header + toolbar + hero H2 + "Swipe up" + panel video + H1 + intro + Sleep + dining + wellness + What's on + footer; TANPA harga/testimoni; modal cookie).
- `pricing.html` — redirect ke /en/ (konten homepage yang sama + panel catatan redirect).
- `about.html` — redirect ke /en/ (sama).
- `blog.html` — redirect ke /en/ (sama).
- `contact.html` — redirect ke /en/ (sama).
- `careers.html` — redirect ke /en/ (sama).
- `style.css` — gaya (krem #F9F2EA, coklat preloader #554640, hijau #467C45; font Montserrat + Soleil + NewYork — terukur dari terminal).
- `script.js` — menyembunyikan preloader saat halaman selesai dimuat + catatan (tanpa interaksi lain).

## §3 Homepage
- Preloader: coklat selebar layar, logo berlian putih di tengah; muncul di setiap pemuatan; pemuatan pertama tidak hilang dalam 10 detik + 8 scroll; setelah reload hilang dalam menunggu 10 detik. Waktu persis hilang tidak teramati.
- Modal cookie: kotak putih tengah + overlay abu-abu seluruh halaman; "Accept", "Close", "Configure"; TIDAK ditutup; ada di setiap posisi scroll.
- Header: "Bramble Labs Two" + logo berlian kiri atas; lencana "MICHELIN 2026" dan "RELAIS & CHÂTEAUX" kanan atas; "EN" + ikon menu kanan bawah.
- Toolbar vertikal tetap di tepi kanan: "Book now" + ikon restoran, spa, hadiah, penawaran.
- Hero: foto kolam renang luar ruangan; H2 "Your rural sanctuary in the heart of the Mediterranean" SEEN; "Swipe up" di tengah bawah.
- Panel video: video hero mentah (home2026.mp4, loop, muted, playsinline, autoplay saat terlihat) — dibangun sebagai panel berlabel, bukan tag video.
- H1 "The place where time stops" SEEN (satu layar di bawah hero, foto kebun anggur/bukit/biara).
- Sub-copy diringkas: tempat perlindungan 5-star Relais & Châteaux di Serra de Tramuntana, 32 hektar kebun anggur/kebun buah/pohon zaitun berusia berabad-abad, 2 km dari Pollença, biara bersejarah abad ke-18. Tautan "Our farm" dan "Our environment".
- H3 "Sleep in Bramble Labs Two... Enjoy the silence" SEEN + 9 nama kamar (TANPA harga).
- H3 "3\65 Restaurant" + H6 "Mallorcan gastronomic experience" SEEN; H3 "Bistro / Bar" + H6 "Mediterranean flavor" SEEN.
- H3 "Wellness sanctuary" SEEN; H3 "Luxury cycling" SEEN; H3 "Be active" SEEN; H4 "Golf", "Bikes", "Gym", "Yoga", "Tennis" SEEN; H3 "What's on" SEEN.
- Footer: telepon, email, alamat (lihat §1); tautan 10 item; logo mitra; "Programa Kit Digital".
- Gambar: hingga 15 gambar HTML terdekod di footer, 0 tidak tersedia di setiap pemeriksaan; 5 gambar pending di satu titik scroll tengah sebelum reload (area logo footer), kemudian 0 pending/0 tidak tersedia.
- Varian setelah reload: URL, judul, listing 109 item yang sama; preloader muncul lagi lalu hilang setelah menunggu 10 detik; banner cookie muncul lagi tanpa berubah dan tidak ditutup.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: semuanya redirect ke https://bramblelabstwo.example dan menampilkan judul yang sama, "Bramble Labs Two Luxury Hotel & Spa ***** - Official Website", dan listing homepage 109 item yang identik. Tidak ada heading, salinan, atau fakta pricing/about/blog/contact/careers yang berbeda di URL itu. /pricing dikonfirmasi secara visual setelah preloadernya hilang (hero dan banner cookie, H2 terlihat); keempat lainnya diamati saat pemuatan dengan preloader menutupi viewport dan listing homepage yang identik. Halaman pricing/about/blog/contact/careers situs yang sebenarnya tidak tercapai — path yang benar (misalnya di bawah /en/) bukan bagian tugas dan tidak ditebak.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 1 — `<video preload="none" class="video" src="https://bramblelabstwo.example" loop muted playsinline uk-video="autoplay: inview">`. Iframe: 0 di listing; mentah 1 — GTM noscript tersembunyi (`display:none`, `about:blank`-style, bukan konten).
- Animasi teramati browser: overlay preloader itu sendiri; selain itu tidak ada video, karusel, atau gerakan lain — screenshot hanya berubah dengan scrolling. Durasi tidak diklaim dari screenshot diam. Prompt "Swipe up" terlihat di bawah hero.
- Loader: preloader (lihat §7). Tidak ada elemen loader lain.
- Gambar mentah: 56 `<img>`.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Montserrat", sans-serif + "soleil", sans-serif + 'NewYork', serif (Typekit rpy8gre.css).
- Warna token: coklat preloader `#554640` (55×, terbanyak); `#fff` (51×); hijau `#467C45` (16×); `#1b1f28`; `#F9F2EA`; `#A39685`.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: `heartbeat` (logo preloader), `scroll-to` (panah "Swipe up"), `spin` (1 detik ease-out — di file CSS yang diunduh).
- Preloader: `.preloader{position:fixed;z-index:1111;width:100vw;height:100vh;opacity:1;background:#554640;top:0;left:0}`; `.preloader img{animation:heartbeat 1.5s ease-out infinite normal;width:100px;height:100px}`.
- Panah scroll: `.home .header .arrow-scroll-down{animation:scroll-to infinite 2s}`.
- Transisi: `ease-in-out, .20s ease-in-out`; `ease-in-out, .35s ease-in-out`; `.home-gastro .hg-item img` 2 detik ease-in-out; `.home-gastro .hg-item:hover img` 20 detik ease-in-out; easing tersering ease-in-out (56×).
- H1: `uk-scrollspy="cls: uk-animation-slide-bottom-medium; repeat: true; delay:300"` (delay 300 ms terukur di atribut HTML mentah; durasi animasi UIKit tidak tercatat di CSS yang diunduh).
- Cookie: `#cookieMessageWrapper{position:fixed;left:0;top:0;z-index:997;height:100%;background:rgba(38,38,38,0.6)}`; `#cookieMessage{position:absolute;...;max-width:400px;...;background-color:white}` (tengah, translate -50%).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Logo preloader (heartbeat) | 1,5 detik | ease-out | Terverifikasi |
| 2 | Panah "Swipe up" (scroll-to) | 2 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi gambar gastro | 2 detik / 20 detik (hover) | ease-in-out | Terverifikasi |
| 4 | Transisi umum | 0,2 detik / 0,35 detik | ease-in-out | Terverifikasi |
| 5 | Video hero mentah (1 video, loop muted playsinline, autoplay inview) | 1 `<video>` di HTML mentah (loop, muted, playsinline, autoplay inview) | 1 `<video>` di HTML mentah (loop, muted, playsinline, autoplay inview) | Terverifikasi |
| 6 | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | Terverifikasi |
| 7 | H1 scrollspy (delay 300 ms) | delay 300 ms (uk-scrollspy, terukur di HTML mentah) | tidak tercatat | Terverifikasi |
| 8 | Preloader position:fixed (background #554640, terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Cookie overlay position:fixed (terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di listing; mentah 1 (home2026.mp4, loop muted playsinline, autoplay inview). Iframe: 0 di listing; mentah 1 (GTM noscript tersembunyi — bukan konten). Gambar mentah: 56 `<img>`.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama atau teks testimoni di listing maupun screenshot.

## §11 Harga
- Tidak ada harga di mana pun — tidak ada harga kamar/layanan di listing maupun screenshot.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage /en/ mentah 86.727 byte; H1 mentah ×1 — "The place where time stops", sama dengan H1 listing browser. CSS 5 file, total 96.293 karakter (staycreative.css 61.090 byte; uikit.min.css 12.107; sweetalert2.min.css 12.145; daterangepicker.css 7.659; typekit rpy8gre.css 3.291).
- **Root / diblokir challenge:** curl https://bramblelabstwo.example mengembalikan 12.157 byte halaman "One moment, please..." (spinner `spin 1s ease-out`, reload otomatis 5 detik via setTimeout) — itu halaman challenge, bukan CSS situs; /en/ yang dipakai untuk inspeksi.
- **Raw vs browser — video/iframe:** video mentah 1 vs listing 0 — video hero home2026.mp4 (loop, muted, playsinline, autoplay inview) ada di HTML mentah tetapi tidak muncul di listing browser; dibangun sebagai panel berlabel. Iframe mentah 1 vs listing 0 — GTM noscript tersembunyi, bukan konten.
- **Preloader di build:** preloader disembunyikan oleh script.js saat halaman selesai dimuat agar konten dapat dibaca; penundanya pilihan implementasi, bukan nilai terukur (waktu hilang persis tidak teramati).
- **Tab title:** semua halaman "Bramble Labs Two Luxury Hotel & Spa ***** - Official Website".
- **Redirect:** /pricing, /about, /blog, /contact, /careers → /en/ (homepage yang sama).
- **§8A counts:** V=10, B=0, X=0. Filled: 17/20.
