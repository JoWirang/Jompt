# Spesifikasi Replika — OrbitDesk Works

- URL situs: https://orbitdeskworks.example
- JENIS SITUS: SaaS / platform dokumentasi (documentation platform for agents)
- Tanggal observasi: Kamis 26 Nov 2026, sekitar 08:52–08:55 +03 (Asia/Riyadh), browser desktop (1919×998), observasi live langsung oleh Agot
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual, bukan nilai dari stylesheet.
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch14-2026-11-26.md` (bagian OrbitDesk Works). Text fetch hanya pelengkap; bila bertentangan, laporan inspeksi menang.

## 1. IDENTITAS

- Nama situs: OrbitDesk Works
- URL: https://orbitdeskworks.example
- Jenis situs: SaaS / platform dokumentasi — "The documentation platform for agents"
- Judul homepage: "OrbitDesk Works - The documentation platform for agents"
- Tanggal observasi: 26 Nov 2026, ~08:52–08:55 +03
- Loader: TIDAK terlihat di halaman mana pun. Homepage, pricing, blog, careers, desktop, dan halaman contact/sales langsung ke konten, tanpa logo, teks, persentase, spinner, atau progress bar yang teramati. Durasi: tidak tercatat.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://orbitdeskworks.example | Logo/link home "OrbitDesk Works" |
| Pricing | https://orbitdeskworks.example | Header "Pricing", footer "Pricing" |
| Blog | https://orbitdeskworks.example | Footer "Blog" |
| Careers | https://orbitdeskworks.example | Footer "Careers" |
| Desktop | https://orbitdeskworks.example | Footer "Desktop" |
| Talk to Sales | https://orbitdeskworks.example | Header "Contact sales" |
| 404 | https://orbitdeskworks.example https://orbitdeskworks.example | URL langsung (keduanya 404) |

Hierarki: homepage sebagai induk; Pricing, Blog, Careers, Desktop, Talk to Sales sebagai halaman anak yang tertaut dari header/footer. TIDAK ada halaman About — /about menghasilkan 404. TIDAK ada halaman kontak umum — /contact menghasilkan 404; rute kontak yang benar adalah /contact/sales.

Halaman di balik login / sign-in ("Sign in", "Get started", "Sign up with Google") TIDAK dibuka dan tidak ditiru isinya.

## 3. PALET WARNA

Semua hex di bawah ini adalah perkiraan visual dari observasi, bukan nilai dari stylesheet.

- Latar utama: putih `#FFFFFF` (perkiraan visual)
- Teks utama: hitam / near-black `#111111` (perkiraan visual)
- Teks sekunder / muted: abu-abu `#6B7280` (perkiraan visual)
- Garis / border: abu-abu muda `#E5E7EB` (perkiraan visual)
- Aksen hijau (grafik garis melengkung di hero dan halaman contact): hijau `#16A34A` (perkiraan visual)
- Latar gelap (kartu/section gelap bila ada): hitam `#000000` (perkiraan visual)
- Tombol utama: latar gelap/hitam dengan teks putih (perkiraan visual)
- Tidak ada palet warna lain yang tercatat.

## 4. TIPOGRAFI

- Font display / judul: sans-serif grotesque, medium–bold (teramati); berat persis tidak diukur.
- Font isi: sans-serif, regular (teramati).
- Font mono/label: tidak tercatat secara terpisah.
- Alignment: hero rata kiri (teramati dari susunan teks); section lain mengikuti layout situs.
- Ukuran relatif: H1 besar dan dominan; H2 section lebih kecil dari H1; teks isi reguler.
- Line-height: tidak tercatat (tidak diukur).
- Radius sudut: kecil–sedang pada kartu dan tombol (perkiraan visual).
- Bayangan: kartu memakai bayangan lembut (perkiraan visual); tidak diukur.

## 5. LAYOUT UMUM

- Container terpusat dengan lebar maksimum (perkiraan visual, tidak diukur); padding sisi di desktop.
- Section disusun vertikal dari atas ke bawah sesuai §6; jarak antar-section lega (perkiraan visual).
- Garis pemisah tipis antar-section tertentu (perkiraan visual).
- Header satu baris: logo kiri, menu tengah/kiri, aksi kanan.
- Kontrol mengambang persisten "Ask assistant" di kanan bawah di setiap halaman.
- Layout mobile/tablet: TIDAK dicek (hanya desktop) — lihat §12.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Header (logo "OrbitDesk Works"; nav "Products", "Solutions", "Resources", "Pricing", "Sign in", "Contact sales")
2. Hero — pill live "Agent traffic 79.3635%", H1 "The intelligent documentation platform", subtext, tombol "Get started", "Sign up with Google", "Set up with agents", preview situs docs, grafik garis melengkung hijau
3. "Join 20,000+ of the world's most ambitious companies building for agents." / "Read customer stories" — logo 1Password, Circle, Cerebras, Box, Harvey, Microsoft
4. "Agents at work today" — marquee statistik live
5. "One platform for your entire knowledge stack." / "Agents that keep work moving 24/7." / "Get started" — 6 item
6. "Powering businesses of all sizes." / "Run your business on a reliable platform that adapts to your needs." / "For enterprises" — 4 kartu cerita
7. "Built to scale with the agent web." / "Built for scale with enterprise-grade reliability and performance." — 3 statistik
8. "Enabling the next generation of startups." / "Powering a quarter of the last YC batch to 40% of the Forbes AI 50." / "For startups" — 7 kartu cerita startup (carousel)
9. "Trusted by teams building for agents." / "Read more", "Pause testimonials" — carousel testimoni
10. "Latest updates" / "All posts" — 3 post
11. CTA "The knowledge platform built for agents" — "Talk to sales", "Get started"
12. "Frequently Asked Questions" — 10 pertanyaan terlipat
13. Footer

### 6.2 Pricing (/pricing)

1. Header
2. Hero — H1 "Pricing on your terms", subtext "Start for free and scale as you grow.", toggle billing "Monthly" / "Annual" (Annual terpilih saat load)
3. 4 kartu paket: Free, Starter, Pro, Enterprise
4. Agent credits
5. "1% of your subscription will go towards removing carbon from the atmosphere through Stripe Climate"
6. "Join 20,000+ of the world's most ambitious companies building for agents."
7. Marquee statistik live
8. Tabel perbandingan fitur ("Features", "Agents", "Customization", "Publishing", "Security", "Services")
9. Cerita startup
10. "Frequently Asked Questions" (pertanyaan berbeda dari homepage)
11. CTA "The knowledge platform built for agents"
12. Footer

### 6.3 Blog (/blog)

1. Header
2. H1 "Blog"
3. Unggulan: "Autopilot: Always-on agent for self-updating docs"
4. Kategori: "All articles", "AI trends", "Announcements", "For founders", "Engineering", "Design", "Best practices", "Events", "RSS feed"
5. Daftar post terbaru (5 post)
6. Pagination "1", "2", "3", "4", "5", "8", "Next"
7. Footer

### 6.4 Careers (/careers)

1. Header
2. Hero — H1 "Join us in our mission to empower builders", subtext, tombol "Explore open roles"
3. Nilai: "Driven", "Fast", "Growth-minded", "Genuine", "High-agency", "Humility"
4. Benefit (10 item)
5. "Open Positions" — 5 peran
6. Footer

### 6.5 Desktop (/desktop)

1. Header
2. Label "Beta", H1 "OrbitDesk Works on your desktop", subtext, tombol "Download for Linux", "All available platforms"
3. "Downloads": macOS, Windows, Linux
4. "Install via the terminal" — perintah install
5. "Desktop app is in beta", "Share your feedback"
6. Footer

### 6.6 Talk to Sales (/contact/sales)

1. Header
2. H1 "Get your docs ready for agents", "A 30-minute call. You leave with:" — 3 butir
3. Form (First name, Last name, Work email, Company, "Anything we should know?", tombol "Book a call")
4. "Trusted by 20,000+ companies building for agents." — logo Anthropic, Perplexity, Spotify, Replit, Amazon, Cognition, Lovable, IBM
5. Grafik garis melengkung hijau
6. Footer

### 6.7 404 (not-found)

1. Header
2. H1 "We couldn't find that page", "It may have moved, or the link you followed is out of date.", tombol "Back to home", "Read the docs", grafik "404" bertitik
3. Footer

## 7. PER SECTION

### 7.1 Header (semua halaman)

- Logo/link home: "OrbitDesk Works" (kiri).
- Nav: "Products", "Solutions", "Resources", "Pricing", "Sign in", "Contact sales".
- "Pricing" tertaut ke /pricing. "Contact sales" tertaut ke /contact/sales. Logo tertaut ke homepage.
- Isi menu "Products", "Solutions", "Resources" TIDAK terverifikasi (klik/hover tidak mengekspos link mereka) — lihat §12.
- Tujuan "Sign in" TIDAK dibuka — lihat §12.

### 7.2 Hero homepage

- Pill live di atas H1: "Agent traffic 79.3635%" di load pertama, naik ke "79.3666%" beberapa menit kemudian. Nilai live berubah terus; replika memakai nilai awal "79.3635%" dan tidak mengklaim nilai akhir.
- H1: "The intelligent documentation platform"
- Subtext: "Self-updating documentation for startups, enterprises, and agents."
- Tombol hero: "Get started", "Sign up with Google", "Set up with agents".
- "Set up with agents" adalah tombol dengan kontrol pop-up/dialog — TIDAK dibuka; dialognya tidak dibangun.
- Preview hero menampilkan situs docs: "Quickstart Guide", "Start building intelligent documentation in under five minutes", "Quickstart", "Installation", "Web editor", "Components".
- Grafik garis melengkung hijau di area hero.

### 7.3 Logo perusahaan homepage

- Judul: "Join 20,000+ of the world's most ambitious companies building for agents."
- Link: "Read customer stories"
- Logo: "1Password", "Circle", "Cerebras", "Box", "Harvey", "Microsoft".

### 7.4 Marquee statistik live ("Agents at work today")

- Label: "Agents at work today" dan "Live stats, focus to pause".
- Daftar terduplikasi (marquee). Nilai AWAL yang teramati (nilai live naik selama kunjungan; replika memakai nilai awal dan tidak mengklaim nilai akhir):
  - "Pages read 10,759,862" → "10,760,024"
  - "Search requests 129,951" → "130,027"
  - "API requests 21,190" → "21,238"
  - "Feedback provided 2,802" → "2,822"
  - "Content updates 21,548" → "21,571"

### 7.5 "One platform for your entire knowledge stack."

- Judul: "One platform for your entire knowledge stack."
- Subjudul: "Agents that keep work moving 24/7."
- Tombol: "Get started"
- Item (6):
  - "Agent-native platform"
  - "Self-updating knowledge"
  - "Control who has access"
  - "Connect with your systems"
  - "Collaborate with your team & agents"
  - "Build on top of your existing setup"

### 7.6 "Powering businesses of all sizes."

- Judul: "Powering businesses of all sizes."
- Subtext: "Run your business on a reliable platform that adapts to your needs."
- Link: "For enterprises"
- 4 kartu cerita, masing-masing dengan tombol "Read the story":
  1. Anthropic — "See how Anthropic accelerates AI adoption with OrbitDesk Works", "10M+ Monthly documentation visits", "4+ Products serviced"
  2. Coinbase — "How Coinbase became agent-ready with OrbitDesk Works", "+50x Faster deployment time", "12+ Products serviced"
  3. HubSpot — "How HubSpot powers next-gen developer experience with OrbitDesk Works", "3x Faster build times", "50% Reduction in engineering resources"
  4. AT&T — "See how AT&T modernized their knowledge infrastructure with OrbitDesk Works", "50K+ Monthly active users", "4+ Products serviced"

### 7.7 "Built to scale with the agent web."

- Judul: "Built to scale with the agent web."
- Subtext: "Built for scale with enterprise-grade reliability and performance."
- Statistik:
  - "300M+ visitors in the past year"
  - "2B+ agents in the past year"
  - "99.99% uptime across all services"

### 7.8 "Enabling the next generation of startups."

- Judul: "Enabling the next generation of startups."
- Subtext: "Powering a quarter of the last YC batch to 40% of the Forbes AI 50."
- Link: "For startups"
- Carousel cerita startup dengan kontrol "Previous startup story" / "Next startup story" (Previous nonaktif saat load).
- 7 kartu, masing-masing dengan "Read [name]'s story":
  1. Lovable — "Lovable builds its AI-native coding platform and developer experience on top of OrbitDesk Works."
  2. Kalshi — "Kalshi powers its developer documentation with OrbitDesk Works."
  3. Decagon — "Decagon ships sleek, AI-native documentation built on OrbitDesk Works."
  4. Replit — "Learn how Replit uses OrbitDesk Works to turn documentation into a fast, collaborative, and accessible experience."
  5. Perplexity — "Perplexity keeps its developer documentation fast and accurate with OrbitDesk Works."
  6. Polymarket — "Polymarket builds clear, AI-native documentation on OrbitDesk Works."
  7. Harvey — "Harvey keeps its developer documentation accurate and current with OrbitDesk Works."

### 7.9 "Trusted by teams building for agents."

- Judul: "Trusted by teams building for agents."
- Link: "Read more"
- Kontrol carousel: "Pause testimonials", "Previous", "Next".
- Kutipan (3 yang tercatat):
  1. Abe Duran, Developer Support, Zapier — "Honestly, we have found it very, very helpful. If I'm honest with you, it's been one of the best decisions we have taken and we have made in a long time."
  2. Daksh Gupta, CEO, Greptile — "The idea that devs hate updating docs will be completely lost on the next gen that have always used OrbitDesk Works"
  3. Lucas Bédout, Founder & CEO, Hyperline — "OrbitDesk Works is becoming a standard."

### 7.10 "Latest updates"

- Judul: "Latest updates"
- Link: "All posts"
- Post:
  1. "Introducing OrbitDesk Works Base", "Announcements", "Oct 29, 2026"
  2. "Autopilot: Always-on agent for self-updating docs", "Oct 20, 2026"
  3. "Improved Admin MCP", "Oct 19, 2026"

### 7.11 CTA homepage

- Judul: "The knowledge platform built for agents"
- Tombol: "Talk to sales", "Get started"

### 7.12 "Frequently Asked Questions" (homepage)

- 10 pertanyaan TERLIPAT. Jawaban TIDAK dibuka — jawaban tidak diinventarisasi.
- 5 pertanyaan yang tercatat dalam laporan inspeksi:
  1. "Why should I use OrbitDesk Works instead of open source?"
  2. "Can we use OrbitDesk Works for free, and what happens as our team grows?"
  3. "Do we keep our documentation in Git, and can we move it later?"
  4. "Can OrbitDesk Works generate interactive API docs from an OpenAPI specification?"
  5. "How does OrbitDesk Works compare to other documentation platforms?"
- 5 pertanyaan lainnya TIDAK tercatat dalam laporan inspeksi — lihat §12.

### 7.13 Pricing (/pricing)

- Judul halaman: "Pricing - OrbitDesk Works"
- H1: "Pricing on your terms"
- Subtext: "Start for free and scale as you grow."
- Toggle billing: "Monthly" / "Annual" (Annual terpilih saat load).
- Free — "$0/mo", "For individuals and small teams", "Full platform", "5 editors", "Custom domain", "Web editor", "Authentication", "MCP server", tombol "Get started".
- Starter — "$150/mo", "Starter is $150/month billed annually or $180/month billed monthly.", "For small teams shipping fast", "Everything in Free", "10 editors", "Autopilot", "Agent", "Preview deployments", "Try for free".
- Pro — "$450/mo", "Pro is $450/month billed annually or $540/month billed monthly.", "For startups and growing teams", "Everything in Starter", "Unlimited editors", "Assistant", "Password protection", "Advanced analytics", "Admin APIs", "Try for free".
- Enterprise — "Contact us", "For scaling and global teams", "Everything in Pro", "Automations", "SSO, SCIM & RBAC", "Performance SLA", "Security & legal", "Migration & support", "Contact us".
- Agent credits: Starter "5,000 / month", Pro "10,000 / month", "$0.01 per credit for overages."; "Assistant" "25 credits / answer", "Autopilot" "250 credits / update".
- "1% of your subscription will go towards removing carbon from the atmosphere through Stripe Climate"
- Juga di halaman Pricing: "Join 20,000+ of the world's most ambitious companies building for agents.", marquee statistik live, tabel perbandingan fitur ("Features", "Agents", "Customization", "Publishing", "Security", "Services" — baris fitur individual tidak tercatat, lihat §12), cerita startup, FAQ (pertanyaan BERBEDA dari homepage — 3 yang tercatat: "Is OrbitDesk Works free?", "How does the free trial work?", "Can startups or open source projects get OrbitDesk Works Pro for free?" — jawaban tidak dibuka), CTA "The knowledge platform built for agents".
- Harga hanya dalam $; tidak ada €/£ atau kode mata uang yang dinyatakan.

### 7.14 Blog (/blog)

- Judul halaman: "Blog - OrbitDesk Works"
- H1: "Blog"
- Unggulan: "Autopilot: Always-on agent for self-updating docs", "October 20, 2026 · 4min read", "David Isquick", "Product Marketing".
- Kategori: "All articles", "AI trends", "Announcements", "For founders", "Engineering", "Design", "Best practices", "Events", "RSS feed".
- Post terbaru:
  1. "The assistant now files support tickets for you", "November 19, 2026", "When the OrbitDesk Works assistant can't answer a question, it can now create a ticket in Plain or Zendesk"
  2. "Why we started Context", "November 19, 2026"
  3. "Improved governance for your docs: reviews and expanded roles", "November 18, 2026"
  4. "OrbitDesk Works Enterprise now supports linked billing with Claude Platform", "November 17, 2026"
  5. "Who reads developer docs now", "November 10, 2026"
- Pagination: "1", "2", "3", "4", "5", "8", "Next".
- TIDAK ada harga atau form di halaman Blog.
- Teks kartu blog yang terpotong tidak dilengkapi — lihat §12.

### 7.15 Careers (/careers)

- Judul halaman: "Careers - OrbitDesk Works"
- H1: "Join us in our mission to empower builders"
- Subtext: "Be part of a team redefining how knowledge is shared. Build innovative, AI-powered tools that help millions work smarter, together."
- Tombol: "Explore open roles"
- Nilai: "Driven", "Fast", "Growth-minded", "Genuine", "High-agency", "Humility".
- Benefit:
  - "Competitive salary and equity"
  - "20 Days Paid Time Off"
  - "Health, Dental, and Vision Insurance"
  - "401k or RRSP"
  - "Free Lunch and Dinners"
  - "Commuter Benefits"
  - "Work Setup Stipend"
  - "Monthly Wellness Stipend" ("$250 monthly stipend")
  - "Annual Team Offsite"
  - "Unlimited Free Mints"
- "Open Positions" — 5 peran:
  1. "Senior Brand / Web Designer (SF/NYC In-Person)", "San Francisco | New York City", "Design"
  2. "Customer Success Manager", "San Francisco"
  3. "Account Manager", "San Francisco"
  4. "Sales Development Representative", "San Francisco"
  5. "Alliances Manager", "San Francisco | New York City"
- Tim untuk peran 2–5 tidak tercatat dalam laporan inspeksi — lihat §12.
- TIDAK ada harga atau form di halaman Careers.

### 7.16 Desktop (/desktop)

- Judul halaman: "OrbitDesk Works Desktop"
- Label: "Beta"
- H1: "OrbitDesk Works on your desktop"
- Subtext: "The OrbitDesk Works dashboard as an app for macOS, Windows and Linux"
- Tombol: "Download for Linux", "All available platforms"
- "Downloads":
  - "macOS", "macOS 14 or later, Apple silicon", "Download .dmg"
  - "Windows", "Windows 10 or later, 64-bit. Not code signed yet, so SmartScreen will ask once.", "Download .exe"
  - "Linux", "x86_64. The AppImage needs FUSE 2; the .deb is for Debian and Ubuntu.", "Download AppImage", "Download .deb"
- "Install via the terminal", "Installs the newest build on macOS or Linux and checks its SHA-256 before installing.", tombol "Copy install command", perintah "curl -fsSL https://orbitdeskworks.example | bash".
- "Desktop app is in beta", "Share your feedback".
- TIDAK ada harga atau form; tidak ada yang diunduh.

### 7.17 Talk to Sales (/contact/sales)

- Judul halaman: "Talk to Sales - OrbitDesk Works"
- H1: "Get your docs ready for agents"
- "A 30-minute call. You leave with:"
  - "Your Agent Score and biggest opportunities"
  - "A migration plan built around your stack"
  - "A clear timeline for your team"
- Form (satu-satunya form yang terlihat di situs):
  - "First name" (placeholder "Jane")
  - "Last name" (placeholder "Doe")
  - "Work email" (placeholder "hello@orbitdeskworks.example")
  - "Company" (placeholder "Company")
  - "Anything we should know?" (placeholder "Current docs platform, team size, timeline, or the problem you want solved.")
  - Tombol: "Book a call"
- "Trusted by 20,000+ companies building for agents." — logo: "Anthropic", "Perplexity", "Spotify", "Replit", "Amazon", "Cognition", "Lovable", "IBM".
- Grafik garis melengkung hijau.
- TIDAK ada harga, alamat, email, atau telepon di halaman ini.

### 7.18 Halaman 404

- Judul halaman: "Page not found - OrbitDesk Works"
- H1: "We couldn't find that page"
- "It may have moved, or the link you followed is out of date."
- Tombol: "Back to home", "Read the docs"
- Grafik "404" bertitik.
- Berlaku untuk /about dan /contact (keduanya 404).

### 7.19 Footer (semua halaman)

- Status: "All systems normal"
- Kolom "Explore": "Startups", "Enterprise", "Build vs Buy", "Switch", "OSS program", "Desktop", "Learn"
- Kolom "Resources": "Customers", "Blog", "Pricing", "Guides", "Feature requests", "Library", "Agent score", "Index"
- Kolom "Documentation": "Getting started", "API reference", "Components", "Changelog"
- Kolom "Company": "Careers", "Events", "Wall of love", "Roadmap"
- Kolom "Legal": "Privacy policy", "Responsible disclosure", "Terms of service", "Security", "DSR/DSAR"
- Theme switcher: "Light" / "Dark" / "System"
- Link sosial: "Github", "X", "LinkedIn"
- TIDAK ada alamat jalan, alamat email, nomor telepon, atau BARIS COPYRIGHT yang terlihat di footer di halaman mana pun yang dibuka — JANGAN tambahkan baris copyright.
- Link footer yang tidak dibuka ("Startups", "Enterprise", "Customers", "Guides", "Library", "Agent score", "Index", halaman legal) — lihat §12. Link yang terverifikasi tujuannya: "Desktop" → /desktop, "Blog" → /blog, "Pricing" → /pricing, "Careers" → /careers.

## 8. KOMPONEN & INTERAKSI

- Header: navigasi statis; "Products", "Solutions", "Resources" adalah menu yang isinya tidak terverifikasi.
- Hero: pill live "Agent traffic" dengan nilai yang berubah; tombol hero; preview docs statis.
- Marquee statistik live: daftar terduplikasi, bergeser otomatis; nilai naik selama kunjungan.
- Carousel testimoni: kontrol "Previous"/"Next" dan "Pause testimonials".
- Carousel cerita startup: kontrol "Previous startup story" / "Next startup story"; Previous nonaktif saat load.
- FAQ: accordion TERLIPAT (10 pertanyaan homepage; pertanyaan pricing berbeda); jawaban tidak dibuka.
- Toggle billing Pricing: "Monthly" / "Annual"; Annual terpilih saat load; harga berubah sesuai teks paket ($150/$180 Starter, $450/$540 Pro).
- Theme switcher footer: "Light" / "Dark" / "System" (tidak diklik saat observasi).
- Kontrol mengambang "Ask assistant" di kanan bawah setiap halaman (asisten terlipat, TIDAK dibuka).
- "Set up with agents": tombol dengan kontrol pop-up/dialog (TIDAK dibuka).
- Pagination blog: "1", "2", "3", "4", "5", "8", "Next" (tidak diklik).
- Tombol "Copy install command" di /desktop (tidak diklik).
- TIDAK ada loader. TIDAK ada video. TIDAK ada cookie banner, pop-up, atau modal. TIDAK ada kata berputar, counter dengan akhir yang dinyatakan, atau timing scroll-reveal yang diukur.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee statistik live "Agents at work today" bergeser | Otomatis / load halaman | Daftar statistik terduplikasi bergeser terus-menerus; label "Live stats, focus to pause" | 65 detik, linear, infinite (stats-scroll) | V |
| 2 | Nilai statistik live naik selama kunjungan | Otomatis / waktu berjalan | "Pages read 10,759,862" → "10,760,024"; "Search requests 129,951" → "130,027"; "API requests 21,190" → "21,238"; "Feedback provided 2,802" → "2,822"; "Content updates 21,548" → "21,571" | tidak tercatat | V |
| 3 | Persentase "Agent traffic" hero naik | Otomatis / waktu berjalan | Pill hero naik dari "79.3635%" di load pertama ke "79.3666%" beberapa menit kemudian | tidak tercatat | V |
| 4 | Carousel testimoni bergeser | Klik "Previous" / "Next"; tombol "Pause testimonials" | Kutipan berganti di antara Abe Duran (Zapier), Daksh Gupta (Greptile), Lucas Bédout (Hyperline) | 250ms (enterFromLeft/Right, exitToLeft/Right) | V |
| 5 | Carousel cerita startup bergeser | Klik "Previous startup story" / "Next startup story" | Kartu berganti di antara Lovable, Kalshi, Decagon, Replit, Perplexity, Polymarket, Harvey; "Previous startup story" nonaktif saat load | 250ms (enterFromLeft/Right, exitToLeft/Right) | V |
| 6 | Grafik garis melengkung hijau di hero dan halaman contact | Load halaman | Garis melengkung hijau tampil sebagai grafik statis di hero dan halaman contact | tidak tercatat | V |
| 7 | Grafik "404" bertitik di halaman 404 | Load halaman | Grafik "404" bertitik tampil di halaman 404 | tidak tercatat | V |
| 8 | Kecepatan / interval marquee statistik live | Otomatis | Seberapa cepat marquee bergeser dan interval pengulangannya: tidak diukur | 65 detik per putaran, linear, infinite (stats-scroll) | B |
| 9 | Interval auto-rotation carousel testimoni | Otomatis / waktu berjalan | Apakah carousel testimoni berputar otomatis dan berapa intervalnya: tidak teramati | tidak tercatat | B |
| 10 | Interval auto-rotation carousel cerita startup | Otomatis / waktu berjalan | Apakah carousel cerita startup berputar otomatis dan berapa intervalnya: tidak teramati | tidak tercatat | B |
| 11 | Animasi scroll-reveal (timing) | Scroll, saat masuk viewport | Timing kemunculan elemen saat scroll: tidak diukur atau dikonfirmasi selama observasi | 500ms, delay bertahap 0/55/110/165ms (inline style di HTML) | B |
| 12 | Perilaku buka/tutup accordion FAQ | Klik pertanyaan FAQ | Pertanyaan terlipat dan jawaban tidak dibuka; perilaku buka/tutup dan isi jawaban belum terverifikasi | tidak tercatat | B |
| 13 | Perilaku toggle billing Monthly / Annual | Klik toggle "Monthly" / "Annual" | Toggle tidak diklik; harga per mode tercatat dari teks paket ("$150/month billed annually or $180/month billed monthly", "$450/month billed annually or $540/month billed monthly") | tidak tercatat | B |
| 14 | Perilaku theme switcher Light / Dark / System | Klik "Light" / "Dark" / "System" | Theme switcher tidak diklik; efek pergantian tema belum terverifikasi | tidak tercatat | B |
| 15 | Perilaku buka "Ask assistant" | Klik "Ask assistant" | Asisten terlipat dan tidak dibuka; isi dan perilaku panel asisten belum terverifikasi | tidak tercatat | B |
| 16 | Isi / perilaku dialog "Set up with agents" | Klik "Set up with agents" | Tombol dengan kontrol pop-up/dialog tidak dibuka; isi dialog belum terverifikasi | tidak tercatat | B |
| 17 | Perilaku tombol "Copy install command" | Klik "Copy install command" | Tombol tidak diklik; apakah perintah tersalin belum terverifikasi | tidak tercatat | B |
| 18 | Perilaku pagination blog | Klik nomor halaman / "Next" | Pagination tidak diklik; isi halaman 2–5, 8 belum terverifikasi | tidak tercatat | B |
| 19 | Loader / preloader | — | Tidak ada loader di load halaman mana pun yang dibuka | tidak tercatat | X |
| 20 | Elemen video / autoplay / tombol play | — | Tidak ada elemen video, autoplay, tombol play, atau durasi video di halaman mana pun yang dibuka | tidak tercatat | X |
| 21 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| 22 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 23 | Counter dengan akhir yang dinyatakan | — | Tidak ada counter dengan nilai akhir yang dinyatakan yang teramati | tidak tercatat | X |

Terdokumentasi: 7 gerakan. Belum teramati: 16 gerakan.

## 9. ALUR

- Navigasi utama: header → homepage / Pricing / Talk to Sales; footer → Blog, Careers, Desktop, Pricing.
- Talk to Sales: isi form (First name, Last name, Work email, Company, "Anything we should know?") → "Book a call". Form TIDAK diisi atau dikirim saat observasi.
- Pricing: toggle "Monthly" / "Annual" → harga Starter/Pro berubah sesuai teks paket; "Try for free" / "Get started" / "Contact us" tidak diklik (tujuan di baliknya tidak terverifikasi).
- Desktop: pilih platform → tombol unduh; atau "Copy install command" → perintah terminal. Tidak ada yang diunduh atau disalin saat observasi.
- Blog: pilih kategori → daftar artikel; pagination → halaman lain. Tidak diklik saat observasi.

## 10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout mobile dan tablet TIDAK dicek — belum terverifikasi, jangan ditebak.
- Perilaku header saat scroll: tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader di halaman mana pun.
- TIDAK ada elemen video, autoplay, tombol play, atau durasi video di halaman mana pun.
- TIDAK ada cookie banner, pop-up, atau modal di halaman mana pun.
- TIDAK ada form di homepage, pricing, blog, careers, atau desktop — satu-satunya form ada di /contact/sales.
- TIDAK ada halaman About (/about 404) dan TIDAK ada halaman kontak umum (/contact 404).
- TIDAK ada harga di homepage, blog, careers, desktop, atau contact/sales (kecuali benefit careers "$250 monthly stipend").
- TIDAK ada alamat jalan, alamat email, nomor telepon, atau baris copyright yang terlihat di footer di halaman mana pun.
- TIDAK ada kata berputar, counter dengan akhir yang dinyatakan, atau timing scroll-reveal yang diukur.
- TIDAK ada harga €/£ atau kode mata uang lain — harga hanya dalam $.

## 12. YANG BELUM PASTI

1. Isi menu header "Products", "Solutions", "Resources" — klik/hover tidak mengekspos link mereka di daftar halaman.
2. Link footer yang tidak dibuka: "Startups", "Enterprise", "Customers", "Guides", "Library", "Agent score", "Index", dan semua halaman legal ("Privacy policy", "Responsible disclosure", "Terms of service", "Security", "DSR/DSAR").
3. Apa pun di balik "Sign in", "Get started", "Sign up with Google".
4. Jawaban FAQ homepage (10 pertanyaan; hanya 5 pertanyaan yang tercatat namanya dalam laporan inspeksi, 5 lainnya tidak tercatat) dan jawaban FAQ pricing.
5. Teks kartu blog yang terpotong.
6. Nilai statistik live setelah kunjungan, karena berubah terus-menerus (nilai marquee dan "Agent traffic" adalah snapshot awal observasi).
7. Semua durasi animasi (marquee, carousel, scroll-reveal) — tidak tercatat.
8. Layout mobile/tablet — hanya desktop yang dicek.
9. Kontrol yang tidak diklik: "Get started", "Sign up with Google", "Set up with agents", "Ask assistant", theme switcher, tombol Next carousel, "Copy install command", link unduhan desktop, pagination blog.
10. Tim untuk 4 peran careers selain "Senior Brand / Web Designer" (Design) tidak tercatat.
11. Baris fitur individual pada tabel perbandingan fitur di /pricing — hanya nama kategori ("Features", "Agents", "Customization", "Publishing", "Security", "Services") yang tercatat.
12. Kategori untuk 2 post "Latest updates" ("Autopilot: Always-on agent for self-updating docs" dan "Improved Admin MCP") tidak tercatat.
