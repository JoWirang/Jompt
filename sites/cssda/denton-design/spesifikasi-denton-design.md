# Spesifikasi — Baseline Studio North (batch 227, #1131)

Situs: https://baselinestudionorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero satu layar penuh latar peach/oranye pucat (#ecbf9e); logo "Baseline Studio North" merah gelap dua baris; H1 "NATE Baseline Studio North" (terbelah "NATE" di atas ayam + "Baseline Studio North" melintang); H2 "CREATIVE DIRECTOR"; foto ayam jago besar menghadap kanan (panel berlabel); tombol "SHARE THIS" / "SHARE"; tautan "WORK", "ABOUT", "CONTACT"; "EXPLORE" + tangan + "SCROLL"; "PORTFOLIO ©2026".
- Loader layar penuh (latar peach, telur besar di tengah) — hilang sendiri di homepage.
- Scroll MACET: 35 kali PageDown tidak mencapai bagian atau footer baru; hero adalah satu-satunya konten yang tercapai. Varian reload: hero sempat zoomed-in (ayam lebih besar, "DIRECTOR" terpotong) — build memakai hero standar, varian §12.
- /about REAL (top only): foto hitam-putih pria lengan bersilang + teks "ABOUT" putih raksasa — DILIHAT visual, BUKAN elemen heading (dibangun sebagai teks).
- /contact: redirect ke /contact/ tetapi tampilan TETAP di loader (telur merah bertopi putih) selama observasi — tidak ada konten kontak yang terlihat.
- /pricing, /blog, /careers: 404 Netlify (H1 "Page not found" + 2 kalimat). Tab title: homepage "Baseline Studio North"; 404 "Page not found"; /about + /contact KOSONG.
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- TIDAK ADA harga, produk, testimoni, atau detail kontak.

## §2 Struktur halaman
- `index.html` — homepage (loader telur + hero ayam + H1/H2 + tautan + tombol share).
- `about.html` — REAL top (foto hitam-putih + teks "ABOUT" + tombol menu + SCROLL/SHARE).
- `contact.html` — loader telur merah yang tidak pernah hilang (panel + catatan).
- `pricing.html`, `blog.html`, `careers.html` — 404 Netlify (H1 "Page not found").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Loader (panel berlabel, hilang sendiri): latar peach, telur besar beroutline putih di tengah.
- Header (fixed): logo "Baseline Studio North" (merah gelap, dua baris) kiri atas; tombol oval outline merah "SHARE THIS" kanan atas.
- Hero: foto ayam jago besar menghadap kanan (panel berlabel); H1 "NATE Baseline Studio North" — "NATE" di atas ayam, "Baseline Studio North" melintang di atasnya; H2 "CREATIVE DIRECTOR" di bawah ayam; "PORTFOLIO ©2026".
- Kiri tengah: garis vertikal tipis + "EXPLORE", di ujung bawah ikon tangan kecil + teks vertikal "SCROLL" di kiri bawah.
- Bawah tengah-kanan: tautan "WORK", "ABOUT", "CONTACT". Kanan bawah: tombol oval outline merah "SHARE".
- TIDAK ADA copy paragraf di homepage (listing maupun tampilan); TIDAK ADA produk, harga, testimoni, atau footer kontak.
- Gambar: 6 decoded, 0 pending, 0 unavailable (tangkapan transient setelah reload: 5 decoded).

## §4 Sub-halaman
- /pricing, /blog, /careers: 404 Netlify — H1 "Page not found" + "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site." + "If this is your site, and you weren’t expecting a 404 for this path, please visit Netlify’s “page not found” support guide for troubleshooting tips." Tab title "Page not found" di ketiga halaman.
- /about: REAL (top only) — foto hitam-putih besar pria lengan bersilang memenuhi layar; teks putih raksasa "ABOUT" terpotong sebagian di tepi bawah (DILIHAT visual, BUKAN heading — dibangun sebagai teks); kiri atas "Baseline Studio North"; kanan atas tombol hamburger/menu oval merah; "SCROLL" kiri bawah; tombol "SHARE" kanan bawah; listing berisi tautan "WORK", "ABOUT", "CONTACT", "SHARE", "SHARE THIS". Tidak ada copy paragraf di tampilan atas. Redirect: trailing slash ditambahkan (/about/). Tab title KOSONG.
- /contact: redirect ke /contact/ (trailing slash); tampilan TETAP di loader selama observasi termasuk setelah menunggu 10 detik — latar peach, telur merah besar bertopi putih di tengah, tanda merah kecil di kiri atas. TIDAK ADA heading, form, email, telepon, atau konten kontak lain yang terlihat. Listing hanya berisi tautan header/share dan "SCROLL". Tab title KOSONG.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 6 `<img>`.
- Animasi terukur (terminal): 3 @baselinestudionorth (loadEgg, finishLoading, fadein); loadEgg 3s ease-out forwards; finishLoading .3s ease-in-out forwards; fadein .5s linear forwards; transisi opacity .3s cubic-bezier(.645,.045,.355,1); transform .5s cubic-bezier(.645,.045,.355,1); background-color/color .3s cubic-bezier(.645,.045,.355,1); burger .35s cubic-bezier(.645,.045,.355,1); navegg .75s linear.
- Loader ADA di HTML mentah (.loader, .loader__egg, .loader__egg-fill).
- Gerakan teramati (browser): hanya loader awal (telur outline putih di latar peach), lalu hero muncul; di hero yang sudah settle TIDAK ADA gerakan kontinu yang teramati; durasi tidak diukur di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "bebas-neue" (Typekit; body bebas-neue, sans-serif).
- Warna: latar peach #ecbf9e; merah gelap #c21e4e; teks abu-abu #4d4e4c; putih #fff; cokelat muda #c69875.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: loadEgg, finishLoading, fadein (3).
- Deklarasi animation: loadEgg 3s ease-out forwards; finishLoading .3s ease-in-out forwards; fadein .5s linear forwards.
- Transisi: opacity .3s cubic-bezier(.645,.045,.355,1); transform .5s cubic-bezier(.645,.045,.355,1); background-color .3s cubic-bezier(.645,.045,.355,1), color .3s cubic-bezier(.645,.045,.355,1); burger top/transform .35s cubic-bezier(.645,.045,.355,1); navegg width/height .75s linear; navigation width/height .1s linear .75s.
- Loader: ADA (.loader position:fixed, background #ecbf9e; .loader__egg-fill animation loadEgg 3s ease-out forwards; .loader--complete .loader__egg-fill animation finishLoading .3s ease-in-out forwards).
- Header: .global-header position:fixed (terverifikasi di CSS); .navigation position:fixed; .share position:fixed.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi loadEgg loader (3s ease-out forwards) | 3 detik | ease-out | Terverifikasi |
| 2 | Animasi finishLoading (.3s ease-in-out forwards) | 0,3 detik | ease-in-out | Terverifikasi |
| 3 | Animasi fadein (.5s linear forwards) | 0,5 detik | linear | Terverifikasi |
| 4 | Transisi opacity .3s cubic-bezier(.645,.045,.355,1) | 0,3 detik | cubic-bezier(.645,.045,.355,1) | Terverifikasi |
| 5 | Transisi transform .5s cubic-bezier(.645,.045,.355,1) | 0,5 detik | cubic-bezier(.645,.045,.355,1) | Terverifikasi |
| 6 | Loader ADA di HTML mentah (.loader, .loader__egg-fill 3s ease-out) | 3 detik | ease-out | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 6 `<img>` di HTML mentah | 6 `<img>` di HTML mentah | 6 `<img>` di HTML mentah | Terverifikasi |
| 10 | Header .global-header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 6 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada bagian testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — portofolio, bukan toko; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Varian reload (zoomed-in hero):** setelah reload, tangkapan pertama menunjukkan hero zoomed-in — ayam jauh lebih besar, hanya "CREATIVE" terlihat di tepi bawah, "DIRECTOR" terpotong, tautan bawah + "EXPLORE" + tangan "SCROLL" tidak terlihat. Home tidak mengembalikan tampilan standar; 5 kali PageDown kemudian baru kembali. Build memakai hero standar; penyebab zoom (kemungkinan efek parallax terikat posisi scroll — CSS menyebut "parallax" 5×) tidak terukur durasinya; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 39.298 byte; H1 ×0; H2 ×0; H3 ×0 — semua heading dirender JS (Nuxt); "NATE" dan "CREATIVE DIRECTOR" TIDAK ADA di HTML mentah; 0 `<video>`; 0 `<iframe>`; 6 `<img>`; title mentah KOSONG (diisi JS — tab title browser "Baseline Studio North"); CSS: inline 30.625 karakter + typekit 1.235 karakter.
- **Tab title:** homepage "Baseline Studio North" (browser; mentah kosong); /pricing, /blog, /careers "Page not found"; /about + /contact KOSONG (tidak tercatat).
- **Redirect:** /about dan /contact redirect dengan trailing slash ditambahkan (/about/, /contact/).
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
