---
title: Marlowe Field — Drifting Work
sourceUrl: https://www.avec.us/
siteType: Agency & Studio
author: tole
tags: branding, portfolio, minimal, drifting tiles, typographic
---

# Marlowe Field — Drifting Work

## Role

You are a front-end developer building a single-viewport branding-studio landing page. The entire experience is a quiet white room: a small fixed header, one short mission sentence anchored to the bottom-left, and large rectangular project tiles that drift slowly and continuously across the screen at constant speed, changing which project they show each time they arrive somewhere new. There is no hero headline, no scroll journey, no call-to-action block and no footer. The restraint is the design — typography, white space and slow motion carry everything.

## Goal

Recreate that landing experience faithfully with fully fictional content for a fictional studio, Marlowe Field. A visitor should understand within seconds that this is a branding studio, see real-feeling project work moving through the space, be able to catch a tile with the pointer to read what that project is, and be able to open a project from a tile. On smaller screens the same room must remain legible: tiles shrink, the header simplifies, and the project summary stacks instead of sitting in two columns.

## Rules

- Build one landing page only. Do not add a marketing hero, feature grid, testimonials, pricing, newsletter form, footer, or any section that is not specified below.
- All brand names, project names, people, copy and contact details are fictional, exactly as given in this specification. Do not substitute real companies or real project titles.
- Every project image is a labelled placeholder box (for example, a flat muted panel carrying the project name and the words "project image placeholder"). Do not hotlink stock photography and do not invent photographic content.
- No cookie banner, consent bar, privacy pop-up, age gate, newsletter modal or intro splash screen of any kind.
- The page does not scroll on desktop: it is exactly one viewport tall, with overflow hidden horizontally. Content that does not fit the room does not exist on this page.
- Motion values in §8A are measured values. Use them as written; do not substitute your own durations or easing curves, and do not add decorative animation that is not listed there.
- Links that leave the page use fictional `.example` addresses only, for example `hello@marlowefield.example` or `https://marlowefield.example/projects`. Never use a real domain.
- Keep the palette to the measured colours in §1. Project placeholder panels may use soft, desaturated tints of their own, but the interface chrome — text, rules, header, summary — uses only the specified greys on white.
- Tiles must remain operable without a pointer: each tile is a real link with a visible focus state, and keyboard focus on a tile holds it still and shows its summary exactly as pointer hover does.
- Respect `prefers-reduced-motion`: stop the drift, place the tiles in a calm static arrangement, and keep every summary reachable.

# Replica Specification

## §1 Palette and type

**Palette (measured, interface chrome only):**

- Page background: `#FFFFFF` — flat white everywhere, including behind the header on inner states; on the landing itself the header background is transparent over the same white.
- Primary ink: `#222` — body text, project titles at rest in the summary, link text, the 2px-equivalent underline that appears under hovered links.
- Muted grey: `#ACACAC` — service lines under project titles, the project title while its summary is in the "services hidden" state, hover colour for quiet utility links.
- Mid grey: `#707070` — hover colour for the mission sentence link treatment and for the thin underline variant; used sparingly, never for body copy.
- Pure black: `#000000` — only the 1px underline bar of the special inline link style; it reads as a hairline, not as a text colour.

**Type:**

- One light-weight humanist sans-serif throughout, weight 300 for almost everything, with weight 400 reserved for the project description paragraph and large quoted text if it ever appears. Letterforms should feel plain and slightly warm, never geometric, never condensed, never bold. Headings are the same family and weight as body text — hierarchy comes from size and grey, not from weight or case. Everything is sentence case; nothing is uppercase, letterspaced or italic except the wordmark treatment described in §2.
- The root font size is 10px on desktop, so 1rem equals 10px, and all sizes below are given in that system.
- Body / navigation / service line: 2rem (20px) on a 2.8rem (28px) line-height.
- Project title in the summary: 3.6rem (36px) on a 4.3rem (43px) line-height, weight 300, with 0.8rem of space below it.
- Large paragraph text (the mission sentence is the exception, see §4): 2.8rem (28px) on 3.6rem (36px).
- Mission sentence: 24px on a 32px line-height with 0.3px letter-spacing — deliberately set in pixels, slightly larger and looser than body text.
- Header text: 2rem on a tight 2.0rem line-height for the bar itself, with the wordmark and nav items each on a 3.5rem line so the bar breathes.
- Underlines: links carry a transparent 0.2rem (2px) bottom border at rest that becomes solid `#222` on hover or when the item represents the current page. The border is always present so nothing shifts when it appears.


## §2 Fixed header

A fixed header spans the full viewport width at the top, above everything else, with a transparent background on the landing. It is split into two halves:

- **Left half** (padding 2rem top/bottom, 2rem right, 4rem left): the wordmark as a single text link reading `Marlowe Field /` followed by a live "between the slashes" slot, then a closing `/`. At rest the slot is empty, so it reads "Marlowe Field //". Shortly after load the slot types in the word `   News ` (three leading spaces, the word, one trailing space) character by character — see §8A — so the wordmark settles as "Marlowe Field /   News /". The wordmark link never shows an underline, even on hover.
- **Right half** (padding 2rem top/bottom, 4rem right, 2rem left): a two-column navigation list. The first column holds one link, "Projects", left-aligned at the start of the right half. The second column holds one link, "Studio", aligned to the far right edge of the page. Both are plain 2rem text links with the standard transparent-to-ink underline on hover. There is no hamburger, no search, no social icons and no contact button in the header.

The header hides and reveals by sliding its top edge: when the pointer is near the top of the viewport (within the header's own height) or the page is at the very top, the header sits at `top: 0`; otherwise it slides up by exactly its own height so it leaves the screen. The slide is a 500ms transition on `top` (§8A). On this single-viewport page the practical effect is that moving the pointer to the top edge brings the header back, and moving away lets it withdraw, keeping the room empty. The header never gains a background, border or shadow in either state on the landing.

## §3 The drifting project tiles

The centre of the page is occupied by drifting project tiles. There are five tile groups in the data, but only some are alive on screen at once:

- Each tile is a rectangle 40rem wide by 25rem tall (400 × 250px at the desktop root size), absolutely positioned, square-edged, containing a single project image placeholder that fills it completely with cover behaviour. The whole tile is one link to that project's detail state (§6).
- On load, exactly one tile is active and visible. It fades in from opacity 0 (the fade is driven by setting opacity to 1 on load; no separate duration was recorded for this first fade, so keep it effectively immediate — see §8A) and begins drifting.
- After a 2000ms delay on desktop, a second tile group is activated and joins the room, so from then on two tiles drift independently. The remaining three groups stay inactive and invisible on the landing; they exist in the data model (§5) and their projects are still listed in the summary data, but no further tiles appear on their own. There are no visible plus/minus controls to add or remove tiles — that control exists in the underlying behaviour but is not displayed, so do not render it.
- **Drift mechanics.** Each active tile repeatedly picks a destination point inside the viewport and glides to it in a straight line at constant speed. Destinations alternate in character: one leg favours a horizontal move, the next a vertical move, and the favoured axis tends to land near one edge of the available space (near 0 or near the maximum) while the other axis lands anywhere. A destination too close to the current position — within 15% of the available travel range on an axis — is rejected and re-rolled, so tiles never make tiny, pointless hops. The available space is the viewport minus the tile's own size, so a tile never leaves the screen or clips at an edge.
- **Speed.** Travel time is proportional to distance: duration in seconds is the straight-line distance in pixels multiplied by 0.008, rounded to a whole second. A short hop of roughly 375px therefore takes about 3000ms, and a long crossing of roughly 1000px takes about 8000ms. Movement is strictly linear — no acceleration, no easing, no bounce, no rotation, no scaling. The tile simply translates.
- **Changing project.** When a tile arrives (its transition ends), two things happen together: the tile advances to the next project in its group, wrapping from the last back to the first, and it immediately sets off toward a new destination. The image swap is instant, with no crossfade. So a tile is a slow conveyor: every arrival quietly replaces the project it carries.
- **Catching a tile.** When the pointer enters a tile, the tile freezes exactly where it is — its current computed position is locked in — and its project summary appears (§5). When the pointer leaves, the summary hides and the tile resumes drifting toward a fresh destination with the same project it was showing; it does not advance on release. Clicking anywhere on the page background also releases any held tile. Keyboard focus behaves like hover: focus holds, blur releases.
- Tiles may pass over the mission sentence and under the header; there is no collision avoidance between the two active tiles, and they may overlap each other. The held tile and its summary sit above the drifting one.

## §4 Mission sentence

Anchored to the bottom-left of the viewport, above the drifting tiles but below a held tile's summary, is one short paragraph — the only statement copy on the page:

> "We partner with curious companies to build brand experiences that intrigue, inspire and inform."

- The block is at most 625px wide, sits flush to the bottom edge, and its text is padded 2rem top, 2rem right, 2rem bottom, 4rem left, aligning the first character with the page gutter.
- Type is 24px / 32px with 0.3px letter-spacing, weight 300, colour `#222`, no underline and no link inside the sentence as specified here.
- The sentence fades with a 1000ms ease-in opacity transition when it needs to get out of the way: it fades to opacity 0 while a project is being opened (§6), and on small screens it is hidden entirely while a tile is held (§7). At rest it is fully opaque and always present; it never types, slides or loops.

## §5 Project summary panel

Positioned with its top at 42vh and padded 0 top, 4rem right, 2.3rem bottom, 4rem left, the summary panel is a fixed, pointer-transparent layer that explains whichever project a held tile is currently showing. It is invisible until a tile is caught.

- **Layout.** Two halves. The left half holds the project title (3.6rem, §1) with its service line directly beneath it in `#ACACAC` at 2rem on a tight 1.8rem line-height — for example a title "Copperline Kitchen" over "Branding, Web". The right half holds one description paragraph, padded 2rem from the centre divide, weight 400, colour `#222`.
- **Resting hidden state.** On the landing, the description starts at opacity 0. When a tile is held, the panel shows in a deliberate two-step state: the title is rendered in muted `#ACACAC` and the service line is faded to opacity 0, while the description becomes readable. In other words, catching a tile first gives you the story in full ink with a quiet grey title and no service list; the services are withheld until the project is actually opened (§6), at which point the title returns to `#222` and the service line fades back in.
- **Transitions.** The title colour change and the service-line fade each run 1000ms with ease-in. The description's own opacity transition is 200ms. The panel itself does not slide, scale or translate; only colour and opacity change.
- The summary title is also a link to the same project, but the panel layer is pointer-transparent on the landing, so in practice the tile is the clickable target. Keep the title link in the accessibility tree with the same destination as its tile.

**Project data.** Eighteen fictional projects in five groups, matching the tile groups. Each entry is title — services — one or two sentence description. Use this copy verbatim:

Group one (first tile):
1. Copperline Kitchen — Branding, Web — "Copperline brings working chefs into home kitchens with step-by-step video recipes. We rebuilt the identity and site so a weeknight cook feels like a guided class, not a gamble."
2. Harborlight Soda — Branding, Packaging, Web — "A small coastal inn's signature citrus soda, bottled for national shelves. The identity and packaging system all but shout summer in a can."
3. Fernwood Kids — Branding, Packaging, Print — "Children's furniture built for the way children actually sit, play and move, rather than adult pieces shrunk down. Clean lines, modern construction, a measured amount of whimsy."
4. Lantern Bottles — Branding, Packaging — "Every year the studio designs and produces a limited bottle to toast the new year with clients past and present. Scroll the archive to enjoy every year of cheers."

Group two (second tile):
5. Northbeam Pictures — Branding, Print — "An international visual-effects studio repositioned as a current of creativity, with a hand-drawn logotype that carries that energy through everything it touches."
6. Ashgrove Linens — Branding, Packaging, Print — "Hotel-quality bedding without the hotel markup. An accessible yet refined identity reflecting quality, sustainability and honest pricing."
7. The Wexford Hotels — Branding, Print — "A hospitality group with three distinct properties, unified by an elegant custom logotype and a system each hotel can extend in its own voice."
8. Fieldhouse Club — Branding, Print, Web — "A members' network of country, beach and mountain houses for city dwellers. The identity captures the sense of escape at the core of the offer."

Group three:
9. Atlas Capsule — Branding, Packaging, Web — "A capsule clothing line built on versatility, sustainability and classic silhouettes with a fresh twist, launched with a microsite inside the parent brand's world."
10. Sounding Line — Branding, Web — "A partnership spanning eight years and counting, from first identity to a growing family of digital products for a research-led technology company."
11. Verde Studio — Branding, Packaging, Print — "A fashion label working only with traceable fibres. The identity is quiet on the surface and exacting underneath, like the garments themselves."
12. Solenne Swim — Branding, Packaging, Web — "Swimwear designed in a coastal atelier and sold direct. Sun-bleached colour, generous white space, and photography that never shouts."

Group four:
13. The Palm Court — Branding, Web — "A thirty-room boutique hotel founded on community, quality and sustainability, named so guests feel the house is partly theirs."
14. Glazier Panels — Branding, Print, Web — "Architectural glass systems for designers and architects, rebranded from materials supplier to design-minded partner."
15. Makers' Row — Branding — "A marketplace connecting through craftsmanship, showcasing talented under-the-radar artisans. A custom logotype with a touch of the unexpected."
16. The Ledger — Branding, Print, Web — "A non-profit, non-partisan newsroom covering education. Three years of brand stewardship across publications, events and new digital properties."

Group five:
17. Framehouse — Web — "An award-winning production studio working across advertising, gaming and music, with a site that matches the caliber of the work."
18. Pantry Post — Branding, Web — "A community of cooks sharing recipes and conversation, given a brand and site experience worthy of the table it sets."

## §6 Opening a project

Clicking or activating a tile does not hard-navigate. It opens the project in place, in a choreographed sequence:

1. The mission sentence and the summary description fade to opacity 0.
2. The summary title returns from grey to `#222` and the withheld service line fades back to full opacity — the 1000ms ease-in transitions from §5.
3. Every other tile is removed from the room; the chosen tile is held, then fades to opacity 0 over 1000ms with ease-in, and the page stops being a fixed single viewport — vertical scrolling is re-enabled.
4. After a 1000ms pause, the project detail content loads in beneath the summary: a full-width hero placeholder, then alternating large and small image/text placeholder blocks with the same 4rem gutters, generous 4rem vertical spacing between blocks, and a "more projects" list at the end. Detail blocks fade in with 1000ms ease-in opacity (with a matching 1000ms ease-in margin settle from a 10rem offset for lazily revealed blocks). The description paragraph fades back in over 1000ms ease-in once the content arrives.
5. The address bar updates to the project's fictional address, for example `https://marlowefield.example/projects/copperline-kitchen`, without a page reload, and the back button returns to the drifting room with tiles resuming.


## §7 Responsive behaviour

Two measured breakpoints govern the landing: 1000px and 500px. A separate device rule also applies: on touch/mobile user agents the root font size becomes 15px instead of 10px, which scales every rem-based size up; the layout below must still hold together under that scaling.

At and below 1000px:

- Header text drops to 16px. The between-the-slashes slot is hidden, so the wordmark reads simply "Marlowe Field /" with its closing slash. The Projects link centres in its column and the Studio link aligns right.
- Page gutters tighten from 4rem to 3rem: header halves, summary panel and mission text all move to the 3rem gutter. The mission sentence drops to 20px on a 28px line-height with padding 1rem top/bottom and 2rem left/right.
- Tiles shrink to 34rem by 20.4rem. Drift mechanics, speed formula and hold behaviour are unchanged.
- The summary panel keeps its 42vh top position but stacks: the title block becomes full width with 4rem of space beneath it, and the description becomes full width with its centre padding removed. Title, service line and description read as one left-aligned column.
- While a tile is held on a small screen, the mission sentence is hidden so the summary owns the lower half of the screen; it returns on release.
- The header hide/reveal logic inverts its trigger on mobile: it responds to scroll direction and proximity to the top rather than pointer position, since there is no hover. On the fixed landing this mostly means the header simply stays available.


## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be invented. No keyframe animations exist in the measured stylesheet; every motion below is a transition or a scripted timer. Consent, loader and spinner artefacts: none were present, and none are specified.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | First tile | Placed at a starting destination with zero travel time, opacity set to 1 | 0ms travel; fade duration not recorded | linear (tile timing function) | Script literal; rendered |
| 2 | Load + delay, desktop only | Second tile group | Activates and begins drifting | 2000ms delay | not applicable | Script literal |
| 3 | Continuous, on arrival | Each active tile | Straight-line translate to a new destination; project advances to next in group on arrival | Distance-based: round(distance px × 0.008) seconds; rendered legs observed at 3000, 4000, 5000, 6000, 7000 and 8000ms | linear | Rendered capture (22 started transform transitions, all on tiles) + script literal |
| 4 | Pointer enter / focus | Tile | Freezes at current computed position; summary appears | Immediate; summary fades per rows 6–8 | not applicable | Script behaviour; rendered hold state observed |
| 5 | Pointer leave / blur / background click | Held tile | Summary hides; tile resumes toward a fresh destination, same project | Per row 3 formula | linear | Script behaviour |
| 6 | Tile held | Summary title | Colour shifts from `#222` to `#ACACAC`; reverses on open | 1000ms | ease-in | Measured stylesheet |
| 7 | Tile held | Service line | Opacity fades to 0; reverses to 1 on open | 1000ms | ease-in | Measured stylesheet |
| 8 | Tile held / opened | Summary description | Opacity transition | 200ms | not recorded (unspecified in source) | Measured stylesheet |
| 9 | Pointer near top edge / away | Header | Slides between `top: 0` and `top: -height` | 500ms | not recorded (unspecified in source) | Measured stylesheet |
| 10 | Page load | Wordmark slash slot | Types `   News ` one character at a time (erase-then-type if replacing) | 20ms per character; 3000ms pause before cycling if more than one phrase exists | not applicable | Script literal |
| 11 | Tile activated | Mission sentence + description | Fade to opacity 0 | Mission 1000ms; description per row 8 | ease-in (mission) | Measured stylesheet + script |
| 12 | Tile activated | Chosen tile | Fades to opacity 0 while other tiles are removed | 1000ms | ease-in | Script literal |
| 13 | Tile activated | Project detail | Content requested after a pause, then appended; description fades back in | 1000ms pause; 1000ms fade | ease-in | Script literal |
| 14 | Detail scroll | Detail image/text blocks | Lazy reveal: opacity in, margin settles from 10rem offset | 1000ms opacity + 1000ms margin | ease-in | Measured stylesheet |
| 15 | Link hover | Nav / text links | Underline border colour from transparent to `#222` | not recorded (no transition specified; treat as instant) | not recorded | Measured stylesheet |

Not recorded and therefore not to be invented: any entrance animation for the mission sentence, any hover effect on tile imagery (no scale, zoom or overlay was measured), any scroll-triggered motion on the landing (the landing does not scroll), and any looping or ambient animation beyond the tile drift and the one-time slash typing.

## Responsive

Summary of §7 for implementation: desktop is a fixed 100vh room with 4rem gutters, 40rem × 25rem tiles, two active tiles after the 2000ms introduction, and a two-column summary at 42vh. At ≤1000px the gutters become 3rem, tiles become 34rem × 20.4rem, header text is 16px, the slash slot hides, the mission sentence is 20px/28px and hides while a tile is held, and the summary stacks into one column. At ≤500px only container flow changes; no new components appear. Mobile user agents use a 15px root font size, scaling all rem measurements. The layout must be verified at 1440 × 900 and 390 × 844; at the small size, one drifting tile, the wordmark, Projects/Studio links and the mission sentence must never overlap into illegibility, and a held tile's stacked summary must fit above the bottom edge.

## What does not exist

- No hero headline, sub-headline, call-to-action button or scroll indicator.
- No footer, sitemap, social-media icon row or contact block on the landing.
- No visible add/remove tile controls, play/pause button, progress indicator or tile counter.
- No carousel, lightbox, gallery grid or filter on the landing.
- No search, menu overlay, hamburger or breadcrumb.
- No forms of any kind — no newsletter, contact or enquiry form on this page.
- No cookie/consent banner, privacy notice pop-up or age verification.
- No background video, gradient, pattern, shadow, rounded card or accent colour in the chrome.
- No testimonials, client logo wall, statistics, awards strip or press mentions.
- No page scroll on the landing itself; scrolling exists only after a project is opened.

## Build

Build a single-page application or a static page with a small script; no framework is required. Structure:

1. **Header** — fixed, two halves as in §2, wordmark with slash slot, Projects and Studio links pointing to `https://marlowefield.example/projects` and `https://marlowefield.example/studio`.
2. **Tile layer** — five tile groups in the data model (§5), each tile a link containing a labelled placeholder panel. Only group one is active at load; group two activates after 2000ms on desktop-width viewports. Implement drift with CSS transitions on `transform: translate3d(...)`, a linear timing function, duration set per leg from the §8A formula, and a `transitionend` handler that advances the project and retargets. Destination picking must alternate horizontal/vertical character, bias the favoured axis toward an edge, reject destinations within 15% of current position on an axis, and clamp inside the viewport minus tile size.
3. **Hold/release** — pointerenter/focus freezes the tile at its computed transform and shows the summary in its grey-title, services-hidden state; pointerleave/blur/background click hides the summary and retargets. On small screens, holding also hides the mission sentence.
4. **Mission sentence** — fixed bottom-left as in §4.
5. **Summary panel** — fixed at 42vh, pointer-transparent, populated from the held tile's current project, with the §5 transitions.
6. **Project open** — the §6 sequence with its 1000ms fades and 1000ms pause, history push to a fictional `.example` path, scroll re-enabled, detail template rendered from data, back button restoring the room.
7. **Header reveal** — pointer-position driven on desktop, scroll-direction driven on touch, 500ms `top` transition.
8. **Slash typing** — 20ms per character into the wordmark slot on load; if you add further phrases, pause 3000ms between cycles and erase before retyping.
9. **Accessibility & placeholders** — tiles are links with descriptive labels, focus holds like hover, reduced-motion stops drift, and every image is a flat muted labelled panel. No external images, analytics or third-party embeds.

## Verify

- At 1440 × 900 the page is exactly one viewport tall with no scrollbar; one tile drifts immediately and a second joins after about two seconds; both move in straight lines at visibly constant speed, change project on each arrival, and never clip outside the viewport.
- Tile leg durations match the formula: measure a long crossing and confirm it takes roughly distance × 0.008 seconds (a near-full-width leg should take around 7000–8000ms), with linear motion throughout.
- Hovering or focusing a tile freezes it in place; the summary appears at 42vh with a grey title, no service line, and a readable description in the right half. Leaving resumes drift with the same project and hides the summary.
- The wordmark types "   News " into the slash slot character by character shortly after load; the header withdraws when the pointer leaves the top edge and returns when it approaches, over about half a second.
- The mission sentence sits bottom-left on the 4rem gutter at 24px/32px and fades out when a project opens.
- Activating a tile runs the full §6 sequence: mission and description fade, title returns to ink, services fade in, other tiles vanish, chosen tile fades over one second, detail content appears after about one second, scrolling works, and the back button restores the drifting room.
- At 390 × 844: gutters are tighter, the slash slot is hidden, tiles are smaller, the summary stacks in one column, holding a tile hides the mission sentence, and nothing overlaps illegibly.
- Keyboard-only pass: tab reaches wordmark, Projects, Studio and each active tile; focus holds a tile and shows its summary; Enter opens the project; focus is always visible.
- With `prefers-reduced-motion` enabled, no tile drifts and all content remains reachable.
- Colour audit: interface chrome uses only `#FFFFFF`, `#222`, `#ACACAC`, `#707070` and `#000000`; no other hex values appear outside placeholder tints. No real brand names, real domains or non-`.example` addresses appear anywhere in the build.
