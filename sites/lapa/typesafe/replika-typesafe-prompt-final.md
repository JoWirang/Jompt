# Final Replica Prompt — RelayFlow 67 (#114)

- Site URL: https://relayflow67.example
- Site type: Company profile / landing page for an AI lab (multi-page)
- Observation date: Thursday, 26 November 2026, 11:42–11:50 +03 (08:42–08:50 UTC), live desktop
- Source: ~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md, section "## RelayFlow 67"
- Note: hex values are visual estimates, not values from a stylesheet.
- Project: 2145 templates, batch 23, site #114.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild RelayFlow 67 (https://relayflow67.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Identity

- Site name: RelayFlow 67
- URL: https://relayflow67.example
- Site type: Company profile / landing page for an AI lab — multi-page (homepage + Enterprise, Blog/Thoughts, Contact, Manifesto, Team, Docs Models on a subdomain, Careers redirecting externally to Ashby).
- Homepage page title: "Home - RelayFlow 67"
- Positioning: "The First (Public) System One Model; Jev Gives AI The Properties Of Code". Main product: Jev, a System One model.
- Language: English. No light/dark mode was observed on the main site; Docs (Mintlify) uses a dark theme.

## Sitemap

Multi-page. Hierarchy:

- Homepage — https://relayflow67.example (the main page to replicate first)
- Enterprise — https://relayflow67.example (from header "Enterprise")
- Thoughts / Blog — https://relayflow67.example (H1 "Thoughts"; nav label "Thoughts" links to ./blog)
- Company (header dropdown) — only two items:
  - Manifesto — https://relayflow67.example
  - Our Team — https://relayflow67.example
- Docs — https://relayflow67.example (external subdomain, Mintlify dark theme)
  - Models — https://relayflow67.example (the destination of the /pricing redirect)
- API RelayFlow 67 — https://relayflow67.example (with ↗; not opened / not signed in — not verified)
- Contact Us — https://relayflow67.example
- Careers — https://relayflow67.example — redirects off-site to https://relayflow67.example ("RelayFlow 67 Jobs")
- /pricing — does NOT stay on relayflow67.example: redirects to https://relayflow67.example
- /about — 404 (Framer page: "Page not found" / "This page doesn't exist or has moved.", "Back to home")
- /thoughts — 404 (same Framer page; the correct route for "Thoughts" is /blog)
- Behind sign-in: "Create Account" / "API RelayFlow 67" — not opened, contents not verified.
- Legal pages linked in the footer (Terms of Use, Privacy Policy, Acceptable Use Policy, Accessibility) — linked but not opened, contents not recorded.

## Colour palette

Visual estimates (hex values are visual estimates):

- Main background white: #FFFFFF — homepage, loader, and most pages.
- Main text black / near-black: #111111 — headings, body text, loader box outline.
- Secondary text grey: #666666 (estimate) — small text / captions.
- Pink accent: #FF5C8A (estimate) — pink dotted field in the hero visual.
- Pure black: #000000 — cookie banner bar at bottom-centre, dark buttons.
- Light grey lines / borders: #E5E5E5 (estimate) — table and card separators.
- Docs Models (Mintlify): dark theme — dark background, light text (hex values not recorded).

## Typography

- Display / heading font: grotesque sans-serif, medium–bold weight (as observed), mixed case; homepage H1 in two lines with a semicolon: "The First (Public) System One Model; Jev Gives AI The Properties Of Code".
- Body font: sans-serif, regular, left-aligned.
- Monospace font: for the loader percentage ("0%", "98%") and the small text "RelayFlow 67 Version 0.01 ©2026. All rights reserved. Made in SF. With Love. TS.AI.0S1".
- Relative sizes: H1 largest; section titles large; eyebrow labels small; table text small.
- Alignment: mostly left-aligned; hero and several sections are left-aligned (not centred).
- Font weight: do not make it extra-bold — medium (as observed) for headings.

## General layout

- Container with side padding; content is not full-bleed except the hero pink dotted visual and the large "RelayFlow 67" logo at the close.
- Large spacing between sections; sections separated by white space, not heavy rules.
- Corner radius: small / near 0 on cards and buttons (as observed).
- Shadows: minimal; the hero floating windows appear to float above the dotted field.
- Tables: the Jev.Cost table and the Hallucinations table with column headers and thin separators.

## Section order per page

### Homepage (https://relayflow67.example)

1. Loader (white overlay, see §8A row 1)
2. Header/nav: logo "RelayFlow 67"; "Enterprise", "Thoughts", "Company" (dropdown: "Manifesto", "Our Team"), "Docs", "API RelayFlow 67" (↗), "Contact Us"
3. Announcement banner: "Oct 9, 2026 • RelayFlow 67 News We raised a really big Series A led by a16z 🤑 View announcement" (Series A amount not recorded)
4. Hero: eyebrow "Introducing Jev … Intelligence beyond chat"; "Watch Our Launch Video"; H1 "The First (Public) System One Model; Jev Gives AI The Properties Of Code"; buttons "Join Discord" and "Create Account"; hero visual of a pink dotted field with floating windows ("LM", "RLHF", "RLCD", "RLVR", "Clock Tool 1.1", "Thursday, Nov 26, 2026" + live ticking clock, "Glider 1.1", "Game of Life", small panel "Jev [RelayFlow 67] 193.6x $0.39"); small text "RelayFlow 67 Version 0.01 ©2026. All rights reserved. Made in SF. With Love. TS.AI.0S1"
5. "We Took The Opposite Research Direction" — "Not Chat", "A New Model", "Decisions, Not Strings", "Calibrated Confidence", "More Like Code"
6. "193.6x Faster, 444.6x Cheaper." — "*Based On Workflows For System One Tasks", link "(Proof)", "Watch the real video", "Built For Automation"; cost/time comparison: "Cost $0.000081 / Completed in 0.114s" (RelayFlow 67) vs "Cost $0.013880 / Completed in 8.566s" (LLMs)
7. "Jev's Intelligence Per Dollar Is Literally Off The Charts." — chart "Workflow Intelligence vs. Cost", caption "Jev is the lowest-cost model shown, at roughly 68% accuracy."
8. "Machine-Native Intelligence" / "Hallucinations" table
9. "Zero Hallucinations"
10. "Jev.Cost" table
11. "$42 Per Billion input tokens." / "238x Lower input price than Claude Fable 5.1"
12. "Come Build With Us" — "Open Roles"
13. "TypeSafeAI Blog" (3 posts)
14. FAQ "We Give A FAQ" (10 questions, only the first open by default)
15. Large "RelayFlow 67" logo
16. Footer: "RelayFlow 67 © 2026", "Contact", "Terms of Use", "Privacy Policy", "Acceptable Use Policy", "Accessibility", "LinkedIn", "X"
17. Black cookie banner bar at bottom-centre on every relayflow67.example page

### Enterprise (https://relayflow67.example)

1. Same loader
2. Same header
3. H1 "Put Jev To Work" / "Jev For Enterprise"; "Jev makes typed decisions for your software. Classify, score, and route quickly, at low cost. Talk to sales to get started."; button "Contact Us"
4. "Case Studies" / "Replace Your Expensive LLMs" — Jack & Jill, MotherDuck, Sardine
5. "Your Data" — SOC2 Type II, ZDR Zero Retention, No Training On Your Inputs
6. "For Teams And High Volume" — Capacity / Higher Rate Limits, "Talk To Sales"
7. FAQ "We Give A FAQ" (7 questions; only the cost question was opened)
8. Close "Let's Talk Business" — buttons "Enterprise", "Partnerships", "Individual Builders", "Support center"
9. Same footer + cookie banner

### Blog / Thoughts (https://relayflow67.example)

1. Same loader
2. Same header
3. H1 "Thoughts"; filters "All", "Media"
4. List of 8 entries (see below)
5. Same footer + cookie banner

### Contact (https://relayflow67.example)

1. Same loader
2. Same header
3. H1 "How Can We Help?"; 3 large buttons "Enterprise", "Partnerships", "Individual Builders"; link "Support center"
4. Lower area: iframe / Unicorn Studio scene (contents not exposed in the page text)
5. Same footer + cookie banner

### Manifesto (https://relayflow67.example)

1. Same header (loader not specifically recorded for this page — not recorded)
2. H1 "Composable AI: Build Prod, Not God"
3. "Our Mission"; "We Already Have General Intelligence"; "Beyond Horseless Carriages"; "Safe Emergence"; "A New Shape Of Intelligence" (Step One, Step Two, Step Three); close "We're Building Prod, Not God."
4. Same footer + cookie banner

### Team (https://relayflow67.example)

1. Same header
2. H1 "Build Prod, Not God", "Open Roles"
3. "Founders" — CEO Diogo Almeida, COO Sasha Sheng, CTO Erik Gafni
4. "Culture"
5. "Values" (6 values)
6. Same footer + cookie banner

### Docs Models (https://relayflow67.example Mintlify dark theme)

1. No preloader; no cookie banner
2. H1 "Models": "Jev is RelayFlow 67's flagship model and the first System One model. Every model on this page is served by the same endpoint, POST /v1/systemone."
3. Table Jev 1.14 vs Jev 1.13
4. "Jev 1.14 is the newest Jev release, available from October 14, 2026."
5. Docs sidebar: "Models", "Agent skill", "Legal", "Model jaggedness", "Changelog", "POST System One", "GET List models", "Errors", "Client SDKs", "Python SDK", "JavaScript SDK"

### 404 (https://relayflow67.example and /thoughts)

- Framer page: "Page not found" / "This page doesn't exist or has moved.", link "Back to home".

### Careers (external redirect)

- https://relayflow67.example redirects to https://relayflow67.example ("RelayFlow 67 Jobs"); hero "Careers at RelayFlow 67" / "Join us" / "We're an AI lab building intelligence beyond chat: AI designed to work inside software and power real-world automation" / "San Francisco office · In person" / "Open positions 20". All roles San Francisco Office, Full-time, On-site except 1 contract. No salary figures.

## Per-section content

### Homepage — hero and research direction

- Eyebrow: "Introducing Jev … Intelligence beyond chat"
- "Watch Our Launch Video" — not played; destination not recorded.
- H1: "The First (Public) System One Model; Jev Gives AI The Properties Of Code"
- Buttons: "Join Discord", "Create Account" (destination / contents behind them not verified).
- Hero visual: pink dotted field with floating windows labelled "LM", "RLHF", "RLCD", "RLVR", "Clock Tool 1.1", "Thursday, Nov 26, 2026" and a live ticking clock (seen e.g. 11:44:34, 11:50:21), "Glider 1.1", "Game of Life", small panel "Jev [RelayFlow 67] 193.6x $0.39".
- Small text under the hero: "RelayFlow 67 Version 0.01 ©2026. All rights reserved. Made in SF. With Love. TS.AI.0S1"
- "We Took The Opposite Research Direction":
  - "Not Chat" — full body text not recorded.
  - "A New Model" — full body text not recorded.
  - "Decisions, Not Strings" — "Typed outputs that software can act on."
  - "Calibrated Confidence" — "Every decision includes an estimate of how confident the model is."
  - "More Like Code" — "Reliable, fast, and type-safe."

### Homepage — speed, cost, chart, hallucinations

- "193.6x Faster, 444.6x Cheaper."
- "*Based On Workflows For System One Tasks"
- Link "(Proof)"; "Watch the real video" — not played; "Built For Automation".
- Comparison: "Cost $0.000081 / Completed in 0.114s" (RelayFlow 67) vs "Cost $0.013880 / Completed in 8.566s" (LLMs).
- "Jev's Intelligence Per Dollar Is Literally Off The Charts."
- Chart: "Workflow Intelligence vs. Cost"; caption: "Jev is the lowest-cost model shown, at roughly 68% accuracy."
- "Machine-Native Intelligence" / "Hallucinations" table (structured-output / tool-call error rates; not money):

| Model | Column 1 | Column 2 |
|---|---|---|
| Jev-1.0 | 0.00% | 0.00% |
| GPT-5.6 Luna | 0.49% | 14.3% |
| GPT-5.6 Terra | 0.58% | 5.41% |
| GPT-5.6 Sol | 1.93% | 22.1% |
| Claude Sonnet 5 | 12.6% | 3.03% |
| Claude Opus 5 | 3.76% | 0.34% |
| Claude Fable 5.1 | 7.99% | 0.80% |
| Gemini 3.8 Flash | 2.38% | 1.88% |
| Gemini 3.1 Pro | 1.92% | 2.64% |

- Note: Jev's 0.00% is described as a schema guarantee, not an observed error rate.
- "Zero Hallucinations"

### Homepage — Jev.Cost table, pricing, blog, FAQ

- "Jev.Cost" table — compares 9 models (Input / Output per million tokens):

| Model | Input | Output |
|---|---|---|
| Jev | $0.042 | Free |
| GPT-6 Astra | $10.00 | $50.00 |
| Claude Fable 5.1 | $10.00 | $50.00 |
| Claude Opus 5 | $5.00 | $25.00 |
| GPT-5.6 Sol | $4.00 | $20.00 |
| GPT-5.6 Terra | $2.00 | $12.00 |
| Claude Sonnet 5 | $2.00 | $10.00 |
| Claude Haiku 4.5 | $1.00 | $5.00 |
| GPT-5.6 Luna | $0.20 | $1.20 |

- The site's own table header reads "Input and output prices per million tokens in US dollars" — that is the site's own phrase; in the BUILD write "$" only (Kontu-class handling; do not write the currency code in the build).
- "$42 Per Billion input tokens."
- "238x Lower input price than Claude Fable 5.1"
- "Come Build With Us" — "Open Roles" (links to external Ashby).
- "TypeSafeAI Blog" (3 posts — the three posts shown on the homepage were not recorded separately; the replica uses the first 3 entries from the blog list below).
- FAQ "We Give A FAQ" (10 questions, only the first open by default):
  - Q1: "What Are System One Models? What Is Jev?" — "System One Models are a new class of AI model built for decisions inside software. Jev is RelayFlow 67's …" (answer truncated in the view; the rest not recorded).
  - Q2–Q10: questions and answers not recorded (closed, not opened).
- Large "RelayFlow 67" logo at the close.
- Footer: "RelayFlow 67 © 2026", "Contact", "Terms of Use", "Privacy Policy", "Acceptable Use Policy", "Accessibility", "LinkedIn", "X". No email address, phone number, or postal address in the footer.

### Blog — 8 entries

Filters: "All", "Media". Post dates not recorded (no dates shown in the list view).

1. "Jev: For The Builders AND Dreamers" (./blog/jev-1-14) — "TL;DR: We're releasing an improved Jev 1.14.0 along with experimental features for our dreamers: images, a new type, and longer context. Enter the danger zone at your own risk. 🔥"
2. "Don't Call It A Decision Model" (./blog/dont-call-it-a-decision-model) — "Jev makes judgments, code makes decisions."
3. "RelayFlow 67 A Raises Series AI" (./blog/series-ai) — "TL;DR raised a lot of money, and we're going to make sure it shows up as benefits to y'all 🫶" (title exactly as observed, including "RelayFlow 67 A Raises Series AI").
4. "Introducing System One Models & Jev" (./blog/introducing-system-one-models-and-jev) — "After two years in stealth, we're excited to finally introduce a new intelligence primitive for software."
5. "Lies, Damned Lies, And Benchmarks" (./blog/antibenchmaxxing) — summary not recorded.
6. "The Bitterest Lesson" (./blog/bitterest-lesson) — summary not recorded.
7. "AI: Too Good To Be True, Too Bad To Be Useful | RelayFlow 67" (./blog/ai-too-good-to-be-true-too-bad-to-be-useful, Media) — summary not recorded.
8. "Diogo Almeida - Founders You Should Know" (./blog/diogo-almeida-founders-you-should-know, Media) — summary not recorded.

### Enterprise

- H1: "Put Jev To Work" / "Jev For Enterprise"
- "Jev makes typed decisions for your software. Classify, score, and route quickly, at low cost. Talk to sales to get started."
- Button: "Contact Us"
- "Case Studies" / "Replace Your Expensive LLMs":
  - "Jack & Jill Case Study 50% faster and 88% cheaper resume scoring Read Case Study"
  - "MotherDuck Case Study Text classification in SQL at 98.7% lower cost Read Case Study"
  - "Sardine Case Study 90% cheaper & 50% more accurate fraud analysis Read Case Study"
  - Individual case-study page contents not opened — not recorded.
- "Your Data":
  - "SOC2 / Soc2 Type II — Visit our Trust Center to request access to the SOC 2 Type II report." (link "Trust Center")
  - "ZDR / Zero Retention — Zero data retention is available for enterprise customers."
  - "Prompts *** ***** / No Training On Your Inputs — We don't use your prompts or other inputs to train or fine-tune models."
- "For Teams And High Volume": "Capacity / Higher Rate Limits — Need more throughput? Tell us how much you plan to run.", "Talk To Sales"
- Enterprise pricing: "Custom. Talk to sales."
- FAQ "We Give A FAQ" (7 questions; only the cost question was opened):
  - Cost question (exact question wording not recorded) — answer: "Jev costs $0.042 per million input tokens. Output tokens are free."
  - First question whose answer is visible in the page text: "No. We don't use your prompts or other inputs to train or fine-tune models." (exact question wording not recorded)
  - The other 5 questions: questions and answers not recorded.
- Close: "Let's Talk Business" — buttons "Enterprise", "Partnerships", "Individual Builders", "Support center".

### Contact

- H1: "How Can We Help?"
- 3 large buttons: "Enterprise", "Partnerships", "Individual Builders" — not clicked; what they open is not verified.
- Link: "Support center" — not clicked.
- No contact form fields, email address, or phone number visible without clicking those buttons.
- Lower area: iframe / Unicorn Studio scene; contents not exposed in the page text.
- Form NOT verified — record honestly: whether a form exists is not recorded.

### Docs Models

- H1 "Models": "Jev is RelayFlow 67's flagship model and the first System One model. Every model on this page is served by the same endpoint, POST /v1/systemone."
- Table Jev 1.14 vs Jev 1.13:

| | Jev 1.14 | Jev 1.13 |
|---|---|---|
| Model ID | jev-1.14.0 | jev-1.13.0 |
| Price (per Btok / per Mtok) | $42 / $0.042 | $42 / $0.042 |
| Context length | 64k per-request / 32k per-question | 64k per-request / 32k per-question |
| Input | Text, images | Text, images |
| Question types | Choice, Score, Noul, Box | Choice, Score, Noul |

- "You pay per input token. Output tokens are free."
- "Jev 1.14 is the newest Jev release, available from October 14, 2026."
- Docs sidebar: "Models", "Agent skill", "Legal", "Model jaggedness", "Changelog", "POST System One", "GET List models", "Errors", "Client SDKs", "Python SDK", "JavaScript SDK".
- Docs pages other than Models not opened — not recorded.

### Manifesto

- H1: "Composable AI: Build Prod, Not God"
- "Our Mission" — "Our mission is to pave the shortest path to an AI-based economic revolution² by making intelligence composable to catalyze a Cambrian explosion³ of intelligent software."
- "We Already Have General Intelligence"
- "Beyond Horseless Carriages" (example: 1903 Ford Automobile)
- "Safe Emergence"
- "A New Shape Of Intelligence" — Step One "Ship the shape of machine-native composable AI⁷ with the highest possible intelligence-per-dollar.", Step Two "Make our AI reliable enough to transform the economy via real automation.", Step Three "Empower the world with higher-level intelligence abstractions…"
- Close: "We're Building Prod, Not God."
- Footnote appendix includes "global TFP growth reaching 3% within five years and holding at that level for ten".
- Full paragraph text not recorded verbatim beyond the quotes above — do not invent it.

### Team

- H1: "Build Prod, Not God", "Open Roles"
- Founders:
  - CEO Diogo Almeida — "Diogo co-invented RLHF and InstructGPT, the methods that led to ChatGPT and GPT-4. Previously, he was at Google Brain." Fun fact: "🎮 Made it to the top 30 in League of Legends in NA and top 2 in Hearthstone"
  - COO Sasha Sheng — "Sasha is an ex-research engineer from Meta/FAIR…" (full text not recorded). Fun fact: "☕ Won 7 hackathons in 2023…"
  - CTO Erik Gafni — "Erik is a repeat founder (Ravel, multi-modal AI for DNA sequencing), an early employee at two unicorns (Invitae and Freenome)…" (full text not recorded). Fun fact: "♟️ Placed 44th at US Chess Nationals in elementary school"
- Culture: "We're a close-knit, flat team from OpenAI, Google Brain, Meta/FAIR, Stripe, Airbnb, Plaid, Docker, and more… Our team works in-person five days a week in our San Francisco office near the Embarcadero station. We offer competitive salaries, equity, and benefits, as well as lunch and dinner." (no figures)
- Values (6 values): "Positive-Sum Games With Long-Term People", "Thinking In Bets", "First Principles", "Prioritize Learning", "Passion", "A Working Environment Built For Human Beings".

### Careers (Ashby, external)

- "RelayFlow 67 Jobs"; hero "Careers at RelayFlow 67" / "Join us" / "We're an AI lab building intelligence beyond chat: AI designed to work inside software and power real-world automation" / "San Francisco office · In person" / "Open positions 20".
- 20 roles, all San Francisco Office, Full-time, On-site except 1 contract:
  - Business Operations: "Founding Legal", "Operations Generalist", "Recruiter", "Create your own role — Generalist"
  - Design: "Enterprise Product Designer", "Visual Designer"
  - Engineering: "RelayFlow 67 Engineer (Full-Stack)", "Data Demons", "Data Platform Engineer", "Forward Deployed Engineer", "Model Capabilities Engineer", "Platform & Infra Engineer", "Safety Jevroni (Contract, 6 weeks)", "Software Engineer Generalist"
  - GTM: "Community Manager", "Developer Advocate", "Developer Educator", "Founding Account Executive", "GTM Generalist"
  - Product: "Founding Product Manager"
- No salary figures shown — not recorded.

### Pricing — summary

- There is NO dedicated pricing page. /pricing redirects to https://relayflow67.example
- Pricing is per-token ONLY: Jev 1.14 and Jev 1.13 "$42 / $0.042" per Btok / per Mtok. "You pay per input token. Output tokens are free."
- Enterprise: "Custom. Talk to sales."
- Enterprise FAQ: "Jev costs $0.042 per million input tokens. Output tokens are free."
- Monthly/yearly pricing, free plan, trial: not recorded / not found — do not infer them.
- Series A amount: not recorded.

## §8A — Animation Movement Table

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Persentase preloader naik (0% → 98%) | Pemuatan halaman | Overlay putih penuh layar, kotak outline hitam berisi logo kubus + persentase monospace; angka bertahan di "0%" lebih dari 40 detik, lalu "98%", lalu hilang menampilkan halaman; total teramati kira-kira 60–90 detik | 0,05s linear per langkah bar (transition:width 0.05s linear); durasi hitungan % tidak ada di code | V |
| 2 | Jam live hero berdetak | Otomatis saat halaman tampil | "Thursday, Nov 26, 2026" dengan jam berdetak per detik, terlihat mis. 11:44:34 → 11:50:21 | tidak tercatat | V |
| 3 | Scene iframe Unicorn Studio | Otomatis saat tampil di viewport | Scene animasi kubus wireframe ("Unicorn Studio Scene") di homepage, Enterprise, dan Contact; bukan elemen video | tidak tercatat | V |
| 4 | Section terungkap saat scroll | Scroll | Section homepage terungkap saat masuk viewport saat scroll ke bawah | tidak tercatat | V |
| 5 | Accordion FAQ buka/tutup | Klik pada judul FAQ | Item pertama homepage terbuka default; item biaya Enterprise terbuka saat diklik; item lain membuka/menutup saat diklik | tidak tercatat | V |
| 6 | Dropdown menu Company terbuka | Klik pada "Company" di header | Dropdown terbuka menampilkan hanya "Manifesto" dan "Our Team" | tidak tercatat | V |
| 7 | Garis dotted eyebrow hero "Introducing Jev … Intelligence beyond chat" | Tampil di viewport | Apakah garis dotted beranimasi seiring waktu | tidak tercatat | B |
| 8 | Grafik hero Game of Life / Glider 1.1 | Tampil di viewport | Apakah grafik Game of Life / Glider bergerak seiring waktu; statis di screenshot yang diambil | tidak tercatat | B |
| 9 | Chart "Workflow Intelligence vs. Cost" | Scroll / tampil di viewport | Apakah chart menganimasikan titik/garis saat masuk viewport | 18,248s linear infinite (transform translateX) | B |
| 10 | Efek hover (tombol, kartu, link) | Hover | Perilaku hover pada tombol, kartu, dan link | 200ms / 500ms cubic-bezier(.12,.23,.5,1) | B |
| 11 | Filter blog "All" / "Media" | Klik filter | Apakah filter mengubah daftar entri blog dan bagaimana hasilnya berubah | tidak tercatat | B |
| 12 | Tombol Contact "Enterprise" / "Partnerships" / "Individual Builders" | Klik tombol | Apa yang dibuka tiap tombol; tombol tidak diklik saat observasi | tidak tercatat | B |
| 13 | Marquee | — | Tidak ada marquee yang teridentifikasi di halaman mana pun | tidak tercatat | X |
| 14 | Carousel | — | Tidak ada carousel yang teridentifikasi di halaman mana pun | tidak tercatat | X |
| 15 | Kata berputar / teks berganti | — | Tidak ada kata berputar atau siklus kata yang teridentifikasi | tidak tercatat | X |
| 16 | Animated counter | — | Tidak ada animated counter yang terlihat di halaman mana pun | tidak tercatat | X |
| 17 | Elemen video / video autoplay | — | Tidak ada elemen video di halaman mana pun; "Watch Our Launch Video" dan "Watch the real video" tidak diputar | tidak tercatat | X |

Documented: 6 movement(s). Not observed: 11 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://relayflow67.example — dicek terminal 27 Nov 2026, homepage 601.182 byte (Framer, "Published Nov 16, 2026"), CSS 0 file eksternal — seluruh CSS inline di 16 tag `<style>` dalam homepage, total 198.608 karakter.
- Font: Die Grotesk C Medium/Regular (H1), Inter, JetBrains Mono, Fragment Mono, LisaTerminal Paper 2X3Y Medium. File woff2 tercatat di HTML, mis. `fonts.gstatic.com/s/jetbrainsmono/v24/...woff2`, `fonts.gstatic.com/s/fragmentmono/v6/...woff2`, `framerusercontent.com/assets/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2` (dan 5 file framerusercontent lain).
- Warna token: #000 (28×), #1e1e1edb, #fefefe, #1e1e1e, #3d3d3d, #d45bb6 (pink, 7×), #f386a1 (pink), #fff, #abbab9, #161616, #03aa5c (hijau).
- Prompt box / elemen utama: tidak ada form prompt; bar loader: `<div style="position:relative;height:20px;border:1px solid #1E1E1E;background:#e5e5e5"><div style="position:absolute;inset:0;width:0%;background:#1E1E1E;transition:width 0.05s linear">` + teks "Loading ..." / "Image Assets, Copy" / "0%".
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Bar lebar loader | 0,05s per langkah | linear | inline `transition:width 0.05s linear` (3×) di homepage.html |
  | Garis kecepatan chart ("Workflow Intelligence vs. Cost") | 18,248s, infinite | linear | `#haiku_speed/#luna_speed/#opus_speed/#sonnet_speed { animation: kf_*_speed_transform_0 18.248s linear infinite }` di CSS inline |
  | Elips bidang titik hero (opacity) | 2s, infinite | linear | `animation: kf_Ellipse_16_opacity_0 2s linear infinite` (dan 8 keyframe Ellipse lain) — catatan: keyframe-nya tetap `opacity: 1` dari 0% ke 100%, jadi tidak ada perubahan terlihat |
  | Transisi warna teks/link (hover) | 200ms / 500ms | cubic-bezier(.12,.23,.5,1) | `transition:color .2s cubic-bezier(.12,.23,.5,1),background-color .2s ...` dan `transition:color .5s cubic-bezier(.12,.23,.5,1)...` pada `--framer-link-text-*` di CSS inline |
  | Easing tersering | — | cubic-bezier(.12,.23,.5,1) (17×), ease (1×) | hitungan di CSS inline |
- Layout & mobile: breakpoint HP ≤809px, tablet 810–1199px, desktop 1200–1439px, lebar ≥1440px (`@media (max-width:809px)`, `@media (max-width:1199px) and (min-width:810px)`, `@media (max-width:1439px) and (min-width:1200px)`, `@media(min-width: 1440px)`); H1 preset `framer-styles-preset-1gz3e0j`: Die Grotesk C Medium, 140px/150px desktop, 94px, 54px di breakpoint kecil; radius 4px (2×), 20px; ukuran teks 10–18px body, 22px, 30px, 54px, 56px, 64px, 94px, 140px, 150px.
- Yang BELUM TERAMATI: durasi hitungan % loader (0%→98%) tidak ada di code — digerakkan JS; durasi jam live hero, scene Unicorn Studio, scroll-reveal, accordion FAQ, dan dropdown Company tidak ditemukan di CSS (Framer/JS) — §8A baris 2–6, 7, 8 tetap "tidak tercatat"; `prefers-reduced-motion` tidak ada di CSS.

## Components & interactions

- Loader/preloader: YES on the main site (relayflow67.example) — white full-screen overlay, small black-outlined box in the centre containing a cube logo and a monospace percentage ("0%" held for >40 seconds, then "98%", total observed roughly 60–90 seconds; exact duration not recorded). The same loader appears on /enterprise, /blog, /contact. Docs and Ashby do NOT have a preloader.
- Header: logo "RelayFlow 67"; "Enterprise", "Thoughts", "Company" (dropdown: only "Manifesto" and "Our Team"), "Docs", "API RelayFlow 67" (↗), "Contact Us".
- Announcement banner: "Oct 9, 2026 • RelayFlow 67 News We raised a really big Series A led by a16z 🤑 View announcement".
- FAQ accordion: homepage first item open by default; Enterprise cost item opened when clicked.
- Blog filter: "All", "Media" — click behaviour not verified.
- Contact buttons: "Enterprise", "Partnerships", "Individual Builders" + "Support center" — not clicked.
- Cookie banner: black bar at bottom-centre on every relayflow67.example page: "With your permission, we use cookies to track usage behavior for improving our applications. Privacy Policy" + "▶ Cookie details" + buttons "Reject" and "Accept" — not clicked. The Docs pages do NOT show a cookie banner.
- No video element on any page; "Watch Our Launch Video" and "Watch the real video" were not played.
- The "Unicorn Studio Scene" iframe is an animation scene, not a video.
- No marquee, carousel, rotating words, or animated counter was identified.

## Flows

- No form / cart / checkout flow was verified on the main site.
- Contact: clicking "Enterprise" / "Partnerships" / "Individual Builders" (not clicked) — the flow after the click is not recorded; form NOT verified.
- Enterprise: "Contact Us" / "Talk To Sales" — destination/flow not recorded.
- "Create Account" / "API RelayFlow 67" / "Join Discord" — behind sign-in / external; not opened.
- /pricing → redirect to Docs Models (not a checkout flow).
- Careers → external redirect to Ashby; role list visible, detail/application not opened.

## Responsive

- Observation was desktop only (viewport 1919×998). Mobile/tablet layout not verified — not recorded, do not guess.

## What does NOT exist

- No dedicated pricing page; no monthly/yearly price matrix, monthly/yearly toggle, free plan, or trial.
- No About page (/about 404); no /thoughts page (/thoughts 404).
- No video element on any page.
- No marquee, carousel, rotating words, or animated counter.
- No email address, phone number, or postal address in the homepage footer.
- No salary figures in the Careers list.
- No contact form visible without clicking the Contact buttons.
- No cookie banner on the Docs pages.
- No preloader on Docs and Ashby.

## What is NOT yet certain

- Exact preloader duration (total observed roughly 60–90 seconds; exact duration not recorded) and the duration of all animations.
- Series A amount raised (not recorded).
- Answers to homepage FAQ Q2–Q10 and Enterprise FAQ other than the cost question and the first answer; exact question wording for both recorded Enterprise answers.
- Blog post dates (no dates in the list view).
- The three posts shown in the homepage "TypeSafeAI Blog" section (not recorded separately).
- Full paragraph text for "Not Chat" / "A New Model", Manifesto, and founder bios (only the quotes recorded above).
- Contact/Enterprise form and what the "Enterprise / Partnerships / Individual Builders" buttons open.
- Anything behind sign-in / "Create Account" / "API RelayFlow 67".
- Individual blog posts, case-study pages, Docs pages other than Models, and legal pages — linked but not opened.
- Destination of "Watch Our Launch Video" / "Watch the real video" and of the Discord link.
- The site's table header reads exactly "Input and output prices per million tokens in US dollars" — that is the site's own phrase; in the build, prices are written with "$" only (Kontu-class handling: the currency code is not written in the build).
- Mobile/tablet layout.

## Build rules (hard rules)

- COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Do not "fix" typos in the original.
- DO NOT CHANGE NUMBERS, PRICES, OR DATES.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make it an accordion. If the original is an accordion, keep it an accordion.
- DO NOT CHANGE THE PAGE ARCHITECTURE. Multi-page stays multi-page.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text.
- If a detail is uncertain, choose the version closest to the original, DO NOT INVENT, and write it in the NOT YET CERTAIN section.
- 0 preview files. 0 video elements in the build. 0 occurrences of the currency code in the build — write "$" only.
- Do not invent prices, dates, figures, or pages that were not observed. What is not verified, write as "not recorded".
