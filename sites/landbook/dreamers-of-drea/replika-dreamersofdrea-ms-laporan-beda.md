# Laporan Beda — Arjun Mehta Group (gabungan No. 768)

Perbandingan antara situs asli (laporan inspeksi batch 114) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo cincin hitam-lime di kiri atas, tombol pil hitam "Contact Us" di kanan atas | Dibangun apa adanya; logo diganti placeholder berlabel "[GAMBAR — logo cincin hitam-lime]"; header statis sesuai CSS terukur (lihat baris 9) | Tidak |
| 2 | Homepage | Hero | "Hi, we're Berliners." besar + "We design and build stuff for nice humans."; kata headline berubah Berliners↔Anarchists di kunjungan berikutnya, tanpa transisi | Dibangun statis "Hi, we're Berliners." (kata awal); tanpa rotasi kata | Tidak — §8A r4 BELUM, interval rotasi "tidak tercatat" |
| 3 | Homepage | Baris kartu proyek | Baris horizontal kartu warna-warni; kartu bergeser sideways saat scroll (Terverifikasi) | Dibangun: 13 kartu + duplikat untuk loop; animasi translateX -50%, 100 detik per arah, linear, loop alternate, pause saat hover — sesuai nilai terukur anime.js | Tidak — §8A r2 Terverifikasi, fill diterapkan |
| 4 | Homepage | Kartu Intrava | Hover 2×: kartu miring/terangkat + bayangan (datar sebelum hover, miring sesudah) | Dibangun: tilt mengikuti mouse (maks ±0,25°, perspective 160px, throttle tiap 10 event mousemove), transition 0,6 detik cubic-bezier(0.5, 0.05, 0.1, 0.3) + delay 0,05 detik, hover scale 1.1 + bayangan | Tidak — §8A r3 Terverifikasi, fill diterapkan |
| 5 | Homepage | Kartu proyek lain | Nama + tagline verbatim (Reasonal, Robot, Greps*, Onefootball, Atlantic Labs, Lendonomy, Koko & Clay, Pongcrunch, Epicenter, Emflux, Strive, Chorus) | Dibangun apa adanya; gambar kartu diganti placeholder berlabel "[GAMBAR — kartu proyek …]" | Tidak |
| 6 | Homepage | Bagian hitam | "We aim at positive impact and effective change." + Health / Science / Fintech / Sustainable (teks keyakinan verbatim, termasuk typo "phisically") | Dibangun apa adanya; teks "#savethepla" dibangun hanya sampai bagian yang terlihat, tanpa penanda terpotong | Tidak |
| 7 | Homepage | Bagian putih | "Young and a bit weird, but we know what we're doing." / "Our power lies in numbers and flexibility." / "Being a network of freelancers, we can cover lots of areas of expertise. Just let us know what you n[terpotong]" | Dibangun apa adanya; kalimat terakhir hanya sampai bagian yang terlihat ("…what you n"), tanpa penanda terpotong | Tidak |
| 8 | Homepage | Grid layanan | Grid hijau-lime pucat, 21 layanan + "Ermagherd?" | Dibangun apa adanya, lengkap 21 layanan + "Ermagherd?" | Tidak |
| 9 | Homepage | Header saat scroll | Observasi: tombol "Contact Us" dan logo tetap di atas saat scroll | Build memakai header statis sesuai CSS terukur terminal (tidak ada position sticky/fixed di 733 rules inline) | Tidak — kontradiksi dicatat dua arah di §11 spec, tidak direkonsiliasi |
| 10 | Homepage | Loading ring | Cincin hitam-lime besar di tengah halaman putih di load pertama dan reload; homepage muncul setelah 30 detik | TIDAK dibangun (tidak ada markup loader di terminal; preseden 606/608/616) | Tidak — §8A r1 BELUM, "tidak tercatat" |
| 11 | Homepage | Hover Contact Us | Di-hover 2×, tidak ada perubahan terlihat | Tanpa efek hover | Tidak |
| 12 | /work/intrava | Halaman Intrava | "Make better decisions. Faster." / "We are supporting Intrava with Branding, Webdesign, Animation and Development." / "Dribbble Shots"; 2 dari 3 area gambar masih kosong putih | Dibangun sebagai view terpisah di file yang sama (klik kartu "Intrava" beralih ke view ini); 1 area gambar placeholder berlabel, 2 area kotak putih kosong berlabel "[GAMBAR — area gambar masih kosong putih di situs asli]" | Tidak |
| 13 | Homepage | Cookie / banner / pop-up | Tidak ada yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loading ring — tidak ada markup/nilai loader di file terminal; tunggu 30 detik di observasi tidak terjelaskan dari file terminal. Loader TIDAK dibangun (preseden 606/608/616); §8A r1 BELUM, "tidak tercatat".
- Rotasi kata headline — daftar 7 kata ada di JS (Arjun Mehta Group, Anarchists, Rebels, Good Girls, Behind You, Berliners, Dorks), tapi interval rotasi tidak ditemukan di file JS homepage yang terunduh. Build statis "Berliners"; §8A r4 BELUM, "tidak tercatat".
- Header sticky — observasi mencatat header tetap di atas saat scroll, tetapi CSS terukur terminal menunjukkan tidak ada `position:sticky/fixed` di CSS inline homepage. Build mengikuti CSS terukur; kontradiksi dicatat dua arah di §11 spec.
- Bayangan hover kartu — nilai terukur `box-shadow:0 6px 30px 0 rgba(0,0,0,0.5)`; build memakai bayangan warna bernama (tanpa rgba, sesuai aturan build) sebagai pendekatan.
- §8A 2/5 Terverifikasi (r2, r3 — fill diterapkan dari terminal); r1/r4/r5 BELUM, durasi "tidak tercatat". Stand-in lama r2 ("scroll-driven tanpa angka") dan r3 ("tilt 0,6 detik") diganti nilai terukur; tidak ada stand-in tersisa.
