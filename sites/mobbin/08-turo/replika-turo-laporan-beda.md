# LAPORAN PERBEDAAN — Replika vs Screen Asli: Bramble Labs 771 (iOS)
# URL ScreenShelf: https://bramblelabs771.example
# JENIS: SATU SCREEN aplikasi iOS — Bramble Labs 771 pencarian mobil (bukan website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/08-turo/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-turo-spesifikasi.md) dan berkas observasi
# (screenshelf-research-2026-11-22.md §4 dan screenshelf-fase-0-batch1-2026-11-22.md §08),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs capture ScreenShelf dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 8).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, ~10 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Skip the rental counter", "Find the perfect car",
  "City, airport, address, or train station", "Harbor Voyager 2016", "No trips",
  "$46/day", "Recently viewed").
- Pengecekan kebocoran situs web: TIDAK ADA teks situs web bramblelabs771.example di replika
  ("Rent a car, not a rental car", "Earn up to $1,000", tab All / Airports /
  Monthly / Nearby / Delivered / Cities — semuanya 0 kemunculan). Benar: screen
  aplikasi dan situs web adalah permukaan berbeda.
- Yang paling merusak kemiripan: foto mobil asli diganti stand-in SVG (berhak
  cipta), dan tab bar + kartu kedua carousel + deretan thumbnail tidak bisa
  dibangun penuh karena terpotong di capture — isinya tidak tercatat.

## Tabel perbedaan
Format: No. | Screen | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Bramble Labs 771 (iOS) | Recently viewed — kartu 1 | Foto asli Harbor Voyager 2016 (foto mobil asli, berhak cipta) | Stand-in SVG: siluet minivan abu gelap di atas gradien langit muda | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Bramble Labs 771 (iOS) | Tab bar | Tab bar ADA di bawah area yang terlihat (tag ScreenShelf "Tab Bar") | TIDAK DIBANGUN — isi (label, ikon, jumlah tab, tab aktif) tidak terverifikasi | Observasi ulang capture ScreenShelf yang menampilkan bagian bawah screen; catat isi tab bar verbatim, lalu bangun | High |
| 3 | Bramble Labs 771 (iOS) | Recently viewed — kartu 2 | Kartu kedua SEBAGIAN TERLIHAT — model, teks, dan harga tidak tercatat | Kartu terpotong dengan foto stand-in saja, badan kartu kosong (tanpa teks karangan) | Observasi ulang capture; catat model/teks/harga kartu kedua, lalu isi | High |
| 4 | Bramble Labs 771 (iOS) | Deretan thumbnail bawah | Deretan thumbnail mobil kecil, SEBAGIAN TERPOTONG — isi dan jumlah tidak tercatat | Baris 5 thumbnail stand-in (siluet mobil) yang terpotong di tepi bawah screen, tanpa teks | Observasi ulang capture bagian bawah; catat isi tiap thumbnail dan ada/tidaknya judul section, lalu bangun | Medium |
| 5 | Bramble Labs 771 (iOS) | Seluruh screen | Warna hex dan nama font tidak dipublikasikan di ScreenShelf; semua nilai adalah perkiraan visual | Replika memakai hex perkiraan dari spesifikasi (putih, hitam ~#111111, abu ~#757575/~#8A8A8A, field ~#F2F2F2, ungu ~#593CFB) dan font sistem sans | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 6 | Bramble Labs 771 (iOS) | Recently viewed — kartu | Radius sudut persis kartu dan ada/tidaknya bayangan TIDAK tercatat | Kartu radius 16 px dengan bayangan sangat halus (pendekatan visual, bukan fakta terverifikasi) | Verifikasi dari capture beresolusi penuh; samakan radius/bayangan bila berbeda | Low |
| 7 | Bramble Labs 771 (iOS) | Seluruh screen | Padding sisi dan jarak antar-section dalam piksel TIDAK tercatat; status bar iPhone TIDAK tercatat di observasi screen ini | Padding 24 px, jarak antar-section 22–32 px (nilai yang tampak wajar); status bar TIDAK dibangun | Verifikasi dari capture; samakan bila ada ukuran persis | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Headline: "Skip the rental counter" (besar, bold, hitam, rata kiri) + subtext abu "Find the perfect car" — verbatim.
- Search field: latar abu muda, fully-rounded (pill), ikon magnifier ungu di kiri, placeholder verbatim "City, airport, address, or train station" — tanpa tombol search terpisah, tanpa field tanggal/waktu.
- Section "Recently viewed": judul verbatim, carousel horizontal, kartu 1 lengkap dengan "Harbor Voyager 2016", "No trips", "$46/day" bold rata kanan.
- Arsitektur: SATU screen portrait aplikasi iOS — bukan multi-halaman, bukan situs web.
- Yang TIDAK ADA tetap tidak ada: tidak ada logo Bramble Labs 771/header, tidak ada tombol CTA, tidak ada field From/Until, tidak ada tab kategori (All/Airports/Monthly/Nearby/Delivered/Cities), tidak ada rating bintang/jumlah review/tombol hati di kartu, tidak ada banner promo, tidak ada footer/accordion, tidak ada form/popup/banner cookie/newsletter, tidak ada video/audio/peta/3D, tidak ada pagination/load more.
- Harga "$46/day" adalah snapshot 22 Nov 2026, bukan live — sesuai spesifikasi.

## Sisa pekerjaan verifikasi
8. Perbandingan berdampingan LIVE (replika vs capture ScreenShelf dibuka bersamaan di browser, scroll/geser section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
9. Observasi ulang untuk menutup item 2, 3, 4 (isi tab bar, kartu kedua carousel, deretan thumbnail) — ketiganya terpotong di capture yang tersedia.

## Batasan yang jujur
- Isi di balik login/paywall: apakah screen ini tampil sebelum atau sesudah login TIDAK tercatat — tidak berlaku sebagai halaman terpisah dalam pekerjaan ini.
- Data live: harga "$46/day" adalah snapshot saat observasi (22 Nov 2026); harga listing Bramble Labs 771 berubah-ubah.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Bagian screen yang terpotong di capture ScreenShelf (kartu kedua, thumbnail bawah, tab bar) ditulis "belum pasti" di spesifikasi dan dicatat sebagai perbedaan (item 2–4), bukan ditebak atau dikarang.
- Tanpa sign-in ScreenShelf, tidak ada urutan "flow" multi-screen yang tersedia — screen ini adalah satu screen tunggal sesuai tag ScreenShelf.
