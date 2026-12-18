# Spesifikasi — Meridian Studio 285 Mobile Signup (batch 256, #1278, ScreenShelf)

- ScreenShelf: https://meridianstudio285.example → https://meridianstudio285.example
- Judul halaman ScreenShelf: "Meridian Studio 285 Mobile Signup Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "ScreenShelf cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Formulir signup satu kolom di atas latar putih polos. Header di atas, empat kolom berlabel bertumpuk di tengah-atas, area besar ruang putih kosong di tengah-bawah (kira-kira setengah tinggi layar), dan satu tombol lebar penuh yang dipin di dekat bawah.
- Tidak ada ilustrasi, logo, foto, atau grafik lain di layar itu sendiri; tidak ada tab bar, teks footer, dan bar home-indicator yang terlihat.

## §2 Header & footer
- Header layar: chevron kembali hitam di kiri, heading "Sign Up" tebal hitam di tengah, ikon "X" hitam di kanan.
- Tidak ada footer aplikasi.

## §3 Hero & bagian layar
- Status bar: "9:41" hitam di kiri; bar sinyal, Wi-Fi, baterai hitam di kanan (hampir penuh).
- Kolom 1 — label "Email*" (teks abu-abu, asterisk merah). Kolom persegi panjang membulat abu-abu muda pucat. Nilai abu-abu: "hello@meridianstudio285.example". Di kanan dalam kolom: ikon centang teal.
- Kolom 2 — label "Password*" (teks abu-abu, asterisk merah). Kolom putih, tampak kosong — tidak ada titik, karakter, atau placeholder yang terlihat, jadi nilai password tidak dapat dibaca. Di kanan dalam kolom: centang teal, ikon "x" dalam lingkaran abu-abu (clear), ikon mata-dicoret abu-abu. Teks bantuan teal dua baris: "8–32 characters, including letters, numbers, and special characters".
- Kolom 3 — label "Confirm Password*" (teks abu-abu, asterisk merah). Kolom putih, tampak kosong, tiga ikon yang sama. Baris konfirmasi teal: "✓ Password confirmed."
- Kolom 4 — label "Username*" (teks abu-abu, asterisk merah). Kolom putih. Nilai hitam: "alexsmith". Di kanan: centang teal + "x" abu-abu (tidak ada ikon mata). Teks bantuan abu-abu kecil tiga baris: "Choose your username. You can change it later in Account Settings. (1 - 32 characters, numbers, and special characters allowed)".
- Tombol bawah: persegi panjang membulat lebar penuh turquoise/cyan terang, label "Next" putih di tengah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai.
- H1 "Sign Up".
- "Email*", "hello@meridianstudio285.example".
- "Password*", "8–32 characters, including letters, numbers, and special characters".
- "Confirm Password*", "Password confirmed."
- "Username*", "alexsmith", "Choose your username. You can change it later in Account Settings. (1 - 32 characters, numbers, and special characters allowed)".
- "Next".

## §5 Formulir
- Email: nilai demo "hello@meridianstudio285.example" (readonly). Password: kosong, nilai tidak diisi (ter-mask/tidak terbaca). Confirm Password: kosong, nilai tidak diisi; baris "✓ Password confirmed." ditampilkan. Username: nilai demo "alexsmith" (readonly). Tombol "Next" tidak mengirim (layar statis).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kolom Email (nilai demo statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kolom Password (kosong/ter-mask; ikon statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom Confirm Password + "Password confirmed." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom Username (nilai demo statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Next" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar / header "Sign Up" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon status/centang dibangun sebagai glyph teks).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label ScreenShelf sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 285 Mobile Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Button", "Creating Account", "Onboarding", pill "See similar" (UI ScreenShelf), bagian "Explore similar screens".
- Nilai password dan confirm password TIDAK diisi — tampak kosong/ter-mask di tangkapan, tidak terbaca.
- Terminal: halaman ScreenShelf terdownload (523.583 byte) — CSS-nya milik ScreenShelf, bukan layar Meridian Studio 285, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
