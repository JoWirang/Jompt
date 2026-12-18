# Spesifikasi — Arunika Nine Store iOS Help & Support (batch 277, #1382, Mobbin)

- Mobbin: https://arunikanine.example
- Judul halaman Mobbin: "Arunika Nine Store iOS Help & Support Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iOS yang terpotong dengan sudut atas dan bawah membulat, di tengah di kartu putih Mobbin. Gambar ponsel putih di bawah status bar, dengan pita header bagian abu-abu muda pucat. Lembar putih dengan sudut atas membulat berada di bawah status bar abu-abu.

## §2 Header & footer
- Status bar (atas ponsel, teks/ikon hitam di atas pita abu-abu muda): di kiri, waktu "9:41" dengan titik dua (bukan titik). Di kanan, ikon sinyal seluler empat bar (bar menaik kiri ke kanan), ikon kipas Wi-Fi, dan pill baterai horizontal, sebagian besar hitam/terisi, dengan nub terminal kecil di kanannya. Tidak ada notch dan tidak ada Dynamic Island — strip status bar abu-abu kontinu dan tanpa gangguan, tanpa cutout kamera.
- Tidak ada tab bar, navigation bawah, kolom pencarian, tombol call-to-action, harga, persentase, tanggal, nama pengguna, avatar, atau kontrol pengaturan di layar ponsel.
- Home indicator: TIDAK ADA — tidak ada bar home-indicator yang terlihat di mana pun di bawah gambar ponsel.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Lembar putih: kiri atas, chevron kembali "<" dalam lingkaran putih.
- Heading besar tebal hitam: "Get Help".
- Header bagian pertama, di atas pita abu-abu muda pucat, teks hitam tebal: "Get help with a product you own."
- Baris 1: ikon persegi biru dengan logo Arunika Nine putih; judul hitam tebal "Arunika Nine Support"; subteks abu-abu dalam dua baris, "Read helpful articles, contact an expert, or schedule repairs with Arunika Nine Support."; panah tautan eksternal diagonal "↗" di ujung kanan.
- Header bagian kedua, di atas pita abu-abu muda pucat, teks hitam tebal: "Get help buying or with an order."
- Baris 2: ikon handset telepon hitam; judul hitam tebal "Call"; subteks abu-abu dalam dua baris, "Talk to an expert and get your questions answered."; panah tautan eksternal diagonal "↗" di ujung kanan.
- Baris 3: ikon gelembung percakapan hitam; judul hitam tebal "Chat"; subteks abu-abu dalam satu baris, "Text to get help directly from experts."; panah tautan eksternal diagonal "↗" di ujung kanan.
- Baris 4: ikon kubus/kotak hitam; judul hitam tebal "View Orders"; subteks abu-abu dalam satu baris, "Access all your orders in the Account tab."; chevron menunjuk ke kanan ">" di ujung kanan (bukan panah diagonal).
- Garis pemisah abu-abu muda tipis memisahkan baris-baris.
- Di bawah "View Orders" ada pita kosong abu-abu muda pucat polos sampai sudut bawah membulat ponsel, tanpa teks, ikon, atau tombol lebih lanjut.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Get Help".
- Header bagian: "Get help with a product you own.", "Get help buying or with an order."
- Baris: "Arunika Nine Support" / "Read helpful articles, contact an expert, or schedule repairs with Arunika Nine Support.", "Call" / "Talk to an expert and get your questions answered.", "Chat" / "Text to get help directly from experts.", "View Orders" / "Access all your orders in the Account tab."

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading H1 "Get Help" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Header bagian (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris "Arunika Nine Support" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Call" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Chat" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris "View Orders" + pita abu-abu kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon baris dibangun sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Arunika Nine Store iOS Help & Support Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Help & Support", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (529.258 byte) — CSS-nya milik Mobbin, bukan layar Arunika Nine Store, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Ketika halaman di-scroll, baris bawah gambar ponsel utama ("Call", "Chat", "View Orders") tampak lebih pucat/memudar di screenshot, seolah memudar saat scroll — wording di §3/§4 diambil dari tampilan awal dan crop 2x, di mana teks hitam/abu-abu dan terbaca; build memakai teks hitam/abu-abu normal seperti tampilan atas utama. Pemudaran itu sendiri adalah tampilan (efek fade viewport Mobbin), bukan properti terverifikasi dari file sumber.
- Tidak ada teks di layar yang terpotong dengan ellipsis; setiap kalimat yang dikutip lengkap sebagaimana ditampilkan. Tidak ada yang terpotong di gambar sumber Mobbin itu sendiri.
- Panah mouse-pointer hitam di atas kata "you own." di beberapa screenshot adalah kursor browser, bukan bagian layar.
- Nilai hex warna persis tidak diberikan (halaman tidak menyatakannya, tidak diukur) — warna dideskripsikan sebagaimana terlihat.
