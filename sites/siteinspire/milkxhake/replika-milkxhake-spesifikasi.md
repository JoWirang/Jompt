# Spesifikasi Replika 1:1 — Nolan Reyes Two

- **URL situs:** https://nolanreyestwo.example (redirect ke URL final live https://nolanreyestwo.example)
- **Jenis situs:** Portofolio studio desain (banyak halaman)
- **Tanggal observasi:** 26 November 2026, ~10:56–10:59 UTC (observasi visual live oleh Agot)
- **Catatan:** nilai hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.
- **Judul halaman homepage:** "::::: Nolan Reyes Two :::::"

## §1 IDENTITAS

- **Nama situs:** Nolan Reyes Two
- **URL awal:** https://nolanreyestwo.example
- **URL final live:** https://nolanreyestwo.example
- **Jenis situs:** Portofolio studio desain — jasa desain grafis, bukan produk. Banyak halaman.
- **Judul halaman:** "::::: Nolan Reyes Two :::::"
- **Tanggal observasi:** 26 November 2026, ~10:56–10:59 UTC.
- **Bahasa situs:** Inggris.
- **Sifat konten:** Statis (grid berita kronologis terbalik). Tidak ada video, audio, peta (hanya link "(map)"), 3D, atau embed yang teramati. Tidak ada mode gelap/terang yang teramati.
- **Tentang studio (diringkas dari About):** Nolan Reyes Two adalah "an independent graphic design studio located in Hong Kong since 2006", didirikan "Javin Mo", mengadvokasi "visual branding, identity, print and website", klien "particularly from arts, cultural and institutional sectors" dan "numerous international design awards".

## §2 PETA SITUS

Situs BANYAK HALAMAN. Homepage adalah halaman news (v5/news.php) — tidak ada halaman beranda terpisah; URL awal redirect langsung ke news.

| Halaman | URL asli | Dicapai dari | Status |
|---|---|---|---|
| News (homepage) | https://nolanreyestwo.example | redirect dari https://nolanreyestwo.example | Live |
| Works | https://nolanreyestwo.example | Sidebar "works" | 500 Internal Server Error (judul saja teramati; isi tidak teramati) |
| Sharing | https://nolanreyestwo.example | Sidebar "sharing" | Live (satu entri teramati) |
| Exhibitions | https://nolanreyestwo.example (URL tidak terverifikasi — tidak dibuka) | Sidebar "exhibitions" | Tidak dibuka |
| Press | https://nolanreyestwo.example (URL tidak terverifikasi — tidak dibuka) | Sidebar "press" | Tidak dibuka |
| Awards | https://nolanreyestwo.example (URL tidak terverifikasi — tidak dibuka) | Sidebar "awards" | Tidak dibuka |
| About | https://nolanreyestwo.example | Sidebar "about" | Live |
| Client | https://nolanreyestwo.example | Sidebar "client" | Live |
| Contact | https://nolanreyestwo.example | Sidebar "contact" | Live (tanpa form) |
| Pricing | https://nolanreyestwo.example | URL langsung | 404 — "404 Error - Page Not Found", halaman putih kosong |
| Careers | https://nolanreyestwo.example | URL langsung | 404 — "404 Error - Page Not Found", halaman putih kosong |
| About (URL pendek) | https://nolanreyestwo.example | URL langsung | 403 — "Forbidden" |
| Contact (URL pendek) | https://nolanreyestwo.example | URL langsung | 403 — "Forbidden" |
| Blog | https://nolanreyestwo.example | URL langsung | Error PHP rusak, judul kosong |

Halaman yang direplikasi: news (index), about, contact, client, sharing, works (halaman error 500), not-found (404), forbidden (403), blog-error (error PHP).

## §3 PALET WARNA

Semua hex di bawah ini adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman, latar sidebar |
| Hitam | #000000 | Teks utama, teks nav sidebar, logo "M" lingkaran hitam |
| Abu-abu gelap (perkiraan) | #333333 | Teks sekunder / tanggal entri berita (perkiraan visual) |

Tidak ada warna aksen yang teramati. Situs didominasi hitam di atas putih.

## §4 TIPOGRAFI

- **Font:** jenis huruf persis tidak terverifikasi dari observasi visual; tampil sebagai sans-serif sederhana. Berat teramati: regular untuk teks isi dan nav; tidak ada judul besar (tidak ada hero H1).
- **Ukuran relatif:** teks nav sidebar kecil; teks entri grid berita ukuran isi biasa; tanggal entri ("22.03.13_") tampil sebaris dengan judul entri.
- **Alignment:** rata kiri (sidebar kiri dan grid berita).
- **Line-height:** tidak terukur; tampil rapat/normal.
- Jangan menebak nama font atau berat font di luar yang teramati.

## §5 LAYOUT UMUM

- **Struktur:** sidebar kiri fixed + area konten utama di kanan (grid berita).
- **Sidebar:** fixed, tetap terlihat saat scrolling; berisi nama studio, lokasi, nav, tiga ikon sosial tanpa label teks, dan logo "M" lingkaran hitam di kiri bawah.
- **Konten:** grid berita gambar/teks, kronologis terbalik (terbaru di atas).
- **Footer:** tidak ada — tidak ada teks footer, baris copyright, atau link footer.
- **Lebar maksimum / padding sisi:** tidak terukur dari observasi.
- **Radius sudut:** tidak ada elemen ber-radius yang teramati (0 / persegi).
- **Bayangan:** tidak ada bayangan yang teramati.
- **Garis pemisah:** tidak ada garis pemisah yang teramati secara eksplisit.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (news — https://nolanreyestwo.example)

1. Sidebar kiri (fixed): "Nolan Reyes Two" / "Hong Kong," / "China" / nav / tiga ikon sosial / logo "M" lingkaran hitam (kiri bawah)
2. Grid berita (satu-satunya section konten) — kronologis terbalik, dimulai entri 22.03.13, berakhir entri 28.10.11
3. (Tidak ada footer, tidak ada hero H1, tidak ada subtext hero, tidak ada tombol hero)

### About (https://nolanreyestwo.example)

1. Sidebar kiri (fixed, sama seperti homepage)
2. Konten About: deskripsi studio + "The Team" (tiga anggota tim)

### Contact (https://nolanreyestwo.example)

1. Sidebar kiri (fixed, sama seperti homepage)
2. Konten Contact: nama studio, alamat, telepon, email, situs web, link "(map)" — tanpa form

### Client (https://nolanreyestwo.example)

1. Sidebar kiri (fixed, sama seperti homepage)
2. Konten Client: heading "Selected clients" + daftar klien

### Sharing (https://nolanreyestwo.example)

1. Sidebar kiri (fixed, sama seperti homepage)
2. Konten Sharing: entri sharing (satu entri teramati)

### Works (https://nolanreyestwo.example)

1. Halaman error: judul "500 Internal Server Error" — daftar Works tidak bisa dilihat; isi tidak teramati

### Pricing / Careers (404)

1. Halaman putih kosong, judul browser "404 Error - Page Not Found", tanpa heading atau teks body yang terlihat

### About / Contact URL pendek (403)

1. Heading "Forbidden"; teks "You don't have permission to access this resource."

### Blog (error PHP)

1. Judul halaman kosong; teks error PHP (lihat §12 untuk pesan lengkap termasuk path server)

## §7 PER SECTION

### §7.1 Sidebar kiri (semua halaman live)

Urutan isi sidebar, dari atas ke bawah, verbatim:

- "Nolan Reyes Two"
- "Hong Kong,"
- "China"
- Nav, berurutan: "news", "works", "sharing", "exhibitions", "press", "awards", "about", "client", "contact"
- Tiga link sosial kecil hanya-ikon tanpa label teks yang terlihat
- Logo "M" lingkaran hitam di kiri bawah

Sidebar tetap fixed saat scrolling.

### §7.2 Grid berita (homepage — satu-satunya section)

Grid berita gambar/teks, kronologis terbalik. Entri yang teramati, verbatim (teks saja; gambar tiap entri tidak terdeskripsi detail dalam observasi — lihat §12):

1. "22.03.13_ NEW WORK: New visual identity for The Hong Kong Jockey Club Community Arts Biennale 2013"
2. "28.02.13_ INTERVIEW: Online interview discusses about the brand new identity of the School of Creative Media"
3. "23.02.13_ EXHIBITION: "80+ Personal Cards", miniminigallery, Hong Kong (2013)"
4. "06.06.12_ HIGHLIGHT WORK: Asia Art Archive launches New Website and Collection Online (2012)"
5. "28.10.11_ HIGHLIGHT WORK: Run Run Shaw Creative Media Centre Grand Opening Festival - Visual Identity (2011-2012)"

Entri lain di antara entri-entri di atas tidak teramati dan TIDAK dikarang — grid replika hanya berisi entri teramati di atas + catatan jujur.

### §7.3 About — deskripsi studio (diringkas dari observasi)

- Nolan Reyes Two adalah "an independent graphic design studio located in Hong Kong since 2006"
- Didirikan "Javin Mo"
- Mengadvokasi "visual branding, identity, print and website"
- Klien "particularly from arts, cultural and institutional sectors"
- "numerous international design awards"

### §7.4 About — "The Team"

- "The Team"
- "Javin Mo (Founder/Design Director)"
- "Saki Ho (Graphic Designer)"
- "Joe Kwan (Graphic Designer)"

### §7.5 Contact — isi halaman (tanpa form)

- "Nolan Reyes Two"
- "Rm 10A, Sing Kui Commercial Bldg, 27 Des Voeux Road West, Sheung Wan, Hong Kong, China"
- "T: +852-2328 3710"
- "hello@nolanreyestwo.example"
- "nolanreyestwo.example"
- Link "(map)"

Tidak ada form kontak di halaman ini.

### §7.6 Client — "Selected clients"

Heading: "Selected clients". Klien yang teramati (verbatim):

- "School of Creative Media, City University of Hong Kong"
- "Asia Art Archive"
- "Radio Television Hong Kong"
- "Hong Kong Design Centre"
- "Design 360° Concept and Design Magazine, Guangzhou, China"

Daftar klien lengkap tidak teramati — hanya klien di atas yang ditulis di replika.

### §7.7 Sharing — entri teramati

- ""Y U No Process" THE ONE ACADEMY, Kuala Lumpur, Malaysia / Jun 2012"

Entri sharing lain tidak teramati dan tidak dikarang.

### §7.8 Works — halaman error 500

- Judul: "500 Internal Server Error"
- Teks body error di luar judulnya tidak teramati. Daftar Works tidak bisa dilihat.

### §7.9 Pricing / Careers — 404

- Judul browser: "404 Error - Page Not Found"
- Halaman putih kosong tanpa heading atau teks body yang terlihat.
- Tidak ada harga atau plan di mana pun di situs. Padanan terdekat: About (layanan) dan Contact (enquiry).

### §7.10 About / Contact URL pendek — 403

- Heading: "Forbidden"
- Teks: "You don't have permission to access this resource."

### §7.11 Blog — error PHP

- Judul halaman: kosong.
- Teks error (verbatim, dicatat di §12 karena memuat path filesystem server): "Parse error: syntax error, unexpected 'new' (T_NEW) in /hermes/bosnacweb01/bosnacweb01ae/b2349/ipw.milkxhak/public_html/blog/wp-settings.php on line 229"
- Tidak ada konten blog.

### §7.12 Harga / mata uang

TIDAK ADA angka uang di mana pun. Yang mirip bukan uang: telepon "+852-2328 3710" dan judul "3030: New Graphic Design in China".

## §8 KOMPONEN & INTERAKSI

- **Navigasi sidebar:** tautan teks "news", "works", "sharing", "exhibitions", "press", "awards", "about", "client", "contact"; tiga ikon sosial hanya-ikon tanpa label teks. Perilaku hover tidak diuji.
- **Grid berita:** grid statis gambar/teks; tidak ada carousel, filter, sort, pagination, atau "load more" yang teramati.
- **Sidebar fixed:** sidebar kiri tetap terlihat saat scrolling; perilaku transisi tidak terukur.
- **Form:** tidak ada form di mana pun (termasuk Contact).
- **Loader:** tidak ada.
- **Video:** tidak ada.
- **Cookie banner / pop-up / modal:** tidak ada.
- **Animasi:** TIDAK ADA yang terlihat bergerak. Grid statis, sidebar kiri fixed, scrolling normal. Hover tidak diuji. Durasi: tidak tercatat.
- **Teks scramble/glitch:** tidak ada.
- **State kosong/loading/error:** halaman 404 (putih kosong), 403 (Forbidden), 500 (Works), dan error PHP (blog) adalah state error yang teramati — lihat §7.8–§7.11.

### §8A

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Sidebar kiri fixed saat scroll | Scroll halaman | Sidebar tetap terlihat di posisi kiri saat konten di-scroll; perilaku transisi tidak terukur | tidak tercatat | BELUM teramati |
| 2 | Grid berita statis | Muat halaman | Grid gambar/teks tampil sekaligus tanpa animasi masuk yang terlihat | tidak tercatat | BELUM teramati |
| 3 | Scrolling halaman normal | Scroll | Konten bergerak mengikuti scroll biasa; tidak ada scroll-pinned atau parallax yang terlihat | tidak tercatat | BELUM teramati |
| 4 | Hover pada item grid berita | Hover | Tidak diuji saat observasi | tidak tercatat | BELUM teramati |
| 5 | Hover pada link nav sidebar | Hover | Tidak diuji saat observasi | tidak tercatat | BELUM teramati |
| 6 | Transisi antar-halaman | Klik nav | Tidak ada transisi yang terlihat; tidak diuji secara khusus | tidak tercatat | BELUM teramati |
| 7 | Loader / preloader | Muat halaman | Tidak ada layar loading | tidak tercatat | TIDAK ada di situs |
| 8 | Carousel / slider | Muat halaman | Tidak ada carousel atau slider | tidak tercatat | TIDAK ada di situs |
| 9 | Marquee / ticker | Muat halaman | Tidak ada marquee atau ticker | tidak tercatat | TIDAK ada di situs |
| 10 | Counter / angka menghitung | Scroll / muat halaman | Tidak ada angka yang menghitung naik | tidak tercatat | TIDAK ada di situs |
| 11 | Video / animasi autoplay | Muat halaman | Tidak ada video atau animasi autoplay | tidak tercatat | TIDAK ada di situs |
| 12 | Modal / pop-up / cookie banner | Muat halaman | Tidak ada modal, pop-up, atau cookie banner | tidak tercatat | TIDAK ada di situs |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 12 gerakan. (Terverifikasi (V): 0 gerakan. Belum teramati (B): 6 gerakan. Tidak ada di situs (X): 6 gerakan.)

## §9 ALUR

Tidak ada alur form, keranjang, checkout, atau pencarian di situs ini. Tidak ada form kontak — halaman Contact hanya menampilkan alamat, telepon, email, dan link "(map)". Tidak ada alur pembelian (jasa desain, bukan produk; tidak ada harga).

## §10 RESPONSIF

- **Desktop:** teramati (observasi visual live desktop).
- **Tablet:** tidak terverifikasi — layout mobile/tablet tidak teramati.
- **Mobile:** tidak terverifikasi — layout mobile tidak teramati.
- **Sign-in:** tidak terverifikasi — tidak ada sign-in yang teramati.

## §11 YANG TIDAK ADA

- Tidak ada hero H1, subtext hero, atau tombol hero — halaman langsung membuka grid berita.
- Tidak ada footer — tidak ada teks footer, baris copyright, atau link footer.
- Tidak ada halaman pricing / rates / packages — /pricing adalah 404.
- Tidak ada harga, plan, atau angka uang di mana pun.
- Tidak ada form (termasuk form kontak), tidak ada keranjang/checkout.
- Tidak ada halaman careers / daftar pekerjaan / gaji — /careers adalah 404.
- Tidak ada konten blog — /blog/ adalah halaman error PHP rusak.
- Tidak ada loader, video, cookie banner, pop-up, modal.
- Tidak ada carousel, marquee, counter, atau animasi yang terlihat bergerak.
- Tidak ada daftar Works yang bisa dilihat — /v5/works.php mengembalikan "500 Internal Server Error".

## §12 YANG BELUM PASTI

- **Layout mobile/tablet:** belum terverifikasi.
- **Sign-in:** belum terverifikasi (tidak ada sign-in yang teramati).
- **Link/kontrol yang tidak diklik:** item grid berita individual; halaman works, sharing, exhibitions, press, awards (kecuali satu entri sharing yang teramati); tiga ikon sosial; link "(map)".
- **Halaman detail item berita:** belum terverifikasi.
- **Halaman exhibitions, press, awards:** tidak dibuka saat observasi; URL v5-nya (exhibitions.php / press.php / awards.php) tidak terverifikasi.
- **Gambar tiap entri grid berita:** isi gambar tidak terdeskripsi detail dalam observasi; replika memakai panel placeholder berlabel deskriptif.
- **Entri grid berita di antara entri teramati:** tidak teramati; tidak dikarang.
- **Daftar klien lengkap:** hanya lima klien di §7.6 yang teramati.
- **Daftar sharing lengkap:** hanya satu entri yang teramati.
- **Teks body error 500 di /v5/works.php di luar judulnya:** tidak teramati.
- **Palet hex dan nama font:** perkiraan visual saja, bukan nilai dari stylesheet.
- **Perilaku hover:** tidak diuji.
- **Pesan error PHP blog (verbatim lengkap, memuat path filesystem server):** "Parse error: syntax error, unexpected 'new' (T_NEW) in /hermes/bosnacweb01/bosnacweb01ae/b2349/ipw.milkxhak/public_html/blog/wp-settings.php on line 229" — path lengkap ini HANYA dicatat di spesifikasi ini; build menampilkan pesan error secara umum tanpa path filesystem server mentah-mentah.
- **Konten dinamis:** tidak ada yang teramati.
