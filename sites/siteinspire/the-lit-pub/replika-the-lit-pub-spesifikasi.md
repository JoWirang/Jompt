# Spesifikasi Replika — Currents Media East (Currents Media East)

- **URL:** currentsmediaeast.example (redirect ke currentsmediaeast.example)
- **JENIS SITUS:** Majalah sastra / penerbit (blog/media sastra + toko chapbook/buku)
- **Tanggal observasi:** Kamis, 26 November 2026, ~10:40–10:42 UTC (observasi visual live, desktop)
- **Catatan:** hex adalah perkiraan visual.

## 1. IDENTITAS

- **Nama situs:** Currents Media East
- **URL:** currentsmediaeast.example — redirect hanya dengan menambah www, ke currentsmediaeast.example
- **Jenis situs:** Majalah sastra / penerbit (site builder). Menerbitkan fiksi, puisi, creative nonfiction online secara rolling, dengan "Currents Media East Bios" (apa yang dilakukan penulis untuk menopang penulisannya) dan "Spotlight Bios".
- **Judul halaman homepage:** "Currents Media East"
- **Tanggal observasi:** Kamis, 26 November 2026, ~10:40–10:42 UTC
- **Tidak ada sign-in, pembelian, pengisian/pengiriman form, atau klik tombol cookie/consent selama observasi.**

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Home | currentsmediaeast.example | Nav header "HOME" |
| About | currentsmediaeast.example | Nav header "ABOUT" |
| Currents Media East Bios | (kategori, URL tidak terverifikasi) | Nav header "Currents Media East BIOS" |
| Interviews | (listing "Reviews & Interviews") | Nav header "INTERVIEWS" |
| Fiction | (kategori, URL tidak terverifikasi) | Nav header "FICTION" |
| Poetry | (kategori, URL tidak terverifikasi) | Nav header "POETRY" |
| Nonfiction | (kategori, URL tidak terverifikasi) | Nav header "NONFICTION" |
| Masthead | currentsmediaeast.example | Nav header "MASTHEAD" |
| Shop | currentsmediaeast.example | Nav header "SHOP" |
| Archive | (URL tidak terverifikasi) | Nav header "ARCHIVE" |
| Submit | (dicapai dari /contact dan tombol header "SUBMIT") | Tombol header "SUBMIT"; URL /contact menampilkan halaman Submit |
| Reviews & Interviews (listing blog) | currentsmediaeast.example | Menu header "INTERVIEWS"; juga tampil sebagai fallback |

Halaman yang TIDAK ADA sebagai halaman sendiri:

- **/pricing:** TIDAK ADA sebagai halaman pricing, dan TIDAK 404 atau redirect. URL tetap currentsmediaeast.example judul "Reviews & Interviews — Currents Media East", dan menampilkan listing blog Reviews & Interviews (konten yang sama seperti /blog dan /careers).
- **/blog:** BUKAN halaman blog live yang terpisah; tidak 404, tidak redirect. URL tetap currentsmediaeast.example judul "Reviews & Interviews — Currents Media East", menampilkan listing Reviews & Interviews yang sama seperti /pricing.
- **/careers:** TIDAK ADA halaman careers; tidak 404, tidak redirect. URL tetap currentsmediaeast.example judul "Reviews & Interviews — Currents Media East", menampilkan listing Reviews & Interviews yang sama. Tidak ada daftar pekerjaan dan tidak ada gaji.
- **/contact:** LIVE secara efektif, tanpa redirect. URL tetap currentsmediaeast.example judul "Submit — Currents Media East" — halaman ini adalah halaman Submit, bukan halaman kontak ber-form.
- **Halaman 404:** TIDAK ADA. Uji kontrol: URL omong kosong /thispagedoesnotexist123 juga tetap di URL-nya, berjudul "Reviews & Interviews — Currents Media East", dan menampilkan listing yang sama. Situs ini tampaknya TIDAK PUNYA halaman 404 dan menampilkan listing blog ini sebagai fallback untuk slug yang tidak dikenal/pendek. Tidak ada heading/teks 404 yang persis yang teramati di mana pun.

## 3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Bar header, hero (gambar hitam besar), area footer hitam besar |
| Abu-abu (huruf hero) | #9A9A9A | Teks "Currents Media East" di hero |
| Kuning (bulan sabit / bookmark) | #F2C230 | Bulan sabit kuning di huruf "O" hero, bookmark kuning sebelum "", logo bulan sabit kuning di header |
| Teal | #2A9D8F | Tombol pill "SUBMIT" di kanan atas header |
| Putih | #FFFFFF | Latar konten utama, teks tombol SUBMIT |
| Abu-abu gelap (teks isi) | #333333 | Teks isi |
| Abu-abu muda (garis/pemisah) | #E5E5E5 | Garis pemisah antar-section |

## 4. TIPOGRAFI

- **Font display / judul:** Sans-serif tebal, huruf kapital semua untuk heading section ("Currents Media East Definition", "Interviews", "Fiction", "Poetry", "Nonfiction", "SUBSCRIBE FOR UPDATES").
- **Font isi:** Sans-serif regular untuk teks isi dan bio.
- **Font nav header:** Sans-serif, huruf kapital semua, ukuran kecil ("HOME", "ABOUT", "Currents Media East BIOS", dst.).
- **Berat:** Judul tebal (bold, teramati); isi regular; nav medium (teramati).
- **Alignment:** Heading section rata kiri; hero berupa gambar (teks di dalam gambar); newsletter rata kiri.
- **Tidak ada H1 teks di homepage** — hero adalah gambar, bukan teks HTML.

## 5. LAYOUT UMUM

- Header satu baris: bar hitam penuh lebar, logo bulan sabit kuning di kiri, nav di tengah/kanan, tombol pill teal "SUBMIT" di kanan atas.
- Konten utama container putih, lebar maksimum kira-kira lebar desktop standar, padding sisi.
- Section bertumpuk vertikal dari atas ke bawah; kartu bergambar dalam grid (2–4 kolom di desktop, perkiraan visual).
- Footer: ikon sosial (three social) di atas area hitam besar; di area hitam besar, teks "Powered by site builder".
- Radius sudut: tombol SUBMIT pill (membulat penuh); kartu dan field nyaris tanpa radius (perkiraan visual).
- Tidak ada sidebar.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Header (bar hitam + nav + tombol SUBMIT)
2. Hero — gambar hitam besar "Currents Media East"
3. "Currents Media East Definition" — definisi + empat bio unggulan + link "SUBMIT TO Currents Media East"
4. Grid Issue 3 / karya unggulan (kartu bergambar)
5. "Interviews" — kartu wawancara
6. "Fiction" — kartu bergambar berlabel hitungan cerita
7. "Poetry" — kartu berlabel hitungan puisi
8. "Nonfiction" — kartu berlabel hitungan esai
9. Blok newsletter — "SUBSCRIBE FOR UPDATES"
10. Footer — ikon sosial + "Powered by site builder"

### 6.2 /about

1. Header
2. "MISSION STATEMENT"
3. "SUBMISSION GUIDELINES"
4. "Currents Media East FAQ"
5. "POLICIES"
6. "Currents Media East (RE)LAUNCH STATEMENT"
7. "WHAT ABOUT THE OLD CURRENTS PRESS?"
8. "CURRENTS PRESS HISTORY"
9. "CURRENTS PRESS LAUNCHED IN JUNE OF 2011"
10. Carousel buku (label "QUICK VIEW" / "SOLD OUT", kontrol "Previous" / "Next")
11. Footer

### 6.3 /shop

1. Header
2. Grid 9 chapbook/buku (nama, judul, harga, penanda "Sold out" bila ada)
3. Footer

### 6.4 /masthead

1. Header
2. "FOUNDER & PUBLISHER"
3. "BOARD OF ADVISORS"
4. "EDITORS"
5. "CURRENTS PRESS CONTRIBUTORS"
6. "Currents Media East CONTRIBUTORS (since 2023)"
7. Footer

### 6.5 /submit (judul "Submit — Currents Media East", URL /contact)

1. Header
2. Heading "Submit to Currents Media East"
3. Teks contributor (the submissions portal) + email
4. Footer

### 6.6 Listing "Reviews & Interviews" (/blog, /pricing, /careers, dan slug tak dikenal)

1. Header
2. Listing blog "Reviews & Interviews"
3. Footer

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Bar hitam, logo bulan sabit kuning di kiri.
- Nav berurutan: "HOME", "ABOUT", "Currents Media East BIOS", "INTERVIEWS", "FICTION", "POETRY", "NONFICTION", "MASTHEAD", "SHOP", "ARCHIVE".
- Tombol pill teal "SUBMIT" di kanan atas.
- Tidak ada kolom pencarian, keranjang, atau ikon akun yang teramati.

### 7.2 Hero homepage

- Tidak ada H1 teks: hero adalah gambar hitam besar bertuliskan "Currents Media East" (huruf abu-abu, bulan kuning di huruf "O", bookmark kuning sebelum "").
- Tidak ada subtext hero atau tombol hero yang terlihat dalam teks.

### 7.3 "Currents Media East Definition" (homepage)

- Judul: "Currents Media East Definition"
- Teks: "The work you do outside of your writing."
- Empat bio unggulan dengan link "READ MORE":
  - "Fiction" — Pell Harrow
  - "Creative Nonfiction" — Arlo Cendre
  - "Interviews" — Mara Quill
  - "Poetry" — Lionel Marsh
- Tombol/link: "SUBMIT TO Currents Media East"

### 7.4 Grid Issue 3 / karya unggulan (homepage)

- Grid yang di konten halaman diberi judul Issue 3 / karya unggulan, dengan kartu bergambar termasuk:
  - "Pell Harrow THE LOWER THIRD"
  - "Arlo Cendre THE HYMN OF HILLARY ANN"
  - "Mara Quill WILD MOUSE"
  - "Lionel Marsh THE NARROW PLACE"
  - "Cass Orwin THE WOMB"
  - "Lorne Bridley" (judul di gambar)
- Sebagian besar teks kartu ada di dalam gambar, jadi hanya heading/hitungan di atas yang terbaca sebagai teks halaman.

### 7.5 "Interviews" (homepage)

- Judul: "Interviews"
- Kartu termasuk:
  - "Karis Fallow 7 QUESTIONS"
  - "Marcel Ruell" ("MARCEL RUELL WENT BACK TO SCHOOL…")
  - "Oma Ansel" ("SOME WOMEN WHO STOP DRESSING UP")
  - "Sophie Junip" ("SOPHIE JUNIP IS A BARTENDER AND COAT CHECK GIRL…")

### 7.6 "Fiction" (homepage)

- Judul: "Fiction"
- Kartu bergambar berlabel "5 STORIES" / "9 STORIES" (hitungan seperti yang ditampilkan di kartu).

### 7.7 "Poetry" (homepage)

- Judul: "Poetry"
- Kartu berlabel "4 POEMS" / "3 POEMS".

### 7.8 "Nonfiction" (homepage)

- Judul: "Nonfiction"
- Kartu berlabel "4 ESSAYS" / hitungan serupa.

### 7.9 Blok newsletter (homepage)

- Heading: "SUBSCRIBE FOR UPDATES"
- Field: "Email Address"
- Tombol: "SIGN UP"
- Form tidak diisi saat observasi.

### 7.10 Footer (semua halaman)

- Ikon social, social, dan social (tanpa label/link teks yang ditampilkan).
- Di area hitam besar: "Powered by site builder".
- Tidak ada link navigasi footer, email, nomor telepon, atau baris copyright/tanggal yang terlihat.
- Area hitam besar di bawah ikon sosial tampak kosong di screenshot.

### 7.11 /about — isi

- Heading: "MISSION STATEMENT", "SUBMISSION GUIDELINES", "Currents Media East FAQ", "POLICIES", "Currents Media East (RE)LAUNCH STATEMENT", "WHAT ABOUT THE OLD CURRENTS PRESS?", "CURRENTS PRESS HISTORY", "CURRENTS PRESS LAUNCHED IN JUNE OF 2011".
- Menyatakan Currents Press di-relaunch sebagai Currents Media East pada Juni 2023 oleh Ada Sorrel, Celia Fenn, dan Bram Coyle, mengambil alih dari pendiri Mara Quill; Currents Press didirikan 2011.
- Batas submission diringkas: fiksi sebaiknya 250–3.000 kata (sampai 6.000 kata yang menonjol); creative nonfiction idealnya 500–3.000 kata; puisi sampai 5 halaman; "NOTE: We are currently closed for poetry submissions."
- FAQ termasuk "When do you publish? Whenever we have time between gigs (on a rolling basis)."
- "Do I have to pay to submit? No!"
- "Do you pay? At this time, we cannot offer payment to writers as we ourselves are volunteers."
- "Is Currents Press Still Publishing Books? Currents Press is not currently considering a return to publishing books."
- "Currents Press is not currently considering a return to publishing books"
- /about juga menyebut "The Dry Season" (2012) karya Milo Harte di antara chapbook.
- Carousel buku dengan label "QUICK VIEW" / "SOLD OUT" dan kontrol "Previous" / "Next" (tidak diklik).

### 7.12 /shop — isi (9 chapbook/buku, harga persis seperti tertulis)

- "Amelie Brand's THE NINTH STAIR — $8.00"
- "Kate Finch's TOGETHER WE CAN MEND IT — $16.95"
- "Liza Shard's THE SHAPE OF GREY — $14.95 — Sold out"
- "Lena Barrow's LETTERS TO THE TIDE — $14.95 — Sold out"
- "Justus Arden's DAKOTAS — $16.95"
- "Cait Hollis's 17 MONTHS — $8.00 — Sold out"
- "Scot Garrow's AMERICAN NOCTURNES — $12.00 — Sold out"
- "Ben Sable's & Erin Mallow's OLOTLAN — $12.00 — Sold out"
- "J.A. Tolland's IN LOVE WITH A LANTERN — $8.00 — Sold out"
- Hanya dua pertama dan DAKOTAS yang tidak ditandai sold out di halaman Shop.

### 7.13 /masthead — isi

- "FOUNDER & PUBLISHER — Mara Quill"
- "BOARD OF ADVISORS — Kira Dale, Dana Thorne, Clara Vey, Joan Lark"
- "EDITORS — Nonfiction: Ada Sorrel; Fiction: Bram Coyle and Wendell Stroud; Poetry: Celia Fenn"
- Plus daftar nama panjang "CURRENTS PRESS CONTRIBUTORS" dan "Currents Media East CONTRIBUTORS (since 2023)".
- Tidak ada lowongan, peran, atau bayaran.

### 7.14 /submit (URL /contact) — isi

- Heading: "Submit to Currents Media East"
- Teks: "If you’d like to become a contributor, please use the submissions portal."
- Teks: "You can also reach us at hello@currentsmediaeast.example for all other inquiries."
- TIDAK ADA form kontak di halaman ini — tidak ada field form sama sekali.

### 7.15 Listing "Reviews & Interviews" (/blog, /pricing, /careers, slug tak dikenal)

- Judul halaman: "Reviews & Interviews — Currents Media East"
- Menampilkan listing blog Reviews & Interviews (konten yang sama seperti /blog dan /careers).
- Tidak ada nama plan, harga, billing toggle, free plan, atau trial di mana pun di situ.
- Isi lengkap listing di luar entri pertamanya tidak terverifikasi.

## 8. KOMPONEN & INTERAKSI

- **Navigasi header:** Link teks; perilaku hover tidak diuji; halaman yang dibuka (Home, About, Masthead, Shop, Submit, listing) tampil langsung tanpa redirect (kecuali redirect www di homepage).
- **Hero:** Gambar statis; tidak ada tombol hero.
- **Kartu bergambar:** Teks kartu sebagian besar ada di dalam gambar; link "READ MORE" tidak diklik.
- **Carousel buku /about:** Kontrol "Previous" / "Next" ada; auto-advance tidak teramati; kontrol tidak diklik.
- **Label "QUICK VIEW" / "SOLD OUT":** Label pada kartu buku carousel /about dan produk Shop; "QUICK VIEW" tidak diklik.
- **Form newsletter:** Satu field "Email Address" + tombol "SIGN UP"; tidak diisi atau dikirim saat observasi.
- **Footer sosial:** Ikon three social; tidak diklik.
- **Fallback slug tak dikenal:** Menampilkan listing "Reviews & Interviews", BUKAN halaman 404.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel buku /about — kontrol "Previous" / "Next" | Klik "Previous" / "Next" | Kontrol ada di halaman /about, tetapi tidak diklik; perilaku geser dan durasinya tidak terverifikasi | 500ms ease-in-out (gallery-image-enter/exit — .product-gallery-slides-item, data-gallery-design=carousel, CSS) | B |
| 2 | "QUICK VIEW" pada kartu buku | Klik "QUICK VIEW" | Label/kontrol ada, tetapi tidak diklik; perilaku dan tampilannya tidak terverifikasi | tidak tercatat | B |
| 3 | Pengiriman newsletter "SIGN UP" | Submit form newsletter | Form tidak diisi atau dikirim saat observasi; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 4 | Perilaku mobile / responsif | Ubah ukuran layar | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 5 | Efek hover (tautan, tombol, kartu) | Hover | Tidak ada efek hover yang diuji saat observasi | tidak tercatat | B |
| 6 | Carousel auto-advance | Otomatis saat halaman dimuat | Tidak ada carousel auto-advance yang teramati di homepage atau halaman mana pun | tidak tercatat | X |
| 7 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 8 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 9 | Animasi scroll-reveal | Scroll halaman | Tidak ada animasi scroll-reveal yang teramati saat loading dan scrolling homepage | tidak tercatat | X |
| 10 | Video autoplay / pemutar video | — | Tidak ada elemen video, video player, tombol play, video autoplay, atau durasi di homepage atau halaman mana pun yang diperiksa | tidak tercatat | X |
| 11 | Loader / preloader | Load halaman | Tidak ada loading screen, spinner, atau preloader yang teramati di homepage atau halaman mana pun yang diperiksa; halaman dimuat langsung ke konten | tidak tercatat | X |
| 12 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie/consent banner, pop-up, atau modal yang teramati di homepage atau halaman mana pun yang diperiksa | tidak tercatat | X |
| 13 | Halaman 404 | URL slug tak dikenal | Tidak ada halaman 404; slug tak dikenal menampilkan listing "Reviews & Interviews" sebagai fallback | tidak tercatat | X |

Terdokumentasi: 0 gerakan. Belum teramati: 13 gerakan/elemen.

## 9. ALUR

1. **Kunjungan homepage:** header → hero gambar → "Currents Media East Definition" + bio → grid Issue 3 → Interviews → Fiction → Poetry → Nonfiction → newsletter → footer.
2. **Navigasi header:** HOME → homepage; ABOUT → /about; INTERVIEWS → listing "Reviews & Interviews"; MASTHEAD → /masthead; SHOP → /shop; SUBMIT → halaman Submit; Currents Media East BIOS / FICTION / POETRY / NONFICTION / ARCHIVE → kategori yang tidak dibuka saat observasi.
3. **Submit:** tombol header "SUBMIT" atau /contact → halaman "Submit to Currents Media East" → teks the submissions portal + email hello@currentsmediaeast.example; tidak ada form.
4. **Shop:** /shop → grid 9 buku dengan harga; produk individual/checkout tidak dibuka.
5. **Slug tak dikenal / /pricing / /blog / /careers:** URL tetap, judul "Reviews & Interviews — Currents Media East", tampil listing "Reviews & Interviews" — BUKAN 404.
6. **Newsletter:** isi "Email Address" → "SIGN UP" (tidak diisi/dikirim saat observasi).

## 10. RESPONSIF

- Observasi hanya viewport desktop.
- Layout mobile/responsif BELUM terverifikasi — jangan ditebak; replika memakai CSS responsif generik (grid menumpuk di layar sempit) sebagai pilihan replika, bukan sebagai fakta teramati.
- Perilaku header saat scroll tidak terverifikasi.

## 11. YANG TIDAK ADA

- Tidak ada H1 teks di homepage (hero adalah gambar).
- Tidak ada subtext hero atau tombol hero.
- Tidak ada halaman pricing/plan, billing toggle, free plan, atau trial.
- Tidak ada halaman careers, daftar pekerjaan, atau gaji.
- Tidak ada form kontak di /contact (halaman Submit tanpa form).
- Tidak ada form sign-in.
- Tidak ada halaman 404.
- Tidak ada loader / preloader.
- Tidak ada cookie banner / pop-up / modal.
- Tidak ada elemen video, video player, atau autoplay.
- Tidak ada marquee, animated counter, atau scroll-reveal.
- Tidak ada biaya submission ("Do I have to pay to submit? No!") dan tidak ada pembayaran penulis ("we cannot offer payment to writers").
- Tidak ada harga langganan.
- Tidak ada link navigasi footer, email, nomor telepon, atau baris copyright/tanggal di footer yang terlihat.
- Tidak ada kolom pencarian, keranjang, atau ikon akun di header.

## 12. YANG BELUM PASTI

- Layout mobile/responsif.
- Sign-in (tidak dicoba).
- Link/kontrol apa pun yang tidak diklik, termasuk semua link nav header kecuali halaman yang dibuka, semua link "READ MORE", "SUBMIT TO Currents Media East", link "the submissions portal", ikon sosial, kontrol "QUICK VIEW" / carousel "Previous" / "Next", dan produk Shop individual/checkout.
- Pengiriman "SIGN UP" newsletter.
- Halaman Archive dan kategori Currents Media East Bios/Fiction/Poetry/Nonfiction di luar kartu homepage-nya.
- Isi lengkap listing Reviews & Interviews di luar entri pertamanya.
- Apakah item "Sold out" Shop bisa dibeli di tempat lain.
- Halaman apa pun di bawah lipatan yang tidak di-scroll di /pricing, /blog, dan /careers (ketiganya menampilkan listing yang sama).
- Hex warna adalah perkiraan visual, bukan nilai dari stylesheet; font tidak terverifikasi dari stylesheet.
- Teks lengkap tiap kartu yang ada di dalam gambar (hanya heading/hitungan yang terbaca sebagai teks halaman).
- Daftar nama lengkap "CURRENTS PRESS CONTRIBUTORS" dan "Currents Media East CONTRIBUTORS (since 2023)" di /masthead (hanya sebagian nama yang tercatat).
- Isi lengkap tiap heading /about di luar ringkasan dan kutipan yang tercatat di §7.11.
