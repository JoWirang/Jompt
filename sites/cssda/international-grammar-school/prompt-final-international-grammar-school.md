# Prompt Final — Foundry Foundry Foundry School (batch 241, #1202)

Situs: https://foundryschool.example (redirect ke https://foundryschool.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Beranda: https://foundryschool.example judul "Quality learning from Preschool to Year 12 | Foundry Foundry Foundry School Sydney".
- TIDAK ADA H1 di beranda. Header putih fixed (logo IGS, About / Learning / Community / Enrolment / Employment / Foundation, tombol "Apply" ungu, ikon pencarian kuning).
- Hero abu-abu/putih kosong dengan spinner melingkar tipis dan tombol pil "Watch the Film"; tidak ada foto atau bingkai video yang terlihat ter-render di hero.
- H2 sambutan berputar bahasa: "A WARM WELCOME!" (listing), "UN CALDO BENVENUTO!" (SEEN), "HERZLICH WILKOMMEN!" (SEEN).
- TIDAK ADA HARGA; TIDAK ADA bagian testimoni (Shauna Colnan adalah atribusi principal, bukan testimoni). Footer: "Gadigal Land", "4-8 Kelly Street, Ultimo Foundry School 2007", "Phone +61 2 9219 6700", "Baranyin yagu barribu Aboriginal bimalgu.", "UNITY THROUGH DIVERSITY", "© 2026 Foundry Foundry Foundry School"; TIDAK ADA email di footer. 0 video di listing, 1 iframe (film hero).

## Struktur halaman
- `index.html` — beranda (header fixed + hero kosong + H2 sambutan + OPEN MORNINGS + SCHOLARSHIPS + A MESSAGE FROM OUR PRINCIPAL + NEWS + VIRTUAL TOUR + footer DIRECTORY). TIDAK ADA H1.
- `pricing.html` — halaman 404 (H1 "404" + H2 "NOT FOUND" + teks 404 + tombol "Go to Homepage" + header + footer).
- `about.html` — halaman principal (breadcrumb + banner ungu H1 "SHAUNA COLNAN" + salinan atas listing-only + header + footer).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman kontak (H1 "GET IN TOUCH WITH US" + email/telepon/alamat listing-only + header + footer).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (putih + ungu #360050 + kuning #FFC300; Beatrice + National2CompressedBold).
- `script.js` — catatan + header fixed.

## Homepage
- Header fixed putih (logo IGS + 6 item nav + tombol "Apply" ungu + ikon pencarian kuning) + panel film hero berlabel (area kosong + spinner + tombol "Watch the Film") + H2 "A WARM WELCOME!" + panel catatan varian bahasa ("UN CALDO BENVENUTO!", "HERZLICH WILKOMMEN!") + H2 "其他新闻" (listing-only) + H3 "OPEN MORNINGS" + H3 "Join our local Foundry Foundry School with a global perspective" + H2 "注册" + H3 "Celebrating Diversity and Excellence with Scholarships" + H2 "SCHOLARSHIPS" + H3 "Unity Through Diversity" + H2 "A MESSAGE FROM OUR PRINCIPAL" + "Shauna Colnan, Principal" + panel catatan (teks kutipan tidak terverifikasi) + H3 "NEWS" + H4 "Students Lead Their Learning" + H4 "What Does Student Leadership Look Like at IGS?" + H4 "Year 6 Heads South" + panel catatan anomali gambar berita ketiga + H3 "Take a Virtual Tour of different parts of our Foundry School." + H2 "VIRTUAL TOUR" + footer ("DIRECTORY", "Gadigal Land", "4-8 Kelly Street, Ultimo Foundry School 2007", "Phone +61 2 9219 6700", "Baranyin yagu barribu Aboriginal bimalgu.", "UNITY THROUGH DIVERSITY", "Contact us", "Accessibility", Facebook · Threads · LinkedIn · Instagram · YouTube, "© 2026 Foundry Foundry Foundry School").
- Ringkasan: sekolah independen, coeducational, sekuler — pengajaran berkualitas dari early learning hingga Year 12, bahasa dan musik sebagai kekuatan lama, komunitas beragam, perspektif global.

## Sub-halaman
- /pricing /blog /careers: H1 "404" SEEN + H2 "NOT FOUND" SEEN + "Sorry, but the page you were trying to view does not exist." + tombol kuning "Go to Homepage" + panel catatan (menu listing-only: "Fees" / "News" / "Employment" dengan "Current Positions") + footer.
- /about: breadcrumb "Home > About Us > About Our Principal" + banner ungu H1 "SHAUNA COLNAN" + ringkasan ("WE ARE COMMITTED TO EXCELLENCE...", Principal sejak 2021) + panel catatan (salinan listing-only; /about mengarah ke halaman principal) + footer.
- /contact: H1 "GET IN TOUCH WITH US" + "We'd love to hear from you" + "hello@foundryschool.example" + "+61 2 9219 6700" + H2 "OUR LOCATION" + "Gadigal Land" + "4-8 Kelly Street, Ultimo Foundry School, 2007, Australia" + panel catatan (salinan listing-only) + footer.

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (elemen kosong). Iframe: 1 di listing; 3 di HTML mentah. Gambar: 10 `<img>` mentah.
- Animasi teramati: spinner berputar; H2 sambutan berubah bahasa antar tampilan. Hero tetap kosong pada pemuatan pertama dan setelah reload.

## Warna dan tipografi (terukur dari terminal)
- Token: ungu #360050, kuning #FFC300, hijau #14DB6B. Font: "Beatrice" (body) + "National2CompressedBold" (judul).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header putih tetap di atas (position:fixed) | position:fixed, top:0, height:64px (terverifikasi di CSS; .main-header) | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Film hero (Vimeo iframe, autoplay loop muted) | autoplay, loop, muted (Vimeo iframe autoplay=1&loop=1&muted=1&controls=0, terverifikasi di HTML mentah) | tidak berlaku (video autoplay loop) | Terverifikasi |
| 3 | H2 sambutan berputar bahasa | tidak tercatat (interval pergantian bahasa tidak terukur; rotasi diatur JS, tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 4 | Spinner hero berputar | 1 detik / 2 detik (fa-spin 1s infinite steps(8) / 2s linear infinite di CSS) | linear / steps(8) | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,2 detik (transition:all 0.2s ease, tersering di CSS) | ease | Terverifikasi |
| 6 | Slide-in / passing-through | 3 detik (slide-in 3s cubic-bezier(0.77, 0, 0.175, 1), terverifikasi di CSS) | cubic-bezier(0.77, 0, 0.175, 1) | Terverifikasi |
| 7 | Teks berputar (rotate-text) | 24 detik / 48 detik (rotate-text 24s/48s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 8 | Fade-in pemutar video (plyr-fade-in / plyr-progress) | 0,3 detik / 1 detik (plyr-fade-in 0.3s ease; plyr-progress 1s linear infinite, terverifikasi di CSS) | ease / linear | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (5 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan lain teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://foundryschool.example — dicek terminal 29 Nov 2026, homepage 85.322 byte, CSS 1 file, total 1.112.462 karakter (main.css, tema Sage/WordPress: Bootstrap + animate.css + FontAwesome + Plyr).
- Font: "Beatrice" (body) + "National2CompressedBold" (judul) + "FontAwesome".
- Warna token: ungu #360050, kuning #FFC300, hijau #14DB6B, #fff, #000, #999.
- Elemen utama: H1 mentah 0; video mentah 1 (elemen `<video src="" type="" controls></video>` kosong); iframe mentah 3 (Vimeo hero autoplay=1&loop=1&autopause=0&muted=1&controls=0 + GTM + kosong); img mentah 10; `.main-header{position:fixed;top:0;left:0;height:64px;width:100vw;z-index:9998}`.
- Durasi & easing: transisi all 0.2s ease (tersering); opacity 0.15s/0.2s/0.4s linear; transform 0.3s ease; slide-in 3s cubic-bezier(0.77, 0, 0.175, 1); passing-through 3s cubic-bezier(0.77, 0, 0.175, 1); rotate-text 24s/48s linear infinite; pulse 6s ease infinite (Dropzone); plyr-fade-in 0.3s ease; plyr-popup 0.2s ease; plyr-progress 1s linear infinite; fa-spin 1s infinite steps(8) / 2s infinite linear.
- Layout & mobile: breakpoint min-width 576px / 768px / 769px / 992px / 1200px / 1280px / 1440px / 1680px / 1920px; prefers-reduced-motion ADA (5 penyebutan).
- Yang BELUM TERAMATI: interval pergantian bahasa H2 sambutan tidak terukur (rotasi diatur JS, tidak ada di CSS); keyframes rotate-text adalah rotasi 0→360 derajat, bukan mekanisme pergantian bahasa H2.
