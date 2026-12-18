# Prompt Final — Northbound 776 (#936, SiteInspire)

Replikakan situs Northbound 776 (https://northbound776.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Northbound 776 | Official Store | Bags, Clothing & Accessories". Judul tab kelima sub-halaman: "Sites-Jacquemus-Site".

## Halaman utama
- Header: logo "Northbound 776" (bukan H1); navigasi The Valérie Bag, New In - "Sapin", Bags, Women, Men, Gifts, Explore, Search, Account, favourites, Shopping cart.
- Hero: dua foto besar tanpa heading/teks (panel berlabel) — pria berbaju putih/celana hitam duduk di kursi (kiri), pria bersetelan hitam melompat (kanan).
- "Northbound 776 X MOON BOOT" — "The snow boots for the holiday season." + 4 produk dengan harga $ (Moon Boot Icon Low Northbound 776 $1,080.00; Moon Boot Icon Low Shearling Northbound 776 $1,180.00; Moon Boot Icon High Northbound 776 $1,235.00; Moon Boot Icon High Shearling Northbound 776 $1,350.00).
- "Women's Gifts" — "The timeless pieces that she'll never forget." + 4 produk (Le Bambino $1,210.00; Le Bambimou $1,210.00; Le Grand Bambino $1,465.00; Le Petit Bambino $1,055.00).
- "Men's Gifts" — "The timeless pieces that he'll never forget." + 4 produk (Le Card Holder $215.00; Le Card Holder Northbound 776 $225.00; Le Bambino Homme $1,135.00; Le Grand Bambino Homme $1,405.00).
- Service blocks (H3): "Book an appointment in store" ("Paris, London, New York, Los Angeles ..."); "Free shipping and returns" ("Free delivery and easy returns within 14 days."); "Secure payment" ("Visa, Mastercard, Paypal, Apple pay, American express, Klarna"); "Need help? Contact us" (jam Mon–Fri 10:00–21:00 CET, Sat 10:00–18:00 CET).
- Newsletter: hanya fragmen teramati ("Subscribe to receive all the information by email on our latest collections, our products, our fashi…") + catatan terpotong.
- Footer (H3): Legal, FAQ, Company, Follow; tautan Contact form, Track an order, Register a return, Call, Email (tanpa alamat/nomor); "Country: United States (US dollar)"; Languages; "© Northbound 776 2026".
- Cookie banner (panel, bawah, tidak didismiss): teks persis (lihat spesifikasi) + tombol "REFUSE ALL", "ACCEPT ALL COOKIES" + tautan "View our partners".
- TIDAK ADA H1/H2 di homepage. TIDAK ADA kontak footer atau testimoni.

## Sub-halaman
- Kelima sub-halaman menampilkan konten "Page not available" yang sama. "Page not available" adalah TEKS BIASA, bukan heading — JANGAN buat H1/H2 di halaman mana pun; satu-satunya heading adalah H3 footer. Teks: "There are no results for your search "nul", do not hesitate to contact our customer service by email or by phone." Lalu "Need help? Contact us", jam bantuan, tautan "Call"/"Email", tombol "BACK TO HOMEPAGE". Footer sub-halaman: "Country :Metropolitan France (EUR)". Cookie banner sama.
- /pricing: dialog lokalisasi ("Bonjour, You are visiting northbound776.example from a different country. Would you like to update your localization?" + "UNITED STATES"/"FRANCE"/"Choose another country") + baris "Most viewed items" samar.
- /about, /blog: "Page not available" yang sama + baris produk samar di bawah.
- /contact, /careers: "Page not available" yang sama, tanpa baris produk; area di bawah "BACK TO HOMEPAGE" sebagian besar putih kosong.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — TIDAK ADA halaman Northbound 776 yang punya H1 (homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- TIDAK ADA token "USD" di HTML/CSS/JS — "Country: United States (USD)" situs ditulis deskriptif "Country: United States (US dollar)".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound776.example — dicek terminal 28 Nov 2026, curl mengembalikan halaman maintenance 11.330 byte ("Site en cours de maintenance"), bukan homepage live.
- Font: tidak tercatat (halaman maintenance, bukan homepage live).
- Durasi & easing: tidak tercatat (tidak ada CSS homepage live yang bisa diambil).
- Raw HTML: BELUM TERAMATI — halaman maintenance (0 video, 0 img, 0 h1, 0 iframe di halaman maintenance) BUKAN homepage live; jumlah mentah tidak dicatat.
- Yang BELUM TERAMATI: semua nilai CSS terukur (durasi, easing, font, warna token, layout) — terminal menyajikan halaman maintenance; §8A dari observasi browser.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie banner tetap di bawah + tidak didismiss | cookie banner tetap di bawah (teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | Konten homepage tampak sangat redup setelah scroll (fade) | tidak tercatat (fade teramati saat scroll, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 5 | 1 gambar pending saat scroll homepage (470 × 626 px) | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 6 | 2 gambar pending di /pricing, lalu 0 setelah dibaca ulang | tidak tercatat (pending lalu decoded) | tidak tercatat | Terverifikasi |
| 7 | Area kosong putih besar di bawah "BACK TO HOMEPAGE" (/contact, /careers) | tidak tercatat (area kosong, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 8 | Terminal menyajikan halaman maintenance | terminal diblokir (halaman maintenance, bukan homepage live) | tidak tercatat | BELUM TERAMATI |
| 9 | Tidak ada gerakan/animasi teramati (selain fade saat scroll) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 10 | Sub-halaman "Page not available" (bukan 404 browser) | tidak tercatat (status halaman, bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 3/20.
