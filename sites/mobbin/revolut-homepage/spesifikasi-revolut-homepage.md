# Spesifikasi — Halcyon Co 86 iOS Halcyon Co 86 (batch 275, #1374, Mobbin)

- Mobbin: https://halcyonco86.example
- Judul halaman Mobbin: "Halcyon Co 86 iOS Halcyon Co 86". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait, sudut atas membulat saja, latar layar putih di seluruhnya. Status bar di atas, header dengan avatar "JS", H1 "Home", ikon grafik dan lonceng; kolom pencarian abu-abu; strip tab horizontal; kartu saldo dengan "S$5" dan "Singapore Dollar"; tiga tombol aksi; heading "Transactions" dengan dua baris transaksi; kartu "Confirm your email address"; tepi atas tombol/batang biru di bawahnya; tab bar bawah dengan tiga item; home indicator abu-abu gelap di paling bawah.

## §2 Header & footer
- Status bar (tepi atas, latar putih): kiri "9:41" hitam tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (outline hitam, isi hitam, hampir penuh), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Header: avatar lingkaran abu-abu muda di kiri dengan inisial "JS"; H1 "Home" hitam tebal di tengah (kata di tengah baris header); ikon grafik batang dan ikon lonceng di kanan.
- Tab bar bawah: "R" biru / "Home" (terpilih, biru) di kiri, "Transfer" (ikon dua panah berlawanan) di tengah, "Hub" (ikon grid empat kotak) di kanan.
- Home indicator: ADA — bar horizontal abu-abu gelap di tengah di bawah tab bar bawah, di paling bawah screenshot.

## §3 Bagian layar
- Kolom pencarian abu-abu muda: "Search".
- Strip tab horizontal: "Accounts" (terpilih, pill putih) / "Cards" / "nked" (huruf pertama tertutup kursor — kata penuh TIDAK terverifikasi, JANGAN dilengkapi) / "Stocks" / "Vaul" (terpotong di sumber, dibangun persis terpotong).
- Kartu saldo: angka besar tebal "S$5" + lingkaran biru pucat dengan chevron bawah biru; di bawahnya setengah lingkaran merah bendera Singapura (paruh bawah terpotong oleh kartu) + teks "Singapore Dollar".
- Tiga tombol aksi: "+" / "Add money", panah tukar / "Exchange", "..." / "More".
- Heading "Transactions" + "..." di kanan.
- Baris transaksi 1: ikon lingkaran biru pucat (ikon kartu/dompet), "Metal plan fee", "Today, 8:50 AM", "-S$19.99".
- Baris transaksi 2: dua lingkaran tumpang tindih (merah + kuning/oranye) dengan lencana "+" biru kecil, "Money added via" / "··3279", "Today, 8:49 AM", "+S$24.99".
- Kartu "Confirm your email address" (ilustrasi amplop, body "Verify your email to keep your" / "account extra secure", "×" abu-abu untuk menutup).
- Di bawah kartu email hanya tepi atas batang/tombol biru solid membulat yang terlihat — label TIDAK TERBACA, dibangun sebagai tombol biru tanpa label (bukan ditebak).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "JS" (avatar).
- H1: "Home".
- "Search".
- "Accounts", "Cards", "nked", "Stocks", "Vaul".
- "S$5", "Singapore Dollar".
- "Add money", "Exchange", "More".
- "Transactions".
- "Metal plan fee", "Today, 8:50 AM", "-S$19.99".
- "Money added via", "··3279", "Today, 8:49 AM", "+S$24.99".
- "Confirm your email address", "Verify your email to keep your" / "account extra secure".
- "Home", "Transfer", "Hub" (tab bar bawah).

## §5 Formulir
- Kolom pencarian "Search" (tampilan saja, bukan input aktif). Tidak ada kolom input lain.

## §6 Harga
- "S$5" (saldo), "-S$19.99", "+S$24.99" (jumlah transaksi) — teks statistik, BUKAN durasi.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header avatar "JS" + H1 "Home" + ikon (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom "Search" + strip tab (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu saldo "S$5" + "Singapore Dollar" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol aksi "Add money" / "Exchange" / "More" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Daftar "Transactions" 2 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Kartu "Confirm your email address" + tombol biru tanpa label + tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan bendera dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- "S$5", "-S$19.99", "+S$24.99" — teks statistik, BUKAN durasi.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 86 iOS Halcyon Co 86", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 86", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (437.022 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 86, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tab "nked" (huruf pertama tertutup kursor — kata penuh TIDAK terverifikasi, JANGAN dilengkapi) dan "Vaul" (terpotong di sumber, dibangun persis terpotong). Tombol biru di bawah kartu email labelnya TIDAK TERBACA — dibangun sebagai tombol biru tanpa label (bukan ditebak). Bendera Singapura hanya setengah lingkaran merah (paruh bawah terpotong oleh kartu). "S$5" / "Singapore Dollar" / "-S$19.99" / "+S$24.99" / "Today, 8:50 AM" / "Today, 8:49 AM" adalah teks statistik/waktu, BUKAN durasi.
