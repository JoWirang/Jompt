# Prompt Final — Alder Systems 254 (Batch 195)

## Situs
- Nomor: #974
- Situs: Alder Systems 254 — aldersystems254.example → aldersystems254.example
- Sumber: SiteInspire
- Judul tab: "Designer Lamps | Modern & Timeless Lamps".
- Lingkungan observasi: Environment 1.
- Homepage TANPA H1. 1 video hero, 0 iframe di browser. Tanpa testimoni. Footer tanpa email/alamat/telepon.

## Struktur halaman
- index.html: homepage, tanpa H1.
- pricing.html / about.html / blog.html / contact.html / careers.html: semuanya 404 yang sama, en-gb (H1 "PAGE NOT FOUND", "Try to search or use one of our product categories to find what you were looking for", tombol "Back to homepage", breadcrumb "Return to homepage / Return to homepage" dua kali; banner 404: "Colourful friday - Get up to 40% on the Panthella Collection.").
- Jumlah H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Banner atas: "BLACK FRIDAY SALE". Hero: "BLACK FRIDAY SALE" / "UP TO 20% OFF SITEWIDE". 1 video hero (tombol "Pause video"; frame diam abu-hijau bertekstur pola bayangan daun) — dibangun sebagai panel berlabel.
- Tiga screenshot pertama putih kosong (0 gambar decoded); gambar mulai render dari sekitar dua layar ke bawah (Panthella Floor, 4 decoded) — BUKAN gagal permanen.
- H2 berurutan: Explore this season; A century in the making; The PH 2/1 Table Lamp; New colours for classic designs; Colourful, playful, iconic; The Panthella Collection; Designers who design our time; Iconic lighting for design classics (listing: "Iconic lighting for the design classics"); Alder Systems 254 through the years; @aldersystems254.
- H3 nama produk di carousel: PH 5, Panthella Floor, PH 2/1 Table, PH 5 Mini, PH Artichoke, Panthella Portable, PH 2/1 Portable, PH 5 (berulang), Panthella 160 Portable, Panthella Portable (berulang), Panthella 250 Table, Panthella Floor (berulang), Panthella 320, PH 2/1 Portable (berulang), PH 2/1 Table (berulang), VL 45 Radiohus.
- H5 "SIGN UP TO OUR NEWSLETTER"; H6 "Customer service", "About us", "For professionals".
- Harga $ persis: PH 5 "From $1,085.00", Panthella Floor "$1,275.00", PH 2/1 Table "$1,025.00", PH 5 Mini "$880.00", PH Artichoke "From $11,700.00", Panthella Portable "$350.00", PH 2/1 Portable "$555.00", Panthella 160 Portable "$335.00", Panthella 250 Table "$575.00", Panthella 320 "$795.00" (warna White, Pale Rose, Chrome, Opal White, Pale Blue), VL 45 Radiohus "$1,195.00", PH 2/1 Table Lamp "From $525.00".
- Desainer: Arne Jacobsen, Verner Panton, Poul Henningsen, Ole Jensen.
- Ringkasan copy (paragraf panjang diringkas): sistem tiga kap PH 2/1 tahun 1926; Panthella 1971 karya Verner Panton; timeline 1874 (pendirian), 1925, 1926, 1958, 1971, 1973, 1986.
- Bagian "Colourful, playful, iconic" masih menyisakan area putih/kosong yang besar setelah scroll.
- Footer: hanya link + pemilih "United States" + sosial + ikon pembayaran Visa, Mastercard, AMEX, ApplePay, Maestro, Paypal. Tanpa email/alamat/telepon.
- Cookie banner: judul "Responsible use of your data" (Cookiebot; teks panjang diringkas di build; tombol "Accept all", "Accept chosen", "Refuse unnecessary", "Close banner", "Show details"; toggle "Necessary" on disabled, "Preferences", "Statistics", "Marketing"). Banner muncul hanya setelah reload, menutupi sepertiga bawah, tidak memblokir scroll; tidak terlihat di tampilan atas /pricing.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 1 video hero di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Gambar awal putih kosong | tidak tercatat (screenshot pertama putih kosong lalu termuat, teramati) | tidak tercatat | Terverifikasi |
| 6 | Cookie banner | tidak tercatat (banner cookie fixed di bawah, scroll tidak dicegah, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi page-fade-in + fade-in (CSS) | page-fade-in 0,3 detik ease-in; fade-in 0,5 detik delay 0,2 detik (terukur di CSS) | ease-in (page-fade-in); cubic-bezier(.73,0,.42,1) (fade-in) (terukur di CSS) | Terverifikasi |
| 8 | Animasi image-animation + sk-bounce (CSS) | image-animation 0,5 detik linear; sk-bounce 2 detik ease-in-out infinite (terukur di CSS) | linear (image-animation); ease-in-out (sk-bounce) (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,5 detik (terukur di CSS, transition tersering) | cubic-bezier(.73,0,.42,1) (terukur di CSS, tersering) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 551.977 byte; 44 file CSS, 188.283 karakter.
- Jumlah mentah: 1 `<video>` (tag asli: muted loop playsInline), 30 `<img>`, 0 `<h1>`, 1 `<iframe>` (GTM noscript, bukan konten). Literal "USD": 8 kali, semuanya di konfigurasi JSON / string terjemahan (mis. "Retail price (USD)", currencyCode "USD"), bukan teks terlihat.
- Keyframes terukur: page-fade-in .3 detik ease-in; fade-in .5 detik cubic-bezier(.73,0,.42,1) delay .2 detik; fade-in-up .5 detik cubic-bezier(.73,0,.42,1); dropdown-fade-in .15 detik cubic-bezier(1,.5,.8,1); image-animation .5 detik linear forwards; highlight-color-animation .6 detik ease-out; payment-spin .6 detik linear infinite; sk-bounce 2 detik ease-in-out infinite; swiper-preloader-spin 1 detik linear infinite; styleguide-tab-fade .5 detik ease-in-out; highlight-dropdown 1 detik.
- Transition tersering: .5 detik (45 kali; lalu .4 detik 41 kali, .3 detik 37 kali, .2 detik 33 kali). Easing tersering: cubic-bezier(.73,0,.42,1) (55 kali). Kelas durasi Tailwind: 100/150/200/300/500/600.
- Font: Helvetica Neue LT W01_55 Roman / 65 Md, Reckless Neue Light.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 1 `<video>` di HTML mentah (muted loop) vs 1 video hero di browser; 30 `<img>` mentah vs 0 gambar decoded di tiga screenshot pertama lalu termuat; 0 `<h1>` di keduanya; 1 `<iframe>` mentah (GTM noscript, bukan konten) vs 0 iframe di browser.
- Literal "USD" muncul 8 kali di HTML mentah, semuanya di konfigurasi JSON / string terjemahan (mis. "Retail price (USD)", currencyCode "USD"), bukan teks terlihat — tidak dibangun di build.
- Harga $ ditulis apa adanya di build.
- Teks cookie banner yang panjang diringkas di build, bukan dikutip penuh.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
