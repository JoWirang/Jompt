# Laporan Beda — Pica Collective Two (gabungan No. 954)

Perbandingan antara situs asli (laporan inspeksi batch 151) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel Works | Set slide terlihat berubah antar view dalam satu load (8, 1, 2, lalu 7, 8, 1) | Carousel JS ASLI: ganti slide tiap 3 detik, transisi 1 detik, loop, autoplay hanya saat terlihat (IntersectionObserver) + §11; nilai terukur Splide `#top-project-slider` (terminal) | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Grafis garis bergelombang hero | Putih-kosong di load 1, garis bergelombang hitam + lingkaran terlihat setelah scroll-balik | Dibangun dengan grafis garis bergelombang seperti terlihat setelah scroll-balik + §11; keadaan putih-kosong load 1 dicatat di §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Headline hero | Tidak terbaca di screenshot | TIDAK dikutip, TIDAK dibangun + §11 | Tidak |
| 4 | Homepage | Cincin kontrol fixed kanan-bawah | Cincin bergelombang melingkar; rotasi tidak terverifikasi antar screenshot | Dibangun STATIS sesuai observasi + §11; kandidat terminal rotasi 5 detik dicatat di §11, tidak diterapkan | Tidak — §8A r3 BELUM |
| 5 | Homepage | Hover "VIEW MORE" | Tidak ada perubahan terlihat; hover kedua terblokir | Dibangun tanpa efek hover gerak (instan) + §11 | Tidak — §8A r4 BELUM |
| 6 | Homepage | Scroll-reveal | Section muncul saat scroll, tanpa mid-transition tertangkap | Dibangun statis (section langsung tampil) + §11 | Tidak — §8A r5 BELUM |
| 7 | Homepage | PEOPLE | "PEOPLE", 4 baris teks Jepang, "VIEW MORE" | Dibangun apa adanya | Tidak |
| 8 | Homepage | MESSAGE | "MESSAGE", "地方から、時代の景色を変える。", "VIEW MORE" | Dibangun apa adanya | Tidak |
| 9 | Homepage | NEWS | "NEWS", "2026.11.19", "地域青年会議×ピカ「日本ウェルビーイング研究会議」が…" (terpotong), "VIEW ALL" | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 10 | Homepage | Footer | "TOP", "ABOUT", "COMPANY", "SERVICE", "PURPOSE", "MESSAGE", "SOLUTION", "WORKS", "PEOPLE", "RECRUIT", "PRIVACY POLICY", "HOW TO SITE", "LINKS", "CONTACT", "Copyright© 2023 Pica Collective Two All rights reserved." | Dibangun apa adanya; satu gambar footer yang gagal load tidak dibangun (§11) | Tidak |
| 11 | /people/ | Halaman kedua PEOPLE | "PEOPLE", "山田 花子", "青葉ビジネスデザイン部 ビジネスプロデューサー 2015年入社", "佐藤 健太", "緑浜ビジネスデザイン部 ビジネスプラナー 2022年入社", kedua potret memegang huruf "S" hitam besar | Dibangun sebagai view kedua di file yang sama (top view), potret sebagai placeholder dengan huruf "S" besar | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Headline hero (§11): tidak terbaca di screenshot — TIDAK dikutip, TIDAK dibangun.
- Tulisan Jepang kecil di bawah logo "Pica Collective Two" (§11): tidak terbaca — tidak dikutip, tidak dibangun.
- Hero putih-kosong load 1 (§8A r2, BELUM): build memakai grafis garis bergelombang seperti terlihat setelah scroll-balik; keadaan kosong load 1 hanya dicatat di §11.
- Cincin kontrol fixed (§8A r3, BELUM): KANDIDAT terminal `cfv-rotate` 5 detik linear infinite vs observasi rotasi tidak terverifikasi — build STATIS sesuai observasi + §11; §8A tetap BELUM, durasi tetap "tidak tercatat".
- Hover "VIEW MORE" (§8A r4, BELUM): tidak ada perubahan terlihat; hover kedua terblokir — dibangun tanpa efek gerak.
- Scroll-reveal (§8A r5, BELUM): tanpa mid-transition tertangkap — dibangun statis.
- Slider works kedua `[data-worksSlider]` (§11): interval 5 detik — slider lain, bukan carousel Works §8A r1, tidak dipakai di build.
- Satu gambar footer gagal load (§11): tidak teridentifikasi dari screenshot — tidak dibangun.
- Marquee footer 35/40 detik dan ikon loading 3,5 detik (§11): nilai terminal-only, tidak teramati — tidak dibangun.
- Teks terpotong (§12): "青葉市プラモデル…" dan "地域青年会議×ピカ「日本ウェルビーイング研究会議」が…" ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada stand-in / simulasi berdurasi di build ini.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman kedua.
