# Laporan Beda — VectorView (iOS Weekly Dashboard)

- **URL Mobbin:** https://vectorview.example
- **JENIS:** Layar aplikasi iOS — weekly dashboard (satu layar; bottom navigation terlihat penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Tinggi bar harian | Nilai tiap bar harian TIDAK tercatat di laporan (hanya total mingguan yang verbatim) | Tinggi bar memakai perkiraan visual (bar "WEEK" paling tinggi / paling gelap tiap baris) | Ukur tinggi tiap bar dari capture | Medium |
| 2 | Layar aplikasi | Garis grafik insight | "Expenditure": garis oranye tipis sedikit turun lalu datar; "Weight Trend": garis ungu / biru tipis turun — bentuk persis TIDAK tercatat | Garis digambar sebagai polyline perkiraan mengikuti arah tren yang dideskripsikan | Ukur bentuk garis dari capture | Medium |
| 3 | Layar aplikasi | Ikon bottom navigation | Ikon grid empat kotak, apel kecil, titik terhubung, tiga titik dalam lingkaran | Glyph placeholder (▦, ● merah, ∴, ⋯) | Gambar ulang ikon sesuai aslinya | Low |
| 4 | Layar aplikasi | Ikon api di total kalori | Ikon mirip api kecil di samping "6690" | Ikon api digambar sebagai SVG sederhana | Gambar ulang ikon sesuai aslinya | Low |
| 5 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 6 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 7 | Layar aplikasi | Segmented control "Remaining" | Tidak dipilih saat observasi | Segmen "Remaining" tidak mengubah grafik saat diklik (perubahan belum teramati) | Observasi tampilan "Remaining" lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Header: "Dashboard" besar bold hitam rata kiri, "SUNDAY, 25 AUGUST" kecil abu-abu huruf besar berjarak huruf, titik hijau kecil di kanan atas area header.
- Kartu "Nutrition & Targets": putih, sudut membulat lembut, bayangan sangat tipis; 4 baris grafik batang berkode warna (biru, oranye / merah, kuning, hijau) dengan bar "WEEK" lebih tinggi / lebih gelap tiap baris.
- Total mingguan verbatim rata kanan: "6690" (dengan ikon api kecil) / "of 8784", "403 P" / "of 539", "274 F" / "of 288", "684 C" / "of 988".
- Label hari: "M" "T" "W" "T" "F" "S" "S" "WEEK".
- Segmented control "Consumed" (terpilih: pill hitam, teks putih) / "Remaining" di atas track abu-abu muda.
- Pagination dots: satu titik gelap dan dua titik abu-abu pucat.
- "Insights & Analytics" dengan dua kartu: "Expenditure" / "19 Aug – Now" (garis oranye) dan "Weight Trend" / "19 Aug – Now" (garis ungu / biru).
- Search field pill abu-abu muda lebar penuh: "Search for a food" dengan ikon kaca pembesar kiri dan ikon barcode / scan kanan.
- Bottom navigation: "Dashboard" (aktif, gelap) / "Food Log" / tombol "+" hitam besar di tengah terangkat / "Strategy" / "More" + home indicator gelap di bawahnya.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — perubahan grafik saat segmen "Remaining" dipilih, umpan balik ketuk kartu insight, umpan balik ketuk search field, umpan balik ketuk tombol "+" tengah, pergantian halaman via bottom navigation; semua durasi "tidak tercatat".
- Tinggi tiap bar harian di grafik nutrisi — hanya total mingguan yang tercatat.
- Bentuk persis garis grafik "Expenditure" dan "Weight Trend".
- Perilaku segmented control "Consumed" / "Remaining".
- Halaman detail kartu insight dan halaman tujuan bottom navigation lain.
- Tujuan tombol "+" tengah.
- Arti titik hijau kecil di kanan atas area header.
- Ukuran persis frame ponsel dan tiap elemen.
