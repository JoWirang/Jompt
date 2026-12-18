# Prompt Replika 1:1 — PixelDrift West (iOS Browse & Discover)

- **URL Mobbin:** https://pixeldriftwest.example
- **JENIS:** Layar aplikasi iOS — browse & discover, halaman "Deals" (satu layar; bottom navigation terlihat penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PixelDrift West" (iOS Browse & Discover) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah baris deal di bawah baris 5 dan jangan mengubah nilai tiap baris deal (persentase cash back dan jarak tiap baris berbeda-beda, replika persis seperti tampil).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — PixelDrift West (iOS Browse & Discover)

- **URL Mobbin:** https://pixeldriftwest.example
- **JENIS:** Layar aplikasi iOS — browse & discover, halaman "Deals" (satu layar; bottom navigation terlihat penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PixelDrift West
- URL Mobbin: https://pixeldriftwest.example
- Jenis: layar aplikasi iOS — browse & discover, halaman "Deals"
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PixelDrift West iOS Browse & Discover Screen"
- Mobbin tags: "Browse & Discover", "Avatar", "Button". Alt text: "PixelDrift West iOS Browse & Discover Screen containing Avatar & Button UI elements".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari bottom navigation ("Home", "Move", "Pay", "Profile") dan halaman detail deal: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Ikon lonceng dan ikon jam / sejarah di baris atas: outline gelap tipis di atas putih.
- Judul "Deals": hijau sangat gelap, bold, besar.
- Filter chips: chip terpilih ("Food and drinks") berlatar hijau gelap dengan teks putih; chip tidak terpilih ("Featured", "Gas") berlatar putih dengan border tipis abu-abu muda dan teks gelap.
- Baris deal: latar putih, dipisah garis divider abu-abu sangat muda.
- Logo merchant: Jimmy John's — lingkaran hitam dengan tanda "JJ" merah; Five Guys — lingkaran merah solid dengan teks putih "FIVE GUYS".
- Nama merchant: teks gelap bold; persentase cash back: teks gelap regular; jarak: teks abu-abu lebih kecil.
- Tombol "Activate": abu-abu muda pucat, membulat.
- Bottom navigation: bar putih; item aktif ("Deals") hijau gelap; item lain gelap / abu-abu.
- Home indicator: bar gelap di tengah di bawah navigasi.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Judul "Deals": bold besar, hijau sangat gelap.
- Filter chips: teks kecil di dalam pill.
- Nama merchant: bold, teks gelap.
- Persentase cash back: regular, teks gelap.
- Jarak: lebih kecil, abu-abu.
- Tombol "Activate": teks kecil.
- Label bottom navigation: kecil, di bawah ikon; label aktif ("Deals") hijau gelap.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Baris atas di bawah status bar: ikon lonceng di kiri jauh, ikon jam / sejarah lingkaran di kanan jauh.
- Judul "Deals" besar rata kiri di bawah baris atas.
- Baris filter chips pill horizontal di bawah judul.
- Daftar deal vertikal: 5 baris bertumpuk, dipisah garis divider abu-abu sangat muda.
- Bottom navigation: bar putih dengan 5 item (ikon di atas label), di bagian bawah layar.
- Home indicator gelap di tengah di bawah navigasi.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Baris atas — ikon lonceng (kiri) + ikon jam / sejarah (kanan)
3. Judul — "Deals"
4. Filter chips — "Featured" / "Food and drinks" (terpilih) / "Gas"
5. Baris deal 1 — "Jimmy John's" / "16% cash back" / "0.17 miles" / "Activate"
6. Baris deal 2 — "Jimmy John's" / "16% cash back" / "0.25 miles" / "Activate"
7. Baris deal 3 — "Jimmy John's" / "16% cash back" / "0.50 miles" / "Activate"
8. Baris deal 4 — "Five Guys" / "21% cash back" / "0.50 miles" / "Activate"
9. Baris deal 5 — "Jimmy John's" / "20% cash back" / "0.57 miles" / "Activate" (sebagian tertutup tombol Mobbin di load pertama, terbaca di load kedua)
10. Bottom navigation — "Home" / "Move" / "Pay" / "Deals" (aktif) / "Profile"
11. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Baris atas
- Di bawah status bar: ikon lonceng (notifikasi) kecil di kiri jauh dan ikon jam / sejarah lingkaran kecil di kanan jauh, keduanya outline gelap tipis di atas putih.

### 7.3 Judul "Deals"
- Judul verbatim, besar bold hijau sangat gelap, rata kiri: "Deals".

### 7.4 Filter chips
- Tiga chip berbentuk pill dalam satu baris horizontal di bawah judul.
- Chip terpilih: "Food and drinks" — latar hijau gelap terisi, teks putih.
- Chip tidak terpilih: "Featured" dan "Gas" — latar putih, border tipis abu-abu muda, teks gelap.

### 7.5 Daftar deal
- Tumpukan vertikal baris-baris, dipisah garis divider abu-abu sangat muda.
- Tiap baris: logo merchant lingkaran di kiri, lalu nama merchant bold gelap, persentase cash back regular gelap, dan jarak abu-abu lebih kecil di bawahnya; tombol "Activate" kecil abu-abu muda pucat membulat di kanan tiap baris.
- Logo merchant:
  - Jimmy John's — lingkaran hitam dengan tanda "JJ" merah.
  - Five Guys — lingkaran merah solid dengan teks putih "FIVE GUYS".
- Baris verbatim:
  - Baris 1: "Jimmy John's" / "16% cash back" / "0.17 miles" / tombol "Activate"
  - Baris 2: "Jimmy John's" / "16% cash back" / "0.25 miles" / tombol "Activate"
  - Baris 3: "Jimmy John's" / "16% cash back" / "0.50 miles" / tombol "Activate"
  - Baris 4: "Five Guys" / "21% cash back" / "0.50 miles" / tombol "Activate"
  - Baris 5: "Jimmy John's" / "20% cash back" / "0.57 miles" / tombol "Activate"
- Catatan baris 5: baris kelima duduk tepat di atas bottom navigation dan sebagian tertutup tombol "See similar" Mobbin yang melayang di tampilan browser; teks "0.57 miles" sebagian tertutup di load pertama tapi terbaca di load kedua. Tidak ada baris lain yang terlihat di bawahnya.

### 7.6 Bottom navigation
- Bar putih dengan lima item, ikon di atas label, dari kiri ke kanan:
  - "Home" (ikon rumah)
  - "Move" (ikon dua panah / transfer)
  - "Pay" (item tengah, ikon dua orang — terlihat jelas di load kedua; di load pertama tombol "See similar" Mobbin menutupi label ini)
  - "Deals" (ikon bintang, hijau gelap / aktif)
  - "Profile" (ikon orang di dalam lingkaran)
- Item "Deals" adalah item aktif, sesuai layar ini.
- Home indicator gelap di tengah di bawah navigasi.

## 8. KOMPONEN & INTERAKSI

- Ikon lonceng (notifikasi), kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Ikon jam / sejarah, kanan atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Tiga filter chips ("Featured", "Food and drinks", "Gas") — tampak bisa diketuk; perubahan daftar saat chip lain dipilih tidak diuji — BELUM TERAMATI.
- Lima tombol "Activate" — tampak bisa diketuk; perilakunya tidak diuji — BELUM TERAMATI.
- Lima item bottom navigation — tampak bisa diketuk; halaman tujuannya tidak dibuka — BELUM TERAMATI.
- Tidak ada search field, toggle, checkbox, atau form yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perubahan chip terpilih (filter) | Ketuk — baris filter chips | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Activate" | Ketuk — tombol "Activate" di baris deal | BELUM TERAMATI | tidak tercatat |
| 3 | Pergantian halaman via bottom navigation | Ketuk — item bottom navigation | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk ikon lonceng | Ketuk — ikon lonceng kiri atas | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk ikon jam / sejarah | Ketuk — ikon jam kanan atas | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Halaman "Deals" terbuka dengan chip "Food and drinks" terpilih dan 5 baris deal.
2. Ketuk chip lain ("Featured" atau "Gas"): perubahan daftar BELUM TERAMATI (tidak diuji).
3. Ketuk tombol "Activate" pada satu baris deal: perilakunya BELUM TERAMATI (tidak diuji).
4. Ketuk item bottom navigation lain ("Home", "Move", "Pay", "Profile"): halaman tujuannya BELUM TERAMATI (tidak dibuka).
5. Scroll daftar deal ke bawah: baris di bawah baris 5 BELUM TERAMATI — tidak ada baris lain yang terlihat di bawahnya.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada search field, toggle, checkbox, atau form di layar ini.
- Tidak ada baris deal di bawah baris 5 yang terlihat.
- Tidak ada tombol "See similar" Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi) — tombol itu sempat menutupi label "Pay" di load pertama dan sebagian baris 5.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan ikon lonceng dan ikon jam / sejarah: BELUM TERAMATI.
- Perubahan daftar saat chip filter lain dipilih: BELUM TERAMATI.
- Perilaku tombol "Activate": BELUM TERAMATI.
- Halaman tujuan item bottom navigation lain: BELUM TERAMATI.
- Baris deal di bawah baris 5 (jika ada): BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PixelDrift West" (browse & discover, halaman "Deals") yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; baris atas dengan ikon lonceng di kiri jauh dan ikon jam / sejarah di kanan jauh; judul besar bold hijau sangat gelap rata kiri "Deals"; baris filter chips pill — "Featured" dan "Gas" (putih, border abu-abu muda, teks gelap) dan "Food and drinks" terpilih (latar hijau gelap, teks putih); daftar deal vertikal 5 baris dipisah divider abu-abu sangat muda — Jimmy John's "16% cash back" "0.17 miles", Jimmy John's "16% cash back" "0.25 miles", Jimmy John's "16% cash back" "0.50 miles", Five Guys "21% cash back" "0.50 miles", Jimmy John's "20% cash back" "0.57 miles" — tiap baris dengan logo merchant lingkaran di kiri (Jimmy John's lingkaran hitam tanda "JJ" merah; Five Guys lingkaran merah solid teks putih "FIVE GUYS") dan tombol "Activate" abu-abu muda pucat membulat di kanan; lalu bottom navigation bar putih dengan 5 item — "Home" (ikon rumah), "Move" (ikon dua panah), "Pay" (ikon dua orang), "Deals" (ikon bintang, hijau gelap / aktif), "Profile" (ikon orang di lingkaran) — dan home indicator gelap di tengah di bawah navigasi. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (ikon lonceng, ikon jam, filter chips, tombol "Activate", item bottom navigation) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Logo merchant digambar sebagai lingkaran berwarna dengan teks placeholder ("JJ" / "FIVE GUYS"), bukan logo asli.
- Baris deal di bawah baris 5 (jika ada) belum teramati dan tidak dibangun.
- Perubahan daftar saat chip filter lain dipilih belum teramati dan tidak dibangun.
- Perilaku tombol "Activate" belum teramati (ditandai data-dead).
- Halaman tujuan item bottom navigation lain ("Home", "Move", "Pay", "Profile") belum teramati dan tidak dibangun.
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://pixeldriftwest.example — dicek terminal 27 November 2026, homepage 462017 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "PixelDrift West iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `pixeldriftwest.example`); tidak ada CSS/JS aplikasi PixelDrift West yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi PixelDrift West — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi PixelDrift West — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi PixelDrift West (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi PixelDrift West; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
