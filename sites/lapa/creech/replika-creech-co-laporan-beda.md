# Laporan Beda — Replika Maren Lind Studio (817)

- **URL asli:** https://marenlindstudio.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** PARTIAL 1/6 (§8A: r1 Terverifikasi; r2, r3, r4, r5, r6 BELUM)

## Ringkasan

Build mereplika homepage Maren Lind Studio (header, viewport pertama kosong putih, grid proyek masonry empat kolom, footer) dan halaman About sebagai view terpisah dalam file yang sama. Viewport pertama sengaja dibiarkan kosong putih, sesuai observasi di semua load.

## Perbedaan build vs spesifikasi

1. **Viewport pertama kosong putih (§8A r5).** Build membiarkan viewport pertama kosong putih — hanya header dan dua pil mengambang — sesuai observasi di semua tiga load. Tidak ada konten hero yang diisi.
2. **Gambar blur → tajam (§8A r1).** Gambar proyek dibangun sebagai placeholder berlabel dengan fade-in 0,6 detik cubic-bezier(.165,.84,.44,1) saat masuk viewport (IntersectionObserver), nilai terukur terminal. Placeholder yang di situs asli tetap blur saat scroll dibangun tetap blur dengan label "[GAMBAR — placeholder blur]".
3. **Panah ↗ (§8A r2).** Hover kartu "Counter Service" menampilkan panah "↗" setelah caption; tanpa durasi yang diklaim (r2 BELUM, reveal instant di build).
4. **Hover nav (§8A r3) — dua arah.** Observasi "tanpa perubahan"; terminal mencatat perubahan warna ke abu-abu 0,3 detik. Build memakai perubahan warna hover instant tanpa durasi yang diklaim; status r3 tetap BELUM.
5. **Kartu video.** Kartu yang di situs asli berupa video tampil sebagai frame diam berlabel "Video placeholder" (tanpa aset eksternal).
6. **Grid masonry.** Grid dibangun empat kolom dengan kartu bervariasi tinggi; gambar asli tidak disertakan — placeholder berlabel dengan warna bernama (light grey, white, black) sebagai pengganti foto.
7. **Halaman About.** Dibangun sebagai view terpisah dalam file yang sama (tampil saat "ABOUT" diklik; "PROJECTS" kembali ke homepage). Kedua daftar ditampilkan sampai batas yang tercatat di laporan; lanjutannya di bawah fold tidak dilengkapi.
8. **Teks di dalam gambar.** Teks di dalam gambar proyek ("Monastery", "ATHLETIC GREENS® / The one thing with all the best things.", "CHICKEN BETTER. CHICKEN ON.", "Plant chicken for people who love chicken chicken.", "Daring.") dikutip apa adanya di dalam placeholder gambar.
9. **Tanpa banner cookie.** Tidak ada banner cookie di situs asli; build juga tidak punya.

## Yang sama dengan spesifikasi

- Semua caption grid, teks footer, dan teks halaman About verbatim dari laporan, termasuk judul yang terpotong ("…the uni…", "…apparel br…") yang ditulis apa adanya dengan elipsis seperti terlihat.
- Fade-in gambar 0,6 detik cubic-bezier(.165,.84,.44,1) sesuai §8A r1 dan inspeksi terminal.
- Urutan section dan struktur header / grid / footer sesuai §6–§7 spesifikasi.

## Yang tidak diverifikasi

- Durasi r2, r3, r4, r5, r6 tetap "tidak tercatat".
- Gambar proyek mana saja yang tetap blur vs yang menajam tidak dirinci per kartu di laporan.
- Tujuan tautan "PROJECTS" tidak tercatat.
