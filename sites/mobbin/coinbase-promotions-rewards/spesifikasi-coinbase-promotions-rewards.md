# Spesifikasi — Solstice Works 23 iOS Solstice Works 23 & Solstice Works 23 (batch 275, #1371, Mobbin)

- Mobbin: https://solsticeworks23.example
- Judul halaman Mobbin: "Solstice Works 23 iOS Solstice Works 23 & Solstice Works 23 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: layar putih di kira-kira dua pertiga atas dan abu-abu muda untuk area keyboard di sepertiga bawah. Sudut atas dan bawah membulat. Status bar di atas, panah kembali, H1, label + kolom input, tombol "Apply", bar saran keyboard, keyboard QWERTY penuh, lalu home indicator hitam di atas latar keyboard. Tidak ada tab bar.

## §2 Header & footer
- Status bar (tepi atas, latar putih): kiri "9:41" hitam tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (outline hitam, isi hitam, hampir penuh), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada tab bar, navigation bawah, search bar, logo/wordmark Solstice Works 23 di dalam layar, informasi akun/saldo, harga, persentase, tanggal, mata uang, pesan sukses/error, tombol kedua selain "Apply", daftar promo-code, tautan "skip"/"cancel", atau heading lain selain H1.
- Home indicator: ADA — bar membulat horizontal hitam, di tengah di paling bawah layar ponsel, di bawah baris globe/mikrofon, di atas latar keyboard abu-abu muda.

## §3 Bagian layar
- Panah kembali "←" pada barisnya sendiri, di bawah status bar, rata kiri.
- H1, hitam tebal, rata kiri: "Add promo code".
- Label, hitam tebal yang lebih kecil, di atas input: "Enter your code (optional)".
- Kolom input: persegi panjang putih dengan outline biru (state fokus), berisi teks "Solstice Works 23" dalam huruf kapital hitam, dengan kursor teks vertikal tipis tepat setelah huruf "E" terakhir. Tidak ada teks placeholder.
- Area besar ruang putih kosong antara kolom input dan tombol.
- Tombol pill selebar penuh, biru royal terang, teks putih di tengah: "Apply".
- Bar saran keyboard (abu-abu muda): kata yang disarankan ""Solstice Works 23"" — dalam tanda kutip ganda — di kiri; slot saran tengah dan kanan kosong.
- Keyboard, menempati seluruh sepertiga bawah layar, dibangun sebagai tombol `<span>` individu:
  - Baris 1: "Q W E R T Y U I O P" (tombol huruf putih).
  - Baris 2 (menjorok): "A S D F G H J K L".
  - Baris 3: tombol shift putih (ikon panah atas), "Z X C V B N M", tombol delete/backspace abu-abu (ikon ⌫).
  - Baris 4: tombol abu-abu "123", tombol emoji abu-abu (ikon wajah tersenyum), tombol "space" putih lebar (berlabel "space" huruf kecil), tombol abu-abu "return" (berlabel "return" huruf kecil).
  - Baris bawah: ikon globe di ujung kiri dan ikon mikrofon di ujung kanan, keduanya abu-abu di atas latar keyboard abu-abu muda.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "←" (panah kembali).
- H1: "Add promo code".
- "Enter your code (optional)".
- "Solstice Works 23" (di kolom input, dengan kursor setelah "E" terakhir).
- "Apply".
- ""Solstice Works 23"" (bar saran keyboard, dalam tanda kutip ganda).
- Tombol keyboard: "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Z", "X", "C", "V", "B", "N", "M", "123", "space", "return".

## §5 Formulir
- Kolom input promo code berisi teks "Solstice Works 23" (state fokus, outline biru). Tombol "Apply" adalah satu-satunya tombol aksi.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Panah kembali "←" + H1 "Add promo code" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Label "Enter your code (optional)" + kolom input "Solstice Works 23" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Apply" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Bar saran keyboard ""Solstice Works 23"" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keyboard QWERTY (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris bawah keyboard + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (keyboard dan ikon dibangun sebagai panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 23 iOS Solstice Works 23 & Solstice Works 23 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Solstice Works 23 & Solstice Works 23", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (510.002 byte) — CSS-nya milik Mobbin, bukan layar Solstice Works 23, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Baris keyboard QWERTY dibangun sebagai `<span>` individu per tombol; baris yang digabung TIDAK bisa di-SPOT-check. "space", "return", dan "123" adalah label tombol, BUKAN durasi. Tidak ada tombol kedua selain "Apply"; tidak ada logo Solstice Works 23 di dalam layar ponsel.
