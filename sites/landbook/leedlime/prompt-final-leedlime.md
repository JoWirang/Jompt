Bangun ulang website Metrik Lab agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Metrik Lab

- URL: https://metriklab.example
- Jenis situs: SaaS lead LinkedIn terverifikasi
- Tanggal observasi: 27 Nov 2026 (06:48–06:56 +03), viewport desktop 1919×998; homepage dibuka langsung dua kali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Metrik Lab
- URL: https://metriklab.example
- Jenis situs: SaaS lead LinkedIn terverifikasi (B2B LinkedIn lead generation)
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:48–06:56 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /about, /blog dan /contact termuat; /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing/ | Termuat, redirect /pricing → /pricing/ (trailing slash) |
| About | /about/ | Termuat |
| Blog | /blog/ | Termuat |
| Contact | /contact/ | Termuat |
| Careers | /careers | 404, tanpa redirect, URL tetap |

- Header sticky/fixed: YA, tetap terlihat di atas di setiap posisi scroll, latar putih/translusen.
- TIDAK ADA loader/spinner di load mana pun. TIDAK ADA dialog cookie — pencarian teks "cookie" kosong — JANGAN bangun dialog cookie.
- Tombol bundar hitam "Open chat" fixed kanan bawah di setiap halaman (tidak pernah dibuka — replika tampilkan tombol + catatan).

## §3. DESAIN GLOBAL

- Palet cream/off-white + hitam + aksen hijau limau; lukisan impresionis sebagai imagery (bukan foto, kecuali potret founder).
- Tipografi serif untuk H1 dan kutipan founder; sans-serif untuk UI.
- Footer latar cream (bukan hitam).

## §4. HEADER (HOMEPAGE)

- Header sticky/fixed latar putih/translusen: logo clover/asterisk hijau limau + "Metrik Lab" (teks saja) + nav tengah "How it works", "Pricing", "FAQ", "Book a Call" + kanan "Log in" (teks) + pill hitam "Start free trial" (TIDAK diklik).

## §5. HOMEPAGE

### Hero
- Latar cream/off-white, dua kolom. Kiri: H1 serif hitam besar "Stop guessing who your next customer is" + subheadline "Metrik Lab finds, verifies, and delivers LinkedIn profiles of people who actually fit your ICP. Accurate, verified, and ready to contact." + tombol pill hitam "Get started for free →" (TIDAK diklik) + centang hijau "No credit card required" / "Cancel anytime".
- Kanan: lukisan pemandangan gunung impresionis dengan kartu UI bertumpuk (panel berlabel) — kartu putih "TARGET ICP SEARCH" (COMPANY WEBSITE, ikon globe, "convex.dev", "Extracting...", tombol "Search") dan kartu tabel putih "Found Matches" ("Total Verified: 1,482 LinkedIn profiles", "Export CSV", kolom LEAD / COMPANY / STATUS, baris John Wilson (VP Growth, Innovate Solutions, New), Michael Brown (Founder, Apex Dynamics, Qualified), Emily Davis (Head of Sales, Global Connect, Contacted), James McConaughey (CEO, Quantum Retail, Qualified)).

### Featured strip
- Band hitam "FEATURED & TRUSTED BY" + badge Uneed Product of the Day, Uneed Product of the Week, DodoPayments, SaaSHub, TinyStartups, Superframeworks, TinyLaunch (teks saja) — dalam struktur halaman tiap badge diulang 3× dan baris terpotong di tepi kiri — replika pakai marquee + catatan — gerakan/durasi TIDAK terverifikasi.

### How it works
- Eyebrow "HOW IT WORKS", H2 "Three steps between you and your next customer."
- 3 kartu di atas lukisan pastoral impresionis (panel berlabel): 1 "Enter your website" + "Enter your website and we'll analyze and identify your ICP. Takes under a minute." (pill overlay "🌐 semrush.com"); 2 "We find your ideal customers" + "Real LinkedIn profiles, matched against your actual ICP not a broad category that loosely fits." (kartu overlay John Wilson, VP of Growth, "98% Match"; Joe Martin, HR Business Partner, "30% Match"); 3 "Reach out and convert" + "You simply have to reach out and turn them into customers." (overlay composer LinkedIn "New message" ke John Wilson, 1st, "On a mission | VP Growth", "Write a message...", "GIF", "Send").

### Platform
- Eyebrow "A COMPLETE PLATFORM", H2 "Everything you need to find your next customer.", tombol "Start your free trial" (TIDAK diklik).
- Mockup dashboard lebar (dibingkai lukisan langit berawan — panel berlabel): sidebar Home / Leads / Personas / API Keys / Connect MCP / Settings / Request a feature + "Good afternoon, Animesh! Here's your outbound pipeline at a glance." + statistik "Total Leads 13 discovered", "Active Personas 4", "Monthly Usage 13/100" + Quick Actions "Browse Leads / Manage Personas / Add Persona" + Latest Leads (Emily Woods, VP Growth, Global Connect; Michael Brown, Founder, Apex Dynamics; Sarah Connor, Head of Sales, TechNova) + Active Personas (VP Engineering, Series B SaaS; Head of Growth, SaaS; Founder, E-commerce) + "Monthly usage 13%" + "Animesh hello@metriklab.example".
- 6 kartu fitur grid 3×2, masing-masing "Learn more →" (TIDAK diklik): "Precision ICP Matching" (deskripsikan ICP atau taruh tautan; AI menentukan parameter pencarian), "Automated LinkedIn Discovery" (memindai profil LinkedIn asli yang up-to-date), "Live Email Verification" — berlabel "COMING SOON" (verifikasi SMTP on the fly, tanpa bounce, melindungi reputasi pengirim), "Relevance Filtering" (setiap lead diverifikasi oleh AI agent), "Seamless Data Export" (CSV, atau HubSpot atau Attio — coming soon), "Campaign Management" (lacak pencarian, banyak ICP, atur lead terverifikasi).

### Why Metrik Lab
- Eyebrow "WHY Metrik Lab", H2 "Built on accuracy, not volume.", teks "Most tools just sell you large lists — generic, unverified, stale. We provide you leads worth contacting."
- 2 kartu besar di atas lukisan pastoral/pegunungan (panel berlabel): "Tailored, not generic" (checklist ICP SaaS ✓ / 50-200 employees ✓ / VP Sales ✓ / Series A ✓; John Welsh "98% Match ✓", Joe Martin "30% Match ✕") dan "Current, not archived" (daftar "UPDATING.." / "UPDATED 1S AGO": John Welsh "Syncing...", Emily Woods / Jim Wharton / Sarah Connor "Ready"; "Sourced fresh from LinkedIn, not pulled from a database that hasn't been touched since it was built.").

### MCP
- Section hitam, eyebrow "AI-NATIVE", H2 "Built for humans and agents.", teks "You can connect Metrik Lab MCP with Claude, ChatGPT or any AI agent of your choice. Use plain English to find the leads you need.", tombol putih "Start free trial" (TIDAK diklik).
- Kartu putih membulat "Metrik Lab MCP": "Good morning", kotak prompt, model "Claude Opus 5", tombol Create / Code / Learn / Write / Life stuff. Animasi mengetik teramati: prompt tumbuh "Find|" → "Find me 100 founders in SF Bay Area in Marketing inl" (terpotong) — replika pakai animasi mengetik + catatan — durasi TIDAK ditiming.

### Founder quote
- Kutipan serif besar terpusat (diringkas): "Every other tool out there was expensive, outdated, and overwhelming. So, we built something simple, accurate, and built for founders." + potret persegi kecil bernuansa hijau Animesh S. (panel berlabel) + "Animesh S." + "Founder, Metrik Lab" + H3 "Sounds relatable?" + tautan "Start finding your ICP today" (TIDAK diklik).

### Pricing (homepage)
- H2 "Simple, transparent pricing", "Choose the plan that fits your goal. Switch or cancel anytime."
- Toggle "Monthly" / "Yearly 2 MONTHS OFF" — Yearly tampak terpilih default; harga bulanan TIDAK terverifikasi karena toggle TIDAK diklik — replika tampilkan toggle pada Yearly + catatan.
- Harga Yearly: Starter "$17 /month", "Billed annually • $200/yr", "Perfect for getting started with automated lead generation.", "Find Customers Now", 100 Profiles / month, MCP Access, 1 Target Personas (ICP), 1 Seat; Growth "RECOMMENDED" + border atas hijau + tombol hitam "$33 /month", "Billed annually • $390/yr", "Advanced tracking and intent signals for growing teams.", 200 Profiles / month, MCP Access, 3 Target Personas (ICP), 2 Seats; Max "$83 /month", "Billed annually • $990/yr", "Full API access and CRM integrations for scale.", 1000 Profiles / month, MCP Access, 5 Target Personas (ICP), 5 Seats, API / webhook access, CRM Integration (HubSpot / Salesforce).

### FAQ
- H2 "Common questions", 12 pertanyaan — hanya yang pertama terbuka: "How is this different from a database like ZoomInfo or Apollo?" — "Those platforms are built for scale. Metrik Lab is built for precision - every lead is matched to your ICP, not a broad category or loose keyword match."
- 11 lainnya tertutup (judul saja, jawaban TIDAK terverifikasi — replika tampilkan accordion tertutup + catatan): "How do you determine my ICP?", "What happens once my free trial ends?", "Do you source leads from platforms beyond LinkedIn?", "Does Metrik Lab support MCP?", "How does Metrik Lab compare to Clay?", "What distinguishes the Starter, Growth, and Max plans?", "Does this comply with LinkedIn's terms of service?", "Can I export leads to my CRM or outreach platform?", "What if a lead does not match my ICP?", "Is my ICP and company data kept confidential?", "Can I cancel my subscription at any time?"

### Ask AI
- Section hitam, eyebrow "ASK AI", H2 "Still not sure?", "Don't just take our word for it. See what your favorite AI says about Metrik Lab", grid tile 2×3 "Ask ChatGPT / Ask Claude / Ask Gemini / Ask Perplexity / Ask Grok / Copy prompt", "Talk to a human" lebar penuh (TIDAK diklik).

### Final CTA
- Di atas lukisan lanskap hijau + H2 "Outreach is now simpler that ever." [sic — "that", bukan "than"] + "Sign up now, get a list of verified leads and get started with your outreach. Under 10 minutes." + tombol "Get started for free" (TIDAK diklik).

## §6. FOOTER

- Footer cream. Kiri: logo + "Metrik Lab" + "Know exactly who to reach out to. Accurate, verified LinkedIn leads, tailored to your ICP." + ikon X (Twitter) dan LinkedIn.
- Kolom: PRODUCT (How it works, Pricing, FAQ, Games, Chrome Extension, Start Free Trial, LinkedIn Preview); COMPANY (About, Contact, Blog, Social); LEGAL (Privacy Policy, Terms of Service, Refund Policy, Extension Privacy) (TIDAK diklik).
- Centang hijau "All services are online" + bar bawah "© 2026 Metrik Lab. Crafted with 💚 by WilloScreens" + "Log in" / "Start free trial →".
- Di bawah bar copyright lukisan lanskap pastoral hijau lebar (ladang, rumah pertanian, pepohonan — panel berlabel).
- TIDAK ADA alamat fisik/pos — JANGAN karang; satu-satunya kontak hello@metriklab.example.

## §7. DIALOG COOKIE

- TIDAK ADA dialog cookie di situs mana pun — JANGAN bangun.

## §8. 404 (404.html — untuk /careers)

- TANPA redirect, URL tetap https://metriklab.example Judul "404 - Page Not Found | Metrik Lab".
- Panel berbingkai terpusat: eyebrow "ERROR 404" + "404" serif besar + H2 verbatim "The page you are looking for can't be found" + pill hitam "← Return Home" (TIDAK diklik) + header/footer sama.
- TIDAK ADA form, TIDAK ADA konten careers.

## §9. PRICING (pricing.html — dari /pricing → /pricing/)

- Judul "Metrik Lab Pricing | Transparent Cost Per Lead". H1 yang sama "Simple, transparent pricing", toggle yang sama dan tiga paket/harga yang sama seperti di homepage.
- "The math that actually matters." — "Comparing tools based on 'credits' is intentionally confusing. We break it down by what you actually care about: The true cost per 100 verified leads."
- Perbandingan vs Clay, Apollo, Origami: Metrik Lab "~$20.00 / As low as $9.90 at scale", Clay "~$15.00+ per 100 verified leads*", Apollo "~$19.00+ Adjusted for bounce rate", Origami "~$29.00 Starter (Credit Based)" + baris "Predictable Flat Pricing", "Built-in LinkedIn Matching", "COSTS EXTRA", "MANUAL", "Average Setup Time 5 MINS / WEEKS / DAYS / MINS" — pemetaan baris-ke-kolom persis TIDAK sepenuhnya terverifikasi — replika tampilkan nilai + catatan + footnote "* Clay calculates 1 email finding = 2 data credits + 1 action credit."
- "The fine print, in plain English." — "3-DAY FREE TRIAL" (coba aplikasi selama 3 hari sepenuhnya gratis, akses penuh dengan beberapa batasan); "BILLING & CYCLES" (ditagih di muka bulanan atau tahunan; paket tahunan termasuk diskon 2 bulan di checkout; ganti siklus di dashboard); "NO LOCK-IN CONTRACTS" (batalkan kapan saja dengan satu klik; akses berlanjut sampai akhir periode penagihan, tanpa penagihan lebih lanjut); "STILL HAVE QUESTIONS?" (transparan tentang data dan penagihan; volume kustom — "Contact Support").
- TIDAK ADA form di halaman ini.

## §10. ABOUT (about.html — dari /about/)

- Judul "About Metrik Lab | B2B LinkedIn Lead Generation". Eyebrow "OUR STORY", H1 "About Metrik Lab", kolom teks sempit terpusat (diringkas: didirikan 2025; berawal sebagai alat pemantau Reddit, berkembang jadi social listening multi-platform, lalu pivot ke lead LinkedIn qualified; produk asli di-open-source sebagai "OmniHawk", dapat dijalankan lokal atau self-hosted gratis).
- Penutup: "Our mission today remains exactly the same as it was on day one - to help companies find customers." + "Animesh S. / Founder, Metrik Lab".
- TIDAK ADA form.

## §11. BLOG (blog.html — dari /blog/)

- Judul "Metrik Lab Blog | Sales Listening, Reddit Leads, and GTM Tactics". H1 "Blog" + "Deep dives into the intersection of marketing, technology, and business growth."
- 1 artikel featured (lukisan sungai/pepohonan — panel berlabel, tanpa tanggal): "How to Write a B2B Ideal Customer Profile (ICP) That Actually Generates Leads" + "READ ARTICLE" (TIDAK diklik).
- Grid 3 kolom 32 artikel lebih lanjut (thumbnail lukisan lanskap — panel berlabel — + tanggal + waktu baca), antara lain: "5 Best SaaS Launch Platforms to Find More Customers" (AUG 14, 2026, 4 MIN READ), "How to Find LinkedIn Leads with Claude Code (2026 Guide)" (AUG 13, 2026), "How to Find B2B Leads on LinkedIn Without Paying for Sales Navigator (2026)" (AUG 12, 2026, 6 MIN READ), "7 Best MCP Servers for Sales and Lead Generation (2026 Guide)" (AUG 11, 2026, 10 MIN READ), "5 Best Evaboot Alternatives in 2026" (AUG 10, 2026), "Koala Shut Down A Year Ago: What GTM Teams Should Do Next (2026)" (AUG 9, 2026), "Metrik Lab vs Clay: 2026 Comparison — Power vs Speed in Outbound" (AUG 8, 2026), "10 Best LinkedIn Lead Generation Tools in 2026" (AUG 5, 2026, 24 MIN READ), sampai "Introducing Search Settings in Metrik Lab" (OCT 29, 2025) — total 33 artikel.
- TIDAK ADA form.

## §12. CATATAN & ANOMALI

- Harga bulanan (non-yearly) TIDAK terverifikasi; jawaban FAQ selain yang pertama TIDAK terverifikasi; pemetaan per-kolom tabel perbandingan harga TIDAK sepenuhnya terverifikasi.
- Gerakan/durasi marquee featured strip TIDAK terverifikasi; efek scroll-reveal/fade TIDAK terukur timingnya; durasi animasi mengetik MCP TIDAK ditiming.
- TIDAK ADA banner cookie, loader, atau alamat fisik yang teramati di mana pun.
- Harga ditulis dengan simbol $ saja (tulis "$" saja, bukan kode mata uang tiga huruf).


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Animasi mengetik prompt MCP (Find| tumbuh) | Load otomatis | Prompt mengetik bertambah karakter demi karakter | Tidak ditiming | Terverifikasi |
| 2 | Header sticky/fixed tetap di atas saat scroll | Scroll | Header tetap terlihat di setiap posisi scroll | Tidak ada | Terverifikasi |
| 3 | Marquee strip Featured & Trusted By bergerak | Otomatis | Baris badge bergeser horizontal | Tidak terverifikasi | BELUM terverifikasi |
| 4 | Scroll-reveal / fade section saat scroll | Scroll | Section memudar masuk saat terlihat | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Accordion FAQ terbuka (11 pertanyaan tertutup) | Klik | Jawaban pertanyaan tampil | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Toggle Monthly menampilkan harga bulanan | Klik toggle | Harga kartu berubah ke bulanan | Tidak terverifikasi | BELUM terverifikasi |
| 7 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 8 | Dialog cookie muncul | Load | Tidak ada dialog cookie di situs mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metriklab.example — dicek terminal 27 Nov 2026, homepage 143.049 byte, CSS 2 file, total 226.030 karakter (_platform_-monitoring.CdCpo94t.css 110.236; _slug_.DIBDSWNH.css 115.794).
- Font: Inter Sans (sans, file /Inter-Sans.woff2) + Newsreader (serif, file /_astro/newsreader-latin-400-normal.BFBkh4jY.woff2 dan newsreader-latin-500-normal.B66TYsaK.woff2).
- Warna token: latar cream/off-white (bg-background), teks foreground hitam; aksen hijau limau; badge hover memakai opacity 40% → 100%.
- Prompt box / elemen utama: tidak ada prompt box; transisi umum .15s (14×); easing tersering cubic-bezier(.4,0,.2,1) (14×); durasi Tailwind 150/200/300/500/700/1000ms.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Marquee (strip footer, opacity 0.01) | 60s linear infinite | linear | CSS (.marquee-container) |
  | Dot status berdenyut (animate-pulse) | 2s infinite (varian lambat 6s) | cubic-bezier(.4,0,.6,1) | CSS (.animate-pulse) |
  | Ping | 1s infinite | cubic-bezier(0,0,.2,1) | CSS (.animate-ping) |
  | Spin | 1s / 60s infinite | linear | CSS (.animate-spin) |
  | Hover badge strip Featured | 700ms | ease-out | HTML mentah (transition-all duration-700) |
- Layout & mobile: container max-w-7xl (1280px); H1 font-serif text-5xl (48px) HP / md:text-6xl (60px) / lg:text-[72px] (72px); grid 1 kolom HP / md:2 / lg:6 (footer); breakpoint min-width 640/768/1024/1280/1400px; prefers-reduced-motion TIDAK ADA.
- Yang BELUM TERAMATI: durasi animasi mengetik prompt MCP (digerakkan JS, tidak ada durasi caret/typing di CSS); durasi transisi header sticky, accordion FAQ, toggle Monthly, dan scroll-reveal (tidak ada aturan durasi untuk elemen-elemen itu di CSS yang terunduh); loader dan dialog cookie (tidak ada di CSS maupun HTML).
- Temuan: animasi marquee 60s linear infinite di CSS HANYA milik strip footer (class .marquee-container, opacity 0.01, pointer-events-none, hidden di mobile, berisi badge "Featured on Wired Business" dkk.) — BUKAN strip hitam "FEATURED & TRUSTED BY" di bawah hero; strip itu di HTML mentah adalah baris flex statis (overflow-hidden, tanpa animasi) dengan badge yang diulang — jadi baris 3 §8A tetap "Tidak terverifikasi". 0 <video> di HTML mentah.
