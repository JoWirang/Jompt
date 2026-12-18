# LAPORAN PERBEDAAN — Replika vs Screen Asli: GridRunner North
# ScreenVault: https://gridrunnernorth.example
# Live URL (situs brand, BUKAN yang ditiru): https://gridrunnernorth.example
# JENIS: SATU SCREEN aplikasi mobile — homepage pembayaran (BUKAN website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/15-vipps/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-vipps-spesifikasi.md), research Fase 1
# (~/workspace/design-prompts/mobbin-research-2-2026-11-22.md §5) dan file Fase 0
# (~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md §15), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs capture ScreenVault dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 9). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (SATU screen portrait, self-contained, 1 file)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("09:41", "Now", "owes you", "Split an amount", "Latest",
  "sorry wrong person · Today", "TOV", "Paid · Today", "1 €", "Wish list",
  "Add wish", "Wish lists", "Birthday", "Send", "Show QR", "RR").
- Yang paling merusak kemiripan: dua label tengah bar oranye bawah sengaja TIDAK
  ditulis (belum terverifikasi — tertutup overlay "See similar" milik ScreenVault), foto
  "Birthday" diganti stand-in gradien, dan jumlah/nama yang di-grey-out di capture
  dirender sebagai bar abu (nilainya memang tidak terbaca).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli (capture ScreenVault) | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Bar aksi bawah | Dua label tengah (di bawah ikon panah turun dan ikon scan-frame) — TERTUTUP overlay putih "See similar" milik ScreenVault, labelnya tidak terbaca | Kedua ikon tampil TANPA label (hanya ikon putih di atas bar oranye) | Buka capture ScreenVault tanpa overlay (atau amati aplikasi GridRunner North langsung) dan catat kedua label verbatim, lalu tambahkan ke replika. Jangan menebak dari ikonnya saja | High |
| 2 | Screen | Wish list — kartu "Birthday" | Kartu foto asli (foto berwarna, berhak cipta) berlabel "Birthday" | Stand-in gradien hangat (bukan foto asli) dengan label "Birthday" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Screen | Now — jumlah "RR" | Bar jumlah di bawah lingkaran "RR", nilainya di-grey-out (tidak terbaca) | Bar abu polos (tanpa angka) di bawah lingkaran "RR" | Amati capture resolusi penuh / aplikasi langsung; bila jumlahnya terbaca, ganti bar abu dengan jumlah verbatim. Jangan mengarang angka | Medium |
| 4 | Screen | Latest — baris "RR" | Nama di baris "RR" di-grey-out (tidak terbaca) | Bar abu polos sebagai pengganti nama | Amati capture resolusi penuh / aplikasi langsung; bila namanya terbaca, ganti bar abu dengan nama verbatim. Jangan mengarang nama | Medium |
| 5 | Screen | Wish list — carousel | Kartu "Birthday" terpotong di tepi kanan; ada kartu wish-list selanjutnya yang tidak terlihat | Kartu "Birthday" terpotong di tepi kanan (overflow disembunyikan); kartu selanjutnya tidak dibuat karena isinya tidak diketahui | Amati carousel sampai ujung (geser/ scroll) dan catat tiap kartu selanjutnya verbatim, lalu tambahkan | Medium |
| 6 | Screen | Status bar | Research §5: "09:41"; file Fase 0 §15: "9:41" — selisih nol di depan belum dipastikan | Replika memakai "09:41" (mengikuti research §5) | Periksa ulang capture ukuran penuh dan pastikan apakah ada nol di depan; samakan bila ternyata "9:41" | Low |
| 7 | Screen | Status bar | Ikon status sisi kanan (sinyal/Wi-Fi/baterai) tidak tercatat di research | Tidak dibuat — hanya teks "09:41" di kiri | Periksa capture dan tambahkan ikon status yang teramati bila ada | Low |
| 8 | Screen | Wish list — tile "Add wish" / "Wish lists" | Warna latar tile tidak dirinci di research | Tile putih polos dengan border abu tipis (pendekatan netral) | Periksa capture dan samakan warna latar tile bila berbeda dari putih | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Status bar: "09:41" di kiri atas.
- Section "Now": heading "Now"; lingkaran peach "RR" + bar jumlah greyed-out + "owes you"; lingkaran lavender + ikon split ungu + "Split an amount".
- Section "Latest": heading "Latest"; kartu putih dua baris — "RR" / nama greyed-out / "sorry wrong person · Today" / chevron, lalu "TOV" (logo "TOV" + salib biru) / "Paid · Today" / pill "1 €" / chevron; urutan baris tidak dibalik.
- Section "Wish list": heading "Wish list"; tiga tile sebaris — "Add wish" (ikon bintang ungu), "Wish lists" (ikon hadiah ungu), kartu foto "Birthday" (terpotong di tepi kanan, carousel).
- Bar aksi bawah: pill oranye lebar dengan empat ikon — panah naik "Send", panah turun (tanpa label, belum terverifikasi), scan-frame (tanpa label, belum terverifikasi), grid QR "Show QR".
- Yang TIDAK ADA tetap tidak ada: tidak ada header aplikasi/logo GridRunner North, tidak ada tab bar bawah, tidak ada form/pencarian/keranjang/checkout, tidak ada popup/modal/banner cookie, tidak ada overlay "See similar" milik ScreenVault, tidak ada video/audio/peta/3D, tidak ada baris ketiga di "Latest", tidak ada tombol "See all".
- Teks disalin verbatim; tidak ada typo yang "diperbaiki"; angka "1 €" tidak diubah; tidak ada elemen/tombol/teks tambahan; tidak ada label tengah yang dikarang dari ikonnya saja.

## Sisa pekerjaan verifikasi
9. Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan, scroll/geser section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
10. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7 (kedua label tengah bar oranye, jumlah "RR", nama di baris "RR", kartu wish-list selanjutnya, status bar).

## Batasan yang jujur
- Isi di balik login: isi aplikasi GridRunner North di balik login tidak bisa diverifikasi dari capture ScreenVault — screen ini hanya yang terlihat di capture.
- Data live: "1 €" dan aktivitas di "Latest" adalah snapshot 22 Nov 2026, bukan nilai live.
- Foto berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 2).
- Perilaku saat diketuk (baris, lingkaran, tile, ikon bar bawah) tidak teramati dari capture statis — replika tidak menambahkan perilaku apa pun di luar tampilan.
- Situs live gridrunnernorth.example berbahasa Norwegia dan merupakan situs marketing — BUKAN yang ditiru; replika mengikuti capture ScreenVault.
