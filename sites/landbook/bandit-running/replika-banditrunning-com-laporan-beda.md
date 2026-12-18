# Laporan Beda — Alba Botanicals West (albabotanicalswest.example)

- Nomor gabungan: 318 (DPS-500 #118), Landbook.
- Sumber: laporan inspeksi batch 24 (observasi live 27 Nov 2026) + inspeksi terminal batch 24 (27 Nov 2026).
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Bar atas hitam: "20% OFF THE MEMBERSHIP".
2. Header: logo "Alba Botanicals West", "COLLECTIONS↓", "WOMEN'S↓", "MEN'S↓", "ACCESSORIES↓", "THE MEMBERSHIP", "EVERYTHING↓", "LOGIN", keranjang "0", penghitung leaderboard "0.000 KM" di kanan atas.
3. Penghitung KM: penghitung JS nyata yang digerakkan scroll (0.000 KM di atas → 0.003 KM di bawah, mengikuti scroll), sesuai observasi 0.000 → 0.001 → 0.002 → 0.003 KM.
4. Submenu "COLLECTIONS" saat hover: "STEADY STATE", "ALL STEADY STATE" (oranye), "WOMEN'S" / "MEN'S", "COLLECTIONS & CAPSULES" — "WINTER 2026", "FALL 2026", "SUMMER 2026", "SPRING 2026", "LOOKBOOKS", dengan tautan "SHOP".
5. Hero: placeholder video berlabel (video asli menampilkan "Unable to play media" di browser observasi); tautan "SHOP WOMENS", "SHOP MENS", "BLACK FRIDAY".
6. Foto lookbook besar sebagai placeholder berlabel; strip "EVOLVE Alba Botanicals West →" (statis).
7. "EVOLUTION REPORT" — "THE 2025 EVOLUTION REPORT", "In 2025, Alba Botanicals West evolved. It was the year we pushed our fabrics further, dialed in the fit, and opened the world of Alba Botanicals West to more runners than ever before."
8. Foto-foto "BOULDER, COLORADO" sebagai placeholder berlabel.
9. "THE WINTER 2026 PLAYLIST" — "LISTEN ON SPOTIFY"; foto-foto di balik layar sebagai placeholder berlabel.
10. Footer: "GET UPDATES", kolom "Email"; "NEED SUPPORT?" "We're just an email away. Drop us a line and we'll get back to you within 48 hours for order related" [terpotong di data halaman, apa adanya]; "PRIVACY POLICY", "TERMS OF SERVICE", "RETURN POLICY".
11. Halaman WINTER 2026. DELIVERY 1. sebagai tampilan kedua di file yang sama (tautan "WINTER 2026" di submenu): judul, breadcrumb, tombol kategori "ALL", "BASE & RACE", "MID LAYER", "OUTER LAYER", "ACCESSORY", "LIFESTYLE", filter, "77 PRODUCTS", "SORT BY", produk "Men's Brushed Stamina™ Tights - Black" "$128" "$115.20" "MEMBERS SAVE 10%" dan "Women's Karuishi™ Long Sleeve Race Crop - Graphite" "$160" "$144", tanda "PRE-ORDER", "LOADING...".

## Yang tidak direplika / berbeda

1. Tidak ada banner cookie di situs ini (tidak teramati) — tidak ada yang direplika.
2. Panel leaderboard tersembunyi ("LEADERBOARD", "HIGH SCORES", "RANK" "1ST" "NAME" "AAA" "SCORE" "KM", "NEW HIGH SCORE!" "KM SCROLLED") hanya ada di data halaman — TIDAK ada di build (hanya §12 spesifikasi).
3. Video hero asli tidak terputar di browser observasi; build memakai placeholder berlabel, bukan video.
4. Semua foto adalah placeholder berlabel, bukan gambar asli.
5. Hover "BLACK FRIDAY" tidak terverifikasi (terhalang submenu) — di build tautan tampil tanpa perilaku hover yang diklaim.
6. Hover "WINTER 2026" di submenu tidak mengubah warna — sesuai observasi (tidak ada perubahan).
7. Durasi animasi: tidak ada durasi yang terukur untuk animasi yang terverifikasi (penghitung KM adalah penghitung scroll, bukan animasi berdurasi); semua sel durasi "tidak tercatat". Nilai CSS lain dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt final, tetapi tidak satu pun yang jelas milik penghitung KM.
8. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
