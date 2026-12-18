# Laporan Beda — Sora Takahashi Lab (replika vs situs asli)

- **URL:** https://soratakahashilab.example
- **JENIS SITUS:** Portofolio fotografer / filmmaker
- **Tanggal observasi:** 29 Nov 2026 ~13:51 Makkah
- **Sumber:** laporan inspeksi batch-134-dps-siteinspire (laporan-inspeksi-batch-134-dps.md) + terminal-inspeksi-batch-134.md + replika-samthies-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About; hero placeholder video berlabel; daftar proyek 1–7; hanya baris pengantar Films + "+")

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem pucat, hitam — bukan kode hex terukur); font memakai keluarga generik monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Video loop Vimeo asli (muted autoplay playsinline loop, 1080p) — frame perahu / outback berputar | Blok placeholder berlabel "Video placeholder — looping video (muted autoplay playsinline loop): pearling boat on a grey-blue sea / dry outback plain" | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Daftar proyek | Foto-foto proyek asli per proyek (1–7) | Blok placeholder berlabel "[GAMBAR] …" per proyek | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Films, footer | Section Films + footer ada di situs tetapi TIDAK me-render di screenshot (ruang pucat kosong di bawah baris pengantar) | Hanya baris pengantar "A collection of films shaped by a quiet, observant practice, exploring the relationship between people, place, and story." + "+" — daftar films dan footer tidak dibangun | Amati ulang setelah Films/footer me-render bila diperlukan | Low |
| 5 | About | Potret tengah | Area potret tetap kotak pucat kosong di kedua screenshot | Blok placeholder berlabel "[GAMBAR] Portrait of Sora Takahashi Lab — blank pale rectangle in observation" | Ganti placeholder dengan foto asli bila tersedia | Low |
| 6 | Homepage | Load | Homepage krem polos di load 1 + reload; baru melukis setelah tunggu ~15 detik (slow load) | Halaman langsung tampil — slow load tidak disimulasikan | Tidak ada — slow load bukan konten | — |
| 7 | Semua | Semua | Homepage + halaman About terpisah | Satu file index.html; About sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "A collection of visual stories across people, place, and culture.", ketujuh proyek ("VIEL OBSCURA" sebagai judul + "VEIL OBSCURA" di body — keduanya dicatat, "TRAVEL ASSOCIATES", "OWN THE UNKNOWN", "GULF COUNTRY", "BUSH", "SPECIES", "ELLIES PEARLING" sampai batas yang terbaca), baris pengantar Films, serta seluruh teks About ("Based in Brisbane, Sam's work focusses on socio-cultural storytelling…", "E hello@soratakahashilab.example", "P 0410 839 142", "IG @soratakahashilab", "© 2026 All rights reserved").
- Halaman kedua About lengkap sebagai view internal.
- Koreksi mekanisme hero diterapkan: hero dideskripsikan dan dibangun sebagai video loop (bukan slideshow foto) di spesifikasi, prompt, dan build; §8A r1 tetap Terverifikasi dengan durasi "tidak tercatat" sesuai keputusan parent; r2 tidak dibangun — BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi daftar Films dan footer (tidak me-render di screenshot).
- Foto potret tengah About (kotak pucat kosong di kedua screenshot).
- Perilaku hover "Projects" dan "About" (tidak ada perubahan yang terlihat).
- Perilaku klik "Shop" (tidak diklik) dan "Projects" (tidak diklik satu per satu).
- Durasi video loop hero (tidak terukur dari terminal; file video tidak di-download).
- Tablet dan mobile: not verified.
