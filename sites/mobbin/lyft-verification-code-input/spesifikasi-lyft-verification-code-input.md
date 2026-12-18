# Spesifikasi — Meridian Studio 77 iOS Meridian Studio 77 Code Meridian Studio 77 (batch 271, #1353, Mobbin)

- Mobbin: https://meridianstudio77.example
- Judul halaman Mobbin: "Meridian Studio 77 iOS Meridian Studio 77 code Meridian Studio 77". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar putih di ~dua pertiga atas, abu-abu muda (gaya #E5E5EA) di area keypad di bawah. Chevron kembali di kiri atas; heading "What's the code?"; subteks dengan nomor telepon; enam underscore kosong; area putih kosong besar di tengah; tombol panah lingkaran ungu di sisi kanan di atas keypad; keypad numerik iOS standar; home indicator hitam di dekat bawah.

## §2 Header & footer
- Status bar (tepi atas): kiri "9:41" hitam, diikuti tepat di kanannya oleh panah layanan lokasi hitam kecil; kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai penuh, semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat — status bar berada tepat di tepi atas membulat, dengan waktu di kiri dan ikon di kanan dan celah putih polos di tengah.
- Navigasi (di bawah status bar, kiri atas): satu chevron hitam kecil "<" (panah kembali), rata kiri, tanpa label, judul, atau ikon lain di sampingnya. Tidak ada bar atas lain, logo, atau tombol tutup.
- Home indicator (paling bawah): bar horizontal hitam pendek dan tebal di tengah di tepi bawah, di atas latar keypad abu-abu, tepat di atas sudut bawah membulat.

## §3 Hero & bagian layar
- Heading (besar, tebal, hitam, rata kiri, di bawah chevron kembali): "What's the code?".
- Subteks (lebih kecil, berat biasa, abu-abu gelap/hitam, rata kiri, tepat di bawah heading): "Enter the code sent to +65 8379 4988". Nomor telepon "+65 8379 4988" berada di baris yang sama dan tampak dalam berat yang sedikit lebih tebal daripada sisa kalimat.
- Kolom entri kode (di bawah subteks): enam underscore horizontal abu-abu pendek dan tipis dalam satu baris, berjarak merata, semuanya kosong. Tidak ada digit, tidak ada kursor, tidak ada kotak terisi, dan tidak ada outline kotak — hanya enam underscore. Underscore menempati kira-kira lebar area konten.
- Tengah layar: area putih polos kosong yang sangat besar — kira-kira setengah tinggi layar — tanpa teks, ilustrasi, gambar, ikon, tautan, timer, atau tombol di dalamnya.
- Tombol Continue/submit: satu tombol lingkaran ungu/indigo vivid solid, diposisikan di sisi kanan area putih, tepat di atas keypad. Di dalamnya ada panah putih menunjuk ke kanan "→". Tidak ada label teks di atau di samping tombol. Tombol ini adalah satu-satunya elemen berwarna di layar.
- Keypad numerik (bawah, di atas latar abu-abu muda): keypad telepon iOS standar, 3 kolom × 4 baris, dengan tombol persegi panjang membulat putih dengan angka gelap dan huruf abu-abu lebih kecil di bawahnya: baris 1 "1" (tanpa huruf), "2 ABC", "3 DEF"; baris 2 "4 GHI", "5 JKL", "6 MNO"; baris 3 "7 PQRS", "8 TUV", "9 WXYZ"; baris 4 (sel kiri ruang abu-abu kosong — tidak ada tombol), "0" (tanpa huruf), dan tombol hapus di kanan yang hanya menunjukkan glyph backspace/hapus outline kecil "⌫" ("x" di dalam outline menunjuk ke kiri) di atas latar abu-abu, tanpa teks. Tombol "1" dan "0" hanya punya digit; semua tombol digit lain punya hurufnya dalam kapital kecil di bawah digit.
- Warna: latar putih atas dan abu-abu muda (#E5E5EA) di area keypad; teks hitam/abu-abu gelap; tombol panah ungu/indigo vivid dengan panah putih; tombol keypad putih dengan angka gelap dan huruf abu-abu; home indicator hitam.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "What's the code?" (satu H1 — heading besar di layar).
- "Enter the code sent to +65 8379 4988", "1" / "2 ABC" / "3 DEF" / "4 GHI" / "5 JKL" / "6 MNO" / "7 PQRS" / "8 TUV" / "9 WXYZ" / "0".
- Tidak ada kata lain yang muncul di layar ponsel.

## §5 Formulir
- Kolom entri kode: enam underscore kosong (bukan kotak). Tidak ada digit yang terisi, tidak ada kursor.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Chevron kembali "<" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "What's the code?" + subteks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom entri kode enam underscore (statis, kosong) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Area putih kosong tengah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol panah lingkaran ungu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Keypad numerik + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (tombol dan ikon dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 77 iOS Meridian Studio 77 code Meridian Studio 77", subtitle "Meridian Studio 77 code Meridian Studio 77 field with number pad.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Meridian Studio 77", "Button", "Text Field", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (534.968 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 77, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada timer/countdown di layar. Screenshot statis tidak bisa menunjukkan apakah tombol panah ungu aktif/disabled, apakah underscore terisi saat digit diketik, atau apa yang terjadi setelah kode dimasukkan.
- Tidak ada notch, Dynamic Island, nama operator, atau teks status bar lain.
- Tidak ada pemotongan di file sumber itu sendiri. Di posisi scroll awal halaman, tepi bawah ponsel sebagian di bawah viewport dan sebagian tumpang tindih oleh pill "See similar" Mobbin — itu efek viewport halaman, bukan cacat di sumber.
- Tidak ada "Resend code", "Didn't get a code?", timer/countdown, teks bantuan/support, pesan error, tombol teks "Verify"/"Continue", logo atau branding Meridian Studio 77, ilustrasi atau foto, navigation/tab bar bawah, toolbar keyboard atau tombol "Done", tombol globe/emoji di keypad, atau digit kode terisi di layar.
