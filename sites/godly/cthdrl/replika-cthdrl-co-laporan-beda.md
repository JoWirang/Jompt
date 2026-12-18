# Laporan Beda — Replika Camille Laurent Systems (796)

- **URL asli:** https://camillelaurentsystems.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL 3/7 (§8A: r2, r3, r7 Terverifikasi; r1, r4, r5, r6 BELUM)

## Ringkasan

Build mereplika homepage Camille Laurent Systems (bar atas, marquee, hero, galeri 14 panel, tombol ALL WORK) dan halaman Work index sebagai view terpisah dalam file yang sama. Preloader "0/14" TIDAK dibangun, sesuai catatan drafting. Tanpa footer, sesuai situs asli.

## Perbedaan build vs spesifikasi

1. **Preloader "0/14" tidak dibangun.** Situs asli menampilkan layar hitam dengan counter "0/14" di tiap load; build langsung menampilkan hero. Disengaja, sesuai catatan drafting.
2. **Video panel JEEN-YUHS — STAND-IN.** Video asli tidak bisa direplika (video dirender client-side; tidak ada durasi terukur). Build memakai frame video sebagai placeholder berlabel "VIDEO — JEEN-YUHS" dengan fragmen kata di layar yang berganti satu fragmen tiap 2 detik (nilai stand-in 2 detik per fragmen, dipilih sendiri). Hanya fragmen yang terlihat di screenshot yang dipakai ("KA…", "OT A…BOU"); kata di layar tidak dikutip utuh. §8A r7 tetap "tidak tercatat".
3. **Galeri horizontal.** Situs asli menggerakkan galeri ke samping lewat scroll vertikal halaman penuh. Build memakai area galeri sticky: scroll vertikal di area galeri menggeser panel ke samping dan counter kanan atas maju 0/14 sampai 14/14, ganti per panel. Pergantian angka memakai fade 0,4 detik (nilai terukur terminal).
4. **Marquee atas.** Dibangun bergerak dengan animasi CSS 15 detik per putaran, linear, infinite (nilai terukur terminal). Teks marquee memakai dua fragmen yang terlihat di laporan; teks lengkap marquee tidak tercatat, jadi pengulangan fragmen dipakai untuk mengisi strip.
5. **Busur hero.** Busur putih tipis digambar sebagai garis SVG statis; gerak busur saat scroll (r4, BELUM) tidak dibangun.
6. **Hover CONTACT.** Underline saat hover dibangun (underline terlihat setelah hover di observasi); durasi tidak diklaim.
7. **Hover VIEW / hello@camillelaurentsystems.example.** Tautan "VIEW" tiap kartu dan "hello@camillelaurentsystems.example" tampil sebagai tautan tanpa efek hover khusus, karena efek hovernya tidak teramati (tidak di-hover dua kali).
8. **Palet tiap panel.** Tiap panel memakai latar warna bernama (nama warna saja, tanpa kode hex) sebagai pengganti foto/artwork asli: fotografi hitam-putih, merah-cokelat, kuning cerah, hijau limau, kulit hitam, poster putih, merah dan putih, aksara hijau cerah, cakram merah, kepala berkilau, bendera krem, figur magenta, biru dan putih. Foto/artwork asli tidak disertakan (tanpa aset eksternal).
9. **Deskripsi RUMFOORDS.** Ditulis terpotong persis seperti di laporan ("…luxury and cult…"), tidak dilengkapi.
10. **Halaman Work index.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "WORK" atau "ALL WORK" diklik; "↩ BACK" kembali ke homepage). Filter tampil sebagai teks; kartu menampilkan judul dan layanan sesuai laporan.
11. **Tanpa footer.** Build berakhir di panel 14 + tombol "ALL WORK", sama seperti situs asli.
12. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "LETS" tanpa apostrof dan "Market.Leger.com" [sic].
- Counter 0/14 → 14/14, marquee 15 detik/putaran linear infinite, fade pergantian angka 0,4 detik — sesuai §8A dan inspeksi terminal.
- Urutan section, 14 panel beserta judul/klien/tautan, dan isi halaman Work index sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r1, r4, r5, r6, r7 tetap "tidak tercatat".
- Tujuan tautan "CONTACT" dan "hello@camillelaurentsystems.example" tidak tercatat.
