# Laporan Beda — Index Weekly East (indexweeklyeast.example)

Perbandingan replika (`index.html`) terhadap spesifikasi observasi. Nomor gabungan 329, DPS batch 26.

## Yang sama dengan situs asli

- Homepage satu viewport latar putih, tidak bisa di-scroll.
- Huruf "Index Weekly East" raksasa biru-abu pucat terpotong di tepi atas.
- Artwork tengah besar yang bisa diklik dan berganti (4 artwork).
- Teks sudut verbatim: "DESIGN STUDIO FOR ADVANCED VISUAL TECHNOLOGY" (kiri bawah), "PROJECTS" (kanan bawah, dengan ikon folder), "INFORMATION" (kanan bawah, dengan ikon "i" dalam lingkaran).
- Halaman Projects sebagai tampilan kedua: logo "Index Weekly East" hitam di tengah atas, satu baris tengah tujuh ikon folder berwarna (OPENAI biru terang, PARTYDAO hitam/abu-abu, UNISWAP pink magenta, SKY abu-biru pucat, XVG merah, SHIELDS oranye, TBPN hijau gelap), "©2025 Index Weekly East" di tengah bawah.

## Yang berbeda / disederhanakan

| No. | Perbedaan | Alasan |
|---|---|---|
| 1 | Keempat artwork adalah placeholder netral (bentuk geometris + label), bukan gambar proyek asli | Tidak ada aset gambar asli; build tidak memakai aset eksternal |
| 2 | Hanya "Parabolic Sweep" dan "Kazoo Surf" yang merupakan label situs yang tercatat; dua artwork tengah diberi label deskriptif netral ("Star / flower shape", "Metallic circle with globe") | Label situs untuk artwork kedua dan ketiga tidak terekam saat observasi (§12); label deskriptif menggambarkan bentuk yang terlihat, bukan label situs |
| 3 | Rotasi artwork memakai interval placeholder 6 detik (dan bisa dimajukan dengan klik) | Interval rotasi asli tidak tercatat (rotasi via JS React, tidak ada nilai di CSS); 6 detik adalah nilai implementasi netral, bukan nilai terukur |
| 4 | Logo "Index Weekly East" di halaman Projects bisa diklik untuk kembali ke homepage | Situs asli tidak mencatat tombol kembali; logo sebagai tautan home adalah navigasi build agar tampilan kedua bisa ditutup |
| 5 | "INFORMATION" bersifat data-dead (klik tidak menghasilkan apa-apa) | Kontrol ini tidak dibuka saat observasi sehingga isinya tidak terverifikasi dan tidak dikarang (§12) |

## Yang sengaja tidak di-build

- Isi "INFORMATION" (tidak terverifikasi).
- Tidak ada cookie banner, pop-up, atau login yang direplika (tidak ada yang terlihat saat observasi).
- Tidak ada audio.

## Animasi (§8A: 1 Terverifikasi / 2 BELUM TERAMATI)

- No. 1 (artwork hero berganti otomatis) Terverifikasi dengan durasi "tidak tercatat" — diimplementasikan sebagai rotasi otomatis dengan interval placeholder 6 detik yang diungkap di atas dan di spec §11; §8A tetap "tidak tercatat".
- No. 2 (hover artwork) dan No. 3 (folder Projects muncul) BELUM TERAMATI — tidak dianimasikan di build.
- Nilai terminal yang tidak dipakai untuk baris §8A manapun: overlay/header/bar bawah 0.3s ease-out dan default transition 0.15s — keduanya hanya ada di section INSPEKSI TERMINAL prompt (tidak ada overlay/header/bar bawah yang teramati bergerak di browser).
