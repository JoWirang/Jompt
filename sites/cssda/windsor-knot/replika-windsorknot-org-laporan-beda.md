# Laporan Beda — Civic Press Collective (gabungan No. 624)

Perbandingan antara situs asli (laporan inspeksi batch 85) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover nav "The Story" | Teks berubah emas/kuning + underline emas saat hover | Hover state: warna emas + underline saat di-hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 2 | Homepage | Hover "The Movie ⌄" + dropdown | Teks berubah emas + underline emas, dropdown abu-abu terbuka dengan item "Cast & Crew", "Technical", "Awards", "Movie Trailer", "Watch Movie" | Dropdown abu-abu terbuka saat hover, isi 5 item verbatim; tanpa slide/fade, tanpa durasi | Tidak — §8A BELUM, tanpa slide/fade teramati |
| 3 | Homepage | Headline hero | "Secret Letters... / A Royal / Scandal" (tidak ada H1 tunggal) | Dibangun apa adanya sebagai judul visual, tanpa tag H1 tunggal | Tidak — catatan §11 |
| 4 | Homepage | Paragraf cerita | "…that abdication of King Aldwin VIII…" / "…Adolph Krenn." | Dibangun verbatim, termasuk "that abdication" dan "Adolph Krenn" | Tidak |
| 5 | Homepage | Foto koran | "World", "Capital City", "King Aldwin VIII abdica…" (terpotong), "December 11, 1936", "INSTRUMENT OF ABDICATION", "I, Aldwin the Eighth..." (terpotong) | Placeholder berlabel dengan teks yang terlihat, elipsis dipertahankan; tidak dilengkapi | Tidak — teks terpotong §12 |
| 6 | Homepage | Panel penghargaan | Dua badge emas: "WEB DESIGN AWARDS / SITE OF THE DAY / 2026" + "Awarded by Web Design Awards / Site of the Day / webdesignawards.example"; "WEB DESIGN AWARDS / NOMINEE / 2026" + "Featured on Web Design Awards / webdesignawards.example" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Tombol emas | "The Story >>" serif hitam di atas emas, bergaris bawah | Dibangun apa adanya; klik membuka view The Story | Tidak |
| 8 | Homepage | Footer | "Larkspur Films" / "PO Box 1042 - Fernhollow, EX 00000" / "(555) 010-4422" / "Copyright © 2026 Larkspur Films| Powered by Civic Press Collective" | Dibangun apa adanya | Tidak |
| 9 | The Story | Panel kertas tua | Dua paragraf verbatim, termasuk "is still married her second husband" dan "Aldwins has proposed" | Dibangun verbatim sebagai view kedua | Tidak |
| 10 | The Story | Film still + caption | Film still pria bersetelan dasi garis merah-biru; caption "H. Alder Coyle as King Aldwin VIII"; film still kedua ber-caption "Civic Press Collective as Prime Minister Harlan Voss" | Placeholder berlabel + caption verbatim | Tidak |
| 11 | The Story | Panel kertas kedua | "Prime Minister HARLAN VOSS and Home Secretary SIR Civic Press Collective MARLOWE arrive unannounced at the King's country estate, Fort Belcrest, to discuss the situation. Aldwin is dismissive; his compromise has been rejected, he will move ahead with the marriage — even if it provokes a constitutional crisis." | Dibangun verbatim sebagai view kedua | Tidak |
| 12 | Homepage | Dropdown "Background ⌄" | Pemicu "Background ⌄" terlihat; isinya tidak teramati | Hanya pemicu yang dibangun; isi dropdown tidak dibangun | Tidak — isi tidak teramati (§12) |
| 13 | Semua | Animasi | Tidak ada animasi teramati; tidak ada animasi scroll | Tidak ada animasi di build | Tidak — §8A 0 Terverifikasi |

## Yang tidak bisa direplika (dan kenapa)

- Hover nav (§8A baris 1–2, BELUM, "tidak tercatat"): tidak ada durasi terukur di CSS untuk hover/dropdown ini (nilai terminal seperti `elementor-animation-push .3s linear` dan entrance `slideInLeft / fadeInDown delay 800ms / zoomIn delay 1600ms` tidak teramati di screenshot) — build memakai hover state instan tanpa durasi.
- Teks foto koran yang terpotong ("King Aldwin VIII abdica…", "I, Aldwin the Eighth...") — tidak dilengkapi, dikutip apa adanya dengan elipsis.
- Isi dropdown "Background ⌄", halaman "The Facts", dan halaman item dropdown "The Movie" tidak dibuka saat observasi — tidak dibangun.
- Panel berikutnya setelah divider emas kedua di halaman The Story terpotong di tepi bawah screenshot — tidak dibangun.
- Foto asli (potret oval, foto koran, film still, piala patung) tidak bisa dipakai — build memakai placeholder berlabel dengan deskripsi foto.
- Tidak ada stand-in untuk situs ini (§8A 0 baris Terverifikasi, tidak ada fill).
