# Laporan Beda — Cinder Press 47 (cinderpress47.example)

- Nomor gabungan: 477 (DPS-500 #277), SiteInspire.
- Sumber: laporan inspeksi batch 56 (observasi live 28 Nov 2026) + inspeksi terminal batch 56.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Header: "Cinder Press 47" kiri atas, tombol hamburger kanan atas; klik hamburger menampilkan "Work" / "About" / "Contact" secara instan (tanpa gerakan), sesuai observasi.
2. Headline "We are a creative studio based in New York, Copenhagen, and Paris." dan filter "Featured" (hitam), "Brand Identity", "Product & Packaging", "Image", "Grid", "List".
3. Grid proyek dua kolom dengan 8 caption verbatim: "NR2889 Victoria's Secret Bare", "NR2957 Hennessy Brand Identity", "NR3022 Moët & Chandon x Pharrell Williams", "NR2975 Victoria's Secret Fragrance Range", "Reinvigorating a Fragrance Range for Today", "Rika Studios Paper NR3333", "The Garment NR3308", "Schedoni Modena NR2943" — tiap tile berupa placeholder berlabel yang menajam lewat crossfade opacity 350 ms, ease-out, saat load/scroll masuk tampilan (staggered).
4. Footer lengkap: tiga alamat studio (NYC, CPH, PARIS), "hello@cinderpress47.example", "Instagram →", "LinkedIn →", "© 2026 Cinder Press 47 Privacy policy", "Enter your email" — tanpa perubahan hover, sesuai observasi.
5. Halaman About sebagai view kedua (latar hitam, teks putih/abu-abu): 3 paragraf verbatim, "Leadership", dan 4 baris Leadership bertanda "+": "Jacob Wildschiødtz Executive Creative Director, Co-Founder", "Rana Kardestuncer Managing Director", "Troels Faber Design Director, Co-Founder", "Elina Asanti Creative Director".
6. Transisi ke About dibangun sebagai wipe/fade hitam 1000 ms, cubic-bezier(0.45,0,0.55,1) — overlay hitam memudar masuk, view berganti, lalu overlay memudar keluar.

## Yang tidak direplika / berbeda

1. Semua gambar proyek adalah placeholder berlabel, bukan gambar asli; efek "blur" di build adalah lapisan abu-abu yang menghilang lewat crossfade opacity 350 ms — bukan filter blur, sesuai situs asli (LQIP + crossfade, 0 kemunculan `filter: blur(...)` di CSS/JS situs).
2. Baris Leadership dibangun sebagai baris statis bertanda "+" — isi di bawah Leadership (Services/Clients) tidak terbaca di observasi dan tidak dilengkapi; baris tidak di-expand.
3. Menu hamburger tampil instan tanpa animasi — §8A No. 3 tetap BELUM TERAMATI, "tidak tercatat" (kandidat transisi `transform` 100–200 ms di CSS tidak terpetakan 1:1 ke elemen menu).
4. Hover tautan footer tanpa perubahan di build — §8A No. 4 tetap BELUM TERAMATI, "tidak tercatat".
5. Urutan kota dibiarkan berbeda apa adanya: homepage "New York, Copenhagen, and Paris", About "New York, Paris, and Copenhagen" — tidak diseragamkan.
6. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
7. Durasi animasi: §8A 2/4 terverifikasi (No. 1 crossfade 350 ms ease-out; No. 2 wipe hitam 1000 ms); No. 3 dan 4 "tidak tercatat".
8. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
