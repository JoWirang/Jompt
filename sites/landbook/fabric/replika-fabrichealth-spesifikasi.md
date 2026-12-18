# SPESIFIKASI REPLIKA — Harbor Clinic (harborclinic.example)

- URL situs: https://harborclinic.example
- JENIS SITUS: Company profile / telehealth white-label multi-halaman
- Tanggal observasi: Kamis 26 Nov 2026, 08:35–08:42 +03 (Asia/Riyadh), browser desktop
- Sumber kebenaran: laporan inspeksi visual `~/workspace/replika-website-270/inspeksi-visual-batch13-2026-11-26.md`, bagian Harbor Clinic
- Catatan: semua nilai hex di bawah ini adalah PERKIRAAN VISUAL dari screenshot, bukan nilai dari stylesheet situs asli.

## 1. IDENTITAS

- Nama situs: Harbor Clinic (wordmark: "Harbor Clinic")
- URL: https://harborclinic.example
- Judul tab homepage: "White-Label Telehealth & Virtual Care | Harbor Clinic"
- Jenis: company profile / telehealth white-label multi-halaman. Situs perusahaan yang menjual platform virtual care white-label untuk organisasi kesehatan, pemberi kerja, dan pemerintah.
- Tanggal observasi: 26 Nov 2026, 08:35–08:42 +03, desktop (screenshot 1919×998).
- Tidak ada sign-in, pembelian, pengisian/pengiriman form, atau klik tombol cookie/consent selama observasi.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang diamati dan dibangun:

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | https://harborclinic.example | index.html |
| Care Platform (Virtual Care) | https://harborclinic.example | virtual-care.html |
| Evo | https://harborclinic.example | evo.html |
| About | https://harborclinic.example | about.html |
| Blog | https://harborclinic.example | blog.html |
| Contact | https://harborclinic.example | contact.html |
| Videos & Webinars | https://harborclinic.example | webinars.html |
| Halaman tidak teramati | — | not-observed.html (placeholder jujur) |

Catatan peta situs:
- URL tebakan `/care-platform` menghasilkan "Page Not Found | Harbor Clinic" — "We can't find that page." Alamat benar adalah `/virtual-care` (terverifikasi dari href link footer).
- Tebakan `/videos-and-webinars` menghasilkan 404; alamat benar adalah `/webinars` (terverifikasi dari href link footer).
- TIDAK ada halaman Pricing; `/pricing` tidak dibuka (tidak ada link ke sana yang terlihat).
- Header: logo "Harbor Clinic", tombol "What We Do", "Who We Serve", "Our Approach", "Resources", ikon search, tombol "Request a demo" (href https://harborclinic.example).
- Footer menautkan ke semua halaman di atas plus halaman-halaman yang TIDAK dibuka (lihat §12).

## 3. PALET WARNA

Semua hex di bawah ini PERKIRAAN VISUAL.

- Latar utama: putih `#FFFFFF`.
- Teks utama: hampir-hitam / navy sangat gelap `#101828` (perkiraan).
- Teks sekunder: abu-abu gelap `#475467` (perkiraan).
- Aksen utama: hijau-teal gelap khas Harbor Clinic `#0B3D36` (perkiraan) — dipakai pada tombol utama dan blok gelap.
- Aksen sekunder: hijau terang/lime lembut untuk sorotan kecil `#C6F24E` (perkiraan).
- Latar section selang-seling: abu-abu sangat muda `#F7F8F7` (perkiraan) dan blok gelap teal `#0B3D36` (perkiraan) untuk CTA.
- Garis pemisah: abu-abu muda `#E4E7EC` (perkiraan).
- Kartu demo hero: latar putih dengan bayangan lembut dan sudut membulat (perkiraan).
- Warna font dan aksen di atas adalah perkiraan visual; tidak ada nilai stylesheet yang terverifikasi.

## 4. TIPOGRAFI

- Font display (judul besar): sans-serif grotesque, medium–bold (perkiraan; berat persis tidak terverifikasi dari stylesheet).
- Font isi: sans-serif, regular, ukuran isi standar; subtext hero sedikit lebih besar dari isi biasa.
- Font label/eyebrow: sans-serif, huruf kapital kecil atau kalimat pendek, regular–medium.
- Alignment: hero rata kiri; judul section rata kiri; statistik dan kartu rata kiri.
- Line-height: longgar pada judul besar, normal pada isi (perkiraan visual).
- Tidak ada font serif atau mono yang teramati pada judul/isi utama.

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum perkiraan ~1200 px, padding sisi ~24–32 px (perkiraan visual).
- Header satu baris, menempel di atas (sticky/fixed tidak terverifikasi — lihat §12).
- Section disusun vertikal dari atas ke bawah sesuai §6; jarak antar-section longgar (perkiraan ~80–120 px).
- Kartu-kartu dalam grid (2–3 kolom pada desktop, perkiraan visual).
- Radius sudut: kecil–menengah pada kartu dan tombol (perkiraan ~8–12 px); tombol berbentuk pil membulat (perkiraan).
- Bayangan: lembut pada kartu demo hero; kartu lain datar dengan garis tipis (perkiraan).
- Logo baris: deretan wordmark teks/logo dalam satu baris horizontal.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html) — versi kanonis 08:42 (tampilan DOM penuh terakhir, 117 ref)

1. Header (logo "Harbor Clinic", "What We Do", "Who We Serve", "Our Approach", "Resources", ikon search, "Request a demo")
2. Hero — H1 "Care that feels like you, at every step." + kartu demo hero
3. (a) "Trusted by leading healthcare organizations" — baris logo
4. (b) "How Harbor Clinic works" — globe + 4 langkah + statistik + tab Patient/Clinician experience
5. (c) "Ways to Care" — lima kelompok
6. (d) "Customer results"
7. (e) "Who we serve" — tab
8. (f) "Backed by leading investors"
9. (g) "From the newsroom"
10. (h) "About Harbor Clinic"
11. (i) CTA "See Harbor Clinic in action"
12. (j) Newsletter "Stay in the loop" (bagian footer)
13. Footer
14. Cookie banner (kiri bawah, semua halaman)

### 6.2 Virtual Care — virtual-care.html

1. Header
2. Hero — H1 "One virtual care platform, from intake to care plan"
3. "Reduce admin work & wait times"
4. "Asynchronous Care"
5. "Live Visits"
6. "Improve clinical efficiency"
7. "Streamline triage & routing"
8. "Drive patient satisfaction"
9. "How it works"
10. "Proven results"
11. Kutipan "Jennifer Junis, SVP, Digital Health, OSF Healthcare"
12. Newsletter + Footer + Cookie banner

### 6.3 Evo — evo.html

1. Header
2. Hero — H1 "Member care for life in motion" (wordmark besar "evo by Harbor Clinic")
3. "Meet Evo — Harbor Clinic's virtual care service for employers & health plans"
4. "Everyday & Urgent Care"
5. "Talk Therapy"
6. "Mental Health Medication Management"
7. "Drive metrics that matter"
8. "50-state access" / "10x more efficient" / "79 net promoter score"
9. Testimoni "Julia R., North Carolina"
10. Newsletter + Footer + Cookie banner

### 6.4 About — about.html

1. Header
2. Hero — H1 "We're fixing healthcare's capacity problem."
3. "Backed by leading investors"
4. "Journey to Harbor Clinic" (timeline 2009–2026)
5. "Vision" + "Mission"
6. Nilai-nilai (6 nilai)
7. Leadership Team (9 orang)
8. "Join the team"
9. Daftar Press
10. Newsletter + Footer + Cookie banner

### 6.5 Blog — blog.html

1. Header
2. Hero — H1 "Thoughts & insights"
3. Filter: combobox "All topics", textbox "Search for an insight", link "Clear"
4. Daftar kartu artikel (5 kartu tercatat)
5. Pagination "1", "2", "Next Page"
6. Newsletter + Footer + Cookie banner

### 6.6 Contact — contact.html

1. Header
2. Hero — H1 "Care is better when it's done together"
3. H2 "Reach out" + teks + telepon + 3 kantor
4. Form kontak HubSpot
5. Newsletter + Footer + Cookie banner

### 6.7 Videos & Webinars — webinars.html

1. Header
2. Hero — H1 "Webinars, testimonials, and stories from Harbor Clinic"
3. Filter: combobox "All topics", textbox "Search for an insight", link "Clear"
4. Daftar kartu (3 kartu tercatat, thumbnail segitiga play)
5. Newsletter + Footer + Cookie banner

## 7. PER SECTION

### 7.1 Homepage

#### 7.1.1 Header (semua halaman)

- Logo: "Harbor Clinic" (kiri).
- Tombol/menu: "What We Do", "Who We Serve", "Our Approach", "Resources".
- Ikon search.
- Tombol: "Request a demo" (href https://harborclinic.example — di replika mengarah ke contact.html).

#### 7.1.2 Hero homepage

- H1: "Care that feels like you, at every step."
- Subtext: "Harbor Clinic delivers treatment and ongoing virtual care under your brand: on your site, in your app, and connected to your systems."
- Tombol: "Request a demo", "Explore Evo".
- Kartu demo hero (ILUSTRATIF, data contoh — di build diberi label "example data" / "illustrative"):
  - "Welcome to Acme Inc."
  - "What's your question?"
  - "Pink eye" (tampilan berikutnya menunjukkan "Urinary symptoms" dan "Sinus symptoms", dan "Acme Health Plan" / "Acme AI")
  - "Online visit"
  - "Acme Treatment Plan"

#### 7.1.3 (a) "Trusted by leading healthcare organizations"

- Baris logo: SSM Health, Mount Sinai, OSF HealthCare, MUSC Health, WellNow Urgent Care, Rush, Intermountain Health, Hackensack Meridian Health, Luminis Health, MemorialCare.

#### 7.1.4 (b) "How Harbor Clinic works"

- Judul: "How Harbor Clinic works"
- Teks: "An intelligent care delivery system that makes healthcare faster, smarter, and more accessible."
- Globe: "A globe turned to the United States. Separate points of care light up and fade, then lines join them."
- 4 langkah bernomor: "1 Ask", "2 Chat", "3 Visit", "4 Plan".
- Statistik: "100M+ lives covered", "50 states and D.C.", "30,000+ employers served with Evo", "70,000+ physician hours invested in Harbor Clinic Hybrid AI".
- Teks: "One experience for both patients and care teams. One view for everyone."
- Tab: "Patient experience" / "Clinician experience".

#### 7.1.5 (c) "Ways to Care"

- "Care for today and over time." — Primary Care, Urgent Care, Behavioral Care, Chronic Condition Care, Weight Management, Prevention & Wellness.
- "Find the right care." — Provider Information & Profiles, Search & Scheduling, Provider Data & Insights.
- "Clinical intelligence." — Managed Clinical Protocols.
- "Native to your brand, your site, your systems." — Integrations, Security & Compliance.
- "Under your brand or ours." — Your Brand, Evo.

#### 7.1.6 (d) "Customer results"

- "$4M in savings through AI-enabled self-service at a health plan"
- "$1.8M saved per 1,000 virtual visits at Intermountain Health"
- "$1M in revenue and a 4% market-share lift at a health system"
- "$2.9M in avoided costs and time savings at OSF HealthCare"
- "70,000+ physician hours invested in Harbor Clinic Hybrid AI"
- "100+ asynchronous clinical protocols"

#### 7.1.7 (e) "Who we serve"

- Tab: "Healthcare & Life Sciences" / "Government" / "Employers & Payers".
- Teks: "Harbor Clinic helps healthcare organizations expand access, reduce costs, and improve outcomes with digital care."

#### 7.1.8 (f) "Backed by leading investors"

- Thrive Capital, General Catalyst, GV, Salesforce Ventures, IVP, BoxGroup, Bonfire Ventures.

#### 7.1.9 (g) "From the newsroom"

- "Harbor Clinic Launches Evo to Drive Cost Diversion with Faster, High-Quality Virtual Care for Employers"
- "Harbor Clinic Buys UCM Digital Health — Its Fifth Acquisition in Three Years"
- "Harbor Clinic Launches Concierge Virtual Care—Including Subscriptions, Labs, and Integrated Experiences"
- "Harbor Clinic Partners with Rush University System for Health to Launch AI-Powered Rush Connect, Expanding On-Demand Care Access"

#### 7.1.10 (h) "About Harbor Clinic"

- Judul: "About Harbor Clinic"
- Teks: "Scale what makes healthcare human."
- Teks: "Harbor Clinic is an intelligent care delivery system that connects patients, clinicians, and organizations to make high-quality care easy to access and easy to deliver."
- Link: "Learn more".

#### 7.1.11 (i) CTA "See Harbor Clinic in action"

- Teks: "Maximize clinical capacity, reduce administrative burden, expand access, and increase patient satisfaction."
- Tombol: "Request a demo".

#### 7.1.12 (j) Newsletter "Stay in the loop" (footer, semua halaman)

- Heading: "Stay in the loop"
- Teks: "Keep up-to-date with all things Harbor Clinic by signing up for our newsletter."
- Textbox "email" [wajib], tombol "Submit".
- Disclaimer: "Do not include medical or patient information. Harbor Clinic is not a patient portal and Protected Health Information (PHI) will be deleted…" dan "hello@harborclinic.example".

### 7.2 Footer (semua halaman)

- Teks: "An intelligent care delivery system."
- Kolom What We Do: Care Platform, Asynchronous Care, Live Visits, Care Services, Access & Navigation, Evo.
- Kolom Who We Serve: Health Systems, Health Plans, Employers, Brokers & Benefit Distributors, Veterans Health, All audiences.
- Kolom Our Approach: Conversational AI, Managed Clinical Protocols, Clinical Network, Clinical Quality, Integrations, Security & Compliance.
- Kolom Resources & Company: All Resources, Blog, Case Studies, Guides, Videos & Webinars, Press, About, Careers, Contact.
- "A trusted and secure platform." — "SOC 2 Type 2 audited", "HITRUST certified", "HIPAA compliant", link "Security & Compliance →".
- Sosial: LinkedIn, Facebook, X, Email Opt-In, Privacy Policy, Your Privacy Choices, Terms & Conditions, Applicant & Candidate Privacy Notice.
- "© 2026 Harbor Clinic Labs, Inc. All rights reserved."
- "Illustrative patient and care-team experiences, shown with example data. Configuration varies by partner."

### 7.3 Virtual Care (virtual-care.html)

- Judul tab: "Virtual Care Platform: Intake, Visits & Care Plans | Harbor Clinic"
- H1: "One virtual care platform, from intake to care plan"
- Subtext: "Automate symptom gathering at intake. Clinicians then treat patients asynchronously or live by video, phone, or chat, with care plans in one workflow."
- Tombol: "Request a demo"
- Section: "Reduce admin work & wait times", "Asynchronous Care", "Live Visits", "Improve clinical efficiency", "Streamline triage & routing", "Drive patient satisfaction".
- "How it works": Virtual intake & symptom collection, Clinical automation, Escalation when needed.
- "Proven results": "2–10x more efficient", "2-4x faster", "92%", "4.5%".
- Kutipan dari: "Jennifer Junis, SVP, Digital Health, OSF Healthcare".
- Tidak ada harga.
- Catatan: beberapa gambar di halaman Virtual Care dilaporkan browser gagal load/decode di beberapa tampilan — visual persisnya tidak terverifikasi.

### 7.4 Evo (evo.html)

- Judul tab: "Evo: Virtual Care for Employers | Harbor Clinic"
- H1: "Member care for life in motion" (wordmark besar "evo by Harbor Clinic").
- Subtext: "Keep communities healthy with customizable programs that guide members to convenient and cost-effective virtual urgent care, talk therapy, and mental health medication management."
- Tombol: "Request a demo", "For members →", "Get in touch".
- Section: "Meet Evo — Harbor Clinic's virtual care service for employers & health plans", "Everyday & Urgent Care", "Talk Therapy", "Mental Health Medication Management".
- "Drive metrics that matter": Expand access, Lower costs, Improve experiences.
- Statistik: "50-state access", "10x more efficient", "79 net promoter score".
- Testimoni dari: "Julia R., North Carolina".
- Harga: tidak ada. Teks terkait biaya: "Visit fees vary depending on service type and may not be covered by insurance." — tidak ada jumlah.
- Catatan: beberapa gambar di halaman Evo dilaporkan browser gagal load/decode di beberapa tampilan — visual persisnya tidak terverifikasi.

### 7.5 About (about.html)

- Judul tab: "About Harbor Clinic | Our Story, Team and History"
- H1: "We're fixing healthcare's capacity problem."
- Teks: "Harbor Clinic powers healthcare to move faster, work smarter, and deliver better care." / "We want to help fix healthcare, not disrupt it."
- Section: "Backed by leading investors" (daftar sama seperti §7.1.8).
- "Journey to Harbor Clinic" — timeline 2009, 2016, 2021, 2023, 2024, 2025, 2026 ("Harbor Clinic launches Evo — In February 2026, Harbor Clinic launched Evo…").
- "Vision — We power boundless care through seamless, intuitive experiences."
- "Mission" (teks misi tidak tercatat verbatim — lihat §12).
- Nilai-nilai:
  - "Seek the talent around you."
  - "Listen deeply to solve big challenges."
  - "Build it like you would for loved ones."
  - "Be bold. Be vulnerable."
  - "Move quickly for good reason."
  - "Celebrate the wins, no matter how small."
- Leadership Team:
  - Aniq Rahman, Founder & CEO
  - Aiden Feng, MD, MBA, COO
  - Derek Rockwell, CTO
  - Jillian Moulton, Chief People Officer
  - Stefan Behrens, PhD, Chief Strategy Officer
  - Tai Chung, General Counsel
  - Tania Terrero, MBA, VP, Clinical Operations
  - Katrina Bennett, VP, Customer Operations
  - Corey vanSpronsen, VP, Sales
- "Join the team"
- Daftar Press (judul-judul press tidak tercatat rinci — lihat §12).
- Angka pendanaan (bukan harga): "$80M", "$60M" (Series A), "$20M" seed, "$3 million".

### 7.6 Blog (blog.html)

- Judul tab: "Blog: Virtual Care and Telehealth Insights | Harbor Clinic"
- H1: "Thoughts & insights"
- Filter: combobox "All topics", textbox "Search for an insight", link "Clear".
- Kartu artikel:
  1. "MemorialCare x Harbor Clinic: Scaling Access and Efficiency with AI and QuickCare" (April 28, 2026) — kartu pertama menampilkan segitiga play putih di atas gambar diam (thumbnail berlabel, bukan video).
  2. "Choosing the Right Partner for the Rural Health Transformation Program" (January 28, 2026)
  3. "Introducing Provider Directory: Driving Access, Elevating Experiences, and Optimizing Visit Inventor[y]" (December 8, 2025)
  4. "AI for Health Plans: Expanding Access while Reducing Costs" (August 7, 2025)
  5. "How MUSC Is Advancing Equity and Access with Asynchronous Virtual Care" (July 23, 2025)
- Pagination: "1", "2", "Next Page".
- Tidak ada harga.

### 7.7 Contact (contact.html)

- Judul tab: "Contact Harbor Clinic: Talk With Our Team | Harbor Clinic"
- H1: "Care is better when it's done together"
- H2: "Reach out" — "Have questions or want a demo? Fill out our form. We'll connect with you to discuss creating capacity and expanding access with your teams."
- Telepon: "844.301.0093"
- Kantor:
  - New York — "157 West 18th Street, 2nd Floor, New York NY 10011"
  - Minneapolis — "323 Washington Ave N. Suite 200, Minneapolis, MN 55401"
  - Portugal — "Rua Diogo de Macedo, 166 - 3 G, 4400-107 Vila Nova de Gaia, Portugal"
  - Masing-masing dengan "Get directions".
- Form kontak HubSpot (lihat §8/§9). Tidak ada harga.

### 7.8 Videos & Webinars (webinars.html)

- Judul tab: "Healthcare Videos & Webinars | Harbor Clinic"
- H1: "Webinars, testimonials, and stories from Harbor Clinic"
- Filter: combobox "All topics", textbox "Search for an insight", link "Clear" (sama seperti Blog).
- Kartu:
  - "Scaling Intelligent Access & Personalized Care for Health Plans" (August 12, 2025)
  - "Digital-First Strategies to Maximize Capacity, Access, & Loyalty in Primary & Urgent Care" (November 19, 2024)
  - "Harbor Clinic's VP, Clinical AI on AI in Healthcare at TEDx" (September 12, 2024)
- Beberapa kartu menampilkan segitiga play putih di atas gambar diam (thumbnail berlabel, bukan video).
- Tidak ada harga, tidak ada durasi yang ditampilkan.

### 7.9 Section varian homepage — teramati di load lain (08:36–08:37), urutan tidak terverifikasi — kemungkinan A/B test

DISKREPANSI PENTING: tampilan 08:36–08:37 menunjukkan section homepage tambahan/berbeda yang TIDAK ADA di tampilan DOM penuh 08:42. Section-section ini DICATAT di sini sebagai varian, dan TIDAK dimasukkan ke build homepage (build memakai versi kanonis 08:42):

- Tab "What we do": Asynchronous Care, Live Visits, Care Services, Access & Navigation, Conversational AI.
- "Why Harbor Clinic — One care delivery system, built for every way you deliver care." — Hybrid AI, Clinical Network, White-label.
- Tab "Who we serve": Health Systems, Health Plans, Employers, Brokers, Veterans.
- Section Security & Compliance: HIPAA, SOC 2 Type II, HITRUST, WCAG 2.2 AA, Epic, Cerner, 99.9% uptime.
- "The Harbor Clinic Effect" — kutipan dari "Dr. Mark A. Smith, Chief Medical Officer" dan angka "$12", "$40", "1M", "25%".
- "From the blog / Latest thinking".
- Urutan persis section varian ini versus versi 08:42 tidak terverifikasi — kemungkinan A/B test (situs mungkin mengubah konten per load).

## 8. KOMPONEN & INTERAKSI

- Kartu demo hero: berganti otomatis antar kondisi/brand (Acme Inc./Acme Health Plan/Acme AI; Pink eye / Urinary symptoms / Sinus symptoms) — lihat §8A V1.
- Baris logo customer: posisi bergeser antar screenshot — lihat §8A V2.
- Statistik: count-up dari "0M+ lives covered" dst. ke nilai akhir — lihat §8A V3.
- Globe "How Harbor Clinic works": point menyala dan memudar, lalu garis menyatukan — lihat §8A V4.
- Tab "Patient experience" / "Clinician experience": keberadaannya terverifikasi; perilaku klik tidak diuji — lihat §8A B1.
- Tab "Who we serve": keberadaannya terverifikasi; perilaku klik tidak diuji — lihat §8A B2.
- Filter Blog/Webinars: combobox "All topics" (opsi: Artificial Intelligence, Asynchronous Care, Care Delivery, Clinical Efficiency, Clinical Quality, Company, Digital Front Door®, Industry, Integrations, Our Partners, Patient Access, Patient Engagement, Patient Experience, Provider Burnout, Regulatory, Revenue, Virtual Care), textbox "Search for an insight", link "Clear" — perilaku penyaringan tidak diuji — lihat §8A B3.
- Pagination Blog "1", "2", "Next Page": tidak diklik — lihat §8A B4.
- Thumbnail segitiga play (kartu Blog pertama dan beberapa kartu Webinars): tombol play tidak diklik; tidak ada video yang diputar — lihat §8A B5. Di replika dibangun sebagai panel berlabel + tombol Play, BUKAN elemen video.
- Newsletter footer: textbox "email" [wajib], tombol "Submit"; form tidak diisi — lihat §8A B6.
- Form kontak HubSpot: checkbox "I am a patient seeking care or support.", "First Name*", "Last Name*", "Work Email*", "Company*", "Country*", "Organization Type*", "How can we help you?*" (placeholder "e.g. get a demo, partnership request, etc."), checkbox "I consent to receive communications via email from Harbor Clinic.*" (ditampilkan tercentang), "protected by reCAPTCHA", tombol "Send message"; form tidak diisi — lihat §8A B7.
- Cookie banner (setiap halaman, kiri bawah): heading "Cookies on this site"; body "We use cookies to run this site and to understand how it's used. We use them for advertising only with your consent. See our Privacy Policy."; tombol "Reject All", "Accept All", link/tombol "Customize". TIDAK diklik — lihat §8A B8.
- Tombol header "What We Do", "Who We Serve", "Our Approach", "Resources": perilaku menu/dropdown tidak diuji — lihat §8A B9.
- Ikon search: overlay search tidak dibuka — lihat §8A B10.
- Scroll-reveal dan efek hover: tidak tercatat / tidak terverifikasi (tidak ada tes hover) — lihat §8A B11/B12.
- Challenge reCAPTCHA di iframe form ("Select all squares with bicycles", tombol "Get a new challenge", "Get an audio challenge", "Help", "SKIP"): HANYA DICATAT di spesifikasi, JANGAN dibangun sebagai challenge yang bisa diselesaikan — lihat §8A B13.
- Tidak ada loader, tidak ada elemen video, tidak ada halaman Pricing — lihat §8A X1–X5.

### §8A — Gerakan individual

Ringkasan §8A: Total: 22 gerakan. Terverifikasi (V): 4 gerakan. Belum teramati (B): 13 gerakan/elemen. Tidak ada di situs (X): 5 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Kartu demo hero berganti otomatis antar kondisi/brand (Acme Inc. / Acme Health Plan / Acme AI; Pink eye / Urinary symptoms / Sinus symptoms) | Waktu berlalu (otomatis) | Kartu demo menampilkan kondisi dan brand berbeda di berbagai tampilan 08:36–08:42 | 1s cubic-bezier(.2,.7,.2,1) — entrance animation `h27In` pada `.hero27---plan` (delay .72s) / `.hero27---visit` (delay 1.04s), @min-width 992px; interval pergantian kondisi otomatis tidak tercatat di CSS | V |
| V2 | Baris logo customer bergeser posisi antar screenshot | Load halaman / waktu berlalu | Logo SSM Health, Mount Sinai, OSF HealthCare, MUSC Health, WellNow Urgent Care, Rush, Intermountain Health, Hackensack Meridian Health, Luminis Health, MemorialCare bergeser posisi antar screenshot | 56s linear infinite — `.logos27---track{animation:lg27 56s linear infinite}` (keyframes `lg27`, inline `<style>` homepage) | V |
| V3 | Statistik count-up ("0M+ lives covered" dst. menjadi nilai akhir "100M+" dst.) | Load halaman / scroll ke section | Statistik muncul sebagai "0M+ lives covered" dst. di satu load dan sebagai nilai akhir "100M+" dst. kemudian, mengindikasikan count-up | tidak tercatat | V |
| V4 | Globe "How Harbor Clinic works" — point menyala dan memudar, lalu garis menyatukan | Load halaman / waktu berlalu | "A globe turned to the United States. Separate points of care light up and fade, then lines join them." | tidak tercatat | V |
| B1 | Tab "Patient experience" / "Clinician experience" | Klik tab | Panel pengalaman berganti; perilaku klik tab tidak diuji | tidak tercatat | B |
| B2 | Tab "Who we serve" ("Healthcare & Life Sciences" / "Government" / "Employers & Payers") | Klik tab | Panel audiens berganti; perilaku klik tab tidak diuji | tidak tercatat | B |
| B3 | Filter Blog/Webinars (combobox "All topics", textbox "Search for an insight", link "Clear") | Pilih / ketik / klik | Daftar artikel tersaring; perilaku penyaringan tidak diuji | tidak tercatat | B |
| B4 | Pagination Blog ("1", "2", "Next Page") | Klik nomor/halaman | Halaman daftar berganti; tidak diklik saat observasi | tidak tercatat | B |
| B5 | Thumbnail segitiga play (kartu Blog pertama, beberapa kartu Videos & Webinars) | Klik tombol Play | Segitiga play putih di atas gambar diam; tombol tidak diklik, tidak ada video yang diputar | tidak tercatat | B |
| B6 | Submit newsletter footer ("Stay in the loop", textbox "email", tombol "Submit") | Submit form | Form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B7 | Submit form kontak HubSpot ("Send message") | Submit form | Form tidak diisi atau disubmit saat observasi; challenge reCAPTCHA hanya dicatat, tidak diselesaikan | tidak tercatat | B |
| B8 | Tombol cookie banner ("Reject All", "Accept All", "Customize") | Klik tombol | Banner tidak diklik; dialog "Customize" tidak dibuka | tidak tercatat | B |
| B9 | Tombol header "What We Do", "Who We Serve", "Our Approach", "Resources" | Klik tombol | Menu/dropdown header; perilaku klik tidak diuji | tidak tercatat | B |
| B10 | Ikon search (overlay search) | Klik ikon | Overlay search tidak dibuka saat observasi | tidak tercatat | B |
| B11 | Scroll-reveal section | Scroll | Section muncul saat halaman di-scroll; timing tidak diukur, tidak terverifikasi | tidak tercatat | B |
| B12 | Efek hover (nav, tombol, kartu) | Hover | Efek hover; tidak ada tes hover yang dilakukan | tidak tercatat | B |
| B13 | Challenge reCAPTCHA di iframe form ("Select all squares with bicycles") | Tampil di iframe form | Challenge terekspos di accessibility tree; hanya dicatat, tidak diselesaikan atau diinteraksi | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader yang terlihat di load pertama maupun 2 reload; halaman langsung ke hero | tidak tercatat | X |
| X2 | Elemen video / video autoplay / player inline | — | TIDAK ada elemen video, video autoplay, tombol play pada player inline, atau durasi di listing halaman homepage, About, Contact, Evo, Virtual Care, Blog, Webinars | tidak tercatat | X |
| X3 | Halaman Pricing / harga produk / plan / tier / subscription | — | TIDAK ada harga produk, plan, tier, atau harga subscription di mana pun; tidak ada halaman/link Pricing di header/footer | tidak tercatat | X |
| X4 | Pop-up / modal selain cookie banner | — | TIDAK ada pop-up atau modal selain cookie banner yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| X5 | Link / halaman Sign in | — | Tidak ada link "Sign in" yang terlihat di header/footer; tidak ada sign-in yang dicoba | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 18 gerakan/elemen.

## 9. ALUR

### 9.1 Newsletter footer (semua halaman)

1. Isi textbox "email" [wajib].
2. Klik "Submit".
3. (Hasil submit tidak teramati — form tidak diisi saat observasi.)

### 9.2 Form kontak (contact.html)

1. (Opsional) centang checkbox "I am a patient seeking care or support."
2. Isi "First Name*", "Last Name*", "Work Email*", "Company*", "Country*", "Organization Type*".
3. Catatan pada form: "Harbor Clinic does not offer healthcare services directly… If you're experiencing a medical emergency call emergency services immediately."
4. Isi "How can we help you?*" (placeholder "e.g. get a demo, partnership request, etc.").
5. Checkbox "I consent to receive communications via email from Harbor Clinic.*" (ditampilkan tercentang).
6. "protected by reCAPTCHA".
7. Klik "Send message".
8. (Hasil submit tidak teramati — form tidak diisi saat observasi. Challenge reCAPTCHA "Select all squares with bicycles" hanya dicatat, tidak dibangun sebagai challenge yang bisa diselesaikan.)

### 9.3 Filter Blog / Webinars

1. Pilih topik dari combobox "All topics" ATAU ketik di textbox "Search for an insight".
2. Klik link "Clear" untuk mereset.
3. (Perilaku penyaringan tidak diuji saat observasi.)

### 9.4 Cookie banner (semua halaman)

1. Banner tampil di kiri bawah.
2. Klik "Reject All" atau "Accept All", atau link/tombol "Customize".
3. (Tidak ada tombol yang diklik saat observasi; dialog "Customize" tidak dibuka.)

## 10. RESPONSIF

- Observasi hanya desktop (screenshot 1919×998).
- Layout mobile/tablet: tidak tercatat — belum bisa diverifikasi, jangan ditebak.
- Replika memakai layout responsif generik (grid menyempit ke satu kolom di layar kecil) sebagai perkiraan; perilaku mobile asli tidak terverifikasi.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader (jangan dibuat).
- TIDAK ada elemen `<video>`, video autoplay, player inline, atau durasi video (thumbnail play hanya panel berlabel + tombol Play).
- TIDAK ada harga produk, plan, tier, subscription, atau halaman Pricing (angka "$" yang ada adalah hasil/pendanaan, bukan harga).
- TIDAK ada kode mata uang (mis. USD) yang ditampilkan; hanya "$".
- TIDAK ada pop-up/modal selain cookie banner.
- TIDAK ada link/halaman Sign in.
- TIDAK ada section varian A/B test 08:36–08:37 di build homepage (hanya dicatat di §7.9).
- TIDAK ada challenge reCAPTCHA yang bisa diselesaikan di build (hanya dicatat).

## 12. YANG BELUM PASTI

- Urutan persis section homepage varian 08:36–08:37 versus versi kanonis 08:42 tidak terverifikasi — kemungkinan A/B test; build memakai versi 08:42.
- Semua durasi animasi (rotasi kartu demo hero, pergeseran logo, count-up statistik, animasi globe, scroll-reveal): tidak tercatat.
- Perilaku hover: tidak tercatat (tidak ada tes hover).
- Perilaku klik tab ("Patient experience" / "Clinician experience", "Who we serve"), filter Blog/Webinars, pagination Blog, tombol play thumbnail, tombol cookie banner, menu header, dan ikon search: tidak diuji/dibuka.
- Isi panel tab di luar tab pertama, isi dialog "Customize" cookie, dan isi di balik thumbnail play: tidak terverifikasi.
- Teks misi About ("Mission") dan daftar Press About: tidak tercatat verbatim secara rinci.
- Beberapa judul kartu panjang dan disclaimer newsletter penuh terpotong di tampilan browser (mis. "Optimizing Visit Inventor[y]", "We'll connect with you to discuss creating capacit[y]").
- Beberapa gambar di halaman Evo/Virtual Care dilaporkan browser gagal load/decode di beberapa tampilan — visual persisnya tidak terverifikasi.
- Warna hex dan berat font persis: perkiraan visual, bukan nilai stylesheet.
- Layout mobile/tablet: tidak tercatat.
- Halaman/link yang TIDAK dibuka (Asynchronous Care, Live Visits, Care Services, Access & Navigation, Health Systems, Health Plans, Employers, Brokers, Veterans, Conversational AI, Managed Clinical Protocols, Clinical Network, Clinical Quality, Integrations, Security & Compliance, Resources, Case Studies, Guides, Press, Careers, overlay search, dialog "Customize" cookie, link "For members"): judul/H1/harga/form untuk itu tidak terverifikasi — di replika mengarah ke not-observed.html.
- Apa pun di balik sign-in: tidak tercatat.
- Header sticky/fixed saat scroll: tidak terverifikasi.
