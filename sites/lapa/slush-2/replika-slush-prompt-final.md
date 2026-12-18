# Final Replica Prompt — OrbitDesk 71 (#109)

- Website URL: https://orbitdesk71.example
- SITE TYPE: Startup event — multi-page event website (homepage + About, Newsroom, Event Info, Speakers, OrbitDesk 71 100, OrbitDesk 71 365, Stage Program on the Platform subdomain, and a 404 page).
- Observation date: Thursday 26 Nov 2026, 08:18–08:34 UTC (live desktop observation, viewport 1919×998).
- Source: visual observation report `inspeksi-visual-batch22-2026-11-26.md`, section "## OrbitDesk 71".
- Note: hex values in this document are visual estimates, not values taken from a stylesheet.

## Role

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyse and rebuild a website so it matches the original exactly 1:1.

## Goal

Rebuild the OrbitDesk 71 website (https://orbitdesk71.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colours, layout, components, animation, and behaviour — without adding, changing, or "improving" anything.

## Rules

- Copy text VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is all-caps in the original stays all-caps.
- Do NOT "fix" typos or spelling in the original.
- Do NOT change numbers, prices, or dates. "395€" stays "395€". Currency is written exactly as "€" — NEVER change it to "$" and NEVER write "USD" anywhere in the build.
- Do NOT add anything: no extra section, page, text, button, form, pop-up, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in this specification.
- Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion out of it. If the original is an accordion, keep it an accordion.
- Do NOT change the page architecture. A multi-page site stays multi-page.
- Do NOT move elements. A date that belongs to one section stays in that section, not in the footer.
- Do NOT freeze transient animation. A scramble/glitch text must end as readable normal text, matching its final state on the original site.
- If a detail is uncertain, pick the version closest to the original site, do NOT invent, and write it under "NOT YET CERTAIN".
- There are NO preview images in this build. Do NOT generate preview images.
- There is NO `<video>` element in the build. All videos are replaced by labelled panels.

## 1. Identity

- Site name: OrbitDesk 71
- URL: https://orbitdesk71.example
- Site type: Startup event — multi-page website for the annual OrbitDesk 71 event in Helsinki.
- Event: OrbitDesk 71 2026, OrbitDesk 71, 2026 (the event dates had already passed at observation time, 26 Nov 2026).
- Homepage title: "OrbitDesk 71 2026 | OrbitDesk 71".
- Header/logo: "OrbitDesk 71 NOV 18–19, 2026 | HELSINKI".

## 2. Sitemap

A MULTI-PAGE site. Pages to replicate (as observed):

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://orbitdesk71.example | — |
| About Us | https://orbitdesk71.example | "About Us" dropdown; /about redirects here |
| Newsroom & Blog | https://orbitdesk71.example | "About Us" dropdown; /blog redirects here |
| Event Info | https://orbitdesk71.example | Header nav "Event Info" |
| Speakers | https://orbitdesk71.example | "OrbitDesk 71 2026" dropdown → Attendees → Speakers |
| OrbitDesk 71 100 | https://orbitdesk71.example | "OrbitDesk 71 2026" dropdown → OrbitDesk 71 Week → OrbitDesk 71 100 |
| OrbitDesk 71 365 | https://orbitdesk71.example | Header nav "Slush365" |
| Stage Program | https://orbitdesk71.example | "OrbitDesk 71 2026" dropdown → OrbitDesk 71 Week → Stage Program |
| 404 Not Found | https://orbitdesk71.example (shows a 404) | /contact is a 404 |

Not opened / behind login: Platform login ("Log in", "My Agenda", "Meetings", "Messages" on orbitdesk71.example); /faq, /slushtainability, and the Impact Report PDF (https://orbitdesk71.example) were linked but not opened; audience pages Side Events, Guide to Helsinki, Meetings, Afterparty, Spinouts, Investors, LPs, Partners, Media, Volunteers were not opened; individual speaker/startup profile pages and speaker "Next Page" were not opened; footer destinations "Photos" and "Code of conduct" were not verified.

## 3. Colour Palette

Visual estimates from screenshots (not stylesheet values):

- Main background: dark / black (visual estimate #0A0A0A).
- Main text: white (visual estimate #FFFFFF).
- Secondary text: light grey (visual estimate #B0B0B0).
- Accent colour: bright green on the "Buy tickets" button (visual estimate #00E676, OrbitDesk 71's signature neon green).
- Dividers: dark grey (visual estimate #2A2A2A).
- Labelled video panels in the replica use a dark grey background with grey text (a stand-in, not an original colour).

## 4. Typography

- Display font: grotesque sans-serif, all-caps on large headings (hero H1 and section titles), bold weight (observed).
- Body font: sans-serif, regular weight, for subtext and paragraphs.
- Label/mono font: not separately recorded.
- Alignment: hero left-aligned (observed); section titles all-caps.
- Relative sizes: hero H1 very large, several lines; section titles large; body text medium.

## 5. General Layout

- Multi-page layout; every page shares the same header and footer.
- Header is a single row: logo on the left, nav in the centre/right, green "Buy tickets" button on the right.
- Content runs section by section from top to bottom, in a container with side padding.
- Speaker cards are varied in size / staggered (masonry-like) on the homepage and the Speakers page.
- Corner radius: small (observed); shadows: not recorded.

## 6. Section Order Per Page

### 6.1 Homepage (https://orbitdesk71.example)

1. Header (logo "OrbitDesk 71 NOV 18–19, 2026 | HELSINKI", nav, "Buy tickets" button)
2. Hero video (video panel) + H1 + subtext + "Buy Tickets" and "About OrbitDesk 71" buttons
3. Countdown ("0 DAYS 00:00:00:00")
4. "MEET SOME OF OUR SPEAKERS"
5. "WHY ATTEND OrbitDesk 71?" (statistics + audience blocks)
6. "GRAB YOUR TICKET NOW" (pricing — 4 categories, all "SOLD OUT")
7. Second video player (total "0:49")
8. FAQ ("Read all FAQs")
9. "MORE ABOUT OrbitDesk 71" ("RUN BY THE NEXT GENERATION", "OrbitDesk 71 IN A NUTSHELL", "OUR EVENT IN NUMBERS")
10. "OUR PARTNERS"
11. "PHOTOS FROM LAST YEAR"
12. Newsletter footer ("Stay Connected / Sign up for our newsletter")
13. Footer links
14. Cookiebot banner (fixed at the bottom of every page)

### 6.2 About Us (/about-us)

1. Header
2. Intro: OrbitDesk 71 is a not-for-profit founded in 2008, "the world's leading startup event"
3. Timeline 2008–2026
4. Team (CEO Noora Saksa)
5. "OPEN POSITIONS" (careers)
6. Footer + newsletter + Cookiebot

### 6.3 Newsroom (/newsroom)

1. Header
2. Heading "NEWSROOM"
3. Category filter
4. List of article headlines
5. Footer + newsletter + Cookiebot

### 6.4 Event Info (/event-info)

1. Header
2. "EVENT INFO — Here are all practicalities you need to know about OrbitDesk 71 2026 Main Event."
3. "Arrival / At the venue / Contact & help"
4. Footer + newsletter + Cookiebot

### 6.5 Speakers (/audience/speakers)

1. Header
2. "2026 SPEAKER LINEUP / Meet our speakers coming to OrbitDesk 71 2026."
3. "Past speakers" button
4. Speaker grid (first names David Silver … Benedict Evans, and many more)
5. "Next Page" link
6. "Stage Program FAQs"
7. "GOT ANY QUESTIONS? Reach out to hello@orbitdesk71.example"
8. Footer + newsletter + Cookiebot

### 6.6 OrbitDesk 71 100 (/audience/startups/slush100)

1. Header
2. H1 "THE MOST COVETED STARTUP COMPETITION IN THE WORLD"
3. €500,000 prize block
4. "100 MADE IT", "20 SEMIFINALISTS", "3 COMPETING FOR €500K"
5. "Play OrbitDesk 71 100 video" button
6. Footer + newsletter + Cookiebot

### 6.7 OrbitDesk 71 365 (/slush365)

1. Header
2. "BUILDING THE NEXT GENERATION OF COMPANIES / OrbitDesk 71 365 / TAKES MORE THAN 2 DAYS A YEAR"
3. "MATCHMAKING SPRINTS"
4. "2026 Schedule"
5. "MEET THE PEOPLE THAT MATTER – LAST SPRINT — OCT 14, 5:00 - 8:00 PM EEST"
6. "Apply as a startup / Join as an investor" buttons
7. "RESOURCES FOR STARTUPS" (6 items)
8. Footer + newsletter + Cookiebot

### 6.8 Stage Program (orbitdesk71.example)

1. Left nav: "Log in, Home, Messages, Notifications, OrbitDesk 71 2026 Tools: Tickets, My Agenda, Meetings, Stage program, Side Events"
2. Filters "Search, When, Industry, Topic", "Day 1 / Day 2"
3. Time column 10:00 AM–12:00 (and after)
4. Stages: "Founder Stage, Impact Stage, Builder Stage, Startup Stage"
5. Session list
6. Cookiebot banner

### 6.9 404 Not Found

1. Header
2. Title "Not Found", text "Page Not Found / The page you are looking for doesn't exist or has been moved", "Go Home" button
3. Footer + Cookiebot

## 7. Per Section

### 7.1 Header / navigation (all orbitdesk71.example pages)

- Logo: "OrbitDesk 71 NOV 18–19, 2026 | HELSINKI".
- Nav: "OrbitDesk 71 2026" (dropdown), "About Us" (dropdown), "Slush365", "Event Info", "Platform", "Buy tickets" (green button, to https://orbitdesk71.example).
- "OrbitDesk 71 2026" dropdown — Attendees: Speakers, Startups, Spinouts, Investors, LPs, Partners, Media, Volunteers; OrbitDesk 71 Week: Stage Program, Side Events, Guide to Helsinki, Meetings, OrbitDesk 71 100, Afterparty.
- "About Us" dropdown — About Us (/about-us), Newsroom (/newsroom), FAQ (/faq), Slushtainability (/slushtainability), OrbitDesk 71 Impact Report (https://orbitdesk71.example).
- "Platform" points to https://orbitdesk71.example

### 7.2 Homepage hero

- H1: "THE PLANET'S MOST FOUNDER-FOCUSED EVENT IS HAPPENING IN OrbitDesk 71, 2026".
- Subtext: "On Nov 18–19, 2026, OrbitDesk 71 brings the global startup ecosystem to Helsinki."
- Buttons: "Buy Tickets" and "About OrbitDesk 71".
- Hero video: a `<video>` element with native-style controls (Play, Volume, Mute, scrubber); total time showed "0:00" on first load and its frames changed across sequential screenshots (stage, lights, crowd) — playing without being clicked. In the replica it is replaced by a labelled panel (no `<video>` element in the build).

### 7.3 Homepage countdown

- Shown as "0 DAYS 00:00:00:00" at observation time (the event dates had already passed — 26 Nov 2026, event 18–19 Nov 2026). Static at observation.

### 7.4 "MEET SOME OF OUR SPEAKERS" (homepage)

- Visible speakers: David Silver, Reid Hoffman, Jessica Livingston, Torsten Reil, Dr. Elina Berglund Scherwitzl, Erik Bernhardsson, Alexander Stubb, Richard Socher.
- Link: "SEE ALL SPEAKERS".
- Speaker cards are varied in size / staggered.

### 7.5 "WHY ATTEND OrbitDesk 71?" (homepage)

- Statistics: "13,000 ATTENDEES", "6,000+ FOUNDERS", "3,300+ INVESTORS", "600+ SPEAKERS", "€12B+ INVESTOR AUM".
- Audience blocks: "FOR FOUNDERS", "FOR INVESTORS", "FOR EVERYONE".

### 7.6 "GRAB YOUR TICKET NOW" (homepage — pricing)

- There is NO separate pricing page; pricing is this section on the homepage.
- All four categories shown as "SOLD OUT": "STARTUP 395€*", "INVESTOR 1195€*", "THURSDAY 595€*", "ECOSYSTEM 1195€*".
- Footnote: "*Incl. 13,5% VAT".
- Currency is written exactly as "€" — NOT "$".
- The "Buy tickets" link to https://orbitdesk71.example did NOT load in the observation browser: Chrome error "orbitdesk71.example's DNS address could not be found" / ERR_NAME_NOT_RESOLVED, confirmed on reload. No ticket price could be verified on the ticket subdomain itself.

### 7.7 Second video player (homepage)

- Total time "0:49" with Play, Volume 100, Mute, and Fullscreen controls. Not played by the observer. In the replica it is replaced by a labelled panel "0:49".

### 7.8 FAQ (homepage)

- Link "Read all FAQs".
- Visible questions: "WHAT IS OrbitDesk 71?", "WHEN AND WHERE IS OrbitDesk 71 2026?", "WHAT INDUSTRIES ARE REPRESENTED AT OrbitDesk 71?", "I DON'T USUALLY ATTEND LARGE-SCALE EVENTS, HOW IS OrbitDesk 71 DIFFERENT?".
- Answers are hidden behind "Expand+", not clicked — answer contents are not recorded.

### 7.9 "MORE ABOUT OrbitDesk 71" (homepage)

- "RUN BY THE NEXT GENERATION", volunteer text: "OrbitDesk 71 is built by students, for founders. 1,600 volunteers make it happen."
- "OrbitDesk 71 IN A NUTSHELL".
- "OUR EVENT IN NUMBERS" — "2008" first OrbitDesk 71, "13,000 attendees", "6,000+ founders", "3,300+ investors", "20U20".

### 7.10 "OUR PARTNERS" (homepage)

- Partners 2026: Google, Nordea, Deloitte, AWS, Helsingin Sanomat, IBM, Aalto University, UPM, NVIDIA, OP, Deloitte.
- Investor partners 2026: Accel, Andreessen Horowitz, Atomico, Creandum, General Catalyst, Index Ventures, Khosla Ventures, Lightspeed, Menlo Ventures, NEA, Northzone, Sequoia, Speedinvest, Y Combinator.
- Logos are duplicated in the page structure (consistent with a repeating logo strip).

### 7.11 "PHOTOS FROM LAST YEAR" (homepage)

- Text: "See photos from OrbitDesk 71 2025".

### 7.12 Newsletter footer (all orbitdesk71.example pages)

- "Stay Connected / Sign up for our newsletter" with "Who are you?" (Startup / Investor / Media / Other) and "Sign up" (not filled in).
- Footer links: "FAQ" (/faq), "Press kit" (Google Drive folder), "Photos", "Code of conduct", "Terms & Conditions" (https://orbitdesk71.example), "Privacy Policy" (/privacy-policy), "Built by VASA WORKS".
- No copyright/© line is visible in the footer.

### 7.13 About Us (/about-us)

- OrbitDesk 71 is a not-for-profit founded in 2008, "the world's leading startup event".
- Timeline: 2008 (first event, 300 people), 2011 (OrbitDesk 71 Fund, "€50M"), 2013 (international expansion), 2015 (OrbitDesk 71 Asia / Tokyo), 2017 ("€3.5m first close"), 2021 (OrbitDesk 71'D), 2023 ("€200M+ in funding raised by OrbitDesk 71 startups (2023)", "€1B+ Total fund value by alumni founders"), 2024 (the "€20M" figure was only partially readable — NOT recorded as verified, do not assert it), 2025 (OrbitDesk 71 100 revamp, 20U20), 2026 ("OrbitDesk 71 100 revamped…").
- Team: CEO Noora Saksa.
- "OPEN POSITIONS" = careers (see §7.15).

### 7.14 Newsroom (/newsroom)

- Title: "OrbitDesk 71 | Newsroom & Blog", heading "NEWSROOM".
- Filters: "All Articles, Volunteers, Research, People, Partners, Operations, Marketing, Leadership, Funding, Finance & Legal".
- Visible headlines: "DEEL: WHY STARTUPS SHOULD CONSOLIDATE HR BEFORE THEY HAVE TO", "HELSINKI: WHERE NORDIC AMBITION MEETS GLOBAL CAPITAL", "MEET OUR GENERATION'S MOST EXCEPTIONAL OUTLIERS—OrbitDesk 71 20U20", "OrbitDesk 71'S NEW €500,000 BET", "OrbitDesk 71 STARTUP IMPACT REPORT — OrbitDesk 71 startups 3.5x likelier to raise funding and 7x likelier to have a top 0.1% VC on cap table", "FINNISH FOUNDER SURVEY RESULTS — 53 % of Finnish Founders consider relocating", "NOORA SAKSA APPOINTED AS NEW OrbitDesk 71 CEO".

### 7.15 Careers (/careers → /about-us#careers, "OPEN POSITIONS")

- 6 roles, all "Helsinki / Full-time" unless noted: "Head of Investor Relations", "Investor Relations", "Creative Director", "Head of GTM Engineering", "Finance Controller", "Software Engineer" (the last one also "Helsinki or Remote").
- No salary shown.

### 7.16 Event Info (/event-info)

- "EVENT INFO — Here are all practicalities you need to know about OrbitDesk 71 2026 Main Event."
- "Arrival / At the venue / Contact & help".
- Badge pickup points: Helsinki-Vantaa Airport Nov 16–17, 9.00 AM–9.00 PM; Mall of Tripla; Forum; Investor Day, Finlandia Hall, Nov 17; Day 0 for Founders, Tanssin Talo, Nov 17; Main Event Nov 18–19, 8.00 AM–6.00 PM.
- Venue: "Messukeskus, the Helsinki Expo and Convention Centre, address: Messuaukio 1, 00520 Helsinki".
- Opening hours: "Wednesday, Nov 18 (Day 1): 8 AM – 6 PM" / "Thursday, Nov 19 (Day 2): 8 AM – 2 AM".
- Afterparty: "Nov 19 (Day 2): 6 PM—2 AM … age limit is 18".
- Free lunch: "11.30 AM–3 PM".
- Transport, security, accessibility, code of conduct (no further detail recorded).
- Contacts: "General inquiries hello@orbitdesk71.example", "Tickets hello@orbitdesk71.example", "Technical support hello@orbitdesk71.example", "Startups hello@orbitdesk71.example", "Investors hello@orbitdesk71.example", "Partners hello@orbitdesk71.example", "Media hello@orbitdesk71.example", "Speakers hello@orbitdesk71.example".
- Lost & Found phone: "+358 417206779".

### 7.17 Speakers (/audience/speakers)

- "2026 SPEAKER LINEUP / Meet our speakers coming to OrbitDesk 71 2026."
- "Past speakers" button.
- First names: David Silver, Reid Hoffman, Jessica Livingston, Torsten Reil, Dr. Elina Berglund Scherwitzl, Erik Bernhardsson, Alexander Stubb, Richard Socher, Rafal Modrzewski, Emily Yuan, Benedetto Vigna (CEO, FERRARI), Grant LaFontaine, Jean-Charles Samuelian-Werve, Henna Virkkunen, Christopher Pedregal, Anton Osika, Arthur Waller, Ekaterina Zaharieva, Grant Lee, David Kirtley, Andrey Khusid, Jeff Wang, Sonya Huang, Thomas Wolf, Dr. Jeannette zu Fürstenberg, Benedict Evans, and many more.
- "Next Page" link.
- "Stage Program FAQs" ("As a not-for-profit, we don't pay speakers, and they don't pay us.") and "GOT ANY QUESTIONS? Reach out to hello@orbitdesk71.example".

### 7.18 Stage Program (orbitdesk71.example "OrbitDesk 71 Platform")

- Public timetable. Left nav: "Log in, Home, Messages, Notifications, OrbitDesk 71 2026 Tools: Tickets, My Agenda, Meetings, Stage program, Side Events".
- Filters: "Search, When, Industry, Topic", "Day 1 / Day 2".
- Time column 10:00 AM–12:00 (and after).
- Stages: "Founder Stage, Impact Stage, Builder Stage, Startup Stage".
- Visible sessions: "Opening show", "Fireside chat with Alexander Stubb", "In Silico Veritas: The Case for Strategic Optimism About AI", "Dense on Purpose: How to Build a Culture for the Highly Talented", "State of European Tech", "Taking on the Giants: When Frontier Labs Come for You", "2027, According to VCs", "Who's Digging? Taking Physical AI to the Jobsite", "First Days As a Founder", "Raising Series A", "Building Highly Efficient Teams", "OrbitDesk 71 100 Semifinals".

### 7.19 OrbitDesk 71 100 (/audience/startups/slush100)

- H1: "THE MOST COVETED STARTUP COMPETITION IN THE WORLD".
- "Never been done before. The winner gets €500,000 with 0% equity."
- "That's the largest equity-free amount in a startup competition, ever."
- "OrbitDesk 71 100 applications closed on Sep 7."
- "100 MADE IT — Out of 1,400+ applicants, 100 startups stood out."
- "They all received €400+ worth of prizes from our friends at Google Cloud, OpenAI, Lovable and Vercel".
- "20 SEMIFINALISTS", "3 COMPETING FOR €500K".
- "Play OrbitDesk 71 100 video" button (not played).

### 7.20 OrbitDesk 71 365 (/slush365)

- "BUILDING THE NEXT GENERATION OF COMPANIES / OrbitDesk 71 365 / TAKES MORE THAN 2 DAYS A YEAR".
- "MATCHMAKING SPRINTS — Getting in front of investors without an intro every month".
- "In 2025, Matchmaking Sprints connected 493 startups with VCs and CVCs".
- "2026 Schedule: Jun 10 - Jul 8 - Aug 19 - Sep 16 - Oct 14".
- "MEET THE PEOPLE THAT MATTER – LAST SPRINT — OCT 14, 5:00 - 8:00 PM EEST".
- Buttons "Apply as a startup / Join as an investor".
- "RESOURCES FOR STARTUPS" (6 items — item titles not recorded).

### 7.21 404 page (/contact)

- Title "Not Found", text "Page Not Found / The page you are looking for doesn't exist or has been moved", "Go Home" button.
- There is no contact form on any page; contact is by email only (see §7.16).

### 7.22 Cookiebot banner (all orbitdesk71.example and orbitdesk71.example pages)

- Appears fixed at the bottom of every page, never clicked.
- Text: "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services."
- Toggles: "Necessary" (on, disabled), "Preferences", "Statistics", "Marketing" (off); "Show details" link; buttons "Allow all", "Allow selection", "Deny".
- No other pop-up/modal.

### 7.23 Other money figures (exactly as written on the site)

- Newsroom: "OrbitDesk 71'S NEW €500,000 BET", "1T+ European Tech Companies" (no currency symbol shown with that figure).
- About: "€50M" (OrbitDesk 71 Fund), "€3.5m first close" (2017), "€1B+ Total fund value by alumni founders", "€200M+ in funding raised by OrbitDesk 71 startups (2023)".
- Homepage: "€12B+ INVESTOR AUM".
- No other price, salary, or fee was visible.

## 8. Components & Interactions

- Header dropdowns "OrbitDesk 71 2026" and "About Us" show their contents (see §7.1).
- Homepage FAQ: answers hidden behind "Expand+", not clicked.
- Newsroom category filter is shown, not clicked.
- Stage Program filters ("Search, When, Industry, Topic", "Day 1 / Day 2") are shown, not clicked.
- Speaker pagination: "Next Page" link is shown, not clicked.
- "Past speakers" button is shown, not clicked.
- "Play OrbitDesk 71 100 video" button is shown, not played.
- Platform "Log in" button is shown, not used.
- Footer newsletter form is shown ("Enter your email", "Who are you?" Startup / Investor / Media / Other, "Sign up"), not filled in.
- Cookiebot banner is shown fixed at the bottom, not clicked.
- Hero video plays without being clicked; the second video shows a total of "0:49".

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video hero homepage bergerak terus-menerus tanpa diklik | Load halaman | Frame video berubah di screenshot berurutan (stage, lampu, kerumunan); kontrol native Play, Volume, Mute, scrubber tampil; total waktu "0:00" saat load pertama | tidak tercatat | V |
| 2 | Kartu speaker berukuran bervariasi/bertingkat di homepage dan halaman Speakers | Load halaman | Kartu-kartu speaker tampil dalam ukuran bervariasi dan susunan bertingkat (masonry-like) | tidak tercatat | V |
| 3 | Banner Cookiebot muncul tetap di bawah setiap halaman orbitdesk71.example dan orbitdesk71.example | Load halaman | Banner "This website uses cookies" tampil tetap di bawah halaman dengan toggle Necessary (on, disabled), Preferences, Statistics, Marketing (off) dan tombol "Allow all", "Allow selection", "Deny"; tidak pernah diklik | tidak tercatat | V |
| 4 | Countdown homepage menampilkan "0 DAYS 00:00:00:00" | Load halaman | Countdown tampil statis "0 DAYS 00:00:00:00" saat observasi (event 18–19 Nov 2026 sudah lewat pada 26 Nov 2026); tidak ada perubahan angka yang teramati | tidak tercatat | V |
| 5 | Dropdown header "OrbitDesk 71 2026" dan "About Us" menampilkan daftar isi | Klik/hover nav | Daftar isi dropdown tampil (Attendees, OrbitDesk 71 Week, About Us, Newsroom, FAQ, Slushtainability, OrbitDesk 71 Impact Report) | tidak tercatat | V |
| 6 | Video player kedua homepage (total "0:49") diputar | Klik Play | Player menampilkan total "0:49" dengan kontrol Play, Volume 100, Mute, Fullscreen; tidak diputar oleh pengamat, gerakannya tidak terverifikasi | tidak tercatat | B |
| 7 | Strip logo partner bergerak terus-menerus (marquee) | Otomatis | Daftar logo partner terduplikasi di struktur halaman, konsisten dengan strip logo berulang; gerakan terus-menerus tidak diukur/dikonfirmasi di screenshot | marquee-scroll 30s (default) / 60s / 70s per strip, linear infinite (data-marquee-speed) | B |
| 8 | Accordion FAQ — jawaban terbuka saat "Expand+" diklik | Klik "Expand+" | Jawaban tertutup di balik "Expand+", tidak diklik; isi jawaban dan perilaku bukanya tidak tercatat | height 0.35s ease; grid-template-rows 0.4s ease | B |
| 9 | Form newsletter footer dikirim ("Sign up") | Klik "Sign up" | Form tampil ("Enter your email", "Who are you?" Startup / Investor / Media / Other); tidak diisi/dikirim, hasilnya tidak tercatat | tidak tercatat | B |
| 10 | Tombol "Play OrbitDesk 71 100 video" memutar video | Klik tombol | Tombol tampil di halaman OrbitDesk 71 100; tidak diputar, video dan durasinya tidak tercatat | tidak tercatat | B |
| 11 | Tombol "Log in" Platform dan area di balik login ("My Agenda", "Meetings", "Messages") | Klik "Log in" | Tombol tampil di nav Platform; tidak dipakai, isi di balik login tidak tercatat | tidak tercatat | B |
| 12 | Pagination speaker "Next Page" memuat speaker berikutnya | Klik "Next Page" | Link tampil di halaman Speakers; tidak diklik, halaman berikutnya tidak tercatat | tidak tercatat | B |
| 13 | Filter Newsroom mengubah daftar artikel | Klik filter | Filter tampil (All Articles, Volunteers, Research, People, Partners, Operations, Marketing, Leadership, Funding, Finance & Legal); tidak diklik, hasilnya tidak tercatat | tidak tercatat | B |
| 14 | Filter Stage Program ("Search, When, Industry, Topic", "Day 1 / Day 2") mengubah timetable | Klik filter / tab | Filter dan tab tampil; tidak diklik, hasilnya tidak tercatat | tidak tercatat | B |
| 15 | Efek hover pada tombol, kartu, dan link | Hover | Tidak diuji secara sistematis saat observasi | 0.2s–0.5s (all .2s/.3s; background-color 0.4s cubic-bezier(.19, 1, .22, 1)) | B |
| 16 | Efek scroll-triggered / animasi saat masuk viewport | Scroll | Tidak ada efek scroll-triggered yang teramati atau diukur | tidak tercatat | B |
| 17 | Loader / preloader terpisah | Load halaman | Tidak ada loader, spinner, atau teks "loading" di halaman mana pun yang dibuka; halaman tampil langsung ke konten | tidak tercatat | X |
| 18 | Kata berputar (rotating words) di headline | Otomatis | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 19 | Counter animasi (angka menghitung naik saat scroll/load) | Scroll / load halaman | Angka statistik tampil statis ("13,000 ATTENDEES", "6,000+ FOUNDERS", dst.); tidak ada counter animasi yang teramati | tidak tercatat | X |
| 20 | Carousel / slider | Otomatis / klik | Tidak ada carousel yang teramati di halaman mana pun yang dibuka | tidak tercatat | X |
| 21 | Gerakan kursor kustom | Gerakan mouse | Tidak ada gerakan kursor kustom yang teramati | tidak tercatat | X |
| 22 | Pop-up / modal lain saat load (selain banner Cookiebot) | Load halaman | Tidak ada pop-up atau modal lain yang muncul di halaman mana pun yang dibuka | tidak tercatat | X |

Documented: 5 movement(s). Not observed: 17 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://orbitdesk71.example — dicek terminal 27 Nov 2026, homepage 361.213 byte, CSS 2 file, total 290.544 karakter.
- Font: Knockout (family utama) — `Knockout 31/32/52/67` di CSS, fallback Arial, sans-serif; H1 hero `.heading-style-h1.new-hero` = "Knockout 52", 36px, weight 400; `.heading-style-h1` umum = Knockout, 5rem (80px), weight 600, uppercase, line-height 1.2; tidak ada file woff2 di HTML mentah (font dimuat via Webflow).
- Warna token: latar `#fafafa`; teks `#18181a` / `#18181ab3` / `#18181acc`; hijau aksen `#75fe72`; abu `#c0c0c8`, `#8a8a8d`; putih `#fff`.
- Prompt box / elemen utama: tidak ada prompt box. Elemen utama: marquee logo partner (`#partners-marquee`, `animation:marquee-scroll var(--marquee-duration, 30s) linear infinite`, `data-marquee-gap="24px"`, `data-marquee-speed="30s"/"60s"/"70s"`); accordion FAQ inline (`transition:height .35s ease`, `transition:grid-template-rows 0.4s ease`); countdown (`data-target="2026-11-18T09:00:00+02:00"`, digerakkan JS `bannercountdown-1.2.0.js`); Swiper 11 dimuat (77 referensi class `swiper` di HTML).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Marquee logo partner (marquee-scroll) | 30s (default) / 60s / 70s per strip | linear, infinite | homepage.html (inline `<style>` + `data-marquee-speed`) |
  | Accordion FAQ (height) | 0.35s | ease | homepage.html (inline `<style>`) |
  | Accordion FAQ (grid-template-rows) | 0.4s | ease | homepage.html (inline `<style>`) |
  | Transisi umum | 0.2s / 0.3s | ease (all) | slush-webflow.css |
  | Transisi umum (background/color/border) | 0.4s | cubic-bezier(.19, 1, .22, 1) | slush-webflow.css |
  | Transisi panjang (all) | 0.5s | cubic-bezier(.455, .03, .515, .955) | slush-webflow.css |
  | Transisi panjang (all) | 0.6s | cubic-bezier(.175, .885, .32, 1.275) | slush-webflow.css |
  | Transisi panjang (all) | 1s | cubic-bezier(.19, 1, .22, 1) | slush-webflow.css |
  | Opacity | 0.2s–0.3s | (easing tidak tercatat) | slush-webflow.css |
  | Warna / filter | 0.5s | ease-in-out | slush-webflow.css |
  | Swiper preloader spin (swiper-preloader-spin) | 1s | linear, infinite | swiper-bundle.min.css |
  | Spin | 0.8s | linear, infinite | slush-webflow.css |
- Layout & mobile: breakpoint `max-width:991px`, `767px`, `479px`; container `.container-large` `max-width:80rem` (1280px); `.padding-global` padding kiri/kanan 5rem; H1 hero 36px (Knockout 52); radius hampir tidak dipakai (hanya 50% 1×); 40 elemen `data-w-id` (interaksi Webflow — durasi di JS, bukan CSS).
- Yang BELUM TERAMATI: durasi video hero dan video kedua (tidak ada animasi video di CSS); durasi kartu speaker masonry (tidak ada animasi di CSS); durasi munculnya banner Cookiebot (Cookiebot pihak ketiga — tidak ada di CSS situs); durasi hitung countdown (digerakkan JS, angka di HTML mentah "--"); durasi buka/tutup dropdown header (tidak ada transisi dropdown khusus di CSS); durasi efek scroll-triggered (GSAP ScrollTrigger — durasi di JS, bukan CSS); durasi carousel (Swiper 11 dimuat dan 77 referensi class di HTML, tapi tidak ada durasi slide di CSS — kecepatan slide Swiper default 300ms adalah default library, bukan nilai situs, jadi tidak dipakai); durasi filter/pagination (tidak ada di CSS).

## 9. Flows

- Buy a ticket: click "Buy tickets" → https://orbitdesk71.example → FAILED to load at observation (ERR_NAME_NOT_RESOLVED, confirmed on reload). The purchase flow could not be verified.
- Newsletter: enter "Enter your email" → pick "Who are you?" (Startup / Investor / Media / Other) → click "Sign up" — not filled in at observation, result not recorded.
- Contact: no contact form; contact is by email only (see §7.16).
- Cookies: banner appears → toggles Preferences/Statistics/Marketing → "Allow all" / "Allow selection" / "Deny" — not clicked at observation.

## 10. Responsive

- Desktop only was observed (viewport 1919×998). Mobile/tablet layout is NOT VERIFIED — not recorded, do not guess.

## 11. What Does NOT Exist

- No separate pricing page (pricing is only a homepage section).
- No loader/preloader.
- No contact form on any page.
- No copyright/© line visible in the footer.
- No rotating words, carousel, animated counter, scroll-triggered effect, measured hover effect, or custom cursor was observed.
- No pop-up/modal other than the Cookiebot banner.
- No salary on the careers page.

## 12. Not Yet Certain

- The ticket subdomain https://orbitdesk71.example failed DNS at observation (ERR_NAME_NOT_RESOLVED, confirmed on reload) — no ticket price could be verified on the subdomain itself; prices in the replica come only from the homepage section.
- The About timeline figure "€20M" (2024 entry) was only partially readable — NOT recorded as verified.
- FAQ accordion answers and "Expand+" items (not clicked).
- Content behind Platform sign-in ("Log in", "My Agenda", "Meetings", "Messages").
- The "Play OrbitDesk 71 100 video" button and both homepage videos beyond the recorded totals (not played); the exact duration of any video is not recorded (the hero showed "0:00" on first load, the second video showed a total of "0:49").
- Newsletter sign-up (not filled in).
- Footer destinations "Photos" and "Code of conduct"; individual speaker/startup profile pages and speaker "Next Page"; audience pages Side Events, Guide to Helsinki, Meetings, Afterparty, Spinouts, Investors, LPs, Partners, Media, Volunteers; /faq, /slushtainability, and the Impact Report PDF (linked but not opened).
- The exact duration of any animation, video, or loader is not recorded.
- Mobile/tablet layout is not verified.
- Some images were reported as failed/pending in the browser's image check (logos and some speaker/newsroom photos appeared as grey placeholders in screenshots) — this is a rendering observation from that session, not a claim about the site in general.

## Build Output

Build the site as static HTML + external CSS + external JS (no large inline scripts): `index.html` (homepage), `about-us.html`, `newsroom.html`, `event-info.html`, `speakers.html`, `slush100.html`, `slush365.html`, `stage-program.html`, `not-found.html`, plus `style.css` and `script.js`. All videos are labelled panels (no `<video>` element). No preview images.
