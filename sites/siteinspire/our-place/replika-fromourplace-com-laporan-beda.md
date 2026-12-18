# Laporan Beda — Nori Pantry House (noripantryhouse.example)

- **URL:** https://noripantryhouse.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** replika-fromourplace-com-spesifikasi.md + prompt-replika-fromourplace-com-final.md + index.html

## Tabel beda

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Area hero tampil ABU-ABU POLOS di kedua load — tidak ada foto/video hero yang terlihat di screenshot | Latar abu-abu polos dengan teks hero putih | Tidak ada — replika mengikuti yang teramati | — |
| 2 | Homepage | Announcement bar | Carousel 3 slide (isi slide ke-3 tidak tercatat) | Hanya 2 slide yang diketahui ("🔥 BLACK FRIDAY: Up to 45% off Sitewide*" dan "SALE: Wonder Oven® Pro Set $565 ($700 value)†") | Tidak ada — isi slide ke-3 tidak tercatat, jangan dikarang | — |
| 3 | Homepage | Announcement bar | Durasi / interval rotasi otomatis tidak tercatat | Interval rotasi di build adalah nilai placeholder (5 detik) | Tidak ada — durasi asli tidak tercatat | — |
| 4 | Homepage | Grid produk "Black Friday — Sets for Holidays" | Foto tiap produk (8 produk) | Blok placeholder berwarna berlabel nama produk | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 5 | Homepage | Grid produk | Pemetaan badge "SALE | 40% OFF" / "SALE | 45% OFF" / "SALE | 25% OFF" ke tiap produk tidak tercatat | Badge tidak ditampilkan per produk di build | Tidak ada — pemetaan tidak tercatat, jangan ditebak | — |
| 6 | Homepage | "Shop Your Favorites" | Foto tiap produk bestseller (7 nama) | Hanya nama produk sebagai pill | Tambah foto asli berlisensi bila tersedia | Rendah |
| 7 | Homepage | Tile kategori / "Made for a Season of Feasts" / "Wonder Oven" / "Meet Our Community" / founder | Foto asli tiap seksi | Blok / teks saja tanpa foto | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 8 | Produk | Gambar utama | Set 5 pcs silver dengan handle/tutup emas di latar hitam | Blok placeholder hitam dengan deskripsi teks | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 9 | Produk | "PRODUCT DETAILS" | Butir pertama TERPOTONG di "professional-grade performance and e…" | Ditampilkan apa adanya (terpotong) | Tidak ada — jangan dilengkapi | — |
| 10 | Produk | "FAQs" | 10 pertanyaan, jawaban tidak tercapture | Hanya 10 pertanyaan, tanpa jawaban | Tidak ada — jawaban tidak tercapture, jangan diisi | — |
| 11 | Produk | "See how we compare" | Tabel cek/silang Titanium Pro vs Standard Stainless Steel (isi baris tidak tercapture) | Hanya header kolom, tanpa baris | Tidak ada — isi baris tidak tercapture, jangan dikarang | — |
| 12 | Semua | Header / footer | Warna dan font asli (tidak ada kode hex / nama font yang dipublikasikan) | Warna memakai nama warna CSS deskriptif; font memakai keluarga generik serif / sans-serif | Tidak ada — hex / nama font tidak dipublikasikan | — |

## Yang sudah sama

- Announcement bar: slide 1 "🔥 BLACK FRIDAY: Up to 45% off Sitewide*", slide produk "SALE: Wonder Oven® Pro Set $565 ($700 value)†", link "Get $20" / "Rewards" / "Stores" / "Support", tombol "Go to last slide" / "Next slide".
- Header putih: logo serif tengah "Nori Pantry House", nav "BLACK FRIDAY" (merah-cokelat) + "COOKWARE" / "BAKEWARE" / "APPLIANCES" / "TABLEWARE" / "KITCHEN TOOLS" / "GIFTS" (dropdown), ikon Search / Account / Cart.
- Hero: "Get $50 Off the Titanium Pro Cookware Set+" + tombol "SHOP THE SET — $599" / "DISCOVER OUR TITANIUM PRO" + teks kecil "BLACK FRIDAY UP TO 45% OFF SITEWIDE*" / "Black Friday Sale on Now — ends 11/30".
- Popup: "GET $20 OFF YOUR FIRST ORDER OF $125+" + teks + field "Email Address" + "CLAIM MY $20" + "No, thanks" (muncul setelah scroll).
- Cookie banner: teks lengkap + "Accept All Cookies" / "Reject All" / "Cookie Settings" (tidak diterima).
- "Cook, Bake, Gather — Shop Black Friday Deals": 5 tile kategori.
- "Black Friday" — "Sets for Holidays": 8 produk dengan nama + deskripsi + harga sekarang/asli + rating.
- "Shop Your Favorites" — "Our Bestsellers": 7 nama produk.
- "The Good Stuff — Learn More" — "No Coating. No PFAS. No BS."; "Made for a Season of Feasts" (2 kemunculan); "Wonder Oven" — "Wonder Oven & Wonder Oven Pro" — "6-in-1 air fryer + toaster oven"; "Meet Our Community — Over 1.5 Million Happy Cooks"; "Why We Make It" — "Made to Be Better"; "Meet Our Founder — Shiza Shahid" + kutipan + link; "Our Promise" — "Clean & Safe" / "No PFAS, No PTFE, No Lead, No Cadmium"; "Shop with Purpose" — "Our Commitment to Food Justice"; "Our Favorites" — "Shop All Kitchenware".
- Newsletter footer: "Stay in the Loop — Sign up for 10% off your first order*" + field email + "JOIN US" + "Terms & Conditions".
- Footer: kolom Shop (8) / Help (6) / Company (8) / Connect (5 sosial) + "© 2025 Nori Pantry House" + link legal + SALE TERMS lengkap.
- Halaman produk Titanium Pro Cookware Set+: breadcrumb, badge "$398 SET SAVINGS", "▶ PLAY VIDEO", heading + "(8 piece)" + "(4.6) 6,212 Aggregated Reviews*" + "$599 ($997 Value)*" + badge "BLACK FRIDAY SALE" + "Color: Chrome/Gold" + 3 swatch + "ADD TO CART" + Klarna + footnote + "What's Included" (5 item) + "PRODUCT DETAILS" (4 butir) + "SPECS" + 4 seksi + "For Real-Life Cooking" (3 poin) + "See how we compare" + "FAQs" (10 pertanyaan) + "Pairs Well With" (2 produk, $39/$49 "SALE | 20% OFF").
- KONFLIK dicatat apa adanya: hero "$50 Off" vs SALE TERMS yang mengecualikan Titanium Pro Cookware Set+ — kedua versi ada di build.

## Yang BELUM TERAMATI

- Isi slide announcement bar ke-3 — tidak tercatat.
- Pemetaan badge "SALE | 40% OFF" / "SALE | 45% OFF" / "SALE | 25% OFF" ke tiap produk — tidak tercatat.
- Jawaban 10 pertanyaan "FAQs" halaman produk — tidak tercapture.
- Isi baris tabel "See how we compare" — tidak tercapture.
- Isi dropdown kategori — tidak dibuka.
- Alur carousel produk ("Previous" / "Next"), pemilih warna/varian, "ADD TO CART", "CLAIM MY $20", cookie banner, Search, Account, Cart — tidak diklik.
- Durasi / easing semua animasi — tidak tercatat.
- Lebar maksimum, padding sisi, radius sudut — tidak tercatat.
- Perilaku tablet / mobile — not verified.
