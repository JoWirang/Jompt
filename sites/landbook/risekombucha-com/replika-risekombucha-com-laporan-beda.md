# Laporan Beda — Loom & Field Group (gabungan No. 1029)

Perbandingan antara situs asli (laporan inspeksi batch 166) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero muncul saat load (§8A r1) | Screenshot pertama load 1 menunjukkan hero putih kosong; screenshot berikutnya di load yang sama menampilkan hero penuh | Dibangun sebagai hero yang sudah termuat (state akhir) + §11 | Tidak — §8A r1 BELUM (loading) |
| 2 | Homepage | Hero carousel "1 / 3" (§8A r2) | Slide 1 ditampilkan di semua screenshot atas; tidak ada pergantian slide tertangkap; autoplay hero NONAKTIF (terkomentari di kode) | Dibangun slide 1 STATIS, tanpa carousel yang berjalan, indikator "1 / 3" + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Pita marquee "Loom & Field Group up!™" (§8A r3) | Dua screenshot pada posisi scroll yang sama menunjukkan wording di tempat yang sama; gerakan tidak tercatat | Dibangun sebagai pita statis dengan wording berulang + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Flavour carousel "1 / 13"–"13 / 13" (§8A r4) | Kartu masih di screenshot; tidak ada pergantian slide tertangkap | Dibangun sebagai deretan 13 kartu rasa yang terlihat penuh (state akhir), indikator "1 / 13" + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "Products" (§8A r5) | Tidak ada perubahan terlihat di screenshot setelah hover | Dibangun tanpa efek hover | Tidak — §8A r5 BELUM (hover tanpa gerak) |
| 6 | Homepage | Hover "Find your Loom & Field Group" (§8A r6) | Tidak ada perubahan terlihat di screenshot setelah hover | Dibangun tanpa efek hover | Tidak — §8A r6 BELUM (hover tanpa gerak) |
| 7 | Homepage | Header (§8A r7) | Header tetap di atas saat scroll | Dibangun fixed di atas + §11 | Tidak — §8A r7 BELUM (sticky/fixed) |
| 8 | Homepage | Strip carousel gambar | Sebagian terpotong di tepi kiri: fragmen "hing", "or", "lf" | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak — fragmen terpotong apa adanya |
| 9 | Homepage | Heading "Canada's favourite, crafted in Montreal" | Heading section, terlihat di bawah flavour carousel | Dibangun sebagai heading di bawah flavour carousel + §11 | Tidak |
| 10 | /products | Nama rasa di bawah botol | Berada di bawah lipatan screenshot dan tidak dikutip | Tidak dibangun; kartu produk hanya menampilkan label "New!" dan "2g sugar" yang teramati + §11 | Tidak — tidak teramati |
| 11 | /products | Halaman kedua Products | "A flavour for every feeling" + paragraf + filter "All", "Low Sugar", "New", "Original" + "2g sugar" pada beberapa kartu botol | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero blank lalu muncul (§8A r1, BELUM): loading — dibangun state hero yang sudah termuat + §11.
- Hero carousel (§8A r2, BELUM): hanya slide 1 yang pernah tertangkap, autoplay nonaktif — dibangun slide 1 statis + §11.
- Marquee "Loom & Field Group up!™" (§8A r3, BELUM): gerakan tidak tercatat — dibangun pita statis + §11.
- Flavour carousel (§8A r4, BELUM): tidak ada pergantian slide tertangkap — dibangun deretan kartu penuh tanpa gerakan + §11.
- Hover Products / Find your Loom & Field Group (§8A r5–r6, BELUM): tanpa gerak — dibangun tanpa efek hover.
- Header sticky (§8A r7, BELUM): dibangun fixed di atas, tanpa durasi gerak.
- Slide 2 dan 3 hero carousel: tidak pernah tertangkap — tidak dibangun.
- Nama rasa di halaman Products: di bawah lipatan screenshot, tidak dikutip — tidak dibangun.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada teks cookie di situs ini.
