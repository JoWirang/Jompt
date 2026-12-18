# Laporan Beda — Civic Academy Plus (gabungan No. 550)

Perbandingan antara situs asli (laporan inspeksi batch 70) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero video | Video tidak memutar ("Unable to play media"); hanya foto still yang ditampilkan | Still image placeholder berlabel "[Foto] Keyboard Civic Academy Plus ... (still — video tidak memutar)", tanpa pemutaran | Tidak — video diganti still placeholder |
| 2 | Homepage | Scroll-driven feature sequence | Satu caption muncul satu per satu saat scroll, foto berganti mengikuti scroll | Dua langkah scroll, masing-masing satu caption + placeholder foto; kemunculan mengikuti posisi scroll, tanpa durasi | Tidak — mekanisme scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 3 | Homepage | Hover — tombol "Order Today $439 USD" | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap (tetap kuning-limau dengan teks hitam) | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 4 | Homepage | Load — logo kiri atas | Blank pada load pertama, ter-render pada load kedua | Logo tampil sebagai teks sejak awal; keadaan blank load pertama tidak direplika | Tidak — pemuatan gambar, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 5 | Homepage | Hero | Headline "In a world of keyboards that are all the same, we made one that's nothing like the others."; "Order Today $439 USD"; "Already a customer? Manage your order"; foto keyboard perak, dua Civic Academy Plus hitam, tombol oranye, layar "9:00" | Dibangun apa adanya; foto diganti placeholder berlabel | Tidak — foto asli adalah aset gambar |
| 6 | Homepage | Specifications | 10 baris: What's in the box, Weight, Dimensions, Connectivity, Battery, Backlight, Layout, Switches, Keycaps, OS Support | Dibangun apa adanya sebagai tabel | Tidak |
| 7 | Homepage | Caption fitur | "A full color screen with customizable software features." dan "Do more with less" | Keduanya dibangun sebagai dua langkah feature sequence | Tidak |
| 8 | Homepage | Kapsul footer + footer | "Get one while you can." / "Order now."; "No, not that kind of Civic Academy Plus"; "Copyright © 2026 / Work Louder"; "Press Inquiries // hello@civicacademyplus.example"; kolom email + "Notify me" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Harga | "Order Today $439 USD" — satu-satunya harga di homepage | Dibangun verbatim | Tidak |
| 10 | numpad (internal) | Halaman k•no•b•less | "k•no•b•less", pill status (Design / Development, Prototype, Pre-Orders, Production), tabel Materials + Connectivity and Power, "Do more with less", "Get Updates", "Copyright © 2026 / Work Louder"; tanpa harga | Dibangun sebagai view kedua (klik "numpad" di bilah atas; klik "keyboard" kembali ke homepage); foto produk + 4 gambar kecil memakai placeholder berlabel | Tidak — dibangun sebagai view kedua; foto asli adalah aset gambar |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero: tidak memutar di browser observasi; build memakai still placeholder berlabel, tanpa pemutaran.
- Foto-foto keyboard asli: aset gambar; build memakai placeholder berlabel.
- Caption fitur lain: tidak terbaca di screenshot (masih di-scroll saat posisi tertangkap); hanya dua caption yang terbaca yang dibangun.
- Beberapa foto bagian fitur masih loading saat tertangkap (ruang hitam kosong): keadaan loading tidak direplika.
- Foto produk utama dan empat gambar kecil halaman numpad masih loading saat tertangkap: memakai placeholder berlabel di view numpad.
- H1 "The low-profile mechanical keyboard of your dreams." tercatat di HTML mentah (inspeksi terminal) tetapi tidak dikutip sebagai teks terlihat di screenshot; tidak masuk build.
- NOL durasi terukur di CSS situs ini (Framer); tidak ada nilai yang dipetakan ke §8A — hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
