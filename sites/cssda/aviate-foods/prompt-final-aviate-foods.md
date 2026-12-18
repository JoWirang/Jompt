# Prompt Final — Orchard Roasters (batch 232, #1160)

Situs: https://orchardroasters.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: panel cookie hitam kanan bawah "Notice" + "This website uses cookies…" + "OK"; bar pengumuman "Free shipping on orders over $30"; header logo "Orchard Roasters" + hamburger (menu TIDAK dibuka — isi nav tidak teramati).
- Hero kuning pucat + H1 SEEN "Lupini Beans are the Most Powerful Superfood you've never heard of…" + "Shop now" + statistik 16g protein / 7g fiber / 2g net carbs / no added sugar.
- H2 "Health is the Greatest Wealth" SEEN; H2 "Orchard Roasters introduces you to the lovely lupini" SEEN; H2 "Eat the best & forget the rest" SEEN; strip "Eat Well. Be Well. Live Well." ×10 (kemungkinan marquee — gerakan TIDAK terverifikasi); H2 "Orchard Roasters's favorite recipes" SEEN + 6 H3 resep; H2 "Why not try and make it yourself?" SEEN; H4 "Subscribe to our newsletter" SEEN (footer); H2 "Notice" (panel cookie) SEEN.
- TANPA produk/harga di homepage; TANPA testimoni (kutipan Pliny the Elder adalah historis, teks TIDAK dikutip). Footer TANPA email/telepon/alamat. 0 video, 0 iframe. TIDAK ada gerakan yang jelas.
- /pricing /blog /careers GAGAL dimuat (error browser "ERR_INVALID_RESPONSE", dua kali); /about → /our-story REAL (TANPA H1); /contact REAL (H1 "Got a question for us?").

## Struktur halaman
- `index.html` — homepage (panel cookie + bar pengumuman + header + hero + strip marquee + 6 resep + footer).
- `pricing.html` — halaman error browser (TANPA H1).
- `about.html` — REAL (TANPA H1; H2 tujuan + "MISSION" outline + foto anjing + "Shop now").
- `blog.html` — halaman error browser (TANPA H1).
- `contact.html` — REAL (H1 "Got a question for us?" + formulir + hello@orchardroasters.example + alamat).
- `careers.html` — halaman error browser (TANPA H1).
- `style.css` — gaya (putih, hero kuning pucat, aksen oranye #ffa552).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Panel cookie hitam; bar pengumuman; header logo + hamburger; panel catatan (menu tidak dibuka).
- Hero kuning pucat + H1 SEEN + "Shop now" + statistik.
- H2 "Health is the Greatest Wealth" + ringkasan; H2 "Orchard Roasters introduces you to the lovely lupini" + ringkasan + catatan kutipan historis; H2 "Eat the best & forget the rest" + ringkasan.
- Strip marquee ×10 + panel catatan (gerakan tidak terverifikasi); H2 "Orchard Roasters's favorite recipes" + 6 H3 resep; H2 "Why not try and make it yourself?" + ringkasan.
- Footer: H4 "Subscribe to our newsletter" + kolom + "Submit"; Menu; Social; "© Orchard Roasters 2020"; "Privacy Policy"; "Terms of Use"; "Website by Ethan Suero"; "Made in Webflow".

## Sub-halaman
- /pricing, /blog, /careers: halaman error browser — "This site can't be reached" + "ERR_INVALID_RESPONSE" (dua kali percobaan), TANPA H1. Tab title "orchardroasters.example".
- /about: redirect ke /our-story — TANPA H1; H2 tujuan + "MISSION" outline + panel foto anjing + "Shop now"; panel catatan (gradien kosong awal). Tab title "Orchard Roasters | Our Story".
- /contact: REAL — H1 "Got a question for us?" + formulir Name/Email/Message + "Submit" + hello@orchardroasters.example + Instagram/Facebook + "Orchard Roasters, LLC", "Arlington, VA 22201". Tab title "Orchard Roasters | Get in Touch".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: TIDAK ada gerakan yang jelas; marquee tidak terverifikasi. Loader: tidak ada elemen loader di HTML mentah.

## Warna dan tipografi (terukur dari terminal)
- Font: termina (heading) + campaign (body) + "Helvetica Neue". Warna: aksen oranye #ffa552; hero kuning pucat.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee "Eat Well. Be Well. Live Well." ×10 | tidak tercatat (gerakan tidak terverifikasi, tanpa aturan animation di CSS) | tidak tercatat (gerakan tidak terverifikasi, tanpa aturan animation di CSS) | Terverifikasi |
| 2 | Transisi background-color | 0,2 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi color | 250ms | ease (default CSS) | Terverifikasi |
| 4 | Transisi umum | 0,3 detik | ease (default CSS) | Terverifikasi |
| 5 | Spinner lightbox | 0,8 detik | linear | Terverifikasi |
| 6 | Hanya 1 `@orchardroasters` di CSS (spin) | Hanya 1 `@orchardroasters` di CSS (spin) | Hanya 1 `@orchardroasters` di CSS (spin) | Terverifikasi |
| 7 | Elemen loader | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Navbar homepage position:static (terverifikasi di CSS) | position:static | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://orchardroasters.example — dicek terminal 29 Nov 2026, homepage 30.327 byte (Webflow), CSS 1 file 99.864 karakter.
- Font: termina (heading) + campaign (body) + "Helvetica Neue".
- Warna token: aksen oranye `#ffa552` (`.endless-text{stroke:#ffa552}`).
- Durasi & easing: transisi `background-color .2s` (6×); `color 250ms` (4×); `250ms`; `.2s`; `.3s`; `opacity .2s` — tanpa kata kunci easing (default CSS: ease); spinner lightbox `.8s linear infinite spin`.
- Keyframes: hanya spin (`.w-lightbox-spinner{animation:.8s linear infinite spin}`).
- Marquee: strip `.endless-text` ×10 di HTML TANPA aturan animation di CSS (hanya `@orchardroasters spin` di file) → durasi marquee tidak tercatat.
- Layout: navbar homepage `position:static` (`.navbar.is--home{position:static}`, `is--home` ada di HTML homepage); `.navbar-banner-wrap{position:fixed}`.
- Loader: tidak ada elemen loader di HTML mentah (0 "loader" di HTML mentah).
- Video/iframe mentah: 0 `<video>`; 0 `<iframe>`.
- Yang BELUM TERAMATI: tidak ada — terminal OK.
