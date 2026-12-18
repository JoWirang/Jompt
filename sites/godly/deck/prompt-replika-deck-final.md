# Prompt Replika Final — Driftless Press

- **URL:** https://driftlesspress.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Ringkasan audit / observasi

Driftless Press (driftlesspress.example) adalah landing page SaaS DevTools AI berlatar hampir hitam dengan heading putih besar tebal, body abu pucat, tombol CTA hijau dan tanda centang hijau kecil. Hero berisi label "NEW: AGENTIC PAYMENTS", H1 "Agents that connect where APIs don't", dan preview dashboard produk gelap dengan tile metrik verbatim ("Task Volume 11,298 +12.4%", "Success Rate 97.7% +0.6%", "Task Run Errors 268 8.2%", "Credentials Created 326 21.0%", "Data as of Sep 29, 10:49 AM EDT") serta tabel Task Type/Tasks/Success ("Document Delivery", "Balance Check", "Invoice Download"). Tidak ada animasi yang terverifikasi bergerak — dinding logo dan dashboard disajikan sebagai strip scrolling / preview statis, tapi tidak ada gerakan yang terverifikasi frame-to-frame, jadi tidak ada gerakan yang diklaim. Banner cookie "We value your privacy" muncul di reload (bukan load pertama) dan berlanjut ke halaman Pricing, di mana ia sebagian menutupi tombol "Get Started" plan Free; tidak ada tombolnya yang diklik. Body kartu "portal problem" dan langkah How it works terpotong di tampilan teks live — ditulis sampai titik terpotongnya, tidak dilengkapi; teks dua kartu customer stories selanjutnya tidak terbaca. Halaman Pricing lengkap: 4 plan (Free $0, Starter $25/mo, Pro $250/mo, Enterprise Custom) + tabel "Compare plans" lengkap + 14 judul FAQ (jawaban tertutup). Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Banyak halaman.** Halaman yang ditiru: homepage (https://driftlesspress.example) + halaman Pricing (https://driftlesspress.example dicapai lewat nav "Pricing").
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Product (dropdown), Use Cases (dropdown), Resources (dropdown), Enterprise, Docs, dan semua link footer (Auth, Agents, Tasks & Automation, Observability, Changelog, Bill Fetch, Card Switch, Internal Workflows, Agentic Payments, Product Integrations, Spend Management, Skills, Blog, Partners, Brand, Trust Center, About, Customers, Careers, Security, Contact, X, LinkedIn, Instagram, Privacy, Terms, End-User Privacy).
- Tidak ada halaman di balik login yang dibuka; tombol "Sign In" tidak dipakai.

## Spesifikasi lengkap

### 1. IDENTITAS

- **Nama situs:** Driftless Press
- **URL:** https://driftlesspress.example
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI)
- **Tanggal observasi:** Kamis 26 Nov 2026

### 2. PETA SITUS

- **Banyak halaman.** Halaman yang ditiru: homepage (https://driftlesspress.example) + halaman Pricing (https://driftlesspress.example dicapai lewat nav "Pricing").
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Product (dropdown), Use Cases (dropdown), Resources (dropdown), Enterprise, Docs, dan semua link footer (Auth, Agents, Tasks & Automation, Observability, Changelog, Bill Fetch, Card Switch, Internal Workflows, Agentic Payments, Product Integrations, Spend Management, Skills, Blog, Partners, Brand, Trust Center, About, Customers, Careers, Security, Contact, X, LinkedIn, Instagram, Privacy, Terms, End-User Privacy).
- Tidak ada halaman di balik login yang dibuka; tombol "Sign In" tidak dipakai.

### 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama homepage: hampir hitam di seluruh halaman.
- Teks utama: putih.
- Body copy: abu pucat.
- Aksen: hijau (tombol CTA hijau, tanda centang hijau kecil).
- Kartu: abu gelap dengan border tipis terang.
- Tombol CTA utama: hijau (teks putih/gelap tidak dicatat lebih detail); tombol sekunder gelap ("Contact Sales").
- Banner cookie: kartu gelap di kiri bawah.

### 4. TIPOGRAFI

Nama font tidak dicatat (tidak ada nama font yang dipublikasikan). Yang teramati:

- Heading: huruf biasa besar tebal (sans geometris bersih, tebal).
- Body copy: huruf biasa lebih kecil (sans, regular).
- Label kecil: huruf kapital.
- Berat font yang teramati: heading tebal, body regular.

### 5. LAYOUT UMUM

- Homepage satu halaman panjang, scroll vertikal, lebar desktop (viewport observasi 1919 × 998).
- Header di atas dengan logo kiri, menu tengah, tombol "Contact Sales" dan "Sign In" kanan.
- Hero dengan label kecil, H1 besar, subtext, dua tombol, lalu preview dashboard produk gelap di bawahnya.
- Seksi-seksi berurutan dari atas ke bawah (lihat §6), termasuk dinding logo, kartu masalah portal, How it works (4 langkah), baris fitur, tab produk, customer stories, enterprise, CTA final, footer.
- Halaman Pricing: H1, empat kartu plan berdampingan, tabel "Compare plans", FAQ (pertanyaan saja).
- Footer gelap dengan kolom-kolom link dan kotak "How Could I Use Driftless Press".
- Banner cookie kartu gelap di kiri bawah (muncul di reload, bukan load pertama).

### 6. URUTAN SECTION PER HALAMAN

#### Homepage (https://driftlesspress.example)

1. Header/nav
2. Hero (label "NEW: AGENTIC PAYMENTS", H1, subtext, 2 tombol, preview dashboard)
3. Dinding logo ("Trusted by AI-driven teams at")
4. "Your portal problem, solved" / "Integrating every portal is endless. Driftless Press already did it." (3 kartu)
5. How it works ("From API call to verified result in four steps", 4 langkah)
6. Baris fitur ("Vaulted credentials", "Agent auditing")
7. "Build your product's agent workforce" (tab produk, konten "Agents")
8. Customer stories ("Loved by teams that ship agents")
9. "Enterprise-grade, from the start" (bullet)
10. CTA final ("Put agents to work in your product.")
11. Footer
12. Banner cookie (muncul di reload, kiri bawah)

#### Halaman Pricing (https://driftlesspress.example)

1. Header/nav (sama dengan homepage)
2. H1 "Pricing"
3. Empat kartu plan (Free, Starter, Pro, Enterprise)
4. Tabel "Compare plans"
5. FAQ (14 pertanyaan, jawaban tertutup)
6. Footer (sama dengan homepage)
7. Banner cookie (berlanjut dari homepage; sebagian menutupi tombol "Get Started" plan Free)

### 7. PER SECTION

#### Homepage

**Header/nav**

- Logo: "Driftless Press".
- Menu: "Product" (dropdown), "Use Cases" (dropdown), "Resources" (dropdown), "Enterprise", "Pricing", "Docs ↗".
- Kanan: tombol gelap "Contact Sales" dan tombol hijau "Sign In".

**Hero**

- Label kecil: "NEW: AGENTIC PAYMENTS" (dengan panah).
- H1: "Agents that connect where APIs don't".
- Subtext, verbatim: "Give your product an AI agent that logs into any portal, runs tasks, and returns structured results — with credentials vaulted, actions audited, and every source covered by 100+ prebuilt connectors."
- Tombol: hijau "Get Started" dan "Book a Demo".
- Preview dashboard produk gelap di bawahnya:
  - Tab: "Console", "Agents", "Tasks", "Credentials".
  - Rentang tanggal: "Aug 30 – Sep 29".
  - Tile metrik: "Task Volume 11,298 +12.4%", "Success Rate 97.7% +0.6%", "Task Run Errors 268 8.2%", "Credentials Created 326 21.0%".
  - "Data as of Sep 29, 10:49 AM EDT".
  - Tabel berjudul "Task Type", "Tasks", "Success" dengan baris termasuk "Document Delivery", "Balance Check", "Invoice Download".

**Dinding logo**

- Label: "Trusted by AI-driven teams at".
- Logo yang terlihat: Ramp, Mercury, Brex, Mesh, Spendesk, FinQuery, HighRadius, dan logo terakhir terpotong di tepi kanan (hanya sebagian terlihat, tidak diidentifikasi — namanya BELUM TERAMATI).

**"Your portal problem, solved"**

- Heading: "Your portal problem, solved" / "Integrating every portal is endless. Driftless Press already did it."
- Tiga kartu (body terpotong di tampilan teks live, ditulis sampai titik terpotong):
  - "The coverage problem" — "Every portal is different. 100+ integrations…" [terpotong di sini — sisanya BELUM TERAMATI].
  - "The authentication problem" — "Your users' credentials are sensitive…" [terpotong di sini — sisanya BELUM TERAMATI].
  - "The reliability problem" — "Portals change without warning…" [terpotong di sini — sisanya BELUM TERAMATI].

**How it works**

- Heading: "How it works" / "From API call to verified result in four steps".
- Empat langkah (body terpotong di tampilan live, ditulis sampai titik terpotong):
  - "1 Create a task" — "Send one API call with a credential and task definition…" [terpotong di sini — sisanya BELUM TERAMATI].
  - "2 Agent signs in and runs" — "Driftless Press's agent authenticates with your users' stored credentials, navigates the portal, and completes the task…" [terpotong di sini — sisanya BELUM TERAMATI].
  - "3 Verified result" — "Every run is verified against your success criteria…" [terpotong di sini — sisanya BELUM TERAMATI].
  - "4 Structured output" — "Results return as structured JSON, documents, and audit events…" [terpotong di sini — sisanya BELUM TERAMATI].

**Baris fitur**

- "Vaulted credentials" — "Own your users' credentials. Auth Component lets you collect and verify credentials — without ever handling passwords." — Link: "Learn more about Auth".
- "Agent auditing" — "Evidence, not black box. Every action, screenshot, and reasoning trace is recorded — so you can see exactly what an agent did, and why." — Link: "Learn more about Observability".

**"Build your product's agent workforce"**

- Heading: "Build your product's agent workforce".
- Tab produk: "Agents", "Tasks", "Workflows", "Auth Component", "Observability", "Triggers", "CLI & MCP" — konten yang ditampilkan untuk "Agents": "Deploy agents for every job — A fleet of specialized agents runs tasks like bill fetch, document delivery, and card switch." — Link: "Learn more about Agents".
- Konten tab lain BELUM TERAMATI (tab tidak diklik).

**Customer stories**

- Heading: "Loved by teams that ship agents".
- Kutipan 1: "Driftless Press took our integration roadmap from months to days. They handle auth, retries, and portal quirks — we just call an API." — "Sahil Gandhi, Co-founder & CEO, Clair".
- Kartu kedua dimulai: "We can support any portal our customers use…" [terpotong di sini — sisanya BELUM TERAMATI].
- Kartu ketiga: "Driftless Press's stealth mode is the only one that consistently worked…" [terpotong di sini — sisanya BELUM TERAMATI].
- Teks dua kartu selanjutnya tidak terbaca di tampilan yang diambil — BELUM TERAMATI.

**"Enterprise-grade, from the start"**

- Heading: "Enterprise-grade, from the start".
- Bullet: "SOC 2 Type II", "HIPAA", "PCI DSS Level 1", "Stealth Mode", "SAML SSO", "SCIM", "Sensitive Tasks", "Static IPs".
- Link: "Learn more about Trust Center".

**CTA final**

- Heading: "Put agents to work in your product." — "Start building or talk to us about scale."
- Tombol: "Get Started" dan "Talk to Sales".

**Footer**

- Kolom "Product": Auth, Agents, Tasks & Automation, Observability, Pricing, Changelog.
- Kolom "Use Cases": Bill Fetch, Card Switch, Internal Workflows, Agentic Payments, Product Integrations, Spend Management.
- Kolom "Resources": Docs, Skills, Blog, Partners, Brand, Trust Center.
- Kolom "Company": About, Customers, Careers, Security, Enterprise.
- Kolom "Connect": Contact, X, LinkedIn, Instagram.
- Kotak "How Could I Use Driftless Press" dengan "Claude Ask Claude", "ChatGPT Ask ChatGPT" dan tombol "Copy prompt".
- "© 2026 Driftless Press Software Inc. All rights reserved."; "All Systems Operational"; bahasa "English"; "Privacy", "Terms", "End-User Privacy".

**Banner cookie**

- Kartu gelap di kiri bawah, muncul di reload (bukan di load pertama) dan berlanjut ke halaman Pricing.
- Judul: "We value your privacy".
- Teks: "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies."
- Tombol: "Customise", "Reject All", "Accept All". Tidak ada yang diklik.
- Di halaman Pricing, banner sebagian menutupi tombol "Get Started" plan Free.

#### Halaman Pricing (https://driftlesspress.example)

**H1**

- "Pricing".

**Empat kartu plan**

- "Free" — "$0" — "Try Driftless Press on real portals." — "$5 included usage, One time usage, 1 Concurrent agent, 10 min session length, 7-day data retention, Email support" — "Get Started".
- "Starter" — "$25 /mo" — "For teams getting started with agents." — "$25 included usage, 3 Concurrent agents, 30 min session length, 30-day data retention, Email support" — "Get Started".
- "Pro" — "$250 /mo" — "Scale for production." — "$250 included usage, 25 Concurrent agents, 1 hour session length, 30-day data retention, Priority email support" — "Get Started".
- "Enterprise" — "Custom" — "Custom infrastructure and terms." — "Custom concurrent agents, Advanced stealth mode, Custom session length, 90-day data retention, SAML SSO, Premium + integration support" — "Contact Sales".

**Tabel "Compare plans"** (Free / Starter / Pro / Enterprise)

- Concurrent Agents: 1 / 3 / 25 / Custom.
- Credentials: Unlimited di semua plan.
- Sources: Unlimited di semua plan.
- Included usage: "$5 one time" / "$25 /mo" / "$250 /mo" / Custom.
- "Task run, start": $0.05 / $0.05 / $0.05 / Custom.
- "Task run, successful result": $0.50 / $0.50 / $0.50 / Custom.
- Max Session Length: "10 min" / "30 min" / "1 Hour" / Custom.
- Spend limits: Included di semua plan.
- Managed stealth proxy: Included di semua plan.
- Static IPs: kosong di Free/Starter/Pro, "Add-on" di Enterprise.
- Custom headers: kosong di Free/Starter/Pro, "Add-on" di Enterprise.
- Document delivered, per document: $0.10 / $0.10 / $0.10 / Custom.
- Extraction, per document plus per page: "$0.10 + $0.05 per page" di Free/Starter/Pro, Custom di Enterprise.
- Deduplication, per file checked: $0.15 / $0.15 / $0.15 / Custom.
- File storage, per GB uploaded: $0.25 / $0.25 / $0.25 / Custom.
- Workflows, Triggers, Auth Component, Live View Component, Interactions, Event destinations, CLI, MCP server, Slack app: "Included" di keempat plan.
- Agentic payments, Account & payroll switch, Migration use cases: kosong di Free/Starter/Pro, "Included" di Enterprise.
- Credential Vault, Credential persistence, Credential geolocation, Tokenized fields, Payload encryption, Sensitive tasks, Roles and permissions: "Included" di semua plan.
- Stealth Mode: "Basic" / "Basic" / "Basic" / "Advanced".
- SSO: "Google & GitHub" / "Google & GitHub" / "Google & GitHub" / "SAML SSO".
- Directory Sync: kosong di Free/Starter/Pro, "Available" di Enterprise.
- Agent Auditing: "Screenshots + Reasoning" di semua plan.
- Data Retention: "7 days" / "30 days" / "30 days" / "90 days".
- Data storage: "90 days" di semua plan.
- SOC 2, HIPAA, PCI: kosong di Free/Starter/Pro, "Included" di Enterprise.
- Support: "Email" / "Email" / "Priority Email" / "Premium + Integration".

**FAQ**

- 14 pertanyaan, jawaban tertutup (baris pembuka terpotong di tampilan live):
  - "How does Driftless Press pricing work?"
  - "Do I pay for AI model usage?"
  - "What am I charged for on a task run?"
  - "Do I pay for browser time or proxies?"
  - "How is Driftless Press different from browser infrastructure pricing?"
  - "Am I charged when a task run fails?"
  - "What counts as a successful task run?"
  - "What happens when I use up my included usage?"
  - "How can I control my spend?"
  - "Does unused usage roll over?"
  - "What can I do on the Free plan?"
  - "Which plan is right for me?"
  - "What happens if I hit my concurrency limit?"
  - "Do you offer volume pricing or custom terms?"
- Link: "Contact sales".

### 8. KOMPONEN & INTERAKSI

- Animasi: tidak ada gerakan yang terverifikasi jelas di tampilan still — dinding logo dan dashboard disajikan sebagai strip scrolling / preview statis, tapi tidak ada gerakan yang terverifikasi frame-to-frame, jadi tidak ada gerakan yang diklaim.
- Banner cookie: muncul di reload (bukan load pertama), kartu gelap kiri bawah, berlanjut ke halaman Pricing; di Pricing sebagian menutupi tombol "Get Started" plan Free. Tidak ada tombolnya yang diklik.
- Tab produk ("Agents", "Tasks", "Workflows", "Auth Component", "Observability", "Triggers", "CLI & MCP"): hanya konten "Agents" yang tampil di laporan; konten tab lain BELUM TERAMATI (tab tidak diklik).
- Dropdown nav "Product", "Use Cases", "Resources": isi BELUM TERAMATI (tidak dibuka).
- FAQ: pertanyaan tampil sebagai daftar tertutup; jawaban tidak dibuka, tidak dikarang.
- Tidak ada harga plan di homepage — harga hanya di halaman Pricing.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Dinding logo sebagai strip scrolling (gerakan tidak terverifikasi frame-to-frame) | Scroll — homepage | BELUM TERAMATI | 40 detik linear infinite (scrollLeft/scrollRight, terukur dari CSS) |
| 2 | Banner cookie "We value your privacy" muncul di reload (bukan di load pertama) | Load kedua — kiri bawah (homepage + Pricing) | Terverifikasi | tidak tercatat |
| 3 | Banner cookie sebagian menutupi tombol "Get Started" plan Free | Load — halaman Pricing | Terverifikasi | tidak tercatat |
| 4 | Klik "Get Started" (hero) | Klik — hero homepage | BELUM TERAMATI | tidak tercatat |
| 5 | Klik "Book a Demo" (hero) | Klik — hero homepage | BELUM TERAMATI | tidak tercatat |
| 6 | Klik "Contact Sales" (header) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Klik "Sign In" (header) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Klik dropdown "Product" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 9 | Klik dropdown "Use Cases" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 10 | Klik dropdown "Resources" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 11 | Klik tab produk "Agents" / "Tasks" / "Workflows" / "Auth Component" / "Observability" / "Triggers" / "CLI & MCP" | Klik — "Build your product's agent workforce" | BELUM TERAMATI | tidak tercatat |
| 12 | Klik "Learn more about Auth" | Klik — "Vaulted credentials" | BELUM TERAMATI | tidak tercatat |
| 13 | Klik "Learn more about Observability" | Klik — "Agent auditing" | BELUM TERAMATI | tidak tercatat |
| 14 | Klik "Learn more about Agents" | Klik — "Build your product's agent workforce" | BELUM TERAMATI | tidak tercatat |
| 15 | Klik "Learn more about Trust Center" | Klik — "Enterprise-grade, from the start" | BELUM TERAMATI | tidak tercatat |
| 16 | Klik "Talk to Sales" | Klik — CTA final | BELUM TERAMATI | tidak tercatat |
| 17 | Klik "Get Started" (CTA final) | Klik — CTA final | BELUM TERAMATI | tidak tercatat |
| 18 | Klik tombol cookie "Customise" | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 19 | Klik tombol cookie "Reject All" | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 20 | Klik tombol cookie "Accept All" | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 21 | Klik "Get Started" kartu plan Free / Starter / Pro | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 22 | Klik "Contact Sales" kartu plan Enterprise | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 23 | Klik pertanyaan FAQ (14 pertanyaan, accordion) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 24 | Klik "Contact sales" (FAQ) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 25 | Klik "Copy prompt" (kotak "How Could I Use Driftless Press") | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 26 | Klik "Claude Ask Claude" / "ChatGPT Ask ChatGPT" | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 27 | Klik link footer (Product / Use Cases / Resources / Company / Connect) | Klik — footer | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 Terverifikasi, 25 Belum teramati. Durasi terukur dari inspeksi terminal: baris 1 (40 detik linear); durasi lain masih "tidak tercatat".

### 9. ALUR

- Tidak ada alur form / keranjang / checkout di situs ini.
- Alur produk yang digambarkan di "How it works" (4 langkah: Create a task → Agent signs in and runs → Verified result → Structured output) adalah deskripsi produk, bukan alur yang dijalankan di halaman observasi.

### 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (viewport 1919 × 998).
- Perilaku tablet/mobile BELUM TERAMATI — tidak ditebak.

### 11. YANG TIDAK ADA

- Tidak ada harga plan di homepage (hanya angka contoh dashboard); harga hanya di halaman Pricing.
- Tidak ada form login yang dibuka, keranjang, atau checkout.
- Tidak ada animasi yang terverifikasi bergerak (tidak ada gerakan yang diklaim).
- Tidak ada halaman di balik login yang dibuka.

### 12. YANG BELUM PASTI

- Body ketiga kartu "Your portal problem, solved" terpotong di tampilan teks live — kelanjutannya tidak teramati.
- Body keempat langkah How it works terpotong di tampilan teks live — kelanjutannya tidak teramati.
- Teks kartu customer stories ke-2 dan ke-3 terpotong; teks dua kartu selanjutnya tidak terbaca — semuanya BELUM TERAMATI.
- Nama logo terakhir di dinding logo (terpotong di tepi kanan) — tidak diidentifikasi.
- Konten tab produk selain "Agents" — tab tidak diklik.
- Isi dropdown nav "Product", "Use Cases", "Resources" — tidak dibuka saat observasi.
- Jawaban FAQ — tertutup, tidak dibuka.
- Efek klik semua tombol/link (lihat §8A) — BELUM TERAMATI.
- Gerakan dinding logo / dashboard — tidak terverifikasi frame-to-frame, jadi tidak diklaim.
- Perilaku tablet/mobile — BELUM TERAMATI.
- Detail warna tombol (teks tombol hijau) dan warna lainnya — hanya dideskripsikan dengan kata-kata; tidak ada kode hex yang dipublikasikan.

## Instruksi build

Bangun replika 1:1 dari spesifikasi di atas sebagai satu file HTML mandiri (inline CSS/JS, tanpa aset eksternal, tanpa gambar eksternal). Dua halaman (homepage + Pricing) dalam satu file, ganti view lewat nav "Pricing" (nav lain data-dead). Aturan keras:

- SALIN TEKS VERBATIM — jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil atau tanda baca. Teks yang terpotong di laporan ditulis persis sampai titik terpotongnya, dengan penanda "[terpotong di sini — sisanya BELUM TERAMATI]".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. JANGAN UBAH ANGKA, HARGA, TANGGAL.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner, newsletter, badge, atau label yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI: TIDAK ADA animasi gerakan yang diklaim (dinding logo dan dashboard tampil statis); FAQ tampil sebagai pertanyaan tertutup (jawaban tidak dikarang); tab produk menampilkan konten "Agents" saja dengan tab lain data-dead; banner cookie tampil di kedua view (menutupi sebagian tombol "Get Started" plan Free di Pricing) dengan tombol data-dead; semua tombol yang efek kliknya BELUM TERAMATI dibuat data-dead.
- JANGAN UBAH ARSITEKTUR HALAMAN. JANGAN PINDAH ELEMEN.
- Warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); jangan mengarang kode hex atau nama font.
- Jangan mengarang durasi animasi — durasi "tidak tercatat", kecuali strip scrolling logo 40 detik linear (§8A baris 1, terukur dari CSS).
- Logo (dinding logo) adalah gambar asli yang tidak bisa dipakai ulang: ganti dengan label teks deskriptif (nama logo sebagai teks; logo terakhir yang terpotong dicatat "[logo terakhir terpotong — BELUM TERAMATI]"), dan catat sebagai perbedaan di laporan verifikasi.
- Harga hanya di halaman Pricing — jangan invent harga di homepage.

## Catatan verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 27 baris (2 Terverifikasi / 25 BELUM TERAMATI); durasi terukur dari inspeksi terminal: baris 1 (40 detik linear); durasi lain masih "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif / monospace).
- Verbatim spot-check: spek dan build dicek terhadap laporan observasi batch 33.
- Perbedaan yang diketahui (lihat laporan beda): logo dinding logo diganti label teks deskriptif karena aset gambar asli tidak tersedia; dinding logo/dashboard tampil statis karena tidak ada gerakan yang terverifikasi; body paragraf yang terpotong ditulis persis sampai titik terpotongnya; FAQ hanya pertanyaan, jawaban tidak dikarang; perilaku tablet/mobile tidak ditiru.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

## #163 — Driftless Press (driftlesspress.example)

- **Sumber:** https://driftlesspress.example — dicek terminal 27 Nov 2026, homepage 59.597 byte, CSS 3 file, total 339.138 karakter.
- **Font:** Plain (6 @font-face, woff2 `fonts/Plain Regular/Medium/Bold/Italic/Light Regular/Medium Italic.woff2`); mono: 'SF Mono', 'Fira Code', Menlo, Consolas.
- **Warna token:** hex tersering #fff (74×), #2a2a2a (38×), #4ade80 (17×), #1a1a1a, #0D100F (12×), #6C4A99, #60917E, #1e2e28.
- **Elemen utama / inline style:** tidak ada inline style transition; tidak ada tag <form>. H1 class `hp-hero-title`.
- **Durasi & easing:**
  - Strip scrolling logo: `.row-left .scroll-items{animation:scrollLeft 40s linear infinite}` dan `.row-right .scroll-items{animation:scrollRight 40s linear infinite}` = **40 detik linear** (aturan terverifikasi) → §8A baris 1 (dinding logo sebagai strip scrolling).
  - Hero: heroBlurIn 600 ms, heroFadeIn 800 ms; blink 600 ms; typing 2000 ms; hpAgentPulse 1600 ms; consoleDotPulse 2000 ms; hpAmbientDrift 28s; heroGradientCycle 40s; hpAmbientCycle 50s; operateRowHighlight 15s; auth cycles 12s; vault 400–600 ms; hpcShimmer 2200 ms.
  - Durasi shorthand tersering: 300 ms (71×), 200 ms (49×), 150 ms (42×), 400 ms (35×), 600 ms (24×).
  - Easing tersering: cubic-bezier(0.22, 1, 0.36, 1) 18×, cubic-bezier(0.16, 1, 0.3, 1) 16×; ease 181×, ease-in-out 39×, linear 14×.
- **Layout & mobile:** breakpoint 769/861/901 px; class sm:/md:/lg: tidak ada di HTML mentah (CSS kustom, bukan Tailwind) → mobile "tidak tercatat" dari class. Radius 6px tersering (60×), 50% (58×), 4px (50×). prefers-reduced-motion: 8 aturan.
- **Yang BELUM TERAMATI (dari terminal):** durasi tab produk, dropdown nav, FAQ accordion, banner cookie muncul, dan durasi §8A lain. Hero blur/fade (600/800 ms) tidak dipasangkan ke baris §8A karena §8A tidak punya baris animasi hero.
