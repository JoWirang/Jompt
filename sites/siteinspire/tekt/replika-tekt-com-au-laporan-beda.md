# Laporan Beda — Clearway 30 (gabungan No. 879)

Perbandingan antara situs asli (laporan inspeksi batch 136) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Sangat blur di load awal (cokelat-hijau pekat), tajam belakangan (rumah kaca bertiang di hutan, interior hangat) | Placeholder [GAMBAR] berlabel yang langsung tajam; transisi blur tidak direplika | Tidak — §8A r1 BELUM, bukan animasi terukur; mekanisme terminal-only (placeholder LQIP Gatsby + fade opacity 500 ms, tanpa filter blur di hero) |
| 2 | Homepage | Header | Frame blueprint transparan di atas hero; berubah jadi bar putih setelah scroll | Dibangun seperti pertama terlihat (frame blueprint transparan); tidak berubah saat scroll | Tidak — §8A r2 BELUM (ditentukan posisi scroll); kandidat terminal .5s ease BUKAN fill |
| 3 | Homepage | Accordion "Value" | Terbuka, menampilkan "As modular builders, we balance cost efficiency..." | Dibangun terbuka; baris lain tertutup, bisa diklik (tukar instan, tanpa animasi) | Tidak — §8A r3 BELUM |
| 4 | Homepage | Accordion "Quality at Scale" / "Service" / "Fast Delivery" / "Sustainability" | Tertutup (hanya label terlihat) | Dibangun tertutup (label saja) | Tidak |
| 5 | Homepage | "Who We Build For" | "Residential" terbuka, "Tourism" tertutup | Dibangun sama; "Residential" terbuka, "Tourism" tertutup, bisa diklik (tukar instan) | Tidak |
| 6 | Homepage | "Our Process" | Enam tahap disebut; hanya "01 Groundwork" dan "02 Concept Design" yang tertangkap | Hanya "01 Groundwork" dan "02 Concept Design" yang dibangun | Tidak — tahap 03–06 tidak tertangkap, tidak dikarang; §11 |
| 7 | Homepage | Design Series | "Urban Series" (copy penuh), "Rural Series", "Coastal Series" (label) | Dibangun apa adanya | Tidak |
| 8 | Homepage | Fixtures & Finishes | Gambar interior dengan dua tombol "+" putih dan label zona "Living", "Dining", "Bathroom" | Placeholder [GAMBAR] + dua tombol "+" putih + label zona; tanpa tooltip, tanpa efek hover | Tidak — hover 2× tanpa tooltip; §8A r3 BELUM |
| 9 | Homepage | Form | Label dan pilihan saja; tidak ada yang diisi atau disubmit | Label, pilihan, dan kolom form non-fungsional; "Submit →" tidak mengirim apa-apa | Tidak — §11 |
| 10 | Homepage | Footer | "Clearway 30™" / "Stay Updated →" / pengakuan Traditional Owners / "12 Example Street, Rivergate Q 4000" / "+61 7 0000 0000" / "hello@clearway30.example" / "Instagram" / "LinkedIn" / link footer / "Credits" | Dibangun apa adanya | Tidak |
| 11 | Design (halaman kedua) | Landing klik | Klik "Design" mendarat tengah halaman pada kartu Coastal Series | Klik "Design" menampilkan view Design dan menggulir ke kartu Coastal Series | Tidak — §11 |
| 12 | Design (halaman kedua) | Atas halaman | "Modular Home Designs & Floor Plans" di atas foto interior city-view, kartu Urban Series | Dibangun apa adanya (placeholder [GAMBAR] + kartu Urban Series) | Tidak |
| 13 | Design (halaman kedua) | Kartu Coastal Series | "Coastal Series / Built to endure harsh conditions, the Coastal Series combines protective design solutions with a restrained material palette and a sense of openness." | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero blur-to-sharp (§8A baris 1, BELUM): blur di load awal lalu tajam adalah efek placeholder loading, bukan animasi terukur — build memakai placeholder tajam berlabel. TERMINAL-ONLY: tidak ada `filter: blur()` pada hero; placeholder LQIP Gatsby memudar `opacity 500ms linear` sementara gambar penuh muncul.
- Header jadi bar putih (§8A baris 2, BELUM): state ditentukan posisi scroll — build memakai header seperti pertama terlihat. Kandidat terminal `.masthead transition opacity .5s ease` BUKAN fill.
- Accordion / dot carousel / hotspot (§8A baris 3, BELUM): tidak ada gerak otomatis teramati — build memakai tukar instan tanpa animasi. Kandidat terminal (accordion `.5s`, isi `.4s` delay `.25s`, assembly card `.65s`, dot carousel `.4s`, zoom gambar `.65s`) BUKAN fill.
- Tahap proses 03–06: tidak tertangkap di screenshot — tidak dibangun, tidak dikarang.
- Warna build memakai nama warna umum saja (aproksimasi); nilai hex terukur hanya ada di section INSPEKSI TERMINAL pada spek/prompt.
- Tidak ada stand-in berdurasi di build; semua durasi §8A "tidak tercatat".
