# Prompt Replika 1:1 — SynthDrive One (iOS Empty State)

- **URL Mobbin:** https://synthdriveone.example
- **JENIS:** Layar aplikasi iOS — empty state (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "SynthDrive One (iOS Empty State)" yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah label untuk tab tengah (tidak ada label yang terbaca di capture).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (search field, "Cancel", segmen "ALL" / "SHOES" / "APPAREL", tombol "LIST YOUR ITEM", item tab bar bawah) diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — SynthDrive One (iOS Empty State)

- **URL Mobbin:** https://synthdriveone.example
- **JENIS:** Layar aplikasi iOS — empty state (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: SynthDrive One
- URL Mobbin: https://synthdriveone.example
- Jenis: layar aplikasi iOS — empty state
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "SynthDrive One iOS Empty State Screen"

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi SynthDrive One (misalnya hasil pencarian setelah query lain, atau layar setelah tombol "LIST YOUR ITEM" diketuk): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar aplikasi: sangat gelap, hampir hitam; teks putih.
- Search field: outline ungu-biru tipis, interior gelap; teks pencarian putih.
- "Cancel": putih, bergaris bawah.
- Segmen "ALL": kotak putih terisi, teks gelap.
- Segmen "SHOES" dan "APPAREL": teks abu-abu redup di atas latar gelap.
- "No Results Found": putih.
- "Try searching by:" / "Brand, Item Name, SKU" / "or": putih / abu-abu terang.
- Tombol "LIST YOUR ITEM": kecil, outline, teks ungu-biru.
- Tab bar bawah: gelap, dipisah dari konten oleh garis divider tipis; ikon dan label terang.
- Ikon tab tengah: lebih besar, terang, seperti asterisk / bintang.
- Home indicator: bar terang pendek di paling bawah tengah.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Teks pencarian dan body: regular, sans-serif.
- "No Results Found": sedikit lebih besar, medium-weight.
- "LIST YOUR ITEM", "ALL", "SHOES", "APPAREL", dan label tab bar: kecil, huruf besar semua, spasi huruf lebar, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Di bawah status bar: search field dengan "Cancel" di kanannya.
- Di bawah pencarian: tiga segmen "ALL" / "SHOES" / "APPAREL".
- Pesan empty-state terpusat di bagian atas-tengah layar, dengan area gelap kosong yang luas di bawahnya.
- Tombol "LIST YOUR ITEM" kecil di bawah pesan empty-state.
- Tab bar bawah gelap dengan lima item; ikon kecil di atas tiap label; tab tengah hanya ikon (tanpa label yang terbaca).
- Home indicator: bar terang pendek di paling bawah tengah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Search field — "asics novablast 5 gravel" (ikon kaca pembesar kiri, ikon kamera kanan) + "Cancel" (garis bawah, di kanan field)
3. Segmen — "ALL" / "SHOES" / "APPAREL"
4. Pesan empty-state — "No Results Found"
5. "Try searching by:"
6. "Brand, Item Name, SKU"
7. "or"
8. Tombol — "LIST YOUR ITEM"
9. Tab bar bawah — "HOME" / "SEARCH" / [tab tengah — ikon saja, tanpa label yang terbaca] / "ORDERS" / "ACCOUNT"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Search field + "Cancel"
- Di bawah status bar, di bagian atas layar.
- Field pencarian berisi teks verbatim "asics novablast 5 gravel", dengan ikon kaca pembesar di kiri dan ikon kamera di kanan di dalam field.
- Tepat di kanan field: "Cancel" (garis bawah).
- Field tidak diisi dan tidak diklik saat observasi.

### 7.3 Segmen "ALL" / "SHOES" / "APPAREL"
- Di bawah search field.
- "ALL": kotak putih terisi dengan teks gelap (segmen aktif).
- "SHOES" dan "APPAREL": teks abu-abu redup di atas latar gelap.
- Tidak ada segmen lain yang terlihat.

### 7.4 Pesan empty-state
- Terpusat di bagian atas-tengah layar.
- Teks verbatim, sedikit lebih besar, medium-weight: "No Results Found".
- Di bawahnya: "Try searching by:" lalu "Brand, Item Name, SKU" lalu "or".
- Di bawah pesan ada area gelap kosong yang luas — tidak ada hasil, gambar, atau elemen lain di area itu.

### 7.5 Tombol "LIST YOUR ITEM"
- Di bawah kata "or".
- Tombol kecil, outline, teks ungu-biru, verbatim: "LIST YOUR ITEM".
- Tujuannya tidak terlihat — BELUM TERAMATI (tidak diklik).

### 7.6 Tab bar bawah
- Di paling bawah layar, gelap, dipisah dari konten oleh garis divider tipis.
- Lima item, kiri ke kanan: "HOME" / "SEARCH" / [tab tengah — ikon saja] / "ORDERS" / "ACCOUNT".
- Ikon kecil di atas tiap label; ikon tab tengah lebih besar, terang, seperti asterisk / bintang.
- Label tab tengah TIDAK ADA yang terbaca di capture — jangan beri label karangan (BELUM TERAMATI).
- Home indicator: bar terang pendek di paling bawah tengah, di bawah tab bar.

## 8. KOMPONEN & INTERAKSI

- Search field (dengan ikon kamera) — tampak bisa diketuk / diisi; tidak diuji — BELUM TERAMATI.
- "Cancel" — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Tiga segmen "ALL" / "SHOES" / "APPAREL" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "LIST YOUR ITEM" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Lima item tab bar bawah — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tidak ada field input lain, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk field pencarian "asics novablast 5 gravel" | Ketuk — field pencarian di atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk "Cancel" | Ketuk — kanan field pencarian | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk segmen "ALL" / "SHOES" / "APPAREL" | Ketuk — baris segmen di bawah pencarian | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "LIST YOUR ITEM" | Ketuk — tombol outline di tengah layar | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar empty-state dibuka: search field "asics novablast 5 gravel", "Cancel", segmen "ALL" / "SHOES" / "APPAREL", pesan "No Results Found", "Try searching by:", "Brand, Item Name, SKU", "or", tombol "LIST YOUR ITEM", tab bar bawah.
2. Ketuk segmen lain ("SHOES" / "APPAREL"): hasil yang tampil BELUM TERAMATI (tidak diketuk).
3. Ketuk tombol "LIST YOUR ITEM": layar setelahnya BELUM TERAMATI (tidak dibuka).
4. Ketuk "Cancel": tujuannya BELUM TERAMATI (tidak diklik).
5. Ketuk tab tengah (ikon asterisk / bintang): tujuannya BELUM TERAMATI (tidak diklik); label tab tengah tidak terbaca.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada label yang terbaca untuk tab tengah di tab bar bawah — hanya ikon (asterisk / bintang), tanpa label.
- Tidak ada hasil pencarian, gambar produk, atau elemen lain di area kosong di bawah pesan empty-state.
- Tidak ada tombol, field, toggle, atau checkbox lain selain yang tercantum di §6.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar hasil pencarian lain atau layar setelah "LIST YOUR ITEM" diketuk — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Label tab tengah (jika ada): BELUM TERAMATI — tidak terbaca di capture.
- Tujuan "Cancel", segmen, tombol "LIST YOUR ITEM", dan item tab bar: BELUM TERAMATI.
- Gerakan atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "SynthDrive One" (empty state) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; di bawahnya search field berisi teks "asics novablast 5 gravel" dengan ikon kaca pembesar di kiri dan ikon kamera di kanan di dalam field (outline ungu-biru tipis, interior gelap) dan "Cancel" bergaris bawah tepat di kanan field; di bawah pencarian tiga segmen "ALL" (kotak putih terisi, teks gelap) / "SHOES" / "APPAREL" (teks abu-abu redup); di bagian atas-tengah layar pesan empty-state terpusat "No Results Found" (sedikit lebih besar, medium-weight), lalu "Try searching by:", "Brand, Item Name, SKU", "or", dan tombol kecil outline berteks ungu-biru "LIST YOUR ITEM"; area gelap kosong yang luas di bawah pesan; di paling bawah tab bar gelap dengan garis divider tipis dan lima item "HOME" / "SEARCH" / [tab tengah — ikon saja, lebih besar, terang, seperti asterisk / bintang, tanpa label] / "ORDERS" / "ACCOUNT"; home indicator bar terang pendek di paling bawah tengah. Seluruh layar berlatar sangat gelap hampir hitam dengan teks putih. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (search field, "Cancel", segmen "ALL" / "SHOES" / "APPAREL", tombol "LIST YOUR ITEM", item tab bar bawah) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Tab tengah di tab bar bawah tidak punya label yang terbaca di capture — replika hanya menampilkan ikon (asterisk / bintang), tanpa label karangan.
- Area gelap kosong di bawah pesan empty-state dibiarkan kosong, seperti di capture.
- Layar hasil pencarian lain atau layar setelah tombol "LIST YOUR ITEM" diketuk belum teramati dan tidak dibangun.
- Tujuan "Cancel", segmen, tombol "LIST YOUR ITEM", dan item tab bar belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://synthdriveone.example — dicek terminal 27 November 2026, homepage 525153 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "SynthDrive One iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `synthdriveone.example`); tidak ada CSS/JS aplikasi SynthDrive One yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi SynthDrive One — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi SynthDrive One — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi SynthDrive One (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi SynthDrive One; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
