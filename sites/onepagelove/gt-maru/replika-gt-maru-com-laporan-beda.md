# Laporan Beda — Velora 99 (gabungan No. 926)

Perbandingan antara situs asli (laporan inspeksi batch 146) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero scroll (wajah, awan, "Velora 99") | Bergerak/membesar saat scroll | Dibangun statis, tanpa gerak scroll | Tidak — §8A r1 BELUM (scroll-driven) |
| 2 | Homepage | Progress bar atas | Terisi dan berubah warna saat scroll; oranye pendek di satu load, hijau panjang di load lain | Dibangun statis oranye pendek (state load 1) + §11 | Tidak — §8A r2 BELUM; varian hijau panjang dicatat §11 |
| 3 | Homepage | Hover "Story" | Tidak ada perubahan warna atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Design" | Tidak ada perubahan warna atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Indikator "Loading.." | Terlihat lebih dari 10 detik di load 1; gerak kontinu tidak terverifikasi | Dibangun sebagai teks statis "Loading.." | Tidak — §8A r5 BELUM |
| 6 | Homepage | Nav pill | "Story", "Design", "Typeface", "Mono", "Mega", "Emoji", "Overview", "Try", "Buy" | Dibangun apa adanya; "Buy" sebagai teks (eksternal velora99.example, tidak dibuka) | Tidak |
| 7 | Homepage | Hero | "Velora 99" sangat besar, "SCROLL" multicolor di bawah hero (terlihat di beberapa screenshot, absen di lainnya termasuk final reload) | Dibangun apa adanya dalam state load 1 + §11 | Tidak |
| 8 | Homepage | Story | Paragraf lengkap tentang Japanese construction signage | Dibangun apa adanya | Tidak |
| 9 | Homepage | Design | Dua paragraf tentang harmony human hand/machine + alternative single-story a dan g | Dibangun apa adanya | Tidak |
| 10 | Homepage | Mega | Paragraf lengkap Velora 99 Mega | Dibangun apa adanya | Tidak |
| 11 | Homepage | Overview | "OVERVIEW" + grid besar emoji dan huruf | Judul dibangun; grid dibangun sebagai area placeholder (tidak ditranskrip huruf demi huruf) | Tidak — §12 |
| 12 | Homepage | Footer volcano | "GT ALPINA", "GT AMERICA", "GT CINETYPE", "GT EESTI", "GT FLEXA", "GT HAPTIK", "GT SUPER", "GT WALSHEIM", "GT ZIRKON" | Dibangun apa adanya | Tidak |
| 13 | — | Halaman kedua | Tidak ada halaman kedua internal; nav berupa anchor; "Buy" eksternal | Nav dibangun sebagai anchor ke section; "Buy" hanya teks + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Section Typeface dan Mono (§11/§12): judul/paragraf tidak terbaca jelas di screenshot (lompatan scroll besar) — tidak dikutip, tidak dibangun; nav tetap menampilkan "Typeface" dan "Mono" sebagai anchor.
- Grid emoji dan huruf di Overview: dicatat sebagai grid, tidak ditranskrip huruf demi huruf — build memakai area placeholder grid.
- Progress bar: oranye pendek di satu load, hijau panjang di load lain — build memakai state oranye pendek (state load 1); varian hijau panjang dicatat di §11.
- "Try", "Buy", "SCROLL": terlihat di beberapa screenshot atas dan absen di lainnya termasuk final reload — build menampilkan ketiganya dalam state load 1 + §11.
- Inspeksi terminal DIBLOKIR (halaman challenge Cloudflare "One moment, please...") — tidak ada nilai CSS situs; nilai spinner 1 detik + reload 5 detik milik halaman challenge, JANGAN dipakai untuk §8A.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
