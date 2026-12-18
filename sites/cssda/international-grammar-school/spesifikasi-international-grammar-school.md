# Spesifikasi — Foundry Foundry Foundry School (batch 241, #1202)

Situs: https://foundryschool.example (redirect ke https://foundryschool.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Beranda: https://foundryschool.example — redirect ke host www; judul "Quality learning from Preschool to Year 12 | Foundry Foundry Foundry School Sydney".
- TIDAK ADA H1 di beranda (listing halaman tidak memuat heading level-1 di homepage).
- Header putih fixed (logo IGS, About / Learning / Community / Enrolment / Employment / Foundation, tombol "Apply" ungu, ikon pencarian kuning).
- Hero abu-abu/putih kosong dengan spinner pemuatan melingkar tipis di tengah dan tombol pil "Watch the Film"; tidak ada foto atau bingkai video yang terlihat ter-render di hero.
- H2 sambutan berputar bahasa: "A WARM WELCOME!" (listing), "UN CALDO BENVENUTO!" (SEEN), "HERZLICH WILKOMMEN!" (SEEN).
- TIDAK ADA HARGA di mana pun; TIDAK ADA bagian testimoni (principal Shauna Colnan adalah atribusi, bukan testimoni).
- Footer: "Gadigal Land", "4-8 Kelly Street, Ultimo Foundry School 2007", "Phone +61 2 9219 6700", "Baranyin yagu barribu Aboriginal bimalgu.", "UNITY THROUGH DIVERSITY", "© 2026 Foundry Foundry Foundry School"; TIDAK ADA alamat email di footer.
- 0 `<video>` di listing; 1 iframe di konten utama (film hero).

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero kosong + H2 sambutan + OPEN MORNINGS + SCHOLARSHIPS + A MESSAGE FROM OUR PRINCIPAL + NEWS + VIRTUAL TOUR + footer DIRECTORY). TIDAK ADA H1.
- `pricing.html` — halaman 404 (H1 "404" + H2 "NOT FOUND" + "Sorry, but the page you were trying to view does not exist." + tombol "Go to Homepage" + header + footer).
- `about.html` — halaman principal (breadcrumb + banner ungu H1 "SHAUNA COLNAN" + salinan atas listing-only + header + footer).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman kontak (H1 "GET IN TOUCH WITH US" + email/telepon/alamat listing-only + header + footer).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (putih + ungu #360050 + kuning #FFC300; Beatrice + National2CompressedBold; token terukur dari terminal).
- `script.js` — catatan + header fixed.

## §3 Homepage
- Atas (SEEN): header putih dengan logo IGS ungu melingkar di kiri atas, navigasi enam item, tombol "Apply" ungu, dan ikon pencarian kuning melingkar di kanan atas. Di bawahnya, area hero abu-abu/putih kosong yang besar dengan spinner pemuatan melingkar tipis di tengah dan tombol pil di tengah bawah bertuliskan "Watch the Film". Tidak ada foto atau bingkai video yang terlihat ter-render di hero di screenshot mana pun.
- H1: tidak ditemukan. Listing halaman tidak memuat heading level-1 di homepage.
- Sub-copy (diringkas): sekolah menyajikan dirinya sebagai sekolah independen, coeducational, sekuler yang unik, menawarkan pengajaran berkualitas dari early learning melalui primary dan high Foundry Foundry School hingga Year 12, dengan bahasa dan musik sebagai kekuatan lama, komunitas yang beragam, dan perspektif global.
- Heading dalam urutan halaman: H2 "A WARM WELCOME!" (listing-only; varian berputarnya SEEN); H2 "其他新闻" (listing-only); H3 "OPEN MORNINGS" (SEEN); H3 "Join our local Foundry Foundry School with a global perspective" (listing-only); H2 "注册" (listing-only); H3 "Celebrating Diversity and Excellence with Scholarships" (listing-only); H2 "SCHOLARSHIPS" (SEEN, sebagai label tile); H3 "Unity Through Diversity" (SEEN); H2 "A MESSAGE FROM OUR PRINCIPAL" (SEEN); H3 "NEWS" (SEEN); H4 "Students Lead Their Learning" (SEEN); H4 "What Does Student Leadership Look Like at IGS?" (SEEN); H4 "Year 6 Heads South" (SEEN); H3 "Take a Virtual Tour of different parts of our Foundry School." (SEEN); H2 "VIRTUAL TOUR" (SEEN); H2 direktori footer — listing halaman mencatatnya sebagai "ディレクトリ", sedangkan screenshot menunjukkan kata Inggris "DIRECTORY" (SEEN sebagai "DIRECTORY").
- Tile/tautan unggulan: Open Mornings, Scholarships, Virtual Tour, Term Dates, Careers, Contact Us; item berita "Students Lead Their Learning", "What Does Student Leadership Look Like at IGS?", "Year 6 Heads South". Dinyatakan eksplisit tidak ada harga di mana pun di homepage.
- Footer (string persis): "Gadigal Land"; "4-8 Kelly Street, Ultimo Foundry School 2007"; "Phone +61 2 9219 6700"; "Baranyin yagu barribu Aboriginal bimalgu."; "UNITY THROUGH DIVERSITY"; "© 2026 Foundry Foundry Foundry School"; tautan "Contact us" dan "Accessibility"; tautan sosial Facebook, Threads, LinkedIn, Instagram, YouTube. Tidak ada alamat email di footer.

## §4 Sub-halaman
- /pricing: 404 pada kedua percobaan. H1 "404" (SEEN), H2 "NOT FOUND" (SEEN), teks "Sorry, but the page you were trying to view does not exist." (SEEN), dengan tombol kuning "Go to Homepage" (SEEN). Tidak ada konten pricing di URL ini. Menu situs (listing-only, tidak dikunjungi) mencantumkan "Fees" di bawah Enrolment. Judul: "Page not found | Foundry Foundry Foundry School Sydney".
- /about (redirect ke /about-us/about-our-principal/): H1 "SHAUNA COLNAN" (SEEN, teks putih di banner ungu); breadcrumb "Home > About Us > About Our Principal" (SEEN). Salinan atas (listing-only; area isi di bawah banner tampak putih kosong di screenshot, dengan satu gambar masih dimuat): halaman dibuka dengan "WE ARE COMMITTED TO EXCELLENCE..." dan menjelaskan Shauna Colnan, Principal sejak 2021, sebelumnya di peran kepemimpinan senior. Fakta kunci di atas: alamat /about mengarah ke halaman principal, bukan halaman about umum. Judul: "About Our Principal | Foundry Foundry Foundry School Sydney".
- /blog: 404 pada kedua percobaan. H1 "404" (SEEN), H2 "NOT FOUND" (SEEN), teks "Sorry, but the page you were trying to view does not exist." yang sama (SEEN). Tidak ada konten blog di URL ini. Menu situs (listing-only, tidak dikunjungi) mencantumkan "News" di bawah Community. Judul: "Page not found | Foundry Foundry Foundry School Sydney".
- /contact: H1 "GET IN TOUCH WITH US" (SEEN). Salinan atas (listing-only; area banner abu-abu/kosong di screenshot, dengan satu gambar masih dimuat): "We'd love to hear from you"; email "hello@foundryschool.example"; telepon "+61 2 9219 6700"; H2 "OUR LOCATION"; "Gadigal Land"; "4-8 Kelly Street, Ultimo Foundry School, 2007, Australia". Fakta kunci di atas: email dan telepon resepsionis sekolah, serta alamat Ultimo. Judul: "Contact | Foundry Foundry Foundry School Sydney".
- /careers: 404 pada kedua percobaan. H1 "404" (SEEN), H2 "NOT FOUND" (SEEN), teks 404 yang sama (SEEN). Tidak ada konten careers di URL ini. Menu situs (listing-only, tidak dikunjungi) mencantumkan "Employment" dengan "Current Positions". Judul: "Page not found | Foundry Foundry Foundry School Sydney".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (`<video src="" type="" controls></video>` kosong). Iframe: 1 di listing; 3 di HTML mentah (Vimeo hero + GTM + kosong). Gambar: 10 `<img>` di HTML mentah.
- Animasi teramati: busur spinner melingkar tipis berada di posisi berbeda di screenshot berurutan (berputar); H2 sambutan berubah bahasa antar tampilan — "A WARM WELCOME!" (listing), lalu "UN CALDO BENVENUTO!" (SEEN), lalu "HERZLICH WILKOMMEN!" (SEEN). Tidak ada durasi yang diukur.
- Kegagalan: hero tetap berupa area abu-abu/putih kosong dengan spinner pada pemuatan pertama dan setelah reload — tidak ada gambar atau video hero yang pernah terlihat ter-render. Pada satu langkah scroll, satu gambar dilaporkan masih dimuat (pending). Di satu screenshot, gambar berita ketiga ("Year 6 Heads South", kano merah) tampak bergeser, dengan strip gambar yang bergeser di atas kartunya — anomali rendering yang teramati, bukan kegagalan yang terkonfirmasi.
- Varian setelah reload: URL, judul, dan heading identik; hero tetap kosong (putih, bukan abu-abu, di frame reload, tanpa spinner terlihat di frame tunggal itu); tidak ada perubahan konten yang teramati.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: ungu #360050 (49×), kuning #FFC300 (59×), hijau #14DB6B (33×), #fff (153×), #000 (18×), #999 (16×).
- Font: "Beatrice" (body) + "National2CompressedBold" (judul) + "FontAwesome".

## §7 Animasi — ringkasan
- Keyframes di CSS (banyak, dari pustaka animate.css + Plyr + FontAwesome): bounce, bounceIn, fadeIn, fadeInUp, fadeOut, flip, hinge, lightSpeedIn, rollIn, shake, swing, tada, wiggle, wobble, fa-spin, plyr-fade-in, plyr-popup, plyr-progress, pulse, rotate-text, slide-in, passing-through, example.
- Durasi terukur: transisi all 0.2s ease (tersering); opacity 0.15s/0.2s/0.4s linear; transform 0.3s ease; slide-in 3s cubic-bezier(0.77, 0, 0.175, 1); passing-through 3s cubic-bezier(0.77, 0, 0.175, 1); rotate-text 24s/48s linear infinite; pulse 6s ease infinite (Dropzone); plyr-fade-in 0.3s ease; plyr-popup 0.2s ease; plyr-progress 1s linear infinite; fa-spin 1s infinite steps(8) / 2s infinite linear.
- prefers-reduced-motion: ADA (5 penyebutan di CSS).
- Header: `.main-header{position:fixed;top:0;left:0;height:64px;width:100vw;z-index:9998}`.
- Film hero: iframe Vimeo `https://foundryschool.example` di HTML mentah.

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

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (elemen `<video>` kosong). Iframe: 1 di listing; 3 di HTML mentah (Vimeo hero + GTM + kosong). Gambar: 10 `<img>` di HTML mentah.
- Hero tidak pernah ter-render; gambar banner di /about dan /contact masih dimuat (abu-abu/kosong) saat ditangkap.

## §10 Testimoni
- Tidak ada bagian testimoni yang ditemukan dan tidak ada teks testimoni yang dikutip. Satu-satunya orang bernama di bagian seperti kutipan adalah principal, Shauna Colnan, di "A MESSAGE FROM OUR PRINCIPAL" (atribusi, bukan testimoni) — tidak ada teks kutipan yang dikarang.

## §11 Harga
- Tidak ada harga di mana pun di homepage — tidak ada harga produk atau biaya yang ditampilkan atau terdaftar. Tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- Raw vs browser — H1 mentah 0, cocok dengan observasi browser (beranda TIDAK ADA H1).
- Raw vs browser — video mentah 1 (elemen `<video>` kosong, src="") vs listing 0; iframe mentah 3 vs listing 1 (Vimeo hero + GTM + kosong). Film hero adalah iframe Vimeo (autoplay, loop, muted), bukan elemen `<video>`.
- Raw vs browser — keyframes rotate-text di CSS adalah rotasi 0→360 derajat, BUKAN mekanisme H2 sambutan yang berputar bahasa; rotasi bahasa itu diatur JS dan intervalnya tidak terukur.
- Raw vs browser — heading direktori footer di listing tercatat sebagai "ディレクトリ", sedangkan screenshot menunjukkan kata Inggris "DIRECTORY"; build memakai bentuk SEEN.
- Tidak ada literal "USD" di situs ini.
