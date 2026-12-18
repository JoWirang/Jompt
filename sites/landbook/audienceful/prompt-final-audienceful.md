Bangun ulang website KinetixOps 43 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — KinetixOps 43

- URL: https://kinetixops43.example
- Jenis situs: SaaS agentic email marketing
- Tanggal observasi: 27 Nov 2026 (06:36–06:39 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll pelan dari atas ke bawah lalu kembali ke atas; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: KinetixOps 43
- URL: https://kinetixops43.example
- Jenis situs: Agentic email marketing automation (SaaS)
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:36–06:39 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing termuat, /blog termuat, /about, /contact, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat, redirect ke https://kinetixops43.example |
| Pricing | /pricing | Termuat, tanpa redirect, tanpa 404 |
| About | /about | 404 (template sama dengan /contact dan /careers) |
| Blog | /blog | Termuat, tanpa redirect, tanpa 404 |
| Contact | /contact | 404 (template sama) — TIDAK ADA contact form/detail kontak |
| Careers | /careers | 404 (template sama) — TIDAK ADA lowongan |

- Header sticky/fixed latar putih. Dropdown Platform/Solutions/Integrations/Resources TIDAK dibuka — isinya TIDAK terverifikasi, JANGAN bangun konten dropdown.
- Widget agent persisten di tengah bawah ("Ask KinetixOps 43's agent anything…") menutupi sebagian gambar hero, sebagian heading "Start for free" terakhir, dan sebagian area kontak footer.
- TIDAK ADA loader. TIDAK ADA dialog cookie di homepage maupun kelima sub-page.

## §3. DESAIN GLOBAL

- Palet putih + hitam + aksen biru + pixel type untuk beberapa heading.
- Header putih sticky; section bernomor [01]–[07]; footer hitam.
- Heading besar campuran pixel/block type dan serif ("Agentic" pixel, "Email." serif).

## §4. HEADER (HOMEPAGE)

- Header sticky/fixed latar putih: logo "KinetixOps 43" + mark hitam (teks saja) di kiri; tengah/kanan "Platform" / "Solutions" / "Integrations" / "Resources" (masing-masing panah dropdown — TIDAK dibuka) + "Pricing" + ikon search + pill outline "Login" + pill biru "Start free" (TIDAK diklik).

## §5. HOMEPAGE

### Hero
- Heading besar "Agentic Email." ("Agentic" pixel/block typeface, "Email." serif) + subheadline "One platform for all Email Campaigns, Marketing Automation, Newsletters, Forms and Transactional mail." + tombol biru "Try it for free" (TIDAK diklik).
- Baris gambar desain email bertingkat, sebagian terpotong di fold (panel berlabel): email studio arsitektur oranye/maroon "Albertson House"; email skincare wanita pirang kuning di atas hijau "Kismet"; email peluncuran pembuat kopi cream "Aether"; pelari puffer-jacket perak di salju "Blur" / "The Space Jacket"; email peluncuran produk neon biru gelap "Fuse".
- Screenshot builder email besar + panel agent (panel berlabel): "Agent", "Win back everyone who's gone quiet in the last 90 days.", "Done. I drafted a win-back in your voice for 1,284 people, ready for Tuesday morning.", "SEND EMAIL", "We saved your spot", "Gone quiet · 1,284 · Tue 9:00 AM", "Schedule" / "Edit".

### Logo pelanggan
- "Trusted by 10,000+ modern businesses" — Stripe, Partiful, JOE & THE JUICE, Ogilvy, Polaris, T-Mobile (teks saja).

### [01] THE PLATFORM
- "All-in-one platform for both humans and agents to run customer messaging." + "Explore the platform →" (TIDAK diklik) + tab "List management" (terpilih), "Campaigns & Newsletters", "Email design systems", "Marketing Automations", "Forms, Popups & Landings", "Analytics & Reports", "Preference centers".
- Hanya panel terpilih yang dibangun: daftar 152,481 subscriber + segmen "Lapsed 90+ days" dan "Repeat buyers" + catatan.

### [02] TEMPLATES
- "Gorgeous templates for emails, forms, popups and landing pages." + "Browse templates →" (TIDAK diklik) + tab "Email templates" (terpilih), "Form templates", "Popup templates", "Landing templates", "Automation templates" + carousel horizontal (panel berlabel): Fuse, Massive agency newsletter, Kismet, Assembly v10, email fashion foto hero lari.

### [03] AGENTIC AI
- "Go full autonomous. Use our agent or connect Claude, ChatGPT or any agent free." + "Connect your agent →" (TIDAK diklik) + tab use-case termasuk "Set up a full year of email campaigns in minutes." (terpilih: rencana 2027 "48 drafts ready", Jan "New year sale" sampai Dec "Holiday countdown", "Scheduled. Nothing sends until you approve it."), "Build 25+ automations…", "Turn rough notes into a polished newsletter.", "Ship every receipt and reset in an afternoon.", "Announce every launch…", "Clean your list…", "Launch a signup form…", "Find out what's working…". Hanya panel terpilih yang dibangun + catatan.

### [04] INTEGRATIONS
- "Deep integrations and flows that build themselves, and track revenue." + "See all integrations →" (TIDAK diklik) + chip Shopify, Stripe, WooCommerce, BigCommerce, Square, "View all integrations" + gambar automasi abandoned-checkout dark-mode (panel berlabel) + panel "Run history": 21 completed, 2 in progress, 1 blocked, $18,420 earned in 30 days + email "Subject: You left something behind… Did you forget your cart?"

### [05] MARKETING AUTOMATION
- "The whole Shopify and Stripe customer lifecycle, handled for you." + tab Welcome (terpilih), Browsed, Abandoned cart, Post-purchase, Review request, Reorder, Back in stock, Trial ending, Failed payment, Cancellation, Win-back + panel kode ("const event = await KinetixOps 43.events.get(id)"), trigger/output ("customer.created", "hello@kinetixops43.example · accepts marketing", "SEND · WELCOME, 10% OFF", "FLOW · ONBOARDING, 4 EMAILS") + revenue "Email revenue · 30 days $36,635", "$18,420 Black Friday · day 1", "$11,905 Welcome series", "$6,310" + 3 kartu fitur: "Revenue tracking", "Dynamic content" ("Hi {{ first_name | default: "there" }}" + blok if/else diskon 10%), "Shopify product feeds" (Space Jacket "$349", Red Overcoat "$299", Fleece Zip "$199", "Feed · New arrivals", "Synced"). Tulis "$" saja.

### [06] INFRASTRUCTURE
- "Deliverability monitoring suite and full transactional API, built in." + "Explore deliverability →" (TIDAK diklik) + gambar dashboard deliverability (panel berlabel): health score 100, 99.2% delivered, SPF/DKIM/DMARC passing, Gmail 99.4%, Outlook 98.9%, Yahoo 98.2% + kartu teks "send.acme.com", "24/7 checks", "Domain reputation High", "IP reputation High", "Scale to millions without stress", "Repairing send.acme.com", "List verified", "312 removed", "Bounces classified", "41 soft, retrying", "Sending gradually", "40% of list", "Warm-up", "Day 6 of 14", "Deliverability Repair Agent" + contoh API "POST /v1/transactional", ""template":"payment-receipt"", ""to":"hello@kinetixops43.example"", "202 · delivered in 1.2s".

### [07] CUSTOMERS
- "See why 10,000+ businesses migrated from Klaviyo, Mailchimp, Omnisend, Brevo, ActiveCampaign, Braze, Iterable, Campaign Monitor, HubSpot, MailerLite…" + "Try it out free" (TIDAK diklik) + statistik/testimoni "99.7% average delivery rate" (Matthew (@Whale), Founder, ReallyGoodEmails.com); "32% increase in sales from email" (Kelly Smith, Chief Digital Officer, Athletic Greens); "100s of hours saved" (Andy Karp, Marketing Consultant) + foto testimoni (panel berlabel) + nama kompetitor berputar (screenshot hanya satu nama dalam satu waktu, mis. "Braze" — replika pakai nama berputar + catatan).

### Final CTA
- Section hitam: "Start for free" + "Create your account" + "1,000 SUBSCRIBERS FREE, FOREVER · NO CREDIT CARD" — sebagian heading tertutup widget agent + catatan.

## §6. FOOTER

- Footer hitam: kolom pertama hanya logo + "Features" (Email Marketing, Marketing Automation, Transactional Email, AI Email Builder, AI Email Marketing Agent, Email Marketing MCP Server, Email Templates, Email Signup Forms, Lead Magnets, Email Segmentation, Built-in CRM, Email Deliverability, Email A/B Testing, AI Email Newsletters, "View all ↓"), "Integrations" (Shopify, Stripe, Webflow, WordPress, Zapier, Claude, ChatGPT, Framer, Wix, Squarespace, Notion, WooCommerce, HubSpot, Clerk), "Compare" (vs Mailchimp, vs Klaviyo, vs Kit (ConvertKit), vs Constant Contact, vs HubSpot, vs ActiveCampaign, vs Amazon SES), "Resources" (Help Center, API Reference, Free Templates, Email Templates, Automation Templates, AI Email Prompts, Inspiration, Changelog, Blog, Affiliate Program), "Use Cases" (SaaS, Ecommerce, Startups & Tech companies, Small Businesses, Agencies, Youtubers, Non-Profits & Foundations), "Free Tools" (SPF & DKIM Checker, Klaviyo Pricing Calculator, "Browse all →"), "Company" (Pricing, Terms of Service, Privacy Policy, GDPR, Acceptable Use) (TIDAK diklik).
- Baris bawah "© 2021–2026 KinetixOps 43" + "Contact us:" + tombol "Sales" dan "Support" (TIDAK diklik) + wordmark "KinetixOps 43" pixelated sangat besar di bawah batas footer.
- TIDAK ADA alamat jalan / nomor telepon / alamat email — JANGAN karang.
- Harga paket TIDAK ADA di homepage — hanya angka revenue/produk + "1,000 SUBSCRIBERS FREE, FOREVER".

## §7. PRICING (pricing.html — dari /pricing)

- Judul "Pricing | KinetixOps 43". Heading "Start free. Pay when you grow." + subtext "Every plan includes the full editor, automations, forms, and managed deliverability. You only pay for the size of your list."
- Slider contacts di "3,000" ("Drag to select number of contacts" + toggle "Yearly: 2 months free" / "Monthly" — TIDAK diinteraksi; replika tampilkan slider pada 3,000 + toggle yearly + catatan).
- Harga persis pada pengaturan itu: Free "$0 /mo", 1,000 contacts, "Join free", 1 user, 1 automated flow, 1X AI usage credits; Essentials "$29 /mo, billed yearly", 3,000 contacts, 3 users, 3 automated flows, 6X AI credits, Custom domain, No KinetixOps 43 logo, Custom archives, Multiple publications; Growth "$56 /mo, billed yearly", 3,000 contacts, "Popular", Unlimited users, Unlimited automations, 20X AI credits, Advanced analytics, Multiple domains, Deliverability monitoring suite, A/B testing; Enterprise ditangani langsung ("Talk to sales →") (TIDAK diklik).
- "Trusted by 10,000+ modern businesses" (Joe & The Juice, Soho House, Moov, Spike, Webflow) + "Compare every feature." (termasuk "Dedicated IPs $79/mo" + "Show all features") + testimoni 99.7% / 32% / 100s yang sama + "Pricing FAQs" ("Do you offer free trials?" — ter-expand: "Yes. New accounts start with a 14-day free trial of the Growth plan, and no credit card is needed."; plus "Do you offer discounts?", "Is KinetixOps 43 GDPR compliant?", "Can you help me migrate from another platform?") + "Finally solve email." / "Start free" / "No credit card. 1,000 subscribers free."
- TIDAK ADA form. Harga pada nilai slider selain 3,000 contacts dan harga monthly (non-yearly) TIDAK terverifikasi.

## §8. BLOG (blog.html — dari /blog)

- Judul "From the Blog | KinetixOps 43". Halaman hitam + heading "The blog" dalam tipe pixel.
- Artikel featured "Email Deliverability: An exhaustive checklist of all factors (2026)" + ilustrasi kaleng "SPAM" di dalam amplop besar (panel berlabel) + teks "How to stay out of spam, maintain a healthy email list, and keep a good reputation with email inbox providers like Gmail and Outlook."
- Item samping/terbaru: "20 Best Onboarding Email Software Tools for SaaS (2026)" (Comparisons · Nov 24, 2026), "How to Migrate From Ortto: Export, Rebuild Journeys and Cancel" (Guides · Nov 24, 2026), "Event-Based Email Automation: A Practical Guide With Code" (Guides · Nov 24, 2026), "9 Best Keap Alternatives for CRM and Email Marketing in 2026" (Comparisons · Nov 23, 2026).
- Section kategori AI & agents, Comparisons, Shopify, Pricing, Deliverability, Guides + "All posts" + tombol filter "All" (ditekan), "AI & agents", "Comparisons", "Shopify", "Pricing", "Deliverability", "Guides" (TIDAK diklik) + daftar post panjang dari Nov 24, 2026 kembali ke Dec 14, 2022 + "Email? Easy." / "Join free" / "Learn more" + gambar editor (panel berlabel).
- TIDAK ADA form.

## §9. 404 (404.html — template yang sama untuk /about, /contact, /careers)

- Judul "Not found | KinetixOps 43". Pesan persis: "404", "Page not found", "Sorry, we couldn't find the page you're looking for." + tombol "Go Home" dan "Go Back" (TIDAK diklik) + footer hitam standar di bawah.
- TIDAK ADA form. TIDAK ADA contact form dan TIDAK ADA detail kontak di /contact.

## §10. ANIMASI & GERAKAN

- Heading pixel/scramble reveal (mis. "that build themselves" di [04], "businesses" di [07], "Start for free" di CTA — scroll/load-triggered pixel-scramble reveal; durasi TIDAK dapat ditiming).
- Nama kompetitor berputar di [07] (satu nama dalam satu waktu, mis. "Braze").
- Header sticky tetap terlihat saat scroll.
- TIDAK ADA video autoplay, auto-advance carousel, atau animasi hover yang terverifikasi.

## §11. FORMULIR

- TIDAK ADA form di homepage, pricing, blog, maupun halaman 404.

## §12. CATATAN & ANOMALI

- Widget agent persisten menutupi sebagian gambar hero, sebagian heading "Start for free" terakhir, dan sebagian area kontak footer — replika tampilkan widget persisten + catatan.
- Dropdown header TIDAK dibuka — isinya TIDAK terverifikasi dan TIDAK dibangun.
- Hanya panel tab terpilih yang dibangun di [01] Platform, [02] Templates (tab Email templates), [03] Agentic AI; panel tab lain TIDAK terverifikasi.
- Harga pricing hanya terverifikasi pada slider 3,000 contacts + yearly; harga monthly dan nilai slider lain TIDAK terverifikasi.
- Harga ditulis dengan "$" saja; TIDAK ADA kode mata uang tiga huruf di build.
- TIDAK ADA loader dan TIDAK ADA dialog cookie di situs asli.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Heading pixel/scramble reveal | Scroll / load | Huruf tampil sebagai blok pixel lalu utuh (mis. that build themselves, businesses, Start for free) | Tidak ditiming | Terverifikasi |
| 2 | Nama kompetitor berputar di section Customers | Load otomatis | Satu nama dalam satu waktu (mis. Braze) | Tidak ditiming | Terverifikasi |
| 3 | Header sticky tetap terlihat saat scroll | Scroll | Header menempel di atas | Tidak ada | Terverifikasi |
| 4 | Widget agent persisten di tengah bawah | Load | Widget tetap terlihat, menutupi sebagian konten | Tidak ada | Terverifikasi |
| 5 | Tab Platform berganti panel | Klik tab | Panel berganti (List management / Campaigns / Design systems / Automations / Forms / Analytics / Preference centers) | 0.5s (fade-in, duration-500) | BELUM terverifikasi |
| 6 | Tab Templates berganti panel | Klik tab | Panel berganti (Email / Form / Popup / Landing / Automation templates) | 0.5s (fade-in, duration-500) | BELUM terverifikasi |
| 7 | Tab Agentic AI use-case berganti panel | Klik tab | Panel use-case berganti | 0.5s (fade-in, duration-500) | BELUM terverifikasi |
| 8 | Carousel auto-advance | Tidak ada pemicu | Tidak ada auto-advance carousel yang terverifikasi | Tidak ada | TIDAK ada |
| 9 | Animasi hover | Hover | Tidak ada animasi hover yang terverifikasi | 0.15s (default transition) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kinetixops43.example — dicek terminal 27 Nov 2026, homepage 792.704 byte, CSS 3 file, total 313.286 karakter (+ 1.761 karakter inline = 315.047 karakter total).
- Font: Inter 400–900 (79fbe2a531fb9795-s.p.woff2) + Satoshi 600 (12084922609e6532-s.p.woff2) + w95 pixel font (ad151931b363bce9-s.woff2, w95f.woff2) untuk heading pixel ("Agentic", heading pixel).
- Warna token: #000000 (224×), #ffffff (90×), aksen biru #3080ff (21×), #1f1d1a, #635bff, #f8f8f2; token oklch (Tailwind).
- Prompt box / elemen utama: tidak ada prompt box; nav .site-nav fixed top-0, h-14 (56px); H1 text-[56px] md:text-[84px] wide:text-[92px] wider:text-[102px], leading 1.05, tracking -0.03em; span "Agentic" font w95, font-size 1.05em.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Default transition | 0.15s | ease | --default-transition-duration:.15s; duration classes 0/150/200/300/500/700 |
| Enter / exit | 0.15s | ease | keyframes enter/exit, var(--tw-duration,.15s) |
| Accordion | 0.2s | ease-out | accordion-down/up var(--tw-duration,.2s) ease-out |
| Fade-in panel tab | 0.5s | fade-in | class animate-in fade-in duration-500 di HTML (panel tab) |
| Bounce | 1s infinite | cubic-bezier(.8,0,1,1) / cubic-bezier(0,0,.2,1) | --animate-bounce |
| Ping | 1s infinite | cubic-bezier(0,0,.2,1) | --animate-ping |
| Pulse | 2s infinite | cubic-bezier(.4,0,.6,1) | --animate-pulse |
| Spin | 1s infinite | linear | --animate-spin |
| Hover | 0.15s | — | transition opacity/color/box-shadow/background-color .15s |
| Video | 0 <video> di HTML mentah | — | homepage.html |
- Layout & mobile: container max-w-[1100px] (dan variasi); grid 1 kolom HP / sm:2 / md:3 / lg:3–6; breakpoint min-width 40/48/64/80/96/100/120rem, 768px, 1024px; prefers-reduced-motion 1 aturan.
- Yang BELUM TERAMATI: durasi pixel/scramble reveal heading (JS-driven, tidak ada keyframe scramble/pixel di CSS); durasi rotasi nama kompetitor (JS, tidak ada di CSS); durasi auto-advance carousel (tidak ada — carousel horizontal scroll manual).
