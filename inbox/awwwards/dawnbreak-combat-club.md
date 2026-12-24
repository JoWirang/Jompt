---
title: Dawnbreak Combat Club
sourceUrl: https://www.luckypunch.hamburg/
siteType: Health & Wellness
author: tole
tags: kickboxing, fitness, women, morning-training, bold-typography
---

# Dawnbreak Combat Club

## Role

You are a front-end developer building a single-page marketing site for a fictional early-morning kickboxing and boxing club. The page should feel like a poster that learned to move: huge slab-like headlines, a loud cyan-and-red duotone, generous white space, and short, confident copy blocks that alternate colour roles from section to section. Everything on the page is invented for this build — the club, the coaches, the schedule, the prices and the contact details are all fictional.

## Goal

Recreate the structure, rhythm and motion character of a bold combat-fitness homepage: a fixed header with grouped navigation, an oversized hero statement, a sequence of full-width editorial sections (discipline one, discipline two, concept, women-only training, coaches, offers), three flip-card offers, and a dense sitemap footer. A visitor should understand within one screen that this is morning training, that beginners are welcome, that the first trial sessions are free, and exactly which button to press next.

## Rules

- Fictional content only: never reuse real names, addresses, phone numbers, prices or copy from any existing club.
- Use only the five measured palette colours listed in §1. Do not introduce additional hex values anywhere in the build.
- Describe type by character, not by proprietary font names: a heavy rounded slab serif for headlines and a wide, geometric, extra-bold sans for sublines and labels.
- Media is represented by clearly labelled placeholder boxes with descriptive alt text; do not hotlink photography.
- All email addresses and external links use the `.example` domain only.
- Do not build any cookie banner, consent dialog, age gate or newsletter pop-up.
- Motion timings must match §8A exactly where a duration is given; where §8A says "not recorded", choose a tasteful default and do not claim it was measured.
- Respect `prefers-reduced-motion`: reveals become instant, the custom cursor disappears, and no element may remain hidden if scripting fails.

## Replica Specification

## §1 Palette and type

Measured palette — five colours, no more:

- Electric cyan `#00E1FF` — primary role: header text on white, alternating headline colour, off-canvas menu background role, cursor ring.
- Signal red `#F23D3D` — secondary role: alternating headline colour, sublines, call-to-action emphasis, header contrast colour on hover.
- Deep cobalt `#0420BF` — accent role: links and rare highlights only; it should appear sparingly so the cyan/red duotone stays dominant.
- Black `#000000` — body text, footer ground role in places, cursor label text.
- White `#FFFFFF` — page ground, reversed text on coloured sections.

Colour behaviour matters more than colour count. Sections alternate which colour carries the headline and which carries the subline and body copy, so scrolling feels like flipping between two poster inks. Body copy is never grey; it is black on white or a full-strength palette colour. Buttons are outlined or filled in one of the two loud colours with the other as hover contrast.

Typography, by character:

- Headlines: a heavy, slightly rounded slab serif, extra-bold, uppercase, line-height about 1.05, fluid size built from a base of roughly 72 units scaled by viewport. Hyphenation is allowed so very long compound words can break across lines instead of shrinking.
- Sublines: a wide geometric sans, bold, uppercase, letter-spacing around 0.09em, line-height about 1.15, base size roughly 35 units.
- Body copy: the same slab family at regular weight, base size roughly 26 units, line-height about 1.62 — deliberately large, poster-like reading text rather than small web copy.
- Footer and micro-labels: the geometric sans at small sizes, uppercase, wide tracking.

Layout primitives: full-width sections with large vertical padding, a centred content column, left-aligned text blocks, and image-button cards whose label sits over or under a placeholder image area. The header is fixed, tall at rest (about 150px) and shrinks to about 86px once the page scrolls.

## Header and navigation

A fixed header spans the top. At rest it is transparent over the hero with cyan text; on hover a translucent black blur layer fades in behind it so the menu stays legible over any section colour. The navigation is organised into four labelled groups, each with a small dropdown submenu:

- Training — Kickboxing, Boxing, Prices & Times, Trial Session.
- Concept — Method, Training Strategy, Goals, Women & Martial Arts.
- About Us — Coach One, Coach Two, Team.
- Offers — Workshops, Training Camps, Personal Training.

A centred wordmark, "DAWNBREAK", sits in the middle of the menu row on desktop, splitting the groups two-and-two. Submenu items reveal with a short rise-and-fade when their parent is hovered or expanded. On tablet and mobile the groups collapse into a burger toggle that opens a full-height off-canvas panel: cyan ground, black text, red hover, main items around 30px and sub-items around 20px, with a clear "Open menu" / "Close menu" toggle button. The panel must trap focus while open and close on Escape.

## Hero

The hero is a typographic statement, not a photograph. One enormous headline in the slab serif reads "BOXING & KICKBOXING FOR EARLY RISERS", stacked over three lines, in signal red on white, with a short subline beneath in the geometric sans. There is no hero image, no video and no scroll indicator competing with the words. The headline is visible immediately on load — it is excluded from the scroll-reveal treatment applied to later headlines, so first paint is never blank. Generous white space above and below makes the statement feel printed rather than boxed.

## Section — Kickboxing

Headline "KICKBOXING" in red slab serif, subline "STRENGTH, ENDURANCE, TECHNIQUE — WITH OR WITHOUT EXPERIENCE." in the geometric sans, then one large body paragraph: training builds stamina, strength and coordination while teaching clean technique; beginners can join any session without prior experience or their own equipment; the first two trial sessions are free. A single outlined button labelled "MORE INFO" sits under the copy. The button is an image-button style card: a labelled placeholder area with the label in wide-tracked uppercase, popping in with a springy scale when the section enters the viewport.

## Section — Boxing

The colour roles flip: headline "BOXING" in cyan, subline "COMING SOON AS A NEW COURSE." Body copy explains that boxing is being planned as its own offer, women-only or mixed, built around fists, reaction and coordination — pads, heavy bag, skipping rope and dumbbells. The call to action is an interest button, "I WANT TO BOX!", which scrolls to the contact block in the footer. Keep the tone invitational; there is no countdown timer and no fake scarcity.

## Section — Concept

Headline "CONCEPT", subline "MORNING FITNESS, TWICE A WEEK." Body copy: you start where you are; technique, coordination and movement quality form the base, intensity, strength and endurance layer on step by step, so beginners, returners and advanced students train together — Tuesday and Friday mornings in the fictional harbour district of Northgate. A "MORE INFO" button follows. This section may sit on a white ground with red headline and cyan subline, continuing the alternation.

## Section — Women

Headline "DAWNBREAK WOMEN", subline "INNER STRENGTH. CLEAR BOUNDARIES. YOUR PATH." Body copy describes two women coaches and a room where students set their own pace, nobody is judged, and the group carries you along; training in the morning means starting the day with something of your own, empowered before work begins. Button label here is "MORE ON THIS" to vary the rhythm slightly. Keep imagery as a labelled placeholder box described as "Placeholder: morning training group at the heavy bags".

## Section — About the coaches

Headline "ABOUT US", subline "TWO COACHES. ONE TEAM." Body copy introduces the fictional coaches Mara Ellingsen and June Okafor, both black belts with certified coaching licences in recreational and competitive sport, and — as a fictional differentiator — both with medical training, giving them a particular eye for healthy movement. A "MORE INFO" button links to a coaches anchor. Do not add portrait photography; use two labelled placeholder boxes with the coaches' fictional names as captions.

## Section — Offers

Headline "OFFERS", subline "MORE TRAINING. MORE POSSIBILITIES." Below, three flip cards in a row on desktop, stacking on mobile. Each card has a front face with a title and a back face with a short paragraph and a "MORE INFO" button; hovering (or tapping / focusing) flips the card to reveal the back.

- Kickboxing Workshops — train together, power out together; workshops for school classes, companies and groups covering kickboxing basics or everyday self-defence, with location, duration, intensity and content tailored to the group.
- Training Camps — more time for technique and conditioning; several days of intensive training to refine combinations and footwork, for newcomers and long-time students alike.
- Personal Training — your training, your pace, your goals; one-to-one or pairs coaching with focus areas, exercises and intensity adapted to you, including returning after a break.

Card fronts use the two loud colours in rotation; backs are white with black text and a coloured button. The flip must be operable by keyboard focus as well as hover, and the back content must be reachable without a pointer.

## Footer

A dense, multi-column sitemap footer closes the page, grouped under the same four headings as the header (Training, Concept, About Us, Offers) plus a Contact column. The contact column lists the fictional club name "Ellingsen/Okafor Combat Club", a fictional address "14 Lantern Yard, Northgate", the email `hello@dawnbreak-club.example`, and a fictional phone number. A bottom row carries "Imprint" and "Privacy" links (both `.example` destinations) and a copyright line for the fictional club. Footer text is small, uppercase, wide-tracked, in the geometric sans, with colour-role sublines per column.

## Custom cursor

On devices with a fine pointer, the native cursor is replaced by a custom follower: a ring with a slowly rotating circular text label. Over interactive elements the ring contracts and the label's letter-spacing expands with a springy ease; over draggable or gallery areas the ring fades out and a "DRAG" label fades in. The follower never appears on touch devices, never blocks clicks (pointer-events none), and is disabled entirely under `prefers-reduced-motion`.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" — do not invent millisecond values for those rows.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load / scroll into view | Section containers | Fade in from transparent | 2000 ms | linear at effect level, ease per keyframe |
| Scroll | Motion-effects layers behind sections | Transform drift (parallax-style layer movement) | 1000 ms | cubic-bezier(0, 0.33, 0.07, 1.03) |
| Scroll into view | Body copy blocks | Opacity 0 to 1 | 900 ms | cubic-bezier(0.37, 0, 0.63, 1) |
| Scroll into view | Image-button cards | Pop: scale 0 to 1.1 at 42%, 0.9 at 70%, settle at 1, opacity in by 15% | 900 ms | cubic-bezier(0.25, 0.8, 0.35, 1) in, cubic-bezier(0.45, 0, 0.55, 1) settle |
| Scroll into view | Headlines and sublines (except hero and footer) | Liquid/clip reveal from a fully clipped state | not recorded | not recorded |
| Hover / expand | Header submenu items | Rise 8px and fade in | 280 ms | ease |
| Scroll | Header | Height shrinks from about 150px to about 86px, vertical padding collapses | 280 ms | ease |
| Hover | Header backdrop | Translucent black blur layer fades in | 500 ms | ease |
| Hover | Nav links | Background-size sweep with colour change | 300 ms background, 150 ms colour | ease |
| Continuous | Custom cursor ring label | Full rotation loop | 10000 ms | linear, infinite |
| Hover | Custom cursor label | Letter-spacing and transform expansion | 450 ms | cubic-bezier(0.16, 1.35, 0.3, 1) |
| Hover | Cursor ring / drag label swap | Opacity cross-fade | 180 ms | ease |
| Hover / focus / tap | Offer flip cards | Front-to-back flip transform | not recorded | not recorded |
| Open / close | Off-canvas mobile menu | Slide-in panel with submenu reveal | 280 ms submenu reveal; panel slide not recorded | ease |
| Hover | Buttons and links generally | Colour, border-colour and background transitions | 150–350 ms | ease |

Notes: a safety fallback forces all reveal-hidden elements visible after a delay if the reveal logic fails; replicate the guarantee (content must never stay hidden) without copying the mechanism. Loader, spinner and consent-related animation artifacts are excluded from this table and must not be built.

## Responsive

- Desktop (1440×900 reference): four nav groups split around a centred wordmark, three flip cards in a row, headline base size at full scale.
- Tablet (around 1024px and below): navigation collapses to the burger toggle and off-canvas panel; type scales to roughly 0.85 of desktop.
- Mobile (390×844 reference, breakpoints around 767px): single column throughout, flip cards stack, type scales to roughly 0.72 and then 0.61 at the smallest sizes, header shrinks earlier, custom cursor disabled, tap targets at least 44px.
- Both desktop and mobile rendered captures completed successfully for this specification, so behaviour above is stated for both viewports; intermediate widths between the named breakpoints were not separately verified.
- Long compound words in headlines may hyphenate rather than overflow; test the longest headline at 320px width.

## What does not exist

- No cookie or consent banner, no age gate, no newsletter pop-up, no chat widget.
- No online booking, payment, member login or class timetable grid — prices and times are linked pages, not built here.
- No photography, video background, map embed or social feed; all media is labelled placeholder boxes.
- No blog, news section, testimonials carousel or partner logo strip.
- No dark-mode toggle; the duotone poster palette is the only theme.
- No search function and no language switcher.

## Build

Build a single static page (semantic HTML, one stylesheet, one small script) with the sections in the order above. Implement reveals with an intersection observer: copy fades over 900 ms, image-buttons pop over 900 ms with the keyframe overshoot, headlines use a clip reveal whose timing you choose tastefully since it is not recorded. Implement the shrinking fixed header, hover submenus, off-canvas mobile menu with focus trap, flip cards operable by hover, tap and keyboard, and the custom cursor only for fine pointers. Use CSS custom properties for the five palette colours and the fluid type scale so the alternation of colour roles is a class change per section, not new values. All links point to in-page anchors or `.example` destinations; the contact email is `hello@dawnbreak-club.example`.

## Verify

- Header, hero, five editorial sections, offers and footer all render in order at 1440×900 and 390×844 with no horizontal scroll.
- Only the five palette hex values appear in the stylesheet; search the build output to confirm no sixth hex value exists.
- Motion timings match §8A: 2000 ms section fades, 1000 ms layer drift, 900 ms copy fade and button pop, 280 ms submenu and header shrink, 500 ms header backdrop, 10000 ms cursor rotation.
- With scripting disabled or reduced motion preferred, every headline, paragraph and button is fully visible and the native cursor is restored.
- Keyboard-only pass: nav submenus, off-canvas menu, flip-card backs and all buttons are reachable and operable, with a visible focus state.
- No real-world club names, people, addresses or phone numbers appear anywhere; every external link and email uses `.example`.
