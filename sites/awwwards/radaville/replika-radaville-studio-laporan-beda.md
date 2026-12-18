# Laporan Beda — Chronicle Nine (gabungan No. 1002)

Perbandingan antara situs asli (laporan inspeksi batch 161) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Preloader | Preloader + gate Enter | "Thinking Things \| 0 \| Into Existence" (load 1), "Thinking Things \| 100 \| Into Existence" (load 2), "Chronicle Nine", "A MULTI-DISCIPLINARY DESIGN STUDIO", "Elevating Spaces, Defining Aesthetics, Cultivating Brands", "Enter", "....", "(CLICK ANYWHERE FOR SOUND)" | Dibangun apa adanya; counter 0 → 100 berjalan selama 2 detik (stand-in, lihat bawah); teks "(CLICK ANYWHERE FOR SOUND)" dibangun TANPA audio | Tidak — stand-in dinyatakan di §11 |
| 2 | Homepage | Transisi Enter | Foto memudar menjadi arch burgundy solid, lalu foto kamar mandi Casa Lumen | Dibangun dengan nilai terukur r1: overlay bergeser dengan transform 1,1 detik cubic-bezier(0.76,0,0.24,1) + opacity 0,8 detik ease-in-out | Tidak |
| 3 | Homepage | Viewer proyek | "1 - 3", "Casa Lumen", "01 Work", "....", "Year 2024", "Scroll", "hello@chroniclenine.example", "Brennfeld, Northland", "[ 01 ] [ 02 ] [ 03 ]"; scroll memutar ke "2 - 3" Orrin's Oldtown "Year 2018" "[ 50 ]" lalu "3 - 3" Orrin's Downtown "Year 2015" "[ 100 ]" | Dibangun apa adanya; putaran proyek mengikuti scroll (instant swap, tanpa durasi) | Tidak — §8A r4 BELUM |
| 4 | Homepage | Header | "Chronicle Nine", "[ 00 ]", "Menu" | Dibangun apa adanya | Tidak |
| 5 | Menu | Menu layar penuh | "Work", "About", "Curation", "Contact", "01 Services", "Interior Design", "Art Direction", "Branding", "02 Location", "Chronicle Nine GmbH", "Lindenhof 12", "00000 Brennfeld", "Northland", "03 Social", "Instagram", "Spotify", "Thinking Things Into Existence.", "Turning Ideas Into Meaningful Products.", "A Multi-Disciplinary Design Studio", "Privacy Policy", "\|", "Imprint", "Elevating Spaces, Defining Aesthetics, Cultivating Brands." | Dibangun apa adanya; "About" membuka view About, "Work" kembali ke homepage; link lain berupa teks tanpa aksi | Tidak |
| 6 | About | Halaman kedua | "STUDIO — PROFILE", "(About)", paragraf tentang studio | Dibangun sebagai view terpisah di file yang sama; heading dalam keadaan akhir "PROFILE" (bukan "DROFILE" mid-animasi); slide-in memakai nilai terukur r2: transform 1,1 detik cubic-bezier(.165,.84,.44,1), opacity 0,6 detik, delay ~0,1 detik | Tidak |
| 7 | Homepage | Hover foto / hover Menu | Tidak ada perubahan terlihat | Dibangun statis, tanpa perubahan | Tidak — §8A r5–r6 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Audio — preloader menulis "(CLICK ANYWHERE FOR SOUND)" tetapi build TANPA audio sama sekali (aturan program: tidak ada elemen audio di build).
- Foto proyek asli (Casa Lumen, Orrin's Oldtown, Orrin's Downtown) — dibangun sebagai placeholder berlabel [GAMBAR ...].
- Footer — tidak ada di homepage asli, tidak dibangun.
- Counter preloader (§8A r3, BELUM): hanya titik ujung 0 dan 100 yang terlihat di load berbeda — build memakai STAND-IN 2 detik untuk hitungan 0 → 100; §8A r3 tetap "tidak tercatat".
- Putaran proyek saat scroll (§8A r4, BELUM): scroll-driven — build memutar proyek mengikuti scroll, tanpa durasi terjadwal.
- Hover foto Casa Lumen (§8A r5, BELUM) dan hover "Menu" (§8A r6, BELUM): tanpa perubahan terlihat — build statis.
- Link "Curation", "Contact", "Instagram", "Spotify", "Privacy Policy", "Imprint" di menu — tidak dibuka saat observasi, tidak dibangun sebagai halaman.
- Tidak ada teks cookie yang terlihat di screenshot Chronicle Nine mana pun.
