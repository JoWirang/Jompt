---
title: Northfield — Early-Stage Fund
sourceUrl: https://vineventures.com
siteType: Finance
author: tole
tags: early-stage-fund, paper-and-ink, clocks, scroll-growth, night-mode
---

# Northfield — Early-Stage Fund

## Role

You are a front-end developer and creative technologist building a single-page homepage for Northfield, a fictional early-stage generalist investment fund with four fictional offices. The page is almost entirely typography, paper, ink, and slow botanical linework: there is no marketing headline, no hero paragraph, no statistics band, and no call-to-action button in the usual sense. Confidence is expressed by restraint. A small centred mark, four live office clocks, a row of portfolio wordmarks, a long scroll-driven drawing sequence, a roster of names over a faint globe, and one quiet footer line are the whole page.

Everything named in this specification is fictional: the fund, the cities, the portfolio companies, the people, and their roles. Do not substitute real organisations, real people, real places, or real logos. Every logo, mark, portrait, and globe is a labelled placeholder box or a simple drawn shape made in code; fetch no external imagery.

## Goal

Recreate the feeling of a printed letterhead that slowly comes alive. The page opens on warm cream paper with deep green ink. A single small mark sits in the middle of the first viewport and doubles as a day/night switch. Four analogue clocks with city names run across the top. Along the bottom of the first screen, six small portfolio wordmarks and a "See more" link sit in one centred row. Scrolling enters a tall, sticky stage where branching corner linework and a field of small company names appear to grow and settle as the visitor scrolls. The final section centres the heading "Team", a wrapping paragraph of thirteen people's names that each open a small card, and a very large, faint globe rising behind and below the copy. The footer is one centred line.

Success means: the page feels calm and expensive rather than busy; the cream-and-green palette never gains a third accent colour; motion is slow, soft, and mostly blur-and-rise reveals; the night mode inverts paper and ink without changing the layout; and nothing on the page looks like a generic SaaS landing page.

## Rules

- One page only. The sections, in order, are: header clocks, hero, portfolio growth stage, team, footer. Do not add navigation menus, pricing, testimonials, news, forms, search, accounts, or a second built page.
- No cookie or consent banner of any kind.
- No external images, fonts from a CDN, icon libraries, or stock photography. Draw the mark, clocks, globe, and corner linework with inline SVG or canvas. Portfolio wordmarks are labelled placeholder boxes with the fictional company name set in type.
- Links that would leave the page point to `https://company.example/` style addresses (a fictional `.example` domain) and open in a new tab. The only in-page anchor is "See more", which scrolls to the portfolio section.
- Email, if shown at all, uses a `.example` address such as `hello@northfield.example`. Never use a real-looking domain.
- Respect `prefers-reduced-motion`: reveals become instant, the corner linework is drawn once in its final state, and the globe appears without its fade-and-scale entrance.
- Keep every interactive element keyboard reachable with a visible focus outline in the ink colour, offset from the element.
- Times on the clocks are real local times for four fictional offices; compute them from fixed UTC offsets so the dials and digital readouts always agree.

## §1 Palette and type

Measured palette (use only these values for colour; tints are made by mixing ink into paper, never by introducing new hues):

- Paper (day background): `#efebdf` — warm cream.
- Ink (day text and linework): `#1c4e2f` — deep forest green.
- Light (raised surfaces in day mode): `#fffbf2` — near-white cream.
- Paper-lit (header surface when scrolled, lit paper): `#efe7d4`.
- Night paper (background after the night switch): `#0c1a11` — near-black green.
- Night accent (small buds/stars in the linework at night): `#ffffdf` — pale lichen yellow.

In day mode the background is paper and all text, rules, dials, and linework are ink. Secondary text ("soft") is ink mixed roughly 78% into paper. Hairlines are ink at about 14% opacity. In night mode the scheme inverts: background becomes night paper, ink becomes the day paper colour, raised surfaces go to white, and the small accents in the corner linework switch to the pale lichen tone. The transition between day and night is a gradual cross-fade of the colour variables, not a hard swap; its exact duration is not recorded, so keep it slow and smooth (a few seconds of eased interpolation is in keeping with the page) and never flash.

Type is a tight, neutral grotesque sans throughout — the character of a compact neo-grotesque with slightly condensed proportions, regular weight for body text, bold only for names and headings. Letter-spacing is slightly tight on large text (about -0.01em to -0.02em) and wide-tracked uppercase for small labels: city names and "See more" use roughly 0.08em tracking at 12px. The team names are set large, fluid between about 18px and 34px, weight 400, line-height 1.2. Section headings, where visible, are bold, fluid up to about 56px, line-height 1. Footer and meta text are 14px. Clock digital readouts are about 22px with tabular numerals; the AM/PM marker is a small 11px superscript-style suffix. There is no serif and no monospace in the visible design.

Layout frame: content is capped at about 1040px, with side gutters that grow beyond that on wide screens and never drop below 16px (plus safe-area insets). The page background and scrollbar are tinted to match the paper; the scrollbar thumb is ink mixed into paper.

## Header — four office clocks

The header is absolutely positioned over the hero, inset from the top by a fluid 14–24px and from the sides by the page gutter. It is a three-column grid (flexible, auto, flexible) with the clock list centred; the side columns are empty spacers on this page, so visually the clocks simply sit centred at the top. The header itself does not intercept pointer events except on links.

The clock list is a single row of four equal columns with a generous gap (about 28–32px on desktop). Each item stacks, centred: a small analogue dial (about 28–34px), the digital time, and the city name in 12px uppercase wide-tracked soft ink. The four fictional offices, left to right, are: Port Ansel, Kingsmere, Bell Harbor, and Orra Bay. Give each a fixed UTC offset so the four times differ plausibly.

Each dial is a thin circle outline in soft ink with twelve tick marks (longer at the quarter hours), a short thick hour hand, a longer thin minute hand, and a small filled centre pin, all in ink. Hands point to the same local time as the digital readout beneath. A soft conic highlight may sweep behind the dial face as a subtle blur; keep it barely visible. The digital readout uses tabular numerals with a small AM/PM suffix. An accessible text alternative states the local time for screen readers, and the list is labelled as the local time in the fund's four offices.

The clocks reveal as part of the intro sequence (see §8A): each clock item rises and un-blurs in turn, staggered by position.

## Hero — the mark and the wordmark row

The hero fills the first viewport (minimum height 100svh), with top padding around 104–112px to clear the header and bottom padding that respects the safe area. It is a two-row grid: a flexible upper row and an auto-sized foot row.

Centred in the upper row is the fund's mark: a small emblem about 96px wide with a 4:3 aspect ratio, drawn as a solid ink silhouette (a labelled placeholder shape is acceptable — for example a simple geometric monogram in a box labelled "Northfield mark"). The mark is also a button: its accessible label is "Night mode" and it carries a pressed state. Pressing it toggles the whole page between day and night colour schemes. While pressed/active, the mark scales down slightly (to about 0.96) with a quick ease-out, then returns. There is no visible text label on the button and no headline anywhere in the hero; the page title for assistive technology is the fund name.

The foot row centres a wrapping flex row: six portfolio wordmarks followed by the "See more" link, with column gaps around 32px on desktop and small row gaps when wrapping. Each wordmark is a link (minimum height 44px, content centred) containing a placeholder box roughly 20px tall, width varying by name, labelled with one fictional company: Halden Labs, Orra Systems, Fieldnote AI, Beacon Robotics, Lumen Health, and Cartwright. Wordmarks render in ink mixed about 85% into paper, and on hover go to full ink without fading. "See more" is 12px uppercase wide-tracked text with a small down-arrow glyph; on hover the arrow nudges down about 2px. Activating "See more" smooth-scrolls to the portfolio section.

Behind everything, fixed to the top of the page and ignoring pointer events, is a full-viewport canvas of hand-drawn corner linework: branching stems with small leaves and buds growing in from the top-left and bottom-right corners, in ink at low opacity, swaying almost imperceptibly. It must never cover text legibly — keep it in the corners and faint. In night mode the stems take the night ink colour and the buds take the pale lichen accent. The linework grows in on load over several seconds (see §8A) rather than appearing instantly.

## Portfolio — the growth stage

The portfolio section is a tall scroll stage: its height is about 260svh, and inside it a sticky panel of exactly one viewport height pins to the top while the visitor scrolls through. The section heading "Portfolio" exists for assistive technology but is visually hidden; there is no visible heading, grid of cards, or list of investments in the conventional sense.

Inside the sticky stage, a drawn composition occupies the viewport: branching stems grow across the panel and a field of small fictional company names (set in type, roughly 18px, ink) is placed along and between the branches, as if the names were fruit or labels on the drawing. As scroll progress advances through the 260svh, the drawing grows: stems extend, leaves and buds open, and names fade/scale in in sequence, settling into the final composition by the end of the stage. Scrolling back up reverses the growth. The exact per-element timings of this scroll-scrubbed sequence are not recorded; implement it as a smooth function of scroll progress with eased interpolation, no snapping, and no element popping in discontinuously. Keep names legible at rest and never let the drawing overlap the header clocks.

In night mode the portfolio drawing and names take the night ink colour; any name that was tinted in day mode becomes a faint mix of night ink into night paper.

Below the stage, a soft gradient fades the drawing into the paper colour before the team section, so the transition feels like mist rather than a hard edge. The footer area overlaps this fade slightly.

## Team — names over a globe

The team section is at least one viewport tall, centred layout, with generous top padding (fluid, roughly 56–96px) and the page gutters at the sides. Content is centred and capped around 1040px. The heading "Team" is present for assistive technology; visually the section leads directly with the names.

The names form a centred, wrapping flex paragraph, maximum width about 30em, font-size fluid between about 18px and 34px, line-height 1.2, with gaps of roughly 6–10px vertically and 20–30px horizontally. Thirteen fictional people, each name a button, in this order with these roles: Mara Ellison (Partner), Jonas Feld (Partner), Priya Nair (Partner), Tomas Beck (Partner), Elena Rossi (Partner), David Okafor (Partner), Ruth Callahan (Advisor), Samir Haddad (Venture Partner), Claire Dubois (Chief Financial Officer), Henry Lau (Investor), Ingrid Solberg (Principal), Noah Bennett (Platform), and Sofia Marino (Chief of Staff). Roles are not shown next to the names in the resting state; they appear in the card described below.

Hovering or focusing one name dims all the others to ink mixed about 32% into paper while the active name stays full ink; the colour change is quick (see §8A). Activating a name expands it (underlined, with a 1px underline offset about 0.18em) and opens a small card anchored beneath that name. The card has the paper background, a hairline ring, and a soft layered shadow; inside, a row shows the person's role in 13px soft ink and two small icon links (44px targets, 16px glyphs) labelled for a professional-network profile and a social profile, pointing to `.example` addresses. Card contents stagger in slightly. Only one card is open at a time; activating the same name again, or another name, closes or moves the card. The card must be clamped so it never overflows the viewport horizontally.

Behind and below the copy, a very large globe rises: a circle wider than the viewport (up to about 1280px, roughly 64vw), centred, its top starting below the names so only the upper arc and surface detail show, clipped by the section. Draw it as a labelled placeholder: a faint circle with latitude/longitude linework in ink at low opacity, slowly rotating if you can do so cheaply; the rotation speed is not recorded, so keep it extremely slow or static under reduced motion. On entrance the globe fades in and scales from about 0.9 to 1 (see §8A). It must never reduce the legibility of the names.

## Footer

The footer is centred, 14px soft ink, padded about 48px above and 32px below, sitting over the gradient fade from the portfolio stage. Its single line reads: "© Northfield 2026. Have a good day." Nothing else: no links, no address, no social icons.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" — do not invent timings for those rows.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero mark (heading lockup) | Fade in, blur 10px → 0, rise 12px → 0 | 1200ms | cubic-bezier(0.22, 1, 0.36, 1), delay 150ms |
| Page load | Each clock item, each hero wordmark, "See more" | Fade in, blur 10px → 0 (desktop) / no blur (mobile), rise 12px → 0 | 900ms each | cubic-bezier(0.22, 1, 0.36, 1); delays start after a 1250ms hold, then step 300ms per group and 80ms per item (observed delays 1400–2180ms) |
| Page load | Corner linework canvas | Stems grow in from the corners, leaves/buds open, then gentle sway | Several seconds; script literals include 1200ms, 1600ms, and 1800ms attachment growth and a 600ms stagger for the second corner | Smoothstep-style easing; exact total not recorded |
| Page load / scroll | Shadow layer under the drawing | Fade in | 400ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Press | Hero mark (night switch) | Scale to 0.96 while active | 150ms | ease-out |
| Click | Hero mark (night switch) | Whole-page day/night colour cross-fade | Not recorded | Eased interpolation of colour variables; no flash |
| Hover / focus | Ordinary links | Opacity to 0.55, colour shift | 150ms | ease-out |
| Hover | Hero wordmarks | Colour from 85% ink to full ink, no fade | 150ms | ease-out |
| Hover | "See more" arrow | Translate down 2px | 200ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll | Portfolio growth stage | Stems extend, names settle in, scrubbed by scroll through ~260svh sticky stage | Scroll-driven; per-element timing not recorded | Eased interpolation of scroll progress; reversible |
| Scroll into view | Team globe | Fade in, scale 0.9 → 1 | Opacity 900ms, scale 1200ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover / focus | Team names | Non-active names dim to ~32% ink mix | 150ms | ease-out |
| Click | Team name | Card opens: fade + scale 0.96 → 1; children fade/slide from -6px, staggered 50ms | Card 180ms; children 200ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Click | Team name (closing) | Card fades/scales out | 120ms | ease-in |
| Ambient | Clock hands | Advance with real time; minute hand moves continuously | Real time | Not recorded |
| Ambient | Globe rotation | Slow rotation of surface detail | Not recorded | Keep extremely slow; static under reduced motion |

Notes: the intro hold is deliberate — the mark appears first, then after roughly a second and a quarter the clocks and wordmarks cascade in. Do not shorten the sequence into a single simultaneous fade. Under `prefers-reduced-motion`, all of the above become instant or static.

## Responsive

Desktop (1440×900) and mobile (390×844) were both captured and both show the same structure and intro sequence; on mobile the reveal drops the blur component and keeps only fade-and-rise. Page height is roughly 4161px on desktop and 3903px on mobile.

At widths of 760px and below: the header becomes two columns with the clocks spanning the full second row, dials shrink to about 26px, digital readouts to about 18px, and city names to 10px with tighter tracking, allowed to wrap and centre. The hero top padding grows slightly (about 112px) and the wordmark row tightens: gaps shrink to about 12px and wordmark height scales with container width (around 13.6px at phone widths) so all six wordmarks plus "See more" still fit by wrapping. The team names stay centred and wrap to more lines; the globe becomes a centred block up to about 520px wide below the copy rather than an absolutely positioned backdrop. Tap targets remain at least 44px for wordmarks and card icon links. Nothing is hidden on mobile that is visible on desktop, and no hamburger menu appears at any width.

## What does not exist

No navigation bar with page links, no headline or tagline, no "about" copy, no statistics, no investment thesis section, no portfolio grid or company cards, no team photographs, no contact form, no newsletter signup, no blog, no press logos beyond the six hero wordmarks, no social icons in the footer, no cookie or consent banner, and no loading spinner. If it is not described above, do not build it.

## Build

Build a single self-contained page (semantic HTML, CSS custom properties for the day/night palettes, and a small amount of JavaScript for clocks, the night toggle, the corner linework canvas, the scroll-scrubbed portfolio stage, the team cards, and the globe). Use CSS variables so night mode is a variable swap with an eased cross-fade. Implement reveals with CSS animations using the exact durations, delays, and easing in §8A. Drive the portfolio stage from scroll progress with `requestAnimationFrame` throttling and a sticky stage; pause canvas work when off-screen. Draw clocks as inline SVG updated once per second (hands may move continuously). Keep the whole page dependency-free.

## Verify

- First viewport shows only: four clocks at top, centred mark, six wordmarks plus "See more" at the bottom, faint corner linework, cream paper, green ink.
- Intro plays in order: mark first (1200ms), then clocks and wordmarks cascade after the hold, each 900ms with the specified stagger; mobile has no blur.
- Clicking the mark cross-fades the entire page to night colours and back without layout shift; pressed state is exposed to assistive technology.
- "See more" smooth-scrolls to the portfolio stage; scrolling through ~260svh grows the drawing and names, and scrolling back reverses it.
- Each team name dims its siblings on hover/focus, opens one card at a time with role and two `.example` icon links, and the card never overflows the viewport.
- The globe fades/scales in behind the team copy and never harms legibility.
- At 390px wide, clocks span the full width in one row, wordmarks wrap without overlap, and no horizontal scrollbar appears.
- With reduced motion enabled, content is fully visible immediately and nothing animates.
- No real names, places, companies, logos, or domains appear anywhere; every external link uses a `.example` address.
