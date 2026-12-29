---
title: Arcline — Featherweight Electric Sports Cars
sourceUrl: https://db-longbow.webflow.io
siteType: Landing Page
author: tole
tags: automotive, electric-vehicle, sports-car, landing-page, editorial
---

# Arcline — Featherweight Electric Sports Cars

## Role

You are a senior front-end engineer and motion designer rebuilding a single, cinematic marketing homepage for a fictional hand-built electric sports-car maker. Build one self-contained page with semantic HTML, one embedded stylesheet, and a small amount of vanilla JavaScript for the preloader, the full-screen menu, scroll reveals, marquees, hover image swaps, and a cursor follower label. Every brand name, model name, person, price, figure, address, and line of copy in this specification is invented for the rebuild. Do not fetch live data, do not call an API, and do not hot-link photography, video, logos, icons, or fonts from anywhere. Where the layout calls for a car photograph, a moving background film, a portrait, a press logo, or a social icon, draw a labelled placeholder box with CSS gradients and a short text label inside it, so the page reads correctly with no external assets at all. Any address shown in copy must use the reserved `.example` suffix, for example `hello@arcline.example` and `arcline.example/reserve`.

## Goal

Recreate the feeling of a sparse, confident, almost gallery-like car launch: a grey, photographic world held together by hairline rules, tiny mono labels, enormous condensed uppercase headlines, and elegant italic serif accents. The page should feel light in every sense — lots of air, very little chrome, no chunky cards, no bright calls to action. Persuasion comes from scale and restraint: a giant wordmark, two models offered for reservation, a numbered philosophy in three beats, a repeated slogan marquee, a press strip, three principles about removing weight, a team row, and a quiet footer with contact details. Movement is slow and deliberate: lines draw themselves, headlines slide up from behind masks, background imagery drifts at a different speed to the text, and marquees crawl continuously. Nothing bounces, nothing pops, and nothing is rounded except perhaps nothing at all — corners stay square.

## Rules

- One page only. Navigation links point to in-page anchors or to `.example` addresses; they do not need to resolve.
- No external assets of any kind: no web fonts, no images, no video files, no icon libraries, no scripts from a CDN. Use system font stacks chosen for character, described in section 1.
- Every photographic or moving area is a labelled placeholder box: a muted gradient field, a thin inner border, and a small mono label such as `PLACEHOLDER — CAR, THREE-QUARTER FRONT, STUDIO GREY` centred or set in a corner.
- Corners are square throughout. Separation is done with one-pixel hairlines at low opacity, never with shadows, borders around cards, or filled panels, except for the dark sections described below.
- Copy is fictional. Do not use real marque names, real model names, real people, real publications, or real prices anywhere.
- Respect `prefers-reduced-motion`: disable marquees, parallax, the cursor follower, and reveal transforms, and show all content in its final state.
- The page must remain fully readable with JavaScript disabled: the preloader must not trap the content, and reveal states must default to visible unless a script has confirmed it can animate them.
- Do not add a cookie banner, a consent dialog, a newsletter popup, a chat widget, a countdown, or any modal other than the full-screen menu described below. None of those exist on this page.

# Replica Specification

## §1 Palette and type

The palette is measured, restrained, and almost monochrome. Use exactly these four values and tints derived from them by opacity:

- Mid grey `#888c8f` — the base page background behind the hero and several light sections; photographic placeholders sit in this family.
- Near-black `#191919` — body text on light ground, dark section backgrounds slightly lifted from pure black, and footer ground.
- Pure black `#000000` — the darkest section backgrounds, the preloader ground, image overlays, and text on the palest fields.
- White `#ffffff` — headline text over imagery, hairlines at low opacity over dark ground, and the palest text.

Everything else is opacity: white at roughly five, ten, fifteen, twenty, forty, and sixty percent for hairlines, tags, and secondary text over dark ground; black at similar steps for rules and overlays over light ground. There is no accent colour. If a state needs emphasis, use full white against sixty-percent white, or a filled white tag with black text, never a hue.

Three type voices, all from system stacks:

1. Display: a tall, condensed, uppercase sans in the spirit of a grotesque poster face. Use a condensed system stack, weight 400 to 600, letter-spacing near zero, line-height between 0.9 and 1.0. This carries the wordmark, section headlines, model names, and marquee text. Sizes are fluid: the largest headlines use a clamp roughly from 4rem to 6rem and beyond for the hero wordmark, which should span most of the viewport width; secondary headlines clamp roughly from 1.5rem to 2.5rem.
2. Serif italic accent: an elegant old-style serif, used mainly in italic for single emphasised words inside headlines, for the slogan line, and for short lyrical paragraphs. Weight 300 to 500, sentence case, line-height around 1.2. The contrast between the shouting condensed sans and a quiet italic serif word inside the same line is the signature typographic move of the page; use it in almost every headline.
3. Mono label: a monospace stack at 0.688rem to 1rem, uppercase, letter-spacing slightly open, for tags, numbers such as `.01`, navigation labels, prices, footer details, and placeholder labels. Small mono text is the connective tissue of the whole layout.

Body copy is the serif or a neutral sans at about 0.875rem to 1rem, line-height 1.5, maximum measure around 34rem, in sixty-to-eighty-percent opacity white over dark ground or near-black over light ground.

## §2 Preloader

On first load, a full-viewport black overlay covers the page. In its centre sits a square outline divided by hairlines into a small grid of sub-squares, with the fictional wordmark `ARCLINE` set small inside one cell. A tiny mono tag reading `.loading` sits near the square, and thin vertical and horizontal lines extend from the square toward the viewport edges. The sequence is: lines draw in, the square assembles, the loading tag flickers or counts, then the whole overlay fades and lifts away to reveal the hero already in place, with the hero headline beginning its masked rise as the overlay clears. Keep the whole sequence under about two seconds, never block scrolling after it finishes, and remove the overlay from the accessibility tree once gone. With reduced motion or no JavaScript, skip it entirely. Exact preloader timing was not separately measured; see the motion table.

## §3 Header and full-screen menu

A fixed header, about 4rem tall, sits over everything with a transparent background. Left: the wordmark `ARCLINE` in condensed uppercase, preceded by a small square mark. Centre or right on desktop: mono navigation labels — `Models`, `Gallery`, `Team` — plus a small contact address, `hello@arcline.example`. The two model names appear as a sub-list under `Models` in the menu: `Vela — First Edition` and `Vela Coupé — Signature Edition`, each with its edition label in smaller mono type. A menu button made of two horizontal hairlines sits at one end of the header; on activation the lines rotate into a cross and a full-viewport menu panel opens beneath the header, dark ground, with the navigation set very large in condensed uppercase, each item revealing with a masked rise and a hairline under it, the model sub-items smaller beneath `Models`, and the contact address and social labels (`Instagram`, `LinkedIn`, `X`, `YouTube` as text only) along the bottom. Hovering a menu item shifts it slightly and brings its hairline to full opacity. Closing reverses the sequence. The header gains a faint dark blur backdrop once the page has scrolled past the hero, so labels stay legible over light sections.

## §4 Hero

The hero fills the viewport. Behind everything is a full-bleed placeholder for a slow moving film of the car: a grey gradient field labelled `PLACEHOLDER — MOVING FILM, CAR IN PROFILE, MIST`, darkened toward the bottom with a black overlay gradient, plus a very subtle grain or noise layer at low opacity over the whole hero. A grid of hairlines — verticals at the container edges and quarter points, horizontals near the top and bottom — is drawn over the image, with tiny square markers at some intersections, giving the feeling of a technical drawing laid over a photograph.

Composition, top to bottom: a small mono tag near the top, for example `.01 — Hand-built in England` (fictionalised copy: `Hand-built in the Cotswolds` is equally acceptable as invented copy, but keep it generic if preferred); then the enormous wordmark `ARCLINE` in condensed uppercase spanning the width, each letter or the whole word rising from behind a mask; then the headline in two lines mixing voices, for example `Be moved —` in italic serif followed by `AT THE SPEED OF LIGHTNESS` in condensed uppercase, set large but clearly subordinate to the wordmark. Beneath, a short paragraph in small type, maximum width about 30rem: invented copy along the lines of "Craftsmanship that never shouts, uniting driver, road and machine. Inspired by a rich history and engineered for what comes next, our two cars feature tactile cockpits that make time feel timeless." A scroll hint — a thin vertical line with a small mono label `Scroll` — sits at the bottom edge. As the user scrolls, the background placeholder drifts slower than the foreground and the headline block fades slightly, a gentle parallax.

## §5 The two models

Immediately after the hero, a section presenting the two cars as a pair of large tiles, side by side on desktop and stacked on mobile, separated only by hairlines. Each tile is mostly image: a tall placeholder labelled, for example, `PLACEHOLDER — VELA OPEN TOP, REAR THREE-QUARTER` and `PLACEHOLDER — VELA COUPÉ, FRONT THREE-QUARTER`. Over or beneath each image, in a header row: the model name in condensed uppercase at headline size (`VELA` and `VELA COUPÉ`), its edition in italic serif or small mono (`First Edition`, `Signature Edition`), a price line in mono (`£118,000 / Reservation`), and a text link `Reserve +` with a hairline underline that fills on hover. Hovering a tile scales its placeholder image very slightly, brightens it, and reveals a second placeholder state or an overlay label — the effect is a slow crossfade or zoom, never a jump. A cursor follower may appear over the tiles: a small mono label such as `View` trailing the pointer. Both tiles link to a reservation anchor on the same page. Keep all figures invented.

## §6 A new species is born — philosophy in three beats

A dark section, near-black ground. It opens with a huge two-line headline, `A NEW SPECIES` / `IS BORN`, condensed uppercase, with one word swapped to italic serif for contrast, and a small mono eyebrow such as `.philosophy`. Below, three numbered blocks in a row on desktop, stacked on mobile, each with a mono number (`.01`, `.02`, `.03`), a headline mixing condensed sans and italic serif, and a short paragraph. Invented copy along these lines:

- `.01` — `The "Celeritas Levitas" Philosophy`: "Our motto means speed in lightness, and it sits at the core of everything we do. Rather than chasing excessive power, we remove weight. The result is a car that answers instantly and revives the pure pleasure of the classic British sports car."
- `.02` — `Creating a New Class`: "Our open-top car weighs just 910 kilograms, close to half the mass of many modern electric sports cars. That single decision transforms the dynamics and allows a smaller, more efficient battery."
- `.03` — `The Soul of a Classic, the Heart of the Future`: "We are the spiritual successor to the lightweight legends of another era and their less-is-more principle, combining that heritage with electric technology in a car hand-built in Britain."

Each block is separated by a vertical hairline, reveals on scroll with a masked rise, and the numbers stay in mono at sixty-percent white. A wide placeholder image band may sit between the headline and the three blocks, labelled `PLACEHOLDER — CAR ON COASTAL ROAD, DAWN`.

## §7 Slogan marquee and featured-in strip

A full-width marquee band: the phrase `THE SPEED OF LIGHTNESS` repeated, in condensed uppercase at large size, scrolling horizontally in a continuous loop, with a small square or dot separator between repetitions. The band may run in the opposite direction to a second, smaller marquee of mono tags. Below or above it, a press strip: a mono label `.as featured in` followed by a row of invented publication names set as plain text wordmarks in mixed serif and sans styles — for example `The Motoring Journal`, `Velocity Quarterly`, `Grid & Grace`, `The Sunday Drive`, `Apex Review` — at forty-to-sixty-percent opacity, evenly spaced, wrapping on mobile. No real publication names and no logo images; text only. The marquee pauses on hover and is static under reduced motion.

## §8 The speed of lightness — three principles

A light or mid-grey section returning to the base background. A large headline broken across lines with mixed voices, for example `The` (italic serif) `SPEED` `Of` (italic serif) `LIGHTNESS`, with a short italic serif paragraph beside it: "Speed in lightness speaks not only of capability but of nimble agility and near-weightless poise, evoking the effortless thrill that defined Britain's most legendary sports cars." Then three principle blocks, numbered `.01` to `.03` in mono, each with a headline and paragraph, invented copy along these lines:

- `.01 Adding Lightness` — "The open secret to true speed. Not merely straight-line pace, but a principle that improves every movement and every interaction."
- `.02 Precision & Weight Elimination` — "Lightness shows in every nuance, every turn, every manoeuvre. Excess weight invites complexity, blunts agility and dulls the senses; removing it unlocks the car's potential."
- `.03 The Art of Lightweight Engineering` — "Speed, agility and safety are inseparable, shaped by the artistry of lightweight engineering — weight optimisation as an art form that sculpts character and performance."

Between or behind the blocks, placeholder imagery labelled for detail shots: `PLACEHOLDER — CARBON MONOCOQUE DETAIL`, `PLACEHOLDER — COCKPIT, ANALOGUE DIALS`, `PLACEHOLDER — WHEEL AND BRAKE DETAIL`. One block may be sticky while the others scroll past, or the image column may stick while text scrolls; either reading is acceptable if the rhythm stays calm. A second marquee in smaller type runs through this section repeating `Driving like it used to feel / An escape from the mediocre /` in italic serif mixed with condensed sans.

## §9 Vision statement

A dark, near-empty section built around one enormous statement, set across several lines with mixed voices: `A VISION BORN` / `OF SPIRIT` / `& FORGED` / `BY REASON`, the ampersand and one or two words in italic serif. Beneath it, two short lines of small text: "A steadfast commitment to delivering the antidote to autonomy." and "A passion anchored in the immutable truths of physics and first principles — a machine driven by pure spirit and timeless dedication." A full-bleed placeholder behind or below, labelled `PLACEHOLDER — CAR SILHOUETTE, NIGHT, SINGLE LIGHT SOURCE`, darkened heavily so the type carries the section. Lines reveal one by one on scroll, each rising from a mask.

## §10 Gallery

A gallery section anchored as `#gallery`: a masonry-like grid of placeholder tiles in varied aspect ratios — wide, tall, square — each labelled with a shot description such as `PLACEHOLDER — GALLERY, INTERIOR STITCHING`, `PLACEHOLDER — GALLERY, HEADLAMP DETAIL`, `PLACEHOLDER — GALLERY, CAR ON TRACK`, `PLACEHOLDER — GALLERY, WORKSHOP, HAND FINISHING`. Tiles are separated by hairlines or narrow gutters, images brighten slightly on hover, and a mono caption with an index number (`.01`, `.02`, …) sits under some tiles. At least eight tiles. No lightbox is required; if one is added it must be keyboard accessible and closable with Escape, but a plain grid fully satisfies the specification.

## §11 Team

A team section anchored as `#team`. A mono eyebrow `.team`, then three portrait placeholders in a row on desktop, stacked on mobile, each labelled `PLACEHOLDER — PORTRAIT, STUDIO, MONOCHROME`, with an invented name in condensed uppercase beneath — for example `Eleanor Vance`, `Marcus Hale`, `Priya Anand` — and a role in small mono, such as `Co-founder & Chief Engineer`, `Co-founder & Design Director`, `Co-founder & Operations`. No biographies, or at most one invented sentence each. Portraits are monochrome in spirit: grey gradients only.

## §12 Footer

A dark footer, near-black ground, hairline at the top. Top row: the wordmark `ARCLINE` very large in condensed uppercase, possibly repeated or cropped by the viewport edge, with a marquee of the wordmark running slowly behind or beneath it at low opacity. Middle columns in small mono and serif: navigation (`Main`, `Vela Coupé`, `Vela`, `Gallery`, `Team`), a `.contacts` block with an invented address such as `14 Foundry Lane, Clerkenwell, London EC1R 0AA, United Kingdom`, and invented addresses `hello@arcline.example` and `press@arcline.example`. Social labels as text links: `Instagram`, `LinkedIn`, `X`, `YouTube`. Bottom row in tiny mono at sixty-percent opacity: `© Copyright 2026 Arcline Motor Company Limited — Company number 00000000` (clearly fictional), plus text links `Climate Statement`, `Terms & Conditions`, `Privacy Policy`, all pointing to `.example` addresses or in-page anchors. The footer closes the page quietly; no newsletter form, no back-to-top button is required, though a small `Top ↑` mono link is acceptable.

## §8A Motion Table

Evidence priority was rendered capture first, then measured stylesheet values, then script literals. The timings below are measured CDP/WAAPI rows from desktop (1440 by 900) and mobile (390 by 844) captures; anything not observed in those captures is marked not recorded and must be implemented as a calm, slow ease chosen by the builder rather than treated as a recovered fact.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Section, dark background panel, and lined container on load / scroll | Opacity transition | 300ms | ease-in-out | CDP rendered, both viewports |
| Content block reveal on scroll into view | Opacity and mask-size transition | 1250ms | ease-in-out | CDP rendered, both viewports |
| Headline characters on reveal | Transform transition per character | 400ms | ease-in-out | CDP rendered, both viewports |
| Hover overlay on tiles / links | Opacity transition | 300ms | ease | CDP rendered, both viewports |
| Button and card video frame on hover | Border-radius corner transitions | 300ms | ease | CDP rendered, both viewports |
| Full-screen menu panel open | Height transition | 400ms | ease-in-out | CDP rendered, both viewports |
| Full-screen menu panel open | Opacity transition | 300ms | ease | CDP rendered, both viewports |
| Menu button lines on toggle | Transform into a cross | 350ms | ease-in-out | CDP rendered, both viewports |
| Navigation word roll (mobile) | Top and opacity transition | 300ms | ease-in-out | CDP rendered, mobile |
| Marquee bands, continuous | Infinite horizontal loop of repeated phrase | 9000ms, 15000ms, 30000ms, 50000ms, and 90000ms bands on desktop; 15000ms and 30000ms bands on mobile | linear, infinite | WAAPI rendered, both viewports |
| Preloader overlay on load | Hairline grid draws in, square assembles, overlay fades and lifts | not recorded | not recorded | Structure observed; timing not measured in capture |
| Hero background on scroll | Parallax drift slower than foreground, slight fade | not recorded | not recorded | Structure observed; timing not measured in capture |
| Cursor follower over tiles | Small mono label trails the pointer | not recorded | not recorded | Structure observed; timing not measured in capture |

General motion character: slow, linear or gently eased, transform and opacity only. No bounce, no elastic, no spring overshoot anywhere. Reveals should feel like a curtain lifting, not an object arriving.

## Responsive

Desktop (1440 by 900) and mobile (390 by 844) rendered captures were run for the motion evidence in section 8A; the composition above is reconstructed from the homepage markup and stylesheet structure, and exact breakpoints were not pixel-verified. Treat intermediate widths as the builder's judgement against the hierarchy described. At mobile width (around 390px): the header keeps the wordmark and menu button, navigation collapses into the full-screen menu; the hero wordmark scales down fluidly but still spans the width; model tiles stack, image first, then name, edition, price, and reserve link; the three philosophy blocks and three principles stack with hairlines between them instead of beside them; marquees keep running at smaller type; the press strip wraps to two or three names per row; gallery tiles go to one or two columns; team portraits stack; footer columns stack with the wordmark still oversized. Touch targets for menu, reserve links, and footer links must be at least 44px tall. Nothing may overflow horizontally; the marquee and the oversized footer wordmark are the two places overflow must be explicitly clipped.

## What does not exist

No cookie or consent banner, no popup, no newsletter capture, no chat widget, no search, no cart, no checkout, no configurator, no price calculator, no account or login, no blog, no news grid, no testimonial carousel, no specification table with performance figures beyond the invented weight and price lines above, no map, no form of any kind other than the reservation links, no lightbox requirement, no accent colour, no rounded cards, no drop shadows, and no real brand, model, person, publication, or address anywhere in the build.

## Build

Build a single self-contained HTML file: semantic landmarks (`header`, `main`, `section`, `footer`), one embedded stylesheet using CSS custom properties for the four palette values and their opacity steps, and one embedded script. The script handles, in order: preloader dismissal with a hard timeout fallback, menu open and close with focus management and Escape to close, IntersectionObserver-driven reveals that add a visible class once, marquee duplication for a seamless loop, gentle parallax on hero and section backgrounds using requestAnimationFrame, hover states that are pure CSS where possible, and the cursor follower on pointer-fine devices only. Placeholder boxes are a reusable class: gradient field in the grey family, thin inner border, mono label. Fluid type uses clamp throughout. All interactive elements are real links or buttons with visible focus styles — a white outline offset from the element on dark ground, black on light ground.

## Verify

Check the finished page at a desktop viewport around 1440 by 900 and a mobile viewport around 390 by 844. Confirm: the preloader clears and never traps content; the hero wordmark spans the width without horizontal scrolling; both model tiles show name, edition, invented price, and reserve link; the three philosophy blocks and three principles are numbered and legible; both marquees loop seamlessly and pause on hover; the press strip uses only invented names; the vision statement reveals line by line; the gallery has at least eight labelled placeholders; the team row shows three invented people; the footer shows only `.example` addresses and a fictional company line; keyboard navigation reaches every link and the menu opens, closes with Escape, and returns focus; with reduced motion enabled nothing moves and everything is visible; with JavaScript disabled all copy is present and readable. Finally, search the file to confirm no real marque, model, person, publication, or domain appears anywhere, and that every address ends in `.example`.
