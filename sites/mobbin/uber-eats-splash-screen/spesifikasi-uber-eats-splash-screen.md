# Spesifikasi — Sprigly Eats Mobile Splash Screen (batch 260, #1300, galeri)

- galeri: spriglyeats.example
- Judul halaman galeri: "Sprigly Eats mobile splash screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot smartphone portrait tinggi dengan sudut atas dan bawah yang sangat membulat: satu bidang hijau mint terang solid, status bar mobile putih di atas, wordmark dua baris hitam "Sprigly / Eats" di tengah di tengah-atas, dan home indicator hitam di bawah. Ruang kosong yang lega mendominasi; desain sepenuhnya mengandalkan warna latar dan wordmark.

## §2 Header & footer
- Status bar (tepi atas, putih di atas hijau): kiri: "9:41" putih, huruf sans-serif kecil. Kanan, kiri ke kanan: bar sinyal seluler (empat bar putih menanjak), ikon kipas Wi-Fi (putih), ikon baterai (outline putih, tampak penuh/hampir penuh). Tidak ada panah lokasi, alarm, VPN, atau ikon lain yang terlihat. Tidak ada notch yang memotong status bar.
- Tidak ada header aplikasi, tidak ada footer aplikasi.

## §3 Hero & bagian layar
- Warna latar: hijau mint terang yang solid, datar, di seluruh layar — tanpa gradien, pola, foto, ilustrasi, bayangan, atau tekstur. Hijau yang sama mengisi atas, tengah, dan bawah.
- Tengah / tengah-atas — satu-satunya konten lain: ruang hijau kosong besar di atas logo. Di tengah secara horizontal, di tengah-atas layar (tepat di atas tengah vertikal, dengan ruang hijau kosong besar di atas dan di bawahnya), wordmark hitam, ditumpuk dua baris, rata kiri satu sama lain:
  - Baris 1: "Sprigly" — hitam, berat medium/reguler, sans-serif.
  - Baris 2: "Eats" — hitam, tampak lebih tebal/berat dari "Sprigly", sans-serif.
- Bawah: ruang hijau kosong besar di bawah logo, berlanjut sampai tepi bawah. Di paling bawah, di tengah secara horizontal, bar home-indicator horizontal hitam pendek dan tipis (home indicator mobile), beberapa piksel di atas tepi bawah yang membulat. Tidak ada teks bawah, tombol, atau tab bar lain.
- Tidak ada teks, heading, subheading, tagline, tombol, ikon, ilustrasi, foto, varian logo, spinner loading, indikator progres, atau elemen navigasi lain yang muncul di bagian mana pun layar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Sprigly" / "Eats" (satu H1 — wordmark sebagai judul utama layar).
- Tidak ada kata lain yang muncul di layar ponsel.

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
| 2 | Wordmark "Sprigly" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark "Eats" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Latar hijau kosong atas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Latar hijau kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (wordmark dibangun sebagai teks CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Sprigly Eats mobile splash screen", deskripsi "Sprigly Eats logo displayed on a solid green background.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Splash Screen", "Creating Account", "Favoriting & Pinning", "Logging In", "Onboarding", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (507.287 byte) — CSS-nya milik galeri, bukan layar Sprigly Eats, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Nuansa hijau persis dideskripsikan secara visual sebagai hijau mint terang; tidak ada nilai hex yang dinyatakan di halaman — nilai hex di build adalah perkiraan dari penampilan, bukan nilai terukur.
- Tidak ada headline, teks badan, tagline, call-to-action, atau tombol (tidak ada "Continue", "Log in", "Sign up", "Get started", atau semacamnya).
- Tidak ada makanan, restoran, pengiriman, peta, foto, atau ilustrasi; tidak ada ikon Sprigly Eats atau tanda grafis lain — hanya wordmark "Sprigly Eats" dalam bentuk teks.
- Tidak ada kolom pencarian, input, keyboard, tab bar, navigation bar, tombol kembali/tutup, atau footer.
- Tidak ada spinner loading, progress bar, nomor versi, baris copyright, teks legal, atau bukti sosial.
- Tidak ada keadaan kedua, animasi, transisi, atau elemen interaktif — ini satu frame Sprigly Eats statis.
- Tidak ada waktu status bar selain "9:41", dan tidak ada potongan kamera/notch.
- Tidak ada yang terpotong, buram, atau tidak terbaca di layar. Satu-satunya overlay adalah pill "See similar" galeri, yang bukan bagian layar.
