# Prompt Final Replika 1:1 — Orchard Roasters Nine #268 (gabungan No. 468)

- **URL:** https://orchardroastersnine.example
- **JENIS SITUS:** Restoran (world food / all-day dining) — homepage + halaman Menu
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03 (live browser Env 1, load 2×, desktop 1919×998)
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md + replika-giraffe-net-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Orchard Roasters Nine (https://orchardroastersnine.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI. Salin persis seperti di spesifikasi.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN buat footer karangan.
5. JANGAN UBAH MODEL INTERAKSI. Foto yang tidak termuat di situs asli tetap berupa placeholder kosong di replika; jangan "memperbaiki" foto yang blank.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + Menu. Jangan jadikan satu halaman.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Efek loading foto adalah loading, bukan animasi yang direplika — jangan isi durasi loading ke §8A.
10. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto yang blank di observasi dibangun sebagai placeholder kosong; catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published". Hex/font di prompt ini SAH hanya di section INSPEKSI TERMINAL dan hanya yang terukur dari CSS situs.
13. Durasi/easing animasi HANYA kalau teramati dan terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. PERHATIAN: fade Vue 1s di CSS adalah efek loading, DILARANG diisi ke §8A; transisi hover 0.25s di CSS tidak dipetakan ke §8A karena hover BELUM terverifikasi.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan.
15. KONTRADIKSI DICATAT APA ADANYA DI KEDUA SISI. "Explore our world" yang lengkap dan "Explore our" yang terpotong keduanya dicatat seperti terlihat — yang terpotong JANGAN dilengkapi.
16. Teks terpotong ditulis apa adanya (jangan dilengkapi). Teks tampil di build = copy situs saja, tanpa catatan Indonesia/meta — "[terpotong]", "Catatan:" dll. JANGAN muncul sebagai teks tampil.
17. Banner cookie/persetujuan TIDAK PERNAH direplika di build. Pop-up newsletter/diskon + chat widget hanya §12. Footer newsletter ASLI yang memang bagian halaman BOLEH dibangun. Grup tautan footer halaman Menu hanya dari page data → §12 saja, TIDAK dibangun.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Orchard Roasters Nine

- **URL:** https://orchardroastersnine.example
- **JENIS SITUS:** Restoran (world food / all-day dining) — homepage + halaman Menu
- **DPS:** DPS #268 (gabungan No. 468)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03 (live browser Env 1, load 2×, desktop 1919×998)
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Orchard Roasters Nine
- URL: https://orchardroastersnine.example
- Jenis situs: Restoran — homepage + halaman Menu
- Tanggal observasi: 28 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://orchardroastersnine.example)
- Halaman kedua: Menu (https://orchardroastersnine.example) — dicapai dari tautan "VIEW MENU" / "Menus".
- Tautan "Book Now", "Delivery", "Find a Orchard Roasters Nine", dan tautan footer: tujuan BELUM TERAMATI (tidak diklik).
- Hamburger menu: tidak dibuka.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar hero dan halaman Menu: krem bertekstur.
- Teks: hitam.
- Headline besar "Orchard Roasters Nine" dan kata "Menu" di halaman kedua: merah koral.
- Footer: cokelat gelap-hitam dengan teks putih.
- Latar tile foto: putih kosong (foto tidak termuat saat observasi).

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero: sangat besar, spasi huruf lebar, sans-serif.
- Teks tubuh dan footer: kecil, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Header → hero terbagi dua (teks kiri, foto kanan) → tiga tile gambar → footer gelap.
- Header: logo kecil "Orchard Roasters Nine" kiri atas, "Book Now" dan hamburger menu (tiga garis hitam) kanan atas.
- Hero halaman Menu: sama terbaginya (teks kiri, foto kanan).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://orchardroastersnine.example)
1. Header — logo "Orchard Roasters Nine", "Book Now", hamburger menu
2. Hero — "Welcome to" / "Orchard Roasters Nine" (besar, merah koral) / "VIEW MENU"; foto semangkuk makanan di kanan (blank saat observasi)
3. Tiga tile gambar — "Delivery", "Menus", "Find a Orchard Roasters Nine" (foto tidak termuat, area putih kosong)
4. Footer gelap — "We can't wait to see you" + tautan-tautan footer (lihat §7.4)

### Halaman Menu (https://orchardroastersnine.example)
1. Header (sama)
2. Hero — "Explore our Menu" ("Explore" dan "our" hitam, "Menu" besar merah koral); foto di kanan blank/pending; kontrol "Scroll down"
3. Footer — grup tautan footer halaman Menu hanya dari page data, tidak terlihat di screenshot → §12 saja, TIDAK dibangun

## 7. PER SECTION

### 7.1 Header
- Logo kiri atas: "Orchard Roasters Nine" (kecil).
- Kanan atas: "Book Now" dan hamburger menu (tiga garis hitam).
- Hamburger menu tidak dibuka.

### 7.2 Hero homepage
- Verbatim, kiri atas latar krem:
  - "Welcome to" (kecil, di atas headline)
  - "Orchard Roasters Nine" (sangat besar, merah koral)
- Di bawah headline: tautan "VIEW MENU".
- Kanan: foto (semangkuk makanan) — blank pada load pertama; pada load kedua hanya bagian atas foto yang muncul, bagian bawah masih pending.

### 7.3 Tiga tile
- Tiga tile gambar dengan label verbatim:
  - "Delivery"
  - "Menus"
  - "Find a Orchard Roasters Nine"
- Foto ketiga tile tidak termuat: setelah menunggu 10 detik ketiganya masih berupa ruang putih kosong.

### 7.4 Footer homepage (gelap)
- Verbatim:
  - "We can't wait to see you" [terpotong di screenshot]
  - "Explore our world"
  - "Get in touch"
  - "Franchising Opportunities"
  - "Careers"
  - "Gift Cards"
  - "FAQs"
  - "Contact"
  - "Privacy Policy"
  - "Terms and Conditions"
  - "Allergen Information"
  - "Nutritional Information"
  - "Modern Slavery Statement"
  - "Gender Pay Gap Report"
- Bagian bawah footer sebagian tertutup banner cookie (lihat §12), yang tidak ditutup.

### 7.5 Halaman Menu (https://orchardroastersnine.example)
- Heading besar: "Explore our Menu" — "Explore" dan "our" hitam, "Menu" besar merah koral — di atas latar krem bertekstur.
- Separuh kanan hero, tempat foto seharusnya berada, blank/pending.
- Kontrol "Scroll down" ada di halaman.
- Grup tautan footer halaman Menu hanya dari page data (tidak terlihat di screenshot) → §12 saja, TIDAK dibangun.

### 7.6 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)
- (a) Teks "Explore our world" terlihat lengkap di satu tampilan, dan terpotong sebagai "Explore our" di tampilan lain. Keduanya dicatat seperti terlihat; yang terpotong JANGAN dilengkapi.
- (b) Foto hero terlihat blank total pada load pertama, tetapi pada load kedua bagian atas foto sudah muncul sementara bagian bawah masih pending. Keduanya dicatat seperti terlihat.

## 8. KOMPONEN & INTERAKSI

- Tautan: "VIEW MENU", "Book Now", hamburger menu, tiga tile ("Delivery", "Menus", "Find a Orchard Roasters Nine"), tautan footer (§7.4).
- Kontrol "Scroll down" di halaman Menu.
- Tidak ada harga. Tidak ada form yang diisi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Image loading / progressive reveal — foto hero muncul bertahap, bagian atas dulu, melintasi dua load | Load — foto hero | BELUM | tidak tercatat |
| 2 | Hover pada tile "Delivery" dan "Menus" — tidak ada perubahan yang terlihat di screenshot | Hover — tile "Delivery", "Menus" | BELUM | tidak tercatat |
| 3 | Scroll — tidak ada efek fade, slide, atau parallax yang teramati; tile tetap blank saat halaman di-scroll | Scroll — homepage | BELUM | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum: 3 gerakan/elemen.

Catatan §8A: Fade Vue 1s di CSS situs (INSPEKSI TERMINAL di prompt.md) adalah efek loading, BUKAN animasi yang terverifikasi — DILARANG diisi ke §8A. Transisi hover 0.25s di CSS juga tidak diisi karena hover BELUM terverifikasi di observasi browser.

## 9. ALUR

1. Load halaman → foto-foto blank/pending; setelah menunggu 10 detik tile masih kosong; pada load kedua foto hero muncul sebagian (atas saja).
2. Klik "VIEW MENU" (atau "Menus") → halaman Menu (https://orchardroastersnine.example).
3. Scroll ke bawah → tile tetap blank; tidak ada efek scroll yang teramati.
4. Alur "Book Now", "Delivery", "Find a Orchard Roasters Nine", hamburger menu, dan tautan footer: BELUM TERAMATI (tidak diklik / tidak dibuka).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (1919×998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada harga.
- Tidak ada marquee, carousel, atau teks berputar.
- Tidak ada form yang diisi; tidak ada login wall.
- Tidak ada foto yang termuat penuh saat observasi (semua foto blank atau sebagian).

## 12. YANG BELUM PASTI

- Banner cookie hitam di bagian bawah kedua halaman — TIDAK PERNAH direplika di build; teksnya hanya dicatat di sini: "We use cookies to analyse and enhance user experience. Let us know below if you consent for us to use cookies while you use our site. You can update your cookies at any time by clicking the link in the footer. Click the link to review our Privacy Policy." Pilihan yang tampil: "Allow all cookies", "Allow only essential cookies", "Disallow all cookies", plus tab "Cookies settings" di kiri bawah. Banner tidak diklik atau diterima.
- Daftar grup tautan footer halaman Menu hanya dari page data (tidak terlihat di screenshot): "Bookings", "Book a Table", "Menus", "All Day Menu", "Breakfast Menu", "Dessert Menu", "Drinks Menu", "Kids Menu", "Gluten Free Menu", "Dietary Information", "Contact", "FAQ's", "Careers", "Franchising Opportunities", "Tax Strategy", "Gender Pay Report", "Modern Slavery", "Privacy Policy", "Gift Card T&Cs" — §12 saja, TIDAK dibangun.
- Isi hamburger menu: BELUM TERAMATI (tidak dibuka).
- Tujuan tautan "Book Now", "Delivery", "Find a Orchard Roasters Nine", dan tautan footer: BELUM TERAMATI.
- Durasi/easing semua animasi: tidak tercatat (lihat catatan §8A; nilai CSS hanya di INSPEKSI TERMINAL di prompt.md).
- Page title homepage dan halaman Menu: tidak tercatat di laporan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

(Sumber: terminal-inspeksi-batch-54.md, situs 468 — Orchard Roasters Nine. Nilai di bawah ini HANYA yang terukur dari CSS/HTML situs; yang tidak ketemu tetap "tidak tercatat".)

- Homepage: **957.831 byte** (HTTP 200). CSS: **1 file** — `/css/site.css` 6.039 byte.
- Catatan struktur: homepage adalah app shell JS-rendered — HTML mentah TIDAK mengandung satu pun atribut `class="..."` (0 kemunculan), ada `<div id="app">` dan 3 `<script src>`. Konten halaman dirender oleh JavaScript; CSS situs hanya 6 KB.
- Durasi terukur: **0.25s, 1s**
  - Fade Vue: `.fade-enter-active,.fade-leave-active{transition:all 1s ease-in-out}`; `.fade-enter,.fade-leave-to{opacity:0}`
  - Hover: `transition: all .25s ease-in-out` (tombol Quandoo/CTA)
- Easing: ease-in-out
- Keyframes: tidak tercatat (tidak ada `@keyframes` di site.css)
- Font: Festivo, Festivo,sans-serif; Typewriter-Regular; Typewriter-Semibold, Typewriter-Semibold,serif
- Warna (hex): #000, #83aa70, #e95356, #ea5050, #fff; rgb/rgba: tidak tercatat
- Breakpoint: 550px, 725px, 768px, 1024px, 1400px
- Border-radius: tidak tercatat (nilai `border-radius: none` muncul sebagai kata kunci, bukan ukuran)
- Ukuran teks: h1 5.89rem (desktop, letter-spacing 1rem) → 5rem (≤1400px, letter-spacing .33rem) → 4rem (≤1024px, letter-spacing .75rem); h2 2.6rem / 2.5rem / 2rem / 1.56rem; h3 1.4rem / 2rem; p, span 1.4rem; input/select/textarea 0.75rem; 1.1rem, 1.3rem, 1.5rem, 9rem, 11rem, 12.76rem (nilai-nilai tersebar di berbagai rule)
- Inline style: 1 atribut `style="..."` di homepage (`display:none;visibility:hidden`); 0 blok `<style>` inline
- H1: TIDAK ADA tag `<h1>` di HTML mentah (konten dirender JS — bukan bukti tidak ada h1 di halaman render); rule CSS `h1` ada (lihat ukuran teks di atas)
- Container/grid: tidak tercatat di HTML mentah (app shell, tanpa class); di CSS: `#app>main{margin-top:15vh}` (≤725px), `.scroll-height{min-height:400px!important}`
- Cross-check string "Welcome to": KETEMU — 1 baris di HTML homepage (di meta/JSON payload halaman, karena konten dirender JS)
- Terkait §8A laporan:
  - Fade Vue 1s ease-in-out adalah efek loading — DILARANG diisi ke §8A; §8A No. 1 (image loading) tetap "tidak tercatat".
  - Hover CTA 0.25s ease-in-out tidak dipetakan ke §8A karena hover BELUM terverifikasi di observasi browser.
- Yang belum teramati: ukuran h1 di halaman render; max-width container; border-radius.
