# Prompt Replika 1:1 — SynthDrive West (iOS Achievements & Awards)

- **URL Mobbin:** https://synthdrivewest.example
- **JENIS:** Layar aplikasi iOS — achievements & awards (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "SynthDrive West (iOS Achievements & Awards)" yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah tombol plus tengah terpisah di tab bar (item tengahnya adalah "Spending").
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (ikon gear / pengaturan, ikon plus dalam lingkaran, kartu milestone, kartu goal, link "Resume", item tab bar bawah) diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — SynthDrive West (iOS Achievements & Awards)

- **URL Mobbin:** https://synthdrivewest.example
- **JENIS:** Layar aplikasi iOS — achievements & awards (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: SynthDrive West
- URL Mobbin: https://synthdrivewest.example
- Jenis: layar aplikasi iOS — achievements & awards
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "SynthDrive West iOS Achievements & Awards Screen"

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- TIDAK ADA yang terpotong di layar ini — seluruh layar, termasuk tab bar bawah, terlihat penuh pada tampilan awal.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi SynthDrive West (misalnya layar setelah kartu milestone diketuk, atau layar "Dashboard" / "Recurring" / "Spending" / "Transactions"): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Area header atas: gradien merah gelap ke merah-pink.
- Kartu streak dan kartu milestone: putih, sudut membulat, di dalam area merah.
- Ilustrasi celengan babi: pink kecil dengan koin emas.
- Ikon badge bintang: emas kecil.
- Progress bar milestone: terisi biru sekitar dua pertiga.
- Latar di bawah area merah: abu-abu sangat pucat.
- Heading "MY GOALS": abu-abu kecil, huruf besar semua.
- Kartu goal: putih, sudut membulat.
- Cincin progres "Save for Vacation": terisi biru sekitar setengah; cincin "Save for an Emergency": kosong.
- Baris badge heksagonal: 8 ikon kecil per baris — baris "Save for Vacation": 2 pertama berwarna (tunas / daun hijau dan bintang emas), 6 sisanya abu-abu; baris "Save for an Emergency": 3 pertama berwarna (tunas / daun hijau dan dua bintang emas), 5 sisanya abu-abu.
- "Deposits paused since October 15": teks abu-abu kecil.
- "Resume": garis bawah.
- Tab bar bawah: putih; "More" merah dan tampak terpilih (dengan garis merah pendek di atasnya); label lain abu-abu gelap.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- "Goals" (header): medium-weight, putih, sans-serif di atas latar merah.
- Angka "4" dan jumlah goal "$25" dan "$0": besar dan bold.
- Baris pendukung ("Last 30 Days", "Last Deposit", "saved of $50"): kecil dan abu-abu.
- "MY GOALS": huruf besar semua, abu-abu kecil.
- Label tab bar: kecil, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar, di atas area header merah.
- Header: ikon gear / pengaturan (kiri); "Goals" terpusat (putih); ikon plus dalam lingkaran (kanan).
- Di dalam area merah: kartu putih membulat pertama berisi streak — ilustrasi celengan babi pink kecil dengan koin emas di kiri angka "4", "Deposits in a row", "That's your best streak!", lalu "$54" / "Last 30 Days" dan "$25.00" / "Last Deposit".
- Di bawahnya, masih di dalam area merah: kartu putih membulat kedua berisi milestone — ikon badge bintang emas kecil di kiri, teks "1 deposit left to next milestone." dan chevron kanan, dengan progress bar horizontal di bawahnya yang terisi biru sekitar dua pertiga.
- Di bawah area merah: latar abu-abu sangat pucat; heading kecil abu-abu "MY GOALS".
- Kartu goal pertama "Save for Vacation": nama dan jumlah besar bold "$25" di kiri, "saved of $50" di bawah jumlah, cincin progres melingkar dengan ilustrasi payung / pantai kecil di kanan (terisi biru sekitar setengah), dan baris 8 ikon badge heksagonal kecil di bawahnya.
- Kartu goal kedua "Save for an Emergency": nama dan jumlah besar bold "$0" di kiri, "saved of $50" di bawah jumlah, cincin progres kosong di kanan, baris 8 ikon badge heksagonal di bawahnya, dan baris "Deposits paused since October 15" (abu-abu kecil) dengan "Resume" (garis bawah) di kanannya di bagian bawah kartu.
- Tab bar bawah putih dengan lima item: "Dashboard" / "Recurring" / "Spending" / "Transactions" / "More".
- Tidak ada tombol plus tengah terpisah di tab bar ini — item tengahnya adalah "Spending".
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status, di atas area merah)
2. Header — ikon gear / pengaturan (kiri); "Goals" (terpusat); ikon plus dalam lingkaran (kanan)
3. Kartu streak — ilustrasi celengan babi pink + koin emas; "4"; "Deposits in a row"; "That's your best streak!"; "$54" / "Last 30 Days"; "$25.00" / "Last Deposit"
4. Kartu milestone — ikon badge bintang emas; "1 deposit left to next milestone." + chevron kanan; progress bar (terisi biru sekitar dua pertiga)
5. Heading — "MY GOALS"
6. Kartu goal "Save for Vacation" — "Save for Vacation"; "$25"; "saved of $50"; cincin progres (terisi biru sekitar setengah) + ilustrasi payung / pantai; baris 8 badge heksagonal (2 pertama berwarna, 6 abu-abu)
7. Kartu goal "Save for an Emergency" — "Save for an Emergency"; "$0"; "saved of $50"; cincin progres (kosong) + ilustrasi payung / pantai; baris 8 badge heksagonal (3 pertama berwarna, 5 abu-abu); "Deposits paused since October 15" + "Resume" (garis bawah)
8. Tab bar bawah — "Dashboard" / "Recurring" / "Spending" / "Transactions" / "More"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar, di atas area header merah.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Di bawah status bar, di atas gradien merah gelap ke merah-pink.
- Kiri: ikon gear / pengaturan.
- Tengah: "Goals" (medium-weight, putih, terpusat).
- Kanan: ikon plus dalam lingkaran.
- Tidak ada ikon yang diklik saat observasi.

### 7.3 Kartu streak
- Kartu putih membulat di dalam area merah.
- Di kiri angka "4": ilustrasi celengan babi pink kecil dengan koin emas.
- Angka besar bold, verbatim: "4".
- Di bawahnya, verbatim: "Deposits in a row".
- Di bawahnya, verbatim: "That's your best streak!".
- Jumlah dan label, verbatim: "$54" / "Last 30 Days" dan "$25.00" / "Last Deposit".

### 7.4 Kartu milestone
- Kartu putih membulat kedua di dalam area merah.
- Kiri: ikon badge bintang emas kecil.
- Teks verbatim: "1 deposit left to next milestone." dengan chevron menunjuk ke kanan.
- Di bawah teks: progress bar horizontal yang terisi biru sekitar dua pertiga panjangnya.
- Kartu tidak diketuk saat observasi; layar setelahnya BELUM TERAMATI.

### 7.5 Heading "MY GOALS"
- Di bawah area merah, di atas latar abu-abu sangat pucat.
- Teks verbatim, kecil, abu-abu, huruf besar semua: "MY GOALS".

### 7.6 Kartu goal "Save for Vacation"
- Kartu putih membulat.
- Kiri: nama goal verbatim "Save for Vacation"; jumlah besar bold verbatim "$25"; di bawah jumlah, kecil abu-abu, verbatim: "saved of $50".
- Kanan: cincin progres melingkar dengan ilustrasi payung / pantai kecil — cincin terisi biru sekitar setengah.
- Di bawah: baris 8 ikon badge heksagonal kecil — 2 pertama berwarna (tunas / daun hijau dan bintang emas), 6 sisanya abu-abu.

### 7.7 Kartu goal "Save for an Emergency"
- Kartu putih membulat.
- Kiri: nama goal verbatim "Save for an Emergency"; jumlah besar bold verbatim "$0"; di bawah jumlah, kecil abu-abu, verbatim: "saved of $50".
- Kanan: cincin progres melingkar dengan ilustrasi payung / pantai kecil — cincin kosong (tidak terisi).
- Di bawah: baris 8 ikon badge heksagonal kecil — 3 pertama berwarna (tunas / daun hijau dan dua bintang emas), 5 sisanya abu-abu.
- Di bagian bawah kartu: teks abu-abu kecil, verbatim: "Deposits paused since October 15", dengan link "Resume" (garis bawah) di kanannya — tidak diklik saat observasi.

### 7.8 Tab bar bawah
- Di paling bawah layar, putih.
- Lima item, kiri ke kanan: "Dashboard" / "Recurring" / "Spending" / "Transactions" / "More".
- "More" merah dan tampak terpilih, dengan garis merah pendek di atasnya; label lain abu-abu gelap.
- TIDAK ADA tombol plus tengah terpisah di tab bar ini — item tengahnya adalah "Spending".
- Tidak ada home-indicator bar yang jelas tercatat di laporan untuk layar ini.

## 8. KOMPONEN & INTERAKSI

- Ikon gear / pengaturan dan ikon plus dalam lingkaran — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Kartu milestone (dengan chevron) — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Dua kartu goal dengan cincin progres dan baris badge — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Link "Resume" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Lima item tab bar bawah — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk ikon gear / pengaturan | Ketuk — header kiri | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk ikon plus dalam lingkaran | Ketuk — header kanan | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk kartu milestone "1 deposit left to next milestone." | Ketuk — kartu milestone | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk link "Resume" | Ketuk — kartu "Save for an Emergency" | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi cincin progres dan progress bar saat layar dimuat | Muat layar — kartu goal dan milestone | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar Goals dibuka: header "Goals", kartu streak "4" / "Deposits in a row" / "That's your best streak!", kartu milestone "1 deposit left to next milestone.", heading "MY GOALS", kartu "Save for Vacation" ("$25" / "saved of $50"), kartu "Save for an Emergency" ("$0" / "saved of $50" / "Deposits paused since October 15" / "Resume"), tab bar bawah.
2. Ketuk kartu milestone: layar setelahnya BELUM TERAMATI (tidak diketuk).
3. Ketuk "Resume": tujuannya BELUM TERAMATI (tidak diklik).
4. Ketuk ikon gear / plus: tujuannya BELUM TERAMATI (tidak diklik).
5. Ketuk tab "Dashboard" / "Recurring" / "Spending" / "Transactions" / "More": layar setelahnya BELUM TERAMATI (tidak dibuka).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada yang terpotong di layar ini — seluruh layar terlihat penuh.
- Tidak ada tombol plus tengah terpisah di tab bar — item tengahnya adalah "Spending".
- Tidak ada home-indicator bar yang jelas tercatat di laporan untuk layar ini.
- Tidak ada tombol, field, toggle, atau checkbox lain selain yang tercantum di §6.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar setelah kartu milestone diketuk, atau layar tab lain — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Tujuan ikon gear / plus, kartu milestone, link "Resume", dan item tab bar: BELUM TERAMATI.
- Persentase persis isi progress bar milestone (sekitar dua pertiga) dan cincin progres "Save for Vacation" (sekitar setengah): hanya perkiraan visual dari laporan — tidak diukur.
- Urutan / jenis persis tiap badge heksagonal di luar yang dideskripsikan (tunas / daun hijau, bintang emas): hanya dideskripsikan, sisanya abu-abu.
- Gerakan atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "SynthDrive West" (achievements & awards) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai di atas area header gradien merah gelap ke merah-pink; header dengan ikon gear / pengaturan di kiri, "Goals" putih terpusat, dan ikon plus dalam lingkaran di kanan; di dalam area merah kartu putih membulat pertama berisi ilustrasi celengan babi pink kecil dengan koin emas di kiri angka besar bold "4", "Deposits in a row", "That's your best streak!", lalu "$54" / "Last 30 Days" dan "$25.00" / "Last Deposit"; di bawahnya kartu putih membulat kedua berisi ikon badge bintang emas kecil di kiri, teks "1 deposit left to next milestone." dengan chevron kanan, dan progress bar horizontal di bawahnya yang terisi biru sekitar dua pertiga; di bawah area merah latar abu-abu sangat pucat dengan heading kecil abu-abu huruf besar "MY GOALS"; kartu goal putih pertama "Save for Vacation" dengan nama dan jumlah besar bold "$25" di kiri, "saved of $50" di bawah jumlah, cincin progres melingkar dengan ilustrasi payung / pantai kecil di kanan (terisi biru sekitar setengah), dan baris 8 ikon badge heksagonal kecil di bawahnya (2 pertama berwarna: tunas / daun hijau dan bintang emas; 6 sisanya abu-abu); kartu goal putih kedua "Save for an Emergency" dengan nama dan jumlah besar bold "$0" di kiri, "saved of $50" di bawah jumlah, cincin progres kosong di kanan, baris 8 ikon badge heksagonal di bawahnya (3 pertama berwarna: tunas / daun hijau dan dua bintang emas; 5 sisanya abu-abu), dan baris abu-abu kecil "Deposits paused since October 15" dengan link "Resume" bergaris bawah di kanannya di bagian bawah kartu; di paling bawah tab bar putih dengan lima item "Dashboard" / "Recurring" / "Spending" / "Transactions" / "More" ("More" merah, tampak terpilih, dengan garis merah pendek di atasnya; label lain abu-abu gelap) — TIDAK ADA tombol plus tengah terpisah; item tengahnya adalah "Spending". Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (ikon gear / pengaturan, ikon plus dalam lingkaran, kartu milestone, kartu goal, link "Resume", item tab bar bawah) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Persentase persis isi progress bar milestone (sekitar dua pertiga) dan cincin progres "Save for Vacation" (sekitar setengah) hanya perkiraan visual dari laporan — tidak diukur.
- Ilustrasi celengan babi, cincin progres, ilustrasi payung / pantai, dan ikon badge heksagonal adalah gambar / grafis — replika memakai blok / glyph placeholder berwarna deskriptif, bukan gambar asli.
- Tidak ada yang terpotong di layar ini — seluruh layar terlihat penuh.
- Tidak ada tombol plus tengah terpisah di tab bar — item tengahnya adalah "Spending".
- Layar setelah kartu milestone diketuk atau layar tab lain belum teramati dan tidak dibangun.
- Tujuan ikon gear / plus, kartu milestone, link "Resume", dan item tab bar belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://synthdrivewest.example — dicek terminal 27 November 2026, homepage 481327 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "SynthDrive West iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `synthdrivewest.example`); tidak ada CSS/JS aplikasi SynthDrive West yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi SynthDrive West — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi SynthDrive West — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi SynthDrive West (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi SynthDrive West; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
