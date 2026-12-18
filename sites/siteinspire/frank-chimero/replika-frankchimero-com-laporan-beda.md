# Laporan Beda — Fieldnotes 54 (replika vs situs asli)

- **URL:** https://fieldnotes54.example
- **JENIS SITUS:** Situs personal desainer, teks saja (tanpa foto, tanpa footer, tanpa scroll)
- **DPS:** DPS #269 (gabungan No. 469)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + replika-frankchimero-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, About | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (darkslategrey, gainsboro, white — bukan kode hex terukur); font memakai keluarga generik monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Kolom kanan | Dua tautan eksternal membawa tanda panah kecil | Tanda panah tidak dibangun — tautan mana yang dimaksud tidak tercatat di laporan | Catat tautan mana yang membawa panah di situs asli | Low |
| 3 | Homepage, About | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 4 | Semua | Semua | Tujuan tautan "Studio Fieldnotes 54", "The Shape of Design", "Dust", "Post Archive", "Subscribe", dan tautan sosial | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Layout dua kolom persis: panel gelap kiri "Fieldnotes 54" / "New York-based designer" dan panel pucat kanan.
- Daftar lima tautan homepage persis: "Studio Fieldnotes 54" / "My design practice", "The Shape of Design" / "Book · 2012", "Dust" / "Collages · 2017–2020", "About" / "Profile & Contact", "Post Archive" / "2009–2025".
- Tidak ada foto, tidak ada hero, tidak ada headline besar, tidak ada footer di homepage — bangun persis itu.
- Halaman About persis: heading "About", empat paragraf lengkap, blok "Contact" ("Email" / "hello@fieldnotes54.example", "Newsletter" / "Subscribe", "Instagram" / "@fieldnotes54", "Threads" / "@fieldnotes54", "Bluesky").
- Homepage muat satu viewport dan tidak scroll — bangun persis itu.
- Animasi §8A: hover, scroll, load — ketiganya BELUM (0/3); tidak ada animasi yang terdeteksi.
- Tidak ada banner cookie di build (tidak ada di situs asli).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Section About di bawah fold (Experience, interviews, awards, press, speaking).
- Kelanjutan baris "Bluesky" yang terpotong di tepi bawah screenshot.
- Tautan mana yang membawa tanda panah kecil.
- Tujuan tautan "Studio Fieldnotes 54", "The Shape of Design", "Dust", "Post Archive", "Subscribe", dan tautan sosial.
- Durasi/easing semua animasi (transisi hover 0.2s hanya di INSPEKSI TERMINAL).
- Page title homepage dan halaman About.
- Tablet dan mobile: not verified.
