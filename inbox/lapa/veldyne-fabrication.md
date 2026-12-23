---
title: Veldyne Fabrication — Industrial Additive Manufacturing
sourceUrl: https://www.intrepidautomation.com/
siteType: Landing Page
author: tole
tags: manufacturing, industrial, landing page, marquee, scroll reveal
---

# Veldyne Fabrication — Industrial Additive Manufacturing

## Role

You are a front-end engineer rebuilding a single-page marketing site for a fictional industrial additive-manufacturing company called Veldyne Fabrication. The page sells large-format production systems and contract manufacturing capacity to aerospace, defence, energy, and heavy-industry buyers. The tone is engineered, confident, and spare: huge tight-tracked headlines, tiny uppercase mono-style labels, hairline rules, pale sage panels, and one hot orange used like a safety marking. Every name, person, place, product, figure, and sentence in this specification is fictional placeholder content written for the rebuild; keep that fictional content as written and do not substitute real companies, real customers, or real contact details.

## Goal

Produce one long scrolling landing page (desktop page height is roughly fifteen thousand pixels at a 1440 by 900 viewport, and roughly thirteen thousand pixels at a 390 by 844 mobile viewport) that moves a technical buyer from a bold opening claim, through platform capabilities, production proof, facility and process detail, and finally to a demo-request call to action and a structured footer. The page must feel precision-built: text rolls over on hover inside clipped masks, thin vertical separator bars pulse quietly in grids, a fast two-second marquee loops, cards lift their borders and fills on hover, and sections reveal in short staggered fades as they enter the viewport. Nothing on the page should feel decorative for its own sake; every motion is either a state change, a reveal, or a measured ambient loop.

## Rules

- Build a single self-contained page; no external images, fonts, or scripts are required. Media appears as clearly labelled placeholder boxes with a caption naming what belongs there.
- Use only the seven measured colours listed in §1. Do not introduce additional hues, gradients with new colours, or tinted shadows.
- Type is described by character only. Use a clean grotesque sans for headlines and body, and a monospace-leaning sans for tiny uppercase labels and buttons. Do not name or load proprietary typefaces.
- All copy is the fictional copy supplied in this specification. Email addresses and links use the `.example` suffix only, for example `hello@veldyne.example`.
- Do not build any cookie banner, consent bar, privacy pop-up, or tracking notice of any kind.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", use a plain instant state change or the nearest listed pattern and do not invent a duration.
- Hover effects must also be reachable by keyboard focus where the element is interactive, and must not hide essential content from touch users.
- Respect `prefers-reduced-motion`: stop the marquee and separator pulse, and make reveals instant.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Signal orange `#ed5729` — primary accent: loader field, call-to-action fills, hover fills on icon squares, active markers, marquee text accents.
- Pale sage `#e2ece2` — light panel fill, hairline borders on light sections, footer field.
- Mist green `#eef3ed` — page background and the lightest card fill.
- Graphite `#3b3b3b` — separator bars, secondary text on light fields, dashed rules.
- Black `#000000` — headline text, icon squares at rest, overlay backdrop behind the demo panel.
- White `#ffffff` — text on orange and black, card fills on sage, underline strokes.
- Mid grey `#a6a6a6` — disabled states, fine print, placeholder box strokes.

Body text on light fields is black at roughly half opacity rather than a separate grey; borders on light cards are pale sage at roughly half opacity. Keep those as opacity treatments of the listed colours, not new hex values.

Type character: headlines are a tight, neutral grotesque sans with slightly condensed proportions, set with negative letter-spacing around minus one pixel at display sizes and line-height close to the font size. Labels, nav items, and buttons use a mono-flavoured sans, uppercase, around 10 to 12 pixels, with wide tracking. Body copy is the grotesque at 14 to 16 pixels with relaxed leading. Measured size steps to draw from: 10, 11, 12, 13, 14, 15, 16, 20, 24, 25, 28, 35, and a display step of 133 pixels for the largest hero word on desktop. A secondary display size of 40 pixels with 43-pixel leading and minus one pixel tracking is used for section statements. Corners are mostly square; cards use a 6-pixel radius, the demo panel uses 7 pixels, pills and circular markers use a fully round radius, and one large rounded container treatment reaches 46 pixels.

## §2 Loader and page entry

On first load a full-viewport signal-orange field covers the page, anchored to the top with its transform origin at the top edge, centred content, and pointer events disabled so it never traps the visitor. A simple line-drawn logo mark placeholder sits in the centre, labelled "Animated logo mark placeholder". The field clears upward to reveal the hero. The exact exit duration of this orange field was not recorded as a discrete measured value, so implement it as a short, single upward wipe using the 500 ms ease-out reveal pattern from §8A and do not add a percentage counter, progress bar, or spinner. The main element itself fades in over 200 ms with an ease-in-out curve at entry. Content behind the loader must be present in the document from the start; the loader is a visual veil, not a gate that withholds the page.

## §3 Fixed header

A fixed header sits at the top of the viewport, full width, transparent over the hero and remaining legible over light sections. Left: the Veldyne Fabrication wordmark placeholder, about 22 pixels tall, linking to the top of the page with the accessible label "Go to homepage". Centre on desktop: a horizontal list with 24-pixel gaps holding two items, "Manufacturing" and "Technologies". Each item is a clipped rollover: the label is duplicated in a vertical stack inside an overflow-hidden mask, and on hover the stack translates up by 100 percent so the second copy takes the first copy's place, over 500 ms with a strong ease-out curve, cubic-bezier(0.16, 1, 0.3, 1). Right: a pill button labelled "Request a demo", 31 pixels tall, horizontal padding of 20 pixels, uppercase mono label at 10 pixels, black text on a light fill at rest. The button label uses the same duplicated rollover treatment. On mobile the centre list disappears and the demo button shrinks to an icon-sized control at the top right; a full-screen menu overlay, black backdrop with a pale sage panel inset by 24 pixels and rounded at 7 pixels, holds the navigation and a "Close" button at the top right. The overlay panel content scrolls internally. Menu open and close use the 500 ms opacity pattern from §8A; the precise slide distance is not recorded.

## §4 Hero

The hero fills the first viewport on the mist-green background. A tiny uppercase label row at the top reads "Large-format additive production" on the left and "Est. 2016 — Port Sable" on the right, separated by a hairline rule. Below, the headline stacks in three lines at display size, tight tracking, black: "Build bigger." then "Print stronger." then "Ship sooner." with the final word in signal orange. Each line reveals as a staggered fade: 200 ms ease-out per line, delayed in 100 ms steps. Under the headline, a two-column row: left, a paragraph of body copy — "Veldyne Fabrication runs a fleet of large-format deposition systems that turn qualified feedstock into flight-ready and field-ready parts, without tooling, without minimums, and without the six-month wait." Right, a pair of actions: a solid orange pill, "Request a demo", and an outlined pill, "Explore the platform", each with the rollover label treatment. Beneath the actions, a row of three proof figures separated by pulsing vertical separator bars: "4.2 m build envelope", "11 qualified materials", "72 h average lead time". The separator bars are 1-pixel-wide graphite lines that pulse continuously: scaleY from 1 to 1.3 and scaleX from 1 to 1.2 at the midpoint, opacity from 0.5 to 1, over 1000 ms ease-in-out, looping. A wide media placeholder box, labelled "Hero image placeholder — production cell with gantry system, 16:7", spans the content width below the figures with a 6-pixel radius.

## §5 Marquee strip

Directly under the hero media, a marquee strip runs edge to edge on black. Two identical tracks of uppercase mono text loop seamlessly: "Aerospace — Defence — Energy — Marine — Heavy industry — " repeated to fill the width, white text with the dashes in signal orange. Each track animates linearly over 2000 ms, infinitely: the first track translates from 0 to minus 100 percent on X, the second from plus 100 percent to 0, so the pair forms a continuous belt. The strip is short, roughly 40 pixels tall, vertically centred, and must pause under reduced-motion settings. This is the fastest ambient motion on the page and should feel like a ticker, not a carousel; there are no controls, arrows, or pauses on hover recorded, so add none.

## §6 Platform section

A light section headed by a small uppercase label, "The platform", and a 40-pixel statement: "One cell. Every geometry your programme can draw." Body copy explains the fictional system in two short paragraphs: a gantry deposition cell named "Veldyne Cell Nine", a closed-loop thermal chamber, and in-process scanning that verifies each layer before the next begins. Below the copy, a grid of four capability cards on pale sage fills with 6-pixel radius and half-opacity sage borders. Each card holds a 45 by 45 pixel black square with a 6-pixel radius containing a centred 5-pixel white dot; on hover the square fill transitions to signal orange over 150 ms and the dot scales up. Card titles: "Deposition", "Thermal control", "Layer verification", "Finishing". Each card carries two lines of fictional copy and a small "Learn more" rollover link. Card surfaces transition all properties over 500 ms with cubic-bezier(0.4, 0, 0.2, 1); border colour deepens and the fill lightens toward white on hover. Cards reveal on scroll with the staggered 200 ms ease-out fade, delayed in 100 ms steps across the row.

## §7 Materials and specifications

A statement section on white. Left column: label "Materials", headline "Qualified feedstock, documented end to end.", and copy describing fictional material families — carbon-filled nylon, glass-filled polypropylene, high-temperature peek blends — with a note that every build ships with a traceability pack. Right column: a specification table with hairline row rules and mono labels: "Build envelope — 4200 × 2100 × 1800 mm", "Layer height — 0.8 to 3.0 mm", "Chamber temperature — up to 180 °C", "Positional accuracy — ±0.4 mm", "Throughput — up to 18 kg per hour". Rows highlight on hover with a 200 ms colour transition. Under the table, a dashed-rule note in graphite: "Figures are fictional placeholders for layout purposes." A media placeholder labelled "Materials image placeholder — feedstock pellets and test coupons, 4:3" sits beneath the left column copy.

## §8 Process section

A dark section on black with white text. Label "How it works" in signal orange, headline "From model to qualified part in four moves." Four numbered steps in a row on desktop, stacked on mobile, separated by the pulsing 1-pixel separator bars in graphite. Steps: "01 Upload" — send a model and a material requirement; "02 Simulate" — toolpaths and thermal behaviour are checked before material moves; "03 Build" — the cell deposits, scans, and corrects layer by layer; "04 Qualify" — parts are measured, documented, and released with a data pack. Each step number is set large in orange; step titles are uppercase mono; descriptions are body copy at half-opacity white. Steps reveal with the staggered 200 ms ease-out fade. A wide placeholder labelled "Process image placeholder — layer scanning close-up, 21:9" closes the section, and an underline link "See the full process" carries a 1-pixel white underline inset by 5 pixels left and 8 pixels right that animates over 500 ms on hover.

## §9 Proof and customers

A light section with label "Proof" and headline "Programmes that could not wait for tooling." Three case cards with white fills, sage borders, and 6-pixel radius. Each card: a media placeholder ("Case image placeholder — airframe bracket, 3:2", "Case image placeholder — marine housing, 3:2", "Case image placeholder — energy manifold, 3:2"), a fictional customer name ("Northwind Aerospace", "Harbourline Marine", "Caldera Energy"), a one-line outcome ("Bracket set delivered in nine days, 38 percent lighter than the machined baseline."), and a mono metric row. Cards use the 500 ms all-property transition; on hover the border darkens and an orange underline grows beneath the customer name over 500 ms. Below the cards, a row of six fictional customer wordmark placeholders in graphite, evenly spaced, each labelled "Customer wordmark placeholder". No real logos, no real names.

## §10 Facility and team

A two-column section on pale sage. Left: label "The facility", headline "A production floor built like an instrument.", copy describing the fictional Port Sable plant — 6,000 square metres, nine cells, a metrology lab, and a materials store with batch-level traceability. Right: a stacked pair of media placeholders labelled "Facility image placeholder — production floor, 4:3" and "Facility image placeholder — metrology lab, 4:3". Beneath, three short profiles with square portrait placeholders: "Mara Ellison — Chief Engineer", "Dev Okafor — Head of Materials", "Lena Fischer — Programme Director", each with one fictional sentence. Portrait placeholders are graphite-outlined boxes labelled "Portrait placeholder". Profiles reveal with the staggered fade pattern.

## §11 Call to action and demo panel

A full-width orange section. Headline in white at display size: "Bring us the part nobody else can build." A white pill button with black uppercase label "Request a demo" and the rollover treatment, plus a mono line beneath: "Replies within one working day — hello@veldyne.example". Activating the button opens the demo panel: a fixed black backdrop at half opacity with a pale sage panel inset by 24 pixels, minimum height of the viewport minus 48 pixels, rounded at 7 pixels, internally scrollable, content padded 80 pixels top and 60 pixels bottom on smaller screens and 180 over 120 on extra-large screens, side margins of 7 viewport-width units. The panel holds a headline "Request a demo", fields for name, work email, company, material of interest, and a message area, each field a white box with a sage border and mono label, and a submit pill in orange. A "Close" button sits at the top right of the panel. Panel and backdrop fade with the 500 ms opacity pattern; field focus borders transition colour over 200 ms. The form is presentational: submitting shows an inline fictional confirmation, "Thanks — your request has been noted." No data leaves the page.

## §12 Footer

The footer sits on pale sage with hairline top rule. Top row: the wordmark placeholder and a short fictional line, "Large-format additive production from Port Sable." Middle columns, mono uppercase headings with body links that transition colour over 200 ms on hover: "Manufacturing" and "Technologies" under Explore; "Headquarter — 14 Gantry Way, Port Sable" under Visit; "Phone — +1 555 010 4471", "General inquiries — hello@veldyne.example", "Investor inquiries — investors@veldyne.example" under Contact. A "Go back to homepage" link returns to the top. Bottom row: copyright line for the fictional company, "Privacy" and "Terms" text links, and the note "Fictional demonstration page." Footer links use the duplicated rollover where they are primary actions and plain colour transitions elsewhere.

## §8A Motion Table

All durations below are measured values; anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page entry | Main element | Opacity fade-in | 200 ms | ease-in-out |
| Page entry | Headline lines and grouped items | Staggered fade, delays stepping 0, 100, 200, 300, 400, 500, 600, 700 ms | 200 ms each | ease-out |
| Page entry | Secondary reveal group | Fade with 500 ms delay | 500 ms | ease-out |
| Scroll into view | Section content groups | Staggered fade, same 100 ms delay steps | 200 ms each | ease-out |
| Ambient loop | Marquee track one | translateX 0 to -100 percent, infinite | 2000 ms | linear |
| Ambient loop | Marquee track two | translateX 100 percent to 0, infinite | 2000 ms | linear |
| Ambient loop | Separator bars | scaleY 1 to 1.3, scaleX 1 to 1.2, opacity 0.5 to 1 at midpoint, infinite | 1000 ms | ease-in-out |
| Ambient loop | Ping marker | Scale to 2 with opacity to 0 at 75 percent, infinite | 1000 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover / focus | Nav and button label stacks | translateY to -100 percent inside clipped mask | 500 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover / focus | Cards and panels | Fill, border, and transform transition, all properties | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Text links | Colour transition | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Icon squares | Background colour black to orange | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Opacity-only elements | Opacity transition | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Underline strokes | Width/position transition | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Menu / panel open-close | Overlay backdrop and panel | Opacity fade | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Menu / panel open-close | Overlay secondary layer | Opacity fade | 150 ms | cubic-bezier(0.4, 0, 1, 1) |
| Intro sequence | Small markers | Short pops at delays 700, 820, 940, 1300, 1420, 1540 ms | 100 ms each | cubic-bezier(0, 0, 0, 0.99) |
| Loader exit | Orange entry field | Upward wipe, origin top | not recorded | not recorded |
| Scroll | Page scrolling | Smoothed scrolling feel | not recorded | not recorded |

Generic transition defaults measured in the stylesheet are 150 ms with cubic-bezier(0.4, 0, 0.2, 1), with utility steps at 200, 300, 400, 500, 600, and 700 ms; the table above records where each step was actually observed in rendered motion. Reveal animations run once per element; ambient loops run continuously.

## Responsive

Breakpoints measured in the stylesheet are 640, 768, 1024, 1280, and 1536 pixels minimum width, plus a 1080-pixel minimum-height adjustment. Rendered evidence covers two viewports: desktop at 1440 by 900 (page height about 15080 pixels) and mobile at 390 by 844 (page height about 13195 pixels); intermediate widths follow the breakpoint steps but were not individually rendered, so treat tablet layout as interpolation between the two evidenced states. On desktop the header shows the centred nav list, grids run four and three columns, and the hero headline uses the 133-pixel display step. On mobile the centre nav is replaced by the overlay menu, grids stack to one column, separator bars remain as vertical pulses between stacked items, the demo button becomes icon-sized, and the demo panel keeps its 24-pixel inset with internal scrolling. The marquee, separator pulse, and staggered reveals run at both sizes with identical timings. Touch targets for pills and icon squares stay at least 31 and 45 pixels respectively; hover-only rollovers must not be the only way to read a label, since the resting label is always fully visible.

## What does not exist

- No cookie banner, consent bar, privacy pop-up, or tracking notice.
- No shopping cart, checkout, pricing table, or account sign-in.
- No blog index, article pages, or news feed; this is one landing page.
- No chat widget, support bubble, or newsletter pop-up.
- No video autoplay with sound; media slots are labelled placeholders.
- No real customer logos, real testimonials, or real contact details; every name and figure is fictional.
- No carousel controls on the marquee and no pagination anywhere.
- No dark-mode toggle; the black sections are part of the fixed design.

## Build

Build one semantic page: header, main with the hero, marquee, platform, materials, process, proof, facility, and call-to-action sections in order, then footer, plus the menu overlay and demo panel as fixed layers. Implement the rollover label as a clipped two-copy stack, the marquee as two duplicated tracks, separator bars as 1-pixel elements with the pulse keyframes, and reveals with an intersection observer applying the staggered 200 ms ease-out fade once per group. Keep the palette to the seven listed colours, corners to the measured radii, and type to the described character and size steps. All media is labelled placeholder boxes with the captions given. The demo form is presentational with an inline fictional confirmation.

## Verify

Check the page at 1440 by 900 and 390 by 844: header states, hero stagger, marquee loop seam, separator pulse, card and icon-square hovers, menu overlay, demo panel open and close, and footer links. Confirm every duration and easing matches the §8A table and that nothing labelled "not recorded" acquired an invented timing beyond the stated fallback. Confirm only the seven palette colours appear, no proprietary font is named or loaded, all emails and links use `.example`, all copy is the fictional copy supplied, placeholder boxes carry their captions, reduced-motion stops the ambient loops, and no consent or cookie element exists anywhere in the document.
