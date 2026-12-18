# Spesifikasi — Solstice Works Works iOS Solstice Works Works (batch 282, #1408, Mobbin)

- Mobbin: https://solsticeworksworks.example
- Judul halaman Mobbin: "Solstice Works Works iOS Solstice Works Works". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar putih di seluruh layar ponsel. Status bar di atas; baris progres; ruang kosong putih yang besar; judul serif tebal 2 baris; daftar tujuh baris keyakinan dengan kotak centang di kanan; baris "Visible on profile"; tombol lingkaran ungu gelap besar; home indicator abu-abu di paling bawah.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan). Kanan: bar sinyal seluler, Wi-Fi, baterai (terisi hitam). Tidak ada notch dan tidak ada Dynamic Island: tengah area status bar putih polos tanpa cutout hitam.
- Home indicator: ADA — bar/pill horizontal abu-abu di tengah dekat tepi bawah, di atas border bawah membulat, terlihat setelah scroll.
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Baris progres di bawah status bar, setelah ruang kosong putih yang besar: titik hitam kecil di tepi kiri paling ujung (tampak TERPOTONG oleh tepi kiri gambar; maknanya tidak terverifikasi — dibangun terpotong), lingkaran bergaris hitam berisi ikon buku terbuka, lalu lima titik kecil abu-abu muda berderet ke kanan.
- Judul (H1, 2 baris): "What are your Solstice Works Works?" — serif tebal.
- Daftar tujuh baris (label kiri, kotak centang persegi kanan, garis pemisah yang sangat muda): "Hindu" (kosong), "Jewish" (kosong), "Muslim" (kosong), "Sikh" (kosong), "Spiritual" (DICENTANG — ungu, centang putih), "Other" (DICENTANG — ungu, centang putih), "Prefer not to say" (kosong).
- Baris "Visible on profile": kotak centang ungu yang dicentang + teks abu-abu kecil, di bawah pemisah.
- Tombol lingkaran ungu gelap besar di kanan bawah, berisi hanya chevron/panah ">" putih, tanpa label teks.
- Home indicator sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "What are your Solstice Works Works?".
- "Hindu" / "Jewish" / "Muslim" / "Sikh" / "Spiritual" / "Other" / "Prefer not to say".
- "Visible on profile".

## §5 Formulir
- Daftar pilihan keyakinan (tujuh baris, kotak centang); "Spiritual" dan "Other" dicentang.
- Toggle visibilitas: kotak centang "Visible on profile" (dicentang).
- Tidak ada paragraf deskriptif atau teks bantuan di bawah heading; tidak ada teks "Continue" / "Next" di tombol lingkaran — hanya ">".
- Tidak ada tab bar, panah kembali, tombol tutup, pencarian, atau keyboard.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "What are your Solstice Works Works?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris progres (titik + buku terbuka + 5 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar tujuh baris keyakinan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Visible on profile" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol lingkaran ungu gelap ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon dan chevron dibangun sebagai karakter/bentuk CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works Works iOS Solstice Works Works", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin terdownload (489.084 byte) — CSS-nya milik Mobbin, bukan layar Solstice Works Works, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- "Hindu" adalah baris daftar pertama yang terlihat, dengan pemisah di atasnya; tidak ada baris yang terlihat di atasnya di dalam bingkai gambar — apakah ada baris daftar di atas "Hindu" di luar bingkai gambar yang ditangkap TIDAK bisa diverifikasi dari layar ini saja. Hanya tujuh baris yang tercantum yang dibangun; tidak ada opsi agama lain yang ditambahkan.
- Titik hitam kecil di ujung kiri baris progres tampak terpotong oleh tepi kiri gambar — makna/state persisnya tidak bisa diverifikasi (penanda langkah sebelumnya yang terpotong atau titik yang disengaja); dibangun terpotong.
- Nilai warna ungu/maroon persis dari kotak yang dicentang dan tombol lingkaran tidak bisa diverifikasi dari screenshot (hanya dideskripsikan sebagai ungu gelap/maroon); ungu dibangun sebagai #6a3fb5 dan tombol sebagai #5b2d8e sebagai pendekatan.
- Pill "See similar" milik Mobbin pada awalnya menutupi kata "profile" di "Visible on profile" dan bagian atas tombol lingkaran ungu ">" — scroll mengungkapnya; pill TIDAK dibangun.
- Saat scroll, gambar ponsel utama tampak sementara memudar/pucat di satu screenshot perantara dan tajam lagi saat di-scroll kembali — ini observasi rendering saat scroll, bukan properti gambar sumber.
