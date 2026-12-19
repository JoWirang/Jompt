---
title: Prisma Forum
sourceUrl: https://diseinuz.com/
siteType: Art, Culture & Media
author: tole
tags: design, summit, rainbow, speakers, tickets
---

# Prisma Forum

## Role

You are a front-end developer building a single-page site for Prisma Forum, a fictional two-day design summit: a black event homepage with a rainbow spectrum outline system, an oversized wordmark crossed by four large verbs, an intro about design and business, a huge date display, a speaker name list with a changing central portrait, three ticket passes, a recap video dialog, and a contact footer. Add nothing that is not specified.

## Goal

One self-contained page that feels like a poster brought to life: black ground, white extra-bold wide lettering, and a continuously travelling rainbow line that outlines the wordmark, rules, borders, and buttons. The visitor reads the promise in the hero, meets the speakers, compares three passes, can open a recap film, and ends at a large wordmark with a thermal-style image and a talk-to-us button. All photography and film are labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional event, speakers, dates, prices, and copy written in this prompt.
- Keep the page black from top to bottom; colour arrives only through the rainbow spectrum system, speaker portrait placeholders, and the thermal-style footer image placeholder.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every word, portrait, and gradient in its settled state with no looping movement.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@prisma-forum.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: speaker portrait" or "Placeholder: thermal camera still".
- The recap dialog is a visual player shell with a labelled placeholder inside; it plays no real film and sends no data anywhere.

# Replica Specification

## §1 Palette and type

Measured spectrum stops, in order, form the rainbow system; use exactly these values for the travelling gradient, outlines, and gradient text:

- Deep oxblood red `#830100`: the first spectrum stop.
- Hot orange-red `#ff2e01`: the second spectrum stop.
- Saturated yellow `#ffd702`: the third spectrum stop.
- Bright mint green `#7fff81`: the fourth spectrum stop.
- Electric sky blue `#04d3ff`: the fifth spectrum stop.
- Saturated royal blue `#0f29ff`: the sixth spectrum stop.
- Near-white `#f5f5f5`: soft panel and ticket-card ground where a light surface is needed.

Around those stops, describe the rest in words: pure black page ground, white main text and wordmark fill, dark charcoal raised panels, and mid grey secondary labels. Speaker portrait placeholders use varied natural colour blocks; the footer image placeholder uses a thermal palette of magenta, orange, yellow, and cyan bands.

Typography by character only: the wordmark, hero verbs, date, and speaker names use a very bold, wide, extended grotesque in tight capitals, scaled fluidly from the viewport width so display lines can reach many times the base size. Body copy and labels use a plain neutral grotesque; small mono labels carry navigation, buttons, prices, and captions, with wide letter spacing at small sizes. Corners are mostly square, with small radii around half a rem on cards and fully round pills on buttons.

## Top navigation bar

A slim fixed bar over the black ground: a compact Prisma Forum wordmark on the left, a single uppercase Speakers link scrolling to the speaker section, and language options at the far right shown as two short uppercase labels with the active one underlined. A menu control opens a full overlay panel whose clip-path opens at the measured timing; the overlay repeats the Speakers anchor, the ticket anchor, and the contact address. The header fades in on load, and its logo link and navigation items shift slightly on hover at the measured timing.

## Hero

The hero fills the first viewport. At its centre sits the enormous outlined wordmark "PRISMA 2027", its letterforms drawn as large vector-style shapes with a rainbow outline travelling along them, the individual letters settling with the long measured transform. Around the wordmark, a cross of four huge white verbs anchors the corners of the composition: "CONNECT" upper left, "SHOW" upper right, "LIFT" lower left, and "CROSS BORDERS" lower right, each sliding into view with the staggered measured delays. Smaller hero text blocks sit at the left and right edges with the same entrance. Thin rainbow rules run horizontally and vertically through the composition, their gradients sliding continuously, and a soft fixed background layer fades in behind everything. A pill summary button labelled "2026 RECAP" sits below the wordmark, its border carrying the travelling gradient; it opens the recap dialog. A short line under the button reads "Two days where design stops decorating and starts deciding."

## Intro paragraph

Below the hero, one wide paragraph in large white type on black, left aligned with generous margins: "Prisma Forum gathers the people who shape products, brands, and public services, and asks a plain question: what is design worth when it reaches the balance sheet? Expect case studies with numbers attached, arguments you can reuse on Monday, and no keynote that could have been an email." A small mono eyebrow above it reads "WHY COME". Links inside the paragraph carry the sliding underline at the measured timing.

## Large date display

A full-width date block: the words "14 — 15" on one line and "MAY 2027" beneath, set at poster scale in white with a rainbow gradient clipped through part of the lettering, the gradient sliding at the slower measured text timing. Date tabs beneath the display switch between "DAY ONE" and "DAY TWO", each tab moving at the measured timing and expanding its programme panel with the measured height transition. The day panels list four fictional sessions each in hairline rows: a time, a session title such as "Pricing the prototype" or "Service design in city hall", and a room label. Scrolling through this block changes the date letters with a fade and slide; the exact scroll-step duration is not recorded, so the letters may simply crossfade as plain state changes if the measured tab timing does not apply.

## Speakers section

The speakers section pairs a large vertical name list with a central portrait panel. Eight fictional speakers appear as oversized uppercase names in a column: Mara Ilves, Tomás Rey, June Okafor, Felix Brandt, Aiko Tanabe, Ruth Calloway, Iker Mendieta, and Sara Lindqvist, each with a small mono role line such as "Design director, Northwind Bank" or "Founder, Studio Fieldnote". As the visitor scrolls, the active name slides in through its mask at the measured timing and the central portrait placeholder crossfades to that speaker, labelled for example "Placeholder: portrait of Mara Ilves". Idle portrait panels scale in gently when they become visible. Selecting a name opens a speaker dialog: the panel clip-path opens at the measured timing, the biography content fades in, and a next-speaker image strip fades in more slowly at the measured timing; the dialog closes with a clear close control and returns focus to the name. Biography copy is two short fictional sentences per speaker about the work they will present.

## Ticket options

Three ticket cards sit in a row on the black ground, each with a travelling gradient border, a pass name, a price, three short inclusion lines, and a pill button. The fictional passes are: Day Pass at 55 euros for either single day, Full Pass at 95 euros for both days plus the recap film, and Business Pass at 170 euros for both days, the recap film, and a small-group clinic. Prices are shown large in mono type with the euro sign after the number. Toggle rows under the cards expand at the measured height timing to answer three fictional questions about student places, team invoices, and refunds, with the toggle header background changing on hover at the measured timing. Buttons link to .example addresses and complete no purchase.

## Recap video dialog

The hero summary button opens a full-screen dialog over a dimmed black backdrop: a wide black player placeholder labelled "Placeholder: recap film", a caption line "Prisma Forum 2026 — two minutes", and a close control at the top right. The dialog fades in with visibility and opacity at the measured timing and closes with the same timing, with the escape key, and by returning focus to the summary button. No real film plays.

## Contact and footer

The page closes with the wordmark repeated at poster scale, "PRISMA 2027", beside a wide thermal-camera-style image placeholder labelled "Placeholder: thermal camera still of the hall", its bands described in magenta, orange, yellow, and cyan. A large pill button reads "LET'S TALK" and links to hello@prisma-forum.example. A quiet footer row repeats the fictional venue line "Hall Four, North Pier, Velmar", the two language labels, and small links to the speakers, tickets, and recap anchors. The footer fades in with the page on load at the measured timing.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. The travelling rainbow system, the letter settling, and the hero stagger below were all observed in rendered form, which also attached the previously unmapped long transforms to the wordmark letters, the preload gradient, and the vertical rules.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Header, main, and footer | Opacity fades in | 400 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Load | Fixed background layer | Opacity fades in, 400 ms delay | 800 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Load | Preload gradient layer | Transform settles across the hero | 2000 ms | linear |
| Load | Wordmark letters | Each large letter shape transforms into place | 1200 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Load | Hero verbs and small hero text | Slide into view, opacity switching at the same delay, delays 400 ms to 700 ms across the pieces | 400 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Load | Upper vertical rainbow rule | Transform settles, 200 ms delay | 800 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Load | Lower vertical rainbow rule | Transform settles | 2000 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Auto | Horizontal rainbow line track | Gradient track translates to minus 100 percent and loops | 16000 ms loop | linear |
| Auto | Vertical gradient rules | Background position slides to 133.333 percent and loops | 8000 ms loop | linear |
| Auto | Summary and ticket button gradient | Rainbow background position slides from 100 percent to minus 100 percent and loops | 16000 ms loop | linear |
| Auto | Gradient text on the date | Rainbow background position slides and loops, stylesheet value | 12000 ms loop | linear |
| Auto | Gradient borders on ticket cards | Background position slides along the border and loops | 6000 ms loop | linear |
| Scroll | Idle portrait panel | Scales from 0.8 to 1 as it becomes visible, stylesheet value | 400 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Scroll | Active speaker name | Name slides in through its mask, stylesheet value | 400 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Scroll | Date letters and speaker portraits | Letters and portraits change with a fade and slide | not recorded | not recorded |
| Hover | Text links | Underline slides in, stylesheet value | 800 ms | not recorded |
| Hover | Header logo link and navigation items | Slight transform shift | 400 ms | ease |
| Hover | Toggle header | Background colour changes, stylesheet value | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Menu overlay | Clip-path opens, stylesheet value | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Speaker dialog | Clip-path opens, opacity following after a 500 ms delay, stylesheet values | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Speaker dialog content | Biography content fades in, stylesheet value | 400 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Speaker dialog next image | Next portrait fades in, stylesheet value | 1000 ms | cubic-bezier(0.01, 0.8, 0.5, 1) |
| Click | Recap video dialog | Visibility and opacity fade in and out | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Ticket toggle content | Height expands, stylesheet value | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Date tabs container | Height expands, stylesheet value | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Click | Date tab | Tab transforms into its active position, stylesheet value | 500 ms | cubic-bezier(0.48, 0.1, 0, 1) |
| Load | Whole page black fade | Total time from first paint to settled hero | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the rainbow line loop, the vertical gradient loop, the gradient border loop, the wordmark letter settling, the hero text stagger, and the header and page fades were all observed in rendered form, so those behaviours must exist on small screens; the summary button gradient loop and the smallest hero titles were not observed at the mobile size, so keep them as plain gradient and settled text there rather than claiming the desktop behaviour. Measured stylesheet breakpoints sit at 680 px, 980 px, and 1180 px, with hover-capable, hover-less, and portrait variants. Below 980 px stack the speaker portrait above the name list, collapse the ticket cards to one column, let the four hero verbs sit two above and two below the wordmark, and keep the date at poster scale with wrapping allowed. Exact mobile spacing, menu layout, and dialog sizing beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No light theme and no theme switch; the ground stays black.
- No shop checkout, account area, or booking flow; ticket buttons are .example links.
- No real photography, film, logos, or external media; placeholders only.
- No programme beyond the two fictional day panels and the three fictional ticket questions.
- No invented timings for the total page fade or the scroll-driven date and portrait change.
- No additional speakers, passes, or languages beyond the fictional sets above.

## Build

One self-contained page with semantic landmarks and sections in the stated order. Custom properties for the six spectrum stops and the near-white panel colour, fluid viewport-scaled display type, and transform and opacity for all animation. The rainbow system is one repeating gradient reused by the line track, vertical rules, gradient text, borders, and buttons at their measured loop durations. Speaker activation and date tabs are scroll- and click-driven state that degrade to a readable static list without scripting. Dialogs trap focus while open, close on escape, and return focus; visible focus states throughout.

## Verify

Check the finished page against this prompt: black ground throughout; wordmark letters settling in 1200 ms; hero verbs staggered between 400 ms and 700 ms; rainbow line looping in 16000 ms, vertical rules in 8000 ms, and ticket borders in 6000 ms; eight fictional speakers with a changing central portrait; three fictional passes with gradient borders; recap dialog fading in 500 ms; no external media, no real brand names, and no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.
