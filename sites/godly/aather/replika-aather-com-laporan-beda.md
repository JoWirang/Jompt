# Laporan Beda — Stillwater Goods Lab (gabungan No. 360)

Perbandingan antara situs asli (laporan inspeksi batch 32 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Strip pengumuman | Strip hitam di paling atas, "Free shipping on all UK orders." (berulang); teks di posisi layar identik saat load/reload/hover — tidak ada gerakan marquee terdeteksi | Strip hitam statis dengan teks berulang, tanpa gerakan | Tidak — nilai `marquee 45s` dari CSS hanya dicatat di section INSPEKSI TERMINAL, tidak dipakai di build |
| 2 | Homepage | Header | "Menu ▾" dan "Shop ▾" kiri atas, "Stillwater Goods Lab" di tengah, "Cart" kanan atas dengan ikon tas | Sama; hover pada area Menu membuka baris menu secara instan (tanpa gerakan), sesuai pengamatan | Tidak |
| 3 | Homepage | Menu | Setelah hover Menu: "Home", "An Introduction", "Making", "Candle Care", "Stories", "Terms of Service", "Refund policy", "FAQ", "Shipping & Returns", "Account Login", "Contact", "Refund Policy", "Press", "Retailers" | Sama, verbatim; tautan tidak berfungsi (data-dead), "An Introduction" membuka tampilan About | Tidak |
| 4 | Homepage | Hero | Foto lilin besar di kiri; "Use left/right arrows to navigate the slideshow or swipe left/right if using a mobile device" dan "Use left/right arrows to navigate the slideshow"; tidak ada pergantian slide teramati | Foto diganti placeholder abu-abu berlabel; kedua catatan slideshow verbatim; slideshow statis | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 5 | Homepage | Featured collection | "No.4. Autumn Candle" / "SOLD OUT" dan "No.5. Winter Candle" / "SOLD OUT", tanpa nominal harga | Sama, verbatim; tanpa harga | Tidak |
| 6 | Homepage | Bestsellers | Hanya heading "Bestsellers", tidak ada produk terlihat | Hanya heading, tanpa produk | Tidak — tidak ada produk yang dikarang |
| 7 | Homepage | Stillwater Goods Lab + foto | Heading "Stillwater Goods Lab" dengan foto lilin | Heading besar + placeholder foto | Tidak |
| 8 | Homepage | The Story of the Seasons | Tiga gambar lilin (Autumn, Winter, Spring) dan tombol "Explore" | Tiga placeholder berlabel Autumn/Winter/Spring + tombol "Explore" (data-dead) | Tidak |
| 9 | Homepage | Kutipan | "Flames, old and new: a flicker, a flirtation, a foundation, a family." | Sama, verbatim | Tidak |
| 10 | Homepage | Shop our Collection | Gambar lilin | Placeholder berlabel | Tidak |
| 11 | Homepage | Instagram | "Follow us on Instagram @stillwatergoodslab" dengan tombol "Follow Us" | Sama + grid 8 placeholder; "Follow Us" data-dead | Tidak |
| 12 | Homepage | Footer | "Subscribe" / "By signing up to our newsletter you agree to our Terms & Conditions & Privacy Policy." / "Currency: GBP £" / "T&CS" / "COOKIE POLICY" / "PRIVACY POLICY" / "REFUND POLICY" / "© Stillwater Goods Lab 2026" / "Instagram" / "Spotify" / "Subscribe" | Sama, verbatim | Tidak |
| 13 | Homepage | Banner cookie | "Stillwater Goods Lab uses cookies, read our policy here." / "OK" — hadir di bawah sepanjang waktu | TIDAK ada di build | Tidak — banner cookie tidak pernah direplika; teks hanya di §12 |
| 14 | Homepage | Animasi | Load instan, scroll instan, hover Menu buka instan, marquee tanpa gerakan, slideshow tanpa pergantian (0/5) | Build sepenuhnya statis — strip pengumuman statis, menu buka instan tanpa transisi | Tidak |
| 15 | About | Header | "Menu ▾" / "Shop ▾" / "About Stillwater Goods Lab" / "Cart"; tidak ada strip pengumuman | Sama; tanpa strip pengumuman | Tidak |
| 16 | About | Teks | "An Introduction" + paragraf pembuka, "Together", "Moments of slow living in a fast-paced reality.", paragraf komunitas, "Gather together. Set the scene.", "Shop candles" | Sama, verbatim | Tidak |
| 17 | About | Banner cookie | Masih ada, dibiarkan | TIDAK ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- TIDAK ADA harga di mana pun di situs asli — build tidak mengarang harga; kedua lilin hanya "SOLD OUT" dan section Bestsellers hanya heading.
- Foto lilin, foto About, dan grid Instagram adalah foto asli situs; build memakai placeholder abu-abu berlabel.
- Banner cookie ("Stillwater Goods Lab uses cookies, read our policy here." / "OK") TIDAK dibangun — teks lengkap hanya di §12 spec.
- Nilai CSS terminal (`marquee 45s`, `landingFade 2s`, `image-loader 2s .4s`, `flicker 5s`, `spin .5s/.65s`) tidak teramati sebagai gerakan di browser — hanya dicatat di section INSPEKSI TERMINAL, tidak direplika di build; strip pengumuman di build statis.
- H1 tidak ada di HTML mentah homepage — tidak dikarang di build.
