# Laporan Beda — Driftwood Stay Studio (gabungan No. 929)

Perbandingan antara situs asli (laporan inspeksi batch 146) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Fade-in hero (§8A r1) | "A POETIC / SENSE OF PLACE" pucat → cokelat penuh tanpa input (Terverifikasi) | Dibangun dengan fade-in saat load | Tidak — durasi tidak tercatat (terminal diblokir); build memakai 1 detik sebagai stand-in, dicatat §11 |
| 2 | Cornelia Suite | Fade-in (§8A r2) | Krem kosong → foto kamar penuh (Terverifikasi) | Dibangun sebagai top view dengan fade-in | Tidak — durasi tidak tercatat; stand-in 1 detik, dicatat §11 |
| 3 | Homepage | Modal musiman (§8A r3) | "SEE YOU NEXT SPRING", tutup musim dingin, buka lagi 24 Mar 2027; muncul antar observasi (BELUM) | TIDAK dibangun sebagai popup; teks di §12 | Tidak |
| 4 | Homepage | Hover "SCROLL DOWN" (§8A r4) | Tidak ada perubahan yang terlihat (BELUM) | Tanpa perubahan saat hover | Tidak |
| 5 | Homepage | Hover logo (§8A r5) | Tidak ada perubahan yang terlihat (BELUM) | Tanpa perubahan saat hover | Tidak |
| 6 | Homepage | Section reveal (§8A r6) | Scroll-driven, tidak ada mid-transition tertangkap (BELUM) | Tidak dibangun sebagai animasi | Tidak |
| 7 | Homepage | Hero | "A POETIC / SENSE OF PLACE", "HOTEL du Driftwood Stay Studio", "SORRENTO", lima bintang, "SCROLL DOWN" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Header | "MENU", "BOOK NOW" tersembunyi di hero, muncul setelah scroll | Header muncul saat scroll (JS) | Tidak |
| 9 | Homepage | "WHERE / time / STOPS" | Sebagian terpotong di tepi bawah | Dibangun apa adanya, tidak dilengkapi | Tidak |
| 10 | Homepage | SUITES and ROOMS | "SUITES and ROOMS", "CORNELIA SUITE", "ARMIDA SUITE" | Dibangun apa adanya; Cornelia Suite membuka top view | Tidak |
| 11 | Homepage | RISTORANTE Driftwood Stay Studio | "RISTORANTE Driftwood Stay Studio", "VIEW MORE" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "HOTEL du Driftwood Stay Studio", "SORRENTO", "PIAZZA DELLA VITTORIA, 6 | SORRENTO, ITALY", "TEL. +39 081.878.01.18 | hello@driftwoodstaystudio.example", "CIN: IT063080A120R4MQ25", "CODICI GDS:", "Amadeus: RRODUT", "Sabre: 620895", "Galileo/Apollo: DK665", "Worldspan: A2172", "Pegasus: 98473", "PRIVACY POLICY", "FOLLOW US" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Modal musiman "SEE YOU NEXT SPRING" — TIDAK dibangun sebagai popup (preseden 757/760); teksnya hanya di §12.
- Paragraf intro — tertutup modal di satu screenshot, TIDAK dikutip (§11).
- "WHERE / time / STOPS" sebagian terpotong di tepi bawah — ditampilkan apa adanya, JANGAN dilengkapi (§12).
- Durasi fade-in hero dan Cornelia Suite tidak tercatat — terminal diblokir HTTP 520 Cloudflare, tidak ada nilai CSS; build memakai 1 detik sebagai stand-in (§11).
- Tidak ada cookie banner, pop-up cookie, atau chat widget di situs ini.
