# Prompt Final — Kestrel Works 812 (#929, SiteInspire)

Replikakan situs Kestrel Works 812 (https://kestrelworks812.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab semua halaman: "Kestrel Works 812 – Modern Style, Designed To Last – Shop Online | Kestrel Works 812 US".

## Halaman utama
- Header: "Kestrel Works 812" di tengah, "US/EN" dengan panah bawah di kanan atas.
- Hero dua panel lebar penuh (panel foto berlabel): panel kiri (berwarna) tiga wanita memakai mantel hitam panjang di jalan kota; panel kanan (hitam-putih) pria memakai mantel hitam di atas atasan rajutan putih, berdiri di trotoar kota di samping kotak utilitas, mobil melintas. Tanpa copy pengantar lain di atas hero. TIDAK ADA nama produk, harga, tahun, atau tagline di hero.
- H1: "SHOP WOMEN", "SHOP MEN". H2: "THE Kestrel Works 812 NEWSLETTER", "THE COMPANY", "ASSISTANCE", "LEGAL", "BEFORE YOU START SHOPPING" (cookie banner). TIDAK ADA H3.
- Newsletter: "SIGN UP" + copy awal yang terpotong seperti spesifikasi (JANGAN kutip penuh sebagai terverifikasi).
- Pop-up sign-up (panel berlabel, dalam iframe): "20% OFF SITEWIDE", "GET 20% OFF YOUR ENTIRE PURCHASE FROM NOV 24 - DEC 1* WITH CODE: EXTRA20", "JOIN THE Kestrel Works 812 CLUB AND GET 10% OFF YOUR FIRST ORDER.", "NO, I'M GOOD THANKS", "BECOME A MEMBER", "SIGN IN TO YOUR ACCOUNT", "REDEEM 20% OFF", "DISCOUNT CODES", "*Exclusions apply. [Read the terms here]", "By submitting your email, you agree to receive marketing emails from Kestrel Works 812. You can unsubscribe anytime. [See our Privacy Notice]". Setelah reload: tab terlipat "20% OFF SITEWIDE ×".
- Cookie banner (panel): heading "BEFORE YOU START SHOPPING" + teks persis seperti spesifikasi + tombol "READ MORE", "ACCEPT ALL", "ONLY REQUIRED COOKIES" + tautan "Cookies and services settings" + label "Toggle more cookie information".
- Footer (dari page text, TIDAK tercapai visual — bangun dengan panel catatan yang menyatakan keterbatasan ini): "THE Kestrel Works 812 NEWSLETTER" — "SIGN UP"; "THE COMPANY" — ABOUT, CAREERS, PRESS, STORE LOCATOR, DESIGN & CRAFT, FEATURES, FACEBOOK, INSTAGRAM, PINTEREST, TIKTOK, SPOTIFY; "ASSISTANCE" — CONTACT US, DELIVERY INFORMATION, GIFT CARD, PAYMENTS, RETURN & REFUNDS, FAQ, PRODUCT CARE, SIZE GUIDE, FIT GUIDE, STUDENT DISCOUNT, ESSENTIAL WORKERS; "LEGAL" — PRIVACY POLICY, TERMS OF USE, GIFT CARD TERMS, MEMBER TERMS & CONDITIONS, COOKIE NOTICE, COOKIE SETTINGS, CA SUPPLY CHAINS ACT, DO NOT SELL OR SHARE MY PERSONAL DATA; selector "US / US dollar" (ditulis deskriptif; literal dicatat di spesifikasi §12 saja). TIDAK ADA email/alamat/telepon di footer.
- Harga: TIDAK ADA di mana pun (hanya persentase: 10% off newsletter, 20% off sitewide kode EXTRA20). Testimoni: TIDAK ADA. TIDAK ADA token "USD" di HTML/CSS/JS.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html, about.html, blog.html, contact.html, careers.html): KELIMANYA redirect ke URL homepage yang sama — bangun kelimanya sebagai homepage build + panel catatan redirect yang mencatat URL redirect dan bahwa tidak ada konten sub-halaman yang ditampilkan. TIDAK ADA konten sub-halaman yang diinventarisasi; TIDAK ADA 404.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja. Pop-up sign-up dalam iframe dibangun sebagai panel berlabel (1 iframe saat pop-up terbuka, tercatat di spesifikasi).
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — semua halaman Kestrel Works 812 punya 2 H1 ("SHOP WOMEN" + "SHOP MEN").
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. TIDAK ADA produk atau harga di situs ini; jangan bangun kartu produk.
- Selector ditulis deskriptif "US / US dollar"; TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks812.example — dicek terminal 28 Nov 2026.
- BELUM TERAMATI — terminal diblokir (Akamai EdgeSuite "Access Denied", HTTP 403; percobaan ulang dengan https://kestrelworks812.example juga 403). Homepage mentah tidak bisa diambil, tidak ada file CSS yang bisa diunduh, tidak ada nilai CSS terukur. Tanpa bypass.
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir).
- Durasi & easing: tidak tercatat (terminal diblokir).
- Layout & mobile: tidak tercatat (terminal diblokir).
- Hitungan mentah: BELUM TERAMATI — 0 `<video>` / `<img>` / `<h1>` / `<iframe>` mentah tidak bisa diambil.
- Yang BELUM TERAMATI: semua nilai CSS (terminal diblokir Akamai 403).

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
