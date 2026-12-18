# Prompt Final — Clearway Group (batch 231, #1154)

Situs: https://clearwaygroup.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — TERMINAL DIBLOKIR (Cloudflare).

## Ringkasan
- Homepage: bar atas gelap (0800 622 6030, "Contact Us", "£ GBP", hitung mundur "60% off Exclusives available for 15h 58m 42s"); header putih "Clearway Group" (nav Black Friday/Footwear/Clothing/Accessories/Gift Guide; "View Wishlist", "Account", "Cart", tombol "Search"); foto hero gelap pria berjas + tombol "Shop Now"; H1 "BLACK FRIDAY" SEEN + H2 "20% OFF EVERYTHING" + H2 "60% off Exclusives - Today Only".
- TIDAK ada banner cookie; prompt "Never miss out 🛍️" ("Let us remind you of our Black Friday deals and any orders you place.", tombol "Later"/"Allow") muncul setelah PageDown pertama; chip "Daily Exclusives" + "X" kiri bawah menetap.
- 8 ubin kategori tanpa harga (Footwear, Clothing, Boots, Gifting, Outerwear, Trainers, Knitwear, Shoes); 3 produk Exclusive £249 £99; blok layanan (H3 "Free Shipping", "New Arrivals", "Free Returns"); footer H3 "Keep In Touch" + newsletter + ikon pembayaran + grup "Help"/"Services"/"Explore" + "© 2026 Clearway Group. All Rights Reserved." (tanpa email/telepon/alamat); TANPA testimoni.
- /pricing + /about 404; /blog → /pages/sweeney-stories-collaborations REAL; /contact → /pages/get-in-touch REAL; /careers → /pages/careers REAL. 0 video, 0 iframe di listing.

## Struktur halaman
- `index.html` — homepage (bar atas + header + hero + panel prompt + panel chip + 8 ubin + 3 produk + layanan + footer; H1 SEEN).
- `pricing.html` — 404.
- `about.html` — 404.
- `blog.html` — REAL top (H1 "Our Brand Stories & Collaborations" + 4 kartu cerita).
- `contact.html` — REAL top (H1 "Get In Touch" + H2 "Contact Us" + telepon/email/jam + formulir).
- `careers.html` — REAL top (H1 "Careers & Jobs" + H3 "We are not currently hiring for any positions" + ringkasan).
- `style.css` — gaya (putih, bar atas gelap).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Bar atas gelap; header putih; hero foto gelap + Black Friday + tombol "Shop Now".
- Prompt notifikasi (panel catatan); chip "Daily Exclusives" (panel catatan).
- 8 ubin kategori tanpa harga; 3 produk Exclusive; blok layanan (H3 "Free Shipping", "New Arrivals", "Free Returns").
- Footer: H3 "Keep In Touch" + newsletter + ikon pembayaran + sosial + H3 "Help"/"Services"/"Explore" + "© 2026 Clearway Group. All Rights Reserved."

## Sub-halaman
- /pricing, /about: 404 — H1 "404 Page Not Found" + H2 "Whoops." + "Back to Homepage". Tab title "404 Not Found – Clearway Group".
- /blog: redirect ke /pages/sweeney-stories-collaborations — H1 "Our Brand Stories & Collaborations" + sub-copy + 4 kartu cerita. Tab title "Clearway Group Stories & Collaborations | Clearway Group".
- /contact: redirect ke /pages/get-in-touch — H1 "Get In Touch" + sub-copy "Need help? Get in touch with the team" + H2 "Contact Us" + "+0800 622 6030" + hello@clearwaygroup.example + jam 9am–5.30pm. Tab title "Get In Touch – Clearway Group".
- /careers: redirect ke /pages/careers — H1 "Careers & Jobs" + H3 "We are not currently hiring for any positions" + ringkasan (didirikan 1989, membuat sepatu 30+ tahun, Kentish Town, London) + "View Current Openings". Tab title "Careers | Clearway Group".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah BELUM TERAMATI. Iframe: 0 di listing; mentah BELUM TERAMATI.
- Animasi teramati browser: hitung mundur berdetak (interval tidak terukur); prompt muncul (durasi tidak tercatat).

## Warna dan tipografi (terukur dari terminal)
- TERMINAL DIBLOKIR — font dan warna token BELUM TERAMATI.
- `prefers-reduced-motion`: BELUM TERAMATI.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hitung mundur bar atas | tidak tercatat (interval tidak terukur) | tidak tercatat (interval tidak terukur) | Terverifikasi |
| 2 | Prompt notifikasi "Never miss out" muncul | tidak tercatat (durasi kemunculan tidak tercatat) | tidak tercatat (durasi kemunculan tidak tercatat) | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 5 | H1 "BLACK FRIDAY" SEEN | H1 SEEN | H1 SEEN | Terverifikasi |
| 6 | Chip "Daily Exclusives" + "X" menetap | tidak tercatat (elemen menetap, tanpa durasi) | tidak tercatat (elemen menetap, tanpa durasi) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | `prefers-reduced-motion` di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=6, B=4, X=0. Filled: 2/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearwaygroup.example — dicek terminal 29 Nov 2026.
- **TERMINAL DIBLOKIR — Cloudflare ("Verifying your connection...").** Homepage mentah yang terunduh (6.366 byte) adalah halaman tantangan Cloudflare, BUKAN konten situs. Nilai CSS TIDAK bisa diambil; BELUM TERAMATI. Tidak ada bypass.
- Font: BELUM TERAMATI. Warna token: BELUM TERAMATI.
- Durasi & easing: tidak ada nilai terukur — interval hitung mundur tidak terukur di browser; kemunculan prompt tidak terukur.
- Keyframes: BELUM TERAMATI. Layout: BELUM TERAMATI. Loader: BELUM TERAMATI. `prefers-reduced-motion`: BELUM TERAMATI.
- Yang BELUM TERAMATI: semua nilai CSS (terminal diblokir); H1 mentah, video/iframe mentah, jumlah gambar mentah (halaman tantangan bukan data situs).
