# Spesifikasi — Meridian Studio 43 Run Club iOS Feedback (batch 273, #1365, Mobbin)

- Mobbin: https://meridianstudio43.example
- Judul halaman Mobbin: "Meridian Studio 43 Run Club iOS Feedback Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot smartphone portrait: pita abu-abu sedang solid membentang selebar ponsel di bagian atas, di belakang status bar dan di atas white bottom sheet; white bottom sheet besar (sudut atas membulat, kira-kira tiga perempat bawah layar) di atas pita abu-abu. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.

## §2 Header & footer
- Status bar (di atas pita abu-abu): kiri "9:41" hitam dan panah kecil layanan lokasi hitam tepat di sebelah kanannya; kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai hitam.
- Tombol tutup "X" hitam kecil di kanan atas di atas pita abu-abu, tepat di atas tepi atas sheet.
- Home indicator (paling bawah): bar horizontal hitam pendek dan tebal di tengah di tepi paling bawah ponsel.
- Tidak ada bottom navigation/tab bar, tombol kembali selain "X", kolom pencarian, kolom input teks, rating bintang, slider, indikator progres, statistik lari, peta, foto, ilustrasi pelari, logo Meridian Studio 43/nama aplikasi, harga, tanggal, nama pengguna, avatar, atau notifikasi di layar.

## §3 Bagian layar
- White bottom sheet (sudut atas membulat, kira-kira tiga perempat bawah layar): gagang drag abu-abu muda tipis pendek di tengah atas; di tengah di bawahnya header "6K Run"; garis pembagi abu-abu muda tipis selebar sheet; pertanyaan utama di bawahnya, rata kiri, hitam tebal, dua baris: "What did you think of this" / "Guided Run?"; baris rating di tengah di bawah pertanyaan: jempol ke bawah kuning 👎 di kiri (tanpa lingkaran latar) dan jempol ke atas kuning 👍 di kanan di dalam latar lingkaran kuning pucat/krem yang lebih besar (terpilih/ter-highlight); sub-heading di bawahnya, rata kiri, hitam tebal: "Tell Us More"; chip dalam tiga baris rata kiri berisi pill putih dengan outline gelap tipis: baris 1 "Good Coaching", "Would Run Again"; baris 2 "Inspiring", "Music", "Motivating"; baris 3 "Fun", "Would Recommend"; tombol utama dekat bawah, selebar sheet dalam margin, persegi panjang hitam solid membulat dengan teks putih di tengah: "Submit"; teks footer abu-abu kecil di tengah di bawah tombol: "Your feedback helps us improve our guided runs" (tanpa titik di akhir).
- Tombol "Submit" berwarna hitam di sebagian besar tampilan; satu crop yang diperbesar 2× merendernya abu-abu sedang, tetapi itu diperlakukan sebagai artefak penskalaan/rendering crop, bukan warna tombol.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "6K Run".
- H1: "What did you think of this Guided Run?" (satu H1 — pertanyaan utama).
- "Tell Us More".
- "Good Coaching" / "Would Run Again" / "Inspiring" / "Music" / "Motivating" / "Fun" / "Would Recommend".
- "Submit".
- "Your feedback helps us improve our guided runs" (tanpa titik di akhir).

## §5 Formulir
- Rating jempol (👎 / 👍), tujuh chip pilihan, tombol "Submit". Tidak ada kolom input teks.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Pita atas abu-abu + tombol "X" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Header sheet "6K Run" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Pertanyaan "What did you think of this Guided Run?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris rating jempol (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Chip "Tell Us More" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Submit" + teks footer (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>`.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 43 Run Club iOS Feedback Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Meridian Studio 43", "Bottom Sheet", "Tile", "Chip", "Giving Feedback", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (502.489 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 43 Run Club, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tombol "Submit" berwarna hitam di sebagian besar tampilan; satu crop yang diperbesar 2× merendernya abu-abu sedang, tetapi itu diperlakukan sebagai artefak penskalaan/rendering crop, bukan warna tombol.
- Tidak ada peta, foto, ilustrasi pelari, logo Meridian Studio 43/nama aplikasi, harga, tanggal, nama pengguna, avatar, atau notifikasi di layar.
