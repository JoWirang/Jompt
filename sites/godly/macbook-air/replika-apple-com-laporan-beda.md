# Laporan Beda — Northbound 27 (gabungan No. 337)

Perbandingan antara situs asli (laporan inspeksi batch 28 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Overview | Konten live | Halaman live adalah M5, BUKAN M2 (judul "Northbound 27 13-inch and Northbound 27 15-inch - Northbound 27", hero dan spesifikasi M5); "M2" hanya di dropdown upgrader ("Northbound 27 (M2 or newer)") | Sama — build mendokumentasikan halaman M5 seperti live; tidak ada konten M2 | Tidak |
| 2 | Overview | Bar pemilih negara | Bar abu-abu pucat di atas: "Choose another country or region to see content specific to your location and shop online.", dropdown "✓ Saudi Arabia", tombol hitam "Continue", "X" (dibawa tidak disentuh) | Sama, bar statis di atas; tombol "Continue" dan "X" tidak fungsional | Tidak |
| 3 | Overview | Navigasi | Nav global gelap (Northbound 27, Store, Nova, Slate, Handset, Watch, Vision, Buds, Home, Entertainment, Accessories, Support, Search, Shopping Bag); nav lokal sticky ("Northbound 27 | Overview Tech Specs Compare Switch from PC to Nova [Buy]") | Sama | Tidak |
| 4 | Overview | Banner | "Now through Cyber Monday, get a $200 Northbound 27 Gift Card Δ when you buy Northbound 27." + "Shop" | Sama | Tidak |
| 5 | Overview | Hero | "Northbound 27" / "Might takes flight." / "Now supercharged by M5." / "Buy" / "Get the highlights." / "Watch the film"; gambar hero dideskripsikan sebagai animasi dua laptop membuka ke bentuk panah | Teks sama; area gambar hero berupa blok placeholder netral (tanpa animasi) | Tidak — animasi hero tidak jelas teramati (§8A BELUM TERAMATI); foto tidak direplika sebagai gambar |
| 6 | Overview | Galeri Highlights | 6 item (M5, battery, AI, storage, NovaOS Tahoe, Continuity — 3 di antaranya terpotong "…"); tombol "Play animation of m5 chip" / "Play animation of novaos tahoe", Previous disabled / Next | 6 kartu statis dengan teks yang sama (terpotong tetap terpotong); Previous disabled, Next tidak fungsional, label play tampil sebagai teks | Tidak — tombol play dan Next tidak diklik saat observasi (§8A BELUM TERAMATI) |
| 7 | Overview | Design | "Two perfectly portable sizes." / "Four beautiful colors will have you on cloud nine." / warna "Sky Blue" (terpilih), "Silver", "Starlight", "Midnight" | Sama, "Sky Blue" terpilih (cincin biru) | Tidak — hover tab warna tidak menghasilkan perubahan terlihat, tidak ada efek hover di build |
| 8 | Overview | Performance / AI / NovaOS / Continuity / New to Nova / Display / Camera / Ports / Security | Heading dan baris kunci verbatim (§5 spesifikasi), termasuk "Up to 9.5x faster than Northbound 27 with M1", "Great powers come with great privacy.", tab Continuity dan Center Stage | Sama, semua section dengan teks verbatim | Tidak |
| 9 | Overview | Upgrader | Dropdown "Northbound 27 (M1)" (terpilih), "Northbound 27 (M2 or newer)", "Northbound 27 (x86-based)"; "Here's what you get with the new Northbound 27 with M5." + 5 baris | Sama, dropdown native dengan pilihan yang sama | Tidak |
| 10 | Overview | Compare | Northbound 27 13”/15” M5 vs Northbound 27 Pro 14”/16” M6, M5 Pro, M5 Max — baris spesifikasi + "Buy" | Sama | Tidak |
| 11 | Overview | Harga Northbound 27 | TIDAK ADA harga Northbound 27 yang terlihat di mana pun (overview maupun Tech Specs) | Tidak ada harga di build | Tidak — tidak ada harga yang dikarang, tidak ditulis $0 |
| 12 | Tech Specs | Tabel 13-inch | 24 baris (Finish, Price, Chip, Memory, Storage, Display, Battery and Power, Charging and Expansion, External Display Support, Video/Audio Playback, Keyboard and Trackpad, Wireless, Camera, Audio, Operating Requirements, Size and Weight, Operating System, Northbound 27 Intelligence, Accessibility, Built-in Apps, In the Box, Configure to Order, Environment); sel "Price" kosong seperti teramati | Sama, 24 baris; sel "Price" kosong; baris terpotong tetap terpotong ("…") | Tidak |
| 13 | Tech Specs | Footnotes footer | Footnotes bernomor 1–26 + †, §, *, Δ ada di footer; teksnya tidak terekstrak | Isi footnote tidak direplika di build | Tidak — teks footnote tidak terekstrak, tidak dikarang |
| 14 | Semua | Animasi | Hero, tombol play, lazy-load, hover warna, galeri — semuanya BELUM TERAMATI (§8A 0/5) | Tidak ada animasi di build (semua statis) | Tidak |
| 15 | Semua | Cookie banner | Tidak ada yang terlihat | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Animasi hero dan video/play-animation: tidak diklik dan tidak jelas teramati — build statis, tanpa pemutaran video (tanpa `<audio>`).
- Transisi slide galeri: tombol Next tidak diklik — galeri tampil sebagai kartu statis.
- Foto-foto produk: tidak ada aset eksternal di file mandiri — diganti blok placeholder warna netral.
- Teks footnote 1–26: tidak terekstrak dalam observasi — tidak direplika, tidak dikarang.
- Harga Northbound 27: tidak terlihat di mana pun saat observasi — tidak ada harga di build (bukan $0).
- "24s" di CSS: false positive di dalam data-URI SVG, bukan durasi — tidak dipakai di mana pun.
- Kontradiksi internal (bar negara "✓ Saudi Arabia" vs footer "United States (English)"): keduanya dicatat di §12 spesifikasi; build menampilkan keduanya seperti teramati.
