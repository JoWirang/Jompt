# SPESIFIKASI REPLIKA — Tidewater Goods Plus

- URL: https://tidewatergoodsplus.example
- Jenis situs: E-commerce furnitur outdoor premium (bean bag, hammock, sun lounger, daybed), Kestrel Coast
- Tanggal observasi: 27 Nov 2026 (06:13–06:19 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll perlahan dari atas ke bawah; kelima path dibuka di tab terpisah — observasi visual live desktop oleh pengamat via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Tidewater Goods Plus
- URL: https://tidewatergoodsplus.example
- Jenis situs: E-commerce furnitur outdoor premium — bean bag, hammock, sun lounger, daybed (Handcrafted on the Kestrel Coast)
- Tanggal observasi: 27 Nov 2026 (06:13–06:19 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /about redirect ke /pages/about dan termuat. /pricing, /blog, /careers 404 dengan template bermerek yang sama. /contact 404 dengan halaman error BERBEDA, tidak bermerek.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 bermerek ("PAGE NOT FOUND") |
| About | /about | Redirect ke /pages/about, termuat penuh |
| Blog | /blog | 404 bermerek (template sama; situs menyebut artikelnya "Journals") |
| Contact | /contact | 404 TIDAK bermerek ("Something went wrong.") |
| Careers | /careers | 404 bermerek (template sama) |

- TIDAK ADA loader/spinner yang jelas teramati. Saat load pertama maupun setelah reload tunggal, area hero pertama menunjukkan layar polos beige-abu-abu dengan hanya tulisan samar "Relaxation" di kiri bawah, lalu teks hero muncul — durasi TIDAK ditiming.
- TIDAK ADA dialog cookie yang muncul di mana pun di homepage atau halaman lain yang dikunjungi.
- Mata uang hanya ditampilkan sebagai "$"; pemilih situs adalah "United States: $" / "Global: $" — tulis "$" saja di kartu produk, TANPA kode mata uang tiga huruf di build.

## §3. PALET WARNA

- Latar cream/off-white hangat (#F5EFE6 perkiraan), teks sans-serif hitam (#111111)
- Gradien hero beige-ke-abu-abu gelap (#D8CFC2 → #8A8578 perkiraan); aksen oranye terbakar (#C25E2E perkiraan) pada bean bag; hitam untuk tombol

## §4. TIPOGRAFI

- Heading: sans-serif besar ringan ("Relaxation Perfect.", "DESIGNED TO ENDURE", "Live Slow.")
- Nav dan label: sans-serif uppercase kecil; harga: sans-serif sedang

## §5. LAYOUT UMUM

- White space lebar; section lebar penuh; kartu produk 3 kolom; footer dengan area newsletter besar.
- Header TIDAK persistently fixed: menghilang saat scrolling ke bawah dan muncul kembali saat scrolling kembali ke atas (teramati sekali).
- Newsletter flyout abu-abu fixed kanan bawah (~500 px) muncul setelah scrolling sekitar tiga tinggi viewport dan tetap fixed selama sisa scroll homepage, menutupi bagian kanan section.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Bar pengumuman → header → hero (gradien + headline) → category selector → "DESIGNED TO ENDURE" / "MADE FOR LIFE" (4 gambar berlabel) → carousel dua panel (1/2, 2/2) → "Live Slow." (filter + 3 kartu produk) → brand story (tab OUR STORY/OUR PROCESS/OUR MATERIALS) → Testimonials → "RECENT JOURNALS" (2 kartu) → Photogram "@tidewatergoodsplus.living" (6 foto) → footer (newsletter "Tidewater Goods Plus NEWS AND UPDATES" + blok Customer Service + baris bawah) + flyout newsletter fixed.
- About (about.html): Statement dua kolom → foto full-bleed hammock → 4 tab (METICULOUSLY CRAFTED aktif) → blok "MADE WITH CARE / Handcrafted on the Kestrel Coast" → footer.
- 404 (404.html): "PAGE NOT FOUND" + "Sorry, we couldn't find that page." + "CONTINUE SHOPPING" + 3 tile kategori + header/footer.
- Contact-404 (contact-404.html): Halaman putih polos + segitiga peringatan kuning + "Something went wrong." + "What happened?" + "404 Not Found" + "What can I do?" + "Return to the previous page." — TIDAK ADA header/footer/branding.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Bar pengumuman tengah atas: "Handcrafted on the Kestrel Coast with 5-year warranty".
- Header: logo huruf kecil "Tidewater Goods Plus" di kiri (teks saja); nav tengah-kiri "Shop", "About", "Material Library"; sisi kanan "United States: $" (dropdown) + "Trade" + 4 ikon (search, wishlist/bookmark, account, cart bag — teks saja) (tidak diklik). Teks header putih di atas hero dan hitam di atas cream di tempat lain.
- Hero: headline "Relaxation Perfect." dalam tipe sangat besar, subheadline "Furniture designed for a more horizontal way of life.", tombol pill "SHOP THE RANGE" di kiri bawah (tidak diklik). PENTING: TIDAK ADA foto hero atau orang yang terlihat dalam tampilan yang ditangkap — latar hero hanya tampil sebagai gradien datar beige-ke-abu-abu gelap (video/gambar latar mungkin tidak ter-render dalam capture browser ini; isinya TIDAK ditebak) — replika pakai panel gradien beige-ke-abu-abu gelap berlabel, BUKAN video.
- Category selector: foto besar di kiri — wanita bersweater rajut putih duduk di bean bag oranye terbakar dengan latar panel kayu gelap, memegang mug di bawah sinar matahari (panel berlabel), dengan tiga thumbnail vertikal kecil di tepi kanan foto; sisi kanan daftar "Bean Bags" (aktif, hitam dengan dash), "Hammocks", "Sun Loungers", "Outdoor lounge chairs", "Daybeds" dalam abu-abu; teks dimulai "Our range of luxury bean bags brings the tried-and-tested comfort and versatility of the traditional…" (TERPOTONG — jangan karang lengkapnya); tombol "SHOP BEAN BAGS" (tidak diklik).
- "DESIGNED TO ENDURE" / "MADE FOR LIFE": statement besar "A thoughtfully crafted range that balances comfort, considered design and enduring quality, created…" (TERPOTONG — jangan karang lengkapnya). Empat gambar di bawah (panel berlabel), diberi label (urutan halaman) "Inviting Pause", "Impeccably Crafted", "Made to Endure", "Designed to Delight": wanita bersweater putih dengan mug; close-up kain tenun abu-abu dan lengan kayu; lipatan kain bouclé abu-abu; wanita bertopi jerami di tepi kolam menuangkan air. Label hanya sebagian terbaca di screenshot.
- Carousel dua panel ("1 / 2" dan "2 / 2"): "NEW COLLECTION / Dreamy" — "The Laze daybed offers uncompromised resilience and generous proportions for resort-style lounging a…" (TERPOTONG) dengan tombol "PRE ORDER NOW" (foto: wanita bergaun hitam di daybed putih berbingkai kayu di deck tepi air — panel berlabel); "SCULPTURAL COMFORT / Free-standing" — "Designed for slower moments. Softly structured, considered in every detail, and crafted to endure th…" (TERPOTONG) dengan tombol "EXPLORE HAMMOCKS & STANDS" (tidak diklik).
- "Live Slow.": pill filter "ALL" (aktif), "BEAN BAGS", "HAMMOCKS", "LOUNGERS & DAYBEDS", "SIDE TABLES". Tiga kartu produk, harga persis: "Free-standing hammock - single", "TAJ COLLECTION", "ORSINI BY MORUM®", "$4,990"; "Bean bag - XL", "KYOTO COLLECTION", "GROUNDED BY JAMES DUNMORE®", "$885"; "Outdoor lounge chair" (ditandai "NEW"), "SOLACE COLLECTION", "ORSINI BY MORUM®", "$3,695". Foto produk di atas teks dan hanya sebagian terlihat pada posisi scroll yang ditangkap (panel berlabel).
- Brand story: tab kiri "OUR STORY" (aktif), "OUR PROCESS", "OUR MATERIALS" (tidak diklik). Teks "Our Story" dimulai "Tidewater Goods Plus was founded on a belief in slower living and the pleasure of pause. We design furniture that invites you to slow down…", tombol "READ MORE" (tidak diklik). "Our Process" dimulai "From first sketch to final stitch, each Tidewater Goods Plus piece follows a considered journey of design, testing, and refinement… to be enjoyed for years." "Our Materials" dimulai "We work exclusively with premium, commercial-grade materials chosen for comfort, durability, and refined style…", tombol "EXPLORE MATERIALS" (tidak diklik). Foto di kanan: wanita berbaring di lounger putih berbingkai kayu dengan tirai; contoh kain berlabel "Tidewater Goods Plus" di atas meja kayu (panel berlabel).
- Testimonials: heading "Testimonials", slide terlihat "HAVEN GUIDE" — "Relaxed luxury, redefined. Designed for those who appreciate understated luxury.", dengan panah "Previous slide" / "Next slide" (tidak diklik). Tiga slide lain ada di struktur halaman: "TRADE OF HOME" ("A stylish family of plush, weather-resistant furnishings."), "DESIGNOAT" ("Tidewater Goods Plus's products elevate the outdoors."), "SKY CABIN" ("A testament to quality and design, seamlessly combining functionality with an aesthetic that exudes…" — TERPOTONG). Gambar slide testimoni tidak ter-decode dalam satu tampilan yang ditangkap.
- "RECENT JOURNALS": dua kartu — "Sisters Sanctuary — A Space for Stillness" ("Read article"; foto eksterior rumah modern dengan rumput saat senja — panel berlabel) dan "Earthy Tones — A Tidewater Goods Plus Colour Story" ("Read article"; close-up tangan di atas bean bag cokelat di samping majalah — panel berlabel), plus tombol pill "VIEW ALL" (tidak diklik).
- Photogram: "Stay inspired" / "@tidewatergoodsplus.living", strip enam foto (hammock di rumput saat matahari terbenam, kaki mencelupkan air, hammock putih dengan latar gelap, wanita di lounger putih, dan dua foto gaya hidup lain yang sebagian tertutup flyout — panel berlabel).
- Newsletter flyout (BUKAN dialog cookie): setelah scrolling sekitar tiga tinggi viewport, dialog abu-abu fixed muncul di kanan bawah dan tetap fixed selama sisa scroll homepage, menutupi sekitar 500 px kanan. Isinya "Join us & receive $50 off.", "Be the first to know about new designs, exclusive releases, and inspiration for relaxed living.", "Plus, you'll receive $50 off your first purchase* — just our way of saying welcome.", "*Minimum order $500", field "Email", tombol hitam "RECEIVE $75 OFF" (perhatikan ketidakcocokan $50/$75 — tulis persis apa adanya), dan close "×" di kanan atas. DIBIARKAN tidak disentuh.
- Footer: area newsletter "Tidewater Goods Plus NEWS AND UPDATES" dengan field besar "Your email*" dan tombol "Subscribe" (TIDAK diisi — tampilkan field non-fungsional), ditampilkan sebagai slide "1/2"; slide "2/2" (dalam struktur halaman) adalah "Compendium for Slow Living" dengan field "First Name*" dan "Email*" dan tombol "SUBSCRIBE" ("Sign up for the Compendium, an infrequent monthly newsletter with anecdotes, inspiration and the occ…" — TERPOTONG). Blok footer yang terlihat: "Customer Service" — "hello@tidewatergoodsplus.example", "1800 000 2710"; "Made to Order. Delivered Promptly." — "Delivered within 2-3 weeks"; "Satisfaction Gaurantee" [dieja demikian di situs — tulis persis] — "Return within 30 days for a full refund". Baris bawah: "© 2026, Tidewater Goods Plus. All rights reserved. Do not sell or share my personal information." plus "Privacy Policy", "Terms & Conditions", "Site by Q/B" (tidak diklik). Kolom "LEARN MORE" (About us, Material Library, Journals, Photogram, FAQs, Trade Registration) dan kolom "SUPPORT" (Shipping, Warranty, Returns, Product Care, Contact Us, Account login) ada di struktur halaman tetapi TIDAK terbaca jelas dalam screenshot bawah yang ditangkap — posisi visualnya TIDAK terverifikasi (lihat §12). TIDAK ADA alamat pos/fisik yang terlihat di mana pun di homepage — JANGAN karang alamat.
- About: TIDAK ADA heading judul halaman yang terlihat; dibuka dengan statement dua kolom: "At Tidewater Goods Plus we believe in the pleasure of slowness. In carving out time to restore." / "At Tidewater Goods Plus we design to encourage a more horizontal life. A slower way of life." / "Where you can sit back and feel that everything — in this very moment — is perfect." / "From form and angle to texture and poise, we design for ultimate comfort." / "Selecting materials to weather the sea, sun and seasons, we meticulously craft Tidewater Goods Plus pieces to endure" / "Every detail is considered." / "All that's left is for you to ease in, and enjoy." Lalu foto full-bleed wanita berbaring dengan mata tertutup di hammock free-standing (A-frame kayu, kain abu-abu) di lapangan rumput kering (panel berlabel). Empat tab: "METICULOUSLY CRAFTED", "MADE TO ENDURE", "DESIGNED TO DELIGHT", "CONSCIOUS CHOICES" (tidak diklik); panel pertama "Meticulously Crafted" ("Every piece of Tidewater Goods Plus furniture is meticulously crafted in our Kestrel Coast workshop. From design to st…" — TERPOTONG) dengan foto hitam-putih tangan memegang spidol (panel berlabel); "Made to Endure" ("Tidewater Goods Plus is furniture you own for life. Our pieces are made to endure, with carefully selected materials…"), "Designed to Delight" dan "Conscious Choices" mengikuti dalam struktur halaman. Blok "MADE WITH CARE / Handcrafted on the Kestrel Coast" mengikuti ("All Tidewater Goods Plus pieces are proudly made on the Kestrel Coast, allowing for uncompromising quality, ethical produc…" — TERPOTONG). Footer yang sama. TIDAK ADA form selain newsletter footer.
- 404 bermerek: judul "404 Not Found – Tidewater Goods Plus"; heading "PAGE NOT FOUND"; teks "Sorry, we couldn't find that page."; tombol "CONTINUE SHOPPING" (tidak diklik); tiga tile kategori "Bean Bags" (wanita di bean bag abu-abu di dalam ruangan — panel berlabel), "Sun Loungers" (ottoman bundar di tepi kolam — panel berlabel), "Hammocks" (wanita di hammock putih di deck — panel berlabel); header/footer sama seperti homepage. TIDAK ADA form konten selain field email newsletter footer.
- Contact-404: judul "404 Not Found" (tanpa "– Tidewater Goods Plus"); halaman putih polos dengan segitiga peringatan kuning: "Something went wrong.", heading "What happened?", teks "404 Not Found", heading "What can I do?", tautan bullet "Return to the previous page." TIDAK ADA header Tidewater Goods Plus, footer, branding, konten atau form sama sekali.

## §8. FORMULIR

- Homepage/footer: field "Your email*" + tombol "Subscribe" (TIDAK diisi — tampilkan terlihat saja, non-fungsional); slide 2/2 "Compendium for Slow Living" dengan field "First Name*" dan "Email*" + tombol "SUBSCRIBE" (tidak diisi).
- Flyout newsletter: field "Email" + tombol hitam "RECEIVE $75 OFF" (tidak diisi — tampilkan terlihat saja, non-fungsional).
- TIDAK ADA form lain.

## §9. POPUP / OVERLAY

- Newsletter flyout abu-abu fixed kanan bawah (~500 px) muncul setelah scrolling ~3 viewport; DIBIARKAN tidak disentuh; menutupi bagian kanan section, journals, strip Photogram dan footer.
- TIDAK ADA dialog cookie di mana pun.

## §10. PERILAKU / INTERAKSI

- Header bersembunyi saat scroll-down dan muncul kembali saat scroll-up (teramati sekali).
- Teks hero muncul setelah state beige kosong saat load/reload (durasi TIDAK ditiming).
- Flyout newsletter muncul saat scroll (~3 viewport).
- TIDAK ADA gerakan lain yang terverifikasi, dan TIDAK ADA durasi animasi yang ditiming.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. /about redirect ke /pages/about. Situs menyebut artikelnya "Journals", bukan "Blog".
- Beberapa gambar di area carousel dilaporkan gagal load/decode dalam satu capture; area yang sama tampil di tampilan lain — kegagalan loading saat capture, BUKAN kerusakan permanen.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Konten media hero yang persis TIDAK terverifikasi (tidak ada foto yang ter-render; hanya gradien beige-ke-abu-abu gelap) — replika pakai panel gradien berlabel, BUKAN video; isinya TIDAK ditebak.
- Paragraf yang terpotong (category selector, statement "DESIGNED TO ENDURE", carousel, "Our Process"/"Our Materials", testimoni "SKY CABIN", "Compendium", panel About) dibangun terpotong + catatan; JANGAN karang lengkapnya.
- Kolom footer LEARN MORE dan SUPPORT ada di struktur halaman tetapi TIDAK terbaca jelas secara visual (tertutup flyout) — posisi visualnya TIDAK terverifikasi; replika cantumkan kedua kolom di sini saja + catatan.
- Gambar slide testimoni tidak ter-decode dalam satu tampilan yang ditangkap.
- Beberapa gambar carousel gagal load/decode dalam satu capture tetapi tampil di tampilan lain — kegagalan loading saat capture, BUKAN kerusakan permanen.
- Mismatch flyout: teks "$50 off" tetapi tombol "RECEIVE $75 OFF" — tulis persis apa adanya + catatan.
- Pemilih situs berbunyi "United States: $" / "Global: $" di situs asli — di build hanya ditulis "$" pada harga produk, TANPA kode mata uang tiga huruf.
- TIDAK ADA alamat pos/fisik yang terlihat — JANGAN karang alamat.
- TIDAK ADA dialog cookie — replika tidak menambahkan banner cookie.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Header bersembunyi saat scroll-down, muncul saat scroll-up | Scroll | Header menghilang saat scrolling ke bawah dan muncul kembali saat scrolling ke atas (teramati sekali) | Tidak ditiming | Terverifikasi |
| 2 | Teks hero muncul setelah state beige kosong | Load/reload | Area hero pertama polos beige-abu-abu dengan tulisan samar Relaxation, lalu teks hero muncul | Tidak ditiming | Terverifikasi |
| 3 | Flyout newsletter muncul saat scroll | Scroll (~3 viewport) | Dialog abu-abu fixed muncul di kanan bawah dan tetap fixed selama sisa scroll | Tidak ditiming | Terverifikasi |
| 4 | Carousel dua panel berganti (1/2, 2/2) | Klik panah | Panel tidak diganti saat observasi — klik dilarang | Tidak ditiming | BELUM terverifikasi |
| 5 | Tab brand story berganti (OUR STORY/OUR PROCESS/OUR MATERIALS) | Klik tab | Tab tidak dibuka saat observasi — klik dilarang | Tidak ditiming | BELUM terverifikasi |
| 6 | Tab About berganti (4 tab) | Klik tab | Tab tidak dibuka saat observasi — klik dilarang | Tidak ditiming | BELUM terverifikasi |
| 7 | Slide testimoni berganti | Klik panah Previous/Next | Slide tidak diganti saat observasi — klik dilarang | Tidak ditiming | BELUM terverifikasi |
| 8 | Efek hover (kartu produk/tombol) | Hover | Tidak diuji — hovering/klik dilarang saat observasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner | Load halaman | Tidak ada loader/spinner yang jelas teramati | Tidak ada | TIDAK ada |
| 10 | Video autoplay di hero | Load halaman | Tidak ada video hero yang ter-render; hanya gradien datar | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.