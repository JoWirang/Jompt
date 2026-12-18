# Laporan Beda — OrbitQuest House (iOS Acknowledgement & Success)

- **URL Mobbin:** https://orbitquesthouse.example
- **JENIS:** Layar aplikasi iOS — acknowledgement & success (satu layar, tinggi — halaman digulir untuk membaca bottom navigation)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ilustrasi hero hijau | Lanskap hijau bergaya — bukit / ladang hijau gelap bergulung di bawah langit hijau pucat (gambar) | Blok placeholder berwarna deskriptif: langit honeydew dengan dua bukit forestgreen / darkgreen berbentuk elips | Ganti dengan gambar asli bila tersedia | Low |
| 2 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/1010 karena layar tinggi, sudut membulat) | Ukur dari capture | Low |
| 3 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 4 | Layar aplikasi | Kelanjutan kalimat disclaimer | Terpotong di "…deducting the OrbitQuest House platform", tersembunyi di balik tombol | Ditampilkan terpotong persis sampai titik itu, tanpa dilengkapi | Tidak ada — memang terpotong di sumber | Low |
| 5 | Layar aplikasi | Layar setelah "Choose this fund" diketuk dan isi tab bottom navigation lain | Tidak dibuka saat observasi | Tidak dibangun — isinya belum teramati | Observasi layar-layar itu lalu bangun | Medium |
| 6 | Layar aplikasi | Perilaku toast (auto-dismiss atau tidak) | Tidak bisa diamati dari screenshot statis | Toast ditampilkan statis sebagai banner | Observasi perilaku toast lalu bangun | Low |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Toast banner kartu putih membulat dengan bayangan lembut yang menimpa bagian atas gambar hero: "Congrats, you're all set!" (bold hitam) dan "Your portfolio is ready. Invest in hundreds of stocks and ETFs from as little as €1." (lebih kecil, gelap).
- Judul bold hitam besar rata kiri "Mindful".
- Subjudul kecil abu-abu rata kiri "Ready-made fund".
- Paragraf kecil abu-abu / gelap rata kiri: "This could be a good choice if you're not looking to take a lot of risk, and happy with less potential returns. It's great for those looking to invest towards a mid-term goal, such as saving up for an important purchase."
- Kartu "Estimated returns" dengan border tipis abu-abu muda dan sudut membulat: header "Estimated returns" bold hitam kiri dan "2.1%" di dalam pill hijau mint pucat kanan; teks "If you invest 10.000€ now, in 5 years your returns would be up to:"; tiga kolom "Unfavorable" / "€9,810.00" (emas / cokelat muda), "Average" / "€11,100.00" (teal gelap, bold dan lebih besar), "Favorable" / "€12,740.00" (teal); bar tersegmentasi horizontal emas, teal gelap, dan teal di bawah angka.
- Disclaimer kecil abu-abu yang terpotong persis di "These returns are before fees, based on moderate market conditions over a 5 year period and aren't a reliable indicator of future performance. You can calculate the net returns by deducting the OrbitQuest House platform" — tanpa dilengkapi.
- Tombol full-width sangat membulat berlatar teal / hijau gelap dengan teks putih "Choose this fund".
- Bottom navigation bar putih lima item: "Home" (ikon list / tumpukan), "Finances" (ikon grafik batang), "Investments" (ikon grafik, teal — tab aktif), "Benefits" (ikon kartu bertumpuk), "Cards" (ikon kartu); label tidak aktif hitam / abu-abu.
- Tidak ada home-indicator bar — replika tidak menambahkannya.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — toast muncul / hilang sendiri (auto-dismiss), umpan balik ketuk tombol "Choose this fund", perpindahan tab bottom navigation, animasi masuk kartu "Estimated returns" / bar tersegmentasi, animasi muncul / fade-in judul "Mindful" dan paragraf; semua durasi "tidak tercatat".
- Kelanjutan kalimat disclaimer setelah "…deducting the OrbitQuest House platform".
- Apakah toast "Congrats, you're all set!" hilang sendiri (auto-dismiss).
- Layar setelah tombol "Choose this fund" diketuk.
- Isi tab bottom navigation lain ("Home", "Finances", "Benefits", "Cards").
- Bentuk persis ilustrasi hero hijau (hanya dideskripsikan).
- Ukuran persis frame ponsel dan tiap elemen.
