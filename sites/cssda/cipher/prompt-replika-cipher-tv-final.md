# Prompt Final Replika 1:1 — Cinder Press House

- **URL:** https://cinderpresshouse.example
- **JENIS SITUS:** Studio produksi kreatif / portofolio (homepage satu viewport tetap tanpa scroll + halaman Works)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-19-cssda (laporan-inspeksi-batch-19.md) + replika-cipher-tv-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Cinder Press House (https://cinderpresshouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA footer di homepage — JANGAN tambahkan footer di homepage; footer hanya ada di halaman Works. TIDAK ADA teks headline di hero — JANGAN tambahkan headline.
5. JANGAN TAMBAH HARGA ATAU TEKS. Teks kiri bawah hero dicatat KEDUA versinya: screenshot menampilkan "FOR CULTURE AND IST COUNTER" ("IST"), data halaman berbunyi "AND ITS COUNTER" — tampilkan keduanya, jangan pilih satu dan buang yang lain. Gambar karya Works 004, 006, 008, 010, dan 012 hanya terlihat sebagian — jangan karang deskripsi fotonya. Tidak ada harga di halaman mana pun.
6. JANGAN UBAH MODEL INTERAKSI. Klik WORKS memudarkan halaman ke hitam dengan tanda "c" bertitik kecil sebelum halaman Works muncul; gambar Works fade/slide masuk saat scroll; headline footer berubah dari blur ke tajam. Link "TALENTS", "CONTACT", "ABOUT", "JOUR ↗" tidak diklik — beri data-dead.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini homepage satu viewport tetap yang TIDAK BISA di-scroll (tanpa section lain, tanpa footer) + halaman Works terpisah dengan grid 12 karya dan footer. Jangan jadikan homepage bisa di-scroll; jangan tambah section.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Cinder Press House

- **URL:** https://cinderpresshouse.example
- **JENIS SITUS:** Studio produksi kreatif / portofolio (homepage satu viewport tetap tanpa scroll + halaman Works)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-19-cssda (laporan-inspeksi-batch-19.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cinder Press House (logo: "Cinder Press House" huruf kecil dengan "e" terbalik bergaya, terbaca "ciphər")
- URL: https://cinderpresshouse.example
- Judul tab: "Cinder Press House"
- Jenis situs: Studio produksi kreatif / portofolio
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Homepage satu viewport tetap (single fixed viewport) — TIDAK BISA di-scroll; tidak ada section selain hero.
- Halaman utama: homepage (https://cinderpresshouse.example)
- Halaman kedua: Works (https://cinderpresshouse.example) — latar abu-abu muda, grid 12 karya + footer situs.
- Link nav lain ("TALENTS", "CONTACT", "ABOUT", "JOUR ↗") TIDAK dibuka saat observasi — tujuannya BELUM TERAMATI.
- Halaman di balik login / paywall: tidak ada (tidak ada login di situs ini).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Homepage: latar hitam, teks putih.
- Works: latar abu-abu muda / putih pucat, teks hitam.
- Footer Works: gradien abu-abu gelap, teks serif putih besar.
- Kolase hero: campuran foto warna dan hitam-putih.
- Loader: layar hitam, tanda "c" pixel bertitik putih kecil di tengah.

## 4. TIPOGRAFI

(described, no font names published)

- Headline besar Works: serif tipis elegan.
- Nav dan label: sans-serif kapital kecil dengan spasi lebar.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header fixed di atas satu viewport: kiri atas logo "Cinder Press House"; tengah link "WORKS"; kanan link "TALENTS", "CONTACT", "ABOUT" — semuanya sans-serif kapital putih kecil di hitam. Tidak ada ikon search, cart, akun, atau bahasa. Tidak ada yang berubah saat scroll karena halaman tidak bisa di-scroll.
- Hero: latar hitam, TIDAK ADA teks headline; kolase sekitar 10 foto miring tersusun longgar spiral/konstelasi di sekitar ikon kecil di tengah (lingkaran dengan cincin orbit dan titik, kursor tangan); kiri bawah "FOR CULTURE AND IST COUNTER" (tertampil "IST" di screenshot; data halaman berbunyi "AND ITS COUNTER"); tengah bawah "CONSTELLATION"; kanan bawah link kecil "JOUR ↗".
- Works: latar abu-abu muda, heading serif tipis, grid staggered 12 karya, footer gradien abu-abu gelap.
- Loader di kedua load: layar hitam, tanda "c" pixel bertitik putih kecil di tengah, persentase menghitung naik.
- Tidak ada cookie banner, popup, atau age gate di kedua halaman.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://cinderpresshouse.example)
1. Loader (layar hitam, tanda "c" pixel bertitik putih, persentase menghitung naik)
2. Header fixed (logo "Cinder Press House" + "WORKS" + "TALENTS" / "CONTACT" / "ABOUT")
3. Hero — satu viewport tetap (kolase ~10 foto miring + ikon tengah + "FOR CULTURE AND IST COUNTER" + "CONSTELLATION" + "JOUR ↗")
4. TIDAK ADA section lain — scroll roda mouse, PageDown, dan End tidak berpengaruh
5. Footer homepage: TIDAK ADA yang terlihat

### Halaman kedua — Works (https://cinderpresshouse.example)
1. Heading serif tipis: "IT'S SUBTLE YET STRIKING, MEANING SHAPED IN QUIET, INTENTIONAL FORMS."
2. Grid staggered 12 karya ("001 The Circle" s/d "012 The Dazzling")
3. Footer: gradien abu-abu gelap, "Cinder Press House © PROD" + "FOR CULTURE AND ITS COUNTER" + baris bawah (alamat / tagline / kontak / sosial)

## 7. PER SECTION

### 7.1 Loader (kedua load)
- Loader layar hitam di kedua load.
- Tanda "c" pixel bertitik putih kecil di tengah.
- Persentase menghitung naik, verbatim seperti teramati: load pertama 0% → 62% → 85% → 100%; load kedua 69% → 100%.

### 7.2 Header (fixed)
- Kiri atas, verbatim: logo "Cinder Press House" huruf kecil dengan "e" terbalik bergaya (terbaca "ciphər").
- Tengah, verbatim: link "WORKS".
- Kanan, verbatim: link "TALENTS", "CONTACT", "ABOUT" — semuanya sans-serif kapital putih kecil di hitam.
- Tidak ada ikon search, cart, akun, atau bahasa.
- Header fixed di satu viewport; tidak ada yang berubah saat scroll karena halaman tidak bisa di-scroll.

### 7.3 Hero (homepage — satu viewport tetap)
- Latar hitam. TIDAK ADA teks headline.
- Kolase sekitar 10 foto miring tersusun longgar spiral/konstelasi di sekitar ikon kecil di tengah (lingkaran dengan cincin orbit dan titik, kursor tangan): potret street-style, sneakers, wanita bergaun sculptural transparan, botol parfum, model bertopi merah, orang berbaring di tanah, dan lain-lain, campuran warna dan hitam-putih.
- Kiri bawah, verbatim (seperti tertampil di screenshot): "FOR CULTURE AND IST COUNTER".
- CATATAN KONTRADIKSI — catat kedua versi, jangan pilih satu dan buang yang lain: data halaman berbunyi "AND ITS COUNTER", sedangkan screenshot menampilkan "IST". Keduanya dicatat apa adanya.
- Tengah bawah, verbatim: "CONSTELLATION".
- Kanan bawah, verbatim: link kecil "JOUR ↗" (tidak dibuka saat observasi).
- CATATAN: scroll roda mouse, PageDown, dan End tidak berpengaruh — homepage adalah satu viewport tetap tanpa konten yang bisa di-scroll.

### 7.4 Teks footer (data halaman — TIDAK terlihat di viewport homepage)
- Data halaman berisi teks footer, verbatim: "7 IMPASSE FRANCHEMONT", "PARIS", "11", "FOR CULTURE", "AND ITS COUNTER", "WORK WITH US", "hello@cinderpresshouse.example", "INSTAGRAM", "LINKEDIN" — tetapi TIDAK SATU PUN terlihat di viewport homepage.
- CATATAN: teks-teks ini dicatat sebagai data halaman saja; JANGAN tampilkan sebagai footer homepage.

### 7.5 Footer (homepage)
- TIDAK ADA footer yang terlihat di homepage — lihat footer halaman Works (§7.7), yang merupakan footer situs.

### 7.6 Halaman kedua — Works (https://cinderpresshouse.example)
- Latar abu-abu muda / putih pucat, teks hitam.
- Heading, verbatim (serif tipis): "IT'S SUBTLE YET STRIKING, MEANING SHAPED IN QUIET, INTENTIONAL FORMS."
- Grid staggered 12 karya, verbatim:
  - "001 The Circle" (wanita bergaun sculptural transparan di hitam)
  - "002 Unekual" (pria ber-headphone, vinyl record dan speaker)
  - "003 DUALIS" (close-up hitam-putih tangan dan kain fringed hitam)
  - "004 Counter Culture" — CATATAN: gambar hanya terlihat sebagian; deskripsi foto BELUM TERAMATI, jangan dikarang
  - "005 BDK" (wanita berleotard hitam di balik tirai sheer pink)
  - "006 The Ultimate Shield" — CATATAN: gambar hanya terlihat sebagian; deskripsi foto BELUM TERAMATI, jangan dikarang
  - "007 EVIDENS DE BEAUTÉ" (foto lebar: wanita bertopi jerami dengan langit biru memegang tabung pink "EVIDENS DE BEAUTÉ")
  - "008 MARLY" — CATATAN: gambar hanya terlihat sebagian; deskripsi foto BELUM TERAMATI, jangan dikarang
  - "009 EDB Gamme Extreme" (toples emas "EviDens de Beauté La Crème The Cream EXTREME")
  - "010 LG" — CATATAN: hanya sudut gelap yang terlihat; deskripsi foto BELUM TERAMATI, jangan dikarang
  - "011 Marly Shoot Studio" (tiga botol parfum oranye/kuning/biru dengan emblem kepala kuda di bawah awan badai, dicerminkan)
  - "012 The Dazzling" — CATATAN: gambar hanya sebagian terlihat di atas footer; deskripsi foto BELUM TERAMATI, jangan dikarang
- Tidak ada harga, tombol beli, atau form di mana pun.

### 7.7 Footer (halaman Works — footer situs)
- Footer: gradien abu-abu gelap, serif putih besar "Cinder Press House © PROD" di atas "FOR CULTURE AND ITS COUNTER".
- Baris bawah, verbatim: kiri "7 IMPASSE FRANCHEMONT" / "PARIS 11", tengah-kiri "FOR CULTURE" / "AND ITS COUNTER", tengah-kanan "WORK WITH US" / "hello@cinderpresshouse.example", kanan "INSTAGRAM" / "LINKEDIN".

## 8. KOMPONEN & INTERAKSI

- Header fixed (tidak berubah saat scroll karena halaman tidak bisa di-scroll).
- Loader persentase menghitung naik (load pertama 0% → 62% → 85% → 100%; load kedua 69% → 100%).
- Kolase hero bergeser / berputar sangat pelan (posisi sedikit berbeda antar screenshot — rotasi / parallax pelan).
- Klik "WORKS" memudarkan halaman ke hitam dengan tanda "c" bertitik kecil sebelum halaman Works muncul.
- Di Works, gambar fade / slide masuk saat scroll dan headline footer besar berubah dari blur ke tajam.
- Link "TALENTS", "CONTACT", "ABOUT", "JOUR ↗" — tidak diklik saat observasi (tujuan BELUM TERAMATI).
- Tidak ada form, tidak ada login, tidak ada pembelian, tidak ada cookie banner, tidak ada popup, tidak ada age gate.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Persentase loader menghitung naik (0% → 62% → 85% → 100% load pertama; 69% → 100% load kedua) | Load — seluruh halaman | Terverifikasi | tidak tercatat |
| 2 | Gambar kolase bergeser / berputar sangat pelan (posisi berbeda antar screenshot — rotasi / parallax pelan) | Berjalan terus — hero | Terverifikasi | tidak tercatat |
| 3 | Klik WORKS memudarkan halaman ke hitam dengan tanda "c" bertitik kecil sebelum halaman Works muncul | Klik "WORKS" — header | Terverifikasi | tidak tercatat |
| 4 | Gambar Works fade / slide masuk saat scroll | Scroll — halaman Works | Terverifikasi | tidak tercatat |
| 5 | Headline footer besar berubah dari blur ke tajam | Scroll — footer Works | Terverifikasi | tidak tercatat |
| 6 | Perilaku klik / tujuan link "JOUR ↗" | Klik "JOUR ↗" — hero kanan bawah | BELUM TERAMATI | tidak tercatat |
| 7 | Teks footer alamat / kontak tampil di viewport homepage | Load — homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

1. Buka homepage → loader hitam (tanda "c" pixel bertitik putih + persentase menghitung naik) → header fixed (logo "Cinder Press House" + "WORKS" + "TALENTS" / "CONTACT" / "ABOUT") → hero satu viewport tetap (kolase ~10 foto miring + ikon tengah + "FOR CULTURE AND IST COUNTER" + "CONSTELLATION" + "JOUR ↗") — scroll tidak berpengaruh, tidak ada section lain, tidak ada footer yang terlihat.
2. Klik "WORKS" → halaman memudar ke hitam dengan tanda "c" bertitik kecil → halaman Works (heading serif tipis + grid staggered 12 karya + footer "Cinder Press House © PROD").
3. Alur link "TALENTS", "CONTACT", "ABOUT", "JOUR ↗": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA teks headline di hero homepage.
- TIDAK ADA section selain hero di homepage; homepage TIDAK BISA di-scroll.
- TIDAK ADA footer yang terlihat di homepage.
- Tidak ada harga, tombol beli, atau form di mana pun.
- Tidak ada ikon search, cart, akun, atau bahasa.
- Tidak ada form yang diisi.
- Tidak ada sign-in / login.
- Tidak ada transaksi / pembelian.
- Tidak ada cookie banner, popup, atau age gate di kedua halaman.

## 12. YANG BELUM PASTI

- Teks kiri bawah hero: screenshot menampilkan "FOR CULTURE AND IST COUNTER" ("IST"), data halaman berbunyi "AND ITS COUNTER" — kedua versi dicatat; jangan pilih satu dan buang yang lain.
- Deskripsi foto karya Works 004, 006, 008, 010, dan 012 hanya terlihat sebagian (010 hanya sudut gelap; 012 hanya sebagian di atas footer) — jangan dikarang.
- Teks footer alamat / kontak ("7 IMPASSE FRANCHEMONT" dst.) ada di data halaman tapi TIDAK terlihat di viewport homepage.
- Link "TALENTS", "CONTACT", "ABOUT", "JOUR ↗" tidak dibuka — tujuannya BELUM TERAMATI.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://cinderpresshouse.example — dicek terminal 27 Nov 2026, homepage 34.686 byte, CSS 2 file, total 7.487 karakter (Nuxt `_nuxt/entry.BNNTYPWH.css`, `_nuxt/JourLink.O7ntihK2.css`).
- Font: Arizona, Favorit — file font: `ABCArizonaMixVariable.woff2`, `ABCFavoritVariable.woff2` (`/fonts/...`).
- Warna token: tidak ada token `--ds-...`; hex tersering: #000 (4×), #fff (3×), #676767, #060403, #e9eae4.
- Elemen utama: tidak ada inline `style="...transition..."`; tidak ada H1 di HTML mentah; tidak ada `max-w-[...]` / grid-cols.
- Durasi & easing: `.element { transition: opacity .2s ease-out }` (elemen link Jour); `.abs/.rel/.jour_svg { transition: transform .45s cubic-bezier(.83,.12,.35,.96) }` (animasi hover link "JOUR ↗" — baris §8A 6 berstatus BELUM TERAMATI, jadi tidak diisi); `transition: opacity .3s` (generik); tidak ada `@keyframes`. Easing hanya `cubic-bezier(.83,.12,.35,.96)` (2×) dan ease-out.
- Layout & mobile: tidak ada breakpoint min-width di CSS; tidak ada border-radius px; font-size hanya 8px (1×).
- Yang BELUM TERAMATI: durasi loader persentase, geser/rotasi pelan kolase hero, fade ke hitam saat klik WORKS, fade/slide gambar Works, dan blur→tajam headline footer — semuanya JS (Lenis + Vue) tanpa durasi di CSS.
