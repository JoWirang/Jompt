# Laporan Beda — VoxelForge Works (gabungan No. 1032)

Perbandingan antara situs asli (laporan inspeksi batch 167) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | "VoxelForge Works", "APPLICATIONS", "MISSION", "PROCESS", "TEAM" (biru terang di latar krem) | Dibangun apa adanya; hanya "APPLICATIONS" yang membuka view | Tidak |
| 2 | Homepage | Hero | Foto protein putih seperti dadih + "HERE'S THE FUTURE OF PROTEIN" (krem sangat besar) + sub-teks terpotong panel cookie "…ein functionality with" / "…ough precision fermentation." | Dibangun apa adanya; foto sebagai kotak berlabel [GAMBAR]; hero tampil lengkap (kondisi load 2+) | Tidak |
| 3 | Homepage | Hero load 1 | Kosong krem tanpa judul di load 1; muncul di load 2+ (§8A r1 BELUM) | Build menampilkan hero lengkap | Tidak — §8A r1 BELUM, beda antar load dicatat |
| 4 | Homepage | CTA | "EXPLORE INGREDIENT APPLICATIONS" (pill kuning) | Dibangun apa adanya; membuka view Applications | Tidak |
| 5 | Homepage | Section | "PROTEIN." / "WE'RE CHANGING" / "THE RECIPE." + "MORE ABOUT OUR PROCESS" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Section casein | "ENHANCED CASEIN", "Sustainably Crafted. Unbelievably Functional.", "VoxelForge Works's", "is made through precision fermentation to deliver high purity and versatile functionality. From clea", "TALK TO OUR TEAM" | Dibangun apa adanya; fragmen "From clea" dibiarkan terpotong | Tidak |
| 7 | Homepage | Baris logo pers | "Galileo", "Tagesspiegel", "Vegconomist", "3sat", "brand eins", "greenqueen", "Berliner Zeitung" | Dibangun apa adanya sebagai teks | Tidak |
| 8 | Homepage | Baris logo pers — gerak | Tidak ada gerakan yang tercatat (§8A r2 BELUM) | Baris statis, tanpa marquee | Tidak — §8A r2 BELUM |
| 9 | Homepage | WHAT'S NEW? | "WHAT'S NEW?", "Fresh from the fermenter: new thinking on protein and what's next at VoxelForge Works.", "ALL", "MORE", 4 judul berita (satu terpotong: "…PRECISION FERMENTATI") | Dibangun apa adanya; judul terpotong dibiarkan apa adanya | Tidak |
| 10 | Homepage | Hover tombol "MORE" | Tidak ada perubahan terlihat (§8A r3 BELUM) | Tanpa efek hover | Tidak — §8A r3 BELUM |
| 11 | Homepage | Panel cookie kiri-bawah | Panel kecil non-covering, tidak diklik | TIDAK dibangun — teksnya hanya di §12 | Tidak — sesuai aturan cookie |
| 12 | Homepage | Footer | Tautan navigasi + sosial + "HERE'S OUR PRIVACY POLICY ." + "© 2026 VoxelForge Works FOODS GMBH —" + "IMPRINT" | Dibangun apa adanya (baris cookie footer hanya di §12) | Tidak |
| 13 | Applications | Halaman kedua | Heading "PROTEIN LIKE YOU'VE NEVER ALWAYS KNOWN" — "NEVER" dan "ALWAYS" bertumpuk; sub-teks "…n purity and versatile functionality. No lactose. No" | Dibangun sebagai view terpisah; "NEVER"/"ALWAYS" dibangun bertumpuk apa adanya | Tidak |
| 14 | Homepage | Scrollbar horizontal | Terlihat di bawah screenshot load final | Tidak direplika (artefak tampilan) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero protein asli — dibangun sebagai kotak berlabel [GAMBAR].
- Panel cookie kiri-bawah + baris cookie footer — TIDAK dibangun; teksnya hanya di §12 spesifikasi/prompt.
- Hero load 1 yang kosong — build menampilkan hero lengkap (kondisi load 2+); perbedaan antar load dicatat di §8A r1.
- Gerakan marquee logo pers (§8A r2, BELUM) dan hover "MORE" (§8A r3, BELUM): tidak ada gerak tertangkap — build statis.
- Inspeksi terminal diblokir (curl HTTP 000) — tidak ada nilai terukur; tidak ada fill §8A.
- Halaman Mission / Process / Team — tidak dibuka → tidak dibangun.
- Tidak ada stand-in di build situs ini.
