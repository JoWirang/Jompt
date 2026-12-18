# Spesifikasi Replika — Tessa Mercer Plus

- **Nama situs:** Tessa Mercer Plus
- **URL:** https://tessamercerplus.example
- **Jenis situs:** Portofolio studio desain grafis (galeri karya / studi kasus)
- **Tanggal observasi:** Kamis, 26 November 2026, sekitar 10:29–10:34 UTC (13:29–13:34 +03)
- **Nomor dalam proyek 2145 template:** #154 (Batch 31, SiteInspire)
- **Catatan:** hex adalah perkiraan visual, bukan nilai dari stylesheet. Observasi visual live di browser desktop; satu-satunya sumber kebenaran visual adalah laporan inspeksi visual batch 31. Text fetch hanya suplemen; observasi visual menang (live-wins).

## §1 IDENTITAS

Tessa Mercer Plus adalah studio desain grafis independen yang berbasis di London, Inggris. Situsnya adalah portofolio karya studio: branding, poster, buku, pameran, film, website, musik, dan custom font, ditambah karya aktivisme dan typeface yang dijual lewat toko eksternal. Judul halaman homepage: "Home — Tessa Mercer Plus".

## §2 PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang direplikasi:

| Halaman | URL asli | File replika |
|---|---|---|
| Home (grid proyek) | https://tessamercerplus.example | index.html |
| About / Overview | https://tessamercerplus.example (redirect dari /about) | about.html |
| Fonts | https://tessamercerplus.example | fonts.html |
| Activism | https://tessamercerplus.example | activism.html |
| Contact | https://tessamercerplus.example | contact.html |
| Blog Comments | https://tessamercerplus.example (redirect dari /blog) | blog-comments.html |
| Proyek video: John Foxx — Clicktrack | https://tessamercerplus.example | clicktrack.html |
| Halaman 404 situs | (mis. /pricing, /careers) | not-found.html |
| Shop (EKSTERNAL) | https://tessamercerplus.example | hanya link eksternal, bukan halaman replika |

Menu hamburger (diuji di halaman Contact; header sama di semua halaman) menampilkan, berurutan: "Projects", "Activism", "Fonts", "Studio", "Shop". "Projects" mengembang menjadi: "All", "Featured", "Branding", "Posters", "Books", "Exhibitions", "Film", "Websites", "Music", "Custom Fonts". "Activism" ter-link ke https://tessamercerplus.example "Fonts" ke https://tessamercerplus.example "Shop" ke https://tessamercerplus.example Tujuan persis item menu "Studio" tidak terverifikasi: mengkliknya menampilkan teks About tanpa mengubah URL dari /contact/; dalam replika, "Studio" mengarah ke about.html.

URL yang TIDAK ada (menampilkan halaman 404 situs, heading "Nothing found.", judul browser "Page not found — Tessa Mercer Plus", tanpa redirect): /pricing, /pricing/, /careers, /careers/. /about redirect ke /about/overview/. /blog redirect ke /blog-comments/.

## §3 PALET WARNA (perkiraan visual)

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman utama, latar konten About/Contact/Fonts |
| Hitam | #000000 | Wordmark, teks, overlay menu hamburger full-screen, viewport video Clicktrack |
| Abu-abu gelap (gambar proyek) | tidak tercatat | Gambar proyek full-bleed di homepage (isi gambar bervariasi per proyek) |

Tidak ada warna aksen yang teramati. Desain dominan hitam-putih.

## §4 TIPOGRAFI

- Wordmark "Tessa Mercer Plus" di kiri atas header dirender dengan typeface yang berbeda di halaman yang berbeda (typeface persis per halaman tidak tercatat).
- Teks isi memakai huruf sans-serif; berat dan ukuran persis tidak tercatat.
- Judul proyek di homepage hanya tampil sebagai teks/alt link gambar, bukan sebagai heading.
- Tidak ada H1 hero di homepage. H1 yang teramati: "Nothing found." (halaman 404).

## §5 LAYOUT UMUM

- Homepage: satu grid proyek berbasis gambar yang panjang; viewport pertama adalah gambar proyek full-bleed; tidak ada container teks.
- Header: satu baris — wordmark "Tessa Mercer Plus" kiri atas, ikon search dan ikon hamburger kanan atas; tidak ada nav teks yang terlihat.
- Tidak ada footer konvensional di homepage dan tidak ada baris copyright yang ditemukan.
- Halaman About, Contact, Blog Comments, Fonts: konten teks di bawah header yang sama.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Header: wordmark "Tessa Mercer Plus" + ikon search + ikon hamburger.
2. Grid proyek berbasis gambar (panjang; 227 link proyek + link logo = 455 ref dalam daftar halaman). Urutan proyek BERBEDA antar observasi (item pertama berubah antar load), jadi tidak ada urutan scroll tetap yang bisa diandalkan. Replika memakai urutan yang tercatat di laporan observasi.
3. Tidak ada footer yang teramati.

### About / Overview (about.html)
1. Header (sama).
2. Teks pengantar studio.
3. Retrospektif dan pameran ("Friendly Fire", "Collateral Damage").
4. "Awards".
5. "Internships" (pernyataan yang bertentangan dengan /contact/ — lihat §7).
6. Blok kontak penutup (tidak teramati isinya secara rinci; lihat §12).

### Fonts (fonts.html)
1. Header (sama).
2. Daftar typeface (nama sebagai gambar/link, tanpa harga).

### Activism (activism.html)
1. Header (sama).
2. Daftar proyek kategori Activism — isi daftar tidak tercatat (lihat §12).

### Contact (contact.html)
1. Header (sama).
2. Alamat dan kontak.
3. "Jobs".
4. "Internships".
5. Blok kontak penutup.

### Blog Comments (blog-comments.html)
1. Header (sama).
2. Satu postingan "Blog Comments", bertanggal "30/04/2009".

### Clicktrack (clicktrack.html)
1. Header (sama).
2. Area video hitam (satu iframe di situs asli) + tombol info "i" kecil.

### 404 (not-found.html)
1. Header (sama).
2. H1 "Nothing found." dan tidak ada teks lain.

## §7 PER SECTION

### Homepage — grid proyek
- Tidak ada H1 hero, subtext, atau tombol hero. Homepage tidak memiliki konten teks sama sekali (tampilan teksnya kosong) dan tidak ada heading.
- Judul proyek yang tercatat (sebagai teks/alt link), dalam urutan yang tercatat di laporan observasi: "California Designing Freedom", "Art Basel 2013-14", "Roppongi Hills", "Gulf War: Truth, Lies & Consequences", "California: Designing Freedom", "David Bowie: Blackstar", "Purity", "John Foxx: Clicktrack Short experimental music video", "Bastard", "Bourgeois", "Clicktrack".
- Catatan jujur: hanya 11 judul proyek yang tercatat verbatim; 216 dari 227 halaman proyek homepage lainnya tidak dibuka dan judulnya tidak tercatat satu per satu. Hanya "John Foxx: Clicktrack" yang dibuka.
- Tidak ada heading section, statistik, harga, atau tombol yang terlihat di homepage.

### About / Overview
- Menjelaskan Tessa Mercer Plus sebagai "one of Britain’s most well-known and highly regarded independent creative studios, based in London".
- Retrospektif "Friendly Fire" (Design Museum, 2007; Ginza Graphic Gallery, 2004) dan pameran tur "Collateral Damage".
- Di bawah "Awards": "59th Annual Grammy Awards – Winner of Best Recording Package for Blackstar, 2016" dan "The Design Museum Beazley Design of The Year – Winner of Graphic Design of the Year for Blackstar, 2016", plus "And many more…".

### Fonts
- Font yang tercantum (sebagai nama gambar/link, tanpa harga): "Bastard", "BOURGEOIS", "BOURGEOIS ROUNDED" (ditandai "NEW!"), "BOURGEOIS SLAB" (ditandai "NEW!"), "COMA", "DELUX", "Doctrine", "Doctrine Stencil". Font selanjutnya di bawah lipatan tidak tercatat penuh.

### Contact
- Alamat: "Unit 1", "37 Bavaria Road", "London N19 4EU", "United Kingdom".
- "Twitter @barnbrookstudio", "Instagram @barnbrookstudio".
- "General Enquiries us(at)tessamercerplus.example", "New Business elle(at)tessamercerplus.example", dan catatan "Press" untuk menghubungi "us(at)tessamercerplus.example".
- Tidak ada form kontak dan tidak ada field form yang terlihat. Tidak ada nomor telepon yang terlihat di halaman mana pun yang diperiksa.
- "Jobs": "We are a small studio and vacancies rarely come up, but nevertheless, we are interested in hearing from experienced designers who might be able to contribute in future. Send work samples to: portfolio(at)tessamercerplus.example". Tidak ada daftar pekerjaan dan tidak ada gaji di mana pun.
- "Internships": "We offer a paid internship programme for talented and thoughtful designers with potential. Send work samples to: portfolio(at)tessamercerplus.example".
- KONTRADIKSI YANG DIDOKUMENTASIKAN APA ADANYA: /about/overview/ menyatakan di bawah "Internships": "We do not offer internships as we work from home." — kedua pernyataan dicatat; replika tidak memilih satu.

### Blog Comments
- Satu postingan berjudul "Blog Comments", bertanggal "30/04/2009", menjelaskan komentar dinonaktifkan karena spam dan memberikan "hello@tessamercerplus.example". Tidak ada indeks blog yang ditemukan (tidak ada item "Blog" di menu).

### Halaman proyek Clicktrack
- Judul: "John Foxx: Clicktrack — Tessa Mercer Plus"; dideskripsikan di homepage sebagai "Short experimental music video".
- Berisi satu iframe dan tombol info "i" kecil; viewport-nya hitam tanpa tombol play, durasi, atau kontrol yang terlihat. Tidak diputar.

### Shop eksternal (https://tessamercerplus.example) — HANYA dicatat, bukan direplikasi sebagai toko
- Kategori: "All", "David Bowie", "Book", "Cd", "Vinyl", "Poster", "T-shirt".
- Produk termasuk "David Bowie, The Next Day Original Signed Flyposter 8", "Signed David Bowie Black Star Vinyl (SOLD OUT AT PRESENT)", "Tessa Mercer Plus Bible Signed Book", "The Rihanna Book", "I am Iman Book", "Bastard Limited Edition T-shirt", "Moron Limited Edition T-shirt".
- Harga persis seperti tertulis (hanya halaman detail; listing shop tidak menampilkan harga): "£400.00" — "David Bowie, The Next Day Original Signed Flyposter 8", "600mm x 900mm. Only 3 available for sale."; "£35.00" — "Tessa Mercer Plus Bible Signed Book"; "£50.00" — "Bastard Limited Edition T-shirt" (ukuran yang ditampilkan: "XS" terpilih, "L (Sold Out)" disabled).
- Header shop menampilkan "Cart 0" / "0 items in cart". Halaman produk menampilkan pemilih kuantitas ("1", "Decrease quantity by 1" / "Increase quantity by 1"), pemilih "Size:" bila ada, dan tombol "Add To Cart"; tidak ada yang ditambahkan ke cart dan tidak ada form yang diisi atau dikirim.
- Tidak ada angka uang lain di homepage, /about/, /contact/, /blog-comments/, /fonts/, atau halaman listing shop. Tidak ada mata uang selain GBP (£) yang terlihat.

### Halaman 404 situs
- Judul browser "Page not found — Tessa Mercer Plus", heading (H1) "Nothing found.", dan tidak ada teks lain.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll homepage menampilkan gambar proyek full-bleed berikutnya | Scroll halaman | Gambar proyek berikutnya muncul saat scroll ke bawah; halaman adalah grid panjang berbasis gambar | 0.6s ease (fade-in gambar splash, #homesplash .boxcontainer .box.image); 0.7s ease-in (unveil gambar grid saat scroll, .worklist .box img.unveil) | V |
| 2 | Menu hamburger membuka overlay full-screen hitam | Klik ikon hamburger | Overlay full-screen hitam menutupi halaman, menampilkan lima item menu berurutan: "Projects", "Activism", "Fonts", "Studio", "Shop" | tidak tercatat | V |
| 3 | Menu hamburger menutup lewat tombol close "X" | Klik tombol close "X" putih di kanan atas | Overlay menu tertutup dan halaman kembali terlihat | tidak tercatat | V |
| 4 | Submenu "Projects" mengembang | Klik "Projects" di menu | Menampilkan, berurutan: "All", "Featured", "Branding", "Posters", "Books", "Exhibitions", "Film", "Websites", "Music", "Custom Fonts" | tidak tercatat | V |
| 5 | Pemutaran video di halaman proyek Clicktrack | Klik / pemutaran | Halaman berisi satu iframe dan tombol info "i" kecil; viewport hitam tanpa tombol play, durasi, atau kontrol yang terlihat; tidak diputar saat observasi | tidak tercatat | B |
| 6 | Efek hover (tautan, gambar proyek, item menu) | Hover | Tidak diuji saat observasi; perilaku hover tidak terverifikasi | 0.3s ease (all — tautan dan span link proyek, a / .worklist .box a.worklink span.inlineblock) | B |
| 7 | Fungsi search (ikon search di header) | Klik ikon search | Ikon terlihat di kanan atas header; tidak diklik dan perilakunya tidak terverifikasi | tidak tercatat | B |
| 8 | Carousel auto-advance | — | Tidak ada carousel auto-advance yang teramati di halaman mana pun | tidak tercatat | X |
| 9 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 10 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 11 | Video autoplay | — | Tidak ada autoplay yang teramati di halaman mana pun yang diperiksa | tidak tercatat | X |
| 12 | Loader / preloader | — | Tidak ada loader yang teramati; setiap halaman yang diperiksa dimuat langsung ke kontennya tanpa loading screen, spinner, atau indikator progress | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 8 gerakan/elemen.

## §9 ALUR

1. **Kunjungan homepage:** header (wordmark + search + hamburger) → grid proyek full-bleed → scroll menampilkan proyek berikutnya; tidak ada footer.
2. **Menu hamburger:** klik hamburger → overlay hitam → klik "Projects" mengembang ke 10 subkategori; "Activism" → /projectcategories/activism/; "Fonts" → /fonts/; "Studio" → menampilkan teks About (URL tidak berubah dari /contact/ saat diuji); "Shop" → shop eksternal.
3. **URL pendek yang tidak ada:** /pricing, /careers → halaman 404 situs ("Nothing found.").
4. **Redirect:** /about → /about/overview/; /blog → /blog-comments/.
5. **Shop eksternal:** pilih produk → halaman detail menampilkan harga, pemilih kuantitas, pemilih "Size:" bila ada, tombol "Add To Cart" (tidak ada yang ditambahkan ke cart saat observasi; checkout, shipping, dan returns tidak terverifikasi).

## §10 RESPONSIF

- Observasi hanya viewport desktop.
- Layout/responsivitas mobile BELUM terverifikasi — jangan ditebak; replika memakai CSS responsif generik (grid proyek menjadi satu kolom di layar sempit) sebagai pilihan replika, bukan sebagai fakta teramati.

## §11 YANG TIDAK ADA

- Tidak ada H1 hero, subtext, atau tombol hero di homepage; homepage tidak memiliki konten teks.
- Tidak ada footer konvensional dan tidak ada baris copyright di homepage.
- Tidak ada loader / preloader.
- Tidak ada carousel auto-advance, marquee, animated counter, atau video autoplay.
- Tidak ada elemen &lt;video&gt; dan tidak ada tombol play yang terlihat di homepage, About, Contact, Blog, Fonts, atau halaman listing Shop.
- Tidak ada cookie banner, pop-up, dan pemberitahuan consent di halaman mana pun yang diperiksa.
- Tidak ada form di halaman tessamercerplus.example yang diperiksa (homepage, About, Contact, Blog Comments, Fonts, halaman 404).
- Tidak ada halaman /pricing: tidak ada nama plan, harga, billing toggle, free plan, atau trial di mana pun di tessamercerplus.example.
- Tidak ada halaman /careers: tidak ada daftar pekerjaan dan tidak ada gaji di mana pun.
- Tidak ada nomor telepon yang terlihat di halaman mana pun yang diperiksa.
- Tidak ada indeks blog.
- Tidak ada harga di homepage, /about/, /contact/, /blog-comments/, /fonts/, atau halaman listing shop.

## §12 YANG BELUM PASTI

- Urutan proyek homepage yang berbeda antar observasi dicatat tapi tidak diverifikasi sebagai animasi; tidak ada urutan scroll tetap yang bisa diandalkan.
- Layout/responsivitas mobile.
- Sign-in (tidak ada yang terlihat/dicoba).
- Fungsi search (ikon terlihat, tidak diklik).
- Tujuan persis item menu "Studio".
- 226 dari 227 halaman proyek homepage lainnya (hanya "John Foxx: Clicktrack" yang dibuka).
- Halaman detail font individual dan harga/lisensi font.
- Checkout, shipping, dan returns shop eksternal.
- Daftar Fonts lengkap di bawah lipatan.
- Apakah ada footer di bagian paling bawah homepage di luar titik yang dicapai scrolling/"End".
- Isi daftar proyek di halaman Activism (/projectcategories/activism/) — tidak tercatat.
- Isi rinci blok kontak yang menutup halaman About dan Contact.
- Link/kontrol apa pun yang tidak diklik, termasuk link sosial, filter kategori "All/Featured/Branding…", dan halaman produk shop selain tiga yang ber-harga.
