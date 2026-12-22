---
title: Floorplan Fade
sourceUrl: https://awedeco.com/t/the-shrinking-apartment/
siteType: Editorial & Magazine
author: tole
tags: data-story, scrollytelling, 3d, housing, interactive
---

# Floorplan Fade — The Dwindling Dwelling

## Role

You are a front-end developer and data-story designer building a single-page interactive editorial feature for a fictional home-design studio. You care about true-to-scale geometry, calm typography, and motion that explains rather than decorates. Every number on the page must be internally consistent: one fixed monthly budget, one price-per-area rate per fictional city, and every derived figure computed from those two inputs.

## Goal

Build one long scrolling page that shows what a fixed monthly rent of $1,450 buys in 200 fictional cities. The centrepiece is a true-to-scale 3D square apartment that physically shrinks — and loses its furniture piece by piece — as the reader scrolls through seven narrative steps from the most generous city to the tightest. After the story, the reader can pick any city and budget and watch the same apartment resize, explore a 3D map of all 200 cities as buildings, read the full ranked table in two modes, compare two floor plans side by side at identical scale, download the dataset, and read the methodology, furnishing rules, frequently asked questions, and sources. The page should feel like a quiet magazine feature with a working instrument embedded in it, not like a dashboard.

## Rules

- One page only. No routing, no accounts, no checkout, no comments, no newsletter modal.
- All cities, people, prices, and copy are fictional. Invent 200 plausible city names with fictional region abbreviations; never reuse a real city, person, publication, or dataset name.
- The budget figure $1,450 is the single source of truth for the story steps, the map, and the default ranking. Changing the budget in the explorer changes only the explorer apartment and its readouts, never the story.
- Geometry is honest: the apartment is always square, its side is the square root of its area, and furniture is drawn at fixed real-world sizes. If a piece no longer fits the furnishing order, it leaves; pieces never shrink to fit.
- Media are labelled placeholder boxes with descriptive captions (for example "Placeholder: isometric apartment render"). No external images, no stock photos, no logos.
- Links and emails use the .example suffix only, for example hello@floorplanfade.example and https://floorplanfade.example/data.
- No cookie or consent banner of any kind.
- Motion is explanatory: resizing, furniture exits, map growth, and day/night lighting. No decorative loops, no parallax for its own sake, no autoplaying carousels.
- Respect reduced-motion preferences: with reduced motion on, state changes apply instantly and scroll steps swap without tweening.
- Everything must work with a keyboard: selects, sliders, segmented controls, and ranking search are native or properly labelled controls with a visible focus ring.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as listed:

- Paper white #ffffff — page background and card surfaces.
- Ink #111827 — primary text, headings, focus ring.
- Coral #ff7675 — the single accent: below-average markers, the bed rectangle in comparisons, active states, chart bars under the average.
- Deep coral text #c2413f — coral used as small text where the lighter coral would fail contrast.
- Soft ground #eef0f3 — the 3D stage floor and recessed panels.
- Hairline #e5e7eb — borders, dividers, ranking row rules.
- Muted slate #4b5563 — secondary text, captions, bylines, table sub-figures.

No other hex values. Tints are made by layering these at opacity, never by introducing new colours. The night view of the map is achieved by dimming lights and darkening the ground through opacity and lighting, not by a second palette.

Type is two voices. Display headings use an elegant high-contrast serif with bracketed serifs and old-style proportions, set tight, sentence case, never uppercase. Body, controls, and data use a humanist geometric sans with open apertures and tabular figures for numbers. Measured sizes: hero title fluid from about 2.6rem to 5.6rem; section headings fluid 32px to 44px; step titles around 26px to 32px; standfirst fluid 1.1rem to 1.32rem; body 15px to 17px; captions and table sub-figures 13px to 14px; ranking figures about 0.95rem with tabular numerals. Line length for prose stays near 65 characters; the hero column caps near 920px inside a 1200px container with 24px gutters (16px on small screens).

Shape language: cards radius 24px, pills and segmented controls fully rounded (999px), small controls 10px to 14px, ranking bars 2px. Focus ring is a 3px solid ink outline offset by 2px. Shadows are soft and rare; hairlines do most of the separation.

## §2 Header and navigation

A slim sticky header, about 73px tall on desktop and 65px on mobile, white with a hairline bottom border. Left: the wordmark "Floorplan Fade" in the serif. Centre or right: a short nav of fictional studio sections — Rooms, Styles, Guides, Tools, About, Contact — as plain text links in the sans at 15px, colour transitioning over 200ms ease on hover. A "Tools" item may open a simple dropdown listing fictional calculators (paint, tile, flooring, shelf sag, rug size), opening with opacity and a small vertical shift over 300ms ease; it closes on Escape and on outside click. The current feature is marked in the nav with deep coral text. No search icon, no cart, no avatar. A skip-to-content link is the first focusable element.

## §3 Hero

Centred column, max width about 920px, generous top padding fluid between 48px and 112px. Eyebrow in small muted sans: "Interactive feature · Housing". The serif title "The Dwindling Dwelling" at the fluid display size. Standfirst, two to three sentences: the same $1,450 a month rents 1,340 square feet in the most generous fictional city and 205 in the tightest; scroll and watch one apartment lose its furniture across 200 cities, then see how the ranking changes once local incomes count. Byline line in muted 14px: "By Mara Ellison, interior designer. Data: fictional rent survey, March 2026; incomes from a fictional census release, 2024. Updated 26 November 2026." Below, a scroll cue: the word "Scroll" and a thin downward chevron, static or gently fading; if animated, its timing is not recorded — keep it subtle and honour reduced motion. No hero image; the 3D stage directly below is the visual.

## §4 Scrollytelling apartment (the centrepiece)

Layout: a sticky stage occupying the right two-thirds (full width behind the cards on mobile) and a column of seven step cards scrolling over or beside it. The stage is a soft-ground #eef0f3 panel, radius 24px, containing a real-time 3D isometric square room: pale floor slab, two low walls, a window opening whose light changes with area, a kitchenette run, a bathroom pod, and furniture at true scale — queen bed, three-seat sofa, dining table with four chairs, desk, bookcase, reading chair, plant. A dashed outline on the floor marks the national-average footprint (685 sq ft) so the reader always sees the current room against the average. A HUD chip in the stage corner shows current city, area in sq ft and m², and approximate side length ("about 37 by 37 feet"); the numbers count or crossfade as the room changes — exact counter timing is not recorded.

The seven steps, each a white card (radius 24px, hairline border, 24px padding) with a serif step title and two to four sentences of fictional copy:

1. Port Loma, PL: 1,340 sq ft — the most space anywhere; a two-bedroom footprint with dining table, desk, reading chair, and a guest who stays the weekend.
2. Harborfield, HF: 950 sq ft — a large city that still rents most of a two-bedroom; size alone does not make a city expensive.
3. The national average: 685 sq ft — about 40 sq ft less than a year earlier; the dining table is the first thing to go.
4. Northbridge, NB: 450 sq ft — less than half of Harborfield for the same cheque; desk and bookcase gone, home office on the kitchen counter.
5. Solmar, SM: 420 sq ft — a large studio; storage climbs the walls and every piece does two jobs.
6. Kingsport, KP: 300 sq ft — the sofa is gone and the bed has become the living room.
7. Crown Island, CI: 205 sq ft — about a dorm room; nobody truly rents this for $1,450, it is the average rate applied to the budget, and a 685 sq ft home at that rate runs near $4,850 a month.

As each step becomes active, the room tweens to the new area: side length, wall positions, floor slab, dashed average outline, and camera framing all move together over about 1600ms with a strong ease-in-out (measured script literal: 1.6s, power3-style in-out). Furniture that no longer belongs exits over about 800ms ease-out (measured literal 0.8s), fading and sinking or sliding out in the fixed furnishing order: plant and reading chair first, then dining table, bookcase, desk, sofa; bed, kitchenette, and bathroom stay to the end. Window light intensity tweens over about 1600ms ease-in-out as area changes (measured literal 1.6s). Step cards themselves fade and rise slightly when they become active — 300ms ease on opacity and transform is the measured card transition; do not add bounce. Scrolling back up reverses everything exactly: furniture returns in reverse order, the room grows, light brightens.

## §5 Explorer: try your own city and budget

A section headed "Try your own city and budget" with a short lead line. Controls row: a city select listing all 200 fictional cities (default the most generous), a budget range slider with a numeric readout (default $1,450, sensible fictional range such as $600 to $3,500), and two buttons: "Download share card" and "Copy link". The same 3D apartment, reused at a smaller stage size, resizes live as controls change, using the same 1600ms in-out resize tween and 800ms furniture exits; rapid slider drags retarget the tween rather than queueing. Readouts beside the stage: area in sq ft and m², side length, price per sq ft, what a 685 sq ft home would cost at this rate, and an everyday comparison line (for example "about 4.2 parking spaces" or "about 1.9 table-tennis tables") computed from fixed reference areas. "Copy link" copies a URL encoding city and budget and confirms inline ("Link copied") for about two seconds; the confirmation timing is a script timeout of roughly 2000ms. "Download share card" renders a labelled placeholder card summarising city, budget, and area — in this replica it may download a generated text or canvas card; no external service. Deep links with city/budget parameters open the page scrolled to the explorer with those values applied.

## §6 Map: every city at $1,450

Section head "Every city at $1,450", lead: all 200 cities, each building standing where the city is; the taller it is, the more space the rent buys; coral buildings fall below the national average. A full-width 3D stage (soft ground, radius 24px) shows a stylised fictional landmass with 200 extruded columns at city positions, height proportional to area. Controls above the stage: a budget readout tied to the fixed $1,450 (display only), and a "Night view" toggle button. Hint text under the stage: "Drag to turn the map. Select a building to load that city in the apartment above."

Interactions: drag rotates the map with inertia-free direct mapping; scroll or pinch zoom is optional and must not trap page scroll. Hovering or tapping a column highlights it and shows a tooltip with city, area, and rate. Clicking a column loads that city into the explorer apartment and smooth-scrolls to it; a selection ring pulses outward once — measured literals: ring scale to 1.6 over 900ms ease-out while fading over 900ms ease-in. Columns grow in on first view with a stagger: each column tweens height over about 1200ms with a strong ease-out and a per-column delay of 150ms plus 25ms per index (measured literals 1.2s, delay 0.15 + i × 0.025); a selected column re-grows over about 700ms with a back-out ease (measured literal 0.7s, back.out(2)) and a smaller 600ms ease-out settle for repeat selections. Night view tweens lighting and window glow over about 1200ms ease-in-out (measured literal 1.2s): ground darkens, columns dim, small warm windows appear; toggling back reverses it. A camera "hop" to a selected city, if implemented, uses measured literals of 1000ms in-out out, a 550ms hold, and 1100ms in-out back. Keyboard users get an equivalent list or select; the map itself is aria-hidden decoration with a text summary.

## §7 Full ranking

Section head "The full ranking", lead explaining square feet that $1,450 rents in each city, most to least. Two segmented pill controls: mode — "Same $1,450 everywhere" versus "30% of local income" — and scope — "All 200" versus "50 most populous". A search field labelled "Find a city" filters rows live. A note line explains the income mode: each city's rent is 30% of median household income, the usual affordability line, and the monthly rent sits under each figure.

Each row: position number, city name with metro-area sub-label where relevant, a horizontal bar proportional to area (ink above average, coral below), the area figure in tabular numerals, and a sub-figure — price per sq ft in fixed-budget mode, monthly rent in income mode. Rows are hairline-separated, 15px sans, generous vertical padding; the top three and bottom three may carry a small deep-coral or ink tag ("Most space", "Least space"). Switching mode or scope re-sorts and re-bars the list; animate bar widths over 500ms with a cubic-bezier(0.22, 1, 0.36, 1) ease (the one measured custom easing) and fade rows over 300ms ease; exact row-flip timing beyond that is not recorded. Search with no matches shows a single muted line: "No city matches that search." All 200 rows exist in the DOM or are rendered from one data array; counts in the segmented labels always match the rows shown.

## §8 Compare two cities to scale

Section head "Compare two cities to scale", lead: both floor plans use the same scale; the coral rectangle is a queen bed, 60 by 80 inches. Two columns, each with a city select (defaults: most generous versus tightest), a square floor-plan panel on soft ground with the room outline drawn to shared scale, the coral bed rectangle inside at true relative size, a dashed average outline, and a caption with city, area, side length, and rate. Changing either select redraws that plan; animate the outline size over about 500ms with the cubic-bezier(0.22, 1, 0.36, 1) ease and crossfade the caption over 200ms ease. A verdict line under both plans states the ratio in plain words, for example "Port Loma gives you about 6.5 times the floor of Crown Island for the same $1,450." On mobile the columns stack but the shared scale is preserved — the larger plan may touch the panel edges, the smaller stays honestly tiny.

## §8A Motion Table

Reconciled from rendered capture first, then measured styles, then script literals. Anything not observed is "not recorded" and must stay subtle.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll step becomes active | 3D room slab, walls, camera | Resize to new area, reframing | 1600ms | power3-style in-out | Script literal |
| Scroll step / explorer change | Furniture piece leaving or returning | Fade and slide/sink out, fixed order | 800ms | power2-style out | Script literal |
| Area change | Window light intensity | Brighten or dim with area | 1600ms | power2-style in-out | Script literal |
| Step card activation | Step card | Opacity and slight rise | 300ms | ease | Measured style |
| Map first in view | 200 columns | Grow to height, staggered 150ms + 25ms per index | 1200ms | power3-style out | Script literal |
| Map column selected | Column | Re-grow with overshoot | 700ms | back-out (strength 2) | Script literal |
| Map column reselected | Column | Settle to height | 600ms | power2-style out | Script literal |
| Map selection | Ground ring | Scale to 1.6 while fading out | 900ms | ease-out scale, ease-in fade | Script literal |
| Night view toggle | Map lighting and windows | Day to night crossfade | 1200ms | power2-style in-out | Script literal |
| Map camera hop to city | Camera rig | Move out, 550ms hold, return | 1000ms / 1100ms | power3-style in-out | Script literal |
| Ranking mode/scope switch | Bars | Width change | 500ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured style |
| Ranking switch | Rows | Fade | 300ms | ease | Measured style |
| Compare select change | Floor-plan outline | Resize to shared scale | 500ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured style |
| Nav link / button hover | Links, buttons | Colour and background change | 200ms | ease | Measured style |
| Dropdown open | Tools menu | Opacity and vertical shift | 300ms | ease | Measured style |
| Card hover | Tool and use-data cards | Lift and shadow | 500ms | cubic-bezier(0.22, 1, 0.36, 1) transform, ease shadow | Measured style |
| Stage or panel reveal | Panels | Opacity fade | 800ms | ease | Measured style |
| Background state change | Highlighted panel | Background colour wash | 1200ms | ease | Measured style |
| Copy link confirmation | Inline status text | Appears, clears after about 2000ms | not recorded (timeout only) | — | Script timeout |
| Hero scroll cue | Chevron | Gentle fade or bob | not recorded | — | Not observed |
| HUD number change | Area readouts | Count or crossfade | not recorded | — | Not observed |
| Tooltip show/hide | Map tooltip | Fade | 200ms | ease | Measured style |

Rendered capture evidence: desktop recorded 544 genuine started transitions and mobile 89, all CSS transitions (mostly 200ms colour/background/transform on hover and scroll, 500ms card lift and shadow, 800ms panel fades); no consent, spinner, or loader artifacts were counted, and the 3D tweens run on canvas, so their timings above come from script literals rather than rendered events.

No keyframe animations exist in the measured styles; all continuous motion comes from script tweens and transitions. Do not invent looping keyframes. Reduced motion: every tween above becomes instant, the map renders at final heights, and night view swaps without fading.

## §9 Use this data

Section head "Use this data", lead: free to republish with a link back to this page; download all 200 cities or share a single one. Two cards side by side (stacked on mobile), white, radius 24px, hairline border, hover lift over 500ms as in the motion table. Card one: "Download" — "All 200 cities as CSV", a sentence listing columns (city, region, metro area, square feet and square metres for $1,450, rent per square foot, rent for 685 sq ft, median household income, rent and space at 30% of that income, population, sources), and a pill button "Download CSV" that generates the file client-side from the same data array. Card two: "Share one city" — pick a city in the apartment above, then download its share card or copy a link that opens the page on that city; buttons scroll to the explorer. Contact for corrections: data@floorplanfade.example.

## §10 Methodology

Section head "How the numbers were calculated". Four to five prose paragraphs in the 65-character column, fictionalised: the space figures come from a fictional 2026 rent survey of 200 large cities using fictional listings data from March 2026 for buildings with 50 or more units; average rent divided by average unit size gives price per square foot, and $1,450 divided by that rate gives the floor area. Stress that the number is a rate, not a listing — in the tightest city you will not find a 205 sq ft home for $1,450; the figure says the average rate covers 205 square feet. Explain city-limit boundaries, suburbs labelled with metro areas, and one split metropolis reported as three districts. Explain the income view: fictional census median household incomes, rent set at 30% of income, same rate per square foot, and the caveat that renters earn less than the median household so the real squeeze is tighter. Explain the budget slider: rate fixed, space scales with chosen rent; real listings vary, treat results as city averages, not quotes.

## §11 How the apartment is furnished

Section head "How the 3D apartment is furnished". Two short paragraphs: the apartment is a square room at true scale measured in feet; furniture uses standard sizes — queen bed 60 by 80 inches, three-seat sofa about 84 by 36 inches, dining table for four with chairs roughly 7 by 5 feet of floor. As the room shrinks, pieces leave in a fixed order starting with extras — plant and reading chair, then dining table, bookcase, desk, sofa — while bed, kitchenette, and bathroom stay to the end. Include a small labelled placeholder diagram of the furnishing order if desired; no photographs.

## §12 Common questions

Section head "Common questions". Nine question-and-answer pairs, serif questions at about 22px, sans answers, hairline dividers, all fictional: where $1,450 rents the most space; where it rents the least; whether one named fictional city is cheaper per square foot than another; whether income changes the picture (name fictional risers and fallers with invented ranks); why a reader's city is missing; whether cities abroad are included (no trusted like-for-like source, so not yet); whether it is getting worse (about 40 sq ft less than a year earlier on average); whether the data may be reused (yes, with links back); and what the everyday comparisons use (parking space 9 by 18 feet, table-tennis table, badminton court dimensions). Answers stay two to four sentences, numbers consistent with the dataset. Plain stacked text is acceptable; if accordions are used, opening is a 300ms ease height/opacity change and only one opens at a time — accordion behaviour itself is not recorded, so stacked text is the safer replica.

## §13 Sources and related tools

Section head "Sources". A compact muted list, 14px, fictional: the rent survey with a .example link, the listings dataset, the census income and population tables, and the two sports-dimension references. Below, a "Free design tools" band: heading, one line ("Plan the room before you buy a thing"), and a grid of pill or card links to fictional calculators — paint, wallpaper, tile, flooring, trim, shelf sag, board and batten, drywall, bed size, wall art, mirror, picture frame, rug, curtain, chandelier, lighting, and renovation cost — plus a style quiz and colour-scheme generator, ending with "See all free interior design tools". Cards hover-lift over 500ms as measured. All links point to https://floorplanfade.example/tools or similar .example addresses.

## §14 Footer

Dark ink footer, light text. Four columns: studio blurb ("Floorplan Fade — a fictional interior design studio for residential and commercial spaces, founded in 2014"), Services (residential design, commercial spaces, design consultation), Company (about, articles, portfolio, contact), Learn (rooms, tools, colour combinations, guides). A contact line with a fictional address ("14 Lantern Row, Port Loma"), hello@floorplanfade.example, and hours "Mon–Fri, 9:00–17:00". Social links as text labels only. Bottom row: copyright line for the fictional studio, terms, privacy, and contact links, all .example. Footer link hovers transition colour over 200ms ease.

## Responsive

Measured breakpoints: 1024px, 960px, 768px, and 480px. Above 1024px: 1200px container, 24px gutters, scrollytelling stage beside the step column, two-column compare and use-data cards, multi-column footer. Between 768px and 1024px (tablet, breakpoint-inferred — no tablet render was captured): gutters stay 24px, the stage remains sticky but narrower, step cards overlay the lower stage edge, compare columns stay side by side with smaller plans, ranking bars shorten before labels wrap. At and below 768px: gutters 16px, header about 65px, hero title near its fluid minimum, the stage sticks to the top at roughly half the viewport height while step cards scroll beneath it, explorer controls stack (select, slider, buttons full width), map stage height reduces and drag remains one-finger rotate without trapping vertical scroll, ranking rows keep position, name, figure, and sub-figure with the bar moving under the name, compare and use-data cards stack, footer columns stack two then one. At and below 480px: segmented controls wrap to two rows, step titles near 24px, HUD chip shrinks to city and area only. Touch targets stay at least 44px. The 3D canvases resize to their panels and cap pixel ratio for performance; if WebGL is unavailable, each stage falls back to a labelled placeholder box with the same HUD numbers and a note that the interactive model needs WebGL.

## What does not exist

No cookie or consent banner. No accounts, login, or paywall. No comments, ratings, or social feed. No property listings, booking, or checkout — this is a data story, not a marketplace. No photographs or external imagery; placeholders only. No autoplaying video or audio. No newsletter modal or exit-intent popup. No infinite scroll; the ranking is finite and fully listed. No dark-mode toggle for the page itself — night view affects only the map. No real city, person, publication, dataset, or brand names anywhere; every name is invented.

## Build

Single static page: semantic HTML, one stylesheet using the measured variables (container 1200px, gutters 24px/16px, card radius 24px, pill radius 999px, focus ring 3px ink offset 2px), and vanilla JavaScript with a small tween helper plus a 3D library for the apartment and map, or canvas 2.5D isometric rendering if WebGL is unavailable. One data array of 200 fictional cities — name, region, metro label, rate per sq ft, median income, population — drives the story steps, explorer, map heights, ranking (both modes, both scopes, search), compare plans, CSV download, and share card, so every figure agrees. Derive area as budget divided by rate; derive income-mode rent as 30% of monthly median income and its area from the same rate. Scroll steps use an intersection observer with a centre-band threshold; the active step retargets the room tween. Keep the tween durations and easings exactly as in §8A. Generate the CSV and share card client-side. Encode explorer state in the URL query for copy-link and deep links. Honour prefers-reduced-motion in the tween helper itself. No build step, no external fonts or images required — system serif and sans stacks matching the described character are acceptable, with webfonts optional.

## Verify

- Story: scrolling through all seven steps shrinks the room 1,340 → 950 → 685 → 450 → 420 → 300 → 205 sq ft, furniture leaves in the fixed order, the dashed average outline never moves, and scrolling back up restores everything.
- Numbers: for any city, area equals budget divided by rate; income-mode rent equals 30% of monthly median income; ranking order, bars, and sub-figures match the data array in both modes and both scopes; search filters and the empty state appears.
- Explorer: changing city or budget resizes the apartment and updates every readout; copy link round-trips through a fresh load; share card and CSV download contain the same figures as the page.
- Map: 200 columns, coral exactly where area is below the average, drag rotates without trapping page scroll, selecting a column loads that city in the explorer, night view toggles and reverses.
- Compare: both plans share one scale at every viewport width, the coral bed rectangle is the same physical size in both, and the verdict ratio matches the two areas.
- Motion: spot-check durations against §8A (1600ms resize, 800ms furniture, 1200ms map growth and night, 500ms bars); reduced-motion makes all of them instant; no looping animation runs at rest.
- Accessibility: full keyboard path through nav, explorer, segmented controls, search, and compare; visible focus ring everywhere; stages have text alternatives; colour contrast holds for muted and deep-coral text on white.
- Responsive: check 1440px, 1024px, 768px, 480px, and 390px widths for sticky stage behaviour, stacked controls, ranking legibility, and no horizontal scroll.
- Hygiene: no real names, no external assets, only .example links and emails, no consent banner, palette limited to the seven measured hex values.
