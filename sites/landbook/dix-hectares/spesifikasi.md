# SPESIFIKASI REPLIKA — Hearth & Mill West

- URL: https://hearthmillwest.example
- JENIS SITUS: Situs e-commerce skincare botanikal Prancis (Maison Hearth & Mill West, Château Montrose)
- Tanggal observasi: 27 Nov 2026 (11:20–11:23 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader krem + compass rose N/E/S/O saat load pertama | Load | Layar krem polos dengan mark compass rose rust (N, E, S, O) di tengah selama load pertama (setidaknya 5 detik + 2 langkah scroll pertama) | Tidak ditiming | Terverifikasi |
| 2 | Baris kedua H1 tampak lebih redup (fade-in) | Load | Setelah reload, baris kedua H1 terlihat lebih redup dari baris pertama, seolah masih fading in | 1 detik (transition-duration .u-anim; delay bertingkat 0,1 detik + 0,3 detik) | Terverifikasi |
| 3 | Foto pop-up newsletter termuat bertahap | Scroll | Foto pop-up termuat bertahap: blank krem, lalu hanya strip atas (dahi dan mata wanita), lalu foto penuh (wanita turtleneck krem, mata tertutup, langit biru) | Tidak ditiming | Terverifikasi |
| 4 | Halaman meredup / blur saat pop-up dan modal terbuka | Scroll | Halaman di belakang pop-up newsletter dan modal bahasa/negara tampak redup dan blur | 0,5 detik cubic-bezier(.4,0,.2,1) (overlay-panel, opacity) | Terverifikasi |
| 5 | Header sticky saat scroll | Scroll | Header TIDAK PERNAH terlihat dalam keadaan scroll yang terbaca — scroll pertama hanya krem polos lalu pop-up; scroll setelah reload langsung memunculkan modal bahasa | Tidak ditiming | BELUM terverifikasi |
| 6 | Carousel produk berganti dengan panah | Klik | Panah carousel ada di page text (satu disabled, satu enabled) tetapi TIDAK PERNAH dilihat atau dipakai | Tidak ditiming | BELUM terverifikasi |
| 7 | Hero berupa video atau foto diam | Load | Hero tampak seperti foto di satu-satunya screenshot yang terbaca, tetapi gerakan tidak bisa diperiksa | 3 <video autoplay loop muted playsInline> di HTML mentah (dari 5 <video>) | BELUM terverifikasi |
| 8 | Modal bahasa/negara menerapkan preferensi | Klik | Tombol "APPLY MY PREFERENCES" TIDAK diklik — apa yang terjadi setelah diterapkan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Cookie dialog di homepage | Load | TIDAK ADA cookie dialog yang terlihat di homepage pada kedua load | Tidak ada | TIDAK ada |
| 10 | Pop-up newsletter menutup sendiri | Scroll / Waktu | Pop-up TIDAK menutup sendiri — tetap di tengah dan tidak berubah selama langkah scroll 4–8 | Tidak ada | TIDAK ada |
| 11 | Animasi scroll-triggered lain yang terukur | Scroll | Tidak ada gerakan fade/slide lain yang terukur dari screenshot — sebagian besar halaman tidak pernah terlihat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Hearth & Mill West
- URL: https://hearthmillwest.example → redirect ke https://hearthmillwest.example
- Judul tab: "Hearth & Mill West"
- Bahasa: Inggris (versi /en-fr) dan Prancis (versi /fr-fr).
- Jenis: toko online skincare botanikal musiman — produk estate-grown, 100% natural origin.

## §2. PETA SITUS

- / (homepage, redirect ke /en-fr).
- /pricing — redirect ke /fr-fr/pricing — 404 Prancis bermerek (satu 404 bersama dengan /about, /blog, /careers).
- /about — redirect ke /fr-fr/about — 404 Prancis bermerek (satu 404 bersama).
- /blog — redirect ke /fr-fr/blog — 404 Prancis bermerek (satu 404 bersama).
- /contact — TANPA redirect — 404 BERBEDA, polos putih tanpa brand (lihat §8).
- /careers — redirect ke /fr-fr/careers — 404 Prancis bermerek (satu 404 bersama).

## §3. DESAIN GLOBAL

- Latar: krem pucat (#F5EFE6 perkiraan) untuk loader dan pop-up; rust/coklat kemerahan (#A44A2A perkiraan) untuk announcement bar dan tombol; foto hero backlit (wanita turtleneck krem, langit biru-abu).
- Tipografi: serif kapital untuk H1 dan heading section; sans-serif kecil untuk navigasi dan harga.
- Layout: konten tengah; H1 di bagian bawah hero; section produk berupa carousel dan grid.
- CATATAN BESAR: homepage HAMPIR TIDAK PERNAH TERLIHAT — load pertama hanya krem polos, lalu pop-up newsletter menutupi semuanya; setelah reload hero terlihat tetapi scroll pertama langsung memunculkan modal bahasa/negara. SEMUA seksi di bawah hero + semua harga HANYA dari page text, BUKAN screenshot.

## §4. HEADER / NAVIGASI

- Announcement bar rust selebar penuh: "COMPLIMENTARY AUTUMN-WINTER SERUM MINI WITH ORDERS OF $110 OR MORE, UNTIL NOVEMBER 30" + "COMPLIMENTARY SAMPLES" / "COMPLIMENTARY RETURNS" / "COMPLIMENTARY STANDARD SHIPPING" (versi Prancis: "DÈS 100 € D'ACHAT").
- Header setelah reload (di atas foto hero): "MENU" kiri, wordmark putih "Hearth & Mill West" tengah, "YOUR BAG" kanan dengan ikon tas kecil.
- Kontrol "EN / FRANCE" ADA di page text tetapi TIDAK terlihat di screenshot mana pun.
- Sticky TIDAK terverifikasi — header tidak pernah terlihat dalam keadaan scroll yang terbaca.
- TIDAK ADA cookie dialog di homepage.

## §5. URUTAN SECTION HOMEPAGE

Semua seksi di bawah ini dari page text — layout visual TIDAK terverifikasi (lihat §3).

1. Announcement bar + header (di atas).
2. Hero — H1: "BORN ON AN EXCEPTIONAL FRENCH ESTATE. BOTANICAL SKINCARE WITH PROVEN RESULTS. CRAFTED TO FOLLOW THE SEASONS." Foto: wanita rambut keriting gelap, turtleneck krem, backlit, langit biru-abu; baris H1 ke-2 tampak lebih redup (fade-in). Mark logo persegi kecil di dekat atas tengah. TANPA tombol/CTA di bawah H1.
3. Intro — H2 "BOTANICAL SKINCARE, ELEVATED BY SCIENCE". H3 "Estate-grown botanicals, expertly formulated in our own laboratory. Highly concentrated, 100% natural origin*" (footnote asterisk tidak terlihat). Paragraf (TERPOTONG): "Discover the Maison — Our products are crafted to follow the rhythm of the seasons, using the estate's own botanicals and high-per…"
4. Gift promotion — H2 "A Gift for the Season". Copy: "Complimentary Autumn-Winter Serum mini with orders of $110 or more, until November 30. Automatically added to your bag." Tautan: "EXPLORE OUR SKINCARE".
5. Product carousel — H2 "PREPARE YOUR SKIN, ALL YEAR LONG". 3 produk: The Fertile Balm 130 €, The Symbiotic Cleanser 90 €, The Spring Skin Exfoliant 160 €.
6. New product — H2 "New The Primal Sap Balm". Copy: "Discover our latest lip care creation." Tautan: "DISCOVER". Harga 75 €.
7. Autumn–winter range — H2 "TARGETED AUTUMN - WINTER SKINCARE". 4 produk: Seasonal Serum Autumn-Winter 340 €, Seasonal Cream Autumn-Winter 290 €, Seasonal Eye Cream Autumn-Winter 160 €, The Primal Sap Balm 75 €. Panah carousel ada di page text (satu disabled, satu enabled).
8. Spring–summer range — H2 "TARGETED SPRING - SUMMER SKINCARE". 3 produk: Seasonal Duo Spring-Summer 150 €, Seasonal Serum Spring-Summer 340 €, Seasonal Cream Spring-Summer 290 €.
9. Ritual finder — teks "FIND YOUR RITUAL" + tautan: "All skincare", "Cleansers, Cleansing Balms & Toners", "Face serums", "Face creams", "Eye Care", "Lip Care".
10. Bestsellers — H2 "Best sellers". Copy: "Discover our customers' most-loved skincare." Tautan: "SHOP THE ICONS".
11. Concerns — teks "EXPLORE BY SKIN CONCERN" + tautan: "Dehydration", "Dullness", "Redness", "Dark Spots", "Uneven Skin Tone", "Fine Lines & Wrinkles", "Dark circles & under-eye bags", "Excess Shine".
12. Press — H3 "PRESS HIGHLIGHTS" (dengan elemen huruf vertikal "HIGHLIGHTS"). 10 kutipan bertanggal (lihat §7) — SEMUA TERPOTONG + nama publikasi TIDAK diketahui.
13. Principles — H3 "SOIL POWERED", H3 "SEASON LED", H2 "SKIN PROVEN". Copy: "Botanical potency meets advanced science. In our on-site laboratory, we develop highly concentrated formulas, with efficacy evaluated through instrumental testing and consumer studies. For visible, measurable results and healthier-looking, more radiant skin." Tautan: "LEARN MORE".
14. Footer — tautan "ABOUT", "SEE OUR FAQ", "CONTACT US", "GIFT CARD", "TERMS OF SALE", "PRIVACY POLICY", "LEGAL NOTICE", "CANCELLATION REQUEST", lalu H4 "JOIN THE NEWSLETTER" — "Receive the latest news and exclusive benefits.", field "Email", tombol "Subscribe", catatan "By signing up, you agree to our privacy policy". TANPA email, telepon, alamat, atau copyright.

## §6. HARGA & STATISTIK

- Harga € (dari page text; TIDAK ADA yang terbaca di screenshot): The Fertile Balm 130 € ("2-in-1 cleansing balm · Cleanses, nourishes, soothes - 5.0 fl oz / 150 ml · Approximately 4 months o…" — TERPOTONG); The Symbiotic Cleanser 90 € ("Natural radiance cleansing jelly - 4 fl oz / 120 ml"); The Spring Skin Exfoliant 160 € ("PHA exfoliating lotion · Smooths, evens, restores radiance - 5.0 fl oz / 150 ml · Approximately 4 months o…" — TERPOTONG); The Primal Sap Balm 75 € ("Nourishing & repairing lip balm · Protection, comfort, suppleness - 12 g"); The Seasonal Serum Autumn-Winter 340 € ("Nourishing phytoactive serum · Wrinkles, comfort, density - 1.3 fl oz / 40 ml"); The Seasonal Cream Autumn-Winter 290 € ("Strengthening rich cream · Hydrates, redensifies, comforts - 2.0 fl oz / 60 ml"); The Seasonal Eye Cream Autumn-Winter 160 € ("Revitalizing eye concentrate · Wrinkles, hydration, firmness - 0.5 fl oz / 15 ml"); The Seasonal Duo Spring-Summer 150 € ("Spring-Summer Serum and Cream Set - 2 x 0.5 fl oz / 2 x 15 ml"); The Seasonal Serum Spring-Summer 340 € ("Concentrated phytoactive emulsion - 1.3 fl oz / 40 ml"); The Seasonal Cream Spring-Summer 290 € ("Thirst-quenching phytoactive gel cream - 2.0 fl oz / 60 ml"). The Primal Sap Balm muncul dua kali (seksi new product dan carousel autumn-winter) dengan harga sama 75 €.
- Teks uang lain: ambang hadiah "$110 or more" (dolar, versi Inggris) vs "100 €" (versi Prancis); keranjang (drawer tersembunyi) "YOUR CART IS EMPTY" dan "PROCEED TO CHECKOUT — 0 €".
- Statistik: TIDAK ADA seksi statistik. Angka lain: "100% natural origin*", "10% on your first order" (pop-up newsletter), "12 characters left" (field engraving, drawer tersembunyi).

## §7. DETAIL HOMEPAGE

- Loader: layar krem polos saat load pertama (setidaknya 5 detik + 2 langkah scroll pertama), dengan mark compass rose rust (N, E, S, O — titik kompas Prancis, O = Ouest) di tengah (terlihat di tab 404 pada tahap yang sama).
- Pop-up newsletter (muncul sekitar langkah scroll ke-3, ±1 menit setelah buka): kartu krem di tengah atas halaman yang diredupkan abu-abu-olive; kiri foto (awalnya blank krem, lalu hanya strip atas — dahi dan mata wanita dengan langit biru — lalu foto penuh: wanita turtleneck krem, mata tertutup, langit biru); kanan teks serif gelap: "Enter the world of Hearth & Mill West" (DUA H1 di page text: "Enter the world of" dan "Hearth & Mill West"), "Receive early access to our launches and enjoy 10% on your first order", field "Your e-mail", tombol rust "Sign up", tombol tutup "×" kanan atas. TIDAK ditutup; tetap di tengah dan tidak berubah selama langkah 4–8, seolah mengunci halaman di belakangnya.
- Modal bahasa/negara (hanya setelah reload, pada scroll pertama): kartu krem di tengah atas hero yang blur/gelap (kata besar "Hearth & Mill West" terlihat di bawah belakangnya): "SELECT YOUR LANGUAGE" — "FRANÇAIS" / "ENGLISH" (English terpilih, rust), "SELECT YOUR COUNTRY OF DELIVERY" — "FRANCE" / "+", tombol rust "APPLY MY PREFERENCES", "×" kanan atas. TIDAK diterapkan.
- Press — 10 kutipan (judul + tanggal + panel "quote text not verified" untuk isi yang terpotong; JANGAN lengkapi karangan): JULY 2025 — "Here's the new French skincare brand everyone is talking about, and it's clean and natural."; MAY 2025 — "Developed on the Château Montrose family estate using regenerative farming practices, Hearth & Mill West c…" (TERPOTONG); JUNE 2025 — "Rare skincare, cultivated like a Grand Cru and rooted in regenerative farming. Seasonal botanicals," (TERPOTONG); JUNE 2025 — "Hearth & Mill West, skincare in harmony with the seasons. A collection of exceptional skincare combining g…" (TERPOTONG); tanpa tanggal — "The one to watch. Hearth & Mill West creates biocyclic skincare formulated to adapt to seasonal changes an…" (TERPOTONG); MAY 2025 — "The French beauty house everyone should know."; AUGUST 2025 — "Seasonal skincare at its finest. Formulated with botanical extracts harvested from the Château Montr…" (TERPOTONG); JUNE 2025 — "Timeless farming wisdom, reimagined for the skin. A regenerative approach to skincare, where science…" (TERPOTONG); MAY 2025 — "More than a skincare house, Hearth & Mill West embodies a refined way of life rooted in respect for the la…" (TERPOTONG); JUNE 2025 — "Born at the heart of the Château Montrose estate in Bordeaux, Hearth & Mill West creates natural skincare…" (TERPOTONG). Nama publikasi TIDAK diketahui.
- Reload: reset scroll ke atas, pop-up newsletter hilang; hero baru terlihat pertama kali; scroll pertama setelah reload memunculkan modal bahasa/negara. URL, judul tab, dan page text sama.

## §8. SUBPAGE

- /pricing, /about, /blog, /careers — SATU 404 Prancis bermerek bersama (redirect ke /fr-fr/<path>): H1 "page Introuvable" (huruf p-a-g-e bertumpuk vertikal); copy "La page que vous recherchez, n’existe pas."; tautan "RETOUR À LA PAGE D'ACCUEIL". Imagery: 2 foto miring di atas latar abu-abu — kiri meja piknik dengan hydrangea pink-ungu dan stoples kaca bertutup rust; kanan wanita pirang berbaju biru berbaring di selimut piknik membaca buku. Header (samar/blur di balik overlay): announcement bar rust yang sama, "MENU" kiri, "VOTRE PANIER" kanan, penawaran Prancis "VOTRE SÉRUM AUTOMNE-HIVER FORMAT VOYAGE OFFERT DÈS 100 € D'ACHAT" + "ÉCHANTILLONS OFFERTS", "RETOURS OFFERTS", "LIVRAISON STANDARD OFFERTE". Footer Prancis: "À PROPOS", "CONSULTER NOTRE FAQ", "NOUS CONTACTER", "CARTE CADEAU", "CONDITIONS GÉNÉRALES DE VENTE", "POLITIQUE DE CONFIDENTIALITÉ", "MENTIONS LÉGALES", "RÉTRACTATION", + "REJOIGNEZ LA NEWSLETTER" ("Recevez les nouveautés en avant-première, et des avantages exclusifs."). TANPA email, telepon, alamat, copyright. H1 TIDAK PERNAH terbaca di screenshot karena tertutup modal bahasa. Modal bahasa Prancis di keempat tab: "SELECTIONNER VOTRE LANGUE" — "FRANÇAIS" terpilih (rust) / "ENGLISH"; "SELECTIONNER VOTRE PAYS DE LIVRAISON" — "FRANCE" + panah dropdown; "APPLIQUER MES PRÉFÉRENCES"; "×" kanan atas; TIDAK ditutup/diterapkan. Kontrol negara di page text juga mencantumkan "EUROPE & UK" dan "USA". Cookie dialog Prancis kanan-bawah di keempat tab: heading "NOUS ACCORDONS UNE GRANDE IMPORTANCE À VOTRE VIE PRIVÉE", "Nous utilisons des cookies et d’autres technologies pour personnaliser votre expérience, à des fins commerciales et d’analyses. Pour en savoir plus, consultez notre politique de confidentialité.", tautan "Gérer vos préférences", tombol rust "ACCEPTER" dan "REFUSER". TIDAK diterima/ditolak/ditutup.
- /contact — 404 BERBEDA, polos putih tanpa brand (TANPA redirect; tab "404 Page introuvable" TANPA suffix "– Hearth & Mill West"): segitiga kuning "Un problème est survenu.", H3 "Que s’est-il passé?" + "404 Page introuvable", H3 "Que puis-je faire?" + satu tautan bullet "Retourner à la page précédente." TANPA H1, header, footer, modal, cookie, gambar, dan TANPA detail kontak/form/alamat. Ini satu-satunya path yang tidak redirect ke /fr-fr/ dan tidak memakai template bermerek.

## §9. KOMPONEN & INTERAKSI

- Loader krem + compass rose (lihat §7).
- Pop-up newsletter + modal bahasa/negara (lihat §7) — keduanya dibangun sebagai panel berlabel di build dengan anotasi jujur, BUKAN sebagai overlay yang memblokir halaman (di situs asli keduanya memblokir tampilan).
- Cookie dialog Prancis hanya di tab 404 bermerek; TIDAK ADA di homepage.
- Semua foto diganti panel berlabel. TIDAK ADA tag <video> atau <img>. JavaScript hanya di script.js eksternal.
- Menu drawer, cart drawer, panel engraving, form newsletter, dan dialog preferensi cookie ada di page text tetapi TIDAK PERNAH dibuka (membuka berarti klik) — tidak dibangun isinya.

## §10. ALUR

- Buka homepage → layar krem (loader) → scroll → pop-up newsletter menutupi semuanya → reload → hero terlihat → scroll → modal bahasa/negara memblokir tampilan.
- /pricing, /about, /blog, /careers → redirect /fr-fr/ → 404 Prancis bermerek + modal bahasa + cookie dialog Prancis.
- /contact → 404 putih polos tanpa brand (tanpa redirect).

## §11. YANG TIDAK ADA

- TIDAK ADA email, telepon, alamat, atau copyright di homepage maupun halaman 404.
- TIDAK ADA cookie dialog di homepage.
- TIDAK ADA statistik, jumlah produk, atau persentase efikasi.
- TIDAK ADA halaman /pricing, /about, /blog, /contact, /careers yang berdiri sendiri (semuanya 404).
- TIDAK ADA H1 di /contact (404 polos putih).

## §12. YANG BELUM PASTI

- ANOTASI BESAR: layout visual, warna, tipografi, spasi, dan imagery SEMUA seksi di bawah hero TIDAK terverifikasi dari screenshot — semuanya dibangun dari page text. Jangan klaim layout terverifikasi visual.
- Sticky header, kontrol "EN / FRANCE", dan perilaku header saat scroll tidak terverifikasi.
- Wording persis announcement bar, baris kedua H1, kutipan press, dan paragraf intro saat dirender di layar: beberapa TERPOTONG di page text ("…" di atas); nama publikasi press tidak diketahui.
- Apakah hero berupa foto diam atau video: tampak seperti foto di satu-satunya screenshot terbaca, tetapi gerakan tidak bisa diperiksa.
- H1 "page Introuvable" di 404 bermerek: ada di page text, tetapi tidak pernah terbaca di screenshot karena modal bahasa menutupi tengah halaman.
- Isi menu drawer, cart drawer, panel engraving, form newsletter, dan dialog preferensi cookie tidak terverifikasi.
- Apakah halaman /contact polos putih adalah 404 yang dimaksud atau fallback sementara: diamati dua kali dalam keadaan yang sama, dilaporkan apa adanya tanpa menyimpulkan penyebab.
- Durasi animasi, efek scroll-triggered, dan konten yang hanya muncul saat hover/klik atau setelah menerima cookie/menerapkan preferensi bahasa: tidak ada yang bisa diobservasi di bawah aturan tanpa-klik.
