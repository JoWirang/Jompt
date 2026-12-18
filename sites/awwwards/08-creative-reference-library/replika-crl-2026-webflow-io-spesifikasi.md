# SPESIFIKASI REPLIKA — Monograph Studio (MSL®)
# URL: https://monographstudio.example
# JENIS SITUS: Marketplace / direktori — direktori referensi kreatif terkurasi
# Tanggal observasi: 22 Nov 2026 (observasi live Fase 1: awwwards-research-2-2026-11-22.md, bagian 3; Fase 0: awwards-fase-0-batch1-2026-11-22.md, bagian 08)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-2-2026-11-22.md (bagian "3. Monograph Studio (MSL®)") dan ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md (bagian "08. Monograph Studio (CRL)").
# Awwwards: SOTD 10 November 2026, skor 7.44/10 (Design 7.60, Usability 7.09, Creativity 7.64, Content 7.44); DEV Award 7.57/10. Kreator: Dimas Aryo, Jonah Bell. Awwwards URL: https://monographstudio.example

---

## 1. IDENTITAS
- Nama situs: Monograph Studio (MSL®)
- URL: https://monographstudio.example
- JENIS SITUS: Marketplace / direktori — direktori referensi kreatif terkurasi. Bukan toko (tidak ada harga, keranjang, atau checkout), bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat di observasi — lihat §12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan di mana pun.
- Halaman utama (ditiru dulu): Home / Index — https://monographstudio.example — dicapai lewat logo header dan tautan "Index".
- Halaman 2: The Library — https://monographstudio.example (terverifikasi) — dicapai lewat tautan header "Library²⁰" dan tombol "Enter Library →" di homepage.
- Halaman 3: About — https://monographstudio.example (terverifikasi) — dicapai lewat tautan header "About".
- Hierarki: Home → Library → overlay detail per referensi (tanpa URL terpisah yang teramati; mis. Orson Vale "Maison Quillard Men's SS19"). Detail referensi tampil sebagai overlay/panel di atas halaman Library, bukan halaman sendiri.
- Urutan replikasi: Homepage, lalu Library, lalu About.
- Sifat konten: STATIS dan terkurasi (20 referensi tetap). Referensi menaut keluar ke media eksternal (tautan "Watch" di tampilan detail; kemungkinan embed YouTube/Spotify atau tautan keluar — tidak terkonfirmasi di homepage itu sendiri). Tanpa peta atau 3D yang teramati. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema gelap (latar hitam di Library); tanpa toggle terang/gelap.

## 3. PALET WARNA (perkiraan visual)
- Warna yang dipublikasikan Awwwards (verbatim, hanya dua): `#000000`, `#FFFFFF` — palet struktural situs.
- Bidang homepage yang teramati live: sage grey-green (hijau-abu muted) dengan teks dark-grey — dideskripsikan dengan kata-kata saja; JANGAN invent hex untuknya.
- Halaman Library yang teramati live: hitam dengan teks putih.
- Tombol "Enter Library →": pill putih.
- Panel detail item: latar tidak tercatat — lihat §12.
- Tidak ada warna aksen lain yang teramati.

## 4. TIPOGRAFI
- Wordmark "MSL®": grotesque condensed yang berat, huruf saling mengunci seperti stempel (interlocked). Dipakai untuk logo header dan lockup raksasa homepage.
- Heading: grotesque condensed uppercase yang sama, ukuran sangat besar ("Monograph Studio", "MSL® / V.01 / (2026)").
- Body dan label: kecil, polos, dan presisi, dengan anotasi bernomor "(1)", "(2)" dan hitungan superscript ("Library²⁰") — memberi kesan katalog/index yang terarsip.
- Berat font yang teramati: wordmark/heading BERAT (heavy, condensed); body/label kecil dan polos (regular, teramati). Jangan menebak berat di luar itu.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed berat + sans kecil yang mirip.
- Radius sudut: tombol "Enter Library →" berbentuk pill (membulat penuh). Radius elemen lain tidak tercatat — lihat §12.
- Bayangan: tidak tercatat — lihat §12.
- Garis pemisah: tidak tercatat secara spesifik — lihat §12.

## 5. LAYOUT UMUM
- Header persisten, kecil dan tenang, identik di kedua halaman (Home dan Library).
- Homepage: bidang sage grey-green full-screen; konten tersusun vertikal: pernyataan intro beranotasi, lockup raksasa, tally isi, pernyataan kedua, inisial "M/S", tombol pill "Enter Library →" di tengah bidang.
- Halaman Library: bidang hitam; bar filter di atas, daftar/wheel gallery di bawah.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat dalam angka — lihat §12.
- Tidak ada container sempit yang teramati; layout mengikuti bidang penuh.

## 6. URUTAN SECTION PER HALAMAN
Homepage / Index (atas ke bawah):
1. Header (persisten)
2. Intro loader (bertahap — huruf raksasa merakit sebelum tombol "Enter Library" muncul; lihat §8)
3. Pernyataan intro beranotasi "(1)"
4. Lockup raksasa "MSL® / V.01 / (2026)"
5. Tally isi berdasarkan format
6. Pernyataan kedua beranotasi "(2)"
7. Inisial "M/S"
8. Tombol pill "Enter Library →" (tengah bidang)
9. Footer (letter Playground — huruf di footer merespons permainan; isi footer tidak tercatat — lihat §12)

Library /library (atas ke bawah):
1. Header (persisten, sama dengan homepage)
2. Filter bar (format filters + RANDOMISE + INDEX + SORT BY [RANDOM])
3. Daftar referensi — WebGL wheel gallery (menurut Awwwards; tidak terpaint saat observasi)
4. Overlay/panel detail item (muncul saat item dibuka)

About /about:
- Halaman terverifikasi ada (URL terverifikasi), tetapi ISINYA TIDAK TERCATAT dalam observasi — lihat §12.

## 7. PER SECTION
### 7.1 Header (persisten, semua halaman)
- Kiri-atas: logo MSL yang saling mengunci (interlocked) dengan teks "Monograph Studio®" dalam dua baris di samping/bawahnya.
- Kanan-atas: tiga tautan, berurutan: "Index" (digarisbawahi saat aktif), "Library²⁰" (angka 20 adalah superscript — hitungan jumlah referensi), "About".
- Kecil, tenang, dan identik di kedua halaman (Home dan Library).
- Tidak ada: tombol CTA, kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live.

### 7.2 Index / home — pernyataan intro
- Paragraf beranotasi, berlabel "(1)", verbatim:
  - "MSL® is a curated library of creative references, built from work that has proven its value through time."

### 7.3 Index / home — lockup raksasa
- Lockup raksasa, verbatim: "MSL®" dengan "/ V.01" dan "(2026)" — pernyataan edisi berversi dan bertanggal, seolah perpustakaan ini adalah sebuah publikasi.
- Urutan elemen lockup: "MSL® / V.01 / (2026)".

### 7.4 Index / home — tally isi
- Tally koleksi berdasarkan format, verbatim, dalam urutan ini:
  - "(2) Books"
  - "(2) Albums"
  - "(9) Videos"
  - "(3) Playlist"
  - "(2) Films & documentaries"
- Total: 20 referensi.

### 7.5 Index / home — pernyataan kedua
- Paragraf beranotasi, berlabel "(2)", verbatim sejauh yang tercatat:
  - "The library spans a range of formats, including interviews, films, books, and music. From long-form…"
  - CATATAN: kalimat ini TEREKAM TERPOTONG di observasi ("From long-form…" adalah akhir catatan, bukan akhir kalimat asli) — kelanjutannya tidak tercatat; jangan dikarang. Lihat §12.
- Sepasang inisial menutup halaman: "M/S" (inisial para kreator).

### 7.6 Enter Library
- Satu-satunya call to action di homepage: tombol pill putih "Enter Library →" — muncul di tengah bidang grey-green; mengkliknya navigasi ke /library.
- Tidak ada tombol lain di homepage.

### 7.7 Library — filter bar
- Di atas bidang hitam, satu baris filter, verbatim, berurutan: "ALL" / "BOOKS" / "ALBUMS" / "VIDEOS" / "PLAYLIST" / "FILMS & DOCS".
- Kontrol di kanan: "RANDOMISE", "INDEX", dan "SORT BY [RANDOM]".
- Daftar itu sendiri adalah WebGL wheel gallery (menurut Awwwards) dan TIDAK terpaint di browser observasi — halaman Library tetap void hitam.

### 7.8 Library — panel detail item
- Membuka sebuah item menampilkan overlay/panel detail. Teramati di konten halaman untuk item 01, verbatim:
  - Judul: "Orson Vale: 'Everything I Do References Something Greater than Myself'"
  - "IN COLLECTION: 01"
  - "COLOUR: Black"
  - "FORMAT: Video"
  - "YEAR: 2017"
  - "DURATION: 1hr 10m"
  - Tombol: "Watch"
  - Kontrol: "CLOSE"
- Panel juga membawa penanda indeks kecil "01" dan mark "MSL®".
- Item 01 adalah SATU-SATUNYA item yang detailnya tercatat. 19 referensi lainnya TIDAK tercatat — jangan dikarang; daftar mereka di §12 sebagai belum tercatat.
- Contoh lain yang disebut di Fase 0 (tanpa URL terpisah): Orson Vale "Maison Quillard Men's SS19" — ini adalah contoh item di hierarki, bukan detail yang tercatat penuh.

### 7.9 About /about
- Halaman terverifikasi ada di https://monographstudio.example dan dicapai dari tautan header "About".
- Isi halaman (teks, section, gambar) TIDAK TERCATAT dalam observasi — lihat §12.

### 7.10 Footer
- Footer ada dan memiliki elemen "Footer letter Playground" (menurut Awwwards: huruf di footer merespons permainan).
- Isi footer (teks, tautan, copyright) TIDAK TERCATAT dalam observasi — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Intro Loader (terverifikasi live 23 Nov 2026): preloader layar penuh abu-hijau dengan huruf "MSL" berjarak lebar yang menyatu; hero masih tersembunyi setelah 5 detik dan terlihat pada ~15 detik setelah tab dibuka; tidak ada counter persentase. Pill "Enter Library →" muncul di tengah saat scroll (bukan setelah klik).
- WebGL Wheel Gallery (terverifikasi live 23 Nov 2026): daftar Library adalah wheel gallery yang merender dan berputar terikat scroll (lambat/eased) — membatalkan batasan 22 Nov bahwa halaman Library tetap void hitam.
- List to carousel Transition (menurut Awwwards): daftar berubah (morph) menjadi tampilan carousel.
- Footer letter Playground (menurut Awwwards): huruf di footer merespons permainan (play).
- Filtering / randomising / sorting: mengurutkan ulang wheel. Opsi filter: ALL / BOOKS / ALBUMS / VIDEOS / PLAYLIST / FILMS & DOCS; kontrol RANDOMISE dan SORT BY [RANDOM].
- Panel detail item: dibuka dari item di Library; berisi metadata (nomor koleksi, warna, format, tahun, durasi), tombol "Watch", kontrol "CLOSE".
- Teks scramble/glitch: TIDAK teramati di situs ini.
- State komponen: loading state teramati (intro loader bertahap). Empty/no-data state, error state, disabled state, hover state: tidak teramati / tidak tercatat — lihat §12.
- Pagination / "load more" / infinite scroll: tidak tercatat — lihat §12.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 12 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader "MSL" | load | Preloader layar penuh abu-hijau; huruf "MSL" berjarak lebar menyatu (converge) | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 2 | Hero terungkap setelah load | load (waktu) | Hero masih tersembunyi setelah 5 detik; terlihat pada ~15 detik setelah tab dibuka; tidak ada counter persentase yang terlihat | ~15 detik hingga hero terlihat; easing tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 3 | Tidak ada gerakan kontinu saat diam | — (diam) | Tidak ada gerakan kontinu yang teramati saat diam, baik di hero maupun di roda Library (roda diam setelah entrance; tidak ada rotasi otomatis dalam tunggu 5 detik) | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 4 | Hero pinned — bentuk geometris hitam morph/scale | scroll | Hero pinned; bentuk geometris hitam berubah bentuk/menskala mengikuti scroll | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 5 | Paragraf intro "(1)" dan "(2)" fade/slide-in | scroll | Paragraf "(1) …a curated library of references…" dan "(2) …" fade/slide-in saat scroll | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 6 | Pill putih "Enter Library →" muncul di tengah | scroll | Pill putih "Enter Library →" muncul di tengah bidang saat scroll | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 7 | Roda foto Library berputar terikat scroll | scroll | Di /library, scroll memutar roda foto (lambat/eased): foto miring, kartu Orson Vale bergerak ke atas/kanan, foto baru masuk dari tepi; counter berjalan 1–20 | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 8 | Hover "Enter Library" | hover | Hover "Enter Library" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 9 | Hover baris di tampilan List | hover | Di tampilan List, hover baris menyorotnya putih dan seketika mengganti headline raksasa dan gambar cover kanan bawah ke entri itu (terlihat: "4 Quiet Engine / Collected Room Tones 85-92 / 1992") | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 10 | Transisi halaman hitam ke /library | klik "Enter Library" | Klik "Enter Library" memicu transisi halaman hitam ke /library | ~5 detik; easing tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 11 | Panel detail putih meluncur turun | klik kartu tengah Orson Vale | Panel detail putih meluncur turun dari atas menutupi roda yang ter-blur (foto, "Place The Long Title Here", deskripsi, "(1hr 10m)", "Watch →", "CLOSE") | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 12 | Beralih ke tampilan List | klik "List" | "List" beralih ke daftar huruf raksasa berisi 20 entri (Orson Vale, Kit Marlow, Bright Star Series, Quiet Engine, Aldo Renn, Mirobe, Edmund Lask, Perry Lowell, Hazy Cinema, Rho Carter, Doodlewise, The Snowdrifts, OFA, Martin Hale, Simmer Soul, Teddy Rowe, Outline, Le Matelot Sol, Maker Minds) | tidak tercatat | Terverifikasi (observasi live Chrome Jo, 23 Nov 2026) |
| 13 | List to carousel transition | klik | Klaim lama: daftar berubah (morph) menjadi tampilan carousel — yang teramati 23 Nov justru tampilan List berupa daftar huruf raksasa 20 entri, bukan carousel | tidak tercatat | TIDAK terverifikasi di observasi |
| 14 | Footer letter playground | mouse | Huruf di footer merespons permainan (play, menurut Awwwards); tidak teramati live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: mainkan huruf footer dan amati responsnya |
| 15 | Filter / Randomise / Sort mengurutkan ulang wheel | klik | Filter, randomise, dan sorting mengurutkan ulang wheel; animasi pengurutan tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: uji filter/randomise/sort dan amati animasi pengurutan |
| 16 | Teks scramble/glitch | scroll | Tidak ada scramble/glitch yang terlihat di sesi ini — "tidak teramati", bukan "tidak ada" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah ada teks scramble/glitch di halaman Library |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi — klik "Enter Library →" atau "Library²⁰" → halaman /library; klik item di Library → overlay detail; klik "Watch" → media eksternal (kemungkinan embed YouTube/Spotify atau tautan keluar — tidak terkonfirmasi); klik "CLOSE" → menutup panel detail; klik "Index" / logo → homepage; klik "About" → /about.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat dalam observasi). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (DEV Award mencatat Responsive Design 7.80/10, tetapi itu skor Awwwards, bukan observasi layout.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA lain di homepage selain "Enter Library →".
- Tidak ada popup, modal (selain panel detail item), atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada video player, audio, peta, atau penampil 3D yang teramati di homepage (media eksternal hanya lewat tautan "Watch" di panel detail).

## 12. YANG BELUM PASTI
- BATASAN RENDERING (PENTING, jujur): live site hanya sebagian ter-render saat observasi 22 Nov 2026 — header (logo MSL, "Monograph Studio®", Index / Library²⁰ / About) terpaint dengan benar di bidang sage grey-green, dan teks homepage ada di halaman, TETAPI tipografi intro raksasa dan daftar library TIDAK pernah terpaint secara visual: homepage tetap bidang grey-green kosong dan halaman Library tetap void hitam. Panel detail item pertama ada di konten halaman dan dideskripsikan di §7.8. Pengalaman yang dimaksud — WebGL wheel gallery dengan transisi list-to-carousel — berasal dari elemen Awwwards, diberi label sebagai demikian. Semua yang menyangkut tampilan visual wheel, ukuran/posisi lockup raksasa, dan perilaku transisi list-to-carousel adalah APPROXIMATION berdasarkan catatan, bukan verifikasi visual.
- Warna: bidang homepage sage grey-green dengan teks dark-grey, dan halaman Library hitam dengan teks putih — nada teramati itu dideskripsikan dengan kata-kata saja; JANGAN invent hex untuknya. Hanya #000000 dan #FFFFFF yang dipublikasikan Awwwards.
- Isi halaman About (/about): tidak tercatat — halaman terverifikasi ada, isinya belum diobservasi.
- Isi footer: tidak tercatat (teks, tautan, copyright) — hanya elemen "Footer letter Playground" yang diketahui dari Awwwards.
- Kalimat pernyataan kedua "(2)": terekam terpotong di "From long-form…" — kelanjutannya tidak tercatat.
- 19 dari 20 referensi Library: HANYA item 01 yang tercatat detailnya. Judul, format, tahun, durasi, warna, dan metadata 19 referensi lainnya belum tercatat — jangan dikarang.
- Tampilan visual panel detail (latar, posisi, ukuran, tipografi) tidak tercatat — hanya isi teksnya yang tercatat.
- Tujuan tautan "Watch" (embed YouTube/Spotify vs tautan keluar) tidak terkonfirmasi.
- Judul halaman (title tag), meta, dan favicon: tidak tercatat.
- Lebar maksimum, padding sisi, jarak antar-section, radius sudut (selain pill "Enter Library →"), bayangan, garis pemisah: tidak tercatat dalam angka.
- Hover state, empty/no-data state, error state, disabled state: tidak teramati.
- Pagination / "load more" / infinite scroll: tidak tercatat apakah ada.
- Layout tablet/mobile: belum terverifikasi.
- Foto/gambar berhak cipta: referensi (sampul buku, album, still film) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (panel/placeholder sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada yang teramati — koleksi 20 referensi adalah statis/terkurasi; bila ada perubahan isi di situs live, replika ini adalah snapshot observasi 22 Nov 2026.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Revisi 23 Nov 2026 (observasi live Chrome Jo, inspeksi-animasi-fase2-chrome-queue-a-2026-11-23.md): wheel Library kini teramati merender dan berputar terikat scroll — membatalkan batasan rendering 22 Nov bahwa /library tetap void hitam.
- KONFLIK 23 Nov: klaim "list-to-carousel morph" (Awwwards) TIDAK terverifikasi — yang teramati adalah tampilan List berupa daftar huruf raksasa 20 entri, bukan carousel (lihat §8A baris 13).
- KONFLIK 23 Nov: panel detail Orson Vale yang teramati live menampilkan judul "Place The Long Title Here" (bukan judul lengkap di §7.8), deskripsi, "(1hr 10m)", "Watch →", "CLOSE" — judul di §7.8 perlu verifikasi ulang.
- KONFLIK 23 Nov: klaim lama "tombol Enter Library baru muncul setelah klik/scroll" digantikan — hero terungkap ~15 detik setelah tab dibuka dan pill muncul di tengah saat scroll; klik tidak diperlukan.
- DevTools tidak terbuka di Chrome Jo (23 Nov) — tidak ada durasi/easing/keyframes yang terukur; semua durasi di §8A adalah pengamatan berwaktu saja.
