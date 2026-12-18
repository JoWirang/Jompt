# Laporan Beda — Atlas Courses Ocean / Atlas Courses (gabungan No. 619)

Perbandingan antara situs asli (laporan inspeksi batch 84) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll — botol tenggelam + air menggelap | Botol tenggelam, air menggelap dari teal menjadi hampir hitam saat scroll | Botol turun mengikuti scroll (JS scroll-linked, variabel --sink) + lapisan gelap menutupi air mengikuti progres scroll | Tidak — §8A Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only, a scroll-trigger library) |
| 2 | Homepage | Scroll — kartu statistik fade in | Kartu statistik fade in di kanan saat botol turun | Kartu muncul (opacity mengikuti progres scroll, tanpa durasi) saat section-nya dilewati | Tidak — §8A Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only) |
| 3 | Homepage | Hover — "Menu" / gambar botol | Tidak ada perubahan terlihat saat hover | Tombol "Menu" dan botol tanpa perubahan saat hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 4 | Homepage | Hero | "Atlas Courses" sangat besar putih di atas foto botol remuk setengah tenggelam saat matahari terbenam; "Menu" pill kanan atas; "Nothing disappears. It disperses." / "Scroll down to continue" / "Plastic rarely draws attention. Its presence unfolds gradually" | Dibangun apa adanya; foto botol/laut sebagai placeholder berlabel | Tidak — foto asli tidak dipakai (§11) |
| 5 | Homepage | Statistik | "It's often seen as just a bottle" / "460 mln tonnes of plastic are produced every year" / "22 mln tonnes of plastic leak into the environment every year" / "5.25 trn pieces of plastic float in the ocean" (ejaan "mln" dan "trn" seperti terlihat) | Dibangun verbatim, ejaan dipertahankan | Tidak |
| 6 | Homepage | Penutup + footer | "Plastic in the ocean is never an accident. The choice is ours." / "Atlas Courses" diulang besar di atas terumbu karang / "All content is based on public sources and is not educational or scientific" / "If you're interested in this format of storytelling — get in touch" / "Back to top" / "Design by Lev Arkadin & Mira Solenko" / "Art direction by Driftline Studio" / "Privacy Notice" / "This website is non-commercial and created for demonstration purposes only" / "Built with SiteKit" / "Development by Tomas Velin" | Dibangun verbatim; foto terumbu karang sebagai latar placeholder | Tidak |
| 7 | Homepage | Section tengah | Botol makin tenggelam / fragmentasi dan dampak pada hewan — teks tidak terbaca di screenshot | Tidak ada teks yang dibangun; hanya kelanjutan tenggelamnya botol tanpa teks | Tidak — teks tidak teramati (§12) |
| 8 | — | Halaman kedua | Tidak ada halaman kedua internal; "get in touch" eksternal (messenger link) | Tidak ada view kedua; tautan footer "get in touch" mengarah ke alamat eksternal yang tercatat | Tidak — halaman eksternal hanya didokumentasikan (§9) |
| 9 | — | "Privacy Notice" | Tombol/dialog di halaman yang sama, tidak dibuka | Label "Privacy Notice" di footer dibangun sebagai teks saja, tanpa dialog | Tidak — isi dialog tidak diketahui (§12) |
| 10 | — | Banner cookie | Tidak ada banner cookie yang terlihat | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Botol tenggelam + air menggelap (§8A baris 1, Terverifikasi, "tidak tercatat"): digerakkan a scroll-trigger library (JS); durasi CSS terukur (0,35 detik menu, 300 ms builder) bukan milik elemen botol — build memakai JS scroll-linked tanpa durasi.
- Kartu statistik fade in (§8A baris 2, Terverifikasi, "tidak tercatat"): state awal opacity 0 ada di CSS tanpa durasi (JS-driven); durasi CSS terukur bukan milik kartu statistik — build memakai opacity mengikuti progres scroll tanpa durasi.
- Hover "Menu" / botol (§8A baris 3, BELUM): tidak ada perubahan terlihat — build tanpa perubahan hover.
- Teks section tengah tidak terbaca di screenshot — tidak dibangun, tidak dilengkapi.
- Foto asli (botol, laut, terumbu karang) tidak dipakai — build memakai placeholder berlabel.
- "Privacy Notice" tidak dibuka saat observasi — isinya tidak diketahui, tidak dibangun sebagai dialog.
- Pemuatan awal gagal 2× di browser (ERR_NAME_NOT_RESOLVED lalu ERR_CONNECTION_RESET) sebelum www berhasil dan redirect ke canonical — dicatat §11, bukan bagian build.
