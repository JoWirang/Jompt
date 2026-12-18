# Laporan Beda — ChronoBox House (iOS Browse & Discover)

- **URL Mobbin:** https://chronoboxhouse.example
- **JENIS:** Layar aplikasi iOS — browse & discover (satu layar; capture terpotong di tengah baris kartu)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Bagian bawah layar | Gambar berakhir di tengah baris kartu; tidak ada tab bar bawah atau home indicator yang terlihat | Baris kartu terpotong oleh tepi bawah frame (overflow tersembunyi); tidak ada tab bar bawah yang dibangun | Ukur posisi potongan dari capture | Low |
| 2 | Layar aplikasi | Foto hero | Foto orang piknik di tepi air, cahaya siang hangat | Blok placeholder warna hangat (sandybrown), tanpa foto asli | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Layar aplikasi | Foto kartu | Kartu 1 foto udara pulau palem biru kehijauan; kartu 2 foto senja Burj Khalifa | Blok placeholder warna (turquoise / darkslateblue), tanpa foto asli | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 4 | Layar aplikasi | Ikon kategori | Ikon berwarna datar (kincir ria, tenda, perahu, dst.) | Blok warna dengan glyph placeholder | Gambar ulang ikon sesuai aslinya | Low |
| 5 | Layar aplikasi | Kartu ke-3 | Hanya sebagian terlihat di tepi kanan, teks tidak terbaca | Kartu ketiga ditampilkan sebagai blok placeholder kosong tanpa teks | Amati kartu ke-3 lalu bangun | Medium |
| 6 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 7 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 8 | Layar aplikasi | Dropdown "Choose destination" | Tidak dibuka saat observasi | Tidak dibuka saat diklik (isi dropdown belum teramati) | Observasi isi dropdown lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon panah lokasi kecil, ikon sinyal, Wi-Fi, dan baterai.
- Baris search di atas foto hero: chevron kembali "<" kiri, pill tembus pandang "What do you want to do in ?" di tengah, ikon keranjang kanan — ketiganya putih.
- Headline hero "Things to do" putih bold besar di atas foto.
- Pill "Choose destination" putih dengan teks gelap, ikon pin lokasi kiri dan chevron bawah kanan, duduk setengah di atas foto / setengah di atas area putih.
- Area konten putih dengan sudut atas sedikit membulat yang menumpang foto.
- Grid kategori 4 kolom × 2 baris: "Overview", "Theme parks", "Camping", "Boat tours" / "Museums", "Spa & massages", "Skydiving", "Day trips" — label abu-abu gelap kecil rata tengah di bawah ikon.
- Pagination dots: satu titik oranye (aktif) dan satu titik abu-abu pucat.
- Kartu 1: "UAE" / "Explore >". Kartu 2: "Burj Khalifa At the Top ..." / "4.5 (5,161 reviews)" dengan bintang oranye / kuning / "From US$ 42.49" / "Best Price Guarant..." (terpotong).
- Indikator scroll horizontal tipis di bawah baris kartu.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk search field, dropdown "Choose destination", umpan balik ketuk ikon kategori, scroll horizontal baris kartu, perubahan pagination dots; semua durasi "tidak tercatat".
- Isi dropdown "Choose destination".
- Tujuan ikon kategori dan kartu-kartu.
- Isi kartu ke-3 dan kartu setelahnya — kartu ke-3 hanya sebagian terlihat, teks tidak terbaca.
- Apa yang ada di bawah baris kartu (termasuk ada tidaknya tab bar bawah) — gambar terpotong di situ.
- Tujuan chevron kembali dan ikon keranjang.
- Ukuran persis frame ponsel dan tiap elemen; posisi persis potongan baris kartu di tepi bawah frame.
