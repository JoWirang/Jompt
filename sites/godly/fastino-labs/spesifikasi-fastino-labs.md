# SPESIFIKASI REPLIKA — VergeCloud Press

- URL: https://vergecloudpress.example
- JENIS SITUS: Landing page AI lab (VergeCloud Press — open weight language & decision models, KITE, KESTREL)
- Tanggal observasi: 27 Nov 2026 (13:53–13:55 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VergeCloud Press
- URL: https://vergecloudpress.example (tidak ada redirect)
- Judul tab homepage: "VergeCloud Press"
- Bahasa: Inggris.
- Jenis: landing page applied research lab — open weight language models dan tools untuk production AI.

## §2. PETA SITUS

- /pricing → 404 SiteKit generik (https://vergecloudpress.example); H1 "Page not found".
- /about → 404 SiteKit generik (https://vergecloudpress.example); H1 "Page not found".
- /blog → LOADED (https://vergecloudpress.example); H1 "Blog".
- /contact → 404 SiteKit generik (https://vergecloudpress.example); H1 "Page not found".
- /careers → 404 SiteKit generik (https://vergecloudpress.example); H1 "Page not found".

## §3. PALET WARNA

- Hero latar hitam; teks putih; aksen oranye (tombol "Get started", kata berputar H1, announcement bar); section bawah latar putih.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 hero besar dengan kata berputar oranye.

## §5. LAYOUT UMUM

- Announcement bar oranye di paling atas dengan badge hitam "NEW": "Meet the new KITE family of decision models. ↗".
- Header bar hitam di bawah announcement: logo "VergeCloud Press" dengan mark seperti bintang di kiri; navigasi "Products ⌄", "Research", "Docs", "Blog"; kanan tombol outline "Log in" dan tombol oranye "Create account".
- Announcement bar dan header tampak sticky/fixed — tetap terlihat di atas di setiap screenshot scroll, termasuk di footer.
- Footer: kolom Products / VergeCloud Press / Connect; blok newsletter "Subscribe to our newsletter"; teks legal "VergeCloud Press Inc. …" dan "2026 VergeCloud Press Inc." / "All rights reserved".
- TIDAK ada loader, cookie dialog, atau pop-up.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero (H1 kata berputar + copy + tombol + statistik)
2. KITE launch ("Meet the new Pareto frontier for decision models")
3. Training Agent (5 langkah)
4. Demo coding-agent / MCP ("~/finance-model")
5. Case study (Nimbus 3.5 Lightning, with Norvale)
6. Models ("Models from our lab")
7. KITE family + leaderboard
8. Demo library ("What will you build?")
9. Latest news
10. Closing CTA ("Inference and post-train open weight models")
11. Footer (kolom + newsletter)

/pricing, /about, /contact, /careers → SATU 404 SiteKit generik identik. /blog: grid 9 post + "Research Papers" + newsletter + footer.

## §7. PER SECTION

### Announcement bar
- Bar oranye di paling atas, badge hitam "NEW", teks "Meet the new KITE family of decision models. ↗".
- Tetap terlihat di atas di setiap screenshot scroll — tampak sticky/fixed.

### Header
- Bar hitam: logo "VergeCloud Press" dengan mark seperti bintang di kiri; navigasi "Products ⌄", "Research", "Docs", "Blog"; kanan tombol outline "Log in" dan tombol oranye "Create account".
- Tetap terlihat di atas di setiap screenshot scroll — tampak sticky/fixed. Isi dropdown "Products" tidak diklik — tidak terverifikasi.

### Hero
- Latar hitam; TIDAK ada foto atau video hero.
- H1 (bentuk): "Building [kata berputar] models at the frontier", dengan kata berputar berwarna oranye. Varian yang terlihat di capture berurutan: "Building decision models at the frontier" (screenshot pertama, "decision" oranye), kosong di posisi kata berputar, dan "op" yang diketik sebagian (diduga awal "open weight"); snapshot page text juga memberi bentuk "open weigh" dan "customiz" (terpotong oleh ekstraksi). Daftar lengkap, urutan, dan timing kata tidak terverifikasi — dibangun H1 "Building decision models at the frontier" (varian capture pertama) + anotasi.
- Copy hero (terlihat penuh): "VergeCloud Press is an applied research lab building open weight language models and tools for production AI."
- Tombol: satu tombol oranye "Get started ↗" (tujuan tidak diklik, tidak terverifikasi).
- Statistik di bawah "COMMUNITY LOVE FOR OUR OPEN MODELS": "55M+" / "Model downloads on ModelHub"; "6.7K+" / "CodeHub stars"; "1.1B+" / "End users". Angka dan label berada di elemen terpisah — dibangun berpasangan.

### KITE launch
- Pill "NOW AVAILABLE"; heading "Meet the new Pareto frontier for decision models"; copy "Five KITE decision models from 0.4B to 27B. All open weight."; tautan/tombol "Explore the KITE models".
- Di belakangnya gambar diam besar foto pegunungan/kabut air warna teal gelap dan abu-abu. TIDAK ada kontrol video atau gerakan yang terlihat — dibangun sebagai panel berlabel (bukan <img>, bukan <video>).

### Training Agent
- Label "TRAINING AGENT"; heading "An autonomous agent for end-to-end post training"; copy "Describe your goal. The VergeCloud Press Training Agent handles research, data preparation, training, and evaluation to deliver your own customized model."; tautan "Learn more →".
- Lima langkah bernomor:
  - "01 Training plan" — "Researches your task and constraints, selects a base model, and proposes a training plan for your approval."
  - "02 Data engine" — "Finds, curates, and generates training data. Builds a separate evaluation set before training begins."
  - "03 Experiment" — "Runs SFT or RL experiments in parallel and uses the results to refine the data and training strategy."
  - "04 Evaluation" — "Compares candidates against the baseline on held-out data, checks for regressions, and selects the strongest checkpoint."
  - "05 Model delivery" — "Delivers the selected checkpoint, training data, and a report explaining the experiments and results."

### Coding-agent / MCP demo
- Label "YOUR CODING AGENT" dan "VergeCloud Press MCP CONNECTED"; mock terminal/chat gelap berjudul "~/finance-model" dan "VergeCloud Press · MCP".
- Prompt: "Use VergeCloud Press MCP to post-train a model for financial reasoning over filings and tables. Beat the base on FinBench and TabBench."
- Balasan: "I'll check the VergeCloud Press catalog and spend, then submit the goal.", "Goal submitted. Two decisions only you can make:", "VergeCloud Press's plan · nothing trains until you approve", "Data engine running…", "Running experiments…", "Evaluating candidates…", skor "FinBench 15.9 → 59.2", "TabBench 19.0 → 56.6", "ConvFinBench 15.0 → 57.3 unseen", "Report saved: training-report.md ↗".
- Caption: "Illustrative session. Scores from the published Nimbus 3.5 Lightning Finance run."

### Case study
- "CASE STUDY"; "Nimbus 3.5 Lightning, with Norvale ↗".
- Statistik: "+43.4" / "FinBench points over base", "<10 h" / "Prompt to two production models", "3B" / "Active parameters, open weights".

### Models
- Label "MODELS"; heading "Models from our lab"; copy "Open-weight language and decision models for structured decisions, information extraction, and domain-specific reasoning. Access models through the VergeCloud Press API or download the weights."; tautan "Explore all models →".
- Item: "01 KITE" — "The thinking decision model: structured choices, confidence scores and reasoning for difficult decisions.", "Decision models"; "02 KESTREL"; "03 Specialist LLMs".

### KITE family and leaderboard
- Label "DECISION MODELS - KITE FAMILY"; heading "KITE"; ukuran "KITE 0.4B", "KITE 0.8B", "KITE 2B", "KITE 9B", "KITE 27B".
- Copy: "The family of decision models, from 0.4B for the edge to 27B for the hardest choices. Structured decisions with calibrated confidence and reasoning."
- Leaderboard (berurutan): "#1 VergeCloud Press KITE v1.2 73", "#1 Orrin Drax Max v1.1 73", "#1 Lowline LoSnap 1.2 73", "#2 Basetide Mastodon 27B 71", "#2 Fluxa AI f1-ultra 71", "#3 Quandary Decider v1.2 70", "#4 Basetide Tusker 9B 66", "#4 Typewell Jevo 1.14 66".
- Sumber: "Benchmark Atlas Decision Index v2.1, November 11, 2026 snapshot."

### Demo library
- Label "DEMO LIBRARY"; heading "What will you build?"; copy "Demos built with KITE and KESTREL for browser agents, robotics, games, simulations, and more."; tautan "Demo library →".
- Empat kartu: "BROWSER USE" / "Book a flight"; "SIMULATION" / "Land a flight at Bayport"; "ROBOTICS" / "Robot navigation"; "GAMING" / "Word-grid solver".

### Latest news
- Heading "Latest news"; tautan "All updates".
- Featured: "MODEL RELEASE" / "NOVEMBER 5, 2026" / "KITE family: The new Pareto frontier for decision models" / "From 0.4B to 27B decision models. All SOTA. All open weight." / "Read the announcement".
- Di sampingnya "MODELS & RESEARCH": "01 KESTREL2.5" — "Multilingual extraction and classification."; "02 VergeCloud Press × Norvale" — "Customized models for finance and healthcare."; "03 Fine-Tuning Norvale Nimbus 3.5 Super VL" — "Technical insights behind the models we build."

### Closing CTA
- Heading "Inference and post-train open weight models"; copy "Inference and post-train language and decision models, all via one API."; tombol "Get started".

### Footer homepage
- Kolom "Products" — "Training Agent", "VergeCloud Press Platform ↗", "Training API", "Models", "KESTREL2.5", "Demo Library".
- Kolom "VergeCloud Press" — "Research", "Norvale Collaboration", "Blog", "Careers", "Privacy Policy", "Terms", "Trust & Safety".
- Kolom "Connect" — "Worknet", "X", "Clipstream", "Threadboard", "ModelHub".
- Blok newsletter: heading "Subscribe to our newsletter"; copy "Get the latest updates on model releases, product news, and research."; field email (berlabel "Email", tidak diisi) dan tombol "Subscribe".
- Teks legal: "VergeCloud Press Inc. ("VergeCloud Press") develops specialized AI models and provides APIs designed to support structured data extraction, classification, reasoning, and production AI workflows." — diakhiri "2026 VergeCloud Press Inc." / "All rights reserved".
- TIDAK ada alamat, email, atau nomor telepon di footer.

### /pricing, /about, /contact, /careers — SATU 404 SiteKit generik identik
- Judul tab: "Page Not Found | SiteKit". H1: "Page not found".
- Outcome: 404 — halaman error SiteKit generik, bukan halaman VergeCloud Press.
- Konten: halaman putih, mark SiteKit hitam kecil di tengah, teks "This page doesn't exist or has moved." dan tautan pill abu-abu "Back to home" (tidak diklik).
- TIDAK ada harga, plan, konten about, kontak, atau jobs yang terlihat.

### /blog
- Judul tab: "VergeCloud Press Blog | Research and Product Updates". H1: "Blog", subheading "Latest updates".
- Grid tiga kolom sembilan post (tanggal 15 Oktober–18 November 2026), masing-masing dengan tag kategori, judul, ringkasan singkat, dan tanggal. Tiga pertama: "Guide — Building with KITE: Multimodal Decisions and Fine-Tuning — Nov 18, 2026"; "Research — Recurrent Looped Transformers: Pushing the Frontier in Decision Models and Scaling Reasoning in Latent Space — Nov 10, 2026"; "Research — The KITE Family: Decision Models from 0.4B to 27B — Nov 5, 2026".
- Enam berikutnya (berurutan): "Open-Weight Models in Production: Lessons From Our Panel" (Oct 29, 2026), "Building Agents That Remember: A Guide to Agent Memory Solutions" (Oct 28, 2026), "How to Train a SOTA Frontier Decision Model" (Oct 22, 2026), "What is RLCD? The Training Method Behind Decision Models" (Oct 21, 2026), "Big Model, Small Adapter: Fine-Tuning Norvale Nimbus 3.5 Super VL" (Oct 15, 2026), "Introducing the VergeCloud Press Training API: An Open Weight Models Training API for Supervised Fine-Tuning and Reinforcement Learning" (Oct 15, 2026).
- Di bawah grid: "Research Papers" — "Read our published research, written by our technical team, from new model releases to product research." dan "Read the papers", lalu blok newsletter dan footer yang sama seperti homepage.
- Gambar post berupa foto alam abstrak/blur; subjek individual tidak diberi label di halaman.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kata hero H1 berputar/mengetik | Load | Kata di H1 berubah antar capture: "decision" (pertama), kosong, lalu "op" (awal "open weight" diduga); snapshot page text juga memberi "open weigh" dan "customiz" (terpotong) | kata berputar digerakkan JS SiteKit; 0 @vergecloudpress/animasi rotasi di CSS inline | Terverifikasi |
| 2 | Announcement bar + header sticky saat scroll | Scroll | Announcement bar dan header tetap terlihat di atas di setiap screenshot scroll, termasuk di footer | header (SiteKit class) position:sticky top:0; announcement bar position:relative (bukan sticky) | Terverifikasi |
| 3 | Daftar lengkap kata berputar H1 | Load | Daftar lengkap, urutan, dan timing kata berputar tidak terverifikasi dari still capture | varian kata ("decision", "open weight", "customiz") ada di HTML mentah; urutan/timing rotasi tidak ada di CSS (JS SiteKit) | BELUM terverifikasi |
| 4 | Isi dropdown "Products" di header | Klik | Dropdown "Products" tidak diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Tujuan tombol dan tautan | Klik | Tujuan "Log in", "Create account", "Get started", "Explore the KITE models", "Learn more", "Explore all models", "Demo library", "Read the announcement", dan semua tautan footer tidak diklik | Tidak ditiming | BELUM terverifikasi |
| 6 | Perilaku newsletter | Klik | Field email tidak diisi dan "Subscribe" tidak ditekan — hasil langganan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Gambar besar KITE (foto vs frame video) | Load | Gambar tampak seperti foto diam dan tidak menunjukkan kontrol video atau gerakan, tapi tipe file dan animasinya tidak terverifikasi | 0 <video> di HTML mentah | BELUM terverifikasi |
| 8 | Alt text gambar blog | Load | Gambar post blog hanya terlihat sebagai foto alam abstrak/blur; alt text tidak terverifikasi, dan satu gambar masih loading saat sampling pertama | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loading spinner, skeleton, atau blank section yang terlihat di homepage | 0 "loader" di HTML mentah dan CSS inline | TIDAK ada |
| 10 | Cookie dialog / banner | Load | Tidak ada cookie banner, pop-up, atau sign-in prompt yang terlihat | tidak ada elemen cookie/banner di HTML mentah (hanya document.cookie UTM tracking di JS) | TIDAK ada |
| 11 | Video playback | Load | Tidak ada video playback, kontrol play, atau gambar bergerak yang terlihat di halaman mana pun | 0 <video> di HTML mentah | TIDAK ada |
| 12 | Pop-up / sign-in prompt | Load | Tidak ada pop-up atau sign-in prompt yang muncul di homepage | tidak ada elemen dialog/pop-up di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 6 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Announcement bar + header sticky; kata H1 berputar/mengetik.
- Mock terminal MCP (statis); leaderboard KITE (statis).
- Form newsletter (tidak diisi/dikirim).
- TIDAK ada loader, cookie dialog, video, atau pop-up.

## §9. ALUR

- Tidak ada alur yang terverifikasi (tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman /pricing, /about, /contact, atau /careers yang dimuat (semuanya 404 SiteKit generik).
- Tidak ada harga di mana pun di situs.
- Tidak ada alamat, email, atau nomor telepon di footer atau halaman yang dibuka.
- Tidak ada loader, cookie dialog, video, atau pop-up.

## §12. YANG BELUM PASTI

- Satu H1 statis yang persis: kata berputar berarti tidak ada satu wording tetap yang tampil sepanjang waktu; hanya varian yang tertera yang terlihat, dan daftar lengkap, urutan, serta timing rotasi tidak terverifikasi.
- Isi dropdown "Products" dan tujuan semua tautan/tombol (tidak diklik).
- Apakah header/announcement bar sticky by design (CSS) atau fixed — hanya diamati keduanya tetap di atas di setiap screenshot scroll.
- Perilaku newsletter: field email tidak diisi dan "Subscribe" tidak ditekan.
- Apakah gambar besar KITE adalah foto, ilustrasi, atau frame video — tampak seperti foto diam dan tidak menunjukkan kontrol video atau gerakan, tapi tipe file dan animasinya tidak terverifikasi.
- Gambar post blog: subjek hanya terlihat sebagai gambar alam abstrak/blur; alt text tidak terverifikasi, dan satu gambar masih loading saat sampling pertama (decoded saat dibaca ulang).
- Konten pricing/about/contact/careers di URL lain: hanya URL persis yang dibuka, semuanya 404 SiteKit; tidak ada ejaan atau path alternatif yang dicoba.
- Copy di bawah fold grid blog dan konten yang memerlukan scroll di /blog di luar teks yang sudah dibaca tidak diverifikasi screenshot secara terpisah, meskipun page text memberi sembilan judul dan tanggal di atas.
- Durasi animasi tidak diukur.
