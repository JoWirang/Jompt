# SPESIFIKASI REPLIKA — Cinder Press East
# URL: https://cinderpresseast.example
# JENIS SITUS: Portfolio (UI designer & design systems)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: cssda-research-2026-11-22.md bagian 7 (observasi live + capture CSSDA)
# dan cssda-fase-0-batch1-2026-11-22.md bagian 07 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: Cinder Press East
- URL: https://cinderpresseast.example
- JENIS SITUS: Portfolio — UI designer & design systems. Satu halaman panjang yang menceritakan kehidupan seorang desainer dalam satu garis berkesinambungan.
- Award: CSSDA Website of the Day 15 Nov 2026; UI 8.38, UX 8.08, Innovation 8.50, judge 8.32; kategori Web Design / Web Development; tag Animated, Illustrated, Scroll. Negara: USA.
- Konsep (menurut CSSDA): "a designer's life, told in one continuous line — an interactive portfolio and a tribute to Orsino Calvani's 'The Thread'".
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN — satu cerita panjang yang bergulir. Item nav Story, Work (09), CV, dan Contact adalah section dalam halaman; tautan Work/CV memakai href relatif "work"/"cv" dan tidak ada URL halaman terpisah yang dibuka dalam pengecekan Fase 0, jadi perlakukan sebagai section homepage.
- Halaman utama (ditiru dulu): Homepage — https://cinderpresseast.example — section Story + Work + CV (+ Contact).
- Tidak ada login, paywall, atau langganan.
- Sifat konten: STATIS (teks dan angka tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed yang diamati. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang saja, tidak ada toggle gelap/terang. Badge penghargaan statis (mis. CSSDA WOTD) di homepage.

## 3. PALET WARNA (perkiraan visual)
- Latar awal/hero: putih polos ~#FFFFFF (perkiraan)
- Chapter Story: biru-slate penuh ~#5B6B8C–#64748B (perkiraan) — latar penuh warna
- Section kerja: ungu vivid penuh ~#7C3AED–#8B5CF6 (perkiraan) — latar penuh warna
- Garis/ilustrasi: hitam tipis ~#111111 (perkiraan) di atas putih; putih ~#FFFFFF (perkiraan) di atas latar biru-slate dan ungu
- Teks utama: hitam ~#111111 (perkiraan) di atas putih; putih ~#FFFFFF (perkiraan) di atas latar warna
- Teks sekunder: tidak terverifikasi terpisah dari teks utama

## 4. TIPOGRAFI
- Satu keluarga font: sans bersih (grotesque), huruf besar untuk judul section, ukuran lebih kecil untuk body copy. Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans bersih yang mirip.
- Berat font: tidak terverifikasi secara pasti — judul tampak medium/regular yang bersih, BUKAN extra-bold/heavy. Tulis "medium (teramati)" untuk judul.
- Alignment: judul besar rata kiri; body copy lebih kecil di kanan (layout dua kolom: judul kiri, copy kanan).
- Radius sudut: tidak ada elemen membulat yang terverifikasi (kartu consent analytics memakai garis bergelombang di tepi atas, bukan sudut membulat).
- Bayangan: tidak ada yang teramati.
- Divider: garis tangan (line-art) itu sendiri yang menjadi pemisah/penghubung antar chapter — satu ilustrasi garis putih/hitam yang menembus semua chapter.

## 5. LAYOUT UMUM
- Full-bleed, satu halaman panjang; tiap chapter adalah blok warna full-screen (putih → biru-slate → ungu…).
- Header: satu baris, posisi tidak berubah saat scroll (tidak terverifikasi apakah fixed atau ikut scroll — lihat §12).
- Elemen tetap: marker chapter kiri-bawah ("00 The beginning +").
- Tipografi besar bersih di kiri, copy body lebih kecil di kanan, satu ilustrasi garis putih/hitam yang menembus semuanya.
- Jarak antar-section: tiap chapter mengisi layar penuh (full-screen colour-block chapters).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Kartu consent analytics (overlay, muncul saat pertama masuk, ditutup sebelum halaman dimulai)
2. Header (logo "CP." kiri; Story / Work (09) / CV ↗ / Contact kanan) + marker chapter kiri-bawah
3. Pembuka — putih polos; scrolling menggambar line-art tangan raksasa tipis hitam memegang pensil yang masuk dari kiri-bawah, menggambar garis diagonal — marker "00 The beginning +"
4. Chapter Story — latar biru-slate penuh: "CAMPANIA, ITALY — THE BEGINNING"
5. Section kerja — latar ungu vivid penuh: "SELECTED WORK 01/09 — NODA."
6. Section CV (isi tidak terekam — lihat §12)
7. Section Contact (isi tidak terekam — lihat §12)
8. Footer (isi tidak terekam — lihat §12)
- Catatan: urutan pasti chapter-chapter Story setelah "CAMPANIA, ITALY — THE BEGINNING", urutan item Work 02–09, dan posisi persis CV/Contact/footer tidak terekam dalam observasi ini — lihat §12.

## 7. PER SECTION
### 7.1 Kartu consent analytics (overlay, sebelum halaman dimulai)
- Teks (verbatim): "A little insight. Your choice."
- Motif: garis bergelombang di tepi atas kartu — motif garis yang sama dengan situs.
- Pilihan yang teramati: "No thanks" (dipilih dalam observasi ini; halaman lalu dimulai sebagai putih polos).
- Teks pilihan lainnya (mis. tombol setuju) TIDAK terekam — lihat §12.
- Kartu ini BUKAN banner cookie biasa — ini kartu consent analytics; jangan diganti dengan banner cookie generik.

### 7.2 Header
- Kiri: logo "CP." (teks, sans kecil).
- Kanan, berurutan: "Story" / "Work (09)" / "CV ↗" / "Contact" (sans kecil).
- "(09)" adalah jumlah karya — angka 09 verbatim, jangan diubah.
- "CV ↗" memakai panah keluar ↗ (verbatim).
- Tidak ada: tombol CTA, ikon pencarian, pengalih bahasa, hamburger, keranjang.
- Href terverifikasi: Work/CV memakai href relatif "work"/"cv" (tidak ada URL halaman terpisah yang dibuka dalam pengecekan Fase 0).

### 7.3 Pembuka — "00 The beginning"
- Latar: putih polos saat halaman dimulai (setelah kartu consent ditutup).
- Ilustrasi: garis tangan raksasa tipis hitam (line-art) memegang pensil, masuk dari kiri-bawah, menggambar garis diagonal — animasi stroke SVG scroll-driven: garis menggambar dirinya sendiri saat scroll.
- Marker chapter kiri-bawah (verbatim): "00 The beginning +"
- Tidak ada teks headline lain yang terekam di pembuka ini — lihat §12.
- Badge penghargaan statis (mis. CSSDA WOTD) ada di homepage — posisi dan teks persisnya tidak terekam (lihat §12).

### 7.4 Chapter Story — "CAMPANIA, ITALY — THE BEGINNING"
- Latar: biru-slate penuh (full-colour background).
- Ilustrasi: gambar garis putih — tangan dan figur kecil (white line drawing of hand and small figure).
- Teks, verbatim, berurutan:
  - Label/eyebrow: "CAMPANIA, ITALY — THE BEGINNING"
  - Judul: "Posters, flyers. And plenty of favors."
  - Body: "Those small projects became my profession. I moved from print to websites, learning PageForge and Flare along the way."
- Layout: tipografi sans besar bersih di kiri, copy body lebih kecil di kanan.
- Nomor/marker chapter untuk chapter ini TIDAK terekam — lihat §12.

### 7.5 Selected Work — "SELECTED WORK 01/09 — NODA."
- Latar: ungu vivid penuh (full-colour background).
- Teks, verbatim, berurutan:
  - Label/penomoran: "SELECTED WORK 01/09 — NODA."
  - Body: "I designed and built a desktop workspace for visual ideas, websites and native interfaces…"
  - Tautan: "Explore the project ↗"
- "01/09" adalah penomoran item kerja — item pertama dari 09. Isi item 02–09 TIDAK terekam — lihat §12.
- Elipsis "…" di akhir body adalah bagian dari teks yang terekam (teks terpotong di capture) — jangan "melengkapi" kalimatnya; tulis apa adanya seperti di atas.
- "Explore the project ↗" memakai panah keluar ↗ (verbatim).

### 7.6 CV (section)
- Isi section CV TIDAK terekam dalam observasi ini — lihat §12. Jangan dikarang.

### 7.7 Contact (section)
- Isi section Contact TIDAK terekam dalam observasi ini — lihat §12. Jangan dikarang.

### 7.8 Footer
- Isi footer TIDAK terekam dalam observasi ini — lihat §12. Jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Garis tangan: SELURUH situs adalah satu garis tangan yang menggambar dirinya sendiri saat scroll — animasi stroke SVG scroll-driven. Garis tipis hitam di atas putih, garis putih di atas latar warna. Ini BUKAN carousel, BUKAN animasi autoplay berbasis waktu — garis maju mengikuti posisi scroll.
- Tangan memegang pensil: line-art tangan raksasa tipis hitam masuk dari kiri-bawah dan menggambar garis diagonal saat scroll di pembuka.
- Chapter: blok warna full-screen berganti saat scroll (putih → slate blue-grey ch. 01 → dusty rose ch. 02; urutan "→ ungu" dari riset lama TIDAK terverifikasi — lihat §8A baris 14); marker chapter kiri-bawah ("00 The beginning +") menandai chapter yang sedang tampil dan label footer diperbarui ("01 Campania, Italy +").
- Nav: "Work 09" bernavigasi ke /work dengan transisi lambat (~3 detik URL berubah, ~8 detik total ke halaman ungu "NODA.") — BUKAN anchor satu halaman (lihat §8A baris 11–12). Href Story/CV/Contact belum terverifikasi.
- Kartu consent analytics: overlay dengan pilihan; "No thanks" menutup kartu dan halaman dimulai.
- State komponen: loading state — tidak ada loader/preloader yang teramati (halaman dimulai sebagai putih polos). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: hover "Work 09", "Keep going", "01 Campania, Italy" tanpa perubahan terlihat; di halaman Work "All projects" di-underline saat hover, "Work" di-underline sebagai halaman aktif (observasi live 23 Nov 2026). Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.
- Animasi transien (scramble/glitch): tidak ada yang teramati di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Garis tangan menggambar diri | scroll | Satu garis tangan kontinu menggambar dirinya sendiri mengikuti posisi scroll (animasi stroke SVG scroll-driven); garis tipis hitam di atas putih, garis putih di atas latar warna; teramati menggambar figur berkumis, lalu zigzag; bukan autoplay berbasis waktu | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 2 | Tangan memegang pensil | load + scroll | Line-art tangan memegang pena ke cakram hitam; tangan/pena bergerak mengikuti scroll dan menggambar garis | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 3 | Tanda tangan menggambar diri saat load | load | Tanda tangan menggambar dirinya sendiri saat load: saat pertama terlihat sudah ~sepertiga tergambar; setelah tunggu 5 detik tanda tangan lengkap; durasi gambar tidak tercatat (selesai dalam 5 detik) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 4 | Blok warna chapter berganti + label chapter footer | scroll | Chapter berganti dengan warna latar: ch. 01 "Posters, flyers. And plenty of favors." di slate blue-grey ("MADE IN ITALY. STILL DRAWING." / "I started with what I had."), ch. 02 "I joined an agency. The work grew." / "AVELLINO TO NAPLES · 2013–2018" di dusty rose; label chapter footer diperbarui ("01 Campania, Italy +", "Keep going ↓") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 5 | Kartu consent analytics | load | Kartu overlay muncul saat load ("A little insight. Your choice."); "No thanks" menutup kartu dan halaman dimulai | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Header fixed | scroll | Header "CP." + nav ("Story Work 09 CV Contact") tetap fixed saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 7 | Loader/preloader | load | Tidak ada preloader; halaman putih seketika saat load | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 8 | Hover nav/footer | hover | Hover "Work 09", "Keep going", dan "01 Campania, Italy" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 9 | Hover halaman Work | hover | Di halaman Work, "All projects" di-underline saat hover dan "Work" di-underline sebagai halaman aktif | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 10 | Klik "Keep going" | klik | Melompat ke chapter berikutnya; state akhir tertangkap seketika | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026) |
| 11 | Klik "Work 09" — transisi halaman lambat | klik | Tampak inert pada awalnya, tetapi URL berubah ke /work setelah ~3 detik dan setelah total ~8 detik halaman berubah warna ungu terang dengan proyek "NODA." — transisi halaman yang lambat dan tertunda, BUKAN navigasi rusak/instan | ~3 detik (URL berubah) / ~8 detik total (halaman ungu "NODA.") | Terverifikasi (observasi live 23 Nov 2026) |
| 12 | Nav sebagai anchor satu halaman | klik | Klaim lama: nav adalah anchor ke section dalam halaman yang sama — dibantah: "Work 09" bernavigasi ke /work (transisi lambat, lihat baris 11) | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026) |
| 13 | Heading utama "Cinder Press East" tampil di hero | load | Klaim lama menyiratkan heading tampil di hero — dibantah: heading ada di halaman tetapi tidak terlihat di hero; hero hanya tanda tangan | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026) |
| 14 | Urutan warna chapter "putih → biru-slate → ungu…" | scroll | Klaim lama: chapter berlanjut ke ungu — dibantah: ch. 02 teramati dusty rose, tidak ada ungu yang teramati | tidak tercatat | TIDAK terverifikasi di observasi (observasi live 23 Nov 2026) |
| 15 | Animasi scramble/glitch | load | Tidak ada animasi scramble/glitch yang teramati; keberadaannya tidak terkonfirmasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah ada teks scramble/glitch |
| 16 | Animasi chapter 03+, CV, Contact, toggle "Read story", halaman proyek individual, bawah indeks Work | scroll / klik | Tidak teramati dalam observasi batch 24 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati chapter 03+, halaman CV/Contact, toggle "Read story", halaman proyek individual, dan bawah indeks Work |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya "alur" adalah: tutup kartu consent analytics → scroll halaman dari atas ke bawah (garis menggambar dirinya sendiri mengikuti scroll) → klik nav untuk lompat ke section → klik "Explore the project ↗" (tujuan tautan tidak terverifikasi — lihat §12).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi: tidak tercatat secara eksplisit di berkas observasi (desktop, dari konteks sesi browser). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati.
- Tidak ada form apa pun yang teramati (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA selain tautan "Explore the project ↗" di section kerja.
- Tidak ada popup atau modal selain kartu consent analytics; tidak ada banner cookie generik.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang diamati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak ada di situs ini.

## 12. YANG BELUM PASTI
- Isi chapter-chapter Story setelah "CAMPANIA, ITALY — THE BEGINNING": judul, teks, dan jumlah chapter tidak terekam. Jangan dikarang.
- Item Work 02–09 (dari total 09): judul, deskripsi, dan tautan tidak terekam. Hanya 01/09 NODA yang terekam. Jangan dikarang.
- Isi section CV: tidak terekam. Jangan dikarang.
- Isi section Contact (termasuk alamat email/tautan sosial): tidak terekam. Jangan dikarang.
- Isi footer (copyright, tautan legal, kredit): tidak terekam. Jangan dikarang.
- Teks pilihan lain pada kartu consent analytics selain "No thanks" (mis. teks tombol setuju): tidak terekam. Jangan dikarang.
- Marker chapter untuk chapter selain "00 The beginning +": teks dan penomorannya tidak terekam.
- Posisi dan teks persis badge penghargaan statis (mis. CSSDA WOTD) di homepage: tidak terekam.
- Header fixed saat scroll — terverifikasi (observasi live 23 Nov 2026).
- Klik "Work 09" tampak inert beberapa detik — bukan tautan rusak: URL berubah ke /work setelah ~3 detik, halaman berubah ungu terang dengan "NODA." setelah total ~8 detik (observasi live 23 Nov 2026).
- Heading utama "Cinder Press East" ada di halaman tetapi tidak terlihat di hero — hero hanya tanda tangan (observasi live 23 Nov 2026).
- Urutan warna chapter "putih → biru-slate → ungu…" tidak terverifikasi: ch. 02 teramati dusty rose, tidak ada ungu yang teramati (observasi live 23 Nov 2026).
- Tujuan tautan "Explore the project ↗" (halaman detail proyek atau tautan eksternal): tidak terverifikasi.
- Teks hero/pembuka selain marker "00 The beginning +": tidak ada headline lain yang terekam — jangan menambah headline karangan.
- Judul halaman (title tag) dan apakah frasa "STILL DRAWING" (dari judul riset) adalah teks yang tampil di situs: tidak terverifikasi dari isi halaman yang terekam.
- Layout tablet/mobile: belum terverifikasi.
- Href persis tiap item nav (hanya pola relatif "work"/"cv" untuk Work/CV yang tercatat; href Story/Contact tidak tercatat).
- Ilustrasi garis: bentuk persis tiap gambar garis (tangan + figur kecil di chapter biru, ilustrasi di chapter lain) hanya dideskripsikan secara umum — replika memakai gambar garis pengganti yang paling mirip dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Foto berhak cipta: tidak ada foto yang dipakai di situs ini sejauh yang teramati (situs ini berbasis ilustrasi garis) — bila ada gambar garis/foto asli, tidak bisa disalin mentah; replika memakai pengganti dan mencatatnya sebagai perbedaan.
- Perbandingan berdampingan live (replika vs situs asli) TIDAK dilakukan pada pass ini — catat di laporan verifikasi.
