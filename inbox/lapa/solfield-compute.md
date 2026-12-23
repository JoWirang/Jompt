---
title: Solfield Compute — Sunlight to Servers
sourceUrl: https://www.rune.energy/
siteType: Landing Page
author: tole
tags: solar, compute, infrastructure, landing, marquee
---

# Solfield Compute — Sunlight to Servers

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional infrastructure company. Work from this specification alone. Recreate the layout, hierarchy, interaction behaviour and motion character described here with original fictional copy, original placeholder artwork and no borrowed brand assets, names, addresses or claims.

## Goal

Build one long, quiet, editorial landing page for **Solfield Compute**, a fictional company that places modular server pods beside utility-scale solar fields so computing capacity can be switched on where power is already being generated. The page must feel like an engineering instrument panel crossed with a poster: warm off-white paper, near-black ink, one acid-yellow highlight, small monospace telemetry labels, enormous uppercase display type, hairline rules, square corners everywhere except one pill-shaped contact button, and a single wide line-art illustration of a solar field held behind the hero copy. The argument is made in four moves only — hero claim, thesis with five numbered benefits, a five-cell stat grid, and a contact block with a scrolling supporter marquee. Nothing else. The restraint is the design: no cards with shadows, no gradients except the measured highlight bars and the hero top fade, no photography, no icons beyond a hamburger glyph and small square markers.

## Rules

- One page, four sections, in this order: hero, thesis, capacity stats, contact. Do not add pricing tables, testimonials, FAQs, blog teasers, logo walls beyond the marquee, or a newsletter form.
- All copy is fictional and supplied in this specification. Use it verbatim where quoted; do not substitute real company names, real investors, real addresses or real performance claims.
- Media is labelled placeholder boxes only. The hero illustration is a wide placeholder panel labelled as line art of a solar field with server pods; draw it with simple inline shapes or a bordered box with a caption, never an external image.
- No cookie banner, consent dialog, age gate, newsletter pop-up or chat widget of any kind.
- Links use `.example` addresses only, for example `hello@solfield.example` and `https://solfield.example/careers`. Never use a real domain.
- Square corners throughout. The single exception is the pill contact button. No drop shadows, no rounded cards, no blurred glass panels.
- Motion is limited to the measured behaviours in §8A. Do not invent additional animation durations; anything not listed there either does not move or its timing is not recorded and must be left static.
- Respect `prefers-reduced-motion`: hero elements appear in their final state immediately and the marquee stops and becomes horizontally scrollable.
- The page must be fully readable with JavaScript disabled except for the benefit highlight cycling and the menu overlay, which degrade to static, visible content.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

- Paper background: `#f4f4f1` — warm off-white used for every section background and as text colour on ink.
- Ink: `#0a0a0a` — near-black for display type, body text, the menu button block and the primary pill button.
- Surface white: `#fff` — reserved, barely used; keep it for any small raised surface if one is needed.
- Acid highlight: `#eefc54` — the signature yellow-green used for headline highlight bars, benefit highlight sweeps and the small square marquee markers.
- Soft highlight tint: `#f9fec6` — pale wash of the accent, available for subtle fills.
- Pale green tint: `#e4ffd5` — secondary pastel, used sparingly if a tint is required.
- Pale blue tint: `#cefcff` — tertiary pastel, used sparingly if a tint is required.

Muted text, hairlines and inactive benefit rows are the ink colour at reduced opacity (roughly one-half for labels, roughly one-tenth for hairline rules, roughly one-fifth for inactive benefit text). Do not introduce additional hues. The overall impression must stay paper, ink and acid yellow; the three pastels are seasoning, not a rainbow.

### Type

Two type voices only, described by character rather than by name:

1. **Display / body sans** — a sturdy grotesque sans-serif with tight letter-spacing, used bold and uppercase for headlines and at regular weight for body copy. Headlines are set with letter-spacing around −0.03em and line-height around 0.96, so stacked lines nearly touch.
2. **Monospace** — a plain technical monospace for telemetry labels, section eyebrows, benefit numbers, the address block and footer links. Labels are uppercase, small, with letter-spacing around 0.08em.

Measured type scale (fluid, viewport-driven):

- Label (mono eyebrows, telemetry): 0.7rem.
- Body: 0.9rem, relaxed line-height around 1.625 where prose appears.
- Prose: 1rem.
- Sub-headline / marquee names: clamp(1.15rem, 1.7vw, 1.4rem), bold, uppercase, tracking about −0.03em.
- Lead (benefit rows, stat figures, thesis sub-head): clamp(1.5rem, 2.6vw, 2.1rem), bold, tracking about −0.03em to −0.04em.
- Section headline: clamp(2.4rem, 6vw, 4.6rem).
- Hero headline: clamp(2.75rem, 7.2vw, 5.4rem).
- Mega wordmark in the contact section: clamp(3.5rem, 12vw, 8rem).

Layout constants: page content is capped at 1800px in the header and hero, and at 1100px in the three lower sections. Horizontal gutter is clamp(1.25rem, 4vw, 3.5rem). Section vertical padding is clamp(3.5rem, 7vw, 5.5rem) top and bottom with the same gutter horizontally. Hairlines are 1px ink at low opacity. The header bar is 4.25rem tall.

## §2 Fixed header and full-screen menu

A fixed header sits above everything, transparent over the hero, its background colour transitioning when the page scrolls (see §8A). Inside the 1800px cap with the standard gutter, left-aligned, is a wordmark placeholder: a simple geometric mark (two opposing triangles forming an abstract bolt/leaf shape) followed by the word SOLFIELD in bold uppercase, about 1.9rem tall overall. It links back to the top of the page.

On the right, a horizontal pair: a plain text link "Start a project" at body size, then a square ink-black menu button, 2.5rem by 2.5rem, containing three thin horizontal paper-coloured lines stacked with 3px gaps, centred, each line 1rem wide and 1px tall. The button has no border radius and no label text; give it an accessible label "Open menu" that switches to "Close menu" when open.

Activating the button opens a full-viewport overlay in the paper colour, layered just below the header so the header controls stay visible and usable. The overlay content is bottom-aligned: a vertical navigation list with large gaps containing two links at section-headline size in the display style — "Careers" and "Contact" — followed well below by a small mono label reading "SUN→Si" (a fictional shorthand for sunlight to silicon; keep the arrow character). When closed, the overlay is fully transparent and ignores pointer events. When open, it is opaque and interactive. The hamburger lines morph into an X: the top line shifts down 4px and rotates 45 degrees, the middle line fades out, the bottom line shifts up 4px and rotates −45 degrees. Timing for the overlay fade and the line morph is in §8A. Pressing Escape or activating either link closes the overlay. Focus must be trapped sensibly while open and returned to the button on close.

## §3 Hero — full-viewport claim with telemetry

The hero occupies exactly one viewport height (100svh) on the paper background. Two layers: a background illustration layer and a sticky foreground copy layer.

**Illustration layer.** A wide placeholder panel representing fine line art of a solar field: rows of tilted panel rectangles receding to a horizon, a few low rectangular server pods among them, a large low sun disc, all drawn in thin ink lines on paper. On large screens it is anchored to the right, vertically centred slightly below middle, very wide (slightly wider than the content column, bleeding toward the right edge), at full opacity. On small screens it sits along the bottom, about 36% of the viewport height, at roughly 45% opacity, with a paper-coloured fade at its top edge so copy stays legible. The whole layer fades and scales in on load (§8A) and never intercepts pointer events. A soft paper gradient also fades down from the top of the hero (about 13rem tall) behind the header and telemetry.

**Telemetry row.** Near the top, below the header (top padding about 5.5rem), a two-column row of mono labels at label size with relaxed leading and 0.04em tracking, in muted ink. Left block, two lines: a clock placeholder "--:--" and "DC BUS · LIVE". Right block, right-aligned, five lines of fictional live readings, for example:

- "BUS 1240 VDC"
- "CLIPPED ABSORBED 9.8%"
- "CURTAILED ABSORBED 14.1%"
- "LOW-PRICED ABSORBED 27.6%"
- "LOAD 3.6 MW"

The right telemetry block is hidden on the smallest screens and appears from the small breakpoint upward. Both blocks fade up on load with the meta delay in §8A. The values are static fictional text; do not wire them to any real feed. A slowly ticking clock may replace "--:--" but its update interval is not recorded, so either leave the placeholder or update once per second without claiming fidelity.

**Headline.** Below the telemetry, offset down by about 5svh, a three-line uppercase display headline at hero size, each line kept on one line (no wrapping within a line), lines masked so they rise into place on load (§8A):

Line 1: "Fastest route"
Line 2: "to capacity."
Line 3: "100% solar." — with an acid highlight bar behind the text: a solid accent block covering roughly the lower 84% of the line height, extending slightly beyond the glyphs on each side, as if marked with a highlighter pen.

The copy column is capped at about 640px wide so the illustration owns the right half on desktop.

**Sub-headline.** Under the headline, a mono label block, maximum width about 34rem, relaxed leading, two lines: "Compute where the power is made." then "Skip the multi-year building project." It fades up after the headline lines (§8A). There is no hero call-to-action button; the only actions on the page are the header link, the menu and the contact pill at the bottom. Resist adding one.

## §4 Thesis — statement and five numbered benefits

Paper background, standard section padding, content capped at 1100px and centred.

**Statement row.** A two-column grid on medium screens and up (single column stacked on mobile), columns bottom-aligned, gap about 3rem. Left: a section headline, maximum width about 12 characters so it stacks into several short lines: "Every solar field is a sleeping data hall." Right: a small mono eyebrow "Deploy", and beneath it a bold uppercase lead-size sub-headline on two lines: "Weeks, not years." / "Forklift, not cranes." The sub-headline shrinks to fit its container width rather than wrapping mid-phrase.

**Benefit list.** Well below (about 5rem of space), an unstyled vertical list of five rows, gap about 1.75rem between rows. Each row is a baseline-aligned flex line: a mono number ("01" to "05") at label size with 0.08em tracking, then the benefit text at lead size, bold, tracking −0.03em, line-height about 1.15. Fictional benefit copy:

1. "Native DC feed straight from the field bus"
2. "One power-electronics stack, no transformer yard"
3. "A delivery, not a construction project"
4. "Factory-built pods, identical every time"
5. "Plug in and schedule work the same week"

**Active state.** Exactly one row is active at a time. Inactive rows are ink at roughly one-fifth opacity, their numbers at half opacity, and no highlight. The active row is full ink, its number at full opacity, and an acid highlight bar sweeps in behind its text from 0% to 100% width, covering about 82% of the line height, offset slightly downward like the hero highlight. As the visitor scrolls through the section, the active row advances through the list (scroll position drives which row is lit); the first row starts active. Colour and number opacity transition at one measured duration, the highlight sweep at another, both in §8A. Under reduced motion, transitions are removed and the active row simply changes. Rows are not links or buttons; do not make them clickable. On narrow screens the lead-size text may wrap to two lines; the number stays pinned at the baseline of the first line and the highlight must follow wrapped lines cleanly (cloned background per line fragment).

## §5 Capacity — five-cell stat grid

Paper background, standard section padding, 1100px cap. A mono eyebrow "Capacity today", then a section headline with a top margin, maximum width about 14 characters: "Bare metal, outdoors." (two stacked lines at large sizes).

Below, about 4rem of space, then a grid of five stat cells separated by 1px hairline gutters (achieve this with a 1px gap over a hairline-coloured background). Columns: one on mobile, two from the small breakpoint, five on large screens. Each cell has the paper background, padding about 2.5rem vertical and 1.5rem horizontal (slightly less horizontal on large screens), and contains three stacked elements: a mono eyebrow label, a lead-size bold figure with tight tracking, and a body-size muted explanation with relaxed leading. Fictional cells:

1. Eyebrow "Site works" — figure "6× leaner" — note "Per megawatt, against a conventional hall build."
2. Eyebrow "Cluster size" — figure "8 → 512" — note "Accelerators per deployment, sized to the workload."
3. Eyebrow "Contracted supply" — figure "60 MW+" — note "A further 900 MW under option."
4. Eyebrow "Fleet hours" — figure "32,000+" — note "Logged across three fictional regions."
5. Eyebrow "Availability" — figure "99.5%" — note "Target service level, available now."

Cells have no hover lift, no shadow and no border radius. The hairline grid is the entire decoration. Figures must not count up or animate; no such behaviour was measured.

## §6 Contact — mega wordmark, supporter marquee, footer row

Paper background, standard section padding, 1100px cap. This section doubles as the footer; there is no separate footer element.

**Top row.** A grid on medium screens and up: an auto-sized left column and a flexible right column, bottom-aligned, gap about 3.5rem. Left: the mega wordmark "SOLFIELD" at mega size in the display style, with a mono uppercase line beneath it at body size, tracking 0.06em, muted: "Sunlight to servers." Right: a mono eyebrow "Supported by", then the marquee.

**Marquee.** A horizontally scrolling strip, overflow hidden, with soft fade masks at both edges (transparent at the very edge, fully opaque from about 6% to 94% of the width). Inside, a track of max-content width containing two identical groups side by side; the track translates from 0 to −50% of its width in a linear infinite loop (§8A), so the second group seamlessly replaces the first. Each group is a row of eight fictional supporter names at sub-headline size, bold, uppercase, tracking −0.03em, never wrapping, each name followed by a small acid square marker about 0.55rem, with an inset hairline outline, and generous spacing (about 1.75rem) between items. Fictional names, in order: "Northbeam Ventures", "Copperline Capital", "Lowfield Partners", "Helio Trust", "Meridian Works", "Stonebridge Fund", "Alder & Co", "Vantage Grid". The duplicate group is hidden from assistive technology. Hovering or focusing within the marquee pauses the loop. Under reduced motion the animation is removed and the strip becomes horizontally scrollable instead.

**Contact pill.** Below the top row (about 3rem of space), a single pill button: ink background, paper text, fully rounded (999px radius), minimum height 2.75rem, padding about 0.65rem by 1.2rem, body-size medium-weight text, inline-flex with a small gap. Its label is the fictional address "hello@solfield.example" followed by a right-arrow character. It is a mail link to that address. On hover it lifts by 1px and its background lightens slightly from ink toward a dark grey; background, colour, border and transform all transition at the measured pill duration (§8A). A ghost variant (transparent background, hairline border that darkens to ink on hover) exists in the system but is not used on this page; do not add a second button.

**Footer row.** About 6rem below the pill, a top hairline rule, then a grid: left, an address block in mono label style, not italic, two lines — "Solfield Compute" / "12 Meridian Yard, Example City". Right, a row of mono label links with wide gaps, right-aligned on larger screens, stacked on mobile: "Careers", "Security", "Privacy policy", pointing to `https://solfield.example/careers`, `https://solfield.example/security` and `https://solfield.example/privacy`. Footer links transition colour on hover toward full ink; the exact hover timing beyond the general colour transition is not recorded separately. Nothing follows the footer row — no copyright line, no social icons, no back-to-top button.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Only measured timings appear below. Anything not listed is not recorded and must not be given an invented duration. Fractional durations that appear when a transition is interrupted and reversed mid-flight are artefacts of interruption, not separate design timings; implement the nominal durations only.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load (hero ready) | Hero illustration layer | Opacity 0 → 1, scale 0.96 → 1 | 1100 ms | 50 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load (hero ready) | Headline line 1 | Rises from translateY(110%) inside its mask, opacity 0 → 1 | 850 ms | 150 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load (hero ready) | Headline line 2 | Same rise and fade | 850 ms | 280 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load (hero ready) | Headline line 3 (highlighted) | Same rise and fade | 850 ms | 400 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load (hero ready) | Telemetry row | Fades up from translateY(12px), opacity 0 → 1 | 700 ms | 200 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load (hero ready) | Hero sub-headline | Fades up from translateY(12px), opacity 0 → 1 | 700 ms | 550 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll (active row changes) | Benefit row text colour | Inactive ink tint → full ink (and reverse) | 260 ms | 0 ms | ease |
| Scroll (active row changes) | Benefit number opacity | 0.5 → 1 (and reverse) | 260 ms | 0 ms | ease |
| Scroll (active row changes) | Benefit highlight bar | Background-size 0% → 100% width (and reverse) | 340 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll (page moves) | Fixed header | Background colour transition | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Menu button activation | Full-screen overlay | Opacity 0 → 1 (and reverse on close) | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Menu button activation | Hamburger lines | Translate ±4px, rotate ±45deg, middle line fades | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Contact pill | Background lightens, lifts translateY(−1px) | 160 ms | 0 ms | ease |
| Continuous loop | Supporter marquee track | TranslateX 0 → −50%, infinite | 42000 ms | 0 ms | linear |

Notes on motion character: the load sequence is a single choreographed cascade finishing about 1.25 seconds after it starts — illustration first, headline lines stamped up in quick succession, telemetry and sub-headline fading between and after them. All load animations fill forwards and run once. The marquee is deliberately slow; one full loop takes 42 seconds and pauses on hover or focus-within. Benefit highlighting is the only scroll-driven motion in the body; there is no parallax, no reveal-on-scroll fade for section headlines or stat cells, and no number count-up — those timings are not recorded because the behaviours do not exist. Under `prefers-reduced-motion`, load animations are removed with elements shown in final state, benefit transitions are removed, and the marquee stops.

## Responsive

- Breakpoints in use: small at 40rem, medium at 48rem, large at 64rem, plus a 760px query and a 1024px query for hero adjustments, and a landscape short-viewport query (landscape orientation, max-height 520px).
- Hero: headline size is fluid via clamp at every width. On large screens the illustration moves to the right half at full opacity; below that it drops to the bottom band at reduced opacity with a top fade. The right telemetry block appears only from the small breakpoint up. In short landscape viewports the hero headline clamp tightens (about 1.75rem to 2.6rem), top padding shrinks, telemetry is hidden entirely, and the illustration is confined to the lower-right.
- Thesis: statement grid is two columns from medium up, stacked below; benefit rows stay single-column at lead size, wrapping text where needed.
- Stat grid: one column on mobile, two from small, five on large. With five cells, the two-column layout leaves a single cell on the last row; keep the hairline gutters consistent rather than stretching it.
- Contact: wordmark and marquee stack on mobile (marquee full width below the wordmark), side by side from medium up. Footer row stacks on mobile with links left-aligned in a column; from small up it splits address left, links right.
- Header: wordmark left, link plus menu button right at every width; the "Start a project" text link remains visible on mobile.
- Menu overlay: navigation links stay at section-headline size and bottom-aligned at every width; ensure they remain tappable (generous line-height and gaps) on touch devices.
- No horizontal scrolling at any width except the reduced-motion marquee strip. Headline lines must not wrap; if a very narrow viewport threatens overflow, the fluid clamp minimum governs — do not shrink below it or allow mid-line breaks.

## What does not exist

- No cookie or consent banner, and no replication of one.
- No pricing, plans, checkout, sign-up form, login, dashboard or account area.
- No photography, video, canvas animation, WebGL, or external imagery; one labelled placeholder illustration only.
- No testimonials, customer logos beyond the fictional marquee names, case studies, press section, blog, FAQ or newsletter.
- No hero call-to-action button, no secondary ghost button in use, no sticky bottom bar.
- No shadows, rounded cards, gradient backgrounds (beyond the highlight bars and hero fades), or decorative blobs.
- No scroll-triggered reveals for headlines or stats, no parallax, no count-up numbers, no cursor effects, no page-transition animation — timings for such things are not recorded because they are absent.
- No separate footer element, copyright line or social icon row; the contact section ends the page.
- No real brand names, investor names, addresses, email addresses or performance figures anywhere; everything is fictional and `.example`-based.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script) or an equivalent component page. Structure: fixed header, menu overlay, then a main element containing four sections (hero, thesis, capacity, contact). Use CSS custom properties for the palette, type scale, gutter and content caps exactly as specified in §1 so the fluid clamps stay consistent. Implement the hero load cascade with CSS animations gated behind a "ready" class added on load, initial states (masked lines translated down, faded elements transparent and offset, illustration scaled to 0.96) defined in CSS so there is no flash of final-state content. Implement benefit activation with an intersection/scroll observer that marks exactly one row active based on scroll progress through the list. Implement the menu as a button toggling overlay visibility, line morph classes, aria-expanded and Escape-to-close. The marquee is pure CSS: duplicated group, 42-second linear infinite translation, pause on hover/focus-within. Honour `prefers-reduced-motion` in CSS for every animated element. The hero illustration placeholder may be inline SVG line work in ink on paper; label it for assistive technology as decorative (aria-hidden) since the copy carries the meaning. Keep total JavaScript minimal; the page must render its full content without it.

## Verify

- Header: wordmark left, "Start a project" link and square ink menu button right, bar 4.25rem, gutter matches clamp(1.25rem, 4vw, 3.5rem), background transitions on scroll over 200 ms.
- Menu: overlay fades over 300 ms, hamburger morphs to an X over 150 ms, links are Careers and Contact at headline size, bottom-aligned, Escape closes, focus returns to the button.
- Hero: exactly 100svh; three masked headline lines rise at 850 ms with 150/280/400 ms delays; illustration scales from 0.96 and fades over 1100 ms after 50 ms; telemetry fades up over 700 ms after 200 ms; sub-headline over 700 ms after 550 ms; acid highlight behind line three; right telemetry hidden below the small breakpoint.
- Thesis: headline stacks within about 12 characters; five numbered benefits; exactly one active row with full ink, full-opacity number and swept highlight; colour/opacity transitions 260 ms ease, highlight sweep 340 ms with the specified cubic-bezier.
- Stats: five cells, hairline 1px gutters, columns 1/2/5 across breakpoints, no hover motion, no count-up.
- Contact: mega wordmark, marquee of eight fictional names with acid square markers looping in 42000 ms linear, pausing on hover/focus, edge fade masks present, duplicate group aria-hidden; pill button lifts 1px on hover with 160 ms transitions; footer hairline, fictional address and three `.example` links.
- Palette: only the seven measured hex values appear; muted tones are ink at reduced opacity. Type: grotesque sans plus monospace only, scale matches §1 clamps.
- Reduced motion: hero shown in final state instantly, benefit transitions off, marquee stopped and scrollable.
- Absence checks: no consent banner, no forms, no external images, no real names or domains, no extra sections, square corners everywhere except the pill.
- Responsive checks at roughly 390px and 1440px widths: no horizontal overflow, headline lines unwrapped, grids reflow as specified, tap targets usable.
