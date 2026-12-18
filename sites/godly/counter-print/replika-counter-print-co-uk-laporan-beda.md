# Laporan Beda — Arunika West (gabungan No. 794)

Perbandingan antara situs asli (laporan inspeksi batch 119) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Announcement bar | "⚪️ Use BFCM26 at checkout to get 20% OFF Arunika West Books & Merch! ⚪️" (bar hitam, teks putih) | Dibangun apa adanya sebagai bar hitam statis | Tidak |
| 2 | Homepage | Hero offer | "Get 20% Off Counterprint Books & Merch Plus a Free A5 RISO Arunika West" + "This Black Friday to Cyber Monday receive 20% off on books and merch designed by Counterprint with the code BFCM26 at checkout." + "Offer ends midnight 30th November 2026 (GMT)." + tombol "View Items" | Dibangun apa adanya; foto poster diganti placeholder berlabel "INDIE BOOKSHOPS NOT BILLIONAIRES" + "counterprint books"; tombol "View Items" membuka view All Books | Tidak |
| 3 | Homepage | Tile koleksi | Buku spiral "Fedrigoni 365" dan sampul buku logo ("Animal logo", "Monogram logo", "Abstract logo", "Alphabet logo", sampul kuning "Alphabet logo", "Trademarks & Symbols Compiled by Arunika West", "ISBN: 978-0-9570816-6-6") | Dibangun sebagai dua tile placeholder berlabel dengan teks yang sama | Tidak |
| 4 | Homepage | Intro | "Counterprint is an independent publisher and online store specialising in design and visual culture. We produce and curate a unique selection of books from around the world." | Dibangun apa adanya | Tidak |
| 5 | Homepage | Grid "All Books" | 18 judul dengan harga GBP ("Logo Book Set" £70.00 GBP s.d. "Holiday Exotica" £27.00 GBP) | Dibangun apa adanya, 18 kartu dengan judul + harga | Tidak |
| 6 | Homepage | News | "Fedrigoni 365 – 2027" (November 19, 2026), "It's Not Hoarding if Your Shit is Cool – A4 Riso Arunika West" (October 30, 2026), "Shape Cards" (October 23, 2026), "We Love Our Customers Hats" (September 03, 2026); poster "IT'S NOT HOARDING IF YOUR SHIT IS COOL" dan topi "WE ❤ OUR CUSTOMERS"; pill "More News" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Grid "Counterprint Books" | 24 item dengan harga GBP ("Merch" £25.00 GBP s.d. "Actual Intelligence – A4 Riso Arunika West" £18.00 GBP) | Dibangun apa adanya, 24 kartu dengan judul + harga | Tidak |
| 8 | Homepage | Vouchers | "Arunika West Printed Vouchers", "From £10.00 GBP"; "Arunika West Digital Vouchers", "From £10.00 GBP" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Grid "Merch" | 12 item; "Read More Books Pennant", "Sold Out" (dengan badge "Sold Out" pada gambarnya); "Eye Badges", "From £7.00 GBP" | Dibangun apa adanya; "Read More Books Pennant" dengan badge "Sold Out" dan tanpa harga | Tidak |
| 10 | Homepage | Sample Sale | "Books within this section are being offered at a discounted rate as they contain a small defect.", "Browse Here" | Dibangun apa adanya; "Browse Here" membuka view All Books | Tidak |
| 11 | Homepage | Vinyl | 6 judul dengan harga GBP ("The Low Spark of High Heeled Boys" £21.00 GBP s.d. "Goo" £25.00 GBP) | Dibangun apa adanya, 6 kartu | Tidak |
| 12 | Homepage | Newsletter | "Sign up to our newsletter", "Receive special offers and a first look at new titles.", placeholder "email@arunikawest.com", tombol "Subscribe" (tidak ada yang diketik) | Dibangun apa adanya; form tidak mengirim (submit dicegah) | Tidak |
| 13 | Homepage | Footer | "Follow", "Twitter", "Pinterest", "Instagram", "About", "Contact", "Distribution", "Terms and Conditions", "News", "© 2026 Counterprint", "Powered by Shopify", "United Kingdom (GBP £)", logo pembayaran | Dibangun apa adanya; logo pembayaran tidak dibangun (hanya teks "United Kingdom (GBP £)") | Tidak |
| 14 | All Books | Halaman kedua | Filter "Availability" ("All, In stock 907, Out of stock 11"), "Price" ("£ 0 — £ 230"), "Sort by: Featured +", pagination "Page 1", "Page 2", "Page 3", "…", "Page 19", "Next page", 28 judul lanjutan termasuk "So You've Purchased a Simpsons Pamphlet Zine", "Sold Out" | Dibangun sebagai view kedua di file yang sama (klik "All Books" / "View Items" / "Browse Here"); "So You've Purchased a Simpsons Pamphlet Zine" dengan badge "Sold Out" | Tidak |
| 15 | Homepage | Hover | Hover judul Vinyl, "Subscribe", "About", "Instagram", harga produk, "Sort by: Featured", "Menu", "Search" — tidak ada perubahan terlihat | Tanpa perubahan saat hover (§8A r1 BELUM) | Tidak |
| 16 | Homepage | Animasi | Tidak ada animasi entrance, scroll, atau hover yang teramati | Tidak ada animasi yang dibangun (§8A r2 BELUM) | Tidak |
| 17 | Homepage | Cookie / pop-up | Tidak ada cookie banner atau modal yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto sampul buku/poster asli tidak bisa direplika — diganti placeholder berlabel dengan judul produk.
- Logo pembayaran di footer tidak dibangun — hanya teks yang dikutip.
- Hover dan animasi (§8A baris 1–2, BELUM): tidak ada perubahan terlihat — dibangun tanpa perubahan hover dan tanpa animasi; tidak ada nilai terminal karena situs diblokir terminal (HTTP 403 Cloudflare).
- Data katalog API (harga IDR) dikecualikan (§11): bukan sumber kutipan, tidak dipakai di build maupun dokumen; semua harga di build dalam GBP sesuai screenshot.
- Tidak ada cookie banner / pop-up (§12): tidak ada yang dibangun.
