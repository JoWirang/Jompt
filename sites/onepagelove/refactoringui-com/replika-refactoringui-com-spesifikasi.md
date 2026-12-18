# Spesifikasi Replika 1:1 — Dispatch Press Works

- **URL:** https://dispatchpressworks.example
- **JENIS SITUS:** Halaman penjualan buku + video tutorial desain UI (sales page buku)
- **Tanggal observasi:** 30 Nov 2026, desktop 1919 × 998, load 2x + scroll + hover 2x + klik "Get two free chapters" (modal) + reload final
- **Sumber:** laporan inspeksi DPS batch 190 (laporan-inspeksi-batch-190-dps.md) — bagian No. 1149
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published). Nilai hex dan nama font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt final.

## 1. IDENTITAS

- Nama situs: Dispatch Press Works
- URL: https://dispatchpressworks.example
- Jenis situs: Halaman penjualan buku + video tutorial desain UI (sales page buku)
- Tanggal observasi: 30 Nov 2026
- Judul tab homepage: tidak tercatat di laporan
- Bahasa halaman: Inggris

## 2. PETA SITUS

- Satu halaman yang teramati (homepage); halaman kedua TIDAK terbuka sebagai navigasi.
- Halaman utama: homepage (https://dispatchpressworks.example)
- Halaman kedua yang dicoba: "Get two free chapters" membuka dialog modal di alamat yang sama (tanpa navigasi) — teks dialog hanya di §12, TIDAK dibangun sebagai form.
- Navigasi header: tidak ada bar navigasi yang tercatat di laporan; yang teramati hanya judul "Dispatch Press Works" dan nama penulis "Alden Ward | Stefan Shore".
- Tujuan klik "Buy now": BELUM TERAMATI (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman sangat gelap, nyaris hitam, teks putih dan body copy abu-biru pucat.
- Tombol biru terang.
- Sampul buku besar gelap dengan punggung (spine) biru pucat di kanan hero.
- Dua kartu harga pucat (terang) di bagian bawah.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Typeface sans besar dan tebal untuk judul, teks body sans biasa.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Halaman gelap satu kolom panjang dengan section-section gelap bergantian.
- Hero: eyebrow kecil di atas, judul besar di kiri, sampul buku besar di kanan, dua tombol di bawah subjudul.
- Testimoni di bawah hero.
- Section panjang dengan judul-judul besar putih, mock-up komponen kecil, kartu video dengan durasi, galeri palet warna dan saran font, dua kartu harga pucat, lalu FAQ dan footer hak cipta.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://dispatchpressworks.example)
1. Hero — eyebrow + "Make your ideas look awesome, without relying on a designer." + subjudul + "Get two free chapters" / "Buy now" + sampul buku + "Alden Ward | Stefan Shore"
2. Testimoni — 5 kutipan
3. "Most design courses are missing the mark."
4. "Start with a feature, not a layout"
5. "Don't settle for bad design"
6. "You don't have to be a designer to make a product look good."
7. "What we've put together" — "The Book" + "Video tutorials" + kartu video + "The Component Gallery" + "Color Palettes" + "Font Suggestions" + "Custom illustrated icons"
8. "Get Dispatch Press Works today." — kartu harga "Book + Videos" "$149" dan "Book Only" "$99"
9. "Frequently asked questions" — 8 pertanyaan
10. Footer — "Copyright © 2026 Dispatch Press Inc."

## 7. PER SECTION

### 7.1 Hero
- Eyebrow: "FROM THE CREATORS OF BREEZE CSS · OVER 30,000 COPIES SOLD · ★★★★★ 4.68 ON READSHELF"
- Judul: "Make your ideas look awesome, without relying on a designer."
- Subjudul: "Learn how to design beautiful user interfaces by yourself using specific tactics explained from a developer's point-of-view."
- Tombol: "Get two free chapters", "Buy now"
- "Dispatch Press Works"
- "Alden Ward | Stefan Shore"
- Sampul buku besar gelap dengan punggung biru pucat di kanan hero.

### 7.2 Testimoni
- "This is the survival kit I wish I had when I was starting out building apps."
- "This book should be required reading for any developer who has to deal with UI."
- "Dispatch Press Works is an absolute must read."
- "Fantastic book, well structured, easy to read and really practical. I can't recommend it enough. It helped me to produce designs which look professional and modern, with a clear and efficient process."
- "This book provides the practical design tactics that every developer needs."

### 7.3 Section tengah
- "Most design courses are missing the mark."
- "Start with a feature, not a layout"
- "Don't settle for bad design"
- "You don't have to be a designer to make a product look good."

### 7.4 "What we've put together"
- "What we've put together"
- "The Book"
- "Over 290 pages of practical tactics and design systems, for use in all the projects you build."
- "Video tutorials"
- "The book will teach you a ton, but sometimes it's easier to learn by watching. Watch over our shoulders as we apply the same tactics from the book in real time."
- Kartu video: "Designing a complex form interface" "11:13", "Building a data-focused dashboard" "17:20", "Styling a text-focused landing page" "12:08"
- "The Component Gallery"
- "Color Palettes"
- "Font Suggestions"
- "Custom illustrated icons"

### 7.5 Harga
- "Get Dispatch Press Works today."
- "Book + Videos" "$149"
- "Book Only" "$99"
- "Over 20,000 people have used this book to learn how to design better interfaces."

### 7.6 FAQ
- "Frequently asked questions"
- "Is the book available in any other languages?"
- "Who is this book for?"
- "What if I'm not happy with the book?"
- "Do you offer refunds?"
- "Do you offer team pricing?"
- "Who wrote the book?"
- "What if I want to use the book with my team?"
- "I have a different question"

### 7.7 Footer
- "Copyright © 2026 Dispatch Press Inc."

### 7.8 Dialog free-chapters (teks saja — TIDAK dibangun sebagai form)
- Dialog modal di tengah halaman di atas halaman yang meredup, muncul setelah klik "Get two free chapters"; teks lengkapnya ada di §12.
- Dialog ditutup dengan tombol X; tidak ada yang diisi.

## 8. KOMPONEN & INTERAKSI

- Load: hero identik di kedua load; tidak ada fade atau gerakan yang tertangkap dalam dua state dalam satu load (BELUM, r1).
- Hover "Get two free chapters", "Buy now" dan baris Readshelf, 2× masing-masing — tidak ada perubahan yang terlihat di screenshot (BELUM, r2 — tombol hanya ganti warna hover tanpa transition = instan, terminal-only).
- Klik "Get two free chapters" — dialog modal terbuka di atas halaman yang meredup; menutupnya kembali ke hero (Terverifikasi, r3 — buka 300 ms fade + scale 95→100 / tutup 200 ms).
- Focus "Get two free chapters" — setelah dialog ditutup tombol menunjukkan outline ring putih yang sebelumnya tidak ada (BELUM, r4 — focus ring = state statis, bukan gerak).
- Scroll — halaman panjang bergerak melewati viewport sampai baris hak cipta (BELUM, r5 — scroll tanpa animasi).
- Video tutorial tidak diputar, jadi tidak ada gerakan video yang terverifikasi.
- Tidak ada carousel, marquee, jam, atau countdown yang terlihat.

### 8A. Tabel per-animasi

| No. | Pemicu | Elemen | Efek | Status | Durasi |
| --- | --- | --- | --- | --- | --- |
| 1 | Load | Hero | Hero identik di kedua load; tidak ada fade atau gerakan yang tertangkap dalam dua state dalam satu load | BELUM | tidak tercatat |
| 2 | Hover "Get two free chapters", "Buy now", baris Readshelf | Tombol dan baris Readshelf | Tidak ada perubahan yang terlihat di screenshot | BELUM | tidak tercatat |
| 3 | Klik "Get two free chapters" | Dialog modal | Dialog modal terbuka di atas halaman yang meredup; menutupnya kembali ke hero | Terverifikasi | buka 300 ms (fade + scale 95→100) / tutup 200 ms |
| 4 | Focus "Get two free chapters" | Tombol | Setelah dialog ditutup tombol menunjukkan outline ring putih yang sebelumnya tidak ada | BELUM | tidak tercatat |
| 5 | Scroll | Halaman | Halaman panjang bergerak melewati viewport sampai baris hak cipta | BELUM | tidak tercatat |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

Catatan baris §8A r3: UPGRADE (demote observasi → T). Observasi mendemote r3 ke BELUM karena dialog tertangkap tanpa slide/fade; inspeksi terminal membuktikan dialog ber-fade + scale 95→100 selama 300 ms saat buka dan 200 ms saat tutup, bukan kemunculan instan — karena itu r3 dipromosikan kembali ke Terverifikasi dengan nilai tersebut.

## 9. ALUR

1. Load 1 homepage → eyebrow, judul hero, subjudul, tombol "Get two free chapters" dan "Buy now", sampul buku, "Alden Ward | Stefan Shore".
2. Load 2 homepage → hero identik dengan load 1.
3. Scroll ke bawah → testimoni, "Most design courses are missing the mark.", "Start with a feature, not a layout", "Don't settle for bad design", "You don't have to be a designer to make a product look good.", "What we've put together", "The Book", "Video tutorials", kartu video dengan durasi "11:13" / "17:20" / "12:08", "The Component Gallery", "Color Palettes", "Font Suggestions", "Custom illustrated icons".
4. Scroll lanjut → "Get Dispatch Press Works today.", "Book + Videos" "$149", "Book Only" "$99", "Over 20,000 people have used this book to learn how to design better interfaces.", "Frequently asked questions" dan 8 pertanyaan, "Copyright © 2026 Dispatch Press Inc."
5. Hover "Get two free chapters", "Buy now" dan baris Readshelf, 2× masing-masing → tidak ada perubahan yang terlihat di screenshot.
6. Klik "Get two free chapters" → dialog modal terbuka di atas halaman yang meredup; tidak ada yang diisi; dialog ditutup dengan tombol X dan kembali ke hero; setelah ditutup tombol menunjukkan outline ring putih.
7. Reload akhir → hero yang sama.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport: 1919 × 998 (screenshot desktop).
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie di halaman yang dikunjungi.
- Tidak ada halaman kedua yang terbuka sebagai navigasi (dialog modal di alamat yang sama, bukan halaman baru).
- Tidak ada perubahan visual saat hover tombol atau baris Readshelf.
- Tidak ada animasi load, animasi scroll, atau animasi focus ring yang berdurasi.
- Video tutorial tidak diputar — tidak ada gerakan video yang terverifikasi; durasi "11:13" / "17:20" / "12:08" adalah teks kartu, bukan animasi.
- Dialog free-chapters TIDAK dibangun sebagai form (teksnya hanya di §12); tombol "Get two free chapters" dibangun data-dead.
- Nilai terminal-only (TIDAK masuk §8A, tapi BOLEH dipakai di build sebagai transisi/animasi halus tanpa klaim §8A):
  - Kartu video: hover memutar video (`onMouseEnter` → `video.play()`, `onMouseLeave` → `pause()`; video `muted`, `loop`, `playsInline`) — terminal-only, bukan baris §8A; build menampilkan kartu video sebagai kartu statis dengan durasi teks, video TIDAK diputar + §11 ini.
- Tidak ada stand-in berangka lain di build ini.

## 12. YANG BELUM PASTI

- Load hero (r1, BELUM): hero identik di kedua load — durasi "tidak tercatat" di §8A.
- Hover tombol dan baris Readshelf (r2, BELUM): tidak ada perubahan yang terlihat — durasi "tidak tercatat" di §8A. Terminal: tombol hanya ganti warna hover tanpa class `transition`/`duration` → perubahan instan, tanpa durasi.
- Dialog modal (r3, Terverifikasi): buka 300 ms (fade + scale 95→100) / tutup 200 ms. Teks dialog, verbatim: "Get the sample chapters", "Sign up to get two free chapter previews on building color palettes and designing without labels.", "Email address", "Get free chapters", "We'll also send you a couple of emails about Dispatch Press Works. Unsubscribe anytime." Dialog ini BUKAN cookie modal — muncul hanya setelah klik tombol, dan tidak ada yang diisi. Teksnya hanya dicatat di sini; dialog TIDAK dibangun sebagai form.
- Focus ring (r4, BELUM): outline ring putih setelah dialog ditutup = state statis, bukan gerak — durasi "tidak tercatat" di §8A.
- Scroll (r5, BELUM): halaman bergerak melewati viewport tanpa animasi — durasi "tidak tercatat" di §8A.
- Tujuan klik "Buy now": BELUM TERAMATI (tidak diklik).
- Durasi / easing animasi lain: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Catatan cross-check: "30,000 COPIES" 0x di HTML mentah — eyebrow kemungkinan JS/split; teks eyebrow dikutip verbatim dari screenshot.
