# Spesifikasi Replika — Northstack One

- **URL:** https://northstackone.example
- **JENIS SITUS:** SaaS / AI integrasi (platform integrasi AI agent ke aplikasi)
- **Tanggal observasi:** 26 Nov 2026 (09:44–09:52 +03, Asia/Riyadh; desktop, Environment 1)
- **Catatan:** hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- **Nama situs:** Northstack One
- **URL:** https://northstackone.example
- **JENIS SITUS:** SaaS / AI integrasi
- **Tanggal observasi:** 26 Nov 2026
- **Judul tab homepage:** "Northstack One"
- **Deskripsi singkat:** Northstack One menghubungkan AI ke aplikasi, dan memberinya skills, tools, dan permissions untuk menyelesaikan pekerjaan nyata.
- **Observasi dilakukan oleh:** Agot, live di browser desktop. Tidak ada sign-in, pembelian, pengisian/pengiriman form, atau klik tombol cookie/consent.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru: homepage + pricing (For You dan Platform) + blog + contact + docs + halaman 404 (/about) + careers (eksternal, direplika sebagai halaman sederhana).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://northstackone.example | — |
| Pricing — For You | https://northstackone.example | Header "PRICING" (/pricing dialihkan ke sini) |
| Pricing — Platform | https://northstackone.example | Toggle "FOR YOU / PLATFORM" di halaman pricing |
| Blog | https://northstackone.example | Footer / navigasi |
| Contact | https://northstackone.example | Footer "CONTACT US" |
| Careers (eksternal) | https://northstackone.example | Footer "CAREERS" (dialihkan ke luar situs) |
| Docs (subdomain) | https://northstackone.example | Header/footer "DOCS" |
| About | https://northstackone.example | Tidak ada link "About" di header atau footer — URL langsung menghasilkan 404 |

- Halaman di balik sign-in ("LOG IN", "GET STARTED – FREE") tidak dibuka dan tidak direplika isinya.
- Menu PRODUCTS / SOLUTIONS / RESOURCES tidak dibuka (isi dropdown tidak tercatat).

## 3. PALET WARNA

Semua hex di bawah ini adalah perkiraan visual.

- Latar homepage: putih — perkiraan #FFFFFF.
- Teks utama homepage: hitam — perkiraan #111111.
- Bar pengumuman: biru — perkiraan #2563EB, teks putih.
- Tombol utama (gelap): latar hitam — perkiraan #111111, teks putih.
- Tombol sekunder: latar putih/terang dengan garis abu-abu — perkiraan #E5E7EB (garis).
- Teks sekunder: abu-abu — perkiraan #6B7280.
- Hero Contact: gradien biru muda — perkiraan #DBEAFE → #EFF6FF.
- Pricing Platform: tema GELAP — latar hampir hitam, perkiraan #0A0A0A; teks putih, perkiraan #FFFFFF; teks sekunder abu-abu, perkiraan #9CA3AF.
- Blog: tema GELAP — latar hampir hitam, perkiraan #0B0B0F; teks putih.
- Docs: tema GELAP — latar hampir hitam, perkiraan #0A0A0A; teks putih; sidebar teks abu-abu.
- Halaman 404 /about: desktop retro HITAM — latar hitam, perkiraan #000000; dialog abu-abu klasik, perkiraan #C0C0C0; teks dialog hitam; taskbar abu-abu, perkiraan #C0C0C0.
- Aksen biru dipakai pada bar pengumuman, tautan, dan tombol tertentu — perkiraan #2563EB.
- Garis pemisah: abu-abu tipis — perkiraan #E5E7EB (tema terang), #1F2937 (tema gelap).

## 4. TIPOGRAFI

- Font display (H1 hero dan judul section): sans-serif grotesque, berat medium (teramati) — jenis huruf persis tidak tercatat.
- Font isi: sans-serif, berat regular — jenis huruf persis tidak tercatat.
- Font mono/label: blok kode `npm install @northstackone/core@northstackone/openai` memakai tampilan mono — jenis huruf persis tidak tercatat.
- H1 hero: besar, rata kiri (teramati). Ukuran persis tidak tercatat.
- Judul section (H2): ukuran sedang-besar, rata kiri (teramati).
- Label kecil/eyebrow huruf kapital semua (mis. "TRUSTED BY", "FOR YOU / PLATFORM").
- Alignment umum: rata kiri untuk teks badan dan judul.
- Line-height dan ukuran relatif persis: tidak tercatat.

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum — lebar persis tidak tercatat; padding sisi ada di kiri-kanan (tidak diukur).
- Section disusun vertikal dari atas ke bawah, satu kolom utama; panel demo produk di bawah hero.
- Header satu baris (logo kiri, nav tengah, pencarian + tombol kanan) di bawah bar pengumuman.
- Garis pemisah tipis antar-section tertentu — tebal persis tidak tercatat.
- Radius sudut: kartu/panel bersudut membulat kecil (perkiraan, tidak diukur); tombol berbentuk pil / bersudut membulat.
- Bayangan: panel demo memakai bayangan lembut (perkiraan visual).
- Full-bleed: bar pengumuman membentang penuh; konten teks di dalam container.
- Tema terang (homepage, pricing For You, contact, careers) vs tema gelap (pricing Platform, blog, docs) vs hitam retro (404 /about) — tema mengikuti halaman aslinya.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://northstackone.example)

1. Bar pengumuman
2. Header (logo "Northstack One", nav, pencarian, "LOG IN", "GET STARTED – FREE")
3. Hero — H1 dengan frasa akhir berputar, subtext, tombol "GET STARTED FOR FREE" dan "GET A DEMO"
4. "TRUSTED BY" — logo-logo perusahaan
5. "Make your AI finish what you ask" — demo triase Slack/Sentry/Linear
6. "Works with any AI" — daftar AI + "Install" / "Copy prompt" / "Copy MCP URL"
7. "Don't settle for AI that stops halfway" — 3 tab fitur + panel harga demo
8. "One setup for your whole team"
9. "Secure access, always in your control"
10. "Build it into your agent" — demo terminal
11. "Works with any framework" — tab framework + blok kode npm
12. "Built for enterprise deployment" — panel "Revenue copilot" + kontrol customer story berlabel
13. "One place to govern every agent in your company."
14. "Frequently asked questions" — 12 pertanyaan terlipat
15. CTA "Give your AI what it needs to finish the job"
16. "Subscribe to our newsletter"
17. Footer 5 kolom + sosial + "© Northstack One 2026"

### 6.2 Pricing — For You (/pricing/for-you, tema terang)

1. Header (sama dengan homepage)
2. Toggle "FOR YOU / PLATFORM" (FOR YOU aktif)
3. Hero — H1 "Start for free. Upgrade when your team grows.", subtext "Connect your apps to Claude, Codex, Cursor and more."
4. Kartu plan: Free / Standard / Enterprise
5. Tabel perbandingan plan
6. FAQ — H2 "Frequently asked questions" (6 pertanyaan, terlipat)
7. CTA bawah "Your agents decide. We make it happen." — "BOOK A DEMO", "TRY Northstack One TODAY"
8. Newsletter
9. Footer

### 6.3 Pricing — Platform (/pricing/platform, tema gelap)

1. Header (sama, tema gelap)
2. Toggle "FOR YOU / PLATFORM" (PLATFORM aktif)
3. Hero — H1 "Pay for what you use.", subtext "Start free. Scale as your agents do."
4. Kartu plan: Free / Starter / Growth / Enterprise
5. Tarif "Pay for what you use"
6. FAQ (7 pertanyaan, terlipat)
7. CTA bawah dan newsletter yang sama seperti For You
8. Footer

### 6.4 Blog (/blog, tema gelap)

1. Header (tema gelap)
2. Hero — H1 "Blog"
3. H2 "Featured" — 6 kartu
4. Filter: "All 27", "AI Agents 8", "Northstack One 2", "Engineering 8", "Release 11", "Security 2", "Updates 2"
5. Daftar post (berlanjut hingga post 25 Apr 2024)
6. CTA bawah "Your agents decide. We make it happen." — "BOOK A DEMO", "TRY Northstack One TODAY"
7. Newsletter ("Get new posts in your inbox — Subscribe for the latest from the Northstack One blog.")
8. Footer

### 6.5 Contact (/contact)

1. Header
2. Hero gradien biru muda — H1 "Talk to Northstack One", subtext, "TRUSTED BY", statistik, keamanan
3. Form kontak (lihat §7.5)
4. Footer

### 6.6 Careers (https://northstackone.example — eksternal, halaman putih)

1. "Open Positions (30)", "Full time (30)"
2. Departemen, lokasi, tipe kerja
3. Daftar contoh peran (lihat §7.6)
4. Teks "We raised a $25M Series A from Lightspeed", "join us at our office in San Francisco"

### 6.7 Docs (https://northstackone.example tema gelap)

1. Nav atas (pemilih produk "PLATFORM", "Docs", "Knowledge Base", "Examples", "Toolkits", "Reference", "Search ⌘ K", "Ask AI ⌘ I", GitHub, X, "Playground")
2. Sidebar kiri (GET STARTED / BUILD / CUSTOMIZE / SHIP / SECURITY / REFERENCE)
3. H1 "Build agents with Northstack One." + subtext + tombol "Agent setup" / "Copy prompt"
4. H2 "Start with the product that fits your work." — kartu PLATFORM / FOR YOU
5. H2 "Everything you need to ship production agents." — 4 butir
6. Link: "Quickstart — A working agent in five steps.", "API Reference", "Examples", "Changelog", "Toolkits", "Platform Dashboard"

### 6.8 About — 404 (/about, desktop retro hitam)

1. H1 "404 – Page Not Found", raksasa "404"
2. Tujuh dialog "Northstack One — error" bertumpuk (masing-masing dengan tombol "OK")
3. Taskbar: "5:00 PM 4/5/2026", "← northstackone.example"
4. "Agent recovery / Where to look next" — link "Agent index", "XML sitemap", "Documentation", "Toolkit directory"

## 7. PER SECTION

### 7.1 Bar pengumuman + header (semua halaman)

- Bar pengumuman (verbatim): "NEW Northstack One Firewall · Control what your agents can do. EXPLORE"
- Logo: "Northstack One"
- Nav (berurutan, verbatim): "PRODUCTS", "SOLUTIONS", "RESOURCES", "DOCS", "PRICING"
- Pencarian: "Search (⌘K / Ctrl+K)"
- Tombol: "LOG IN", "GET STARTED – FREE"

### 7.2 Hero homepage

- H1 (verbatim, frasa akhir berputar — lihat §8A): "Give your AI secure access to 2,000+ apps in minutes"
  - Frasa akhir yang teramati bergantian: "2,000+ apps" ↔ "a browser" ↔ "skills" (dengan teks transisi yang tumpang tindih "2,000+ apps a browser" di DOM).
- Subtext (verbatim): "Northstack One connects your AI to your apps, and gives it the skills, tools, and permissions it needs to finish real work. No coding, no OAuth headaches."
- Tombol hero (verbatim): "GET STARTED FOR FREE", "GET A DEMO"
- Tombol hero tidak diklik; perilaku setelah klik tidak tercatat.

### 7.3 "TRUSTED BY" (homepage)

- Label (verbatim): "TRUSTED BY"
- Logo (teks, berurutan): AWS, Google, Kimi, Zoom, Glean, Wix, Browser Use, Nous Research, Emergent, Island, Athena, Hostinger, Arizona State University, Pelago Health, ClickFunnels.
- Logo tampak statis; tidak ada marquee yang terlihat.
- Foto/logo asli diganti panel placeholder berlabel.

### 7.4 "Make your AI finish what you ask" (homepage)

- H2 (verbatim): "Make your AI finish what you ask"
- Label (verbatim): "TRY IT IN YOUR AI"
- Demo triase Slack/Sentry/Linear (animasi, lihat §8A) dengan tombol "Pause demo" (tidak diklik).
- Teks demo (verbatim): "Go through this week's bug reports in #support and Sentry, and file the real ones as prioritised Lin…" [terpotong — tidak tercatat]
- Teks demo (verbatim): "Filed 3 new issues. The checkout bug is urgent: 11 reports and a Sentry spike."
- Panel demo diganti panel placeholder berlabel (bukan tangkapan layar asli).

### 7.5 "Works with any AI" (homepage)

- H2 (verbatim): "Works with any AI"
- Teks (verbatim): "Setup takes less than a minute."
- Daftar AI (verbatim): Claude, ChatGPT, Codex, Cursor, Grok Bot, Hermes, OpenClaw, Any MCP client.
- Tombol/link (verbatim): "Install", "Copy prompt", "Copy MCP URL", "See the guide for each".

### 7.6 "Don't settle for AI that stops halfway" (homepage)

- H2 (verbatim): "Don't settle for AI that stops halfway"
- Tab (verbatim): "Tested skills for recurring work", "A computer for the heavy work", "Instant tools, no sign-ups"
- Tombol (verbatim): "EXPLORE INSTANT TOOLS"
- Harga demo — semuanya adalah CONTOH demo, bukan harga produk (beri label contoh di replika):
  - "EXA SEARCH ×14 $0.14" (contoh demo)
  - "APOLLO ×14 $0.28" (contoh demo)
  - "WHISPER ×1 $0.06" (contoh demo)
  - "TOTAL $0.48" (contoh demo)
  - "ACCOUNTS CREATED 0" (contoh demo)

### 7.7 "One setup for your whole team" (homepage)

- H2 (verbatim): "One setup for your whole team"
- Tombol (verbatim): "SET UP YOUR TEAM"
- Isi detail section ini tidak tercatat lebih lanjut dalam laporan.

### 7.8 "Secure access, always in your control" (homepage)

- H2 (verbatim): "Secure access, always in your control"
- Butir (verbatim): "Your accounts, your rules", "Prompt injections get blocked", "Every action on record"

### 7.9 "Build it into your agent" (homepage)

- H2 (verbatim): "Build it into your agent"
- Tombol (verbatim): "EXPLORE THE PLATFORM"
- Demo terminal/briefing Notion agen (animasi, tombol "Pause demo" kedua, tidak diklik).
- Teks demo (verbatim): "Prepare me for tomorrow's call with Acme…"
- Teks demo (verbatim): "Renewal at $48k, up for signature on the 30th" — "$48k" adalah CONTOH demo, bukan harga produk (beri label contoh di replika).
- Panel demo diganti panel placeholder berlabel.

### 7.10 "Works with any framework" (homepage)

- H2 (verbatim): "Works with any framework"
- Tab framework (verbatim): OpenAI (terpilih saat observasi), Anthropic, Vercel AI SDK, Google, LangChain, "More"
- Blok kode (verbatim): "npm install @northstackone/core@northstackone/openai"
- Tombol (verbatim): "START BUILDING", "READ THE DOCS"

### 7.11 "Built for enterprise deployment" (homepage)

- H2 (verbatim): "Built for enterprise deployment"
- Tombol (verbatim): "EXPLORE ENTERPRISE", "TALK TO SALES"
- Panel (verbatim): "Revenue copilot", "Priya Shah", "Updated the Acme deal / Allowed", "Tried to delete a ticket / Blocked"
- Kontrol customer story — TIDAK diklik saat observasi; direplika sebagai panel berlabel, bukan pemutar video:
  - "Watch Glean customer story"
  - "Watch Browser Use customer story"
  - "Read Pelago Health customer quote"

### 7.12 "One place to govern every agent in your company." (homepage)

- H2 (verbatim): "One place to govern every agent in your company."
- Butir (verbatim): "Works with your identity provider", "Certified security controls", "SOC 2 Type II and ISO 27001", "Visit Trust center", "Northstack One Cloud / Your own VPC / Fully self-hosted", "7 days to 1 year", "Dedicated support"

### 7.13 FAQ homepage

- H2 (verbatim): "Frequently asked questions"
- 12 pertanyaan terlipat (accordion). Tiga contoh yang tercatat (verbatim):
  1. "Do I have to switch to a new AI to use Northstack One?"
  2. "How much does Northstack One cost?"
  3. "I'm an AI agent. How do I sign up for Northstack One?"
- 9 pertanyaan lainnya tidak tercatat dalam laporan (judul dan jawabannya tidak dibuka saat observasi).
- Accordion tidak diklik; jawaban tidak tercatat.

### 7.14 CTA + newsletter + footer (homepage)

- CTA H2 (verbatim): "Give your AI what it needs to finish the job"
- Tombol CTA (verbatim): "CONNECT YOUR AI", "SEE IT WORK"
- Newsletter: H2 (verbatim) "Subscribe to our newsletter"; field "Email address" (wajib); tombol "Subscribe"; catatan "Newsletter and product updates. Privacy policy."
- Footer 5 kolom (verbatim): PRODUCTS / RESOURCES / SOLUTIONS / FOR AGENTS / COMPANY.
  - Kolom COMPANY mencakup (verbatim): "CAREERS", "TRUST", "CONTACT US", "SUPPORT", "TERMS", "PRIVACY POLICY".
  - Tautan di kolom PRODUCTS / RESOURCES / SOLUTIONS / FOR AGENTS tidak tercatat dalam laporan.
- Sosial (verbatim): X (Twitter), LinkedIn, GitHub, Discord, YouTube.
- Copyright (verbatim): "© Northstack One 2026"
- Tidak ada link "About" di header atau footer.

### 7.15 Pricing — For You

- Judul tab: "Northstack One For You Pricing | Northstack One"
- Tema: TERANG.
- Toggle: "FOR YOU / PLATFORM" (FOR YOU aktif).
- H1 (verbatim): "Start for free. Upgrade when your team grows."
- Subtext (verbatim): "Connect your apps to Claude, Codex, Cursor and more."
- Harga hanya memakai simbol "$"; tidak ada simbol mata uang lain yang terlihat.
- Plan Free — "$0", "No credit card required", "Up to 3 members", "10,000 tool calls / month", "2,000+ apps", "$2 in credits, one time", tombol "START FOR FREE".
- Plan Standard — label "COMING SOON", "$18 per seat / mo.", "Your whole team", "$18 in credits per seat, every month", "10,000 tool calls per seat / month", "Firewall, SSO, and zero data retention", "Any number of custom MCP servers", tombol "COMING SOON" (disabled).
- Plan Enterprise — "Custom", "Bring your own cloud (BYOC)", "Custom connectors for internal apps", "SCIM provisioning and audit logs", "Stream logs to your SIEM", "Forward-deployed engineers", "Dedicated Slack channel and SLAs", tombol "CONTACT SALES".
- Tabel perbandingan (verbatim, sepotong yang teramati):
  - Tool calls: "10,000" / "10,000 per seat then $0.005 per call" / "Custom"
  - "Google Maps … From $0.01 / call"
  - "Instant tools … Pay with credits"
  - "Firewall … Included $0.50 per 1M tokens on plain-English policies" (Standard)
- FAQ: H2 "Frequently asked questions" (6 pertanyaan, terlipat; judul pertanyaan tidak tercatat).
- CTA bawah (verbatim): "Your agents decide. We make it happen.", tombol "BOOK A DEMO", "TRY Northstack One TODAY".

### 7.16 Pricing — Platform

- Judul tab: "Platform Pricing | Northstack One"
- Tema: GELAP.
- Toggle: "FOR YOU / PLATFORM" (PLATFORM aktif).
- H1 (verbatim): "Pay for what you use."
- Subtext (verbatim): "Start free. Scale as your agents do."
- Harga hanya memakai simbol "$"; tidak ada simbol mata uang lain yang terlihat.
- Plan Free — "$0", "For teams getting started.", "No credit card required", "10,000 tool calls / month", "200+ apps", "$2 in credits, one time", tombol "START FOR FREE".
- Plan Starter — "$49 / mo.", "Up to 5 members", "100,000 tool calls / month", "$49 in credits included", tombol "START NOW".
- Plan Growth — "$299 / mo.", "Your whole team", "1,000,000 tool calls / month", "$299 in credits included", tombol "START NOW".
- Plan Enterprise — "Custom", "$10M tool calls or more", "Unlimited members", "Custom pricing for high-volume use", tombol "TALK TO SALES".
- Tarif "Pay for what you use" (verbatim, seperti tercantum):
  - "$0.005 / tool call"
  - "$0.01 / call" (Google Maps)
  - "$0.02 / call" (Salesforce)
  - "$0.05 / call" (Salesforce — seperti tercantum; label Salesforce muncul dua kali dengan tarif berbeda)
  - "Top-ups start at $100"
- FAQ (7 pertanyaan, terlipat; judul pertanyaan tidak tercatat).
- CTA bawah dan newsletter sama seperti For You.
- ANOMALI: label "Salesforce" tercantum dua kali pada tarif pay-per-use ($0.02 dan $0.05 per call) — dipertahankan apa adanya sesuai laporan, bukan "diperbaiki".

### 7.17 Blog

- Judul tab: "Blog | Northstack One"
- Tema: GELAP.
- H1 (verbatim): "Blog"
- H2 (verbatim): "Featured" — 6 kartu.
- Filter (verbatim, dengan jumlah): "All 27", "AI Agents 8", "Northstack One 2", "Engineering 8", "Release 11", "Security 2", "Updates 2".
- Post yang teramati (6 kartu Featured, berurutan):
  1. "Nov 23, 2026 Introducing Northstack One BYOC" — Brendan O'Leary, RELEASE, SECURITY
  2. "Nov 5, 2026 Replacing our Postgres queue at 45 million polls a day"
  3. "Oct 21, 2026 Introducing Northstack One Firewall"
  4. "Oct 8, 2026 Northstack One Instant: your agents can now pay for their own tools"
  5. "Sep 22, 2026 Yang: the software factory behind Northstack One's toolkits"
  6. "Sep 17, 2026 Build reactive integrations with Northstack One webhook triggers"
- Daftar berlanjut hingga post 25 Apr 2024 (daftar lengkap di luar 6 kartu tidak tercatat).
- Harga: tidak ada harga, kecuali "$" di judul post yang ditampilkan, mis. "We raised $29M to build skills that evolve with your agents" (22 Jul 2025) — "$29M" adalah bagian dari judul post, bukan harga produk.
- Bawah halaman: H2 "Your agents decide. We make it happen.", tombol "BOOK A DEMO", "TRY Northstack One TODAY".
- Newsletter blog: "Get new posts in your inbox — Subscribe for the latest from the Northstack One blog.", field "Email address", tombol "Subscribe".

### 7.18 Contact

- Judul tab: "Contact | Northstack One"
- Hero gradien biru muda.
- H1 (verbatim): "Talk to Northstack One"
- Subtext (verbatim): "Tell us what you're building and where your agents need to take action. We'll come back with a plan for the tools, auth, and rollout that fit your stack, not a pitch deck."
- Label (verbatim): "TRUSTED BY" (logo).
- Statistik (verbatim): "1B+ TOOL CALLS", "1M+ DEVELOPERS", "2,000+ APPS".
- Keamanan (verbatim): "SOC 2 Type II", "Scoped OAuth", "Every tool call logged", "SSO & SCIM".
- Teks (verbatim): "Existing customer or support question? Support · Just exploring? Docs"
- Form kontak (terlihat, tidak diisi; tombol tidak diklik; form tidak dikirim):
  - "NAME (REQUIRED)" — placeholder "Your name"
  - "WORK EMAIL (REQUIRED)" — placeholder "hello@northstackone.example"
  - "COMPANY SIZE (REQUIRED)" — radio: "1 - 20", "21 - 50", "51 - 100", "101 - 1,000", "1,000+"
  - "WHAT ARE YOU LOOKING TO DO WITH Northstack One? (REQUIRED)" — radio: "Add integrations to an AI product", "Roll out AI to my organization", "Explore a commercial partnership", "None of the above"
  - "HOW CAN WE HELP YOU? (REQUIRED)" — textarea, placeholder "Tell us about your current stack, use case, and how you'd like to use our products."
  - Tombol: "SEND REQUEST"
  - Catatan: "We use this to route your request to the right team."
- Tidak ada harga di halaman ini.

### 7.19 Careers (eksternal Ashby)

- URL: https://northstackone.example — judul "Northstack One Jobs", halaman putih.
- Header (verbatim): "Open Positions (30)", "Full time (30)".
- Departemen: Engineering (16), Research (2), GTM (10), Operations (3), Product (1).
- Lokasi: sf (25), Bangalore (4), Remote (US: PST or EST) (1).
- Tipe: "On-site (29)", "Remote (1)".
- Teks (verbatim): "We raised a $25M Series A from Lightspeed", "join us at our office in San Francisco".
- Contoh peran (verbatim, tanpa gaji — tidak ada gaji yang ditampilkan):
  - "Deployed Systems Engineer", "Engineering Support Lead", "Enterprise Product Engineering Lead", "Forward Deployed Engineer (New Grad)", "Member of Technical Staff - Enterprise Platform", "Account Executive - Digital Natives", "Founding BDR", "APM - integrations", "<insert your dream job here>".
- Replika: halaman sederhana "Open Positions (30)" + contoh peran di atas, dengan catatan tautan eksternal ke northstackone.example
- Tidak ada gaji/harga yang ditampilkan.

### 7.20 Docs

- URL: https://northstackone.example — judul "Build and operate AI agents | Northstack One Documentation", tema gelap.
- H1 (verbatim): "Build agents with Northstack One."
- Subtext (verbatim): "Give your agents tools, managed authentication, and secure execution across 1,500+ apps."
- Tombol/link (verbatim): "Agent setup", "Copy prompt".
- Nav atas (verbatim): pemilih produk "PLATFORM", "Docs", "Knowledge Base", "Examples", "Toolkits", "Reference", "Search ⌘ K", "Ask AI ⌘ I", GitHub, X, "Playground".
- Sidebar kiri:
  - GET STARTED: "Agent setup", "Quickstart", "SDKs and frameworks"
  - BUILD: "Sessions", "Using sessions via MCP", "Toolkits & Tools", "Hooks", "Governance", "Authentication", "Skills", "Triggers"
  - CUSTOMIZE, SHIP, SECURITY AND COMPLIANCE, REFERENCE AND MIGRATION (isi item tidak tercatat dalam laporan).
- H2 (verbatim): "Start with the product that fits your work."
  - Kartu: "Northstack One PLATFORM — Add Northstack One into your agent or app." dan "Northstack One FOR YOU — Use Northstack One yourself with agents you already have."
- H2 (verbatim): "Everything you need to ship production agents."
  - Butir (verbatim): "Tools that resolve by intent.", "Act for users without exposing their tokens.", "Listen to anything, anywhere.", "Run arbitrary code, safely."
- Link (verbatim): "Quickstart — A working agent in five steps.", "API Reference", "Examples", "Changelog", "Toolkits", "Platform Dashboard".
- Tidak ada harga.

### 7.21 About — halaman 404

- URL: https://northstackone.example — TIDAK ADA halaman About; yang tampil adalah 404.
- H1 (verbatim): "404 – Page Not Found"
- Raksasa "404" di halaman desktop retro HITAM.
- Tujuh dialog "Northstack One — error" bertumpuk, masing-masing dengan tombol "OK" (tidak diklik). Pesan ketujuh dialog (verbatim, berurutan):
  1. "404 - Page not found."
  2. "The page you requested does not exist."
  3. "The requested URL was not found on this server."
  4. "Error 404: Resource cannot be located."
  5. "Page not found. That's an error."
  6. "The specified path does not exist."
  7. "This page may have been moved or deleted."
- Taskbar (verbatim): "5:00 PM 4/5/2026", "← northstackone.example"
- Teks (verbatim): "Agent recovery / Where to look next"
- Link (verbatim): "Agent index", "XML sitemap", "Documentation", "Toolkit directory"
- Tidak ada harga.
- Replika sebagai halaman 404 bermerek; dialog tidak perlu interaktif penuh.

### 7.22 Form newsletter (homepage, kedua halaman pricing, blog)

- Field: "Email address" (wajib).
- Tombol: "Subscribe".
- Catatan: "Newsletter and product updates. Privacy policy."
- Form tidak diisi dan tidak dikirim saat observasi.

## 8. KOMPONEN & INTERAKSI

- Header: nav statis; "DOCS" menuju docs; "PRICING" menuju /pricing/for-you; "LOG IN" dan "GET STARTED – FREE" tidak diklik (di balik sign-in, tidak direplika isinya).
- Hero H1: frasa akhir berputar (lihat §8A).
- Demo triase dan demo terminal: panel demo animasi dengan tombol "Pause demo" (dua tombol, tidak diklik).
- Tab fitur "Don't settle…" (3 tab): perilaku klik tidak terverifikasi (tidak diklik).
- Tab framework (OpenAI / Anthropic / Vercel AI SDK / Google / LangChain / "More"): OpenAI terpilih saat observasi; perilaku klik tab lain tidak terverifikasi.
- FAQ (homepage 12, pricing For You 6, pricing Platform 7): accordion terlipat; tidak diklik, jawaban tidak tercatat.
- Toggle pricing "FOR YOU / PLATFORM": beralih antara /pricing/for-you (terang) dan /pricing/platform (gelap); perilaku klik toggle tidak tercatat secara terpisah (kedua URL dibuka langsung).
- Filter blog: "All 27" / "AI Agents 8" / "Northstack One 2" / "Engineering 8" / "Release 11" / "Security 2" / "Updates 2" — perilaku klik tidak terverifikasi.
- Pencarian "Search (⌘K / Ctrl+K)" dan "Ask AI" di Docs: tidak dibuka.
- Kontrol "Watch Glean customer story", "Watch Browser Use customer story", "Read Pelago Health customer quote": tidak diklik; direplika sebagai panel berlabel, bukan pemutar video.
- Form Contact dan newsletter: terlihat, tidak diisi; tombol "SEND REQUEST" / "Subscribe" tidak diklik; form tidak dikirim.
- Tombol "COMING SOON" (Standard, For You): disabled.
- Scroll-reveal / efek hover: tidak tercatat (tidak diukur secara terpisah).
- Cookie banner / pop-up / modal: TIDAK ADA yang terlihat di homepage/pricing/blog/contact/docs/careers, kecuali tujuh dialog "Northstack One — error" di halaman 404 /about.

## §8A. ANIMASI / GERAKAN

Satu baris per gerakan. Status: V = terverifikasi, B = belum teramati, X = tidak ada di situs.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Frasa akhir H1 hero berputar | Pemuatan / berjalan otomatis | Frasa akhir H1 berubah berturut-turut: "2,000+ apps" ↔ "a browser" ↔ "skills" (teks transisi tumpang tindih "2,000+ apps a browser" di DOM); interval rotasi tidak tercatat — replika memakai interval 4 detik sebagai pilihan build yang diungkap | tidak tercatat | V |
| 2 | Demo triase Slack/Sentry/Linear beranimasi | Pemuatan section / berjalan otomatis | Demo triase berjalan (pesan triase dan hasil "Filed 3 new issues…" tampil); tombol "Pause demo" tidak diklik | tidak tercatat | V |
| 3 | Demo terminal/briefing Notion agen beranimasi | Pemuatan section / berjalan otomatis | Demo terminal berjalan (briefing agen tampil); tombol "Pause demo" kedua tidak diklik | tidak tercatat | V |
| 4 | Tab fitur "Don't settle…" (3 tab) | Klik tab | Panel konten berganti sesuai tab yang dipilih ("Tested skills for recurring work" / "A computer for the heavy work" / "Instant tools, no sign-ups") | tidak tercatat | B |
| 5 | Tab pemilih framework (OpenAI / Anthropic / Vercel AI SDK / Google / LangChain) | Klik tab | Panel/blok kode berganti sesuai framework yang dipilih; OpenAI terpilih saat observasi | tidak tercatat | B |
| 6 | Accordion FAQ homepage (12 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka menampilkan jawaban; jawaban tidak tercatat | 320ms cubic-bezier(.32,.72,0,1) (disclosure-panel-in) | B |
| 7 | Accordion FAQ pricing (For You 6, Platform 7 pertanyaan) | Klik pertanyaan | Pertanyaan terbuka menampilkan jawaban; judul dan jawaban tidak tercatat | 320ms cubic-bezier(.32,.72,0,1) (disclosure-panel-in) | B |
| 8 | Toggle pricing "FOR YOU / PLATFORM" | Klik toggle | Tampilan beralih antara plan For You (terang) dan Platform (gelap) | tidak tercatat | B |
| 9 | Filter blog (All / AI Agents / Northstack One / Engineering / Release / Security / Updates) | Klik filter | Daftar post tersaring sesuai kategori yang dipilih | tidak tercatat | B |
| 10 | Pencarian "Search (⌘K / Ctrl+K)" dan "Ask AI" (Docs) | Klik / pintasan keyboard | Panel pencarian / AI terbuka; tidak dibuka saat observasi | tidak tercatat | B |
| 11 | Scroll-reveal / fade section | Scroll halaman | Section muncul saat masuk viewport | tidak tercatat | B |
| 12 | Efek hover (tombol, tautan, kartu) | Hover kursor | Perubahan visual saat hover | 150ms ease (default transition — --default-transition-duration:.15s) | B |
| 13 | Loader / preloader | Pemuatan halaman | TIDAK terlihat di halaman mana pun yang dibuka; tidak ada logo/teks/persentase/spinner yang teramati | tidak tercatat | X |
| 14 | Marquee strip "TRUSTED BY" | Pemuatan / berjalan | Logo tampak statis; tidak ada gerakan marquee yang terlihat | tidak tercatat | X |
| 15 | Pemutaran video di balik kontrol "Watch Glean/Browser Use customer story" | Klik kontrol "Watch…" | Tidak ada elemen video yang tercantum di halaman mana pun yang dibuka; kontrol tidak diklik; autoplay dan durasi tidak tercatat | tidak tercatat | X |
| 16 | Banner cookie / consent | Pemuatan halaman | Tidak ada banner cookie yang terlihat di halaman mana pun yang dibuka; tidak ada tombol cookie/consent yang diklik | tidak tercatat | X |

Terdokumentasi: 3 gerakan. Belum teramati: 13 gerakan/elemen.

## 9. ALUR

### 9.1 Alur navigasi pricing

1. Pengguna membuka /pricing (dialihkan ke /pricing/for-you, tema terang).
2. Pengguna memakai toggle "FOR YOU / PLATFORM" untuk melihat /pricing/platform (tema gelap).
3. Pengguna membaca plan dan tarif pay-per-use.
4. Langkah setelah klik tombol plan ("START FOR FREE", "START NOW", "CONTACT SALES", "TALK TO SALES"): tidak tercatat (tombol tidak diklik).

### 9.2 Alur form Contact

1. Pengguna membuka /contact.
2. Pengguna mengisi NAME → WORK EMAIL → COMPANY SIZE (radio) → WHAT ARE YOU LOOKING TO DO WITH Northstack One? (radio) → HOW CAN WE HELP YOU? (textarea).
3. Pengguna menekan "SEND REQUEST".
4. Langkah setelah submit: tidak tercatat (form tidak diisi; tombol tidak diklik).

### 9.3 Alur newsletter

1. Pengguna mengisi field "Email address" di homepage / pricing / blog.
2. Pengguna menekan "Subscribe".
3. Langkah setelah submit: tidak tercatat (form tidak diisi).

### 9.4 Alur halaman 404 /about

1. Pengguna membuka /about langsung (tidak ada link About di header/footer).
2. Halaman desktop retro hitam dengan raksasa "404" dan tujuh dialog "Northstack One — error" bertumpuk tampil.
3. Pengguna dapat menekan "OK" pada dialog atau memakai link "Agent index" / "XML sitemap" / "Documentation" / "Toolkit directory".
4. Perilaku klik "OK" dan tautan: tidak tercatat (tidak diklik).

### 9.5 Alur Docs

1. Pengguna membuka northstackone.example dari "DOCS".
2. Pengguna memilih produk (PLATFORM / FOR YOU) atau menelusuri sidebar GET STARTED / BUILD / CUSTOMIZE / SHIP / SECURITY / REFERENCE.
3. Isi halaman dokumen individual: tidak dibuka (di luar observasi).

## 10. RESPONSIF

- Observasi hanya desktop (browser desktop, Environment 1).
- Tata letak tablet: tidak tercatat / belum terverifikasi.
- Tata letak mobile: tidak tercatat / belum terverifikasi.
- Perilaku header, hero, panel demo, tab, dan tabel pricing di layar kecil: tidak tercatat — jangan ditebak.

## 11. YANG TIDAK ADA

- TIDAK ADA link "About" di header atau footer — /about menghasilkan 404.
- TIDAK ADA loader/preloader dengan logo, teks, persentase, spinner, atau progress bar di halaman mana pun yang dibuka.
- TIDAK ADA elemen video di halaman mana pun yang dibuka; TIDAK ADA autoplay, tombol play yang ditekan, atau durasi yang diukur.
- TIDAK ADA banner cookie, pop-up, atau modal di homepage/pricing/blog/contact/docs/careers (kecuali tujuh dialog error di halaman 404 /about).
- TIDAK ADA harga dalam mata uang selain simbol "$" di halaman mana pun yang dibuka; TIDAK ADA pemilih mata uang.
- TIDAK ADA halaman pricing di /pricing (dialihkan ke /pricing/for-you).
- TIDAK ADA gaji di halaman Careers.
- TIDAK ADA marquee yang terlihat pada strip "TRUSTED BY".
- TIDAK ADA halaman Contact umum terpisah selain /contact; TIDAK ADA halaman About yang berfungsi.
- TIDAK ADA alamat jalan, email, atau nomor telepon di footer yang tercatat.
- TIDAK ADA preview gambar yang digenerate untuk replika ini (atas perintah Jo 25 Nov 2026).

## 12. YANG BELUM PASTI

- **Interval rotasi frasa H1 hero:** tidak tercatat. Replika memakai interval 4 detik sebagai pilihan build yang diungkap — bukan nilai teramati.
- **Durasi dan easing semua animasi:** tidak tercatat (rotasi hero, demo triase, demo terminal, scroll/fade).
- **Teks terpotong (jangan lengkapi dengan karangan):**
  - Demo triase: "Go through this week's bug reports in #support and Sentry, and file the real ones as prioritised Lin…" [terpotong — tidak tercatat]
  - Beberapa kutipan blog berakhir "…" di halaman (tidak tercatat seluruhnya).
- **FAQ:** jawaban 12 pertanyaan homepage, 6 pertanyaan pricing For You, dan 7 pertanyaan pricing Platform tidak tercatat (accordion tidak dibuka); 9 dari 12 pertanyaan homepage juga tidak tercatat judulnya.
- **Tab:** isi panel tiap tab fitur "Don't settle…" dan tiap tab framework selain OpenAI tidak tercatat; perilaku klik tidak terverifikasi.
- **Demo:** timing demo triase dan demo terminal, serta perilaku tombol "Pause demo", tidak tercatat (tidak diklik).
- **Video/customer story:** apakah ada pemutar video di balik kontrol "Watch Glean/Browser Use customer story" tidak terverifikasi (tidak diklik); durasi dan autoplay tidak tercatat.
- **Menu PRODUCTS / SOLUTIONS / RESOURCES:** isi dropdown tidak dibuka dan tidak tercatat.
- **Post blog individual, customer stories, dan link footer** selain yang dibuka: tidak tercatat.
- **Footer:** tautan di kolom PRODUCTS / RESOURCES / SOLUTIONS / FOR AGENTS tidak tercatat.
- **Docs:** isi item sidebar CUSTOMIZE / SHIP / SECURITY AND COMPLIANCE / REFERENCE AND MIGRATION tidak tercatat; isi halaman dokumen individual tidak dibuka.
- **Blog:** daftar post lengkap di luar 6 kartu Featured tidak tercatat; kategori tiap post di luar BYOC tidak tercatat.
- **Apa pun di balik sign-in** ("LOG IN", "GET STARTED – FREE"): tidak tercatat.
- **Tata letak mobile/tablet:** tidak tercatat.
- **Tarif Platform ganda:** label "Salesforce" muncul dua kali ($0.02 dan $0.05 per call) seperti tercantum — perlu cek ulang di situs asli apakah yang satu seharusnya layanan lain.
