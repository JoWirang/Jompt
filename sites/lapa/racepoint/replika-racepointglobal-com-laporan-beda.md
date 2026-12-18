# Laporan Beda — Replika Module Nine Studio (825)

- **URL asli:** https://moduleninestudio.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** FULL (3/9; §8A: r2, r3, r4 Terverifikasi; r1, r5, r6, r7, r8, r9 BELUM)

## Ringkasan

Build mereplika homepage Module Nine Studio (hero video, About + marquee, Featured Projects, Services, Case Studies, Clients, Awards baris pertama, Socials, band email, footer) dan halaman /projects sebagai view terpisah dalam file yang sama. Loader ~8 detik TIDAK dibangun. Menu overlay dibangun dengan transisi sliced→settle memakai stand-in 0,6 detik.

## Perbedaan build vs spesifikasi

1. **Loader ~8 detik tidak dibangun.** Situs asli menampilkan layar hitam di bingkai merah terang dengan bentuk loader putih kecil sebelum hero; build langsung menampilkan hero. Disengaja, sesuai catatan drafting.
2. **Video hero — STAND-IN.** Video asli adalah stream HLS yang looping dan tidak bisa direplika. Build memakai placeholder berlabel "Video placeholder — hero video (looping)" dengan nama-nama klip yang terlihat di capture (skydiving, exoskeleton, tractor, parachute). §8A r2 tetap "tidak tercatat".
3. **Menu overlay sliced→settle — STAND-IN 0,6 detik.** Huruf item menu muncul sliced dan offset lalu settle bersih, dengan durasi transisi 0,6 detik (nilai stand-in 0,6 detik, dipilih sendiri; durasi asli tidak terukur karena data interaksi SiteBuilder berada di file schunk yang 403). §8A r3 tetap "tidak tercatat". Penomoran loncat 06 dipertahankan verbatim ("01 HOME, 02 ABOUT, 03 PROJECTS, 04 TEAM, 05 BLOG, 07 CONTACT").
4. **Judul "LATEST PROJECTS" di /projects — STAND-IN 0,6 detik.** Sama seperti r3: huruf sliced lalu settle dengan durasi transisi 0,6 detik (nilai stand-in). §8A r4 tetap "tidak tercatat".
5. **Hover item menu.** Item menu mendapat blok latar merah dan huruf miring saat hover, sesuai observasi (instant swap; tidak ada durasi yang diklaim).
6. **Hover tombol "MENU".** Tanpa perubahan terlihat, sesuai observasi; menu hanya terbuka lewat klik.
7. **"SOCIAL MEDIA" blur.** Item layanan dibangun sebagai teks biasa tanpa efek blur (r7 BELUM, satu frame saja).
8. **Awards.** Hanya baris pertama yang dibangun ("BRONZE", "SNAPPY AWARDS", "OPEN-CORE", "2024"); baris 2+ tidak terbaca di screenshot dan tidak dikarang.
9. **Marquee About.** Dibangun sebagai strip teks statis berulang ("Module Nine Studio®" dan "THE EARNED-FIRST CREATIVE AGENCY THAT UNLOCKS THE VALUE OF TECHNOLOGY."); geraknya tidak dibangun.
10. **Kursor crosshair kustom tidak dibangun** (r9 BELUM).
11. **Foto/artwork asli tidak disertakan.** Featured Projects dan kartu Socials memakai placeholder berlabel "[GAMBAR]" (tanpa aset eksternal).
12. **Halaman /projects.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "03 PROJECTS" diklik di menu; "CLOSE" kembali ke homepage), dengan "LATEST PROJECTS" dan "SCROLL".
13. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "Module Nine Studio©", pernyataan About dan Featured Projects, daftar Services, Case Studies, Clients, Socials, dan footer.
- Urutan section homepage sesuai §6 spesifikasi.
- "REPUTATION IS EARNED" tampil dua kali, sesuai laporan.

## Yang tidak diverifikasi

- Durasi r1, r2, r3, r4, r5, r6, r7, r8, r9 tetap "tidak tercatat".
- Baris award ke-2 dan seterusnya, serta tujuan "VIEW OPEN ROLES →", "SEE MORE →", dan "Subscribe to our newsletter" tidak tercatat.
