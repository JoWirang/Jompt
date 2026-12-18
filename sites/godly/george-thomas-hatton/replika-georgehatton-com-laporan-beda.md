# Laporan Beda — Oakhaven Studio 50 Oakhaven Studio 50 (gabungan No. 344)

Perbandingan antara situs asli (laporan inspeksi batch 29 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layout | Satu viewport tetap, latar putih polos, 4 kolom teks sans-serif hitam kecil tebal, tanpa header/menu/footer, tanpa scrollbar | Sama, 4 kolom grid | Tidak |
| 2 | Homepage | Paragraf pengantar | "Oakhaven Studio 50 Oakhaven Studio 50 is a Creative Director, Graphic Designer and Founder of Studio Oakhaven Studio 50, with an international clientele and network. Previous experience includes 2×4 in New York City, Studio Claus Due in Copenhagen, and Art Gallery of New South Wales in Sydney. Please contact to discuss potential collaborations or commissions. A detailed portfolio is available upon request." | Sama, verbatim ("2×4") | Tidak |
| 3 | Homepage | CONTACT | "CONTACT" ; "Email ↗" ; "LinkedIn ↗" ; "Instagram ↗" | Sama | Tidak |
| 4 | Homepage | CLIENTS AND COLLABORATORS | 34 nama, termasuk "2 x 4" (dengan spasi), "Septembre00", "Wasted Talent Magazine" | Sama, 34 nama | Tidak |
| 5 | Homepage | PRESS + CREDITS | 8 entri PRESS ("SOOT, 2025" s.d. "It's Nice That × Lecture in Progress, 2017"), "Design Studio Oakhaven Studio 50", "Development Louis Wyeeeth", "© 2025 Oakhaven Studio 50. All Rights Reserved" | Sama, verbatim ("DrivenxDesign", "Louis Wyeeeth") | Tidak |
| 6 | Homepage | Hover tautan | Tautan yang di-hover berubah abu-abu seketika (perubahan instan, bukan animasi) | Hover mengubah warna tautan menjadi abu-abu secara instan, tanpa transisi | Tidak |
| 7 | Homepage | Animasi | Tidak ada yang teramati; CSS terminal mengonfirmasi NOL animation/transition/keyframes | Tidak ada animasi di build | Tidak |
| 8 | Halaman kedua | Studio Oakhaven Studio 50 | Situs eksternal (oakhavenstudio50.example): "Studio Oakhaven Studio 50", "(Formerly Studio Oakhaven Studio 50)", "Creative Direction and Graphic Design Studio", "Biarritz, London, Sydney.", "Instagram, Email", "Temporary Site" | Tidak direplika sebagai bagian build; didokumentasikan di §7 dan §12 spesifikasi | Tidak — situs eksternal, bukan halaman situs ini |
| 9 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua adalah situs eksternal (oakhavenstudio50.example) — didokumentasikan di §7 dan §12, tidak direplika sebagai bagian dari build situs oakhavenstudio50.example.
- Tidak ada gambar di situs ini; tidak ada placeholder gambar yang diperlukan.
- Tidak ada animasi apa pun di situs ini (dikonfirmasi pengamatan browser dan CSS terminal); build jujur statis.
