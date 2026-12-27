---
title: Northlight Brand Studio
sourceUrl: https://www.247studio.co
siteType: agency
author: tole
tags: branding, agency, portfolio, monochrome, editorial
---

# Northlight Brand Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional brand-and-digital-product studio called Northlight. Work as if handing over a polished marketing site: semantic, accessible, responsive, and quiet in its motion. Every name, person, project, price, and sentence below is invented for this build; do not substitute any real company, client, or copy.

## Goal

Build one long, monochrome, editorial agency homepage that sells strategy, branding, interface design, and web development as one joined-up service. The page must feel like a printed annual report that happens to move: huge grotesque headlines, tiny uppercase mono labels, hairline rules, dotted texture, large grey media tiles with rounded corners, a filterable strip of seven case studies, an expanding four-row services accordion, animated proof numbers, a testimonial slider, two journal cards, and a dark footer with a project-enquiry form. A visitor should be able to scan the whole offer in one scroll, filter the work, open each service, step through testimonials, and start an enquiry without leaving the page.

## Rules

- Fictional content only. Use the invented names and copy in this specification. Contact addresses use the `.example` domain, for example `hello@northlight.example` and `join@northlight.example`. Links that leave the page point to `https://northlight.example/` placeholders or to in-page anchors.
- Media is never real photography or video. Every image or film area is a labelled placeholder box: a flat grey panel with a small mono caption such as `[ Case film — placeholder ]`, a subtle dot pattern or diagonal hatch, and the correct aspect ratio. No external image URLs, no stock libraries, no generated pictures.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind, even as decoration.
- Monochrome only. The seven measured greys in §1 are the entire palette; project tiles may vary only in grey value and pattern density. No accent colour, no gradients except a black-to-transparent scrim over media placeholders where specified.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; either leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop the logo marquee, the rotating-device hint, and all entrance movement; keep content fully visible without animation.
- Keyboard and touch parity: filters, accordion rows, testimonial controls, copy buttons, and the enquiry form all work by keyboard with a visible focus ring; nothing important is hover-only.
- One page only. Navigation items scroll to sections on this page; case-study and article cards are links to `#work` / `#journal` anchors, not separate routes.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Page background, light sections: `#fafafa`
- Raised container / tile fill: `#f0f0f0`
- Hairline stroke, dividers, inactive tracks: `#e0e0e0`
- Muted mono labels, dot pattern on light: `#999`
- Body copy on light, secondary button text: `#666`
- Dark container fill, scrim base: `#1e1e1e`
- Near-black: dark-section background, headline ink on light: `#141414`

Dark sections invert the same scale: background `#141414`, containers a translucent `#1e1e1e`, headlines `#fafafa`, body copy `#999`, hairlines a translucent mid-grey. Buttons are pills or small rounded rectangles that invert on hover (light button darkens, dark button lightens) rather than changing hue.

Typography is described by character, not by named proprietary faces. Three voices:

1. **Display grotesque** — a tight, neutral, neo-grotesque sans with even stroke weight, used at very large sizes for headlines. Desktop scale: H1 `5.125rem`, H2 `4rem`, H3 `3rem`, H4 `2.25rem`, H5 `1.5rem`, line-height about `1.06`. Mobile scale: H1 `2.25rem`, H2 `2rem`, H3 `1.75rem`, H4 `1.5rem`, H5 `1.25rem`. Headlines are sentence case, never uppercase, with tight letter-spacing and balanced wrapping.
2. **Body sans** — a clean humanist sans for paragraphs and buttons. Large body `1rem` desktop / `0.9375rem` mobile, medium `0.875rem` / `0.8125rem`, small `0.75rem`. Paragraphs are short, two to four lines, in `#666` on light and `#999` on dark.
3. **Mono label** — a legible monospace for eyebrows, tags, numbers, dates, and form labels, always uppercase with slight tracking (`0.03rem`–`0.04rem`). Sizes `0.75rem`, `0.625rem`, and a tiny `0.5rem` desktop step (`0.6875rem` / `0.625rem` / `0.4375rem` on mobile). Mono labels carry the page's rhythm: section indices, `[ 7 ]` counters, tag chips, and stat captions.

Geometry: base spacing unit `0.25rem`; desktop grid gap and page padding `1.25rem`, mobile `0.5rem` gap and `1rem` padding. Corner radii are small and consistent: `0.125rem`, `0.25rem`, `0.375rem`, `0.5rem`, `0.75rem` — tiles and cards use the middle steps, chips and inputs the small steps, nothing is fully round except small icon buttons and the progress dots. Borders are 1px hairlines in `#e0e0e0` on light. A faint dot-grid texture (dots in `#999` on light, `#666` on dark) sits behind hero and stat areas at low opacity.

## §2 Fixed header and navigation

A fixed header floats inset from the viewport edges: `1.25rem` from top, left, and right on desktop, `1rem` on mobile, height about `2.75rem`, above all content. It is not a solid bar; it is a row of separate pill-shaped, backdrop-blurred containers with hairline borders and a translucent `#f0f0f0` fill, so page content slides visibly beneath the gaps.

Left pill: the wordmark `Northlight®` as a text logo (display grotesque, bold, with a small ® superscript), linking to the top. Centre pill (desktop only): four nav items — Work, Services, Studio, Journal — each rendered as a doubled label inside an overflow-hidden slot so the word rolls upward on hover, revealing an identical copy beneath. The Services item is a button that opens a dropdown panel under the header: a blurred, bordered, rounded panel listing the four services with mono indices `01`–`04`; it opens and closes with the measured 300ms height/background transition in §8A. Right pill: a language toggle `EN / PL`-style pair of mono buttons (use `EN` and `DE` as fictional locales; switching only moves the active underline, it does not translate the page) and a dark call-to-action button `Start a project?` with the same rolling-label hover. A small square icon button at the far right toggles the dark theme for the whole page (light `#fafafa` ground versus dark `#141414` ground, same layout); the toggle swaps a sun/moon placeholder glyph.

On mobile the centre nav collapses: wordmark pill left, `Start a project?` button and a square menu button right. The menu button opens a full-width blurred panel under the header with the four nav items stacked large, the language pair, and contact emails at the bottom. The panel uses the same 300ms transition family; its exact open/close choreography beyond that is not recorded.

## §3 Hero

The hero fills the first viewport on the light ground with the dot texture. Top-left, under the header, a mono eyebrow: `BRAND STRATEGY — IDENTITY — DIGITAL PRODUCTS`. The H1 is enormous, two to three lines, left-aligned, occupying most of the width: “A trusted partner in building brands that hold their ground.” Directly beneath, a row with a circular `Play` button (small dark disc, triangle glyph, mono `PLAY` label beside it) and a short paragraph in `#666`: “Made by people. Built to perform. We help companies at every stage stand out and reach customers with brands rooted in strategy and an honest character.”

Below that, a wide 16:9 media placeholder labelled `[ Studio showreel — placeholder ]` spans the content width with rounded corners; the Play button scrolls it into view and toggles a fake playing state (caption changes to `[ Showreel playing — placeholder ]`, progress hairline fills). No real video element with external sources; a labelled box with a progress bar is enough.

Under the showreel, a logo marquee: a single row of eight fictional client wordmarks set in the display grotesque at H5 size, greyscale, separated by wide gaps, duplicated once so the track can loop seamlessly. The track translates from `0` to `-50%` over the measured 200000ms linear infinite loop in §8A and pauses on hover. Wordmarks are plain text: Alder & Co, Fernbank, Kite Systems, Marbleline, Ostara Health, Pell & Sons, Quarry Labs, Vantage Food.

## §4 Intro statement and services teaser

A statement section on light ground. A mono eyebrow `WHAT WE DO`, then an H1-scale statement, three lines maximum: “Strategy, design and development. We build digital products that work for our clients' growth.” To its right (stacked below on mobile) a paragraph: “We help companies find a direction and give it form.” and a pill link `See our services` with an arrow glyph, scrolling to §6. Generous vertical padding; a hairline rule closes the section.

## §5 Selected work

Dark section (`#141414` ground) so the tiles glow against it. Header row: mono eyebrow `SELECTED WORK`, H2 `Selected work`, and a filter row of mono pill buttons: `All [ 7 ]`, `Branding`, `UX / UI`, `Dev`. Filtering is instant state change with the measured 300ms opacity/translate tile transition; non-matching tiles leave the grid, matching tiles re-flow. The active filter pill inverts.

Seven case tiles in an asymmetric editorial grid: alternating wide (roughly two-thirds) and narrow (one-third) tiles, each a rounded media placeholder (aspect ratios vary between 16:10 and 4:5) with a scrim at the bottom on mobile, a mono tag row (`STRATEGY · BRANDING · UX / UI` combinations), an H3 project headline, the fictional client name, and a `View case` mono link with an arrow. On hover (desktop) the placeholder's inner pattern shifts diagonally by a few pixels and a second, inverted copy of the tile artwork fades/slides in — the measured 300ms translate/opacity swap in §8A — while the headline rolls like the nav labels. The seven invented cases:

1. “One shared language for business, education and space.” — Alder & Co — Strategy, Branding, UX / UI.
2. “Every data point matters.” — Kite Systems — UX / UI, Dev.
3. “A new dimension for orbital missions.” — Quarry Labs — UX / UI, Strategy, Branding.
4. “Where creativity takes the stage.” — Fernbank Festival — Strategy, Branding.
5. “Technology in a new light.” — Marbleline — Strategy, Branding.
6. “An ERP system for an ambitious business.” — Pell & Sons — Strategy, Branding, UX / UI, Dev.
7. “Modern law in a changing world.” — Vantage Legal — Strategy, Branding.

Under the grid, a centred pill link `See all work`. Tile placeholders are labelled `[ Case image — placeholder ]` with the client name; grey values step through the palette so the grid reads as a tonal collage, never colour.

## §6 Capabilities accordion

Light section. Eyebrow `CAPABILITIES`, H2-scale statement: “Different skills. One way of thinking.” followed by a paragraph: “We build brands as coherent systems — from strategy and narrative, through identity, to digital experience. Design and technology that drive your business forward.”

Then four full-width accordion rows, each a bordered rounded container. Collapsed row: mono index `01`–`04`, H2 service name, and a plus/minus icon button at the right. Expanded row reveals: a row of mono tag chips, a paragraph, and a pill link. Only one row open at a time; opening animates height and background with the measured 300ms family, and the row background deepens on hover with the measured 600ms overshoot-eased background transition in §8A. The four services:

1. **Brand strategy and consulting** — chips: Brand audit, Strategy workshops, Positioning, Strategy. Copy: “A strong brand starts with strategy. We help you find the right direction, stand out, and build an advantage that lasts for years.” Link: `See how we set direction`.
2. **Branding / Rebranding** — chips: Logo, Design system, Typography, Brand manual. Copy: “Attention is today's most valuable currency. We create brands that earn it and turn it into a real advantage — from first contact to the decision to buy or invest.” Link: `See how we build character`.
3. **UX / UI design** — chips: Information architecture, User journeys, Responsive design, UX workshops. Copy: “We don't design websites just to look good. We design them to do a job — build the brand, organise the message, and turn attention into action.” Link: `See how experiences are made`.
4. **Web development** — chips: Frontend apps, Server rendering, Content management, E-commerce. Copy: “Good development should do more than implement a design. Design and technology sit in one team, so the site is fast, easy to manage, and ready to grow.” Link: `See how we ship solutions`.

Above the accordion, a summary strip lists the four services as numbered mono rows `01 Brand strategy…` through `04 Web development` with a `Start a project` pill at the end, mirroring the accordion for quick scanning.

## §7 Studio, stats, and principles

Dark or light section (keep light; the testimonials provide the next dark beat). Eyebrow `STUDIO`. H1-scale statement: “A human perspective. From the start.” Paragraph: “For twelve years we have worked with brands across industries — from start-ups to companies the market has known for decades. We lead them through the whole process: strategy, identity, product, launch. We take responsibility for the whole — from the direction we choose together to its delivery.”

Three stat blocks in a row, each a huge display number with a mono caption: `12 years` / `Building brands`; `290+` / `Projects delivered`; `+150%` / `Conversion after redesign`. Numbers count up from zero when scrolled into view. The count-up duration was not separately recorded; use the measured 850ms overshoot-eased web-animation row in §8A as the nearest recorded long animation and note the substitution in a comment. Do not invent a different figure.

Then an H2: “How we think matters for what we create.” and three principle rows, each with a mono index (`01 .`, `02 .`, `03 .`), an H3 headline, and a paragraph, separated by hairlines:

1. “A complete approach and a proven delivery process.” — “Strategy, identity, product and launch in one place. We have run the same process for a decade — you know what happens at each stage and what you receive at the end.”
2. “Good form follows good decisions.” — “First we look for meaning, then we give it shape. Before designing, we learn your business, market and competition, so every decision is justified by strategy and business goals, not aesthetics alone.”
3. “We respect your budget.” — “Scope, costs and expectations are set clearly. You choose the model — fixed price or hourly rate. You pay in stages and can stop after any of them. The deadline is in the contract, not in an email.”

## §8 Testimonials slider

Dark section. Eyebrow `TESTIMONIALS` in mono, then a large slider: one testimonial at a time, quote set at H3–H4 size in `#fafafa`, attribution beneath (fictional name, role, company), a small portrait placeholder box (`[ Portrait — placeholder ]`, 2:3 aspect) that slides/scales with the measured 300ms photo-size transition, a `Play` button for a fake video testimonial, and a `View case` link. A numbered scale `01`–`09` runs along the bottom: the active number is highlighted, a progress track segment grows with the measured 500ms flex-grow transition, and clicking a number jumps to that testimonial. Previous/next arrow buttons sit at the sides. Nine fictional testimonials; write nine short quotes in the same register, for example:

1. “Simply good to work with. Even when we had to push back on their notes, it happened in a great atmosphere. Their openness and creativity at every meeting impressed us.” — Marta Ellison, Head of Marketing, Kite Systems.
2. “Working with Northlight is more than branding. It is a process that changes how we see our own company. We felt looked after from the first meeting.” — Jonas Feld, CEO & Founder, Fernbank.
3. “The strategy workshops mattered most. They understood exactly what we wanted to achieve and what to leave alone.” — Priya Nair, Founder, Ostara Health.
4. “From the first meeting they understood where we were and where we wanted to go. Strategy, identity, merchandise, site — everything is coherent and fresh.” — Tomas Lindqvist, Founding Partner, Marbleline.
5. “We were seen as a garage company while the numbers put us in the world's top three. They talked us into a total change and a real risk, and it paid off.” — Elena Voss, Founder, Quarry Labs.
6. “A great experience. The graphic standard of their work fully met our expectations and stood out from the competition.” — David Okafor, Founder, Pell & Sons.
7. “We needed a refreshed image and a new tone without losing our heritage. They researched the industry and brought fresh ideas that kept the same message in a new form.” — Sofia Marchetti, Head of Global Marketing, Vantage Food.
8. “We wanted an identity that speaks to craft and design. They captured our essence and let us launch from a strong foundation.” — Henrik Dahl, CEO, Alder & Co.
9. “We came for a new key visual and left with a complete rebrand. Quality and visual consistency now shape how the market sees us.” — Anna Kowal, CEO, Vantage Legal.

Slide change cross-fades quote and portrait with the measured 500ms opacity family; the exact slide travel distance is not recorded, so keep movement to opacity plus a small translate using that same row.

## §8A Motion Table

Measured rows only. “Rendered” means observed running in a real browser at desktop 1440×900 and/or mobile 390×844; “CSS” means read from the site's own stylesheets; “JS” means a literal in its scripts. Unobserved behaviour is listed as not recorded and must not be given invented timings.

| # | Trigger / element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| 1 | Page load, client logo marquee | Track translates `0 → -50%`, loops forever, pauses on hover | 200000ms | linear | Rendered, both viewports |
| 2 | Hover/focus on nav pills, buttons, links | Colour, background, border colour swap; doubled label rolls up | 300ms | cubic-bezier(0, 0, 0.2, 1) | Rendered, both viewports |
| 3 | Header dropdown / menu panel, form fields, testimonial scale | Height, background, border, colour transitions | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, both viewports |
| 4 | Case tile hover | Artwork copy slides/fades in (translate + opacity), photo frame resizes | 300ms | ease-out family, cubic-bezier(0, 0, 0.2, 1) | Rendered, desktop |
| 5 | Scripted entrance / reveal animations across sections | Opacity/transform entrances driven from scripts | 300ms typical | cubic-bezier(0.25, 0.1, 0.35, 1) | Rendered + JS literal ease `[0.25, 0.1, 0.35, 1]` |
| 6 | Accordion row / card hover | Background colour deepens with a slight overshoot settle | 600ms | linear overshoot curve peaking at 1.027 then settling to 1 | Rendered + CSS custom easing |
| 7 | Testimonial change, overlay scrims | Opacity cross-fade; progress segment flex-grow | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, both viewports |
| 8 | Accordion content reveal | Height/overflow expansion of opened row | 350ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered, both viewports |
| 9 | Small toggle / theme switch | Scripted scale/position settle | 200ms | ease-out | Rendered, both viewports |
| 10 | Media placeholder fade-in | Placeholder opacity fade as media “loads” | 125ms | ease-out | Rendered, both viewports |
| 11 | Media control overlay | Overlay opacity in/out | 250ms | ease / ease-out | Rendered, both viewports |
| 12 | Long scripted settle (stat count-up substitute) | Overshoot-eased growth to final value | 850ms | linear overshoot curve peaking about 1.12 | Rendered, both viewports |
| 13 | Loading pulse (skeleton states) | Opacity dips to 0.5 at midpoint, loops | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) | CSS |
| 14 | Rotate-device hint icon | Rotates -90deg → 0 → -90deg, loops | 3200ms | ease-in-out | CSS |
| 15 | Default micro-transitions | Colour/opacity/transform catch-all | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS default |
| 16 | Stat count-up exact duration | — | not recorded | not recorded | Use row 12, noted in §7 |
| 17 | Hero headline entrance choreography | — | not recorded | not recorded | Keep static or row 5 |
| 18 | Page-to-page transitions | — | not recorded | not recorded | Single page; none built |
| 19 | Cursor-follow effects | — | not recorded | not recorded | Do not add |

Script literals also present but not separately attributed to a visible element: durations of 200ms, 300ms, 350ms, 450ms, 500ms, 800ms, 1000ms, 1400ms, delays of 400ms and 800ms, spring stiffness values 300/500/550 with damping 25/30/50, and an ease of `[0.4, 0, 0.1, 1]`. Prefer the rendered rows above; use these literals only where a row already matches.

## §9 Journal

Light section. Eyebrow `JOURNAL`, H2: “We share knowledge that builds brands.” Two article cards side by side (stacked on mobile), each a bordered rounded container with the 600ms hover background from §8A, a mono category row (`Business · Design` / `Brand strategy`), an H3 title, a two-line excerpt, a mono date, and a `Read article` link:

1. “How to show the value of a premium product that the spec sheet cannot.” — “Designing a premium brand should not start with elegant type, a restricted palette, or a photography style.” — 16.12.2026.
2. “Brand architecture — when does a product need its own brand?” — “A new product does not always need a new brand. A separate name, logo, or site can look like a natural next step, but each carries strategic, organisational, and financial consequences.” — 17.11.2026.

Under the cards, a pill link `See all articles`.

## §10 Footer and enquiry form

Dark footer (`#141414`). Top row: H2 “Build a brand with us that genuinely supports your business.” and a large `Let's talk` pill button that opens the enquiry form panel (below). Contact columns in mono/body mix: Office — “14 Harbour Lane, Northport” (fictional address); phone `+48 500 000 000` style fictional number presented as plain text with a copy button; General enquiries `hello@northlight.example` with copy button; Careers `join@northlight.example` with copy button. Copy buttons swap their label to `Copied` briefly; the label-swap timing is not recorded, so keep it tied to the 300ms colour family. Social row: five plain text links labelled `Social A` through `Social E`, each pointing to `https://northlight.example/`. Bottom row: `Privacy policy` and `Cookie settings` as inert text links (no banner or settings panel is built), a `Back to top` button, and the line `©2016 — 2026 Northlight® Studio. All rights reserved.`

Enquiry form panel (opened from `Let's talk` or any `Start a project?` button; a bordered, blurred, rounded overlay panel, not a separate page): heading `Let's talk`; fields — Email address (required), Scope of cooperation (four toggle chips matching the four services), Estimated budget (required, four radio pills: `30–70k`, `70–150k`, `150–250k`, `250k+`, currency-neutral), Description (required textarea), a hidden honeypot field labelled `Do not fill this field` that stays invisible to humans, and a consent checkbox with the sentence “I agree to the processing of my personal data to handle this enquiry, in line with the Privacy policy.” Submit button `Send`. On submit with valid fields, replace the form with the message `Message sent`. Validation errors use plain text under fields; error colour is not part of the measured palette, so mark errors with bold text and an icon glyph, not a new hue. Field focus/hover borders use the 300ms colour transition.

Rotate-device hint: on coarse-pointer landscape screens narrower than the desktop breakpoint, show a centred overlay with the rotating phone glyph (3200ms loop, §8A row 14) and the text “Rotate your device. This site works best in portrait.” Dismisses automatically in portrait.

## Responsive

Breakpoints measured in the stylesheets: `40rem`, `48rem`, `64rem`, `80rem`, `96rem`, with the main layout switch at `80rem` (desktop header, multi-column grids, hover artwork swaps) and type stepping down below it. Desktop was rendered at 1440×900 (page height about 9242px) and mobile at 390×844 (about 12192px); treat those as the two verified sizes. Between them, grids collapse progressively: work tiles go from asymmetric two-column to single column, stats from three-across to stacked, journal cards stack, accordion rows keep full width with smaller H2 names, testimonial portrait moves above the quote, and the footer columns stack. Hover-only artwork swaps become always-visible scrims on touch. Fluid spacing uses container-relative clamps in places, so exact intermediate widths are not verified — keep the layout fluid rather than pixel-locked, and do not claim tablet-specific designs. The marquee, filters, accordion, slider, and form must all remain fully usable at 390px wide with no horizontal scroll.

## What does not exist

- No colour anywhere: no accent hue, no coloured logos, no coloured error states, no gradient brand washes.
- No real photography, video files, or external media; placeholders only, as specified.
- No cookie/consent banner, settings panel, chat widget, newsletter pop-up, or exit-intent modal.
- No separate pages: no case-study detail, article page, about page, or careers page is built; cards link to anchors.
- No pricing table, checkout, cart, account, login, search, or booking flow. Budget figures exist only as form radio options.
- No cursor-follow, magnetic-button, parallax-scrolling, or page-transition effects; none were recorded.
- No map, no embedded social feeds, no third-party widgets of any kind.
- No invented motion timings beyond §8A; rows marked not recorded stay static or reuse the noted measured row.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JS is ideal; a small component framework is acceptable if the output is equivalent). Structure: fixed header, hero with showreel placeholder and marquee, statement, dark work grid with filters, capabilities accordion, studio/stats/principles, dark testimonial slider, journal, dark footer with enquiry overlay, rotate-device overlay. Implement theme toggle (light/dark grounds), filter state, single-open accordion, testimonial index with numbered scale, copy-to-clipboard buttons, count-up stats on intersection, form validation with success state, and reduced-motion handling. Use CSS custom properties for the seven palette values and the type scale; use the exact durations/easings from §8A as named variables so they can be audited. All interactive elements are real buttons/links/inputs with labels and focus rings. Placeholder media boxes carry visible mono captions and `role="img"` with descriptive `aria-label`s.

## Verify

- Palette audit: search the built files for hex values; only the seven §1 values appear.
- Motion audit: every transition/animation duration and easing matches a §8A row; no invented millisecond values; marquee loops seamlessly and pauses on hover; reduced-motion stops loops and entrances.
- Content audit: no real brand, client, person, or domain names anywhere; emails end in `.example`; outbound links go to `https://northlight.example/` or anchors; no cookie banner markup exists.
- Interaction checks at 1440×900 and 390×844: header dropdown and mobile menu open/close; work filters show 7 / correct subsets per tag; accordion keeps one row open; testimonial scale 01–09 jumps and highlights; stats count up once; copy buttons report `Copied`; form validates required fields and shows `Message sent`; theme toggle inverts grounds without layout shift; no horizontal scroll at 390px.
- Accessibility checks: full keyboard traversal with visible focus, accordion and slider expose expanded/selected state, form fields have labels, placeholder media has text alternatives, contrast of body copy on both grounds is readable.
