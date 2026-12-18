# Prompt Replika 1:1 — Terra & Clay Studio (iOS Shop & Storefront)

- **URL Mobbin:** https://terraclaystudio.example
- **JENIS:** Layar aplikasi iOS — shop & storefront (satu layar; bagian bawah layar terlihat penuh sampai home indicator)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Anda adalah desainer UI & front-end engineer yang ahli dalam membuat ulang tampilan aplikasi mobile persis seperti aslinya (pixel-perfect). Anda membangun ulang layar aplikasi iOS berdasarkan spesifikasi detail yang sudah diverifikasi dari observasi live di Mobbin. Anda tidak menebak, tidak menambahkan, dan tidak "memperbaiki" apa pun yang tidak ada di spesifikasi.

# TUJUAN

Hasilkan SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "Terra & Clay Studio" (iOS Shop & Storefront) yang ditampilkan di Mobbin — 1:1, SEMUA teks verbatim, SEMUA warna dideskripsikan dengan kata-kata (tanpa kode hex), dan SEMUA animasi yang belum teramati diberi status BELUM TERAMATI.

# ATURAN DASAR

1. Replika persis, bukan redesign.
2. Teks verbatim — replika persis sebagai konten placeholder/demo; tiap layar pakai nilainya sendiri, jangan diseragamkan.
3. Warna: gunakan nama warna deskriptif dalam CSS (misalnya hijau mint pucat, abu-abu muda, hitam); JANGAN PERNAH karang kode hex.
4. Font: gunakan keluarga generik (sans-serif); JANGAN PERNAH karang nama font.
5. Satu file index.html mandiri: inline CSS & JS, tanpa aset eksternal, tanpa gambar, tanpa preview.
6. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral; yang direplika HANYA layar aplikasi di dalam frame — JANGAN replika chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar").
7. Animasi: HANYA replika yang terverifikasi; yang belum teramati tulis BELUM TERAMATI dan semua sel durasi "tidak tercatat".
8. Jangan tambah, hapus, atau "perbaiki" elemen — termasuk jangan melengkapi deskripsi promo 2 yang terpotong di tengah kalimat dan jangan menambah tab bar bawah (layar berakhir di baris fees dan home indicator).
9. Bahasa: semua teks UI tetap bahasa Inggris.
10. Durasi transisi di build adalah nilai placeholder dan harus dicatat sebagai placeholder di laporan beda.
11. Semua tautan / tombol yang tujuannya belum teramati diberi atribut data-dead dan tidak menavigasi ke mana-mana.
12. Jujur soal yang tidak terverifikasi: bagian YANG BELUM PASTI di spesifikasi tidak boleh diselesaikan dengan karangan.
13. Capture statis: semua animasi yang tidak terlihat gerakannya di capture adalah BELUM TERAMATI.

# SPESIFIKASI
# Spesifikasi Replika 1:1 — Terra & Clay Studio (iOS Shop & Storefront)

- **URL Mobbin:** https://terraclaystudio.example
- **JENIS:** Layar aplikasi iOS — shop & storefront (satu layar; bagian bawah layar terlihat penuh sampai home indicator)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: Terra & Clay Studio
- URL Mobbin: https://terraclaystudio.example
- Jenis: layar aplikasi iOS — shop & storefront
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "Terra & Clay Studio iOS Shop & Storefront Screen"
- Mobbin tags: "Shop & Storefront", "Badge", "Searching & Finding". Alt text: "Terra & Clay Studio iOS Shop & Storefront Screen containing Badge UI element".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari toko "The Dirty Vegans" (misalnya keranjang / checkout): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih / abu-abu sangat muda.
- Foto hero: foto makanan (burger / sandwich dalam bungkus kertas di permukaan gelap).
- Badge kecil putih membulat di kiri bawah foto hero.
- Nama toko: hitam bold besar; bintang rating hitam / gelap; info pengiriman abu-abu kecil.
- Search field: pill abu-abu muda, teks placeholder abu-abu.
- Heading "Promotions": teks gelap bold; ikon diskon kecil kekuningan di kiri.
- Baris promo: latar putih; thumbnail foto sandwich merah muda; judul teks gelap sedang; harga teks gelap bold; harga lama abu-abu kecil dicoret; label "-20%" di atas highlight kuning pucat; deskripsi abu-abu pendek.
- Tombol "+" tiap baris promo: hijau pucat.
- Baris bawah "Reach 10,00 € to save 1,99 € in fees!": strip latar sangat pucat; angka bernuansa hijau / gelap.
- Home indicator: bar gelap pendek di tengah paling bawah.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Nama toko "The Dirty Vegans": bold besar, gelap.
- Rating "4.7 (1k+)": teks gelap dengan bintang; "1k+" lebih kecil abu-abu.
- Info pengiriman dan pengiriman gratis: kecil, abu-abu.
- Placeholder search: abu-abu.
- Heading "Promotions": bold, gelap.
- Judul promo: teks gelap sedang; harga bold gelap besar rata kanan; harga lama kecil abu-abu dicoret; deskripsi abu-abu pendek.
- Baris bawah fees: kecil, abu-abu / hijau, rata tengah.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Foto hero full-width menempati sekitar seperempat atas layar, dengan badge putih kecil di kiri bawah foto.
- Blok nama toko di bawah foto, di atas latar putih; strip tiga thumbnail kecil di kanan area nama toko (sebagian terlihat).
- Search field pill abu-abu muda lebar penuh di bawah blok nama toko.
- Heading "Promotions" dengan ikon diskon di kiri dan panah ">" di kanan.
- Daftar promo vertikal: dua baris promo putih bertumpuk.
- Baris bawah fees di strip sangat pucat, rata tengah.
- Home indicator gelap pendek di tengah paling bawah; TIDAK ADA tab bar bawah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Foto hero makanan + badge putih kecil di kiri bawah foto
3. Blok nama toko — "The Dirty Vegans" / "4.7 (1k+)" / "20-35 min • 2.7 km" / "Free delivery on orders above 20,00 €" + strip 3 thumbnail kecil di kanan
4. Search field — "Search in The Dirty Vegans"
5. Heading — "Promotions" (ikon diskon kiri, panah ">" kanan)
6. Promo 1 — "The dirty vegan lunch deal" / "13,68 €" / "17,10 €" dicoret / "-20%" / "Sandwiches, desserts and drinks" + tombol "+"
7. Promo 2 — "The dirty combo, homemade sausage roll + sandwich" / "12,72 €" / "15,90 €" dicoret / "-20%" / deskripsi terpotong + tombol "+"
8. Baris bawah — "Reach 10,00 € to save 1,99 € in fees!"
9. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Foto hero
- Foto full-width makanan (burger / sandwich dalam bungkus kertas di permukaan gelap), menempati sekitar seperempat atas layar.
- Di kiri bawah foto menumpang badge / kartu kecil putih membulat.
- Foto hero dan thumbnail promo adalah satu-satunya foto; tidak ada ilustrasi lain.

### 7.3 Blok nama toko
- Di bawah foto, di atas latar putih.
- Nama toko verbatim, besar bold gelap, rata kiri atas: "The Dirty Vegans".
- Rating verbatim dengan ikon bintang (bintang gelap / hitam): "4.7 (1k+)" — "1k+" dalam teks abu-abu lebih kecil di bawah / kanan.
- Info pengiriman verbatim, teks abu-abu kecil di bawah nama: "20-35 min • 2.7 km".
- Info pengiriman gratis verbatim, teks kecil: "Free delivery on orders above 20,00 €" (angka euro tampil sebagai "20,00 €").
- Strip horizontal kecil tiga thumbnail membulat / lingkaran (foto makanan) di kanan area nama toko — sebagian terlihat.

### 7.4 Search field
- Pill abu-abu muda membulat, lebar penuh, dengan ikon kaca pembesar dan teks placeholder abu-abu.
- Placeholder verbatim: "Search in The Dirty Vegans".

### 7.5 Heading "Promotions"
- Heading verbatim, bold teks gelap: "Promotions".
- Ikon tag / diskon kecil kekuningan di kiri heading.
- Panah kanan ">" di ujung kanan baris yang sama.

### 7.6 Promo 1
- Baris / kartu putih: thumbnail foto makanan persegi kecil di kiri (foto sandwich merah muda), judul teks gelap sedang di tengah, harga bold gelap di kanan atas, harga lama abu-abu kecil dicoret di bawahnya, label "-20%" di atas latar kuning pucat, deskripsi abu-abu pendek di bawah.
- Tombol "+" hijau pucat kecil di kanan bawah baris promo.
- Teks verbatim:
  - Judul: "The dirty vegan lunch deal"
  - Harga: "13,68 €" (besar, rata kanan)
  - Harga lama: "17,10 €" (lebih kecil, dicoret, rata kanan di bawah harga)
  - Label: "-20%" (di atas highlight kuning pucat)
  - Deskripsi: "Sandwiches, desserts and drinks"

### 7.7 Promo 2
- Gaya baris sama seperti promo 1 (thumbnail persegi kiri, judul tengah, harga kanan atas, harga lama dicoret, label "-20%", tombol "+" hijau pucat kanan bawah).
- Teks verbatim:
  - Judul: "The dirty combo, homemade sausage roll + sandwich"
  - Harga: "12,72 €"
  - Harga lama: "15,90 €" (dicoret)
  - Label: "-20%" (highlight kuning pucat)
  - Deskripsi: "A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ..." — deskripsi TERPOTONG di tengah kalimat di bawah area kartu yang terlihat; sisanya tidak terbaca — JANGAN lengkapi kalimatnya.

### 7.8 Baris bawah fees
- Baris verbatim, rata tengah, teks kecil abu-abu / hijau: "Reach 10,00 € to save 1,99 € in fees!"
- Baris ini duduk di strip latar sangat pucat; angka tampil bernuansa hijau / gelap.

### 7.9 Home indicator
- Bar gelap pendek di tengah paling bawah, di bawah baris fees.
- Bagian bawah layar ponsel TERLIHAT penuh di sini: TIDAK ADA tab bar bawah — layar berakhir di baris fees dan home indicator.

## 8. KOMPONEN & INTERAKSI

- Search field ("Search in The Dirty Vegans") — tampak bisa diketuk / diketik; perilakunya tidak diuji — BELUM TERAMATI.
- Baris "Promotions" dengan panah ">" — tampak bisa diketuk; tujuannya tidak dibuka — BELUM TERAMATI.
- Dua tombol "+" di baris promo — tampak bisa diketuk (tambah ke keranjang); perilakunya tidak diuji — BELUM TERAMATI.
- Daftar promo yang bisa di-scroll — promo di bawah promo 2 tidak terlihat — BELUM TERAMATI.
- Tidak ada toggle, checkbox, atau form terisi yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk search field | Ketuk — search pill di bawah blok toko | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk baris "Promotions" | Ketuk — heading Promotions dengan panah ">" | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "+" promo | Ketuk — tombol "+" kanan bawah baris promo | BELUM TERAMATI | tidak tercatat |
| 4 | Scroll daftar promo | Geser — daftar promo vertikal | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan baris bawah fees saat pesanan bertambah | Tambah item — strip "Reach 10,00 €..." | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar toko "The Dirty Vegans" terbuka dengan foto hero, nama toko, rating, dan info pengiriman.
2. Ketuk search field "Search in The Dirty Vegans": perilakunya BELUM TERAMATI (tidak diuji).
3. Ketuk baris "Promotions" (panah ">"): tujuannya BELUM TERAMATI (tidak dibuka).
4. Ketuk tombol "+" pada baris promo: perilakunya BELUM TERAMATI (tidak diuji); perubahan baris fees juga BELUM TERAMATI.
5. Scroll daftar promo ke bawah: promo di bawah promo 2 BELUM TERAMATI (tidak terlihat di capture).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tab bar bawah di layar ini (layar berakhir di baris fees dan home indicator).
- Tidak ada kelanjutan deskripsi promo 2 — deskripsi terpotong di tengah kalimat ("A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ...").
- Tidak ada promo di bawah promo 2 yang terlihat di capture.
- Tidak ada toggle, checkbox, atau form terisi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Perilaku search field, baris "Promotions", dan tombol "+" promo: BELUM TERAMATI.
- Promo di bawah promo 2 (jika ada): BELUM TERAMATI.
- Kelanjutan deskripsi promo 2: BELUM TERAMATI — terpotong di tengah kalimat.
- Perubahan baris fees saat item ditambah ke keranjang: BELUM TERAMATI.
- Isi badge putih kecil di kiri bawah foto hero: tidak dicatat di laporan — BELUM TERAMATI (hanya bentuknya yang tercatat: kartu kecil putih membulat).
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.

# INSTRUKSI BUILD

Bangun SATU file `index.html` mandiri (inline CSS & JS, tanpa aset eksternal) yang mereplika layar aplikasi iOS "Terra & Clay Studio" (shop & storefront, toko "The Dirty Vegans") yang ditampilkan di Mobbin — 1:1 dari spesifikasi di atas. Satu frame ponsel portrait di tengah halaman dengan latar halaman netral (abu-abu muda), sudut frame membulat, berisi: status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai; foto hero makanan full-width sekitar seperempat atas layar dengan badge putih kecil membulat di kiri bawah foto; blok nama toko di bawah foto — "The Dirty Vegans" besar bold gelap, rating "4.7 (1k+)" dengan bintang gelap, "20-35 min • 2.7 km" abu-abu kecil, "Free delivery on orders above 20,00 €", dan strip tiga thumbnail kecil di kanan area nama toko (sebagian terlihat); search field pill abu-abu muda lebar penuh "Search in The Dirty Vegans"; heading "Promotions" bold gelap dengan ikon tag / diskon kecil kekuningan di kiri dan panah ">" di kanan; dua baris promo putih — promo 1 "The dirty vegan lunch deal" / "13,68 €" / "17,10 €" dicoret / "-20%" di atas highlight kuning pucat / "Sandwiches, desserts and drinks" dengan tombol "+" hijau pucat di kanan bawah, promo 2 "The dirty combo, homemade sausage roll + sandwich" / "12,72 €" / "15,90 €" dicoret / "-20%" / deskripsi "A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ..." yang TERPOTONG di tengah kalimat dengan tombol "+" hijau pucat; lalu baris bawah "Reach 10,00 € to save 1,99 € in fees!" rata tengah di strip sangat pucat dan home indicator gelap pendek di tengah paling bawah — TIDAK ADA tab bar bawah. Semua warna memakai nama warna deskriptif (tanpa kode hex), font memakai keluarga generik sans-serif. Semua tautan / tombol yang tujuannya belum teramati (search field, baris "Promotions", tombol "+" promo) diberi atribut data-dead dan tidak menavigasi ke mana-mana. Durasi transisi di build adalah nilai placeholder. Halaman harus tetap rapi dan dapat dipakai pada lebar layar yang berbeda; frame ponsel tetap portrait dan terpusat.

# BATASAN YANG JUJUR

- Layar ini adalah layar aplikasi iOS (bukan halaman web) — replika adalah satu frame ponsel portrait; ukuran frame dan elemen tidak diukur (tidak ada angka persis di laporan).
- Deskripsi promo 2 terpotong di tengah kalimat — replika menampilkan potongan itu apa adanya, tanpa melengkapi kalimatnya.
- Foto hero dan thumbnail promo adalah blok placeholder berwarna deskriptif, bukan foto asli.
- Isi badge putih kecil di kiri bawah foto hero tidak dicatat di laporan — badge ditampilkan sebagai kartu putih kosong.
- Promo di bawah promo 2 (jika ada) belum teramati dan tidak dibangun.
- Perilaku search field, baris "Promotions", dan tombol "+" promo: belum teramati (ditandai data-dead).
- Semua animasi: BELUM TERAMATI (capture statis); semua durasi "tidak tercatat".
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja TIDAK direplika.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://terraclaystudio.example — dicek terminal 27 November 2026, homepage 459065 byte (HTTP 200), CSS 5 file, total 216117 karakter; 0 file CSS gagal. Judul halaman: "Terra & Clay Studio iOS Screen | Mobbin".

- **CSS yang terukur = CSS halaman Mobbin, BUKAN CSS aplikasi.** Semua nilai di bawah ini milik chrome halaman Mobbin (header, judul screen, frame ponsel, footer). Layar aplikasi di dalam frame ponsel adalah gambar statis (di-host di `terraclaystudio.example`); tidak ada CSS/JS aplikasi Terra & Clay Studio yang bisa diinspeksi dari URL ini. Karena itu TIDAK ADA satu pun durasi di bawah ini yang jelas milik animasi §8A layar aplikasi — semua durasi §8A tetap "tidak tercatat".
- **Font (halaman Mobbin):** Saans Variable — `font-family: var(--font-saans), sans-serif` (3× di CSS); file `MSaansVF-s.p.1d4j_3v8rgz85.woff2` (`@font-face{font-family:saans; ... font-weight:100 900; font-display:swap}`); fallback `saans Fallback` (local Arial, ascent-override 95.72%, descent-override 22.67%, size-adjust 99.25%). Font default lain: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` (mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`). Font ini milik halaman Mobbin, BUKAN font aplikasi Terra & Clay Studio — jangan dipakai di build.
- **Warna token (halaman Mobbin):** token bernama `--background-primary: var(--neutral-0)` / `var(--neutral-100)` (terang/gelap), `--background-secondary: var(--opacity-black-6)` / `var(--opacity-white-6)`, `--text-primary: var(--neutral-0)` / `var(--neutral-100)`, `--text-secondary: var(--neutral-40)` / `var(--neutral-60)`, `--text-link-primary: var(--blue-50)` / `var(--blue-70)`, `--background-inverse`, `--background-modal`, `--background-overlay` (masing-masing 2×, varian terang/gelap). Hex literal tersering di CSS: `#fff` (5×), `#f0f0f0` (4×), `#111` (4×), `#141414` (4×), `#000` (3×), `#f4f4f4` (3×), `#e0e0e0` (2×), `#ededed` (2×), `#999` (2×), `#717171` (2×), `#747474` (2×), `#212121` (2×). SEMUA nilai warna ini milik chrome Mobbin, BUKAN palet aplikasi Terra & Clay Studio — jangan dipakai di build.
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
- **Yang BELUM TERAMATI:** semua animasi layar aplikasi Terra & Clay Studio (CSS/JS aplikasi tidak tersedia — layar berupa gambar statis di Mobbin); durasi/easing tiap baris §8A; ukuran persis frame ponsel & tiap elemen aplikasi; font aplikasi Terra & Clay Studio; warna aplikasi (palet di spec tetap deskriptif, tanpa hex).
