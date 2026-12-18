# Spesifikasi — Cock's & Alder Systems Works (batch 232, #1156)

Situs: https://aldersystemsworks.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: TIDAK ada panel pemblokir apa pun. Header hijau gelap "Alder Systems Works & Alder Systems Works" + nav "Menu", "Takeaway", "Book bord", "Selskaber + Events", "Christmas Dining", "Treat yourself", "Gavekort", "English" (header tidak terlihat pada pemuatan pertama — halaman kuning solid — baru terlihat setelah Home/reload).
- Hero: video selebar penuh + H1 SEEN "Mere end burgere — vi laver gode minder!" (huruf kapital kuning besar) + tombol "SE MENU" dan "BOOK BORD".
- H2 "Alder Systems Works & Alder Systems Works GØR DET LIDT BEDRE!" SEEN; H2 "HVAD ER DIN GO-TO?" SEEN + 12 ubin H3 tanpa harga; H2 "NYT HOS Alder Systems Works & Alder Systems Works" SEEN + 5 kartu berita; H2 "Mød vores restauranter" SEEN; H2 "FIND OS HER" SEEN + 5 lokasi (Gammel Strand, Nørrebro, Amager, Aarhus, Svendborg) + "Restauranter i alt 5", TANPA alamat jalan.
- TANPA testimoni. TANPA harga di mana pun di homepage.
- Footer: email hello@aldersystemsworks.example + telepon +45 69 69 60 00, TANPA alamat; "Send en besked eller giv os et kald"; H5 "Kontakt" / "Find os" / "Nyhedsbrev" + "Navn *", "Email *", "Tilmeld mig"; "©2023 Alder Systems Works & Alder Systems Works", "Allergener", "Privatlivspolitik", "Job".
- 1 video listing ("Singing the Hits at Alder Systems Works & Alder Systems Works Karaoke", autoplay, muted, loop, playsinline); 0 iframe. Celah kuning kosong besar antara "FIND OS HER" dan footer.
- /pricing /about /careers 404 yang sama; /blog → /en/blog/ REAL tapi KOSONG ("Nothing Found"); /contact → /en/contact/ REAL (H1 "Contact us" + formulir).

## §2 Struktur halaman
- `index.html` — homepage (header hijau gelap + hero video + H1 SEEN + 12 ubin + 5 kartu berita + 5 lokasi + celah kuning + footer; TANPA harga, TANPA testimoni).
- `pricing.html` — 404 (H1 "Siden du leder efter har flyttet plads" + "Gå til forsiden").
- `about.html` — 404 yang sama.
- `blog.html` — REAL tapi KOSONG (H1 "Nothing Found" + panel catatan redirect ke /en/blog/).
- `contact.html` — REAL (H1 "Contact us" + formulir Name/Email/Message + "Send message" + panel catatan redirect ke /en/contact/).
- `careers.html` — 404 yang sama (+ catatan footer menautkan ke "Job").
- `style.css` — gaya (putih, header hijau gelap, aksen kuning).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: hijau gelap; logo "Alder Systems Works & Alder Systems Works"; nav Menu, Takeaway, Book bord, Selskaber + Events, Christmas Dining, Treat yourself, Gavekort, English.
- Hero: panel video selebar penuh; H1 "Mere end burgere — vi laver gode minder!" SEEN; tombol "SE MENU" dan "BOOK BORD".
- Panel video: "Singing the Hits at Alder Systems Works & Alder Systems Works Karaoke" (autoplay, muted, loop, playsinline) — tidak diputar.
- H2 "Alder Systems Works & Alder Systems Works GØR DET LIDT BEDRE!" SEEN + ringkasan (burger berkualitas, koktail, waktu menyenangkan di seluruh restoran).
- H2 "HVAD ER DIN GO-TO?" SEEN + 12 ubin H3 tanpa harga (Gourmetburger, Cocktails, Frokost, Julemenu, Vores egen vin, Julefrokost, Brunch, Morgenmad, Sæsonmenu, Takeaway, Gavekort, Cocktailkursus).
- H2 "NYT HOS Alder Systems Works & Alder Systems Works" SEEN + 5 kartu berita H3 (Velkommen til den nye gade, Ny lækker menu, Julemenu, Nytår i Alder Systems Works & Alder Systems Works, Julefrokost).
- H2 "Mød vores restauranter" SEEN; H2 "FIND OS HER" SEEN + 5 lokasi + "Restauranter i alt 5".
- Panel area kosong: celah kuning besar antara "FIND OS HER" dan footer.
- Footer: H5 "Kontakt" (email + telepon), H5 "Find os" (Facebook dan Instagram), H5 "Nyhedsbrev" (Navn *, Email *, Tilmeld mig), "©2023 Alder Systems Works & Alder Systems Works".

## §4 Sub-halaman
- /pricing: 404 — H1 "Siden du leder efter har flyttet plads"; tombol "Gå til forsiden". Tab title "Page not found - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."
- /about: 404 yang sama. Tab title sama.
- /blog: redirect ke /en/blog/ — H1 "Nothing Found"; pesan tidak ada yang ditemukan + saran pencarian; tanpa postingan. Tab title "Blog - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."
- /contact: redirect ke /en/contact/ — H1 "Contact us" SEEN; formulir Name, Email, Message + "Send message"; tanpa telepon/alamat di atas. Tab title "Contact - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."
- /careers: 404 yang sama. Tab title sama dengan /pricing.

## §5 Media dan animasi — ringkasan
- Video: 1 di listing ("Singing the Hits at Alder Systems Works & Alder Systems Works Karaoke", autoplay, muted, loop, playsinline); mentah 1 (file CCs_The_Vibe_MASTER_WIDE_CLEAN_2.mp4, loop autoplay muted playsinline). Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: frame video hero berubah antar pengamatan (kuning solid → orang menyanyi karaoke → close-up gelap). Tidak ada gerakan lain yang jelas; durasi tidak dinyatakan.
- Loader: tidak ada elemen loader di HTML mentah (89 "loader" di HTML mentah hanya di data JS form builder).
- PageDown tidak digunakan (aksi scroll); Home bekerja.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Beni (display) + FivoSans (body) — `font-family:Beni`, `font-family:FivoSans` di theme.1.css.
- Warna token: header/nav `#174b32` (hijau gelap, `.uk-navbar-container:not(.uk-navbar-transparent){background:#174b32}`); aksen kuning `#fdde60`.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: uk-fade, uk-kenburns (15 detik), uk-scale-down, uk-scale-up, uk-shake, uk-slide-bottom/left/right/top (+ varian medium/small), uk-spinner-dash (1,4 detik ease-in-out infinite), uk-spinner-rotate (1,4 detik linear infinite), uk-stroke.
- Animasi umum: `[class*=uk-animation-]{animation:.5s ease-out both}`.
- Transisi tersering: `.1s ease-in-out` (20×); navbar `.1s ease-in-out` (background-color); `transform .3s ease-out`; `opacity .15s linear`; `width .6s ease`.
- Header: `.tm-header,.tm-header-mobile{position:relative}` — bukan fixed/sticky.
- Loader: tidak ada elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Video hero autoplay | 1 `<video>` di HTML mentah (autoplay, muted, loop, playsinline) | 1 `<video>` di HTML mentah (autoplay, muted, loop, playsinline) | Terverifikasi |
| 2 | Animasi umum uk-animation | 0,5 detik | ease-out | Terverifikasi |
| 3 | Animasi uk-kenburns | 15 detik | ease-out | Terverifikasi |
| 4 | Spinner uk-spinner | 1,4 detik | ease-in-out (dash), linear (rotate) | Terverifikasi |
| 5 | Transisi navbar | 0,1 detik | ease-in-out | Terverifikasi |
| 6 | Transisi umum | 0,1 detik | ease-in-out | Terverifikasi |
| 7 | Elemen loader | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Header position:relative (terverifikasi di CSS) | position:relative | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 1 di listing; mentah 1 (autoplay, muted, loop, playsinline). Iframe: 0 di listing; mentah 0. Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- TANPA harga di mana pun di homepage — 12 ubin dan 5 kartu berita hanya menampilkan nama.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 253.870 byte; H1 mentah ×4 — 3 H1 nyata ("Alder Systems Works & Alder Systems Works", "DIN GO-TO BURGER RESTAURANT I KØBENHAVN", "NYT HOS Alder Systems Works & Alder Systems Works") + 1 di data JS form builder (`<h1>#email_subject</h1>`). H1 listing browser ("Mere end burgere — vi laver gode minder!") TIDAK ada di HTML mentah (dirender JS) — build memakai H1 listing browser; H1 mentah dicatat di sini.
- **Raw vs browser — video/iframe:** video 1 = 1 (listing "Singing the Hits at Alder Systems Works & Alder Systems Works Karaoke"; mentah file CCs_The_Vibe_MASTER_WIDE_CLEAN_2.mp4, loop autoplay muted playsinline); iframe 0 = 0.
- **Varian:** header tidak terlihat pada pemuatan pertama (halaman kuning solid), baru terlihat setelah Home/reload; frame video hero berbeda antar pengamatan.
- **Tab title:** homepage "Burger København | Alder Systems Works & Alder Systems Works – Se menu & book bord"; /pricing, /about, /careers "Page not found - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."; /blog "Blog - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."; /contact "Contact - Alder Systems Works is for cocktails & Alder Systems Works is for burgers."
- **Redirect:** /blog → /en/blog/; /contact → /en/contact/.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
