# Laporan Beda — Alba Botanicals Nine (gabungan No. 502)

Perbandingan antara situs asli (laporan inspeksi batch 61) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load: foto hero blur lalu menajam | Foto hero dimuat blur, lalu menajam (di beberapa screenshot gambar tetap kosong/blur) | Placeholder hero dengan animasi blur→tajam 1s (stand-in) | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 2 | Homepage | Scroll: carousel produk + section reveal | Konten muncul saat masuk viewport | Tampil statis, tanpa animasi reveal | Tidak — gerakan reveal tidak terkonfirmasi terpisah dari scroll (§8A BELUM) |
| 3 | Homepage | Scroll: pop-up newsletter biru | Pop-up muncul saat scroll (kolom "YOUR" + tombol "SUBSCRIBE HERE") | Tidak ada di build | Tidak — pop-up hanya §12, tidak pernah direplika |
| 4 | Homepage | Klik panah testimoni | Panah "←" / "→" terlihat; efek tidak dites | Panah dibangun statis; klik tidak mengganti testimoni | Tidak — efek tidak dites |
| 5 | Homepage | Hover Shop / Guides | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak |
| 6 | Homepage | Headline hero: "organized" / "boating" digarisbawahi | Hanya kedua kata itu yang tertangkap digarisbawahi; rotasi kata tidak terkonfirmasi | Kedua kata digarisbawahi; tanpa rotasi kata | Tidak — rotasi tidak terkonfirmasi (§8A BELUM) |
| 7 | Homepage | Gambar kategori/produk/panduan/Instagram | Kotak kosong (garis putus-putus / krem kosong) | Placeholder berlabel "[GAMBAR]" / kotak putus-putus kosong | Tidak — gambar tidak dimuat di screenshot |
| 8 | Homepage | Harga produk | $48 (Winnie), $110 (Big Cooler), $48 (Medium Caddy), $85 (Big Caddy) | Sama, verbatim | Tidak |
| 9 | Homepage | Tombol melayang "Get 15% Off Your First Order" | Elemen persisten di kiri bawah | Dibangun persisten di kiri bawah | Tidak |
| 10 | Homepage | Kolom email footer "YOUR EMAIL" | Kolom + tombol "→" | Kolom + tombol "→"; tidak mengirim apa pun | Tidak — tidak ada form yang diisi saat observasi |
| 11 | /collections | Grid produk Shop | "This & That Caddy in New Navy" $65, "Medium Caddy in New Navy" $48, "Big Caddy in New Navy" $85 | Dibangun sebagai tampilan kedua (foto danau/kano placeholder + grid 3 kolom) | Tidak |
| 12 | Semua | Cookie modal | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |
| 13 | Semua | Inspeksi terminal | DIBLOKIR (HTTP 403, halaman verifikasi bot) | Tidak ada nilai terminal di build | Tidak — tidak ada nilai yang bisa dipakai |

## Yang tidak bisa direplika (dan kenapa)

- Gambar kategori, produk, panduan, Instagram, foto hero danau, dan foto flat-lay: kosong/tidak dimuat di screenshot → diganti placeholder berlabel; tidak ada aset asli di build.
- Pop-up newsletter biru: hanya §12, tidak pernah direplika di build.
- Panah testimoni: efek klik tidak dites → dibangun statis.
- Durasi penajaman hero: asli "tidak tercatat"; build memakai nilai stand-in 1s yang diungkap di §11.
- Inspeksi terminal diblokir (HTTP 403): tidak ada nilai CSS terukur (font, hex, durasi) untuk situs ini; prompt hanya mencatat pemblokiran.
