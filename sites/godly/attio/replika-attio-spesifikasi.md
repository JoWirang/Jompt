# Spesifikasi Replika — Northstack Collective

- URL situs: https://northstackcollective.example
- JENIS SITUS: SaaS / CRM (company profile / landing page multi-halaman)
- Tanggal observasi: Kamis 26 Nov 2026, 09:04–09:10 Asia/Riyadh (desktop, Environment 1)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch15-2026-11-26.md` (bagian Northstack Collective, Godly #72)
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Northstack Collective
- URL: https://northstackcollective.example
- Jenis situs: SaaS / CRM — landing page multi-halaman (homepage + Pricing, About, Blog, Careers, halaman produk Ask Northstack Collective, halaman 404).
- Judul homepage: "Northstack Collective: The CRM for agentic revenue"
- Tagline/posisi: "The CRM for agentic revenue". Hero H1: "Welcome to agentic revenue."
- Tanggal observasi: 26 Nov 2026. Tidak ada sign-in, pembelian, pengiriman form, atau klik tombol cookie/consent selama observasi.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman yang dibuka dan diamati:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://northstackcollective.example | — |
| Pricing | https://northstackcollective.example | Header nav "Pricing" |
| About | https://northstackcollective.example | Footer "Company" → "About" |
| Blog | https://northstackcollective.example | Footer / navigasi (tercatat dibuka) |
| Careers | https://northstackcollective.example | Footer "Company" → "Careers" |
| Ask Northstack Collective (produk) | https://northstackcollective.example | Menu "Platform" |
| Contact (404) | https://northstackcollective.example | Diketik langsung — "Page not found" |
| Platform (404) | https://northstackcollective.example | Diketik langsung — "Page not found" |

Halaman utama untuk ditiru dulu: homepage + Pricing + About + Blog + Careers + Ask Northstack Collective + halaman 404 (dipakai untuk /contact dan /platform).

Halaman di balik login: apa pun di balik "Sign in" tidak dibuka dan tidak terverifikasi. "Talk to sales" tidak dibuka.

## 3. PALET WARNA

Perkiraan visual dari observasi (bukan nilai dari stylesheet):

- Latar utama: putih (#ffffff, perkiraan visual).
- Teks utama: hitam / nyaris hitam (#111111, perkiraan visual).
- Teks sekunder: abu-abu gelap (#555555–#6b7280, perkiraan visual).
- Garis pemisah / garis vertikal samar di hero: abu-abu sangat muda (#eeeeee, perkiraan visual).
- Tombol utama: gelap (hitam, perkiraan visual) dengan teks putih; tombol sekunder: latar putih dengan garis tepi.
- Aksen: tidak ada warna aksen dominan yang tercatat — situs didominasi putih/hitam/abu-abu.
- UI produk hero: panel terang dengan teks gelap; tidak ada warna aksen yang tercatat secara spesifik.

## 4. TIPOGRAFI

- Font display (judul): sans-serif grotesque, berat medium–bold (teramati); ukuran besar untuk H1 hero, rata kiri.
- Font isi: sans-serif, berat regular; subtext hero dan isi section rata kiri.
- Font mono/label: tidak ada font mono yang tercatat secara spesifik.
- Huruf besar/kecil: judul memakai huruf kapital di awal kalimat ("Welcome to agentic revenue."), bukan huruf kapital semua; beberapa label memakai huruf kapital semua ("SDK. API. MCP. Build anything on Northstack Collective.").
- Alignment: rata kiri untuk sebagian besar teks; hero rata kiri.
- Line-height dan ukuran relatif: tidak diukur — tidak tercatat.

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (tidak diukur); konten rata kiri di dalam container.
- Padding sisi: ada ruang kosong di kiri-kanan konten (tidak diukur).
- Jarak antar-section: section dipisah ruang vertikal yang lega (tidak diukur).
- Garis pemisah: garis tipis antar beberapa section; hero memakai gradien garis vertikal samar.
- Radius sudut: kartu/panel bersudut membulat kecil (tidak diukur); tombol berbentuk pill / membulat.
- Bayangan: panel UI produk hero memakai bayangan lembut (teramati, tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Banner atas (pengumuman)
2. Header / navigasi
3. Hero ("Welcome to agentic revenue.") + UI produk hero
4. Grid logo (10 logo, grid statis dua baris)
5. Platform ("The intelligent system that never sleeps.") — showcase sticky dengan 5 tab
6. Self-building ("Live from day one.")
7. "The only CRM with" / "Universal Context ™"
8. Signals ("All of the signals, none of the noise.")
9. Connectivity ("Your whole stack, connected.")
10. "SDK. API. MCP. Build anything on Northstack Collective."
11. Kutipan (Margaret Shen, Modal)
12. Build to scale ("Run at any scale.") + statistik
13. Customer stories ("Trusted by 30,000+ customers.")
14. Changelog ("Better as you grow.") — entri 29 Oktober 2026
15. Newsletter ("Stay ahead of GTM.")
16. CTA akhir ("Agentic revenue runs on Northstack Collective.")
17. Footer

### 6.2 Pricing (/pricing)

1. Banner atas + header (sama seperti homepage)
2. Hero pricing (H1 "Revenue around the clock.")
3. Toggle Monthly / Annual ("Save 20% with annual billing")
4. Empat kartu plan: Free, Plus, Pro (Most popular), Ultra
5. Tabel "Compare plans"
6. Jumlah tambahan (kredit workspace, record tambahan, objek ekstra)
7. FAQ Pricing (13 pertanyaan)
8. Footer

### 6.3 About (/about)

1. Banner atas + header
2. Hero About (H1 "We help teams raise the ceiling on what's possible.") + foto grup tim
3. H2 "Northstack Collective is the platform for agentic revenue." + pilar Context / Orchestration / Ecosystem
4. Tab "Our story": London, Nick and Alex, Today, The foundation, Our team
5. "Companies at the frontier have already chosen Northstack Collective."
6. Kepemimpinan (Nicolas Sharp, Alexander Christie)
7. Fakta kunci ("Key facts"): 200+ People in the team, 130+ Countries served, 35,000+ Customers
8. "Backed by leading names" — "We've raised $116M from some of the world's best investors." + investor
9. CTA "Come build with us"
10. Footer

### 6.4 Blog (/blog)

1. Banner atas + header
2. Artikel unggulan (H2 "Introducing the architecture for Agentic Revenue") + unggulan lain
3. Section "Latest articles"
4. Filter: All articles [35], Company [6], Guides [4], How Northstack Collective uses Northstack Collective [1], Inside Northstack Collective [4], Perspectives [4], Product [16]
5. Daftar judul terbaru
6. Footer

### 6.5 Careers (/careers)

1. Banner atas + header
2. Hero Careers (H1 "Careers", H2 "Our mission is to build the platform for agentic revenue.", tombol "Join the team")
3. "+190" / "Features, improvements, milestones over time."
4. Video "INSIDE Northstack Collective" / "What it's like building the future of CRM at Northstack Collective." + tombol "Play video"
5. "Join a team of builders." + "190+ team members."
6. Nilai: "Build with love.", "Context over control.", "Challenge ideas, not people.", "Break it down, amp it up."
7. "Open positions." — "22 open positions match the current filters." + filter + pencarian + grup peran
8. "Right role, right time." + newsletter
9. Footer

### 6.6 Ask Northstack Collective (/platform/ask)

1. Banner atas + header
2. Hero (H1 "Ask Northstack Collective.", subtext, tagline, tombol "Talk to sales" dan "Start for free")
3. "Simply powerful customer intelligence." (tab Marketing, Success, Sales, Founders, Venture capital)
4. "Win faster when every call is perfectly prepped."
5. "Universal Context ™" — "Semantic search delivers instant retrieval even as your data scales."
6. "Say hello. Hola. Olá. Bonjour. Hallo. Buongiorno. Ask Northstack Collective in any language."
7. "Intelligence built for how you work and what you do." ("Good morning, Alex", "Ask anything…")
8. "Real information, not AI invention."
9. "Your permissions, enforced."
10. "Intelligent suggestions. Human decisions."
11. "From one expert to everyone." / "Best practice becomes standard practice with the prompt library." + daftar prompt-library
12. Kutipan (Diana Lim, Listen Labs)
13. H2 akhir "Ask more from CRM. Ask Northstack Collective."
14. Footer

### 6.7 Halaman 404 (/contact dan /platform)

1. Banner atas + header
2. H1 "This page doesn't exist."
3. Teks "The page you're looking for may have been moved, deleted, or never existed."
4. Tombol "Back to homepage"
5. Footer

## 7. PER SECTION

### 7.1 Banner atas + header (semua halaman)

- Banner atas: "The new architecture for agentic revenue is here →" dengan tombol "Dismiss banner" (tidak diklik).
- Logo: "Northstack Collective" (kiri).
- Nav header: "Platform" (dropdown), "Resources" (dropdown), "Developers", "Customers", "Pricing"; tombol "Sign in" dan "Start for free".
- Isi dropdown "Platform" dan "Resources" tidak tercatat — hanya "Ask Northstack Collective" yang terverifikasi sebagai tujuan dari menu Platform.
- Tombol "Open Intercom Messenger" terlipat di kanan bawah semua halaman (tidak diklik).
- Cookie banner ada di setiap halaman, kiri bawah, tidak diklik: "We use cookies to improve your experience. You can opt out of certain cookies. Find out more in our privacy policy." Tombol: "Continue", "Reject". Footer juga punya tombol "Cookie settings" (tidak diklik).

### 7.2 Hero homepage

- H1: "Welcome to agentic revenue."
- Subtext: "Start building with Northstack Collective, your agentic CRM for every step of the customer journey."
- Tombol: "Start for free" dan "Talk to sales".
- UI produk hero: "Product Demo w/ GreenLeaf", transkrip ("Everything's in spreadsheets right now…", "Six, on the Pro plan."), "@northstackcollective what deals should I focus on today?", "GreenLeaf (verbal yes, no quote out) and Ramp (stalled in Legal 5d).", "Find yesterday's demo call and create the right follow-up task.", "Ran 3 commands", "▶▶ auto", "Opus 4.8 · 1M context".
- Saat load pertama, header dan banner tampil sekaligus sementara area hero kosong putih dengan gradien garis vertikal samar; heading hero, subtext, dan UI produk kemudian muncul (fade-in, durasi tidak tercatat).

### 7.3 Grid logo homepage

- Grid statis dua baris (TIDAK ada marquee bergerak): "Granola", "turbopuffer", "parallel", "Modal", "Wispr Flow", "Railway", "Listen", "taskrabbit", "AIUC", "WORDSMITH".

### 7.4 Platform (showcase sticky)

- Judul: "The intelligent system that never sleeps."
- Subtext: "Picks up leads at 2am. Catches renewals before they slip. Hands you the answer before you ask."
- Tab: "Build pipeline", "Convert leads", "Run sales motions", "Forecast revenue", "Retain and expand".
- Artikel: "Your team, amplified.", "Free your reps to sell.", "Agents dig. You close.", "Speed to lead, every time.", "Run every motion, your way.", "Catch changes to the deal.", "Skip the review scramble.", "For the people who own the number.", "Keep more. Grow more.", "Spot the shift early.", "The move's ready. You make the call."
- Perilaku: showcase sticky yang digerakkan scroll — tab dan artikel yang disorot berubah saat scroll ("Build pipeline" → "Convert leads" → "Run sales motions" → "Forecast revenue" → "Retain and expand"). Perilaku klik tab tidak terverifikasi.

### 7.5 Self-building

- Judul: "Live from day one."
- Teks: "Connect your inbox and calendar. Northstack Collective learns your business and builds itself around you."
- Tombol: "Start for free".

### 7.6 "The only CRM with" / "Universal Context ™"

- Judul: "The only CRM with" / "Universal Context ™".
- Isi: "It logs itself.", "Emails, calls, product, billing, captured automatically.", "Your tools finally talk.", "Granola, Slack, your whole stack, always in sync.", "Gets to know you.", "Ask, and it's there.", "No agent left guessing."

### 7.7 Signals

- Judul: "All of the signals, none of the noise."
- Teks: "Ready to act on." Link: "See more". Tombol: "Agents + automations", "Ecosystem".

### 7.8 Connectivity

- Judul: "Your whole stack, connected."
- Teks: "Claude, Slack, Clay, Linear, Notion, and anything your team and agents run on."
- Link: "Explore the ecosystem".

### 7.9 "SDK. API. MCP. Build anything on Northstack Collective."

- Judul: "SDK. API. MCP. Build anything on Northstack Collective."
- Link: "View docs".

### 7.10 Kutipan homepage

- Kutipan: "When I first opened Northstack Collective, I instantly got the feeling this was the next generation of CRM."
- Atribusi: "Margaret Shen", "Head of Business Operations · Modal".

### 7.11 Build to scale

- Judul: "Run at any scale."
- Teks: "Production-grade for your team and agents."
- Statistik: "30M MCP tool calls/month", "2.6B API requests/month", "76k active customer agents", "15M emails synced/day".

### 7.12 Customer stories

- Judul: "Trusted by 30,000+ customers."
- Teks: "From first agent to enterprise scale." Link: "Read more".
- Unggulan: "Artificial Intelligence: 83% faster lead triage." / "How Granola turns product signals into revenue at scale."
- Tab cerita: "Granola", "Railway", "Modal", "Taskrabbit" (perilaku klik tab tidak terverifikasi).

### 7.13 Changelog

- Judul: "Better as you grow."
- Teks: "New features every week to keep pace with you." Link: "View all".
- Entri tertanggal "October 29, 2026": "Activities — Capture anything that moves a deal.", "Workflows updates — Put more of your process on autopilot.", "Your new inbox — Stay on top of what needs you most.", "Redesigned record pages — All your data right where you need it."

### 7.14 Newsletter homepage

- Judul: "Stay ahead of GTM."
- Teks: "Product updates in your inbox."
- Field: "Your email address", tombol "Subscribe" (tidak diisi, tidak diklik).

### 7.15 CTA akhir homepage

- Judul: "Agentic revenue runs on Northstack Collective."
- Tombol/link: "Talk to sales", "Start for free".

### 7.16 Pricing

- Judul halaman: "Plans & Pricing | Northstack Collective".
- H1: "Revenue around the clock."
- Subtext: "Start for free with plans for every stage of growth, whether startup or enterprise."
- Toggle: "Monthly" / "Annual", "Save 20% with annual billing". Harga di bawah ini seperti yang ditampilkan dengan Annual terpilih. Semua harga memakai simbol "$" (tanpa kode ISO).
- Plan:
  - "Free" — "$0", "Up to 3 users.", "For individuals to get started with Northstack Collective."
  - "Plus" — "$40 mo/workspace", "Includes 1 user.", "Add users for $35/mo each." (tarif bulanan di data halaman $44, tambah pengguna $44)
  - "Pro" — "Most popular", "$100 mo/workspace", "Includes 1 user.", "Add users for $79/mo each." (tarif bulanan $99, tambah pengguna $99)
  - "Ultra" — "$1,000 mo/workspace", "Includes 5 users, annual billing.", "Add users for $189/mo each."
  - Keempatnya tombol "Start for free".
- Tabel perbandingan: "Compare plans" (isi baris tabel tidak tercatat secara rinci).
- Jumlah tambahan: kredit workspace tambahan "Starting at $85 / $70 /mo"; record tambahan "$300 / $240 /mo per 1M records"; objek ekstra "$500 / $400 /mo each".
- Paket kredit (FAQ): "5,000 credits: $70 billed annually, or $85 billed monthly", "10,000 credits: $120 billed annually, or $150 billed monthly", "25,000 credits: $260 billed annually, or $330 billed monthly", "50,000 credits: $475 billed annually, or $595 billed monthly".
- FAQ Pricing — 13 pertanyaan (judul saja; jawaban terpotong di beberapa tempat):
  1. "Does Northstack Collective have a free plan?"
  2. "Can I try Northstack Collective before I pay?" — jawaban teramati: "Every new Northstack Collective workspace starts with a 14-day free trial of the Pro plan"
  3. "Is there a discount for paying annually?"
  4. "Which Northstack Collective plan is right for my team?"
  5. "Can I get SSO on the Pro plan?"
  6. "Do I need to talk to sales to buy Ultra?"
  7. "Can I change or cancel my plan at any time?"
  8. "How do credits work in Northstack Collective?"
  9. "How much do additional credits cost?"
  10. "What are my payment options?"
  11. "Does Northstack Collective offer discounts for startups?" — jawaban teramati: "Venture-backed startups with up to 10 users get 80% off the annual Pro plan"
  12. "Can I use Northstack Collective with Claude, ChatGPT, or other AI tools?"
  13. "Can Northstack Collective help me migrate from another CRM?"
  - Jawaban pertanyaan selain No. 2 dan No. 11: tidak tercatat.
- Tidak ada harga di homepage, About, Blog, Careers, atau Ask Northstack Collective.

### 7.17 About

- Judul halaman: "About | Northstack Collective".
- H1: "We help teams raise the ceiling on what's possible."
- Foto grup tim ("The Northstack Collective team together at the company offsite") — direplika sebagai panel placeholder berlabel, bukan foto asli.
- H2: "Northstack Collective is the platform for agentic revenue."
- Pilar: "Context", "Orchestration", "Ecosystem".
- Tab "Our story": "London", "Nick and Alex", "Today", "The foundation", "Our team" (isi tiap tab tidak tercatat).
- "Companies at the frontier have already chosen Northstack Collective."
- Kepemimpinan: "Nicolas Sharp — Founder and CEO", "Alexander Christie — Co-founder and CTO".
- Fakta kunci: "200+ People in the team", "130+ Countries served", "35,000+ Customers".
- ANOMALI — DISKREPANSI JUMLAH CUSTOMER: homepage menulis "Trusted by 30,000+ customers." sedangkan halaman About menulis "35,000+ Customers". Tulis APA ADANYA di masing-masing halaman, JANGAN diselaraskan.
- "Backed by leading names" — "We've raised $116M from some of the world's best investors."
- Investor: "GV (Google Ventures)", "Redpoint", "Balderton", "Point Nine", "01A".
- CTA: "If you're looking to join a team of highly ambitious builders, we'd love to hear from you." / "Come build with us".

### 7.18 Blog

- Judul halaman: "Insights & updates | Northstack Collective Blog".
- TIDAK ada H1 yang tercantum di konten halaman.
- Artikel unggulan (H2): "Introducing the architecture for Agentic Revenue", "OCT '26 [COMPANY] 4 MIN READ", "Nicolas Sharp CEO & Co-founder".
- Unggulan lain: "Inside the system that runs Northstack Collective's GTM", "What AI can't change: Behind Northstack Collective's latest brand campaign", "Northstack Collective raises $52m Series B".
- Section: "Latest articles".
- Filter: "All articles [35]", "Company [6]", "Guides [4]", "How Northstack Collective uses Northstack Collective [1]", "Inside Northstack Collective [4]", "Perspectives [4]", "Product [16]".
- Judul terbaru: "Five unsolved problems worth building a career on" (OCT '26), "Why Northstack Collective hires graduates", "Northstack Collective does the math", "Inconvo is joining Northstack Collective", "Workflows: orchestrate revenue agents, on every account", "Work anywhere with Northstack Collective", "Permissions in Northstack Collective", "Introducing Ask Northstack Collective", "Meet the Northstack Collective Developer Platform", "We held our first hackathon", "Introducing Call Intelligence", "Introducing AI Attributes", "How we chose the name Northstack Collective", "Northstack Collective raises $33 million in funding", "Northstack Collective raises $23.5m Series A round", "Announcing our $7.7m seed round led by Point Nine".
- Tidak ada harga; tidak ada form.

### 7.19 Careers

- Judul halaman: "Careers | Northstack Collective".
- H1: "Careers". H2: "Our mission is to build the platform for agentic revenue." Tombol: "Join the team".
- "+190" / "Features, improvements, milestones over time."
- Video: "INSIDE Northstack Collective" / "What it's like building the future of CRM at Northstack Collective.", tombol "Play video" (tidak diklik). Wilayah "video player" dengan iframe, kontrol "play", "mute", "enter fullscreen mode", slider "seek" di 0. Video tidak diputar. Autoplay/durasi tidak tercatat. Direplika sebagai panel berlabel, BUKAN tag video.
- "Join a team of builders." / "We're looking for highly ambitious and talented people to help us drive real change.", "190+ team members." / "Building from our HQ in London, and across Europe and the US."
- Nilai: "Build with love.", "Context over control.", "Challenge ideas, not people.", "Break it down, amp it up."
- "Open positions." — "22 open positions match the current filters."
- Filter: combobox "Filter by location" dan "Filter by team", textbox "Search open positions" (opsi filter tidak tercatat).
- Grup: "Engineering [9]", "GTM [6]", "Marketing [3]", "Operations [3]", "Open Applications [1]".
- Contoh peran: "Senior Platform Engineer — London-Remote, United Kingdom [Remote]", "Account Executive — New York [Hybrid]", "Communications Lead — London-On-Site [Hybrid]", "GTM Recruiter — London-Hybrid [Hybrid]", "General Application — All locations".
- "Right role, right time." / "We'll share relevant opportunities when they open up." (field email + "Subscribe", tidak diisi).
- Tidak ada harga.

### 7.20 Ask Northstack Collective (/platform/ask)

- Judul halaman: "Ask Northstack Collective | Northstack Collective".
- H1: "Ask Northstack Collective." Subtext: "Every question, answered. Every follow-up, sent. Every task, done."
- Tagline: "Engineered for performance. Unified by design. Powered by Universal Context."
- Tombol: "Talk to sales", "Start for free".
- Section: "Simply powerful customer intelligence." (tab "Marketing", "Success", "Sales", "Founders", "Venture capital" — perilaku klik tab tidak terverifikasi).
- "Win faster when every call is perfectly prepped."
- "Universal Context ™" — "Semantic search delivers instant retrieval even as your data scales."
- "Say hello. Hola. Olá. Bonjour. Hallo. Buongiorno. Ask Northstack Collective in any language."
- "Intelligence built for how you work and what you do." ("Good morning, Alex", "Ask anything…").
- "Real information, not AI invention."
- "Your permissions, enforced."
- "Intelligent suggestions. Human decisions."
- "From one expert to everyone." / "Best practice becomes standard practice with the prompt library."
- Daftar prompt-library (mengulang itemnya): "Daily brief", "Product feedback", "Objection handling", "Run account research", "Follow-up email", "Deal brief", "Meeting prep", "Shipped feature outreach", "QBR Prep", "Recap call", "Sales coach", "Update deal", "Suggest next steps", "Onboarding prep", "Product engagement".
- Kutipan: "Ask Northstack Collective is a core part of how we run marketing and sales at Listen Labs. It saves our team hours…" — "Diana Lim", "Growth Engineer · Listen Labs".
- H2 akhir: "Ask more from CRM. Ask Northstack Collective."
- Tidak ada harga; tidak ada form.
- Catatan: https://northstackcollective.example sendiri juga "Page not found" — direplika sebagai halaman 404 yang sama.

### 7.21 Halaman 404 (/contact dan /platform)

- H1: "This page doesn't exist."
- Teks: "The page you're looking for may have been moved, deleted, or never existed."
- Tombol: "Back to homepage".
- Tidak ada link "Contact" di header/footer; rute terdekat "Talk to sales" (tidak dibuka).

### 7.22 Footer (semua halaman)

- Kolom "Platform": "Refer a team New", "Changelog", "Gmail extension", "iOS app", "Android app".
- Kolom "Company": "Customers", "Announcements", "Engineering blog New", "Careers", "About", "Manifesto", "Brand", "Become a partner".
- Kolom "Import from": "Salesforce", "Hubspot", "Pipedrive", "Zoho", "Excel", "CSV".
- Kolom "Northstack Collective for": "Startups", "Deal flow".
- Kolom "Apps": "Gmail", "Outlook", "Segment", "Mailchimp", "Slack", "Outreach", "Mixmax", "Typeform", "Zapier".
- Kolom "Resources": "Startup program", "Help center", "Developers", "System status", "Hire an expert", "Downloads", "Trust Center", "Northstack Collective on LinkedIn", "Northstack Collective on X", "Northstack Collective on Dribbble", "Northstack Collective on YouTube".
- Copyright: "© 2026 Northstack Collective Ltd. All rights reserved.", plus "Services Agreement", "Privacy Policy", "LLMs", "Cookie settings", "Your Privacy Choices".
- Tidak ada alamat jalan, alamat email, atau nomor telepon di footer.

## 8. KOMPONEN & INTERAKSI

- Dropdown menu "Platform" terbuka (isi menu tidak tercatat selain "Ask Northstack Collective").
- Dropdown menu "Resources" ada (isinya tidak tercatat).
- Showcase Platform: scroll-pinned / scroll-driven — tab dan artikel yang disorot berubah saat scroll, bukan carousel yang diklik.
- Tab cerita customer (Granola / Railway / Modal / Taskrabbit): perilaku klik tidak terverifikasi.
- Tab Ask Northstack Collective (Marketing / Success / Sales / Founders / Venture capital): perilaku klik tidak terverifikasi.
- Tab "Our story" About: perilaku klik dan isi tiap tab tidak terverifikasi.
- Filter blog: perilaku tidak terverifikasi.
- Filter/pencarian Careers: perilaku tidak terverifikasi.
- Toggle pricing Monthly / Annual: tidak diklik; harga dilaporkan dengan Annual terpilih.
- Accordion FAQ Pricing: jawaban ada di konten halaman tapi terpotong di beberapa tempat; perilaku buka/tutup tidak terverifikasi.
- Form newsletter (homepage + Careers): field email + tombol "Subscribe"; tidak diisi, tidak dikirim.
- Cookie banner: tidak diklik; tombol "Continue" / "Reject".
- Tombol "Dismiss banner": tidak diklik.
- Tombol "Open Intercom Messenger": terlipat, tidak diklik.
- Pemutar video Careers: wilayah "video player" dengan iframe (bukan elemen video), kontrol "play", "mute", "enter fullscreen mode", slider "seek" di 0, tombol "Play video" di atas thumbnail blur; tidak diputar.
- Counter "Key facts" About: tampil dari "0+" menuju "200+", "130+", "35,000+".
- Daftar prompt-library Ask Northstack Collective mengulang itemnya.
- TIDAK ada marquee bergerak — grid logo homepage adalah grid statis dua baris.
- TIDAK ada kata berputar, autoplay carousel, atau durasi animasi berhitung yang bisa diukur.
- TIDAK ada elemen video di homepage, Pricing, About, Blog, atau Ask Northstack Collective.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in hero (heading, subtext, UI produk) — homepage | Load halaman | Header dan banner tampil sekaligus sementara area hero kosong putih dengan gradien garis vertikal samar; heading hero, subtext, dan UI produk kemudian muncul (fade-in) | 0,6–1,1 dtk cubic-bezier(.45,0,.55,1) (infra-fade-in); H1 mulai opacity:0 + blur(1.5px) | V |
| 2 | Fade-in Ask Northstack Collective (H1 sebelum tombol) | Load halaman /platform/ask | H1 "Ask Northstack Collective." muncul sebelum tombol "Talk to sales" dan "Start for free" | 0,6–1,1 dtk (infra-fade-in) | V |
| 3 | Showcase Platform sticky scroll-driven | Scroll | Tab dan artikel yang disorot berubah saat scroll: "Build pipeline" → "Convert leads" → "Run sales motions" → "Forecast revenue" → "Retain and expand" | scroll-driven, linear (scroll-edge-reveal) — durasi mengikuti scroll, bukan ms | V |
| 4 | Scroll-reveal section saat masuk tampilan | Scroll, saat masuk viewport | Section muncul saat masuk tampilan | 1,2 dtk var(--ease-reveal) (infra-reveal-to-right); scroll-edge-reveal linear (scroll-driven) | V |
| 5 | Dropdown menu "Platform" terbuka | Klik/hover "Platform" di header | Menu dropdown Platform terbuka | 0,2 dtk var(--ease-in-out-cubic) + fade 0,1 dtk (navigation-enter) | V |
| 6 | Counter "Key facts" About menghitung naik | Scroll / masuk tampilan (About) | Angka tampil dari "0+" menuju "200+", "130+", "35,000+" | tidak tercatat | V |
| 7 | Daftar prompt-library Ask Northstack Collective mengulang itemnya | Otomatis / load halaman | Daftar mengulang item: "Daily brief", "Product feedback", "Objection handling", "Run account research", "Follow-up email", "Deal brief", "Meeting prep", "Shipped feature outreach", "QBR Prep", "Recap call", "Sales coach", "Update deal", "Suggest next steps", "Onboarding prep", "Product engagement" | tidak tercatat | V |
| 8 | Pemutar video Careers tampil sebagai panel | Load halaman /careers | Wilayah "video player" dengan iframe, kontrol "play", "mute", "enter fullscreen mode", slider "seek" di 0, tombol "Play video" di atas thumbnail blur; video tidak diputar; direplika sebagai panel berlabel, bukan tag video | 4 dtk ease-out infinite (video-hero-pulse/ripple) | V |
| 9 | Perilaku tombol "Dismiss banner" | Klik "Dismiss banner" | Banner atas tidak diklik; apakah banner hilang dan berapa lama: tidak teramati | tidak tercatat | B |
| 10 | Perilaku cookie banner ("Continue" / "Reject") | Klik "Continue" / "Reject" | Banner tidak diklik; efek pilihan cookie: tidak teramati | tidak tercatat | B |
| 11 | Perilaku toggle pricing Monthly / Annual | Klik toggle "Monthly" / "Annual" | Toggle tidak diklik; harga dilaporkan seperti yang ditampilkan dengan Annual terpilih ("Save 20% with annual billing") | tidak tercatat | B |
| 12 | Perilaku klik tab showcase Platform | Klik tab "Build pipeline" / "Convert leads" / dst. | Tab tidak diklik; pergantian via klik belum terverifikasi (yang teramati hanya perubahan saat scroll) | tidak tercatat | B |
| 13 | Perilaku tab cerita customer (Granola / Railway / Modal / Taskrabbit) | Klik tab cerita | Tab tidak diklik; pergantian cerita belum terverifikasi | tidak tercatat | B |
| 14 | Perilaku tab Ask Northstack Collective (Marketing / Success / Sales / Founders / Venture capital) | Klik tab | Tab tidak diklik; pergantian konten belum terverifikasi | tidak tercatat | B |
| 15 | Perilaku tab "Our story" About (London / Nick and Alex / Today / The foundation / Our team) | Klik tab | Tab tidak diklik; isi tiap tab belum terverifikasi | tidak tercatat | B |
| 16 | Perilaku filter blog ("All articles [35]" dst.) | Klik filter | Filter tidak diklik; penyaringan daftar artikel belum terverifikasi | tidak tercatat | B |
| 17 | Perilaku filter/pencarian Careers ("Filter by location", "Filter by team", "Search open positions") | Pilih filter / ketik pencarian | Filter dan pencarian tidak dipakai; perubahan jumlah "22 open positions" belum terverifikasi | tidak tercatat | B |
| 18 | Perilaku accordion FAQ Pricing | Klik pertanyaan FAQ | Accordion tidak dibuka; perilaku buka/tutup dan jawaban lengkap belum terverifikasi (jawaban terpotong di beberapa tempat) | tidak tercatat | B |
| 19 | Perilaku submit newsletter ("Subscribe") | Klik "Subscribe" | Tombol tidak diklik dan field tidak diisi; hasil submit belum terverifikasi | tidak tercatat | B |
| 20 | Perilaku tombol "Open Intercom Messenger" | Klik tombol messenger | Tombol tidak diklik; panel messenger belum terverifikasi | tidak tercatat | B |
| 21 | Autoplay dan durasi video Careers | Load / klik "Play video" | Video tidak diputar; autoplay dan durasi: tidak tercatat | tidak tercatat | B |
| 22 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 23 | Marquee logo bergerak | — | Grid logo homepage adalah grid statis dua baris; tidak ada marquee bergerak | tidak tercatat | X |
| 24 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 25 | Autoplay carousel | — | Tidak ada autoplay carousel yang teramati | tidak tercatat | X |
| 26 | Elemen video (tag video HTML) | — | Tidak ada elemen video di halaman mana pun yang dibuka (pemutar Careers berbasis iframe) | tidak tercatat | X |

Terdokumentasi: 8 gerakan. Belum teramati: 18 gerakan/elemen.

## 9. ALUR

- Newsletter (homepage dan Careers): ketik alamat email di field "Your email address" → klik "Subscribe". Hasil submit tidak terverifikasi (tidak diisi, tidak diklik).
- Pricing: pilih toggle "Monthly" / "Annual" → harga plan berubah. Perilaku toggle tidak terverifikasi (tidak diklik).
- Careers: pilih "Filter by location" / "Filter by team", ketik di "Search open positions" → jumlah "22 open positions match the current filters" berubah. Perilaku tidak terverifikasi.
- Blog: klik filter kategori → daftar artikel tersaring. Perilaku tidak terverifikasi.
- Tidak ada alur keranjang/checkout, tidak ada form kontak (halaman /contact adalah 404).

## 10. RESPONSIF

- Observasi hanya desktop (viewport screenshot 1919×998).
- Layout mobile/tablet: tidak tercatat — belum terverifikasi, jangan ditebak.
- Replika memakai media query sederhana di bawah 900px (satu kolom) sebagai fallback, bukan hasil observasi mobile.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader di halaman mana pun.
- Tidak ada elemen video di homepage, Pricing, About, Blog, atau Ask Northstack Collective.
- Tidak ada marquee bergerak (grid logo statis).
- Tidak ada kata berputar di headline.
- Tidak ada autoplay carousel.
- Tidak ada form kontak; halaman /contact adalah 404.
- Tidak ada alamat jalan, alamat email, atau nomor telepon di footer.
- Tidak ada harga di homepage, About, Blog, Careers, atau Ask Northstack Collective.
- Tidak ada H1 yang tercantum di halaman Blog.
- Tidak ada pop-up atau modal lain selain cookie banner (yang tidak dibuka).

## 12. YANG BELUM PASTI

- Semua durasi animasi/loader/video: tidak tercatat.
- Layout mobile/tablet: tidak tercatat (hanya desktop).
- Apa pun di balik "Sign in": tidak tercatat (tidak sign-in).
- Isi dropdown "Platform" (selain "Ask Northstack Collective") dan "Resources": tidak tercatat.
- "Talk to sales", halaman cerita customer, Changelog, "Northstack Collective 101", "Startup program", "Hire an expert", artikel blog individual, post pekerjaan individual, dan semua link footer selain halaman yang tercantum di §2: tidak dibuka, tidak terverifikasi — JANGAN dibangun.
- Jawaban FAQ Pricing selain dua jawaban yang teramati (§7.16): terpotong / tidak tercatat.
- Isi tiap tab "Our story" About: terpotong / tidak tercatat.
- Opsi filter Careers ("Filter by location", "Filter by team"): tidak tercatat.
- Warna hex dan berat font: perkiraan visual, bukan nilai dari stylesheet.
- Diskrepansi jumlah customer homepage ("30,000+") vs About ("35,000+"): seperti yang ditampilkan di kedua halaman — tulis apa adanya, jangan diselaraskan.
