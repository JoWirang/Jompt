# Spesifikasi Replika 1:1 — Kestrel Works Collective — https://kestrelworkscollective.example

Gabungan No. 753 (DPS batch 111, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik.

## 1. Identitas

- Nama situs: Kestrel Works Collective
- URL: https://kestrelworkscollective.example
- Jenis: marketplace transparan untuk seniman menjual karya dan brand bercerita lewat seni (beta).
- Bahasa: EN.
- Observasi PENUH.

## 2. Struktur

- Header hitam di atas dengan navigasi putih.
- Hero hitam dengan teks putih dan foto besar: tangan meraih jeruk di atas lantai abu-abu di bawah sinar matahari.
- Section putih dengan potret oranye besar di kiri dan teks gelap di kanan.
- Mission statement putih dengan teks gelap besar di tengah.
- Area galeri abu-abu gelap besar yang tetap kosong di screenshot.
- Footer putih dengan teks gelap.
- Strip cookie hitam tetap di bawah sepanjang halaman (tidak dibangun; teksnya di §12).
- Urutan halaman: header — hero — potret oranye — mission statement — area galeri — footer.

## 3. Warna

- Header hitam teks putih; hero hitam teks putih dengan foto tangan dan jeruk; section potret putih dengan potret oranye besar; mission statement putih teks gelap; area galeri abu-abu gelap kosong; footer putih teks gelap; strip cookie hitam di bawah.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero putih besar; teks misi gelap besar di tengah; teks footer gelap.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: navigasi kiri ("Explore" — "Pricing" — "For brands" — "For artists"), wordmark "Kestrel Works Collective" + "beta" di tengah, tombol kanan ("Join as Artist" — "Sign Up" — "Login").
- Hero: judul besar di kiri/atas, foto tangan meraih jeruk di kanan/bawah, atribusi "BY ZIQIAN LIU" dan "BY KIMMO METSÄRANTA".
- Potret: gambar oranye besar di kiri, teks gelap di kanan.
- Mission statement: satu blok teks besar di tengah.
- Galeri: area abu-abu gelap besar tanpa teks yang terlihat.
- Footer: form signup email di atas, kolom tautan "GET INVOLVED" dan "FOLLOW US" di bawah.

## 6. Komponen

- Header: "Explore" — "Pricing" — "For brands" — "For artists" — "Kestrel Works Collective" — "beta" — "Join as Artist" — "Sign Up" — "Login".
- Hero: "Empowering artists." — "Powering brands." — "0% commission during Beta" — "BY ZIQIAN LIU" — "BY KIMMO METSÄRANTA".
- Potret dan misi: "We're building a transparent marketplace that helps artists sell their best work and brands tell their story." — "At Kestrel Works Collective, we believe in the value of creation – and authentic art's role in value creation. That's why we're on a mission to connect talented artists with selective brands."
- Galeri: tidak ada teks yang terlihat di screenshot mana pun pada area ini; area tampak abu-abu gelap kosong, dengan gambar dilaporkan pending / tidak ter-decode saat screenshot diambil, sehingga tidak ada judul galeri yang dikutip.
- Footer: "Sign up for updates from Team Kestrel Works Collective" — "Your email" — "Send" — "GET INVOLVED" — "Blog" — "Join as artist" — "Sign up to buy" — "FOLLOW US" — "Facebook" — "Instagram" — "Twitter".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (lihat §6 untuk daftar lengkap per komponen; di sini diringkas):

- Header: "Explore" / "Pricing" / "For brands" / "For artists" / "Kestrel Works Collective" / "beta" / "Join as Artist" / "Sign Up" / "Login"
- Hero: "Empowering artists." / "Powering brands." / "0% commission during Beta" / "BY ZIQIAN LIU" / "BY KIMMO METSÄRANTA"
- Misi: "We're building a transparent marketplace that helps artists sell their best work and brands tell their story." / "At Kestrel Works Collective, we believe in the value of creation – and authentic art's role in value creation. That's why we're on a mission to connect talented artists with selective brands."
- Footer: "Sign up for updates from Team Kestrel Works Collective" / "Your email" / "Send" / "GET INVOLVED" / "Blog" / "Join as artist" / "Sign up to buy" / "FOLLOW US" / "Facebook" / "Instagram" / "Twitter"

## 8. Animasi

- Judul hero terungkap bertahap huruf demi huruf dan bergantian antara dua baris; tertangkap di tengah reveal sebagai "Pow" dalam satu screenshot, lalu sebagai "Powering brands." penuh, dan dalam screenshot lain sebagai "Empowering artists." penuh.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load / rotasi carousel hero | Judul hero | Huruf judul muncul bertahap, dan judul bergantian antara dua baris; tertangkap di tengah reveal sebagai "Pow", lalu penuh "Powering brands." dan penuh "Empowering artists." | Terverifikasi | 6,5 detik/siklus (nominal; ketik 75 ms/karakter, hapus 50 ms/karakter, jeda 1000 ms) | Nilai terukur dari inspeksi terminal (Typed.js): ketik 75 ms/karakter, mulai 500 ms, hapus 50 ms/karakter, jeda 1000 ms, loop, tanpa kursor |
| 2 | Page load | Gambar hero | Gambar hero tampak gelap / belum termuat pada load pertama, lalu termuat sebagai foto tangan dan jeruk | BELUM | tidak tercatat | Loading |
| 3 | Scroll | Header navigasi dan strip cookie | Keduanya tetap di tempat saat halaman di-scroll | BELUM | tidak tercatat | Sticky / fixed elements |
| 4 | Hover | Tautan "Explore" dan "Pricing" | Garis bawah tipis putih muncul di bawah kata | BELUM | tidak tercatat | Hover reveal tanpa gerak yang teramati |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Pricing — https://kestrelworkscollective.example — sebagai view terpisah di file yang sama. Teks yang terlihat: "PRICING AND LICENSING" — "Kestrel Works Collective was founded on a simple idea: artists do their best work when they set their own prices. With two types of licenses, brands can choose between exclusive or flexible usage — whichever their campaign" [terpotong] — "FLEXIBILITY AT YOUR FINGERTIPS" — "Market Freeze" — "Large" — "Original resolution @ 300 dpi" — "For previously unlicensed images available exclusively on Kestrel Works Collective, you can request an exclusive buyout for the duration of your" [terpotong].

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Area galeri kosong abu-abu gelap: gambar tidak ter-decode saat screenshot diambil, sehingga tidak ada judul atau teks galeri yang dikutip; di build area ini berupa placeholder berlabel, bukan gambar.
- Strip cookie hitam di bawah TIDAK dibangun; teksnya hanya dicatat di §12.
- KONTRADIKSI: tidak ada kontradiksi internal yang tercatat untuk situs ini.
- Stand-in: tidak ada stand-in yang berlaku untuk situs ini. Stand-in §11 sebelumnya untuk r1 ("siklus reveal 8 detik") sudah DIGANTI oleh nilai terukur dari inspeksi terminal (6,5 detik/siklus nominal; ketik 75 ms/karakter, hapus 50 ms/karakter, jeda 1000 ms) — nilai itu kini tertulis di §8A r1, dan tidak ada stand-in yang tersisa.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie hitam di bawah — teks yang terlihat di screenshot: "Notice" — "This website or its third-party tools use cookies, which are necessary to its functioning and required to achieve the purposes illustrated in the cookie policy. If you want to know more or withdraw your consent to all or some of the cookies, please refer to the cookie policy." — "By closing this banner, scrolling this page, clicking a link or continuing to browse otherwise, you agree to the use of cookies." — TIDAK dibangun (banner cookie tidak pernah di build); teksnya hanya dicatat di sini. Tidak ada strip cookie yang terlihat di screenshot halaman Pricing.
- Isi galeri (judul, nama karya, nama seniman) — tidak ada yang terlihat karena gambar tidak ter-decode; tidak dibangun, hanya placeholder berlabel.
- Tautan header lain ("Explore", "For brands", "For artists", "Join as Artist", "Sign Up", "Login") dan tautan footer ("Blog", "Join as artist", "Sign up to buy", "Facebook", "Instagram", "Twitter") — tidak dibuka sebagai halaman; di build berupa nav data-dead.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 4.561 B (Angular shell; konten di-render JS). CSS didapat: `styles.b20c0e4ce07e2f203727.css` 234.131 B (200) — Bootstrap 4 + Angular Material + InstantSearch. JS: `main.d98bfa2ac1d6414f1e52.js` 2.938.039 B (200) — berisi SEMUA style komponen Angular (termasuk hero + navbar) dan logika Typed.js + GSAP.

- Hero headline — Typed.js (ngx-typed-js) pada `h1.typing.hero-copy`: binding template terkompilasi `t(e,7,0,e.component.taglines,75,500,50,1e3,!0,!1)` = `strings: ["Empowering artists.","Powering brands."]`, **`typeSpeed: 75`, `startDelay: 500`, `backSpeed: 50`, `backDelay: 1000` (1e3), `loop: true`, `showCursor: false`**. Default library (tidak diikat): `smartBackspace: true`, `backDelay: 700`, `fadeOut: false` — nilai default TIDAK berlaku untuk yang diikat (75/500/50/1000/true/false di atas). `humanizer(t) = Math.round(Math.random()*t/2)+t` (terverifikasi di main.js) → jeda per karakter acak: ketik 75–112,5 ms, hapus 50–75 ms. Prefix bersama kedua string = 0 karakter ('E' vs 'P'), jadi hapus penuh tiap pergantian meski smartBackspace true. Siklus penuh: ketik "Empowering artists." 19×75=1425 ms + jeda 1000 ms + hapus 19×50=950 ms + ketik "Powering brands." 17×75=1275 ms + jeda 1000 ms + hapus 17×50=850 ms = **6500 ms nominal minimum**; ekspektasi dengan jitter ≈ 7625 ms; maksimum ≈ 9750 ms. `startDelay: 500` hanya di awal.
- Hero copy style: `.hero-copy { color:#fff; font-family:GreycliffCF-Bold,sans-serif; margin-bottom:15px; margin-top:140px; font-size:52px; line-height:61px; letter-spacing:2.25px }`; ≥576px `font-size:80px; line-height:90px`. `ngx-typed-js div { height:90px }` (≥768px: `height:68px`). `.hero-section { width:100%; height:100vh; … }`.
- Hero image (r2): `.hero-section-background { background-image:url(/assets/images/homepage/hero_ziqian_liu.png); background-size:cover; background-position:center; position:absolute; z-index:1; perspective:1000px }` + 4 layer `.background__copy` (dibangun JS). GSAP tilt saat mousemove: `TweenMax.to(layer, 1, { ease: easeOut, x, y, rotationX, rotationY, scale })` (durasi 1 detik); `zoom: TweenMax.staggerTo(layers, 1.5, { ease: Expo.easeOut, scale:1.1 }, .04)`; `reset: TweenMax.staggerTo(layers, 1.5, { ease: Expo.easeOut, scale:1 }, .07)`; layer `opacity: 0.3` inline. TIDAK ADA fade-in saat loading.
- Header + cookie (r3): `.main-navbar { position:fixed; top:0; left:0; width:100%; height:75px; z-index:1000; transition:all .3s ease-in-out }`; `.main-navbar.hide-navbar { top:-75px; transition:all .3s ease-in-out }` (header sembunyi saat scroll ke bawah, muncul kembali — .3s). Cookie strip = iubenda pihak ketiga (script `//cdn.iubenda.com/cookie_solution/safemode/iubenda_cs.js`); TIDAK ADA CSS/transisi cookie di styles.css maupun main.js (hanya 1 kemunculan kata "iubenda" di main.js = fetch privacy policy).
- Hover underline (r4): link nav class `nav-link link-hover-animated`: `.link-hover-animated:before { content:''; position:absolute; bottom:0; border-bottom:1px solid transparent; width:0; transition:width .1s ease-out 0s; left:0 }`; `.link-hover-animated:hover:before { border-bottom:1px solid #fff; transition:width .2s ease-in .2s; width:100% }`; `.nav-link { …; transition:color .2s; … }`. Catatan: hover memakai delay .2s (tertulis persis `transition:width .2s ease-in .2s`).
- Lainnya: `.hero-cta-link:before { …; transition:width .4s cubic-bezier(.4,.6,.2,1); width:70px }`, hover `width:50px`. `.btn { transition: color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out }` (Bootstrap).
- Font: GreycliffCF-Regular / -Bold / -DemiBold / -Light / -Medium. Warna: `#091018`, `#1a5ce6`, `#d31a39`, `#fff`. Breakpoint (Bootstrap): 576px, 768px, 992px, 1200px. Radius: .25rem, .3rem, .5rem, 10rem, 50%. H1 (Bootstrap): 2.5rem — tapi hero-copy 52px/80px (lihat atas).
- CATATAN PEMETAAN §8A:
  - r1 headline hero reveal bertahap + pergantian 2 baris — TERVERIFIKASI → FILL DITERAPKAN. §8A r1 kini: "6,5 detik/siklus (nominal; ketik 75 ms/karakter, hapus 50 ms/karakter, jeda 1000 ms)" — menggantikan stand-in §11 lama "siklus reveal 8 detik". Sumber: `main.d98bfa2ac1d6414f1e52.js` (binding template `t(e,7,0,e.component.taglines,75,500,50,1e3,!0,!1)` + defaults Typed.js + `humanizer(t)=Math.round(Math.random()*t/2)+t`).
  - r2 gambar hero loading — BELUM → terminal-only. Nilai terukur: background-image + 4 layer; tilt GSAP 1 detik (mousemove, bukan loading); zoom/reset staggerTo 1.5s (stagger .04/.07). Tidak ada fade loading. Bukan fill (baris BELUM).
  - r3 header+cookie sticky — BELUM → terminal-only. Nilai terukur: header `position:fixed`, tinggi 75px, `transition:all .3s ease-in-out`, sembunyi `top:-75px`. Cookie iubenda: tidak ada nilai lokal. Bukan fill (baris BELUM).
  - r4 hover underline — BELUM → terminal-only. Nilai terukur: `.link-hover-animated:before` width 0→100%, `transition:width .1s ease-out 0s` (awal) / `transition:width .2s ease-in .2s` (hover); `transition:color .2s` pada `.nav-link`. Bukan fill (baris BELUM).
