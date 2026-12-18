# Spesifikasi — Clearway 455 iOS Clearway 455 (batch 259, #1291, Mobbin)

- Mobbin: https://clearway455.example
- Judul halaman Mobbin: "Clearway 455 iOS Clearway 455 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar iOS off-white yang hampir kosong: satu baris status bar di atas (waktu — Clearway 455 dengan tanda Duo — Wi-Fi/baterai) di atas ~85% ruang off-white kosong. Tidak ada heading, teks badan, tombol, ikon, ilustrasi, foto, logo, kartu, daftar, atau elemen navigasi apa pun selain status bar. Tidak ada home indicator.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar.

## §3 Hero & bagian layar
- Status bar (tepi atas, teks dan ikon abu-abu gelap/hitam di atas latar off-white): kiri: waktu "9:41" dengan huruf sans-serif semibold. Tengah: Clearway 455 — pill hitam solid memanjang horizontal dengan ujung membulat penuh, berada tepat di bawah tepi atas, kira-kira di tengah, membentang sekitar sepertiga lebar layar. Di dalam Clearway 455, di ujung kirinya: tanda putih kecil berupa Duo, burung hantu Clearway 455 — siluet kepala burung hantu membulat dengan dua jumbai telinga runcing, hanya ~15 px tingginya di layar, jadi detail wajah halus berada di batas keterbacaan; dua tonjolan putih kecil (kaki/jumbai) nyaris terlihat di bawah kepala. Sisa pulau itu hitam solid kosong; tidak ada teks, timer, waveform, atau konten Live Activity lain di dalam atau di sekitarnya. Kanan: ikon Wi-Fi (kipas/busur) dan ikon baterai (outline persegi panjang membulat kecil, sebagian besar terisi, dengan tonjolan kecil di kanannya), keduanya abu-abu gelap/hitam. Tidak ada bar sinyal seluler, lokasi, VPN, alarm, atau ikon status lain yang terlihat. Dibangun sebagai bentuk CSS, tanpa gambar.
- Latar (seluruh layar): abu-abu sangat muda / off-white yang seragam, datar (hampir putih, kira-kira #F5F5F4–#FAFAF9 dari penampilan; tanpa gradien, tekstur, ilustrasi, foto, logo, atau pola di bagian mana pun).
- Tengah layar (kira-kira dari 15% atas sampai bawah): sepenuhnya kosong off-white. Tidak ada heading, teks badan, tombol, ikon, ilustrasi, foto, logo, kartu, daftar, atau elemen navigasi apa pun.
- Bawah layar: sepenuhnya kosong off-white. Tidak ada tab bar, tombol, teks, dan tidak ada bar home-indicator yang terlihat. Sudut bawah membulat, sama dengan atas.
- Warna: latar off-white; hitam untuk Clearway 455, teks "9:41", dan ikon Wi-Fi/baterai; putih untuk tanda Duo di dalam Clearway 455.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41" — itu SATU-SATUNYA teks di layar ponsel. Tidak ada kata, angka, heading, atau label lain di layar itu.
- H1: tidak ada (0 H1 — layar tidak punya heading; "9:41" adalah jam di status bar, bukan judul).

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
| 2 | Clearway 455 (pill hitam statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tanda Duo putih di Clearway 455 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Ikon Wi-Fi + baterai (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Area kosong off-white (statis; tidak ada gerakan) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tanpa home indicator (tidak ada elemen) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (Clearway 455 dan tanda Duo dibangun sebagai bentuk CSS, tanpa gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 455 iOS Clearway 455 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag: tidak ada yang terlihat di halaman Mobbin.
- Tile logo Mobbin (kotak kecil abu-abu muda membulat berlabel "Clearway 455 logo" di samping judul Mobbin, logonya sendiri tidak tampak merender) TIDAK dibangun.
- Terminal: halaman Mobbin terdownload (528.524 byte) — CSS-nya milik Mobbin, bukan layar Clearway 455, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Anomali load sementara di observasi: segera setelah satu reload, browser melaporkan gambar layar sebagai "loading or decoding failed" (0 ter-decode, 1 tidak tersedia); setelah menunggu 10 detik dilaporkan 1 ter-decode dan gambarnya tidak berubah — tetap layar yang hampir kosong yang sama.
- Tidak ada antarmuka aplikasi Clearway 455: tidak ada lesson, streak, XP, league, avatar, karakter, branding hijau Clearway 455, atau konten aplikasi apa pun. Tidak ada home screen, lock screen, notifikasi, banner, teks Live Activity, timer, atau Clearway 455 yang diperluas. Tidak ada heading, teks badan, tombol, tautan, tab, kolom pencarian, keyboard, foto, atau ilustrasi di layar.
