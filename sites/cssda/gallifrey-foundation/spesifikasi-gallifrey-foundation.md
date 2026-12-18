# Spesifikasi — Solstice Works House (batch 243, #1214)

Situs: https://solsticeworkshouse.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK; icons.css diblokir rc=52 dua kali).

## §1 Ringkasan
- Homepage: https://solsticeworkshouse.example — tidak ada redirect; judul "Solstice Works House – Harnessing the power of the many".
- Hero layar penuh bawah laut/laut, logo putih melingkar di tengah, baris "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”", wordmark "Solstice Works House", H1 "Harnessing the power of the many" (SEEN setelah Home / setelah hero memudar masuk; listing-only di tangkapan pemuatan pertama dan segera setelah reload).
- Bilah navigasi (PRIORITIES / ABOUT / OCEAN / EDUCATION / TEAM / PARTNERS / CONTACT): di bawah viewport pada hero, fixed di atas dengan latar biru gelap setelah di-scroll.
- Homepage memiliki BANYAK H1: "Harnessing the power of the many", "Systemic Change", "Key Issues", "About", "Ocean", "Education", "Team", "Partners", "Contact".
- TIDAK ADA harga, testimoni, nomor telepon, atau alamat pos.
- Footer: "Solstice Works House", hello@solsticeworkshouse.example, "Get in touch", formulir "Name", "Email", "Your Inquiry", "Submit", "Required fields", "© Solstice Works House", "|", "2024"; tautan LinkedIn + Twitter.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe; 1 video di HTML mentah.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 yang sama (H1 "Oops! That page can’t be found.") + bagian Contact/footer yang sama seperti beranda.

## §2 Struktur halaman
- `index.html` — beranda (hero + Systemic Change + Key Issues + About + Ocean + Education + Team + Partners + Contact/footer).
- `pricing.html` — halaman 404 (H1 "Oops! That page can’t be found." + kotak pencarian + Most Used Categories + Archives + bagian Contact/footer).
- `about.html` — halaman 404 yang sama.
- `blog.html` — halaman 404 yang sama.
- `contact.html` — halaman 404 yang sama.
- `careers.html` — halaman 404 yang sama.
- `style.css` — gaya (navy #393f51 / #242833; teal #015560 / #018292; serif display / sans geometris; token terukur dari terminal).
- `script.js` — catatan + perilaku nav (bawah hero → fixed atas setelah scroll) + tautan "▷ PLAY" tanpa perilaku.

## §3 Homepage
- Bagian atas seperti SEEN: gambar bawah laut/laut layar penuh, logo putih melingkar di tengah, baris "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”", dan navigasi PRIORITIES, ABOUT, OCEAN, EDUCATION, TEAM, PARTNERS, CONTACT di bawah viewport. Pada screenshot pemuatan pertama langsung dan segera setelah reload, wordmark "Solstice Works House" dan H1 belum terlihat; hanya logo melingkar, baris "VENTURE PHILANTHROPY", dan navigasi yang terlihat. Setelah Home, dan lagi pada pengamatan ulang berikutnya, wordmark "Solstice Works House" dan H1 SEEN penuh.
- H1, teks persis: "Harnessing the power of the many". Status: SEEN setelah Home / setelah hero memudar masuk; listing-only di tangkapan pemuatan pertama langsung dan segera setelah reload. Ada satu H1 dengan teks itu di atas; H1 lain di bawah adalah judul bagian.
- Ringkasan: yayasan menampilkan diri sebagai praktisi "venture philanthropy", menggunakan dukungan, keterlibatan, dan pengambilan risiko ala modal ventura untuk pengembalian sosial, bukan pengembalian finansial, dan tidak meminta dana atau proposal hibah. Prioritasnya menyangkut tata kelola laut dan alam, konservasi yang dijalankan sebagai bisnis, integritas ekologis, dan manajer/pendidikan. Isu kunci adalah perubahan iklim dan peran iklim laut, hiu yang dibunuh untuk sirip/squalene/daging, penambangan dasar laut dalam, dan polusi plastik. Pekerjaan laut, beasiswa/magang pendidikan, tim, mitra, dan formulir kontak mengikuti.
- Heading dalam urutan halaman, semua SEEN kecuali yang ditandai listing-only: H1 "Harnessing the power of the many"; H3 (tidak ada teks di listing) — listing-only; H4 "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”"; H1 "Systemic Change"; H2 "The Solstice Works House Priorities"; H2 "(Mis)Managing Ocean & Nature" — listing-only; H3 "LEGAL & GOVERNANCE"; H2 "Conservation run as business"; H3 "FINANCIAL DISCIPLINE AND EFFICIENCY"; H2 "Ecological Integrity"; H3 "LET NATURE MANAGE"; H2 (tidak ada teks di listing) — listing-only; H2 "Business run as conservation"; H3 "ACCOUNTABILITY ON THE BALANCE SHEET"; H1 "Key Issues"; H2 (tidak ada teks di listing) — listing-only; H2 "Climate Change"; H2 (tidak ada teks di listing) — listing-only; H2 "Sharks"; H2 (tidak ada teks di listing) — listing-only; H2 "Deep Seabed Mining"; H2 (tidak ada teks di listing) — listing-only; H2 "Plastic Pollution"; H1 "About"; H2 "Vision: Make progress by translating research into action"; H3 "OCEAN"; H3 "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”" (kemunculan kedua, di About); H3 "EDUCATION"; H3 "WE ENCOURAGE COLLABORATION BETWEEN OTHER ORGANISATIONS TO:"; H1 "Ocean"; H3 "Summary of Current Projects"; H2 "Fair Carbon"; H2 "SHE Shapes Climate"; H2 "FINS FOR LIFE Fins For Life"; H2 "Untangling the Net of ‘Bycatch’ in Commercial Shark Fisheries Read the report here"; H1 "Education"; H2 "Solstice Works House Scholarships"; H3 "Riverside School of Business h"; H3 "Eastbrook University h"; H3 "Harborview Public Schools h"; H1 "Team"; H3 "Adele Marrow - Co-Founder"; H1 "Partners"; H2 "We work with others to foster collaboration and achieve our mutual goals more effectively"; H6 (tidak ada teks di listing) — listing-only; H1 "Contact"; H3 "Solstice Works House"; H3 "Get in touch". Tidak ada heading lain yang SEEN atau di listing.
- Produk/layanan unggulan, nama persis: ini situs yayasan, bukan toko; tidak ada produk untuk dijual yang SEEN. Isu/proyek unggulan SEEN: "Climate Change", "Sharks", "Deep Seabed Mining", "Plastic Pollution"; proyek Ocean terdaftar sebagai "SUMMARY OF CURRENT PROJECTS", "FAIR CARBON", "DEEP SEA MINING", "PLASTIC FREE CAMPUS AND CARBON-FREE CAMPUS", "“ECOPROTECT” STUDENT BLOGS", "PRIMARY MICRO-PLASTICS IN THE OCEANS", "HEALTH ISSUES INFOGRAPHICS", "MARINE EDUCATION COMIC BOOKS", "RESOURCES AND DOWNLOADS", "UNTANGLING THE NET OF ‘BYCATCH’ IN COMMERCIAL SHARK FISHERIES", "PREVIOUS PROJECTS"; juga "Fair Carbon", "SHE Shapes Climate", "FINS FOR LIFE", "Where’s the Fish", "SheShapesClimate", "Plastic Free Campus", "Voices from the Ocean". Pendidikan: "Solstice Works House Scholarships", "Riverside School of Business", "Eastbrook University", "Harborview Public Schools", "Solstice Works House Scholarships and Internships for Social Enterprise", "Senior Leadership Fellowship". Tim SEEN: "ADELE MARROW - CO-FOUNDER", "JONAH MARROW - CO-FOUNDER", "LORNA TREMAINE - COMMUNICATIONS AND PROJECT MANAGER", "ORIEL NASH - ADMINISTRATOR PLASTIC FREE AND CARBON FREE CAMPUS", "DELIA ROWE WHITCOMBE - SPECIALIST IN OCEAN CONSERVATION AND LAW", "JOSIE MARROW - CREATIVE AND COMMUNICATIONS COORDINATOR". Mitra SEEN (logo/nama): "Deepwater Pledge", "The Kelpline Sea Commission", "Coastal Nature Union", "ToxFree Network", "HALT Global", "SHE Shapes Climate", "Larkspur Trusts", "FINS FOR LIFE", "The Seafloor Council", "Deepwater Pledge" (entri listing kedua di area Partners).
- Harga: tidak ada. Tidak ada harga yang SEEN di mana pun di beranda, dan tidak ada yang muncul di listing halaman.
- NAMA testimoni saja: tidak ada yang SEEN. Tidak ada bagian testimoni atau nama testimoni yang terlihat; karena itu tidak ada nama testimoni yang dilaporkan dan tidak ada teks testimoni yang dikutip.
- Detail kontak footer, string persis: "Solstice Works House", "hello@solsticeworkshouse.example", "Get in touch", "Name", "Email", "Your Inquiry", "Submit", "Required fields", "© Solstice Works House", "|", "2024". Ikon/tautan LinkedIn dan Twitter SEEN, dideskripsikan di listing sebagai "Visit Solstice Works House's LinkedIn profile" dan "Visit Solstice Works House's Twitter profile". Tidak ada nomor telepon dan tidak ada alamat pos yang SEEN di footer.
- Gerakan/animasi yang diamati, tanpa menebak durasi: hero memudar masuk — wordmark dan H1 tidak ada di tangkapan langsung, ada sesaat kemudian / setelah Home. Pola latar hero laut berubah antar screenshot berurutan, menandakan gerakan. Bagian dan panel carousel berubah saat scrolling berlanjut. Tidak ada durasi yang dinyatakan, karena tidak ada yang diamati atau diukur.
- Kegagalan pemuatan / area kosong: dalam satu tangkapan tengah-scroll keempat gambar Key Issues dilaporkan pending dan muncul sebagai kotak putih kosong di screenshot; di tangkapan berikutnya mereka sudah dimuat. Di tangkapan lain satu gambar di area Ocean/Partners dilaporkan pending dan satu gambar di bagian Ocean dilaporkan tidak tersedia/gagal dimuat; area logo "HALT Global" dalam tampilan itu tampak ter-render sebagian. Area kosong putih besar juga SEEN di bawah teks "Untangling the Net of ‘Bycatch’" di bagian Ocean sebelum bagian Education muncul. Di halaman 404 navigasi fixed menutupi/mengaburkan bagian atas H1 di screenshot.
- Varian setelah reload: setelah satu reload halaman kembali ke atas dalam keadaan hero awal yang sama seperti pemuatan pertama — logo melingkar dan "Solstice Works House PRACTICES “VENTURE PHILANTHROPY”" terlihat, H1/wordmark belum terlihat di tangkapan langsung — dan kemudian, pada pengamatan ulang sesaat kemudian, hero penuh dengan wordmark dan H1 "Harnessing the power of the many" SEEN, seperti setelah Home. Judul dan URL tidak berubah setelah reload.

## §4 Sub-halaman
- /pricing: H1 "Oops! That page can’t be found." — SEEN di screenshot (sebagian tertutup navigasi fixed di paling atas) dan di listing. Fakta kunci: teks bahwa tidak ada yang ditemukan di lokasi ini, kotak pencarian "Search for:" dengan tombol "Search", H2 "Most Used Categories" dengan "No categories", H2 "Archives" dengan "Try looking in the monthly archives. 🙂" dan dropdown "Select Month", diikuti di bawah oleh bagian Contact/footer yang sama seperti beranda ("Contact", "Solstice Works House", "hello@solsticeworkshouse.example", formulir "Get in touch"). Tidak ada konten pricing yang diamati.
- /about: halaman 404 yang sama; tidak ada konten about yang diamati.
- /blog: halaman 404 yang sama; tidak ada posting blog yang diamati.
- /contact: halaman 404 yang sama; tidak ada halaman kontak terpisah yang diamati.
- /careers: halaman 404 yang sama; tidak ada pekerjaan yang diamati.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (hero video autoplay muted loop). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 42 `<img>` di HTML mentah.
- Animasi teramati browser: hero memudar masuk; pola latar hero laut berubah antar screenshot; bagian dan panel carousel berubah saat scrolling. Tidak ada durasi yang dinyatakan.
- Kegagalan: gambar Key Issues pending/kosong dalam satu tangkapan, dimuat di tangkapan berikutnya; satu gambar Ocean tidak tersedia dalam satu tangkapan.
- Varian setelah reload: hero kembali ke keadaan awal, lalu penuh dengan wordmark dan H1 SEEN (lihat §3).

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: #393f51 (latar nav setelah scroll); #242833; #015560; #018292; #1f2124.
- Font: serif display kontras tinggi; sans geometris tipis; sans netral; slab serif.

## §7 Animasi — ringkasan
- Keyframes di CSS: a (1s ease forwards); b (1s ease forwards); c (3s infinite); d (1s linear both .2s); eicon-spin (2s linear infinite).
- Durasi terukur: a 1s ease forwards; b 1s ease forwards; c 3s infinite; d 1s linear both .2s; eicon-spin 2s linear infinite; transisi tersering all .3s; all .5s; all .8s ease .5s/.6s; all 1s ease-out; opacity 1s; transform 1s ease .2s; top .5s ease.
- Easing: ease 20×; linear 19×; ease-out 7×.
- prefers-reduced-motion: ADA (2 penyebutan di CSS).
- Header: `header { position:fixed; width:100%; top:0; left:0; z-index:6; }` — header fixed, terverifikasi di CSS.
- Nav: `.page-nav { display:none; position:absolute; bottom:5vh; width:100%; z-index:5; }` pada hero; `.page-nav.headroom--not-top, .page-nav.headroom--unpinned { transition-duration:.5s; position:fixed; bottom:auto; background-color:#393f51; top:0; }` setelah scroll — nav bawah hero → fixed atas, terverifikasi di CSS.
- icons.css (layanan ikon) diblokir: curl rc=52 dua kali (awal + 1 retry) — tidak di-bypass; nilai dari file itu BELUM TERAMATI.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (header position:fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Nav bawah hero → fixed atas (headroom) | 0,5 detik (transition-duration .5s, terverifikasi di CSS) | ease | Terverifikasi |
| 3 | Hero video autoplay muted loop (1 raw vs 0 listing) | tidak berlaku (video autoplay muted loop, terverifikasi di HTML mentah) | tidak berlaku (video autoplay, bukan transisi) | Terverifikasi |
| 4 | Animasi a / b | 1 detik (a 1s ease forwards / b 1s ease forwards, terverifikasi di CSS) | ease | Terverifikasi |
| 5 | Animasi c | 3 detik (c 3s infinite, terverifikasi di CSS) | tidak tercatat (easing tidak tertulis) | Terverifikasi |
| 6 | Animasi d | 1 detik (d 1s linear both .2s, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Animasi eicon-spin | 2 detik (eicon-spin 2s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 8 | Transisi umum (tersering di CSS) | 0,3 detik (transition all .3s, tersering di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (2 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 10 | Hero fade-in (teramati, tanpa durasi) | tidak tercatat (hero memudar masuk teramati tanpa durasi) | tidak tercatat | Belum terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (hero video autoplay muted loop, intro.mp4, poster.webp). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 42 `<img>` di HTML mentah.
- Dua tautan "▷ PLAY" SEEN di bawah Climate Change dan Sharks; tidak diklik, jadi apa yang diputar tidak diamati.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- H1 mentah ×9: "Harnessing the power of the many", "Systemic Change", "Key Issues", "About", "Ocean", "Education", "Team", "Partners", "Contact" — sama dengan listing browser (SEEN).
- Raw vs browser — video: 1 video di HTML mentah (hero video autoplay muted loop) vs 0 di listing — build memakai panel berlabel untuk hero video, menunggu Moy.
- Raw vs browser — /pricing: H1 mentah ×2 ("Oops! That page can’t be found." + "Contact") — "Contact" adalah H1 bagian Contact/footer yang mengikuti halaman 404; build memakai kedua H1, menunggu Moy.
- Raw vs browser — tautan "▷ PLAY": target mentah (host video di bawah Climate Change; host video di bawah Sharks) hanya di HTML mentah — build memakai label "▷ PLAY" tanpa tautan (tidak diklik dalam observasi), menunggu Moy.
- Nama anggota tim dibangun dalam bentuk Title Case (bentuk H3 yang SEEN); daftar layanan mencatat bentuk huruf kapital ("ADELE MARROW - CO-FOUNDER" dst).
- icons.css (layanan ikon) diblokir (curl rc=52 dua kali) — nilai dari file itu BELUM TERAMATI.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
