# Laporan Beda — Margin Works North (gabungan No. 852)

Perbandingan antara situs asli (laporan inspeksi batch 131) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader | Layar merah penuh "05/24" + progress bar (load kedua) | TIDAK dibangun (loader) | Tidak — §11 |
| 2 | Homepage | Header sticky | "MARGIN WORKS", "CLOSED (10—6PM)", "LONDON, ENGLAND", nav HOME / WORK / ENTERTAINMENT / ABOUT / FEED / PODCAST / CONTACT / SHOP, titik merah di HOME | Dibangun apa adanya, sticky | Tidak |
| 3 | Homepage | Hero | "MARGIN WORKS®" raksasa, "SCROLL TO EXPLORE"; video hero adegan merah di load 1, merah polos di load 2 | Dibangun latar merah + "MARGIN WORKS®" + "SCROLL TO EXPLORE"; area video sebagai placeholder berlabel | Tidak — §8A r3 BELUM, §11 |
| 4 | Homepage | Highlights | Carousel kartu proyek (The Mountain, Here, Tomorrow, Vault Snap, dll.); kartu bergeser/miring mengikuti scroll; gambar kartu blok merah polos | Dibangun sebagai baris kartu horizontal dengan teks verbatim + placeholder gambar berlabel; tanpa gerak scroll-driven | Tidak — §8A r2 BELUM, §11 |
| 5 | Homepage | The Studio | "/ MAKE YOUR MARK", "The Studio", "/ THE LOWDOWN", kalimat terpotong di tepi bawah | Dibangun apa adanya, terpotong, JANGAN dilengkapi | Tidak — §11 |
| 6 | Homepage | The Proof | "Awards", "Say Nice Things", daftar penghargaan + media | Dibangun apa adanya | Tidak |
| 7 | Homepage | Clients | "/ CLIENTS", "Trusted By the Best", 8 nama klien | Dibangun apa adanya | Tidak |
| 8 | Homepage | Showreel | "PLAY (1:26)", "SHOWREEL / 2025", "● 1:26", "MARGIN WORKS © MMXXVI", "Reel" | Dibangun sebagai placeholder video berlabel dengan teks verbatim | Tidak — §11 |
| 9 | Homepage | News | Dua berita bertanggal 27/02/2026 dan 18/05/2026, "See All [20] →" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "Let's Talk" + footer merah | "Let's Talk"; footer kontak, alamat, sosial, nav, "© MARGIN WORKS NORTH STUDIO 2026", "MARGIN WORKS" raksasa miring | Dibangun apa adanya | Tidak |
| 11 | Homepage | Hover Work / About | Tidak ada perubahan terlihat | Hover tanpa gerak dibangun | Tidak — §8A r5 BELUM |
| 12 | /work | Halaman Work | Header + "All [86]" + dropdown + dua kotak merah, tanpa judul proyek terbaca | Dibangun sebagai view kedua: header + "All [86]" + dropdown + dua placeholder merah berlabel | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Gambar/video proyek (§11): me-render blok merah polos di browser observasi — konten tidak terlihat; semua area gambar/video dibangun sebagai placeholder berlabel, JANGAN karang gambar proyek.
- Preloader "05/24" + progress bar (§8A r1, BELUM): loader — TIDAK dibangun. Durasi preloader tidak ada di CSS terminal ('tidak tercatat').
- Carousel Highlights (§8A r2, BELUM): kartu bergeser/miring mengikuti scroll — scroll-driven, bukan animasi berdurasi; dibangun statis sebagai baris kartu.
- Video hero (§8A r3, BELUM): adegan terlihat di load 1, merah polos di load 2 — tidak ada gerak kontinu terverifikasi; dibangun sebagai placeholder video.
- Sticky header (§8A r4, BELUM): dibangun sticky tanpa gerak. Penumpukan teks header dengan teks section di satu posisi scroll (§11) adalah anomali, dicatat saja.
- Hover Work/About (§8A r5, BELUM): tidak ada perubahan terlihat — build dengan hover tanpa gerak. Nilai terminal `color .6s` pada nav link hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Halaman Work (§11): tanpa judul proyek yang terbaca — dibangun header + "All [86]" saja.
- Final reload GAGAL (§11): ERR_TIMED_OUT lalu ERR_CONNECTION_CLOSED — kegagalan situs, dicatat saja.
- Tidak ada stand-in durasi di situs ini.
- Tidak ada modal cookie di situs ini.
