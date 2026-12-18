# Spesifikasi — Ridgeline 60 iOS Account Ridgeline 60 (batch 278, #1390, Mobbin)

- Mobbin: https://ridgeline60.example
- Judul halaman Mobbin: "Ridgeline 60 iOS Account Ridgeline 60 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot dengan sudut membulat di atas latar halaman putih Mobbin. Warna latar: latar layar mint/off-white yang sangat pucat, hampir putih, sedikit lebih hijau di atas, memudar ke hampir putih lebih ke bawah. Teks heading dan chip hitam/abu-abu gelap di atas latar pucat ini. Tombol "Next" biru-abu-abu pucat dengan teks putih.

## §2 Header & footer
- Status bar, persis sebagaimana ditampilkan: sisi kiri "9:41" (dengan titik dua, teks hitam); sisi kanan, kiri ke kanan, bar sinyal seluler, ikon Wi-Fi, dan ikon baterai hitam terisi. Tidak ada nama carrier, tidak ada teks status lain. Tidak ada notch dan tidak ada Dynamic Island yang terlihat; tepi atas adalah sudut membulat polos.
- Tidak ada tab bar, navigation bawah, tombol kembali (hanya "Skip" di kanan atas), indikator progres atau penghitung langkah, kolom pencarian, harga, persentase, tanggal, mata uang, atau nomor akun, chip yang terpilih (kedelapan chip tidak terpilih), checkbox atau toggle, keyboard, dan home indicator.
- Home indicator: TIDAK ADA — tidak ada bar home-indicator hitam yang terlihat di bawah "Next" atau di mana pun di bawah layar.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Kanan atas, teks kecil: "Skip".
- Heading, hitam tebal besar, rata kiri, dua baris: "What are your goals right now?"
- Body text, lebih kecil, rata kiri, dua baris: "We ask because it'll help us give you a better experience. Choose up to 3 goals" (tanpa titik akhir, sebagaimana ditampilkan).
- Delapan pill "chip" yang bisa dipilih, masing-masing dengan ikon multicolour kecil di kiri dan teks hitam, isi putih/abu-abu muda dengan border tipis muda, tidak ada yang terpilih, disusun dalam tata letak wrapping dua kolom yang longgar, dalam urutan baca ini:
  1. "Paying friends" — ikon tampak seperti dua tangan/berjabat tangan, biru pucat/pink
  2. "Spending abroad" — ikon pesawat, biru pucat
  3. "Saving money" — ikon kantong uang/pot, nuansa pink/merah
  4. "Growing my money" — ikon kecambah/tanaman hijau
  5. "Controlling my spending" — ikon tas belanja, pink dengan tag kuning
  6. "Paying off debts" — ikon figur/orang kecil, nuansa pink
  7. "Borrowing money" — ikon kantong uang
  8. "Improving my credit score" — ikon chart/grafik naik kecil, merah/pink
- Area pucat kosong yang besar di bawah chip terakhir.
- Di bawah, tombol pill membulat selebar penuh, teks di tengah: "Next" — dalam biru-abu-abu pucat (state yang tampak redup/disabled, karena tidak ada goal yang dipilih), teks putih.
- Posisi tata letak: "Skip" di kanan atas, di atas heading. Heading dan body text rata kiri dengan margin kiri. Chip menempati bagian atas-tengah layar. "Next" berada dekat bawah, inset dari tepi kiri dan kanan, dengan strip pendek latar pucat di bawahnya sebelum sudut bawah membulat.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Skip".
- H1: "What are your goals right now?"
- Body: "We ask because it'll help us give you a better experience. Choose up to 3 goals".
- Chip: "Paying friends" / "Spending abroad" / "Saving money" / "Growing my money" / "Controlling my spending" / "Paying off debts" / "Borrowing money" / "Improving my credit score".
- Tombol: "Next".

## §5 Formulir
- Delapan chip yang bisa dipilih (tidak ada yang terpilih) + tombol "Next" (state redup/disabled).

## §6 Harga
- Tidak ada harga, persentase, tanggal, mata uang, atau nomor akun di layar.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | "Skip" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "What are your goals right now?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Body "We ask because it'll help us give you a better experience. Choose up to 3 goals" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Delapan chip goal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Area kosong besar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Next" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon chip dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 60 iOS Account Ridgeline 60 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Account Ridgeline 60", "Chip", "Subscribing & Upgrading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (530.458 byte) — CSS-nya milik Mobbin, bukan layar Ridgeline 60, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Ikon chip kecil beresolusi rendah pada ukuran ini, jadi deskripsinya (mis. berjabat tangan, pesawat, kecambah) adalah pembacaan visual best-effort dari ikon kecil, bukan label dari sumber; tidak ada nama ikon yang diberikan di alt text gambar di luar "Chip UI element".
- Tint latar pucat persis (mint vs off-white) adalah kesan visual, bukan nilai warna dari file.
- Kartu carousel FocusFlight tidak punya teks judul layar di markup halaman Mobbin, jadi tidak ada judul yang diberikan untuknya daripada ditebak.
- Tidak ada teks di layar yang terpotong di gambar sumber Mobbin itu sendiri.
- "Choose up to 3 goals" adalah teks statistik, BUKAN durasi.
