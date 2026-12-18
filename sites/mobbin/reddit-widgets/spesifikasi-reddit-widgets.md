# Spesifikasi — Kestrel Works 53 iOS Widgets (batch 270, #1347, Mobbin)

- Mobbin: https://kestrelworks53.example
- Judul halaman Mobbin: "Kestrel Works 53 iOS Widgets Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar abu-abu muda datar polos (kira-kira #D3D3D3) di seluruh layar, tanpa pola wallpaper, gradien, atau tekstur. Dua widget foto di bawah status bar; sisa layar abu-abu kosong.

## §2 Header & footer
- Status bar (paling atas): teks dan ikon abu-abu gelap/hitam di atas latar abu-abu muda. Kiri: "9:41". Kanan, berurutan: bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai berbentuk pill horizontal (tampak hampir penuh). TIDAK ADA notch yang terlihat dan TIDAK ADA Dynamic Island — tidak ada potongan yang mengganggu tepi atas.
- Tidak ada header aplikasi, tidak ada footer aplikasi, tidak ada navigation bawah, tidak ada dock, tidak ada bar home indicator.

## §3 Hero & bagian layar
- Baris widget (tepat di bawah status bar): dua widget berdampingan, persegi, dengan sudut membulat besar dan celah kecil di antaranya, menempati kira-kira seperempat atas layar.
  - Widget kiri: foto berwarna yang mengisi seluruh widget. Seekor kucing hitam terlihat dari atas/belakang, berbaring/duduk di tengah di atas kain dengan garis-garis berombak konsentris hitam, putih, dan abu-abu yang tebal (dibangun sebagai panel warna CSS). Teks sans-serif putih di sudut kiri bawah, dua baris: "ITAP of cat while tr..." / "k/itookapicture". Baris pertama terpotong dengan ellipsis di gambar sumber sendiri.
  - Widget kanan: foto berwarna yang mengisi seluruh widget. Seekor kucing hitam-putih duduk di atas meja kamar mandi krem/beige muda, dalam profil menghadap ke kiri menuju cermin bundar; wajah/refleksi kucing terlihat di cermin di kiri atas, dan latar dinding/ubin pucat ada di belakangnya (dibangun sebagai panel warna CSS). Teks sans-serif putih tebal di sisi kiri, tengah-bawah foto: "Sep" (kecil) di atas "8" (jauh lebih besar).
- Sisa layar: abu-abu muda polos yang sepenuhnya kosong, dari bawah kedua widget sampai ke sudut bawah membulat. Tidak ada ikon aplikasi, tidak ada dock, tidak ada teks, tidak ada ilustrasi, tidak ada navigasi, dan tidak ada widget lain.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Widget kiri: "ITAP of cat while tr..." / "k/itookapicture".
- Widget kanan: "Sep" / "8".
- H1: TIDAK ADA (0 — tidak ada heading di layar).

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
| 2 | Widget kiri — foto kucing hitam + caption "ITAP of cat while tr..." (statis; terpotong di sumber) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Widget kanan — foto kucing hitam-putih + "Sep / 8" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Latar abu-abu kosong bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Sudut membulat / bingkai ponsel (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Foto widget (statis, panel warna CSS) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto widget dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Kestrel Works 53 iOS Widgets Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tidak ada tag yang ditampilkan di bawah H1 Mobbin pada halaman ini.
- Terminal: halaman Mobbin terdownload (525.994 byte) — CSS-nya milik Mobbin, bukan layar Kestrel Works 53, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Foto kedua widget dibangun sebagai panel warna CSS (bentuk/garis konsentris + siluet kucing) — foto asli tidak bisa direproduksi tanpa `<img>`.
- Satu-satunya teks yang terpotong adalah baris pertama widget kiri, "ITAP of cat while tr..." — ellipsis dan potongannya ada di gambar sumber Mobbin itu sendiri; judul post lengkap tidak bisa dipulihkan.
- Di viewport awal, bagian bawah ponsel berada di bawah lipatan dan pill "See similar" tumpang tindih dengan tengah bawah ponsel; keduanya bukan bagian gambar layar. Saat halaman di-scroll, gambar diredupkan oleh overlay abu-abu halaman Mobbin — efek halaman, bukan bagian layar.
- Tidak ada logo Kestrel Works 53, ikon aplikasi Kestrel Works 53, navigasi Kestrel Works 53, feed, daftar post, search bar, atau tombol apa pun di dalam layar. Tidak ada grid home-screen aplikasi, dock, home indicator, atau navigation bawah. Tidak ada waktu/tanggal selain "9:41" dan "Sep 8".
