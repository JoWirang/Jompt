# Final Prompt — Replica of PulseGrid East (#90)

- **URL:** https://pulsegrideast.example
- **SITE TYPE:** Company profile / landing page + multi-page site (fintech / API-first bank)
- **Observation date:** 26 Nov 2026 (live observation by Agot; desktop, viewport 1919×998)
- **Note:** hex values are visual estimates.
- **Source:** visual inspection report batch 18 (`inspeksi-visual-batch18-2026-11-26.md`), PulseGrid East section. No opening of the original site, no web fetch, no invention. Anything unverified is written as "not recorded".

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website to match the original exactly 1:1.

## Goal

Rebuild the website PulseGrid East (https://pulsegrideast.example) to be EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## Ground rules

1. The audit prompt is NOT the replica prompt. Record facts, then rebuild from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.
5. COPY TEXT VERBATIM. Do not paraphrase, summarize, or change capitalization or punctuation.
6. DO NOT FIX ORIGINAL TYPOS/SPELLING. Do not change numbers, prices, or dates.
7. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration not in the specification.
8. DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
9. DO NOT CHANGE THE PAGE ARCHITECTURE. A multi-page site stays multi-page.
10. DO NOT MOVE ELEMENTS. A date that originally sits in a section stays in that section, not in the footer.
11. DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
12. DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
13. If a detail is uncertain, pick the version closest to the original site, DO NOT INVENT, and write it in the NOT YET CERTAIN section.

## 1. IDENTITY

- **Site name:** PulseGrid East
- **URL:** https://pulsegrideast.example
- **Homepage title:** "Banking for ambitious technology companies — PulseGrid East"
- **SITE TYPE:** Company profile / landing page + multi-page site — API-first bank for technology companies
- **Observation date:** 26 Nov 2026
- **Content nature:** mostly static; no live prices, stock, or dynamic feeds were observed. Language: English. Dark/light mode: not recorded.
- **Subscription pricing:** There is NO monthly/annual subscription pricing on any observed page. The Fees page only lists per-transaction / per-check / per-card fees (see §7, Fees page). Do not invent subscription pricing.

## 2. SITE MAP

The site has MANY PAGES.

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://pulsegrideast.example | logo / home |
| Fees (target of "Pricing" link) | https://pulsegrideast.example (redirect from /pricing) | header "Pricing", footer "Pricing" |
| Contact us | https://pulsegrideast.example | footer "Contact us"; "Contact us" / "Contact sales" buttons on various pages |
| Updates (blog index) | https://pulsegrideast.example (redirect from /blog) | header "Updates", footer "Updates" |
| Customers | https://pulsegrideast.example | header "Customers" |
| Products — ACH | https://pulsegrideast.example | Products menu "ACH" |
| Solutions — Bill pay | https://pulsegrideast.example | Solutions menu "Bill pay" |
| 404 (Page not found) | used for /about and /careers | direct URL (no About/Careers link in header/footer) |

- **There is NO separate pricing page:** the "Pricing" link goes to /fees. DO NOT create pricing.html.
- **There is NO About/Careers page:** /about and /careers return 404. DO NOT create about.html / careers.html — the About link goes to not-found.html; there is no Careers link in header/footer.
- **There is NO standalone blog:** /blog redirects to /updates. DO NOT create blog.html.
- **Other product pages (not opened):** Bank accounts, Cards, Checks, FedNow, Real-Time Payments, Wires, Push-to-Card — links go to products-placeholder.html (one honest placeholder page, used consistently for all such links).
- **Other solution pages (not opened):** Payroll, Wallets, Embedded lending, Fund administration, Sponsor banking / Vertical SaaS — links go to products-placeholder.html.
- **Pages not opened / not verified:** Documentation (/documentation — link verified in menu, contents not opened), API reference, Changelog, Status, Privacy, Security, Terms, LinkedIn, individual Updates/Customer stories, partner fee/interest links on the Fees page. Only their names/URLs are recorded from menu/footer; their contents are not recorded. Documentation, API reference, Changelog, Status are replicated as labelled "#" links with a note in this specification (do not create invented documentation pages).
- **Main pages replicated:** index (homepage), fees, contact, updates, customers, products-ach, solutions-bill-pay, not-found, products-placeholder.

## 3. COLOR PALETTE

Hex values are visual estimates.

| Color | Estimated hex | Used for |
|---|---|---|
| White | #FFFFFF | main background of all pages |
| Black / main text | #111111 | main text, headings |
| Dark gray (dark buttons) | #1A1A1A | header "Sign up" button, dark buttons |
| Light gray (panels) | #F5F5F7 | diagram/code panels, cards |
| Gray lines | #E5E5E5 | dividers, card/panel borders |
| Gray secondary text | #6B7280 | secondary text, labels, meta |
| Dark navy (dark footer) | #0A1622 | dark footer background |
| Green (status) | #16A34A | green "Status" dot in Developers menu |
| Link blue | #2563EB | links (visual estimate, not recorded exactly) |

- Overall theme: white/light, black text, dark buttons, dark footer.
- Exact accent colors not recorded — not recorded.

## 4. TYPOGRAPHY

- **Font:** grotesque sans-serif (exact font name not recorded — not recorded).
- **Weight:** large headings medium–bold (observed); body regular; small labels regular–medium. Do not make it extra-bold.
- **Homepage H1:** "Banking for ambitious technology companies. Build great financial products with an API-first bank." — large, left-aligned (observed).
- **H1 Fees:** "PulseGrid East Technology Fees". **H1 Contact:** "Contact us". **H1 Customers:** "Built on PulseGrid East". **H1 ACH:** "Full control over FedACH". **H1 Bill pay:** "Scalable bill pay infrastructure". **H1 404:** "Page not found".
- **Alignment:** generally left-aligned.

## 5. GENERAL LAYOUT

- Container layout with a maximum width (exact value not recorded — not recorded), side padding, spacing between sections.
- Thin dividers between sections; small corner radius on cards/panels (exact value not recorded).
- Header in one row: logo left, menu center, Sign in / Sign up buttons right.
- Dark footer, multi-column.
- Mobile/tablet layout not verified (desktop only, 1919×998).

## 6. SECTION ORDER PER PAGE

### Homepage (index.html)
1. Top banner (link "Introducing PulseGrid East Bank, Member FDIC")
2. Header/nav
3. Hero — heading + "Contact sales" / "Sign up" buttons (no separate subtext paragraph)
4. "Companies building on PulseGrid East" — company logos + story links + statistics
5. "Comprehensive infrastructure to move, store, and lend money." — payment-rail sub-heading + rail buttons + code example
6. Ramp testimonial
7. "Our team comes from Stripe, Visa, and US government agencies…"
8. "Everything we learned running payments at scale drives PulseGrid East's architecture…"
9. "Trusted by companies of all shapes…"
10. "Announcing PulseGrid East Bank, Member FDIC" — text + captioned image
11. "Latest updates" — 4 latest entries + "Read more" link
12. Footer (dark)

### Fees (fees.html)
1. Top banner + header/nav (same as homepage)
2. H1 "PulseGrid East Technology Fees" + intro (truncated) + "Contact us for details."
3. "Monthly fees" — text that monthly fees vary by use case; no amount given
4. Complete fee list by category (see §7)
5. Footnote ¹
6. Links: "View First Internet Bank partner fees and interest", "View PulseGrid East Bank interest", "Save a copy of this page"
7. Footer (dark)

### Contact (contact.html)
1. Top banner + header/nav
2. H1 "Contact us" + intro text + hello@pulsegrideast.example email + Documentation, API Reference, "Looking for information on a transfer you received?" links
3. Form (see §7) + "This site is protected by reCAPTCHA."
4. Footer (dark)

### Updates (updates.html)
1. Top banner + header/nav
2. Featured: "Announcing PulseGrid East Bank" and "No Abstractions: an PulseGrid East API design principle"
3. Heading "All updates" + filters All / Product updates / Customer stories / Articles + RSS feed link
4. Dated entry list (see §7)
5. Footer (dark)

### Customers (customers.html)
1. Top banner + header/nav
2. H1 "Built on PulseGrid East"
3. 8 story cards: Ramp, Coast, Tekion, Vantaca, Check, Ascend, CapitalOS, "Read more from PulseGrid East"
4. Footer (dark)

### Products — ACH (products-ach.html)
1. Top banner + header/nav
2. H1 "Full control over FedACH" + subtext + "Contact us" / "Read the docs" buttons
3. Feature list (8 items)
4. Sections "Stable and reliable", "Complete control", "Bare metal APIs", "Operator workflows", "FedACH for developers"
5. Code example (see §7)
6. Footer (dark)

### Solutions — Bill pay (solutions-bill-pay.html)
1. Top banner + header/nav
2. H1 "Scalable bill pay infrastructure" + subtext + "Contact us" button
3. Sections "Granular network details", "Fast by default, instant when you need it", "Built-in reconciliation", "Easy exception handling"
4. Ramp quote
5. "Banking for builders / Everything you need and nothing you don't" + Sign up / Contact Sales
6. Product grid (8 items)
7. Footer (dark)

### 404 (not-found.html)
1. Top banner + header/nav
2. H1 "Page not found" + text + link back to homepage + hello@pulsegrideast.example
3. Footer (dark)

## 7. PER SECTION

### 7.1 Top banner (all pages)
- Link: "Introducing PulseGrid East Bank, Member FDIC".

### 7.2 Header / navigation (all pages)
- PulseGrid East logo (home).
- Menu: Products (button/menu), Solutions (button/menu), Developers (button/menu), Pricing, Customers, Updates, Sign in, Sign up (dark button).
- Products menu (opened by clicking the button): ACH "Full control over FedACH", Checks, FedNow, Real-Time Payments, Push-to-Card "Instant payments to billions of cards", Wires "Plug directly into Fedwire", Bank Accounts, Cards.
- Solutions menu: Bill pay, Payroll, Wallets, Embedded lending, Fund administration, Vertical SaaS.
- Developers menu: Documentation "Learn about PulseGrid East and the underlying financial networks" (with ACH, Wires, Checks, Real-Time Payments, FedNow, Cards, Accounts), API Reference, Changelog, Status (green dot).
- "Pricing" link goes to fees.html. "Sign in" / "Sign up" — anything behind them is not recorded; replica uses labelled "#" links.

### 7.3 Homepage — Hero
- Heading: "Banking for ambitious technology companies. Build great financial products with an API-first bank."
- Buttons: "Contact sales" and "Sign up".
- No separate subtext paragraph under the hero heading.

### 7.4 Homepage — "Companies building on PulseGrid East"
- Logos: Gusto, Check, AtoB, Ramp, Coast, Vantaca, Tekion, AngelList, EliseAI (static logo row; logos replicated as labelled text, not original images).
- Links: "Read Check's story", "Read Ramp's story", "Read Coast's story", "Read Vantaca's story".
- Statistics: "$500B+ annualized transaction volume", "99.9999% historical uptime", "9M+ API calls per day" (static text, not animated counters).

### 7.5 Homepage — "Comprehensive infrastructure to move, store, and lend money."
- Sub-text: "PulseGrid East supports industry-leading companies processing billions of dollars a day."
- Sub-heading: "Bare metal payments on every US rail" — rail buttons: Show the ACH / Wires / FedNow / Real-Time Payments / Checks / Push-to-card / Swift / Blockchain example. Clicking a button changes the displayed code example (interactive switch; code examples for rails other than ACH may be labelled placeholders "not recorded").
- Other sub-headings: "Full stack card issuing", "Flexibly-titled bank accounts", "Modular compliance", "Tailored loan programs".
- Card transaction example (illustrative example, not a price — label as example): "$25,000.00" and "$412.86 · GEARHEAD PARTS SUPPLY".
- Chart series (illustrative examples, not prices — label as examples): $48,000 / $61K, $85,000 / $112K, $62,000 / $88K, $35,000 / $47K, $54,000 / $71K, $29,000 / $39K, $71,000 / $95K, $43,000 / $58K.

### 7.6 Homepage — Ramp testimonial
- Quote: "PulseGrid East has been a critical partner in helping us launch a product that feels as modern and intuitive…" — Nik Koblov, Head of Engineering.
- Text: "Ramp processes millions of bill payments with PulseGrid East".

### 7.7 Homepage — Team
- Text: "Our team comes from Stripe, Visa, and US government agencies. The people in your Slack channel are the engineers who built the system."
- Tekion quote by Jamie Fox, Fintech GM at Tekion.
- Link: "Read about our approach to support".

### 7.8 Homepage — Architecture
- Text: "Everything we learned running payments at scale drives PulseGrid East's architecture. We built a modern bank, from scratch, on top of the Federal Reserve."
- Links: "Read the docs", "Read about our core technology", "Read about our approach to reliability", "Read about our design philosophy".
- Sub-headings: "Composable primitives let you build exactly what your customers need." (Karat quote, Will Kim, CEO at Karat), "Hardened infrastructure so you can ship your integration and stop thinking about it." (Ascend quote, Praveen Chekuri, Co-Founder & Co-CEO at Ascend), "Transparent APIs let you access all the network data behind every transaction." (Vantaca quote, John Moore, Vice President at Vantaca).
- Diagrams shown for funds flow, redundant leased lines, and transfer lifecycle — replica as labelled diagram panels.

### 7.9 Homepage — "Trusted by companies of all shapes."
- Text: "Trusted by companies of all shapes. Sophisticated platforms rely on PulseGrid East for bare-metal banking."
- "Transparency and control for horizontal platforms." (Check case study; Andrew Brown, CEO; "Check processes billions in payroll with PulseGrid East") and "The banking backbone for vertical fintechs."

### 7.10 Homepage — "Announcing PulseGrid East Bank, Member FDIC"
- Text: "An API-first bank built for flexibility, reliability, and transparency. Move fast and scale financial products with a true banking partner."
- Link: "Read the announcement".
- Image with caption: "Watercolor painting of Mount Rainier at sunrise" — replica as a labelled placeholder panel with the verbatim caption.

### 7.11 Homepage — "Latest updates"
- Entries: 15 Nov 2026 "Welcoming Martin del Rosario to PulseGrid East", 15 Nov 2026 "Coast Bill Pay runs on PulseGrid East", 7 Oct 2026 "PulseGrid East adds real-time merchant data from Spade to card transactions", 5 Oct 2026 "Code as schema: how we generate the PulseGrid East API".
- Link: "Read more".

### 7.12 Footer (dark, all pages)
- PulseGrid East logo.
- Products — ACH, Bank accounts, Cards, Checks, FedNow, Real-Time Payments, Wires.
- Developers — Documentation, API reference, Changelog, Status.
- Solutions — Bill pay, Payroll, Wallets, Embedded lending, Fund administration, Sponsor banking.
- Company — Pricing, Updates, Contact us, LinkedIn, Privacy, Security, Terms.
- Legal text: "Banking products and services are offered by PulseGrid East Bank, Grasshopper Bank, N.A., First Internet Bank of Indiana, or Core Bank (each, a Member FDIC bank and a 'Partner Bank'). Technology services are provided by PulseGrid East Technologies, Inc., a non-bank. Where applicable, Visa® cards are issued by the applicable Partner Bank pursuant to a license from Visa U.S.A. Inc. Eligible deposits held at a Partner Bank are insured by the FDIC up to the standard maximum deposit insurance amount. FDIC insurance protects against the failure of an insured bank only."
- Copyright line: NOT RECORDED — no © / year line was visible in the footer when rendered; DO NOT add a copyright line.
- Contact details in footer: not recorded — no postal address, phone, or email is shown in the footer; hello@pulsegrideast.example only appears on the 404 page.
- Footer links whose pages were not opened (Documentation, API reference, Changelog, Status, Privacy, Security, Terms, LinkedIn): replica as labelled "#" links with a note in this specification. "Pricing" link goes to fees.html. "Updates" link goes to updates.html. "Contact us" link goes to contact.html.

### 7.13 Fees page (fees.html)
- Title: "Fees — PulseGrid East". H1: "PulseGrid East Technology Fees".
- Intro (truncated on screen): "If you're a financial technology platform moving funds for your customers, or you have large corpora…" + "Contact us for details."
- "Monthly fees — Monthly fees for users building on PulseGrid East vary by use case" — no monthly subscription amount is given; do not invent one.
- NO annual/monthly plan matrix, no tiers, no currency other than $ (no other currency symbol is mentioned on the page).
- Complete fee list, exactly as displayed:
  - **ACH processing** — Same-day ACH origination $2.00 / transaction; Next-day ACH origination $0.50 / transaction; ACH returns $5.00 / transaction; Unauthorized returns¹ $15.00 / transaction; Late return request processing $25.00 / transaction.
  - **Wire processing** — Wire origination $15.00 / transaction; Wire drawdown origination $15.00 / transaction.
  - **Check issuing** — Printing and mailing fulfilled by PulseGrid East $3.00 / check; Additional pages $1.00 / page; Printing and mailing fulfilled by a third party — Contact Sales; Overnight shipping — Contact Sales; Checkbooks (Three-ring binder checkbook) — Contact Sales.
  - **Check deposit** — Remote deposit capture — Contact Sales; Lockbox addresses $20.00 / address / month; Lockbox check deposits $5.00 / check; Check returns $10.00 / check.
  - **Card processing** — Virtual card creation $0.25 / card; Card disputes $15.00 / dispute; Card enrichment $0.02 / authorization; Physical card creation — First 5 free, then Contact Sales; Additional card services — Contact Sales.
  - **Real-Time Payments processing** — RTP origination $2.50 / transaction; Request for payments origination — Contact Sales.
  - **FedNow processing** — FedNow origination $2.50 / transaction.
  - **Extended deposit insurance through IntraFi** — Contact Sales.
  - **Account Numbers** — Account number creation — First 10 free, then Contact Sales.
  - **Hold harmless letters** — Hold harmless letter submissions $40.00 / letter.
- Footnote: "¹ Unauthorized ACH returns include Return Reason Codes R05, R07, R10, R11, R29, and R51."
- Links below: "View First Internet Bank partner fees and interest", "View PulseGrid East Bank interest", "Save a copy of this page" (replica as labelled links; "Save a copy" does not need to work).

### 7.14 Contact page (contact.html)
- Title: "Contact us — PulseGrid East". H1: "Contact us".
- Text: "Sign up with PulseGrid East and start moving funds today. For questions about building an integration, please provide details about your business and we'll get back to you shortly. You can also email us directly at hello@pulsegrideast.example" plus Documentation, API Reference, "Looking for information on a transfer you received?" links.
- Form fields (observed only, not filled in): First Name, Last Name, Work email (name@example.com), Company website (example.com), "Tell us what you'd like to build" (textarea, 0/2,000), "Are you moving your own money or your customers' money?" (My own money / My customers' money), "Who are your customers?" (checkboxes Businesses, Consumers), "Are your customers based in the United States?" (Yes / No / A mix), "Where are you in your company lifecycle?" (Pre-funding / bootstrapped, Under $10M raised, Over $10M raised, Public), "Do you plan to run your own compliance program?" (Yes / No / Not sure / I don't want to but would consider it), "How did you hear about us?", Submit button, and "This site is protected by reCAPTCHA."
- Form is non-functional in the replica (not submitted).

### 7.15 Updates page (updates.html)
- Title: "Updates — PulseGrid East" (redirect from /blog).
- Featured: "Announcing PulseGrid East Bank" and "No Abstractions: an PulseGrid East API design principle".
- Heading: "All updates". Filters: All / Product updates / Customer stories / Articles. RSS feed link.
- Verified entries (titles not recorded are labelled honestly):
  - 15 Nov 2026 — "Welcoming Martin del Rosario to PulseGrid East"
  - 15 Nov 2026 — "Coast Bill Pay runs on PulseGrid East"
  - 7 Oct 2026 — "PulseGrid East adds real-time merchant data from Spade to card transactions"
  - 5 Oct 2026 — "Code as schema: how we generate the PulseGrid East API"
  - 1 Oct 2026 — Tekion (title not recorded)
  - 12 Sep 2026 — title not recorded
  - 2 Sep 2026 — title not recorded
  - 29 Jul 2026 — title not recorded
  - Other entries (down to Newsletter Q2 2022) not recorded.
- Filters were not clicked during observation; in the replica a filter only changes the active visual state (see §8A row 3).

### 7.16 Customers page (customers.html)
- Title: "Customers — PulseGrid East". H1: "Built on PulseGrid East".
- 8 story cards: Ramp, Coast, Tekion, Vantaca, Check, Ascend, CapitalOS, plus "Read more from PulseGrid East".
- Individual story contents were not opened — replica cards show the name + an honest placeholder for the story content.
- Amounts are only visible inside the story-card images — e.g. Ramp card, Vantaca "$350.00", Ascend "$85.50/mo" and "$102,029" (illustrative examples, not prices — label as examples).

### 7.17 Products — ACH page (products-ach.html)
- Title: "ACH Payments — PulseGrid East". H1: "Full control over FedACH".
- Subtext: "Originate ACH credits and debits, track and initiate returns, and store frequently accessed details."
- Buttons: "Contact us", "Read the docs".
- Features: Same-day by default, Flexible account numbers, Faster access to funds, Transparent funds availability, Passthrough codes, Correlated returns, Stable company identifiers, Saved counterparties.
- Sections: "Stable and reliable", "Complete control", "Bare metal APIs", "Operator workflows", "FedACH for developers" (Create a transfer / Initiate a return / Reject an inbound transfer / Save a frequently accessed account).
- Code example: `await PulseGrid East.achTransfers.create({account_id:'account_in71c4amph0vgo2qllky', amount:1000, currency:'U…` (example amount, not a price — write the code example with amount:1000 and an example note).

### 7.18 Solutions — Bill pay page (solutions-bill-pay.html)
- Title: "Bill pay — PulseGrid East". H1: "Scalable bill pay infrastructure".
- Subtext: "Manage payments with unmatched flexibility and control. Programmatically fund, disburse, and reconcile your payment flows effortlessly."
- Button: "Contact us".
- Sections: "Granular network details", "Fast by default, instant when you need it", "Built-in reconciliation", "Easy exception handling".
- Ramp quote (full text not recorded — replica with an honest label).
- "Banking for builders / Everything you need and nothing you don't" with Sign up / Contact Sales.
- Product grid: ACH Payments, Bank Accounts, Cards, Checks, Wires, Real-Time Payments, FedNow, Push-to-Card.

### 7.19 404 page (not-found.html)
- Title: "Page Not Found — PulseGrid East". H1: "Page not found".
- Text: "Sorry, the page you were looking for is not here. Return to the home page or let us know if we can help at hello@pulsegrideast.example."

## 8. COMPONENTS & INTERACTIONS

- Header dropdown menus (Products/Solutions/Developers): open on click, not modals.
- Payment-rail buttons (8 buttons): click changes the displayed code example (interactive switch; code examples for rails other than ACH are labelled placeholders "not recorded").
- Updates filters (All / Product updates / Customer stories / Articles): not clicked during observation; in the replica only the active visual state changes.
- Contact form: full fields (see §7.14); not filled in/submitted during observation; not submitted in the replica.
- "Save a copy of this page" link (Fees): not clicked; replica as a labelled link, does not need to work.
- Documentation / API Reference / Changelog / Status / Privacy / Security / Terms / LinkedIn links: not opened; replica as labelled "#" links.
- Sign in / Sign up: anything behind them is not recorded; replica as "#" links.
- Prices: write "$" only. There is NO monthly/annual subscription pricing on any page.
- Loader: NOT visible — do not build a preloader.
- Cookie banner: NONE — do not build one.
- Video: NO `<video>` element observed — do not build a video tag.
- No marquee, carousel, rotating words, or animated counters were observed. The company logo row is static; the $500B+ / 99.9999% / 9M+ figures are static text.
- Hover effects, scroll effects, and any movement on controls that were not clicked are not recorded — not tested.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tombol payment-rail mengganti contoh kode yang ditampilkan | Klik tombol rail (Show the ACH / Wires / FedNow / Real-Time Payments / Checks / Push-to-card / Swift / Blockchain example) | Contoh kode yang ditampilkan berganti sesuai rail yang dipilih | tidak tercatat | V |
| 2 | Menu dropdown header Products / Solutions / Developers terbuka | Klik tombol menu | Menu dropdown terbuka menampilkan isi menu | tidak tercatat | V |
| 3 | Filter Updates (All / Product updates / Customer stories / Articles) | Klik filter | Mengubah daftar entri yang ditampilkan | tidak tercatat | B |
| 4 | Tombol payment-rail selain tampilan default — contoh kode rail lain | Klik tombol rail selain ACH | Menampilkan contoh kode rail tersebut | tidak tercatat | B |
| 5 | Link "Save a copy of this page" (Fees) | Klik link | Menyimpan salinan halaman | tidak tercatat | B |
| 6 | Sign in / Sign up — alur di balik tombol | Klik "Sign in" / "Sign up" | Membuka alur sign in / sign up | tidak tercatat | B |
| 7 | Efek hover / efek scroll pada kontrol yang tidak diklik | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 8 | Loader / preloader | Load halaman | Tidak ada layar loading yang teramati | tidak tercatat | X |
| 9 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang teramati; angka $500B+ / 99.9999% / 9M+ adalah teks statis | 54.04 detik, linear, infinite (hero logo marquee — lihat section) | X |
| 10 | Video autoplay / elemen `<video>` | Load halaman / klik play | Tidak ada elemen `<video>`, autoplay, tombol play, atau durasi yang teramati | tidak tercatat | X |
| 11 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie banner, pop-up, atau modal yang teramati | tidak tercatat | X |

Documented: 2 movements. Not observed: 9 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://pulsegrideast.example — dicek terminal 27 Nov 2026, homepage 152.857 byte, CSS 2 file, total 138.919 karakter (BaseLayout.CcE-pNt0.css 132.949; index.Dd7D5hd0.css 5.968).
- Font: TT Interphases Pro (sans) + Input Mono / MRZ Mono (mono). File: 1927a33b062e12cd.woff2, 8eb44dec1493d346.woff2, 982b4d44d3549703.woff2, c3b14f605df44f55.woff2, 411360c854db222d.woff.
- Warna token: latar #EDF1F5 / #edf0f2; teks #1a2b3b / #1d2a36; abu #8995a1; aksen hijau #31f2bf; aksen oranye #ff5f33; putih #fff.
- Prompt box / elemen utama: tidak ada prompt box. Inline style `transition` di HTML mentah: 10 ditemukan — `transform 300ms ease` (hero logo drag), `stop-color 650ms ease` (5×, grafik), `color .3s` (4×, tautan).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Hero logo marquee (`.hero-logo-marquee`) | 54.04 detik, linear, infinite | linear | BaseLayout.css + inline style di homepage.html (`--marquee-duration:54.04s`, jarak 1351.01px, gap logo 64px) |
  | Text scroll (`.animate-textscroll`) | 10 detik, linear, infinite | linear | BaseLayout.css |
  | Bento digit naik/turun (products-bento-digit-up/down) | 420ms | cubic-bezier(.23, 1, .32, 1) (`--ease-out-quint`) | BaseLayout.css |
  | Bento pop / rise | 350ms / 400ms | cubic-bezier(.23, 1, .32, 1) | BaseLayout.css |
  | Bento sheen | 5.6 detik, infinite | cubic-bezier(.23, 1, .32, 1) | BaseLayout.css |
  | Bento spin / blink | 800ms, linear, infinite / 800ms, steps(2, end), infinite | linear / steps | BaseLayout.css |
  | Bento live pulse | 1.6 detik, ease-in-out, infinite | ease-in-out | BaseLayout.css |
  | Rotate Y/X masuk (rotateYIn / rotateXIn) | 1 detik / 2 detik | cubic-bezier(.23, 1, .32, 1) | BaseLayout.css |
  | Overlay fade (slideFadeOverlay) | 1 detik | ease-in-out | BaseLayout.css |
  | Fade elemen (opacity + transform) | 1.2 detik | cubic-bezier(.23, 1, .32, 1) | BaseLayout.css |
  | Transisi default situs | 150ms (`--default-transition-duration:.15s`) | tidak tercatat | BaseLayout.css |
- Layout & mobile: tidak ada tag `<h1>` di HTML mentah (heading hero dirender sebagai div — ukuran H1 tidak tercatat); container di HTML mentah: max-w-[768px] / max-w-[800px] / max-w-3xl; grid: grid-cols-1 / grid-cols-2 / grid-cols-3 / grid-cols-12; breakpoint 450 / 640 / 768 / 960 / 1160 / 1280 px; radius tersering 12px, lalu 5px, 8px; font-size tersering 20px, 24px, 40px; `prefers-reduced-motion: reduce` ada (4 aturan di CSS).
- Yang BELUM TERAMATI: durasi tombol payment-rail mengganti contoh kode; durasi menu dropdown header; durasi filter Updates; durasi hover/scroll; ukuran H1 (tidak ada tag h1 di HTML mentah).
- Catatan: baris logo perusahaan homepage ("Companies building on PulseGrid East") ADALAH marquee di code (`.hero-logo-marquee`, 54.04 detik) — observasi browser batch 18 mencatat baris logo sebagai statis; durasi dicatat di §8A baris 9 dari nilai terukur ini, status/perilaku baris tidak diubah.

## 9. FLOWS

- **Site navigation:** header/footer → Homepage / Fees (via "Pricing") / Contact / Updates / Customers / Products ACH / Solutions Bill pay / 404 for /about and /careers.
- **Payment rails (homepage):** click a rail button → the displayed code example changes.
- **Header menus:** click Products / Solutions / Developers → dropdown opens → click a menu item → destination page (or placeholder for unopened pages).
- **Contact form:** fill fields → click Submit — not filled in/submitted during observation; not submitted in the replica.
- **Updates filters:** click a filter → list changes (not clicked during observation).
- No cart/checkout/purchase flow.

## 10. RESPONSIVE

- Observation was desktop only (viewport 1919×998). Mobile/tablet layout NOT verified — do not guess.
- The replica uses a basic responsive layout (columns stacking on narrow screens) as a build choice, not as an observed fact.

## 11. WHAT DOES NOT EXIST

- No separate pricing page (Pricing redirects to /fees); no annual/monthly plan matrix, no tiers, no subscription pricing.
- No About, Careers, or standalone blog page (About/Careers = 404; blog redirects to Updates).
- No separate subtext paragraph under the homepage hero heading.
- No copyright line in the footer (not recorded; do not add one).
- No postal address, phone, or email in the footer.
- No loader/preloader.
- No cookie banner/consent, pop-up, or modal.
- No `<video>` element, autoplay, or play button.
- No marquee, carousel, rotating words, or animated counters.
- No monthly/annual subscription pricing on any page.

## 12. NOT YET CERTAIN

- Truncated text: Fees intro ("…large corpora…"), several homepage/ACH/Bill-pay paragraphs shown truncated in the browser view and summarized in the report, not quoted in full.
- Full quotes for Ramp (Bill pay), Tekion, Karat, Ascend, Vantaca — only part is recorded verbatim in the report.
- Mobile/tablet layout.
- Anything behind Sign in / Sign up.
- Pages/links not opened: all product pages except ACH, all solution pages except Bill pay, Documentation, API reference, Changelog, Status, Privacy, Security, Terms, LinkedIn, individual Updates/Customer stories, partner fee/interest links on the Fees page.
- Controls not clicked: "Save a copy of this page", payment-rail example buttons other than the default view, Updates filters.
- Exact duration for any animation/loading.
- Whether a cookie banner appears on a later visit or in another region/browser.
- Exact font name; exact hex values; exact container width; exact font sizes/line-heights.
- Contents behind images/diagrams (funds flow, redundant leased lines, transfer lifecycle, Customers story-card images) — only short descriptions are recorded.

## Build output

Build the replica as HTML/CSS/JS from this specification only: `index.html`, `fees.html`, `contact.html`, `updates.html`, `customers.html`, `products-ach.html`, `solutions-bill-pay.html`, `not-found.html`, `products-placeholder.html`, `style.css`, external `script.js` (no inline script). No preview files. No `<video>` tag. Original photos replaced with labelled placeholder panels. Do NOT write "USD" in the build (HTML/CSS/JS). Do NOT create pricing.html, about.html, careers.html, or blog.html.
