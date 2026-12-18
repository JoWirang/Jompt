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
