# Laporan Beda — Replika Henrik Solberg House (819)

- **URL asli:** https://henriksolberghouse.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL 0/6 (§8A: semua BELUM — r1, r2, r3, r4, r5, r6)

## Ringkasan

Build mereplika homepage Henrik Solberg House (layout dua kolom: kiri pinned, kanan scroll; header, intro, daftar Selected Work, 12 blok proyek) dan halaman Gymly sebagai view terpisah dalam file yang sama. Homepage tanpa footer sendiri, sesuai situs asli.

## Perbedaan build vs spesifikasi

1. **Blok Gymly dan Off-grid — teks homepage tidak dikutip.** Kedua blok terlewat tanpa frame legible di observasi. Build menampilkan blok "Gymly" dan "Off-grid" hanya sebagai judul + placeholder "[GAMBAR]", tanpa teks homepage yang dikarang. Isi halaman Gymly yang lengkap ada di view Gymly, bukan di blok homepage.
2. **Video proyek — STAND-IN.** Video Cut & Paste, Minerals, dan Myth dibangun sebagai placeholder berlabel "Video placeholder — Cut & Paste" / "Video placeholder — Minerals" / "Video placeholder — Myth". Durasi terukur terminal (13,57 / 14,2 / 10,1 detik) adalah terminal-only dan tidak dipakai di build; §8A r6 tetap "tidak tercatat".
3. **Gambar proyek — STAND-IN.** Foto/artwork asli tidak disertakan (tanpa aset eksternal); tiap blok memakai placeholder berlabel "[GAMBAR]".
4. **Hover "Funders Report".** Observasi mencatat ganti gambar kolom kanan sebagai instant swap; kode terminal menunjukkan fade 0,25 detik (dua arah, lihat §11 spesifikasi). Build mengikuti observasi: hover pada "Funders Report" menggulir kolom kanan ke blok Funders Report secara instan (tanpa transisi) dan tautan mendapat underline saat hover.
5. **Hover logo "Henrik Solberg House".** Tanpa perubahan, sesuai observasi.
6. **Kotak hitam di samping "ABOUT".** Dibangun sebagai kotak hitam kecil yang selalu terlihat di samping "ABOUT" (terlihat sebelum dan sesudah hover di observasi), bukan sebagai efek hover.
7. **Kolom kiri pinned.** Dibangun dengan kolom kiri `position: sticky` dan kolom kanan bergulir; layout dua kolom dipertahankan.
8. **Halaman Gymly.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "Gymly" di daftar Selected Work diklik; tautan kembali ke homepage tersedia). Teks sesuai §7.5 spesifikasi.
9. **Tanpa footer.** Build berakhir di blok Digital Third ("© 2025 The Digital Third / Privacy Policy / Terms of Service"), sama seperti situs asli.
10. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.
11. **Teks terpotong.** "90% / of grantmakers do not publicly" ditulis apa adanya seperti di laporan, tidak dilengkapi; marker "[terpotong]" tidak dipakai di build.

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "specialising", "centring", "Cuvée Jean-Paul GP Mediterranean Rouge 2022 £9.50", dan "© 2025 The Digital Third / Privacy Policy / Terms of Service".
- Urutan 12 blok proyek kolom kanan dan isi §7 spesifikasi.
- Status §8A: semua BELUM, durasi semua "tidak tercatat".

## Yang tidak diverifikasi

- Durasi r1–r6 tetap "tidak tercatat".
- Teks homepage blok Gymly dan Off-grid tidak tercatat.
- Tujuan tautan "ABOUT" tidak tercatat.
