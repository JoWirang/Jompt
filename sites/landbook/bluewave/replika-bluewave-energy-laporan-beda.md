# Laporan Beda — Ridgeline Studio (gabungan No. 766)

Perbandingan antara situs asli (laporan inspeksi batch 114) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Header putih huruf gelap di atas foto hero; navigasi "SOLUTIONS" / "IMPACT" / "RESOURCES" / "COMPANY" / "CONTACT"; wordmark "Ridgeline Studio" | Dibangun apa adanya; header `position:absolute` sesuai CSS terukur terminal | Tidak — lihat baris 9 soal kontradiksi sticky |
| 2 | Homepage | Hero | Foto panel surya, ladang hijau, sapi; judul "Building Proven Solar and Storage Projects That Preserve Land and Power Communities"; sub "Ridgeline Studio prioritizes solar and storage solutions that protect working land while delivering Ridgeline Studio r[terpotong]" | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — panel surya, ladang hijau, dan sapi]"; sub dibangun hanya sampai bagian yang terlihat ("…while delivering Ridgeline Studio"), tanpa penanda terpotong | Tidak |
| 3 | Homepage | Dropdown SOLUTIONS | Hover 2×: dropdown putih muncul instan, berisi "Solar Development", "Ridgeline Studio Storage", "Working with Us" | Dibangun: dropdown muncul instan saat hover (tanpa transisi), berisi ketiga item yang sama | Tidak — §8A BELUM, "tidak tercatat" |
| 4 | Homepage | Discover Our Solutions | Judul gelap besar, tombol putih, foto panel surya; kartu "Solar Development" / "Ridgeline Studio Storage" / "Farmers & Property Owners"; "Don't See What You're Looking For?" | Dibangun apa adanya; tombol putih "LEARN MORE" diletakkan di bagian ini mengikuti deskripsi layout (bagian biru-abu pucat berisi judul gelap besar + tombol putih); foto diganti placeholder berlabel | Tidak |
| 5 | Homepage | Why Partner With Us | Judul bagian | Dibangun apa adanya sebagai judul bagian | Tidak |
| 6 | Homepage | Project Map | Bagian biru gelap teks putih + peta | Dibangun apa adanya; peta diganti placeholder berlabel "[GAMBAR — peta proyek]" | Tidak |
| 7 | Homepage | Common Questions | "Common Questions" + 4 pertanyaan FAQ | Dibangun apa adanya sebagai daftar statis (tidak ada perilaku accordion yang teramati) | Tidak |
| 8 | Homepage | Get In Touch | Bagian biru gelap + tombol putih "GET IN TOUCH" | Dibangun apa adanya; hover "GET IN TOUCH" tanpa perubahan (tidak ada perubahan hover yang teramati) | Tidak |
| 9 | Homepage | Header saat scroll | Observasi: header tetap di atas saat scroll | Build memakai `position:absolute` sesuai CSS terukur terminal (`.navbar` bukan fixed/sticky) | Tidak — kontradiksi dicatat dua arah di §11 spec, tidak direkonsiliasi |
| 10 | Homepage | Hero saat load | Headline + sub absen di load pertama, hadir setelah reload | Dibangun langsung tampil (tidak ada state loading) | Tidak — §8A BELUM, "tidak tercatat" |
| 11 | Homepage | Hover LEARN MORE | Di-hover 2×, tidak ada perubahan terlihat | Tanpa efek hover | Tidak |
| 12 | /impact | Halaman Impact | "IMPACT" / "Proven Solutions, Measurable Impact" / "Metrics Show Our Impact" / paragraf dampak / "Ridgeline Studio IMPACT" / counter "0" / "MW of solar and storage operating and in construction" | Dibangun sebagai view terpisah di file yang sama (nav "IMPACT" beralih ke view ini); counter dibangun statis "0" seperti teramati, bukan count-up | Tidak — §8A BELUM, "tidak tercatat" |
| 13 | Homepage | Cookie / banner / pop-up | Tidak ada yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Counter Impact "0" — tidak ada kode count-up di homepage (kata "counter" 0× di homepage); halaman /impact bukan homepage. Counter dibangun statis "0" seperti teramati.
- Header sticky — observasi mencatat header tetap di atas saat scroll, tetapi CSS terukur terminal menunjukkan `.navbar` `position:absolute` (bukan fixed/sticky). Build mengikuti CSS terukur; kontradiksi dicatat dua arah di §11 spec.
- Hero loading (absen di load pertama) — §8A BELUM, "tidak tercatat"; tidak dibangun sebagai state loading.
- Dropdown SOLUTIONS — §8A BELUM; dibangun instan sesuai observasi (muncul instan, tanpa slide/fade).
- §8A 0/4, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
