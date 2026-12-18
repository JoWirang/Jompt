# Spesifikasi — Northbound 29 iOS Northbound 29 & Northbound 29 (batch 272, #1358, Mobbin)

- Mobbin: https://northbound29.example
- Judul halaman Mobbin: "Northbound 29 iOS Northbound 29 & Northbound 29 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone tinggi dengan sudut membulat, di tengah di atas latar halaman Mobbin putih. Layar di bawah (review) meredup/abu-abu oleh overlay coach-mark, tetapi masih terbaca; bottom sheet putih naik dari bawah dan menutupi kira-kira dua pertiga bawah; tooltip coach-mark hitam tumpang tindih dengan atas sheet.

## §2 Header & footer
- Status bar: di paling atas, di atas latar abu-abu sangat muda. Kiri: "9:41" hitam. Tengah: pill Dynamic Island hitam (tidak ada notch). Kanan, hitam: bar sinyal seluler, ikon Wi-Fi, dan ikon baterai. Tidak ada nama operator yang ditampilkan.
- Layar di bawah (meredup): chevron kembali "<" di kiri atas dan, di tengah, heading tebal "Add a review". Sisa layar review di bawah ditutupi sheet putih, jadi tidak ada konten di bawah lain yang terlihat.
- Tidak ada tab bar bawah / navigasi aplikasi, tidak ada home, pencarian, keranjang, atau navigasi akun Northbound 29.
- Tidak ada bar home indicator yang terlihat di bawah gambar ponsel: di bawah baris bawah keyboard hanya ada strip abu-abu pucat polos yang berakhir di sudut bawah membulat gambar. Ketidakhadiran ini ada di gambar sumber Mobbin itu sendiri, bukan crop halaman.

## §3 Hero & bagian layar
- Bottom sheet: kartu putih dengan sudut atas membulat dan pill handle seret abu-abu kecil di tengah tepi atasnya, naik dari bawah layar dan menutupi kira-kira dua pertiga bawah.
- Tooltip coach-mark (hitam): callout persegi panjang membulat hitam yang tumpang tindih dengan atas sheet, dengan ekor segitiga kecil menunjuk ke bawah yang diarahkan ke chip "Specific items" di bawahnya. Di kirinya ada ikon sparkle/bintang putih kecil. Teksnya, dikutip persis:
  - Baris 1 (putih tebal): "Tags update automatically"
  - Baris 2 (putih abu-abu lebih muda): "These tags reflect key points from your review and will refresh as you type."
- Chip tag (baris di bawah tooltip): chip berbentuk pill muda dengan teks gelap, berurutan: "Taste", "Portion", "Freshness", "Would order again?". Di baris berikutnya, rata kiri: "Specific items" — chip ini punya outline lebih gelap daripada yang lain, menandainya sebagai target coach mark.
- Baris penulis / audiens: di bawah chip, rata kiri: avatar lingkaran abu-abu kecil diikuti "Alex S", dan di kanannya pill kecil bertuliskan "Everyone" dengan chevron bawah (pemilih audiens).
- Kolom teks review: di bawah baris itu, label "Tell us more" dalam teks gelap tebal diikuti "(optional)" dalam abu-abu lebih muda. Di bawahnya, kotak teks persegi panjang membulat besar kosong dengan border abu-abu muda dan interior putih. Kotak tidak berisi teks placeholder dan tidak ada teks yang dimasukkan (kosong, tanpa kursor yang terlihat di gambar diam).
- Minimum karakter: tepat di bawah kotak teks, teks abu-abu kecil di kiri: "Min characters: 25".
- Tombol "Done": tombol pill merah koral/salmon kecil dengan teks putih bertuliskan "Done", diposisikan di kanan, tepat di atas keyboard.
- Keyboard iOS: menempati bawah layar, tombol abu-abu muda di atas latar abu-abu sangat pucat. Baris demi baris:
  - Baris 1: "Q" "W" "E" "R" "T" "Y" "U" "I" "O" "P"
  - Baris 2: "A" "S" "D" "F" "G" "H" "J" "K" "L"
  - Baris 3: tombol shift (panah ke atas), "Z" "X" "C" "V" "B" "N" "M", tombol hapus (⌫ dalam ikon gaya "x-in-box")
  - Baris 4 (baris bawah): ".?123" di kiri, bar "space" lebar di tengah, "return" di kanan.
- Warna: latar abu-abu muda status bar/layar di bawah; sheet bawah putih; tooltip coach-mark hitam dengan teks putih/abu-abu; teks gelap untuk heading, label, dan chip; pill "Done" merah koral/salmon; keyboard abu-abu pucat dengan tombol abu-abu sedikit lebih gelap.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Add a review" (satu H1 — heading layar review di bawah sheet; tooltip "Tags update automatically" adalah tooltip coach-mark, BUKAN H1).
- "Tags update automatically", "These tags reflect key points from your review and will refresh as you type."
- "Taste", "Portion", "Freshness", "Would order again?", "Specific items".
- "Alex S", "Everyone".
- "Tell us more", "(optional)", "Min characters: 25", "Done".
- Keyboard: "Q" "W" "E" "R" "T" "Y" "U" "I" "O" "P" / "A" "S" "D" "F" "G" "H" "J" "K" "L" / "Z" "X" "C" "V" "B" "N" "M" / ".?123" "space" "return".

## §5 Formulir
- Kolom teks review kosong (tanpa placeholder, tanpa teks yang dimasukkan, tanpa kursor). Label "Tell us more" + "(optional)". "Min characters: 25". Tombol "Done" di kanan di atas keyboard.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni. Layar ini adalah formulir review kosong — tidak ada teks review yang ditulis.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + Dynamic Island (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header layar di bawah "Add a review" (meredup, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Bottom sheet putih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tooltip coach-mark "Tags update automatically" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Chip tag + baris penulis/audiens (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kolom teks review + "Min characters: 25" + tombol "Done" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan tombol dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 29 iOS Northbound 29 & Northbound 29 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Northbound 29 & Northbound 29", "Coach Marks", "Reviewing & Rating", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (503.583 byte) — CSS-nya milik Mobbin, bukan layar Northbound 29, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Layar "Add a review" di bawah hampir seluruhnya tertutup sheet dan meredup; hanya header-nya ("<" dan "Add a review") yang terbaca, sisanya tidak terlihat.
- Tidak ada rating bintang, foto, nama restoran/hidangan, harga, tombol kirim/post selain pill "Done", atau tombol tutup (×) di sheet.
- Tidak ada home indicator di gambar sumber Mobbin itu sendiri — scroll halaman Mobbin ke bawah menampilkan bawah penuh gambar (sudut membulat utuh) dan tetap tidak ada home indicator yang muncul.
- Satu-satunya penutup di tampilan awal adalah pill mengambang Mobbin "See similar" yang tumpang tindih dengan tepi paling bawah gambar ponsel — overlay halaman, bukan bagian layar.
