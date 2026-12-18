# Prompt Replika 1:1 — Fi (iOS Signup)

- **URL Mobbin:** https://voxelforgedigital.example
- **JENIS:** Layar aplikasi iOS — signup / login, langkah memasukkan email, dengan keyboard iOS terbuka
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "Fi" (signup / login, langkah email, keyboard terbuka) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo ("hello@voxelforgedigital.example") — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hitam, abu-abu, putih); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Keyboard iOS direplika sebagai layout statis; tombol-tombolnya adalah tombol keyboard sistem, bukan kontrol aplikasi.
8. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
9. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah home indicator (tidak ada yang terlihat di capture) dan jangan mengubah alamat email demo.
10. Bahasa: semua teks UI tetap bahasa Inggris.
11. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
12. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana.
13. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
14. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — Fi (iOS Signup)

- **URL Mobbin:** https://voxelforgedigital.example
- **JENIS:** Layar aplikasi iOS — signup / login, langkah memasukkan email, dengan keyboard iOS terbuka
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: Fi
- URL Mobbin: https://voxelforgedigital.example
- Jenis: layar aplikasi iOS — signup / login, langkah memasukkan email, dengan keyboard iOS terbuka
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "Fi iOS Signup Screen"
- Mobbin tags: Signup, Creating Account, Onboarding.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari alur signup / login: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Area keyboard: abu-abu muda; tombol keyboard putih dengan teks gelap.
- Heading dan teks tombol: hitam dan putih; subtext dan label field abu-abu; nilai field hitam.
- Field email: outline persegi panjang membulat dengan border tipis gelap, latar putih.
- Tombol "Continue": hitam dengan teks putih.
- Suggestion bar keyboard: abu-abu muda.
- Chevron kembali: hitam di dalam lingkaran putih dengan bayangan yang sangat lembut.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Enter your email": bold dan besar.
- Subtext: lebih kecil dan abu-abu.
- Label field "Email": kecil dan abu-abu.
- Nilai field: hitam.
- Teks tombol "Continue": regular, putih di atas hitam.
- Tombol keyboard: huruf kecil hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header satu baris: chevron kembali kiri, judul "Signup/Login" terpusat.
- Heading dan subtext rata kiri, dengan jarak jelas di bawah header.
- Satu field email lebar penuh di bawah subtext.
- Jarak kosong putih besar (sekitar sepertiga tinggi layar) antara field dan tombol.
- Tombol "Continue" pill lebar penuh tepat di atas keyboard.
- Keyboard iOS mengisi bagian bawah layar (kira-kira 40% bawah): suggestion bar di atas, lalu baris-baris tombol huruf, lalu baris bawah.
- Tidak ada home indicator yang terlihat; keyboard menempati tepi bawah capture.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Header — chevron kembali + "Signup/Login"
3. Heading — "Enter your email"
4. Subtext — "Create an account or log in using your email address."
5. Field email — label "Email", nilai "hello@voxelforgedigital.example" + kursor
6. Jarak kosong putih besar
7. Tombol — "Continue"
8. Keyboard iOS — suggestion bar "Passwords", baris huruf, baris bawah ("123", spasi, "@", ".", return), baris ikon (emoji, globe, mikrofon)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Satu baris di bawah status bar.
- Kiri: chevron kembali "<" di dalam tombol lingkaran putih kecil.
- Tengah (satu baris yang sama): judul "Signup/Login" dalam teks hitam bold, terpusat.
- Layar ini melayani signup dan login dari langkah email yang sama, sebagaimana dinyatakan header dan subtext.

### 7.3 Heading dan subtext
- Di bawah header, dengan jarak jelas.
- Heading verbatim, bold hitam besar, rata kiri: "Enter your email".
- Subtext verbatim, abu-abu, rata kiri, dua baris, tepat di bawah heading: "Create an account or log in using your email address."

### 7.4 Field email
- Satu field: outline persegi panjang lebar yang membulat (border tipis gelap).
- Label kecil mengambang "Email" di kiri atas di dalam field, abu-abu.
- Nilai field verbatim, hitam, di bawah label: "hello@voxelforgedigital.example" (dengan kursor teks tipis tepat setelah ".com").
- Field ditampilkan dalam state fokus / aktif dengan keyboard terbuka.

### 7.5 Jarak kosong
- Jarak kosong putih besar (sekitar sepertiga tinggi layar) antara field email dan tombol "Continue".

### 7.6 Tombol Continue
- Satu tombol pill lebar penuh, tepat di atas keyboard.
- Teks verbatim, putih di atas hitam: "Continue".
- Tujuan tombol tidak terlihat — BELUM TERAMATI.

### 7.7 Keyboard iOS
- Mengisi bagian bawah layar (kira-kira 40% bawah): latar abu-abu muda, tombol huruf putih dengan huruf kecil hitam.
- Suggestion bar di atas keyboard, abu-abu muda, dengan teks "Passwords" terpusat (dengan ikon kunci kecil di kirinya).
- Baris tombol huruf: "q w e r t y u i o p" / "a s d f g h j k l" / tombol shift, "z x c v b n m", tombol hapus.
- Baris bawah keyboard: "123", spasi, "@", ".", tombol return (panah bengkok).
- Baris paling bawah area keyboard: ikon wajah tersenyum emoji (kiri), ikon globe / ganti keyboard (tengah), ikon mikrofon (kanan).
- Tombol-tombol ini adalah tombol keyboard sistem, bukan kontrol aplikasi.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Field email — ditampilkan dalam state fokus / aktif dengan keyboard terbuka dan kursor setelah alamat.
- Tombol "Continue" (pill hitam) — tujuan tidak terlihat — BELUM TERAMATI.
- Keyboard iOS, termasuk suggestion bar autofill "Passwords", tombol "@" dan ".", "123" (angka/simbol), shift, hapus, return, emoji, ganti keyboard, dan mikrofon — tombol keyboard sistem, bukan kontrol aplikasi; perilaku mengetik di luar yang terlihat BELUM TERAMATI.
- Tidak ada interaksi yang diuji saat observasi (tidak ada field yang diisi, tidak ada tombol aplikasi yang diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Keyboard iOS meluncur naik saat field email fokus | Fokus — field email | BELUM TERAMATI | tidak tercatat |
| 2 | Kursor teks berkedip di field email | Fokus — field email | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "Continue" | Ketuk — tombol Continue | BELUM TERAMATI | tidak tercatat |
| 4 | Transisi ketuk chevron kembali | Ketuk — chevron kembali | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Layar signup / login terbuka pada langkah email, keyboard sudah terbuka, kursor setelah "hello@voxelforgedigital.example".
2. Ketuk "Continue": tujuan BELUM TERAMATI (tidak diklik).
3. Ketuk chevron kembali: tujuan BELUM TERAMATI (tidak diklik).
4. Mengetik di keyboard / memakai suggestion "Passwords": BELUM TERAMATI (tidak diuji).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada home indicator yang terlihat di tepi bawah capture (keyboard menempati tepi bawah).
- Tidak ada field lain selain field email.
- Tidak ada teks lain di layar aplikasi selain yang tercantum di §7.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan tombol "Continue" dan chevron kembali: BELUM TERAMATI.
- Perilaku mengetik, suggestion "Passwords", dan langkah setelah email: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "Fi" (signup / login, langkah email, keyboard terbuka) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; header dengan chevron kembali di dalam lingkaran putih kecil di kiri dan judul "Signup/Login" bold hitam terpusat; heading rata kiri "Enter your email" bold hitam besar; subtext rata kiri abu-abu dua baris "Create an account or log in using your email address."; satu field email lebar penuh (outline membulat, border tipis gelap, latar putih) dengan label kecil mengambang "Email" abu-abu di kiri atas di dalam field dan nilai hitam "hello@voxelforgedigital.example" dengan kursor teks tipis tepat setelah ".com", dalam state fokus / aktif; jarak kosong putih besar (sekitar sepertiga tinggi layar) antara field dan tombol; tombol pill lebar penuh hitam bertuliskan "Continue" putih tepat di atas keyboard; keyboard iOS mengisi bagian bawah layar (kira-kira 40% bawah) dengan latar abu-abu muda — suggestion bar abu-abu muda bertuliskan "Passwords" terpusat dengan ikon kunci kecil di kirinya, lalu baris tombol huruf putih dengan huruf kecil hitam ("q w e r t y u i o p" / "a s d f g h j k l" / shift, "z x c v b n m", hapus), lalu baris bawah ("123", spasi, "@", ".", return panah bengkok), lalu baris paling bawah (ikon wajah tersenyum emoji kiri, ikon globe tengah, ikon mikrofon kanan); tidak ada home indicator yang terlihat. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (chevron kembali, tombol "Continue", tombol-tombol keyboard) diberi atribut data-dead dan tidak menavigasi ke mana-mana; menekan tombol keyboard tidak mengubah isi field (perilaku mengetik belum teramati). Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Keyboard iOS direplika sebagai layout statis; tombol-tombolnya adalah tombol keyboard sistem, bukan kontrol aplikasi — menekan tombol tidak mengubah isi field.
- Tidak ada home indicator yang terlihat di capture (keyboard menempati tepi bawah) — replika apa adanya.
- Tujuan chevron kembali dan tombol "Continue": belum teramati (ditandai data-dead).
- Langkah setelah email: belum teramati.
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://voxelforgedigital.example — dicek terminal 27 November 2026, homepage 495746 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "Fi iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `voxelforgedigital.example`); tidak ada CSS/JS aplikasi Fi yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi Fi — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi Fi — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi Fi (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi Fi; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
