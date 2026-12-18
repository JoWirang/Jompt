# Prompt Replika 1:1 — GridRunner Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://gridrunnersystems.example
- **JENIS:** Layar aplikasi iOS — onboarding / welcome & get-started (satu layar, halaman 1 dari carousel), untuk GridRunner Systems Card
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "GridRunner Systems" (welcome & get-started, halaman 1 dari carousel) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk typo dan data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau terang, abu-abu, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Ilustrasi diganti blok placeholder berwarna deskriptif; jangan karang gambar.
8. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
9. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan mengubah teks "$reesehills" di kartu hitam (karakter pertama mirip tanda dolar tetapi bisa juga "S"; replika seperti tampil) dan jangan menambah label pada tab bar.
10. Bahasa: semua teks UI tetap bahasa Inggris.
11. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
12. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana.
13. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
14. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — GridRunner Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://gridrunnersystems.example
- **JENIS:** Layar aplikasi iOS — onboarding / welcome & get-started (satu layar, halaman 1 dari carousel), untuk GridRunner Systems Card
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: GridRunner Systems
- URL Mobbin: https://gridrunnersystems.example
- Jenis: layar aplikasi iOS — welcome / get-started onboarding screen (page 1 of a carousel), untuk GridRunner Systems Card
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "GridRunner Systems iOS Welcome & Get Started Screen"
- Mobbin tags / alt text: Welcome & Get Started, Button, Tab Bar, Illustration. Alt text: "Button, Tab Bar, Illustration & Page Control UI".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari carousel onboarding (halaman 2–4): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: abu-abu sangat muda / off-white.
- Teks heading dan body: hitam; subtext abu-abu sedang.
- Tombol utama: hijau terang dengan teks putih.
- Kartu atas pada ilustrasi: hitam, dengan chip kecil dan tanda tangan coretan putih.
- Kartu bawah pada ilustrasi: lime-kuning / hijau terang, dengan gambar garis hitam kecil.
- Garis doodle latar ilustrasi: hitam tipis.
- Ikon tab bar: abu-abu (semua).
- Page control: titik pertama hitam solid, tiga titik lainnya abu-abu muda.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih dan membulat.
- "GridRunner Systems Card" dan "Meet The GridRunner Systems Card": bold dan lebih besar.
- Subtext: lebih kecil, regular, abu-abu.
- Teks kecil di kartu hitam ("$reesehills"): kecil.
- Tab bar: hanya ikon, tidak ada label teks.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header satu baris: judul kiri, ikon profil kanan.
- Ilustrasi besar menempati sekitar sepertiga tengah layar.
- Heading dan subtext terpusat di bawah ilustrasi.
- Page control (4 titik) terpusat di bawah subtext.
- Satu tombol pill lebar penuh dekat bawah layar.
- Tab bar di paling bawah layar, dengan home indicator di bawahnya.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("2:22" + ikon status)
2. Header — "GridRunner Systems Card" + ikon profil
3. Ilustrasi — dua kartu debit tumpang tindih + doodle
4. Heading — "Meet The GridRunner Systems Card"
5. Subtext — "The customizable, no hidden fee, instant discounts debit card"
6. Page control — 4 titik (titik pertama hitam solid)
7. Tombol CTA — "Get Free GridRunner Systems Card"
8. Tab bar — 5 ikon tanpa label
9. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "2:22".
- Kanan: titik sinyal samar, ikon Wi-Fi, ikon baterai.
- Waktu "2:22" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Satu baris di bawah status bar.
- Kiri: "GridRunner Systems Card" dalam teks hitam besar dan bold.
- Kanan (satu baris yang sama): ikon profil / akun berbentuk lingkaran dengan gambar orang di dalamnya, outline gelap.
- Ikon profil tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.

### 7.3 Ilustrasi
- Menempati bagian tengah-atas layar, kira-kira sepertiga tengah.
- Latar: garis doodle hitam tipis yang digambar tangan (mata, garis bergelombang, spiral, bentuk abstrak).
- Dua kartu debit tumpang tindih, sedikit miring:
  - Kartu atas: hitam, dengan chip kecil di kirinya dan tanda tangan coretan putih yang ditulis tangan di seluruh kartu; teks kecil di kanan atas kartu berbunyi "$reesehills" — karakter pertama terlihat seperti tanda dolar tetapi bisa juga dibaca sebagai "S", replika seperti tampil dan periksa glyph-nya dengan saksama.
  - Kartu bawah: lime-kuning / hijau terang, dihias gambar garis hitam kecil: api, dua mata, berlian, petir, koin dengan tanda dolar, dan bentuk kecil seperti mahkota.
- Ilustrasi adalah gambar; di build diganti blok placeholder berwarna deskriptif (lihat laporan beda).

### 7.4 Heading dan subtext
- Terpusat, di bawah ilustrasi.
- Heading verbatim, bold hitam: "Meet The GridRunner Systems Card".
- Subtext verbatim, lebih kecil, regular, abu-abu, dua baris, terpusat: "The customizable, no hidden fee, instant discounts debit card" (tidak ada titik di akhir, sebagaimana tampil).

### 7.5 Page control
- Terpusat, di bawah subtext.
- Empat titik kecil: titik pertama hitam solid, tiga titik lainnya abu-abu muda.
- Menunjukkan halaman 1 dari 4 (carousel onboarding yang bisa di-swipe); swipe tidak dilakukan saat observasi.

### 7.6 Tombol CTA
- Satu tombol pill lebar penuh, dekat bawah layar.
- Teks verbatim, putih di atas hijau terang: "Get Free GridRunner Systems Card".
- Tujuan tombol tidak terlihat — BELUM TERAMATI.

### 7.7 Tab bar dan home indicator
- Paling bawah layar: tab bar dengan lima ikon abu-abu yang berjarak merata di seluruh lebar layar, tanpa label.
- Ikon dari kiri ke kanan: ikon bank / rumah (bangunan kecil dengan kolom); ikon kartu (persegi panjang dengan kotak kecil); tanda dolar "$"; ikon "B" bergaya Bitcoin; ikon jam / riwayat.
- Tidak ada state terpilih yang jelas bisa dibedakan di capture (semuanya tampak abu-abu).
- Di bawah tab bar: bar home indicator hitam pendek yang terpusat.
- Frame ponsel lebih tinggi dari viewport pertama, sehingga tab bar dan home indicator baru terlihat penuh setelah halaman Mobbin di-scroll sedikit ke bawah.

## 8. KOMPONEN & INTERAKSI

- Ikon profil, kanan atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Page control (4 titik) — menunjukkan carousel onboarding yang bisa di-swipe (4 halaman); swipe tidak dilakukan — BELUM TERAMATI.
- Tombol "Get Free GridRunner Systems Card" — call to action utama, pill hijau terang, teks putih; tujuan tidak terlihat — BELUM TERAMATI.
- Lima ikon tab bar — tampak bisa diketuk; tanpa label dan tanpa state terpilih yang jelas — BELUM TERAMATI.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Carousel onboarding bergeser (page control 4 titik) | Swipe — page control | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Get Free GridRunner Systems Card" | Ketuk — tombol CTA | BELUM TERAMATI | tidak tercatat |
| 3 | Perubahan state terpilih ikon tab bar | Ketuk — tab bar | BELUM TERAMATI | tidak tercatat |
| 4 | Transisi ketuk ikon profil | Ketuk — ikon profil | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Layar onboarding halaman 1 dari 4 terbuka ("Meet The GridRunner Systems Card", titik pertama page control hitam solid).
2. Swipe ke halaman 2–4: BELUM TERAMATI (swipe tidak dilakukan; isi halaman 2–4 tidak diketahui).
3. Ketuk "Get Free GridRunner Systems Card": tujuan BELUM TERAMATI (tidak diklik).
4. Ketuk ikon tab bar / ikon profil: tujuan BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada teks lain di layar aplikasi selain yang tercantum di §7 (tab bar hanya ikon, tanpa label).
- Tidak ada state terpilih tab bar yang jelas.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada halaman 2–4 carousel di build (isinya belum teramati).

## 12. YANG BELUM PASTI

- Glyph pertama teks "$reesehills" di kartu hitam: tanda dolar atau huruf "S" — BELUM TERAMATI (replika seperti tampil).
- State terpilih ikon tab bar: BELUM TERAMATI (semua tampak abu-abu).
- Tujuan ikon profil, ikon tab bar, dan tombol "Get Free GridRunner Systems Card": BELUM TERAMATI.
- Perilaku swipe carousel dan isi halaman 2–4: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "GridRunner Systems" (welcome & get-started, halaman 1 dari carousel) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "2:22" dengan ikon sinyal, Wi-Fi, dan baterai; header "GridRunner Systems Card" bold hitam di kiri dan ikon profil lingkaran di kanan; ilustrasi tengah berupa dua kartu debit tumpang tindih miring — kartu atas hitam dengan chip kecil dan tanda tangan coretan putih plus teks kecil "$reesehills", kartu bawah lime-kuning / hijau terang dengan gambar garis hitam kecil (api, dua mata, berlian, petir, koin bertanda dolar, bentuk seperti mahkota) — di atas latar garis doodle hitam tipis; heading terpusat "Meet The GridRunner Systems Card" bold hitam; subtext terpusat abu-abu dua baris "The customizable, no hidden fee, instant discounts debit card"; page control 4 titik (titik pertama hitam solid, tiga lainnya abu-abu muda); tombol pill lebar penuh hijau terang bertuliskan "Get Free GridRunner Systems Card" putih; tab bar bawah dengan 5 ikon abu-abu tanpa label (ikon bank / rumah, kartu, tanda dolar, "B" bergaya Bitcoin, jam / riwayat) tanpa state terpilih yang jelas; dan home indicator hitam pendek terpusat di bawah tab bar. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (ikon profil, tombol "Get Free GridRunner Systems Card", 5 ikon tab bar, titik page control) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman 2–4 carousel TIDAK dibangun (isinya belum teramati). Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Ilustrasi dua kartu debit adalah gambar; di build diganti blok placeholder berwarna deskriptif, bukan gambar asli.
- Teks "$reesehills" di kartu hitam: karakter pertama mirip tanda dolar tetapi bisa juga "S" — replika seperti tampil; glyph tidak bisa dipastikan dari laporan.
- Tab bar: 5 ikon abu-abu tanpa label dan tanpa state terpilih yang jelas — replika apa adanya.
- Halaman 2–4 carousel onboarding: belum teramati, tidak dibangun.
- Tujuan ikon profil, tombol "Get Free GridRunner Systems Card", dan ikon tab bar: belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://gridrunnersystems.example — dicek terminal 27 November 2026, homepage 474980 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "GridRunner Systems iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `gridrunnersystems.example`); tidak ada CSS/JS aplikasi GridRunner Systems yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi GridRunner Systems — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi GridRunner Systems — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi GridRunner Systems (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi GridRunner Systems; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
