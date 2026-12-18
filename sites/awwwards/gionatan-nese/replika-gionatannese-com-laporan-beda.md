# Laporan Beda — Lucan Reeve Studio (replika vs situs asli)

- **URL:** https://lucanreeve.example
- **JENIS SITUS:** Portfolio (multi-disciplinary designer)
- **Tanggal observasi:** 27 Nov 2026, Env 1 07:45–08:47 +03
- **Sumber:** laporan inspeksi DPS batch 02 (laporan-inspeksi-batch-02-dps.md) — bagian No. 206 — + replika-lucanreeve-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Projects sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero kolase | Foto/grafis asli (kartu hitam dengan silinder perak, mobil merah, taman, potret, bunga, dan lain-lain) | Blok placeholder berwarna deskriptif dengan label isi gambar — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu sangat pucat, hitam, cream — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Preloader | Counter naik lambat: terlihat "056", lalu "070" setelah sekitar 8 detik; hero baru muncul setelah menunggu lagi (durasi total tidak tercatat) | Preloader dipercepat wajar di build (sekitar 4 detik, counter 000 → 100) agar bisa dipakai | Tidak perlu diperbaiki — percepatan disengaja dan dicatat di sini | Low |
| 4 | Homepage | Hero kolase | Kolase scroll-driven lebih dari 50 layar scroll sebelum "Selected work" tercapai | Kolase scroll-driven dipadatkan ke satu section tinggi yang digerakkan scroll (menyebar/berputar/merapat ikut scroll), lalu "Selected work" menyusul | Tidak perlu diperbaiki — pemadatan disengaja agar replika bisa dipakai; perilaku scroll dipertahankan | Low |
| 5 | Homepage | Selected work | Section tidak pernah tercapai secara visual di homepage (hero kolase lebih dari 50 layar); teksnya dari teks halaman | Section dibangun dari observasi halaman /projects (5 proyek yang sama, gambar muncul dari bawah saat scroll) | Tidak perlu diperbaiki — isi sama dan terverifikasi di /projects | Low |
| 6 | Homepage | Footer | Footer homepage dari teks halaman ("Connect", "Let's work together", "hello@lucanreeve.example", "Made with care in London", dan lain-lain) — tidak tercapai secara visual | Footer homepage TIDAK masuk build (hanya §12 spesifikasi); build memakai footer /projects "Lucan Reeve Studio ©2026 All Rights Reserved" yang terlihat | Cek footer homepage secara visual di situs asli bila memungkinkan | Low |
| 7 | Semua | Semua | Homepage + Projects sebagai halaman terpisah (URL berbeda: / dan /projects) | Satu file index.html; Projects sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 8 | Homepage | Header | Klik "Projects 2" percobaan pertama langsung navigasi; percobaan berikutnya tertunda sebelum berubah | Klik "Projects 2" langsung berganti ke view Projects (tanpa jeda) | Tidak perlu diperbaiki — jeda adalah perilaku muat, bukan desain | Low |
| 9 | Homepage | Header | Tombol "Turn on sound" dan tautan "About 3" | Ada di build tapi tidak berfungsi (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan di situs asli | Low |
| 10 | Homepage, Projects | Semua | Durasi / easing animasi persis (counter preloader, gerakan kolase) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk navigasi "LR.D", "Creative Space 1", "Projects 2", "About 3", "Turn on sound"; paragraf intro lengkap; 5 proyek Selected work dengan deskripsinya (3 deskripsi terpotong sampai titik potong, sesuai laporan); 7 entri Explorations termasuk typo asli "3D Design Explroation" untuk "Minerals—"; "Coming soon", "Verniciatura Rosa— Brand Strategy, Website Design, Visual Identity", "Neshamah— Brand Strategy, Visual Identity"; "NESHAMAH"; footer /projects "Lucan Reeve Studio ©2026 All Rights Reserved".
- Preloader: "Lucan Reeve Studio", "LR .D", "Multi-Disciplinary Designer", counter besar di tengah bawah.
- Hero: kolase spiral foto/grafis tanpa heading besar yang terlihat; heading "Lucan Reeve Studio — Multi-Disciplinary Designer" dicatat hanya di teks halaman, tidak ditampilkan sebagai heading besar.
- Kontradiksi dipertahankan apa adanya: "Explroation" vs "Exploration"; daftar /projects sepuluh entri pada kunjungan pertama vs lima plus dua "Coming soon" pada kunjungan kedua; heading utama di teks halaman tapi tidak terlihat di hero.
- Animasi §8A: counter preloader naik + kolase menyusun jadi spiral; kolase scroll-driven menyebar/berputar/merapat (dua arah); caption "Modercromo 3D Design Exploration" saat hover kartu hitam tengah; latar pill abu pucat saat hover link navigasi; gambar proyek /projects muncul dari bawah saat scroll; label "View" mengikuti kursor saat hover gambar proyek — diterapkan; klik "Creative Space 1" (lompat) dan klik "Projects 2" (navigasi) — ditandai belum teramati sebagai animasi, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Klik "Creative Space 1" sebagai animasi (lompat ke atas hero).
- Klik "Projects 2" sebagai animasi (navigasi, sempat tertunda).
- Tujuan tombol "Turn on sound" dan tautan "About 3".
- Tujuan tautan footer homepage.
- Isi lengkap deskripsi proyek "Anchor", "Prancer 330 P4 Concept", dan "Erina Basto" (terpotong di laporan).
- Durasi total preloader dan durasi / easing semua animasi (tidak tercatat).
- Detail gambar kolase hero selain yang disebutkan di laporan.
- Tablet dan mobile: not verified.
