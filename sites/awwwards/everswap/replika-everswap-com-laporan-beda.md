# Laporan Beda — Solstice Works Press (replika vs situs asli)

- **URL asli:** https://solsticeworkspress.example
- **Halaman kedua:** Tidak ada halaman kedua di domain
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Loader dipercepat: di replika persentase menghitung 0% → 100% dalam sekitar 4 detik (asli: kira-kira satu menit pada kedua load; load 2 mencapai 90% setelah sekitar 30 detik). Sifat lengket dipertahankan: pada 100% loader diam sampai pengguna scroll, baru hero muncul.
- Lanskap lukisan pegunungan asli disederhanakan: replika memakai bentuk pegunungan dari lapisan gradasi dan bidang warna (tanpa aset gambar eksternal). Detail lukisan, sudut kamera, dan jalur fly-through persis tidak direplika — scene asli adalah lanskap lukisan yang bergerak saat scroll.
- Fly-through scroll di replika diimplementasikan sebagai pergeseran dan blur bertahap pada lapisan pegunungan + fade teks section; kamera 3D asli tidak direplika.
- Efek blur huruf mid-transition ("One Pool" terlihat sebagai "Opol") diimplementasikan sebagai blur + overlap huruf selama transisi; artefak "Opol" TIDAK dijadikan teks.
- Logo diamond putih kecil dan gambar gunung berbingkai diamond di loader memakai placeholder berlabel "[logo diamond]" dan "[gambar gunung]" — bukan gambar asli.
- Tombol "Launch App" di replika: hover menukar label menjadi "Coming soon" (sesuai observasi); tombol bukan link dan tidak membuka apa pun, sesuai aslinya.
- Link footer "Telegram" / "Twitter (X)" inert di replika (asli: eksternal, tidak dibuka saat observasi).

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "DeFi at Peak.", "Scroll to start", "Launch App", "Coming soon", "One Pool", "Swap. Lend.", "Borrow.", "Solstice Works Press unifies trading, lending, and borrowing through single-sided liquidity pools.", "Where liquidity", "Flows", "Smoother execution, more efficient markets, and better capital use across the system.", "Made", "for EVERyone", keempat kartu (LPs, Borrowers, Traders, ReDeFined) beserta deskripsinya, "Every Function", "Building a more capital-efficient foundation for on-chain markets.", "Stay close to the summit", "Climb with Solstice Works Press", "Telegram", "Twitter (X)".
- Tidak ada baris copyright di homepage — replika juga tidak menampilkan copyright.
- Tidak ada halaman kedua di domain — replika satu halaman.
- Kontradiksi dipertahankan: tombol berlabel "Launch App" tetapi hover menunjukkan "Coming soon" (aplikasi tidak bisa diluncurkan dari tombol).
- §8A: 5 Terverifikasi (loader menghitung naik + gambar gunung fade masuk, fly-through, heading fade/blur, penutup bingkai diamond, klik diamond), 1 BELUM TERAMATI (hover "Launch App").

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada "Launch App" sebagai animasi (pergantian label instan tanpa gerakan teramati).
- Pemetaan persis lima diamond tepi kiri ke section (klik diuji untuk section 3, 4, dan 5).
- Penempatan visual ketiga kartu (LPs, Borrowers, ReDeFined) pada posisi scroll itu (hanya heading "Traders" yang ada di page text pada saat itu).
- Durasi / easing semua animasi: tidak tercatat.
