# Laporan Beda — Anchor Reserve Group (gabungan No. 521)

Perbandingan antara situs asli (laporan inspeksi batch 65) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load fade-in hero | Halaman hampir hitam, lalu merpati + teks muncul setelah ~5 detik | Fade-in CSS 1s (stand-in) | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 2 | Homepage | Hover merpati: crosshair + X-ray | Lingkaran crosshair oranye mengikuti kursor; area di bawahnya jadi merpati X-ray (tengkorak/kerangka) | Lensa bundar mengikuti mouse (JS nyata) berisi gambar kerangka sederhana di atas placeholder merpati | Tidak — foto X-ray asli tidak tersedia |
| 3 | Homepage | Marquee bawah | "Designed by studionelka.com" berulang; gerakan geser tidak terkonfirmasi | Teks berulang statis, bukan link | Tidak — gerakan BELUM TERAMATI; klik di situs asli tidak bernavigasi |
| 4 | Homepage | Scroll reveal + tanda burung melayang | Section muncul saat scroll; tanda burung kecil melayang di latar hitam | Reveal via IntersectionObserver 0.6s (stand-in); tanda burung kecil melayang pelan | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 5 | Homepage | Foto merpati | Foto merpati abu-abu besar di tengah hero | Placeholder berlabel "[GAMBAR]" + siluet sederhana | Tidak — foto asli tidak tersedia |
| 6 | Homepage | Panel evidence | Panel abu-abu terang: status subjek, suspicion index 0%, langkah 01–03, tombol "AWAITING EVIDENCE" abu-abu + "RESET" | Panel sama, dibangun statis; tombol "AWAITING EVIDENCE" abu-abu/nonaktif | Tidak — form statis sesuai laporan |
| 7 | Homepage | Cookie pill | Pil kecil kiri bawah: "We use cookies", "Allow all", "Manage", "Reject all" | Tidak ada di build | Tidak — banner cookie tidak pernah direplika (§12 saja) |
| 8 | Homepage | Frame error 403 | Error 403 di frame kecil di kaki halaman pada satu tampilan | Tidak dibangun | Tidak — hanya dicatat di §12 |
| 9 | Kedua | studionelka.com | Situs eksternal merah, headline "creating designs" / "that take" / "up" / "space" | Tidak dibangun | Tidak — situs eksternal, hanya didokumentasikan (§7) |
| 10 | Semua | Durasi animasi | Semua "tidak tercatat" (Anchor Reserve Group viewer.js; CSS situs-spesifik tidak ada) | Nilai stand-in load 1s / reveal 0.6s diungkap di §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto merpati asli dan foto X-ray: diganti placeholder + gambar kerangka sederhana; tidak ada foto asli di build.
- Gerakan marquee: tidak terkonfirmasi, jadi dibangun statis.
- Cookie pill dan frame 403: dicatat di §12 saja, tidak dibangun.
- Halaman studionelka.com: situs eksternal, tidak dibangun.
- Durasi animasi: asli "tidak tercatat"; build memakai nilai stand-in (load 1s, reveal 0.6s) yang diungkap di §11.
