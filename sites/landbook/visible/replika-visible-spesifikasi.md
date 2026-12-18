# SPESIFIKASI REPLIKA — Visible

- URL: https://noripantrysystems.example → redirect ke https://noripantrysystems.example
- Jenis situs: Telekomunikasi MVNO (Visible by Verizon) — paket seluler unlimited prabayar + toko ponsel
- Tanggal observasi: Kamis 26 Nov 2026, ~07:16–07:21 +03 (Asia/Riyadh), browser desktop 1919×998, Environment 2, observasi live oleh Agot
- Sumber kebenaran satu-satunya: `~/workspace/replika-website-270/inspeksi-visual-batch8-2026-11-26.md`, bagian "2. Visible"
- Nomor: #37, batch 8, proyek 2145 template
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet. Semua durasi animasi "tidak tercatat" kecuali dinyatakan lain. Yang tidak terverifikasi ditulis jujur sebagai tidak terverifikasi / tidak tercatat — tidak dikarang. Kalau ada yang bertentangan dengan sumber lain, laporan inspeksi MENANG (live-wins).

## 1. IDENTITAS

- Nama situs: Visible (Visible by Verizon)
- URL: https://noripantrysystems.example → redirect ke https://noripantrysystems.example
- Judul homepage: "Visible Wireless - Unlimited 5G starting at $19/mo for one year"
- Jenis situs: MVNO telekomunikasi — paket unlimited 5G prabayar di jaringan Verizon, tanpa kontrak, plus toko ponsel dan aksesori
- Tanggal observasi: 26 Nov 2026
- Tidak ada pembelian, sign-in, atau pengisian form saat observasi. Tidak ada tombol consent/cookie yang diklik.

## 2. PETA SITUS

Halaman yang ditiru: homepage + Plans + Shop + About Us + Help/Contact.

- Homepage — https://noripantrysystems.example — "Visible Wireless - Unlimited 5G starting at $19/mo for one year"
- Plans — https://noripantrysystems.example — "Go Unlimited With Prepaid Plans Starting at $25/mo - Visible"
- Shop / Phones — https://noripantrysystems.example — "Visible | The Future Of Phone Service"
- About Us — https://noripantrysystems.example — "About Us- Visible - Future of Prepaid Phone Service"
- Contact / Help — https://noripantrysystems.example → redirect ke https://noripantrysystems.example — "Contact Us"
- Halaman yang disebut di menu/footer tetapi TIDAK dibuka saat observasi: Deals, Coverage map, Bring your own device, Trade-in program, Visible Payback, Bring a Friend, Global Pass, Visible Protect, Affirm Financing, Returns policy, SIM Central, Blog, Newsroom, Affiliate Program, Merch Store, dan halaman-halaman produk individual di shop. Tidak ditiru isinya; hanya namanya dicatat di §12.

## 3. PALET WARNA

Perkiraan visual dari screenshot:

- Biru gelap (hero / area video): perkiraan #0A1F44 / biru gelap — panel hero biru gelap solid dengan teks putih.
- Biru (wordmark "v's'ble", mark smiley loader, aksen): perkiraan #1B6EF3 / biru cerah.
- Cyan terang (strip promo atas): perkiraan #B8F1FF / cyan terang.
- Putih: latar header, latar utama halaman, latar loader shop.
- Pink (tombol modal email "Yes, sign me up!"): perkiraan #E93D82 / pink — tombol di lightbox modal email.
- Hitam / teks gelap: teks isi.
- Kuning (aksen kecil, mis. badge/ikon tertentu): perkiraan visual, tidak diukur.

## 4. TIPOGRAFI

- Font display: sans-serif tebal untuk headline besar ("Get Visible for $19/mo for 1yr", "A simpler way to wireless", "The gift that keeps on giving").
- Font isi: sans-serif regular untuk teks paragraf, deskripsi kartu plan, dan footer.
- Harga besar "$19" / "$29" / "$39" tampil besar dan tebal di kartu plan.
- Heading section memakai huruf kapital di awal kata sesuai teks verbatim di §7 — disalin apa adanya, tidak diubah.
- Alignment: heading hero dan section rata kiri (teramati).

## 5. LAYOUT UMUM

- Full-width dengan container isi; header putih satu baris (logo kiri, menu tengah, ikon + "Sign in" kanan), sticky.
- Strip promo cyan terang di atas setiap halaman (di bawah header / di atas hero — posisi persis seperti di screenshot: strip promo di atas area hero).
- Section berurutan dari atas ke bawah sesuai §6; halaman panjang dengan banyak section.
- Radius sudut: kecil / membulat ringan pada tombol dan kartu (teramati); tidak ada klaim nilai pasti.
- Gambar dan area video adalah panel diam berlabel di replika ini (tanpa file video dan tanpa gambar apa pun — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate; semua visual memakai placeholder CSS berlabel, bukan gambar).
- Tombol "Chat with us" tetap di kanan bawah setiap halaman.
- Banner cookie tetap di bawah setiap halaman (tidak diklik).

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (atas ke bawah)

1. Strip promo cyan: "Yep, it's here! Join and get 50% off Visible+ Pro annual plan for 3 years with code BLACKFRIDAY." + "Get details"
2. Header putih sticky: logo "Visible by Verizon" (wordmark biru "v's'ble"), menu "Shop", "Plans", "Deals", "About Us", "Help" (semua dropdown tertutup); kanan: ikon search, ikon profil user, ikon shopping-cart, link "Sign in"
3. Hero (area video/carousel biru gelap): H1 "Get Visible for $19/mo for 1yr" + subtext + tombol "Pick a plan" dan "Pause Video" (5 slide di DOM, lihat §7.3)
4. "Unlimited 5G plans on Verizon's network" — toggle "Pay monthly" (terpilih) / "Pay annually", badge award, 3 kartu plan ($19 / $29 / $39), "View Broadband Facts Labels"
5. "All plans include:" — 3 poin
6. "Get $480 off select Google & Samsung phones" — "Get deal"
7. "Start your 15-day free trial with Visible" — "Learn more"
8. "Nationwide 5G Coverage on Verizon's Network" — toggle "Visible" / "Visible+, Visible+ Pro", peta USA, legenda
9. "Get $20 for every friend you bring" — "Learn more"
10. "Official wireless partner" / college sports — "Learn more"
11. "Save up to $15/mo with Back Market" — "Shop Back Market"
12. "Three ways to get started" — "Select a plan", "Bring a phone", "Shop phones"
13. "Get the latest phones from Apple, Samsung, Motorola & Google" — "Shop all phones"
14. "The award-winning network people love" — Trustpilot Trustscore 4.2 with 8638 reviews
15. "See why our members keep coming back" — "Read the reviews"
16. "Everything's easier in the app" — "Get the iOS App", "Get the Android App"
17. "Transparency means no hidden fees" — 3 label BroadbandFacts ($25 / $35 / $45)
18. "Visible, now available at Best Buy" — "Learn more"
19. Form email footer inline: "If you like deals, you'll love our emails" + field "Email Address (Required)" + tombol "Yes, sign me up!"
20. "Follow Visible:" Instagram, TikTok, X, Facebook, YouTube; logo "THE FAST MODE AWARDS 2025"
21. Footer (lihat §7.16) + "© 2026 Visible. All rights reserved."
22. Banner cookie tetap di bawah; tombol "Chat with us" kanan bawah; pop-up modal email muncul saat scroll dekat footer

### 6.2 Plans — /plans

1. Banner atas: "Get 50% off Visible+ Pro annual plan (that's like paying $18.75/mo) with code BLACKFRIDAY" ("Get details")
2. Header (sama seperti homepage)
3. H1 "The gift that keeps on giving" — "Get an unlimited 5G monthly plan starting as low as $19/mo with code HOLIDAYHACK."
4. H2 "Unlimited 5G plans", toggle "Monthly" (terpilih) / "Annually", 3 kartu plan yang sama (dengan "Get full plan details" dan "Choose [plan] plan")
5. "Included in all unlimited plans:" + "Connection Protection" (cover s.d. 3 bulan layanan saat layoff/hardship)
6. "Nationwide 5G Coverage on Verizon's Network"
7. "Want to bring your own phone?" ("Check phone compatibility")
8. "Transparency means no hidden fees" — 3 label BroadbandFacts yang sama ($25 / $35 / $45)
9. "Frequently asked questions" — 7 pertanyaan tertutup (jawaban tidak dibuka)
10. Footer + banner cookie + tombol "Chat with us"

### 6.3 Shop — /shop/

1. Loader smiley biru di latar putih polos (lihat §7.1)
2. Header (sama seperti homepage)
3. Hero banner: "iPhone 18 Pro — Now available at Visible." (iPhone maroon di atas huruf "PRO" perak besar — placeholder berlabel di replika)
4. Filter: All (terpilih), Apple, Google, Motorola, Samsung, TCL, iOS, Android, Pre-owned, 5G, eSIM, Deals; dropdown "Sort by"
5. Daftar produk dengan harga Affirm + harga penuh (lihat §7.13)
6. "Love the phone you have? Bring it with you." ("Bring my phone")
7. "Upgrade to the latest phone" — "Pay off half the cost of your current phone and switch to a new one with zero upgrade fees." ("Learn More")
8. Footer + banner cookie + tombol "Chat with us"

### 6.4 About Us — /about-us/

1. Header (sama seperti homepage)
2. H1 "A simpler way to wireless" — teks pembuka (lihat §7.14)
3. "Putting unlimited at everyone's fingertips" ("Check coverage", "See how Visible delivers unlimited 5G for $25/mo")
4. "We're mission-driven" — enam nilai: Transparency, Connection, Community, Innovation, Impact, Fun
5. "More plans, for even less" ("Pick your plan")
6. "Everything's easier in the app" — rating app 4.5/5 (98.8K ratings) dan 4.4/5 (35.9K ratings)
7. "Our Trustpilot reviews are in, and we got two thumbs up"
8. "We won big at The Fast Mode Awards 2025!" — top honor Performance, Emerging Telco Brand
9. Penghargaan Newsroom (5 penghargaan, lihat §7.14)
10. Kutipan The New York Times
11. "visible impacts — Enabling life's essential connections"
12. Footer + banner cookie + tombol "Chat with us"

### 6.5 Contact — /help/contact-us (redirect ke /m/help/contact-us)

1. Header (sama seperti homepage)
2. Breadcrumb "Help Center / Contact Us"
3. H1 "How to Contact Visible" + instruksi chat (website dan app)
4. "X formerly known as Twitter — Handle: @visiblecare"; "Facebook Messenger — Chat in with @VisibleMobile"
5. "Phone Number — Visible does not offer phone-based support."
6. "Physical Store — We do not operate physical stores. All services and devices can be found or purchased via the Visible website and the Visible App."
7. "Last Updated date: Jun 09, 2025"
8. Footer + banner cookie + tombol "Chat with us"

## 7. PER SECTION

### 7.1 Loader

- Homepage, load pertama + reload 1 + reload 2: screenshot tepat saat load adalah putih polos — tidak ada logo, teks, persentase, atau spinner yang terlihat. Halaman penuh ter-render di observasi berikutnya. Durasi: tidak tercatat.
- Halaman shop (/shop/) MENAMPILKAN loader: mark smiley biru (dua titik dan senyum melengkung) di tengah latar putih polos, tanpa teks, persentase, atau spinner. Loader masih tampil di observasi langsung pasca-load dan sudah hilang setelah menunggu 10 detik; durasi persis: tidak tercatat (di bawah 10 detik, tidak diukur tepat).
- Dugaan yang TIDAK terverifikasi: blank putih homepage mungkin preloader yang sama sebelum smiley ter-paint — catat sebagai dugaan, bukan fakta.

### 7.2 Header dan strip promo

- Header putih, sticky: logo "Visible by Verizon" (wordmark biru "v's'ble") kiri; menu "Shop", "Plans", "Deals", "About Us", "Help" (semua dropdown tertutup); kanan: ikon search, ikon profil user, ikon shopping-cart, link "Sign in".
- Strip promo atas (cyan terang): "Yep, it's here! Join and get 50% off Visible+ Pro annual plan for 3 years with code BLACKFRIDAY." + "Get details".
- Tombol "Chat with us" di kanan bawah setiap halaman.

### 7.3 Hero homepage

- Area video/carousel biru gelap; di screenshot tampil sebagai panel biru gelap solid dengan teks putih, tanpa gambar bergerak terlihat.
- H1: "Get Visible for $19/mo for 1yr" — "Skip the upfront payments and hidden fees. Plus, unwrap unlimited data & hotspot, one month at a time" — tombol "Pick a plan" dan "Pause Video".
- 5 slide hero di DOM (headline tidak berubah antar screenshot berurutan):
  1. "Get Visible for $19/mo for 1yr" (slide utama, lihat di atas)
  2. "Get 50% off Visible+ Pro annual for 3 years" — "New members pay just $225/year for 3 years with code BLACKFRIDAY." ("Get started")
  3. "Get up to $480 back when you buy a new iPhone" — "Buy a select iPhone at full retail with Visible+ Pro and save $20/mo via 24 monthly credits." ("Shop now")
  4. "Home internet & mobile starting at $55/mo" — "Get fast, reliable home internet and unlimited 5G mobile data in one flat-rate plan." ("Get started")
  5. "See how Visible delivers unlimited 5G for $25/mo" (slide video)
- Auto-rotation tidak teramati berubah; interval tidak tercatat.

### 7.4 Kartu plan (homepage dan /plans)

- Heading: "Unlimited 5G plans on Verizon's network" — "The rate you see is the rate you pay. Powered by Verizon's Network. No contracts. No surprise fees."
- Toggle "Pay monthly" (terpilih) / "Pay annually" (homepage); di /plans toggle "Monthly" (terpilih) / "Annually".
- Badge: "2026 U.S. News and World Report 360 Reviews Best Cell Phone Plans Award".
- Kartu 1 — Visible — "Most popular" — "$19" "/mo" — "Taxes and fees included" — "For 1 year with code HOLIDAYHACK" ("Full details", "Select this plan"; di /plans: "Get full plan details", "Choose Visible plan").
- Kartu 2 — Visible+ — "Best value" — "$29" "/mo" — "For 3 years with code HOLIDAYHACK".
- Kartu 3 — Visible+ Pro — "Ultimate experience" — "$39" "/mo" — "For 5 years with code HOLIDAYHACK".
- Fitur termasuk: "Unlimited 5G data, talk and text"; hotspot "Unlimited mobile hotspot at 5 Mbps" (Visible) / "up to 10 Mbps (2x faster…)" (Visible+) / "up to 15 Mbps (3x faster…)" (Pro); "Unlimited talk & text from US to CAN & MEX"; "Coverage while traveling to 140 destinations (1 day per month included)" (Visible+) / "(2 days per month included)" (Pro); "Call from the US to 85+ destinations, text to 200+"; "Smartwatch service included" (Pro).
- "View Broadband Facts Labels".
- "Connect to Wi-Fi to enable unlimited calls and texts without using data across all plans. Learn more"

### 7.5 "All plans include:"

- "Unlimited data, talk, text & hotspot", "Same payment every month", "Verizon 5G & 4G LTE coverage".

### 7.6 Penawaran dan section tengah homepage

- "Get $480 off select Google & Samsung phones" — "Save $20/mo for 24 months when you join on the Visible+ Pro plan." ("Get deal")
- "Start your 15-day free trial with Visible" — "No credit cards, no contracts, no payments. Just 15 days of Visible for free." ("Learn more")
- "Nationwide 5G Coverage on Verizon's Network" — "Visible runs on Verizon's award-winning nationwide 5G network, covering 99% of the US population." Toggle "Visible" / "Visible+, Visible+ Pro", peta USA, legenda "5G Ultra Wideband", "5G + 4G LTE", "No coverage". ("Learn more")
- "Get $20 for every friend you bring" — "You get a $20 credit when they join Visible, and they'll get unlimited data plus $20 off their second month…" ("Learn more")
- "Official wireless partner" / "Visible teams up with college sports" — "We're partnering with top NCAA collegiate teams to support students, alumni, faculty, and fans." ("Learn more")
- "Save up to $15/mo with Back Market" — "Switch to Visible and save up to $360 over 24 months when you activate a pre-owned phone." ("Shop Back Market")
- "Three ways to get started" — "Select a plan", "Bring a phone", "Shop phones".
- "Get the latest phones from Apple, Samsung, Motorola & Google" — "Shop all phones".

### 7.7 Kepercayaan dan aplikasi

- "The award-winning network people love" — "Between our top-rated Trustpilot reviews and being named a 2026 Best Cell Phone Plan by U.S. News & World Report…" — "Trustpilot Trustscore 4.2 with 8638 reviews".
- "See why our members keep coming back" — "With over 8,000 reviews and counting, we let our community do the talking." ("Read the reviews")
- "Everything's easier in the app" — "Get the iOS App", "Get the Android App".

### 7.8 "Transparency means no hidden fees"

- "You'll pay one low monthly price for your plan, with zero hidden taxes or fees in the fine print."
- Tiga label "BroadbandFacts": Visible Plan "Monthly Price $25", Visible+ Plan "$35", Visible+ Pro Plan "$45" — masing-masing: "This Monthly Price is not an introductory rate." / "does not require a contract." / "Provider Monthly Fees: None" / "One-time Fees: None" / "Early Termination Fee: None" / "Government Taxes: Included" / "Data Included: Unlimited" / "Charges for Additional Data Usage: $0/GB".
- Kecepatan: Visible 5G/4G LTE "Typical Download Speed 20-148 Mbps", "Typical Upload Speed 2-15 Mbps", "Typical Latency 43–85 ms"; Visible+/Pro 5G Ultra Wideband "163-622 Mbps" down, "9-48 Mbps" up, "35-55 ms"; 5G/4G LTE "35–148 Mbps" down, "8-44 Mbps" up, "36-58 ms".
- Kode label: "M0026739722VISBASE00020244", "M0026739722VISPLUS00020255", "M0026739722VISPPLUS0020252".

### 7.9 "Visible, now available at Best Buy"

- "Visible, now available at Best Buy" — "Available at BEST BUY" logo ("Learn more").

### 7.10 Form email footer (inline)

- "If you like deals, you'll love our emails" — "New to Visible? Get dibs on deals and heads up on hacks." — field "Email Address (Required)", tombol "Yes, sign me up!" — "By submitting, you agree to receive marketing emails about Visible products and services… You can unsubscribe anytime." (Tidak diisi/dikirim.)
- "Follow Visible:" Instagram, TikTok, X, Facebook, YouTube. Logo "THE FAST MODE AWARDS 2025".

### 7.11 Video

- Satu elemen video di homepage, berjudul "Unlimited 5G starting at $19/mo", durasi total "0:30", scrubber di 0, volume slider di 0, dengan tombol "play", "unmute", "enter full screen", dan "show more media controls". Hero juga punya tombol "Pause Video" (ikon CirclePause).
- Di setiap screenshot area video hero berupa panel biru gelap solid tanpa gambar bergerak, dan scrubber tetap di 0 — playback/autoplay TIDAK teramati.
- Tidak ada video, durasi, atau kontrol play lain yang terlihat di halaman lain yang dikunjungi.
- Replika: panel diam berlabel, JANGAN klaim autoplay, JANGAN pakai tag `<video>` kosong.

### 7.12 Cookie banner dan pop-up modal email

- Cookie/privacy banner, tetap di bawah setiap halaman, wording persis: "We use technologies to collect and share information about your use of our site. By continuing, you agree to the use of these capabilities for a better experience and other purposes. Learn more in our Privacy Policy." Tombol: "Close". TIDAK diklik.
- Pop-up modal email: saat scroll homepage (dekat footer, setelah beberapa waktu di halaman) muncul lightbox di tengah di atas halaman redup, dengan gambar ponsel dan mark smiley: "If you like deals, you'll love our emails" — "New to Visible? Get dibs on deals and heads up on hacks." — field "Email Address (Required)", tombol pink "Yes, sign me up!", "By submitting, you agree to receive marketing emails about Visible products and services, and to the use of your information as detailed in our Privacy Policy. You can unsubscribe anytime." dan tombol "×" close kanan atas. Tidak diisi, dikirim, atau ditutup. Wording/form yang sama juga muncul inline di footer.
- Tidak ada pop-up, modal, atau form lain yang terlihat; tidak ada form newsletter yang muncul di halaman Plans, Shop, About, atau Contact (hanya field email footer yang sama dan banner cookie bawah).

### 7.13 Shop — daftar produk (harga Affirm + harga penuh)

- Hero banner: "iPhone 18 Pro — Now available at Visible." (iPhone maroon di atas huruf "PRO" perak besar).
- Filter: All (terpilih), Apple, Google, Motorola, Samsung, TCL, iOS, Android, Pre-owned, 5G, eSIM, Deals; dropdown "Sort by".
- Harga adalah Affirm ("As low as …/mo for 36 months at 0% APR") dengan harga penuh:
  - Apple iPhone Duo — "As low as $88.86/mo for 36 months at 0% APR." — "Full Price … $3199" — "Pay full price today, Save $480 on Visible+ Pro"
  - iPhone 18 Pro Max — $36.08/mo, full $1299
  - iPhone 18 Pro — $33.31/mo, full $1199
  - Samsung Galaxy S26 FE — $19.44/mo, full $699.99
  - Google Pixel 11 Pro XL — $36.11/mo, full $1299.99
  - Google Pixel 11 Pro Fold — $52.78/mo, full $1899.99
  - Google Pixel 11 — $25/mo, full $899.99
  - Motorola edge - 2026 — $14.72/mo, full $529.99
  - Motorola moto g power - 2026 — $25/mo for 12 months, full $299.99
  - Samsung Galaxy A17 5G — $16.58/mo for 12 months, full $199
  - TCL K70 — "$28.75 Pay bi-weekly", full $115
  - TCL K33 5G — "$26.25 Pay bi-weekly", full $105, "Qualifies for Visible Payback", "Out of stock"
  - Apple iPhone Air — "Out of stock"
  - Apple iPhone 13 mini (Pre-Owned) — "was $300 now $266"
- Bawah: "Love the phone you have? Bring it with you." ("Bring my phone") dan "Upgrade to the latest phone" — "Pay off half the cost of your current phone and switch to a new one with zero upgrade fees." ("Learn More").

### 7.14 About Us

- H1 "A simpler way to wireless" — "Wireless was more complicated (and more expensive) than we needed it to be. So we reimagined it as a radically simple, accessible and inclusive digital service. Meet Visible."
- "Putting unlimited at everyone's fingertips" — "We created app-based wireless for people, like us, who do everything on their phones. It runs on our parent company Verizon's award-winning 5G and 4G LTE networks." ("Check coverage", "See how Visible delivers unlimited 5G for $25/mo")
- "We're mission-driven" — enam nilai: Transparency ("Say it like it is."), Connection ("Focus on the essentials."), Community ("Put members first."), Innovation ("Rewrite the playbook."), Impact ("Give back."), Fun ("Don't take it too seriously.").
- "More plans, for even less" — "Three plans, no hidden fees. For as little as $25/mo, access unlimited data, talk, text and hotspot…" ("Pick your plan")
- "Everything's easier in the app" — rating app "4.5 out of 5, 98.8K ratings" dan "4.4 out of 5, 35.9K ratings".
- "Our Trustpilot reviews are in, and we got two thumbs up".
- "We won big at The Fast Mode Awards 2025!" — "top honor for Performance in the Emerging Telco Brand category".
- Penghargaan Newsroom: "Winner, Best Cheap Unlimited Phone Plan of 2025" (clark.com); "Winner, Best Unlimited Data Plan, Tom's Guide"; "Named one of BGR's Best Cheap Plans of 2025"; "Winner, Best Overall Phone Plan for Students" (androidcentral.com); "Winner, Best Budget Phone Plan, Digital Trends".
- Kutipan: From The New York Times — "Among the three discount carriers, my favorite was Visible because of its smooth setup process and consistent network performance."
- "visible impacts — Enabling life's essential connections".

### 7.15 Contact / Help

- Breadcrumb "Help Center / Contact Us". H1 "How to Contact Visible" — "Having trouble and need assistance? You can reach us online or through the Visible app by chat, X, or Facebook Messenger."
- Instruksi chat (website: navigasi ke situs, pilih ikon chat — "a speech bubble with 3 dots"; app: buka app Visible, "Navigate to Get Started", pilih ikon chat kanan atas; berikan nama depan dan belakang; "Sign in to my account" atau "Continue as guest"; 7 kategori: Getting started, Activation, Network, Billing, Devices, Security, Deals; "ConnAI will then provide you with information and articles…"; "Help with something else" untuk mencapai agen).
- Catatan: "If it's taking you some time to respond, Are you still there? will appear. If you don't respond within 60 seconds by selecting I'm still here, you will be removed from the queue".
- "X formerly known as Twitter — Handle: @visiblecare"; "Facebook Messenger — Chat in with @VisibleMobile".
- "Phone Number — Visible does not offer phone-based support."
- "Physical Store — We do not operate physical stores. All services and devices can be found or purchased via the Visible website and the Visible App."
- "Last Updated date: Jun 09, 2025".
- Tidak ada harga di halaman ini; tidak ada alamat email atau nomor telepon yang ditampilkan.

### 7.16 Footer

- Apps — iOS, Android.
- Shop — Shop all phones, Shop all wearables, Apple, Apple Watch, Google, Samsung, Motorola, Merch Store.
- Plans — Check out our plans, Visible coverage map, Try Visible for free, Global Pass.
- Deals — Upgrade Program, Trade-in program, Visible Payback, Bring a Friend.
- Services — Bring your own device, Bring your Apple Watch, Bring your Android Watch, Switch to Visible, Visible Protect, Activate service, Affirm Financing, Returns policy, SIM Central.
- Company — About Us, Blog, Newsroom, Connection Protection, Affiliate Program.
- Link bawah: Sitemap | Terms of Use | HAC/WEA and other Legal Disclosures | About our Ads | Supplemental Terms | Mobile identity protection | Terms & Conditions | Privacy Portal | Privacy Policy | California Privacy Notice | Your Privacy Choices.
- "© 2026 Visible. All rights reserved."

## 8. HARGA / MATA UANG

Semua harga seperti ditampilkan; $ = dolar US; tidak ada currency selector yang terlihat.

- Homepage/plans: $19/mo (Visible, 1 thn, kode HOLIDAYHACK), $29/mo (Visible+, 3 thn), $39/mo (Visible+ Pro, 5 thn); tarif standar $25/mo, $35/mo, $45/mo.
- Black Friday: 50% off Visible+ Pro annual, "$225/year for 3 years with code BLACKFRIDAY" (banner plans: "like paying $18.75/mo").
- Home internet & mobile "starting at $55/mo".
- iPhone "$480 back" / "$20/mo for 24 months".
- Back Market "Save up to $15/mo" / "up to $360 over 24 months".
- Referral "$20" credit / "$20 off their second month".
- Global Pass "starting at $5/day" (Visible+ "One day per month included ($10 savings)"; Pro "Two days per month included ($20 savings)").
- Smartwatch "$10/mo" (Visible/Visible+; termasuk di Pro).
- Hotspot 5/10/15 Mbps per plan; "$0/GB" data tambahan.
- Harga shop: lihat §7.13 (Affirm + harga penuh).

### §8A — Gerakan individual

Ringkasan §8A: Terdokumentasi: 12 gerakan. Belum teramati: 18 gerakan/elemen. Tidak ada di situs: 7 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Hero carousel — 5 slide di DOM | Muat halaman | Lima slide hero ada di halaman; slide utama "Get Visible for $19/mo for 1yr" yang tampil | tidak tercatat | V |
| V2 | Hero — tombol "Pause Video" | Terlihat di hero | Tombol "Pause Video" (ikon CirclePause) tampil di hero | tidak tercatat | V |
| V3 | Elemen video homepage — "Unlimited 5G starting at $19/mo" | Muat halaman | Video berdurasi total "0:30", scrubber di 0, volume slider di 0, tombol play / unmute / enter full screen / show more media controls | tidak tercatat | V |
| V4 | Toggle plan — "Pay monthly" / "Pay annually" | Terlihat di section plan | Toggle tampil dengan "Pay monthly" terpilih; "Pay annually" tidak diklik | tidak tercatat | V |
| V5 | Toggle coverage — "Visible" / "Visible+, Visible+ Pro" | Terlihat di section coverage | Toggle tampil di atas peta USA dengan legenda "5G Ultra Wideband", "5G + 4G LTE", "No coverage" | tidak tercatat | V |
| V6 | Gambar termuat lazy saat scroll | Scroll halaman | Gambar ter-decode naik dari 0–1 di atas ke 14 di tengah halaman | tidak tercatat | V |
| V7 | Banner cookie tetap di bawah | Muat halaman | Banner cookie tampil tetap di bawah setiap halaman dengan tombol "Close" | tidak tercatat | V |
| V8 | Pop-up modal email muncul saat scroll | Scroll dekat footer | Lightbox tengah di atas halaman redup, gambar ponsel + mark smiley, form email, tombol pink "Yes, sign me up!", tombol "×" close | 0,4 dtk cubic-bezier(.25,.46,.45,.94) desktop / cubic-bezier(.17,.04,.03,.94) mobile (modal entrance) | V |
| V9 | Loader smiley biru di halaman shop | Muat /shop/ | Mark smiley biru (dua titik + senyum melengkung) di tengah latar putih polos, tanpa teks/persentase/spinner; hilang setelah menunggu 10 detik | 0,5 dtk linear infinite (loader rotate); spinner 0,75 dtk linear infinite | V |
| V10 | Homepage blank putih sesaat saat load | Load / reload homepage | Screenshot tepat saat load adalah putih polos di load pertama + 2 reload, lalu halaman ter-render | tidak tercatat | V |
| V11 | Tombol "Chat with us" tetap | Muat halaman | Tombol "Chat with us" tampil di kanan bawah setiap halaman | tidak tercatat | V |
| V12 | Header putih sticky | Muat / scroll halaman | Header putih tetap di atas saat scroll (sticky) | tidak tercatat | V |
| B1 | Hero carousel — auto-rotation antar slide | Waktu berlalu | Apakah slide berputar otomatis dan intervalnya — headline tetap sama antar screenshot, tidak teramati berubah | tidak tercatat | B |
| B2 | Video hero — playback / autoplay | Muat halaman | Apakah video benar-benar diputar atau autoplay — scrubber tetap di 0, tidak teramati diputar | tidak tercatat | B |
| B3 | Toggle plan — klik "Pay annually" | Klik "Pay annually" | Harga annual yang tampil — tidak diklik; hanya angka Black Friday $225/year yang terlihat | tidak tercatat | B |
| B4 | Toggle coverage — klik "Visible+, Visible+ Pro" | Klik toggle coverage | Perubahan peta/legenda — tidak diklik | tidak tercatat | B |
| B5 | Dropdown menu "Shop" / "Plans" / "Deals" / "About Us" / "Help" | Klik / hover menu | Isi dropdown — semua dropdown tertutup, tidak dibuka | tidak tercatat | B |
| B6 | Ikon search | Klik ikon search | Perilaku pencarian — tidak diuji | tidak tercatat | B |
| B7 | Ikon shopping-cart | Klik ikon cart | Perilaku cart — tidak diuji | tidak tercatat | B |
| B8 | Link "Sign in" | Klik "Sign in" | Apa pun di balik sign-in — tidak dicoba | tidak tercatat | B |
| B9 | Pop-up modal email — pemicu / waktu persis | Scroll / waktu di halaman | Pemicu dan waktu persis munculnya modal — hanya tercatat muncul saat scroll dekat footer | tidak tercatat | B |
| B10 | Form email — submit (inline footer + modal) | Klik "Yes, sign me up!" | Perilaku submit — tidak diisi/dikirim saat observasi | tidak tercatat | B |
| B11 | Banner cookie — tombol "Close" | Klik "Close" | Perilaku setelah menutup banner — tidak diklik | tidak tercatat | B |
| B12 | FAQ /plans — 7 pertanyaan tertutup | Klik pertanyaan FAQ | Jawaban FAQ — tidak dibuka | tidak tercatat | B |
| B13 | Link "Get details" (strip promo) | Klik "Get details" | Tujuan/detail promo — tidak dibuka | tidak tercatat | B |
| B14 | Hover effect (link, tombol, kartu) | Hover | Efek hover — tidak diuji | tidak tercatat | B |
| B15 | Layout mobile / perilaku responsif | Ubah ukuran viewport | Layout mobile — tidak diuji (observasi desktop 1919×998) | tidak tercatat | B |
| B16 | Scroll-reveal section | Scroll halaman | Apakah section fade/slide masuk saat scroll — tidak diukur | tidak tercatat | B |
| B17 | Filter dan "Sort by" di /shop/ | Klik filter / dropdown Sort by | Perilaku filter/sort daftar produk — tidak diuji | tidak tercatat | B |
| B18 | Tombol "Chat with us" | Klik tombol | Perilaku chat — tidak diklik | tidak tercatat | B |
| X1 | Loader bermerek di homepage (logo / teks / persentase / spinner) | — | Tidak ada loader bermerek di homepage di ketiga load — hanya putih polos | — | X |
| X2 | Currency selector | — | Tidak ada currency selector di halaman mana pun yang dikunjungi | — | X |
| X3 | Dukungan telepon (phone-based support) | — | Situs menyatakan "Visible does not offer phone-based support." | — | X |
| X4 | Toko fisik (physical store) | — | Situs menyatakan "We do not operate physical stores." | — | X |
| X5 | Alamat email / nomor telepon di halaman Contact | — | Tidak ada alamat email atau nomor telepon yang ditampilkan di halaman Contact | — | X |
| X6 | Video / kontrol play lain di Plans, Shop, About, Contact | — | Tidak ada video, durasi, atau kontrol play lain di halaman lain yang dikunjungi | — | X |
| X7 | Harga di halaman Contact | — | Tidak ada harga di halaman Contact | — | X |

Catatan §8A: V = terdokumentasi (teramati di laporan inspeksi), B = belum teramati, X = tidak ada di situs. Durasi/Easing V8 dan V9 diisi dari inspeksi terminal 27 Nov 2026 (lihat section "INSPEKSI TERMINAL — NILAI CSS TERUKUR" di prompt-final); baris lain tetap "tidak tercatat" karena nilainya tidak ada di CSS/HTML.

## 9. ALUR

- Pengunjung masuk lewat https://noripantrysystems.example → redirect ke https://noripantrysystems.example → strip promo + header + hero plan $19/mo → bandingkan 3 kartu plan → section penawaran, coverage, referral, Back Market → kepercayaan (Trustpilot, review) → aplikasi → label BroadbandFacts → Best Buy → form email footer → footer.
- Jalur lain: Plans (bandingkan plan + FAQ), Shop (filter ponsel, harga Affirm, bawa ponsel sendiri / upgrade), About Us (nilai perusahaan, penghargaan), Help/Contact (chat, X @visiblecare, Messenger @VisibleMobile — tanpa telepon dan tanpa toko fisik).
- Tidak ada alur checkout, sign-in, atau pengisian form yang dicoba saat observasi.

## 10. FORMULIR

- Form email footer (inline) dan modal email (pop-up): field "Email Address (Required)", tombol "Yes, sign me up!", teks persetujuan marketing email + Privacy Policy. Tidak diisi/dikirim.
- Tidak ada form lain yang terlihat (tidak ada form kontak dengan field nama/pesan; Contact hanya berisi instruksi chat).

## 11. KOMPONEN YANG DIPAKAI ULANG

- Header putih sticky + strip promo cyan + tombol "Chat with us" + banner cookie: di semua halaman.
- Kartu plan 3 kolom ($19 / $29 / $39): homepage dan /plans (isi sama, label tombol sedikit berbeda).
- Label BroadbandFacts 3 kolom ($25 / $35 / $45): homepage dan /plans.
- Form email footer: inline di footer homepage; wording yang sama di modal pop-up.
- Footer 5 kolom + link bawah: di semua halaman.

## 12. CATATAN ANOMALI / TIDAK TERVERIFIKASI

- Redirect: https://noripantrysystems.example redirect ke https://noripantrysystems.example — replika memakai path lokal (index.html) dan mencatat redirect ini.
- Loader smiley hanya teramati di halaman shop (/shop/); homepage hanya blank putih sesaat di ketiga load. Apakah blank homepage adalah preloader smiley yang sama sebelum smiley ter-paint TIDAK terverifikasi — hanya dugaan, dicatat jujur di sini dan di laporan beda. Replika homepage TIDAK membuat-buat loader; replika tampil langsung (blank putih sesaat hanya keadaan sebelum render, bukan loader bermerek).
- Video hero tidak terlihat diputar di screenshot mana pun (panel biru gelap solid, scrubber tetap di 0). Playback/autoplay TIDAK teramati. Replika memakai panel diam berlabel dan TIDAK memakai tag `<video>`.
- Hero carousel: 5 slide ada di DOM, tapi headline yang tampil tetap "Get Visible for $19/mo for 1yr" antar screenshot berurutan — auto-rotation tidak teramati berubah, interval tidak tercatat. Replika menampilkan slide utama dan menyediakan kontrol slide lain sebagai pilihan manual (bukan klaim auto-rotate).
- Harga toggle annual tidak diklik ("Pay annually" / "Annually" tidak diklik); hanya angka Black Friday Visible+ Pro $225/year dan setara $18.75/mo yang terlihat. Harga annual per plan di luar angka itu tidak tercatat.
- Footnote 1–11 terpotong di teks halaman yang dibaca; jawaban FAQ (7 pertanyaan di /plans) tertutup dan tidak dibuka; tooltip "More information" tidak dibuka; detail peta coverage tidak dibuka.
- Penawaran "15-day free trial", "Bring a Friend" ($20 referral), dan trade-in tidak terverifikasi di luar wording halaman yang dikutip di §7.
- Layout mobile, search, cart, hover, sign-in, dan checkout tidak diuji/dicoba.
- Halaman yang disebut di menu/footer tetapi tidak dibuka: Deals, Coverage map, Bring your own device, Trade-in program, Visible Payback, Bring a Friend, Global Pass, Visible Protect, Affirm Financing, Returns policy, SIM Central, Blog, Newsroom, Affiliate Program, Merch Store, dan halaman produk individual di shop. Link-link itu ada di replika sebagai label, tanpa isi halaman yang dikarang.
- "© 2026 Visible. All rights reserved." — tahun 2026 sesuai observasi.
