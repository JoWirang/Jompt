# Spesifikasi Replika 1:1 — Studio Curriculum Works

- **URL:** studiocurriculumworks.example
- **JENIS SITUS:** Proyek tipografi / type design (situs proyek kursus Typography & Interaction)
- **Tanggal observasi:** 29 Nov 2026 ~13:58 Makkah (tugas browser 13:26–13:58, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-132-dps-siteinspire (laporan-inspeksi-batch-132-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Situs proyek tipografi satu halaman utama plus satu halaman kedua (ITALICS) yang dibuka dari tautan homepage.
- Homepage load 1 dan reload (load 2) identik. Tidak ada banner atau modal cookie di screenshot mana pun.
- Struktur: pita merah terang di atas dengan judul dan tiga tautan besar; di bawahnya pita nyaris hitam berisi pernyataan panjang dan satu paragraf; area merah besar di tengah tempat gambar diharapkan tetapi tidak ada gambar terlihat; footer hitam.
- Baris tipis hitam di tepi kiri dan kanan halaman.
- §8A parent: 0/1 — satu-satunya baris animasi BELUM (hover style swap, tanpa gerak).

## 2. Struktur

- Banyak halaman (homepage + halaman ITALICS; tautan WYSIWYG dan TYPEFACE AS PROGRAMME tidak dibuka — perilakunya BELUM TERAMATI).
- Halaman utama: homepage (studiocurriculumworks.example)
- Halaman kedua: ITALICS (studiocurriculumworks.example) — hanya bagian atas yang tertangkap (halaman tidak di-scroll), dibangun sebagai view atas di replika (lihat §9 dan §11).
- Urutan homepage dari atas ke bawah: pita merah (judul + pernyataan + tiga tautan besar) → pita nyaris hitam (paragraf panjang) → area merah besar (gambar tidak terlihat) → "Made with Loopworks" → footer hitam.

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Warna: merah terang (pita atas dan area tengah), nyaris hitam / cokelat-hitam sangat gelap (pita pernyataan), hitam (footer dan baris tepi), teks putih dan hitam.
- Tipografi: huruf display gaya piksel yang sangat besar dan tebal untuk judul dan tiga tautan besar; sans berat yang besar untuk pernyataan; sans polos kecil untuk paragraf dan footer.
- Tidak ada nama font atau kode hex yang dipublikasikan di section ini; nama-nama di baris footer "Typefaces Used: …" adalah teks situs verbatim di §7, bukan spesifikasi font untuk build.

## 4. Header

- Tidak ada header navigasi terpisah; bagian atas halaman adalah pita merah terang berisi judul.
- Judul: "TYPE" / "Studio Curriculum Works" — sangat besar, bertumpuk (dua baris), di atas pita merah terang.
- Di ronde hover 2, header "TYPE / Studio Curriculum Works" tampak terdistorsi, dengan outline putus-putus menumpuk huruf solid (lihat §11) — anomali yang terdokumentasi, bukan perilaku yang dibangun ulang.
- Baris tipis hitam di tepi kiri dan kanan halaman.

## 5. Hero

- Pita merah terang di atas berfungsi sebagai hero.
- Pernyataan besar di dalamnya: "Studio Curriculum Works INVESTIGATES HOW DIGITAL TOOLS HAVE TURNED TYPOGRAPHY INTO A FLUID, PROGRAMMABLE PRACTICE WHERE MAKING AND DESIGNING MERGE."
- Tiga tautan sangat besar di bawah pernyataan, masing-masing dengan tanda kecil mirip panah: "ITALICS" / "WYSIWYG" / "TYPEFACE AS PROGRAMME".
- Hover pada tautan mengubah huruf dari solid hitam menjadi gaya outline putus-putus / bertitik (lihat §8A r1 — BELUM, style swap tanpa gerak).

## 6. Section demi section

### 6.1 Pita merah atas (hero)

- Judul "TYPE" / "Studio Curriculum Works", pernyataan besar, tiga tautan besar (lihat §5 dan §7).

### 6.2 Pita nyaris hitam (pernyataan + paragraf)

- Paragraf panjang: "Type design—and typography more broadly—has become fluid, iterative, and increasingly programmable in the era of digital tools. As interfaces and software reshape the way letterforms are made, the boundaries between production and design begin to blur. What once felt like a linear process with a clear endpoint now resembles an open system: there is no true “final” result, only the moment when the designer chooses to stop. In this shifting landscape, the project frames typography as something continuously developed, exposed, and revealed through the tools that produce it."
- "Made with Loopworks" — kata terakhir digarisbawahi dan miring.

### 6.3 Area merah besar (gambar tidak terlihat)

- Area merah besar di tengah halaman, tempat gambar diharapkan, tetapi tidak ada gambar terlihat di screenshot (browser melaporkan gambar pending, 0×0, di tampilan yang di-scroll).
- Di replika: blok placeholder berlabel (lihat §11).

### 6.4 Footer hitam

- "Studio Curriculum Works" dalam huruf gaya piksel, merah di atas hitam.
- "Typefaces Used: Pixel Sixty, Benchmark, Narrow Grotesk, Grotesk" — TEKS SAJA (lihat §11).
- "Designed and developed by Mara Quell for the Typography & Interaction course at The Halden School of Design"
- "© 2025 MARA QUELL"

## 7. Teks Verbatim

- "TYPE" / "Studio Curriculum Works"
- "Studio Curriculum Works INVESTIGATES HOW DIGITAL TOOLS HAVE TURNED TYPOGRAPHY INTO A FLUID, PROGRAMMABLE PRACTICE WHERE MAKING AND DESIGNING MERGE."
- "ITALICS" / "WYSIWYG" / "TYPEFACE AS PROGRAMME"
- "Type design—and typography more broadly—has become fluid, iterative, and increasingly programmable in the era of digital tools. As interfaces and software reshape the way letterforms are made, the boundaries between production and design begin to blur. What once felt like a linear process with a clear endpoint now resembles an open system: there is no true “final” result, only the moment when the designer chooses to stop. In this shifting landscape, the project frames typography as something continuously developed, exposed, and revealed through the tools that produce it."
- "Made with Loopworks"
- "Studio Curriculum Works" (footer)
- "Typefaces Used: Pixel Sixty, Benchmark, Narrow Grotesk, Grotesk"
- "Designed and developed by Mara Quell for the Typography & Interaction course at The Halden School of Design"
- "© 2025 MARA QUELL"
- Halaman kedua ITALICS (§9): "ITALICS", "Ilya Varek", "Letters from The Temporary State", "March 26, 2019", "YOU SHOULD START MAKING ITALICS IF YOU WANT PEOPLE TO BUY YOUR FONTS.", "Friendly advice,", "2017", "Is It Really Necessary?"

## 8. Animasi & Interaksi

- Hover pada tiga tautan besar: huruf berubah dari solid hitam menjadi gaya outline putus-putus / bertitik; tautan yang tidak di-hover tetap solid — kecuali di ronde hover 2, header "TYPE / Studio Curriculum Works" juga tampak terdistorsi dengan outline putus-putus menumpuk huruf solid (lihat §11).
- Tidak ada gerakan yang diamati secara kontinu. Tidak ada loader, preloader, atau auto-advance yang terlihat.
- Klik tautan "ITALICS" membuka halaman kedua (§9). Perilaku klik "WYSIWYG" dan "TYPEFACE AS PROGRAMME": BELUM TERAMATI (tidak diklik).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hover | Tiga tautan besar homepage ("ITALICS", "WYSIWYG", "TYPEFACE AS PROGRAMME"); di satu still, header "TYPE / Studio Curriculum Works" juga | Huruf solid menjadi huruf outline putus-putus / bertitik | BELUM | tidak tercatat | Hover style swap, tanpa gerak; terminal: hover tanpa transition/durasi (swap instan); dibangun sebagai hover state instan tanpa gerak |

Terdokumentasi: 0 gerakan Terverifikasi. Belum teramati: 1 gerakan/elemen.

## 9. Halaman Kedua

- Halaman: ITALICS — studiocurriculumworks.example — diklik dari tautan homepage. Hanya bagian atas yang tertangkap (halaman kedua TIDAK di-scroll) → dibangun sebagai view atas di replika + §11.
- Tampilan atas: bar hitam di atas dengan "ITALICS" dalam huruf piksel merah; empat judul "ITALICS" bertumpuk sangat besar dengan gaya berbeda di atas bidang merah terang — yang tengah solid hitam, yang lain gaya outline putus-putus.
- "Ilya Varek", "Letters from The Temporary State", "March 26, 2019"
- "YOU SHOULD START MAKING ITALICS IF YOU WANT PEOPLE TO BUY YOUR FONTS."
- "Friendly advice," / "2017"
- Judul "Is It Really Necessary?" dan awal paragraf, terpotong di tepi kanan screenshot.
- Reload akhir: identik dengan tampilan pertama halaman itu.
- Isi halaman ITALICS di bawah bagian atas: tidak teramati (tidak di-scroll).

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- Area merah besar di tengah homepage tempat gambar diharapkan, tetapi tidak ada gambar terlihat (gambar pending, 0×0): di replika dibangun sebagai blok placeholder berlabel "[GAMBAR] image.gif — gambar tidak terlihat saat observasi", bukan gambar asli.
- Halaman kedua ITALICS hanya bagian atas yang tertangkap (tidak di-scroll): di replika dibangun sebagai view atas saja; isi di bawah bagian atas tidak dibangun dan tidak ditebak.
- Header "TYPE / Studio Curriculum Works" terdistorsi di ronde hover 2 (outline putus-putus menumpuk huruf solid): anomali yang terdokumentasi — di replika header dibangun normal (solid), distorsi tidak direplika.
- Footer "Typefaces Used: Pixel Sixty, Benchmark, Narrow Grotesk, Grotesk" adalah TEKS SAJA: dibangun sebagai teks verbatim di footer; JANGAN dijadikan font-family di CSS build (build memakai keluarga generik saja).
- Stand-in di replika: area gambar tengah memakai blok placeholder berlabel (lihat di atas); tidak ada stand-in berwaktu.
- Nilai terminal (animasi headline 38 detik linear infinite pada H1 #type) adalah nilai CSS terukur, TETAPI elemen itu tidak teramati sebagai animasi di screenshot — nilai itu terminal-only, TIDAK masuk §8A dan TIDAK dibangun sebagai animasi di replika. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.
- Tautan "WYSIWYG" dan "TYPEFACE AS PROGRAMME" tidak diklik; halaman tujuannya BELUM TERAMATI dan tidak dibangun sebagai view.
- Tidak ada banner cookie / modal; tidak ada yang diklik untuk cookie.

## 12. Cookie & Data

- Cookie: tidak ada banner atau modal cookie yang terlihat di situs ini; tidak ada yang diklik.
- Data: tidak ada teks yang dikutip dari page data saja — semua teks di atas terbaca di screenshot.
- Cek silang curl parent (29 Nov ~13:59 Makkah): homepage HTTP 200, 5.231 byte ("Studio Curriculum Works" 4×).
