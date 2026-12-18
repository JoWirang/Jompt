# SPESIFIKASI REPLIKA — Vespera 20
**Situs:** https://vespera20.example
**Proyek:** 2145 template — Batch 8, situs #40 (Landbook)
**Observasi live:** Kamis 26 Nov 2026, ~07:16–07:21 +03 , browser desktop 1919×998
**Sumber kebenaran tunggal:** `laporan inspeksi batch 8` bagian 5 (Vespera 20). Laporan inspeksi MENANG atas sumber lain bila bertentangan. Tidak ada pembelian, sign-in, atau pengisian form. Tidak ada tombol consent/cookie yang diklik.
**Build:** `index.html` memakai Varian B (terbaru) dengan catatan jujur bahwa Varian A juga terlihat. Preview tidak dibuat — atas perintah pemilik 25 Nov 2026, preview tidak lagi digenerate.

---

## 1. PENTING — DUA VARIAN HOMEPAGE TERLIHAT DALAM SATU SESI

- **Varian A — 07:17, load pertama + 2 reload:** hero "Close Contracts 90% Faster With AI That Knows Your Business".
- **Varian B — 07:19–07:20, saat kembali ke tab + reload pukul 07:20:** hero "Turn Contracts Into Business Intelligence With AIContract Management." [tertampil tanpa spasi sebelum "Contract"].
- **Tidak bisa dikonfirmasi satu versi homepage yang stabil.** Apakah ini A/B testing, personalisasi, atau update situs: **tidak terverifikasi**. Kedua varian didokumentasikan di spesifikasi ini; build memakai Varian B karena itu varian terbaru yang terlihat, dengan catatan jujur bahwa Varian A juga terlihat.

---

## 2. LOADER

**TIDAK ADA.** Tidak ada loader, preloader, layar logo, persentase, atau spinner yang terlihat di load pertama, reload 1, reload 2, atau reload terakhir. Setiap screenshot setelah loading menampilkan homepage yang sudah termuat penuh. Durasi loader: **tidak tercatat** — tidak ada loader yang bisa diukur. Build TIDAK membuat loader.

---

## 3. STRUKTUR UMUM (BERLAKU DI SEMUA HALAMAN)

### 3.1 Announcement bar
- Oranye, di atas setiap halaman yang terlihat.
- Teks: "CLM PLATFORM TOUR - BETTER CONTRACTS FASTER - WATCH ON DEMAND NOW".
- Tombol close "×" (tidak diklik — perilakunya belum terverifikasi).

### 3.2 Header
- Logo Vespera 20 (kiri).
- Menu: "Platform" (panah dropdown), "Solutions", "Company", "Resources", "Pricing".
- Tombol hitam (kanan): "Schedule a Demo" → tujuan `lets-talk.html` (di situs asli: /lets-talk).
- **Tidak ada link "Sign in" / "Log in" di header.**
- "Platform" diklik sekali; **tidak ada panel dropdown yang terbuka** di tampilan itu — isi dropdown **TIDAK terverifikasi**, jangan bangun isinya. Di replika, item menu dropdown ditampilkan sebagai label saja tanpa panel isi.

### 3.3 Cookie banner
- Kiri bawah, di setiap halaman, tidak diklik.
- Heading: "We value your privacy".
- Teks: "We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies."
- Tombol: "Customize", "Reject All", "Accept All".
- Isi dialog "Customize": **tidak dibuka, belum terverifikasi**. Tidak ada pop-up/modal lain.

### 3.4 Footer (sama di kedua varian)
- Heading: "Contract to Business Intelligence".
- Sosial: linkedin, facebook, glassdoor, youtube.
- "Use your preferred LLM to explore Vespera 20" dengan link: assistant-a, assistant-b, assistant-c, assistant-d, assistant-e.
- Kolom:
  - **SOLUTIONS — BY INDUSTRY:** Healthcare, Financial Services, Software Tech, Pharma and Biotech, Manufacturing, Energy, Business Services
  - **BY FUNCTION:** Procurement, Legal Professionals
  - **SERVICES:** Services Overview, Implementation, Support Plans, Support
  - **PLATFORM:** CLM Platform, Integration Hub, Astra, Data First Agreement
  - **COMPANY:** About Us, Careers, Partners, Awards & Recognitions, News, Pricing
  - **RESOURCES:** Webinars, Blogs, Events, Intro to CLM, Selecting a CLM, Vendor Contracts Bootcamp
  - **CUSTOMER:** Customer Stories, Vespera 20 Community, Vespera 20 Univeristy [sic], Terms, Privacy Policy, Terms & Policies Directory
- Alamat: "100 Example Way, Example City, CA 00000".
- Copyright: "2026 © Vespera 20 Inc. All Rights Reserved".

---

## 4. HOMEPAGE — VARIAN B (BUILD MEMAKAI VARIAN INI)

### 4.1 Hero — Varian B (07:19–07:20)
- H1: "Turn Contracts Into Business Intelligence With AIContract Management." (tanpa spasi sebelum "Contract", seperti tertampil).
- Subtext: "The data-first CLM and Contracts AI Platform that accelerates revenue, reduces risk, and turns contract teams into strategic business drivers."
- Tombol: "Schedule a Demo" (putih, tengah).
- Tab di bawah: "Customization", "Pre - Post- Signature" [terpilih], "Analysis".
- Gambar di bawah menampilkan "Notifications" dan "Reminder — Review Agreement — Reminder: Acme 90-day termination notice window ends June 6. — 2 min ago".

### 4.2 Hero — Varian A (07:17, DIDOKUMENTASIKAN, TIDAK DIBANGUN SEBAGAI HOMEPAGE KEDUA)
- H1: "Close Contracts 90% Faster With AI That Knows Your Business".
- Subtext: "See how our customers are closing contracts 90% faster with a data-first, AI-native CLM."
- Tombol: "Schedule a Demo".
- Di bawah: gambar dashboard produk dengan "How does Vespera 20 help your organisation?" dan tab "Customization", "Pre - Post- Signature", "Analysis".

### 4.3 Section berurutan — Varian B

1. **"Trusted by industry leaders"** — logo marquee, daftar terduplikasi: Alderpoint Bio, Northfield College, Genevra Labs, Hikari Works, Honfield Technologies, Intellis, Hopewell University, Lumio, Mitsuya Heavy Industries, Modera Bio, Rochelle Pharma, Sonora Interactive, Striper Pay, Seaford University, Twitchell Live, University of Palmetto.
2. **"INTRODUCING Vespera 20 ASTRA" / "Turn contracts into competitive advantage."** — "Astra is a contracts AI platform that helps legal and procurement teams uncover answers, apply their…" Link: "Explore Contracts AI". Tab: "Move Faster" [terpilih, 01], "Decide Smarter" [02], "Improve Continuously" [03]. Panel tab: "Move Faster from Review to Decisions" — "Stop spending time searching through contracts for answers. Ask questions, review agreements, and un…"
3. **"See the business impact of every contract."** — "Our globally recognized Contract Lifecycle Management platform is the enterprise CLMsolution that ce…" Link: "Discover Vespera 20 CLM". Tab: "Customization" [terpilih], "Pre - Post- Signature", "Analysis", "Real-time dashboards". Panel: "Customization without technical hassles" — "Vespera 20's flexible architecture lets any approved team member configure contracts, approval chains,"
4. **"Contract Lifecycle Management leaders 6 years in a row."** Link: "Read the Report". Gambar: "Analyst Quadrant Visual".
5. **"Our customers love us"** — statistik: "96% Customer Retention Rate", "99% Implementation Satisfaction", "96% Support Satisfaction". Kutipan: "The product itself is remarkably user-friendly and intuitive, making it accessible for users of all…" — Dana Whitfield, Global Contracts Operations Manager. Customer yang disebut di teks: "Meridian MedTech, a global medical technology company, made contracts searchable in one central…"
6. **"Point, Click, & Connect"** — "Vespera 20 syncs with your existing enterprise tools through the choice of over 1,000 pre-built connect…" Link: "Explore Vespera 20's integrations". Sub-heading:
   - "Universal Integrations" — "Works with CRM, ERP, database, and 1,000+ other systems."
   - "Instant Setup" — "Set up in minutes with a point-and-click interface."
   - "E-Signature Built In" — "E-signature ready with leading e-signature providers out of the box."
   - "Seamless Approvals" — "Connects to email, messaging, and other collaboration tools."
7. **"A trifecta of data, workflows, and AI"** — "The data-first agreement platform extracts actionable intelligence from every agreement driving smar…" Link: "Learn More". Sub-heading: "Trustworthy Business Intelligence", "AI on the inside™", "Autonomous Action", "Data Liberation".
8. **"Explore by industry"** — carousel, "19 / 21" ditampilkan, tombol Previous/Next slide. Tile industri terlihat: Manufacturing, Pharma & Biotech, Software & Tech, Business Services, Energy, Financial Services, Healthcare.
9. **"Learn more about Vespera 20 and the work we do"** — Link: "See All Articles". Artikel:
   - "Transforming contract review at Datavault Systems with Vespera 20 Astra" (AI / CLM / 22 SEP 2026; "Legal used to redline everything by hand. See how that changed when they brought in Vespera 20 Astra.")
   - "How Arcline Engineering scaled global contract management with AI-powered contract review" (AI / CLM / 17 SEP 2026)
   - "Before You Lead the Function, Lead Yourself: Why Purpose Is the Legal Executive's First Operating De…" (LEGAL OPS / 19 AUG 2026)
   - Masing-masing dengan "Read More".
10. **CTA penutup:** "Stop managing contracts. Start leveraging them." — "Connect with an Vespera 20 expert today to get a personalized demo of our Contract Lifecycle Management…" Tombol: "Schedule a Demo". Teks: "Trusted as a Leading CLM Provider".

### 4.4 Section yang hanya terlihat di Varian A (dari teks halaman penuhnya)
- "Leader in Analyst Quadrant for CLM" / "6 years running"
- "Contracts don't stop at signature. Your CLM shouldn't either."
- "Meet Vespera 20 Astra — your AI contract companion." (tombol "Learn More About Astra")
- Tab Astra: "Vespera 20 Astra", "Chat with Your Contracts", "Prompting", "Redline", "Conduit", "AI Studio"
- Accordion manfaat "Vespera 20's AI-native CLM": "Close contracts faster. Cut costs", "Reduce risk across contract lifecycles", "Drive revenue growth", "Customize without engineering costs"
- Grup "Included Features:": "Creation, Negotiation, and Execution", "Workflow and Automation", "Analyze, Manage, and Change", "AI on the inside™", "IT governance", "Multi-language support"
- "See How Leading Companies Use Vespera 20" (video customer-story, lihat §7)
- "AI-Native CLM that closes contracts 90% faster."

---

## 5. HALAMAN LAIN

### 5.1 Platform — /platform/contract-management-software
- Judul: "Contract Lifecycle Management (CLM) Software | Vespera 20".
- H1: "Accelerate Deals and Mitigate Risk With AI-Native CLM".
- Subtext: "Vespera 20 helps teams review agreements, compare clauses, identify risks, and track obligations faster, so your team can move contracts forward with greater confidence."
- Tombol: "Schedule a Demo".
- Fakta: "Leader in Analyst Quadrant for CLM — 6 years running", "96% CUSTOMER RETENTION RATE", "99% IMPLEMENTATION SATISFACTION".
- "Contracts don't stop at signature. Your CLM shouldn't either."
- "WHY CHOOSE Vespera 20'S CLM SOFTWARE? Built to fit your process. Designed for enterprise complexity." — End-To-End Lifecycle Control; No-Code Flexibility; Business Visibility.
- "HOW Vespera 20'S CONTRACT LIFECYCLE MANAGEMENT PLATFORM BENEFITS YOU — What better Contract Lifecycle Management actually delivers" — Reduce contract cycle times; Stop revenue leakage before it starts; Expose contract risk and value; Close compliance and obligation gaps.
- Kutipan Kai Brennan, Sr. Manager, Service Contracts and Vetting, Northgate Supply: "Vespera 20 has doubled the intake of our contracts, while cutting the amount of time it takes to complete a contract in half. We went from 5% reporting capability to 90% in just a few months."
- "8-Stage Contract Life Cycle": Request and initiation; Contract generation support; Review and negotiation; Approvals; Execution; Obligation and compliance management; Renewal or termination; Record keeping.
- Section FAQ (isi jawaban tidak tercatat — judul section saja yang terverifikasi; replika menampilkan heading FAQ dengan catatan belum terverifikasi).
- Timeline implementasi: Minggu 1–4 Initial workshop, Discovery & planning; Minggu 5–10 Iterative design and buildout; Minggu 11–12 Full build testing & validation, User Acceptance Testing; Minggu 13 Training & cutover preparation; Minggu 14 Go-live, start of hypercare. Catatan: "Timelines vary depending on complexity, integrations, and data migration requirements."
- Harga: tidak ada.

### 5.2 Pricing — /pricing
- Judul: "Vespera 20 Pricing Options - Contact Us & Get Quote".
- **Tidak ada harga, tier, atau mata uang yang ditampilkan; halaman adalah form quote "Get Pricing"** (field di §6) di atas screenshot produk, diikuti "Testimonials" (ReviewHub 4.5 (101 reviews); SoftRank 4.8 (38 ratings); "50% Less Time Spent on Contracts"; "75% Reduction in Costs"; "99% Faster Approvals"), accordion "Benefits" (empat heading yang sama seperti Varian A, §4.4), "Included Features:", "Point, Click, & Connect".
- Harga: tidak ada.

### 5.3 About — /about-us
- Judul: "Vespera 20: Learn About Our Team, Mission, & Vision Today".
- H1: "Our mission is to transform contracts from static agreements into powerful drivers of growth."
- "Why we're building Vespera 20" (ditandatangani "Rowan Ellery, CEO").
- "Our values" (carousel, 5 nilai: Support, Trust, Curiosity, Accountability, Transparency).
- "The journey so far": 2015 "Reached $10M in annual revenue"; 2020 "Growth equity investment from a growth equity firm"; 2024 "Strategic investment from a global investment firm"; 2025 "First acquisition, Clauselight."; 2026 "Launched Astra".
- "Leadership team" (15 orang): Rowan Ellery CEO; Tobin Marsh CTO; Priya Stanton CMO; Celia Moreau CFO; Dario Venn CCO; Hollis Grant CRO; Idris Calloway CPO; Maren Holt GC; Felix Arden SVP of EMEA; Bram Dussault GVP of Presales and Enablement; Lena Okafor VP of People Operations; Soren Wylde VP of Engineering; Ines Carvalho VP of AI Operations; Malcolm Reece SVP of Professional Services and Training; Tomas Rivera VP, GTM Operations.
- "Careers at Vespera 20" (link "View Careers").
- Penutup: "Stop managing contracts. Start leveraging them."
- Harga: tidak ada.

### 5.4 Let's Talk — /lets-talk
- Judul: "Let's Talk - Get a Personalized Vespera 20 Demo - Contact Us".
- Ini tujuan "Schedule a Demo"; **tidak ada halaman atau link berlabel "Contact" yang ditemukan di homepage** (pencarian "Contact" di homepage tidak ada hasil).
- H1: "Streamline contract management. Close contracts 90% faster."
- Bullet (teks terpotong dengan "…" di laporan — JANGAN dilengkapi):
  - "Pre-signature. 1-click agreements. Automate reviews, negotiations, redlines & approvals. Secure signa…"
  - "Post-signature. AI analysis of clauses, pricing, etc. Optimize strategies. Track obligations and rene…"
  - "Integrations. Connect to office suites, e-signature tools, BI dashboards, and 1,000+ more."
- Form: "Get a Demo" (field di §6).
- Statistik bawah: "↓ 90% Reduced HR Contract Workload", "↓ 30% Less Time Spent on Workflows", "↓ 75% Reduced Costs", "↓ 80% Reduced Untracked Spending", "↑ 9…" (sebagian terpotong — jangan lengkapi).
- Footer: "2026 © Vespera 20 Inc. All Rights Reserved.", "Terms of Use", "Privacy Policy".
- **Tidak ada nomor telepon atau alamat email yang ditampilkan di halaman ini.**
- Harga: tidak ada.

---

## 6. FORM (TIDAK DIISI / TIDAK DIKIRIM)

- Homepage: tidak ada form newsletter.
- Form "Get Pricing" di Pricing — field: Business email, First name, Last name, Job title, Company, Product interest (opsi: "CLM (Includes Astra)", "Astra"), Country, tombol Submit, dengan "By clicking Submit, you agree to Vespera 20's Privacy Notice."
- Form "Get a Demo" di Let's Talk — field: Business email, Product interest, First name, Last name, Job title, Company, Country, Submit, wording Privacy Notice yang sama.
- Di replika, form ditampilkan lengkap dengan field-field di atas; submit dicegah (tidak ada pengiriman nyata) dan diberi catatan bahwa form tidak dikirim saat observasi.

---

## 7. HARGA / MATA UANG

**TIDAK ADA.** Tidak ada harga, jumlah $, jumlah £, atau kode mata uang yang ditampilkan di homepage, halaman Pricing, halaman Platform, About, atau Let's Talk. Pencarian teks "$" di halaman Pricing tidak ada hasil. Halaman Pricing hanya form quote.

- Rating yang terlihat **BUKAN harga**: ReviewHub "4.5 (101 reviews)", SoftRank "4.8 (38 ratings)".
- About menyatakan "Reached $10M in annual revenue" (2015) — angka revenue perusahaan, **BUKAN harga produk**.
- Di build, kata "USD" TIDAK ditulis di mana pun.

---

## 8. VIDEO

- **Homepage Varian A:** iframe video host, "video host video player" / "Vespera 20 x Second Chance Thrift Customer Story". Saat di-scroll ke tampilan, menampilkan kontrol video host: "Pause" (ditekan), seek slider 0.66, "Current time -01:41", "Unmute" (ditekan), "Volume 0", "Settings", "Enter fullscreen". Caption terlihat: "Vespera 20 has been a godsend, quite frankly." Video tampak diputar, muted (Volume 0), saat di-scroll ke tampilan. **Durasi total TIDAK ditampilkan; hanya "-01:41" tersisa pada momen itu, jadi durasi total tidak terverifikasi — JANGAN tulis durasi total.**
- **Homepage Varian B:** elemen video Astra tercantum sebagai Video "Unable to play media." [disabled] — tidak diputar di tampilan itu. Replika: gambar diam berlabel, jangan pura-pura video bisa diputar.
- **Halaman Platform:** iframe video host dengan tombol "Play video" yang terlihat, "1.57K subscribers", "Share", "Watch on video host" — artinya tidak autoplay di tampilan yang terlihat. Tidak ada durasi yang ditampilkan.
- **Aturan replika:** JANGAN pakai tag `<video>` kosong; video video host disimulasikan sebagai panel gambar diam berlabel dengan tombol play (tanpa file video). Build ini memakai 0 elemen `<video>`.

---

## 9. ANIMASI / GERAKAN

Terlihat bergerak/berubah:
- (a) Logo marquee "Trusted by industry leaders" — logo berada di posisi berbeda di screenshot berurutan di homepage dan halaman Pricing.
- (b) Panel tab hero dan Astra/CLM berubah konten saat tab dipilih.
- (c) Carousel "Explore by industry" (21 slide, tombol Previous/Next).
- (d) Carousel nilai About (Previous/Next slide) dan photo carousel.
- Tidak ada timing scroll-reveal atau interval rotasi yang diukur. **Semua durasi: tidak tercatat.**

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Logo marquee "Trusted by industry leaders" bergeser | Otomatis / load halaman | Logo berada di posisi berbeda di screenshot berurutan di homepage dan halaman Pricing; daftar logo terduplikasi | 40 dtk per loop (data-marquee-duration=40; default class 30 dtk) | V |
| 2 | Panel tab hero berubah saat tab dipilih | Klik tab "Customization" / "Pre - Post- Signature" / "Analysis" | Konten panel di bawah hero berganti sesuai tab yang dipilih; "Pre - Post- Signature" terpilih di Varian B | in 300ms / out 300ms, easing ease; auto-advance 8 dtk (DEFAULT_DELAY 8000) | V |
| 3 | Panel tab Astra berubah saat tab dipilih | Klik tab "Move Faster" [01] / "Decide Smarter" [02] / "Improve Continuously" [03] | Panel "Move Faster from Review to Decisions" tampil saat "Move Faster" terpilih; panel berganti per tab | in 300ms / out 300ms, easing ease-out; auto-advance 8 dtk (DEFAULT_DELAY 8000) | V |
| 4 | Panel tab CLM berubah saat tab dipilih | Klik tab "Customization" / "Pre - Post- Signature" / "Analysis" / "Real-time dashboards" | Panel "Customization without technical hassles" tampil saat "Customization" terpilih; panel berganti per tab | in 200ms / out 200ms, easing ease; auto-advance 8 dtk (DEFAULT_DELAY 8000) | V |
| 5 | Carousel "Explore by industry" bergeser | Klik tombol Previous / Next | Slide berganti; penghitung menampilkan "19 / 21" dari 21 slide | tidak tercatat (config carousel library tanpa speed — default library 300ms, tidak diukur) | V |
| 6 | Carousel nilai About bergeser | Klik tombol Previous / Next | Nilai berganti di antara 5 nilai: Support, Trust, Curiosity, Accountability, Transparency | tidak tercatat | V |
| 7 | Photo carousel About bergeser | Klik tombol Previous / Next | Foto berganti; isi foto individual tidak tercatat | tidak tercatat | V |
| 8 | Video video host Second Chance Thrift tampak diputar saat di-scroll ke tampilan (Varian A) | Scroll ke tampilan | Kontrol menampilkan "Pause", seek slider 0.66, "Current time -01:41", "Volume 0" (muted); caption "Vespera 20 has been a godsend, quite frankly." | player fade-in 0,3 dtk ease, popup 0,2 dtk ease (player library); progress 1 dtk linear infinite | V |
| 9 | Elemen video Astra "Unable to play media." (Varian B) | Load halaman | Video tercantum sebagai Video "Unable to play media." [disabled]; tidak diputar; replika menampilkan gambar diam berlabel | tidak tercatat | V |
| 10 | Interval / kecepatan marquee logo | Otomatis | Seberapa cepat logo bergeser dan apakah marquee berputar otomatis terus-menerus: tidak diukur | 40 dtk per loop (data-marquee-duration=40; default class 30 dtk) | B |
| 11 | Perilaku tombol close "×" announcement bar | Klik "×" | Tombol close terlihat tapi tidak diklik; apakah bar tertutup dan apakah tetap tertutup: belum terverifikasi | tidak tercatat | B |
| 12 | Isi dialog cookie "Customize" | Klik "Customize" | Dialog tidak dibuka; isi dan perilakunya belum terverifikasi | tidak tercatat | B |
| 13 | Panel dropdown header (Platform, Solutions, Company, Resources) | Klik / hover menu | "Platform" diklik sekali dan tidak ada panel yang terbuka; isi dan perilaku dropdown belum terverifikasi | tidak tercatat | B |
| 14 | Animasi scroll-reveal (timing) | Scroll, saat masuk viewport | Tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 15 | Video Second Chance Thrift: autoplay saat load vs hanya saat scroll; durasi total | Load / scroll halaman | Hanya "-01:41" tersisa yang terlihat di satu momen; durasi total tidak terverifikasi; apakah video autoplay saat load atau hanya saat di-scroll ke tampilan tidak terverifikasi | tidak tercatat | B |
| 16 | Loader / preloader | — | Tidak ada loader di load pertama, reload 1, reload 2, maupun reload terakhir | tidak tercatat | X |
| 17 | Form newsletter di homepage | — | Tidak ada form newsletter di homepage | tidak tercatat | X |
| 18 | Link "Sign in" / "Log in" di header | — | Tidak ada link "Sign in" / "Log in" yang terlihat di header | tidak tercatat | X |
| 19 | Harga / tier / mata uang produk | — | Tidak ada harga, tier, atau mata uang yang ditampilkan di homepage, Pricing, Platform, About, atau Let's Talk | tidak tercatat | X |

Terdokumentasi: 9 gerakan. Belum teramati: 6 gerakan/elemen. Tidak ada di situs: 4 elemen.

---

## 10. ALUR

- Announcement bar (atas) → header → hero (Varian B) → "Trusted by industry leaders" → Astra → CLM impact → analyst → customers → integrations → trifecta → industry carousel → articles → CTA → footer.
- "Schedule a Demo" (header / hero / CTA) → Let's Talk (form "Get a Demo").
- "Pricing" (header / footer) → Pricing (form "Get Pricing"; tanpa harga).
- "Platform" / "CLM Platform" → Platform (contract-management-software).
- "About Us" → About.
- "Explore Contracts AI" / "Discover Vespera 20 CLM" / "Learn More" / "Explore Vespera 20's integrations" / "Read the Report" / "See All Articles" / "Read More": teks link terverifikasi, tujuan pastinya tidak tercatat penuh — replika mengarahkan ke halaman replika yang sesuai (Platform / About / Pricing / Let's Talk) atau menandai sebagai placeholder jujur bila tidak ada halaman tujuan yang terverifikasi.
- Tidak ada alur keranjang, checkout, atau sign-in: tidak ada harga dan tidak ada sign-in.

---

## 11. RESPONSIF

- Observasi hanya desktop (1919×998).
- Layout mobile, layout tablet, dan perilaku responsif apa pun: **tidak terverifikasi** — tidak ditebak.

---

## 12. CATATAN ANOMALI JUJUR (§12)

1. **Dua varian hero dalam satu sesi.** Varian A terlihat 07:17 (load pertama + 2 reload); Varian B terlihat 07:19–07:20 (kembali ke tab + reload 07:20). Tidak bisa dikonfirmasi mana yang stabil; apakah ini A/B testing, personalisasi, atau update situs tidak terverifikasi. Build memakai Varian B (terbaru) dengan catatan jujur; Varian A didokumentasikan penuh di §4.2 dan §4.4.
2. **H1 Varian B tertampil tanpa spasi:** "Turn Contracts Into Business Intelligence With AIContract Management." — dipertahankan apa adanya, bukan diperbaiki.
3. **Isi dropdown header tidak terverifikasi.** "Platform" diklik sekali; tidak ada panel yang terbuka. Replika tidak membangun isi dropdown.
4. **Durasi total video Second Chance Thrift tidak terverifikasi.** Hanya "-01:41" tersisa yang terlihat; jangan tulis durasi total. Apakah video autoplay saat load atau hanya saat scroll juga tidak terverifikasi.
5. **Video Astra Varian B tidak diputar sama sekali.** Tampil "Unable to play media." [disabled]; replika sebagai gambar diam berlabel.
6. **Durasi animasi/rotasi, scroll-reveal, interval auto-rotation carousel tidak tercatat.** Semua durasi di §8A ditulis "tidak tercatat" — tidak ada angka yang dikarang.
7. **Teks terpotong dengan "…" tidak dilengkapi.** Termasuk subtext Astra, panel CLM, kutipan Dana Whitfield, teks Meridian MedTech, teks "Point, Click, & Connect", teks trifecta, bullet Pre/Post-signature di Let's Talk, dan statistik "↑ 9…" di Let's Talk.
8. **Ejaan [sic] dipertahankan:** "Vespera 20 Univeristy", "CLMsolution" (dalam kutipan "enterprise CLMsolution that ce…").
9. **Harga/plan/tier di balik form "Get Pricing" tidak ditampilkan** dan form tidak dikirim. Rating G2/SoftRank bukan harga; "$10M in annual revenue" (2015) adalah revenue perusahaan, bukan harga produk.
10. **Isi dialog cookie "Customize" tidak dibuka** (tidak ada kontrol consent yang diklik).
11. **Layout mobile/tablet/sign-in tidak dicek.** Tidak ada sign-in yang dicoba.
12. **FAQ Platform:** section FAQ terverifikasi ada, tetapi isi jawaban tidak tercatat — replika hanya menampilkan heading dengan catatan belum terverifikasi.
13. **Preview tidak dibuat** — atas perintah pemilik 25 Nov 2026, preview tidak lagi digenerate.
