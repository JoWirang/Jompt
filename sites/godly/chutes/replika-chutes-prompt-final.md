# Final Prompt — Replica of PulseGrid Collective (#100)

- **URL:** https://pulsegridcollective.example
- **SITE TYPE:** SaaS / AI compute — company profile + multi-page site (decentralized serverless AI compute, developer-focused)
- **Observation date:** Thursday 26 Nov 2026, 07:37–07:45 UTC (live visual observation by Agot; desktop, viewport 1919×998; no sign-in, purchase, or form filled/submitted; cookie banner Reject/Accept buttons not clicked)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), PulseGrid Collective section. The only source of facts.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website https://pulsegridcollective.example so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

# RULES

- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
- Do NOT fix typos/spelling in the original.
- Do NOT change numbers, prices, or dates. "$0.195" does not become "$0.20".
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in this specification.
- Do NOT change interaction models. If the original shows all rows at once, do not make an accordion. If the original is an accordion, do not show everything at once.
- Do NOT change page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT change font weights.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text.
- Do NOT replace photos carelessly. Original photos are replaced with labelled placeholder panels; record that as a difference in the diff report.
- If a detail is uncertain, pick the version closest to the original, do NOT invent, and write it in the "NOT YET CERTAIN" section.
- All durations are "tidak tercatat" (not recorded) — do not invent durations.

## 1. IDENTITY

- **Site name:** PulseGrid Collective
- **URL:** https://pulsegridcollective.example
- **Homepage title:** "PulseGrid Collective - Serverless AI Compute"
- **Site type:** SaaS / AI compute — company profile + multi-page site
- **Observation date:** 26 Nov 2026
- **Theme:** DARK THEME, developer-focused, for decentralized serverless AI compute.

## 2. SITE MAP

A MULTI-PAGE site. The homepage is https://pulsegridcollective.example

| Page | URL | Reached from |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Header "Pricing", footer "Product" |
| Models | /models | Header Product menu, footer "Features" |
| Agents (Agent Hub) | /agents | Header Product menu, footer "Product" |
| TEE | /tee | Footer "Product" |
| Custom PulseGrid Collective | /custom-chutes | Header Product menu, footer "Product" |
| Integrations | /integrations | Header Product menu, footer "Product" |
| Docs (Developers) | /docs | Header Resources menu, footer "Features" |
| PulseGrid Collective Chat | /chat | Header Product menu, footer "Features" |
| Team | /team | Header Company menu, footer "Company" |
| News (Blog) | /news | Header Resources menu |
| Contact | /contact | Header Company menu, footer "Connect" |
| Contact Sales | /sales-contact | Contact page, Pricing page |
| Help | /help | Header Resources menu, footer "Connect" |
| Community | /community | Header Company menu, footer "Connect" |
| Page Not Found (404) | /careers (404) | — (no "Careers" link in header/footer) |

- /about redirects to /team. /blog redirects to /news. /careers is a 404 (title "Page Not Found - PulseGrid Collective").
- Pages behind sign-in (/app, /auth/signup, API key creation, billing/top-up in the app) were not observed from the inside.

## 3. COLOUR PALETTE

- Main background: very dark black/grey (visual estimate #0B0F0E).
- Card/panel background: dark grey (visual estimate #131A17).
- Primary text: white/off-white (visual estimate #F2F5F3).
- Secondary text: light grey (visual estimate #9AA5A0).
- Lines/dividers: dark grey (visual estimate #232D29).
- Accent: mint green (visual estimate #7CF2B0) — used on the cookie banner "Accept" button, glows, and small accents.
- Glow: soft green/purple gradient behind the hero and section headings (visual estimates green #2DD4A7 and purple #7C6CFF, soft).
- All hex values are visual estimates, not values from the stylesheet.

## 4. TYPOGRAPHY

- Display/headings: grotesque sans-serif, bold, large; H1 left-aligned in the hero.
- Body: sans-serif, regular, medium size.
- Monospace: for code blocks, terminal cards, and API strings (e.g. `curl`, `PulseGrid Collective deploy`, `Authorization: Bearer cpk_...`).
- Labels/eyebrows: all capital letters, small size, e.g. "PulseGrid Collective SERVERLESS COMPUTE", "HOW TO USE", "JUST LANDED", "PulseGrid Collective EXPLORE".
- Font weights: bold for headings, regular for body — do not make them extra-bold.
- Alignment: left-aligned for most text.

## 5. GENERAL LAYOUT

- Centred container with a maximum width (visual estimate ±1200 px), side padding.
- One-row header, sticky (scroll behaviour not recorded).
- Sections separated by large vertical spacing; thin divider lines between some sections.
- Small–medium card corner radius (visual estimate 8–12 px); soft shadows on cards.
- Dark theme on every page, including /chat.

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (/)

1. Header/nav (logo "PulseGrid Collective", dropdowns Product / Resources / Company, "Pricing", "Explore Models", "Search" button ("Ctrl K"), "Sign In" button)
2. Hero: "PulseGrid Collective Chat" badge/link, H1 "Breakthrough Serverless Compute for AI, at Scale.", subtext, "Explore Models" and "Create Account" buttons, "Rotating cube preview" image
3. Partner logos "PulseGrid Collective Global" — Bittensor, OpenRouter, Kilo, FetchAI, Phala, Pax Historia
4. H2 "SOTA Open-Source LLMs, Available here first." + "JUST LANDED" links (Kimi K2.6, GLM 5.2, Gemma 4 31B) + "View Top LLMs" + provider chips (Kimi, GLM, DeepSeek, Qwen, Gemma, MiniMax, Mistral)
5. "HOW TO USE" — TypeScript code example (model "moonshotai/Kimi-K2.6-TEE") + "Copy" button
6. H2 "There's a Chute for Everything" + example buttons "Image", "Video", "Speech", "Music" + 4 model cards "$2.25/hr" + "View All Image Models"
7. "PulseGrid Collective SERVERLESS COMPUTE" — H2 "Made for hyperscaling AI powered products" + "Get Started in seconds" link + 3 cards
8. "AI capabilities on PulseGrid Collective" + "Model types on PulseGrid Collective"
9. H2 "Pricing" — "Pay as you go" card + "Enterprise" card + "See per-token model rates, a live cost estimator, and private GPU pricing on the pricing page." + "Explore pay-as-you-go pricing"
10. "PulseGrid Collective EXPLORE" — H2 "Top Models Available Always On, Ready to Scale." + search box + "Grid view"/"List view" + "Sort PulseGrid Collective" (Newest) + 10 model cards + "View More PulseGrid Collective"
11. H2 "AI Compute for Everyone." + "Talk to sales" and "Get started"
12. Footer (5 columns + bottom row)
13. Cookie banner "COOKIE PREFERENCES" + "Reject"/"Accept" buttons (every main-site page)
14. Support widget circular "?" button, bottom right

### 6.2 Pricing (/pricing)

1. Header/nav
2. Hero: H1 "Per-token rates and TEE GPU deployments, priced in the open.", subtext, "See model prices" and "Deploy your own" buttons, hero terminal cards (2 cards)
3. Page nav: "Models", "Private PulseGrid Collective", "FAQ"
4. Currency toggle "USD" / "TAO" ("Pay from a Bittensor wallet in TAO")
5. "Model pricing" — "Pay per token. No subscription, no minimum, no markup." + estimator presets + 19-row table (columns: Cached input, Input price, Output price, Context, Estimated cost) + "TEE only" toggle
6. "PRIVATE PulseGrid Collective" — "Deploy your own private chute" + "How it works" (3 steps) + "SELF-SERVE TEE GPU — 1 verified class available" + "ONE-TIME DEPLOYMENT FEE $6.75 = 3× hourly rate" + "Read deploy docs", "Talk to sales" links
7. FAQ (8 questions; 4 opened and read)
8. Footer + cookie banner + support widget

### 6.3 Models (/models)

1. Header/nav
2. H1 "AI Models" + subtext
3. Filters: TYPE ("LLM 21", "Image 5", "Video", "Speech", "Music Generation", "Embeddings", "Content Moderation 1", "OCR & PDF", "Other 1"), PRICE RANGE "$0.00 – $10.00 per M", TEMPERATURE checkboxes "Hot" and "Cold"
4. "Showing 24 of 28 models", "Showing hot models, newest first. Cold models are hidden in this view.", "Page 1 of 2", "Show all models" button
5. Model card grid (prices in §7.4)
6. Footer + cookie banner + support widget

### 6.4 Agents (/agents)

1. Header/nav
2. Hero: H1 "Your agent already speaks our API.", subtext, "Get an API key" and "Connect your agent" buttons, hero graphic (concentric circles + robot icon, "Any agent → PulseGrid Collective", "19 TEE MODELS · OPENAI-COMPATIBLE")
3. Facts: "BASE URL https://pulsegridcollective.example", "AUTH Authorization: Bearer cpk_...", "CATALOG 19 models verified Nov 26, 2026", "TEE FLAG Filter each model on confidential_compute"
4. Sub-nav: "Agent Hub", "Claude", "Hermes", "MCP", "Cursor", "Codex", "More"
5. "Why agent builders pick PulseGrid Collective" (3 reasons)
6. "From zero to first completion" (01, 02, 03)
7. "Built for agent failure modes" (routing string)
8. "Agent lanes" (Claude, Hermes, MCP/Cursor/Cline/Aider, OpenClaw, Codex, Generic OpenAI SDK Agents)
9. "What is on the menu" — "Live model menu: 19 models. TEE status verified Nov 26, 2026." (19-row table)
10. "Let the catalog pick the pool" — interactive picker
11. "Common questions"
12. "Ship your agent on PulseGrid Collective." ("Cookbook", "Browse live models")
13. Footer + cookie banner + support widget

### 6.5 TEE (/tee)

1. Header/nav
2. H1 "Secure, Private, and Isolated Compute" + subtext
3. "Intel TDX confidential VMs", "NVIDIA Protected PCIe", "Attestation before execution", "Signed images only"
4. "Check it yourself" ("In the live catalog (checked Nov 26, 2026), 11 of 19 models report confidential_compute: true")
5. "No content logging" (quoting the Privacy Policy)
6. "Go deeper" + "Read the security architecture" and "Talk to Sales" links
7. Footer + cookie banner + support widget

### 6.6 Custom PulseGrid Collective (/custom-chutes)

1. Header/nav
2. H1 "Custom PulseGrid Collective: Your Model. Your Compute. Your API." + subtext + "Deploy your first custom chute", "Contact Sales", "Read the Custom PulseGrid Collective guide" buttons
3. "Built for high-trust AI use cases": "Private Fine-Tunes", "Proprietary Weights", "Confidential Workloads", "Internal Tooling"
4. "How it works": 01 "Upload Your Model", 02 "Deploy Your Chute", 03 "Call Your API"
5. Features (4 items)
6. "Pricing": "Enterprise and advanced custom deployments are scoped per workload." + "Contact us for enterprise pricing, deployment guidance, and migration support." ("Get Started", "View Docs")
7. Footer + cookie banner + support widget

### 6.7 Integrations (/integrations)

1. Header/nav
2. H1 "Integrations" + subtext
3. "One endpoint for every tool" (BASE URL, AUTH HEADER, MODEL IDS)
4. Groups: "Built on PulseGrid Collective", "Coding agents and editors", "Agent frameworks and automation", "Roleplay and chat frontends"
5. Footer + cookie banner + support widget

### 6.8 Docs (/docs)

1. Header/nav
2. Left sidebar: "PulseGrid Collective API" and "PulseGrid Collective SDK"
3. H1 "Developers" + subtext
4. "Start here": "Install the SDK", "Quickstart your first chute", "Authenticate with API keys", "Create your first chute"
5. "LLM-ready exports": "/llms.txt", "/llms-full.txt", "/docs.json"
6. Footer + cookie banner + support widget

### 6.9 PulseGrid Collective Chat (/chat)

1. Sidebar: "New Chat", "Search Chats", "Library", "No chats yet"
2. H1 "PulseGrid Collective Chat" — "Where should we begin?"
3. Textbox "Ask anything..." (disabled), "Attach file" (disabled), "Send message" (disabled), "Web search" and "Image" buttons, "Select model", "Sign in with PulseGrid Collective" / "Sign in"
4. Footer text: "LLMs can make mistakes. Check important info." and "Powered by PulseGrid Collective - The world's top Open-Source Decentralized AI Compute Platform."
5. NO cookie banner on /chat. NO main-site header/nav recorded on /chat.

### 6.10 Team (/team)

1. Header/nav
2. H1 "Meet the Team": "The people building and scaling open-source AI infrastructure for teams worldwide."
3. 8 person cards (see §7.10)
4. Footer + cookie banner + support widget

### 6.11 News / Blog (/news)

1. Header/nav
2. H1 "Blog": "Insights, updates, and deep dives from the PulseGrid Collective team on the future of decentralized AI compute." + "RSS Feed" link
3. 26 articles (see §7.11)
4. "Join Our Community" ("Join Discord", "Follow on X")
5. Footer + cookie banner + support widget

### 6.12 Contact (/contact)

1. Header/nav
2. H1 "Contact Us": "Have questions? We'd love to hear from you. Reach out through any of the channels below."
3. "Create a support ticket" button (→ /help)
4. 3 cards: "Sales & Enterprise", "Support", "Security"
5. "Join Our Community"
6. Footer + cookie banner + support widget

### 6.13 Contact Sales (/sales-contact)

1. Header/nav
2. H1 "Let's build something amazing together." + subtext
3. Form (the only form on the site — see §9)
4. Side notes: "What happens next", "Good fits for this form", "Need immediate help?"
5. Footer + cookie banner + support widget

### 6.14 Help (/help)

1. Header/nav
2. H1 "Help for building and running on PulseGrid Collective"
3. 3 cards: "Developer Docs" ("Open docs"), "Community Support" ("Join Discord"), "Direct Support" ("hello@pulsegridcollective.example")
4. "Sales and enterprise inquiries" → "Contact sales"
5. Footer + cookie banner + support widget

### 6.15 Community (/community)

1. Header/nav
2. H1 "Join Our Community" ("Connect with thousands of developers building with PulseGrid Collective.")
3. Discord ("Join Server"), GitHub ("View GitHub"), Twitter ("Follow Us") cards
4. "What You'll Find" (Technical Support, Show & Tell, Feature Requests, Early Access)
5. "Ready to Join?" ("Join Discord Community")
6. Footer + cookie banner + support widget

### 6.16 Page Not Found (not-found.html; original URL /careers = 404)

1. Header/nav
2. H1 "Page Not Found": "The page you requested does not exist, may have moved, or is no longer available. Use one of the links below to get back to the main product surfaces."
3. Buttons: "Go home", "Browse models", "Read docs", "Contact support"
4. Footer + cookie banner + support widget

## 7. PER SECTION

### 7.1 Header / navigation (all main-site pages)

- Logo: "PulseGrid Collective" (top left).
- "Product" dropdown: "PulseGrid Collective Chat", "fictio" (https://pulsegridcollective.example), "API" (/docs/api-reference/overview), "Models" (/models), "Custom PulseGrid Collective" (/custom-chutes), "Integrations" (/integrations), "Agents" (/agents).
- "Resources" dropdown: "Documentation" (/docs), "News" (/news), "Get support" (/help), "Report vulnerability", "DPA", "Privacy", "Terms".
- "Company" dropdown: "Statistics", "Utilization", "Team" (/team), "Community" (/community), "Contact" (/contact).
- Direct links: "Pricing" (/pricing), "Explore Models" (/models).
- "Search" button ("Ctrl K") and "Sign In" button.
- Destination URLs for "Statistics", "Utilization", and "Report vulnerability" not recorded.

### 7.2 Homepage hero

- Badge/link above H1: "PulseGrid Collective Chat".
- H1: "Breakthrough Serverless Compute for AI, at Scale."
- Subtext: "Powering Trillions of Tokens per Month, PulseGrid Collective is the leading open-source, decentralized compute provider for deploying, scaling and running open-source models in production."
- Buttons: "Explore Models", "Create Account".
- Image: "Rotating cube preview" beside the H1 (labelled placeholder panel in the replica).
- Soft green/purple gradient glow behind the hero.

### 7.3 Homepage sections in order

- (a) Partner logos "PulseGrid Collective Global": Bittensor, OpenRouter, Kilo, FetchAI, Phala, Pax Historia.
- (b) H2: "SOTA Open-Source LLMs, Available here first." — "Our team works around the clock to provide the latest SOTA Open-Source models minutes after release." "JUST LANDED" links: Kimi K2.6, GLM 5.2, Gemma 4 31B. "View Top LLMs". Provider chips: Kimi, GLM, DeepSeek, Qwen, Gemma, MiniMax, Mistral.
- (c) "HOW TO USE" — TypeScript code example (model "moonshotai/Kimi-K2.6-TEE") with a "Copy" button. The full code body was not recorded — show a short TypeScript example using that model and the endpoint `https://pulsegridcollective.example` (see §12).
- (d) H2: "There's a Chute for Everything" — "Not just the LLMs you'd expect — PulseGrid Collective runs image, video, speech, music and more." Example buttons: "Image", "Video", "Speech", "Music". Four model cards, each "$2.25/hr": Z image turbo, Sam3, Qwen Image Edit 2511, Qwen Image. "View All Image Models".
- (e) Eyebrow: "PulseGrid Collective SERVERLESS COMPUTE". H2: "Made for hyperscaling AI powered products". Link: "Get Started in seconds". Three cards: "Purpose-built for AI Developers", "Designed to be flexible, but fast", "Decentralized, Open-source Infrastructure". Card contents not recorded (cards not clicked) — see §12.
- (f) "AI capabilities on PulseGrid Collective": "AI Model Inference" ("Permanently Hot Models, Stable, Ready for Scale."), "TEE/Secure Compute" ("Secure, Private, and Isolated Compute."), "Consumer Apps" (PulseGrid Collective Chat and fictio: "AI character chat and roleplay, built on PulseGrid Collective."). "Model types on PulseGrid Collective": "Embedding Models", "Content Moderation" ("Hate speech detection, NSFW moderation, and more."), "Your Model" ("Bring your own code. On PulseGrid Collective, you can run any open model with just a few lines of code.").
- (g) H2: "Pricing" — "Pay only for the tokens and GPU time you use. No subscription, no minimum commitment." "Pay as you go" card: "Per token", "Top up your balance, pay only for what you use", "No subscription or monthly commitment", "Live per-token rates for every hosted model", "Per-second GPU billing for private PulseGrid Collective" + "Get Started". "Enterprise" card: "Contact us", "Custom billing only", "Volume discounts", "Custom rate limits", "Dedicated support" + "Contact Sales". "See per-token model rates, a live cost estimator, and private GPU pricing on the pricing page." + "Explore pay-as-you-go pricing".
- (h) Eyebrow: "PulseGrid Collective EXPLORE". H2: "Top Models Available Always On, Ready to Scale." Search box, "Grid view"/"List view", "Sort PulseGrid Collective" (Newest), 10 model cards (prices in §7.4) + "View More PulseGrid Collective".
- (i) H2: "AI Compute for Everyone." + "Talk to sales" and "Get started".

### 7.4 Homepage prices — top model cards (per 1 million tokens, cached / input / output)

| Model | Cached | Input | Output |
|---|---|---|---|
| Qwen4 Max | $0.07 | $1.50 | $4.50 |
| Qwen3.5 27B | $0.02 | $0.20 | $1.75 |
| Qwen3.8 27B TEE | $0.00306 | $0.03 | $0.12 |
| GLM 5.2 Fast | $0.49 | $2.45 | $7.70 |
| Qwen3.8 2.4T A95B | $0.25 | $2.00 | $6.00 |
| DeepSeek V4.1 Flash 1017 | $0.02 | $0.20 | $0.78 |
| GLM 5.3 | $0.16 | $0.80 | $2.50 |
| Kimi K2.7 Code | $0.17 | $0.83 | $3.50 |

Two more top model cards' names were not recorded (10 cards total; 8 names listed in the report). Homepage image models: "$2.25/hr" (Z image turbo, Sam3, Qwen Image Edit 2511, Qwen Image).

Non-price statistics: "Powering Trillions of Tokens per Month"; pricing hero "12,847 tokens · $0.0033 charged · 65 live instances" (label as an example snapshot, not a price). NO salaries. NO "99.99%" statistic on the homepage.

### 7.5 Pricing (/pricing) — 19-row model table

- H1: "Per-token rates and TEE GPU deployments, priced in the open."
- Subtext: "No middlemen. No markup tiers. Pay for the tokens you use, or deploy your own chute on a confidential TEE GPU."
- Buttons: "See model prices", "Deploy your own".
- Hero terminal cards: "PUBLIC INFERENCE · PAY PER 1M TOKENS" — "$curl https://pulsegridcollective.example", "12,847 tokens · $0.0033 charged · 65 live instances"; "PRIVATE DEPLOYMENT · PAY PER SECOND" — "$PulseGrid Collective deploy my_chute:chute --accept-fee", "GPU rates from $2.25/hr · deploy fee starts at $6.75".
- Page nav: "Models", "Private PulseGrid Collective", "FAQ".
- Currency toggle: "USD" / "TAO" ("Pay from a Bittensor wallet in TAO"). The word "USD" here is a TOGGLE LABEL on the original site — in the BUILD, the toggle labels are written "$" / "TAO" (Kontu-class handling: the string "USD" is not written in the build; prices stay written with "$" only).
- "Model pricing" — "Pay per token. No subscription, no minimum, no markup."
- Estimator presets: "30-min roleplay ~25 turns of chat with growing context in 80K · out 12K" (selected), "Intense coding session ~4 hours of pair-programming, heavy context in 1.5M · out 90K", "Powering Openclaw/Hermes Agent A day of agent inference at production volume in 8M · out 1.2M", "Custom amount".
- Table columns: "Cached input", "Input price", "Output price", "Context", "Estimated cost" + "TEE only" toggle.
- Rates per 1 million tokens (cached / input / output) + estimated cost for the selected workload:

| Model | Cached | Input | Output | Context | Estimated cost |
|---|---|---|---|---|---|
| gemma-4-31B-turbo | $0.01 | $0.12 | $0.37 | 131K | $0.0001 |
| Qwen3.8-27B | $0.0039 | $0.039 | $1.25 | 262K | $0.0002 |
| DeepSeek-V4.1-Flash-1017 | $0.02 | $0.195 | $0.78 | 1.0M | $0.0002 |
| Qwen3.5-27B | $0.02 | $0.20 | $1.75 | 262K | $0.0003 |
| Qwen3.6-27B | $0.02 | $0.25 | $2.00 | 262K | $0.0004 |
| DeepSeek-V4-Flash-0731 | $0.04 | $0.44 | $1.32 | 1.0M | $0.0005 |
| Kimi K2.6 | $0.04 | $0.39 | $1.80 | 262K | $0.0005 |
| Qwen 3.5 (Qwen/Qwen3.5-397B-A17B-TEE) | $0.045 | $0.45 | $3.00 | 262K | $0.0007 |
| DeepSeek-V3.2 | $0.10 | $1.00 | $1.00 | 131K | $0.0009 |
| GLM-5.3 | $0.16 | $0.80 | $2.50 | 1.0M | $0.0009 |
| DeepSeek-V4-Pro-0813 | $0.15 | $0.85 | $2.65 | 1.0M | $0.0010 |
| GLM-5.1 | $0.09 | $0.90 | $2.90 | 203K | $0.0010 |
| Kimi-K2.7-Code | $0.17 | $0.83 | $3.50 | 262K | $0.0011 |
| GLM-5.2 | $0.12 | $1.25 | $3.95 | 1.0M | $0.0014 |
| Qwen4-Max | $0.07 | $1.50 | $4.50 | 1.0M | $0.0017 |
| Qwen3.8-2.4T-A95B | $0.25 | $2.00 | $6.00 | 1.0M | $0.0022 |
| Qwen3.8-Max-0902 | $0.25 | $2.00 | $6.00 | 1.0M | $0.0022 |
| Kimi-K3 | $0.18 | $1.85 | $9.50 | 1.0M | $0.0025 |
| GLM-5.2-Fast | $0.49 | $2.45 | $7.70 | 1.0M | $0.0028 |

- Context windows shown: 131K (gemma, DeepSeek-V3.2), 262K (Qwen 27B/3.5/3.6, Kimi K2.6/K2.7), 203K (GLM-5.1), 1.0M (DeepSeek V4 models, GLM-5.2/5.3, Qwen4-Max, Qwen3.8-2.4T/Max, Kimi-K3). For the Qwen 3.5 row (Qwen/Qwen3.5-397B-A17B-TEE) the context 262K follows the report's grouping of "Qwen 27B/3.5/3.6" — see §12.
- TAO mode: the same table in τ, e.g. gemma-4-31B-turbo "0.000066 τ" cached / "0.000655 τ" in / "0.002020 τ" out per 1 million tokens; "TAO rates move with the network. Quoted at request time; refresh for the latest." τ values were only recorded for gemma — show "τ — tidak tercatat" for other rows in TAO mode; do NOT invent conversions.
- NO monthly/yearly plan matrix. NO monthly/yearly toggle. NO free plan. NO free trial.
- "PRIVATE PulseGrid Collective" — "Deploy your own private chute": "Run your own dedicated AI workload on verified self-serve confidential GPU capacity." "How it works": "Build your image, define your chute", "Deploy with one command" ("PulseGrid Collective deploy"), "Pay only while it runs" ("Billed by the second at the GPU's hourly rate. Idle instances shut down automatically"). "SELF-SERVE TEE GPU — 1 verified class available": "RTX Pro 6000 — 96 GB · Blackwell · efficient private deployments — $2.25 / hour"; "ONE-TIME DEPLOYMENT FEE $6.75 = 3× hourly rate". Links: "Read deploy docs", "Talk to sales".
- FAQ (8 questions; 4 opened and read):
  1. "How does billing work?" — "Your balance covers both public inference and private PulseGrid Collective. Inference is billed per token as it happens and private PulseGrid Collective are billed per second while they run, so your bill is only ever usage you actually used."
  2. "What happens to my existing monthly plan?" — "Monthly plans are no longer sold on pulsegridcollective.example. If you already have one, it stays active until the end of your current billing period and then does not renew. After that, your usage is billed pay-as-you-go from your account balance."
  3. "Is there a free trial?" — "We do not offer a free tier at this time. Top up your account in the app to get started. Pay-as-you-go has no minimum commitment."
  4. "What payment methods do you accept?" — "We accept 25+ payment methods via Stripe including crypto, cards, and bank transfers. We also accept payments in TAO and Bittensor alpha tokens, and for enterprise customers, we can arrange custom payment terms including invoicing."
  5. "How much do specific models cost?" — answer not recorded.
  6. "What is a Private Chute and when would I want one?" — answer not recorded.
  7. "How is the deployment fee for a Private Chute calculated?" — answer not recorded.
  8. "Do you offer volume discounts?" — answer not recorded.

### 7.6 Models (/models) — prices

- H1: "AI Models" — "Discover and compare all 31 public models on PulseGrid Collective. Each model page lists its pricing and how to call it through the API."
- TYPE filter: "LLM 21", "Image 5", "Video", "Speech", "Music Generation", "Embeddings", "Content Moderation 1", "OCR & PDF", "Other 1".
- PRICE RANGE: "$0.00 – $10.00 per M".
- TEMPERATURE checkboxes: "Hot" ("If a Model is Hot, it's already loaded onto GPUs and will respond right away.") and "Cold" ("If a Model is Cold, it's not loaded into VRAM yet and will have a small startup time.").
- "Showing 24 of 28 models", "Showing hot models, newest first. Cold models are hidden in this view.", "Page 1 of 2", "Show all models" button.
- Model prices on the Models page (per 1 million, cached / input / output): Biomni R0 32B Preview FP8 Dynamic $0.00306 / $0.03 / $0.12; DeepSeek V4 Pro 0813 $0.15 / $0.85 / $2.65; Qwen3.8 Max 0902 $0.25 / $2.00 / $6.00; Qwen3.8 27B $0.0039 / $0.04 / $1.25; DeepSeek V4 Flash 0731 $0.04 / $0.44 / $1.32; Kimi K3 $0.18 / $1.85 / $9.50; GLM 5.2 $0.12 / $1.25 / $3.95; Gemma 4 31B turbo $0.01 / $0.12 / $0.37; Qwen3.6 27B $0.02 / $0.25 / $2.00; Kimi K2.6 $0.04 / $0.39 / $1.80; GLM 5.1 $0.09 / $0.90 / $2.90; image/other models "$2.25/hr".

### 7.7 Agents (/agents) — 19-row live-menu table ($/1 million input / output; context)

| Model | Input | Output | Context |
|---|---|---|---|
| Qwen/Qwen3.8-27B-TEE | $0.0390 | $1.25 | 256K |
| google/gemma-4-31B-turbo-TEE | $0.12 | $0.37 | 128K |
| moonshotai/Kimi-K2.6-TEE | $0.39 | $1.80 | 256K |
| deepseek-ai/DeepSeek-V4-Flash-0731-TEE | $0.44 | $1.32 | 1.0M |
| zai-org/GLM-5.1-TEE | $0.90 | $2.90 | 198K |
| deepseek-ai/DeepSeek-V3.2-TEE | $1.00 | $1.00 | 128K |
| deepseek-ai/DeepSeek-V4.1-Flash-1017 | $0.195 | $0.78 | 1.0M |
| zai-org/GLM-5.2-TEE | $1.25 | $3.95 | 1.0M |
| Qwen/Qwen3.6-27B-TEE | $0.25 | $2.00 | 256K |
| Qwen/Qwen3.5-27B-TEE | $0.20 | $1.75 | 256K |
| moonshotai/Kimi-K3-TEE | $1.85 | $9.50 | 1.0M |
| zai-org/GLM-5.3 | $0.80 | $2.50 | 1.0M |
| Qwen/Qwen3.5-397B-A17B-TEE | $0.45 | $3.00 | 256K |
| Qwen/Qwen4-Max | $1.50 | $4.50 | 1.0M |
| deepseek-ai/DeepSeek-V4-Pro-0813 | $0.85 | $2.65 | 1.0M |
| moonshotai/Kimi-K2.7-Code | $0.832 | $3.50 | 256K |
| Qwen/Qwen3.8-2.4T-A95B | $2.00 | $6.00 | 1.0M |
| zai-org/GLM-5.2-Fast | $2.45 | $7.70 | 1.0M |
| Qwen/Qwen3.8-Max-0902 | $2.00 | $6.00 | 1.0M |

- "Why agent builders pick PulseGrid Collective": Zero integration cost; Privacy you can verify; Routing without new infrastructure.
- "From zero to first completion": 01 "Get a key" — "Sign up at pulsegridcollective.example then create a cpk_ key at pulsegridcollective.example"; 02 "Read the catalog"; 03 "Call completions".
- "Built for agent failure modes": routing string `model="google/gemma-4-31B-turbo-TEE,Qwen/Qwen3.8-27B-TEE,Qwen/Qwen3.5-27B-TEE:latency"`.
- "Agent lanes": Claude, Hermes, MCP/Cursor/Cline/Aider, OpenClaw, Codex, Generic OpenAI SDK Agents.
- "What is on the menu" — "Live model menu: 19 models. TEE status verified Nov 26, 2026."
- "Let the catalog pick the pool" — interactive picker: "Need" textbox filled with "tools plus vision under $1/M", "Task preset" Agentic, "Routing" Latency, "Require confidential_compute" checked; result: "PICK1 google/gemma-4-31B-turbo-TEE — TEE — $0.12/M in — $0.37/M out — 128K ctx".
- "Common questions" — question contents not recorded (see §12).
- "Ship your agent on PulseGrid Collective." ("Cookbook", "Browse live models").

### 7.8 TEE (/tee)

- H1: "Secure, Private, and Isolated Compute" — "Models that report confidential_compute: true run inside trusted execution environments backed by Intel TDX and NVIDIA Protected PCIe, so request data is processed in hardware-isolated memory."
- Sections: "Intel TDX confidential VMs", "NVIDIA Protected PCIe", "Attestation before execution", "Signed images only".
- "Check it yourself": "In the live catalog (checked Nov 26, 2026), 11 of 19 models report confidential_compute: true".
- "No content logging" (quoting the Privacy Policy: "PulseGrid Collective does not log, store, or persist the content of your API requests or responses on PulseGrid Collective syst…").
- "Go deeper": security architecture document, Private inference for agents, 3 blog articles, Privacy Policy, Data Processing Agreement, "sek8s on GitHub".
- Links: "Read the security architecture" and "Talk to Sales".
- NO prices on this page.

### 7.9 Custom PulseGrid Collective, Integrations, Docs

- Custom PulseGrid Collective — H1: "Custom PulseGrid Collective: Your Model. Your Compute. Your API." — "Deploy private models for production without running platform infrastructure yourself." Buttons: "Deploy your first custom chute", "Contact Sales", "Read the Custom PulseGrid Collective guide". "Built for high-trust AI use cases": "Private Fine-Tunes", "Proprietary Weights", "Confidential Workloads", "Internal Tooling". "How it works": 01 "Upload Your Model", 02 "Deploy Your Chute", 03 "Call Your API". Features: "Private access controls for every deployment", "No shared GPU requirement for dedicated workloads", "Custom quotas and request governance", "Dedicated onboarding and enterprise support". "Pricing": "Enterprise and advanced custom deployments are scoped per workload." — NO numbers; "Contact us for enterprise pricing, deployment guidance, and migration support." ("Get Started", "View Docs").
- Integrations — H1: "Integrations" — "Explore tools and integrations powered by the PulseGrid Collective decentralized AI inference network, from coding agents to automation and chat surfaces." "One endpoint for every tool": BASE URL https://pulsegridcollective.example AUTH HEADER "Authorization: Bearer cpk_..."; MODEL IDS "GET https://pulsegridcollective.example". Groups: "Built on PulseGrid Collective" (PulseGrid Collective Chat, fictio, "Sign in with PulseGrid Collective" OAuth 2.0); "Coding agents and editors" (Claude Code [BETA], Cursor [BETA], Cline [BETA], Aider [BETA], Codex [Guide only], MCP clients [BETA]); "Agent frameworks and automation" (Hermes, OpenClaw [BETA], LangChain, LiteLLM, Vercel AI SDK, n8n, "Any OpenAI-compatible agent"); "Roleplay and chat frontends" (SillyTavern, JanitorAI, Open WebUI). NO prices.
- Docs — H1: "Developers" — "PulseGrid Collective is a decentralized, serverless inference platform for open-source AI models. These docs help you build, deploy, and operate PulseGrid Collective (models) with the SDK and API." Left sidebar: "PulseGrid Collective API" (API Overview; API Reference: Audit, Authentication, PulseGrid Collective, Configguesser, General, Identity Provider, Images, Instances, Invocations, Job, Logo, Miner, Miscellaneous, Nodes, Pricing, Secret, Servers, Users), "PulseGrid Collective SDK" (SDK Overview; Getting Started: Installation, Quickstart, Authentication, First Chute, Running a Chute; Core Concepts; SDK Reference; CLI; Examples; Guides; Templates; Help; Integrations; Sign in with PulseGrid Collective; Model Guides; Miner Resources). "Start here": "Install the SDK", "Quickstart your first chute", "Authenticate with API keys", "Create your first chute". "LLM-ready exports": "/llms.txt", "/llms-full.txt", "/docs.json".

### 7.10 Team (/team)

- H1: "Meet the Team": "The people building and scaling open-source AI infrastructure for teams worldwide."
- 8 people: Jon Durbin (Backend), Algowary (Timon) (Sales & Customer Success), Veight (Vince) (Frontend), Fezicles (Marketing & Community), Rykorb (Technical Staff), Vonkaiser (Product Developer), Cxmplex (Backend), Kyle ("Backend, built our TEE") — each with X / LinkedIn / GitHub links (varying per person).
- NO company history, mission statement, or office address.

### 7.11 News / Blog (/news) — 26 articles

1. "How to use GLM-5.3: Choosing low, high, or max reasoning" (Timon Agar, November 20, 2026, 9min read)
2. "What is a trusted execution environment? TEEs for AI workloads, explained" (November 13, 2026, 14min read)
3. "We're expanding our model catalog with GLM, DeepSeek, Qwen, and Kimi" (November 4, 2026, 6min read)
4. "PulseGrid Collective models are now on SayGM" (October 28, 2026)
5. "Democratizing Intelligence: Building an Open Source AI Lab on a Decentralized Network" (October 22, 2026)
6. "I let Hermes write its own PulseGrid Collective config" (September 15, 2026)
7. "A recurrent model trained decentralized, with no blocking and almost no quality loss" (July 8, 2026)
8. "Please excuse our absence from Proof of Talk in Paris" (June 15, 2026)
9. "Quick and Easy Serverless AI Model Deployment" (May 18, 2026)
10. "I built an open-source TEE stack for confidential GPU compute" (May 11, 2026)
11. "Private AI inference: what it means and how PulseGrid Collective makes it verifiable" (May 7, 2026)
12. "End-to-End Encrypted AI Inference with Post-Quantum Cryptography" (March 26, 2026)
13. "From Volume to Value: Building a Sustainable AI Inference Platform" (March 20, 2026 — "We processed 45% fewer tokens over the last six weeks.")
14. "Community Announcement - February 27th, 2026"
15. "Confidential Compute for AI Inference: How PulseGrid Collective Delivers Verifiable Privacy with Trusted Execution" (December 23, 2025)
16. "Who are the founders of PulseGrid Collective AI?" (November 12, 2025)
17. "Deploy AI Music Generation Tools in Minutes With PulseGrid Collective" (November 11, 2025)
18. "AI Content Moderation Made Easy With PulseGrid Collective" (November 4, 2025)
19. "Why Does AI Need GPUs?" (October 28, 2025)
20. "PulseGrid Collective: A Decentralized AI Platform" (October 7, 2025)
21. "New PulseGrid Collective Landing Pages, Miner Dashboards & Pricing Updates" (July 31, 2025)
22. "PulseGrid Collective Usage Skyrockets: TPS & RPS Growth Over Time" (February 13, 2025)
23. "PulseGrid Collective Achieves PMF: Billions of Tokens Flowing Through the Open Router Daily" (February 4, 2025)
24. "DeepSeek-R1 Now Available on PulseGrid Collective: Advanced Reasoning at Your Fingertips" (January 22, 2025)
25. "PulseGrid Collective Unveils Massive GPU Miner Pool: Run Any Model Instantly" (January 15, 2025)
26. "PulseGrid Collective Has Landed! 🪂 Just in time for Christmas, Permissionless AI Compute is Here" (December 24, 2024)
- Ends with "Join Our Community" ("Join Discord", "Follow on X"). "RSS Feed" link shown. NO individual article was opened.

### 7.12 Contact, Help, Community, Chat, 404

- Contact — H1: "Contact Us": "Have questions? We'd love to hear from you. Reach out through any of the channels below." "Create a support ticket" button (→ /help). 3 cards: "Sales & Enterprise" ("Discuss enterprise features, custom pricing, or high-volume workloads." — "Talk to sales →" → /sales-contact); "Support" ("Need help with your account or technical issues?" — "hello@pulsegridcollective.example"); "Security" ("Report vulnerabilities or security concerns." — "hello@pulsegridcollective.example"). Then "Join Our Community". NO phone number or postal address. NO FORM on this page.
- Help — H1: "Help for building and running on PulseGrid Collective". 3 cards: "Developer Docs" ("Open docs"), "Community Support" ("Join Discord"), "Direct Support" ("hello@pulsegridcollective.example"). "Sales and enterprise inquiries" → "Contact sales".
- Community — H1: "Join Our Community" ("Connect with thousands of developers building with PulseGrid Collective."). Discord ("Join Server"), GitHub ("View GitHub"), Twitter ("Follow Us") cards. "What You'll Find": Technical Support, Show & Tell, Feature Requests, Early Access. "Ready to Join?" ("Join Discord Community").
- Chat — Sidebar: "New Chat", "Search Chats", "Library", "No chats yet". H1: "PulseGrid Collective Chat" — "Where should we begin?" Textbox "Ask anything..." (disabled), "Attach file" (disabled), "Send message" (disabled), "Web search" and "Image" buttons, "Select model", "Sign in with PulseGrid Collective" / "Sign in". Footer: "LLMs can make mistakes. Check important info." and "Powered by PulseGrid Collective - The world's top Open-Source Decentralized AI Compute Platform." NO cookie banner on /chat.
- 404 — H1: "Page Not Found": "The page you requested does not exist, may have moved, or is no longer available. Use one of the links below to get back to the main product surfaces." Buttons: "Go home", "Browse models", "Read docs", "Contact support".

### 7.13 Footer (all main-site pages)

- "Features" column: PulseGrid Collective Chat, fictio, API, Models, Documentation.
- "Product" column: Pricing, Custom PulseGrid Collective, Integrations, Agents, OpenClaw, TEE (/tee), Status (https://pulsegridcollective.example).
- "Company" column: Team, Sales.
- "Legal" column: Privacy, Terms, DPA, "Do Not Sell or Share My Personal Information", "Legal contact", "Report vulnerability".
- "Connect" column: "Get support", "Contact us", Community, X, GitHub, "Hugging Face", Discord, LinkedIn, YouTube.
- Bottom row: "©2026 PulseGrid Collective Global Corp" and "Built by PulseGrid Collective".
- NO postal address, phone number, or email address in the footer.

## 8. COMPONENTS & INTERACTIONS

- Header dropdowns (Product / Resources / Company) open on click.
- Pricing FAQ accordion: items open/close on click; 4 answers read, 4 not opened.
- Grid/list toggle + sort control ("Sort PulseGrid Collective", Newest) on the Models page and in the homepage "PulseGrid Collective EXPLORE" section.
- "Hot"/"Cold" badges on model cards.
- Currency toggle "USD"/"TAO" on Pricing switches the table display (TAO mode shows τ; τ values only recorded for gemma).
- Estimator presets on Pricing (one preset selected by default: "30-min roleplay …").
- "Copy" button on the "HOW TO USE" code example (not clicked during observation).
- Header "Search" button ("Ctrl K") opens a search dialog (not opened during observation).
- Interactive picker on the Agents page (default filled; other results not tested).
- Example buttons "Image"/"Video"/"Speech"/"Music" on the homepage (not clicked).
- Cards "Purpose-built for AI Developers" / "Designed to be flexible, but fast" / "Decentralized, Open-source Infrastructure" (not clicked; card contents not recorded).
- Cookie banner "COOKIE PREFERENCES" + "Reject"/"Accept" (Accept mint-green) on every main-site page, NOT on /chat. Verbatim text: "We use cookies to improve your experience, measure site usage, and—when you accept—for advertising and remarketing with Google. Privacy Policy" (link); "Essential sign-in cookies remain available, and you can change this choice later in profile settings."
- Support widget circular "?" button, bottom right; panel contains "Welcome to PulseGrid Collective Site", "Hey there!", "How can we help? We're here for you!", "Knowledge Base" + "Search articles" box + "Search" button, "Most Read Articles": "Lost Fingerprint", "Common Error Codes & Meanings", "pulsegridcollective.example Overview", "How to Deploy a Private Chute", "Model Execution Error Types", "View Articles" button, "Tickets" — "Need help? Reach out to our support team by submitting a ticket." + "Submit Ticket" button, "Accessibility", "Modules Menu". The panel was not visibly open in screenshots — replicate as a button that opens the panel.
- /chat composer DISABLED until sign-in (textbox, "Attach file", "Send message" disabled).
- Hero "Rotating cube preview" image; soft green/purple gradient glow behind the hero and section headings; Agents hero graphic (concentric circles + robot icon, "Any agent → PulseGrid Collective", "19 TEE MODELS · OPENAI-COMPATIBLE"); terminal-style cards in the Pricing hero.
- NO loader. NO `<video>` element. NO marquee/carousel/counter animation/rotating headline/scroll-triggered animation clearly observed. Hover effects not tested systematically.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Gambar hero "Rotating cube preview" di samping H1 homepage | Load halaman | Gambar kubus berputar ditampilkan di hero (label "Rotating cube preview") | tidak tercatat | V |
| 2 | Glow gradien hijau/ungu lembut di belakang hero dan heading section | Load halaman | Glow gradien lembut terlihat di belakang hero dan heading section | orbFloat 12-20s ease-in-out infinite; particleFloat 30s linear infinite | V |
| 3 | Grafis hero halaman Agents (lingkaran konsentris + ikon robot, "Any agent → PulseGrid Collective", "19 TEE MODELS · OPENAI-COMPATIBLE") | Load halaman | Grafis konsentris dengan ikon robot ditampilkan di hero Agents | tidak tercatat | V |
| 4 | Kartu bergaya terminal di hero Pricing | Load halaman | Dua kartu terminal menampilkan perintah dan angka contoh ("12,847 tokens · $0.0033 charged · 65 live instances") | tidak tercatat | V |
| 5 | Dropdown header (Product / Resources / Company) terbuka saat klik | Klik menu header | Menu dropdown terbuka menampilkan daftar link | 0.2s ease (--transition-base, transisi dasar situs) | V |
| 6 | Accordion FAQ Pricing membuka/menutup saat klik | Klik pertanyaan FAQ | Jawaban FAQ terbuka; 4 jawaban dibaca, 4 jawaban tidak dibuka | tidak tercatat | V |
| 7 | Toggle Grid view / List view dan kontrol sort ("Sort PulseGrid Collective", Newest) di halaman Models dan section "PulseGrid Collective EXPLORE" | Klik toggle / kontrol sort | Tampilan kartu model berganti grid/list; kontrol sort menampilkan opsi Newest | tidak tercatat | V |
| 8 | Badge "Hot" / "Cold" pada kartu model | Load halaman | Badge Hot/Cold ditampilkan pada kartu model sesuai status model | tidak tercatat | V |
| 9 | Toggle mata uang "USD" / "TAO" di Pricing mengganti tampilan tabel | Klik toggle | Tabel harga berganti ke tampilan τ dalam mode TAO; nilai τ hanya tercatat untuk gemma-4-31B-turbo | tidak tercatat | V |
| 10 | Cookie banner "COOKIE PREFERENCES" muncul saat load (semua halaman situs utama, TIDAK ada di /chat) | Load halaman | Banner muncul dengan teks verbatim dan tombol "Reject" / "Accept" (Accept mint-green); tidak diklik | tidak tercatat | V |
| 11 | Widget support tombol melingkar "?" kanan bawah | Klik tombol "?" | Panel support tersedia di struktur halaman ("Welcome to PulseGrid Collective Site", "Hey there!", "Knowledge Base", "Most Read Articles", "Tickets"); panel tidak terlihat terbuka di screenshot | tidak tercatat | V |
| 12 | Composer /chat dinonaktifkan sampai sign-in | Load halaman /chat | Textbox "Ask anything...", "Attach file", dan "Send message" dalam keadaan disabled; tombol "Sign in with PulseGrid Collective" / "Sign in" ditampilkan | tidak tercatat | V |
| 13 | Tombol "Copy" pada contoh kode "HOW TO USE" | Klik tombol "Copy" | Tombol terlihat di blok kode TypeScript; tidak diklik saat observasi | tidak tercatat | B |
| 14 | Dialog pencarian header ("Search", "Ctrl K") | Klik tombol "Search" / Ctrl K | Dialog pencarian tidak dibuka saat observasi; isinya tidak tercatat | tidak tercatat | B |
| 15 | Tombol contoh "Image" / "Video" / "Speech" / "Music" di homepage | Klik tombol contoh | Tombol terlihat; tidak diklik saat observasi, isi yang ditampilkan tiap tombol tidak tercatat | tidak tercatat | B |
| 16 | Kartu expandable homepage "Purpose-built for AI Developers" / "Designed to be flexible, but fast" / "Decentralized, Open-source Infrastructure" | Klik kartu | Kartu terlihat; tidak diklik saat observasi, isi dalam kartu tidak tercatat | tidak tercatat | B |
| 17 | Picker interaktif halaman Agents ("Let the catalog pick the pool") | Isi / ubah picker | Hasil default ditampilkan ("PICK1 google/gemma-4-31B-turbo-TEE …"); hasil untuk input lain tidak diuji | tidak tercatat | B |
| 18 | Preset estimator Pricing dan "Custom amount" | Klik preset / "Custom amount" | Preset "30-min roleplay …" terpilih default; pergantian preset dan kontrol "Custom amount" tidak diklik | tidak tercatat | B |
| 19 | Perubahan live angka terminal hero Pricing ("12,847 tokens · $0.0033 charged · 65 live instances") | Otomatis / load halaman | Apakah angka berubah live tidak terverifikasi | tidak tercatat | B |
| 20 | Efek hover pada kartu, tombol, dan link | Hover | Tidak diuji secara sistematis saat observasi | tidak tercatat | B |
| 21 | Loader / preloader | Load halaman | Tidak ada layar loading, spinner, atau progress bar yang teramati di 16 tab yang dibuka | tidak tercatat | X |
| 22 | Elemen `<video>` / video autoplay / video player | Load halaman / klik play | Tidak ada elemen `<video>`, tombol play, autoplay, video player, atau durasi yang terlihat; "Video" hanya muncul sebagai teks label/filter | tidak tercatat | X |
| 23 | Marquee / carousel | Otomatis / scroll | Tidak ada marquee atau carousel yang teramati | tidak tercatat | X |
| 24 | Counter animasi | Scroll / load halaman | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 25 | Headline kata berputar | Otomatis | Tidak ada headline kata berputar yang teramati | tidak tercatat | X |
| 26 | Animasi scroll-triggered | Scroll | Tidak ada animasi scroll-triggered yang teramati jelas | tidak tercatat | X |

Documented: 12 movements. Not observed: 14 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulsegridcollective.example — dicek terminal 27 Nov 2026, homepage 247.334 byte, CSS 1 file 210.533 karakter (0w9puizgzgbau.css) + CSS inline 5.335 karakter dalam 9 tag <style> di homepage.
- Font: Tomato Grotesk (display; /cdn/fonts/Tomato/Tomato Grotesk Semibold/Regular/Light .woff2), Power Grotesk, JetBrains Mono.
- Warna token: bg #121212 / #050709, aksen moss #63d297, biru #60a5fa, surface #1f2937.
- Prompt box / elemen utama: tidak ada prompt box; H1 `text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1]` (36px / 48px / 60px).
- Durasi & easing: default transition 150ms (--default-transition-duration:.15s); --transition-base .2s ease; duration class 100/150/200/300/500/700/1000; glow hero: orbFloat1 15s / orbFloat2 18s / orbFloat3 12s / orbFloat4 20s ease-in-out infinite + particleFloat 30s linear infinite (inline <style>); pulse 1.4s ease-in-out infinite (delay .2s/.4s); shimmer 2s linear infinite; composer-spin-once 2s ease-in-out; holographic-shift 8s ease-in-out infinite; chat-iridescent-drift 720s ease-in-out infinite; ticker 30s linear infinite (.announcement-ticker); transisi opacity .2s ease-out / .3s ease-in / .5s ease-out, transform var(--transition-base).
- Layout & mobile: breakpoint 40/48/64/80/96rem (640/768/1024/1280/1536); prefers-reduced-motion 3 aturan; grid 1/2/3/4/5 kolom (sm/md/lg/xl); radius 28/30px, 1rem, 9999px.
- Yang BELUM TERAMATI: durasi rotasi "Rotating cube preview" (keyframe float ada di CSS tapi tidak ada animation shorthand yang memakainya di file yang diperiksa); durasi buka/tutup accordion FAQ Pricing; durasi dropdown header di luar --transition-base; durasi toggle Grid/List dan sort di /models.


## 9. FLOWS

- **Site navigation:** header/footer → Homepage / Pricing / Models / Agents / TEE / Custom PulseGrid Collective / Integrations / Docs / Chat / Team / News / Contact / Sales-contact / Help / Community / 404.
- **Pricing currency toggle:** click "TAO" → the table shows τ (τ values only recorded for gemma). Click "$" again → the table shows "$".
- **Pricing FAQ:** click a question → the answer opens; click again → it closes.
- **Sales-contact form (the only form on the site):** fields "Full Name *" (placeholder "Jane Doe", required), "Email Address *" (placeholder "hello@pulsegridcollective.example", required), "Company" (placeholder "Acme AI"), "Subject", "Message *" (required), "Send Message" button. Side notes: "What happens next" — "We review new enterprise requests daily and usually reply within one business day with pricing, architecture, or procurement guidance."; "Good fits for this form" — "Dedicated or reserved capacity, regulated workloads, onboarding help, invoice-based purchasing, or support for multi-team deployments."; "Need immediate help?" — "For product support or quick technical questions, use the public support channels instead of the sal…" + "Create a support ticket". NOTHING was typed or submitted — the replica form must not submit anywhere.
- **Chat:** composer disabled until sign-in; no message sent.
- **Header dropdowns:** click "Product"/"Resources"/"Company" → the menu opens; click an item → go to the page.
- **Models:** TYPE / PRICE RANGE / TEMPERATURE filters, grid/list toggle, sort, "Show all models" (filter behaviour not tested live — see §12).

## 10. RESPONSIVE

- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout not verified — write "tidak tercatat", do not guess.
- The replica uses a basic responsive layout (columns stack on narrow screens) as a build choice.

## 11. WHAT DOES NOT EXIST

- NO loader/preloader.
- NO `<video>` element, video player, autoplay, or video duration.
- NO monthly/yearly plan matrix and NO monthly/yearly toggle on Pricing.
- NO free plan and NO free trial.
- NO standalone /about page (redirects to /team) and NO standalone /blog page (redirects to /news).
- NO careers page (404) and NO "Careers" link in the header/footer.
- NO form on /contact (the only form is on /sales-contact).
- NO cookie banner on /chat.
- NO postal address, phone number, or email address in the footer.
- NO company history, mission statement, or office address on /team.
- NO marquee, carousel, counter animation, rotating headline, or scroll-triggered animation clearly observed.
- NO salaries anywhere.
- NO "99.99%" statistic on the homepage.

## 12. NOT YET CERTAIN

- Mobile/responsive layout (only desktop observed).
- Anything behind sign-in — /app, /auth/signup, API key creation, billing/top-up in the app, saved model routing.
- Contents of the Search dialog (Ctrl K); individual model pages and individual blog articles; Docs sub-pages.
- Full text of the 4 unopened Pricing FAQ answers: "How much do specific models cost?", "What is a Private Chute and when would I want one?", "How is the deployment fee for a Private Chute calculated?", "Do you offer volume discounts?"
- Contents of the expandable homepage cards "Purpose-built for AI Developers" / "Designed to be flexible, but fast" / "Decentralized, Open-source Infrastructure" (not clicked).
- Full body of the "HOW TO USE" TypeScript code example (only the model "moonshotai/Kimi-K2.6-TEE" and the "Copy" button were recorded).
- Homepage Image/Video/Speech/Music example buttons (not clicked); "Custom amount" control in the estimator; Agents picker results other than the default shown.
- Destination URLs for footer social links (X, GitHub, Hugging Face, Discord, LinkedIn, YouTube) and header menu items "Statistics", "Utilization", "Report vulnerability", and "OpenClaw".
- External sites fictio.ai, pulsegridcollective.example, Discord/GitHub/X, and the pulsegridcollective.example API (only the URLs as written on the pages were recorded).
- Whether the token/instance numbers in the pricing hero ("12,847 tokens · $0.0033 charged · 65 live instances") change live.
- The "Do Not Sell or Share My Personal Information", Privacy, Terms, DPA, and Legal contact pages (linked but not opened).
- "Common questions" on the Agents page — question contents not recorded.
- Context window for the Qwen 3.5 row (Qwen/Qwen3.5-397B-A17B-TEE) in the Pricing table: the report groups "Qwen 27B/3.5/3.6" at 262K — written as 262K following that grouping.
- DISCREPANCIES (reproduce as observed, do not resolve):
  - DeepSeek V4.1 Flash input "$0.20" on the homepage but "$0.195" on Pricing/Agents.
  - Qwen3.8-27B input "$0.04" on the Models page but "$0.039" on Pricing/Agents.
  - Qwen3.8 27B TEE cached "$0.00306" on the homepage vs "$0.0039" in the Pricing table (Qwen3.8-27B).
  - Model counts: "31 public models" vs "24 of 28 models" on /models; "19 models verified Nov 26, 2026" on /agents and /tee.
  - Context windows Agents vs Pricing: gemma 128K (Agents) vs 131K (Pricing); DeepSeek-V3.2 128K (Agents) vs 131K (Pricing); GLM-5.1 198K (Agents) vs 203K (Pricing); Qwen 27B/3.5/3.6 256K (Agents) vs 262K (Pricing); Kimi-K2.7-Code input "$0.832" (Agents) vs "$0.83" (Pricing).
- Loader, animation, or video durations (none observed).
