# Laporan Beda — Lumen Craft 43 (864)

- **URL:** https://lumencraft43.example
- **Tanggal observasi:** 29 Nov 2026 ~13:49 Makkah
- **§8A parent:** 1/3 (r1 Terverifikasi, r2 BELUM, r3 BELUM). Fill §8A yang diterapkan: tidak ada fill angka — r1 tetap "tidak tercatat" (loop terkonfirmasi terminal; label "2:20min"/"3:37min" durasi tertera, bukan ukur).

## Tabel perbedaan spec vs build

| No | Bagian | Spec | Build | Keterangan |
|----|--------|------|-------|------------|
| 1 | Video hero (kiri) | Video lebah di bunga biru/merah muda, berputar | Placeholder berlabel "Video placeholder — lebah di atas bunga biru dan merah muda" | Placeholder — video asli tidak disalin |
| 2 | Video hero (kanan) | Video wanita tersenyum bersweater krem | Placeholder berlabel "Video placeholder — wanita tersenyum memakai sweater krem" | Placeholder — video asli tidak disalin |
| 3 | Label durasi video | "2:20min" / "3:37min" tertera di bawah kartu | Ditampilkan apa adanya di bawah kartu | Bukan durasi ukur |
| 4 | Headline "Life depends on soil." | Baru terlihat setelah reload + tunggu ~15 detik (slow load) | Ditampilkan langsung | Jeda load tidak ditiru |
| 5 | Header sticky | Menyederhana saat scroll (logo saja, tanpa wordmark) | Header tampil dengan wordmark "Lumen Craft 43" dan tetap begitu saat scroll | Penyederhanaan tidak dibangun (§11) |
| 6 | Dropdown Environments | Panel abu-abu krem pucat, muncul instan saat hover | Panel hover instan (CSS :hover, tanpa animasi) | Sesuai §8A r3 BELUM |
| 7 | Gambar ladang "Agriculture" | Foto ladang hijau | Blok hijau berlabel "Agriculture" | Placeholder berlabel |
| 8 | Kartu "Inoculating native microorganisms" | Kartu hijau gelap | Blok hijau gelap dengan teks yang sama | Warna deskriptif, bukan foto |
| 9 | Lingkaran tanah | Lingkaran tanah dengan titik-titik putih | Lingkaran cokelat berlabel "[GAMBAR] Lingkaran tanah dengan titik-titik putih" | Placeholder berlabel |
| 10 | Kartu hijau gelap "…degraded soil." | Hanya akhiran "…degraded soil." yang tertangkap | Kartu hijau gelap berisi "…degraded soil." saja | Teks lengkap tidak teramati |
| 11 | "Get in touch" | Form di atas foto udara hutan | Form di atas blok hijau hutan dengan label "[GAMBAR] Foto udara hutan" | Placeholder foto; form tidak mengirim |
| 12 | Halaman kedua "Science & Innovation" | Tetap putih polos (blank) setelah tunggu + reload | TIDAK dibangun sebagai view; tautan non-fungsional | §9 / §11 |
| 13 | "Lumen Craft 43 Africa", "Media & Research" | Tautan header; halaman tujuannya tidak dibuka | Tautan non-fungsional | Tujuan tidak teramati |
| 14 | Footer | "A Public Benefit Corporation" teks besar | Ditampilkan verbatim | Sesuai spec |
| 15 | Animasi §8A | r1 Terverifikasi (durasi tidak tercatat); r2, r3 BELUM | Tidak ada animasi berdurasi di build; dropdown instan; header sticky tanpa penyederhanaan | §8A tetap "tidak tercatat" di semua baris |

## Stand-in

Tidak ada stand-in bernilai di build ini. Tidak ada durasi yang diganti angka; §8A tetap "tidak tercatat" di semua baris.

## Yang disederhanakan / placeholder

- Kedua video hero → placeholder berlabel (No. 1–2).
- Foto ladang, lingkaran tanah, foto udara hutan → placeholder berlabel (No. 7, 9, 11).
- Kartu hijau gelap hanya berisi fragmen "…degraded soil." yang teramati (No. 10).
- Form "Get in touch": label saja, tidak mengirim apa pun.
- Header tidak menyederhana saat scroll (No. 5).
- Halaman kedua "Science & Innovation" tidak dibangun sebagai view (No. 12).
