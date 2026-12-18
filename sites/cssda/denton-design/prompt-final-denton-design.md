# Prompt Final — Baseline Studio North (batch 227, #1131)

Situs: https://baselinestudionorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: hero satu layar penuh latar peach (#ecbf9e); logo "Baseline Studio North" merah gelap dua baris; H1 "NATE Baseline Studio North" (terbelah "NATE"/"Baseline Studio North"); H2 "CREATIVE DIRECTOR"; foto ayam jago besar (panel berlabel); tombol "SHARE THIS"/"SHARE"; tautan WORK/ABOUT/CONTACT; "EXPLORE" + "SCROLL"; "PORTFOLIO ©2026".
- Loader telur (hilang sendiri di homepage); scroll MACET — hero saja yang tercapai, footer tidak terlihat; varian reload zoomed-in (build hero standar, varian §12).
- /about REAL (foto hitam-putih + teks "ABOUT" sebagai teks, bukan heading); /contact loader tidak pernah hilang; /pricing, /blog, /careers 404 Netlify. Video 0, iframe 0. Tanpa harga/testimoni/kontak.

## Struktur halaman
- `index.html` — homepage (loader + hero + H1/H2 + tautan + tombol share).
- `about.html` — REAL top (foto + teks "ABOUT" + menu + SCROLL/SHARE).
- `contact.html` — loader telur merah (panel + catatan).
- `pricing.html`, `blog.html`, `careers.html` — 404 Netlify.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Loader (panel berlabel): latar peach, telur besar beroutline putih di tengah; hilang sendiri.
- Header (fixed): "Baseline Studio North" (merah gelap, dua baris) kiri atas; tombol oval outline merah "SHARE THIS" kanan atas.
- Hero: foto ayam jago besar menghadap kanan (panel berlabel); H1 "NATE Baseline Studio North" ("NATE" di atas ayam, "Baseline Studio North" melintang); H2 "CREATIVE DIRECTOR" di bawah ayam; "PORTFOLIO ©2026".
- Kiri tengah: garis vertikal tipis + "EXPLORE", ikon tangan kecil + teks vertikal "SCROLL" kiri bawah.
- Bawah tengah-kanan: tautan "WORK", "ABOUT", "CONTACT". Kanan bawah: tombol oval outline merah "SHARE".
- TIDAK ADA copy paragraf di homepage; TIDAK ADA produk, harga, testimoni, atau footer kontak.
- Gambar: 6 decoded, 0 pending, 0 unavailable (transient setelah reload: 5 decoded).

## Sub-halaman
- /pricing, /blog, /careers: 404 Netlify — H1 "Page not found" + 2 kalimat copy. Tab title "Page not found".
- /about: REAL (top only) — foto hitam-putih pria lengan bersilang memenuhi layar; teks putih raksasa "ABOUT" terpotong di tepi bawah (DILIHAT visual, BUKAN heading — dibangun sebagai teks); "Baseline Studio North" kiri atas; tombol hamburger/menu oval merah kanan atas; "SCROLL" kiri bawah; tombol "SHARE" kanan bawah; tautan WORK/ABOUT/CONTACT/SHARE/SHARE THIS. Tab title KOSONG.
- /contact: redirect ke /contact/; tampilan TETAP di loader (latar peach, telur merah bertopi putih, tanda merah kecil kiri atas) selama observasi termasuk setelah 10 detik — TIDAK ADA heading, form, email, telepon, atau konten kontak. Tab title KOSONG.

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar mentah: 6 `<img>`.
- Animasi terukur (terminal): loadEgg 3s ease-out forwards; finishLoading .3s ease-in-out forwards; fadein .5s linear forwards; transisi opacity .3s cubic-bezier(.645,.045,.355,1); transform .5s cubic-bezier(.645,.045,.355,1); background-color/color .3s cubic-bezier(.645,.045,.355,1); burger .35s; navegg .75s linear; loader ADA; header .global-header position:fixed.

## Warna dan tipografi (terukur dari terminal)
- Font: "bebas-neue" (Typekit).
- Warna: latar peach #ecbf9e; merah gelap #c21e4e; teks abu-abu #4d4e4c; putih #fff; cokelat muda #c69875.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://baselinestudionorth.example — dicek terminal 29 Nov 2026, homepage 39.298 byte, CSS: inline 30.625 karakter + typekit 1.235 karakter.
- Font: "bebas-neue" (Typekit).
- Warna token: latar peach #ecbf9e; merah gelap #c21e4e; teks abu-abu #4d4e4c; putih #fff; cokelat muda #c69875.
- Durasi & easing: loadEgg 3s ease-out forwards; finishLoading .3s ease-in-out forwards; fadein .5s linear forwards; transisi opacity .3s cubic-bezier(.645,.045,.355,1), transform .5s cubic-bezier(.645,.045,.355,1), background-color/color .3s cubic-bezier(.645,.045,.355,1), burger .35s cubic-bezier(.645,.045,.355,1), navegg width/height .75s linear; easing tersering cubic-bezier(.645,.045,.355,1) (32×).
- Layout & mobile: .global-header position:fixed; .navigation position:fixed; .loader position:fixed; `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).
- Raw: H1 ×0; H2 ×0; H3 ×0 (semua heading dirender JS — Nuxt); 0 `<video>`; 0 `<iframe>`; 6 `<img>`; title mentah kosong (diisi JS).
- Yang BELUM TERAMATI: durasi zoom hero saat reload (varian zoomed-in; kemungkinan efek parallax terikat posisi scroll — CSS menyebut "parallax" 5× — durasi tidak terukur).

## Catatan dan perbedaan
- **Varian reload (zoomed-in hero):** setelah reload hero sempat zoomed-in (ayam lebih besar, "DIRECTOR" terpotong, tautan bawah tidak terlihat); Home tidak mengembalikan tampilan standar; 5 kali PageDown kemudian baru kembali — build memakai hero standar; menunggu Moy.
- **Tab title:** homepage "Baseline Studio North" (browser; mentah kosong); /pricing, /blog, /careers "Page not found"; /about + /contact KOSONG.
- **Redirect:** /about dan /contact redirect dengan trailing slash ditambahkan.
