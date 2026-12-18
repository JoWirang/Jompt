# Laporan Beda — Meridian Studio 33 (gabungan No. 1042)

Perbandingan antara situs asli (laporan inspeksi batch 169) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Huruf judul/wordmark terdistorsi (§8A r1) | Huruf besar tebal sengaja terdistorsi; identik antar screenshot satu load; tanpa gerak | Dibangun apa adanya: judul ditulis "v□i<es □f" / "ferмeиtati□и" persis seperti terlihat, tanpa "diperbaiki" + §11 | Tidak — BELUM, statis |
| 2 | Homepage | Hover "Accessibility" (§8A r2) | Tanpa perubahan terlihat | Tanpa efek hover di build + §11 | Tidak — BELUM |
| 3 | Homepage | Hover "Menu" (§8A r3) | Tidak ada menu terbuka, tanpa perubahan terlihat | Menu tidak dibangun; tombol data-dead + §11 | Tidak — BELUM |
| 4 | Homepage | Daftar program + footer (§8A r4) | Tampil saat scroll | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 5 | Homepage | Hero | Latar oranye terang, teks hitam, "Voice improvisation workshop with Esther Adam", "Part of the workshop series Precarious Pleasures", "November Program", "© Esther Adam" vertikal tepi kanan | Dibangun apa adanya | Tidak |
| 6 | Homepage | Daftar program | Tiga acara 28.11. + "29.11." terpotong di tepi bawah | Dibangun apa adanya; "29.11." dibiarkan apa adanya tanpa dilengkapi | Tidak |
| 7 | Homepage | Footer | "Contact", alamat "Buntentorsteinweg 112/116", "28201 Bremen", "Fon +49 421 520 807 0", "hello@meridianstudio33.example", "Directions", "Data protection", "Imprint", tautan program | Dibangun apa adanya | Tidak |
| 8 | Homepage | Tombol "+" | Tombol bundar oranye di kanan bawah | Dibangun sebagai tombol data-dead + §11 | Tidak |
| 9 | Event | Halaman kedua | Event "voices of fermentation": judul terdistorsi, "Workshop Series", "The workshop explores the connection between" (terpotong) | Dibangun sebagai view terpisah di file yang sama; teks terpotong dibiarkan apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Menu ("Menu", §8A r3): hover tidak membuka menu apa pun — menu tidak dibangun.
- Gerak apa pun: tidak ada gerak tertangkap di situs ini (0/4 Terverifikasi) — build sepenuhnya statis.
- Satu gambar dilaporkan tidak tersedia di reload final, meskipun ilustrasi hero oranye terlihat di screenshot — dicatat di §11 spec/prompt; ilustrasi hero tetap dibangun karena terlihat.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat".
