---
title: Terrain Atlas — The Living Map for Field Teams
sourceUrl: https://felt.com
siteType: Tech & SaaS
author: tole
tags: mapping, gis, saas, field-operations, ai
---

# Terrain Atlas — The Living Map for Field Teams

## Role

You are a senior front-end engineer rebuilding a long-form marketing homepage for a fictional browser-based mapping platform, from this specification alone. Every name, person, company, place, and sentence below is invented; never substitute real organisations, products, or logos.

## Goal

Build one self-contained, responsive page that sells a simple idea: a whole operation — assets, crews, sites, sensors, and office decisions — living on one shared, editable map in the browser. The page must feel like a printed survey sheet that learned to move: warm paper, near-black ink, hairline rules, small monospace coordinate labels, elegant light serif headlines, and hand-drawn-feeling map illustrations with coloured pins, comment cards, legends, and popups floating over them. It is a very long page of calm, generously spaced sections, each pairing a short editorial statement with one large map visual; confidence comes from precision — scale bars, bearings, numbered lists, dotted grid paper.

## Rules

- One page only. Navigation items, cards, and footer links are visual links to in-page anchors or to placeholder addresses on a `.example` domain; they do not need working destinations.
- All imagery is drawn with CSS, inline SVG, or clearly labelled placeholder boxes (for example `[Placeholder: aerial photograph of a river bend, 4:3]`). Never hotlink photographs, logos, or map tiles.
- No cookie banner, consent dialog, chat widget, newsletter popup, or exit-intent overlay of any kind.
- No real brand, company, agency, database vendor, place, or person names. Customer logos are invented wordmarks set in type.
- Colours come only from the palette in §1. Map pins and legend swatches may use additional hues described in words (brick red, leaf green, dusty pink, slate blue) because they read as cartographic ink, but do not introduce new hex values for them — use named CSS colours or `currentColor` tints.
- Motion must respect `prefers-reduced-motion`: when set, scenes are static, the logo strip does not slide, and reveals are instant.
- Interactive elements are real buttons and links with visible focus states; the hero scene dots, the industry cards, and the FAQ rows must be keyboard operable.
- Do not invent extra sections, pricing tables, or sign-up forms. The only conversion actions are two repeated buttons: a solid "Start mapping free" and a quiet "Book a demo →".

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven values and no others as hex:

- Paper: `#f4f2ea` — the page background, a warm off-white like uncoated stock.
- Ink: `#1c1b18` — primary text, rules, and the dark inverted sections (where it becomes the background).
- White: `#fff` — cards, popups, menus, and panels sitting on the paper.
- Dim: `#69685f` — secondary text, captions, and inactive labels.
- Ochre: `#dc8c46` — the warm accent for highlights, underlines, and active markers.
- Ochre deep: `#a7531b` — the darker accent for small text links and eyebrow labels on paper.
- Map blue: `#2e6b9e` — links inside map cards, water, routes, and selected states.

Hairlines are ink at roughly 14% opacity over paper; soft shadows are ink at roughly 40% opacity, large and diffuse (about `0 20px 40px -24px`). A slightly deeper paper tone, described in words as pale stone, fills alternating panels and the footer. Dark sections invert the scheme: ink background, paper text, dimmed paper for secondary copy.

Typography has three voices, described by character rather than by name:

1. Display serif — a light, elegant old-style serif with fine hairlines and generous x-height, used for the hero headline, every section headline, pull quotes, and large numerals. Headlines are sentence case, tight leading (about 1.05), slight negative tracking. Hero size clamps from 40px to 76px; section headlines clamp from 30px to 62px; smaller editorial headlines clamp from 26px to 46px.
2. Grotesque sans — a neutral, slightly condensed humanist sans for body copy, buttons, menus, and card text. Body runs 15–17.5px with 1.55 line height; the lede paragraph under each headline is larger, clamping from 20px to 26px, in the serif or the sans depending on the section.
3. Monospace — a plain technical mono for eyebrows, coordinates, scale labels, table-like lists, and micro-labels. Mostly 10–11px, uppercase, letter-spaced about 0.08em. This voice is the page's signature: it appears in the header rail, over every map, and beside every numbered list.

Layout constants: content column maxes at 1320px with 34px gutters (20px on small screens); text measure sits near 760–880px; section gaps are large, 96–160px of vertical breathing room. Corners are nearly square — 3px, 4px, and 6px radii, with pills (999px) only for avatar chips and toggle-like controls, and full circles for pins and dots. A faint dotted grid (24px step, sub-pixel dots, ink at 20%) textures the paper behind the hero and several sections, like graph paper showing through.

## §2 Header, menus, and the coordinate rail

A slim top bar, about 92px tall on desktop, sits on the paper with a hairline beneath. Left: a compact wordmark — a small folded-map glyph drawn in SVG beside "Terrain Atlas" in the sans, medium weight. Centre-left: three menu triggers labelled "Platform", "Industries", and "Resources", each with a small chevron, followed by a plain "Pricing" link. Right: "Log in" as a quiet text link, "Book a demo" as an outlined button, and "Start mapping free" as the solid ink button with paper text. On narrow screens the triggers collapse behind a "Menu" button; the two conversion buttons stay reachable in the opened panel, with "Log in" above them.

Each trigger opens a wide white dropdown panel (6px radius, hairline border, soft shadow) anchored under the bar. The Platform panel is two columns: a left column headed "Use cases" with two entries ("Site selection — where shortlists become decisions", "Field operations — the map your crews update on site"), and a right column headed "Products" with seven entries, each a name plus a one-line description: "Web Mapping — analysis, queries, and editing in the browser"; "Atlas Assistant — ask questions and build maps in plain language"; "Cloud Sources — connect databases, warehouses, and buckets"; "Dashboards — charts and filters on the map, no code"; "Imagery — stream and analyse aerial pictures at full resolution"; "Field App — collect data on site, even offline"; "App Development — build map apps with the SDK and API". The Industries panel lists the twelve industries from §9 in two columns, each with a short descriptor. The Resources panel is a single column: Customers, Blog, Webinars, Tutorials, Map Gallery, Help Center, Developer Docs. Menu rows highlight with a pale stone background on hover; only one panel is open at a time, and it closes on Escape or when focus leaves.

Threaded through the header and repeated in the footer is a surveyor's coordinate rail: a strip of monospace readouts — latitude and longitude, projected X/Y in metres, easting/northing in metres and feet, a bearing that ticks between nearby values (for example 041.0°, 040.6°, 042.1°), a zoom level that counts from 11.0 upward, and a coordinate-system label that cycles through three invented codes. A scale bar sits with it, its segments and labels stepping through 3 km, 2 km, 1 km, 500 m, 300 m, 200 m, 100 m (and imperial equivalents) as the zoom changes, with a metres/feet toggle. This rail is decorative but precise: keep the numbers tabular, the labels uppercase, and the whole strip quiet in dim ink. A "Skip to content" link precedes everything for keyboard users.

## §3 Hero — headline over drawn map scenes

The hero fills the first screen. Left-aligned within the content column, a monospace eyebrow reads "BROWSER-NATIVE MAPPING", then the serif headline across three or four lines: "The spatial infrastructure your business runs on", with the word "spatial" (or an equivalent key word) carrying a hand-brushed ochre underline that sweeps in shortly after load. Beneath, four short rotating lines of supporting copy, one visible at a time, each describing a scene: crews and office communicating on the same map in real time; asking the assistant a plain-language question and getting a map back; every asset a crew touches logged with photos to prove it; layering data to find the best location for a project. The active line is full ink, the others dimmed, and clicking a line jumps to its scene. Below the copy sit the two conversion buttons, then a row of four small scene dots (28px touch targets, 8px visible circles) marking progress.

Behind and to the right, a very large drawn map illustration bleeds off the right edge of the viewport — wider than the screen, anchored so the headline overlaps its quieter left portion. Four scenes crossfade in this frame, each a hand-inked landscape (a county road with pothole pins and a comment thread; a waterfront warehouse district with a drive-time ring; a utility corridor with hazard shading and pole markers; a solar-siting parcel map with suitability washes), drawn as layered SVG linework in ink with restrained colour washes. Over each scene float small white interface cards: avatar chips with initials, a comment card ("Four open on County Rd 9 — can we fill them before Friday?" / "Patch truck is on the way, starting from the north end."), a legend, a popup with two or three statistics, and coloured pins that pop in with a slight overshoot. A pulsing ring marks the "you are here" point. Scenes auto-advance when the hero is on screen and the tab is visible, pause on hover or focus within, and support swipe on touch. If animation is unavailable or reduced motion is set, the first scene simply stands still with its cards visible — never a blank frame.

## §4 Logo strip and "whole operation" overview

Directly under the hero, a quiet strip headed in mono "RUNNING ON TERRAIN ATLAS" carries a slow, endless marquee of invented customer wordmarks set in type — a dozen names such as Northwind Freight, Harborline Energy, Cedar County, Vela Retail Group, Alto Utilities, Brinemark Insurance, Solace Solar, Fenwick Telecom, Marble Arch Estates, Kite & Co, Juniper Agriculture, and Portside Transit — in ink at reduced opacity, duplicated so the loop is seamless, pausing on hover. No logos are images; each is a distinct typographic treatment (small caps, bold grotesque, serif italic, mono) at a uniform optical size.

Next, an editorial section: mono eyebrow "UNDERSTAND", serif headline "See your whole operation on one map", and a lede explaining that asset records, geographic data, and field reports usually live in three systems, and here they share one map. Below is a large framed visual — a labelled placeholder for a looping product film with a poster frame showing a city map with layered pins — with a "Watch the full video" button that opens an inline player area (a placeholder panel with a close button labelled "Close ✕" is acceptable; no external video host). The frame has a hairline border, 6px radius, and a caption bar in mono describing the scene.

## §5 Live data sources

Eyebrow "CLOUD SOURCES", headline "Live data, from wherever it lives", lede: connect a database once and every map built on it stays current; if you do not run one, a hosted server stores raster and vector data with permissions and live editing built in. The visual is a row of twelve source marks — invented generic tiles labelled things like "Object Storage", "Warehouse", "Lakehouse", "GIS Server", "Cloud Drive", "SQL Database", "Spreadsheet", "CSV Upload", "Tile Service", "Imagery Archive", "Sensor Feed", and "API Endpoint" — each a 32px glyph in a white tile. On scroll into view, each mark first appears as a faint pencil sketch, then inks in solid, staggered left to right, like a draughtsperson finishing a plate. Under the row, three short columns explain sync, permissions, and freshness in two sentences each. A text link "Explore cloud sources →" closes the section.

## §6 Assistant band — ask in plain language

A full-bleed band, slightly deeper paper or inverted ink, presents the assistant. Eyebrow "ATLAS ASSISTANT", headline "Geographic expertise, a prompt away." Three example prompts rotate as tabs — "Which of our lines cross very high fire-hazard ground?", "Which sites sit inside the hundred-year floodplain?", "Who should we send to the reservoir crew call-out?" — each with a place label in mono (invented: "Fire season — Ember Valley", "High water — Millbrook Flats", "Crew dispatch — Heron Reservoir") and a small map thumbnail placeholder. The active example plays a staged sequence inside a white panel: the question types or fades in, then reasoning steps rise one by one ("Found 1 layer · Hazard severity zones", "Intersected 3 lines, 6.8 mi, with very high zones", "Cut 2 segments for the work order"), pins pop onto a mini map, a legend draws itself, and a progress hairline fills across the panel top over the full dwell before the next example begins. A link "Meet the assistant →" sits beside the tabs. The sequence must be skippable by clicking a tab and must settle into a complete static state under reduced motion.

## §7 Capability grid — eight numbered powers

Eyebrow "WEB MAPPING", headline "Gain mapping superpowers", lede noting that raster analysis, queries, and spatial analysis once needed specialist desktop software and an afternoon, and now take a few clicks or a prompt in the browser. A large looping visual placeholder (map with hexagon aggregation and a query panel) heads the section, followed by a grid of eight numbered capabilities, each with a mono numeral (01–08), a sans heading, and two lines of copy: Geocoding (drop in a spreadsheet of up to 10,000 addresses and see every one placed); Ready-made data (boundaries, demographics, flood risk, and infrastructure layers ready to add); Drive-time areas (who lives within a twenty-minute drive of any site); Hexagon aggregation (millions of points become clear hotspots); Spatial analysis (buffer, clip, intersect, and count points in polygons, no code); Print layouts (client-ready pages with logo, legend, scale bar, and north arrow); Exports (take data back out in open formats); Real-time collaboration (edit the same map together and watch changes land). Cards are separated by hairlines rather than boxed; hovering a card lifts it slightly with a soft shadow. A "Explore web mapping →" link ends the section. The grid is four columns on desktop, two on tablet, one on phones.

## §8 Field app, developers, and sharing

Three alternating editorial sections follow the same rhythm — eyebrow, serif headline, lede, link, large visual — with the visual side alternating left and right.

Field app: eyebrow "FIELD APP", headline "Close the loop between the field and the office". Copy: send crews out with maps and forms that work offline; every inspection, photo, and note lands back on the shared map the same day. Visual: two phone-shaped placeholder frames side by side, one showing a download-for-offline checklist, the other a survey form over a map, slightly overlapping a background map sheet.

Developers: eyebrow "FOR DEVELOPERS", headline "Build your business logic into the map". Copy: embed maps with a JavaScript SDK, automate from a scripting language or a REST API, and respond to changes with webhooks, without standing up tile servers or writing rendering code. Visual: an exploded stack diagram placeholder — layers labelled data, tiles, styling, app — drawn as offset sheets with mono annotations.

Sharing: eyebrow "COLLABORATION", headline "Share maps with clients, teams, and the public". Copy: send a link or embed a live map; viewers comment without a seat and nobody needs training to explore. Visual: a horizontal strip of three map snapshots (planning, review, public) in a scrollable row that centres the middle snapshot on load, with comment pins and avatar chips. Each section's link uses the pattern "Explore the field app →", "App development →", "Web mapping →".

## §9 Customer stories and industries

Eyebrow "CUSTOMER STORIES", headline "Teams that run on Terrain Atlas", with an "All customer stories →" link at the right. Three story cards in a row: each has a logo wordmark placeholder, a serif pull quote, an invented name and role ("Maren Holt, Head of Location Intelligence, Northwind Freight"), and a headline link ("How Northwind plans tomorrow's charging network"). Quotes are about self-serve insight, hours saved per analysis, and planners visualising data quickly. Cards lift on hover with the standard shadow; the whole card is one link.

Eyebrow "INDUSTRIES", headline "See how teams like yours use the map". A grid of twelve industry cards, each with a small map-thumbnail placeholder at top, a heading with an arrow ("Agriculture →"), and one line of copy: verify on-farm practices and track every field; coordinate departments and publish maps for residents; run field surveys and monitor change across sites; free maps for teaching and student projects; screen sites, track leases, inspect assets; bring drawings and drone imagery together for client review; stream imagery and deliver maps to clients; see which properties sit in flood and wildfire zones; track every deal on its parcel; pick the next site and watch store performance; plan the next build and keep crews in sync; plan transit service and analyse fleet positions at scale. Three columns on desktop, two on tablet, one on phones; thumbnail placeholders carry mono labels naming the scene.

## §10 Security, gallery, questions, and closing

Security: eyebrow "SECURITY", headline "You own your data, and it stays secure". Three numbered rows (01–03) with hairline dividers: independent audit and privacy compliance, with encryption in transit and at rest and reports available on request; hosting in your region, with a choice of invented regions or your own cloud account on the enterprise plan; access you control, with view/comment/edit permissions per project and single sign-on. Each row ends with a small link ("How we protect your data →", "Hosting options →", "Permissions and SSO →").

Gallery: eyebrow "MAP GALLERY", headline "See how people around the world are mapping", "All maps in the gallery →" at right. Six gallery cards, each a map placeholder with a mono category label, a title, and two lines of description: business development opportunity areas; damaged building detection from satellite imagery; bike-share mobility patterns; wildfire risk assessment; solar site suitability; forest-loss monitoring over two decades. Invented places only.

Questions: eyebrow "FAQ", headline "Common questions". Four numbered accordion rows (01–04): Can this replace our desktop GIS? (yes — maps, analysis, dashboards, and field collection in the browser, and existing services and files connect so teams move at their own pace); Does it come with data, or do we bring our own? (both — a ready-made library plus your files and live links); What data can we bring? (almost anything with a location: spreadsheets, drawings, imagery, database tables, sensor feeds); How is our data protected? (encryption, regional hosting, granular permissions, audit reports on request). Rows expand smoothly, one or several open at once, with a plus/minus indicator.

Closing: a centred final section on dotted paper — eyebrow "TRY TERRAIN ATLAS", large serif headline "Bring your data, see it on the map", one line of copy ("Connect a database or drop in a file and see your data live on a map in minutes."), and the two conversion buttons again, larger. Beneath, the coordinate rail from §2 returns as a bookend.

Footer: ink background, paper text. Top row: wordmark and the line "The map your business runs on", with the coordinate readouts in mono at the right. Four link columns — Platform (Web Mapping, Atlas Assistant, Cloud Sources, Dashboards, Imagery, Field App, App Development), Industries (the twelve from §2), Resources (Customers, Blog, Webinars, Tutorials, Map Gallery, Explore Data, Help Center, Developer Docs, Compare), Company (About, Careers, Security, Open Source, Reviews, Privacy, Terms). Bottom row: "© 2026 Terrain Atlas" and the coordinate-system label. A contact line uses `hello@terrain-atlas.example`. Footer links are dimmed paper, brightening on hover.

## §8A Motion Table

Only measured motion is listed. Durations are milliseconds; "not recorded" means the behaviour exists in layout but no timing was observed, so keep it instant or use the nearest listed pattern without claiming a measurement.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Brushed underline on hero key word | Clip-path sweep revealing the stroke | 550 ms | cubic-bezier(0.5, 0, 0.3, 1), 800 ms delay |
| Page load / scene change | Hero scene illustration | Crossfade between scenes | 700 ms | ease |
| Page load / scene change | Hero supporting-copy lines | Opacity and rise of the active line; inactive lines dim | 600 ms | ease, 150 ms delay; visibility flips after 500 ms |
| Scene dwell | Hero auto-advance | Hold on a finished scene before advancing | 3000 ms hold, 1500 ms pre-advance pause, 700 ms leaving phase | Script-timed; pauses off-screen or when tab hidden |
| Scene change | Map pins and popup cards | Pop in with slight overshoot, staggered | 450 ms transform, 350 ms opacity | cubic-bezier(0.2, 0.9, 0.3, 1.3); delays staggered roughly 0–900 ms |
| Scene change | Small pins and markers | Quick pop | 150 ms | cubic-bezier(0.2, 0.9, 0.3, 1.3) |
| Continuous | "You are here" ring | Expanding pulse, scale 0.6 → 1.5, fading out | 1800 ms | ease-out, infinite |
| Header rail | Scale bar | Width and margin step as zoom label changes | 250 ms | ease; label swaps are stepped, not faded |
| Header rail | Zoom / scale readouts | Stepped value changes | 100 ms cycle | linear, step-end keyframes |
| Hover / focus | Menu triggers | Colour change; chevron rotates and fades | 150 ms colour, 200 ms chevron | ease |
| Open / close | Dropdown panels | Fade and slight rise | 180 ms | ease |
| Hover | Menu rows | Background and text colour | 140 ms | ease |
| Scroll into view | Source marks (§5) | Pencil sketch fades out as solid ink fills in, staggered | 1000 ms each | cubic-bezier(0.3, 0.2, 0.2, 1) ink, ease pencil; 90 ms stagger starting at 150 ms |
| Assistant sequence | Question, steps, answer lines | Rise and fade in sequence | 450–600 ms | cubic-bezier(0.2, 0.7, 0.2, 1); delays staged 200–2250 ms |
| Assistant sequence | Map pins in panel | Pop | 300–350 ms | linear keyframes; delays about 1600–2000 ms |
| Assistant sequence | Legend / route drawing | Stroke draw-on | 900 ms | linear, about 1950 ms delay |
| Assistant sequence | Progress hairline | Fills across panel during dwell | 9000 ms | linear |
| Continuous | Logo strip | Endless horizontal slide, one full set width | about 60000 ms per loop | linear, infinite; pauses on hover |
| Hover | Capability, story, gallery cards | Lift with soft shadow | 160 ms | ease |
| Hover | Buttons and text links | Colour / border / background | 140–180 ms | ease |
| Click | Hero scene dots | Jump to scene (timing as scene change above) | not recorded separately | — |
| Click | FAQ rows | Expand / collapse | not recorded | — |
| Scroll | Section reveals outside §5–§6 | not recorded | not recorded | Keep content visible without scroll-triggered hiding |

## Responsive

Breakpoints measured in the stylesheet: 960px, 720px, and 480px (with matching min-width queries just above 960px and 720px). Above 960px the page uses the full 1320px column, multi-column grids, and the bleeding hero illustration. At or below 960px, gutters shrink to 20px, two-column editorial sections stack, the capability grid drops to two columns, industry and gallery grids drop to two, the header triggers collapse behind the Menu button, and logo wordmarks render smaller. At or below 720px, story cards stack, the sharing strip becomes a swipeable row, and phone frames in §8 sit side by side at half width. At or below 480px, everything is single column, the hero headline sits at its 40px floor, the illustration becomes a full-width sheet beneath the copy with its cards scaled down, and the coordinate rail wraps to two lines with the least important readouts hidden. The page is roughly 11,750px tall at 1440×900 and 16,860px at 390×844; both viewports were captured, but intermediate widths and landscape phones were not separately verified, so treat the stacking order above as the requirement rather than pixel-matching any single width. Touch targets stay at least 28px for scene dots and 44px for primary buttons.

## What does not exist

- No pricing table, plan comparison, or checkout — only the two conversion buttons.
- No sign-up form, email capture field, or newsletter box anywhere on the page.
- No cookie or consent banner, and no chat bubble.
- No real map tiles, satellite imagery, or third-party embeds; every map is drawn or a labelled placeholder.
- No blog feed, testimonial carousel controls, or star ratings; stories are three static cards.
- No dark-mode toggle; dark sections are fixed inversions within the page.
- No search box in the header.
- No video autoplay with sound; the overview film is muted, looping, and behind a play button.
- No footer social icons row beyond text links.

## Build

Single HTML file, embedded CSS, small vanilla JavaScript; no build step, no external requests. Header, main (one section per §3–§10 block), footer. CSS custom properties hold the seven palette values, three type stacks (system fallbacks fine), radii, and the 1320px column. Hero scenes and thumbnails are inline SVG linework; photographic areas are labelled placeholder boxes with aspect ratios. Script duties: hero rotation (dots, copy lines, swipe, visibility pausing), dropdowns with Escape, coordinate rail, assistant sequence, scroll-triggered ink-in via IntersectionObserver, FAQ, mobile menu. With JavaScript disabled the page must still read completely — first scene shown, menus as plain lists, first assistant example finished, FAQ answers visible. Honour `prefers-reduced-motion` in CSS and timers.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the stylesheet; no other hex anywhere.
- The wordmark, people, companies, and places are all invented; no real organisation is named; the only email or external-style link uses a `.example` domain.
- Header menus open one at a time, close on Escape, and are fully keyboard reachable; the mobile menu exposes log-in and both conversion buttons.
- Hero cycles through four scenes with matching copy lines and dots, pauses off-screen, on hover, and under reduced motion, and shows a complete static scene with JavaScript off.
- Coordinate rail readouts step plausibly and the scale bar labels match the zoom; metres/feet toggle swaps label sets.
- Assistant examples advance with staged steps, pins, legend draw, and a filling progress hairline; clicking a tab restarts that example cleanly.
- Source marks ink in once, staggered, when scrolled into view, and are solid immediately under reduced motion.
- Capability grid shows eight numbered items; industries twelve; gallery six; FAQ four; footer columns complete.
- At 390px wide there is no horizontal scrolling except the intentional sharing strip and logo marquee; headline, buttons, and scene dots remain usable.
- No consent banner, popup, chat widget, pricing table, or form appears at any viewport.
- Motion timings match §8A where listed; nothing animates that the table marks not recorded beyond an instant state change.
