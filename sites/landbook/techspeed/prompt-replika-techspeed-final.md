# Final Replica Prompt — Alder Systems 96

- Website URL: https://aldersystems96.example (homepage https://aldersystems96.example)
- Website type: Company profile / BPO & data services, multi-page
- Observation date: 26 Nov 2026 (desktop, live observation)
- Source of truth: visual inspection report `~/workspace/replika-website-270/inspeksi-visual-batch13-2026-11-26.md`, Alder Systems 96 section. Where any other source conflicts with the inspection report, THE REPORT WINS.
- Note: all hex values below are VISUAL ESTIMATES from screenshots, not values from the original stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website to match the original exactly 1:1.

## GOAL

Rebuild Alder Systems 96 (https://aldersystems96.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## 1. IDENTITY

- Site name: Alder Systems 96
- URL: https://aldersystems96.example
- Homepage tab title: "Alder Systems 96 | Alder Systems 96"
- Type: Company profile / BPO & data services, multi-page
- Observation date: 26 Nov 2026, desktop
- Pages opened during observation (7 pages): Home, Pricing, About, Blog, Get Started (via footer "Contact" link), Success Stories, AI Data Extraction

## 2. SITEMAP

This is a MULTI-PAGE site. Rebuild these observed pages:

| Page | Original URL | Reached from |
|---|---|---|
| Home | https://aldersystems96.example | — |
| Pricing | https://aldersystems96.example | Resources dropdown / footer ABOUT |
| About | https://aldersystems96.example | Header / Resources / footer ABOUT |
| Blog | https://aldersystems96.example | Resources / footer RESOURCES ("Alder Systems 96 Blog") |
| Get Started | https://aldersystems96.example | Footer "Contact" link |
| Success Stories | https://aldersystems96.example | Header / footer SUCCESS STORIES |
| AI Data Extraction | https://aldersystems96.example | Solutions dropdown |

Pages NOT opened during observation (do NOT invent their contents; link them to an honest not-observed placeholder): Careers, FAQ, Case Studies, Business Startup Support, other service pages (AI Assisted Data Processing, AI & ML Optimization, Data Entry, Data Processing, Data Mining, Back Office Support, Service Desk & Chat, Content Moderation), individual blog posts, Privacy Policy, Disclaimer, social media links, "Login".

## 3. COLOR PALETTE (visual estimates)

| Color | Estimated hex | Used for |
|---|---|---|
| Dark maroon / burgundy | #571C2B | Full-screen loader, hero checklist panel, Success Stories hero, footer, giant "TS" block |
| Pale lavender | #EFEAF6 | Homepage hero background |
| Purple | #6B3FA0 | Hero 3D shapes, purple square behind the play button, giant footer "TS" |
| Lime | #C6F24E | Circle badge, chat circle, play buttons |
| Darker lime / olive | #9DBB3A | Second play button in the Success Stories hero |
| White | #FFFFFF | Text on maroon/purple, content background |
| Dark text | #221C26 | Body text |
| Secondary grey text | #6E6A75 | Supporting text (estimate) |

All hex values above are visual estimates, not stylesheet values.

## 4. TYPOGRAPHY

- Font: modern geometric/humanist sans-serif (visual estimate; exact family name not recorded). Use a system sans-serif stack.
- H1 hero: bold (observed), large, left-aligned.
- Section H2: bold, medium-large, left-aligned (centered on some blocks, as observed).
- All-caps labels/eyebrows: "AI DRIVEN PROCESSING", "DATA SERVICES", "CUSTOMER EXPERIENCE", "STEP 1: FREE DATA SAMPLE", "AI DRIVEN", "CASE STUDY".
- "Our Core Values": "A c c u r a c y", "S e c u r i t y", "A g i l i t y" — wide letter-spacing on the original page.
- Font weights: bold for headings, regular for body (observed). Do NOT use extra-bold/heavy.
- Alignment: mostly left-aligned; hero and some CTAs left-aligned.

## 5. GENERAL LAYOUT

- Content container with a maximum width (visual estimate ~1200 px), side padding.
- Sections stacked vertically top to bottom with generous spacing.
- One-row header, pinned at the top (sticky; whether it shrinks on scroll was not recorded).
- Dark maroon full-bleed footer with a giant purple "TS".
- Corner radius: medium rounding on cards and buttons (visual estimate); badge and play buttons are full circles.
- No dominant thick divider lines; sections separated by space and background changes.

## 6. SECTION ORDER PER PAGE

### Home (index.html)
1. "TS" maroon loader
2. Header
3. Hero: "All-in-One Outsourcing"
4. Client logo strip (marquee)
5. "Seamlessly Scale Your Team :-)" + H3 "Alder Systems 96, a leader in data processing solutions since 2002, offers a complete suite of outsourcing solutions."
6. H2 "Our dedicated team seamlessly integrates with your business so you can scale with confidence." + 3 cards
7. Testimonial block "From our Partners" (Rajiv Chegu) + lime play button
8. H2 "A minority women-owned and operated technology business since 2002."
9. "Build your team with experienced experts." + "Why Alder Systems 96 is different?"
10. "Our Core Values" + rating badges
11. "Security Protocols"
12. Testimonial carousel "From our Partners" (Previous / Next, 6 named testimonials)
13. Statistics (99.95% - 100% / 80% / 24/7)
14. Closing CTA "Smart outsourcing using a perfect blend of people and technology."
15. Footer + lime chat circle

### Pricing (pricing.html)
1. Loader, Header
2. H1 "Pricing" + intro + "Get Your Free Estimate Now" button
3. 3 steps (STEP 1 / STEP 2 / STEP 3)
4. "Building your custom estimate" + "Start Building your Team"
5. List "Every one of our projects include:" (6 items)
6. Minority women-owned block
7. "Our Core Values"
8. Same CTA as homepage
9. Footer + chat

### About (about.html)
1. Loader, Header
2. Heading "We strive to be your valued partner." + subtext
3. Four "WE ARE" statements
4. "EST. Portland 2002" + "Pioneers in Outsourcing Services since 2002" + founding paragraph
5. Link "Build your team now"
6. "Our Process" steps 1–6
7. "Our Core Values"
8. Footer + chat

### Blog (blog.html)
1. Loader, Header
2. H1 "We love to read between the lines."
3. Filter "ALL" + category options
4. 6 posts, all "Featured on FORBES"
5. Pagination "1", "2", "…", "8"
6. Footer + chat

### Get Started (get-started.html)
1. Loader, Header
2. H1 "Get Started" + "Let's discuss your project. Get a free estimate today."
3. Form (see §9 FLOW)
4. Side column: "We cant wait to work with you!" + office contacts
5. 3 pricing steps
6. Testimonial carousel
7. "Frequently Asked Q's" (5 questions)
8. Link "Get a Free Estimate"
9. Footer + chat

### Success Stories (success-stories.html)
1. Loader, Header
2. Maroon hero: H1 "Success Stories" + text + two lime play buttons
3. "Overall 98% Customer Satisfaction Rating" + 7 satisfaction scores
4. "Your success is our success"
5. Testimonial carousel
6. Filter "Client success by industry" (7 categories)
7. "Press" section (5 titles)
8. Footer + chat

### AI Data Extraction (ai-data-extraction.html)
1. Loader, Header
2. Label "AI DRIVEN" + H1 "AI Data Extraction" + description + "Get Free Estimate" button + checklist + "Efficiently search and extract" badge
3. Section "AI-driven Data Extraction"
4. Case study "CASE STUDY" / "A leading US consumer goods manufacture" [sic]
5. "Alder Systems 96 can extract information with unmatched speed and accuracy."
6. "Adaptable Data Extraction" + features
7. "Here are just some of the standard documents we process:" (12 documents)
8. CTA "Interested in our AI data extraction services?" / "Get a Free Sample and Estimate Now."
9. Testimonials + "LEARN MORE ABOUT AI Assisted Data Processing" / "AI & ML Optimization"
10. Footer + chat

## 7. PER SECTION (verbatim text — copy exactly, do not paraphrase, do not fix typos)

### 7.1 Loader (all pages)
- Full-screen dark maroon/burgundy with a small white "TS" monogram in the center.
- It appeared fragmented/split in the captured frames (e.g. a small white trapezoid on reload 1; "TS" with the "S" split on reload 2 and on Success Stories).
- NO logo wordmark, NO text, NO percentage, NO spinner, NO progress bar on the loader.
- The loader disappeared into the page content on the next observation in every case.
- Duration: not recorded — NEVER write a definite duration anywhere.

### 7.2 Header (all pages)
- Logo: "TS Alder Systems 96".
- Menu: "Solutions", "Resources", "About", "Success Stories".
- "Give us a call" / "503-291-0027".
- Button: "Get Started".
- Solutions dropdown (from page data): "AI Data Extraction", "AI Assisted Data Processing", "AI & ML Optimization", "Data Entry", "Data Processing", "Data Mining", "Back Office Support", "Service Desk & Chat", "Content Moderation".
- Resources dropdown (from page data): "Case Studies", "Business Startup Support", "Blog", "About", "Pricing", "Careers", "FAQ", "Success Stories".
- The dropdowns were not opened during observation — only their page-data contents are recorded (see §8A B1, B2).

### 7.3 Homepage hero
- Pale lavender background, purple 3D shapes, dark maroon checklist panel at bottom left, lime circle badge "Seamlessly Scale Your Team :-)" at top right.
- H1: "All-in-One Outsourcing"
- Subtext: "Human-powered, AI-enhanced outsourcing services"
- Button: "Get Free Estimate"
- Checklist: "Scalable Back Office Support Teams", "AI Powered Data Mining and Entry", "Top Ranked Outsourcing Provider".

### 7.4 Client logo strip (homepage)
- "Ag Flow", "1st Merchant Funding", "American Red Cross", "entrepreneur" [sic], "Harvard University" — each repeated 3× in the page data (marquee).

### 7.5 Homepage intro
- "Seamlessly Scale Your Team :-)"
- H3: "Alder Systems 96, a leader in data processing solutions since 2002, offers a complete suite of outsourcing solutions."
- "We are the first BPO that combines AI technology with fully integrated human support…"
- "Our goal is to keep your costs low, quality high, and customers satisfied."
- Links: "Build your team now" and "Success Stories".

### 7.6 Three service cards (homepage)
- H2: "Our dedicated team seamlessly integrates with your business so you can scale with confidence."
- "AI DRIVEN PROCESSING" — "We use AI tools to improve your process efficiency and accuracy."
- "DATA SERVICES" — "We deliver quick, affordable, and accurate data mining, entry, and tagging services."
- "CUSTOMER EXPERIENCE" — "We free up your time by providing well-trained, full service, scalable, back office teams."

### 7.7 First testimonial block (homepage)
- "From our Partners", "Rajiv Chegu", "Strategy and New Business".
- Full quote not recorded (truncated text: "I would not work with any other service provider. The best part of working with Alder Systems 96 is they pr…").
- Unnamed button with a lime circle containing a play triangle icon over a purple square (not clicked; build as a labelled button, not a video).

### 7.8 Minority women-owned (homepage, Pricing)
- H2: "A minority women-owned and operated technology business since 2002."

### 7.9 Build your team (homepage)
- "Build your team with experienced experts."
- "Outsource your non-core activities to us, so you can stay focused on growing your business…"
- "Credentialed: 85% of your staff will have a masters and…"
- "Grow your team from 1 to 50 in just 48 hours."
- "Why Alder Systems 96 is different?"
- "Alder Systems 96 understands that every client has unique needs…"
- "Local US-based support", "High-quality work", "Cost-effective global teams", "AI-driven processing".
- Links: "Start Building your Team" and "Book a Meeting".

### 7.10 Core Values (homepage, Pricing, About)
- "Our Core Values" — "A c c u r a c y", "S e c u r i t y", "A g i l i t y" (letter-spaced on the page).
- Link: "Why Alder Systems 96".
- "Proud to maintain 5-star ratings across the board in multiple disciplines."
- Badges: "designrush", "good firms", "clutch".

### 7.11 Security Protocols (homepage)
- "Security Protocols"
- "In Alder Systems 96's 20+ year history, we have never lost a document, mismanaged an electronic data file,…"
- "Local support", "Workstation Monitoring", "Secure Data Transferal", "Proprietary security solutions", "VPNs, SSLs, PGP encryptions and Password Protected Data Access", "Best-in-class data archiving and destruction procedures".
- Link: "FAQs".

### 7.12 Testimonial carousel (homepage)
- "From our Partners", buttons "Previous" / "Next".
- 6 named testimonials: "Rajiv Chegu", "Elizabeth Gilmore" ("Wacom Technology Services Corp."), "Brian Kent" ("COO"), "Kelly Groves" ("Associate Director of IP"), "Denise Burns" ("Founding Partner"), "Diane Ernstsson" ("Manager at JDXpert").
- Link: "View More Testimonials".

### 7.13 Statistics (homepage)
- "99.95% - 100%" / "Increased data quality with 99.95% - 100% accuracy."
- "80%" / "Up to 80% in cost savings as compared to in-house service."
- "24/7" / "Fast turnaround with a 24/7, 3-shift operation."

### 7.14 Closing CTA (homepage, Pricing)
- "Smart outsourcing using a perfect blend of people and technology."
- "100% on-time delivery guaranteed. You need it quick, fast, yesterday. We understand. Tell us your da…" (full text not recorded — truncated).
- Links: "Get Started" and "Give us a Call 503-291-0027".

### 7.15 Footer (all pages)
- Giant purple "TS" on dark maroon.
- Column "SOLUTIONS": "AI Driven Processing", "Data Services", "Customer Experience" (with the service links from the Solutions dropdown).
- Column "RESOURCES": "Case Studies", "Business Startup Support", "Alder Systems 96 Blog".
- Column "ABOUT": "About", "Pricing", "Careers", "FAQ".
- Column "SUCCESS STORIES": "Success Stories".
- Column "GET IN TOUCH": "Headquarters - USA", "1300 SW 6th Ave Portland OR 97201", "503-927-0027" (NOTE: DIFFERENT from the header number 503-291-0027 — write each exactly as observed in its own place, do not reconcile them), "Operations - India", "Aundh IT Park, Office No. B/502, Pragati Nagar, Bopodi, Pune, Maharashtra 411020", "Contact Us", "hello@aldersystems96.example", "Contact".
- Social icons: LinkedIn, YouTube, Facebook.
- "Copyright 2023 | All Rights Reserved" (NOT 2026), "Login", "Privacy Policy", "Disclaimer", "Design: Griflan".
- Lime chat circle fixed at bottom right: "Hey there, rock star! How can we help?" (not clicked — replica as a launcher only; its contents are not inventoried).

### 7.16 Pricing
- Title: "Outsourcing Pricing & Free Estimates | Alder Systems 96".
- H1: "Pricing".
- "We offer customized pricing based on your needs and the number of team members you require. Let us know what you're looking for and we'll work with you to create a plan that fits your budget."
- Button: "Get Your Free Estimate Now".
- "STEP 1: FREE DATA SAMPLE" / "FREE!", "STEP 2: PRECISE ESTIMATE", "STEP 3: COST EFFECTIVE SOLUTION" ("…ranging from 5 USD to 25 USD per hour." — literal site quote; in the BUILD write "$5 to $25 per hour", see the difference report).
- "Building your custom estimate", "Start Building your Team".
- "Every one of our projects include:": "On-Shore Client Support Manager", "Project Management", "Talent Assignment", "Quality Assurance", "Performance Tracking", "Continuous Improvement".
- Followed by the minority women-owned block, Core Values, and the same CTA as the homepage.
- NO plan/tier/price table. NO form, video, or other price.

### 7.17 About
- Title: "About us | Alder Systems 96".
- H1-equivalent heading: "We strive to be your valued partner."
- "With innovative data solutions, exceptional customer service and competitive pricing."
- Four "WE ARE" statements: "Built on a culture of data integrity and security.", "Dedicated to total client satisfaction.", "Anchored by on-shore project management.", "Powered by proprietary technologies."
- "EST. Portland 2002", "Pioneers in Outsourcing Services since 2002".
- "Founded and headquartered in Portland, Oregon in 2002, Alder Systems 96 Inc is a women-owned and led technology company…"
- Link: "Build your team now".
- "Our Process" steps 1–6: "Client Consultations", "Create Project Sample", "Data Processing", "Process Data in Output Format", "Perform Validation and Quality Checks", "On-time Delivery To Clients".
- Then "Our Core Values" (Accuracy / Security / Agility).
- NO price, form, or video.

### 7.18 Blog
- Title: "AI, Data Mining & BPO Insights - Alder Systems 96".
- H1: "We love to read between the lines."
- Filter button "ALL", options: "AI Assisted Data Entry", "AI Data Extraction", "Back Office Support", "Business Process Outsourcing", "Data Mining".
- Page 1 lists 6 posts, all "Featured on FORBES":
  - 10.01.2026 — "Workforce Management In The Age Of AI"
  - 07.24.2026 — "How Outsourcing Is Rapidly Becoming A New Growth Engine For Startups"
  - 06.05.2026 — "Human-AI Collaboration: Transitioning From Automation To Augmentation"
  - 04.28.2026 — "The Hidden ROI Of Back-Office Outsourcing"
  - 03.20.2026 — "Customers Don't Care About AI Strategy—They Just Care That It Works"
  - 02.03.2026 — "When AI Tech Falls Short: Knowing When To Hit The Reset Button"
- Pagination: "1", "2", "…", "8".
- NO price, form, or video.

### 7.19 Get Started
- Title: "Get Started with BPO Services & Data Processing | Alder Systems 96".
- H1: "Get Started", "Let's discuss your project. Get a free estimate today."
- Form (see §9 FLOW).
- Beside the form: "We cant wait to work with you!" [sic, no apostrophe], "For a fast response, give us a call or fill out and submit our simple quote form…", "Headquarters" / "Portland, Oregon" / "503-927-0027", "East Coast Office" / "Philadelphia, Pennsylvania" / "215-243-5051", "Contact" / "hello@aldersystems96.example".
- Privacy line beginning "We're committed to your privacy. Alder Systems 96 uses the information you provide to us to contact you abo…" (full text not recorded — truncated).
- Plus the 3 pricing steps, testimonial carousel, and "Frequently Asked Q's" with buttons: "How do I get started?", "Is my data safe and secure?", "Who do I talk to if I have questions?", "Do you have references?", "I have more questions, what should I do?".
- Link: "Get a Free Estimate".
- NO other price.

### 7.20 Success Stories
- Title: "BPO Success Stories & Client Testimonials | Alder Systems 96".
- H1: "Success Stories", "View our client testimonial videos and hear from some of our favorite clients."
- Dark maroon hero with two lime circle play buttons — one bright lime, one darker/olive — with no visible title or duration (not clicked; build as labelled buttons, not video).
- "Overall 98% Customer Satisfaction Rating".
- "Customer satisfaction scores": "98% Responsive", "98% Postitive Attitude" [sic], "99% Customer Service", "97% Ease of Doing Business", "98% Quality of Service", "98% On-time Delivery", "99% Reliability".
- "Your success is our success".
- Testimonial carousel.
- Filter "Client success by industry": "DATA MINING", "DATA ENTRY", "DATA PROCESSING", "BUSINESS PROCESS OUTSOURCING", "LEGAL SERVICES", "REAL ESTATE SERVICES", "POLITICAL SERVICES".
- "Press" section: "The Best Artificial Intelligence (AI) Companies Throughout the World", "Top Data Entry Companies 2020", "The 2020 Top 100 Machine Learning Companies", "Top BPO Companies", "Top Agencies To Hire In Data Entry, Web Design, & Social Media".
- NO price or form.

### 7.21 AI Data Extraction
- Title: "AI Data Extraction Services - Human Reviewed | Alder Systems 96".
- Label: "AI DRIVEN".
- H1: "AI Data Extraction".
- "Our powerful AI document processing platform can instantly digitize any document, image, PDF, invoice, statement, or contract; printed or handwritten with fully integrated human quality check we guarantee 99.95% accuracy."
- Button: "Get Free Estimate".
- Checklist: "Intelligent Form and Content Extraction", "Handwritten Processing Capabilities", "Human Quality Assurance for Low Confidence Data".
- Badge: "Efficiently search and extract".
- Section: "AI-driven Data Extraction".
- Case study: "CASE STUDY" / "A leading US consumer goods manufacture" [sic].
  - "WHAT WE DID": "AI-driven OCR", "Human Exception QA", "Database Management", "Statistics & Reporting".
  - "THE TEAM": "4 Technicians", "1 Quality Assurance".
  - "20,000+ Handwritten Warranty Cards", "19,000+ Hours of Saved Labor", "$105,000 In Cost Savings" (case-study figures, NOT prices).
- "Alder Systems 96 can extract information with unmatched speed and accuracy."
- "Adaptable Data Extraction", "AI Smart Extraction for Both Type & Handwritten Documents", "Customizable Output", "High Accuracy", "Human-powered Support".
- "Here are just some of the standard documents we process:": "Insurance Claims", "Invoices", "Legal Documents", "Response Cards", "Receipts", "Contracts & Agreements", "Newspapers & Magazines", "Purchase Orders", "Annual Reports", "Payment Vouchers", "Bank Statements", "Business Certificates".
- CTA: "Interested in our AI data extraction services?" / "Get a Free Sample and Estimate Now."
- Then testimonials and "LEARN MORE ABOUT AI Assisted Data Processing" / "AI & ML Optimization".
- NO price tier, form, or video.

## 8. COMPONENTS & INTERACTIONS

- "TS" loader: appears on every page load and sub-page navigation, then disappears into the content. Duration not recorded.
- Client logo strip marquee: each logo repeated 3×; speed not recorded.
- Lime circle badge: angle/position of its text differs between screenshots ("Seamlessly Scale Your Team :-)" on Home/Blog; "Efficiently search and extract" on AI Data Extraction; "We cant wait to work with you!" on Get Started); rotation speed not recorded.
- Testimonial carousel: "Previous" / "Next" buttons on Home, Get Started, Success Stories; 6 named testimonials on Home.
- Sections appear on scroll (scroll-reveal); timing not recorded.
- Header dropdowns Solutions/Resources: contents recorded from page data; open visual state not observed (not opened).
- Blog filter and Success Stories filter: options recorded; filtering behavior not tested.
- Blog pagination: "1", "2", "…", "8"; click behavior not tested.
- Get Started FAQ: 5 questions shown as buttons; answers and interaction model (accordion vs all shown) not recorded.
- Get Started form: fields fully recorded; not filled/submitted during observation.
- Lime play buttons (homepage and Success Stories): visible as buttons; not clicked — whether they open a video, and any video title/duration, is not recorded. Build as labelled buttons, NOT video elements.
- Lime chat widget: "Hey there, rock star! How can we help?" — not clicked; open state/heading/body/buttons not recorded. Replica as a launcher only.
- Hover states: not measured.
- Note: on one homepage scroll, 6 small images (value icons / rating badges) were reported as failed to load/decode in the observation browser — do NOT claim those images exist; other images rendered as line illustrations.

### §8A — Gerakan individual

Ringkasan §8A: Total: 27 gerakan. Terverifikasi (V): 8 gerakan. Belum teramati (B): 13 gerakan/elemen. Tidak ada di situs (X): 6 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Animasi loader "TS" marun gelap | Load halaman / reload / navigasi sub-halaman | Layar penuh marun gelap dengan monogram "TS" putih kecil di tengah, tampil terfragmentasi/terbelah di frame yang tertangkap; lalu hilang ke konten halaman | tidak tercatat | V |
| V2 | Strip logo client marquee (homepage) | Load halaman / waktu berlalu | Logo "Ag Flow", "1st Merchant Funding", "American Red Cross", "entrepreneur", "Harvard University" masing-masing diulang 3× di data halaman, konsisten dengan marquee | 40s linear infinite — `.marq__row{animation:marq 40s linear infinite}` (keyframes `marq`, inline `<style>` homepage) | V |
| V3 | Carousel testimoni homepage | Klik "Previous" / "Next" | Testimoni berganti; 6 testimoni bernama terlihat (Rajiv Chegu, Elizabeth Gilmore, Brian Kent, Kelly Groves, Denise Burns, Diane Ernstsson) | tidak tercatat | V |
| V4 | Section muncul saat scroll | Scroll | Section muncul saat halaman di-scroll | tidak tercatat | V |
| V5 | Badge lingkaran lime | Load halaman / waktu berlalu | Sudut/posisi teks badge berbeda antar screenshot ("Seamlessly Scale Your Team :-)" di Home/Blog; "Efficiently search and extract" di AI Data Extraction; "We cant wait to work with you!" di Get Started) | tidak tercatat | V |
| V6 | Tombol play lime di blok testimoni homepage | Tampil di halaman | Tombol tanpa nama dengan lingkaran lime berisi ikon segitiga play di atas persegi ungu, terlihat di blok testimoni | tidak tercatat | V |
| V7 | Carousel testimoni Get Started | Klik "Previous" / "Next" | Testimoni berganti; tombol "Previous" / "Next" terlihat di halaman Get Started | tidak tercatat | V |
| V8 | Carousel testimoni Success Stories | Klik "Previous" / "Next" | Testimoni berganti; tombol "Previous" / "Next" terlihat di halaman Success Stories | tidak tercatat | V |
| B1 | Dropdown header "Solutions" | Klik "Solutions" | Menu dropdown terbuka; isi tercatat dari data halaman (9 link layanan); state visual terbuka tidak teramati karena dropdown tidak dibuka | tidak tercatat | B |
| B2 | Dropdown header "Resources" | Klik "Resources" | Menu dropdown terbuka; isi tercatat dari data halaman (8 link); state visual terbuka tidak teramati karena dropdown tidak dibuka | tidak tercatat | B |
| B3 | Tombol play lime homepage membuka video | Klik tombol play | Tombol tidak diklik; apakah membuka video, dan judul/durasi video apa pun, tidak tercatat | tidak tercatat | B |
| B4 | Dua tombol play lime hero Success Stories membuka video | Klik tombol play | Tombol tidak diklik; apakah membuka video, dan judul/durasi video apa pun, tidak tercatat | tidak tercatat | B |
| B5 | Filter Blog ("ALL" dan 5 kategori) | Klik filter | Daftar post tersaring; perilaku penyaringan tidak diuji | tidak tercatat | B |
| B6 | Pagination Blog ("1", "2", "…", "8") | Klik nomor halaman | Halaman post berganti; perilaku klik tidak diuji | tidak tercatat | B |
| B7 | Filter Success Stories ("Client success by industry", 7 kategori) | Klik filter | Daftar success story tersaring; perilaku penyaringan tidak diuji | tidak tercatat | B |
| B8 | FAQ Get Started ("Frequently Asked Q's", 5 pertanyaan) | Klik pertanyaan | Jawaban tampil; model interaksi (accordion vs tampil semua) dan isi jawaban tidak tercatat | tidak tercatat | B |
| B9 | Submit form Get Started ("Send Inquiry") | Submit form | Form tidak diisi atau dikirim saat observasi; pesan sukses/error tidak tercatat | tidak tercatat | B |
| B10 | Widget chat lime ("Hey there, rock star! How can we help?") | Klik lingkaran chat | Panel chat terbuka; widget tidak diklik, state terbuka/heading/body/tombolnya tidak tercatat | tidak tercatat | B |
| B11 | Hover state (nav, tombol, kartu) | Hover | Efek hover; tidak diukur | tidak tercatat | B |
| B12 | Durasi loader, kecepatan marquee, interval carousel, timing scroll-reveal, kecepatan rotasi badge | Waktu berlalu / scroll | Gerakan terjadi; semua durasi dan kecepatan tidak diukur | Marquee: 40s linear infinite (`.marq__row`); loader / interval carousel / timing scroll-reveal / kecepatan rotasi badge: tidak tercatat | B |
| B13 | Tujuan link "Book a Meeting", "Why Alder Systems 96", "View More Testimonials", "FAQs", "Get a Free Estimate" | Klik link | Tujuan link; tidak dibuka saat observasi | tidak tercatat | B |
| X1 | Cookie banner / consent | — | Tidak ada cookie banner, banner consent, pop-up, atau modal yang terlihat di halaman mana pun yang dikunjungi, di load pertama, reload, maupun saat scroll | tidak tercatat | X |
| X2 | Pop-up / modal saat load halaman | — | Tidak ada pop-up atau modal yang muncul saat load di halaman mana pun yang dibuka | tidak tercatat | X |
| X3 | Elemen video / autoplay video / durasi video | — | Tidak ada elemen video, judul video, indikator autoplay, atau durasi yang teramati di data halaman di halaman mana pun; kata "video" tidak muncul di teks homepage | tidak tercatat | X |
| X4 | Plan / tier / tabel harga | — | Tidak ada plan harga, tier, atau tabel harga yang terlihat di mana pun | tidak tercatat | X |
| X5 | Form di homepage, Pricing, About, Blog, Success Stories, AI Data Extraction | — | Tidak ada form di halaman-halaman tersebut — hanya link/tombol; satu-satunya form ada di Get Started | tidak tercatat | X |
| X6 | Spinner / progress bar / persentase di loader | — | Tidak ada spinner, progress bar, persentase, wordmark, atau teks apa pun di loader — hanya monogram "TS" putih | tidak tercatat | X |

Terdokumentasi: 8 gerakan. Belum teramati: 19 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems96.example — dicek terminal 27 Nov 2026, homepage 145.510 byte, CSS 0 file eksternal, total 44.267 karakter CSS inline dalam satu tag `<style>` di homepage (situs Nuxt; tidak ada satu pun href `.css` di homepage, jadi tidak ada file CSS eksternal yang bisa didownload — nilai di bawah ini dibedah dari `<style>` inline tersebut).
- Font: FK Grotesk (`fk-grotesk`; `FKGroteskTrial-Regular.a9e30d5.woff2`, `FKGroteskTrial-Medium.b3bb460.woff2`, `FKGroteskTrial-Black.fb3691c.woff2`), FK Grotesk SemiMono (`fk-grotesk-semimono`; `FKGroteskSemiMonoTrial-Medium.f791974.woff2`, `FKGroteskSemiMonoTrial-Regular.9275a60.woff2`), Norm (`Norm-Bold.9df52f8.woff2`, `Norm-Light.38170bc.woff2`); body `font-family: fk-grotesk`.
- Warna token (hex tersering di CSS inline): `#c7e410` (lime, 8x), `#b866fa` (ungu, 5x), `#fffff8` (5x), `#3a0820` (marun gelap loader, 5x), `#f8efff` (5x), `#ec5b29` (oranye, 4x), `#f1d2ff`, `#326f77`, `#f5f9a4`, `#ffd6c9`, `#a1a1aa`.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: H1 class `h1 --s js-t-title` — `.h1{font-family:Norm;font-size:4rem;font-weight:300;line-height:1.1}`; @min-width 650px `.h1{font-size:8.5rem}`, `.h1.--s{font-size:8rem}` (H1 homepage memakai `--s` → 8rem @≥650px, 4rem di bawahnya; rem di situs ini fluid: `html{font-size:clamp(1px,12px,10*100vw/var(--size))}`, `--size: 390` mobile / `1800` desktop); tidak ada inline `style="transition..."` di HTML mentah.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Marquee strip logo (`.marq__row`) | 40s linear infinite | linear | inline `<style>` homepage (`animation: marq 40s linear infinite`, keyframes `marq`; `.marq__row.--reverse{animation-direction:reverse}`) |
| Transisi clip-path | 500ms / 750ms | cubic-bezier(.19,1,.22,1) | inline `<style>` homepage |
| Transisi opacity | 300ms / 500ms | cubic-bezier(.19,1,.22,1) / cubic-bezier(.25,.46,.45,.94) / ease-out | inline `<style>` homepage |
| Transisi transform | 750ms | cubic-bezier(.19,1,.22,1) | inline `<style>` homepage |
| Transisi warna (background-color / color) | 250ms / 350ms | ease-out | inline `<style>` homepage |
| Transisi umum (`transition-duration`) | 150ms (4x) / 300ms / 500ms / 1000ms | tidak tercatat | inline `<style>` homepage |
| Easing tersering | — | cubic-bezier(.19,1,.22,1) (22x), ease-out (6x), cubic-bezier(.23,1,.32,1) (4x) | inline `<style>` homepage |
- Layout & mobile: container `.site-max` `max-width: 148rem`, `padding-left/right: 2.5rem`, `margin: auto`; breakpoint utama `@media (min-width: 650px)` (dan `@media (max-width: 649px)`), plus `@media (hover:hover) and (pointer:fine)`; H1 4rem / 8rem `--s` @≥650px (lihat di atas); radius tersering 2rem lalu 999px, 1.5rem; ukuran teks tersering 1.6rem, 1.3rem, 4rem, 2.2rem, 6rem, 2.5rem.
- Yang BELUM TERAMATI: tidak ada file CSS eksternal di homepage (semua CSS inline — nilai di atas dari `<style>` inline, bukan file `.css`); durasi spesifik loader "TS", interval carousel testimoni, timing scroll-reveal, kecepatan rotasi badge lingkaran lime, dan durasi hover — nilai transisi generik di atas tidak dapat dipetakan ke gerakan-gerakan itu, jadi kolom Durasi/Easing §8A untuk baris-baris tersebut tetap "tidak tercatat"; tidak ada variabel `--default-transition-duration` di CSS situs ini.

## 9. FLOW

### Get Started form flow (the only form on the site)
1. H1 "Get Started" — "Let's discuss your project. Get a free estimate today."
2. Required text fields: "Name *", "Company *", "Work Email *", "Phone *".
3. Radio-style choice "What area of your business are you looking to outsource?": "Data Processing" (selected in view), "Data Back-office Support", "AI-driven Processing", "Customer Service", "Career Interest", "Other".
4. Dropdown "How big of a team are you looking to scale up?": "Select", "N/A", "2-9", "10", "50", "100", "+100".
5. Dropdown "How soon are you looking to scale up your outsourcing team?": "Select", "Immediately", "Next Month", "Within 90 days", "Not sure, I'm in discovery phase".
6. Dropdown "How did you hear about us?": "Select", "Friend or family", "Online search", "Social media", "Online advertising", "Other".
7. Submit button: "Send Inquiry".
8. The form was not filled/submitted during observation — success/error messages not recorded.

### Pricing flow (Pricing + Get Started)
- STEP 1: FREE DATA SAMPLE / "FREE!" → STEP 2: PRECISE ESTIMATE → STEP 3: COST EFFECTIVE SOLUTION ("…ranging from 5 USD to 25 USD per hour." — in the BUILD write "$5 to $25 per hour").

## 10. RESPONSIVE

- Observation was desktop only. Tablet/mobile layout: not recorded — do NOT guess.
- The replica uses a generic responsive layout (columns stack on narrow screens) without claiming it matches the original on mobile.

## 11. WHAT DOES NOT EXIST

- Cookie banner / consent banner (on any page).
- Pop-up / modal on page load.
- `<video>` elements, video autoplay, video durations.
- Price plans/tiers/tables.
- Forms on homepage, Pricing, About, Blog, Success Stories, AI Data Extraction.
- Spinner / progress bar / percentage / text on the loader.
- Newsletter.
- Observed Careers/FAQ/Case Studies/Business Startup Support pages, individual blog posts, Privacy Policy, Disclaimer (footer links only; contents not observed).

## 12. WHAT IS STILL UNCERTAIN

- All durations: loader duration, carousel autoplay/interval, marquee speed, badge rotation speed, scroll-reveal timing, any video duration — all not recorded.
- Mobile layout: not recorded (desktop only).
- Anything behind sign-in: not recorded — "Login" was not opened.
- Pages/links not opened: Careers, FAQ, Case Studies, Business Startup Support, other service pages (AI Assisted Data Processing, AI & ML Optimization, Data Entry, Data Processing, Data Mining, Back Office Support, Service Desk & Chat, Content Moderation), individual blog posts, Privacy Policy, Disclaimer, social media links — their titles/contents are not recorded.
- Controls not clicked: homepage/Success Stories play buttons (whether they open a video, video title/duration), chat widget, Solutions/Resources dropdowns (only their page-data contents are recorded, not their open visual state), testimonial "Previous"/"Next", blog filter and pagination — their behavior is not recorded.
- Truncated text: full testimonial quotes, the Get Started privacy sentence, the homepage closing CTA sentence ("Tell us your da…") — not fully recorded.
- The header/footer phone number difference (503-291-0027 vs 503-927-0027) is recorded as observed, not resolved.
- On one homepage scroll, 6 small images (value icons / rating badges) were reported as failed to load/decode in the observation browser — whether those images exist is unverified.
- Color hex values and font family names are visual estimates, not stylesheet values.

## HARD RULES

- COPY TEXT VERBATIM. Do not paraphrase, summarize, change case, or change punctuation. Text that was all-caps stays all-caps.
- DO NOT FIX TYPOS. "entrepreneur" [sic], "Postitive" [sic], "We cant" [sic, no apostrophe], "manufacture" [sic] stay exactly as observed.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in this specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is a carousel, do not make it scroll-pinned. If the original is pagination, do not make infinite scroll.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT. Medium stays medium — heavy fonts break words and change the layout.
- DO NOT FREEZE TRANSIENT ANIMATIONS. The loader "TS" disappears into the page content; do not leave it on screen.
- DO NOT USE a `<video>` element anywhere in the build. Lime play buttons are labelled buttons, not video players.
- DO NOT WRITE "USD" anywhere in the build (HTML/CSS/JS). The rate is written "$5 to $25 per hour" in the build; the literal "5 USD to 25 USD per hour" appears only in the specification and the difference report as an honest quote.
- No preview images are generated for this replica (per Jo's instruction of 25 Nov 2026).
- If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it in WHAT IS STILL UNCERTAIN.
