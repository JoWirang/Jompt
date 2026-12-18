# Laporan Beda — GridRunner House (iOS Homepage, mood graph)

- **URL Mobbin:** https://gridrunnerhouse.example
- **JENIS:** Layar aplikasi iOS — homepage dengan grafik mood (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Elemen pill biru di atas kartu "Daily Motivation" | Sebagian terlihat dan terpotong oleh tepi atas kartu, tanpa teks terbaca | Blok pill biru tanpa teks yang diposisikan setengah di luar tepi atas kartu sehingga terpotong seperti di capture | Observasi ulang bila elemen penuh terlihat | Low |
| 2 | Layar aplikasi | Tinggi batang grafik mood | Tidak diukur di laporan (hanya relatif: Kamis tertinggi, Selasa dan Rabu sedang, sisanya sangat rendah / kosong) | Perkiraan visual: Senin 8%, Selasa 55%, Rabu 65%, Kamis 85%, Jumat 10%, Sabtu 8%, Minggu 12% | Ukur dari capture | Low |
| 3 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 4 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 5 | Layar aplikasi | Ikon wajah / mood, ikon bohlam, ikon pie-chart, grafis tanda kutip, strip daun | Gambar / grafis | Glyph teks / blok placeholder berwarna deskriptif (☺, ☼, ◐, tanda kutip besar pucat, strip gradien hijau) | Ganti dengan gambar asli bila tersedia | Low |
| 6 | Layar aplikasi | Layar statistik lengkap / "Courses" / "Tests" / "Settings" | Tidak dibuka | Tidak dibangun — isinya belum teramati | Observasi layar setelahnya lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Bar atas: ikon dokumen / daftar kecil dalam lingkaran lilac pucat (kiri); "Home" bold terpusat.
- Kartu "Daily Motivation" berlatar krem / kuning pucat dengan strip berpola daun hijau sempit di tepi atas dan grafis tanda kutip besar pucat di kanan.
- Heading oranye / kuning hangat bold "Daily Motivation" dengan ikon bohlam kecil di kiri.
- Kutipan verbatim: "That's the thing about running: your greatest runs are rarely measured by racing success. They are moments in time when running allows you to see how wonderful your life is."
- "Kara Goucher" (abu-abu kecil, kiri bawah kartu).
- Tombol pill putih kecil "Share >" (kanan bawah kartu).
- Heading biru bold "Average mood" dengan ikon pie-chart kecil di kiri.
- Baris ikon wajah / mood bulat kecil di kiri grafik.
- Tujuh batang vertikal: Senin, Jumat, Sabtu, Minggu sangat pucat / kosong; Selasa, Rabu, Kamis terisi biru sedang dengan Kamis tertinggi; garis horizontal hijau terang melintasi grafik.
- Label hari "M" / "T" / "W" / "T" / "F" / "S" / "S".
- Tombol pill biru membulat "Open full stats >".
- Tab bar bawah putih "Home" (hijau, terpilih) / "Courses" / [tengah — lingkaran peach / oranye dengan tanda plus putih, tanpa label] / "Tests" / "Settings" (label dan ikon sangat pucat).
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk ikon dokumen / daftar, tombol "Share >", tombol "Open full stats >", tombol plus tengah, dan animasi muncul konten saat layar dimuat; semua durasi "tidak tercatat".
- Isi / teks elemen pill biru di atas kartu "Daily Motivation" — terpotong.
- Tujuan ikon dokumen / daftar, tombol "Share >", tombol "Open full stats >", tombol plus tengah, dan item tab bar.
- Tinggi / nilai persis tiap batang grafik mood.
- Ukuran persis frame ponsel dan tiap elemen.
