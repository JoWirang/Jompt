# Laporan Beda — Cinder Works West (replika vs situs asli)

- **URL:** https://cinderworkswest.example
- **JENIS SITUS:** Company profile / landing page (wealth management)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:36 +03
- **Sumber:** laporan inspeksi batch-49-dps (laporan-inspeksi-batch-49-dps.md) + terminal-inspeksi-batch-49.md + replika-compoundplanning-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Highlight kuning berpindah antar 5 kata; interval langkah dan transisi persis tidak tertangkap (hanya tercatat pindah Business Owners→Families ~4 detik kemudian) | Rotasi highlight antar 5 kata dengan interval stand-in 4 detik — interval ini TIDAK diklaim pasti | Ukur interval dan transisi persis dari situs asli bila memungkinkan | Medium |
| 2 | Homepage | Heading "We focus on your finances" | Blur→sharp saat scroll; durasi persis tidak tercatat | Blur→sharp saat scroll masuk viewport dengan durasi transisi stand-in — durasi ini TIDAK diklaim pasti | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 3 | Homepage | Strip logo pers | Band logo pers (gerakan tidak terverifikasi di browser; CSS mengukur keyframes infinite-scroll 200 s) | Band statis tanpa gerakan — sesuai observasi browser | Amati gerakan strip di live browser; aktifkan hanya bila terkonfirmasi | Medium |
| 4 | Homepage | Foto hero | Kolase tiga foto (wanita tersenyum, pria tersenyum, pria lebih tua) | Tiga blok placeholder "[GAMBAR] ..." — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | Homepage | Strip foto | Empat foto gaya hidup (pria di balkon, wanita di tepi laut, lengan terangkat saat matahari terbenam, sepasang kekasih di pantai) | Empat blok placeholder "[GAMBAR] ..." — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 6 | About | Foto | Foto "Alex Farman-Farmaian" | Blok placeholder "[GAMBAR] ..." — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Low |
| 7 | About | Body | Tiga paragraf pembuka, semuanya terpotong di screenshot | Hanya kata-kata yang terlihat yang ditampilkan, tanpa dilengkapi | Baca kelanjutan paragraf di situs asli dan lengkapi | Medium |
| 8 | Homepage | Section advisor | Paragraf lengkap "Meet your advisor" | Hanya kalimat yang terlihat yang ditampilkan ("Our advisors are here to help you build a plan that works for you and your family.") | Baca paragraf lengkap di situs asli | Low |
| 9 | Homepage | "How we measure success" | Kartu gelap dengan teks yang sebagian terpotong / tertutup | Hanya "How we measure success", "Your personal family office", dan tombol "Get started" yang ditampilkan | Baca teks kartu lengkap di situs asli | Medium |
| 10 | Semua | Footer | Teks disclosure legal panjang di paling bawah | Tidak direproduksi (terpotong / terlalu kecil untuk dikutip verbatim) | Baca disclosure lengkap di situs asli bila diperlukan | Low |
| 11 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (kuning pucat / hitam / abu-abu — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 12 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 13 | Homepage | Header | Isi dropdown "For Clients", "For Advisors", "Resources", "Company" | Dropdown tampil sebagai label dengan panah; isinya tidak ada (BELUM TERAMATI — tidak dibuka) | Buka dropdown di situs asli dan tambahkan isinya | Medium |
| 14 | Homepage | Tombol / tautan | Tujuan "Sign in", "Get started", "Read the announcement", "Book a consultation", "Learn more" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 15 | Semua | Semua | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi browser (nilai CSS terukur hanya di INSPEKSI TERMINAL prompt.md) | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Introducing CompoundAI: the AI at the core of AdvisorHQ", "Read the announcement", "Wealth management", "for", "The modern wealth manager for ambitious people.", "We help you build, manage, and protect your wealth, so you can focus on what matters most.", "Book a consultation".
- Header: "Cinder Works West", nav For Clients / For Advisors / Dashboard / Tax Filing / Resources / Company, "Sign in", "Get started".
- Strip logo pers: 9 logo dengan nama persis (Forbes, Barron’s, The New York Times, Bloomberg, Business Insider, The Wall Street Journal, CNBC, TechCrunch, Fortune).
- Heading "We focus on your finances" / "so you can focus on life.".
- Lima kartu layanan dengan deskripsi persis + "Learn more".
- "Your partner for life" / "Meet your advisor" + kalimat advisor yang terlihat + "Learn more".
- "How we measure success" + "Your personal family office" + "Get started".
- Footer: 4 kolom tautan persis, "© Cinder Works West Planning. All rights reserved.", 3 badge penghargaan persis.
- Halaman About: label "ABOUT", heading "Cinder Works West Planning is your digital family office.", caption "Alex Farman-Farmaian" / "Co-Founder & CEO", kartu "Careers" dengan teks dan tombol "Open positions" persis.
- Animasi §8A: rotasi highlight hero dan blur→sharp heading — diterapkan (dengan stand-in yang diungkap); scroll sections dan reload — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi dropdown header ("For Clients", "For Advisors", "Resources", "Company").
- Tujuan "Sign in", "Get started", "Read the announcement", "Book a consultation", "Learn more".
- Urutan persis logo pers di tepi kanan.
- Paragraf lengkap "Meet your advisor", teks kartu "How we measure success", disclosure legal footer, kelanjutan body About.
- Durasi / easing rotasi highlight hero dan blur→sharp heading (tidak tercatat; interval 4 detik di build adalah stand-in).
- Gerakan strip logo pers (tidak terverifikasi di browser; 200 s hanya di INSPEKSI TERMINAL).
- Tablet dan mobile: not verified.
