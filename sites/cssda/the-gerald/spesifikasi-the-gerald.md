# Spesifikasi — Halcyon Co 22 (batch 234, #1168)

Situs: https://halcyonco22.example (host apex https://halcyonco22.example TIMEOUT — observasi memakai www). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage yang ditugaskan https://halcyonco22.example gagal dua kali dengan halaman error browser "This site can't be reached", "halcyonco22.example took too long to respond", "ERR_TIMED_OUT"; upaya reload lebih lanjut juga gagal. Varian www https://halcyonco22.example dimuat — semua observasi dilakukan di sana.
- Homepage www, pemuatan pertama: TANPA banner cookie, sign-in wall, bot check, modal. Widget chat kecil ("Hi, how can I help?" + kontrol "Close") di kanan bawah; tidak memblokir konten utama; TIDAK ditutup.
- Setelah scroll ke footer muncul dialog modal di tengah, meredupkan halaman: heading "Unlock Exclusive Benefits When You Book Direct", tombol "MAKE A BOOKING", kontrol "Close dialog". Modal menutupi tengah hero dan sebagian mengaburkan H1. TIDAK ditutup; masih ada setelah Home ditekan. Setelah reload yang diinstruksikan modal tidak ada pada saat penangkapan; avatar chat muncul lagi kemudian.
- Header putih: logo/nama "Halcyon Co 22 Apartment Hotel" dalam kotak, telepon "(00) 0000 0100", tombol teal "BOOK NOW", menu "HOME", "STAY", "EAT & DRINK", "FUNCTIONS", "OFFERS", "EXPLORE", "GALLERY", "ABOUT US", "WHAT'S ON".
- Hero: gambar selebar penuh (pantai/foreshore dari udara), rating 4,5 bintang (empat penuh, satu setengah), bar pemesanan teal "Arrival", "Departure", "2 guests", "BOOK NOW".
- H1 SEEN "Halcyon Co 22 APARTMENT HOTEL" (putih di atas gambar hero, sebagian tertutup modal saat modal ada).
- TANPA harga di mana pun di homepage (pencarian "$" tanpa kecocokan). TANPA testimoni (pencarian "testimonial" tanpa kecocokan; footer hanya berisi tautan "Customer Reviews"). TANPA email (pencarian "@" tanpa kecocokan).
- Kamar: hanya "Classic King Studio" yang terlihat tanpa mengklik karusel ("1 Bed, 2 Guests", kontrol "VIEW ROOM"); tidak ada nama kamar lain yang terlihat.
- Footer: alamat "25 Harbour Ave, Corran Bay, WA, 6530, Australia"; telepon "(00) 0000 0100"; "2026All rights reserved"; "Powered by" "Canvasly"; tautan "Facepage" dan "Picturegram".
- Video: 0 setelah reload; iframe: 0 setelah reload (sebelum reload, setelah scrolling, listing mencakup 1 iframe chat/messenger berjudul "Halcyon Co 22 Apartment Hotel" + elemen "Canvasly"). Hero adalah gambar diam/karusel, bukan video.
- Kelima sub-halaman mengembalikan halaman 404 yang identik (H1 "SORRY, PAGE NOT FOUND").

## §2 Struktur halaman
- `index.html` — homepage (header + hero H1 SEEN + rating 4,5 + bar pemesanan + welcome + Rooms + About Us + Gallery + Book now + footer; TANPA harga/email/testimoni; modal benefits + widget chat).
- `pricing.html` — 404 (H1 "SORRY, PAGE NOT FOUND" + area putih kosong besar + header/footer).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, teal #0f766e untuk BOOK NOW/bar pemesanan; font Clean Sans + Book Serif — terukur dari terminal).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: putih; logo "Halcyon Co 22 Apartment Hotel" dalam kotak; telepon "(00) 0000 0100"; tombol teal "BOOK NOW"; menu HOME, STAY, EAT & DRINK, FUNCTIONS, OFFERS, EXPLORE, GALLERY, ABOUT US, WHAT'S ON. Navbar position:relative di CSS (bukan fixed/sticky).
- Hero: gambar selebar penuh (pantai/foreshore dari udara); H1 "Halcyon Co 22 APARTMENT HOTEL" SEEN (putih di atas gambar hero); rating 4,5 bintang; bar pemesanan teal "Arrival", "Departure", "2 guests", "BOOK NOW"; kontrol karusel "Previous slide" / "Next slide" (tidak digunakan).
- H2 "Welcome to Halcyon Co 22 Apartment Hotel" SEEN; H3 (heading paragraf sambutan panjang, dimulai "Bringing together attention to detail…" — teks lengkap tidak tertangkap verbatim) + ringkasan (perpaduan perhatian terhadap detail dan layanan pelanggan yang patut dicontoh sejak tiba di lobi; satu-satunya akomodasi mewah di Corran Bay).
- H3 "Rooms" SEEN; H4 "Classic King Studio" SEEN ("1 Bed, 2 Guests", "VIEW ROOM").
- H3 "About Us" SEEN + ringkasan (salinan ringkasan tentang hotel dan Corran Bay).
- H3 "Gallery" SEEN + thumbnail foto.
- H2 "Book now" SEEN; H3 "Plan your stay" SEEN + area pencarian "Find your Corran Bay".
- Footer H4 "Halcyon Co 22 Apartment Hotel"; H4 "Corran Bay Accommodation"; H4 "About Halcyon Co 22"; H4 "Social Media".
- Modal H2 "Unlock Exclusive Benefits When You Book Direct" (muncul setelah scroll ke footer, TIDAK ditutup).
- Widget chat "Hi, how can I help?" + "Close" (kanan bawah, TIDAK ditutup).
- Footer: "25 Harbour Ave, Corran Bay, WA, 6530, Australia"; "2026All rights reserved"; "Powered by" "Canvasly"; "Facepage" dan "Picturegram". TANPA email.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelimanya mengembalikan halaman 404 yang identik, dengan header dan footer situs dan bagian tengah putih kosong besar. H1 masing-masing "SORRY, PAGE NOT FOUND" SEEN. Tidak ada salinan atas, fakta kunci, harga, formulir, atau konten lain; badan antara H1 dan footer kosong. Footer mengulangi alamat "25 Harbour Ave, Corran Bay, WA, 6530, Australia" dan heading footer di atas. Menu situs memakai label berbeda ("ABOUT US", "WHAT'S ON", "News", dll.), jadi /pricing, /about, /blog, /contact, /careers tidak berkorespondensi dengan halaman live di situs ini. Tab title kelimanya "Sorry, Page Not Found | Halcyon Co 22 Apartment Hotel". Sub-halaman dibuka di host www karena host apex timeout; versi apex dari sub-path tidak dicoba terpisah.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing setelah reload; mentah 0. Iframe: 0 di listing setelah reload; mentah 0 (1 iframe chat/messenger di listing sebelum reload adalah iframe yang disuntikkan JS, bukan di HTML mentah).
- Animasi teramati browser: tidak ada video bergerak atau animasi yang jelas dalam tampilan diam. Hero memiliki kontrol karusel "Previous slide" / "Next slide" (tidak digunakan). Avatar/chat widget dan modal "Unlock Exclusive Benefits" muncul setelah jeda / setelah scroll ke footer, bukan saat pemuatan pertama (durasi kemunculan tidak terukur).
- Loader: "loader" muncul 1× di HTML mentah hanya sebagai URL script Hotel Widget Co (loader.js) — bukan elemen loader.
- Homepage dimuat penuh tanpa gambar kosong; halaman 404 memiliki area putih kosong besar antara H1 dan footer.
- Varian setelah reload: bagian atas identik — H1, hero, rating bintang, bar pemesanan, heading sambutan yang sama — tetapi modal tidak ada pada saat penangkapan dan widget chat belum muncul lagi di tampilan pertama itu.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'Clean Sans' (body) + Book Serif (serif, heading) + "Neo Grotesk", Grotesk, System Sans, sans-serif.
- Warna token: CSS tema didominasi `#fff` (167×), `#333` (52×), `#ddd`, `#777`, `#337ab7` (nilai default CSS framework di file tema, bukan token situs yang terukur); teal tombol/bar pemesanan teramati browser (build memakai #0f766e).
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: `fa-spin` (1 detik steps(8) / 2 detik linear), `progress-bar-stripes` (2 detik linear infinite).
- Modal: `.modal.fade .modal-dialog{transition:transform .3s ease-out}` (translate 0,-25% → 0); `.modal-backdrop{position:fixed;...;opacity:.5}`; `.modal{position:fixed;...}`.
- Karusel: transisi `.6s ease-in-out left` (slick).
- Transisi umum: `opacity .15s linear`, `opacity .2s`, `all .2s ease-in-out`, `border .2s ease-in-out`, `width .6s ease`; easing tersering ease-in-out (22×).
- Navbar: `.navbar{position:relative;...}` — bukan fixed/sticky.
- Loader: tidak ada elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Modal fade (.modal.fade .modal-dialog) | 0,3 detik | ease-out | Terverifikasi |
| 2 | Karusel hero (slick, .6s ease-in-out left) | 0,6 detik | ease-in-out | Terverifikasi |
| 3 | Spinner fa-spin | 1 detik steps(8) / 2 detik linear | steps(8) / linear | Terverifikasi |
| 4 | Progress-bar-stripes | 2 detik | linear | Terverifikasi |
| 5 | Transisi umum | 0,15 detik / 0,2 detik / 0,6 detik | ease-in-out (tersering, 22×) | Terverifikasi |
| 6 | Modal backdrop position:fixed (terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Navbar position:relative (terverifikasi di CSS) | position:relative | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; mentah 0. Iframe: 0 di listing setelah reload (1 sebelum reload — chat/messenger, disuntikkan JS); mentah 0. Gambar mentah: 21 `<img>`.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage (pencarian "testimonial" tanpa kecocokan); footer hanya berisi tautan "Customer Reviews" tanpa nama atau teks ulasan.

## §11 Harga
- Tidak ada harga di mana pun di homepage (pencarian "$" tanpa kecocokan); tidak ada harga di kelima sub-halaman 404.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 51.618 byte; H1 mentah ×1 — "Halcyon Co 22 Apartment Hotel", sama dengan H1 listing browser. CSS 2 file, total 287.623 karakter (theme1colorPalette3 275.340 byte; mapkit.css 14.198 byte).
- **Raw vs browser — video/iframe:** video 0 = 0; iframe mentah 0 vs listing 1 sebelum reload — iframe chat/messenger disuntikkan oleh JS setelah pemuatan, bukan di HTML mentah, jadi tidak dibangun sebagai iframe konten.
- **Host apex timeout:** https://halcyonco22.example tidak pernah dimuat (ERR_TIMED_OUT, 3 upaya); observasi memakai https://halcyonco22.example Apakah host apex down atau hanya tidak terjangkau dari browser ini tidak dapat ditentukan.
- **Tab title:** homepage "Halcyon Co 22 Apartment Hotel | Halcyon Co 22 Apartment Hotel"; kelima sub-halaman "Sorry, Page Not Found | Halcyon Co 22 Apartment Hotel".
- **H3 sambutan:** teks lengkap heading tidak tertangkap verbatim — hanya awalannya yang tercatat; dibangun dengan awalan + panel catatan.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
