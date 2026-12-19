---
title: Signalfield Studio
sourceUrl: https://koto.com/
siteType: Agency & Studio
author: agot
tags: branding agency, black and white, showreel, work grid, studios
---

# Signalfield Studio

## Role

You are a senior front-end engineer and motion designer building a single-page site for a fictional international branding studio. You reproduce the layout, hierarchy, black-and-white palette, oversized type, work grid, services list, studio selector, and measured motion as closely as the specification allows, while every studio name, client name, city, person, project, and sentence of copy is invented for this build. You never copy a real logo, real client mark, real photograph, or real case-study text. Where the specification says a value was not recorded, you keep that behaviour plain rather than inventing a timing.

## Goal

Build one long agency homepage for Signalfield Studio, a fictional creative company of more than two hundred people across five studios. The page opens on a full-viewport black showreel hero with a huge two-part headline anchored to the lower left and a small scroll cue. Below it sit an intro statement, a dense grid of featured work tiles with moving-image placeholders, a people section, a client-name wall, a services list of fifteen disciplines, a latest-conversations row with a spinning record motif, a thinking row of three article cards, a social feed strip, a client quote, a studio selector with five city tabs and a detail card, a contact call to action, and a footer with live-clock flavour, studio list, and legal links. The design is stark: black, white, and greys only, hairline rules, small monospace labels, and fast linear micro-motion measured in exact milliseconds.

## Rules

- One page only. Header items point to in-page anchors or placeholder destinations. Where an address is needed in copy, write it mid-sentence in the form hello at signalfield.example, for example "Write to hello at signalfield.example to start a project today", never at the end of a sentence and never as a real domain.
- Every name is fictional: the studio is Signalfield Studio; clients are invented firms such as Lumen Social, Vector Cloud, Wanderstay, Owlclass, Ridehail, and Songstream; studios sit in invented cities named Port Sable, New Brindle, Kingsmere, Ostfeld, and Harbourton; people carry invented names.
- No prices, fees, budgets, or currency amounts appear anywhere on the page. Do not add a pricing section, a rate card, or a currency symbol.
- Photography, client logos, project stills, portraits, and social thumbnails are labelled placeholder boxes with a thin border, a muted fill, and a centred caption such as "Placeholder: project film still". Never hotlink media and never draw a real company logo.
- Moving-image tiles are placeholder panels with a play glyph and a caption; do not embed a real video file and do not invent a showreel duration, because the reference media is loaded by script and its length was not recorded.
- Motion values come only from the motion table in section 8A. Behaviours marked not recorded stay instant or static.
- The reference stylesheet contains no reduced-motion rules, but this build must still honour prefers-reduced-motion: reduce. Under that setting, stop the spinning record, the underline animations, the feed entrances, and every translation; show final states immediately.
- Keep one h1 only. Use semantic landmarks, real buttons for tabs and selectors, and a visible focus ring of 2px solid #ffffff on dark surfaces and 2px solid #141414 on light surfaces, offset by 2px.
- Use exact pixel, hex, and millisecond values from this specification; no vague styling language in code or comments.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet census:

- Page background: #000000 for the hero and footer, #ffffff for the main light sections, and #141414 for raised dark panels such as the studio card.
- Off-black panel tone: #060606, used at full strength and at reduced opacity for overlays, rgba(6,6,6,0.5), rgba(6,6,6,0.7), and rgba(6,6,6,0.8).
- Primary text on dark: #ffffff. Secondary text on dark: #989898. Hairlines on dark: rgba(255,255,255,0.05) for fills, rgba(255,255,255,0.10) for borders, rgba(255,255,255,0.20) for stronger dividers, and rgba(255,255,255,0.50) for muted captions.
- Primary text on light: #141414. Secondary text on light: #5c5c5c. Hairlines on light: #e4e4e4.
- Underline link bar: #989898 at rest in its out state, #ffffff in its in state, height 0.6px.
- Hover wash on work tiles: rgba(255,255,255,0.10) on hover, rgba(255,255,255,0.05) while active.
- No accent colour exists. Do not introduce blue, red, or any brand hue; the entire page is black, white, and grey.

Typography: a grotesque sans stack for display and body, with a condensed variant for oversized section words and a monospace stack for labels, clocks, and metadata. Display headline: 96px at desktop with line-height 0.95 and letter-spacing -0.02em, rendering at 36px on a 390px wide phone. Section headings: 56px desktop, 32px below 768px, line-height 1.0, weight 500. Intro statement: 32px, line-height 1.25. Body copy: 16px, line-height 1.55. Service list items: 40px uppercase, line-height 1.15. Monospace labels: 11px uppercase, letter-spacing 0.08em. Small metadata: 12px. Footer links: 14px. Client names in the wall: 28px, weight 500.

Layout grid: content max-width 1600px, side padding 24px below 768px and 48px above. Section vertical padding 120px desktop, 72px below 768px. Work tiles use radius 10px at rest. Cards use radius 12px. Pills and tab buttons use radius 999px. Hairline rules are 1px; the animated link underline is 0.6px tall.

## Header and cookie banner

A fixed header spans the full width, height 72px, transparent over the hero and gaining a solid #000000 background after the hero is scrolled past; that background change timing was not recorded, so switch instantly. Left: the wordmark "Signalfield" at 20px weight 600. Right: four uppercase nav items, Work, About, Careers, Contact, at 13px with 36px gaps, then a menu button of two horizontal lines. Hovering Work or About produced no visible change in observation, and no nav hover transition was measured, so keep header links static on hover apart from the focus ring. The menu button opens a full-screen black overlay listing the same four items at 56px plus studio names and the contact address in mid-sentence copy; its entrance uses the feed motion from the table, 500ms cubic-bezier(0,0,0,1) in and 250ms cubic-bezier(.7,0,1,1) out, which were measured for feed surfaces and are applied here as the closest recorded pattern, labelled as such in code comments. A cookie banner sits at the bottom edge, background #141414, padding 20px 24px, one sentence of invented copy, and two buttons, Accept (white) and Reject (ghost). Either choice dismisses it. A scrolling ticker inside the cookie dialog was measured at 30000ms linear infinite in the stylesheet, but it belongs to the consent tool rather than the page design; do not reproduce the ticker.

## Hero showreel

The hero is 100svh, background #000000, overflow hidden. The showreel area is a full-bleed placeholder panel labelled "Placeholder: showreel film" in 13px monospace at its centre, with a circular play button of 88px diameter, 1px border rgba(255,255,255,0.40), and a triangular glyph, positioned centre-right. In observation the hero rendered as a plain black field with the headline visible and no film playing, so the static black state must look finished on its own; the placeholder caption is the only addition and sits at low opacity. Lower left, offset 48px from each edge, sits the single h1 across two lines: "We are Signalfield" at display size, with a smaller line inside the same heading element, "The Creative Company", at 24px. Under it, a welcome line at 16px, colour #989898: "Welcome to Signalfield, the home of bold brands". A scroll cue at the lower right reads "Scroll" in 11px monospace uppercase with a 1px vertical line of 48px beneath it. Headline entrance classes were measured in the stylesheet as a fade of 250ms linear with delays of 1000ms and 1300ms, applied by script and never observed as a timed entrance; implement the headline and welcome line with exactly those values, fading from opacity 0 to 1, forwards, and under reduced motion show them immediately. No other hero motion was recorded; the scroll cue does not bounce.

## Intro statement

A light section, background #ffffff, containing one large statement at 32px, max-width 980px: invented copy stating that the studio is a creative company of more than two hundred people in five studios, helping ambitious brands be seen, heard, and remembered. Below it a pill button "See our work", black background, white text, height 48px, padding 0 28px, with the underline-link treatment on its label. The statement reveals with the opacity pattern rendered across the page: 167ms linear, with sibling elements delayed by 333ms. Keep the reveal subtle; no translation was rendered for this block.

## Work grid

Headed "Our work" at 56px with a monospace eyebrow "Selected projects". The grid holds twelve tiles at desktop in three columns with 16px gaps; five featured tiles are moving-image placeholders and the rest are still placeholders, mirroring the reference structure of five featured projects each shipped in portrait and landscape mirrors. Tile aspect ratios alternate 4:5 and 16:10. Each tile carries a caption row beneath: client name at 16px weight 500 left, discipline at 12px monospace right, for invented clients such as Lumen Social, Vector Cloud, Wanderstay, Owlclass, Ridehail, Songstream, Searchlight, Notely, Streamflix, Athletica, Chatloop, and Fizzpop, ending with a final tile reading "And many more". Hover behaviour is measured and specific: an inner media frame scales from 0.70 to 1.00 and its corner radius shrinks from 10px to 2px over 250ms with cubic-bezier(0.85,0,0.85,1), switching to cubic-bezier(0.15,0,0.15,1) while hovered; a white wash fades to rgba(255,255,255,0.10) over 167ms linear, deepening to rgba(255,255,255,0.05) at 83ms while active; the caption label colour shifts over 167ms linear; and a 0.6px underline bar under the caption animates in over 200ms linear on group hover and out over 200ms linear when hover ends. Tiles are links with descriptive aria-labels naming the invented client and discipline. Below 768px the grid is one column and portrait mirrors are used; between 768px and 1200px, two columns.

## People and clients

"Our people" pairs a heading and the line that the studio is more than two hundred people across five studios with a wide placeholder labelled "Placeholder: studio team photograph", aspect ratio 21:9, and a pill button "Meet our people". "Our clients" follows on white: a sentence about long-term relationships with ambitious brands, a button "See our clients", and a wall of twenty-four invented client names at 28px in a wrapping flex row with 20px row gaps and 40px column gaps, colour #141414, each name separated by a 6px grey dot. Names fade in with the 167ms linear opacity pattern; no stagger value was rendered for the wall, so use a single 333ms delay for the whole block rather than inventing per-name timing.

## Services

"What we do" on black. Fifteen disciplines listed as full-width rows separated by hairlines of rgba(255,255,255,0.10), each row 72px tall, label at 40px uppercase left and an index number in 11px monospace right: Strategy, Brand Identity, Campaigns, Content and Social, Motion and Film, Environmental and Experience, Tone of Voice, Copywriting, Digital and Product, Employer Brand, Brand Systems, Creative Direction, Packaging, Illustration, Naming. Hovering a row was not separately measured; apply only the recorded 167ms linear colour shift from #989898 to #ffffff and the 200ms linear underline, nothing more. Under the list, a text link "Read about our services" and a smaller "Learn more" link, both with the underline treatment.

## Latest, thinking, and social

"Our latest" shows two conversation cards: a placeholder portrait labelled "Placeholder: speaker portrait", a title such as "Signalfield in conversation with the marketing chief of Owlclass", an invented guest name, and a circular play button overlaid with a spinning record ring that rotates a full turn over 20000ms linear infinite. The ring is a 120px circle with a 1px border and a 6px dot on its circumference so the rotation is visible; it pauses under reduced motion. "Our thinking" shows three article cards with invented headlines such as "Is your marketing strategy in a rut", "Do brands really need purpose", and "How to build a better brief", each with a category eyebrow and a "Read more thinking" link under the row. Cards use the 250ms scale and radius hover from the work grid. "Our world" is a social strip: six square placeholders labelled "Placeholder: social post", a line naming the fictional handle, and a button "See more on social". Feed items enter with the measured feed pattern, 500ms cubic-bezier(0,0,0,1) in and 250ms cubic-bezier(.7,0,1,1) out, translating on the vertical axis; the exact travel distance was not recorded, so use 24px and do not claim it as measured.

## Client quote

"What our clients think" centres one large quote at 36px, max-width 900px, invented copy describing the studio as a true partner that cares like an owner, attributed to an invented marketing chief at an invented client, with a link "Hear what our clients say about us". The quote block fades in at 167ms linear with a 333ms delay. No carousel exists here; it is a single static quote.

## Studio selector

"Our studios" presents five tabs labelled with invented short codes, PSB, NBR, KGM, OST, and HBR, for Port Sable, New Brindle, Kingsmere, Ostfeld, and Harbourton. The active tab is white text with the 0.6px underline held in its in state; inactive tabs are #989898. Below, a detail card, background #141414, radius 12px, padding 32px, shows the selected studio name at 32px, an invented street address written without a real postcode pattern, the contact address in mid-sentence copy such as "Reach the Port Sable team at portsable at signalfield.example on weekdays", and two text links, "Get directions" and "View more", both placeholder destinations. Previous and Next studio buttons, 44px circles, step through the five studios. In observation these controls could not be operated because they sat under a covering panel, so their behaviour is specified from the tab structure rather than from a witnessed interaction; switching updates the card content with the rendered widget pattern: the outgoing card wrapper animates over 383ms, rendered as linear, while the stylesheet value is cubic-bezier(.75,0,.83,1); use the rendered linear timing and note the discrepancy in a code comment. Supporting rendered values for this region include a 650ms translate at cubic-bezier(0.36,0.54,0,0.99) for sliding label rows, a 750ms width change at cubic-bezier(0.28,0,0,1) for a background panel, a 417ms scale at cubic-bezier(0.03,0,0,1) for a small marker, and a 333ms scale at cubic-bezier(0.38,0.02,0.41,0.98) delayed 400ms. Apply the 650ms slide to the tab label row and the 750ms width change to the card background panel; the marker and delayed scale belong to small decorative elements and may be omitted if the layout has no equivalent, rather than forced in.

## Contact call to action and footer

A contact section on white asks, in invented words, whether the visitor brand is ready for the next stage of its journey, at 56px, with two pill buttons: "Contact us" in black and "Start a project" as an outline pill. The footer is black, padding 72px 48px 40px. Top row: nav links Work, About, Careers, Contact, Home at 14px uppercase; social links labelled Social, Professional Network, Microblog, and Off Duty; and a press address written mid-sentence, for example "Press enquiries go to press at signalfield.example during office hours". Middle row: the five invented studio cities as a list. Bottom row: legal links Privacy Policy, Terms of Service, Sitemap, Cookie Settings; a copyright line with an invented year and the fictional studio name; a "Back to top" button that scrolls instantly, since no smooth-scroll timing was recorded; and a live clock in 11px monospace showing the visitor local time with a zone abbreviation, updating once per second. Footer links use the 167ms linear colour shift and the 200ms linear underline.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline fade | opacity 0 → 1, forwards | 250 / 1000 | linear | CSS measured |
| Page load | Hero welcome line fade | opacity 0 → 1, forwards | 250 / 1300 | linear | CSS measured |
| Scroll into view | Section blocks: opacity | 0 → 1 | 167 / 0 or 333 for siblings | linear | CDP rendered |
| Scroll into view | Staggered labels: opacity steps | 0 → 1 in steps | 0 / delays 100, 117, 150, 183, 216 | linear | CDP rendered |
| Hover group | Caption underline bar, in | scaleX 0 → 1 | 200 / 0 | linear | CSS measured |
| Hover end | Caption underline bar, out | scaleX 1 → 0 | 200 / 0 | linear | CDP rendered |
| Hover tile | Media frame scale and corner radius | 0.70 / 10px → 1.00 / 2px | 250 / 0 | cubic-bezier(0.85,0,0.85,1), hover state cubic-bezier(0.15,0,0.15,1) | CDP rendered |
| Hover tile | White wash background | transparent → rgba(255,255,255,0.10) | 167 / 0 | linear | CDP rendered |
| Active tile | White wash background | rgba(255,255,255,0.10) → rgba(255,255,255,0.05) | 83 / 0 | linear | CDP rendered |
| Hover | Label and link colour | #989898 → #ffffff | 167 / 0 | linear | CDP rendered |
| Continuous | Record ring rotation | 0deg → 360deg | 20000 / 0, infinite | linear | CDP rendered |
| Studio switch | Card wrapper out | shown → hidden | 383 / 0 | linear rendered; stylesheet cubic-bezier(.75,0,.83,1) | CDP rendered |
| Studio switch | Tab label row translate | offset → rest | 650 / 0 | cubic-bezier(0.36,0.54,0,0.99) | CDP rendered |
| Studio switch | Card background panel width | partial → full | 750 / 0 | cubic-bezier(0.28,0,0,1) | CDP rendered |
| Studio switch | Small marker scale | small → full | 417 / 0 | cubic-bezier(0.03,0,0,1) | CDP rendered |
| Studio switch | Decorative element scale | small → full | 333 / 400 | cubic-bezier(0.38,0.02,0.41,0.98) | CDP rendered |
| Feed or overlay enter | Feed surface translate | offset → rest, forwards | 500 / 0 | cubic-bezier(0,0,0,1) | CSS measured |
| Feed or overlay exit | Feed surface translate | rest → offset, forwards | 250 / 0 | cubic-bezier(.7,0,1,1) | CSS measured |
| Label swap | Vertical label translate, first phase | rest → -100% | 133 / 0 | cubic-bezier(0.75,0,0.85,1) | CDP rendered |
| Label swap | Vertical label translate, second phase | 100% → rest | 333 / 0 | cubic-bezier(0.75,0,0.85,1) | CDP rendered |
| Utility classes | Generic transitions on colour, opacity, transform, size | rest → hover | 150 / 0 | cubic-bezier(0.4,0,0.2,1) | CSS measured |
| Utility class | Long duration override where applied | rest → hover | 500 / 0 | cubic-bezier(0.4,0,0.2,1) | CSS measured |
| Hero film | Showreel playback and duration | not recorded | not recorded | not recorded | live |
| Studio controls | Previous, Next, and city tab operation | not operated in observation | not recorded | not recorded | live |
| Header links | Work and About hover | no visible change | not recorded | not recorded | live |

Notes on reconciliation: the dominant rendered pattern is fast linear micro-motion, 167ms opacity and colour changes with 333ms sibling delays, plus 200ms linear underlines rendered eleven times. The 250ms tile scale with its paired easings, the 20000ms record rotation, and the studio-region values at 383ms, 650ms, and 750ms were all rendered and govern over stylesheet values where they differ, notably the widget wrapper, rendered linear against a stylesheet cubic-bezier(.75,0,.83,1). The hero fade delays of 1000ms and 1300ms come from measured stylesheet classes that script applies; they were not witnessed as a timed entrance, so they are labelled CSS measured, not rendered. A 30000ms cookie-dialog ticker exists in the stylesheet and is deliberately excluded as consent-tool chrome. The showreel and five featured project films are script-loaded; no duration, poster behaviour, or playback timing was recorded, and the hero was observed as a static black field.

## Responsive

Breakpoints at 768px, 834px, 1194px, 1440px, and 1728px, with hover-only rules gated behind a hover-capable media query so touch devices never stick in a hover state. At 390px wide the display headline renders at 36px, there is no horizontal overflow, and the page scroll height is roughly five thousand pixels. Below 768px the header keeps wordmark, Contact, and menu button only; section padding drops to 72px; headings drop to 32px; the work grid is one column using portrait placeholders; services rows shrink to 24px labels with 56px row height; the client wall names drop to 20px; studio tabs scroll horizontally in one row; and the footer stacks into one column with the clock above the legal links. Between 768px and 1200px the work grid is two columns and the thinking cards stack. The record ring shrinks to 88px below 768px but keeps its 20000ms rotation. Touch targets are at least 44px tall, including studio tabs and footer links.

## What does not exist

- No prices, fees, budgets, rate cards, currency symbols, or checkout anywhere on the page.
- No real client logos, real client names, real project stills, real portraits, or real social posts; every visual is a labelled placeholder and every name is invented.
- No playable showreel file and no recorded film duration; the hero must read as a finished black field with headline, welcome line, play button, and scroll cue.
- No contact form, phone number, or real postal address; contact routes are placeholder links and fictional example addresses in mid-sentence copy.
- No accent colour, gradient, drop shadow system, or rounded card language beyond the 10px tile radius and pill buttons; the palette is black, white, and grey only.
- No carousel on the quote section, no pricing toggle, no language switcher, and no theme toggle.
- No cookie ticker reproduction, despite its measured 30000ms stylesheet value, because it belongs to the consent tool.
- No invented timings: showreel playback, studio control operation, header background change, and back-to-top scrolling are explicitly not recorded.

## Build

Build as a single static page with semantic HTML, one stylesheet using the colour tokens above as custom properties, and a small script for four behaviours: intersection-observer reveals using the 167ms linear opacity pattern with 333ms sibling delays and the stepped 0ms-duration label fades at 100, 117, 150, 183, and 216ms delays; the studio selector switching five invented studios with the 383ms wrapper, 650ms label slide, and 750ms panel width values; the full-screen menu overlay using the 500ms in and 250ms out feed pattern; and the footer clock updating once per second. Tile hover, underline, wash, and colour effects are pure CSS using the table values, gated behind a hover-capable media query. The record ring is a bordered circle with a dot, animated by the 20000ms linear infinite rotation keyframes. A free alternative for reveals is the Motion library or GSAP, configured to the exact table values rather than library defaults; plain CSS plus an intersection observer is sufficient and preferred. All placeholder boxes share one class: muted fill, 1px dashed border, centred 13px monospace caption. Keep the script under 350 lines and require no framework, font download, or external asset.

## Verify

- Exactly one h1 containing both headline lines, and heading order never skips a level.
- At 1440px and 390px widths there is no horizontal scrollbar; the mobile headline measures 36px.
- Hero headline and welcome line fade in at 250ms linear with 1000ms and 1300ms delays, and appear instantly under reduced motion.
- Work tile hover scales the media frame from 0.70 to 1.00 and tightens radius from 10px to 2px over 250ms, with the wash at 167ms and the underline at 200ms linear in both directions.
- The record ring completes one rotation in 20000ms and stops under reduced motion.
- Studio tabs and Previous and Next buttons switch all five invented studios by mouse and keyboard, with the 383ms, 650ms, and 750ms values applied.
- Section reveals use 167ms linear opacity with 333ms sibling delays; no element translates except feed and overlay surfaces at 500ms in and 250ms out.
- Search the finished page for currency symbols, prices, real client names, real city studio addresses, and real domains: zero results. Every image position is a labelled placeholder.
- The footer clock ticks once per second and Back to top returns to the hero without a recorded smooth-scroll claim.
