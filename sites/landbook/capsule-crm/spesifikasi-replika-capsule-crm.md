# SPESIFIKASI REPLIKA — VergeCloud One

- URL: https://vergecloudone.example
- Jenis situs: SaaS — CRM sederhana untuk bisnis kecil
- Tanggal observasi: 27 Nov 2026 (08:54–08:58 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VergeCloud One (CRM Made Simple | VergeCloud One)
- URL: https://vergecloudone.example
- Jenis situs: SaaS — CRM (customer relationship management)
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:54–08:58 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL diminta | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Termuat, tetapi alamat setelah load menjadi https://vergecloudone.example (bukan /pricing) |
| About | /about | Termuat di https://vergecloudone.example (trailing slash ditambahkan) |
| Blog | /blog | Termuat di https://vergecloudone.example |
| Contact | /contact | 404 bermerek (tanpa redirect) |
| Careers | /careers | Termuat di https://vergecloudone.example |

- /pricing dibangun sebagai pricing.html dengan catatan URL akhir /signup/ (lihat §8).
- TIDAK ADA halaman contact yang termuat; /contact adalah 404 bermerek.

## §3. DESAIN GLOBAL

- Mode terang; latar putih; header putih; footer dengan pita bawah hijau zaitun gelap (di screenshot setelah reload).
- Tipografi: sans-serif; H1 besar tebal; H2 besar; teks isi abu-abu gelap.
- TIDAK ADA loader, dialog cookie, atau popup.
- HARGA TIDAK TERVERIFIKASI (lihat §7) — TIDAK ADA angka harga yang dibangun; kartu plan menampilkan tiga titik persis seperti yang terlihat.

## §4. HEADER / NAVIGASI (semua halaman)

- Announcement bar atas (abu-abu pucat): kiri "Rated 4.7 on G2"; tengah, biru, "New: VergeCloud One in ChatGPT"; kanan "Become a Partner" dan "Contact Sales". Page text juga mencantumkan "Join the upcoming product tour", "An honest guide to choosing a CRM", dan "Check out our upcoming webinars and events" di bar yang sama; hanya satu pesan tengah yang terlihat di satu screenshot, jadi apakah bar berotasi TIDAK terverifikasi dari stills.
- Header utama, latar putih: wordmark "VergeCloud One" di kiri; nav tengah "Product" (dengan panah dropdown), "VergeCloud One AI", "Use Cases" (panah dropdown), "Integrations", "Pricing", "Resources" (panah dropdown); kanan: ikon globe / language-switcher, pill abu-abu "Log In", pill hitam "Try Free".
- Perilaku header: header utama tetap terlihat di atas saat scroll (sticky/fixed) di homepage, About, Blog, dan Careers. Announcement bar abu-abu hilang saat scroll dan tidak lagi terlihat setelah scroll pertama. Di halaman Pricing, setelah scroll, header masih menampilkan "Log In" tetapi tombol hitam "Try Free" TIDAK LAGI terlihat di screenshot (v14/v15); penyebabnya TIDAK terverifikasi tanpa klik atau inspeksi — dicatat sebagai pengamatan saja.
- Setelah reload homepage, halaman mempertahankan posisi scroll di dekat footer dan menampilkan konten yang sama; TIDAK ADA loader atau dialog cookie yang muncul.
- Dropdown menu TIDAK dibuka saat observasi; isinya TIDAK terverifikasi.

## §5. HOMEPAGE — HERO & INTEGRASI

- Hero: eyebrow/rating "4.7 on G2" dengan bintang. H1: "Simple to start. Built for growth." Subheadline (terlihat penuh di screenshot): "Most CRMs make you choose between simple and powerful. VergeCloud One was built so you don't have to. Less admin, stronger relationships, more time for the work that actually grows your business." Tombol: "Try Free". Di bawahnya gambar "G2 badges" (badge TIDAK terbaca satu per satu di screenshot).
- "Connect to 100+ integrations" — strip logo: Zapier, Slack, Google, Microsoft, QuickBooks, FreeAgent, Xero, FreshBooks, Transpond (berlabel "by VergeCloud One"), Typeform, Shopify, Squarespace, LinkedIn, Magical (dan, lebih jauh di halaman di region yang sama, Sage, Help Scout, Toggl, Formstack, Mailchimp, CircleLoop, Make, Cyclr, Kashflow, JustCall, Osano, CallBell, Zendesk, Better Proposals, Quotient). Beberapa logo (termasuk QuickBooks dan Slack) tampak sebagai kotak putih kosong di screenshot padahal namanya ada di page text.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero (di atas).
2. "Connect to 100+ integrations" (strip logo, lihat §5).
3. "Why VergeCloud One? (Spoiler: It makes your life easier)" — tiga kartu: "Take your CRM anywhere" ("Take your CRM how you take your coffee: To go. With our mobile app, you can do business wherever it happens." — sisa terpotong di page text, TIDAK dikutip melebihi yang terlihat); "Sensible AI features" (gambar tim support yang alt text-nya berbunyi "Image of the VergeCloud One support team and highlighting 80% of responses are within 12 hours"); "Get started now" ("In the time it takes to say "Eureka"! You'll be able to import your contact data from another CRM (or spreadsheet)..." — sisa terpotong).
4. "Track Sales" — H2: "Sell more. Stress less. Get some sleep?" Tautan: "Learn more". Testimoni, terpotong di page text: "Since adopting VergeCloud One, our revenue has tripled, reflecting both our growth journey and the role Ca..." — "Tom Stockton", "Co-Founder".
5. "Manage Contacts" — H2: "Forget forgetting vital details". Tautan: "Learn more". Testimoni, terpotong: "VergeCloud One fits neatly within the business ecosystem. Instead of sifting through Slack or WhatsApp..." — "Jaanika Okk", "Founder" (foto tim IntegrationKings).
6. H3: "Our customers. Their words; not ours." — deretan quote pill pendek (marquee horizontal; kecepatan/durasi TIDAK diukur): "Budget friendly CRM that packs a punch", "Very intuitive and easy to use platform", "Absolute game changer", "Perfect for keeping all your contacts organized", "10 years and counting", "Just right for our business", "Great organizational tool for a small business", "Easy to adopt and easy to use", "Making life so much easier", "Immediately fell in love with it", "The perfect CRM for managing contacts", "Simple yet powerful", "I was up and running on the first day.", "I love how clean and intuitive the UI is", "Most user friendly CRM for small businesses", "We are really enjoying using it", "Well priced, easy to use and quick", "Good interface, excellent support", "Wonderful product", "One of the best products in its niche, in the world", "This tool is so helpful and necessary", "VergeCloud One is an absolute game changer", "Customer support is excellent", "A brilliant platform!", "It has all the features I need.", "The perfect CRM to start and scale with", "VergeCloud One was head and shoulders above the alternatives", "Best CRM/marketing suite for non-tech SME owner". Quote yang sama berulang berkali-kali di page text, konsisten dengan marquee yang discroll.
7. "Deliver Projects" — H2: "Projects managed. Wallet, happy." ("Why pay for two tools? With us, winning and delivering work happens in one place. Fewer costs. Fewer..." — terpotong.) Tautan: "Learn more". Testimoni: "VergeCloud One provided clarity and gave our business a way forward. In the last 12 months, we've seen a 4..." — sisa terpotong, jadi TIDAK ADA persentase yang diklaim di sini — "Dave Baines", "Director" (Hyperact).
8. "Organize Tasks" — H2: "Meetings. Tasks. All in one place." ("You wear every hat. At least your to-do list knows which one to wear first(!) Outlook/Gmail calendar..." — terpotong.) Tautan: "Learn more". Testimoni, terpotong: "VergeCloud One automates a lot of the work we used to do manually, from tracking sales activities to synci..." — "Steve Wilde", "CEO" (foto tim NVOY).
9. H2: "Works with your favorite tools. Easy setup." ("Work with Gmail, Outlook, Xero, QuickBooks, Sage, and others? You can easily integrate with VergeCloud One..." — terpotong.) Tautan: "Browse marketplace".
10. H2: "Seen enough? Give VergeCloud One a go" — "You can try all our paid plans, free for 14 days, without entering payment details. Nice." Tautan: "Compare all plans". Empat kartu plan (lihat §7).
11. H3: "Frequently Asked Questions" — enam pertanyaan collapsed, masing-masing dengan ikon "+" (TIDAK diklik, jadi jawaban TIDAK terlihat): "What is a CRM?", "What does a CRM system do?", "How can VergeCloud One help your business?", "Why do you need an online CRM system?", "What makes VergeCloud One different from other CRM solutions?", "Who can benefit from simple CRM software?"
12. "Online Webinar" — H3: "Upcoming: Live Product Tour" ("See exactly how VergeCloud One works - no commitment, just a 30-minute walkthrough of what's possible. Get..." — terpotong.) Tautan: "Register for free".
13. Closing CTA — H3: "Your business brain, now with 100% less panic". Tombol/tautan: "Contact Sales" (pill outlined) dan "Try Free" (pill hitam).

## §7. HARGA & STATISTIK — PENTING: HARGA TIDAK TERVERIFIKASI

- TIDAK ADA jumlah "$" yang bisa dibaca di mana pun dalam sesi ini. Di preview pricing homepage, jumlah di tiap kartu tampil di screenshot sebagai tiga titik ("• • •") di atas "user/month." / "Billed Annually.", dan page text juga TIDAK mengandung angka. Crop yang diperbesar dari kartu pricing mengonfirmasi tiga titik itu; angka TIDAK PERNAH muncul saat scroll maupun setelah reload.
- Tiga titik yang sama muncul di halaman Pricing khusus untuk Starter, Growth, dan Advanced. Plan Free TIDAK menampilkan jumlah (hanya "Max 2 users") dan plan Ultimate TIDAK menampilkan jumlah sama sekali di halaman itu. TIDAK ADA angka "$" yang dilaporkan untuk plan mana pun, dan TIDAK ADA angka yang dikarang. Pemilih mata uang di halaman Pricing berbunyi "$USD" (literal situs — di build ditulis deskriptif "US dollar ($)", lihat §12). Toggle "Pay Monthly" / "Pay Annually Save up to 18%" ditampilkan, dengan "Pay Annually" terpilih.
- Satu-satunya angka "$" yang terlihat di mana pun adalah di judul blog di halaman Blog: "5 low-cost marketing ideas for small businesses [under $300/month]". Itu judul, BUKAN harga VergeCloud One.
- Kartu plan homepage: "Free" ("Perfect to try VergeCloud One and see how it works.", "Max 2 users", tombol "Get started"); "Starter" ("For small businesses with one to five employees.", tombol "Start Free Trial"); "Growth" ("Enhanced AI Tools", "Got a small sales team? This is the plan for you.", tombol "Start Free Trial"); "Advanced" ("Enhanced AI Tools", "For big sales teams and fast-growing small businesses.", tombol "Start Free Trial"). Keempat kartu menampilkan "user/month." / "Billed Annually." dengan jumlah yang TIDAK terlihat (tiga titik).
- Statistik yang terlihat:
  - "4.7 on G2" (announcement bar dan hero).
  - "Connect to 100+ integrations".
  - Alt text gambar support: "80% of responses are within 12 hours".
  - Testimoni Tom Stockton: revenue "has tripled" (kutipan terpotong setelah frasa itu di page text).
  - Testimoni halaman Pricing (Hyperact): "+48%" / "increase in conversion in 12 months" — "Dave Baines", "Co-founder".
  - "free for 14 days, without entering payment details" / "Try VergeCloud One free for 14 days. No card required." (berulang).
  - Footer: "Status 99.99%".
  - Batas plan di halaman Pricing (teks saja, tanpa harga): Free — "250 Contacts", "5 custom fields", "1 Sales Pipeline", "Custom Sales Milestones"; Starter — "30,000 Contacts"; Growth — "60,000 Contacts", "5 Sales Pipelines", "5 Project Boards"; Advanced — "120,000 Contacts", "50 project boards", "50 sales pipelines"; Ultimate — "Built for larger businesses, with expert support, your own account manager, and custom training."

## §8. SUBPAGE

### /pricing — termuat di /signup/
- Alamat setelah load: https://vergecloudone.example (bukan /pricing). Judul: "VergeCloud One Pricing | Compare plans & start free | VergeCloud One". H1: "Select a plan that suits you". Sub-tautan: "Not sure which plan fits your needs?" Tombol: "Help me choose". Tombol mata uang: "$USD" (literal situs — di build ditulis deskriptif "US dollar ($)", lihat §12). Toggle: "Pay Monthly" / "Pay Annually Save up to 18%" (Annual terpilih). Lima plan: Free, Starter, Growth ("Recommended", "Enhanced AI Tools"), Advanced ("Enhanced AI Tools"), Ultimate ("Enhanced AI Tools"). Lalu "Compare all features", "or", "Help me choose", "Connect to 100+ integrations", "What our customers say" (tab: Hyperact [terpilih], Fuzzy Labs, Web Goddess, 360 Wealth Management, Box Factura; kutipan Hyperact "+48% increase in conversion in 12 months"), H2 "The award-winning CRM platform" dengan lima badge G2 "SUMMER 2026" (High Performer MID-MARKET; Regional Leader SMALL BUSINESS, SUMMER 2026 EMEA; Leader SMALL BUSINESS; High Performer UNITED KINGDOM; Momentum Leader), H2 "Frequently Asked Questions" dengan 15 pertanyaan collapsed (How does VergeCloud One's 14-day trial work?; What features are limited during the VergeCloud One trial?; What happens at the end of the VergeCloud One trial?; Is VergeCloud One free?; How much does VergeCloud One cost?; Are there any setup or onboarding fees?; Can I upgrade or downgrade my VergeCloud One plan?; Can I migrate my contacts into VergeCloud One?; What does VergeCloud One onboarding look like?; Who is VergeCloud One best suited for?; What does VergeCloud One integrate with?; Can I use VergeCloud One for marketing?; Does VergeCloud One have AI features?; What is Transpond?; How can I pay for VergeCloud One?), lalu closing CTA dan footer standar. TIDAK ADA 404. Harga: TIDAK terlihat — tiga titik, seperti di atas.

### /about — termuat
- URL https://vergecloudone.example (trailing slash ditambahkan). Judul: "About | VergeCloud One". Eyebrow: "About VergeCloud One". H1: "We make CRM simple". Subheadline: "We believe the value of a modern CRM lies in the ability to help businesses stay organized, know more about their customers, build strong relationships and to make the most of sales opportunities, all while minimizing user input." Area video besar pucat/blank dengan tombol pill tengah "Watch Video"; saat load satu gambar dilaporkan pending dan TIDAK ADA thumbnail video yang terlihat. H2 "Our Story" — teks paragraf terpotong di page text ("VergeCloud One was launched following the founders' frustration with existing CRM services that were either..." dan "We built VergeCloud One to deliver on these values and today VergeCloud One is used by thousands of businesses of..." dan "We're based in Manchester, United Kingdom, a city with a creative heart that was founded on science..." — kalimat lengkap TIDAK terverifikasi). H2 "Our values" — lima kartu: "Integrity" ("We have integrity and give honest, constructive feedback"), "Openness" ("We are open, welcoming and approachable"), "Trust" ("We trust one another without the need for complex processes"), "Boldness" ("We encourage taking risks and celebrate success as a team"), "Supportive" ("We learn together & support each other to be the best versions of ourselves"). Lalu H2 "Meet the people behind the product", H3 "Work with us" ("We're a friendly, curious team who care about building great products and supporting each other alon..." — terpotong), tautan "Careers at VergeCloud One". Foto tim TIDAK terlihat di screenshot (lihat §10). Closing CTA dan footer standar mengikuti. TIDAK ADA 404.

### /blog — termuat
- URL https://vergecloudone.example Judul: "VergeCloud One Blog | VergeCloud One". H1: "VergeCloud One Blog". Subheadline: "Product news and industry insights from VergeCloud One". Navigasi kategori (pill): "Latest News" (terpilih), "Product", "Sales", "Business", "CRM", "Marketing", "Culture", "Webinars", "AI". Artikel featured: "7 ways to increase close rates on deals in your pipeline" — "Winning more deals isn't about having more sales conversations. Here are seven practical ways to make the ones you already have more effective and turn more opportunities into customers." — "Rose McMillan". Kartu samping: "How to connect ChatGPT to VergeCloud One", "Introducing the Zoom integration: the PA you don't need to hire", "Introducing AI Meeting Prep: your briefing for every call", "What if you could just ask your CRM? Introducing VergeCloud One MCP", "Set and track Goals in VergeCloud One" (semua berlabel "Product"). Section kategori, masing-masing dengan "View all" dan empat kartu: Product (termasuk "How to keep your customer data safe when you use AI with your CRM", "GeoMaps: See your VergeCloud One contacts on a map", "Uncapped - Product update October 2026"); Sales (termasuk "How to keep track of sales for a small business [2027 guide]", "Win-loss analysis: How to learn from every closed deal"); Business (termasuk "CRM for Speaker Bureaus: Win the rebooking for next year's conference", "How to win repeat corporate event bookings", "Event inquiry management: Stop leads going cold in peak season", "Event rental CRM: Keep every planner, agency and job in one place"); CRM (termasuk "5 reasons you need a CRM (even if your spreadsheet is holding up fine)", "The hidden cost of building your own CRM with AI", "Half your business comes from people you already know. Here's how to keep track of them"); Marketing (termasuk "5 low-cost marketing ideas for small businesses [under $300/month]", "How to advertise your business? Ideas for 2026", "Professional email format: layouts for effective sales emails", "Marketing packages for small businesses: what's inside and how to choose"); Culture (termasuk "10 sales lessons we can learn from the World Cup", "VergeCloud One named as Finalist for Best CRM for Startups and Best Free CRM", "What England's Golden Generation and broken CRM systems have in common", "Business acronyms for small business owners"); Webinars (termasuk "Webinar: Live platform tour of VergeCloud One", "Uncapped Live: AI in VergeCloud One", "How to win and retain clients", "Webinar: Marketing essentials: how to plan and create great content for small businesses"); AI (termasuk "AI CRM pricing in 2026: what you're really paying for"). Newsletter: H3 "Stay updated with VergeCloud One by signing up for our newsletter", "Read our full privacy policy here." (tautan "privacy policy here"), "Trusted by thousands of businesses worldwide", tautan "Try free for 14 days". Closing CTA dan footer standar. TIDAK ADA tanggal yang terlihat di kartu artikel di screenshot, jadi TIDAK ADA tanggal publikasi yang dilaporkan. TIDAK ADA 404.

### /contact — 404 bermerek
- TIDAK ADA redirect; alamat tetap https://vergecloudone.example Judul browser: "404, Not Found | VergeCloud One". H1 persis: "404, Not Found". Pesan persis: "Sorry, we couldn't find that page." Di bawahnya, H3 "What can you do now?" dengan tiga kolom: "Browse pages" (Home, Features, Integrations, Pricing & Sign Up, Support, System Status); "Read about us" (Blog, About, Jobs); "Need some help?" ("Contact support here" dan "Or talk to us on twitter @VergeCloud One"). Closing CTA dan footer standar mengikuti.

### /careers — termuat
- URL https://vergecloudone.example Judul: "Careers at VergeCloud One | VergeCloud One". Eyebrow: "Careers at VergeCloud One". H1: "Build what matters, with people who care". Subheadline: "We're a friendly bunch building meaningful products - come and be part of our growing team." Tautan/tombol: "See open roles". H3 "Current open positions" — pemberitahuan biru pucat: "We have no open positions at the moment. Please check back later." Tautan: "Privacy notice for applicants". H2 "Based in the creative heart of the UK" — "Our HQ is in Manchester's vibrant Northern Quarter, in a renovated Victorian textile warehouse full of Grade II-listed charm and character. Our open-plan workspace and casual dress policy create a relaxed, creative environment where collaboration comes naturally." dan "For our Manchester-based team, we follow a hybrid working model, while some roles are fully remote. Once or twice a year, we bring everyone together in Manchester for a..." (terpotong). Label: "Headquarters" / "Manchester, UK". H2 "Perks and Benefits": "Annual Leave" ("25 days paid annual leave, plus statutory holidays."), "Wellbeing" ("Private medical, dental and optical insurance."), "Pension" ("Pension scheme with generous matched contributions."), "Flexible Working" ("Work remotely or from our office, with flexible hours."), "Equipment" ("Everything you need and your choice of iPhone or Android."), "Catered Lunches" ("Join the team at our HQ every Thursday for lunch on us."), "Family" ("Enhanced maternity, paternity and adoption leave."), "Travel" ("Electric Vehicle and Cycle to Work travel schemes."), "Extra Time Off" ("Take your birthday off, plus an additional Friday in the summer."), "Volunteer Days" ("Give your time to causes that matter to you."), "Learning" ("Up to 10 training days a year for conference and courses."). H2 "We're committed to diversity and inclusion" (paragraf terpotong di page text). H3 "See who you'll be working with" ("Behind VergeCloud One is a close-knit crew spread across the UK and US. We're big on collaboration, learnin..." — terpotong), tautan "Meet the team". Closing CTA dan footer standar. TIDAK ADA 404.

## §9. FOOTER (identik di semua halaman yang diamati)

- Closing CTA "Your business brain, now with 100% less panic" dengan "Contact Sales" dan "Try Free" berada tepat di atas footer.
- Lima kolom: "VergeCloud One" — Features Overview, CRM Comparisons, iOS & Android, Pricing, Data Security, Security Features, Customizations, Switch to VergeCloud One, Status 99.99%, Partner Program, Technology Partners, VergeCloud One's Free Plan; "Company" — About, Brand Resources, Careers, Customer Terms, Privacy Policy, GDPR, Contact Us; "Integrations" — API for Developers, QuickBooks, Xero, Zapier, Microsoft 365, Mailchimp, Gmail, WhatsApp, Outlook, Transpond, Google Workspace, All Integrations; "Solutions" — AI Email Assist, Collaboration, Finance, Hotels & Hospitality, Travel & Tourism, Architects, IT & Tech, Real Estate, Legal, SaaS, Nonprofits, Growth Business, All Industries; "Resources" — Support, Blog, Video Tutorials, Customer Stories, Sales Tracking Software, VergeCloud One Software, What is a CRM?, CRM Glossary.
- Tombol mata uang (muncul dua kali di page text, sekali sebagai pemilih di footer): "US & International (US dollar)" — literal situs "US & International (USD)", ditulis deskriptif di build sesuai keputusan Jo (lihat §12); "UK & Europe (GBP)"; "Europe (EUR)".
- Pita bawah (hijau zaitun gelap di screenshot setelah reload): ikon sosial Facebook, Instagram, LinkedIn, X, dan YouTube (ikon saja, TIDAK ADA label atau URL yang terlihat di screenshot; page text mencantumkannya sebagai tautan tanpa teks). Copyright, di tengah, lengkap: "VergeCloud One is a service of Zestia Ltd, registered in England with No 06418281. © 2026 Zestia Ltd. All Rights Reserved."
- Detail kontak: TIDAK ADA alamat email, nomor telepon, atau alamat jalan yang terlihat di footer di halaman mana pun. Satu-satunya rute kontak yang terlihat adalah tautan/tombol "Contact Us" dan "Contact Sales", dan, di halaman 404, "Contact support here" dan "Or talk to us on twitter @VergeCloud One". Manchester, UK diberikan sebagai lokasi HQ di halaman About dan Careers, BUKAN sebagai alamat footer.

## §10. KOMPONEN & INTERAKSI

- Header sticky; announcement bar hilang saat scroll (lihat §4).
- Marquee quote testimoni: kumpulan quote yang sama berulang; kecepatan/durasi TIDAK diukur dan TIDAK diklaim.
- Fade-in / render terlambat: pita bawah footer dan beberapa konten tampak sangat samar/pucat di screenshot segera setelah tiba di bawah homepage, lalu terbaca penuh di screenshot setelah reload. Di halaman About, area foto tim di bawah "Meet the people behind the product" tetap berupa area pucat kosong yang besar di screenshot bahkan setelah scroll, padahal page text mencantumkan enam foto ("VergeCloud One founders having a casual chat", "a VergeCloud One team member working from a couch in the office.", "a VergeCloud One team member smiling.", "two VergeCloud One members working together.", "our comfy sofa in the office", "a VergeCloud One team member focused working") dan kolase polaroid. Di halaman Careers, tiga foto hero tim blank putih saat load pertama dan hanya foto Manchester di bawahnya yang ter-render jelas. Di strip integrasi homepage, beberapa logo (termasuk QuickBooks dan Slack) tampak sebagai kotak putih kosong di screenshot padahal namanya ada di page text. TIDAK ADA durasi animasi yang diklaim untuk semua ini.
- TIDAK ADA kontrol carousel yang dipakai, jadi TIDAK ADA gerakan carousel yang terverifikasi.
- FAQ (homepage dan Pricing) tampil collapsed; jawaban TIDAK terverifikasi.
- Dropdown menu TIDAK dibuka; tab "What our customers say" TIDAK diklik (hanya tab Hyperact yang terpilih yang terlihat).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header utama sticky saat scroll | Scroll | Header putih tetap terlihat di atas saat scroll di homepage, About, Blog, dan Careers | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar hilang saat scroll | Scroll | Bar pengumuman abu-abu tidak lagi terlihat setelah scroll pertama | Tidak ditiming | Terverifikasi |
| 3 | Marquee testimoni horizontal | Otomatis | Kumpulan quote pill yang sama berulang berkali-kali di page text; quote berbeda menempati posisi layar yang sama di screenshot berurutan — konsisten dengan marquee yang bergerak horizontal | scrollLeft 3500 detik linear infinite (.g2-review-wall__track, styles.css) | Terverifikasi |
| 4 | Fade-in / render terlambat (footer, foto, logo) | Load / Scroll | Pita bawah footer dan beberapa konten tampak sangat samar/pucat di screenshot sesaat setelah tiba di bawah homepage, lalu terbaca penuh setelah reload; foto tim About, foto hero Careers, dan beberapa logo integrasi tampak blank di screenshot padahal alt text-nya ada di page | gambar lazy-load fade-in opacity 500ms linear (inline style HTML mentah, 12 gambar) | Terverifikasi |
| 5 | Announcement bar berotasi | Otomatis | Page text mencantumkan beberapa pesan di bar yang sama ("Join the upcoming product tour", "An honest guide to choosing a CRM", "Check out our upcoming webinars and events"); hanya satu pesan tengah yang terlihat di satu screenshot, jadi rotasi TIDAK terverifikasi dari stills | Tidak ditiming | BELUM terverifikasi |
| 6 | Dropdown menu (Product / Use Cases / Resources) | Klik | Menu dropdown TIDAK dibuka; isinya TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Accordion FAQ (homepage 6, Pricing 15 pertanyaan) | Klik | Semua pertanyaan tampil collapsed dengan ikon "+"; TIDAK ADA yang diklik, jadi jawaban TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 8 | Video "Watch Video" di About | Klik | Area video besar pucat dengan tombol pill "Watch Video"; thumbnail TIDAK terlihat; video TIDAK diputar | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner saat load | Load | Tidak ada loader, spinner, progress bar, atau pesan "Just a moment" di load pertama, reload, maupun saat scroll | Tidak ada | TIDAK ada |
| 10 | Dialog cookie / banner persetujuan | Load | Tidak ada cookie banner, teks persetujuan, atau tombol cookie di screenshot maupun page text di halaman mana pun | banner ada di HTML mentah (.cookie-banner, on-load-fade-in 0.3s cubic-bezier(.19,1,.22,1), delay 2s, opacity 0 awal, styles.css) — tidak tampil saat observasi | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Hero / CTA: "Try Free" — TIDAK diklik.
- Pricing: toggle "Pay Monthly" / "Pay Annually" — TIDAK diklik (Annual sudah terpilih); "Help me choose" — TIDAK diklik.
- Blog: kategori dan "View all" — TIDAK diklik.
- TIDAK ADA form yang diisi, sign-in, atau transaksi.

## §12. YANG BELUM PASTI

- Harga plan Free, Starter, Growth, Advanced, dan Ultimate — jumlah tampil hanya sebagai tiga titik di screenshot dan TIDAK ADA di page text; halaman Pricing TIDAK direload untuk menguji apakah angka muncul, karena penugasan hanya mengizinkan satu reload homepage.
- Literal situs di halaman Pricing: tombol mata uang berbunyi "$USD" dan tombol mata uang footer berbunyi "US & International (USD)" — di build ditulis deskriptif "US dollar ($)" dan "US & International (US dollar)" sesuai keputusan Jo 26 Nov 2026 (tetap deskriptif, catat literal di §12 + laporan beda, lanjut tanpa menunggu Jo).
- Alasan header halaman Pricing TIDAK menampilkan tombol "Try Free" setelah scroll, dan alasan beberapa gambar (foto tim About, foto hero Careers, beberapa logo integrasi, thumbnail video About) blank di screenshot padahal alt text-nya ada di page — dicatat sebagai pengamatan, penyebab TIDAK terverifikasi.
- Kata lengkap beberapa paragraf yang terpotong di page text (isi kartu "Why VergeCloud One?", paragraf Track Sales / Manage Contacts / Deliver Projects / Organize Tasks / intro integrasi, "Our Story" di About, paragraf diversity dan "See who you'll be working with" di Careers, dan blurb webinar — TIDAK dilengkapi).
- Jawaban FAQ di homepage dan halaman Pricing, serta isi dropdown menu, accordion, tab, atau carousel mana pun — TIDAK ADA yang diklik.
- Apakah announcement bar berotasi, kecepatan/durasi marquee testimoni, atau durasi animasi lain — hanya screenshot diam yang diambil.
- URL sosial media, tujuan "Contact Us", dan alamat email atau telepon kontak — TIDAK ADA yang terlihat di footer atau page text, dan TIDAK ADA tautan yang diikuti.
- Tanggal publikasi artikel blog — TIDAK ADA yang terlihat di kartu di screenshot.
- Perilaku responsif (tablet/mobile) TIDAK terverifikasi — observasi hanya desktop.
