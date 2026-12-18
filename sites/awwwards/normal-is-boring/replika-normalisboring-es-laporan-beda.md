# Laporan Beda — Threadline (replika vs situs asli)

- **URL:** https://threadline.example
- **JENIS SITUS:** Situs developer perumahan Spanyol (Oleiros) — rumah mewah, valores, proyek
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 11 (laporan-inspeksi-batch-11-dps.md) — SITE 4 — + replika-normalisboring-es-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Conócenos dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Preloader | Layar hitam, "0%" di kanan bawah, stuck di 0% selama sekitar 95 detik pada load pertama dan lagi setelah reload; tidak ada gerakan menghitung | Layar hitam dengan "0%" statis di kanan bawah yang tampil sebentar lalu hilang (tidak menghitung, sesuai observasi); durasi tampil adalah placeholder | Tidak perlu diperbaiki — preloader memang diam di 0% | Low |
| 2 | Homepage | Logo intro | Layar putih, "Threadline®" dengan baris "Threadline®" membalik/berputar 180° | Logo intro dengan baris "Threadline®" yang berputar 180° via CSS (durasi putaran adalah placeholder — durasi asli "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 3 | Semua | Kursor kustom | Dot teal kecil mengikuti mouse menggantikan pointer normal, terlihat di setiap screenshot | Dot teal mengikuti mouse via JS; pointer normal disembunyikan di area konten | Tidak perlu diperbaiki | Low |
| 4 | Homepage | Hero | Foto ruang tamu asli; heading "Threadline DE Threadline QUE ThreadlineÍAN LO Threadline"; "is Threadline®" terbalik di kanan bawah | Foto diganti placeholder berlabel; heading dan motif "is Threadline®" terbalik sama | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | Homepage | "Nosotros" / Valores | Heading "CASAS QUE INVITAN A DETENER EL TIEMPO Y DESCONECTAR" bergeser horizontal saat scroll, terpotong di tepi viewport | Heading bergeser horizontal saat scroll via transform terikat scroll; teks sama | Tidak perlu diperbaiki | Low |
| 6 | Homepage | Valores — fragmen teks | Fragmen "Combinación de arquitectura elegante, sostenible y serena, creando Threadline refinados, eficientes y…" dan "Threadline abiertos, menos jerarquizados y con un enfoque más pragmático. Zonas multifuncionales y fle…" tidak terpetakan secara jelas ke label 01/02/03 di page data | Fragmen dicatat sebagai teks lepas di bawah daftar nilai, tanpa dipasangkan paksa ke label | Tidak perlu diperbaiki — pemetaan memang tidak tercatat | Low |
| 7 | Homepage | Proyectos | Foto-foto proyek asli (beberapa gagal decode di lingkungan observasi: panel abu-abu polos + dot merah kecil + ikon gambar rusak) | Foto diganti placeholder berlabel | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 8 | Homepage | Cookie banner | Banner fixed kiri bawah di setiap halaman: "Valoramos tu privacidad" + teks + tombol "Personalizar", "Rechazar todo", "Aceptar todo"; tanpa tombol X | TIDAK direplika di build — teks banner hanya di spesifikasi §12 | Tidak perlu diperbaiki — banner memang tidak boleh direplika | Low |
| 9 | Halaman kedua | Transisi Conócenos | Klik "CONÓCENOS" menampilkan overlay hitam full-screen, lalu halaman baru fade in | Klik "CONÓCENOS" menampilkan overlay hitam full-screen lalu view Conócenos fade in dalam file yang sama (durasi fade adalah placeholder) | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 10 | Halaman kedua | Galeri Conócenos | Counter galeri "1 / 8" sampai "8 / 8" (statis) | Counter "1 / 8" tampil statis; tombol navigasi galeri tidak dibuat berpindah (pergerakan tidak teramati) | Tidak perlu diperbaiki — counter memang statis | Low |
| 11 | Semua | Durasi animasi | Tidak ada durasi yang terukur dalam milidetik | Durasi transisi CSS (flip logo, fade halaman, geser horizontal) adalah placeholder | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 12 | Semua | Foto-foto | Foto asli di hero, proyek, dan Conócenos | Semua foto diganti placeholder berlabel (foto gagal decode di lingkungan observasi adalah masalah lingkungan, bukan cacat situs) | Ganti placeholder dengan foto asli bila tersedia | Medium |
