# Laporan Beda — Beacon Labs 92 (gabungan No. 908)

Perbandingan antara situs asli (laporan inspeksi batch 142) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Heading | Bintang kecil warna-warni di tengah atas; "Canvasly plugins I made" / "over the years"; pill gelap "@beaconlabs92" dengan mark Canvasly | Dibangun apa adanya | Tidak |
| 2 | Homepage | 15 kartu cartridge | KOGEN / DISTORT / NOISY GRADIENTS / 3DGLYPHS / ILLUSTRATIONS / UIMARKS / STIPPLING / GRADIENT MAP / ANIMATE IT / HUES & GRADIENTS / RANDOM HUES / SHAPE SHIFTER / SVG TO CODE / MY INVOICE / PROJECT WAVE — tiap kartu: strip vertikal "beaconlabs92.example", gambar preview, judul, deskripsi, tag "FREE", segitiga di tengah bawah | Semua 15 kartu dibangun dengan judul + deskripsi + tag "FREE" verbatim; area preview sebagai placeholder berwarna (gambar asli tidak dibangun) | Tidak — §11/§12 |
| 3 | Homepage | Hover segitiga KOGEN | Segitiga menyala oranye/kuning terang saat kursor rendah di kartu; tidak ada slide/fade tertangkap; nyala tidak konsisten antar screenshot | Segitiga menyala oranye saat hover (glow CSS, tanpa durasi transisi) | Tidak — §8A r2 BELUM; swap opacity 300 ms dari terminal DITOLAK sebagai fill |
| 4 | Homepage | Hover "@beaconlabs92" / "DISTORT" / "Bold Shapes" | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 5 | Homepage | Logo fixed kanan bawah | "Bold Shapes", "illustrations", "3DGLYPHS" tetap di tempat saat scroll | Dibangun sebagai logo fixed kanan bawah | Tidak — §8A r5 BELUM |
| 6 | Homepage | Footer | "made by Beacon Labs 92 at @beaconlabs92" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Kursor "_" berkedip | Kursor "_" di tiap kartu (di kode: `animation:blink 0.7s infinite`, tapi `@keyframes blink` tidak ditemukan — kemungkinan no-op) | TIDAK dibangun | Tidak — §11 |
| 8 | Halaman kedua (eksternal) | Canvasly Community Kogen | "Kogen - Design System Studio to Generate, Manage, Copy, Export, Dev…", "Plugin • 1.8k • 38.5k users", tombol "Open in Dev Mode", tab "About" dan "Comments 27", teks "Kogen V2 More powerfull and have dev support" | TIDAK dibangun — hanya didokumentasikan (§9) | Tidak — halaman eksternal |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua eksternal Canvasly Community — hanya didokumentasikan (§9), TIDAK dibangun.
- Gambar preview asli tiap kartu — tidak dibangun; area preview dibangun sebagai placeholder berwarna.
- Kursor "_" berkedip 0,7 detik — ada di kode tiap kartu tapi `@keyframes blink` tidak ditemukan di file yang dibedah (kemungkinan no-op) — tidak dibangun (§11).
- Segitiga KOGEN swap opacity 300 ms + kartu rotate 2° 0,3 detik (terminal) — DITOLAK sebagai fill §8A r2 oleh parent; build hanya menampilkan glow oranye saat hover tanpa durasi transisi; §8A r2 tetap BELUM, "tidak tercatat".
- Hover logo bintang 360° 1,2 detik dan logo fixed 400 ms (terminal) — tidak teramati di screenshot, tidak dibangun sebagai animasi.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
