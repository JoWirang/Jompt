# Laporan Beda — PixelDrift Prime (gabungan No. 563)

Perbandingan antara situs asli (laporan inspeksi batch 73) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loading graphic + persentase | Kado biru + pita kuning di atas persentase live "51%" lalu "100%" | Kado biru + pita kuning dibangun sebagai layar start; angka persentase tidak ditampilkan sebagai counter live | Tidak — persentase adalah indikator loading, bukan counter live (§8A BELUM TERAMATI) |
| 2 | Homepage | Intro drag — tangan hijau tarik kado | Tangan tarik kado pelan ke kanan-bawah dengan tali merah, kado miring; setelah >20 detik masih di tepi kanan, tidak pernah keluar layar | Kado + tangan hijau bergerak pelan ke kanan-bawah lewat JS dan berhenti di tepi kanan; tanpa durasi (durasi "tidak tercatat" di §8A) | Tidak — gerakan Terverifikasi tanpa durasi terukur |
| 3 | Homepage | Reload — loading + intro berulang | Dua tangan hijau menggantung dari atas pada "100%", lalu intro yang sama berulang | Tidak direplika sebagai keadaan terpisah; build menampilkan layar start dengan intro drag | Tidak — reload adalah pengulangan, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 4 | Homepage | Hover 2× — tengah halaman dan kado | Tidak ada perubahan terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 5 | Homepage | Scroll | Halaman tidak bergerak | Halaman tidak bisa di-scroll (overflow hidden) | Tidak — sesuai observasi |
| 6 | Homepage | Klik "Start" 2× + klik kado | Klik tertutup canvas, tidak terjadi apa-apa; game tidak masuk | Tidak ada tombol "Start" dan klik kado tidak melakukan apa-apa | Tidak — tombol tidak pernah terlihat (§12), game tidak masuk (§12) |
| 7 | Homepage | Headline "Ho Oh No!" | Huruf putih membulat playful, besar dan miring | Dibangun sebagai teks dari screenshot | Tidak — huruf asli adalah Lottie/gambar; dibangun sebagai teks sesuai catatan §11 |
| 8 | Homepage | Subtitle | "PixelDrift Prime has taken all the gifts! Can you get them back?" | Dibangun verbatim | Tidak |
| 9 | Homepage | Kado, tangan, tali | Kado biru + pita kuning, tangan mitten hijau, tali merah | Dibangun sebagai bentuk CSS (stand-in) | Tidak — animasi Lottie asli tidak tersedia sebagai aset |
| 10 | Halaman kedua | pixeldriftprime.example (eksternal) | "Design & Technology", "CREATIVE PARTNER", "WE CRAFT DIGITAL PRODUCTS AND BRANDS", nav WORK / SERVICES / CULTURE / JOURNAL / AI / CONTACT | Tidak dibangun; hanya didokumentasikan di §9 | Tidak — halaman kedua eksternal |
| 11 | Halaman kedua | Panel cookie | "HEJ! WE USE ANALYTIC COOKIES TO MEASURE OUR WEBSITE ACTIVITY. PRIVACY POLICY →" dengan "REJECT" dan "ACCEPT" | Tidak ada di build | Tidak — panel cookie tidak pernah dibangun (§12) |
| 12 | Semua | Cookie / pop-up / chat widget | Tidak ada cookie notice di situs ini | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Tombol "Start": tidak pernah terlihat di screenshot mana pun — tidak dibangun (§12).
- Game-nya: tidak pernah masuk — tidak dibangun (§12).
- Keadaan suara (sound state): tidak teramati.
- Animasi Lottie intro drag: durasi tarikan tidak terukur dari terminal (intro-arm-enter terdefinisi tapi tidak terpakai; `.Intro-lottieAnimation` 1000ms tidak cocok dengan >20 detik teramati) — build menggerakkan kado pelan lewat JS tanpa durasi, sesuai §8A Terverifikasi "tidak tercatat".
- Persentase loading: indikator loading, bukan counter live — tidak ditampilkan sebagai counter di build.
- Halaman kedua pixeldriftprime.example adalah situs eksternal — didokumentasikan saja, tidak dibangun.
