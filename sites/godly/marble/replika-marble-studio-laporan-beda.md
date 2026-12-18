# Laporan Beda — Vectora Plus (gabungan No. 399)

Perbandingan antara situs asli (laporan inspeksi batch 40 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Vectora Plus" / "ABOUT" / "COMPANIES" / "HOW IT WORKS" / "OPPORTUNITIES" / "CAREERS" / "COMMUNITY" / "APPLY →" di atas hitam | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | Headline "We partner with scientists, engineers and operators to build companies that slash emissions, remove carbon, and cool the planet." + bentuk 3D biru-ungu mengalir yang berubah bentuk/posisi terus-menerus, lambat | Headline sama, verbatim; bentuk berupa bentuk abstrak biru-ungu (CSS) yang berubah bentuk perlahan secara kontinu dengan animasi morph 12 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | Bagian founder | "Vectora Plus brings the right advice, at the right moment, to help you navigate the road to your first customers.", video founder (still frame, tidak diputar), "Adrian, Radiant’s co-founder, on his journey with Vectora Plus", "Hear Adrian’s full story", "Radiant (Company) — A new way to recycle textile waste." | Sama, verbatim; video berupa kotak still-frame netral + tombol data-dead, tanpa video | Tidak |
| 4 | Homepage | Portfolio / What is Vectora Plus? | "Our portfolio companies" + snapshot, "What is Vectora Plus?" + paragraf | Sama, verbatim | Tidak |
| 5 | Homepage | How it works | Empat langkah verbatim ("Join the program", "Build your venture", "Raise your seed round", "Launch & scale") | Sama, verbatim | Tidak |
| 6 | Homepage | Community | "Our community", dua kutipan; kutipan kedua tanpa nama pembicara yang terlihat | Sama, verbatim; kutipan kedua tanpa nama | Tidak |
| 7 | Homepage | Why Vectora Plus? / CTA | Empat poin ("Focus", "Science", "Funding", "Network"), "Ready to Work on the Biggest Problem of all Time?" + "APPLY NOW →" | Sama, verbatim | Tidak |
| 8 | Homepage | Newsletter | "SIGN UP TO OUR NEWSLETTER:", placeholder "hello@vectoraplus.example", tombol panah, checkbox "I accept the privacy & terms", penanda "*" | Sama, verbatim; form data-dead | Tidak |
| 9 | Homepage | Footer | "HANGAR 9, 5 Quay Lane, 10200 Valmarin, Northmere", "Privacy & Terms", "©2026Vectora" (tanpa spasi), "Made by Numbra" | Sama, verbatim | Tidak |
| 10 | Homepage | Scroll fade-in | Judul/teks bagian memudar dari redup ke terang saat masuk viewport; durasi tidak tercatat | Fade-in scroll memakai transisi 500ms sebagai stand-in simulasi (nilai transisi opacity generik CSS) | Tidak — lihat "Yang tidak bisa direplika" |
| 11 | Homepage | Hover nav | Hover ABOUT / COMPANIES / APPLY: tanpa perubahan terlihat | Tidak ada efek hover di build | Tidak — tanpa perubahan terlihat |
| 12 | Homepage | Pop-up | "NEW VENTURES!" menempel di kiri atas, menutupi sisi kiri tiap bagian, muncul lagi setelah reload | TIDAK dibangun (hanya §12) | Tidak — pop-up tidak pernah direplika |
| 13 | Companies | Daftar perusahaan | Aerolume, Vela Hydrogen, Recover Metals (deskripsi + tag "ENERGY INDUSTRY"/"SEED"); "Stealth" — deskripsi tidak terlihat (tertutup header) | Sama, verbatim; "Stealth" hanya nama, tanpa deskripsi | Tidak |
| 14 | Companies | CTA + newsletter + footer | Bagian ungu-biru "Ready to Work on the Biggest Problem of all Time?" + "APPLY NOW →", newsletter, footer | Sama, verbatim | Tidak |
| 15 | Semua | Cookie banner | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Bentuk 3D hero asli digerakkan JS (bukan CSS): hanya ada 2 keyframes di seluruh bundle CSS (marquee + spinner), keduanya bukan bentuk hero; tidak ada durasi siklus yang terukur. Build memakai morph CSS 12 detik sebagai stand-in simulasi; §8A #1 tetap "tidak tercatat".
- Fade-in scroll: terlalu banyak kandidat generik 500ms di CSS, tidak ada yang terikat spesifik ke fade-in section — build memakai 500ms sebagai stand-in simulasi; §8A #2 tetap "tidak tercatat".
- Marquee 25 detik (`g_F`) dan spinner 0,7 detik (`v_bT`) ada di bundle tetapi bukan bentuk hero (class marquee 0× di HTML homepage) — hanya tercatat di section INSPEKSI TERMINAL, tidak di build.
- Fade-in hero saat load (opacity 2000ms, delay 300/400/500ms) terukur di CSS tetapi bukan animasi scroll §8A #2 — hanya tercatat di section INSPEKSI TERMINAL.
- H1 statis di HTML curl ("Solve Hard Climate Problems") berbeda dari headline yang dibaca laporan observasi — teks laporan dipakai; varian curl tidak dipakai untuk mengoreksi laporan, hanya dicatat di §12.
- Pop-up "NEW VENTURES!" tidak pernah direplika di build (teks hanya §12).
- Video founder tidak diputar saat observasi — build hanya kotak still-frame, tanpa video.
- Deskripsi "Stealth" dan nama pembicara kutipan kedua tidak terlihat — tidak dikarang.
