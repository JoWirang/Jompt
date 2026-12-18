# Prompt Replika 1:1 — PixelDrift Group (iOS Signup)

- **URL Mobbin:** https://pixeldriftgroup.example
- **JENIS:** Layar aplikasi iOS — signup, membuat akun baru (email, password, mobile number)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PixelDrift Group" (signup, membuat akun baru) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau terang, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah titik password di field password (field terlihat kosong di capture, tetapi bar kekuatan hampir penuh hijau dengan label "Great" — replika keanehan itu apa adanya).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — PixelDrift Group (iOS Signup)

- **URL Mobbin:** https://pixeldriftgroup.example
- **JENIS:** Layar aplikasi iOS — signup, membuat akun baru (email, password, mobile number)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PixelDrift Group
- URL Mobbin: https://pixeldriftgroup.example
- Jenis: layar aplikasi iOS — signup, membuat akun baru (email, password, mobile number)
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PixelDrift Group iOS Signup Screen"
- Mobbin tags: Signup, Creating Account, Onboarding.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari alur signup: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Teks: hitam (heading, label, nilai field); "Great" abu-abu.
- Field: putih, dengan border tipis abu-abu muda membulat.
- Bar kekuatan password: hijau terang; label "Great" abu-abu.
- Tombol "Continue": hijau terang dengan teks putih.
- Ikon (panah kembali, mata, bendera): hitam / abu-abu gelap.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Create a new account": bold hitam dan besar.
- Label field ("Email address", "Password", "Mobile number"): kecil dan bold hitam.
- Nilai field: hitam, regular.
- Teks "Great": kecil, abu-abu.
- Teks tombol "Continue": regular, putih di atas hijau terang.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Panah kembali kiri di bawah status bar; tanpa judul header di sampingnya.
- Heading besar rata kiri di bawah panah kembali.
- Form vertikal: tiga field berturut-turut, label di atas tiap field, dengan jarak yang jelas antar kelompok field.
- Bar kekuatan password tepat di bawah field password.
- Jarak kosong putih besar (sekitar 40% tinggi layar) antara field mobile number dan tombol.
- Tombol "Continue" pill lebar penuh di paling bawah layar.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Panah kembali "←" (kiri atas, tanpa judul header)
3. Heading — "Create a new account"
4. Field — "Email address" ("hello@pixeldriftgroup.example")
5. Field — "Password" (terlihat kosong, dengan ikon mata)
6. Bar kekuatan password — bar hijau terang + "Great"
7. Field — "Mobile number" ("+1 (650) 213-7552", dengan bendera + chevron)
8. Gap kosong putih besar (sekitar 40% tinggi layar)
9. Tombol — "Continue" (hijau terang)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Panah kembali
- Panah kiri "←" di kiri atas, di bawah status bar.
- Tidak ada judul header di sampingnya.
- Tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.

### 7.3 Heading
- Di bawah panah kembali, rata kiri.
- Heading verbatim, bold hitam, besar: "Create a new account".

### 7.4 Field "Email address"
- Label verbatim di atas field: "Email address".
- Field putih dengan border tipis abu-abu muda membulat.
- Nilai verbatim di dalam field: "hello@pixeldriftgroup.example".

### 7.5 Field "Password"
- Label verbatim di atas field: "Password".
- Field putih dengan border tipis abu-abu muda membulat.
- Field terlihat KOSONG — tidak ada karakter atau titik yang terlihat di dalamnya.
- Ikon mata (tampil / sembunyi password) di kanan dalam field.
- KEANEHAN YANG TERCATAT APA ADANYA: field password terlihat kosong, tetapi bar kekuatan di bawahnya hampir penuh hijau dan berlabel "Great". Jangan "diperbaiki" dengan menambah titik password.

### 7.6 Bar kekuatan password
- Tepat di bawah field password.
- Bar horizontal tipis hijau terang, panjangnya sekitar sembilan persepuluh lebar field.
- Kata verbatim "Great" dalam teks kecil abu-abu, tepat di kanan bar.

### 7.7 Field "Mobile number"
- Label verbatim di atas field: "Mobile number".
- Field putih dengan border tipis abu-abu muda membulat.
- Isi field dari kiri ke kanan: bendera kecil Amerika Serikat, chevron bawah, dan nilai verbatim "+1 (650) 213-7552".
- Nomor telepon ini BERBEDA dari layar Viator di batch yang sama (Viator: "(650) 213-7390") — replika memakai nilai layar ini sendiri, jangan diseragamkan.

### 7.8 Gap kosong dan tombol "Continue"
- Jarak kosong putih besar (sekitar 40% tinggi layar) antara field mobile number dan tombol.
- Di paling bawah: satu tombol pill lebar penuh.
- Teks verbatim, putih di atas hijau terang: "Continue".
- Pada load pertama, tombol bundar putih melayang milik Mobbin menutupi bagian tengah kata "Continue"; setelah reload, kata tersebut terbaca penuh sebagai "Continue" — overlay Mobbin itu TIDAK direplika.

## 8. KOMPONEN & INTERAKSI

- Panah kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Tiga input: Email address, Password (dengan ikon mata tampil/sembunyi), Mobile number (dengan selector negara berupa bendera + chevron).
- Indikator kekuatan password: bar hijau + kata "Great".
- Tombol "Continue" (pill hijau terang).
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Bar kekuatan password terisi saat password diketik | Mengetik — bar kekuatan di bawah field password | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Continue" | Ketuk — tombol Continue | BELUM TERAMATI | tidak tercatat |
| 3 | Toggle tampil / sembunyi password (ikon mata) | Ketuk — ikon mata di field password | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk panah kembali | Ketuk — panah kembali kiri atas | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan state selector negara (bendera + chevron) | Ketuk — field Mobile number | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar signup terbuka dengan heading "Create a new account".
2. Pengguna mengisi Email address, Password, dan Mobile number — nilai demo sudah terisi di capture ("hello@pixeldriftgroup.example", field password terlihat kosong, "+1 (650) 213-7552").
3. Bar kekuatan password menampilkan bar hijau hampir penuh dengan label "Great" — padahal field password terlihat kosong (keanehan tercatat apa adanya).
4. Ketuk "Continue": tujuan BELUM TERAMATI (tidak diklik).
5. Ketuk ikon mata / selector negara / panah kembali: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada field First name / Last name / Phone number terpisah — hanya tiga field: Email address, Password, Mobile number.
- Tidak ada helper password ("8-30 characters…") — tidak ada di laporan inspeksi.
- Tidak ada teks persetujuan ("By continuing, you agree…") — tidak ada di laporan inspeksi.
- Tidak ada titik password di field password (field terlihat kosong).
- Tidak ada judul header di samping panah kembali.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi); tombol bundar putih melayang Mobbin di atas kata "Continue" juga TIDAK direplika.

## 12. YANG BELUM PASTI

- Isi field password yang sebenarnya (field terlihat kosong tetapi bar kekuatan hampir penuh): BELUM TERAMATI — replika apa adanya, tanpa titik password.
- Tujuan panah kembali, ikon mata, selector negara, dan tombol "Continue": BELUM TERAMATI.
- Perilaku bar kekuatan password saat mengetik: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Lebar persis bar kekuatan password (sekitar sembilan persepuluh lebar field): diperkirakan dari capture (lihat laporan beda).

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PixelDrift Group" (signup, membuat akun baru) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; panah kembali "←" hitam di kiri atas tanpa judul header; heading rata kiri "Create a new account" bold hitam; form vertikal — field "Email address" (nilai "hello@pixeldriftgroup.example"), field "Password" (terlihat KOSONG, tanpa titik atau karakter, dengan ikon mata di kanan dalam field), tepat di bawahnya bar kekuatan hijau terang tipis sekitar sembilan persepuluh lebar field dengan kata "Great" abu-abu kecil di kanannya, field "Mobile number" (bendera kecil Amerika Serikat + chevron bawah di kiri dalam field, nilai "+1 (650) 213-7552"); gap kosong putih besar (sekitar 40% tinggi layar); dan di paling bawah satu tombol pill lebar penuh hijau terang bertuliskan "Continue" putih. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (panah kembali, ikon mata, selector negara, tombol "Continue") diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Field password terlihat kosong di capture, tetapi bar kekuatan hampir penuh hijau dengan label "Great" — keanehan ini direplika apa adanya, tanpa titik password.
- Nomor telepon layar ini "+1 (650) 213-7552" berbeda dari layar Viator di batch yang sama ("(650) 213-7390") — tiap layar memakai nilainya sendiri.
- Hanya ada tiga field: Email address, Password, Mobile number — tidak ada field First name / Last name / Phone number terpisah, tidak ada helper password, tidak ada teks persetujuan.
- Tombol bundar putih melayang milik Mobbin yang sempat menutupi kata "Continue" di load pertama adalah overlay Mobbin — TIDAK direplika.
- Tujuan panah kembali, ikon mata, selector negara, dan tombol "Continue": belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Lebar bar kekuatan password (sekitar sembilan persepuluh lebar field) adalah perkiraan dari capture.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://pixeldriftgroup.example — dicek terminal 27 November 2026, homepage 518374 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "PixelDrift Group iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `pixeldriftgroup.example`); tidak ada CSS/JS aplikasi PixelDrift Group yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi PixelDrift Group — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi PixelDrift Group — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi PixelDrift Group (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi PixelDrift Group; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
