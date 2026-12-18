# Laporan Beda — Ridgeline 262 (gabungan No. 501)

Perbandingan antara situs asli (laporan inspeksi batch 61) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load: layar loading peach + logo bibir fade ke hero | Layar loading peach dengan logo bibir, fade ke hero | Fade CSS 1s (stand-in) + JS menyembunyikan loader setelah 1s | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 2 | Homepage | Load/reload: modal promo krem | Modal "MORE GIFTS POR FAVOR" muncul di atas halaman redup | Tidak ada di build | Tidak — pop-up hanya §12, tidak pernah direplika |
| 3 | Homepage | Scroll: reveal judul SE COME/SE BEBE/SE BAILA + kartu peach | Section/kartu reveal dan overlap saat scroll | Tampil statis, tanpa animasi reveal | Tidak — gerakan tidak terkonfirmasi terpisah dari scroll (§8A BELUM) |
| 4 | Homepage | Marquee "DU LUNDI AU SAMEDI, DE 18H A 1H" + "Ridgeline 262 en couleurs" | Strip marquee; gerakan tidak terkonfirmasi dari screenshot diam | Teks berulang statis, tanpa gerakan | Tidak — gerakan tidak terkonfirmasi (§8A BELUM); nilai terminal 39s/28s TIDAK dipakai |
| 5 | Homepage | Hover RÉSERVER: underline muncul | Underline muncul saat hover | Underline muncul saat hover (CSS :hover, instan, tanpa transisi) | Tidak — tanpa gerakan teramati (§8A BELUM); nilai terminal 350 ms TIDAK dipakai |
| 6 | Homepage | Filmstrip hero: thumbnail tengah highlighted/lebih besar | Thumbnail tengah tampak highlighted/lebih besar | Thumbnail tengah dibuat lebih besar (120px) + outline, statis | Tidak — keadaan statis, tanpa gerakan teramati (§8A BELUM); nilai terminal 450 ms TIDAK dipakai |
| 7 | Homepage | Foto hero rooftop, foto taco, foto polaroid | Foto asli | Placeholder berlabel "[GAMBAR]" | Tidak — aset asli tidak tersedia |
| 8 | Homepage | Paragraf ketiga SE BAILA | Terpotong di tepi bawah screenshot ("...et c'est à peu") | Klausa tidak lengkap dihilangkan; paragraf berakhir di "c'est écrit sur les murs" | Tidak — teks terpotong tidak dilengkapi |
| 9 | Homepage | Wordmark hero "Ridgeline 262" | Sempat tertutup sebagian oleh modal ("mu" … "cha" terlihat) | Dibangun penuh | Tidak — modal hanya menutupi sementara; dicatat §11 |
| 10 | Homepage | Footer wordmark raksasa "Ridgeline 262" | Terpotong di tepi bawah | Dibangun apa adanya, terpotong oleh overflow (tinggi dibatasi) | Tidak — sesuai catatan drafting |
| 11 | Homepage | Logo bibir | Logo bibir asli | Bentuk dekoratif (emoji bibir) | Tidak — aset asli tidak tersedia |
| 12 | LA CARTE | PDF eksternal | PDF di cdn.qr-code-generator.com, viewer kosong, tanpa harga | Tidak dibangun; tombol "VOIR TOUTE LA CARTE" tidak membuka PDF | Tidak — PDF eksternal, konten tidak teramati |
| 13 | Semua | Cookie modal / age gate | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, taco, dan polaroid: diganti placeholder berlabel; tidak ada aset asli di build.
- Modal promo krem: hanya §12, tidak pernah direplika di build meski berstatus Terverifikasi di §8A.
- PDF LA CARTE: eksternal dan viewer kosong; tidak dibangun, tanpa harga.
- Marquee, reveal scroll, underline hover, filmstrip: dibangun statis; nilai terminal (marquee 39s/28s, underline 350 ms, filmstrip 450 ms, modal 350/450 ms) HANYA tercatat di section INSPEKSI TERMINAL pada prompt dan tidak dipakai di §8A maupun di build.
- Durasi fade layar loading: asli "tidak tercatat"; build memakai nilai stand-in 1s yang diungkap di §11.
- Klausa terakhir paragraf SE BAILA yang terpotong ("...et c'est à peu") dihilangkan, bukan dilengkapi.
