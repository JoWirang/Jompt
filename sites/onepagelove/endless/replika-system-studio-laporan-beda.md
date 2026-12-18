# Laporan Beda — Dispatch Press Prime (gabungan No. 901)

Perbandingan antara situs asli (laporan inspeksi batch 141) dan build replika di `index.html`. Situs FULL, §8A 0/4.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Teks tengah | "System is an experimental design studio making identity, software and objects." / "Our flagship product is Patch, a gen-z take on an application blocker." ("Patch" link bergaris bawah) | Dibangun apa adanya; "Patch" membuka view Patch | Tidak |
| 2 | Homepage | Kata raksasa "O SYSTEM" | Outline tipis, "O" kiri dan "M" kanan terpotong di tepi viewport, huruf terpotong di tepi bawah | Dibangun apa adanya, terpotong di tepi kiri/kanan/bawah | Tidak |
| 3 | Homepage | Anomali load pertama | Hanya sepotong tipis "O SYSTEM" terlihat di load pertama; huruf penuh di load berikutnya | Huruf penuh dibangun; anomali tidak direplika (penyebab tidak tercatat, tanpa mekanisme entrance) | Tidak — dicatat di §11 |
| 4 | Homepage | Hover "Patch" | Tanpa perubahan terlihat | Tanpa perubahan gerak; hover menghilangkan garis bawah (swap instan, tanpa transition) | Tidak — §8A r3 BELUM |
| 5 | Homepage | Header/nav/footer | Tidak ada | Tidak dibangun | Tidak |
| 6 | Patch | Header sticky | Dot hitam + "SYSTEM", "2026" di atas "Patch", intro kanan + "Product design / Industrial design / Branding" | Dibangun sebagai view, header sticky | Tidak — §8A r4 BELUM |
| 7 | Patch | Gambar besar | Kotak hitam bergerigi + "patch"; grid 4×4 lingkaran + caption; foto tangan memegang objek merah-oranye | Placeholder [GAMBAR] + deskripsi (satu file, tanpa aset eksternal) | Tidak — aproksimasi media, dicatat di §11 |
| 8 | Patch | Teks Product + diagram | "Patch is moulded from soft silicone…" (3 paragraf), diagram "Magnet" / "NFC" / "50mm" + caption 50 by 50 mm | Dibangun apa adanya | Tidak |
| 9 | Patch | Panel hitam daftar kata | "Simple. Safe. Pillowy. Gripp…", "Bubbly. Texture…", "Memorable. Play…", "Colorful. Bold…", "Iconic. Loud…", "Bulbous. Geo…", "Symmetric…" terpotong di kanan | Dibangun verbatim, truncation dipertahankan | Tidak |
| 10 | Patch | Tilt/warp saat scroll | Gambar dan teks samping miring/warp dengan rainbow fringe saat scroll | Dibangun STATIS, tanpa warp/fringe | Tidak — §8A r1 BELUM, scroll-driven |
| 11 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 12 | — | Durasi | Semua Durasi §8A "tidak tercatat" | Tidak ada animasi berdurasi di build | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Anomali load pertama "O SYSTEM" (§11): hanya sepotong tipis di load pertama — penyebab tidak tercatat, tidak ada mekanisme entrance di kode; build menampilkan huruf penuh.
- Tilt/warp scroll-driven halaman Patch (§8A baris 1, BELUM): transform dihitung dari posisi scroll (rotateX/rotateY dari `scrollY`), tanpa durasi waktu — build statis.
- Gambar halaman Patch: dibangun sebagai placeholder [GAMBAR] + deskripsi (satu file, tanpa aset eksternal).
- Panel hitam daftar kata: truncation di tepi kanan dipertahankan apa adanya.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Nilai terminal lain (default Tailwind 0,15 detik / 0,3 detik, easing cubic-bezier) — terminal-only, tidak dipakai di homepage; tidak dibangun.
