# Laporan Beda — MetricFlow (gabungan No. 727)

Perbandingan antara situs asli (laporan inspeksi batch 106) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kolase foto + "future" | Foto dan kata bergeser saat scroll | Kolase dibangun; pergeseran mengikuti posisi scroll (stand-in scroll-driven tanpa angka, §11) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat |
| 2 | Homepage | Chart fill | Fill lime-yellow naik dan copy berubah saat scroll ("The world's demand…" → "Innovation is…") | Kartu chart dibangun; tinggi fill mengikuti posisi scroll dan copy berganti (stand-in scroll-driven tanpa angka, §11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat |
| 3 | Homepage | Rotasi kata | "Affordable" → "+Reliable" → "+Clean", foto berubah tiap keadaan | Kata berotasi dengan stand-in 3 detik/kata dan foto placeholder berganti (§11) | Tidak — §8A r3 Terverifikasi, durasi tidak tercatat; 3 detik/kata adalah stand-in, bukan nilai terukur |
| 4 | Homepage | Slide sektor | Manufacturing → Electricity → Agriculture, dot terisi bertambah | Tiga slide dibangun; slide berganti mengikuti posisi scroll (stand-in scroll-driven tanpa angka, §11) | Tidak — §8A r4 Terverifikasi, durasi tidak tercatat |
| 5 | Homepage | Logo/wordmark terang↔gelap | Berubah terang/gelap mengikuti section (scroll-spy state change) | Logo berubah terang/gelap seketika mengikuti section (stand-in instant tanpa angka, §11) | Tidak — §8A r5 Terverifikasi, durasi tidak tercatat |
| 6 | Homepage | Foto hero | Tidak ada perubahan antara load pertama dan kedua | Foto hero statis sebagai label placeholder | Tidak — §8A r6 BELUM |
| 7 | Homepage | Hover panel footer | Panel terisi lime-yellow, teks/panah hitam — instant colour swap | Hover sebagai swap warna seketika, tanpa transition | Tidak — §8A r7 BELUM; terminal: tidak ada aturan :hover untuk panel nav footer |
| 8 | Homepage | Section lain | "THE OPPORTUNITY AHEAD" / "51k TWh / in 2050" / "27k TWh / in 2024" / kutipan Warren Holt / "Superior performance is our north star…" / "Green Premiums" / "-$" / newsletter "No Noise. / Just Breakthroughs." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Slide Transportation/Building + section antara Agriculture dan newsletter | Tidak tertangkap di screenshot | Tidak dibangun | Tidak — §11, tidak teramati |
| 10 | Halaman kedua /portfolio | Kartu perusahaan | "31.07" / "62K" / "sealwave" / "SKYFLUX" / "WINDSPOOL" + "Filter" + judul "Portfolio" | Dibangun sebagai view kedua di file yang sama (klik "Portfolio" di footer); baris kedua kartu tidak dibangun (terpotong di observasi) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kolase (§8A baris 1, Terverifikasi): durasi tidak tercatat dari observasi maupun terminal (tidak ada aturan animation/transition pada elemen kolase; JS-driven). Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Chart fill (§8A baris 2, Terverifikasi): durasi tidak tercatat (kata "chart" 0× di CSS; JS-driven dari progres scroll). Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Rotasi kata (§8A baris 3, Terverifikasi): durasi tidak tercatat (tidak ada aturan rotate/translate untuk headline kata di CSS; JS-driven). Stand-in build 3 detik/kata hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Slide sektor (§8A baris 4, Terverifikasi): durasi tidak tercatat (kata "sector" 0× di CSS; JS-driven). Stand-in build scroll-driven tanpa angka — §8A tetap "tidak tercatat".
- Logo terang↔gelap (§8A baris 5, Terverifikasi): durasi tidak tercatat (tidak ada aturan transition yang terpetakan ke logo). Stand-in build instant tanpa angka — §8A tetap "tidak tercatat".
- Slide Transportation/Building + section antara Agriculture dan newsletter (§11): tidak tertangkap di screenshot — tidak dikutip dan tidak dibangun.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
