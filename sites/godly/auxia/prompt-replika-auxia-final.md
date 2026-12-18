# Prompt Replika 1:1 — BriefcaseOps 66

- **URL:** https://briefcaseops66.example
- **JENIS SITUS:** SaaS / platform AI-native untuk marketing (landing page + halaman About Us)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-31-godly (laporan-inspeksi-batch-31.md) + spesifikasi di bawah (verbatim)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## RINGKASAN AUDIT / OBSERVASI

- SaaS agentic marketing AI-native: homepage berlatar krem pucat dengan heading gelap sangat besar, aksen biru terang pada angka, label kapital kecil gaya typewriter, panel gelap untuk demo dan CTA penutup; halaman kedua About Us dengan hero hitam.
- KONTRADIKSI / nilai berubah dicatat SEMUA sisinya, jangan dipilih satu, jangan direkonsiliasi: counter statistik homepage "Automated decisions" 198 billion (satu capture) / 200 billion (capture berikutnya), "End users served" 69M+, "Unique marketing & product touchpoints" 99; halaman About capture screenshot 185B / 64M+ / 92, ekstraksi teks halaman yang sama 198 B / 69 M+ / 99; body copy "over 100 billion decisions" — angka bulat yang lebih rendah.
- Teks panel demo hero ("ASK AGENT", "Run agent", kolom workflow, panel "AI DECISIONING" + daftar persona) hanya dari ekstraksi teks halaman — di screenshot blur / tidak terbaca. Masuk spek §12 saja, BUKAN build visual.
- Kutipan customer hanya role singkat, tanpa nama lengkap atau nama perusahaan. Baris logo "Trusted by the world's best brands" hanya gambar, tanpa nama brand sebagai teks.
- Tidak ada banner cookie atau popup; tidak ada harga di mana pun di homepage; tidak ada login yang dibutuhkan; tidak ada form yang diisi, keranjang, atau checkout.

## INSTRUKSI BUILD (English)

Rebuild the website 1:1 from the specification below. Copy ALL text verbatim, including typos and capitalisation. Never invent hex colour codes or font names — describe colours and fonts in words only ("described, no hex published"). Never invent animation durations — write "tidak tercatat" for every duration except the Splide slide transition, 200 ms linear (§8A row 4, measured from CSS). Never invent content that was cut off or unreadable in the report — mark it BELUM TERAMATI. Do not add any element that is not in the specification (no extra sections, buttons, popups, cookie banners, or labels). Page-data-only text (placement NOT verified on screen) goes in spec §12 only, NOT in the visual build. The demo panel text ("ASK AGENT" etc.) is §12-only: render the demo panel area as a blurred panel as seen on first load, with no legible text. Keep the live-counter behaviour: show the captured counter values and animate the count-up; record all captured values as different states, never reconcile them into one number. The site has two views in one file: homepage + About Us page (reached via nav "About"). Second-page tab titles do NOT go in the build as headings. All click effects that were BELUM TERAMATI are data-dead links/buttons. Single self-contained HTML file, inline CSS/JS, no external assets, no preview images.

## SPESIFIKASI LENGKAP (verbatim dari replika-auxia-spesifikasi.md)

# Spesifikasi Replika 1:1 — BriefcaseOps 66

- **URL:** https://briefcaseops66.example
- **JENIS SITUS:** SaaS / platform AI-native untuk marketing (landing page + halaman About Us)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-31-godly (laporan-inspeksi-batch-31.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: BriefcaseOps 66
- URL: https://briefcaseops66.example
- Judul tab: "BriefcaseOps 66 | The Agentic Marketing Platform"
- Jenis situs: SaaS — platform agentic marketing AI-native (landing page + halaman About Us)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- BANYAK HALAMAN. Homepage (https://briefcaseops66.example) + halaman About Us (https://briefcaseops66.example), dicapai lewat nav "About".
- Halaman yang ditiru: homepage + halaman kedua "About Us" (https://briefcaseops66.example).
- Halaman lain yang tertaut tapi TIDAK dibuka saat observasi (efek kliknya BELUM TERAMATI): "Products", "Documentation", "Blog", "日本語", "Careers", "Linkedin", "Terms", "Privacy".
- Halaman di balik login: tidak ada login yang dibutuhkan untuk melihat situs; tidak ada halaman di balik login yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar halaman krem pucat.
- Teks utama hampir hitam; body copy lebih kecil.
- Angka dan aksen biru terang.
- Label kapital kecil gaya typewriter.
- Panel gelap untuk demo (panel "ASK AGENT" / "AI DECISIONING") dan untuk CTA penutup.
- Tombol hitam ("Request a demo").
- Bar pengumuman tipis di atas header.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar tebal gaya huruf biasa; body copy gaya huruf biasa lebih kecil.
- Label kapital kecil gaya typewriter.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Halaman panjang satu kolom, konten rata tengah dengan lebar maksimum; section bertumpuk dari atas ke bawah.
- Header di atas dengan bar pengumuman tipis di atasnya; footer di bawah dengan kolom link.
- Panel demo hero berupa dua panel berdampingan ("ASK AGENT" dan "AI DECISIONING").
- Kartu-kartu dalam grid (empat kartu "The Agent Studio", tiga kartu "Built for every team", tiga proof point).
- Carousel customer-story scroll horizontal.
- Sudut membulat pada panel dan kartu; tombol pill.

## 6. URUTAN SECTION PER HALAMAN

**Homepage (https://briefcaseops66.example):**
1. Bar pengumuman ("BriefcaseOps 66 Launches Agent Studio →")
2. Header (wordmark "BriefcaseOps 66" + nav + tombol "Request a demo")
3. Hero ("The Agentic Marketing Platform" + sub-copy + tombol "Request a demo" + panel demo "ASK AGENT" / "AI DECISIONING")
4. "Trusted by the world's best brands" (baris logo)
5. "The Agent Studio" (empat kartu: Build / Deploy / Optimize / Govern)
6. "Why teams choose BriefcaseOps 66" ("From campaigns to continuous intelligence" + tiga proof point)
7. "Built for every team" (tiga kartu)
8. Statistik (counter live: Automated decisions / End users served / Unique marketing & product touchpoints)
9. "What our customers say" (carousel customer stories)
10. CTA penutup ("Ready to see what agentic marketing can do?")
11. Footer

**Halaman About Us (https://briefcaseops66.example):**
1. Header (sama seperti homepage)
2. Hero hitam ("The intelligence behind every customer interaction")
3. Statistik (counter live)
4. "POWERING JOURNEYS THAT DRIVE RESULTS" (body + values)
5. "OUR VALUES" / "What drives us" (lima values)
6. "OUR TEAM" / "Build the future of marketing with us" (tombol "See open roles")
7. Footer (sama seperti homepage)

## 7. PER SECTION

### Homepage

**Bar pengumuman (di atas header):**
- "BriefcaseOps 66 Launches Agent Studio →"

**Header:**
- Wordmark "BriefcaseOps 66" dengan mark petir.
- Nav: "Products", "About", "Documentation", "Blog", "日本語".
- Tombol hitam "Request a demo".

**Hero (latar krem pucat, heading gelap sangat besar):**
- Heading: "The Agentic Marketing Platform"
- Sub-copy, verbatim: "BriefcaseOps 66 is the AI-native platform that plans, executes and optimizes every customer interaction — continuously, autonomously and in real time. So every customer feels like your only customer."
- Tombol: "Request a demo".
- Panel demo interaktif (lihat §12 — teks panel ini hanya dari ekstraksi teks halaman, tidak terbaca di screenshot): berjudul "ASK AGENT" dengan tombol "Run agent" dan kolom workflow: "New signups", "Personalized email onboarding sequence", "Dynamic hero personalization", "Smart send-time optimization", "Next-best action recommendations"; panel kedua berjudul "AI DECISIONING" berisi daftar persona: "New signups", "At-risk subscribers", "VIP", "Winback", "High-intent shoppers", "Cart abandoners", "First-time buyers", "Lapsed subscribers", "Seasonal shoppers", "Product launch waitlist", "Birthday club".

**"Trusted by the world's best brands":**
- Baris logo; logo hanya gambar — tidak ada nama brand sebagai teks.

**"The Agent Studio":**
- Heading: "The Agent Studio"
- Sub-heading: "Where marketing teams build, test and deploy AI agents"
- Body: "Agent Studio gives every marketer the power to build agents that think, plan and act — no code, no engineering bottleneck, no waiting."
- Empat kartu:
  - "Build" — "Design agents with natural-language prompts. Define goals, constraints and guardrails in minutes."
  - "Deploy" — "Launch agents across every channel and touchpoint — email, web, mobile, ads — in one click."
  - "Optimize" — "Agents learn from every interaction, continuously improving performance without manual tuning."
  - "Govern" — "Every agent action is logged, explainable and reversible. You stay in control."

**"Why teams choose BriefcaseOps 66" (di ekstraksi teks berjudul "From campaigns to continuous intelligence"):**
- Heading: "Stop running campaigns. Start running intelligence."
- Body: "Traditional marketing runs on static segments and scheduled campaigns. BriefcaseOps 66 replaces them with agents that decide — in real time — what each customer should see, when, and where."
- Tiga proof point:
  - "10x faster execution" — "What took weeks now takes minutes."
  - "3.5x higher engagement" — "Personalization that adapts to every customer."
  - "40% lower acquisition costs" — "Spend less to win more customers."

**"Built for every team":**
- Heading: "Built for every team"
- Sub-heading: "Marketing teams, growth teams, and product teams all run on BriefcaseOps 66."
- Tiga kartu:
  - "For Marketing Teams" — "Launch campaigns that write, target and optimize themselves."
  - "For Growth Teams" — "Turn every interaction into a growth lever."
  - "For Product Teams" — "Onboard, activate and retain users with AI that understands each journey."

**Statistik (counter live — angkanya berubah tiap capture; SEMUA nilai capture dicatat di bawah, jangan pilih satu, jangan rekonsiliasi):**
- "Automated decisions" — angka ditampilkan sebagai "198 billion" di satu capture dan "200 billion" di capture berikutnya.
- "End users served" — "69M+" di ekstraksi teks.
- "Unique marketing & product touchpoints" — "99" di ekstraksi teks.
- Body copy di halaman yang sama, verbatim: "To date, we've served over 100 billion decisions for Fortune 500 and Global 2000 brands including Atlassian, Comcast, The Guardian, and NTT Docomo." — catat ketiga wording; counter bergerak, body copy adalah angka bulat yang lebih rendah.

**"What our customers say" (carousel auto-scroll):**
- Empat kutipan, masing-masing hanya dengan role singkat (tidak ada nama lengkap atau nama perusahaan di ekstraksi teks untuk kutipan ini):
  - "BriefcaseOps 66 helped us increase revenue by 32% in the first quarter." — "Head of Growth, E-commerce"
  - "We cut campaign production time by 80%." — "VP Marketing, SaaS"
  - "Our engagement rates doubled within weeks." — "Growth Lead, Media"
  - "BriefcaseOps 66's agents feel like an extension of our team." — "CMO, Retail"

**CTA penutup:**
- "Ready to see what agentic marketing can do?" / "Request a demo" / "See how BriefcaseOps 66 can transform your customer experience."

**Footer:**
- "© 2026 BriefcaseOps 66. ALL RIGHTS RESERVED."
- "Terms", "Privacy"
- Kolom "COMPANY" (Linkedin, Careers), "PRODUCT" (Documentation), "RESOURCES" (Blog)
- Kontak "hello@briefcaseops66.example"

### Halaman About Us (https://briefcaseops66.example)

- Judul tab: "About BriefcaseOps 66 | AI-Native Customer Interaction Platform"
- Saat load, halaman ini pertama menampilkan layar krem pucat kosong, lalu hero hitam fade in.
- Heading: "The intelligence behind every customer interaction"
- Statistik di momen capture screenshot: "185B Automated decisions", "64M+ End users served", "92 Unique marketing & product touchpoints" — ini berbeda dari capture homepage (198 billion / 200 billion, 69M+, 99) dan dari ekstraksi teks halaman yang sama ini (198 B, 69 M+, 99); angkanya adalah animasi counting live, jadi tiap capture menampilkan nilai berbeda. SEMUA nilai dicatat; jangan pilih satu, jangan rekonsiliasi.
- Body, verbatim: "POWERING JOURNEYS THAT DRIVE RESULTS"; "Marketing has a bright future. We set out to build it."; "Every customer should feel like the only customer, and every interaction should be smarter than the last. That's the standard we're building toward."; "Built by a team from Google, Meta, and Lyft who saw that real-time, intelligent decisions outperform static campaigns every time, BriefcaseOps 66 is the AI-native platform behind every customer touchpoint. It replaces fragmented marketing execution with a single system that learns from every interaction and compounds performance over time."; "To date, we've served over 100 billion decisions for Fortune 500 and Global 2000 brands including Atlassian, Comcast, The Guardian, and NTT Docomo."
- Values: "OUR VALUES" / "What drives us"
  - "Customer Obsession" — "BriefcaseOps 66's success is measured by our customers' success. Every decision we make — in the product, in support, in strategy — starts with the question: does this make our customers more effective?"
  - "Quality" — "We hold ourselves to the highest standard in every aspect of our work. When your system processes billions of decisions, there is no room for “good enough.”"
  - "Ownership" — "The best companies are built by teams who take initiative and go beyond their job description. We hire people who treat every problem as their problem."
  - "Transparency" — "Trust is built on clear, honest communication — with our customers, our partners, and each other. We surface what's working, what isn't, and why."
  - "Velocity" — "Rapid execution and sharp decision-making are how we maintain a competitive edge. We move fast, learn faster, and compound what works."
- "OUR TEAM" / "Build the future of marketing with us" / "We're growing fast and hiring across engineering, data science, go-to-market, and operations. Join a team that's replacing the campaign model with a system that continuously learns and improves — and doing so for some of the most ambitious companies in the world."
- Tombol: "See open roles"
- Footer: "© 2026 BriefcaseOps 66. ALL RIGHTS RESERVED.", "Terms", "Privacy", "Linkedin", "Careers", "Documentation", "Blog", "hello@briefcaseops66.example"

## 8. KOMPONEN & INTERAKSI

- Panel demo hero: di load pertama panel demo ada tapi blur/abu-abu, hanya persona pertama berteks gelap — efek fokus berurutan. Di reload, seluruh area panel demo kosong krem pucat di capture pertama dan baru fade in setelah jeda singkat; kartu "ASK AGENT" masih blur di momen itu. Teks panel hanya terbaca di ekstraksi teks halaman (lihat §12) — bukan teks yang terbaca di layar.
- Saat scroll, seksi fade in.
- Kartu customer-story scroll horizontal sendiri (carousel bergerak).
- Counter decisions menghitung naik live (lihat §7 — nilai capture berbeda-beda).
- Halaman About Us: layar krem pucat kosong saat load, lalu hero hitam fade in.
- Klik nav "About" → halaman About Us (teramati).
- Klik tombol "Request a demo", bar pengumuman "BriefcaseOps 66 Launches Agent Studio →", "Products", "Documentation", "Blog", "日本語", "See open roles", link footer, tombol "Run agent": efek kliknya BELUM TERAMATI.
- Tidak ada banner cookie atau popup di kedua load maupun saat scroll; tidak ada yang diklik.
- Tidak ada harga di mana pun di homepage. Tidak ada login yang dibutuhkan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Panel demo hero blur/abu-abu lalu fokus berurutan (hanya persona pertama berteks gelap di awal) | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Area panel demo kosong krem pucat lalu fade in setelah jeda singkat; kartu "ASK AGENT" masih blur di momen itu | Reload — hero | Terverifikasi | tidak tercatat |
| 3 | Seksi fade in saat scroll masuk viewport | Scroll — semua seksi | Terverifikasi | tidak tercatat |
| 4 | Kartu customer-story scroll horizontal sendiri (carousel bergerak) | Load / Scroll — "What our customers say" | Terverifikasi | 200 ms linear (transisi geser slide Splide, terukur dari CSS; interval autoplay tidak ada di CSS) |
| 5 | Counter decisions menghitung naik live (nilai capture berbeda: 198 billion / 200 billion) | Load / Scroll — statistik | Terverifikasi | tidak tercatat |
| 6 | Klik nav "About" → halaman About Us | Klik — header | Terverifikasi | tidak tercatat |
| 7 | Hero hitam halaman About Us fade in setelah layar krem pucat kosong | Load — halaman About Us | Terverifikasi | tidak tercatat |
| 8 | Klik tombol "Request a demo" | Klik — header / hero / CTA penutup | BELUM TERAMATI | tidak tercatat |
| 9 | Klik bar pengumuman "BriefcaseOps 66 Launches Agent Studio →" | Klik — bar pengumuman | BELUM TERAMATI | tidak tercatat |
| 10 | Klik nav "Products" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 11 | Klik nav "Documentation" / "Blog" / "日本語" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 12 | Klik tombol "See open roles" | Klik — halaman About Us | BELUM TERAMATI | tidak tercatat |
| 13 | Klik link footer ("Terms", "Privacy", "Linkedin", "Careers", "Documentation", "Blog") | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 14 | Klik tombol "Run agent" di panel demo | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 15 | Durasi animasi apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 7 gerakan. Belum teramati: 8 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://briefcaseops66.example) → bar pengumuman → header → hero ("The Agentic Marketing Platform" + panel demo) → "Trusted by the world's best brands" → "The Agent Studio" (4 kartu) → "Why teams choose BriefcaseOps 66" (3 proof point) → "Built for every team" (3 kartu) → statistik (counter live) → "What our customers say" (carousel) → CTA penutup → footer.
2. Klik nav "About" → halaman About Us (https://briefcaseops66.example) → hero hitam → statistik (counter live) → "POWERING JOURNEYS THAT DRIVE RESULTS" → "OUR VALUES" (5 values) → "OUR TEAM" (tombol "See open roles") → footer.
3. Tidak ada form yang diisi, tidak ada keranjang, tidak ada checkout di situs ini.

## 10. RESPONSIF

- Observasi hanya di desktop (viewport 1919 × 998). Perilaku tablet/mobile BELUM TERAMATI (not verified).

## 11. YANG TIDAK ADA

- Tidak ada banner cookie atau popup.
- Tidak ada harga di mana pun di homepage.
- Tidak ada login yang dibutuhkan.
- Tidak ada form, keranjang, atau checkout.
- Tidak ada nama brand di baris logo "Trusted by the world's best brands" (logo hanya gambar).
- Tidak ada nama lengkap atau nama perusahaan pada kutipan customer (hanya role singkat).

## 12. YANG BELUM PASTI

- Teks panel demo hero ("ASK AGENT", tombol "Run agent", kolom workflow "New signups" / "Personalized email onboarding sequence" / "Dynamic hero personalization" / "Smart send-time optimization" / "Next-best action recommendations"; panel "AI DECISIONING" dengan daftar persona "New signups", "At-risk subscribers", "VIP", "Winback", "High-intent shoppers", "Cart abandoners", "First-time buyers", "Lapsed subscribers", "Seasonal shoppers", "Product launch waitlist", "Birthday club") hanya terbaca di ekstraksi teks halaman — di screenshot load pertama teks kartu "ASK AGENT" blur dan tidak terbaca; di reload area panel kosong krem pucat lalu fade in dan kartu "ASK AGENT" masih blur di momen capture. Penempatan visual persis tiap teks di dalam panel TIDAK terverifikasi di layar — teks ini masuk §12 saja, BUKAN build visual.
- Label statistik "Automated decisions" tampak blur/abu-abu di tengah scroll di satu capture (terbaca di ekstraksi teks, tapi di screenshot baris di bawah "198 billion" blur sementara angkanya tajam).
- Nilai counter statistik berubah tiap capture (homepage: 198 billion / 200 billion, 69M+, 99; About: 185B, 64M+, 92; ekstraksi teks About: 198 B, 69 M+, 99; body copy: "over 100 billion") — semuanya dicatat sebagai keadaan berbeda; nilai settle tidak ada.
- Efek klik "Request a demo", bar pengumuman, "Products", "Documentation", "Blog", "日本語", "See open roles", link footer, dan tombol "Run agent" BELUM TERAMATI.
- Perilaku tablet/mobile BELUM TERAMATI.

## CATATAN VERIFIKASI

- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif generik).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

## #153 — BriefcaseOps 66 (briefcaseops66.example)

- **Sumber:** https://briefcaseops66.example — dicek terminal 27 Nov 2026, homepage 221.378 byte, CSS 3 file (Splide 5.002 byte + Plyr 32.612 byte + Webflow 203.410 byte), total 241.013 karakter.
- **Font:** PP Neue Montreal + IBM Plex Mono (woff2 terverifikasi di CDN Webflow); 3 @font-face.
- **Warna token:** token `--base-color-brand--blue`, `--base-color-neutral--black/oatmeal/white`, `--base-color-brand--orange`; hex tersering #fff (60×), #00b2ff (18×), #0b4fff (8×), #f0efe3, #fefdf5.
- **Elemen utama / inline style:** tidak ada inline style transition; tidak ada tag <form>. H1 class `heading-style-h1`.
- **Durasi & easing:**
  - Carousel customer-story (Splide): `transition: transform .2s linear` = **200 ms linear** (transisi geser slide Splide) → §8A baris 4. Interval autoplay TIDAK ada di CSS (konfigurasi JS Splide) → tidak diklaim.
  - Splide loading: `splide-loading 1s linear infinite`; Plyr: plyr-fade-in, plyr-popup, plyr-progress, spin.
  - Durasi shorthand lain (2s ×36, 3s ×19) berasal dari CSS Webflow/Plyr dan tidak teratribusi ke baris §8A mana pun → tidak diklaim.
  - Easing: ease 34×, ease-in-out 4×, linear 4×; cubic-bezier(.4,0,.2,1) 2×.
- **Layout & mobile:** breakpoint Webflow 480/768/1024 px; class sm:/md:/lg: tidak ada di HTML mentah (Webflow memakai @media) → mobile "tidak tercatat" dari class, breakpoint tercatat. Radius 1rem tersering (26×), lalu .5rem, 1.5rem.
- **Yang BELUM TERAMATI (dari terminal):** durasi fade panel demo hero, seksi fade-in saat scroll, counter decisions, hero hitam About Us, dan interval autoplay carousel.
