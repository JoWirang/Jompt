# Spesifikasi Replika — PulseGrid Prime (#101)

- **URL:** https://pulsegridprime.example
- **JENIS SITUS:** SaaS / Dev tool (autonomous QA testing) — company profile + multi-halaman
- **Tanggal observasi:** Kamis 26 Nov 2026, 10:56–11:06 +03 (07:56–08:06 UTC; observasi visual live Agot; desktop, viewport 1919×998; tanpa sign-in, pembelian, pengisian/pengiriman form; tidak ada tombol cookie/consent yang diklik — tidak ada yang muncul)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 21 (`inspeksi-visual-batch21-2026-11-26.md`), bagian PulseGrid Prime. Satu-satunya sumber fakta.

## 1. IDENTITAS

- **Nama situs:** PulseGrid Prime (PulseGrid Prime QA)
- **URL:** https://pulsegridprime.example
- **Judul halaman utama:** "PulseGrid Prime QA – Autonomous app testing for fast-moving teams"
- **Jenis situs:** SaaS / Dev tool (autonomous QA testing) — company profile + multi-halaman
- **Tanggal observasi:** 26 Nov 2026
- **Tema:** terang/bersih dengan aksen gradien pink/ungu (glow di belakang footer dan CTA; semburan garis radial pink di belakang hero Web Application Testing; starfield gelap di halaman 404).

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (https://pulsegridprime.example).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Header "Pricing", footer "Pricing" |
| About | /about | Header "About", footer "About" |
| Blog | /blog | Header "Blog", footer "Blog" |
| Contact | /contact | Footer "Contact" |
| How It Works | /how-it-works | Header "How It Works" |
| Compare | /compare | Footer "Compare" |
| Bug Gallery | /bugs | Footer "Bug Gallery" |
| Web Application Testing | /web-application-testing | Footer "Use cases" |
| Page Not Found (404) | /careers (404), /bug-gallery (404) | — (tidak ada link "Careers" di header/footer; link footer "Bug Gallery" mengarah ke /bugs, bukan /bug-gallery) |

- /careers mengembalikan 404 situs (judul "Not found 404", H1 "Page Not Found"). /bug-gallery juga mengembalikan 404.
- 5 halaman Use cases lain di footer (Continuous testing, Automated QA testing, Software factories, Agencies & Dev Shops, App Builder Platforms) tidak dibuka — isinya tidak tercatat.
- 12 halaman sub-Compare individual tidak dibuka — isinya tidak tercatat.
- Halaman Security, Status, Privacy Policy, dan Terms of Use tidak dibuka — isinya tidak tercatat.
- Apa pun di balik Sign In tidak teramati isinya.

## 3. PALET WARNA

- Latar utama: terang/putih (perkiraan visual #FFFFFF).
- Teks utama: gelap/hitam (perkiraan visual #111111).
- Teks sekunder: abu-abu gelap (perkiraan visual #555555).
- Garis/pemisah: abu-abu muda (perkiraan visual #E5E5E5).
- Aksen: gradien pink/ungu (perkiraan visual pink #FF5CA8 dan ungu #8B5CF6) — dipakai pada glow di belakang area footer dan CTA, serta semburan garis radial pink di belakang hero Web Application Testing.
- Halaman 404: latar gelap dengan starfield (perkiraan visual #0A0A14).
- Semua hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI

- Font display/judul: sans-serif grotesque, bold, ukuran besar; H1 rata kiri di hero homepage.
- Font isi: sans-serif, regular, ukuran sedang.
- Label/eyebrow: huruf kapital semua, ukuran kecil, mis. "BUG GALLERY", "THE PROBLEM", "HOW PulseGrid Prime QA WORKS", "HOW IT FITS YOUR WORKFLOW", "SETUP", "WHAT YOU GET", "WHAT GETS TESTED", "OPTIONAL SECURITY SCAN", "WHERE WE STARTED", "WHERE WE'RE GOING".
- Berat font: tidak diukur persis — catat yang teramati (bold untuk judul, regular untuk isi).

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (perkiraan visual ~1200 px), padding sisi.
- Header satu baris: logo kiri, menu tengah, tombol "Sign In" dan "Try PulseGrid Prime QA" kanan.
- Banner atas di semua halaman, di atas header.
- Section berurutan dari atas ke bawah, dengan jarak antar-section yang lega.
- Footer multi-kolom dengan garis pemisah di atasnya.
- Radius sudut: kecil–sedang pada tombol dan kartu (perkiraan visual).
- Responsif: hanya desktop yang teramati (viewport 1919×998).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (/)
1. Banner atas (semua halaman)
2. Header/navigasi
3. Hero
4. How it works — 4 langkah
5. Bug Gallery — 6 kartu bug + link "More bugs (20)" + 7 pertanyaan FAQ (judul saja)
6. The Problem
7. How PulseGrid Prime QA Works — "Explore", "Test & Record", "Investigate & Report" + 3 FAQ
8. How It Fits Your Workflow — 6 item
9. Testimonials — 3 kutipan
10. Setup — 3 langkah
11. Frequently asked questions — 9 pertanyaan (judul saja)
12. CTA — "Test it on your own repo"
13. Footer

### Pricing (/pricing)
1. Banner atas
2. Header/navigasi
3. Hero pricing (H1 "Simple pricing. Based on usage.")
4. Toggle Monthly / Annual
5. Kartu plan (Free, Starter, Pro, Private Cloud, On-Prem)
6. Link "Calculate your team's ROI →"
7. Testimoni (2 kutipan)
8. FAQ — 8 pertanyaan (yang pertama terbuka default)
9. Footer

### About (/about)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "We make the invisible visible.")
4. Where We Started
5. Where We're Going
6. How we work — 3 nilai
7. The team — 8 orang
8. The code behind our code / Embedded values
9. CTA "Test your app for free." + field "Your app URL" + tombol "Test my app for free"
10. Footer

### Blog (/blog)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "Engineering stories, shipped.")
4. Search + filter kategori
5. Daftar post — 12 post layar pertama
6. Tombol "Load more (157 remaining)"
7. Footer

### Contact (/contact)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "Contact us")
4. Form kontak
5. Footer

### How It Works (/how-it-works)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "PulseGrid Prime QA acts like a swarm of seasoned app testers.")
4. 6 langkah (01–06)
5. CTA + field "Your app URL" + "Test my app for free"
6. Footer

### Compare (/compare)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "How PulseGrid Prime QA compares")
4. Works alongside PulseGrid Prime QA / Works as an alternative to PulseGrid Prime QA — kartu perbandingan
5. Tabel side-by-side
6. Footer

### Bug Gallery (/bugs)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "The bugs only a time-travel debugger catches.")
4. Filter kategori
5. Daftar bug (20 total)
6. Footer

### Web Application Testing (/web-application-testing)
1. Banner atas
2. Header/navigasi
3. Hero (H1 "A web application testing service that needs only a URL")
4. What You Get
5. What Gets Tested
6. From URL to bug report in six steps
7. Optional Security Scan
8. FAQ
9. CTA "Test your web app today"
10. Footer

### Page Not Found (404)
1. Banner atas
2. Header/navigasi
3. Konten 404 (H1 "Page Not Found", tombol "Go Back Home")
4. Footer

## 7. PER SECTION

### 7.1 Banner atas (semua halaman)

- Teks verbatim: "NEW Turn user frustration into verified fixes with Self-healing Mode. Learn more"
- Tujuan banner "Self-healing Mode — Learn more" tidak tercatat (tidak diklik).

### 7.2 Header / navigasi (semua halaman)

- Logo: "PulseGrid Prime" (kiri).
- Menu: "Home", "How It Works", "Pricing", "About", "Blog" (urutan seperti tertulis).
- Kanan: "Sign In"; tombol "Try PulseGrid Prime QA".
- Tidak ada dropdown yang teramati di header.

### 7.3 Homepage — Hero

- H1: "Autonomous QA for teams shipping faster than ever before."
- Subtext (ringkasan): PulseGrid Prime QA menjelajahi setiap build baru secara otonom, mereproduksi kegagalan, dan mengirim bukti untuk diperbaiki sebelum pengguna menemukan bug-nya.
- Tombol: "Test PulseGrid Prime QA on my app" dan "Copy prompt".
- Catatan: "No credit card. No existing test suite required." dan "Want your coding agent to do it?"

### 7.4 Homepage — How it works (4 langkah)

- 4 langkah: "Explores", "Tests", "Records", "Reports".
- 4 elemen video di area tab How-it-works (judul/durasi tidak tercatat; tidak diputar).

### 7.5 Homepage — Bug Gallery

- Eyebrow + judul: "BUG GALLERY — Real bugs PulseGrid Prime QA found, with the evidence."
- 6 kartu bug ditampilkan.
- Link: "More bugs (20)".
- Contoh bug: "The button says Pay $117.00", gambar checkout "Total $130.00".
- Diikuti 7 pertanyaan FAQ (hanya judul, jawaban tidak dibuka — tidak tercatat).
- 6 gambar bug gallery gagal dimuat di tampilan live (area gambar rusak/kosong).

### 7.6 Homepage — The Problem

- Eyebrow + judul: "THE PROBLEM — Your team ships more pull requests than anyone can review."
- Isi (ringkasan): agent menulis sebagian besar kode, static analysis meloloskannya tanpa menjalankan app, happy path terlihat baik-baik saja, pengguna melaporkan checkout rusak tiga hari kemudian, mereproduksinya memakan waktu satu sore, memperbaikinya memakan waktu dua puluh menit.

### 7.7 Homepage — How PulseGrid Prime QA Works

- Eyebrow + judul: "HOW PulseGrid Prime QA WORKS — An agentic testing harness that works like a swarm of QA testers".
- 3 langkah: "Explore", "Test & Record", "Investigate & Report".
- 1 elemen video di section ini (judul/durasi tidak tercatat; tidak diputar).
- Plus 3 pertanyaan FAQ (judul saja, jawaban tidak tercatat).

### 7.8 Homepage — How It Fits Your Workflow

- Eyebrow + judul: "HOW IT FITS YOUR WORKFLOW — It runs where your team already works".
- 6 item: "Connect a repo, then forget it", "Set your testing schedule", "Test across every environment", "Every pull request gets checked", "Bugs land in your tracker", "Everyone on the team can read it".

### 7.9 Homepage — Testimonials

- 3 kutipan. Satu kutipan tercatat verbatim: "Love the tooling! Our QA workflows and bug discovery has become 10X faster." — Harshil Tomar, @Hartdrawss.
- Dua nama lain tercatat: Peter Mick; Kaitee — isi kutipan mereka tidak tercatat.

### 7.10 Homepage — Setup

- Eyebrow + judul: "SETUP — Connect a GitHub repo in 5 minutes or less".
- 3 langkah (isi langkah tidak tercatat detailnya).
- 1 elemen video di section ini (judul/durasi tidak tercatat; tidak diputar).

### 7.11 Homepage — Frequently asked questions

- Judul: "Frequently asked questions".
- 9 pertanyaan (hanya judul, jawaban tidak dibuka — tidak tercatat).

### 7.12 Homepage — CTA

- Judul: "Test it on your own repo".
- Tombol: "Test PulseGrid Prime QA on my app".
- Catatan: "No credit card. No existing test suite required."
- Teks: "Running PulseGrid Prime QA across a lot of projects? Talk to us or see plans."

### 7.13 Footer (semua halaman)

- Kolom navigasi: "Home, Pricing, Compare, Bug Gallery, About, Blog, Contact".
- "Use cases: Web application testing, Continuous testing, Automated QA testing, Software factories, Agencies & Dev Shops, App Builder Platforms".
- Sosial: "Discord, GitHub, X, YouTube, LinkedIn".
- Badge: "FEATURED ON Product Hunt 418" dan "FEATURED ON THERE'S AN AI FOR THAT".
- "Copyright 2026 © pulsegridprime.example".
- "Security, Status, Privacy Policy, Terms of Use".
- Tidak ada alamat email, nomor telepon, atau alamat pos yang ditampilkan di footer — tidak tercatat.
- Glow gradien pink/ungu di belakang area footer.

### 7.14 Pricing — Hero dan toggle

- Judul halaman: "PulseGrid Prime QA Pricing: Start Free with 25 Credits".
- H1: "Simple pricing. Based on usage."
- Subtext: "Start free with 25 credits a month. Upgrade when you need more."
- Toggle: "Monthly" / "Annual Save 15%" — halaman dimuat dalam tampilan Annual; Monthly diklik sekali untuk memverifikasi harga bulanan.
- Link: "Calculate your team's ROI →" (kalkulator ROI tidak dibuka — tidak tercatat).

### 7.15 Pricing — Kartu plan

- Bulanan (ditagih bulanan):
  - Free — "$0", "always free", "25 credits a month, no time limit, no credit card required."
  - Starter — "$20", "per month · billed monthly", "50 credits a month"
  - Pro — "$200", "per month · billed monthly", "500 credits a month", "MOST POPULAR"
  - Private Cloud — "$1,000+", "per month · starting price"
  - On-Prem — "$5,000+", "per month · starting price"
- Tahunan:
  - Starter — "$17", "per month · billed annually"
  - Pro — "$170", "per month · billed annually"
  - Harga Free, Private Cloud, dan On-Prem tidak berubah dalam tampilan tahunan.
- Tidak ada kode mata uang yang tertulis di situs; hanya "$" seperti di atas.
- Matriks perbandingan fitur per plan yang detail tidak teramati di halaman ini — tidak tercatat.

### 7.16 Pricing — Testimoni dan FAQ

- Testimoni: "Next.js 13.4 wouldn't have been possible without PulseGrid Prime." — Tim Neutkins, Co-author of Next.js, Vercel; "pulsegridprime.example is galaxy brain tooling. Real gamechanger." — Dan Abramov, React Maintainer.
- FAQ (8 pertanyaan): "What's the difference between the plans?", "Can I upgrade or downgrade at any time?", "What counts as a credit?", "What happens if I hit my credit limit?", "How is this different from Datadog, Sentry, or LogRocket?", "Does the Security Scan cost extra credits?", "Can I schedule PulseGrid Prime QA to run on a set cadence?", "Does PulseGrid Prime QA work with my existing tooling?" — yang pertama terbuka secara default; yang lain tidak dibuka, jadi jawabannya tidak tercatat.
- FAQ/ROI: "Starter ($20/mo)", "Pro ($200/mo)", estimasi ROI "$2,600 a month".

### 7.17 About

- Judul: "About PulseGrid Prime — Making Software Visible".
- H1: "We make the invisible visible."
- Subtext (ringkasan): PulseGrid Prime berawal dari keyakinan bahwa jika Anda tidak bisa melihat apa yang dilakukan software, Anda tidak bisa memperbaikinya.
- Section "WHERE WE STARTED" (founder menghabiskan satu dekade di Mozilla mengerjakan Firefox; PulseGrid Prime merekam persis apa yang dilakukan software).
- Section "WHERE WE'RE GOING" (PulseGrid Prime QA menjelajahi, merekam, dan menampilkan bug nyata secara otonom).
- "How we work" — "Clarity over cleverness", "Long-term over fast", "Open over closed".
- "The team" — 8 orang: Brian Hackett (CEO), Mark Erikson (Software Engineer), Dominik Seifert (Software Engineer), Thomas Daly (Head of Product), Strider Wilson (Software Engineer), Michael Ward (Dev Ops), Brett Lamy (Software Engineer), Mateusz Burzyński (Software Engineer).
- "The code behind our code" dan "Embedded values" dengan link "Learn more".
- CTA "Test your app for free." dengan field "Your app URL" dan tombol "Test my app for free" (tidak diisi).
- Iframe YouTube ("YouTube video player") ditampilkan sebagai persegi hitam, tidak diputar.

### 7.18 Blog

- Judul: "PulseGrid Prime Blog: Debugging, Testing and Changelog".
- H1: "Engineering stories, shipped."
- Subtext: "Product updates, case studies, and debugging insights from the PulseGrid Prime team."
- Kotak pencarian "Search posts…", filter "All, Case studies, Changelog, Company, Tech", link "Browse the full archive".
- 12 post terlihat di layar pertama, di antaranya:
  - "PulseGrid Prime Time Travelogue: Revisiting Nadia's Next.js bugs, with server recording" — Mark Erikson, "November 16, 2026"
  - "PulseGrid Prime Node 26" — "November 15, 2026"
  - "Full Stack Debugging" — "November 10, 2026"
  - "An end to buggy web apps" — "November 3, 2026"
  - "Customer profile: Andres Zubillaga, Audos, on supporting a million donkeycorns" — "October 30, 2026"
  - 7 post lain di layar pertama tidak tercatat judulnya.
- Tombol: "Load more (157 remaining)" — tidak diklik.

### 7.19 Contact

- Judul: "Contact PulseGrid Prime: Talk to the Team".
- H1: "Contact us".
- Teks: "We'd love to hear from you. Reach out with the form, say hi on Discord, or browse our documentation."
- Form (tidak diisi atau dikirim): "Name" (wajib, placeholder "Your name"), "Email" (wajib, "hello@pulsegridprime.example"), "Company (optional)" ("Acme Inc."), "Message" (wajib, "How can we help?"), tombol "Send message".
- Tidak ada alamat email yang ditampilkan langsung di halaman — tidak tercatat.

### 7.20 How It Works

- Judul: "How PulseGrid Prime QA Works: From URL to Bug Report".
- H1: "PulseGrid Prime QA acts like a swarm of seasoned app testers."
- Enam langkah:
  - "01 Start — Drop in a URL. PulseGrid Prime QA takes it from there."
  - "02 Exploration — It discovers the user journeys"
  - "03 Testing — It tests your app thoroughly"
  - "04 Analysis — It analyzes the failed tests" (tipe bug yang dicantumkan: "Deep runtime bugs", "UI glitches", "Accessibility failures", "Performance problems", "Security vulnerabilities")
  - "05 Bug Reports — It writes detailed bug reports"
  - "06 The Loop — Fix. Ship. Verify."
- 6 video di halaman ini, mis. "A URL being typed into PulseGrid Prime QA to kick off a test run", "Parallel agent sessions running user journeys…", "An agent scrubbing a PulseGrid Prime Recording timeline…" (tidak diputar; durasi tidak tercatat).
- CTA dengan field "Your app URL" dan "Test my app for free".

### 7.21 Compare

- Judul: "PulseGrid Prime QA Alternatives & Comparisons".
- H1: "How PulseGrid Prime QA compares".
- Teks: "12 comparisons · Last verified November 3, 2026 · Jump to the side-by-side table".
- Section "Works alongside PulseGrid Prime QA" dan "Works as an alternative to PulseGrid Prime QA".
- Kartu: "PulseGrid Prime QA vs QA Wolf", "PulseGrid Prime QA vs Meticulous", "PulseGrid Prime QA vs BrowserStack", "PulseGrid Prime QA vs Sauce Labs", "PulseGrid Prime QA vs Playwright", "PulseGrid Prime QA vs Qodo", "PulseGrid Prime QA vs Datadog", "PulseGrid Prime QA vs Sentry", "PulseGrid Prime QA vs LogRocket", "PulseGrid Prime QA vs Momentic", "PulseGrid Prime QA vs Ranger", "PulseGrid Prime QA vs Tester Army", "PulseGrid Prime QA vs PostHog".
- Tabel side-by-side (PulseGrid Prime QA vs Playwright vs QA Wolf vs Momentic vs Ranger vs Tester Army vs Meticulous vs BrowserStack vs Sauce Labs vs Qodo vs Datadog vs Sentry vs LogRocket vs PostHog).
- Harga kompetitor di tabel: Momentic "$125/mo"; Ranger "$50/user/mo"; Tester Army "$99/mo" (250 runs), "$299/mo" (1,000 runs); PostHog "$15 per self-driving PR"; QA Wolf "1¢ per AI credit", "15¢ per runner minute"; BrowserStack Automate "from $59/mo"; Sauce Labs Live "from $39/mo"; Qodo Pro Team "from $30". PulseGrid Prime QA "$20/mo", "$200/mo".
- 12 halaman sub-Compare individual tidak dibuka — isinya tidak tercatat.

### 7.22 Bug Gallery (/bugs)

- Judul: "Bug gallery: real bugs found by PulseGrid Prime QA".
- H1: "The bugs only a time-travel debugger catches."
- Filter: "All 20", "Races & ordering 4", "Hidden state corruption 8", "Sub-second glitches 2", "Swallowed failures 2", "Render & network forensics 4".
- Contoh: "Checkout charges the pre-discount total after a promo code" (High, Hidden state corruption), "Search shows results for the previous keystroke" (Medium), "Users with 9 notes are told they have none for 760ms".
- 3 gambar bug gallery gagal dimuat di tampilan live di /bugs.
- URL benar /bugs (footer link mengarah ke /bugs; /bug-gallery = 404).

### 7.23 Web Application Testing

- Judul: "Web Application Testing Service — Paste a URL | PulseGrid Prime QA".
- H1: "A web application testing service that needs only a URL".
- Tombol: "Start free" dan "How it works".
- Section "WHAT YOU GET — Bug reports your coding agent deserves" ("Video recording", "Annotated screenshots", "Root cause analysis", "Suggested fix").
- Section "WHAT GETS TESTED — Functional, UI, accessibility, and performance in one pass".
- 6 langkah "From URL to bug report in six steps" (isi langkah tidak tercatat detailnya).
- Section "OPTIONAL SECURITY SCAN — Add a security pass to the same run".
- FAQ (judul dan jawaban tidak tercatat detailnya; satu jawaban terbuka di halaman — isinya tidak tercatat).
- CTA: "Test your web app today".
- 1 video: "PulseGrid Prime QA bug report walkthrough showing root cause, suggested fix, and recording" (tidak diputar; durasi tidak tercatat).
- Teks: "Free includes 25 credits a month, and an average app uses about" (kalimat terpotong di teks yang terlihat; tidak ada harga).
- Semburan garis radial pink di belakang hero.
- 5 halaman Use cases lain tidak dibuka — tidak tercatat.

### 7.24 Page Not Found (404)

- Judul halaman: "Not found 404".
- H1: "Page Not Found".
- Teks: "The page you are looking for doesn't exist or has been moved."
- Tombol: "Go Back Home".
- Starfield gelap di latar halaman.
- Tidak ada link "Careers" di header atau footer.

## 8. KOMPONEN & INTERAKSI

- Toggle Pricing "Monthly" / "Annual Save 15%": klik mengganti harga Starter "$20" ↔ "$17" dan Pro "$200" ↔ "$170"; Free, Private Cloud, On-Prem tidak berubah. Halaman dimuat dalam tampilan Annual.
- FAQ Pricing: accordion; pertanyaan pertama terbuka secara default; pertanyaan lain tidak dibuka saat observasi.
- FAQ homepage (7 + 9 pertanyaan) dan FAQ "How PulseGrid Prime QA Works" (3 pertanyaan): hanya judul yang tercatat; perilaku buka/tutup tidak diuji.
- Filter Bug Gallery ("All 20", "Races & ordering 4", dst.): ditampilkan; perilaku filter tidak diuji.
- Filter Blog ("All, Case studies, Changelog, Company, Tech") dan kotak pencarian "Search posts…": ditampilkan; perilaku tidak diuji.
- Tombol "Load more (157 remaining)" di Blog: ditampilkan; tidak diklik.
- Tombol "Copy prompt" di hero homepage: ditampilkan; perilaku tidak diuji.
- Field "Your app URL" + tombol "Test my app for free" (About, How It Works, CTA homepage): tidak diisi.
- Form Contact: tidak diisi atau dikirim.
- Elemen video: homepage 6 (4 di area tab How-it-works, 1 di "How PulseGrid Prime QA Works", 1 di Setup); How It Works 6; Web Application Testing 1; About: iframe YouTube hitam, tidak diputar. Tidak ada tombol play yang terlihat, durasi, dan status autoplay yang bisa diverifikasi — semuanya tidak tercatat.
- TIDAK ada loader. TIDAK ada cookie banner, pop-up, atau modal di 10 halaman yang dibuka.
- TIDAK ada marquee, kata berputar, animasi counter, atau efek scroll-triggered yang terverifikasi bergerak.
- Area testimonial homepage dan tab video How-it-works menyiratkan konten bergerak/carousel, tapi tidak terverifikasi bergerak — tidak tercatat.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Glow gradien pink/ungu di belakang area footer dan CTA | Load halaman | Glow gradien pink/ungu terlihat di belakang footer dan CTA | 2.5s ease-in-out infinite (glowPulse, glow tombol CTA) | V |
| 2 | Semburan garis radial pink di belakang hero Web Application Testing | Load halaman | Semburan garis radial pink terlihat di belakang hero | tidak tercatat | V |
| 3 | Starfield gelap di halaman 404 | Load halaman | Latar gelap berbintang terlihat di halaman 404 | tidak tercatat | V |
| 4 | Toggle Pricing "Monthly" / "Annual Save 15%" mengganti harga | Klik toggle | Harga Starter berubah "$20" ↔ "$17" dan Pro "$200" ↔ "$170"; Free, Private Cloud, On-Prem tidak berubah | tidak tercatat | V |
| 5 | FAQ Pricing: pertanyaan pertama terbuka secara default | Load halaman | Jawaban pertama terbuka saat halaman dimuat | tidak tercatat | V |
| 6 | Elemen video di homepage (6: 4 di tab How-it-works, 1 di "How PulseGrid Prime QA Works", 1 di Setup) | Load halaman | Elemen video tercantum di struktur halaman; tidak ada yang diputar, judul/durasi tidak tercatat | tidak tercatat | V |
| 7 | Elemen video di How It Works (6 video) | Load halaman | 6 video tercantum di struktur halaman, mis. "A URL being typed into PulseGrid Prime QA to kick off a test run"; tidak ada yang diputar | tidak tercatat | V |
| 8 | Video di Web Application Testing (1 video) | Load halaman | Video "PulseGrid Prime QA bug report walkthrough showing root cause, suggested fix, and recording" tercantum; tidak diputar | tidak tercatat | V |
| 9 | Iframe YouTube di About ditampilkan sebagai persegi hitam | Load halaman | Iframe "YouTube video player" tampil sebagai persegi hitam, tidak diputar | tidak tercatat | V |
| 10 | Filter Bug Gallery dan filter Blog ditampilkan | Load halaman | Chip filter "All 20", "Races & ordering 4", dst. dan "All, Case studies, Changelog, Company, Tech" terlihat di halaman | tidak tercatat | V |
| 11 | Testimonial homepage bergerak / carousel | Otomatis / klik | Area testimonial menyiratkan konten bergerak/carousel, tapi tidak terverifikasi bergerak selama observasi | tidak tercatat | B |
| 12 | Tab video How-it-works berganti konten | Klik tab | Tab video menyiratkan konten bergerak, tapi pergantian tab tidak diuji dan tidak terverifikasi bergerak | tidak tercatat | B |
| 13 | Accordion FAQ homepage (7 + 3 + 9 pertanyaan) membuka/menutup | Klik pertanyaan | Hanya judul yang tercatat; jawaban dan perilaku buka/tutup tidak diuji | tidak tercatat | B |
| 14 | Accordion FAQ Pricing selain pertanyaan pertama (7 pertanyaan) | Klik pertanyaan | Tidak dibuka saat observasi; jawaban tidak tercatat | tidak tercatat | B |
| 15 | Tombol "Copy prompt" di hero homepage | Klik tombol | Tombol terlihat; perilaku salin tidak diuji | tidak tercatat | B |
| 16 | Pencarian dan filter Blog ("Search posts…", filter kategori) | Ketik / klik filter | Kotak pencarian dan filter terlihat; perilaku pencarian/filter tidak diuji | tidak tercatat | B |
| 17 | Filter Bug Gallery mengubah daftar bug | Klik filter | Chip filter terlihat; hasil filter tidak diuji | tidak tercatat | B |
| 18 | Tombol "Load more (157 remaining)" di Blog | Klik tombol | Tombol terlihat; tidak diklik, perilaku tidak tercatat | tidak tercatat | B |
| 19 | Efek hover pada kartu, tombol, dan link | Hover | Tidak diuji secara sistematis saat observasi | 150ms (transition border-color/box-shadow .15s, CSS) | B |
| 20 | Animasi scroll-triggered | Scroll | Tidak ada animasi scroll-triggered yang terverifikasi bergerak selama observasi | tidak tercatat | B |
| 21 | Loader / preloader | Load halaman | Tidak ada layar loading, spinner, atau progress bar yang teramati di 10 halaman yang dibuka | tidak tercatat | X |
| 22 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie banner, pop-up, atau modal yang muncul di 10 halaman yang dibuka | tidak tercatat | X |
| 23 | Marquee | Otomatis / scroll | Tidak ada marquee yang teramati | tidak tercatat | X |
| 24 | Counter animasi | Scroll / load halaman | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 25 | Headline kata berputar | Otomatis | Tidak ada headline kata berputar yang teramati | tidak tercatat | X |
| 26 | Video autoplay / tombol play / durasi video | Load halaman / klik play | Tidak ada tombol play, autoplay, atau durasi video yang terverifikasi; tidak ada video yang diputar | tidak tercatat | X |

Ringkasan §8A: Total: 26 gerakan. Terverifikasi (V): 10 gerakan. Belum teramati (B): 10 gerakan/elemen. Tidak ada di situs (X): 6 elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Pricing / About / Blog / Contact / How It Works / Compare / Bug Gallery (/bugs) / Web Application Testing / 404.
- **Pricing toggle:** halaman dimuat Annual → klik "Monthly" → Starter "$20", Pro "$200" (per month · billed monthly). Klik "Annual" kembali → Starter "$17", Pro "$170" (per month · billed annually).
- **FAQ Pricing:** pertanyaan pertama terbuka default; klik pertanyaan lain → jawaban terbuka (tidak diuji).
- **Form Contact:** field "Name" (wajib) → "Email" (wajib) → "Company (optional)" → "Message" (wajib) → tombol "Send message". Tidak diisi atau dikirim — form replika tidak mengirim ke mana pun.
- **Alur "Test my app for free":** field "Your app URL" → tombol "Test my app for free" (tidak diisi; alur di baliknya tidak teramati).
- **Blog:** ketik di "Search posts…" / klik filter kategori / klik "Load more (157 remaining)" (tidak diuji).
- **Bug Gallery:** klik chip filter (tidak diuji).

## 10. RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998).
- Layout mobile/tablet tidak terverifikasi — tulis "tidak tercatat", jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build.

## 11. YANG TIDAK ADA

- TIDAK ada loader/preloader.
- TIDAK ada cookie banner, pop-up, atau modal di 10 halaman yang dibuka.
- TIDAK ada halaman /careers (404) dan TIDAK ada link "Careers" di header/footer.
- TIDAK ada halaman /bug-gallery (404); URL Bug Gallery yang benar adalah /bugs.
- TIDAK ada alamat email, nomor telepon, atau alamat pos di footer.
- TIDAK ada marquee, counter animasi, headline kata berputar, atau animasi scroll-triggered yang terverifikasi.
- TIDAK ada video yang diputar, tombol play, autoplay, atau durasi video yang terverifikasi.
- TIDAK ada matriks fitur detail per plan di Pricing.
- TIDAK ada kode mata uang yang tertulis di situs; hanya "$".

## 12. YANG BELUM PASTI

- Layout mobile/tablet.
- Apa pun di balik Sign In; alur "Try PulseGrid Prime QA" / "Start free" / "Test my app for free" dan koneksi GitHub.
- Jawaban accordion FAQ selain satu jawaban Pricing yang terbuka secara default dan satu jawaban terbuka di Web Application Testing.
- Halaman laporan bug individual, post blog individual, dan "Load more (157 remaining)".
- 12 halaman sub-Compare individual.
- 5 halaman Use cases yang tidak dibuka (Continuous testing, Automated QA testing, Software factories, Agencies & Dev Shops, App Builder Platforms).
- Halaman Security, Status, Privacy Policy, dan Terms of Use.
- Tujuan Discord/GitHub/X/YouTube/LinkedIn; kalkulator ROI; tujuan banner "Self-healing Mode — Learn more"; perilaku "Copy prompt".
- Daftar fitur detail per plan di Pricing.
- Pemutaran video, durasi, dan autoplay; durasi loader apa pun.
- 7 judul post blog lain di layar pertama; isi 2 kutipan testimoni homepage selain Harshil Tomar; isi 3 langkah Setup; isi 6 langkah Web Application Testing.
- Judul FAQ homepage (7 + 3 + 9) dan FAQ Web Application Testing.
- Semantik tag H1 persis di mana teks halaman tidak melabeli level heading.
- Nilai hex warna yang persis (semua hex di §3 adalah perkiraan visual).
