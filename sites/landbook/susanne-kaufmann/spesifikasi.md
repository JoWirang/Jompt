# SPESIFIKASI REPLIKA — Terra & Clay One

- URL: https://terraclayone.example (termbuat sebagai https://terraclayone.example)
- JENIS SITUS: Toko online / e-commerce skincare alami Austria
- Tanggal observasi: 27 Nov 2026 (10:35–10:37 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Terra & Clay One
- URL: https://terraclayone.example — termuat sebagai https://terraclayone.example
- Judul tab homepage: "Terra & Clay One | Skincare Powered By Nature – Terra & Clay One"
- Bahasa: Inggris. Ada tautan "GERMAN" untuk ganti bahasa. Harga dalam Euro.
- Jenis: toko online / e-commerce — skincare dan bodycare alami dari spa Alpine.

## §2. PETA SITUS

- Banyak halaman (toko Shopify).
- / (homepage) — termuat.
- /pricing — 404 (satu 404 bersama dengan /about, /careers).
- /about — 404 (satu 404 bersama).
- /blog — REDIRECT ke /blogs/journal (H1 "Journal", 50 artikel).
- /contact — REDIRECT ke /pages/contact-us (H1 "Contact Us", tanpa form).
- /careers — 404 (satu 404 bersama).
- Navigasi header: logo "Terra & Clay One" (kiri); "BLACK FRIDAY, FACE, BODY, GIFTS & SETS, ROUTINES, SPA, ABOUT" (tengah; FACE, BODY, GIFTS & SETS, ROUTINES, SPA, ABOUT adalah menu yang tertutup / collapsed); "SEARCH, WISHLIST, ACCOUNT, CART" (kanan). Ada tautan "Skip to content". Isi menu yang tertutup TIDAK diklik saat observasi.

## §3. DESAIN GLOBAL

- Latar: putih / krem (#FFFFFF / #F7F3EC perkiraan) untuk konten; bar promo hitam; header putih/krem.
- Teks: hitam di atas putih/krem; huruf kapital untuk heading section; harga dalam format "68€" (angka lalu simbol €).
- Font: sans-serif bersih untuk isi dan nav; serif untuk beberapa heading.
- Layout: full-width untuk hero split; konten tengah dengan padding sisi; grid produk carousel.
- Radius sudut: kecil untuk kartu produk; tombol persegi.
- Dialog cookie dan pop-up kompetisi adalah overlay tetap di tengah yang meredupkan halaman (lihat §4).

## §4. HEADER / NAVIGASI / DIALOG

- Promo bar (hitam, dua baris): "YOUR GIFT: SKINCARE SET & TRAVEL BAG WITH ORDERS OVER €180" dan "BLACK FRIDAY: 25% OFF". Promo bar hilang setelah scroll pertama.
- Header (bar putih/krem): logo "Terra & Clay One" kiri; navigasi tengah "BLACK FRIDAY, FACE, BODY, GIFTS & SETS, ROUTINES, SPA, ABOUT"; kanan "SEARCH, WISHLIST, ACCOUNT, CART". Header STICKY — tetap terlihat di atas di setiap screenshot saat scroll.
- Dialog cookie — hadir di SEMUA halaman yang dikunjungi, di tengah halaman. Heading (level 2): "Your cookie settings". Teks persis: "We use cookies and similar technologies to ensure our website functions properly, enhance your shopping experience, analyse website usage, and assist in our marketing efforts. For more information about how we use cookies and process your personal data, please see our Cookie Policy and Privacy Policy." Tombol: "Accept all", "Reject Optional Cookies", "Manage Preferences". TIDAK ADA tombol tutup (×) yang terlihat. Dialog TIDAK ditutup.
- Pop-up kompetisi — muncul saat scroll di homepage (pertama kali terlihat jelas setelah beberapa langkah scroll; TIDAK terlihat di tampilan awal). Heading (level 1): "WIN our 2026 Advent Calendar". Teks: "Join our community for 10% off your first order AND a chance to win our 2026 Advent Calendar - tell us about your skincare ritual to tailor your experience." Field email ("Enter your email"), tombol "SIGN UP FOR 10% OFF AND A CHANCE TO WIN", catatan "By signing up, you are agreeing to receive marketing from Terra & Clay One. You can unsubscribe at any time.", baris "Competition closes on 30th November 2026.", dan tombol "Not right now". Pemicu / waktu muncul persis TIDAK terukur.
- Kedua overlay fixed / di tengah dan tetap di tempat sementara halaman di belakang di-scroll; halaman di belakang meredup. Setelah pop-up muncul, upaya scroll di dalam konten utama ditolak sebagai "covered", dan tombol End TIDAK menggerakkan halaman — jadi bagian paling bawah homepage (area footer) TIDAK terlihat di viewport; detail footer di §9 diambil dari page text / DOM, bukan dari screenshot bawah halaman.

## §5. HOMEPAGE — URUTAN SECTION

1. Promo bar (lihat §4).
2. Header / navigasi (lihat §4).
3. Hero — gambar split: kiri lanskap pegunungan Alpine; kanan tekstur krim putih dengan teks sangat besar "25% OFF" dan ikon burung merah kecil di atas "%". H1, persis: "Black Friday is here". Subheading, persis: "Enjoy 25% off skincare and bodycare, developed with decades of expertise from our Alpine spa." Tombol hero: "Shop Black Friday". Catatan: pop-up kompetisi juga berisi heading level 1, "WIN our 2026 Advent Calendar" — jadi dua H1 ada di halaman saat pop-up terbuka.
4. USP banner: "Powerful Natural Ingredients", "Complimentary Shipping Available", "Made in Austria and Switzerland" (masing-masing dengan tanda centang).
5. "25% off our bestsellers" (heading level 2) — carousel produk dengan tautan "Shop All". Setiap kartu punya "Add to Bag", "Add to wishlist", rating bintang, dan deskripsi singkat.
6. "Your gift: a spa routine on the go" (level 2) — "A skincare set with four travel sizes for face and body, complete with a cosmetic bag. Worth €70, yours free with orders over €180. For a limited time." Tombol: "Shop now".
7. "25% off new arrivals" (level 2) — carousel produk kedua.
8. "Our story began in the spa – where effective skincare must deliver both visible results and a deeply restorative experience" (level 2) — tautan/tombol: "Learn More".
9. "Precision formulas proven by science" (level 2) — "For more than two decades, we have drawn inspiration from the resilience of Alpine botanicals – plants that thrive in the harshest conditions. Every formula is developed with precision and tested both clinically and in the real-world environment of our spa."
10. "What Our Customers Say" (level 2) — tujuh kartu review 5 bintang (lihat §6).
11. "Shop by Collection" (level 2) — "Face Care", "Body Care", "Bath", "Sets", masing-masing dengan tautan "Read more".
12. "Become a Terra & Clay One Insider" (level 2) — teks program loyalitas (lihat §6) dan tautan "Join Now".
13. "Subscribe to our newsletter" — "Receive 10% off and be the first to hear about new launches, exclusive offers and expert skincare advice." Field email ("Enter your email", wajib) dan tombol "Subscribe". (TIDAK diisi.)
14. Instagram carousel — posting oleh susannekaufmann_ bertanggal 26, 22, 21, dan 17 November 2026, dengan catatan "25 more posts loaded" dan kontrol "Scroll gallery to next page".
15. Footer (lihat §9).

## §6. HARGA & STATISTIK

- Mata uang: EUR; harga ditulis seperti "68€" (angka lalu €).
- Bestsellers — harga asli lalu harga sale (rating di dalam kurung):
  - Bath for the Senses 68€ / 51€ (4.9)
  - Nutrient Serum 132€ / 99€ (4.9)
  - Body Butter 70€ / 52€ (4.9)
  - Soothing Toner 42€ / 31€ (4.9)
  - Hyaluron Serum 132€ / 99€ (5.0)
  - Lip Oil 39€ / 29€ (4.9)
  - Face Oil 82€ / 61€ (4.9)
  - Body Scrub for the Senses 65€ / 48€ (4.7)
  - Advanced Anti-Ageing Rich Cream 110€ / 82€ (4.8)
  - Eye Rescue Serum 98€ / 73€ (4.9)
  - Body Wash for the Senses 36€ / 27€ (4.9)
  - Body Butter for the Senses 70€ / 52€ (4.9)
  - Badge yang tampil: "BESTSELLER" dan/atau "NEW IN". Satu kartu (Body Butter for the Senses) juga menampilkan elemen video.
- New arrivals:
  - Collagen Mousse 60€ / 45€ (4.7)
  - Ectoin Barrier Repair Moisturiser SPF 50 78€ / 58€ (4.9)
  - Body Wash for the Senses 36€ / 27€ (4.9, diulang)
  - Lip Oil 39€ / 29€ (4.9, diulang)
  - Foot Cream 42€ / 31€ (4.8)
  - Body Scrub for the Senses 65€ / 48€ (4.7, diulang)
- Klaim / angka lain: "For more than two decades…"; rating produk 4.7, 4.8, 4.9, dan 5.0 dari 5 bintang; "Worth €70" (set hadiah); "2000 points for referring a friend, and they'll receive 20% off their first order" (program Insider); "Receive 10% off" (newsletter); "25% OFF" (Black Friday); "orders over €180" (ambang hadiah).
- TIDAK ADA statistik situs numerik lain (seperti jumlah pelanggan atau angka tahun dalam bentuk angka).
- Review, semua ★★★★★ (5 bintang): Martina P. — Bath for the Senses; Milioti K. — Nutrient Serum; Terra & Clay One N. — Advanced Anti-Ageing Light Cream; Eliane B. S. — Body Butter for the Senses; J. D. — Nourishing Eye Cream; Morag C. — AHA Enzyme Body Lotion; Jelena V. — Glow Mask. Teks kutipan review TERPOTONG di pembacaan halaman (mis. "Bath of the Senses is a wonderful experience for both body and mind. It provides pure relaxation an…") dan sebagian tertutup dialog, jadi teks kutipan lengkap TIDAK dapat diverifikasi — hanya nama, produk, dan rating yang dibangun, plus catatan "quote text not verified".

## §7. HOMEPAGE — DETAIL LAIN

- Reload (sekali): setelah reload halaman identik isinya: promo bar, header, hero ("Black Friday is here"), USP banner, dan bestseller dengan harga yang sama. Perbedaan: dialog cookie muncul lagi segera, di tengah, dengan teks dan tombol yang sama; pop-up "WIN our 2026 Advent Calendar" TIDAK muncul lagi setelah reload (tidak ada pop-up di halaman yang di-reload). TIDAK ADA loader saat reload.
- Animasi / gerakan: TIDAK ADA animasi atau gerakan dengan durasi yang bisa diukur yang teramati. Hero dan gambar produk statis di screenshot; carousel TIDAK terlihat berpindah otomatis selama observasi, dan TIDAK ADA video yang terlihat diputar. Satu-satunya perubahan antar tampilan adalah munculnya dialog cookie dan lalu pop-up kompetisi. Durasi TIDAK dinyatakan — tidak ada yang bisa diukur.

## §8. SUBPAGE

### /pricing, /about, /careers — SATU 404 bersama

- TIDAK ADA redirect. URL akhir: https://terraclayone.example /about, /careers. Judul tab: "404 Not Found – Terra & Clay One".
- H1, persis: "404, Sorry we can’t find what you’re looking for..." (heading diakhiri "..." seperti yang ditampilkan).
- Isi: "If you've typed in the URL directly, please make sure the spelling is correct. If you clicked on a link to get here, the link is either outdated or no longer exists." Tombol: "Shop now".
- Setiap halaman 404 juga menampilkan header / promo bar, section newsletter, carousel Instagram, dan footer lengkap yang sama, dan dialog cookie muncul di masing-masing. Ketiga halaman 404 identik dalam layout dan wording; hanya URL di address bar yang berbeda.
- Di build, ketiga path memakai 404.html yang sama (satu 404 bersama).

### /blog → /blogs/journal

- REDIRECT ke https://terraclayone.example Judul tab: "Blog | Terra & Clay One – Terra & Clay One". H1: "Journal".
- Intro, persis: "Welcome to our journal, a place to discover expert skincare, wellbeing and lifestyle advice. From key ingredient stories to beauty rituals, inspiration, and news from behind the scenes of the brand. Scroll down to discover more or filter by topic to help find what you’re looking for."
- Filter: "All, Wellbeing & Lifestyle, Skin Knowledge, Living Responsibly, In Conversation With".
- Page text mencantumkan 50 kartu artikel, masing-masing berlabel "BLOG" dengan waktu baca 1–14 menit, mis. "Formulated Without Microplastics: Our Standard, Explained" (4MIN READ), "Why Hyaluronic Acid Isn't a Percentage Game" (3MIN READ), "Understanding Exfoliation: A Guide to AHAs, BHAs, and Enzymes" (4MIN READ), "Age Restorative Care: A Holistic Approach" (3MIN READ), "The Art of Layering Serums for Different Skincare Needs" (4MIN READ). Dialog cookie menutupi sebagian intro dan gambar artikel di viewport.
- Di build, /blog memakai blog.html dengan 5 artikel contoh yang terverifikasi di atas + catatan bahwa page text mencantumkan 50 kartu artikel (judul lengkap kartu 6–50 TIDAK terverifikasi satu per satu).

### /contact → /pages/contact-us

- REDIRECT ke https://terraclayone.example Judul tab: "Contact Us | Terra & Clay One – Terra & Clay One". H1: "Contact Us". TIDAK ADA form kontak di halaman.
- Detail, persis: Telephone: +43 664 4673638; Email: hello@terraclayone.example; Opening Hours: Monday - Friday: 8:00 - 17:00 CET; Saturday - Sunday: Closed; Lokasi: "Terra & Clay One Kosmetik GmbH, Brugg 35, 6870 Bezau, Austria" dan "Terra & Clay One Ltd, Floor 3, 179 Tottenham Court Road, London, W1T 7NZ, United Kingdom"; "For Marketing & PR Enquiries: hello@terraclayone.example"; "For Wholesale Enquiries: hello@terraclayone.example". Section newsletter, Instagram, dan footer mengikuti, seperti di homepage.
- Di build, /contact memakai contact.html.

## §9. FOOTER

- Kolom: "About Us" — OUR STORY, OUR SKINCARE, ABOUT Terra & Clay One, INGREDIENTS GLOSSARY, Terra & Clay One SPAS, SUSTAINABILITY, BLOGS. "Information" — TERMS & CONDITIONS, PRIVACY POLICY, COOKIE POLICY, MANAGE COOKIES, TERMS OF USE, CAREERS, LEGAL GUARANTEE. "Help" — CONTACT US, SHIPPING, RETURNS, FAQS, WITHDRAWAL. "Useful Links" — STORE AND SPA LOCATOR, ACCOUNT, LOYALTY & REWARDS, SUBSCRIPTIONS. "Follow us" — INSTAGRAM, FACEBOOK, TIK TOK, PINTEREST.
- "You are currently shopping in English. Switch language?" dengan tautan "GERMAN". "Prices are shown in Euro. Change currency?" — pemilih mata uang disetel ke "EUR (€)", dengan opsi CAD (dollar), CHF (CHF), SGD (dollar), GBP (£), US dollar. (Opsi "USD ($)" di situs asli ditulis deskriptif "US dollar" di build, sesuai keputusan Jo 26 Nov 2026; literal dicatat di sini dan di laporan beda.)
- Copyright, persis: "© Terra & Clay One 2026".
- Ikon pembayaran: American Express, Apple Pay, Bizum, Google Pay, Klarna, Maestro, Mastercard, MB WAY, MobilePay, PayPal, Satispay, Shop Pay, Union Pay, Visa.
- TIDAK ADA alamat email, nomor telepon, atau alamat pos yang muncul di footer itu sendiri. Detail itu hanya muncul di halaman Contact (lihat §8).

## §10. KOMPONEN & INTERAKSI

- Dialog cookie: tetap di tengah di semua halaman; tombol "Accept all" / "Reject Optional Cookies" / "Manage Preferences" TIDAK diklik; TIDAK ADA tombol tutup yang terlihat.
- Pop-up kompetisi: muncul saat scroll; tombol "SIGN UP FOR 10% OFF AND A CHANCE TO WIN" dan "Not right now" TIDAK diklik; field email TIDAK diisi.
- Header sticky; promo bar TIDAK sticky.
- Carousel produk: TIDAK terlihat berpindah otomatis; kontrol carousel TIDAK diklik.
- Menu header yang tertutup (FACE, BODY, GIFTS & SETS, ROUTINES, SPA, ABOUT): TIDAK dibuka.
- Form newsletter: TIDAK diisi / dikirim.
- Loader: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog cookie tetap di tengah di semua halaman | Load | Dialog "Your cookie settings" hadir di tengah di setiap halaman yang dikunjungi (homepage, 404, journal, contact), tetap di tengah saat scroll; TIDAK ada tombol tutup (x) yang terlihat | Tidak ditiming | Terverifikasi |
| 2 | Pop-up kompetisi muncul saat scroll | Scroll | Pop-up "WIN our 2026 Advent Calendar" TIDAK terlihat di tampilan awal; muncul sendiri setelah beberapa langkah scroll, tetap di tengah, halaman di belakang meredup | Tidak ditiming | Terverifikasi |
| 3 | Header sticky | Scroll | Header putih/krem tetap terlihat di atas di setiap screenshot saat scroll; promo bar hitam hilang dari pandangan setelah scroll pertama | Tidak ditiming | Terverifikasi |
| 4 | Promo bar hilang saat scroll | Scroll | Promo bar hitam di atas ("YOUR GIFT: SKINCARE SET & TRAVEL BAG WITH ORDERS OVER €180" / "BLACK FRIDAY: 25% OFF") hilang setelah scroll pertama | Tidak ditiming | Terverifikasi |
| 5 | Pop-up kompetisi TIDAK muncul lagi setelah reload | Reload | Setelah reload, dialog cookie muncul lagi dengan teks dan tombol yang sama; pop-up "WIN our 2026 Advent Calendar" TIDAK muncul lagi (tidak ada pop-up di halaman yang di-reload) | Tidak ditiming | Terverifikasi |
| 6 | Pemicu / waktu muncul pop-up kompetisi | Scroll / waktu | Saat / pemicu persis pop-up TIDAK terukur; apakah muncul lagi setelah jeda lebih lama juga TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Carousel produk auto-advance | Otomatis | Carousel bestseller dan new arrivals TIDAK terlihat berpindah otomatis selama observasi; gambar hero dan produk statis di screenshot | Tidak ditiming | BELUM terverifikasi |
| 8 | Video di kartu Body Butter for the Senses | Load | Satu kartu produk menampilkan elemen video; video TIDAK terlihat diputar selama observasi | loop + muted + playsInline terverifikasi, tanpa autoplay (3 <video> di HTML mentah) | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader atau spinner saat load awal maupun reload; hero langsung tampil (satu gambar masih loading saat screenshot pertama diambil: "1 pending") | Tidak ada | TIDAK ada |
| 10 | Animasi gerakan dengan durasi terukur | Scroll / load | TIDAK ADA gerakan dengan durasi yang bisa diukur yang teramati; satu-satunya perubahan antar tampilan adalah munculnya dialog cookie dan lalu pop-up kompetisi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: TIDAK ADA alur form / transaksi yang diuji. Newsletter dan pop-up kompetisi — TIDAK diisi / dikirim.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Teks lengkap ketujuh kutipan review pelanggan (terpotong di pembacaan halaman dan sebagian tertutup dialog).
- Teks lengkap beberapa deskripsi produk (terpotong di pembacaan halaman, mis. Bath for the Senses, Nutrient Serum).
- Saat / pemicu persis pop-up kompetisi, dan apakah muncul lagi setelah jeda lebih lama; pop-up TIDAK muncul lagi pada satu reload.
- Durasi animasi apa pun — TIDAK ADA gerakan dengan durasi yang bisa diukur yang teramati.
- Footer seperti yang terlihat di paling bawah viewport homepage — scroll terblokir setelah overlay terbuka, jadi wording footer diambil dari page text / DOM, bukan dari screenshot bawah halaman.
- Isi di balik menu header yang tertutup (FACE, BODY, GIFTS & SETS, ROUTINES, SPA, ABOUT), di balik "Manage Preferences", dan di balik tautan "Read more" / "Learn More" — TIDAK ADA yang diklik.
- Apakah /about, /pricing, atau /careers ada di bawah slug lain (mis. tautan footer OUR STORY / CAREERS TIDAK diikuti); hanya lima path persis di atas yang diuji.
- Opsi pemilih mata uang "USD ($)" di situs asli ditulis deskriptif "US dollar" di build; literal dicatat di §9 dan laporan beda.
- Tampilan mobile / tablet TIDAK terverifikasi.
