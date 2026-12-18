# Draftline Craft — Creative Studio, Horizontal Project Slider (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, airy studio sites with a full-viewport scroll-driven slider, floating pill controls and large light headlines.

## Goal
Build a 1:1 replica of the Draftline Craft site: one full-viewport horizontal project slider on the home page, plus the About and Updates (blog) views, a main menu overlay and a plain 404. Copy text verbatim, keep every number, and add nothing the specification does not list (no extra sections, pages, forms, pop-ups or newsletter).

## Rules
- Build only from the specification below. Copy text verbatim; do not change numbers or dates.
- Video, moving images and 3D become labelled panels with CSS animation. No `<video>` or `<audio>` tag.
- One self-contained `index.html`: inline CSS and JS, no external resources of any kind, generic font stacks.
- No prices, currency symbols or payment figures exist on this site; do not write any.
- Hex values are visual estimates; font names are unknown.
- Support `prefers-reduced-motion`.
- Desktop (1919x998) was the only observed viewport.

---

# Replica Specification

## §1 Identity
- Site: Draftline Craft, URL draftlinecraft.example. A creative studio: one horizontal full-viewport slider (not a stack of sections).
- Page titles: home "Draftline Craft | Branding, motion and digital products"; /about "Draftline Craft | About - Strategy-led brand and design agency"; /blog "Draftline Craft | Updates - Design, systems and studio news"; 404 "Draftline Craft | Strategy-led branding and digital agency. | 404".
- Observed 27 Nov 2026 on desktop. A first visit showed an automatic "Checking the site connection security" interstitial that disappeared by itself.

## §2 Site map
Home (slider of 6 projects), /about and /blog (loaded). /contact redirects to /about. /pricing and /careers are identical plain 404 pages. A cookie banner ("We use cookies to track and enhance your experience." with Reject / Settings / Accept) was left untouched on every tab.

## §3 Palette (visual estimates)
| Colour | Hex | Used for |
|---|---|---|
| White | #FFFFFF | Main background, menu cards |
| Pale grey | #F2F2F2 | Section backgrounds, pills, cards |
| Black | #111111 | Main text, the "MB" tile, the cookie "Accept" button |
| Text grey | #666666 | Secondary text |
| Photo black | #1A1A1A | Dark project slides (labelled panels) |

## §4 Typography
Small plain sans-serif for body and labels. Very large, tight, light headlines for the home tagline, the About hero and the Updates heading. Generic stacks only.

## §5 Layout
- Home is a single full-viewport experience with no footer. Header (visible when a slide settles): "Draftline Craft" top left and, top right, the tagline "Branding, Motion and Web for the AI era." Header and counter fade while the slider moves.
- Bottom centre, persistent pale pill: black "MB" tile, "View Case Study", and a hamburger button ("Open main menu"). The centre icon changes per project. Bottom left: counter "01 / 06" and so on. Bottom right: a small mouse/scroll icon (hint "Scroll to navigate") and the cookie banner.
- Slides use perspective: neighbouring cards shrink and recede to the side.

## §6 Home, project order
Loader (black screen, rounded grey bar holding "MB", percentage counter 0% to 100%) -> 
01 "Astra - Vision Aurora": dark studio, big screen with red-and-white car light streaks, "01 / 06".
02 "Playvue Shopping": dark stage with red lighting, screen reads "Playvue Shopping", "02 / 06".
03 "Casa Alba": green card, woman in a floral dress beside sunflower tiles.
04 "Vitalmed Website & Motion": laptop on a wooden desk showing the site: headline "AI-Powered Solutions for Healthcare Systems", pill "80% Claims resolved autonomously", nav "Platform", "Solutions", "Company", "Resources", "Contact", "Get Started".
05 "Sky Society": close-up of a smartwatch on a wrist: light-blue circle logo, "SkySociety", "Notification", "10:09", "05 / 06".
06 "Lumenix": black panel with three phone screens, "Lumenix", "PLAY BIG", "V8.0 BRAND FILM", "Lumenix.example Sponsored".
Then it loops back to 01. Scrolling down advances the slider and wraps after 06; nothing follows the slider. Cards 03, 04 and 06 were seen as large cards mid-transition rather than settled full-bleed slides.

## §7 Sections

### Main menu (hamburger, closed with X)
A rounded white card centred over the dimmed slider with tiles: "Work / Selected projects", "Studio / About us", a wide photo tile (Casa Alba interior) labelled "Play reel" with a round play button, a pill "Slide to contact us" with an envelope icon, "Updates / Latest news", a circular clock dial labelled "Northmere" and "Southmere", the "MB" tile and the close X, and two pagination dots below. The nav also lists "Archive / More work". The "Work" and "Studio" tile images looked empty/white. Clock readings in the original were inconsistent ("Northmere 12:15 / Southmere 20:50" in the page text versus "Northmere 00:31 / Southmere 15:31" in the opened card); the replica shows live JS clocks in two fixed offsets without claiming either reading.

### /about
- Label "About MB"; headline "Draftline Craft is a design studio working across branding, motion and digital products. We build the infrastructure and the AI systems."; a large photo below (a woman talking, a blurred man in the foreground) as a labelled panel.
- Four principles with counter 00-04 / 04: "Foundation", "Infrastructure" (summarised: a brand is something the team runs every day, held together by rules, components and decisions), "Intelligence", "Commitment".
- "European Design + Global Experience" with "Explore Draftline Craft".
- Expertise: "MB Services" ("Services built to support vision, scale ideas, and craft meaningful brand and digital experiences."), button "View Services", repeating names "Design Services", "Digital Services", "Strategy Services", "AI Systems"; photo of a red book with "Monogram Logo" (labelled panel).
- "MB Awards" ("View Awards"): "Laurel Awards", "Global Brand Society", "Shift Awards Asia", "Crimson Mark Award", "Style Design Awards", "FWB", "Iris Design Award", "Annuaria", "Showfolio", "Orbitron Prize", "Style Winner", "MUSE", "Premios Letras", "Talks and Juries", "Publications".
- "MB Method": "01 Learn and Discover", "02 Analysis and Strategy", "03 Identity and System", "04 Release".
- Team ("Shaped by creative minds, mastering Branding and Digital products." / "Meet the team"): Dario Draftline (Founder & Creative Director), Viktor Draftline (Partner & Studio Manager), Rafe Lemoine (Partner), Dario Ibarra (Design Director), Joel Ortega (Product Design Director), Paula Ordaz (UX/UI Designer), Cato Almera (Graphic Designer / Illustrator), Elena Iberra (Motion Designer), Luis Gamboa (UX/UI Designer), Pavel Byrne (Account Manager), Clara Marin (Marketing Manager), Sami Ugarte (Motion Designer), Cass Keller (Lead Developer), Hugo Jansen (Developer), plus "You? Click to send your portfolio."
- Clients: Astra Motors, Northware, Playvue, Wagerly, Lumenix, Chenlan, Xsend.
- Testimonials: "Real stories from clients that speak to our commitment and quality." Tabs Catalot, Playvue, Astra, Lumenix. Quoted people: Tessa Holm (Head of Brand, Workhero — Ex Head of Brand Rideo & Catalot), Gia Sandoval (Head of Global Strategy & Go-to-Market, Playvue Culture & Trends), Yann Basso (Head of Communication Design, Astra), Nika Zhou (Creative Director - Lumenix). Quotes were only partly read and are summarised, not quoted in full.
- Footer (read from page data only): links Work, About, Updates, Archive; button "New Business"; "Contact" with hello@draftlinecraft.example (twice); "Northmere — 12 Harbour Lane, Floor 2, Portmere, Northmere"; "Southmere — 400 Seaview Road, Suite 110, Westcoast City, Southmere"; two "View in maps" links; "2026©Draftline Craft"; "Legal & Privacy"; "Cookie Policy"; Instagram, Linknet, Showfolio, Laurel Awards, Clip app.

### /blog
Heading "Design thoughts, insights and news from the studio." Filter chips: Systems, Motion, Experience, Talks & conferences, Awards, Case Study. Eight article cards in a two-column grid, each with "Read More":
24 Nov 2026 "El Viajero, a food truck brand for Casa Alba that cooks with three typefaces"; 18 Nov 2026 "We designed the brand identity of Wayfarer, a defense biotech company in Marlow Bay"; 10 Nov 2026 "FWD: a brand identity for Harbor Quarter, drawn from the street map around Harbor Field"; 30 Oct 2026 "Personal branding for Dr. Irene Bellamy: an identity drawn from her own personality"; 18 Oct 2026 "Playvue's In Search of Mainstream report, drawn as a universe of spheres pressed together"; 16 Sep 2026 "Casa Alba at 140: a new brand, presented first to the people who look after the master builder"; 2 Sep 2026 "We cut a new showreel: branding, motion and digital products for Playvue, Astra and Lumenix"; 21 Aug 2026 "We built the AI system behind a thousand brand images for Workhero, five formats each". Pagination: "First page", "Previous page", 1, 2, 3, "Next page", "Last page". Same footer as /about; floating "MB" pill and cookie banner.

### 404 (/pricing, /careers)
Plain white; centred black heading "404. Sorry, we can't find the page you are looking for" and a grey link "[ Back to Draftline Craft ]".

## §8 Components and interaction
- Loader: black on home (grey bar with "MB" and percentage); pale grey with a grey "MB" tile on a fresh load of /about and /blog; it holds at 100% briefly.
- Slider: vertical scroll drives horizontal movement, cards shift sideways and shrink in perspective, header and counter fade mid-transition, the counter changes 01-06. No timed autoplay was seen.
- /about: hero words animate overlapping on load; photo cards grow or pin on scroll; testimonial cards slide horizontally.
- No video plays; all videos reported "Unable to play media." (use labelled panels).
- No form was filled or sent.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Home loader "MB" with 0-100 counter | Load | Black screen, rounded grey bar, counter rises then holds at 100% | not recorded | Verified |
| 2 | /about, /blog loader | Load | Pale grey screen with grey "MB" tile and percentage | not recorded | Verified |
| 3 | Horizontal slider | Vertical scroll | Slides move sideways, wrap after 06 | not recorded | Verified |
| 4 | Header and counter fade | Scroll | Fade during transitions | not recorded | Verified |
| 5 | Counter 01-06 | Scroll | Updates per active slide | not recorded | Verified |
| 6 | About hero words | Load | Words animate overlapping | not recorded | Verified |
| 7 | About photo card | Scroll | Grows / pins | not recorded | Verified |
| 8 | Testimonial cards | Scroll | Slide horizontally | not recorded | Verified |
| 9 | Exact scroll-to-slide mapping | Scroll | One scroll step sometimes lands on a non-adjacent slide | not recorded | Unverified |
| 10 | Slides 03, 04, 06 as settled full-bleed | Scroll | Seen only as large mid-transition cards | not recorded | Unverified |
| 11 | "Play reel" video | Click | Does not play | not recorded | Unverified |
| 12 | Live menu clocks | Load | Readings inconsistent | not recorded | Unverified |
| 13 | Footer visual | Load | Read from page data only | not recorded | Unverified |
| 14 | Testimonial autoplay | Load | Not observed | not recorded | Unverified |
| 15 | "Slide to contact us" | Click | Not clicked | not recorded | Unverified |
| 16 | Autoplay video on home | Load | None | n/a | Does not exist |
| 17 | Conventional footer on home | Load | None | n/a | Does not exist |
| 18 | Timed carousel autoplay | Load | None | n/a | Does not exist |

## Responsive
Only 1919x998 was observed. Stack to one column on narrow screens; keep the pill controls bottom centre.

## What Does Not Exist
Prices or payment numbers; a standalone /contact page; working /pricing or /careers; a conventional footer on home; any playing video; individual blog article pages (only page 1 of the list); any submitted form or checkout.

## Build
One `index.html`, inline CSS and JS, hash routing for Home, About, Updates and 404, slider driven by wheel/scroll with wrap-around, menu overlay, live clocks via JS, labelled panels in place of imagery and video.

## Verify
- Counters read 01 / 06 to 06 / 06 and 00-04 / 04; "80% Claims resolved autonomously" appears on slide 04.
- Blog has 8 cards with the exact dates above; pagination shows 1, 2, 3.
- Reduced motion shows static slides with no transitions.
