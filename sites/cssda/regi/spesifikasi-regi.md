# Spesifikasi — Northbound Lab Laboratories (batch 252, #1259)

Situs: https://northboundlab.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (TIDAK ADA FILE CSS — homepage 15.090 byte, shell aplikasi React nyata, NOL href .css).

## §1 Ringkasan
- Homepage: https://northboundlab.example (tanpa redirect). Judul tab: "Northbound Lab Laboratories". Kelima sub-path yang diminta (/pricing, /about, /blog, /contact, /careers) SEMUANYA di-redirect → beranda (tidak ada 404). Rute situs sendiri: /we-are-regi (halaman about nyata), /our-expertise, /start-a-project, /contact-us.
- Panel pemblokir: TIDAK ada sign-in wall, age gate, bot check, atau modal yang menghalangi scrolling. Banner cookie fixed di tengah bawah di SETIAP halaman ("We use cookies to improve your experience. We will not save any personal info about you." + "Accept" dengan panah; TANPA decline/close; TIDAK diklik; menutupi akhir baris copyright).
- Header tetap terlihat saat scrolling /we-are-regi (tidak dapat diuji di beranda — tidak bisa di-scroll).
- H1 beranda: "We are Northbound Lab" DAN "Our Expertise" (dua H1); H5 "Scroll". H1 /we-are-regi: "We are Northbound Lab".
- Heading dalam urutan halaman, semuanya SEEN kecuali yang ditandai listing-only: beranda H1 "We are Northbound Lab", H1 "Our Expertise", H5 "Scroll"; menu overlay H2 "Wanna collaborate on your project?", H2 "It takes two to make a successful business", H3 "Italy" / "U.S.A" / "India"; /we-are-regi H1 "We are Northbound Lab", H2 "We speak the language of cosmetics", H2 "Blue stands for our solid scientific and technical know how" + H2 "Pink stands for our creativity and our attitude" (keduanya hanya terlihat sebagian, huruf-huruf berjarak animasi, kata-kata berikutnya terpotong), H2 listing-only "The future of cosmetics: a journey of innovation, passion, and a commitment to a more beautiful and sustainable world." + H3 "Innovation" / "Formulation" / "Production" / "Packaging".
- Hero beranda: dua tautan besar di atas gradien pink/biru dengan partikel sparkle animasi; strip bawah mengulang "Coming soon" (marquee, tidak di-timing).
- Produk/layanan: TIDAK ADA harga, TIDAK ADA produk, TIDAK ADA testimoni.
- Detail kontak footer (menu overlay + kaki /we-are-regi): Italy "Northbound Lab S.R.L." — "Via Enrico Mattei, 6-10-14 26010 Bagnolo Cremasco (CR) Italy" — tel "+39 0373 31861" — hello@northboundlab.example; U.S.A "Northbound Lab U.S. INC." — "8 Fairfield Crescent West Caldwell N.J. 07006" — hello@northboundlab.example (tanpa tel); India "Northbound Lab India Cosmetics PVT. LTD." — "8th floor, Tower 1, Vatika Business Park, Sector 49, Sohna road, Gurgaon, 122018" — hello@northboundlab.example (tanpa tel); copyright seperti yang ditampilkan (ujung tertutup banner): "© Northbound Lab 2020 / ALL RIGHTS RESERVED / CORPORATE CAPITAL EURO 110.000,00 / P.IVA: IT 01139980195 / ISCR" — sisa setelah "ISCR" TIDAK terlihat; tautan "PRIVACY", "WHISTLEBLOWING", Linkedin, Instagram.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe, 0 gambar HTML yang ter-decode di beranda.
- Gerakan/animasi: loader gradien pink/biru + logo "R" putih saat load pertama DAN setiap navigasi/redirect; hilang setelah tunggu 3–5 detik (durasi pasti tidak tercatat). /we-are-regi: reveal kata demi kata / fade saat scroll (durasi tidak di-timing). Marquee "Coming soon" (durasi tidak di-timing). Partikel sparkle animasi di hero (durasi tidak di-timing).
- Kegagalan pemuatan / area kosong: TIDAK ADA area kosong/gagal.
- Variasi: tidak ada varian setelah Home/reload.
- TIDAK ADA harga di mana pun.

## §2 Struktur halaman
- `index.html` — beranda splash "coming soon" satu viewport (loader + hero gradien + H1 "We are Northbound Lab" + H1 "Our Expertise" + H5 "Scroll" + strip "Coming soon" + menu overlay + banner cookie).
- `about.html` — /we-are-regi (H1 "We are Northbound Lab" + H2 "We speak the language of cosmetics" + H2 "Blue stands…" / "Pink stands…" + H2 listing-only + H3 Innovation/Formulation/Production/Packaging + footer blok + banner cookie).
- `pricing.html`, `blog.html`, `contact.html`, `careers.html` — di-redirect ke beranda di situs asli; dibangun sebagai konten beranda + panel catatan redirect.
- `style.css` — gaya (gradien pink/biru, banner cookie fixed).
- `script.js` — catatan (menu overlay dapat dibuka/tutup; banner cookie dapat ditutup).

## §3 Homepage
- Atas seperti SEEN: header (logo "Northbound Lab LABORATORIES", tautan "We Are Northbound Lab", "Start a Project", tombol "Open Menu"); loader gradien pink/biru + logo "R" putih (hilang setelah 3–5 detik).
- Hero: dua tautan besar ("We are Northbound Lab", "Our Expertise") di atas gradien pink/biru dengan partikel sparkle; H1 "We are Northbound Lab"; H1 "Our Expertise"; H5 "Scroll"; strip bawah mengulang "Coming soon".
- Menu overlay: H2 "Wanna collaborate on your project?", H2 "It takes two to make a successful business", H3 "Italy" / "U.S.A" / "India" + blok footer.
- Banner cookie fixed di tengah bawah di setiap halaman.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA di-redirect → beranda. Dibangun sebagai konten beranda + panel catatan redirect.
- /we-are-regi (halaman about nyata, rute situs sendiri): H1 "We are Northbound Lab"; H2 "We speak the language of cosmetics"; H2 "Blue stands for our solid scientific and technical know how" + H2 "Pink stands for our creativity and our attitude" (fragmen yang tercatat saja); H2 listing-only "The future of cosmetics: a journey of innovation, passion, and a commitment to a more beautiful and sustainable world." + H3 "Innovation" / "Formulation" / "Production" / "Packaging"; blok footer + banner cookie.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing dan di HTML mentah. Iframe: 0 di listing dan di HTML mentah. Gambar: 0 `<img>` di HTML mentah.
- Gerakan: loader 3–5 detik; marquee "Coming soon"; partikel sparkle; reveal kata demi kata / fade di /we-are-regi — semua durasi tidak di-timing.
- Loading: tidak ada area kosong/gagal.

## §6 Warna dan tipografi (terukur dari terminal)
- TIDAK ADA FILE CSS (CSS tinggal di dalam bundle JS; semua tag `<link>` adalah preload skrip). Inline `<style>` hanya 2.059 karakter fallback tanpa-JS (gaya panel loader, TANPA durasi animasi): font 'PP Woodland Regular'; background loader #f5f7f8; gradien radial pink rgba(255,3,139,.5), biru rgba(69,113,234,.5), cyan rgba(79,202,247,.8); #app-loading position:fixed, z-index:10.
- HTML mentah: 1 `<h1>` ("Sorry This Browser is not Supported" — fallback tanpa-JS, BUKAN H1 yang teramati), 0 `<video>`, 0 `<iframe>`, 0 `<img>`, USD ×0.

## §7 Animasi — ringkasan
- Tidak ada file CSS — tidak ada nilai animasi terukur dari terminal. Dari browser: loader hilang setelah tunggu 3–5 detik; marquee "Coming soon"; partikel sparkle; reveal kata demi kata / fade — semua durasi tidak di-timing.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader gradien pink/biru + logo "R" (hilang setelah tunggu 3–5 detik, teramati di browser; #app-loading position:fixed di inline style) | 3–5 detik (teramati — durasi pasti tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 2 | Marquee "Coming soon" (strip bawah berulang, durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Partikel sparkle animasi di hero (durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Scroll-triggered reveal /we-are-regi (kata demi kata / fade, durasi tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Header (terlihat saat scroll /we-are-regi; tidak teruji di beranda — tidak bisa di-scroll) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | 0 `<video>` di HTML mentah (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | Banner cookie fixed bottom-centre (terverifikasi di browser; tidak ada aturan CSS — tidak ada file CSS) | tidak tercatat (tidak ada aturan position di CSS) | tidak tercatat | Belum terverifikasi |
| 9 | Menu overlay (terbuka via tombol menu; durasi transisi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion (tidak ada file CSS; tidak ada aturan terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |

§8A counts: V=1, B=9, X=0. Filled: 3/20.

## §9 Media
- Video: 0 di listing dan di HTML mentah. Iframe: 0 di listing dan di HTML mentah. Gambar: 0 `<img>` di HTML mentah.
- Loader dibangun sebagai panel berlabel (bukan loader yang menghilang); marquee "Coming soon" dibangun sebagai teks statis berulang.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di mana pun (beranda splash "coming soon"; semua sub-path di-redirect ke beranda).
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Kelima sub-path (/pricing, /about, /blog, /contact, /careers) di-redirect ke beranda — dibangun sebagai konten beranda + panel catatan redirect.
- /we-are-regi adalah halaman about yang nyata (rute situs sendiri) — dibangun sebagai about.html dengan judul tab "We Are Northbound Lab | Northbound Lab Laboratories".
- H2 "Blue stands…" dan "Pink stands…" hanya terlihat sebagian — dibangun dari fragmen yang tercatat saja.
- Baris copyright berakhir di "ISCR" — sisanya TIDAK terlihat karena tertutup banner cookie.
- H1 mentah "Sorry This Browser is not Supported" adalah fallback tanpa-JS — BUKAN H1 yang teramati; build mengikuti H1 yang teramati di browser.
- Judul tab: beranda "Northbound Lab Laboratories"; /we-are-regi "We Are Northbound Lab | Northbound Lab Laboratories" — dibangun di <title> masing-masing halaman.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundlab.example — dicek terminal 30 Nov 2026. Homepage 15.090 byte, shell aplikasi React nyata, tetapi NOL href .css (CSS tinggal di dalam bundle JS; semua tag `<link>` adalah preload skrip). Inline `<style>` hanya 2.059 karakter fallback tanpa-JS (gaya panel loader, TANPA durasi animasi). → BELUM TERAMATI untuk file CSS; §8A memakai nilai inline-style + observasi browser saja.
- HTML mentah: 1 `<h1>` ("Sorry This Browser is not Supported" — fallback tanpa-JS), 0 `<video>`, 0 `<iframe>`, 0 `<img>`, USD ×0.
- Inline style terukur: font 'PP Woodland Regular'; background loader #f5f7f8; gradien radial pink rgba(255,3,139,.5), biru rgba(69,113,234,.5), cyan rgba(79,202,247,.8); #app-loading position:fixed, z-index:10.
- Yang BELUM TERAMATI: semua nilai CSS (tidak ada file CSS); durasi/easing transisi; keyframes; prefers-reduced-motion; durasi pasti loader (3–5 detik teramati, tidak di-stopwatch); durasi marquee "Coming soon"; durasi partikel sparkle; durasi reveal kata demi kata.
