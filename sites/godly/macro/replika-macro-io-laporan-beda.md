# Laporan Beda — Framehouse Systems (gabungan No. 400)

Perbandingan antara situs asli (laporan inspeksi batch 40 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner + header | "Framehouse Systems has been acquired by Brightroom! Read more details here" (tautan "here"); header "Framehouse Systems" / "Join Chatroom" / "About" / "Download" | Sama, verbatim; tautan data-dead | Tidak |
| 2 | Homepage | Hero | Wordmark "Framehouse Systems" sangat besar, "CHOOSE YOUR PLAYER", grafik tangan menunjuk putih, enam lingkaran pemain (Kory, Sade, Milli, Sage, Leo, "You") | Sama, verbatim; avatar berupa lingkaran placeholder netral berinisial nama; lingkaran "You" gelap berbintik; tangan menunjuk berupa grafik SVG putih, tampil sejak awal | Tidak |
| 3 | Homepage | Load fade-in | Seluruh hero memudar dari redup/gelap ke terang putih penuh; berulang saat reload; durasi tidak tercatat | Fade-in memakai animasi 2 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 4 | Homepage | Avatar bobbing | Enam avatar naik-turun gelombang lambat berselang-seling, kontinu; durasi tidak tercatat | Bobbing memakai animasi 3 detik per siklus sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 5 | Homepage | Tooltip hover | Hover avatar: terangkat sedikit + bubble tooltip muncul instan; "You" tanpa tooltip | Sama, verbatim; tooltip muncul instan saat hover; "You" tanpa tooltip | Tidak |
| 6 | Homepage | Hover header | Hover "About": latar pill gelap instan; hover "Download": tanpa perubahan | Hover "About" memberi latar pill gelap instan; "Download" tanpa perubahan | Tidak |
| 7 | Homepage | Scroll | Tidak ada gerakan; halaman satu viewport, tidak bergerak | Satu viewport, tidak ada scroll | Tidak |
| 8 | Homepage | Video | Elemen video dinonaktifkan ("Unable to play media"); tidak ada video terlihat | TIDAK ada elemen video di build | Tidak — bukan video |
| 9 | Homepage | Cookie banner | "🍪 This website uses gluten-free cookies…" + "No thanks" / "Got it"; dibiarkan tak tersentuh | TIDAK dibangun (hanya §12) | Tidak — banner tidak pernah direplika |
| 10 | About | Judul + paragraf | "What It Means To Be Framehouse Systems", paragraf verbatim; kalimat misi terpotong ([cut off]) | Sama, verbatim; kalimat misi TIDAK dilengkapi (hanya dicatat §12) | Tidak |
| 11 | About | Nilai-nilai | "Boundless Connection", "Authentic Self" lengkap; "Intentional Inclusion" dan "Unlock Imperfection" terpotong ([cut off]) | Dua nilai lengkap verbatim; dua yang terpotong hanya tampilkan potongan terlihatnya + penanda [terpotong], tanpa melengkapi | Tidak |
| 12 | About | Framehouse Systems Humans | 11 nama terlihat (Ankith s.d. Deya); baris pertama grid terpotong sebagian — nama di atasnya mungkin ada | Sama, 11 nama verbatim; tidak ada nama tambahan yang dikarang | Tidak |
| 13 | About | Floofers / pendukung / Backed By | "Framehouse Systems Floofers", "Pets of Framehouse Systems"; 9 pendukung pertama; "Backed By" FIRSTPOINT, "_u", GENERIC CATALYST, nextvista, Quince, QRF | Sama, verbatim; logo pendukung berupa teks/nama | Tidak |
| 14 | About | CTA + footer | "Ready To Quit Your Job?", "COME KICK IT"; footer "Framehouse Systems", "© 2021 Framehouse Labs Inc.", "Privacy Policy", "\|", "Cookies" | Sama, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero fade-in saat load: tidak ada animasi/keyframes fade-in hero di CSS situs (utilitas `.transition-opacity` 150ms tidak terbukti terpasang pada hero). Build memakai animasi 2 detik sebagai stand-in simulasi; §8A #1 tetap "tidak tercatat".
- Bobbing avatar: tidak ada animasi CSS pada elemen avatar di situs; `animated-video-frame` + `magicPath` 2,5 detik tidak ada di HTML homepage (CSS mati). Build memakai animasi 3 detik per siklus sebagai stand-in simulasi; §8A #2 tetap "tidak tercatat".
- Tangan penunjuk memakai `animate-bounce` = `bounce` 1000ms/siklus di CSS — itu TANGAN, bukan avatar; hanya tercatat di section INSPEKSI TERMINAL, bukan durasi bobbing avatar.
- Foto avatar asli tidak bisa dipakai di file mandiri — build memakai lingkaran placeholder netral berinisial nama.
- Grafik tangan menunjuk tidak terlihat di tangkapan layar pertama (fade-in vs pasca-interaksi tidak dapat ditentukan) — build menampilkannya sejak awal; status kemunculan dicatat di §12.
- Banner cookie tidak pernah direplika di build (teks hanya §12).
- Kalimat misi dan dua nilai yang terpotong di halaman About tidak dilengkapi; nama tim di atas 11 nama yang terlihat tidak dikarang.
- Footer "© 2021 Framehouse Labs Inc." ditulis persis seperti yang tampil, meskipun tahunnya 2021.
