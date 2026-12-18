# Laporan Beda — Tomasz Novak Systems / Tomasz Novak Systems—Collective (replika vs situs asli)

- **URL:** https://tomasznovaksystems.example
- **JENIS SITUS:** Studio desain — Swedish design duo (brand identity & digital design)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:38 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 47 (laporan-inspeksi-batch-47-dps.md) — bagian Site 4 (No. 434) — + replika-id-c-se-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Information di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (white, black, lightgrey, whitesmoke, dimgrey, gold — bukan kode hex/RGB terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto asli wanita bersweatshirt putih di studio gelap | Kotak placeholder berlabel "[GAMBAR] photograph of a woman in a white sweatshirt in a dark studio" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Selected work | Gambar proyek asli (beberapa baris terpotong / didominasi gambar) | Kotak placeholder berlabel "[GAMBAR] ..." per proyek | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 4 | Homepage | Jam live | Jam "22\|36\|08 CET" → "22\|36\|41 CET" teramati; interval detik tidak tercatat di HTML/CSS | Jam dibangun dengan JS nyata (Intl, zona Europe/Stockholm, update tiap 1 detik, format "HH\|MM\|SS CET") | Interval 1 detik adalah implementasi jam nyata; interval asli tidak tercatat di laporan — biarkan | Low |
| 5 | Homepage | Latest in journal | Heading "Latest in journal" terlihat; judul artikel tidak terbaca di screenshot | Heading "Latest in journal" dibangun tanpa judul artikel (sesuai spec §12) | Observasi ulang judul journal bila memungkinkan, lalu tambahkan | Low |
| 6 | Information | Hero | Area gambar hero blank/putih dan masih loading di screenshot pertama | View Information tanpa area gambar hero (hanya teks "Functional aesthethics.") | Tidak perlu diperbaiki — gambar hero tidak teramati isinya | Low |
| 7 | Information | Awards | Foto pensil D&AD kuning besar | Kotak placeholder berlabel "[GAMBAR] photograph of a large yellow D&AD pencil" | Ganti placeholder dengan foto asli bila tersedia | Low |
| 8 | Information | Clients | Logo klien "Polestar", "Apple", "Hyperice" terlihat; gambar klien lain masih loading/blank | Hanya tiga nama klien yang terbaca ("Polestar", "Apple", "Hyperice") sebagai teks | Observasi ulang nama klien lain bila memungkinkan | Low |
| 9 | Semua | Semua | Durasi / easing animasi persis | Semua durasi animasi di build adalah placeholder/tidak ada — durasi asli tidak tercatat di laporan | Ukur durasi asli bila memungkinkan; sampai saat itu biarkan tanpa durasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Top bar: "Start", "Tomasz Novak Systems—Collective", "Information", "Work", "Journal", "Archive", jam live "HH|MM|SS CET" di kanan atas.
- Hero: "Functional aesthetics." + "We are a Swedish design duo[" (terpotong) di kanan atas.
- Intro hero: "Swedish design duo[Niklas Rosén Gustav Nordebrink]who specialize in creating design experiences for renowned and upcoming brands glo…" + "Functional aesthetics." + tiga paragraf intro yang terpotong ("…sc…", "…disc…", "…inten…") — semuanya verbatim apa adanya.
- "Selected work →": 13 baris dalam urutan tampil, termasuk "Polestar" berlabel "Design" dan "Nike x Hyperice" dua kali; proyek hero "Nike x Hyperice — Hypershift — Work — 2025".
- Footer kredit: "Credits", "Development [Harry Atkins]", "Hosting [Netlify]", "Analytics [Plausible]", "Photography [Josefine Laul]", "Enquiries info[at]tomasznovaksystems.example", "Social LinkedIn Instagram Behance X", "Press id-c-press-2025.zip [39.32 MB]", "© Tomasz Novak Systems—Collective".
- Halaman Information: "Functional aesthethics." [sic] + "Bio" + "Offer" + "Retainers — Alt 1" (terpotong) + "Projects — Alt 2" + "Services" + "Info — Niklas + / Gustav +" + "Awards — Selected / List" ("D&AD — Yellow, Graphite, Wood Pencil — × 6", "Red Dot Design Awards — Gold — × 3", "Cannes Lions — Grand Prix — × 1") + "Publications — Selected / List" + "Clients — Selected / List" + "Founded 2021" + "Contact info[at]tomasznovaksystems.example".
- Kontradiksi dipertahankan apa adanya: homepage "Functional aesthetics." vs Information "Functional aesthethics." [sic].
- Animasi §8A: 1 Terverifikasi, 2 BELUM — build mengimplementasikan jam live dengan JS nyata dan tidak menambahkan gerakan untuk hero loading maupun scroll.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Interval/durasi live clock (§8A no. 1) — tidak ada di HTML/CSS; jam dibangun dengan interval 1 detik sebagai implementasi jam nyata.
- Durasi loading hero (§8A no. 2) — bukan animasi, tidak tercatat.
- Durasi scroll reveal (§8A no. 3) — tidak tercatat.
- Judul-judul artikel journal.
- Daftar "Publications — Selected / List" (tidak sepenuhnya terbaca).
- Nama klien lain di halaman Information (gambar masih loading/blank).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
