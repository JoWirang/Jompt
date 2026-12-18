# Laporan Beda — Clearway (gabungan No. 721)

Perbandingan antara situs asli (laporan inspeksi batch 105) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Judul "20 Art Clearway 25" | Huruf muncul satu demi satu, tertangkap "Ar" lalu penuh | Judul dibangun apa adanya; reveal huruf demi huruf dengan stand-in 1,2 detik (§11) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; 1,2 detik adalah stand-in, bukan nilai terukur |
| 2 | Homepage | Load hitam | Load dimulai hitam lalu settle ke adegan kubah | Build menampilkan tampilan yang sudah settle; tanpa animasi fade terukur | Tidak — §8A r2 BELUM |
| 3 | Homepage | Cahaya kubah | Pergeseran lambat kilau cahaya dan bayangan, tanpa dua keadaan jelas | Kubah sebagai placeholder gambar statis; tanpa animasi drift | Tidak — §8A r3 BELUM |
| 4 | Homepage | Scroll | Scroll tidak menggerakkan tampilan | Satu view tetap full-screen, tanpa scroll | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "Start exploring" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover judul "Art Clearway" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r6 BELUM |
| 7 | Homepage | Wordmark + kubah + tombol | "Clearway" / "GALERIE SOLEN" / kubah berkisi bundar krem dan abu-abu / "Start exploring" pill putih / "Best enjoyed with sound on" | Dibangun apa adanya; kubah diganti label placeholder [GAMBAR — kubah berkisi bundar] | Tidak |
| 8 | Halaman kedua (URL sama) | "The Clearway Art Prize" | Teks pameran + "About the Theme" + teks tema Shadows + "Scroll to know more"; scroll tidak menggerakkan tampilan | Dibangun sebagai view kedua di file yang sama (klik "Start exploring"); view kedua juga tanpa scroll | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Reveal judul (§8A baris 1, Terverifikasi): durasi tidak tercatat dari observasi maupun terminal (`.intro-title` opacity 0 tanpa transition; stagger CSS milik kursor custom, bukan judul). Stand-in build 1,2 detik (preseden 704 r1) hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Suara (§12): "Best enjoyed with sound on" — suara TIDAK dibangun; tidak ada elemen audio di build.
- Black fade saat load dan drift cahaya kubah (§8A baris 2–3, BELUM): tidak ada dua keadaan gerak yang terverifikasi — tidak dibangun sebagai animasi.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
