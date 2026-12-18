# Laporan Beda — Northbound Digital (replika vs situs asli)

- **URL:** https://northbounddigital.example
- **JENIS SITUS:** Direktori talent / casting (Aotearoa)
- **Tanggal observasi:** 29 Nov 2026 ~13:07 Makkah
- **Sumber:** laporan inspeksi batch-126-dps-lapa (laporan-inspeksi-batch-126-dps.md) + replika-beings-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Talent)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, cokelat sangat gelap, peach pucat, emas — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero / Talent | Fotografi potret hitam-putih (satu berwarna) | Blok placeholder berlabel "[GAMBAR] …" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Load | Layar putih beberapa menit (preloader "LOADING" + counting multibahasa) | TIDAK dibangun — replika load normal langsung ke homepage | Tidak ada — layar putih adalah slow loader | — |
| 4 | Homepage | Hero | Wordmark raksasa full-screen lalu mengecil (transisi loader) | TIDAK dibangun — replika menampilkan hero normal langsung | Tidak ada — transisi loader, bukan animasi | — |
| 5 | Homepage | Hero | Foto hero berganti (potret hitam-putih jelas → siluet gelap) | Potret pertama statis; pergantian foto tidak dibangun | Amati ulang bila diperlukan | Low |
| 6 | Homepage | Semua | Cincin emas tipis mengikuti kursor | TIDAK dibangun — kursor standar browser | Tidak ada — pointer-driven, bukan animasi | — |
| 7 | Homepage | Footer | "65,385 VISITORS ©" (diduga naik, satu bacaan) | "65,385 VISITORS ©" statis | Tidak ada — satu bacaan saja, kenaikan tidak terverifikasi | — |
| 8 | Homepage | Supporters | Daftar supporters (hanya 10 terlihat; mungkin berlanjut) | Hanya 10 nama yang terlihat yang dibangun | Tangkap kelanjutan daftar bila teramati ulang | Low |
| 9 | Talent | Filter | Filter ALL / RAINBOW / DISABLED / POC (daftar talent per filter tidak teramati) | Tombol filter dengan state aktif; tidak ada daftar talent yang dibangun | Tangkap daftar talent bila teramati ulang | Low |
| 10 | Semua | Semua | Homepage + halaman Talent terpisah | Satu file index.html; Talent sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Northbound Digital®", "Discover Aotearoa's POC, Rainbow and Disabled talent.", paragraf intro ("What we put on stage and screen matters…"), "Talent" / "If you're looking to tick a box, you've come to the wrong place…", kesepuluh supporters, "We thrive on the support of those who show up…", "Tūhuratia ngā pūkenga o ngā tāngata kirimangu, takatāpui, whai kaha o Aotearoa.", "NOTHING ABOUT US, WITHOUT US.", "TĀTOU TĀTOU", "65,385 VISITORS ©", dan halaman Talent ("Cast Aotearoa's POC, Rainbow and Disabled talent", "Here you'll find experience that can't be begged, borrowed, stolen, or schooled…", "ALL" / "RAINBOW" / "DISABLED" / "POC").
- Animasi §8A: 0 Terverifikasi — semua 6 baris BELUM, durasi "tidak tercatat", sesuai keputusan parent; tidak ada animasi atau follow kursor yang dibangun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku klik ABOUT, PLAY, KOHA, JOIN, SHORTLIST(0).
- Daftar talent di halaman Talent dan isi per filter (ALL / RAINBOW / DISABLED / POC).
- Kelanjutan daftar supporters di luar 10 nama yang terlihat.
- Durasi / easing baris §8A r1–r6 (tidak tercatat).
- Tablet dan mobile: not verified.
- Nilai terminal (visitors +1 per kunjungan) hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.
