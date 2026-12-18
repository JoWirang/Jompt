# Laporan Beda — Broadsheet West (replika vs situs asli)

- **URL:** https://broadsheetwest.example
- **JENIS SITUS:** Arsip majalah selancar (daftar virtualised/infinite)
- **Tanggal observasi:** 29 Nov 2026 ~13:52 Makkah
- **Sumber:** laporan inspeksi DPS batch-135-dps-siteinspire (laporan-inspeksi-batch-135-dps.md) + replika-archives-surfersjournal-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Collections)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Sampul | Foto sampul majalah asli (35.6, 35.5, 35.4) | Placeholder berlabel "[GAMBAR] Foto sampul issue 35.x" — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua | Splash hitam layar penuh ~15 detik tiap load ("THE Broadsheet West 1992 — P.", "THE Broadsheet West JOURNAL", "CALIFORNIA") | Splash TIDAK dibangun (loader, sesuai instruksi) | Tidak ada perbaikan — loader tidak direplika | Low |
| 3 | Homepage | Semua | Daftar virtualised/infinite — issue berlanjut di bawah 35.4 | Hanya tiga sampul yang tertangkap (35.6, 35.5, 35.4); daftar tidak berlanjut | Observasi scroll lebih jauh untuk menangkap issue di bawah 35.4 | Medium |
| 4 | Homepage | Footer | Tidak ada footer konvensional yang tercapai (End tidak melewati 35.4) | Tidak ada footer di build | Observasi sampai footer tercapai, bila ada | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (white, black, darkred — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Sampul, hover | Durasi animasi persis | Semua Durasi §8A "tidak tercatat"; tidak ada animasi berdurasi di build — hover Subscribe hanya underline instan | Ukur durasi persis dari situs asli bila memungkinkan; kandidat terminal (grid fadein 1,2 detik, hover-fade 0,2 detik) TIDAK diisi karena hanya kandidat lemah, bukan TERPETAKAN; `loader-fade-in` 2 detik milik trigger infinite-scroll, BUKAN splash hitam | Low |
| 7 | Semua | Semua | Homepage + Collections sebagai halaman terpisah (URL berbeda) | Satu file index.html; Collections sebagai view terpisah yang diganti lewat klik (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 8 | Homepage | Load 1 | Error browser ERR_TIMED_OUT, retry baru tampil | Build langsung menampilkan homepage; halaman error browser tidak dibangun | Tidak ada perbaikan — error browser bukan bagian situs | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header putih sticky persis: "Issues", "Collections", "Search", "THE Broadsheet West JOURNAL", "Subscribe", "Library"; hover "Subscribe" memberi underline.
- Sampul "THE Broadsheet West JOURNAL" dengan nomor issue "35.6", "35.5", "35.4" persis.
- Bar bawah fixed persis: "2026", "All (189)", nomor issue "35.6".
- View Collections persis: "TSJ Pillars", empat kotak "16 Articles / People", "13 Articles / Culture", "17 Articles / Travel", "19 Articles / Art", section hitam "Storytellers" dengan daftar nama dan "9 Articles" persis.
- Animasi §8A: 0/4 Terverifikasi; semua baris BELUM dengan Durasi "tidak tercatat" — diterapkan; tidak ada fill terminal di batch ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Issue di bawah 35.4 dan footer konvensional — tidak tercapai (daftar virtualised/infinite), tidak dibangun.
- Halaman "Issues", "Search", dan "Library" — tidak dibuka, tidak dibangun sebagai view.
- Foto placeholder Collections yang belum load setelah 15 detik — dibangun sebagai placeholder berlabel.
- Tampilan selain desktop: not verified.
