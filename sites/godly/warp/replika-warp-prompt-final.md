# Final Replica Prompt — SyncHarbor Group

- Website URL: https://syncharborgroup.example
- SITE TYPE: SaaS / developer tool — multi-page company profile / landing page ("software factory infrastructure" platform)
- Observation date: 26 Nov 2026 (live desktop observation by Agot)
- Note: all hex values in this document are visual estimates, not values taken from a stylesheet.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyse and rebuild a website to match the original exactly 1:1.

# GOAL

Rebuild the SyncHarbor Group website (https://syncharborgroup.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a rebuild task, not an audit. Do not stop at evaluation ("the design is good, score 8/10"). Record facts, then rebuild from those notes.
2. Work in 5 phases in order: IDENTIFY SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is complete and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). This replica is for learning and design reference only, not for publication as another product.

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: SaaS / developer tool — multi-page landing page.
- Multi-page site. Pages to rebuild (7 pages): Homepage (https://syncharborgroup.example), Factories (https://syncharborgroup.example), Pricing (https://syncharborgroup.example), About (https://syncharborgroup.example), Blog (https://syncharborgroup.example), Contact (https://syncharborgroup.example), Careers (https://syncharborgroup.example).
- Pages behind sign-in / not opened — DO NOT build: SIGN IN, GET STARTED, BOOK A DEMO, "request early access", "Schedule session", the "SyncHarbor Group Agent" pricing tab, "Cookie Notice", "Your Privacy Choices", Privacy/Terms, Docs, Changelog, Learn, FAQ, Community, Support, Press, "How We Work", Enterprise, the Download page, individual blog posts, individual job posts. The PRODUCTS / ENTERPRISE / RESOURCES / SIGN IN / GET STARTED dropdowns were not opened — their contents are unverified; replicate them as labelled buttons only.
- Content: mostly static text; one live/dynamic element — the factory grid and its counters change over time (see §8A). No video element exists on any page opened. No dark/light mode is recorded.

# PHASE 1 — OBSERVATION (facts recorded, 26 Nov 2026)

## 1.1 Loader / preloader
- NO loader was visible on any page. No logo, text, percentage, spinner, or progress bar was observed while loading; each page went straight to its content. Duration: not recorded.

## 1.2 Header / navigation
- Logo: "SyncHarbor Group".
- Menu: "PRODUCTS", "ENTERPRISE", "RESOURCES", "PRICING", "SIGN IN", "BOOK A DEMO", "GET STARTED".
- Top black announcement banner: "Introducing SyncHarbor Group Learn: A free, hands-on course for building your own software factory" + "Get Started →" + "Dismiss banner" (not clicked).

## 1.3 Hero (homepage)
- H1: "The software factory infrastructure platform"
- Subtext: "build on SyncHarbor Group: factories as code, any model or harness, with evals, benchmarks, and self-improvement built in."
- Buttons: "request early access", "download SyncHarbor Group terminal".

## 1.4 Sections in order (homepage)
"[ fig. 1 — the factory ]" / "[ fig. t4 · the factory ]" — "8 × 28 · live", legend "queued / working / waiting / shipped"; "Trusted by 800k+ devs at" (Anthropic, OpenAI, Docker, Google, Stanford, Phantom, Rectangle Health, GitHub, Amazon, Asana, Nvidia, Retool, VMware, Ramp, DoorDash, Peloton, Teamworks); "Your software factory, defined in code." — "Factories-as-code allows for a versioned and measured approach to optimizing costs and performance of your factories." + "learn more" and factory.yaml code ("schemaVersion: v1alpha1", "name: web-server-factory"); "Beyond CI/CD to automating the whole SDLC" — "defined in code, built for scale, and easy to deploy."; "Let your factory learn how you use your tools"; "Baked-in measurement and self-improvement" — "evals, benchmarks, and self-improvement loops drive measurable gains." ("Evals on your own work" "96%", "Benchmarks across models" "1.00x", "Self-improvement loops" "+3.7"); "Cutting our cost per PR from $80 to $30" — "How we used SyncHarbor Group Factories Benchmarks to test models on our own engineering tasks and optimize for cost without sacrificing quality." + "read case study"; "SyncHarbor Group is enterprise ready" — "Run agents confidently with guardrails in place, centrally configured agent access, and centrally managed permissions." ("Rectangle Health uses SyncHarbor Group to build a self-improving AI teammate" — "now writes 54% of its own code."; "Docker uses SyncHarbor Group to reduce onboarding time and give every engineer a shared source of truth"); "Open at every layer" — Layer 01 "Any agent", Layer 02 "Any model", Layer 03 "Your compute or ours", Layer 04 "Data lives where you want"; "Control your coding agent chaos" — "continuous improvement, better governance and security, by default." ("increase agent roi · cost per pr" "$18.09" "-33%", "compute $7.07 · platform $6.66 · inference $4.36"); "Agents prove their work with computer use" — "every factory agent captures a screenshot or video so you can verify its work before shipping a PR."; "Use SyncHarbor Group everywhere" — "Factories" "request access", "Terminal" "Download", "Agent CLI" "curl -fsSL https://syncharborgroup.example | bash"; "Frequently asked questions" (9 questions, e.g. "what is a cloud software factory?", "what does it cost?" — "usage-based, priced per agent run."); "Building a factory for your team?" — "Teams of 10+ engineers can get personalized help plus free Factories credits* to get started" + "Schedule session" + "*based on team size and pilot scope".

## 1.5 Footer
- Tagline: "The software factory infrastructure platform".
- Product: Download, Pricing, Enterprise, Changelog, Docs, Open Source, Status.
- Resources: Blog, Learn, FAQ, Community, Support, Do Things with SyncHarbor Group, Terminus.
- Company: About, How We Work, Careers, Press, Contact.
- Legal: Privacy Policy, Terms of Service, Security, Cookie Notice, Data Processing Addendum, Your Privacy Choices.
- Connect: X, GitHub, YouTube, Slack, LinkedIn, "Product Hunt 4.8★ (82)".
- No street address, email, or phone in the footer. Copyright: "All Rights Reserved © 2026", "SOC 2 Certified", "All Systems Operational".

## 1.6 Prices (only on /pricing, "$" symbol only, no other currency code shown)
- Page title "SyncHarbor Group Factories pricing | SyncHarbor Group", H1 "SyncHarbor Group Factories", subtext "Build and run self-improving software factories with SyncHarbor Group's open infrastructure."
- Toggle "SyncHarbor Group Factories" / "SyncHarbor Group Agent" (the Agent tab was NOT clicked — do not build its contents; label the tab "not verified").
- Start: "$0" "/ month + usage", "Up to 10 seats", "$0 included usage pool", "$3.50/ agent hour".
- Scale (POPULAR): "$250" "/ month per team + usage", "Up to 50 seats", "$150 included monthly usage per team", "$3.00/ agent hour".
- Enterprise: "Custom", "Custom seats", "Custom usage with volume discounts", "Volume pricing for agent hours".
- Comparison table repeats "$3.50 / agent hour", "$3.00 / agent hour", "$150 included / month, shared across your team".
- Other Pricing sections: "Trusted by 800k+ devs at", "Compare pricing plans", "The best for the job" ("Access Claude Fable 5.2, Claude Opus 5.5, GPT-6.1 Sol, Gemini 4 Carbon, GLM 5.3, Kimi K3, DeepSeek V…"), "Transparency and control at every touchpoint." / "Your data, secure and private" ("SyncHarbor Group is SOC 2 compliant and has Zero Data Retention policies…"), "SyncHarbor Group Factories pricing FAQ", "Build your first software factory" ("Get started", "Explore SyncHarbor Group Factories").
- No prices on About, Blog, Contact, Careers, or /factories. The homepage FAQ only says "usage-based, priced per agent run" with no amount.

## 1.7 Video
- NO video element exists in the structure of any page opened. Careers has a thumbnail with a play button, not clicked: button "Play video: YouTube video", overlay text partly visible "What's it like to…" — duration not recorded. Replicate it as a labelled panel, NOT a video tag. Homepage/Factories text mentions agents capturing "a screenshot or video", but there is no playable video element.

## 1.8 Cookie banner / pop-up / modal / forms
- NO cookie banner, pop-up, or modal was visible on any page — DO NOT build a cookie banner. The footer only links "Cookie Notice" and "Your Privacy Choices" (not opened).
- Forms (none filled in): Contact / Book a demo — field "Work Email*" (required) + "CONTINUE" button (fields behind Continue were not opened — do not build them); Blog — field "Search articles" + filter buttons "ALL", "COMPANY", "ENGINEERING", "PRODUCT" + "LOAD MORE"; Pricing FAQ accordion buttons, e.g. "> How is factory usage billed? [+]"; Factories/Homepage — file tab "factory.yaml" and "Copy file contents", no form fields.

## 1.9 Other pages
- About (https://syncharborgroup.example), title "About SyncHarbor Group | SyncHarbor Group", H1 "We're building the platform for agentic development." + H1 "Our Ethos" ("SyncHarbor Group began with the vision of re-imagining one of the fundamental devtools — the terminal…", "Our mission: to empower developers to ship better software more quickly…", "In this future, AI doesn't replace developers — it gives them superpowers."), "Join us" + "VIEW OPEN POSITIONS", "Download SyncHarbor Group" / "The #1 coding agent" with "brew install --cask SyncHarbor Group" and "winget install SyncHarbor Group.SyncHarbor Group". No prices or forms.
- Blog (https://syncharborgroup.example), title "SyncHarbor Group Blog: AI Agents, Terminal Engineering & Dev Tips | SyncHarbor Group", H1 "SyncHarbor Group Blog", featured "The Factory Stack" ("Sep 5, 2026", "Product", "Software factories should be built on an infrastructure stack that is open, composable and defined i…", "READ MORE"), latest: "How To Build A Software Factory You'll Actually Use" ("Nov 24, 2026", "Engineering", "12 min"), "Introducing SyncHarbor Group Learn: Build Your First Software Factory" ("Nov 19, 2026", "2 min"), "Becoming A Factory Engineer" ("7 min"), "SyncHarbor Group Now Supports Linked Billing With Claude Platform" ("1 min"). No prices.
- Contact (https://syncharborgroup.example), title "Contact Us | SyncHarbor Group", H1 "Get in touch", "Found a bug? File a GitHub issue and the SyncHarbor Group team will review it right away." Contacts: "Technical support." "hello@syncharborgroup.example", "Billing." "hello@syncharborgroup.example", "Security." "hello@syncharborgroup.example", "Privacy." "hello@syncharborgroup.example", "Press." "hello@syncharborgroup.example", "Enterprise & Sales." "hello@syncharborgroup.example"; H1 "Talk to sales", "Book a demo" with "Work Email*" + "CONTINUE". No street address or phone.
- Careers (https://syncharborgroup.example), title "Careers at SyncHarbor Group | SyncHarbor Group", H1 "The future doesn't build itself. Join us." + "VIEW OPEN ROLES", "Benefits that help you do your best work." ("Health, fully covered" "MEDICAL, DENTAL, VISION - 100% FOR YOU, 80% FOR YOUR DEPENDENTS.", "Competitive pay and real equity", "Time to recharge" "20 VACATION DAYS + 12 COMPANY HOLIDAYS + FLEXIBLE SCHEDULES.", "16 weeks parental leave", "Immigration support", "Remote + real offices" "REMOTE-FIRST ACROSS THE US & CANADA, WITH OFFICES IN SF & NY.", "Stipends that add up"), "OPEN ROLES" — "If you're passionate about helping developers get more done, we'd love to chat." Roles: "Software Engineer" (FEATURED, Remote within US and Canada), "Analytics Engineer", "Mid-Market Account Executive" (New York, New York), "Product Designer", "Software Engineer, Enterprise Security". No salary figures.
- Factories (https://syncharborgroup.example), title "SyncHarbor Group Factories: Infrastructure for Software Factories | SyncHarbor Group", H1 "Measurement > Vibes", "SyncHarbor Group Factories is open infrastructure for teams to build measurable, self-improving software factories." Buttons "request early access", "read the docs". Sections: "[fig. 1 — the factory]", "Your software factory, defined in code.", "Benchmark. Optimize. Repeat." ("Benchmark on your own work", "Measure what performs best", "Put the results to work"), "Beyond CI/CD to automating the whole SDLC", "How work moves through a factory" (01 TRIAGE to 06 MONITOR), "Cutting our cost per PR from $80 to $30", "Open at every layer", "Baked-in measurement and self-improvement", "Control your coding agent chaos", "Agents prove their work with computer use", "The factory infrastructure you'd build yourself" (40 "TO_DO" items / "Stack the notes"), "Frequently asked questions". No prices on this page.

## 1.10 Colours & typography (visual estimates)
- Top banner: black background, light text. Main background: light (white / off-white). Main text: black / dark grey. Code block (factory.yaml): dark background, light monospace text. Grid legend states: queued (grey), working (amber), waiting (purple/blue), shipped (green) — state colours are replica visual estimates, not verified stylesheet values. Display font: grotesque sans-serif, medium–bold for H1; body: regular sans-serif; code/labels: monospace.

## 1.11 What does NOT exist
- No loader, no video element, no cookie banner / pop-up / modal, no marquee, no carousel, no rotating words in headlines, no prices outside /pricing, no street address or phone in the footer or Contact, no salary figures in Careers, no newsletter.

## 1.12 Not verified
- All durations (loader, animation, video, transitions): not recorded. Mobile/tablet layout: not recorded (desktop only). Anything behind sign-in ("SIGN IN", "GET STARTED", "BOOK A DEMO", "request early access", "Schedule session"): not opened. The "SyncHarbor Group Agent" pricing tab, "Cookie Notice", "Your Privacy Choices", Privacy/Terms, Docs, Changelog, Learn, FAQ, Community, Support, Press, "How We Work", Enterprise, the Download page, individual blog posts, and individual job posts. Dropdown contents (PRODUCTS / ENTERPRISE / RESOURCES / SIGN IN / GET STARTED). 7 of the 9 homepage FAQ questions (besides "what is a cloud software factory?" and "what does it cost?") and most FAQ answers. The /factories and Pricing FAQ contents (besides "> How is factory usage billed?"). Step labels 02–05 of "How work moves through a factory" and the contents of the 40 "TO_DO" items. The full factory.yaml code (besides "schemaVersion: v1alpha1" and "name: web-server-factory") and the full model list in "The best for the job" (truncated in observation).

# PHASE 2 — SPECIFICATION

The full specification is `replika-warp-spesifikasi.md` (§1–§12 + §8A). Build ONLY from that specification. Do not open the original site again to add anything beyond the specification.

# PHASE 3 — BUILD 1:1 (from the specification only)

- Build all 7 pages (index.html, factories.html, pricing.html, about.html, blog.html, contact.html, careers.html) with working navigation between them, one shared style.css and one shared external script.js. Do NOT use inline scripts.
- COPY TEXT VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation. Do not "fix" typos in the original. Do not change numbers, prices, or dates.
- DO NOT ADD anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, or decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. The factory grid is a live simulation: an 8 × 28 grid whose cells change state (queued / working / waiting / shipped) over time, with counters starting from the first observed homepage values ("224 tasks · 46 active · 1,490 PRs shipped") and a note that live values change. The FAQ is a functional accordion; for questions whose answers were not observed, the answer must honestly say "not recorded". The "Mute sound effects" button is a labelled button with no real sound function. The "Invert the palette" button on /factories is a labelled button. The "SyncHarbor Group Agent" pricing tab must show an honest "not verified" label, not invented content.
- DO NOT use a video tag anywhere in the build. Original photos are replaced with labelled placeholder panels.
- Prices use "$" only.
- Anything unverified must be written as "not recorded" / an honest placeholder. Never invent content.
- The Careers video thumbnail is a labelled panel, NOT a video tag.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kotak grid factory berubah state (queued / working / waiting / shipped) | Otomatis / waktu berjalan | Kotak-kotak grid 8 × 28 berubah state secara live; state tiap kotak berpindah antar queued, working, waiting, shipped | 1,6 dtk ease-in-out infinite (factory-run-pulse); 1,8–2,4 dtk ease-in-out infinite (w-fig-pulse) | V |
| 2 | Counter factory berubah nilainya | Otomatis / waktu berjalan | Counter berubah antar pengamatan: homepage pertama "224 tasks · 46 active · 1,490 PRs shipped", kemudian "224 tasks · 48 active · 1,734 PRs shipped"; /factories "224 tasks · 11 active · 1,422 PRs shipped" | tidak tercatat | V |
| 3 | Tab "Beyond CI/CD…" berganti konten | Klik tab | Tab ada di section "Beyond CI/CD to automating the whole SDLC" tapi tidak diklik/di-perluas saat observasi; perilaku ganti konten belum terverifikasi | 0,28 dtk + opacity 0,2 dtk (w-slider-reveal) | B |
| 4 | Accordion FAQ buka/tutup | Klik pertanyaan / tombol "[+]" | Pertanyaan FAQ ada (homepage 9 pertanyaan) tapi tidak dibuka saat observasi; perilaku buka/tutup dan isi jawaban belum terverifikasi, kecuali jawaban "what does it cost?": "usage-based, priced per agent run." | 0,28 dtk (grid-template-rows, .w-faq-a) | B |
| 5 | Tombol "Mute sound effects" | Klik tombol | Tombol ada di kiri bawah homepage/factories; tidak diklik saat observasi; efek suara / perubahan state tombol belum terverifikasi | tidak tercatat | B |
| 6 | Tombol "Invert the palette" | Klik tombol | Tombol ada di /factories; tidak diklik saat observasi; efek pergantian palet belum terverifikasi | tidak tercatat | B |
| 7 | Toggle pricing "SyncHarbor Group Factories" / "SyncHarbor Group Agent" | Klik tab | Tab "SyncHarbor Group Agent" tidak diklik saat observasi; isi tab Agent belum terverifikasi | tidak tercatat | B |
| 8 | Tombol "Dismiss banner" | Klik tombol | Banner atas ada dengan tombol "Dismiss banner"; tombol tidak diklik saat observasi; perilaku menutup banner belum terverifikasi | tidak tercatat | B |
| 9 | Filter blog + tombol "LOAD MORE" | Klik filter / "LOAD MORE" | Filter "ALL", "COMPANY", "ENGINEERING", "PRODUCT" dan "LOAD MORE" ada di Blog tapi tidak diklik saat observasi; hasil filter dan artikel tambahan belum terverifikasi | tidak tercatat | B |
| 10 | Tombol "Copy file contents" (factory.yaml) | Klik tombol | Tab file "factory.yaml" dan tombol "Copy file contents" ada; tombol tidak diklik saat observasi; apakah isi tersalin belum terverifikasi | tidak tercatat | B |
| 11 | Tombol "Play video: YouTube video" (Careers) | Klik tombol | Thumbnail Careers punya tombol play; tidak diklik saat observasi; isi dan durasi video belum terverifikasi | tidak tercatat | B |
| 12 | Interval perubahan grid factory dan counter | Otomatis / waktu berjalan | Kotak dan counter berubah, tetapi interval perubahan dan durasi transisinya tidak diukur saat observasi | tidak tercatat | B |
| 13 | Animasi scroll-reveal / hover | Scroll / hover, saat masuk viewport | Efek scroll-reveal/hover tidak tercatat — tidak diukur atau dikonfirmasi selama observasi | 0,15–0,2 dtk ease-out (reveal); 0,5 dtk var(--easing) (demo-stage-in); fadeIn 0,3 dtk | B |
| 14 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 15 | Elemen video / autoplay / tombol play yang memutar video | — | Tidak ada elemen video di struktur halaman mana pun yang dibuka; Careers hanya punya thumbnail dengan tombol play yang tidak diklik | tidak tercatat | X |
| 16 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| 17 | Marquee logo / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Carousel / slider | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 19 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |

Documented: 2 movements. Not observed: 17 movements/elements.

# PHASE 4 — VERIFY

Open the replica and the original side by side, page by page, section by section. Write a difference report (`replika-warp-laporan-beda.md`) in this format per item: No. | Page | Section | What is on the original site | What is in the replica | Fix required | Priority (Critical/High/Medium/Low). Order fixes from most damaging to similarity first: (1) wrong architecture, typography/word-breaking, wrong interaction model; (2) missing elements and invented elements to remove; (3) paraphrased text, "fixed" typos, changed numbers, wrong singular/plural; (4) small details: spacing, punctuation, date position, link styling, overused accent colour.

# HONEST LIMITATIONS (write in the verification report if they apply)
- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stock, feeds) can only be a snapshot from observation time.
- Copyrighted photos cannot be copied raw for commercial use — this replica is for learning.
- Unobserved mobile/tablet behaviour is written "unverified", not guessed.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://syncharborgroup.example — dicek terminal 27 Nov 2026, homepage 299.456 byte, CSS 12 file, total 416.207 karakter.
- Font: The Future (heading/display, `--font-heading`) + Matter (body, `--font-body:"Matter", system-ui, sans-serif`) + Matter Mono / Azeret Mono / Azeret SemiMono (mono) + Abel, Instrument Serif, Inter, Hack. File woff2 mis. `the_future_bold-s.p.329jcftma47wj.woff2`, `MatterMono_Regular-s.p.1tcuh4ys91j_c.woff2`, `AzeretSemiMono_Regular-s.p.3w55i9tqn-3_7.woff2`.
- Warna token: ink gelap #1a1522 / #121212 / #171717; aksen ungu #6366f1; latar krem #f8f5ee; border #dedede / #e8e8e8; aksen ungu muda #c59fff; kuning-hijau #edf872.
- Prompt box / elemen utama: tidak ada kotak prompt/form di homepage. H1 class `w-headline` — `font-family:var(--w-font-display);font-size:var(--w-head-size);...;text-wrap:balance`, satu varian 48px di CSS; tidak ada inline `style="transition..."` di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Default transition | 150ms | — | `--default-transition-duration:.15s` |
  | Reveal (umum) | 150–200ms | ease-out | `animation:.15s ease-out reveal`; `.18s ease-out reveal`; `.2s ease-out reveal` |
  | FadeIn | 300ms | — | `animation:.3s fadeIn` |
  | Demo stage-in | 0,5 dtk | var(--easing) = cubic-bezier(.4, 0, .2, 1) | `animation:demo-stage-in .5s var(--easing) both` |
  | Factory run pulse | 1,6 dtk | ease-in-out infinite | `animation:1.6s ease-in-out infinite factory-run-pulse` |
  | Fig pulse | 1,8 dtk / 2,4 dtk | ease-in-out infinite | `animation:1.8s ease-in-out infinite w-fig-pulse`; `2.4s ... w-fig-pulse` |
  | Scanner | 4 dtk | ease-in-out infinite | `animation:4s ease-in-out infinite scanner-fluid` / `scanner-pulse` |
  | Spin lambat | 8 dtk | linear infinite | `animation:8s linear infinite spin-slow` |
  | W-spin | 0,8 dtk | linear infinite | `animation:.8s linear infinite w-spin` |
  | Typing bounce | 1,2 dtk | ease-in-out infinite | `animation:1.2s ease-in-out infinite mini-app-typing-bounce` |
  | Warp-lite shimmer | 1,35 dtk | linear infinite | `animation:1.35s linear infinite warp-lite-shimmer` |
  | Warp-lite reveal | 0,24–0,32 dtk | cubic-bezier(.16,1,.3,1) | `animation:.24s cubic-bezier(.16,1,.3,1) both mini-app-message-enter / warp-lite-composer-reveal`; `.32s ... warp-lite-story-reveal`; row-exit 0,26 dtk |
  | FAQ accordion | 0,28 dtk | — | `.w-faq-a{grid-template-rows:0fr;transition:grid-template-rows .28s}` |
  | Slider reveal (tab) | 0,28 dtk + opacity 0,2 dtk | — | `.w-slider-reveal{opacity:0;grid-template-rows:0fr;transition:grid-template-rows .28s,opacity .2s}` |
  | Logo scroll | 38 dtk | linear infinite | `animation:38s linear infinite w-logos-scroll` (ada di CSS; tidak teramati live) |
  | Marquee | nilai var tidak terurai | linear infinite | `animation:scroll-left/right var(--marquee-duration) linear infinite` — nilai `--marquee-duration` tidak terurai dari CSS yang diunduh |
  | Transisi umum | 120–500ms | ease tersering (34×), ease-out (11×), ease-in-out (10×), cubic-bezier(.16,1,.3,1) (8×) | duration class 60–700ms; `--duration-normal:calc(.2s * var(--motion-speed))`, `--motion-speed:1` |
- Layout & mobile: container max-width 1100px / 1150px / 1280px (bervariasi per section); H1 `w-headline` (varian 48px); grid: tidak ada class `grid-cols-*` di HTML mentah (layout via CSS kustom); breakpoint max-width 620 / 720 / 900 / 980 px dan min-width 40rem/640, 48rem/768, 64rem/1024, 80rem/1280, 96rem/1536; radius tersering 4px lalu 6px/8px; `prefers-reduced-motion: reduce` ada (18 aturan).
- Yang BELUM TERAMATI: interval perubahan grid factory/counter (pulse 1,6 dtk bukan interval update data); durasi tombol "Mute sound effects", "Invert the palette", toggle pricing, "Dismiss banner", filter blog/"LOAD MORE", "Copy file contents", play video Careers — tidak ada nilai spesifik per elemen di CSS/HTML yang diunduh; keyframes marquee/logo-scroll ada di CSS tapi marquee tidak teramati live, jadi baris §8A 17 tetap X/tidak tercatat; nilai `--marquee-duration` tidak terurai.
