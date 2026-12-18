# LAPORAN PERBEDAAN — Replika vs Screen Asli: ChronoBox Two — Food ChronoBox Two (iOS)
# URL screen (galeri): https://chronoboxtwo.example
# URL produk (live): https://chronoboxtwo.example
# JENIS: Screen aplikasi iOS — Food ChronoBox Two (SATU SCREEN, bukan website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/galeri/02-swiggy/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-swiggy-spesifikasi.md) dan berkas observasi
# (design-prompts/galeri-research-2026-11-22.md §2 dan
# galeri-fase-0-batch1-2026-11-22.md §02), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs screen asli di galeri
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 11). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, 16.143 byte)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 33/33 teks kunci terkonfirmasi ada di index.html
  ("Lakeview Metro Station", "Lakeview Nagar, Ring Main Rd, Gandhar…",
  "FOOD", "QUICKMART", "9 mins", "DINE-IN", "SCENES", "Search for 'Pizza'", "VEG",
  "Foodie Weekend", "Flat ₹150 OFF on delights!", "ORDER NOW", "65% OFF",
  "Every 30 Mins", "FEAST MODE", "Dishes From ₹29", "FLASH DEALS", "Flat ₹150 OFF",
  "Food In 10 Mins", "Bolt", "MIN Rs. 100 OFF", "10 MINS DELIVERY",
  "CakeNest Patis…", "65% OFF UPTO ₹125", "4.4", "30–35 mins", "Bakery", "Crispy Coop",
  "₹165 OFF ABOVE ₹899", "Cookie Cart", "₹165 OFF ABOVE ₹399", "4.2", "35–40 mins").
- "CakeNest Patis…" dipertahankan terpotong dengan "…" seperti di capture asli —
  tidak dilengkapi menjadi "CakeNest Patisserie".
- Yang paling merusak kemiripan: foto restoran asli diganti gradien/siluet (tidak bisa
  disalin mentah — berhak cipta), dan beberapa detail screen (label tab bar, isi avatar,
  warna tile DINE-IN/SCENES, state segmented control, rating/waktu Crispy Coop) tidak tercatat
  di observasi sehingga di replika hanya berupa placeholder netral.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Kartu restoran — foto | Foto asli makanan/restoran (CakeNest, Crispy Coop, Cookie Cart) | Gradien warna + siluet SVG generik (kue, ember ayam, kue kering) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Tab bar (bawah) | Tab bar dengan label + ikon tiap tab (jumlah dan isi tidak tercatat di observasi) | 5 slot ikon generik tanpa label (ikon rumah, kaca pembesar, tas, kalender, orang) | Observasi ulang screen di galeri dan catat jumlah tab, label, dan ikon tiap tab verbatim; ganti placeholder dengan isi asli | High |
| 3 | Screen | Kartu restoran — Crispy Coop | Rating dan waktu pengiriman Crispy Coop (tidak tercatat di observasi) | Kartu Crispy Coop hanya menampilkan nama + "₹165 OFF ABOVE ₹899" (tanpa baris rating/waktu) | Observasi ulang kartu Crispy Coop dan catat rating + waktunya; tambahkan baris meta bila ada | Medium |
| 4 | Screen | Tile kategori — DINE-IN / SCENES | Warna latar, gambar/ikon, dan sub-teks tile (tidak tercatat di observasi) | Tile DINE-IN latar krem + emoji 🍽️, tile SCENES latar hijau muda + emoji 🎭 (placeholder, bukan hasil observasi) | Observasi ulang kedua tile dan samakan warna latar, gambar/ikon, dan sub-teksnya | Medium |
| 5 | Screen | Header — avatar | Avatar pengguna berbentuk lingkaran (isi/foto tidak tercatat) | Lingkaran navy dengan siluet orang putih generik | Observasi ulang isi avatar (foto/inisial/warna) dan samakan | Medium |
| 6 | Screen | Segmented control | Dua pilihan "MIN Rs. 100 OFF" / "10 MINS DELIVERY"; pilihan terpilih tidak tercatat | Kedua pilihan tampil netral tanpa selected state (klik menandai pilihan — perilaku ketuk ini tidak teramati, hanya penanda visual minimal) | Observasi ulang pilihan mana yang terpilih di capture dan samakan state awalnya; verifikasi efek ketuk terhadap daftar restoran | Medium |
| 7 | Screen | Header — status bar iOS | Status bar iOS (jam/sinyal/baterai) — ada/tidaknya dan isinya tidak tercatat di observasi screen ini | Status bar TIDAK ditampilkan di replika | Observasi ulang bagian atas capture: bila ada status bar, catat jam dan ikonnya lalu tambahkan; bila tidak ada, tetap seperti ini | Low |
| 8 | Screen | Search pill — toggle VEG | Toggle "VEG" (bentuk persis, warna, dan state tidak tercatat) | Pill kecil ber-border dengan kotak hijau + teks "VEG" (bentuk asumsi) | Observasi ulang bentuk dan state toggle VEG lalu samakan | Low |
| 9 | Screen | Banner promo | Banner "Foodie Weekend" dengan gambar/foto latar (detail tidak tercatat) | Latar gradien ungu-gelap ke merah-oranye (perkiraan visual, bukan foto asli) | Observasi ulang gambar latar banner dan ganti gradien dengan deskripsi/pengganti yang sesuai | Low |
| 10 | Screen | Chip promo, kartu restoran | Warna aksen diskon, padding sisi, ukuran font persis, intensitas bayangan | Nilai perkiraan dari tampilan capture (chip memakai latar pastel berbeda-beda sebagai perkiraan) | Observasi ulang dengan pengukuran dan samakan; jangan klaim nilai yang tidak terukur | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: latar navy gelap, teks lokasi "Lakeview Metro Station" (bold putih) + sub-teks terpotong "Lakeview Nagar, Ring Main Rd, Gandhar…" dengan "…" seperti aslinya, avatar lingkaran kanan atas.
- Tile kategori: empat tile rounded-square berurutan FOOD (putih + emoji burger) / QUICKMART (gelap + badge "9 mins") / DINE-IN / SCENES, teks kapital semua.
- Search pill: kapsul putih fully-rounded, placeholder "Search for 'Pizza'" (tanda kutip tunggal dipertahankan), ikon mikrofon oranye, toggle "VEG".
- Banner promo: "Foodie Weekend" + "Flat ₹150 OFF on delights!" + tombol kuning "ORDER NOW".
- Chip promo: keempat chip dengan teks verbatim ("65% OFF / Every 30 Mins / FEAST MODE", "Dishes From ₹29 / FLASH DEALS", "Flat ₹150 OFF", "Food In 10 Mins / Bolt") dalam satu baris horizontal.
- Segmented control: "MIN Rs. 100 OFF" / "10 MINS DELIVERY" — ejaan "Rs." (bukan ₹) dipertahankan.
- Kartu restoran: deretan horizontal; "CakeNest Patis…" terpotong seperti aslinya + "65% OFF UPTO ₹125" + badge hijau "4.4" + "30–35 mins" + "Bakery"; "Crispy Coop" + "₹165 OFF ABOVE ₹899"; "Cookie Cart" + "₹165 OFF ABOVE ₹399" + badge hijau "4.2" + "35–40 mins"; ikon hati favourite di tiap kartu.
- Arsitektur: SATU screen portrait, satu file HTML, tanpa frame ponsel — bukan situs multi-halaman.
- Yang TIDAK ADA tetap tidak ada: tidak ada logo ChronoBox Two, tombol back, lonceng, keranjang, form, popup, banner cookie, video, peta, atau pagination di screen ini.

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs screen asli di galeri dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
12. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9 (label tab bar, rating/waktu Crispy Coop, detail tile DINE-IN/SCENES, isi avatar, state segmented control, status bar iOS, bentuk toggle VEG, gambar latar banner).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada yang teramati di screen ini — screen menampilkan home yang sudah masuk (ada avatar).
- Data live: harga, diskon, rating, dan waktu pengiriman adalah SNAPSHOT 22 Nov 2026 di replika — nilai live di aplikasi bisa sudah berubah. Situs live chronoboxtwo.example bersifat geo-gated ("We're not there yet!") sehingga tidak bisa dipakai sebagai pembanding live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/siluet dan mencatatnya sebagai perbedaan (item 1).
- Detail yang tidak tercatat di observasi ditulis di section 12 spesifikasi dan di replika hanya berupa placeholder netral yang ditandai, bukan dikarang sebagai fakta.
