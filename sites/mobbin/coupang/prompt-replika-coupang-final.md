# Prompt Replika 1:1 — OrbitQuest Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://orbitquestsystems.example
- **JENIS:** Layar aplikasi iOS — Welcome / home feed untuk pengunjung yang belum login, berbahasa Korea
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Korea. Semua teks di spesifikasi ini TETAP bahasa Korea — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "OrbitQuest Systems" (Welcome / home feed untuk pengunjung yang belum login) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim dalam bahasa Korea, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan mengarang jam status bar, placeholder pencarian, label kecil yang tidak terbaca, atau harga/nama produk — dan jangan menerjemahkan teks Korea.
9. Bahasa: semua teks UI tetap bahasa Korea — jangan diterjemahkan.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (field pencarian, tile kategori/layanan, tombol "로그인 바로 가기 >", chip filter, foto produk, dan item tab bar) diberi atribut data-dead dan tidak menavigasi ke mana-mana; tombol login TIDAK boleh menavigasi ke halaman login.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — OrbitQuest Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://orbitquestsystems.example
- **JENIS:** Layar aplikasi iOS — Welcome / home feed untuk pengunjung yang belum login, berbahasa Korea
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Korea. Semua teks di spesifikasi ini TETAP bahasa Korea — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: OrbitQuest Systems
- URL Mobbin: https://orbitquestsystems.example
- Jenis: layar aplikasi iOS — Welcome / home feed untuk pengunjung yang belum login
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "OrbitQuest Systems iOS Welcome & Get Started Screen"
- Mobbin tags: "Welcome & Get Started", "Creating Account", "Onboarding".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi (hasil pencarian, halaman produk, halaman setelah login): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tombol login "로그인 바로 가기 >" TIDAK diklik saat observasi — halaman di baliknya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih, dengan tint biru-abu pucat pada kartu login dan pada tab home yang aktif.
- Tombol login: biru royal terang (vivid) dengan teks putih.
- Teks: hitam (heading, teks kartu) dan abu-abu (teks sekunder).
- Banner "오늘의 혜택": tint biru pucat dengan ikon tag oranye/kuning kecil di kiri.
- Chip terpilih "전체": pill biru pucat / abu-abu; chip tidak terpilih "골드박스": putih dengan border.
- Foto produk: warna lembut (biru pucat, hijau, pink).
- Tab bar: putih; tab home yang aktif berlatar highlight biru pucat; ikon lain abu-abu / gelap.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Teks kartu login "로그인하시고, 다양한 혜택을 만나보세요!": bold, hitam.
- Teks tombol login "로그인 바로 가기 >": bold, putih, terpusat.
- Heading seksi "기간한정 파격 특가": bold, hitam, kecil.
- Label kategori / tile: kecil, hitam / abu-abu.
- Label tab bar: tidak terbaca di crop yang terlihat (hanya ikon) — tidak diklaim.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar — WAKTUNYA TIDAK TERBACA (lihat §7.1).
- Top bar: area logo/wordmark OrbitQuest Systems di kiri, field pencarian di tengah, ikon lonceng dan keranjang belanja di kanan.
- Di bawahnya: baris label kategori/shortcut, lalu baris tile layanan/kategori, lalu banner "오늘의 혜택".
- Lalu baris ikon/tile dengan label Korea, lalu kartu login putih dengan tombol biru full-width.
- Lalu heading seksi dengan ikon jam alarm merah, dua chip filter, lalu tiga foto produk berbaris yang pudar di tepi bawah area yang terlihat.
- Tab bar bawah putih dengan lima ikon, lalu home indicator hitam di bawahnya.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar (waktu TIDAK TERBACA — tidak diklaim)
2. Top bar — logo OrbitQuest Systems, field pencarian (placeholder TIDAK TERBACA), ikon lonceng + keranjang belanja
3. Baris label kategori — termasuk "로켓배송", "쿠팡플레이" (label lain TIDAK TERBACA)
4. Baris tile layanan — termasuk "로켓직구", "R.LUX" (label lain TIDAK TERBACA)
5. Banner — "오늘의 혜택" (baris kecil di bawahnya TIDAK TERBACA)
6. Baris ikon/tile — urutan kiri-ke-kanan: "반짝세일", "로켓직구", "R.LUX", "로켓배송", "쿠팡라이브"
7. Kartu login — "로그인하시고, 다양한 혜택을 만나보세요!" + tombol "로그인 바로 가기 >"
8. Heading seksi — "기간한정 파격 특가" (ikon jam alarm merah)
9. Chip filter — "전체" (terpilih) / "골드박스"
10. Baris foto produk — tiga foto (biru muda/putih, hijau/hitam, pink/ungu), tanpa harga/nama yang terbaca
11. Tab bar — lima ikon (rumah aktif, grid, kaca pembesar, orang, keranjang) + home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- WAKTU TIDAK TERBACA dengan jelas pada resolusi yang teramati — TIDAK ADA jam yang diklaim untuk layar ini. Di build, area waktu status bar dibiarkan kosong (tanpa angka jam) dan dicatat di laporan beda.
- Ikon status (sinyal, Wi-Fi, baterai) di kanan: tidak dicatat secara rinci — tidak diklaim.

### 7.2 Top bar
- Satu baris di bawah status bar.
- Kiri: area logo/wordmark OrbitQuest Systems kecil.
- Tengah: field pencarian membentang di atas; placeholder-nya TIDAK TERBACA dengan jelas pada resolusi ini — tidak dicatat, tidak ditebak.
- Kanan: ikon-ikon termasuk lonceng (bell) dan keranjang belanja.

### 7.3 Baris label kategori
- Baris label kecil di bawah area pencarian.
- Label yang terbaca: "로켓배송", "쿠팡플레이".
- Label lain di baris ini TIDAK TERBACA dengan jelas — tidak dicatat, tidak ditebak.

### 7.4 Baris tile layanan/kategori
- Baris tile kecil di bawah baris label.
- Tile yang terbaca: "로켓직구" dan "R.LUX" (ditampilkan dalam tile kecil gelap/hitam dengan teks putih).
- Label tile lain di baris ini TIDAK TERBACA dengan jelas — tidak dicatat, tidak ditebak.

### 7.5 Banner "오늘의 혜택"
- Kartu/banner dengan tint biru pucat.
- Teks verbatim dengan ikon tag oranye/kuning kecil di kiri: "오늘의 혜택".
- Baris teks kecil di bawahnya TIDAK TERBACA dengan jelas — tidak dicatat, tidak ditebak.

### 7.6 Baris ikon/tile berlabel Korea
- Baris ikon/tile kecil dengan label Korea di bawah masing-masing ikon.
- Label yang terbaca, urutan kiri-ke-kanan persis seperti tampil: "반짝세일", "로켓직구", "R.LUX", "로켓배송", "쿠팡라이브".
- Label-label ini sangat kecil; ejaan sebagaimana dibaca dari crop yang diperbesar.

### 7.7 Kartu login
- Kartu putih dengan tint biru-abu pucat.
- Teks verbatim, bold hitam: "로그인하시고, 다양한 혜택을 만나보세요!"
- Di bawahnya, tombol full-width biru royal terang dengan sudut membulat dan teks putih bold terpusat, verbatim: "로그인 바로 가기 >".
- Tombol ini adalah entry point login — TIDAK diklik saat observasi, per penugasan; halaman di baliknya BELUM TERAMATI.

### 7.8 Heading seksi "기간한정 파격 특가"
- Heading seksi dengan ikon jam alarm merah kecil di kiri.
- Teks verbatim: "기간한정 파격 특가" (kata pertama sebagaimana tampil; heading ini kecil dan pembacaan ini sesuai yang terlihat di crop yang diperbesar).

### 7.9 Chip filter
- Dua chip kecil di bawah heading seksi:
  - "전체" — terpilih (pill biru pucat / abu-abu)
  - "골드박스" — tidak terpilih

### 7.10 Baris foto produk
- Tiga foto produk berbaris, pudar di tepi bawah area ponsel yang terlihat:
  - Kiri: produk berkemasan biru muda/putih
  - Tengah: produk berkemasan hijau/hitam
  - Kanan: produk berkemasan pink/ungu
- TIDAK ADA harga atau nama produk di bawahnya yang terbaca dengan jelas di tampilan ini — jangan karang harga atau nama produk.

### 7.11 Tab bar bawah
- Bar putih di paling bawah layar, lima item (hanya ikon di crop yang terlihat; label TIDAK TERBACA kecuali dari ikon):
  - Ikon rumah/home (aktif — highlight latar biru pucat)
  - Ikon grid empat kotak
  - Ikon kaca pembesar / pencarian
  - Ikon orang / profil
  - Ikon keranjang belanja
- Di bawah tab bar: home indicator hitam, bar pendek terpusat.

## 8. KOMPONEN & INTERAKSI

- Field pencarian di atas — placeholder tidak terbaca; tidak ada teks yang diketik.
- Tile kategori/layanan — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Tombol biru "로그인 바로 가기 >" — entry point login; TIDAK diklik; halaman di baliknya BELUM TERAMATI.
- Chip filter "전체" / "골드박스" — tampak bisa diketuk; perilakunya BELUM TERAMATI.
- Foto produk — tampak bisa diketuk; halaman produk BELUM TERAMATI.
- Lima ikon tab bar bawah — tampak bisa diketuk; tab lain tidak dibuka — BELUM TERAMATI.
- Tidak ada input teks yang diisi dan tidak ada toggle/checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk field pencarian | Ketuk — field pencarian atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tile kategori / layanan | Ketuk — baris tile | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "로그인 바로 가기 >" | Ketuk — tombol biru kartu login | BELUM TERAMATI | tidak tercatat |
| 4 | Perubahan chip filter "전체" / "골드박스" | Ketuk — chip filter | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Home feed terbuka untuk pengunjung yang belum login: pencarian, baris kategori, banner, kartu login, seksi deal, baris produk, lalu tab bar.
2. Ketuk field pencarian: perilaku BELUM TERAMATI (tidak ada teks yang diketik).
3. Ketuk tile kategori/layanan: tujuan BELUM TERAMATI.
4. Ketuk tombol "로그인 바로 가기 >": halaman di baliknya BELUM TERAMATI (tidak diklik).
5. Ketuk chip "전체" / "골드박스": perilaku BELUM TERAMATI.
6. Ketuk foto produk: halaman produk BELUM TERAMATI.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada jam status bar yang diklaim — waktu status bar TIDAK TERBACA.
- Tidak ada teks placeholder field pencarian — tidak terbaca, tidak ditebak.
- Tidak ada terjemahan teks Korea — semua teks tetap bahasa Korea.
- Tidak ada harga atau nama produk di baris foto produk — tidak terbaca, tidak dikarang.
- Tidak ada label tab bar bawah — label tidak terbaca kecuali dari ikon.
- Tidak ada halaman di balik tombol login — tombol tidak diklik.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Jam status bar: BELUM TERAMATI (tidak terbaca).
- Placeholder field pencarian: BELUM TERAMATI (tidak terbaca).
- Label kategori/tile kecil yang tidak terbaca: BELUM TERAMATI — ditandai sebagai tidak terbaca, bukan ditebak.
- Baris teks kecil di bawah "오늘의 혜택": BELUM TERAMATI (tidak terbaca).
- Harga dan nama produk di baris foto produk: BELUM TERAMATI (tidak terbaca).
- Tujuan tile kategori, chip filter, foto produk, dan item tab bar: BELUM TERAMATI.
- Halaman di balik tombol login: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "OrbitQuest Systems" (Welcome / home feed untuk pengunjung yang belum login) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar di paling atas dengan area waktu DIBIARKAN KOSONG (jam tidak terbaca di capture — jangan tulis angka jam apa pun) beserta ikon sinyal, Wi-Fi, dan baterai; top bar dengan wordmark "OrbitQuest Systems" di kiri, field pencarian kosong (tanpa placeholder — placeholder tidak terbaca) di tengah, dan ikon lonceng dan keranjang belanja di kanan; baris label kategori dengan "로켓배송" dan "쿠팡플레이"; baris tile dengan "로켓직구" dan "R.LUX" (tile gelap/hitam teks putih); banner tint biru pucat "오늘의 혜택" dengan ikon tag oranye/kuning di kiri (tanpa baris kecil di bawahnya — tidak terbaca); baris ikon/tile dengan urutan label kiri-ke-kanan persis "반짝세일", "로켓직구", "R.LUX", "로켓배송", "쿠팡라이브"; kartu login putih "로그인하시고, 다양한 혜택을 만나보세요!" dengan tombol full-width biru royal terang "로그인 바로 가기 >" (tidak diklik — hanya tampilan); heading "기간한정 파격 특가" dengan ikon jam alarm merah kecil; chip filter "전체" (terpilih, pill biru pucat/abu-abu) / "골드박스"; tiga blok foto produk berbaris (biru muda/putih, hijau/hitam, pink/ungu) yang pudar di tepi bawah, tanpa harga atau nama produk; dan di paling bawah, tab bar putih lima ikon TANPA label (rumah aktif dengan highlight biru pucat, grid empat kotak, kaca pembesar, orang, keranjang belanja) dengan home indicator hitam di bawahnya. Semua teks tetap bahasa Korea. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Jam status bar tidak terbaca — area waktu dibiarkan kosong, tidak ada angka jam yang dikarang.
- Placeholder field pencarian, label kecil yang tidak terbaca, baris kecil di bawah "오늘의 혜택", serta harga/nama produk tidak terbaca — semuanya tidak dikarang.
- Label tab bar bawah tidak terbaca kecuali dari ikon — tab bar hanya berisi ikon tanpa label.
- Tombol login "로그인 바로 가기 >" tidak diklik saat observasi; halaman di baliknya belum teramati dan tidak dibangun.
- Wordmark dirender sebagai teks "OrbitQuest Systems"; ikon dan foto produk adalah blok/glyph placeholder berwarna deskriptif, bukan gambar asli.
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://orbitquestsystems.example — dicek terminal 27 November 2026, homepage 493855 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "OrbitQuest Systems iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `orbitquestsystems.example`); tidak ada CSS/JS aplikasi OrbitQuest Systems yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi OrbitQuest Systems — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi OrbitQuest Systems — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi OrbitQuest Systems (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi OrbitQuest Systems; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
