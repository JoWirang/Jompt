# Prompt Replika 1:1 — ChronoBox House (iOS Browse & Discover)

- **URL Mobbin:** https://chronoboxhouse.example
- **JENIS:** Layar aplikasi iOS — browse & discover (satu layar; capture terpotong di tengah baris kartu)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "ChronoBox House" (iOS Browse & Discover) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah tab bar bawah (capture terpotong di tengah baris kartu; tidak ada tab bar bawah yang terlihat) dan jangan mengarang isi kartu ke-3 (teksnya tidak terbaca di capture).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — ChronoBox House (iOS Browse & Discover)

- **URL Mobbin:** https://chronoboxhouse.example
- **JENIS:** Layar aplikasi iOS — browse & discover (satu layar; capture terpotong di tengah baris kartu)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: ChronoBox House
- URL Mobbin: https://chronoboxhouse.example
- Jenis: layar aplikasi iOS — browse & discover
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "ChronoBox House iOS Browse & Discover Screen"
- Mobbin tags: "Browse & Discover", "Selecting & Choosing". Alt text: "ChronoBox House iOS Browse & Discover Screen containing Page Control, Hero Image & Icon UI elements".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari alur browse & discover: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih di bawah hero.
- Foto hero: foto berwarna hangat (orang duduk di luar ruangan saat piknik / meja di tepi air, cahaya siang hangat).
- Search bar: pill putih tembus pandang di atas foto; ikon dan teks di baris search berwarna putih.
- Headline hero "Things to do": putih, bold, besar.
- Pill "Choose destination": putih dengan teks gelap; ikon pin lokasi dan chevron berwarna gelap.
- Label kategori: teks abu-abu gelap kecil; ikon kategori berwarna-warni dan datar (oranye, merah-oranye, kuning-oranye, biru, biru kehijauan pucat, ungu, oranye).
- Pagination dots: satu titik oranye (aktif) dan satu titik abu-abu pucat.
- Kartu: foto memenuhi kartu; teks kartu gelap di atas putih di bawah foto; bintang rating oranye / kuning; harga gelap bold; "Best Price Guarant..." oranye kecil.
- Kartu 1: foto udara berwarna biru kehijauan (pantai pulau berbentuk palem).
- Kartu 2: foto senja menara Burj Khalifa di atas skyline kota.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Headline hero "Things to do": bold putih, besar.
- Search placeholder: teks abu-abu (di atas foto, placeholder di dalam pill putih tembus pandang).
- Label kategori: kecil, abu-abu gelap, rata tengah di bawah tiap ikon.
- Teks kartu: gelap di atas putih; rating dengan bintang; harga bold gelap; "Best Price Guarant..." kecil oranye.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Hero foto full-width menempati sekitar sepertiga atas layar; baris search menumpang di atas foto.
- Area konten putih di bawah hero, dengan sudut atas sedikit membulat yang menumpang foto.
- Pill "Choose destination" duduk setengah di atas foto / setengah di atas area putih.
- Grid kategori 4 kolom × 2 baris, rata tengah, ruang putih lega.
- Pagination dots di bawah grid kategori.
- Baris kartu horizontal di bawah dots: kartu persegi panjang tegak dengan sudut membulat, foto memenuhi kartu.
- Indikator scroll horizontal tipis / progress bar di bawah baris kartu.
- Bagian bawah layar TERPOTONG di gambar sumber — baris kartu berakhir di tengah jalan; tidak ada tab bar bawah atau home indicator yang terlihat.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon panah lokasi + ikon status)
2. Baris search — chevron kembali "<" + search pill ("What do you want to do in ?") + ikon keranjang
3. Hero — headline "Things to do" di atas foto
4. Pill — "Choose destination"
5. Grid kategori — 8 kategori (2 baris × 4 kolom)
6. Pagination dots — 1 oranye (aktif) + 1 abu-abu pucat
7. Baris kartu — kartu 1 "UAE" / "Explore >"; kartu 2 "Burj Khalifa At the Top ..." / rating / harga; kartu ke-3 sebagian terlihat (teks tidak terbaca)
8. Indikator scroll horizontal di bawah baris kartu
9. (TERPOTONG) — bagian bawah layar tidak terlihat di gambar sumber

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41" dengan ikon panah lokasi kecil di sampingnya.
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Baris search
- Di atas foto hero, satu baris: chevron kembali "<" di kiri, search pill di tengah, ikon keranjang di kanan — ketiganya berwarna putih di atas foto.
- Search pill: pill membulat putih tembus pandang dengan ikon kaca pembesar.
- Placeholder verbatim di dalam pill: "What do you want to do in ?" (tanda tanya di akhir, sebagaimana tampil; tidak ada destinasi yang terisi).

### 7.3 Hero
- Foto full-width (orang duduk di luar ruangan saat piknik / meja di tepi air, cahaya siang hangat), menempati sekitar sepertiga atas layar.
- Headline verbatim di atas foto, putih bold besar: "Things to do".

### 7.4 Pill "Choose destination"
- Pill putih dengan teks gelap, duduk setengah di atas foto / setengah di atas area putih.
- Teks verbatim: "Choose destination".
- Ikon pin lokasi di kiri dan chevron bawah kecil di kanan.

### 7.5 Grid kategori
- 4 kolom × 2 baris, rata tengah, ruang putih lega.
- Baris 1: "Overview", "Theme parks" (membungkus dua baris), "Camping", "Boat tours".
- Baris 2: "Museums", "Spa & massages" (membungkus dua baris), "Skydiving", "Day trips".
- Ikon kecil, berwarna-warni, datar:
  - "Overview" — grid empat titik oranye.
  - "Theme parks" — ikon mirip kincir ria oranye / merah.
  - "Camping" — tenda oranye / kuning.
  - "Boat tours" — perahu layar biru.
  - "Museums" — bangunan klasik biru kehijauan pucat.
  - "Spa & massages" — lotus / orang ungu.
  - "Skydiving" — berlian / parasut ungu.
  - "Day trips" — kalender / tas oranye.
- Label kecil, teks abu-abu gelap, rata tengah di bawah tiap ikon.

### 7.6 Pagination dots
- Di bawah grid kategori, rata tengah.
- Satu titik oranye (aktif) dan satu titik abu-abu pucat.

### 7.7 Baris kartu
- Baris horizontal kartu persegi panjang tegak dengan sudut membulat, foto memenuhi kartu; kartu bisa di-scroll horizontal.
- Kartu 1: foto udara berwarna biru kehijauan (pantai pulau berbentuk palem). Teks verbatim: "UAE" / "Explore >".
- Kartu 2: foto senja menara Burj Khalifa di atas skyline kota. Teks verbatim:
  - "Burj Khalifa At the Top ..." (judul terpotong di gambar)
  - "4.5 (5,161 reviews)" (dengan ikon bintang kecil sebelum "4.5"; bintang oranye / kuning)
  - "From US$ 42.49" (harga gelap bold)
  - "Best Price Guarant..." (teks oranye kecil, terpotong di gambar)
- Kartu ke-3: hanya sebagian terlihat di tepi kanan; teksnya tidak terbaca dan tidak dicatat di laporan — JANGAN direplika isinya.
- Indikator scroll horizontal tipis / progress bar terlihat di bawah baris kartu.

### 7.8 Bagian bawah (TERPOTONG)
- Gambar screenshot dari Mobbin berakhir di tengah baris kartu (bagian bawah kartu dan tab bar bawah / home indicator apa pun tidak terlihat).
- JANGAN karang tab bar bawah untuk layar ini; gambar yang terlihat berakhir di situ.
- Tombol "See similar" Mobbin yang melayang menutupi bagian bawah kartu Burj Khalifa di tampilan browser adalah UI Mobbin, bukan bagian dari layar ChronoBox House — JANGAN direplika.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Search field ("What do you want to do in ?") — tampak bisa diketuk / diketik; perilakunya tidak diuji — BELUM TERAMATI.
- Ikon keranjang, kanan atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Pill "Choose destination" (dropdown) — tampak bisa diketuk; isi dropdown tidak terlihat — BELUM TERAMATI.
- Delapan ikon kategori — tampak bisa diketuk; tujuannya tidak dibuka — BELUM TERAMATI.
- Kartu horizontal — tampak bisa di-scroll horizontal; halaman kartu lain tidak terlihat — BELUM TERAMATI.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk search field | Ketuk — baris search di atas hero | BELUM TERAMATI | tidak tercatat |
| 2 | Dropdown "Choose destination" membuka | Ketuk — pill di bawah hero | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk ikon kategori | Ketuk — grid kategori | BELUM TERAMATI | tidak tercatat |
| 4 | Scroll horizontal baris kartu | Geser — baris kartu | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan pagination dots kategori | Geser / ketuk — dots di bawah grid | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar browse & discover terbuka dengan hero "Things to do" dan search pill "What do you want to do in ?".
2. Ketuk pill "Choose destination": isi dropdown BELUM TERAMATI (tidak dibuka).
3. Ketuk ikon kategori (misalnya "Theme parks"): tujuan BELUM TERAMATI (tidak dibuka).
4. Geser baris kartu horizontal: kartu ke-3 dan seterusnya BELUM TERAMATI (teks kartu ke-3 tidak terbaca).
5. Scroll ke bawah melewati baris kartu: BELUM TERAMATI — gambar berakhir di tengah baris kartu; tidak ada tab bar bawah yang terlihat.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tab bar bawah / home indicator yang terlihat di capture ini (gambar berakhir di tengah baris kartu).
- Tidak ada teks kartu ke-3 (hanya sebagian terlihat di tepi kanan, teks tidak terbaca).
- Tidak ada isi dropdown "Choose destination".
- Tidak ada tombol "See similar" Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan chevron kembali, ikon keranjang, pill "Choose destination", dan ikon kategori: BELUM TERAMATI.
- Isi kartu ke-3 dan kartu setelahnya: BELUM TERAMATI — kartu ke-3 hanya sebagian terlihat, teks tidak terbaca.
- Apa yang ada di bawah baris kartu (termasuk ada tidaknya tab bar bawah): BELUM TERAMATI — gambar terpotong di situ.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Posisi persis potongan baris kartu di tepi bawah frame: diperkirakan dari capture (lihat laporan beda).

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "ChronoBox House" (browse & discover) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon panah lokasi kecil di sampingnya dan ikon sinyal, Wi-Fi, dan baterai; hero foto full-width sekitar sepertiga atas layar dengan baris search di atasnya (chevron kembali "<" putih di kiri, pill tembus pandang "What do you want to do in ?" di tengah, ikon keranjang putih di kanan) dan headline putih bold besar "Things to do" di atas foto; pill putih "Choose destination" dengan teks gelap, ikon pin lokasi di kiri dan chevron bawah kecil di kanan, duduk setengah di atas foto / setengah di atas area putih; area konten putih dengan sudut atas sedikit membulat; grid kategori 4 kolom × 2 baris ("Overview", "Theme parks", "Camping", "Boat tours" / "Museums", "Spa & massages", "Skydiving", "Day trips") dengan ikon berwarna-warni dan label abu-abu gelap kecil rata tengah; pagination dots (satu titik oranye aktif dan satu titik abu-abu pucat); baris kartu horizontal — kartu 1 "UAE" / "Explore >" dengan foto udara biru kehijauan, kartu 2 "Burj Khalifa At the Top ..." / "4.5 (5,161 reviews)" dengan bintang oranye / kuning / "From US$ 42.49" / "Best Price Guarant..." (terpotong) dengan foto senja Burj Khalifa, dan kartu ke-3 yang hanya sebagian terlihat tanpa teks yang terbaca — lalu indikator scroll horizontal tipis di bawah baris kartu; baris kartu TERPOTONG di tepi bawah frame (overflow tersembunyi) — replika BERAKHIR di situ, tanpa tab bar bawah dan tanpa teks tambahan. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (chevron kembali, search field, ikon keranjang, pill "Choose destination", ikon kategori, kartu) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Gambar berakhir di tengah baris kartu: tidak ada tab bar bawah atau home indicator yang terlihat — replika berakhir di situ apa adanya, tanpa tab bar karangan.
- Kartu ke-3 hanya sebagian terlihat di tepi kanan, teksnya tidak terbaca — isinya tidak dibangun.
- Foto hero dan foto kartu adalah blok placeholder berwarna deskriptif, bukan foto asli.
- Isi dropdown "Choose destination" belum teramati dan tidak dibangun.
- Tujuan chevron kembali, ikon keranjang, dan ikon kategori: belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://chronoboxhouse.example — dicek terminal 27 November 2026, homepage 441957 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "ChronoBox House iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `chronoboxhouse.example`); tidak ada CSS/JS aplikasi ChronoBox House yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi ChronoBox House — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi ChronoBox House — jangan dipakai di build.
- **Elemen utama / inline style:** TIDAK ADA `style="...transition..."` inline di homepage mentah (0 ditemukan). H1 halaman Mobbin (judul screen, bukan judul aplikasi): class `text-feature-bold text-text-primary min-w-0 shrink truncate`. Tidak ada class `sm:` / `md:` / `lg:` di HTML mentah.
- **Durasi & easing (halaman Mobbin — BUKAN animasi layar aplikasi):**

  | Animasi / token CSS | Durasi | Easing / keterangan |
  | --- | --- | --- |
  | Transisi default `--default-transition-duration` | 150ms (`.15s`) | default semua transisi chrome Mobbin |
  | Navbar enter/exit (`--navbar-animation-duration`) | 200ms (`.2s`) | linear (list/root/content fade-in/out) |
  | Accordion slide (`RkL0Vq_slide-down/up`, `aYRCmq_slide-down/up`) | 300ms (`.3s`) | `cubic-bezier(.87,0,.13,1)` |
  | Enter/exit (`enter` / `exit`) | 100ms (`.1s`) | ease-out |
  | Spinner leaf-fade (`mY2jDq_spinner-leaf-fade`, `--spinner-animation-duration`) | 800ms (`.8s`) | linear, infinite |
  | Dot loader fade (`XDzCQG_dot-loader-fade`) | 750ms (`.75s`) | infinite |
  | Flash (`flash`) | 1000ms (`1s`) | ease-in-out |
  | Pulse (`pulse`) | 1500ms (`1.5s`) | ease-in-out, infinite |
  | Saved toast (`KdfZYq_mobile_saved` / `KdfZYq_web_saved`) | 1500ms (`1.5s`) | — |
  | Shimmer (`shimmer`, `--animation-duration` default) | 2500ms (`2.5s`) | ease-in-out, infinite |
  | Spin (`spin` / `XDzCQG_spin`) | 5000ms (`5s`) | linear, infinite |
  | Duration classes tersedia | 100 / 150 / 200 / 240 / 300ms | `.duration-100/150/200/240/300` (1× tiap kelas) |
  | Durasi `transition` tersering di CSS | 200ms (7×), 300ms (5×), 150ms (2×), 100ms (2×), 240ms (1×) | — |
  | Easing tersering di CSS | ease-out (18×), linear (14×), ease-in-out (9×), `cubic-bezier(.87,0,.13,1)` (4×), `cubic-bezier(.33,1,.68,1)` (3×) | — |
  | Keyframes lain (tanpa durasi pasangan terukur di CSS) | tidak tercatat | `fade-out`, `wiggle`, `l2nM_G_fade-in/out`, `r00d9q_move-horizontal/vertical`, `ZoGadq_content-enter/exit`, `M-j9xW_list-enter/exit` |

- **Layout & mobile (halaman Mobbin):** container halaman `max-w-[1728px]`; `max-w-[420px]` (1×) dan `w-[420px]` (1×) ada di HTML mentah; grid halaman `grid-cols-3`; breakpoint `@media (min-width: ...)`: 550 / 720 / 768 / 840 / 1024 / 1200 / 1280 / 1440 / 1536 / 1920 / 2100 px; `--container-x-padding` 0–152px menurut breakpoint; `prefers-reduced-motion: reduce` 5 aturan. Mobile (HP/tablet/desktop) dari class: tidak tercatat — tidak ada class `sm:`/`md:`/`lg:` di HTML mentah (responsif diatur via `@media` di CSS, bukan via class di HTML).
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi ChronoBox House (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi ChronoBox House; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
