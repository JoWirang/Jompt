Bangun ulang website VantageGrid East agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — VantageGrid East

- URL: https://vantagegrideast.example
- Jenis situs: Platform payroll, EOR & contractor management global
- Tanggal observasi: 27 Nov 2026 (07:11–07:14 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VantageGrid East
- URL: https://vantagegrideast.example
- Jenis situs: Platform payroll, EOR & contractor management global
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (07:11–07:14 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Termuat, tanpa redirect, tanpa 404 |
| About | /about | Termuat, tanpa redirect, tanpa 404 |
| Blog | /blog | Termuat, tanpa redirect, tanpa 404 |
| Contact | /contact | 404 (bukan halaman kontak) |
| Careers | /careers | Termuat, tanpa redirect, tanpa 404 |

- /contact TIDAK memuat halaman kontak — menampilkan halaman 404 situs ("Ooops!" / "Page not found"); replika membangun contact.html sebagai halaman 404 tersebut (dengan header + footer normal), BUKAN form kontak.

## §3. DESAIN GLOBAL

- Hero gradien ungu ke teal/biru; wordmark "VantageGrid East" raksasa biru pucat di hero; panel footer hitam membulat di latar ungu; kartu pricing miring/bertumpuk (EOR hijau limau, Global Payroll biru gelap).
- Tipografi sans-serif; tombol hitam "Book a demo →".

## §4. HEADER / NAVIGASI (HOMEPAGE)

- Header sticky/fixed: tetap terlihat di atas di setiap screenshot scroll. Di atas, header berada di atas gradien ungu hero; setelah scroll, latarnya putih.
- Kiri ke kanan: wordmark "VantageGrid East" hitam huruf kecil; "Products" (panah dropdown), "Solutions" (panah dropdown), "Partners" (panah dropdown), "Resources" (panah dropdown), "Pricing"; kanan: ikon globe/bahasa, "Login", tombol hitam "Book a demo →".
- Tautan "Skip to main content" pertama di teks halaman. Isi dropdown TIDAK terverifikasi (tidak dibuka) — tampilkan label saja + catatan.

## §5. HOMEPAGE

### Hero
- H1: "The financial operating system for the global workforce."
- Subheadline: "One platform for global payroll, EOR, and contractor management. Available in 150+ countries."
- Tombol: "Book a demo" (hitam) dan "Get started".
- Di bawah copy hero: wordmark "VantageGrid East" raksasa biru pucat di latar gradien ungu ke teal.
- Logo pelanggan (urutan teks halaman): Anthropic, Vercel, Mercury, Lovable, GitLab, Mizuho, Miro, Kfc, Heineken, Byd, Datadog. TIDAK ADA baris "Trusted by" di hero homepage (baris "Trusted by 30,000+ companies" muncul di /pricing).

### Section berurutan (homepage)
1. Empat kartu H2: "One accountable payroll partner" — "Rely on our platform to make sure your team gets paid around the world."; "Local compliance, global protection" — "Our in-house teams' payroll expertise pairs local depth with global breadth."; "Multiple employment models" — "Hire and pay your global workforce through EOR, direct employment, or contractors."; "Workforce intelligence powered by AI" — "Connect your AI tools via MCP, CLI, or API, or build with VantageGrid East Agents."
2. H2: "Whoever said it's a small world has never paid a global team." + pasangan tombol "Book a demo" / "Get started" (teks paragraf sekitar TIDAK sepenuhnya tertangkap — tampilkan heading saja + catatan).
3. H2: "Every way to hire and pay your workforce." Subteks diawali: "Pay people on VantageGrid East's global employment platform, whether they are employed through your own legal" [terpotong di teks halaman]. Lima kartu produk (H3): "Global Payroll" — "Run multi-country payroll in an accurate and compliant system of record."; "Employer of Record" — "Hire employees worldwide, even in countries where you don't have entities. We handle contracts, payr…" [terpotong]; "PEO (US)" — "Consolidate payroll, benefits, tax admin, and compliant HR support across all 50 US states in one pl…" [terpotong]; "Contractor of Record" — "Let us manage contractor engagement on your behalf, with uncapped misclassification indemnity."; "Contractor Management" — "Bring everything together for contractor invoices, approvals, payouts, spend visibility, and complia…" [terpotong]. Setiap kartu ada tautan "Explore …".
4. H2: "A single system of record for global employment." Subteks diawali: "It's hard to stay compliant when local tax codes, regional labor laws, and country-specific rules ar…" [terpotong]. Label: "SOC 2 Type II", "ISO 27001", "GDPR", "Audit-ready reporting", "Regulated payments institution". Statistik: "150+" — "150+ Countries supported with one accountable partner"; "47%" — "47% Average compliance cost reduction*"; "99%" — "99% Payroll accuracy across every run"; "1" — "1 System of record for global payroll, EOR, contractors, and PEO".
5. H2: "The global employment infrastructure HR leaders build on." Item: "Enterprises run VantageGrid East global payroll natively inside Workday."; "Get compliant EU & global employment right in Personio."; "Companies hire global teams without ever leaving BambooHR."; H3 "Your platform" — "Embed payroll, EOR & contractors with our API." + tautan "Build on VantageGrid East".
6. H2: "Built for your global team, one hire at a time." Tiga kartu (H3): "Startups" — "Make your first hires and run payroll globally, no entity or legal team required." (tautan "Hire worldwide"); "Mid-market" — "Bring payroll, EOR, and contractor management under one roof." (tautan "Scale your team"); "Enterprise" — "Get owned entity compliance, enterprise security, and local expertise." (tautan "Stay compliant").
7. H2: "Companies around the world are staying compliant with VantageGrid East." Tautan: "See all". Area carousel dengan tombol "Previous slide" dan "Next slide" (TIDAK diklik — pergantian slide TIDAK terverifikasi). Tiga kartu testimoni: Lovable — "We went from a team based solely in Stockholm to hiring across the world in a matter of months. Rem…" [terpotong], "Maryanne Caughey", "Chief People Officer", "20+" — "20+ Countries with VantageGrid East"; Zapier — "Previously we had a lot of entities on various different systems, doing a lot of manual uploads. No…" [terpotong], "Fiona Wilson", "Senior Global Payroll Specialist", "<30 mins" — "<30 mins for clear compliance guidance, down from several hours", tautan "Read full customer story"; Fountain — "VantageGrid East listens to their customers. Over the past year, we evaluated and demoed multiple HR and payr…" [terpotong], "Winnie Tat", "Senior Global Payroll and Business Analyst", "$500k" — "$500k per year avoided across entities, payroll, tax, and legal", tautan "Read full customer story".
8. H2: "Rated the # 1 Global Employment Platform." Item G2: "Leader in Global Employment Platforms", "4.5", "4,900+ reviews", "#1", "Momentum Leader", "2026 · G2 Grid Report".
9. H2: "Learn how the world gets paid." Tautan: "See all". Tiga artikel (H3): "VantageGrid East's Mission: Pay the World" — "Discover VantageGrid East's mission and brand: pay the world. Learn why we're building a financial operating s…" [terpotong]; "What is a PEO, and when do you need one?" — "Discover how a professional employment organization can benefit your company's HR department — and w…" [terpotong]; "What does an employer of record do?" — "Learn all about what an employer of record can do for your business. We cover the benefits, costs, a…" [terpotong].
10. H2: "Frequently asked questions". Pertanyaan (H3, berurutan): "What is a global employment platform?" (terlihat terbuka di teks halaman, jawaban diawali "A global employment platform lets you hire, pay and manage people in other countries from one system…" [terpotong]); "What's the difference between an EOR and a PEO?" (tertutup); "How many countries can you run payroll in?" (tertutup); "How do you handle multi-country payroll compliance?" (tertutup); "Does VantageGrid East replace our existing HR system?" (tertutup); "What does global payroll cost?" (tertutup). Jawaban selain yang pertama TIDAK terverifikasi (accordion tidak diklik) — tampilkan pertanyaan pertama terbuka + sisanya tertutup + catatan.
11. H2: "Talk to us before your next pay day." Tombol: "Book a demo →" (terang) dan "Get started" (outline). Panel ungu gelap dengan bentuk geometris pucat besar di kanan.
12. Catatan kaki di bawah panel: "1 Uncapped misclassification indemnity covers incidents occurring during the active Contractor of Record engagement period. Indemnity applies to third-party claims arising from misclassification of contractor status. Coverage limitations and terms apply — see COR Service Terms for full details." dan "*Subject to local requirements".
13. Footer (lihat §10).

### Gerakan
- TIDAK ADA durasi animasi yang diukur. TIDAK ADA video autoplay, carousel bergerak, atau gerakan lain yang teramati di homepage saat scroll. Satu-satunya perubahan state tanpa klik: bar cookie muncul antara tampilan pertama dan kedua.

## §6. PRICING (pricing.html — dari /pricing)

- Judul: "Global workforce platform pricing & plans | VantageGrid East". H1: "Transparent pricing, from day one." Subheadline: "The financial operating system for global payroll, employment, and contractor management." Baris di bawah: "Trusted by 30,000+ companies · ★ 4.8 G2".
- Dua kartu atas tampil miring/bertumpuk di screenshot: kartu hijau limau "Employer of Record Pricing" dan kartu biru gelap "Global Payroll Pricing" (replika tampilkan kartu miring/bertumpuk + catatan).
- Harga (tulis "$" saja):
  - Employer of Record Pricing — "Starting at $599 employee per month, for annual contracts" — "Hire in 90+ countries without a local entity", "Onboarding with a dedicated specialist", "Local payroll paid on time, every time", "Built-in compliance protections", "Competitive, flexible and localized benefits", "In-house experts for ongoing support", "VantageGrid East Platform included, no base fee". Tombol: "Book a demo".
  - Global Payroll Pricing — "Starting at $19 employee per month" — "Gross-to-net calculated locally", "Tax filings and statutory contributions remitted in each country", "Time off, timesheets, and expenses sync", "Reports by country, entity and cost center", "Self-serve or fully managed with a specialist", "VantageGrid East Platform included, no base fee". Tombol: "Book a demo".
  - Contractor Management — "Starting at $29 contractor per month" — "Only pay for contractors you actively work with that month", "Onboard and pay contractors in 190+ countries", "Create, edit, and sign localized contracts", "Approve invoices with one click or auto-pay", "Compliance screening, expenses, and 1099-NEC generation included", "VantageGrid East Platform included, no base fee". Tombol: "Book a demo". Label di atasnya: "Contract is with you".
  - Contractor Management Plus — "Starting at $99 contractor per month" — "Everything in Contractor Management", "$100,000 indemnity per contractor for penalties, up to $1M per company", "Remote-drafted contracts and statements of work, localized to each country", "Available with month-to-month upgrades and downgrades", "VantageGrid East Platform included, no base fee". Tombol: "Book a demo". Catatan heading: "You handle the relationship, we cover the risk up to $100K.1"
  - Contractor of Record — "Starting at $325 contractor per month" — "VantageGrid East contracts with and pays the contractor directly", "Uncapped indemnity, with misclassification and local compliance", "Same invoicing, payments, and bulk admin as Contractor Management", "IP transfer handled in the contract with VantageGrid East IP Guard", "VantageGrid East Platform Included". Tombol: "Book a demo". Label di atasnya: "Contract is with VantageGrid East".
  - Professional Employer Organization (PEO) — heading: "One platform for employment in the United States and globally." / "Professional Employer Organization (PEO)" — "For companies that need to hire and manage employees across the United States, without establishing separate legal entities in each state." — "Starting at $99 per employee/month" — "Hire and manage employees across the U.S.", "Fast, guided onboarding for new hires", "Payroll processed accurately and on time", "Compliance support across federal, state, and local levels", "Dedicated HR and compliance experts for ongoing support", "Billed in US dollars, requires a U.S. bank account", "VantageGrid East Platform Included". Tombol: "Book a demo". (Literal situs: "Billed in USD" — ditulis deskriptif di build sesuai keputusan Jo 26 Nov 2026; lihat §12.)
- Section lanjutan: "Everything runs on the VantageGrid East Platform." — "Deep integrations", "Advanced reporting", "Built-in workflows & AI", "Simple self-service", "Compliance engine", "Global payments — Pay in 70+ currencies from a single platform."
- FAQ: "Questions we actually get asked." Pertanyaan pertama: "How much does an EOR cost?" — jawaban: "VantageGrid East's Employer of Record (EOR) pricing starts at $599 per employee per month." Pertanyaan lain (jawaban tidak dibuka/tidak terverifikasi): "How much does a PEO cost?", "Are there setup, onboarding or platform fees?", "Do you require deposits or accruals?", "How are currency conversions and exchange rates handled?" Lalu "Still have questions?"
- Catatan kaki: "1 Misclassification indemnity up to $100,000 per Contractor covers third-party claims arising from VantageGrid East's breach of its Service Warranty. Maximum aggregate indemnity across all Contractors is $1,000,000 over the entire Term. See Contractor Management Plus Service Terms for coverage details and exclusions". Dialog cookie dan footer yang sama hadir.

## §7. ABOUT (about.html — dari /about)

- Judul: "About VantageGrid East | VantageGrid East". H1: "Talent is everywhere, opportunity should be too". Subheadline: "VantageGrid East eliminates barriers to international hiring so great companies can work with great people, no matter where those people are." Hero: panel gradien ungu ke teal di kiri + foto pria profil di kanan (panel berlabel).
- Di bawah hero ada area video/player: "Press O for more options" dan "0:01" — video TIDAK diputar (replika tampilkan panel video berlabel + catatan).
- Section: "Our distributed team supports businesses around the world" — "Our entire team works remotely in countries around the world."; "Our values guide our service" — "Care — Embrace empathy, ownership, and cooperation to build a nurturing environment for success." Nilai lain tercantum namanya saja ("Innovation", "Transparency", "Intensity", "Excellence") tanpa deskripsi di ekstraksi teks (tampilkan nama saja + catatan).
- "Meet our team" — "VantageGrid East has team members all around the world helping us build the future of work." Orang: "CEO / Co-founder @ VantageGrid East — Job van der Voort — LinkedIn"; "President / Co-founder @ VantageGrid East — Marcelo Lebre — LinkedIn"; "Chief People Officer — Barbara Matthews — LinkedIn"; "Chief Operations Officer — Iarla O'Carroll — LinkedIn"; "Chief Financial Officer — Michiel Boere — LinkedIn"; "Chief Legal Officer — Sam Ross — LinkedIn"; "Chief Technology Officer — Sofia Silva — LinkedIn"; "Chief Business Officer — Michelle Adams — LinkedIn"; "SVP Frontier — Pedro Barros — LinkedIn".
- Lalu: "We have open positions. Which one is for you?" — kategori Customer Experience, Engineering, EOR Operations, Legal, Marketing, Payroll, Risk Operations, Sales, masing-masing "See openings", dan "View all". Dialog cookie dan footer yang sama hadir.

## §8. BLOG (blog.html — dari /blog)

- Judul: "Working Global by VantageGrid East: Enabling the International Workforce | VantageGrid East". TIDAK ADA H1 blog generik yang terlihat; artikel unggulan: "How 5 companies hire and pay globally without fragmenting their stack". Ringkasan: "Expanding across borders usually means adding a new vendor for every country. Five companies show it doesn't have to. iChoosr, Reverse Tech, Zapier, Supreme Group, and Weaviate each brought payroll, contractors, or international hiring under one partner. They kept their local expertise and cut down the handoffs." Byline: "By VantageGrid East", "November 13, 2026". Tombol: "Read article →". Gambar unggulan: panel cokelat gelap dengan headline yang sama warna oranye/emas + logo "zapier", "iChoosr.", "REVERSE TECH", "SUPREMEGROUP", "weaviate" (panel berlabel).
- "Recent stories" (judul yang sama di urutan pertama, lalu): "What great support looks like from your global employment provider"; "4 questions to ask about compliance during your next international payroll demo"; "How to Put AI to Work by Monday: 8 Practical VantageGrid East Agent Workflows"; "Introducing VantageGrid East Expense Cards: company cards for EOR employees"; "October product updates"; "Monthly Updates"; "Benchmarking Global HR and Payroll"; "The story of our new global brand campaign: For a world that works"; "Why 6 Scaling Businesses Switched to VantageGrid East EOR"; "Introducing VantageGrid East's new mission & brand: Pay the world"; "What good looks like: 8 questions to ask when choosing an EOR"; "Contractor Management vs Contractor of Record: what AI teams running human data programs need to know"; "Contractor Management".
- Paginasi: "1 2 3 4 5 … 28" dan "Showing page 1 of 28 • 12 results per page".
- Lalu: "Subscribe for the latest updates" — "Sign up for our newsletter to get the inside scoop on all things VantageGrid East work and global employment." Tombol: "Subscribe" (non-fungsional). Dialog cookie dan footer yang sama hadir.

## §9. CONTACT — 404 (contact.html — dari /contact)

- URL tetap https://vantagegrideast.example (TIDAK redirect). Judul tab: "VantageGrid East". Path ini TIDAK memuat halaman kontak — menampilkan halaman 404 situs.
- Teks 404 (berurutan): "Ooops!" "404" "Page not found" "Let's find a better place for you to go" "Go back to the homepage or use the navigation to find what you need" Tombol: "Go to the homepage →".
- Visual: halaman abu-abu muda dengan globe wireframe biru tipis, lingkaran biru tengah berisi tanda "r" putih dan panah kursor, pesan dalam kartu putih (panel berlabel + catatan). Header normal hadir (Products, Solutions, Partners, Resources, Pricing, Login, Book a demo) dan footer normal di bawahnya.
- TIDAK ADA dialog cookie di halaman 404 ini (berbeda dengan lima halaman lain) — JANGAN bangun dialog cookie di contact.html. TIDAK ADA form kontak, alamat email atau nomor telepon di halaman ini.

## §10. CAREERS (careers.html — dari /careers)

- Judul: "VantageGrid East Careers | VantageGrid East". H1: "Building infrastructure for a world that works." Subheadline: "At VantageGrid East, everyone builds, because a world that works only happens if the infrastructure underneath it does too. We power the global payroll and employment systems that decide whether someone gets paid correctly and on time. Your career here moves at the speed of your impact. Come build something that matters." Tombol: "View open positions". Hero: panel gradien teal ke biru.
- Section: "Our core values" — "Agency and Acceleration set the pace at VantageGrid East. We expect you to act without waiting for permission, own the result, and move faster while still getting the work right." "Agency — We act decisively and own the outcome, from spotting the problem to fixing it and telling the people it affects." "Acceleration — Speed is part of quality now, so we raise our ambition and move faster, without cutting corners where accuracy matters." "Our standard values" — "Care, Innovation, Transparency, Intensity and Excellence are the minimum we expect from every Remoter, not optional extras, and the ground Agency and Acceleration stand on." Definisi Care, Innovation, Transparency, Intensity dan Excellence ada di teks halaman (tampilkan ringkas + catatan).
- "Be an owner" — ownership, equity, "flex perks" termasuk home office setup, learning budgets, wellness expenses dan paid time off, dan benefit per negara; tautan "Learn more".
- "Benefits and perks": "Flexible paid time off", "Company stock options", "Paid parental leave", "Home office setup", "Mental health support", "Flexible working hours", "Other country-specific benefits", "Learning budget", "Co-working allowance", "Branded swag".
- "Belong everywhere." — "VantageGrid East is proof that where someone lives shouldn't limit what they can build. Our team works on the same infrastructure from six continents and dozens of languages, because a world that works has to include everyone building it."
- Tiga artikel: "VantageGrid East & Async Work — The powerful environmental benefits of VantageGrid East work — Learn more"; "VantageGrid East & Async Work — 10 inclusive workplace practices for your VantageGrid East team — Learn more"; "Global HR — How to build a strong culture with a VantageGrid East team — Learn more".
- Penutup: "Come build the infrastructure the world runs on. Review the interview guide before you apply." — "We want you to succeed in your application! Click the button below to view our interview guide or reach out with questions to hello@vantagegrideast.example" — satu-satunya alamat email yang terlihat dalam observasi ini, dan muncul di /careers, bukan di footer homepage.
- Juga: "VantageGrid East may contact candidates through official recruitment channels, including @vantagegrideast.example email addresses, LinkedIn, application systems, scheduling tools, and other approved hiring platforms. We may also work with approved recruitment partners. Neither VantageGrid East nor our partners will ever ask candidates to pay fees, buy equipment, use paid services, or transfer money at any stage of our hiring process." dan "VantageGrid East interviews are conducted through official, scheduled channels and we will not move a hiring process onto WhatsApp or other unofficial messaging channels."
- Tombol/tautan: "Interview Guide", "View all". Dialog cookie dan footer yang sama hadir.

## §11. FOOTER (HOMEPAGE)

- Panel hitam membulat di latar ungu. Kiri: wordmark "VantageGrid East" abu-abu besar, badge "Download on the App Store" dan "GET IT ON Google Play" (panel berlabel).
- Kolom (berurutan): Products (Global Payroll, Employer of Record, PEO (US), Contractor of Record, Contractor Management); Developers (API Reference, MCP Server, CLI, Webhooks, Status); Solutions (Startups, Mid-Market, Enterprise, Partners); Resources (Blog, Global hiring guides, Help center, Security, Changelog); Company (About, Careers, Newsroom, Contact, Accessibility Statement).
- Tautan sosial (ikon, label di teks halaman): "VantageGrid East's LinkedIn account (opens in new tab)", "VantageGrid East's X account (opens in new tab)", "VantageGrid East's Instagram account (opens in new tab)", "VantageGrid East's YouTube channel (opens in new tab)".
- Baris bawah: "© 2026 VantageGrid East Technologies, Inc. All rights reserved." + Privacy Policy, Cookie Policy, Terms of Use, Disclaimer, Imprint, dan pemilih bahasa "Select language — current: English".
- TIDAK ADA alamat email, nomor telepon atau alamat pos di footer homepage.

## §12. DIALOG COOKIE

- Hadir di homepage dan /pricing, /about, /blog, /careers. TIDAK terlihat di screenshot homepage pertama, tapi terlihat dari tampilan kedua saat scroll ke bawah, bertahan sampai bawah halaman, dan tetap hadir setelah reload homepage. TIDAK diklik.
- Bar putih lebar penuh, fixed di bawah viewport. Teks: Heading "Your choice regarding cookies on this site"; Body "Some of these cookies are essential, while others help us to improve our services and your experience by providing insights into how the site is being used."; Kontrol kiri ke kanan: "Accept all" (tombol hitam), "Reject optional" (tombol putih ber-outline gelap), "Settings" (teks bergaris bawah).
- Saat bar cookie hadir, halaman di belakangnya tampak redup/abu-abu di screenshot (header, hero dan konten section meredup), sedangkan screenshot hero pertama sebelum bar muncul berwarna ungu ke teal yang vivid. Bar menutupi bagian paling bawah footer di screenshot, meski teks footer tetap tersedia di teks halaman.
- TIDAK ADA dialog cookie di halaman 404 /contact — JANGAN bangun di sana.

## §13. CATATAN & ANOMALI

- /contact adalah 404, BUKAN halaman kontak — replika membangun contact.html sebagai halaman 404 (dengan header + footer normal, tanpa dialog cookie, tanpa form).
- Literal situs di /pricing PEO: "Billed in USD" — di build ditulis deskriptif "Billed in US dollars" sesuai keputusan Jo 26 Nov 2026 (tetap deskriptif, catat literal di §12 + laporan beda, lanjut tanpa menunggu Jo).
- Isi dropdown header (Products, Solutions, Partners, Resources) TIDAK terverifikasi — tampilkan label saja.
- Beberapa paragraf, testimoni dan jawaban FAQ terpotong dengan "…" di teks halaman — tampilkan apa adanya + catatan.
- Section di bawah lipatan pada /pricing, /about, /blog dan /careers hanya dari ekstraksi teks halaman (halaman dibuka, tampilan atas + teks penuh dibaca, tapi tidak discroll langkah demi langkah seperti homepage).
- TIDAK ADA detail kontak selain hello@vantagegrideast.example (di /careers) yang terlihat di observasi ini.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog cookie muncul dan halaman di belakang meredup | Load/scroll | Bar cookie putih muncul setelah tampilan pertama; konten di belakang tampak redup/abu-abu | Tidak ditiming | Terverifikasi |
| 2 | Header berubah: di atas gradien ungu → latar putih setelah scroll | Scroll | Header tetap terlihat; latar berubah putih setelah scroll | 260ms cubic-bezier(0, 0, .2, 1) (transisi background-color header) | Terverifikasi |
| 3 | Carousel testimoni bergeser (Previous / Next slide) | Klik panah | Slide berganti | Tidak terverifikasi | BELUM terverifikasi |
| 4 | Accordion FAQ buka/tutup | Klik pertanyaan | Jawaban tampil; hanya pertanyaan pertama yang terlihat terbuka | 300ms cubic-bezier(0, 0, .2, 1) (transisi height panel accordion) | BELUM terverifikasi |
| 5 | Dropdown menu Products / Solutions / Partners / Resources terbuka | Klik menu | Isi dropdown tampil | 240ms cubic-bezier(0, 0, .2, 1) (nav-panel-enter) | BELUM terverifikasi |
| 6 | Video di /about diputar (player "0:01") | Klik play | Video diputar | 0 <video> di HTML mentah /about (player di-render JS) | BELUM terverifikasi |
| 7 | Animasi reveal saat scroll | Scroll | Elemen muncul saat masuk viewport | 450ms cubic-bezier(0, 0, .2, 1) (figure flip saat reveal, stagger 0.3–0.66s); hero reveal 0.6s | BELUM terverifikasi |
| 8 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 9 | Video autoplay di homepage | Load | Tidak ada video autoplay yang teramati | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vantagegrideast.example — dicek terminal 27 Nov 2026, homepage 765.089 byte, CSS 17 file, total 817.061 karakter (Next.js).
- Font: Rotina (display) + Inter (body) + Bossa + Noto Sans Arabic. File woff2: Bossa_Black/Bold/Light/Medium/Regular (/_next/static/media/Bossa_*-s.p.*.woff2).
- Warna token: teks gelap #14191e, cyan muda #aefcff, lime #a2eb00, ungu #b919ff / #5a05ff / #500087, latar #fafafa.
- Prompt box / elemen utama: tidak ada form prompt; elemen utama hero adalah headline + panel gradien ungu-teal. Tombol (zora): hover-in 0.3s / hover-out 0.25s / press 0.15s; easing enter cubic-bezier(0, 0, .2, 1), exit cubic-bezier(.4, 0, 1, 1).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Header: latar transparan → putih saat scroll | 260ms | cubic-bezier(0, 0, .2, 1) | CSS `.pzxrKq_navRoot:before` transition background-color .26s var(--nv-motion-easing-enter) |
| Accordion FAQ: panel buka/tutup | 300ms | cubic-bezier(0, 0, .2, 1) | CSS `._7joumW_panel` transition height var(--nv-motion-duration-hover-in) |
| Dropdown nav: panel masuk | 240ms | cubic-bezier(0, 0, .2, 1) | CSS `--nv-nav-panel-switch:.24s`; sub-menu masuk 200ms (subSlideIn) |
| Reveal saat scroll (figure flip) | 450ms | cubic-bezier(0, 0, .2, 1) | CSS `[data-revealed=true] .ygRzpG_figure` transition transform .45s; stagger 0.3s / 0.42s / 0.54s / 0.66s |
| Hero reveal | 0.6s | cubic-bezier(0, 0, .2, 1) | CSS `--hero-reveal-duration:.6s`; stagger 0.15s |
| Hero ambient (float / wave / drift) | 2.8s / 3s / 5s | ease-in-out infinite alternate | CSS heroFloat 2.8s, heroWave 3s, heroDriftCyan 5s |
| Countdown roll | 0.4s | cubic-bezier(.4,0,.2,1) | CSS `_46Wm0q_countdown-roll-in/out` |
| Video homepage | 0 `<video>` di HTML mentah | — | HTML mentah homepage |
| Video /about | 0 `<video>` di HTML mentah /about (player di-render JS) | — | HTML mentah https://vantagegrideast.example (dicek terminal 27 Nov 2026) |
- Layout & mobile: H1 `<h1 class="AN7nLW_headline UJ8eHq_title-1">` — font-size clamp(1.75rem, 1.1464rem + 2.4762vw, 3.375rem) ≈ 54px desktop / 28px HP; grid 1 / 2 / 3 / 4 kolom; breakpoint min-width 768 / 1024 / 1200 / 1440 / 1920px; radius tersering 50% (pill); `prefers-reduced-motion: reduce` ada (26 aturan).
- Yang BELUM TERAMATI: interval auto-advance carousel testimoni (Embla/JS — tidak ada di code); durasi tampil dialog cookie (banner diinjeksikan JS, tidak ada di HTML mentah; animasi popupIn 0.25s di CSS milik komponen popup umum yang tidak ada di HTML homepage, jadi tidak dipetakan); durasi pemutaran video /about (0 `<video>` di HTML mentah).
- Temuan: 0 `<video>` di HTML mentah homepage — konsisten dengan observasi browser ("tidak ada video autoplay yang teramati"); 0 `<video>` juga di HTML mentah /about, padahal observasi mencatat area player "0:01" — player itu di-render JS, atribut autoplay/muted/loop tidak terverifikasi.
