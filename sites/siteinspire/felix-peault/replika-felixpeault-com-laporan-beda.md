# Laporan Beda — Henrik Solberg 56 (gabungan No. 877)

Perbandingan antara situs asli (laporan inspeksi batch 136) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Slideshow hero | Foto berubah selama idle 12 detik tanpa scroll/hover, dan lagi antar screenshot saat hover — time-based | Slideshow auto-advance asli: interval 2,75 detik (2750 ms); crossfade keluar 1 detik + masuk mulai 575 ms (durasi 1 detik); dijeda saat tab tersembunyi | Tidak — FILL §8A r1 (terminal: setInterval 2750 ms; keluar 1000 ms inOutQuart; masuk offset 575 ms, 1000 ms outQuart) |
| 2 | Homepage | Foto slideshow | 12 foto di set awal (8 teramati di screenshot) | 8 placeholder [GAMBAR] berlabel sesuai 8 foto yang teramati | Tidak — foto ke-9 s.d. ke-12 tidak tertangkap di screenshot, jangan dikarang; §11 |
| 3 | Homepage | Headline | Load 2 penuh: "Observations of a world in motion and a quest for unordinary moments within the ordinary, captured by Henrik Solberg 56."; load 1 terpotong di tepi bawah | Headline penuh seperti load 2 | Tidak — keadaan terpotong load 1 dicatat §11, tidak direplika sebagai potongan |
| 4 | Homepage | Load 1 | Belum ada foto terlihat (gambar pending) | Foto pertama langsung terlihat | Tidak — keadaan pending adalah load, bukan desain; §11 |
| 5 | Homepage | Navigasi | "Series ◦ Elsewhere ◦ Info"; hover "Series" menjadi lebih berat/tebal; kursor pointer | Dibangun apa adanya; hover "Series" menebalkan kata | Tidak — §8A r2 BELUM (tanpa gerak); terminal-only transisi font-weight/letter-spacing .5s, hover weight 800, letter-spacing -.02em |
| 6 | Homepage | Monogram + gradien | "H" raksasa kiri atas, "S" raksasa kiri bawah; gradien biru-ke-hijau-ke-pucat | Dibangun apa adanya (F/P raksasa, gradien biru–hijau–krem) | Tidak |
| 7 | Homepage | Footer | Tidak ada footer; satu viewport; bagian bawah (tombol End) komposisi sama dengan foto berbeda | Satu viewport, tanpa footer | Tidak — §11 |
| 8 | Homepage | Hover foto | Tidak ada overlay/label; foto berubah ke slide berikutnya | Tanpa overlay/label; foto berubah lewat timer | Tidak |
| 9 | Series (halaman kedua) | Konten | "Henrik Solberg 56 / Photographer, art director and designer working worldwide." / kapal terdampar di gurun di bawah pohon miring / "Outskirts of Eden" / "2025" / "Series :" tebal di kanan / lima dot, dot pertama terisi | View Series dibangun di file yang sama dengan isi tersebut | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto ke-9 s.d. ke-12 dari set slideshow (§8A baris 1): situs asli memakai 12 foto awal, tetapi hanya 8 yang tertangkap di screenshot observasi — 4 foto sisanya tidak dibangun, tidak dikarang.
- Headline terpotong load 1 dan foto pending load 1: keadaan load pertama, bukan desain — build menampilkan headline penuh dan foto pertama langsung.
- Scroll memajukan foto di situs asli: build hanya memajukan foto lewat timer (auto-advance) — perilaku scroll tidak direplika sebagai pemicu terpisah.
- Hover nav (§8A baris 2, BELUM): hanya perubahan bobot, tanpa gerak — build menebalkan kata saat hover; transisi terminal .5s (font-weight/letter-spacing) terminal-only, bukan fill.
- Tidak ada stand-in berdurasi di build; satu-satunya animasi berwaktu adalah slideshow (nilai FILL terukur §8A r1, bukan stand-in).
