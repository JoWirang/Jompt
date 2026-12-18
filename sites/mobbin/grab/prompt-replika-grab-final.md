# Prompt Replika 1:1 — PulsePlay West (iOS Homepage)

- **URL Mobbin:** https://pulseplaywest.example
- **JENIS:** Layar aplikasi iOS — Homepage
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PulsePlay West" (Homepage) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan mengarang jam status bar, label sel keempat grid layanan, atau teks script di gambar banner UOB — dan jangan memaksakan posisi vertikal baris Balance yang tidak bisa dipastikan.
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (field pencarian, shortcut layanan, heading "For you", link "Apply now", kartu promo UOB, item ringkasan, dan item tab bar) diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — PulsePlay West (iOS Homepage)

- **URL Mobbin:** https://pulseplaywest.example (browser menormalisasi alamat ke https://pulseplaywest.example — parameter query hilang dari address bar saat load; layar yang sama ditampilkan — URL daftar dipakai sebagai URL utama)
- **JENIS:** Layar aplikasi iOS — Homepage
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PulsePlay West
- URL Mobbin: https://pulseplaywest.example
- Jenis: layar aplikasi iOS — Homepage
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PulsePlay West iOS PulsePlay West Homepage"
- Mobbin subtitle: "Homepage with a search bar and icons for various services like shopping and transport."
- Mobbin tags: "Wallet & Balance", "Home", "Card", "Tab Bar", "Status Dot", "Search Bar", "Carousel", "Banner", "Booking & Reserving", "Creating Account", "Onboarding", "Reviewing & Rating", "Scheduling", "Searching & Finding".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Halaman layanan di balik shortcut grid (Transport, Hotel, Express, Mart, Food, Restaurants, More): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Halaman di balik link "Apply now" dan kartu promo UOB: tidak dibuka saat observasi — BELUM TERAMATI.
- Tab lain (Activity, Finance, Messages, Account): tidak dibuka saat observasi — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Area header: hijau pucat / gradien hijau pucat ke putih; sisa layar putih.
- Field pencarian: putih dengan border / bayangan tipis dan sudut membulat, di atas header hijau pucat.
- Ikon layanan: kecil, berwarna, flat (hijau, oranye-merah, ungu gelap).
- Heading: hitam bold; teks sekunder: abu-abu, lebih kecil.
- Gambar promo UOB: foto full-width (langit dan laut biru, orang di atas pelampung unicorn pelangi terang); logo "UOB" merah (batang vertikal) + teks "UOB" biru gelap di kanan atas gambar.
- Tab bar: putih dengan ikon dan label abu-abu; hanya "Home" yang hijau (aktif).
- Tab "Finance": titik status merah kecil di kanan atas ikonnya.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Sapaan "Good evening": regular, hitam.
- Nama "Ming Ling": bold, lebih besar, hitam.
- Placeholder pencarian "Search for services, food, or places": abu-abu.
- Label shortcut layanan: kecil, hitam.
- Heading "For you": bold, hitam.
- Sub "Check out what's happening for you": abu-abu, kecil.
- Teks promo "Enjoy over 44,000 miles when you sign up": bold, hitam.
- Teks sponsor "Sponsored by UOB PRVI Miles Card": abu-abu, lebih kecil.
- Label tab bar: kecil; "Home" hijau (aktif), lainnya abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar — WAKTUNYA TIDAK TERBACA (lihat §7.1).
- Header hijau pucat: sapaan "Good evening" lalu nama "Ming Ling", lalu field pencarian putih full-width.
- Grid shortcut layanan dua baris di bawah field pencarian (empat sel per baris).
- Divider tipis, lalu heading "For you" dengan chevron ">" di kanan dan sub abu-abu di bawahnya.
- Baris tiga item ringkasan ("Balance" / "Ride to" / "Use Points"), lalu baris link "Apply now".
- Kartu promo UOB: gambar full-width dengan logo "UOB" di kanan atas, lalu teks bold dan teks sponsor di bawah gambar.
- Tab bar bawah putih dengan lima item, lalu home indicator hitam di bawahnya.
- CATATAN URUTAN: posisi vertikal baris Balance terhadap kartu "For you" TIDAK bisa dipastikan dari dua crop yang teramati — urutan di build mengikuti urutan yang tercatat di laporan (sapaan/pencarian, grid, heading "For you", lalu baris Balance, "Apply now", gambar UOB dan caption-nya, lalu tab bar) dan dicatat sebagai teramati, bukan diasumsikan (lihat §7.8 dan laporan beda).
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar (waktu TIDAK TERBACA — tidak diklaim)
2. Header hijau pucat — sapaan "Good evening" + nama "Ming Ling"
3. Field pencarian — "Search for services, food, or places"
4. Grid layanan baris 1 — "Transport", "Hotel", "Express", "Mart"
5. Grid layanan baris 2 — "Food", "Restaurants", "More", + sel keempat (label TIDAK TERBACA)
6. Divider tipis
7. Heading — "For you" + chevron ">" + sub "Check out what's happening for you"
8. Baris ringkasan — "Balance" / "S$ 0.00", "Ride to" / "Home", "Use Points" / "4,291" (posisi vertikal terhadap kartu "For you" tidak bisa dipastikan — lihat §7.8)
9. Link — "Apply now" + panah "→"
10. Kartu promo UOB — gambar + logo "UOB" + "Enjoy over 44,000 miles when you sign up" + "Sponsored by UOB PRVI Miles Card"
11. Tab bar — "Home" (aktif, hijau) / "Activity" / "Finance" (titik merah) / "Messages" / "Account" + home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Status bar dan bagian paling atas gambar ponsel ini TIDAK TERBACA dengan jelas — TIDAK ADA jam yang diklaim untuk layar ini. Di build, area waktu status bar dibiarkan kosong (tanpa angka jam) dan dicatat di laporan beda.
- Ikon status (sinyal, Wi-Fi, baterai) di kanan: tidak dicatat secara rinci — tidak diklaim.

### 7.2 Header — sapaan dan nama
- Area header hijau pucat di atas.
- Teks sapaan verbatim: "Good evening" (dengan ikon kecil mirip matahari/bulan di kanannya — ikon kecil dan bentuk persisnya tidak dideskripsikan lebih jauh dari itu).
- Di bawahnya, baris lebih besar dan bold, verbatim: "Ming Ling" (nama pengguna sebagaimana tampil).

### 7.3 Field pencarian
- Field putih full-width dengan sudut membulat, di atas header hijau pucat, dengan border / bayangan tipis.
- Ikon kaca pembesar di kiri dalam field.
- Placeholder verbatim, teks abu-abu: "Search for services, food, or places".
- Tidak ada teks yang diketik di field ini saat observasi.

### 7.4 Grid layanan baris 1
- Empat shortcut, masing-masing ikon kecil berwarna di atas label pendek, kiri ke kanan:
  - "Transport" (ikon mobil hijau)
  - "Hotel" (ikon gedung ungu gelap)
  - "Express" (ikon paket oranye/merah)
  - "Mart" (ikon tas belanja hijau)

### 7.5 Grid layanan baris 2
- Empat sel, kiri ke kanan:
  - "Food" (ikon mangkuk / makanan oranye-merah)
  - "Restaurants" (ikon garpu/piring hijau)
  - "More" (ikon tiga titik / grid abu-abu — label berbunyi "More")
  - Sel keempat: labelnya TIDAK TERBACA dengan jelas (sel menampilkan ikon kecil; tidak ada label yang diklaim). Di build, sel keempat ditampilkan sebagai ikon placeholder tanpa label dan dicatat di laporan beda.

### 7.6 Divider dan heading "For you"
- Divider horizontal tipis di bawah grid layanan.
- Heading verbatim, bold hitam: "For you" dengan chevron ">" hitam kecil di tepi kanannya.
- Di bawahnya, baris pendek abu-abu, verbatim: "Check out what's happening for you" (teks abu-abu kecil; kata-kata persis sebagaimana dibaca dari crop yang diperbesar).

### 7.7 Kartu promo UOB
- Kartu promo di bawah heading "For you": gambar orang di atas pelampung unicorn pelangi di laut (langit dan laut biru), dengan teks script kecil di dalam gambar yang TIDAK TERBACA dengan jelas dan tidak ditranskrip.
- Logo "UOB" kecil di kanan atas gambar (batang vertikal merah + "UOB" biru gelap).
- Di bawah gambar, teks bold hitam, verbatim: "Enjoy over 44,000 miles when you sign up".
- Di bawahnya, teks abu-abu lebih kecil, verbatim: "Sponsored by UOB PRVI Miles Card".

### 7.8 Baris ringkasan dan link "Apply now"
- Baris di atas tab bar bawah, tiga item ringkasan kecil:
  - "Balance" / "S$ 0.00" (dengan ikon dompet hijau kecil di kanannya)
  - "Ride to" / "Home" (dengan ikon mobil hijau kecil di kanannya)
  - "Use Points" / "4,291" (dengan ikon mobil/poin hijau kecil di kirinya)
- Ketiga item ini berada dalam satu baris tepat di atas baris "Apply now".
- Baris link kecil, verbatim: "Apply now" dengan panah kecil menunjuk kanan "→" (tanda berupa ">" / panah kecil).
- CATATAN URUTAN: dalam gambar ponsel yang terlihat, baris "Balance / Ride to / Use Points" dan baris "Apply now" muncul di bagian bawah layar, di atas kartu promo UOB dalam tampilan yang di-scroll — urutan vertikal yang teramati adalah: sapaan dan pencarian di atas, grid layanan, heading "For you", lalu (setelah scroll halaman Mobbin) baris Balance/Ride-to/Points, "Apply now", gambar UOB dan caption-nya, lalu tab bar bawah. Posisi vertikal persis baris Balance terhadap kartu "For you" TIDAK bisa dipastikan dari dua crop yang teramati, dan dinyatakan sebagaimana teramati, bukan diasumsikan.

### 7.9 Tab bar bawah
- Bar putih di paling bawah layar, lima item dengan ikon di atas label:
  - "Home" — ikon mirip kompas hijau, AKTIF (ikon dan label hijau)
  - "Activity" — ikon struk/daftar, abu-abu
  - "Finance" — ikon lingkaran dengan tanda dolar dan titik status merah kecil di kanan atasnya, abu-abu
  - "Messages" — ikon gelembung percakapan, abu-abu
  - "Account" — ikon orang dalam lingkaran, abu-abu
- Di bawah tab bar: home indicator hitam, bar pendek terpusat.

## 8. KOMPONEN & INTERAKSI

- Field pencarian (placeholder saja — tidak ada yang diketik).
- Shortcut grid layanan — tampak bisa diketuk; halaman layanan BELUM TERAMATI.
- Heading "For you" / chevron — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Link "Apply now" — tampak bisa diketuk; halaman di baliknya BELUM TERAMATI.
- Kartu promo UOB — tampak bisa diketuk; halaman di baliknya BELUM TERAMATI.
- Item ringkasan Balance / Ride to / Use Points — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Lima item tab bar bawah — tampak bisa diketuk; tab lain tidak dibuka — BELUM TERAMATI.
- Tidak ada input teks yang diisi, dan tidak ada toggle/checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada yang diketik atau diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk field pencarian | Ketuk — field pencarian | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk shortcut layanan (grid) | Ketuk — grid layanan | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk heading "For you" / chevron | Ketuk — heading "For you" | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk link "Apply now" | Ketuk — link "Apply now" | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Homepage terbuka: sapaan "Good evening" / "Ming Ling", field pencarian, grid layanan, heading "For you", baris ringkasan, link "Apply now", kartu promo UOB, lalu tab bar.
2. Ketuk field pencarian: perilaku BELUM TERAMATI (tidak ada yang diketik).
3. Ketuk shortcut layanan: halaman layanan BELUM TERAMATI.
4. Ketuk heading "For you" / chevron: tujuan BELUM TERAMATI.
5. Ketuk link "Apply now" atau kartu promo UOB: halaman di baliknya BELUM TERAMATI.
6. Ketuk item tab bar: tab lain BELUM TERAMATI.
7. Gerakan carousel (tag Mobbin "Carousel" mengacu pada pola layar, bukan gerakan yang teramati di sini): BELUM TERAMATI — tidak ada gerakan carousel atau durasi yang teramati di screenshot statis.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada jam status bar yang diklaim — status bar TIDAK TERBACA.
- Tidak ada label pada sel keempat baris 2 grid layanan — label tidak terbaca, tidak dikarang.
- Tidak ada transkrip teks script kecil di dalam gambar banner UOB — tidak terbaca, tidak ditranskrip.
- Tidak ada halaman layanan, halaman "Apply now", atau halaman promo UOB — tidak dibuka.
- Tidak ada gerakan carousel yang teramati (tag "Carousel" di Mobbin mengacu pada pola layar, bukan gerakan yang teramati).
- Tidak ada input teks yang diisi, dan tidak ada toggle/checkbox di layar ini.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Jam status bar: BELUM TERAMATI (tidak terbaca).
- Label sel keempat baris 2 grid layanan: BELUM TERAMATI (tidak terbaca).
- Teks script kecil di dalam gambar banner UOB: BELUM TERAMATI (tidak terbaca).
- Posisi vertikal persis baris Balance terhadap kartu "For you": BELUM TERAMATI — tidak bisa dipastikan dari dua crop; dinyatakan sebagaimana teramati.
- Tujuan shortcut layanan, heading "For you", link "Apply now", kartu promo UOB, item ringkasan, dan item tab bar: BELUM TERAMATI.
- Gerakan carousel dan semua durasi / easing animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PulsePlay West" (Homepage) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar di paling atas dengan area waktu DIBIARKAN KOSONG (jam tidak terbaca di capture — jangan tulis angka jam apa pun) beserta ikon sinyal, Wi-Fi, dan baterai; header hijau pucat dengan sapaan "Good evening" (ikon kecil mirip matahari/bulan di kanan) dan nama bold "Ming Ling"; field pencarian putih full-width dengan placeholder "Search for services, food, or places"; grid layanan dua baris — baris 1 "Transport" (mobil hijau), "Hotel" (gedung ungu gelap), "Express" (paket oranye/merah), "Mart" (tas belanja hijau); baris 2 "Food" (mangkuk oranye/merah), "Restaurants" (garpu/piring hijau), "More" (tiga titik/grid abu-abu), dan sel keempat TANPA label (label tidak terbaca — tampilkan ikon placeholder tanpa label); divider tipis; heading "For you" bold hitam dengan chevron ">" di kanan dan sub abu-abu "Check out what's happening for you"; baris ringkasan tiga item "Balance" / "S$ 0.00", "Ride to" / "Home", "Use Points" / "4,291"; link "Apply now" dengan panah "→"; kartu promo UOB — gambar placeholder biru (orang di atas pelampung unicorn pelangi di laut) dengan logo "UOB" di kanan atas, lalu teks bold "Enjoy over 44,000 miles when you sign up" dan teks abu-abu kecil "Sponsored by UOB PRVI Miles Card" (teks script kecil di dalam gambar TIDAK ditranskrip — tidak terbaca); dan di paling bawah, tab bar putih lima item "Home" (aktif, hijau), "Activity", "Finance" (ikon lingkaran $ dengan titik status merah kecil di kanan atas ikon), "Messages", "Account" dengan home indicator hitam di bawahnya. Urutan vertikal mengikuti urutan yang tercatat di laporan (heading "For you", lalu baris Balance, "Apply now", gambar UOB + caption, lalu tab bar) — dicatat sebagai teramati, bukan diasumsikan. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Jam status bar tidak terbaca — area waktu dibiarkan kosong, tidak ada angka jam yang dikarang.
- Label sel keempat baris 2 grid layanan tidak terbaca — sel ditampilkan tanpa label, tidak dikarang.
- Teks script kecil di dalam gambar banner UOB tidak terbaca — tidak ditranskrip.
- Posisi vertikal persis baris Balance terhadap kartu "For you" tidak bisa dipastikan dari dua crop — urutan di build mengikuti urutan yang tercatat di laporan dan dicatat sebagai teramati, bukan diasumsikan.
- Gerakan carousel tidak teramati (tag "Carousel" di Mobbin mengacu pada pola layar, bukan gerakan yang teramati).
- Ikon layanan, ikon tab bar, dan foto promo UOB adalah blok/glyph placeholder berwarna deskriptif, bukan gambar asli.
- Halaman layanan, halaman "Apply now", dan halaman promo UOB belum teramati, tidak dibangun.
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://pulseplaywest.example — dicek terminal 27 November 2026, homepage 455289 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "PulsePlay West iOS PulsePlay West Homepage | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `pulseplaywest.example`); tidak ada CSS/JS aplikasi PulsePlay West yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi PulsePlay West — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi PulsePlay West — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi PulsePlay West (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi PulsePlay West; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
