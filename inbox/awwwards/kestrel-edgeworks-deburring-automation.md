---
title: Kestrel Edgeworks — Deburring Automation
sourceUrl: https://fg-finesystem.co.jp/
siteType: Business & Services
author: tole
tags: industrial automation, robotics, manufacturing, deburring, engineering
---

# Kestrel Edgeworks — Deburring Automation

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, a single long-form marketing homepage for a fictional industrial-automation company. Work as if handing a finished, self-contained page to a client: semantic HTML, one stylesheet, and a small amount of vanilla JavaScript (a scroll-reveal observer and a menu toggle are enough; a scroll-animation library is acceptable if you prefer it, but nothing may depend on a network call to render). Every word of copy below is invented for the fictional brand and must be used as written or closely paraphrased in the same register; do not import real company names, real product names, real addresses, or real statistics from anywhere.

## Goal

Recreate the feeling of a precision-engineering homepage that sells one difficult idea — automating the final edge-finishing step of metal and resin parts — through calm confidence rather than noise. The page alternates warm off-white and white fields, pairs large Latin display words with smaller supporting text, numbers its arguments (01, 02, 03), quantifies its claims in an oversized metrics band, and ends with news, a technical journal, and a generous contact invitation. A visitor should leave understanding four things: the craft problem, the patented-feeling mechanism that solves it, the range of materials handled, and the low-risk way to start (a free trial run on their own part). The layout is editorial and spacious, with pill-shaped calls to action, fully rounded image cards, thin rules above section labels, and a fixed header whose menu opens into a full-screen overlay.

## Rules

- Fictional brand only: "Kestrel Edgeworks" everywhere; the contact address is hello@kestrel-edgeworks.example and any example link uses the .example domain. Never write a real brand, domain, phone number, or postal address.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no age gate.
- All imagery is placeholder boxes: flat warm-grey or softly tinted rectangles with a small centred label describing the intended photograph or video (for example "Placeholder — robot cell finishing a cast housing"). No external images, no stock URLs, no generated media.
- Motion must follow the §8A Motion Table exactly where a duration is recorded; where it says "not recorded", use a restrained default (a short fade-and-rise) and do not invent a precise-looking figure in comments or copy.
- Respect prefers-reduced-motion: disable scroll reveals, parallax, and counters, showing final states immediately.
- Keep text selectable, focus states visible, and every interactive element reachable by keyboard. The full-screen menu traps focus while open and closes on Escape.
- One page only. Navigation links point to in-page anchors or to .example placeholders; nothing navigates to a real site.
- Numbers in the metrics band are illustrative fictional figures, labelled as in-house test results, exactly as specified below.

# Replica Specification

## §1 Palette and type

Palette (measured values, seven distinct colours maximum across the whole build):

- Paper white `#FFFFFF` — primary background, card faces, text on dark and on the accent.
- Warm porcelain `#F7F7F3` — alternating section background; the page's resting tone.
- Ink `#262523` — primary text, near-black with a warm cast; never pure black.
- Signal apricot `#F89B48` — the brand accent: section rules, numerals, pill buttons, hover states, the metrics band's emphasis.
- Deep apricot `#E99347` — pressed/hover deepening of the accent and gradient partner.
- Dusty rose `#CC6595` — a sparing secondary accent for small tags, category chips, and one or two chart-like details; never a background field.
- Graphite `#373532` — dark panels: the contact band, footer, and the menu overlay's lower region.

Use tints derived by opacity from these seven only; do not introduce additional hues. Borders are ink at roughly 12–18% opacity. Shadows are soft, warm, and low: a large blur, small offset, ink at about 8% opacity, used only on cards that lift on hover.

Type, described by character rather than by name: Latin display words and numerals use a geometric-humanist sans with open apertures, even stroke, and a slightly engineered feel — confident at large sizes, semibold (600) for display, medium (500) for headings. Body text uses a clean, neutral sans with generous line-height (about 1.8 for paragraphs, 1.4 for headings) and slight letter-spacing (around 0.05em) on small labels. The scale is stepped and large: hero display around 80px on desktop stepping to 32px on small screens; section headings around 48px to 26px; sub-headings 40px to 24px; card titles 24px to 18px; body 16px to 14px; small text 14px to 12px. English section eyebrows ("Strength", "Numbers", "Our Business", "Cases", "Products", "News", "Column", "Contact Us") are set large and light in the display face, with a smaller, darker supporting line beneath — this bilingual-feeling pairing of a big Latin word and a compact explanatory line is the page's signature rhythm and must appear at every major section. Numerals in the metrics band are display-weight, tabular, and oversized.

Geometry: content sits in a wide inner column (about 1440px maximum, with generous side padding) while some bands bleed full width. Corner radii are soft and consistent: large cards about 16px, secondary cards about 8px, and pills fully rounded (9999px). Circular badges and arrow discs are true circles. Thin horizontal rules, one accent-coloured segment at the left, introduce each section header.

## Header and full-screen menu

A fixed header, transparent over the hero and gaining a paper-white background with a hairline bottom border once the page scrolls. Left: the wordmark "KESTREL EDGEWORKS" in spaced capitals with a small apricot square or chevron mark; a light version of the wordmark shows over dark imagery, the ink version elsewhere. Right: two pill calls to action — an outlined pill "Start with a free trial run" and a filled apricot pill "Contact" — plus a circular menu button labelled "MENU" with two horizontal lines inside a pill outline. On small screens the header condenses: wordmark left, a compact contact pill and the menu button right, and a slim bottom bar may carry the two calls to action.

Activating MENU opens a full-screen overlay: a large placeholder image panel on one side, and on the other a stacked list of destinations (Technology, Compatible Workpieces, Case Studies, Products, Product Films, News, Journal, Company, FAQ), each row separated by a hairline and carrying a small underline-grow hover. Above the list, a short display line — "Precision, finished by machine." — with two supporting lines beneath. Below the list, the two pill calls to action repeat, larger. The overlay closes with the same button (now reading "CLOSE" with crossed lines), on Escape, or when a destination is chosen. Background scrolling is locked while it is open.

## Hero

A full-viewport opening. Behind everything, a placeholder box representing a slow industrial film: a robot arm tracing the edge of a cast part, labelled "Placeholder — hero film: robotic edge finishing, slow tracking shot". A soft dark-to-transparent gradient from the lower left keeps text legible. Lower-left, the headline arrives in two stacked lines, each line rising and fading in sequence: "The master craftsperson's touch," then "rebuilt as technology." Beneath it, a display line in the Latin face: "Innovation begins at the final edge." A short paragraph follows: "Cutting, casting and machining keep advancing. Yet the last step — removing the burr — still depends on skilled hands in most factories. We automate that step, completely." Two pills sit below: filled apricot "Book a free trial run" and outlined white "See the technology". A small scroll cue — the word "SCROLL" with a thin vertical line that gently pulses — anchors the bottom centre. A slim announcement strip may sit above the headline on the right: "Now accepting trial parts for spring evaluation" with an arrow.

## Manifesto

On warm porcelain, a centred narrow column (about 720px) of large, calm text with wide line-height. An opening statement at heading size: "Deburring is not an afterthought. It is the final act of engineering that completes a part's function and its form." Then three short paragraphs in body size: the observation that design intent is only realised when the unwanted edge is removed; the method — measuring the feel of hand finishing and reproducing it with a physical mechanism, turning an uncertain craft into calculable engineering; and the ambition — removing the noise that obscures the intended shape so the designer's ideal appears at full purity. Key phrases are emphasised in ink semibold; the rest sits at slightly reduced opacity. Lines reveal on scroll, paragraph by paragraph. A centred outlined pill closes the section: "Our approach".

## Strength — three numbered arguments

Section header pattern: accent rule, eyebrow "Strength", supporting line "Three reasons the hardest edges yield". A large two-line heading: "An unrelenting pursuit of the unknown burr." / "The optimal answer lives here." An intro paragraph explains that no two workpieces share one correct answer — part variation, complex geometry, material character — so the company begins by treating finishing as a phenomenon to be measured, repeating verification until precision is built from theory and testing rather than luck.

Then three large alternating rows, each with a placeholder image card on one side and text on the other, numbered 01, 02, 03 in oversized apricot numerals:

01 — "A floating mechanism that never misses and never gouges." Body: a patented-feeling air-float head absorbs part-to-part variation physically, so the tool follows the true edge without re-teaching; no air-cutting, no digging in. A three-item checklist with apricot ticks: "Teaching points reduced dramatically", "Finishing accuracy raised", "Cycle time shortened". Link: "About the floating mechanism".

02 — "From cutting to finishing, in a single cell." Body: roughing, finishing and deburring traditionally need separate machines; here one cell carries a part from first cut to final edge, with float-force options from delicate to forceful. Checklist: "One machine, whole process", "Floor space and capital compressed", "Fewer hand-offs, fewer risks". Link: "See the product range".

03 — "Customised around your workpiece." Body: existing robots can be reused, fixtures designed in-house, urgent troubles answered quickly; development, manufacture, installation and maintenance under one roof, compatible with major robot makers. Checklist: "Use the robots you own", "Fixtures designed to your part", "One partner, end to end". Link: "Talk to an engineer".

Each row's image card has a 16px radius, a small category chip in dusty rose or apricot, and a circular arrow disc overlapping its lower corner.

## Numbers — metrics band

A full-bleed band, ink-graphite or deep apricot gradient, with the eyebrow "Numbers" and supporting line "Proof, in figures". Intro line: "A master's finish, reproduced not by feel but by measurement." Four metrics in a row (two-by-two on small screens), each with a small index "(01)"–"(04)", an English label, an oversized numeral that counts up on first view, and a unit:

- (01) Burr remaining rate — 0% or less
- (02) Deburring cycle time — 62% shorter
- (03) Work-environment burden — 48% lower
- (04) Labour saving effect — 100%

Footnote in small text: "In-house verification on representative cast parts; results vary by workpiece." Numerals are paper white with the unit in apricot; hairline dividers separate the columns. Counters animate once, respecting reduced motion by showing final values immediately; the exact counter duration is not recorded, so keep it near one second and do not state a figure in copy.

## Our Business — four disciplines

Eyebrow "Our Business", supporting line "Every step, under our own responsibility". Heading: "From development to after-support, one continuous craft." Four columns, each with a numeral, an English discipline name, a short title, and two or three lines of text, topped by a small placeholder thumbnail:

01 Development — "Automating what only hands could do" — turning complex finishing into a repeatable product anyone can run.
02 Robot Integration — "Designing the whole automation line" — conveyance, inspection and assembly proposed as one system.
03 Manufacturing — "Making, completed in-house" — cutting, fabrication, machining and paint finishing supporting parts and quality alike.
04 Assembly and Debug — "Set-up to adjustment, one stop" — wiring, robot teaching and automatic-operation tuning by the same team.

Columns are separated by hairlines; hovering a column tints its background porcelain and slides its arrow.

## Cases

Eyebrow "Cases", supporting line "Adopted where quality is non-negotiable". Intro paragraph: automotive, semiconductor and precision-instrument makers use the cells; parts other suppliers refused — too complex, too variable — are the speciality. A horizontal row of case cards (a swipeable/scrollable strip on small screens), each a placeholder image, an industry chip ("Automotive", "Semiconductors", "Precision instruments", "Other"), a one-line outcome ("Parting-line burrs removed with zero re-teaching"), and a "coming soon" style muted card at the end labelled "More cases in preparation". A pill link: "View all case studies".

## Compatible Workpieces

Eyebrow "Compatible work", supporting line "Many materials, one mechanism". Four material cards in a grid, each with a placeholder image, an English material name, and a short claim:

- Die-casting / Casting — "Parting lines and gate burrs, absorbed and automated."
- Metal — "Aluminium, steel, stainless, zinc — a wide metallic range."
- Sand Mold / Sand Core — "The core that 'crumbles, so it cannot be automated' — automated."
- Resin / Rubber — "Delicate surfaces unmarked; only the finest burr removed."

Cards lift slightly on hover with the soft warm shadow; the image area scales a touch inside its rounded frame.

## Products

Eyebrow "Products", supporting line "From a single holder to a full line". Heading: "A total automation answer, scaled to your floor." Intro: standard robot cells, fully bespoke builds and proposal-led designs, with conveyance and inspection brought in-line. Four product rows or cards: "Deburring robot cell", "Deburring attachment", "Robot automation equipment", "Related finishing equipment", each with placeholder imagery, a one-line description, and an arrow link. A filled pill closes: "Go to product overview".

## Company and FAQ teaser

Two side-by-side panels on porcelain. Left, eyebrow "Company", supporting line "Get to know Kestrel Edgeworks", a placeholder image of a workshop, and a link "Company profile". Right, eyebrow "Faq", supporting line "Frequently asked questions", three sample questions as accordion rows ("Can you finish a part with large casting variation?", "Which robot makers do you support?", "What does the free trial include?"), each expanding to a two-sentence fictional answer, plus a link "All questions". Accordions are buttons with aria-expanded; only one open at a time.

## News

Eyebrow "News", supporting line "Announcements". A list of three rows: date, category chip, title — "2026.12.08 · Notice · Winter holiday closure", "2026.10.30 · Events · Exhibiting at the spring die-casting conference", "2026.07.16 · Notice · Summer holiday closure". Rows have hairline separators and an underline-grow hover on the title. Link pill: "All announcements".

## Column — technical journal

Eyebrow "Column", supporting line "Notes on the craft of finishing". A grid of six article cards: placeholder thumbnail, date, two category chips, and a question-style title, for example "What is deburring automation? Mechanisms, merits and how to adopt it", "Why is aluminium so hard to finish?", "Steel workpieces: the case for automation", "Automating sand-core finishing", "Estimating return on investment", "How tool choice changes finish accuracy". Dates run from 2026.11.03 back to 2025.05.25. Link pill: "All articles".

## Contact band

A full-bleed graphite panel. Eyebrow "Contact Us" in paper white with supporting line "Polish your product's potential, down to the last detail". Two quoted worries in large text — "Our part is too complex to automate…" and "Can it handle hard-to-cut materials?" — followed by a paragraph: send us the part; we will find the tool and conditions, and where the honest answer is difficult, we will propose alternatives. Emphasis line: "Even with a material or shape we have never tried, start with a free trial run and see the finish for yourself." Three large action cards in a row: "Trial & adoption flow", "Contact", "Download materials", each a rounded card with an arrow disc; the middle card is filled apricot. Small print: "Replies within two business days. Trial parts returned finished, with a measurement report."

## Footer

Graphite continuing from the contact band, or paper white with a hairline top border if the band already closed dark — choose graphite for one continuous closing field. Top row: wordmark, a fictional address block ("Kestrel Edgeworks K.K. — 12-2 Example Works Park, Example City" and "hello@kestrel-edgeworks.example"), and a video-channel placeholder link. Middle: four link columns mirroring the menu (Technology, Products, Company, Support) with the material sub-links nested under Compatible Workpieces. Bottom row: "Privacy policy", "Site map", and "© 2026 Kestrel Edgeworks. All rights reserved." A circular back-to-top button floats at the lower right once the visitor has scrolled, apricot with a white arrow.

## §8A Motion Table

Evidence order applied: live animation capture first, then measured stylesheet values, then script literals (labelled as such), then impression. Loader, spinner and placeholder shimmer artefacts are excluded. "Not recorded" means the motion exists or is implied but no trustworthy duration was measured; implement it restrained and do not publish a number for it.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero headline lines, on load | Each line fades in while rising a short distance, staggered line by line | Not recorded | Not recorded | Impression of a fade-up reveal pattern used across headings |
| Section headings and manifesto lines, on scroll into view | Fade-up reveal, once | Not recorded | Not recorded | Script literal: fade-up targets are registered for scroll reveal; no duration literal beside them |
| Strength rows, business columns, cards, on scroll | Fade-up reveal, once, slight stagger within a group | Not recorded | Not recorded | Same scroll-reveal pattern |
| Scroll-linked decorative movement (parallax accents, progress-like lines) | Position tied directly to scroll position | Scrubbed — no fixed duration | Linear (none) | Script literal: multiple scroll triggers with scrub and linear easing |
| Two feature tweens in the home script | Transform/opacity tween | 1500 ms | power2.out (script literal) | Script literal durations of 1.5 s, twice |
| Header state change on scroll | Background and border fade in | 300 ms | ease | Stylesheet transition values (0.3 s present) |
| Menu overlay open/close | Panel fades/slides; lines cross into a close mark | 400–600 ms | ease-out | Stylesheet values 0.4 s / 0.6 s present; exact mapping not recorded |
| Pill buttons and arrow discs, hover | Background deepens toward the deeper apricot; arrow nudges | 300 ms | ease | Stylesheet transition values |
| Link underlines, hover | Underline grows from left | 400 ms | cubic-bezier(.165, .84, .44, 1) | Stylesheet easing present once; mapping is impression |
| Card hover lift and image scale | Card rises a few pixels; image scales slightly | 800 ms | ease-out | Stylesheet 0.8 s values present; mapping is impression |
| Case strip | Horizontal scroll/swipe; no autoplay | Not recorded | Not recorded | Script literal: slider present with autoplay off |
| Metrics counters, first view | Numerals count from zero to final value | Not recorded | Not recorded | Impression only |
| Hero still image | Gentle vertical float, looping indefinitely | 4800 ms per cycle | linear | Live capture, mobile viewport: one running animation on the hero still element, infinite iterations |
| Scroll cue line | Gentle vertical pulse, looping | Not recorded | Not recorded | Impression only; a blink keyframe family exists in the stylesheet |
| Accordion rows | Height expands, chevron rotates | 300 ms | ease | Stylesheet transition values |
| Back-to-top button | Fades in after scrolling; smooth scroll to top on activation | 300 ms fade | ease | Stylesheet values; scroll behaviour is impression |

Stylesheet measurement summary behind the table: transition/animation times cluster at 1000 ms and 800 ms, with 600, 500, 400, 300 and 200 ms also present, plus single 400 ms, 1000 ms and 2000 ms longhands; easings are mostly ease and ease-out with some linear and ease-in, and three cubic-bezier curves including cubic-bezier(.77, 0, .175, 1) and cubic-bezier(0.76, 0, 0.24, 1) reserved for larger panel movements. Keyframe families present are a gentle vertical float, a blink, and loading spinners (excluded as artefacts). Where a row above maps a cluster value to a specific element, that mapping is labelled impression unless script literals say otherwise.

## Responsive

One measured breakpoint dominates: 768px, separating the desktop composition from the small-screen composition; design fluidly between and beyond it rather than adding a staircase of breakpoints. Above 768px: multi-column rows as specified, hero text lower-left, metrics in four columns, materials in a four-up grid, journal in three columns. At and below 768px: single column throughout; hero headline steps down to about 32px and the announcement strip stacks above it; strength rows stack image over text with the numeral overlapping the image corner; metrics become two-by-two; business columns stack with hairlines between; the case strip becomes a horizontally swipeable row with snap points; materials and journal become one column (journal thumbnails may sit left of titles); contact action cards stack full width; the header condenses and a slim bottom action bar carries the trial and contact pills. Type steps use the small-screen sizes in §1. Touch targets are at least 44px. Nothing may overflow horizontally; long English display words wrap or scale down. Tablet widths are treated as desktop composition with tighter padding — this is a design decision for the rebuild, stated honestly rather than claimed as measured. Likewise the small-screen composition was observed live, while the desktop composition is reconstructed from the stylesheet's measured widths and type steps because the desktop live pass was blocked; treat desktop spacing as faithful reconstruction, not pixel-verified observation.

## What does not exist

No cookie or consent banner. No pricing table, cart, checkout, or account system. No search overlay. No language switcher in the rebuild (the fictional page is English only). No real video file, real photography, map embed, or social feed — placeholders only. No newsletter form; the contact band links out to .example placeholders instead of embedding a working form. No dark-mode toggle; the graphite bands are compositional, not a theme. No blog comments, author pages, or article body pages — journal and news are index cards only. No chat widget, no exit-intent pop-up, no countdown timer.

## Build

Build one self-contained page: semantic landmarks (header, nav, main, section with aria-labelledby, footer), headings in order, alt-equivalent labels on placeholder boxes via role="img" and aria-label. Implement the palette and type scale as CSS custom properties using only the seven measured colours. Use CSS grid and flexbox; the 768px breakpoint is the single structural switch. JavaScript is limited to: menu open/close with focus trap and Escape, header scrolled state, an IntersectionObserver adding a revealed class for fade-up elements (with stagger via transition-delay), metrics counters that run once, accordion behaviour, and back-to-top visibility. Honour prefers-reduced-motion in both CSS and JS. No external requests of any kind; the page must render identically offline. Placeholder boxes carry their descriptive labels visibly in small centred text.

## Verify

Check, in order: (1) the fictional brand appears throughout and no real brand, domain, address, or phone number appears anywhere; the only contact address ends in .example. (2) Exactly the seven palette colours are used; search the stylesheet for hex values and confirm the set. (3) Every section eyebrow pairs a large Latin word with a supporting line, and the three strength rows and four business columns are numbered. (4) The menu opens, traps focus, closes on Escape, and returns focus to the MENU button. (5) With JavaScript disabled, all copy is still visible (reveals must not hide content permanently). (6) With reduced motion enabled, counters show final values and nothing parallaxes. (7) At 390px wide there is no horizontal scroll, the bottom action bar is present, and metrics sit two-by-two; at 1440px the inner column caps and bands bleed correctly. (8) Motion durations in code match the §8A table where recorded, and no invented duration is stated in copy. (9) No cookie banner, pop-up, or external request appears in the network panel.
