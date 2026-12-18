# FINAL REPLICA PROMPT — Harbor Clinic (harborclinic.example)

- Site URL: https://harborclinic.example
- SITE TYPE: Company profile / white-label telehealth, multi-page
- Observation date: Thursday 26 Nov 2026, 08:35–08:42 +03 (Asia/Riyadh), desktop browser
- Single source of truth: the visual inspection report `~/workspace/replika-website-270/inspeksi-visual-batch13-2026-11-26.md`, Harbor Clinic section
- Note: all hex values below are VISUAL ESTIMATES from screenshots, not values from the site's stylesheet.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website to match the original exactly 1:1.

## GOAL

Rebuild the Harbor Clinic website (https://harborclinic.example) so it matches the original EXACTLY 1:1 — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## GROUND RULES

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Record FACTS, then REBUILD from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site — if the site has no hero, no pricing, no form, do not invent one.
4. What is copied is the site's own DESIGN + CONTENT (text, numbers, images, structure). The replica is for learning and design reference only, not to be published as another commercial product.

## PHASE 0 — SITE TYPE & SITEMAP

- Site type: company profile / white-label telehealth, multi-page.
- Sitemap (observed pages only):
  - Homepage — https://harborclinic.example — title "White-Label Telehealth & Virtual Care | Harbor Clinic"
  - Care Platform (Virtual Care) — https://harborclinic.example — title "Virtual Care Platform: Intake, Visits & Care Plans | Harbor Clinic"
  - Evo — https://harborclinic.example — title "Evo: Virtual Care for Employers | Harbor Clinic"
  - About — https://harborclinic.example — title "About Harbor Clinic | Our Story, Team and History"
  - Blog — https://harborclinic.example — title "Blog: Virtual Care and Telehealth Insights | Harbor Clinic"
  - Contact — https://harborclinic.example — title "Contact Harbor Clinic: Talk With Our Team | Harbor Clinic"
  - Videos & Webinars — https://harborclinic.example — title "Healthcare Videos & Webinars | Harbor Clinic"
- Notes: the guessed URL /care-platform returns "Page Not Found | Harbor Clinic" — "We can't find that page." The real address is /virtual-care. The guessed /videos-and-webinars returns 404; the real address is /webinars. There is NO Pricing page; /pricing was not opened (no link to it was seen).
- Content: static text/images; no live prices, no login/paywall content observed; no dark/light mode observed.

## PHASE 1 — OBSERVATION (recorded facts)

### Loader

- NO loader/preloader was seen. On the first load and 2 reloads the page went straight to the hero, with no logo, text, percentage, or preloader spinner observed in any screenshot or page view. Loader duration: not recorded (there is no loader to measure).

### Header / navigation

- Logo: "Harbor Clinic" (left).
- Buttons/menus: "What We Do", "Who We Serve", "Our Approach", "Resources".
- Search icon.
- Button: "Request a demo" (href https://harborclinic.example).

### Hero (homepage)

- H1: "Care that feels like you, at every step."
- Subtext: "Harbor Clinic delivers treatment and ongoing virtual care under your brand: on your site, in your app, and connected to your systems."
- Buttons: "Request a demo", "Explore Evo".
- Hero demo card (ILLUSTRATIVE, example data — label it "example data" / "illustrative" in the build): "Welcome to Acme Inc." / "What's your question?" / "Pink eye" (later views show "Urinary symptoms" and "Sinus symptoms", and "Acme Health Plan" / "Acme AI"), "Online visit", "Acme Treatment Plan".

### Homepage sections, in order — CANONICAL 08:42 version (last full DOM view, 117 refs)

(a) "Trusted by leading healthcare organizations" — logos: SSM Health, Mount Sinai, OSF HealthCare, MUSC Health, WellNow Urgent Care, Rush, Intermountain Health, Hackensack Meridian Health, Luminis Health, MemorialCare.
(b) "How Harbor Clinic works" — "An intelligent care delivery system that makes healthcare faster, smarter, and more accessible." + "A globe turned to the United States. Separate points of care light up and fade, then lines join them." with 4 numbered steps "1 Ask, 2 Chat, 3 Visit, 4 Plan"; statistics "100M+ lives covered", "50 states and D.C.", "30,000+ employers served with Evo", "70,000+ physician hours invested in Harbor Clinic Hybrid AI"; and "One experience for both patients and care teams. One view for everyone." with tabs "Patient experience" / "Clinician experience".
(c) "Ways to Care" — "Care for today and over time." (Primary Care, Urgent Care, Behavioral Care, Chronic Condition Care, Weight Management, Prevention & Wellness), "Find the right care." (Provider Information & Profiles, Search & Scheduling, Provider Data & Insights), "Clinical intelligence." (Managed Clinical Protocols), "Native to your brand, your site, your systems." (Integrations, Security & Compliance), "Under your brand or ours." (Your Brand, Evo).
(d) "Customer results" — "$4M in savings through AI-enabled self-service at a health plan", "$1.8M saved per 1,000 virtual visits at Intermountain Health", "$1M in revenue and a 4% market-share lift at a health system", "$2.9M in avoided costs and time savings at OSF HealthCare", "70,000+ physician hours invested in Harbor Clinic Hybrid AI", "100+ asynchronous clinical protocols".
(e) "Who we serve" — tabs "Healthcare & Life Sciences" / "Government" / "Employers & Payers", text "Harbor Clinic helps healthcare organizations expand access, reduce costs, and improve outcomes with digital care."
(f) "Backed by leading investors" — Thrive Capital, General Catalyst, GV, Salesforce Ventures, IVP, BoxGroup, Bonfire Ventures.
(g) "From the newsroom" — "Harbor Clinic Launches Evo to Drive Cost Diversion with Faster, High-Quality Virtual Care for Employers", "Harbor Clinic Buys UCM Digital Health — Its Fifth Acquisition in Three Years", "Harbor Clinic Launches Concierge Virtual Care—Including Subscriptions, Labs, and Integrated Experiences", "Harbor Clinic Partners with Rush University System for Health to Launch AI-Powered Rush Connect, Expanding On-Demand Care Access".
(h) "About Harbor Clinic" — "Scale what makes healthcare human." + "Harbor Clinic is an intelligent care delivery system that connects patients, clinicians, and organizations to make high-quality care easy to access and easy to deliver.", link "Learn more".
(i) CTA "See Harbor Clinic in action" — "Maximize clinical capacity, reduce administrative burden, expand access, and increase patient satisfaction.", button "Request a demo".
(j) Newsletter "Stay in the loop" (see Forms below).

### IMPORTANT DISCREPANCY — variant homepage sections observed in another load (08:36–08:37), order unverified — possible A/B test

The 08:36–08:37 views showed additional/different homepage sections NOT present in the full 08:42 DOM view: tab "What we do" (Asynchronous Care, Live Visits, Care Services, Access & Navigation, Conversational AI), "Why Harbor Clinic — One care delivery system, built for every way you deliver care." (Hybrid AI, Clinical Network, White-label), tab "Who we serve" (Health Systems, Health Plans, Employers, Brokers, Veterans), Security & Compliance section (HIPAA, SOC 2 Type II, HITRUST, WCAG 2.2 AA, Epic, Cerner, 99.9% uptime), "The Harbor Clinic Effect" with a quote from "Dr. Mark A. Smith, Chief Medical Officer" and figures "$12", "$40", "1M", "25%", and "From the blog / Latest thinking". Their exact order versus the 08:42 version is unverified — possibly an A/B test. RECORD these variant sections in the specification as "observed in another load, order unverified — possible A/B test" and DO NOT include them in the homepage build (the build uses the 08:42 version); also note this in the diff report.

### Footer (all pages)

- "An intelligent care delivery system."
- What We Do column: Care Platform, Asynchronous Care, Live Visits, Care Services, Access & Navigation, Evo.
- Who We Serve column: Health Systems, Health Plans, Employers, Brokers & Benefit Distributors, Veterans Health, All audiences.
- Our Approach column: Conversational AI, Managed Clinical Protocols, Clinical Network, Clinical Quality, Integrations, Security & Compliance.
- Resources & Company column: All Resources, Blog, Case Studies, Guides, Videos & Webinars, Press, About, Careers, Contact.
- "A trusted and secure platform." — "SOC 2 Type 2 audited", "HITRUST certified", "HIPAA compliant", link "Security & Compliance →".
- LinkedIn, Facebook, X, Email Opt-In, Privacy Policy, Your Privacy Choices, Terms & Conditions, Applicant & Candidate Privacy Notice.
- "© 2026 Harbor Clinic Labs, Inc. All rights reserved."
- "Illustrative patient and care-team experiences, shown with example data. Configuration varies by partner."

### Prices / currency

- NO product prices, plans, tiers, or subscription prices were seen anywhere; no Pricing page/link exists in the header or footer. No currency code (e.g. USD) is shown; only "$". The "$" figures seen are results/funding, NOT prices: homepage "$4M", "$1.8M", "$1M", "$2.9M"; About/press headlines "$80M", "$60M" (Series A), "$20M" seed, "$3 million"; Evo: "Visit fees vary depending on service type and may not be covered by insurance." — no amount given. Virtual Care page: "2–10x more efficient", "2-4x faster", "92%", "4.5%" — not prices.

### Video

- NO `<video>` element, autoplay video, play button on an inline player, or duration was seen in the page listings for the homepage, About, Contact, Evo, Virtual Care, Blog, or Webinars pages. Only play-triangle thumbnails were seen: the first Blog card (MemorialCare x Harbor Clinic) and several Videos & Webinars cards show a white play triangle over a still image. Duration: not recorded / not shown. No video was played — build these as labelled thumbnails + Play button, NOT video elements.

### Cookie banner / pop-ups / modals / forms

- No pop-up or modal other than the cookie banner was seen on any page opened.
- Cookie banner, on every page, bottom left: heading "Cookies on this site"; body "We use cookies to run this site and to understand how it's used. We use them for advertising only with your consent. See our Privacy Policy."; buttons "Reject All", "Accept All", link/button "Customize". The banner was NOT clicked.
- Forms seen (none filled in):
  (i) Footer newsletter on every page: heading "Stay in the loop", "Keep up-to-date with all things Harbor Clinic by signing up for our newsletter.", textbox "email" [required], button "Submit", disclaimer "Do not include medical or patient information. Harbor Clinic is not a patient portal and Protected Health Information (PHI) will be deleted…" and "hello@harborclinic.example".
  (ii) Blog/Webinars filter: combobox "All topics" (options: Artificial Intelligence, Asynchronous Care, Care Delivery, Clinical Efficiency, Clinical Quality, Company, Digital Front Door®, Industry, Integrations, Our Partners, Patient Access, Patient Engagement, Patient Experience, Provider Burnout, Regulatory, Revenue, Virtual Care), textbox "Search for an insight", link "Clear".
  (iii) HubSpot contact form: checkbox "I am a patient seeking care or support.", "First Name*", "Last Name*", "Work Email*", "Company*", "Country*", "Organization Type*" (note: "Harbor Clinic does not offer healthcare services directly… If you're experiencing a medical emergency call emergency services immediately."), "How can we help you?*" (placeholder "e.g. get a demo, partnership request, etc."), checkbox "I consent to receive communications via email from Harbor Clinic.*" (shown checked), "protected by reCAPTCHA", button "Send message". The form iframe also exposed a reCAPTCHA challenge in the accessibility tree — "Select all squares with bicycles", buttons "Get a new challenge", "Get an audio challenge", "Help", "SKIP" — NOTE IT ONLY in the specification; DO NOT build it as a solvable challenge.

### Animation / motion

- Observed: (a) the hero demo card changes automatically between states/brands (Acme Inc./Acme Health Plan/Acme AI; Pink eye / Urinary symptoms / Sinus symptoms) across views 08:36–08:42; (b) the customer logo row shifts position between screenshots; (c) statistics appear as "0M+ lives covered" etc. in one load and as final values "100M+" etc. later, indicating count-up; (d) the globe description says points "light up and fade, then lines join them". All durations: not recorded — no animation duration was measured. Scroll-reveal and hover effects: not recorded / not verified (no hover test was done).

### Other pages

- Care Platform = https://harborclinic.example — title "Virtual Care Platform: Intake, Visits & Care Plans | Harbor Clinic", H1 "One virtual care platform, from intake to care plan", subtext "Automate symptom gathering at intake. Clinicians then treat patients asynchronously or live by video, phone, or chat, with care plans in one workflow.", button "Request a demo", sections "Reduce admin work & wait times", "Asynchronous Care", "Live Visits", "Improve clinical efficiency", "Streamline triage & routing", "Drive patient satisfaction", "How it works" (Virtual intake & symptom collection, Clinical automation, Escalation when needed), "Proven results" (2–10x, 2-4x, 92%, 4.5%), quote from "Jennifer Junis, SVP, Digital Health, OSF Healthcare". No prices.
- Evo = https://harborclinic.example — title "Evo: Virtual Care for Employers | Harbor Clinic", H1 "Member care for life in motion" (large wordmark "evo by Harbor Clinic"), subtext "Keep communities healthy with customizable programs that guide members to convenient and cost-effective virtual urgent care, talk therapy, and mental health medication management.", buttons "Request a demo", "For members →", "Get in touch", sections "Meet Evo — Harbor Clinic's virtual care service for employers & health plans", "Everyday & Urgent Care", "Talk Therapy", "Mental Health Medication Management", "Drive metrics that matter" (Expand access, Lower costs, Improve experiences), "50-state access", "10x more efficient", "79 net promoter score", testimonial from "Julia R., North Carolina". No prices.
- About = https://harborclinic.example — title "About Harbor Clinic | Our Story, Team and History", H1 "We're fixing healthcare's capacity problem.", text "Harbor Clinic powers healthcare to move faster, work smarter, and deliver better care." / "We want to help fix healthcare, not disrupt it.", sections "Backed by leading investors", "Journey to Harbor Clinic" timeline 2009, 2016, 2021, 2023, 2024, 2025, 2026 ("Harbor Clinic launches Evo — In February 2026, Harbor Clinic launched Evo…"), "Vision — We power boundless care through seamless, intuitive experiences.", "Mission", values ("Seek the talent around you.", "Listen deeply to solve big challenges.", "Build it like you would for loved ones.", "Be bold. Be vulnerable.", "Move quickly for good reason.", "Celebrate the wins, no matter how small."), Leadership Team (Aniq Rahman, Founder & CEO; Aiden Feng, MD, MBA, COO; Derek Rockwell, CTO; Jillian Moulton, Chief People Officer; Stefan Behrens, PhD, Chief Strategy Officer; Tai Chung, General Counsel; Tania Terrero, MBA, VP, Clinical Operations; Katrina Bennett, VP, Customer Operations; Corey vanSpronsen, VP, Sales), "Join the team", Press list. No product prices; funding figures as in the Prices section.
- Blog = https://harborclinic.example — title "Blog: Virtual Care and Telehealth Insights | Harbor Clinic", H1 "Thoughts & insights", first card: "MemorialCare x Harbor Clinic: Scaling Access and Efficiency with AI and QuickCare" (April 28, 2026), "Choosing the Right Partner for the Rural Health Transformation Program" (January 28, 2026), "Introducing Provider Directory: Driving Access, Elevating Experiences, and Optimizing Visit Inventor[y]" (December 8, 2025), "AI for Health Plans: Expanding Access while Reducing Costs" (August 7, 2025), "How MUSC Is Advancing Equity and Access with Asynchronous Virtual Care" (July 23, 2025). Pagination "1", "2", "Next Page". No prices.
- Contact = https://harborclinic.example — title "Contact Harbor Clinic: Talk With Our Team | Harbor Clinic", H1 "Care is better when it's done together", H2 "Reach out" — "Have questions or want a demo? Fill out our form. We'll connect with you to discuss creating capacity and expanding access with your teams.", phone "844.301.0093", offices: New York "157 West 18th Street, 2nd Floor, New York NY 10011"; Minneapolis "323 Washington Ave N. Suite 200, Minneapolis, MN 55401"; Portugal "Rua Diogo de Macedo, 166 - 3 G, 4400-107 Vila Nova de Gaia, Portugal", each with "Get directions". Form as above. No prices.
- Videos & Webinars = https://harborclinic.example — title "Healthcare Videos & Webinars | Harbor Clinic", H1 "Webinars, testimonials, and stories from Harbor Clinic", cards "Scaling Intelligent Access & Personalized Care for Health Plans" (August 12, 2025), "Digital-First Strategies to Maximize Capacity, Access, & Loyalty in Primary & Urgent Care" (November 19, 2024), "Harbor Clinic's VP, Clinical AI on AI in Healthcare at TEDx" (September 12, 2024). No prices, no durations shown.
- Pages/links NOT opened (Asynchronous Care, Live Visits, Care Services, Access & Navigation, Health Systems, Health Plans, Employers, Brokers, Veterans, Conversational AI, Managed Clinical Protocols, Clinical Network, Clinical Quality, Integrations, Security & Compliance, Resources, Case Studies, Guides, Press, Careers, search overlay, "Customize" cookie dialog, "For members" link) → honest not-observed placeholder page; do NOT inventory their contents. Some images on the Evo/Virtual Care pages were reported by the browser as failing to load/decode in some views — do not claim their exact visuals.

## PHASE 2 — SPECIFICATION

Write the observation into one specification document using the v2 standard format (IDENTITAS, PETA SITUS, PALET WARNA, TIPOGRAFI, LAYOUT UMUM, URUTAN SECTION PER HALAMAN, PER SECTION, KOMPONEN & INTERAKSI, ALUR, RESPONSIF, YANG TIDAK ADA, YANG BELUM PASTI), in Bahasa Indonesia. Include the variant homepage sections from 08:36–08:37 as "observed in another load, order unverified — possible A/B test". Include §8A exactly as below.

### §8A — Gerakan individual

Ringkasan §8A: Total: 22 gerakan. Terverifikasi (V): 4 gerakan. Belum teramati (B): 13 gerakan/elemen. Tidak ada di situs (X): 5 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Kartu demo hero berganti otomatis antar kondisi/brand (Acme Inc. / Acme Health Plan / Acme AI; Pink eye / Urinary symptoms / Sinus symptoms) | Waktu berlalu (otomatis) | Kartu demo menampilkan kondisi dan brand berbeda di berbagai tampilan 08:36–08:42 | 1s cubic-bezier(.2,.7,.2,1) — entrance animation `h27In` pada `.hero27---plan` (delay .72s) / `.hero27---visit` (delay 1.04s), @min-width 992px; interval pergantian kondisi otomatis tidak tercatat di CSS | V |
| V2 | Baris logo customer bergeser posisi antar screenshot | Load halaman / waktu berlalu | Logo SSM Health, Mount Sinai, OSF HealthCare, MUSC Health, WellNow Urgent Care, Rush, Intermountain Health, Hackensack Meridian Health, Luminis Health, MemorialCare bergeser posisi antar screenshot | 56s linear infinite — `.logos27---track{animation:lg27 56s linear infinite}` (keyframes `lg27`, inline `<style>` homepage) | V |
| V3 | Statistik count-up ("0M+ lives covered" dst. menjadi nilai akhir "100M+" dst.) | Load halaman / scroll ke section | Statistik muncul sebagai "0M+ lives covered" dst. di satu load dan sebagai nilai akhir "100M+" dst. kemudian, mengindikasikan count-up | tidak tercatat | V |
| V4 | Globe "How Harbor Clinic works" — point menyala dan memudar, lalu garis menyatukan | Load halaman / waktu berlalu | "A globe turned to the United States. Separate points of care light up and fade, then lines join them." | tidak tercatat | V |
| B1 | Tab "Patient experience" / "Clinician experience" | Klik tab | Panel pengalaman berganti; perilaku klik tab tidak diuji | tidak tercatat | B |
| B2 | Tab "Who we serve" ("Healthcare & Life Sciences" / "Government" / "Employers & Payers") | Klik tab | Panel audiens berganti; perilaku klik tab tidak diuji | tidak tercatat | B |
| B3 | Filter Blog/Webinars (combobox "All topics", textbox "Search for an insight", link "Clear") | Pilih / ketik / klik | Daftar artikel tersaring; perilaku penyaringan tidak diuji | tidak tercatat | B |
| B4 | Pagination Blog ("1", "2", "Next Page") | Klik nomor/halaman | Halaman daftar berganti; tidak diklik saat observasi | tidak tercatat | B |
| B5 | Thumbnail segitiga play (kartu Blog pertama, beberapa kartu Videos & Webinars) | Klik tombol Play | Segitiga play putih di atas gambar diam; tombol tidak diklik, tidak ada video yang diputar | tidak tercatat | B |
| B6 | Submit newsletter footer ("Stay in the loop", textbox "email", tombol "Submit") | Submit form | Form tidak diisi atau disubmit saat observasi | tidak tercatat | B |
| B7 | Submit form kontak HubSpot ("Send message") | Submit form | Form tidak diisi atau disubmit saat observasi; challenge reCAPTCHA hanya dicatat, tidak diselesaikan | tidak tercatat | B |
| B8 | Tombol cookie banner ("Reject All", "Accept All", "Customize") | Klik tombol | Banner tidak diklik; dialog "Customize" tidak dibuka | tidak tercatat | B |
| B9 | Tombol header "What We Do", "Who We Serve", "Our Approach", "Resources" | Klik tombol | Menu/dropdown header; perilaku klik tidak diuji | tidak tercatat | B |
| B10 | Ikon search (overlay search) | Klik ikon | Overlay search tidak dibuka saat observasi | tidak tercatat | B |
| B11 | Scroll-reveal section | Scroll | Section muncul saat halaman di-scroll; timing tidak diukur, tidak terverifikasi | tidak tercatat | B |
| B12 | Efek hover (nav, tombol, kartu) | Hover | Efek hover; tidak ada tes hover yang dilakukan | tidak tercatat | B |
| B13 | Challenge reCAPTCHA di iframe form ("Select all squares with bicycles") | Tampil di iframe form | Challenge terekspos di accessibility tree; hanya dicatat, tidak diselesaikan atau diinteraksi | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada loader yang terlihat di load pertama maupun 2 reload; halaman langsung ke hero | tidak tercatat | X |
| X2 | Elemen video / video autoplay / player inline | — | TIDAK ada elemen video, video autoplay, tombol play pada player inline, atau durasi di listing halaman homepage, About, Contact, Evo, Virtual Care, Blog, Webinars | tidak tercatat | X |
| X3 | Halaman Pricing / harga produk / plan / tier / subscription | — | TIDAK ada harga produk, plan, tier, atau harga subscription di mana pun; tidak ada halaman/link Pricing di header/footer | tidak tercatat | X |
| X4 | Pop-up / modal selain cookie banner | — | TIDAK ada pop-up atau modal selain cookie banner yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |
| X5 | Link / halaman Sign in | — | Tidak ada link "Sign in" yang terlihat di header/footer; tidak ada sign-in yang dicoba | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 18 gerakan/elemen.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborclinic.example — dicek terminal 27 Nov 2026, homepage 386.384 byte, CSS 1 file eksternal, total 605.885 karakter (`fabrichealth.shared.68f4567a6.css`) + 9 tag `<style>` inline di homepage total 49.998 karakter (keyframes marquee logo dan animasi entrance hero ada di `<style>` inline, bukan di file CSS eksternal).
- Font: Reckless (judul; `--font-family--titles: Reckless, sans-serif`) + Inter (body; `font-family: Inter, sans-serif`); nama file woff2 tidak tercatat di HTML mentah.
- Warna token: `--swatch--quaternary: #002237` (warna H1, navy); `#080808`; `#b8d4ff` (biru muda); `#fdd18f` (amber); `#2557c7` (biru); `#f3f1ef`; varian alpha `#00223714` / `#0022370f` / `#00223729` / `#00223712` / `#0022371f`.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: H1 class `heading-xl hero27---h1` — `font-family: var(--font-family--titles)` (Reckless), desktop fluid `font-size: max(min(min(57.6px, 6.4vh, 4vw), ...))` (maks 57.6px), tablet 3.6rem, mobile 2.5rem, `text-wrap: balance`, warna `#002237`; catatan: H1 di homepage yang terdownload berbunyi "Personalized care at population scale." — berbeda dari H1 yang teramati di browser ("Care that feels like you, at every step."), konsisten dengan diskrepansi A/B yang sudah dicatat di laporan inspeksi; tidak ada inline `style="transition..."` di HTML mentah.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Marquee baris logo (`.logos27---track`) | 56s linear infinite | linear | inline `<style>` homepage (`animation: lg27 56s linear infinite`, keyframes `lg27`) |
| Entrance kartu demo hero (`.hero27---plan` / `.hero27---visit`) | 1000ms, delay .72s (plan) / 1.04s (visit) | cubic-bezier(.2,.7,.2,1) | inline `<style>` homepage (`animation: h27In 1s cubic-bezier(.2, .7, .2, 1) both`, @min-width 992px + `prefers-reduced-motion: no-preference`; keyframes `h27In`: `translate 0 16px, opacity 0` → `translate 0 0, opacity 1`) |
| Spinner Webflow (keyframes `spin`) | 800ms linear infinite | linear | `fabrichealth.shared.68f4567a6.css` (`animation: .8s linear infinite spin`) |
| Transisi umum (`transition: all .2s` / `all .3s` / `all .5s`) | 200ms / 300ms / 500ms | ease (default) / cubic-bezier(.51,.92,.24,1.15) untuk .5s | file CSS eksternal |
| Transisi warna latar / teks | 100ms–900ms | tidak tercatat / cubic-bezier(.2,.7,.2,1) | file CSS eksternal |
| Transisi opacity / transform | 200ms–500ms | cubic-bezier(.2,.7,.2,1) | file CSS eksternal + inline (`transition: transform .3s / .6s cubic-bezier(.2,.7,.2,1)`, `transform .5s ease`) |
| Transisi clip-path | 700ms | cubic-bezier(.55,0,.25,1) | file CSS eksternal |
| Dropdown `.capacity---dropdown-list` (max-height + opacity) | 1000ms | cubic-bezier(.304,.007,.205,.989) | file CSS eksternal — dropdown ini bukan dropdown header (§8A B9), jadi B9 tetap "tidak tercatat" |
| Easing tersering | — | ease (71x), cubic-bezier(.2,.7,.2,1) (64x), cubic-bezier(.22,1,.36,1) (5x) | file CSS eksternal |
- Layout & mobile: breakpoint `@media screen and (max-width: 991px / 767px / 479px)` dan `@media (min-width: 768px)`; H1 57.6px maks desktop / 3.6rem tablet / 2.5rem mobile (lihat di atas); radius memakai nilai em/rem fluid (mis. `.1875em`–`.5625em`, satu kartu `clamp(13px, ..., 16px)`); ukuran teks memakai skala em fluid; `prefers-reduced-motion` dihormati (animasi hero hanya jalan pada `no-preference`).
- Yang BELUM TERAMATI: interval pergantian kondisi kartu demo hero (hanya durasi entrance 1s yang terukur); durasi count-up statistik; durasi animasi globe "How Harbor Clinic works" (tidak ada keyframes/animation untuk globe di CSS/file inline); durasi spesifik transisi tab, filter, pagination, scroll-reveal, dan hover — nilai transisi generik di atas tidak dapat dipetakan ke gerakan-gerakan itu, jadi kolom Durasi/Easing §8A untuk baris-baris tersebut tetap "tidak tercatat"; tidak ada variabel `--default-transition-duration` di CSS situs ini.

## PHASE 3 — BUILD 1:1 (from the specification only)

Build the site ONLY from the Phase 2 specification. Do not open the original site again to "add more" beyond the specification.

- Multi-page site: build each observed main page with working navigation between pages. Do NOT turn a multi-page site into one page, or vice versa.
- Dynamic content: build with the values observed at observation time; note in the verification report that values are a snapshot at observation time, not live.
- Pages behind login/paywall: build only the outward appearance as far as observed, and note the limitation in the verification report.
- Copyrighted photos/images: if they cannot be reused, describe them and use the mockup atau gambar generated dengan komposisi dan mood warna yang setara.
- Free choice of technology (HTML + CSS + JS; frameworks free).

### Most important rules

- COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation. Text that is all-caps in the original stays all-caps.
- DO NOT FIX ORIGINAL TYPOS/SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, DATES.
- DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a click carousel. If the original is pagination, do not make infinite scroll.
- DO NOT CHANGE THE PAGE ARCHITECTURE. One page stays one page; many pages stay many pages.
- DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
- DO NOT CHANGE FONT WEIGHT.
- DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as normal readable text, matching the final state on the original site.
- DO NOT REPLACE PHOTOS CARELESSLY. Describe the original photo in as much detail as possible; if a replacement must be used, note it as a difference in the verification report.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to copy, not to redesign.
- If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it in the YANG BELUM PASTI section.

## PHASE 4 — VERIFY (compare replica vs original)

Open the replica and the original side by side. For a multi-page site, verify page by page. Scroll both from top to bottom, section by section. Write a diff report in this format per item:

- No. | Page | Section | What is on the original site | What is in the replica | Fix required | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word-breaking, wrong interaction model.
2. Missing elements (photo, preloader, paragraph, meta line, page) and invented elements that must be removed.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, accent color used excessively.

The verification report is written separately from the specification, so the specification stays clean as the build reference.

## OUTPUT FORMAT & FILE NAMING

Each site produces 3 files, with consistent names:
1. Specification: `replika-{domain}-spesifikasi.md` (e.g. `replika-fabrichealth-spesifikasi.md`)
2. Diff report: `replika-{domain}-laporan-beda.md`
3. Combined final prompt (audit + specification + build): `prompt-replika-{domain}-final.md`

At the top of each file, state: site URL, SITE TYPE, observation date, and the note "hex values are visual estimates". Do not mix results from two sites in one file.

## HONEST LIMITATIONS (write these in the verification report if they occur)

- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stock, feeds) can only be a snapshot at observation time.
- Copyrighted photos/images cannot be copied raw for commercial use — this replica is for learning.
- Unobserved mobile/tablet behavior is written as "unverified", not guessed.
