---
title: Corvane Land Partners
sourceUrl: https://bertchcapital.com/
siteType: Finance
author: tole
tags: family office, real estate, timberland, editorial, marquee
---

# Corvane Land Partners

## Role

You are a senior front-end designer and creative developer building a single-page marketing site for a fictional private investment firm. Work like a design-studio engineer: precise typography, restrained colour, generous white space, and motion that feels expensive rather than decorative. Every measurement, colour, and timing in this specification is intentional; follow it closely instead of improvising a generic corporate template.

## Goal

Build a one-page site for Corvane Land Partners, a fictional boutique family office that invests for the long term in commercial buildings, managed forest, and open grazing land. The page must feel calm, confident, and quietly monumental: a full-screen landscape hero with an enormous two-line headline, a short origin story, a three-image gallery of buildings, two project entries, a land-restoration section with large statistics, an overlapping call-to-action panel with a scrolling wordmark marquee, and a dark footer with a contact drawer. A visitor should understand within seconds that this firm thinks in decades, not quarters, and should be able to open the contact panel from anywhere on the page.

## Rules

- Invented content only: the firm name, people, projects, places, figures, and copy in this brief are fictional. Use them exactly as written; do not substitute real companies, real addresses, or real contact details.
- Use only the measured colours listed in section 1, at most seven distinct hex values in the whole build. Do not add gradients, shadows with colour, or extra accent hues.
- Describe type by character only: a neutral grotesque sans-serif, tight letter-spacing on display lines, uppercase micro-labels. Do not load or name any proprietary typeface; a clean system sans stack is acceptable.
- All imagery is labelled placeholder boxes with descriptive captions inside them, for example a box reading "Placeholder: misty conifer forest at dawn, full bleed". Never hotlink photographs.
- Email links use a .example address only, such as hello@corvane.example. Never use a real domain for mail or external links.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate of any kind.
- Motion must respect a reduced-motion preference: when the visitor prefers reduced motion, show every element in its final state immediately and stop looping animation.
- Interactive elements need visible focus states and proper button semantics; the navigation pill and contact drawer must be operable by keyboard, including closing with the Escape key.
- Keep the page a single self-contained document with no external fonts, libraries, or trackers required for it to read correctly.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Paper white `#ffffff` — page background, cards, and text on dark or orange surfaces.
- Near-black ink `#1b1d1a` — primary text, the footer ground, and dark panels.
- Soft ink `#4a4d47` — secondary paragraphs, captions, and meta labels.
- Hairline `#e2e0d8` — rules, dividers, and quiet borders between rows.
- Signal orange `#ff4800` — the single accent: the navigation pill, arrows, counters, and one highlighted word in the closing headline.
- Deep forest `#2f4a3c` — used sparingly for the land section's supporting details and stat labels.
- Pale stone `#f7f6f2` — an occasional warm off-white panel behind the story block.

Type character: one neutral grotesque sans family throughout, light-to-medium weights only, never bold display type. Display headlines are very large, tightly tracked, and set with a line-height near 0.95 so stacked lines nearly touch. Body copy is a comfortable 16 to 18 pixel reading size with relaxed leading. Eyebrow labels are 13 pixel uppercase with wide letter-spacing, often prefixed with a slash, such as "/ Our Story". Captions and meta sit at 15 pixels. A fluid scale governs the display steps: roughly 24 to 34 pixels for small display, 30 to 48 for medium, 40 to 76 for large, 52 to 110 for extra large, and 60 to 168 for the hero and marquee scale. Content sits in a centred column no wider than about 1280 pixels, with side padding that grows from 20 pixels on phones to about 80 pixels on wide screens. Corners are mostly square or barely rounded at 2 to 3 pixels; pills and circular buttons are fully round; large image panels may round to about 16 to 20 pixels.

## Fixed navigation pill

A single pill-shaped navigation control floats above the page, filled with signal orange and carrying white text. Collapsed, it shows the current section name beside a small chevron; expanded, it reveals five links in a row: Home, About, Portfolio, Sustainability, Contact. On wide screens it arrives expanded as the final beat of the hero entrance, then contracts once the visitor scrolls a short distance, and re-expands on hover. On phones it starts contracted, sits low on the screen, and tapping it opens a card-like menu whose label changes to "Close Navigation" while open, with the chevron flipping direction. Links fade and rise in with a short stagger when the pill expands. The wordmark at the top of the page reads "Corvane Partners" followed by a rightward arrow, in white over the hero image. There is no conventional top bar, no search icon, and no language switcher.

## Hero

The hero fills the first viewport. Behind everything sits a full-bleed landscape placeholder: layered conifer ridges under a pale morning sky, labelled as such. On load, the image begins inside a small centred window on a white ground, holds briefly, then snaps open to fill the screen while the wordmark and headline settle over it; if that staged entrance cannot be reproduced faithfully, a simple fade-and-rise of the same elements is acceptable, but the final composition must match. The headline is two enormous lines, "Think" over "Forward", in white, left-aligned low in the frame, each line rising out of an invisible mask as it appears. Beneath it, a single supporting sentence in white at lead size: "A boutique family office building long-term value in commercial buildings, managed forest, and open grazing land." A thin scroll-progress bar hugs one edge of the viewport and fills as the page scrolls. No buttons, badges, logos, or statistics compete with the headline; the emptiness is the point.

## Our Story

A quiet white section opens with the eyebrow "/ Our Story" and one large statement paragraph at display-medium size: "After more than twenty years in the timber trade, the Corvane family founded its investment partnership in 2011 — putting patient capital to work in buildings and land across the northern valleys." The paragraph is the whole section: no image, no button, no columns. Lines reveal upward as the section enters the viewport. Generous vertical padding above and below makes the sentence feel carved rather than printed.

## Who we are

Eyebrow "/ Who we are", then the headline "A strategic focus on long-term asset classes." at display-large size. Below, two short paragraphs in soft ink explain the firm: a boutique family office concentrating on commercial buildings, managed forest, and grazing land, with its building investments focused on acquiring, owning, and developing first-class properties in core regional markets. Beside or beneath the text sits a three-image gallery of building placeholders — a board-formed concrete tower with an orange accent stripe, a glass entry framed in orange, and concrete facades among evergreens — shown one large at a time with two small thumbnails. A counter reads "1 / 3" with left and right arrow buttons; advancing crossfades or wipes to the next image and updates both counters. On touch screens the gallery also answers to a horizontal swipe. Images settle from a slight scale-down and fade when the section first appears.

## Our Projects

Eyebrow "/ Our Projects", headline "Built for the present, and the future." A lead paragraph explains that the development projects serve both present tenants and future needs, from light manufacturing returning to the region to logistics for surrounding towns, and that well-designed, well-built projects give tenants a home to grow in for the long term. Then two project rows, each a full-width entry separated by hairlines: "Harborline West" and "Alder Ridge", each followed by a rightward arrow in signal orange. Hovering a row nudges the arrow and warms the row background; the rows are links but lead nowhere in this build, so point them at a harmless in-page anchor. A wide full-bleed placeholder image of a completed building among trees follows, drifting slowly against the scroll for a gentle parallax.

## Sustainability

Eyebrow "/ Sustainability", headline "Investing in the environment." Body copy states that the firm has invested in more than 14,000 acres of land, restoring native grassland and growing forest for carbon storage, improving wildlife habitat and re-establishing healthy forest and grassland ecosystems. Four statistics follow in a row or two-by-two grid, each a very large numeral over a small uppercase label: "10,500 acres of forest", "3,500 acres of grassland", "3 miles of streams restored", and "Sustainable building practices" as a text-only fourth cell. Numerals and labels fade and rise in sequence when scrolled into view. Keep this section on white with deep forest used only for labels or a thin rule, so the numbers carry the weight.

## Closing call to action and marquee

An overlapping panel closes the page body: eyebrow-free, with the headline "Strategic Focus" where the word "Focus" is set in signal orange, a short line inviting the visitor to learn more about the firm, and two pill buttons with circular arrow badges, labelled "Learn more about us" and "Start a conversation". The panel overlaps the section above it slightly and carries a placeholder image of forest canopy. Beneath it runs an endless marquee: the wordmark "Corvane Partners" with a small trademark-style mark, repeated eight times in a single row at hero scale, scrolling steadily leftward and looping seamlessly. The marquee pauses under reduced-motion settings. Small footer links for Privacy and Terms sit under the marquee beside a copyright line for the fictional firm.

## Footer and contact drawer

The footer is a near-black band with the headline "Let's talk" at display-large size in white and a close-style cross control. Contact details are presented as three labelled rows: Address — "14 Millrace Lane, Suite 210, Alder Falls" as fictional text; Telephone — a fictional number shown as plain text; Email — a "Click to copy" control that copies hello@corvane.example and briefly confirms the copy. Choosing Contact in the navigation, or the conversation button above, opens this contact area as a drawer over a dimmed overlay rather than jumping abruptly; the drawer slides or fades in, traps focus politely, and closes via its cross control, the overlay, or the Escape key. Nothing in the footer sells anything: no newsletter field, no social icons row, no sitemap columns.

## §8A Motion Table

Timings below come from measured stylesheet transitions, script literals, and rendered capture where available. Anything not observed is marked not recorded rather than estimated. Loader, spinner, and consent artefacts are excluded from the genuine motion count, as are zero-duration no-ops.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Hero image window on load | Small centred window holds, then snaps open to full screen | about 1050 ms for the snap, after earlier staged beats | strong ease-in curve for the snap | script literal |
| Hero headline lines on load | Each line rises out of a mask into place, staggered | 700 ms per line, 150 ms stagger | soft quintic ease-out | script literal |
| Hero supporting sentence | Fades in while rising about 26 pixels | 900 ms, 300 ms delay | cubic ease-in-out | script literal |
| Navigation pill arrival | Fades in as the final hero beat | 700 ms | cubic ease-in-out | script literal |
| Navigation pill expand | Links fade and rise 8 pixels, staggered; pill width and chevron transition alongside | 500 ms link stagger at 60 ms; 600 ms width, 500 ms chevron | cubic ease-in-out | script literal and rendered capture |
| Section headline lines on scroll | Masked line rise when entering viewport | 700 ms, 30 to 90 ms stagger | soft quintic ease-out | script literal |
| Reveal blocks on scroll | Fade in while rising about 30 pixels | 800 to 900 ms, 120 ms stagger | cubic ease-in-out | script literal |
| Gallery images on first view | Settle from slight scale with fade | 2800 ms, 200 ms stagger | gentle power ease-out | script literal |
| Statistic cells on scroll | Fade in while rising | 800 ms | cubic ease-in-out | script literal |
| Full-bleed image parallax | Image drifts vertically against scroll, scrubbed | tied to scroll position | linear scrub | script literal |
| Hero background parallax | Background shifts a few percent while hero scrolls away, scrubbed | tied to scroll position | linear scrub | script literal |
| Scroll progress bar | Fills horizontally with page progress, scrubbed | tied to scroll position | linear scrub | script literal |
| Marquee wordmark | Row translates left by half its width, looping | 48000 ms per loop on desktop, 16000 ms on mobile | linear | rendered capture |
| Scroll cue bob | Small vertical bob with opacity pulse, looping | 2000 ms per loop | ease-in-out | measured stylesheet |
| Link and button colour hover | Colour or background warms | 200 to 300 ms | ease | measured stylesheet |
| Pill button hover | Background, colour, padding, arrow, and circle shift together | 420 ms main shift, 280 to 300 ms colour and opacity | cubic ease-in-out | rendered capture |
| Card image hover | Image scales slightly while caption fades | 550 to 600 ms | soft cubic curve | measured stylesheet |
| Accordion-style row expand | Grid rows open smoothly | 500 ms | standard material curve | measured stylesheet |
| Drawer panel | Slides or fades over overlay | not recorded | not recorded | not observed in capture |
| Gallery arrow advance | Image wipe or crossfade between slides | not recorded | not recorded | not observed in capture |
| Smooth scrolling | Wheel scrolling is smoothed with a low lerp factor | continuous | exponential smoothing | script literal |

## Responsive

On wide screens the layout breathes: 1280 pixel content column, display type at the top of its fluid range, gallery large image beside thumbnails, statistics in one row, navigation pill expanded at rest near the top. Around 900 pixels and below, multi-column arrangements stack, the gallery becomes full-width with thumbnails beneath, and statistics move to two columns. Around 640 pixels and below, the navigation pill contracts and docks low on the screen, opening as a card; the hero headline uses a locked large phone size so both words fit without wrapping awkwardly; side padding tightens toward 20 pixels. Around 560 pixels the project rows and footer rows stack fully and tap targets grow. Short landscape viewports get reduced hero type so the headline and sentence still fit. Hover-only behaviours, such as pill re-expansion and arrow nudges, apply only where a hover-capable pointer exists; touch devices rely on tap and swipe. Exact behaviour at every intermediate width was not verified; honour the breakpoints above as the measured set and keep the composition intact between them rather than inventing new layouts.

## What does not exist

There is no pricing table, no product catalogue, no blog or news index, no team directory with portraits, no testimonial carousel, no client logo wall, no search field, no account or login area, no checkout, no map embed, no video player, no chat bubble, and no cookie or consent banner. The only conversion path is the contact drawer. Do not add sections to fill space; the restraint is the design.

## Build

Build one self-contained page with semantic landmarks: a navigation landmark for the pill, a main landmark containing hero, story, who-we-are, projects, sustainability, and closing sections in that order, and a contentinfo footer with the contact drawer. Use CSS custom properties for the seven colours and the fluid type scale so the whole system stays consistent. Implement masked line reveals by wrapping each display line in an overflow-hidden mask and translating the inner line. Use an intersection observer for scroll reveals, firing once per element. Implement the gallery with three placeholder panels, thumbnail buttons, arrow buttons, a live counter, and basic swipe handling. Implement the marquee by duplicating the wordmark row and translating the track by half its width in a linear loop. Implement the drawer with an overlay, focus management, and Escape-to-close. Keep JavaScript small and dependency-free; the page must read perfectly with scripts disabled, showing all content in its final state.

## Verify

Check the finished page against this list before calling it done. The hero headline reads "Think Forward" in two lines over a labelled landscape placeholder, with the supporting sentence beneath and no buttons. The orange pill expands and contracts, shows five links, and on a narrow screen docks low with a "Close Navigation" state. The story section is a single statement paragraph. The gallery shows three building placeholders with a working "1 / 3" counter and arrows. Both project rows, Harborline West and Alder Ridge, appear with orange arrows. The four statistics read 10,500 acres of forest, 3,500 acres of grassland, 3 miles of streams restored, and sustainable building practices. The closing headline highlights "Focus" in orange above two pill buttons and an eight-repeat scrolling wordmark. The footer opens as a drawer with fictional address, telephone, and a copy-email control using a .example address. Count the distinct hex values in the build: seven or fewer, all from section 1. Confirm no real brand names, real addresses, or real domains appear anywhere. Resize through wide, tablet, and phone widths and confirm nothing overlaps, the pill behaves, and type stays inside the frame. Enable reduced motion and confirm everything is simply present, with no looping marquee. Tab through the page and confirm every control is reachable, visibly focused, and closable with Escape.
