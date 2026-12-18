# Prompt Final Replika 1:1 — Pebble Craft Lab

- **URL:** https://pebblecraftlab.example
- **JENIS SITUS:** e-commerce tanaman
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-15-siteinspire (laporan-inspeksi-batch-15.md) + replika-leafenvy-co-uk-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Pebble Craft Lab (https://pebblecraftlab.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi — SEMUA harga GBP (£) dari tampilan live. JANGAN pakai angka IDR dari katalog (mis. Snake Plant 236000.00 IDR / 295000.00 IDR) — angka IDR HANYA traceability, bukan copy replika, JANGAN dikonversi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. Harga HANYA yang tercantum di spesifikasi (hero "From £7.20" + 4 kartu Trending plants + Snake Plant "£9.60 £12" + pot "£0.00" / "£12.80" / "£12.80") — jangan buat harga lain. JANGAN tambah produk katalog-saja (Peace Lily, Boston Fern, Spider Plant, Prayer Plant, Bird of Paradise, Rubber Plant) ke replika.
5. JANGAN TAMBAH HARGA ATAU TEKS. Isi "You may also like" di halaman produk tidak tercatat — jangan dikarang.
6. JANGAN UBAH MODEL INTERAKSI. Top bar berganti pesan otomatis; gambar produk muncul saat scroll; popup "Get 20% Off Your Order" muncul saat scroll di load 1; size selector di kartu dan halaman produk; "Add a perfectly fitting pot"; "Add to bag" (tidak diklik).
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: homepage + halaman produk Snake Plant. Jangan jadikan satu halaman.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build.
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Pebble Craft Lab

- **URL:** https://pebblecraftlab.example
- **JENIS SITUS:** E-commerce tanaman (toko online)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-15-siteinspire (laporan-inspeksi-batch-15.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).
- **CATATAN MATA UANG:** harga live di browser adalah GBP (£) — pakai HANYA itu. Katalog toko (Poppy / API) mengembalikan harga IDR untuk produk yang sama — angka IDR HANYA traceability, JANGAN dipakai sebagai copy replika, JANGAN dikonversi.

## 1. IDENTITAS

- Nama situs: Pebble Craft Lab
- URL: https://pebblecraftlab.example
- Judul tab: "Pebble Craft Lab | Indoor Plants & Pots"
- Jenis situs: E-commerce tanaman (toko online)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://pebblecraftlab.example)
- Halaman kedua: produk Snake Plant (https://pebblecraftlab.example) — dicapai dari hero / grid produk.
- Halaman lain di nav ("Plants", "Pots", "Gifts", "Accessories", "Sale", "Christmas" — dropdown) dan halaman produk lain TIDAK dibuka saat observasi — isinya BELUM TERAMATI.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar krem / off-white, teks dan tombol hijau gelap, badge sale dan tombol "Add to bag" terracotta / cokelat-merah, top bar hitam.
- Hero: foto kiri mendominasi separuh kiri; separuh kanan krem polos.
- Badge kecil terracotta / cokelat-merah di foto hero; highlight peach pucat pada ukuran terpilih ("30-40cm"); centang hijau pada pot terpilih ("Nursery Pot"); tombol "View All" peach.
- Panel "Add a perfectly fitting pot": krem pucat.
- Footer / newsletter: hijau gelap dengan teks krem.
- Foto produk di latar terang polos.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar bergaya serif; body dan harga regular sans-serif.
- Logo "L E A F E N V Y": huruf kapital serif berjarak, hijau gelap.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Atas: top bar hitam → header krem / off-white (nav kiri; logo tengah "L E A F E N V Y"; kanan "Login", Search, Cart).
- Hero split: kiri foto besar snake plant; kanan heading + body + tombol "Shop plants".
- Di bawahnya: "Trending plants" (grid 4 kartu), "Shop plants" (3 tile kategori besar), band hijau gelap "Why plants from Pebble Craft Lab?", "Featured collection" — "Trending plants", footer / newsletter hijau gelap.
- Homepage yang di-scroll di browser live itu PENDEK — hero, Trending plants (4 kartu), 3 tile shop, band nilai hijau gelap, newsletter / footer. TIDAK ADA seksi homepage tambahan di bawah footer.
- Halaman produk Snake Plant: kiri foto besar + thumbnail kedua (masih loading saat capture pertama); kanan detail (heading, harga, "Size", "Add a perfectly fitting pot", "Add to bag", banner pengiriman, "About this plant" terbuka, seksi tertutup, "You may also like").
- Popup "Get 20% Off Your Order" muncul saat scroll di load 1 (ditutup "Decline offer").
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://pebblecraftlab.example)
1. Top bar hitam ("BLACK FRIDAY...20% OFF EVERYTHING TODAY")
2. Header (nav "Plants", "Pots", "Gifts", "Accessories", "Sale", "Christmas" + logo "L E A F E N V Y" + "Login" / Search / Cart)
3. Hero split ("Plants, made easy.")
4. "Trending plants" / "Shop trending plants" (4 kartu)
5. "Shop plants" (3 tile kategori)
6. Band hijau gelap "Why plants from Pebble Craft Lab?"
7. "Featured collection" — "Trending plants"
8. Popup "Get 20% Off Your Order" (muncul saat scroll, load 1)
9. Footer / newsletter hijau gelap ("Get the dirt. Subscribe to our newsletter for exclusive content & offers.")

### Halaman produk Snake Plant (https://pebblecraftlab.example)
1. Header (sama) + top bar
2. Foto besar kiri + thumbnail kedua (masih loading saat capture pertama)
3. Detail kanan ("Snake Plant" / harga "£9.60 £12" / "Size" / "Add a perfectly fitting pot" / "Add to bag" / banner pengiriman)
4. "About this plant" (terbuka)
5. Seksi tertutup ("Sizes", "Delivery information", "Happiness guarantee")
6. "You may also like"
7. Footer / newsletter (sama seperti homepage)

## 7. PER SECTION

### 7.1 Top bar (homepage)
- Bar hitam, verbatim: "BLACK FRIDAY...20% OFF EVERYTHING TODAY" (di halaman produk, bar ini berganti ke "FREE STANDARD DELIVERY OVER £50").

### 7.2 Header (homepage)
- Header krem / off-white.
- Nav kiri, verbatim: "Plants", "Pots", "Gifts", "Accessories", "Sale", "Christmas" (Plants / Pots / Gifts / Accessories / Christmas adalah tombol dropdown).
- Logo tengah, verbatim: "L E A F E N V Y" (huruf kapital serif berjarak, hijau gelap).
- Kanan, verbatim: "Login", Search (kaca pembesar), Cart (tas, "Cart (0 items)" di struktur halaman).

### 7.3 Hero (homepage)
- Hero split: kiri foto besar snake plant tinggi hijau di pot terang di permukaan kayu dengan dinding polos, dengan badge kecil terracotta / cokelat-merah dan nama produk "Snake Plant" dan "From £7.20" dan "Shop now"; kanan, heading serif hijau gelap besar di krem, verbatim: "Plants, made easy."
- Body, verbatim: "Beautiful, fuss-free houseplants — delivered straight to your door with simple care guidance."
- Tombol, verbatim: "Shop plants" (pill hijau gelap, teks putih).
- Foto hero mendominasi separuh kiri; separuh kanan krem polos.

### 7.4 "Trending plants" (homepage)
- Judul, verbatim: "Trending plants" / "Shop trending plants".
- Kartu (foto + nama + ukuran + harga + size selector di kartu), verbatim, urutan persis:
  - "Kentia Palm" — "50-180cm" — "From £22.40" (dulu "From £28" dicoret di kartu)
  - "Fiddle-Leaf Fig" — "40-50cm" — "£12.80" (dulu "£16")
  - "ZZ Plant" — "20-110cm" — "From £8" (dulu "From £10")
  - "Monstera" — "20-120cm" — "£11.20" (dulu "£14")

### 7.5 "Shop plants" (homepage)
- Judul, verbatim: "Shop plants".
- Tiga tile kategori besar dengan foto, verbatim:
  - "Plants" — "By size" / "Small plants, Medium plants, Large plants"
  - "Pots" — "Pots" / "Pots by size, Ceramic pots, Earthenware pots"
  - "Gifts" — "Gifts for plant lovers" / "Plant gifts, Gift cards, Gift sets"

### 7.6 Band hijau gelap "Why plants from Pebble Craft Lab?" (homepage)
- Band hijau gelap, verbatim: "Why plants from Pebble Craft Lab?"
- Poin, verbatim: "Free standard delivery over £50" / "30-day happiness guarantee" / "Easy care, for all plant parents" / "Rated 4.6/5 on Trustpilot".

### 7.7 "Featured collection" (homepage)
- Judul, verbatim: "Featured collection" — "Trending plants".

### 7.8 Popup (homepage)
- Popup muncul saat scroll di load 1, verbatim: "Get 20% Off Your Order" / "Offer ends soon." / "Claim offer" / "Decline offer" (dan X tutup). Ditutup dengan "Decline offer" — tidak ada yang dimasukkan dan tidak ada penawaran yang diklaim.

### 7.9 Footer / newsletter (homepage)
- Footer / newsletter hijau gelap dengan teks krem.
- Heading, verbatim: "Get the dirt. Subscribe to our newsletter for exclusive content & offers."
- Field email, verbatim: "Enter your email" (required, TIDAK diisi) / tombol "Subscribe".
- Kolom footer (heading collapsible), verbatim: "Company" ("Our roots"); "Support" ("Delivery & Returns", "Contact Us", "Plant Care Tips", "Shop Gifts for Plant Lovers", "Terms & Conditions"); "Follow Us" (ikon sosial).
- Bawah, verbatim: "© 2026 Pebble Craft Lab. A Beards & Daisies Brand."

### 7.10 Halaman produk — Snake Plant (https://pebblecraftlab.example)
- Judul tab: "Snake Plant | Low-Light | Easy-Care | Buy Plants Online | Pebble Craft Lab".
- Kiri: foto besar snake plant daun tegak bertepi kuning di pot abu-abu di bangku kayu usang, tangga di latar; thumbnail kedua di bawahnya masih loading ("pending") saat capture pertama.
- Kanan, verbatim: heading "Snake Plant" / harga "£9.60 £12" (harga sale tebal, £12 dicoret) / "Size" — tombol radio: "30-40cm" (terpilih, highlight peach pucat), "60-70cm", "80-90cm".
- "Add a perfectly fitting pot" (panel krem pucat), verbatim:
  - "Nursery Pot" — "£0.00" (terpilih, centang hijau)
  - "Oyster Earthenware 14cm" — "£12.80"
  - "Graphite Earthenware 14cm" — "£12.80"
  - Tile "View All" (gambar pot blur, tombol peach "View All")
- Tombol, verbatim: "Add to bag" (terracotta / cokelat-merah, lebar penuh — TIDAK diklik).
- Banner, verbatim: "Free standard delivery on orders over £50" (dengan ikon van pengiriman).
- "About this plant" (terbuka), verbatim: "Snake Plant - Sansevieria Laurentii" / "A tough, low-maintenance houseplant, the Snake Plant is perfect for those who may occasionally forget to water it! NASA has recognised it as one of the best plants for improving air quality, helping to remove toxins like formaldehyde, ammonia, and carbon monoxide from the air - making it an excellent choice for both home and office spaces. With its distinctive long, upright leaves featuring yellow edges, the Snake Plant is native to tropical West Africa, from Nigeria to the Congo. It's also affectionately known as Mother-in-law's Tongue." / "Decorative pot not included."
- Seksi tertutup, verbatim: "Sizes", "Delivery information", "Happiness guarantee".
- Heading di bawah, verbatim: "You may also like".
- Footer di halaman ini sama dengan newsletter / footer homepage.
- CATATAN — PRODUK KATALOG SAJA: produk berikut hanya ada di data katalog toko (Poppy / API) dan TIDAK terlihat di homepage live — JANGAN tambahkan ke replika: "Peace Lily", "Boston Fern", "Spider Plant", "Prayer Plant", "Bird of Paradise", "Rubber Plant" (juga varian ukuran katalog lain yang tidak terlihat di live view).

## 8. KOMPONEN & INTERAKSI

- Dropdown nav "Plants", "Pots", "Gifts", "Accessories", "Christmas" (isi dropdown tidak dibuka — BELUM TERAMATI).
- Search, "Login", Cart (0 items).
- Size selector di kartu "Trending plants" dan di halaman produk ("30-40cm" terpilih).
- Link "Shop plants" / "Shop trending plants" / "Shop now".
- Field email newsletter (tidak diisi) + tombol "Subscribe"; heading footer collapsible.
- Popup "Get 20% Off Your Order" ("Claim offer" / "Decline offer").
- Halaman produk: "Add a perfectly fitting pot" (pilihan pot + "View All"), "Add to bag", banner pengiriman, "About this plant" (terbuka), seksi tertutup "Sizes" / "Delivery information" / "Happiness guarantee".
- Tidak ada yang ditambahkan ke bag.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Top bar berganti pesan ("BLACK FRIDAY...20% OFF EVERYTHING TODAY" ↔ "FREE STANDARD DELIVERY OVER £50") | Otomatis — top bar | Terverifikasi | tidak tercatat |
| 2 | Gambar produk muncul saat scroll (load in on scroll) | Scroll — gambar produk | Terverifikasi | tidak tercatat |
| 3 | Popup "Get 20% Off Your Order" muncul saat scroll | Scroll — homepage, load 1 | Terverifikasi | tidak tercatat |
| 4 | Alur size selector / "Add to bag" / "Add a perfectly fitting pot" | Klik — selector / tombol | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. ALUR

1. Buka homepage → top bar hitam → header → hero split ("Plants, made easy." + "Shop plants") → "Trending plants" (4 kartu) → "Shop plants" (3 tile) → band hijau gelap "Why plants from Pebble Craft Lab?" → "Featured collection" — "Trending plants" → popup "Get 20% Off Your Order" (load 1, saat scroll) → footer / newsletter hijau gelap.
2. Buka halaman produk Snake Plant → foto besar + thumbnail kedua (masih loading saat capture pertama) → detail kanan ("£9.60 £12", "Size" 3 opsi, "Add a perfectly fitting pot" 3 opsi + "View All", "Add to bag", banner pengiriman) → "About this plant" (terbuka) → seksi tertutup ("Sizes", "Delivery information", "Happiness guarantee") → "You may also like" → footer / newsletter.
3. Alur dropdown nav, Search, "Login", Cart, size selector, "Add to bag", "Add a perfectly fitting pot", "View All", "Subscribe", heading footer collapsible, "Claim offer": BELUM TERAMATI (tidak diklik / tidak dibuka).
   - CATATAN: reload mempertahankan posisi scroll footer; popup diskon TIDAK muncul lagi di load 2 pada tampilan yang terlihat.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot 1919 x 998 piksel sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA seksi homepage tambahan di bawah footer (homepage pendek — hero, Trending plants, 3 tile shop, band nilai, newsletter / footer).
- TIDAK ADA harga IDR di replika — semua harga GBP (£) dari tampilan live.
- TIDAK ADA produk katalog-saja di replika (lihat §7.10).
- Tidak ada form yang diisi di homepage.
- Tidak ada sign-in / login (tombol "Login" tidak diklik).
- Tidak ada transaksi / pembelian (tidak ada yang ditambahkan ke bag).

## 12. YANG BELUM PASTI

- Isi dropdown nav "Plants", "Pots", "Gifts", "Accessories", "Christmas": BELUM TERAMATI (tidak dibuka).
- Isi "You may also like" di halaman produk Snake Plant: tidak tercatat di laporan.
- Thumbnail kedua halaman produk masih loading ("pending") saat capture pertama.
- Alur size selector, "Add to bag", "Add a perfectly fitting pot", "View All", "Subscribe", heading footer collapsible, Search, "Login", Cart: BELUM TERAMATI (tidak diklik).
- CATATAN TRACEABILITY (bukan copy replika): katalog toko (Poppy / API) mengembalikan harga IDR untuk produk yang sama (mis. Snake Plant 236000.00 IDR sale / 295000.00 IDR list) — angka IDR HANYA traceability, bukan copy replika; replika memakai harga GBP live. Katalog juga mencantumkan produk dan varian ukuran yang tidak terlihat di live view (Peace Lily, Boston Fern, Spider Plant, Prayer Plant, Bird of Paradise, Rubber Plant, Kentia Palm) — tidak dipakai sebagai copy replika.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Pebble Craft Lab — https://pebblecraftlab.example

Sumber: https://pebblecraftlab.example — dicek terminal 27 Nov 2026, homepage 163.875 byte, CSS 2 file, total 159.125 karakter (file CSS) + 3.927 karakter inline.
- CSS: 2 file (200; 145.327 + 13.812 byte). 0 gagal.
- Font: variabel tema (`--font-body` / `--font-heading` / `--font-sans` / `--font-mono`); file font Stelvio (`stelvio-regular.woff2`, Shopify CDN); TIDAK ADA @font-face di CSS yang diunduh.
- Warna token: `--color-black` #000, `--color-white` #fff, `--color-off-white` #f6f6f0, `--color-yellow` #fffabd, `--color-pink` #efc7b9. Hex tersering: #fffabd (3×), #ba6553 (3×), #979797 (3×), #6a7282 (3×), #155dfc (2×), #b76655 (2×).
- Elemen utama / inline style: inline `style="...transition..."` 0. H1 class `text-balance leading-none md:text-wrap`, teks "save 25% ... Shop N..." (terpotong di HTML mentah). Container `max-w-[...]`: tidak ada. Grid: `grid-cols-1/2`, `lg:grid-cols-11/4`.
- Durasi & easing:
  - `rdp-fade_in`/`rdp-fade_out` + `rdp-slide_in_left/right`/`rdp-slide_out_left/right` — React Day Picker (kalender), bukan baris §8A.
  - `show`, `slideDown`, `spin`, `shopify-rotator`, `acceleratedCheckoutLoadingSkeleton` — durasi tidak dipetakan ke baris §8A.
  - Duration classes: 150/200/300/500ms. Default transition .15s. Transisi tercatat: .15s/.2s/.3s, opacity .35s linear, `content-visibility .3s allow-discrete, opacity .3s, block-size .3s`. Easing tersering: ease 27×, ease-in-out 9×, linear 7×, ease-out 5×, cubic-bezier(.4,0,.2,1) 3×.
- Layout & mobile: breakpoint @media 640/767/768/1023/1024/1490/1920px. Radius: `var(--radius-xl)` (10×), 0 (9×), 100% (3×). Font-size tersering .875em (12×), `var(--text-base)` (5×), `var(--text-2xl)` (5×). Class `sm:`/`md:`/`lg:` ada. `prefers-reduced-motion` 1 aturan.
- Yang BELUM TERAMATI: durasi tiap baris §8A (rotasi top bar digerakkan JS — tidak ada nilai CSS-nya; gambar produk scroll, pop-up, size selector/Add to bag juga tanpa nilai CSS yang terpetakan). §8A tetap "tidak tercatat" semua.

# INSTRUKSI BUILD

Bangun situs HANYA dari spesifikasi di atas, sebagai HTML + CSS + JS dalam satu file (index.html). Homepage + halaman produk Snake Plant sebagai view terpisah dengan navigasi yang berfungsi (klik "Snake Plant" di hero / kartu membuka view produk). Homepage: top bar hitam ("BLACK FRIDAY...20% OFF EVERYTHING TODAY" — berganti otomatis ke "FREE STANDARD DELIVERY OVER £50"), header krem / off-white (nav "Plants", "Pots", "Gifts", "Accessories", "Sale", "Christmas" dropdown + logo tengah "L E A F E N V Y" + "Login" / Search / Cart "Cart (0 items)"), hero split (kiri foto placeholder snake plant tinggi hijau di pot terang + badge terracotta + "Snake Plant" + "From £7.20" + "Shop now"; kanan "Plants, made easy." + body + tombol "Shop plants"), "Trending plants" / "Shop trending plants" (4 kartu: Kentia Palm "From £22.40" (dulu "From £28" dicoret), Fiddle-Leaf Fig "£12.80" (dulu "£16"), ZZ Plant "From £8" (dulu "From £10"), Monstera "£11.20" (dulu "£14")), "Shop plants" (3 tile: Plants / Pots / Gifts), band hijau gelap "Why plants from Pebble Craft Lab?" (4 poin), "Featured collection" — "Trending plants", popup "Get 20% Off Your Order" (muncul saat scroll, bisa ditutup "Decline offer"), footer / newsletter hijau gelap ("Get the dirt. Subscribe to our newsletter for exclusive content & offers." + field "Enter your email" + "Subscribe" + kolom Company / Support / Follow Us + "© 2026 Pebble Craft Lab. A Beards & Daisies Brand."). Halaman produk Snake Plant: foto besar kiri (snake plant daun tegak bertepi kuning di pot abu-abu di bangku kayu usang, tangga di latar) + thumbnail kedua; detail kanan ("Snake Plant" / "£9.60 £12" + "Size" radio "30-40cm" terpilih / "60-70cm" / "80-90cm" + "Add a perfectly fitting pot" ("Nursery Pot" "£0.00" terpilih / "Oyster Earthenware 14cm" "£12.80" / "Graphite Earthenware 14cm" "£12.80" / tile "View All") + "Add to bag" + banner "Free standard delivery on orders over £50" + "About this plant" terbuka (paragraf lengkap + "Decorative pot not included.") + seksi tertutup "Sizes" / "Delivery information" / "Happiness guarantee" + heading "You may also like" — isi "You may also like" TIDAK tercatat, jangan dikarang). Foto/gambar berhak cipta diganti blok placeholder berwarna deskriptif dan dicatat sebagai perbedaan di laporan verifikasi. Warna di build memakai nama warna CSS deskriptif (bukan kode hex karangan) dan font memakai keluarga generik (serif / sans-serif). Durasi transisi di build adalah nilai placeholder karena tidak tercatat di observasi — catat di laporan verifikasi.

# BATASAN YANG JUJUR

- SEMUA harga di replika adalah GBP (£) dari tampilan live — angka IDR dari katalog HANYA traceability, tidak dipakai, tidak dikonversi.
- Produk katalog-saja (Peace Lily, Boston Fern, Spider Plant, Prayer Plant, Bird of Paradise, Rubber Plant) TIDAK ditambahkan ke replika.
- Isi "You may also like" di halaman produk tidak tercatat — build tidak mengarangnya.
- Thumbnail kedua halaman produk masih loading ("pending") saat capture pertama.
- Isi dropdown nav tidak dibuka — build tidak menebaknya.
- Alur size selector, "Add to bag", "Add a perfectly fitting pot", "View All", "Subscribe", heading footer collapsible, Search, "Login", Cart tidak diklik — build tidak menebaknya.
- Foto/gambar berhak cipta tidak disalin mentah — replika ini untuk belajar.
- Perilaku mobile/tablet yang tidak teramati ditulis "not verified", bukan ditebak.
