# Final Replica Prompt — Northbound 47

- Site URL: https://northbound47.example
- SITE TYPE: Web3/blockchain (multi-page landing + ecosystem Northbound 47)
- Observation date: 26 Nov 2026 (live desktop observation 1919 × 998 by Agot, 09:45–09:53 +03)
- Note: all hex values are visual estimates.
- Source: visual inspection report batch 17, Northbound 47 section (`inspeksi-visual-batch17-2026-11-26.md`). Do not open the original site again; build only from this prompt.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild the Northbound 47 website (https://northbound47.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Ground rules

- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those facts.
- Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before the observation is done and the specification is written.
- Copy text VERBATIM. Do not paraphrase, summarise, or change capitalisation or punctuation.
- Do NOT fix typos in the original. Do NOT change numbers, prices, or dates.
- Do NOT add anything: no extra sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, badges, eyebrow labels, marquees/tickers, arrow icons, or other decoration not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel. If the original has pagination, do not make infinite scroll.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text, matching its final state on the original site.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it in the NOT YET CERTAIN section.

## 1. IDENTITY

- Site name: Northbound 47 (tab title: "Northbound 47")
- URL: https://northbound47.example
- SITE TYPE: Web3/blockchain — gas-free invisible blockchain network landing page for AI agents, gaming, DeFi, and consumer apps, plus Tokenomics, Blog, and an ecosystem Northbound 47 (subdomain northbound47.example).
- Observation date: 26 Nov 2026.

## 2. SITE MAP

Multi-page site. Hierarchy:

- Homepage — https://northbound47.example (main page)
- Blog — https://northbound47.example (title: "Blog | Northbound 47")
- Tokenomics — https://northbound47.example (title: "Tokenomics | Northbound 47")
- Ecosystem Northbound 47 — https://northbound47.example (title: "Northbound 47 - The Entry Point to the Northbound 47 Blockchain"; separate subdomain, opens in a new tab from the "Ecosystem" nav item)
- Developers / docs — https://northbound47.example (external, opens in a new tab from the "Developers" nav item; contents not observed, not replicated)
- Careers — https://northbound47.example (external, opens in a new tab from the "Careers" footer link; contents not opened in detail, not replicated)
- Whitepaper — linked from the footer; URL and contents not recorded (not opened)
- 404 page — heading "404", text "This page could not be found.", button "Back to Home" (observed at https://northbound47.example https://northbound47.example and https://northbound47.example)
- /about — NO separate page: https://northbound47.example redirects to the homepage (https://northbound47.example)
- /contact — 404 (see above)
- /careers on northbound47.example — 404 (the real Careers page lives at northbound47.example, see above)
- There is NO pricing page: /pricing = 404. Do not build a pricing page.

## 3. COLOUR PALETTE

All hex values below are visual estimates from observation screenshots, not values from a stylesheet.

| Colour | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | Main background of all pages |
| Black | #000000 | "Stake SKL" button in the header; heading text |
| Near-black / charcoal | #111111 | Main text |
| Dark grey | #555555 | Secondary text / subtext (estimate) |
| Light grey | #F5F5F5 | Card / panel background (estimate) |
| Border grey | #E5E5E5 | Thin dividers between sections (estimate) |
| Blue / purple accent | not recorded | Accent of the thin wavy-line graphic behind the hero (exact colour not recorded) |

Theme: light (white) on the homepage, Blog, and Tokenomics. The Northbound 47 has a dark-mode control in the top bar; the Northbound 47's default mode at observation time was not recorded.

## 4. TYPOGRAPHY

- The exact font family was not recorded in the report; it appears as a modern sans-serif (visual estimate).
- Font weights were not recorded (do not guess; large headings appear bold, body text appears regular — visual estimate).
- Hero H1 "Scale Beyond Limits" — large, bold, left-aligned (visual estimate from the desktop view).
- Blog H1 "Updates from the Northbound 47 ecosystem." and Tokenomics H1 "Northbound 47 Token Economics" — large, bold.
- Section headings (H2) — bold, smaller than H1.
- Body text — regular weight, normal body size.
- Alignment: left-aligned for the hero, sections, and cards (visual estimate).
- Line-height, exact px sizes, and font name: not recorded.

## 5. GENERAL LAYOUT

- Container layout with a maximum width (visual estimate; exact width not recorded), content centred on desktop 1919 × 998.
- Header in one row: logo left, nav centre, social icons + "Stake SKL" button right.
- Sections stacked vertically from top to bottom in the order in §6; generous spacing between sections (visual estimate).
- Cards ("Build on Northbound 47", "Token Utility", Northbound 47 cards) appear in side-by-side grids/columns on desktop.
- Dividers between sections: thin, light grey (visual estimate).
- Corner radius: cards/panels with small rounded corners (visual estimate); buttons pill/box-shaped with rounded corners (visual estimate).
- Shadows: cards use soft shadows (visual estimate).
- The Northbound 47 (northbound47.example) uses a different layout: left sidebar navigation + right content area, with a top bar containing "Connect wallet", "Mainnet", and a dark-mode control.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (https://northbound47.example)

1. Header (logo, nav, social icons, "Stake SKL" button)
2. Hero — H1 "Scale Beyond Limits" + subtext + "Start Building" and "Explore Ecosystem" buttons; thin wavy-line graphic behind the hero
3. Statistics — "2B+ Transactions", "$13.4B+ Gas Fees Saved", "10M+ Active wallets & Users", "220+ Northbound 47 Chains"
4. "Built for AI"
5. "Why Northbound 47 for Agents?"
6. "Designed for High-Performance Apps."
7. "Northbound 47 is expanding to Base & Ethereum"
8. "Build on Northbound 47" — 4 cards: AI Agents, Gaming, Consumer Apps, Finance
9. "Economics that Scale"
10. "A Network at Scale"
11. "Backed by leading VCs." — VC logo row (names not recorded)
12. CTA — "Start Building on Northbound 47 Today" + "Build on Northbound 47" and "Explore Northbound 47" buttons
13. Footer

### 6.2 Blog (https://northbound47.example)

1. Header (same as homepage)
2. H1 "Updates from the Northbound 47 ecosystem." + subtext (truncated)
3. Category filters + search
4. Featured story
5. List of the 7 most recent posts observed
6. "Page 1 of 55"
7. Footer (same as homepage)

### 6.3 Tokenomics (https://northbound47.example)

1. Header (same as homepage)
2. H1 "Northbound 47 Token Economics" + subtext
3. "Token Distribution" — donut "7B Total Supply" + percentage list
4. "Explore detailed distribution" button
5. "Token Utility" — 4 cards
6. CTA "Start Staking SKL Today" + "Stake SKL" and "Learn about SKL Token" buttons
7. Footer (same as homepage)

### 6.4 Northbound 47 (https://northbound47.example)

1. Left sidebar: Home, Ecosystem, Northbound 47 Chains, Staking, Validators, Stats
2. Top bar: "Connect wallet", "Mainnet", dark-mode control
3. Hero card "Stake your SKL" + "Stake Now" button
4. Cards "Swap On Northbound 47", "Discover Northbound 47 Chains", "Use Northbound 47 On Base NEW"
5. "Featured dApps on Northbound 47"
6. "New dApps on Northbound 47"
7. "Trending dApps on Northbound 47" (empty)
8. "Top Categories"

### 6.5 404 page

1. Header (same as homepage)
2. Heading "404", text "This page could not be found.", button "Back to Home"
3. Footer (same as homepage)

## 7. PER SECTION

### 7.1 Header (all northbound47.example pages)

- Logo: text "Northbound 47" (left).
- Nav (exact order): "Blog" (/blog), "Ecosystem" (https://northbound47.example opens in a new tab), "Tokenomics" (/tokenomics), "Developers" (https://northbound47.example opens in a new tab).
- Social icons: X, Discord, Telegram, Github.
- Black button: "Stake SKL".
- There is NO "Pricing" link in the header on re-observation (see §12 anomaly). Do not build a Pricing link in the header.

### 7.2 Homepage — Hero

- H1: "Scale Beyond Limits"
- Subtext (verbatim): "Northbound 47 is the gas-free invisible blockchain network built to power AI agents, gaming, DeFi, and consumer apps with the performance, privacy, and compliance they need to scale."
- Hero buttons: "Start Building" and "Explore Ecosystem".
- Graphic: thin wavy-line graphic behind the hero (present; its movement was not measured — see §8A).

### 7.3 Homepage — Statistics

Four statistics (verbatim numbers, shown statically — no animated counter was observed moving):

- "2B+ Transactions"
- "$13.4B+ Gas Fees Saved"
- "10M+ Active wallets & Users"
- "220+ Northbound 47 Chains"

### 7.4 Homepage — "Built for AI"

- Heading: "Built for AI"
- Text (verbatim): "The foundation for the AI agent economy." / "Autonomous agents need instant, private, and compliant transactions."

### 7.5 Homepage — "Why Northbound 47 for Agents?"

- Heading: "Why Northbound 47 for Agents?"
- Text (verbatim): "AI agents trade value at machine speed. Northbound 47 gives them zero gas fees, programmable privacy, built-in compliance, and instant finality — so agents can transact at scale without friction, surveillance, or cost."

### 7.6 Homepage — "Designed for High-Performance Apps."

- Heading: "Designed for High-Performance Apps."
- Text (verbatim): "Ethereum-compatible with zero gas fees, instant finality, and the ability to create unlimited dedicated Northbound 47 Chains."

### 7.7 Homepage — "Northbound 47 is expanding to Base & Ethereum"

- Heading: "Northbound 47 is expanding to Base & Ethereum"
- Text (verbatim): "Northbound 47 Expand enables chains on Ethereum and Base, giving developers seamless access to liquidity, users, and the broader Ethereum ecosystem — while preserving the zero gas fees, speed, and native interoperability Northbound 47 is known for."

### 7.8 Homepage — "Build on Northbound 47"

- Heading: "Build on Northbound 47"
- 4 cards (same pattern: category name + "Explore …" link):
  - "AI Agents" — "Explore AI Agents"
  - "Gaming" — "Explore Gaming"
  - "Consumer Apps" — "Explore Consumer Apps"
  - "Finance" — "Explore Finance"
- The detail content of each card (description/image) was not recorded in the report.

### 7.9 Homepage — "Economics that Scale"

- Heading: "Economics that Scale"
- Text (verbatim): "Build in a market your business can dominate."
- Other detail of this section was not recorded in the report.

### 7.10 Homepage — "A Network at Scale"

- Heading: "A Network at Scale"
- Text (verbatim): "Northbound 47 brings together the security of Ethereum, zero gas fees, and programmable privacy in one network designed to scale — for developers, users, and institutions alike."

### 7.11 Homepage — "Backed by leading VCs."

- Heading: "Backed by leading VCs."
- The name of each VC: NOT RECORDED — logos are shown, names are not in the page text. The replica shows a row of labelled placeholder logos; do not invent VC names.

### 7.12 Homepage — CTA "Start Building on Northbound 47 Today"

- Heading: "Start Building on Northbound 47 Today"
- Text (verbatim): "Build fast, scale further, and ship on a network designed for the next generation of apps."
- Buttons: "Build on Northbound 47" and "Explore Northbound 47".

### 7.13 Homepage — additional text fragment (quoted in the report, Prices section)

- Fragment: "Uncompromisable Compliance": "Programmable privacy with built-in KYC/AML checks, encrypted transactions, and $0 gas fees".
- The exact section placement of this fragment was not recorded in the report; do not move it around arbitrarily — it is recorded here as a separate fragment.

### 7.14 Footer (all northbound47.example pages)

- Copyright line: "©2026 N.O.D.E. Anstalt"
- "From Northbound 47 Labs" — "AgentPit", "Clawbits", "Reef".
- Footer nav (exact order): "Home", "Ecosystem", "Tokenomics", "Whitepaper", "Developers", "Blog", "Careers" (https://northbound47.example opens in a new tab).
- There is NO "Pricing" link in the footer on re-observation (see §12 anomaly). Do not build a Pricing link in the footer.

### 7.15 Blog — page header

- H1: "Updates from the Northbound 47 ecosystem."
- Subtext (verbatim, truncated in the view): "Product launches, engineering deep dives, community moments, and ecosystem progress for the Internet [truncated — not recorded]"
- Filters (exact order): "All", "Ecosystem", "Community", "Announcement", "Engineering".
- Pagination: "Page 1 of 55".
- Search field: "Search blog posts" + "Search" button (not filled in or submitted during observation).

### 7.16 Blog — featured story

- Title: "Introducing Fabio Tomaschett, Northbound 47 President"
- Subtext: "Former VP of Business Operations brings deep experience in crypto banking, institutional blockchain"
- Image/thumbnail: static card (not clicked); image content not recorded in detail — the replica uses a labelled placeholder panel.

### 7.17 Blog — 7 most recent posts observed

Title + date (verbatim):

1. "Northbound 47 on Ethereum Chains and IMA Bridge: Status Update and Potential Paths Forward" — 24 November 2026
2. "Security Incident Update: Northbound 47 IMA Bridge Update" — 6 October 2026
3. "Security Incident Update: Northbound 47 IMA Bridge" — 28 August 2026
4. "Introducing AgentPit: The Sandbox for AI Prediction Market Agents" — 14 August 2026
5. "Northbound 47 v5 Is Now Live on Ethereum Mainnet" — 29 July 2026
6. "Why the Biggest Companies in 2036 Will Have More Agents Than Employees" — 14 July 2026
7. "The Agent That Hires Agents" — 6 July 2026

- The category and author of each post: not recorded in the report.
- Individual blog articles were not opened; their contents are not replicated.

### 7.18 Tokenomics — page header

- H1: "Northbound 47 Token Economics"
- Subtext (verbatim): "SKL is the native utility token powering the Northbound 47. It enables staking, governance, and network resource allocation across the ecosystem."

### 7.19 Tokenomics — "Token Distribution"

- Heading: "Token Distribution"
- Text (verbatim): "SKL tokens are allocated across key stakeholders to ensure long-term network security, ecosystem growth, and decentralized governance."
- Centre donut: "7B Total Supply".
- Percentages (verbatim, complete):
  - "Validator Rewards 32.78%"
  - "Delegation Allocation 28%"
  - "Broader Founding Team 16.05%"
  - "Foundation 10.03%"
  - "Ecosystem Fund 4.68%"
  - "Protocol Dev Fund 4.45%"
  - "Core Team Pool 4.01%"
- Button: "Explore detailed distribution" (not clicked during observation).

### 7.20 Tokenomics — "Token Utility"

- Heading: "Token Utility"
- Text (verbatim): "SKL serves multiple functions within the Northbound 47 ecosystem, creating a sustainable economic model for validators, delegators, and developers."
- 4 cards (only the names were recorded; the description of each card was not recorded):
  - "Validator Staking"
  - "Delegator Rewards"
  - "Governance"
  - "Chain Subscription"

### 7.21 Tokenomics — CTA "Start Staking SKL Today"

- Heading: "Start Staking SKL Today"
- Text (verbatim): "Participate in the Northbound 47 by staking your SKL tokens. Earn rewards while helping secure the network and support decentralized infrastructure."
- Buttons: "Stake SKL", "Learn about SKL Token".
- These buttons do not perform real staking — do not replicate real staking; no wallet connection or transaction is built.

### 7.22 Northbound 47 — left sidebar

- Nav (exact order): "Home", "Ecosystem", "Northbound 47 Chains", "Staking", "Validators", "Stats".
- Which item is active / how the active item is marked: not recorded.

### 7.23 Northbound 47 — top bar

- "Connect wallet"
- "Mainnet"
- Dark-mode control (not clicked during observation; behaviour not verified).
- No H1 was visible on the Portal.

### 7.24 Northbound 47 — hero card "Stake your SKL"

- Card title: "Stake your SKL"
- Text (verbatim): "Select a validator to delegate your SKL to for a 2-month period to help secure the network."
- Button: "Stake Now".

### 7.25 Northbound 47 — three cards

- "Swap On Northbound 47" — "Swap your favorite tokens on Northbound 47 with zero gas fees using SushiSwap."
- "Discover Northbound 47 Chains" — "Check out endpoints, tokens and more for Northbound 47 Chains."
- "Use Northbound 47 On Base NEW" — "Northbound 47 on Base brings the speed and scalability of the Northbound 47 to the Base ecosystem."

### 7.26 Northbound 47 — "Featured dApps on Northbound 47"

- Section heading: "Featured dApps on Northbound 47"
- List: Bit Hotel, ChainGPT, Dmail.
- Detail of each dApp (description, logo): not recorded.

### 7.27 Northbound 47 — "New dApps on Northbound 47"

- Section heading: "New dApps on Northbound 47"
- List: Chaindoc, Swing To Earn, Zote.
- Detail of each dApp: not recorded.

### 7.28 Northbound 47 — "Trending dApps on Northbound 47"

- Section heading: "Trending dApps on Northbound 47"
- Content (verbatim, empty state): "🚫 No trending apps match your current filters"

### 7.29 Northbound 47 — "Top Categories"

- Section heading: "Top Categories"
- List (verbatim):
  - "Gaming 65 projects"
  - "Pre-TGE 47 projects"
  - "Digital Collectibles 22 projects"
  - "Validator 18 projects"
  - "Partner 14 projects"
  - "AI 9 projects"
  - "DeFi 9 projects"
  - "Tools 9 projects"

### 7.30 404 page

- Heading: "404"
- Text (verbatim): "This page could not be found."
- Button: "Back to Home"
- Header and footer same as the homepage.

## 8. COMPONENTS & INTERACTIONS

- Header nav: plain links; "Ecosystem" and "Developers" open a new tab (external); "Blog" and "Tokenomics" are internal links.
- Hero buttons "Start Building" / "Explore Ecosystem": present; their click destination was not recorded (not clicked during observation).
- "Build on Northbound 47" cards: "Explore …" link per card; their click destination was not recorded.
- Blog filters ("All" / "Ecosystem" / "Community" / "Announcement" / "Engineering"): present; not used during observation, filtering results not verified.
- Blog search ("Search blog posts" + "Search" button): present; not filled in or submitted during observation.
- Blog pagination: text "Page 1 of 55" shown statically; other page buttons not recorded.
- Tokenomics button "Explore detailed distribution": present; not clicked during observation.
- Buttons "Stake SKL" / "Learn about SKL Token" / "Stake Now": present; not clicked; contents behind wallet connection not verified.
- "Connect wallet" (Northbound 47): present; not clicked; contents behind wallet connection not verified.
- Dark-mode control (Northbound 47): present; not clicked; behaviour not verified.
- "Mainnet" (Northbound 47): shown in the top bar; its behaviour was not recorded.
- Empty state: "Trending dApps on Northbound 47" shows "🚫 No trending apps match your current filters".
- Hover state: no detail recorded.
- No accordion, tabs, or carousel were observed.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Garis bergelombang tipis di belakang hero | Otomatis / saat tampil | Grafis garis tipis hadir di belakang hero; apakah beranimasi dan durasinya tidak tercatat | tidak tercatat | B |
| 2 | Garis bergelombang tipis di kartu blog | Otomatis / saat tampil | Grafis garis tipis hadir di kartu blog; apakah beranimasi dan durasinya tidak tercatat | tidak tercatat | B |
| 3 | Donut / bar Tokenomics | Otomatis / saat tampil | Donut "7B Total Supply" dan bar distribusi hadir; apakah beranimasi dan durasinya tidak tercatat | tidak tercatat | B |
| 4 | Efek scroll / fade saat scroll | Scroll | Section dibaca dengan scroll; tidak ada efek scroll/fade yang diukur | tidak tercatat | B |
| 5 | Filter Blog ("All" / "Ecosystem" / "Community" / "Announcement" / "Engineering") | Klik filter | Filter ada; tidak dipakai saat observasi, hasil penyaringan belum terverifikasi | tidak tercatat | B |
| 6 | Pencarian Blog ("Search blog posts" / tombol "Search") | Ketik + klik "Search" | Field dan tombol ada; tidak diisi atau dikirim saat observasi | tidak tercatat | B |
| 7 | Tombol "Explore detailed distribution" (Tokenomics) | Klik tombol | Tombol ada; tidak diklik saat observasi, perilaku dan tujuannya belum terverifikasi | tidak tercatat | B |
| 8 | Kontrol dark-mode Northbound 47 | Klik kontrol | Kontrol ada di bar atas Northbound 47; tidak diklik saat observasi, perilaku belum terverifikasi | tidak tercatat | B |
| 9 | "Connect wallet" / "Stake SKL" / "Stake Now" (di balik koneksi wallet) | Klik tombol | Tombol ada; tidak diklik saat observasi, isi di balik koneksi wallet tidak terverifikasi | tidak tercatat | B |
| 10 | State hover | Hover | State hover: tidak tercatat detailnya | tidak tercatat | B |
| 11 | Marquee | — | Tidak ada marquee yang teramati bergerak | tidak tercatat | X |
| 12 | Carousel | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 13 | Kata berputar di hero | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 14 | Counter angka beranimasi (statistik "2B+", "$13.4B+", "10M+", "220+") | — | Tidak ada counter yang teramati bergerak; angka tampil statis | tidak tercatat | X |
| 15 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 16 | Elemen video | — | Tidak ada elemen video yang teramati di halaman mana pun yang dibuka | tidak tercatat | X |

Documented: 0 movements. Not observed: 16 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound47.example — dicek terminal 27 Nov 2026, homepage 25.117 byte.
- BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil. Homepage yang ter-download hanya halaman checkpoint berjudul "Vercel Security Checkpoint" (25.117 byte, tanpa satu pun href CSS). Tidak ada retry, tidak ada bypass. Semua nilai di bawah ini tidak tercatat.
- Font: tidak tercatat
- Warna token: tidak tercatat
- Prompt box / elemen utama: tidak tercatat
- Durasi & easing: tidak tercatat
- Layout & mobile: tidak tercatat
- Yang BELUM TERAMATI: seluruh nilai CSS — homepage diblokir Vercel Security Checkpoint saat dicek terminal 27 Nov 2026; §8A dibiarkan apa adanya (semua "tidak tercatat").

## 9. FLOWS

- Staking flow: NO verified flow — the "Stake SKL" / "Stake Now" / "Connect wallet" buttons were not clicked; no staking steps, form, or transaction were observed. Do not build a real staking flow.
- Blog search flow: "Search blog posts" field + "Search" button; not filled in or submitted — search results not verified.
- Navigation flow: Header → Blog / Ecosystem (new tab, northbound47.example) / Tokenomics / Developers (new tab, northbound47.example). Footer → Home / Ecosystem / Tokenomics / Whitepaper / Developers / Blog / Careers (new tab, northbound47.example).
- 404 flow: a non-existent URL (/pricing, /contact, /careers on northbound47.example) → 404 page → "Back to Home" button → homepage.
- /about flow: /about → redirects to the homepage.

## 10. RESPONSIVE

- Observation was desktop only, 1919 × 998.
- Mobile/tablet layout: NOT VERIFIED — do not guess; the replica uses a simple responsive layout (grids shrink, nav wraps) with no claim it matches the original mobile layout.
- Header behaviour on scroll (fixed/shrinking/hidden): not recorded.

## 11. WHAT DOES NOT EXIST

- There is NO pricing page (and NO "Pricing" link in the header/footer on re-observation).
- There is NO separate /about page (redirects to the homepage).
- There is NO /contact page (404).
- There is NO /careers page on northbound47.example (404; Careers lives at northbound47.example).
- There is NO loader / preloader.
- There is NO cookie banner, pop-up, or modal.
- There is NO form on the homepage, Tokenomics, or Northbound 47 (only the search field on the Blog).
- There is NO video element.
- There is NO marquee, carousel, rotating word, or animated counter verified.
- There is NO plan / tier pricing (only "$13.4B+ Gas Fees Saved" and "$0 gas fees" as statistics/text, not prices).
- There is NO newsletter.
- There is NO street address, email address, or phone number recorded.
- There is NO € or £ currency on any page opened.

## 12. NOT YET CERTAIN

- PRICING ANOMALY: on the FIRST homepage load, the page view listed a "Pricing /pricing" link; on every subsequent observation that link was gone. The header and footer observed on re-check contain no "Pricing" link. The cause of that momentary appearance was not recorded. The replica does NOT build a Pricing link in the header/footer and does NOT build a pricing page (/pricing = 404, matching the direct check).
- VC names in "Backed by leading VCs.": not recorded — only logos were shown, names are not in the page text.
- Exact font family/weight, exact hex values from the stylesheet, exact container width, and exact radius/shadows: not recorded.
- Exact section placement of the "Uncompromisable Compliance" fragment ("Programmable privacy with built-in KYC/AML checks, encrypted transactions, and $0 gas fees"): not recorded in the report.
- Description of each "Build on Northbound 47" card, each "Token Utility" card, and each Northbound 47 dApp: not recorded.
- Category and author of each Blog post: not recorded.
- The Blog H1 subtext is truncated in the view ("…for the Internet [truncated — not recorded]").
- Movement of the wavy lines (hero and blog cards) and of the Tokenomics donut/bar: present but whether they animate and their durations were not recorded.
- Scroll/fade effects: not recorded.
- Mobile/tablet layout: not verified.
- Anything behind sign-in/wallet connection ("Stake SKL", "Connect wallet"): not verified.
- Pages/links not opened: Whitepaper, Developers docs (northbound47.example), northbound47.example, individual blog articles, Northbound 47 dApp links.
- Controls not clicked: hero buttons, Blog filters, Blog search, "Explore detailed distribution", Northbound 47 dark-mode control, "Stake SKL" / "Stake Now" / "Connect wallet".
- Loader duration and any animation duration: not recorded.

## Build instructions

Build from this specification only (HTML + CSS + external JS; no inline `<script>`). Pages: index.html (homepage), blog.html, tokenomics.html, portal.html, not-found.html, plus style.css and script.js. No preview image files. No `<video>` tag. Original photos are replaced with labelled placeholder panels. Do not write "USD" anywhere in the build (HTML/CSS/JS) — use "$" only. Do not build a preloader, a cookie banner, or a Pricing link/page. The wavy-line graphic behind the hero and the Tokenomics donut/bar are built as static elements, honestly noted in §8A (status B); do not invent animations for them. Do not build real staking or a real wallet connection.
