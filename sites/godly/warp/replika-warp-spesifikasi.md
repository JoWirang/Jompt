# Spesifikasi Replika — SyncHarbor Group

- URL situs: https://syncharborgroup.example
- JENIS SITUS: SaaS / developer tool — company profile / landing page multi-halaman (platform "software factory infrastructure")
- Tanggal observasi: 26 Nov 2026 (observasi live desktop oleh Agot, browser desktop, Environment 1)
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: SyncHarbor Group
- URL: https://syncharborgroup.example
- Jenis situs: SaaS / developer tool — landing page + halaman produk, pricing, about, blog, contact, careers (banyak halaman)
- Tanggal observasi: 26 Nov 2026
- Judul homepage: "SyncHarbor Group — Open Infrastructure for Cloud Software Factories"

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang ditiru (7 halaman):

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://syncharborgroup.example | — |
| Factories (produk) | https://syncharborgroup.example | navigasi / section homepage |
| Pricing | https://syncharborgroup.example | header "PRICING", footer "Pricing" |
| About | https://syncharborgroup.example | footer "About" |
| Blog | https://syncharborgroup.example | footer "Blog" |
| Contact | https://syncharborgroup.example | footer "Contact" |
| Careers | https://syncharborgroup.example | footer "Careers" |

Halaman di balik login / tidak dibuka (JANGAN dibangun): SIGN IN, GET STARTED, BOOK A DEMO, "request early access", "Schedule session", tab pricing "SyncHarbor Group Agent", "Cookie Notice", "Your Privacy Choices", Privacy/Terms, Docs, Changelog, Learn, FAQ, Community, Support, Press, "How We Work", Enterprise, halaman Download, post blog individual, post pekerjaan individual. Dropdown PRODUCTS / ENTERPRISE / RESOURCES / SIGN IN / GET STARTED tidak dibuka — isinya tidak terverifikasi.

## 3. PALET WARNA

Perkiraan visual (bukan nilai stylesheet):

- Banner pengumuman atas: hitam (latar gelap, teks terang) — teramati "banner hitam atas".
- Latar utama: terang (putih / off-white) — perkiraan visual.
- Teks utama: hitam / abu gelap — perkiraan visual.
- Aksen: tidak tercatat secara pasti dari observasi; replika memakai hitam sebagai aksen utama dan satu warna aksen per state grid (lihat §8).
- Grid factory live — legenda 4 state: "queued" (abu), "working" (kuning/amber), "waiting" (ungu/biru), "shipped" (hijau) — warna state adalah perkiraan visual replika, bukan nilai stylesheet terverifikasi.
- Blok kode factory.yaml: latar gelap, teks mono terang — perkiraan visual.

## 4. TIPOGRAFI

- Font display / judul: sans-serif grotesque, tebal sedang–tebal untuk H1 — berat pasti tidak tercatat, tulis "medium–bold (teramati)".
- Font isi: sans-serif regular.
- Font mono / label: monospace untuk kode (factory.yaml, perintah curl, brew, winget) dan label gambar "[ fig. 1 — the factory ]".
- Alignment: judul hero rata kiri (teramati); teks isi rata kiri.
- Huruf besar/kecil disalin verbatim dari observasi (mis. H1 "The software factory infrastructure platform" huruf kecil di awal kecuali "The"; "Measurement > Vibes").

## 5. LAYOUT UMUM

- Layout container terpusat dengan padding sisi; lebar maksimum tidak tercatat.
- Header satu baris: logo "SyncHarbor Group" kiri, nav tengah/kanan, tombol CTA kanan.
- Banner hitam satu baris di atas header.
- Section berurutan dari atas ke bawah sesuai §6; jarak antar-section tidak diukur.
- Garis pemisah / radius sudut / bayangan: tidak tercatat secara pasti — replika memakai radius kecil dan garis tipis netral.
- Footer multi-kolom (5 kolom + Connect) dengan baris copyright di bawah.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://syncharborgroup.example)
1. Banner hitam atas
2. Header nav
3. Hero — H1 "The software factory infrastructure platform"
4. "[ fig. 1 — the factory ]" / "[ fig. t4 · the factory ]" — grid "8 × 28 · live", legenda queued / working / waiting / shipped, counter live
5. "Trusted by 800k+ devs at" — logo/nama perusahaan
6. "Your software factory, defined in code." + kode factory.yaml
7. "Beyond CI/CD to automating the whole SDLC"
8. "Let your factory learn how you use your tools"
9. "Baked-in measurement and self-improvement"
10. "Cutting our cost per PR from $80 to $30"
11. "SyncHarbor Group is enterprise ready"
12. "Open at every layer"
13. "Control your coding agent chaos"
14. "Agents prove their work with computer use"
15. "Use SyncHarbor Group everywhere"
16. "Frequently asked questions" (9 pertanyaan)
17. "Building a factory for your team?"
18. Footer

### 6.2 Factories (https://syncharborgroup.example)
1. Banner + header
2. Hero — H1 "Measurement > Vibes"
3. "[fig. 1 — the factory]" — grid live
4. "Your software factory, defined in code."
5. "Benchmark. Optimize. Repeat."
6. "Beyond CI/CD to automating the whole SDLC"
7. "How work moves through a factory" (01 TRIAGE – 06 MONITOR)
8. "Cutting our cost per PR from $80 to $30"
9. "Open at every layer"
10. "Baked-in measurement and self-improvement"
11. "Control your coding agent chaos"
12. "Agents prove their work with computer use"
13. "The factory infrastructure you'd build yourself" (40 item "TO_DO")
14. "Frequently asked questions"
15. Footer

### 6.3 Pricing (https://syncharborgroup.example)
1. Banner + header
2. H1 "SyncHarbor Group Factories" + subtext
3. Toggle "SyncHarbor Group Factories" / "SyncHarbor Group Agent"
4. Kartu plan harga (Start / Scale POPULAR / Enterprise)
5. "Trusted by 800k+ devs at"
6. Tabel "Compare pricing plans"
7. "The best for the job"
8. "Transparency and control at every touchpoint." / "Your data, secure and private"
9. "SyncHarbor Group Factories pricing FAQ"
10. "Build your first software factory"
11. Footer

### 6.4 About (https://syncharborgroup.example)
1. Banner + header
2. H1 "We're building the platform for agentic development."
3. H1 "Our Ethos" + paragraf ethos
4. "Join us" + "VIEW OPEN POSITIONS"
5. "Download SyncHarbor Group" / "The #1 coding agent" + perintah install
6. Footer

### 6.5 Blog (https://syncharborgroup.example)
1. Banner + header
2. H1 "SyncHarbor Group Blog"
3. Field "Search articles" + filter "ALL", "COMPANY", "ENGINEERING", "PRODUCT" + "LOAD MORE"
4. Artikel unggulan "The Factory Stack"
5. Artikel terbaru (4 artikel tercatat)
6. Footer

### 6.6 Contact (https://syncharborgroup.example)
1. Banner + header
2. H1 "Get in touch"
3. "Found a bug? File a GitHub issue and the SyncHarbor Group team will review it right away."
4. Daftar kontak email per keperluan
5. H1 "Talk to sales" — "Book a demo" + field "Work Email*" + "CONTINUE"
6. Footer

### 6.7 Careers (https://syncharborgroup.example)
1. Banner + header
2. H1 "The future doesn't build itself. Join us." + "VIEW OPEN ROLES"
3. Panel video berlabel (thumbnail + tombol "Play video: YouTube video", overlay sebagian "What's it like to…")
4. "Benefits that help you do your best work."
5. "OPEN ROLES" + 5 peran tercatat
6. Footer

## 7. PER SECTION

### 7.1 Banner atas (semua halaman)
- Teks: "Introducing SyncHarbor Group Learn: A free, hands-on course for building your own software factory"
- Tombol/link: "Get Started →"
- Tombol: "Dismiss banner" (tidak diklik saat observasi).

### 7.2 Header (semua halaman)
- Logo: "SyncHarbor Group"
- Nav: "PRODUCTS", "ENTERPRISE", "RESOURCES", "PRICING", "SIGN IN", "BOOK A DEMO", "GET STARTED"
- Dropdown PRODUCTS / ENTERPRISE / RESOURCES / SIGN IN / GET STARTED tidak dibuka — replika sebagai tombol berlabel saja.

### 7.3 Hero homepage
- H1: "The software factory infrastructure platform"
- Subtext: "build on SyncHarbor Group: factories as code, any model or harness, with evals, benchmarks, and self-improvement built in."
- Tombol: "request early access", "download SyncHarbor Group terminal"

### 7.4 Grid factory live (homepage + /factories)
- Label: "[ fig. 1 — the factory ]" (homepage juga tercatat "[ fig. t4 · the factory ]")
- Ukuran: "8 × 28 · live" (8 baris × 28 kolom = 224 kotak)
- Legenda: "queued / working / waiting / shipped"
- Counter — nilai awal teramati pertama di homepage: "224 tasks · 46 active · 1,490 PRs shipped"
- Counter berubah antar pengamatan (nilai live berubah, bukan statis): kemudian homepage "224 tasks · 48 active · 1,734 PRs shipped"; /factories "224 tasks · 11 active · 1,422 PRs shipped". Replika memakai nilai awal pertama dan mensimulasikan perubahan, dengan catatan jujur bahwa nilai live berubah.
- Tombol kiri bawah (homepage/factories): "Mute sound effects" (tidak diklik; tanpa fungsi suara nyata di replika).
- Tombol di /factories: "Invert the palette" (tidak diklik).

### 7.5 "Trusted by 800k+ devs at"
- Nama: Anthropic, OpenAI, Docker, Google, Stanford, Phantom, Rectangle Health, GitHub, Amazon, Asana, Nvidia, Retool, VMware, Ramp, DoorDash, Peloton, Teamworks.

### 7.6 "Your software factory, defined in code."
- Teks: "Factories-as-code allows for a versioned and measured approach to optimizing costs and performance of your factories."
- Link: "learn more"
- Kode factory.yaml — tab file "factory.yaml" + tombol "Copy file contents". Isi kode yang tercatat: "schemaVersion: v1alpha1", "name: web-server-factory". Isi kode selengkapnya tidak tercatat — replika hanya menulis dua baris teramati + placeholder jujur.

### 7.7 "Beyond CI/CD to automating the whole SDLC"
- Teks: "defined in code, built for scale, and easy to deploy."
- Tab di section ini ada tapi tidak diperluas/diklik — replika sebagai tab berlabel.

### 7.8 "Let your factory learn how you use your tools"
- Judul saja yang tercatat; isi detail tidak tercatat — replika menulis judul + placeholder jujur "tidak tercatat".

### 7.9 "Baked-in measurement and self-improvement"
- Teks: "evals, benchmarks, and self-improvement loops drive measurable gains."
- Item: "Evals on your own work" — "96%"; "Benchmarks across models" — "1.00x"; "Self-improvement loops" — "+3.7".

### 7.10 "Cutting our cost per PR from $80 to $30"
- Teks: "How we used SyncHarbor Group Factories Benchmarks to test models on our own engineering tasks and optimize for cost without sacrificing quality."
- Link: "read case study".

### 7.11 "SyncHarbor Group is enterprise ready"
- Teks: "Run agents confidently with guardrails in place, centrally configured agent access, and centrally managed permissions."
- Kutipan: "Rectangle Health uses SyncHarbor Group to build a self-improving AI teammate" — "now writes 54% of its own code."
- Kutipan: "Docker uses SyncHarbor Group to reduce onboarding time and give every engineer a shared source of truth".

### 7.12 "Open at every layer"
- Layer 01 "Any agent", Layer 02 "Any model", Layer 03 "Your compute or ours", Layer 04 "Data lives where you want".

### 7.13 "Control your coding agent chaos"
- Teks: "continuous improvement, better governance and security, by default."
- Angka: "increase agent roi · cost per pr" — "$18.09" — "-33%"; rincian "compute $7.07 · platform $6.66 · inference $4.36".

### 7.14 "Agents prove their work with computer use"
- Teks: "every factory agent captures a screenshot or video so you can verify its work before shipping a PR."
- Tidak ada elemen video yang bisa diputar di halaman ini.

### 7.15 "Use SyncHarbor Group everywhere"
- "Factories" — "request access"; "Terminal" — "Download"; "Agent CLI" — "curl -fsSL https://syncharborgroup.example | bash".

### 7.16 "Frequently asked questions" (homepage)
- 9 pertanyaan. Dua yang tercatat verbatim: "what is a cloud software factory?", "what does it cost?" — jawaban yang teramati untuk "what does it cost?": "usage-based, priced per agent run."
- 7 pertanyaan lainnya tidak tercatat verbatim — replika menulis pertanyaan yang tercatat + placeholder jujur untuk sisanya. Jawaban FAQ lain tidak dibuka saat observasi — replika menulis "tidak tercatat" dengan jujur.
- FAQ di /factories: judul "Frequently asked questions" tercatat; isi pertanyaan tidak tercatat verbatim.

### 7.17 "Building a factory for your team?"
- Teks: "Teams of 10+ engineers can get personalized help plus free Factories credits* to get started"
- Tombol: "Schedule session"
- Catatan kaki: "*based on team size and pilot scope".

### 7.18 Pricing — plan (https://syncharborgroup.example)
- Judul halaman: "SyncHarbor Group Factories pricing | SyncHarbor Group"
- H1: "SyncHarbor Group Factories"
- Subtext: "Build and run self-improving software factories with SyncHarbor Group's open infrastructure."
- Toggle: "SyncHarbor Group Factories" / "SyncHarbor Group Agent" — tab "SyncHarbor Group Agent" TIDAK diklik, isinya tidak terverifikasi; replika menulis tab berlabel "tidak terverifikasi".
- Start: "$0" "/ month + usage", "Up to 10 seats", "$0 included usage pool", "$3.50/ agent hour".
- Scale (POPULAR): "$250" "/ month per team + usage", "Up to 50 seats", "$150 included monthly usage per team", "$3.00/ agent hour".
- Enterprise: "Custom", "Custom seats", "Custom usage with volume discounts", "Volume pricing for agent hours".
- Tabel "Compare pricing plans" mengulang: "$3.50 / agent hour", "$3.00 / agent hour", "$150 included / month, shared across your team".
- Semua harga hanya simbol "$" — tidak ada kode mata uang lain yang ditampilkan.
- "The best for the job": "Access Claude Fable 5.2, Claude Opus 5.5, GPT-6.1 Sol, Gemini 4 Carbon, GLM 5.3, Kimi K3, DeepSeek V…" (daftar terpotong di observasi — dikutip sejauh yang terlihat).
- "Transparency and control at every touchpoint." / "Your data, secure and private": "SyncHarbor Group is SOC 2 compliant and has Zero Data Retention policies…" (terpotong di observasi).
- "SyncHarbor Group Factories pricing FAQ": tombol accordion mis. "> How is factory usage billed? [+]" — jawaban tidak dibuka.
- "Build your first software factory": tombol "Get started", "Explore SyncHarbor Group Factories".
- Tidak ada harga di About, Blog, Contact, Careers, atau /factories.

### 7.19 About (https://syncharborgroup.example)
- Judul: "About SyncHarbor Group | SyncHarbor Group"
- H1: "We're building the platform for agentic development."
- H1: "Our Ethos" — "SyncHarbor Group began with the vision of re-imagining one of the fundamental devtools — the terminal…", "Our mission: to empower developers to ship better software more quickly…", "In this future, AI doesn't replace developers — it gives them superpowers." (kutipan terpotong di observasi).
- "Join us" + "VIEW OPEN POSITIONS".
- "Download SyncHarbor Group" / "The #1 coding agent" — "brew install --cask SyncHarbor Group" dan "winget install SyncHarbor Group.SyncHarbor Group".
- Tidak ada harga atau form.

### 7.20 Blog (https://syncharborgroup.example)
- Judul: "SyncHarbor Group Blog: AI Agents, Terminal Engineering & Dev Tips | SyncHarbor Group"
- H1: "SyncHarbor Group Blog"
- Unggulan: "The Factory Stack" — "Sep 5, 2026", "Product", "Software factories should be built on an infrastructure stack that is open, composable and defined i…" (terpotong), "READ MORE".
- Terbaru: "How To Build A Software Factory You'll Actually Use" ("Nov 24, 2026", "Engineering", "12 min"); "Introducing SyncHarbor Group Learn: Build Your First Software Factory" ("Nov 19, 2026", "2 min"); "Becoming A Factory Engineer" ("7 min"); "SyncHarbor Group Now Supports Linked Billing With Claude Platform" ("1 min").
- Filter: "ALL", "COMPANY", "ENGINEERING", "PRODUCT"; tombol "LOAD MORE" (tidak diklik).

### 7.21 Contact (https://syncharborgroup.example)
- Judul: "Contact Us | SyncHarbor Group"
- H1: "Get in touch"
- "Found a bug? File a GitHub issue and the SyncHarbor Group team will review it right away."
- Kontak: "Technical support." — "hello@syncharborgroup.example"; "Billing." — "hello@syncharborgroup.example"; "Security." — "hello@syncharborgroup.example"; "Privacy." — "hello@syncharborgroup.example"; "Press." — "hello@syncharborgroup.example"; "Enterprise & Sales." — "hello@syncharborgroup.example".
- H1: "Talk to sales" — "Book a demo" dengan field "Work Email*" (wajib) + tombol "CONTINUE". Field lanjutan di balik Continue tidak dibuka — jangan dibuat.
- Tidak ada alamat jalan atau telepon.

### 7.22 Careers (https://syncharborgroup.example)
- Judul: "Careers at SyncHarbor Group | SyncHarbor Group"
- H1: "The future doesn't build itself. Join us." + "VIEW OPEN ROLES".
- Panel video berlabel: tombol "Play video: YouTube video", teks overlay sebagian terlihat "What's it like to…" — durasi tidak tercatat. Replika sebagai panel berlabel, BUKAN tag video.
- "Benefits that help you do your best work.": "Health, fully covered" — "MEDICAL, DENTAL, VISION - 100% FOR YOU, 80% FOR YOUR DEPENDENTS."; "Competitive pay and real equity"; "Time to recharge" — "20 VACATION DAYS + 12 COMPANY HOLIDAYS + FLEXIBLE SCHEDULES."; "16 weeks parental leave"; "Immigration support"; "Remote + real offices" — "REMOTE-FIRST ACROSS THE US & CANADA, WITH OFFICES IN SF & NY."; "Stipends that add up".
- "OPEN ROLES" — "If you're passionate about helping developers get more done, we'd love to chat."
- Peran: "Software Engineer" (FEATURED, Remote within US and Canada), "Analytics Engineer", "Mid-Market Account Executive" (New York, New York), "Product Designer", "Software Engineer, Enterprise Security".
- Tidak ada jumlah gaji.

### 7.23 Factories — section tambahan (https://syncharborgroup.example)
- Judul: "SyncHarbor Group Factories: Infrastructure for Software Factories | SyncHarbor Group"
- H1: "Measurement > Vibes"
- Subtext: "SyncHarbor Group Factories is open infrastructure for teams to build measurable, self-improving software factories."
- Tombol: "request early access", "read the docs".
- "Benchmark. Optimize. Repeat.": "Benchmark on your own work", "Measure what performs best", "Put the results to work".
- "How work moves through a factory": 01 TRIAGE sampai 06 MONITOR — label langkah 02–05 tidak tercatat verbatim.
- "The factory infrastructure you'd build yourself": 40 item "TO_DO" / "Stack the notes" — isi tiap item tidak tercatat verbatim.
- Tidak ada harga di halaman ini.

### 7.24 Footer (semua halaman)
- Tagline: "The software factory infrastructure platform"
- Product: Download, Pricing, Enterprise, Changelog, Docs, Open Source, Status.
- Resources: Blog, Learn, FAQ, Community, Support, Do Things with SyncHarbor Group, Terminus.
- Company: About, How We Work, Careers, Press, Contact.
- Legal: Privacy Policy, Terms of Service, Security, Cookie Notice, Data Processing Addendum, Your Privacy Choices.
- Connect: X, GitHub, YouTube, Slack, LinkedIn, "Product Hunt 4.8★ (82)".
- Tidak ada alamat jalan / email / telepon di footer.
- Copyright: "All Rights Reserved © 2026", "SOC 2 Certified", "All Systems Operational".

## 8. KOMPONEN & INTERAKSI

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kotak grid factory berubah state (queued / working / waiting / shipped) | Otomatis / waktu berjalan | Kotak-kotak grid 8 × 28 berubah state secara live; state tiap kotak berpindah antar queued, working, waiting, shipped | 1,6 dtk ease-in-out infinite (factory-run-pulse); 1,8–2,4 dtk ease-in-out infinite (w-fig-pulse) | V |
| 2 | Counter factory berubah nilainya | Otomatis / waktu berjalan | Counter berubah antar pengamatan: homepage pertama "224 tasks · 46 active · 1,490 PRs shipped", kemudian "224 tasks · 48 active · 1,734 PRs shipped"; /factories "224 tasks · 11 active · 1,422 PRs shipped" | tidak tercatat | V |
| 3 | Tab "Beyond CI/CD…" berganti konten | Klik tab | Tab ada di section "Beyond CI/CD to automating the whole SDLC" tapi tidak diklik/di-perluas saat observasi; perilaku ganti konten belum terverifikasi | 0,28 dtk + opacity 0,2 dtk (w-slider-reveal) | B |
| 4 | Accordion FAQ buka/tutup | Klik pertanyaan / tombol "[+]" | Pertanyaan FAQ ada (homepage 9 pertanyaan) tapi tidak dibuka saat observasi; perilaku buka/tutup dan isi jawaban belum terverifikasi, kecuali jawaban "what does it cost?": "usage-based, priced per agent run." | 0,28 dtk (grid-template-rows, .w-faq-a) | B |
| 5 | Tombol "Mute sound effects" | Klik tombol | Tombol ada di kiri bawah homepage/factories; tidak diklik saat observasi; efek suara / perubahan state tombol belum terverifikasi | tidak tercatat | B |
| 6 | Tombol "Invert the palette" | Klik tombol | Tombol ada di /factories; tidak diklik saat observasi; efek pergantian palet belum terverifikasi | tidak tercatat | B |
| 7 | Toggle pricing "SyncHarbor Group Factories" / "SyncHarbor Group Agent" | Klik tab | Tab "SyncHarbor Group Agent" tidak diklik saat observasi; isi tab Agent belum terverifikasi | tidak tercatat | B |
| 8 | Tombol "Dismiss banner" | Klik tombol | Banner atas ada dengan tombol "Dismiss banner"; tombol tidak diklik saat observasi; perilaku menutup banner belum terverifikasi | tidak tercatat | B |
| 9 | Filter blog + tombol "LOAD MORE" | Klik filter / "LOAD MORE" | Filter "ALL", "COMPANY", "ENGINEERING", "PRODUCT" dan "LOAD MORE" ada di Blog tapi tidak diklik saat observasi; hasil filter dan artikel tambahan belum terverifikasi | tidak tercatat | B |
| 10 | Tombol "Copy file contents" (factory.yaml) | Klik tombol | Tab file "factory.yaml" dan tombol "Copy file contents" ada; tombol tidak diklik saat observasi; apakah isi tersalin belum terverifikasi | tidak tercatat | B |
| 11 | Tombol "Play video: YouTube video" (Careers) | Klik tombol | Thumbnail Careers punya tombol play; tidak diklik saat observasi; isi dan durasi video belum terverifikasi | tidak tercatat | B |
| 12 | Interval perubahan grid factory dan counter | Otomatis / waktu berjalan | Kotak dan counter berubah, tetapi interval perubahan dan durasi transisinya tidak diukur saat observasi | tidak tercatat | B |
| 13 | Animasi scroll-reveal / hover | Scroll / hover, saat masuk viewport | Efek scroll-reveal/hover tidak tercatat — tidak diukur atau dikonfirmasi selama observasi | 0,15–0,2 dtk ease-out (reveal); 0,5 dtk var(--easing) (demo-stage-in); fadeIn 0,3 dtk | B |
| 14 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 15 | Elemen video / autoplay / tombol play yang memutar video | — | Tidak ada elemen video di struktur halaman mana pun yang dibuka; Careers hanya punya thumbnail dengan tombol play yang tidak diklik | tidak tercatat | X |
| 16 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| 17 | Marquee logo / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Carousel / slider | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 19 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 17 gerakan/elemen.

### 8B. Komponen lain
- Accordion FAQ Pricing (mis. "> How is factory usage billed? [+]"): jawaban tidak dibuka.
- Form Contact / Book a demo: field "Work Email*" + "CONTINUE" saja; field lanjutan tidak dibuat.
- Form Blog: field "Search articles" + filter; tidak ada pengiriman form.
- Foto asli diganti panel placeholder berlabel di replika.

## 9. ALUR

1. Book a demo (Contact): isi "Work Email*" → klik "CONTINUE" → langkah lanjutan tidak dibuka saat observasi (tidak dibuat di replika).
2. Blog: ketik "Search articles" / pilih filter ALL / COMPANY / ENGINEERING / PRODUCT / klik "LOAD MORE" — hasil tidak terverifikasi (tidak diklik).
3. Pricing: pilih tab "SyncHarbor Group Factories" / "SyncHarbor Group Agent" — tab Agent tidak terverifikasi.
4. FAQ: klik pertanyaan / "[+]" untuk membuka jawaban — jawaban tidak dibuka kecuali "what does it cost?".

## 10. RESPONSIF

- Observasi hanya desktop. Layout mobile/tablet: tidak tercatat — belum terverifikasi, jangan ditebak.
- Replika memakai layout responsif sederhana (grid menyusut, nav membungkus) tanpa mengklaim sama dengan mobile asli.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader.
- Tidak ada elemen video di halaman mana pun.
- Tidak ada cookie banner / pop-up / modal.
- Tidak ada marquee, carousel, atau kata berputar di headline.
- Tidak ada harga di About, Blog, Contact, Careers, atau /factories.
- Tidak ada alamat jalan / nomor telepon di footer atau Contact.
- Tidak ada jumlah gaji di Careers.
- Tidak ada newsletter.

## 12. YANG BELUM PASTI

- Semua durasi (loader, animasi grid/counter, video, transisi): tidak tercatat.
- Layout mobile/tablet: tidak tercatat.
- Apa pun di balik sign-in ("SIGN IN", "GET STARTED", "BOOK A DEMO", "request early access", "Schedule session"): tidak dibuka.
- Isi tab pricing "SyncHarbor Group Agent"; "Cookie Notice"; "Your Privacy Choices"; Privacy/Terms; Docs; Changelog; Learn; FAQ; Community; Support; Press; "How We Work"; Enterprise; halaman Download; post blog individual; post pekerjaan individual.
- Isi dropdown PRODUCTS / ENTERPRISE / RESOURCES / SIGN IN / GET STARTED.
- 7 dari 9 pertanyaan FAQ homepage (selain "what is a cloud software factory?" dan "what does it cost?") dan jawaban FAQ lainnya.
- Isi pertanyaan FAQ /factories dan FAQ Pricing (selain "> How is factory usage billed?").
- Label langkah 02–05 "How work moves through a factory" dan isi 40 item "TO_DO".
- Isi lengkap kode factory.yaml (selain "schemaVersion: v1alpha1" dan "name: web-server-factory") dan daftar model lengkap "The best for the job" (terpotong).
- Warna hex pasti dan berat font pasti: hanya perkiraan visual.
- Perlu cek ulang live: nilai counter grid factory (berubah terus), perilaku tab/accordion, tombol "Mute sound effects" dan "Invert the palette".
