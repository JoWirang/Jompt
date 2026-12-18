# Laporan Beda — The HCT (gabungan No. 625)

Perbandingan antara situs asli (laporan inspeksi batch 85) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Wallpaper | Ken Burns zoom/pan | Framing berubah antar screenshot (figur penuh → crop dekat wajah → figur penuh); navigasi dan judul tidak bergerak | Animasi enter 2,2 detik cubic-bezier(.16,1,.3,1) + drift 42 detik linear delay 2,2 detik pada artwork (nilai terukur) | Tidak — §8A Terverifikasi, nilai terukur; bukan stand-in |
| 2 | Wallpaper | Hover "NEXT ↦" | Tidak ada perubahan terlihat; hanya kursor jadi pointer | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Wallpaper | Hover "INDEX" | Tidak ada perubahan terlihat; hanya kursor jadi pointer | Tanpa perubahan saat hover; klik membuka overlay INDEX | Tidak — §8A BELUM |
| 4 | Wallpaper | Overlay INDEX | Buka tanpa slide/fade teramati | Overlay tampil instan (tampil/sembunyi tanpa transisi) | Tidak — §8A BELUM |
| 5 | Wallpaper | Pita | Pita diagonal biru miring: "HCT", "TOP 100", "028" | Dibangun apa adanya | Tidak |
| 6 | Wallpaper | Navigasi | "THE HCT — TOP 100 Harbor Craft Two", "✶", "SEE THE BOOK ↗", "ABOUT", "INDEX", "SOUND ON", "FIT", "NEXT ↦" | Dibangun apa adanya; "SEE THE BOOK ↗" merah/oranye | Tidak |
| 7 | Wallpaper | Judul + kredit | H1 "LICHEN HCT TRAIL" / "2005" / "COPY LINK" / "ROWAN | CANADA" | Dibangun apa adanya | Tidak |
| 8 | Wallpaper | Tombol play ▶ + SOUND ON | Tidak diaktifkan — statis | Dibangun statis, tanpa suara, tanpa pemutaran | Tidak — tidak diaktifkan (§11) |
| 9 | Wallpaper | Artwork | Ilustrasi anime: gadis berambut hijau terang panjang, atasan garis merah-putih, berjongkok memegang pistol hitam, background abu-abu hijau; logo "HCT" emas tiga dimensi di lantai | Placeholder berlabel dengan deskripsi artwork; animasi Ken Burns terukur diterapkan pada placeholder | Tidak — artwork asli tidak bisa dipakai |
| 10 | Wallpaper | Penomoran | Ribbon "028" vs URL /w/37 | Keduanya dibangun/dicatat: ribbon "028", URL tercatat /w/37 di spec | Tidak — perbedaan penomoran dicatat §11 |
| 11 | INDEX | Grid 100 tile | Grid 7 kolom, label "№ 001"–"№ 100"; tile № 001–042 tampilan pertama, № 043–091 setelah scroll dalam grid; warna label bervariasi (biru gelap, merah, kuning) per grup baris | 100 tile dengan label nomor, grid bisa di-scroll; label memakai siklus biru gelap/merah/kuning per grup baris | Tidak — penugasan warna per grup tidak tercatat (§11) |
| 12 | INDEX | Judul tile № 066 | "STITCHFIELD / 2007 · JAYEMVEE | USA" tampil saat kursor di atas tile | Judul tampil saat tile № 066 di-hover | Tidak |
| 13 | INDEX | Header overlay | "THE HCT — TOP 100 Harbor Craft Two · INDEX" / "· SEEN 0 OF 100" / "CLOSE ✕" | Dibangun apa adanya; "CLOSE ✕" menutup overlay | Tidak |
| 14 | INDEX | Judul tile lain | Tidak terlihat di screenshot | Tidak dibangun | Tidak — hanya № 066 yang terlihat (§12) |
| 15 | INDEX | Tile Editors' Pick | Kotak merah "★" putih di sudut kanan atas tile Editors' Pick (tile mana saja tidak tercatat) | Tidak dibangun pada tile mana pun | Tidak — tile mana saja tidak tercatat (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Ken Burns (§8A baris 1, Terverifikasi): nilai terukur enter 2,2 detik cubic-bezier(.16,1,.3,1) + drift 42 detik linear delay 2,2 detik dipakai langsung di build — bukan stand-in. Catatan: keyframe utama hanya scale; "pan" (translate) hanya ada di `tdrift` thumbnail (terminal-only, nilai acak via JS) dan tidak masuk §8A.
- Hover "NEXT ↦" dan "INDEX" (§8A baris 2–3, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Overlay INDEX (§8A baris 4, BELUM, "tidak tercatat"): buka tanpa slide/fade teramati — build tampil/sembunyi instan.
- Judul tile INDEX selain № 066 tidak terlihat di screenshot — tidak dibangun; hanya label nomor yang dibangun.
- Tile Editors' Pick yang mana saja tidak tercatat per tile — kotak merah "★" tidak dibangun.
- Artwork wallpaper asli tidak bisa dipakai — build memakai placeholder berlabel dengan deskripsi artwork.
- Wallpaper "№ 000 · Unlocked" dari HTML statis (inspeksi terminal) bukan yang teramati di browser — tidak dibangun; yang dibangun № 028 "LICHEN HCT TRAIL".
- Redirect: curl terminal tidak menemukan redirect HTTP (navigasi ke /w/37 via JS); browser teramati redirect ke /w/37 — keduanya dicatat di §11.
