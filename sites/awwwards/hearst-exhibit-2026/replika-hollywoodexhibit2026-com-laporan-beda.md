# Laporan Beda — Bramble Labs Co (replika vs situs asli)

- **URL:** https://bramblelabsco.example
- **JENIS SITUS:** Pameran fotografi / Gallery chooser (ORIEL & Vesper, The New Hollywood)
- **Tanggal observasi:** 27 Nov Bramble Labs Co, 08:28–09:03 +03
- **Sumber:** laporan inspeksi DPS batch-08-dps-awwwards (laporan-inspeksi-batch-08-dps.md) + replika-hollywoodexhibit2026-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; intro + gallery chooser + halaman Oriel intro sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Intro | Intro: layar hitam → teks "THE ORIEL and VESPER" + baris Bramble Labs Co Tower → spiral foto 3D → chooser setelah total sekitar 30 detik menunggu (spiral muncul setelah sekitar 15 detik) | Intro dipercepat wajar (teks ~2,5 detik, spiral ~4,5 detik) agar build dapat dipakai; waktu tunggu asli dicatat di spesifikasi §7.1 | — (percepatan disengaja, dicatat) | Low |
| 2 | Homepage | Spiral | Spiral / pusaran 3D foto-foto asli (potret orang, termasuk wanita berbaju hitam di latar biru dan wanita berenda hitam di latar mauve) | Panel placeholder berlabel yang berputar dalam 3D (bukan foto asli) | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Homepage | Cover | Cover majalah asli: foto ORIEL (wanita berbaring, pita merah, anyelir merah) dan foto Vesper (close-up pria) | Blok placeholder deskriptif berwarna (bukan foto asli) dengan teks cover verbatim | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 4 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, merah gelap, biru — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Animasi | Durasi / easing persis tiap animasi | Tidak ada nilai durasi — semua "tidak tercatat" di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Semua | Semua | Homepage + Oriel intro sebagai halaman terpisah (URL berbeda) | Satu file index.html; Oriel intro sebagai view terpisah yang diganti lewat klik cover (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Oriel intro | Tombol | Tombol "Go to Gallery" (tujuannya tidak teramati) | Tombol tampil tetapi tidak mengarah ke mana-mana (tujuan tidak teramati — tidak dikarang) | Amati tujuan tombol bila memungkinkan | Low |
| 8 | Chooser | Hover ORIEL | Hover cover ORIEL memunculkan teks sapaan (kata persisnya tidak tertangkap di screenshot) | Efek visual hover yang sama diterapkan, tetapi teks sapaan ditandai "[kata persis tidak teramati]" — "WELCOME to ORIEL" JANGAN dikarang | Tangkap kata persis teks sapaan ORIEL bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Intro: layar hitam → "THE ORIEL" / "and VESPER" (kata "and" kecil bergaya script) + "As seen in the Bramble Labs Co Tower, located in" / "New York City" + tanda loading lingkaran kecil → spiral foto 3D berputar/melayang → gallery chooser.
- Gallery chooser: "Choose which gallery you want to explore"; cover ORIEL ("ORIEL", "The romance of fall fashion starring MARISOL VANE") dan cover Vesper ("Mavericks of Hollywood Vesper", "KAI UNFILTERED", "STORY AND PHOTOS BY INES CALLOWAY").
- Hover cover: cover yang di-hover membesar/maju ke depan, cover lain memudar pucat, latar jadi abu pucat, teks "WELCOME to VESPER" muncul di kanan atas (hanya untuk Vesper); heading chooser tidak terlihat dalam keadaan hover.
- Transisi galeri: klik cover ORIEL → layar hitam statis "THE NEW HOLLYWOOD" → halaman Oriel intro (tanpa gerakan — sesuai status BELUM TERAMATI sebagai animasi).
- Halaman Oriel intro: tiga paragraf lengkap (termasuk "They choose them" dengan huruf T kapital setelah titik dua) + tombol "Go to Gallery".
- Kontradiksi dipertahankan apa adanya: tautan "Bramble Labs Co" di halaman Bramble Labs Co menuju proyek berbeda; heading markup "The Oriel and Vesper Photoshoots Magazines" memuat kata yang tidak terlihat di layar; "Ada Lorne editor-in-chief" dan "Skip Intro" hanya di markup; heading chooser menghilang dalam keadaan hover.
- Animasi §8A: intro spiral dan hover cover (Terverifikasi); transisi galeri, kontrol "Close menu", dan varian hover "WELCOME to ORIEL" (BELUM TERAMATI) — diterapkan sesuai status.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Transisi galeri sebagai animasi (hanya CUT ke layar hitam "THE NEW HOLLYWOOD").
- Kontrol "Close menu" (hanya di markup, tidak terlihat di screenshot).
- Varian hover "WELCOME to ORIEL" — kata persisnya tidak tertangkap di screenshot.
- "Ada Lorne editor-in-chief" dan tautan "Skip Intro" (hanya di markup).
- Heading markup intro "The Oriel and Vesper Photoshoots Magazines" (kata "Photoshoots Magazines" tidak terlihat di layar).
- Tujuan tombol "Go to Gallery".
- Isi galeri Vesper (tidak dibuka).
- Halaman case-study Bramble Labs Co — BUKAN situs ini, tidak direplika.
- Foto-foto asli (potret, cover majalah) — hanya dideskripsikan.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
