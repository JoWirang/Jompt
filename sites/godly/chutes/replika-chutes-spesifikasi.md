# Spesifikasi Replika — PulseGrid Collective (#100)

- **URL:** https://pulsegridcollective.example
- **JENIS SITUS:** SaaS / AI compute — company profile + multi-halaman (serverless AI compute terdesentralisasi, berfokus developer)
- **Tanggal observasi:** Kamis 26 Nov 2026, 07:37–07:45 UTC (observasi visual live Agot; desktop, viewport 1919×998; tanpa sign-in, pembelian, pengisian/pengiriman form; tombol Reject/Accept cookie banner tidak diklik)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), bagian PulseGrid Collective. Satu-satunya sumber fakta.

## 1. IDENTITAS

- **Nama situs:** PulseGrid Collective
- **URL:** https://pulsegridcollective.example
- **Judul halaman utama:** "PulseGrid Collective - Serverless AI Compute"
- **Jenis situs:** SaaS / AI compute — company profile + multi-halaman
- **Tanggal observasi:** 26 Nov 2026
- **Tema:** TEMA GELAP, berfokus pada developer, untuk serverless AI compute yang terdesentralisasi.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (https://pulsegridcollective.example).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Header "Pricing", footer "Product" |
| Models | /models | Header menu Product, footer "Features" |
| Agents (Agent Hub) | /agents | Header menu Product, footer "Product" |
| TEE | /tee | Footer "Product" |
| Custom PulseGrid Collective | /custom-chutes | Header menu Product, footer "Product" |
| Integrations | /integrations | Header menu Product, footer "Product" |
| Docs (Developers) | /docs | Header menu Resources, footer "Features" |
| PulseGrid Collective Chat | /chat | Header menu Product, footer "Features" |
| Team | /team | Header menu Company, footer "Company" |
| News (Blog) | /news | Header menu Resources |
| Contact | /contact | Header menu Company, footer "Connect" |
| Contact Sales | /sales-contact | Halaman Contact, halaman Pricing |
| Help | /help | Header menu Resources, footer "Connect" |
| Community | /community | Header menu Company, footer "Connect" |
| Page Not Found (404) | /careers (404) | — (tidak ada link "Careers" di header/footer) |

- /about redirect ke /team. /blog redirect ke /news. /careers adalah 404 (judul "Page Not Found - PulseGrid Collective").
- Halaman di balik sign-in (/app, /auth/signup, pembuatan API key, billing/top-up di app) tidak teramati isinya.

## 3. PALET WARNA

- Latar utama: hitam/abu-abu sangat gelap (perkiraan visual #0B0F0E).
- Latar kartu/panel: abu-abu gelap (perkiraan visual #131A17).
- Teks utama: putih/off-white (perkiraan visual #F2F5F3).
- Teks sekunder: abu-abu muda (perkiraan visual #9AA5A0).
- Garis/pemisah: abu-abu gelap (perkiraan visual #232D29).
- Aksen: hijau mint (perkiraan visual #7CF2B0) — dipakai pada tombol "Accept" cookie banner, sorotan/glow, dan aksen kecil.
- Glow: gradien hijau/ungu lembut di belakang hero dan heading section (perkiraan visual hijau #2DD4A7 dan ungu #7C6CFF, lembut).
- Semua hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI

- Font display/judul: sans-serif grotesque, bold, ukuran besar; H1 rata kiri di hero.
- Font isi: sans-serif, regular, ukuran sedang.
- Font mono: monospace untuk blok kode, kartu terminal, dan string API (mis. `curl`, `PulseGrid Collective deploy`, `Authorization: Bearer cpk_...`).
- Label/eyebrow: huruf kapital semua, ukuran kecil, mis. "PulseGrid Collective SERVERLESS COMPUTE", "HOW TO USE", "JUST LANDED", "PulseGrid Collective EXPLORE".
- Berat font: bold untuk judul, regular untuk isi — jangan dibuat extra-bold.
- Alignment: rata kiri untuk sebagian besar teks; beberapa heading section rata tengah (tidak tercatat persis — tulis apa adanya dari laporan).

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum (perkiraan visual ±1200 px), padding sisi.
- Header satu baris, sticky (perilaku saat scroll tidak tercatat).
- Section dipisah dengan jarak vertikal besar; garis pemisah tipis antar beberapa section.
- Radius sudut kartu kecil–sedang (perkiraan visual 8–12 px); bayangan lembut pada kartu.
- Tema gelap di semua halaman, termasuk /chat.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)

1. Header/nav (logo "PulseGrid Collective", dropdown Product / Resources / Company, "Pricing", "Explore Models", tombol "Search" ("Ctrl K"), tombol "Sign In")
2. Hero: badge/link "PulseGrid Collective Chat", H1 "Breakthrough Serverless Compute for AI, at Scale.", subtext, tombol "Explore Models" dan "Create Account", gambar "Rotating cube preview"
3. Logo partner "PulseGrid Collective Global" — Bittensor, OpenRouter, Kilo, FetchAI, Phala, Pax Historia
4. H2 "SOTA Open-Source LLMs, Available here first." + link "JUST LANDED" (Kimi K2.6, GLM 5.2, Gemma 4 31B) + "View Top LLMs" + chip provider (Kimi, GLM, DeepSeek, Qwen, Gemma, MiniMax, Mistral)
5. "HOW TO USE" — contoh kode TypeScript (model "moonshotai/Kimi-K2.6-TEE") + tombol "Copy"
6. H2 "There's a Chute for Everything" + tombol contoh "Image", "Video", "Speech", "Music" + 4 kartu model "$2.25/hr" + "View All Image Models"
7. "PulseGrid Collective SERVERLESS COMPUTE" — H2 "Made for hyperscaling AI powered products" + link "Get Started in seconds" + 3 kartu
8. "AI capabilities on PulseGrid Collective" + "Model types on PulseGrid Collective"
9. H2 "Pricing" — kartu "Pay as you go" + kartu "Enterprise" + "See per-token model rates, a live cost estimator, and private GPU pricing on the pricing page." + "Explore pay-as-you-go pricing"
10. "PulseGrid Collective EXPLORE" — H2 "Top Models Available Always On, Ready to Scale." + kotak pencarian + "Grid view"/"List view" + "Sort PulseGrid Collective" (Newest) + 10 kartu model + "View More PulseGrid Collective"
11. H2 "AI Compute for Everyone." + "Talk to sales" dan "Get started"
12. Footer (5 kolom + baris bawah)
13. Cookie banner "COOKIE PREFERENCES" + tombol "Reject"/"Accept" (semua halaman situs utama)
14. Widget support tombol melingkar "?" kanan bawah

### 6.2 Pricing (/pricing)

1. Header/nav
2. Hero: H1 "Per-token rates and TEE GPU deployments, priced in the open.", subtext, tombol "See model prices" dan "Deploy your own", kartu terminal hero (2 kartu)
3. Nav halaman: "Models", "Private PulseGrid Collective", "FAQ"
4. Toggle mata uang "USD" / "TAO" ("Pay from a Bittensor wallet in TAO")
5. "Model pricing" — "Pay per token. No subscription, no minimum, no markup." + preset estimator + tabel 19 baris (kolom: Cached input, Input price, Output price, Context, Estimated cost) + toggle "TEE only"
6. "PRIVATE PulseGrid Collective" — "Deploy your own private chute" + "How it works" (3 langkah) + "SELF-SERVE TEE GPU — 1 verified class available" + "ONE-TIME DEPLOYMENT FEE $6.75 = 3× hourly rate" + link "Read deploy docs", "Talk to sales"
7. FAQ (8 pertanyaan; 4 dibuka dan dibaca)
8. Footer + cookie banner + widget support

### 6.3 Models (/models)

1. Header/nav
2. H1 "AI Models" + subtext
3. Filter: TYPE ("LLM 21", "Image 5", "Video", "Speech", "Music Generation", "Embeddings", "Content Moderation 1", "OCR & PDF", "Other 1"), PRICE RANGE "$0.00 – $10.00 per M", checkbox TEMPERATURE "Hot" dan "Cold"
4. "Showing 24 of 28 models", "Showing hot models, newest first. Cold models are hidden in this view.", "Page 1 of 2", tombol "Show all models"
5. Grid kartu model (harga di §7.4)
6. Footer + cookie banner + widget support

### 6.4 Agents (/agents)

1. Header/nav
2. Hero: H1 "Your agent already speaks our API.", subtext, tombol "Get an API key" dan "Connect your agent", grafis hero (lingkaran konsentris + ikon robot, "Any agent → PulseGrid Collective", "19 TEE MODELS · OPENAI-COMPATIBLE")
3. Fakta: "BASE URL https://pulsegridcollective.example", "AUTH Authorization: Bearer cpk_...", "CATALOG 19 models verified Nov 26, 2026", "TEE FLAG Filter each model on confidential_compute"
4. Sub-nav: "Agent Hub", "Claude", "Hermes", "MCP", "Cursor", "Codex", "More"
5. "Why agent builders pick PulseGrid Collective" (3 alasan)
6. "From zero to first completion" (01, 02, 03)
7. "Built for agent failure modes" (routing string)
8. "Agent lanes" (Claude, Hermes, MCP/Cursor/Cline/Aider, OpenClaw, Codex, Generic OpenAI SDK Agents)
9. "What is on the menu" — "Live model menu: 19 models. TEE status verified Nov 26, 2026." (tabel 19 baris)
10. "Let the catalog pick the pool" — picker interaktif
11. "Common questions"
12. "Ship your agent on PulseGrid Collective." ("Cookbook", "Browse live models")
13. Footer + cookie banner + widget support

### 6.5 TEE (/tee)

1. Header/nav
2. H1 "Secure, Private, and Isolated Compute" + subtext
3. "Intel TDX confidential VMs", "NVIDIA Protected PCIe", "Attestation before execution", "Signed images only"
4. "Check it yourself" ("In the live catalog (checked Nov 26, 2026), 11 of 19 models report confidential_compute: true")
5. "No content logging" (mengutip Privacy Policy)
6. "Go deeper" + link "Read the security architecture" dan "Talk to Sales"
7. Footer + cookie banner + widget support

### 6.6 Custom PulseGrid Collective (/custom-chutes)

1. Header/nav
2. H1 "Custom PulseGrid Collective: Your Model. Your Compute. Your API." + subtext + tombol "Deploy your first custom chute", "Contact Sales", "Read the Custom PulseGrid Collective guide"
3. "Built for high-trust AI use cases": "Private Fine-Tunes", "Proprietary Weights", "Confidential Workloads", "Internal Tooling"
4. "How it works": 01 "Upload Your Model", 02 "Deploy Your Chute", 03 "Call Your API"
5. Fitur (4 butir)
6. "Pricing": "Enterprise and advanced custom deployments are scoped per workload." + "Contact us for enterprise pricing, deployment guidance, and migration support." ("Get Started", "View Docs")
7. Footer + cookie banner + widget support

### 6.7 Integrations (/integrations)

1. Header/nav
2. H1 "Integrations" + subtext
3. "One endpoint for every tool" (BASE URL, AUTH HEADER, MODEL IDS)
4. Grup: "Built on PulseGrid Collective", "Coding agents and editors", "Agent frameworks and automation", "Roleplay and chat frontends"
5. Footer + cookie banner + widget support

### 6.8 Docs (/docs)

1. Header/nav
2. Sidebar kiri: "PulseGrid Collective API" dan "PulseGrid Collective SDK"
3. H1 "Developers" + subtext
4. "Start here": "Install the SDK", "Quickstart your first chute", "Authenticate with API keys", "Create your first chute"
5. "LLM-ready exports": "/llms.txt", "/llms-full.txt", "/docs.json"
6. Footer + cookie banner + widget support

### 6.9 PulseGrid Collective Chat (/chat)

1. Sidebar: "New Chat", "Search Chats", "Library", "No chats yet"
2. H1 "PulseGrid Collective Chat" — "Where should we begin?"
3. Textbox "Ask anything..." (disabled), "Attach file" (disabled), "Send message" (disabled), tombol "Web search" dan "Image", "Select model", "Sign in with PulseGrid Collective" / "Sign in"
4. Footer teks: "LLMs can make mistakes. Check important info." dan "Powered by PulseGrid Collective - The world's top Open-Source Decentralized AI Compute Platform."
5. TIDAK ada cookie banner di /chat. TIDAK ada header/nav situs utama yang tercatat di /chat.

### 6.10 Team (/team)

1. Header/nav
2. H1 "Meet the Team": "The people building and scaling open-source AI infrastructure for teams worldwide."
3. 8 kartu orang (lihat §7.10)
4. Footer + cookie banner + widget support

### 6.11 News / Blog (/news)

1. Header/nav
2. H1 "Blog": "Insights, updates, and deep dives from the PulseGrid Collective team on the future of decentralized AI compute." + link "RSS Feed"
3. 26 artikel (lihat §7.11)
4. "Join Our Community" ("Join Discord", "Follow on X")
5. Footer + cookie banner + widget support

### 6.12 Contact (/contact)

1. Header/nav
2. H1 "Contact Us": "Have questions? We'd love to hear from you. Reach out through any of the channels below."
3. Tombol "Create a support ticket" (→ /help)
4. 3 kartu: "Sales & Enterprise", "Support", "Security"
5. "Join Our Community"
6. Footer + cookie banner + widget support

### 6.13 Contact Sales (/sales-contact)

1. Header/nav
2. H1 "Let's build something amazing together." + subtext
3. Form (satu-satunya form situs — lihat §9)
4. Catatan samping: "What happens next", "Good fits for this form", "Need immediate help?"
5. Footer + cookie banner + widget support

### 6.14 Help (/help)

1. Header/nav
2. H1 "Help for building and running on PulseGrid Collective"
3. 3 kartu: "Developer Docs" ("Open docs"), "Community Support" ("Join Discord"), "Direct Support" ("hello@pulsegridcollective.example")
4. "Sales and enterprise inquiries" → "Contact sales"
5. Footer + cookie banner + widget support

### 6.15 Community (/community)

1. Header/nav
2. H1 "Join Our Community" ("Connect with thousands of developers building with PulseGrid Collective.")
3. Kartu Discord ("Join Server"), GitHub ("View GitHub"), Twitter ("Follow Us")
4. "What You'll Find" (Technical Support, Show & Tell, Feature Requests, Early Access)
5. "Ready to Join?" ("Join Discord Community")
6. Footer + cookie banner + widget support

### 6.16 Page Not Found (not-found.html; URL asli /careers = 404)

1. Header/nav
2. H1 "Page Not Found": "The page you requested does not exist, may have moved, or is no longer available. Use one of the links below to get back to the main product surfaces."
3. Tombol: "Go home", "Browse models", "Read docs", "Contact support"
4. Footer + cookie banner + widget support

## 7. PER SECTION

### 7.1 Header / navigasi (semua halaman situs utama)

- Logo: "PulseGrid Collective" (kiri atas).
- Dropdown "Product": "PulseGrid Collective Chat", "fictio" (https://pulsegridcollective.example), "API" (/docs/api-reference/overview), "Models" (/models), "Custom PulseGrid Collective" (/custom-chutes), "Integrations" (/integrations), "Agents" (/agents).
- Dropdown "Resources": "Documentation" (/docs), "News" (/news), "Get support" (/help), "Report vulnerability", "DPA", "Privacy", "Terms".
- Dropdown "Company": "Statistics", "Utilization", "Team" (/team), "Community" (/community), "Contact" (/contact).
- Link langsung: "Pricing" (/pricing), "Explore Models" (/models).
- Tombol "Search" ("Ctrl K") dan tombol "Sign In".
- URL tujuan "Statistics", "Utilization", dan "Report vulnerability" tidak tercatat.

### 7.2 Hero homepage

- Link/badge di atas H1: "PulseGrid Collective Chat".
- H1: "Breakthrough Serverless Compute for AI, at Scale."
- Subtext: "Powering Trillions of Tokens per Month, PulseGrid Collective is the leading open-source, decentralized compute provider for deploying, scaling and running open-source models in production."
- Tombol: "Explore Models", "Create Account".
- Gambar: "Rotating cube preview" di samping H1 (panel placeholder berlabel di replika).
- Glow gradien hijau/ungu lembut di belakang hero.

### 7.3 Section homepage berurutan

- (a) Logo partner "PulseGrid Collective Global": Bittensor, OpenRouter, Kilo, FetchAI, Phala, Pax Historia.
- (b) H2: "SOTA Open-Source LLMs, Available here first." — "Our team works around the clock to provide the latest SOTA Open-Source models minutes after release." Link "JUST LANDED": Kimi K2.6, GLM 5.2, Gemma 4 31B. "View Top LLMs". Chip provider: Kimi, GLM, DeepSeek, Qwen, Gemma, MiniMax, Mistral.
- (c) "HOW TO USE" — contoh kode TypeScript (model "moonshotai/Kimi-K2.6-TEE") dengan tombol "Copy". Isi lengkap kode tidak tercatat — tampilkan contoh kode TypeScript singkat yang memakai model tersebut dan endpoint `https://pulsegridcollective.example` (lihat §12).
- (d) H2: "There's a Chute for Everything" — "Not just the LLMs you'd expect — PulseGrid Collective runs image, video, speech, music and more." Tombol contoh: "Image", "Video", "Speech", "Music". Empat kartu model, masing-masing "$2.25/hr": Z image turbo, Sam3, Qwen Image Edit 2511, Qwen Image. "View All Image Models".
- (e) Eyebrow: "PulseGrid Collective SERVERLESS COMPUTE". H2: "Made for hyperscaling AI powered products". Link: "Get Started in seconds". Tiga kartu: "Purpose-built for AI Developers", "Designed to be flexible, but fast", "Decentralized, Open-source Infrastructure". Isi kartu tidak tercatat (kartu tidak diklik) — lihat §12.
- (f) "AI capabilities on PulseGrid Collective": "AI Model Inference" ("Permanently Hot Models, Stable, Ready for Scale."), "TEE/Secure Compute" ("Secure, Private, and Isolated Compute."), "Consumer Apps" (PulseGrid Collective Chat dan fictio: "AI character chat and roleplay, built on PulseGrid Collective."). "Model types on PulseGrid Collective": "Embedding Models", "Content Moderation" ("Hate speech detection, NSFW moderation, and more."), "Your Model" ("Bring your own code. On PulseGrid Collective, you can run any open model with just a few lines of code.").
- (g) H2: "Pricing" — "Pay only for the tokens and GPU time you use. No subscription, no minimum commitment." Kartu "Pay as you go": "Per token", "Top up your balance, pay only for what you use", "No subscription or monthly commitment", "Live per-token rates for every hosted model", "Per-second GPU billing for private PulseGrid Collective" + "Get Started". Kartu "Enterprise": "Contact us", "Custom billing only", "Volume discounts", "Custom rate limits", "Dedicated support" + "Contact Sales". "See per-token model rates, a live cost estimator, and private GPU pricing on the pricing page." + "Explore pay-as-you-go pricing".
- (h) Eyebrow: "PulseGrid Collective EXPLORE". H2: "Top Models Available Always On, Ready to Scale." Kotak pencarian, "Grid view"/"List view", "Sort PulseGrid Collective" (Newest), 10 kartu model (harga di §7.4) + "View More PulseGrid Collective".
- (i) H2: "AI Compute for Everyone." + "Talk to sales" dan "Get started".

### 7.4 Harga homepage — kartu model teratas (per 1 juta token, cached / input / output)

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

Dua kartu model teratas lainnya tidak tercatat namanya (total 10 kartu; 8 nama tercantum di laporan). Model image homepage: "$2.25/hr" (Z image turbo, Sam3, Qwen Image Edit 2511, Qwen Image).

Statistik non-harga: "Powering Trillions of Tokens per Month"; hero pricing "12,847 tokens · $0.0033 charged · 65 live instances" (labeli sebagai contoh snapshot, bukan harga). TIDAK ada gaji. TIDAK ada statistik "99.99%" di homepage.

### 7.5 Pricing (/pricing) — tabel model 19 baris

- H1: "Per-token rates and TEE GPU deployments, priced in the open."
- Subtext: "No middlemen. No markup tiers. Pay for the tokens you use, or deploy your own chute on a confidential TEE GPU."
- Tombol: "See model prices", "Deploy your own".
- Kartu terminal hero: "PUBLIC INFERENCE · PAY PER 1M TOKENS" — "$curl https://pulsegridcollective.example", "12,847 tokens · $0.0033 charged · 65 live instances"; "PRIVATE DEPLOYMENT · PAY PER SECOND" — "$PulseGrid Collective deploy my_chute:chute --accept-fee", "GPU rates from $2.25/hr · deploy fee starts at $6.75".
- Nav halaman: "Models", "Private PulseGrid Collective", "FAQ".
- Toggle mata uang: "USD" / "TAO" ("Pay from a Bittensor wallet in TAO"). Kata "USD" di sini adalah LABEL TOGGLE di situs asli — di BUILD, label toggle ditulis "$" / "TAO" (penanganan kelas-Kontu: string "USD" tidak ditulis di build mana pun; harga tetap ditulis "$" saja).
- "Model pricing" — "Pay per token. No subscription, no minimum, no markup."
- Preset estimator: "30-min roleplay ~25 turns of chat with growing context in 80K · out 12K" (terpilih), "Intense coding session ~4 hours of pair-programming, heavy context in 1.5M · out 90K", "Powering Openclaw/Hermes Agent A day of agent inference at production volume in 8M · out 1.2M", "Custom amount".
- Kolom tabel: "Cached input", "Input price", "Output price", "Context", "Estimated cost" + toggle "TEE only".
- Tarif per 1 juta token (cached / input / output) + estimasi biaya untuk workload terpilih:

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

- Context window yang ditampilkan: 131K (gemma, DeepSeek-V3.2), 262K (Qwen 27B/3.5/3.6, Kimi K2.6/K2.7), 203K (GLM-5.1), 1.0M (model DeepSeek V4, GLM-5.2/5.3, Qwen4-Max, Qwen3.8-2.4T/Max, Kimi-K3). Untuk baris Qwen 3.5 (Qwen/Qwen3.5-397B-A17B-TEE) context 262K mengikuti pola Qwen 3.5 di laporan — lihat §12.
- Mode TAO: tabel sama dalam τ, mis. gemma-4-31B-turbo "0.000066 τ" cached / "0.000655 τ" in / "0.002020 τ" out per 1 juta token; "TAO rates move with the network. Quoted at request time; refresh for the latest." Nilai τ hanya tercatat untuk gemma — baris lain tampilkan "τ — tidak tercatat" saat mode TAO; JANGAN karang konversi.
- TIDAK ada matriks plan bulanan/tahunan. TIDAK ada toggle bulanan/tahunan. TIDAK ada free plan. TIDAK ada free trial.
- "PRIVATE PulseGrid Collective" — "Deploy your own private chute": "Run your own dedicated AI workload on verified self-serve confidential GPU capacity." "How it works": "Build your image, define your chute", "Deploy with one command" ("PulseGrid Collective deploy"), "Pay only while it runs" ("Billed by the second at the GPU's hourly rate. Idle instances shut down automatically"). "SELF-SERVE TEE GPU — 1 verified class available": "RTX Pro 6000 — 96 GB · Blackwell · efficient private deployments — $2.25 / hour"; "ONE-TIME DEPLOYMENT FEE $6.75 = 3× hourly rate". Link: "Read deploy docs", "Talk to sales".
- FAQ (8 pertanyaan; 4 dibuka dan dibaca):
  1. "How does billing work?" — "Your balance covers both public inference and private PulseGrid Collective. Inference is billed per token as it happens and private PulseGrid Collective are billed per second while they run, so your bill is only ever usage you actually used."
  2. "What happens to my existing monthly plan?" — "Monthly plans are no longer sold on pulsegridcollective.example. If you already have one, it stays active until the end of your current billing period and then does not renew. After that, your usage is billed pay-as-you-go from your account balance."
  3. "Is there a free trial?" — "We do not offer a free tier at this time. Top up your account in the app to get started. Pay-as-you-go has no minimum commitment."
  4. "What payment methods do you accept?" — "We accept 25+ payment methods via Stripe including crypto, cards, and bank transfers. We also accept payments in TAO and Bittensor alpha tokens, and for enterprise customers, we can arrange custom payment terms including invoicing."
  5. "How much do specific models cost?" — jawaban tidak tercatat.
  6. "What is a Private Chute and when would I want one?" — jawaban tidak tercatat.
  7. "How is the deployment fee for a Private Chute calculated?" — jawaban tidak tercatat.
  8. "Do you offer volume discounts?" — jawaban tidak tercatat.

### 7.6 Models (/models) — harga

- H1: "AI Models" — "Discover and compare all 31 public models on PulseGrid Collective. Each model page lists its pricing and how to call it through the API."
- Filter TYPE: "LLM 21", "Image 5", "Video", "Speech", "Music Generation", "Embeddings", "Content Moderation 1", "OCR & PDF", "Other 1".
- PRICE RANGE: "$0.00 – $10.00 per M".
- Checkbox TEMPERATURE: "Hot" ("If a Model is Hot, it's already loaded onto GPUs and will respond right away.") dan "Cold" ("If a Model is Cold, it's not loaded into VRAM yet and will have a small startup time.").
- "Showing 24 of 28 models", "Showing hot models, newest first. Cold models are hidden in this view.", "Page 1 of 2", tombol "Show all models".
- Harga model di halaman Models (per 1 juta, cached / input / output): Biomni R0 32B Preview FP8 Dynamic $0.00306 / $0.03 / $0.12; DeepSeek V4 Pro 0813 $0.15 / $0.85 / $2.65; Qwen3.8 Max 0902 $0.25 / $2.00 / $6.00; Qwen3.8 27B $0.0039 / $0.04 / $1.25; DeepSeek V4 Flash 0731 $0.04 / $0.44 / $1.32; Kimi K3 $0.18 / $1.85 / $9.50; GLM 5.2 $0.12 / $1.25 / $3.95; Gemma 4 31B turbo $0.01 / $0.12 / $0.37; Qwen3.6 27B $0.02 / $0.25 / $2.00; Kimi K2.6 $0.04 / $0.39 / $1.80; GLM 5.1 $0.09 / $0.90 / $2.90; model image/lainnya "$2.25/hr".

### 7.7 Agents (/agents) — tabel live-menu 19 baris ($/1 juta input / output; context)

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
- "Let the catalog pick the pool" — picker interaktif: textbox "Need" terisi "tools plus vision under $1/M", "Task preset" Agentic, "Routing" Latency, "Require confidential_compute" dicentang; hasil: "PICK1 google/gemma-4-31B-turbo-TEE — TEE — $0.12/M in — $0.37/M out — 128K ctx".
- "Common questions" — isi pertanyaan tidak tercatat (lihat §12).
- "Ship your agent on PulseGrid Collective." ("Cookbook", "Browse live models").

### 7.8 TEE (/tee)

- H1: "Secure, Private, and Isolated Compute" — "Models that report confidential_compute: true run inside trusted execution environments backed by Intel TDX and NVIDIA Protected PCIe, so request data is processed in hardware-isolated memory."
- Section: "Intel TDX confidential VMs", "NVIDIA Protected PCIe", "Attestation before execution", "Signed images only".
- "Check it yourself": "In the live catalog (checked Nov 26, 2026), 11 of 19 models report confidential_compute: true".
- "No content logging" (mengutip Privacy Policy: "PulseGrid Collective does not log, store, or persist the content of your API requests or responses on PulseGrid Collective syst…").
- "Go deeper": dokumen arsitektur keamanan, Private inference for agents, 3 artikel blog, Privacy Policy, Data Processing Agreement, "sek8s on GitHub".
- Link: "Read the security architecture" dan "Talk to Sales".
- TIDAK ada harga di halaman ini.

### 7.9 Custom PulseGrid Collective, Integrations, Docs

- Custom PulseGrid Collective — H1: "Custom PulseGrid Collective: Your Model. Your Compute. Your API." — "Deploy private models for production without running platform infrastructure yourself." Tombol: "Deploy your first custom chute", "Contact Sales", "Read the Custom PulseGrid Collective guide". "Built for high-trust AI use cases": "Private Fine-Tunes", "Proprietary Weights", "Confidential Workloads", "Internal Tooling". "How it works": 01 "Upload Your Model", 02 "Deploy Your Chute", 03 "Call Your API". Fitur: "Private access controls for every deployment", "No shared GPU requirement for dedicated workloads", "Custom quotas and request governance", "Dedicated onboarding and enterprise support". "Pricing": "Enterprise and advanced custom deployments are scoped per workload." — TIDAK ada angka; "Contact us for enterprise pricing, deployment guidance, and migration support." ("Get Started", "View Docs").
- Integrations — H1: "Integrations" — "Explore tools and integrations powered by the PulseGrid Collective decentralized AI inference network, from coding agents to automation and chat surfaces." "One endpoint for every tool": BASE URL https://pulsegridcollective.example AUTH HEADER "Authorization: Bearer cpk_..."; MODEL IDS "GET https://pulsegridcollective.example". Grup: "Built on PulseGrid Collective" (PulseGrid Collective Chat, fictio, "Sign in with PulseGrid Collective" OAuth 2.0); "Coding agents and editors" (Claude Code [BETA], Cursor [BETA], Cline [BETA], Aider [BETA], Codex [Guide only], MCP clients [BETA]); "Agent frameworks and automation" (Hermes, OpenClaw [BETA], LangChain, LiteLLM, Vercel AI SDK, n8n, "Any OpenAI-compatible agent"); "Roleplay and chat frontends" (SillyTavern, JanitorAI, Open WebUI). TIDAK ada harga.
- Docs — H1: "Developers" — "PulseGrid Collective is a decentralized, serverless inference platform for open-source AI models. These docs help you build, deploy, and operate PulseGrid Collective (models) with the SDK and API." Sidebar kiri: "PulseGrid Collective API" (API Overview; API Reference: Audit, Authentication, PulseGrid Collective, Configguesser, General, Identity Provider, Images, Instances, Invocations, Job, Logo, Miner, Miscellaneous, Nodes, Pricing, Secret, Servers, Users), "PulseGrid Collective SDK" (SDK Overview; Getting Started: Installation, Quickstart, Authentication, First Chute, Running a Chute; Core Concepts; SDK Reference; CLI; Examples; Guides; Templates; Help; Integrations; Sign in with PulseGrid Collective; Model Guides; Miner Resources). "Start here": "Install the SDK", "Quickstart your first chute", "Authenticate with API keys", "Create your first chute". "LLM-ready exports": "/llms.txt", "/llms-full.txt", "/docs.json".

### 7.10 Team (/team)

- H1: "Meet the Team": "The people building and scaling open-source AI infrastructure for teams worldwide."
- 8 orang: Jon Durbin (Backend), Algowary (Timon) (Sales & Customer Success), Veight (Vince) (Frontend), Fezicles (Marketing & Community), Rykorb (Technical Staff), Vonkaiser (Product Developer), Cxmplex (Backend), Kyle ("Backend, built our TEE") — masing-masing dengan link X / LinkedIn / GitHub (bervariasi per orang).
- TIDAK ada sejarah perusahaan, pernyataan misi, atau alamat kantor.

### 7.11 News / Blog (/news) — 26 artikel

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
- Diakhiri "Join Our Community" ("Join Discord", "Follow on X"). Link "RSS Feed" ditampilkan. TIDAK ada artikel individual yang dibuka.

### 7.12 Contact, Help, Community, Chat, 404

- Contact — H1: "Contact Us": "Have questions? We'd love to hear from you. Reach out through any of the channels below." Tombol "Create a support ticket" (→ /help). 3 kartu: "Sales & Enterprise" ("Discuss enterprise features, custom pricing, or high-volume workloads." — "Talk to sales →" → /sales-contact); "Support" ("Need help with your account or technical issues?" — "hello@pulsegridcollective.example"); "Security" ("Report vulnerabilities or security concerns." — "hello@pulsegridcollective.example"). Lalu "Join Our Community". TIDAK ada nomor telepon atau alamat pos. TIDAK ADA FORM di halaman ini.
- Help — H1: "Help for building and running on PulseGrid Collective". 3 kartu: "Developer Docs" ("Open docs"), "Community Support" ("Join Discord"), "Direct Support" ("hello@pulsegridcollective.example"). "Sales and enterprise inquiries" → "Contact sales".
- Community — H1: "Join Our Community" ("Connect with thousands of developers building with PulseGrid Collective."). Kartu Discord ("Join Server"), GitHub ("View GitHub"), Twitter ("Follow Us"). "What You'll Find": Technical Support, Show & Tell, Feature Requests, Early Access. "Ready to Join?" ("Join Discord Community").
- Chat — Sidebar: "New Chat", "Search Chats", "Library", "No chats yet". H1: "PulseGrid Collective Chat" — "Where should we begin?" Textbox "Ask anything..." (disabled), "Attach file" (disabled), "Send message" (disabled), tombol "Web search" dan "Image", "Select model", "Sign in with PulseGrid Collective" / "Sign in". Footer: "LLMs can make mistakes. Check important info." dan "Powered by PulseGrid Collective - The world's top Open-Source Decentralized AI Compute Platform." TIDAK ada cookie banner di /chat.
- 404 — H1: "Page Not Found": "The page you requested does not exist, may have moved, or is no longer available. Use one of the links below to get back to the main product surfaces." Tombol: "Go home", "Browse models", "Read docs", "Contact support".

### 7.13 Footer (semua halaman situs utama)

- Kolom "Features": PulseGrid Collective Chat, fictio, API, Models, Documentation.
- Kolom "Product": Pricing, Custom PulseGrid Collective, Integrations, Agents, OpenClaw, TEE (/tee), Status (https://pulsegridcollective.example).
- Kolom "Company": Team, Sales.
- Kolom "Legal": Privacy, Terms, DPA, "Do Not Sell or Share My Personal Information", "Legal contact", "Report vulnerability".
- Kolom "Connect": "Get support", "Contact us", Community, X, GitHub, "Hugging Face", Discord, LinkedIn, YouTube.
- Baris bawah: "©2026 PulseGrid Collective Global Corp" dan "Built by PulseGrid Collective".
- TIDAK ada alamat pos, nomor telepon, atau alamat email di footer.

## 8. KOMPONEN & INTERAKSI

- Dropdown header (Product / Resources / Company) terbuka saat klik.
- Accordion FAQ di Pricing: item membuka/menutup saat klik; 4 jawaban dibaca, 4 tidak dibuka.
- Toggle grid/list + kontrol sort ("Sort PulseGrid Collective", Newest) di halaman Models dan di section "PulseGrid Collective EXPLORE" homepage.
- Badge "Hot"/"Cold" pada kartu model.
- Toggle mata uang "USD"/"TAO" di Pricing mengganti tampilan tabel (mode TAO menampilkan τ; nilai τ hanya tercatat untuk gemma).
- Preset estimator di Pricing (satu preset terpilih default: "30-min roleplay …").
- Tombol "Copy" pada contoh kode "HOW TO USE" (tidak diklik saat observasi).
- Tombol "Search" ("Ctrl K") membuka dialog pencarian (tidak dibuka saat observasi).
- Picker interaktif halaman Agents (default terisi; hasil lain tidak diuji).
- Tombol contoh "Image"/"Video"/"Speech"/"Music" di homepage (tidak diklik).
- Kartu "Purpose-built for AI Developers" / "Designed to be flexible, but fast" / "Decentralized, Open-source Infrastructure" (tidak diklik; isi kartu tidak tercatat).
- Cookie banner "COOKIE PREFERENCES" + "Reject"/"Accept" (Accept mint-green) di semua halaman situs utama, TIDAK ada di /chat. Teks verbatim: "We use cookies to improve your experience, measure site usage, and—when you accept—for advertising and remarketing with Google. Privacy Policy" (link); "Essential sign-in cookies remain available, and you can change this choice later in profile settings."
- Widget support tombol melingkar "?" kanan bawah; panel berisi "Welcome to PulseGrid Collective Site", "Hey there!", "How can we help? We're here for you!", "Knowledge Base" + kotak "Search articles" + tombol "Search", "Most Read Articles": "Lost Fingerprint", "Common Error Codes & Meanings", "pulsegridcollective.example Overview", "How to Deploy a Private Chute", "Model Execution Error Types", tombol "View Articles", "Tickets" — "Need help? Reach out to our support team by submitting a ticket." + tombol "Submit Ticket", "Accessibility", "Modules Menu". Panel tidak terlihat terbuka di screenshot — replika sebagai tombol yang membuka panel.
- Composer /chat DINONAKTIFKAN sampai sign-in (textbox, "Attach file", "Send message" disabled).
- Gambar hero "Rotating cube preview"; glow gradien hijau/ungu lembut di belakang hero dan heading section; grafis hero Agents (lingkaran konsentris + ikon robot, "Any agent → PulseGrid Collective", "19 TEE MODELS · OPENAI-COMPATIBLE"); kartu bergaya terminal di hero Pricing.
- TIDAK ada loader. TIDAK ada elemen `<video>`. TIDAK ada marquee/carousel/counter animasi/headline kata berputar/animasi scroll-triggered yang teramati jelas. Efek hover tidak diuji secara sistematis.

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

Terdokumentasi: 12 gerakan. Belum teramati: 14 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Pricing / Models / Agents / TEE / Custom PulseGrid Collective / Integrations / Docs / Chat / Team / News / Contact / Sales-contact / Help / Community / 404.
- **Pricing toggle mata uang:** klik "TAO" → tabel menampilkan τ (nilai τ hanya tercatat untuk gemma). Klik "$" kembali → tabel menampilkan "$".
- **FAQ Pricing:** klik pertanyaan → jawaban terbuka; klik lagi → tertutup.
- **Form sales-contact (satu-satunya form situs):** field "Full Name *" (placeholder "Jane Doe", required), "Email Address *" (placeholder "hello@pulsegridcollective.example", required), "Company" (placeholder "Acme AI"), "Subject", "Message *" (required), tombol "Send Message". Catatan samping: "What happens next" — "We review new enterprise requests daily and usually reply within one business day with pricing, architecture, or procurement guidance."; "Good fits for this form" — "Dedicated or reserved capacity, regulated workloads, onboarding help, invoice-based purchasing, or support for multi-team deployments."; "Need immediate help?" — "For product support or quick technical questions, use the public support channels instead of the sal…" + "Create a support ticket". TIDAK ada yang diketik/dikirim — form replika tidak mengirim ke mana pun.
- **Chat:** composer disabled sampai sign-in; tidak ada pesan yang dikirim.
- **Dropdown header:** klik "Product"/"Resources"/"Company" → menu terbuka; klik item → pindah halaman.
- **Models:** filter TYPE / PRICE RANGE / TEMPERATURE, toggle grid/list, sort, "Show all models" (perilaku filter tidak diuji live — lihat §12).

## 10. RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998).
- Layout mobile/tablet tidak terverifikasi — tulis "tidak tercatat", jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader.
- TIDAK ada elemen `<video>`, video player, autoplay, atau durasi video.
- TIDAK ada matriks plan bulanan/tahunan dan TIDAK ada toggle bulanan/tahunan di Pricing.
- TIDAK ada free plan dan TIDAK ada free trial.
- TIDAK ada halaman /about sendiri (redirect ke /team) dan TIDAK ada halaman /blog sendiri (redirect ke /news).
- TIDAK ada halaman careers (404) dan TIDAK ada link "Careers" di header/footer.
- TIDAK ada form di /contact (satu-satunya form ada di /sales-contact).
- TIDAK ada cookie banner di /chat.
- TIDAK ada alamat pos, nomor telepon, atau alamat email di footer.
- TIDAK ada sejarah perusahaan, pernyataan misi, atau alamat kantor di /team.
- TIDAK ada marquee, carousel, counter animasi, headline kata berputar, atau animasi scroll-triggered yang teramati jelas.
- TIDAK ada gaji di halaman mana pun.
- TIDAK ada statistik "99.99%" di homepage.

## 12. YANG BELUM PASTI

- Layout mobile/responsif (hanya desktop yang diamati).
- Apa pun di balik sign-in — /app, /auth/signup, pembuatan API key, billing/top-up di app, routing model tersimpan.
- Isi dialog Search (Ctrl K); halaman model individual dan artikel blog individual; sub-halaman Docs.
- Isi lengkap 4 jawaban FAQ Pricing yang tidak dibuka: "How much do specific models cost?", "What is a Private Chute and when would I want one?", "How is the deployment fee for a Private Chute calculated?", "Do you offer volume discounts?"
- Isi kartu expandable homepage "Purpose-built for AI Developers" / "Designed to be flexible, but fast" / "Decentralized, Open-source Infrastructure" (tidak diklik).
- Isi lengkap contoh kode TypeScript "HOW TO USE" (hanya model "moonshotai/Kimi-K2.6-TEE" dan tombol "Copy" yang tercatat).
- Tombol contoh Image/Video/Speech/Music di homepage (tidak diklik); kontrol "Custom amount" di estimator; hasil picker Agents di luar default yang ditampilkan.
- URL tujuan link sosial footer (X, GitHub, Hugging Face, Discord, LinkedIn, YouTube) dan item menu header "Statistics", "Utilization", "Report vulnerability", dan "OpenClaw".
- Situs eksternal fictio.ai, pulsegridcollective.example, Discord/GitHub/X, dan API pulsegridcollective.example (hanya URL seperti tertulis di halaman yang dicatat).
- Apakah angka token/instance di hero pricing ("12,847 tokens · $0.0033 charged · 65 live instances") berubah live.
- Halaman "Do Not Sell or Share My Personal Information", Privacy, Terms, DPA, dan Legal contact (ter-link tapi tidak dibuka).
- "Common questions" di halaman Agents — isi pertanyaan tidak tercatat.
- Context window baris Qwen 3.5 (Qwen/Qwen3.5-397B-A17B-TEE) di tabel Pricing: laporan mengelompokkan "Qwen 27B/3.5/3.6" ke 262K — ditulis 262K mengikuti pengelompokan itu.
- DISCREPANCY (tulis apa adanya, jangan diselesaikan):
  - Input DeepSeek V4.1 Flash "$0.20" di homepage tapi "$0.195" di Pricing/Agents.
  - Input Qwen3.8-27B "$0.04" di halaman Models tapi "$0.039" di Pricing/Agents.
  - Cached Qwen3.8 27B TEE "$0.00306" di homepage vs "$0.0039" di tabel Pricing (Qwen3.8-27B).
  - Hitungan model: "31 public models" vs "24 of 28 models" di /models; "19 models verified Nov 26, 2026" di /agents dan /tee.
  - Context window Agents vs Pricing: gemma 128K (Agents) vs 131K (Pricing); DeepSeek-V3.2 128K (Agents) vs 131K (Pricing); GLM-5.1 198K (Agents) vs 203K (Pricing); Qwen 27B/3.5/3.6 256K (Agents) vs 262K (Pricing); Kimi-K2.7-Code input "$0.832" (Agents) vs "$0.83" (Pricing).
- Durasi loader, durasi animasi, atau durasi video apa pun (tidak ada yang teramati).
