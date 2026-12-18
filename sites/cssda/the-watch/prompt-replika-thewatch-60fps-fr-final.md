# Prompt Final Replika 1:1 — Lumen Craft East

- **URL:** https://lumencrafteast.example
- **JENIS SITUS:** Landing jam tangan 3D (showcase satu halaman, scroll-driven, tanpa header/nav/footer)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-19-cssda (laporan-inspeksi-batch-19.md) + replika-thewatch-60fps-fr-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Lumen Craft East (https://lumencrafteast.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA header / nav / footer sama sekali — JANGAN tambahkan bar logo, menu, link, atau footer; TIDAK ADA tombol beli dan TIDAK ADA harga di mana pun. TIDAK ADA halaman kedua — jangan tebak URL.
5. JANGAN TAMBAH HARGA ATAU TEKS. Judul tab awalnya harfiah "meta.title" (defect) — catat, jangan "perbaiki" jadi judul lain di build pertama; judul setelah loading "FS 60P - The timeless automatic watch by Lumen Craft East". Teks "Case & Finishes — ..." dan "Dial & Complications — ..." terpotong — JANGAN dilengkapi. Teks "Sport Chronograph" TANPA titik akhir — salin persis.
6. JANGAN UBAH MODEL INTERAKSI. Jam 3D berputar, meledak menjadi parts, dan terakit kembali saat scroll; latar memudar abu-abu pucat → hitam → abu-abu muda. Kontrol "SWAP" (×4), "HOLD TO EXPLORE", "SELECT MODEL", dan pemilih warna (Silver Steel / Deep Black / Pure Gold / Rose Gold) TIDAK PERNAH tampil secara terlihat — JANGAN tampilkan sebagai kontrol yang terlihat; catat sebagai data halaman saja. Tabel parts "MODEL 146GR" hanya ada di data halaman, tidak pernah ter-render — tampilkan sebagai catatan data halaman, bukan sebagai tabel yang terlihat.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini SATU HALAMAN — satu urutan 3D scroll-driven berkesinambungan, tanpa seksi konvensional atau footer. Jangan jadikan halaman terpisah; jangan tambah halaman kedua.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Lumen Craft East

- **URL:** https://lumencrafteast.example
- **JENIS SITUS:** Landing jam tangan 3D (showcase satu halaman, scroll-driven, tanpa header/nav/footer)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-19-cssda (laporan-inspeksi-batch-19.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Lumen Craft East (FS 60P — "The timeless automatic watch by Lumen Craft East")
- URL: https://lumencrafteast.example
- Judul tab: awalnya secara harfiah "meta.title" saat pertama tampil (DEFECT — catat); setelah loading "FS 60P - The timeless automatic watch by Lumen Craft East"
- Jenis situs: Landing jam tangan 3D (showcase satu halaman)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- SATU halaman (single page) — satu urutan 3D scroll-driven berkesinambungan, tanpa seksi konvensional atau footer.
- Halaman utama: https://lumencrafteast.example
- Halaman kedua: TIDAK ADA. Situs tidak berisi link internal sama sekali (tanpa nav, tanpa footer, tanpa link yang bisa diklik di data halaman), jadi tidak ada halaman kedua yang bisa dibuka. Tidak ada URL yang ditebak.

## 3. PALET WARNA

- Latar: gradien abu-abu pucat ke hitam (abu-abu pucat di hero dan akhir scroll, hitam di bagian movement).
- Teks: hitam dan putih; teks sekunder abu-abu.
- Jam: silver (steel) dan emas (gear, tourbillon).
- Aksen: busur hitam pada cincin loader; bidang partikel/stardust putih di atas hitam (bagian movement) dan abu-abu gelap di atas abu-abu muda (akhir scroll).
- Tidak ada kode warna yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Huruf display sans-serif bold raksasa untuk kata-kata besar ("FS60P", "FS—60P", "THE TIMELESS", "AUTOMATIC", "60P" vertikal, "P 0 6 S F P 0 6 S F").
- Huruf sans-serif tebal sedang untuk judul seksi ("Chronograph", "Automatic Movement", "Self-Winding Movement", "Reliability", "Classic Edition", "Sport Chronograph").
- Teks isi sans-serif kecil berwarna abu-abu.
- Tidak ada nama font yang dipublikasikan.

## 5. LAYOUT UMUM

- Satu halaman penuh dengan urutan vertikal yang digerakkan scroll (scroll-driven 3D sequence).
- Tiap "seksi" memenuhi satu layar penuh (viewport height), jam 3D berada di tengah dan berubah posisi/sudut mengikuti scroll.
- Tidak ada header, tidak ada nav, tidak ada footer.
- Tidak ada tombol beli, tidak ada harga, tidak ada form di mana pun.

## 6. URUTAN SECTION PER HALAMAN

### Satu-satunya halaman (https://lumencrafteast.example)

1. Loader (kedua load identik)
2. Hero ("FS60P" raksasa + jam 3D silver-steel + "MODEL" / "146GR" + "Color" / "Silver Steel")
3. "FS 60P" / "THE TIMELESS AUTOMATIC 60MM WATCH" (jam berputar ke sudut samping)
4. "Chronograph"
5. "Automatic Movement"
6. Huruf dekoratif "P 0 6 S F P 0 6 S F"
7. Exploded view (kristal + sekrup melayang, "60P" vertikal, label parts, "Case & Finishes — ..." / "Dial & Complications — ..." terpotong)
8. "FS 60P" / "THE HIGHLY PRECISE AUTOMATIC MOVEMENT" (close-up movement di stardust gelap + "MECHANICAL HEART")
9. "Self-Winding Movement"
10. "Reliability"
11. Edisi ("Classic Edition" + "Sport Chronograph")
12. Daftar parts "MODEL 146GR" (hanya di data halaman — tidak pernah ter-render)
13. Akhir scroll (jam terakit kembali menghadap depan di atas partikel abu-abu muda)
14. Footer: TIDAK ADA

## 7. PER SECTION

### 7.1 Loader (kedua load)

- Layar abu-abu pucat.
- Garis lingkaran tipis raksasa dengan busur sedikit lebih gelap (busur cincin loader bergerak).
- Teks tengah "Now loading" ("Now" abu-abu, "loading" hitam).
- Load kedua identik dengan load pertama.
- Judul tab saat pertama tampil secara harfiah "meta.title"; setelah loading "FS 60P - The timeless automatic watch by Lumen Craft East".

### 7.2 Header / nav

- TIDAK ADA sama sekali — tidak ada bar logo, menu, link, ikon search/cart/akun/bahasa di mana pun di halaman.
- Kontrol data halaman yang TIDAK PERNAH tampil secara terlihat di screenshot hero: "SWAP" (×4), "HOLD TO EXPLORE", "SELECT MODEL", warna "Silver Steel", "Deep Black", "Pure Gold", "Rose Gold" — catat sebagai data halaman saja, jangan tampilkan sebagai kontrol yang terlihat.

### 7.3 Hero

- Latar abu-abu pucat.
- Huruf hitam raksasa "FS60P" di belakang jam 3D silver-steel.
- Jam 3D: dial sunburst hitam, subdial moonphase di 12, tourbillon open-heart di 6 menampilkan gear emas, jendela tanggal menampilkan "26" di 3, "AUTOMATIC CHRONOGRAPH" tercetak di dial, bracelet link steel.
- Garis lingkaran tipis besar di belakang jam dengan segmen wedge abu-abu dan busur hitam.
- Kiri bawah: "MODEL" (abu-abu) / "146GR" (hitam), dan di bawah "Color" / "Silver Steel".

### 7.4 "FS 60P" / "THE TIMELESS AUTOMATIC 60MM WATCH"

- Judul: "FS 60P" / "THE TIMELESS AUTOMATIC 60MM WATCH".
- Jam berputar ke sudut samping (bracelet melengkung, dial dengan moonphase dan tourbillon).
- Kata raksasa "FS—60P", "THE TIMELESS", "AUTOMATIC" bergeser di belakang jam.

### 7.5 "Chronograph"

- Judul: "Chronograph".
- Teks isi verbatim:
  > "A contemporary interpretation of the chronograph, combining precision engineering with refined aesthetics. Designed to capture every moment with accuracy and elegance."

### 7.6 "Automatic Movement"

- Judul: "Automatic Movement".
- Teks isi verbatim:
  > "Powered by a high-performance automatic calibre, delivering reliable precision and a smooth, continuous motion visible through every detail of the dial."

### 7.7 Huruf dekoratif

- Huruf dekoratif: "P 0 6 S F P 0 6 S F".

### 7.8 Exploded view

- Jam terlihat dari samping dengan kristal dan sekrup melayang ke kiri, "60P" vertikal raksasa di belakang.
- Label: "Click to explore", "Tourbillon", "Mainplate", "Dial", "Barrel", "Backplate", "Weight".
- "Click to explore" tampil sebagai label; kliknya TIDAK diuji — perilakunya BELUM TERAMATI.
- Dua paragraf terpotong di tengah kalimat (salin fragmen persis seperti di laporan, jangan dilengkapi):
  - "Case & Finishes — Crafted with meticulous attention to detail, the case alternates between polished and satin-brushed..."
  - "Dial & Complications — The dial reveals a layered composition with refined textures and carefully balanced subdials. Each e..."
- Kedua paragraf terpotong di data halaman dan tidak sepenuhnya terbaca di layar.

### 7.9 "FS 60P" / "THE HIGHLY PRECISE AUTOMATIC MOVEMENT"

- Judul: "FS 60P" / "THE HIGHLY PRECISE AUTOMATIC MOVEMENT".
- Close-up movement sendirian (movement hitam, gear emas, tourbillon, angka cincin tanggal 8–31 di sekeliling tepi) di atas bidang partikel/stardust gelap.
- Teks samar: "MECHANICAL HEART".

### 7.10 "Self-Winding Movement"

- Judul: "Self-Winding Movement".
- Teks isi verbatim:
  > "The movement regulates the balance wheel for consistent and precise timing."

### 7.11 "Reliability"

- Judul: "Reliability".
- Teks isi verbatim:
  > "Built to maintain steady performance in a variety of conditions."

### 7.12 Edisi

- "Classic Edition" — teks isi verbatim:
  > "A timeless design combining elegance and precision for everyday wear."
- "Sport Chronograph" — teks isi verbatim (tanpa titik akhir — salin persis):
  > "Durable and dynamic, crafted for active lifestyles without compromising style"

### 7.13 Daftar parts "MODEL 146GR" (data halaman — TIDAK terlihat ter-render)

- Daftar parts berjudul "MODEL 146GR" (tiap baris juga berlabel "Mechanism").
- Isi daftar (dari data halaman):
  - Dial 01 / 11 Gr
  - Hands 02 / 1 Gr
  - Crystal 03 / 12 Gr
  - Bezel 04 / 16 Gr
  - Lugs 05 / 18 Gr
  - Strap 06 / 34 Gr
  - Buckle 07 / 8 Gr
  - Crown 08 / 3 Gr
  - Caseback 09 / 14 Gr
  - Movement 10 / 29 Gr
- Berat parts berjumlah 146 Gr, cocok dengan "MODEL 146GR".
- CATATAN PENTING: tabel daftar parts ada di data halaman tapi TIDAK PERNAH terlihat sebagai tabel yang ter-render di screenshot mana pun (tampaknya berada di belakang canvas 3D) — BELUM TERAMATI sebagai tampilan. Jangan klaim tabelnya terlihat.

### 7.14 Akhir scroll

- Scroll berakhir dengan jam terakit kembali menghadap depan di atas bidang partikel abu-abu muda.

### 7.15 Footer

- TIDAK ADA — tanpa footer, tanpa baris copyright, tanpa link, tanpa tombol beli, tanpa harga di mana pun di situs.

## 8. KOMPONEN & INTERAKSI

- Busur cincin loader (bergerak saat load).
- Jam 3D berputar, meledak menjadi parts, dan terakit kembali saat scroll.
- Latar memudar dari abu-abu pucat ke hitam dan kembali ke abu-abu muda.
- Kata raksasa bergeser ("FS—60P", "THE TIMELESS", "AUTOMATIC", "60P" vertikal).
- Bidang partikel / stardust (gelap di bagian movement, abu-abu muda di akhir scroll).
- Kontrol "SWAP" (×4), "HOLD TO EXPLORE", "SELECT MODEL", dan pemilih warna ("Silver Steel", "Deep Black", "Pure Gold", "Rose Gold") TIDAK PERNAH tampil secara terlihat — BELUM TERAMATI, jangan ditulis sebagai terverifikasi.
- Label exploded view "Click to explore" tampil, tapi kliknya TIDAK diuji — perilakunya BELUM TERAMATI.
- Tabel parts "MODEL 146GR" hanya ada di data halaman — BELUM TERAMATI sebagai tampilan.
- Tidak ada form, tidak ada login, tidak ada pembelian, tidak ada cookie banner, tidak ada popup, tidak ada age gate.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Busur cincin loader bergerak | Load — seluruh halaman | Terverifikasi | tidak tercatat |
| 2 | Jam 3D berputar mengikuti scroll (ke sudut samping) | Scroll — urutan 3D | Terverifikasi | tidak tercatat |
| 3 | Jam meledak menjadi parts (exploded view: kristal + sekrup melayang) | Scroll — exploded view | Terverifikasi | tidak tercatat |
| 4 | Jam terakit kembali menghadap depan | Scroll — akhir urutan | Terverifikasi | tidak tercatat |
| 5 | Latar memudar dari abu-abu pucat ke hitam dan kembali ke abu-abu muda | Scroll — urutan 3D | Terverifikasi | tidak tercatat |
| 6 | Kata raksasa bergeser ("FS—60P", "THE TIMELESS", "AUTOMATIC", "60P" vertikal) | Scroll — urutan 3D | Terverifikasi | tidak tercatat |
| 7 | Bidang partikel / stardust (gelap di movement, abu-abu muda di akhir) | Scroll — urutan 3D | Terverifikasi | tidak tercatat |
| 8 | Kontrol "SWAP" (×4) | Data halaman — hero (tidak pernah tampil) | BELUM TERAMATI | tidak tercatat |
| 9 | Kontrol "HOLD TO EXPLORE" dan "SELECT MODEL" | Data halaman — hero (tidak pernah tampil) | BELUM TERAMATI | tidak tercatat |
| 10 | Pemilih warna (Silver Steel / Deep Black / Pure Gold / Rose Gold) | Data halaman — hero (tidak pernah tampil) | BELUM TERAMATI | tidak tercatat |
| 11 | Tabel parts "MODEL 146GR" tampil sebagai tabel ter-render | Data halaman — di belakang canvas 3D (tidak pernah terlihat) | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 7 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Buka halaman → loader abu-abu pucat ("Now loading" + garis lingkaran tipis raksasa; judul tab awalnya harfiah "meta.title", lalu "FS 60P - The timeless automatic watch by Lumen Craft East") → hero ("FS60P" raksasa + jam 3D silver-steel + "MODEL" / "146GR" + "Color" / "Silver Steel") → scroll: "FS 60P" / "THE TIMELESS AUTOMATIC 60MM WATCH" (jam berputar) → "Chronograph" → "Automatic Movement" → "P 0 6 S F P 0 6 S F" → exploded view (label parts + "Case & Finishes — ..." / "Dial & Complications — ..." terpotong) → "FS 60P" / "THE HIGHLY PRECISE AUTOMATIC MOVEMENT" (close-up movement di stardust gelap + "MECHANICAL HEART") → "Self-Winding Movement" → "Reliability" → "Classic Edition" + "Sport Chronograph" → daftar parts "MODEL 146GR" (hanya di data halaman) → jam terakit kembali menghadap depan di atas partikel abu-abu muda — tanpa footer.
2. Tidak ada link yang bisa diklik; tidak ada halaman kedua.
3. Alur kontrol "SWAP", "HOLD TO EXPLORE", "SELECT MODEL", pemilih warna, dan klik "Click to explore": BELUM TERAMATI (tidak pernah tampil / tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA header / nav sama sekali (tanpa bar logo, menu, link, ikon).
- TIDAK ADA footer, tanpa baris copyright, tanpa link, tanpa tombol beli, tanpa harga di mana pun di situs.
- TIDAK ADA halaman kedua (tidak ada link internal sama sekali).
- Tidak ada form yang diisi.
- Tidak ada sign-in / login.
- Tidak ada transaksi / pembelian.
- Tidak ada cookie banner, popup, atau age gate.

## 12. YANG BELUM PASTI

- Kontrol "SWAP" (×4), "HOLD TO EXPLORE", "SELECT MODEL", dan pemilih warna (Silver Steel / Deep Black / Pure Gold / Rose Gold) ada di data halaman tapi TIDAK PERNAH tampil secara terlihat — jangan tampilkan sebagai kontrol yang terlihat.
- Tabel parts "MODEL 146GR" ada di data halaman tapi TIDAK PERNAH terlihat sebagai tabel ter-render — jangan klaim tabelnya terlihat.
- Teks "Case & Finishes — ..." dan "Dial & Complications — ..." terpotong di tengah kalimat — jangan dilengkapi.
- Judul tab awalnya harfiah "meta.title" (defect) — setelah loading "FS 60P - The timeless automatic watch by Lumen Craft East".
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://lumencrafteast.example — dicek terminal 27 Nov 2026, homepage 3.698 byte, CSS 1 file, total 19.185 karakter (`assets/index-DSKOTUpi.css`).
- Font: Inter, Nekst.
- Warna token: tidak ada token `--ds-...`; hex hanya #fff (1×).
- Elemen utama: tidak ada inline `style="...transition..."`; tidak ada H1 di HTML mentah; tidak ada `max-w-[...]` / grid-cols.
- Durasi & easing: **CSS tidak berisi satu pun deklarasi `transition` atau `animation`** (0 @keyframes, 0 easing). Semua animasi situs ini (loader cincin, jam 3D berputar, exploded view, fade latar, kata raksasa, partikel) digerakkan JS/canvas — tidak ada nilai durasi yang bisa diukur dari terminal.
- Layout & mobile: breakpoint min-width 768/1025/1441/1600 px; tidak ada border-radius px; font-size hanya 11px (1×) di CSS.
- Yang BELUM TERAMATI: seluruh durasi §8A (baris 1–7) — tidak ada sumber durasi di terminal.
