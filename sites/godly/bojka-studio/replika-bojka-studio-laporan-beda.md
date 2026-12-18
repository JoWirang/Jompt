# Laporan Beda — Index Weekly Digital (gabungan No. 783)

Perbandingan antara situs asli (laporan inspeksi batch 117) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Wordmark raksasa terpotong (cropped) "Index Weekly Digital" di atas hijau terang + "Perfektní viditelnost v jakékoliv situaci." + "Vytváříme kreativní řešení a dáváme" / "je do strategických souvislostí." | Dibangun apa adanya; wordmark sangat besar (22vw, nowrap) dan terpotong (overflow tersembunyi) | Tidak |
| 2 | Homepage | Load awal | Halaman putih kosong beberapa detik di kedua load sebelum hero hijau muncul | Loader TIDAK dibangun — hero langsung tampil | Tidak — §11 spec |
| 3 | Homepage | Pita hitam | Pita hitam di bawah hero | Dibangun sebagai band hitam | Tidak |
| 4 | Homepage | Foto tablet | Foto full-bleed tablet + website kecantikan + kaktus + mug; teks di foto "XO BEAUTY" / "FOR YOUR DAILY BEAUTY" / "Routine" / "THE Adventure BEGINS" | Dibangun apa adanya; foto diganti placeholder berlabel dengan teks di foto dicatat di labelnya | Tidak |
| 5 | Homepage | Section "Ahoj!" | "Ahoj!" + teks dua kolom Ceko (baris atas dan tengah kalimat terpotong di screenshot) | Dibangun apa adanya; hanya fragmen yang terlihat yang dikutip, tidak dilengkapi | Tidak |
| 6 | Homepage | Foto camar + tepi sungai | Foto full-bleed burung camar di langit biru; foto tepi sungai | Dibangun apa adanya; foto diganti placeholder berlabel | Tidak |
| 7 | Homepage | Footer oranye | "Najděte s námi" / "správný směr" / "pro svoji značku." / "Těšíme se na" / "začátek nové" / "spolupráce." + pill "hello@indexweeklydigital.example" / "Facebook" / "Instagram" / "Nahoru" + "© 2012—2020 Index Weekly Digital" / "All Rights Reserved" | Dibangun apa adanya; pill sebagai tautan/span hitam | Tidak |
| 8 | Homepage | Navigasi bawah fixed | "Projekty" / "Studio" / "Proces" / "Kontakt" / "ENG" (putih, fixed); hover ganti oranye-merah terang | Dibangun sebagai bilah fixed; "Projekty" membuka view kedua; hover ganti warna oranye-merah (colour swap, tanpa gerak) | Tidak |
| 9 | Homepage | Hover pill footer | Tidak sempat di-hover (halaman lompat ke atas) | Tidak ada efek hover pill yang diasumsikan | Tidak — §11 spec |
| 10 | /projekty/ | Projekty | "Index Weekly Digital" + "Každý z dokončených projektů je pro nás radostí, chloubou, vizitkou. Proklikejte se výsledky naší práce. A také odvahy a důvěry našich klientů, za které jim velmi děkujeme." + "Projekty" (oranye, aktif) + "XO BEAUTY" (proyek pertama, foto tablet yang sama) | Dibangun sebagai view terpisah di file yang sama; foto diganti placeholder berlabel | Tidak |
| 11 | Homepage | Animasi §8A | r1 render lambat BELUM, r2 hover nav BELUM, r3 pill footer BELUM, r4 scroll BELUM — durasi "tidak tercatat" | Statis kecuali colour swap hover nav; tidak ada gerak yang dibangun | Tidak — §8A 0/4, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Loader / halaman putih kosong saat load — tidak dibangun (aturan drafting); hanya dicatat di §11 spec.
- Foto full-bleed (tablet, camar, tepi sungai) — diganti placeholder berlabel "[GAMBAR — foto …]".
- Teks section intro yang terpotong di tepi screenshot — tidak dilengkapi.
- Efek hover pill footer — tidak teramati; tidak diasumsikan.
- Nilai terminal (hover menu oranye-merah, tanpa durasi; `hasWidgetsWithVerticalOnscrollAnimation:false`; 0 kunci animation/transition di data halaman) — semua baris §8A BELUM, nilai tetap terminal-only, tidak dibangun sebagai gerak.
- §8A 0/4, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
