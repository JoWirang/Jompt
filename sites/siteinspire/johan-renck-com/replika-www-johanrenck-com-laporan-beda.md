# Laporan Beda — Oakhaven Studio 80 (replika vs situs asli)

- **URL:** https://oakhavenstudio80.example
- **JENIS SITUS:** Portofolio sutradara (director portfolio, grid karya)
- **Tanggal observasi:** 29 Nov 2026 ~22:18 Makkah
- **Sumber:** laporan inspeksi DPS batch-183-dps-siteinspire (laporan-inspeksi-batch-183-dps.md) + replika-www-johanrenck-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage grid + lightbox "Spaceman" sebagai view terpisah dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grid karya | Foto karya asli di tiap tile | Kotak placeholder gelap deskriptif dengan label warna berbeda per tile — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam arang, putih abu-abu pucat, abu-abu sedang — bukan kode hex); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Grid, lightbox | Durasi/easing persis (nilai terminal ada, tapi §8A semua BELUM) | Durasi transisi di build adalah nilai placeholder — §8A semua BELUM, durasi "tidak tercatat" | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Wordmark | "Oakhaven Studio 80" huruf outline tipis (berongga) | Wordmark dirender dengan garis tepi tipis (text-stroke) di atas latar gelap — pendekatan visual, bukan font outline asli | Pakai font outline asli bila tersedia | Low |
| 5 | Semua | Semua | Homepage + lightbox di URL ?mgi_31=1067/netflix | Satu file index.html; lightbox "Spaceman" sebagai view terpisah di atas homepage yang diredupkan (keterbatasan kemasan satu file) | Pisahkan ke struktur asli bila kemasan mengizinkan | Low |
| 6 | Homepage | Grid | Grid awalnya hitam kosong; foto muncul setelah scroll/waktu; satu gambar dilaporkan tidak tersedia di area header (i33, i39) | Tile tampil sebagai kotak placeholder yang muncul saat di-scroll ke viewport; tidak ada gambar "tidak tersedia" di build | Verifikasi urutan muncul tile dan gambar yang tidak tersedia di situs asli | Low |
| 7 | Homepage | Filter, pencarian, Contact | Filter, kolom "search ..", dan "Contact" (fungsi klik BELUM TERAMATI) | Filter dan kolom pencarian ditampilkan; filter tidak memfilter grid (fungsi BELUM TERAMATI — tidak dikarang); "Contact" tidak mengarah ke mana pun | Cek fungsi filter, pencarian, dan "Contact" di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "Oakhaven Studio 80" kiri atas, "Contact" kanan atas; header tetap di atas saat scroll.
- Kolom pencarian "search .." dan filter "Show all", "Film/Shorts/TV", "Music Videos", "Commercials", "Photography" persis.
- Caption grid verbatim persis: "AMC Network" / "Breaking Bad- S04E08 - Hermanos", "AMC Network" / "Breaking Bad- S03E05 - Mas", "AMC Network" / "Breaking Bad- S02E05 - Breakage", "J. Lindeberg" / "Lookbook 2008", "AMC Network" / "Walking Dead- S01E04 - Vatos", "Downloading Nancy" / "Trailer", "Mobile Movies" / "Self Portrait", "H&M" / "Lana Del Rey - Blue Velvet", "Givenchy" / "Electric Rose Director Cut", "Valentino" / "Valentina- Director's Cut", "Stella Artois" / "Stella Cidre- Duet", "H&M" / "Versace for H&M Director Cut", "The Streets" / "Dry Your Eyes", "Revl9n" / "Someone Like You", "Bat For Lashes" / "Daniel", "Bergman Rock" / "Jim", "Suede" / "She's In Fashion", "Chris Cornell" / "Can't Change Me", "Robyn" / "Handle Me", "Kylie Minogue" / "Love at First Sight", "The Concretes" / "Seems Fine", "The Alcohol Committee" / "The Party", "David Bowie" / "Lazarus", "Cartier" / "Diamonds Director's Cut", "David Bowie" / "Blackstar", "A-Y" / "N° 1", "Calvin Klein" / "Jeans 2015", "H&M" / "A Magical Holiday", "Sky & Canal +" / "The Last Panthers", "Netflix" / "Bloodline Pilot", "AMC Network" / "Halt & Catch Fire- Close to the Metal", "Valentino" / "Uomo", "Johnnie Walker" / "DoubleBlack", "Pepsi" / "Live for Now", "Netflix" / "Spaceman", "Chanel" / "N°5", "Chanel" / "Kiss Kiss", "H&M" / "Holiday", "HBO" / "Chernobyl", "Paco Rabanne" / "Pure XS Director's Cut", "Chanel" / "Chanel n° 5 L'eau, Lily-Rose Depp", "Hulu" / "Shut Eye Pilot"; serta "Welcome" / "to" / "HELL" / "THE SUNSHINE STATE" di dalam satu foto.
- Hover tile "Lazarus" dan filter "Music Videos": tidak ada perubahan tampak.
- Lightbox "Spaceman": "SPACEMAN" di dalam foto besar, caption "Netflix" / "Spaceman", homepage diredupkan di belakangnya.
- Judul grid yang tidak tertangkap di screenshot TIDAK dikutip di build.
- Tidak ada banner cookie yang dibangun (tidak ada teks cookie/privacy yang terlihat di screenshot mana pun).
- Animasi §8A: 0/5 Terverifikasi — semua BELUM, durasi "tidak tercatat" di spec dan prompt; nilai terminal (mis. tile .45s, lightbox .4s/.6s) hanya ada di section INSPEKSI TERMINAL prompt, bukan di §8A.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul grid yang tidak tertangkap di screenshot (di bawah lipatan atau masih hitam).
- Fungsi klik tiap tombol filter dan kolom pencarian "search ..".
- Tujuan tautan "Contact".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
