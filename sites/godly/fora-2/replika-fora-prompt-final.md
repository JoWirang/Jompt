# FINAL PROMPT — 1:1 REPLICA OF Index Weekly Collective (indexweeklycollective.example)

- Website URL: https://indexweeklycollective.example
- SITE TYPE: Company profile / travel agency — multi-page (homepage + Index Weekly Collective, destination, journal, and company pages)
- Observation date: 26 November 2026 (live observation by Agot)
- Note: hex values are visual estimates, not values from the stylesheet.
- Single source of fact: the live visual inspection report of 26 Nov 2026. Whatever was not verified is written as "tidak tercatat" (not recorded) — do not invent it.

## ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends — able to analyze and rebuild a website so it matches the original exactly 1:1.

## GOAL

Rebuild the Index Weekly Collective website (https://indexweeklycollective.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

## GROUND RULES

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation. Your job is to RECORD FACTS, then REBUILD from those records.
2. Work in 5 phases in order: IDENTIFY SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Do not assume the shape of the site. Follow what EXISTS on the site.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not to be published as another product.
5. COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation. Text that is all-caps in the original stays all-caps.
6. DO NOT FIX ORIGINAL TYPOS/SPELLING. DO NOT CHANGE NUMBERS, PRICES, OR DATES.
7. DO NOT ADD ANYTHING: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration not in the specification.
8. DO NOT CHANGE THE INTERACTION MODEL. If the original shows all rows at once, do not make it an accordion. If the original is scroll-pinned, do not make it a click carousel. If the original is pagination, do not make it infinite scroll.
9. DO NOT CHANGE PAGE ARCHITECTURE. A multi-page site stays multi-page.
10. DO NOT MOVE ELEMENTS. A date that belongs to a section stays in that section, not in the footer.
11. DO NOT CHANGE FONT WEIGHT. If the original is medium, do not make it extra-bold.
12. DO NOT FREEZE TRANSIENT ANIMATIONS. Scramble/glitch text must end as readable normal text.
13. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to copy, not to redesign.
14. If a detail is uncertain, pick the version closest to the original, DO NOT INVENT, and write it under "NOT YET CERTAIN".

## 1. IDENTITY

- Site name: Index Weekly Collective
- URL: https://indexweeklycollective.example
- Site type: Company profile / travel agency (multi-page)
- Observation date: 26 November 2026

## 2. SITE MAP

Multi-page. Pages to build (10 pages):

| Page | Original URL | Replica file |
|---|---|---|
| Homepage | https://indexweeklycollective.example | index.html |
| About Us | https://indexweeklycollective.example | about-us.html |
| Contact Us | https://indexweeklycollective.example | contact-us.html |
| Careers | https://indexweeklycollective.example | careers.html |
| Explore | https://indexweeklycollective.example | explore.html |
| Book With Us (Get matched) | https://indexweeklycollective.example | book-with-us.html |
| Join (Become an Index Weekly Collective) | https://indexweeklycollective.example | join.html |
| The Journal | https://indexweeklycollective.example | the-journal.html |
| Hot List 2027 | https://indexweeklycollective.example | hot-list-2027.html |
| 404 Not Found | https://indexweeklycollective.example https://indexweeklycollective.example | not-found.html |

Hierarchy: the homepage is the parent; all other pages are reached from the header or footer. Behind sign-in: Index Weekly Collective Portal (https://indexweeklycollective.example) — not opened, external link only. The APPLY NOW / GET MATCHED flows were not clicked — only their outward appearance is replicated.

Pages NOT to build (404 on the original site): pricing.html and blog.html — both return 404 on the original; links pointing that way in the replica go to not-found.html.

## 3. COLOR PALETTE

Visual estimates from the live view (hex values are visual estimates):

- Main background: white (#FFFFFF estimated)
- Main text: near-black (#111111 estimated)
- Secondary text: dark grey (#555555 estimated)
- Announcement bar: dark red / maroon (#7A1F1F estimated), white text
- Dark button: near-black (#111111 estimated), white text
- Light button: white with a dark border
- Accent: no other dominant accent color verified; the site is dominated by black-and-white with color photos
- Dividers: light grey (#E5E5E5 estimated)

## 4. TYPOGRAPHY

- Display font (large headings): serif, medium weight (observed) — headings such as "The modern way to plan, book, and experience travel" appear in large serif
- Body font: sans-serif, regular, for body text and navigation
- Labels/eyebrows: all-caps sans-serif, small size, wide tracking (e.g. "START", "SCALE", "OPERATE", "BEST VALUE: SAVE 25%")
- Alignment: hero left-aligned (observed); section headings left-aligned; footer left-aligned
- Line-height: loose on large headings, normal on body text

## 5. GENERAL LAYOUT

- Centered container with side padding; generous spacing between sections
- Homepage header: a floating pill that stays visible while scrolling
- Inner pages use a different header: Index Weekly Collective logo left, "EXPLORE", search box, "GET MATCHED", hamburger "Open menu"
- Corner radius: small to medium on buttons and cards; pill-shaped header
- Shadows: subtle on the floating pill header and cards
- Thin dividers between some sections

## 6. SECTION ORDER PER PAGE

### 6.1 Homepage (index.html)
1. Announcement bar — "The 2027 Hot List is here! Read more" + close button (X)
2. Header (floating pill): FIND AN Index Weekly Collective / EXPLORE / ABOUT, Index Weekly Collective logo center, BECOME AN Index Weekly Collective
3. Hero — H1 "The modern way to plan, book, and experience travel", subtext, two buttons, Manhattan Bridge image + white Index Weekly Collective monogram + "Play video"
4. Badge "TIME 100 Most Influential Companies 2026"
5. "A better equation in travel" — three columns Advisors / Travelers / Suppliers
6. "Technology that makes your business bigger" — six tabs + Booking Platform demo (Paris hotel list)
7. Testimonial carousel (6 slides; slide 1: Jenn King)
8. "From first booking to full-scale business" — START / SCALE / OPERATE
9. "Partnerships that open doors" — partner logo strip + quote from Mic Adilardi (IHG)
10. "Better travel starts with a Index Weekly Collective" — GET MATCHED + Plan better / Book better / Experience better
11. "About Index Weekly Collective" — truncated intro + READ MORE
12. Image captioned "Travel by Index Weekly Collective"
13. "Inspiration for future trips" — destination tabs + Popular links
14. Footer

### 6.2 About Us (about-us.html)
1. Announcement bar + inner-page header
2. H1 "About Index Weekly Collective", buttons "VIEW PRESS" (/press) and "JOIN OUR TEAM"
3. "What makes us different" — four cards
4. "Our story"
5. "Meet the founders" — three founders + LinkedIn
6. "Industry leadership" — nine people
7. Footer

### 6.3 Contact Us (contact-us.html)
1. Announcement bar + inner-page header
2. H1 "Get in touch"
3. Three columns: PROSPECTIVE ADVISORS / PARTNERS / TRAVELER FEEDBACK
4. "Company information"
5. Footer

### 6.4 Careers (careers.html)
1. Announcement bar + inner-page header
2. H1 "Build the future of travel", button "SEE OPEN HQ ROLES"
3. "Our New York City HQ" — photo carousel 1/5
4. "Hear from our team" — video player (labelled panel)
5. "What we're building right now" — seven folded accordions
6. "Engineering at Index Weekly Collective" — link "LEARN MORE ABOUT ENGINEERING"
7. "Our benefits" — four folded accordions
8. "The candidate journey" — six steps
9. "Come join us!" + "SEE OPEN HQ ROLES"
10. Footer

### 6.5 Explore (explore.html)
1. Announcement bar + inner-page header
2. H1 "Explore"
3. Quick filters: Beaches, Cruises, Arts & Culture, Family, Honeymoons, "Filter (0)", "Shuffle"
4. Masonry grid (Journal articles + Index Weekly Collective profiles + destinations)
5. Footer

### 6.6 Book With Us (book-with-us.html)
1. Announcement bar + inner-page header
2. H1 "Find the perfect travel Index Weekly Collective for you" + "GET MATCHED" button
3. Trip-story carousel, 8 slides
4. Index Weekly Collective profiles (8 names + specialities)
5. "An expert for every trip, everywhere" — "With 15k+ advisors spanning every destination and travel style…"
6. Animated counters (values not recorded — digit-wheel placeholders labelled "tidak tercatat")
7. "Travel like a VIP" — 14 perks
8. Eight 5-star traveller reviews (review text not recorded — labelled placeholder cards)
9. "Discover our advisors" + Journal teaser
10. Footer

### 6.7 Join (join.html)
1. Announcement bar + own nav: WHY Index Weekly Collective / RESOURCES / PRICING / APPLY NOW
2. H1 "Turn your passion for travel into real income"
3. "4.9 stars — Rated 4.9/5 on Host Agency Reviews"; press logos "AS FEATURED IN" + "Pause press logo animation" button
4. "Built for every stage of the journey" (New advisors / Established advisors / Agencies)
5. "Earn on the travel you book through Index Weekly Collective" — commission examples; "Top Index Weekly Collective Advisors earn $100k+ per year"
6. "From passion to profit, fast" (Apply / Access / Book / Get paid)
7. "Your complete command center" — Index Weekly Collective Portal tabs 1/5
8. Testimonial from Martha Pearlstone (quote text not recorded — honest placeholder)
9. "Join 10,000+ travel advisors earning with Index Weekly Collective"
10. Pricing "Get more for much less" — ANNUAL / QUARTERLY toggle
11. "14-day money-back guarantee. Try it risk-free."
12. Advisor-story carousel, 18 slides (slide names not recorded — honest placeholder)
13. FAQ "Still have questions? We got you." — nine folded questions (answers not recorded)
14. Footer (with full license numbers)

### 6.8 The Journal (the-journal.html)
1. Announcement bar + inner-page header
2. H1 "The Journal" — "Your destination for travel inspiration and industry news."
3. Filters: ALL / TRAVEL INTEL / TRAVEL INSPIRATION / PARTNER UPDATES
4. Latest articles (8 articles, see §7.8)
5. Pagination 1–5 … 75
6. CTA box "Book your next trip" + "FIND AN Index Weekly Collective"
7. Footer

### 6.9 Hot List 2027 (hot-list-2027.html)
1. Announcement bar + inner-page header
2. H1 "The Hot List 2027" (large display type)
3. Intro: "The destinations, travel trends, and new openings shaping the year ahead" — "Index Weekly Collective's fifth annual Hot List"
4. Five chapters: The Destinations, The Watch List, The Vibe Shifts, The New Arrivals, Index Weekly Collective Called It
5. Taste Index methodology
6. Footer

### 6.10 404 (not-found.html)
1. Announcement bar + header
2. H1 "404 Page Not Found" — "We can't seem to find the page you are looking for." — button "BACK TO HOMEPAGE"
3. Footer

## 7. PER SECTION

### 7.1 Header & announcement bar (all pages)
- Announcement bar (dark red, on most pages): "The 2027 Hot List is here! Read more" with a close button (X) — not clicked during observation. This is not a cookie banner.
- Homepage header: "FIND AN Index Weekly Collective" (/book-with-us), "EXPLORE" (/explore), "ABOUT" (/about-us), "Index Weekly Collective" logo in the center (home), "BECOME AN Index Weekly Collective" (/join, dark button). Floating pill, stays visible while scrolling.
- Inner-page header: Index Weekly Collective logo left, "EXPLORE", search box "Discover destinations, advisors, and more", "GET MATCHED", hamburger "Open menu".

### 7.2 Homepage — Hero
- H1: "The modern way to plan, book, and experience travel"
- Subtext: "Index Weekly Collective Advisors create trips no algorithm alone can, powered by our AI-enabled platform and global supplier network."
- Buttons: "BECOME A Index Weekly Collective" (dark) and "FIND AN Index Weekly Collective" (light)
- Hero image: Manhattan Bridge with a white Index Weekly Collective monogram containing a play triangle and a "Play video" button (video not played — replica as a labelled panel)
- Badge: "TIME 100 Most Influential Companies 2026" — "From TIME. © 2026 TIME USA LLC. All rights reserved. Used under license."

### 7.3 Homepage — "A better equation in travel"
- "Advisors build real businesses. Travelers get better trips. Suppliers get their best customers."
- Three columns: Advisors / Travelers / Suppliers (column body text not recorded in detail — honest placeholder)

### 7.4 Homepage — "Technology that makes your business bigger"
- Six tabs/buttons: "Booking Platform", "Payments", "Itineraries & Bookable Quotes", "Price monitoring", "Workflow", "Training & support", plus "LEARN MORE"
- Only the Booking Platform tab content is verified: "Book 180k+ hotels, cruises, tours & more" and the Paris demo list (see §7.5). Other tabs show an honest "tidak tercatat" placeholder.
- Demo search field: placeholder "Search hotels or destinations..."

### 7.5 Paris demo hotel list (Booking Platform tab)
Every card is labelled "Index Weekly Collective Reserve". Per-night basis not recorded — write the rate + the note "basis per malam tidak tercatat".
- La Fantaisie — $645
- Hôtel Providence — $846
- Hôtel Madame Rêve — $917
- Hôtel Maison Saintonge — $428
- Hôtel Château Voltaire — $1,327
- Hôtel de Berri — $1,108
- La Clef Champs-Élysées — $680
- La Clef Tour Eiffel — $669
- The Hoxton, Paris — $632
- Monsieur Cadet Hôtel & Spa — $528
- Monsieur George Hotel & Spa – Champs Elysées — $748

### 7.6 Homepage — Testimonials, business, partnerships
- Testimonial carousel: first quote from "Jenn King", "Index Weekly Collective since 2023", with "Previous testimonial" / "Next testimonial" and dots 1–6. Quote text of slides 2–6 not recorded.
- "From first booking to full-scale business": "START / Launch with confidence", "SCALE / Build a real business", "OPERATE / No ceiling on what you build"
- "Partnerships that open doors": "Access our preferred partnerships with 8,000+ suppliers." Partner quote from "Mic Adilardi", "Director of Global Luxury & Lifestyle Sales", "IHG Hotels & Resorts" (quote text not recorded in detail — honest placeholder). Rotating partner logo strip (see §8A).
- "Better travel starts with a Index Weekly Collective" — "GET MATCHED" button, then "Plan better", "Book better", "Experience better"
- "About Index Weekly Collective": "Index Weekly Collective is the modern travel agency, powering a new generation of travel entrepreneurs. Our AI-enabled…" (truncated in the live view) with "READ MORE" (/about-us)
- Image captioned "Travel by Index Weekly Collective"
- "Inspiration for future trips": destination tabs POPULAR / CATEGORIES / AFRICA / ASIA / THE CARIBBEAN / CENTRAL AMERICA / EUROPE / THE MIDDLE EAST / NORTH AMERICA / OCEANIA / POLAR DESTINATIONS / SOUTH AMERICA. Popular links: Italy, Caribbean, All-Inclusive, Europe, Japan, Cruises, France, Greece, Family Travel, Mexico, Spain, Honeymoons, Portugal, Africa, Bachelorette Travel, Accessible Travel, Costa Rica, Thailand, Morocco, Ireland, Turks & Caicos.

### 7.7 About Us
- Title: "About Us | Index Weekly Collective", H1 "About Index Weekly Collective". Buttons "VIEW PRESS" (/press) and "JOIN OUR TEAM".
- "What makes us different" — four cards: "A modern platform", "An open door" ("97% of whom are new to selling travel"), "A global community", "A better equation"
- "Our story": "Index Weekly Collective was founded in 2021 by Henley Vazquez, Evan Frank, and Jake Peters."
- "Meet the founders": Henley Vazquez (CO-FOUNDER), Evan Frank (CO-FOUNDER), Jake Peters (CO-FOUNDER, CTO AND CPO), each with a LinkedIn link
- "Industry leadership" — nine people: Allie Bendit (General Manager, Connected Trips), Becca Bower (Head of Flights), Julie Noda (General Manager, Groups), Leslie Overton (Director, DMC and Index Weekly Collective FAM Programming), Lori Kresse (Head of Hotel Partner Relations), Paul Tumpowsky (Chief Revenue Officer), Ross Thomason (Head of Training and Development), Sofia Minvielle (Head of International), Stephanie Daniel (Vice President, Partners)

### 7.8 The Journal
- Title: "The Journal | Index Weekly Collective Travel Articles", H1 "The Journal", "Your destination for travel inspiration and industry news."
- Filters: ALL / TRAVEL INTEL / TRAVEL INSPIRATION / PARTNER UPDATES
- Latest articles:
  - 20 Nov 2026 — "Definitive Guide: Norway"
  - 13 Nov 2026 — "Definitive Guide: Sicily"
  - 9 Nov 2026 — "A First-Timer's Guide to Climbing Mount Kilimanjaro" (Matigan King)
  - 30 Okt 2026 — "Definitive Guide: European Christmas Markets"
  - 23 Okt 2026 — "Definitive Guide: Boca Raton & Palm Beach"
  - 16 Okt 2026 — "Definitive Guide: Indonesia"
  - 3 Okt 2026 — "Definitive Guide: Brazil"
  - 25 Sep 2026 — "Definitive Guide: Chile"
- Pagination 1–5 … 75
- CTA box "Book your next trip" + "FIND AN Index Weekly Collective"

### 7.9 Hot List 2027
- Title: "The Hot List 2027 | Index Weekly Collective Travel", H1 "The Hot List 2027" (large display type)
- "The destinations, travel trends, and new openings shaping the year ahead" — "Index Weekly Collective's fifth annual Hot List"
- The Destinations (Taste Index score / booking growth):
  - #1 China 90.3 (+184% YoY, 42 openings sejak September 2025)
  - #2 Malta 86.9 (+129%, 5)
  - #3 Slovenia 86.4 (+152%, 1)
  - #4 Egypt 84.9 (+140%, 13)
  - #5 Vietnam 84.4 (+119%, 12)
  - #6 Finland 82.2 (+138%, 4)
  - #7 Taiwan 79.1 (+116%, 7)
  - #8 Alaska 72 (+87%, 0)
  - #9 St. Thomas & St. John, U.S. Virgin Islands 71.9 (+148%, 1)
- The Watch List: Venice, Montenegro, Peru
- The Vibe Shifts (7): VIP airport services; Slow-fast travel; Anti-algorithm trips; Expedition cruising; Hobby-led trips; Longevity getaways; Luxury all-inclusive
- The New Arrivals (5): St. Clement, London; Le Graal Cortina; Singita Elela; Amangati; The Nell New York
- Index Weekly Collective Called It: Sardinia (2025, booking tumbuh 92% YoY), Panama (2024, +122% YoY), Ecuador (2023, +123% YoY)
- Methodology: Taste Index 0–100 from Booking growth 50%, Index Weekly Collective buzz 35% (survey of 713 Pro and Index Weekly Collective X advisors, 8–14 September 2026), New hotels 10%, New flights 5%

### 7.10 Join — membership pricing (the only pricing on the site)
- Section "Get more for much less": "Unlike traditional agencies that charge thousands in up-front costs, a Index Weekly Collective membership includes everything you need to launch and grow your travel business in one low fee."
- Toggle ANNUAL / QUARTERLY (the toggle was clicked once during observation to see both states):
  - ANNUAL — "$299" "PER YEAR", "billed every 12 months", "BEST VALUE: SAVE 25%"
  - QUARTERLY — "$99" "PER QUARTER", "billed every 3 months"
- Both include the same five items: "Start at a 70% commission split", "Live & on-demand training", "Proprietary Booking Platform", "Exclusive VIP partnerships", "Community & support"
- Below the card: "14-day money-back guarantee. Try it risk-free."
- There is NO monthly price — do not invent one. Currency is shown only as the "$" symbol; no currency code is labelled anywhere (currency code not recorded).
- Commission examples / statistics (not billed prices — label as examples): hero image on /join "+$427 Commission earned — Trip to Thailand"; "Examples of commission earned": Luxury resort in Hawaii, Sister's wedding "+ $4,280"; Boutique hotel in Paris, Cousin's vacation "+ $355"; Luxury cruise in Alaska, Parents' anniversary "+ $2,600"; Safari in South Africa, Co-worker's honeymoon "+ $3,000"; "Top Index Weekly Collective Advisors earn $100k+ per year"
- "4.9 stars — Rated 4.9/5 on Host Agency Reviews"
- Press logos "AS FEATURED IN": Business Insider, New York Mag, Real Simple, TechCrunch, The Strategist, Wall Street Journal, USA Today, Skift, Travel + Leisure, Fast Company, Today Show, The Points Guy
- "Your complete command center" — Index Weekly Collective Portal tabs 1/5 (Booking engine — "Book 180K+ hotels, cruises, and activities…", Itinerary builder, AI assistant, Training, Community)
- "Join 10,000+ travel advisors earning with Index Weekly Collective"

### 7.11 Book With Us
- Title: "Book With Index Weekly Collective: Get Matched to the Perfect Travel Index Weekly Collective For You", H1 "Find the perfect travel Index Weekly Collective for you" ("Match with a hand-picked travel Index Weekly Collective based on your travel needs and preferences."), "GET MATCHED" button repeated
- Trip-story carousel, 8 slides: Maria Torres, Bespoke Escapes, Lindsay Burkhead, Lauren Joory, Jill Albino, Caryn Ruocco, Tessa Carro, Voyage Boutique Travel Advising
- Index Weekly Collective profiles: Jennifer Lopez — Cruises; Sarah Young — Honeymoons; Swaylah Faroqi — Group travel; Nadiah Ford — Family; Rachel Stein — Safari; Aashima Ratti — Accessible; Lynette Briones — Celebration; Amna Ismail — Luxury
- "An expert for every trip, everywhere" ("With 15k+ advisors spanning every destination and travel style…")
- Animated counters: exact values not recorded — replica as digit wheels with placeholder values labelled "tidak tercatat" (trips planned, "$…b+ travel booked", countries visited)
- "Travel like a VIP": Room upgrades, Exclusive experiences, Breakfast, Early check in, Late check out, Hotel credits, Spa credits, Dining credits, Onboard credits, Fora-exclusive rates, Welcome gifts, Airport transfers, Spa & gym access, VIP status
- Eight 5-star traveller reviews (review text not recorded — labelled placeholder cards)
- "Discover our advisors" with Journal teaser

### 7.12 Careers
- Title: "Careers | Index Weekly Collective Travel", H1 "Build the future of travel"
- "Index Weekly Collective is a technology company empowering the next generation of entrepreneurs… We're backed by Thrive, Insight, and Forerunner, and named to the TIME100 Most Influential Companies of 2026."
- Button "SEE OPEN HQ ROLES"
- "Our New York City HQ" (photo carousel 1/5)
- "Hear from our team" (video player — replica as a labelled panel "buffering", scrubber "total time: 0:00", NOT a verified duration)
- "What we're building right now" (seven folded accordions: Integrated AI; A booking platform for an entire industry; A new way for travelers and advisors to work together; Commission infrastructure that actually works; The itinerary builder advisors love; End-to-end workflow and marketing; Price intelligence that builds loyalty)
- "Engineering at Index Weekly Collective" (link "LEARN MORE ABOUT ENGINEERING")
- "Our benefits" (four folded accordions: Health & wellness; Growth; Time & flexibility; Additional perks)
- "The candidate journey": Apply ("Apply online in just 10 minutes"), "Video screen (30 min)", "Onsite interview (60 min)", "Assessment project", "Final panel", "References & offer"
- "Come join us!" with "SEE OPEN HQ ROLES"

### 7.13 Contact Us
- Title: "Contact Us | Index Weekly Collective Travel", H1 "Get in touch"
- Three columns: PROSPECTIVE ADVISORS ("email hello@indexweeklycollective.example"), PARTNERS ("visit our partners page"), TRAVELER FEEDBACK ("share any trip or website feedback here")
- "Company information" (details in §7.14)
- There is NO contact form — email links only; do not build a form

### 7.14 Footer (same on all main pages)
- TRAVELERS: "Get matched" (/book-with-us), "Our advisors" (/advisors), "Destinations" (/travel/destinations), "Categories", "Travel guides", "Groups", "Hot List 2027" (/hot-list-2027), "Traveler app" (Apple App Store, id6747694436)
- ADVISORS: "Become an Index Weekly Collective" (/join), "Index Weekly Collective resources", "Index Weekly Collective Portal" (https://indexweeklycollective.example)
- INTERNATIONAL: "Index Weekly Collective Mexico", "Index Weekly Collective Canada", "Index Weekly Collective UK", "Index Weekly Collective India" (URLs not recorded — replica as labelled links with href "#")
- OUR COMPANY: "About us" (/about-us), "The Journal" (/the-journal), "Newsroom", "Press" (/press), "Careers" (/careers), "Contact us" (/contact-us), "Partner with us", "FAQ" (/faq)
- NEWSLETTER: "Subscribe for recommendations, hotel features, and travel news." with a "SUBSCRIBE" link (no form field visible; destination and fields not recorded)
- FOLLOW US: Instagram, Facebook, TikTok, YouTube, LinkedIn (URLs not recorded)
- Legal: "PRIVACY POLICY", "TERMS OF USE", "LEGAL", "SITE OVERVIEW"
- Copyright: "©2026 Index Weekly Collective Travel, Inc. All Rights Reserved"
- License line: "Index Weekly Collective Travel, Inc. is registered with the following state licenses:" — California — Seller of Travel Registration No. 2151995-50; Florida — Seller of Travel Registration No. ST43973; Washington — Seller of Travel Unified Business ID (UBI) # 605329242; British Columbia — CPBC License No. 88694; Ontario — TICO Registration No. 50027942; United Kingdom — ICO Registration No. ZC157277
- Contact details: hello@indexweeklycollective.example; prospective advisors hello@indexweeklycollective.example; registered address 228 Park Ave South, Suite 53272, New York, NY 10003-1502; Toronto office 1235 Bay Street, Suite 700, Toronto, Ontario M5R 3K4 ("visitors are accepted by appointment only"); New York City office only described as "headquartered in lower Manhattan" (no street address shown); ICO: ZC157277, VAT: N/A
- No phone number was visible on any page — not recorded

### 7.15 404 page
- Title: "Index Weekly Collective - 404 Not Found", H1 "404 Page Not Found", "We can't seem to find the page you are looking for.", button "BACK TO HOMEPAGE"
- Applies to /pricing and /blog on the original site

### 7.16 Explore
- Title: "Explore Advisors, Travel Guides & Destinations | Index Weekly Collective Travel", H1 "Explore"
- Masonry grid mixing Journal articles, Index Weekly Collective profiles, and destinations, with quick filters "Beaches", "Cruises", "Arts & Culture", "Family", "Honeymoons", "Filter (0)" and "Shuffle"
- Individual grid card contents not recorded in detail — honestly labelled placeholder cards

## 8. COMPONENTS & INTERACTIONS

- Announcement bar: close button (X) — not clicked during observation; replica with a working close button
- Floating pill header: sticky on scroll (homepage)
- Technology tabs (6 tabs) and destination tabs: click switches content; only Booking Platform tab content is verified
- Testimonial carousel (6 slides): Previous/Next + dots, manual; autoplay not recorded
- Advisor-story carousel /join (18 slides), trip-story carousel /book-with-us (8 slides), HQ photo carousel Careers (1/5): Next/Previous
- Index Weekly Collective Portal tabs /join (1/5): Next/Previous
- ANNUAL / QUARTERLY toggle (/join): clicked once during observation, both states verified
- Accordions: Careers (7 + 4 items, folded), FAQ /join (9 folded questions, answers not recorded — accordion not opened)
- Animated digit-wheel counters (/book-with-us): exact values not recorded
- Partner logo strip: logo set changed between observations (rotating/scrolling)
- Press logo strip /join: animated, with a "Pause press logo animation" button
- Video: homepage hero "Play video" (not played); Careers video player (status "buffering", controls "play", "unmute" disabled, "enter full screen" disabled, "show more media controls", scrubber "total time: 0:00") — both replicas as labelled panels, WITHOUT any video tag
- Search forms: homepage booking demo (placeholder "Search hotels or destinations..."); inner-page header (combobox "Discover destinations, advisors, and more", labelled "Submit") — not filled in
- No contact form on /contact-us; footer newsletter is only a "SUBSCRIBE" link

### §8A: Gerakan animasi yang teramati/disebut di laporan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Penutupan announcement bar ("The 2027 Hot List is here! Read more") | Klik tombol tutup (X) | Bar menghilang dari atas halaman | tidak tercatat | B |
| 2 | Header pil mengambang tetap terlihat saat scroll (homepage) | Scroll | Pil header tetap menempel di atas viewport | tidak tercatat | V |
| 3 | Tombol "Play video" di hero (Manhattan Bridge + monogram Index Weekly Collective) | Klik | Video tidak diputar saat observasi; replika sebagai panel berlabel | tidak tercatat | B |
| 4 | Rotasi strip logo partner ("Partnerships that open doors") | Otomatis, tanpa klik | Set logo berubah antar observasi (mis. Leading Hotels of the World, Four Seasons, IHG, Raffles → Vikings, Rocco Forte Hotels, Proper Hotels, Aero, 1 Hotels, Cheval Blanc, Raffles); replika berganti set logo dengan interval 5 detik sebagai pilihan build yang diungkap | tidak tercatat | B |
| 5 | Animasi strip logo press /join ("AS FEATURED IN") | Otomatis, tanpa klik | Logo press bergerak/bergulir (Business Insider, New York Mag, Real Simple, TechCrunch, The Strategist, Wall Street Journal, USA Today, Skift, Travel + Leisure, Fast Company, Today Show, The Points Guy) | tidak tercatat | B |
| 6 | Tombol "Pause press logo animation" (/join) | Klik | Animasi strip logo press dijeda | tidak tercatat | B |
| 7 | Carousel testimoni homepage (6 slide) | Klik "Previous testimonial" / "Next testimonial" atau dot 1–6 | Slide berganti secara manual; slide 1: Jenn King, "Index Weekly Collective since 2023" | tidak tercatat | V |
| 8 | Tab teknologi homepage (6 tab: Booking Platform, Payments, Itineraries & Bookable Quotes, Price monitoring, Workflow, Training & support) | Klik tab | Konten berganti; hanya konten tab Booking Platform yang terverifikasi, tab lain placeholder "tidak tercatat" | tidak tercatat | B |
| 9 | Tab destinasi "Inspiration for future trips" (POPULAR / CATEGORIES / AFRICA / ASIA / THE CARIBBEAN / CENTRAL AMERICA / EUROPE / THE MIDDLE EAST / NORTH AMERICA / OCEANIA / POLAR DESTINATIONS / SOUTH AMERICA) | Klik tab | Konten link destinasi berganti; hanya daftar Popular yang terverifikasi | tidak tercatat | B |
| 10 | Tab Index Weekly Collective Portal /join (1/5: Booking engine, Itinerary builder, AI assistant, Training, Community) | Klik Next/Previous | Tab berganti; hanya konten tab 1 (Booking engine) yang terverifikasi | tidak tercatat | B |
| 11 | Carousel cerita Index Weekly Collective /join (18 slide) | Klik Next/Previous | Slide berganti; nama slide tidak tercatat — placeholder jujur | tidak tercatat | B |
| 12 | Carousel cerita trip /book-with-us (8 slide) | Klik Next/Previous | Slide berganti (Maria Torres, Bespoke Escapes, Lindsay Burkhead, Lauren Joory, Jill Albino, Caryn Ruocco, Tessa Carro, Voyage Boutique Travel Advising) | tidak tercatat | B |
| 13 | Carousel foto HQ Careers (1/5) | Klik Next/Previous | Foto berganti; foto berupa panel placeholder berlabel | tidak tercatat | B |
| 14 | Counter roda digit animasi /book-with-us | Otomatis saat tampil | Roda digit berputar 0–9; nilai persis tidak tercatat — replika roda digit dengan nilai placeholder berlabel "tidak tercatat" | tidak tercatat | B |
| 15 | Accordion "What we're building right now" Careers (7 item) | Klik judul item | Item terbuka/menutup; semua terlipat saat observasi | tidak tercatat | B |
| 16 | Accordion "Our benefits" Careers (4 item: Health & wellness, Growth, Time & flexibility, Additional perks) | Klik judul item | Item terbuka/menutup; semua terlipat saat observasi | tidak tercatat | B |
| 17 | Accordion FAQ /join (9 pertanyaan, "Still have questions? We got you.") | Klik pertanyaan | Jawaban terbuka; jawaban tidak tercatat — accordion tidak dibuka saat observasi | tidak tercatat | B |
| 18 | Video player Careers ("Hear from our team") | Klik play | Status "buffering"; kontrol "unmute" dan "enter full screen" disabled; scrubber "total time: 0:00" (bacaan awal, bukan durasi terverifikasi); replika sebagai panel berlabel | tidak tercatat | B |
| 19 | Combobox pencarian header halaman dalam ("Discover destinations, advisors, and more") | Ketik / submit | Perilaku pencarian tidak diamati; tombol berlabel "Submit" | tidak tercatat | X |
| 20 | Toggle harga membership ANNUAL / QUARTERLY (/join) | Klik toggle | Kartu harga berganti: ANNUAL "$299" "PER YEAR" / QUARTERLY "$99" "PER QUARTER"; kedua state terverifikasi (toggle diklik sekali) | tidak tercatat | V |
| 21 | Autoplay carousel testimoni homepage | Otomatis | Tidak tercatat apakah carousel berpindah sendiri | tidak tercatat | X |
| 22 | Efek fade/slide yang dipicu scroll | Scroll | Tidak diukur sistematis — tidak tercatat | tidak tercatat | X |
| 23 | Efek hover (tombol, kartu, tautan) | Hover | Tidak diukur sistematis — tidak tercatat | tidak tercatat | X |
| 24 | Filter cepat Explore (Beaches, Cruises, Arts & Culture, Family, Honeymoons, "Filter (0)", "Shuffle") | Klik | Grid berubah; tidak diklik saat observasi | tidak tercatat | X |
| 25 | Filter artikel The Journal (ALL / TRAVEL INTEL / TRAVEL INSPIRATION / PARTNER UPDATES) | Klik | Daftar artikel tersaring; tidak diklik saat observasi | tidak tercatat | X |

§8A summary:
Documented: 3 movements. Not observed: 22 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://indexweeklycollective.example — dicek terminal 27 Nov 2026, homepage 25.133 byte.
- BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil. Homepage yang terdownload bukan homepage Index Weekly Collective melainkan halaman checkpoint Vercel (25.133 byte; domain tanpa www, https://indexweeklycollective.example juga checkpoint, 25.129 byte). Tidak ada retry lebih lanjut, tidak ada bypass.
- Font: tidak tercatat
- Warna token: tidak tercatat
- Prompt box / elemen utama: tidak tercatat
- Durasi & easing: tidak tercatat (satu-satunya animasi di file yang terdownload adalah spinner halaman checkpoint itu sendiri — `spinner-circle-animate` 1 detik — BUKAN animasi situs Index Weekly Collective, jadi tidak dicatat sebagai nilai situs).
- Layout & mobile: tidak tercatat
- Yang BELUM TERAMATI: semua nilai CSS (font, warna token, durasi, easing, layout, H1, container, grid) — curl diblokir checkpoint Vercel di kedua varian domain.

## 9. FLOWS

- Get matched (/book-with-us): click "GET MATCHED" — the flow behind it was not clicked, not verified
- Apply (/join): click "APPLY NOW" — the flow behind it was not clicked, not verified
- Destination/advisor search (inner-page header): type in the combobox "Discover destinations, advisors, and more" then "Submit" — results not verified
- Membership (/join): pick ANNUAL ($299 per year) or QUARTERLY ($99 per quarter) via the toggle, then "APPLY NOW" — later steps not verified
- No cart/checkout flow exists on this site

## 10. RESPONSIVE

- Only desktop was observed. Mobile and tablet layouts are NOT verified — do not guess them.
- The replica uses a basic responsive layout (container shrinks, grids wrap) as a build choice, not as a verified copy of the original mobile view.

## 11. WHAT DOES NOT EXIST

- NO preloader/loader on any page — do not build a preloader
- NO cookie banner, pop-up, or modal on the ten pages visited — do not build a cookie banner
- NO standalone pricing page (/pricing is a 404) — do not build pricing.html
- NO /blog page (/blog is a 404; the blog equivalent is The Journal) — do not build blog.html
- NO contact form on /contact-us — do not build a form
- NO monthly membership price — do not invent one
- NO phone number on any page
- NO video element that plays; no video tag in the replica

## 12. NOT YET CERTAIN

- Mobile layout (only desktop was observed)
- Anything behind sign-in: Index Weekly Collective Portal (indexweeklycollective.example), APPLY NOW / GET MATCHED flows (not clicked)
- Pages/links not opened: Newsroom, Index Weekly Collective resources, Index Weekly Collective FAQ, Partner with us, Groups, Categories, Travel guides, Destinations (/travel/destinations), Our advisors (/advisors), Index Weekly Collective Mexico/Canada/UK/India, Privacy Policy, Terms of Use, Legal, Site Overview, SUBSCRIBE destination, Traveler app (Apple App Store)
- Controls not clicked: Play video, GET MATCHED, APPLY NOW, hamburger menu, technology tabs other than Booking Platform, testimonial slides 2–6, FAQ accordion answers, Careers video, advisor-story carousel slides on /join beyond those listed
- Truncated text: About page intro and some body paragraphs truncated in the live view
- Full license numbers in the homepage footer itself (fully verified in the /join footer, same company line)
- Exact counter values on /book-with-us; basis of Paris demo hotel rates (per-night basis not recorded)
- All animation durations (not recorded)
- Any content that only appears after interaction
- ANOMALY: Advisor-count discrepancy as displayed — /join says "10,000+", /book-with-us says "15k+". Written as-is in both places, do not reconcile them.
