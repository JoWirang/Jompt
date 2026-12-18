# Spesifikasi Replika 1:1 — cairnprovisionsgroup.example (cairnprovisionsgroup.example)

- Nomor gabungan: 380 (DPS-500 #180)
- Sumber: Godly
- Jenis: Marketplace e-commerce kurasi untuk fashion, seni, dan desain (fashion pria dan wanita, seni, lifestyle).
- URL: https://cairnprovisionsgroup.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 36). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada "Sellers" dan "All", dua pop-up ditutup hanya via tombol X/Close-nya dan panel Amanda ditutup via "Close assistant", satu halaman kedua dibuka (FAQ).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: cairnprovisionsgroup.example.
- Deskripsi: marketplace kurasi fashion, seni, dan desain — grid produk "New Arrivals", tiga bagian fitur, dan footer dengan section newsletter.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://cairnprovisionsgroup.example
- Halaman kedua yang dibuka: FAQ — https://cairnprovisionsgroup.example (lihat §10).
- Navigasi header: "Sellers", "All", "Design", "Art", "Womens", "Mens", "cairnprovisionsgroup.example NY"; kolom "Search", "Account", "Cart" di kanan.

## 3. Header & Navigasi

- Strip atas berwarna biru terang: "Download the app to get the full experience" (teks bergaris bawah).
- Header: logo "cairnprovisionsgroup.example" di kiri; "Sellers", "All", "Design", "Art", "Womens", "Mens", "cairnprovisionsgroup.example NY"; kolom "Search" serta "Account" dan "Cart" di kanan.
- Hover ("Sellers" dan "All", masing-masing 2×): tidak ada perubahan terlihat di tangkapan layar — tidak ada menu yang terbuka secara terlihat dan tidak ada perubahan warna atau gerakan.
- Daftar panjang tautan kategori di bawah "All" ada di data halaman tetapi menu lengkapnya tidak terlihat terbuka di tangkapan layar — hanya §12, tidak dibangun (lihat §12).

## 4. Hero

- Tidak ada hero terpisah; bagian atas halaman adalah grid produk "New Arrivals" (lihat §6).
- Pada load pertama, konten halaman tertutup oleh dua pop-up dan panel Amanda (lihat §12) — ketiganya HANYA §12, TIDAK dibangun.

## 5. Bagian Homepage

- "New Arrivals" — grid produk, tujuh kartu produk per baris (gambar, penjual, judul, harga), dengan tombol panah kanan untuk menggeser baris (lihat §6).
- "Obsessively Curated" — "Shop the new luxury featuring the best of the best in Design, Style, and Art." — tombol "Shop Now".
- "Sellers You Can Trust" — "Access our exclusive community of trusted sellers, hand-picked by our team." — tombol "Shop Sellers".
- "Shipping Tailored to You" — "We take extra care with your orders with custom shipping options and premium, white glove service offered at checkout." — tombol "Learn More".

## 6. New Arrivals — Produk

- Baris pertama (penjual, judul, harga), verbatim:
  - "Issey Miyake" — "Issey Miyake Pleats Please Issey Miyake Top in Grey" — "$310"
  - "Telfar" — "Telfar Shopping Bag in White" — "$275"
  - "Kiko Kostadinov" — "Kiko Kostadinov Meno Tote in Brown" — "$850"
  - "Maison Margiela" — "Maison Margiela Shoulder Bag in Black" — "$1,150"
  - "Kiko Kostadinov" — "Kiko Kostadinov Bindra Jacket in Black" — "$660"
  - "Kiko Kostadinov" — "Kiko Kostadinov Trivia Bag in Black" — "$1,295"
  - "Raf Simons" — "Raf Simons Chunky Shoes" — "$500"
- Baris kedua (terlihat setelah scrolling):
  - "Noah" — "Noah Corduroy 5 Panel Hat" — "$78"
  - "Acne Studios" — "Acne Studios Hat" — "$280"
  - "Paco Rabanne" — "Paco Rabanne Vintage Denim Bag" — "$250"
  - "Nike" — "Nike Phantom Luna II Elite FG Football Boots in Black" — "$275"
  - "Kiko Kostadinov" — "Kiko Kostadinov Trivia Bag in Black" — "$1,295"
  - "Wonmi Choi" — "Haze Stool Yellow and Dark Grey by Wonmi..." [terpotong di tangkapan layar, sesuai yang tampil] — "$600"
- Total 13 produk. Gambar produk awalnya dilaporkan gagal/tertunda load dan tampil sebagai kotak putih kosong, lalu termuat setelah pop-up ditutup; pada reload, gambar produk sempat tertunda lagi — di build, gambar produk dibangun sebagai kotak placeholder netral, tanpa gambar.

## 7. Footer

- "© 2026 cairnprovisionsgroup.example Inc. All rights reserved."
- "Own The Future."
- Section newsletter footer (bagian footer ASLI — dibangun): "Subscribe to our newsletter for early access and exclusive content" + kolom email dengan placeholder "Email address..." dan tombol panah submit (ikon saja).
- Tautan footer: "FAQ", "Contact Us", "Instagram", "Press", "Legal & Policies", "Register / Sign In", "Orders", "Terms & Conditions", "Careers".
- Tab vertikal "Ask Amanda" di tepi kanan adalah bagian dari panel Amanda — hanya §12, tidak dibangun (lihat §12).

## 8. Animasi & Interaksi

- Tidak ada animasi yang terverifikasi di situs ini — halaman statis selain kemunculan instan pop-up.
- Load: pop-up member lalu pop-up newsletter muncul seketika di atas halaman — kemunculan instan, bukan animasi.
- Klik (Close/X): kedua pop-up dan panel Amanda menghilang/collapse seketika — perubahan keadaan instan, tanpa gerakan.
- Hover ("Sellers" dan "All", masing-masing 2×): tidak ada perubahan terlihat — tidak ada menu yang terbuka secara terlihat dan tidak ada perubahan warna atau gerakan.
- Scroll: baris produk dan tiga bagian fitur begitu saja masuk ke tampilan saat halaman di-scroll; tidak ada fade, slide, atau parallax yang teramati.
- Load/otomatis: tidak ada animasi loop, otomatis, atau entrance yang teramati pada kedua load.
- Tidak ada durasi animasi yang terukur di mana pun pada homepage ini.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Pop-up member lalu pop-up newsletter muncul di atas halaman | Load, homepage | BELUM TERAMATI (kemunculan instan, bukan animasi) | tidak tercatat |
| 2 | Kedua pop-up + panel Amanda hilang/collapse saat Close/X diklik | Klik Close/X, homepage | BELUM TERAMATI (perubahan keadaan instan, tanpa gerakan) | tidak tercatat |
| 3 | Hover "Sellers" / "All" | Hover 2× masing-masing, header | BELUM TERAMATI (tidak ada perubahan, menu tidak terbuka terlihat) | tidak tercatat |
| 4 | Baris produk + 3 bagian fitur masuk tampilan saat scroll | Scroll, homepage | BELUM TERAMATI (muncul biasa, tanpa fade/slide/parallax) | tidak tercatat |
| 5 | Animasi load/otomatis (loop/entrance) | Load/otomatis, homepage | BELUM TERAMATI (tidak ada animasi loop/entrance yang teramati) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar putih dengan teks hitam. Strip atas berwarna biru vivid yang jenuh dengan teks putih bergaris bawah.
- Judul besar, tebal, hitam, dengan gaya sans-serif yang bersih; judul dan harga produk berupa teks hitam kecil, harga berbobot biasa. Foto produk adalah foto penuh warna di atas latar putih.
- Pop-up member adalah kartu putih dengan teks hitam dan tombol hitam "Join The Club"; pop-up newsletter adalah kartu putih polos dengan teks hitam dan tombol hitam "Sign Up". Panel Amanda berwarna putih dengan teks hitam dan judul gelap. Tab tepi "Ask Amanda" adalah strip vertikal dengan tanda kecil mirip bintang berwarna biru.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — FAQ

- URL: https://cairnprovisionsgroup.example
- Judul: "FAQ"; "Can't find what you're looking for?"; "Please contact us at hello@cairnprovisionsgroup.example".
- "Buyer FAQ":
  - "The Basics":
    - "What is cairnprovisionsgroup.example?" — "cairnprovisionsgroup.example is a curated IRL-to-URL shopping experience for design, art, and fashion. It brings together an online marketplace with tentpole events and members-only experiences throughout the year, championing emerging talent alongside established names and connecting the next generation of collectors with what's new, what's next, and what's timeless."
    - "How do I receive cairnprovisionsgroup.example email updates?" — "Subscribe to our newsletter below to receive weekly "personally curated for you" emails, and stay updated on what's new and next!"
    - "How can I start shopping?" — "Create an account, download the app to receive $30 Cairn Provisions Group.Cash, and start shopping. The more you browse, follow sellers and like products, the better our smart shopping experience understands your taste. Look out for the "For You" recommendations in-app or on our homepage to shop your personal curation."
    - "Will my personal details stay safe?" — "We keep your personal information private and confidential and won't give it out unless we have your consent or are legally permitted to! For more info, please see our Privacy Policy."
  - "Shopping & Items":
    - "How can I see your list of sellers?" — "You can see our full list of sellers by navigating to "Sellers" through the app or through the website."
    - "Are your items authentic?" — "Absolutely. We work exclusively with trusted sellers and take authenticity seriously."
    - "What payment methods do you accept?" — "We currently accept Visa, American Express, Mastercard, Discover, Diners Club, and Apple Pay."
  - "Shipping & Delivery" (judul bagian; pertanyaan tentang tujuan pengiriman, biaya, pelacakan, perubahan alamat, dan pajak/bea — jawabannya terpotong di ekstraksi alat dan tidak direproduksi selain fragmen yang terlihat): fragmen jawaban yang terlihat — "We currently ship to most locations worldwide"; "Standard shipping is complimentary for most domestic small-item orders over $150"; "Once your order is placed, processing can take up to 2 business days"; "Delivery times vary based on location and shipping method. Domestic orders typically arrive within 5..." [terpotong]. Isi jawaban bagian ini BELUM TERAMATI — jangan dilengkapi.
  - "Events":
    - "What are the cairnprovisionsgroup.example in-person events?" — "cairnprovisionsgroup.example hosts invite-only tentpole events around the world to showcase and celebrate our designe..." [terpotong] — jawaban BELUM TERAMATI, jangan dilengkapi.
    - "Participation is by invitation only. If you'd like to be considered for future events, email hello@cairnprovisionsgroup.example to be added to our list."
- "Seller FAQ":
  - "Selling on cairnprovisionsgroup.example":
    - "How can I become a seller?" — "cairnprovisionsgroup.example is a highly selective marketplace featuring designers, artists, brands, and galleries fr..." [terpotong] — "To apply, please email hello@cairnprovisionsgroup.example with information about your brand, products, and any relevant materials. Our team will review your s..." [terpotong] — jawaban BELUM TERAMATI, jangan dilengkapi.
    - "What can I expect as a Seller?" — "As a cairnprovisionsgroup.example seller, you become part of a club of designers, artists, brands, and galleries help..." [terpotong] — jawaban BELUM TERAMATI, jangan dilengkapi.
  - "Seller Responsibilities & Payments":
    - "What are my responsibilities as a seller?" — "Sellers are expected to work closely with the cairnprovisionsgroup.example team to maintain accurate product informat..." [terpotong] — jawaban BELUM TERAMATI, jangan dilengkapi.
    - "How do I get paid?" — "cairnprovisionsgroup.example operates on a commission-based model. Commission rates are determined on a case-by-case..." [terpotong] — "Once a seller's items on an order are delivered, the seller is paid through their cairnprovisionsgroup.example seller..." [terpotong] — jawaban BELUM TERAMATI, jangan dilengkapi.
    - "Seller Support" — "For additional support, please feel free to contact hello@cairnprovisionsgroup.example."
- Footer di halaman ini mengulang teks footer homepage (lihat §7). Animasi di halaman ini: tidak ada yang teramati — halaman dimuat statis. Durasi: tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi (kolom email tidak diisi, tombol "Sign Up" tidak diklik), tidak ada login yang dicoba.
- Kedua pop-up dan panel Amanda HANYA §12 — tidak dibangun di build. Section newsletter footer (§7) adalah section footer asli — dibangun.
- Gambar produk dibangun sebagai kotak placeholder netral, tanpa gambar.
- Semua tautan dan tombol di build tidak berfungsi (data-dead), kecuali tombol panah baris "New Arrivals" yang menggeser baris secara instan (tanpa animasi berwaktu) dan tombol submit newsletter footer yang dicegah pengirimannya.
- Halaman kedua FAQ didokumentasikan di §10, tidak dibangun sebagai halaman terpisah di build.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie yang terlihat selama observasi.
- Pop-up pertama (teks persis): "Become a member for early access and exclusive content. Join The Club" — HANYA §12, TIDAK di build. Menutupnya via X langsung memunculkan pop-up kedua.
- Pop-up kedua (teks persis): "Subscribe to our newsletter instead."; "Join 100,000+ collectors and creators to get early access to drops, special offers, and exclusive content."; "Email address..."; "Sign Up"; "No thanks, I'll just browse." (baris ini tidak diklik) — HANYA §12, TIDAK di build. Pop-up ini berbeda dari section newsletter footer (§7) yang dibangun.
- Panel "Amanda, VIC advisor" (teks persis): "Hi, I'm Amanda, your VIC advisor. What can I help you discover today?"; "Close assistant" — HANYA §12, TIDAK di build. Setelah ditutup, panel collapse menjadi tab vertikal "Ask Amanda" di tepi kanan — tab itu juga TIDAK dibangun. Pada reload, pop-up tidak kembali dan Amanda tetap collapse — keadaan tertutup dipertahankan.
- Daftar panjang tautan kategori di bawah "All" ada di data halaman tetapi menu lengkapnya tidak terlihat terbuka di tangkapan layar — hanya §12: Design: Bath, Books & Magazines, Ceramics, Collectibles, Decor, Electronics & Tech, Furniture, Kitchen, Lighting, Music, Sports & Leisure, Transportation, Wellness; Art: Drawings, Large Scale, Mixed Media, NFTs, Objects, Paintings, Photographs, Prints, Sculptures; Womens: Accessories, Belts, Gloves, Hair, Hats, Jewelry, Scarves, Sunglasses, Wallets, Watches, Bags, Backpack, Clutch, Crossbody, Duffle, Handbag, Messenger, Shoulder Bag, Tote, Travel, Bottoms, Jeans, Jumpsuits, Pants, Shorts, Skirts, Dresses, Formal, Maxi, Midi, Mini, Jackets & Coats, Blazers, Bombers, Coats, Denim, Jackets, Leather, Parkas, Puffers, Trench Coats, Vests, Misc., Intimates & Sleepwear, Matching Sets, Socks, Swim, Shoes, Boots, Flats, Heels, Mules, Sandals, Sneakers, Tops, Blouses, Bodysuits, Corset, Shirts, Sweaters, Sweatshirts & Hoodies, Tanks, Tees; Mens: Accessories, Hats, Jewelry, Keychains, Scarves and Ties, Sunglasses, Watches, Bags, Backpack, Duffle, Tote, Travel, Bottoms, Jeans, Pants, Shorts, Jackets & Coats, Blazers, Bombers, Coats, Denim, Jackets, Vests, Misc., Sleepwear, Socks, Underwear, Shoes, Boots, Dress Shoes, Sandals & Slides, Sneakers, Tops, Shirts, Sweaters, Sweatshirts & Hoodies, Tanks, Tees.
- Jawaban FAQ yang [cut off] di §10 BELUM TERAMATI — jangan dilengkapi.
- Kandidat durasi CSS untuk panel Amanda (lebar 200ms / transform 250ms, launcher 220ms) dicatat sebagai kandidat saja di section INSPEKSI TERMINAL pada prompt final — observasi mencatat collapse instan tanpa gerakan terlihat, sehingga nilai itu TIDAK dimasukkan ke durasi §8A; semua durasi §8A tetap "tidak tercatat".
- Class `animate-*` (0.5–2.4s) di CSS hampir tidak dipakai elemen homepage mana pun — tidak dipakai untuk §8A.
