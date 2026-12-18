# Laporan Beda — Loom & Field One (gabungan No. 500)

Perbandingan antara situs asli (laporan inspeksi batch 60) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll reveal | Kartu koleksi dan footer muncul saat masuk viewport | Reveal via IntersectionObserver dengan fade stand-in 0.6s | Tidak — durasi asli "tidak tercatat"; nilai build adalah stand-in yang diungkap |
| 2 | Homepage | Hero muncul saat load | Foto grid hero muncul tanpa fade teramati | Grid hero tampil langsung (tanpa animasi load) | Tidak — tidak ada fade yang teramati |
| 3 | Homepage | Dropdown navigasi | "Bijoux": tidak ada perubahan terlihat; "La Marque": dropdown terbuka (LA MARQUE / Manifeste / Porter ce qui fait sens; LE BIJOU / Entretien des bijoux / Revaloriser une pièce) | Navigasi statis; "La Marque" membuka tampilan Manifesto sebagai navigasi halaman, tanpa gerakan dropdown | Tidak — dropdown tanpa slide/fade teramati (BELUM TERAMATI) |
| 4 | Homepage | Pop-up email | Muncul saat scroll ke atas: "-10% SUR VOTRE PREMIÈRE COMMANDE" + kolom email + "S'INSCRIRE" | Tidak ada di build (§12 saja) | Tidak — konvensi pop-up |
| 5 | Homepage | Teaser kuning "-10%" | Teaser kecil kuning di kanan bawah: "-10% sur votre première commande" | Tidak ada di build (§12 saja) | Tidak — konvensi pop-up |
| 6 | Homepage | Foto hero dan koleksi | Foto model/produk asli (tajam pada load kedua); 3 foto koleksi berupa tile kosong biru pucat pada pass pertama | Placeholder berlabel untuk semua foto; tile kosong pass pertama tidak direplika | Tidak — foto asli tidak tersedia |
| 7 | Homepage | Harga koleksi | "COLLIER LE NOYAU — $228 $194 -14%", "BRACELET LE MARTELÉ — $216 $183 -15%", "BAGUE L'IRRÉGULIÈRE — $165 $140 -15%", "COLLIER LA COUTURE — $247 $209 -15%" | Sama, verbatim | Tidak |
| 8 | Homepage | Footer newsletter | "NEWSLETTER — Recevez un accès privilégié..." + kolom email + "S'INSCRIRE" (bagian halaman, bukan pop-up) | Dibangun sebagai form footer (inert, tidak diisi) | Tidak |
| 9 | Manifesto | Halaman kedua | "MANIFESTE" + 6 paragraf di kiri; gambar kanan + konten di balik dialog cookie tidak teramati | Tampilan kedua dengan "MANIFESTE" + 6 paragraf; tanpa gambar kanan | Tidak — gambar kanan tidak teramati |
| 10 | Manifesto | Dialog cookie | Dialog meredupkan halaman: "Your cookies, your choice — ..." + "Tout accepter" / "Refuser les cookies non essentiels" / "Gérer mes choix" | Tidak ada di build (§12 saja) | Tidak — konvensi banner cookie |
| 11 | Semua | Caption Black Friday | "-15% sur tout le site" (FR) vs "15% off sitewide" (EN, tanpa minus) | Masing-masing caption dipakai verbatim di tempatnya | Tidak — kontradiksi dicatat dua arah |
| 12 | Semua | MANIFESTO vs MANIFESTE | "MANIFESTO" (kolom footer LA MARQUE) vs "MANIFESTE" (judul halaman kedua) | Keduanya dipakai verbatim di tempatnya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto model hero dan foto produk koleksi: diganti placeholder berlabel; foto asli tidak tersedia.
- Durasi scroll reveal: asli "tidak tercatat" — build memakai fade stand-in 0.6s yang diungkap di sini, di §11 spesifikasi, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Pop-up email, teaser kuning "-10%", dan dialog cookie Manifesto: hanya di §12, tidak pernah direplika di build.
- Gambar sisi kanan halaman Manifesto dan konten di balik dialog cookie: tidak teramati.
- Deskripsi lengkap produk "NOS COLLECTIONS": tidak teramati.
- Durasi pop-up email dan nilai `--slideshow-progress-duration`: tidak ada/tidak ditemukan di inspeksi terminal, tidak tercatat.
