# Spesifikasi — Lumen Craft West - cure (batch 243, #1211)

Situs: https://lumencraftwest.example → https://lumencraftwest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://lumencraftwest.example redirect ke https://lumencraftwest.example — judul "Lumen Craft West Official Site".
- Header fixed di atas (logo script "Lumen Craft West" turquoise, navigasi "HOME NEWS LIVE MEDIA MUSIC BIO VIDEO GOODS CONTACT APP EN", ikon sosial X, photo app, video platform, music store, streaming app, streaming app 2); tombol panah atas melingkar teal di kanan bawah footer.
- Hero: latar hitam, wordmark script "Lumen Craft West" besar warna turquoise di kanan tengah-bawah; tidak ada headline, sub-copy, foto, atau teks lain di hero.
- H1 beranda: TIDAK ADA.
- Bagian beranda (level heading tidak dinyatakan di listing): NEWS, LIVE, MEDIA, MUSIC, BIO, GOODS, VIDEO.
- MUSIC: carousel 5 rilisan, pagination "1 2 3 4 5", kontrol "‹" / "›" — nama rilisan tidak terbaca, tidak dibangun.
- VIDEO: 3 thumbnail video video platform ("Lumen Craft West - TIRED (Official Music Video)", "Lumen Craft West - Not AI (Official Music Video)", "Lumen Craft West - 今夜 (Official Music Video)").
- Footer: hanya "© Lumen Craft West"; tidak ada email, telepon, atau alamat.
- Jumlah video dan iframe dari listing halaman: 0 video, 2 iframe di atas (setelah Home/reload); 4 iframe di HTML mentah.
- /pricing, /blog, /careers: halaman 404 (H1 "404", teks "Page not found.").
- /about: TIDAK ADA H1 (halaman BIOGRAPHY, foto potret besar Lumen Craft West).
- /contact: DUA H1 ("CONTACT" + "株式会社ルーメン"), H4 "お問い合わせ先", tautan https://lumencraftwest.example formulir (お名前, メール, 件名, メッセージ, tombol 送信する).

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero hitam + wordmark "Lumen Craft West" + bagian NEWS / LIVE / MEDIA / MUSIC / BIO / GOODS / VIDEO + footer "© Lumen Craft West").
- `pricing.html` — halaman 404 (H1 "404" + "Page not found.").
- `about.html` — halaman BIOGRAPHY tanpa H1 (panel foto potret + panel catatan).
- `blog.html` — halaman 404 (H1 "404" + "Page not found.").
- `contact.html` — halaman CONTACT (H1 "CONTACT" + H4 "お問い合わせ先" + H1 "株式会社ルーメン" + tautan Lumen Craft West + formulir).
- `careers.html` — halaman 404 (H1 "404" + "Page not found.").
- `style.css` — gaya (latar hitam; aksen #00d0bc / #21ccbc; token terukur dari terminal).
- `script.js` — catatan + tombol ke atas + pager carousel MUSIC manual.

## §3 Homepage
- Atas seperti SEEN: latar hitam; header fixed; wordmark script "Lumen Craft West" besar warna turquoise di kanan tengah-bawah area hero. Tidak ada headline, sub-copy, foto, atau teks lain yang SEEN di hero sebelum atau sesudah reload — area hero selebihnya hitam.
- H1: TIDAK ADA. Tidak ada H1 yang SEEN dan tidak ada H1 yang muncul di listing halaman beranda.
- Ringkasan: NEWS berisi pengumuman bertanggal dengan judul Jepang, termasuk item 2026.11.26; LIVE berisi daftar tanggal tur, venue, dan status tiket, termasuk item sold-out; MEDIA berisi penampilan TV dan radio bertanggal; MUSIC adalah carousel rilisan; VIDEO adalah embed video musik video platform; heading BIO dan GOODS SEEN saat scrolling tetapi tidak ada sub-copy yang terbaca untuk keduanya.
- Heading dalam urutan halaman, seperti SEEN saat scrolling: NEWS, LIVE, MEDIA, MUSIC, BIO, GOODS, VIDEO. Level tidak dinyatakan di listing beranda — tidak ada level yang diklaim. "NEWS", "LIVE", "MEDIA", "MUSIC", dan "VIDEO" juga muncul di tampilan teks halaman, dalam urutan itu; BIO dan GOODS SEEN secara visual tetapi tidak muncul di tampilan teks.
- Produk/layanan: rilisan MUSIC dalam carousel (5 item, pagination "1 2 3 4 5" dan kontrol "‹" / "›" SEEN) dan bagian GOODS SEEN saat scrolling. Nama produk/rilisan persis: tidak ada yang terbaca di screenshot dan tidak ada yang dinamai di listing, sehingga tidak ada nama yang dibangun. Harga: tidak ada.
- Testimoni: tidak ada.
- Footer: string persis "© Lumen Craft West"; tidak ada email, telepon, atau alamat. Footer mengulangi navigasi dan ikon sosial.
- Area kosong: area carousel MUSIC sebagian besar hitam/kosong pada satu posisi scroll (4 gambar pending); area kosong hitam besar antara tautan "VIEW MORE" VIDEO dan footer (3 gambar pending pada ukuran 0×0); hero tetap sebagian besar hitam di atas.

## §4 Sub-halaman
- /pricing: H1 "404" (level=1, SEEN); teks "Page not found." SEEN. Tidak ada fakta pricing; halaman ini halaman 404, bukan halaman pricing.
- /about: H1 TIDAK ADA — tidak ada heading yang SEEN di atas dan tidak ada yang muncul di listing. Foto potret besar Lumen Craft West (pria bersetelan terang dan kacamata hitam dengan latar dinding merah) memenuhi bagian atas; item navigasi "BIO" disorot; judul tab "BIOGRAPHY - Lumen Craft West Official Site".
- /blog: H1 "404" (level=1, SEEN); teks "Page not found." SEEN. Tidak ada fakta blog; halaman ini halaman 404.
- /contact: H1 "CONTACT" (level=1, SEEN); heading "お問い合わせ先" (level=4, SEEN); H1 kedua "株式会社ルーメン" (SEEN). Tautan "https://lumencraftwest.example" SEEN; formulir dengan field "お名前", "メール", "件名", "メッセージ" dan tombol "送信する" SEEN. Tidak ada alamat email, nomor telepon, atau alamat pos yang SEEN di atas.
- /careers: H1 "404" (level=1, SEEN); teks "Page not found." SEEN. Tidak ada fakta karier; halaman ini halaman 404.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 2 di listing (di atas, setelah Home/reload); 4 di HTML mentah (3 embed video platform + 1 iframe tag ad network 1×1). Gambar: 39 `<img>` di HTML mentah.
- Animasi teramati browser: tidak ada yang diamati di screenshot diam. Titik-titik dan panah carousel SEEN, tetapi tidak ada pergantian slide atau animasi yang disaksikan dan tidak ada durasi yang diklaim.
- Kegagalan: area carousel MUSIC sebagian besar hitam/kosong pada satu posisi scroll (4 gambar pending); area kosong hitam besar antara "VIEW MORE" VIDEO dan footer (3 gambar pending 0×0); hero sebagian besar hitam. Pada retry /blog dan /careers, browser melaporkan 13 gambar sebagai tidak tersedia pada saat sampling, meskipun halaman 404 yang sama dan ikon header/footer masih terlihat; hasil 404 tidak berubah.
- Varian setelah reload: tidak ada perubahan yang terlihat — URL, judul, dan bagian atas yang sama, dengan hero hitam yang sama dan wordmark "Lumen Craft West" besar yang sama.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: aksen #00d0bc (judul bagian, pager aktif, tombol panah atas) dan #21ccbc (hover, logo); latar #000000; teks #ffffff; teks redup #9b9b9b (tema).
- Font: tidak tercatat di CSS yang diambil (satu-satunya font-family di CSS adalah "initial"); wordmark dibangun dengan font script sistem (cursive).

## §7 Animasi — ringkasan
- Keyframes di CSS (1): themifyAnimatedBG (siklus warna latar #33baab → #e33b9e → #4961d7 → #2ea85c → #2bb8ed → #dd5135).
- Durasi terukur: themifyAnimatedBG 30000ms infinite alternate; transisi .2s (opacity #headerwrap; hover warna .live-header h5); carousel bxSlider ×3 auto: true, controls: false, moveSlides: 1 — tanpa nilai speed/pause di init JS, interval tidak tercatat.
- Easing: tidak ada kata kunci easing di CSS (transisi .2s tanpa easing → default ease).
- prefers-reduced-motion: TIDAK ADA di CSS (0 penyebutan).
- Header: tidak ada aturan position di CSS — header fixed teramati di browser; kelas fixed-header di-toggle JS di situs asli; build menempelkannya fixed di atas mengikuti observasi browser.
- Iframe mentah: 3 embed video platform (id-1, id-2, id-3) + 1 iframe tag ad network (tracking pixel host, 1×1) — embed dibangun sebagai panel berlabel, bukan iframe nyata.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (fixed) | tidak tercatat (header fixed teramati di browser; tidak ada aturan position di CSS, kelas fixed-header JS-driven) | tidak tercatat | Belum terverifikasi |
| 2 | Carousel banner (bxSlider, auto) | tidak tercatat (bxSlider auto: true; nilai speed/pause tidak ada di init JS) | tidak tercatat | Belum terverifikasi |
| 3 | Carousel MUSIC (bxSlider, auto) | tidak tercatat (bxSlider auto: true; nilai speed/pause tidak ada di init JS) | tidak tercatat | Belum terverifikasi |
| 4 | Carousel VIDEO (bxSlider, auto) | tidak tercatat (bxSlider auto: true; nilai speed/pause tidak ada di init JS) | tidak tercatat | Belum terverifikasi |
| 5 | Animasi latar themifyAnimatedBG | 30 detik (themifyAnimatedBG 30000ms infinite alternate, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 6 | Transisi opacity header (#headerwrap) | 0,2 detik (transition .2s, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 7 | Transisi hover .live-header h5 | 0,2 detik (transition .2s, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 4 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 10/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 2 di listing (di atas); 4 di HTML mentah (3 video platform + 1 tag ad network 1×1). Gambar: 39 `<img>` di HTML mentah.
- Area kosong: carousel MUSIC hitam/kosong di satu posisi (4 gambar pending); area hitam besar antara "VIEW MORE" dan footer (3 gambar pending 0×0); hero sebagian besar hitam.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- H1 mentah beranda ×0 — sama dengan listing browser (TIDAK ADA H1).
- Raw vs browser — /about: H1 mentah ×1 ("BIOGRAPHY") vs listing NONE (tidak ada heading yang SEEN di atas dan tidak ada yang muncul di listing) — build mengikuti listing browser (tanpa H1), menunggu tim.
- Raw vs browser — iframe: 4 `<iframe>` di HTML mentah (3 embed video platform + 1 tag ad network 1×1) vs 2 di listing browser (di atas, setelah Home/reload) — embed dibangun sebagai panel berlabel, bukan iframe nyata.
- Raw vs browser — header: tidak ada aturan position untuk header di CSS; build menempelkannya fixed di atas mengikuti observasi browser.
- Homepage redirect ke /wp/ — build memakai konten halaman itu untuk beranda.
- Level heading beranda (NEWS, LIVE, MEDIA, MUSIC, BIO, GOODS, VIDEO) tidak dinyatakan di listing — tidak ada level yang diklaim; build memakai h2 sebagai judul bagian.
- Nama rilisan MUSIC dan produk GOODS tidak terbaca di observasi — tidak dibangun; slide carousel MUSIC dibangun tanpa nama.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
