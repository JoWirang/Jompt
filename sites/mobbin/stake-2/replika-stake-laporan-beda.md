# Laporan Beda — Metrik Group (iOS Account Setup)

- **URL galeri:** https://metrikgroup.example
- **JENIS:** Layar aplikasi iOS — account setup, langkah "Your details" (nama lengkap sesuai ID), langkah 2 dari 4
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman galeri dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-galeri (laporan-inspeksi-batch-06.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Field "Last name" — garis bawah "galeri" | Garis bawah merah bergelombang tipis di bawah "galeri" (artefak spellcheck iOS dari capture) | Garis bawah merah bergelombang diterapkan sebagai gaya teks | Catat sebagai artefak, bukan gaya desain | Low |
| 2 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 3 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 4 | Layar aplikasi | Langkah 1, 3, dan 4 account setup | Ada di alur, isinya tidak dibuka | Tidak dibangun — isinya belum teramati | Observasi langkah 1, 3, 4 lalu bangun | Medium |
| 5 | Layar aplikasi | Tujuan tombol "Continue" dan kontrol lain | Tidak terlihat di capture (tidak diklik) | Semua diberi data-dead, tidak menavigasi | Observasi alur lanjutan lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Progress indicator 4 segmen terpusat di bawah status bar: 2 pertama hitam solid, 2 terakhir abu-abu muda (langkah 2 dari 4).
- Heading "Your details" bold hitam rata kiri dan instruksi "Enter your full name as it appears on your ID, without initials." abu-abu dua baris.
- Empat field vertikal: "Title" (floating label, nilai "Mr", chevron bawah), "First name" (floating label, nilai "Alex"), "Middle name" (kosong — hanya placeholder abu-abu muda), "Last name" (floating label, nilai "galeri").
- Helper text di bawah field Middle name: "You must enter your middle name if you have one."
- Gap kosong putih besar (sekitar setengah tinggi layar) antara field Last name dan kontrol bawah.
- Baris checkbox: kotak hitam solid dengan centang putih (tercentang) dan teks "I confirm this name matches my ID."
- Tombol pill lebar penuh hitam "Continue" putih di paling bawah.
- Chrome halaman galeri (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika; tombol bundar putih melayang galeri di atas tombol "Continue" juga tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 4 belum teramati) — transisi progress indicator, umpan balik ketuk tombol "Continue", dropdown Title membuka, perubahan state checkbox; semua durasi "tidak tercatat".
- Isi pilihan dropdown Title selain "Mr".
- Isi langkah 1, 3, dan 4 account setup.
- Perilaku validasi Middle name (wajib diisi jika punya) — hanya helper text yang terlihat.
- Tujuan dropdown Title, checkbox, dan tombol "Continue".
- Ukuran persis frame ponsel dan tiap elemen.
