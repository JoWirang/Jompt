# Laporan Beda — Kestrel Works Prime (kestrelworksprime.example)

- **Nomor gabungan:** 214 (DPS #14, Awwwards)
- **URL:** https://kestrelworksprime.example (redirect ke /eu/en/)
- **Sumber:** laporan inspeksi batch 03 DPS (observasi ulang live browser Env 2, 27 Nov 2026, 08:10–08:23 Makkah). Di Env 1 situs mentok di layar loading; di Env 2 situs TERBUKA penuh — laporan ini memakai Env 2.

## Perbedaan yang disengaja

1. **Loader dipercepat** — situs asli butuh 30–45 detik sampai homepage terlihat di Env 2 (di Env 1 loading tidak selesai sama sekali). Build menampilkan loader navy gelap yang sama (logo New Balance, "miu miu", ikon bola tenis) selama sekitar 3 detik lalu masuk ke halaman start.
2. **Latar foto** — situs asli memakai foto blur Coco Gauff di lapangan tenis. Build memakai blok latar bernuansa merah/krem/abu-biru dengan garis lapangan putih (tanpa foto asli); framing latar berubah secara pelan (pan/crossfade) seperti teramati.
3. **Game live** — situs asli adalah game Pong dengan bola bergerak real time dan skor yang berubah sendiri saat diamati (OPPONENT 01, lalu 02, YOU 00). Build mengimplementasikan game Pong yang bisa dimainkan: bola bergerak, skor berubah saat bola lolos, paddle pemain digerakkan tombol panah ↑ / ↓ sesuai instruksi di layar. Di situs asli, menekan tombol panah tidak menghasilkan gerakan paddle yang terlihat jelas — build tetap mengimplementasikan kontrol panah karena itu instruksi yang ditampilkan situs; perbedaan ini dicatat di sini.
4. **Layar jeda foto** — situs asli menampilkan foto full-screen dengan "Click to continue →". Build menampilkan layar jeda bernuansa foto blur (tanpa foto asli) dengan teks yang sama.

## Yang tidak dibuat

- **Toko Miu Miu (kestrelworksprime.example)** — halaman kedua adalah toko Miu Miu, situs berbeda. Produk, harga (mis. RC 150 "€ 890", 530 SL "€ 900"–"€ 1.000"), dan footer toko didokumentasikan di spesifikasi §7 saja dan TIDAK masuk build. Tombol "Discover the collection" di build bersifat presentasional.
- Tombol "Share the game" dan "Mute" bersifat presentasional; perilakunya tidak diuji di laporan.
- Tidak ada foto, video, atau aset eksternal — semua visual dibuat dengan CSS/JS.
- Tidak ada footer — halaman start game situs asli tidak memiliki footer.

## Animasi

- Terverifikasi dan diimplementasikan: latar foto pan/crossfade pelan; bola tenis bergerak real time di lapangan; skor berubah saat game berjalan.
- Belum teramati (tidak diimplementasikan sebagai animasi): gerakan ikon bola tenis di loader; efek hover tombol "Start"; pergantian layar transisi/intro/instruksi/jeda foto; gerakan paddle saat tombol panah ditekan di situs asli.
- Semua durasi "tidak tercatat" kecuali animasi bola preloader: 0.8s dari CSS situs (inspeksi terminal 27 Nov 2026).

## Kontradiksi internal

Dipertahankan apa adanya di spek, prompt, dan build: instruksi "Press ↑ or ↓ on your keyboard" vs paddle pemain yang praktis diam di situs asli; label "OPPONENT" di atas dan "YOU" di bawah vs paddle di kiri dan kanan lapangan; overlay pause "Set Kestrel Works Prime!" padahal skor baru 00–02.
