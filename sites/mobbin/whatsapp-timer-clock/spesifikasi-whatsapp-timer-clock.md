# Spesifikasi — GridRunner Two Mobile Timer & Clock (batch 266, #1328, ScreenShelf)

- ScreenShelf: https://gridrunnertwo.example
- Judul tab browser: "GridRunner Two Mobile Screen | ScreenShelf". H1 ScreenShelf: "GridRunner Two Mobile Timer & Clock Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "ScreenShelf cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel portrait tinggi: status bar abu-abu/putih sangat pucat; header abu-abu muda pucat dengan chevron biru, "Edit number" biru, dan nomor telepon hitam tebal; badan putih dengan dua paragraf di tengah, kolom entri kode berupa enam garis, dan dua baris timer abu-abu pucat; ~55–60% bawah putih kosong; home indicator abu-abu sedang di dekat bawah.

## §2 Header & footer
- Status bar (paling atas, hitam di atas abu-abu/putih sangat pucat): waktu "9:41" hitam tebal kecil di kiri atas; di kanan atas, tiga ikon hitam berjajar — sinyal seluler (empat bar naik), Wi-Fi (ikon kipas), dan ikon baterai (outline hitam, hampir penuh). Tidak ada notch dan tidak ada pulau kamera yang terlihat — tepi atas adalah sudut membulat polos tanpa potongan kamera di gambar.
- Header / navigation bar: latar abu-abu muda pucat, sedikit lebih gelap dari badan di bawah, dengan garis pembagi abu-abu muda tipis di bawahnya. Rata kiri: chevron "<" biru yang mengarah ke kiri diikuti teks tautan biru "Edit number". Tepat di kanannya, hitam tebal, nomor telepon "+65 5550 1940". Nomor rata kiri setelah "Edit number", bukan di tengah. Tidak ada judul, tidak ada ikon header lain.
- Tidak ada footer aplikasi; home indicator abu-abu sedang — pill/bar horizontal pendek dan tebal yang di tengah di paling bawah layar, tepat di atas tepi bawah yang membulat.

## §3 Hero & bagian layar
- Badan: latar putih polos. Semua teks badan di tengah, dengan huruf sans-serif hitam kecil, dalam dua paragraf pendek dengan celah kosong di antaranya:
  1. "We have sent you an SMS with a code to the number above."
  2. "To complete your phone number verification, please enter the 6-digit activation code."
- Kolom entri kode: di tengah di bawah paragraf kedua, dengan celah jelas di atasnya. Enam garis horizontal hitam pendek dan tebal (placeholder seperti underscore untuk slot digit kosong), dalam dua grup tiga — "_ _ _" lalu celah lebih lebar, lalu "_ _ _". Tidak ada digit yang dimasukkan; tidak ada kotak, tidak ada kursor, dan tidak ada keyboard numerik yang ditampilkan.
- Baris timer: di tengah di bawah garis-garis, dengan warna abu-abu muda pucat (jauh lebih samar dari teks badan hitam, tampak dinonaktifkan/abu-abu), dengan huruf lebih kecil, dengan celah di antaranya:
  3. "Resend Code in 1:59"
  4. "Call Me in 0:59"
  Perhatikan kapitalisasi persis sebagaimana ditampilkan: "Resend Code" dan "Call Me".
- Bagian bawah: sisa kira-kira 55–60% layar sepenuhnya putih kosong — tidak ada teks, tidak ada ilustrasi, tidak ada gambar, tidak ada tombol, tidak ada keyboard, tidak ada logo, dan tidak ada branding GridRunner Two di dalam layar.
- Warna: status-bar/header putih abu-abu pucat; badan putih; teks utama hitam; "Edit number" dan chevron biru sistem; baris timer abu-abu pucat; garis-garis hitam; home indicator abu-abu sedang. Tidak ada warna hijau merek, tidak ada ilustrasi, dan tidak ada foto di mana pun di dalam layar ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: tidak ada (nomor telepon dan paragraf adalah teks badan, bukan heading).
- "Edit number", "+65 5550 1940", "We have sent you an SMS with a code to the number above.", "To complete your phone number verification, please enter the 6-digit activation code.", "Resend Code in 1:59", "Call Me in 0:59".

## §5 Formulir
- Kolom entri kode 6 digit kosong (enam garis placeholder, tanpa digit, tanpa kotak, tanpa kursor, tanpa keyboard numerik). Tidak ada tombol kirim.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Edit number" + "+65 5550 1940" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Paragraf verifikasi SMS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom entri kode 6 digit (garis-garis statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris timer "Resend Code in 1:59" / "Call Me in 0:59" (nilai beku di gambar statis; tidak menghitung mundur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang putih kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label ScreenShelf sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "GridRunner Two Mobile Timer & Clock Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Timer & Clock", "Verification", "Text Field", "Creating Account", "Onboarding", pill "See similar" (UI ScreenShelf), bagian "Explore similar screens".
- Terminal: halaman ScreenShelf terdownload (526.280 byte) — CSS-nya milik ScreenShelf, bukan layar GridRunner Two, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Timer "1:59" dan "0:59" adalah nilai beku di gambar statis (tidak menghitung mundur); perilaku layar saat digit diketik tidak bisa diamati dari satu frame statis ini.
- Meskipun label ScreenShelf "Timer & Clock", layar itu sendiri tidak berisi jam, kalender, atau kontrol date-picker — hanya tanggal/waktu sebagai teks.
- Tidak ada tombol "Verify", "Next", "Submit", atau "Continue", tidak ada heading seperti "Enter verification code", dan tidak ada logo atau nama GridRunner Two di dalam bingkai ponsel.
