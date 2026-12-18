# SPESIFIKASI REPLIKA — Arunika Collective

- URL: https://arunikacollective.example (termbuat sebagai https://arunikacollective.example)
- JENIS SITUS: Toko online / e-commerce (fashion mewah & bridal)
- Tanggal observasi: 27 Nov 2026 (06:30–06:33 UTC)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Arunika Collective
- URL: https://arunikacollective.example — redirect ke https://arunikacollective.example (www ditambahkan)
- Judul tab homepage: "Arunika Collective | Ready-to-Wear & Accessories"
- Bahasa: Inggris seluruhnya. Tidak ada pemilih bahasa.
- Jenis: e-commerce fashion mewah & bridal (ready-to-wear, aksesori, bridal).

## §2. PETA SITUS

- Banyak halaman (homepage + halaman 404 bermerek dan 404 polos; halaman produk / kategori TIDAK dibuka saat observasi).
- / (homepage) — termuat.
- /pricing — 404 bermerek (satu template bersama /about, /blog, /careers).
- /about — 404 bermerek (identik dengan /pricing).
- /blog — 404 bermerek (identik dengan /pricing).
- /careers — 404 bermerek (identik dengan /pricing).
- /contact — 404 BERBEDA, polos (tanpa header/footer).
- TIDAK ADA satu pun dari kelima path yang redirect.
- CATATAN PENTING: harga-harga katalog dari API paralel (mis. Crystal Leaves Embroidered Gown $23,990.00, Mosaic Crystal Embroidered Gown $17,790.00 / sale $8,895.00, Arunika Collective EDT $109.00, Bella Blanca EDP $114.00) BUKAN bukti visual dan TIDAK dibangun sebagai konten. Hanya 4 produk SHOP SALE dan 3 produk SHOP THE LOOK dari homepage live yang dibangun.

## §3. DESAIN GLOBAL

- Latar: putih (#FFFFFF); hero foto full-bleed.
- Teks: hitam (#111111 perkiraan); header putih di atas hero, hitam setelah scroll.
- Font: serif elegan untuk logo script "Arunika Collective"; sans-serif untuk teks isi dan label; huruf kapital untuk heading section.
- Layout: container lebar dengan section full-bleed untuk hero; grid produk 4 kolom.
- Harga di situs tampil literal "$X,XXX.00 USD" (mis. "$6,290.00 USD"). Di BUILD harga ditulis deskriptif "US dollar" sesuai keputusan Jo 26 Nov 2026 (contoh: "$6,290.00 US dollars"); literal aslinya dicatat di §12 dan laporan beda.

## §4. HEADER / NAVIGASI

- Di atas header ada announcement bar tipis: "Complimentary shipping on all US Ground orders".
- Header transparan di atas foto hero, teks putih, logo script putih "Arunika Collective" di tengah.
- Kiri: "Sale", "Ready-to-Wear", "Accessories", "Discover".
- Kanan: "Search", "Customer Care", "Sign In", "Bag".
- Perilaku saat scroll: header tetap terlihat di atas (sticky / fixed) dengan latar putih dan teks hitam; announcement bar scroll keluar dan tidak lagi terlihat. Header tidak hilang saat scroll.

## §5. HOMEPAGE — HERO

- H1 halaman adalah tautan logo: "Arunika Collective - homepage".
- Visual hero: foto full-bleed model di kanan memakai jaket dan celana floral putih, memegang tas floral cokelat, dengan latar pagar hijau dan jalan bata.
- Teks di bawah foto (di page): "SHOP THE FALL 2026 SALE", heading (H2) "UP TO 50% OFF", dan tautan "Shop Now". Tidak ada tombol hero lain.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero (di atas).
2. "SHOP SALE" (H2) + tautan "Shop all" — 4 produk, semua "Blush Multi", tombol ukuran 00–16 di bawah tiap produk (ketersediaan bervariasi per ukuran).
3. Tiga tautan kategori, tanpa heading: "SIGNATURE STYLES", "HANDBAGS", "DAY SHOP".
4. "SHOP THE LOOK" (H2) carousel — "Slide 1 of 3", "Look 01 / 03", panah "prev" / "next".
5. "INTRODUCING" dengan heading (H1) "THE PRE-SPRING 2027 COLLECTION" + tautan "Shop Now", di atas foto koleksi.
6. Tiga kolom: "CUSTOMER CARE", "APPOINTMENTS", "BRIDAL SERVICES".
7. "SUBSCRIBE TO OUR NEWSLETTER" — field "Email address*", tombol "Subscribe", checkbox persetujuan.
8. Footer (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- SHOP SALE (harga literal di situs — di build ditulis deskriptif "US dollar"):
  - Mixed Botanical Off-Shoulder Dress — Regular price "$6,290.00 USD", Sale price "$3,145.00 USD"
  - Mixed Botanical Faille Sleeveless Gown — Regular price "$7,990.00 USD", Sale price "$3,995.00 USD"
  - Mixed Botanical Cotton Poplin Collared Dress — Regular price "$3,690.00 USD", Sale price "$1,845.00 USD"
  - Mixed Botanical Cotton Poplin Draped Dress — Regular price "$3,490.00 USD", Sale price "$1,745.00 USD"
  - Semua produk "Blush Multi", tombol ukuran 00–16 (ketersediaan bervariasi per ukuran).
- SHOP THE LOOK (slide 1 saja): copy dimulai "Optimism and energy define Arunika Collective’s Pre-Spring 2027 collection. A soft palette of sage, b…" — TERPOTONG di page text; kelanjutan TIDAK terlihat dan TIDAK dibangun. Tiga produk TANPA harga: "Off Shoulder Draped Detail Georgette Caftan", "The Strawberry Minaudière", "Iris Printed Saffiano O Pochette".
- INTRODUCING: H1 "THE PRE-SPRING 2027 COLLECTION", tautan "Shop Now", di atas foto koleksi.
- Tiga kolom: "CUSTOMER CARE" — "Our Client Services team is available to assist with online orders, returns, and other enquiries." ("Learn More"); "APPOINTMENTS" — "Connect with an in-house stylist for a shopping experience tailored for you." ("Request an Appointment"); "BRIDAL SERVICES" — "Say "I do" to our bespoke bridal services, available by appointment only." ("Learn More").
- Newsletter: "SUBSCRIBE TO OUR NEWSLETTER" — field "Email address*", tombol "Subscribe", checkbox: "By submitting your email above, you consent and agree to receive recurring promotional and personalized marketing emails from us. You may unsubscribe at any time. To learn more, please see our Privacy & Terms."
- Statistik: TIDAK ADA. Tidak ada statistik, jumlah, atau persentase selain "UP TO 50% OFF".

## §8. SUBPAGE

### /pricing, /about, /blog, /careers — SATU 404 bermerek bersama

- URL tetap https://arunikacollective.example (dst.), judul tab "404 Not Found".
- Halaman bermerek: H1 "PAGE NOT FOUND", "404", tombol "Go To Homepage", dengan header normal, newsletter, dan footer.
- Keempat path menampilkan halaman yang identik.

### /contact — 404 BERBEDA, polos

- URL tetap https://arunikacollective.example judul tab "404 Not Found".
- TIDAK ADA header, newsletter, atau footer situs. Teks: "Something went wrong." (dengan segitiga peringatan), "What happened?" / "404 Not Found", "What can I do?" / "Return to the previous page." Diobservasi ulang di tab yang sama dan hasilnya sama.

## §9. FOOTER (homepage; identik di halaman 404 bermerek)

- "SUBSCRIBE TO OUR NEWSLETTER" (di atas footer).
- "Contact Us" — "Email Us", "Call Us", "Request an Appointment", "Find A Store".
- "Customer Care" — "Client Services", "Returns & Exchanges", "Shipping", "Personal Shopping", "Bridal Services", "Payment & Financing", "International Orders".
- "Follow Us" — "Instagram", "YouTube", "TikTok", "Threads", "X", "Pinterest", "LinkedIn".
- "Legal" — "Terms Of Use", "Site Accessibility", "Harmonized Notice", "Privacy Policy", "Exercising Your Privacy Rights", "Do Not Sell/Share My Information", "Cookie Settings".
- "Shipping to: United States (USD $)" — literal di situs; di build ditulis deskriptif "United States (US dollar $)".
- Logo script "Arunika Collective" sangat besar.
- "© 2026 Arunika Collective. All rights reserved".
- TIDAK ADA alamat email, nomor telepon, atau alamat jalan yang ditampilkan di footer.

## §10. KOMPONEN & INTERAKSI

- Header: sticky / fixed; transparan (teks putih) di atas hero → putih (teks hitam) setelah scroll; announcement bar scroll keluar.
- Carousel "SHOP THE LOOK": "Slide 1 of 3", "Look 01 / 03", panah prev / next — hanya slide 1 terverifikasi; autoplay TIDAK terverifikasi.
- Tombol ukuran produk 00–16 di bawah tiap produk SHOP SALE (ketersediaan bervariasi).
- Form newsletter: field email + tombol Subscribe + checkbox persetujuan (tidak diuji).
- Loader: TIDAK ADA. Dialog cookie: TIDAK ADA. Video autoplay: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header transparan menjadi putih saat scroll | Scroll | Header transparan teks putih di atas hero, lalu latar putih teks hitam saat scroll; announcement bar scroll keluar dari viewport | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar scroll keluar | Scroll | Bar "Complimentary shipping on all US Ground orders" tidak lagi terlihat setelah scroll | Tidak ditiming | Terverifikasi |
| 3 | Carousel "SHOP THE LOOK" | Klik | Carousel "Slide 1 of 3" / "Look 01 / 03" dengan panah prev / next; hanya slide 1 terverifikasi; slide 2–3 TIDAK dibuka; autoplay TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 4 | Menu navigasi (Sale / Ready-to-Wear / Accessories / Discover) | Klik | Menu TIDAK dibuka; isi dropdown TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Form newsletter "Subscribe" | Isi | Field "Email address*" + tombol "Subscribe" + checkbox persetujuan tampil; TIDAK ADA yang diisi / dikirim | Tidak ditiming | BELUM terverifikasi |
| 6 | Section terungkap saat scroll | Scroll | Section-section terungkap saat scroll ke bawah; tidak ada animasi spesifik yang terukur | Tidak ditiming | BELUM terverifikasi |
| 7 | Tautan "Shop Now" / "Shop all" / kategori | Klik | TIDAK diklik; halaman tujuan TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner | Load | Tidak ada loader, spinner, atau splash screen di load pertama maupun reload homepage dan kelima path | Tidak ada | TIDAK ada |
| 9 | Dialog cookie | Load | Tidak ada cookie dialog atau banner di screenshot maupun page text di halaman mana pun | Tidak ada | TIDAK ada |
| 10 | Video autoplay | Otomatis | Tidak ada video autoplay atau gerakan carousel yang teramati di stills | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: "Shop Now", "Shop all", tautan kategori, carousel prev / next, "Learn More" / "Request an Appointment", newsletter Subscribe — TIDAK ADA yang diklik / diisi.
- Halaman 404 bermerek: tombol "Go To Homepage" — TIDAK diklik.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Harga di situs tampil literal "$X,XXX.00 USD" (mis. "$6,290.00 USD" / "$3,145.00 USD"). Di BUILD ditulis deskriptif "US dollar" (contoh: "$6,290.00 US dollars") sesuai keputusan Jo 26 Nov 2026; literal aslinya dicatat di sini dan di laporan beda. Literal "USD $" di footer "Shipping to: United States (USD $)" juga ditulis deskriptif di build.
- Harga katalog API paralel (Crystal Leaves $23,990.00, Mosaic $17,790.00 / sale $8,895.00, Arunika Collective EDT $109.00, Bella Blanca EDP $114.00, dst.) BUKAN bukti visual — TIDAK dibangun. Hanya harga 4 produk SHOP SALE yang cocok antara katalog dan halaman live yang dipakai.
- Paragraf "SHOP THE LOOK" terpotong di page text ("…sage, b…") — kelanjutan TIDAK terlihat.
- Slide carousel 2–3, menu dropdown, halaman produk, dan semua tautan footer — TIDAK diklik; isi / tujuan TIDAK terverifikasi.
- Apakah carousel auto-play dan timing loader — TIDAK teramati.
- TIDAK ADA statistik, alamat email, nomor telepon, atau alamat pos yang terlihat — ketidakhadiran ini adalah temuan, bukan kelalaian.
- Tampilan mobile / tablet TIDAK terverifikasi.
