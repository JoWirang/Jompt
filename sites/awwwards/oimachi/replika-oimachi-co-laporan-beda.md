# Laporan Beda — KinetixOps Prime (replika vs situs asli)

- **URL:** https://kinetixopsprime.example
- **JENIS SITUS:** Situs studio inovasi Havnby (Aksel dan Tobias) — KinetixOps Prime, KinetixOps Prime, AI KinetixOps Prime
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 11 (laporan-inspeksi-batch-11-dps.md) — SITE 5 — + replika-kinetixopsprime-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + panel overlay About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Jam live | Jam live "14:03 Havnby" → "14:04" → "14:05" selama kunjungan, berdetak mengikuti waktu nyata | Jam JS live (zona Havnby) yang berdetak per menit; nilai awal dihitung saat load, bukan nilai observasi yang di-hardcode | Tidak perlu diperbaiki — nilai observasi memang tidak boleh di-hardcode karena live | Low |
| 2 | Homepage | Header | Load pertama: header lengkap (logo, nav, toggle, "SiteFlow Partner", "Book a meeting", "Book a call", email, telepon, jam). Setelah reload: pil-pil putih compact saja | Build menampilkan header lengkap versi load pertama; varian reload dicatat di §12 | Tidak perlu diperbaiki — kedua versi dicatat apa adanya | Low |
| 3 | Homepage | Hero — kartu kiri | Kartu putih besar kosong mengisi kiri hero (tidak ada yang tampil di kedua load) | Kartu tampil sebagai placeholder berlabel "[Kartu hero kosong — tidak ada konten yang tampil saat observasi]" | Tidak perlu diperbaiki — kartu memang kosong saat observasi | Low |
| 4 | Homepage | Text scramble | Heading muncul sebagai huruf acak lalu terkunci huruf demi huruf; scramble terulang pada heading saat masuk viewport saat scroll | Scramble JS: huruf acak berputar lalu terkunci huruf demi huruf pada hero dan heading lain saat masuk viewport (kecepatan scramble adalah placeholder — durasi asli "tidak tercatat") | Ukur kecepatan persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Work — tooltip kursor | Hover kartu kerja menampilkan pil putih kecil di samping kursor ("Open Velora" / "Open Antfield"); kartu tidak berubah warna/ukuran | Pil tooltip muncul di samping kursor saat hover (tanpa gerakan); kartu tidak berubah warna/ukuran | Tidak perlu diperbaiki — tooltip memang reveal tanpa gerakan | Low |
| 6 | Homepage | Testimonials | Dua video player dengan tombol "Play video" ("Arlo Jensen", "Rune Kallen"); area video tampil sebagai kotak abu-abu muda kosong; video tidak diputar | Area video tampil sebagai placeholder berlabel dengan tombol "Play video" yang inert (tidak ada tag video/audio) | Tidak perlu diperbaiki — video memang tidak diputar saat observasi | Low |
| 7 | Homepage | Experiments — ticker | Side-project ticker: daftar berulang terus-menerus (Sketch ×3, ImageForge ×3, Cards Against Corona ×2) | Ticker CSS yang bergulir terus-menerus dengan daftar dan pengulangan yang sama (kecepatan ticker adalah placeholder) | Ukur kecepatan persis dari situs asli bila memungkinkan | Low |
| 8 | Homepage | Scroll reveal | Section-section tampil saat scroll, tanpa gerakan fade/slide yang dideskripsikan | Section tampil saat scroll tanpa animasi (IntersectionObserver hanya mengubah visibilitas, tanpa transisi) | Tidak perlu diperbaiki — reveal memang tanpa gerakan yang dideskripsikan | Low |
| 9 | Homepage | Toggle dark/light | Toggle (ikon matahari) ada tetapi tidak dipakai saat observasi | Toggle berfungsi membalik tema terang/gelap (perilaku kontrol yang terlihat; tidak teruji saat observasi) | Tidak perlu diperbaiki — dicatat tidak teruji | Low |
| 10 | Halaman kedua | About (overlay) | Dibuka sebagai panel overlay di atas homepage; pil nav "About" berubah hitam saat aktif | Panel overlay About dalam file yang sama; pil "About" berubah hitam saat aktif | Tidak perlu diperbaiki | Low |
| 11 | Halaman kedua | FAQ About | FAQ collapsed, jawaban tidak dibuka saat observasi | Hanya pertanyaan-pertanyaan FAQ yang ditampilkan (collapsed, tanpa jawaban) | Buka jawaban bila teksnya tersedia | Low |
| 12 | Semua | Foto dan potret | Foto "Havnby Office", potret "Tobias Lund" dan "Aksel Holm" | Semua foto/potret diganti placeholder berlabel | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 13 | Semua | Durasi animasi | Tidak ada durasi yang terukur dalam milidetik kecuali jam live (1 menit per tick, teramati) | Durasi scramble dan ticker adalah placeholder | Ukur durasi persis dari situs asli bila memungkinkan | Low |
