# Laporan Beda — Studio Curriculum West (gabungan No. 517)

Perbandingan antara situs asli (laporan inspeksi batch 64) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layout | Satu halaman hitam penuh, tanpa scroll | Satu layar penuh hitam, overflow hidden, tanpa scroll | Tidak |
| 2 | Homepage | Latar | Kota wireframe/circuit isometrik bergerak/pan + bercahaya (video loop) | Latar statis garis grid diagonal + titik-titik merah dengan pan lambat stand-in 60s | Tidak — latar asli video loop; durasi pan asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 3 | Homepage | Typing | Heading + 3 baris mengetik huruf per huruf, kursor "/" terlihat | Efek ketik JS dengan durasi terukur: H1 546 ms, baris 510/520/549 ms, stagger 100 ms, easeOutCubic + intro-line 0,5 detik | Tidak |
| 4 | Homepage | Badge + ikon | Badge "One Page Love" / "Site of the Day" / "SOTD" + 5 ikon muncul setelah typing selesai | Badge muncul 0,35 detik, ikon 0,25 detik cubic-bezier(.16,1,.3,1), jeda 180 ms setelah typing | Tidak |
| 5 | Homepage | Hover ikon | Observasi: tanpa perubahan terlihat (BELUM TERAMATI di §8A) | State hover dibangun: naik 2px + glow (dari nilai terminal 0,25 detik) | Tidak — kontradiksi dua arah dicatat di §11; nilai hover tetap terminal-only, tidak masuk §8A |
| 6 | Homepage | Ikon sosial | 5 ikon outline putih: LinkedIn, GitHub, Telegram, email, kalender/pertemuan | 5 ikon teks (in, GH, TG, email, kalender) | Tidak — glyph asli tidak tersedia |
| 7 | Homepage | Tautan "Basilisk Labs" | Digarisbawahi, tautan ke situs eksternal | Teks digarisbawahi, tidak membuka halaman apa pun | Tidak — halaman kedua eksternal, tidak dibangun |
| 8 | Basilisk Labs | Halaman kedua | Halaman krem "Inspectable work. Inspectable cognition." + bar atas + intro | Tidak dibangun; hanya didokumentasikan di §7 spec | Tidak — eksternal, sesuai penugasan |
| 9 | Basilisk Labs | Kotak privasi | "Privacy & analytics" + tombol "Reject analytics" / "Allow analytics" + "Analytics is off." | Tidak ada di build; hanya di §12 spec | Tidak — tidak diklik, sesuai aturan |
| 10 | Semua | Animasi §8A | 3/4 terverifikasi | Typing + badge/ikon sesuai durasi terukur; latar pan stand-in | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Latar video loop (webm/mp4): tidak ada aset video di build; diganti latar statis + pan lambat stand-in (durasi stand-in diungkap di §11, bukan nilai situs).
- Glyph ikon Font Awesome asli: diganti karakter/teks.
- Halaman kedua Basilisk Labs: situs eksternal, didokumentasikan saja, tidak dibangun.
- Kotak privasi Basilisk Labs: hanya di §12 spec, tidak direplika di build.
- Hover ikon: observasi browser tidak melihat perubahan, tetapi terminal mengukur transisi 0,25 detik (naik 2px + glow) — build memakai nilai terminal; kontradiksi dicatat dua arah di §11 tanpa direkonsiliasi.
