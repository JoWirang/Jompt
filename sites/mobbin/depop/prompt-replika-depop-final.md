# Prompt Replika 1:1 — ArcadeNine North (iOS Cart & Bag)

- **URL Mobbin:** https://arcadeninenorth.example
- **JENIS:** Layar aplikasi iOS — Cart / Bag, daftar bertumpuk dikelompokkan per penjual (dua penjual terlihat)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "ArcadeNine North" (Cart / Bag, dikelompokkan per penjual) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah penjual ketiga atau tab bar bawah (layar berakhir di tombol "Checkout" kedua dan divider).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (chevron kembali, ikon "...", tab "Buying"/"Selling", chip "2 items", area dashed "Add more items", tombol "Make offer", dan tombol "Checkout") diberi atribut data-dead dan tidak menavigasi ke mana-mana; tombol "Checkout" dan "Make offer" TIDAK boleh memulai checkout atau penawaran.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — ArcadeNine North (iOS Cart & Bag)

- **URL Mobbin:** https://arcadeninenorth.example
- **JENIS:** Layar aplikasi iOS — Cart / Bag, daftar bertumpuk dikelompokkan per penjual (dua penjual terlihat)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: ArcadeNine North
- URL Mobbin: https://arcadeninenorth.example
- Jenis: layar aplikasi iOS — Cart / Bag, daftar bertumpuk dikelompokkan per penjual
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "ArcadeNine North iOS Cart & Bag Screen"
- Mobbin tags: "Stacked List", "Toolbar", "Button", "Adding to Cart & Bag", "Purchasing & Ordering".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Screenshot ponsel lebih tinggi dari satu viewport, sehingga grup penjual bawah dibaca setelah scroll halaman Mobbin.
- Halaman checkout / penawaran (di balik tombol "Checkout" / "Make offer"): tidak dibuka saat observasi — BELUM TERAMATI.
- Tab "Selling": tidak dibuka saat observasi — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Teks: hitam (nama penjual, harga, judul); abu-abu (teks sekunder, "1 item", "Active yesterday", teks bundle).
- Warna hijau hanya dipakai untuk "+ free shipping".
- Ikon api di bawah foto: pink/merah.
- Tombol "Make offer": putih dengan teks hitam dan outline hitam tipis.
- Tombol "Checkout": hitam solid dengan teks putih.
- Tab "Buying" terpilih: teks hitam dengan garis bawah hitam; tab "Selling": teks abu-abu.
- Chip "2 items": abu-abu muda.
- Divider antar grup: abu-abu muda.
- Foto produk: foto asli (jaket denim gelap; gaun garis hitam-putih) — di build diganti blok placeholder berwarna deskriptif.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Judul "Bag": bold, terpusat.
- Nama penjual ("sallyscloset", "ruiray") dan harga ("SGD 22", "SGD 14"): bold, hitam.
- Baris sekunder ("1 item", "Active yesterday", "+ free shipping", "In 8+ people's bags"): lebih kecil, abu-abu (kecuali "+ free shipping" yang hijau).
- Teks kotak bundle ("Add more items" / "to make a bundle"): abu-abu, rata tengah, dua baris.
- Teks tombol "Make offer" dan "Checkout": bold / regular, hitam di atas putih dan putih di atas hitam.
- Tab "Buying" / "Selling": kecil; "Buying" hitam bold, "Selling" abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame). Frame lebih tinggi dari rasio ponsel biasa karena screenshot lebih tinggi dari satu viewport (lihat laporan beda).
- Status bar di paling atas layar.
- Top bar: chevron kembali kiri, judul "Bag" terpusat, ikon tiga titik "..." kanan.
- Toolbar tipis dua item di bawah top bar: "Buying" (kiri, terpilih) / "Selling" (kanan).
- Chip kecil "2 items" abu-abu muda di kiri, di bawah toolbar.
- Grup penjual 1: header penjual (avatar + nama di kiri, harga di kanan), lalu foto produk di kiri dengan kotak bundle dashed di kanan, lalu baris api "In 8+ people's bags", lalu dua tombol berdampingan, lalu divider.
- Grup penjual 2: pola yang sama (header, foto + kotak bundle, baris api "In 5+ people's bags", dua tombol, divider).
- TIDAK ADA tab bar bawah — layar berakhir di tombol "Checkout" kedua dan divider.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Top bar — chevron kembali + judul "Bag" + ikon "..."
3. Toolbar — "Buying" (terpilih) / "Selling"
4. Chip — "2 items"
5. Grup penjual 1 — header "sallyscloset" / "1 item" / "SGD 22" / "+ free shipping"
6. Grup penjual 1 — foto jaket denim ("SGD 22") + kotak bundle "Add more items" / "to make a bundle"
7. Grup penjual 1 — "In 8+ people's bags" + tombol "Make offer" / "Checkout"
8. Divider
9. Grup penjual 2 — header "ruiray" / "Active yesterday" / "1 item" / "SGD 14" / "+ free shipping"
10. Grup penjual 2 — foto gaun garis ("SGD 14") + kotak bundle yang sama
11. Grup penjual 2 — "In 5+ people's bags" + tombol "Make offer" / "Checkout"
12. Divider (layar berakhir di sini — tidak ada tab bar bawah)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Top bar
- Satu baris di bawah status bar.
- Kiri: chevron / panah kembali menunjuk kiri.
- Tengah: judul bold "Bag", terpusat.
- Kanan: ikon "more" tiga titik ("...").

### 7.3 Toolbar "Buying" / "Selling"
- Kontrol tipis horizontal dua item di bawah top bar.
- Kiri: "Buying" — terpilih (teks hitam, dengan garis bawah hitam).
- Kanan: "Selling" — teks abu-abu.

### 7.4 Chip "2 items"
- Chip kecil membulat abu-abu muda di kiri, di bawah toolbar, dengan ikon kecil (tanda mirip list/filter).
- Teks verbatim: "2 items" (chip menunjukkan jumlah 2 item).

### 7.5 Grup penjual 1 — header
- Kiri: avatar (lingkaran gelap dengan badge biru kecil di kanan bawahnya) dan nama penjual bold hitam "sallyscloset" (dengan tanda mirip verifikasi setelahnya); di bawah nama, teks abu-abu kecil "1 item".
- Kanan: harga bold hitam "SGD 22", di bawahnya teks hijau kecil "+ free shipping".

### 7.6 Grup penjual 1 — foto dan kotak bundle
- Kiri: satu foto produk — jaket/kemeja denim gelap di atas latar gelap, dengan label harga gelap kecil di kiri bawah foto bertuliskan "SGD 22".
- Kanan: kotak kosong ber-border dashed dengan ukuran yang sama dengan foto, berisi tanda "+" besar dan teks abu-abu rata tengah dua baris:
  - "Add more items"
  - "to make a bundle"

### 7.7 Grup penjual 1 — baris api dan tombol
- Di bawah foto: ikon kecil mirip api berwarna pink/merah dan teks abu-abu: "In 8+ people's bags".
- Dua tombol dalam satu baris, pasangan lebar penuh, lebar sama dengan celah kecil:
  - Kiri: tombol putih dengan teks hitam dan outline hitam tipis — "Make offer"
  - Kanan: tombol hitam solid dengan teks putih — "Checkout"

### 7.8 Divider 1
- Garis horizontal tipis abu-abu muda di bawah tombol grup penjual 1.

### 7.9 Grup penjual 2 — header
- Kiri: avatar (lingkaran abu-abu gelap dengan "RL" putih) dan nama penjual bold hitam "ruiray"; di bawah nama, ikon centang/jam hijau kecil dan teks abu-abu kecil "Active yesterday", lalu teks abu-abu kecil "1 item".
- Kanan: harga bold hitam "SGD 14", di bawahnya teks hijau kecil "+ free shipping".

### 7.10 Grup penjual 2 — foto dan kotak bundle
- Kiri: satu foto produk — gaun garis hitam-putih di atas permukaan bermotif terang, dengan label harga gelap kecil di kiri bawah foto bertuliskan "SGD 14".
- Kanan: kotak kosong ber-border dashed yang sama dengan tanda "+" besar dan teks:
  - "Add more items"
  - "to make a bundle"

### 7.11 Grup penjual 2 — baris api dan tombol
- Di bawah foto: ikon kecil mirip api berwarna pink/merah dan teks abu-abu: "In 5+ people's bags".
- Dua tombol dalam satu baris, sama seperti grup 1:
  - Kiri: tombol putih outline hitam tipis — "Make offer"
  - Kanan: tombol hitam solid — "Checkout"

### 7.12 Divider 2 (akhir layar)
- Garis horizontal tipis abu-abu muda di bawah tombol grup penjual 2.
- TIDAK ADA tab bar bawah yang terlihat di layar ini — layar berakhir di tombol "Checkout" kedua dan divider.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali kiri atas — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Ikon tiga titik "..." kanan atas — tampak bisa diketuk; isinya BELUM TERAMATI.
- Tab "Buying" / "Selling" — "Buying" terpilih; tab "Selling" tidak dibuka — BELUM TERAMATI.
- Chip "2 items" — tampak bisa diketuk; isinya BELUM TERAMATI.
- Dua area dashed "Add more items to make a bundle" — tampak bisa diketuk; perilakunya BELUM TERAMATI.
- Untuk tiap penjual: tombol "Make offer" dan tombol "Checkout" — tampak bisa diketuk; tidak ada penawaran atau checkout yang dimulai saat observasi.
- Tidak ada input teks, toggle, atau checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada yang diketuk; tidak ada penawaran atau checkout yang dimulai).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perpindahan tab "Buying" / "Selling" | Ketuk — toolbar atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk chip "2 items" | Ketuk — chip di bawah toolbar | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk area dashed "Add more items" | Ketuk — kotak bundle dashed | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "Make offer" | Ketuk — tombol putih per penjual | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk tombol "Checkout" | Ketuk — tombol hitam per penjual | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar "Bag" terbuka pada tab "Buying" dengan chip "2 items" dan dua grup penjual.
2. Ketuk tab "Selling": isi BELUM TERAMATI (tidak dibuka).
3. Ketuk chip "2 items": isi BELUM TERAMATI.
4. Ketuk area dashed "Add more items to make a bundle": perilaku BELUM TERAMATI.
5. Ketuk "Make offer" atau "Checkout" per penjual: halaman di baliknya BELUM TERAMATI (tidak ada penawaran atau checkout yang dimulai).
6. Scroll ke bawah melewati divider kedua: tidak ada konten lebih lanjut yang terlihat di capture — layar berakhir di situ.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait, lebih tinggi dari satu viewport). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tab bar bawah di layar ini — layar berakhir di tombol "Checkout" kedua dan divider.
- Tidak ada penjual ketiga — hanya dua grup penjual yang terlihat ("sallyscloset" dan "ruiray").
- Tidak ada halaman checkout atau penawaran — tombol "Checkout" dan "Make offer" tidak diklik.
- Tidak ada isi tab "Selling" — tab tidak dibuka.
- Tidak ada input teks, toggle, atau checkbox di layar ini.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan chevron kembali, ikon tiga titik "...", dan chip "2 items": BELUM TERAMATI.
- Isi tab "Selling": BELUM TERAMATI.
- Perilaku area dashed "Add more items to make a bundle": BELUM TERAMATI.
- Halaman di balik tombol "Make offer" dan "Checkout": BELUM TERAMATI.
- Apa yang ada di bawah divider kedua (jika ada): BELUM TERAMATI — capture berakhir di situ.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Rasio tinggi frame (screenshot lebih tinggi dari satu viewport): diperkirakan dari capture (lihat laporan beda).

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "ArcadeNine North" (Cart / Bag, dikelompokkan per penjual) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat — frame lebih tinggi dari rasio ponsel biasa karena screenshot lebih tinggi dari satu viewport — berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; top bar dengan chevron kembali di kiri, judul "Bag" bold terpusat, dan ikon tiga titik "..." di kanan; toolbar dua item "Buying" (terpilih, teks hitam + garis bawah hitam) / "Selling" (abu-abu); chip abu-abu muda "2 items"; grup penjual 1 — avatar lingkaran gelap dengan badge biru kecil, nama "sallyscloset" (tanda verifikasi) / "1 item" di kiri dan "SGD 22" / "+ free shipping" (hijau) di kanan, lalu foto jaket denim gelap dengan label harga "SGD 22" di kiri bawah foto dan kotak dashed kosong dengan tanda "+" besar dan teks "Add more items" / "to make a bundle" di kanan, lalu ikon api pink/merah dengan teks "In 8+ people's bags", lalu dua tombol berdampingan "Make offer" (putih, outline hitam tipis) / "Checkout" (hitam solid, teks putih), lalu divider abu-abu muda; grup penjual 2 dengan pola yang sama — avatar "RL", nama "ruiray" / "Active yesterday" / "1 item", "SGD 14" / "+ free shipping" (hijau), foto gaun garis hitam-putih dengan label "SGD 14", kotak dashed yang sama, "In 5+ people's bags", tombol "Make offer" / "Checkout" yang sama, lalu divider abu-abu muda — layar BERAKHIR di situ, TIDAK ADA tab bar bawah. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Screenshot lebih tinggi dari satu viewport — rasio tinggi frame adalah perkiraan agar kedua grup penjual muat.
- Foto produk dan avatar adalah blok placeholder berwarna deskriptif, bukan foto asli; ikon api adalah bentuk placeholder.
- Hanya dua grup penjual yang terlihat ("sallyscloset" dan "ruiray"); tidak ada penjual ketiga.
- Isi tab "Selling" belum teramati, tidak dibangun.
- Halaman di balik tombol "Make offer" dan "Checkout" belum teramati (tidak ada penawaran atau checkout yang dimulai) dan tidak dibangun.
- Apa yang ada di bawah divider kedua (jika ada) belum teramati — capture berakhir di situ.
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://arcadeninenorth.example — dicek terminal 27 November 2026, homepage 509711 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "ArcadeNine North iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `arcadeninenorth.example`); tidak ada CSS/JS aplikasi ArcadeNine North yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi ArcadeNine North — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi ArcadeNine North — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi ArcadeNine North (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi ArcadeNine North; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
