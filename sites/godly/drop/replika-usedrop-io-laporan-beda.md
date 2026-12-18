# Laporan Beda — Replika Drop (813)

- **URL asli:** https://tracelineplus.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL 1/10 (§8A: r1 Terverifikasi; r2–r10 BELUM)

## Ringkasan

Build mereplika homepage Drop (bar atas, hero, panel hero berotasi, Old/New World, perks, band "TRUST THEM, TRUST US", Success Stories, Demo Request, "TALK IS CHEAP", blog, footer hitam) dan halaman Detroit Pistons story sebagai view terpisah dalam file yang sama. "ALL SUCCESS STORIES" tidak bernavigasi, sesuai situs asli.

## Perbedaan build vs spesifikasi

1. **Panel hero — STAND-IN.** Hero asli adalah 2 video background autoplay+loop; teks panel 0× di HTML homepage (isi video). Build memakai 5 state panel sebagai siklus video-placeholder berlabel "Video placeholder", satu state tiap 5 detik (nilai stand-in 5 detik/state, dipilih sendiri; interval rotasi asli tidak terukur). Placeholder asterisk di tengah rotasi dibangun sebagai state perantara. §8A r1 tetap "tidak tercatat".
2. **"ALL SUCCESS STORIES" tidak bernavigasi.** Sesuai observasi browser; di build tampil sebagai teks/tautan mati (data-dead). Halaman Detroit Pistons dibangun sebagai view terpisah dan dicapai via kartu Detroit Pistons.
3. **Old/New World.** Situs asli berganti dari Old ke New saat scroll (transisi tak tertangkap, r2 BELUM). Build menampilkan kedua state sekaligus (Old dan New berdampingan) dengan angka revenue masing-masing; tidak ada animasi pergantian yang diklaim.
4. **Band "the OLD WORLD / the NEW WORLD" dan "TRUST THEM, TRUST US".** Teks berulang dibangun statis (satu baris berulang); gerak marquee tidak diklaim (r3, r4 BELUM).
5. **Hover "REQUEST A DEMO".** Situs asli: tombol hitam menjadi putih dengan outline gelap saat hover (colour swap tanpa gerak, r6 BELUM). Build memakai perubahan warna hover yang sama tanpa durasi yang diklaim.
6. **Hover "Get Started Now" dan tab "PAID ADS".** Tidak ada perubahan terlihat di observasi; di build keduanya tampil tanpa efek hover khusus, dan tab "PAID ADS" tidak berpindah.
7. **Carousel Success Stories.** Panah next-slide tidak memajukan slide di observasi (carousel tetap di grup 1 dari 6, r8 BELUM). Build menampilkan ketiga kartu sekaligus tanpa navigasi slide; autoplay Slick mati di situs asli, jadi tidak ada autoplay di build.
8. **Foto dan mock-up.** Foto persik, foto trainer, foto portrait, dan dashboard asli tidak disertakan (tanpa aset eksternal). Setiap panel memakai latar warna bernama (nama warna saja, tanpa kode hex) dan label placeholder "[GAMBAR]" / "Video placeholder".
9. **Typo verbatim.** "SUSBCRIBE TO DROP INSPO" dan "Whats' Drop" ditulis apa adanya, bukan diperbaiki.
10. **Data contoh panel profil.** Email "hello@tracelineplus.example" dan telepon "+44 465 883 298" ditampilkan apa adanya sebagai isi kartu profil Travis Taylor, bukan sebagai kontak situs (lihat §11 spesifikasi).
11. **Halaman Detroit Pistons.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat kartu Detroit Pistons diklik; tombol kembali ke homepage).
12. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "SUSBCRIBE TO DROP INSPO", "Whats' Drop", angka revenue "$1,378,456" dan "$5,927,017", statistik "75% AVG CTR", "63% ENGAGEMENT", "60% CTR", "74% ENGAGEMENT RATE", "19X ROAS", "5X DECREASE IN CPA", dan "5 - 11%".
- Urutan section dan isi tiap section sesuai §6–§7 spesifikasi.
- Teks terpotong ("Black…", "…transforming interactions into personalized experiences and…") ditulis terpotong seperti di laporan, tidak dilengkapi.

## Yang tidak diverifikasi

- Durasi r1–r10 tetap "tidak tercatat".
- Tujuan tautan "Use Cases", "Resources", "Company", "Login" tidak tercatat.
