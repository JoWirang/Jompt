# Spesifikasi — Northbound 341 Business iOS Northbound 341 & History (batch 276, #1378, Mobbin)

- Mobbin: https://northbound341.example
- Judul halaman Mobbin: "Northbound 341 Business iOS Northbound 341 & History Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar aplikasi hitam; daftar transaksi berada di atas kartu membulat abu-abu sangat gelap; kolom pencarian dan pill "Filters" abu-abu gelap; teks putih atau abu-abu muda, dengan jumlah putih dan satu baris peringatan oranye. Gambar itu sendiri adalah layar berbentuk ponsel dengan sudut membulat besar dan latar hitam; disajikan di tengah di kartu putih Mobbin.

## §2 Header & footer
- Status bar (atas layar ponsel, putih di atas hitam): waktu "9:41" di kiri, dengan titik dua (bukan titik). Di kanan, berurutan: bar sinyal seluler, ikon Wi-Fi, dan ikon baterai (hampir penuh, outline putih dengan isi putih). Tidak ada notch dan tidak ada Dynamic Island yang terlihat — tepi atas hitam tanpa gangguan.
- Tidak ada tab bar: tidak ada navigation bawah sama sekali di layar aplikasi.
- Tidak ada home indicator: tidak ada bar putih di bawah layar ponsel.
- Tidak ada tombol lain di layar ponsel selain panah kembali, ikon download, kolom pencarian, dan pill "Filters" — tidak ada tombol compose/tambah, gear pengaturan, avatar profil, dan tidak ada tautan "See all" yang terlihat.
- Tidak ada saldo, nama akun, total mata uang, chart, atau header ringkasan yang terlihat di atas "Transactions".

## §3 Bagian layar
- Baris atas: panah kembali menunjuk ke kiri di dalam lingkaran abu-abu gelap (kiri), dan ikon download/bagikan (panah bawah ke dalam tray) di dalam lingkaran abu-abu gelap (kanan).
- Heading (besar, tebal, putih): "Transactions".
- Kolom pencarian (pill abu-abu gelap, ikon kaca pembesar di kiri): "Search".
- Di bawah kolom pencarian, pill abu-abu gelap rata kiri dengan ikon filter/sliders: "Filters".
- Label bagian (putih, rata kiri): "Today".
- Daftar transaksi (kartu membulat abu-abu gelap), empat baris:
  1. Ikon: dua bendera melingkar yang tumpang tindih — bendera Amerika Serikat di atas, bendera Singapura di bawah. Teks: "Main · USD → Main · SGD". Baris kedua: "11:17 AM ·" diikuti bar ter-blur/redaksi abu-abu gelap (nama yang tidak terbaca). Sisi kanan, dua baris: "-$0.50" di atas, "+S$0.64" di bawahnya.
  2. Ikon bendera AS/Singapura yang tumpang tindih yang sama. Teks (membungkus dalam dua baris, terpotong): "Main · USD → Main ·" lalu "SGD" di baris kedua. Baris kedua: "11:17 AM ·" diikuti bar ter-blur/redaksi abu-abu gelap. Sisi kanan: "+S$0.64" di atas, "-$0.50" di bawahnya.
  3. Ikon: lingkaran biru dengan simbol rantai/tautan putih, dengan badge jam putih kecil di kanan bawahnya. Teks: "Sent via Payout link". Baris kedua: "11:06 AM ·" diikuti bar ter-blur/redaksi abu-abu gelap. Baris ketiga: "Travel". Sisi kanan: "-S$1".
  4. Ikon: lingkaran ungu/lavender solid dengan badge "!" oranye kecil di kanan bawahnya. Teks: "To" diikuti bar ter-blur/redaksi abu-abu (nama penerima tidak terbaca). Baris kedua: "11:03 AM ·" diikuti bar ter-blur/redaksi abu-abu gelap. Baris ketiga, oranye: "Expense info required". Baris keempat: "Travel". Sisi kanan: "-S$1".
- Label bagian (putih, rata kiri, di bawah kartu): "December 1".
- Kartu membulat abu-abu gelap kedua dimulai, dengan satu baris yang sebagian terlihat: ikon: lingkaran ungu/lavender solid dengan badge "+" putih kecil di kanan bawahnya. Teks: "From" diikuti bar ter-blur/redaksi abu-abu. Baris kedua: "7:51 PM". Sisi kanan: "+S$10". Kartu ini terpotong di gambar sumber itu sendiri: hanya baris pertamanya yang terlihat, dan bahkan baris itu sebagian terpotong di tepi bawah gambar ponsel — tidak ada transaksi December 1 lebih lanjut, dan tidak ada tepi bawah kartu itu, yang ditampilkan.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Transactions".
- "Search", "Filters", "Today".
- "Main · USD → Main · SGD", "11:17 AM ·" (nama redaksi), "-$0.50", "+S$0.64".
- "Main · USD → Main ·" / "SGD", "11:17 AM ·" (nama redaksi), "+S$0.64", "-$0.50".
- "Sent via Payout link", "11:06 AM ·" (nama redaksi), "Travel", "-S$1".
- "To" (nama redaksi), "11:03 AM ·" (nama redaksi), "Expense info required", "Travel", "-S$1".
- "December 1".
- "From" (nama redaksi), "7:51 PM", "+S$10".

## §5 Formulir
- Kolom pencarian dengan placeholder "Search". Tidak ada formulir lain.

## §6 Harga
- Jumlah transaksi "-$0.50", "+S$0.64", "-S$1", "+S$10" — semuanya teks statistik, bukan durasi.
- Literal "USD" ×2 di layar (label "Main · USD → Main · SGD" dua baris) — di build ditulis deskriptif "Main · US dollar → Main · SGD" sesuai aturan Jo 26 Nov 2026; lihat §12.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris atas: panah kembali + ikon download (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Transactions" + kolom pencarian "Search" + pill "Filters" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label "Today" + dua baris pertukaran "Main · USD → Main · SGD" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Sent via Payout link" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "To" + "Expense info required" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Label "December 1" + kartu kedua yang terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (bendera dan ikon dibangun sebagai panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Jumlah transaksi "-$0.50", "+S$0.64", "-S$1", "+S$10" — teks statistik, bukan durasi.
- Literal "USD" ×2 di layar ("Main · USD → Main · SGD" dua baris) — di build ditulis deskriptif "Main · US dollar → Main · SGD".

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 341 Business iOS Northbound 341 & History Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Stacked List", "Badge", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (474.505 byte) — CSS-nya milik Mobbin, bukan layar Northbound 341 Business, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Literal "USD" di layar: label transaksi menampilkan "Main · USD → Main · SGD" (dua baris) — di build ditulis deskriptif "Main · US dollar → Main · SGD" sesuai aturan Jo 26 Nov 2026. Simbol "$" pada jumlah ("-$0.50", "+S$0.64", "-S$1", "+S$10") dibangun apa adanya.
- Nama penerima/pengirim setelah "To" dan "From", dan nama setelah "11:17 AM ·", "11:06 AM ·", dan "11:03 AM ·", di-blur/redaksi dengan bar abu-abu di gambar sumber Mobbin itu sendiri — nama itu tidak terbaca dan tidak ditebak; dibangun sebagai bar abu-abu (panel redaksi).
- Judul baris 2 terpotong di gambar sumber itu sendiri: judul berbunyi "Main · USD → Main ·" dengan "SGD" membungkus ke baris kedua — dibangun persis terbungkus dua baris.
- Kartu "December 1" terpotong di gambar sumber itu sendiri: hanya baris pertamanya ("From", "7:51 PM", "+S$10") yang terlihat, dan bahkan baris itu sebagian terpotong di tepi bawah gambar ponsel — tidak ada transaksi December 1 lebih lanjut, tab bar, atau home indicator yang dibangun.
