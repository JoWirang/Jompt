# Laporan Beda — Halftone Studio Nine (gabungan No. 1106)

Perbandingan antara situs asli (laporan inspeksi batch 182) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar pink solid awal load (§8A r1) | Load 1 diawali layar pink solid, lalu poster terlukis — loading state / preloader, bukan animasi terverifikasi | Poster langsung tampil settle, tanpa layar pink awal + §11 | Tidak — §8A r1 BELUM (preloader) |
| 2 | Homepage | Pola poster saat scroll (§8A r2) | Pola poster bergeser posisi saat halaman di-scroll; scroll-linked | Pola poster berulang yang bergeser secara alami mengikuti scroll halaman + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover teks poster "RADICAL IMAGINATION" (§8A r3) | Tidak ada perubahan yang terlihat | Tidak ada efek hover pada teks poster + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "halftonestudionine.example" (§8A r4) | Tidak ada perubahan yang terlihat | Tidak ada efek hover pada teks "halftonestudionine.example" + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Tile poster | Satu tile lengkap + tile tetangga terpotong di tepi layar (fragmen "019", "ONAL", "IGN", "ENCE", "MBER", "NGEL", "TWERP", "ELGIUM", "ntegratedconf.org") | Tile lengkap berulang dengan tile tetangga terpotong di tepi, fragmen yang sama + §11 | Tidak — perilaku asli |
| 6 | Homepage | Tahun konferensi | Situs mengiklankan "Halftone Studio Nine 2019", BUKAN 2017 (label penugasan salah) | Build memakai "Halftone Studio Nine 2019" sesuai situs + §11 | Tidak — sesuai situs asli |
| 7 | Homepage | Form (text field + Submit) | Ada di page tetapi TIDAK PERNAH terlihat di screenshot mana pun; tidak dipakai | TIDAK dibangun; hanya didokumentasikan di §9 dan §11 | Tidak — tidak pernah teramati |
| 8 | Homepage | Halaman kedua / footer | Tidak ada: tanpa nav/link/menu; scroll 10+ halaman + End tidak mencapai footer; poster hanya berulang | Tidak ada halaman kedua dan tidak ada footer di build | Tidak — tidak ada di situs asli |
| 9 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar pink solid awal load (§8A r1, BELUM): pelukisan gambar / loading state — dibangun poster settle tanpa layar pink awal + §11.
- Pola poster bergeser saat scroll (§8A r2, BELUM): scroll-linked — dibangun pola berulang yang bergeser mengikuti scroll apa adanya + §11.
- Hover teks poster (§8A r3–r4, BELUM): no change — dibangun tanpa efek hover + §11.
- Form (text field + tombol Submit): ada di page tetapi tidak pernah terlihat di screenshot — TIDAK dibangun, hanya didokumentasikan + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.
