# Laporan Beda — Rule & Space One (gabungan No. 782)

Perbandingan antara situs asli (laporan inspeksi batch 117) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Wordmark melingkar "Rule & Space One" kiri atas; navigasi "Work" / "About" / "Contact" / "Shop" kanan atas | Dibangun apa adanya; "About" membuka view kedua | Tidak |
| 2 | Homepage | Hero | "WE [horse graphic] HELP NEW & EXISTING BRANDS STAY → AHEAD *" + "Rule & Space One is an innovative creative studio that specializes in branding, packaging, and illustration" | Dibangun apa adanya; grafik kuda diganti penanda "[grafik kuda]" di dalam headline | Tidak |
| 3 | Homepage | Project grid | 31 proyek dengan nama + tagline (urutan load pertama); urutan berbeda antar load (mis. Suffolk Punch kedua setelah reload) | Dibangun 31 kartu dalam urutan load pertama; foto diganti placeholder berlabel | Tidak — urutan load pertama, lihat §11 spec |
| 4 | Homepage | Gambar paruh bawah | Beberapa gambar paruh bawah tetap hitam/kosong saat scroll (masih loading), teks nama/tagline tetap terlihat | Placeholder berlabel "[GAMBAR — hitam/kosong saat scroll: nama proyek]" untuk tile paruh bawah (dari Wonder Water sampai Zaxby's) | Tidak — placeholder berlabel + §11 |
| 5 | Homepage | Typo | "Infinetely Recycable" [sic] pada Wonder Water | Dikutip verbatim di build | Tidak |
| 6 | Homepage | In-image text | "OLIPOP" / "Vintage Cola" / "Cherry Vanilla" / "Strawberry Vanilla" / "Ginger Lemon" / "SUFFOLK PUNCH" / "CALIFORNIA NATURALS" / "JAPANESE BARBECUE SAUCE" / "BON & VIV" / "SPIKED SELTZER" / "PRICKLY PEAR" / "VISTA" / "GIN" / "ORANGE BELT" / "CHIHUAHUAN" / "DESERT SOTOL" | Teks di dalam foto — tidak dibangun terpisah; foto diganti placeholder | Tidak — teks di dalam gambar |
| 7 | Homepage | Footer | "© Rule & Space One 2026" / "Follow Us" | Dibangun apa adanya | Tidak |
| 8 | /about | About | "WE USE — DESIGN TO MOVE IDEAS FASTER → FORWARD" / "Who We Are" / "A fast and efficient duo working together since 2018" / "Kenny Coil and Marc Berenguer broke free from the agency life to establish their own studio so they could work on what really" [terpotong di lipatan] | Dibangun sebagai view terpisah di file yang sama; kalimat terakhir dibangun sebatas bagian yang terlihat, tidak dilengkapi | Tidak |
| 9 | Homepage | Animasi §8A | r1 hover nav BELUM, r2 scroll BELUM, r3 entrance/fade/parallax BELUM — durasi "tidak tercatat" | Statis; tidak ada gerak yang dibangun | Tidak — §8A 0/3, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Foto proyek (kemasan/papan) — diganti placeholder berlabel "[GAMBAR — nama proyek]"; tile paruh bawah diganti placeholder "[GAMBAR — hitam/kosong saat scroll: …]" sesuai observasi.
- Grafik kuda berlari, panah, dan bintang di hero — diganti penanda teks di dalam headline.
- Kalimat About setelah "work on what really" — terpotong di tepi screenshot; tidak dilengkapi.
- Nilai terminal (nav abu-abu ke putih transisi 0,4 detik; zoom grid scale 1,1 / 400 ms; variabel global fade 0,4 detik + delay 0,6 detik) — semua baris §8A BELUM, nilai tetap terminal-only, tidak dibangun sebagai gerak.
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
