---
title: Havenframe — Plan, Estimate, Shop
sourceUrl: https://makedesign.tech
siteType: SaaS
author: tole
tags: real-estate, 3d-interiors, estimator, dark-and-yellow, split-text
---

# Havenframe — Plan, Estimate, Shop

## Role

You are a front-end developer building a one-page marketing homepage for Havenframe, a fictional next-generation digital tool for residential property developers. The product joins three jobs in one place: planning high-fidelity 3D interiors, calculating real prices for the pieces inside them, and ordering those real products. The page is a long, dark, image-led scroll with a warm off-white hero, near-black product sections, one saturated yellow accent, huge uppercase grotesque headlines, small dot-matrix counter-style labels on buttons and numbers, and dense grids of labelled placeholder panels standing in for photorealistic room renders, satellite maps, floor plans, furniture and material swatches. In live order the page is: a brief loading screen with a percentage counter and progress bar; a fixed top bar with a wordmark, a language pair, a yellow "book a demo" pill and a dotted menu button that opens a full-screen menu; a full-height hero over a warm gradient with a placeholder 3D apartment scene, the headline "A next-generation digital tool for residential developers.", three short capability lines, and "watch a video" plus "book a demo" actions; an intro statement presenting a 3-in-1 solution; a "Plan" chapter headed "Real world, real data" with six feature blocks covering satellite-map placement, photorealistic visualisation, full camera control, apartment selection, interactive surroundings and points of interest; an interior-customisation chapter covering a furniture library, material choices, pre-arranged furnishing sets, curated interior styles, floor-plan layouts and lighting control; an instant-estimation chapter with priced product cards; a purchasing chapter with room tabs and priced item lists; a benefits chapter that toggles between new home buyers and developers, with six benefit statements; a closing statement with a demo-request form (name, company, email); and a footer with chapter links, a language pair, an email address, a fictional city line and a privacy link. That is the whole page. Add nothing beyond it: no pricing tiers, no blog, no team grid, no testimonials, no newsletter, no chat widget and no second page — every link is an in-page anchor or a .example address and goes nowhere.

## Goal

One self-contained page that feels like a confident product film in poster form: alternating warm off-white and near-black grounds, a single yellow accent reserved for calls to action and active states, oversized uppercase headlines with tight leading, quiet small body copy, and placeholder panels everywhere a render, map, video or product photograph belongs. Motion is measured, not decorative guesswork: a four-second loading counter, character-by-character headline reveals in random order, smooth scrolling, small colour and opacity transitions on controls, and tab swaps that exchange room imagery and item lists. Every timing in §8A comes from rendered capture, measured stylesheet values or script literals; anything not recorded there rests settled. Load nothing external, play no audio, and keep every video placeholder silent and still.

## Rules

- Use only the fictional brand, product names, prices, copy and contact details in this prompt. No real brand, person, address or product name appears anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; express tints and transparency with opacity over those colours.
- Type is described by character only. Do not name or load any proprietary font; use a generic neutral grotesque sans stack for headlines and body, and a generic dot-matrix / LED-counter style face only for buttons, counters and small numeric labels.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax, hover lifts or reveals.
- Respect reduced-motion preferences: skip the loading counter, show headlines settled at once, disable smooth scrolling, and open menus and tabs instantly.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@havenframe.example and the form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: photorealistic living-room render, sofa and arc lamp".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind. The only overlay besides the menu is the demo-request form.
- The demo form is inert beyond its fields, submit button, thank-you line and error line; no real submission is specified.
- Keep the three chapters — Plan, Estimate, Shop — and their names consistent in the top bar, the menu, the side navigation and the footer.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black #0c0a0b: the main dark ground for product chapters, menu ground and deep panels.
- Charcoal #282828: secondary dark ground, primary text on light grounds, and the dark button variant.
- Panel black #1e1c1d: raised cards and panels sitting on the near-black ground.
- White #fff: text on dark grounds, light card grounds and form fields.
- Warm bone #e7e5dd: the warm off-white hero and intro ground, also used as a soft gradient partner with white.
- Mid grey #bfbfbf: muted text, hairlines, inactive tabs and placeholder panel fills on dark grounds.
- Signal yellow #f9c518: the single accent — primary call-to-action pills, active tab and toggle states, progress bar, and small highlights. Use it sparingly; a screen should read dark or bone first, yellow second.

Type character: headlines and body use a neutral grotesque sans with even stroke, tight letter-spacing at display sizes and uppercase for chapter headlines, navigation and labels. Display headlines are very large, roughly 4.5–5em at desktop width with leading near 100–120%, often broken into short stacked lines. Body copy is small and calm by contrast, around 14–16px with generous line-height. Buttons, the loading percentage, prices in some cards and small caps labels use a dot-matrix counter face — segmented, dotted letterforms — at roughly 1.1em, uppercase, with slight letter-spacing. Navigation links inside the full-screen menu are oversized uppercase grotesque, around 4.8em with 101% leading. Never mix in a serif or a script face.

Layout character: full-bleed sections with about 1.25em side padding on desktop, content capped near a 90em measure, hairline dividers in grey at low opacity, small 0.25em corner radius on pills and cards, and almost no drop shadow — separation comes from ground changes, not elevation.

## Loading screen

On first load a fixed full-screen loading layer in warm off-white covers the page, centred content, very high stacking order. It carries a percentage counter in the dot-matrix face counting from 0 to 100, and a thin progress bar beneath it filling from empty to full width in signal yellow. Scrolling is locked while it runs. When the count completes, the layer leaves and the hero is revealed settled beneath it. The counter and bar run together over the same measured duration in §8A. Under reduced motion, omit this layer entirely.

## Fixed top bar and full-screen menu

A fixed top bar spans the width with modest side padding. Left: the Havenframe wordmark in grotesque caps. Right: a small language pair "en / es", a yellow pill button reading "book a demo" in the dot-matrix face, and a dotted grid menu button. The bar's background colour adapts to the section beneath it — bone over the hero, near-black or charcoal over dark chapters, white over light chapters — and the wordmark flips between charcoal and white to stay legible; the colour change itself is a short measured background transition (§8A). Activating the dotted button opens a full-screen near-black menu: oversized uppercase links "Plan", "Estimate", "Shop", "Benefits" stacked with hairlines, a "close" control, and a bottom row with hello@havenframe.example, the fictional city line "Valderra, Spain" and a "Privacy Policy" link. Menu links shift colour on hover over a short measured transition. Choosing a link closes the menu and scrolls to that chapter. The "book a demo" pill opens the demo form overlay described near the end; while it is open the pill hides, and closing the form restores it.

## Hero

A full-viewport section on a warm gradient from bone #e7e5dd toward white, overflow hidden. A large labelled placeholder panel fills most of the frame: "Placeholder: photorealistic 3D apartment interior, wide living space with kitchen island". Over or beneath it, the headline in stacked uppercase lines: "A next-generation digital tool for residential developers." Under the headline, three short capability lines in small caps: "Create high-fidelity 3D interiors", "calculate real prices", "order real products". Two actions sit below: a quiet text action "watch a video" with a small play glyph, and the yellow "book a demo" pill. The headline characters reveal with the split-text behaviour in §8A. No carousel, no scroll indicator beyond the content itself, and no badge row.

## 3-in-1 intro statement

A bone-ground section with a large uppercase statement: "3-in-1 solution for residential projects." Beside or beneath it, a short paragraph: "Unlock the full potential of your residential projects with one comprehensive tool that combines Plan, Estimate and Shop — all in one place." The three chapter names appear as large stacked words — PLAN, ESTIMATE, SHOP — each anchoring to its chapter, set in charcoal with the active or hovered word turning yellow. Keep this section mostly typographic; at most one wide placeholder panel of a building exterior at dusk.

## Plan chapter — real world, real data

A near-black section introduced by a small dot-matrix eyebrow "PLAN" and the huge uppercase headline "Real world, real data", revealed character by character. Six feature blocks follow, each with a small uppercase title, one or two sentences of grey body copy, and a labelled placeholder panel:

- Satellite map integration — the building sits on real terrain from live satellite imagery, so clients explore the location in its actual urban context. Placeholder: satellite map with a highlighted building footprint and surrounding streets.
- Photorealistic visualisation — realistic renders update in real time as choices change. Placeholder: sunlit apartment render with long shadows.
- Full camera control — fly, walk, focus and adjust depth of field to explore from any angle. Placeholder: interior view with camera path markers.
- Apartment selection — pick units from the facade with filters for price, size, rooms and orientation. Placeholder: building facade grid with one unit highlighted in yellow.
- Interactive surroundings — walk the reception, parking, pool and shared spaces in context. Placeholder: courtyard and pool render.
- Points of interest — shops, playgrounds, cafes, transport and parking marked on the site plan. Placeholder: site plan with dotted location pins.

A slim side navigation listing Plan / Estimate / Shop / Benefits may stick alongside this and later chapters on desktop, with the current chapter in yellow. Hovering a map or facade panel may raise an overlay label with the measured opacity transition in §8A; nothing else moves.

## Interior customisation chapter

Still on near-black, headline "Limitless interior customisation" in stacked uppercase lines. Sub-blocks, each with placeholder imagery:

- A complete furniture library for any room — swap furniture, lighting, fixtures and finishes in real time, with no limits on style, texture or layout. Placeholder: grid of furniture thumbnails on panel black.
- Endless material choices — rows of labelled swatch placeholders: honey oak, mosaic tile, interior brick, maple wood, patterned wallpaper, each with a fictional price where shown.
- Pre-arranged furnishing sets — ready-made arrangements per room applied in one click, shown as three room tabs labelled "Bedroom one", "Home office", "Bedroom two"; selecting a tab swaps the room placeholder panel.
- Curated interiors — whole-style presets such as "minimalism" and "modern" as selectable tabs that swap the room panel.
- Floor-plan layouts — "plan 1" and "plan 2" tabs swapping a labelled floor-plan placeholder.
- Lighting — toggle fixtures on and off and shift between natural and artificial light; show a room placeholder with a simple on/off control. The timing of any light change is not recorded, so the swap is instant.

Tab controls are small uppercase labels; the active tab is yellow, inactive tabs grey, with the measured colour transition in §8A.

## Estimate chapter — instant project estimation

Headline "Instant project estimation" in stacked uppercase lines on near-black. Below, a priced catalogue strip: cards on panel black, each with a placeholder product image, a fictional product name and a price in euros, for example "Marisol sofa — €3,840", "Reno armchair — €3,950", "Landskrona bench — €2,880", "Lars side table — €3,190", "Chelsea bed — €3,670", "Apollo studio lamp — €420", "Noir tripod lamp — €280", "Golden leaf lamp — €850", "Hemis floor lamp — €150", "Vault lantern — €480". A short line explains that every choice reprices the project instantly. Cards do not lift, tilt or zoom on hover; at most their border or label colour shifts with the measured transition. A "more" text action sits at the end of the strip and goes nowhere.

## Shop chapter — furniture and materials purchase

Headline "Furniture and materials purchase" in stacked uppercase lines. A paragraph explains that a complete order list with direct links to every selected item can be downloaded, keeping procurement simple. Room tabs — "Living room", "Bedroom", "Home office", "Kitchen" — swap both a large room placeholder panel and the item list beside it. Each list shows fictional items with prices, for example an arc floor lamp at €1,760, a beige rug at €115, a coffee table at €1,035, an armchair at €655 and a curved sofa at €8,000 in the living room; equivalent short lists for the other rooms. Selecting a room button clears the active state from every other group before activating the chosen room, so exactly one room panel and one list are active at a time. The swap timing is not recorded; exchange panels instantly with no crossfade.

## Benefits chapter

Headline "Key benefits" with a two-way toggle: "for new home buyers" and "for residential developers". The toggle swaps which set of three large benefit statements is shown; the active side is yellow, the inactive side grey. Buyer statements: "Total flexibility" — customise layouts, views and interiors with complete control; "Transparent pricing" — instant, precise cost updates for every material and product, no guesswork and no hidden fees; "Save time and stress" — plan renovations clearly with predictable, consistent results. Developer statements: "Transparency and trust" — export ready-to-share cost reports covering materials, labour and logistics; "New revenue streams" — earn from finishing materials, furniture and complementary services; "Accelerated deal closure" — buyers configure an apartment in roughly thirty to forty minutes, streamlining the sales process. Each statement is a huge uppercase headline with one sentence beneath, revealed with the split-text behaviour. No icons, no logos, no numbers row.

## Closing statement and demo form

A final statement section: "Unlock the full potential of your residential projects with our 3-in-1 solution." Beneath it, the demo-request form on a light card: three required fields with placeholders "Name", "Company" and "Email", and a yellow submit pill reading "Submit" in the dot-matrix face. Under the fields, a quiet line: "By submitting this form, you agree to our Privacy Policy and allow us to contact you." Include the two inert outcome lines, hidden until needed: "Thank you! We'll reach out soon." and "Oops! Something went wrong while submitting the form." The same form also appears as the overlay opened by every "book a demo" pill, with a "close" control and the heading "Schedule a demo". Field focus states use a yellow outline; no other field animation is recorded.

## Footer

A charcoal footer with the wordmark, chapter links "plan / estimate / shop / benefits" in lowercase caps, the language pair "en / es", hello@havenframe.example, the fictional city line "Valderra, Spain", a "Privacy Policy" link, the tagline "3-in-1 tool for residential developers." and a small credit line "Built with care". Footer links shift colour on hover with the measured transition. Nothing else: no social icon row beyond plain text links if needed, no newsletter field, no map.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not listed, or listed as not recorded, rests settled.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Loading counter number | Page load | Counts 0 to 100 in the dot-matrix face | 4000 ms | Custom ease curve, fast start easing into a long settle | Script literal |
| Loading progress bar | Page load | Width fills from empty to 100%, in step with the counter | 4000 ms | Same custom ease curve | Script literal |
| Scroll lock during loading | Page load | Page held fixed, then released and restored to top | 7800 ms | Not applicable | Script literal |
| Split headlines and statements | Section top reaches 60% of viewport height | Characters fade from opacity 0 to 1 in random order, 20 ms stagger between characters | 400 ms per character | power2.out | Script literal |
| Split headlines reset | Scrolling back above the section | Timeline rewinds to progress 0 and pauses, ready to replay | Not recorded | Not recorded | Script literal |
| Smooth scrolling | Wheel / touch scroll | Inertial smooth-scroll layer over the whole page, default settings | Not recorded | Not recorded | Script literal |
| Top bar background | Crossing a section boundary | Background colour swaps to match the section beneath | 300 ms | ease | Rendered capture, both viewports |
| Dotted menu button | Hover / state change | Background colour and outline width shift | 300 ms | ease | Rendered capture, both viewports |
| Tab labels and text links | Hover / state change | Colour shift | 200–300 ms | ease where rendered; otherwise not recorded | Rendered capture and measured stylesheet |
| Hero call-to-action pill | Hover | Background colour and outline width shift | 200 ms | ease | Rendered capture, desktop |
| Chapter link blocks | Hover | Opacity, colour and height shift | 200 ms | ease | Rendered capture, both viewports |
| Map / facade overlay label | Hover | Opacity fade of the overlay | 300 ms | Not recorded (stylesheet default) | Measured stylesheet |
| Language toggle | Hover / state change | Background colour shift | 200 ms | ease | Rendered capture, both viewports |
| Close button | Hover / state change | Background colour shift | 200 ms | Not recorded (stylesheet default) | Measured stylesheet |
| Small caps mail / location links | Hover | Colour and outline width shift | 300 ms | ease | Rendered capture, mobile; measured stylesheet |
| Slider dots, if a slider is present | State change | Background and text colour shift | 100 ms | Not recorded (stylesheet default) | Measured stylesheet |
| Full-screen menu opening | Dotted menu button | Menu layer appears; wordmark turns white while open | Not recorded | Not recorded | Script literal (state only) |
| Room, style and floor-plan tabs | Click | Active panel and list swap; exactly one active at a time | Not recorded — swap instantly | Not recorded | Script literal (state only) |
| Benefits toggle | Click | Buyer and developer statement sets exchange | Not recorded — swap instantly | Not recorded | Observed structure |
| Demo form overlay | "book a demo" pill / close control | Overlay appears, pill hides; closing restores the pill | Not recorded | Not recorded | Script literal (state only) |
| Lighting toggle | Click | Fixtures switch between lit and unlit room panel | Not recorded — swap instantly | Not recorded | Observed structure |
| Video placeholders | — | Silent and still; no autoplay motion is specified | Not recorded | Not recorded | — |

No parallax, marquee, carousel autoplay, hover lift, image zoom or page-transition effect is recorded. Do not add any.

## Responsive

Breakpoints measured in the stylesheet sit at 991px, 767px and 479px max-width. At tablet width and below, multi-column feature blocks stack into one column, the side chapter navigation disappears, display headlines step down while staying uppercase and stacked, and side padding tightens from about 1.25em toward 1em. On phones, the top bar keeps the wordmark, the yellow demo pill and the dotted menu button while the language pair moves into the menu; menu links remain oversized but fit the width; product cards form a single column; room tabs wrap onto two lines; and the demo form fields stack full-width. The hero stays full-height with the headline anchored low over the placeholder panel. Verification note: rendered capture covered a 1440×900 desktop viewport and a 390×844 phone viewport; intermediate widths follow the measured breakpoints above and were not separately verified, so keep stacking behaviour simple and predictable there.

## What does not exist

- No consent or cookie banner, popup, award badge, chat widget or newsletter signup anywhere.
- No pricing tiers, plan comparison, checkout, cart or payment flow; prices appear only on product cards and order lists.
- No blog, news, team, careers, testimonials, client logos or case-study pages.
- No search field, filter sidebar beyond the apartment-selection description, account login or dashboard.
- No real photography, real renders, real maps or real video; every visual is a labelled placeholder panel.
- No social feed embeds and no external links; every address ends in .example or points to an in-page anchor.
- No second page: Plan, Estimate, Shop and Benefits are chapters of this single scroll.

## Build

Build one self-contained page with inline styles and scripts and no external requests: no webfonts, no libraries, no images. Implement the loading counter and progress bar with a 4000 ms custom-eased tween, the scroll lock release, split-character headline reveals with a 400 ms fade, 20 ms random stagger and a 60%-of-viewport trigger that resets when scrolled back above, a light inertial smooth-scroll layer, the adaptive top bar, the full-screen menu, chapter tabs with single-active behaviour, the benefits toggle, and the demo form in both its inline and overlay forms. Use semantic landmarks — header, nav, main, section per chapter, footer — with aria-expanded on the menu button and proper tab semantics on tab groups. All placeholder panels are plain blocks in the §1 palette with a centred label. Honour reduced-motion preferences throughout.

## Verify

- Palette audit: exactly the seven hex values in §1 appear, and no others, in styles, gradients, borders, shadows and placeholders.
- Brand audit: only Havenframe, its fictional products, prices, city and .example addresses appear; no real name survives anywhere.
- Motion audit: counter and bar at 4000 ms, scroll release at 7800 ms, split characters at 400 ms with 20 ms random stagger, control transitions at 100/200/300 ms as tabled, and everything marked not recorded resting settled or swapping instantly.
- Interaction audit: menu opens and closes, chapter links scroll to the right sections, exactly one room panel is active after any tab click, the benefits toggle exchanges both statement sets, and the demo overlay hides and restores the pill.
- Layout audit at 1440×900 and 390×844: hero fills the viewport, headlines never overflow, cards stack cleanly on the phone, and the top bar stays legible over both bone and near-black sections.
- Absence audit: no banner of any kind, no external requests, no audio, and no content beyond the sections specified.
