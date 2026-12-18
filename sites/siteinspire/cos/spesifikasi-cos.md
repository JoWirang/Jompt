# Spesifikasi — Kestrel Works 812 (#929, SiteInspire)

- Situs: Kestrel Works 812 — https://kestrelworks812.example
- Redirect: homepage https://kestrelworks812.example → https://kestrelworks812.example /pricing → https://kestrelworks812.example (sama); /about → sama; /blog → sama; /contact → sama; /careers → sama. KELIMA sub-halaman redirect ke URL homepage yang sama.
- Judul tab: semua halaman "Kestrel Works 812 – Modern Style, Designed To Last – Shop Online | Kestrel Works 812 US"
- H1 per halaman: homepage 2, /pricing 2, /about 2, /blog 2, /contact 2, /careers 2 ("SHOP WOMEN" + "SHOP MEN")
- Video per halaman (browser): semua 0
- Iframe per halaman (browser): homepage 0 sebelum pop-up, 1 saat pop-up sign-up terbuka; sub-halaman 0
- Gambar per halaman (browser): homepage 2 decoded, 0 pending, 0 unavailable (3 decoded saat pop-up terbuka); sub-halaman 2 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
BELUM TERAMATI — terminal diblokir (Akamai EdgeSuite "Access Denied", HTTP 403; percobaan ulang dengan https://kestrelworks812.example juga 403, 370 byte). Homepage mentah tidak bisa diambil, tidak ada file CSS yang bisa diunduh, tidak ada nilai CSS terukur. §8A memakai observasi browser ("(teramati)") / "tidak tercatat". Tanpa bypass.

## Halaman utama (index.html)
- Header: "Kestrel Works 812" di tengah, "US/EN" dengan panah bawah di kanan atas.
- Hero: dua panel lebar penuh, tanpa copy pengantar lain di atasnya. Panel kiri (berwarna): tiga wanita memakai mantel hitam panjang di jalan kota — deskripsi gambar di tampilan browser terpotong setelah "each with a distinct ex", sisanya tidak dikutip sebagai terverifikasi. Panel kanan (hitam-putih): pria memakai mantel hitam di atas atasan rajutan putih, berdiri di trotoar kota di samping kotak utilitas, dengan mobil melintas.
- H1: "SHOP WOMEN", "SHOP MEN". H2: "THE Kestrel Works 812 NEWSLETTER", "THE COMPANY", "ASSISTANCE", "LEGAL", "BEFORE YOU START SHOPPING" (cookie banner). TIDAK ADA H3.
- Copy pendek: "SHOP WOMEN", "SHOP MEN", "SIGN UP". Copy newsletter, seperti di page text, diawali: "Sign up to receive 10% off your first order and stay up to date on new collections, events and exclu" — kata terakhir terpotong di tampilan browser, jadi tidak dikutip sebagai terverifikasi. Section newsletter berada di bawah hero dan tidak tercapai visual karena scroll terkunci saat overlay ada; heading dan copy awalnya dibaca dari page text.
- Produk / featured work: TIDAK ADA. Tidak ada produk bernama, entri featured-work, tahun, kategori, atau tagline produk di homepage. Satu-satunya entri level kategori adalah dua tautan hero "SHOP WOMEN" dan "SHOP MEN".
- Harga: TIDAK ADA. Tidak ada harga produk atau angka mata uang di homepage. Satu-satunya penawaran terkait uang adalah persentase, tanpa harga: 10% off pesanan pertama untuk mendaftar newsletter, dan di pop-up 20% off sitewide dengan kode "EXTRA20".
- Testimoni: TIDAK ADA. Tidak ada teks atau nama testimoni.
- Footer: TIDAK TERCAPAI visual — scroll berulang ~0,7 layar, sebelum dan sesudah reload, membuat screenshot tetap di hero, halaman tampak terkunci scroll saat cookie banner dan pop-up sign-up ada. TIDAK ADA klik, dismissal, atau interaksi lain. Heading dan tautan footer tetap ada di page text, dalam urutan ini: "THE Kestrel Works 812 NEWSLETTER" — "SIGN UP"; "THE COMPANY" — "ABOUT", "CAREERS", "PRESS", "STORE LOCATOR", "DESIGN & CRAFT", "FEATURES", "FACEBOOK", "INSTAGRAM", "PINTEREST", "TIKTOK", "SPOTIFY"; "ASSISTANCE" — "CONTACT US", "DELIVERY INFORMATION", "GIFT CARD", "PAYMENTS", "RETURN & REFUNDS", "FAQ", "PRODUCT CARE", "SIZE GUIDE", "FIT GUIDE", "STUDENT DISCOUNT", "ESSENTIAL WORKERS"; "LEGAL" — "PRIVACY POLICY", "TERMS OF USE", "GIFT CARD TERMS", "MEMBER TERMS & CONDITIONS", "COOKIE NOTICE", "COOKIE SETTINGS", "CA SUPPLY CHAINS ACT", "DO NOT SELL OR SHARE MY PERSONAL DATA"; selector "US / $" (ditulis deskriptif "US / US dollar" di build — lihat §12). TIDAK ADA email, alamat pos, atau nomor telepon di teks footer.
- Cookie banner (kiri bawah, homepage + semua sub-halaman, menutupi sebagian gambar hero kiri; tidak didismiss): heading "BEFORE YOU START SHOPPING"; teks persis "We use first- and third-party cookies including other tracking technologies from third party publishers to give you the full functionality of our website, customize your user experience, perform analytics and deliver personalized advertising on our websites, apps and newsletters across internet and via social media platforms. For that purpose, we collect information about user, browsing patterns and device."; tombol "READ MORE", "ACCEPT ALL", "ONLY REQUIRED COOKIES"; tautan "Cookies and services settings"; label "Toggle more cookie information".
- Pop-up sign-up (dalam iframe, tidak didismiss): setelah scroll pertama, pop-up terpusat muncul di atas homepage yang meredup. Copy: "20% OFF SITEWIDE", "GET 20% OFF YOUR ENTIRE PURCHASE FROM NOV 24 - DEC 1* WITH CODE: EXTRA20", "JOIN THE Kestrel Works 812 CLUB AND GET 10% OFF YOUR FIRST ORDER.", "NO, I'M GOOD THANKS", "BECOME A MEMBER", "SIGN IN TO YOUR ACCOUNT", "REDEEM 20% OFF", "DISCOUNT CODES", "*Exclusions apply. [Read the terms here]", "By submitting your email, you agree to receive marketing emails from Kestrel Works 812. You can unsubscribe anytime. [See our Privacy Notice]". Setelah reload, pop-up hanya tampil sebagai tab terlipat di kiri bawah bertuliskan "20% OFF SITEWIDE ×". TIDAK ADA email yang dimasukkan dan TIDAK ADA yang diklik.
- Gerakan: tidak ada gerakan/animasi yang teramati di screenshot. Gambar hero statis, dan percobaan scroll berulang tidak menghasilkan perubahan posisi yang terlihat. Durasi tidak diukur.
- Keterbatasan: cookie banner menutupi gambar hero kiri bawah, dan pop-up sign-up, saat terbuka, menutupi tengah hero dan meredupkan sisa halaman. Footer tidak bisa diperiksa visual karena scroll tidak bergerak saat overlay ada.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya dibuka via URL langsung, tanpa tautan yang diklik. TIDAK ADA yang 404 dan TIDAK ADA yang menunjukkan konten sub-halaman yang berbeda di atas; semuanya redirect ke URL homepage yang sama dan judul yang sama, menunjukkan hero, cookie banner, dan heading yang sama seperti di atas. Masing-masing dibangun sebagai homepage build + panel catatan redirect; TIDAK ADA konten sub-halaman yang diinventarisasi.
- /pricing (pricing.html): tanpa heading pricing, intro, atau harga.
- /about (about.html): tanpa heading about atau intro.
- /blog (blog.html): tanpa heading blog atau intro.
- /contact (contact.html): tanpa heading kontak, intro, atau detail kontak.
- /careers (careers.html): tanpa heading careers atau intro.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Pop-up sign-up dalam iframe + scroll terkunci | scroll terkunci oleh pop-up + cookie banner (teramati) | tidak tercatat | Terverifikasi |
| 2 | 1 iframe saat pop-up terbuka (browser) | 1 iframe saat pop-up terbuka (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe sebelum pop-up terbuka (browser) | 0 iframe sebelum pop-up terbuka (teramati) | tidak tercatat | Terverifikasi |
| 5 | 2 gambar decoded, 0 pending di homepage | tidak tercatat (gambar decoded, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 6 | Cookie banner "BEFORE YOU START SHOPPING" | tidak tercatat (cookie banner, kehadiran saja) | tidak tercatat | Terverifikasi |
| 7 | Tidak ada gerakan/animasi teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | Terminal diblokir (Akamai 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 9 | Footer tidak pernah tercapai visual (scroll terkunci) | tidak tercatat (footer tidak tercapai visual) | tidak tercatat | Terverifikasi |
| 10 | Pop-up muncul setelah scroll pertama | tidak tercatat (muncul setelah scroll pertama, durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 3/20.

## §12 — Catatan dan perbedaan mentah-vs-browser
- Terminal DIBLOKIR (Akamai EdgeSuite "Access Denied", HTTP 403, dua percobaan) — tidak ada hitungan mentah: 0 `<video>` / `<img>` / `<h1>` / `<iframe>` mentah BELUM TERAMATI, tanpa bypass.
- Selector footer "US / $" menampilkan literal "$" + kode mata uang di situs — di build ditulis deskriptif "US / US dollar", per keputusan mata uang Jo; literal hanya dicatat di sini.
- KELIMA sub-halaman redirect ke URL homepage yang sama — semuanya dibangun sebagai homepage build + panel catatan redirect; TIDAK ADA konten sub-halaman yang diinventarisasi.
- Footer TIDAK PERNAH tercapai visual (scroll terkunci oleh cookie banner + pop-up) — heading/tautan footer dibangun dari page text dengan panel catatan yang menyatakan keterbatasan ini.
- Copy newsletter terpotong di tampilan browser ("...events and exclu") — tidak dikutip penuh sebagai terverifikasi.
- Deskripsi gambar hero panel kiri terpotong di tampilan browser ("each with a distinct ex") — tidak dikutip penuh sebagai terverifikasi.
- Pop-up setelah reload hanya tampil sebagai tab terlipat "20% OFF SITEWIDE ×".
