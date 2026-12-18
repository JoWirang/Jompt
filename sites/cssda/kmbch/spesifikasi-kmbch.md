# Spesifikasi — Vespera House (batch 251, #1253)

Situs: https://vesperahouse.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — homepage 82.419 byte; 1 file CSS 104.779 byte).

## §1 Ringkasan
- Homepage: https://vesperahouse.example (tanpa redirect). Judul tab: "Vespera House – Sparkling revive of your health". /pricing, /about, /blog, /contact, /careers: "Not Found".
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA di titik mana pun.
- Yang tetap menempel saat scrolling: SATU-SATUNYA elemen fixed adalah badge "Made in Webflow" di kanan bawah, terlihat di setiap screenshot termasuk footer dan halaman 404. Nav atas TIDAK fixed ("Tastes", "Vespera House Set", "Benefits" di kiri, logo "Vespera House" di kanan).
- Home bekerja: satu tekanan Home mengembalikan halaman ke atas dengan hero yang sama; tidak ada varian setelah Home atau reload.
- H1: TIGA H1 di beranda — "Vespera House" (SEEN), "Strawberry" (SEEN), "Ginger" (SEEN).
- Heading dalam urutan halaman, semuanya SEEN: H1 "Vespera House"; H2 "SPARKLING"; H2 "REVIVE OF"; H2 "YOUR"; H2 "HEALTH"; H3 "Chokeberry"; H1 "Strawberry"; H1 "Ginger"; H2 "LIVE HAPPY DRINK HEALTHY"; H2 "SAY NO MORE"; H2 "NO MARKETING JARGON"; H2 "WHY NOT TRY RIGHT NOW?". "Vespera House Set" adalah teks biasa, BUKAN heading.
- Produk/layanan: kombucha bersoda, TANPA harga di mana pun. Rasa: "Chokeberry" ("unpasteurized", "330 ml", "fermented carbonatedtea" [sic], "non-alcoholic"), "Strawberry" ("strawberry puree", "330 ml"), "Ginger" ("ginger juice", "330 ml"). Deskripsi "Vespera House Set": "Hang out with friends or colleagues with a company set we've designed for such special occasions." + pembawa enam botol. Label botol: "watermelon", "lime", "ginger", "strawberry", "chokeberry" — "watermelon" dan "lime" hanya muncul sebagai gambar label botol, BUKAN sebagai heading/teks body. Label botol hero: "lime", "ginger", "chokeberry"; teks label oranye botol hero yang berbaring tidak terbaca jelas.
- NAMA testimoni: tidak ada.
- Detail kontak footer: TANPA alamat pos/tel/email. Footer: logo "Vespera House", tautan "Tastes", "Vespera House Set", "Benefits", tautan "Try Now", "Made by" + tautan "Outcrowd".
- Jumlah video dan iframe dari listing halaman: 1 video terdaftar ("Unable to play media." [disabled]); 0 iframe. Video tidak diputar.
- Gerakan/animasi: hanya gerakan terkait scroll — botol tengah berputar/miring/melurus saat scroll (Chokeberry ungu → Strawberry pink/merah → Ginger kuning), heading/deskripsi rasa memudar masuk/keluar, huruf "Vespera House" raksasa berulang bergerak horizontal, botol meluncur masuk/keluar. Teks hero lebih pudar saat pertama dimuat, pekat setelah Home/reload.
- Kegagalan pemuatan / area kosong: pita putih/pucat polos besar di antara seksi selama transisi scroll (jarak animasi scroll, bukan kegagalan terbukti).

## §2 Struktur halaman
- `index.html` — beranda (nav TIDAK fixed + H1 "Vespera House" + H2 terpecah + 3 rasa + H2 "LIVE HAPPY DRINK HEALTHY" + "Vespera House Set" + panel video tidak dapat diputar + badge "Made in Webflow"; 1 video listing, 0 iframe).
- `pricing.html` — 404 Webflow (TANPA H1; H2 "Page Not Found" + "The page you are looking for doesn't exist or has been moved" + "Back to Home").
- `about.html` — 404 Webflow, identik.
- `blog.html` — 404 Webflow, identik.
- `contact.html` — 404 Webflow, identik.
- `careers.html` — 404 Webflow, identik.
- `style.css` — gaya (font Archivo condensed/expanded; warna rasa ungu/pink-merah/kuning).
- `script.js` — catatan (seksi pinned berbasis scroll ditampilkan berurutan).

## §3 Homepage
- Atas seperti SEEN: nav atas "Tastes", "Vespera House Set", "Benefits" kiri, logo "Vespera House" kanan; hero H1 "Vespera House" dengan H2 terpecah "SPARKLING" / "REVIVE OF" / "YOUR" / "HEALTH"; botol hero dengan label "lime", "ginger", "chokeberry".
- H1: "Vespera House", "Strawberry", "Ginger" — ketiganya SEEN.
- Sub-copy: deskripsi rasa — Strawberry: "Aromatic sweet and sour strawberry taste will plunge you into the ocean of carelessness."; Ginger: "The spicy and savory ginger kombucha is all about it."; Chokeberry: tanpa deskripsi kalimat yang terverifikasi (hanya atribut "unpasteurized", "330 ml", "fermented carbonatedtea", "non-alcoholic").
- Produk: 3 rasa + "Vespera House Set" — tanpa harga.
- Footer: tanpa pos/tel/email; "Made by" + "Outcrowd".
- Varian: teks hero lebih pudar saat pertama dimuat, pekat setelah Home/reload.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUANYA 404 Webflow identik (TANPA H1; H2 "Page Not Found" SEEN + "The page you are looking for doesn't exist or has been moved" + tautan "Back to Home"). Badge "Made in Webflow" tetap fixed kanan bawah.

## §5 Media dan animasi — ringkasan
- Video: 1 di listing ("Unable to play media." [disabled]); 1 `<video>` di HTML mentah (autoplay muted playsinline, preload auto; sumber Dropbox mp4). Iframe: 0 di listing; 0 `<iframe>` di HTML mentah. Gambar: tidak tercatat di listing; 45 `<img>` di HTML mentah.
- Gerakan: hanya terkait scroll (botol berputar/miring, huruf raksasa bergerak horizontal, fade rasa masuk/keluar).
- Loading: pita putih/pucat besar di antara seksi selama transisi scroll — jarak animasi scroll, bukan kegagalan terbukti.

## §6 Warna dan tipografi (terukur dari terminal)
- CSS: 1 file, 104.779 byte / 104.768 karakter (Vespera House.webflow.20b20614f.css). Inline `<style>`: 3 blok di homepage.
- Font: "Archivo condensed" dan "Archivo expanded" (fallback: Arial, Helvetica Neue, sans-serif).
- Warna dominan dari CSS: #fafafa, #c8c8c8, #a1a1ad, #3898ec, #5d6c7b, #0082f3, #f9e2ff, #ffdede. Warna rasa di build (ungu Chokeberry #5b2a86, pink-merah Strawberry #d93a4e, kuning Ginger #e8b90a) adalah perkiraan dari observasi visual.
- Breakpoint media query: max-width 479px, 767px, 991px; min-width 1280px, 1440px, 1920px.

## §7 Animasi — ringkasan
- Keyframes di CSS: 1 — "spin" (hanya untuk spinner lightbox Webflow: animation .8s linear infinite spin).
- Transisi di CSS: "transition: all .3s", "transition: all .555s", "transition: background-color .1s, color .1s", "transition: background-color .4s", "transition: color .3s", "transition: color .4s", "transition: transform .3s", "transition: none". Tidak ada kata kunci easing eksplisit di CSS (nilai default CSS: ease).
- Aturan position:fixed/sticky: TIDAK ADA di CSS (badge "Made in Webflow" disuntik Webflow JS — fixed di browser tanpa aturan di CSS).
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- Gerakan browser: scroll-linked (botol berputar/miring, huruf raksasa horizontal, fade rasa).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Nav atas TIDAK fixed (teramati, tanpa aturan position di CSS) | tidak berlaku (nav tidak fixed, terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Badge "Made in Webflow" fixed kanan bawah (teramati; aturan position tidak ada di CSS) | tidak tercatat (fixed di browser, tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Botol tengah berputar/miring saat scroll (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | Huruf "Vespera House" raksasa bergerak horizontal (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 5 | Heading/deskripsi rasa memudar masuk/keluar (fade terikat scroll) | tidak berlaku (fade terikat posisi scroll, terverifikasi di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 6 | Teks hero lebih pudar lalu pekat (first load) | tidak tercatat (fade masuk, durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 7 | Transisi umum all .3s (terverifikasi di CSS) | 0,3 detik (transition: all .3s) | ease (nilai default CSS) | Terverifikasi |
| 8 | Transisi all .555s (terverifikasi di CSS) | 0,555 detik (transition: all .555s) | ease (nilai default CSS) | Terverifikasi |
| 9 | 1 `<video>` di HTML mentah (autoplay muted playsinline) | tidak berlaku (video autoplay muted playsinline, mekanisme terverifikasi di HTML mentah) | tidak berlaku (tidak ada easing video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | tidak berlaku (TIDAK ADA di CSS — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 1 di listing ("Unable to play media." [disabled]); 1 `<video>` di HTML mentah (autoplay muted playsinline, preload auto; sumber Dropbox mp4 356A6414_2.mp4). Iframe: 0 di listing; 0 `<iframe>` di HTML mentah. Gambar: 45 `<img>` di HTML mentah.
- Video dibangun sebagai panel berlabel "tidak dapat diputar", TANPA elemen `<video>`.

## §10 Testimoni
- Tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di mana pun.
- Literal "USD" ×0 di HTML mentah; simbol "$" ×11 di HTML mentah (bukan harga — lihat §12).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×6 tag `<h1>` (duplikat akibat animasi scroll: "Vespera House" ×1, "Strawberry" ×3 termasuk pasangan terpecah "Straw"/"berry", "Ginger" ×2); listing ×3 ("Vespera House", "Strawberry", "Ginger") — build mengikuti listing (3 H1).
- Raw vs browser — H2: mentah ×12 tag `<h2>` (duplikat "LIVE HAPPY DRINK HEALTHY" ×2 dan "SAY NO MORE" ×2, plus "Fill out the form" dan "Thank you!" dari seksi form yang tidak ada di listing); listing ×8 teks H2 — build mengikuti listing.
- Raw vs browser — video: mentah 1 `<video>` (autoplay muted playsinline, sumber Dropbox); listing "Unable to play media." [disabled] — build sebagai panel video tidak dapat diputar berlabel.
- Raw vs browser — gambar: 45 `<img>` di HTML mentah; tidak tercatat di listing — build tanpa `<img>`.
- Simbol "$" ×11 di HTML mentah — bukan harga produk; tidak dibangun sebagai harga (tidak ada harga di situs ini).
- Judul tab: beranda "Vespera House – Sparkling revive of your health"; kelima sub-halaman "Not Found" — dibangun di <title> masing-masing halaman.
- "watermelon" dan "lime" hanya muncul sebagai gambar label botol, BUKAN heading/teks body — dibangun sebagai teks label biasa, bukan heading.
