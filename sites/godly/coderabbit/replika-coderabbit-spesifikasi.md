# Spesifikasi Replika — RelayFlow Press

- **URL:** https://relayflowpress.example (alamat yang dimasukkan https://relayflowpress.example redirect ke versi www)
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## 1. IDENTITAS

- **Nama situs:** RelayFlow Press
- **URL:** https://relayflowpress.example
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI)
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Banyak halaman.** Halaman yang ditiru: homepage (https://relayflowpress.example) + halaman Pricing (https://relayflowpress.example dicapai lewat nav "Pricing").
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Product (dropdown), Customers, Resources (dropdown), Contact Us, Enterprise, Contact Sales, Blog, Docs, Changelog, Case Studies, Events & Webinars, Reports & Guides, About Us, Careers, Newsroom, Brand Guidelines, Press Kit, Partnerships, Startup Program, Open Source, Trust Center, Vulnerability Disclosure, System Status, Support, FAQ, Legal, Privacy Policy, DPA, Accessibility.
- Tidak ada halaman di balik login yang dibuka; "Log In" tidak dipakai.

## 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama homepage: hitam.
- Grid halus pucat di latar hero (garis grid samar di atas hitam).
- Teks utama: putih.
- Body copy: abu pucat.
- Aksen: oranye (mark kelinci dan aksen oranye).
- Tombol CTA utama: putih (teks gelap).
- Kartu: ber-border abu pucat di atas latar hitam.
- Halaman Pricing: latar dan teks mengikuti skema yang sama seperti homepage (latar gelap, teks putih) — detail per elemen ada di §7.

## 4. TIPOGRAFI

Nama font tidak dicatat (tidak ada nama font yang dipublikasikan). Yang teramati:

- Heading: huruf biasa besar tebal (sans, tebal).
- Body copy: huruf biasa lebih kecil (sans, regular).
- Tidak ada serif yang teramati sebagai font utama.
- Berat font yang teramati: heading tebal, body regular.

## 5. LAYOUT UMUM

- Homepage satu halaman panjang, scroll vertikal, lebar desktop (viewport observasi 1919 × 998).
- Header tetap di atas saat scroll.
- Hero latar hitam dengan grid halus, heading putih sangat besar, dua tombol di bawah sub-copy.
- Carousel lima panel workflow di bawah hero, panel bergeser horizontal, panel berikutnya mengintip dari kanan.
- Seksi-seksi berurutan dari atas ke bawah (lihat §6), kartu ber-border abu pucat.
- Footer gelap dengan kolom-kolom link, selector bahasa, dan blok newsletter.
- Halaman Pricing: heading, intro, toggle billing, kontrol "Collapse all", empat kartu plan berdampingan, seksi On-Demand Products (dua kartu), tabel "Detailed Plan Comparison", FAQ (pertanyaan saja, jawaban tertutup), link "View all questions".

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://relayflowpress.example)

1. Header/nav (sticky)
2. Hero (heading + sub-copy + 2 tombol + carousel 5 panel workflow)
3. Baris logo ("Trusted by over 3M developers at top engineering teams")
4. "RelayFlow Press in numbers" (4 statistik)
5. "Reviews that move at the speed of AI" (+ 4 bullet fitur)
6. "Built for modern engineering teams" (3 kartu)
7. "Customer outcomes" / "Real results from real teams" (3 kartu outcome)
8. "Shared Intelligence"
9. "Get started in minutes" (CTA penutup)
10. Footer (kolom link + selector bahasa + blok newsletter + baris legal)

### Halaman Pricing (https://relayflowpress.example)

1. Header/nav (sama seperti homepage)
2. Heading "RelayFlow Press Pricing" + intro
3. Toggle billing ("Annual Plans saves 20%" terpilih / "Monthly Plans") + kontrol "Collapse all"
4. Empat kartu plan (Essentials / Team / Advanced / Enterprise)
5. "On-Demand Products" (RelayFlow Press Deep Scan / RelayFlow Press Agent)
6. Tabel "Detailed Plan Comparison"
7. "Frequently Asked Questions" (12 pertanyaan, jawaban tertutup) + link "View all questions"
8. Footer (sama seperti homepage)

## 7. PER SECTION

### Homepage

#### Header/nav

- Mark kelinci oranye dan teks "RelayFlow Press" di kiri.
- Menu: "Product" (dropdown), "Customers", "Pricing", "Resources" (dropdown), "Contact Us".
- Kanan: "Log In" dan tombol putih "Get a free trial →".
- Header tetap di atas saat scroll.

#### Hero

- Latar hitam dengan grid halus.
- Heading, verbatim: "Ship code you trust with AI reviews built for quality, security, and control" — kata terakhir berputar: di load pertama heading berakhir dengan "control", di reload berakhir dengan "security", dan ekstraksi teks menampilkan kata yang berputar melalui "quality", "security", "control". Ketiga kata dicatat; tidak ada satu kata yang dipilih sebagai final.
- Sub-copy, verbatim: "RelayFlow Press helps you ship better code, faster. With AI code reviews, real-time security checks, and deep codebase understanding."
- Tombol: "Get a free trial" dan "See it in action".
- Di bawahnya, carousel yang bergeser horizontal berisi lima panel workflow, masing-masing dengan screenshot produk: "The RelayFlow Press Review", "The RelayFlow Press Triage", "The RelayFlow Press Explain", "The RelayFlow Press Secure", "The RelayFlow Press Agent" — tiap panel membawa link "Learn more" sendiri. Di momen capture panel-panel tumpang tindih di tepi kanan saat carousel bergeser ke panel berikutnya.

#### Baris logo

- Teks, verbatim: "Trusted by over 3M developers at top engineering teams" (logo hanya gambar — tidak ada nama brand sebagai teks).
- Baris logo scroll saat halaman di-scroll.

#### "RelayFlow Press in numbers"

- Judul: "RelayFlow Press in numbers".
- Statistik, verbatim:
  - "3M+ developers use RelayFlow Press"
  - "1.5M+ repositories reviewed"
  - "10M+ PRs reviewed every month"
  - "4.8/5 average rating on G2"
- Statistik count up saat seksi di-scroll ke viewport.

#### "Reviews that move at the speed of AI"

- Judul: "Reviews that move at the speed of AI".
- Body, verbatim: "RelayFlow Press reviews every pull request in seconds, with context from your entire codebase. It catches bugs, security issues and style problems before they reach production."
- Bullet fitur, verbatim: "Instant reviews", "Context-aware", "Security-first", "Continuous learning".

#### "Built for modern engineering teams"

- Judul: "Built for modern engineering teams".
- Sub-judul, verbatim: "From startups to enterprises, RelayFlow Press scales with your team."
- Kartu, verbatim:
  - "For Startups" — "Ship fast without breaking things."
  - "For Growing Teams" — "Keep quality high as you scale."
  - "For Enterprises" — "Governance, security and control at scale."

#### "Customer outcomes" / "Real results from real teams"

- Judul: "Customer outcomes".
- Sub-judul: "Real results from real teams".
- Tiga kartu outcome, verbatim:
  - "40% faster reviews" — "Teams ship 40% faster with RelayFlow Press."
  - "60% fewer bugs in production" — "RelayFlow Press catches bugs before they reach production."
  - "2x faster onboarding" — "New developers ramp up twice as fast with RelayFlow Press's explanations."
- Kutipan customer di seksi ini diatribusikan ke role/perusahaan bernama di ekstraksi teks halaman sebagai "Head of Engineering, Fintech", "CTO, SaaS" dan "VP Engineering, E-commerce"; tidak ada nama personal.

#### "Shared Intelligence"

- Judul: "Shared Intelligence".
- Sub-judul, verbatim: "Every review makes the next one smarter".
- Body, verbatim: "RelayFlow Press learns from your team's feedback, coding standards and past reviews — so every review gets better over time."

#### "Get started in minutes" (CTA penutup)

- Judul: "Get started in minutes".
- Body, verbatim: "Try RelayFlow Press free for 14 days. No credit card required."
- Tombol: "Get a free trial".

#### Footer

- Teks: "RelayFlow Press Inc. © 2026".
- Selector bahasa: "Select language, current: English".
- Link sosial: Discord, X, LinkedIn, Bluesky, RSS.
- Kolom "Product": "RelayFlow Press Review", "RelayFlow Press Triage", "RelayFlow Press Explain", "RelayFlow Press Secure", "RelayFlow Press Verify", "RelayFlow Press Agent".
- Kolom "Explore": "Pricing", "Enterprise", "Customers", "Contact Sales".
- Kolom "Resources": "Blog", "Docs", "Changelog", "Case Studies", "Events & Webinars", "Reports & Guides".
- Kolom "Company": "About Us", "Careers", "Newsroom", "Brand Guidelines", "Press Kit", "Partnerships", "Startup Program", "Open Source".
- Kolom "Trust & support": "Trust Center", "Vulnerability Disclosure", "System Status", "Support", "FAQ".
- Blok newsletter: "Sign up for our newsletter" dengan field email dan tombol "Subscribe" (tidak dipakai saat observasi).
- Baris consent newsletter, verbatim, terpotong di ekstraksi teks di "You understand" — dicatat persis sampai titik itu, jangan dilengkapi: "By signing up you agree to our Terms of Use and authorize RelayFlow Press to provide occasional updates about products and solutions. You understand".
- Baris legal: "Legal", "Privacy Policy", "DPA", "Accessibility".

### Halaman Pricing (https://relayflowpress.example)

- Heading: "RelayFlow Press Pricing".
- Intro, verbatim: "RelayFlow Press offers the most comprehensive set of tools to help you ship code you trust, with plans to suit any engineering team."
- Toggle billing: "Annual Plans saves 20%" (terpilih) / "Monthly Plans".
- Kontrol: "Collapse all".
- Harga tahunan yang ditampilkan (harga bulanan tidak tercatat — hanya harga tahunan yang ditampilkan saat observasi):
  - "Essentials" — "Complete, self-learning code reviews for every developer." — "$24 /user/mo." — tombol "Start Your 14-Day Trial".
  - "Team" — "The core features a team needs to merge fast while ensuring code quality and standards." — "$48 /user/mo." — tombol "Start Your 14-Day Trial".
  - "Advanced" — "For professional engineering teams looking for the most advanced code analysis and continuous monitoring." — "$72 /user/mo." — tombol "Start Your 14-Day Trial".
  - "Enterprise" — "Our most comprehensive offering — with advanced controls, team management, and dedicated support at scale." — "Contact Us" / "Get in Touch".
- Keempat plan berbagi inti Review, verbatim:
  - "Agentic code reviews in PR, CLI, IDE, and in agent loops"
  - "Agent learns from your feedback"
  - "Chat with RelayFlow Press agent"
  - "Pre-merge checks"
  - "Slop detection"
  - "1-click fixes"
- Team ke atas menambah, verbatim: "Automated test generation", "Finishing touches", "Post-merge actions".
- Triage, Explain, Secure dan Enterprise Controls dinilai dengan bar kapabilitas: Essentials 2 dari 4, Team 3 dari 4, Advanced dan Enterprise 4 dari 4 di seksi yang ditampilkan. (Pembagian per kapabilitas mana yang terisi di tiap plan TIDAK tercatat di laporan — jangan ditebak.)

#### "On-Demand Products"

- "RelayFlow Press Deep Scan" — "An agentic scan that reconnoiters your entire codebase and hunts for vulnerabilities the way a security researcher would" — "Line-by-line review of entire repos", "On-demand or scheduled", "Verifies elimination of issues" — tombol "Try it Free".
- "RelayFlow Press Agent" — "Assign RelayFlow Press to common engineering tasks via Slack. Ask questions about your code base or system" — "Diagnose issues & outages", "Turn findings into coding tasks", "System-aware research & analysis" — tombol "Try it Free".

#### Tabel "Detailed Plan Comparison"

Kolom: Essentials / Team / Advanced / Enterprise. Baris, verbatim:

| Fitur | Essentials | Team | Advanced | Enterprise |
| --- | --- | --- | --- | --- |
| Review Velocity | 5* | 8* | 10* | 12* |
| Linked Repositories | 1 | 5 | 10 | 20 |
| MCP connections to external tools and context | 5 | 10 | 15 | 20 |
| Unit Tests | Not included | Included | Included | Included |
| Finishing Touches | Not included | Included | Included | Included |
| Post-Merge Actions | Not included | Included | Included | Included |
| Triage | Not included | Included | Included | Included |
| Change Stack Chat | Not included | Included | Included | Included |
| Blast Radius | Not included | Not included | Included | Included |
| Architecture Impact | Not included | Not included | Included | Included |
| Continuous Security Review | Not included | Not included | Included | Included |
| PR Security Review | Not included | Not included | Included | Included |
| Security Merge Blocking | Not included | Not included | Included | Included |
| Security Architecture Review | Not included | Not included | Included | Included |
| Security Blast Radius | Not included | Not included | Included | Included |
| Multi-org administration | Not included | Not included | Not included | Included |
| Custom roles and permissions | Not included | Not included | Not included | Included |
| SSO, and audit logs | Not included | Not included | Not included | Included |
| Admin APIs dan MCP connection usage metrics | Not included | Not included | Not included | Included |
| Support SLA, dedicated customer success, & technical enablement | Not included | Not included | Not included | Included |
| Custom deployment options | Not included | Not included | Not included | Available |

- Keterangan Review Velocity di laporan: "Included PR reviews per developer each hour (additional reviews available on consumption)".
- Footnote tabel, verbatim: "* Subject to Fair Usage Policy".

#### "Frequently Asked Questions" (halaman Pricing)

Pertanyaan saja; jawaban tertutup saat observasi, jadi hanya pertanyaan yang dicatat:

1. "Are Essentials and Team new plans?"
2. "Will the plan renaming change my price?"
3. "What’s the difference between Essentials and Team?"
4. "If reviews are unlimited, why are there hourly review limits?"
5. "How do usage-based reviews work?"
6. "How are on-demand products priced?"
7. "Which plans include RelayFlow Press Security?"
8. "Which plans include the RelayFlow Press API and MCP server?"
9. "Will I be charged for all the developers in my organization?"
10. "Is it possible to reassign seats to other developers?"
11. "Can I switch between Essentials and Team?"
12. "How do I sign up for the free open-source plan?"

- Catatan: plan open-source hanya disebut di pertanyaan FAQ nomor 12 itu; tidak ada kartu plan gratis di antara empat kartu pricing.
- Link: "View all questions".

## 8. KOMPONEN & INTERAKSI

- Kata terakhir hero berputar antara "quality", "security", "control" (otomatis, tanpa klik).
- Carousel lima panel workflow maju sendiri ke samping; panel berikutnya mengintip dari kanan; tiap panel punya link "Learn more" sendiri (efek kliknya BELUM TERAMATI).
- Heading seksi dan kartu fade in saat scroll masuk viewport.
- Statistik "RelayFlow Press in numbers" count up saat seksi di-scroll ke viewport.
- Baris logo scroll saat halaman di-scroll.
- Header tetap di atas saat scroll.
- Klik nav "Pricing" membuka halaman Pricing (teramati).
- Dropdown "Product" dan "Resources": isinya BELUM TERAMATI (tidak dibuka).
- Toggle billing "Annual Plans saves 20%" / "Monthly Plans": efek gantinya BELUM TERAMATI (hanya harga tahunan yang tercatat).
- Kontrol "Collapse all": efeknya BELUM TERAMATI.
- Tombol "Get a free trial", "See it in action", "Start Your 14-Day Trial", "Try it Free", "Contact Us" / "Get in Touch": efek kliknya BELUM TERAMATI.
- Tombol "Subscribe" newsletter: tidak dipakai; efeknya BELUM TERAMATI.
- Selector bahasa footer: efeknya BELUM TERAMATI.
- Semua jawaban FAQ tertutup (accordion, tidak dibuka) — hanya pertanyaan yang tercatat.
- Notice cookie: ada di teks halaman, verbatim: "By clicking “Accept”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." dengan tombol "Deny", "Manage Cookies", "Accept". Notice itu TIDAK terlihat di screenshot viewport mana pun selama kedua load maupun scroll penuh, dan tidak ada tombolnya yang diklik. Notice ini masuk spek §12 saja, BUKAN di build (jangan tampilkan banner cookie).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Kata terakhir hero berputar: quality / security / control | Load — hero | Terverifikasi | 6 detik per kata, kata berganti tiap ~2 detik (reinvent-word-cycle, terukur dari CSS) |
| 2 | Carousel 5 panel workflow maju sendiri ke samping, panel berikutnya mengintip dari kanan | Load — bawah hero | Terverifikasi | tidak tercatat |
| 3 | Heading seksi dan kartu fade in saat masuk viewport | Scroll — semua seksi homepage | Terverifikasi | tidak tercatat |
| 4 | Statistik count up (3M+ / 1.5M+ / 10M+ / 4.8/5) | Scroll — "RelayFlow Press in numbers" | Terverifikasi | tidak tercatat |
| 5 | Baris logo scroll | Scroll — baris logo | Terverifikasi | 20 detik linear (marquee, --marquee-duration default 20s, terukur dari CSS) |
| 6 | Header tetap di atas saat scroll | Scroll — header | Terverifikasi | tidak tercatat |
| 7 | Klik nav "Pricing" → halaman Pricing | Klik — header | Terverifikasi | tidak tercatat |
| 8 | Klik tombol "Get a free trial" | Klik — header / hero / CTA penutup | BELUM TERAMATI | tidak tercatat |
| 9 | Klik tombol "See it in action" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 10 | Klik link "Learn more" tiap panel carousel | Klik — carousel hero | BELUM TERAMATI | tidak tercatat |
| 11 | Klik dropdown "Product" / "Resources" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 12 | Klik toggle "Annual Plans saves 20%" / "Monthly Plans" | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 13 | Klik kontrol "Collapse all" | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 14 | Klik tombol "Start Your 14-Day Trial" | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 15 | Klik tombol "Try it Free" (Deep Scan / Agent) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 16 | Klik tombol "Contact Us" / "Get in Touch" | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 17 | Klik tombol "Subscribe" newsletter | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 18 | Klik selector bahasa "Select language" | Klik — footer | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 7 Terverifikasi, 11 Belum teramati. Durasi terukur dari inspeksi terminal: baris 1 (6 detik per kata), baris 5 (20 detik linear); durasi lain masih "tidak tercatat".

## 9. ALUR

- Alur yang teramati: klik nav "Pricing" dari homepage membuka halaman Pricing.
- Alur trial / pembelian / subscribe: TIDAK teramati (tombol "Get a free trial", "Start Your 14-Day Trial", "Try it Free", "Subscribe" tidak diklik; tidak ada form yang diisi).
- Form newsletter: field email + tombol "Subscribe" tampil di footer; tidak dipakai.
- Tidak ada keranjang / checkout di situs ini.

## 10. RESPONSIF

- Observasi hanya di desktop, viewport 1919 × 998.
- Tablet dan mobile: BELUM TERAMATI (not verified).

## 11. YANG TIDAK ADA

- Tidak ada banner cookie yang terlihat di viewport mana pun (notice cookie hanya ada di teks halaman — lihat §12).
- Tidak ada popup lain.
- Tidak ada kartu plan gratis di halaman Pricing (plan open-source hanya disebut di satu pertanyaan FAQ).
- Tidak ada harga bulanan yang tercatat di halaman Pricing (hanya harga tahunan yang ditampilkan).
- Tidak ada nama brand di baris logo (logo hanya gambar).
- Tidak ada nama personal pada atribusi kutipan customer (hanya role/perusahaan: "Head of Engineering, Fintech", "CTO, SaaS", "VP Engineering, E-commerce").
- Frasa "No limits" BUKAN frasa homepage — jangan ditulis sebagai copy homepage.

## 12. YANG BELUM PASTI

- Notice cookie: teks dan tombolnya tercatat dari teks halaman ("By clicking “Accept”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." — tombol "Deny", "Manage Cookies", "Accept"), tapi notice itu TIDAK terlihat di screenshot viewport mana pun. Masuk §12 saja, BUKAN di build.
- Baris consent newsletter terpotong di ekstraksi teks di "You understand" — kalimat lengkapnya BELUM TERAMATI, jangan dilengkapi.
- Semua jawaban FAQ (homepage tidak punya FAQ; halaman Pricing 12 pertanyaan) tertutup — isinya BELUM TERAMATI, jangan dijawab/dikarang.
- Isi dropdown "Product" dan "Resources" BELUM TERAMATI.
- Efek klik semua tombol CTA ("Get a free trial", "See it in action", "Start Your 14-Day Trial", "Try it Free", "Contact Us", "Get in Touch", "Subscribe") BELUM TERAMATI.
- Harga bulanan (Monthly Plans) BELUM TERAMATI — hanya harga tahunan yang tercatat.
- Pembagian per kapabilitas pada bar kapabilitas (Triage / Explain / Secure / Enterprise Controls) di tiap plan BELUM TERAMATI — hanya totalnya yang tercatat (Essentials 2 dari 4, Team 3 dari 4, Advanced dan Enterprise 4 dari 4).
- Kontradiksi yang dicatat kedua sisinya, tanpa resolusi: homepage mengatakan RelayFlow Press "reviews every pull request", sementara tabel perbandingan Pricing membatasi "Review Velocity" ke 5* (Essentials), 8* (Team), 10* (Advanced), 12* (Enterprise) "Included PR reviews per developer each hour (additional reviews available on consumption)", dan FAQ Pricing sendiri bertanya "If reviews are unlimited, why are there hourly review limits?" — jawaban FAQ tertutup, jadi tidak ada resolusi yang dicatat.
- Isi halaman-halaman lain yang disebut di nav/footer (Customers, Enterprise, Blog, Docs, dan seterusnya) BELUM TERAMATI.
- Tablet dan mobile BELUM TERAMATI.
