# Laporan Beda — Bramble Labs 771 (replika vs situs asli)

- **URL:** https://bramblelabs771.example
- **JENIS SITUS:** Koleksi artefak digital / NFT onchain
- **Tanggal observasi:** 29 Nov 2026 ~11:54 Makkah
- **Sumber:** laporan inspeksi batch-125-dps-lapa (laporan-inspeksi-batch-125-dps.md) + replika-relics-xyz-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + bar statistik sticky; halaman Bramble Labs 771 eksternal TIDAK dibangun sebagai view internal)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu pucat, ungu, biru, cyan, magenta — bukan kode hex terukur); font memakai keluarga generik monospace/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Orb adalah iframe renderer eksternal (relics-renderer.vercel.app, velocity=2) di atas canvas partikel particle library (150 partikel) | Orb dibangun sebagai bola bercahaya + canvas partikel JS sendiri (150 partikel, gerak kontinu); renderer asli tidak disalin | Tidak ada — renderer eksternal bukan aset situs yang bisa disalin | — |
| 3 | Homepage | Bar statistik | Countdown "NEXT EPOCH" berdetak dari nilai live situs | JS countdown nyata tick 1 detik, mulai dari "10H:50M:01S" (nilai pertama yang teramati) | Tidak ada — nilai awal adalah nilai teramati pertama; countdown live situs terus berjalan | — |
| 4 | Homepage | Lifecycle / Collide | Gambar tahap asli (sempat broken-image di reload akhir) | Blok placeholder berlabel "[GAMBAR]" per tahap — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Homepage | Collide vs Lifecycle | Angka lifespan tahap 4/5/6 berbeda antara kedua section (Collide: 400D/1800D/2200D; Lifecycle: 256D/1,024D/2,048D) | Kedua versi dibangun apa adanya di section masing-masing | Tidak ada — kontradiksi dicatat dua arah di §11, bukan direkonsiliasi | — |
| 6 | Homepage | Navigasi | Hover sel nav: latar menggelap, teks mencerah (instant swap, r3 BELUM) | Sel nav tampil sebagai teks; tidak ada efek hover yang dibangun (r3 BELUM) | Amati ulang dan verifikasi hover bila diperlukan; jangan bangun dari tebakan | Low |
| 7 | Homepage | Hero | Tombol "VIEW COLLECTION" (hover BELUM teramati, r4 BELUM) | Tautan ke koleksi Bramble Labs 771 eksternal; tidak ada efek hover yang dibangun | Cek perilaku hover di situs asli bila diperlukan | Low |
| 8 | Homepage | Semua section | Section muncul saat masuk viewport tanpa fade/slide teramati (r5 BELUM) | Section tampil statis; tidak ada animasi kemunculan yang dibangun | Amati ulang bila diperlukan | Low |
| 9 | Semua | Semua | Homepage + koleksi Bramble Labs 771 sebagai halaman terpisah (domain berbeda) | Satu file index.html; Bramble Labs 771 hanya sebagai tautan keluar, bukan view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan; Bramble Labs 771 tetap eksternal | Low |
| 10 | Homepage | Footer | "© 2049" | "© 2049" verbatim | Tidak ada | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk pengantar hero "Bramble Labs 771 ARE A COLLECTION OF CELESTIAL, EPHEMERAL ARTIFACTS THAT EMBODY THE FRAGILITY OF LIFE AND THE INEVITABILITY OF DEATH.", seluruh tahap Lifecycle (STAGE 1: NEBULA 4D sampai STAGE 6: ZENITH 2,048D), paragraf Collide, perbandingan Immortalize (MUTABLE 256D vs IMMORTAL ∞), formula fee "IMMORTALIZATION FEE = BASE FEE [0.001E] X STAGE MULTIPLIER X SCARCITY MULTIPLIER", pernyataan Journey, dan "© 2049".
- Bar statistik bawah sticky: "SINGULARITY 01Y:02M:24D:14H AGO", "NEXT EPOCH 10H:50M:01S", "MINTED 16,584", "ALIVE 1,716", "BURNED 14,868", "IMMORTAL 1,714".
- Navigasi tujuh sel: "COLLIDE", "IMMORTALIZE", "SIMULATE", "Bramble Labs 771", "OBSERVE", "COLLECT ↗", "CONNECT".
- Animasi §8A r1 (orb partikel kontinu) dan r2 (countdown tick 1 detik) dibangun; r3–r6 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku hover tombol "VIEW COLLECTION".
- Perilaku klik item navigasi COLLIDE, IMMORTALIZE, SIMULATE, OBSERVE, COLLECT, CONNECT.
- Durasi / easing baris §8A r1–r6 (tidak tercatat).
- Tablet dan mobile: not verified.
- Data marketplace Bramble Labs 771 (harga live, floor, volume) — data live yang berubah-ubah, hanya dicatat di §12 spesifikasi, bukan dibangun.
