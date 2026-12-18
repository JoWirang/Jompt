# Laporan Beda — PulsePlay Press (iOS Order Status)

- **URL Mobbin:** https://pulseplaypress.example
- **JENIS:** Layar aplikasi iOS — order status (satu layar, tinggi — lebih dari satu viewport)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/1010 karena layar tinggi, sudut membulat) | Ukur dari capture | Low |
| 2 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 3 | Layar aplikasi | Layar setelah "Cancel order" diketuk | Konfirmasi pembatalan / refund (tidak dibuka) | Tidak dibangun — isinya belum teramati | Observasi layar itu lalu bangun | Medium |
| 4 | Layar aplikasi | Fungsi chevron / handle di atas kartu pertama | Tidak terlihat di capture | Ditampilkan apa adanya sebagai handle, ditandai data-dead | Observasi fungsinya lalu bangun | Low |
| 5 | Layar aplikasi | Perubahan langkah timeline dan estimasi waktu seiring waktu | Tidak diamati (capture statis) | Timeline ditampilkan statis pada langkah pertama yang aktif | Observasi perubahan status lalu bangun | Low |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai di atas band header abu-abu sedang.
- Header dengan panah kembali "←" di kiri dan nama restoran "Kooker Balti Jaam" gelap terpusat.
- Chevron / handle bawah kecil di tengah atas kartu putih pertama.
- Label kecil abu-abu terpusat "Estimated time of delivery" dan waktu sangat besar bold hitam "2:30 PM – 2:45 PM" (dengan "PM" huruf lebih kecil menaik setelah tiap jam).
- Timeline vertikal: langkah aktif lingkaran hijau dengan titik hijau dan teks gelap dua baris "Kooker Balti Jaam is confirming your order"; langkah berikut titik abu-abu pucat dengan teks abu-abu "Preparing your order", "The courier is on their way to Kooker Balti Jaam", "The courier is on their way to you".
- Baris "Cancel order" rata kiri dengan ikon "×" dalam lingkaran di kiri teks.
- Kartu kedua: nomor pesanan bold hitam "Order #DJM5I"; baris item "1 × Mini Pancakes (25 pcs.)" / "8,10 €"; baris menjorok abu-abu "Icing Sugar (0,10 €)" dan "Lots of icing sugar, please!"; divider; baris terakhir "Subtotal" / "8,10 €".
- Tidak ada baris delivery-fee atau total — replika berakhir di baris subtotal, tanpa baris tambahan.
- Bar hitam tipis home indicator tepat di bawah baris subtotal.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — perubahan langkah timeline, umpan balik ketuk "Cancel order", umpan balik ketuk panah kembali, perubahan estimasi waktu, gerakan kartu / sheet; semua durasi "tidak tercatat".
- Layar setelah "Cancel order" diketuk (konfirmasi pembatalan / refund).
- Tujuan panah kembali dan fungsi chevron / handle di atas kartu pertama.
- Perubahan langkah timeline dan estimasi waktu seiring waktu berjalan.
- Apa yang ada di bawah baris subtotal (jika ada) — konten berakhir di situ di capture.
- Ukuran persis frame ponsel dan tiap elemen.
