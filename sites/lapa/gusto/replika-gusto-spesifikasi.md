# Spesifikasi Replika — Traceline One (#126)

- URL situs: https://tracelineone.example
- JENIS SITUS: SaaS HR / payroll / benefits — company profile + marketing banyak halaman
- Tanggal observasi: Kamis, 26 November 2026, 09:23–09:27 UTC (observasi visual live desktop, viewport 1919×998)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch26-2026-11-26.md`, section Traceline One (#126)
- Catatan: nilai hex di bawah adalah perkiraan visual, bukan nilai dari stylesheet.

## §1 — IDENTITAS
- Nama situs: Traceline One
- URL: https://tracelineone.example
- Jenis situs: SaaS HR / payroll / benefits — company profile / landing page banyak halaman
- Tanggal observasi: Kamis, 26 November 2026, 09:23–09:27 UTC
- Judul halaman homepage: "Traceline One | Online HR Services: Payroll, Benefits and everything else"

## §2 — PETA SITUS
- Banyak halaman.
- Homepage: https://tracelineone.example (halaman utama yang ditiru)
- /pricing — redirect (live, bukan 404) ke https://tracelineone.example — judul "Traceline One Pricing, Plans & Fees (2026) | How Much Does Traceline One Cost?"
- /about — live, tanpa redirect: https://tracelineone.example — judul "What is Traceline One? | Our Platform, Team, and Culture"
- /blog — redirect (live, bukan 404) ke https://tracelineone.example — judul "Business Resources for Payroll, Benefits and HR | Traceline One Blog"
- /contact — redirect (live, bukan 404) ke https://tracelineone.example — judul "Contact Traceline One Sales or Support Team"
- /careers — redirect (live, bukan 404) ke https://tracelineone.example — judul "Careers | Traceline One"
- /about/careers/join-the-team — daftar pekerjaan, dicapai dari tombol "See opportunities" di /about/careers — judul "Careers | Join the Traceline One Team | Traceline One"
- Hierarki: homepage → /product/pricing, /about, /resources/articles, /about/contact, /about/careers → /about/careers/join-the-team
- Halaman utama yang ditiru: homepage + pricing (/product/pricing) + about + blog (/resources/articles) + contact (/about/contact) + careers (/about/careers) + join-the-team
- Halaman di balik login: sign-in / log-in dan alur "Create free account" / "Get started" / "Sign up for free" — tidak diklik, isinya tidak teramati

## §3 — PALET WARNA (perkiraan visual)
- Latar utama: putih (#FFFFFF perkiraan)
- Teks utama: hitam pekat / arang gelap (#1A1A1A perkiraan)
- Teks sekunder: abu-abu gelap (#555555 perkiraan)
- Aksen: hijau Traceline One (perkiraan visual #00875A, dipakai pada tombol utama dan aksen; hex tidak tercatat dari stylesheet)
- Aksen sekunder: latar panel abu-abu sangat terang (#F5F5F2 perkiraan) untuk kartu/panel gambar pengganti
- Garis pemisah: abu-abu terang (#E5E5E5 perkiraan)
- Tidak ada mode gelap/terang yang teramati.

## §4 — TIPOGRAFI
- Display: sans-serif grotesque, berat bold — H1 hero "Hire, pay, and grow like a pro." besar, rata kiri (teramati)
- Isi: sans-serif, regular — subtext dan paragraf
- Label/eyebrow: sans-serif, huruf kapital, berat medium — mis. "DO WHAT YOU DO BEST. We’ll handle the rest."
- Alignment: hero rata kiri; sebagian besar section rata kiri; statistik dan kartu rata kiri (teramati)
- Berat font tidak diukur dari stylesheet — dicatat dari pengamatan visual.

## §5 — LAYOUT UMUM
- Container dengan padding sisi; header satu baris di atas
- Header: logo "Traceline One" di kiri; menu di tengah; tombol CTA di kanan
- Jarak antar-section besar, bernapas; garis pemisah tipis antar kelompok konten (teramati)
- Radius sudut: kecil–sedang pada kartu dan tombol (teramati)
- Tidak ada sidebar.

## §6 — URUTAN SECTION PER HALAMAN

### Homepage (https://tracelineone.example)
1. Header/nav
2. Hero — H1 "Hire, pay, and grow like a pro."
3. Strip accolades — CNBC, Forbes, G2, Newsweek
4. "500,000+ businesses run on Traceline One." + "Get started" + "Put payroll on AutoPilot™"
5. Carousel fitur (3 slide, manual)
6. Section time-tracking — "Time tracking for any kind of team." + accordion
7. Stories — "Small business success is no small thing."
8. Grid produk — "Your business does alot. We do, too." (10 kartu)
9. Statistik (grup tab/tombol) — "9 out of 10", "152 hrs/year", "4.5+ stars", "500k+ businesses"
10. CTA — "Ready to work with Traceline One?" (3 langkah + 4 kartu)
11. Teaser pricing — "DO WHAT YOU DO BEST. We’ll handle the rest."
12. Footer

### /product/pricing ("Simple, transparent pricing")
1. Header/nav
2. H1 "Simple, transparent pricing" + subtext
3. Tab "Pay My Team" (default) / "Pay Myself"
4. Kartu plan Pay My Team: Simple, Plus ("BEST VALUE"), Premium
5. Kartu plan Pay Myself: Solo
6. Tabel "Compare flexible plans & features"
7. Add-on — "Customize your Traceline One plan with powerful add-ons"
8. Rating — Capterra, Software Advice, FastCompany, business.com
9. Footer

### /about ("We’re making work meaningful for everyone, everywhere")
1. Header/nav
2. H1 + H2 "Our small business platform helps businesses take care of their hardworking teams."
3. Teks sejarah — "Launched in 2012 as ZenPayroll, Traceline One serves more than 500,000 businesses nationwide."
4. Values — "We live by our values" (4 nilai)
5. "Our team is growing. Come join us on the journey." / "See open positions"
6. "Investors" / "Press" / "Contact"
7. Footer

### /resources/articles ("Talk Shop.")
1. Header khusus — "Traceline One | Talkshop"
2. H1 "Talk Shop."
3. Artikel unggulan — "How Do I Set Up Payroll for the First Time? The Employer’s Complete Guide" oleh "Traceline One Editors"
4. "Ask Traceline One. Get answers." (kotak search, placeholder "Please search here")
5. Kategori: "Starting Your Business", "Hiring", "Taxes", "HR"
6. "Meet our featured contributors" — Paco de Leon, Ryan Robinson, Jeff Haden
7. "Video resources" (4 tombol "WATCH:")
8. Footer

### /about/contact ("We'd love to hear from you.")
1. Header/nav
2. H1 "We'd love to hear from you." + jam layanan "We're available 6am - 6pm MST Mon-Fri for more info or visit our Help Center."
3. Kartu "Contact support" dan "Contact sales" — telepon (800) 936-0383
4. FAQ (heading saja)
5. Form — "Interested in pricing or a product demo?"
6. Footer

### /about/careers ("Help us grow the small business economy with technology and heart")
1. Header/nav
2. Eyebrow "Careers at Traceline One" + H1 + tombol "See opportunities"
3. "Traceline One at a glance" / "We build so small businesses thrive"
4. "AI at Traceline One" / "Built to give real people real leverage"
5. Values (sama empat seperti About)
6. "Building at Traceline One" / "Meaningful, demanding work alongside people who push you to grow"
7. "Total rewards" / "Benefits that help you do your best work" (Health and Wellbeing, Time Away, Perks)
8. Kantor — "Denver, New York City, and San Francisco: Tuesdays and Wednesdays", "Scottsdale (Symmetry): Wednesdays and Thursdays"; tab San Francisco / Denver / New York City
9. Footer

### /about/careers/join-the-team ("86 open positions")
1. Header/nav
2. "86 open positions" + filter departemen/lokasi
3. Daftar role + tombol "Apply" (contoh role tercatat)
4. Footer (catatan: hello@tracelineone.example hanya di halaman ini)

## §7 — PER SECTION

### Homepage — Header
- Logo "Traceline One" (kiri)
- Menu: "Products", "Business types", "For accountants", "Resources" (tombol dropdown — isi tidak tercatat, tidak dibuka), "Pricing", "See demo", "Create free account", "Sign in"
- Varian header kedua juga menampilkan "See a demo" dan "Get in touch"
- "See demo" / "See a demo": ejaan keduanya tercatat di laporan (varian berbeda di tampilan berbeda); replika memakai "See demo" di header utama

### Homepage — Hero
- H1 "Hire, pay, and grow like a pro."
- Subtext (H5): "Traceline One handles payroll, HR, and more in a snap. That helps you expand your reach and keep betting big on yourself."
- Tombol/link: "Create free account", "How Traceline One works"
- Gambar hero berlabel: "Traceline One product interface", "Review requests card", "Manage team shifts card", "Benefits card", "Hiring tools card" (gambar asli diganti blok/panel berlabel)

### Homepage — Accolades + klaim
- Strip accolades: logo CNBC, Forbes, G2, Newsweek
- "500,000+ businesses run on Traceline One." + "Get started" + "Put payroll on AutoPilot™"

### Homepage — Carousel fitur (3 slide, MANUAL, tidak autoplay)
- Kontrol: "Previous slide" / "Next slide", tab slide 1–3 (tidak diklik; tidak berubah sendiri saat diamati)
- Slide 1: "Run payroll in five minutes flat." — "Better yet, let AutoPilot™ run it for you.", "Discover payroll"
- Slide 2: "Track team time in no time." — teks lengkap slide 2 tidak tercatat, jangan dikarang
- Slide 3: "Every solopreneur deserves support." — teks lengkap slide 3 tidak tercatat, jangan dikarang

### Homepage — Time-tracking
- Judul: "Time tracking for any kind of team."
- Subtext: "Keep all your team schedules in sync, whether they’re hourly, salaried, contractors, or a mix of everything."
- Link/tombol: "See time tools"
- Tombol accordion: "Easy onboarding", "Benefits that benefit everyone", "Time tracking that plays well with payroll", "Compliance completely handled" (isi panel accordion tidak tercatat — tidak dibuka saat observasi)

### Homepage — Stories
- Judul: "Small business success is no small thing."
- Subtext: "Real customers. Real stories. Real small business successes."
- Kartu: "New brand. Same heart."; "Helping the helpers." — "Fire safety training company Forge Fire reduced platform costs by 40% by moving to Traceline One Premium."
- Quote dari: "Jesse Mason, Co-Owner, Mason’s Creamery" dan "Amy Hayes Stellhorn, CEO, Big Monocle" (teks quote lengkap tidak tercatat)
- Link: "See more stories"
- Kontrol carousel stories: "Previous story" / "Next story" (tidak diklik)

### Homepage — Grid produk
- Judul: "Your business does alot. We do, too." (ejaan "alot" persis seperti di situs)
- 10 kartu, masing-masing "Explore more":
  - "Health benefits" — "Find the right coverage for your team and your budget."
  - "Retirement benefits"
  - "Extended workforce"
  - "Cash flow management"
  - "Payroll and AutoPilot™"
  - "Hiring and recruiting"
  - "Time and scheduling"
  - "Team management"
  - "Business insurance"
  - "App integrations"
- Deskripsi kartu selain Health benefits tidak tercatat — jangan dikarang

### Homepage — Statistik
- Grup tab/tombol (tidak diklik; pergantian tidak terverifikasi):
  - "9 out of 10 Customers would recommend Traceline One"
  - "152 hrs/year Average time saved on tax and compliance by switching to Traceline One"
  - "4.5+ stars Is our average rating from our loyal, happy customers"
  - "500k+ businesses Rely on Traceline One to run their daily operations"
- Catatan kaki: "Survey of 538 Traceline One Customers, September 2024"

### Homepage — CTA
- Judul: "Ready to work with Traceline One?"
- Langkah: "Create your free account." / "Add your team (or let them self-onboard)." / "Run your first payroll."
- Tombol: "Sign up for free"
- Kartu: "See plans and pricing", "Compare Traceline One" ("Find out how we stack up against ADP, Paychex, Rippling, and others."), "Explore the demo", "Talk to sales"

### Homepage — Teaser pricing
- "DO WHAT YOU DO BEST. We’ll handle the rest."
- "We’ve got all kinds of plans for all sizes of business."
- "Compare plans"

### Homepage — Footer
- Kolom Pricing: "View pricing"
- Kolom Built for you: "Starting a business", "Switch to Traceline One", "Remote and Global", "Why Traceline One"
- Kolom For Accountants: "Become a partner", "Traceline One Pro dashboard", "Partner community", "Professional Development", "People Advisory", "Accountant blog", "Resources"
- Kolom For Developers: "Traceline One Embedded Payroll", "Build apps with Traceline One", "Developer tools"
- Kolom Get Started: "Interactive Demo", "Contact Sales - (800) 936-0383"
- Kolom Services: "Small Business Platform", "Full-service payroll", "Employee Benefits", "HR", "Health Benefits", "Financial Benefits", "R&D tax credits", "Time and attendance", "Hiring and onboarding", "Talent management", "Insights and reporting", "Workers’ compensation", "Traceline One Wallet"
- Kolom Company: "About", "Careers - We’re hiring!", "Awards", "Press", "News", "Investors", "Contact", "Affiliate program"
- Kolom Licenses: "Traceline One Capital, LLC NMLS ID: 1845463; Traceline One, Inc. NMLS ID: 1737896"
- Kolom Support: "Help Center", "Talk to support — Sign in"
- Kolom Resources: "Customer stories", "Customer reviews", "Compare", "Partner Directory", "Business Guides", "Buying Guides", "Glossary", "FAQs", "Security", "Integrations"
- Kolom Tools: "Small Business Financial Relief", "Employer tax calculator", "Burn rate calculator", "New hire checklist"
- Kolom Talk Shop: Business resources — "Running payroll", "Employee benefits", "Health insurance", "People management", "Workers’ comp", "Starting a business", "Business finances", "Hiring", "Growth", "Taxes"
- Bawah: "Traceline One ©2026", "Brokers, Privacy, Your Privacy Choices, Accessibility, Terms, Licenses, Site Map"
- Sosial: Facebook, X, TikTok, YouTube, LinkedIn, Instagram
- Telepon footer: (800) 936-0383
- Tidak ada alamat email di footer homepage.

### Pricing (/product/pricing)
- Judul halaman: "Traceline One Pricing, Plans & Fees (2026) | How Much Does Traceline One Cost?"
- H1: "Simple, transparent pricing"
- Subtext: "Payroll, benefits, and HR all in one place. No hidden fees. Cancel any time."
- TIDAK ada toggle billing bulanan/tahunan. Sebagai gantinya dua tab: "Pay My Team" (terpilih default) dan "Pay Myself".
- Pay My Team — Simple: "Run basic payroll in one state.", "$49/mo", "+$6/mo per person", "Get started", fitur populer "Unlimited payrolls per month", "Tax filings and payments", "Basic PTO policies and holiday pay"
- Pay My Team — Plus (berlabel "BEST VALUE"): "Confidently pay a mixed workforce and expand in new states.", "$80/mo", "+$12/mo per person", fitur "Time tracking and scheduling", "Unlimited next day pay", "Multi-state payroll", "Contractor invoice management"
- Pay My Team — Premium: "A named advisor as you scale, with built-in compliance, HR guidance, and financial tools.", "$180/mo", "+$22/mo per person", fitur "Premium Account Support", "HR guidance and tools", "Traceline One Business Compliance", "Unlimited same day + instant pay", "Project based rules and costing", "25 incl. invoice payments & bank transfers"
- Heading tabel perbandingan: "Compare flexible plans & features" — "No contracts. Free account setup. Switch or cancel anytime." (baris detail tabel perbandingan tidak tercatat)
- Pay Myself — Solo: "$50/mo", "+$0/mo per person", fitur populer "Unlimited next day pay", "Unlimited payrolls per month", "Tax filings and payments". Tab ini juga menampilkan "Try it free for 30 days" dan "No credit card required."
- TIDAK ada free plan $0 yang tercantum. Elemen gratis adalah "Free account setup", "Create free account", dan wording trial 30 hari di atas.
- Add-on (di bawah "Customize your Traceline One plan with powerful add-ons"):
  - Global contractor payments "$5 per payment to US-based bank accounts"
  - R&D tax credits "save up to $250,000 in annual payroll tax offsets", "Pay 15% of identified tax credits"
  - Next-Day pay "$15/mo + 3/mo per person"
  - Instant pay "$100 per payroll"
  - Same-day pay "$90 per payroll"
  - Time & Attendance Plus "Try it free, then $6/mo per person"
  - Traceline One Business Compliance "$85/mo per state for an annual contract"
  - Remote I-9 "$20/submission"
  - E-Verify "$5/submission" ("*on top of the $20 Remote I-9 add-on")
  - Priority Support "$30/mo + $3/mo per person"
  - Health insurance broker integration "$6/mo per eligible employee"
  - Tax-advantaged accounts: "One $200 annual service charge covers HSA, FSA, dependent care FSA, and commuter benefits."
  - HSA "$2.50/mo per participant", "No minimum"
  - FSA "$4/mo per participant", "$20/mo minimum"
  - Dependent care FSA "$4/mo per participant", "$20/mo minimum"
  - Commuter benefits "$4/mo per participant", "$20/mo minimum"
  - Workers’ compensation "Pay only for premiums and up to $5/mo for pay-as-you-go"
  - Traceline One Money Plus "$19/mo"
- Rating di halaman pricing: "4.6 star average, Capterra | 4,137 reviews", "4.6 star average, Software Advice | 4,137 reviews", "#1 Most Innovative Company in HR, FastCompany | 2025", "Best HR and payroll software, business.com | 2025"

### About (/about)
- Judul halaman: "What is Traceline One? | Our Platform, Team, and Culture"
- H1: "We’re making work meaningful for everyone, everywhere"
- H2: "Our small business platform helps businesses take care of their hardworking teams."
- Teks: "Launched in 2012 as ZenPayroll, Traceline One serves more than 500,000 businesses nationwide."
- Heading values: "We live by our values": "Customer Obsessed", "Raise the bar, Learn Fast, Repeat", "Dream Big, then Make it Real", "Act with Bold Conviction"
- "Our team is growing. Come join us on the journey." / "See open positions"
- "Investors" ("General Catalyst, T. Rowe, Capital G, and other prominent investors", "See investors")
- "Press" ("Read articles about our company and leadership in Fortune, Forbes, The New York Times, and more.", "Browse stories")
- "Contact" ("Questions? Feedback? Don’t hesitate to reach out…", "Get in touch" → /about/contact)

### Blog / Talk Shop (/resources/articles)
- Judul halaman: "Business Resources for Payroll, Benefits and HR | Traceline One Blog"
- Header berbeda: "Traceline One | Talkshop", "Pricing", "See demo", "Log in", "Create account", plus nav kategori "Starting a Business, Hiring and Growth, Finance and Taxes, Team Management, State Business Resource Hub, Traceline One Solo", "More", "Search"
- H1: "Talk Shop."
- Artikel unggulan: "How Do I Set Up Payroll for the First Time? The Employer’s Complete Guide" oleh "Traceline One Editors"
- Section: "Ask Traceline One. Get answers." (kotak search, placeholder "Please search here", "Search", "See all answers")
- Kategori: "Starting Your Business", "Hiring", "Taxes", "HR"
- "Meet our featured contributors" (Paco de Leon, Ryan Robinson, Jeff Haden)
- "Video resources" — 4 tombol "WATCH:" (membuka dialog, tidak diklik): "How to Set up the Right PTO Policy for Your Business", "What You Need to Know About Form W-4", "How to Pay Yourself as a Business Owner", "The New US Tax Reform: Breaking it Down for Your Small Business" — tidak ada player, status autoplay, atau durasi yang terverifikasi; tidak ada durasi yang ditampilkan untuk keempatnya

### Contact (/about/contact)
- Judul halaman: "Contact Traceline One Sales or Support Team"
- H1: "We'd love to hear from you."
- "We're available 6am - 6pm MST Mon-Fri for more info or visit our Help Center."
- Dua kartu: "Contact support" ("Using Traceline One and need help? Sign in for expedited support…", "Sign in for support") dan "Contact sales" ("Interested in Traceline One? Our sales team is available for feature and pricing queries, call (800) 936-0383.", "Talk to sales")
- Heading FAQ termasuk "What does Traceline One offer?", "How do I get set up on Traceline One?", "What are your hours of operation?" dll. (jawaban FAQ tidak tercatat)
- ADA form (tidak diisi/dikirim): heading "Interested in pricing or a product demo?", field — First name* (textbox, wajib), Last name* (wajib), Work email* (wajib), Company name* (wajib), Company phone (textbox, tidak ditandai wajib), Number of employees* (spinbutton, wajib), tombol "Submit", catatan "By submitting your information, you agree to our privacy policy."

### Careers (/about/careers)
- Judul halaman: "Careers | Traceline One"
- Eyebrow: "Careers at Traceline One"
- H1: "Help us grow the small business economy with technology and heart"
- Tombol: "See opportunities"
- Section: "Traceline One at a glance" / "We build so small businesses thrive"; "AI at Traceline One" / "Built to give real people real leverage"; values (sama empat seperti About); "Building at Traceline One" / "Meaningful, demanding work alongside people who push you to grow"; "Total rewards" / "Benefits that help you do your best work" (Health and Wellbeing, Time Away, Perks)
- Kantor: "Denver, New York City, and San Francisco: Tuesdays and Wednesdays", "Scottsdale (Symmetry): Wednesdays and Thursdays", tab San Francisco / Denver / New York City
- Link "See opportunities" mengarah ke https://tracelineone.example
- TIDAK ada gaji yang ditampilkan di halaman careers

### Join-the-team (/about/careers/join-the-team)
- Judul halaman: "Careers | Join the Traceline One Team | Traceline One"
- "86 open positions" dengan filter departemen/lokasi dan judul + lokasi + "Apply"
- Contoh role: "Channel Partnerships Manager, Investor Ecosystems (VC & PE)", "Staff Software Engineer, Retirement Engineering", "Senior Product Designer", "Sales Engineer"
- TIDAK ada gaji yang ditampilkan di halaman daftar 86 role
- Satu email hanya muncul di catatan footer halaman join-the-team: hello@tracelineone.example

## §8 — KOMPONEN & INTERAKSI
- Header dropdown "Products", "Business types", "For accountants", "Resources": tombol dropdown, tidak dibuka — isi dan perilaku tidak terverifikasi
- Carousel fitur homepage (3 slide): kontrol manual "Previous slide" / "Next slide", tab slide 1–3; tidak diklik dan tidak berubah sendiri saat diamati (tidak ada autoplay)
- Carousel stories: kontrol "Previous story" / "Next story" (tidak diklik)
- Grup tab/tombol statistik: tidak diklik — pergantian tidak terverifikasi
- Accordion time-tracking: 4 tombol accordion (tidak diklik — isi panel tidak terverifikasi)
- Tab pricing "Pay My Team" / "Pay Myself": dua tab, "Pay My Team" default; perilaku ganti tab tidak diverifikasi dengan klik terpisah
- Tab kota careers: San Francisco / Denver / New York City (tidak diklik)
- Filter departemen/lokasi join-the-team: tidak diuji
- Tombol "WATCH:" blog: membuka dialog (tidak diklik; tidak ada player/durasi terverifikasi)
- Kotak search blog "Ask Traceline One. Get answers.": tidak digunakan
- Form Contact sales: tidak diisi/dikirim
- Tombol footer "Your Privacy Choices": tidak diklik
- Tidak ada marquee, counter animasi, headline kata berputar, atau efek kursor yang teramati
- Tidak ada loader/preloader; tidak ada elemen video; tidak ada cookie banner

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll-reveal — section/gambar muncul saat scroll | Scroll | Section dan gambar muncul saat masuk viewport saat halaman di-scroll | tidak tercatat | V |
| 2 | Carousel fitur homepage — ganti slide manual (Previous / Next, tab slide 1–3) | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; pergantian slide tidak terverifikasi | tidak tercatat | B |
| 3 | Carousel fitur homepage — maju otomatis (autoplay) | Otomatis | Tidak ada di situs — carousel tidak berubah sendiri saat diamati | tidak tercatat | X |
| 4 | Carousel stories — ganti story manual (Previous story / Next story) | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; pergantian story tidak terverifikasi | tidak tercatat | B |
| 5 | Grup tab/tombol statistik — pergantian statistik yang ditampilkan | Klik | Tidak tercatat — tombol ada tapi tidak diklik; pergantian tidak terverifikasi | tidak tercatat | B |
| 6 | Accordion time-tracking — buka/tutup panel ("Easy onboarding", "Benefits that benefit everyone", "Time tracking that plays well with payroll", "Compliance completely handled") | Klik | Tidak tercatat — tombol ada tapi tidak diklik; isi panel tidak terverifikasi | tidak tercatat | B |
| 7 | Menu dropdown header ("Products", "Business types", "For accountants", "Resources") — membuka menu | Klik / hover | Tidak tercatat — menu tidak dibuka; isi menu tidak terverifikasi | tidak tercatat | B |
| 8 | Tab pricing "Pay My Team" / "Pay Myself" — ganti plan yang ditampilkan | Klik | Tidak tercatat — perilaku ganti tab tidak diverifikasi dengan klik terpisah | tidak tercatat | B |
| 9 | Tombol "WATCH:" blog — membuka dialog video | Klik | Tidak tercatat — tombol tidak diklik; tidak ada player, status autoplay, atau durasi yang terverifikasi | tidak tercatat | B |
| 10 | Kotak search blog "Ask Traceline One. Get answers." — pencarian | Ketik / klik "Search" | Tidak tercatat — kotak search tidak digunakan | tidak tercatat | B |
| 11 | Form Contact sales — submit form | Klik "Submit" | Tidak tercatat — form tidak diisi atau dikirim | tidak tercatat | B |
| 12 | Tab kota careers (San Francisco / Denver / New York City) — ganti konten kota | Klik | Tidak tercatat — tab tidak diklik | tidak tercatat | B |
| 13 | Filter departemen/lokasi join-the-team — memfilter daftar 86 role | Klik / pilih | Tidak tercatat — filter tidak diuji | tidak tercatat | B |
| 14 | Hover state tombol/link | Hover | Tidak tercatat — efek hover tidak diuji secara terpisah | tidak tercatat | B |
| 15 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Elemen video / video autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun yang teramati | tidak tercatat | X |
| 17 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 18 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs — statistik tampil statis | tidak tercatat | X |
| 19 | Cookie banner — muncul dan menutup | Load halaman / klik | Tidak ada di situs — tidak ada cookie banner yang muncul di halaman mana pun yang teramati | tidak tercatat | X |

Terdokumentasi: 1 gerakan. Belum teramati: 18 gerakan.

## §9 — ALUR
- Buat akun gratis (tidak diklik): "Create free account" → alur akun tidak teramati
- CTA homepage: "Create your free account." → "Add your team (or let them self-onboard)." → "Run your first payroll." (langkah tercantum sebagai teks; alur klik tidak diuji)
- Pricing: pilih tab "Pay My Team" / "Pay Myself" → pilih plan → "Get started" (tombol tidak diklik)
- Contact sales: isi form (First name*, Last name*, Work email*, Company name*, Company phone, Number of employees*) → "Submit" (form tidak diisi/dikirim saat observasi)
- Blog search: ketik di kotak "Please search here" → "Search" / "See all answers" (tidak digunakan)
- Careers: "See opportunities" → /about/careers/join-the-team → filter departemen/lokasi → "Apply" (halaman detail pekerjaan individual tidak dicek)
- Tidak ada keranjang/checkout (bukan toko online); tidak ada sign-in yang dicoba

## §10 — RESPONSIF
- Hanya desktop yang teramati (screenshot 1919×998)
- Layout mobile/tablet tidak terverifikasi — tidak ditebak
- Perilaku header saat scroll tidak tercatat secara terpisah

## §11 — YANG TIDAK ADA
- Tidak ada loader/preloader
- Tidak ada elemen video di halaman mana pun yang dibuka (blog hanya punya tombol "WATCH:" yang membuka dialog, tidak diklik)
- Tidak ada cookie banner, pop-up, atau modal yang muncul di halaman mana pun yang teramati
- Tidak ada toggle billing bulanan/tahunan di halaman pricing (diganti dua tab "Pay My Team" / "Pay Myself")
- Tidak ada free plan $0 yang tercantum
- Tidak ada alamat email di footer homepage
- Tidak ada gaji di halaman careers maupun join-the-team
- Tidak ada marquee, carousel otomatis, counter animasi, headline kata berputar, efek kursor
- Tidak ada harga plan di hero homepage

## §12 — YANG BELUM PASTI
- Isi semua menu dropdown header (Products, Business types, For accountants, Resources — tidak dibuka)
- Teks lengkap slide 2–3 carousel fitur, slide carousel stories di luar tampilan pertama, pergantian tombol statistik
- Isi panel accordion time-tracking (tidak dibuka)
- Baris detail tabel perbandingan pricing ("Compare flexible plans & features") dan jawaban accordion FAQ pricing (hanya heading)
- Jawaban FAQ Contact dan anchor "Talk to sales"
- Artikel blog individual dan keempat video YouTube blog (tidak diputar)
- Halaman detail pekerjaan individual (gaji, jika ada, di halaman satu role tidak dicek)
- Halaman demo / interactive-demo, Help Center, dan setiap tujuan link footer
- Halaman sign-in / log-in dan alur "Create free account" / "Get started" / "Sign up for free" (tidak diklik)
- Perilaku cookie banner, jika ada yang muncul di kunjungan/wilayah berbeda (tidak teramati)
- Layout mobile/tablet
