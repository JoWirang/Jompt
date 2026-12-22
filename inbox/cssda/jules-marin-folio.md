---
title: Jules Marin — Creative Developer Portfolio
sourceUrl: https://guillaumezhu.com
siteType: Portfolio
author: tole
tags: portfolio, webgl hero, scroll storytelling, dark cream, pinned sections
---

# Jules Marin — Creative Developer Portfolio

## Role

You are a front-end developer and motion designer rebuilding a single-page personal portfolio for a fictional creative developer who also works as an art director. Build it as a scroll-driven story, not a conventional CV page: a framed WebGL hero, a one-line manifesto, a pinned career narrative told in large sentences, a rotating toolkit wheel, an oversized project index, and a closing invitation with contact links. Match the measured palette, type scale, radii, and motion timings in this specification exactly; invent nothing where a value is marked not recorded.

## Goal

A visitor should understand within one screen that Jules Marin works at the intersection of design and code, then be pulled down a long, theatrical page (the reference page is very tall, roughly thirty-five viewport heights of pinned scroll) that proves it: first the journey from art direction into front-end development, then the tools for both halves of the practice, then five selected projects, and finally a direct invitation to collaborate. Every section alternates between a warm cream ground and a near-black ground, and a fixed header capsule plus a side scroll indicator stay present throughout, changing colour to stay legible on either ground.

## Rules

- All names, project titles, copy, and contact details in this specification are fictional. Use them exactly as written; do not substitute real brands, real people, or real product names anywhere.
- Contact links use `.example` addresses only, for example `hello@julesmarin.example` and `https://social.example/julesmarin`. Never link to a real profile.
- All imagery is labelled placeholder boxes: a grey or cream rectangle with a centred caption naming what belongs there, such as "Placeholder — WebGL hero canvas" or "Placeholder — project cover". Do not hotlink, generate, or embed real artwork, logos, or tool icons.
- No cookie banner, consent bar, newsletter popup, chat widget, or preloader replica beyond the brief loader fade described in the hero section.
- Colours: use only the seven measured hex values in §1. No additional hex values anywhere in the build.
- Type: describe and implement type by character only (see §1). Do not name or load any proprietary font.
- Motion: use only the durations and easings in §8A. Where a duration is marked not recorded, implement the movement without claiming a measured timing and keep it subtle.
- Respect `prefers-reduced-motion`: disable pinned scrub sequences and the rotating wheel, and present every section statically in reading order.
- The page must work with JavaScript disabled as a readable stacked document: hero headline, manifesto, journey sentences, toolkit lists, project list, and contact footer all present in DOM order.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Cream ground and light text on dark: `#f5e7df`
- Near-black ground and dark text on cream: `#1f1d1d`
- Mid grey for the header capsule tint and secondary marks: `#646464`
- White for capsule highlights and text on accent: `#ffffff`
- Coral accent, used sparingly for one project row and small highlights: `#ff6b4a`
- Soft peach accent for a second project row: `#f6c177`
- Violet accent for a third project row: `#9b7cff`

The page is essentially a two-colour design — cream `#f5e7df` against near-black `#1f1d1d` — with the three accents reserved for project rows and tiny highlights, and grey `#646464` plus white `#ffffff` serving the floating header capsule. Sections alternate grounds in this order: dark hero frame, cream manifesto, dark journey, dark toolkit, dark projects, dark closing section with a cream footer card inset inside it. Interface chrome (header text, scroll indicator) flips between cream and dark depending on which ground is beneath it.

Type character: two grotesque sans families. Display type is a tight, geometric-humanist grotesque with slightly condensed proportions, negative letter-spacing around -0.025em, and very large fluid sizes; body and interface type is a cleaner, neutral grotesque at regular and medium weights. Implement both with a system sans stack differentiated by weight, tracking, and size rather than by loading named fonts. Measured sizes to reproduce:

- Hero name / display: fluid, around `clamp(48px, 7vw, 120px)` for section titles, with the largest journey sentences reaching roughly `12vw` on desktop and `clamp(42px, 12vw, 60px)` on small screens.
- Section titles (Journey, Toolkit, Projects): `clamp(48px, 7vw, 120px)`, tight leading, display grotesque.
- Manifesto line: `clamp(28px, 3.25vw, 64px)`, single nowrap line on desktop that scrolls or wraps gracefully on narrow screens.
- Role line under the hero name: `clamp(14px, 1.25vw, 22px)`.
- Body copy: `clamp(15px, 1.1vw, 18px)`; small interface text 14px at medium weight; micro labels `clamp(13px, 3.9vw, 14px)`.
- Toolkit card titles and project row titles sit between the body size and the section-title size; project titles are oversized, roughly `min(clamp(50px, 7vw, 88px), 9svh)`.

Radii: large section blocks use a 40px radius where a cream card sits inside a dark section; cards use 15px; the header capsule and pills use a fully rounded 999px radius; project rows and toolkit cards sit between 18px and 24px. The hero frame inset is fluid, `clamp(8px, calc(2.5vw - 8px), 16px)`, so the dark hero reads as a rounded card floating inside the viewport edge.

Layout rhythm: a centred container with generous side padding (minimum 1rem, growing with viewport), full-viewport-height pinned stages for the journey sentences, toolkit, and projects, and long scroll distances so each pinned stage scrubs slowly rather than snapping.

## §2 Fixed header capsule and scroll indicator

A fixed header sits at the top of the viewport, above all sections. On the left, a wordmark reading "Jules Marin" in the display grotesque. In the centre or right, a pill-shaped capsule with a translucent tinted background (the capsule colour at roughly 20% opacity over a blur) containing the navigation links: Journey, Toolkit, Projects, Playground, Contact. Each link is small interface text with an underline that scales in from the left on hover (see §8A). A language switch showing "EN / FR" sits at the capsule's end or beside it, the inactive language at 45% opacity, the active one at full opacity; it is decorative in this replica and switches nothing. On the right, a Contact link styled as a text link with the same underline treatment.

The header hides while scrolling down and reappears on scroll up, and its text and capsule tint flip between cream-on-dark and dark-on-cream as sections pass beneath it. The exact hide/show timing is not recorded; implement it as a short transform slide and state no measured value.

A vertical scroll indicator is fixed to one side of the viewport: six short horizontal bars stacked vertically, one per section (hero, manifesto, journey, toolkit, projects, contact). The active section's bar is 48px wide, its immediate neighbours 28px, and the rest 12px; bars are 2px tall. As the visitor scrolls, the widths redistribute with the measured 450ms easing in §8A, and a progress fill scales inside the active bar. Hovering a bar reveals a small label naming the section, fading and sliding in over 250ms. Clicking a bar smooth-scrolls to that section. On narrow screens the indicator shrinks or hides; do not let it overlap body text.

## §3 Hero — framed WebGL stage

The first viewport is a dark, near-black `#1f1d1d` rounded frame inset from the viewport edges by the fluid inset in §1. Inside it, a full-bleed canvas placeholder labelled "Placeholder — WebGL hero canvas: abstract flowing forms in cream, coral, and violet on near-black" stands in for a real-time 3D scene. In the replica the placeholder may carry a slow, subtle CSS gradient drift, but no measured timing exists for the 3D scene itself, so any drift is presentational and must stop under reduced motion.

Over the canvas, lower-left or centred, the hero content: a visually hidden top-level heading for assistive technology, then the visible name "Jules Marin" in the largest display size, a role line "Creative Developer & Art Director", and one sentence: "I create experiences at the intersection of design and code." A scroll cue at the bottom of the frame invites the visitor downward. On load, a brief dark loader covers the frame and fades out once the canvas is ready; the fade duration is not recorded. Hero text enters with a staggered rise; scripted tween durations measured in the page's scripts cluster between 300ms and 1000ms with strong ease-out curves (see §8A), so keep the entrance inside that envelope without claiming a per-element measured value.

## §4 Manifesto — one cream line

A cream `#f5e7df` section with dark text containing a single oversized line, set nowrap on desktop at `clamp(28px, 3.25vw, 64px)`: "First art direction. Then front-end development. Today I bridge the two." The line is pinned or scrubbed horizontally as the visitor scrolls, so the sentence traverses the viewport; on narrow screens it wraps into stacked lines instead. The section's container carries the 40px block radius where it meets the dark sections around it, and as the section exits, its container settles back to the cream ground. Scrub distance and horizontal travel are not recorded; choose a travel that reveals the full sentence exactly once.

## §5 Journey — pinned sentences

A dark section titled "My journey" at section-title size. Below the title, a pinned stage holds a sequence of very large sentences, one visible at a time, cross-fading and rising as scroll progresses, flanked left and right by two visual placeholders labelled "Placeholder — journey visual, left" and "Placeholder — journey visual, right", with a canvas placeholder behind the centre column. The fictional sentence sequence:

1. "I started in art direction,"
2. "designing identities and campaigns."
3. "Then I fell for the browser,"
4. "and learned to build what I designed."
5. "Today I do both —"
6. "one person, two crafts, one conversation."

Some sentences occupy two lines; the "Today" sentence carries an outlined-text treatment (text stroke) that fills or thins on pointer proximity — a stroke-width transition of 250ms is measured (see §8A). Sentences are set around `12vw` on desktop, `clamp(42px, 12vw, 60px)` on small screens. The pin height is several viewport heights; exact scrub mapping is not recorded.

## §6 Toolkit — rotating wheel of cards

A dark section titled "Toolkit", with two subtitle states that swap as the stage scrubs: "Creative Front-end" and "Art Direction". The centrepiece is a large wheel or arc of tool cards that rotates as the visitor scrolls through the pinned stage, bringing each card upright in turn. Two wheels or two arcs exist, one per discipline, and the stage transitions between them midway.

Each card is a rounded rectangle (15px radius) with a placeholder icon box labelled with the tool's fictional category, for example "Placeholder — icon: scripting language". Use fictional tool names throughout, for example: front-end wheel — "Scripting", "3D in the browser", "Shaders", "Motion library", "Component framework A", "Component framework B", "Visual site builder", "Commerce platform"; art-direction wheel — "Interface design", "Photo editing", "Vector illustration", "Print layout", "Motion graphics", "Video editing", "Colour grading", "Type setting". Cards are roughly `min(clamp(140px, 48vw, 180px), 25svh)` wide on small screens and larger on desktop. Card entrances use a springy overshoot easing in the scripts (back/elastic family, see §8A); exact per-card timings are not recorded. Under reduced motion, present both wheels as two static grids with their subtitles as headings.

## §7 Projects — oversized index

A dark section titled "Projects", pinned, with the title held near the top of the viewport (around 19svh on small portrait screens, 8svh on short landscape screens) and a vertical list of five project rows below it (list top around 31svh on small portrait screens). Each row is a full-width link with an oversized title at roughly `min(clamp(50px, 7vw, 88px), 9svh)`, a small index number, and a category tag. Rows reveal or highlight one at a time as the stage scrubs; hovering a row shifts its title, shows a cover placeholder thumbnail labelled "Placeholder — project cover", and tints the row with its accent colour. The five fictional projects:

1. "Paper Lantern Atlas" — interactive story, coral `#ff6b4a` accent.
2. "Mirage Radio" — audio visualiser, peach `#f6c177` accent.
3. "Pulse Garden Festival" — event site, violet `#9b7cff` accent.
4. "Ornate Type Specimen" — typography playground, cream accent.
5. "Atelier Fern" — commerce storefront, grey `#646464` accent.

Each row links to a placeholder address such as `https://projects.example/paper-lantern-atlas`. A sixth row or a closing link reads "What's next? A detour through the Playground ↗" and links to `https://playground.example/`. Row hover transitions use the measured colour and opacity timings in §8A; the scrub reveal timing is not recorded.

## §8 Closing invitation and footer

A final dark section with a huge closing line at `clamp(48px, 7vw, 120px)`: "If our visions align, let's shape what's next together." Beneath it, a status line: "Open to joining a creative team — apprenticeship from November 2027." Then a cream footer card inset from the section edges by `max(8px, 1vw)`, with the 40px block radius, containing: a large "Contact" heading, navigation links (Journey, Toolkit, Projects, Playground, Contact), contact links (Email `hello@julesmarin.example`, and two social placeholders `https://social.example/julesmarin` and `https://code.example/julesmarin`), a "Legal notice" link to `https://legal.example/`, and a copyright line "© 2027 Jules Marin". Footer links use the same underline hover as the header. Page transitions between this page and sub-pages use a circular reveal with radii around `min(60vh, 42vw)` horizontally and `60vh` vertically; in this single-page replica, implement the reveal only as an optional enhancement on outbound placeholder links, with duration not recorded.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured stylesheet values, then script literals. Rendered capture on desktop recorded CSS transitions only — opacity, transform, width, colour, and background-colour — which matches the stylesheet exactly; the scripted scrub and tween motion (pinned stages, wheel rotation, sentence cross-fades) is driven by scroll position and tween libraries and did not surface as discrete rendered transition events, so its per-element timings are stated from script literals or marked not recorded. Loader, spinner, and consent animations: none observed, none included.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll (section change) | Scroll indicator bars | Width redistributes 12px / 28px / 48px | 450ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered + stylesheet |
| Scroll (progress) | Active indicator bar fill | ScaleX progress fill | not recorded (scroll-linked) | linear scrub | Stylesheet structure |
| Hover | Header / footer link underline | ScaleX 0 → 1 from left | 350ms | ease (rendered) | Rendered + stylesheet |
| Hover / state | Header link text | Colour flip cream ↔ dark | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered + stylesheet |
| Scroll (ground change) | Header capsule | Background tint change | 350ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered + stylesheet |
| Hover | Language switch inactive label | Opacity 0.45 → 1 | 250ms | ease (rendered) | Rendered + stylesheet |
| Hover | Scroll indicator label | Opacity + transform slide-in | 250ms | ease (rendered) | Rendered + stylesheet |
| Hover | Project row / toolkit card | Opacity change | 350ms | ease (rendered) | Rendered + stylesheet |
| Hover | Project row title | Colour change to accent | 250ms | ease (rendered) | Stylesheet |
| Pointer proximity | "Today" journey sentence | Text stroke width change | 250ms | ease (rendered) | Stylesheet |
| Press / small control | Compact transform control | Transform nudge | 200ms | ease-out | Rendered + stylesheet |
| Load | Hero loader overlay | Fade out when canvas ready | not recorded | not recorded | Structure only |
| Load | Hero name, role, sentence | Staggered rise and fade | 300–1000ms envelope | strong ease-out family | Script literals |
| Scroll (scrub) | Manifesto line | Horizontal traverse | not recorded (scroll-linked) | linear scrub | Structure only |
| Scroll (scrub) | Journey sentences | Cross-fade and rise, one at a time | not recorded (scroll-linked) | ease-in-out family in scripts | Script literals |
| Scroll (scrub) | Toolkit wheel | Rotation bringing cards upright; subtitle swap | not recorded (scroll-linked) | springy overshoot on card entrances | Script literals |
| Scroll (scrub) | Project rows | Sequential reveal / highlight | not recorded (scroll-linked) | strong ease-out family | Script literals |
| Scroll direction | Header | Hide on scroll down, show on scroll up | not recorded | not recorded | Structure only |
| Navigation | Page transition overlay | Circular reveal, radii min(60vh, 42vw) / 60vh | not recorded | not recorded | Stylesheet variables |

Script tween literals measured in the page's own scripts include durations of 80ms, 100ms, 120ms, 140ms, 180ms, 200ms, 300ms, 350ms, 400ms, 420ms, 500ms, 600ms, and 1000ms, with stagger steps around 20ms and one 180ms delay, and easing families equivalent to power2/power3 ease-out and ease-in-out, back-out overshoot, elastic-out, and sine-in-out. These are literal values in code, not per-element rendered measurements; use them as an envelope for entrances, never as a claim about a specific element. No CSS keyframe animations exist in the homepage stylesheet; all discrete motion is transitions plus scripted tweens. A `prefers-reduced-motion` media query exists in the stylesheet and must be honoured as described in the Rules.

## Responsive

Measured breakpoints in the homepage stylesheet: `width <= 600px` (the main small-screen breakpoint, including a portrait variant), `width <= 380px` (very narrow), `600px–1024px` portrait and `width <= 1024px` portrait (tablet portrait), `width >= 700px`, `width >= 1025px` (desktop), short-viewport variants at `height <= 500px` landscape and `height <= 1000px`, plus hover-capability queries (`hover: hover` with fine pointer versus `hover: none` with coarse pointer) and the reduced-motion query.

Behaviour by range:

- Desktop (1025px and up): full pinned stages, side scroll indicator, manifesto nowrap traverse, toolkit wheel, oversized project rows with hover thumbnails.
- Tablet portrait (600–1024px): pinned stages remain but type scales down via the fluid clamps; toolkit cards shrink toward the `25svh` cap; hover-only effects are replaced by the scrub highlight since coarse pointers have no hover. Tablet behaviour is breakpoint-inferred from the stylesheet, not separately rendered.
- Small screens (600px and down, portrait): journey sentences at `clamp(42px, 12vw, 60px)`, hero role at `clamp(38px, 11vw, 52px)` for the name block, projects title pinned near 19svh with the list from 31svh, toolkit cards `min(clamp(140px, 48vw, 180px), 25svh)`, manifesto wraps, header capsule condenses to wordmark plus Contact, scroll indicator shrinks or hides.
- Very narrow (380px and down): further type reduction via clamps; ensure the capsule never overflows and project titles wrap or shrink rather than clipping.
- Short landscape (height 500px and down): projects title rises to 8svh; pinned stages compress so titles and lists never collide.

Rendered capture covered both desktop (1440×900) and mobile (390×844) viewports; the mobile render confirmed the same transition set (350ms background and transform, 400ms colour, 250ms opacity) at small width, while tablet behaviour above remains breakpoint-inferred from the measured stylesheet rather than separately rendered.

## What does not exist

- No cookie banner, consent bar, or privacy popup anywhere in the build.
- No newsletter signup, chat widget, or social feed embed.
- No blog, news list, or article index; the five project rows and the playground link are the only outbound destinations.
- No pricing, services packages, client logo wall, testimonials, or statistics counters.
- No contact form; contact is email and social placeholder links only.
- No search, filtering, or sorting on the project list.
- No light/dark mode toggle; the cream/dark alternation is fixed by section.
- No real tool logos, real project artwork, or real photography; every visual is a labelled placeholder box.
- No autoplay audio or video.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) with sections in DOM order: header, scroll indicator nav, hero, manifesto, journey, toolkit, projects, closing section with footer card. Use CSS custom properties for the seven palette values, the 40px block radius, the 15px card radius, and the hero frame inset, mirroring §1. Implement pinned scrub stages with a scroll-driven approach: tall wrapper sections (several viewport heights each) with sticky inner stages, progress computed from scroll position, driving manifesto translation, sentence opacity/transform, wheel rotation, subtitle swap, and project row highlight. Implement the scroll indicator from an IntersectionObserver or scroll progress per section, animating bar widths with the measured 450ms cubic-bezier(0.22, 1, 0.36, 1). Header ground-flip: toggle a data attribute on the body as sections pass under the header, transitioning colour over 400ms and capsule background over 350ms with the same easing. Link underlines: pseudo-element scaleX over 350ms. Hero canvas: a labelled placeholder box; an optional subtle gradient drift is presentational only. Gate every scrub and entrance behind a reduced-motion check, and ensure the no-JavaScript document reads correctly top to bottom. All links point to `.example` addresses; the only real URL anywhere in the deliverable is none at all — placeholder links only.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the stylesheet, no others.
- Type audit: no proprietary font names or font downloads; display sizes match the fluid clamps in §1 at 1440px, 768px, and 390px widths.
- Motion audit: indicator width transition is 450ms cubic-bezier(0.22, 1, 0.36, 1); underlines 350ms; header colour 400ms; capsule background 350ms; language and indicator labels 250ms; compact control 200ms ease-out. No other discrete durations are claimed as measured.
- Scroll the full page: header flips legibly on cream and dark grounds, indicator active bar tracks the current section at 48px with 28px neighbours, manifesto sentence fully traverses, journey sentences appear one at a time, toolkit wheel rotates and swaps subtitles, project rows highlight in sequence, footer card is reachable.
- Resize through 1025px, 768px portrait, 600px, 390px, and 360px: no horizontal overflow, capsule fits, project titles do not clip, pinned titles do not collide with lists.
- Enable reduced motion: pinned scrubs and wheel rotation stop, all content visible statically.
- Disable JavaScript: the document reads in order with every heading, sentence, tool list, project, and contact link present.
- Search the build for real brand names, real domains, and non-`.example` links: none present. Search for cookie or consent UI: none present.
