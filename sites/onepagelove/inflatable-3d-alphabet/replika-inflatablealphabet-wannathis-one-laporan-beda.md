# Laporan Beda — Pebble Craft Digital 3D Pebble Craft Digital (gabungan No. 544)

Perbandingan antara situs asli (laporan inspeksi batch 69) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "Pebble Craft Digital 3D Pebble Craft Digital" / "WITH" / "PLAYFUL SET FOR DESIGNERS, SMM CREATIVES AND ALL WHO NEED A BOLD GRAPHICS" [sic] | Sama, verbatim | Tidak |
| 2 | Homepage | Huruf 3D "RAW" di hero | Area blank biru — gambar tidak termuat di kedua load | Placeholder berlabel "[GAMBAR] Huruf 3D "RAW" — tidak termuat di observasi" | Tidak — gambar asli tidak tersedia |
| 3 | Homepage | Judul DIVERSE COLORS | Tertutup popup Black Friday; hanya terlihat "VERSE COLORS" / "R DIVERSE" / "OJECTS" | Fragmen itu dibangun apa adanya, tiga baris | Tidak — judul lengkap tidak terlihat utuh |
| 4 | Homepage | Dua area gambar DIVERSE COLORS | Area pink polos — gambar tidak termuat | Placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 5 | Homepage | Daftar IN THE BOX | "IN THE BOX" / "SET INCLUDES 27 LETTERS PNG+JPG" / "EASY EDITABLE" / "BACKGROUND REMOVED" / "COLOR VARIATIONS" | Sama, verbatim | Tidak |
| 6 | Homepage | Marquee kuning | Pita berulang "…TTAILS" / "PREMIUM RENDERS" / "SUPER STYLISH" / "ATTENTION TO DETAILS" / "PR…", gerakan tidak terukur | Strip statis dengan fragmen yang sama, tanpa gerakan; §8A baris 1 tetap BELUM TERAMATI | Tidak — tidak ada durasi terukur (tanpa animation/transition di CSS maupun inflatables-v0.js) |
| 7 | Homepage | WHAT CAN YOU DO | "WHAT CAN YOU DO WITH THE SET" / "27 Pebble Craft Digital CHARACTERS" / paragraf / "PERFECT FOR" / paragraf / "BRANDING", "CARDS", "SMM", "POSTERS" / "SOCIAL MEDIA", "BRANDING", "POSTERS", "WEB" / "WE OFFER 5 COLOR VARIATIONS OF THE WHOLE SET, SO YOU CAN CHOOSE THE PALETTE THAT FITS BEST" | Sama, verbatim; area gambar di atas diganti placeholder berlabel | Tidak |
| 8 | Homepage | FULL PREVIEW | "FULL PREVIEW" / toggle "COLOR" (kuning, teks merah, terpilih) / "BLACK" (putih, teks hitam) / grid huruf blank / label "©" dan "01." | Sama; toggle dibangun statis menampilkan COLOR; area grid = placeholder berlabel dengan "©" dan "01." di tepi | Tidak — toggle tidak diganti saat observasi |
| 9 | Homepage | Kartu PURCHASE | "PURCHASE" / "ONE TIME PAYMENT" / "$42" coret "$21" / "BUY NOW" / "SAVE 50%" / deskripsi | Sama, verbatim; "$42" dicoret | Tidak |
| 10 | Homepage | Kartu TRY | "TRY" / "MONTHLY SUBSCRIPTION" / "$12" coret "$6/MONTH" / "SUBSCRIBE" / "SAVE 50%" / deskripsi | Sama, verbatim; "$12" dicoret | Tidak |
| 11 | Homepage | Badge + teks bawah kartu | Badge starburst "BLACK FRIDAY SALE"; "SECURE CHECKOUT" dan "INSTANT DOWNLOAD" | Sama | Tidak |
| 12 | Homepage | Footer | Kolom PRODUCTS / INFO / FOLLOW US; "© 2026 ALL RIGHTS RESERVED" (sebagian tertutup popup; hanya "RESERVED" + fragmen terlihat) | Sama; kolom FOLLOW US tanpa tautan (tidak terbaca); baris hak cipta dibangun lengkap sesuai kutipan laporan, dicatat di §11 | Tidak — lihat §11 |
| 13 | Homepage | Popup Black Friday | "BLACK FRIDAY SALE" / "GET 50% OFF EVERYTHING" / "GET" + "×", tidak diklik | TIDAK DIBANGUN (§12 saja) | Tidak — pop-up tidak pernah direplika |
| 14 | LICENSE | Halaman kedua | pebblecraftdigital.example — "Licenses", toggle Subscription/Single product, tiga kartu plan | TIDAK DIBANGUN (halaman eksternal domain induk, hanya didokumentasikan di §9) | Tidak |
| 15 | Semua | Kontradiksi | "DIVERSE COLORS FOR DIVERSE PROJECTS" (disebut laporan) vs fragmen terlihat "VERSE COLORS" / "R DIVERSE" / "OJECTS"; "IN THE BOX" terulang; "© 2026 ALL RIGHTS RESERVED" vs hanya "RESERVED" + fragmen terlihat | Masing-masing dipakai/dicatat seperti di §11 | Tidak — kontradiksi dicatat dua arah |

## Yang tidak bisa direplika (dan kenapa)

- Gambar produk / huruf 3D "RAW" / grid huruf FULL PREVIEW: tidak termuat di observasi — diganti placeholder berlabel; gambar asli tidak tersedia.
- Judul lengkap DIVERSE COLORS: tertutup popup, hanya fragmen yang terlihat — fragmen dibangun apa adanya, judul tidak dilengkapi.
- Baris "IN THE BOX" [terulang] dan "…WITH ANY …" [terpotong]: tidak tercatat penuh — tidak dikutip di build (§12 saja).
- Tautan sosial kolom FOLLOW US: tidak terbaca sebagai teks di screenshot — tidak dikarang.
- Popup Black Friday: tidak pernah direplika di build — teksnya hanya di §12 spesifikasi.
- Marquee: gerakan tidak terukur dari screenshot dan tidak ada animation/transition di CSS maupun inflatables-v0.js — build statis; §8A tetap "tidak tercatat". Nilai chrome Webflow (.8s spinner lightbox, .3s/.1s) bukan milik marquee dan tidak dipakai.
- Halaman LICENSE: domain induk eksternal (pebblecraftdigital.example) — didokumentasikan di §9, tidak dibangun.
- Sisa halaman LICENSE di bawah tampilan ("Cannot be used for" dkk.): tidak tercatat — tidak dibangun.
