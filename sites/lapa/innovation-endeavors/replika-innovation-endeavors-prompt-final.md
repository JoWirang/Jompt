# Final Replica Prompt — LatticeCore Lab (1:1)
URL: https://latticecorelab.example
SITE TYPE: Company profile / venture capital (multi-page company site)
Observation date: Thursday, 26 November 2026, 09:37–09:42 UTC, desktop viewport 1919×998
Source: live visual observation (~/workspace/replika-website-270/inspeksi-visual-batch27-2026-11-26.md, "LatticeCore Lab" section). Hex values are visual estimates.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyze and rebuild a website exactly 1:1.

# GOAL

Rebuild the website LatticeCore Lab (https://latticecorelab.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

# GROUND RULES

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases: IDENTIFY SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Copy text VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation.
4. Do NOT fix typos in the original. Do NOT change numbers, prices, or dates.
5. Do NOT add anything: no extra sections, pages, text, buttons, forms, cookie popups, newsletters, badges, labels, marquees, or decorations not in the specification.
6. Do NOT change interaction models. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel.
7. Do NOT change page architecture. A multi-page site stays multi-page.
8. If a detail is uncertain, choose the version closest to the original, do NOT invent, and write it under "NOT YET CERTAIN".
9. Original photos are replaced with labelled CSS blocks, not generated images. No preview images are generated. No video elements in the build.

# SPECIFICATION

## §1 — IDENTITY
- Site name: LatticeCore Lab
- URL: https://latticecorelab.example
- Homepage page title: "LatticeCore Lab: Reimagining the technical frontier"
- Site type: venture capital company ("Co-founded by Eric Schmidt") investing in early-stage technical founders. Not an online store; no software product is sold.
- No product prices exist on this site.

## §2 — SITEMAP
- MULTI-PAGE site.
- Main pages:
  - Homepage — https://latticecorelab.example (title "LatticeCore Lab: Reimagining the technical frontier")
  - Companies / Portfolio — /companies (title "Portfolio | LatticeCore Lab", H1 "All companies")
  - Approach — /approach (title "Approach | LatticeCore Lab")
  - Team — /team
  - Insights — /insights (title "Insights | LatticeCore Lab", H1 "Insights")
  - Camp — /camp
  - Contact — /contact (title "Contact | LatticeCore Lab")
  - External jobs board — https://latticecorelab.example (title "Jobs | LatticeCore Lab Job Board")
- Pages that DO NOT exist (they return the site's own "Page not found" page, URL unchanged):
  - /pricing — site 404
  - /blog — site 404
  - /careers — site 404
- /about: live via REDIRECT — the URL changes to https://latticecorelab.example and the title becomes "Approach | LatticeCore Lab". There is no separate About page.
- No login/paywall pages were found; no sign-in link was visible.

## §3 — COLOR PALETTE (visual estimates)
- Main background: white (#FFFFFF estimated)
- Main text: black (#111111 estimated)
- Secondary text: dark grey (#555555 estimated)
- Divider lines: thin black and light grey (#E5E5E5 estimated)
- Accent: black (dark buttons with white text); black line illustrations (paper plane, sketch mailbox)
- Newsletter band: full-bleed image/texture (photo, replaced by a labelled block in the replica)
- /camp hero photo: redwood photo (replaced by a labelled block in the replica)
- No bright accent color was observed; the site is dominated by black and white.

## §4 — TYPOGRAPHY
- Hero display: large, medium weight (observed), three lines ("Reimagining / the technical / frontier"), the word "frontier" italic.
- Section H1: large, medium weight (observed), left-aligned.
- Card titles / company names: large, medium weight (observed).
- Body paragraphs: normal small text, regular weight (observed), left-aligned.
- Header/footer nav: all capitals, small size, wide tracking (observed).
- Form labels: all capitals ("FIRST NAME", "LAST NAME", "EMAIL", "REASON FOR OUTREACH").
- Exact font family names were not recorded — do not guess.

## §5 — GENERAL LAYOUT
- Container layout with side padding, left-aligned content; large display text at top left of the hero.
- Sections stacked vertically top to bottom; cards in grids (Our Focus 4 cards; Featured Companies 6 entries; Insights 4 articles on the homepage).
- Thin divider lines between sections (observed as visual separators).
- Corner radius: pill button ("CONTACT" in the footer) is rounded; other buttons are square with small corners (observed).
- No sidebar.

## §6 — SECTION ORDER PER PAGE
### Homepage (/)
1. Header (logo + nav + "SKIP TO CONTENT" link)
2. Hero — display text "Reimagining / the technical / frontier" + paper-plane line illustration
3. H1 "Investing in technical breakthroughs that make us question: what's possible?" + "VIEW ALL COMPANIES" button
4. "Our Focus" — 4 cards
5. "Featured Companies" — 6 entries + second "VIEW ALL COMPANIES" button
6. "Insights" — 4 articles + "VIEW ALL ARTICLES" button
7. Newsletter — "Our monthly dispatch for the technically curious"
8. Footer — large "Reimagining / the technical / frontier" + pill "CONTACT" button + social links + footer nav + address + "MOTION ON" switch

### /approach
1. Header
2. H1 "Energized by the hard problems and the technologists drawn to them"
3. Founder-story cards (horizontal carousel: Skylo Technologies, Inception Labs, Afresh, Gatik, Formlabs, Planet, Eikon Therapeutics, Character Biosciences — each with "VIEW SITE")
4. "Our Philosophy"
5. Four "Our Focus" blocks
6. Curiosity Camp block ("Curiosity Camp: Our annual gathering of the incurably curious", "PLAY VIDEO" button)
7. Insights
8. Footer

### /companies
1. Header
2. H1 "All companies"
3. Search + filters (ROBOTICS, BIOTECH, CYBERSECURITY, COMPUTING INFRASTRUCTURE, ENERGY, COMPUTER VISION, ARTIFICIAL INTELLIGENCE, HARDWARE)
4. Table COMPANY / DESCRIPTION / STATUS (observed examples: Afresh, AlphaSense, Anyword)
5. "Careers" section ("Join our portfolio companies", "VIEW CAREERS" button → external jobs board)
6. Footer

### /team
1. Header
2. H1 "We're entrepreneurs, technologists, and engineers drawn to questions without easy answers - and the technical breakthroughs that change what's possible"
3. "Our Team" — 18 people (6 names + roles recorded; 12 other names not recorded)
4. Footer

### /insights
1. Header
2. H1 "Insights"
3. 8 article cards in the first view, each with a "READ MORE" button
4. "LOAD MORE ARTICLES" button
5. Newsletter form
6. Footer

### /camp
1. Header
2. H1 "Three days off the grid and everyone asking what if?"
3. "Curiosity Camp" / "Under the Redwoods Since 2013"
4. "No panels or keynotes."
5. "Attendees" / "Who might you find around the fire?" numbered 01–08
6. Buttons "LEARN MORE", "NOMINATE A CAMPER", "NOMINATE SOMEONE"
7. Footer

### /contact
1. Header
2. Heading "Big questions, bold ideas, and thoughtful technical perspectives - we're here for all of it. Get in touch and let's explore together." + sketch mailbox illustration
3. Contact form (FIRST NAME, LAST NAME, EMAIL, REASON FOR OUTREACH, "SEND" button)
4. Footer

### External jobs board (https://latticecorelab.example)
1. Title "Jobs | LatticeCore Lab Job Board"
2. "Investing in visionary founders, transformational technology and emergent ecosystems for a new world."
3. "2,440 jobs · 69 companies" / "Showing 2,440 jobs"
4. Search/filter controls ("Job title, company or keyword", "Location", "On-site & Remote", "Job function", "Seniority", "Salary", "Industry", "Company stage", "Company size", "Create job alert", "My job alerts")
5. Job list (recorded examples in §7)
6. Footer "Powered by Getro" / "Privacy policy" / "Cookie policy"

### Site 404 page (for /pricing, /blog, /careers)
1. Header
2. H1 "Page not found"
3. Text "The page you're looking for doesn't exist or has been moved. Here is everything else on the site."
4. Links Home / Companies / Approach / Team / Insights / Camp / Contact
5. "BACK TO HOME" button
6. Footer

## §7 — PER SECTION
### Header (all main-site pages)
- Circular dashed/sunburst logo mark + "LatticeCore Lab" text on the left.
- Nav: "COMPANIES", "APPROACH", "TEAM", "INSIGHTS", "CAMP", "CONTACT" (in exactly this order).
- "SKIP TO CONTENT" link (observed in the homepage header).
- No other CTA button in the header; no search field in the header.

### Homepage hero
- Large display text, three lines: "Reimagining" / "the technical" / "frontier" — the word "frontier" italic, with a typewriter cursor "|" after it.
- Paper-plane line illustration at bottom right of the hero.
- No hero sub-paragraph and no hero button.
- H1 below it: "Investing in technical breakthroughs that make us question: what's possible?" followed by the "VIEW ALL COMPANIES" button.

### "Our Focus" (homepage and /approach)
- Heading: "We partner with early-stage founders chasing the edge of what's possible across AI, computing infrastructure, health, and the physical economy."
- Four cards:
  1. "Building intelligent, industry-defining applications" — "Intelligent, AI-native software is rewriting how complex industries operate from the ground up."
  2. "Advancing computing's core primitives" — "From chips to developer tools, the foundational layers of modern computing are being rebuilt to power…" (text truncated in the observation view)
  3. "Engineering the future of health" — "Biology, computation, and engineering are converging to change how we understand and improve human h…" (text truncated in the observation view)
  4. "Reimagining the physical economy" — "Most of GDP still runs on atoms, yet most of these industries remain underserved by technology."
- Card logos shown include Own Company, AlphaSense, Kong, Inception, Eikon Therapeutics, Character Biosciences, ElectronX, GridAstra (logo names only; per-logo descriptions not recorded).

### "Featured Companies" (homepage)
- Subtext: "Some of the teams we've built alongside"
- Six entries, each with a "VIEW SITE" button:
  1. Atom Computing — "Atom Computing is building large-scale quantum computers to expand what's computationally possible f…" (truncated)
  2. Inception Labs — "Inception Labs builds diffusion language models designed for ultra-low latency, enabling a new class…" (truncated)
  3. Planet — "Planet Labs operates a global fleet of Earth-imaging satellites that deliver frequent, near real-tim…" (truncated)
  4. AlphaSense — "AlphaSense builds an AI-powered market intelligence platform that helps business and finance teams m…" (truncated)
  5. Eikon Therapeutics — "Eikon Therapeutics is developing a new approach to drug discovery that combines advanced microscopy…" (truncated)
  6. Uber — "Uber operates a global software and data platform that has reshaped urban transportation and on-dema…" (truncated)
- Second button after the list: "VIEW ALL COMPANIES".

### "Insights" (homepage)
- Subtext: "Questions we're asking, ideas we're exploring, and insights from our founders"
- Four articles, each with a "READ MORE" button:
  1. "Our investment in Leash Bio: building the substrate for agentic chemistry" — "Building the infrastructure to teach computers chemistry"
  2. "The Electricity Supercycle: Efficiency is the new capacity" — "Efficiency used to be sold on fuel savings. In Phase Two, we think it will be so…" (truncated)
  3. "Better databases, better models" — "Our investment in LanceDB"
  4. "The New Implementation Economy" — "AI is upending the $550B enterprise software implementation industry."
- Button: "VIEW ALL ARTICLES".

### Newsletter (homepage and /insights)
- Full-bleed image/texture band.
- Text: "Our monthly dispatch for the technically curious"
- Email textbox "Enter your email" (required), button "SUBSCRIBE" / "NEWSLETTER SIGNUP".
- The form was not filled in or submitted during observation.

### Footer (all main-site pages)
- Large text: "Reimagining" / "the technical" / "frontier" (with the circular logo mark).
- Pill button "CONTACT".
- Icon links "LinkedIn" and "X (Twitter)".
- Footer nav: "COMPANIES", "APPROACH", "TEAM", "INSIGHTS", "CAMP", "TERMS OF SERVICE".
- Address: "1845 El Camino Real" / "Palo Alto, CA 94306".
- "MOTION ON" switch (checked) at bottom right.
- NO copyright line, email address, or phone number in the footer.

### /approach — detail
- H1: "Energized by the hard problems and the technologists drawn to them"
- Founder-story cards (each with "VIEW SITE"): Skylo Technologies, Inception Labs, Afresh, Gatik, Formlabs, Planet, Eikon Therapeutics, Character Biosciences.
- Editorial money figures in the Formlabs card: "professional-grade 3D printers cost $100,000. They started Formlabs to put one on every engineer's desk for $3,000."
- Editorial money figures in the Planet card: "a $7,000 satellite built from smartphone parts could do what $850M Landsats could".
- "Our Philosophy": "A home for those who light up at technical challenges."; "All of us, with you."; "Co-founded by Eric Schmidt, we partner with founders who can't stop asking 'what's now possible?'…" (truncated).
- Curiosity Camp block: "Curiosity Camp: Our annual gathering of the incurably curious", "PLAY VIDEO" button (accessible name "Play Curiosity Camp video") — not clicked.

### /team — detail
- H1: "We're entrepreneurs, technologists, and engineers drawn to questions without easy answers - and the technical breakthroughs that change what's possible"
- "Our Team" — 18 people. 6 names + roles recorded:
  - Dror Berman — FOUNDING PARTNER
  - Scott Brady — FOUNDING PARTNER
  - Eric Schmidt — FOUNDING PARTNER
  - Rick Scanlon — FOUNDING PARTNER
  - Harpinder (Harpi) Singh — GENERAL PARTNER
  - Davis Treybig — GENERAL PARTNER
  - Plus a "View bio" button (not clicked).
- The other 12 names were not recorded — do not invent them.

### /camp — detail
- H1: "Three days off the grid and everyone asking what if?"
- "Curiosity Camp", "Under the Redwoods Since 2013", "No panels or keynotes.", "Attendees", "Who might you find around the fire?" numbered 01–08 (content of each number not recorded).
- Buttons: "LEARN MORE", "NOMINATE A CAMPER", "NOMINATE SOMEONE".

### /contact — detail
- Heading: "Big questions, bold ideas, and thoughtful technical perspectives - we're here for all of it. Get in touch and let's explore together." (with a sketch mailbox illustration).
- There IS a form, NOT filled in: fields "FIRST NAME", "LAST NAME", "EMAIL", large textarea "REASON FOR OUTREACH" (placeholder "I'm interested in working with you on…"), submit button "SEND".
- No phone or company field.

### Jobs board — recorded job examples (portfolio-company jobs, NOT jobs at LatticeCore Lab)
- "Strategic Finance Manager, Credit Card" — SoFi (no salary shown)
- "Fraud Operations Support Lead - ATO, Identity & Scams" — SoFi (no salary shown)
- "Vacuum / Mechanical Engineer" — Atom Computing, Boulder, CO, USA — "USD 100k-140k / year+ Equity"
- "Senior Manager, Marketing Communications" — Atom Computing — "USD 140k-175k / year+ Equity"
- "Senior Product Manager, Hardware" — Formlabs — "USD 150k-200k / year+ Equity"
- "Head of Hardware Product - SLS" — Formlabs — "USD 160k-280k / year+ Equity"
- "Head of Software Product Management" — Formlabs — "USD 160k-260k / year+ Equity"
- "Sr. SEO/AEO Manager" — RightBound — "USD 150k-210k / year+ Equity"
- "Staff TPM" — AlphaSense — "USD 178,250-200k / year+ Equity"
- "Strategic Lead Account Executive - Financial Services" — AlphaSense — "USD 178k-244k / year+ Equity"
- No job detail page was opened.

### Money figures — all observed (no product prices)
- "$550B" (Insights: "$550B enterprise software implementation industry")
- "$100,000" and "$3,000" (Approach/Formlabs)
- "$7,000" and "$850M" (Approach/Planet)
- Jobs-board salaries use the literal word "USD" (see list above; build handling in §12).
- No other money figures were seen on the homepage or any other opened page.

## §8 — COMPONENTS & INTERACTIONS
- Typewriter hero effect (see §8A).
- Scroll-reveal/fade-in of sections and images as the homepage is scrolled (Focus cards, Featured Companies, Insights cards, newsletter band).
- Horizontal founder-story carousel on /approach: center card (Skylo Technologies) sharp, side cards (e.g. Character Biosciences, Inception Labs) blurred/out of focus — no automatic movement was observed while viewing.
- Camp hero photo fades in from a black screen on load.
- Persistent "MOTION ON" switch at bottom right of the main site (checked); not toggled.
- "PLAY VIDEO" button on /approach (not clicked).
- "LOAD MORE ARTICLES" button on /insights (not clicked).
- Search + filters on /companies (not used during observation).
- Search/filter controls on the jobs board (not used/clicked).
- "View bio" buttons for team members (not clicked).
- Contact form and newsletter form (not filled in/submitted).
- No marquee, animated counter, or carousel auto-play was observed; hover effects were not tested.

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Efek typewriter hero — teks display "Reimagining the technical frontier" muncul dengan kursor "\|" setelah "frontier" | Load halaman | Teks display muncul dengan kursor typewriter "\|" setelah kata "frontier"; kursor juga tampak sebagai garis vertikal tipis di tengah pada load pertama | 60ms per karakter, delay awal 600ms (typingSpeed 60 / initialDelay 600, payload RSC di HTML mentah) | V |
| 2 | Scroll-reveal / fade-in section dan gambar homepage (kartu Focus, Featured Companies, kartu Insights, band newsletter) | Scroll | Section dan gambar muncul bertahap (fade-in) saat masuk viewport ketika halaman di-scroll | 700ms ease-in-out (transition-opacity duration-700 — nilai transisi reveal terbanyak di HTML, 43×) | V |
| 3 | Foto hero Camp fade-in dari layar hitam saat load | Load halaman /camp | Viewport sempat hitam solid dengan hanya logo putih, lalu foto hero redwood muncul (fade-in) | tidak tercatat | V |
| 4 | Carousel horizontal founder-story di /approach — perpindahan kartu dan perubahan fokus (kartu tengah tajam, kartu samping blur) | Klik / geser (tidak diuji) | Tidak tercatat — gerakan geser tidak teramati; hanya keadaan fokus yang terlihat (kartu tengah tajam, kartu samping blur); tidak ada gerakan otomatis yang teramati | tidak tercatat | B |
| 5 | Switch "MOTION ON" — mematikan/menyalakan motion situs | Klik (tidak diuji) | Tidak tercatat — switch tidak di-toggle saat observasi; efeknya terhadap animasi tidak terverifikasi | tidak tercatat | B |
| 6 | Tombol "PLAY VIDEO" di /approach — memutar video Curiosity Camp | Klik (tidak diuji) | Tidak tercatat — tombol tidak diklik; autoplay, pemutaran, dan durasi tidak terverifikasi; tidak ada elemen video yang terdeteksi di halaman | tidak tercatat | B |
| 7 | Tombol "LOAD MORE ARTICLES" di /insights — memuat artikel tambahan | Klik (tidak diuji) | Tidak tercatat — tombol tidak diklik; jumlah artikel tambahan dan perilaku pemuatan tidak terverifikasi | tidak tercatat | B |
| 8 | Pencarian dan filter di /companies — memperbarui tabel perusahaan | Ketik / klik (tidak diuji) | Tidak tercatat — pencarian dan filter tidak dipakai saat observasi; perilaku pembaruan tabel tidak terverifikasi | tidak tercatat | B |
| 9 | Tombol "View bio" anggota tim — membuka bio | Klik (tidak diuji) | Tidak tercatat — tombol tidak diklik; bentuk tampilan bio (modal/panel/halaman) tidak terverifikasi | tidak tercatat | B |
| 10 | Efek hover (tombol, kartu, link nav) | Hover (tidak diuji) | Tidak tercatat — efek hover tidak diuji saat observasi | 150ms ease-in-out (transition-opacity duration-150, tombol/link di HTML) | B |
| 11 | Loader / preloader bernama | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau indikator progres bernama yang teramati di halaman mana pun; hanya dua momen loading visual (garis vertikal tipis saat load pertama homepage dan layar hitam sesaat saat membuka /camp) | tidak tercatat | X |
| 12 | Video autoplay | Load halaman | Tidak ada di situs — tidak ada elemen video yang terdeteksi di tampilan halaman mana pun yang diperiksa | tidak tercatat | X |
| 13 | Marquee / teks berjalan | Load / scroll | Tidak ada di situs — tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 14 | Animated counter (angka menghitung naik) | Scroll | Tidak ada di situs — tidak ada counter animasi yang teramati | tidak tercatat | X |
| 15 | Kata headline berputar (rotating word) | Load halaman | Tidak ada di situs — tidak ada kata headline yang berputar yang teramati | tidak tercatat | X |

Documented: 3 movement(s). Not observed: 12 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://latticecorelab.example — dicek terminal 27 Nov 2026, homepage 273.410 byte, CSS 1 file, total 74.895 karakter.
- Font: PP Kyoto (serif — Light/Regular/Medium + italics; woff2 `PPKyoto-Regular.woff2`, `PPKyoto-Light.woff2`, `PPKyoto-Medium.woff2`) + PP Agrandir Variable (sans; woff2 `PPAgrandir-Regular.woff2`, `PPAgrandir-TightMedium.woff2`).
- Warna token: teks #101828, #364153, #4a5565, abu #d1d5dc / #e5e7eb, aksen #bfe4ec / #e3f6fa / #efefda.
- Prompt box / elemen utama: tidak ada prompt box; tombol/link `transition-opacity duration-150 ease-in-out`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Default transition | 150ms | cubic-bezier(.4,0,.2,1) | CSS (`--default-transition-duration:.15s`) |
  | Typewriter hero | 60ms per karakter, delay awal 600ms | — | HTML mentah, payload RSC (`typingSpeed:60`, `initialDelay:600`, `hideCursorAfterSingleStringComplete:true`) |
  | Scroll-reveal (opacity) | 700ms | ease-in-out | HTML (`transition-opacity duration-700` — nilai transisi reveal terbanyak, 43×) |
  | Hover tombol/link | 150ms | ease-in-out | HTML (`transition-opacity duration-150`, 21×) |
  | Durasi lain di HTML (tidak dipetakan ke satu gerakan): 800ms (20×), 400ms (30×), 200ms (21×), 500ms (6×). Easing tersering: ease-in-out (67×), ease-out (44×). Tidak ada `@keyframes` / `animation:` di CSS. |
- Layout & mobile: H1 hero `text-[80px]` desktop / 56px md / 40px sm, `max-w-[660px]`; container max-w-[1502px]; grid 4 kolom / `md:grid-cols-12` / `md:grid-cols-14`; breakpoint 40/48/64/80/96rem (640/768/1024/1280/1536px); radius tersering 999px (pill) lalu .375rem / .3125rem; `prefers-reduced-motion`: tidak ada di CSS.
- Yang BELUM TERAMATI: durasi fade-in foto hero Camp (halaman /camp tidak dicek terminal — hanya homepage), carousel founder-story, switch MOTION ON, tombol PLAY VIDEO, LOAD MORE, pencarian/filter Companies, View bio — tidak ada durasi spesifik di CSS/HTML homepage.
## §9 — FLOWS
- Contact form (/contact): fill "FIRST NAME" → "LAST NAME" → "EMAIL" → "REASON FOR OUTREACH" → "SEND" button. The form was not filled in/submitted during observation; success/error messages not verified.
- Newsletter form: fill "Enter your email" → "SUBSCRIBE" / "NEWSLETTER SIGNUP" button. Not filled in/submitted during observation.
- Jobs board: type "Job title, company or keyword" → pick "Location" / other filters → job list updates. Not used during observation; job detail pages and applications not opened.
- No cart/checkout (not a store); no sign-in.

## §10 — RESPONSIVE
- Only desktop was observed (viewport 1919×998).
- Mobile/tablet layout not verified — do not guess.
- Header behavior on scroll was not recorded separately.

## §11 — WHAT DOES NOT EXIST
- No pricing page (/pricing = the site's own "Page not found" page).
- No /blog page (/blog = the site's own "Page not found" page).
- No /careers page (/careers = the site's own "Page not found" page).
- No separate About page (/about redirects to /approach).
- No product prices, plan names, billing toggle, free plan/trial anywhere.
- No named loader/preloader, spinner, or progress indicator.
- No video element on any examined page.
- No cookie banner, consent pop-up, or modal appeared on any opened page.
- No marquee, animated counter, or rotating headline word.
- No copyright line, email address, or phone number in the footer (or anywhere else on the homepage).
- No phone or company field in the Contact form.
- No sign-in page.

## §12 — NOT YET CERTAIN
- Kontu-class handling (jobs-board salaries): salaries on the original jobs board use the literal word "USD" (e.g. "USD 100k-140k / year+ Equity"). In the build, salary figures are written with "$" only (e.g. "$100k-140k / year + Equity") and the original literal is documented here; the full recorded examples are in §7. This follows the same pattern as the Kontu case (site shows "USD" literally, replica writes "$" only).
- Long paragraphs truncated in the observation view (marked "…" in §7): full text of Focus cards 2 and 3, Featured Companies descriptions, and the third "Our Philosophy" quote — summarized from the view, not quoted in full.
- The 12 team-member names besides the 6 recorded — not recorded, not invented.
- The 4 /insights article cards besides the 4 recorded on the homepage — titles and summaries not recorded.
- Content of each number 01–08 "Who might you find around the fire?" on /camp — not recorded.
- Company descriptions in the /companies table (Afresh, AlphaSense, Anyword) and each company's status — not recorded.
- Destinations of the company "VIEW SITE" buttons, article "READ MORE" links, "LOAD MORE ARTICLES", "View bio", Camp "LEARN MORE" / "NOMINATE A CAMPER" / "NOMINATE SOMEONE", Companies search/filters, and job detail pages — not clicked/opened.
- "PLAY VIDEO" button (playback/duration), "NEWSLETTER SIGNUP"/"SUBSCRIBE" and Contact "SEND" submissions, the "MOTION ON" toggle, the "TERMS OF SERVICE" page, footer LinkedIn/X links — not clicked/opened.
- Duration of all animations (typewriter, fade-in, scroll-reveal) — not recorded.
- Mobile/tablet layout — only desktop was observed.
- Original photos (Camp redwood hero, newsletter band, team/company photos) are replaced by labelled CSS blocks in the replica; original photos are not copied.

# BUILD INSTRUCTIONS

Build ONLY from this specification. Build these files in ~/workspace/replika-website-270/lapa/innovation-endeavors/:
- index.html + style.css + script.js (external JS, no large inline script) + approach.html, companies.html, team.html, insights.html, camp.html, contact.html, careers.html (representation of the external jobs board), not-found.html (the site's 404 page).
- The replica is a 1:1 rebuild of the observed pages. Original photos become labelled CSS blocks. No preview images. No video elements. Salaries are written with "$" only.
- Forms are present but never actually submitted (replica only); the Contact and newsletter forms show an honest note instead of sending.
- The "MOTION ON" switch is shown checked (ON), as observed; it was not toggled during observation.

# VERIFICATION

Compare the replica against the original side by side, page by page, scrolling both top to bottom, section by section. Write a difference report (replika-innovation-endeavors-laporan-beda.md) in this format per item:
No. | Page | Section | What the original site has | What the replica has | Fix needed | Priority (Critical/High/Medium/Low)
Order fixes from most damaging to likeness: (1) wrong architecture, typography/word-breaking, wrong interaction model; (2) missing elements and invented elements to remove; (3) paraphrased text, "fixed" typos, changed numbers; (4) small details: spacing, punctuation, date position, link styling, overused accent color.
