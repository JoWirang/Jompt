# Prompt Replika 1:1 — PulsePlay Press (iOS Order Status)

- **URL Mobbin:** https://pulseplaypress.example
- **JENIS:** Layar aplikasi iOS — order status (satu layar, tinggi — lebih dari satu viewport)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PulsePlay Press" (iOS Order Status) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — termasuk data demo — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan menambah baris delivery-fee atau total di bawah "Subtotal / 8,10 €" (konten berakhir di situ di capture).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati (panah kembali, "Cancel order") diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — PulsePlay Press (iOS Order Status)

- **URL Mobbin:** https://pulseplaypress.example
- **JENIS:** Layar aplikasi iOS — order status (satu layar, tinggi — lebih dari satu viewport)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PulsePlay Press
- URL Mobbin: https://pulseplaypress.example
- Jenis: layar aplikasi iOS — order status (status pesanan dengan detail pesanan, subtotal, dan tracker progres pengiriman)
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PulsePlay Press iOS Order Status"
- Mobbin subtitle: "Order status screen with order details, subtotal, and delivery progress tracker."
- Mobbin tags: Canceling Order & Refunding, Purchasing & Ordering.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi PulsePlay Press (misalnya layar setelah "Cancel order" diketuk, atau layar detail pesanan): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Header atas: abu-abu sedang (band).
- Kartu-kartu: putih, sudut membulat.
- Teks: hitam (teks utama) dan abu-abu (teks sekunder).
- Timeline: langkah aktif lingkaran hijau dengan titik hijau; langkah berikut titik abu-abu pucat dengan teks abu-abu; garis penghubung vertikal tipis.
- Teks "Cancel order": hitam / gelap, dengan ikon "×" dalam lingkaran di kiri.
- Divider antar bagian: garis abu-abu muda tipis.
- Home indicator: hitam tipis.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Nama restoran di header "Kooker Balti Jaam": gelap, terpusat.
- Label "Estimated time of delivery": kecil, abu-abu, terpusat.
- Waktu "2:30 PM – 2:45 PM": sangat besar, bold hitam; "PM" huruf lebih kecil menaik setelah tiap jam.
- Teks timeline: langkah aktif gelap (dua baris); langkah berikut abu-abu.
- Nomor pesanan "Order #DJM5I": bold hitam.
- Item pesanan dan harga: hitam; add-on dan catatan lebih kecil, abu-abu, menjorok.
- "Subtotal" dan "8,10 €": hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Frame lebih tinggi dari rasio ponsel biasa karena layar ini tinggi (lebih dari satu viewport) — build memakai frame lebih tinggi.
- Status bar di paling atas, di atas band header abu-abu sedang.
- Header satu baris: panah kembali kiri, nama restoran terpusat.
- Kartu putih pertama di bawah header (sudut atas membulat): estimasi waktu, timeline vertikal di kiri, "Cancel order" di bawah kartu.
- Kartu putih kedua di bawahnya: nomor pesanan, item, add-on / catatan, divider, lalu baris subtotal.
- Home indicator hitam tipis tepat di bawah baris subtotal, di bawah frame ponsel.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status, di atas header abu-abu sedang)
2. Header — panah kembali "←" + "Kooker Balti Jaam"
3. Kartu 1 — chevron / handle bawah kecil di tengah atas kartu
4. Kartu 1 — "Estimated time of delivery" / "2:30 PM – 2:45 PM"
5. Kartu 1 — timeline: "Kooker Balti Jaam is confirming your order" (aktif) → "Preparing your order" → "The courier is on their way to Kooker Balti Jaam" → "The courier is on their way to you"
6. Kartu 1 — "Cancel order"
7. Kartu 2 — "Order #DJM5I" / "1 × Mini Pancakes (25 pcs.)" / "8,10 €" / "Icing Sugar (0,10 €)" / "Lots of icing sugar, please!" / divider / "Subtotal" / "8,10 €"
8. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar, di atas band header abu-abu sedang.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Band abu-abu sedang di bawah status bar.
- Kiri: panah kembali "←".
- Tengah (satu baris yang sama): nama restoran "Kooker Balti Jaam" dalam teks gelap, terpusat.

### 7.3 Chevron / handle kartu
- Chevron bawah kecil di tengah atas kartu putih pertama, di bawah header.

### 7.4 Estimasi waktu pengiriman
- Di kartu putih pertama, terpusat.
- Label verbatim, kecil, abu-abu: "Estimated time of delivery".
- Waktu verbatim, sangat besar, bold hitam: "2:30 PM – 2:45 PM" — "PM" dalam huruf lebih kecil menaik setelah tiap jam.

### 7.5 Timeline
- Di kartu putih pertama, vertikal di kiri, dihubungkan garis vertikal tipis.
- Langkah pertama (aktif): lingkaran hijau dengan titik hijau, teks gelap dua baris verbatim: "Kooker Balti Jaam is confirming your order".
- Langkah berikut (titik abu-abu pucat, teks abu-abu, belum selesai), verbatim:
  - "Preparing your order"
  - "The courier is on their way to Kooker Balti Jaam"
  - "The courier is on their way to you"

### 7.6 "Cancel order"
- Di bawah kartu putih pertama, rata kiri.
- Teks verbatim: "Cancel order", dengan ikon "×" dalam lingkaran di kiri teks.
- Layar setelah "Cancel order" diketuk tidak dibuka — BELUM TERAMATI.

### 7.7 Kartu pesanan (kartu kedua)
- Kartu putih kedua di bawah kartu pertama.
- Nomor pesanan verbatim, bold hitam: "Order #DJM5I".
- Baris item: kiri "1 × Mini Pancakes (25 pcs.)", kanan "8,10 €".
- Di bawah item, menjorok, lebih kecil, abu-abu: "Icing Sugar (0,10 €)".
- Di bawah add-on itu, menjorok, lebih kecil, abu-abu: "Lots of icing sugar, please!".
- Garis divider tipis, lalu baris terakhir: kiri "Subtotal", kanan "8,10 €".
- TIDAK ADA baris delivery-fee atau total yang terlihat di capture — konten berakhir di baris "Subtotal / 8,10 €"; jangan tambah baris.

### 7.8 Home indicator
- Bar hitam tipis tepat di bawah baris subtotal, di bawah frame ponsel.

## 8. KOMPONEN & INTERAKSI

- Panah kembali "←", kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- "Cancel order" — tampak bisa diketuk; layar setelahnya (konfirmasi pembatalan / refund) tidak dibuka — BELUM TERAMATI.
- Chevron / handle di atas kartu pertama — fungsinya tidak terlihat — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perubahan langkah timeline (aktif → selesai → langkah berikut) | Perubahan status pesanan — timeline di kartu 1 | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk "Cancel order" | Ketuk — baris di bawah kartu 1 | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk panah kembali | Ketuk — header kiri | BELUM TERAMATI | tidak tercatat |
| 4 | Animasi hitung mundur / perubahan estimasi waktu "2:30 PM – 2:45 PM" | Waktu berjalan — estimasi di kartu 1 | BELUM TERAMATI | tidak tercatat |
| 5 | Gerakan kartu / sheet saat layar dimuat atau digeser | Muat / geser layar — kartu putih | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Status pesanan dibuka: header "Kooker Balti Jaam", estimasi "2:30 PM – 2:45 PM", timeline dengan langkah aktif "Kooker Balti Jaam is confirming your order", "Cancel order", kartu pesanan "Order #DJM5I" sampai baris "Subtotal / 8,10 €".
2. Ketuk "Cancel order": layar setelahnya BELUM TERAMATI (tidak dibuka).
3. Ketuk panah kembali: tujuannya BELUM TERAMATI (tidak diklik).
4. Scroll ke bawah melewati baris subtotal: tidak ada konten tambahan yang terlihat di capture — konten berakhir di situ.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait, tinggi). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada baris delivery-fee atau total — konten berakhir di baris "Subtotal / 8,10 €".
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada layar setelah "Cancel order" diketuk — tidak dibuka saat observasi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Layar setelah "Cancel order" diketuk (konfirmasi pembatalan / refund): BELUM TERAMATI.
- Tujuan panah kembali dan fungsi chevron / handle di atas kartu pertama: BELUM TERAMATI.
- Perubahan langkah timeline dan estimasi waktu seiring waktu berjalan: BELUM TERAMATI.
- Apa yang ada di bawah baris subtotal (jika ada): tidak terlihat di capture — konten berakhir di situ.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "PulsePlay Press" (order status) yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait LEBIH TINGGI dari rasio ponsel biasa (layar ini tinggi, lebih dari satu viewport) di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai di atas band header abu-abu sedang; header dengan panah kembali "←" di kiri dan nama restoran "Kooker Balti Jaam" gelap terpusat; kartu putih pertama di bawah header (sudut atas membulat) berisi chevron / handle bawah kecil di tengah atas kartu, label kecil abu-abu terpusat "Estimated time of delivery", waktu sangat besar bold hitam "2:30 PM – 2:45 PM" (dengan "PM" huruf lebih kecil menaik setelah tiap jam), timeline vertikal di kiri yang dihubungkan garis vertikal tipis — langkah pertama lingkaran hijau dengan titik hijau dan teks gelap dua baris "Kooker Balti Jaam is confirming your order", lalu langkah berikut titik abu-abu pucat dengan teks abu-abu "Preparing your order", "The courier is on their way to Kooker Balti Jaam", "The courier is on their way to you" — dan baris "Cancel order" rata kiri di bawah kartu dengan ikon "×" dalam lingkaran di kiri teks; kartu putih kedua di bawahnya berisi nomor pesanan bold hitam "Order #DJM5I", baris item "1 × Mini Pancakes (25 pcs.)" di kiri dan "8,10 €" di kanan, baris menjorok lebih kecil abu-abu "Icing Sugar (0,10 €)", baris menjorok lebih kecil abu-abu "Lots of icing sugar, please!", garis divider tipis, lalu baris terakhir "Subtotal" di kiri dan "8,10 €" di kanan — replika BERAKHIR di situ, tanpa baris delivery-fee atau total; bar hitam tipis home indicator tepat di bawah baris subtotal. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (panah kembali, "Cancel order") diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait yang lebih tinggi; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Konten berakhir di baris "Subtotal / 8,10 €" — tidak ada baris delivery-fee atau total yang terlihat di capture, dan replika tidak menambahkannya.
- Layar setelah "Cancel order" diketuk (konfirmasi pembatalan / refund) belum teramati dan tidak dibangun.
- Tujuan panah kembali dan fungsi chevron / handle di atas kartu pertama belum teramati (ditandai data-dead).
- Perubahan langkah timeline dan estimasi waktu seiring waktu berjalan belum teramati.
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://pulseplaypress.example — dicek terminal 27 November 2026, homepage 491267 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "PulsePlay Press iOS Order Status | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `pulseplaypress.example`); tidak ada CSS/JS aplikasi PulsePlay Press yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi PulsePlay Press — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi PulsePlay Press — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi PulsePlay Press (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi PulsePlay Press; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
