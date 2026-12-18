# Laporan Beda — Rule & Space Craft (replika vs situs asli)

- **URL:** https://rulespacecraft.example
- **JENIS SITUS:** Creative house / agensi kreatif
- **Tanggal observasi:** 29 Nov 2026 ~12:59 Makkah
- **Sumber:** laporan inspeksi batch-127-dps-lapa (laporan-inspeksi-batch-127-dps.md) + replika-tux-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Work; video hero sebagai placeholder berlabel)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, cokelat kehitaman hangat, abu-abu pucat, hijau lime — bukan kode hex terukur); font memakai keluarga generik sans-serif/mono | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Video montage asli (studio light, snowboarder, paviliun tepi laut, bentuk bunga) | Video placeholder berlabel "Video placeholder — …" — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Hero | Interaksi "CLICK & HOLD" (perilaku tahan-klik) | Label "CLICK & HOLD" sebagai teks statis; perilaku tahan-klik tidak dibangun | Uji tahan-klik di situs asli bila diperlukan; jangan bangun dari tebakan | Low |
| 4 | Homepage | Showcase Work | Showcase pinned, panel berganti per scroll (INNISFREE → REHLKO → W HOTELS → LEVI'S → POLO RED) | Kelima proyek dibangun sebagai panel statis berurutan | Amati ulang dan verifikasi pergantian panel bila diperlukan; jangan bangun dari tebakan | Low |
| 5 | Homepage | Footer | Teks raksasa "COME WANDER WITH US" (diduga marquee; tertangkap terpotong "COME WAND" / "WITH U", sebagian tertutup kartu NEWS) | Fragmen "COME WAND" / "WITH U" dibangun apa adanya, statis (bukan marquee) | Amati ulang gerak marquee bila diperlukan | Low |
| 6 | Homepage | Culture | "INDEPENDENT" terpotong / sebagian tertutup foto mata | Kata "INDEPENDENT" dibangun utuh dengan placeholder foto mata di sampingnya | Tidak ada — fragmentasi adalah kondisi capture | — |
| 7 | Homepage | Latest News / Pernyataan | "Menopause impacts half the population, yet solutions have long been outdated and scarce. We set out" dan "OUR CREATIVE HOUSE ASSEMBLES TEAMS FROM DIVERSE MARKETING EXPERTISE—STRATEGY, DESIGN, WEB, 3D, PRODU" terpotong di tepi screenshot | Kedua fragmen dibangun apa adanya, tidak dilengkapi | Tidak ada — truncation didokumentasi di §11, bukan dilengkapi | — |
| 8 | Homepage | Semua section | Hover nav: latar pill gelap muncul di belakang teks (r2 BELUM) | Tautan nav tampil sebagai teks; tidak ada efek hover yang dibangun (r2 BELUM) | Amati ulang dan verifikasi hover bila diperlukan; jangan bangun dari tebakan | Low |
| 9 | Semua | Semua | Homepage + halaman Work sebagai halaman terpisah | Satu file index.html; Work sebagai view yang diganti via JS | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | Footer | "25" (terpotong di tepi screenshot, di area penghargaan Adweek) | "25" dibangun apa adanya | Tidak ada — fragmen didokumentasi di §11 | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "CREATING BRAND DESIRE FOR THE WORLD'S MOST AMBITIOUS BRANDS.", kartu NEWS "Rule & Space Craft named one of Adweek's Fastest Growing Agencies, again!", daftar Latest News (Dime, Innisfree, Levi's, Bonafide), "ONE PROCESS. ZERO SILOS.", kelima proyek showcase beserta label dan "SEE PROJECT", culture/awards, kontak "Excited? / We too are eager to share ideas. / Let's chat", dan footer lengkap (alamat Los Angeles + Montréal, sosial, "DON'T MISS ANYTHING" / "SUBSCRIBE TO OUR NEWSLETTER", "FR" / "EN").
- Kartu NEWS persisten dibangun sebagai kartu fixed kanan-bawah.
- Halaman Work sebagai view: sembilan proyek beserta kategori/disiplin dan bar "LIST VIEW / EDITORIAL VIEW / GRID VIEW".
- Animasi §8A r1 (video hero) dibangun sebagai video placeholder berlabel; r2–r5 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku tahan-klik "CLICK & HOLD" di hero.
- Perilaku klik tautan "SEE PROJECT" per proyek dan item navigasi CULTURE / CONTACT.
- Gerak marquee teks raksasa footer (r5 BELUM).
- Durasi / easing baris §8A r1–r5 (tidak tercatat).
- Tablet dan mobile: not verified.
- Teks marquee tautan section ("Browse our latest projects", "See what we've been up to", "Discover our talents", "We too are eager to share ideas.", "Ready to start your career with us?") hanya ada di HTML homepage (page data), tidak terlihat di screenshot — dicatat di §12 spesifikasi, bukan dibangun.
