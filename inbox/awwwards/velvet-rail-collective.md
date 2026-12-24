---
title: Velvet Rail Collective — Culture Feed
sourceUrl: https://function10.ca/
siteType: Landing Page
author: tole
tags: editorial, culture, marquee, pastel-tiles, video-hero
---

# Velvet Rail Collective — Culture Feed

## Role

You are a front-end developer building a single-page cultural editorial homepage for a fictional collective that publishes sound pieces, live nights, portraits, and long-form stories about a dance-floor house scene. The page should feel like a poster wall that learned to scroll: a black full-screen video hero, an asymmetric magazine grid of pastel and photographic tiles, a full-bleed featured story, a giant scrolling word-rail over imagery, a second magazine grid, and a black full-height footer carrying impact statistics. Build it as one self-contained page with semantic landmarks, labelled placeholder media boxes instead of real photography or video, and the measured motion system described below.

## Goal

Recreate the structure, rhythm, typography, colour blocking, and interaction timing of the reference homepage using entirely fictional branding, people, events, articles, statistics, and copy. A visitor should understand within the first viewport that this is a platform for a dance culture, its stories, and its nights; scrolling should alternate between dense editorial tiles and cinematic full-bleed moments; and the footer should convert that energy into a contact invitation plus three proof statistics. The result must work at a wide desktop viewport and collapse cleanly to a single column on a phone without horizontal scrolling, overlapping text, or dead controls.

## Rules

- Use only the fictional brand, names, events, and copy supplied in this specification. Do not import real names, real event titles, real venue names, or real publication copy from anywhere.
- Media are labelled placeholder boxes only: each box carries a short caption such as "Placeholder: portrait photograph, performer in silver jacket" and keeps the exact aspect ratio specified for its tile. Do not hot-link images, embed external video, or use stock-photo URLs.
- Contact and outbound links use `.example` addresses only, for example `hello@velvetrail.example` and `https://social.velvetrail.example/`. Never use a real domain for a fictional link.
- Do not build a cookie banner, consent dialog, newsletter pop-up, age gate, or any consent-style overlay. The share dialog described later is the only modal on the page.
- Keep the palette to the seven measured hex values in §1. Black and white surfaces are described in words and may be rendered with plain black and plain white; do not introduce additional hex colours anywhere in the build.
- Do not name or load proprietary typefaces. Use system or openly licensed stacks that match the described character: a neutral grotesque sans for almost everything, an italic serif only for emphasised words inside headings, and a heavy extended sans only where an extra-bold display treatment is specified.
- Every animation duration and easing in §8A is measured evidence. Implement those values as written; where the table says "not recorded", do not invent a number — either leave that behaviour static or reuse the dominant 300 ms house easing and note the substitution in a code comment.
- Respect `prefers-reduced-motion`: the reference disables or zeroes its menu, dialog, rail, and hero scroll effects under that preference, and the replica must do the same.
- All interactive elements need visible focus states, real button or link semantics, and text labels that survive without icons. Decorative squares, rails, and clones are hidden from assistive technology.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven hex values and no others:

- Soft black `#111111` — body text on light surfaces, the footer background, and text on pastel tiles.
- Pale coral `#ffe1e1` — a pastel tile ground and one of the rotating theme grounds.
- Pale violet `#e1deff` — a pastel tile ground and a rotating theme ground.
- Pale butter `#fff4c4` — a pastel tile ground and a rotating theme ground.
- Pale mint `#e7fde7` — a pastel tile ground and a rotating theme ground.
- Dusty purple `#9389c5` — the saturated accent behind the square sound tiles.
- Signal yellow `#fcd949` — a small saturated accent for category squares, hover states, and one featured ground.

Plain black is the hero ground and plain white is the page ground and hero text; both are used as named colours, not additional hex values. The overall impression is stark black-and-white editorial framing punctuated by candy-pastel tile grounds — coral, violet, butter, and mint rotate as section and tile backgrounds so the grid feels like a stack of printed flyers rather than a uniform card system. Hairlines are 1 px in the current text colour; tile corners are barely rounded at 2 px, dialog corners at 8 px, and the share sheet at 4 px. There are no drop shadows in the editorial grid; depth comes from colour blocking, overlap, and scale.

Typography character, without naming proprietary faces:

- Primary voice: a neutral grotesque sans, regular weight, letter-spacing −0.02em, line-height 1.5 for body copy. Headings in this voice are uppercase, line-height 1.0, and set very large — the huge rail size clamps from about 55 px to about 265 px with viewport width; the top heading size clamps from about 46 px to about 120 px; the second heading size clamps from about 34 px to about 80 px; the third from about 22 px to about 42 px.
- Emphasis voice: an italic serif, medium weight, used only for emphasised words inside otherwise uppercase sans headings. The contrast is the signature: a shouted sans line with one or two words suddenly softening into slanted serif. Emphasised words sit slightly lower, with a small bottom margin, and keep the −0.02em tracking.
- Display voice: a heavy extended sans at weight 900, uppercase, reserved for the largest wordmark and occasional poster headings.
- Body sizes: large body about 22 px, standard body 16 px, small body 15 px, and labels clamping from 10 px to 12 px. Labels are uppercase, widely tracked by context rather than letter-spacing, and often paired with a 16 px square marker.
- The hero statement is set at about 5.556vw on desktop, centred, wrapping naturally, dropping to 34 px on narrow phones.

Layout constants: a 24-column desktop grid with 16 px gutters inside a margin-framed container; four columns with 20 px gutters on small screens; a fixed header 60 px tall; vertical section spacing that steps through roughly 56 px, 96 px, 128 px, and 176 px on desktop, roughly halved on mobile. Featured grids use a 90 px row gap on desktop and 72 px on mobile.

## §2 Fixed header and sister-project pill

The header is fixed to the top, full width, 60 px tall, layered above the page, with its background following the current theme ground so it can sit over both the black hero and the white grid. Inside, a flex row spaces three zones apart: the wordmark on the left (a compact heavy extended logotype reading "VELVET RAIL", about 158–190 px wide on desktop, about 60 px in its small form), the primary navigation in the centre-right, and a pill-shaped sister-project button at the far right.

Primary navigation items, in order: "Feed", "Sound", "Nights", "Faces", "Stories". Each link is small-body sans with a square marker before it; the marker and link colour transition over 300 ms with the house easing `cubic-bezier(0.215, 0.61, 0.355, 1)`. On hover the square blinks (see §8A) rather than the text underlining.

The sister-project pill is the header's playful element: a rounded outline button containing a horizontally scrolling rail of repeated text, "Visit Lantern Rooms ↗" repeated enough times to loop seamlessly, translating from 0 to −100% over 8000 ms, linear, infinite. The same pill appears again inside the hero at the top right, offset by about 0.75vw from the top. Both instances link to `https://lantern.velvetrail.example/`.

On mobile the navigation collapses behind a burger control made of two stacked rules. Opening the menu reveals a full-screen backdrop with a 4 px backdrop blur and a centred white panel about 330 px tall containing the five links stacked and centred; the panel reveals with a clip-path inset animation. Menu timing is asymmetric: 300 ms to open, 150 ms to close, house easing, and 0 ms under reduced motion. The burger rules rotate into a close cross with a 100 ms delay on the second stroke. A "Close" text button sits at the top of the open panel.

## §3 Video hero

The hero occupies the full viewport height on a plain black ground with white text. Behind everything sits a full-bleed looping video layer, represented in the replica by a labelled placeholder box captioned "Placeholder: full-bleed dance-floor video, slow push-in" with a subtle dark overlay at about 20% black so type stays legible. On desktop with motion allowed, the hero section is twice the viewport height with a negative bottom margin and a clip that lets the following white grid slide over it while the inner stage stays sticky at the top — the hero feels pinned while the page peels away beneath it. The inner stage is a column: wordmark and sister-project pill at the top, the statement in the middle, and a footer row at the bottom.

The statement, centred, mixes the sans and italic serif voices: "VELVET RAIL is a platform for *house* culture, *stories*, and nights." Beneath it, a short paragraph in large body text: "We lift up the dancers, hosts, and makers who built this scene, and we bring its local legends and visiting icons together — community, entertainment, and education on one floor." One word in the statement is a rolling word: it cycles vertically through a small stack (for example "house", "runway", "floor") using the measured roll keyframes in §8A — a 2000 ms cycle with a 2000 ms delay, where the word exits upward in the first quarter, re-enters from below, and rests for the second half.

The hero footer row carries a "Scroll" label with a small downward icon on one side and a short line of label text on the other. The whole footer fades in late: opacity over 500 ms with a 1000 ms delay, house easing, and its icon scales from 0.75 over 500 ms. As the visitor begins scrolling on desktop, the statement words fade proportionally with scroll progress, and the scroll cue fades out over 300 ms. The hero stage itself fades from transparent to opaque over 300 ms once the page is ready. Under reduced motion, none of the pinning, peeling, or word-fade behaviour applies; the hero is a simple full-height black section.

## §4 First featured grid

Below the hero, a white section with generous vertical margins holds an asymmetric editorial grid on the 24-column system. Four items are placed deliberately off-balance rather than in even rows: the first item spans roughly columns 3–11 of the first row, the second spans columns 13–25 across both rows, and the remaining items fill the lower left. Row gap is 90 px. The four tile types are:

1. **Sound tile** — a perfect square on the dusty purple ground `#9389c5` with soft-black text. Inside, a grid rows layout holds a small label at the top ("SOUND — EPISODE 12"), a circular placeholder portrait in the middle (caption: "Placeholder: circular portrait, host with microphone"), and a title at the bottom: "Echo Echo — Icon Marlo Venn". A radial white glow sits over the tile at 0 opacity; on hover or focus-visible it rises to 0.75 opacity over 300 ms while the inner content and portrait scale slightly, also 300 ms, house easing.
2. **Night tile** — a portrait photograph placeholder at a 7:9 aspect ratio (caption: "Placeholder: dance night, performer mid-pose under violet light"), with a content block beneath separated by a 1 px top hairline. The category row reads "NIGHT" on the left and "Dec 07, 2025" on the right, both small labels; below, a third-level heading: "HISTORY — World Dance Day Ball: ARCHIVE". The heading mixes sans with one italic serif word.
3. **Story tile** — a portrait 7:9 placeholder (caption: "Placeholder: editorial still life, notebook, coins, and house keys") with the same hairline content structure: category "STORY", date "June 22, 2025", heading "Hold the Purse: A Starter Guide to Budgets and Credit".
4. **Face tile** — a landscape 3:2 placeholder portrait (caption: "Placeholder: portrait photograph, dancer in a butter-yellow jacket") with category "FACE", a small circle marker, and the heading "Juniper Vale-Maison" split across two lines.

Every photographic tile uses the clone-hover treatment: the image sits over a blurred, scaled clone of itself; on hover the clone scales to 1.1, rotates 2 degrees, and blurs to 2 px over 300 ms with `cubic-bezier(0.38, 0.005, 0.215, 1)`, while the foreground image scales subtly on the same timing. Images fade in from transparent over 250 ms linear when they load. Category squares beside labels blink on hover: opacity keyframes 1 → 0 → 1 → 1 over 750 ms, infinite, for as long as the tile is hovered. The face tile's circle marker blinks the same way.

## §5 Full-bleed featured story

The grid gives way to a full-bleed featured item: a tall background placeholder image (caption: "Placeholder: wide photograph, two dancers frozen mid-dip, coral backdrop") filling a container that is at least a full viewport tall, with content anchored to the bottom. At the top of the container, a head row spans a centred half-width measure: left, a square marker plus the label "NIGHT"; right, the date "Mar 06, 2026". A 1 px hairline runs above the head row. The title sits large over the image in white, second-heading size, mixed sans and italic serif: "CANTEEN — *STATIC* Release Party". The whole item is one link with the clone-hover image treatment from §4, and its heading lines reveal with the split-line animation in §8A when scrolled into view: each line is clipped and translated, then settles over 750 ms with a per-line delay of 100 ms per line plus a 150 ms base and a 50 ms master delay. The first featured item on the page uses a slower 1250 ms variant of the same reveal.

## §6 Word rail

Next is the rail block: a section at least one full viewport tall, vertically spaced by the extra-large step, with a background placeholder image (caption: "Placeholder: crowd photograph, hands raised, mint-green wash") filling it edge to edge. Across the middle runs a single line of huge uppercase text — "the floor is freedom" repeated with a square separator — set at the huge clamp size, white, in difference blend mode so it inverts against whatever part of the image passes beneath it. The line scrolls horizontally in a seamless loop driven by scroll position and time; the exact rail speed for this block was not recorded as a discrete duration, so implement it as a continuous linear translation tied to scroll progress and do not claim a millisecond value for it. Beneath the rail, a label-width description paragraph: "The house scene is a joyful, defiant celebration of self-expression — chosen family, judged categories, and a floor that belongs to everyone who walks it." On mobile the block keeps a 4:3 aspect ratio, the rail text drops to 56 px, and the description stacks below with a 56 px gap. Under reduced motion the rail stops, the repeated clone is hidden, and the phrase is centred on one wrapped line at 10vw.

## §7 Second featured grid and feed button

The pattern repeats with fresh fictional content so the page feels like a living feed rather than a fixed brochure. A second asymmetric grid, same placement logic and tile types, carries: a square sound tile on a pale coral ground `#ffe1e1` titled "Echo Echo — Icon Sable Rhodes"; a night tile dated "Dec 31, 2025" headed "Pier Hotel — Velvet Disco"; a story tile dated "September 22, 2025" headed "Five Things We Learned at the Pier Hotel"; and a face tile for "Oona Bellamy". A second full-bleed featured item follows, headed "NIGHT — Jun 08, 2026" with the title "ENCORE — Platinum Pride Night: Mother Static", over a placeholder caption "Placeholder: wide photograph, gold confetti over a runway".

Centred beneath the second featured item is a single pill button, "Browse the feed", with an arrow icon. Buttons in this system are label text plus a square or arrow icon; on hover the button's background layer slides and its colour transitions over 300 ms, while a faster 150 ms layer handles the press state, both house easing. The button links to `https://feed.velvetrail.example/`.

A share affordance appears on featured items: activating it opens the share dialog — a centred sheet at most 25rem wide on white, 4 px corners, over a blurred backdrop. The sheet rises from 3.75rem below its resting place while fading in, transform and opacity over 500 ms with `cubic-bezier(0.165, 0.84, 0.44, 1)`; the backdrop blur animates over 300 ms and the closing state delays visibility by 500 ms so the exit can play. Inside: a "Share" heading, a close button, and rows labelled "Share on Social A ↗", "Share on Social B ↗", "Share on Social C ↗", "Share by email ↗", and "Copy link →", each row a full-width button with a hairline separator. All share targets point to `.example` addresses. The dialog traps focus while open and returns focus to the trigger on close.

## §8 Footer

The footer is a black full-height stage: soft-black ground `#111111`, white text, height 100dvh on desktop, with the same peel-away clip treatment as the hero in reverse — the footer wrapper is taller than the viewport and clipped so the black panel appears to be uncovered as the visitor reaches the end of the page. At the top, the wordmark is centred and enormous, spanning most of the container width. Below, a three-column grid:

- Left column: a follow line, "Follow us on" with a link labelled "Social" pointing to `https://social.velvetrail.example/`, and a paragraph: "VELVET RAIL is a love letter to the house scene and a platform for culture, stories, and nights. We lift up the dancers, hosts, and makers who built this floor, and we bring local legends and visiting icons together — community, entertainment, and education."
- Middle column: a second paragraph, "We work with beloved brands, public bodies, and nonprofit partners to bring authentic house experiences to the public without sanding down the fabric of the culture." Below it, the contact line: "For inquiries, get in touch with us at hello@velvetrail.example".
- Right column: three impact statistics stacked, each a large number over a small label: "$180,000 — paid directly to scene artists", "3,900 — ball and workshop attendees", "4,200 — free wellness kits and supplies distributed". On mobile the first statistic also appears in a mobile-only position so the proof points survive the single-column collapse.

The footer foot row carries "© 2026 VELVET RAIL", a "Privacy Policies" link to `https://velvetrail.example/privacy`, and a credit line "Website by Studio Lantern" linking to `https://studio.velvetrail.example/`. There is no cookie-management control in the replica footer. On mobile the footer height becomes automatic, the clip treatment is removed, and the columns stack with the statistics in a single column.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Rendered capture summary: desktop produced 326 raw animation events, of which 298 were genuine started animations and 28 were cancellations; mobile produced 15 raw events, all 15 genuine. No loader, spinner, consent, or pop-up artefacts were counted as genuine. The dominant desktop signal was 272 hover transitions (136 transform plus 136 opacity, each 300 ms) fired by hovering links, buttons, and tiles; the remaining genuine events were the header rail, the hero roll, hero fades, and ten image fade-ins per viewport.

| Behaviour | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|---|
| Sister-project pill rail | Always running | Pill inner rail | Translate X 0 → −100%, loop | 8000 ms, infinite | linear | Rendered, both viewports |
| Hero rolling word | On load, loops | Rolling word span | Translate Y 0 → −100% at 24%, +100% at 25%, 0 at 50%, rest | 2000 ms, delay 2000 ms, infinite | linear in capture; stylesheet curve `cubic-bezier(0.455, 0.03, 0.515, 0.955)` | Rendered desktop; stylesheet |
| Hero stage reveal | Page ready | Hero outer stage | Opacity 0 → 1 | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Rendered, both viewports |
| Hero footer entrance | On load | Hero footer row | Opacity 0 → 1 | 500 ms, delay 1000 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Rendered, both viewports |
| Hero scroll icon | On load | Footer icon | Scale 0.75 → 1 | 500 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Rendered, both viewports |
| Hero scroll cue exit | Scroll begins | Scroll label | Opacity → 0 | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Rendered desktop |
| Hero statement scroll fade | Scroll progress | Statement words | Opacity proportional to progress | not recorded (scroll-linked) | not recorded | Stylesheet |
| Image load fade | Image loads | Tile images | Opacity 0 → 1 | 250 ms | linear | Rendered, 10 per viewport |
| Tile clone hover | Hover / focus | Image clone layer | Scale 1.1, rotate 2deg, blur 2px | 300 ms | `cubic-bezier(0.38, 0.005, 0.215, 1)` | Stylesheet; hover transitions rendered |
| Link and button hover layers | Hover | Pseudo-element layers | Transform and opacity | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Rendered, 272 desktop events |
| Button press layer | Active | Button pseudo-layer | Transform | 150 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Category square blink | Tile hover | 16 px square / face circle | Opacity 1 → 0 → 1 → 1, loop | 750 ms, infinite | not recorded (keyframe steps) | Stylesheet |
| Sound tile glow | Hover / focus-visible | Radial glow layer | Opacity 0 → 0.75, scale | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Header show / resize | Scroll / state change | Fixed header | Transform and width | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Mobile menu open | Burger tap | Backdrop panel | Clip-path inset reveal, backdrop blur | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Mobile menu close | Close tap | Backdrop panel | Clip-path inset, blur out | 150 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Burger stroke morph | Menu toggle | Burger rules | Rotate into cross, second stroke delayed | 300 ms, delay 100 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Split-line heading reveal | Scroll into view | Heading lines | Clip-path and translate settle, per-line stagger 100 ms + 150 ms base + 50 ms master | 750 ms per line | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Split-line reveal, first item | First load | First featured heading | Same settle, slower | 1250 ms per line | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Share sheet entrance | Share tap | Sheet | Rise 3.75rem, fade in | 500 ms | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Stylesheet |
| Share backdrop | Share tap | Backdrop | Blur 0 → 4px, dim | 300 ms; close visibility delay 500 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Dialog panel entrance | Dialog open | Dialog inner panel | Translate Y 100% → 0, backdrop fade | 750 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | Stylesheet |
| Dialog panel exit | Dialog close | Dialog inner panel | Translate Y 0 → 100% | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Page transition fade | Route change | Page wrapper | Opacity | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Theme ground change | Section change | Page root | Background and text colour | 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Stylesheet |
| Word rail travel | Scroll | Rail line | Horizontal translation, difference blend | not recorded (scroll-linked) | not recorded | Stylesheet structure only |
| Script-driven tweens | Scroll / load | Various | Transform and opacity tweens with quart and power easings | 400 ms, 500 ms, and 1000 ms literals observed; element mapping not recorded | quart in-out, quart out, power2 in-out literals | Script literals |

The house easing `cubic-bezier(0.215, 0.61, 0.355, 1)` at 300 ms is the default for almost every state change; longer durations are reserved for entrances (500–750 ms), the split-line reveal (750–1250 ms), and the two infinite loops (2000 ms roll, 8000 ms pill rail). Nothing on the page bounces, springs, or overshoots.

## Responsive

- Desktop, 1000 px and wider: 24-column grid, asymmetric featured placement, sticky peeling hero, full-height clipped footer, centre navigation visible, rail text at the huge clamp size, hero statement at about 5.556vw.
- Below 1000 px: featured grids become a centred single column with 72 px row gaps; tiles take fractional widths (the lead tile about three-quarters of the container, others full width) so the rhythm stays editorial rather than uniform; the mobile menu replaces the centre navigation; the footer height becomes automatic with no clip; the rail block switches to a 4:3 aspect ratio with a 56 px gap.
- Below 700 px: rail text is 56 px; below 500 px the hero statement is 34 px with 60 px top and 30 px side padding.
- The header stays 60 px and fixed at every size; the sister-project pill remains visible and its 8000 ms rail keeps running on mobile (confirmed in the mobile capture).
- Touch targets: navigation rows, share rows, and the feed button are at least 44 px tall on mobile; hover-only treatments (clone zoom, square blink, sound-tile glow) also trigger on focus-visible so keyboard and touch users get the same feedback.
- No horizontal scrolling at 390 px width: the rail and pill loops are clipped by their containers, and huge headings wrap or clamp rather than overflow.

## What does not exist

- No cookie banner, consent dialog, or cookie-management footer control.
- No newsletter form, email capture, account sign-in, search box, or shopping cart.
- No pricing table, product grid, checkout, or booking flow — this is an editorial feed, not a store.
- No comments, like buttons, follower counts, or embedded social feeds; the only social element is a text link in the footer.
- No sidebar, breadcrumb trail, pagination control on the homepage, or back-to-top button.
- No audio player controls on the homepage tiles — sound tiles are links to detail pages, represented here as placeholder tiles.
- No real photography, real video, real names, or real event listings; every visual is a labelled placeholder box and every person and event is fictional.
- No light/dark theme toggle; the black hero, white grid, pastel tiles, and black footer are fixed colour blocking.

## Build

Build a single self-contained HTML page with embedded CSS and a small amount of vanilla JavaScript. Structure it as: fixed header, mobile menu backdrop, hero section, first featured grid, first full-bleed featured item, word rail, second featured grid, second full-bleed featured item with feed button, share dialog, and footer. Use CSS custom properties for the seven palette values, the spacing steps, and the type clamps so the system stays consistent. Implement the pill rail and rolling word as CSS keyframe animations with the measured durations; implement split-line reveals with an intersection observer adding a class that runs the 750 ms clip-and-translate transition with per-line delay custom properties; implement the hero peel and footer uncover with sticky positioning and clip-path, gated behind a no-preference reduced-motion media query; implement the share dialog with the native dialog element or an equivalent focus-trapped sheet using the 500 ms rise. Placeholder media are divs with the specified aspect ratios, a pastel or soft-black ground, and a visible caption label in small uppercase text. All links point to `.example` addresses. Keep the JavaScript dependency-free; a smooth-scroll library is optional and must not change the measured timings.

## Verify

- Header: wordmark left, five nav items, pill rail looping at 8000 ms linear; mobile menu opens in 300 ms and closes in 150 ms; burger morphs with the 100 ms second-stroke delay.
- Hero: black full-viewport stage, centred mixed-voice statement, rolling word cycling at 2000 ms after a 2000 ms delay, footer row fading in at 500 ms with 1000 ms delay, scroll cue exiting at 300 ms.
- Grids: four tile types with correct aspect ratios (square, 7:9, 7:9, 3:2), pastel grounds from the seven-value palette only, clone hover at 300 ms with the specified curve, square blink at 750 ms, image fade at 250 ms linear.
- Featured items: full-bleed placeholder, hairline head row with category and date, split-line reveal at 750 ms per line (1250 ms for the first), 100 ms per-line stagger.
- Rail: huge difference-blend phrase over imagery, static and centred under reduced motion, 56 px on small phones, no horizontal overflow.
- Share dialog: rises and fades over 500 ms with `cubic-bezier(0.165, 0.84, 0.44, 1)`, backdrop blur over 300 ms, focus trapped and restored, all targets on `.example` addresses.
- Footer: soft-black full-height stage on desktop, centred giant wordmark, three columns, three statistics, contact at `hello@velvetrail.example`, stacked auto-height layout on mobile.
- Palette audit: exactly seven distinct hex values in the stylesheet, matching §1; black and white appear only as named colours.
- Reduced motion: menu, dialog, rail, hero peel, and rolling word are disabled or instant under `prefers-reduced-motion`.
- Keyboard pass: every link, tile, button, and dialog control is reachable and visibly focused; decorative rails and clones are hidden from assistive technology.
