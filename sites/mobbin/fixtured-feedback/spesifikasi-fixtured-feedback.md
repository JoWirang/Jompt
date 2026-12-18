# Spesifikasi — Ridgeline 232 iOS Ridgeline 232 (batch 271, #1355, Mobbin)

- Mobbin: https://ridgeline232.example
- Judul halaman Mobbin: "Ridgeline 232 iOS Ridgeline 232 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: bottom sheet umpan balik pembatalan, bukan halaman aplikasi penuh. Status bar di atas latar abu-abu muda; sheet besar dengan sudut atas membulat menempati sebagian besar lebar; heading "Why are you cancelling?" di tengah dekat atas sheet dengan tombol tutup "×" di kanan atas; kartu putih berisi enam baris alasan; di bawah kartu, sisa ponsel (~setengah bawah) abu-abu pucat polos yang kosong.

## §2 Header & footer
- Status bar (paling atas, hitam di atas latar abu-abu muda): kiri "9:41"; kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai hitam (gelap, hampir penuh). Tidak ada notch dan tidak ada Dynamic Island — tidak ada cut-out hitam sama sekali; status bar berada di atas latar abu-abu polos di antara sudut atas membulat.
- Tidak ada bar atas lain, logo, tombol kembali, navigation/tab bar bawah, atau bar home indicator di bawah.

## §3 Hero & bagian layar
- Latar: abu-abu muda dingin pucat / abu-abu lavender sangat pucat secara keseluruhan. Strip sempit di belakang status bar abu-abu sedang sedikit lebih gelap; di bawahnya area sheet off-white/abu-abu pucat yang lebih muda.
- Sheet besar dengan sudut atas membulat menempati sebagian besar lebar layar.
- Heading (di tengah dekat atas sheet, sans-serif hitam tebal): "Why are you cancelling?".
- Kontrol tutup (kanan atas sheet, sejajar dengan heading): tombol lingkaran putih berisi "×" (X) hitam.
- Kartu putih (di bawah heading, persegi panjang membulat putih menjorok dari tepi sheet): berisi enam baris yang dipisahkan garis pembagi horizontal abu-abu muda yang sangat tipis. Teks baris rata kiri, abu-abu gelap/hitam, sans-serif berat biasa, jarak vertikal lapang. Tidak ada ikon, tombol radio, checkbox, checkmark, chevron, atau highlight seleksi di baris mana pun, dan tidak ada baris yang tampak terpilih.
- Di bawah kartu putih, sisa ponsel (kira-kira setengah bawah gambar) abu-abu pucat polos yang kosong, dengan sudut bawah membulat sheet di paling bawah.
- Tidak ada ilustrasi, foto, logo, atau grafik lain di mana pun di layar, dan tidak ada teks lain.
- Warna: latar abu-abu muda dingin pucat / abu-abu lavender sangat pucat; strip status bar abu-abu sedang sedikit lebih gelap; area sheet off-white/abu-abu pucat lebih muda; teks hitam/abu-abu gelap; kartu putih; tombol tutup lingkaran putih berisi "×" hitam.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Why are you cancelling?" (satu H1 — heading sheet).
- "Too expensive", "Don't use the app", "Not valuable enough", "Missing sports/competitions", "Missing features", "Other".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Tidak ada formulir. Tidak ada kolom entri teks "Other".

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Sheet + heading "Why are you cancelling?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol tutup "×" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu putih + baris "Too expensive" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Don't use the app" + "Not valuable enough" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Missing sports/competitions" + "Missing features" + "Other" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Area abu-abu kosong bawah sheet (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (sheet dan tombol dibangun sebagai panel/teks CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Ridgeline 232 iOS Ridgeline 232 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Ridgeline 232", "Cancel", "Canceling Subscription", "Giving Ridgeline 232", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (523.486 byte) — CSS-nya milik Mobbin, bukan layar Ridgeline 232, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Panah mouse-pointer hitam yang terlihat di atas pembagi "Too expensive" / "Don't use the app" di beberapa screenshot adalah pointer browser live, bukan terpanggang di gambar — tidak dibangun.
- Tidak ada yang terpotong atau tidak terbaca di gambar sumber itu sendiri. Yang tampak terpotong hanya viewport halaman yang memotong bagian bawah gambar ponsel yang tinggi sebelum di-scroll (efek viewport, bukan crop di file sumber Mobbin).
- Nilai hex yang tepat dari warna abu-abu tidak diukur; warna adalah deskripsi visual saja.
- Tidak ada bar home indicator di bawah, navigation/tab bar bawah, tombol kembali, tombol konfirmasi/lanjutkan/kirim, kolom teks — layar berakhir setelah baris "Other"; tidak ada yang bisa diketuk di bawahnya kecuali area abu-abu kosong. Tidak ada branding aplikasi, logo, ilustrasi, gambar, atau ikon selain ikon status bar dan tombol tutup "×"; tidak ada state terpilih/dicentang di enam alasan mana pun, dan tidak ada kolom entri teks "Other".
