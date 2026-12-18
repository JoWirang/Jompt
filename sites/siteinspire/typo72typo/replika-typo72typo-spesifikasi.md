# REPLIKA Nori Pantry 41 — SPESIFIKASI

- URL situs: https://noripantry41.example (redirect ke https://noripantry41.example)
- Nama situs: Nori Pantry 41
- JENIS SITUS: Foundry tipografi / toko font digital (e-commerce typeface, katalog + halaman font individual + lisensi)
- Tanggal observasi: Kamis, 26 November 2026, sekitar 10:29–10:33 UTC (observasi visual live desktop)
- Sumber: ~/workspace/replika-website-270/inspeksi-visual-batch31-2026-11-26.md, section #152 Nori Pantry 41
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet. Satu-satunya sumber kebenaran visual adalah laporan observasi di atas.

## 1. IDENTITAS

- Nama: Nori Pantry 41 (Nori Pantry 41)
- URL: https://noripantry41.example → https://noripantry41.example
- Judul halaman homepage: "Experimental Display Type — Nori Pantry 41"
- Jenis: foundry tipografi yang menjual typeface display eksperimental (font digital) dengan lisensi Desktop, Web, dan App/Game.
- Tagline / identitas yang berulang: "Nori Pantry 41 EXPERIMENTAL DISPLAY TYPE BY Nori Pantry 41 PART OF LUNDQVIST & DALLYN STUDIO"

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman live yang teramati:

| Halaman | URL | Judul halaman |
|---|---|---|
| Homepage | https://noripantry41.example | Experimental Display Type — Nori Pantry 41 |
| Typefaces | https://noripantry41.example | Typefaces — Nori Pantry 41 |
| Licenses | https://noripantry41.example | Licenses — Nori Pantry 41 |
| LD_Alberto | https://noripantry41.example | tidak tercatat (judul persis tidak tercatat) |
| LD_Matrix | https://noripantry41.example | tidak tercatat (judul persis tidak tercatat) |
| LD_Techd | https://noripantry41.example | tidak tercatat (judul persis tidak tercatat) |
| 404 situs | https://noripantry41.example (dan /about, /blog, /contact, /careers — semuanya 404) | Page Not Found — Nori Pantry 41 |

Hierarki / cara mencapai halaman: header berisi "Nori Pantry 41" (link, kiri), "TYPEFACES — 14" (link), "LICENSES" (link), "CART — 0" (tombol). Footer berisi daftar link typeface (14 nama, dua kali berurutan). Halaman font individual dicapai dari tile mozaik / daftar typeface (link tidak diklik saat observasi — tujuan link tidak terverifikasi per klik).

Halaman yang TIDAK ada (semuanya menampilkan halaman 404 situs, URL tidak berubah, tanpa redirect): /pricing, /about, /blog, /contact, /careers. Kelima URL pendek itu menghasilkan halaman 404 yang identik; satu-satunya perbedaan adalah URL di address bar.

## 3. PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

- Latar hampir hitam — tile atas homepage / latar mozaik gelap.
- Merah muda pucat — glyph sangat besar di tile atas homepage.
- Hijau — warna dominan di /typefaces (perkiraan visual).
- Oranye-merah — warna dominan di LD_Alberto / LD_Matrix (perkiraan visual).
- Lime pucat — warna dominan di LD_Techd (perkiraan visual).
- Teks: hitam di atas latar terang dan terang di atas latar gelap (perkiraan visual); warna berbeda antara halaman/tile adalah warna per halaman/per tile, bukan gerakan.
- Tidak ada nilai hex yang terverifikasi dari stylesheet — semua hex di build adalah perkiraan visual dan dicatat sebagai perbedaan di laporan beda.

## 4. TIPOGRAFI

- Font display: typeface eksperimental situs itu sendiri (spesimen huruf besar, display) — nama font per tile adalah nama typeface yang dijual (mis. LD_ALBERTO, LD_TECHD).
- Font isi/label: huruf kapital semua untuk sebagian besar label, nav, dan teks UI (mis. "TYPEFACES — 14", "LICENSES", "CART — 0", "GET NEWS ABOUT OUR FONTS").
- Berat font: tidak tercatat secara pasti — jangan menebak berat; build memakai berat medium/bold yang mendekati tampilan.
- Ukuran relatif: glyph spesimen sangat besar di tile atas homepage (memenuhi viewport); nama tile berulang dalam ukuran besar; teks footer/label berukuran kecil.
- Alignment: teks tile rata kiri (perkiraan visual); tester font punya kontrol "Align Left" / "Align Center" / "Align Right".

## 5. LAYOUT UMUM

- Homepage: mozaik spesimen huruf selebar viewport (full-bleed), tanpa container sempit; tile-tile tersusun sebagai grid mozaik panjang.
- Header: satu baris, logo kiri, nav tengah/kanan, tombol cart kanan.
- Footer: daftar link typeface dua kali berurutan, lalu blok newsletter, lalu baris studio, copyright, dan tombol "UP UP UP UP UP UP".
- Cookie banner: kanan bawah di setiap halaman yang diamati.
- Radius sudut / bayangan: tidak tercatat — build memakai sudut tajam (radius 0) sebagai pendekatan netral.
- Layout mobile/tablet: TIDAK terverifikasi.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://noripantry41.example)
1. Header/nav: "Nori Pantry 41" | "TYPEFACES — 14" | "LICENSES" | "CART — 0"
2. Mozaik spesimen (34 tile, berurutan seperti §7.1) — tanpa H1, subtext, atau tombol hero konvensional; bagian atas halaman adalah mozaik itu sendiri.
3. Footer: daftar link typeface (dua kali) → "GET NEWS ABOUT OUR FONTS" + textbox email + tombol "Join" → baris studio → "Nori Pantry 41 © 2026" → tombol "UP UP UP UP UP UP"
4. Cookie banner (kanan bawah, di setiap halaman)

### 6.2 /typefaces
1. Header (sama)
2. Daftar 14 typeface berurutan dengan label (§7.2)
3. Footer (sama)
4. Cookie banner

### 6.3 /licenses
1. Header (sama)
2. "THREE LICENSE TYPES" — "PICK ONE OF THREE LICENSES: DESKTOP, WEB AND APP/GAME."
3. "01 — DESKTOP LICENSE", "02 — WEB LICENSE", "03 — APP/GAME LICENSE"
4. "GENERAL", "MODIFICATIONS", "COPYRIGHT", "DISCLAIMER, TERMINATION AND WARRANTY"
5. Lisensi unlimited: "FOR UNLIMITED LICENSING, EMAIL US FOR A CUSTOM QUOTE."
6. Footer (sama)
7. Cookie banner

### 6.4 Halaman font individual (ld-alberto, ld-matrix, ld-techd)
1. Header (sama)
2. Tester font yang bisa diedit (slider "SIZE" 200, slider "TRACKING" 0, "RESET", "Align Left" / "Align Center" / "Align Right", tombol "BUYING OPTIONS")
3. String contoh per font (§7.3)
4. Section "GLYPH SET"
5. Tiga blok pembelian: "DESKTOP", "WEB", "APPS & GAMES" — masing-masing dengan tombol "ADD TO CART"
6. Footer (sama)
7. Cookie banner

### 6.5 Halaman 404 situs (/pricing, /about, /blog, /contact, /careers)
1. Header (sama)
2. Heading "UNFORTUNATELY THE PAGE YOU TRIED TO ACCESS WAS UNAVAILABLE."
3. "THIS MIGHT BE BECAUSE:" + dua poin (§7.4)
4. "FOR INQUIRIES OR QUESTIONS, PLEASE EMAIL US AND WE CAN HELP YOU." ("EMAIL US" = link mailto)
5. Footer (sama)
6. Cookie banner

## 7. PER SECTION

### 7.1 Homepage — mozaik (34 tile, berurutan persis seperti tercantum)

Setiap tile mengulang namanya enam kali. Label per tile:

1. "LD_ALBERTO" — "NEW"
2. "LD_TECHD" — "NEW"
3. "LD_BCBALLET" — "CUSTOM"
4. "LD_NEONTUBE" — "BUY"
5. "LD_PEDEN+MUNK" — "CUSTOM"
6. "LD_SPENCERLOWELL" — "CUSTOM"
7. "LD_NEONTUBE" — "BUY"
8. "LD_PROXYMONO" — "BUY"
9. "LD_AK" — "COMING SOON"
10. "Nori Pantry 41 EXPERIMENTAL DISPLAY TYPE BY Nori Pantry 41 PART OF LUNDQVIST & DALLYN STUDIO" (baris pemisah, bukan tile font)
11. "BF_MODERNISTA / BATTLEFIELD 2042" — "CUSTOM"
12. "LD_TECHD" — "BUY"
13. "LD_PROXY-MONO" — "BUY"
14. "LD_ALBERTO" — "CUSTOM"
15. "LD_ALTERRA" — "BUY"
16. "LD_MONO_LINE" — "BUY"
17. "LD_PROXY-MONO" — "BUY"
18. "PS_PARTS & SERVICE / PRODUCTION COMPANY" — "CUSTOM"
19. "LD_TRIPOINT_MONO" — "BUY"
20. "LD_NO32" — "BUY"
21. "LD_TRIPOINT_MONO" — "BUY"
22. "LD_DYGN" — "BUY"
23. "LD_NEONTUBE" — "BUY"
24. "LD_FYRKANT" — "BUY"
25. "LD_ALBERTO" — "BUY"
26. "LD_MNLINE" — "CUSTOM"
27. "LD_ALTERRA" — "BUY"
28. "LD_SPENCERLOWELL" — "CUSTOM"
29. "LD_PROXY-MONO" — "BUY"
30. "LD_MATRIX" — "FREE"
31. "LD_NEONTUBE" — "BUY"
32. "LD_ALBERTO" — "NEW"
33. "LD_TECHD" — "NEW"
34. "LD_PEDEN+MUNK" — "CUSTOM"

Catatan: screenshot pertama menampilkan glyph merah muda pucat sangat besar (termasuk bentuk mirip "282") di atas latar hampir hitam, dengan tile "LD_TECHD" di kanan. Tidak ada harga, statistik, atau nama orang di homepage. Tidak ada H1, subtext, atau tombol hero konvensional.

### 7.2 /typefaces — 14 typeface (berurutan, beserta labelnya)

1. "LD_ALBERTO" — "BUY"
2. "LD_ALTERRA" — "BUY"
3. "LD_DYGN" — "BUY"
4. "LD_FYRKANT" — "BUY"
5. "LD_MATRIX" — "FREE"
6. "BF_MODERNISTA" — "CUSTOM"
7. "LD_MONO_LINE" — "BUY"
8. "LD_NEONTUBE" — "BUY"
9. "LD_NO32" — "BUY"
10. "LD_PEDEN+MUNK" — "CUSTOM"
11. "LD_PROXY-MONO" — "BUY"
12. "LD_SPENCERLOWELL" — "CUSTOM"
13. "LD_TECHD" — "BUY"
14. "LD_TRIPOINT_MONO" — "BUY"

Perbedaan label yang didokumentasikan (jangan diseragamkan): homepage menampilkan "LD_TECHD" — "NEW" dan "LD_PROXY-MONO" — "CUSTOM" di beberapa tempat, berbeda dengan label di /typefaces.

### 7.3 Halaman font individual

Tester yang bisa diedit: slider "SIZE" 200, slider "TRACKING" 0, "RESET", "Align Left" / "Align Center" / "Align Right", tombol "BUYING OPTIONS".

Section "GLYPH SET": "UPPERCASE", "EXTENDED UPPERCASE" / "UPPERCASE EXTENDED", "LOWERCASE", "NUMBERS", "SYMBOLS", "PUNCTUATION", dll. (daftar lengkap per kategori tidak tercatat verbatim — hanya nama-nama kategori di atas yang teramati).

Tiga blok pembelian (di setiap halaman font):

- "DESKTOP" — "NUMBER OF USERS" — opsi: 1, 2, 3, 5, 10, 15, 20, 30, 50, 75, 100, 150 — tombol "ADD TO CART"
- "WEB" — "PAGEVIEWS/PM" — opsi: 10K, 30K, 50K, 100K, 300K, 500K, 1M — tombol "ADD TO CART"
- "APPS & GAMES" — "MONTHLY USERS" — opsi: 10K, 30K, 50K, 100K, 300K, 500K, 1M — tombol "ADD TO CART"

Dropdown opsi lisensi menampilkan "CHOOSE AN OPTION" (atau "FREE" untuk LD_Matrix). Tidak ada opsi yang dipilih; tidak ada yang ditambahkan ke cart (cart tetap "0").

String contoh LD_Alberto: "CUBAN INSPIRED.", "ELEGANT SHAPES", "COLOMBIAN COFFEE", "LOTS OF SYMBOLS AND SHAPES", "REVOLUTION", "NUMBER SET".

String contoh LD_Matrix: "THE REPETITIVE SHAPES IN THE DESIGN CREATE A STRONG PATTERN.", "SCROLLING TYPE.", "RIBBONS", "NUMBER GRID", "RADIO MATRIX", "TYPE GRID".

Kata contoh LD_Techd: "NUMBERS", "AEROPLANE", "BOOT", "SAKA", "COUNTRIES", "BEETLE".

### 7.4 Halaman 404 situs

- Judul halaman: "Page Not Found — Nori Pantry 41"
- Heading: "UNFORTUNATELY THE PAGE YOU TRIED TO ACCESS WAS UNAVAILABLE."
- "THIS MIGHT BE BECAUSE:"
- Poin 1: "YOU MAY HAVE TYPED THE WEB ADDRESS INCORRECTLY. PLEASE CHECK THE ADDRESS AND SPELLING ENSURING THAT IT DOES NOT CONTAIN CAPITAL LETTERS OR SPACES."
- Poin 2: "IT IS POSSIBLE THAT THE PAGE YOU WERE LOOKING FOR MAY HAVE BEEN MOVED, UPDATED OR DELETED."
- "FOR INQUIRIES OR QUESTIONS, PLEASE EMAIL US AND WE CAN HELP YOU." — "EMAIL US" adalah link mailto ke hello@noripantry41.example (ejaan sesuai target link; JANGAN "diperbaiki" jadi lundqvistdallyn).

### 7.5 Footer (semua halaman)

Berurutan:

1. Daftar link typeface, ditampilkan dua kali berurutan, dipisah "/": "LD_ALBERTO / LD_ALTERRA / LD_DYGN / LD_FYRKANT / LD_MATRIX / BF_MODERNISTA / LD_MONO_LINE / LD_NEONTUBE / LD_NO32 / LD_PEDEN+MUNK / LD_PROXY-MONO / LD_SPENCERLOWELL / LD_TECHD / LD_TRIPOINT_MONO /" (berulang)
2. Heading "GET NEWS ABOUT OUR FONTS"
3. Textbox email dan tombol "Join"
4. "Nori Pantry 41 EXPERIMENTAL DISPLAY TYPE BY Nori Pantry 41 PART OF LUNDQVIST & DALLYN STUDIO" (dengan "LUNDQVIST & DALLYN" ter-link ke https://noripantry41.example)
5. "Nori Pantry 41 © 2026"
6. Tombol "UP UP UP UP UP UP"

Tidak ada nomor telepon dan tidak ada alamat email sebagai teks footer. Satu-satunya alamat email di situs ada di balik link "EMAIL US": hello@noripantry41.example — ejaan sesuai target link.

### 7.6 Halaman lisensi (/licenses)

- "THREE LICENSE TYPES" — "PICK ONE OF THREE LICENSES: DESKTOP, WEB AND APP/GAME."
- "01 — DESKTOP LICENSE"
- "02 — WEB LICENSE"
- "03 — APP/GAME LICENSE"
- "GENERAL", "MODIFICATIONS", "COPYRIGHT", "DISCLAIMER, TERMINATION AND WARRANTY"
- Lisensi unlimited: "FOR UNLIMITED LICENSING, EMAIL US FOR A CUSTOM QUOTE." Tidak ada harga untuk itu.
- Mengganti nama font: "WE'LL HELP YOU FOR A SMALL FEE" — tidak ada jumlah yang dinyatakan.

### 7.7 Harga (persis seperti tertulis)

- "FROM £30" — LD_Alberto, Desktop; "FROM £30" — LD_Alberto, Web; "FROM £30" — LD_Alberto, Apps & Games.
- "FROM £30" — LD_Techd, Desktop; "FROM £30" — LD_Techd, Web; "FROM £30" — LD_Techd, Apps & Games.
- "FREE" (tanpa mata uang) — LD_Matrix, Desktop, Web, dan Apps & Games (opsinya ditampilkan sebagai "Free" / "FREE" di ketiga blok).
- "FOR A SMALL FEE" — halaman lisensi, untuk mengganti nama font; tidak ada jumlah yang dinyatakan.
- "CUSTOM QUOTE" — halaman lisensi, lisensi unlimited; tidak ada jumlah yang dinyatakan.
- Tidak ada angka uang lain di homepage, /typefaces, /licenses, LD_Alberto, LD_Matrix, LD_Techd, atau halaman 404 mana pun. "£", "$", "€" juga hanya muncul sebagai karakter glyph di glyph set font, bukan sebagai harga. Tidak ada harga sale, pajak, shipping, atau total.
- Harga per-opsi yang persis (di atas lantai "FROM £30") tidak ditampilkan sampai opsi lisensi dipilih; tidak ada opsi yang dipilih.

### 7.8 Cookie banner / form

Cookie banner (ada di setiap halaman yang diamati, kanan bawah, tidak diklik). Teks persis:

"WE USE COOKIES TO GIVE YOU THE BEST EXPERIENCE OF USING THIS WEBSITE. BY CONTINUING TO USE THIS SITE, YOU ACCEPT OUR USE OF COOKIES. PLEASE READ OUR COOKIE POLICY FOR MORE INFORMATION."

Link: "COOKIE POLICY" (href /cookies). Tombol: "ACCEPT AND CLOSE". Tidak ada pop-up atau modal lain.

Form yang ada (tidak diisi):

(i) Form newsletter di footer setiap halaman — heading "GET NEWS ABOUT OUR FONTS", satu textbox email wajib (berlabel "email"), iframe security-challenge Cloudflare menampilkan "Verifying..." dengan link "Cloudflare", "Privacy", "Help", dan tombol "Join".
(ii) Di halaman font, tiga dropdown opsi lisensi ("CHOOSE AN OPTION", atau "FREE" untuk LD_Matrix) dengan tombol "ADD TO CART" — tidak ada opsi yang dipilih dan tidak ada yang ditambahkan ke cart (cart tetap "0").

Tidak ada form kontak, form sign-in, atau form checkout.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / preloader saat halaman dimuat | Load halaman | Tidak ada loading screen, spinner, atau preloader yang teramati; halaman langsung menampilkan konten | tidak tercatat | X |
| 2 | Carousel / auto-advance | Otomatis / waktu | Tidak ada carousel auto-advance yang teramati di homepage, /typefaces, /licenses, atau halaman font | tidak tercatat | X |
| 3 | Marquee / ticker berjalan | Otomatis | Nama font berulang (enam pengulangan per tile, "BUYING OPTIONS" berulang enam kali) adalah teks berulang statis, bukan marquee yang bergerak | tidak tercatat | X |
| 4 | Animated counter / angka menghitung naik | Scroll | Tidak ada counter atau statistik beranimasi yang teramati; tidak ada statistik di homepage | tidak tercatat | X |
| 5 | Scroll-reveal saat scroll manual | Scroll | Tidak ada gerakan scroll-reveal yang teramati saat loading atau scroll manual di homepage, /typefaces, /licenses, atau halaman font | tidak tercatat | X |
| 6 | Video autoplay / gerakan video | Otomatis | Tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun yang diamati; pencarian teks "video" di homepage tidak menghasilkan apa-apa | tidak tercatat | X |
| 7 | Animasi hover link nav ("TYPEFACES", "LICENSES", "CART") | Hover | Hover tidak diuji; tidak ada animasi hover yang teramati | tidak tercatat | B |
| 8 | Animasi hover tile mozaik homepage | Hover | Hover tidak diuji; tidak ada animasi hover yang teramati | 1s linear forwards (productTitleScroll — judul tile bergeser saat hover); banner marquee 2s linear forwards (productBannerScroll, saat hover) | B |
| 9 | Animasi hover tombol ("BUYING OPTIONS", "ADD TO CART", "Join", "UP UP UP UP UP UP") | Hover | Hover tidak diuji; tidak ada animasi hover yang teramati | 1s linear forwards (productTitleScroll — teks tombol bergeser saat hover; terpetakan untuk tombol ADD TO CART dan UP; tombol BUYING OPTIONS dan Join tidak terpetakan) | B |
| 10 | Kemunculan cookie banner | Load halaman | Banner ada di setiap halaman; animasi kemunculannya tidak teramati (tidak diklik) | tidak tercatat | B |
| 11 | Interaksi tester font (slider "SIZE"/"TRACKING", align, "RESET") | Klik / drag | Slider dan kontrol align tidak diuji; perilakunya tidak teramati | tidak tercatat | B |
| 12 | Dropdown opsi lisensi membuka / menutup | Klik | Dropdown tidak diklik; perilaku buka/tutup tidak teramati | tidak tercatat | B |
| 13 | Tombol "CART — 0" | Klik | Tidak diklik; perilaku setelah diklik tidak teramati | tidak tercatat | B |
| 14 | Pengiriman newsletter ("Join") dan challenge Cloudflare "Verifying..." | Klik / submit | Tidak dikirim; hasil challenge tidak teramati | 1s steps(12) infinite (newsletter-loader — loader pengiriman newsletter footer; durasi challenge Cloudflare tidak ada di CSS) | B |
| 15 | Tombol "UP UP UP UP UP UP" (back-to-top) | Klik | Tidak diklik; perilaku scroll ke atas tidak teramati | tidak tercatat | B |

Terdokumentasi: 0 gerakan. Belum teramati: 15 gerakan/elemen.

## 9. KOMPONEN & INTERAKSI

- Header/nav: link teks statis; perilaku klik link "TYPEFACES", "LICENSES", "CART" tidak terverifikasi (tidak diklik).
- Mozaik homepage: tile statis, nama berulang enam kali per tile; bukan carousel, bukan marquee.
- Tester font: slider "SIZE" 200, slider "TRACKING" 0, "RESET", "Align Left" / "Align Center" / "Align Right", tombol "BUYING OPTIONS" — semuanya tidak diuji.
- Dropdown lisensi + "ADD TO CART": tidak dipilih, tidak ditambahkan ke cart (cart tetap "0").
- Newsletter footer: textbox email wajib + tombol "Join" + challenge Cloudflare "Verifying..." — tidak dikirim.
- Cookie banner: teks + link "COOKIE POLICY" + tombol "ACCEPT AND CLOSE" — tidak diklik.
- Tombol "UP UP UP UP UP UP": tidak diklik.
- Tidak ada gerakan yang terlihat bergerak sama sekali (lihat §8A: V = 0).

## 10. ALUR

- Tidak ada alur form/keranjang/checkout yang teramati (tidak ada yang diisi, dibeli, atau dikirim).
- Alur yang teramati hanya navigasi baca: homepage → /typefaces → /licenses → halaman font individual → halaman 404 situs (via URL langsung).
- Alur newsletter "Join", challenge Cloudflare, pemilihan opsi lisensi, "ADD TO CART", dan "CART": tidak terverifikasi.

## 11. RESPONSIF

- Observasi hanya di viewport desktop (live browser desktop). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif generik (grid menyempit di layar kecil) sebagai pendekatan praktis; perilaku responsif asli tidak tercatat.

## 12. YANG TIDAK ADA

- Tidak ada H1, subtext, atau tombol hero konvensional di homepage.
- Tidak ada halaman /pricing, /about, /blog, /contact, /careers (semuanya 404 situs).
- Tidak ada nama plan, harga plan, billing toggle, atau free plan/trial.
- Tidak ada harga, statistik, atau nama orang di homepage.
- Tidak ada nomor telepon dan tidak ada alamat email sebagai teks footer.
- Tidak ada form kontak, form sign-in, atau form checkout.
- Tidak ada loader/preloader.
- Tidak ada elemen video, tombol play, autoplay, atau durasi video.
- Tidak ada pop-up atau modal lain selain cookie banner.
- Tidak ada carousel auto-advance, marquee, counter, atau gerakan scroll-reveal.
- Tidak ada gerakan yang teramati sama sekali (lihat §8A: V = 0).

## 13. YANG BELUM PASTI

- Layout mobile/tablet.
- Sign-in (tidak ada yang terlihat di situs).
- Link/kontrol yang tidak diklik, termasuk "TYPEFACES", "LICENSES", "CART", ke-14 link typeface footer, "COOKIE POLICY" (/cookies), "LUNDQVIST & DALLYN", "EMAIL US" (mailto), "UP" (back-to-top), slider/align tester font, "BUYING OPTIONS", dropdown lisensi, dan tombol "ADD TO CART".
- Harga per-opsi yang persis di atas "FROM £30".
- Pengiriman "Join" newsletter dan hasil challenge Cloudflare "Verifying...".
- Apakah halaman 404 mengembalikan HTTP 404 (hanya judul/heading "Page Not Found" yang teramati).
- Halaman apa pun yang tidak tercantum di atas; konten situs studio Lundqvist & Dallyn eksternal.
- Judul halaman persis untuk ld-alberto, ld-matrix, dan ld-techd.
- Nilai hex warna dan nama font persis (perkiraan visual, bukan nilai stylesheet).
- Isi lengkap tiap kategori "GLYPH SET" (hanya nama kategori yang teramati).
