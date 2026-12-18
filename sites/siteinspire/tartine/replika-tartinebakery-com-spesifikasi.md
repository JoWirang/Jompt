# Spesifikasi Replika 1:1 — Linden Kitchen West (lindenkitchenwest.example)

- Nomor gabungan: 462 (DPS-500 #262)
- Sumber: SiteInspire
- Jenis: Situs bakery — Bay Area, Los Angeles, Korea; national shipping. Homepage + halaman About Us.
- URL yang diminta: https://lindenkitchenwest.example
- Diobservasi live: 28 November 2026, ~00:53–01:02 Asia/Riyadh (batch 53, Environment 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2×, scroll naik-turun dan reload, satu halaman kedua dibuka (About Us).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- Banner atas: "Click here to pre-order your holiday pastry and pies" ("Click here" digarisbawahi).
- Navigasi: "LOCATIONS", "ABOUT US", "NATIONAL SHIPPING", "ORDER" (tombol emas).
- Hero: "Welcome to Linden Kitchen West" dalam huruf serif putih besar, lalu "a thoughtful expression of modern craft through good food and warm experiences." Foto background hero tidak tampil di screenshot (hanya gradien abu).
- Bawah hero: "Bay Area 4 locations →", "Los Angeles 7 locations →", "Korea 8 locations →".

## §2 Teks Lain (Verbatim)

- "Linden Kitchen West HAPPENINGS"
- "The latest from our bakery, hand-picked for you."
- "Join Linden Kitchen West"
- "Join the team behind the bread"
- "Order Nationwide"
- "Our freshest baked goods shipped right to your door."
- "Linden Kitchen West's Gift Cards"
- "No fees, no expiration, and redeemable at our bakery locations. Purchase now!"
- "Linden Kitchen West Stewardship"
- "Stewardship Chapter 3"
- "WHO WE ARE"
- "A thoughtful expression of modern craft."
- "Linden Kitchen West began with a mission: bring bread with an old-soul into the lives of our friends and family in California."
- "LEARN ABOUT US →"
- "Linden Kitchen West Bread"
- "BREAD BOOK Available for Pre-order"
- "Linden Kitchen West: A Classic Revisited on Shelfline"
- "Linden Kitchen West at home"
- "In 2010 we published Linden Kitchen West BREAD. The baking community was in shock that we would share our secret to the iconic Linden Kitchen West Country Loaf. For us, the magic is in the endless thought and experimentation that goes into making each loaf; learning to push the boundaries of what we do, so more people can enjoy it."
- "Linden Kitchen West Stewardship" (area caption video)
- "Linden Kitchen West Bakery — Our story begins in the Bay Area and our story continues…".

## §3 Struktur

- Banner pre-order liburan; header sticky; hero setinggi layar; strip jumlah lokasi; kartu Happenings; baris Join Linden Kitchen West / Order Nationwide / Gift Cards; seksi video (ladang gandum, tombol play); blok teks Who We Are (area gambar sisi kiri kosong); carousel buku; galeri foto (salmon toast, breads, tart); footer dengan kolom-kolom tautan.

## §4 Warna / Tipografi (Kata-Kata Saja)

- Background krem/off-white; teks hitam; tombol "ORDER" emas/mustard; teks hero putih; heading serif besar; huruf kapital kecil berjarak bergaya sans untuk label dan navigasi; panah tautan bergaris bawah.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet ada di section INSPEKSI TERMINAL pada prompt final (described, no hex published di teks deskriptif ini).

## §5 Tombol / Link

- "ORDER", "LEARN ABOUT US →", "Join Linden Kitchen West", "Order Nationwide", "Purchase now!", "Linden Kitchen West: A Classic Revisited on Shelfline", tautan buku, "Locations", "National Shipping", "About Us", "Join Linden Kitchen West", "Press".
- Hover ×2 (LOCATIONS, ORDER): tidak ada dropdown yang terbuka dan tidak ada perubahan yang terlihat di screenshot.

## §6 Footer

- "Locations", "National Shipping", "About Us", "Join Linden Kitchen West", "Press", tiga alamat email yang tampil di screenshot secara harfiah sebagai "[email protected]" (masing-masing), "Facebook / Instagram", "Rise each day.", "Warm every table.", "2025 Linden Kitchen West", "All rights reserved", "Privacy Policy", "Do Not Sell or Share My Personal Information", "Site Map", "Terms of Service". (Baris footer paling bawah mula-mula tersembunyi di balik banner cookie; baru terlihat setelah reload.)

## §7 Loading / Defek

- Gambar background hero tidak pernah tampil (gradien abu; gambar dilaporkan pending).
- Gambar logo header pending/tidak terlihat pada load pertama dan baru muncul sebagai teks "Linden Kitchen West" di sticky header setelah scroll.
- Celah krem kosong yang besar antar seksi (mis. sebelum Gift Cards, dan separuh kiri kosong pada Who We Are).
- Setelah reload, halaman tetap ter-scroll di footer dengan area hero blank putih.
- Banner pre-order "Click here" ada di atas.

## §8A — Status Terverifikasi / BELUM (0/1)

| No. | Animasi | Trigger | Status | Durasi | Easing |
| --- | --- | --- | --- | --- | --- |
| 1 | Tidak ada animasi terdeteksi; video wheat-field tidak dimainkan | — | BELUM | tidak tercatat | tidak tercatat |

## §9 Halaman Kedua — About Us

- URL: https://lindenkitchenwest.example (tautan "About Us" di footer).
- Terlihat: "RISE EACH DAY", "OUR STORY", "In 2002, Elena Marsh and Colin Reyburn came into San Francisco for dinner from their home and small bakery up the coast. On the corner of Fifth and Linden they spotted a baker sitting outside. He was ready to retire, but didn't want the neighborhood to lose a corner bakery. It felt like fate.", "KEEP READING →", "OUR BREAD", "What made us we make everyday. It's our job as bakers to make it count by making it good. As farmers across the country plant different varieties of grains, we as bakers will have more choice in the flour we're able to work with. There's a world of flavors most of us have yet to taste. But we will.", "LEARN MORE →", "WORK WITH US".

## §10 Catatan

- Bakery dengan lokasi Bay Area (4), Los Angeles (7) dan Korea (8); national shipping ditawarkan. Tidak butuh login.
- Kontradiksi internal (dicatat dua arah, tidak direkonsiliasi): (a) laporan browser menyebut heading hero "large serif headings" sebagai kesan visual, sedangkan inspeksi terminal menemukan TIDAK ADA font serif yang dideklarasikan di CSS mana pun (0 kemunculan kata "serif") — satu-satunya family di seluruh situs adalah satu family self-hosted (lihat INSPEKSI TERMINAL pada prompt final). Build memakai serif generik sesuai kesan visual browser; deklarasi font situs hanya dicatat di INSPEKSI TERMINAL. (b) URL gambar hero ADA di CSS (HERO.jpeg, 90vh) tetapi gambar tidak pernah tampil di browser (hanya gradien abu). Build memakai gradien abu sesuai yang terlihat di browser.

## §11 Link

- Homepage: https://lindenkitchenwest.example
- Halaman kedua: https://lindenkitchenwest.example

## §12 Cookie / Consent + Batasan Yang Jujur

- Cookie/consent: Sebuah banner muncul di bawah setelah scroll: "This website uses cookies" / "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." Tombol: "OK", "Do not sell or share my personal infor[terpotong]", "Show details". Banner tidak diklik atau diterima. Sebuah kontrol cookie-settings bundar kecil juga terlihat di kiri bawah halaman About. Banner ini hanya dicatat di sini — TIDAK dibangun.
- BELUM TERAMATI: isi kartu Happenings satu per satu tidak terbaca (hanya judul seksi yang tercatat); judul buku di carousel selain yang tercatat di §2 tidak terbaca; foto-foto galeri (salmon toast, breads, tart) tidak dideskripsikan satu per satu; alamat email footer tampil harfiah sebagai "[email protected]" — alamat asli tidak didekode (obfuscation email CDN, lihat INSPEKSI TERMINAL pada prompt final); perilaku tablet/mobile tidak diamati (observasi hanya satu ukuran desktop); efek klik tombol-tombol tidak diamati; video tidak dimainkan.
