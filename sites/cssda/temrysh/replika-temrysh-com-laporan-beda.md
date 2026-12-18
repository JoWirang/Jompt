# Laporan Beda — Sable & Co Group (gabungan No. 636)

Perbandingan antara situs asli (laporan inspeksi batch 88) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll film — heading blur/scale/slide | Heading blur, scale, dan slide saat scroll melewati antar section; scroll lambat dan lengket; Home/End tidak menggerakkan halaman | Heading memakai transisi terukur keluar (opacity .45s ease-in, filter .45s ease-in, transform .55s cubic-bezier(.5,0,.9,.4) + blur(.22em)) dan masuk (opacity .7s ease-out .28s, filter .9s ease-out .28s, transform 1s cubic-bezier(.16,.8,.2,1) .28s) saat section masuk/keluar view | Tidak — §8A Terverifikasi, nilai terukur |
| 2 | Homepage | Glass spheres drift/school/collide | Spheres drift, school, dan collide di sekitar glow terang di tengah, dipicu load dan scroll; durasi tidak tercatat | Field sphere placeholder dengan drift 12 detik linear infinite alternate sebagai STAND-IN (dinyatakan §11); konfigurasi WebGL terukur count 1050, speed 1.45 unitless — bukan durasi | Tidak — §8A Terverifikasi tapi durasi "tidak tercatat"; stand-in dinyatakan nilainya di §11 |
| 3 | Homepage | Detail callout plate PL01 fade-in | Callout "DELIVERY", "MOTION", "DATA DRIVEN MEDIA" fade-in saat scroll | Fade-in memakai nilai terukur opacity .7s ease-out .95s, transform .8s cubic-bezier(.16,.8,.2,1) .95s saat plate masuk view | Tidak — §8A Terverifikasi, nilai terukur |
| 4 | Homepage | Hover "OPEN THE CASE" | Tanpa perubahan terlihat; hanya kursor jadi pointer | Tanpa perubahan saat hover; tautan tidak navigasi (halaman kedua eksternal, dokumentasi saja) | Tidak — §8A BELUM |
| 5 | Homepage | Hover item nav | Item di bawah kursor pink/merah, yang lain abu-abu pucat | Item nav jadi pink/merah saat hover | Tidak — §8A BELUM (perubahan warna saja) |
| 6 | Homepage | Scroll-spy nav aktif | Item nav aktif berubah mengikuti section saat scroll | Scroll-spy JS: item aktif berubah saat scroll, memakai transisi terukur height .45s cubic-bezier(.2,.7,.1,1), color .3s, indikator width .3s | Tidak — §8A Terverifikasi, nilai terukur |
| 7 | Homepage | Hero | "Starting in the noise", "01 NOISE", teks intro, "NORTHWAVE CAMPAIGN · ORBIT OS · CORVEX · VAULTCOIN", "SCROLL" | Dibangun apa adanya | Tidak |
| 8 | Homepage | About / Core / Whole / Live | Teks lengkap seperti §7 spec | Dibangun apa adanya | Tidak |
| 9 | Homepage | Plate PL01 | Judul, deskripsi, "ROLE · RESULT · STACK +", "OPEN THE CASE ↗", teks di dalam gambar plate | Dibangun apa adanya; teks di dalam gambar sebagai teks placeholder gambar | Tidak |
| 10 | Homepage | Plate PL02 | Judul, deskripsi, teks di dalam gambar plate | Dibangun apa adanya; teks di dalam gambar sebagai teks placeholder gambar | Tidak |
| 11 | Homepage | Plate PL04 | Judul, deskripsi, "OPEN THE WEBSITE ↗", teks gambar terpotong "UKRAINE'S" / "KRAIOVE" | Dibangun apa adanya, teks gambar tetap terpotong seperti teramati | Tidak |
| 12 | Homepage | PL03, PL05, More work, Experience | Tidak tertangkap terbaca di screenshot mana pun | Tidak dibangun | Tidak — §12 |
| 13 | Homepage | Recognition | Daftar penghargaan, termasuk typo "Nortwhave" (Web Honors People's Voice 2024) | Dibangun apa adanya, typo "Nortwhave" dipertahankan verbatim | Tidak |
| 14 | Homepage | Counter live | "FRAME RATE, THIS DEVICE 1", "GLASS SPHERES SIMULATED 1050", "TRANSFER 383 KB", "RUNTIME DEPENDENCIES 0" | Dibangun sebagai angka statis sesuai pengamatan | Tidak — nilai live (§11) |
| 15 | Homepage | Contact | Email terbelah dua baris "studio.sable" / "@sablecogroup.example", "COPY EMAIL", "LINKEDIN", "© 2026", "THE FILM, AGAIN" | Dibangun apa adanya, email tetap dua baris; tombol statis | Tidak |
| 16 | Halaman kedua | "OPEN THE CASE" → yourmajesty.co/work | Redirect ke indeks Crown Studio Work (H1 "Work"); case Last Round spesifik tidak tercapai (kartu di bawah fold) | Tidak dibangun — halaman kedua eksternal, dokumentasi saja (§12) | Tidak — sesuai catatan drafting |

## Yang tidak bisa direplika (dan kenapa)

- Glass spheres (§8A baris 2, Terverifikasi, durasi "tidak tercatat"): tidak ada durasi animasi terukur — WebGL hanya memberi count 1050 dan speed 1.45 (unitless, bukan durasi). Build memakai drift 12 detik linear infinite alternate sebagai stand-in, dinyatakan nilainya di §11 spec dan di sini.
- Scroll film (§8A baris 1 dan 6, Terverifikasi): nilai transisi terukur dipakai langsung di build — bukan stand-in.
- Detail callout plate (§8A baris 3, Terverifikasi): nilai terukur opacity .7s ease-out .95s, transform .8s cubic-bezier(.16,.8,.2,1) .95s dipakai langsung — bukan stand-in.
- Hover "OPEN THE CASE" (§8A baris 4, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Hover nav (§8A baris 5, BELUM, "tidak tercatat"): perubahan warna saja — build hanya mengubah warna saat hover.
- PL03, PL05, More work, Experience tidak tertangkap terbaca — tidak dibangun (§12).
- Halaman kedua eksternal (Crown Studio Work) — dokumentasi saja, tidak dibangun (§12); case Last Round spesifik tidak tercapai.
- Small cookie box di halaman kedua Crown Studio — teks §12 saja, tidak dibangun.
- Counter live dibangun sebagai angka statis — nilai live saat observasi, bisa berbeda pada kunjungan lain (§11).
- Teks di dalam gambar plate adalah teks gambar — dibangun sebagai teks placeholder gambar (§11).
