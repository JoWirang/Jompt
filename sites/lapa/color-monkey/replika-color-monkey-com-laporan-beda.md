# Laporan Beda — Rule & Space 42 (gabungan No. 422)

Perbandingan antara situs asli (laporan inspeksi batch 45 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Ticker | Bar oranye di paling atas, teks bergeser horizontal; teks persis tidak terbaca karena bergerak; "hello@rulespace42.example" terkonfirmasi berulang di ticker | Bar oranye dengan "hello@rulespace42.example" berulang, bergeser horizontal (animasi 20 detik per siklus sebagai stand-in simulasi — nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 2 | Homepage | Header | Header hitam, email "hello@rulespace42.example" ("COLOR" dalam huruf pelangi) di kiri, "NL EN FR" + "MENU +" di kanan | Sama, verbatim; "COLOR" diberi warna oranye; tidak ada menu terbuka | Tidak |
| 3 | Homepage | Hero | Tiga foto besar sepeda balap yang dicat berdampingan di atas latar gelap, logo tulisan tangan "Rule & Space 42" di tengah atas, tombol "SPUITEN" / "BEKIJK PROJECTEN" | Sama, verbatim; foto berupa blok placeholder netral berlabel; logo berupa teks gaya tulisan tangan generik | Tidak |
| 4 | Homepage | Load | Layar hitam hanya dengan ticker di atas, lalu setelah ~4 detik hero muncul; reload sama | Hero muncul setelah jeda singkat (layar hitam dengan ticker saja) — meniru keterlambatan muat; jeda itu BUKAN durasi animasi, §8A #1 tetap "tidak tercatat" | Tidak |
| 5 | Homepage | KUNST OP WIELEN | "KUNST OP WIELEN" + paragraf verbatim [terpotong] | Sama, verbatim + penanda [terpotong]; tidak dilengkapi | Tidak |
| 6 | Homepage | Layanan | Strip kata "DESIGN", "SPUITEN", "POLIJSTEN", "ASSEMBLEREN" | Sama, verbatim | Tidak |
| 7 | Homepage | Proses | Bagian proses; laporan menyebutnya "HET PROCES", HTML yang terkonfirmasi berbunyi "HOE HET WERKT" (tautan /proces) | Heading "HOE HET WERKT" — sesuai HTML terkonfirmasi; "HET PROCES" hanya §12 | Tidak |
| 8 | Homepage | OVER ONS | "OVER ONS" (isi teks tidak dikutip verbatim) | Heading saja, tanpa isi yang dikarang | Tidak — jangan dikarang |
| 9 | Homepage | Review | "★★★★★", "DANKZIJ JULLIE ZIET MIJN FIETS ER ONGELOOFLIJK UIT!" | Sama, verbatim | Tidak |
| 10 | Homepage | Pelanggan + FAQ | "WAT ONZE KLANTEN ZEGGEN", "VEELGESTELDE VRAGEN" (jawaban FAQ [terpotong]) | Heading saja, tanpa jawaban yang dikarang | Tidak — jangan dikarang |
| 11 | Homepage | Kontak | "START JOUW PROJECT", tombol "NEEM CONTACT OP" | Sama, verbatim | Tidak |
| 12 | Homepage | Scroll reveal | Foto proyek + heading fade/slide in saat masuk viewport; durasi tidak tercatat | Reveal opacity + transform 600ms ease-out sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 13 | Homepage | Hover tombol | Hover "SPUITEN"/"BEKIJK PROJECTEN": tidak ada perubahan terlihat | Tidak ada perubahan terlihat | Tidak |
| 14 | Homepage | Cookie banner | "Wij gebruiken cookies", "AANPASSEN", "WEIGEREN", "ACCEPTEREN" (kanan bawah, muncul kembali saat reload) | TIDAK dibangun (hanya §12) | Tidak — banner tidak pernah direplika |
| 15 | Projecten | Grid | Grid tiga kolom foto sepeda besar; tile yang di-hover terang, tile lain meredup; caption besar di bawah tile yang di-hover | Grid tiga kolom tile placeholder; hover membuat tile terang dan tile lain meredup secara instan (tanpa transisi) | Tidak |
| 16 | Projecten | Judul tile | "KOM OP TEGEN KANKER – GEERT DE VLIEGER" (satu-satunya judul yang terkonfirmasi); judul tile lain hanya muncul saat hover | Caption "KOM OP TEGEN KANKER – GEERT DE VLIEGER"; tile lain tanpa judul yang dikarang | Tidak |
| 17 | Footer | Footer hitam | "Rule & Space 42" (logo), "Spuiten", "Projecten", "Over ons", "Contact", "Paleizenstraat 153", "B-1030 Schaarbeek", "Brussel", "hello@rulespace42.example", "+32 475 29 70 33", "BTW BE 0757.727.347", "© Rule & Space 42 — All rights reserved" | Sama, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ticker oranye: tidak ada keyframes/durasi ticker di CSS situs (gerakan digerakkan JS/GSAP); build memakai animasi geser 20 detik per siklus sebagai stand-in simulasi; §8A #2 tetap "tidak tercatat".
- Scroll reveal: tidak ada animasi scroll-reveal di CSS situs (kemungkinan digerakkan GSAP ScrollTrigger); build memakai transisi 600ms ease-out sebagai stand-in simulasi; §8A #3 tetap "tidak tercatat".
- Layar hitam ~4 detik saat load adalah keterlambatan muat, bukan animasi — §8A #1 tetap "tidak tercatat"; build hanya meniru jeda tampilnya hero.
- Foto-foto sepeda asli tidak bisa dipakai di file mandiri — build memakai blok placeholder netral berlabel.
- Nama bagian "HET PROCES" tidak ada di HTML (0 hasil); build memakai "HOE HET WERKT" yang terkonfirmasi; "HET PROCES" hanya §12.
- Overlay menu tidak dibuka saat observasi (MENU hanya di-hover) — tidak ada menu terbuka yang dibangun.
- Teks ticker persis tidak terbaca (bergerak) — hanya "hello@rulespace42.example" yang terkonfirmasi sebagai isi ticker yang dipakai di build; teks lain tidak dikarang.
- Paragraf panjang dan jawaban FAQ [terpotong] — tidak dilengkapi; isi "HOE HET WERKT" dan "OVER ONS" tidak dikutip verbatim — tidak dikarang; judul tile Projecten lain hanya muncul saat hover — tidak dikarang; halaman "SPUITEN" tidak dibuka.
- Banner cookie tidak pernah direplika di build (teks hanya §12).
- Beberapa foto gagal dimuat pada beberapa paint (kotak hitam di tempat foto) — perilaku loading browser, bukan animasi.
