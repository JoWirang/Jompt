# Laporan Beda — ArcadeNine North (iOS Cart & Bag)

- **URL Mobbin:** https://arcadeninenorth.example
- **JENIS:** Layar aplikasi iOS — Cart / Bag, daftar bertumpuk dikelompokkan per penjual (dua penjual terlihat)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ukuran / rasio frame | Screenshot lebih tinggi dari satu viewport; ukuran tidak diukur di laporan | Frame memakai rasio perkiraan 390/1010 agar kedua grup penjual muat | Ukur dari capture | Low |
| 2 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 3 | Layar aplikasi | Foto produk | Foto asli (jaket denim gelap; gaun garis hitam-putih) | Blok placeholder berwarna deskriptif (abu-abu gelap dan abu-abu muda) dengan label harga | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 4 | Layar aplikasi | Avatar penjual | Avatar asli (lingkaran gelap + badge biru; lingkaran abu-abu gelap "RL") | Lingkaran placeholder berwarna deskriptif (dengan badge biru dan teks "RL") | Pakai avatar asli bila tersedia | Low |
| 5 | Layar aplikasi | Ikon api "In N+ people's bags" | Ikon mirip api pink/merah | Bentuk droplet CSS pink/merah (placeholder) | Pakai ikon asli bila tersedia | Low |
| 6 | Layar aplikasi | Halaman di balik tombol dan tab | Tidak dibuka saat observasi | Semua diberi data-dead, tidak menavigasi | Observasi halaman tujuan lalu bangun | Medium |
| 7 | Layar aplikasi | Konten di bawah divider kedua | Capture berakhir di divider kedua | Layar berakhir di divider kedua, tanpa tab bar | Observasi lanjutan bila ada | Low |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Top bar: chevron kembali kiri, judul "Bag" bold terpusat, ikon tiga titik "..." kanan.
- Toolbar "Buying" (terpilih, teks hitam + garis bawah hitam) / "Selling" (abu-abu).
- Chip abu-abu muda "2 items".
- Grup penjual 1: "sallyscloset" (tanda verifikasi) / "1 item" / "SGD 22" / "+ free shipping" (hijau); foto jaket denim dengan label "SGD 22"; kotak dashed "Add more items" / "to make a bundle"; "In 8+ people's bags"; tombol "Make offer" (putih, outline hitam) / "Checkout" (hitam solid).
- Grup penjual 2: "ruiray" / "Active yesterday" / "1 item" / "SGD 14" / "+ free shipping" (hijau); foto gaun garis dengan label "SGD 14"; kotak dashed yang sama; "In 5+ people's bags"; tombol "Make offer" / "Checkout" yang sama.
- Divider abu-abu muda di bawah tiap grup; layar berakhir di divider kedua.
- TIDAK ADA tab bar bawah di layar ini.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — perpindahan tab "Buying"/"Selling", ketuk chip "2 items", ketuk area dashed "Add more items", ketuk "Make offer", ketuk "Checkout"; semua durasi "tidak tercatat".
- Tujuan chevron kembali, ikon tiga titik "...", dan chip "2 items".
- Isi tab "Selling".
- Perilaku area dashed "Add more items to make a bundle".
- Halaman di balik tombol "Make offer" dan "Checkout" (tidak ada penawaran atau checkout yang dimulai).
- Apa yang ada di bawah divider kedua (jika ada) — capture berakhir di situ.
- Ukuran persis frame ponsel dan tiap elemen; rasio tinggi frame yang sebenarnya.
