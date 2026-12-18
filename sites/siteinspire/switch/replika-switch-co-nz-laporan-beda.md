# Laporan Beda — Commonplace 95 (gabungan No. 478)

Perbandingan antara situs asli (laporan inspeksi batch 56) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Kontradiksi dua arah: load pertama latar abu-abu cokelat taupe redup teks hitam; load kedua latar krem pucat teks taupe redup | Latar taupe teks hitam (seperti load pertama); varian krem dicatat di spesifikasi §11 | Tidak — kontradiksi dicatat dua arah |
| 2 | Homepage | Daftar proyek | 21 item ("About" + 20 proyek dengan angka) | Sama, 21 item dengan angka yang sama | Tidak |
| 3 | Homepage | Load fade-in | Daftar memudar masuk saat load/reload | Fade-in opacity 850 ms saat load | Tidak |
| 4 | Homepage | Hover item | Item berubah warna + thumbnail preview kecil muncul; gerakan tidak teramati | Thumbnail muncul instan saat hover (tanpa transisi); warna item berubah | Tidak — gerakan tidak terverifikasi |
| 5 | Homepage | Footer | Tidak teramati footer terpisah; daftar berjalan sampai akhir halaman | Tidak ada footer | Tidak |
| 6 | About | Panel overlay | Panel dua kolom latar taupe teks krem, tombol "X", isi Hello / "Who we are" / "What we do" / "Capabilities" / "Awards" / "Newsletter" | Panel overlay yang sama, dibuka dari "About", ditutup tombol "X" | Tidak |
| 7 | About | Formulir newsletter | Ada formulir (tidak diisi) | Tidak ada formulir yang berfungsi; teks "Newsletter" + ajakan saja | Tidak — form tidak diisi saat observasi |
| 8 | Semua | Skema warna terminal | 6 skema di CSS; mekanisme pemilihan per load tidak tercatat | Satu skema dipakai (taupe, load pertama) | Tidak — mekanisme tidak tercatat |

## Yang tidak bisa direplika (dan kenapa)

- Varian latar krem (load kedua): hanya dicatat dua arah; build memakai varian load pertama.
- Gerakan hover thumbnail: tidak terverifikasi di browser; nilai terminal 450 ms `cubic-bezier(0.19, 1, 0.22, 1)` tidak dimasukkan ke §8A (tetap "tidak tercatat") dan thumbnail dibangun tanpa transisi.
- Thumbnail preview proyek: diganti placeholder berlabel; tidak ada gambar asli di build.
- Formulir newsletter: tidak diisi saat observasi; di build hanya teks ajakan, tanpa form yang berfungsi.
