# Prompt Replika 1:1 — OrbitQuest Prime (iOS Product Detail)

- **URL Mobbin:** https://orbitquestprime.example
- **JENIS:** Layar aplikasi iOS — product detail (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "OrbitQuest Prime (iOS Product Detail)" yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah tab bar bawah (sheet hitam adalah elemen paling bawah), dan jangan menampilkan ukuran 40 dan 46 secara penuh (keduanya sebagian terpotong di tepi frame).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (panah kembali, ikon menu tiga titik, tombol "Want", area foto produk, ukuran di sheet hitam) diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — OrbitQuest Prime (iOS Product Detail)

- **URL Mobbin:** https://orbitquestprime.example
- **JENIS:** Layar aplikasi iOS — product detail (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: OrbitQuest Prime
- URL Mobbin: https://orbitquestprime.example
- Jenis: layar aplikasi iOS — product detail
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "OrbitQuest Prime iOS Product Detail Screen"

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi OrbitQuest Prime (misalnya foto galeri 2–8 dari produk ini, atau layar setelah tombol "Want" / ukuran diketuk): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar area atas layar: putih.
- Foto produk: satu mule / clog felt abu-abu, tali berbuckle, tepi sol warna gabus, ujung kaki abu-abu.
- Nama produk: teks gelap, kecil.
- Sheet hitam bawah: hitam; garis grab-handle horizontal terang pendek di tengah atas sheet; angka ukuran putih; teks "Offer" / "Make Offer" putih lebih kecil; divider vertikal tipis antar ukuran.
- Tombol "Want": outline kecil dengan ikon hati.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Nama produk: kecil, bold, sans-serif.
- "2022" dan "1 of 8": sangat kecil, regular, sans-serif.
- Angka ukuran: kecil, ringan, sans-serif; kata "Offer" / "Make Offer" di bawahnya lebih kecil lagi, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar, di atas latar putih.
- Bar atas: panah kembali menunjuk ke kiri (kiri); ikon menu tiga titik dan tombol outline kecil "Want" dengan ikon hati (kanan).
- Di bawah bar atas: area foto produk — foto besar profil samping satu sepatu mule / clog felt abu-abu di tengah area putih.
- Di bawah foto: "1 of 8" (kecil, terpusat).
- Di kiri bawah area putih: "2022" (kecil) di atas nama produk "Dior x Birkenstock Tokio Mule" dan "'Grey'".
- Di atas bagian bawah layar: sheet hitam yang naik menutupi bagian bawah layar, dengan garis grab-handle horizontal terang pendek di tengah atasnya dan baris ukuran yang bisa digeser horizontal — tiap ukuran angka putih dengan "Offer" (atau "Make Offer" untuk ukuran 43) teks putih lebih kecil di bawahnya, dipisah divider vertikal tipis.
- Ukuran pertama "40" / "Offer" sebagian terpotong di tepi kiri frame; ukuran terakhir "46" / "Offer" sebagian terpotong di tepi kanan frame.
- TIDAK ADA tab bar bawah di layar ini; sheet hitam adalah elemen paling bawah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Bar atas — panah kembali (kiri); ikon menu tiga titik + tombol outline "Want" dengan ikon hati (kanan)
3. Foto produk — satu mule / clog felt abu-abu, profil samping, di tengah area putih
4. "1 of 8" (kecil, terpusat di bawah foto produk)
5. "2022" (kecil, di kiri)
6. "Dior x Birkenstock Tokio Mule"
7. "'Grey'"
8. Sheet hitam bawah — garis grab-handle; baris ukuran: "40" / "Offer" (sebagian terpotong di kiri); "41" / "Offer"; "42" / "Offer"; "43" / "Make Offer"; "44" / "Offer"; "45" / "Offer"; "46" / "Offer" (sebagian terpotong di kanan)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar, di atas latar putih.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Bar atas
- Di bawah status bar.
- Kiri: panah kembali menunjuk ke kiri.
- Kanan: ikon menu tiga titik dan tombol outline kecil bertuliskan "Want" dengan ikon hati.
- Tidak ada tombol yang diklik saat observasi.

### 7.3 Foto produk
- Foto besar profil samping satu sepatu mule / clog felt abu-abu dengan tali berbuckle, tepi sol warna gabus, dan ujung kaki abu-abu, di tengah area putih.
- Foto adalah gambar, bukan teks — replika memakai blok placeholder berwarna deskriptif (lihat laporan beda).
- Area foto menandakan galeri 8 gambar ("1 of 8"); foto 2–8 tidak dibuka — BELUM TERAMATI.

### 7.4 "1 of 8"
- Di bawah foto produk, kecil, terpusat, verbatim: "1 of 8".
- Menandakan galeri berisi 8 gambar.

### 7.5 "2022" + nama produk
- Di kiri bawah area putih, di atas sheet hitam.
- "2022" (kecil), verbatim: "2022".
- Di bawahnya, nama produk kecil bold, verbatim: "Dior x Birkenstock Tokio Mule".
- Di bawah nama produk, verbatim: "'Grey'" (dengan tanda kutip tunggal di awal dan akhir).

### 7.6 Sheet hitam bawah
- Sheet hitam yang naik menutupi bagian bawah layar; elemen paling bawah — tidak ada tab bar di bawahnya.
- Di tengah atas sheet: garis grab-handle horizontal terang pendek.
- Baris ukuran yang bisa digeser horizontal, kiri ke kanan, verbatim:
  - "40" / "Offer" — sebagian TERPOTONG di tepi kiri frame ponsel (hanya sebagian yang terlihat).
  - "41" / "Offer".
  - "42" / "Offer".
  - "43" / "Make Offer".
  - "44" / "Offer".
  - "45" / "Offer".
  - "46" / "Offer" — sebagian TERPOTONG di tepi kanan frame ponsel (hanya sebagian yang terlihat).
- Tiap ukuran: angka putih dengan "Offer" (atau "Make Offer" untuk ukuran 43) teks putih lebih kecil di bawahnya, dipisah divider vertikal tipis.
- Tidak ada ukuran yang diketuk saat observasi.

## 8. KOMPONEN & INTERAKSI

- Panah kembali — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Ikon menu tiga titik — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "Want" dengan ikon hati — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Area foto produk ("1 of 8") — menandakan galeri 8 gambar; foto 2–8 tidak dibuka — BELUM TERAMATI.
- Baris ukuran di sheet hitam ("Offer" / "Make Offer" per ukuran) — tampak bisa diketuk / digeser; tidak diuji — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk tombol "Want" | Ketuk — bar atas kanan | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk panah kembali | Ketuk — bar atas kiri | BELUM TERAMATI | tidak tercatat |
| 3 | Geser galeri foto produk ("1 of 8") | Geser — area foto produk | BELUM TERAMATI | tidak tercatat |
| 4 | Geser baris ukuran di sheet hitam | Geser — sheet hitam bawah | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi sheet hitam naik (slide-up) saat layar dimuat | Muat layar — sheet hitam bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar product detail dibuka: bar atas dengan panah kembali dan tombol "Want", foto produk, "1 of 8", "2022", "Dior x Birkenstock Tokio Mule", "'Grey'", sheet hitam dengan baris ukuran 40–46.
2. Ketuk "Want": tujuannya BELUM TERAMATI (tidak diklik).
3. Geser galeri foto: foto 2–8 BELUM TERAMATI (tidak dibuka).
4. Ketuk ukuran ("Offer" / "Make Offer"): layar setelahnya BELUM TERAMATI (tidak diketuk).
5. Ketuk panah kembali / ikon menu tiga titik: tujuannya BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tab bar bawah di layar ini; sheet hitam adalah elemen paling bawah.
- Tidak ada ukuran di luar 40–46 yang terlihat di baris ukuran (baris bisa digeser, tapi isi di luar frame tidak tercatat).
- Tidak ada foto galeri 2–8 yang terlihat — hanya foto pertama ("1 of 8").
- Tidak ada tombol, field, toggle, atau checkbox lain selain yang tercantum di §6.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar setelah tombol "Want" / ukuran diketuk — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Tujuan panah kembali, ikon menu tiga titik, tombol "Want", dan tiap ukuran: BELUM TERAMATI.
- Isi foto galeri 2–8: BELUM TERAMATI.
- Ukuran lain di luar 40–46 (jika ada, tersembunyi di luar frame karena baris bisa digeser): BELUM TERAMATI.
- Gerakan sheet hitam atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "OrbitQuest Prime" (product detail) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai di atas latar putih; bar atas dengan panah kembali di kiri dan ikon menu tiga titik plus tombol outline kecil "Want" dengan ikon hati di kanan; area foto produk putih di tengah dengan blok placeholder berbentuk sepatu mule / clog felt abu-abu profil samping (tali berbuckle, tepi sol warna gabus, ujung kaki abu-abu) — bukan gambar asli; di bawah foto "1 of 8" kecil terpusat; di kiri bawah area putih "2022" kecil di atas nama produk kecil bold "Dior x Birkenstock Tokio Mule" dan "'Grey'"; di atas bagian bawah layar sheet hitam dengan garis grab-handle horizontal terang pendek di tengah atasnya dan baris ukuran yang bisa digeser horizontal — "40" / "Offer" (sebagian TERPOTONG di tepi kiri frame, hanya sebagian yang terlihat), "41" / "Offer", "42" / "Offer", "43" / "Make Offer", "44" / "Offer", "45" / "Offer", "46" / "Offer" (sebagian TERPOTONG di tepi kanan frame, hanya sebagian yang terlihat) — tiap ukuran angka putih dengan "Offer" / "Make Offer" teks putih lebih kecil di bawahnya, dipisah divider vertikal tipis; TIDAK ADA tab bar bawah; sheet hitam adalah elemen paling bawah. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (panah kembali, ikon menu tiga titik, tombol "Want", area foto produk, ukuran di sheet hitam) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Foto produk adalah gambar (mule / clog felt abu-abu profil samping) — replika memakai blok placeholder berbentuk sepatu berwarna deskriptif, bukan gambar asli.
- Ukuran 40 dan 46 sebagian terpotong di tepi kiri dan kanan frame — replika menampilkannya sebagian terpotong, seperti di capture.
- Tidak ada tab bar bawah di layar ini — sheet hitam adalah elemen paling bawah.
- Foto galeri 2–8 dan layar setelah tombol "Want" / ukuran diketuk belum teramati dan tidak dibangun.
- Tujuan panah kembali, ikon menu tiga titik, tombol "Want", dan tiap ukuran belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://orbitquestprime.example — dicek terminal 27 November 2026, homepage 463545 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "OrbitQuest Prime iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `orbitquestprime.example`); tidak ada CSS/JS aplikasi OrbitQuest Prime yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi OrbitQuest Prime — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi OrbitQuest Prime — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi OrbitQuest Prime (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi OrbitQuest Prime; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
