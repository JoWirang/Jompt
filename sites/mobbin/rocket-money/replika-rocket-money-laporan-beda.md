# Laporan Beda — SynthDrive West (iOS Achievements & Awards)

- **URL Mobbin:** https://synthdrivewest.example
- **JENIS:** Layar aplikasi iOS — achievements & awards (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Isi progress bar milestone & cincin progres | Sekitar dua pertiga (milestone) dan sekitar setengah (cincin "Save for Vacation") — perkiraan visual, tidak diukur | Milestone 66%, cincin 50% (dasharray 94 dari 188) | Ukur dari capture | Low |
| 2 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 3 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 4 | Layar aplikasi | Ilustrasi celengan babi, cincin progres, ilustrasi payung / pantai, ikon badge heksagonal | Gambar / grafis | Blok / glyph placeholder berwarna deskriptif (lingkaran pink + koin emas, cincin SVG, ☂, heksagon hijau / emas / abu-abu) | Ganti dengan gambar asli bila tersedia | Low |
| 5 | Layar aplikasi | Layar setelah kartu milestone diketuk / layar tab lain | Tidak dibuka | Tidak dibangun — isinya belum teramati | Observasi layar setelahnya lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai (putih di atas area merah).
- Header: ikon gear / pengaturan (kiri); "Goals" putih terpusat; ikon plus dalam lingkaran (kanan); area header gradien merah gelap ke merah-pink.
- Kartu streak putih: ilustrasi celengan babi pink kecil dengan koin emas di kiri angka besar bold "4", "Deposits in a row", "That's your best streak!", "$54" / "Last 30 Days", "$25.00" / "Last Deposit".
- Kartu milestone putih: ikon badge bintang emas kecil, "1 deposit left to next milestone." dengan chevron kanan, progress bar horizontal terisi biru sekitar dua pertiga.
- Latar abu-abu sangat pucat di bawah area merah; heading kecil abu-abu huruf besar "MY GOALS".
- Kartu "Save for Vacation": "$25" besar bold, "saved of $50", cincin progres terisi biru sekitar setengah, baris 8 badge heksagonal (2 pertama berwarna: tunas / daun hijau dan bintang emas; 6 sisanya abu-abu).
- Kartu "Save for an Emergency": "$0" besar bold, "saved of $50", cincin progres kosong, baris 8 badge heksagonal (3 pertama berwarna: tunas / daun hijau dan dua bintang emas; 5 sisanya abu-abu), "Deposits paused since October 15" dengan link "Resume" bergaris bawah.
- Tab bar bawah putih "Dashboard" / "Recurring" / "Spending" / "Transactions" / "More" ("More" merah, tampak terpilih, dengan garis merah pendek di atasnya); TIDAK ADA tombol plus tengah terpisah — item tengahnya adalah "Spending".
- Tidak ada yang terpotong di layar ini — seluruh layar terlihat penuh.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk ikon gear / pengaturan, ikon plus dalam lingkaran, kartu milestone, link "Resume", dan animasi cincin progres / progress bar saat layar dimuat; semua durasi "tidak tercatat".
- Tujuan ikon gear / plus, kartu milestone, link "Resume", dan item tab bar.
- Persentase persis isi progress bar milestone dan cincin progres "Save for Vacation" (hanya perkiraan visual).
- Urutan / jenis persis tiap badge heksagonal di luar yang dideskripsikan (tunas / daun hijau, bintang emas).
- Ukuran persis frame ponsel dan tiap elemen.
