# Laporan Beda — Civic Academy Works Supply (gabungan No. 284)

Perbandingan antara situs asli (laporan inspeksi batch 17) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Video demo + fade-in saat load (kosong gradien pucat dulu, lalu konten muncul) | Fade-in CSS saat load; video diganti placeholder berlabel tanpa pemutaran | Tidak — video asli tidak tersedia; durasi fade di build adalah placeholder implementasi |
| 2 | Homepage | Logo strip | Logo NORTHLINE, Kestrel Grid, oPen! unmissable, HarbourSuper, TORVIK, AIR MERIDIAN, PRF PALE RIVER FOUNDATION; NORTHLINE di kedua ujung (loop) | Nama logo sebagai teks, NORTHLINE di kedua ujung | Tidak — logo berupa teks, bukan gambar logo asli |
| 3 | Homepage | Carousel testimoni | 3 slide; hanya slide 3 (Harlow Health Group) yang tercatat | Slide 3 lengkap; slide 1 dan 2 placeholder berlabel | Tidak — isi slide 1–2 tidak tercatat di laporan, tidak dikarang |
| 4 | Homepage | Hover "Book Your Demo" | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 5 | Homepage | "THE CHALLENGE" dan "OUR PLATFORM" | Paragraf terpotong di tengah ("exp…", "biodiversit…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 6 | Pricing | Harga paket | TIDAK ADA harga yang tercantum (harga personal via panggilan) | Tidak ada harga yang ditampilkan | Tidak — tidak dikarang |
| 7 | Pricing | Deskripsi plan | Beberapa deskripsi terpotong ("stakeholder scr…", "large supply ch…", "industry ri…") | Tetap terpotong seperti laporan | Tidak — tidak dilengkapi |
| 8 | Footer | Newsletter | Form "Name" / "Email address" / "Submit" (tidak diisi) | Form statis tanpa pengiriman | Tidak — form tidak diisi saat observasi |
| 9 | Semua | Loading screen, counter, marquee | Tidak ada yang terlihat | Tidak direplika | Tidak |
| 10 | Semua | Label "Beep Bloop" (accessibility tree) | Label tombol CTA di accessibility tree | TIDAK ada di build; hanya dicatat di §12 spesifikasi | Tidak — label aksesibilitas bukan teks visual |

## Yang tidak bisa direplika (dan kenapa)

- Video demo hero: diganti placeholder berlabel; tidak ada pemutaran video di build.
- Logo perusahaan: ditampilkan sebagai nama teks, bukan gambar logo asli.
- Isi slide testimoni 1 dan 2: tidak tercatat di laporan — diganti placeholder berlabel, tidak dikarang.
- Harga paket Pricing: situs tidak mencantumkan harga apa pun — build tidak menampilkan harga.
- Durasi fade-in hero di build adalah placeholder implementasi (durasi asli "tidak tercatat").
