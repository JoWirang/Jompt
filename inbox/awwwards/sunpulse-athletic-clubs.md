---
title: Sunpulse Athletic Clubs — Train Every Day
sourceUrl: https://phive.pt/en
siteType: Landing Page
author: tole
tags: fitness, gym, landing-page, bold-typography, marquee
---

# Sunpulse Athletic Clubs — Train Every Day

## Role

You are a senior front-end developer and motion designer building a single-page marketing site for a fictional multi-city athletic club chain. You care about oversized kinetic typography, saturated colour blocking, photographic energy, and scroll-driven reveals that feel physical rather than decorative. You build with semantic HTML, modern CSS, and a small amount of JavaScript for smooth scrolling, scroll-triggered animation, a full-screen menu, and hover states. Every image is a labelled placeholder box; you never hotlink real photography.

## Goal

Recreate the structure, layout rhythm, colour system, typographic character, and motion behaviour of a bold fitness-club homepage for the fictional brand **Sunpulse Athletic Clubs**, a chain with clubs in the fictional cities of Alderport, Brinehaven, Calderwick, and Dunmore. The page must persuade a visitor to join, find a club, browse classes, and download the companion app. It is a homepage only: no checkout, no member login, no booking flow, and no real data.

## Rules

- All brand names, city names, club names, people, prices, and copy in this specification are fictional. Use exactly the fictional copy supplied below; do not substitute real-world brands, places, or slogans.
- Media is represented by labelled placeholder boxes (for example `[Photo: swimmer mid-stroke in a heated indoor pool]`) with the aspect ratios given. Do not fetch stock photos or external images.
- Use only the seven measured hex colours listed in §1. Every other colour is described in words (pure white, pure black) or derived as a tint/shade of a listed colour.
- Do not name or load any proprietary typeface. Match the typographic character described in §1 with a freely available grotesque/condensed pairing of similar feel.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful value but do not present it as measured.
- Never build a cookie-consent banner, consent dialog, or marketing pop-up of any kind.
- Links that would leave the homepage point to in-page anchors or to `.example` addresses only (for example `https://join.sunpulse.example/`). Never use real domains.
- Keep the page fully usable with JavaScript disabled: all copy readable, menu content reachable, no content hidden behind an animation state.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, use no others as hex):

- Electric signal yellow `#ffe000` — the dominant brand field: hero ribbons, primary buttons, highlights, hover fills.
- Espresso near-black brown `#161003` — main dark ground, body text on light fields, footer and menu background.
- Hot magenta-red `#ff004d` — sparing accent: small labels, hover states, punctuation marks, category tags.
- Warm bone `#f3efd7` — light section ground behind facilities and class content.
- Deep umber `#211e16` — secondary dark panel tone, card backs, table rows on dark.
- Pale training green `#d9f7bb` — one class-category colour block (strength/nutrition-flavoured content).
- Soft studio pink `#f7bbce` — one class-category colour block (mind-and-body/studio content).

Pure white and pure black appear as text and hairlines and are specified in words only. Colour is used in large flat fields, never as gradients, except for a subtle photographic loading shimmer behind image placeholders.

Typography has three voices:

1. **Display voice** — a heavy, tight, condensed-leaning grotesque, always uppercase, letter-spacing slightly negative, line-height at or below 1. It carries the hero ribbons, section titles, and club names at fluid sizes from roughly 34px up to viewport-width scale (hero words sized in `vw`, so they crop at the edges on purpose).
2. **Text voice** — a clean neo-grotesque sans for paragraphs, buttons, and navigation, sentence case, fluid between about 14px and 28px depending on role, with generous line-height around 1.3–1.45.
3. **Handwritten accent** — a casual marker/script face used very sparingly for one or two annotation words (for example a scrawled "every day!" beside a heading), rotated a few degrees. If no suitable script is available, set the annotation in italic display type instead; never fake it with an image.

Small labels are uppercase, letter-spaced, 10–14px. Numbers in the statistics table use tabular figures. The layout grid is a 16-column fluid grid with a maximum content width around 1700px and consistent side gutters; sections alternate full-bleed colour fields with guttered content.

## §2 Header and full-screen menu

A minimal fixed header sits above everything: wordmark "SUNPULSE" at the left (display voice, uppercase), a pill-shaped "Join Sunpulse" button at the right in signal yellow with espresso text, and a menu toggle. The header background is transparent over the hero and gains a solid espresso ground once the visitor scrolls past the first viewport — the exact scroll threshold is not recorded, so use one viewport height.

Activating the menu toggle opens a full-screen espresso overlay. Inside, oversized uppercase navigation links stack vertically — Homepage, Clubs, Classes, Fitness Hub, Timetable — each with a rolling-label hover (the label slides up and an identical copy slides in from below). Below the main links sits a "Clubs" sub-list naming the five fictional clubs (Club Harborlight, Club Northgate, Club Calderwick Old Town, Club Calderwick Lakeside, Club Dunmore) and a language toggle reading "Português / English" rendered as two text options, the active one underlined. A close control (a simple × drawn with CSS) sits top-right. The overlay itself, its links, and its close control must be keyboard reachable, and pressing Escape closes it. Menu open/close duration is covered in §8A.

## §3 Hero — ribbons over photography

The hero fills the first viewport. Behind everything is a full-bleed photographic field: a wide placeholder `[Photo: athlete training at dawn, warm backlight, wide crop]` with a dark espresso scrim so type stays legible. A second, portrait-crop placeholder strip of smaller training photos runs as a vertical filmstrip at one side on wide screens; on narrow screens it is omitted rather than shrunk.

Across the middle of the hero, three horizontal ribbons (marquee bands) in signal yellow carry the repeating display-voice phrase "TRAIN EVERY DAY" separated by a small cross/plus glyph, interleaved on alternating ribbons with the line "Alderport, Brinehaven, Calderwick and Dunmore" in smaller uppercase text. The ribbons are very slightly rotated in alternating directions (about one degree) so the stack feels taped onto the photograph, and the type is large enough that words crop at both viewport edges. The ribbons scroll continuously in alternating directions; their loop duration is not recorded, so pick a slow, confident speed and pause the motion for visitors who prefer reduced motion.

Beneath the ribbons, a compact information row states the opening hours "Open from 06:30 to 22:00" and the line "Train every day at your Sunpulse club", followed by a primary pill button "Sign up" linking to `https://join.sunpulse.example/`. A scroll hint (a thin vertical line with a moving dot, or a small "scroll" label) anchors the bottom edge; its exact form is not recorded.

## §4 Choose your club

The next section switches to the warm bone ground. A two-part heading reads "Sunpulse has clubs in Alderport, Brinehaven, Calderwick, and Dunmore. Get to know each one!" set in display voice with the city names picked out in hot magenta-red. Under it, a row of controls: a label "Choose your club", a text link "View all clubs", and a pill button "Schedule a visit", each with the rolling-label hover.

Below, five club cards in a horizontal arrangement (a row on desktop that becomes a swipeable/scrollable strip or stacked list on small screens). Each card contains a portrait photo placeholder (roughly 480×690 proportions, for example `[Photo: club interior, row of treadmills by tall windows]`), the club name in display voice ("Club Harborlight", "Club Northgate", "Club Calderwick Old Town", "Club Calderwick Lakeside", "Club Dunmore"), its fictional city, and a small cross/plus icon that rotates on hover. Card backgrounds alternate between deep umber and signal yellow so the row reads as a colour rhythm, not a uniform grid. Hovering a card lifts its photo slightly and swaps the card ground toward yellow; the timing is in §8A. Cards are links to in-page anchors.

## §5 What you can find — facilities and statistics

A dark espresso section titled "What you can find at Sunpulse clubs" in bone-coloured display type. The facilities are presented as a list of large rows separated by hairlines, each row pairing an uppercase facility name with a short line of supporting copy and a small photo placeholder that reveals or scales on hover (desktop only):

- Heated indoor swimming pool — "Lane swimming from opening to close, every day."
- Sauna, steam room and jacuzzi — "Recover properly after the hard sessions."
- Weights and cardio room — "Free weights, racks, and a full cardio deck."
- Private reformer studio — "Small-group studio sessions with specialist coaches."
- Group classes — "Dozens of weekly classes across every club."

Beneath the list, a statistics table presents four fictional figures in large display numerals with small uppercase captions, for example "05 clubs", "120+ weekly classes", "06:30 opening time", "07 days a week". Rows are separated by hairlines on the deep umber tone; numerals may count up when scrolled into view, but the count-up duration is not recorded.

## §6 Classes

Back on the warm bone ground, a section headed "Classes" with the supporting line "The most exciting classes, created by top instructors. No matter your goal, we can make it happen." Two large category blocks dominate: "Fitness" on the pale training green field and "Strong" on the soft studio pink field, each with a photo placeholder, a one-line description, and a list of three fictional example classes with fictional coach first names (for example "Pulse Ride with Marta", "Iron Circuit with Tomás", "Sunrise Flow with Inês" — all fictional people). Class cards use the rolling-label hover on their call-to-action ("See timetable") and a gentle photo scale on hover. A "View all classes" pill button closes the section. Category colour blocks are flat fields with espresso text; magenta-red is reserved for small tags such as "New" or "All levels".

## §7 App, socials, and footer

An app section on signal yellow: heading "Sunpulse App", copy "Schedule and manage your classes, access your training plan, book appointments, and much more!", a phone-shaped photo placeholder `[Image: phone showing class timetable]`, two store-badge placeholders labelled `[Badge: Download on the App Store]` and `[Badge: Get it on Google Play]` linking to `.example` addresses, and a "Know more" pill button with rolling-label hover.

A social strip follows on espresso: the line "Keep up with all the latest on our socials!" beside four compact text links labelled IG, FB, YT, and TK, each a bordered pill that fills yellow on hover.

The footer, also espresso with bone text, contains: the five club names as links, the language toggle ("Português / English"), links labelled "Privacy Policy" and "Complaints Book", a small funding-badge placeholder `[Badge: regional development fund]`, and a credit line "Made by Studio Fictional". Footer links use the colour-fade hover from §8A. No newsletter form, no address block, and no map appear in the footer.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Rows marked "not recorded" must not be presented as measured anywhere in the build.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Buttons and pill links, hover | Background, border colour, and transform swap | 250ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture, confirmed in stylesheet |
| Text links and footer links, hover | Background/colour fade | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered capture, confirmed in stylesheet |
| Rolling labels in nav, menu, and CTAs, hover | Label slides up, duplicate slides in | 750ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Measured stylesheet |
| Club and class cards, hover | Photo scale/translate with ground-colour swap | 750ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Measured stylesheet |
| Display headings, hover/state change | Font-variation and letter-spacing shift | 750ms | cubic-bezier(0.075, 0.82, 0.165, 1) | Measured stylesheet |
| Image placeholders while loading | Background-position shimmer loop, infinite | 1000ms | ease-in-out | Measured stylesheet keyframes |
| Section reveals on scroll | Fade/translate entrance | 1000ms | expo.out | Script literal |
| Secondary scroll reveals | Fade/translate entrance | 500ms | expo.out / expo.inOut | Script literal |
| Hero ribbons | Continuous horizontal marquee loop | not recorded | linear (assumed, not measured) | Not recorded |
| Full-screen menu open/close | Overlay reveal with staggered links | not recorded | not recorded | Not recorded |
| Smooth scrolling | Eased page scroll | not recorded | not recorded | Not recorded |
| Statistics numerals | Count-up on entering viewport | not recorded | not recorded | Not recorded |

General motion character: fast, confident colour swaps (250ms), slower physical slides for labels and cards (750ms), and long expo-eased entrances (500–1000ms). Nothing bounces, nothing springs, and no element rotates except the small cross icons on club cards and the slight static tilt of the hero ribbons. All continuous motion (ribbons, shimmer) must stop under `prefers-reduced-motion`, and scroll reveals must resolve to the final visible state.

## Responsive

Breakpoints follow the measured stylesheet rhythm: large screens above roughly 1290px, tablet at or below 1023px, and phone at or below 743px, with an extra-large treatment above 2000px where type stops growing with the viewport. On phone widths the hero ribbons keep their oversized cropped type (fewer words visible, never shrunk to fit), the club cards stack or scroll horizontally, facility rows drop their hover photos, the app section stacks phone image above copy, and the menu links remain oversized. Hover-only effects must have tap equivalents or simply not be required to reach content. Exact per-breakpoint layout values beyond these widths are not recorded; make conservative choices that preserve the colour rhythm and type hierarchy. The desktop capture at 1440×900 completed and confirmed the hover transitions in §8A; the mobile capture at 390×844 timed out before producing evidence, so mobile behaviour above is specified from the measured stylesheet breakpoints only and mobile motion is not recorded.

## What does not exist

- No cookie-consent banner, consent dialog, age gate, or marketing pop-up.
- No pricing table, membership tiers, checkout, or payment form.
- No member login, account area, class-booking flow, or live timetable data.
- No blog, news list, testimonials carousel, or FAQ accordion.
- No map, contact form, newsletter signup, or chat widget.
- No video autoplay with sound; any moving media is silent, looping, and pausable, and placeholders stand in for it here.
- No real photography, real logos, real store badges, or external fonts.

## Build

Build a single static page (one HTML file, one stylesheet, one small script) with semantic landmarks: header, nav, main with one section per §3–§7, and footer. Implement the 16-column fluid grid with CSS custom properties for the seven palette colours, fluid `clamp()` type, and the two easing curves from §8A as reusable variables. JavaScript is limited to: smooth scrolling, scroll-triggered reveals (IntersectionObserver is sufficient), the full-screen menu toggle with Escape-to-close and focus management, and the header ground change on scroll. Duplicate marquee content in markup with `aria-hidden` on the copies so screen readers hear each phrase once. Every placeholder box carries its label as visible text and an appropriate `role="img"` with an aria-label. Buttons and links must have visible focus states in hot magenta-red.

## Verify

- Palette audit: search the built files for hex values; only the seven listed in §1 may appear.
- Copy audit: search for any real brand, city, or domain names; only fictional names and `.example` links may appear.
- Motion audit: every duration and easing in the code matches a measured row of §8A or is clearly a free choice where the table says "not recorded".
- Resize through 1440×900, 1024px, 743px, and 390×844: ribbons stay cropped and legible, cards never overlap, menu links remain tappable, and no horizontal scrollbar appears.
- Keyboard pass: header, menu open/close, every link and button reachable in a sensible order with visible focus.
- Reduced-motion pass: ribbons and shimmer stop, reveals show final states immediately.
- No-JavaScript pass: all sections readable, menu content reachable, nothing stuck invisible.
