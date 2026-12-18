# Spesifikasi — Northbound 776 (#936, SiteInspire)

- Situs: Northbound 776 — https://northbound776.example
- Redirect: homepage https://northbound776.example → https://northbound776.example kelima sub-halaman TIDAK redirect ke /en_us (tetap di https://northbound776.example dst.)
- Judul tab: homepage "Northbound 776 | Official Store | Bags, Clothing & Accessories"; kelima sub-halaman "Sites-Jacquemus-Site"
- H1 per halaman: homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 2 decoded saat load pertama, 8–12 decoded saat scroll, 1 pending (470 × 626 px); /pricing 2 pending (238 × 317 px) saat pertama dilihat lalu 0 pending; /contact dan /careers 0 decoded

## Inspeksi terminal
Terminal menyajikan halaman maintenance, bukan homepage live: curl https://northbound776.example mengembalikan 11.330 byte dengan judul "Site en cours de maintenance" (CSS failover saja: /failover/dwux-sf-15.5.css, /failover/error404.css, /failover/style.css). Raw HTML halaman maintenance: 0 `<video>`, 0 `<img>`, 0 `<h1>`, 0 `<iframe>`, 0× "USD" — BUKAN homepage live, jadi jumlah mentah TIDAK tercatat (BELUM TERAMATI). Tanpa bypass; §8A dari observasi browser.

## Halaman utama (index.html)
- Header: logo "Northbound 776" (bukan H1 — tidak ada H1 di homepage); navigasi "The Valérie Bag", "New In - "Sapin"", "Bags", "Women", "Men", "Gifts", "Explore", plus search, "Account", favourites, "Shopping cart".
- Hero: dua foto besar tanpa heading/teks — pria berbaju putih dan celana hitam duduk di kursi (kiri), pria bersetelan hitam melompat (kanan). Dibangun sebagai panel berlabel.
- "Northbound 776 X MOON BOOT" — "The snow boots for the holiday season." Produk: "Moon Boot Icon Low Northbound 776" $1,080.00; "Moon Boot Icon Low Shearling Northbound 776" $1,180.00; "Moon Boot Icon High Northbound 776" $1,235.00; "Moon Boot Icon High Shearling Northbound 776" $1,350.00.
- "Women's Gifts" — "The timeless pieces that she'll never forget." Produk: "Le Bambino" $1,210.00; "Le Bambimou" $1,210.00; "Le Grand Bambino" $1,465.00; "Le Petit Bambino" $1,055.00.
- "Men's Gifts" — "The timeless pieces that he'll never forget." Produk: "Le Card Holder" $215.00; "Le Card Holder Northbound 776" $225.00; "Le Bambino Homme" $1,135.00; "Le Grand Bambino Homme" $1,405.00.
- Service blocks (H3): "Book an appointment in store" ("Paris, London, New York, Los Angeles ..."); "Free shipping and returns" ("Free delivery and easy returns within 14 days."); "Secure payment" ("Visa, Mastercard, Paypal, Apple pay, American express, Klarna"); "Need help? Contact us" ("Monday to Friday from 10:00 to 21:00 CET." / "Saturday from 10:00 to 18:00 CET.").
- Newsletter: teks terpotong di tampilan ("Subscribe to receive all the information by email on our latest collections, our products, our fashi…") — hanya fragmen yang teramati yang dibangun, dengan catatan terpotong.
- Footer (H3): "Legal", "FAQ", "Company", "Follow"; tautan "Contact form", "Track an order", "Register a return", "Call", "Email" (tanpa alamat/nomor); "Country: United States (US dollar)" — literal situs "(USD)" ditulis deskriptif per aturan Jo; "Languages"; "© Northbound 776 2026".
- Cookie banner (bawah, tidak didismiss), teks persis: "Northbound 776 uses cookies, including third-party cookies, for functional purposes, statistical analysis, to measure and improve site performance, personalize your user experience, and provide you with targeted advertising content on social media and other third-party websites. You can express your choices by clicking “Accept All” or “Reject All”, and you can modify them at any time by clicking “Manage Cookies”, accessible from the footer of the website. To learn more, please refer to our Terms and Conditions and Privacy Policy." Tombol: "REFUSE ALL", "ACCEPT ALL COOKIES"; tautan "View our partners".
- TIDAK ADA H1/H2 di homepage. TIDAK ADA kontak footer (email, alamat pos, telepon). TIDAK ADA testimoni.
- Gerakan: konten tampak fade in/out saat scroll — setelah scroll dimulai, konten utama tampak sangat redup (hampir putih di atas putih) di setiap screenshot, meski teks ada di tampilan halaman dan 8–12 gambar decoded; konsisten dengan fade scroll-triggered yang tertangkap di tengah transisi. Durasi TIDAK diukur.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers (pricing.html, about.html, blog.html, contact.html, careers.html): semuanya live tetapi menampilkan konten "Page not available" yang sama. "Page not available" adalah TEKS BIASA, bukan heading — TIDAK ADA H1/H2 di halaman mana pun; satu-satunya heading adalah H3 footer yang sama seperti homepage. Teks: "There are no results for your search "nul", do not hesitate to contact our customer service by email or by phone." Lalu "Need help? Contact us", "Monday to Friday from 10:00 am to 1:00pm and from 2:00 to 9:00pm CET", "Saturdays from 10:00am to 1:00pm and from 2:00pm to 6:00 CET", tautan "Call" dan "Email", tombol "BACK TO HOMEPAGE". Footer sub-halaman: "Country :Metropolitan France (EUR)" (EUR ditulis apa adanya). Cookie banner sama.
- /pricing: dialog lokalisasi juga terbuka di atas dan dibiarkan: "Bonjour, You are visiting northbound776.example from a different country. Would you like to update your localization?" + "UNITED STATES", "FRANCE", "Choose another country". Baris "Most viewed items" samar di bawah pesan.
- /about, /blog: "Page not available" yang sama, dengan baris produk samar di bawah.
- /contact, /careers: "Page not available" yang sama, tanpa baris produk; 0 gambar decoded; area di bawah "BACK TO HOMEPAGE" sebagian besar putih kosong.
- TIDAK ADA konten pricing, about, blog, contact, atau careers yang live di URL langsung yang diminta.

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

## §12 Catatan lain
- Literal "USD" di footer homepage situs: "Country: United States (USD)" — dibangun deskriptif "Country: United States (US dollar)"; literal hanya di sini + laporan beda. TIDAK ADA token "USD" di HTML/CSS/JS build. Sub-halaman memakai "(EUR)" — ditulis apa adanya.
- Istilah pencarian di pesan "Page not available": screenshot menunjukkan "nul" (tampaknya terpotong); tampilan teks menampilkannya sebagai "null". Bentuk "nul" yang dibangun, sesuai screenshot; varian dicatat di sini.
- Terminal: halaman maintenance 11.330 byte ("Site en cours de maintenance") — jumlah mentah TIDAK tercatat; §8A dari browser.
- Homepage tampak redup setelah scroll (fade scroll-triggered, durasi tidak diukur) — dicatat di spesifikasi, bukan fakta timing terisi.
