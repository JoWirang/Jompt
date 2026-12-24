---
title: Milo Vex Racing — Driver Hub
sourceUrl: https://landonorris.com/
siteType: Sports & Fitness
author: tole
tags: racing, driver, portfolio, helmets, store
---

# Milo Vex Racing — Driver Hub

## Role

You are a senior front-end engineer and motion designer building a single-page, award-calibre personal hub for a fictional top-flight single-seater racing driver. You care about oversized typography, sticky scroll storytelling, canvas flourishes, marquees, and a helmet archive grid that feels like a museum wall. You build with semantic HTML, modern CSS, and vanilla JavaScript (a scroll-animation library and a smooth-scroll helper are acceptable if they help you hit the timings below). Every name, team, result, product, and price in this brief is invented; use them as written and do not substitute real people, teams, championships, or sponsors.

## Goal

Recreate the structure, rhythm, and motion character of a contemporary racing driver's official homepage: a fixed pill navigation over a sticky hero, a "next race" callout, a manifesto statement, a horizontal photo-and-quote journey, two giant split pathways (on track / off track), a hall-of-fame helmet grid spanning several seasons, a champion collection store banner, a partners marquee, social cards, and a loud footer with a sign-up prompt and a scrolling wordmark. The page should feel fast, lime-lit, and confident — editorial on the surface, playful underneath.

## Rules

- One page, fictional copy only. The driver is **Milo Vex**, racing for the fictional **Tangerine Works** team since 2021. Never use real driver, team, series, circuit-sponsor, or brand names anywhere.
- No cookie banner, consent dialog, age gate, newsletter pop-up, or marketing modal of any kind. The sign-up element in the footer is a plain inline link, nothing more.
- All photography, video, helmet artwork, logos, and canvas art are labelled placeholder boxes with descriptive alt-style captions (for example `[PLACEHOLDER: driver portrait, lime backdrop, three-quarter view]`). Do not hotlink or invent image URLs.
- Links are in-page anchors or `.example` addresses only (for example `hello@milo-vex.example`). Never use a real domain.
- Colour comes only from the seven measured values in §1. Do not introduce additional hex values; use opacity variants of those seven if you need tints.
- Type is described by character, not by proprietary name: a chunky, slightly condensed grotesque display face for headlines, paired with a clean variable grotesque for body and labels. Any open-licensed lookalike with that character is acceptable.
- Motion timings in §8A are evidence, not decoration. Implement the measured ones exactly; where the table says "not recorded", choose a tasteful value and do not claim it was measured.
- Respect `prefers-reduced-motion`: marquees stop, sticky scenes become static stacks, and reveals resolve instantly.
- Keep the page usable with JavaScript disabled: all copy and placeholder boxes visible, navigation links functional as anchors.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, homepage stylesheet):

| Role | Value | Use |
| --- | --- | --- |
| Acid lime | `#d2ff00` | Primary accent: hero highlights, active states, marquee ground, call-to-action fills |
| Signal orange | `#ff6b00` | Secondary accent: team colour pops, race-weekend badges, hover flashes |
| Deep green-black | `#282c20` | Dark section ground, footer ground, text on lime |
| Warm off-white | `#f4f4ed` | Light section ground, text on dark |
| Near-black | `#111112` | Body text on light, borders, icon strokes |
| Pale sage | `#ebeee0` | Card grounds, helmet grid cells, quiet panels |
| Muted lime | `#b2c73a` | Eyebrow labels on dark, secondary chart/stat accents, disabled states |

The overall impression is a pale, warm, almost paper-like canvas interrupted by deep green-black chapters and violent acid-lime moments, with orange used sparingly like a pit-lane marker. Borders are thin near-black rules; corners are generously rounded on cards and pills (small radius around 1rem, medium around 3rem, large pill radius above 6rem on hero-scale shapes).

Typography by character:

- **Display:** a heavy, tight, slightly condensed grotesque with blunt terminals, set uppercase for impact lines. Impact size is enormous — roughly 8rem at desktop, fluidly clamped — with line-height near 0.9 and letter-spacing slightly negative. Headline level one sits near 4rem, level two near 4.5rem for section titles, level three near 2rem.
- **Body/UI:** a neutral variable grotesque with open apertures; regular body copy is large (about 1.6rem) with relaxed leading, medium statements about 2.76rem, button text about 1rem, navigation buttons about 1.25rem, footer buttons about 1.875rem.
- **Eyebrows/labels:** tiny uppercase labels (about 0.58rem) with wide tracking, often paired with a small square or dot marker, used above almost every section and card.
- Numbers (seasons, results, countdowns) use tabular figures so columns do not jitter.

Layout constants: container side padding about 1.25rem, standard gap 1.25rem, section padding steps of 1rem / 2rem / 3rem / 4rem / 5rem. The page is long — a tall scroll journey (well over ten viewport heights at desktop) built from sticky scenes and horizontal-feeling sequences rather than a short brochure.

## §2 Fixed navigation

A fixed header floats over everything. Left: a compact wordmark placeholder `[PLACEHOLDER: MV monogram logo]` linking home. Centre (desktop): a pill-shaped current-page indicator labelled "Home" with a small lime dot, its text and border colour transitioning as the page theme flips between light and dark chapters. Right: a pill "Store" button and a circular hamburger button with a thin border; the hamburger's border colour and its icon fill transition together when the underlying section changes. Opening the menu reveals a full-screen overlay: large links — Home, On Track, Off Track, Calendar, Store — each row paired with a small image placeholder whose blended colour layers shift on hover, plus a footer row inside the menu with "Tangerine Works since 2021", a business-enquiries link (`partnerships@milo-vex.example`), and social links (TikTok, Instagram, YouTube, Twitch as text links to `.example` addresses). A thin scroll-indicator bar sits at the edge of the viewport and grows in height as the reader progresses. A small "Please rotate your device — this is a vertical drive" notice exists for landscape phones; it is a polite static message, never a blocking gate on desktop or portrait mobile.

## §3 Sticky hero

The hero is a sticky, full-viewport scene. Behind everything: a full-bleed placeholder `[PLACEHOLDER: driver in race suit, arms crossed, acid-lime studio backdrop]` with canvas-drawn graphic flourishes (abstract speed lines / confetti shapes) fading in over it. Foreground composition:

- Eyebrow: "Tangerine Works · since 2021".
- Giant name stacked on two lines: "MILO" / "VEX" in the display face, partially overlapping the portrait.
- Sub-line: "2026 Apex Championship Driver".
- A "Next Race" card anchored low: eyebrow "Next Race", venue "Port Sable", suffix "GP", and a small countdown-style stat row (days / hours / minutes as static fictional numbers, for example 12 / 04 / 37). The card enters with a clip-path reveal (see §8A) and can be dismissed into a slim "tap to lock" state; a "Back to scroll" hint appears when the sticky scene is pinned.
- Repeated micro-labels "Tangerine Works / since 2021" appear as a vertical ticker at the edges.

As the reader scrolls, the hero stays pinned while the portrait scales slightly, the name lines drift apart, and the next-race card tucks away before the manifesto chapter slides over it. Exact scroll-linked transforms were not captured as discrete animations; implement them as smooth scroll-scrubbed motion and do not invent measured values for them.

## §4 Manifesto — "Message from Milo"

A light chapter opening with the eyebrow "Message from Milo" and the team-since label. The statement is set in the medium grotesque at statement size, with key words ("limits", "wins", "legacy") highlighted in lime or orange and slightly larger, roughly:

> "Redefining **limits**, fighting for **wins**, bringing it all in all ways. Defining a **legacy** on and off the track."

Around the statement, small captioned photo placeholders float at staggered offsets, each with a place-and-year caption in the eyebrow style — invent six: "Port Sable, 2025", "Prize Gala, 2025", "Harbour City, 2024", "Cliff Circuit, 2023", "Home Race, 2025", "Winter Testing, 2024". The photos parallax at different rates; captions stay legible and never overlap the statement on narrow screens (they stack below it instead).

## §5 Horizontal quote journey

A pinned horizontal-scroll sequence: as the reader scrolls vertically, a row of large photo placeholders and one huge pull-quote travels sideways. The quote, in display type across several lines with alternating highlighted words:

> "It doesn't matter **where** you start, it's **how** you progress from there."

Supporting copy block: "Since I was seven years old and had my first experience with kart racing, I've worked tirelessly to make that dream come true." Captioned placeholders accompany it — "Karting Days, 2012", "First Podium, 2019", "Night Race, 2024", "Home Crowd, 2025" — plus a large numeral "1" as a graphic element. Progress through the sequence is tied to scroll position; on touch devices and reduced-motion, present the same panels as a vertical stack with identical copy. The sideways travel distance and easing are scroll-scrubbed, not timed animations — duration not recorded.

## §6 On Track / Off Track split

Two giant pathway panels, each a full-width (or half-width on desktop) chapter with an enormous two-line title — "ON / TRACK" and "OFF / TRACK" — over a photographic placeholder. On Track copy: "Most recent results, career stats and photos from trackside." Off Track copy: "Campaigns, shoots and other such promotional materials for fans." Each panel has a pill button ("View on track", "View off track") with an arrow icon in a small circular well; the button's inner text rolls or slides on hover and the icon well fills with lime. Panels reveal with a clip-path wipe as they enter; hovering a panel scales its placeholder image slightly and shifts the title. These are anchor links to `#on-track` and `#off-track` placeholder sections — this brief builds the homepage only, not the sub-pages.

## §7 Helmets — Hall of Fame

Eyebrow "Helmets", title "Hall of Fame", intro: "From his iconic blobs to innovative one-off designs, Milo has always been passionate about designing innovative and memorable helmets." Below, a dense grid of sixteen helmet cards (four columns on desktop), each card containing:

- A framed placeholder `[PLACEHOLDER: helmet, front three-quarter view]` on a pale sage cell, with a second "reveal" placeholder layered behind that is uncovered on hover (the frame extends / the top layer clips away).
- A name label and a year label in the small-label style.

Invent sixteen entries across seasons, for example: Season 2026 "Mirrorball", 2026 "Dark Glitter", Season 2025 "Porcelain", 2025 "Sakura Circuit", 2025 "Animated", 2025 "Dark Mode", Season 2024 "Neon Dunes", 2024 "Chrome", 2024 "Beachball", 2024 "Basketball", Season 2023 "Home Straight", 2022 "Rookie Stripes", Season 2021 "Debut", plus three more of your invention in the same spirit. Season-divider cards are visually distinct (dark green-black ground, lime text). Under the grid: "See more helmets and highlights from Milo on the track" with a "View on track" pill button. Hover reveal timing is governed by the shared default transition in §8A; per-card stagger was not recorded.

## §8 Champion store banner

A full-bleed dark chapter. Eyebrow: "Milo Vex Store". Headline: "World Drivers' Champion" in display type with "Champion" in lime. Copy: "Celebrate this incredible moment with a collection designed for the fans who never stopped believing. Wear it, frame it, treasure it forever." A "Visit the store" pill button (lime fill, dark text) links to `store.milo-vex.example`. Flanking the copy, product placeholders with fictional prices: `[PLACEHOLDER: champion hoodie]` £85, `[PLACEHOLDER: framed title print]` £60, `[PLACEHOLDER: champion cap]` £40. Prices are static text; there is no cart, checkout, or product page in this build.

## §9 Partners and campaigns

Eyebrow "Partners & campaigns", copy: "Milo is proud to collaborate with a range of partners, who share his passion for performance across a range of industries." A two-row logo marquee scrolls in opposite directions — top row travelling left, bottom row travelling right — each row containing invented partner wordmarks as text placeholders (for example "VELORA", "NorthPeak Audio", "Kite & Co", "Solstice Bank", "Drift Tyres", "Halcyon Hotels"), repeated enough to loop seamlessly. The marquee animation is the measured 30-second linear loop in §8A; it pauses when off-screen or when the reader prefers reduced motion, and hovering a logo does nothing (they are not links). Below: a "View partnerships" pill button.

## §10 Socials

Eyebrow "What's up", title "On Socials", copy "Follow Milo on social media". A row of social cards (TikTok, Instagram, YouTube, Twitch), each a rounded card with the platform name in large type, a follower-count-style fictional stat (for example "2.4M followers"), a small looping-video placeholder `[PLACEHOLDER: vertical clip, pit-lane walk]`, and an arrow link to a `.example` address. Cards lift slightly and their placeholder scales on hover using the shared default transition. No embedded feeds, no real platform widgets, no tracking pixels.

## §11 Footer

Deep green-black ground, off-white text. Contents, top to bottom:

- A giant statement with each word on its own line or staggered: "Always / bringing / the / fight." with "fight" in lime.
- Columns: "Pages" (Home, On Track, Off Track, Partnerships, Calendar, Store), "Follow on" (TikTok, Instagram, YouTube, Twitch), and a "Sign Up" block with one line of copy ("Race-weekend notes, once a month. No noise.") and a pill link to `signup.milo-vex.example` — a link only, no form fields and no pop-up.
- A business-enquiries link: `partnerships@milo-vex.example`.
- A full-width scrolling marquee of the wordmark "MILO VEX" repeated, outlined text on dark, using the same 30-second linear loop as §9.
- Legal row: "© 2026 Milo Vex. All rights reserved", "Privacy Policy", "Terms" (all `.example` or anchor links).

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" — do not invent milliseconds for it. Loader, spinner, and consent-related artifacts are excluded from all counts and must not be replicated.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Scroll progress | Scroll-indicator bar | Height grows with page progress | 200 ms | ease | Rendered capture (desktop) |
| 2 | Hero load | Canvas graphic layers (×4) | Opacity fade-in over hero | 100 ms | ease-in-out | Rendered capture (desktop) |
| 3 | Section theme change / hover | Centre nav pill | Text colour transition | 750 ms | cubic-bezier(0.65, 0.05, 0, 1) | Rendered capture (desktop) |
| 4 | Section theme change | Hamburger button | Border colour transition (all four sides) | 750 ms | cubic-bezier(0.65, 0.05, 0, 1) | Rendered capture (desktop) |
| 5 | Section theme change | Hamburger icon paths | Fill transition | 750 ms | cubic-bezier(0.65, 0.05, 0, 1) | Rendered capture (desktop) |
| 6 | Hero scroll sequence | Next-race card wrapper | Clip-path reveal / tuck-away | 750 ms | cubic-bezier(0.65, 0.05, 0, 1) | Rendered capture (desktop) |
| 7 | Shared default | Buttons, links, cards, image frames (transform, fill, colour, border, background, clip-path, opacity) | State transitions on hover/theme change | 750 ms | cubic-bezier(0.65, 0.05, 0, 1) | Stylesheet custom properties (duration + easing tokens) |
| 8 | Always (when in view) | Partners marquee, row one | Horizontal loop, travelling left | 30000 ms, infinite | linear | Stylesheet keyframes |
| 9 | Always (when in view) | Partners marquee, row two / footer wordmark | Horizontal loop, travelling right | 30000 ms, infinite | linear | Stylesheet keyframes |
| 10 | Hover | Small text links | Colour transition | 600 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| 11 | Hover | Compact controls | Background-colour and colour swap | 100 ms | not recorded | Stylesheet |
| 12 | Hover | Generic interactive elements | All-property transition | 300 ms | not recorded | Stylesheet |
| 13 | Scroll into view | Section reveals, statement words, photo placeholders | Rise / fade / clip reveals | 300–2500 ms range across script literals; per-element mapping not recorded | power2.out and expo.inOut are the most frequent script easings; per-element mapping not recorded | Script literals |
| 14 | Scroll (scrubbed) | Sticky hero, horizontal quote journey, parallax photos | Scroll-linked transforms | not recorded (scroll-scrubbed, not timed) | not recorded | Structure only |
| 15 | Menu open/close | Full-screen nav overlay and link rows | Reveal of overlay, blended image layers | not recorded | not recorded | Structure only |
| 16 | Hover | Helmet card reveal layer | Frame extension / clip reveal of second artwork | governed by row 7 default; stagger not recorded | cubic-bezier(0.65, 0.05, 0, 1) | Stylesheet default |
| 17 | Page load | Intro / loader sequence | Any pre-hero intro | not recorded — do not build a loader gate | not recorded | Not observed as a genuine event |

Capture notes for honesty: the desktop rendered capture recorded 21 raw animation events, of which 20 were genuine started transitions (rows 1–6 above; one event was a cancellation) and none were consent or loader artifacts. No click targets were actuated during capture and no consent control was touched. The mobile capture pass timed out before producing results, so mobile-specific motion is not recorded; apply the same timings at mobile sizes and state that assumption in your build notes.

## Responsive

Breakpoints measured in the stylesheet cluster around 991px, 767px, and 479px (with minor variants near 497px and a large-screen step at 1920px). Behaviour to implement:

- **≤991px:** centre nav pill hides; hamburger remains. On/Off Track panels stack full-width. Helmet grid drops to two columns. Statement and impact type clamp down fluidly. Manifesto photos stop floating and stack in a two-column strip below the statement.
- **≤767px:** hero name scales to fit width, next-race card becomes a full-width bottom sheet within the hero, social cards become a horizontal snap-scroll row, footer columns stack, marquee speed unchanged (30s loop) but item size shrinks.
- **≤479px:** single-column helmet grid is acceptable if two columns become illegible, but two compact columns are preferred; eyebrow labels stay, body copy drops toward 1.125rem, container padding tightens, and the horizontal quote journey becomes a vertical stack. Landscape phones may show the polite "rotate your device" notice from §2.
- **≥1920px:** cap content width, let impact type grow to its clamp maximum, and keep marquees full-bleed.

Honest limitation: rendered mobile evidence timed out (see §8A capture notes), so the mobile layout above is derived from stylesheet breakpoints and structure, not from an observed mobile render. Verify at 390×844 yourself and adjust spacing, not structure.

## What does not exist

- No real driver, team, championship, sponsor, circuit, or social account anywhere; every name is fictional.
- No cookie/consent banner, marketing pop-up, age gate, or loader gate.
- No working store, cart, checkout, account system, or product pages — prices are static fictional text.
- No sub-pages (On Track, Off Track, Calendar, Partnerships are anchor placeholders on this one page).
- No embedded social feeds, video players, maps, or third-party widgets; media is labelled placeholders only.
- No forms: sign-up and business enquiries are `.example` links, not inputs.
- No live timing, real countdown, or real results data; stats are invented and static.
- No additional colours beyond the seven measured values, and no proprietary font names.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JavaScript is ideal). Structure it in the order §2–§11. Define the palette, radii, spacing, and the shared motion tokens as CSS custom properties first — including the 750ms duration and cubic-bezier(0.65, 0.05, 0, 1) easing as the default transition — then components. Implement the sticky hero and horizontal journey with scroll-scrubbed transforms (IntersectionObserver plus scroll progress, or a scroll-animation library), the marquees with the measured 30-second linear keyframe loops, and the helmet grid with layered placeholders and hover clip reveals. Canvas flourishes in the hero are decorative: draw simple lime/orange speed-line shapes and fade the canvas in over 100ms ease-in-out. Keep all copy fictional and exactly in the spirit above. Add `prefers-reduced-motion` handling and ensure the page is fully readable with JavaScript disabled.

## Verify

- Header, palette, and type: only the seven §1 hex values appear in the stylesheet; display/body faces match the described character with no proprietary names in code or comments.
- Copy audit: search the file for any real racing names, teams, series, or brands — there must be none; every link is an anchor or `.example`; every image/video/logo is a labelled placeholder.
- Motion audit: nav pill colour, hamburger border/fill, and next-race clip-path each transition over 750ms with cubic-bezier(0.65, 0.05, 0, 1); scroll-indicator height over 200ms ease; hero canvas fade 100ms ease-in-out; both marquees loop in 30000ms linear in opposite directions; small-link colour 600ms cubic-bezier(0.19, 1, 0.22, 1). Nothing labelled "not recorded" in §8A is presented as measured.
- Layout audit at 1440×900 and 390×844: hero pinned scene reads clearly, next-race card never covers the name, helmet grid shows sixteen cards, footer marquee loops seamlessly, no horizontal page scroll, no consent or pop-up element exists in the DOM.
- Accessibility: focus states visible on every link/button, alt-style captions on placeholders, reduced-motion mode stops marquees and scrubbed scenes, and colour contrast holds for lime-on-dark and dark-on-lime text.
