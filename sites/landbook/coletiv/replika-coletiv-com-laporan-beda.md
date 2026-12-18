# Laporan Beda — Margin Works Two (gabungan No. 743)

Perbandingan antara situs asli (laporan inspeksi batch 109) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero + statistik | "Find the right agency for your next project." / "63 Directories" / "20+ Countries" / "100% Manually reviewed" | Dibangun apa adanya | Tidak |
| 2 | Homepage | LATEST DIRECTORIES | 5 baris direktori + "See All" | Dibangun apa adanya; "See All" membuka view /directories | Tidak |
| 3 | Homepage | AT A GLANCE | 12 kartu + "The 2025 Web Design Agencies Report" | Dibangun apa adanya; gambar kecil kartu diganti label placeholder [GAMBAR …] | Tidak |
| 4 | Homepage | Foto udara + benefit | Foto udara hitam-putih; 5 kartu benefit | Foto diganti label placeholder [GAMBAR …]; kartu benefit dibangun apa adanya | Tidak |
| 5 | Homepage | Call-to-action + footer | "Get your agency listed." / "Join the agencies growing through visibility." / wordmark besar "Margin Works Two" / "© 2026 Margin Works Two [terpotong in the screenshot]" | Dibangun apa adanya; copyright hanya bagian terlihat ("© 2026 Margin Works Two"), sisanya terpotong di screenshot dan tidak dilengkapi | Tidak |
| 6 | Homepage | Load appear (§8A r1) | Konten muncul saat load; tidak ada fade yang tertangkap dalam dua keadaan | Build menampilkan konten yang sudah settle; tanpa animasi | Tidak — §8A r1 BELUM |
| 7 | Homepage | Hover "Get Listed" (§8A r2) | Tombol tampak sedikit abu-abu muda dengan glow lembut saat hover (2×) | Perubahan warna hover tanpa gerakan | Tidak — §8A r2 BELUM, durasi tidak tercatat |
| 8 | Homepage | Hover "Browse Directories" (§8A r3) | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 9 | Homepage | Header sticky (§8A r4) | Header tetap di atas saat scroll, tanpa gerakan | Header sticky tanpa gerakan | Tidak — §8A r4 BELUM |
| 10 | Homepage | Tidak ada gerak (§8A r5) | Tidak ada video, carousel, kata berputar, counter, atau scroll-spy | Tidak ada animasi | Tidak — §8A r5 BELUM |
| 11 | Halaman kedua /directories | "The directory" | "The directory" / "Curated directories of design, development and digital agencies." / "LATEST DIRECTORY" / "Top App Development Agencies in Germany" / filter Search / Location / Agency Type | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Load appear (§8A baris 1, BELUM): tidak ada fade yang tertangkap dalam dua keadaan; terminal: 0 keyframes, tidak ada animation/transition untuk hero — appear digerakkan Framer JS. Tidak dibangun sebagai animasi.
- Hover glow "Get Listed" (§8A baris 2, BELUM): glow terlihat saat hover, tetapi terminal: tidak ada aturan `:hover` / `box-shadow` hover untuk tombol di CSS (glow adalah varian Framer JS). Build hanya perubahan warna hover tanpa durasi terukur — §8A tetap "tidak tercatat".
- Hover "Browse Directories" (§8A baris 3, BELUM): tidak ada perubahan terlihat; terminal-only: satu-satunya transition di situs adalah `color .15s` pada link teks — jangan isi §8A.
- Header sticky (§8A baris 4, BELUM): header tetap di atas tanpa gerakan; terminal: `position: sticky` / `position: fixed` 0× di CSS. Dibangun sebagai header sticky tanpa gerakan.
- Tidak ada gerak (§8A baris 5, BELUM): konsisten — CSS situs praktis tanpa animasi (0 keyframes, 1 transition).
- Footer "© 2026 Margin Works Two [terpotong in the screenshot]": teks terpotong di tepi screenshot — tidak dilengkapi.
- Foto udara dan gambar kecil kartu "AT A GLANCE": diganti label placeholder [GAMBAR …].
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
- Stand-in §11: TIDAK ADA (0 Terverifikasi).
