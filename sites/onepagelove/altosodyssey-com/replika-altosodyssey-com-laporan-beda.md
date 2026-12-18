# Laporan Beda — GridRunner West (replika vs situs asli)

- **URL:** https://gridrunnerwest.example
- **JENIS SITUS:** Situs game (landing page game mobile GridRunner West + The Lost City)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua trailer embed in-page)
- **Sumber:** laporan inspeksi DPS batch 190 OnePageLove (laporan-inspeksi-batch-190-dps.md) — bagian No. 1147 — + replika-altosodyssey-com-spesifikasi.md + terminal-inspeksi-batch-190.md (bagian 1147)
- **Build yang dibandingkan:** index.html (satu file; homepage + area embed trailer)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Pemandangan gurun ilustrasi asli (artwork layer PNG: langit, bukit pasir, snowboarder, burung, balon, judul sebagai gambar) | Pemandangan dibuat ulang dari bentuk CSS (gradien langit, matahari, bukit, balon, bentuk snowboarder sederhana); artwork asli tidak disalin | Ganti bentuk CSS dengan artwork asli bila tersedia | Medium |
| 2 | Homepage | Hero, judul | Judul "GridRunner West" adalah gambar (`layer_title.png`) dengan mata yang berkedip | Judul dibangun sebagai teks dengan dua huruf "O" yang berkedip sebagai stand-in mata (kedip 100 ms tutup / 1000–4000 ms buka, sesuai nilai terminal) | Observasi ulang artwork judul bila ada | Low |
| 3 | Homepage | Hero | Burung & syal snowboarder bergerak via parallax scroll (bagian gambar layer PNG, bukan animasi ambient sendiri) | Burung tidak dibangun (tidak ada bentuk burung di build); syal tidak digambarkan terpisah; parallax scroll diterapkan pada layer hero | Tidak perlu diperbaiki — burung & syal memang bukan animasi ambient sendiri | Low |
| 4 | Homepage | Grid screenshot | Enam screenshot game asli | Enam panel placeholder berlabel "[GAMBAR] screenshot game" — screenshot asli tidak disalin | Ganti placeholder dengan screenshot asli bila tersedia | Medium |
| 5 | Homepage | Trailer | "Watch the Trailer" membuka embed VideoHub in-page | Klik "Watch the Trailer" menampilkan area embed dengan teks "GridRunner West Trailer – Available Now on phone, tablet, smart TV & mobile!", "GridRunner West Adventure", "Watch on VideoHub", "Find it on Arcade Pass"; video TIDAK diputar | Tidak perlu diperbaiki — video memang tidak diputar saat observasi | Low |
| 6 | Homepage | Footer, header | Badge unduhan dan tautan footer ("Press kit – GridRunner West", "Press kit – The Lost City", "Merch Shop", "Get in touch", "Support", "Discover where it all began: GridRunner West Adventure") menuju tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik); form email dibiarkan kosong dan tidak dikirim | Cek tujuan tautan di situs asli | Low |
| 7 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (merah muda, ungu, pasir, ungu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 8 | Homepage | Urutan section | Urutan vertikal seksi "The Lost City" terhadap seksi trailer tidak ditegaskan di laporan | Urutan mengikuti urutan teks yang terlihat di laporan (The Lost City sebelum trailer) | Observasi ulang urutan bila ada | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: "GridRunner West", "The next adventure awaits", badge "Download on the App Market", "Download on the Desktop App Market", "GET IT ON Play Market", "The Lost City", "A hidden world", "An epic adventure", "Watch the Trailer", penghargaan "Design Excellence Award Winner 2018", "Games Academy Nominee", "Indie Festival Finalist Excellence in Visual Arts", "Best Mobile Game", "App Market", "Best of 2018", "App of the Day", "Editor's Choice", "Best of the Best", keenam kutipan pers, "GridRunner West is available now, free to play on Arcade Pass", "Available now on App Market", "Available now on Play Market", "The Lost City is available now", footer "Sign up to join the adventure.", "Enter your email", "Submit", "Press kit – GridRunner West", "Press kit – The Lost City", "Merch Shop", "Get in touch", "Support", "Discover where it all began: GridRunner West Adventure", "TEAM RUNNER", serta teks embed trailer.
- Animasi §8A: 1/5 Terverifikasi (r2: balon 7 detik + 5 detik, awan 100 detik, twinkle 40 detik, kedip mata 100 ms tutup / 1000–4000 ms buka); 4 baris BELUM dengan durasi "tidak tercatat".
- Form email footer tidak diisi; tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan badge unduhan dan tautan footer.
- Caption / isi tiap screenshot game di grid enam screenshot.
- Durasi / easing baris §8A r1, r3, r4, r5 (tidak tercatat).
- Tablet dan mobile: not verified.
