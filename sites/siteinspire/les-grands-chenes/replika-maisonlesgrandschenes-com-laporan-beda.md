# Laporan Beda — Alder Systems 28 (gabungan No. 874)

Perbandingan antara situs asli (laporan inspeksi batch 135) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load 1 | Tampil UNSTYLED — teks hitam polos, link biru bergaris bawah, huruf serif default, tanpa foto | Dibangun STYLED seperti load 2 (halaman krem, foto placeholder) | Tidak — load 1 adalah keadaan gagal muat, bukan desain; §11 |
| 2 | Homepage | Foto hero | Blok taupe polos, foto (rumah kayu berkaca di antara pohon ek) baru muncul setelah ~15 detik | Placeholder [GAMBAR] berlabel yang langsung terlihat; jeda muat tidak direplika | Tidak — §8A r1 BELUM, waktu load bukan animasi terukur |
| 3 | Homepage | Foto section | Beberapa section pertama tampil sebagai persegi panjang beige/taupe polos; foto "LA MAISON" baru muncul setelah ~10 detik | Placeholder [GAMBAR] berlabel yang langsung terlihat | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hover "LES CHAMBRES" / "Réserver" | Tidak ada perubahan yang terlihat (hover 2×) | Tanpa efek hover | Tidak — §8A r3 BELUM |
| 5 | Homepage | Lingkaran "Réserver" | Tetap terlihat di kanan atas selama scroll (sticky) | Dibangun sebagai lingkaran cokelat fixed di kanan atas | Tidak — §8A r4 BELUM; animasi entrance bigCtaAnim 0,4 detik + delay 1 detik (terminal) tidak dibangun karena itu entrance, bukan sticky |
| 6 | Homepage | Hero | "UNE MAISON D'HÔTE FAMILIALE AU CŒUR DU PÉRIGORD NOIR" / "Alder Systems 28" / "C'est dans le frémissement léger des chênes..." / "FIG.1" / "ECORCE DE CHÊNE" | Dibangun apa adanya | Tidak |
| 7 | Homepage | "LA FORÊT" | "Création originelle et perpétuelle..." (teks penuh) | Dibangun apa adanya | Tidak |
| 8 | Homepage | "LA MAISON" | "Un lieu conçu en communion avec la nature" + teks + "Découvrir la maison →" | Dibangun apa adanya | Tidak |
| 9 | Homepage | "LES CHAMBRES" | 4 kamar ("Chambre 1 — De 1 à 2 personnes" dst.) + "De 60 € à 140 € / nuit / petit-déjeuner inclus" + "Découvrir nos chambres →" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "LA DÉCOUVERTE" | "Nichés au cœur de la Vallée de la Vézère..." + "Découvrir notre terroir et les activités →" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "LE BIEN-ÊTRE" | Hanya fragmen yang terlihat ("intime qui vous permettra de réactiver l'harmonie entre votre corps et votre esprit" + teks kolam/yoga/sepeda) | Dibangun apa adanya; fragmen ditampilkan apa adanya, tidak dilengkapi | Tidak — §11 |
| 12 | Homepage | Footer | "MAISON D'HÔTES" / "Alder Systems 28" / "226 ROUTE DE LA POULARIE / 24290 VALOJOULX / PÉRIGORD NOIR" / "+33 6 24 10 61 06" / "hello@aldersystems28.example" / "INSTAGRAM" / "© Alder Systems 28 2024" / "LES CHAMBRES / LA MAISON / LA DÉCOUVERTE" / "IDENTITÉ LE DIMANCHE / SITE STUDIO KRABB / PHOTOS OUR STORY" | Dibangun apa adanya; "© Alder Systems 28 2024" verbatim (2024, apa adanya) | Tidak |
| 13 | LA MAISON (halaman kedua) | Hero | Blok hero taupe kosong; foto TIDAK PERNAH muncul setelah 15 detik (2 load + final reload) | View LA MAISON dibangun dengan placeholder hero taupe berlabel + fragmen "La nature comme modèle pour une" | Tidak — sesuai keadaan teramati; §11 |
| 14 | LA MAISON (halaman kedua) | Teks | Hanya fragmen "La nature comme modèle pour une" di kaki halaman | Fragmen dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto section (§8A baris 1–2, BELUM): blok taupe lalu foto muncul setelah ~10–15 detik adalah waktu load, bukan animasi terukur — build memakai placeholder berlabel yang langsung terlihat. TIDAK ADA FILL terminal (transisi .3s opacity milik .swiper-pagination, bukan foto; tidak ada reveal-on-scroll yang terukur).
- Hover (§8A baris 3, BELUM): tidak ada perubahan yang terlihat — build tanpa efek hover. Nilai hover generik `all .1s ease-in-out` ada di CSS tapi tidak terikat ke nav/Réserver — terminal-only.
- Lingkaran "Réserver" (§8A baris 4, BELUM): sticky dibangun sebagai elemen fixed; animasi entrance `bigCtaAnim` 0,4 detik, ease-in-out, delay 1 detik (terminal, kandidat lemah) TIDAK dibangun karena itu entrance saat load, bukan perilaku sticky — bukan fill §8A.
- Load 1 UNSTYLED: keadaan gagal muat, bukan desain — build styled seperti load 2.
- Foto hero halaman kedua LA MAISON: tidak pernah muncul di observasi — build memakai placeholder taupe berlabel, bukan foto.
- Tidak ada stand-in berdurasi di build; semua durasi §8A "tidak tercatat".
