# Spesifikasi Replika — Traceline Press (Traceline Press)

- URL situs: https://tracelinepress.example (redirect ke https://tracelinepress.example)
- JENIS SITUS: SaaS / platform auth & identitas (authentication / identity platform)
- Tanggal observasi: Kamis 26 Nov 2026, 09:04–09:08 +03 (Asia/Riyadh), browser desktop (1919×998), observasi live langsung oleh Agot
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual, bukan nilai dari stylesheet.
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch15-2026-11-26.md` (bagian Traceline Press). Bangun HANYA dari laporan ini; situs aslinya tidak dibuka lagi untuk menambah.

## 1. IDENTITAS

- Nama situs: Traceline Press
- URL: https://tracelinepress.example → https://tracelinepress.example
- Jenis situs: SaaS / platform auth & identitas — "The standard for modern auth"
- Judul homepage: "Traceline Press"
- Tanggal observasi: 26 Nov 2026, 09:04–09:08 +03
- Loader: TIDAK ada di 7 halaman yang dibuka. Tidak ada logo, teks, persentase, spinner, atau progress bar yang terlihat saat load; setiap halaman langsung ke kontennya. Durasi: tidak tercatat.
- Branding: situs bermerek Traceline Press di seluruhnya; logo header adalah "Traceline Press", bukan Traceline Press.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage (Traceline Press) | https://tracelinepress.example | https://tracelinepress.example (redirect) |
| Pricing | https://tracelinepress.example | Header "Pricing", footer "Pricing" |
| About | https://tracelinepress.example | Footer "About" |
| Blog | https://tracelinepress.example | Footer "Blog" |
| Contact | https://tracelinepress.example | Footer "Contact" |
| Careers | https://tracelinepress.example | Footer "Careers" |
| Single Sign-On (produk) | https://tracelinepress.example | Footer "Enterprise SSO" |

Hierarki: homepage sebagai induk; Pricing, About, Blog, Contact, Careers, dan Single Sign-On sebagai halaman anak yang tertaut dari header/footer.

Halaman di balik sign-in ("Sign in", "Get started") TIDAK dibuka dan tidak ditiru isinya.

## 3. PALET WARNA

Semua hex di bawah ini adalah perkiraan visual dari observasi, bukan nilai dari stylesheet.

- Latar utama: putih `#FFFFFF` (perkiraan visual)
- Teks utama: hitam / near-black `#111111` (perkiraan visual)
- Teks sekunder / muted: abu-abu `#6B7280` (perkiraan visual)
- Garis / border: abu-abu muda `#E5E7EB` (perkiraan visual)
- Aksen: hitam (tombol utama gelap dengan teks putih, perkiraan visual); warna brand kustomiser: "Black", "Peach", "Periwinkle", "Blue" (nama warna tercatat, hex tidak tercatat)
- Latar gelap (section gelap bila ada): hitam `#000000` (perkiraan visual)
- Tidak ada palet warna lain yang tercatat.

## 4. TIPOGRAFI

- Font display / judul: sans-serif grotesque, medium–bold (teramati); berat persis tidak diukur.
- Font isi: sans-serif, regular (teramati).
- Font mono/label: tidak tercatat secara terpisah; kustomiser menawarkan tipe "Sans / Serif / Mono / Italic".
- Alignment: hero rata kiri (teramati dari susunan teks); section lain mengikuti layout situs.
- Ukuran relatif: H1 besar dan dominan; H2 section lebih kecil dari H1; teks isi reguler.
- Line-height: tidak tercatat (tidak diukur).
- Radius sudut: kustomiser menawarkan "small / medium / full" (perkiraan visual, nilai tidak diukur).
- Bayangan: kartu memakai bayangan lembut (perkiraan visual); tidak diukur.

## 5. LAYOUT UMUM

- Container terpusat dengan lebar maksimum (perkiraan visual, tidak diukur); padding sisi di desktop.
- Section disusun vertikal dari atas ke bawah sesuai §6; jarak antar-section lega (perkiraan visual).
- Garis pemisah tipis antar-section tertentu (perkiraan visual).
- Header satu baris: logo kiri, menu tengah/kiri, aksi kanan ("Sign in").
- Layout mobile/tablet: TIDAK dicek (hanya desktop) — lihat §12.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (Traceline Press)

1. Header (logo "Traceline Press"; nav "Products" (dropdown), "Docs", "Customers", "Resources" (dropdown), "Pricing", "Sign in")
2. Hero — H1 "The standard for modern auth", subtext, tombol "Get started", "Read the docs", gambar hero (alt: "Traceline Press sign-in, multi-factor authentication, and app authorization screens.")
3. Customers — "Cursor", "Anthropic", "Granola", "Synthesia", "Wispr Flow", "Decagon", "Baseten"
4. "Every auth feature. Already shipped." — 3 kolom ("Ship auth fast", "Sell to enterprise", "Customize & scale")
5. "Integrate in minutes with AI." — perintah copy, framework
6. "Sign-in that feels like part of your app." — tab kustomiser + kontrol kustomisasi
7. "More than a login box. A complete identity platform." — 4 item (termasuk Radar)
8. "Ready for your users, and their agents." — 3 item
9. "Built to protect every login. Proven to stay online." — "99.99%", kepatuhan
10. "Customer testimonials" — tab "Cursor", "Copy.ai" (terpilih), "Composio"
11. Teaser pricing — "Your first million users, for free."
12. "Frequently asked questions" — 7 pertanyaan terlipat
13. "Start building today." — CTA + "Still have questions?"
14. Footer

### 6.2 Pricing (/pricing)

1. Header
2. Hero — H1/H2 "Transparent pricing that scales with your growth.", subtext "Start fast, grow with confidence, and pay only for what you need."
3. Plan "Pay as you go" dan "Annual Credits"
4. "Estimate your costs" — estimator (Traceline Press, Single Sign-On, Directory Sync, Audit Logs, Radar, Custom Domain)
5. "Batteries included"
6. "Support SLAs"
7. "Get expert help and around the clock support"
8. "Frequently asked questions"
9. "Why Traceline Press?"
10. "Expand your market"
11. Footer

### 6.3 About (/about)

1. Header
2. Hero — H1 "Build for enterprise on day one", subtext
3. "Join our remote-first team" / "Traceline Press is a team of 100+ builders dedicated to spreading developer joy.", tombol "View open roles"
4. "The modern API for enterprise infrastructure"
5. Marquee/carousel testimoni berulang — 17 testimoni ("1 / 17"–"17 / 17")
6. Daftar status fitur berulang ("Bot Blocking / Agent Auth / Audit Logs / Enterprise SSO / SCIM / RBAC / Connectors" — "Ready", "Enabled")
7. Footer

### 6.4 Blog (/blog)

1. Header
2. H1 "Blog", "Subscribe via email or RSS"
3. Form "Email Form" (textbox "Search..." + radio kategori)
4. Post unggulan (Nov 20, 2026) + 3 post lain
5. Footer

### 6.5 Contact (/contact)

1. Header
2. H1 "Contact us", H2 "We're here to help", subtext
3. Kartu "Request a demo" / "Talk to sales"; "Request support" / "Open a support request"
4. "For more information": "View the documentation", "Traceline Press Careers", "Changelog"
5. Footer

### 6.6 Careers (/careers)

1. Header
2. H1 "Careers at Traceline Press", eyebrow "Join our remote-first team", subtext, tombol "View open positions"
3. Benefits (6 item)
4. Tab "Open positions": "All positions", "Design", "Engineering", "Product", "GTM", "People"
5. Daftar peran (7 peran tercatat)
6. Footer

### 6.7 Single Sign-On (/single-sign-on)

1. Header
2. Hero — H1 "Enterprise Single Sign-On", H2 "One integration, dozens of identity providers", subtext, tombol "Add SSO to your app", "Read the docs"
3. Statistik "20+" / "SAML + OpenID Connect"
4. "Support your first enterprise customer in days"
5. "Clean, consistent, and modern API design"
6. "Developer-first design"
7. "Fits your existing UX / UI"
8. "Your data stays with you"
9. Tab kode "Node.js", "Ruby", "Python", "Go", "PHP", "Java", ".NET", "cURL"
10. "Integrate popular OAuth providers like Google and Microsoft"
11. "The quickest way to up-market"
12. "Transparent pricing" (harga slider SSO)
13. "Built for the most demanding apps" — "99.99% uptime", "Premium support", "Custom enterprise plans"
14. Footer

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Logo/link home: "Traceline Press" (kiri).
- Nav: "Products" (dropdown), "Docs", "Customers", "Resources" (dropdown), "Pricing", "Sign in".
- "Pricing" tertaut ke /pricing. Logo tertaut ke homepage.
- Isi menu dropdown "Products" dan "Resources" TIDAK terverifikasi — lihat §12.
- Tujuan "Sign in" TIDAK dibuka — lihat §12.

### 7.2 Hero homepage

- H1: "The standard for modern auth"
- Subtext: "Ship auth in minutes, with no rewrite between your first and your largest customer. Free up to 1 million monthly active users."
- Tombol: "Get started", "Read the docs".
- Gambar hero, alt: "Traceline Press sign-in, multi-factor authentication, and app authorization screens." (foto asli diganti panel placeholder berlabel di build).

### 7.3 Customers homepage

- Logo/nama: "Cursor", "Anthropic", "Granola", "Synthesia", "Wispr Flow", "Decagon", "Baseten".

### 7.4 "Every auth feature. Already shipped."

- Kolom "Ship auth fast": "Passwords, passkeys & MFA", "All major social login providers", "Organizations", "Role-based access control", "Auth for AI agents & MCP", "Bot & abuse protection", "User waitlist".
- Kolom "Sell to enterprise": "SSO: SAML & OIDC", "Directory Sync (SCIM)", "Fine-grained access control", "Self-serve IdP setup", "Per-org auth config", "Audit Logs", "Entitlements".
- Kolom "Customize & scale": "Drop-in UI widgets", "API Keys", "Feature flags", "Analytics", "User impersonation", "Third-party integrations", "Localization".

### 7.5 "Integrate in minutes with AI."

- Teks: "Run" + tombol copy "Copy command: npx Traceline Press@latest integrate" + "and an AI agent sets up Traceline Press for you."
- "Framework-aware: Next.js, Laravel, TanStack Start, SvelteKit, Django"
- "+ 10 more supported frameworks"
- "No account needed"

### 7.6 "Sign-in that feels like part of your app."

- Subtext: "Start with hosted pages that match your brand, or go as custom as your product needs."
- Tab: "Branded hosted pages", "Drop-in widgets", "Headless via API".
- Kontrol kustomisasi yang terlihat: "Set brand color to Black / Peach / Periwinkle / Blue", "Use small / medium / full corners", "Use light / dark mode", "Switch language to English / Spanish / French / German / Japanese", "Use Sans / Serif / Mono / Italic type", tombol "Fully customizable with CSS".
- Kustomiser memakai switch/tombol ("Email codes for Organization A", "SSO Required for Organization A") dan checkbox RBAC ("View projects", "Edit projects", "Manage billing", "Invite members") — kontrol demo, bukan form yang dikirim.
- Animasi setup: "Traceline Press setup animation showing the Traceline Press CLI generating a finished Super App sign-in screen" (teks alt).

### 7.7 "More than a login box. A complete identity platform."

- Item: "B2B-first by design", "Support every IdP", "Secure and flexible RBAC", "Stop abuse before it reaches your app" (Radar).
- Gambar radar dideskripsikan sebagai "A radar sweeping over incoming traffic".

### 7.8 "Ready for your users, and their agents."

- Item: "Connect any MCP client", "Agents that act for a user", "Sign-up built for agents".

### 7.9 "Built to protect every login. Proven to stay online."

- "99.99%", "Historical uptime", link "Trust Center", "Status page", "Enterprise SLA".
- Kepatuhan: "SOC 2 Type 2", "GDPR", "CCPA", "HIPAA".
- Angka "99.99%" adalah teks statis (bukan counter berhitung).

### 7.10 "Customer testimonials"

- Tab: "Cursor", "Copy.ai" (terpilih), "Composio".
- Kutipan Copy.ai: "Traceline Press has been incredibly reliable and performant for us at scale. We handle over 18M users, supporting both enterprise SSO and passwordless auth without maintaining complex identity infrastructure ourselves." — "Chris Lu", "Co-founder, Copy.ai".
- Kutipan tab "Cursor" dan "Composio" TIDAK tercatat (tab tidak diklik) — lihat §12.

### 7.11 Teaser pricing homepage

- Judul: "Your first million users, for free."
- "First 1M monthly active users" / "Free"; "Each additional 1M MAUs" / "$2,500/mo".

### 7.12 "Frequently asked questions" (homepage)

- 7 pertanyaan, semua TERLIPAT, jawaban TIDAK dibuka — jawaban tidak diinventarisasi; di build tulis pertanyaan saja dengan jawaban placeholder jujur "tidak terverifikasi".
- 1. "What's included in Traceline Press?"
- 2. "What's free, and what's billed separately?"
- 3. "Can I migrate my existing users to Traceline Press?"
- 4. "Can I use my own UI instead of the hosted login page?"
- 5. "Can each customer have different authentication requirements?"
- 6. "How much can I customize the hosted experience?"
- 7. "How do I get started with Traceline Press?"

### 7.13 "Start building today."

- Teks: "The auth layer trusted by OpenAI, Anthropic, and Cursor is ready for your app too. What will you build?"
- Tombol: "Get started", "Read the docs".
- "Still have questions?" — "Chat with our team to get hands-on guidance for your implementation, migration, or rollout." Tombol: "Talk to an expert".

### 7.14 Pricing (/pricing)

- Judul halaman: "Pricing — Traceline Press"
- H1/H2: "Transparent pricing that scales with your growth." — "Start fast, grow with confidence, and pay only for what you need."
- Plan "Pay as you go": "First 1 million active users free", "Deploy in minutes", "Dedicated Slack channel", "Transparent pricing", tombol "View pricing".
- Plan "Annual Credits": "Pre-pay credit discounts", "99.99% uptime SLA", "Guided migration and onboarding", "Guaranteed support SLA", tombol "Schedule a call".
- Estimator:
  - Traceline Press: "Up to 1 million users" / "Free"; "Per additional 1M users" / "$2,500/ mo".
  - Single Sign-On dan Directory Sync: "1-15" / "$125/ ea", "16-30" / "20% off" / "$100/ ea", "31-50" / "36% off" / "$80/ ea", "51-100" / "48% off" / "$65/ ea".
  - Audit Logs: "Log streaming" / "Per SIEM connection" / "$125/ mo"; "Event Retention" / "Per million events stored" / "$99/ mo".
  - Radar: "First 1,000 checks" / "Free"; "Per 50k checks" / "$100/ mo".
  - "Custom Domain" / "$99/ mo".
- Tier support: "Included for all accounts", "Scale plan", "Enterprise plan" ("24 x 7 x 365 response SLAs").
- Heading lain: "Estimate your costs", "Batteries included" ("Social Auth", "Email + Password", "Magic Auth", "Multi-Factor Auth (MFA)", "Email verification", "Organization auth policies", "Just-in-time (JIT) user provisioning", "Biometric / Passkey Auth", "Role-Based Access Control (RBAC)", "CLI Authentication"), "Support SLAs", "Get expert help and around the clock support", "Frequently asked questions", "Why Traceline Press?", "Expand your market".
- Semua harga dalam $; tidak ada €, £, atau kode mata uang lain yang terlihat. Di build JANGAN tulis "USD" — harga hanya "$".

### 7.15 About (/about)

- Judul halaman: "About — Traceline Press"
- H1: "Build for enterprise on day one"
- Subtext: "Traceline Press is dedicated to enabling enterprise access for all by powering the infrastructure behind modern, enterprise-ready software."
- "Join our remote-first team" / "Traceline Press is a team of 100+ builders dedicated to spreading developer joy.", tombol "View open roles".
- "The modern API for enterprise infrastructure"
- Marquee/carousel testimoni berulang — 17 testimoni ("1 / 17" sampai "17 / 17"), nama termasuk "Andreas Djokic", "Arvid Lunnemark", "Dmitry Shevelenko", "Bryant Chou", "Sam Lambert". Isi kutipan individual TIDAK tercatat — lihat §12.
- Daftar status fitur berulang: "Bot Blocking / Agent Auth / Audit Logs / Enterprise SSO / SCIM / RBAC / Connectors" — "Ready", "Enabled".
- Tidak ada harga, tidak ada form.

### 7.16 Blog (/blog)

- Judul halaman: "Blog — Traceline Press"
- H1: "Blog"
- "Subscribe via email or RSS"
- Form "Email Form": textbox "Search..." dan radio "All posts" (tercentang), "Company updates", "Glossary", "Guides", "Tutorials", "Product", "Engineering", "Roundups", "News", "Culture".
- Post unggulan (Nov 20, 2026): "Custom Traceline Press subdomains: Pick your own Traceline Press.app address for free" — "Swap your generated Traceline Press.app address for one that matches your product. It's free, there's no DNS to set up, and it goes live as soon as you save."
- Post lain: "Passport: Sign in once and get to work" (Nov 18, 2026); "Sync Engine: Mirror Traceline Press data into your database" (Nov 19, 2026, "Garen Torikian"); "Scaling events and webhooks: from sync to async, in order" (Nov 24, 2026, "Yong Wang").
- Tidak ada harga.

### 7.17 Contact (/contact)

- Judul halaman: "Contact — Traceline Press"
- H1: "Contact us", H2: "We're here to help"
- Subtext: "Get in touch with our sales and support teams for product questions, integration support, demos and more."
- Kartu: "Request a demo" / "Talk to sales"; "Request support" / "Open a support request".
- "For more information": "View the documentation", "Traceline Press Careers", "Changelog".
- Tidak ada alamat, email, telepon, atau form yang ditampilkan.

### 7.18 Careers (/careers)

- Judul halaman: "Careers — Traceline Press"
- H1: "Careers at Traceline Press", eyebrow "Join our remote-first team"
- Subtext: "We build tools for developers that unlock equal access to the enterprise market. Our vision is to give every software company the ability to have their products used by the biggest enterprises in the world."
- Tombol: "View open positions"
- Benefits: "Medical, dental, and vision", "Retirement & 401k" ("Traceline Press provides a 3% match of your 401k contributions"), "Vacation & leave" ("20 days of paid yearly vacation", "12 weeks of parental leave"), "Fitness", "Wellness", "Home office".
- Tab "Open positions": "All positions", "Design", "Engineering", "Product", "GTM", "People".
- Peran termasuk: "Design Engineer, Web", "Applied AI Engineer", "Product Engineer - Identity and Auth", "Product Manager - Atlas", "Account Manager", "Business Development Representative", "Recruiter".
- Tidak ada harga/gaji yang ditampilkan.

### 7.19 Single Sign-On (/single-sign-on)

- Judul halaman: "Single Sign-On — Traceline Press"
- H1: "Enterprise Single Sign-On", H2: "One integration, dozens of identity providers"
- Subtext: "Save months of development time integrating and debugging SAML and OpenID Connect protocols."
- Tombol: "Add SSO to your app", "Read the docs"
- Statistik: "20+" / "Identity providers supported"; "SAML + OpenID Connect" / "using a single API".
- Section: "Support your first enterprise customer in days", "Clean, consistent, and modern API design", "Developer-first design", "Fits your existing UX / UI", "Your data stays with you", tab kode "Node.js", "Ruby", "Python", "Go", "PHP", "Java", ".NET", "cURL"; "Integrate popular OAuth providers like Google and Microsoft"; "The quickest way to up-market"; "Transparent pricing" dengan harga slider SSO yang sama seperti §7.14 ($125/$100/$80/$65 per koneksi); "Built for the most demanding apps" — "99.99% uptime", "Premium support", "Custom enterprise plans".
- Link mirip video (tidak diklik, tulis sebagai link berlabel, bukan video): "Adding SSO in 7 minutes — Learn the basics of SSO with this guided walkthrough video."

### 7.20 Footer (semua halaman)

- Kolom Products: "Traceline Press", "Enterprise SSO", "Directory Sync", "Admin Portal", "Audit Logs", "Multi-Factor Authentication", "Role-Based Access Control", "Radar", "Vault", "Pipes", "Airlock", "auth.md", "Passport", "Atlas".
- Kolom Developers: "Documentation", "Changelog", "API Status".
- Kolom Resources: "Blog", "Guides", "Podcast", "Pricing", "Startups", "Support Plans", "Enterprise SLA".
- Kolom Company: "About", "Customers", "Careers", "Security", "Brand", "Legal", "Trust Center", "Contact".
- Sosial: "GitHub", "Twitter", "LinkedIn", "YouTube".
- Copyright: "© Traceline Press, Inc."
- Alamat: tidak tercatat — tidak ada yang ditampilkan. Email: tidak tercatat — tidak ada yang ditampilkan. Telepon: tidak tercatat — tidak ada yang ditampilkan.
- Link footer yang terverifikasi tujuannya: "Pricing" → pricing.html, "Blog" → blog.html, "About" → about.html, "Careers" → careers.html, "Contact" → contact.html, "Enterprise SSO" → single-sign-on.html, "Traceline Press" → index.html. Link footer lain TIDAK dibuka — lihat §12; di build cukup tautan mati berlabel atau tidak ditautkan.

## 8. KOMPONEN & INTERAKSI

- Header: navigasi statis; "Products" dan "Resources" adalah dropdown yang isinya tidak terverifikasi.
- Kustomiser sign-in bertab: tab "Branded hosted pages" / "Drop-in widgets" / "Headless via API" berganti panel.
- Kontrol kustomisasi: tombol warna brand / sudut / mode / bahasa / tipe mengubah preview sign-in.
- Switch/checkox demo kustomiser: switch "Email codes for Organization A" / "SSO Required for Organization A" dan checkbox RBAC mengubah state demo; bukan form yang dikirim.
- Tab testimoni: "Cursor" / "Copy.ai" / "Composio"; "Copy.ai" terpilih saat observasi.
- FAQ: accordion TERLIPAT (7 pertanyaan homepage); jawaban tidak dibuka.
- Slider pricing/SSO: slider mengubah nilai estimator.
- Tab kode SSO: "Node.js", "Ruby", "Python", "Go", "PHP", "Java", ".NET", "cURL" berganti blok kode.
- Tab "Open positions" Careers: "All positions", "Design", "Engineering", "Product", "GTM", "People" (tidak diklik).
- Form Blog "Email Form": textbox "Search..." + radio kategori (tidak diisi/dikirim).
- Marquee/carousel testimoni About: 17 testimoni berulang.
- Link mirip video: "Watch: Crossing the Enterprise Chasm" (homepage, Pricing, About) dan "Adding SSO in 7 minutes" (SSO) — tidak diklik; tulis sebagai link berlabel, bukan video.
- TIDAK ada loader. TIDAK ada elemen video. TIDAK ada cookie banner, pop-up, atau modal. TIDAK ada kata berputar, counter berhitung, atau marquee autoplay logo customer yang teramati jelas; angka "99.99%" adalah teks statis.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tab kustomiser sign-in bertab | Klik tab "Branded hosted pages" / "Drop-in widgets" / "Headless via API" | Panel kustomiser berganti sesuai tab yang dipilih | tidak tercatat | V |
| 2 | Tab testimoni | Klik tab "Cursor" / "Copy.ai" / "Composio" | Kutipan testimoni berganti; "Copy.ai" terpilih saat observasi | tidak tercatat | V |
| 3 | Animasi setup Traceline Press via CLI | Otomatis / load halaman | Animasi menunjukkan Traceline Press CLI menghasilkan layar sign-in "Super App" yang sudah jadi (teks alt) | 0,9 dtk cubic-bezier(.22,1,.36,1) (text shimmer); 1,55 dtk ease-in-out infinite (card shimmer) | V |
| 4 | Gambar radar menyapu | Otomatis / load halaman | Gambar radar dideskripsikan sebagai "A radar sweeping over incoming traffic" | 10 dtk linear infinite (radar sweep); 1 dtk cubic-bezier(.72,.01,.16,1.01) (layer-in) | V |
| 5 | Kontrol kustomisasi mengubah preview sign-in | Klik tombol warna brand / sudut / mode / bahasa / tipe | Preview sign-in berubah: warna brand "Black / Peach / Periwinkle / Blue", sudut "small / medium / full", mode "light / dark", bahasa "English / Spanish / French / German / Japanese", tipe "Sans / Serif / Mono / Italic" | tidak tercatat | V |
| 6 | Slider pricing / SSO | Geser slider | Nilai/harga estimator berubah mengikuti posisi slider | tidak tercatat | V |
| 7 | Marquee/carousel testimoni About berulang | Otomatis / load halaman | 17 testimoni berulang ("1 / 17"–"17 / 17"), nama termasuk "Andreas Djokic", "Arvid Lunnemark", "Dmitry Shevelenko", "Bryant Chou", "Sam Lambert" | tidak tercatat | V |
| 8 | Daftar status fitur About berulang | Otomatis / load halaman | Daftar "Bot Blocking / Agent Auth / Audit Logs / Enterprise SSO / SCIM / RBAC / Connectors" berulang dengan status "Ready", "Enabled" | tidak tercatat | V |
| 9 | Tab kode SSO | Klik tab "Node.js" / "Ruby" / "Python" / "Go" / "PHP" / "Java" / ".NET" / "cURL" | Blok kode berganti sesuai bahasa yang dipilih | tidak tercatat | V |
| 10 | Switch/checkbox demo kustomiser | Klik switch / checkbox | Switch "Email codes for Organization A", "SSO Required for Organization A" dan checkbox RBAC "View projects", "Edit projects", "Manage billing", "Invite members" berubah state; kontrol demo, bukan form yang dikirim | tidak tercatat | V |
| 11 | Animasi scroll-reveal / hover (timing) | Scroll, saat masuk viewport; hover | Timing kemunculan elemen saat scroll dan efek hover: tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 12 | Perilaku buka/tutup accordion FAQ | Klik pertanyaan FAQ | 7 pertanyaan homepage terlipat dan jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 13 | Perilaku dropdown header "Products" / "Resources" | Klik / hover menu | Isi dropdown dan perilaku bukanya: tidak tercatat / tidak terverifikasi | 0,25 dtk (nav-dropdown-open) | B |
| 14 | Perilaku tombol copy perintah integrasi | Klik "Copy command: npx Traceline Press@latest integrate" | Tombol copy tidak diklik; apakah perintah tersalin belum terverifikasi | tidak tercatat | B |
| 15 | Tujuan link mirip video "Watch: Crossing the Enterprise Chasm" | Klik link | Link tidak diklik; apakah membuka pemutar video, thumbnail, atau durasi: tidak tercatat / tidak terverifikasi | tidak tercatat | B |
| 16 | Interval auto-rotation tab testimoni | Otomatis / waktu berjalan | Apakah tab testimoni berputar otomatis dan berapa intervalnya: tidak teramati | tidak tercatat | B |
| 17 | Perilaku tab filter "Open positions" Careers | Klik tab "All positions" / "Design" / "Engineering" / "Product" / "GTM" / "People" | Tab tidak diklik; apakah daftar peran tersaring belum terverifikasi | tidak tercatat | B |
| 18 | Perilaku form Blog "Email Form" | Ketik / klik radio / kirim | Form tidak diisi atau dikirim; perilaku pencarian, filter kategori, dan langganan belum terverifikasi | tidak tercatat | B |
| 19 | Loader / preloader | — | Tidak ada loader di load 7 halaman mana pun yang dibuka | tidak tercatat | X |
| 20 | Elemen video / autoplay / tombol play | — | Tidak ada elemen <video>, autoplay, atau tombol play yang teramati di halaman mana pun yang dibuka | tidak tercatat | X |
| 21 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| 22 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 23 | Counter berhitung | — | Tidak ada animasi counter berhitung yang teramati; angka "99.99%" adalah teks statis | tidak tercatat | X |
| 24 | Marquee autoplay logo customer | — | Tidak ada marquee autoplay logo customer yang teramati jelas | tidak tercatat | X |

Terdokumentasi: 10 gerakan. Belum teramati: 14 gerakan/elemen.

## 9. ALUR

- Navigasi utama: header → homepage / Pricing; footer → Pricing, Blog, About, Careers, Contact, Enterprise SSO.
- Homepage: pilih tab kustomiser → ubah kontrol kustomisasi → preview sign-in berubah; pilih tab testimoni → kutipan berganti.
- Pricing: geser slider estimator → harga berubah sesuai tier; "View pricing" / "Schedule a call" tidak diklik (tujuan di baliknya tidak terverifikasi).
- Blog: ketik "Search..." / pilih radio kategori → daftar artikel (tidak diisi/dikirim saat observasi).
- Contact: klik kartu "Request a demo" / "Talk to sales" / "Request support" / "Open a support request" — tujuan di balik kartu tidak dibuka.
- SSO: pilih tab kode bahasa → blok kode berganti; geser slider → harga SSO berubah.

## 10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout mobile dan tablet TIDAK dicek — belum terverifikasi, jangan ditebak.
- Perilaku header saat scroll: tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader di halaman mana pun.
- TIDAK ada elemen video, autoplay, tombol play, atau durasi video di halaman mana pun.
- TIDAK ada cookie banner, pop-up, atau modal di halaman mana pun — JANGAN buat banner cookie di build.
- TIDAK ada form di homepage, pricing, contact, careers, atau SSO — satu-satunya form ada di Blog ("Email Form").
- TIDAK ada alamat jalan, alamat email, atau nomor telepon yang ditampilkan di halaman mana pun.
- TIDAK ada halaman 404 khusus yang teramati — JANGAN buat halaman 404.
- TIDAK ada kata berputar, counter berhitung, atau marquee autoplay logo customer yang teramati jelas.
- TIDAK ada harga €/£ atau kode mata uang lain — harga hanya dalam $; JANGAN tulis "USD" di build.
- TIDAK ada preview gambar yang digenerate untuk replika ini (lihat laporan beda).

## 12. YANG BELUM PASTI

1. Semua durasi animasi (loader, tab, slider, marquee, carousel) — tidak tercatat.
2. Layout mobile/tablet — hanya desktop yang dicek.
3. Apa pun di balik "Sign in" dan "Get started".
4. Isi menu dropdown header "Products" dan "Resources".
5. Jawaban 7 pertanyaan FAQ homepage (tidak dibuka) dan jawaban FAQ Pricing.
6. Kutipan testimoni tab "Cursor" dan "Composio" (tidak diklik); isi kutipan individual 17 testimoni About.
7. Halaman/link yang tidak dibuka: Docs, Customers, Guides, Podcast, Changelog, Support Plans, Security, Brand, Legal, Trust Center, cerita Customers, post blog individual, daftar pekerjaan, dan halaman produk footer selain Enterprise SSO — JANGAN bangun halaman-halaman itu.
8. Apakah link "Watch: Crossing the Enterprise Chasm" dan "Adding SSO in 7 minutes" membuka pemutar video, thumbnail, atau durasi — tidak terverifikasi.
9. Kontrol yang tidak diklik: "Sign in", "Get started", tombol accordion FAQ, tab testimoni selain Copy.ai, slider pricing, link video "Watch", tombol copy perintah, tab filter Careers, form Blog.
10. Teks yang terpotong di listing halaman browser (beberapa kalimat panjang terpotong di tampilan tool) — string verbatim di dokumen ini adalah seperti yang ditampilkan di teks halaman/screenshot yang terlihat.
