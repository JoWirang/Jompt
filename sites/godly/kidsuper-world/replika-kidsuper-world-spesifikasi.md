# SPESIFIKASI REPLIKA — Cairn Provisions Digital (cairnprovisionsdigital.example)
# URL: https://cairnprovisionsdigital.example
# JENIS SITUS: Toko online / e-commerce (fashion brand, hosted-commerce)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site, 09:57 UTC — hanya partial render).
# Fase 0: 22 Nov 2026, 21:20–21:31 WIB (browser, Environment 1).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan / terverifikasi untuk situs ini.
# Catatan Tole menyatakan eksplisit: "no hex codes or font names are published — colours and
# type are described, never invented." Maka spesifikasi ini TIDAK memuat satu pun hex atau nama
# font; palet dan tipografi hanya deskriptif. Jangan tambahkan hex/font dari sumber lain.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/22-kidsuper-world/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch3-2026-11-22.md section 1 (Fase 0).
# PENTING: entri galeri Godly berjudul "Cairn Provisions Digital" — pengalaman imersif 3D (cairnprovisionsdigital.example,
# dibuat Lowfloor Studio) — sedangkan URL live di pack ini adalah https://cairnprovisionsdigital.example toko
# hosted-commerce yang aktif. Keduanya terkait tapi BUKAN halaman yang sama: toko adalah tempat membeli;
# World adalah pintu masuk eksperiensial. Spesifikasi dan build ini mengikuti TOKO LIVE
# https://cairnprovisionsdigital.example (22 Nov 2026), bukan pengalaman 3D cairnprovisionsdigital.example, yang tidak dibuka /
# tidak diamati secara visual di kedua sumber. Perbedaan ini dicatat di section 12.
# Harga/stok = SNAPSHOT 22 Nov 2026, bukan nilai live.

---

## 1. IDENTITAS
- Nama situs: Cairn Provisions Digital (entri galeri: "Cairn Provisions Digital")
- URL: https://cairnprovisionsdigital.example
- JENIS SITUS: Toko online / e-commerce — fashion brand / streetwear (hosted-commerce store; aset di cdn.store.example).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch 09:57 UTC, partial render); Fase 0: 22 Nov 2026, 21:20–21:31 WIB.
- Sumber observasi: catatan Fase 1 Tole dari text/DOM fetch (hanya hero carousel + empat produk yang ter-render; header/nav/footer TIDAK tertangkap di fetch itu) ditambah wawancara Netcraft Awards dengan Lowfloor Studio dan blog teknis basement.studio tentang Cairn Provisions Digital; Fase 0 dari pembukaan langsung homepage, /collections/aw26, dan /pages/about di browser.
- Pendiri/merek (menurut Fase 0, About live): didirikan oleh Rory Delane pada 2011. KONFLIK: catatan Tole menulis "founded 2013 by Rory Delane" — build mengikuti Fase 0 (2011, dari teks About live). Lihat section 12.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Homepage: https://cairnprovisionsdigital.example
- Header (terverifikasi Fase 0): SHOP, COLLABS, WORLD, search, account, cart.
  - Menu SHOP: New Arrivals, All, Outerwear, Tops, Bottoms, Shirts, Accessories, Sale, plus koleksi AW26, SS26, Cairn Provisions Digital CLUB, VÉRO X Cairn Provisions Digital, Cairn Provisions Digital X STRIDER, Cairn Provisions Digital X APEX, Cairn Provisions Digital X CORSARO, STELLA MARLOWE X Cairn Provisions Digital, Cairn Provisions Digital X SEAN WHITFORD, Cairn Provisions Digital X MC TAVI, Cairn Provisions Digital X ERIK BRAMANTE.
  - Menu COLLABS: VÉRO x Cairn Provisions Digital, Cairn Provisions Digital x Stella Marlowe, Cairn Provisions Digital x Strider (plus daftar collab yang sama dengan menu SHOP).
  - Menu WORLD: ABOUT, RUNWAY, STORES (NYC, LONDON, PARIS), ARTISTS, LOOKBOOKS, MUSIC, FILM.
  - URL tiap item menu TIDAK tercatat (kecuali /collections/aw26 dan /pages/about) — lihat section 12.
- Bar pengumuman (terverifikasi Fase 0): "Free Shipping on Orders Over $150".
- Halaman anak yang direplikasi dulu (per Fase 0): homepage, koleksi AW26, satu koleksi collab (VÉRO x Cairn Provisions Digital), About.
  - /collections/aw26 — H1 "AW26", tanpa paragraf intro, 129 produk.
  - /pages/about — H1 "ABOUT" dengan teks penuh (kutipan verbatim yang terekam — lihat 7.4).
  - Koleksi collab VÉRO: URL persis tidak tercatat; label menu "VÉRO X Cairn Provisions Digital" / "VÉRO x Cairn Provisions Digital" — lihat section 12.
- Halaman login/paywall: tautan "Account" di header (tidak dibuka/dimasuki saat observasi); isi di balik login tidak teramati, tidak dibangun.
- Sifat konten: sebagian besar editorial STATIS + commerce live (harga/stok berubah; mis. AW26 = 129 item; filter dan urutan — lihat 7.3). Tidak ada video/audio/peta/3D yang terlihat di homepage toko saat Fase 0. Bahasa Inggris saja, mata uang USD ($). Tidak ada toggle gelap/terang. Tema terang.
- Domain terkait yang BUKAN bagian dari replika toko ini: cairnprovisionsdigital.example (pengalaman 3D imersif, Lowfloor Studio) dan Cairn Provisions Digital.land (terdaftar di direktori sebagai domain alternatif). Keduanya dicatat saja, tidak dibangun.

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan atau terverifikasi — jangan karang hex. Deskripsi dari catatan Tole (bukan nilai terukur): toko ini terang, hangat, dan painterly — fotografi campaign full-bleed dengan warna jenuh, tekstur lukisan tangan, dan elemen sketsa pensil. Pengalaman World dibangun dari lukisan akrilik dan minyak asli serta kuas cat air yang didigitalisasi ke 3D, sehingga paletnya adalah palet lukisan: nuansa kertas hangat, warna cat yang vivid, hitam garis sketsa.
- Latar toko: terang (putih/kertas hangat, deskriptif — bukan hex). Teks: gelap (hitam garis sketsa, deskriptif). Aksen: warna cat vivid dari fotografi/lukisan campaign — warna berasal dari foto dan lukisan, bukan palet flat korporat.
- Tidak ada warna aksen tunggal yang tercatat; tidak ada gradien yang tercatat.
- Di build, warna dipakai sebagai pendekatan deskriptif (putih kertas hangat, hitam, warna cat jenuh pada stand-in gambar) dan dicatat sebagai pendekatan di laporan verifikasi — bukan klaim nilai stylesheet.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan atau terverifikasi — jangan karang nama font.
- Deskripsi dari catatan Tole: display type yang bold, playful, dan terasa hand-drawn untuk nama produk dan headline campaign; sans kecil polos untuk harga dan ukuran. Pengalaman World memakai lettering yang dilukis/disketsa sebagai bagian dari karya seni, bukan sistem tipe konvensional.
- Berat font: bold untuk display/nama produk (teramati secara deskriptif); regular/kecil untuk harga dan ukuran. Berat persis (angka weight) TIDAK tercatat — jangan ditebak.
- Tidak ada ukuran px, line-height, atau letter-spacing yang tercatat.

## 5. LAYOUT UMUM
- Toko hosted-commerce konvensional, product-first: header + hero carousel full-bleed + produk unggulan + footer. Fotografi campaign mendominasi; layout gallery-shop hybrid.
- Lebar maksimum, padding sisi, jarak antar-section, radius sudut, bayangan, garis pemisah: TIDAK tercatat di kedua sumber — lihat section 12. Build memakai layout toko standar yang netral (container lebar, grid produk) dan menandainya sebagai pendekatan.
- Kartu produk (pola berulang, per Tole): foto, nama produk persis dengan warna dalam kurung siku ("Product Name [Colour]"), harga, dan pemilih ukuran inline di homepage.

## 6. URUTAN SECTION PER HALAMAN
### Homepage (atas ke bawah) — SINTESIS dari kedua sumber; bagian di bawah produk unggulan TIDAK terekam
1. Bar pengumuman — "Free Shipping on Orders Over $150"
2. Header / nav (logo Cairn Provisions Digital, SHOP, COLLABS, WORLD, search, account, cart)
3. Hero carousel — 7 slide (slide 1 terverifikasi Fase 0; slide 2–7 teksnya TIDAK terekam)
4. Produk unggulan / carousel produk (4 produk terekam — lihat 7.3)
5. Di bawah produk unggulan: TIDAK TEREKAM — sisa homepage (koleksi, story, lookbook, footer atas) tidak terverifikasi di fetch Tole; Fase 0 tidak mencatat section lain di homepage. Jangan dikarang — lihat section 12.
6. Footer — TANPA heading kolom (lihat 7.5)

### Halaman koleksi AW26 (/collections/aw26)
1. Bar pengumuman + header (sama dengan homepage)
2. H1 "AW26" — tanpa paragraf intro
3. Kontrol filter + sort + jumlah produk (129 produk)
4. Grid produk (isi tiap produk TIDAK terekam — lihat 7.3 dan section 12)
5. Footer (sama dengan homepage)

### Halaman koleksi collab — VÉRO x Cairn Provisions Digital
1. Bar pengumuman + header (sama dengan homepage)
2. Judul koleksi "VÉRO X Cairn Provisions Digital" (label menu; H1 persis di halaman koleksi TIDAK tercatat)
3. Grid produk collab (hanya 1 produk terekam — lihat 7.3; jumlah total item TIDAK tercatat)
4. Footer (sama dengan homepage)

### Halaman About (/pages/about)
1. Bar pengumuman + header (sama dengan homepage)
2. H1 "ABOUT"
3. Teks About (verbatim yang terekam — lihat 7.4)
4. Footer (sama dengan homepage)

## 7. PER SECTION
### 7.1 Bar pengumuman + Header / nav
- Bar pengumuman (verbatim, Fase 0): "Free Shipping on Orders Over $150"
- Logo: wordmark Cairn Provisions Digital (bentuk persis logo TIDAK tercatat — lihat section 12).
- Menu atas (verbatim, Fase 0, urutan seperti tercantum): SHOP, COLLABS, WORLD; di kanan: search, account, cart.
- Menu SHOP (verbatim): New Arrivals, All, Outerwear, Tops, Bottoms, Shirts, Accessories, Sale, AW26, SS26, Cairn Provisions Digital CLUB, VÉRO X Cairn Provisions Digital, Cairn Provisions Digital X STRIDER, Cairn Provisions Digital X APEX, Cairn Provisions Digital X CORSARO, STELLA MARLOWE X Cairn Provisions Digital, Cairn Provisions Digital X SEAN WHITFORD, Cairn Provisions Digital X MC TAVI, Cairn Provisions Digital X ERIK BRAMANTE.
- Menu COLLABS (verbatim): VÉRO x Cairn Provisions Digital, Cairn Provisions Digital x Stella Marlowe, Cairn Provisions Digital x Strider (plus daftar collab yang sama dengan menu SHOP).
- Menu WORLD (verbatim): ABOUT, RUNWAY, STORES (NYC, LONDON, PARIS), ARTISTS, LOOKBOOKS, MUSIC, FILM.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: pemilih bahasa, pemilih mata uang, toggle gelap/terang di header.

### 7.2 Hero carousel (homepage)
- Carousel 7 slide dengan indikator bernomor 1–7 (per Tole).
- Slide 1 (terverifikasi Fase 0, browser live — build mengikuti ini): teks "VÉRO x Cairn Provisions Digital Out Now", CTA "Shop Now". Gambar: foto campaign (isi persis slide 1 TIDAK tercatat rinci).
- KONFLIK SLIDE 1: catatan Tole (fetch 09:57 UTC) mencatat CTA slide 1 "Shop Cairn Provisions Digital X Halden Motors®" dengan foto campaign Halden Motors x Cairn Provisions Digital (global studio shoot, Spanyol). Fase 0 (browser, 21:20–21:31 WIB hari yang sama) mengamati slide 1 "VÉRO x Cairn Provisions Digital Out Now" + "Shop Now". Build mengikuti Fase 0 (observasi browser live, paling baru). Kemungkinan carousel berotasi / slide pertama berubah sepanjang hari; perlu cek ulang live. Lihat section 12.
- Slide 2–7: teks TIDAK terekam di kedua sumber (Fase 0 mencatat slide hero 2–7 terpotong di tampilan halaman). Jangan dikarang — di replika ditandai dengan penanda.
- Tombol panah / kontrol carousel selain indikator 1–7: TIDAK tercatat — lihat section 12.

### 7.3 Produk unggulan (homepage) + halaman koleksi
- Carousel produk homepage (Fase 0): item AW26, VÉRO, STRIDER; kisaran harga $95–$950. Pemetaan nama produk ke kategori (AW26 vs VÉRO vs STRIDER) TIDAK tercatat.
- Empat produk unggulan terekam persis di fetch Tole (22 Nov 2026, snapshot):
  1. "Cairn Provisions Digital X Halden Motors German Faux Leather Jacket [Black]" — $595.00, ukuran XS S M L XL XXL
  2. "Fur & Herringbone Coat [Green]" — $495.00, ukuran S M L XL XXL
  3. "VÉRO x Cairn Provisions Digital The Trunk Check-In Roller in Cargo" — $428.00 (ukuran TIDAK tercatat)
  4. "Tidewalk Top Cairn Provisions Digital Runner" — $120.00 (ukuran TIDAK tercatat)
- Pola kartu produk: nama persis dengan warna dalam kurung siku, harga, pemilih ukuran inline di homepage (untuk produk 1–2; produk 3–4 ukuran tidak tertangkap di fetch).
- TIDAK ADA tombol "Add to cart" / quick-add yang terlihat di teks fetch — lihat section 12. (Rekomendasi audit format lama Tole untuk MENAMBAH quick-add adalah rekomendasi audit, BUKAN situs asli — aturan Moy melarang menambah; replika TIDAK menambahkan quick-add.)
- Halaman koleksi AW26: H1 "AW26", tanpa paragraf intro, 129 produk. Filter (Fase 0): Availability, Price, Product Type, Size, Color, Artist/Collection. Urutan/sort (Tole, dari halaman "All"): "Featured, Most relevant, Best selling, Alphabetically A-Z, Alphabetically Z-A, Price low to high, Price high to low, Date old to new, Date new to old" — ringkasan Fase 0: Featured/Best selling/A–Z/Price/Date (konsisten, hanya diringkas). Daftar isi 129 produk TIDAK terekam — di replika hanya jumlah + kontrol yang dibangun, grid produk ditandai (lihat laporan verifikasi).
- Halaman koleksi VÉRO x Cairn Provisions Digital: hanya produk no. 3 di atas yang terekam sebagai item collab VÉRO; jumlah total item dan produk lain TIDAK tercatat.

### 7.4 About (/pages/about)
- H1 (verbatim, Fase 0): "ABOUT"
- Teks pembuka (verbatim, Fase 0): "Cairn Provisions Digital is an art and fashion brand based in New York. It was founded by Rory Delane in 2011 as a creative collective..."
- Lanjutan teks (Fase 0, dicatat sebagai ringkasan isi — BUKAN verbatim penuh): mulai menjual kaos di flea market Brooklyn; kalimat verbatim yang terekam: "In recent years, we've worked with the likes of Strider, Maison Atelier Group, Apex, and more, and shown in Paris Runway Week every year since 2019"
- Kalimat di antara kedua kutipan verbatim di atas (teks lengkap paragraf) TIDAK terekam verbatim penuh — di replika, bagian yang tidak verbatim ditandai dengan penanda, jangan dikarang.
- Detail dari halaman story toko (".001 — The Story of Cairn Provisions Digital", per catatan Tole — TIDAK terverifikasi di Fase 0): Rory Delane mulai mencetak kaos umur 15 bersama teman, pertama sebagai SHTS (Stone Hearth T-Shirts), lalu Cairn Provisions Digital; Januari 2023 ia menjadi desainer menswear tamu pertama Maison Verane; kolaborasi meliputi Strider, Sandora, Fizzco, Ivy + Juniper, dan Woolhaus. Detail ini dicatat sebagai laporan Tole atas halaman story, BUKAN teks About yang terverifikasi — jangan disajikan sebagai kutipan verbatim About. KONFLIK tahun pendirian: Tole menulis founded 2013; teks About live (Fase 0) menulis 2011 — build mengikuti 2011.

### 7.5 Footer
- Footer TANPA heading kolom (terverifikasi Fase 0).
- Isi footer (Fase 0): "©2026, Cairn Provisions Digital", Account, Contact, Terms and Policies, tautan sosial, dan signup email "Join our email list — Get exclusive deals, new drops and updates".
- Label tombol signup / placeholder field email / daftar tautan sosial persis (nama platform) TIDAK tercatat — lihat section 12.
- Baris copyright persis: "©2026, Cairn Provisions Digital" (seperti tercantum di Fase 0).

## 8. KOMPONEN & INTERAKSI
- Hero carousel: slideshow gambar 7 slide dengan indikator bernomor 1–7; CTA per slide ("Shop Now" di slide 1). Perilaku autoplay / interval / transisi TIDAK tercatat — di replika carousel bisa diklik lewat indikator 1–7 (model interaksi yang terekam: indikator bernomor), tanpa autoplay yang dikarang.
- Kartu produk: foto, nama dengan warna dalam kurung siku, harga, pemilih ukuran inline (produk 1–2). TIDAK ADA quick-add / tombol add-to-cart yang terekam di fetch — jangan ditambahkan.
- Filter & sort koleksi: filter Availability, Price, Product Type, Size, Color, Artist/Collection; sort Featured / Most relevant / Best selling / Alphabetically A-Z / Z-A / Price low to high / high to low / Date old to new / new to old. Perilaku filter (apakah mengubah isi tanpa reload) TIDAK tercatat rinci — di replika kontrol ditampilkan sebagai kontrol (dropdown/select) tanpa perilaku filter live yang dikarang.
- Menu dropdown SHOP / COLLABS / WORLD: isi daftar tercatat (7.1); perilaku buka/tutup persis (hover vs klik) TIDAK tercatat — di replika dibuka saat hover (perilaku dropdown standar) dan ditandai sebagai pendekatan.
- Search, account, cart: hanya keberadaannya yang tercatat (ikon/tautan di header); isi panel/drawer, hasil pencarian, dan isi keranjang TIDAK tercatat — tidak dibangun isinya; tautan memakai penanda.
- Pengalaman imersif Cairn Provisions Digital (cairnprovisionsdigital.example, per Lowfloor Studio — BUKAN bagian toko ini, dicatat di sini hanya supaya tidak dicampur): paint-to-reveal intro (lukisan eksterior toko Brooklyn → pengguna "melukis" dengan mouse untuk mengungkapnya), interior fotorealistis, ruangan (CairnMarket — supermarket retro 50-an dengan pakaian di rak; perpustakaan umum biru; galeri seni; studio desain dan screen-printing; studio foto; studio podcast), lukisan animasi sebagai portal, jukebox Wurlo yang bisa dimainkan, karya animasi "La Casa". Flagship fisik: 58 Ember Street, Williamsburg, ruang 10.000 sq ft. SEMUA ini TIDAK diamati secara visual di kedua sumber (deskripsi dari blog/wawancara Lowfloor Studio) dan TIDAK dibangun di replika toko ini. Jangan membangun paint-reveal, jukebox, atau strip ruangan dari deskripsi ini — itu bukan observasi toko live.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Loader/preloader toko: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 12 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel 7 slide ganti slide via indikator 1–7 | klik | Klik indikator bernomor 1–7 mengganti slide; autoplay/interval/transisi tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 2 | Paint-to-reveal intro Cairn Provisions Digital | mouse | Pengguna "melukis" dengan mouse untuk mengungkap lukisan eksterior toko; BUKAN bagian toko ini (cairnprovisionsdigital.example terpisah), dicatat supaya tidak dicampur | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Lukisan animasi sebagai portal (World) | auto | Lukisan animasi menjadi portal ke scene 3D live | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Jukebox Wurlo bisa dimainkan (World) | klik | Jukebox Wurlo di dalam pengalaman World bisa dimainkan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Navigasi ruangan World | klik | Pengunjung menjelajah ruangan (CairnMarket, perpustakaan biru, galeri, studio desain/screen-printing, studio foto, studio podcast) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Dropdown SHOP / COLLABS / WORLD buka — mega-menu SHOP | hover | Menu dropdown dibuka saat hover (perilaku standar, pendekatan); hover vs klik tidak tercatat. Live 23 Nov 2026 (SHOP): panel putih full-width turun di bawah header, kategori dua kolom + 3 produk featured di kanan dengan soft shadow di tepi bawah panel, "SHOP" mendapat up-caret | tidak tercatat | Terverifikasi (live 23 Nov 2026 — SHOP mega-menu; COLLABS/WORLD tetap sumber Fase 0 / riset) |
| 7 | Elemen video/audio/peta/3D di homepage toko | auto | Tidak ada video/audio/peta/3D di homepage toko | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 8 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Hero carousel autoplay | auto (alleged) | DIBANTAH observasi live 23 Nov 2026: slide 1 (model jaket hijau, "VÉRO x Cairn Provisions Digital Out Now") TIDAK maju dalam >10 detik di halaman — masih "Slide 1 of 7" setelah timed wait 8 detik — padahal kontrol menunjukkan "Pause slideshow" (state playing). Interval autoplay persis tidak tercatat (mungkin interval jauh lebih lama, atau autoplay ditekan di browser ini) | tidak tercatat | DIBANTAH observasi live — tidak teramati dalam window >10 detik (live 23 Nov 2026) |
| 10 | Loader/preloader toko | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Filter/sort koleksi (live vs reload) | klik | Perilaku filter/sort tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ubah filter/sort koleksi, catat apakah halaman reload atau berubah langsung |
| 13 | Teks slide hero 2–7 | auto | Teks slide 2–7 tidak terekam (terpotong di tampilan). Live 23 Nov 2026, slide 2 teramati via manual advance: Halden 300 GT silver di atas rumput, pill "Shop Cairn Provisions Digital X Halden Motors®"; slide 3–7 tetap tidak terekam | tidak tercatat | BELUM TERAMATI (sebagian: slide 2 teramati 23 Nov 2026; slide 3–7 tetap belum) — perlu observasi ulang: putar carousel dan catat teks tiap slide |
| 14 | Hero slideshow manual advance | klik "Next slide" | Gambar hero full-bleed berubah ke slide berikutnya: slide 1 (model jaket hijau) → slide 2 (Halden 300 GT silver di atas rumput, pill "Shop Cairn Provisions Digital X Halden Motors®"). Selesai di screenshot setelah klik; tidak ada crossfade/slide mid-frame yang tertangkap, tetap di slide 2 selama sisa kunjungan | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 15 | Video playlist slide | klik "Video 3 of 8" | Playlist slide horizontal kiri satu video: video tengah berubah dari Video 2 (orang ber-headscarf, latar skyline oranye) ke Video 3 (pria jas biru melompat melewati wajah kacamata raksasa di atas oranye); video off-centre faded/keputihan (opacity berkurang), tengah fully opaque; label update ke "Video 3 of 8". Selesai di screenshot setelah klik | tidak tercatat | Terverifikasi (live 23 Nov 2026) |
| 16 | FW26 video playback | scroll into view | Playback tidak bisa dikonfirmasi: selama 6 detik browser melaporkan "Nothing played" (video muted) dan frame tengah tidak menunjukkan perubahan frame yang terlihat antara dua screenshot 6 detik berselang; kontrol masih menunjukkan "Pause video" (state playing). Mungkin loop lambat/statis, atau playback macet di browser ini; perlu Chrome Jo. Keberadaan playlist video (8 video FW26) teramati live — berbeda dengan catatan Fase 0 "tidak ada video di homepage" (lihat §12) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo |
| 17 | Carousel produk (Halden Motors, AW26, VÉRO x Cairn Provisions Digital, Tidewalk) | klik "Next slide" di tiap carousel | Gerakan slide belum dites: carousel tidak diklik selain video playlist | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Next slide" tiap carousel dan catat gerakannya |
| 18 | Scroll reveal | scroll | Section translate ke atas bersama halaman; tidak ada scroll reveal/fade yang teramati | tidak tercatat | BELUM TERAMATI — tidak teramati di observasi 23 Nov 2026 |
## 9. ALUR (jika ada)
- Alur belanja yang teramati: hero carousel → produk unggulan dengan pemilih ukuran → browsing koleksi dengan sorting (halaman "All" / AW26) → (detail produk, keranjang, checkout TIDAK teramati).
- Halaman detail produk, keranjang, dan checkout TIDAK tertangkap di kedua sumber — alurnya tidak bisa ditulis lengkap; jangan dikarang. Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.
- Satu-satunya alur lain: navigasi — klik tautan nav/menu → halaman terkait; klik "Account" → halaman akun (tidak dimasuki).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text/DOM fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Pengalaman 3D World disebut GPU-heavy oleh Lowfloor Studio (multiple render textures, reveal mask low-resolution) — itu soal World, bukan toko, dan performanya tidak diukur di sini.

## 11. YANG TIDAK ADA
- Tidak ada testimonial/quote yang ditemukan di homepage (Fase 0).
- Tidak ada video, audio, peta, atau embed 3D yang terlihat di homepage toko (Fase 0).
- Tidak ada pemilih bahasa / mata uang, tidak ada toggle gelap/terang (Fase 0).
- Tidak ada heading kolom di footer (Fase 0).
- Tidak ada paragraf intro di halaman koleksi AW26 (Fase 0).
- Tidak ada tombol quick-add / add-to-cart yang terekam di kartu produk homepage (fetch Tole).
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada entry point yang terlihat dari toko ke pengalaman Cairn Provisions Digital di teks fetch Tole (temuan audit Tole; header/nav fetch tidak tertangkap, jadi ini TIDAK terverifikasi penuh — lihat section 12).
- Pengalaman 3D Cairn Provisions Digital (paint-reveal, jukebox, ruangan) TIDAK ADA di toko cairnprovisionsdigital.example yang direplikasi — jangan ditambahkan.
- Rekomendasi audit format lama Tole (tambah entry "Enter Cairn Provisions Digital" persisten, tambah tombol "Skip intro — Enter the store", tambah quick-add, tambah story strip "Brooklyn-born, painted by hand, worn everywhere", bangun satu halaman yang menggabungkan toko + World sebagai hero) adalah REKOMENDASI AUDIT, bukan situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK TAHUN PENDIRIAN: Tole menulis founded 2013; teks About live (Fase 0) menulis 2011. Build mengikuti Fase 0 (2011). Perlu cek ulang teks About live.
- KONFLIK SLIDE 1 HERO: Tole (fetch 09:57 UTC) mencatat CTA "Shop Cairn Provisions Digital X Halden Motors®" + foto campaign Halden Motors (Spanyol); Fase 0 (browser 21:20–21:31 WIB) mengamati "VÉRO x Cairn Provisions Digital Out Now" + "Shop Now". Build mengikuti Fase 0. Kemungkinan carousel berotasi / slide pertama berubah; perlu cek ulang live.
- KONFLIK AUTOPLAY HERO (observasi live 23 Nov 2026, Fase 2 batch 2): klaim autoplay hero slideshow DIBANTAH — slide 1 (model jaket hijau, "VÉRO x Cairn Provisions Digital Out Now") TIDAK maju dalam >10 detik di halaman (masih "Slide 1 of 7" setelah timed wait 8 detik), padahal kontrol menunjukkan "Pause slideshow" (state playing). Interval autoplay persis tidak tercatat — mungkin interval jauh lebih lama, atau autoplay ditekan di browser ini. Build TIDAK mengandung autoplay, jadi build konsisten dengan observasi ini.
- KONFLIK VIDEO HOMEPAGE: Fase 0 (§11) mencatat tidak ada video di homepage toko, tetapi observasi live 23 Nov 2026 menemukan region "Video playlist" (8 video Cairn Provisions Digital FW26) di homepage; playback video FW26 BELUM TERAMATI (muted, tidak ada perubahan frame dalam 6 detik — lihat §8A no. 16). Sisa homepage di bawah produk unggulan tetap belum terekam penuh.
- Teks slide hero 2–7 TIDAK terekam di kedua sumber (terpotong di tampilan halaman, per Fase 0).
- Sisa homepage di bawah produk unggulan (koleksi, story, lookbook, section lain, urutan relatifnya) TIDAK terekam — fetch Tole hanya menangkap hero + 4 produk; Fase 0 tidak mencatat section lain. Homepage replika hanya membangun bagian yang terekam + footer.
- Teks lengkap About di antara dua kutipan verbatim (7.4) TIDAK terekam verbatim penuh; detail story ".001" (umur 15, SHTS, LV Januari 2023, kolaborasi Sandora/Fizzco/Ivy + Juniper/Woolhaus) berasal dari catatan Tole atas halaman story, tidak terverifikasi di Fase 0.
- Daftar isi 129 produk AW26 TIDAK terekam (hanya jumlah + filter + sort). Pemetaan 4 produk unggulan ke kategori AW26/VÉRO/STRIDER TIDAK tercatat.
- Jumlah total item dan isi koleksi VÉRO x Cairn Provisions Digital selain 1 produk terekam TIDAK tercatat; URL persis halaman koleksi collab TIDAK tercatat.
- URL tiap item menu SHOP/COLLABS/WORLD (kecuali /collections/aw26 dan /pages/about) TIDAK tercatat; di replika tautan yang URL-nya tidak tercatat memakai href "#" dengan komentar penjelas, kecuali AW26, VÉRO, dan About yang dibangun.
- Bentuk persis logo/wordmark Cairn Provisions Digital, perilaku header saat scroll, kontrol carousel selain indikator 1–7, perilaku filter/sort (live vs reload), isi panel search/cart/account, label tombol signup email + placeholder field + daftar sosial persis, judul halaman (title tag), loader/preloader — TIDAK tercatat.
- Ukuran produk 3–4 (VÉRO Trunk, Tidewalk Runner) TIDAK tertangkap di fetch Tole.
- Apakah ada entry point toko → Cairn Provisions Digital: TIDAK terverifikasi penuh (nav tidak tertangkap di fetch Tole; Fase 0 tidak mencatatnya di menu WORLD — menu WORLD berisi ABOUT, RUNWAY, STORES, ARTISTS, LOOKBOOKS, MUSIC, FILM, tanpa item "World" yang eksplisit).
- Semua warna dan font: TIDAK ADA hex atau nama font yang dipublikasikan — deskriptif saja, jangan diklaim sebagai nilai stylesheet.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login (Account): isi tidak teramati, tidak dibangun.
- Konten dinamis: harga/stok adalah snapshot 22 Nov 2026 (kisaran carousel $95–$950; AW26 = 129 item).
- Foto/gambar berhak cipta: foto campaign dan foto produk tidak bisa disalin mentah — replika memakai stand-in (blok warna + label deskriptif), dicatat sebagai perbedaan di laporan verifikasi.
- Godly detail page tidak bisa dibuka 22 Nov 2026 (redirect cairnprovisionsdigital.example → another gallery domain); tidak ada skor/deskripsi galeri Godly yang terverifikasi.
