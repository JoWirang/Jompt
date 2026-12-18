# LAPORAN PERBEDAAN — Replika vs Screen Asli: GridRunner Collective (iOS, satu screen)
# URL ScreenShelf: https://gridrunnercollective.example
# URL live (brand, hanya konteks): https://gridrunnercollective.example
# JENIS: Screen aplikasi iOS — SATU screen (bukan website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/06-chipotle/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-chipotle-spesifikasi.md) dan berkas observasi
# (screenshelf-research-2026-11-22.md §3; screenshelf-fase-0-batch1-2026-11-22.md §06),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs screen ScreenShelf dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah
# (item 10). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, 9,8 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("GROUP", "BURRITO", "BURRITO BOWL", "LIFESTYLE BOWL", "DIGITAL ONLY" 2x,
  "QUESADILLA", "SALAD", "9:41"). Tidak ada harga ("$" muncul 0x), tidak ada
  tab bar, tombol tambah-ke-bag, atau header aplikasi yang terkarang.
- Yang paling merusak kemiripan: foto makanan asli diganti stand-in SVG/gradien
  (tidak bisa disalin mentah — berhak cipta), dan item keenam yang terpotong
  tidak bisa dinamai karena namanya tidak terbaca di capture.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Satu screen | Daftar menu — foto tiap baris | Foto asli: burrito terbungkus foil; burrito bowl dengan guacamole; lifestyle bowl; quesadilla; salad; (+ satu item terpotong) | Semua foto diganti stand-in SVG/gradien (siluet bentuk + warna yang dideskripsikan) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Satu screen | Daftar menu — item keenam | Satu item lagi terpotong di bawah SALAD (nama tidak terbaca di capture) | Baris keenam ditampilkan terpotong di tepi bawah layar dengan foto pengganti abu-abu dan TANPA nama | Observasi ulang screen ini di ScreenShelf (scroll capture ke bawah / buka screen dengan area lebih panjang) dan catat nama + foto item keenam; ganti baris kosong dengan nama aslinya. Jangan mengarang nama | High |
| 3 | Satu screen | Status bar iOS | Jam "9:41" (tercatat); detail lain (sinyal, Wi-Fi, baterai) tidak dicatat di research file maupun file Fase 0 | Status bar iOS standar ditampilkan (jam "9:41" + ikon sinyal/Wi-Fi/baterai generik) | Verifikasi ikon status bar dari capture ScreenShelf dan samakan bila berbeda (mis. ada/tidaknya ikon tertentu) | Medium |
| 4 | Satu screen | Label "GROUP" — posisi badge | Badge "DIGITAL ONLY" tercatat ada pada LIFESTYLE BOWL dan QUESADILLA; posisi persisnya relatif terhadap nama tidak dirinci di catatan | Badge diletakkan di bawah nama item | Verifikasi posisi badge dari capture (di bawah vs di samping nama) dan samakan bila berbeda | Medium |
| 5 | Satu screen | Foto — radius sudut | Radius sudut foto tidak terverifikasi persis dari catatan | Foto memakai sudut sedikit membulat (6 px) | Verifikasi dari capture apakah foto persegi penuh atau membulat, lalu samakan | Low |
| 6 | Satu screen | Jarak/padding | Hanya tercatat "generous spacing" — tidak ada angka padding/jarak antar baris | Padding sisi 24 px, padding baris 22 px (perkiraan yang mendekati tampilan capture) | Ukur dari capture bila tersedia resolusi pikselnya dan samakan | Low |
| 7 | Satu screen | Tipografi | Sans bold kapital semua untuk nama; label "GROUP" lebih ringan; tidak ada nama font yang dipublikasikan | Font sistem (system sans/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 8 | Satu screen | Warna | Hex adalah perkiraan visual dari deskripsi (putih, cokelat gelap, emas/tan) | Replika memakai hex perkiraan yang sama dari spesifikasi (~#FFFFFF, ~#451400, ~#C2A878) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 9 | Satu screen | Interaksi ketuk / tambah ke bag | Perilaku ketuk baris dan cara menambah ke bag TIDAK teramati (flow multi-screen tidak tersedia tanpa sign-in ke ScreenShelf) | Replika tidak punya handler ketuk apa pun (sengaja — jangan mengarang perilaku) | Observasi flow lengkap di ScreenShelf/aplikasi (dengan sign-in bila perlu) dan bangun interaksi yang teramati; sampai saat itu, tanpa handler sudah benar | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU screen portrait aplikasi iOS (bukan website multi-halaman, bukan satu halaman panjang) — sesuai spesifikasi.
- Status bar iOS dengan jam "9:41" di atas.
- Label "GROUP" emas/tan dengan ikon orang, di atas baris menu pertama.
- Daftar bertumpuk (stacked list): semua baris tampil sekaligus — bukan accordion, bukan carousel; jarak antar baris lega; TIDAK ADA garis pemisah antar baris.
- Tiap baris: foto di kiri, nama di kanan, huruf kapital semua, bold, cokelat gelap.
- Urutan item: BURRITO (foil) → BURRITO BOWL (guacamole) → LIFESTYLE BOWL (badge "DIGITAL ONLY") → QUESADILLA (badge "DIGITAL ONLY") → SALAD → satu item terpotong di bawah.
- Badge "DIGITAL ONLY": pill kecil cokelat gelap dengan teks putih — bukan stempel miring, bukan label teks polos — hanya pada LIFESTYLE BOWL dan QUESADILLA.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga pada baris mana pun, tidak ada tab bar, tidak ada header aplikasi (judul/cari/bag), tidak ada tombol tambah ke bag, tidak ada form, popup, banner cookie, filter/sort/search, pagination, video, atau footer.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs screen ScreenShelf dibuka bersamaan di browser, scroll dari atas sampai bawah) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 2, 3, 4 (nama item keenam, detail status bar, posisi badge).

## Batasan yang jujur
- Isi di balik login/paywall: flow multi-screen ScreenShelf tidak tersedia tanpa sign-in — hanya satu screen ini yang direplika; screen lain dari flow yang sama tidak dicakup.
- Data live: tidak ada harga/stok yang terlihat di screen ini, jadi tidak ada snapshot dinamis yang perlu dicatat.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku di ukuran layar ponsel lain dan perilaku ketuk tidak teramati — ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Konteks situs live (gridrunnercollective.example — header, hero "SMOKED BRISKET", rewards strip, grid menu, dialog cookie) adalah observasi situs live di research file, BUKAN isi screen ini, dan sengaja tidak dibangun.
