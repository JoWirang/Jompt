# Laporan Beda — Solstice Works 37 (solsticeworks37.example)

- Nomor gabungan: 492 (DPS-500 #292), SiteInspire.
- Sumber: laporan inspeksi batch 59 (observasi live 28 Nov 2026, PARSIAL) + inspeksi terminal batch 59.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video).

## Yang direplika

1. Hero layar penuh: placeholder video berlabel (tangan menyiapkan pizza), logo besar "Solstice Works 37" script merah, menu hamburger kiri atas, tombol merah "ORDER DELIVERY" kanan atas.
2. Bar tombol bawah hero: "ORDER FROZEN", "BOOK A TABLE" (hitam), "ORDER CATERING", dan "PAUSE VIDEO" di kanan bawah — tombol "PAUSE VIDEO" mengganti label menjadi "PLAY VIDEO" dan sebaliknya saat diklik.
3. Section hitam berisi copy menu verbatim: "Solstice Works 37 menu embodies a diverse collection of seasonally focused dishes, from wood-fired Neapolitan- inspired pizzas to house-cured meats, handmade pasta, seasonal seafood and vegetable dishes, and equally ambitious desserts."
4. Section "CATERING & DELIVERY": heading, tombol "ORDER CATERING" dan "ORDER DELIVERY", area abu-abu besar kiri sebagai placeholder berlabel, dan kelima alamat lokasi verbatim (Culver City, Bushwick, Domino Park, MSG, Nashville (Urban Cowboy)).

## Yang tidak direplika / berbeda

1. Video hero adalah placeholder berlabel, bukan video asli yang bermain (§8A No. 1 Terverifikasi sebagai video bermain, durasi tidak tercatat — video tidak punya durasi CSS).
2. Observasi PARSIAL: load kedua, halaman kedua, dan footer TIDAK teramati — tidak dibangun, tidak dikarang; build berakhir setelah section catering & delivery.
3. Modal cookie-consent TIDAK dibangun — teksnya hanya ada di §12 spec ("Hi there!", "We're the cookies", dst.).
4. Isi menu hamburger tidak teramati — tombol hamburger tidak berfungsi di build.
5. Slider/marquee "What's On" (Splide) TIDAK dibangun — hanya diketahui dari kode situs, tidak teramati di browser. Splide `speed: 0.25` adalah satuan Splide, BUKAN detik, dan tidak pernah ditulis sebagai nilai durasi di mana pun.
6. Nilai transisi terminal (tombol/menu .2s–.6s, panah slider .3s, kartu flip .3s ease, garis bawah footer .3s ease) tidak dipakai di build maupun §8A karena gerakannya tidak diamati browser.
7. Durasi animasi: §8A 1/1 terverifikasi (No. 1: tidak tercatat).
8. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
