# Laporan Beda — Cinder Press 21 (replika vs situs asli)

- **URL:** https://cinderpress21.example
- **JENIS SITUS:** Portfolio studio desain
- **Tanggal observasi:** 29 Nov 2026 (laporan inspeksi batch 183 DPS, Gelombang 37)
- **Sumber:** laporan inspeksi DPS batch 183 (laporan-inspeksi-batch-183-dps.md) — bagian No. 1115 — + replika-this-design-spesifikasi.md + terminal-inspeksi-batch-183.md (bagian 1115)
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, About | Semua tile | Foto/gambar asli proyek (berwarna-warni) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Caption hover tile | Caption muncul/hilang via toggle DOM tanpa transisi (instant swap, terukur terminal — mendukung status BELUM) | Caption muncul/hilang seketika saat hover, tanpa transisi | Tidak perlu diperbaiki — sesuai yang teramati dan terukur | Low |
| 4 | Homepage | Tile hover | Gambar tile scale 1.05 efektif 500 ms, overlay redup 50% 500 ms, overlay putih fade-in 300 ms (terukur terminal, milik gambar/overlay — bukan caption) | Gambar tile membesar (scale 1.05, 0,5 detik) dan overlay meredup 50% saat hover, mengikuti nilai terminal untuk gambar/overlay; nilai ini TIDAK masuk §8A (baris caption r3 tetap BELUM) | Tidak perlu diperbaiki — efek hover gambar bukan animasi §8A | Low |
| 5 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda: / dan /about) | Satu file index.html; About sebagai view terpisah yang diganti lewat klik "About" (keterbatasan kemasan satu file); tombol "← Back" di view About adalah tambahan build (bukan elemen teramati) agar bisa kembali | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Footer | Tujuan tautan "Start a Project ↗" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Tile proyek | Tujuan klik pada tile proyek | Tile tidak bisa diklik ke mana pun di build (tujuan BELUM TERAMATI — tidak diklik saat observasi) | Cek tujuan klik tile di situs asli | Low |
| 8 | Homepage | Grid | Enam gambar masih loading saat screenshot pertama diambil | Semua placeholder tampil normal di build | Tidak perlu diperbaiki — gambar yang mana tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: header "Cinder." dan pill "About"; hero "Cinder® is a thoughtful design studio driving brands toward distinction with art, <technology>, and empathy." (dengan "design studio" tebal miring dan "empathy" miring bergaya tulisan tangan); pill "✳ New" dan "✳ Update".
- Teks di dalam foto tile persis: "Cinder.", "P7", "IRON MERIDIAN" / "ASHFORD HALL", "Ember", "Cinder", "Skyward", "Rallier", "SWELL" / "EVERYTHINGS".
- Caption hover tile alpaca persis: pill "Branding" dan "UI/UX", "Wildlands" / "Alliance →", "Uniting Icons for the" / "Regenerative Fund" / "For Wild Places" — hanya muncul saat tile di-hover, hilang saat kursor pergi.
- Footer persis: "Start a Project ↗" (dikutip versi penuh dari i58; di i57 huruf pertama terpotong) dan "©2026 cinderpress21.example".
- Halaman About persis: "Cinder® is an independent design studio with a decade of experience providing brand strategy, design systems, and campaign production." dan "Forged in friendship™" / "by Milo Hartwell" / "& Felix Dorn."; kontrol "Back" hanya ikon panah.
- Grid selebihnya image-only — tidak ada judul/caption proyek yang ditampilkan tanpa hover.
- Hover "About": tidak ada perubahan yang terlihat.
- Tidak ada banner cookie; tidak ada teks cookie/privacy yang terlihat di screenshot mana pun.
- Animasi §8A: 0/5 Terverifikasi — semua baris BELUM (hero load, sticky header, caption hover instant swap, hover "About", pindah ke About), tidak ada yang dibuat sebagai animasi berdurasi di build.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Caption tile sebagai gerakan (muncul utuh dalam satu screenshot, tanpa frame slide/fade — instant swap).
- Hero statement sebagai gerakan load (tidak ada perubahan yang terlihat antara dua load).
- Header tetap sebagai gerakan (sticky, scroll-linked).
- Hover "About" sebagai animasi.
- Pindah ke halaman About sebagai gerakan (tidak ada frame slide/fade yang tertangkap).
- Tujuan tautan "Start a Project ↗".
- Tujuan klik pada tile proyek.
- Gambar mana yang masih loading di screenshot pertama.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
