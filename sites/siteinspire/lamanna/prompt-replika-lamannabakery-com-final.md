# Prompt Replika 1:1 — Kopi Senja 92 (kopisenja92.example)

Replika situs Kopi Senja 92 (gabungan No. 456, DPS-500 #256) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). PERHATIAN: headline hero "HOME OF THE BIG [terpotong]" JANGAN dilengkapi — kaki "BIG" terpotong lipatan viewport dan itulah yang dibangun. H1 di HTML mentah ("Toronto's famous Italian Kopi Senja 92 & pizzeria") BERBEDA dari headline browser — pakai headline browser, H1 mentah hanya di §12. Halaman kedua adalah situs pemesanan Kopi Senja 92 EKSTERNAL — didokumentasikan di §9, TIDAK dibangun. DILARANG mengisi durasi 3s pada ticker "TAKE A SLICE": browser tidak melihat gerakan apa pun, jadi ticker dibangun statis (meski CSS mengukur marquee 3s — lihat INSPEKSI TERMINAL).

---

# Spesifikasi Replika 1:1 — Kopi Senja 92 (kopisenja92.example)

- Nomor gabungan: 456 (DPS-500 #256)
- Sumber: SiteInspire
- Jenis: Situs Kopi Senja 92 & pizzeria Italia keluarga — Toronto. Satu halaman panjang + satu halaman pemesanan eksternal.
- URL yang diminta: https://kopisenja92.example
- Diobservasi live: 28 November 2026, ~00:53–01:03 Asia/Riyadh (batch 52, Environment 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2×, scroll naik-turun dan reload, satu halaman kedua dibuka (ORDER ONLINE).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- Hero oranye-merah terang memenuhi layar, teks kuning pucat raksasa tebal condensed.
- Terlihat: "HOME OF THE" / "BIG [terpotong]" (kaki huruf "BIG" terpotong lipatan viewport).
- Bar kuning di atas, teks hitam kecil.
- Tidak ada gambar makanan yang terlihat di hero dalam screenshot.

## §2 Navigasi

- Header: "Kopi Senja 92", "SHOP MERCH", "ORDER ONLINE", "LOCATIONS", "CATERING", "ABOUT US", "BLOG", "CONTACT".

## §3 Body — Homepage, Sesuai Urutan Screenshot

- "TORONTO'S HOME OF THE BIGGEST & BE[terpotong]"
- "BIGGEST & BEST BAKED GOODS"
- "Our Story"
- "We are a family owned Kopi Senja 92 and we specialize in Italian pastries and cakes. Our mission is to provide the best Italian pastries and cakes to our customers."
- "Featured On"
- "food network", "COSMOPOLITAN", "BT", "People", "Cityline"
- "The Hall Of [terpotong]"
- "Online menu"
- "Choose from an assortment of our most popular items from lasagna, pizza, lobster tails, cannoli, gelato, Sfoglia, and so much more...."
- "VIEW MENU"
- "TAKE A SLICE" (berulang sebagai ticker)
- "Catering"
- "Catering & private events"
- "LEARN MORE"
- "Merch"
- "Shop our merch and support your favourite local Kopi Senja 92!"
- "SHOP MERCH"

## §4 Tombol / Tautan

- "ORDER ONLINE" (header, membuka tab baru), "SHOP MERCH", "VIEW MENU" dalam starburst, "LEARN MORE", "SHOP MERCH".
- Hover "ORDER ONLINE" dan "SHOP MERCH" 2× tidak menghasilkan perubahan warna atau garis bawah yang terlihat di screenshot.

## §5 Produk / Harga

- Tidak ada harga yang terlihat di homepage.
- Grid produk "Hall of Fame" terlihat judulnya saja ("The Hall Of [terpotong]") — nama produk individual tidak terlihat di screenshot.
- Daftar item menu hanya sebagai kalimat: "Choose from an assortment of our most popular items from lasagna, pizza, lobster tails, cannoli, gelato, Sfoglia, and so much more...."

## §6 Warna / Tipografi (Kata-Kata Saja)

- Oranye-merah terang, kuning pucat, hitam, putih, dan krem.
- Tipe display condensed berat yang sangat besar untuk hero; sans tebal yang lebih kecil untuk nav dan judul seksi; script gaya tulisan tangan untuk beberapa label.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet ada di section INSPEKSI TERMINAL pada prompt final (described, no hex published di teks deskriptif ini).

## §7 Struktur

- Bar header kuning: logo kiri, nav tengah, "ORDER ONLINE" kanan.
- Hero raksasa; teks intro dengan foto makanan; strip logo pers; grid produk "Hall of Fame"; seksi "Online menu" kuning; seksi dua kolom "Catering" / "Merch"; footer.
- Halaman panjang — sekitar delapan kali tinggi viewport.

## §8 Animasi — Umum

- Kedua load tampil langsung dan identik; hero sudah berada di tempatnya.
- Seksi-seksi muncul saat scroll mencapai mereka, tanpa transisi terukur.

### §8A — Status Terverifikasi / BELUM (1/4)

1. Trigger: load. Elemen: seluruh halaman / hero. Efek: tidak ada fade atau gerakan yang teramati antara kedua load; hero sudah berada di tempatnya. Durasi: tidak tercatat. Status: BELUM.
2. Trigger: scroll. Elemen: seksi-seksi halaman. Efek: seksi muncul saat scroll mencapai mereka, tanpa transisi terukur. Durasi: tidak tercatat. Status: BELUM.
3. Trigger: scroll (ke posisi End). Elemen: nomor telepon footer. Efek: ukuran/posisi berubah antar posisi scroll, dari baris footer kecil menjadi overlay diagonal raksasa. Durasi: tidak tercatat. Status: TERVERIFIKASI.
4. Trigger: — (ticker statis). Elemen: ticker "TAKE A SLICE". Efek: tidak ada gerakan yang teramati antar screenshot berurutan. Durasi: tidak tercatat. Status: BELUM.

## §9 Halaman Kedua — Pemesanan Kopi Senja 92 (EKSTERNAL)

- URL: https://kopisenja92.example — dibuka dari "ORDER ONLINE" di tab baru. Judul: "Kopi Senja 92 – powered by Kopi Senja 92".
- Halaman ini adalah situs pemesanan Kopi Senja 92 EKSTERNAL — didokumentasikan, TIDAK dibangun.
- Terlihat: banner atas hitam dengan lingkaran putih kosong (gambar banner/logo masih pending, belum termuat di screenshot); halaman putih, daftar abu-abu.
- "Locations", "Order", "Cart", "How It Works", "Delivery", "Pick-Up", "Catering", "Merch", "Find your closest location", "Kopi Senja 92 - Scarborough - Main Street", "View the Menu", "About Us", "Contact Us".

## §10 Footer

- Hitam, dengan wordmark "Kopi Senja 92" besar warna tan, ikon sosial, "6758 Kingston Rd, Toronto, Ontario M1B1G8 Canada" dan "© 2022 by Kopi Senja 92."
- Di posisi End (paling bawah), nomor raksasa "416•287•2020" terbaring diagonal melintasi footer, menutupi dan mengaburkan baris alamat, sehingga keduanya sebagian tidak terbaca di screenshot itu; di posisi scroll sebelumnya alamat terbaca.

## §11 Loading / Error

- Kedua load tampil langsung dan identik.
- Cacat: di paling bawah (tombol End) nomor raksasa "416•287•2020" diagonal menutupi baris alamat (lihat §10).
- Scroll ke bawah dalam langkah satu halaman sempat melompat kembali ke seksi sebelumnya sekali, mengisyaratkan reposisi sticky/parallax.
- Tidak ada halaman error, tidak ada login wall.
- Kontradiksi internal (dicatat dua arah, tidak direkonsiliasi): headline hero di browser adalah "HOME OF THE BIG [terpotong]", sedangkan H1 di HTML mentah berbunyi "Toronto's famous Italian Kopi Senja 92 & pizzeria" (lihat §12). Build memakai headline browser; H1 mentah hanya dicatat di §12.

## §12 Cookie / Login / Formulir — dan Catatan Page Data

- Tidak ada banner cookie yang terlihat di kedua load homepage maupun di halaman Ambassador.
- Tidak ada prompt login. Tidak ada formulir yang diisi. Tidak ada banner cookie yang diklik.
- H1 di HTML mentah (page data, BUKAN teks terlihat di browser): "Toronto's famous Italian Kopi Senja 92 & pizzeria" — hanya dicatat di sini, TIDAK dibangun; headline yang dibangun adalah headline browser "HOME OF THE BIG [terpotong]" (§1).
- Teks "TAKE A SLICE" di ticker tidak ada di HTML mentah — teks ticker berupa background-image SVG repeat-x (lihat INSPEKSI TERMINAL pada prompt final); bukan bukti fabrikasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~02:05–02:15 WIB (27 Nov ~23:05–23:15 +03): curl homepage (User-Agent browser biasa, follow redirect, timeout 25 detik), download CSS, bedah dengan `python3`. Laporan observasi browser yang dipakai sebagai rujukan: `laporan-inspeksi-batch-52-dps.md`.

- URL final: https://kopisenja92.example (tanpa redirect). HTTP status: 200. Ukuran homepage: 291.330 byte.
- File CSS yang berhasil didownload: 3 file (tidak ada `<link rel="stylesheet">` di HTML mentah — referensi CSS ditemukan di dalam script/inline style, dimuat via JS Semplice):
  - `wp-content/themes/semplice5/assets/css/frontend.min.css` — 200, 218.089 byte
  - `wp-content/themes/semplice5/style.css` — 200, 1.201 byte
  - `wp-includes/js/mediaelement/mediaelementplayer-legacy.min.css` — 200, 11.256 byte
  - Plus 12 blok `<style>` inline di homepage (142.924 karakter) dan 178 atribut `style="` (menurut hitungan awal; 90 atribut `style="` terhitung pada pola spasi — angka pastinya antara 90–178 tergantung pola; yang pasti: inline style sangat banyak, khas Semplice).
- Stack terdeteksi dari HTML mentah: WordPress + tema Semplice 5.0.4, GSAP TweenMax 1.18.0, jQuery 3.7.1.
- Durasi (transition/animation, kemunculan terbanyak): 2s (180×), 3s (102×), 15s (20×), 1s (18×), 5s (11×), 0.3s (10×), 50s/35s/55s (8× masing-masing), 333ms (8×), 4s (6×), 25s (6×), 10s (6×), 0.2s (4×), 0.1s (4×), 1.75s (4×), 0.05s (1×). Transisi umum: `all .2s linear` (72×), `all .3s ease` (36×), `opacity .3s ease` (8×), `opacity 333ms cubic-bezier(.4,0,.22,1)` (3×), `transform 0.3s cubic-bezier(0.4, 0.2, 0.05, 1)` (3×).
- Easing/cubic-bezier: `cubic-bezier(.42, 0, .58, 1)` (8×), `cubic-bezier(.4,0,.22,1)` (5×), `cubic-bezier(0.4, 0.2, 0.05, 1)` (3×), `cubic-bezier(.44,0,1,1)` (2×); kata kunci `linear` (125×), `ease` (89×).
- Keyframes: `marquee`, `coverZoom`, `donut-rotate`, `clockwise`, `spin`, `sliderPreloader`, `nprogress-spinner`, `a`, `b`.
  - Ticker: `marquee div { width: 500%; animation: marquee 3s linear infinite; }`, wadah `marquee { height: 50px; border: 1px solid #FF4100; overflow: hidden; }`. Teks ticker berupa background-image SVG repeat-x (`background-size: 300px`), bukan teks HTML — itulah sebabnya teks "TAKE A SLICE" tidak ada di HTML mentah.
  - PERINGATAN — nilai ticker 3s ini TIDAK dipakai di §8A maupun di build: browser tidak melihat gerakan apa pun pada ticker antar screenshot berurutan, jadi ticker dibangun statis dan durasi §8A.4 tetap "tidak tercatat".
- Nama font: `@font-face`: `nimbus-sans-extended-bold`, `nimbus-sans-extended-regular`, `obviously-condensed-semibold`, `ohno-blaze`, `rightgrotesk-spatialblack-webfont`. Deklarasi `font-family`: `"ohno-blaze", sans-serif` (3×), `"nimbus-sans-extended-regular", sans-serif` (3×), `"nimbus-sans-extended-bold", sans-serif` (2×), `Lora, Times, sans-serif` (2×), `'Open Sans', Arial, sans-serif` (beberapa×), `Inter, Arial, sans-serif` (1×).
- Token warna (hex, kemunculan terbanyak): `#ff4100` (207× — oranye-merah utama), `#000` (60×), `#fff` (42×), `#ffc700` (35× — kuning), `#e6e6e6` (13×), `#fdbeba` (9×), `#888` (8×), `#f5f5f5` (6×). RGB: `rgb(255, 65, 0)` (8×).
- Breakpoint (media query, px): 544 (64×), 768 (60×), 992 (29×), 1024 (10×), 1170 (8×), 991 (6×), 767 (3×), 600 (1×), 769 (1×), 1200 (1×).
- Radius: `border-radius: 2px` (9×), `50%` (7×), `0` (3×), `4px` (2×), `100%` (1×).
- Ukuran teks (font-size, kemunculan terbanyak): `.77778rem` (10×), `.88889rem` (9×), `1rem` (8×), `16px` (6×), `1.11111rem` (4×), `14px` (3×), `2.33333rem` (3×), `2rem` (3×), `1.55556rem` (3×), `18px` (2×), `24px` (2×).
- Inline style: banyak (atribut `style="` pada elemen konten Semplice, berisi font-size/line-height/color per breakpoint).
- H1: ADA di HTML mentah — teks "Toronto's famous Italian Kopi Senja 92 & pizzeria", tanpa class. Atribut inline: `font-size: 7.222rem; line-height: 5.556rem` (xl); responsif: lg `6.111rem` / `5.222rem`, md `5.000rem` / `4.111rem`, sm `4.556rem` / `4.222rem`, xs `2.444rem` / `2.111rem`. H1 ini BERBEDA dari headline browser (§1) dan hanya dicatat di §12 — TIDAK dibangun.
- Container/grid: class `container`, `container-fluid`, `row`, `content-wrapper`, `content-container`, `spacer-container`, `sgs-slide grid-width` (di HTML mentah).
- Durasi animasi §8A laporan (load / scroll reveal / footer phone scale / ticker): dari stylesheet, ticker terukur `marquee 3s linear infinite` — TIDAK dipakai karena browser tidak melihat gerakan; durasi load, scroll reveal, dan footer phone scale/slide TIDAK TERCATAT sebagai nilai per elemen di CSS yang dibedah (transisi generik `.2s–.3s` ada, tapi tidak terpetakan ke elemen-elemen itu). Durasi §8A.3 (footer phone, TERVERIFIKASI) tetap "tidak tercatat".
- Cross-check string: "Kopi Senja 92" DITEMUKAN — 2 baris di HTML mentah (nama file SVG `LAMANNA-lasagna.svg`, string `Kopi Senja 92`).
- Catatan: copy yang terlihat di browser (hero "HOME OF THE BIG…", "BIGGEST & BEST BAKED GOODS", "Our Story", ticker "TAKE A SLICE") TIDAK ada di HTML mentah — konten Semplice di-render via JS (wp-json). Bukan bukti fabrikasi; string khas tetap terverifikasi di HTML mentah.
- Status: TERINSPEKSI.
