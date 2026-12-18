# Laporan Beda — GridRunner One (iOS Checkout)

- **URL Mobbin:** https://gridrunnerone.example
- **JENIS:** Layar aplikasi iOS — checkout, langkah 1 "Contact details" (satu layar; capture berakhir di baris checkbox SMS)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Baris checkbox SMS di tepi bawah | Hanya setengah atas checkbox dan teks "Get SMS/RCS messages from GridRunner One with special offers" yang terlihat; terpotong di tepi bawah capture | Baris checkbox ditampilkan dengan overflow tersembunyi di tepi bawah frame (hanya setengah atas yang terlihat) | Ukur posisi potongan dari capture | Low |
| 2 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 3 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 4 | Layar aplikasi | Accordion "Price breakdown (USD)" | Tertutup; isi rincian tidak terlihat | Accordion tidak dibuka saat diklik (isi rincian belum teramati) | Observasi isi accordion lalu bangun | Medium |
| 5 | Layar aplikasi | Langkah 2 "Activity" dan 3 "Payment" | Ada di step indicator, isinya tidak dibuka | Tidak dibangun — isinya belum teramati | Observasi langkah 2–3 lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Header dengan chevron kembali di kiri dan judul "Checkout | GridRunner One" bold hitam terpusat (tanpa ikon lain).
- Band hijau mint pucat full-width "Price breakdown (USD)" dengan chevron bawah di kiri dan "$25.66" bold di kanan (accordion tertutup).
- Step indicator 3 langkah: "1 Contact" lingkaran hitam solid + kata bold hitam; "2 Activity" dan "3 Payment" lingkaran outline abu-abu + kata abu-abu, dipisah chevron kecil abu-abu.
- Heading "Contact details" dan paragraf "We'll use this information to send you confirmation and updates about your booking" (verbatim, tanpa titik di akhir).
- Field "First name" ("Alex") dan "Last name" ("Smith") putih dengan border abu-abu muda.
- Field "Email" ("hello@gridrunnerone.example") ber-fill abu-abu muda (terlihat terkunci), dengan ikon info "i" kecil.
- Kotak info hijau mint pucat di bawah field email: "Your booking confirmation will be sent to" / "hello@gridrunnerone.example".
- Baris "Phone number" dengan ikon info "i": country selector "(+1) United" (sekitar sepertiga lebar) dan field telepon "(650) 213-7390" (sekitar dua pertiga).
- Baris checkbox SMS "Get SMS/RCS messages from GridRunner One with special offers" terpotong di tepi bawah; tidak ada tombol continue atau teks tambahan di bawahnya.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — accordion price breakdown, umpan balik ketuk chevron kembali, perubahan step indicator, umpan balik ketuk ikon info, perubahan state checkbox SMS; semua durasi "tidak tercatat".
- Isi rincian accordion "Price breakdown (USD)" saat dibuka.
- Isi langkah 2 "Activity" dan langkah 3 "Payment".
- Apa yang ada di bawah baris checkbox SMS (termasuk ada tidaknya tombol continue) — capture terpotong di situ.
- State checkbox SMS (tercentang atau tidak) — hanya tampak belum tercentang sejauh yang bisa dilihat.
- Tujuan chevron kembali, ikon info "i", dan country selector "(+1) United".
- Ukuran persis frame ponsel dan tiap elemen; posisi persis potongan baris checkbox di tepi bawah frame.
