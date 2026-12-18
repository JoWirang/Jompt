# Spesifikasi Replika — Tomasz Novak North

- URL: https://tomasznovaknorth.example (redirect ke https://tomasznovaknorth.example)
- JENIS SITUS: Company profile / portofolio agensi branding (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026, ~10:40–10:43 UTC (observasi visual live desktop Agot)
- Catatan: hex adalah perkiraan visual.

## 1. IDENTITAS

- Nama situs: Tomasz Novak North
- URL: https://tomasznovaknorth.example — URL awal redirect ke https://tomasznovaknorth.example
- Judul halaman homepage: "Tomasz Novak North"
- Jenis situs: Agensi branding / desain (company profile dan portofolio, banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026, ~10:40–10:43 UTC
- Deskripsi singkat: Tomasz Novak North is a design and branding agency. Founded in 1996, we remain independent in ownership and spirit.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang diamati:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://tomasznovaknorth.example | URL langsung / logo |
| Us | https://tomasznovaknorth.example | Nav kiri "Us" |
| Work | https://tomasznovaknorth.example | Nav kiri "Work" |
| Heritage | https://tomasznovaknorth.example | Nav kiri "Heritage" |
| Contact | https://tomasznovaknorth.example | Nav kiri "Contact" |
| Page Not Found (404) | — (template 404) | URL yang tidak ada |

URL yang diperiksa dan hasilnya:

| URL yang dicoba | Hasil |
|---|---|
| /pricing | 404 — URL tetap di /pricing, judul "Page Not Found - Tomasz Novak North", H1 "The page you were looking for doesn't exist." |
| /about | 404 — sama seperti /pricing |
| /blog | 404 — sama seperti /pricing |
| /contact | LIVE — URL menjadi https://tomasznovaknorth.example (trailing slash ditambahkan), judul "Contact - Tomasz Novak North" |
| /careers | 404 — sama seperti /pricing |

Padanan:

- About → "Us", live di https://tomasznovaknorth.example judul "Us - Tomasz Novak North".
- Blog → tidak ditemukan; halaman arsip/sejarah terdekat adalah "Heritage", https://tomasznovaknorth.example
- Careers → tidak ada halaman atau daftar khusus; halaman Contact adalah satu-satunya rute careers.
- Pricing/layanan → tidak ada halaman layanan/harga di nav atau footer; layanan hanya dideskripsikan dalam prosa di /us/; enquiry lewat halaman Contact / "hello@tomasznovaknorth.example".

Hierarki: homepage sebagai induk; Us, Work, Heritage, dan Contact sebagai halaman tingkat yang sama yang dicapai dari nav vertikal kiri yang sama di setiap halaman.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman |
| Hitam / abu-abu sangat gelap | #1A1A1A | Teks utama |
| Abu-abu gelap | #333333 | Teks sekunder |
| Abu-abu muda | #E8E8E8 | Panel besar "404"; placeholder gambar sebelum dimuat (persegi panjang abu-abu muda polos) |
| Abu-abu menengah | #CCCCCC | Garis pemisah / elemen netral |
| Merah (aksen) | #D9232E | Wordmark/logo "Tomasz Novak North", kata "Tomasz Novak North" pada H1 homepage, lingkaran merah berlabel "1998" di Heritage |
| Warna-warni ilustrasi | beragam | Gambar slide "London Live" (peta London ilustrasi warna-warni) dan gambar-gambar karya di Work/Heritage |

## 4. TIPOGRAFI

- Font display / judul: sans-serif grotesque, berat regular–medium (teramati), ukuran besar untuk H1 homepage.
- Font isi: sans-serif, berat regular, ukuran isi normal, rata kiri.
- Kata "Tomasz Novak North" pada H1 homepage berwarna merah; sisa H1 berwarna gelap.
- Nav vertikal kiri: teks sans-serif, ukuran kecil–sedang, rata kiri.
- Footer: teks sans-serif ukuran kecil, rata kiri.
- Tidak ada font serif atau mono yang teramati.
- Berat font tidak ditebak di luar yang teramati; tidak ada extra-bold yang teramati.

## 5. LAYOUT UMUM

- Layout: nav vertikal di sisi kiri; konten utama di sebelah kanan nav.
- Header: wordmark/logo merah "Tomasz Novak North" di atas tengah/kiri; nav vertikal kiri di bawahnya, berurutan: "Us", "Work", "Heritage", "Contact".
- Tidak ada kotak search, tombol CTA, atau item header lain.
- Konten homepage: baris intro di atas, slideshow full-width di bawahnya, footer langsung di bawah slideshow.
- Halaman pendek: homepage tidak menampilkan section lebih lanjut saat scrolling.
- Footer yang sama muncul di setiap halaman yang diamati.
- Radius sudut: 0 (teramati, tampilan datar, tanpa sudut membulat yang menonjol).
- Bayangan: tidak ada bayangan yang teramati.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (/)
1. Header — wordmark "Tomasz Novak North" + nav vertikal kiri (Us, Work, Heritage, Contact)
2. Baris intro / H1 — "Tomasz Novak North is a design and branding agency. Founded in 1996, we remain independent in ownership and spirit."
3. Slideshow full-width — tiga slide ter-link: "NRK Nyheter", "Channel 5 News Rebrand", "London Live"
4. Footer

### Us (/us/)
1. Header (sama)
2. Konten prosa Us — didirikan 1996, independen, akar di desain broadcast, "Over 300 projects", kini mengerjakan kehadiran layar brand; "We love design. We love words, typography colour, animation, film and sound"; memiliki/mengurasi "Tomasz Novak North Gallery"
3. Footer (sama)

### Work (/work/)
1. Header (sama)
2. Grid 3 kolom — sembilan tile terlihat + kontrol "More" di bawahnya
3. Footer (sama)

### Heritage (/heritage/)
1. Header (sama)
2. Intro — "Over the years we’ve been fortunate enough to work with some of the most talented people in the business…"
3. Arsip panjang ber-caption (heading-caption tercantum di §7)
4. Kontrol "Page top" di akhir
5. Footer (sama)

### Contact (/contact/)
1. Header (sama)
2. Teks kontak verbatim (lihat §7)
3. Embed Google Map
4. Footer (sama)

### Page Not Found (template 404)
1. Header (sama)
2. H1 — "The page you were looking for doesn't exist."
3. Panel abu-abu besar bertuliskan "404"
4. Footer (sama)

## 7. PER SECTION

### 7.1 Homepage — Header
- Wordmark/logo merah "Tomasz Novak North" di atas tengah/kiri.
- Nav vertikal kiri, berurutan: "Us", "Work", "Heritage", "Contact".
- Tidak ada kotak search, tombol CTA, atau item header lain.

### 7.2 Homepage — Hero / baris intro (H1)
- H1 verbatim: "Tomasz Novak North is a design and branding agency. Founded in 1996, we remain independent in ownership and spirit."
- Kata "Tomasz Novak North" berwarna merah.
- Tidak ada subtext terpisah atau tombol hero.

### 7.3 Homepage — Slideshow
- Satu slideshow full-width dengan tiga slide ter-link, sesuai urutan halaman:
  1. "NRK Nyheter" (studio berita)
  2. "Channel 5 News Rebrand" (huruf "5" besar)
  3. "London Live" (peta London ilustrasi warna-warni)
- Slideshow adalah gambar diam; slideshow maju otomatis melalui ketiga gambarnya.
- Tidak ada panah/titik carousel yang teramati.
- Tujuan ketiga link slide tidak diklik dan tidak terverifikasi.

### 7.4 Homepage — Footer
- Footer langsung di bawah slideshow; scrolling tidak menampilkan section lebih lanjut.
- Footer, berurutan:
  - "40 Stockwell Park Crescent"
  - "London"
  - "SW9 0DG" (ter-link ke https://tomasznovaknorth.example)
  - "+44 (0)20 7729 3636"
  - "hello@tomasznovaknorth.example"
  - "Twitter" (https://tomasznovaknorth.example)
  - "Facebook"
  - "Vimeo" (https://tomasznovaknorth.example)
- Tidak ada baris copyright.
- Footer yang sama muncul di setiap halaman yang diamati.

### 7.5 Us (/us/)
- Judul halaman: "Us - Tomasz Novak North".
- Ringkasan isi (prosa): didirikan 1996, independen dalam kepemilikan dan semangat, akar di desain broadcast, "Over 300 projects", kini mengerjakan kehadiran layar brand; "We love design. We love words, typography colour, animation, film and sound"; juga memiliki/mengurasi "Tomasz Novak North Gallery".
- Teks lengkap per paragraf tidak tercatat verbatim di luar kutipan di atas; kutipan di atas disalin verbatim.

### 7.6 Work (/work/)
- Judul halaman: "Work - Tomasz Novak North".
- Grid 3 kolom. Sembilan tile terlihat:
  1. "Channel 5 News Rebrand"
  2. "NRK Nyheter"
  3. "London Live"
  4. "A new dynamic news channel"
  5. "Commercial Bank"
  6. "Digi 24"
  7. "NRK 1"
  8. "NPO"
  9. "Digi Sport"
- Kontrol "More" di bawah grid (tidak diklik).
- Teks halaman juga mencantumkan nama-nama lain (termasuk "Digi Life", "Ned 1", "Nokia", "CNN International", "Digi World", "Kino", "Nile Television Network", "Loose Women", "CBS", "NRK 2", "Digi Film", "Nike", "Wines of Hungary", "Rica", "Neo Sports", "Nat Geo Wild", "MTV3", "Disney", "HBO", "Extraaa Shots Challenge"), tampaknya tersimpan di balik "More".

### 7.7 Heritage (/heritage/)
- Judul halaman: "Heritage - Tomasz Novak North".
- Intro verbatim: "Over the years we’ve been fortunate enough to work with some of the most talented people in the business…"
- Arsip panjang ber-caption; heading termasuk (verbatim):
  - "Hard at work, setting up the shoot for our new marketing collateral"
  - "A classic title sequence - much loved (and copied!)"
  - "Our original branding before The Royal Society of Chemistry objected!"
  - "The Tomasz Novak North showreel circa 2004"
  - "Proudly accepting the Queen’s Award for Enterprise, the highest business award in the UK…"
  - "The street where we live, in the heart of Shoreditch - London's creative hub"
  - "Still great friends 20+ years later. Co founders of Tomasz Novak North, Ricky and Graham"
- Ada 19 kontrol "Play video", 2 kontrol "Open gallery", dan 1 kontrol "Visit site".
- Ada kontrol "Page top" di akhir.
- Lingkaran merah berlabel "1998" muncul di satu item.
- Tidak ada kontrol video yang diklik atau diputar.

### 7.8 Contact (/contact/)
- Judul halaman: "Contact - Tomasz Novak North".
- URL menjadi https://tomasznovaknorth.example (trailing slash ditambahkan).
- Teks halaman, verbatim: "Get in touch here. Join us on Facebook. Follow us on Twitter. For internship or job enquiries email."
  - "here" adalah mailto:hello@tomasznovaknorth.example
  - "email" adalah mailto:hello@tomasznovaknorth.example
- Di bawahnya embed Google Map ("Map", "Satellite", "Keyboard shortcuts", "Map data ©2026 Google", "Terms", "Report a map error") dengan pin di area Shoreditch dekat "Kricket Shoreditch", Great Eastern St / Charlotte Rd — berbeda dari alamat Stockwell di footer; tidak ada penjelasan di halaman.
- Field form kontak: TIDAK ADA — tidak ada form di halaman Contact atau halaman lain yang diamati.
- Daftar pekerjaan dan gaji: tidak ada.

### 7.9 Page Not Found (template 404)
- Judul halaman: "Page Not Found - Tomasz Novak North".
- H1 verbatim: "The page you were looking for doesn't exist."
- Panel abu-abu besar bertuliskan "404".
- URL tidak berubah saat 404 (tetap di /pricing, /about, /blog, /careers).
- Tidak ada nama plan, harga, billing toggle, free plan, atau trial di mana pun.

## 8. KOMPONEN & INTERAKSI

- Nav vertikal kiri: tautan "Us", "Work", "Heritage", "Contact" menuju halaman masing-masing.
- Slideshow homepage: maju otomatis melalui ketiga slide; transisi slide vertikal teramati (gambar London Live bergeser ke atas untuk menampilkan gambar studio NRK di bawahnya, dengan placeholder abu-abu di antara slide).
- Kontrol "More" (Work): ada di bawah grid; perilakunya tidak diklik dan tidak terverifikasi.
- Kontrol "Play video" (Heritage, 19 buah): diperiksa tidak punya href — kontrol script/tombol; tidak diklik, tidak memutar apa pun.
- Kontrol "Open gallery" (Heritage, 2 buah) dan "Visit site" (Heritage, 1 buah): tidak diklik; tujuannya tidak terverifikasi.
- Kontrol "Page top" (Heritage, di akhir): tidak diklik; perilakunya tidak terverifikasi.
- Link slide homepage (3 buah): tidak diklik; tujuannya tidak terverifikasi.
- Link footer: alamat "SW9 0DG" ter-link ke https://tomasznovaknorth.example "Twitter" ke https://tomasznovaknorth.example "Vimeo" ke https://tomasznovaknorth.example link Facebook footer href-nya tidak diperiksa.
- Link Contact: "here" mailto:hello@tomasznovaknorth.example; "email" mailto:hello@tomasznovaknorth.example; link Facebook/Twitter Contact tidak diikuti.
- Embed Google Map (Contact): interaksi peta tidak diuji.
- Image loading: gambar awalnya muncul sebagai persegi panjang placeholder abu-abu muda polos (terutama slideshow homepage, grid Work, dan gambar besar Heritage) lalu dimuat; ini loading, bukan animasi.
- Hover: tidak diuji.
- Tidak ada form, tidak ada tombol CTA, tidak ada kotak search.

## §8A — Tabel Gerakan Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Slideshow homepage maju otomatis melalui ketiga slide (studio NRK, "5" Channel 5, London Live) | Otomatis | Slide berganti sendiri secara berurutan melalui ketiga gambar | tidak tercatat | V |
| 2 | Transisi slide vertikal pada slideshow homepage (gambar London Live bergeser ke atas untuk menampilkan gambar studio NRK di bawahnya, dengan placeholder abu-abu di antara slide) | Otomatis (saat pergantian slide) | Gambar bergeser ke atas secara vertikal; placeholder abu-abu muncul di antara slide | 600ms cubic-bezier(0.770, 0.000, 0.175, 1.000) (transisi .box16by9 li — slide slideshow, CSS) | V |
| 3 | Kontrol "More" pada halaman Work | Klik (tidak diklik saat observasi) | Perilaku tidak teramati | tidak tercatat | B |
| 4 | Kontrol "Play video" pada halaman Heritage (19 buah) | Klik (tidak diklik saat observasi) | Perilaku tidak teramati; kontrol tidak punya href (kontrol script/tombol) | tidak tercatat | B |
| 5 | Kontrol "Open gallery" pada halaman Heritage (2 buah) | Klik (tidak diklik saat observasi) | Perilaku tidak teramati | tidak tercatat | B |
| 6 | Kontrol "Visit site" pada halaman Heritage (1 buah) | Klik (tidak diklik saat observasi) | Perilaku tidak teramati | tidak tercatat | B |
| 7 | Tujuan tiga link slide pada slideshow homepage | Klik (tidak diklik saat observasi) | Tujuan link tidak terverifikasi | tidak tercatat | B |
| 8 | Perilaku mobile / responsif | Perubahan ukuran layar | Tidak terverifikasi | tidak tercatat | B |
| 9 | Efek hover | Hover (tidak diuji saat observasi) | Tidak teramati | 250ms linear (color — a, a:visited, CSS) | B |
| 10 | Marquee / ticker teks berjalan | — | Tidak ada di situs | tidak tercatat | X |
| 11 | Animated counter (angka menghitung naik) | — | Tidak ada di situs | tidak tercatat | X |
| 12 | Scroll reveal (elemen muncul saat scroll) | — | Tidak ada di situs | tidak tercatat | X |
| 13 | Loader / loading screen / spinner / progress bar | — | Tidak ada di situs | tidak tercatat | X |
| 14 | Cookie banner / consent banner | — | Tidak ada di situs | tidak tercatat | X |
| 15 | Autoplay video | — | Tidak ada di situs; tidak ada elemen video di homepage, Us, Work, atau Contact | tidak tercatat | X |
| 16 | Carousel di luar slideshow homepage | — | Tidak ada di situs | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 14 gerakan/elemen.

## 9. ALUR

- Navigasi antar-halaman: klik "Us" / "Work" / "Heritage" / "Contact" di nav vertikal kiri → halaman terkait.
- Enquiry: halaman Contact → klik "here" (mailto:hello@tomasznovaknorth.example) atau "email" (mailto:hello@tomasznovaknorth.example untuk internship/job enquiries).
- Tidak ada alur form, keranjang, checkout, pencarian, atau sign-in.
- Tidak ada alur pendaftaran, pembelian, atau pengiriman form.

## 10. RESPONSIF

- Observasi dilakukan pada desktop live.
- Layout mobile/responsif: TIDAK TERVERIFIKASI.
- Perilaku tablet/mobile tidak diamati; jangan ditebak.

## 11. YANG TIDAK ADA

- Tidak ada loader / loading screen / spinner / progress bar / teks loader di halaman mana pun yang diamati.
- Tidak ada kotak search.
- Tidak ada tombol CTA di header atau hero.
- Tidak ada subtext terpisah atau tombol hero.
- Tidak ada halaman pricing/layanan/harga; tidak ada nama plan, harga, billing toggle, free plan, atau trial.
- Tidak ada halaman /about, /blog, /careers, /pricing — semuanya 404.
- Tidak ada baris copyright di footer.
- Tidak ada cookie banner / pop-up / modal / kotak newsletter / form di halaman mana pun yang dikunjungi.
- Tidak ada field form untuk dicantumkan; kontak hanya lewat link mailto.
- Tidak ada elemen video, tombol play, autoplay, atau durasi di homepage, Us, Work, atau Contact.
- Tidak ada marquee, animated counter, efek scroll-reveal, panah/titik carousel.
- Tidak ada angka uang di halaman mana pun — tidak ada £, $, €, harga plan, atau fee.
- Tidak ada daftar pekerjaan dan gaji.
- Tidak ada sign-in yang terlihat atau dicoba.

## 12. YANG BELUM PASTI

- Layout mobile/responsif.
- Sign-in (tidak ada sign-in yang terlihat atau dicoba).
- Tujuan link/kontrol yang tidak diklik, termasuk tiga link slide homepage, tile Work individual, kontrol "More" Work, "Play video" / "Open gallery" / "Visit site" Heritage, link Facebook/Twitter Contact, link Facebook footer (href tidak diperiksa), dan interaksi peta embedded.
- Halaman studi kasus individual dan situs Tomasz Novak North Gallery.
- Halaman apa pun di luar /, /us/, /work/, /heritage/, /contact/, dan keempat URL 404.
- Performa, aksesibilitas, dan apa pun di balik klik yang tidak dilakukan.
- Interval/durasi slideshow homepage: tidak tercatat (tidak diukur).
- Teks lengkap per paragraf di /us/ di luar kutipan verbatim yang tercatat di §7.5.
- Isi lengkap arsip Heritage di luar heading-caption yang tercatat di §7.7.
- Isi di balik kontrol "More" Work di luar nama-nama yang tercatat di §7.6.
- Penjelasan perbedaan pin peta Contact (Shoreditch) vs alamat footer (Stockwell); tidak ada penjelasan di halaman.
