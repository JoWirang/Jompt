# Laporan Beda — Kopi Senja 25 (gabungan No. 1080)

Perbandingan antara situs asli (laporan inspeksi batch 176, PARTIAL grup cookie #42) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Dialog cookie (§8A r1) | Panel hitam full-height kiri (~1/4 lebar), muncul di load 1 | TIDAK dibangun — teksnya §12 saja | Tidak — BELUM, dialog tanpa gerak; grup cookie #42 |
| 2 | Homepage | Amplop newsletter (§8A r1) | Amplop merah miring di tengah menutupi homepage | TIDAK dibangun — teksnya §12 saja | Tidak — BELUM; observasi dihentikan |
| 3 | Homepage | Hover / scroll elemen apa pun (§8A r2) | Tidak diuji — observasi dihentikan di dialog cookie | Tanpa efek hover/scroll + §11 | Tidak — BELUM, tidak diuji |
| 4 | Homepage | Navigasi | "DOWNLOAD TEST FONTS", "Fonts", "WIP", "Test Fonts", "Projects", "About", "Account" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Kolase spesimen | "TRANSFORM YOUR LIFE BUY", "Strata Grotesk", "Ember HEAT 2021", "SHI" (fragmen terpotong), "aa aaa aal m", "Ember" | Dibangun apa adanya; "SHI" dikutip apa adanya tanpa dilengkapi | Tidak |
| 6 | Homepage | Bagian tersembunyi | Sebagian kolase tersembunyi di balik panel cookie dan amplop newsletter | Placeholder berlabel jujur + §11 | Tidak — tertutup saat observasi |
| 7 | Homepage | Bar merah atas + latar abu-abu | Bar merah di atas; area utama abu-abu | Dibangun apa adanya | Tidak |
| 8 | — | Halaman kedua | TIDAK ADA — tidak dibuka (observasi dihentikan) | TIDAK dibuat | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Dialog cookie + amplop newsletter (§8A r1, BELUM): panel/banner cookie tidak pernah dibangun — teksnya §12 saja (grup cookie #42).
- Hover / scroll (§8A r2, BELUM): tidak diuji karena observasi dihentikan — tanpa efek di build; nilai terminal badge/sticker 2 detik tercatat terminal-only, elemen tidak teramati.
- Halaman kedua: tidak ada — tidak dibuka, tidak dibuat.
- Scroll, load 2, dan reload final: tidak teramati — build hanya dari konten load 1 yang tertangkap.
- Stand-in berangka di build ini: TIDAK ADA.
