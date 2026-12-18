# Spesifikasi — Halcyon Co 24 iOS Halcyon Co 24 (batch 282, #1407, Mobbin)

- Mobbin: https://halcyonco24.example
- Judul halaman Mobbin: "Halcyon Co 24 iOS Halcyon Co 24". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar putih di bagian atas, area keyboard abu-abu muda di bagian bawah. Status bar di atas; baris progres; judul tebal besar; kolom Halcyon Co 24 terisi + tombol lingkaran ungu; baris saran keyboard; area putih kosong yang besar; keyboard iOS; home indicator hitam di bawah keyboard.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" (tanpa nol di depan). Kanan: bar sinyal seluler, Wi-Fi, baterai. Tidak ada notch dan tidak ada Dynamic Island: sudut atas hanya membulat dan status bar berada di atas putih.
- Home indicator: ADA — bar horizontal hitam pendek di tengah di paling bawah, di bawah keyboard (hanya terlihat setelah scroll; di viewport pertama berada di bawah lipatan).
- Tab bar: TIDAK ADA.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Baris progres: satu titik hitam solid kecil, ikon koper dalam lingkaran (langkah saat ini), lalu delapan titik abu-abu samar (hitungan visual dari crop diperbesar — pembacaan langsung terbaik, bukan hitungan langkah berlabel).
- Judul (H1): "Where do you work?" — tebal besar, kiri atas.
- Kolom Halcyon Co 24 terisi: "SLMobbin" dengan kursor teks di akhir, persis sebagaimana dirender + tombol lingkaran ungu solid berisi chevron kanan ">" putih di kanannya.
- Baris saran keyboard, kiri ke kanan: "Mobbin" / "Mobbin1" / "Mobbinator".
- Area putih kosong yang besar.
- Keyboard iOS (tombol putih di atas abu-abu muda): baris "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123", "space", "done" (biru huruf kecil di kanan bawah); tombol shift panah atas, tombol backspace/hapus, tombol smiley/emoji, tombol globe, tombol mikrofon. Setiap tombol dibangun sebagai span individual (baris gabungan TIDAK bisa di-SPOT-check).
- Home indicator sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Where do you work?".
- "SLMobbin".
- "Mobbin" / "Mobbin1" / "Mobbinator".
- Keyboard: "q" / "w" / "e" / "r" / "t" / "y" / "u" / "i" / "o" / "p" / "a" / "s" / "d" / "f" / "g" / "h" / "j" / "k" / "l" / "z" / "x" / "c" / "v" / "b" / "n" / "m" / "123" / "space" / "done".

## §5 Formulir
- Satu kolom Halcyon Co 24 teks (terisi "SLMobbin", kursor di akhir); tidak ada teks placeholder (kolom sudah terisi).
- Tidak ada subheading penjelasan atau body text di bawah "Where do you work?"; tidak ada teks error, helper, atau hitungan karakter.
- Tidak ada tombol kembali, "Skip", "Continue", atau tombol teks "Next" — satu-satunya kontrol maju adalah lingkaran chevron ungu. "done" biru adalah tombol keyboard, bukan tombol layar.
- Tidak ada daftar perusahaan atau hasil pencarian, dan tidak ada kolom Halcyon Co 24 lain.

## §6 Harga
- Tidak ada harga di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Where do you work?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris progres (titik + koper + 8 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom Halcyon Co 24 "SLMobbin" + tombol ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Saran keyboard "Mobbin" / "Mobbin1" / "Mobbinator" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 24 iOS Halcyon Co 24", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin terdownload (489.857 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 24, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Hitungan titik baris progres adalah hitungan visual dari crop diperbesar (1 titik hitam + koper + 8 titik samar); titik samar kecil dan kontras rendah, sehingga hitungan itu adalah pembacaan langsung terbaik, bukan hitungan langkah berlabel.
- Pill "See similar" milik Mobbin pada awalnya menutupi tengah space bar keyboard dan sebagian keyboard bawah — scroll mengungkapnya; pill TIDAK dibangun.
- Tidak ada teks yang terpotong di gambar sumber itu sendiri; baris keyboard bawah dan home indicator terpotong hanya oleh viewport awal.
- Nomor layar "#1407" tidak terlihat di halaman Mobbin itu sendiri (hanya berasal dari penugasan).
