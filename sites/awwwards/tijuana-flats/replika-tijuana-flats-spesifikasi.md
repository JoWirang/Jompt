# SPESIFIKASI REPLIKA 1:1 — Pantry & Co

- **URL situs:** https://pantryco.example
- **JENIS SITUS:** Restoran Tex-Mex / company profile + pemesanan online (menu, lokasi, catering, specials, contact; pemesanan lewat subdomain pantryco.example yang didukung Olo)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual langsung oleh Agot, 05:33–05:42 +03, batch 3 proyek 2145 template)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch3-2026-11-26.md`, bagian "13. Pantry & Co"
- **Catatan:** hex adalah perkiraan visual. Tidak ada preview image yang digenerate untuk replika ini.

---

## 1. IDENTITAS

- **Nama situs:** Pantry & Co
- **URL:** https://pantryco.example
- **Jenis situs:** Restoran Tex-Mex AS — homepage + Menu, Locations, Our Story, Catering, Specials, Contact Support, dan situs pemesanan terpisah (pantryco.example, didukung Olo).
- **Tanggal observasi:** 26 Nov 2026
- **Mata uang:** dolar ($). Satu-satunya harga di homepage adalah harga promo; halaman Menu menampilkan kalori, bukan harga, dan harga dinyatakan bervariasi per lokasi.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru dulu: homepage + Menu, Locations, Our Story, Catering, Specials, Order, Contact Support.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Menu | /menu | Nav "MENU & NUTRITION" |
| Locations | /locations | Nav "LOCATIONS" / "FIND A LOCATION" |
| Our Story | /story | Nav "ABOUT" → "OUR STORY" (catatan: tebakan /about/our-story/ mengembalikan "Page not found") |
| Catering | /catering | Nav "CATERING" |
| Specials | /promotions/specials-and-deals | Baris atas "SPECIALS" |
| Order | pantryco.example | Tombol "ORDER NOW" (didukung Olo) |
| Contact Support | /contact | Footer "CONTACT SUPPORT" |
| Just In Queso Foundation | (URL tidak tercatat) | Nav "ABOUT" → "JUST IN QUESO FOUNDATION" — tidak dibuka |
| Fundraising | (URL tidak tercatat) | Nav "ABOUT" → "FUNDRAISING" — tidak dibuka |

Tidak ada halaman di balik login/paywall yang teramati. "Sign In" di situs pemesanan tidak diklik selama observasi.

## 3. PALET WARNA

Semua hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet (tidak ada nilai warna yang tercatat di laporan inspeksi).

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam (tekstur papan tulis) | #111111 | Header dan footer |
| Pink panas | #E6007E | Tombol "ORDER NOW" |
| Kuning | #FFD200 | Panel "FIND A LOCATION" |
| Putih | #FFFFFF | Latar utama halaman |
| Hitam / teks gelap | #111111 | Teks utama |
| Abu-abu muda | #F5F5F5 | Ruang kartu foto makanan saat gambar belum render (placeholder putih/abu-abu) |

## 4. TIPOGRAFI

- Display: huruf kapital semua, tebal, untuk headline dan judul section ("FLAT OUT FRESH", "FIESTA TIME", "GIFT CARDS. PERFECT FOR WHATEVER.").
- Isi: huruf kapital untuk label nav dan tombol; kalimat normal untuk deskripsi.
- Berat font, ukuran relatif, dan line-height: tidak tercatat di laporan inspeksi — tidak ditebak.
- Alignment: headline hero menempel di gambar (bukan teks live di DOM); judul section rata kiri (teramati).

## 5. LAYOUT UMUM

- Header hitam full-bleed; section konten dalam container.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat di laporan inspeksi — tidak ditebak.
- Radius sudut: tidak tercatat.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (/), atas ke bawah
1. Header (baris atas + nav utama + tombol "ORDER NOW")
2. Hero carousel (6 slide gambar)
3. "FLAT OUT FRESH" ("CHECK THE FRESHNESS")
4. "FIESTA TIME" ("ORDER CATERING")
5. "GIFT CARDS. PERFECT FOR WHATEVER." ("GET GIFT CARDS", "CHECK CARD BALANCE")
6. "FOR THOSE WHO LIKE IT HOT…OR NOT" (Hot Bar, tanpa tombol)
7. "WE LOVE TO GIVE BACK" ("GIVE BACK")
8. "HUNGRY? READY TO ORDER?" ("ORDER NOW")
9. Footer (hitam)

### Menu (/menu)
1. "STARTERS MENU"
2. Tab kategori: "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées"
3. Daftar starter (kalori saja, tanpa harga; masing-masing tombol "ORDER" dan "NUTRITION")

### Locations (/locations)
1. "FIND A Pantry & Co LOCATION NEAR YOU"
2. Field pencarian + filter negara bagian
3. Daftar lokasi (entri pertama terverifikasi; jumlah total tidak dihitung)

### Our Story (/story)
1. "OUR STORY"
2. Video player (buffering, 0:00)
3. "OUR CORE VALUES" (tab: "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY")

### Catering (/catering)
1. "READY TO FIESTA?" / "Call your local Pantry & Co or book online!"
2. "ORDER CATERING ONLINE", "DOWNLOAD MENU", "LOCATIONS & PRICING", "FAQS"
3. Paket catering ("TACO & BOWL BARS", "BURRITOS BY THE DOZEN", "BOXED MEALS", "PARTY PACKS", "EXTRAS", "BEVERAGES")

### Specials (/promotions/specials-and-deals)
1. "TACO TUESDAZE"
2. "THROWBACK THURSDAZE"
3. "IT'S PAYBACK TIME" / "15% OFF FOR PUBLIC SERVANTS"

### Order (pantryco.example)
1. "Search" dengan peta Mapbox
2. "In-store Pickup" / "Delivery", "ASAP" / "Later", field alamat, "Search", "Sign In"
3. Footer "Online Ordering by Olo.com"

### Contact Support (/contact)
1. "GET IN TOUCH" + form
2. Grup FAQ "GOT QUESTIONS?"
3. "TELL US ABOUT IT" / "TAKE SURVEY"

## 7. PER SECTION

### 7.1 Header
- Hitam, tekstur papan tulis. Logo "Pantry & Co" (botol saus pedas sebagai huruf "I").
- Baris atas: "SPECIALS", "REWARDS", "FRANCHISE", "FIND A LOCATION".
- Nav utama: "MENU & NUTRITION", "LOCATIONS", "ABOUT" (dropdown: "OUR STORY", "JUST IN QUESO FOUNDATION", "FUNDRAISING"), "CATERING".
- Tombol pink: "ORDER NOW".
- Perilaku saat scroll: tidak tercatat.

### 7.2 Hero carousel (homepage)
- Carousel gambar 6 slide. TIDAK ADA headline teks live di DOM — headline menempel di gambar. Di replika, teks headline ditampilkan di atas panel gambar sebagai teks gambar.
- Slide 1: "THROWBACK THURSDAZE" / "$8.99 BURRITO OR BOWL, CHIPS + DRINK" / "PRICES VARY BY LOCATION".
- Slide 2: "CHIMIRRITO" / "WITH BARBACOA" / "Add Barbacoa to any entree for $1.50 more" / "NEW!" / "HEAVY METAL FLAVOR".
- Slide 3: "BUY $25 IN GIFT CARDS GET $5 IN BONUS BUCKS" / "LOCO FOR TACOS".
- Slide 4: "$50 OFF CATERING ORDERS OF $350" / "PROMO CODE HOLCAT26".
- Slide 5: "TOY DRIVE" / "HELP US GIVE A LITTLE MORE THIS HOLIDAY SEASON" / "Benefiting: AdventHealth for Children" / "ROUND IT UP AT CHECKOUT / PURCHASE QUESO / DONATE ONLINE".
- Slide 6: "the HOT LINE" / "IF IT'S SPICY, IT HITS HERE FIRST" / "TEXT HOTLINE TO 429603" / "JOIN THE HOT LINE FOR EXCLUSIVE OFFERS, SURPRISE REWARDS, AND YOUR CHANCE TO WIN FREE Pantry & Co FOR A YEAR."
- Kontrol: "Previous slide", "Next slide", dot "Go to slide 1"–"Go to slide 6".
- Carousel auto-advance (slide 1 tampil, lalu slide 2 tanpa klik); interval tidak tercatat.

### 7.3 "FLAT OUT FRESH"
- Judul: "FLAT OUT FRESH". Tombol: "CHECK THE FRESHNESS".
- Teks isi paragraf: tidak tercatat di laporan inspeksi.

### 7.4 "FIESTA TIME"
- Judul: "FIESTA TIME". Tombol: "ORDER CATERING".
- Teks isi paragraf: tidak tercatat.

### 7.5 "GIFT CARDS. PERFECT FOR WHATEVER."
- Judul: "GIFT CARDS. PERFECT FOR WHATEVER.". Tombol: "GET GIFT CARDS" dan "CHECK CARD BALANCE".
- Teks isi paragraf: tidak tercatat.

### 7.6 "FOR THOSE WHO LIKE IT HOT…OR NOT"
- Judul: "FOR THOSE WHO LIKE IT HOT…OR NOT". Hot Bar. TANPA tombol.
- Teks isi paragraf: tidak tercatat.

### 7.7 "WE LOVE TO GIVE BACK"
- Judul: "WE LOVE TO GIVE BACK". Tombol: "GIVE BACK".
- Teks isi paragraf: tidak tercatat.

### 7.8 "HUNGRY? READY TO ORDER?"
- Judul: "HUNGRY? READY TO ORDER?". Tombol: "ORDER NOW".
- Teks isi paragraf: tidak tercatat.

### 7.9 Footer
- Hitam. Tautan: "GIFT CARDS", "FRANCHISE", "CAREERS", "FUNDRAISERS", "Join E-club" / "EMAIL UPDATES", "BLOG", "CONTACT SUPPORT", "ALLERGEN INFORMATION", "TERMS & CONDITIONS", "PRIVACY POLICY", "ACCESSIBILITY", "Facebook", "Instagram", "Twitter", "Tik Tok".
- "©2026 Pantry & Co Restaurants, LLC."

### 7.10 Panel "FIND A LOCATION"
- Panel kuning lebar penuh di bawah header (bukan modal di tengah), dibuka dari "FIND A LOCATION".
- "FIND A Pantry & Co" / "Enter city and state, or zip code, select your location and click search."
- Tautan "Use my current location" dan "View All Locations", field "CITY, STATE, OR ZIP CODE", tombol "SEARCH", dan tautan close.
- Ditutup lagi tanpa memasukkan apa pun selama observasi.

### 7.11 Menu — /menu
- "STARTERS MENU". Tab kategori: "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées".
- Starter dicantumkan dengan KALORI SAJA, TANPA HARGA. Harga per item TIDAK dikarang — harga dinyatakan bervariasi per lokasi.
- "BEEFY QUESO" 1250 CAL; "CHIPS + GUAC" 1010 CAL; "CHIPS + SALSA" 720 CAL; "CHIPS + QUESO" 1060 CAL; "NACHOS" 1090–1170 CAL; "Pantry & Co TRIO" 1070 CAL; "ATOM BOMBS" 1230 CAL.
- Masing-masing dengan tombol "ORDER" dan "NUTRITION".
- Isi tab selain "Starters": tidak tercatat di laporan inspeksi.

### 7.12 Locations — /locations
- "FIND A Pantry & Co LOCATION NEAR YOU".
- Field pencarian "CITY, STATE, OR ZIP CODE" dan tombol "SEARCH".
- Filter negara bagian: "Florida", "North Carolina", "Alabama", "Tennessee", "Kentucky".
- Entri pertama: "ALOMA & LAKEMONT", "1955 Aloma Ave. Winter Park, Florida 32792", "Mon–Sat 10:30 AM – 10:00 PM / Sunday 10:30 AM – 9:00 PM", telepon "407-679-2132", tombol "ORDER NOW", "CATERING", "DIRECTIONS", "DOWNLOAD MENU".
- Jumlah total lokasi TIDAK dihitung — tidak dikarang angkanya.

### 7.13 Our Story — /story
- "OUR STORY".
- Video player: black video player dengan spinner loading, tombol play, "0:00", kontrol fullscreen/menu; TIDAK autoplay dan TIDAK mulai di sesi ini — durasi dan isi TIDAK terverifikasi. Di replika, player ditampilkan dalam keadaan buffering/0:00 dengan catatan jujur; durasi dan isi tidak dikarang.
- "OUR CORE VALUES", tab: "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY". Isi tiap tab: tidak tercatat.

### 7.14 Catering — /catering
- "READY TO FIESTA?" / "Call your local Pantry & Co or book online!"
- "ORDER CATERING ONLINE", "DOWNLOAD MENU", "LOCATIONS & PRICING", "FAQS".
- Paket: "TACO & BOWL BARS", "BURRITOS BY THE DOZEN", "BOXED MEALS", "PARTY PACKS", "EXTRAS" ("MEGAJUANA TRIO", "CHURRO FRIES", "FLAUTAS PLATTER"), "BEVERAGES".
- Tombol: "PLACE MY ORDER" dan "GET HELP WITH YOUR ORDER".
- Upcharge tercatat: steak "$1.50 per burrito" / "$1.50 upcharge"; chafing dishes "for additional $30".

### 7.15 Specials — /promotions/specials-and-deals
- "TACO TUESDAZE" — "two tacos, chips, and a drink for $7.99 on Tuesdays".
- "THROWBACK THURSDAZE" — "a burrito or bowl, chips, and a drink for $8.99 on Thursdays".
- "IT'S PAYBACK TIME" / "15% OFF FOR PUBLIC SERVANTS" ("Teachers, Nurses, Firefighters, EMT, Military and Law Enforcement").
- Tombol: "ORDER NOW", "FIND A Pantry & Co".

### 7.16 Order — pantryco.example (didukung Olo)
- "Search" dengan peta Mapbox, "In-store Pickup" / "Delivery", "ASAP" / "Later", field "Address, City and State, or Postal Code", tombol "Search", "Sign In", footer "Online Ordering by Olo.com".
- Dengan lokasi browser yang tampak di New York, tampil: "We were unable to find any participating locations in your area for online ordering."
- Pencarian tidak dilakukan selama observasi; hasil pencarian di lokasi lain tidak terverifikasi.

### 7.17 Contact Support — /contact
- "GET IN TOUCH" / "Need to get in touch with us? Complete the form below…".
- Field form: "INQUIRY TYPE" (default "Mobile App & Reward Issues"), "STORE LOCATION", "DATE OF EXPERIENCE", "HUMAN", "FIRST NAME", "LAST NAME", "EMAIL", "PHONE", "MESSAGE", "HOW MANY MONTHS IN A YEAR?" ("Numbers only"), tombol "SEND IT" — tidak diisi selama observasi.
- Grup FAQ "GOT QUESTIONS?": "Catering", "Delivery", "Employment", "Flathead Rewards", "Franchise", "Gift Cards", "Menu", "Online Ordering", "Special Offers".
- "TELL US ABOUT IT" / "TAKE SURVEY".

## 8. KOMPONEN & INTERAKSI

- Hero carousel: auto-advance + kontrol manual "Previous slide"/"Next slide" + dot "Go to slide 1"–"Go to slide 6".
- Dropdown "ABOUT": "OUR STORY", "JUST IN QUESO FOUNDATION", "FUNDRAISING".
- Panel "FIND A LOCATION": panel kuning lebar penuh di bawah header, bukan modal tengah.
- Tab kategori Menu: "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées".
- Filter negara bagian Locations: "Florida", "North Carolina", "Alabama", "Tennessee", "Kentucky".
- Tab "OUR CORE VALUES": "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY".
- Video player Our Story: black player, spinner loading, tombol play, "0:00", kontrol fullscreen/menu; tidak autoplay, tidak mulai.
- Form Contact: tampil sebagai elemen saja, tidak diisi, tidak disubmit.
- TIDAK ADA loader, TIDAK ADA video di homepage, TIDAK ADA cookie banner/pop-up consent/modal newsletter di halaman mana pun yang dikunjungi.
- Perilaku paling terlihat: load gambar lambat — gambar besar tetap kosong/pending beberapa detik sebelum render; foto makanan item menu mula-mula tampil sebagai ruang kartu putih kosong.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel auto-advance | Otomatis (autoplay) | Slide hero berganti otomatis tanpa klik (slide 1 tampil, lalu slide 2) | tidak tercatat | V |
| 2 | Hero carousel manual prev/next dan dot | Klik "Previous slide" / "Next slide" / dot "Go to slide 1"–"Go to slide 6" | Slide hero berganti sesuai kontrol yang diklik | tidak tercatat | V |
| 3 | Panel "FIND A LOCATION" buka/tutup | Klik "FIND A LOCATION" / tautan close | Panel kuning lebar penuh muncul di bawah header, lalu tertutup lagi | tidak tercatat | V |
| 4 | Load gambar lambat (hero dan menu) | Load halaman | Gambar besar tetap kosong/pending beberapa detik sebelum render; foto makanan mula-mula ruang kartu putih kosong | tidak tercatat | V |
| 5 | Dropdown "ABOUT" | Klik/hover "ABOUT" | Menu dropdown menampilkan "OUR STORY", "JUST IN QUESO FOUNDATION", "FUNDRAISING" | tidak tercatat | V |
| 6 | Tab kategori Menu berganti | Klik tab "Starters", "Sides", "Desserts", "Drinks", "Lil' Lizards", "Entrées" | Isi tab selain "Starters" tidak tercatat; pergantian tab tidak terverifikasi diklik | tidak tercatat | B |
| 7 | Filter negara bagian Locations | Klik filter "Florida", "North Carolina", "Alabama", "Tennessee", "Kentucky" | Filter tampil; hasil penyaringan tidak terverifikasi | tidak tercatat | B |
| 8 | Tab "OUR CORE VALUES" berganti | Klik tab "RESPECT", "QUALITY", "OPPORTUNITY", "INTEGRITY", "INNOVATION", "FUN", "COMMUNITY" | Isi tiap tab tidak tercatat; pergantian tab tidak terverifikasi | tidak tercatat | B |
| 9 | Grup FAQ Contact "GOT QUESTIONS?" buka/tutup | Klik grup "Catering", "Delivery", "Employment", "Flathead Rewards", "Franchise", "Gift Cards", "Menu", "Online Ordering", "Special Offers" | Grup tampil; model buka/tutup dan isinya tidak terverifikasi | tidak tercatat | B |
| 10 | Pencarian lokasi Order (Mapbox) | Isi field alamat lalu klik "Search" | Halaman tampil dengan peta Mapbox; pencarian tidak dilakukan selama observasi | tidak tercatat | B |
| 11 | Hover state (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 12 | Scroll-reveal section | Scroll, saat masuk viewport | Tidak ada timing scroll-reveal yang jelas teramati — section sekadar hadir saat scroll | tidak tercatat | B |
| 13 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang terlihat; load pertama hero kosong karena gambar lambat, bukan preloader bermerek | tidak tercatat | X |
| 14 | Video di homepage | — | Tidak ada video di homepage | tidak tercatat | X |
| 15 | Pemutaran video Our Story | Klik tombol play | Player buffering di 0:00, tidak autoplay dan tidak mulai di sesi ini; durasi dan isi tidak terverifikasi | tidak tercatat | B |
| 16 | Cookie banner / pop-up consent / modal newsletter | Load halaman | Tidak ada yang muncul di homepage maupun di Menu, Locations, Our Story, Catering, Specials, Contact, atau situs pemesanan | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 11 gerakan.

## 9. ALUR

- Pemesanan: klik "ORDER NOW" → pantryco.example → pilih "In-store Pickup"/"Delivery", "ASAP"/"Later", isi field alamat, klik "Search". Pencarian tidak dilakukan selama observasi; dengan lokasi browser tampak New York tampil pesan "We were unable to find any participating locations in your area for online ordering."
- Cari lokasi: klik "FIND A LOCATION" → panel kuning → isi "CITY, STATE, OR ZIP CODE" → klik "SEARCH". Tidak ada yang dimasukkan selama observasi.
- Catering: "READY TO FIESTA?" → "ORDER CATERING ONLINE" / "PLACE MY ORDER". Alur pemesanan catering tidak dijalankan.
- Contact: isi form → klik "SEND IT". Form tidak diisi, tidak disubmit.
- Gift cards: "GET GIFT CARDS" / "CHECK CARD BALANCE" — halaman tujuan tidak dibuka selama observasi.

## 10. RESPONSIF

- Perilaku mobile/tablet: tidak terverifikasi selama observasi — tidak ditebak.
- Observasi dilakukan di desktop (browser cloud).

## 11. YANG TIDAK ADA

- Loader awal (load pertama hero kosong karena gambar lambat, bukan preloader bermerek; tidak ada teks loader, persen, animasi logo, atau spinner).
- Video di homepage.
- Cookie banner, pop-up consent, atau modal newsletter di halaman mana pun yang dikunjungi.
- Harga per item di halaman Menu (hanya kalori).
- Tombol di section "FOR THOSE WHO LIKE IT HOT…OR NOT" (Hot Bar).
- Harga item lain di homepage selain harga promo.

## 12. YANG BELUM PASTI

- Interval auto-advance carousel hero dan durasi/easing animasi apa pun (tidak tercatat).
- Durasi, judul, atau isi video Our Story (tetap buffering di 0:00).
- Jumlah total lokasi yang tepat (daftar panjang, mencakup lima negara bagian; tidak dihitung satu per satu).
- Harga item menu per item (halaman Menu menampilkan kalori, bukan harga, dan harga dinyatakan bervariasi per lokasi).
- Isi tab Menu selain "Starters"; isi tab "OUR CORE VALUES"; isi grup FAQ Contact.
- Teks lengkap paragraf body panjang di bawah setiap section homepage (hanya heading, label, dan harga pendek yang dikutip).
- Apakah cookie banner muncul untuk wilayah/kunjungan lain (tidak ada yang muncul di sesi ini).
- Halaman Just In Queso Foundation, Fundraising, Rewards, Franchise, Gift Cards, Careers, Blog, Allergen Information, Terms & Conditions, Privacy Policy, Accessibility (tidak dibuka).
- Warna hex pasti, berat font, ukuran font, lebar container, padding, jarak antar-section (tidak tercatat).
- Perilaku hover dan perilaku mobile/tablet.
