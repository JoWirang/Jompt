# Laporan Beda — Atelier Nord House (gabungan No. 1016)

Perbandingan antara situs asli (laporan inspeksi batch 164) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam header | Nilai berubah dari "--:--" ke "15:59" di load 1, lalu ke "16:00" | Dibangun jam live (Europe/Vienna, tick 1 detik, tampil awal "--:--") + §11 | Tidak — §8A r1 Terverifikasi, tick 1 detik terukur |
| 2 | Homepage | Hover nav "Works" dan baris "Work Gallery" / Works | Perubahan shade latar saja, tanpa gerak | Dibangun highlight saat hover (instan) + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Scroll | Tata letak window gaya desktop tidak bergerak terlihat antar screenshot | Dibangun layout window tetap + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Thumbnail Work Gallery dan Featured Experiment | Thumbnail tetap blur di semua screenshot; tidak ada perubahan blur-ke-tajam | Dibangun sebagai placeholder blur berlabel + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Susunan window | Berbeda antar load (potret latar ada di load 1–2, hilang di reload final; posisi window berbeda) | Dibangun satu susunan tetap + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Strip "Work Gallery" bawah | KOSONG di reload final (bar gelap, tanpa thumbnail) | Dibangun KOSONG seperti reload final + §11 | Tidak |
| 7 | Homepage | Potret halftone latar | Ada di load 1–2, hilang di reload final | Dibangun ADA seperti load 1–2 (placeholder berlabel) + §11 | Tidak |
| 8 | Homepage | Jendela "Featured Article" | Kalimat terakhir terpotong di tepi window ("so the frames went and any SVG works.") | Dibangun persis seperti teramati, kalimat TIDAK dilengkapi + §11 | Tidak |
| 9 | Homepage | Jendela "Featured Experiment" | Hanya judul yang terbaca jelas, thumbnail kecil blur di bawahnya | Dibangun sebagai placeholder berlabel + §11 | Tidak |
| 10 | Homepage | Jendela "About" | Teks perkenalan penuh; sebagian tertutup jendela "Featured Article" di beberapa screenshot | Dibangun penuh, bertumpuk seperti aslinya + §11 | Tidak |
| 11 | Homepage | Notifikasi "The Content Architecture" | "Now live: a structured approach to Sanity schemas, document roles, and CMS stability →", "contentarchitecture.dev" | Dibangun apa adanya | Tidak |
| 12 | Homepage | "E" "M" "K" di header | Terlihat, maknanya tidak teramati | Dibangun apa adanya + §11 | Tidak |
| 13 | /works | Halaman kedua Works | "[20]", "Work", 17 proyek, "Open source" ("mkdir", "Sanity Video Ladder", "kugiri (区切り)"), kalimat seleksi | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |
| 14 | Homepage | Footer | Tidak ada teks footer yang terlihat di screenshot mana pun | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Strip "Work Gallery" (§11): kosong di reload final — build memakai strip kosong seperti reload final + §11; isi thumbnail load 1–2 tidak tertangkap jelas, jadi tidak dibangun terisi.
- Potret halftone latar (§11): ada di load 1–2, hilang di reload final — build memakai potret ADA seperti load 1–2 + §11, sebagai placeholder berlabel karena tidak ada aset gambar eksternal.
- Susunan window (§8A r5, BELUM): berbeda antar load — build memakai satu susunan tetap + §11; beda antar load bukan gerak dalam satu load.
- Jendela "Featured Article" (§11): kalimat terakhir terpotong di tepi window — dibangun persis seperti teramati, TIDAK dilengkapi (§11).
- Jendela "Featured Experiment" (§11): hanya judul yang terbaca jelas — thumbnail dibangun sebagai placeholder berlabel (§11).
- Hover nav / baris (§8A r2, BELUM): hanya shade change tanpa gerak — dibangun highlight instan; nilai terminal `transition-duration:.15s` tetap terminal-only, §8A tetap "tidak tercatat".
- Thumbnail blur (§8A r4, BELUM): tetap blur di semua screenshot — tidak ada perubahan blur-ke-tajam yang bisa direplika.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman Works.
