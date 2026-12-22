---
title: Waving Hand Studio
sourceUrl: https://www.hellohello.is/
siteType: Agency & Studio
author: tole
tags: agency, dark, editorial, portfolio, motion
---

# Waving Hand Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page agency homepage as a faithful, self-contained replica. The fictional studio is **Waving Hand Studio**, a design and technology practice. Every brand, client, project, person, place, award, and line of copy in this specification is invented; build exactly what is described here and do not import real names, logos, photographs, or text from anywhere else.

## Goal

Produce one long, dark, editorial scrolling page that feels like a confident studio portfolio: an oversized greeting-led hero, a plain-spoken positioning statement, a muted client-logo strip, three deep capability columns, four large featured-work cards, an awards ledger with animated counters, a multi-city clock list, and a blunt contact footer. The page should read as typography first and imagery second — huge tightly tracked headlines, small grey labels, hairline dividers, and one restrained red accent used sparingly for emphasis, markers, and hover states.

## Rules

- Build a single homepage only. Navigation items are in-page anchors or inert links; do not create sub-pages.
- All imagery is a labelled placeholder box (for example `[Project image: banking app on a desk]`) with a flat fill from the palette, never an external image URL, stock photo, or generated picture.
- Client logos are text wordmarks in the placeholder style, set in the muted grey, never real logo artwork.
- Contact links use `.example` addresses only, such as `studio@wavinghand.example`.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- No prices, pricing tables, testimonials carousel, blog grid, or search field — none of those belong on this page.
- Motion must follow the Motion Table in §8A exactly where a duration is given; where it says "not recorded", use a subtle fade or no animation rather than inventing a showy effect.
- Keep the layout fluid and viewport-relative: type scales with viewport width with sensible minimum sizes, matching the measured `max(minimum, vw)` pattern described in §1.

# Replica Specification

## §1 Palette and type

Measured colours — use only these seven:

- Near-black page background: `#131313`
- Pure black panels and media wells: `#000000`
- Off-white primary text: `#fafafa`
- Signal red accent: `#d83831`
- Mid grey secondary text and labels: `#777777`
- Dark grey raised surfaces and dividers: `#2e2e2e`
- Pale grey hairlines and disabled states: `#c4c4c4`

The page is dark throughout. Sections alternate only between the near-black background and pure-black wells; there is no light section. Red appears as small markers, index numbers, the rotating hero glyph, and hover colour — never as a large background fill except for one small badge-like block in the footer area. Body copy sits in off-white at full strength for lead sentences and drops to mid grey for supporting text, so hierarchy is carried by grey value rather than by weight changes.

Type is a neo-grotesque sans with a tall x-height, tight apertures, and tabular-feeling numerals, paired with a matching text cut of the same family character. Do not name or load a proprietary font; use a system neo-grotesque stack. Display lines use letter-spacing of about `-0.04em` and line-height between `0.86` and `0.91`, so multi-line headlines lock together as a solid block. Body text uses `-0.02em` tracking and line-height `1.2` to `1.4`. Small labels use `-0.016em`.

Measured size scale, all fluid with a floor:

- Hero greeting display: `max(104px, 7.24vw)`, line-height `0.91`
- Section headlines: `max(64px, 4.44vw)`, line-height `0.91`
- Sub-headlines and card titles: `max(40px, 2.76vw)` to `max(32px, 2.24vw)`
- Lead paragraph: `max(20px, 1.4vw)`
- Body and list text: `max(16px, 1.12vw)`
- Small labels, nav, meta: `max(13px, 0.88vw)`
- One oversized footer wordmark moment: `max(234px, 16.24vw)`, line-height `0.82`

Corners are mostly square. Small media and chips use a `4px` to `6px` radius; circular badges and the rotating glyph use `50%`; one pill button uses a fully rounded radius. Horizontal page padding is about `max(24px, 1.67vw)`; vertical section padding is generous, roughly `max(56px, 2.78vw)` at the top of major blocks, capped against viewport height so the hero never overflows.

## §2 Header

A fixed, transparent header sits over the hero. On the left, a compact wordmark placeholder: two red plus-like strokes followed by the studio name in lowercase off-white, set at small-label size but bold in feel through tight tracking. On the right, four text links in a row — Home, About, Work, Careers — plus a Contact link, all off-white at `max(13px, 0.88vw)`, spaced with a gap of about `max(20px, 1.39vw)`. Links change colour on hover (see §8A). There is no background bar, border, or shadow behind the header; it floats directly on the dark page. On narrow screens the link row collapses to the wordmark and a single menu affordance; the exact collapsed behaviour was not fully verified, so keep it simple: wordmark left, Contact right, remaining links hidden behind a plain text "Menu" toggle that opens a full-width dark panel listing the same five links at sub-headline size.

## §3 Hero

The hero fills the first viewport on the near-black background. Near the top, a meta row in mid grey small text: on the left, a fictional home city with a live clock reading in `HH::MM` format; in the middle or right, a row of short city codes for the studio's other locations (for example `RIV`, `NOR`, `EST`, `POR` — invented codes); at the far right, a copyright year line. Below that, three small stacked words — Design, Brand, Technology — each on its own line in off-white lead size, acting as a quiet index of disciplines.

The centrepiece is a sequence of greetings in several languages, each word enormous at hero display size, letterspaced tightly, stacked or cycling in place: "Hello", "Bonjour", "Hola", "Olá", "Ciao". Render them as a vertical stack of oversized words with the active word in off-white and the others dimmed to mid grey, or cycle one word at a time in the same position; either reading is acceptable, but the words must dominate the viewport. A small red circular glyph — an asterisk-like rotating mark built from simple strokes — sits near the greeting block and rotates continuously (see §8A).

Under the greetings, one positioning sentence at lead size, off-white, in a column no wider than about two-thirds of the page: "Waving Hand Studio is a design and technology practice built for industry pioneers." Beneath it, a playful small-print line in mid grey: "Recently played in the office:" followed by an invented track and artist name, with a tiny square record-cover placeholder box beside it. At the bottom of the hero, a scroll hint in small grey text, "(Scroll to learn more)", left-aligned. A second, repeated nav row may appear at the very bottom of the hero on desktop; if included, mirror the header links exactly.

## §4 What we do

A statement section on near-black. The headline mixes grey and off-white spans inside one sentence at section-headline size: the opening clause "What we do." in mid grey, then "We design memorable experiences with forward-thinking brands." in off-white, flowing as continuous text across two to three lines. Below, two short paragraphs at lead size in a narrower column: the first about being obsessed with design and technology that makes life easier and more beautiful; the second naming the three disciplines — brand identity, product design, and engineering — connected with intention and built to last. A third, warmer line follows: "Because obsession isn't selfish. There's nothing we love more than to share it." Then a short stack of audience lines in mid grey, ending with an off-white "With you." Keep generous empty space around this block; it is a breathing pause, not a dense content area.

## §5 Trusted by

A label row: "Trusted by" in small mid-grey text, followed by a grid or wrapped row of invented client wordmarks as text placeholders — for example Northwind Bank, Helio Health, Cartwheel, Fernway, Orbital Pay, Mistral Air, Pocketgrocer, Lumen Labs. Wordmarks are set in mid grey at lead size, evenly spaced in columns, no boxes or borders around them. On hover a wordmark brightens to off-white with the standard colour transition. Two rows on desktop, wrapping to two columns on mobile. No testimonial quotes accompany the logos.

## §6 Capabilities

Headline in the same mixed-grey style: "Our capabilities." in off-white followed by "We bridge brand identity, digital product design and technology to create experiences that work as hard as they look." in mid grey, at section-headline size.

Below, three numbered discipline groups, each introduced by a bracketed index and name at sub-headline size — `( 1 ) Branding`, `( 2 ) Product Design`, `( 3 ) Engineering` — with the numeral in red. On desktop the three groups sit as columns; each column is a list of six services. Every service row has a title at lead size in off-white and a one-line description at body size in mid grey, separated by hairline dividers in dark grey. Hovering a row brightens its title and description (colour transition, §8A); rows are not links and do not expand.

Invented service list, Branding: Brand Strategy and Positioning — defining what a brand stands for and how it shows up; Visual Identity Design — logos, colour systems, typography, and graphic language built to last; Brand Guidelines and Systems — living manuals that help teams move consistently and fast; Art Direction — photography, illustration, and campaign direction with a distinct voice; Motion and Brand Animation — motion systems that add dimension to static identities; Naming and Messaging — verbal identity and brand voice aligned with visual expression.

Product Design: UX Research and Strategy — interviews, usability testing, and synthesis that drive decisions; Interaction Design and Prototyping — high-fidelity prototypes tested before code; Mobile and Web Product Design — end-to-end interface design with attention to craft; Information Architecture — clear structures for complex products; Design Systems — scalable component libraries teams actually adopt; Design Leadership — embedded design directors aligning vision with execution.

Engineering: Frontend Development — modern component-based builds matched to design intent; No-Code Development — marketing sites built with performance and precision; Motion Engineering — complex animation and interaction brought to life; CMS and Integrations — headless content and third-party architecture; Design-to-Code Handoff — tight collaboration that eliminates drift; QA and Quality Engineering — systematic checks before launch.

## §7 Featured work

A section label "Featured Work" at sub-headline size, then four large project entries stacked vertically, each spanning the full content width. Each entry: a wide media placeholder box (roughly 16:9, pure-black well, `6px` radius) labelled with the invented project visual, then below it the project title at sub-headline size in off-white and a two-to-three sentence description at body size in mid grey, in a column about half the page width. Entries are separated by large vertical gaps, not cards or borders.

Invented projects: "The State of Craft Report 2026" — an authoritative research report on how automation is reshaping design practice, featuring leaders from fictional companies; "Passkey Developer Kit" — a developer-first authentication product evolving from technical tool to enterprise platform without losing developer trust; "Grateful Payments" — bringing instant settlement into the mainstream with brand strategy, positioning, and a full identity; "Meridian Chain" — one of the world's largest fictional infrastructure platforms building a new generation of builders, with a brand developers and enterprise teams can trust. Hovering a media box may scale its inner placeholder label slightly; keep any such effect subtle and use the transform timing in §8A. The whole entry behaves as one link with an inert `#` target.

## §8 Awards and recognition

Headline "Awards & Recognition" at section-headline size. Beneath it, a row of large animated counters: a two-digit odometer-style number in off-white at display size, a red plus sign, and the label "Awards & Recognitions" — the digits roll upward when the section enters the viewport (duration not recorded; see §8A). Then a compact tally list in two columns at body size, each line a count and an invented award body: "2x Frame Awards", "4x Web Craft Awards", "9x Site Honours", "7x Regional Design Awards", "4x Interface Awards", "1x Streaming Honoree", "1x Biennale Prize". A line below notes proud membership of a fictional global network of leading digital studios.

Then a long ledger of individual honours, one per row, hairline-separated: award name left in off-white, project name centre in mid grey, month and year right in mid grey, all at body size. Include about eighteen invented rows spanning several years, for example "Site of the Year — Keyboard Archive 1977 — Feb 2025", "Site of the Day — Field Notes App — May 2026", "Developer Award — Field Notes App — May 2026", "Studio of the Year Nomination — Waving Hand Studio — Dec 2025", and similar entries with fictional project names and plausible dates. Rows brighten on hover with the colour transition. The ledger is plain text rows — no badges, thumbnails, or filter controls.

## §8A Motion Table

Timings below are reconciled from rendered capture first, then measured code values. Anything not observed is marked "not recorded" — do not invent a duration for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / state change | Nav links, wordmarks, service rows, ledger rows, buttons (text spans and anchors) | Colour change between mid grey, off-white, and red | 200ms | ease |
| Page load / continuous | Red asterisk glyph (SVG group) in hero | Rotation transform, overshooting settle | 700ms | cubic-bezier(0.34, 1.4, 0.64, 1) |
| Pointer move | Floating pointer-follow element | Transform trailing the cursor | 600ms | ease-out |
| Hover | Small icon / plus marker | Rotate 45 degrees | 200ms | not recorded |
| Panel open (mobile) | Menu / overlay panel | Opacity fade in | 400ms | ease-out |
| Panel open (mobile) | Secondary overlay layer | Opacity fade in | 500ms | ease-out |
| Scroll into view | Section headlines and blocks | Fade / rise reveal | not recorded | not recorded |
| Scroll into view | Awards counter digits | Odometer roll to final count | not recorded | not recorded |
| Timed cycle | Hero greeting words | Word change / dimming cycle | not recorded | not recorded |
| Hover | Featured-work media placeholder | Inner scale | not recorded | not recorded |
| Load | Hero meta clock | Minute updates in place | not recorded | not recorded |

Notes: the 200ms colour transition is the page's signature micro-interaction and appears on nearly every text element; keep it uniform. The 700ms overshoot rotation applies to the small glyph only, not to headlines. Reveal-on-scroll effects exist in spirit but their exact timing was not captured, so implement them as a gentle opacity-and-rise with a duration you choose under 800ms, or omit them — either is faithful. Do not add parallax, marquee scrolling, cursor replacement, or page-transition wipes; none were observed.

## §9 Where we are

Headline in mixed grey: "Where we are." in mid grey, "We work across different time zones." in off-white, section-headline size. Below, a list of five fictional city rows, hairline-separated, each row: city and region in uppercase off-white at lead size on the left (for example "RIVERTON, RV", "NORTHPORT, NP", "ESTUARY CITY, ES (HQ)", "PORT LUMEN, PL", "KINGSFIELD, KF"), and a live local time in mid grey on the right in a bracketed format such as `( 12 : 00 AM )`, updating each minute from the visitor's clock offsets. The HQ row may carry the red accent on its "(HQ)" tag. No map, no photographs of offices, no addresses in this section.

## §10 Contact and footer

A closing block: headline "Let's make it happen." at section-headline size with a small "©26" mark, a line "Drop us a line to talk about your project." at lead size in mid grey, and a large pill-shaped "Let's Talk" button — off-white fill, black text, fully rounded — linking to `studio@wavinghand.example`. The button label may repeat or slide on hover; keep the colour transition at 200ms. Below, a footer row: Privacy Policy, Home, Careers, Contact links in small grey text; a fictional street address in two lines ("14 Lantern Street, Office 102 / Estuary City"); "All rights reserved ©2026"; and a "Say hello" line with the short city codes repeated. The very bottom carries the oversized wordmark moment at `max(234px, 16.24vw)` in off-white or dark grey, cropped by the page edge if needed, as the final visual gesture. A small "[Close]" text affordance belongs to an overlay state and should not appear in the resting footer.

## Responsive

Desktop was captured at 1440×900 and mobile at 390×844; both rendered the full page (desktop page height roughly 11,600px, mobile roughly 9,100px). Type scales fluidly via the `max(minimum, vw)` sizes in §1, so headlines shrink gracefully rather than jumping at breakpoints. Measured framework breakpoints exist at 640px, 768px, 1024px, 1280px, and 1536px; treat tablet behaviour between 768px and 1024px as breakpoint-inferred, not directly verified: capability columns stack from three to one below about 1024px, the client wordmarks wrap from four columns to two, featured-work descriptions widen to full width, and the awards ledger drops its centre project column on the narrowest screens, keeping award name and date. On mobile the hero greeting remains oversized and may wrap to two lines; the meta row compresses to city clock plus codes; the header collapses as described in §2. Horizontal padding stays near 24px at small widths. Nothing on the page should scroll horizontally at 390px.

## What does not exist

No light theme or theme toggle. No pricing, plans, or checkout. No blog, news grid, or article cards. No testimonial quotes or client faces. No team member grid or portraits. No map embed. No video player controls, autoplay sound, or background music. No search, filters, or sorting on the awards ledger. No newsletter signup form. No social-media icon row in the resting footer. No cookie or consent banner. No back-to-top button. If a component is not described in this specification, leave it out.

## Build

Build as a single static page with semantic landmarks: header, main with one section per numbered block above, and footer. Use CSS custom properties for the seven palette colours and the fluid type scale. Implement the greeting cycle, rotating glyph, live clocks, and awards counter with a small amount of vanilla JavaScript; everything else is CSS, including the uniform 200ms colour transitions. Placeholder media are `div` elements with `role="img"` and an `aria-label` matching their visible label text. Respect `prefers-reduced-motion` by disabling the glyph rotation, greeting cycle, and counter roll, showing final states immediately. Ensure keyboard focus is visible with a red outline offset from the element, and that all text meets contrast against the near-black background at its specified grey value or brighter.

## Verify

Check at 1440×900 and 390×844: the hero greeting dominates the first viewport with the meta row above it and the scroll hint below; the header floats without a background bar; every section headline mixes grey and off-white spans; capability lists show six services per discipline with hairline dividers; four featured projects stack full-width with labelled placeholder media; the awards counter, tally, and roughly eighteen ledger rows are present; five city clock rows update; the footer ends with the oversized wordmark. Hover any link, wordmark, service row, or ledger row and confirm a smooth 200ms colour change. Confirm the red glyph rotates with a slight overshoot. Confirm no horizontal scrollbar at mobile width, no external images or fonts are loaded, no real brand names appear anywhere, and no cookie banner or modal interrupts the page.
