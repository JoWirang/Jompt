# Laporan Beda — Pica Collective (gabungan No. 1007)

Perbandingan antara situs asli (laporan inspeksi batch 162) dan build replika di `index.html`. Situs FULL, §8A 0/5.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Pica Collective" + tombol menu kanan atas | Dibangun apa adanya; tombol menu tanpa aksi | Tidak — tautan menu BELUM TERAMATI |
| 2 | Homepage | Hero | "WORK", "FROM", "(2020)", "TO", "(2025)", "100TH PROJECTS", "diverserangeofcreations" (satu rangkaian huruf tanpa spasi) + foto tangga hijau | Dibangun apa adanya; foto sebagai placeholder berlabel | Tidak |
| 3 | Homepage | Overview | "Overview" + paragraf Inggris (5 kategori: Creative, Exploration, Growth, Expression, Playfulness) + paragraf Jepang kecil abu | Paragraf Inggris dibangun verbatim; paragraf Jepang tidak dibangun (tidak dikutip) | Tidak — teks Jepang tidak tertangkap |
| 4 | Homepage | Kategori CREATIVE | "CREATIVE", "20 works with strong visual impact and free-spirited ideas.", "VIEW MORE →" | Dibangun apa adanya; "VIEW MORE →" tanpa aksi | Tidak |
| 5 | Homepage | Kategori Exploration | Heading + deskripsi tidak tertangkap di screenshot | Placeholder berlabel, tanpa teks karangan | Tidak — jangan dikarang (§11) |
| 6 | Homepage | Kategori GROWTH | "GROWTH", "20 works that showcase the growth of production skills.", "VIEW MORE →", "制作スキルの成長を示す20作品", "成長" + foto bunga oranye | Dibangun apa adanya; "VIEW MORE →" membuka view Growth | Tidak |
| 7 | Homepage | Kategori EXPRESSION | "EXPRESSION", "20 works that express emotions and ideas through visuals.", "VIEW MORE →" + foto interior gelap | Dibangun apa adanya; "VIEW MORE →" tanpa aksi | Tidak |
| 8 | Homepage | Kategori PLAYFULNESS | "PLAYFULNESS", "20 works that combine humor and playfulness.", "VIEW MORE →" + foto pink | Dibangun apa adanya; "VIEW MORE →" tanpa aksi | Tidak |
| 9 | Homepage | Learning | Kartu "MAKESOLO" ("A site that collects 50 personal projects", "Information", "© 2025") dan "ClipFrame" ("(VER.6)") | Dibangun sebagai kartu berlabel | Tidak |
| 10 | Homepage | Footer | Tidak tercapai dalam screenshot yang terbaca | Tidak dibangun | Tidak |
| 11 | Homepage | Transisi kategori (§8A r3) | Gambar + heading berganti saat scroll, satu kategori per guliran (pinned) | Section bertumpuk satu per layar, tanpa animasi pinned | Tidak — §8A r3 BELUM |
| 12 | Homepage | Hover "VIEW MORE →" (§8A r4) | Warna terbalik, tanpa gerak | Pembalikan warna seketika saat hover, tanpa transition | Tidak — §8A r4 BELUM |
| 13 | Halaman kedua | Growth | "Growth", deskripsi + Jepang + "成長", "ScrollDown", "Category Showreel", 9 karya (LiquidEffect Video, MouseTrail, InfinityImage, MonochromeLiquid, StableFluidsNoise, HeartDot, PNoise DeformedMesh, BlockShift, ReflectionQueen) | Dibangun sebagai view terpisah dalam file yang sama | Tidak |
| 14 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Heading + deskripsi Exploration (§11): tidak tertangkap saat observasi — placeholder berlabel, teks tidak dikarang.
- Paragraf Jepang Overview: tidak dikutip di laporan — tidak dibangun, tidak dikarang.
- Footer: tidak tercapai dalam screenshot yang terbaca — tidak dibangun, tidak dikarang.
- Foto kategori (tangga hijau, bunga oranye, interior gelap, pink): build memakai placeholder berlabel, bukan gambar karangan.
- Scroll pinned per kategori (§8A baris 3, BELUM): perilaku pinned yang lambat tidak direplika sebagai animasi; section dibangun bertumpuk.
- Hover "VIEW MORE →" (§8A baris 4, BELUM): instant swap warna — build tanpa transition. Nilai terminal transition opacity .4s ease tidak direplika karena tidak ada perubahan opacity yang teramati.
- Halaman kedua kategori selain Growth: tidak dibuka saat observasi — tombol "VIEW MORE →" kategori lain data-dead.
- Tautan menu: dilaporkan tertutup saat klik langsung dicoba — tombol menu tanpa aksi.
- Video reel section learning (terminal-only, `<video autoplay muted playsinline loop src="/video/reel-min.mp4">`): tidak teramati di screenshot — tidak dibangun, tidak ada durasi yang diukur.
- Tidak ada stand-in berdurasi di build; semua durasi §8A "tidak tercatat".
