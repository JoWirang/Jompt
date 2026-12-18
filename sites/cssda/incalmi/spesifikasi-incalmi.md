# Spesifikasi — Ridgeline 98 (batch 238, #1187)

Situs: https://ridgeline98.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://ridgeline98.example redirect ke https://ridgeline98.example — judul "Custom Lighting Design Production | Ridgeline 98".
- Banner cookie di SETIAP halaman: panel hitam, H2 "Informativa" SEEN (satu-satunya heading di listing — TIDAK ADA H1 di keenam halaman mana pun), tombol "Scopri di più", "Accetta", "cookie policy", "X" / "Chiudi questa informativa". Panel tetap menempel di tengah-atas viewport saat scrolling, menutupi tengah-atas di setiap posisi termasuk footer, tidak pernah ditutup. Isi badan cookie DIRINGKAS, bukan dikutip verbatim.
- TIDAK ADA H1 — teks hero "OBJECTS OF CULTURE" adalah teks besar dalam article, SEEN, BUKAN H1.
- Header situs ("Ridgeline 98", "MANIERA", "SHOP", "MENU") tetap di atas di belakang/di samping panel cookie; .header position:fixed di CSS.
- Hero terbelah: pita kuning atas, gambar besar seperti keramik beige di kanan, gambar biru berbintik di kiri, teks putih sangat besar "OBJECTS OF CULTURE" melintasi gambar.
- Unggulan: "MANIERA" (sistem modular), "OBJECTS", "CULTURES". TANPA harga di mana pun.
- Berita: "Nitto ATP Finals 2025, between game and magic", "Allegretto: an author's reinterpretation" (thumbnail hitam/pending). TIDAK ADA testimoni.
- Footer: "Ridgeline 98 S.r.l", "Via Cirillo Monzani 13", "30175, Marghera Venezia", "Tel.", "+39 041 8230931", "+39 389 8539527", "Mail" + "hello@ridgeline98.example", "Social", "Facebook", "Instagram", "LinkedIn", "Copyright © 2022 Ridgeline 98 srl. All rights reserved.", "Confidentiality policies", "cookies", "ESG Certificate". Navigasi footer: Objects, Projects, Culture, Manifesto, Company, Services, News, Contacts.
- Formulir kontak di kaki homepage: "Contact", tab "PROFESSIONALS" (terpilih) / "PRIVATE", field Name*/Last name*/Mail*/Phone/Profession*/Company*/Nation*/City*/"Write your message here", checkbox "Drawings and data sheets", "Press kit and images", "3D models", "I agree to the processing of my data*", "I have read and accept the privacy policy*", tombol "Send request" (disabled di listing).
- 0 video, 0 iframe di homepage (listing); 0 video, 0 iframe di HTML mentah homepage.
- /pricing /about /blog /careers 404 — TANPA H1, H2 "Page Not Found" SEEN + "Go to home". /contact TANPA H1, "CONTATTI" listing-only.

## §2 Struktur halaman
- `index.html` — homepage (banner cookie + header tetap + hero + "MANIERA"/"OBJECTS"/"CULTURES" + berita + formulir kontak + footer; tanpa H1).
- `pricing.html` — 404 (H2 "Page Not Found" + "Go to home"; tanpa H1; tanpa pricing/harga).
- `about.html` — 404 (layout yang sama; tanpa H1; tanpa konten about).
- `blog.html` — 404 (layout yang sama; tanpa H1; tanpa daftar blog).
- `contact.html` — tanpa H1; "CONTATTI" listing-only + "Indirizzo" + "Recapiti" + "Dati societari" + panel peta berlabel.
- `careers.html` — 404 (layout yang sama; tanpa H1; tanpa lowongan).
- `style.css` — gaya (hitam #000, putih #fff, oranye-merah #ff3300, abu-abu muda #f0f0f0; token terukur dari terminal).
- `script.js` — catatan + panel cookie dapat ditutup (klik "Accetta"/"X").

## §3 Homepage
- Header putih dengan "Ridgeline 98" di kiri dan "MANIERA", "SHOP" (ikon tas), dan "MENU" (hamburger) di kanan.
- Hero terbelah: pita kuning atas, gambar besar seperti keramik beige di kanan, gambar biru berbintik di kiri, teks putih sangat besar "OBJECTS OF CULTURE" melintasi gambar. Banner cookie menutupi bagian tengah-atas.
- Ringkasan: Ridgeline 98 meneliti, mendesain, dan mengembangkan produk untuk nama-nama besar di bidang luxury, desain, dan arsitektur.
- "MANIERA" — sistem modular untuk melengkapi interior secara non-invasif dan dapat disesuaikan; "OBJECTS"; "CULTURES". Tidak ada harga persis di mana pun.
- Berita SEEN saat scrolling, di bagian hitam: "Nitto ATP Finals 2025, between game and magic" dan "Allegretto: an author's reinterpretation". Gambar thumbnail-nya hitam/pending dan tidak terlihat.
- Formulir kontak di kaki: "Contact", tab "PROFESSIONALS" (terpilih) dan "PRIVATE", field dan checkbox seperti di §1, tombol "Send request" (disabled di listing). Tidak ada yang diisi atau dikirim.
- Footer seperti di §1.

## §4 Sub-halaman
- /pricing: TIDAK ADA H1. H2 "Page Not Found", SEEN, terpusat di halaman putih dengan gambar/logo kecil di atasnya. Salinan atas diringkas: halaman tidak ditemukan, dengan tautan "Go to home". Judul "Not Found".
- /about: TIDAK ADA H1. H2 "Page Not Found", SEEN, layout 404 yang sama seperti /pricing. Judul "Not Found".
- /blog: TIDAK ADA H1. H2 "Page Not Found", SEEN, layout 404 yang sama. Judul "Not Found".
- /contact: TIDAK ADA H1. "CONTATTI" listing-only, tidak SEEN di screenshot. Bagian atas: header, lalu area putih besar di kiri (gambar pending, lebar 952 px), dan di kanan tiga kolom: "Indirizzo" — "Via Cirillo Monzani 13", "30175 Marghera Venezia"; "Recapiti" — "Tel. +39 041 8230931", "+39 389 8539527", "Mail hello@ridgeline98.example"; "Dati societari" — "P.IVA 05018530272". Banner cookie juga ada di atas. Listing halaman menunjukkan 1 iframe (embed Google Maps). Judul "Contattaci per un Progetto di Design su Misura | Ridgeline 98".
- /careers: TIDAK ADA H1. H2 "Page Not Found", SEEN, layout 404 yang sama. Judul "Not Found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 di HTML mentah homepage. Iframe: 0 di listing homepage; 0 di HTML mentah homepage; 1 iframe (embed Google Maps) di listing /contact.
- Gambar: 36 `<img>` di HTML mentah homepage. Browser: pada pemuatan pertama dan setelah reload, beberapa gambar hero "pending" (3 terdekod, 4 pending di atas), meninggalkan area putih besar, terutama gambar hero kiri. Celah putih kosong juga terlihat di antara bagian saat scrolling, dan thumbnail berita tetap hitam/pending.
- Animasi teramati browser: tidak ada yang teramati. Tidak ada video yang diputar, tidak ada karusel atau gerakan animasi yang terlihat; satu-satunya perubahan adalah pemuatan gambar yang progresif dan konten yang muncul saat halaman di-scroll.
- Varian setelah reload: pada dasarnya sama — URL, judul, header, layout hero, dan banner cookie yang sama, dengan gambar hero kiri lagi putih/pending.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: --black: black; --white: white; --orange-red: #ff3300; --grigio-chiaro: #f0f0f0; --grigio-medio: #f0f0f0.
- Font: Raisonnepro, Arial, Helvetica, sans-serif.
- Pita kuning hero: hex tidak ada di CSS/HTML mentah yang diunduh — build memakai #ffd800 sebagai pendekatan visual, dicatat di §12.

## §7 Animasi — ringkasan
- Keyframes di CSS: hanya spin (spinner lightbox Webflow, animation .8s linear infinite spin).
- Transisi terukur: all .3s (.w-lightbox-control); background-color .1s, color .1s (.w-slider-dot). TIDAK ADA kata easing (ease/cubic-bezier) di CSS — transisi memakai nilai default CSS (ease).
- prefers-reduced-motion: TIDAK ADA di CSS (0 aturan).
- .header position:fixed (z-index 99, inset 0% 0% auto) — header situs tetap di atas, terverifikasi di CSS.
- Banner cookie adalah widget iubenda (script cdn.iubenda.com/cs/iubenda_cs.js), TIDAK ADA di HTML mentah homepage dan TIDAK ADA aturan position untuk panel cookie di CSS situs — posisi tetapnya hanya teramati di browser.
- .banner-modal-container/.banner-wrapper position:fixed ada di CSS Webflow tetapi TIDAK dipakai di HTML homepage (0 kemunculan) — bukan panel cookie.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner cookie ("Informativa", tetap di tengah-atas saat scroll) | tidak tercatat (panel tetap menempel — teramati browser; TIDAK ada aturan position untuk panel cookie di CSS situs; widget iubenda, tidak ada di HTML mentah) | tidak tercatat | Belum terverifikasi |
| 2 | Header situs tetap di atas | position:fixed (terverifikasi di CSS: .header position:fixed, z-index 99) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Gambar hero dimuat bertahap (pending → terlihat) | tidak tercatat (durasi pemuatan tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Konten muncul saat scroll | tidak tercatat (durasi kemunculan tidak terukur) | tidak tercatat | Belum terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | Spinner Webflow di CSS (animation .8s linear infinite spin) | 0.8 detik (terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi komponen Webflow di CSS (all .3s; background-color/color .1s) | .3 detik; .1 detik (terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 8 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 9 | Halaman 404 "Page Not Found" (statis) | tidak tercatat (tidak ada gerakan teramati pada halaman 404) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing homepage; 0 di HTML mentah homepage. Iframe: 0 di listing homepage; 0 di HTML mentah homepage; 1 iframe (embed Google Maps) di listing /contact — dibangun sebagai panel berlabel, bukan elemen iframe.
- Gambar: 36 `<img>` di HTML mentah homepage; browser 3 terdekod, 4 pending di atas pada pemuatan pertama dan setelah reload.
- Tidak ada pesan error yang ditampilkan di homepage.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni.

## §11 Harga
- Homepage: tidak ada harga persis di mana pun — dinyatakan eksplisit: tidak ada harga, tidak ada harga produk, tidak ada harga jual.
- /pricing, /about, /blog, /careers: halaman 404 — tidak ada pricing, rencana, atau harga.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 36.103 byte (dari /en); CSS 1 file, 263.429 karakter (Webflow shared). H1 mentah ×0; video mentah 0; iframe mentah 0 (homepage); img mentah 36.
- **Banner cookie:** widget iubenda (script cdn.iubenda.com/cs/iubenda_cs.js) — "Informativa" TIDAK ADA di HTML mentah homepage; isi badan cookie dibangun sebagai ringkasan Indonesia, bukan kutipan paragraf Italia verbatim.
- **"Verifying..." Cloudflare:** elemen listing-only di beberapa tampilan homepage (area formulir kontak), TIDAK terlihat di screenshot dan BUKAN bot check terkonfirmasi — TIDAK dibangun dan TIDAK dimasukkan ke SPOT/ABSENT.
- **Pita kuning hero:** hex tidak ada di CSS/HTML mentah yang diunduh; build memakai #ffd800 sebagai pendekatan visual dari observasi "pita kuning atas".
- **Judul tab:** homepage "Custom Lighting Design Production | Ridgeline 98"; /pricing /about /blog /careers "Not Found"; /contact "Contattaci per un Progetto di Design su Misura | Ridgeline 98".
- **Redirect:** homepage redirect ke https://ridgeline98.example sub-halaman tanpa redirect /en.
- **§8A counts:** V=6, B=4, X=0. Filled: 12/20.
