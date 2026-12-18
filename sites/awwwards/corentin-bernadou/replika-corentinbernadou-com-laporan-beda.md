# Laporan Beda — Sable & Co (gabungan No. 728)

Perbandingan antara situs asli (laporan inspeksi batch 106) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | List proyek kanan | Menggulir naik terus otomatis; item ~20px lebih tinggi antar screenshot tanpa scroll | List berulang dibangun; menggulir naik dengan stand-in 20 detik (§11) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; 20 detik adalah stand-in, bukan nilai terukur (nw-marquee 10s BUKAN list ini) |
| 2 | Homepage | Kubus 3D + "FW" | Berotasi dan membesar + "FW" membesar saat scroll; 4 keadaan tertangkap | Kubus 3×3 dibangun; rotasi/scale mengikuti posisi scroll (stand-in scroll-driven tanpa angka, §11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat |
| 3 | Homepage | Kubus time/mouse | Sudut kubus berubah tanpa scroll (waktu/mouse-follow) | Sudut kubus mengikuti posisi mouse (stand-in mouse-follow tanpa angka, §11) | Tidak — §8A r3 Terverifikasi, durasi tidak tercatat |
| 4 | Halaman kedua /about | SOCIALS slide/clip | Baris slide/clip masuk saat pindah ke About, tertangkap mid-slide lalu settle | Baris SOCIALS dibangun dengan transisi masuk stand-in 0,6 detik (§11) | Tidak — §8A r4 Terverifikasi, durasi tidak tercatat; 0,6 detik adalah stand-in, bukan nilai terukur |
| 5 | Homepage | Preloader "100%" | Layar hitam dengan "100%" oranye di load kedua — loading indicator | Tidak dibangun; build mulai dari homepage yang sudah settle | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover Archive/About | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r6 BELUM |
| 7 | Homepage | Adegan + penggaris | "1919px × 998px" / "Featured Works, Archive, About" / "Available Q4, 2026" / "Sable & Co / Freelance Developer" / "Issue N°003 / Coll. 2026 / Ref. EDI-032026-R02" / penggaris 100–1900 dan 100–900 | Dibangun apa adanya; foto kubus diganti label placeholder [GAMBAR — …] | Tidak |
| 8 | Halaman kedua /about | Bio + distinctions + kontak | Teks bio lengkap, 5 distinctions, "hello@sableco.example", 6 socials, "Valmont, France" / "06:56 (UTC+1)" / "2026", "95" oranye raksasa | Dibangun sebagai view kedua di file yang sama (klik "About"); "06:56 (UTC+1)" sebagai teks statis, BUKAN jam JS | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- List proyek (§8A baris 1, Terverifikasi): durasi tidak tercatat dari observasi maupun terminal (list `.fw-works__items` tanpa animation/transition di CSS; scroll kontinu digerakkan JS; `nw-marquee 10s` milik next-work link, bukan list ini). Stand-in build 20 detik hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Kubus scroll (§8A baris 2, Terverifikasi): durasi tidak tercatat (kata "cube" 0× di CSS/HTML; JS/WebGL, scroll-driven). Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Kubus time/mouse (§8A baris 3, Terverifikasi): durasi tidak tercatat (tidak ada aturan CSS untuk kubus; JS-driven). Stand-in build mouse-follow tanpa angka — §8A tetap "tidak tercatat".
- SOCIALS slide/clip (§8A baris 4, Terverifikasi): durasi tidak tercatat (tidak ada aturan translate/clip untuk SOCIALS di CSS; aturan link konten hanya opacity/warna — kandidat ragu). Stand-in build 0,6 detik hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Preloader "100%" (§8A baris 5, BELUM): loading indicator — tidak dibangun.
- Jam footer About "06:56 (UTC+1)" (§11): satu nilai, bukan jam live — dibangun sebagai teks statis, bukan jam JS.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
