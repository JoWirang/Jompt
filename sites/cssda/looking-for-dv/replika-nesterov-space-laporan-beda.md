# Laporan Beda — Cinder Press Craft (gabungan No. 588)

Perbandingan antara situs asli (laporan inspeksi batch 78) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Ruangan | Load — TV static/noise + channel berputar, lalu ruangan fade in | Static TV + nomor channel berputar (CH 07/08/10/12) di bawah "AUTO SEARCH..", lalu ruangan fade in | Loader hitam "AUTO SEARCH.." + nomor channel berputar + static animasi, lalu ruangan fade in 0.45 detik ease | Tidak — gerakan Terverifikasi; durasi terukur dari CSS (mtRoll 3.2 detik, mtFlicker 2.6 detik, mtJitter 4 detik) |
| 2 | Ruangan | Live — jam "BCN" | Jam tick per detik (03:42:09→03:44:26) | Jam JS nyata tick per detik, zona Barcelona | Tidak |
| 3 | Ruangan | Live — baris atas "OPEN FOR NEW …" | Kata berganti (MISSIONS/PROJECTS/QUESTS/WEBSITES) | Kata berganti dengan glitch 0.38 detik steps(1) | Tidak — efek pergantian terukur dari CSS |
| 4 | Ruangan | Hover objek — caption tulisan tangan | Caption berganti per objek (swap teks instan) | Hover objek mengganti caption secara instan (tanpa transisi) ke caption berikutnya dari 4 caption teramati | Tidak — §8A BELUM; durasi transisi huruf caption 0,35/0,2 detik hanya terminal-only, tidak dipakai |
| 5 | Ruangan | Scroll TV — lingkaran "FLIP THROUGH THE CHANNELS" | Lingkaran putih muncul di atas TV setelah scroll | Lingkaran muncul instan saat scroll (tanpa transisi) | Tidak — §8A BELUM; durasi fade 0,35 detik + teks 0,45 detik hanya terminal-only, tidak dipakai |
| 6 | Ruangan | Hover "CONTACTS" / "MEMORIES FOUND" | Tidak ada perubahan | Tidak ada perubahan | Tidak — §8A BELUM; CSS punya hover tapi observasi tidak melihat perubahan — konflik dicatat §11 |
| 7 | Ruangan | "0/18 MEMORIES FOUND" | Teks state 0/18 | Dibangun sebagai teks statis, bukan counter live | Tidak |
| 8 | Ruangan | Objek ruangan | Tote "In art we trust.", buku MATRIX/MUNCHKIN, buku merah TOKYO STYLE, bola basket, trainers, kursi, figur kucing | Dibangun sebagai daftar objek berlabel | Tidak — objek asli adalah aset gambar |
| 9 | Dialog | CONTACTS pager | Dialog pager hijau-abu "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]", "PUT AWAY ×" | Dibangun sebagai dialog (klik "CONTACTS"; "PUT AWAY ×" menutup) | Tidak |
| 10 | Semua | Nama / email | Nama terhalang "D______ N______"; email terpotong "Cinder Press Craft.sp[terpotong]" | Dibangun apa adanya, tidak dilengkapi | Tidak |
| 11 | Semua | Warna/font | Kayu cokelat gelap, TV biru, font situs asli | Warna deskriptif (nama warna), font generik sans-serif/cursive/monospace | Tidak — hex/font hanya di section INSPEKSI TERMINAL pada prompt final |

## Yang tidak bisa direplika (dan kenapa)

- Gambar/foto asli ruangan dan objek: aset gambar; build memakai placeholder berlabel dan daftar objek.
- Halaman proyek (tautan "Check out the project" 01/05 tertutup sampai TV dijelajahi): tidak teramati — PARTIAL, tidak dibangun (§12).
- Nama lengkap dan email lengkap: terhalang/terpotong di screenshot — tidak dilengkapi (§12).
- Interval stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): nomor channel berganti tiap 0,6 detik selama loader; kata baris atas berganti tiap 4 detik. Interval keduanya adalah JS dan tidak ada di CSS.
- Pemetaan objek→caption spesifik tidak tercatat di laporan — hover objek mengganti caption ke caption berikutnya dari empat caption teramati, secara instan; urutan ini stand-in.
- Durasi terminal-only yang TIDAK dipakai di build (kolom Durasi §8A baris (d) dan (e) tetap "tidak tercatat"): transisi huruf caption 0,35 detik masuk / 0,2 detik keluar; lingkaran `.tag` fade 0,35 detik + teks membesar 0,45 detik. Hanya tercatat di section INSPEKSI TERMINAL.
- Konflik hover: CSS `.memories:hover` translateY(-3px) 0,3 detik + `.topright a:hover` opacity 0,7, tapi observasi tidak melihat perubahan — baris §8A (f) tetap BELUM; durasi CSS hanya tercatat di section INSPEKSI TERMINAL, tidak dipakai di build.
- Nilai ambient CSS (`objFloat` 5,5 detik, `spinDisc` 14 detik, `develop` 2,6 detik, `goldShine` 3,2 detik, `pgScroll` 6 detik, `uiOn` 0,7 detik) terukur tapi bukan baris §8A — hanya tercatat di section INSPEKSI TERMINAL, tidak dipakai di build.
- Tidak ada video yang terlihat diputar; TV dibangun sebagai layar biru statis berlabel. Ruangan satu view tetap full-screen, tanpa scroll vertikal. TANPA elemen audio.
