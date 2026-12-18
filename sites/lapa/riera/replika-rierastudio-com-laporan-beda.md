# Laporan Beda — Replika Vectora Craft (824)

- **URL asli:** https://vectoracraft.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL cookie #29 (0/1; §8A: r1 BELUM)

## Ringkasan

Build mereplika homepage Vectora Craft dari yang tertangkap di load pertama: bar navigasi, giant "Vectora Craft" dengan leaf line-art, strip marquee bawah dengan dua fragmen, dan ikon WhatsApp. Dialog cookie TIDAK dibangun. Scroll, hover, dan halaman kedua tidak teramati (tertunda, butuh keputusan Jo).

## Perbedaan build vs spesifikasi

1. **Dialog cookie tidak dibangun.** Situs asli menampilkan dialog cookie Spanyol di kiri bawah; build tidak punya dialog sama sekali. Disengaja, sesuai aturan cookie dan catatan drafting. Teks dialog hanya ada di §12 spesifikasi.
2. **Marquee bawah statis.** Situs asli diduga punya marquee bergerak, tapi hanya satu frame yang terlihat di browser (r1 BELUM). Build menampilkan dua fragmen yang tertangkap ("…dscape Studio & Gardening Services" dan "Landscape Stud…") sebagai strip statis; geraknya tidak dibangun. Koreksi terminal — marquee adalah loop waktu GSAP 50 px/detik, bukan scroll-driven — dicatat di §11 spesifikasi dan prompt, bukan sebagai fill §8A.
3. **Leaf line-art.** Leaf line-art hijau terang di kiri atas dan kanan bawah digambar sebagai garis SVG sederhana; artwork asli tidak disertakan (tanpa aset eksternal).
4. **Ikon WhatsApp.** Dibangun sebagai ikon tanpa teks di kanan bawah, sesuai observasi.
5. **Nav SERVICES / PROJECTS / CONTACT dan pemilih bahasa CA / EN / ES.** Tampil sebagai teks; tujuannya tidak tercatat di laporan, jadi semuanya tautan mati (data-dead).
6. **Tidak ada halaman kedua.** Halaman kedua tertunda (butuh keputusan Jo); build hanya homepage.
7. **Tidak ada footer.** Tidak ada footer yang teramati di laporan; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk fragmen marquee yang terpotong ("…dscape Studio & Gardening Services", "Landscape Stud…"), tanpa dilengkapi.
- Nav "HOME", "SERVICES", "PROJECTS", "CONTACT", "CA", "EN", "ES" dengan "EN" digarisbawahi dan "HOME" di atas panel terang.
- Giant "Vectora Craft" dengan huruf "R" pertama sebagian tertutup leaf line-art.

## Yang tidak diverifikasi

- Durasi r1 tetap "tidak tercatat".
- Isi halaman SERVICES, PROJECTS, CONTACT dan efek scroll/hover tidak tercatat.
