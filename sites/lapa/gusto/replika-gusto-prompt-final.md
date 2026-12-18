# Final Replica Prompt — Traceline One (#126)
- URL: https://tracelineone.example
- Site type: SaaS HR / payroll / benefits — multi-page company profile and marketing site
- Observation date: Thursday, 26 November 2026, 09:23–09:27 UTC (live visual observation on desktop, viewport 1919×998)
- Source: ~/workspace/replika-website-270/inspeksi-visual-batch26-2026-11-26.md, Traceline One section (#126)
- Note: hex values below are visual estimates, not values from the stylesheet.

## Role
You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends. Rebuild the website https://tracelineone.example (Traceline One) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "improving" anything.

## Ground rules
- The audit prompt is NOT the replica prompt. Record facts, then rebuild from those facts.
- Work in 5 phases: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all capitals in the original stays all capitals.
- Do NOT fix typos/spelling in the original. Do NOT change numbers, prices, or dates. "$49/mo" stays "$49/mo"; "Your business does alot. We do, too." stays exactly as written.
- Do NOT add anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original carousel is manual, do not make it autoplay.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
- Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent, and write it under "NOT YET CERTAIN".

## §1 — IDENTITY
- Site name: Traceline One
- URL: https://tracelineone.example
- Site type: SaaS HR / payroll / benefits — multi-page company profile and marketing site
- Observation date: Thursday, 26 November 2026, 09:23–09:27 UTC
- Homepage page title: "Traceline One | Online HR Services: Payroll, Benefits and everything else"

## §2 — SITEMAP
- Multi-page site.
- Homepage: https://tracelineone.example (main page to replicate)
- /pricing — redirects (live, not 404) to https://tracelineone.example — title "Traceline One Pricing, Plans & Fees (2026) | How Much Does Traceline One Cost?"
- /about — live, no redirect: https://tracelineone.example — title "What is Traceline One? | Our Platform, Team, and Culture"
- /blog — redirects (live, not 404) to https://tracelineone.example — title "Business Resources for Payroll, Benefits and HR | Traceline One Blog"
- /contact — redirects (live, not 404) to https://tracelineone.example — title "Contact Traceline One Sales or Support Team"
- /careers — redirects (live, not 404) to https://tracelineone.example — title "Careers | Traceline One"
- /about/careers/join-the-team — job list, reached from the "See opportunities" button on /about/careers — title "Careers | Join the Traceline One Team | Traceline One"
- Hierarchy: homepage → /product/pricing, /about, /resources/articles, /about/contact, /about/careers → /about/careers/join-the-team
- Main pages to replicate: homepage + pricing (/product/pricing) + about + blog (/resources/articles) + contact (/about/contact) + careers (/about/careers) + join-the-team
- Pages behind login: sign-in / log-in and the "Create free account" / "Get started" / "Sign up for free" flows — not clicked, contents not observed

## §3 — COLOUR PALETTE (visual estimates)
- Main background: white (#FFFFFF estimated)
- Main text: near-black / dark charcoal (#1A1A1A estimated)
- Secondary text: dark grey (#555555 estimated)
- Accent: Traceline One green (visual estimate #00875A, used on primary buttons and accents; hex not recorded from the stylesheet)
- Secondary accent: very light grey panel background (#F5F5F2 estimated) for cards / labelled image panels
- Dividers: light grey (#E5E5E5 estimated)
- No dark/light mode observed.

## §4 — TYPOGRAPHY
- Display: grotesque sans-serif, bold weight — hero H1 "Hire, pay, and grow like a pro." large, left-aligned (observed)
- Body: sans-serif, regular — subtext and paragraphs
- Label/eyebrow: sans-serif, all capitals, medium weight — e.g. "DO WHAT YOU DO BEST. We’ll handle the rest."
- Alignment: hero left-aligned; most sections left-aligned; statistics and cards left-aligned (observed)
- Font weights were not measured from the stylesheet — recorded from visual observation.

## §5 — GENERAL LAYOUT
- Container with side padding; single-row header at the top
- Header: "Traceline One" logo on the left; menu in the middle; CTA buttons on the right
- Large, breathing gaps between sections; thin dividers between content groups (observed)
- Corner radius: small–medium on cards and buttons (observed)
- No sidebar.

## §6 — SECTION ORDER PER PAGE

### Homepage (https://tracelineone.example)
1. Header/nav
2. Hero — H1 "Hire, pay, and grow like a pro."
3. Accolades strip — CNBC, Forbes, G2, Newsweek
4. "500,000+ businesses run on Traceline One." + "Get started" + "Put payroll on AutoPilot™"
5. Feature carousel (3 slides, manual)
6. Time-tracking section — "Time tracking for any kind of team." + accordion
7. Stories — "Small business success is no small thing."
8. Product grid — "Your business does alot. We do, too." (10 cards)
9. Statistics (tab/button group) — "9 out of 10", "152 hrs/year", "4.5+ stars", "500k+ businesses"
10. CTA — "Ready to work with Traceline One?" (3 steps + 4 cards)
11. Pricing teaser — "DO WHAT YOU DO BEST. We’ll handle the rest."
12. Footer

### /product/pricing ("Simple, transparent pricing")
1. Header/nav
2. H1 "Simple, transparent pricing" + subtext
3. Tabs "Pay My Team" (default) / "Pay Myself"
4. Pay My Team plan cards: Simple, Plus ("BEST VALUE"), Premium
5. Pay Myself plan card: Solo
6. Table "Compare flexible plans & features"
7. Add-ons — "Customize your Traceline One plan with powerful add-ons"
8. Ratings — Capterra, Software Advice, FastCompany, business.com
9. Footer

### /about ("We’re making work meaningful for everyone, everywhere")
1. Header/nav
2. H1 + H2 "Our small business platform helps businesses take care of their hardworking teams."
3. History text — "Launched in 2012 as ZenPayroll, Traceline One serves more than 500,000 businesses nationwide."
4. Values — "We live by our values" (4 values)
5. "Our team is growing. Come join us on the journey." / "See open positions"
6. "Investors" / "Press" / "Contact"
7. Footer

### /resources/articles ("Talk Shop.")
1. Special header — "Traceline One | Talkshop"
2. H1 "Talk Shop."
3. Featured article — "How Do I Set Up Payroll for the First Time? The Employer’s Complete Guide" by "Traceline One Editors"
4. "Ask Traceline One. Get answers." (search box, placeholder "Please search here")
5. Categories: "Starting Your Business", "Hiring", "Taxes", "HR"
6. "Meet our featured contributors" — Paco de Leon, Ryan Robinson, Jeff Haden
7. "Video resources" (4 "WATCH:" buttons)
8. Footer

### /about/contact ("We'd love to hear from you.")
1. Header/nav
2. H1 "We'd love to hear from you." + hours "We're available 6am - 6pm MST Mon-Fri for more info or visit our Help Center."
3. "Contact support" and "Contact sales" cards — phone (800) 936-0383
4. FAQ (headings only)
5. Form — "Interested in pricing or a product demo?"
6. Footer

### /about/careers ("Help us grow the small business economy with technology and heart")
1. Header/nav
2. Eyebrow "Careers at Traceline One" + H1 + "See opportunities" button
3. "Traceline One at a glance" / "We build so small businesses thrive"
4. "AI at Traceline One" / "Built to give real people real leverage"
5. Values (same four as About)
6. "Building at Traceline One" / "Meaningful, demanding work alongside people who push you to grow"
7. "Total rewards" / "Benefits that help you do your best work" (Health and Wellbeing, Time Away, Perks)
8. Offices — "Denver, New York City, and San Francisco: Tuesdays and Wednesdays", "Scottsdale (Symmetry): Wednesdays and Thursdays"; tabs San Francisco / Denver / New York City
9. Footer

### /about/careers/join-the-team ("86 open positions")
1. Header/nav
2. "86 open positions" + department/location filters
3. Role list + "Apply" buttons (recorded example roles)
4. Footer (note: hello@tracelineone.example appears only on this page)

## §7 — PER SECTION

### Homepage — Header
- Logo "Traceline One" (left)
- Menu: "Products", "Business types", "For accountants", "Resources" (dropdown buttons — contents not recorded, not opened), "Pricing", "See demo", "Create free account", "Sign in"
- A second header variant also shows "See a demo" and "Get in touch"
- "See demo" / "See a demo": both spellings were recorded in the report (different variants on different views); the replica uses "See demo" in the main header

### Homepage — Hero
- H1 "Hire, pay, and grow like a pro."
- Subtext (H5): "Traceline One handles payroll, HR, and more in a snap. That helps you expand your reach and keep betting big on yourself."
- Buttons/links: "Create free account", "How Traceline One works"
- Hero images labelled: "Traceline One product interface", "Review requests card", "Manage team shifts card", "Benefits card", "Hiring tools card" (original images replaced with labelled blocks/panels)

### Homepage — Accolades + claim
- Accolades strip: CNBC, Forbes, G2, Newsweek logos
- "500,000+ businesses run on Traceline One." + "Get started" + "Put payroll on AutoPilot™"

### Homepage — Feature carousel (3 slides, MANUAL, no autoplay)
- Controls: "Previous slide" / "Next slide", slide tabs 1–3 (not clicked; did not change by itself while observed)
- Slide 1: "Run payroll in five minutes flat." — "Better yet, let AutoPilot™ run it for you.", "Discover payroll"
- Slide 2: "Track team time in no time." — full slide 2 text not recorded, do not invent it
- Slide 3: "Every solopreneur deserves support." — full slide 3 text not recorded, do not invent it

### Homepage — Time-tracking
- Heading: "Time tracking for any kind of team."
- Subtext: "Keep all your team schedules in sync, whether they’re hourly, salaried, contractors, or a mix of everything."
- Link/button: "See time tools"
- Accordion buttons: "Easy onboarding", "Benefits that benefit everyone", "Time tracking that plays well with payroll", "Compliance completely handled" (accordion panel contents not recorded — not opened during observation)

### Homepage — Stories
- Heading: "Small business success is no small thing."
- Subtext: "Real customers. Real stories. Real small business successes."
- Cards: "New brand. Same heart."; "Helping the helpers." — "Fire safety training company Forge Fire reduced platform costs by 40% by moving to Traceline One Premium."
- Quotes from: "Jesse Mason, Co-Owner, Mason’s Creamery" and "Amy Hayes Stellhorn, CEO, Big Monocle" (full quote text not recorded)
- Link: "See more stories"
- Stories carousel controls: "Previous story" / "Next story" (not clicked)

### Homepage — Product grid
- Heading: "Your business does alot. We do, too." (spelling "alot" exactly as on the site)
- 10 cards, each with "Explore more":
  - "Health benefits" — "Find the right coverage for your team and your budget."
  - "Retirement benefits"
  - "Extended workforce"
  - "Cash flow management"
  - "Payroll and AutoPilot™"
  - "Hiring and recruiting"
  - "Time and scheduling"
  - "Team management"
  - "Business insurance"
  - "App integrations"
- Descriptions for cards other than Health benefits were not recorded — do not invent them

### Homepage — Statistics
- Tab/button group (not clicked; switching not verified):
  - "9 out of 10 Customers would recommend Traceline One"
  - "152 hrs/year Average time saved on tax and compliance by switching to Traceline One"
  - "4.5+ stars Is our average rating from our loyal, happy customers"
  - "500k+ businesses Rely on Traceline One to run their daily operations"
- Footnote: "Survey of 538 Traceline One Customers, September 2024"

### Homepage — CTA
- Heading: "Ready to work with Traceline One?"
- Steps: "Create your free account." / "Add your team (or let them self-onboard)." / "Run your first payroll."
- Button: "Sign up for free"
- Cards: "See plans and pricing", "Compare Traceline One" ("Find out how we stack up against ADP, Paychex, Rippling, and others."), "Explore the demo", "Talk to sales"

### Homepage — Pricing teaser
- "DO WHAT YOU DO BEST. We’ll handle the rest."
- "We’ve got all kinds of plans for all sizes of business."
- "Compare plans"

### Homepage — Footer
- Pricing column: "View pricing"
- Built for you column: "Starting a business", "Switch to Traceline One", "Remote and Global", "Why Traceline One"
- For Accountants column: "Become a partner", "Traceline One Pro dashboard", "Partner community", "Professional Development", "People Advisory", "Accountant blog", "Resources"
- For Developers column: "Traceline One Embedded Payroll", "Build apps with Traceline One", "Developer tools"
- Get Started column: "Interactive Demo", "Contact Sales - (800) 936-0383"
- Services column: "Small Business Platform", "Full-service payroll", "Employee Benefits", "HR", "Health Benefits", "Financial Benefits", "R&D tax credits", "Time and attendance", "Hiring and onboarding", "Talent management", "Insights and reporting", "Workers’ compensation", "Traceline One Wallet"
- Company column: "About", "Careers - We’re hiring!", "Awards", "Press", "News", "Investors", "Contact", "Affiliate program"
- Licenses column: "Traceline One Capital, LLC NMLS ID: 1845463; Traceline One, Inc. NMLS ID: 1737896"
- Support column: "Help Center", "Talk to support — Sign in"
- Resources column: "Customer stories", "Customer reviews", "Compare", "Partner Directory", "Business Guides", "Buying Guides", "Glossary", "FAQs", "Security", "Integrations"
- Tools column: "Small Business Financial Relief", "Employer tax calculator", "Burn rate calculator", "New hire checklist"
- Talk Shop: Business resources column — "Running payroll", "Employee benefits", "Health insurance", "People management", "Workers’ comp", "Starting a business", "Business finances", "Hiring", "Growth", "Taxes"
- Bottom: "Traceline One ©2026", "Brokers, Privacy, Your Privacy Choices, Accessibility, Terms, Licenses, Site Map"
- Social: Facebook, X, TikTok, YouTube, LinkedIn, Instagram
- Footer phone: (800) 936-0383
- No email address in the homepage footer.

### Pricing (/product/pricing)
- Page title: "Traceline One Pricing, Plans & Fees (2026) | How Much Does Traceline One Cost?"
- H1: "Simple, transparent pricing"
- Subtext: "Payroll, benefits, and HR all in one place. No hidden fees. Cancel any time."
- NO monthly/annual billing toggle. Instead two tabs: "Pay My Team" (selected by default) and "Pay Myself".
- Pay My Team — Simple: "Run basic payroll in one state.", "$49/mo", "+$6/mo per person", "Get started", popular features "Unlimited payrolls per month", "Tax filings and payments", "Basic PTO policies and holiday pay"
- Pay My Team — Plus (labelled "BEST VALUE"): "Confidently pay a mixed workforce and expand in new states.", "$80/mo", "+$12/mo per person", features "Time tracking and scheduling", "Unlimited next day pay", "Multi-state payroll", "Contractor invoice management"
- Pay My Team — Premium: "A named advisor as you scale, with built-in compliance, HR guidance, and financial tools.", "$180/mo", "+$22/mo per person", features "Premium Account Support", "HR guidance and tools", "Traceline One Business Compliance", "Unlimited same day + instant pay", "Project based rules and costing", "25 incl. invoice payments & bank transfers"
- Comparison table heading: "Compare flexible plans & features" — "No contracts. Free account setup. Switch or cancel anytime." (detailed comparison table rows not recorded)
- Pay Myself — Solo: "$50/mo", "+$0/mo per person", popular features "Unlimited next day pay", "Unlimited payrolls per month", "Tax filings and payments". This tab also shows "Try it free for 30 days" and "No credit card required."
- NO $0 free plan is listed. The free elements are "Free account setup", "Create free account", and the 30-day trial wording above.
- Add-ons (under "Customize your Traceline One plan with powerful add-ons"):
  - Global contractor payments "$5 per payment to US-based bank accounts"
  - R&D tax credits "save up to $250,000 in annual payroll tax offsets", "Pay 15% of identified tax credits"
  - Next-Day pay "$15/mo + 3/mo per person"
  - Instant pay "$100 per payroll"
  - Same-day pay "$90 per payroll"
  - Time & Attendance Plus "Try it free, then $6/mo per person"
  - Traceline One Business Compliance "$85/mo per state for an annual contract"
  - Remote I-9 "$20/submission"
  - E-Verify "$5/submission" ("*on top of the $20 Remote I-9 add-on")
  - Priority Support "$30/mo + $3/mo per person"
  - Health insurance broker integration "$6/mo per eligible employee"
  - Tax-advantaged accounts: "One $200 annual service charge covers HSA, FSA, dependent care FSA, and commuter benefits."
  - HSA "$2.50/mo per participant", "No minimum"
  - FSA "$4/mo per participant", "$20/mo minimum"
  - Dependent care FSA "$4/mo per participant", "$20/mo minimum"
  - Commuter benefits "$4/mo per participant", "$20/mo minimum"
  - Workers’ compensation "Pay only for premiums and up to $5/mo for pay-as-you-go"
  - Traceline One Money Plus "$19/mo"
- Ratings on the pricing page: "4.6 star average, Capterra | 4,137 reviews", "4.6 star average, Software Advice | 4,137 reviews", "#1 Most Innovative Company in HR, FastCompany | 2025", "Best HR and payroll software, business.com | 2025"

### About (/about)
- Page title: "What is Traceline One? | Our Platform, Team, and Culture"
- H1: "We’re making work meaningful for everyone, everywhere"
- H2: "Our small business platform helps businesses take care of their hardworking teams."
- Text: "Launched in 2012 as ZenPayroll, Traceline One serves more than 500,000 businesses nationwide."
- Values heading: "We live by our values": "Customer Obsessed", "Raise the bar, Learn Fast, Repeat", "Dream Big, then Make it Real", "Act with Bold Conviction"
- "Our team is growing. Come join us on the journey." / "See open positions"
- "Investors" ("General Catalyst, T. Rowe, Capital G, and other prominent investors", "See investors")
- "Press" ("Read articles about our company and leadership in Fortune, Forbes, The New York Times, and more.", "Browse stories")
- "Contact" ("Questions? Feedback? Don’t hesitate to reach out…", "Get in touch" → /about/contact)

### Blog / Talk Shop (/resources/articles)
- Page title: "Business Resources for Payroll, Benefits and HR | Traceline One Blog"
- Different header: "Traceline One | Talkshop", "Pricing", "See demo", "Log in", "Create account", plus category nav "Starting a Business, Hiring and Growth, Finance and Taxes, Team Management, State Business Resource Hub, Traceline One Solo", "More", "Search"
- H1: "Talk Shop."
- Featured article: "How Do I Set Up Payroll for the First Time? The Employer’s Complete Guide" by "Traceline One Editors"
- Section: "Ask Traceline One. Get answers." (search box, placeholder "Please search here", "Search", "See all answers")
- Categories: "Starting Your Business", "Hiring", "Taxes", "HR"
- "Meet our featured contributors" (Paco de Leon, Ryan Robinson, Jeff Haden)
- "Video resources" — 4 "WATCH:" buttons (open a dialog, not clicked): "How to Set up the Right PTO Policy for Your Business", "What You Need to Know About Form W-4", "How to Pay Yourself as a Business Owner", "The New US Tax Reform: Breaking it Down for Your Small Business" — no player, autoplay status, or duration verified; no duration shown for any of the four

### Contact (/about/contact)
- Page title: "Contact Traceline One Sales or Support Team"
- H1: "We'd love to hear from you."
- "We're available 6am - 6pm MST Mon-Fri for more info or visit our Help Center."
- Two cards: "Contact support" ("Using Traceline One and need help? Sign in for expedited support…", "Sign in for support") and "Contact sales" ("Interested in Traceline One? Our sales team is available for feature and pricing queries, call (800) 936-0383.", "Talk to sales")
- FAQ headings including "What does Traceline One offer?", "How do I get set up on Traceline One?", "What are your hours of operation?" etc. (FAQ answers not recorded)
- There IS a form (not filled in or submitted): heading "Interested in pricing or a product demo?", fields — First name* (textbox, required), Last name* (required), Work email* (required), Company name* (required), Company phone (textbox, not marked required), Number of employees* (spinbutton, required), "Submit" button, note "By submitting your information, you agree to our privacy policy."

### Careers (/about/careers)
- Page title: "Careers | Traceline One"
- Eyebrow: "Careers at Traceline One"
- H1: "Help us grow the small business economy with technology and heart"
- Button: "See opportunities"
- Sections: "Traceline One at a glance" / "We build so small businesses thrive"; "AI at Traceline One" / "Built to give real people real leverage"; values (same four as About); "Building at Traceline One" / "Meaningful, demanding work alongside people who push you to grow"; "Total rewards" / "Benefits that help you do your best work" (Health and Wellbeing, Time Away, Perks)
- Offices: "Denver, New York City, and San Francisco: Tuesdays and Wednesdays", "Scottsdale (Symmetry): Wednesdays and Thursdays", tabs San Francisco / Denver / New York City
- The "See opportunities" link goes to https://tracelineone.example
- NO salary is shown on the careers page

### Join-the-team (/about/careers/join-the-team)
- Page title: "Careers | Join the Traceline One Team | Traceline One"
- "86 open positions" with department/location filters and title + location + "Apply"
- Example roles: "Channel Partnerships Manager, Investor Ecosystems (VC & PE)", "Staff Software Engineer, Retirement Engineering", "Senior Product Designer", "Sales Engineer"
- NO salary is shown on the 86-role list page
- One email appears only in the footer note of the join-the-team page: hello@tracelineone.example

## §8 — COMPONENTS & INTERACTIONS
- Header dropdowns "Products", "Business types", "For accountants", "Resources": dropdown buttons, not opened — contents and behaviour unverified
- Homepage feature carousel (3 slides): manual controls "Previous slide" / "Next slide", slide tabs 1–3; not clicked and did not change by itself while observed (no autoplay)
- Stories carousel: "Previous story" / "Next story" controls (not clicked)
- Statistics tab/button group: not clicked — switching unverified
- Time-tracking accordion: 4 accordion buttons (not clicked — panel contents unverified)
- Pricing tabs "Pay My Team" / "Pay Myself": two tabs, "Pay My Team" default; tab-switch behaviour not verified with a separate click
- Careers city tabs: San Francisco / Denver / New York City (not clicked)
- Join-the-team department/location filters: not tested
- Blog "WATCH:" buttons: open a dialog (not clicked; no player/duration verified)
- Blog search box "Ask Traceline One. Get answers.": not used
- Contact sales form: not filled in or submitted
- Footer "Your Privacy Choices" button: not clicked
- No marquee, animated counter, rotating headline words, or cursor effect observed
- No loader/preloader; no video element; no cookie banner

## §8A — ANIMATION MOVEMENT TABLE

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll-reveal — section/gambar muncul saat scroll | Scroll | Section dan gambar muncul saat masuk viewport saat halaman di-scroll | tidak tercatat | V |
| 2 | Carousel fitur homepage — ganti slide manual (Previous / Next, tab slide 1–3) | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; pergantian slide tidak terverifikasi | tidak tercatat | B |
| 3 | Carousel fitur homepage — maju otomatis (autoplay) | Otomatis | Tidak ada di situs — carousel tidak berubah sendiri saat diamati | tidak tercatat | X |
| 4 | Carousel stories — ganti story manual (Previous story / Next story) | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; pergantian story tidak terverifikasi | tidak tercatat | B |
| 5 | Grup tab/tombol statistik — pergantian statistik yang ditampilkan | Klik | Tidak tercatat — tombol ada tapi tidak diklik; pergantian tidak terverifikasi | tidak tercatat | B |
| 6 | Accordion time-tracking — buka/tutup panel ("Easy onboarding", "Benefits that benefit everyone", "Time tracking that plays well with payroll", "Compliance completely handled") | Klik | Tidak tercatat — tombol ada tapi tidak diklik; isi panel tidak terverifikasi | tidak tercatat | B |
| 7 | Menu dropdown header ("Products", "Business types", "For accountants", "Resources") — membuka menu | Klik / hover | Tidak tercatat — menu tidak dibuka; isi menu tidak terverifikasi | tidak tercatat | B |
| 8 | Tab pricing "Pay My Team" / "Pay Myself" — ganti plan yang ditampilkan | Klik | Tidak tercatat — perilaku ganti tab tidak diverifikasi dengan klik terpisah | tidak tercatat | B |
| 9 | Tombol "WATCH:" blog — membuka dialog video | Klik | Tidak tercatat — tombol tidak diklik; tidak ada player, status autoplay, atau durasi yang terverifikasi | tidak tercatat | B |
| 10 | Kotak search blog "Ask Traceline One. Get answers." — pencarian | Ketik / klik "Search" | Tidak tercatat — kotak search tidak digunakan | tidak tercatat | B |
| 11 | Form Contact sales — submit form | Klik "Submit" | Tidak tercatat — form tidak diisi atau dikirim | tidak tercatat | B |
| 12 | Tab kota careers (San Francisco / Denver / New York City) — ganti konten kota | Klik | Tidak tercatat — tab tidak diklik | tidak tercatat | B |
| 13 | Filter departemen/lokasi join-the-team — memfilter daftar 86 role | Klik / pilih | Tidak tercatat — filter tidak diuji | tidak tercatat | B |
| 14 | Hover state tombol/link | Hover | Tidak tercatat — efek hover tidak diuji secara terpisah | tidak tercatat | B |
| 15 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau preloader yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Elemen video / video autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun yang teramati | tidak tercatat | X |
| 17 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs | tidak tercatat | X |
| 18 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs — statistik tampil statis | tidak tercatat | X |
| 19 | Cookie banner — muncul dan menutup | Load halaman / klik | Tidak ada di situs — tidak ada cookie banner yang muncul di halaman mana pun yang teramati | tidak tercatat | X |

Documented: 1 movement(s). Not observed: 18 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tracelineone.example — dicek terminal 27 Nov 2026, homepage 5.517 byte (halaman blokir, bukan homepage asli), CSS 0 file, total 0 karakter.
- Font: BELUM TERAMATI — terminal diblokir
- Warna token: BELUM TERAMATI — terminal diblokir
- Prompt box / elemen utama: BELUM TERAMATI — terminal diblokir
- Durasi & easing: BELUM TERAMATI — terminal diblokir
- Layout & mobile: BELUM TERAMATI — terminal diblokir
- Yang BELUM TERAMATI: curl homepage mengembalikan HTTP 403 dengan halaman Cloudflare "Just a moment..." (5.517 byte). STOP sesuai panduan — tanpa retry, tanpa bypass. Tidak ada file CSS yang bisa diambil; font, warna, durasi, dan layout semua tidak tercatat dari terminal. Semua sel Durasi/Easing §8A tetap "tidak tercatat".
## §9 — FLOWS
- Create a free account (not clicked): "Create free account" → account flow not observed
- Homepage CTA: "Create your free account." → "Add your team (or let them self-onboard)." → "Run your first payroll." (steps listed as text; click flow not tested)
- Pricing: pick tab "Pay My Team" / "Pay Myself" → pick a plan → "Get started" (button not clicked)
- Contact sales: fill in the form (First name*, Last name*, Work email*, Company name*, Company phone, Number of employees*) → "Submit" (form not filled in or submitted during observation)
- Blog search: type in the "Please search here" box → "Search" / "See all answers" (not used)
- Careers: "See opportunities" → /about/careers/join-the-team → department/location filters → "Apply" (individual job detail pages not checked)
- No cart/checkout (not an online shop); no sign-in attempted

## §10 — RESPONSIVE
- Desktop only observed (screenshot 1919×998)
- Mobile/tablet layout unverified — do not guess
- Header behaviour on scroll not recorded separately

## §11 — WHAT DOES NOT EXIST
- No loader/preloader
- No video element on any page opened (the blog only has "WATCH:" buttons that open a dialog, not clicked)
- No cookie banner, pop-up, or modal appeared on any page observed
- No monthly/annual billing toggle on the pricing page (replaced by two tabs "Pay My Team" / "Pay Myself")
- No $0 free plan listed
- No email address in the homepage footer
- No salary on the careers or join-the-team pages
- No marquee, auto-advancing carousel, animated counter, rotating headline words, cursor effect
- No plan prices in the homepage hero

## §12 — NOT YET CERTAIN
- Contents of all header dropdown menus (Products, Business types, For accountants, Resources — not opened)
- Full text of feature carousel slides 2–3, stories carousel slides beyond the first view, statistics button switching
- Time-tracking accordion panel contents (not opened)
- Detailed rows of the pricing comparison table ("Compare flexible plans & features") and answers of the pricing FAQ accordion (headings only)
- Contact FAQ answers and the "Talk to sales" anchor
- Individual blog articles and the four blog YouTube videos (not played)
- Individual job detail pages (salary, if any, on a single role page was not checked)
- Demo / interactive-demo pages, Help Center, and every footer link destination
- Sign-in / log-in pages and the "Create free account" / "Get started" / "Sign up for free" flows (not clicked)
- Cookie banner behaviour, if one appears on a different visit/region (not observed)
- Mobile/tablet layout
