# Laporan Beda — Morrow Objects Studio (gabungan No. 1055)

Perbandingan antara situs asli (laporan inspeksi batch 171) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Tile "C 011 SHOW MORE" (§8A r1) | Teks mengembang saat kursor di atas tile, menciut lagi setelah kursor pergi; dua state statis, tanpa frame mid-transition | Dibangun dengan expand saat hover (teks awal + "Read More" → ditambah akhir kalimat "…with confidence, saving time for freelancers and teams." + "Read Less"); tanpa angka durasi di §11 + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hover tombol "MOCKUPS" (§8A r2) | Tidak ada perubahan yang tertangkap antar screenshot sebelum dan sesudah hover | Dibangun tanpa efek hover + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Tile "C 000 THEME TOGGLE" (§8A r3) | Toggle tetap hitam dengan lingkaran putih di kiri; tidak ada perubahan yang tertangkap | Dibangun sebagai toggle statis (hitam, lingkaran putih di kiri) + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Cincin "C 004 LOADER" (§8A r4) | Segmen busur hitam terlihat di satu load dan tidak di load lain; tidak ada perubahan yang tertangkap antar dua screenshot dalam satu load | Dibangun sebagai cincin statis dengan segmen busur hitam, tanpa putaran + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | "C 008 TEXT SCRAMBLE" + "C 002 COUNTER" (§8A r5) | "SCRAMBLE" dan "Morrow Objects Studio" tidak berubah di semua screenshot dalam tiap load | Dibangun statis ("SCRAMBLE", "Morrow Objects Studio") + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Tile "3D MODELS" | Sempat tampil sebagai kotak putih kosong dengan hanya caption di load 1, lalu ter-render sebagai objek 3D hitam setelah load 2 | Dibangun dalam state ter-render (kotak abu-abu dengan label + caption) + §11 | Tidak — state akhir |
| 7 | Homepage | Header sticky | Header menutupi baris caption saat scroll | Dibangun fixed di atas seperti aslinya + §11 | Tidak — sesuai aslinya |
| 8 | Homepage | Footer | TIDAK terjangkau — scroll mentok di "FRAMER COMPONENTS" | TIDAK dibangun + §11 | Tidak — tidak teramati |
| 9 | Homepage | Wordmark digit besar + field newsletter | Hanya ada di struktur halaman, TIDAK PERNAH terlihat di screenshot | TIDAK dikutip dan TIDAK dibangun + §11 | Tidak — tidak teramati |
| 10 | Homepage | Tile "C 006 MODAL" | "Less is more" / "White and black, outside and inside," (terpotong di tepi tile) / "Close" / "Buy" / "OPEN MODAL" | Dibangun persis seperti tertangkap, fragmen terpotong apa adanya + §11 | Tidak — fragmen terpotong apa adanya |
| 11 | Homepage | Kalimat penuh tile SHOW MORE | Hanya bagian akhirnya yang dikutip di laporan ("…with confidence, saving time for freelancers and teams.") | Dibangun hanya dengan teks awal + akhir kalimat yang dikutip; bagian tengah tidak dilengkapi + §11 | Tidak — tidak dikarang |
| 12 | /mockups/015 | Halaman kedua M 015 Pro Display | "HOME" / "Morrow Objects Studio" / "INFO" / "PREVIEW: M 015 PRO DISPLAY" / "MODEL" / "PSD" / "PSD NO LONGER AVAILABLE"; panel preview besar putih kosong, empat thumbnail kecil di kiri | Dibangun sebagai view kedua: teks verbatim + panel preview putih kosong + empat thumbnail placeholder + §11 | Tidak |
| 13 | Homepage | Tabel "C 010 TABLE" | "COMPANY" / "FOUNDED": "Morrow Objects Studio" / "Nov 2022", "Framer" / "Jan 2013", "Apple" / "Apr 1976" | Dibangun verbatim sebagai tabel + §11 | Tidak |
| 14 | Homepage | Angka pada gambar mockup | "015", "030", "029", "028", "027", "024", "022", "021", "00" / "20", "019", "018", "011", "005", "002", "000" | Dibangun sebagai angka besar di dalam tiap tile mockup + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Footer (termasuk wordmark digit besar dan field newsletter) — scroll mentok di "FRAMER COMPONENTS", tidak terjangkau / tidak pernah terlihat; tidak dikutip dan tidak dibangun.
- Bagian tengah kalimat penuh tile SHOW MORE — hanya akhir kalimat yang dikutip di laporan; tidak dilengkapi.
- Isi panel preview halaman kedua M 015 Pro Display — panel tetap putih kosong; dibangun apa adanya sebagai panel kosong.
- Animasi apa pun — §8A 0/5, semua BELUM; build memakai state akhir/statis (kecuali expand SHOW MORE saat hover, tanpa angka durasi) dan §8A tetap "tidak tercatat".
