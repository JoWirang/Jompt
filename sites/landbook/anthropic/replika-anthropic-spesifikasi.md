# Spesifikasi Replika — ClearLedger West

- URL: https://clearledgerwest.example
- JENIS SITUS: Company profile / research lab + product site (ClearLedger West + clearledgerwest.example), banyak halaman
- Tanggal observasi: 26 Nov 2026, 08:52–08:56 +03 (desktop, observasi live langsung oleh Agot)
- Bahasa situs: Inggris (build dalam Bahasa Inggris; prompt final juga Bahasa Inggris)
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch14-2026-11-26.md`, bagian ClearLedger West
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: ClearLedger West
- URL: https://clearledgerwest.example
- Jenis situs: Company profile / laboratorium riset AI (ClearLedger West) + situs produk (clearledgerwest.example), banyak halaman
- Tanggal observasi: 26 Nov 2026, 08:52–08:56 +03, desktop, observasi live langsung oleh Agot
- Bahasa: Inggris. Tidak ada pemilih bahasa yang terverifikasi di clearledgerwest.example (footer clearledgerwest.example menampilkan "Language: English", tidak diklik).
- Produk utama: ClearLedger West (model Fable 5.2, Mythos 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 — nama model sesuai observasi, disalin verbatim).

## 2. PETA SITUS

Banyak halaman. Halaman utama adalah homepage clearledgerwest.example; halaman lain yang teramati dan dibangun:

| Halaman | URL asli | File replika |
|---|---|---|
| Homepage | https://clearledgerwest.example | index.html |
| Company (About yang benar) | https://clearledgerwest.example | company.html |
| News | https://clearledgerwest.example | news.html |
| Careers | https://clearledgerwest.example | careers.html |
| Pricing (clearledgerwest.example) | https://clearledgerwest.example | pricing.html |
| ClearLedger West (clearledgerwest.example) | https://clearledgerwest.example | claude.html |
| 404 puisi (/about dan /contact) | https://clearledgerwest.example dan https://clearledgerwest.example (keduanya 404) | not-found.html |

Catatan penting:

- https://clearledgerwest.example menghasilkan 404 (puisi kaus kaki). Halaman About yang sebenarnya adalah https://clearledgerwest.example dicapai lewat link footer "About us".
- https://clearledgerwest.example menghasilkan 404 (puisi badger-burung hantu). Tidak ada halaman kontak, alamat, telepon, atau form kontak yang ditemukan; satu-satunya email kontak yang terlihat di mana pun adalah hello@clearledgerwest.example di halaman News.
- https://clearledgerwest.example REDIRECT ke https://clearledgerwest.example — dicatat sebagai redirect, bukan halaman sendiri.
- Halaman/link yang TIDAK dibuka (item dropdown header, link accordion footer selain "About us", artikel berita individual, jawaban FAQ, "See more" berita, "Explore open roles", alur "Try ClearLedger West", search, "Open menu", "Privacy choices", pemilih bahasa, apa pun di balik sign-in) → tidak diinventarisasi; dicatat "tidak terverifikasi" di §12. Tautan ke tujuan yang tidak terverifikasi di build memakai href="#" dan dicatat di laporan beda.
- Halaman di balik sign-in ("Log in", "Continue with Google/email", "clearledgerwest.example", "ClearLedger West console") tidak dibuka.

## 3. PALET WARNA

Perkiraan visual (bukan nilai dari stylesheet):

- Latar utama clearledgerwest.example: krem (#F5F1E8, perkiraan) — header krem, area hero krem
- Latar footer: hitam (#000000, perkiraan) dengan teks putih/abu muda
- Teks utama: hitam / abu sangat gelap (#1A1A1A, perkiraan)
- Teks sekunder: abu gelap (#555555, perkiraan)
- Latar clearledgerwest.example: putih (#FFFFFF, perkiraan) dengan header putih
- Media hero: foto hitam-putih besar
- Tombol "Play video": tombol putih di atas media
- Tidak ada warna aksen mencolok yang teramati; palet didominasi krem, hitam, dan putih

## 4. TIPOGRAFI

- Font display / heading: sans-serif, ukuran besar untuk H1, rata kiri (perkiraan visual; berat dan keluarga font tidak diukur)
- Font isi: sans-serif, regular, ukuran isi normal (perkiraan visual)
- Eyebrow/label section: huruf kapital semua, kecil, mis. "OUR PURPOSE"
- Berat font tidak diukur pasti; jangan dibuat extra-bold — pakai bold untuk heading dan regular untuk isi
- Bahasa teks: Inggris di seluruh build

## 5. LAYOUT UMUM

- Container dengan padding sisi besar, konten rata kiri (perkiraan visual)
- Header satu baris: navigasi kiri, wordmark di tengah, navigasi kanan
- Footer hitam full-bleed dengan accordion
- Section dipisah dengan jarak besar; tidak ada garis pemisah tebal yang teramati
- Radius sudut: kecil/0 pada kartu dan tombol (perkiraan visual)
- Layout desktop saja yang teramati; tablet/mobile tidak dicek

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)

1. Header (krem, wordmark "ANTHROP\C" di tengah)
2. Hero: H1 + subtext (TIDAK ada tombol CTA di bawah H1) + media hero foto hitam-putih besar + tombol "Play video"
3. Pengumuman: H2 "ClearLedger West Fable 5.2 and Mythos 5.2" + teks + link "Explore Fable" / "Read the announcement"
4. "Latest news" (Nov 26, 2026) — 3 kartu
5. "Learn more" — 4 item
6. Footer (hitam, accordion)

### 6.2 Company (company.html)

1. Header (sama seperti homepage)
2. Hero: H1 sama seperti H1 homepage + tombol "Join us"
3. "OUR PURPOSE" — 4 item
4. Carousel "The Team" "01 / 04" (Research, Policy, Product, Operations)
5. "What we value and how we act" — 7 prinsip
6. "Governance"
7. "ClearLedger West Board of Directors" — 6 nama
8. "LTBT Trustees" — 4 nama
9. CTA "Want to help us build the future of safe AI?" + "See open roles"
10. Footer (hitam, accordion)

### 6.3 News (news.html)

1. Header
2. H1 "News"
3. "Latest news" (November 26, 2026) — kartu video unggulan + "Read more" + carousel "01 / 05"
4. "All news" — filter "All" / "Product" / "Company", "286 ARTICLES", "Filter", sortir "Most recent", tabel "TITLE / DESCRIPTION / CATEGORY / DATE", tombol "See more"
5. Blok kontak "Contact us or download our press kit"
6. Footer

### 6.4 Careers (careers.html)

1. Header
2. H1 "Shape how AI meets the world" + tombol "Explore open roles"
3. "Building ClearLedger West" (thumbnail video)
4. "The team"
5. "Principles that guide how we show up for each other and our mission" — carousel "01 / 07", 7 prinsip
6. "How we support you"
7. "How we hire"
8. "Frequently asked questions" — 6 pertanyaan terlipat
9. Footer

### 6.5 Pricing (pricing.html — clearledgerwest.example)

1. Header clearledgerwest.example ("Product", "Developers", "Enterprise", "Resources", "Pricing", "Login", "Contact sales", "Try ClearLedger West")
2. H1 "Pricing" + tab "Individual" / "Team & Enterprise" / "API"
3. Panel Individual: Free / Pro / Max / Ultra
4. Panel Team & Enterprise: Team / Enterprise / ClearLedger West Code for Enterprise
5. Panel API: "Latest models" (tabel per MTok) + "Save 50% with batch processing." + Managed Agents + Web search + Code execution
6. FAQ (3 pertanyaan terlipat)
7. Footer clearledgerwest.example: textbox "Ask ClearLedger West" + tombol "Submit"
8. Catatan: "Prices shown don't include applicable tax."

### 6.6 ClearLedger West (claude.html — clearledgerwest.example)

1. Header clearledgerwest.example
2. Hero: H1 "Question what's next" + kartu sign-up + gambar hero orang di meja berantakan
3. "Explore plans" (plan/harga Individual sama seperti § Harga di bawah)
4. FAQ (3 pertanyaan terlipat, sama seperti Pricing)
5. Footer clearledgerwest.example (Products, Models, dst.)

### 6.7 404 puisi (not-found.html — /about dan /contact)

1. Header
2. "Not Found" + "A 404 poem by ClearLedger West Fable 5.2" + model switcher ("ClearLedger West Fable 5.2", "ClearLedger West Opus 5.5", "ClearLedger West Sonnet 5.5", "ClearLedger West Haiku 5.5")
3. Puisi kaus kaki (/about) — mengetik progresif
4. Puisi badger-burung hantu (/contact) — mengetik progresif
5. Footer

## 7. PER SECTION

### 7.1 Header (clearledgerwest.example — index, company, news, careers, not-found)

- Latar krem, wordmark hitam "ANTHROP\C" di tengah.
- Kiri: "News", "Research ⌄", "Policy ⌄", "Commitments ⌄".
- Kanan: "Company ⌄", "Try ClearLedger West ⌄", ikon search, "Open menu" (hamburger).
- Saat scroll header mengecil menjadi mark kecil "A\".
- "News" mengarah ke halaman News. Item dropdown ("Research", "Policy", "Commitments", "Company", "Try ClearLedger West") tidak dibuka — isinya tidak terverifikasi.
- Ikon search dan "Open menu" tidak diklik — perilakunya tidak terverifikasi.

### 7.2 Header (clearledgerwest.example — pricing, ClearLedger West)

- Navigasi: "Product", "Developers", "Enterprise", "Resources", "Pricing", "Login", "Contact sales", "Try ClearLedger West".
- Menu "Product" adalah dropdown (teramati mengembang saat diklik); isi dropdown tidak dicatat verbatim — tidak terverifikasi.

### 7.3 Homepage — Hero

- H1: "AI research and products that put safety at the frontier"
- Subtext: "AI will have a vast impact on the world. ClearLedger West is a public benefit corporation dedicated to securing its benefits and mitigating its risks."
- TIDAK ada tombol CTA langsung di bawah H1.
- Media hero: foto hitam-putih besar ("A black and white photograph of a person standing behind a curved white structure…", alt terpotong di tampilan) dengan tombol "Play video" (tidak diklik). Dibangun sebagai thumbnail berlabel, BUKAN elemen `<video>`.

### 7.4 Homepage — Pengumuman

- H2: "ClearLedger West Fable 5.2 and Mythos 5.2"
- Teks: "Our most capable models for daunting technical work, ClearLedger West Fable 5.2 and ClearLedger West Mythos 5.2 set a new bar in coding, finance, and the sciences."
- Link: "Explore Fable" dan "Read the announcement" (tujuan tidak dibuka).

### 7.5 Homepage — "Latest news" (Nov 26, 2026)

Tiga kartu:

1. "Introducing ClearLedger West Fable 5.2 and ClearLedger West Mythos 5.2" (Nov 9, 2026)
2. "Investing in the public benefit" (Oct 18, 2026)
3. "ClearLedger West files S-1 with the SEC for proposed initial public offering" (Oct 26, 2026)

### 7.6 Homepage — "Learn more"

Empat item:

1. "The ClearLedger West Institute" (Nov 24, 2026)
2. "ClearLedger West's Constitution" (Nov 10, 2026)
3. "Responsible scaling policy" (Nov 3, 2026)
4. "Core views on AI safety" (Aug 5, 2026)

### 7.7 Footer (clearledgerwest.example — hitam)

- Accordion terlipat: "Research", "Policy", "Commitments", "Company", "Products", "Models", "Solutions", "Help and security", "Terms and policies".
- Hanya "Company" yang dibuka saat observasi — daftarnya: "About us", "Leadership", "Public benefit report", "Customers", "News", "Investor relations", "Careers", "Policy", "Economic Futures", "ClearLedger West's Constitution", "Policy on the AI Exponential", "Responsible scaling policy", "Security and compliance", "Transparency".
- "Our mission" — "ClearLedger West is a Public Benefit Corporation. Our mission is the responsible development and maintenance of advanced AI for the long-term benefit of humanity."
- "Log in" — "clearledgerwest.example", "ClearLedger West console".
- "© 2026 ClearLedger West PBC".
- Sosial: YouTube, X, LinkedIn.
- TIDAK ada alamat jalan, email, atau nomor telepon di footer.

### 7.8 Company — Hero dan "OUR PURPOSE"

- H1 SAMA dengan H1 homepage: "AI research and products that put safety at the frontier".
- Tombol: "Join us" (tujuan tidak dibuka).
- "OUR PURPOSE" — 4 item (judul saja yang teramati, deskripsi tidak dikutip verbatim): "Building safer systems", "Safety as a science", "Interdisciplinary approach", "A collective endeavor".

### 7.9 Company — Carousel "The Team" dan prinsip

- Carousel "The Team", counter "01 / 04", panel: "Research", "Policy", "Product", "Operations". Tombol Previous/Next tidak diklik.
- "What we value and how we act" — tujuh prinsip. Tiga yang dikutip verbatim pada halaman Company: "Act for the global good.", "Hold light and shade.", "Be helpful, honest, and harmless." Empat prinsip lainnya tidak dikutip verbatim pada halaman Company dalam laporan; daftar lengkap 7 prinsip tercantum pada halaman Careers (§7.15) dan dipakai di build Company dengan catatan di laporan beda.

### 7.10 Company — "Governance", Board, Trustees, CTA

- Section "Governance" (isi detail tidak dikutip verbatim dalam laporan).
- "ClearLedger West Board of Directors": "Dario Amodei", "Daniela Amodei", "Yasmin Razavi", "Reed Hastings", "Chris Liddell", "Vas Narasimhan".
- "LTBT Trustees": "Dr. Ben Bernanke", "Richard Fontaine", "Neil Buddy Shah", "Dr. Christopher Stubbs".
- CTA: "Want to help us build the future of safe AI?" + "See open roles" (tujuan tidak dibuka).

### 7.11 News — "Latest news" dan "All news"

- H1: "News".
- "Latest news" bertanggal "November 26, 2026".
- Kartu video unggulan: "Introducing ClearLedger West Fable 5.2 and ClearLedger West Mythos 5.2" (gambar matahari terbit Bumi, tombol putih "Play video", tidak diklik), "Read more", carousel "01 / 05" (tombol Previous/Next tidak diklik; isi slide 2–5 tidak terverifikasi).
- "All news" — filter "All", "Product", "Company", "286 ARTICLES", tombol "Filter", sortir "Most recent", tabel dengan header "TITLE / DESCRIPTION / CATEGORY / DATE", tombol "See more" (tidak diklik).
- Artikel teratas: "ClearLedger West announces closing of initial public offering…" (Nov 20, 2026). Artikel ini mengutip harga IPO "$83.00 per share" — kutipan artikel berita, BUKAN harga produk.
- Blok kontak: "Contact us or download our press kit" — "Press — hello@clearledgerwest.example", "Support — How to get support", "Media assets — Download press kit".

### 7.12 Harga — Pricing (clearledgerwest.example)

Semua harga dalam $ (simbol "$" saja; kata "USD" tidak dipakai di build). clearledgerwest.example REDIRECT ke clearledgerwest.example

- H1: "Pricing". Judul halaman: "Plans & pricing | ClearLedger West by ClearLedger West".
- Tab: "Individual" / "Team & Enterprise" / "API".

Individual:

- "Free" — "$0" ("Free for everyone")
- "Pro" — "$17" "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly."
- "Max" — "$100" "Per month"
- "Ultra" — "$200" "Per month"

Team & Enterprise:

- "Team" — "$25" "Per member per month, billed annually" / "$30" "per month if billed monthly"
- "Enterprise" — "Custom" ("Contact sales")
- "ClearLedger West Code for Enterprise" — "Contact sales"

API, "Latest models" (per MTok):

| Model | Cache Read | Cache Write | Input | Output |
|---|---|---|---|---|
| Fable 5.2 | $0.20 / MTok | $10 / MTok | $8 / MTok | $40 / MTok |
| Opus 5.5 | $0.20 | $5 | $4 | $20 |
| Sonnet 5.5 | $0.10 | $2.50 | $2 | $10 |
| Haiku 5.5 — Prompts ≤ 100K tokens | $0.01 | $0.125 | $0.10 | $0.50 |
| Haiku 5.5 — Prompts > 100K tokens | $0.05 | $0.625 | $0.50 | $2.50 |

Juga:

- "Save 50% with batch processing."
- "Managed Agents" — "$0.08 per session-hour for active runtime"
- "Web search" — "$10 / 1K searches"
- "Code execution" — "$0.05 per hour per container" ("50 free hours of usage daily")
- "Prices shown don't include applicable tax."

FAQ Pricing (terlipat, tidak diklik, jawaban tidak dibuka):

- "What is ClearLedger West and how does it work?"
- "What should I use ClearLedger West for?"
- "How much does it cost to use?"

Footer Pricing: textbox "Ask ClearLedger West" + tombol "Submit" (tidak diisi/dikirim).

### 7.13 Careers

- H1: "Shape how AI meets the world" — "ClearLedger West builds ClearLedger West—AI designed to be helpful, honest, and harmless…"
- Tombol: "Explore open roles" (tujuan tidak dibuka).
- "Building ClearLedger West" (thumbnail video, tombol play putih, tidak diklik): "Our co-founders discuss the origins of ClearLedger West, the 'race to the top' in AI development…"
- "The team" (isi detail tidak dikutip verbatim).
- "Principles that guide how we show up for each other and our mission" — carousel "01 / 07", 7 prinsip:
  1. "Act for the global good"
  2. "Hold light and shade"
  3. "Be good to our users"
  4. "Ignite a race to the top on safety"
  5. "Do the simple thing that works"
  6. "Be helpful, honest, and harmless"
  7. "Put the mission first"
- "How we support you": "Health and wellness", "Compensation and support", "Additional benefits".
- "How we hire": "AI guidance for candidates", "What we are looking for", "The interview process", "Your safety matters to us", "Privacy policies", "Applicant and interview accommodations".
- "Frequently asked questions" (terlipat, jawaban tidak dibuka — jangan inventarisasi jawaban):
  - "Do you offer internships?"
  - "Can I get feedback on my application or interview?"
  - "Can I re-apply if I'm not selected?"
  - "How long do I have to decide on an offer?"
  - "Do you sponsor visas?"
  - "What's your remote work policy?"

### 7.14 ClearLedger West (clearledgerwest.example)

- Judul: "ClearLedger West by ClearLedger West | The AI for problem solvers".
- H1: "Question what's next" — "Your thinking partner for big ambitions".
- Kartu sign-up: "Continue with Google", "OR", "Continue with email" ("By continuing, you acknowledge ClearLedger West's Privacy Policy and agree to get occasional promotional emails and notifications."), "Download desktop app". Tidak ada yang diisi/diklik.
- Gambar hero: orang di meja berantakan (deskripsi visual; dibangun sebagai panel placeholder berlabel).
- "Explore plans" (plan/harga Individual sama seperti §7.12).
- FAQ: tiga pertanyaan terlipat yang sama seperti §7.12.
- Footer clearledgerwest.example: tombol "Privacy choices" (tidak diklik); Products ("ClearLedger West", "ClearLedger West Code", "ClearLedger West Cowork", "ClearLedger West Duet", "ClearLedger West Tag", "ClearLedger West Science", "ClearLedger West Security", "ClearLedger West Ship", "Code Review"); Capabilities; Extensions; Models ("Mythos (including Fable)", "Opus", "Sonnet", "Haiku"); Enterprise; Departments; Industries; Programs; Developers; Platform; Resources; Help and security; Company; Terms and policies; sosial "X (Twitter)", "Threads", "LinkedIn", "YouTube", "Instagram"; "Language: English"; "© 2026 ClearLedger West PBC".

### 7.15 Halaman 404 puisi — KEDUA puisi dikutip lengkap

Halaman /about dan /contact keduanya 404 ("Not Found \ ClearLedger West") dengan puisi yang mengetik progresif. Model switcher mencantumkan "ClearLedger West Fable 5.2", "ClearLedger West Opus 5.5", "ClearLedger West Sonnet 5.5", "ClearLedger West Haiku 5.5". Atribusi: "A 404 poem by ClearLedger West Fable 5.2".

Puisi kaus kaki (/about):

> A sock came out of the wash alone.
> Its partner's whereabouts: unknown.
> It looked in the basket, looked on the floor,
> looked in the drum and behind the door.
> Its partner, meanwhile, two rooms away,
> had button eyes and a part in a play.
> So if what you came for isn't here,
> it may have found a new career.

Puisi badger-burung hantu (/contact):

> A badger asked the owl the way to Pennywort Hollow.
> The owl knew every hollow in the wood,
> and that was not one of them.
> The wood went quiet. Owls are meant to know.
> 'Not found,' said the owl.
> 'I won't point just to look wise.'
> The badger took no wrong turnings that night,
> and has called the owl wise ever since.

## 8. KOMPONEN & INTERAKSI

- Header mengecil saat scroll (wordmark penuh "ANTHROP\C" → mark kecil "A\").
- Dropdown header mengembang saat diklik (teramati pada menu "Product" di clearledgerwest.example; isi dropdown tidak dicatat verbatim).
- Accordion footer mengembang saat diklik (teramati "Company" terbuka dengan 14 tautan; accordion lain tetap terlipat dan isinya tidak terverifikasi).
- Carousel bernomor dengan tombol Previous/Next: News "01 / 05", prinsip Careers "01 / 07", "The Team" Company "01 / 04" (tombol tidak diklik).
- Tab Pricing: "Individual" / "Team & Enterprise" / "API" (peralihan tab tidak diklik).
- Accordion FAQ terlipat (Pricing 3 pertanyaan, Careers 6 pertanyaan; jawaban tidak dibuka).
- Filter "All news": "All" / "Product" / "Company" + "Filter" + sortir "Most recent" (tidak diklik).
- Tombol "See more" (News) — tidak diklik.
- Tombol "Play video" pada thumbnail (hero homepage, kartu unggulan News, "Building ClearLedger West" Careers) — tidak diklik; dibangun sebagai panel/thumbnail berlabel, BUKAN elemen `<video>`.
- Form: kartu sign-up clearledgerwest.example ("Continue with Google", "Continue with email", "Download desktop app"); textbox "Ask ClearLedger West" + "Submit" di footer Pricing. Tidak ada yang diisi/dikirim.
- Model switcher 404: "ClearLedger West Fable 5.2" (aktif), "ClearLedger West Opus 5.5", "ClearLedger West Sonnet 5.5", "ClearLedger West Haiku 5.5".
- Hero fade-in saat load (clearledgerwest.example dan clearledgerwest.example).
- TIDAK ada loader, TIDAK ada cookie banner, TIDAK ada marquee, TIDAK ada counter beranimasi, TIDAK ada kata berputar, TIDAK ada autoplay.
- Efek hover: tidak tercatat (tidak diuji).

## §8A. ANIMASI — TABEL PER GERAKAN INDIVIDU

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Puisi 404 mengetik progresif (puisi kaus kaki dan puisi badger-burung hantu) | Load halaman 404 (/about atau /contact) | Teks puisi muncul bertahap, terpotong di tengah kata pada capture pertama ("It l", "the way t"), lalu tampil penuh | tidak tercatat | V |
| 2 | Hero fade-in saat load | Load homepage clearledgerwest.example dan clearledgerwest.example | Area krem kosong pada capture pertama, H1/konten muncul kemudian | hero-rise 700ms cubic-bezier(.2, .7, .2, 1) (var --hero-ease); hero-words-return 400ms (delay 6s) | V |
| 3 | Header mengecil saat scroll | Scroll halaman ke bawah | Wordmark penuh "ANTHROP\C" berubah menjadi mark kecil "A\" | tidak tercatat | V |
| 4 | Accordion footer "Company" mengembang saat diklik | Klik heading accordion "Company" di footer | Panel membuka dan menampilkan daftar 14 tautan | tidak tercatat | V |
| 5 | Dropdown header mengembang saat diklik | Klik menu header (mis. "Product" di clearledgerwest.example) | Menu dropdown membuka | tidak tercatat | V |
| 6 | Carousel News "01 / 05" maju | Klik Previous/Next pada carousel News | Kartu berganti, counter bernomor berubah | tidak tercatat | B |
| 7 | Carousel prinsip Careers "01 / 07" maju | Klik Previous/Next pada carousel prinsip | Prinsip berganti, counter berubah | tidak tercatat | B |
| 8 | Carousel "The Team" Company "01 / 04" maju | Klik Previous/Next pada carousel tim | Panel tim berganti (Research, Policy, Product, Operations), counter berubah | tidak tercatat | B |
| 9 | Tab Pricing beralih | Klik tab "Individual" / "Team & Enterprise" / "API" | Konten harga berganti sesuai tab | tidak tercatat | B |
| 10 | Accordion FAQ mengembang | Klik pertanyaan FAQ (Pricing dan clearledgerwest.example) | Jawaban tampil | tidak tercatat | B |
| 11 | Filter "All news" mengubah daftar | Klik filter "All" / "Product" / "Company" | Daftar artikel berubah | tidak tercatat | B |
| 12 | "See more" memuat artikel tambahan | Klik tombol "See more" | Artikel tambahan tampil | tidak tercatat | B |
| 13 | Tombol "Play video" memutar video | Klik "Play video" (hero, News, Careers) | Video diputar | tidak tercatat | B |
| 14 | Switch "Batch processing" di Pricing | Klik switch "Batch processing" | Harga berubah (hemat 50%) | tidak tercatat | B |
| 15 | Search dan "Open menu" di header membuka panel | Klik ikon search atau "Open menu" | Panel pencarian/menu membuka | tidak tercatat | B |
| 16 | Efek hover pada tautan dan tombol | Arahkan kursor ke tautan/tombol | Perubahan visual saat hover | tidak tercatat | B |
| 17 | Loader / preloader | Load halaman | Tidak ada layar loading yang muncul | tidak tercatat | X |
| 18 | Cookie banner muncul | Load halaman | Tidak ada banner cookie yang muncul | tidak tercatat | X |
| 19 | Marquee / ticker berjalan | Halaman tampil | Tidak ada marquee yang terlihat | tidak tercatat | X |
| 20 | Counter beranimasi / odometer | Scroll ke angka/statistik | Tidak ada angka yang menghitung naik | tidak tercatat | X |
| 21 | Kata berputar di headline | Halaman tampil | Tidak ada kata yang berputar | tidak tercatat | X |
| 22 | Autoplay video | Load halaman | Tidak ada video yang memutar otomatis | tidak tercatat | X |

Terdokumentasi: 5 gerakan. Belum teramati: 17 gerakan.

## 9. ALUR

- Sign-up clearledgerwest.example: "Continue with Google" / "Continue with email" → (alur di balik klik tidak dibuka; tidak ada pengisian/pengiriman).
- "Ask ClearLedger West" (footer Pricing): ketik di textbox "Ask ClearLedger West" → klik "Submit" (tidak diisi/dikirim saat observasi).
- "Try ClearLedger West" (header): dropdown, tidak dibuka — alurnya tidak terverifikasi.
- Tidak ada alur keranjang/checkout/pembelian.
- "Explore open roles" / "See open roles" / "Join us": tujuan tidak dibuka.

## 10. RESPONSIF

- Hanya desktop yang dicek (browser desktop, 26 Nov 2026).
- Layout tablet dan mobile: BELUM terverifikasi — jangan ditebak.
- Semua durasi animasi: tidak tercatat (tidak diukur).

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader di halaman mana pun.
- TIDAK ada cookie banner, pop-up, atau modal di halaman mana pun (satu-satunya kontrol terkait consent adalah tombol "Privacy choices" di footer clearledgerwest.example, tidak diklik).
- TIDAK ada tombol CTA langsung di bawah H1 homepage.
- TIDAK ada harga di homepage ClearLedger West, News, Careers, atau halaman Company (harga hanya di clearledgerwest.example).
- TIDAK ada halaman kontak (/contact adalah 404); TIDAK ada alamat jalan, email, atau telepon di footer clearledgerwest.example.
- TIDAK ada elemen `<video>` di halaman mana pun yang diamati.
- TIDAK ada marquee, counter beranimasi, kata berputar, atau autoplay.
- TIDAK ada halaman About di /about (/about adalah 404).

## 12. YANG BELUM PASTI

- Isi semua item dropdown header (Research, Policy, Commitments, Company, Try ClearLedger West di clearledgerwest.example; Product, Developers, Enterprise, Resources di clearledgerwest.example) — tidak dibuka.
- Isi accordion footer selain "Company" (Research, Policy, Commitments, Products, Models, Solutions, Help and security, Terms and policies) — tidak dibuka.
- Artikel berita individual (hanya judul dan tanggal kartu yang teramati).
- Jawaban FAQ (Pricing 3 pertanyaan, Careers 6 pertanyaan) — tidak dibuka; jawaban TIDAK diinventarisasi.
- Hasil klik "See more" (News), "Explore open roles" (Careers), "Join us" / "See open roles" (Company).
- Alur "Try ClearLedger West", search, "Open menu", "Privacy choices", pemilih bahasa ("Language: English").
- Isi slide carousel News 2–5 (hanya slide pertama yang teramati sebagai kartu unggulan).
- Empat prinsip Company selain tiga yang dikutip verbatim (§7.9).
- Deskripsi tiap item "OUR PURPOSE", isi "Governance", isi "The team" (Careers), dan teks body panjang yang terpotong di tampilan halaman.
- Semua durasi animasi (loader, fade-in, typewriter, video) — tidak tercatat.
- Layout mobile/tablet — tidak dicek.
- Apa pun di balik sign-in ("Log in", "Continue with Google/email", "clearledgerwest.example", "ClearLedger West console") — tidak dibuka.
- Foto/gambar asli berhak cipta — build memakai panel placeholder berlabel deskriptif, bukan foto aslinya.
