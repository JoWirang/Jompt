# Final Prompt — Replica of LatticeCore Plus

- Site URL: https://latticecoreplus.example
- SITE TYPE: SaaS / AI infrastructure — multi-page
- Observation date: 26 Nov 2026 (live desktop observation by Agot, 09:21–09:25 +03)
- Build date: 26 Nov 2026
- Note: all hex values are visual estimates (not taken from the original stylesheet).

## 1. IDENTITY

- Site name: LatticeCore Plus (written "LatticeCore Plus" in the tab title and in some on-site text)
- URL: https://latticecoreplus.example
- Site type: SaaS / AI infrastructure — sandboxes for AI agents (multi-page)
- Observation date: Thursday 26 Nov 2026, 09:21–09:25 +03, desktop browser, Environment 1
- Homepage tab title: "LatticeCore Plus — Sandboxes for AI Agents"

## 2. SITE MAP

Multi-page site. Main pages to replicate:

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://latticecoreplus.example | HOME (header) |
| Pricing | https://latticecoreplus.example | PRICING (header/footer) |
| Blog | https://latticecoreplus.example | BLOG (header/footer) |
| Careers | https://latticecoreplus.example | CAREERS (header/footer) |
| Docs (sandboxes intro) | https://latticecoreplus.example | DOCS (header) |
| About | https://latticecoreplus.example | Not linked in header/footer; opened directly → plain 404 |
| Contact | https://latticecoreplus.example | Not linked; opened directly → plain 404 |

Pages behind sign-in ("DASHBOARD →") were not opened and their contents are not replicated. Links not opened: "TERMS", "PRIVACY", "DPA", "TRUST", "FAQ", "STATUS PAGE", individual blog posts, Docs sub-pages, GitHub/Slack links.

## 3. COLOR PALETTE

Visual estimates from the desktop view (hex values NOT taken from the original stylesheet — estimates only):

- Main background: dark, near black — estimate `#0A0A0B`
- Primary text: white / very light grey — estimate `#F2F2F2`
- Secondary text: grey — estimate `#9A9AA0`
- Green accent ("● RUNNING" indicator, vertical bar below the footer): bright green — estimate `#22C55E`
- Divider lines: dark grey — estimate `#26262A`
- Panels/cards: very dark grey — estimate `#141416`

## 4. TYPOGRAPHY

- Display font (H1 and section titles): grotesque sans-serif, medium weight (observed medium/bold), mixed case; hero H1 "Composable infrastructure for agents."
- Body font: regular sans-serif, medium size, left-aligned.
- Mono/label font: monospace for small all-caps labels (e.g. "EXECUTION ENVIRONMENTS", "BENCHMARKS", "REMOTE DEV · WALKTHROUGH"), terminal text, and code lines.
- Section labels: all caps, small size, with "·" separators (e.g. "HARBOR · EVALS & RL").
- Line-height: not recorded.

## 5. GENERAL LAYOUT

- Centered container layout with a maximum width (exact value not recorded); content left-aligned inside the container.
- Header is a single row: logo left, nav center, CTAs right.
- Sections stacked vertically from top to bottom, separated by thin lines / spacing.
- Corner radius: small (panels and buttons are mostly square / small radius) — exact value not recorded.
- Footer: several link columns + brand/copyright row + a green vertical bar below the footer.

## 6. SECTION ORDER PER PAGE

### Homepage (https://latticecoreplus.example)
1. Header/nav
2. Hero (H1, subtext, 3 buttons, code tabs + terminal)
3. "POWERING WORLD CLASS TEAMS" (customer logos)
4. "EXECUTION ENVIRONMENTS" — "Give your agent a computer."
5. "BENCHMARKS" — "The fastest sandbox file system."
6. "HARBOR · EVALS & RL" — "Harbor integration for agents evals and RL rollouts."
7. "ORCHESTRATION" — "Sandbox-native orchestration for agents."
8. "REMOTE DEV" — "SSH in from any machine. The sandbox is your dev environment too." (including the walkthrough panel "REMOTE DEV · WALKTHROUGH ● 0:45")
9. "Sandbox integrations for the agents and harnesses you already run."
10. "BACKED BY" (Redpoint Ventures, Amplify Partners)
11. "DEPLOY & TRUST" — "Serverless developer experience in your cloud."
12. "THE SANDBOX DIGEST" (newsletter)
13. Final CTA — "Ship agents faster with LatticeCore Plus."
14. Footer

### Pricing (https://latticecoreplus.example)
1. Header/nav
2. H1 "Find a plan to power your agentic solution."
3. Plan table (Free / Usage Credits / Pro / Enterprise)
4. Credit packs
5. Metered rates
6. GPU (NVIDIA H100)
7. Pricing calculator (interactive)
8. Pricing FAQ (accordion)
9. Final H2 "Start free. Add credits when you scale."
10. Footer

### Blog (https://latticecoreplus.example)
1. Header/nav
2. H1 "Engineering log." + subtext + stats (EDITION Q4 · 2026, POSTS 51, AUTHORS 18)
3. Toggle "Switch to paper mode" / "DARK"
4. Featured post
5. Category filters
6. Post list + "LOAD OLDER POSTS →" button
7. Newsletter ("One dispatch per month from the LatticeCore Plus team — no spam.")
8. Footer (with an extra "PRODUCTS" column)

### Careers (https://latticecoreplus.example)
1. Header/nav
2. H1 "Build the OS for agentic applications." + "JOIN THE TEAM · HIRING · 2026" + stats (OPEN ROLES 2, HQ SF, TEAM Global, REMOTE OK Yes)
3. "§01 · THE MISSION"
4. "§02 · WHAT WE'VE BUILT"
5. Benefits (including "$200 / month stipend")
6. Technology stack
7. Role list (001, 002)
8. Hiring steps
9. Contact (hello@latticecoreplus.example)
10. Footer

### Docs (https://latticecoreplus.example)
1. Docs header/nav
2. H1 "Sandbox and Orchestration Infrastructure for Agents" + intro
3. Top tabs (Sandboxes, GitHub Actions, Cloud Volumes, Git Repositories, Orchestrate, Platform Features, API Reference, FAQ)
4. Code example "tl sbx create"
5. "Ask a question" + "Send message" button (disabled) + "Was this page helpful?" (Yes/No)

### About / Contact
- Both are plain 404s: "This page could not be found."

## 7. PER SECTION

### 7.1 Homepage — Header/nav
- Logo: "LatticeCore Plus"
- Nav: "HOME", "BLOG", "PRICING", "CAREERS", "DOCS", "Community" (dropdown: "GitHub", "Slack community"), "TALK TO FOUNDER", "DASHBOARD →"

### 7.2 Homepage — Hero
- H1: "Composable infrastructure for agents."
- Subtext: "Isolated sandboxes, hosted Git, and a versioned filesystem for deploying agent harnesses, running RL rollouts and evals, and building CI that scales."
- Hero buttons: "GET STARTED FOR FREE →", "BOOK A DEMO", "COPY SETUP FOR MY AGENTS"
- Code tabs: "PYTHON sandbox.py", "TYPESCRIPT sandbox.ts", "CLI ~ $ LatticeCore Plus"
- Code line: "$ npm i @tensorlakeai/LatticeCore Plus", "GET API KEY →"
- Hero terminal: "● RUNNING" indicator and check lines:
  - "✓ sandbox created sbx_rhcj28c · LatticeCore Plus/ubuntu-minimal · 460 ms"
  - "✓ npm install (143 pkgs) · 1.7 s"
  - "✓ npm run build · compiled in 4.8 s"

### 7.3 Homepage — "POWERING WORLD CLASS TEAMS"
- Customer logos: "Datadog", "Bespoke Labs", "Continual", "Fleet AI", "Indent.com", "Hercules", "Core Automation"

### 7.4 Homepage — "EXECUTION ENVIRONMENTS"
- Title: "Give your agent a computer."
- Text: "POSIX directory mounts and hosted Git so your agents never lose the work they produce."
- Points: "A versioned filesystem you mount like a disk.", "Managed Git that scales to millions of repos.", "Store anything an agent produces. Version all of it." ("Generated code", "Generated artifacts", "Documents", "Session memory")
- Points: "Suspend, resume, and copy a whole machine." ("Pause on idle. Wake in a second.", "Fork a running VM, memory and all.")

### 7.5 Homepage — "BENCHMARKS"
- Title: "The fastest sandbox file system."
- Sub-label: "SQLite benchmark — 2 vCPU, 4 GB RAM, 100k inserts"
- Benchmark rows (verbatim):
  - "LatticeCore Plus 2.45s 1.0×"
  - "VERCEL 3.00s 1.2×"
  - "E2B 3.92s 1.6×"
  - "MODAL 4.66s 1.9×"
  - "DAYTONA 5.51s 2.2×"
- Metrics: "FSYNC 4.1×", "SEQ WRITE 2.8×", "RAND READ 1.9×", "COLD START 84ms"

### 7.6 Homepage — "HARBOR · EVALS & RL"
- Title: "Harbor integration for agents evals and RL rollouts."
- Points: "Run your Docker image, unchanged", "Pre-published, boots in seconds", "Snapshot & scale rollouts", "1.7× faster than the next best provider."

### 7.7 Homepage — "ORCHESTRATION"
- Title: "Sandbox-native orchestration for agents."
- Text: "Once sandbox usage turns into a real application, Orchestrate coordinates it."

### 7.8 Homepage — "REMOTE DEV"
- Title: "SSH in from any machine. The sandbox is your dev environment too."
- Points: "PORTABLE IDENTITY", "SUSPEND ON IDLE", "STATE SURVIVES RESUME", "PTY OVER WEBSOCKET"
- Walkthrough panel (NOT a video): "REMOTE DEV · WALKTHROUGH" "● 0:45" showing a VS Code screen ("VISUAL STUDIO CODE", "OPENING REMOTE…"). No play button was listed or clicked; "0:45" is only a displayed label, not a verified playback duration.

### 7.9 Homepage — Integrations
- Title: "Sandbox integrations for the agents and harnesses you already run."
- List: "Claude Managed Agents", "Harbor", "Scale AI AgentEnv", "OpenCode", "Crabbox", "Devin Outposts", "Cursor Cloud Agents", "DeepSeek Harness"

### 7.10 Homepage — "BACKED BY"
- "Redpoint Ventures", "Amplify Partners"

### 7.11 Homepage — "DEPLOY & TRUST"
- Title: "Serverless developer experience in your cloud."
- Label: "COMPLIANCE SOC 2 · HIPAA"
- Text: "Bring LatticeCore Plus into your cloud.", "Security built for agentic workflows." ("Firecracker isolation", "Tracing & observability", "SOC 2 Type II · HIPAA")

### 7.12 Homepage — "THE SANDBOX DIGEST" (newsletter)
- Title: "THE SANDBOX DIGEST"
- Text: "Subscribe for release notes, benchmarks, deep dives.", "ONE DISPATCH PER MONTH · NO SPAM"
- Form: textbox placeholder "hello@latticecoreplus.example" (required) and button "SUBSCRIBE →" (not filled in)

### 7.13 Homepage — Final CTA
- Title: "Ship agents faster with LatticeCore Plus."
- Code: "$ pip install LatticeCore Plus", "# or: npm i @tensorlakeai/LatticeCore Plus"
- Buttons: "GET STARTED FOR FREE →", "READ THE DOCS"

### 7.14 Homepage — Footer
- Logo "LatticeCore Plus"
- Line: "[ LatticeCore Plus INC. ] HQ: SF / TEAM: GLOBAL_" (with blinking cursor/underscore)
- Copyright: "© 2026 LatticeCore Plus INC. ALL RIGHTS RESERVED."
- Column "DEVELOPERS": "DOCS", "FAQ", "STATUS PAGE", "GITHUB"
- Column "COMPANY": "BLOG", "PRICING", "CAREERS"
- Column "LEGAL": "TRUST", "TERMS", "PRIVACY", "DPA"
- Green vertical bar below the footer.
- No street address, email, or phone in the footer.

### 7.15 Pricing — H1 and plans
- Tab title: "Pricing — LatticeCore Plus"
- H1: "Find a plan to power your agentic solution."
- Page label: "COMPARE PLANS · ALL PRICES IN USD" (this phrase is quoted in the specification/diff report only; it must NOT appear in the build)
- Plans:
  - "Free" — "$0" "FOREVER" ("1 sandbox at a time", "1 vCPU · 1 GB RAM · 10 GB disk", "Up to 2 hours")
  - "Usage Credits" — "$5" "STARTING CREDIT PACK" ("$5–$20 prepaid packs", "500–2,000 CUs · $0.01 per CU")
  - "Pro" "MOST POPULAR" — "$250" "PER BILLING CYCLE" ("INCLUDES 25,000 CU ($250 OF USAGE) PER BILLING CYCLE. ADDITIONAL USAGE IS BILLED AT $0.01 PER CU")
  - "Enterprise" — "Custom" "QUOTE"
- Credit packs: "$5" "500 CUS", "$10" "1,000 CUS", "$20" "2,000 CUS"; "1 CU = $0.01"
- Metered rates: Active CPU "$0.07" (on-demand) / Pro "$0.042" per core-hour; "1 GB RAM" "$0.015" / "$0.009" per hour; Disk "$0.0002" / "$0.0001" per GB-hour; Snapshot storage "$0.07" per GB-month.
- GPU: "NVIDIA H100" "$3.95" "PER GPU-HOUR"
- No € or £ prices were visible.

### 7.16 Pricing — Calculator
- Inputs (displayed default values): "Sandbox sessions per month" 3000, "Average session length" 25 (minutes), "vCPU per sandbox" 2 core, "RAM per sandbox" 4GB, "Disk per sandbox" 20GB, "CPU actively executing" 30%, "Snapshots retained" 0GB.
- Displayed default results: "ON-DEMAND · TOTAL $132.50" "13,250CU", "PRO · TOTAL $250.00" "7,900CU".
- Sliders update the totals when changed (sliders were not moved during observation).

### 7.17 Pricing — FAQ and final H2
- Pricing FAQ — accordion buttons, e.g. "How do Usage Credits work? +", "What does Pro include? +" (answers were not opened during observation)
- FAQ email: "hello@latticecoreplus.example"
- Final H2: "Start free. Add credits when you scale."

### 7.18 Blog
- Tab title: "Engineering Log — The LatticeCore Plus Blog"
- H1: "Engineering log."
- Subtext: "Dispatches from the LatticeCore Plus runtime team — how we build the sandbox layer under five million agent workloads…" (truncated in the view)
- Stats: "EDITION Q4 · 2026", "POSTS 51", "AUTHORS 18"
- Toggle: "Switch to paper mode" / "DARK" (not clicked)
- Featured post: "A sandbox that holds a whole environment", "OCT 14, 2026", "6 MIN READ", "Shanshan Wang"
- Filters: "ALL [23]", "ENGINEERING [22]", "RESEARCH [0]", "PRODUCT [1]", "COMPANY [0]", "COMMUNITY BUILDS [28]"
- Button: "LOAD OLDER POSTS →" (not clicked)
- Blog newsletter: "One dispatch per month from the LatticeCore Plus team — no spam."
- Blog footer adds a "PRODUCTS" column ("SANDBOXES", "TOOL EXEC", "RL ENVS", "ORCHESTRATION", "BYOC") and the lines "© 2026 LatticeCore Plus INC.", "BUILT IN SF · SHIPPED GLOBALLY"
- The only price on the Blog: "37¢ per Batch" in a community-build title (full title not recorded).

### 7.19 Careers
- Tab title: "Careers — LatticeCore Plus"
- H1: "Build the OS for agentic applications."
- Label: "JOIN THE TEAM · HIRING · 2026"
- Stats: "OPEN ROLES 2", "HQ SF", "TEAM Global", "REMOTE OK Yes"
- "§01 · THE MISSION" — "Unlock your data — wherever it lives."
- "§02 · WHAT WE'VE BUILT" — "A compute engine from the ground up, in Rust."
- Benefits include: "$200 / month stipend" (full benefits list not recorded)
- Stack: "RUST · FIRECRACKER · S3 · POSTGRES · TYPESCRIPT · PYTHON · REACT · KUBERNETES"
- Roles: "001 Senior Product Engineer", "002 Distributed Systems Engineer", both "ENGINEERING REMOTE FULL-TIME APPLY →"
- Hiring steps: "Intro call 20 MIN", "Technical deep-dive 90 MIN", "Team & values 2 HRS", "Offer 72 HRS"
- Contact: "hello@latticecoreplus.example"

### 7.20 Docs (sandboxes intro)
- Tab title: "LatticeCore Plus Documentation"
- H1: "Sandbox and Orchestration Infrastructure for Agents"
- Intro: "LatticeCore Plus provides isolated MicroVM sandboxes that boot in hundreds of milliseconds…" (truncated)
- Top tabs: "Sandboxes", "GitHub Actions", "Cloud Volumes", "Git Repositories", "Orchestrate", "Platform Features", "API Reference", "FAQ"
- Code example: "tl sbx create"
- Form: textbox "Ask a question", button "Send message" (disabled), buttons "Yes" / "No" under "Was this page helpful?"
- No prices on that page.

### 7.21 About / Contact — 404
- https://latticecoreplus.example → plain "404" / "This page could not be found."
- https://latticecoreplus.example → the same plain 404 / "This page could not be found."
- There is no contact form at that URL.

## 8. COMPONENTS & INTERACTIONS

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Indikator "● RUNNING" di terminal hero | Otomatis saat halaman dimuat | Indikator hijau "● RUNNING" terlihat di terminal hero | 1.6s ease-in-out infinite (run-pulse, CSS) | V |
| 2 | Baris cek terminal muncul berurutan | Otomatis saat halaman dimuat | Baris cek tampil: "✓ sandbox created sbx_rhcj28c · LatticeCore Plus/ubuntu-minimal · 460 ms", "✓ npm install (143 pkgs) · 1.7 s", "✓ npm run build · compiled in 4.8 s" | tidak tercatat | V |
| 3 | Kursor berkedip / garis bawah di footer | Otomatis / waktu berjalan | Kursor berkedip di "[ LatticeCore Plus INC. ] HQ: SF / TEAM: GLOBAL_" | 1s steps(2, jump-none) infinite (tlblink, CSS) | V |
| 4 | Bar vertikal hijau di bawah footer | Otomatis / statis | Bar vertikal hijau terlihat di bawah footer | tidak tercatat | V |
| 5 | Section muncul saat scroll (scroll-reveal) | Scroll, saat masuk viewport | Section muncul saat scroll | tidak tercatat | V |
| 6 | Slider kalkulator Pricing memperbarui total | Mengubah slider | Slider memperbarui total saat diubah (slider tidak diubah saat observasi; perilaku pembaruan tercatat dari laporan) | tidak tercatat | V |
| 7 | Toggle blog "Switch to paper mode" / "DARK" | Klik toggle | Toggle ada di Blog; tidak diklik saat observasi; perubahan mode belum terverifikasi | tidak tercatat | B |
| 8 | Accordion FAQ Pricing buka/tutup | Klik pertanyaan / tombol "+" | Tombol accordion mis. "How do Usage Credits work? +", "What does Pro include? +" ada; tidak dibuka saat observasi; isi jawaban belum terverifikasi | tidak tercatat | B |
| 9 | Tab kode hero PYTHON / TYPESCRIPT / CLI berganti konten | Klik tab | Tab "PYTHON sandbox.py", "TYPESCRIPT sandbox.ts", "CLI ~ $ LatticeCore Plus" ada; tidak diklik saat observasi; isi panel tiap tab belum terverifikasi | tidak tercatat | B |
| 10 | Filter blog + tombol "LOAD OLDER POSTS →" | Klik filter / tombol | Filter "ALL [23]", "ENGINEERING [22]", "RESEARCH [0]", "PRODUCT [1]", "COMPANY [0]", "COMMUNITY BUILDS [28]" dan tombol "LOAD OLDER POSTS →" ada; tidak diklik saat observasi; hasil filter dan artikel tambahan belum terverifikasi | tidak tercatat | B |
| 11 | "Ask a question" Docs + tombol "Send message" + "Yes" / "No" | Ketik / klik | Textbox "Ask a question", tombol "Send message" (disabled), tombol "Yes" / "No" di bawah "Was this page helpful?" ada; tidak digunakan saat observasi | tidak tercatat | B |
| 12 | Tombol "COPY SETUP FOR MY AGENTS" | Klik tombol | Tombol ada di hero; tidak diklik saat observasi; apakah teks tersalin belum terverifikasi | tidak tercatat | B |
| 13 | Dropdown nav "Community" | Klik / hover | Dropdown "Community" ("GitHub", "Slack community") ada; tidak dibuka saat observasi | tidak tercatat | B |
| 14 | Form newsletter (SUBSCRIBE →) | Submit form | Textbox "hello@latticecoreplus.example" + tombol "SUBSCRIBE →" ada; tidak diisi/dikirim saat observasi | tidak tercatat | B |
| 15 | Durasi / easing semua animasi | — | Semua durasi animasi tidak tercatat / tidak diukur saat observasi | Sebagian terukur — lihat INSPEKSI TERMINAL (kursor 1s, dot RUNNING 1.6s, wordmark 40s); sisanya tidak tercatat | B |
| 16 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 17 | Marquee logo / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Carousel / slider konten | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 19 | Animasi counter angka | — | Tidak ada counter beranimasi yang teramati | tidak tercatat | X |
| 20 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 21 | Elemen video / autoplay / tombol play video | — | Tidak ada elemen <video> di homepage atau halaman lain yang dibuka; walkthrough hanya panel berlabel "REMOTE DEV · WALKTHROUGH ● 0:45" | tidak tercatat | X |
| 22 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |

Documented: 6 movements. Not observed: 16 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://latticecoreplus.example — dicek terminal 27 Nov 2026, homepage 153.959 byte, CSS 2 file, total 154.648 karakter (`00wmstz-tggp~.css` 95.856 byte, `10l~5p4nfx4tm.css` 58.794 byte).
- Font: **PP Neue Montreal** (display; fallback Inter Tight, Neue Haas Grotesk, system-ui) + **JetBrains Mono** (mono; fallback ui-monospace, SFMono-Regular, Menlo). File woff2: tidak tercatat di CSS yang terdownload (7 @font-face, tanpa URL woff2 di file CSS yang diambil).
- Warna token: --bl-ink-2 #2a2a28, --bl-ink-3 #4b4f4e, --bl-ink-4 #6a6f6e, --bl-dim #8a8f8e, --bl-rule #d9d6d2, --bl-rule-2 #e5e2dd, --bl-rule-soft #edeae5, --bl-accent-2 / --bl-eng #0e8a69, --bl-res #4a5a9e; hex lain yang muncul: #c05621, #82aaff, #e6c07b.
- Prompt box / elemen utama: satu inline style `transition:opacity 200ms` (tanpa easing tercatat) di HTML; H1 "Composable infrastructure for agents." tidak ada di HTML mentah (JS-rendered) — class H1 tidak tercatat.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Kursor berkedip footer (tlblink) | 1s | steps(2, jump-none) infinite | CSS |
  | Kursor blok hijau terminal (afdvBlink) | 1.05s | step-end infinite | CSS |
  | Spinner (afdvSpin) | 1.1s | linear infinite | CSS |
  | Highlight pulse (hlpulse) | 1.2s | ease-out | CSS |
  | Dot hijau RUNNING (run-pulse) | 1.6s | ease-in-out infinite | CSS |
  | Pulse dot (pr-pulse) | 2s | ease-in-out infinite | CSS |
  | Wordmark besar geser (tl-bigmark-scroll) | 40s | linear infinite | CSS |
  | Transisi opacity inline | 200ms | tidak tercatat (tanpa easing di inline style) | HTML |
- Layout & mobile: breakpoint `@media (max-width:…)` 720 / 780 / 820 / 900 / 1080 / 1100 px (desktop-first, bukan min-width Tailwind); container `max-width:720px` tercatat di HTML; grid: tidak ada class grid-cols-* di HTML mentah; radius tersering 2px (17×), lalu 50% (16×); font-size tersering 11px (86×), 10px (75×), 14px (36×); `prefers-reduced-motion: reduce` ada (4 aturan).
- Yang BELUM TERAMATI: class H1 / container / grid lengkap (H1 tidak ada di HTML mentah); file woff2; `--default-transition-duration` tidak ada di CSS yang terdownload; durasi scroll-reveal dan slider kalkulator Pricing tidak ada di CSS yang terdownload; durasi kemunculan berurutan baris cek terminal (angka "460 ms / 1.7 s / 4.8 s" adalah isi teks, bukan durasi CSS).


### 8B. Other components
- Hero code tabs: only the line "$ npm i @tensorlakeai/LatticeCore Plus" was recorded; the PYTHON/TYPESCRIPT panel contents were not recorded.
- Pricing FAQ accordion: only 2 questions recorded; answers were not opened.
- Pricing calculator: 7 inputs + default results recorded; the formula is derived from the observed metered rates (see diff report).
- Blog: only 1 featured post recorded; other posts under the filters were not recorded.
- Original photos are replaced with labeled placeholder panels in the replica.
- The "REMOTE DEV" walkthrough is replicated as a labeled panel, NOT a video tag.

## 9. FLOWS

1. Newsletter (homepage/blog): type an email in the "hello@latticecoreplus.example" textbox → click "SUBSCRIBE →" (not submitted during observation; the post-submit flow is not recorded).
2. Pricing calculator: change the sliders/inputs (sessions, length, vCPU, RAM, disk, % active CPU, snapshots) → the ON-DEMAND and PRO totals update.
3. Pricing FAQ: click an accordion question → the answer opens (not opened during observation).
4. Docs: type in "Ask a question" → click "Send message" (disabled) → click "Yes"/"No" under "Was this page helpful?" (not used during observation).
5. Navigation: header HOME/BLOG/PRICING/CAREERS/DOCS and footer links connect the pages; "DASHBOARD →" leads to the sign-in area (not opened).

## 10. RESPONSIVE

- Only desktop was observed (screenshot 1919×998). Mobile/tablet layout: not recorded.
- The replica uses simple responsive layout (grids shrink, nav wraps) with no claim that it matches the original mobile layout.

## 11. WHAT DOES NOT EXIST

- No loader/preloader — not built.
- No video element — no video tag in the build.
- No cookie banner / pop-up / modal — not built.
- No marquee, carousel, animated counter, or rotating headline words — not built.
- No prices on the homepage or Blog (except "37¢ per Batch" in a community-build title).
- No working About or Contact page — both are plain 404s on the original site; the replica uses not-found.html.
- No pages behind sign-in (Dashboard), Terms, Privacy, DPA, Trust, FAQ, Status Page — not built.
- No preview files — per Jo's order of 25 Nov 2026, previews are no longer generated.

## 12. WHAT IS STILL UNCERTAIN

- All animation durations/easings: not recorded.
- Contents of the hero PYTHON and TYPESCRIPT code-tab panels: not recorded (only the tab labels).
- Pricing FAQ accordion answers: not opened.
- Blog post list beyond the featured post; individual post contents: not opened.
- Full Careers benefits list: only "$200 / month stipend" was recorded.
- Section paragraphs truncated in the browser text view (Blog subtext, Docs intro, some section paragraphs): exact full wording not verified.
- Mobile/tablet layout: not recorded.
- Anything behind sign-in / "DASHBOARD →": not recorded.
- Exact hex color values and font weights: visual estimates only.
- Links not opened: "TERMS", "PRIVACY", "DPA", "TRUST", "FAQ", "STATUS PAGE", Docs sub-pages, GitHub/Slack links.

## BUILD RULES (from the replica guide v2)

- Copy text VERBATIM. Do not paraphrase, shorten, change case, or change punctuation.
- Do NOT "fix" typos in the original.
- Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, badges, eyebrow labels, marquees/tickers, arrow icons, or other decoration not in the specification.
- Do NOT change interaction models. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weights.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text.
- Do NOT replace photos carelessly. Describe the original photo in as much detail as possible; if a substitute must be used, record it as a difference in the verification report.
- Do NOT "beautify" or "improve" the design. The job is to imitate, not redesign.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it under WHAT IS STILL UNCERTAIN.
- Prices are written exactly as observed ("$" only, no ISO code). Do NOT write "USD" anywhere in the build (HTML/CSS/JS).
- No <video> tags in the build — the "REMOTE DEV · WALKTHROUGH ● 0:45" walkthrough is replicated as a labeled panel, not a video.
- Original photos are replaced with labeled placeholder panels.
- No preview files are generated.
