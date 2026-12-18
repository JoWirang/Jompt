# LAPORAN PERBEDAAN — Replika vs Situs Asli: Loom Works Press (loomworkspress.example)
# URL: https://loomworkspress.example
# JENIS SITUS: Portofolio / personal-brand pemain pro football (dengan journal/blog)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual, kecuali #4F2BAB dan #D4A24A yang
# dipublikasikan Sitehonors.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 4 (6 Terverifikasi, 8 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website/awwwards/11-loom-works/loomworks/)
# terhadap dokumen spesifikasi Fase 2 (replika-jjettas-com-spesifikasi.md) dan
# kedua sumber observasi (research file Sitehonors batch 3 §1 dan file Fase 0
# batch 3 §1), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat
# di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), on-field.html, off-field.html,
  foundation.html, partnerships.html, journal.html, inquiries.html (7 halaman).
- Parse HTML: ketujuh file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 59/59 string kunci terkonfirmasi ada di
  index.html (teks loader, heading hero, kelima kartu rekor beserta angka,
  keenam tombol kemitraan, copy Ironhide yang terpotong, "VIEW ALL",
  quote "21 IS GONNA GO OUT THERE AND MAKE A PLAY", ke-16 tautan galeri +
  "Loom Works Press in his Raiders helmet", seluruh navigasi footer, sosial,
  "A Gathering Project", "©2026 Loom Works Press", "Site by Stitchlab",
  "Turn sound off").
- Yang paling merusak kemiripan: (1) hanya homepage yang terverifikasi di
  observasi — keenam sub-page dibangun sebagai halaman sederhana dengan
  penanda belum terverifikasi, tanpa isi yang dikarang; (2) foto asli diganti
  stand-in SVG/gradien (berhak cipta, tidak bisa disalin mentah); (3) dua
  teks terpotong di observasi (hero dan Ironhide) ditampilkan dengan
  penanda terpotong, bukan dilengkapi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | On-Field, Off-Field, Foundation, Partnerships, Journal, Inquiries | Seluruh halaman | Halaman-halaman ini ada di situs asli (footer nav + peta situs Fase 0), dengan isi masing-masing | Replika membangunnya sebagai halaman sederhana: judul halaman + kotak penanda "Not verified" + (Foundation: kutipan deskripsi Sitehonors soal Lightspool Foundation; Partnerships: blok kemitraan terverifikasi dari homepage). TIDAK ADA isi sub-page yang dikarang | Observasi ulang: buka tiap sub-page di situs asli, catat urutan section + teks verbatim, lalu bangun ulang halaman itu dari catatan tersebut | High |
| 2 | Homepage | Hero, Galeri | Foto asli: figur jersey No. 21 di intro, foto-foto galeri (Aubenne, Lanhai, Coliseu, Hoshigawa, dst.), "Loom Works Press in his Raiders helmet" | Semua foto diganti stand-in SVG/gradien (siluet jersey "21", siluet figur, helm Raiders bergaris emas) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Hero | Kalimat hero berlanjut setelah "…carries intention, style," (terpotong di observasi) | Kalimat ditampilkan sampai "style," + penanda "[text continues — truncated in observation]" | Observasi ulang hero dan salin kelanjutan kalimat verbatim, lalu ganti penanda dengan teks asli | High |
| 4 | Homepage, Partnerships | Partnerships — Ironhide | Copy berlanjut setelah "…custom game-day cleats, des…" (terpotong di observasi) | Copy ditampilkan sampai "des…" + penanda "[text truncated in observation — do not complete]" | Observasi ulang section Ironhide dan salin copy lengkap verbatim | High |
| 5 | Homepage | Partnerships — Surgeade, Pippa Cola, Prairie Mills, Okapi, Thump | Tiap tombol kemitraan kemungkinan menampilkan section-nya sendiri (tidak terverifikasi) | Klik tombol selain Ironhide menampilkan panel "Content for this partnership was not captured… No copy is invented here." | Observasi ulang: klik tiap tombol kemitraan, catat copy verbatim tiap section, lalu isi panelnya | High |
| 6 | Homepage | Loading screen | Load pertama macet di 86% ("Still loading the experience. Retry loading"); apakah retry berhasil TIDAK terverifikasi (klik gagal, intro muncul kemudian tanpa retry yang berhasil) | Loader menghitung naik 0→100% lalu menghilang; tombol "Retry loading" menjalankan ulang loader. Macet 86% TIDAK direproduksi | Verifikasi di situs asli apakah macet 86% adalah perilaku normal (loading berat) atau gangguan sesi; bila normal, reproduksi perilaku itu; bila gangguan, biarkan seperti replika | Medium |
| 7 | Homepage | Record cards, Partnerships, Galeri | Model interaksi persis TIDAK terverifikasi (Sitehonors: "Record Books Carousel", "Signature Moments scroll", "Partnerships Interaction", "Cards Scroll Transition") | Kartu rekor: klik menandai kartu terpilih (aria-pressed). Tombol kemitraan: klik mengganti panel. Galeri: tautan tanpa tujuan terverifikasi (href "#") | Observasi ulang perilaku klik/scroll tiap komponen di situs asli dan samakan model interaksinya (carousel vs scroll vs selector) | Medium |
| 8 | Semua halaman | Footer — sosial | Tautan Instagram, TikTok, X, Twitch (URL profil tidak tercatat di research file) | Tautan sosial memakai href "#" (tanpa URL) — URL TIDAK dikarang | Catat URL profil sosial dari footer situs asli, lalu isi href-nya | Medium |
| 9 | Semua halaman | Footer — Privacy, Terms, email | Teks "Privacy", "Terms", "A Gathering Project", "©2026 Loom Works Press", "Site by Stitchlab" tercatat; isi Privacy/Terms dan alamat email mailto TIDAK tercatat | "Privacy"/"Terms" memakai href "#" dan tidak ada halaman Privacy/Terms; tidak ada tautan mailto | Observasi ulang footer: catat alamat mailto dan buka halaman Privacy/Terms, salin isinya, lalu bangun halamannya | Medium |
| 10 | Homepage | Intro / hero | Intro animation TERAMATI: terowongan/grid garis emas wireframe + figur jersey No. 21 di tengah, latar gelap berasap; hero berupa video (Fase 0) | Terowongan digambar sebagai SVG statis (garis konvergen + elips + siluet "21"); bukan video, bukan animasi bergerak | Bila sifat video/intro terverifikasi (durasi, gerakan), bangun sebagai animasi/video pengganti yang setara; untuk saat ini SVG statis adalah pengganti yang paling dekat | Medium |
| 11 | Homepage | Kontrol suara | "Turn sound off" (ditampilkan ditekan, dideskripsikan sebagai "Sound on") | Tombol mengganti label "Turn sound off" ↔ "Turn sound on" dan state aria-pressed; TIDAK ada audio yang diputar | Verifikasi audio apa yang diputar di situs asli dan apakah suara default menyala; samakan perilaku tombolnya | Low |
| 12 | Semua halaman | Tipografi & warna | Display condensed uppercase bold + sans bersih + tanda tangan emas tulisan tangan; palet Sitehonors #4F2BAB / #D4A24A; section isi terang (nuansa persis tidak tercatat) | Font sistem (Arial Narrow/Impact + Helvetica/Arial + Brush Script MT) sebagai pendekatan; ungu/emas sesuai palet; section isi memakai off-white #f6f2ea (perkiraan) | Bila nama font dan nuansa terang teridentifikasi dari sumber tepercaya, ganti dengan nilai tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile BELUM TERVERIFIKASI (ukuran viewport observasi tidak tercatat) | Replika punya fallback responsif dasar (media query ≤640px: padding mengecil, galeri 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: teks "Still loading the experience.", tombol "Retry loading", logo "LW", latar gelap.
- Hero: heading "Loom Works Press", kalimat hero verbatim sampai titik terpotong (tanpa karangan), intro wireframe emas + figur No. 21.
- Record cards: kelima kartu sebagai tombol, teks + angka verbatim lengkap ("THE CITRINE BOWL — 14 REC · 227 YDS · 4 TD", "SINGLE SEASON RECORD — 88 REC · 1,400 YDS · 7 TD", "THE CATCH — 4TH & 21 · 32-YARD ONE-HANDED GRAB", "OFFENSIVE PLAYER OF THE YEAR — 128 REC · 1,809 YDS · 8 TD", "ALL-STAR BOWL SELECTION — 4× SELECTION · 2020–2024").
- Partnerships: label "Featured partnerships", keenam tombol (Ironhide, Surgeade, Pippa Cola, Prairie Mills, Okapi, Thump), heading "Ironhide", copy verbatim sampai terpotong, tautan "VIEW ALL".
- Quote: heading "21 IS GONNA GO OUT THERE AND MAKE A PLAY" (huruf kapital semua, tanpa tambahan).
- Galeri: ke-16 tautan dengan teks verbatim berurutan + gambar "Loom Works Press in his Raiders helmet".
- Footer: navigasi 7 halaman berurutan, "Open journal", sosial Instagram/TikTok/X/Twitch, "A Gathering Project", Privacy, Terms, "©2026 Loom Works Press", "Site by Stitchlab", kontrol suara "Turn sound off".
- Arsitektur: multi-page (bukan satu halaman panjang); navigasi utama di footer, TANPA menu atas — sesuai Fase 0.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga di homepage, tidak ada login/paywall, tidak ada toggle gelap/terang, tidak ada form/keranjang/checkout di homepage, tidak ada teks/section/tombol yang dikarang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 13 (isi keenam sub-page, kelanjutan teks terpotong, perilaku klik/scroll, URL sosial, isi Privacy/Terms + mailto, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: journal bergaya CMS (Fase 0) — isinya bisa berubah seiring waktu; replika memakai snapshot observasi 22 Nov 2026, dan tidak ada entri journal yang terverifikasi untuk ditampilkan.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Halaman 404 ("Loom Works Press 404 Page" menurut Sitehonors) tidak dibuka saat observasi dan tidak dibangun di replika — tambahkan bila tampilannya terverifikasi.
