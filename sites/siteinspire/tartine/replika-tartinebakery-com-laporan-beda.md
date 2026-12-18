# Laporan Beda — Linden Kitchen West (gabungan No. 462)

Perbandingan antara situs asli (laporan observasi batch 53 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas | "Click here to pre-order your holiday pastry and pies" ("Click here" digarisbawahi) | Sama, verbatim; "Click here" digarisbawahi; tautan data-dead | Tidak |
| 2 | Homepage | Header | Sticky; logo "Linden Kitchen West"; nav "LOCATIONS", "ABOUT US", "NATIONAL SHIPPING", "ORDER" (tombol emas) | Sama, verbatim; header sticky; "ABOUT US" membuka view About; nav lain dan "ORDER" data-dead (efek klik tidak teramati) | Tidak |
| 3 | Homepage | Hero | "Welcome to Linden Kitchen West" serif putih besar + "a thoughtful expression of modern craft through good food and warm experiences."; foto background TIDAK PERNAH render (gradien abu) | Sama, verbatim; hero gradien abu + teks, tanpa foto; tinggi 90vh sesuai CSS terukur | Tidak — foto tidak pernah tampil |
| 4 | Homepage | Strip lokasi | "Bay Area 4 locations →", "Los Angeles 7 locations →", "Korea 8 locations →" | Sama, verbatim; data-dead | Tidak |
| 5 | Homepage | Happenings | "Linden Kitchen West HAPPENINGS" / "The latest from our bakery, hand-picked for you."; kartu-kartu (isi satu per satu tidak terbaca) | Judul + subjudul verbatim; kartu sebagai blok kosong tanpa judul karangan | Tidak — isi kartu tidak teramati |
| 6 | Homepage | Join / Order / Gift | "Join Linden Kitchen West" / "Join the team behind the bread"; "Order Nationwide" / "Our freshest baked goods shipped right to your door."; "Linden Kitchen West's Gift Cards" / "No fees, no expiration, and redeemable at our bakery locations. Purchase now!" | Sama, verbatim, tiga kolom; tombol "Join Linden Kitchen West", "Order Nationwide", "Purchase now!" data-dead | Tidak |
| 7 | Homepage | Video | Seksi video (ladang gandum, tombol play); caption "Linden Kitchen West Stewardship" / "Stewardship Chapter 3"; video tidak dimainkan | Sama; frame video sebagai blok warna + tombol play statis (tidak memainkan apa-apa); caption verbatim | Tidak — video tidak dimainkan |
| 8 | Homepage | Who We Are | "WHO WE ARE" / "A thoughtful expression of modern craft." / "Linden Kitchen West began with a mission: bring bread with an old-soul into the lives of our friends and family in California." / "LEARN ABOUT US →"; area gambar sisi kiri kosong | Sama, verbatim; area gambar kiri sebagai blok kosong; "LEARN ABOUT US →" membuka view About | Tidak |
| 9 | Homepage | Buku | "Linden Kitchen West Bread", "BREAD BOOK Available for Pre-order", "Linden Kitchen West: A Classic Revisited on Shelfline", "Linden Kitchen West at home" + paragraf 2010 Linden Kitchen West BREAD | Sama, verbatim; dua kartu buku + seksi "Linden Kitchen West at home" dengan paragraf penuh | Tidak |
| 10 | Homepage | Galeri | Galeri foto (salmon toast, breads, tart); foto tidak dideskripsikan satu per satu | Tiga blok placeholder tanpa label karangan | Tidak — foto tidak dideskripsikan |
| 11 | Homepage | Footer | "Locations", "National Shipping", "About Us", "Join Linden Kitchen West", "Press", tiga email harfiah "[email protected]", "Facebook / Instagram", "Rise each day.", "Warm every table.", "2025 Linden Kitchen West", "All rights reserved", "Privacy Policy", "Do Not Sell or Share My Personal Information", "Site Map", "Terms of Service" | Sama, verbatim; email dibangun harfiah "[email protected]" (alamat asli tidak didekode); "About Us" membuka view About | Tidak |
| 12 | Homepage | Teks "Linden Kitchen West Bakery — …" | "Linden Kitchen West Bakery — Our story begins in the Bay Area and our story continues…" (tercatat di §2, penempatan persisnya tidak dicatat) | Dibangun verbatim di kolom footer "Linden Kitchen West"; penempatan ini interpretasi — lihat bawah | Tidak — penempatan tidak tercatat |
| 13 | Homepage | Hover | Hover ×2 (LOCATIONS, ORDER): tidak ada dropdown dan tidak ada perubahan terlihat | Tidak ada efek hover/dropdown di build | Tidak |
| 14 | Homepage | Animasi | Tidak ada animasi terdeteksi (§8A 0/1); video tidak dimainkan | Tidak ada animasi apa pun di build; pergantian view instan | Tidak |
| 15 | About Us | Halaman kedua | "RISE EACH DAY", "OUR STORY", paragraf 2002 Elisabeth Marsh dan Chad Reyburn, "KEEP READING →", "OUR BREAD", paragraf "What made us we make everyday…", "LEARN MORE →", "WORK WITH US" | Dibangun sebagai view kedua; semua teks verbatim; "KEEP READING →", "LEARN MORE →", "WORK WITH US" data-dead (efek klik tidak teramati) | Tidak |
| 16 | Semua | Cookie banner | Banner "This website uses cookies" + teks panjang + tombol "OK", "Do not sell or share my personal infor[terpotong]", "Show details"; kontrol cookie-settings bundar kecil di kiri bawah halaman About | TIDAK dibangun — hanya §12 | Tidak — sesuai aturan |
| 17 | Semua | Kontradiksi internal | "Large serif headings" (kesan visual) vs TIDAK ADA font serif dideklarasikan (0 kemunculan "serif"; hanya Grotesk Sans (stand-in)); URL gambar hero ADA di CSS tapi tidak pernah render | Kedua versi dicatat dua arah di §10; build memakai serif generik sesuai kesan visual browser + hero gradien abu sesuai yang terlihat | Tidak — sesuai aturan |

## Yang tidak bisa direplika (dan kenapa)

- Foto background hero: URL-nya ada di CSS (HERO.jpeg) tetapi tidak pernah tampil di browser — hero dibangun gradien abu + teks, sesuai yang terlihat.
- Video wheat-field: embed video pihak ketiga (id 1189905369, autoplay off), tidak dimainkan — seksi video dibangun statis dengan tombol play yang tidak memainkan apa-apa.
- Isi kartu Happenings satu per satu dan foto galeri satu per satu: tidak terbaca/tidak dideskripsikan — dibangun sebagai blok kosong tanpa judul karangan.
- Alamat email footer: tampil harfiah "[email protected]" ×3 (obfuscation email CDN) — dibangun persis seperti terlihat, alamat asli tidak didekode.
- Banner cookie + kontrol cookie-settings: hanya §12, tidak pernah direplika di build.
- Durasi tema/library (hamburger .2s, dropdown .3s, page builder .3s/.4s/.5s, opacity 1s, slider dot .05s): bukan animasi konten — tidak dipakai di §8A maupun build.
- Penempatan teks "Linden Kitchen West Bakery — Our story begins in the Bay Area and our story continues…": tidak tercatat di laporan — ditempatkan di kolom footer sebagai interpretasi.
- Build memakai warna bernama CSS dan generic font-family saja: nol hex, nol rgba()/rgb(), nol nama font, tanpa audio.
