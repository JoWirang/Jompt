# Laporan Beda — Tessa Mercer Craft (gabungan No. 863)

Perbandingan antara situs asli (laporan inspeksi batch 133) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar + teks | Latar krem pucat, teks cokelat gelap, satu viewport tanpa scroll | Dibangun sebagai satu layar penuh tanpa scroll | Tidak |
| 2 | Homepage | Header | "INFO" kiri, script "Tessa Mercer Craft" tengah, "PROJECTS" kanan | Dibangun apa adanya; "INFO" membuka view INFO, "PROJECTS" teks tanpa aksi (lihat No. 6) | Tidak |
| 3 | Homepage | Foto tengah | Foto parsel kertas biru-abu, tulisan merah "VERNAY", stempel merah kecil "LINVAL" | Dibangun sebagai placeholder berlabel [GAMBAR] | Tidak — foto asli tidak tersedia |
| 4 | Homepage | Caption bawah kiri | "LINVAL" kapital kecil tebal + serif miring "Art direction, Brand identity, Product design, Editorial design, Packaging, Photography" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Monogram bawah kanan | Logo monogram melingkar kecil | Dibangun sebagai lingkaran monogram "E" | Tidak — monogram asli berupa gambar |
| 6 | Homepage | Klik PROJECTS | Membuka tab baru ke a social photo app (tampil putih kosong, ditutup tanpa sign-in) — EKSTERNAL | TIDAK dibangun (teks tanpa aksi) | Tidak — §11 |
| 7 | Homepage | Hover nav | Garis bawah tipis muncul di bawah "PROJECTS" saat hover, tanpa gerak | Underline saat hover dibangun (instant, tanpa transisi) | Tidak — §8A r1 BELUM |
| 8 | Homepage | Counter "1 sur 14" | Tidak terlihat di screenshot mana pun | TIDAK dibangun | Tidak — §11 |
| 9 | /information | Teks studio + klien + kontak | Teks studio, "CLIENTS" dua kolom verbatim, "CONTACT", "hello@tessamercercraft.example", "12, rue des Lilas — F00000" | Dibangun sebagai view kedua, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto tengah (§5, §11): foto asli tidak tersedia — dibangun sebagai placeholder berlabel [GAMBAR] ("VERNAY" + stempel "LINVAL").
- PROJECTS → a social photo app (§11): tautan eksternal, tab tampil putih kosong — TIDAK dibangun sebagai view maupun tautan.
- Counter "1 sur 14" (§11): tidak terlihat di screenshot mana pun — tidak dibangun, tidak dikarang.
- Hover underline (§8A baris 1, BELUM): instant reveal tanpa gerak — build dengan underline saat hover, tanpa transisi. Nilai terminal underline 0,4 detik hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Terminal-only (bukan §8A): slider crossfade 0,45 detik, page fade 300 ms — tidak ada baris §8A yang cocok (pergantian slide tidak teramati; homepage satu foto, tanpa scroll); hanya di section INSPEKSI TERMINAL pada prompt.
- Monogram bawah kanan (§6): logo asli berupa gambar — dibangun sebagai lingkaran monogram "E".
- Tidak ada stand-in durasi di situs ini.
- Tidak ada modal cookie di situs ini.
