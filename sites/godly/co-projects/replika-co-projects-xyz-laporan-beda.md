# Laporan Beda — Replika Sable & Co Studio (797)

- **URL asli:** https://sablecostudio.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL 0/5 (§8A: semua baris BELUM)

## Ringkasan

Build mereplika homepage Sable & Co Studio (bar atas, logomark "Co" raksasa, foto judul, Set 1 / Set 2, paragraf intro, caption [01]–[21], heading Brick dan Smoke) dan halaman Builder sebagai view terpisah dalam file yang sama. Tanpa footer, sesuai situs asli.

## Perbedaan build vs spesifikasi

1. **Logo "Co" raksasa dibangun statis.** Situs asli menampilkan logo yang bergerak lambat saat scroll dan sempat menutupi bar navigasi, tetapi gerak itu BELUM Terverifikasi (posisi ditentukan scroll) dan inspeksi terminal memastikan logo adalah dua setengah-lingkaran SVG dengan `duration-0` (instant) tanpa animasi/transisi. Build memakai dua setengah-lingkaran SVG statis, tanpa gerak scroll.
2. **Foto diganti placeholder berlabel.** Semua foto (foto judul, Set 1 / Set 2, foto [01]–[21]) dibangun sebagai blok berwarna berlabel dengan caption verbatim di bawahnya, karena foto asli tidak disertakan (tanpa aset eksternal) dan isi tiap foto selain caption tidak tercatat di laporan.
3. **"Loading Builder…" tidak dibangun sebagai animasi.** View Builder langsung menampilkan kolom exploded + ukuran + "Buy Now: Atelier100" saat dibuka.
4. **Foto muncul tanpa efek.** Situs asli menampilkan foto saat masuk viewport tanpa fade/slide terbedakan (r5, BELUM); build menampilkan semua foto langsung, tanpa efek kemunculan.
5. **Hover navigasi tanpa perubahan.** Sesuai observasi (r4, BELUM): tautan "Sable & Co Studio", "Builder", "About" tidak berubah warna atau underline saat di-hover; build juga tidak memberi efek hover pada navigasi.
6. **Hover tautan dalam teks tidak dibangun.** Tautan "Thomas Adank", "Atelier100", dan "source" tampil sebagai tautan tanpa efek hover khusus, karena efek hovernya tidak teramati (tidak di-hover dua kali).
7. **`.animate-flip` (5 detik) dan CSS Swiper tidak dibangun.** Keduanya adalah library terbundel tak terpakai di homepage (koreksi terminal §11) — bukan animasi situs ini.
8. **Tanpa footer.** Build berakhir di caption [21] + ruang putih, sama seperti situs asli.
9. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk typo "more that that" [sic] di caption [05] dan huruf truk "LON DON BR ICK" / "COMPANY" / "LIMITED".
- Urutan section, judul "001 (Brick and Smoke)", Set 1 / Set 2, paragraf intro lengkap, caption [01]–[21], heading "Brick" dan "Smoke", serta isi halaman Builder (kode + ukuran + "Buy Now: Atelier100") sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi semua baris §8A tetap "tidak tercatat".
- Tujuan tautan "About" dan tautan dalam teks tidak tercatat.
