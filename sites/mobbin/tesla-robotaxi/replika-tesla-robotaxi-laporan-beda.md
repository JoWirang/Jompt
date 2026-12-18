# Laporan Beda — PixelDrift Craft (iOS Checkout)

- **URL Mobbin:** https://pixeldriftcraft.example
- **JENIS:** Layar aplikasi iOS — checkout (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Peta atas | Peta jalan abu-abu muda dengan jalan putih dan label jalan abu-abu samar (gambar) | Blok placeholder berwarna deskriptif: latar gainsboro dengan jalan putih dan label abu-abu; lingkaran blur abu-abu di tengah | Ganti dengan peta asli bila tersedia | Low |
| 2 | Layar aplikasi | Posisi label jalan di peta | Samar, posisi tidak diukur | Posisi label diperkirakan dari deskripsi laporan | Ukur posisi dari capture | Low |
| 3 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 4 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 5 | Layar aplikasi | Layar edit pickup dan layar setelah "Book Ride" diketuk | Tidak dibuka saat observasi | Tidak dibangun — isinya belum teramati | Observasi layar-layar itu lalu bangun | Medium |
| 6 | Layar aplikasi | Lokasi persis di tengah peta | Tertutup lingkaran blur abu-abu di gambar sumber | Lingkaran blur abu-abu ditampilkan apa adanya; lokasi tidak diisi | Tidak ada — memang tertutup di sumber | Low |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Top bar dengan chevron kembali "<" di kiri dan judul "Dropoff" bold hitam terpusat.
- Peta abu-abu muda / putih gading kira-kira 55% atas layar dengan label jalan verbatim "17th St", "Marigold St", "18th St", "19th St", "PORTERA HILL", "DOCKSIDE", "PIER 17".
- Lingkaran abu-abu blur lembut di tengah peta di bawah pill "Pickup".
- Pill putih mengambang "Pickup" dengan ikon pensil / edit kecil di kiri teks.
- Lembar bawah putih dengan sudut atas membulat berisi blok teks "A ride can arrive in 11 min" (bold hitam) dan "Prepare to meet at the pickup spot" (abu-abu kecil).
- Kartu putih sudut membulat dengan border tipis: baris 1 ikon pin outline, "Pickup" kiri, "8:18 pm" kanan; baris 2 ikon pin solid, "1225 Harbor St" bold kiri, "Bayport" abu-abu di bawah alamat, "8:25 pm" kanan; kedua baris dihubungkan garis putus-putus vertikal tipis.
- Tombol full-width sangat membulat berlatar gradien cokelat muda / emas-beige dengan teks gelap "Book Ride · $6.21".
- Bar hitam tipis home indicator di paling bawah tengah.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk tombol "Book Ride · $6.21", umpan balik ketuk pill "Pickup", umpan balik ketuk chevron kembali, gerakan peta, animasi masuk lembar bawah; semua durasi "tidak tercatat".
- Layar edit pickup dan layar setelah tombol "Book Ride · $6.21" diketuk.
- Lokasi persis di tengah peta (tertutup blur di gambar sumber).
- Tujuan chevron kembali dan pill "Pickup".
- Posisi persis label jalan di peta.
- Ukuran persis frame ponsel dan tiap elemen.
