# Spesifikasi — 11 Lumen Craft 31 (batch 220, #1099)

Situs: https://lumencraft31.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage hitam: layar hitam + logo putih "11 ELEVEN" di tengah + tombol "RESERVE A TABLE" + ikon speaker kiri bawah ("Play ambient music" listing-only); video origin story scroll-driven (pinned, logo tetap di tengah, 9 baris cerita); tombol "SKIP ORIGIN STORY" saat scroll; H2 "Events coming soon!" + "Stay up to date on our Instagram or Facebook"; H2 "COCKTAIL MENU" + 11 koktail (H3 + bahan, harga angka polos tanpa simbol mata uang); H2 "Reservations at Jul's and 11 Lumen Craft 31 can be made online."; H2 "Contact Us" + email hello@lumencraft31.example + telepon +442037508890; footer merah (INSTAGRAM, FACEBOOK).
- TANPA H1 di homepage. TANPA testimoni. TANPA alamat.
- Semua 5 sub-halaman 404 identik (H1 "404" + H2 "This page could not be found.", screenshot putih kosong, logo gagal dimuat).
- Video: 1 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama (H1 "404" + H2 "This page could not be found.").
- `style.css`, `script.js` — gaya + tombol "SKIP ORIGIN STORY" lokal (scroll ke menu di halaman ini saja).

## §3 Homepage
- Atas: layar hitam dengan logo putih "11 ELEVEN" di tengah, tombol "RESERVE A TABLE" di bawah tengah, ikon speaker kiri bawah ("Play ambient music" di listing — hanya ikon yang terlihat). Frame hitam adalah awal video origin story. Saat reload, frame berikutnya: interior Lumen Craft 31 hangat dengan deretan sembilan foto kecil di tengah, logo dan tombol yang sama (timing pemutaran video, BUKAN varian berbeda).
- Video origin story scroll-driven (panel berlabel, bukan video): saat di-scroll, gambar fullscreen berubah — frame hitam, interior Lumen Craft 31 dengan kartu dan gelas di meja, eksterior/awning "Jul's", close-up wajah perempuan, lalu ruangan berdinding pink dengan meja dan tempat duduk. Logo "11 ELEVEN" tetap di tengah di atas video; baris cerita berubah seiring scroll. Tombol "SKIP ORIGIN STORY" muncul di bawah tengah saat scroll dimulai.
- Baris cerita (SEEN, sesuai urutan listing): "Around 10:45pm..."; "The room changed shape."; "It started as a late-night thought at Jul's."; "A few friends, staying longer than planned."; "The 11 Lumen Craft 31 exists because that moment deserved its own space."; "Observed."; "They pulled their chairs closer."; listing-only (teks biasa + catatan): "They didn't leave."; "They made a space where the night could stay."
- Ringkasan cerita: Lumen Craft 31 ini lahir dari momen larut malam di Jul's, ketika teman-teman tinggal lebih lama dari rencana dan sebuah ruang dibuat agar malam bisa berlanjut.
- H2 "Events coming soon!" (SEEN); "Stay up to date on our Instagram or Facebook" (Instagram dan Facebook tautan).
- H2 "COCKTAIL MENU" (SEEN); 11 koktail (H3 + bahan, SEEN):
  - "Ambrosia 22" — "Palmer & Co Champagne, Grey Goose, St. Germain, Passion Fruit, White Chocolate, Mint"
  - "Born Star 17" — "Grey Goose, Exotic Fruits, Yoghurt, Vanilla"
  - "Aguacate 19" — "Botanist Gin, Noilly Prat, Guacamole"
  - "Anassa 19" — "Hendrick’s, Mint, Cucumber, Bell Pepper, Chives"
  - "Borgia 19" — "Roku Gin, Campari, Martini Rubino, Coffee, Mint, Cinnamon"
  - "Serendipity 20" — "Nikka Vodka, Axia Masticha, Thyme, Goat Cheese, Rhubarb"
  - "Symposium 21" — "Glenfiddich 15, Koji Mango, Figs, Lustau Amontillado"
  - "Wind From The East 20" — "Maker’s Mark, Peach, Lapsang, Osmanthus"
  - "Airen 21" — "Santa Teresa 1796, Pineapple, Apricot, Discarded Banana, Clarified Coconut"
  - "Symphony 21" — "Los 7 Misterios Doba-Yej, Strawberry, Basil, Black Pepper"
  - "Raw 21" — "Espolon Blanco, Basil, Beetroot, Pomegranate, Three Cents Grapefruit Soda"
  - Harga berupa angka polos di heading, TANPA simbol mata uang yang terlihat.
- H2 "Reservations at Jul's and 11 Lumen Craft 31 can be made online." (SEEN); "For special requests or larger parties, our team will be happy to assist."; "RESERVE A TABLE" (tombol/tautan, muncul dua kali di halaman).
- H2 "Contact Us" (SEEN); email hello@lumencraft31.example (SEEN); telepon +442037508890 (SEEN, tanpa spasi); TANPA alamat.
- Footer latar merah: "INSTAGRAM" dan "FACEBOOK" di bawah.
- TANPA H1 di homepage (tidak ada H1 di listing).

## §4 Sub-halaman
- Semua 5 sub-halaman (pricing, about, blog, contact, careers) 404 identik: URL final mendapat trailing slash (mis. /pricing/); tab title "404: This page could not be found."; screenshot seluruhnya putih kosong; gambar logo dilaporkan "loading or decoding failed" dan tidak terlihat; H1 "404" + H2 "This page could not be found." listing-only (di page listing, tidak terlihat jelas di screenshot); TANPA tautan. Dibangun sebagai template 404 yang sama, dengan catatan.

## §5 Media dan animasi — ringkasan
- Video: 1 di listing (origin story); 0 tag `<video>` di HTML mentah (video scroll-driven berbasis urutan gambar/JS — dibangun sebagai panel berlabel). Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 18 `<img>` (logo + sembilan foto kecil + foto interior — dibangun sebagai panel berlabel).
- Animasi terukur (terminal): TANPA @lumencraft31 di CSS. Transisi: opacity 0.2s ease (4×); color 0.3s ease (3×); transform var(--speed) var(--ease) dengan --speed:0.5s, --ease:ease; opacity/visibility 0.35s ease; opacity/color 0.35s ease; all 0.3s ease; opacity 0.25s ease (+ border-color 0.25s ease). Easing: ease (18×, tersering); variabel --bezzy cubic-bezier(0.8,0,0,1), --bezzy2 cubic-bezier(0.430,0.195,0.020,1), --bezzy3 cubic-bezier(0.5,0,0,1) didefinisikan di :root.
- Gerakan teramati di browser: video origin story scroll-driven (gambar berubah seiring scroll; durasi mengikuti scroll, tidak ada durasi detik).
- Diskrepansi image-check browser (9–12 gambar HTML dilaporkan "loading or decoding failed" di sebagian besar tampilan, termasuk logo dan sembilan foto kecil, padahal foto dan frame video terlihat; di bagian paling bawah 12 decoded, 0 unavailable) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi. Blok logo putih sempat menutupi sebagian entri Anassa di satu screenshot.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: optima (Optima, Optima Fallback).
- Warna: latar hitam (rgb(0,0,0)); teks putih (rgb(255,255,255)); footer merah.
- `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA di CSS (0 @lumencraft31).
- Terukur: transisi opacity 0.2s ease; color 0.3s ease; transform 0.5s ease (var(--speed)/var(--ease)); opacity + visibility 0.35s ease; all 0.3s ease; opacity 0.25s ease.
- Video origin story scroll-driven (durasi mengikuti scroll — tidak ada durasi detik di CSS/HTML).
- position:fixed (overlay logo .eSqnxi inset:0 z-index:999; logo .deYrxX; tombol speaker kiri bawah z-index:99999; nav samping kanan); position:sticky 1× (Lumen Craft 31 gradien bawah .iapEki).
- Tanpa elemen loader di CSS ("loader" 0×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity | 0,2 detik | ease | Terverifikasi |
| 2 | Transisi color | 0,3 detik | ease | Terverifikasi |
| 3 | Transisi transform (var(--speed)) | 0,5 detik | ease | Terverifikasi |
| 4 | Transisi opacity + visibility | 0,35 detik | ease | Terverifikasi |
| 5 | Transisi all | 0,3 detik | ease | Terverifikasi |
| 6 | Video origin story (scroll-driven) | scroll-driven (durasi mengikuti scroll) | tidak tercatat | Terverifikasi |
| 7 | position:fixed logo overlay (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | position:sticky Lumen Craft 31 bawah (terverifikasi di CSS) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | 1 `<video>` di listing browser (origin story) | 1 `<video>` di listing browser | tidak berlaku (scroll-driven) | Terverifikasi |
| 10 | Tidak ada @lumencraft31 di CSS | tidak ada @lumencraft31 di CSS | tidak ada @lumencraft31 di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.

## §9 Media
- Video: 0 di HTML mentah; 1 di listing (origin story — dibangun sebagai panel berlabel). Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 18 `<img>` (panel berlabel).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Koktail (angka polos, tanpa simbol mata uang): Ambrosia 22, Born Star 17, Aguacate 19, Anassa 19, Borgia 19, Serendipity 20, Symposium 21, Wind From The East 20, Airen 21, Symphony 21, Raw 21. Tidak ada harga lain.

## §12 Catatan dan perbedaan
- **Raw H1 sama dengan browser:** H1 ×0 di HTML mentah — sama (tidak ada H1 di homepage).
- **Raw H2 sama dengan browser:** H2 ×4 di HTML mentah ("Events coming soon!", "Cocktail Menu", "Reservations at Jul's and 11 Lumen Craft 31 can be made online.", "Contact Us") — sama dengan browser.
- **Raw video berbeda dari browser:** 0 tag `<video>` di HTML mentah vs 1 video di listing browser (origin story scroll-driven, berbasis urutan gambar/JS) — build mengikuti browser (panel berlabel). Menunggu verifikasi Moy.
- **Diskrepansi image-check:** 9–12 gambar dilaporkan "loading or decoding failed" (0 decoded) di sebagian besar tampilan, termasuk logo dan sembilan foto kecil, padahal terlihat di screenshot; di bagian paling bawah 12 decoded, 0 unavailable — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×0; H2 ×4; 0 tag `<video>`; 0 `<iframe>`; 18 `<img>`; CSS eksternal 2 file (1.916 karakter, hanya stub font) + inline `<style>` 24.315 karakter (styled-components — aturan sebenarnya); homepage 54.591 byte.
- **Redirect:** tidak ada redirect (hanya penambahan trailing slash di 5 sub-halaman).
- **Tab title:** homepage "11 Lumen Craft 31, London, at Jul's Restaurant"; 5 sub-halaman "404: This page could not be found."
- **§8A counts:** V=10, B=0, X=0. Filled: 19/20.
