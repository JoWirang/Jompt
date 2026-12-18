# Laporan Beda — EchoShift 10 (iOS Select / Account Setup)

- **URL Mobbin:** https://echoshift10.example
- **JENIS:** Layar aplikasi iOS — Account setup, pilih status pekerjaan (single-choice list)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 2 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 3 | Layar aplikasi | Ikon gembok catatan keamanan | Ikon gembok kecil abu-abu | Glyph placeholder (simbol kunci) | Pakai ikon asli bila tersedia | Low |
| 4 | Layar aplikasi | Perilaku pemilihan baris (radio terisi) | Tidak ada yang dipilih saat observasi | Semua radio tampil kosong; baris diberi data-dead, tidak mengubah state | Observasi state terpilih lalu bangun | Medium |
| 5 | Layar aplikasi | Langkah berikutnya dan langkah 1, 3, 4, 5 | Tidak dibuka saat observasi | Tidak dibangun — tombol "Continue" dan "×" diberi data-dead | Observasi langkah lain lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Baris atas: tombol tutup "×" hitam kecil di kiri dan teks "2 of 5" di kanan.
- Progress bar tipis: segmen hitam sekitar dua per lima lebar di atas track abu-abu sangat muda.
- Heading dua baris "What is your" / "employment status?" bold hitam besar rata kiri.
- Subtext dua baris "We ask this to help us understand your" / "financial situation." abu-abu.
- Enam baris pilihan abu-abu muda pucat dengan label hitam kiri dan lingkaran radio kosong kanan, urutan: "Full-Time", "Part-Time", "Self-Employed", "Student", "Unemployed", "Retired" — tidak ada yang terpilih.
- Catatan keamanan dengan ikon gembok: "We use bank-level security and 256-bit encryption to help keep your information safe."
- Tombol pill full-width hijau terang "Continue" + home indicator hitam di bawahnya.
- TIDAK ADA tab bar bawah di layar ini.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — pemilihan baris status pekerjaan, perubahan single-select, ketuk "×", ketuk "Continue", dan perubahan progress bar; semua durasi "tidak tercatat".
- State terpilih baris radio (tidak ada yang dipilih saat observasi).
- Tujuan tombol tutup "×".
- Langkah berikutnya setelah "Continue" dan isi langkah 1, 3, 4, 5.
- Ukuran persis frame ponsel dan tiap elemen.
