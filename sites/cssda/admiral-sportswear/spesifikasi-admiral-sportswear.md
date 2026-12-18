# Spesifikasi — Meridian Studio Digital (batch 244, #1220)

Situs: https://meridianstudiodigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://meridianstudiodigital.example — judul "Meridian Studio Digital Sports | Teamwear and Meridian Studio Digital Clothing".
- Tidak ada panel pemblokir yang SEEN (tidak ada banner cookie, modal, pop-up, dinding sign-in, pemeriksaan bot).
- Fixed: TIDAK ADA elemen yang teramati tetap fixed di semua posisi scroll; header (logo Meridian Studio Digital, "ELITE CLUBS / PERFORMANCE / KIT BUILDER / LIFESTYLE / RETRO / COLLABS / BLACK FRIDAY", "Search our store", keranjang "0", bar hitam atas "Contact", "Account", "United States (US dollar $)" deskriptif) SEEN di atas pada pemuatan pertama dan setelah scroll pertama, TIDAK terlihat di screenshot tengah halaman/footer kemudian.
- Bar atas situs asli menampilkan literal "United States (USD $)" — di replika ditulis deskriptif "United States (US dollar $)" sesuai aturan mata uang; literal dicatat di §12 + laporan-beda.
- Hero: pemuatan pertama area putih kosong besar (2 gambar pending), "SALE: Black November" + tombol biru "SHOP NOW" kiri bawah, teks vertikal "BLACK NOVEMBER SALE" di tepi kiri; tampilan kemudian hero ter-load: latar hitam bertekstur, besar "BLACK FRIDAY NOVEMBER", "SALE: Black November", "SHOP NOW", slide berikutnya "Meridian Studio Digital PERFORMANCE" mengintip di tepi kanan.
- H1 beranda: TIDAK ADA di atas — tidak ada H1 di area hero/atas; listing memuat dua H1 kemudian, keduanya SEEN: "New In Training" dan "Journal".
- Ringkasan: Meridian Studio Digital menyediakan solusi teamwear lengkap; program Elite Club untuk klub sepak bola akar rumput; Kit Builder; rangkaian Retro replika desain ikonik; kolaborasi; koleksi Lifestyle; rangkaian Performance; produk training baru; artikel Journal.
- Heading dalam urutan: H2 "Join the Meridian Studio Digital Team" (SEEN); H2 "Become An Meridian Studio Digital Elite Club" (listing-only); H2 "Meridian Studio Digital Kit Builder" (SEEN); H2 "Latest Testimonials" (SEEN); H2 "Retro" (SEEN); H2 "Collabs" (SEEN); H3 "Static Riot x Meridian Studio Digital" (SEEN); H3 "Harbor Comets x Meridian Studio Digital" (listing-only); H2 "Lifestyle" (SEEN); H2 "Performance" (SEEN); H3 "Matchday" (SEEN); H3 "Training" (SEEN); H1 "New In Training" (SEEN); H1 "Journal" (SEEN); H2 "Join the team and get 10% off" (SEEN, footer); H3 "Follow us" (SEEN, footer).
- Produk + harga listing-only (tidak terbaca jelas di screenshot), dalam mata uang Amerika Serikat seperti ditunjukkan "$": Retro 8 kemeja ($67.00/$67.00/$62.00/$62.00/$61.00/$61.00/$67.00/$67.00); Lifestyle 8 item dengan pasangan harga jual; New In Training 10 item. Harga memakai simbol "$" dan ditulis apa adanya.
- Artikel Journal: "Saltport FC x Meridian Studio Digital 1976-80 Retro Football Collection"; "Charnwood Athletic 1991-92 Meridian Studio Digital Retro Kit Release"; "Meridian Studio Digital Club: Beckwood Town FC"; "Meridian Studio Digital Club: Wingfield & Finmoor FC".
- Nama testimoni saja: Dan Lowry, Callum Mercer, Joe Shaw — SEEN di carousel testimoni; testimoni lain jika ada tidak terlihat. Teks kutipan TIDAK terverifikasi dan TIDAK dibangun.
- Footer: tidak ada email/telepon/alamat pos; SEEN/terdaftar "Join the team and get 10% off", "Become part of the Meridian Studio Digital team and receive 10% OFF your first order plus get all our latest news and deals", "Email address", "Enter your email address", "SIGN UP", "Follow us", "Shop Safely" / "Safe & secure payments.", "10% off your first order" / "When you join the Meridian Studio Digital team.", "5 Star Reviews" / "Across hundreds of reviews", "© 2005 - 2026, Meridian Studio Digital Sports", "Registered in England with company number 00000000 and VAT registration number GB000000000", "Store theme by Flock"; grup tautan Information (Withdrawal, Delivery & Returns, Terms & Conditions, Privacy Policy, Terms Of Service), Company (About Us, Journal, Meridian Studio Digital History, Contact Us), Quick Links (Club Shops, ELITE Club, Kit Builder, Teamwear Catalogue, Testimonials); opsi pembayaran termasuk Card One, Phone Pay, Bank Link, Quick Transfer, Dine Card, Explore Card, Web Pay, Bank Direct, Debit One, Card Two, Mobile Way, Tap Pay, Store Pay, Unity Card, Card Three.
- Jumlah video dan iframe dari listing halaman: 0 video, 1 iframe ("Customer reviews powered by ReviewStar").
- /pricing, /about, /blog, /careers: semua halaman 404 (judul "404 Not Found - Meridian Studio Digital Sports", H1 "Page not found" SEEN + "Sorry, we couldn't find that page." + tautan "Click here" ke beranda). /contact dialihkan ke /pages/contact (H1 "Contact Us" SEEN + H2 "Customer Service" + H2 "B2B Enquiries").

## §2 Struktur halaman
- `index.html` — beranda (bar atas + header tidak-fixed + hero + Join the Meridian Studio Digital Team + Elite Club + Kit Builder + Latest Testimonials + Retro + Collabs + Lifestyle + Performance + New In Training (H1) + Journal (H1) + panel iframe ReviewStar + footer).
- `pricing.html` — halaman 404 (H1 "Page not found" SEEN + "Sorry, we couldn't find that page." + "Click here").
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman CONTACT (H1 "Contact Us" SEEN + H2 "Customer Service" + H2 "B2B Enquiries" + opsi layanan + wilayah B2B).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (header tidak-fixed; bar atas hitam; logo Meridian Studio Digital biru).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: bar hitam atas "Contact", "Account", "United States (US dollar $)" deskriptif; bar putih logo biru "Meridian Studio Digital", nav, "Search our store", keranjang "0".
- H1: TIDAK ADA di atas; dua H1 kemudian ("New In Training", "Journal") keduanya SEEN.
- Ringkasan: Meridian Studio Digital menyediakan solusi teamwear lengkap (lihat §1).
- Heading dalam urutan halaman (SEEN kecuali dicatat listing-only): H2 "Join the Meridian Studio Digital Team"; H2 "Become An Meridian Studio Digital Elite Club" (listing-only); H2 "Meridian Studio Digital Kit Builder"; H2 "Latest Testimonials"; H2 "Retro"; H2 "Collabs"; H3 "Static Riot x Meridian Studio Digital"; H3 "Harbor Comets x Meridian Studio Digital" (listing-only); H2 "Lifestyle"; H2 "Performance"; H3 "Matchday"; H3 "Training"; H1 "New In Training"; H1 "Journal"; H2 "Join the team and get 10% off" (footer); H3 "Follow us" (footer).
- Produk Retro (listing-only): "Charnwood Athletic 1991-92 Retro Home Shirt" $67.00; "Charnwood Athletic 1991-92 Retro Away Shirt" $67.00; "Brickford City 1993-94 Retro Yellow Away Shirt" $62.00; "Brickford City 1994-95 Retro Home Shirt" $62.00; "Northam County 1983-86 Retro Home Shirt" $61.00; "Barnfield 1998-99 Retro Away Shirt" $61.00; "Barnfield 1999-00 Retro Home Shirt" $67.00; "Barnfield 1999-00 Retro Away Shirt" $67.00.
- Produk Lifestyle (listing-only): "Meridian Studio Digital 1914 Knit Shirt - Off-White" $14.00/$61.00 SALE; "Panel Short - Black" $14.00/$47.00 SALE; "Meridian Studio Digital Football Shirt" $14.00/$67.00 SALE; "Panel T-Shirt - White" $7.00/$47.00 SALE; "Panel T-Shirt - Black" $7.00/$47.00 SALE; "Panel Hoodie - Black" $21.00/$87.00 SALE; "Panel Sweatshirt - Green" $14.00/$81.00 SALE; "Meridian Studio Digital x Static Riot Football Shirt" $81.00, "SELLING FAST"/"SOLD OUT".
- Produk New In Training (listing-only): "Meridian Studio Digital Backpack" $21.00/$27.00; "Meridian Studio Digital Beanie Hat - Black" $21.00; "Meridian Studio Digital Beanie Hat - Navy" $21.00; "Meridian Studio Digital Holdall" $25.00/$33.00; "Edge Training 1/4 Zip Adults - Black/Charcoal/Navy" $39.00/$51.00 masing-masing; "Edge Training 1/4 Zip Juniors - Black/Charcoal/Navy" $30.00/$39.00 masing-masing.
- Artikel Journal: 4 judul (lihat §1).
- Nama testimoni: Dan Lowry, Callum Mercer, Joe Shaw (SEEN di carousel testimoni; teks kutipan tidak terverifikasi).
- Footer: "© 2005 - 2026, Meridian Studio Digital Sports", nomor perusahaan 00000000, VAT GB000000000; grup tautan Information/Company/Quick Links; opsi pembayaran (lihat §1).
- Area kosong: pemuatan pertama hero blank putih 2 pending; tampilan scroll kemudian gambar produk gagal, ubin putih kosong — 2 tidak tersedia di satu tampilan Retro/Lifestyle, 6 di tampilan lain — nama produk tetap ada di listing.

## §4 Sub-halaman
- /pricing: H1 "Page not found" (SEEN) + "Sorry, we couldn't find that page." + tautan "Click here" ke beranda; 404, retry sekali, sama.
- /about: H1 "Page not found" (SEEN), 404 yang sama; Tentang/Jurnal asli di URL berbeda — footer "About Us"/"Journal", /pages/contact — tidak dibuka, di luar URL yang ditugaskan.
- /blog: H1 "Page not found" (SEEN), 404 yang sama.
- /contact: dialihkan ke https://meridianstudiodigital.example H1 "Contact Us" (SEEN); H2 "Customer Service" + H2 "B2B Enquiries" (SEEN); opsi layanan pelanggan "Delivery & Returns", "Product Information", "Press and Media"; wilayah B2B "Europe, Middle East, Africa", "North America, South America", "Asia, Oceania", "Greece", "China, Japan, South Korea", "South Africa"; tidak ada email/telepon di atas.
- /careers: H1 "Page not found" (SEEN), 404 yang sama.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing; 1 di HTML mentah. Gambar: 97 `<img>` di HTML mentah.
- Gerakan: carousel hero berubah antar tampilan (blank → slide "SALE: Black November" → slide "Meridian Studio Digital PERFORMANCE", slide berikutnya mengintip); tidak ada durasi yang teramati di browser (interval 6 detik terukur dari HTML mentah).
- Loading: pemuatan pertama hero blank putih 2 pending; tampilan kemudian gambar produk gagal, ubin putih kosong — 2 tidak tersedia di satu tampilan Retro/Lifestyle, 6 di tampilan lain. Varian reload: URL/judul sama; hero ter-load (hitam "BLACK FRIDAY NOVEMBER") alih-alih blank; nav/heading/footer sama.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: var(--font-family-base) / var(--font-family-heading) — nilai tidak ditemukan di 22 file CSS yang diambil ("tidak tercatat di CSS yang diambil").
- Warna token: tidak dicatat rinci (CSS store platform minified) — build memakai tema terang dengan logo Meridian Studio Digital biru dan tombol "SHOP NOW" biru, sesuai deskripsi observasi.
- Elemen utama: .site-header position:sticky top:0 di CSS (KONFLIK dengan browser — build mengikuti browser); .cookie-alert position:fixed bottom-left di CSS (tidak ada banner cookie yang teramati di browser); .section-quick-cart position:fixed (laci keranjang).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): HANYA swiper-preloader-spin 1s infinite linear.
- Transisi: .12s transform ease-in-out, .2s transform/left/right/top, .3s opacity, all linear .3s, var(--transition-duration)/var(--transition-timing), opacity linear .3s, width var(--duration) linear; --duration .4s; nilai var(--transition-duration) / var(--transition-timing) tidak ditemukan di 22 file CSS yang diambil.
- Keyframes: swiper-preloader-spin saja.
- Easing: ease-in-out ×1.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- Slideshow hero: autoplay="6000" (6 detik) di HTML mentah — interval carousel hero terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (konflik CSS sticky vs browser tidak-fixed) | tidak tercatat (CSS .site-header position:sticky top:0, tetapi header tidak fixed teramati di browser — build mengikuti browser) | tidak tercatat | Belum terverifikasi |
| 2 | Carousel hero (autoplay 6000) | 6 detik (autoplay="6000" di HTML mentah, terverifikasi) | tidak tercatat | Belum terverifikasi |
| 3 | Putaran preloader (swiper-preloader-spin) | 1 detik (swiper-preloader-spin 1s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Transisi umum berbasis var | tidak tercatat (nilai var(--transition-duration) dan var(--transition-timing) tidak ditemukan di 22 file CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 5 | Banner cookie (.cookie-alert) | tidak tercatat (position:fixed bottom-left di CSS, tetapi tidak ada banner cookie yang teramati di browser) | tidak tercatat | Belum terverifikasi |
| 6 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 7 | 1 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |
| 9 | Keranjang cepat fixed (.section-quick-cart) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Transisi lebar (width var(--duration)) | 0,4 detik (width var(--duration) linear, --duration .4s, terverifikasi di CSS) | linear | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 11/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing ("Customer reviews powered by ReviewStar"); 1 di HTML mentah. Gambar: 97 `<img>` di HTML mentah.
- Area kosong: pemuatan pertama hero blank putih 2 pending; ubin produk putih kosong (2 dan 6 tidak tersedia di dua tampilan).

## §10 Testimoni
- Nama testimoni SAJA: Dan Lowry, Callum Mercer, Joe Shaw (SEEN di carousel testimoni). Teks kutipan TIDAK terverifikasi dan TIDAK dibangun — dibangun panel catatan "teks kutipan tidak terverifikasi".

## §11 Harga
- Semua harga memakai simbol "$" dan ditulis apa adanya: Retro $61.00–$67.00; Lifestyle $7.00–$81.00 (dengan pasangan harga jual); New In Training $21.00–$51.00 (dengan pasangan harga jual). Semua harga listing-only (tidak terbaca jelas di screenshot) — dibangun sesuai listing.
- Bar atas situs asli menampilkan literal "United States (USD $)" — di replika ditulis deskriptif "United States (US dollar $)" sesuai aturan mata uang; literal dicatat di §12 + laporan-beda.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×3 ("SALE: Black November", "New In Training", "Journal") vs listing ×2 ("New In Training", "Journal") — build mengikuti listing (dua H1, tanpa H1 di atas), menunggu Moy.
- Raw vs browser — header: CSS .site-header position:sticky top:0, tetapi header TIDAK fixed teramati di browser (tidak terlihat di tengah/bawah halaman) — build mengikuti browser (header tidak fixed), menunggu Moy.
- Raw vs browser — cookie: .cookie-alert position:fixed bottom-left di CSS, tetapi TIDAK ADA banner cookie yang teramati di browser — tidak dibangun, menunggu Moy.
- Raw vs browser — video/iframe: 0/1 di listing dan mentah — sama.
- Literal mata uang di situs: "United States (USD $)" ×2 di HTML mentah + `currency_code: 'USD'` di JS — di replika ditulis deskriptif "United States (US dollar $)" sesuai aturan mata uang (keputusan Jo 26 Nov 2026).
- Nilai var(--transition-duration) / var(--transition-timing) / var(--font-family-base) / var(--font-family-heading) tidak ditemukan di 22 file CSS yang diambil — "tidak tercatat di CSS yang diambil".
