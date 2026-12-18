# Spesifikasi — Lumen Craft 37 mobile Time List (batch 261, #1302, galeri layar)

- galeri layar: lumencraft37.example
- Judul halaman galeri layar: "Lumen Craft 37 mobile Time List". Deskripsi galeri layar: "List of times for selection." Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "galeri layar cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel portrait tinggi dan sempit, bersudut membulat, di atas latar putih, dengan teks hitam di atas putih di seluruh layar, pembagi hairline abu-abu muda tipis di antara baris daftar, dan tidak ada ilustrasi atau foto di dalam layar.

## §2 Header & footer
- Status bar (atas, latar putih, teks/ikon hitam): kiri, "9:41" tebal; kanan, bar sinyal seluler (empat bar menanjak), ikon kipas Wi-Fi, dan ikon baterai (outline, hampir penuh). Tidak ada notch dan tidak ada pill pulau kamera yang terlihat — tepi atas adalah putih polos dengan sudut ponsel membulat.
- Baris header, tepat di bawah status bar: di kiri, logo bulat Lumen Craft 37 hijau diikuti wordmark "Lumen Craft 37" hijau gelap/hitam; di kanannya, kolom pencarian membulat abu-abu muda dengan ikon kaca pembesar di kiri, teks placeholder "Search", dan ikon mikrofon di kanan.
- Baris berikutnya: chevron/panah kembali yang menunjuk ke kiri di kiri, diikuti label tebal "Filters" (dengan glyph filter/corong kecil di ujung kanan baris).
- Bawah layar yang ditangkap — toolbar browser mobile, bagian dari screenshot sumber itu sendiri, di atas bar abu-abu sangat pucat/putih: dari kiri ke kanan, chevron kiri abu-abu muda "<" (kembali), chevron kanan abu-abu muda ">" (maju), ikon share (persegi dengan panah ke atas), dan ikon panah reload/refresh melingkar. Keempat ikon kecil, abu-abu, dan berjarak merata.
- Tepi paling bawah: strip putih berisi pill home-indicator horizontal tebal abu-abu gelap/hitam di tengah.

## §3 Hero & bagian layar
- Heading besar tebal, rata kiri: "Time".
- Baris ringkasan di bawah heading, kiri ke kanan: "1:00 PM" tebal, teks hijau kecil "1 of 1 available" di bawah/di sampingnya, dan di kanan tautan hijau teal "See more".
- Daftar vertikal satu kolom baris waktu, setiap baris rata kiri, dipisahkan pembagi hairline, dalam urutan persis ini: "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:15 PM", "5:30 PM", "5:45 PM", "6:00 PM", "6:15 PM", "6:30 PM", "6:45 PM", "7:00 PM", "7:15 PM", "7:30 PM", "7:45 PM", "8:00 PM" (25 baris; langkah 30 menit, lalu 15 menit mulai 5:00 PM).
- Catatan: "1:00 PM" muncul dua kali — sekali di baris ringkasan dan sekali sebagai baris di daftar. Semua waktu ditulis dengan sans-serif berat reguler abu-abu gelap/hitam; daftar berjarak merata, mengisi sebagian besar tinggi layar.
- Warna: latar putih; teks hitam/abu-abu gelap; logo bulat dan teks "1 of 1 available" hijau; tautan "See more" hijau teal; pembagi hairline abu-abu muda; toolbar browser abu-abu sangat pucat/putih dengan ikon abu-abu.
- Tidak ada navigation/tab bar bawah aplikasi Lumen Craft 37, tidak ada tombol call-to-action "Book", "Reserve", "Done", "Confirm", "Select", atau lainnya, tidak ada date picker/kalender, nama restoran/atraksi, harga, rating, peta, foto, atau ilustrasi, dan tidak ada indikator scroll di dalam layar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Lumen Craft 37", placeholder "Search".
- Baris filter: "Filters".
- H1: "Time" (satu H1 — heading besar tebal rata kiri).
- Baris ringkasan: "1:00 PM", "1 of 1 available", "See more".
- Daftar waktu (25 baris): "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:15 PM", "5:30 PM", "5:45 PM", "6:00 PM", "6:15 PM", "6:30 PM", "6:45 PM", "7:00 PM", "7:15 PM", "7:30 PM", "7:45 PM", "8:00 PM".
- Tidak ada teks lain di dalam layar ponsel.

## §5 Formulir
- Kolom pencarian dengan placeholder "Search" (bukan formulir yang bisa diisi — layar statis). Tidak ada tombol submit.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header (logo + kolom pencarian, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris "Filters" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Time" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Daftar waktu 11:30 AM–8:00 PM (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Toolbar browser (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (logo bulat dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri layar sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Lumen Craft 37 mobile Time List", deskripsi "List of times for selection.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Listing", "Searching & Finding", "Selecting & Choosing", pill "See similar" (UI galeri layar), bagian "Explore similar screens".
- Terminal: halaman galeri layar terdownload (501.218 byte) — CSS-nya milik galeri layar, bukan layar Lumen Craft 37, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Daftar berakhir terlihat di "8:00 PM" diikuti toolbar browser; apakah ada waktu lebih lanjut di bawah 8:00 PM tidak bisa dilihat — screenshot itu sendiri berakhir di sana.
- Tepi kiri header sangat dekat dengan bingkai ponsel (logo bulat berada di tepi paling kiri) tetapi "Lumen Craft 37" tetap terbaca; sudut membulat ponsel sedikit memotong sudut-sudut ekstrem.
- Pill "See similar" galeri layar menutupi bagian tengah bawah gambar ponsel pada posisi scroll awal (overlay halaman, bukan konten sumber); scroll halaman ke bawah memindahkannya dan memperlihatkan baris 6:15 PM–8:00 PM dan toolbar di bawahnya.
