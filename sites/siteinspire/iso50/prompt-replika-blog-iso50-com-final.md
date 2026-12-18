# Prompt Final Replika 1:1 — Dispatch Press Collective (dispatchpresscollective.example) — DPS #270 (gabungan No. 470)

- **URL:** https://dispatchpresscollective.example
- **JENIS SITUS:** Blog WordPress musisi/artis (Tycho / Dispatch Press Collective) — 440 halaman
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03 (live browser Env 1, load 2×, desktop 1919×998)
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md + replika-blog-iso50-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang blog Dispatch Press Collective (https://dispatchpresscollective.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI. Salin persis seperti di spesifikasi.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN buat footer karangan — footer homepage TIDAK tercapai.
5. JANGAN UBAH MODEL INTERAKSI. Gambar dan embedded player yang muncul terlambat adalah loading, bukan animasi yang direplika.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage (440 halaman) + About. Jangan jadikan satu halaman.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi gerak yang terverifikasi di situs ini.
10. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto banner dan thumbnail yang tidak termuat penuh dibangun sebagai placeholder; catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published". Hex/font di prompt ini SAH hanya di section INSPEKSI TERMINAL dan hanya yang terukur dari CSS situs.
13. Durasi/easing animasi HANYA kalau teramati dan terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. PERHATIAN: durasi 0.2s / 0.3s di CSS hanya ada di audio-player.css dan tidak memetakan ke satu pun item §8A, jadi §8A tetap "tidak tercatat".
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan.
15. KONTRADIKSI DICATAT APA ADANYA DI KEDUA SISI. Tidak ada kontradiksi yang tercatat untuk situs ini.
16. Teks terpotong ditulis apa adanya (jangan dilengkapi). Teks tampil di build = copy situs saja, tanpa catatan Indonesia/meta — "[terpotong]", "Catatan:" dll. JANGAN muncul sebagai teks tampil.
17. Banner cookie/persetujuan TIDAK PERNAH direplika di build. Pop-up newsletter/diskon + chat widget hanya §12. Baris footer About hanya dari page data → §12 saja, TIDAK dibangun.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Dispatch Press Collective (dispatchpresscollective.example)

- **URL:** https://dispatchpresscollective.example
- **JENIS SITUS:** Blog WordPress musisi/artis (Tycho / Dispatch Press Collective) — 440 halaman
- **DPS:** DPS #270 (gabungan No. 470)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03 (live browser Env 1, load 2×, desktop 1919×998)
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Dispatch Press Collective (dispatchpresscollective.example)
- URL: https://dispatchpresscollective.example
- Jenis situs: Blog WordPress musisi/artis (Tycho / Dispatch Press Collective), 440 halaman
- Tanggal observasi: 28 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Banyak halaman (blog 440 halaman).
- Halaman utama: homepage (https://dispatchpresscollective.example)
- Halaman kedua: About Dispatch Press Collective (https://dispatchpresscollective.example) — dicapai dari navigasi "ABOUT".
- Navigasi "PORTFOLIO", "SHOP", "TYCHOMUSIC", "CONTACT", "TWITTER", "JOIN": tujuan BELUM TERAMATI (tidak diklik).
- Footer homepage TIDAK tercapai (halaman diambil sampel dengan scroll beberapa layar, bukan sampai footer jauh) → §12.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar: nyaris hitam / cokelat sangat gelap.
- Judul dan wordmark: emas-kecokelatan.
- Teks tubuh: abu pucat.
- Navigasi: huruf kapital kecil, sans-serif.
- Judul post: serif.
- Sampul playlist: merah, krem, dan biru pucat.

## 4. TIPOGRAFI

(described, no font names published)

- Navigasi: sans-serif kecil huruf kapital.
- Judul post: serif.
- Teks tubuh: kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Layout blog klasik: kolom post di tengah + sidebar kanan yang panjang.
- Atas: wordmark "Dispatch Press Collective" emas + "RSS" kanan atas, baris navigasi, lalu foto banner lebar (sunset di atas laut).
- Sidebar: sampul playlist, kotak search, thumbnail featured post, contributors, links, categories, archives, meta.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://dispatchpresscollective.example)
1. Header — wordmark "Dispatch Press Collective" emas, "RSS" kanan atas, navigasi "PORTFOLIO" "SHOP" "TYCHOMUSIC" "ABOUT" "CONTACT" "TWITTER" "JOIN"
2. Foto banner lebar — sunset di atas laut
3. Kolom post + sidebar kanan (lihat §7.2–7.3)
4. Pagination — "OLDER ENTRIES", "Page 1 of 440"
5. Footer homepage — TIDAK tercapai → §12

### Halaman About (https://dispatchpresscollective.example)
1. Header (sama)
2. Kolom konten — heading "ABOUT Dispatch Press Collective", byline, "Short Answer:", "Long Answer:" (lihat §7.4)
3. Sidebar yang sama di kanan
4. Section komentar ("119 COMMENTS") di bawah fold → §12
5. Baris footer About hanya dari page data → §12 saja, TIDAK dibangun

## 7. PER SECTION

### 7.1 Header
- Wordmark emas "Dispatch Press Collective" di atas; "RSS" di kanan atas.
- Baris navigasi verbatim: "PORTFOLIO", "SHOP", "TYCHOMUSIC", "ABOUT", "CONTACT", "TWITTER", "JOIN".
- Foto banner lebar di bawah navigasi: sunset di atas laut.

### 7.2 Post pertama dan kedua
- Post pertama, verbatim:
  - "Tycho – Weather (Live at the Greek Theatre)"
  - "POSTED BY SCOTT"
  - "09/10/20"
  - "1 COMMENT"
- Post kedua, verbatim:
  - "Tycho – Weather (Official Video)"
  - "09/09/20"
  - "0 COMMENTS"
- Setiap post: judul, byline, embedded player, excerpt.
- Post terbaru bertanggal 09/10/20 — blog tampaknya tidak diperbarui sejak 2020.

### 7.3 Sidebar kanan
- Verbatim:
  - "PLAYLIST"
  - "Dispatch Press Collective Playlist 17"
  - "PLAYLIST ARCHIVE"
  - "SEARCH" (tombol di samping kotak search)
  - "FEATURED POSTS"
  - "Heathered Pearls: Salvaged Cop…" [terpotong]
  - "Japan / Australia '19 Posters"
  - "Special Requests + Baltra + Tree…" [terpotong]
  - "DIY Easy Artwork: Download"
  - "New Tycho Single: Easy"
- Sidebar juga memuat daftar contributors, links, categories, archives, dan meta (isinya tidak dikutip di laporan → §12).
- Pagination di bawah kolom post: "OLDER ENTRIES", "Page 1 of 440".

### 7.4 Halaman About (https://dispatchpresscollective.example)
- Heading: "ABOUT Dispatch Press Collective".
- Verbatim:
  - "POSTED BY SCOTT"
  - "09/11/07"
  - "This was written in 2007 and is outdated. I'll try to update in the near future."
  - "Short Answer:"
  - "Name: Scott Hansen"
  - "Location: San Francisco"
  - "Occupation: Artist / Musician (Tycho)"
  - "Dispatch Press Collective: My design pseudonym"
  - "Current authors on the Dispatch Press Collective Blog:"
  - "Scott Hansen (Dispatch Press Collective)", "View all posts by Scott"
  - "Jakub Alexander – Music/Culture Contributor"
  - "Alex Cornell – Design Contributor"
  - "Sam Valenti IV – Music / Culture Contributor"
  - "Beamer Wilkins – Music/Culture Contributor"
  - "Long Answer:"
  - "I am a San Francisco, California based musician (Tycho) and artist (Dispatch Press Collective). I created the Dispatch Press Collective site originally to house my design work in a portfolio format but over the years it has grown to encompass a shop, clothing line, and blog." [terpotong — paragraf berlanjut di bawah fold screenshot]
- Sidebar yang sama (Playlist, Featured Posts) tampil di kanan.
- Section komentar ("119 COMMENTS") berada di bawah fold → §12.

### 7.5 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)
- Tidak ada kontradiksi internal yang tercatat di laporan untuk situs ini.

## 8. KOMPONEN & INTERAKSI

- Tautan navigasi, judul post, tombol "SEARCH" di samping kotak search, "OLDER ENTRIES".
- Daftar tautan sidebar (featured posts, contributors, links, categories, archives).
- Tidak ada harga. Tidak ada form yang diisi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover pada judul featured post dan tautan "ABOUT" — tidak ada perubahan yang terlihat di screenshot | Hover — featured post, "ABOUT" | BELUM | tidak tercatat |
| 2 | Scroll — tidak ada efek fade, parallax, atau efek scroll lain yang teramati; post dan sidebar hanya bergerak bersama halaman | Scroll — homepage | BELUM | tidak tercatat |
| 3 | Load progresif — gambar dan embedded player muncul bertahap / terlambat melintasi dua load | Load — gambar, embedded player | BELUM | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum: 3 gerakan/elemen. Tidak ada animasi lain yang terdeteksi.

Catatan §8A: Durasi 0.2s / 0.3s di CSS situs (INSPEKSI TERMINAL di prompt.md) hanya ada di audio-player.css dan tidak memetakan ke satu pun item §8A di atas, jadi §8A tetap "tidak tercatat".

## 9. ALUR

1. Load halaman → media lambat: lima thumbnail sidebar pending (blank) dan embedded player tampil sebagai persegi hitam kosong besar; pada load kedua thumbnail sudah termuat dan embed YouTube pertama me-render (still live-performance).
2. Scroll ke bawah → post dan sidebar bergerak bersama halaman; footer homepage tidak tercapai.
3. Klik "ABOUT" → halaman About (https://dispatchpresscollective.example).
4. Alur "PORTFOLIO", "SHOP", "TYCHOMUSIC", "CONTACT", "TWITTER", "JOIN", "OLDER ENTRIES", dan tautan sidebar: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (1919×998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada harga.
- Tidak ada marquee, carousel, atau teks berputar.
- Tidak ada banner cookie di halaman yang dikunjungi.
- Tidak ada form yang diisi; tidak ada login wall (tautan "Log in" ada di daftar Meta sidebar; tidak digunakan).

## 12. YANG BELUM PASTI

- Footer homepage: TIDAK tercapai (homepage 440 halaman, hanya diambil sampel dengan scroll beberapa layar) → §12 saja, TIDAK dibangun.
- Baris footer halaman About "© Dispatch Press Collective/S. Hansen. All Rights Reserved." beserta "Entries (RSS)" dan "Comments (RSS)" hanya dari page data (di bawah fold screenshot) → §12 saja, TIDAK dibangun.
- Section komentar halaman About ("119 COMMENTS") di bawah fold → §12 saja, TIDAK dibangun.
- Isi daftar sidebar contributors, links, categories, archives, dan meta: tidak dikutip di laporan → §12 saja, TIDAK dibangun.
- Kelanjutan paragraf "Long Answer:" di bawah fold: BELUM TERAMATI.
- Tujuan navigasi "PORTFOLIO", "SHOP", "TYCHOMUSIC", "CONTACT", "TWITTER", "JOIN" dan tautan sidebar: BELUM TERAMATI.
- Durasi/easing semua animasi: tidak tercatat (nilai CSS hanya di INSPEKSI TERMINAL di prompt.md).
- Page title homepage dan halaman About: tidak tercatat di laporan.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

(Sumber: terminal-inspeksi-batch-54.md, situs 470 — Dispatch Press Collective. Nilai di bawah ini HANYA yang terukur dari CSS/HTML situs; yang tidak ketemu tetap "tidak tercatat".)

- Homepage: **125.470 byte** (HTTP 200). CSS: **6 file** (3 di antaranya via `@import` dari style.css utama)
  - `/wp-content/themes/iso4/style.css` — HTTP 200 — 544 byte (hanya header tema + 3 `@import`)
  - `/wp-content/themes/iso4/css/reset.css` — HTTP 200 — 1.718 byte
  - `/wp-content/themes/iso4/css/layout.css` — HTTP 200 — 604 byte
  - `/wp-content/themes/iso4/css/typography.css` — HTTP 200 — 16.465 byte
  - `/wp-content/themes/iso4/audio-player.css` — HTTP 200 — 2.796 byte
  - `/wp-content/themes/iso4/css/basic-jquery-slider.css` — HTTP 200 — 1.047 byte
- Durasi terukur: **0.2s, 0.3s** (keduanya hanya di audio-player.css: `transition: all 0.2s ease-in`, `all 0.3s ease-in`); di typography.css / layout.css / reset.css / slider: tidak tercatat
- Easing: ease-in (audio-player.css saja); selain itu tidak tercatat
- Keyframes: tidak tercatat (di semua 6 file)
- Font (typography.css): "Helvetica Neue", helvetica, arial, sans-serif; "Lucida Grande", Verdana, arial, sans-serif; Verdana, arial, sans-serif
- Warna (hex): reset.css #000, #cccccc, #ff9; layout.css #443200; typography.css #0e0700, #160e03, #1D1500, #1a0f02, #1b1203, #1b1204, #1d1500, #1e1500, #241704, #281c06, #291c07, #2a1b04, #2b1d00, #312408, #399495, #3e8d90, #443200, #503B00, #503b00, #564210, #5aaaab, #604700, #629294, #6E8453, #6e8453, #705B23, #909839, #997c2f, #9e802e, #9f2d08, #ac4209, #b3912b, #b43912, #c1a045, #d0ecec, #fff, #fff8de; audio-player.css #0a0500, #221706, #5c7549, #c1a045; slider #fff + rgba(255,255,255,0.3), rgba(255,255,255,0.8)
- Breakpoint: tidak tercatat (tidak ada `@media` di keenam file CSS)
- Border-radius: 5px (basic-jquery-slider.css saja); selain itu tidak tercatat
- Ukuran teks: body 62.5% (typography.css); 9px, 10px, 13px, 26px, 0.8em, 0.9em, 1em, 1.1em; reset.css font-size 100%
- Inline style: 14 atribut `style="..."` di homepage (contoh: `background-image: url([generated-placeholder — dispatchpresscollective.example]);`, `border: 0; width: 100%; height: 120px;`, `width: 460px` — iframe embed); 5 blok `<style>` inline
- H1: 1 tag `<h1>` berisi link "Dispatch Press Collective" (logo: `h1 a` 92×17px, background logo.png, text-indent −9999px, margin 15px atas / 19px bawah); ukuran font h1 tidak tercatat secara terpisah
- Container/grid: `#container{width:842px;margin:25px auto;text-align:left}`; kolom `#content_one` 450px (float left), `#content_two` 222px + border kiri/kanan `1px dashed #443200`, `#content_three` 120px (float right) — layout float 3 kolom, bukan grid modern
- Cross-check string "Dispatch Press Collective": KETEMU — 25 baris di HTML homepage
- Terkait §8A laporan:
  - Durasi 0.2s / 0.3s ease-in hanya ada di audio-player.css dan tidak memetakan ke satu pun item §8A (hover, scroll, load progresif); §8A tetap "tidak tercatat".
- Yang belum teramati: ukuran font h1; breakpoint (tidak ada `@media`); durasi di CSS tema utama.
