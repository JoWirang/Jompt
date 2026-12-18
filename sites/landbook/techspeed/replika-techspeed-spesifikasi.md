# Spesifikasi Replika — Alder Systems 96

- URL situs: https://aldersystems96.example (homepage https://aldersystems96.example)
- Jenis situs: Company profile / BPO & data services multi-halaman
- Tanggal observasi: 26 Nov 2026 (desktop, observasi live oleh Agot)
- Sumber kebenaran: laporan inspeksi visual `~/workspace/replika-website-270/inspeksi-visual-batch13-2026-11-26.md`, bagian Alder Systems 96
- Catatan: semua nilai hex di bawah ini adalah PERKIRAAN VISUAL dari screenshot, bukan nilai dari stylesheet situs asli.

## 1. IDENTITAS

- Nama situs: Alder Systems 96
- URL: https://aldersystems96.example
- Judul tab homepage: "Alder Systems 96 | Alder Systems 96"
- Jenis situs: Company profile / BPO & data services multi-halaman
- Tanggal observasi: 26 Nov 2026, desktop
- Halaman yang dibuka saat observasi (7 halaman): Home, Pricing, About, Blog, Get Started (link "Contact" footer), Success Stories, AI Data Extraction

## 2. PETA SITUS

Situs ini BANYAK HALAMAN. Halaman utama yang direplika (teramati):

| Halaman | URL asli | Dicapai dari |
|---|---|---|
| Home | https://aldersystems96.example | — |
| Pricing | https://aldersystems96.example | Resources (dropdown) / footer ABOUT |
| About | https://aldersystems96.example | Header / Resources / footer ABOUT |
| Blog | https://aldersystems96.example | Resources / footer RESOURCES ("Alder Systems 96 Blog") |
| Get Started | https://aldersystems96.example | Link footer "Contact" |
| Success Stories | https://aldersystems96.example | Header / footer SUCCESS STORIES |
| AI Data Extraction | https://aldersystems96.example | Solutions (dropdown) |

Halaman yang TIDAK dibuka saat observasi (tidak direplika isinya; hanya placeholder jujur `not-observed.html`): Careers, FAQ, Case Studies, Business Startup Support, halaman layanan lain (AI Assisted Data Processing, AI & ML Optimization, Data Entry, Data Processing, Data Mining, Back Office Support, Service Desk & Chat, Content Moderation), post blog individual, Privacy Policy, Disclaimer, link media sosial, halaman "Login".

## 3. PALET WARNA (perkiraan visual)

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Marun gelap / burgundy | #571C2B | Loader layar penuh, panel checklist hero, hero Success Stories, footer, blok "TS" raksasa |
| Lavender pucat | #EFEAF6 | Latar hero homepage |
| Ungu | #6B3FA0 | Bentuk 3D hero, persegi ungu di balik tombol play, "TS" raksasa footer |
| Lime | #C6F24E | Badge lingkaran, lingkaran chat, tombol play |
| Lime lebih gelap / zaitun | #9DBB3A | Tombol play kedua di hero Success Stories |
| Putih | #FFFFFF | Teks di atas marun/ungu, latar konten |
| Teks gelap | #221C26 | Teks isi |
| Abu-abu teks sekunder | #6E6A75 | Teks pendukung (perkiraan) |

Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI

- Font: sans-serif geometris/humanis modern (perkiraan visual; nama family persis tidak tercatat). Replika memakai tumpukan sans-serif sistem.
- H1 hero: tebal (bold, teramati), ukuran besar, rata kiri.
- H2 section: tebal, ukuran sedang-besar, rata kiri (tengah pada beberapa blok, sesuai tampilan).
- Label/eyebrow huruf kapital semua: "AI DRIVEN PROCESSING", "DATA SERVICES", "CUSTOMER EXPERIENCE", "STEP 1: FREE DATA SAMPLE", "AI DRIVEN", "CASE STUDY".
- "Our Core Values": "A c c u r a c y", "S e c u r i t y", "A g i l i t y" — huruf berjarak (letter-spacing lebar) di halaman asli.
- Berat font: bold untuk heading, regular untuk isi (teramati). Jangan memakai extra-bold/heavy.
- Alignment: mayoritas rata kiri; hero dan beberapa CTA rata kiri.

## 5. LAYOUT UMUM

- Container konten dengan lebar maksimum (perkiraan visual ~1200 px), padding sisi.
- Section berurutan vertikal dari atas ke bawah; jarak antar-section lega.
- Header satu baris, menempel di atas (sticky; perilaku menyusut saat scroll tidak tercatat).
- Footer marun gelap full-bleed dengan "TS" ungu raksasa.
- Radius sudut: kartu dan tombol membulat sedang (perkiraan visual); badge dan tombol play lingkaran penuh.
- Tidak ada garis pemisah tebal yang dominan; pemisah antar-section berupa ruang dan perubahan latar.

## 6. URUTAN SECTION PER HALAMAN

### Home (index.html)
1. Loader "TS" marun
2. Header
3. Hero: "All-in-One Outsourcing"
4. Strip logo client (marquee)
5. "Seamlessly Scale Your Team :-)" + H3 "Alder Systems 96, a leader in data processing solutions since 2002, offers a complete suite of outsourcing solutions."
6. H2 "Our dedicated team seamlessly integrates with your business so you can scale with confidence." + 3 kartu
7. Blok testimoni "From our Partners" (Rajiv Chegu) + tombol play lime
8. H2 "A minority women-owned and operated technology business since 2002."
9. "Build your team with experienced experts." + "Why Alder Systems 96 is different?"
10. "Our Core Values" + badge rating
11. "Security Protocols"
12. Carousel testimoni "From our Partners" (Previous / Next, 6 testimoni)
13. Statistik (99.95% - 100% / 80% / 24/7)
14. CTA penutup "Smart outsourcing using a perfect blend of people and technology."
15. Footer + lingkaran chat lime

### Pricing (pricing.html)
1. Loader, Header
2. H1 "Pricing" + intro + tombol "Get Your Free Estimate Now"
3. 3 langkah (STEP 1 / STEP 2 / STEP 3)
4. "Building your custom estimate" + "Start Building your Team"
5. Daftar "Every one of our projects include:" (6 item)
6. Blok minority women-owned
7. "Our Core Values"
8. CTA sama seperti homepage
9. Footer + chat

### About (about.html)
1. Loader, Header
2. Heading "We strive to be your valued partner." + subtext
3. Empat pernyataan "WE ARE"
4. "EST. Portland 2002" + "Pioneers in Outsourcing Services since 2002" + paragraf pendirian
5. Link "Build your team now"
6. "Our Process" langkah 1–6
7. "Our Core Values"
8. Footer + chat

### Blog (blog.html)
1. Loader, Header
2. H1 "We love to read between the lines."
3. Filter "ALL" + opsi kategori
4. 6 post (semua "Featured on FORBES")
5. Pagination "1", "2", "…", "8"
6. Footer + chat

### Get Started (get-started.html)
1. Loader, Header
2. H1 "Get Started" + "Let's discuss your project. Get a free estimate today."
3. Form (lihat §9 ALUR)
4. Kolom samping: "We cant wait to work with you!" + kontak kantor
5. 3 langkah pricing
6. Carousel testimoni
7. "Frequently Asked Q's" (5 pertanyaan)
8. Link "Get a Free Estimate"
9. Footer + chat

### Success Stories (success-stories.html)
1. Loader, Header
2. Hero marun: H1 "Success Stories" + teks + dua tombol play lime
3. "Overall 98% Customer Satisfaction Rating" + 7 skor kepuasan
4. "Your success is our success"
5. Carousel testimoni
6. Filter "Client success by industry" (7 kategori)
7. Section "Press" (5 judul)
8. Footer + chat

### AI Data Extraction (ai-data-extraction.html)
1. Loader, Header
2. Label "AI DRIVEN" + H1 "AI Data Extraction" + deskripsi + tombol "Get Free Estimate" + checklist + badge "Efficiently search and extract"
3. Section "AI-driven Data Extraction"
4. Case study "CASE STUDY" / "A leading US consumer goods manufacture" [sic]
5. "Alder Systems 96 can extract information with unmatched speed and accuracy."
6. "Adaptable Data Extraction" + fitur
7. "Here are just some of the standard documents we process:" (12 dokumen)
8. CTA "Interested in our AI data extraction services?" / "Get a Free Sample and Estimate Now."
9. Testimoni + "LEARN MORE ABOUT AI Assisted Data Processing" / "AI & ML Optimization"
10. Footer + chat

## 7. PER SECTION

### 7.1 Loader (semua halaman)
- Layar penuh marun gelap/burgundy dengan monogram "TS" putih kecil di tengah.
- Terlihat terfragmentasi/terbelah di frame yang tertangkap (mis. trapezoid putih kecil di reload 1; "TS" dengan "S" terbelah di reload 2 dan di Success Stories).
- TIDAK ada wordmark logo, teks, persentase, spinner, atau progress bar di loader.
- Loader hilang ke konten halaman pada pengamatan berikutnya di setiap kasus.
- Durasi: tidak tercatat — JANGAN tulis durasi pasti di mana pun.

### 7.2 Header (semua halaman)
- Logo: "TS Alder Systems 96".
- Menu: "Solutions", "Resources", "About", "Success Stories".
- "Give us a call" / "503-291-0027".
- Tombol: "Get Started".
- Dropdown Solutions (dari data halaman): "AI Data Extraction", "AI Assisted Data Processing", "AI & ML Optimization", "Data Entry", "Data Processing", "Data Mining", "Back Office Support", "Service Desk & Chat", "Content Moderation".
- Dropdown Resources (dari data halaman): "Case Studies", "Business Startup Support", "Blog", "About", "Pricing", "Careers", "FAQ", "Success Stories".
- Dropdown tidak dibuka saat observasi — hanya isi data halamannya yang tercatat (lihat §8A B1, B2).

### 7.3 Hero homepage
- Latar lavender pucat, bentuk 3D ungu, panel checklist marun gelap di kiri bawah, badge lingkaran lime "Seamlessly Scale Your Team :-)" di kanan atas.
- H1: "All-in-One Outsourcing"
- Subtext: "Human-powered, AI-enhanced outsourcing services"
- Tombol: "Get Free Estimate"
- Checklist: "Scalable Back Office Support Teams", "AI Powered Data Mining and Entry", "Top Ranked Outsourcing Provider".

### 7.4 Strip logo client (homepage)
- "Ag Flow", "1st Merchant Funding", "American Red Cross", "entrepreneur" [sic], "Harvard University" — masing-masing diulang 3× di data halaman (marquee).

### 7.5 Intro homepage
- "Seamlessly Scale Your Team :-)"
- H3: "Alder Systems 96, a leader in data processing solutions since 2002, offers a complete suite of outsourcing solutions."
- "We are the first BPO that combines AI technology with fully integrated human support…"
- "Our goal is to keep your costs low, quality high, and customers satisfied."
- Link: "Build your team now" dan "Success Stories".

### 7.6 Tiga kartu layanan (homepage)
- H2: "Our dedicated team seamlessly integrates with your business so you can scale with confidence."
- "AI DRIVEN PROCESSING" — "We use AI tools to improve your process efficiency and accuracy."
- "DATA SERVICES" — "We deliver quick, affordable, and accurate data mining, entry, and tagging services."
- "CUSTOMER EXPERIENCE" — "We free up your time by providing well-trained, full service, scalable, back office teams."

### 7.7 Blok testimoni pertama (homepage)
- "From our Partners", "Rajiv Chegu", "Strategy and New Business".
- Kutipan penuh tidak tercatat (teks terpotong: "I would not work with any other service provider. The best part of working with Alder Systems 96 is they pr…").
- Tombol tanpa nama dengan lingkaran lime berisi ikon segitiga play di atas persegi ungu (tidak diklik; bangun sebagai tombol berlabel, bukan video).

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
- Link: "Start Building your Team" dan "Book a Meeting".

### 7.10 Core Values (homepage, Pricing, About)
- "Our Core Values" — "A c c u r a c y", "S e c u r i t y", "A g i l i t y" (huruf berjarak di halaman).
- Link: "Why Alder Systems 96".
- "Proud to maintain 5-star ratings across the board in multiple disciplines."
- Badge: "designrush", "good firms", "clutch".

### 7.11 Security Protocols (homepage)
- "Security Protocols"
- "In Alder Systems 96's 20+ year history, we have never lost a document, mismanaged an electronic data file,…"
- "Local support", "Workstation Monitoring", "Secure Data Transferal", "Proprietary security solutions", "VPNs, SSLs, PGP encryptions and Password Protected Data Access", "Best-in-class data archiving and destruction procedures".
- Link: "FAQs".

### 7.12 Carousel testimoni (homepage)
- "From our Partners", tombol "Previous" / "Next".
- 6 testimoni bernama: "Rajiv Chegu", "Elizabeth Gilmore" ("Wacom Technology Services Corp."), "Brian Kent" ("COO"), "Kelly Groves" ("Associate Director of IP"), "Denise Burns" ("Founding Partner"), "Diane Ernstsson" ("Manager at JDXpert").
- Link: "View More Testimonials".

### 7.13 Statistik (homepage)
- "99.95% - 100%" / "Increased data quality with 99.95% - 100% accuracy."
- "80%" / "Up to 80% in cost savings as compared to in-house service."
- "24/7" / "Fast turnaround with a 24/7, 3-shift operation."

### 7.14 CTA penutup (homepage, Pricing)
- "Smart outsourcing using a perfect blend of people and technology."
- "100% on-time delivery guaranteed. You need it quick, fast, yesterday. We understand. Tell us your da…" (teks penuh tidak tercatat — terpotong).
- Link: "Get Started" dan "Give us a Call 503-291-0027".

### 7.15 Footer (semua halaman)
- "TS" ungu raksasa di marun gelap.
- Kolom "SOLUTIONS": "AI Driven Processing", "Data Services", "Customer Experience" (dengan link layanan dari dropdown Solutions).
- Kolom "RESOURCES": "Case Studies", "Business Startup Support", "Alder Systems 96 Blog".
- Kolom "ABOUT": "About", "Pricing", "Careers", "FAQ".
- Kolom "SUCCESS STORIES": "Success Stories".
- Kolom "GET IN TOUCH": "Headquarters - USA", "1300 SW 6th Ave Portland OR 97201", "503-927-0027" (CATATAN: BERBEDA dengan nomor header 503-291-0027 — tulis keduanya apa adanya di tempatnya masing-masing, jangan disamakan), "Operations - India", "Aundh IT Park, Office No. B/502, Pragati Nagar, Bopodi, Pune, Maharashtra 411020", "Contact Us", "hello@aldersystems96.example", "Contact".
- Ikon sosial: LinkedIn, YouTube, Facebook.
- "Copyright 2023 | All Rights Reserved" (BUKAN 2026), "Login", "Privacy Policy", "Disclaimer", "Design: Griflan".
- Lingkaran chat lime tetap di kanan bawah: "Hey there, rock star! How can we help?" (tidak diklik — replika sebagai launcher saja, isinya tidak diinventarisasi).

### 7.16 Pricing
- Judul: "Outsourcing Pricing & Free Estimates | Alder Systems 96".
- H1: "Pricing".
- "We offer customized pricing based on your needs and the number of team members you require. Let us know what you're looking for and we'll work with you to create a plan that fits your budget."
- Tombol: "Get Your Free Estimate Now".
- "STEP 1: FREE DATA SAMPLE" / "FREE!", "STEP 2: PRECISE ESTIMATE", "STEP 3: COST EFFECTIVE SOLUTION" ("…ranging from 5 USD to 25 USD per hour." — kutipan literal situs; di BUILD ditulis "$5 to $25 per hour", lihat laporan beda).
- "Building your custom estimate", "Start Building your Team".
- "Every one of our projects include:": "On-Shore Client Support Manager", "Project Management", "Talent Assignment", "Quality Assurance", "Performance Tracking", "Continuous Improvement".
- Diikuti blok minority women-owned, Core Values, dan CTA sama seperti homepage.
- TIDAK ada plan/tier/tabel harga. TIDAK ada form, video, atau harga lain.

### 7.17 About
- Judul: "About us | Alder Systems 96".
- Heading setara H1: "We strive to be your valued partner."
- "With innovative data solutions, exceptional customer service and competitive pricing."
- Empat pernyataan "WE ARE": "Built on a culture of data integrity and security.", "Dedicated to total client satisfaction.", "Anchored by on-shore project management.", "Powered by proprietary technologies."
- "EST. Portland 2002", "Pioneers in Outsourcing Services since 2002".
- "Founded and headquartered in Portland, Oregon in 2002, Alder Systems 96 Inc is a women-owned and led technology company…"
- Link: "Build your team now".
- "Our Process" langkah 1–6: "Client Consultations", "Create Project Sample", "Data Processing", "Process Data in Output Format", "Perform Validation and Quality Checks", "On-time Delivery To Clients".
- Lalu "Our Core Values" (Accuracy / Security / Agility).
- TIDAK ada harga, form, atau video.

### 7.18 Blog
- Judul: "AI, Data Mining & BPO Insights - Alder Systems 96".
- H1: "We love to read between the lines."
- Tombol filter "ALL", opsi: "AI Assisted Data Entry", "AI Data Extraction", "Back Office Support", "Business Process Outsourcing", "Data Mining".
- Halaman 1, 6 post, semua "Featured on FORBES":
  - 10.01.2026 — "Workforce Management In The Age Of AI"
  - 07.24.2026 — "How Outsourcing Is Rapidly Becoming A New Growth Engine For Startups"
  - 06.05.2026 — "Human-AI Collaboration: Transitioning From Automation To Augmentation"
  - 04.28.2026 — "The Hidden ROI Of Back-Office Outsourcing"
  - 03.20.2026 — "Customers Don't Care About AI Strategy—They Just Care That It Works"
  - 02.03.2026 — "When AI Tech Falls Short: Knowing When To Hit The Reset Button"
- Pagination: "1", "2", "…", "8".
- TIDAK ada harga, form, atau video.

### 7.19 Get Started
- Judul: "Get Started with BPO Services & Data Processing | Alder Systems 96".
- H1: "Get Started", "Let's discuss your project. Get a free estimate today."
- Form (lihat §9 ALUR).
- Samping form: "We cant wait to work with you!" [sic, tanpa apostrof], "For a fast response, give us a call or fill out and submit our simple quote form…", "Headquarters" / "Portland, Oregon" / "503-927-0027", "East Coast Office" / "Philadelphia, Pennsylvania" / "215-243-5051", "Contact" / "hello@aldersystems96.example".
- Baris privasi dimulai "We're committed to your privacy. Alder Systems 96 uses the information you provide to us to contact you abo…" (teks penuh tidak tercatat — terpotong).
- Plus 3 langkah pricing, carousel testimoni, dan "Frequently Asked Q's" dengan tombol: "How do I get started?", "Is my data safe and secure?", "Who do I talk to if I have questions?", "Do you have references?", "I have more questions, what should I do?".
- Link: "Get a Free Estimate".
- TIDAK ada harga lain.

### 7.20 Success Stories
- Judul: "BPO Success Stories & Client Testimonials | Alder Systems 96".
- H1: "Success Stories", "View our client testimonial videos and hear from some of our favorite clients."
- Hero marun gelap dengan dua tombol lingkaran play lime — satu lime terang, satu lebih gelap/zaitun — tanpa judul/durasi (tidak diklik; bangun sebagai tombol berlabel, bukan video).
- "Overall 98% Customer Satisfaction Rating".
- "Customer satisfaction scores": "98% Responsive", "98% Postitive Attitude" [sic], "99% Customer Service", "97% Ease of Doing Business", "98% Quality of Service", "98% On-time Delivery", "99% Reliability".
- "Your success is our success".
- Carousel testimoni.
- Filter "Client success by industry": "DATA MINING", "DATA ENTRY", "DATA PROCESSING", "BUSINESS PROCESS OUTSOURCING", "LEGAL SERVICES", "REAL ESTATE SERVICES", "POLITICAL SERVICES".
- Section "Press": "The Best Artificial Intelligence (AI) Companies Throughout the World", "Top Data Entry Companies 2020", "The 2020 Top 100 Machine Learning Companies", "Top BPO Companies", "Top Agencies To Hire In Data Entry, Web Design, & Social Media".
- TIDAK ada harga atau form.

### 7.21 AI Data Extraction
- Judul: "AI Data Extraction Services - Human Reviewed | Alder Systems 96".
- Label: "AI DRIVEN".
- H1: "AI Data Extraction".
- "Our powerful AI document processing platform can instantly digitize any document, image, PDF, invoice, statement, or contract; printed or handwritten with fully integrated human quality check we guarantee 99.95% accuracy."
- Tombol: "Get Free Estimate".
- Checklist: "Intelligent Form and Content Extraction", "Handwritten Processing Capabilities", "Human Quality Assurance for Low Confidence Data".
- Badge: "Efficiently search and extract".
- Section: "AI-driven Data Extraction".
- Case study: "CASE STUDY" / "A leading US consumer goods manufacture" [sic].
  - "WHAT WE DID": "AI-driven OCR", "Human Exception QA", "Database Management", "Statistics & Reporting".
  - "THE TEAM": "4 Technicians", "1 Quality Assurance".
  - "20,000+ Handwritten Warranty Cards", "19,000+ Hours of Saved Labor", "$105,000 In Cost Savings" (angka case-study, BUKAN harga).
- "Alder Systems 96 can extract information with unmatched speed and accuracy."
- "Adaptable Data Extraction", "AI Smart Extraction for Both Type & Handwritten Documents", "Customizable Output", "High Accuracy", "Human-powered Support".
- "Here are just some of the standard documents we process:": "Insurance Claims", "Invoices", "Legal Documents", "Response Cards", "Receipts", "Contracts & Agreements", "Newspapers & Magazines", "Purchase Orders", "Annual Reports", "Payment Vouchers", "Bank Statements", "Business Certificates".
- CTA: "Interested in our AI data extraction services?" / "Get a Free Sample and Estimate Now."
- Lalu testimoni dan "LEARN MORE ABOUT AI Assisted Data Processing" / "AI & ML Optimization".
- TIDAK ada tier harga, form, atau video.

## 8. KOMPONEN & INTERAKSI

- Loader "TS": tampil di setiap load halaman dan navigasi sub-halaman, lalu hilang ke konten. Durasi tidak tercatat.
- Marquee strip logo client: setiap logo diulang 3×; kecepatan tidak tercatat.
- Badge lingkaran lime: sudut/posisi teks berbeda antar screenshot ("Seamlessly Scale Your Team :-)" di Home/Blog; "Efficiently search and extract" di AI Data Extraction; "We cant wait to work with you!" di Get Started); kecepatan rotasi tidak tercatat.
- Carousel testimoni: tombol "Previous" / "Next" di Home, Get Started, Success Stories; 6 testimoni bernama di Home.
- Section muncul saat scroll (scroll-reveal); timing tidak tercatat.
- Dropdown header Solutions/Resources: isi tercatat dari data halaman; state visual terbuka tidak teramati (tidak dibuka).
- Filter Blog dan filter Success Stories: opsi tercatat; perilaku penyaringan tidak diuji.
- Pagination Blog: "1", "2", "…", "8"; perilaku klik tidak diuji.
- FAQ Get Started: 5 pertanyaan tampil sebagai tombol; jawaban dan model interaksi (accordion vs tampil semua) tidak tercatat.
- Form Get Started: field tercatat lengkap; tidak diisi/dikirim saat observasi.
- Tombol play lime (homepage dan Success Stories): terlihat sebagai tombol; tidak diklik — apakah membuka video, dan judul/durasi video apa pun, tidak tercatat. Bangun sebagai tombol berlabel, BUKAN elemen video.
- Widget chat lime: "Hey there, rock star! How can we help?" — tidak diklik; state terbuka/heading/body/tombolnya tidak tercatat. Replika sebagai launcher saja.
- Hover state: tidak diukur.
- Catatan: di satu scroll homepage, 6 gambar kecil (ikon value / badge rating) dilaporkan gagal load/gagal decode di browser observasi — JANGAN klaim gambar itu ada; gambar lain ter-render sebagai ilustrasi garis.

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

## 9. ALUR

### Alur form Get Started (satu-satunya form di situs)
1. H1 "Get Started" — "Let's discuss your project. Get a free estimate today."
2. Field teks wajib: "Name *", "Company *", "Work Email *", "Phone *".
3. Pilihan gaya radio "What area of your business are you looking to outsource?": "Data Processing" (terpilih di tampilan), "Data Back-office Support", "AI-driven Processing", "Customer Service", "Career Interest", "Other".
4. Dropdown "How big of a team are you looking to scale up?": "Select", "N/A", "2-9", "10", "50", "100", "+100".
5. Dropdown "How soon are you looking to scale up your outsourcing team?": "Select", "Immediately", "Next Month", "Within 90 days", "Not sure, I'm in discovery phase".
6. Dropdown "How did you hear about us?": "Select", "Friend or family", "Online search", "Social media", "Online advertising", "Other".
7. Tombol submit: "Send Inquiry".
8. Form tidak diisi/dikirim saat observasi — pesan sukses/error tidak tercatat.

### Alur pricing (Pricing + Get Started)
- STEP 1: FREE DATA SAMPLE / "FREE!" → STEP 2: PRECISE ESTIMATE → STEP 3: COST EFFECTIVE SOLUTION ("…ranging from 5 USD to 25 USD per hour." — di build ditulis "$5 to $25 per hour").

## 10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile: tidak tercatat — JANGAN ditebak.
- Replika memakai layout responsif generik (kolom menumpuk di layar sempit) tanpa mengklaim sama dengan situs asli di mobile.

## 11. YANG TIDAK ADA

- Cookie banner / banner consent (di halaman mana pun).
- Pop-up / modal saat load.
- Elemen `<video>`, autoplay video, durasi video.
- Plan/tier/tabel harga.
- Form di homepage, Pricing, About, Blog, Success Stories, AI Data Extraction.
- Spinner / progress bar / persentase / teks di loader.
- Newsletter.
- Halaman Pricing mandiri? ADA (Pricing ada) — yang tidak ada: halaman Careers/FAQ/Case Studies/Business Startup Support teramati, post blog individual, Privacy Policy, Disclaimer (hanya link footer, isi tidak teramati).

## 12. YANG BELUM PASTI

- Semua durasi: durasi loader, autoplay/interval carousel, kecepatan marquee, kecepatan rotasi badge, timing scroll-reveal, durasi video apa pun — semua tidak tercatat.
- Layout mobile: tidak tercatat (hanya desktop).
- Apa pun di balik sign-in: tidak tercatat — "Login" tidak dibuka.
- Halaman/link yang tidak dibuka: Careers, FAQ, Case Studies, Business Startup Support, halaman layanan lain (AI Assisted Data Processing, AI & ML Optimization, Data Entry, Data Processing, Data Mining, Back Office Support, Service Desk & Chat, Content Moderation), post blog individual, Privacy Policy, Disclaimer, link media sosial — judul/isi mereka tidak tercatat.
- Kontrol yang tidak diklik: tombol play homepage/Success Stories (apakah membuka video, judul/durasi video), widget chat, dropdown Solutions/Resources (hanya isi data halamannya yang tercatat, bukan state visual terbukanya), "Previous"/"Next" testimoni, filter dan pagination blog — perilakunya tidak tercatat.
- Teks terpotong: kutipan testimoni penuh, kalimat privasi Get Started, kalimat CTA penutup homepage ("Tell us your da…") — tidak tercatat penuh.
- Perbedaan nomor telepon header/footer (503-291-0027 vs 503-927-0027) dicatat seperti terlihat, tidak diselesaikan.
- Di satu scroll homepage, 6 gambar kecil (ikon value / badge rating) dilaporkan gagal load/gagal decode di browser observasi — keberadaan gambar itu tidak terverifikasi.
- Nilai hex warna dan nama family font adalah perkiraan visual, bukan nilai dari stylesheet.
