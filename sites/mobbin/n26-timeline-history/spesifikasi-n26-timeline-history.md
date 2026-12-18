# Spesifikasi — Bramble Labs 486 iOS Timeline & History (batch 280, #1398, Mobbin)

- Mobbin: https://bramblelabs486.example
- Judul halaman Mobbin: "Bramble Labs 486 iOS Timeline & History Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan pemilik proyek 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar ponsel putih. Header aplikasi dengan H1 "Home" dan ikon header; saldo besar di atas; grup transaksi dengan heading abu-abu muda; tab bar di bawah; home indicator ADA (bar abu-abu di bawah tab bar, setelah scroll).

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "09:41" hitam, dengan titik dua, zero-padded (DENGAN nol di depan). Kanan: bar sinyal seluler, ikon kipas Wi-Fi, dan pill baterai horizontal, sebagian besar hitam/terisi. Tengah status bar putih polos. Tidak ada notch dan tidak ada Dynamic Island.
- Header aplikasi: H1 "Home" di kiri; di kanan ikon pencarian (kaca pembesar), ikon mata, ikon daftar, ikon "?" di speech-bubble dengan titik hijau kecil, dan avatar hijau pucat "J".
- Tab bar di paling bawah: "Home" (aktif, teal) / "Spaces" / "Explore" / "Cards".
- Home indicator: ADA — bar abu-abu di bawah tab bar, terlihat setelah scroll.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Heading (H1): "Home".
- Saldo: "4,07 €" (desimal KOMA, tanda euro SETELAH angka — dibangun persis); label kecil abu-abu "Current balance".
- Seksi "YESTERDAY": baris "Pulse Gym" — "-€49.80" (ikon melingkar merah "F" putih); baris "SwiftSend" — "€50.00" (hijau di atas pill hijau pucat).
- Seksi "TUESDAY 23 MAY": baris "Pulse Gym" — "-€127.80"; baris "SwiftSend" — "€130.00".
- Seksi "SUNDAY 16 APRIL": baris "Mio" — "-€2.86" (ikon melingkar merah huruf "Mio" putih; baris terakhir layar).
- Tab bar sebagaimana dideskripsikan di atas; home indicator di bawahnya.
- Tidak ada potongan file sumber — layar terlihat utuh dari status bar sampai home indicator.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "09:41".
- H1: "Home".
- "4,07 €" / "Current balance".
- "YESTERDAY" / "Pulse Gym" / "-€49.80" / "SwiftSend" / "€50.00".
- "TUESDAY 23 MAY" / "Pulse Gym" / "-€127.80" / "SwiftSend" / "€130.00".
- "SUNDAY 16 APRIL" / "Mio" / "-€2.86".
- Tab bar: "Home" / "Spaces" / "Explore" / "Cards".

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- Jumlah uang adalah teks statistik ("4,07 €", "-€49.80", "€50.00", "-€127.80", "€130.00", "-€2.86"), bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "09:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Home" + ikon header (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Saldo "4,07 €" + "Current balance" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Seksi "YESTERDAY" + 2 baris transaksi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Seksi "TUESDAY 23 MAY" + 2 baris transaksi (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Seksi "SUNDAY 16 APRIL" + baris "Mio" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon header, ikon transaksi, dan avatar dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga; jumlah uang adalah teks statistik.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 486 iOS Timeline & History Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Home", "Stacked List".
- Terminal: halaman Mobbin terdownload (455.317 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 486, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Deskripsi alt gambar sumber: "Bramble Labs 486 iOS Timeline & History Screen containing Stacked List & Thumbnail UI elements".
- Warna baris transaksi: "SwiftSend" hijau di atas pill hijau pucat; "Pulse Gym" dan "Mio" hitam (bukan merah) dengan ikon melingkar merah.
- Home indicator tidak terlihat di viewport awal (di bawah tab bar, di luar gambar awal), muncul setelah scroll — dibangun karena terverifikasi ada.
