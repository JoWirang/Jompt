# Spesifikasi — Kestrel Works 99 iOS Select (batch 278, #1388, Mobbin)

- Mobbin: https://kestrelworks99.example
- Judul halaman Mobbin: "Kestrel Works 99 iOS Select Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot berbentuk ponsel dengan sudut membulat dan border/outline abu-abu muda tipis, di atas latar halaman putih. Seluruh latar layar ponsel putih. Tidak ada bezel perangkat terpisah, bayangan, atau bingkai hardware yang digambar Mobbin di sekitarnya; screenshot mengisi bentuk ponsel.

## §2 Header & footer
- Status bar (atas layar ponsel, latar putih, teks/ikon hitam): waktu di kiri "9:41" — dengan titik dua, bukan titik. Di kanan, berurutan: bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai hitam solid yang hampir penuh. Tidak ada notch dan tidak ada Dynamic Island yang terlihat; status bar berada di atas putih polos tanpa cut-out. Waktu "9:41" adalah waktu placeholder iOS standar di screenshot sumber.
- Tidak ada tab bar, home indicator, tombol primer (tidak ada tombol "Continue", "Select", atau serupa), kolom pencarian, harga, persentase, tanggal, saldo, nomor akun, atau data lain, profil/avatar, notifikasi, dan heading kedua atau body copy di luar "Choose your card" dan caption kartu.
- Home indicator: TIDAK ADA / tidak terlihat. Bawah gambar sumber terpotong di baris ketiga kartu, jadi tidak bisa diketahui apakah home indicator ada di bawah titik itu di layar aplikasi asli; home indicator tidak ada di bagian yang ditampilkan Mobbin.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Di bawah status bar, di kiri, chevron hitam "<" (panah kembali), sendirian, tanpa teks yang menyertainya.
- Di bawah itu, heading hitam besar dalam font sans-serif, rata kiri: "Choose your card".
- Di bawah heading, grid 2 kolom gambar kartu debit, dengan caption teks abu-abu kecil di tengah di bawah setiap kartu. Baris 1: kiri — kartu hijau gelap, kiri atas "Kestrel Works 99" putih huruf kecil, kanan atas chip EMV perak/abu-abu, tengah monogram "BU" kuning/emas besar yang saling terkait, kiri bawah "debit" putih kecil, kanan bawah lingkaran Mastercard yang tumpang tindih merah/kuning-oranye; caption di bawah: "Baylor University". Kanan — kartu hitam, "Kestrel Works 99" dan chip yang sama di atas, tengah logo "XII" (Big 12) putih besar yang distilisasi, kiri bawah "debit", kanan bawah lingkaran Mastercard; caption di bawah: "Big 12 Conference". Baris 2: kiri — kartu merah/crimson, "Kestrel Works 99" dan chip di atas, tengah logo "I STATE" kuning besar (huruf "I" besar di belakang kata "STATE"), kiri bawah "debit", kanan bawah lingkaran Mastercard; caption di bawah, dalam dua baris: "Iowa State / University". Kanan — kartu ungu, "Kestrel Works 99" dan chip di atas, tengah "Wildcats" dalam font script/outline yang ringan, kiri bawah "debit", kanan bawah lingkaran Mastercard; caption di bawah, dalam dua baris: "Kansas State / University". Baris 3 (hanya baru terlihat): tepi atas melengkung dua kartu lebih lanjut, satu abu-abu (kiri) dan satu lavender/ungu (kanan); tidak ada logo, teks, atau caption untuk baris ini yang terlihat.
- Layar ponsel tidak menunjukkan wordmark Kestrel Works 99 selain "Kestrel Works 99" kecil di setiap kartu.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "<" (panah kembali).
- H1: "Choose your card".
- Kartu: "Kestrel Works 99" / "debit" (di setiap kartu); "BU" / "XII" / "I STATE" / "Wildcats".
- Caption: "Baylor University" / "Big 12 Conference" / "Iowa State" / "University" / "Kansas State" / "University".

## §5 Formulir
- Tidak ada kolom input/formulir di layar.

## §6 Harga
- Tidak ada harga, persentase, tanggal, atau teks lain di layar ponsel.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Panah kembali "<" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Choose your card" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu baris 1: Baylor + Big 12 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu baris 2: Iowa State + Kansas State (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu baris 3 terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Caption universitas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (kartu debit dibangun sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 99 iOS Select Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Select", "Card", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (498.845 byte) — CSS-nya milik Mobbin, bukan layar Kestrel Works 99, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Terpotong di file sumber Mobbin itu sendiri (bukan hanya viewport halaman): baris ketiga kartu terpotong oleh tepi bawah gambar sumber — hanya potongan atas kartu abu-abu (kiri) dan kartu lavender/ungu (kanan) yang ada, dengan bawah, logo, dan caption-nya hilang, dan sudut bawah membulat gambar ponsel memotongnya. Scroll halaman tidak menampilkan lebih banyak kartu itu. Desain kartu, logo, dan caption baris 3 TIDAK ditebak.
- Home indicator: tidak ada di bagian yang ditampilkan; keberadaannya di bawah titik potong TIDAK diketahui.
- UUID penuh URL gambar tidak sepenuhnya terbaca di tampilan elemen, dan file gambar tidak dibuka langsung — URL dilaporkan hanya sebagaimana terlihat.
