# Laporan Beda — Folio System East (gabungan No. 878)

Perbandingan antara situs asli (laporan inspeksi batch 136) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro splash | Serif raksasa "Folio System East" + baris italic "Los Angeles-based creative / whose work bridges cultural strategy," + bentuk gambar blur; hanya load pertama; reload langsung ke section foto, tidak bisa scroll kembali | Intro dibangun sebagai view pertama dengan tombol "Enter →" ke konten utama | Tidak — §8A r1 BELUM (splash/loader-type); perilaku "tidak bisa kembali" tidak direplika sebagai penguncian; §11 |
| 2 | Homepage | Panel About | Hover "About": panel terbuka di kanan dengan teks Olivia Lopez + "Los Angeles / @foliosystemeast / @foliosystemeast", sisa halaman memudar jadi wash pucat; hover "Contact": panel menutup, "Contact" serif italic tebal | Panel tersembunyi muncul saat hover/klik "About" (teks verbatim), halaman memudar; klik "Contact" menutup panel; muncul instan | Tidak — §8A r3 BELUM (instant swap); konflik: terminal mengukur blur .3s / y 1s / opacity .15s delay .85s — nilai itu terminal-only, bukan fill; §11 |
| 3 | Homepage | Menu chapter | Hover kotak "I. Studio" menampilkan menu 2×2: "I. Studio", "II. Photography", "III. Editorial", "IV. Interior" | Menu 2×2 muncul saat hover kotak chapter; "II. Photography" membuka view Photography | Tidak — §8A r4 BELUM (instant swap); kandidat terminal jeda tutup 500 ms, flex .4s — bukan fill |
| 4 | Homepage | Teks body saat scroll | Teks semi-transparan di beberapa posisi scroll; header tengah menumpuk satu baris teks body di satu posisi | Teks tampil opacity penuh yang konsisten; tidak ada fade scroll | Tidak — §8A r2 BELUM, scroll-driven (tanpa nilai waktu); §11 |
| 5 | Homepage | Press clipping | "DRINK HERE / Folio System East / In Silver Lake, Los Angeles, a Wine Bar and Cafe That Showcases Local Design Talent" — teks clipping menulis "Barn Seco" | Dibangun verbatim, termasuk "Barn Seco" | Tidak — §11; situs di tempat lain menulis "Seco", keduanya verbatim |
| 6 | Homepage | Teks Seco | "FIG 1. Seco is a case study in layered references—…" / "FIG 1. Personal memory was the blueprint for Seco." / "FIG 2. The material selections for Seco…" / "Seco represents the full 360 degree scope…" | Dibangun apa adanya; "Seco" (bukan "Barn Seco") di luar clipping | Tidak |
| 7 | Homepage | Kalimat terpotong | "Every design choice considered age and warmth, opting for materials that looked as though they had t" (terpotong di tepi) | Ditampilkan apa adanya, tidak dilengkapi | Tidak — §11 |
| 8 | Homepage | Region video player | Gambar diam, tanpa gerak video | Tidak dibangun sebagai video; tidak diberi placeholder berlabel karangan | Tidak — §8A r5 BELUM; tidak ada elemen video di homepage |
| 9 | Homepage | Footer | Monogram "OL" raksasa dengan "Studio" di dalam O; "I. Studio, II. Photography, III. Editorial, IV. Interior"; "Folio System East, Email, Instagram, / Folio System East — All Rights Reserved © 2026"; "Website by OB.Studio" | Dibangun apa adanya | Tidak |
| 10 | Photography (halaman kedua) | View atas | Hanya foto (ruang makan furnitur kayu + bunga; sofa kulit cokelat; rak piring/gelas/keramik/panci tembaga); tanpa heading; header "II. Photography" kiri atas | View Photography dibangun: tiga placeholder [GAMBAR] berlabel, tanpa heading; header "II. Photography" | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Intro sekali-per-sesi (§8A baris 1, BELUM): situs asli melewati intro di reload (sessionStorage intro_played) dan intro tidak bisa di-scroll kembali — build satu file menampilkan intro sebagai view pertama yang bisa dibuka kembali; tidak dikunci. Kandidat terminal (baris .6s stagger .1s start .8s; logo 1s; keluar blur .3s + jeda 1000 ms) bukan fill.
- Teks fading scroll (§8A baris 2, BELUM): opacity ditentukan posisi scroll (Lenis; tanpa nilai waktu) — build memakai opacity penuh konsisten.
- Panel About (§8A baris 3, BELUM): observasi instant swap — build instan. Konflik: terminal mengukur blur .3s linear, y 1s, opacity .15s delay .85s — terminal-only, bukan fill.
- Chapter menu (§8A baris 4, BELUM): observasi instant swap — build muncul saat hover tanpa durasi. Kandidat terminal (jeda tutup 500 ms; flex .4s) pemetaan belum 100% pasti — bukan fill.
- Region video player (§8A baris 5, BELUM): tidak ada elemen video di homepage — tidak dibangun sebagai video.
- Teks semi-transparan / header menumpuk teks body: keadaan scroll situs asli, dicatat §11, tidak dibangun sebagai cacat.
- Tidak ada stand-in berdurasi di build; semua durasi §8A "tidak tercatat".
