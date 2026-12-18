# Laporan Beda — Studio Cinder Press 41 (gabungan No. 473)

Perbandingan antara situs asli (laporan inspeksi batch 55) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Area slide | Persegi panjang abu pucat dengan ikon broken-image di kiri atas; gambar tidak pernah render (slide 1/27 maupun 2/27) | Kotak abu pucat + indikator broken-image "[broken image]" | Tidak — cacat asli direplika sebagai placeholder |
| 2 | Homepage | Slide 1 | Caption "EVEREST ISLES, Store Design", counter "1/27" | Sama | Tidak |
| 3 | Homepage | Slide 2 | Caption "Blackstock & Weber, Gloverall Collaboration Logo, Label Design", counter "2/27" (setelah klik gambar 1×) | Sama; klik area slide memajukan 1/27 → 2/27 dengan transisi 300ms | Tidak |
| 4 | Homepage | Slide 3–27 | Ada di halaman tetapi caption tidak terlihat di tangkapan layar | Tidak dibangun (klik pada slide 2 tidak memajukan) | Tidak — caption tidak teramati, tidak boleh dikarang |
| 5 | Homepage | Load lambat | Halaman pertama muncul kosong (hanya "STUDIO Cinder Press 41" dan "Info"); area slide muncul setelah menunggu lama | Area slide ditampilkan langsung | Tidak — tampilan load bukan animasi yang didokumentasikan |
| 6 | Homepage | Overlay Info | Pernyataan studio + "Contact" dan "Instagram", muncul saat "Info" diklik | Sama; overlay muncul saat "Info" diklik | Tidak |
| 7 | Homepage | Hover (judul, "Info") | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 8 | Semua | Cookie banner | Tidak ada yang teramati | Tidak ada di build | Tidak |
| 9 | Semua | Footer | Tidak ada | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar slide asli: tidak pernah render di browser observasi; diganti kotak abu pucat + indikator broken-image.
- Caption slide 3–27: tidak terlihat di tangkapan layar; tidak dibangun agar tidak mengarang.
- Tautan "Visit" per proyek: tidak terlihat di tangkapan layar; tidak dibangun.
- Load lambat: tidak direplika sebagai efek; durasinya tidak tercatat.
