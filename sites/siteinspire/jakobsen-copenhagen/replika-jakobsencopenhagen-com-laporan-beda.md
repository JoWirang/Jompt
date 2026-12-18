# Laporan Beda — Note & Type West (gabungan No. 875)

Perbandingan antara situs asli (laporan inspeksi batch 135) dan build replika di `index.html`. Situs PARTIAL — grup cookie #32.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Products", "Retailers", "Stories", "About", "Contact", "EN / DE" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | Foto/video layar penuh burung camar di atas atap Note & Type West; "Note & Type West" / "EST. 1975" / "Design by Tradition. Note & Type West by Heart." | Dibangun sebagai placeholder video berlabel "Video placeholder — burung camar di atas atap Note & Type West" + teks hero verbatim | Tidak — §8A r1 BELUM; video diduga, durasi tidak terukur |
| 3 | Homepage | Load | Layar putih kosong, hero muncul setelah ~15 detik | Placeholder langsung terlihat; jeda muat tidak direplika | Tidak — waktu load, bukan animasi terukur |
| 4 | Homepage | Modal cookie | Modal Cookiebot by Usercentrics di tengah halaman pada load 2 ("This website uses cookies" + "DENY" / "ALLOW SELECTION" / "ALLOW ALL"); halaman di belakang redup/blur | TIDAK dibangun (aturan keras); teks modal hanya di §12 spec | Tidak |
| 5 | Homepage | Scroll | TIDAK teramati (observasi dihentikan di load 2) | Tidak ada section bawah hero yang dibangun | Tidak — tertunda menunggu Jo (grup cookie #32) |
| 6 | Homepage | Hover | TIDAK teramati | Tanpa efek hover | Tidak — tertunda menunggu Jo |
| 7 | Homepage | Footer | TIDAK tertangkap | Tidak dibangun | Tidak — tertunda menunggu Jo |
| 8 | — | Halaman kedua | TIDAK dibuka | TIDAK dibangun | Tidak — tertunda menunggu Jo (grup cookie #32) |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A baris 1, BELUM): posisi camar berbeda antar screenshot load 1 dan load 2 — diduga video bergerak, tapi durasi video/loop tidak terukur — build memakai placeholder video berlabel, tanpa animasi. Kandidat terminal hero fade opacity 0,8 detik saat videoLoaded adalah mekanisme kemunculan hero setelah video siap, bukan durasi video — BUKAN fill, JANGAN isi §8A.
- Modal cookie: TIDAK dibangun (aturan keras); teksnya hanya di §12 spec.
- Scroll, hover, halaman kedua, footer: tidak teramati karena observasi dihentikan di load 2 — tidak dibangun; tertunda menunggu keputusan Jo (grup cookie #32).
- Tidak ada stand-in berdurasi di build; durasi §8A "tidak tercatat".
- Nilai terminal lain (sweep 20 detik, border-link 0,3 detik, card-reveal 0,5 detik, setInterval 2500 ms) — terminal-only, elemennya tidak teramati / tidak ada baris §8A yang cocok.
