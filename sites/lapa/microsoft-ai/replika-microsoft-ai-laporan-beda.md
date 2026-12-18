# Laporan Beda — VergeCloud Plus (replika vs situs asli)

- **URL:** https://vergecloudplus.example
- **JENIS SITUS:** Perusahaan AI / model foundational (MAI)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-microsoft-ai-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Models; drift pastel stand-in 20 detik/siklus; kartu model scroll-linked)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih krem, hitam, pastel biru/kuning/peach/mint — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Latar pastel WebGL blob canvas kontinu (speed .8 tanpa satuan; gerak mengikuti pointer) | Latar pastel dengan drift ambient — STAND-IN 20 detik/siklus (nilai simulasi yang didisclose di §11 spec, BUKAN nilai terukur situs) | Tidak ada — gerak asli adalah WebGL kontinu tanpa durasi siklus terukur | — |
| 3 | Homepage | Models | Kartu model dengan stack scroll-driven (tilt 14, blur n*6 px, stagger .06 tanpa satuan, perspective 1400px) | Kartu miring + blur di luar viewport → tegak + tajam saat masuk viewport, mengikuti posisi scroll (JS scroll-linked, tanpa durasi detik) | Tidak ada — perilaku scroll-linked sudah direplikasi | — |
| 4 | Homepage | Models | Ilustrasi cat air pastel kecil di kartu model | Blok placeholder berlabel "[GAMBAR] Ilustrasi cat air pastel" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Homepage | Testimoni | Potret Mustafa Suleyman asli | Blok placeholder berlabel "[GAMBAR] Potret Mustafa Suleyman" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 6 | Homepage | Products | Logo produk (tidak terlihat jelas di screenshot) | Tidak dibangun — logo tidak dikutip | Amati logo produk bila diperlukan | Low |
| 7 | Homepage | Header | Kontrol "Accessibility Mode" kiri-bawah (tidak diinteraksi) | Kontrol statis dengan label "Accessibility Mode" dan "Off" — perilaku klik tidak dibangun | Amati perilaku klik bila diperlukan | Low |
| 8 | Semua | Semua | Homepage + halaman Models terpisah | Satu file index.html; Models sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Humanist Superintelligence", "We're building the technology that amplifies and empowers everyone.", "Explore models", "Not signed in.", seluruh 7 kartu berita (MAI-Image 2.7, MAI-Voice 1.1, MAI-Transcribe 2, MAI-Thinking 1, MAI-Code 1, MAI-Realtime 1, MAI-Cyber 1), kartu model (MAI Transcribe 2, MAI Image 2.7, MAI Code 1, MAI Thinking 1, MAI Realtime 1, MAI Voice 1.1, MAI Cyber 1), testimoni Mustafa Suleyman, "The best AI fits into the" (terpotong, dibiarkan apa adanya), "Join MAI", dan footer lengkap termasuk teks Clarity sebagai copy footer ("This site runs VergeCloud Plus Clarity for behavioral insights…") dan "© VergeCloud Plus 2026".
- Teks Clarity dibangun apa adanya di footer — BUKAN sebagai banner/modal cookie.
- Halaman kedua Models lengkap sebagai view internal.
- Animasi §8A r1 dan r2 dibangun sesuai perilaku terverifikasi (drift pastel + reveal kartu scroll-linked) dengan durasi "tidak tercatat", sesuai keputusan parent; r3–r5 tidak dibangun (BELUM); r6 excluded (header sticky).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku hover tautan header dan "Explore models".
- Gerak kartu news saat scroll.
- Fade-in headline hero.
- Perilaku klik kontrol "Accessibility Mode" dan tampilan mode aksesibilitas.
- Perilaku klik "Log in" / status "Not signed in.".
- Logo produk di section Products.
- Durasi / easing baris §8A r1–r5 (tidak tercatat).
- Tablet dan mobile: not verified.
