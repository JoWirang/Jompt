# Laporan Beda — Vespera 775 (replika vs situs asli)

- **URL:** https://vespera775.example
- **DPS:** DPS #266 (gabungan No. 466)
- **JENIS SITUS:** Situs restoran (restoran pemenang penghargaan)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md + replika-junctionmoama-com-au-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Explore sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto interior restoran asli dengan orang-orang sedang makan | Foto diganti blok placeholder gelap (CSS/SVG sederhana) — bukan aset foto asli | Ganti dengan aset foto asli bila tersedia | Medium |
| 3 | Homepage | Section "OUR STORY" | Teks ring melingkar penuh (teks lengkap tidak teramati — yang terlihat hanya "DISCOVER THE REGION'S FINEST" [terpotong]) | Ring hanya memuat kata-kata yang teramati ("DISCOVER THE REGION'S FINEST"), satu putaran, tanpa melengkapi teks yang terpotong | Amati teks ring lengkap di situs asli bila memungkinkan | Medium |
| 4 | Homepage | Section "OUR STORY" | Durasi rotasi ring persis | Rotasi dipetakan langsung ke posisi scroll (tanpa durasi transisi) — durasi persis tidak tercatat di observasi maupun inspeksi terminal | Ukur durasi/kecepatan rotasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Baris tiles | Foto tile asli ("MAKE A RESERVATION", "EXPLORE", "What's On") | Tile memakai blok placeholder warna (bukan foto asli) | Ganti dengan aset foto asli bila tersedia | Medium |
| 6 | Homepage | Section "WATCH" | Isi section "WATCH" di homepage | Hanya judul "WATCH" yang dibangun; isi section selain judul tidak tercatat di laporan | Amati isi section "WATCH" homepage di situs asli | Medium |
| 7 | Explore | Video | Video player "Take a tour of Vespera 775" (tidak diputar saat observasi) | Blok placeholder berlabel "Take a tour of Vespera 775", tanpa video | Ganti dengan video asli bila tersedia dan diizinkan | Low |
| 8 | Semua | Semua | Homepage + Explore sebagai halaman terpisah (URL berbeda) | Satu file index.html; Explore sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Semua | Semua | Tujuan tautan tile, footer, "PREVIOUS" / "NEXT", dan menu hamburger | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Headline "Vespera 775" persis, putih besar serif-style di atas hero, dengan tautan "EXPLORE", ikon hamburger kanan atas, dan teks vertikal "PREVIOUS" / "NEXT" di tepi kanan.
- Section "OUR STORY" persis: "OUR STORY", "A modern Australian restaurant in the heart of Vespera 775, on the banks of the Murray River.", dan "Vespera 775 is an award-winning restaurant in the heart of Vespera 775, on the banks of the" (terpotong, tidak dilengkapi).
- Baris tiles persis: "MAKE A RESERVATION", "EXPLORE", "What's On", serta "WEEKEND LUNCHES AT Vespera 775!", "Vespera 775 AWARDED", "WINNERS!".
- Section "WATCH" (judul) dan footer gelap persis: "TEL: (03) 5481 3777", "hello@vespera775.example", "© Vespera 775 | PRIVACY | SITE MAP | JOIN Vespera 775 SOCIETY", "FOLLOW US", "FACEBOOK", "PINTEREST", "INSTAGRAM", "SEESAW STUDIO".
- Halaman Explore persis: "EXPLORE", "Discover regional tastes & crafted beverages", "Whatever it is you desire, you'll find it on your doorstep", "Check out all the details over at Echuca Vespera 775 Tourism's website", "What's On in Echuca Vespera 775: view calendar", "Make a reservation", "WATCH", "Take a tour of Vespera 775", dan enam award tile "Australia's Wine List of the Year" 2025, 2024, 2023, 2022, 2021, 2019; label "WINNERS!" dan "Vespera 775 AWARDED" tampil sebagai baris bersama (bukan per tile) karena label per tahun tidak tercatat di laporan — tidak ada pemetaan label-tahun yang dikarang.
- Animasi §8A: rotasi circular ring text terkait scroll diterapkan (dipetakan ke posisi scroll, durasi "tidak tercatat"); hover "READ MORE" / tile "EXPLORE" dan load/reload ditandai BELUM tanpa efek yang dikarang.
- Pop-up newsletter "JOIN Vespera 775 SOCIETY" TIDAK dibangun di build (§12 saja), sesuai aturan — durasi pop-up 0.9s dari inspeksi terminal tidak dipakai di mana pun.
- Tidak ada banner cookie di build (tidak ada di situs asli).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Kelanjutan teks ring "DISCOVER THE REGION'S FINEST" dan teks "Vespera 775 is an award-winning restaurant in the heart of Vespera 775, on the banks of the" (keduanya terpotong di screenshot).
- Isi/detail section "WATCH" di homepage selain judul "WATCH".
- Label "WINNERS!" vs "Vespera 775 AWARDED" untuk tiap tahun award (2019–2025).
- Isi menu hamburger (menu tidak dibuka).
- Durasi rotasi circular ring text; efek hover pada "READ MORE" dan tile "EXPLORE"; efek load/reload.
- Tujuan klik tile "MAKE A RESERVATION" / "What's On", tautan footer, "PREVIOUS" / "NEXT", dan tautan eksternal "Echuca Vespera 775 Tourism's website".
- Nama font headline & body situs; ukuran H1; container/grid.
- Page title homepage dan halaman Explore.
- Tablet dan mobile: not verified.
