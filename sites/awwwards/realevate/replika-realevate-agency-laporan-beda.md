# Laporan Beda — Solstice Works (solsticeworks.example)

- **Nomor gabungan:** 213 (DPS #13, Awwwards)
- **URL:** https://solsticeworks.example
- **Sumber:** laporan inspeksi batch 03 DPS (observasi live browser Env 1, 27 Nov 2026).

## Perbedaan yang disengaja

1. **Imej foto** — situs asli memakai foto (kolam infiniti di preloader, wanita di balkoni di hero, foto properti di kartu kategori). Build memakai blok warna (biru langit, biru laut, krem/pasir, hijau zaitun) tanpa gambar.
2. **Stacked cards** — situs asli memakai kartu bertumpuk yang mengecil/naik dengan parallax saat scroll. Build mengimplementasikan efek yang sama dengan kartu berwarna dan transformasi scroll.
3. **Footer** — footer hanya tercantum dari teks halaman (penempatan tidak terverifikasi di layar), sehingga dicatat di §12 spesifikasi dan TIDAK masuk build.
4. **Klik "About" di nav** — saat scroll bertindih, nav tertutup kartu aktif di situs asli. Build menyediakan navigasi ke view About lewat tombol nav (tanpa meniru kondisi tertutup kartu).

## Yang tidak dibuat

- Tombol "Play video" di halaman About bersifat presentasional; perilaku video tidak diuji saat observasi.
- Tidak ada foto, video, atau aset eksternal.
- Tidak ada form kontak yang berfungsi.

## Animasi

- Terverifikasi dan diimplementasikan: angka preloader berguling ("27" → "26" → "25"); hero membesar/mengisi layar saat load; stacked cards mengecil/naik + parallax saat scroll; marquee bergerak saat scroll; gambar kartu kategori membesar saat hover.
- Belum teramati (tidak diimplementasikan sebagai animasi): klik "About" saat kartu bertindih; hover tombol "Explore Selection".
- Semua durasi "tidak tercatat" kecuali hover kartu kategori: 0.8s cubic-bezier(.18,.13,0,.99) dari CSS situs (inspeksi terminal 27 Nov 2026).

## Kontradiksi internal

Dipertahankan apa adanya di spek, prompt, dan build: tab menyebut "Cyprus, Montenegro & Georgia" sementara konten hanya menonjolkan Cyprus/Montenegro; "‘The next best thing’ — a fully planned communities…"; hero menyebut tiga negara vs About menyebut agensi "global"; footer "© 2026 Solstice Works".
