# Laporan Beda — Nolan Reyes Nine (gabungan No. 855)

Perbandingan antara situs asli (laporan inspeksi batch 131) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Gate | Start gate | Layar abu hangat polos, tulisan tangan "Nolan Reyes Nine" + "ENTER" (foto latar masih loading pada load pertama; foto studio pada load ke-2); klik "ENTER" membuka homepage | Dibangun sebagai view pertama; klik "ENTER" membuka homepage (instant reveal) | Tidak — §11 |
| 2 | Homepage | Marquee atas | Teks berjalan horizontal kontinu ke kiri; kata awal berubah antar screenshot ~10 detik | Dibangun dengan animasi CSS 20 detik linear infinite, arah normal, pause saat hover | Tidak — §8A r1 Terverifikasi |
| 3 | Homepage | Teks marquee | "(A NOD TO MO) Nolan Reyes Nine X CAFE ROYAL BOOKS X CLIFF STUDIO : AVAILABLE HERE • STUDIO ON THE GO (A NOD TO MO) Nolan Reyes Nine X CAFE ROYAL BOOKS X CLIFF STUDIO : AVAILABLE HERE • STUD…" (terpotong apa adanya) | Dibangun verbatim termasuk "STUD…" | Tidak — §11 |
| 4 | Homepage | Header | "Nolan Reyes Nine" / "WORK ABOUT COLLABORATIONS | STUDIO CONTACT" / kotak "EDITIONS" / "CART (0)"; sticky | Dibangun apa adanya, header sticky | Tidak |
| 5 | Homepage | Hover "EDITIONS" | Garis coret muncul seketika (instant swap) | Dibangun sebagai instant swap (garis coret muncul saat hover, tanpa gerak) | Tidak — §8A r2 BELUM |
| 6 | Homepage | Hover "WORK" | Tidak ada perubahan terlihat | Tanpa perubahan hover dibangun | Tidak — §8A r3 BELUM |
| 7 | Homepage | Grid karya | Grid staggered artwork; gambar lazy-load (kotak krem kosong dulu, me-render setelah scroll/tunggu) | Dibangun sebagai grid staggered dengan placeholder gambar berlabel | Tidak — §8A r5 BELUM, §11 |
| 8 | Homepage | Harga / status | "€50.00" dicoret, "€1,245.00", "SOLD OUT", "LIMITED EDITION (50)", "EDITION OF 15", "CART (0)" | Dibangun verbatim ("€50.00" dicoret) | Tidak |
| 9 | Homepage | Item grid "2021" | Judul di atas tahun "2021" tidak terbaca | Dibangun dengan tahun "2021" saja, tanpa judul yang dikarang | Tidak — §11 |
| 10 | Homepage | "REFRESH" | Tombol di bawah grid | Dibangun apa adanya (tanpa animasi dot) | Tidak |
| 11 | Homepage | Footer | Nama raksasa "Nolan Reyes Nine" tulisan tangan putih di latar hijau zaitun pucat; "WORK / ABOUT / COLLABORATIONS / STUDIO / CONTACT", "INSTAGRAM", "TERMS & CONDITIONS", "DELIVERY", "SITE BY CLIFF STUDIO" | Dibangun verbatim | Tidak |
| 12 | /about | Halaman About | Fakta bio + "ABOUT" raksasa + paragraf pembuka + paragraf lanjutan saat scroll; daftar exhibitions TIDAK tertangkap; sticky header menumpuk atas paragraf | Dibangun sebagai view kedua (fakta bio + paragraf pembuka + paragraf lanjutan yang dikutip verbatim; tanpa daftar exhibitions) | Tidak — §9, §11 |
| 13 | /about | Sticky header | Header menumpuk atas paragraf saat scroll | Header sticky dibangun; tumpang tindih didokumentasikan, bukan diperbaiki | Tidak — §8A r6 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Gambar artwork (§8A baris 5, BELUM; §11): lazy-load, kotak krem kosong dulu lalu me-render — dibangun sebagai placeholder gambar berlabel, tanpa mengarang isi gambar.
- Item grid "2021" (§11): judulnya tidak terbaca — dibangun dengan tahun "2021" saja, tanpa judul yang dikarang.
- Paragraf lanjutan About (§11): hanya satu paragraf lanjutan yang dikutip verbatim; paragraf-paragraf berikut hanya terlihat topiknya (tension, hierarchy, destruction and construction, drawing, figuration, storytelling, concealing, erasing and aggregating) tanpa kutipan verbatim — TIDAK dibangun.
- Daftar exhibitions About (§9): TIDAK tertangkap — tidak dibangun.
- Hover "EDITIONS" (§8A baris 2, BELUM): instant swap — build dengan garis coret muncul seketika tanpa gerak; terminal: line-through tanpa nilai durasi.
- Hover "WORK" (§8A baris 3, BELUM): tidak ada perubahan terlihat — build tanpa perubahan hover; nilai color 0,3 detik pada header hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Masuk lewat gate (§8A baris 4, BELUM): instant reveal — build tanpa gerak.
- Sticky header (§8A baris 6, BELUM): header menumpuk atas paragraf saat scroll — dibangun sebagai header sticky; tumpang tindih adalah perilaku situs asli.
- Animasi dot tombol REFRESH (0,4 detik): terminal-only — tombol REFRESH bukan baris §8A, tidak dibangun animasinya.
- Tidak ada modal cookie di situs ini.
