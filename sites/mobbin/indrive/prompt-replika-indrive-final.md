# Prompt Replika 1:1 — ChronoBox Plus (iOS Welcome & Get Started)

- **URL Mobbin:** https://chronoboxplus.example
- **JENIS:** Layar aplikasi iOS — welcome & get started / onboarding (satu layar, halaman 1 dari carousel)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "ChronoBox Plus" (iOS Welcome & Get Started) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah halaman carousel ke-2 (tidak dibuka saat observasi) dan jangan mengubah link footer menjadi tombol.
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (tombol "Continue with phone", tombol "Continue with Passkey", link "Terms of Use" / "Privacy Policy") diberi atribut data-dead dan tidak menavigasi ke mana-mana; tidak ada sign-in yang dilakukan.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — ChronoBox Plus (iOS Welcome & Get Started)

- **URL Mobbin:** https://chronoboxplus.example
- **JENIS:** Layar aplikasi iOS — welcome & get started / onboarding (satu layar, halaman 1 dari carousel)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: ChronoBox Plus
- URL Mobbin: https://chronoboxplus.example
- Jenis: layar aplikasi iOS — welcome & get started / onboarding (carousel, halaman 1)
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "ChronoBox Plus iOS Welcome & Get Started Screen"
- Mobbin tags: Welcome & Get Started, Carousel, Creating Account, Onboarding.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Halaman carousel onboarding lain (halaman 2 dan seterusnya): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Layar setelah "Continue with phone" atau "Continue with Passkey" diketuk: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih polos.
- Wordmark "ChronoBox Plus": hitam.
- Ilustrasi: line art hitam-putih dengan isian datar, di depan bentuk abstrak hijau lime terang besar.
- Judul: hitam, bold.
- Subtitle: abu-abu.
- Titik carousel: pertama hitam solid (aktif), kedua abu-abu muda.
- Tombol "Continue with phone": hijau lime terang, teks hitam.
- Tombol "Continue with Passkey": abu-abu sangat muda, teks hitam, dengan ikon orang-dan-kunci hitam kecil.
- Footer: abu-abu kecil; link "Terms of Use" dan "Privacy Policy" bergaris bawah.
- Home indicator: hitam tipis.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Wordmark "ChronoBox Plus": hitam, kiri atas.
- Judul "Your app for fair deals": bold hitam, besar, terpusat.
- Subtitle "Choose rides that are right for you": abu-abu, lebih kecil, terpusat.
- Teks tombol: terpusat; "Continue with phone" teks hitam di atas hijau lime; "Continue with Passkey" teks hitam di atas abu-abu sangat muda.
- Footer: kecil, abu-abu, terpusat, dua baris.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Wordmark "ChronoBox Plus" hitam di kiri atas, di bawah status bar.
- Ilustrasi menempati bagian tengah atas layar.
- Judul dan subtitle terpusat di bawah ilustrasi.
- Dua titik carousel kecil terpusat di bawah subtitle.
- Dua tombol full-width sangat membulat dengan margin kiri/kanan, bertumpuk.
- Footer kecil terpusat di dekat bawah, dengan margin lebar.
- Home indicator hitam tipis di paling bawah tengah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Wordmark — "ChronoBox Plus"
3. Ilustrasi — dua orang berjabat tangan (line art hitam-putih) di depan bentuk abstrak hijau lime terang
4. Judul — "Your app for fair deals"
5. Subtitle — "Choose rides that are right for you"
6. Titik carousel — titik 1 hitam solid (aktif), titik 2 abu-abu muda
7. Tombol — "Continue with phone"
8. Tombol — "Continue with Passkey"
9. Footer — "Joining our app means you agree with our Terms of Use and" / "Privacy Policy"
10. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Wordmark "ChronoBox Plus"
- Di kiri atas, di bawah status bar.
- Teks verbatim, hitam: "ChronoBox Plus".

### 7.3 Ilustrasi
- Menempati bagian tengah atas layar.
- Dua orang bergaya yang berjabat tangan, digambar line art hitam-putih dengan isian datar, di depan bentuk abstrak hijau lime terang yang besar.
- Ilustrasi adalah gambar, bukan teks — replika memakai blok placeholder berwarna deskriptif (lihat laporan beda).

### 7.4 Judul
- Di bawah ilustrasi, terpusat.
- Teks verbatim, bold hitam: "Your app for fair deals".

### 7.5 Subtitle
- Di bawah judul, terpusat.
- Teks verbatim, abu-abu, lebih kecil: "Choose rides that are right for you".

### 7.6 Titik carousel
- Dua titik kecil terpusat di bawah subtitle.
- Titik pertama: hitam solid (aktif — halaman 1 dari carousel).
- Titik kedua: abu-abu muda.
- Titik-titik ini menandakan carousel onboarding multi-halaman; tidak ada swipe atau transisi yang diamati di screenshot statis.

### 7.7 Tombol "Continue with phone"
- Full-width sangat membulat dengan margin kiri/kanan.
- Latar hijau lime terang, teks hitam terpusat, verbatim: "Continue with phone".
- Layar setelah tombol ini diketuk tidak dibuka — BELUM TERAMATI.

### 7.8 Tombol "Continue with Passkey"
- Full-width sangat membulat dengan margin kiri/kanan, di bawah tombol pertama.
- Latar abu-abu sangat muda, teks hitam terpusat, verbatim: "Continue with Passkey".
- Ikon orang-dan-kunci hitam kecil di kiri teks.
- Layar setelah tombol ini diketuk tidak dibuka — BELUM TERAMATI.

### 7.9 Footer
- Di dekat bawah layar, terpusat, margin lebar.
- Teks verbatim, kecil, abu-abu, dua baris:
  - "Joining our app means you agree with our Terms of Use and"
  - "Privacy Policy"
- "Terms of Use" dan "Privacy Policy" adalah link bergaris bawah.
- Tidak ada link yang diklik dan tidak ada sign-in yang dicoba saat observasi.

### 7.10 Home indicator
- Bar hitam tipis di paling bawah tengah, di bawah footer.

## 8. KOMPONEN & INTERAKSI

- Tombol "Continue with phone" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Tombol "Continue with Passkey" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Link "Terms of Use" dan "Privacy Policy" (bergaris bawah) — tampak bisa diketuk; tujuannya tidak dibuka — BELUM TERAMATI.
- Titik carousel — menandakan halaman 1 dari carousel multi-halaman; halaman lain tidak dibuka — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada sign-in yang dicoba).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Transisi carousel (geser halaman 1 → halaman 2) | Geser — titik carousel di bawah subtitle | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Continue with phone" | Ketuk — tombol hijau lime | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "Continue with Passkey" | Ketuk — tombol abu-abu muda | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk link "Terms of Use" / "Privacy Policy" | Ketuk — footer | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi muncul / fade-in ilustrasi dan judul saat layar dimuat | Muat layar — ilustrasi dan judul | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Onboarding dibuka di halaman 1: wordmark "ChronoBox Plus", ilustrasi jabat tangan, judul "Your app for fair deals", subtitle "Choose rides that are right for you", titik carousel (halaman 1 aktif), tombol "Continue with phone" dan "Continue with Passkey", footer persetujuan.
2. Geser carousel ke halaman 2: isinya BELUM TERAMATI (tidak dibuka).
3. Ketuk "Continue with phone": layar setelahnya BELUM TERAMATI (tidak dibuka).
4. Ketuk "Continue with Passkey": layar setelahnya BELUM TERAMATI (tidak dibuka).
5. Ketuk link "Terms of Use" / "Privacy Policy": tujuannya BELUM TERAMATI (tidak dibuka).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada halaman carousel ke-2 dan seterusnya — tidak dibuka saat observasi.
- Tidak ada layar setelah "Continue with phone" atau "Continue with Passkey" diketuk — tidak dibuka saat observasi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Isi halaman carousel ke-2 dan seterusnya: BELUM TERAMATI.
- Layar setelah tombol "Continue with phone" / "Continue with Passkey" diketuk: BELUM TERAMATI.
- Tujuan link "Terms of Use" dan "Privacy Policy": BELUM TERAMATI.
- Transisi carousel dan animasi masuk saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Bentuk persis ilustrasi jabat tangan dan bentuk abstrak hijau lime: hanya dideskripsikan — replika memakai blok placeholder.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "ChronoBox Plus" (welcome & get started) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; wordmark hitam "ChronoBox Plus" di kiri atas di bawah status bar; ilustrasi di bagian tengah atas — dua orang bergaya berjabat tangan dalam line art hitam-putih dengan isian datar di depan bentuk abstrak hijau lime terang yang besar (blok placeholder berwarna deskriptif, bukan gambar); judul bold hitam besar terpusat "Your app for fair deals" di bawah ilustrasi; subtitle abu-abu lebih kecil terpusat "Choose rides that are right for you"; dua titik carousel kecil terpusat di bawah subtitle — titik pertama hitam solid (aktif), titik kedua abu-abu muda; dua tombol full-width sangat membulat dengan margin kiri/kanan bertumpuk — "Continue with phone" berlatar hijau lime terang dengan teks hitam terpusat, dan "Continue with Passkey" berlatar abu-abu sangat muda dengan teks hitam terpusat dan ikon orang-dan-kunci hitam kecil di kiri teks; footer kecil abu-abu terpusat dua baris di dekat bawah — "Joining our app means you agree with our Terms of Use and" / "Privacy Policy" — dengan "Terms of Use" dan "Privacy Policy" sebagai link bergaris bawah; bar hitam tipis home indicator di paling bawah tengah. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (tombol "Continue with phone", tombol "Continue with Passkey", link "Terms of Use" / "Privacy Policy") diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Ilustrasi adalah gambar (dua orang berjabat tangan, line art hitam-putih, di depan bentuk abstrak hijau lime terang) — replika memakai blok placeholder berwarna deskriptif, bukan gambar asli.
- Halaman carousel ke-2 dan seterusnya belum teramati dan tidak dibangun — hanya halaman 1 (titik pertama aktif) yang direplika.
- Layar setelah tombol "Continue with phone" / "Continue with Passkey" diketuk belum teramati dan tidak dibangun; tidak ada sign-in yang dilakukan.
- Tujuan link "Terms of Use" dan "Privacy Policy" belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://chronoboxplus.example — dicek terminal 27 November 2026, homepage 560158 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "ChronoBox Plus iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `chronoboxplus.example`); tidak ada CSS/JS aplikasi ChronoBox Plus yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi ChronoBox Plus — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi ChronoBox Plus — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi ChronoBox Plus (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi ChronoBox Plus; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
