# Laporan Beda — Haven Physio Prime (replika vs situs asli)

- **URL:** https://havenphysioprime.example
- **JENIS SITUS:** Proyek wellness / pengembangan kota (wellbeing urban)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md) + replika-clearwater-london-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage; TIDAK ada halaman kedua)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, biru-abu pucat, arang gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Blob biru-abu pucat (kemungkinan scene WebGL) membesar/drift pelan | Dua blob dibangun dengan drift ambient — STAND-IN 30 detik/siklus (§11) | Ukur nilai blob asli bila tersedia; sampai saat itu biarkan stand-in 30 detik/siklus | Low |
| 3 | Homepage | Hero | Layar hitam >20 detik di load pertama (intro/preloader lambat) | TIDAK dibangun — replika load normal | Tidak ada — layar hitam adalah loader | — |
| 4 | Homepage | Hero / Values / Projects | Gambar model arsitektur, gambar Values, gambar kartu proyek | Blok placeholder berlabel "[GAMBAR] …" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 5 | Homepage | Our Values | Gambar Values fade pucat→penuh saat masuk viewport (scroll-scrubbed) | Gambar placeholder memudar pucat→penuh mengikuti posisi scroll (JS scroll-linked, tanpa durasi waktu) | Tidak ada — mekanisme scroll-scrubbed direproduksi | — |
| 6 | Homepage | Our Values | Kata paragraf berubah abu pucat ↔ hitam mengikuti scroll (r3 BELUM setelah demote) | Teks hitam statis; fill scroll-linked tidak direproduksi | Tidak ada — r3 BELUM, bukan animasi berdurasi | — |
| 7 | Homepage | Footer | Angka fundraising live berubah antar load ("£7,036,153"/104 lalu "£7,052,445"/108) | Nilai PERTAMA statis ("£7,036,153" / "104" / "33") | Tidak ada — data live eksternal, nilai pertama adalah bacaan teramati | — |
| 8 | Homepage | Model / Projects | Klik hotspot membingkai ulang gambar model (pill "Mindful Stay Hotel"), tanpa navigasi | Klik kartu proyek mengubah pill di atas gambar model (state dalam halaman) | Tidak ada — state dalam halaman sesuai observasi | — |
| 9 | Homepage | Our History | Kartu timeline tahun 2024/2025 ada di halaman | TIDAK dibangun — tidak tertangkap di screenshot; hanya 2021–2023 | Tangkap isi kartu 2024/2025 bila teramati ulang | Low |
| 10 | Homepage | Header / proyek | Hover nav outline oval; hover gambar diduga lift (r6, r8 BELUM) | Outline oval muncul sebagai hover state instan; tidak ada lift yang dibangun | Amati ulang dan verifikasi hover bila diperlukan | Low |
| 11 | Homepage | Timeline | Kartu timeline diduga slide saat drag (r9 BELUM, tidak diuji) | Kartu tampil statis dalam baris horizontal | Uji drag bila diperlukan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Building wellness into the City", frasa hero ("Mindful city living", "Near the water", "Calm spaces", "Long-term wellbeing"), paragraf Values, keenam kartu Featured projects, kartu timeline 2021–2023, kartu event "Future of wellbeing: Focus group", "Get in touch" + koordinat "51° 29′ 47.55″ N, -0° 2′ 50.64″ E", seluruh footer ("£7,036,153", "Raised of £25.00M", "104", "Private backers", "33", "Days left", "Haven Physio Prime Wellness 2025 ©", "Site by OFF+BRAND.").
- Animasi §8A r2 (blob drift) dan r4 (gambar Values fade reveal) dibangun; r1, r3, r5–r9 BELUM, durasi "tidak tercatat", sesuai keputusan parent (r3 dan r5 DEMOTE parent T→BELUM).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku drag kartu timeline tahun (tidak diuji).
- Perilaku hover lift pada gambar proyek (hanya diduga).
- Isi kartu timeline tahun 2024/2025.
- Durasi / easing baris §8A r1–r9 (tidak tercatat).
- Tablet dan mobile: not verified.
- Nilai blob hero: tidak ditemukan di terminal (kemungkinan WebGL) — drift 30 detik/siklus adalah stand-in yang didisclose (§11), bukan nilai terukur.
- Nilai terminal (fill kata stagger 0,06 scroll-scrubbed; counter +£10–50rb/jam instan; oval nav 0,4/0,45 detik; Swiper 0,8 detik) hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.
