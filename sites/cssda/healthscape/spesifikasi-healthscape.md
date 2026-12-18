# Spesifikasi — Haven Physio (batch 242, #1206)

Situs: https://havenphysio.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://havenphysio.example → https://havenphysio.example — judul "Payer & Health Plan Consulting | Haven Physio Advisors".
- Banner privacy — SEEN fixed di bawah setiap halaman, tidak pernah ditutup. Teks: judul "We value your privacy"; isi "This website or its third-party tools process personal data. You may customize settings to opt out."; tombol "MANAGE SETTINGS", "CONTINUE". Banner menutupi strip paling bawah footer.
- Header — SEEN tetap di atas: logo "Haven Physio Advisors" + "A MERIDIAN COMPANY", navigasi "INSIGHTS", "EXPERTISE", "WHO WE SERVE", "ABOUT", tombol "CONTACT US", ikon pencarian.
- Hero: carousel 4 slide; H1 per slide (4 H1 di listing dan di HTML mentah): slide 1 "Every payer strives for better." SEEN, slide 2 "Integrating pharmacy to advance total cost of care solutions" SEEN, slide 3 "Medicare Advantage enrollment depicts industry at a crossroads" listing-only, slide 4 "Future-proof your health plan" listing-only. Hero putih kosong pada pemuatan pertama dan segera setelah reload.
- TIDAK ADA harga di mana pun; TIDAK ADA testimoni; TIDAK ADA alamat/telepon/email di footer.
- Footer: "© 2026 Haven Physio. All Rights Reserved.", "Privacy Policy", "Terms of Use", "Stay Updated", "SUBSCRIBE"; "MERIDIAN", "HOLLOWAY", "BRANDT" listing-only (tertutup banner); pernyataan SOC 2 dan HITRUST listing-only.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe; 1 video, 1 iframe di HTML mentah.
- /pricing, /about, /blog, /contact, /careers: semuanya redirect ke beranda.

## §2 Struktur halaman
- `index.html` — homepage (header fixed + carousel hero 4 slide + panel video berlabel + "Meaningful insights" + "We know payers inside and out" (3 kartu) + "Privileged to serve" + "Join our team…" + "Contact us" + "About us" + footer + banner privacy).
- `pricing.html` — redirect ke beranda (H1 "Every payer strives for better." + panel catatan).
- `about.html` — redirect ke beranda (H1 "Every payer strives for better." + panel catatan).
- `blog.html` — redirect ke beranda (H1 "Every payer strives for better." + panel catatan).
- `contact.html` — redirect ke beranda (H1 "Every payer strives for better." + panel catatan).
- `careers.html` — redirect ke beranda (H1 "Every payer strives for better." + panel catatan).
- `style.css` — gaya (biru gelap merek #00294c, teal #43b1c3; a grotesque sans + a contemporary serif; token terukur dari terminal).
- `script.js` — catatan + banner privacy sengaja tidak ditutup + karusel manual (tanpa timer karangan).

## §3 Homepage
- Atas: header biru gelap; logo "Haven Physio Advisors" + "A MERIDIAN COMPANY"; navigasi "INSIGHTS", "EXPERTISE", "WHO WE SERVE", "ABOUT", tombol "CONTACT US", ikon pencarian. Di bawah header carousel hero besar.
- H1 ×4 (satu per slide): "Every payer strives for better." SEEN (slide 1, foto orang-orang dalam rapat, tautan "ABOUT US"); "Integrating pharmacy to advance total cost of care solutions" SEEN (slide 2, foto apoteker, tautan "MEET OUR LEADERS"); "Medicare Advantage enrollment depicts industry at a crossroads" listing-only (slide 3); "Future-proof your health plan" listing-only (slide 4).
- Ringkasan: slide 1 tentang bermitra dengan klien di seluruh ekosistem payer; slide 2 tentang Haven Physio dan PlanBridge yang bergabung dalam farmasi terintegrasi, PBM, dan manajemen obat medis; slide 3 mengenai laporan enrolmen kompetitif Medicare Advantage 2026; slide 4 mengenai tiga area fokus untuk bertransformasi pada 2030. Tiga kartu di bawahnya merangkum keahlian spesialis tanpa kurva belajar dan nilai sejak hari pertama; pengalaman dari ratusan klien di ekosistem payer; dan wawasan terdepan di pasar.
- Heading: H2 "Meaningful insights" SEEN; H2 "We know payers inside and out" SEEN; H3 "Actionable expertise" SEEN; H3 "Focused experience" SEEN; H3 "Meaningful insights" SEEN; H2 "Privileged to serve" SEEN (heading saja, area bawah kosong biru pucat); H2 "Join our team of payer specialists and help drive meaningful change." SEEN, eyebrow "GROW YOUR EXPERTISE IN A PURPOSE-DRIVEN ORGANIZATION", tautan "JOIN OUR TEAM"; H2 "Contact us" SEEN di bawah "GET IN TOUCH"; H2 "About us" SEEN di bawah "Haven Physio ADVISORS".
- Layanan/fitur: "Actionable expertise", "Focused experience", "Meaningful insights".
- Footer: string persis seperti §1; logo/tautan "Meridian" di atas footer SEEN.

## §4 Sub-halaman
- /pricing: redirect ke https://havenphysio.example (dicoba ulang, hasil sama). Tidak ada pricing, paket, atau harga.
- /about: redirect ke https://havenphysio.example (dicoba ulang, hasil sama). Tidak ada konten About yang berbeda.
- /blog: redirect ke https://havenphysio.example (dicoba ulang, hasil sama). Tidak ada posting blog.
- /contact: redirect ke https://havenphysio.example (dicoba ulang, hasil sama). Tidak ada formulir kontak, alamat, telepon, atau email.
- /careers: redirect ke https://havenphysio.example (dicoba ulang, hasil sama). Tidak ada lowongan.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (hero_home.mp4, autoplay, loop, muted, playsinline, video latar hero slide 1). Iframe: 0 di listing; 1 di HTML mentah (src kosong, title "Video player"). Gambar: 24 `<img>` di HTML mentah.
- Animasi teramati browser: carousel hero berganti slide saat scrolling (slide 1→2); kontrol "Pause" di listing; konten hero dan bagian muncul setelah jeda (area putih kosong / biru gelap kosong di satu screenshot menampilkan heading, teks, atau foto di screenshot berikutnya tanpa klik). Tidak ada durasi yang diukur dari browser.
- Kegagalan: hero seluruhnya putih kosong pada pemuatan pertama, segera setelah reload, dan pada beberapa tangkapan redirect sub-halaman; area artikel "Meaningful insights" putih kosong; tiga kartu di bawah "We know payers inside and out" memiliki area gambar putih kosong (3 gambar pending); area "Privileged to serve" kosong biru pucat tanpa logo klien; gambar karier besar (1904 × 770) pending, menyisakan area putih kosong.
- Varian setelah reload: URL dan judul tidak berubah; header dan banner privacy identik; hero lagi putih kosong pada saat tangkapan, tanpa H1 yang SEEN di screenshot itu (H1 listing-only pada saat itu). Pada navigasi berikutnya H1 slide 1 dan fotonya memang muncul.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: biru gelap merek #00294c; teal #43b1c3; biru tua #112542; ungu #3f2ac9; biru pucat #f1f7fe; titik carousel rgba(235,238,242,.5).
- Font: a grotesque sans (sans; "Segoe UI,sans-serif") + a contemporary serif (serif; "Times New Roman,Times,serif") + icomoon (ikon).

## §7 Animasi — ringkasan
- Keyframes di CSS (8): ellipsis, fadeIn, fadeInUp, fadeInUpOut, kenb, scrollingFooter, slideInRight, sliderTextFadeInUp.
- Durasi terukur: marquee footer scrollingFooter 96s linear infinite; ellipsis .75s steps(4) infinite; teks H1 hero sliderTextFadeInUp 1s cubic-bezier(.25,.46,.45,.94) (delay 0; sub-teks delay .5s; tombol delay .75s); slide hero opacity 1s ease-in-out; transisi umum .25s ease-in-out (tersering), .2s, .3s, .5s, .75s, 1s.
- Easing: ease-in-out tersering di CSS (152×), ease 131×, ease-out 5×, cubic-bezier(.25,.01,1,.38) 4×, cubic-bezier(.25,.46,.45,.94) 2×, cubic-bezier(.22,.61,.57,1.19) 1×.
- prefers-reduced-motion: ADA (1 penyebutan di CSS).
- Header: `.site-header{position:fixed;top:0;width:100%;z-index:100}` di CSS + `--desktop-header-height: 70px` di HTML mentah.
- Banner privacy: teks banner TIDAK ADA di HTML mentah (widget consent widget, di-inject via JS); tidak ada aturan position untuk panel di CSS situs.
- Video hero: `<video autoplay="autoplay" loop="loop" muted="muted" playsinline>` + source hero_home.mp4 di HTML mentah; slider data-slick '{"autoplay": 1}' (interval autoplay tidak tercatat).
- Breakpoint: @media (min-width:800px) 129×, (min-width:1000px) 100×, (min-width:900px) 87×, (min-width:1100px) 64×, (min-width:1200px) 50×, (min-width:768px) 42×.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Karusel hero berganti slide (slide 1→2 saat scroll) | tidak tercatat (interval autoplay tidak tercatat di HTML mentah; hanya data-slick '{"autoplay": 1}') | tidak tercatat | Belum terverifikasi |
| 2 | Header tetap di atas (position:fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Banner privacy tetap di bawah | tidak tercatat (widget consent widget, tidak ada di HTML mentah; tidak ada aturan position untuk panel di CSS situs) | tidak tercatat | Belum terverifikasi |
| 4 | Teks H1 hero (sliderTextFadeInUp) | 1 detik (animation-duration 1s, terverifikasi di CSS) | cubic-bezier(.25,.46,.45,.94) (terverifikasi di CSS) | Terverifikasi |
| 5 | Slide hero memudar masuk (opacity) | 1 detik (transition opacity 1s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 6 | 1 `<video>` di HTML mentah (hero_home.mp4) | autoplay, loop, muted (terverifikasi di HTML mentah) | tidak berlaku (video autoplay loop muted) | Terverifikasi |
| 7 | Animasi Ken Burns pada gambar hero (kenb) | tidak tercatat (nama keyframes ada di CSS, durasi pasangannya tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 8 | Marquee footer (scrollingFooter) | 96 detik (animation 96s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 9 | Transisi umum (tersering di CSS) | 0,25 detik (transition .25s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (1 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (hero_home.mp4, autoplay, loop, muted, playsinline). Iframe: 0 di listing; 1 di HTML mentah (src kosong, title "Video player"). Gambar: 24 `<img>` di HTML mentah.
- Hero putih kosong pada pemuatan pertama dan setelah reload; area "Meaningful insights" putih kosong; 3 gambar kartu pending; area "Privileged to serve" kosong biru pucat; gambar karier besar pending.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau di listing halaman.

## §11 Harga
- TIDAK ADA harga di mana pun di homepage; tidak ada harga yang terlihat di screenshot mana pun dan tidak ada harga yang muncul di listing halaman.

## §12 Perbedaan dan catatan
- H1 mentah ×4: "Every payer strives for better.", "Integrating pharmacy to advance total cost of care solutions", "Medicare Advantage enrollment depicts industry at a crossroads", "Future-proof your health plan" — sama dengan listing browser (2 SEEN, 2 listing-only).
- Raw vs browser — video: 1 `<video>` di HTML mentah (hero_home.mp4, autoplay loop muted) vs 0 di listing browser — dibangun sebagai panel video berlabel, bukan elemen `<video>`.
- Raw vs browser — iframe: 1 `<iframe>` di HTML mentah (src kosong, title "Video player") vs 0 di listing browser — dibangun sebagai panel berlabel.
- Raw vs browser — banner privacy: widget consent widget, tidak ada di HTML mentah dan tidak ada aturan position-nya di CSS situs; build menempelkannya fixed di bawah mengikuti observasi browser.
- Raw vs browser — header: `.site-header{position:fixed}` di CSS; build memakai position:fixed mengikuti observasi browser dan CSS.
- Raw vs browser — hero: slide hero opacity 0 dengan transition 1s di CSS menjelaskan hero putih kosong pada pemuatan pertama dan setelah reload.
- Interval autoplay karusel tidak tercatat di HTML mentah (hanya data-slick '{"autoplay": 1}'); build tidak memakai timer karangan — slide berpindah lewat tombol dot / Pause.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
