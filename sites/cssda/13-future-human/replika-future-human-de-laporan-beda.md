# LAPORAN PERBEDAAN — Replika vs Situs Asli: Framehouse Digital
# URL: https://framehousedigital.example
# JENIS SITUS: Company profile / landing page (satu halaman dengan gerbang "Enter")
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari inspeksi animasi pilot 22 Nov 2026 — 13 gerakan (6 Terverifikasi, 7 BELUM TERAMATI, 0 TIDAK terverifikasi); transisi section ~6 s, gate fade-in ~8–14 s, dan hover pill terverifikasi; video/3D field, drift pill, dan gerakan still gerbang tetap BELUM TERAMATI karena kelima video gagal diputar ("Unable to play media."); konflik baru di §12: klik "Enter" berhasil melewati gerbang di pilot, berlawanan dengan catatan Fase 1.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/13-framehouse-digital/framehouse-digital/index.html)
# terhadap dokumen spesifikasi Fase 2
# (replika-framehouse-digital-spesifikasi.md) dan berkas observasi
# (cssda-research-2-2026-11-22.md §3, cssda-fase-0-batch2-2026-11-22.md §13),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (gerbang intro satu halaman, ~7 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Framehouse Digital", "THE FUTURE IS HUMAN.", "The world needs your unique gift.",
  "Die Welt braucht deine einzigartige Gabe.", "A place to meet the next level of
  yourself.", "Click to explore", "Step into the field", "Move forward. Discover
  what unfolds.", "The future is human.", "Enter", "SCROLL",
  "The Multidimensional Human", "The Collective Field", "The Path & The Sanctuary",
  "The Circle & The Encounter", "A Shared Year of Co-Creation & Presence",
  "Imprint", "Privacy Policy", "Begin a conversation").
- Yang paling merusak kemiripan: situs asli tidak pernah melewati gerbang intronya
  dalam sesi observasi ini, sehingga isi kelima ruang (#room1–#room5) tidak
  terverifikasi dan tidak bisa dibangun — replika hanya mencantumkan judul-judul
  ruang sebagai anchor dengan penanda bahwa isinya belum terekam. Lima panel video
  dilaporkan "unable to play" di browser observasi dan diganti stand-in gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Ruang #room1–#room5 | Lima ruang dengan isi (teks, gambar, video, animasi 3D) — isi TIDAK terverifikasi karena situs tidak pernah melewati gerbang intro | Hanya judul-judul ruang sebagai anchor (#room1–#room5) dengan penanda "[Room contents not recorded…]"; tidak ada isi ruang | Observasi ulang di browser normal sampai gerbang "Enter" berhasil dilewati; catat isi tiap ruang verbatim, lalu bangun | Critical |
| 2 | Homepage | Lima panel video | Lima panel video asli (media berat); dua terlihat sebagai still image setelah ~2 menit, tiga masih hitam/pending; accessibility tree melaporkan "Unable to play media" | Stand-in gradien CSS: panel moss-green + spiral (sesuai deskripsi dua thumbnail yang terlihat) dan tiga panel hitam polos (sesuai keadaan pending yang teramati) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa media asli — video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan video/pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Lima panel video | Urutan panel mana yang moss-green dan mana yang spiral | Urutan stand-in (moss-green dulu, spiral kedua) adalah ASUMSI — urutan panel tidak terekam di catatan observasi | Observasi ulang dan catat urutan panel yang sebenarnya; susun ulang stand-in bila berbeda | Medium |
| 4 | Homepage | Imprint / Privacy Policy | Halaman Imprint dan Privacy Policy (ditaut dari footer) | TIDAK dibangun — hanya tautan footer mati (href="#"); isi kedua halaman tidak terekam | Observasi ulang halaman Imprint dan Privacy Policy; salin isinya verbatim, lalu bangun kedua halaman | High |
| 5 | Homepage | Header — kontrol kanan atas | Kontrol bahasa/menu di kanan atas (bentuk persis tidak terekam; Fase 0 mencatat "tanpa pemilih bahasa" — konflik, lihat spesifikasi §12) | Ikon menu generik tiga garis tanpa teks — bentuk ini ASUMSI, bukan hasil observasi | Verifikasi bentuk dan perilaku kontrol kanan atas di situs asli; samakan dengan yang teramati | Medium |
| 6 | Homepage | Label atas | "A SHARED YEAR OF CO-CREATION & PRESENCE" — posisi persis tidak dipatok catatan (di atas panel video? di atas heading?) | Ditempatkan di atas lima panel video | Verifikasi posisi persis label di situs asli; pindahkan bila berbeda | Medium |
| 7 | Homepage | Teks intro | "The world needs your unique gift." dan "Die Welt braucht deine einzigartige Gabe." tercatat sebagai "repeated"/berulang — jumlah pengulangan tidak dipatok | Pasangan baris itu ditampilkan SATU kali | Observasi ulang dan catat berapa kali pasangan/baris itu berulang dan di mana; tambahkan pengulangan bila terverifikasi | Medium |
| 8 | Homepage | Label vs baris teks | "A PLACE TO MEET THE NEXT LEVEL OF YOURSELF" dan "CLICK TO EXPLORE" tercatat sebagai label uppercase di bagian tipografi, sementara bentuk sentence-case tercatat sebagai baris di alur layout — apakah elemen yang sama atau berbeda tidak bisa dipastikan | Ditampilkan satu kali sebagai baris sentence-case dengan text-transform uppercase (satu elemen untuk tiap baris) | Verifikasi apakah label uppercase dan baris sentence-case adalah elemen yang sama atau dua elemen berbeda; pisahkan bila ternyata berbeda | Medium |
| 9 | Homepage | Tombol "Enter" | Styling persis tombol (outline/solid/ukuran) tidak terekam | Tombol outline tipis putih, teks uppercase letterspaced | Amati styling tombol yang sebenarnya dan samakan | Low |
| 10 | Homepage | Prompt "SCROLL" | Posisi dan bentuk persis tidak terekam | Ditempatkan di bawah tombol "Enter", kecil, abu-abu, letterspaced | Verifikasi posisi persis prompt "SCROLL" di situs asli; pindahkan bila berbeda | Low |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: panel mengecil, padding header mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi & warna | Serif ringan elegan + sans ringan; hex adalah perkiraan visual dari observasi | Font sistem (serif serif + neo-grotesque sans/sans-serif sans) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Gerbang intro satu halaman, latar hampir seluruhnya hitam, konten di tengah — tanpa halaman dalam yang dikarang.
- Header: "Framehouse Digital" kiri, kontrol di kanan atas.
- Label program: "A SHARED YEAR OF CO-CREATION & PRESENCE".
- Lima panel video kecil berderet — dua stand-in sesuai deskripsi thumbnail yang terverifikasi (moss-green + spiral pink), tiga panel hitam/pending sesuai keadaan yang teramati.
- Heading serif besar ringan: "THE FUTURE IS HUMAN.".
- Semua teks intro verbatim dan berurutan: "The world needs your unique gift.", "Die Welt braucht deine einzigartige Gabe.", "A place to meet the next level of yourself.", "Click to explore", "Step into the field", "Move forward. Discover what unfolds.", "The future is human.".
- Tombol "Enter" di bawah tengah — klik TIDAK memajukan halaman, sesuai perilaku yang teramati (bukan gerbang yang "diperbaiki" menjadi navigasi).
- Prompt "SCROLL" ada di halaman.
- Kelima judul ruang tercantum sebagai anchor #room1–#room5: "The Future Is Human", "The Multidimensional Human", "The Collective Field", "The Path & The Sanctuary", "The Circle & The Encounter" — tanpa isi yang dikarang.
- Footer: tautan "Imprint", "Privacy Policy", "Begin a conversation".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga, kontrol audio, peta, feed, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 10, 11 — terutama: lewati gerbang "Enter" dan catat isi kelima ruang; catat urutan panel video, bentuk kontrol kanan atas, posisi prompt "SCROLL", dan layout tablet/mobile.

## Batasan yang jujur
- Isi di balik gerbang "Enter" (kelima ruang) tidak bisa direplikasi penuh — situs tidak pernah melewati gerbangnya dalam sesi observasi ini; replika hanya mencantumkan judul ruang (item 1).
- Data live: tidak ada data live yang terekam; lima panel video adalah media berat yang gagal diputar di sesi observasi ("Unable to play media") dan diganti stand-in (item 2).
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien sesuai deskripsi dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Tampilan yang dimaksud (moss-green living wall + bunga 3D bercahaya) hanya diketahui dari Design Gallery capture — bukan observasi live — dan tidak disajikan sebagai fakta terverifikasi live.
