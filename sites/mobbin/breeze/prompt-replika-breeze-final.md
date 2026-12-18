# Prompt Replika 1:1 — GridRunner House (iOS Homepage, mood graph)

- **URL Mobbin:** https://gridrunnerhouse.example
- **JENIS:** Layar aplikasi iOS — homepage dengan grafik mood (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "GridRunner House (iOS Homepage, mood graph)" yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah label teks pada tombol plus tengah di tab bar, dan jangan mengarang isi elemen pill biru yang terpotong di atas kartu "Daily Motivation".
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (ikon dokumen / daftar di bar atas, tombol "Share >", tombol "Open full stats >", item tab bar bawah termasuk tombol plus tengah) diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — GridRunner House (iOS Homepage, mood graph)

- **URL Mobbin:** https://gridrunnerhouse.example
- **JENIS:** Layar aplikasi iOS — homepage dengan grafik mood (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: GridRunner House
- URL Mobbin: https://gridrunnerhouse.example
- Jenis: layar aplikasi iOS — homepage
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "GridRunner House iOS Homepage"
- Mobbin description: "Homepage with average mood graph."

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi GridRunner House (misalnya layar setelah tombol "Open full stats >" diketuk, atau layar "Courses" / "Tests" / "Settings"): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar layar aplikasi: putih.
- Kartu "Daily Motivation": latar krem / kuning pucat, dengan grafis tanda kutip besar pucat di kanan dan strip berpola daun hijau sempit di tepi atas.
- Elemen pill biru di atas kartu "Daily Motivation": sebagian terlihat dan terpotong oleh tepi atas kartu — tidak ada teks yang terbaca.
- Kutipan: teks navy gelap.
- "Kara Goucher": teks abu-abu lebih kecil.
- Tombol "Share >": pill putih kecil.
- Heading "Daily Motivation": oranye / kuning hangat, bold.
- Heading "Average mood": biru, bold.
- Grafik mood: batang Selasa, Rabu, Kamis terisi biru sedang (Kamis tertinggi); batang Senin, Jumat, Sabtu, Minggu sangat pucat / kosong; garis horizontal hijau terang melintasi grafik; ikon wajah / mood bulat kecil di kiri grafik.
- Tombol "Open full stats >": pill biru membulat.
- Ikon dokumen / daftar di bar atas: di dalam lingkaran lilac pucat.
- Tab bar bawah: putih; label dan ikon sangat pucat / abu-abu muda; "Home" hijau (terpilih); item tengah lingkaran peach / oranye dengan tanda plus putih.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- "Home" (bar atas): bold, sans-serif.
- Kutipan: medium-weight, sans-serif.
- "Daily Motivation": oranye / kuning hangat, bold, sans-serif.
- "Average mood": biru, bold, sans-serif.
- Label tab bar: sangat kecil, ringan, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Bar atas: ikon dokumen / daftar kecil dalam lingkaran lilac pucat (kiri); "Home" terpusat (bold).
- Di bawah bar atas: kartu "Daily Motivation" (krem / kuning pucat) berisi heading dengan ikon bohlam, kutipan, nama "Kara Goucher", dan tombol "Share >"; di atas kartu ada elemen pill biru yang sebagian terlihat dan terpotong oleh tepi atas kartu.
- Di bawah kartu: section "Average mood" dengan heading biru dan ikon pie-chart kecil, baris ikon wajah / mood bulat kecil di kiri, tujuh batang vertikal dengan label hari "M" / "T" / "W" / "T" / "F" / "S" / "S", dan garis horizontal hijau terang melintasi grafik.
- Di bawah grafik: tombol pill biru "Open full stats >".
- Tab bar bawah putih dengan lima item: "Home" / "Courses" / [tengah — tanda plus dalam lingkaran, tanpa label] / "Tests" / "Settings".
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Bar atas — ikon dokumen / daftar dalam lingkaran lilac pucat (kiri); "Home" (terpusat)
3. Kartu "Daily Motivation" — elemen pill biru terpotong di atas kartu (tanpa teks terbaca); heading "Daily Motivation" (ikon bohlam kecil di kiri); kutipan; "Kara Goucher"; tombol "Share >"
4. Section "Average mood" — heading "Average mood" (ikon pie-chart kecil di kiri); grafik batang 7 hari dengan label "M" / "T" / "W" / "T" / "F" / "S" / "S" dan garis hijau terang
5. Tombol — "Open full stats >"
6. Tab bar bawah — "Home" / "Courses" / [tengah — tanda plus dalam lingkaran, tanpa label] / "Tests" / "Settings"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Bar atas
- Di bawah status bar.
- Kiri: ikon dokumen / daftar kecil di dalam lingkaran lilac pucat.
- Tengah: "Home" (bold, terpusat).
- Ikon tidak diklik saat observasi.

### 7.3 Kartu "Daily Motivation"
- Kartu berlatar krem / kuning pucat, dengan grafis tanda kutip besar pucat di sisi kanan dan strip berpola daun hijau sempit di sepanjang tepi atas.
- Di atas kartu, sebagian terlihat dan terpotong oleh tepi atas kartu: elemen berbentuk pill biru — TIDAK ADA teks yang terbaca di atasnya; catat sebagai BELUM TERAMATI dan jangan karang isinya.
- Heading dengan ikon bohlam kecil di kiri, verbatim: "Daily Motivation" (oranye / kuning hangat, bold).
- Kutipan, verbatim, teks navy gelap: "That's the thing about running: your greatest runs are rarely measured by racing success. They are moments in time when running allows you to see how wonderful your life is."
- Nama di kiri bawah kartu, abu-abu lebih kecil, verbatim: "Kara Goucher".
- Tombol pill putih kecil di kanan bawah kartu, verbatim: "Share >" — tidak diklik saat observasi.

### 7.4 Section "Average mood"
- Heading biru, bold, dengan ikon pie-chart kecil di kiri, verbatim: "Average mood".
- Di kiri grafik: baris ikon wajah / mood bulat kecil.
- Tujuh batang vertikal, kiri ke kanan: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.
- Batang Senin, Jumat, Sabtu, Minggu sangat pucat / kosong; batang Selasa, Rabu, Kamis terisi biru sedang, dengan Kamis tertinggi.
- Garis horizontal hijau terang melintasi grafik.
- Label hari di bawah batang, kiri ke kanan, verbatim: "M" / "T" / "W" / "T" / "F" / "S" / "S".
- Nilai / tinggi persis tiap batang tidak diukur di laporan — replika memakai perkiraan visual (Kamis tertinggi, Selasa dan Rabu sedang, sisanya sangat rendah / kosong).

### 7.5 Tombol "Open full stats >"
- Di bawah grafik mood.
- Tombol pill biru membulat, verbatim: "Open full stats >".
- Tujuannya tidak terlihat — BELUM TERAMATI (tidak diklik).

### 7.6 Tab bar bawah
- Di paling bawah layar, putih.
- Lima item, kiri ke kanan: "Home" / "Courses" / [tengah — tanda plus dalam lingkaran] / "Tests" / "Settings".
- Label dan ikon sangat pucat / abu-abu muda dan kontras rendah di screenshot sumber — dikonfirmasi lewat pembesaran gambar saat load kedua, tapi tetap sulit dibaca pada ukuran normal.
- "Home" hijau dan tampak terpilih.
- Item tengah: lingkaran peach / oranye dengan tanda plus putih, tanpa label teks.
- Tidak ada home-indicator bar yang jelas tercatat di laporan untuk layar ini.

## 8. KOMPONEN & INTERAKSI

- Ikon dokumen / daftar di bar atas — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "Share >" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "Open full stats >" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Lima item tab bar bawah termasuk tombol plus tengah — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk ikon dokumen / daftar di bar atas | Ketuk — kiri bar atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Share >" | Ketuk — kartu "Daily Motivation" | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "Open full stats >" | Ketuk — di bawah grafik mood | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol plus tengah | Ketuk — tab bar bawah tengah | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi muncul / fade-in kartu "Daily Motivation" dan grafik mood saat layar dimuat | Muat layar — area konten | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar homepage dibuka: bar atas "Home", kartu "Daily Motivation" dengan kutipan dan "Kara Goucher", section "Average mood" dengan grafik batang 7 hari, tombol "Open full stats >", tab bar bawah.
2. Ketuk "Share >": tujuannya BELUM TERAMATI (tidak diklik).
3. Ketuk "Open full stats >": layar statistik lengkap BELUM TERAMATI (tidak dibuka).
4. Ketuk tombol plus tengah: tujuannya BELUM TERAMATI (tidak diklik).
5. Ketuk tab "Courses" / "Tests" / "Settings": layar setelahnya BELUM TERAMATI (tidak dibuka).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada teks yang terbaca pada elemen pill biru di atas kartu "Daily Motivation" (terpotong) — tidak dikarang.
- Tidak ada label teks pada item tengah tab bar (tanda plus dalam lingkaran) — jangan ditambah.
- Tidak ada nilai angka pada grafik mood (hanya tinggi batang relatif) — tidak dikarang.
- Tidak ada home-indicator bar yang jelas tercatat di laporan untuk layar ini.
- Tidak ada tombol, field, toggle, atau checkbox lain selain yang tercantum di §6.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar statistik lengkap atau layar "Courses" / "Tests" / "Settings" — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Isi / teks elemen pill biru di atas kartu "Daily Motivation": BELUM TERAMATI (terpotong).
- Tujuan ikon dokumen / daftar, tombol "Share >", tombol "Open full stats >", tombol plus tengah, dan item tab bar: BELUM TERAMATI.
- Tinggi / nilai persis tiap batang grafik mood: tidak diukur di laporan (hanya relatif: Kamis tertinggi, Selasa dan Rabu sedang, sisanya sangat rendah / kosong).
- Gerakan atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "GridRunner House" (homepage) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; bar atas dengan ikon dokumen / daftar kecil dalam lingkaran lilac pucat di kiri dan "Home" bold terpusat; kartu "Daily Motivation" berlatar krem / kuning pucat dengan strip berpola daun hijau sempit di tepi atas dan grafis tanda kutip besar pucat di kanan — di atas kartu, sebagian terlihat dan terpotong oleh tepi atas kartu, elemen berbentuk pill biru tanpa teks (blok placeholder biru yang terpotong); di dalam kartu heading oranye / kuning hangat bold "Daily Motivation" dengan ikon bohlam kecil di kiri, kutipan navy gelap "That's the thing about running: your greatest runs are rarely measured by racing success. They are moments in time when running allows you to see how wonderful your life is.", nama abu-abu kecil "Kara Goucher" di kiri bawah kartu, dan tombol pill putih kecil "Share >" di kanan bawah kartu; di bawah kartu section "Average mood" dengan heading biru bold dan ikon pie-chart kecil di kiri, baris ikon wajah / mood bulat kecil di kiri grafik, tujuh batang vertikal dengan label hari "M" / "T" / "W" / "T" / "F" / "S" / "S" di bawahnya — batang Senin, Jumat, Sabtu, Minggu sangat pucat / kosong, batang Selasa, Rabu, Kamis terisi biru sedang dengan Kamis tertinggi — dan garis horizontal hijau terang melintasi grafik; di bawah grafik tombol pill biru membulat "Open full stats >"; di paling bawah tab bar putih dengan lima item "Home" (hijau, terpilih) / "Courses" / [tengah — lingkaran peach / oranye dengan tanda plus putih, tanpa label teks] / "Tests" / "Settings" (label dan ikon sangat pucat / abu-abu muda). Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (ikon dokumen / daftar di bar atas, tombol "Share >", tombol "Open full stats >", item tab bar bawah termasuk tombol plus tengah) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Elemen pill biru di atas kartu "Daily Motivation" sebagian terlihat dan terpotong — replika hanya menampilkan blok pill biru yang terpotong, tanpa teks karangan.
- Tinggi / nilai persis tiap batang grafik mood tidak diukur — replika memakai perkiraan visual (Kamis tertinggi, Selasa dan Rabu sedang, Senin / Jumat / Sabtu / Minggu sangat rendah / kosong).
- Item tengah tab bar adalah lingkaran peach / oranye dengan tanda plus putih, tanpa label teks — jangan ditambah label.
- Layar statistik lengkap atau layar "Courses" / "Tests" / "Settings" belum teramati dan tidak dibangun.
- Tujuan ikon dokumen / daftar, tombol "Share >", tombol "Open full stats >", tombol plus tengah, dan item tab bar belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://gridrunnerhouse.example — dicek terminal 27 November 2026, homepage 447484 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "GridRunner House iOS Homepage | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `gridrunnerhouse.example`); tidak ada CSS/JS aplikasi GridRunner House yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi GridRunner House — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi GridRunner House — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi GridRunner House (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi GridRunner House; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
