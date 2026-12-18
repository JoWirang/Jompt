# Laporan Beda — Stillwater Goods Works (865)

- **URL:** https://stillwatergoodsworks.example
- **Tanggal observasi:** 29 Nov 2026 ~13:49 Makkah
- **§8A parent:** 0/2 (r1 BELUM, r2 BELUM). Fill §8A yang diterapkan: tidak ada — semua baris tetap "tidak tercatat".

## Tabel perbedaan spec vs build

| No | Bagian | Spec | Build | Keterangan |
|----|--------|------|-------|------------|
| 1 | Bar pengumuman | "Early access is open · 25% off sitewide · Complimentary fan over $99." + × (tidak diklik) | Bar krem sticky dengan teks yang sama; × tampil tapi tidak berfungsi | Bar sale asli, bukan cookie; × tidak diklik sesuai observasi |
| 2 | Header | "Stillwater Goods Works" putih di atas foto hero; nav "SHOP OBJECTS ABOUT NOTES"; "USD ⌄" "CART (0)"; sticky | Header cokelat sticky di atas placeholder hero; nav dan kanan sama | Warna header deskriptif (bukan foto) |
| 3 | Dropdown SHOP | Panel besar muncul instan saat hover (kategori + 3 produk) | Panel hover instan (CSS :hover, tanpa animasi) | Sesuai §8A r1 BELUM |
| 4 | Foto hero | Sofa cokelat, bunga kuning, lilin menyala, buku | Placeholder berlabel "[GAMBAR] Foto hero — sofa cokelat, bunga kuning, lilin menyala, dan buku" | Placeholder — foto asli tidak disalin |
| 5 | Overlay hero | "Black Friday Members Only", "25% OFF", pill "BIGGEST SALE OF THE YEAR ↳", "● HOLIDAY GIFTS" | Ditampilkan verbatim di atas placeholder hero | Sesuai spec |
| 6 | Deret produk | 3 produk + harga "$124 $165", "$109 $145", "$114 $152" | Placeholder produk + nama/harga verbatim | Placeholder gambar saja |
| 7 | Ceramic incense holder | Foto besar; "CERAMIC INCENSE HOLDER" + "$101" terpotong tepi bawah; fragmen "sculptural silhouette highlights a room with its presence." terpotong di atas view berikutnya | Placeholder foto + nama, harga, dan fragmen ditampilkan utuh | Teks yang terpotong di observasi ditampilkan penuh di build (§11) |
| 8 | Kategori | Dua gambar besar "INCENSE" dan "CANDLES" | Dua placeholder berlabel "INCENSE" / "CANDLES" | Placeholder berlabel |
| 9 | Foto gaya hidup | Foto-foto lifestyle tanpa teks dikutip | Tiga placeholder berlabel | Placeholder berlabel |
| 10 | THE UNWINDING SET | "$188" + deskripsi dua aroma | Ditampilkan verbatim | Sesuai spec |
| 11 | Sosial | "● SOCIAL", "@stillwatergoodsworks", gambar "SETS" dan "FAN"; enam tile sosial putih polos (gambar pending/loading) | "SETS"/"FAN" placeholder; enam tile placeholder berlabel "[GAMBAR] Tile sosial 1–6" | Placeholder berlabel (§11) |
| 12 | Footer newsletter | "NEWSLETTER", "Email address", "→" (section footer asli) | Dibangun; form tidak mengirim | Sesuai spec |
| 13 | Kolom link footer | SHOP / CATEGORY / THE STUDIO / HELP verbatim | Ditampilkan verbatim; tautan non-fungsional kecuali "About Us" → view ABOUT | Tujuan tautan tidak teramati |
| 14 | Monogram "FUM" | Monogram cokelat besar tengah bawah | Ditampilkan apa adanya (serif besar) | Sesuai spec + §11 |
| 15 | Halaman kedua ABOUT | Foto (loading dulu, termuat setelah reload) + dua paragraf | Dibangun sebagai view (klik ABOUT / About Us); foto = placeholder berlabel | Sesuai §9 |
| 16 | Animasi §8A | r1 dropdown BELUM; r2 sticky bar/header BELUM | Tidak ada animasi berdurasi di build; dropdown instan; bar + header sticky | §8A tetap "tidak tercatat" di semua baris |

## Stand-in

Tidak ada stand-in bernilai di build ini. Tidak ada durasi yang diganti angka; §8A tetap "tidak tercatat" di semua baris.

## Yang disederhanakan / placeholder

- Foto hero, foto produk, foto incense holder, gambar kategori, foto gaya hidup, gambar SETS/FAN, foto ABOUT → placeholder berlabel (No. 4, 6, 7, 8, 9, 11, 15).
- Enam tile sosial putih polos → enam placeholder berlabel (No. 11).
- "CERAMIC INCENSE HOLDER" + "$101" dan fragmen deskripsi yang terpotong tepi saat observasi ditampilkan utuh di build (No. 7).
- Form newsletter footer tidak mengirim apa pun.
- Tautan footer/header yang tujuannya tidak teramati bersifat non-fungsional, kecuali ABOUT yang membuka view.
