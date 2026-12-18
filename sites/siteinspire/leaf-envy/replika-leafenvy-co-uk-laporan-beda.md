# Laporan Beda — Pebble Craft Lab (pebblecraftlab.example)

- **URL:** https://pebblecraftlab.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** replika-leafenvy-co-uk-spesifikasi.md + prompt-replika-leafenvy-co-uk-final.md + index.html

## Tabel beda

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto asli: snake plant tinggi hijau di pot terang di permukaan kayu dengan dinding polos | Blok placeholder berwarna dengan deskripsi teks foto | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 2 | Homepage | Trending plants | Foto tiap produk (4 kartu) | Blok placeholder berwarna berlabel nama produk | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 3 | Homepage | Shop plants | Foto tiap tile kategori (3 tile) | Tile teks saja tanpa foto | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 4 | Homepage | Top bar | Pesan berganti otomatis ("BLACK FRIDAY...20% OFF EVERYTHING TODAY" ↔ "FREE STANDARD DELIVERY OVER £50"); durasi / interval tidak tercatat | Interval pergantian di build adalah nilai placeholder (5 detik) | Tidak ada — durasi asli tidak tercatat | — |
| 5 | Produk | Foto utama | Foto asli: snake plant daun tegak bertepi kuning di pot abu-abu di bangku kayu usang, tangga di latar | Blok placeholder berwarna dengan deskripsi teks foto | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 6 | Produk | Thumbnail kedua | Masih loading ("pending") saat capture pertama | Dicatat sebagai catatan teks di bawah foto utama | Tidak ada — foto tidak tercapture | — |
| 7 | Produk | "You may also like" | Heading ada; isi tidak tercatat | Hanya heading, tanpa produk | Tidak ada — isi tidak tercatat, jangan dikarang | — |
| 8 | Produk | "Add a perfectly fitting pot" | Tile "View All" dengan gambar pot blur + tombol peach "View All" | Tile "View All" teks + tombol, tanpa gambar pot | Ganti dengan gambar asli berlisensi bila tersedia | Rendah |
| 9 | Semua | Harga | SEMUA harga GBP (£) dari tampilan live | Semua harga di build memakai £ dari tampilan live | Tidak ada — angka IDR katalog TIDAK dipakai | — |
| 10 | Semua | Warna / font | Warna dan font asli (tidak ada kode hex / nama font yang dipublikasikan) | Warna memakai nama warna CSS deskriptif; font memakai keluarga generik serif / sans-serif | Tidak ada — hex / nama font tidak dipublikasikan | — |

## Yang sudah sama

- Top bar hitam: "BLACK FRIDAY...20% OFF EVERYTHING TODAY" (di halaman produk berganti "FREE STANDARD DELIVERY OVER £50").
- Header krem/off-white: nav "Plants", "Pots", "Gifts", "Accessories", "Sale", "Christmas" (dropdown) + logo tengah "L E A F E N V Y" + "Login" / Search / Cart ("Cart (0 items)").
- Hero split: badge + "Snake Plant" + "From £7.20" + "Shop now" / heading "Plants, made easy." + body + tombol "Shop plants".
- "Trending plants" / "Shop trending plants": 4 kartu (Kentia Palm "From £22.40" (dulu "From £28" dicoret); Fiddle-Leaf Fig "£12.80" (dulu "£16"); ZZ Plant "From £8" (dulu "From £10"); Monstera "£11.20" (dulu "£14")).
- "Shop plants": 3 tile (Plants / Pots / Gifts) dengan sub-teks.
- Band hijau gelap "Why plants from Pebble Craft Lab?": 4 poin.
- "Featured collection" — "Trending plants".
- Popup: "Get 20% Off Your Order" / "Offer ends soon." / "Claim offer" / "Decline offer" (muncul saat scroll, ditutup "Decline offer").
- Footer / newsletter hijau gelap: "Get the dirt. Subscribe to our newsletter for exclusive content & offers." + field "Enter your email" + "Subscribe" + kolom Company / Support / Follow Us + "© 2026 Pebble Craft Lab. A Beards & Daisies Brand."
- Halaman produk Snake Plant: heading "Snake Plant" / "£9.60 £12" / "Size" radio ("30-40cm" terpilih / "60-70cm" / "80-90cm") / "Add a perfectly fitting pot" ("Nursery Pot" "£0.00" terpilih / "Oyster Earthenware 14cm" "£12.80" / "Graphite Earthenware 14cm" "£12.80" / tile "View All") / "Add to bag" / banner "Free standard delivery on orders over £50" / "About this plant" terbuka (paragraf lengkap + "Decorative pot not included.") / seksi tertutup "Sizes" / "Delivery information" / "Happiness guarantee" / heading "You may also like".
- Produk katalog-saja (Peace Lily, Boston Fern, Spider Plant, Prayer Plant, Bird of Paradise, Rubber Plant) TIDAK ditambahkan ke replika.
- Angka IDR katalog (mis. Snake Plant 236000.00 IDR / 295000.00 IDR) TIDAK dipakai di build.

## Yang BELUM TERAMATI

- Isi "You may also like" di halaman produk — tidak tercatat.
- Foto thumbnail kedua halaman produk — masih loading ("pending") saat capture pertama.
- Isi dropdown nav — tidak dibuka.
- Alur size selector, "Add to bag", "Add a perfectly fitting pot", "View All", "Subscribe", heading footer collapsible, Search, "Login", Cart — tidak diklik.
- Durasi / easing semua animasi — tidak tercatat.
- Lebar maksimum, padding sisi, radius sudut — tidak tercatat.
- Perilaku tablet / mobile — not verified.
