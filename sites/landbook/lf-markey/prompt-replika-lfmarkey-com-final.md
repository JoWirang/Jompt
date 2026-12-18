# Prompt Replika 1:1 — Rivulet Ceramics Craft (rivuletceramicscraft.example)

Replika situs Rivulet Ceramics Craft (gabungan No. 301) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Rivulet Ceramics Craft (rivuletceramicscraft.example)

- Nomor gabungan: 301 (DPS-500 #101)
- Sumber: Landbook
- Jenis: E-commerce / Fashion
- URL: https://rivuletceramicscraft.example
- Diobservasi live: Jumat 27 November 2026, sekitar 18:48–19:01 Asia/Riyadh (batch 21). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Rivulet Ceramics Craft (ditulis "L.F.Rivulet Ceramics Craft" di header).
- Deskripsi: toko fashion; halaman kedua menampilkan koleksi womens dengan harga dalam euro.
- Bahasa tampilan: Inggris. Mata uang tampilan: euro (harga €73,95–€305,95 terlihat di halaman New In).

## 2. Peta Situs

- Homepage: https://rivuletceramicscraft.example
- Halaman kedua yang dibuka: Womens New In — https://rivuletceramicscraft.example
- Navigasi header, baris atas: "SHOP" / "ABOUT" / "STORE" / "WISHLIST".
- Navigasi header, baris kedua: "CART" / "ACCOUNT" / "SAUDI ARABIA" / "SEARCH".
- Menu kiri homepage: "WOMENS –" / "VIEW ALL" / "NEW IN" / "CLOTHING +" / "ACCESSORIES +" / "SALE +" / "HOMEWARE" / "GIFT VOUCHER".

## 3. Header & Navigasi

- Bar pengumuman di paling atas, verbatim: "PRICES NOW INCLUSIVE OF CUSTOMS CHARGES FOR OUR INTERNATIONAL CUSTOMERS".
- Header berupa grid dua baris — baris atas kuning mustard "SHOP" / "ABOUT" / "STORE" / "WISHLIST", baris kedua krem "CART" / "ACCOUNT" / "SAUDI ARABIA" / "SEARCH" — dengan logo matahari kecil dan "L.F.Rivulet Ceramics Craft" di kanan atas.
- Hover pada "SHOP", "ABOUT", "NEW IN", "SALE" (2× masing-masing): tidak ada dropdown dan tidak ada perubahan warna atau garis bawah yang terlihat pada kedua pass.

## 4. Hero

- Hero berupa dua foto berdampingan — seorang wanita memakai topi biru dan rompi rajut blok warna, dan seorang wanita memakai setelan biru terang dengan sepatu merah di dapur.
- Di bawah hero terdapat menu kiri: "WOMENS –" / "VIEW ALL" / "NEW IN" / "CLOTHING +" / "ACCESSORIES +" / "SALE +" / "HOMEWARE" / "GIFT VOUCHER".

## 5. Bagian Homepage

- "FOLLOW US ON INSTAGRAM" / "@rivuletceramicscraft" (ubin gambar).
- Tidak ada bagian lain yang tercatat di luar yang tertulis di atas; urutan dan isi lengkap bagian lain tidak terverifikasi.

## 6. Produk

- Halaman kedua Womens New In: "SORT: FEATURED", "FILTER", 50 produk.
- Item pertama, verbatim:
  - "L.F.Rivulet Ceramics Craft SOLD OUT TOBIN VEST CHOC MUSTARD"
  - "L.F.Rivulet Ceramics Craft €268,95 DOMINIC BOILERSUIT DARK OLIVE"
  - "L.F.Rivulet Ceramics Craft €183,95 MASON TROUSER COBALT"
- Contoh harga lain: "€73,95 CHECK BEANIE BRICK", "€305,95 DIXON KNIT JUMPER BRICK CHECK". Rentang harga yang terlihat: €73,95–€305,95.
- Ukuran ditampilkan sebagai "4 / 6 / 8 / 10 / 12" atau "XS / S / M / L / XL".
- Hover pada ubin produk (mis. DOMINIC BOILERSUIT): foto berubah dari foto model menjadi foto produk datar. Ini adalah perubahan keadaan saat hover (state), bukan animasi gerak.

## 7. Footer

- "Subscribe to our newsletter for our latest products, news, special sales and events." dengan checkbox "Womenswear" dan "Instore Events" serta kolom "Enter your email address" (tidak dipakai).
- "WE'D LOVE TO HEAR FROM YOU!" / "Please drop us an email to" / "hello@rivuletceramicscraft.example" / ". We aim to respond within 48 hours."

## 8. Animasi & Interaksi

- Tidak ada animasi yang terverifikasi di situs ini — situs jujur statis.
- Foto hero yang tampak buram lalu tajam saat kembali ke atas halaman adalah efek pemuatan gambar, bukan gerakan.
- Pop-up newsletter muncul saat scroll kembali ke atas; pembukaannya tanpa gerak geser/pudar yang teramati.
- Ganti foto produk saat hover terjadi seketika tanpa gerak yang teramati — dicatat sebagai keadaan hover, bukan animasi.
- Hover pada tautan header tidak menimbulkan perubahan apa pun.
- Foto yang memuat bertahap (kosong lalu tajam) adalah efek pemuatan, bukan gerakan.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Foto hero, buram lalu tajam | Kembali ke atas homepage setelah scroll | BELUM TERAMATI (efek pemuatan gambar, bukan gerakan) | tidak tercatat |
| 2 | Pop-up newsletter muncul, halaman redup di belakangnya | Scroll kembali ke atas setelah mencapai bawah | BELUM TERAMATI (muncul tanpa gerak geser/pudar yang teramati) | tidak tercatat |
| 3 | Ganti foto produk (foto model ke foto produk datar, mis. DOMINIC BOILERSUIT) | Hover pada ubin produk, halaman New In, 2× | BELUM TERAMATI (perubahan keadaan hover, tanpa gerakan) | tidak tercatat |
| 4 | Tautan header SHOP / ABOUT / NEW IN / SALE | Hover 2× masing-masing, header homepage | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |
| 5 | Foto memuat bertahap (kosong lalu tajam) | Muat halaman / scroll | BELUM TERAMATI (efek pemuatan, bukan gerakan) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar: kuning mustard, krem/putih pucat, dan hitam. Huruf: huruf kapital biasa, kecil, dengan spasi lebar.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Womens New In

- URL: https://rivuletceramicscraft.example
- "SORT: FEATURED", "FILTER", 50 produk.
- Item pertama, verbatim:
  - "L.F.Rivulet Ceramics Craft SOLD OUT TOBIN VEST CHOC MUSTARD"
  - "L.F.Rivulet Ceramics Craft €268,95 DOMINIC BOILERSUIT DARK OLIVE"
  - "L.F.Rivulet Ceramics Craft €183,95 MASON TROUSER COBALT"
- Contoh lain: "€73,95 CHECK BEANIE BRICK", "€305,95 DIXON KNIT JUMPER BRICK CHECK".
- Ukuran: "4 / 6 / 8 / 10 / 12" atau "XS / S / M / L / XL".

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Semua foto hero dan foto produk direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Pemilih negara (muncul saat muat ulang): "SAUDI ARABIA" / "ENGLISH" / "Shop now" — masuk lewat "Shop now" dengan nilai yang sudah dipilih. Pemilih ini TIDAK direplika sebagai elemen aktif di build.
- Pop-up newsletter (muncul saat scroll kembali ke atas): "Receive 10% off your first purchase, news, special sales and events." — ditutup dengan tombol X-nya. Pop-up ini TIDAK direplika di build.
- Tidak ada banner cookie yang muncul kapan pun selama observasi.
- Foto hero dan foto produk tampil sebagai placeholder berlabel pada build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://rivuletceramicscraft.example — dicek terminal 27 Nov 2026, homepage 563.259 byte, CSS 6 file, total 224.162 karakter.
- Font: `font-family` tersering di gabungan CSS: Plus Jakarta Sans, sans-serif (theme.css + Judge.me), geosanslightregular (@font-face di theme.css, 2x), Arial, Baskerville, monospace, JudgemeIcons / JudgemeStar (ikon Judge.me), FontAwesome. Nama file font `*_Variable*.woff2`: tidak tercatat (tidak ada `.woff2` di homepage maupun CSS).
- Warna token: `--ds-...` / `--v0-...` / `--default-transition-duration`: tidak tercatat. Hex tersering (gabungan): #000 (54x), #fff (33x), #eee (29x), #ffc039 (12x — kuning latar homepage, `body.template-index{background-color:#ffc039}` di theme.css), #ccc, #ddd, #333333, #555, #f6f6f6, #fef9ee.
- Prompt box / elemen utama: `style="..."` ada 244x di homepage, 0 di antaranya mengandung `transition`. H1: tidak tercatat (0x `<h1>`, 0x `<h2>` di homepage). Class container Tailwind (`max-w-[...]`, `grid-cols-*`, `px-*`, `text-*`): tidak tercatat — situs ini bukan Tailwind.
- Durasi & easing:
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi transform / opacity umum | .3s | tidak tercatat | theme.css (3x tiap pola) |
  | Transisi elemen geser (.2s top / transform / left / right) | .2s | tidak tercatat | theme.css (2x tiap pola) |
  | Transisi header (headroom unpinned) | .3s | ease | theme.css |
  | `.animate-in` opacity | .5s | tidak tercatat | theme.css |
  | `background-color` umum | .3s | tidak tercatat | theme.css |
  | `pulsate` | 1s | ease-out, infinite | theme.css, @keyframes `pulsate` |
  | `swiper-preloader-spin` | 1s | steps(12,end), infinite | theme.css |
  | `shopify-rotator` / `shopify-dash` | 1.4s | linear / ease-in-out, infinite | accelerated-checkout CSS (Shopify, bukan tema) |
  | `acceleratedCheckoutLoadingSkeleton` | 4s | tidak tercatat | accelerated-checkout CSS (durasi default var) |
  | `jdgm-spin` | 0.8s | linear, infinite | shopify_v2.css Judge.me |
  | Easing tersering (gabungan) | — | ease 27x, linear 35x, ease-out 11x, ease-in 3x, ease-in-out 3x; cubic-bezier(0.17, 0.67, 0.83, 0.67) 2x | gabungan 6 file CSS |
- Layout & mobile: breakpoint `@media (min-width: …)` tersering: 750px (46x), 768px (10x), 576px (5x), 992px (5x); `(max-width: …)`: 767px (6x), 991px (3x), 749px (2x). `border-radius` tersering: 50% (13x), 0 (10x), 10px (2x). `font-size` tersering: 16px (13x), 10px (10x), 12px/14px (9x), 48px (4x). Class HP/tablet/desktop (`px-4` vs `md:px-6`, `grid-cols-1` vs `md:2` vs `lg:3`): tidak tercatat (bukan Tailwind).
- Yang BELUM TERAMATI: nilai durasi/easing elemen hero/produk spesifik (hanya pola umum theme.css yang tercatat di atas); token warna kustom lain (situs memakai hex langsung); tidak ada H1 di homepage mentah (judul kemungkinan di-render sebagai gambar/teks non-H1 atau via JS).

---

## GENERATION PROMPT

Bangun replika 1:1 situs Rivulet Ceramics Craft sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan homepage desktop (bar pengumuman, header dua baris kuning mustard dan krem, hero dua foto sebagai placeholder berlabel, menu kiri, bagian Instagram, footer newsletter dengan checkbox "Womenswear" dan "Instore Events" serta kolom email) dan halaman kedua Womens New In sebagai view terpisah dalam file yang sama (tautan navigasi memakai `data-dead`). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Semua foto berupa panel placeholder berlabel. Situs ini jujur statis — tidak ada animasi gerak di build (ganti foto produk saat hover adalah perubahan keadaan seketika, bukan animasi). Jangan replika pop-up newsletter atau pemilih negara. Jangan tambah elemen yang tidak ada di spesifikasi. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
