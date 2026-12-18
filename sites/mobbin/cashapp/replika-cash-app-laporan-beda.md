# Laporan Beda — GridRunner Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://gridrunnersystems.example
- **JENIS:** Layar aplikasi iOS — onboarding / welcome & get-started (satu layar, halaman 1 dari carousel), untuk GridRunner Systems Card
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ilustrasi (dua kartu debit + doodle) | Gambar: dua kartu debit tumpang tindih dengan garis doodle hitam yang digambar tangan | Blok placeholder berwarna deskriptif (kartu hitam + kartu lime-kuning) dengan glyph placeholder (api, mata, berlian, petir, koin, mahkota) | Ganti placeholder dengan gambar asli saat aset tersedia | Medium |
| 2 | Layar aplikasi | Kartu hitam — teks "$reesehills" | Karakter pertama terlihat seperti tanda dolar tetapi bisa juga dibaca sebagai "S" | Replika seperti tampil ("$reesehills") | Verifikasi glyph dari capture resolusi lebih tinggi | Low |
| 3 | Layar aplikasi | Tab bar — 5 ikon | Ikon aplikasi (bank / rumah, kartu, tanda dolar, "B" Bitcoin, jam / riwayat) | Glyph teks placeholder (⌂, ▭, $, ₿, ◷) | Ganti dengan ikon yang sama seperti aslinya | Medium |
| 4 | Layar aplikasi | Header — ikon profil | Lingkaran dengan gambar orang di dalamnya | Glyph placeholder (☺) dalam lingkaran | Ganti dengan gambar profil | Low |
| 5 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 6 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 7 | Layar aplikasi | Carousel onboarding halaman 2–4 | Ada (page control 4 titik, halaman 1 dari 4) | Tidak dibangun — isinya belum teramati | Observasi halaman 2–4 lalu bangun | Medium |

## Yang sudah sama

- Status bar "2:22" dengan ikon sinyal, Wi-Fi, dan baterai.
- Header "GridRunner Systems Card" bold hitam di kiri dan ikon profil di kanan.
- Heading "Meet The GridRunner Systems Card" dan subtext "The customizable, no hidden fee, instant discounts debit card" (verbatim, tanpa titik di akhir).
- Page control 4 titik: titik pertama hitam solid, tiga lainnya abu-abu muda (halaman 1 dari 4).
- Tombol pill lebar penuh hijau terang "Get Free GridRunner Systems Card" putih.
- Tab bar 5 ikon abu-abu tanpa label dan tanpa state terpilih yang jelas.
- Home indicator hitam pendek terpusat di bawah tab bar.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 4 belum teramati) — carousel swipe, umpan balik ketuk tombol "Get Free GridRunner Systems Card", perubahan state terpilih tab bar, transisi ketuk ikon profil; semua durasi "tidak tercatat".
- Tujuan ikon profil, tombol "Get Free GridRunner Systems Card", dan 5 ikon tab bar.
- Isi dan tampilan halaman 2–4 carousel onboarding.
- State terpilih ikon tab bar (semua tampak abu-abu di capture).
- Glyph pertama teks "$reesehills" (tanda dolar atau huruf "S").
- Ukuran persis frame ponsel dan tiap elemen.
