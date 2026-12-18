# Spesifikasi — Cinder Works 82 (batch 222, #1108)

Situs: https://cinderworks82.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar hitam; header (logo "Cinder Works 82" + Applications/Cases/How it works/Ecosystem/Products + tombol outline hijau "Book a call"); hero H1 "Powering the world’s most flexible factories." + ringkasan + media hero (iframe lightbox "How it works" / "2 min.") + statistik count-up 50% / 5x / 100% (label listing-only); H2 "Removing the barriers to automation with a single operating system"; H2 "Ready-made, instantly deployable applications" + 7 kartu aplikasi; H2 "Success stories" + 4 judul cerita + nama (Daniella Jorgensen SEEN; Toke Olsen, Henning Holm, Peter Jensen listing-only); H2 "Working with top-tier customers" + 12 nama; H2 "Get started in 3 simple steps" (Connect/Configure/Run); H2 "Accelerate value generation" + 6 kartu bernomor (carousel horizontal ter-pin); H2 "Integration across multiple platforms" (listing-only) + 9 logo; H2 "Get started with Cinder Works 82." + RIFLEX RUNTIME ("Request Quote", "Subscription-based licence") + RIFLEX DEVELOPER ("Join Beta", "Launching soon"); H2 "For manufacturers and integrators." + H2 "For OEMs."; H2 "Stay in the loop" + "Subscribe"; footer H2 "Universal operating system for industrial robots." + hello@cinderworks82.example + alamat Valby, Denmark + CVR DK40074139 + "© Cinder Works 82 2025".
- /pricing, /about, /blog, /contact: halaman hitam TANPA H1 — H3 "Page Not Found" + "It seems this page is not available." + tombol "Go Home".
- /careers: BENERAN — header normal + halaman hitam, H1 "Open positions at Cinder Works 82" + H2 "Open internship positions" + tag OPEN / Full-time / Immediate start / Copenhagen.
- Video: 0 di listing; 7 di HTML mentah. Iframe: 1 di listing; 2 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + aplikasi + success stories + customers + 3 langkah + accelerate carousel + integrasi + RIFLEX + OEM + newsletter + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html` — halaman 404 hitam identik, TANPA `<h1>` (H3 "Page Not Found").
- `careers.html` — halaman careers (H1 "Open positions at Cinder Works 82").
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## §3 Homepage
- Header (hitam, sticky): logo "Cinder Works 82"; "Applications", "Cases", "How it works", "Ecosystem", "Products"; tombol outline hijau "Book a call".
- Hero: H1 "Powering the world’s most flexible factories."; ringkasan (otomasi masih sulit dan mahal, satu sistem menghilangkan hambatan); media hero (panel berlabel — iframe lightbox "How it works" / "2 min."); statistik count-up: "50%" + "Lower costs" (label listing-only), "5x" + "Faster integration" (listing-only), "100%" + "Faster time to market" (listing-only).
- H2 "Removing the barriers to automation with a single operating system".
- H2 "Ready-made, instantly deployable applications" + ringkasan (aplikasi siap pakai, cepat diterapkan, tanpa pemrograman spesialis); kartu H3: "Machine Tending" (SEEN), "Sanding & Polishing" (SEEN), "Palletizing" (SEEN), "Packing" (listing-only), "Welding" (listing-only), "Assembly" (listing-only), "Bin Picking" (listing-only).
- H2 "Success stories" + ringkasan (penerapan nyata, hasil terukur); judul kartu: "XtendR & Cinder Works 82 Revolutionize Machine Tending with AI-Powered Automation", "Cinder Works 82 Joins Elite Danish Initiative to Pioneer AI Automation", "Enhancing precision and efficiency: Our new AI-supported welding application", "Sustainability and innovation: Cinder Works 82 in Japan with RoboFuji"; nama: Daniella Jorgensen (SEEN), Toke Olsen, Henning Holm, Peter Jensen (listing-only) + panel "quote text not verified".
- H2 "Working with top-tier customers"; nama: KUKA, FANUC, ABB, Universal Robots, MITSUBISHI ELECTRIC, ROBOTIQ, SCHUNK, OnRobot, MAZAK, HAAS, DOBOT, DOOSAN.
- H2 "Get started in 3 simple steps" + ringkasan (hubungkan robot, konfigurasi aplikasi, jalankan — tanpa coding); H3 "Connect", "Configure", "Run".
- H2 "Accelerate value generation" + ringkasan (hardware-agnostic, fleksibel, mudah diakses, AI-native, terbukti); 6 kartu carousel horizontal: 01 "Simple to use", 02 "Hardware agnostic", 03 "Flexible", 04 "Accessible", 05 "AI native", 06 "Proven" (semua H3 SEEN). PageDown MACET di bagian ini (~40 tekan, footer hanya tercapai dengan End) — dicatat di dokumen, carousel dibangun dengan overflow-x.
- H2 "Integration across multiple platforms" (listing-only; grid logonya SEEN) + ringkasan (bekerja di banyak merek robot, tool, mesin); logo: ROBOTIQ, HAAS, SCHUNK, OnRobot, FANUC, ABB, DOBOT, Mazak, DOOSAN.
- H2 "Get started with Cinder Works 82."; H3 "RIFLEX RUNTIME" + ringkasan (produk deployment untuk produsen/integrator) + "Request Quote" + "Subscription-based licence"; H3 "RIFLEX DEVELOPER" + ringkasan (tool mendatang untuk membangun aplikasi) + "Join Beta" + "Launching soon".
- H2 "For manufacturers and integrators."; H2 "For OEMs.".
- H2 "Stay in the loop" + ringkasan (undangan newsletter) + "Subscribe".
- Footer: H2 "Universal operating system for industrial robots."; "We participate in SMV:PRO" + ringkasan (peluang subsidi advis privat); "hello@cinderworks82.example"; "Carl Jacobsens Vej 20A, 3. floor", "2500 Valby", "Denmark"; "CVR: DK40074139"; Overview (Applications, Cases, How it works, Ecosystem, Products); Social (LinkedIn, YouTube); "We’re hiring new talent"; "Jobs"; "© Cinder Works 82 2025".
- Widget Cloudflare "Verification failed" di footer (listing-only) TIDAK dibangun.
- Tidak ada harga. Tidak ada nomor telepon.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact: halaman hitam identik, TANPA `<h1>` dan TANPA navigasi/footer — H3 "Page Not Found"; "It seems this page is not available."; tombol "Go Home"; tab title "Not Found".
- /careers: header normal + halaman hitam; H1 "Open positions at Cinder Works 82"; H2 "Open internship positions"; tag "OPEN", "Full-time", "Immediate start", "Copenhagen"; footer di bawah tampilan atas (listing-only untuk halaman ini).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 7 di HTML mentah. Iframe: 1 di listing (lightbox hero); 2 di HTML mentah. Gambar mentah: 69 `<img>`.
- Animasi terukur (terminal): keyframes `spin` (Webflow lightbox spinner, 0.8s linear infinite) dan `swiper-preloader-spin` (1s linear infinite); transisi all .2s / .25s / .3s / .35s / .4s; easing cubic-bezier(.215,.61,.355,1) dan cubic-bezier(.165,.84,.44,1); position:fixed 9× di CSS; TIDAK ADA elemen loader visual di HTML mentah (kata "loader" hanya pada script HubSpot).
- Gerakan teramati (browser): statistik count-up (50%/5x/100%) — durasi tidak tercatat; scene hero berubah antar tampilan (video/iframe hero); kartu "Accelerate value generation" bergeser horizontal saat PageDown.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Faktum" (sans); mono "IBM Plex Mono"; fallback Arial/Helvetica.
- Warna: latar hitam #0a0a0a (replika); teks terang; aksen hijau tombol "Book a call".
- Breakpoint: max-width 991px / 767px / 479px.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: `spin` (0.8s linear infinite, spinner lightbox Webflow); `swiper-preloader-spin` (1s linear infinite).
- Transisi: all .35s cubic-bezier(.215,.61,.355,1); all .2s; all .3s; all .4s; opacity .3s.
- Loader visual: TIDAK ADA di HTML mentah.
- Count-up statistik: teramati naik, durasi tidak tercatat.
- Pilihan replika (dicatat, bukan nilai situs): statistik ditampilkan sebagai nilai akhir statis (50%, 5x, 100%); carousel accelerate memakai overflow-x.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Spinner lightbox spin | 0,8 detik | linear | Terverifikasi |
| 2 | Swiper preloader spin | 1 detik | linear | Terverifikasi |
| 3 | Transisi all .35s | 0,35 detik | cubic-bezier(.215,.61,.355,1) | Terverifikasi |
| 4 | Transisi all .2s | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 5 | position:fixed terverifikasi di CSS (9×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | Tidak ada elemen loader visual di HTML mentah | tidak ada elemen loader visual di HTML mentah | tidak ada elemen loader visual di HTML mentah | Terverifikasi |
| 7 | 7 `<video>` di HTML mentah | 7 `<video>` di HTML mentah | 7 `<video>` di HTML mentah | Terverifikasi |
| 8 | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Statistik count-up (durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | 69 `<img>` di HTML mentah | 69 `<img>` di HTML mentah | 69 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 15/20.

## §9 Media
- Video: 7 di HTML mentah; 0 di listing. Iframe: 2 di HTML mentah; 1 di listing. Gambar mentah: 69 `<img>`.

## §10 Testimoni
- Nama saja (4 nama, §3); teks kutipan TIDAK dibangun — panel "quote text not verified".

## §11 Harga
- Tidak ada harga di mana pun di homepage. RIFLEX RUNTIME: "Request Quote" + "Subscription-based licence"; RIFLEX DEVELOPER: "Join Beta" + "Launching soon".

## §12 Catatan dan perbedaan
- **Raw H1 BERBEDA dengan browser:** H1 mentah "Powering the Automation Industry through Software" vs H1 browser "Powering the world’s most flexible factories." — build mengikuti browser; menunggu verifikasi Moy.
- **Raw heading lain:** H2 ×13 (cocok dengan browser); H3 ×21 mentah vs 18 listing browser; 7 `<video>` mentah vs 0 listing; 2 `<iframe>` mentah vs 1 listing; 69 `<img>` mentah.
- **Varian hero:** A first load — area hero hitam kosong; B after-Home — lengan robot transparan di tengah + conveyor kanan atas di lantai gelap; C reload — mesin putih / lengan robot kanan bawah. Build = keadaan first-load (panel hero berlabel); varian menunggu Moy.
- **Scroll macet:** PageDown macet di carousel "Accelerate value generation" (~40 tekan); footer hanya tercapai dengan End — dicatat di sini; carousel dibangun dengan overflow-x.
- **Widget Cloudflare "Verification failed"** di footer (listing-only) TIDAK dibangun.
- **Diskrepansi image-check:** gambar dilaporkan unavailable di beberapa posisi padahal logo/play icon terlihat jelas di screenshot yang sama — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1 (berbeda dengan browser); H2 ×13; H3 ×21; 7 tag `<video>`; 2 `<iframe>`; 69 `<img>`; CSS 2 file (webflow 89.994 + swiper 16.493 = 106.487 karakter); homepage 158.877 byte.
- **Tab title:** homepage "Cinder Works 82 | Modular Robot Automation"; /pricing /about /blog /contact "Not Found"; /careers "Cinder Works 82 | Open Positions".
- **§8A counts:** V=9, B=1, X=0. Filled: 15/20.
