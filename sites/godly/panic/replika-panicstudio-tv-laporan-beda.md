# Laporan Beda — Axis Collective Plus (gabungan No. 1075)

Perbandingan antara situs asli (laporan inspeksi batch 175) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader hijau (§8A r1) | Layar hijau terang polos, lalu logo "Axis Collective Plus" hitam, lalu homepage | TIDAK dibangun — loading indicator + §11 | Tidak — BELUM (demote parent) |
| 2 | Homepage | Rotasi kata hero (§8A r2) | Kata tengah berganti otomatis: "naughty" → "brilliant" → "meaningful" dalam satu load; ilustrasi ikut berganti | Dibangun: rotasi "naughty" → "brilliant" → "meaningful" tiap ≈2,9 detik dengan animasi huruf keluar (nilai terukur); label placeholder ilustrasi ikut berganti | Tidak — Terverifikasi, nilai terukur |
| 3 | Homepage | Kata hero beda tiap load | Load 1 "memorable", load 2 "naughty" → "brilliant" → "meaningful", reload final "incredible" | TIDAK dibangun sebagai varian rotasi — hanya urutan load 2 yang dibangun; semua varian di §11 | Tidak — konten berbeda antar load |
| 4 | Homepage | Hover "Work" (§8A r3) | Underline muncul saat hover | Underline saat hover dibangun (tanpa gerak) + §11 | Tidak — BELUM (demote parent) |
| 5 | Homepage | Hover "Explore works" (§8A r4) | Tanpa perubahan tertangkap | Tanpa efek hover + §11 | Tidak — BELUM |
| 6 | Homepage | Band FEATURED WORK (§8A r5) | Tampil saat scroll | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM, scroll-driven |
| 7 | Homepage | Nav saat scroll | Navigasi menghilang; hanya lingkaran kecil + hamburger yang tersisa | Dibangun sebagai perilaku scroll (tanpa animasi) + §11 | Tidak |
| 8 | Homepage | Hero | "We're an animation studio that makes [kata] stories for you." + "Explore works" | Dibangun apa adanya; "Explore works" membuka view All Work | Tidak |
| 9 | Homepage | FEATURED WORK | 8 band: Yelp, Nike, Eli Lilly, Extra Space Storage, Healtheries, Samsung, Club 4 Paws, Berthold + deskripsi (satu terpotong di tepi kanan) | Dibangun apa adanya; fragmen terpotong dibiarkan apa adanya tanpa marker; ejaan "Jack Russel" verbatim (sic) | Tidak |
| 10 | Homepage | Huruf di dalam karya | "Extra Space Storage", "Healtheries Vit C 1000mg", "BERTHOLD GONE WILD", "DO NOT ENTER", "vimeo STAFF PICK", "CICLOPE", "Collision Awards", "shots", "CLIOS", "Motion Design Awards", "LIA", "LADC", "THE ONE SHOW" | TIDAK dibangun sebagai teks terpisah — bagian dari gambar + §11 | Tidak — in-artwork lettering |
| 11 | Homepage | About Us + NAME-DROPS | "We speak" / "corporate" / "See how" / "NAME-DROPS" + dinding logo (Microsoft, NETFLIX, McDonald's, Nike, Mailchimp, adidas, SAMSUNG, mastercard, Puma, KFC) | Dibangun apa adanya; logo yang terpotong di tepi screenshot ditampilkan penuh + §11 | Tidak |
| 12 | Homepage | Footer | "Get in touch" + kontak bisnis baru, pertanyaan umum, lowongan, perwakilan, "Follow Us", "© 2026 by Axis Collective Plus", "Legal", "Latvian" | Dibangun apa adanya; tautan data-dead | Tidak |
| 13 | All Work | Halaman kedua | "All Work", "All", "Commercials", "Branded content", "Explainers", "Illustrations", "Character-driven", "Interactive" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loader hijau (§8A r1, BELUM, demote parent): loading indicator, bukan gerak — tidak dibangun.
- Hover (r3, r4) dan reveal saat scroll (r5): BELUM — hover "Work" hanya underline statis, tanpa animasi reveal di build.
- Varian kata hero load 1 ("memorable") dan reload final ("incredible"): konten berbeda antar load — tidak dibangun sebagai varian rotasi; hanya urutan load 2 yang terverifikasi dalam satu load yang dibangun.
- Huruf di dalam karya (in-artwork lettering): bagian dari gambar, tidak dibangun sebagai teks terpisah.
- Ikon hamburger yang menutupi sebagian label "Campaign" di beberapa screenshot: anomali asli, tidak direplika.
- Stand-in berangka di build ini: TIDAK ADA (rotasi kata memakai nilai terukur ≈2,9 detik + animasi huruf keluar L 625 ms / X 416,67 ms + delay 2500 ms).
