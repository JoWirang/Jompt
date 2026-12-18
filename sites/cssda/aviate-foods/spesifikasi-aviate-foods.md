# Spesifikasi — Orchard Roasters (batch 232, #1160)

Situs: https://orchardroasters.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Panel cookie hitam kanan bawah "Notice" + teks "This website uses cookies…" + tombol "OK" (homepage, /our-story, /contact; tidak ditutup; menutupi tombol "Submit" newsletter + sebagian baris alamat /contact).
- Bar pengumuman "Free shipping on orders over $30"; header logo "Orchard Roasters" + ikon hamburger (menu TIDAK dibuka — isi nav tidak teramati, §12).
- Hero latar kuning pucat + H1 SEEN "Lupini Beans are the Most Powerful Superfood you've never heard of…" + tombol "Shop now" + statistik "16g protein" / "7g fiber" / "2g net carbs" / "no added sugar".
- H2 "Health is the Greatest Wealth" SEEN; H2 "Orchard Roasters introduces you to the lovely lupini" SEEN; H2 "Eat the best & forget the rest" SEEN; strip "Eat Well. Be Well. Live Well." diulang 10 kali (kemungkinan marquee — gerakan TIDAK terverifikasi dari tampilan diam).
- H2 "Orchard Roasters's favorite recipes" SEEN + 6 H3 resep (Lupini Bean Hummus / Lupini Bean & Burrata Salad / Lupini Bean Falafel / Lupini Bean Bruschetta / Lupini Bean Chocolate Mousse / Lupini Bean & Beet Soup); H2 "Why not try and make it yourself?" SEEN; H4 "Subscribe to our newsletter" SEEN (footer); H2 "Notice" (panel cookie) SEEN.
- TANPA produk/harga di homepage (tidak ada bagian toko yang teramati); TANPA testimoni (satu-satunya kutipan yang diatribusikan adalah "Pliny the Elder" / "Roman Philosopher Pliny the Elder" — kutipan historis, BUKAN testimoni pelanggan, teks TIDAK dikutip).
- Footer TANPA email/telepon/alamat ("Menu": Our Story/Shop/Recipes/Contact/FAQ; "Social": Instagram/Facebook/Pinterest; kolom newsletter + "Submit"; "© Orchard Roasters 2020"; "Privacy Policy"; "Terms of Use"; "Website by Ethan Suero"; "Made in Webflow").
- 0 video, 0 iframe; TIDAK ada gerakan yang jelas.
- /pricing /blog /careers GAGAL dimuat (bukan 404 — halaman error browser "This site can't be reached", "ERR_INVALID_RESPONSE", dua kali percobaan — dibangun sebagai halaman error + panel catatan, TANPA H1); /about → /our-story REAL (TANPA H1; H2 tujuan + huruf outline vertikal "MISSION" + foto anjing di antara tanaman lupini + "Shop now"; bagian atas awalnya gradien kuning-oranye kosong sebelum konten muncul); /contact REAL (H1 "Got a question for us?" SEEN + formulir Name/Email/Message + "Submit" + email hello@orchardroasters.example + Instagram/Facebook + alamat "Orchard Roasters, LLC", "Arlington, VA 22201").

## §2 Struktur halaman
- `index.html` — homepage (panel cookie + bar pengumuman + header logo + hero kuning pucat + H1 SEEN + statistik + H2 "Health is the Greatest Wealth" + H2 "Orchard Roasters introduces you to the lovely lupini" + H2 "Eat the best & forget the rest" + strip marquee + 6 resep + H2 "Why not try and make it yourself?" + footer).
- `pricing.html` — halaman error browser (TANPA H1).
- `about.html` — REAL (TANPA H1; H2 tujuan + "MISSION" outline + foto anjing + "Shop now").
- `blog.html` — halaman error browser (TANPA H1).
- `contact.html` — REAL (H1 "Got a question for us?" + formulir + hello@orchardroasters.example + alamat).
- `careers.html` — halaman error browser (TANPA H1).
- `style.css` — gaya (putih, hero kuning pucat, aksen oranye).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Panel cookie hitam kanan bawah: H2 "Notice" + "This website uses cookies…" + "OK" — tidak ditutup.
- Bar pengumuman: "Free shipping on orders over $30".
- Header: logo "Orchard Roasters" + ikon hamburger (menu tidak dibuka — isi nav tidak teramati).
- Hero: latar kuning pucat; H1 "Lupini Beans are the Most Powerful Superfood you've never heard of…" SEEN; tombol "Shop now"; statistik 16g protein / 7g fiber / 2g net carbs / no added sugar.
- H2 "Health is the Greatest Wealth" SEEN + ringkasan.
- H2 "Orchard Roasters introduces you to the lovely lupini" SEEN + ringkasan + catatan kutipan historis (Pliny the Elder — BUKAN testimoni, teks tidak dikutip).
- H2 "Eat the best & forget the rest" SEEN + ringkasan.
- Strip "Eat Well. Be Well. Live Well." ×10 + panel catatan (kemungkinan marquee, gerakan tidak terverifikasi).
- H2 "Orchard Roasters's favorite recipes" SEEN + 6 H3 resep.
- H2 "Why not try and make it yourself?" SEEN + ringkasan.
- Footer: H4 "Subscribe to our newsletter" + kolom + "Submit"; Menu (Our Story/Shop/Recipes/Contact/FAQ); Social (Instagram/Facebook/Pinterest); "© Orchard Roasters 2020"; "Privacy Policy"; "Terms of Use"; "Website by Ethan Suero"; "Made in Webflow"; TANPA email/telepon/alamat.

## §4 Sub-halaman
- /pricing, /blog, /careers: GAGAL dimuat — halaman error browser "This site can't be reached" + "ERR_INVALID_RESPONSE" (dua kali percobaan); dibangun sebagai halaman error + panel catatan, TANPA H1. Tab title "orchardroasters.example".
- /about: redirect ke /our-story — TANPA H1; H2 tujuan + huruf outline vertikal "MISSION" + panel foto anjing di antara tanaman lupini + "Shop now"; bagian atas awalnya gradien kuning-oranye kosong sebelum konten muncul (§12). Tab title "Orchard Roasters | Our Story".
- /contact: REAL — H1 "Got a question for us?" SEEN + formulir Name/Email/Message + "Submit" + email hello@orchardroasters.example + Instagram/Facebook + alamat "Orchard Roasters, LLC", "Arlington, VA 22201". Tab title "Orchard Roasters | Get in Touch".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: TIDAK ada gerakan yang jelas; strip marquee tidak terverifikasi gerakannya dari tampilan diam.
- Loader: tidak ada elemen loader di HTML mentah (0 "loader" di HTML mentah); `.8s linear infinite spin` hanya `.w-lightbox-spinner` (lightbox, bukan loader halaman).
- PageDown tidak digunakan; aksi scroll bekerja.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: termina (heading) + campaign (body) + "Helvetica Neue".
- Warna token: aksen oranye `#ffa552` (`.endless-text{stroke:#ffa552}`); hero kuning pucat.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: hanya spin (`.w-lightbox-spinner{animation:.8s linear infinite spin}`).
- Marquee: strip "Eat Well. Be Well. Live Well." ×10 di HTML (`.endless-text-wrap` / `.endless-text-con left/right` / `.endless-text`) TANPA aturan animation di CSS dan hanya `@orchardroasters spin` di file → durasi marquee tidak tercatat (kemungkinan digerakkan JS/interaksi Webflow).
- Transisi: `background-color .2s` (6×); `color 250ms` (4×); `250ms`; `.2s`; `.3s`; `opacity .2s` — tanpa kata kunci easing (default CSS: ease).
- Navbar: `.navbar{position:fixed;...}` tetapi `.navbar.is--home{position:static}` dan `is--home` ADA di HTML homepage → navbar homepage position:static (terverifikasi); `.navbar-banner-wrap{position:fixed}` (wrapper bar pengumuman).
- Loader: tidak ada elemen loader di HTML mentah.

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

## §9 Media
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0. Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni. Kutipan yang diatribusikan ke "Pliny the Elder" / "Roman Philosopher Pliny the Elder" adalah kutipan historis, BUKAN testimoni pelanggan — teks TIDAK dikutip.

## §11 Harga
- TANPA produk/harga di homepage (tidak ada bagian toko yang teramati). Bar pengumuman "Free shipping on orders over $30" — bukan harga produk.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 30.327 byte (Webflow); CSS 1 file 99.864 karakter.
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 0 = 0.
- **Varian:** bagian atas /our-story awalnya tampil sebagai gradien kuning-oranye kosong sebelum konten muncul.
- **Tidak teramati:** isi menu navigasi (hamburger tidak dibuka).
- **Tab title:** homepage "Orchard Roasters | Top plant-based source of protein"; /pricing, /blog, /careers "orchardroasters.example" (judul halaman error browser); /about "Orchard Roasters | Our Story"; /contact "Orchard Roasters | Get in Touch".
- **Redirect:** /about → /our-story. /pricing /blog /careers: gagal dimuat (bukan redirect, bukan 404).
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
