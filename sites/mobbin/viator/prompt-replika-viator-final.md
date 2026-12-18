# Prompt Replika 1:1 — GridRunner One (iOS Checkout)

- **URL Mobbin:** https://gridrunnerone.example
- **JENIS:** Layar aplikasi iOS — checkout, langkah 1 "Contact details" (satu layar; capture berakhir di baris checkbox SMS)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "GridRunner One" (checkout, langkah 1 "Contact details") yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah tombol continue di bawah baris checkbox SMS (capture terpotong di situ; tidak ada tombol yang terlihat).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana; accordion "Price breakdown (USD)" tidak dibuka saat diklik (isi rincian belum teramati).
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — GridRunner One (iOS Checkout)

- **URL Mobbin:** https://gridrunnerone.example
- **JENIS:** Layar aplikasi iOS — checkout, langkah 1 "Contact details" (satu layar; capture berakhir di baris checkbox SMS)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: GridRunner One
- URL Mobbin: https://gridrunnerone.example
- Jenis: layar aplikasi iOS — checkout, langkah 1 "Contact details"
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "GridRunner One iOS Checkout Screen"
- Mobbin tags: Checkout, Progress, Accordion, Text Field, Booking & Reserving. Alt text: "Accordion & Text Field UI elements".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Langkah checkout lain (langkah 2 "Activity", langkah 3 "Payment"): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Isi accordion "Price breakdown (USD)" saat dibuka: tidak terlihat di capture (accordion tertutup) — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih, kecuali dua band hijau mint pucat (lihat di bawah).
- Band "Price breakdown (USD)" di bawah header: hijau mint pucat, full-width.
- Kotak info di bawah field email: hijau mint pucat yang sama, sudut membulat.
- Field email: fill abu-abu muda (terlihat terkunci / disabled), berbeda dari field putih lainnya.
- Field First name, Last name, dan Phone number: putih, dengan border tipis abu-abu muda membulat.
- Teks: hitam; label langkah yang tidak aktif dan teks langkah 2–3: abu-abu.
- Step indicator: langkah 1 lingkaran hitam solid dengan angka putih; langkah 2–3 lingkaran outline abu-abu dengan angka abu-abu; garis/chevron pemisah abu-abu.
- Checkbox SMS: kotak outline (terlihat belum tercentang, sejauh yang bisa dilihat).
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Contact details": bold dan besar.
- Label field ("First name", "Last name", "Email", "Phone number"): kecil, regular, hitam.
- Nilai field: hitam, regular.
- Paragraf penjelasan di bawah heading: lebih kecil, regular, hitam, dua baris.
- Label langkah (step indicator): kecil; langkah saat ini ("Contact") bold hitam, langkah lain abu-abu regular.
- Teks "$25.66" di band price breakdown: bold.
- Teks kotak info email: kecil, hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header satu baris: chevron kembali kiri, judul terpusat.
- Band "Price breakdown (USD)" full-width tepat di bawah header.
- Step indicator tiga langkah rata kiri di bawah band.
- Heading besar rata kiri, lalu paragraf penjelasan rata kiri.
- Form vertikal: label di atas tiap field, field lebar penuh bertumpuk.
- Baris telepon terbagi dua: country selector (sekitar sepertiga lebar) dan field telepon (sekitar dua pertiga).
- Baris checkbox SMS di tepi bawah — TERPOTONG di tengah baris oleh tepi bawah capture.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Header — chevron kembali + "Checkout | GridRunner One"
3. Band accordion — "Price breakdown (USD)" + "$25.66" (tertutup)
4. Step indicator — "1 Contact" — "2 Activity" — "3 Payment"
5. Heading — "Contact details"
6. Paragraf penjelasan — "We'll use this information to send you confirmation and updates about your booking"
7. Field — "First name" ("Alex")
8. Field — "Last name" ("Smith")
9. Field — "Email" ("hello@gridrunnerone.example", fill abu-abu)
10. Kotak info — "Your booking confirmation will be sent to hello@gridrunnerone.example"
11. Baris telepon — "Phone number": "(+1) United" + "(650) 213-7390"
12. Baris checkbox SMS — "Get SMS/RCS messages from GridRunner One with special offers" (TERPOTONG di tepi bawah)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Satu baris di bawah status bar.
- Kiri: chevron kembali "<".
- Tengah (satu baris yang sama): judul "Checkout | GridRunner One" dalam teks hitam bold, terpusat.
- Tidak ada ikon lain di header (tidak ada ikon hati / favorit).

### 7.3 Band accordion "Price breakdown (USD)"
- Tepat di bawah header, full-width, latar hijau mint pucat.
- Kiri: ikon receipt / tag kecil, lalu teks "Price breakdown (USD)" dengan chevron bawah.
- Kanan (satu baris yang sama): "$25.66" dalam teks bold.
- Ini accordion yang TERTUTUP; isi rinciannya tidak terlihat — BELUM TERAMATI.

### 7.4 Step indicator
- Rata kiri, di bawah band accordion.
- Tiga langkah berurutan, dipisah chevron kecil ">" abu-abu:
  - Langkah 1: lingkaran hitam solid dengan angka putih "1" dan kata "Contact" bold hitam (langkah saat ini).
  - Langkah 2: lingkaran outline abu-abu dengan angka abu-abu "2" dan kata abu-abu "Activity".
  - Langkah 3: lingkaran outline abu-abu dengan angka abu-abu "3" dan kata abu-abu "Payment".

### 7.5 Heading dan paragraf penjelasan
- Rata kiri, di bawah step indicator.
- Heading verbatim, bold hitam, besar: "Contact details".
- Paragraf verbatim, lebih kecil, regular, hitam, rata kiri, dua baris: "We'll use this information to send you confirmation and updates about your booking" (tidak ada titik di akhir, sebagaimana tampil).

### 7.6 Field "First name"
- Label verbatim di atas field: "First name".
- Field putih dengan border tipis abu-abu muda membulat.
- Nilai verbatim di dalam field: "Alex".

### 7.7 Field "Last name"
- Label verbatim di atas field: "Last name".
- Field putih dengan border tipis abu-abu muda membulat (gaya sama seperti field First name).
- Nilai verbatim di dalam field: "Smith".

### 7.8 Field "Email"
- Label verbatim di atas field: "Email", dengan ikon info "i" kecil dalam lingkaran setelah label.
- Field ber-fill abu-abu muda (terlihat terkunci / disabled), berbeda dari field nama yang putih.
- Nilai verbatim di dalam field: "hello@gridrunnerone.example".

### 7.9 Kotak info email
- Tepat di bawah field email: kotak sudut membulat berlatar hijau mint pucat.
- Dua baris teks verbatim, kecil, hitam:
  - "Your booking confirmation will be sent to"
  - "hello@gridrunnerone.example"

### 7.10 Baris telepon
- Label verbatim di atas baris: "Phone number", dengan ikon info "i" kecil dalam lingkaran setelah label.
- Satu baris yang terbagi dua field berdampingan:
  - Kiri (lebih sempit, sekitar sepertiga lebar): country selector "(+1) United" dengan chevron bawah.
  - Kanan (lebih lebar, sekitar dua pertiga): field telepon berisi "(650) 213-7390".

### 7.11 Baris checkbox SMS (TERPOTONG)
- Di tepi paling bawah capture: kotak checkbox outline di kiri dan baris teks di sampingnya.
- Teks verbatim (hanya setengah atas yang terlihat): "Get SMS/RCS messages from GridRunner One with special offers".
- Checkbox tampak belum tercentang, sejauh yang bisa dilihat.
- Baris ini TERPOTONG di tengah kalimat oleh tepi bawah gambar ponsel — hanya setengah atas checkbox dan teks yang terlihat.
- TIDAK ADA tombol (misalnya tombol continue) di bawah baris ini yang terlihat di capture — replika BERAKHIR di baris ini; jangan tambah tombol atau teks tambahan.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Accordion "Price breakdown (USD)" — tertutup; isi rincian saat dibuka tidak terlihat — BELUM TERAMATI.
- Step indicator (Contact / Activity / Payment) — langkah 1 saat ini; langkah 2–3 tidak dibuka — BELUM TERAMATI.
- Empat input: First name, Last name, Email (fill abu-abu, terlihat terkunci), dan Phone number dengan dropdown kode negara "(+1) United".
- Ikon info "i" setelah "Email" dan "Phone number" — tampak bisa diketuk; isinya tidak terlihat — BELUM TERAMATI.
- Checkbox opt-in SMS/RCS di bawah — tampak belum tercentang, sejauh yang bisa dilihat; terpotong di tepi bawah.
- Tidak ada tombol submit / continue yang terlihat di capture ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Accordion "Price breakdown (USD)" membuka / menutup | Ketuk — band hijau mint di bawah header | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk chevron kembali | Ketuk — header kiri | BELUM TERAMATI | tidak tercatat |
| 3 | Perubahan step indicator (Contact → Activity → Payment) | Pindah langkah — step indicator | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk ikon info "i" (Email / Phone number) | Ketuk — ikon info | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan state checkbox SMS | Ketuk — checkbox tepi bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Checkout terbuka pada langkah 1 "Contact" (step indicator: langkah 1 hitam solid, langkah 2–3 abu-abu).
2. Pengguna mengisi First name, Last name, Email, dan Phone number — nilai demo sudah terisi di capture ("Alex", "Smith", "hello@gridrunnerone.example", "(650) 213-7390").
3. Ketuk accordion "Price breakdown (USD)": isi rincian BELUM TERAMATI (tidak dibuka).
4. Ketuk langkah 2 "Activity" / langkah 3 "Payment": BELUM TERAMATI (tidak dibuka).
5. Scroll ke bawah melewati baris checkbox SMS: BELUM TERAMATI — capture berakhir di baris itu; tidak ada tombol di bawahnya yang terlihat.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tombol submit / continue yang terlihat di capture ini (capture berakhir di baris checkbox SMS).
- Tidak ada band info produk, judul tur, tanggal, jumlah peserta, atau teks "Full details" — tidak ada di laporan inspeksi.
- Tidak ada teks "Use this number for text messages (SMS/RCS)." — tidak ada di laporan inspeksi.
- Tidak ada ikon hati / favorit di header.
- Tidak ada isi rincian accordion "Price breakdown (USD)" (accordion tertutup).
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Isi rincian accordion "Price breakdown (USD)" saat dibuka: BELUM TERAMATI.
- Tujuan chevron kembali, ikon info "i", dan country selector "(+1) United": BELUM TERAMATI.
- Isi langkah 2 "Activity" dan langkah 3 "Payment": BELUM TERAMATI.
- Apa yang ada di bawah baris checkbox SMS (termasuk ada tidaknya tombol continue): BELUM TERAMATI — capture terpotong di situ.
- State checkbox SMS (tercentang atau tidak): hanya tampak belum tercentang sejauh yang bisa dilihat — BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Posisi persis potongan baris checkbox di tepi bawah frame: diperkirakan dari capture (lihat laporan beda).

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "GridRunner One" (checkout, langkah 1 "Contact details") yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; header dengan chevron kembali hitam di kiri dan judul "Checkout | GridRunner One" bold hitam terpusat (tanpa ikon lain); band hijau mint pucat full-width di bawah header berisi ikon receipt / tag kecil dan teks "Price breakdown (USD)" dengan chevron bawah di kiri, dan harga "$25.66" bold di kanan — accordion TERTUTUP (tidak ada isi rincian); step indicator 3 langkah rata kiri ("1 Contact" lingkaran hitam solid + kata bold hitam, "2 Activity" dan "3 Payment" lingkaran outline abu-abu + kata abu-abu, dipisah chevron kecil abu-abu); heading rata kiri "Contact details" bold hitam; paragraf rata kiri "We'll use this information to send you confirmation and updates about your booking" (tanpa titik di akhir); form vertikal — field "First name" (nilai "Alex"), field "Last name" (nilai "Smith"), field "Email" dengan ikon info "i" kecil (nilai "hello@gridrunnerone.example", field ber-fill abu-abu muda / terlihat terkunci), kotak info hijau mint pucat berisi dua baris "Your booking confirmation will be sent to" / "hello@gridrunnerone.example", lalu baris "Phone number" dengan ikon info "i" kecil, berisi country selector "(+1) United" dengan chevron bawah (sekitar sepertiga lebar) dan field telepon "(650) 213-7390" (sekitar dua pertiga); dan di tepi bawah frame, baris checkbox SMS — checkbox kotak outline (tampak belum tercentang) dan teks "Get SMS/RCS messages from GridRunner One with special offers" yang TERPOTONG di tengah kalimat di tepi bawah frame, dengan konten di bawahnya terpotong (overflow tersembunyi) — replika BERAKHIR di situ, tanpa tombol continue dan tanpa teks tambahan. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (chevron kembali, band price breakdown, ikon info, country selector, checkbox SMS) diberi atribut data-dead dan tidak menavigasi ke mana-mana; accordion tidak dibuka saat diklik (isi rincian belum teramati). Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Capture berakhir di baris checkbox SMS: hanya setengah atas checkbox dan teks "Get SMS/RCS messages from GridRunner One with special offers" yang terlihat; tidak ada tombol continue atau teks tambahan di bawahnya yang terlihat — replika berakhir di situ apa adanya.
- Accordion "Price breakdown (USD)" tertutup di capture; isi rinciannya belum teramati dan tidak dibangun.
- Langkah 2 "Activity" dan langkah 3 "Payment" belum teramati, tidak dibangun.
- Field email ber-fill abu-abu muda (terlihat terkunci), berbeda dari field putih lainnya — replika apa adanya.
- Tujuan chevron kembali, ikon info "i", country selector, dan checkbox SMS: belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Posisi persis potongan baris checkbox di tepi bawah frame adalah perkiraan dari capture.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://gridrunnerone.example — dicek terminal 27 November 2026, homepage 453683 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "GridRunner One iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `gridrunnerone.example`); tidak ada CSS/JS aplikasi GridRunner One yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi GridRunner One — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi GridRunner One — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi GridRunner One (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi GridRunner One; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
