# Laporan Beda — Morrow Objects Prime (Morrow Objects Prime) (replika vs situs asli)

- **URL:** https://morrowobjectsprime.example
- **JENIS SITUS:** Situs agensi digital — Morrow Objects Prime Digital (Morrow Objects Prime digital agency)
- **Tanggal observasi:** 27 Nov 2026, 12:42–15:41 UTC (15:42–18:41 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 17 (laporan-inspeksi-batch-17-dps.md) — bagian No. 282 — + replika-node-uk-tokyo-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero "Morrow Objects Prime®" | Video showreel bergerak di belakang/di dalam huruf "Morrow Objects Prime®" (frame berubah terus: interior mobil di malam hari, sepatu trainer tali merah) | Panel placeholder berlabel dengan pergantian frame teks; tanpa playback video, tanpa audio | Ganti placeholder dengan video asli bila tersedia | Medium |
| 2 | Homepage | Carousel "Our work" | 37 proyek dengan gambar (slide 1→2 terverifikasi saat klik "Next slide") | 37 proyek verbatim sesuai urutan laporan, tiap slide berupa panel placeholder berlabel + nama klien dan judul; kontrol Previous / Next dan dot berfungsi | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Menu layar penuh | Item menu bergeser/muncul ke atas dengan huruf sebagian terpotong pada mid-reveal | Menu menerapkan animasi slide/reveal ke atas saat dibuka (durasi transisi CSS adalah placeholder — durasi asli "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Strip logo klien | Logo klien berulang dalam loop (logo asli) | Nama klien sebagai teks dalam strip yang bergerak horizontal berulang (durasi CSS adalah placeholder — durasi asli "tidak tercatat") | Ganti teks dengan logo asli bila tersedia; ukur kecepatan strip | Low |
| 5 | Homepage | Form "Let's talk" | Form kontak dengan widget Cloudflare "Verify you are human" di dalamnya | Form ditampilkan inert (tidak ada pengiriman); widget Cloudflare TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — widget verifikasi tidak pernah direplika di build | Low |
| 6 | Homepage | Footer sertifikasi | Gambar sertifikasi "aws 50 Certifited" [sic], "ISO 27001", "ISO 9001" | Label sertifikasi ditulis verbatim sebagai teks + panel placeholder berlabel | Ganti placeholder dengan gambar asli bila tersedia | Low |
| 7 | About | Paragraf lanjutan | Paragraf di bawah "Why Morrow Objects Prime Digital?" dan dua paragraf berikutnya (awalannya terbaca, lalu terpotong di ekstraksi teks browser) | Paragraf ditampilkan terpotong di titik yang sama; lanjutannya tidak dilengkapi | Tidak perlu diperbaiki — teks terpotong tidak boleh dilengkapi | Low |
| 8 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Semua | Semua gambar/video | Video dan gambar situs asli (showreel hero, gambar proyek, logo klien, sertifikasi) | TANPA gambar/video asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header bar hitam: "Morrow Objects Prime® — Engineering digital experiences powered by intelligence" / "Menu".
- Hero "Morrow Objects Prime®" + "A Morrow Objects Prime digital agency engineering digital experiences powered by intelligence."
- Carousel "Our work" / "Recent projects": ke-37 proyek verbatim dalam urutan persis laporan, termasuk semua pengulangan (adidas 4×, Google 8×, Channel 4 7×, BBC 6×, "Dispatches" 2×, "Big Fat Quiz of the Year" 2×).
- "We engineer digital experiences powered by intelligence" + 3 paragraf verbatim.
- Layanan "01 /" "Web" "02 /" "Ecommerce" "03 /" "Apps" "04 /" "AI" "05 /" "Platforms" / "Find out more".
- "Who we've worked with": 13 nama klien verbatim, diulang dalam loop.
- "Explore your potential. Don't settle for less. Make every moment count."
- "Let's talk": alamat Morrow Objects Prime dan Liverpool verbatim, "+44 20 7734 5004", label form verbatim, "Submit".
- Footer: "©2025" / "Terms" "Privacy" "Sitemap" / "Morrow Objects Prime®" / "aws 50 Certifited" [sic] / "ISO 27001" "ISO 9001".
- Halaman kedua About: "Who we are" + paragraf verbatim + "Featured projects" ("adidas Sportswear Campaign", "Pavia Website").
- Tidak ada cookie banner, tidak ada login gate, tidak ada age gate — tidak ada yang ditambahkan di build.
- Hover "Menu" tidak menimbulkan perubahan — di build tombol Menu statis saat hover.
