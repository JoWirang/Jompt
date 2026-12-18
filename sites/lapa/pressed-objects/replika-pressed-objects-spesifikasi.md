# Spesifikasi Replika — Cedar & Linen One

- URL situs: https://cedarlinenone.example
- JENIS SITUS: Toko online / e-commerce (tekstil handmade)
- Tanggal observasi: Kamis, 26 November 2026, 11:57–12:01 +03 (observasi visual live desktop, viewport lebar 1919 px)
- Sumber: ~/workspace/replika-website-270/inspeksi-visual-batch24-2026-11-26.md, section "Cedar & Linen One"
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Cedar & Linen One
- URL: https://cedarlinenone.example (redirect ke https://cedarlinenone.example)
- Jenis situs: Toko online / e-commerce — tekstil handmade (quilt, home goods, accessories)
- Judul halaman homepage: "Cedar & Linen One | Cedar & Linen One"
- Tanggal observasi: Kamis, 26 November 2026, 11:57–12:01 +03
- Platform: toko Shopify (halaman 404 bergaya Shopify)

## 2. PETA SITUS

Situs BANYAK HALAMAN. Hierarki:

- Homepage — https://cedarlinenone.example
- Shop (koleksi "All") — https://cedarlinenone.example (judul "All – Cedar & Linen One")
- About — https://cedarlinenone.example (judul "About – Cedar & Linen One")
- Journal — https://cedarlinenone.example (judul "Journal – Cedar & Linen One")
- Contact — https://cedarlinenone.example (judul "Contact – Cedar & Linen One")
- Customs / Commissions — https://cedarlinenone.example (judul "Commissions – Cedar & Linen One")
- Halaman produk 1 — Paloma Quilted Case — https://cedarlinenone.example
- Halaman produk 2 — Escala Wall Hanging — https://cedarlinenone.example
- Halaman 404 bermerek Shopify — URL pendek /pricing, /blog, /careers, /about (teks "PAGE NOT FOUND" / "The page you're looking for has moved or no longer exists." + tombol "Continue shopping")
- Halaman error putih — URL pendek /contact (teks "Something went wrong." / "404 Not Found" / "Return to the previous page.", tanpa header/footer situs)
- Link header "Notes" mengarah keluar ke Substack: https://cedarlinenone.example
- Setiap entri Journal menaut keluar ke Substack (mis. https://cedarlinenone.example)
- Footer "Follow" — Instagram https://cedarlinenone.example Substack https://cedarlinenone.example
- Footer "Company" — About (/pages/about), Returns (/policies/refund-policy), Shipping (/policies/shipping-policy), Legal (/pages/legal); isi ketiga halaman policy/legal tersebut tidak dibuka saat observasi — hanya URL-nya yang terverifikasi.

Halaman utama untuk ditiru dulu: homepage + Shop + About + Journal + Contact + Commissions + 2 halaman produk + halaman 404 bermerek + halaman error putih /contact.

Tidak ada halaman di balik sign-in — situs tidak menampilkan sign-in.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):

- Latar utama: putih / off-white hangat (tampilan situs didominasi putih krem) — perkiraan #FDFBF7
- Teks utama: hitam / arang gelap — perkiraan #1A1A1A
- Teks sekunder / label: abu-abu — perkiraan #6B6B6B
- Aksen: warna quilt (patchwork warna-warni lembut: merah muda, hijau sage, biru, krem) hanya di foto produk — tidak ada warna aksen antarmuka yang dominan
- Tombol "Send" di form Contact: hitam dengan teks putih — perkiraan #000000
- Tombol "Add to cart" (Escala): gelap — perkiraan #1A1A1A
- Tidak ada warna aksen antarmuka lain yang terverifikasi.

## 4. TIPOGRAFI

- Wordmark / script besar ("Cedar & Linen One" di hero dan footer): huruf script/handwriting, besar, rata tengah — jenis font persis tidak tercatat
- Heading section ("FOR SERIOUS LEISURE", "MADE TO ORDER", "Journal", "CONTACT", "Customs"): huruf kapital semua, sans-serif, berat medium (teramati) — ukuran besar untuk heading section
- Judul produk / kartu: huruf kapital semua untuk nama produk di grid ("PALOMA QUILTED CASE", "ESCALA WALL HANGING")
- Judul jurnal: huruf kapital semua ("THE TIME SPENT BETWEEN FINISHING")
- Teks isi: sans-serif regular, ukuran sedang, rata kiri
- Header nav: huruf kecil-kapital biasa ("Shop", "Customs", "Notes", "About", "Cedar & Linen One", "Cart 0") — wordmark tengah huruf kapital semua
- Tidak ada font mono yang terverifikasi. Berat font persis tidak tercatat di luar "medium (teramati)" untuk heading.

## 5. LAYOUT UMUM

- Full-bleed untuk hero (foto quilt selebar halaman); konten lain dalam container dengan padding sisi
- Grid produk Shop: 3 kolom, 15 tile
- Header satu baris: kiri menu, tengah wordmark "Cedar & Linen One", kanan "Cart 0"
- Layout About dua kolom: foto quilt kiri, teks kanan
- Radius sudut: tidak tercatat (tampilan umumnya kotak / radius kecil)
- Bayangan: tidak tercatat
- Garis pemisah: tidak tercatat secara spesifik

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://cedarlinenone.example)
1. Header (sama di semua halaman)
2. Hero — wordmark script besar "Cedar & Linen One" di atas foto quilt; TANPA H1, tanpa subtext, tanpa CTA
3. Grid produk (3 tile terlihat di homepage: Paloma "Design Your Own $68.00", Paloma "Medium Sold out", Escala "$130.00")
4. "FOR SERIOUS LEISURE" (label "Cedar & Linen One", link "Shop all →")
5. "MADE TO ORDER" (label "Cedar & Linen One", link "Begin a project →", diikuti tile Escala Wall Hanging $130.00)
6. Strip marquee "Studio NOTES" berulang + carousel jurnal (4 judul, masing-masing "Read →")
7. Footer

### Shop — /collections/all
1. Header
2. Grid 15 tile, 3 kolom
3. Footer

### About — /pages/about
1. Header
2. Foto quilt kiri; heading "HOME GOODS AND ACCESSORIES FOR LAZY MORNINGS, LONG EVENINGS, AND ALL THE HOURS IN BETWEEN."; teks isi; link "Get in touch" → /pages/contact
3. Footer

### Journal — /pages/journal
1. Header
2. Heading "Journal"
3. Daftar 10 entri (Desember 2025–Oktober 2026), masing-masing dengan "Read →", menaut keluar ke Substack
4. Footer

### Contact — /pages/contact
1. Header
2. H1 "CONTACT", heading "Contact form", form (field "Name *", "Email *", "Phone number *", "Comment *", tombol hitam "Send")
3. Footer

### Commissions — /pages/commissions
1. Header
2. Heading "Customs", teks isi, tombol "Get started"
3. Footer

### Produk Paloma — /products/paloma-device-sleeve
1. Header
2. Heading "Design Your Own / Paloma Quilted Case", tab "DESCRIPTION / DETAILS / CARE", teks deskripsi, tombol "Start designing"
3. Footer

### Produk Escala — /products/wall-hanging-1
1. Header
2. H1 "Escala Wall Hanging", "Regular price $130.00", tab "DESCRIPTION / DETAILS / CARE", "Made to order. Ships in 2-3 weeks.", teks deskripsi, ukuran "20" x 20"", tombol "Add to cart", "Zero interest 4 payments, or from $22.62/mo with shop" + tombol "View sample plans"
3. Footer

### Halaman 404 bermerek Shopify (/pricing, /blog, /careers, /about)
1. Header situs
2. Teks "PAGE NOT FOUND" / "The page you're looking for has moved or no longer exists." + tombol "Continue shopping"
3. Footer (tidak tercatat apakah footer tampil di halaman ini — tidak tercatat)

### Halaman error putih (/contact pendek)
1. Halaman polos putih, TANPA header/footer situs: "Something went wrong." / "404 Not Found" / "Return to the previous page."

## 7. PER SECTION

### 7.1 Header (sama di semua halaman)
- Kiri: "Shop", "Customs", "Notes", "About"
- Tengah: "Cedar & Linen One"
- Kanan: "Cart 0"
- "Notes" mengarah ke https://cedarlinenone.example
- "Cart 0" adalah jumlah keranjang, bukan uang
- Tidak ada elemen H1 yang teridentifikasi di tampilan homepage

### 7.2 Hero homepage
- Wordmark script besar "Cedar & Linen One" di atas foto quilt
- TANPA H1, tanpa subtext hero, tanpa tombol CTA hero
- Foto: quilt (foto asli diganti panel berlabel/gradien di replika — lihat laporan beda)

### 7.3 Grid produk homepage
- Tile 1: "Paloma Quilted Case / PALOMA QUILTED CASE / Design Your Own / $68.00"
- Tile 2: "Paloma Quilted Case / PALOMA QUILTED CASE / Medium / Sold out"
- Tile 3: "Escala Wall Hanging / ESCALA WALL HANGING / $130.00"

### 7.4 "FOR SERIOUS LEISURE"
- Heading level 2, label "Cedar & Linen One"
- Teks: "We make quilts, home goods, and accessories with an unreasonable amount of care, designed to bring a…" (sisa terpotong di tampilan halaman, tidak tercatat)
- Link: "Shop all →"

### 7.5 "MADE TO ORDER"
- Heading, label "Cedar & Linen One"
- Teks: "Have something in mind? Tell us about it. We take on a limited number of made-to-order projects for…" (sisa terpotong, tidak tercatat)
- Link: "Begin a project →" (tujuannya tidak tercatat)
- Diikuti tile Escala Wall Hanging seharga $130.00

### 7.6 Strip marquee + carousel jurnal homepage
- Strip "Studio NOTES" berulang di seluruh lebar
- Carousel jurnal, 4 judul, masing-masing "Read →":
  - "THE TIME SPENT BETWEEN FINISHING"
  - "THE ESSENTIAL QUILTING KIT"
  - "THE WINTER MOODBOARD"
  - "HOW TO BECOME SOMEONE WHO MAKES THINGS"
- Gerakan marquee/carousel tidak terverifikasi — lihat §8A

### 7.7 Grid Shop — /collections/all (15 tile, 3 kolom)
- Paloma Quilted Case — "Design Your Own $68.00"
- Paloma Quilted Case — "Small Sold out"
- Paloma Quilted Case — "Digital Sewing Pattern $7.00"
- Paloma Quilted Case — "Mini Sold out"
- Paloma Quilted Case — "Medium Sold out"
- Paloma Quilted Case — "Large Sold out"
- Escala Wall Hanging — tiga tile, masing-masing "$130.00"
- Patchwork Wall Art — "#001 Sold out", "#002 Sold out", "#003 Sold out", "No. 04 Sold out"
- "Freja Quilt / One-of-a-Kind / Sold out"
- "HOME FRAGRANCE / Sold out" (tidak ada harga yang ditampilkan)
- Hanya 3 dari 15 tile yang menampilkan harga; sisanya "Sold out"

### 7.8 About — /pages/about
- Layout dua kolom: foto quilt kiri
- Heading: "HOME GOODS AND ACCESSORIES FOR LAZY MORNINGS, LONG EVENINGS, AND ALL THE HOURS IN BETWEEN."
- Teks (ringkasan dari observasi): studio tertarik pada hidup di luar kebutuhan dan pada objek yang dirawat melampaui kegunaannya; "Cedar & Linen One began as an escapist hobby and a return to the kind of play that came naturally as children. It was a reminder of how good it feels to spend time on something for no good reason."; leisure tidak perlu produktif untuk menjadi waktu yang dihabiskan dengan baik; "Cedar & Linen One is our permission slip to live a life of indulgent and unapologetic leisure."
- Link "Get in touch" → /pages/contact
- URL pendek /about adalah 404 (halaman "PAGE NOT FOUND" bermerek)

### 7.9 Journal — /pages/journal
- Heading "Journal"
- 10 entri, masing-masing dengan "Read →", semua menaut keluar ke Substack:
  - Oktober 2026 — "THE DEEPLY UNCOOL ACT OF TRYING" ("alt: entrepreneurship is a humiliation ritual…")
  - Maret 2026 — "LET'S TALK BUSINESS" ("i'm sharing financials, strategy, and what i've been building in secret…")
  - Maret 2026 — "8 QUESTIONS I ASK BEFORE STARTING A NEW PROJECT" ("run this filter through your saves folder…")
  - Maret 2026 — "STUDIO VISIT WITH NISSA SORENSON" ("a quilt maker whose work recently crossed into the world of big interiors…")
  - Februari 2026 — "FEBRUARY QUILTING MOODBOARD" ("après, with love…")
  - Januari 2026 — "WHAT'S THE WORST THAT CAN HAPPEN?" ("notes from the studio…")
  - Januari 2026 — "JOURNEY THROUGH THE STARS: JANUARY'S QUILT MOODBOARD" ("on stars, tarot, and finding your creative north…")
  - Januari 2026 — "HOW TO BECOME SOMEONE WHO MAKES THINGS" ("6 ways to get out of the inspiration spiral and into motion…")
  - Desember 2025 — "A WISH LIST TO STEAL FROM" ("made to be borrowed, swiped, or forwarded to santa…")
  - Desember 2025 — "THE LIBRARY IS OPEN" ("your first studio resources are here…")
- Tidak ada isi artikel yang dibuka

### 7.10 Contact — /pages/contact
- H1 "CONTACT", heading "Contact form"
- Field: "Name *", "Email *", "Phone number *", "Comment *" (semua wajib)
- Tombol hitam "Send"
- Tidak ada yang dimasukkan atau dikirim
- Tidak ada alamat email atau nomor telepon yang ditampilkan di halaman — tidak tercatat
- URL pendek /contact adalah halaman error putih yang berbeda (lihat §7.13)

### 7.11 Commissions — /pages/commissions
- Heading "Customs"
- Teks: "Made with someone in mind." / "Custom Cedar & Linen One are a chance to make something a little more personal, whether it's a gift for a wedding, a new baby, a big birthday, or something you've wanted for your own home." / "You don't need to know exactly what it should look like. Tell us who it's for, what you're thinking, and anything you already know. We'll take it from there."
- Tombol "Get started" (tujuannya tidak tercatat — tidak diklik)
- Tidak ada harga di halaman ini

### 7.12 Halaman produk

#### Paloma Quilted Case — /products/paloma-device-sleeve
- Heading: "Design Your Own / Paloma Quilted Case"
- Tab: "DESCRIPTION / DETAILS / CARE" (hanya DESCRIPTION yang terlihat; isi DETAILS dan CARE tidak tercatat)
- Teks: "Make a Paloma of your own." / "Choose from a rotating palette of seasonal colors and play with the possibilities until you land on a combination you love. Each case is made individually, quilted and finished with a tie closure." / "Designed to keep e-readers, journals, books, and daily tech padded and protected."
- Tombol "Start designing" (tidak diklik)
- PENTING: tidak ada harga dan tidak ada tombol "Add to cart" yang terlihat di halaman ini; harga $68.00 hanya muncul di grid Shop

#### Escala Wall Hanging — /products/wall-hanging-1
- H1 "Escala Wall Hanging"
- "Regular price $130.00"
- Tab: "DESCRIPTION / DETAILS / CARE" (hanya DESCRIPTION yang terlihat)
- "Made to order. Ships in 2-3 weeks."
- Teks: "A vertical take on tradition. Escala sends the familiar log cabin straight up, up, up in bold, ascending steps." / "This graphic panel is printed and designed with energetic colorways, then machine quilted. Finished with back corner tabs for easy hanging."
- Ukuran: 20" x 20"
- Tombol "Add to cart" (tidak diklik)
- "Zero interest 4 payments, or from $22.62/mo with shop" dengan tombol "View sample plans" (tidak diklik)
- Kontrol galeri "Open media … in modal" (tidak dibuka)

### 7.13 Halaman 404 / error
- /pricing, /blog, /careers, /about → "PAGE NOT FOUND" / "The page you're looking for has moved or no longer exists." + tombol "Continue shopping"; tidak redirect
- /contact (pendek) → halaman polos putih "Something went wrong." / "404 Not Found" / "Return to the previous page." (tanpa header/footer situs, tanpa redirect)

### 7.14 Footer (sama di semua halaman)
- Script besar "Cedar & Linen One"
- "Explore" — Shop, Customs, Journal
- "Follow" — Instagram (https://cedarlinenone.example), Substack (https://cedarlinenone.example)
- "Company" — About (/pages/about), Returns (/policies/refund-policy), Shipping (/policies/shipping-policy), Legal (/pages/legal)
- Newsletter: "Be the first to hear about new Cedar & Linen One and shop updates." + field "Email" + tombol "Sign up" (tidak digunakan)
- Baris bawah: "Designed & developed in-studio ❀ Well Cedar & Linen One LLC © 2026"
- Tidak ada alamat pos, nomor telepon, atau alamat email yang terlihat di footer — tidak tercatat

### 7.15 Harga / mata uang (persis seperti tertulis; situs hanya menulis "$", tidak ada kode mata uang yang dinyatakan)
- "$68.00" (Paloma Quilted Case, Design Your Own — grid Shop dan homepage)
- "$7.00" (Paloma Quilted Case, Digital Sewing Pattern — grid Shop)
- "$130.00" (Escala Wall Hanging — grid Shop, homepage, dan halaman produk, berlabel "Regular price")
- "from $22.62/mo" (teks cicilan di halaman produk Escala: "Zero interest 4 payments, or from $22.62/mo with shop")
- Tidak ada angka uang lain yang terlihat: tidak ada harga di item sold-out, tidak ada statistik, tidak ada contoh harga, tidak ada gaji, tidak ada jumlah ongkir atau pajak
- "Cart 0" adalah jumlah keranjang, bukan uang

## 8. KOMPONEN & INTERAKSI

- Header nav: tautan statis; "Notes" keluar ke Substack
- Grid produk: tile statis dengan nama, varian, harga atau "Sold out"
- Tab produk "DESCRIPTION / DETAILS / CARE": hanya DESCRIPTION yang terlihat; DETAILS dan CARE tidak dibuka — perilakunya tidak tercatat
- Tombol "Start designing" (Paloma): konfigurator tidak dibuka — tidak tercatat
- Tombol "Add to cart" (Escala): tidak diklik — tidak tercatat
- Tombol "View sample plans" (Escala): dialog tidak dibuka — tidak tercatat
- Kontrol galeri "Open media … in modal": tidak dibuka — tidak tercatat
- Tombol "Get started" (Commissions): tidak diklik — tujuannya tidak tercatat
- Link "Begin a project →" (homepage): tujuannya tidak tercatat
- Form Contact: field wajib "Name *", "Email *", "Phone number *", "Comment *", tombol "Send" — tidak diisi/dikirim
- Form newsletter footer: field "Email", tombol "Sign up" — tidak digunakan
- Keranjang "Cart 0": alur keranjang/checkout tidak terverifikasi
- Strip "Studio NOTES" dan carousel jurnal: layout berulang (carousel jurnal mengulang keempat kartunya, 12 salinan di struktur halaman); gerakan terus-menerus dan durasi tidak diukur — tidak tercatat
- Tidak ada accordion, filter/sort, pagination, atau "load more" yang teramati

### §8A — Tabel per gerakan animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Strip marquee "Studio NOTES" berulang di homepage | Saat halaman tampil | Frasa "Studio NOTES" mengulang di seluruh lebar; gerakan terus-menerus tidak diukur — tidak tercatat | 30 detik, linear (animation: po-marquee 30s linear infinite, custom.css) | B |
| 2 | Carousel jurnal homepage (4 judul, 12 salinan di struktur halaman) | Saat halaman tampil | Kartu jurnal berulang dalam layout carousel; auto-advance dan durasi tidak terverifikasi | tidak tercatat | B |
| 3 | Kontrol galeri produk "Open media … in modal" (halaman produk) | Klik kontrol (tidak dibuka saat observasi) | Isi dan perilaku modal tidak terverifikasi | tidak tercatat | B |
| 4 | Dialog "View sample plans" di halaman produk Escala | Klik tombol (tidak diklik saat observasi) | Isi dialog tidak terverifikasi | tidak tercatat | B |
| 5 | Tab produk "DESCRIPTION / DETAILS / CARE" (Paloma dan Escala) | Klik tab DETAILS / CARE (tidak diklik saat observasi) | Hanya DESCRIPTION yang terlihat; perilaku dan isi tab lain tidak terverifikasi | tidak tercatat | B |
| 6 | Tombol "Start designing" di halaman produk Paloma | Klik tombol (tidak diklik saat observasi) | Konfigurator dan harga/opsi-nya tidak terverifikasi | tidak tercatat | B |
| 7 | Tombol "Get started" di halaman Commissions | Klik tombol (tidak diklik saat observasi) | Tujuannya tidak tercatat | tidak tercatat | B |
| 8 | Tombol "Add to cart" di halaman produk Escala | Klik tombol (tidak diklik saat observasi) | Perilaku setelah klik tidak terverifikasi | tidak tercatat | B |
| 9 | Umpan balik submit form Contact ("Name *", "Email *", "Phone number *", "Comment *", tombol "Send") | Submit form (tidak diisi/dikirim saat observasi) | Pesan sukses / perilaku setelah submit tidak terverifikasi | tidak tercatat | B |
| 10 | Umpan balik signup newsletter footer (field "Email", tombol "Sign up") | Submit form (tidak digunakan saat observasi) | Pesan sukses / perilaku setelah submit tidak terverifikasi | tidak tercatat | B |
| 11 | Alur keranjang / checkout ("Cart 0") | Klik "Cart 0" / tambah ke keranjang (tidak dilakukan saat observasi) | Alur keranjang/checkout tidak terverifikasi | tidak tercatat | B |
| 12 | Loader / preloader | Saat halaman dimuat | Tidak ada loader yang teramati; kedelapan halaman langsung tampil ke kontennya | tidak tercatat | X |
| 13 | Pemutaran video | — | Tidak ada elemen video di situs; tidak ada video yang diputar | tidak tercatat | X |
| 14 | Counter animasi | — | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 15 | Kata berputar | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 16 | Efek reveal saat scroll | Scroll | Tidak ada efek scroll-triggered yang teramati di tampilan halaman diam | tidak tercatat | X |
| 17 | Efek hover | Hover | Tidak ada efek hover yang teramati | tidak tercatat | X |
| 18 | Efek kursor kustom | Gerakan kursor | Tidak ada perilaku kursor kustom yang teramati | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 18 gerakan/elemen.

## 9. ALUR

- Masuk homepage: langsung tampil ke hero (tidak ada loader, tidak ada entry gate)
- Header: Shop → /collections/all; Customs → /pages/commissions; Notes → Substack (keluar); About → /pages/about; "Cart 0" → alur keranjang tidak tercatat
- "Shop all →" → Shop; "Begin a project →" → tujuan tidak tercatat
- "Read →" (carousel jurnal dan daftar Journal) → Substack (keluar)
- Form Contact: isi "Name *" → "Email *" → "Phone number *" → "Comment *" → "Send" — pengiriman dan pesan sukses tidak tercatat (tidak diisi/dikirim)
- Newsletter footer: isi "Email" → "Sign up" — tidak digunakan, perilaku tidak tercatat
- Produk Paloma: "Start designing" → konfigurator tidak tercatat; TIDAK ada harga dan TIDAK ada "Add to cart" di halaman ini
- Produk Escala: "Add to cart" → tidak diklik; "View sample plans" → dialog tidak dibuka
- URL pendek /pricing, /blog, /careers, /about → halaman 404 bermerek Shopify; /contact (pendek) → halaman error putih

## 10. RESPONSIF

- Hanya desktop yang terverifikasi (viewport lebar 1919 px)
- Layout mobile/tablet: tidak tercatat (belum diverifikasi — jangan ditebak)

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing (/pricing = 404 "PAGE NOT FOUND" gaya Shopify)
- TIDAK ada matriks harga, nama plan, toggle bulanan/tahunan, free plan, dan trial di mana pun di situs
- TIDAK ada halaman About, Blog, atau Careers di URL pendek (/about, /blog, /careers = 404); padanan blog adalah "Journal" di /pages/journal
- TIDAK ada halaman kontak di /contact (pendek) — halaman error putih; form kontak hanya ada di /pages/contact
- TIDAK ada harga dan TIDAK ada tombol "Add to cart" di halaman produk Paloma
- TIDAK ada loader / preloader
- TIDAK ada elemen `<video>` di halaman mana pun yang dibuka
- TIDAK ada cookie banner / pop-up / modal yang muncul; tidak ada tombol cookie/consent yang diklik
- TIDAK ada alamat pos, nomor telepon, atau alamat email yang terlihat di footer atau di halaman Contact
- TIDAK ada H1 di homepage; tidak ada subtext hero atau tombol CTA hero
- TIDAK ada harga di item "Sold out" (hanya 3 dari 15 tile menampilkan harga)
- TIDAK ada sign-in di situs

## 12. YANG BELUM PASTI

- Teks lengkap dua paragraf homepage yang terpotong ("FOR SERIOUS LEISURE" dan "MADE TO ORDER" — terpotong di tampilan halaman)
- Isi halaman policy footer Returns (/policies/refund-policy), Shipping (/policies/shipping-policy), dan Legal (/pages/legal) — hanya URL-nya yang terverifikasi
- Teks lengkap artikel Journal/Substack mana pun (hanya judul, tanggal, dan standfirst di indeks Journal yang tercatat)
- Tujuan Instagram dan Substack (hanya URL-nya yang terverifikasi)
- Konfigurator Paloma "Start designing" dan harga/opsi-nya
- Tujuan tombol "Get started" di Commissions
- Tujuan link "Begin a project →" di homepage
- Dialog "View sample plans" dan kontrol galeri "Open media … in modal" di halaman Escala
- Tab DETAILS dan CARE di kedua halaman produk (hanya DESCRIPTION yang terlihat)
- Alur keranjang/checkout
- Durasi animasi apa pun, durasi loader, atau keberadaan video di luar halaman yang tercantum
- Konten apa pun di bawah fold di halaman About (link "Get in touch" berada di bawah teks yang terlihat)
- Layout di mobile atau viewport lain (hanya desktop, viewport lebar 1919 px)
- Halaman di balik sign-in (tidak ada yang ditemui — situs tidak menampilkan sign-in)
- Warna hex persis dan jenis font persis (hanya perkiraan visual yang tercatat)
