---
title: Voltmere
sourceUrl: https://www.terra.one/
siteType: Business & Services
author: tole
tags: battery, energy, trading, map, video-hero
---

# Voltmere

## Role

You are a front-end developer building a single-page marketing site for Voltmere, a fictional battery-technology company. Work only from this specification. Every brand, place, project, statistic, and sentence below is invented for this build; do not substitute real companies, real sites, real logos, supplier names, or real photography. Wherever media is mentioned, render a labelled placeholder box with the exact label given, sized and positioned as described, so the layout, rhythm, and motion read correctly before any real asset exists. Charts, the map, and the dashboard mock are drawn with inline SVG or CSS shapes, never with chart libraries or external images.

## Goal

Recreate the feel of a calm, confident, engineering-led energy homepage: a full-viewport muted film hero with a huge light-weight headline sitting low-left, then long white and pale-grey bands with generous vertical padding, hairline rules, small uppercase eyebrow labels, oversized light numerals, full-bleed photographic bands that crossfade between three storage sites, a five-layer value-chain story told with small live-looking charts, an interactive dotted map of a project portfolio, a team film panel, a direct contact invitation, and a near-black footer with a faint background film. The palette is almost entirely monochrome — white, snow, platinum grey, mid grey, near-black — with a single scarlet accent used sparingly for live markers, leader lines, and customer dots on the map, plus a muted blue reserved for map categories. Type is a light, open sans with tight display tracking; almost nothing is bold. Motion is slow and soft for imagery (700–1100 ms fades) and quick for interface chrome (150–300 ms), all on a shared ease-out curve. A visitor should grasp within the hero that this company builds software that extracts maximum value from battery capacity, then scroll through proof numbers, trading performance, portfolio sites, the five-step system, the map, the team, and contact routes.

## Rules

- Fictional content only. Use the invented names, places, figures, and copy in this specification. Contact links point to `hello@voltmere.example` or to `#` anchors; any external-looking link uses a `.example` host.
- No cookie banner, consent bar, pop-up, newsletter modal, chat widget, or age gate of any kind.
- No real photography, video files, logos, or map tiles. Media are labelled placeholder boxes; the map is an abstract dotted landmass drawn in SVG.
- Keep the page a single scrollable document with a sticky header. Dropdown panels, the mobile menu sheet, the site slideshow, the value-chain stepper, and map tooltips are the only interactive layers.
- Respect `prefers-reduced-motion: reduce` everywhere: disable fades, crossfades, map entrance animations, leader movement, and autoplay-feel placeholder motion, showing final states immediately.
- All interactive elements are real buttons or links, keyboard reachable, with visible focus rings. Slideshow and stepper state is announced politely to assistive technology.
- Do not invent extra sections, testimonials, pricing tables, FAQ accordions, or logo walls. If a detail is not specified, keep it plain rather than decorative.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Paper white `#fff` — page background, header, cards on grey bands, text on dark.
- Snow `#f9f6f6` — soft panel and card fill, hover wash.
- Platinum `#eaeaea` — hairline rules, borders, band background behind site photography, inactive tracks.
- Mid grey `#626161` — secondary text, captions, inactive labels, map development dots are a paler tint of this family.
- Ink secondary `#3d3c3c` — body copy on white.
- Near-black `#0c0c0c` — headlines, primary buttons, footer, active states.
- Scarlet `#f4390b` — live dot, leader square, customer map dots, small highlights only; never large fills.
- Inside the map only, a muted steel blue (described, no hex published in this specification) marks built sites and named-site rings; it never appears outside the map. Do not introduce greens, gradients of colour, or tinted shadows elsewhere. The hero placeholder carries a muted olive-grey photographic tone with a dark radial shade rising from the bottom-left corner and a linear shade along the bottom edge, so white headline text stays legible; that shade is a black-to-transparent overlay, not a new colour.

Typography: a light humanist-geometric sans throughout, in three weights only — light 300 for display headlines and big numerals, regular 400 for body, medium 500 for labels, buttons, and navigation. Letterforms are open, with a plain double-storey `a`, generous x-height, and tabular numerals for statistics, timers, and chart axes. Fall back to a system sans stack. A monospace stack appears only for tiny technical labels if needed; keep it rare.

Type scale, measured from the reference layout:

- Display headline: fluid, roughly 40 px on small screens rising to 80 px on wide screens, weight 300, line-height 1.05, letter-spacing about -0.02 em, balanced wrapping, maximum measure near eleven characters per line in the hero so it stacks into three or four short lines.
- Section headline: fluid 30–52 px, weight 300, line-height 1.1, letter-spacing about -0.015 em.
- Statement text: fluid 26–44 px, weight 300, line-height 1.18.
- Sub-headline: fluid 20–24 px, weight 400, line-height 1.25.
- Lead paragraph: fluid 17–20 px, line-height 1.5, ink secondary.
- Body: 16–17 px, line-height 1.5–1.6, ink secondary; 15 px on small screens.
- Navigation and buttons: 14–15 px, weight 500.
- Eyebrow labels: 11–13 px, uppercase, letter-spacing 0.08 em, weight 500, mid grey or scarlet for live items.
- Captions and chart labels: 11–13 px, mid grey, tabular numerals.

Layout constants: content column capped near 1280 px with 20 px side gutters on mobile widening on desktop; section bands padded 96 px vertically on desktop, 72 px on tablet, 56 px on mobile. Corner radius is restrained: 8 px for buttons, nav items, panels, and tooltips; 12 px for cards, chart panels, and media frames; 16 px for the largest media panels; fully round for dots, pills, and slider tracks. Borders are 1 px platinum hairlines. Shadows are almost absent — rely on hairlines and background shifts; the header gains only a bottom hairline, and dropdown panels sit flat with a hairline border.

## §2 Sticky header and navigation

A sticky white header, about 56 px tall, sits above everything with a platinum bottom hairline. Left: the wordmark "Voltmere" in near-black, small and wide-tracked, roughly 146 px wide, vertically centred. Centre-left on desktop: four text nav buttons — "Battery optimisation", "Projects", "Partner with us", "Company" — each 36 px tall, 14 px medium, ink secondary, 8 px radius, with a small chevron that rotates when its panel opens. Right: a near-black pill-rectangle call to action, "Contact us", white 14 px medium text, 36 px minimum height, 16 px horizontal padding, 8 px radius.

Each nav button opens a wide dropdown panel below the header: white, hairline border, 12 px radius, generous padding, containing two to five link rows. Each row has a 15 px medium title, a 13–14 px mid-grey description beneath, and a small arrow at the right that fades in and slides from -4 px on hover while the row background washes snow. Panel contents:

- Battery optimisation: "Battery optimisation — The system that runs our own batteries"; "Virtualising your battery — Several operators, a shared asset"; "Request live performance — Watch our own battery trade, live".
- Projects: "Our projects — Every project in our portal, on request"; "Sell us your project — We buy projects at any stage".
- Partner with us: "Landowners — Lease your land for a battery"; "Municipalities — Plan a battery with your community"; "Investors — Invest in a project or across the portfolio"; "Solar direct marketing".
- Company: "About us — Who we are and how we work"; "News — News, press and seminars"; "Careers — Open positions in the capital"; "Vacancies"; "Contact us".

Panels open on click and on hover intent for pointer users, close on Escape, on outside click, and when another opens. Only a single panel is open at a time. On mobile the nav buttons collapse into a hamburger button at the right; tapping it opens a full-width sheet listing the same groups as expandable rows with chevrons, each row at least 44 px tall, followed by the contact call to action. The header background and text colour transition when the page scrolls from the hero into white bands, but it never becomes transparent over the hero — it stays white with its hairline.

## §3 Hero film band

The hero fills the viewport height minus the header, minimum 560 px, maximum about 1080 px, full-bleed, overflow hidden. Background: a labelled placeholder box, label "HERO FILM — aerial battery site at dusk, slow drift", in a muted olive-grey tone with the dark bottom-left radial shade and bottom linear shade described in §1. A poster state shows first, then the film layer fades in over it (see §8A); in this build the placeholder simply crossfades from a slightly darker poster tone to its resting tone, then holds still — no looping movement under reduced motion, and any drift is a very slow, subtle scale that never distracts.

Content sits at the bottom-left, inside the content column, with about 64 px bottom padding. Order: a small eyebrow row — a scarlet live dot beside "BATTERY OPTIMISATION" in white uppercase 12 px — then the display headline "Voltmere builds technology to maximise the value of your batteries." in white light type with a soft dark text shadow, then a short lead line in white at reduced opacity: "We build software that gets the most from battery capacity. It runs our customers' projects and our own portfolio." Below, a button row: a white filled button "Talk to us" with near-black text, and a ghost button with a white hairline border, "Battery optimisation", both 44 px minimum height, 8 px radius, 15 px medium. On mobile the headline measure widens, buttons stack or wrap, and bottom padding shrinks to about 40 px. Nothing else lives in the hero: no scroll indicator, no stats strip, no logos.

## §4 Proof band: what we do, numbers, trading

First white band. Eyebrow "WHAT WE DO", then a section headline "We prove our technology on our own portfolio first." with a lead paragraph "Our own batteries run on the same software as our customers' batteries." Two text links with arrows sit under the lead: "Our technology" and "Our projects".

Below, a two-column stat row separated by hairlines: left, a huge light numeral "€500m+" (fluid, up to about 72 px) over the caption "Equity investment volume of our own battery projects"; right, "2.5 GW+" over "Secured grid connections". Numerals are near-black, weight 300, tabular. On mobile the stats stack with a hairline between.

Next, a snow-filled panel, 12 px radius, padded about 40 px, titled with eyebrow "TRADING PERFORMANCE" and sub-headline "Among the top performers in the battery market." Body copy explains that the company's own site earns more than third-party optimisers achieve for their clients, and invites the reader to request access to live results. A near-black button "Request access to our live data" sits beside a small note: "Our team reviews every request. Approved accounts see the battery performance page only." Keep this panel quiet: no chart, no badges, no logos.

## §5 Portfolio highlights slideshow

A full-bleed photographic band, height clamped between 600 px and 980 px on desktop (about 92 percent of viewport height), 560–760 px on mobile, platinum background while media loads. Three slides crossfade automatically, each a labelled placeholder box filling the band:

- "SITE PHOTO — Northfield battery units from above, cooling fans visible"
- "SITE PHOTO — Eastvale units on concrete foundations, workers in hard hats"
- "SITE PHOTO — Westbrook battery from the air, substation and tree line behind"

Slide text sits bottom-left in white over a dark bottom shade, changing with each slide: a large light site name with a full stop — "Northfield.", "Eastvale.", "Westbrook." — followed by a status line ("In operation since December.", "Going live in December.", "Trading since January."), a spec line "15 MW / 30 MWh", a muted equipment line ("Unit type A", "Unit type B", "Unit type C"), and a "Learn more" text link with arrow. Bottom-right: slideshow controls — previous and next round ghost buttons (28 px, white hairline), and three progress dots that stretch into bars; the active bar fills left-to-right over the slide duration (see §8A), inactive bars are short translucent white tracks. The slideshow auto-advances, pauses on hover, focus, or touch interaction, and respects reduced motion by holding the first slide with manual controls only. Slide changes crossfade the photo slowly and fade the text slightly faster, as timed in §8A. Announce slide changes politely; never trap focus.

## §6 Value chain: five layers

White band. Eyebrow "OUR VALUE CHAIN", headline "A single team for the whole value chain" and lead: "We secure the grid connection, build the battery, forecast prices, trade and report. Five layers, from the grid to the owner's screen."

Beneath, a horizontal layer diagram: five stacked or stepped bands labelled "01 Grid", "02 Battery", "03 Forecast", "04 Trade", "05 Owner view", each band a hairline-outlined strip with its number in mid grey, name uppercase 11 px, and a scarlet leader square with a thin leader line pointing at the active band. The active band's text turns near-black while inactive bands stay mid grey; the leader glides vertically to the active band. Selecting a band (click, tap, or keyboard) also switches the detail panel below. On mobile the bands compress into a compact list and the leader is hidden.

Detail panels, a single visible at a time, each with a numbered eyebrow, sub-headline, body copy, and a visual on the right (stacked below on mobile):

1. "01 — Grid connection": copy about working with asset owners and grid operators and turning flexible connection agreements into workable projects. Visual: placeholder box "PHOTO — medium-voltage units beside the substation, summer" with caption "Westbrook · Medium-voltage units beside the substation, summer".
2. "02 — Battery": copy about developing, building, and owning the portfolio and helping clients reach the same results. Visual: placeholder box "PHOTO — all battery units in place, aerial" with caption "Westbrook · All battery units in place, summer".
3. "03 — Price forecasting": copy stating forecasting is the core technology, predicting short-term price swings 1 to 20 hours ahead. Visual: an SVG line chart panel, snow background, 12 px radius, titled "Price forecast" with legend chips "Day-ahead", "Intraday", "Reserve", axes labelled "Price" and hours 00:00, 06:00, 12:00, 18:00, 24:00, a "Now" marker, an actual line in near-black, a forecast line in scarlet, and a pale likely-range band. Caption: "Illustration · Intraday price forecast with its range".
4. "04 — Trade execution": copy about a fast optimiser planning each battery across all markets up to 30 times a second, staying inside flexible connection agreements, grid constraints, and warranty limits (render those three limits as a small checklist). Visual: SVG dispatch chart titled "Dispatch plan", legend "Discharge", "Charge", "State of charge", hour axis as above, stepped bars above and below a zero line with a smooth state-of-charge curve. Caption: "Illustration · A battery's plan for a day".
5. "05 — Owner view": copy about transparent reporting and explaining every trade. Visual: a dashboard mock panel with a browser-chrome header reading "performance.voltmere.example", title "Your battery", a scarlet "Live" chip, range tabs "Day / Month / Year", and a bar chart "Revenue per quarter-hour" with legend "Earned" and "Charging cost" and market chips "Day-ahead", "Intraday", "Reserve". Caption: "Illustration · Owner view on the performance portal".

Panel switches animate the media and text with the staggered rise-and-fade timed in §8A. Charts are static illustrations; do not animate data values, and label every chart as an illustration in its caption.

## §7 Project map

Pale cool-grey band. Eyebrow "OUR PROJECTS", headline "Our customers' projects and our own portfolio", lead explaining that the map shows customer energy assets the company trades plus its own battery projects, mostly on the distribution grid, some at extra-high voltage.

Left column: four stat blocks with light numerals and captions — "71 Customer energy assets we trade", "88 Our battery projects", then a breakdown "5 In operation or under construction", "11 Ready to build", "72 Late-stage development". Each stat row carries a small colour dot matching its map category: scarlet for customer assets, map blue for built, dark navy-grey for ready to build, pale grey-blue for development. Hovering or focusing a stat row dims all other map dots to about 16 percent opacity, leaving the chosen category at full strength.

Right, the larger column: an abstract SVG map — a dotted landmass silhouette in pale grey on the band background, no coastline detail, no labels except three named sites: "Westbrook", "Northfield", "Eastvale", each marked with a ring, a soft echo ring on entrance, and a small text label. About 159 dots of varying radius (larger points are larger assets) scatter across the landmass in the four category colours. Caption under the map: "Positions are approximate. Larger points are larger assets. Hover or tap a point." Hovering or tapping a dot scales it up and shows a white tooltip card (8 px radius, hairline border, max width 240 px) with a category dot, a fictional site name or category label, and a status line. A button under the stats reads "Request access to our project portal". On mobile the stats become a two-column grid above the map, and tooltips appear above the tapped dot without overflowing the viewport.

## §8 Team film and contact

Team band, white: eyebrow "OUR TEAM", headline "Meet the team behind Voltmere", lead "Our people, our sites and our office, in a short film." Below, a 16:9 media panel, 12–16 px radius, placeholder box labelled "TEAM FILM — people, sites and office, poster frame", with a centred round play button (white disc, near-black triangle) and an accessible label "Play video: the Voltmere company film". Activating it swaps the placeholder to a "film playing" state — in this build, a darker placeholder with a pause affordance and a progress hairline; no real video file is loaded. Keep controls minimal and keyboard operable.

Contact band, pale grey: eyebrow "CONTACT", headline "Let's talk about your battery project", lead "We help at every step of the value chain:" followed by a three-item list — "Early development, permits and grid contracts", "Offtake deals: tolling, floors and day-ahead swaps", "Trading and virtualising your battery". A near-black button "Talk to us" (linking to `mailto:hello@voltmere.example`) and a secondary ghost button "Request live battery performance", with the small note "Or see our own battery trade first. Our team reviews every request. Approved accounts see the battery performance page only." Layout is two columns on desktop — headline and list left, buttons and note right — stacking on mobile.

Footer: near-black band with a faint background film placeholder at about 70 percent opacity, label "FOOTER FILM — battery site at night, muted", darkened so white text reads clearly. Top row: the wordmark in white at left, and the line "Lowering the cost of electricity." in light display type, with a white "Talk to us" button. Below, four link columns mirroring the header groups — Battery optimisation (How it works, Virtualising your battery, Request live performance), Projects (Our projects, Sell us your project), Partner with us (Landowners, Municipalities, Investors, Network operators, Solar direct marketing), Company (About us, Future vision, Our values, What we do, Team, Jobs with a small scarlet "HIRING" tag, News, Contact) — plus a "More" column with "Imprint" and "Data protection". Bottom hairline row: "Copyright © 2026 Voltmere. All rights reserved." and "Voltmere Climate Solutions · Capital City" in mid grey 13 px. Footer links are white at reduced opacity, brightening on hover; columns collapse to two, then a single stacked list on small screens.

## §8A Motion Table

Evidence order used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; no duration below is invented. The shared interface ease is `cubic-bezier(0.2, 0, 0, 1)`; imagery fades use `cubic-bezier(0.45, 0, 0.55, 1)`; map pops use `cubic-bezier(0.3, 0.7, 0.4, 1)`.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero film layer over poster | Opacity 0 to 1 | 700 ms | cubic-bezier(0.2, 0, 0, 1), no delay |
| Hover / focus | Nav link, nav call to action, buttons | Colour and background-colour shift | 150 ms | cubic-bezier(0.2, 0, 0, 1) |
| Panel open | Nav chevron, sheet chevron | Rotate | 200 ms | cubic-bezier(0.2, 0, 0, 1) |
| Hover | Dropdown row arrow | Opacity 0 to 1, translateX -4 px to 0 | 150 ms | cubic-bezier(0.2, 0, 0, 1) |
| Slideshow advance | Site photograph | Opacity crossfade | 1100 ms | cubic-bezier(0.45, 0, 0.55, 1) |
| Slideshow advance | Site text block | Opacity fade | 700 ms | cubic-bezier(0.45, 0, 0, 1) |
| Slideshow dwell | Active progress bar fill | ScaleX 0 to 1, linear | 4000 ms and 5000 ms observed for different slides | linear |
| Slideshow control hover | Progress dot bar | Width and background change | 200 ms | cubic-bezier(0.2, 0, 0, 1) |
| Value-chain select | Detail media | Transform rise, opacity, clip-path reveal | 900 ms transform, 700 ms opacity, 1000 ms clip-path | cubic-bezier(0.2, 0, 0, 1), 120 ms delay |
| Value-chain select | Detail text | Transform rise and opacity | 900 ms transform, 700 ms opacity | cubic-bezier(0.2, 0, 0, 1), no delay |
| Value-chain select | Layer band label | Colour to near-black | 300 ms | cubic-bezier(0.2, 0, 0, 1) |
| Value-chain select | Scarlet leader | TranslateY to active band | 500 ms | cubic-bezier(0.2, 0, 0, 1) |
| Tab-style underline (stepper) | Active underline | ScaleX 0 to 1 | 300 ms | cubic-bezier(0.2, 0, 0, 1) |
| Map scrolls into view | Each map dot mark | Opacity fade, staggered per dot | 240 ms | linear, per-dot delay |
| Map scrolls into view | Each map dot | Scale 0 to 1.24 at 55 percent, 0.96 at 80 percent, 1 at end | 460 ms | cubic-bezier(0.3, 0.7, 0.4, 1), per-dot delay |
| Map scrolls into view | Named-site ring | Opacity and scale 0.4 to 1 | 520 ms | cubic-bezier(0.3, 0.7, 0.4, 1), delayed |
| Map scrolls into view | Named-site echo ring | Opacity 0 to 0.7 to 0, scale 1 to 2.8 | 1000 ms | cubic-bezier(0.2, 0, 0, 1), ring delay plus 220 ms |
| Map scrolls into view | Named-site label | Opacity, translateY 5 px to 0 | 420 ms | cubic-bezier(0.2, 0, 0, 1), ring delay plus 120 ms |
| Map dot hover / tap | Dot mark | Scale to 1.45 | 200 ms | cubic-bezier(0.2, 0, 0, 1) |
| Map dot hover / tap | Tooltip card | Opacity fade in | 160 ms | cubic-bezier(0.2, 0, 0, 1) |
| Map category focus | Non-matching dots | Opacity to about 0.16 | 250 ms | cubic-bezier(0.2, 0, 0, 1) |
| Scroll reveal (generic) | Revealed blocks | Opacity and translateY 12 px to rest | 500 ms | shared ease |
| Team film play button hover | Play disc | Transform scale | 200 ms | ease |
| Header scroll state | Header background, colour, border | Colour shift | 150 ms | cubic-bezier(0.2, 0, 0, 1) |

Not recorded: exact hero film loop length and drift distance; dropdown panel entrance duration (panels appear without a measured fade in capture); mobile sheet slide duration; chart line draw-in (charts render static); stat numeral count-up duration on the proof band (map counters settle within a script window of about 3800 ms plus per-dot delay, but numeral easing is not recorded); footer film fade duration. Under reduced motion every row above resolves instantly to its final state, the slideshow holds still, and map dots render at full opacity and scale.

## Responsive

Breakpoints measured in the reference styles: 479 px, 639 px, 767 px, 899 px, 1023 px, 1099–1100 px, 1199 px, 1279 px, and 1600 px, with the main structural shifts at 1023 px (tablet) and 639 px (mobile). Behaviour:

- At and below 1023 px: header nav buttons hide behind the hamburger sheet; two-column bands (stats, value-chain detail, map, contact) stack; band padding drops to 72 px; the layer diagram compresses and its leader hides; footer columns go to two.
- At and below 767 px: the site slideshow band height clamps to 560–760 px and its text block stacks above the controls; chart panels go full width with smaller axis labels.
- At and below 639 px: band padding 56 px; body type 15 px; display headline near 40 px; buttons full-width where they were paired; slideshow aspect tightens, progress bars shrink, and site text sits above a stronger bottom shade; map stats become a two-column grid; footer becomes a single stacked list; tap targets stay at least 44 px.
- Between 1024 px and 1279 px: content gutters widen, value-chain detail splits roughly four-to-eight columns, and the map keeps its side stats.
- At 1600 px and above: the content column cap holds; only the full-bleed bands grow, never the text measure.
- Hover-only effects (dropdown arrow slide, dot scaling, category dimming) must have tap and focus equivalents; nothing essential is hover-only.

## What does not exist

No cookie or consent banner. No pricing, plans, or checkout. No testimonials, client logos, press logos, or award badges. No blog cards or news list on the homepage beyond the footer and nav links. No FAQ accordion. No newsletter form, email capture, or lead magnet. No search box. No language switcher in the header. No dark-mode toggle. No chat widget, back-to-top button, sticky mobile call bar, or exit pop-up. No real map tiles, street names, or geographic labels beyond the three fictional named sites. No video files, audio, or autoplay sound. No social-media icon row in the footer. If it is not described above, do not add it.

## Build

Build a single static page: semantic header, main with the seven bands in order (hero, proof, slideshow, value chain, map, team, contact), and footer. Use plain CSS custom properties for the seven palette values, the shared easings, radii, and band padding; no CSS framework is required, and no JavaScript library is required — vanilla script for the dropdowns, mobile sheet, slideshow timer with progress fill, value-chain stepper, map entrance stagger and tooltips, category dimming, and the team-film placeholder toggle. Draw the forecast chart, dispatch chart, dashboard bars, layer diagram, and dotted map as inline SVG with tabular-numeral text labels. Generate map dots from a small seeded data array so positions are stable between loads, each dot carrying category, radius, and entrance delay. Keep all copy exactly as specified, including captions that mark charts as illustrations. Placeholder boxes show their label centred in 12 px uppercase mid-grey text on a platinum or olive-grey field with a hairline border, except full-bleed hero and slideshow placeholders, which carry their label small in a corner so the band still reads as photography. Ensure the page works with JavaScript disabled: first slide visible, first value-chain panel visible, map dots at final state, nav panels reachable as plain link lists.

## Verify

Check, in order: header sticks and dropdowns open, close on Escape and outside click, and never overlap the hero headline; hero fills the viewport minus header at desktop and mobile sizes with legible white text; slideshow advances on its timer, progress bar fills linearly, pause works on hover and focus, and reduced motion holds the first slide; value-chain selection moves the scarlet leader, recolours the active band, and swaps panels with the staggered rise; map dots stagger in with the pop overshoot, named rings echo, tooltips follow hover and tap without viewport overflow, and category focus dims other dots; team film placeholder toggles its playing state from the keyboard; contact buttons use the `.example` address; footer columns collapse cleanly; no horizontal scroll at 360 px, 768 px, 1024 px, or 1440 px widths; focus rings are visible on every interactive element; and the page contains no cookie banner, no real brand or place names, no external images, and no colours outside the specified palette plus the described map-internal blue.
