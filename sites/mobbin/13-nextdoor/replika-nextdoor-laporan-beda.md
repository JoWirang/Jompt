# LAPORAN PERBEDAAN — Replika vs Asli: PulsePlay Prime
# ScreenVault: https://pulseplayprime.example
# Live: https://pulseplayprime.example
# JENIS: SATU SCREEN aplikasi mobile — home PulsePlay Prime
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/13-nextdoor/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-nextdoor-spesifikasi.md) dan berkas observasi
# (screenvault-research-2-2026-11-22.md §1 dan screenvault-fase-0-batch2-2026-11-22.md §13),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs capture ScreenVault / situs asli dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah
# (item 9). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Today's local news", "See more", "Lower Ashvale", "BayCourier",
  "Local publisher · 17h",
  "Biotech firm to lay off 150 people in Riverford, move manufacturing to Penmoor.",
  "LAYOFFS NOTICE", "baycourier.example",
  "How do you think the layoffs at Helixa will impact the job market here in Riverford?",
  "Redmark", "Sponsored", "Hey neighbor, we're just around the corner.",
  "Get what you need & score major deals with every trip to Redmark. Come on over, save big now!",
  "Home", "Search", "For Sale", "Faves", "Post", "9:41", "2", "1").
- Yang paling merusak kemiripan: foto asli diganti stand-in (tidak bisa disalin
  mentah — berhak cipta), dan tiga area terpotong/tidak terbaca di capture
  (kartu carousel kedua, kartu gambar Redmark, headline kartu kedua) tidak bisa
  diisi tanpa mengarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Kartu BayCourier — foto | Foto asli: kertas bertuliskan "LAYOFFS NOTICE" (merah-putih) | Stand-in: panel gradien merah-putih dengan teks "LAYOFFS NOTICE" dan pill "baycourier.example" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Kartu gambar merah Redmark | Kartu gambar merah asli dengan copy "Asto… / Redmark is / Now Op…" (terpotong di capture) | Stand-in: panel gradien merah dengan fragmen teks yang sama persis seperti terlihat ("Asto…", "Redmark is", "Now Op…"), terpotong di bawah | Observasi ulang capture ScreenVault ukuran penuh; bila ada piksel/copy lebih yang terbaca, isi sesuai yang terlihat. Jangan mengarang kelanjutannya | High |
| 3 | Screen | Carousel — kartu kedua | Kartu kedua carousel terpotong di tepi kanan; hanya tepi kiri + pill "w…" yang terlihat | Kartu sebagian yang terpotong di tepi kanan dengan pill "w…" — sesuai yang teramati | Observasi ulang capture ScreenVault; bila isi kartu kedua terbaca dari sumber lain yang tepercaya, lengkapi. Jangan mengarang | High |
| 4 | Screen | Kartu Redmark — headline | Headline kartu kedua tidak terbaca di capture | Tidak ada headline tambahan yang dikarang — kartu hanya berisi teks yang teramati | Observasi ulang; bila headline terbaca, tambahkan verbatim | Medium |
| 5 | Screen | Bar atas — ikon kanan | Research §1: ikon balon chat; Fase 0 §13: "pencarian" di posisi yang sama | Replika memakai ikon balon chat (mengikuti research §1) | Verifikasi ulang di capture ScreenVault ukuran penuh: ikon balon chat atau ikon pencarian; samakan dengan yang teramati | Medium |
| 6 | Screen | Warna & tipografi | Hex adalah perkiraan visual dari screenshot; nama font tidak dipublikasikan ScreenVault | Replika memakai hex perkiraan yang sama dari spesifikasi dan rounded sans-serif sistem sebagai pendekatan | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut | Low |
| 7 | Screen | Status bar | "9:41" tercatat; elemen status bar lain (sinyal/baterai) tidak dicatat verbatim | Replika hanya menampilkan "9:41" | Benar sesuai spesifikasi (yang tidak dicatat = jangan dibuat). Bila elemen lain terverifikasi di capture, tambahkan | Low |
| 8 | Screen | Animasi/interaksi | Tidak ada yang teramati — capture ScreenVault statis | Replika statis (tanpa animasi) | Sudah sesuai — tidak ada perbaikan | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Status bar: "9:41".
- Bar atas: avatar cincin hijau, "Lower Ashvale" + chevron, ikon bel + titik merah, avatar lingkaran abu-abu "A".
- Baris heading: "Today's local news" + tombol pill putih "See more".
- Kartu BayCourier: "BayCourier" + centang terverifikasi, "Local publisher · 17h", headline "Biotech firm to lay off 150 people in Riverford, move manufacturing to Penmoor.", pill "baycourier.example", ikon sparkle + "How do you think the layoffs at Helixa will impact the job market here in Riverford?", pill aksi hati "2", komentar "1", panah share, menu tiga titik.
- Kartu Redmark: bullseye merah, "Redmark", "Sponsored", "Hey neighbor, we're just around the corner.", "Get what you need & score major deals with every trip to Redmark. Come on over, save big now!" (baris terakhir sebagian tertutup tab bar, seperti aslinya).
- Tab bar: pill putih mengambang "Home" (rumah, aktif), "Search", "For Sale" (tas belanja), "Faves" (hati), plus tombol bulat hijau "Post" terpisah dengan ikon pensil-kotak di kanannya.
- Layout: satu screen portrait, lebar layar ponsel, tanpa frame ponsel; carousel horizontal dengan kartu kedua terpotong di tepi kanan.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, form, kolom pencarian (di screen yang terlihat), keranjang, checkout, popup, banner cookie, newsletter, video, peta, 3D, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
9. Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
10. Observasi ulang untuk menutup item 2, 3, 4, 5 (kartu gambar Redmark, kartu carousel kedua, headline Redmark, ikon balon chat vs pencarian).

## Batasan yang jujur
- Isi di balik login/paywall: PulsePlay Prime asli PulsePlay Prime tidak bisa diverifikasi tanpa sign-in — situs live pulseplayprime.example hanya gerbang sign-up ("Discover your neighborhood", "Continue with Searchly" ditampilkan nonaktif, "Continue with Orchard", "Use your email or mobile phone number to sign up", field email, field password, pill hijau "Continue", "Existing member? Log in"). Replika meniru capture ScreenVault, BUKAN situs live.
- Data live: angka like "2", komentar "1", dan "17h" adalah snapshot 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1 dan 2).
- Perilaku di luar satu screen ini (navigasi ke screen lain, interaksi tap) tidak teramati — capture statis — dan tidak ditebak.
