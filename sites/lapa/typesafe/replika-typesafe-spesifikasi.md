# Spesifikasi Replika — RelayFlow 67 (#114)

- URL situs: https://relayflow67.example
- JENIS SITUS: Company profile / landing page lab AI (banyak halaman)
- Tanggal observasi: Kamis, 26 November 2026, 11:42–11:50 +03 (08:42–08:50 UTC), desktop live
- Sumber: ~/workspace/replika-website-270/inspeksi-visual-batch23-2026-11-26.md, section "## RelayFlow 67"
- Catatan: hex adalah perkiraan visual, bukan nilai dari stylesheet.
- Proyek: 2145 template, batch 23, situs #114.

## 1. IDENTITAS

- Nama situs: RelayFlow 67
- URL: https://relayflow67.example
- Jenis situs: Company profile / landing page lab AI — banyak halaman (homepage + Enterprise, Blog/Thoughts, Contact, Manifesto, Team, Docs Models di subdomain, Careers redirect eksternal ke Ashby).
- Judul halaman homepage: "Home - RelayFlow 67"
- Tagline / positioning: "The First (Public) System One Model; Jev Gives AI The Properties Of Code". Produk utama: Jev, model System One.
- Bahasa: Inggris. Tidak ada mode gelap/terang yang teramati di situs utama; Docs (Mintlify) bertema gelap.

## 2. PETA SITUS

Banyak halaman. Hierarki:

- Homepage — https://relayflow67.example (halaman utama yang ditiru dulu)
- Enterprise — https://relayflow67.example (dari header "Enterprise")
- Thoughts / Blog — https://relayflow67.example (H1 "Thoughts"; label nav "Thoughts" menaut ke ./blog)
- Company (dropdown header) — hanya dua item:
  - Manifesto — https://relayflow67.example
  - Our Team — https://relayflow67.example
- Docs — https://relayflow67.example (eksternal subdomain, Mintlify tema gelap)
  - Models — https://relayflow67.example (tujuan redirect /pricing)
- API RelayFlow 67 — https://relayflow67.example (dengan ↗; tidak dibuka / tidak di-sign-in — tidak terverifikasi)
- Contact Us — https://relayflow67.example
- Careers — https://relayflow67.example — redirect keluar situs ke https://relayflow67.example ("RelayFlow 67 Jobs")
- /pricing — TIDAK tetap di relayflow67.example: redirect ke https://relayflow67.example
- /about — 404 (halaman Framer: "Page not found" / "This page doesn't exist or has moved.", "Back to home")
- /thoughts — 404 (halaman Framer yang sama; route benar untuk "Thoughts" adalah /blog)
- Halaman di balik login / sign-in: "Create Account" / "API RelayFlow 67" — tidak dibuka, isinya tidak terverifikasi.
- Halaman legal ter-link di footer (Terms of Use, Privacy Policy, Acceptable Use Policy, Accessibility) — ter-link tapi tidak dibuka, isinya tidak tercatat.

## 3. PALET WARNA

Perkiraan visual (hex adalah perkiraan visual):

- Latar utama putih: #FFFFFF — latar homepage, loader, dan sebagian besar halaman.
- Teks utama hitam / nyaris hitam: #111111 — heading, teks isi, outline kotak loader.
- Teks sekunder abu-abu: #666666 (perkiraan) — teks kecil / caption.
- Aksen pink: #FF5C8A (perkiraan) — bidang titik-titik pink di visual hero.
- Hitam pekat: #000000 — bar banner cookie di tengah-bawah, tombol gelap.
- Garis / border abu-abu muda: #E5E5E5 (perkiraan) — pemisah tabel dan kartu.
- Docs Models (Mintlify): tema gelap — latar gelap, teks terang (nilai hex tidak tercatat).

## 4. TIPOGRAFI

- Font display / heading: sans-serif grotesque, berat medium–bold (teramati), huruf besar/kecil campuran; H1 homepage dua baris dengan titik koma: "The First (Public) System One Model; Jev Gives AI The Properties Of Code".
- Font isi: sans-serif, regular, rata kiri.
- Font mono: monospace untuk persentase loader ("0%", "98%") dan teks kecil "RelayFlow 67 Version 0.01 ©2026. All rights reserved. Made in SF. With Love. TS.AI.0S1".
- Ukuran relatif: H1 paling besar; judul section besar; label/eyebrow kecil; teks tabel kecil.
- Alignment: sebagian besar rata kiri; hero dan beberapa section rata kiri (bukan tengah).
- Berat font: jangan dibuat extra-bold — medium (teramati) untuk heading.

## 5. LAYOUT UMUM

- Container dengan padding sisi; konten tidak full-bleed kecuali visual hero bidang titik-titik dan logo besar "RelayFlow 67" di penutup.
- Jarak antar-section besar; section dipisah spasi putih, bukan garis tebal.
- Radius sudut: kecil / nyaris 0 pada kartu dan tombol (teramati); tombol berbentuk pill/rounded kecil pada "Join Discord" / "Create Account" — tidak tercatat persis, jangan ditebak berlebihan.
- Bayangan: minimal; jendela mengambang hero tampak mengambang di atas bidang titik-titik.
- Tabel: tabel Jev.Cost dan tabel Hallucinations dengan header kolom dan garis pemisah tipis.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://relayflow67.example)

1. Loader (overlay putih, lihat §8A baris 1)
2. Header/nav: logo "RelayFlow 67"; "Enterprise", "Thoughts", "Company" (dropdown: "Manifesto", "Our Team"), "Docs", "API RelayFlow 67" (↗), "Contact Us"
3. Banner pengumuman: "Oct 9, 2026 • RelayFlow 67 News We raised a really big Series A led by a16z 🤑 View announcement" (jumlah Series A tidak tercatat)
4. Hero: eyebrow "Introducing Jev … Intelligence beyond chat"; "Watch Our Launch Video"; H1 "The First (Public) System One Model; Jev Gives AI The Properties Of Code"; tombol "Join Discord" dan "Create Account"; visual hero bidang titik-titik pink dengan jendela mengambang ("LM", "RLHF", "RLCD", "RLVR", "Clock Tool 1.1", "Thursday, Nov 26, 2026" + jam live berdetak, "Glider 1.1", "Game of Life", panel "Jev [RelayFlow 67] 193.6x $0.39"); tulisan kecil "RelayFlow 67 Version 0.01 ©2026. All rights reserved. Made in SF. With Love. TS.AI.0S1"
5. "We Took The Opposite Research Direction" — "Not Chat", "A New Model", "Decisions, Not Strings", "Calibrated Confidence", "More Like Code"
6. "193.6x Faster, 444.6x Cheaper." — "*Based On Workflows For System One Tasks", link "(Proof)", "Watch the real video", "Built For Automation"; perbandingan biaya/waktu: "Cost $0.000081 / Completed in 0.114s" (RelayFlow 67) vs "Cost $0.013880 / Completed in 8.566s" (LLMs)
7. "Jev's Intelligence Per Dollar Is Literally Off The Charts." — chart "Workflow Intelligence vs. Cost", caption "Jev is the lowest-cost model shown, at roughly 68% accuracy."
8. "Machine-Native Intelligence" / tabel "Hallucinations"
9. "Zero Hallucinations"
10. Tabel "Jev.Cost"
11. "$42 Per Billion input tokens." / "238x Lower input price than Claude Fable 5.1"
12. "Come Build With Us" — "Open Roles"
13. "TypeSafeAI Blog" (3 post)
14. FAQ "We Give A FAQ" (10 pertanyaan, hanya yang pertama terbuka default)
15. Logo "RelayFlow 67" besar
16. Footer: "RelayFlow 67 © 2026", "Contact", "Terms of Use", "Privacy Policy", "Acceptable Use Policy", "Accessibility", "LinkedIn", "X"
17. Banner cookie bar hitam tengah-bawah di setiap halaman relayflow67.example (lihat §8)

### 6.2 Enterprise (https://relayflow67.example)

1. Loader yang sama
2. Header yang sama
3. H1 "Put Jev To Work" / "Jev For Enterprise"; "Jev makes typed decisions for your software. Classify, score, and route quickly, at low cost. Talk to sales to get started."; tombol "Contact Us"
4. "Case Studies" / "Replace Your Expensive LLMs" — Jack & Jill, MotherDuck, Sardine
5. "Your Data" — SOC2 Type II, ZDR Zero Retention, No Training On Your Inputs
6. "For Teams And High Volume" — Capacity / Higher Rate Limits, "Talk To Sales"
7. FAQ "We Give A FAQ" (7 pertanyaan; hanya pertanyaan biaya yang dibuka)
8. Penutup "Let's Talk Business" — tombol "Enterprise", "Partnerships", "Individual Builders", "Support center"
9. Footer yang sama + banner cookie

### 6.3 Blog / Thoughts (https://relayflow67.example)

1. Loader yang sama
2. Header yang sama
3. H1 "Thoughts"; filter "All", "Media"
4. Daftar 8 entri (lihat §7.3)
5. Footer yang sama + banner cookie

### 6.4 Contact (https://relayflow67.example)

1. Loader yang sama
2. Header yang sama
3. H1 "How Can We Help?"; 3 tombol besar "Enterprise", "Partnerships", "Individual Builders"; link "Support center"
4. Area bawah: iframe / Unicorn Studio scene (isinya tidak terekspos di teks halaman)
5. Footer yang sama + banner cookie

### 6.5 Manifesto (https://relayflow67.example)

1. Header yang sama (loader tidak tercatat khusus untuk halaman ini — tidak tercatat)
2. H1 "Composable AI: Build Prod, Not God"
3. "Our Mission"; "We Already Have General Intelligence"; "Beyond Horseless Carriages"; "Safe Emergence"; "A New Shape Of Intelligence" (Step One, Step Two, Step Three); penutup "We're Building Prod, Not God."
4. Footer yang sama + banner cookie

### 6.6 Team (https://relayflow67.example)

1. Header yang sama
2. H1 "Build Prod, Not God", "Open Roles"
3. "Founders" — CEO Diogo Almeida, COO Sasha Sheng, CTO Erik Gafni
4. "Culture"
5. "Values" (6 nilai)
6. Footer yang sama + banner cookie

### 6.7 Docs Models (https://relayflow67.example Mintlify tema gelap)

1. Tanpa preloader; tanpa banner cookie
2. H1 "Models": "Jev is RelayFlow 67's flagship model and the first System One model. Every model on this page is served by the same endpoint, POST /v1/systemone."
3. Tabel Jev 1.14 vs Jev 1.13
4. "Jev 1.14 is the newest Jev release, available from October 14, 2026."
5. Sidebar Docs: "Models", "Agent skill", "Legal", "Model jaggedness", "Changelog", "POST System One", "GET List models", "Errors", "Client SDKs", "Python SDK", "JavaScript SDK"

### 6.8 404 (https://relayflow67.example dan /thoughts)

- Halaman Framer: "Page not found" / "This page doesn't exist or has moved.", tombol/link "Back to home".

### 6.9 Careers (redirect eksternal)

- https://relayflow67.example redirect ke https://relayflow67.example ("RelayFlow 67 Jobs"); hero "Careers at RelayFlow 67" / "Join us" / "We're an AI lab building intelligence beyond chat: AI designed to work inside software and power real-world automation" / "San Francisco office · In person" / "Open positions 20". Semua role San Francisco Office, Full-time, On-site kecuali 1 kontrak. Tidak ada gaji.

## 7. PER SECTION

### 7.1 Homepage — hero dan arah riset

- Eyebrow: "Introducing Jev … Intelligence beyond chat"
- "Watch Our Launch Video" — tidak diputar; tujuan tidak tercatat.
- H1: "The First (Public) System One Model; Jev Gives AI The Properties Of Code"
- Tombol: "Join Discord", "Create Account" (tujuan / isi di baliknya tidak terverifikasi).
- Visual hero: bidang titik-titik pink dengan jendela mengambang berlabel "LM", "RLHF", "RLCD", "RLVR", "Clock Tool 1.1", "Thursday, Nov 26, 2026" dan jam live berdetak (terlihat mis. 11:44:34, 11:50:21), "Glider 1.1", "Game of Life", panel kecil "Jev [RelayFlow 67] 193.6x $0.39".
- Tulisan kecil di bawah hero: "RelayFlow 67 Version 0.01 ©2026. All rights reserved. Made in SF. With Love. TS.AI.0S1"
- "We Took The Opposite Research Direction":
  - "Not Chat" — teks isi tidak tercatat lengkap.
  - "A New Model" — teks isi tidak tercatat lengkap.
  - "Decisions, Not Strings" — "Typed outputs that software can act on."
  - "Calibrated Confidence" — "Every decision includes an estimate of how confident the model is."
  - "More Like Code" — "Reliable, fast, and type-safe."

### 7.2 Homepage — kecepatan, biaya, chart, halusinasi

- "193.6x Faster, 444.6x Cheaper."
- "*Based On Workflows For System One Tasks"
- Link "(Proof)"; "Watch the real video" — tidak diputar; "Built For Automation".
- Perbandingan: "Cost $0.000081 / Completed in 0.114s" (RelayFlow 67) vs "Cost $0.013880 / Completed in 8.566s" (LLMs).
- "Jev's Intelligence Per Dollar Is Literally Off The Charts."
- Chart: "Workflow Intelligence vs. Cost"; caption: "Jev is the lowest-cost model shown, at roughly 68% accuracy."
- "Machine-Native Intelligence" / tabel "Hallucinations" (tingkat error structured-output / tool-call; bukan uang):

| Model | Kolom 1 | Kolom 2 |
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

- Catatan: 0.00% Jev dideskripsikan sebagai jaminan skema, bukan tingkat error yang teramati.
- "Zero Hallucinations"

### 7.3 Homepage — tabel Jev.Cost, harga, blog, FAQ

- Tabel "Jev.Cost" — membandingkan 9 model (kolom Input / Output per juta token):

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

- Header tabel situs berbunyi "Input and output prices per million tokens in US dollars" — frasa situs itu sendiri; di BUILD tulis "$" saja (penanganan kelas-Kontu; kata "USD" TIDAK boleh muncul di build).
- "$42 Per Billion input tokens."
- "238x Lower input price than Claude Fable 5.1"
- "Come Build With Us" — "Open Roles" (menaut ke Ashby eksternal).
- "TypeSafeAI Blog" (3 post — tiga post yang tampil di homepage tidak dicatat terpisah; replika memakai 3 entri pertama dari daftar blog di bawah).
- FAQ "We Give A FAQ" (10 pertanyaan, hanya yang pertama terbuka default):
  - Q1: "What Are System One Models? What Is Jev?" — "System One Models are a new class of AI model built for decisions inside software. Jev is RelayFlow 67's …" (jawaban terpotong di tampilan; kelanjutannya tidak tercatat).
  - Q2–Q10: pertanyaan dan jawaban tidak tercatat (tertutup, tidak dibuka).
- Logo "RelayFlow 67" besar di penutup.
- Footer: "RelayFlow 67 © 2026", "Contact", "Terms of Use", "Privacy Policy", "Acceptable Use Policy", "Accessibility", "LinkedIn", "X". Tidak ada alamat email, nomor telepon, atau alamat pos di footer.

### 7.4 Blog — 8 entri

Filter: "All", "Media". Tanggal post tidak tercatat (tidak ada tanggal yang ditampilkan di tampilan daftar).

1. "Jev: For The Builders AND Dreamers" (./blog/jev-1-14) — "TL;DR: We're releasing an improved Jev 1.14.0 along with experimental features for our dreamers: images, a new type, and longer context. Enter the danger zone at your own risk. 🔥"
2. "Don't Call It A Decision Model" (./blog/dont-call-it-a-decision-model) — "Jev makes judgments, code makes decisions."
3. "RelayFlow 67 A Raises Series AI" (./blog/series-ai) — "TL;DR raised a lot of money, and we're going to make sure it shows up as benefits to y'all 🫶" (judul tertulis persis seperti teramati, termasuk "RelayFlow 67 A Raises Series AI").
4. "Introducing System One Models & Jev" (./blog/introducing-system-one-models-and-jev) — "After two years in stealth, we're excited to finally introduce a new intelligence primitive for software."
5. "Lies, Damned Lies, And Benchmarks" (./blog/antibenchmaxxing) — ringkasan tidak tercatat.
6. "The Bitterest Lesson" (./blog/bitterest-lesson) — ringkasan tidak tercatat.
7. "AI: Too Good To Be True, Too Bad To Be Useful | RelayFlow 67" (./blog/ai-too-good-to-be-true-too-bad-to-be-useful, Media) — ringkasan tidak tercatat.
8. "Diogo Almeida - Founders You Should Know" (./blog/diogo-almeida-founders-you-should-know, Media) — ringkasan tidak tercatat.

### 7.5 Enterprise

- H1: "Put Jev To Work" / "Jev For Enterprise"
- "Jev makes typed decisions for your software. Classify, score, and route quickly, at low cost. Talk to sales to get started."
- Tombol: "Contact Us"
- "Case Studies" / "Replace Your Expensive LLMs":
  - "Jack & Jill Case Study 50% faster and 88% cheaper resume scoring Read Case Study"
  - "MotherDuck Case Study Text classification in SQL at 98.7% lower cost Read Case Study"
  - "Sardine Case Study 90% cheaper & 50% more accurate fraud analysis Read Case Study"
  - Isi halaman case study individual tidak dibuka — tidak tercatat.
- "Your Data":
  - "SOC2 / Soc2 Type II — Visit our Trust Center to request access to the SOC 2 Type II report." (link "Trust Center")
  - "ZDR / Zero Retention — Zero data retention is available for enterprise customers."
  - "Prompts *** ***** / No Training On Your Inputs — We don't use your prompts or other inputs to train or fine-tune models."
- "For Teams And High Volume": "Capacity / Higher Rate Limits — Need more throughput? Tell us how much you plan to run.", "Talk To Sales"
- Harga Enterprise: "Custom. Talk to sales."
- FAQ "We Give A FAQ" (7 pertanyaan; hanya pertanyaan biaya yang dibuka):
  - Pertanyaan biaya (teks pertanyaan persis tidak tercatat) — jawaban: "Jev costs $0.042 per million input tokens. Output tokens are free."
  - Pertanyaan pertama yang jawabannya terlihat di teks halaman: "No. We don't use your prompts or other inputs to train or fine-tune models." (teks pertanyaan persis tidak tercatat)
  - 5 pertanyaan lainnya: pertanyaan dan jawaban tidak tercatat.
- Penutup: "Let's Talk Business" — tombol "Enterprise", "Partnerships", "Individual Builders", "Support center".

### 7.6 Contact

- H1: "How Can We Help?"
- 3 tombol besar: "Enterprise", "Partnerships", "Individual Builders" — tidak diklik; apa yang dibukanya tidak terverifikasi.
- Link: "Support center" — tidak diklik.
- Tidak ada field form kontak, alamat email, atau nomor telepon yang terlihat tanpa mengklik tombol-tombol itu.
- Area bawah: iframe / Unicorn Studio scene; isinya tidak terekspos di teks halaman.
- Form TIDAK terverifikasi — catat jujur: apakah form ada tidak tercatat.

### 7.7 Docs Models

- H1 "Models": "Jev is RelayFlow 67's flagship model and the first System One model. Every model on this page is served by the same endpoint, POST /v1/systemone."
- Tabel Jev 1.14 vs Jev 1.13:

| | Jev 1.14 | Jev 1.13 |
|---|---|---|
| Model ID | jev-1.14.0 | jev-1.13.0 |
| Price (per Btok / per Mtok) | $42 / $0.042 | $42 / $0.042 |
| Context length | 64k per-request / 32k per-question | 64k per-request / 32k per-question |
| Input | Text, images | Text, images |
| Question types | Choice, Score, Noul, Box | Choice, Score, Noul |

- "You pay per input token. Output tokens are free."
- "Jev 1.14 is the newest Jev release, available from October 14, 2026."
- Sidebar Docs: "Models", "Agent skill", "Legal", "Model jaggedness", "Changelog", "POST System One", "GET List models", "Errors", "Client SDKs", "Python SDK", "JavaScript SDK".
- Halaman Docs selain Models tidak dibuka — tidak tercatat.

### 7.8 Manifesto

- H1: "Composable AI: Build Prod, Not God"
- "Our Mission" — "Our mission is to pave the shortest path to an AI-based economic revolution² by making intelligence composable to catalyze a Cambrian explosion³ of intelligent software."
- "We Already Have General Intelligence"
- "Beyond Horseless Carriages" (contoh 1903 Ford Automobile)
- "Safe Emergence"
- "A New Shape Of Intelligence" — Step One "Ship the shape of machine-native composable AI⁷ with the highest possible intelligence-per-dollar.", Step Two "Make our AI reliable enough to transform the economy via real automation.", Step Three "Empower the world with higher-level intelligence abstractions…"
- Penutup: "We're Building Prod, Not God."
- Footnote appendix mencakup "global TFP growth reaching 3% within five years and holding at that level for ten".
- Isi paragraf lengkap tidak tercatat verbatim di luar kutipan di atas — jangan dikarang.

### 7.9 Team

- H1: "Build Prod, Not God", "Open Roles"
- Founders:
  - CEO Diogo Almeida — "Diogo co-invented RLHF and InstructGPT, the methods that led to ChatGPT and GPT-4. Previously, he was at Google Brain." Fun fact: "🎮 Made it to the top 30 in League of Legends in NA and top 2 in Hearthstone"
  - COO Sasha Sheng — "Sasha is an ex-research engineer from Meta/FAIR…" (lengkapnya tidak tercatat). Fun fact: "☕ Won 7 hackathons in 2023…"
  - CTO Erik Gafni — "Erik is a repeat founder (Ravel, multi-modal AI for DNA sequencing), an early employee at two unicorns (Invitae and Freenome)…" (lengkapnya tidak tercatat). Fun fact: "♟️ Placed 44th at US Chess Nationals in elementary school"
- Culture: "We're a close-knit, flat team from OpenAI, Google Brain, Meta/FAIR, Stripe, Airbnb, Plaid, Docker, and more… Our team works in-person five days a week in our San Francisco office near the Embarcadero station. We offer competitive salaries, equity, and benefits, as well as lunch and dinner." (tanpa angka)
- Values (6 nilai): "Positive-Sum Games With Long-Term People", "Thinking In Bets", "First Principles", "Prioritize Learning", "Passion", "A Working Environment Built For Human Beings".

### 7.10 Careers (Ashby, eksternal)

- "RelayFlow 67 Jobs"; hero "Careers at RelayFlow 67" / "Join us" / "We're an AI lab building intelligence beyond chat: AI designed to work inside software and power real-world automation" / "San Francisco office · In person" / "Open positions 20".
- 20 role, semua San Francisco Office, Full-time, On-site kecuali 1 kontrak:
  - Business Operations: "Founding Legal", "Operations Generalist", "Recruiter", "Create your own role — Generalist"
  - Design: "Enterprise Product Designer", "Visual Designer"
  - Engineering: "RelayFlow 67 Engineer (Full-Stack)", "Data Demons", "Data Platform Engineer", "Forward Deployed Engineer", "Model Capabilities Engineer", "Platform & Infra Engineer", "Safety Jevroni (Contract, 6 weeks)", "Software Engineer Generalist"
  - GTM: "Community Manager", "Developer Advocate", "Developer Educator", "Founding Account Executive", "GTM Generalist"
  - Product: "Founding Product Manager"
- Tidak ada angka gaji yang ditampilkan — tidak tercatat.

### 7.11 Harga — ringkasan

- TIDAK ada halaman pricing khusus. /pricing redirect ke https://relayflow67.example
- Harga HANYA per token: Jev 1.14 dan Jev 1.13 "$42 / $0.042" per Btok / per Mtok. "You pay per input token. Output tokens are free."
- Enterprise: "Custom. Talk to sales."
- FAQ Enterprise: "Jev costs $0.042 per million input tokens. Output tokens are free."
- Harga bulanan/tahunan, free plan, trial: tidak tercatat / tidak ditemukan — jangan disimpulkan.
- Jumlah Series A: tidak tercatat.

## §8A — Tabel Gerakan Animasi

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

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 11 gerakan/elemen.

## 8. KOMPONEN & INTERAKSI

- Loader/preloader: YA di situs utama (relayflow67.example) — overlay putih penuh layar, kotak kecil beroutline hitam di tengah berisi logo kubus dan persentase monospace ("0%" bertahan >40 detik, lalu "98%", total teramati kira-kira 60–90 detik; durasi persis tidak tercatat). Loader yang sama muncul di /enterprise, /blog, /contact. Docs dan Ashby TIDAK punya preloader.
- Header: logo "RelayFlow 67"; "Enterprise", "Thoughts", "Company" (dropdown: hanya "Manifesto" dan "Our Team"), "Docs", "API RelayFlow 67" (↗), "Contact Us".
- Banner pengumuman: "Oct 9, 2026 • RelayFlow 67 News We raised a really big Series A led by a16z 🤑 View announcement".
- Accordion FAQ: homepage item pertama terbuka default; Enterprise item biaya dibuka saat diklik.
- Filter blog: "All", "Media" — perilaku klik tidak terverifikasi.
- Tombol Contact: "Enterprise", "Partnerships", "Individual Builders" + "Support center" — tidak diklik.
- Cookie banner: bar hitam tengah-bawah di setiap halaman relayflow67.example: "With your permission, we use cookies to track usage behavior for improving our applications. Privacy Policy" + "▶ Cookie details" + tombol "Reject" dan "Accept" — tidak diklik. Halaman Docs TIDAK menampilkan banner cookie.
- Tidak ada elemen video di halaman mana pun; "Watch Our Launch Video" dan "Watch the real video" tidak diputar.
- Iframe "Unicorn Studio Scene" adalah scene animasi, bukan video.
- Tidak ada marquee, carousel, kata berputar, atau animated counter yang teridentifikasi.

## 9. ALUR

- Tidak ada alur form / keranjang / checkout yang terverifikasi di situs utama.
- Contact: klik tombol "Enterprise" / "Partnerships" / "Individual Builders" (tidak diklik) — alur setelah klik tidak tercatat; form TIDAK terverifikasi.
- Enterprise: "Contact Us" / "Talk To Sales" — tujuan/alur tidak tercatat.
- "Create Account" / "API RelayFlow 67" / "Join Discord" — di balik sign-in / eksternal; tidak dibuka.
- /pricing → redirect ke Docs Models (bukan alur checkout).
- Careers → redirect eksternal ke Ashby; daftar role terlihat, detail/aplikasi tidak dibuka.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet belum terverifikasi — tidak tercatat, jangan ditebak.

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing khusus; tidak ada matriks harga bulanan/tahunan, toggle bulanan/tahunan, free plan, atau trial.
- Tidak ada halaman About (/about 404); tidak ada halaman /thoughts (/thoughts 404).
- Tidak ada elemen video di halaman mana pun.
- Tidak ada marquee, carousel, kata berputar, atau animated counter.
- Tidak ada alamat email, nomor telepon, atau alamat pos di footer homepage.
- Tidak ada gaji di daftar Careers.
- Tidak ada form kontak yang terlihat tanpa mengklik tombol Contact.
- Tidak ada banner cookie di halaman Docs.
- Tidak ada preloader di Docs dan Ashby.

## 12. YANG BELUM PASTI

- Durasi persis preloader (total teramati kira-kira 60–90 detik; durasi persis tidak tercatat) dan durasi semua animasi.
- Jumlah Series A yang diraih (tidak tercatat).
- Jawaban FAQ homepage Q2–Q10 dan FAQ Enterprise selain pertanyaan biaya dan jawaban pertama; teks pertanyaan persis untuk kedua jawaban Enterprise yang tercatat.
- Tanggal post blog (tidak ada tanggal di tampilan daftar).
- Tiga post yang tampil di section "TypeSafeAI Blog" homepage (tidak dicatat terpisah).
- Isi lengkap paragraf "Not Chat" / "A New Model", Manifesto, dan bio founders (hanya kutipan yang tercatat di §7).
- Form Contact/Enterprise dan apa yang dibuka tombol "Enterprise / Partnerships / Individual Builders".
- Apa pun di balik sign-in / "Create Account" / "API RelayFlow 67".
- Post blog individual, halaman case study, halaman Docs selain Models, dan halaman legal — ter-link tapi tidak dibuka.
- Tujuan "Watch Our Launch Video" / "Watch the real video" dan tujuan link Discord.
- Header tabel situs berbunyi persis "Input and output prices per million tokens in US dollars" — frasa situs itu sendiri; di build, harga tetap ditulis dengan "$" saja (penanganan kelas-Kontu: kata "USD" tidak ditulis sebagai kode mata uang di build).
- Layout mobile/tablet.
