# Final Replica Prompt — OrbitDesk Works

- Website URL: https://orbitdeskworks.example
- SITE TYPE: SaaS / documentation platform — "The documentation platform for agents"
- Observation date: Thursday 26 Nov 2026, around 08:52–08:55 +03 (Asia/Riyadh), live desktop observation (1919×998) by Agot
- Note: all hex values in this document are visual estimates, not values taken from a stylesheet.
- Single source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch14-2026-11-26.md` (OrbitDesk Works section). If a text fetch contradicts the inspection report, THE REPORT WINS.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website so it matches the original exactly 1:1.

# GOAL

Rebuild the OrbitDesk Works website (https://orbitdeskworks.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

# GROUND RULES — READ BEFORE STARTING

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. OrbitDesk Works is a multi-page SaaS documentation platform: homepage, pricing, blog, careers, desktop, talk-to-sales, and a 404 page.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: SaaS / documentation platform.
- Multi-page site. Pages to replicate: Homepage (/), Pricing (/pricing), Blog (/blog), Careers (/careers), Desktop (/desktop), Talk to Sales (/contact/sales), 404 page (/about and /contact both return 404).
- There is NO About page — /about is a 404. There is NO general contact page — /contact is a 404; the correct contact route is header "Contact sales" → /contact/sales.
- Pages behind sign-in ("Sign in", "Get started", "Sign up with Google") were NOT opened; only their outward appearance may be replicated.
- Content is partly dynamic: the live statistics marquee and the "Agent traffic" percentage change continuously — build with the values observed at observation time and note in the verification report that they are a snapshot, not live data.
- No video, no audio, no map, no 3D, no embeds. No multi-language version observed. A theme switcher ("Light" / "Dark" / "System") exists in the footer.

# PHASE 1 — OBSERVATION (facts recorded, verbatim)

## Loader

- NO loader was visible on any page. Homepage, pricing, blog, careers, desktop, and contact/sales went straight to content, with no logo, text, percentage, spinner, or progress bar observed. Duration: not recorded.

## Header / navigation

- Logo/home link: "OrbitDesk Works" (left).
- Nav: "Products", "Solutions", "Resources", "Pricing", "Sign in", "Contact sales".
- "Pricing" links to /pricing. "Contact sales" links to /contact/sales. The logo links to the homepage.
- The contents of the "Products", "Solutions", and "Resources" menus were NOT verified (click/hover did not expose their links).

## Hero (homepage)

- Live pill above the H1: "Agent traffic 79.3635%" on first load, rising to "79.3666%" a few minutes later. Build the pill with the initial value "79.3635%" and a note that the live value changes; do not claim a final value.
- H1: "The intelligent documentation platform"
- Subtext: "Self-updating documentation for startups, enterprises, and agents."
- Hero buttons: "Get started", "Sign up with Google", "Set up with agents".
- "Set up with agents" is a button with a pop-up/dialog control — it was NOT opened; do not build its dialog.
- Hero preview shows a docs site: "Quickstart Guide", "Start building intelligent documentation in under five minutes", "Quickstart", "Installation", "Web editor", "Components".
- Curved green line graphic in the hero area.

## Homepage sections, in order

1. "Join 20,000+ of the world's most ambitious companies building for agents." / "Read customer stories" — logos: "1Password", "Circle", "Cerebras", "Box", "Harvey", "Microsoft".
2. "Agents at work today" — live statistics marquee (see §8A).
3. "One platform for your entire knowledge stack." / "Agents that keep work moving 24/7." / "Get started" — items: "Agent-native platform", "Self-updating knowledge", "Control who has access", "Connect with your systems", "Collaborate with your team & agents", "Build on top of your existing setup".
4. "Powering businesses of all sizes." / "Run your business on a reliable platform that adapts to your needs." / "For enterprises" — 4 story cards, each with "Read the story": Anthropic ("See how Anthropic accelerates AI adoption with OrbitDesk Works", "10M+ Monthly documentation visits", "4+ Products serviced"), Coinbase ("How Coinbase became agent-ready with OrbitDesk Works", "+50x Faster deployment time", "12+ Products serviced"), HubSpot ("How HubSpot powers next-gen developer experience with OrbitDesk Works", "3x Faster build times", "50% Reduction in engineering resources"), AT&T ("See how AT&T modernized their knowledge infrastructure with OrbitDesk Works", "50K+ Monthly active users", "4+ Products serviced").
5. "Built to scale with the agent web." / "Built for scale with enterprise-grade reliability and performance." — "300M+ visitors in the past year", "2B+ agents in the past year", "99.99% uptime across all services".
6. "Enabling the next generation of startups." / "Powering a quarter of the last YC batch to 40% of the Forbes AI 50." / "For startups" — 7 startup story cards, each with "Read [name]'s story": Lovable ("Lovable builds its AI-native coding platform and developer experience on top of OrbitDesk Works."), Kalshi ("Kalshi powers its developer documentation with OrbitDesk Works."), Decagon ("Decagon ships sleek, AI-native documentation built on OrbitDesk Works."), Replit ("Learn how Replit uses OrbitDesk Works to turn documentation into a fast, collaborative, and accessible experience."), Perplexity ("Perplexity keeps its developer documentation fast and accurate with OrbitDesk Works."), Polymarket ("Polymarket builds clear, AI-native documentation on OrbitDesk Works."), Harvey ("Harvey keeps its developer documentation accurate and current with OrbitDesk Works.").
7. "Trusted by teams building for agents." / "Read more", "Pause testimonials" — quotes: Abe Duran, Developer Support, Zapier ("Honestly, we have found it very, very helpful. If I'm honest with you, it's been one of the best decisions we have taken and we have made in a long time."); Daksh Gupta, CEO, Greptile ("The idea that devs hate updating docs will be completely lost on the next gen that have always used OrbitDesk Works"); Lucas Bédout, Founder & CEO, Hyperline ("OrbitDesk Works is becoming a standard.").
8. "Latest updates" / "All posts" — "Introducing OrbitDesk Works Base", "Announcements", "Oct 29, 2026"; "Autopilot: Always-on agent for self-updating docs", "Oct 20, 2026"; "Improved Admin MCP", "Oct 19, 2026".
9. CTA: "The knowledge platform built for agents" — "Talk to sales", "Get started".
10. "Frequently Asked Questions" — 10 FOLDED questions (answers NOT opened — do not invent answers). 5 questions recorded: "Why should I use OrbitDesk Works instead of open source?", "Can we use OrbitDesk Works for free, and what happens as our team grows?", "Do we keep our documentation in Git, and can we move it later?", "Can OrbitDesk Works generate interactive API docs from an OpenAPI specification?", "How does OrbitDesk Works compare to other documentation platforms?" The other 5 questions were not recorded in the inspection report.

## Footer (all pages)

- "All systems normal"; columns "Explore" ("Startups", "Enterprise", "Build vs Buy", "Switch", "OSS program", "Desktop", "Learn"), "Resources" ("Customers", "Blog", "Pricing", "Guides", "Feature requests", "Library", "Agent score", "Index"), "Documentation" ("Getting started", "API reference", "Components", "Changelog"), "Company" ("Careers", "Events", "Wall of love", "Roadmap"), "Legal" ("Privacy policy", "Responsible disclosure", "Terms of service", "Security", "DSR/DSAR"); theme switcher "Light" / "Dark" / "System"; links "Github", "X", "LinkedIn". There is NO street address, email address, phone number, or COPYRIGHT LINE visible in the footer on any page opened — DO NOT add a copyright line.

## Pricing (/pricing)

- Page title: "Pricing - OrbitDesk Works". H1: "Pricing on your terms" / "Start for free and scale as you grow." Billing toggle "Monthly" / "Annual" (Annual selected on load).
- Free: "$0/mo", "For individuals and small teams", "Full platform", "5 editors", "Custom domain", "Web editor", "Authentication", "MCP server", button "Get started".
- Starter: "$150/mo", "Starter is $150/month billed annually or $180/month billed monthly.", "For small teams shipping fast", "Everything in Free", "10 editors", "Autopilot", "Agent", "Preview deployments", "Try for free".
- Pro: "$450/mo", "Pro is $450/month billed annually or $540/month billed monthly.", "For startups and growing teams", "Everything in Starter", "Unlimited editors", "Assistant", "Password protection", "Advanced analytics", "Admin APIs", "Try for free".
- Enterprise: "Contact us", "For scaling and global teams", "Everything in Pro", "Automations", "SSO, SCIM & RBAC", "Performance SLA", "Security & legal", "Migration & support", "Contact us".
- Agent credits: Starter "5,000 / month", Pro "10,000 / month", "$0.01 per credit for overages."; "Assistant" "25 credits / answer", "Autopilot" "250 credits / update".
- "1% of your subscription will go towards removing carbon from the atmosphere through Stripe Climate".
- The Pricing page also has: "Join 20,000+ of the world's most ambitious companies building for agents.", the live statistics marquee, a feature comparison table ("Features", "Agents", "Customization", "Publishing", "Security", "Services" — individual feature rows were not recorded), startup stories, FAQ (DIFFERENT questions from the homepage — 3 recorded: "Is OrbitDesk Works free?", "How does the free trial work?", "Can startups or open source projects get OrbitDesk Works Pro for free?" — answers not opened), CTA "The knowledge platform built for agents".
- Prices are shown only in $; no €/£ or other currency code was stated.

## Blog (/blog)

- Page title: "Blog - OrbitDesk Works". H1: "Blog".
- Featured: "Autopilot: Always-on agent for self-updating docs", "October 20, 2026 · 4min read", "David Isquick", "Product Marketing".
- Categories: "All articles", "AI trends", "Announcements", "For founders", "Engineering", "Design", "Best practices", "Events", "RSS feed".
- Latest posts: "The assistant now files support tickets for you", "November 19, 2026", "When the OrbitDesk Works assistant can't answer a question, it can now create a ticket in Plain or Zendesk"; "Why we started Context", "November 19, 2026"; "Improved governance for your docs: reviews and expanded roles", "November 18, 2026"; "OrbitDesk Works Enterprise now supports linked billing with Claude Platform", "November 17, 2026"; "Who reads developer docs now", "November 10, 2026".
- Pagination: "1", "2", "3", "4", "5", "8", "Next". No prices or forms.

## Careers (/careers)

- Page title: "Careers - OrbitDesk Works". H1: "Join us in our mission to empower builders", "Be part of a team redefining how knowledge is shared. Build innovative, AI-powered tools that help millions work smarter, together.", button "Explore open roles".
- Values: "Driven", "Fast", "Growth-minded", "Genuine", "High-agency", "Humility".
- Benefits: "Competitive salary and equity", "20 Days Paid Time Off", "Health, Dental, and Vision Insurance", "401k or RRSP", "Free Lunch and Dinners", "Commuter Benefits", "Work Setup Stipend", "Monthly Wellness Stipend" ("$250 monthly stipend"), "Annual Team Offsite", "Unlimited Free Mints".
- "Open Positions" — 5 roles: "Senior Brand / Web Designer (SF/NYC In-Person)", "San Francisco | New York City" (Design); "Customer Success Manager", "San Francisco"; "Account Manager", "San Francisco"; "Sales Development Representative", "San Francisco"; "Alliances Manager", "San Francisco | New York City". No prices or forms.

## Desktop (/desktop)

- Page title: "OrbitDesk Works Desktop", label "Beta", H1: "OrbitDesk Works on your desktop", "The OrbitDesk Works dashboard as an app for macOS, Windows and Linux", buttons "Download for Linux", "All available platforms".
- "Downloads": "macOS", "macOS 14 or later, Apple silicon", "Download .dmg"; "Windows", "Windows 10 or later, 64-bit. Not code signed yet, so SmartScreen will ask once.", "Download .exe"; "Linux", "x86_64. The AppImage needs FUSE 2; the .deb is for Debian and Ubuntu.", "Download AppImage", "Download .deb".
- "Install via the terminal", "Installs the newest build on macOS or Linux and checks its SHA-256 before installing.", button "Copy install command", command "curl -fsSL https://orbitdeskworks.example | bash".
- "Desktop app is in beta", "Share your feedback". No prices or forms; nothing was downloaded.

## Talk to Sales (/contact/sales)

- Page title: "Talk to Sales - OrbitDesk Works", H1: "Get your docs ready for agents", "A 30-minute call. You leave with:", "Your Agent Score and biggest opportunities", "A migration plan built around your stack", "A clear timeline for your team".
- The ONLY form visible on the site: fields "First name", "Last name", "Work email", "Company", "Anything we should know?" (placeholders "Jane", "Doe", "hello@orbitdeskworks.example", "Company", "Current docs platform, team size, timeline, or the problem you want solved."), button "Book a call". The form was not filled or submitted.
- "Trusted by 20,000+ companies building for agents." (logos: "Anthropic", "Perplexity", "Spotify", "Replit", "Amazon", "Cognition", "Lovable", "IBM"). No prices, address, email, or phone on this page.

## 404 page

- Page title: "Page not found - OrbitDesk Works", H1: "We couldn't find that page", "It may have moved, or the link you followed is out of date.", buttons "Back to home", "Read the docs", dotted "404" graphic.

## Video / cookie banner / pop-up / modal / form

- NO <video> element, autoplay, play button, or video duration was observed on any page opened. Hero and blog thumbnails are static images/previews with no play button.
- NO cookie banner, pop-up, or modal was visible on any page opened. The only persistent floating control is "Ask assistant" at the bottom right of every page (assistant folded, NOT opened — build it as a labelled button/circle only).
- The only form visible is on Talk to Sales (see above). No form on the homepage, pricing, blog, careers, or desktop pages.

# PHASE 2 — SPECIFICATION

The full specification is in `replika-mintlify-spesifikasi.md` (§1 IDENTITAS through §12 YANG BELUM PASTI), written in the standard v2 format. Build ONLY from that specification.

## Colors (visual estimates)

- Main background: white `#FFFFFF` (visual estimate)
- Main text: near-black `#111111` (visual estimate)
- Secondary / muted text: gray `#6B7280` (visual estimate)
- Borders: light gray `#E5E7EB` (visual estimate)
- Green accent (curved line graphic): green `#16A34A` (visual estimate)
- Primary button: dark/black background with white text (visual estimate)

## Typography

- Display/headings: grotesque sans-serif, medium–bold (observed); exact weight not measured.
- Body: sans-serif, regular (observed). Relative sizes: H1 large and dominant; section H2 smaller than H1; body text regular.

## §8A Animasi per gerakan individual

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

Documented: 7 movements. Not observed: 16 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://orbitdeskworks.example — dicek terminal 27 Nov 2026, homepage 462.229 byte, CSS 3 file (468.625 karakter) + 1 blok `<style>` inline di homepage (4.135 karakter) — total 472.761 karakter.
- Font: Inter (var --font-inter, body), Arizona Flare (serif, H1 — `.font-serif{font-family:var(--font-arizona),serif}`), Geist Mono, Paper Mono; file woff2 mis. `797e433ab948586e-s.p.29207c2f.woff2`.
- Warna token: teks gelap #0a0b0f / #121715; teks sekunder #485450 / #969e9b; aksen hijau #0c8c5e / #18e299; aksen ungu #d87cff; latar terang #ebe9e6.
- Prompt box / elemen utama: tidak ada form prompt box; H1 class `font-serif text-[2.5rem]/[2.75rem] tracking-[-0.8px] lg:text-[3.125rem]/[3.25rem] lg:tracking-[-2px]` = 40px/44px → 50px/52px di breakpoint lg. Inline style di HTML: `transition-duration:500ms;transition-delay:0ms/55ms/110ms/165ms` (8 kemunculan, delay bertahap — elemen reveal berurutan).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Marquee statistik live (stats-scroll) | 65 detik, infinite | linear | CSS: `marquee{animation:65s linear infinite stats-scroll}`, keyframes translate(0) → translate(-50%) |
  | Carousel masuk/keluar (enter/exit) | 250ms | tidak tercatat | CSS: `animation:.25s enterFromLeft`, `.25s enterFromRight`, `.25s exitToLeft`, `.25s exitToRight` |
  | Nav content masuk | 220ms | cubic-bezier(.23, 1, .32, 1) | CSS: `animation:.22s cubic-bezier(.23,1,.32,1) both navContentIn` |
  | Scale in / scale out | 200ms / 150ms | cubic-bezier(.19, 1, .22, 1) / cubic-bezier(0, 0, .2, 1) | CSS: `animation:.2s cubic-bezier(.19,1,.22,1) scaleIn`, `.15s cubic-bezier(0,0,.2,1) scaleOut` |
  | Signal ping / flicker | 700ms dan 1,05 detik, infinite | cubic-bezier(0, 0, .2, 1) / ease-in-out | CSS: `animation:.7s cubic-bezier(0,0,.2,1) both signal-ping`, `1.05s cubic-bezier(0,0,.2,1) infinite signal-ping`, `1.05s ease-in-out infinite signal-flicker` |
  | Loader spin | 800ms, infinite | linear | CSS: `animation:.8s linear infinite loader-spin` |
  | Grafik viz (draw / fade / grow / sweep) | 700ms / 400ms / 600ms / 700ms | var --viz-ease | CSS: `animation:viz-draw var(--viz-dur,.7s) ...`, `viz-fade var(--viz-dur,.4s)`, `viz-grow-x/y var(--viz-dur,.6s)`, `viz-sweep var(--viz-dur,.7s)` |
  | Consent banner masuk/keluar | 280ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS: `--c15t-duration-fast: 280ms`, `--c15t-easing: cubic-bezier(0.4, 0, 0.2, 1)`, `animation:c15t-ui-enter-... var(--c15t-duration-fast) var(--c15t-easing)` |
  | Scroll-reveal (inline HTML) | 500ms, delay bertahap 0/55/110/165ms | tidak tercatat | HTML: `style="transition-duration:500ms;transition-delay:0ms"` dst. (8 kemunculan) |
  | Default transition | 150ms | tidak tercatat | CSS: `--default-transition-duration:.15s` |
  | Duration classes | 75 / 100 / 150 / 200 / 300 / 500 / 700 / 2500ms | tidak tercatat | CSS: `.duration-75` s.d. `.duration-2500` |
  | Transition-duration (umum) | 100 / 150 / 200 / 300 / 500 / 700ms, 2,5 detik | ease tersering (93x), lalu ease-out (28x); cubic-bezier(.23, 1, .32, 1) tersering (8x) | CSS |
- Layout & mobile: container max-w 1920px (`max-w-[1920px]`); H1 40px/44px → 50px/52px (lg); grid `grid-cols-1 / 2 / 3 / 4`, `md:grid-cols-2`, `lg:grid-cols-3 / 5`; breakpoint min-width 640px / 40rem / 48rem / 64rem / 80rem / 96rem; `prefers-reduced-motion: reduce` ada (17 aturan); radius tersering 10px (5x), lalu 9999px / 20px; font-size tersering 15px (9x), lalu 2rem (32px, 8x).
- Yang BELUM TERAMATI: durasi naiknya nilai statistik live dan persentase "Agent traffic" (keyframes `digit-in` ada tapi tidak ada `animation:` yang memakainya), interval auto-rotation kedua carousel, durasi buka/tutup accordion FAQ, toggle billing, theme switcher (keyframes `dither-toggle` ada tanpa durasi terpasang), "Ask assistant", dialog "Set up with agents", tombol "Copy install command", dan pagination blog — semuanya tetap tidak tercatat; atribusi grafik viz (draw/fade/grow/sweep) ke grafik hijau hero / 404 tidak terverifikasi, jadi tidak diisi ke §8A.

# PHASE 3 — BUILD 1:1 (from the specification only)

- Build the multi-page site from the specification only: `index.html` (homepage), `pricing.html`, `blog.html`, `careers.html`, `desktop.html` (/desktop/), `contact-sales.html` (/contact/sales/), `not-found.html` (404 page), `styles.css`, `script.js` (EXTERNAL — do NOT inline scripts in HTML).
- COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization or punctuation. Do not fix typos. Do not change numbers, prices, or dates.
- DO NOT ADD ANYTHING: no extra sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, badges, or copyright lines.
- DO NOT change interaction models: folded FAQ questions stay folded (answers were not opened — do not invent answers); the testimonial carousel and startup-story carousel stay click-controlled with Previous/Next; the live statistics marquee uses the OBSERVED INITIAL values (Pages read 10,759,862; Search requests 129,951; API requests 21,190; Feedback provided 2,802; Content updates 21,548) with a note that live values keep changing — do not claim a final value; the hero pill starts at "79.3635%".
- DO NOT use a `<video>` tag anywhere. DO NOT write "USD" in the build (write "$" only). DO NOT generate preview images.
- Live values are a snapshot at observation time, not live data.
- The "Ask assistant" floating control is a labelled button only; the assistant was not opened. The "Set up with agents" dialog was not opened — do not build it.
- Footer links whose destinations were not opened ("Startups", "Enterprise", "Customers", "Guides", "Library", "Agent score", "Index", legal pages) are rendered as non-navigating links; only verified destinations are linked (Desktop → desktop.html, Blog → blog.html, Pricing → pricing.html, Careers → careers.html).
- Colors/fonts are visual estimates — mark hex values as visual estimates in the specification.

# PHASE 4 — VERIFY

Compare the replica against the original page by page, scrolling top to bottom, section by section. Write the differences report (`replika-mintlify-laporan-beda.md`) in this format per item: No. | Page | Section | What is on the original site | What is in the replica | Fix needed | Priority (Critical/High/Medium/Low).

Order fixes from most damaging to likeness: (1) wrong architecture, typography/word-breaking, wrong interaction model; (2) missing elements and invented elements to remove; (3) paraphrased text, "fixed" typos, changed numbers; (4) small details: spacing, punctuation, date placement, link styling, overused accent color.

# HONEST LIMITATIONS (write in the verification report if they occur)

- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stats, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — the replica is for learning.
- Mobile/tablet behavior not observed is written as "unverified", not guessed.

# OUTPUT FILES

1. Specification: `replika-mintlify-spesifikasi.md`
2. Differences report: `replika-mintlify-laporan-beda.md`
3. This combined final prompt: `prompt-replika-mintlify-final.md`
4. Build: `index.html`, `pricing.html`, `blog.html`, `careers.html`, `desktop.html`, `contact-sales.html`, `not-found.html`, `styles.css`, `script.js`
