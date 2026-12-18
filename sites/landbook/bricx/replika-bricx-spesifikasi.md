# SPESIFIKASI REPLIKA — ClearLedger 45

- URL: https://clearledger45.example
- Jenis situs: Studio desain untuk AI SaaS yang berkembang cepat (ClearLedger 45)
- Nomor: #55, batch 11, proyek 2145 template
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch11-2026-11-26.md`, bagian "## ClearLedger 45" plus "Catatan penutup"
- Tanggal observasi: Kamis 26 Nov 2026, ~07:59–08:10 +03 (Asia/Riyadh), browser desktop, observasi live oleh Agot
- Tidak ada pembelian, sign-in, atau pengisian form. Tidak ada tombol consent/cookie yang diklik.
- Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.

## 1. Ringkasan

ClearLedger 45 adalah studio desain untuk perusahaan B2B dan AI SaaS yang didanai venture. Homepage menawarkan uji coba gratis 3 hari ("Hire the award-winning design studio free for 3 days") dengan form email kerja. Situs ini menonjolkan rating Clutch, daftar klien (Writesonic, Sybill, Hobbes, Digit, CAMB.AI, Billdr, LTV.ai, Sarj, Gigamind, Kearney), 19 testimoni bernama, tim ("The humans behind the cursor"), FAQ 9 pertanyaan, dan game brick-breaker di footer (iframe, bukan video). Tidak ada halaman Pricing, Product/Platform, atau Contact mandiri — rute kontak adalah /strategy-call ("Book a call"). Tidak ada loader, tidak ada cookie banner, tidak ada video.

## 2. Struktur situs

- Homepage: `/` (index.html)
- Services: `/services` (services.html)
- About: `/about` (about.html)
- Blog: `/blogs` (blog.html)
- Case Studies: `/case-studies` (case-studies.html)
- Careers: `/careers` (careers.html)
- Book a Call: `/strategy-call` (strategy-call.html)
- Tidak ada halaman Pricing, Product/Platform, atau Contact mandiri yang tertaut di header atau footer. "FAQ" mengarah ke `/#faq`.

## 3. Header (semua halaman)

- Nav kiri: "Portfolio New", "Services" (tombol collapsed), "Careers"
- Tengah: ikon menu "ClearLedger 45 home" (link ke homepage). Tidak ada teks wordmark "ClearLedger 45" yang terlihat di header selain ikon/link tengah.
- Nav kanan: "Chat on WhatsApp", "Book a call"
- Menu header "Services" collapsed dan TIDAK dibuka saat observasi — isinya tidak tercatat, jangan dikarang. Di replika, tombol "Services" hanya menampilkan label dan tidak membuka menu apa pun; halaman services.html dapat dibuka lewat link footer "All Services".

## 4. Homepage (`/`)

- Judul halaman: "ClearLedger 45 | ClearLedger 45"
- H1: "Hire the award-winning design studio free for 3 days"
- Subtext hero: TIDAK ADA yang terlihat — tidak ada paragraf deskriptif di bawah H1 yang teramati.
- Di bawah H1: field "Work email" (placeholder "Enter work email") dan tombol "Start 3-Day Free Trial", jam live "SAN FRANCISCO" / "DELHI", dan teks "Trusted by SF's top AI & SaaS companies".
- Badge hero (berputar di capture berurutan): "Top UX Company 2026 by Clutch." / "Top Enterprise UX Company 2026 by Clutch." / "Top UX Strategy Company 2026 by Clutch."

### 4.1 Logo client trusted-by

"Writesonic (YC S21)", "Sybill", "Hobbes", "Digit", "CAMB.AI", "Billdr", "LTV.ai", "Sarj", "Gigamind (YC S26)", "Kearney", "And many more". Tombol logo client ditandai membuka dialog (`haspopup=dialog`) tapi TIDAK dibuka — isi dialog tidak terverifikasi.

### 4.2 "Impeccable taste for ambitious brands"

- Teks: "From YC-backed startups like Writesonic and Gigamind to Kearney, 50+ venture-backed teams have shipped with us"
- Link case: "View Hobbes case study" ("Agent-Led Demos"), "View Digit case study" ("AI-First ERP"), "View Thrust case study" ("Web3 Social Platform"), "View Camb AI case study" ("AI Localisation Infra").

### 4.3 "The full-stack partner for all creative needs"

- Teks: "Five disciplines, one team, and a 5.0 Clutch rating from 25+ happy clients"
- Link: "Explore all services"
- Accordion: "(01) Product Design", "(02) Web Design", "(03) Brand Design", "(04) Motion & Videos" ("Motion that explains what a paragraph can't: product demos, launch films, and the small interface mo…" — terpotong di tampilan; item: "Product demos and explainer videos", "Launch and campaign films", "3D renders and motion graphics", "UI micro-interactions and transitions", "Social cutdowns and ad variants"), "(05) Engineering". Perilaku buka/tutup accordion TIDAK diuji — lihat §8A B1.

### 4.4 "Don't Take Our Word. Take Theirs."

- Carousel testimoni dengan tombol "Previous testimonial" / "Next testimonial".
- 19 reviewer bernama terlihat, antara lain: "Mehak Aggarwal, Founder @clearledger45", "Samanyou Garg, CEO @clearledger45", "Chirag Kulkarni, CEO @clearledger45". Nama reviewer lain tidak tercatat — jangan dikarang; replika menampilkan ketiga nama yang terverifikasi plus catatan jujur bahwa daftar lengkap tidak tercatat.

### 4.5 CTA trial

- "Three days, with the #1 rated team."
- "Zero risk. Real design work delivered before you commit to anything."
- Field "Work email" + tombol "Start 3-Day Free Trial".

### 4.6 "The humans behind the cursor"

- Teks: "Most design agencies get in the way - slow timelines, account managers, decks full of jargon, and a…" (terpotong di tampilan).
- Tombol: "Show Siddharth", "Show Divij", "Show Rajdeep", "Show Lakshay", "Show Shubham", "Show Aishwarya", "Show Deeksha", "Show Tanmay", "Show Suvineet", "Show Vamsi", "Show Navaneeth", "Show Priyanshu".
- Efek klik tombol-tombol ini TIDAK diuji — lihat §8A B3.
- Link: "Book a call", "Talk to Founder".

### 4.7 FAQ — "All your Questions, Answered."

- Subtext: "Need help?" / "Try us free for 3 days, before you commit to anything."
- 9 tombol FAQ; yang pertama mengembang saat observasi:
  1. "Who qualifies for the free 3-day trial?" — "The trial is for funded teams: you raised in the last 12 months or have a budget of $20K or more, you want to start within 30 days, and the person who signs off joins the call. In 3 working days we design your homepage hero and page structure, or 1-2 key product screens, in your brand. Not quite there yet? Book anyway. We'll talk it through and recommend the best next step for you."
  2. "Why should I choose ClearLedger 45 over traditional design agencies?"
  3. "How is ClearLedger 45 different from hiring an in-house designer?"
  4. "How long does it take to see results?"
  5. "What services does ClearLedger 45 offer?"
  6. "Do you have experience in my industry?"
  7. "Will I be locked into a long-term contract?"
  8. "How do you ensure collaboration with our team?"
  9. "How do I know if ClearLedger 45 is the right fit for me?"
- Jawaban pertanyaan 2–9 TIDAK dibuka — replika menampilkan catatan jujur, bukan jawaban karangan.

### 4.8 "Our Work" / "Work Samples"

- Heading saja; isi itemnya TIDAK dibaca dalam bentuk teks saat observasi. Replika menampilkan heading plus placeholder jujur "[Placeholder: work samples — content not readable as text during observation]".

## 5. Footer (semua halaman)

- "ClearLedger 45" / "Award-winning design studio for venture-backed AI startups"
- Kolom "Build": "Website design", "Product design", "Brand identity", "Launch video", "Frontend engineering"
- Kolom "Optimize": "Website redesign", "Product redesign", "UX audit", "AI MVP design"
- Kolom "Scale": "Webflow development", "Framer development", "Custom development", "Design team extension", "Design system"
- Kolom "Resources": "Blogs", "Top UX Agencies", "All Services", "Case Studies"
- Kolom "Company": "FAQ", "About ClearLedger 45", "Investors", "Careers", "Privacy Policy", "Refund Policy", "Terms & Conditions"
- Kolom "Agency guides": "SaaS website design agencies", "Product design agencies", "UX design agencies", "Branding agencies for startups", "Design system agencies", "UX audit agencies", "Motion graphics studios"
- Kolom "Contact": "Book a Call", "X", "Dribbble", "LinkedIn"
- Kolom "Ask AI about ClearLedger 45": "Ask ChatGPT about ClearLedger 45", "Ask Claude about ClearLedger 45", "Ask Google AI Mode about ClearLedger 45", "Ask Grok about ClearLedger 45", "Ask Perplexity about ClearLedger 45"
- Badge Clutch: "Clutch 1000, 2025", "Clutch: Top User Experience Company, 2026", "Clutch: Top UX Strategy Company, 2026", "Clutch: Top User Experience Company, Enterprise, 2026"
- Tombol: "Play the ClearLedger 45 brick-breaker game" (game adalah iframe, bukan video; tombol TIDAK dimainkan saat observasi)
- Wordmark raksasa: "ClearLedger 45"
- TIDAK ADA baris copyright yang terlihat — jangan tambahkan copyright yang dikarang.

## 6. Halaman lain

### 6.1 Services — /services

- Judul: "ClearLedger 45 | Design and Engineering Services for B2B SaaS"
- H1: "Design and engineering services for B2B SaaS"
- "Fourteen capabilities, one senior team behind them." / "The same designers and engineers run all of it, on one retainer."
- Kemampuan (01)–(14): "Website design", "Product design", "Brand identity", "Launch video", "Frontend engineering", "Website redesign", "Product redesign", "UX audit", "AI MVP design", "Webflow development", "Framer development", "Custom development", "Design team extension", "Design system" — masing-masing dengan daftar "WHAT WE DELIVER" berisi 5 item dan pasangan "Work email" / "Start 3-Day Free Trial". Isi daftar "WHAT WE DELIVER" per kemampuan TIDAK tercatat penuh — replika menampilkan label jujur, bukan daftar karangan.
- Statistik: "4.9 /5 Client Ratings", "99.7% Client Satisfaction", "30+ Industries", "50+ Projects".
- Tabel engagement (tanpa harga): Design Sprint "2 to 3 weeks", Embedded team "Rolling, monthly", Project build "8 to 16 weeks" — kolom "Typical length", "Who you get", "Commitment", "What is included". Isi kolom selain "Typical length" TIDAK tercatat penuh.
- Tidak ada harga (tidak ada "$" yang ditemukan dalam pencarian teks di halaman ini).

### 6.2 About — /about

- Judul: "ClearLedger 45 | Company Facts, Pricing and Reviews at a Glance"
- H1: "ClearLedger 45 at a glance"
- "ClearLedger 45 is a design studio for venture-backed B2B and AI SaaS companies. It designs and builds websites, brands and products, and because design engineering is in-house, the team ships what it designs. Projects start at $25,000."
- Fakta: "5.0 Clutch rating, 32 reviews", "$25,000 Projects start at", "50+ Websites shipped in two years", "2023 Founded", "10 to 49 People on the team", "Dubai, Delhi Where the team works"
- Founder: "Divij Rakhra Co-Founder & CMO", "Siddharth Vij Co-Founder & Design Lead"
- "Last updated Nov 13, 2026"
- Badan hukum: "ClearLedger 45 (ClearLedger 45 Labs), legal entity Creativenectar Digital Pvt Ltd"
- "Recognition Fall 2026 Clutch Global winner, Webflow Certified Partner, Framer Expert"
- Kontak: "hello@clearledger45.example"
- Section: "Clients", "Case studies", "Key facts", "What ClearLedger 45 does", "Pricing and engagement models", "Process and timelines" (mis. "Landing page 2 to 3 weeks", "Full website, design and build 5 to 6 weeks", "Full product redesign 8 to 16 weeks"), "Reviews and recognition", "Team and locations".
- Model engagement (tanpa harga): "Fixed-scope project", "Monthly retainer", "Embedded team", "Paid pilot sprint".
- "Not a fit for: non-software businesses and budgets under $25,000."
- Tidak ada form kecuali email trial yang berulang.

### 6.3 Blog — /blogs

- Judul: "ClearLedger 45 | Blog"
- H1: "SaaS UX Design Blog" (ditampilkan sebagai "SaaSUX Design Blog" di teks DOM)
- Carousel "Featured Blogs": "ClearLedger 45 Named a Fall 2026 Clutch Global Winner in UX Strategy and User Experience" (Siddharth Vij, 12 Nov 2026, 3 min read), "Eleken Review (2026): Pricing, Plans, Pros, Cons and Who It's For", "10 AI UX Patterns From Shipped B2B AI Products (2026)". Tombol carousel: "Previous featured blog" / "Next featured blog".
- Filter: "All", "Product Design", "Website Design", "Insights", "Practices", "Resource"
- Searchbox: "Search for blogs"
- Post lain: "Framer vs Webflow in 2026: Which Should a SaaS Company Build On?", "Website Design RFP Template for SaaS Companies (2026)", "How Much Does Branding Cost for a SaaS Startup? (2026)", "7 Best Ramotion Alternatives for B2B SaaS Teams (2026)", "Clay Global Review (2026): Pricing, Clients and Clutch Reviews", "Metalab Review (2026): What the Design Agency Costs, Who It Works With, and Is It Worth It".
- Pagination: "1"–"5 … 23 24 Next page".
- Tidak ada harga ClearLedger 45.

### 6.4 Case Studies — /case-studies

- Judul: "ClearLedger 45 | Case Studies"
- H1: "UX Case Studies With Craft, Taste, and Detail"
- 8 studi:
  1. "Building Billdr's brand and AI-first website for contractors" (Brand Design, Website Design)
  2. "Building the product UX behind Hobbes AI demos" (AI, Product Design)
  3. "Branding and building Thrust's gamified Web3 MVP" (Brand Design, Web3)
  4. "Rebranding Camb.ai across brand, product, and website" (Brand Design)
  5. "Giving Digit a brand and website worth trusting" (Website Design, AI)
  6. "Rebranding Hobbes AI and rebuilding its website" (AI, Website Design)
  7. "Designing the product UX behind Sybill's AI sales assistant" (AI, Product Design)
  8. "Designing Writesonic's AI search visibility platform" (Product Design, AI)
- Tidak ada harga. Halaman detail case-study TIDAK dibuka.

### 6.5 Careers — /careers

- Judul: "ClearLedger 45 | Careers"
- H1: "Join our team Careers at ClearLedger 45"
- "A small, senior team designing and shipping products for funded B2B and AI SaaS companies. No layers…"
- "Open roles, all remote." — 6 role: "Head of Design Design Remote", "Senior Product Designer Design Remote", "Brand Designer Design Remote", "3D Motion Designer Design Remote", "Head of Social Marketing Remote", "Off-Page SEO Strategist Marketing Remote".
- "Do not see your role? Send the one project you are proudest of, and the part of it you would do diff…" via "hello@clearledger45.example".
- Perks: "Remote, genuinely", "Senior-only team", "Real ownership", "No timesheets", "Learning budget", "Flexible hours", "Team meetup", "Work that compounds".
- Tidak ada gaji, tidak ada field form.

### 6.6 Book a Call — /strategy-call

- Judul: "ClearLedger 45 | Book a Call"
- H1: "See what an award-winning SaaS design team can do for you in 3 days" (spasi DOM "3days")
- "Planning a redesign? ClearLedger 45 shows you in 3 days what most agencies take a month to deliver."
- "We're a fit if:" — "Your brand still describes the company you were a year ago", "You need great work for a raise or launch in weeks, not months", "Your brand doesn't make investors or enterprise buyers take you seriously".
- "What happens after you book": "1 Book your call — Fill the form and pick a 30-minute slot that suits you.", "2 Meet a founder", "3 Get your 3-day trial", "4 Go live — Love what you see and your project goes live in 4-6 weeks."
- FAQ termasuk: "Is the 3-day trial for everyone?", "What do I get in the 3-day trial?", "What does a project cost?", "How fast is it?", "Do you build it too?", "How do revisions work?", "Who will actually work on my project?", "What if I don't like the trial?" — jawaban TIDAK dibaca (termasuk "What does a project cost?").
- Form "Apply for the trial": field "Name" (placeholder "John"), "Work email" ("hello@clearledger45.example"), "Tell us about your project" ("What you want to redesign, and by when"), "How did you find us?" (dropdown), tombol "Proceed to call booking", catatan "Takes 30 seconds to fill. Pick a time with the founder next."
- Tidak ada jumlah harga yang dibaca di halaman ini.

## 7. Harga / mata uang

TIDAK ada daftar harga, plan, atau tier dengan harga yang terlihat di homepage atau halaman Services, dan tidak ada halaman Pricing mandiri yang tertaut di header atau footer. Hanya angka uang ini yang terlihat:

- FAQ homepage: "$20K" (syarat budget kelayakan trial, bukan harga).
- About: "$25,000" — "Projects start at $25,000" / "Minimum project $25,000"; "Not a fit for: non-software businesses and budgets under $25,000."
- Services: tidak ada "$" yang ditemukan dalam pencarian teks.
- Tidak ada gaji/harga di Careers, Blog, atau Case Studies.
- Mata uang: hanya simbol "$" yang terlihat; tidak ada kode mata uang yang dinyatakan — kode mata uang: tidak tercatat.
- JANGAN karang harga, plan, atau tier apa pun.

### 7.1 Angka Clutch yang berbeda antar halaman — catat apa adanya, jangan samakan

| Halaman | Angka Clutch seperti terlihat |
|---|---|
| Homepage | "5.0 Clutch rating from 25+ happy clients" |
| Services | "4.9 /5 Client Ratings" / "30+ verified reviews on Clutch." |
| About | "5.0 from 32 verified reviews" |

## 8. Video

TIDAK ada elemen video, tombol play untuk video, autoplay, atau durasi video yang terlihat di halaman mana pun yang dibuka. Daftar DOM halaman hanya menunjukkan gambar dan iframe "data" (game brick-breaker), tanpa elemen `<video>`. Hanya kata-kata yang terlihat: "Motion & Videos", "Launch video", "Product launch video", "Product demos and explainer videos". "Click to Play" di tampilan teks Services merujuk ke tombol game brick-breaker, bukan video. Replika: 0 tag `<video>` di semua halaman; game brick-breaker hanya tombol berlabel jujur.

## 9. Loader, cookie banner, pop-up, modal, form

- Loader: TIDAK ADA loader/preloader yang terlihat di load pertama maupun kedua reload. Di setiap kasus halaman yang tertangkap langsung menampilkan hero. Catatan jujur: screenshot diambil setelah loading, jadi loader yang sangat singkat sebelum capture tidak bisa dikesampingkan. Beberapa halaman (Services, About, Blog, Case Studies) pertama tertangkap sebagian besar putih kosong lalu ter-render di pengamatan ulang; perilaku loading/fade itu teramati tapi durasinya tidak tercatat. Replika TIDAK membangun loader.
- Cookie banner: TIDAK ADA cookie banner, pop-up, atau modal yang terlihat di homepage (load pertama + 2 reload), Services, About, Blog, Case Studies, Careers, atau halaman Book a Call; pencarian teks "cookie" di homepage tidak menghasilkan apa pun, dan tidak ada tombol cookie/consent yang diklik. Replika TIDAK membuat cookie banner.
- Tombol logo client ditandai membuka dialog (`haspopup=dialog`) tapi tidak dibuka — isi modal apa pun tidak terverifikasi.
- Form yang terlihat (tidak ada yang diisi): Homepage / Services / Case Studies / About — textbox "Work email" berulang (placeholder "Enter work email") + tombol "Start 3-Day Free Trial". Blog — searchbox "Search for blogs" saja. Careers — tidak ada field form yang terlihat; aplikasi spekulatif via "hello@clearledger45.example". Book a Call — form "Apply for the trial" (lihat §6.6).

## 10. KOMPONEN & INTERAKSI

### §8A — Gerakan individual

Ringkasan §8A: Total: 26 gerakan. Terverifikasi (V): 6 gerakan. Belum teramati (B): 12 gerakan/elemen. Tidak ada di situs (X): 8 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Jam live "SAN FRANCISCO" / "DELHI" | Waktu berlalu | Detik jam berubah antar capture (mis. "SAN FRANCISCO[21:00:55]" / "DELHI[10:30:55]") — jam live nyata | tidak tercatat | V |
| V2 | Badge Clutch hero berputar antar award | Load halaman berurutan | Badge menampilkan award berbeda di load berurutan: "Top UX Company 2026" / "Top Enterprise UX Company 2026" / "Top UX Strategy Company 2026" (oleh Clutch) | tidak tercatat | V |
| V3 | Carousel testimoni "Don't Take Our Word. Take Theirs." | Klik "Previous testimonial" / "Next testimonial" | Testimoni berganti; 19 reviewer bernama terlihat | tidak tercatat | V |
| V4 | Carousel "Featured Blogs" | Klik "Previous featured blog" / "Next featured blog" | Blog unggulan berganti | tidak tercatat | V |
| V5 | Halaman pertama tertangkap putih kosong lalu ter-render | Load halaman / scroll | Services, About, Blog, Case Studies pertama tertangkap sebagian besar putih kosong lalu ter-render di pengamatan ulang | 900ms cubic-bezier(.22,1,.36,1) (page-enter) | V |
| V6 | FAQ homepage item pertama mengembang | Load halaman | Pertanyaan "Who qualifies for the free 3-day trial?" tampil mengembang dengan jawaban penuh | 200ms ease-out (accordion-down/up, CSS) | V |
| B1 | Accordion layanan "(01) Product Design"–"(05) Engineering" | Klik accordion | Item mengembang/menutup; perilaku buka/tutup tidak diuji | 200ms ease-out (accordion-down/up, CSS) | B |
| B2 | FAQ homepage pertanyaan 2–9 | Klik pertanyaan | Jawaban tampil; jawaban tidak dibuka saat observasi | 200ms ease-out (accordion-down/up, CSS) | B |
| B3 | Tombol "Show Siddharth" dst. (12 tombol tim) | Klik tombol | Anggota tim ditampilkan; efek klik tidak diuji | tidak tercatat | B |
| B4 | Dialog logo client (haspopup=dialog) | Klik logo client | Dialog terbuka; isi dialog tidak dibuka saat observasi | 150ms ease (enter/exit, CSS) | B |
| B5 | Game brick-breaker | Klik "Play the ClearLedger 45 brick-breaker game" | Game (iframe) dimainkan; tombol tidak dimainkan saat observasi | tidak tercatat | B |
| B6 | Hover state (nav, tombol, kartu) | Hover | Efek hover; tidak diukur | tidak tercatat | B |
| B7 | Scroll-reveal section/gambar | Scroll | Section/gambar ter-render saat scroll / setelah jeda singkat; timing tidak diukur | 1100ms cubic-bezier(.33,1,.68,1) (reveal-card-in); 800ms (reveal-item-in) | B |
| B8 | Interval rotasi badge Clutch hero | Waktu berlalu | Badge berputar; interval rotasi tidak diukur | tidak tercatat | B |
| B9 | Submit form trial ("Work email" / "Apply for the trial") | Submit form | Form terkirim / langkah berikut; form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B10 | Filter dan search Blog | Klik filter / ketik searchbox | Daftar post tersaring; perilaku tidak diuji | tidak tercatat | B |
| B11 | Isi section "Work Samples" | Scroll | Item work tampil; isi tidak terbaca dalam bentuk teks saat observasi | tidak tercatat | B |
| B12 | Menu header "Services" (collapsed) | Klik tombol "Services" | Menu terbuka; menu tidak dibuka saat observasi | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader yang terlihat di load pertama maupun reload | tidak tercatat | X |
| X2 | Cookie banner / consent | — | Tidak ada cookie banner yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| X3 | Elemen video / autoplay video | — | Tidak ada elemen video, tombol play video, atau autoplay di halaman mana pun | tidak tercatat | X |
| X4 | Marquee / teks berjalan | — | Tidak ada marquee yang terkonfirmasi | tidak tercatat | X |
| X5 | Halaman Pricing mandiri | — | Tidak ada halaman Pricing yang tertaut di header atau footer | tidak tercatat | X |
| X6 | Halaman Product / Platform mandiri | — | Tidak ada halaman Product/Platform mandiri | tidak tercatat | X |
| X7 | Halaman Contact mandiri | — | Tidak ada halaman Contact mandiri; rute kontak adalah /strategy-call | tidak tercatat | X |
| X8 | Baris copyright di footer | — | Tidak ada baris copyright yang terlihat di footer | tidak tercatat | X |

Catatan: V = terverifikasi, B = belum teramati, X = tidak ada di situs. Semua durasi "tidak tercatat" karena tidak ada durasi animasi yang diukur saat observasi. Durasi yang terisi di tabel berasal dari inspeksi terminal 27 Nov 2026 (nilai CSS terukur); sel yang masih "tidak tercatat" berarti nilainya tidak ada di CSS/HTML mentah.

## 11. Desain visual (seperti teramati)

- Layout desktop; layout mobile tidak tercatat (hanya desktop).
- Wordmark raksasa "ClearLedger 45" di footer.
- Beberapa gambar dilaporkan browser sebagai "unavailable/pending" di capture individual meskipun screenshot menunjukkan gambar ter-render — status loading per gambar tidak ditegaskan.
- Tidak ada warna, font, atau ukuran persis yang tercatat dalam laporan — replika memakai tampilan bersih minimal (putih dominan, teks gelap) sebagai pilihan replika yang diungkap, bukan klaim observasi.

## 12. Anomali & hal yang tidak terverifikasi

1. Angka Clutch berbeda antar halaman (homepage 5.0 dari 25+ klien; Services 4.9/5 dari 30+ review; About 5.0 dari 32 review) — ditulis masing-masing apa adanya, jangan samakan.
2. Badge Clutch hero berputar antar award di load berurutan; interval rotasi tidak tercatat.
3. Jam live SAN FRANCISCO/DELHI yang detiknya berubah — replika sebagai jam live nyata.
4. Beberapa halaman pertama tertangkap putih kosong lalu ter-render; durasi fade tidak tercatat; TIDAK ada loader yang dibangun.
5. TIDAK ada cookie banner yang terlihat — jangan buat.
6. TIDAK ada daftar harga (hanya "Projects start at $25,000" di About dan syarat budget "$20K" di FAQ trial) — jangan karang harga.
7. TIDAK ada video sama sekali; game brick-breaker adalah iframe, bukan video; tombol "Play the ClearLedger 45 brick-breaker game" tidak dimainkan — replika sebagai tombol berlabel jujur.
8. TIDAK ada halaman Pricing/Product/Contact mandiri — rute kontak adalah /strategy-call; "FAQ" mengarah ke /#faq.
9. Menu header "Services" collapsed dan tidak dibuka — jangan karang isinya.
10. Section "Work Samples" isinya tidak terbaca dalam bentuk teks — placeholder jujur.
11. Footer tanpa baris copyright yang terlihat — jangan tambahkan copyright yang dikarang.
12. Tidak dibuka: halaman detail case-study, blog-post, dan layanan individual; halaman agency-guide; "Investors", "Privacy Policy", "Refund Policy", "Terms & Conditions", "Top UX Agencies"; dialog logo client; game brick-breaker; tujuan link WhatsApp.
13. Teks terpotong: beberapa jawaban FAQ, deskripsi layanan, dan paragraf About terpotong di teks halaman seperti ditampilkan (ditandai "…" di laporan); teks penuh jawaban FAQ yang tertutup di homepage dan di /strategy-call (termasuk "What does a project cost?") tidak dibaca.
14. Tidak ada subtext hero yang terlihat di bawah H1 homepage.
15. Hanya 3 dari 19 nama reviewer testimoni yang tercatat — nama lain tidak dikarang.
16. Isi daftar "WHAT WE DELIVER" per kemampuan di Services dan isi kolom tabel engagement selain "Typical length" tidak tercatat penuh — replika menampilkan label jujur.
17. Layout mobile tidak tercatat; apa pun di balik sign-in tidak tercatat — tidak ada link atau form sign-in yang terlihat.
18. Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
