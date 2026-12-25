---
title: Sorae — A Quiet House of Harmony
sourceUrl: https://izanami-official.com/
siteType: Health & Wellness
author: agot
tags: wellness, editorial, webgl, serif, dark
---

# Sorae — A Quiet House of Harmony

## Role

You are a senior creative developer building a single, self-contained marketing homepage for Sorae, a fictional house of slow living that works across three practices: a school for new parents, a craft atelier for objects and rooms, and private retreat ceremonies. You write semantic HTML, modern CSS and vanilla JavaScript in one file, with two optional libraries loaded from a public CDN: a tween engine (GSAP) and a smooth-scroll helper (Lenis). Every value in this specification is exact: colours are given as hex, sizes in px or vw, timings in ms with named easings. Where a motion value was measured in a rendered browser session it is labelled CDP rendered; where it was read from the stylesheet it is labelled CSS measured; where it was read from script constants it is labelled JS literal. Do not invent extra sections, do not add a shop, a blog, a booking form or a newsletter, and do not use any real brand, person, place, photograph or logo. All imagery is a labelled placeholder box.

## Goal

Recreate the feeling of a near-black, candle-lit editorial page that breathes. The page opens behind a full-screen loader that counts from zero to one hundred while the wordmark assembles character by character, then the header and a side rail fade in over a huge serif headline, "Remember who you are", layered over drifting cloud imagery and a WebGL canvas. Scrolling is smoothed and slow. Each section — philosophy, the three practices, company — reveals its lines of text with a long, soft rise, its images fade and un-ripple through a shader, and its call-to-action button draws its own underline. A full-screen navigation overlay opens over a second WebGL layer. The footer carries two studio addresses, two live clocks and a return-to-top link. The whole page should feel hushed, spacious and expensive, with motion that is long (700ms to 3000ms) and never bouncy.

## Rules

- One self-contained HTML file. No build step, no framework, no external images, no external fonts beyond system serif fallbacks named in section 1.
- Every image is a labelled placeholder box: a div with the exact aspect ratio stated, a flat fill from the palette, and a small centred caption naming what would sit there, for example "Placeholder — dawn mist over still water, 16:9".
- All copy is the fictional copy supplied in this specification, verbatim. Do not add prices, dates, phone numbers or street addresses beyond the fictional ones given.
- Contact links point to hello@sorae.example and the social link points to https://social.sorae.example/profile — always with a path or surrounding text after the domain, never as the final characters of a sentence.
- Motion must respect prefers-reduced-motion: every animation in the motion table lists its reduced-motion fallback, and those fallbacks are mandatory, not optional.
- The page must work with JavaScript disabled: content visible, loader absent, navigation reachable as a plain list.
- Keyboard focus must be visible on every link and button, with a 1px outline in the accent gold, offset by 4px.
- Never reproduce a real logo. The wordmark is plain letterspaced serif text: SORAE.

## Replica Specification

## §1 Palette and type

Palette, exactly five colours plus one translucent derivative:

- Ink black, page background: #0a0801
- Pure black, loader and overlay backdrop: #000000
- Bone white, primary text: #d9d7d4
- Pure white, rare highlights only: #ffffff
- Muted gold, accent for numerals, rules and focus: #caa100
- Bone white at twenty percent opacity, hairlines and ghost text: #d9d7d433

There is no other colour anywhere. Buttons are bone text on transparent ground with a 1px bone hairline; hover states fill with bone and switch text to ink black. The gold appears only in small numerals, the scroll indicator dot, focus outlines and the thin progress line in the loader.

Type is three serif voices over one sans fallback stack:

- Display serif for the hero headline and section titles: "Playfair Display", Georgia, serif. Weight 400, line-height 1.0, letter-spacing 0.
- Text serif for body copy and philosophy lines: "Shippori Mincho", "Hiragino Mincho ProN", Georgia, serif. Weight 400, line-height 1.9.
- Roman capitals serif for navigation, labels, numerals and the wordmark: "Cinzel", "Times New Roman", serif. Always uppercase, letter-spacing 0.18em.
- Sans fallback for tiny utility text only: "Helvetica Neue", Arial, sans-serif.

Fluid sizes, using clamp so type scales with the viewport and then stops:

- Hero headline: clamp(37.5px, 3.125vw, 56.25px) on desktop, rising to 7.4626865672vw on small screens, centred, one line where possible.
- Section title: clamp(22.5px, 1.875vw, 33.75px).
- Lead paragraph: clamp(15px, 1.25vw, 22.5px), line-height 1.9, max-width 34em.
- Body copy: clamp(12px, 1vw, 18px), line-height 1.9.
- Small label: clamp(13.5px, 1.125vw, 20.25px) for navigation links; utility microcopy 11px to 14px in the roman capitals face.
- Oversized ghost numerals behind practice rows: 2.9850746269vw, bone white at twenty percent.

Layout rhythm: the page is a single column with a 12.5vw left rail on desktop (grid-template-columns: 12.5vw 1fr) that holds the vertical wordmark and section index; content starts below a 12.75vw top offset in the hero. Section padding is 14vw vertical on desktop, 22vw on mobile. Hairlines are 1px in the translucent bone. Corners are square everywhere except two deliberate circles: the language dot and the navigation link dot, both aspect-ratio 1/1 with border-radius 50 percent.

## §2 Loader

A fixed, full-viewport layer in pure black #000000, z-index 90, above everything except the grid overlay. Centred in it: the wordmark SORAE in the roman capitals face at clamp(15px, 1.25vw, 22.5px), split into individual character spans, and beneath it a progress number in the same face at 11px to 14px, counting 0 to 100. A 1px gold progress line grows along the bottom edge. Behaviour, JS literal: the counter eases over 3000ms with expo.inOut; the character spans rise and fade over 1100ms with stagger 55ms and linear easing; the whole loader then fades and lifts away over 3000ms with cubic.inOut; the header fades in over 2000ms starting at delay 1000ms with cubic.out, and the side rail follows over 2000ms. The loader must never trap the page: if assets stall beyond 4000ms, dismiss it anyway. With reduced motion, show the final state immediately with no counting and no lift. With JavaScript disabled, the loader is not rendered at all.

## §3 Header and language switch

Fixed header, z-index 80, transparent, padding 32px on desktop and 20px on mobile. Left: the wordmark SORAE as a link home, roman capitals, 14px, letter-spacing 0.3em, with a visually hidden text label for screen readers. Right: a language switch with two links, EN and JP, each 11px roman capitals, separated by a 24px gap. Each language link contains a small circle, 6px diameter, aspect-ratio 1/1, border-radius 50 percent, background currentColor, opacity 0 by default, and a 1px underline that scales from 0 to full width. On hover or focus the circle fades to opacity 1 — this is the one transition confirmed in a rendered browser session: opacity, 400ms, linear, delay 0ms (CDP rendered) — and the underline draws over 700ms with quart.out after a 70ms delay (JS literal). The active language keeps its circle at opacity 1 permanently. Below the header on the right edge sits a menu button labelled "menu" in lowercase roman capitals; when the overlay is open the same button reads "close".

## §4 Full-screen navigation overlay

A fixed overlay, z-index 50, ink black #0a0801, hidden by default, containing a WebGL canvas layer at z-index 60 behind the link list (in the replica, a very dark placeholder panel with a soft radial glow in translucent bone is an acceptable stand-in for the shader, labelled as such in a code comment). The link list is left-aligned inside the 12.5vw rail offset: home, philosophy, projects, school, craft, retreat, company, contact, privacy policy. Each link is roman capitals at clamp(13.5px, 1.125vw, 20.25px) rising to a 24px to 30px display size for primary items, bone white, with a 6px gold circle that scales in on hover over 1400ms with expo.out (JS literal) and a hairline that draws beneath over 1400ms with expo.out after a 1200ms delay on first open (JS literal). Sub-links (school, craft, retreat) are indented 48px and smaller. At the foot of the overlay, two fictional studio blocks in 11px roman capitals: "Harbour studio — 4 Lantern Row, Harbour City" and "Old town studio — 18 Paper Street, Old Town". Opening the overlay: links rise line by line over 1400ms, stagger 70ms, expo.out (JS literal); closing fades the whole overlay over 400ms linear (JS literal). Escape closes it, focus is trapped inside while open, and body scroll is locked. Reduced motion: instant show and hide, no stagger.

## §5 Hero

Full viewport height, ink black, layered back to front: a WebGL canvas (placeholder panel acceptable, as in section 4), a large placeholder image of dawn mist (aspect ratio 16:9, covering the lower two thirds), two drifting cloud placeholder strips, then the headline. The cloud strips are the signature ambient motion, CSS measured: each strip is a flex row of two identical items, each item animating translateX from 100 percent to -100 percent (cloudMove01) and the paired item on the offset keyframe (cloudMove02), duration 100000ms, linear, infinite, the first item with delay -50000ms so the loop is seamless. Animation-play-state is paused until the strip enters the viewport, when a class switches it to running. Desktop cloud image width 233.75vw by 112.5vw for the upper strip and 168.75vw by 81.25vw for the lower; on mobile 139.8009950249vw by 67.4129353234vw and 193.7810945274vw by 93.2835820896vw. These oversized widths are intentional; overflow is hidden on the section. The headline "Remember who you are" sits centred at roughly 40 percent viewport height, display serif, bone white, split into lines that rise over 1400ms with stagger 70ms and expo.out once the loader lifts (JS literal). Beneath it, small roman capitals: "Sharing the quiet spirit of harmony". Bottom centre: a scroll cue, the word "scroll" in 11px roman capitals above a 1px vertical line 64px tall with a gold dot travelling down it over 2000ms, cubic.out, repeating. Reduced motion: clouds static, headline present without rise, scroll dot hidden.

## §6 Philosophy section

Section label "philosophy" in 11px roman capitals with a gold numeral 00 beside it, then the title "Sharing the quiet spirit of harmony" in display serif, then three placeholder images in an asymmetric row (ratios 3:4, 4:5, 3:4, middle one offset down by 8vw), then the lead copy in text serif: "Harmony is not something to be created. It is something to be remembered. Guided by an old idea of balance, Sorae opens a quiet path back to oneself — into harmony with who you are, and harmony with the world around you." Each line of the lead is wrapped in an overflow-hidden mask and rises from translateY 100 percent to 0 over 1400ms, stagger 70ms, expo.out, triggered when the section top crosses 80 percent of viewport height (JS literal). Images enter through the shader treatment described in section 9. A text button "View Philosophy" follows, styled as in section 10. Reduced motion: lines and images appear in final position with a 0ms transition.

## §7 Projects index and the three practices

An index header: label "projects", title "Designing the dimensions of life", lead copy: "Through three practices, Sorae designs harmony across life — how life is nurtured, how living is enriched, and how one returns to oneself." Then three full-width practice rows, each separated by a translucent hairline, each containing a gold numeral (01, 02, 03), a display-serif name, a one-line essence, a short paragraph, a placeholder image (ratio 4:3) and a text button.

- 01 School — "Nurturing the foundations of life." Paragraph: "Through the Morning School, more than twenty thousand families have been supported. A place where the wishes of both parent and child are gently met." Button: "View School".
- 02 Craft — "Awakening the senses through quiet aesthetics." Paragraph: "Beauty has always been a form of awareness. We carry this into objects and spaces of quiet refinement, rooted in the spirit of harmony." Button: "View Craft".
- 03 Retreat — "Returning to your essence." Paragraph: "Rooted in an old plant tradition, Sorae offers private ceremonies for a return to one's original senses and way of being, guided by the founder and unfolding across the world." Button: "View Retreat".

Row titles rise line by line over 1400ms, stagger 70ms, expo.out on entry (JS literal). Hovering a row image triggers the shader hover described in section 9. On mobile each row stacks: numeral, name, image, paragraph, button.

## §8 Company section

Label "company", the wordmark SORAE repeated large in roman capitals, title "Who we are", one wide placeholder image (ratio 21:9) with a drifting cloud strip across it — this strip uses the marquee pair, CSS measured: marquee01 at 90000ms with delay -45000ms and marquee02 at 90000ms with delay 0ms, both linear, infinite, paused until in view, then running. Body copy in text serif, two paragraphs: "No matter how the world changes, what truly enriches human life remains the same. Across our two studios and beyond, we nurture life through education, shape daily beauty through craft, and guide a return to oneself through healing." and "Across cultures and borders, we carry a way of being — ancient and quietly alive — where one's inner nature is free to unfold." Button: "View Company". A breadcrumb line under the section reads "Sorae — Philosophy" in 11px roman capitals, bone at sixty percent.

## §8A Motion Table

Trust order used here: CDP rendered values outrank CSS measured values, which outrank JS literal constants. One honest caveat belongs at the top: most motion on this page is driven by a tween engine writing styles on animation frames and by shader uniforms, neither of which emits browser animation events, so a rendered capture session confirms only the single CSS transition in row 1 directly; every other row is labelled with its true source and must be implemented to those constants, not treated as guesswork. Loader and progress artefacts are excluded from the count of genuine site motion. Rows marked untriggered were present in code but not exercised in the capture session.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover / focus on language link | Language circle, opacity | 0 → 1 | 400ms / 0ms / — | linear | Fixed header, unaffected by scroll | Pure CSS transition; no library needed | Instant opacity change | CDP rendered |
| 2 | Page load | Loader counter, number 0 → 100 | 0 → 100 | 3000ms / 0ms / — | expo.inOut | Scroll locked until loader lifts | GSAP; free alternative: requestAnimationFrame counter | Show 100 immediately | JS literal |
| 3 | Page load | Loader wordmark characters, translateY + opacity | 100 percent + 0 → 0 + 1 | 1100ms / 0ms / 55ms | linear | Scroll locked | GSAP; free alternative: CSS keyframes with per-character delay | Static wordmark | JS literal |
| 4 | Loader complete | Loader layer, opacity + translateY | 1 + 0 → 0 + -40px | 3000ms / 0ms / — | cubic.inOut | Unlocks smooth scroll | GSAP; free alternative: CSS transition on a class | Remove instantly | JS literal |
| 5 | Loader complete | Header, opacity | 0 → 1 | 2000ms / 1000ms / — | cubic.out | Fixed | GSAP; free alternative: CSS transition | Visible immediately | JS literal |
| 6 | Loader complete | Hero headline lines, translateY in mask | 100 percent → 0 | 1400ms / 0ms / 70ms | expo.out | At top of page | GSAP; free alternative: IntersectionObserver plus CSS transition | Lines in place | JS literal |
| 7 | Section enters viewport | Cloud strips, translateX | 100 percent → -100 percent | 100000ms / -50000ms and 0ms / — | linear, infinite, paused until in view | Play state toggled by intersection | Pure CSS keyframes; no library needed | Static clouds | CSS measured |
| 8 | Company section enters | Cloud marquee pair, translateX | 0 → -100 percent loop | 90000ms / -45000ms and 0ms / — | linear, infinite, paused until in view | Play state toggled by intersection | Pure CSS keyframes | Static strip | CSS measured |
| 9 | Section top crosses 80 percent viewport | Lead text lines, translateY in mask | 100 percent → 0 | 1400ms / 0ms / 70ms | expo.out | Once only, no reverse on scroll up | GSAP; free alternative: IntersectionObserver plus CSS transition | Lines in place | JS literal |
| 10 | Image enters viewport | Image shader alpha uniform | 0 → 1 | 1400ms / per-image delay / — | linear | Once only | GSAP plus WebGL; free alternative: opacity transition 1400ms linear | Image fully visible | JS literal |
| 11 | Image enters viewport | Image shader ripple strength | 0 → 1 then settles | 2000ms / per-image delay / — | cubic.out | Once only | GSAP plus WebGL; free alternative: scale 1.06 → 1 over 2000ms cubic-bezier(0.33, 1, 0.68, 1) | No ripple, no scale | JS literal |
| 12 | Image enters viewport | Image shader translate progress | 1 → 0 | 1000ms / per-image delay / — | cubic.out | Once only | GSAP plus WebGL; free alternative: translateY 24px → 0 over 1000ms | No offset | JS literal |
| 13 | Hover on image | Image shader hover progress | 0 → 1, reverses on leave | 700ms / 0ms / — | quart.out | Pointer only; disabled on touch | GSAP plus WebGL; free alternative: filter brightness 1 → 1.08 over 700ms | No change | JS literal |
| 14 | Button enters viewport | Button underline, scaleX | 0 → 1 | 700ms / first line 350ms, last line 450ms / — | quart.out | Once only | GSAP; free alternative: CSS transition triggered by a class | Underline present | JS literal |
| 15 | Button enters viewport | Button label characters, opacity | 0 → 1 | 700ms / 450ms / 10ms | linear | Once only | GSAP; free alternative: CSS keyframes | Label visible | JS literal |
| 16 | Menu open | Navigation links, translateY in mask | 100 percent → 0 | 1400ms / 0ms / 70ms | expo.out | Body scroll locked while open | GSAP; free alternative: CSS transition with nth-child delays | Links in place | JS literal |
| 17 | Menu open, first time | Navigation sub-link hairline, scaleX | 0 → 1 | 1400ms / 1200ms / — | expo.out | Overlay only | GSAP; free alternative: CSS transition | Hairline present | JS literal |
| 18 | Hover on navigation link | Gold circle, scale + opacity | 0 → 1 | 1400ms / 0ms / — | expo.out | Overlay only | GSAP; free alternative: CSS transition 1400ms | Instant circle | JS literal |
| 19 | Menu close | Navigation overlay, opacity | 1 → 0 | 400ms / 0ms / — | linear | Restores scroll | GSAP; free alternative: CSS transition | Instant hide | JS literal |
| 20 | Continuous | Smooth scroll easing | Native wheel delta → eased position | Frame-based lerp, no fixed duration | Exponential ease-out | Whole page; disabled on touch devices | Lenis; free alternative: CSS scroll-behavior smooth for anchors only | Native scroll | JS literal |
| 21 | Dialog open (untriggered) | Voice dialog and backdrop, opacity | 0 → 1 | 400ms / 0ms / — | default ease, allow-discrete | Fixed overlay | Pure CSS transition with starting-style; no library needed | Instant show | CSS measured |
| 22 | Page transition (untriggered) | Black transition veil, opacity | 0 → 1 → 0 | Not measured; implement 500ms each way | cubic.out | Fixed, pointer-events none | GSAP; free alternative: CSS transition | No veil | JS literal |

Easing equivalents for builders without the tween engine: quart.out is cubic-bezier(0.25, 1, 0.5, 1); cubic.out is cubic-bezier(0.33, 1, 0.68, 1); expo.out is cubic-bezier(0.16, 1, 0.3, 1); expo.inOut is cubic-bezier(0.87, 0, 0.13, 1); cubic.inOut is cubic-bezier(0.65, 0, 0.35, 1); circ.out is cubic-bezier(0, 0.55, 0.45, 1). One further JS literal worth honouring: a sticky-section image treatment tweens over 1400ms with circ.out, and a background fade progress tweens over 3000ms with quart.out; apply the first to the practice-row images if you implement sticky rows, and the second to the hero canvas fade.

## §9 Image and shader treatment

Images are not plain img elements in spirit: each sits in a plane whose shader fades alpha in over 1400ms linear, ripples over 2000ms cubic.out, settles its translate progress over 1000ms cubic.out, and answers hover with a 700ms quart.out distortion (all JS literal, rows 10 to 13). In the replica, placeholder boxes carry the same choreography with CSS transforms and opacity so the timing survives without WebGL; if you do implement WebGL, keep the uniform names semantic (alpha, ripple, translate, hover) and the exact durations. Placeholder fills alternate between a deep warm grey derived from ink black lightened toward bone, and translucent bone #d9d7d433, always with a centred caption in 11px roman capitals naming the intended image. No placeholder may contain a face, a logo or readable text beyond its caption.

## §10 Buttons and links

Text buttons are inline-flex, roman capitals 12px, letter-spacing 0.18em, bone white, padding 16px 0, with two hairlines: one above the label and one below, each 1px translucent bone, scaling in as in row 14, and the label characters fading in as in row 15. Hover fills the button ground with bone white over 500ms cubic.out (JS literal) and switches the label to ink black; focus shows the gold outline. Inline links in body copy are bone with a 1px underline offset 4px, gold on hover. Every button in this specification is a link to a fictional path such as /philosophy/ or /projects/school/ on the same origin; there are no forms.

## §11 Footer

Ink black, top hairline in translucent bone, padding 10vw vertical. Grid of three columns on desktop: left, the wordmark SORAE large in roman capitals with the line "Philosophy" beneath; centre, two link columns (home, philosophy, projects, company, contact) and (message us, social profile, privacy policy), the message link pointing to hello@sorae.example with text around it; right, the two fictional studio blocks from section 4. Bottom row: copyright line "© 2026 Sorae" in 11px roman capitals, then two live clocks labelled "Harbour City" and "Old Town" in HH : MM : SS format updating every second in monospace, then a "top" link that smooth-scrolls to the hero over the same eased scroll as row 20. The clocks are the only perpetually updating text; pause them when the tab is hidden.

## §12 Page-transition veil and dialog

A fixed pure-black veil at z-index 70, opacity 0, pointer-events none, covers the screen during internal navigation (row 22, untriggered in capture; implement 500ms cubic.out each way). A voice dialog element exists in the design system: fixed, inset 0, ink black ground, bone text, opacity 0, transitioning all properties over 400ms with allow-discrete so it can animate from display none, backdrop likewise 400ms (CSS measured, row 21, untriggered). Include the dialog markup with a short fictional message and a close button, wired to a "listen" link in the philosophy section, so the state is reachable and testable.

## Responsive

Two breakpoints govern everything: min-width 768px for desktop layout, max-width 767px for mobile, with hover-only rules additionally gated behind any-hover hover so touch devices never get stuck hover states. Desktop: 12.5vw left rail, hero top offset 12.75vw, section padding 14vw, practice rows in two columns (text left, image right, alternating), footer three columns, navigation links at display size. Mobile: rail collapses, content padding 6vw sides, hero headline 7.4626865672vw, cloud strips use the mobile widths from section 5, philosophy images stack with the middle offset removed, practice rows stack, footer becomes one column with clocks above the top link, header padding 20px, menu button remains top right. At 390px wide there must be no horizontal overflow despite the oversized cloud strips; the strips live inside overflow-hidden sections. Touch scrolling is native; the smooth-scroll helper is disabled on coarse pointers. Tap targets are at least 44px tall.

## What does not exist

There is no shop, cart, checkout, price, currency amount, booking calendar, contact form, newsletter field, search box, account system, comment thread, testimonial carousel, logo wall, statistics counter band, FAQ accordion, cookie banner, chat widget, video element, audio player, map embed or social feed. There are no photographs of people, no real addresses, no telephone numbers and no external links other than the two fictional example-domain links named in the rules. If a component is not described in this specification, do not build it.

## Build

Build in this order. First, the static skeleton: header, hero, philosophy, projects index with three practice rows, company, footer, navigation overlay and dialog, all copy verbatim, all images as labelled placeholder boxes with the stated ratios. Second, the palette and type system from section 1 as CSS custom properties, then the responsive rules. Third, the CSS-only motion: language circle transition (row 1), cloud keyframes with paused-until-in-view play state (rows 7 and 8), dialog transition (row 21). Fourth, the scripted motion with GSAP and Lenis from a CDN, or the free alternatives listed per row: loader sequence, line-mask reveals, image choreography, button drawing, overlay choreography, smooth scroll. Fifth, accessibility passes: focus outlines, escape-to-close, focus trap, visually hidden labels, reduced-motion fallbacks for every row, no-JavaScript fallback. Keep the whole thing in one file; comment each motion block with its table row number.

## Verify

Check each item in a real browser at 1920 by 1000 and at 390 by 844. One: loader counts to one hundred, wordmark characters stagger at 55ms, header appears after the loader lifts, and blocking assets still dismisses the loader by 4000ms. Two: hovering a language link fades its circle in over exactly 400ms linear. Three: cloud strips are paused off-screen and drift seamlessly at 100000ms per loop in view, with no visible seam and no horizontal scrollbar. Four: every lead paragraph rises line by line at 1400ms with 70ms stagger, once only. Five: practice-row images fade, ripple and settle on entry and answer hover in 700ms. Six: menu overlay opens with staggered links, traps focus, closes on escape in 400ms, and locks body scroll while open. Seven: footer clocks tick every second and the top link returns smoothly. Eight: with prefers-reduced-motion emulated, nothing translates, scales or drifts; all content is simply present. Nine: with JavaScript disabled, all copy and navigation are reachable and no loader blocks the page. Ten: search the file for any real brand name, real place name, currency symbol or non-example external link; there must be none.
