# Laporan Beda — henriksolbergstudio.example (replika vs situs asli)

- **URL:** https://henriksolbergstudio.example
- **JENIS SITUS:** Situs pribadi / portofolio Product Designer di Figma
- **Tanggal observasi:** 29 Nov 2026 ~14:26 Makkah
- **Sumber:** laporan inspeksi DPS batch-139-dps-onepagelove (laporan-inspeksi-batch-139-dps.md) + replika-rog-ie-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman, halaman kedua eksternal tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS umum (ivory, black, tan, darkorange, dimgray — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Sapaan berubah tiap load ("Sup, I'm Rogie!" / "Howdy, I'm Rogie!" / "Wassup, I'm Rogie!") | Satu sapaan yang teramati dibangun: "Sup, I'm Rogie!"; tidak mengacak per load | Tidak ada perbaikan — satu varian teramati dibangun + §11 | Low |
| 3 | Homepage | Recent flicks | Poster putih polos di load 1, baru berisi artwork di load 2 | Artwork poster selalu tampil | Tidak ada perbaikan — kekosongan load 1 adalah anomali load, bukan desain | Low |
| 4 | Homepage | Recent flicks | Hover target "MEN" menampilkan poster depan "Obsession" (bukan Men) | Hover tiap poster menampilkan poster itu sendiri (pemetaan lurus) | Tidak ada perbaikan — ketidakcocokan asli dicatat apa adanya di §11 | Low |
| 5 | Homepage | Recent flicks | Tooltip rating teramati hanya untuk tiga poster ("Men — ★★", "Send Help — ★★★★", "Obsession — ★★★★½") | Poster lain menampilkan tooltip judul saja tanpa rating | Kutip rating poster lain dari situs asli bila teramati | Low |
| 6 | Homepage | Recent flicks | Poster artwork asli warna-warni | Placeholder berlabel "[GAMBAR] Poster ..." dengan warna latar bernama — artwork asli tidak disalin | Ganti placeholder dengan artwork asli bila tersedia | Medium |
| 7 | Homepage | Recent jams | Record player kayu dengan vinyl hitam, kontrol "33"/"45", tombol play | Dibangun statis; tombol "33"/"45" hanya menandai pilihan, tombol play tanpa aksi, vinyl tidak berputar | Tidak ada perbaikan — rotasi tidak teramati di situs asli (§8A r2 BELUM) | Low |
| 8 | Homepage | Semua | Halaman lebih lebar dari viewport (scrollbar horizontal di bawah tiap screenshot) | Build pas lebar viewport, tanpa scrollbar horizontal | Tidak ada perbaikan — kelebihan lebar adalah anomali, bukan desain | Low |
| 9 | Homepage | Intro | Wajah kartun kecil gambar tangan di samping sapaan | Placeholder berlabel "[GAMBAR] Wajah kartun gambar tangan" | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 10 | Homepage | Footer | Tanda tangan "Rogie" (gambar) + baris ikon sosial kecil | Tanda tangan dibangun sebagai teks "Rogie"; ikon sosial sebagai kotak berlabel "[IKON]" tanpa teks | Ganti dengan gambar/ikon asli bila tersedia | Low |
| 11 | Halaman kedua | Figma Shaders | Situs shaders.figma.com "SHADERS / NOW IN FIGMA" + "EXPLORE ON COMMUNITY ↗" | Tidak dibangun (halaman kedua EKSTERNAL); link "Figma Shaders" mengarah ke URL tersebut sebagai tautan luar | Tidak ada perbaikan — halaman eksternal didokumentasikan, tidak dibangun | Low |
| 12 | Homepage | Semua | Durasi animasi persis | §8A 1/4: r1 Terverifikasi dengan transisi visual 0,2 detik (filter/opacity/transform ease) + gerak per-frame rAF; r2–r4 BELUM, durasi "tidak tercatat" | Tidak ada perbaikan — nilai terminal r2/r3 dicatat terminal-only, bukan fill | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Sapaan "Sup, I'm Rogie!" + dua paragraf intro verbatim persis, termasuk "I love HORROR movies, electronic music, ass-numbing hot sauce, retro art shit and code stuffs."
- Daftar "Projects" lengkap: 8 proyek dengan tahun ("Figma Shaders — 2026" s.d. "Procreate import — 2023") persis.
- Tumpukan poster "Recent flicks" lengkap: 7 judul ("SEND HELP", "RESIDENT EVIL", "THE ODYSSEY", "OBSESSION", "MEN", "HIGH TENSION", "12 ANGRY MEN") persis.
- Mouse-follow ASLI (§8A r1): poster depan + tooltip rating mengikuti posisi kursor via JS; transisi visual 0,2 detik (filter/opacity/transform ease) sesuai fill terminal; gerak per-frame, tanpa durasi tetap.
- Tooltip rating teramati persis: "Men — ★★", "Send Help — ★★★★", "Obsession — ★★★★½".
- "Recent jams" lengkap: "Juicy - 2005 Remaster", "The Notorious B.I.G.", kontrol "33" dan "45", tombol play; vinyl STATIS sesuai observasi.
- Hover baris proyek memberi highlight putih membulat (instant, §8A r4 BELUM) — diterapkan.
- Hover link "Draw" di intro tanpa perubahan — diterapkan.
- Animasi §8A: 1/4 Terverifikasi (r1, fill terminal 0,2 detik); r2–r4 BELUM dengan Durasi "tidak tercatat" — diterapkan; nilai terminal r2 (vinyl spin, paused) dan r3 (sapaan 300 ms/huruf) dicatat terminal-only, bukan fill.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Rating poster selain Men / Send Help / Obsession — tidak dikarang.
- Tujuan tautan tiap proyek selain "Figma Shaders" — tidak diklik, tidak dibangun sebagai halaman.
- Tujuan ikon sosial di footer — tanpa teks, tidak diklik.
- Isi situs shaders.figma.com di balik tombol "EXPLORE ON COMMUNITY ↗" — halaman eksternal, tidak dibangun.
- Tampilan selain desktop: not verified.
