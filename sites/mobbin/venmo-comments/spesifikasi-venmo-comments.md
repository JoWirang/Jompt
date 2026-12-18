# Spesifikasi — Velora 643 iOS Velora 643 (batch 277, #1384, Mobbin)

- Mobbin: https://velora643.example
- Judul halaman Mobbin: "Velora 643 iOS Velora 643 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai persegi panjang putih tinggi dengan sudut membulat di tengah di atas latar putih/abu-abu muda halaman. Latar layar putih seluruhnya. Satu-satunya elemen berwarna adalah lingkaran avatar biru, lingkaran tombol kembali abu-abu, bar redaksi abu-abu, dan kolom "Add a comment" abu-abu sangat muda di bawah.

## §2 Header & footer
- Status bar (latar putih): kiri, "9:41" — dengan titik dua, hitam. Kanan, hitam: bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai. Ikon baterai tampak penuh; tidak ada angka persentase yang ditampilkan. TIDAK ada notch dan TIDAK ada Dynamic Island — status bar adalah strip putih polos tanpa cut-out.
- Tidak ada tab bar, navigation bawah, judul navigation-bar, kolom pencarian, tombol kirim/post, kontrol like, reply, share, atau more-options, keyboard, komentar kedua di luar "Hope you enjoyed it!", jumlah pembayaran dalam dolar, atau heading, label, atau tombol lain.
- Home indicator: TIDAK ADA. Tidak ada bar home-indicator hitam atau putih di bawah layar; pill "Add a comment" adalah elemen terakhir, di atas sudut bawah membulat layar.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Di bawah status bar — kontrol kembali: di kiri atas, chevron/panah menunjuk ke kiri "‹" dalam lingkaran abu-abu muda. Tidak ada judul, heading, atau kontrol lain di sampingnya; sisa baris header itu ruang putih kosong.
- Entri pertama (pembayaran): di kiri, dua avatar melingkar yang tumpang tindih: di depan, lingkaran biru dengan huruf kapital putih "A"; di belakangnya dan sebagian tertutup, lingkaran abu-abu muda dengan siluet orang abu-abu yang lebih gelap. Di kanan avatar, teks berbunyi, baris demi baris: "You paid" diikuti bar persegi panjang abu-abu muda solid tempat nama penerima seharusnya (ini redaksi di gambar sumber, bukan teks terpotong); lalu "for Here's your 10 cents" — "for" abu-abu, "Here's your 10 cents" hitam; lalu, dalam teks abu-abu yang lebih kecil, "June 21, 2026 · 10:05 PM" (dengan titik tengah antara tanggal dan waktu). Tidak ada jumlah dolar, tidak ada harga lain, dan tidak ada teks lain yang ditampilkan untuk entri ini.
- Entri kedua (komentar): di kiri, satu avatar melingkar biru dengan huruf kapital putih "A". Di kanannya, di atas, kata "You" hitam tebal; di bawahnya, hitam, "Hope you enjoyed it!"; di kanan atas entri ini, dalam teks abu-abu kecil, "6s".
- Tengah layar: area besar ruang putih kosong polos — lebih dari setengah tinggi layar — tanpa teks, ikon, pemisah, atau elemen lain. Dikonfirmasi di tampilan penuh dan di crop 2x yang diperbesar dari atas dan bawah gambar ponsel.
- Bawah layar: satu kolom pill membulat abu-abu sangat muda, membentang hampir selebar penuh layar, berisi teks placeholder abu-abu: "Add a comment". Tidak ada tombol kirim/post, tidak ada ikon di dalam kolom, dan tidak ada kontrol lain di bawah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- TIDAK ADA H1 — layar ini TIDAK punya heading di dalam layar; tidak ada judul layar di ponsel, jadi TIDAK ada `<h1>` yang dibangun (seperti preseden #1366/#1367 batch 274).
- Entri pembayaran: "You paid" + [bar redaksi abu-abu] + "for Here's your 10 cents" + "June 21, 2026 · 10:05 PM".
- Entri komentar: "You" / "Hope you enjoyed it!" / "6s".
- Kolom bawah: "Add a comment" (placeholder).

## §5 Formulir
- Satu kolom pill "Add a comment" (placeholder abu-abu, tanpa tombol kirim).

## §6 Harga
- Tidak ada harga (tidak ada jumlah pembayaran dalam dolar; "10 cents" adalah teks pesan, bukan harga yang dibayar).
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Entri pembayaran "You paid" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Entri komentar "Hope you enjoyed it!" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ruang putih kosong tengah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kolom "Add a comment" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Avatar "A" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada heading di layar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar dibangun sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Velora 643 iOS Velora 643 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Velora 643", "Date & Time", "Avatar", "Commenting & Replying", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (489.567 byte) — CSS-nya milik Mobbin, bukan layar Velora 643, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Nama penerima setelah "You paid" diganti oleh bar persegi panjang abu-abu muda solid di gambar itu sendiri (redaksi di sumber, bukan potongan viewport); build memakai bar abu-abu, nama TIDAK ditebak. Identitas di balik avatar "A" biru juga tidak diberikan — hanya inisial "A" yang ditampilkan.
- Layar TIDAK punya heading: tidak ada `<h1>` yang dibangun (H1 = 0).
- Persentase baterai persis tidak terverifikasi (ikon saja, tanpa angka).
- "Here's your 10 cents" dibangun apa adanya (teks UI pendek).
