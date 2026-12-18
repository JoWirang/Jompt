# Laporan Beda — PixelDrift West (iOS Browse & Discover)

- **URL Mobbin:** https://pixeldriftwest.example
- **JENIS:** Layar aplikasi iOS — browse & discover, halaman "Deals" (satu layar; bottom navigation terlihat penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Logo merchant | Jimmy John's — lingkaran hitam dengan tanda "JJ" merah; Five Guys — lingkaran merah solid dengan teks putih "FIVE GUYS" | Logo digambar sebagai lingkaran berwarna dengan teks placeholder ("JJ" / "FIVE GUYS") | Pakai logo asli saat tersedia | Low |
| 2 | Layar aplikasi | Ikon bottom navigation | Ikon rumah, dua panah transfer, dua orang, bintang, orang di lingkaran | Glyph placeholder (⌂, ⇄, ☷, ★, ☺) | Gambar ulang ikon sesuai aslinya | Low |
| 3 | Layar aplikasi | Ikon lonceng & jam | Ikon outline gelap tipis | Ikon digambar sebagai SVG outline sederhana | Gambar ulang ikon sesuai aslinya | Low |
| 4 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 5 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 6 | Layar aplikasi | Perilaku tombol "Activate" | Tidak diuji saat observasi | Tombol "Activate" tidak melakukan apa-apa saat diklik (perilaku belum teramati) | Observasi perilaku aktivasi lalu bangun | Medium |
| 7 | Layar aplikasi | Filter chips lain | "Featured" dan "Gas" tidak dipilih saat observasi | Chip lain tidak mengubah daftar saat diklik (perubahan daftar belum teramati) | Observasi daftar tiap filter lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Baris atas: ikon lonceng kiri jauh dan ikon jam / sejarah kanan jauh.
- Judul "Deals" besar bold hijau sangat gelap, rata kiri.
- Filter chips: "Featured" dan "Gas" (putih, border abu-abu muda, teks gelap), "Food and drinks" terpilih (latar hijau gelap, teks putih).
- Lima baris deal dengan divider abu-abu sangat muda: Jimmy John's "16% cash back" "0.17 miles", Jimmy John's "16% cash back" "0.25 miles", Jimmy John's "16% cash back" "0.50 miles", Five Guys "21% cash back" "0.50 miles", Jimmy John's "20% cash back" "0.57 miles" — tiap baris dengan tombol "Activate" abu-abu muda pucat di kanan.
- Bottom navigation: "Home" / "Move" / "Pay" / "Deals" (aktif, hijau gelap, ikon bintang) / "Profile" + home indicator gelap di bawahnya.
- Baris 5 ("0.57 miles") ditampilkan penuh — di laporan, teks ini sebagian tertutup tombol Mobbin di load pertama tapi terbaca di load kedua.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — perubahan chip terpilih, umpan balik ketuk tombol "Activate", pergantian halaman via bottom navigation, umpan balik ketuk ikon lonceng, umpan balik ketuk ikon jam / sejarah; semua durasi "tidak tercatat".
- Tujuan ikon lonceng dan ikon jam / sejarah.
- Perubahan daftar saat chip filter lain dipilih.
- Perilaku tombol "Activate".
- Halaman tujuan item bottom navigation lain ("Home", "Move", "Pay", "Profile").
- Baris deal di bawah baris 5 (jika ada).
- Ukuran persis frame ponsel dan tiap elemen.
