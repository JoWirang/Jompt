---
title: Emerald Canopy Journeys
sourceUrl: https://www.khaosoktravel.com
siteType: Travel & Hotels
author: tole
tags: travel, rainforest, lake-stays, private-tours, booking
---

# Emerald Canopy Journeys

## Role

You are a senior front-end engineer and interaction designer rebuilding a single, very long marketing homepage for a fictional rainforest-and-lake tour operator. Work from this specification alone. Recreate the dense mega-menu header, the full-bleed photographic hero, the trust strip, the experience-card grids with prices, the duration-based package chooser, the tiered floating-stay catalogue, the signature-journey band, the local-operator proof section, the guide and traveller-story sections, and the deep-green footer. Every brand, person, place, resort, price, and line of copy in this specification is fictional: use it exactly as written and never substitute a real-world name.

## Goal

Build one long scrolling page for "Emerald Canopy Journeys", a fictional local operator running private journeys through the invented Verdara Rainforest and across the invented Lake Serein. The page must feel abundant and commercial rather than minimal: hundreds of bookable options organised by activity, by trip length, and by where the guest sleeps, all funnelled toward one repeated planning call to action. The result is a single self-contained HTML file with embedded CSS and JavaScript, no build step, no external fonts, no external images, and no network requests of any kind.

## Rules

- One page only. Navigation items point to in-page anchors or to placeholder destinations ending in `.example`; never link to a real external site.
- Every photograph is a labelled placeholder box: a flat deep-green or warm-grey rectangle carrying a short centred label such as "Lake dawn placeholder" or "Forest trail placeholder". Do not hotlink, embed, or generate photographic media.
- Email addresses and profile links use the `.example` suffix only, for example `plan@emeraldcanopy.example`.
- Colour comes only from the measured palette in section 1. Do not introduce extra accent colours.
- Type is described by character only: a bold, slightly condensed humanist sans for display headlines, a clean neutral sans for body copy, and a wide-tracked uppercase sans for eyebrows and labels. Do not name or load a proprietary typeface.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- Prices are fictional and written in plain credits, for example "from 6,500 credits per person". Never use a real currency symbol tied to a real place.
- Motion follows the measured durations in the motion table. Where a duration is marked "not recorded", choose a restrained equivalent and do not present it as measured. Never invent a millisecond figure and claim it was observed.
- Respect `prefers-reduced-motion`: disable card lifts, image zooms, and menu fades, showing final states immediately.
- Interactive controls must be real buttons or links with visible focus states; card grids must remain fully readable with JavaScript disabled.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Paper white `#ffffff` — page ground, card faces, text on green and on imagery.
- Ink black `#000000` — headline text on light ground, footer fine print accents.
- Canopy green `#075635` — primary brand surface: header accents, section bands, buttons, footer ground.
- Deep forest `#0c4426` — darker green for hero overlays, hover states, and footer depth.
- Marigold `#fdc011` — price figures, star marks, small highlights, and the primary call-to-action fill on dark ground.
- Antique gold `#c9a24a` — eyebrow labels, hairline rules, badge borders, and secondary highlights on light ground.
- Mist `#fafafa` — alternating section ground and quiet card backing.

No other hex values may appear anywhere in the build. Tints are produced with opacity over these seven values only.

Typography by character: display headlines use a bold humanist sans with tight leading, roughly 65px for the first hero line, 48px for the second, 45–50px for section headlines, 20–22px for card titles, 16–18px for body copy, 13–14px for card meta, and 12px for dense menu and footer text. Eyebrows are uppercase, bold, 15–17px, with letter-spacing between 0.1em and 0.3em. Body line-height sits near 1.5; headline line-height near 1.05–1.15. Corner radii measured on the page cluster at 8px, 10px, 15px, 16px, 20px, and 24px for cards, with full pills (70px and above) reserved for buttons and badges, and 50% for circular marks.

Layout rhythm: a centred content column with generous side gutters on desktop, full-bleed photographic bands between card sections, and repeated three- or four-column card grids. Sections alternate white, mist, and deep-green grounds so the very long page reads as stacked chapters.

## §2 Header and mega menu

A slim top bar carries the wordmark "EMERALD CANOPY" at left in bold uppercase, followed by five top-level menu groups: "The Rainforest", "Tours", "Packages", "The Lake", "Floating Stays", plus a "Trip Planner" group and a marigold "Plan My Trip" pill button at right. Each group opens a wide mega-menu panel listing ten to twenty fictional sub-pages in small 12–13px text — for example forest walks, birdlife, waterfalls, caves, maps, night treks, rafting, cooking classes, honeymoon journeys, and family packages. Panels are white with a soft shadow, 10px radius, and a gold hairline at the top edge. On narrow viewports the groups collapse behind a single menu button; the exact collapsed behaviour beyond that button is not recorded, so keep it simple, accessible, and fully keyboard operable.

## §3 Hero

A full-viewport photographic placeholder band labelled "Verdara limestone towers over Lake Serein at dawn" fills the first screen, darkened toward the bottom with a deep-forest overlay. Near the top of the band, a wide-tracked eyebrow reads "THE OLDEST RAINFOREST ON THE CONTINENT" and beneath it the single word "VERDARA" in very large display type. Lower left, the headline stacks two lines — "Verdara Tours &" at about 65px and "Lake Serein Experiences" at about 48px — followed by a paragraph promising private tours, floating bungalow stays, jungle trekking, bamboo rafting, wildlife safaris, and tailor-made itineraries, coordinated directly with local guides, boat teams, and floating resorts. A marigold pill button reads "Plan My Trip" with a right arrow. Small print under the button credits a fictional "Journey Intelligence" planning tool. The hero must remain legible if the placeholder is a flat colour: white text, strong overlay, no reliance on image detail.

## §4 Trust strip

Directly under the hero copy, a compact strip of proof points sits on white: "200+ traveller reviews", a "Travellers' Choice 2026" badge, and the line "Real guests. Real experiences. Real stories." A second line reads "Real journeys. Real routes. Real prices." beside a repeated "Plan My Trip" button. Keep this strip short — it is a reassurance beat, not a section — with gold stars, black text, and hairline dividers between items.

## §5 Explore experiences grid

An eyebrow "EXPLORE VERDARA" and headline "Choose How You Want to Explore" open a deep-green band. A short paragraph explains the range, then a tab-like row of four filters appears: "Rainforest", "Lake Serein", "Private Experiences", "Local Experiences". Below, a dense grid of experience cards, each a photographic placeholder with an overlaid category eyebrow, a title, a meta line, and a marigold price. Fictional cards include: "Coral Cave — cave experience, forest walk and bamboo raft, 5,500 credits per person"; "Diamond Cave — limestone, short walk, 4,500 credits"; "Kestrel Viewpoint — rainforest limestone trek, 5,500 credits"; "Serein Wildlife Sanctuary — boat safari, 8,500 credits"; "Bamboo Rafting — river and rainforest, 900 credits"; "Night Trek — rainforest after dark, 1,200 credits"; "Jungle Trek — trekking, 1,900 credits"; "Sunset Cruise — private boat, 4,000 credits"; "Inner Lake Expedition — remote lake, private boat, 6,500 credits"; "Fishing with a Local Guide — lake activity, 5,500 credits". A seasonal card announces a once-a-year giant-flower trek with fictional dates. The grid ends with four wide category tiles — "Lake Experiences", "Elephants & Local Life", "Village Days", "Rainforest Adventure" — each labelled "View Experience", and a centred link "Discover All Verdara Experiences".

## §6 Packages by duration

On white ground, an antique-gold eyebrow "VERDARA PACKAGES" precedes the headline "Rainforest & Lake Tour Packages" and two paragraphs explaining that guides, boats, accommodation, and transfers are coordinated as one trip, adjusted around weather and wildlife. A reassurance line reads "Private journeys. Local experts. Flexible itineraries. Private boats." Then a second eyebrow, "FIND YOUR JOURNEY", and the headline "Choose by the time you have" introduce three duration tabs: "2 Days / 1 Night", "3 Days / 2 Nights", "4 Days / 3 Nights". The card grid below mixes durations, each card showing a category label, title, meta line, and "from" price: jungle escape from 6,500 credits, lake escape from 10,000, hidden expedition from 8,400, birdwatching from 19,000, four-experiences day from 5,500, organic luxury escape from 16,000, discovery tour from 13,000, romantic escape from 49,500 per couple, local-life journey from 8,900, wildlife escape from 30,500, family adventure from 13,400 per adult, and a private elopement journey from 165,500 per couple. Switching tabs filters the grid; the filtering animation itself is not recorded beyond the tab timing in the motion table.

## §7 Floating stays catalogue

A photographic band introduces "Find Your Stay, Between Forest and Lake", with copy about waking surrounded by rainforest or stepping onto lake water. Two large tiles split the choice: "Floating Resorts" and "Rainforest Resorts". The floating catalogue is then tiered into three labelled groups. "Classic Rafthouses" — simple stays where the lake matters more than the room — lists three fictional properties with fan rooms and shared or private bathrooms. "Comfort Stays" lists three air-conditioned properties with private bathrooms. "Premium Stays" lists three refined properties. Each property card is a placeholder image, a tier eyebrow, the property name, a facilities meta line, and a "View Resort" link. Between tiers, a highlighted banner promotes a fictional "Interactive Resort Location Guide" comparing boat travel times, with a "View All Floating Resorts" link. Repeat the banner pattern once per tier, exactly as a catalogue page would.

## §8 Where to base yourself

A text-led section on mist ground: eyebrow "WHERE TO BASE YOURSELF", headline "Start with location, not the hotel." Two paragraphs contrast staying near the fictional village of Ban Verdara and the park entrance — restaurants and services on foot — with staying further out for space, quiet, and nature. Three stay-style groups follow, each with a wide-tracked label and property cards: "Jungle & Riverside" with riverside cottages and bungalows; "Treehouses" with raised rooms in the canopy; "Mountain & Scenic Stays" with an organic farm resort, a cliffside camp, and mountain villas. Each card carries a two-sentence fictional description. This section is deliberately calmer and more editorial than the grids around it.

## §9 Signature journeys

A dark band with the eyebrow "SIGNATURE JOURNEYS" and headline "Journeys Beyond the Usual" presents original routes shaped by local knowledge. Two tabs, "Day Journeys" and "Overnight Journeys", switch between a small set of large cards: a private inner-lake journey beyond the usual cave route from 8,000 credits, a small-group dawn experience on the lake from 1,990 credits, a legendary multi-day expedition, an overnight jungle survival camp, and a wildlife expedition with a senior guide. Cards here are larger, with more photographic area and less meta text than the catalogue grids.

## §10 Why choose the operator

On white, the headline "Why Choose Emerald Canopy" sits over the bold statement "BASED HERE. OPERATING HERE." Four proof blocks with gold check marks follow in a two-by-two grid: "Local Operator" based in the valley with first-hand knowledge; "Experienced Local Guides" who know the rainforest, lake, and wildlife; "Licensed Tour Operator" with a fictional licence line; and "Coordinated Directly by Our Team" covering guides, boats, stays, and transfers. Keep the copy short and confident; this is the trust anchor before the closing sections.

## §11 Guides, planner tools, and stories

Three stacked editorial blocks close the content. First, a "Digital Edition" panel promoting a fictional local guidebook with a placeholder cover, a scan-to-explore note, and links to practical guides and transfer routes from four fictional gateway towns. Second, a "Plan Your Journey with Local Knowledge" block with guide cards for the lake, the national park, maps, best time to visit, and how to get there. Third, "Stories From Our Travellers": a photographic strip, the line "42 pages of traveller journeys, and counting", and a link to explore the archive. Each block uses the same eyebrow-headline-cards rhythm so the page stays scannable at great length.

## §12 Final call to action and footer

A full-bleed photographic placeholder band carries the eyebrow "YOUR JOURNEY INTO NATURE BEGINS HERE", a paragraph restating private tours, floating stays, jungle adventures, and wildlife encounters, and a large marigold "Plan My Trip" pill. The footer is deep forest green with white text: four link columns headed "Experiences", "Destinations", "Travel Guide", and "Packages", each listing six fictional links; a contact block with a fictional postal address in Ban Verdara, a placeholder phone number, and `plan@emeraldcanopy.example`; a fictional licence line; secure-payment wording; and terms, privacy, and disclaimer links ending in `.example`. A copyright line closes the page.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured. Loader and spinner artefacts are excluded from the genuine counts below.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Load / hover | Primary button background and label colour | Colour cross-fade | 200ms | ease | Rendered, both viewports |
| Hover / scroll | Card and panel border colour | Border-top and border-bottom colour shift | 300ms | ease | Rendered, both viewports |
| Scroll / hover | Experience and package cards | Transform lift with filter and shadow change | 500ms | ease | Rendered on mobile viewport |
| Hover | Card overlay pseudo-element | Background-colour fade | 350ms | ease | Rendered on mobile viewport |
| Scroll | Cards on desktop | Visibility, shadow, and filter state changes with zero-duration transitions | 0ms | ease | Rendered on desktop viewport |
| Hover | Links and buttons (stylesheet) | Colour and background-colour transition | 400ms | ease | Measured stylesheet |
| Hover | Generic interactive elements (stylesheet) | All-property transition | 200ms and 300ms variants | ease | Measured stylesheet |
| Hover | Imagery (stylesheet) | Filter transition | 800ms | ease-in | Measured stylesheet |
| Hover | Scalable media (stylesheet) | Scale transition | 400ms | ease-in-out | Measured stylesheet |
| Tab switch | Duration and journey tabs (stylesheet) | Tab animation | 150ms and 500ms variants | not recorded | Measured stylesheet |
| Page transition | Slide panels (stylesheet) | Horizontal and vertical slide keyframes, translate 100% | 600ms | cubic-bezier(.83, 0, .17, 1) | Measured stylesheet |
| Page transition | Fade swap (stylesheet) | Out-in opacity keyframes | 350ms | cubic-bezier(.22, 1, .36, 1) / cubic-bezier(.64, 0, .78, 0) | Measured stylesheet |
| Menu open | Mega-menu panel | Fade and slight rise | not recorded | not recorded | Not observed |
| Scroll reveal | Section headlines and cards | Entrance fade or rise | not recorded | not recorded | Not observed |
| Hero load | Hero headline and button | Entrance sequence | not recorded | not recorded | Not observed |

Genuine rendered motion was present in both viewports: eight started transitions with a positive duration on desktop and thirty-nine on mobile, dominated by the 200ms button colour fade, the 300ms border-colour shift, and — on mobile — repeated 500ms card transform, filter, and shadow transitions plus 350ms overlay background fades. Desktop card state changes rendered as zero-duration visibility, shadow, and filter transitions, so do not claim a desktop card lift was observed; the 500ms card motion is mobile-rendered evidence, supported by the stylesheet timings above. No consent control was clicked during capture, and no gate control was present.

## Responsive

Evidence covers two rendered viewports: desktop at 1440×900 and mobile at 390×844, with page heights of roughly thirteen thousand pixels in both, confirming a genuinely long catalogue page rather than a short landing page. Measured stylesheet breakpoints cluster near 981px for desktop layout, 767px and 760px for small screens, and 700px and 480px for narrow adjustments; a reduced-motion media query and a hover-capable-pointer query are also present. Honest limits: only those two viewports were rendered, so intermediate tablet behaviour is inferred from breakpoints, not observed. On mobile, card grids collapse to a single column, the mega menu hides behind a menu button, hero type scales down while keeping the two-line stack, and prices remain visible on every card without horizontal scrolling. On desktop, grids run three to four columns inside a centred column with full-bleed bands between chapters. Touch targets for tabs, filters, and card links must stay at least 44px tall on the small viewport.

## What does not exist

- No cookie or consent banner, and no consent settings control of any label.
- No newsletter modal, exit-intent pop-up, or chat widget.
- No real photography, real map embed, or real booking engine; every image is a labelled placeholder and every booking action is a placeholder link.
- No account system, login, wishlist, or checkout flow.
- No search box with live results; discovery happens through menus, tabs, and grids only.
- No video hero, autoplay media, or sound.
- No prices in a real currency and no real place, resort, licence, or review-platform names.
- No dark-mode toggle; the green, white, and marigold system is fixed.

## Build

Produce one self-contained HTML file. Structure it as header with mega menus, hero, trust strip, explore grid, packages, floating stays, base-yourself editorial, signature journeys, why-choose, guides and stories, final call to action, and footer, in that order. Use semantic landmarks, real buttons for tabs and menu groups with `aria-expanded`, and lists for card grids. Tabs filter cards with a small script that toggles hidden state and updates `aria-selected`; menus open on hover for fine pointers and on click or focus for everyone else. Placeholder imagery is a labelled div with a fixed aspect ratio per card type — wide for hero and bands, roughly four-to-three for catalogue cards, taller for signature journeys. All colour comes from the seven measured values; all type from system sans stacks chosen for the characters described. Keep the file readable: commented section markers, one style block, one script block at the end of the body.

## Verify

- Header, hero, trust strip, explore grid, packages, floating stays, editorial, signature journeys, why-choose, guides, stories, final call to action, and footer all render in order at 1440×900 and 390×844 with no horizontal scroll.
- Only the seven palette hex values appear in the file; no other hex, no named proprietary font, no real brand, place, resort, or currency anywhere.
- Every link is an in-page anchor or ends in `.example`; every email ends in `.example`; every image is a labelled placeholder box.
- Button colour fades run at 200ms ease, border-colour shifts at 300ms ease, and card lift, filter, and shadow transitions at 500ms ease where applied, matching the motion table; nothing marked "not recorded" is described as measured.
- Tabs and menus work by keyboard alone, focus is always visible, and the page is fully readable with JavaScript disabled.
- With `prefers-reduced-motion` enabled, card lifts, zooms, and fades are disabled and final states show immediately.
- No cookie banner, modal, chat widget, autoplay media, or network request occurs on load, scroll, hover, or click.
