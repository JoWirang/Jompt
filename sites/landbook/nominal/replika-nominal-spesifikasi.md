# Spesifikasi Replika — VantageGrid West (https://vantagegridwest.example)

- URL: https://vantagegridwest.example
- JENIS SITUS: SaaS / Company profile — Agentic AI Platform for accounting (multi-page)
- Tanggal observasi: Kamis 26 Nov 2026, ~08:52–08:56 +03 (Asia/Riyadh), live desktop, viewport 1919×998, oleh Agot
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch14-2026-11-26.md` (bagian VantageGrid West)
- Catatan: semua hex adalah perkiraan visual, bukan nilai dari stylesheet. Semua durasi animasi tidak tercatat.
- Batch: 14, situs #67, proyek 2145 template (Landbook #67)

## §1 IDENTITAS

- Nama situs: VantageGrid West
- URL: https://vantagegridwest.example
- Judul homepage: "VantageGrid West • VantageGrid West | Agentic AI Platform That Runs Your Accounting"
- Jenis situs: SaaS / company profile — platform Agentic AI untuk akuntansi (Agentic Performance Management), banyak halaman.
- Tanggal observasi: 26 Nov 2026.
- Loader: TIDAK ada. Homepage langsung ke hero saat load pertama dan reload. Tidak ada logo, teks, persentase, spinner, atau progress bar.
- Video: TIDAK ada video sama sekali di halaman mana pun yang dibuka. Tidak ada elemen `<video>`, autoplay, tombol play, atau durasi video.
- Harga: TIDAK ada harga di mana pun. Tidak ada plan pricing, tier, atau tabel harga. Tidak ada link pricing di header atau footer.
- Bahasa: Inggris. Tidak ada mode gelap/terang yang teramati. Tidak ada multi-bahasa yang teramati.

## §2 PETA SITUS

Banyak halaman. Halaman utama yang direplikasi:

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | https://vantagegridwest.example | `index.html` |
| Platform (halaman produk) | https://vantagegridwest.example | `our-platform.html` |
| About | https://vantagegridwest.example | `about.html` |
| Blog | https://vantagegridwest.example | `blog.html` |
| Contact | https://vantagegridwest.example | `contact.html` |
| Careers | https://vantagegridwest.example | `careers.html` |
| 404 (termasuk /pricing/) | https://vantagegridwest.example | `not-found.html` |
| Tidak terverifikasi / tidak dibuka | — | `not-observed.html` |

Catatan peta situs:

- Tebakan `/platform/` menghasilkan 404; halaman produk yang benar adalah `/our-platform/`.
- `/pricing/` (dialihkan ke `/pricing/`) menghasilkan 404: judul "Error - Page Not Found", H1 "Page Not Found".
- Hierarki: Homepage → Platform (`/our-platform/`), Company → About (`/company/about/`), Careers (`/company/careers/`), Blog (`/blog/`), Contact (`/contact-us/`).
- Halaman di balik sign-in ("Log in"): tidak dibuka, tidak terverifikasi.
- Menu dropdown header ("Agents", "Solutions", "Company", "Knowledge Base"): tidak dibuka, isinya tidak terverifikasi.

## §3 PALET WARNA

Semua hex di bawah ini adalah PERKIRAAN VISUAL dari observasi (bukan nilai dari stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Latar gelap utama | #0A0C10 | Latar halaman, hero |
| Latar permukaan / kartu | #12151B | Kartu, panel section |
| Teks utama | #F5F6F8 | Judul, teks utama |
| Teks sekunder / muted | #9BA3AD | Subtext, teks pendukung |
| Garis pemisah | #23272F | Divider, border kartu |
| Aksen (perkiraan visual) | #6C7CFF | Tombol, link, aksen |
| Putih | #FFFFFF | Teks di atas latar gelap, pill hero |

## §4 TIPOGRAFI

- Font display / judul: sans-serif geometris, berat medium–bold (teramati), ukuran besar untuk H1, rata kiri (hero) dan rata tengah (beberapa section).
- Font isi: sans-serif, berat regular, ukuran isi normal, line-height longgar.
- Font label / eyebrow: sans-serif, huruf kapital kecil untuk label section (mis. "What We Do", "Outcomes", "Our Solutions", "Our Knowledge Base").
- Tidak ada font mono yang teramati sebagai elemen utama.
- Berat font tidak diukur dari stylesheet; yang dicatat adalah yang teramati secara visual.

## §5 LAYOUT UMUM

- Layout container terpusat dengan padding sisi; section penuh dari atas ke bawah.
- Header satu baris: logo kiri, nav tengah, tombol kanan ("Log in", "Book a Demo").
- Hero besar dengan H1 multi-baris rata kiri dan pill mengambang di sekitar hero.
- Section berurutan dari atas ke bawah sesuai §6; jarak antar-section besar.
- Kartu dengan sudut membulat kecil–sedang (perkiraan visual), garis pemisah tipis antar-section.
- Footer multi-kolom dengan baris legal dan copyright di bawah.
- Cookie banner: dialog mengambang kanan bawah di setiap halaman.
- Responsif: hanya desktop yang diobservasi (viewport 1919×998). Layout tablet/mobile tidak terverifikasi.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (`index.html`)

1. Header (nav: "Platform", "Agents", "Solutions", "Company", "Knowledge Base"; tombol "Log in", "Book a Demo")
2. Hero — H1 "Every Close Is Different. Your Agents Should Be Built Around Yours." + subtext + link "Rated 4.7 out of 5 on G2. Read our reviews" + "Book a Demo" + pill mengambang
3. "Trusted by large, complex companies." — logo perusahaan
4. "What We Do" / "Introducing Agentic Performance Management" — Close / Consolidate / Intercompany
5. "Outcomes" / "Autonomous. Accurate. Always ready." — statistik + testimoni
6. "How it works" — section sticky scroll-driven, langkah 01–04
7. "Our Solutions" / "ERP-agnostic by design" — link ERP
8. "Our Knowledge Base" / "Insights from the Agentic Era" — 3 artikel + "Read More"
9. CTA — "Move from doing the work to running the business." + "Book a Demo"
10. Footer (6 kolom + legal + copyright)
11. Cookie banner (dialog "We use cookies", kanan bawah, di setiap halaman)

### Platform (`our-platform.html`)

1. Header (sama)
2. Hero — eyebrow "Introducing Agentic Performance Management", H1 "A new way to run accounting", subtext (2 paragraf), tombol "Book a Demo"
3. "From Assistance to Execution" ("Automation assists. Agents execute.") — "Growth without headcount creep", "Always-on accounting work", "Control stays human"
4. "Meet the Agents" — Flux Analysis Agents, Bank Reconciliation Agents, Transaction Matching Agents, Trigger Agents (marker carousel "01 / 04")
5. "A New Operating Model for Accounting" / "How accounting becomes autonomous" — "The gap ERP was never meant to fill", "What makes Agentic Finance possible", "Finance has outgrown the ERP"
6. Tabel perbandingan "APM vs. Other Categories" / "How APM Fills the Gaps"
7. "ERP-agnostic by Design" ("Don't see yours? VantageGrid West works with any ERP.")
8. Preview Knowledge Base (tiga post blog terbaru yang sama seperti homepage)
9. Footer + cookie banner

### About (`about.html`)

1. Header (sama)
2. Hero — H1 "Strategy over spreadsheets", subtext, tombol "Join Our Team"
3. "Our mission is to free finance professionals from manual work and vendor tyranny."
4. "Beyond modern accounting" (paragraf terpotong di tampilan — lihat §7)
5. "Diversity in Leadership"
6. "VantageGrid West around the world" (lokasi: tidak tercatat)
7. "Our Values" — 5 nilai
8. "Leadership team" — 4 orang
9. CTA "Join VantageGrid West" / "View Openings", "Move from doing the work to running the business." / "Book a Demo"
10. Footer + cookie banner

### Blog (`blog.html`)

1. Header (sama)
2. Hero — H1 "Insights from the Agentic Era", subtext
3. Artikel unggulan + "The Latest" (total 12 artikel)
4. Kotak pencarian "Search articles" + tombol filter + "Load More"
5. Footer + cookie banner

### Contact (`contact.html`)

1. Header (sama)
2. Hero — H1 "The future of finance, starts with a conversation", subtext
3. Satu form kontak (lihat §7)
4. Footer + cookie banner

### Careers (`careers.html`)

1. Header (sama)
2. Hero — H1 "Where experience meets drive and creativity", tombol "Open Roles"
3. "Our Culture"
4. "Candidate Journey" — 01–05
5. "Perks and Benefits" — 5 item
6. Footer + cookie banner

### 404 (`not-found.html`)

1. Header (sama)
2. "Error - Page Not Found" / H1 "Page Not Found" + teks + tombol "Return Home"
3. Footer + cookie banner

## §7 PER SECTION

### 7.1 Header (semua halaman)

- Nav: "Platform", "Agents", "Solutions", "Company", "Knowledge Base".
- Tombol: "Log in" dan "Book a Demo".
- "Platform" tertaut ke `/our-platform/`. Isi dropdown "Agents", "Solutions", "Company", "Knowledge Base": tidak dibuka, tidak terverifikasi.

### 7.2 Homepage — Hero

- H1: "Every Close Is Different. Your Agents Should Be Built Around Yours."
- Subtext: "VantageGrid West connects to your existing systems and runs your accounting workflows, giving your team more time to focus on the decisions that move the business forward."
- Tombol/link hero: "Rated 4.7 out of 5 on G2. Read our reviews" dan "Book a Demo".
- Pill mengambang hero: "Variance & Monitoring", "Reconciliation", "Matching", "Intercompany", "Close Coordination", "Journal Entry". Pill muncul di posisi berbeda-beda dengan gaya blur/mengambang.

### 7.3 Homepage — "Trusted by large, complex companies."

- Judul: "Trusted by large, complex companies."
- Logo (teks wordmark): Booksy, Doral, Cloudbeds, Butterfly MX, Green Street, Jiffy Lube, Wide Group, Vizion Health, South Mill Champs, Leanpay, Tropical Batteries, Daloopa, Perfect Day, Xactly.

### 7.4 Homepage — "What We Do" / "Introducing Agentic Performance Management"

- Label: "What We Do".
- Judul: "Introducing Agentic Performance Management".
- Teks: "Traditional systems assist accounting teams. VantageGrid West's agents run the work."
- "Close" — "Everything required to close the books faster." — "Account Reconciliation", "Bank Reconciliation", "Journal Entries", "Close Management".
- "Consolidate" — "Multi-entity financial consolidation." — "Consolidation", "Reporting", "Flux Analysis".
- "Intercompany" — "Automate every intercompany workflow." — "Matching", "Balance & Resolve", "Settlement".

### 7.5 Homepage — "Outcomes" / "Autonomous. Accurate. Always ready."

- Label: "Outcomes".
- Judul: "Autonomous. Accurate. Always ready."
- Statistik yang terlihat: "3x" / "Operational Efficiency". Statistik outcome lain: tidak tercatat.
- Testimoni (kutipan TERPOTONG di tampilan — jangan lengkapi): "The VantageGrid West implementation was almost effortless from my end. We gave them access to our accounting" — "Jan Grižon", "Head of Finance, Leanpay".
- Area ini punya tombol previous/next (kontrol carousel, tidak diklik).

### 7.6 Homepage — "How it works" (sticky scroll-driven)

- Section scroll-driven sticky yang panjang; langkah 01–04 berubah saat halaman di-scroll; menekan End tidak melompati section ini.
- 01 "Data" — "VantageGrid West connects to the systems you already use — improving your stack, not replacing it.", "We work with every ERP", "National and regional banks", "Procurement systems".
- 02 "Shadow Ledger" — "A unified, bi-directional data ledger across entities, systems, and currencies."
- 03 "Always-On Agents" — "Deterministic AI agents built for accuracy, auditability, and control."
- 04 "Close Management" — "A unified workspace where agents and human collaborate. Your team is always in control.", "Approval workflows at every step", "Full audit-trail for every action", "Feedback loops that improve accuracy".

### 7.7 Homepage — "Our Solutions" / "ERP-agnostic by design"

- Label: "Our Solutions".
- Judul: "ERP-agnostic by design".
- Teks: "The VantageGrid West platform plugs seamlessly into any ERP, ledger, or data source. Our agents handle the work without locking you into any vendor or process."
- Link ERP: Workday, Microsoft (Dynamics 365), Oracle, Sage, SAP.
- Teks: "Don't see yours? VantageGrid West works with any ERP. Explore".

### 7.8 Homepage — "Our Knowledge Base" / "Insights from the Agentic Era"

- Label: "Our Knowledge Base".
- Judul: "Insights from the Agentic Era".
- Artikel:
  - 9 Nov 2026 — "Agent Customization: Why Every Automated Account Starts With a Written SOP"
  - 30 Oct 2026 — "Data Preparation for the Close: The Step That Consumes the First Three Days"
  - 29 Oct 2026 — "AI Skills for Accountants: What Your Team Should Learn, and What They Should Never Have To"
- Link: "Read More".

### 7.9 Homepage — CTA

- Judul: "Move from doing the work to running the business."
- Tombol: "Book a Demo".

### 7.10 Footer (semua halaman)

- "Meet Our Agents": Flux Analysis Agents, Bank Reconciliation Agents, Trigger Agents, Transaction Matching Agents.
- "Solutions by Use Case": Close Acceleration & Accuracy, Intercompany & Multi-Entity Operations, Financial Consolidation & Reporting, Preparing for Scale & IPO.
- "Company": Our Platform, About Us, Careers, Security.
- "Connect": Email, LinkedIn, Instagram, YouTube, Contact us.
- "Solutions by ERP": ERP-Agnostic Orchestration, Workday, Microsoft Dynamics 365, Oracle, Sage Intaact, SAP.
- "Knowledge Base": Blog, Resources, Case Studies, Events, Press Room.
- Legal: "Privacy Policy", "Terms of Use".
- Copyright: "All rights reserved. 2026 © VantageGrid West".
- Juga: "Site By Milkshake" dan gambar "AICPA SOC compliance badge".
- TIDAK ada alamat pos, alamat email, atau nomor telepon sebagai teks di footer (Email hanya label link).

### 7.11 Cookie banner (semua halaman)

- Dialog "We use cookies" muncul kanan bawah di setiap halaman, TIDAK diklik.
- Heading: "We use cookies".
- Body: "We use cookies to make our site work better, understand how it's used, and show you relevant content. Click "Accept All" to agree, or "Reject All" to use only essential cookies. See our Privacy Policy for more info."
- Tombol: "Accept", "Necessary only", "Manage preferences".
- CATAT: teks body menyebut "Accept All"/"Reject All" tapi tombol yang terlihat berbunyi "Accept" dan "Necessary only" — tulis keduanya apa adanya, jangan diharmonisasi.

### 7.12 Harga / mata uang

- TIDAK ada harga di mana pun di halaman yang dibuka. Tidak ada plan pricing, tier, atau tabel harga.
- `/pricing/` adalah 404: judul "Error - Page Not Found", H1 "Page Not Found", teks "It seems the page you were looking for doesn't exist. Head back to our Homepage instead!", tombol "Return Home".
- Angka "$56,000", "$0.40", "$41,500.00", "$16,000.00" di diagram produk BUKAN harga — beri label "diagram figure" di spesifikasi dan build.

### 7.13 Platform (`our-platform.html`)

- Eyebrow: "Introducing Agentic Performance Management".
- H1: "A new way to run accounting".
- Subtext: "Agentic Performance Management replaces manual accounting work with autonomous execution — across entities, systems, and cycles." / "VantageGrid West deploys agents that do the work, so teams can focus on judgment, not maintenance."
- Tombol: "Book a Demo".
- "From Assistance to Execution" ("Automation assists. Agents execute."), "Growth without headcount creep", "Always-on accounting work", "Control stays human".
- "Meet the Agents":
  - Flux Analysis Agents — "Automatically analyze variance and get clear explanations of what changed, why it changed, and what matters."
  - Bank Reconciliation Agents (deskripsi: tidak tercatat)
  - Transaction Matching Agents (deskripsi: tidak tercatat)
  - Trigger Agents (deskripsi: tidak tercatat)
  - Marker carousel: "01 / 04".
- "A New Operating Model for Accounting" / "How accounting becomes autonomous", "The gap ERP was never meant to fill", "What makes Agentic Finance possible", "Finance has outgrown the ERP" (isi detail: tidak tercatat).
- Tabel perbandingan "APM vs. Other Categories" / "How APM Fills the Gaps":
  - ERP — NetSuite, SAP — "Doesn't automate manual processes outside core transactions"
  - EPM — Anaplan, Adaptive (deskripsi: tidak tercatat)
  - Close Management — Floqast, Blackline — "Just task lists - no automation of the actual work"
  - APM — "AI agents that DO the work, not just track or assist"
- "ERP-agnostic by Design" ("Don't see yours? VantageGrid West works with any ERP.").
- Preview Knowledge Base dengan tiga post blog terbaru yang sama seperti §7.8.
- Diagram produk (diagram figure, BUKAN harga): "$56,000", "$0.40", "$41,500.00", "$16,000.00".

### 7.14 About (`about.html`)

- Judul halaman: "About VantageGrid West: Agentic Finance for Accounting Teams • VantageGrid West".
- H1: "Strategy over spreadsheets".
- Subtext: "Our journey began with a simple realization: the finance role has evolved, but its technology stack hasn't."
- Tombol: "Join Our Team".
- "Our mission is to free finance professionals from manual work and vendor tyranny."
- "Beyond modern accounting" ("VantageGrid West was born from the vision that companies deserve real-time financial clarity that looks as good as it functions…") — paragraf terpotong di tampilan.
- "Diversity in Leadership".
- "VantageGrid West around the world" (lokasi: tidak tercatat).
- "Our Values": "We win as a team", "Make it happen", "Ideas", "Truth over comfort", "Deliver Wow".
- Leadership team: Guy Leibovitz (Co-Founder and CEO), Golan Kopichinsky (Co-Founder & CTO), Stephanie Montelius (VP of Marketing), Yaara Hendel (VP of Product Management).
- CTA: "Join VantageGrid West" / "View Openings", "Move from doing the work to running the business." / "Book a Demo".

### 7.15 Blog (`blog.html`)

- Judul halaman: "VantageGrid West Blog: Insights from the Agentic Era • VantageGrid West".
- H1: "Insights from the Agentic Era".
- Subtext: "Notes, perspectives, and field observations from teams building autonomous accounting."
- Artikel unggulan: "Agent Customization: Why Every Automated Account Starts With a Written SOP" — Samantha Sachs, Nov 9, 2026.
- "The Latest" — total 12 artikel:
  1. "Agent Customization: Why Every Automated Account Starts With a Written SOP" — Samantha Sachs, Nov 9, 2026
  2. "Data Preparation for the Close: The Step That Consumes the First Three Days" — Ryan Baker, Oct 30, 2026
  3. "AI Skills for Accountants: What Your Team Should Learn, and What They Should Never Have To" — Yaara Hendel, Oct 29, 2026
  4. "The AI Harness: How Agents Execute a Close Checklist From ERP to Sign-Off" — author tidak tercatat, Oct 9, 2026
  5. "Accrual Automation…" — author tidak tercatat, Sep 30, 2026 (judul terpotong di tampilan)
  6. "Commission Accounting…" — Nick Masotti, Sep 30, 2026 (judul terpotong di tampilan)
  7. "Balance Sheet Account Reconciliation…" — Rafael Ataíde, Sep 23, 2026 (judul terpotong di tampilan)
  8. "Post-Merger Accounting Integration…" — Katherine Mejia, Sep 9, 2026 (judul terpotong di tampilan)
  9. "Transaction Matching: From First Pass to Signed-Off Balance" — author tidak tercatat, Sep 8, 2026
  10. "Agentic Reconciliation…" — author tidak tercatat, Sep 4, 2026 (judul terpotong di tampilan)
  11. "Autonomous Agents Vs Copilots…" — author tidak tercatat, Sep 3, 2026 (judul terpotong di tampilan)
  12. "APM vs. RPA vs. AI Copilots…" — author tidak tercatat, Aug 19, 2026 (judul terpotong di tampilan)
- Kotak pencarian: "Search articles".
- Tombol filter: "All", "Close & Reconciliation", "Agentic Performance Management", "VantageGrid West Features", "Finance Trends", "AI Agents", "Beyond Spreadsheets", "Consolidation & Scaling", "Multi Entity Accounting", "Best Practice", "Finance Trends Strategy", "Agentic AI In Accounting".
- Tombol: "Load More".

### 7.16 Contact (`contact.html`)

- Judul halaman: "Get in Touch with the VantageGrid West Team • VantageGrid West".
- H1: "The future of finance, starts with a conversation".
- Subtext: "Whether you want to see what Agentic Performance Management can do, get a live demo of our agents, or explore a partnership, we're ready to talk. Tell us why you're reaching out, and the right person on our team will follow up."
- SATU form (tidak diisi saat observasi):
  - "First Name*", "Last Name*", "Business Email*", "Phone Number*", "Company Name*"
  - "Job Title*" (dropdown, 14 opsi): Accountant / Accounting Staff, Accounting Manager, Chief Accounting Officer, Chief Executive Officer (CEO), Chief Financial Officer (CFO), Chief Technology Officer (CTO), Controller, Director of Accounting, Finance Director/Manager, Head of Finance, Vice President of Accounting (VP Accounting), Vice President of Finance (VP of Finance), Finance Consultant, Nothing from above
  - "Reason for contact*" (dropdown, 4 opsi): "I want to learn more about VantageGrid West's AI solutions", "I'd like to book a product demo", "I'd like to explore partnership opportunities", "I have other questions"
  - "Your message here*"
  - Teks consent: "By providing your information, you agree to allow VantageGrid West to contact you regarding VantageGrid West services and solutions. You may unsubscribe from these communications at any time."
  - Tombol: "Submit"
- Tidak ada alamat, telepon, atau email yang ditampilkan sebagai teks di halaman ini.

### 7.17 Careers (`careers.html`)

- Judul halaman: "Careers at VantageGrid West: Join the Agentic Finance Team • VantageGrid West".
- H1: "Where experience meets drive and creativity".
- Tombol: "Open Roles" (tujuan tidak dibuka; tidak ada daftar peran di halaman itu).
- "Our Culture" (isi detail: tidak tercatat).
- "Candidate Journey": 01 Phone Screening, 02 First Interview, 03 Professional Assessment, 04 Second Interview, 05 HR Interview.
- "Perks and Benefits":
  - "Career Path" (deskripsi: tidak tercatat)
  - "Working from Home" — "A hybrid working environment, with a WFH stipend"
  - "Growth" (deskripsi: tidak tercatat)
  - "Health" — "Medical, dental, and vision insurance offered."
  - "Financial Benefits" — "Equity and 401K for all employees."

## §8 KOMPONEN & INTERAKSI

- Header nav: tautan statis; dropdown ("Agents", "Solutions", "Company", "Knowledge Base") tidak dibuka — model interaksinya tidak terverifikasi.
- Hero pills: mengambang/blur, posisi berbeda-beda.
- "How it works": scroll-pinned / sticky scroll-driven — langkah berganti saat scroll, bukan carousel yang diklik.
- Outcomes: carousel dengan tombol previous/next (tidak diklik).
- "Meet the Agents" (Platform): carousel dengan marker "01 / 04" (tidak diklik).
- Blog: kotak pencarian + tombol filter + "Load More" (tidak diklik).
- Form kontak: satu form dengan 2 dropdown (lihat §7.16); tidak diisi/dikirim saat observasi.
- Cookie banner: dialog kanan bawah di setiap halaman; tombol tidak diklik.
- Tidak ada loader, tidak ada marquee, tidak ada headline kata berputar, tidak ada counter beranimasi yang terkonfirmasi.
- Efek hover: tidak tercatat (tidak diuji).

## §8A TABEL ANIMASI PER GERAKAN INDIVIDU

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pill hero mengambang ("Variance & Monitoring", "Reconciliation", "Matching", "Intercompany", "Close Coordination", "Journal Entry") | Saat halaman dimuat / terus-menerus | Pill muncul di posisi berbeda-beda dengan gaya blur/mengambang | tidak tercatat | V |
| 2 | "How it works" sticky scroll-driven — langkah 01 "Data" → 02 "Shadow Ledger" → 03 "Always-On Agents" → 04 "Close Management" | Scroll halaman | Langkah aktif berganti mengikuti scroll; section panjang dan menekan End tidak melompati section ini | tidak tercatat | V |
| 3 | Heading besar render kata-per-kata / scroll-reveal ("Move from doing the work to running the business.", "Autonomous. Accurate. Always ready.") | Scroll ke viewport | Heading muncul kata-per-kata saat masuk viewport | tidak tercatat | V |
| 4 | Cookie banner muncul kanan bawah ("We use cookies") | Saat halaman dimuat | Dialog muncul di kanan bawah di setiap halaman | 250ms ease (var --cc-modal-transition-duration; nilai .35s juga ada di CSS) | V |
| 5 | Carousel testimoni Outcomes — tombol previous/next | Klik tombol previous/next | Testimoni berganti (kontrol ada, tidak diklik saat observasi) | tidak tercatat | B |
| 6 | Carousel "Meet the Agents" — marker "01 / 04" | Klik kontrol carousel | Agen yang ditampilkan berganti (marker ada, tidak diklik saat observasi) | tidak tercatat | B |
| 7 | Counter "0" di samping "ERP Changes Required" | Saat masuk viewport (kemungkinan) | Angka "0" terlihat sebagai kemungkinan nilai awal counter; nilai akhir tidak tercatat | tidak tercatat | B |
| 8 | Filter blog — tombol filter kategori ("All", "Close & Reconciliation", dst.) | Klik tombol filter | Daftar artikel berubah (tidak diklik saat observasi) | tidak tercatat | B |
| 9 | Efek hover pada tombol/link/kartu | Hover | Tidak diuji saat observasi | tidak tercatat | B |
| 10 | Loader / preloader saat load halaman | Saat halaman dimuat | Tidak ada loader yang terlihat di load pertama maupun reload | tidak tercatat | X |
| 11 | Marquee / ticker berjalan | Terus-menerus | Tidak ada marquee yang teramati | tidak tercatat | X |
| 12 | Headline kata berputar (rotating words) | Terus-menerus | Tidak ada headline kata berputar yang teramati | tidak tercatat | X |
| 13 | Counter beranimasi yang terkonfirmasi (menghitung naik ke nilai akhir) | Scroll ke viewport | Tidak ada counter beranimasi yang terkonfirmasi; hanya angka "0" yang kemungkinan nilai awal (lihat #7) | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 9 gerakan.

## §9 ALUR

- Form kontak (`contact.html`): isi "First Name*" → "Last Name*" → "Business Email*" → "Phone Number*" → "Company Name*" → pilih "Job Title*" (dropdown 14 opsi) → pilih "Reason for contact*" (dropdown 4 opsi) → isi "Your message here*" → baca teks consent → klik "Submit". Form tidak diisi/dikirim saat observasi; pesan error/sukses tidak teramati.
- Blog: ketik di "Search articles" / klik tombol filter / klik "Load More" — perilaku hasil tidak teramati (tidak diklik).
- "Book a Demo": tombol ada di hero dan CTA; tujuan tidak dibuka.
- "Log in": tujuan tidak dibuka (di balik sign-in).

## §10 RESPONSIF

- Desktop (1919×998): terverifikasi, sesuai seluruh spesifikasi di atas.
- Tablet: tidak terverifikasi (tidak dicek).
- Mobile: tidak terverifikasi (tidak dicek).

## §11 YANG TIDAK ADA

- Tidak ada loader/preloader.
- Tidak ada harga, plan pricing, tier, atau tabel harga di halaman mana pun.
- Tidak ada video (tidak ada elemen `<video>`, tombol play, atau autoplay).
- Tidak ada marquee, headline kata berputar, atau counter beranimasi yang terkonfirmasi.
- Tidak ada form di homepage, About, Blog, Careers, atau Platform — form hanya ada di Contact.
- Tidak ada alamat pos, alamat email, atau nomor telepon sebagai teks di footer maupun di halaman Contact.
- Tidak ada pop-up atau modal lain selain cookie banner.
- Tidak ada daftar peran/lowongan di halaman Careers (hanya tombol "Open Roles").
- Tidak ada newsletter.

## §12 YANG BELUM PASTI

- Semua durasi animasi (pill hero, sticky "How it works", scroll-reveal, carousel): tidak tercatat.
- Nilai akhir counter di samping "ERP Changes Required": tidak tercatat (hanya angka "0" yang terlihat sebagai kemungkinan nilai awal).
- Statistik Outcomes selain "3x" / "Operational Efficiency": tidak tercatat.
- Kutipan testimoni Leanpay TERPOTONG di tampilan — jangan lengkapi; teks lengkapnya tidak terverifikasi.
- Paragraf "Beyond modern accounting" di About terpotong di tampilan; teks lengkapnya tidak terverifikasi.
- Lokasi "VantageGrid West around the world": tidak tercatat.
- Nama/logo "Backed by industry leaders": tidak terbaca sebagai teks, tidak terverifikasi.
- Deskripsi agen Bank Reconciliation Agents, Transaction Matching Agents, Trigger Agents: tidak tercatat.
- Detail isi "A New Operating Model for Accounting" ("The gap ERP was never meant to fill", "What makes Agentic Finance possible", "Finance has outgrown the ERP"): tidak tercatat.
- Deskripsi EPM di tabel perbandingan: tidak tercatat.
- Author beberapa artikel blog (lihat §7.15) dan judul artikel yang terpotong ("…"): tidak terverifikasi lengkap.
- Layout tablet/mobile: tidak terverifikasi.
- State hover: tidak tercatat (tidak diuji).
- Halaman/link yang TIDAK dibuka / TIDAK terverifikasi: menu dropdown (Agents, Solutions, Company, Knowledge Base), Resources, Case Studies, Events, Press Room, Security, halaman agen/solusi/ERP individual, tujuan "Open Roles", halaman artikel "Read More", "Manage preferences", Privacy Policy/Terms of Use, link sosial, apa pun di balik sign-in ("Log in"). Semua itu dicatat sebagai tidak terverifikasi dan di replika diarahkan ke `not-observed.html`.
- Warna hex dan detail font adalah perkiraan visual, bukan nilai dari stylesheet.
