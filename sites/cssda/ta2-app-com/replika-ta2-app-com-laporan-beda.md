# Laporan Beda — SyncHarbor East (gabungan No. 956)

Perbandingan antara situs asli (laporan inspeksi batch 152) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Foto hero torso bertato | Statis di setiap screenshot; pada load 1 masih loading (area hitam tempat foto kemudian muncul) | Dibangun TERISI seperti load 2 (placeholder berlabel) + §11; beda antar load dicatat di §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Header | Tetap di atas saat scroll | Dibangun sticky + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Download" | Tidak ada efek terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "How It Works" | Underline lime muncul, perubahan instan tanpa gerak | Dibangun underline saat hover (instan) + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Scroll reveal | Konten muncul saat masuk viewport | Dibangun apa adanya (konten terlihat) + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Kartu "Cruz, 2… Mexico" | Terpotong di tepi viewport, usia dan negara tidak tertangkap | Dibangun TERPOTONG persis seperti screenshot + §11 — usia dan negara TIDAK dilengkapi | Tidak |
| 7 | Homepage | Heading "Try It on Yourself" | Sempat terpotong di tepi atas viewport pada satu tampilan scroll | Dibangun PENUH + §11 | Tidak |
| 8 | Homepage | Form generator | "Describe tattoo*", "Dragon flying above the Sakura", "Choose tattoo placement", "Preferred style", "Choose color", "Upload tattoo reference", "Generate" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Our Recent Works | 9 kartu: Arlo 27 Canada, Teo 23 Australia, Rowan 31 USA, Ellis 38 USA, Mateo 29 Portugal, Bohan 22 Ukraine, Liva 19 Denmark, Emmi 19 USA, Cruz (terpotong) | Dibangun apa adanya | Tidak |
| 10 | Homepage | Where Art Meets Algorithm + statistik | "17k Number of Downloads", "8.6k Positive User Reviews", "2.9k Monthly Active Users", "193k Generated Tattoo Designs" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Unduh | "Try Tattoo Now", "Or", "Download on the App Store", "GET IT ON Google Play" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "Let's Talk", "GET IN TOUCH", "hello@syncharboreast.example", "Privacy Policy", "CREATED BY NORTHFOLD STUDIO", "©2026SyncHarbor East. All rights reserved" | Dibangun apa adanya | Tidak |
| 13 | /privacy-policy/ | Halaman kedua Privacy Policy | Heading "Privacy Policy", teks pembuka, section "Information We Collect", "1.1 User-Provided Information", "1.2 Tattoo Design Requests", "1.3 Subscription Information", "Use of Information", "Data Retention" | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero (§8A r1, BELUM): load 1 masih loading (area hitam) — build memakai foto terisi seperti load 2 + §11; beda antar load bukan gerak dalam satu load.
- Kartu "Cruz, 2… Mexico" (§12): usia dan negara terpotong di tepi viewport dan tidak tertangkap — dibangun terpotong, TIDAK dilengkapi (§11).
- Heading "Try It on Yourself" (§11): sempat terpotong di tepi atas viewport pada satu tampilan scroll — dibangun penuh (§11).
- Hover "How It Works" (§8A r4, BELUM): underline lime muncul instan, tanpa gerak — dibangun underline instan; nilai terminal `all .3s ease` tetap terminal-only, §8A tetap "tidak tercatat".
- Scroll reveal (§8A r5, BELUM): nilai terminal WOW/animate.css 1 detik (default) tetap terminal-only — §8A tetap "tidak tercatat", tidak ada stand-in berdurasi di build.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman Privacy Policy.
