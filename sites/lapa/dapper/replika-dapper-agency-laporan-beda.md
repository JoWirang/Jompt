# Laporan Beda — ChronoBox Nine (replika vs situs asli)

- **URL:** https://chronoboxnine.example
- **JENIS SITUS:** Agensi B2B marketing / Demand Generation
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-dapper-agency-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Cases; kartu hasil statis; theme-switch tanpa perubahan tema)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih pudar, hitam, hijau mint, putih — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Grafik panah hijau mint asli | Blok placeholder berlabel "[GAMBAR] Grafik panah hijau mint" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | "Talk to an expert" | Potret Tycho Luijten asli | Blok placeholder berlabel "[GAMBAR] Potret Tycho Luijten" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 4 | Homepage | Carousel hasil | Carousel Flickity dengan panah (slide diduga, tidak tertangkap; tanpa autoPlay) | Kartu statis dengan panah yang tidak menggeser | Amati ulang perilaku slide bila diperlukan | Low |
| 5 | Homepage | Header | Tombol theme-switch (toggle light/dark via klik / Shift+T, cookie 365 hari menurut terminal) | Tombol tampil tanpa perubahan tema — tidak diklik saat observasi | Amati tampilan tema gelap bila diperlukan | Low |
| 6 | Homepage | Testimonials | Section testimoni (isi kutipan tidak terlihat di screenshot) | Hanya heading "Testimonials" dan "What our clients say" — isi kutipan tidak dibangun | Amati isi kutipan bila diperlukan | Low |
| 7 | Homepage | Load | Layar hitam seluruhnya di load pertama (loading state) | Halaman langsung tampil — loading state tidak disimulasikan | Tidak ada — loading state bukan konten | — |
| 8 | Semua | Semua | Homepage + halaman Cases terpisah | Satu file index.html; Cases sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline "Demand Generation & Marketing that drives revenue", paragraf hero, "54% increase in pipeline with Demand Generation strategy", "storyteq", seluruh kartu hasil (200%, 53%, 60+, 66%, 12%, 400%, 77%), grup service, skill tiles ("LinkedIn", "Content", "Google", "Video", "Email", "Motion", "Web"), "The ChronoBox Nine way: no silos, no shortcuts.", "Talk to an expert" (Tycho Luijten, kantor Lisbon dan Rotterdam, "hello@chronoboxnine.example", "+31 10 307 6707"), dan footer ("©2026 ChronoBox Nine", "Design by Dylan", "Code by Dennis").
- Header pil putih di tengah dengan tombol panah hijau mint "Talk to us" dan tombol theme-switch di tepi kanan.
- Halaman kedua Cases lengkap sebagai view internal.
- Animasi §8A r2–r4, r6 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent; r1 dan r5 excluded (loading, header sticky).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku slide carousel hasil (arah, jarak, durasi geser).
- Perilaku hover Services, Expertise, Cases, "Talk to us", "Discover more" (dropdown).
- Perilaku klik tombol theme-switch dan tampilan tema gelap.
- Gerak skill tiles tim di luar scroll.
- Isi kutipan testimoni.
- Durasi / easing baris §8A r2–r4, r6 (tidak tercatat).
- Tablet dan mobile: not verified.
