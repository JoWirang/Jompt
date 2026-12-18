# LAPORAN BEDA — Oakhaven Studio Digital (oakhavenstudiodigital.example)

- No. gabungan: 286
- URL: https://oakhavenstudiodigital.example
- Batch: 18 DPS — observasi 27 Nov 2026
- Build: index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal)

Tabel ini mencatat setiap perbedaan antara replika (build) dan situs asli. Yang tidak tercantum di sini berarti direplika sesuai spesifikasi.

| No. | Aspek | Situs asli (teramati) | Replika (build) | Alasan |
| 1 | Gambar proyek "SELECTED WORK" | Foto/gambar proyek asli (8 proyek) | Placeholder berlabel per proyek (nama + label) | Tidak ada aset asli yang dipakai; foto tidak direplika |
| 2 | Kata hero berputar | "System" → "Story" → "Experience", berganti/loop terus-menerus; "Experience" bergaya serif/italic lebih ringan | JS mengganti kata secara loop dengan fade; kata "Experience" diberi gaya serif, miring, lebih ringan | Durasi pergantian "tidak tercatat" (tidak terukur); kecepatan ganti di build adalah placeholder implementasi |
| 3 | Load fade-in | Hero/headings dan gambar proyek sempat blank lalu muncul/fade in saat reload | Elemen diberi kelas fade-in saat load (opacity 0 → 1) | Durasi kini terukur 400ms cubic-bezier(.165,.84,.44,1) (dari CSS via inspeksi terminal); kecepatan fade di build adalah placeholder implementasi |
| 4 | Scroll fade/slide-in | Gambar proyek, "WHAT WE DO", "MEET DUO", awards, footer fade/slide in saat masuk viewport | IntersectionObserver menambah kelas visible saat section masuk viewport | Durasi "tidak tercatat"; kecepatan di build adalah placeholder implementasi |
| 5 | Logo raksasa + marquee footer | Logo "Oakhaven Studio Digital" membesar/bergerak dan email "hello@oakhavenstudiodigital.example" bergulir horizontal saat scroll | Logo diberi efek scale saat footer masuk viewport; marquee berupa teks berulang yang bergulir dengan animasi CSS | Durasi "tidak tercatat"; kecepatan marquee di build adalah placeholder implementasi |
| 6 | Jam live | "AM / PM" + waktu (mis. "08:00 EST") berubah mengikuti waktu nyata | JS waktu nyata (zona waktu Amerika/New_York), diperbarui tiap detik | Nilai "08:00 EST" tidak di-hardcode |
| 7 | Banner cookie | Ada: "We use cookies to enhance your experience. See our Privacy Policy for details." + tombol "DENY" / "ALLOW", "Close and deny cookies" | TIDAK ada di build | Aturan: banner cookie/persetujuan tidak pernah direplika; teks hanya di spesifikasi §12 |
| 8 | Tombol "PAUSE VIDEOS" | Ada di navigasi | Ditampilkan sebagai tombol berlabel, tanpa fungsi | Tidak ada video di build |
| 9 | Tautan "SKIP TO CONTENT" | Ada di navigasi | Ditampilkan sebagai tautan berlabel | Fungsionalitas lompat tidak diimplementasikan (tidak teramati perilakunya) |
| 10 | Hover "+ Work" | Tidak ada perubahan terlihat (di-hover dua kali) | Tidak ada efek hover | Sesuai observasi (§8A BELUM TERAMATI) |
| 11 | Hover gambar proyek | Tidak ada perubahan zoom/overlay yang tertangkap | Tidak ada efek hover | Sesuai observasi (§8A BELUM TERAMATI) |
| 12 | Kontrol tampilan Work | "Grid / Gallery / List" (Grid terpilih) | Ketiga kontrol ditampilkan; Grid aktif; Gallery/List tidak mengubah tampilan | Perilaku klik Gallery/List tidak teramati |
| 13 | Label proyek homepage | Hanya satu contoh label yang tercatat ("Strategy · Brand Identity · Website · Graphic Design") | Tiap tile memakai label dari halaman Work (§7.10 spesifikasi) | Label lengkap per proyek di homepage tidak tercatat; label halaman Work dipakai sebagai acuan dan dicatat di §12 |
| 14 | Kata hero lain dalam loop | Hanya "System", "Story", "Experience" yang teramati | Hanya ketiga kata itu yang di-loop | Kata lain (bila ada) tidak tercatat |
