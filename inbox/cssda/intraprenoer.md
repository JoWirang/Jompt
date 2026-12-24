---
title: Fernbrook — A Shape That Stays, Fourteen Years of Work Tried Out Loud
sourceUrl: https://intraprenoer.de/en/
siteType: Business & Services
author: agot
tags: legacy page, design system, spring motion, farewell letter, shape mascot
---

# Fernbrook — A Shape That Stays, Fourteen Years of Work Tried Out Loud

## Role

You are a senior front-end developer building one very long, playful legacy homepage for a fictional consultancy that is closing its independent chapter after fourteen years. You are fluent in semantic HTML, modern CSS custom properties, springy cubic-bezier timing, IntersectionObserver reveals, dialog elements, canvas confetti, and a small physics toy where shapes tumble and fall. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, client, price, or claim that the specification does not describe.

## Goal

Build one long scrolling page for Fernbrook, a fictional people-and-organisations consultancy founded by three friends straight out of university. The page is two things at once: a living design-system specimen (colour, type, shapes, a little round-headed mascot, motion rules, building blocks) and a farewell letter told in chapters from the founding year to the present, ending with a thank-you field that tips over and pours its little heads out. The mood is warm paper, five candy colours used sparingly, soft rounded type, and shapes that spring, rotate, and stretch. Everything interactive must answer a touch: chips toss themselves into view, folders spill photographs, a sleeping moon wakes up laughing, and buttons roll their letters.

All brand names, people, organisations, and copy in this specification are fictional placeholders invented for this build. Every photograph and video is a labelled placeholder box; do not hotlink, embed, or reproduce any real logo, screenshot, photograph, or artwork. No price appears anywhere on this page.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind. A physics engine may be hand-written in a few dozen lines for the falling shapes; do not load one.
- Fictional identity only. The consultancy is Fernbrook. The three fictional founders are Mara, Jonas, and Theo. The fictional partner consultancy it joins next year is Northgate People. The fictional book is "Work, Remixed". The fictional training programme is Pace School. Never write any real company, client, city, university, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image or video area is a labelled box with a dashed inner border and a short caption such as "Placeholder: workshop photograph". Video areas show a play triangle glyph and the caption "Placeholder: short film". Nothing autoplays with sound; nothing loads a media file.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and reduced-motion behaviour. Two rules govern everything: whatever moves, springs back; whatever changes colour or opacity, glides calmly.
- Accessibility is part of the design: visible focus rings in the iris colour, aria-expanded on every toggle, Escape closes every overlay and returns focus, a skip link, and a full prefers-reduced-motion treatment that shows final states immediately.
- The page must work with JavaScript disabled as a readable document: reveals start visible in the no-script state and are only hidden by a class the script adds before observing.

# Replica Specification

## §1 Palette and type

Paper and ink first, colour second. The five brand colours belong to the shapes and, once per page, to one whole colour field. Text on colour is always ink, never white. There is no pure black; ink is a soft dark brown.

- Paper background: #F8F6F3. Surface: #F0EDE9. Deeper surface: #E9E6E2. Hairline: #E2DDD7.
- Ink text: #24201D. Secondary text: #57514C. Tertiary text: #6F6760.
- Lemon: #FFDC4E with pale partner #FFF4C6. Coral: #FC5555 with pale partner #FFE2DE. Mandarin: #FFAB46 with pale partner #FFEBCF. Mint: #68E4AF with pale partner #D9F8EA. Iris: #7087FF with pale partner #E5E9FF.
- Every colour comes as a pair: the saturated tone for shapes and accents, the pale tone for fields. The pairs hold in light and dark mode alike.
- Book accent blue: #1B5493 on book paper #ECE8DE, used only inside the book block and book overlay.
- Focus ring and text selection use iris #7087FF, selection at 28 percent opacity.
- Translucent ink washes for buttons and chips: ink at 8, 13, and 20 percent opacity, so controls sit calmly on any ground, including inside colour fields and dark mode.
- Glass for the navigation pill and folder lids: paper at 62 percent opacity with a 10 percent ink hairline and backdrop blur.

Type is one rounded geometric sans throughout, system stack only, with a variable-font-style rounding axis simulated by weight and letter-spacing choices. Three weights: 800 for hero lines, 500 for headings and labels, 400 for body. Body text is 17px at line-height 1.55. Six named styles, shown as specimens in section 3:

- Hero: clamp(3.1rem, 8.6vw, 6rem), weight 800, line-height 0.92, letter-spacing -0.045em, square-cut and loud.
- Display: about 80px at desktop, weight 500, for sentences with posture.
- Heading: about 56px, weight 500.
- Subtitle: 20px, weight 500, tertiary grey; hierarchy by contrast, not size.
- Body: 20px in specimen contexts, weight 400.
- Small: 14px, weight 500, for captions and meta lines.

A handwritten cursive stack appears only inside quotation boxes, because quotes come straight from people's mouths. Corner radii: 12px small, 20px medium, 32px large, 48px extra large, and full pills for chips and buttons. Content column maximum 1900px with 16px side padding on phones and 40px from the small breakpoint up. Motion tokens: spring-fast 350ms cubic-bezier(0.42, 1.67, 0.21, 0.9); spring 500ms cubic-bezier(0.38, 1.21, 0.22, 1); spring-slow 650ms cubic-bezier(0.39, 1.29, 0.35, 0.98); effect-fast 150ms cubic-bezier(0.31, 0.94, 0.34, 1); effect 200ms cubic-bezier(0.34, 0.8, 0.34, 1); effect-slow 300ms cubic-bezier(0.34, 0.88, 0.34, 1); flip 700ms to 900ms cubic-bezier(0.65, 0, 0.35, 1).

Dark mode: a moon button in the navigation toggles a dark theme where paper becomes deep ink-brown, surfaces lift slightly, and the five colour pairs stay identical. The whole page recolours through transitioned custom properties over 700ms with cubic-bezier(0.34, 0.88, 0.34, 1). The moon dozes with closed eyes, blinks awake on hover, and on click laughs with an open mouth, hops once, bursts confetti shapes, then dozes again.

## §2 Navigation pill and hero

A floating pill navigation sits at the top, centred, glass background, 999px radius, 6px padding with 20px left padding, hairline border that only appears once the page scrolls. Left: the Fernbrook wordmark with a small round head whose two eyes blink every 5200ms after a 1300ms delay. Centre links, as small chips: Colour, Type, Shapes, Head, Motion, Field, Blocks, Experiments, Photos, Story, plus a "More" button opening a card menu with About, Four-Day Week, the book, Pace School, the game, Discarded, and Footer. Right: a language chip pair and the moon theme button, 40px round. On scroll the pill compacts: the wordmark shrinks to just the little head, padding tightens, and the head pops once with a 500ms overshoot, then dozes. The "More" menu cards fade and rise with an 18ms per-card stagger starting at 60ms, their icons rotating 450ms on cubic-bezier(0.3, 1.5, 0.5, 1). Below 860px the centre links collapse into the More menu only.

The hero is a two-column grid, 1.1fr to 0.9fr, gap clamp(24px, 4vw, 64px), vertical padding clamp(40px, 7vw, 96px) to clamp(56px, 8vw, 112px). Left: an eyebrow chip "2012 to 2026", the hero headline "A shape that stays." in the hero style, a paragraph explaining that this is the design system for the legacy page, built from shapes that spring, rotate, and stretch, with eyes that look at you, then meta lines "Draft version eleven" and a fictional date, and two buttons: "Our story" as the primary colour button and "Experiments" as the standard wash button. Right: one very large little head, a coloured shape with two eye holes, which follows the pointer with its gaze, blinks occasionally, squints when the cursor comes close, and changes shape when poked. Behind it, a few of the thirteen shapes float at low opacity. A scroll hint with a bobbing arrow sits under the fold.

## §3 Colour, type, shapes, and the little head

Colour section: heading "Five colours and a lot of calm." A short paragraph states the pairing rule. Four neutral swatch cards show Paper #F8F6F3, Mist #F0EDE9, Deep mist #E9E6E2, and Ink #24201D with names and roles. Below, five colour-pair rows, one per brand colour, each a saturated shape beside its pale field with the hex values printed. A note explains the moon in the top right and invites the visitor to wake it.

Type section: heading "One typeface, six styles." Six specimen rows, each labelled with style name, size, weight, and use, set in the style itself: a hero line "Thank you for fourteen years.", a display line, a heading line, a grey subtitle, a body paragraph about the founding, and a small caption. A range slider labelled "Roundness" morphs the specimen weight and letter-spacing live over 200ms, demonstrating the variable axis; the slider thumb widens on the spring-fast curve while dragged.

Shapes section: heading "Shapes instead of decoration." Thirteen shape tiles in a wrapping grid, each shape derived from a circle: circle, arch, leaf, pill, teardrop, clover, scallop, diamond, half-disc, ring segment, blob, tab, and round. Each tile is one brand colour on mist. Tapping a tile morphs it to the next shape over 900ms on the flip curve cubic-bezier(0.65, 0, 0.35, 1), with a small pop. Shapes frame photographs elsewhere on the page, carry colour, and become the little head.

Head section: heading "The little head." The logo was always a face: a round head with two eyes. A size ladder shows it from favicon-small to sculptural; under 24px it stays calm and does not look around, above that it winks, squints near the cursor, and stretches only as a short gesture. Two rule lists, "Yes, like this" and "Not like this": eyes are always holes with the ground showing through; one large head per view; faces only at the top of the page, in this section, in the footer, and small as bullets and round buttons; colour from the palette or ink; no mouth, no arms, no pupils; never permanently distorted; never instead of the wordmark while the page top is visible. A gestures row demonstrates five reactions on tap: blink, wink, squint, stretch, and breathe, each labelled, each replayable.

## §4 Motion rules and the colour field

Motion section: heading "Spring, rotate, stretch." Two rules in large type: what moves, springs back; what changes colour or opacity, glides. A reduced-motion note promises everything appears instantly for visitors who switched motion off. Three demo stages with replay buttons: "Tossed up: chip rows" shows two rows of filter chips (All, Time, Collaboration, Places, Network) thrown upward, rotating in the air, landing with a small overshoot; "Rising: headings and text" shows a heading then a paragraph rising with blur clearing and a slight offset; "Popping: shapes and cards" shows shape cards scaling in with a spring. Each demo replays on its button and also plays once when scrolled into view.

Colour field section: heading "Colour may also be a field." Once per page, one full-bleed section in a saturated brand colour, tone on tone: ground in the main colour, shapes in the pale partner, white, and one deeper tone, drifting at offset speeds while scrolling. Ink text throughout. A button "Flip them all" cycles the whole field to the next colour pair over 700ms on the flip curve, shapes counter-rotating. A primary button inside leads to the press-release overlay described in section 7. This is the only saturated full field on the page; everywhere else colour stays in shapes and chips.

## §5 Building blocks

Blocks section: heading "Building blocks." Few parts, all feeling like the shapes: buttons give slightly when pressed, cards soften on hover.

Buttons: five kinds, each with a job, each answering a press with a small shape burst. Primary: one per view, brand colour ground, ink text, letters rolling upward on hover with a 14ms per-letter stagger over 500ms on the spring curve. Standard: translucent ink wash, calm on any ground. Toggle: stays pressed, darkens, gains a check mark; filters work this way. Text link: for side matters in body text and footer. Round: icon only, always with a screen-reader label. Shared behaviour: a light layer on hover, a short give on press (scale 0.97), shape never changes, an iris focus ring for keyboard users, disabled state at reduced opacity with no motion.

Quote: handwritten text in a slightly tilted mist box, each line offset a few pixels, attribution in small type below: a fictional quote about trying new ways of working on themselves first, signed by the three founders.

Long text: the page stays short, depth on request. An accordion of three questions with short answers unfolding in place, several allowed open at once, chevron rotating, height animating on the spring curve. A reading-sheet card with eyebrow "Story, six minutes", a heading, a teaser, and a "Keep reading" button opening the sheet overlay: it arrives slightly tilted and settles straight for reading, a small shape wheel spinning behind it. On phones the sheet rises from the bottom leaving a strip of page visible. Body text inside the sheet is larger, line length at most 65 characters, subheadings every few paragraphs, quotes breaking the text, images full text width opening a lightbox. Escape, the round close button, or a click beside it closes the sheet.

Book block: the fictional book "Work, Remixed" may behave more technically: cover blue #1B5493, book paper #ECE8DE, a tighter grotesque feel, a track listing styled like a mixing desk (Sound, Jam session, Break, Festival, Mixing desk, Synthesizer, Remix, B-side with page numbers), and buttons "Order the book" and "Read a sample" opening the book overlay. Emoji note: at most one emoji per block, before a short label or as a reaction, never in headings. Timeline strip: horizontally scrollable, a wavy line that swings as it runs, years riding the wave, each year a chip that opens the matching story chapter.

## §6 Experiments, photographs, and folders

Experiments section, marked as the heart of the page: heading "What if we tried out work on ourselves first?" A wheel or carousel of experiment cards alternating with photograph placeholders in shape frames (arch, pill, leaf, round, tab). Each card: a year range, a title such as "Never in on Fridays", two sentences, and a small shape. Cards enter with filter blur clearing over 900ms on cubic-bezier(0.16, 1, 0.3, 1) as they scroll in; photographs share the same entrance. A filter chip row (All, Time, Collaboration, Places, Network) reorders the wheel with the tossed-chip entrance.

Photographs section: heading "Real moments." Only own photographs from fourteen years: workshops, celebrations, rooms; warm, close, happily imperfect; no stock, nothing generated, no filters. Two folder demos. Folder one: a frosted-glass lid; on hover the photographs peek out, on tap the lid opens and the pictures tumble out into a collage that sizes itself. Folder two, "Folder for pouring out": one click and everything spills from the opening at once, with confetti, no fanning out beforehand, like tipping a bag of sweets onto a table; caption "Office and workation, 2017 to 2022" and the line "Tap, and everything lands on the table." Photographs are labelled placeholders in shape frames throughout.

## §7 Farewell letter, discarded stage, and footer pour-out

Farewell section: heading "The story to scroll through." A letter in chapters, one per era, each chapter with a year label, a sticky heading on the left in golden-ratio proportion, and body text on the right that scrolls past. Opening: "Dear everyone who was part of it," signed by the three founders, with a handwritten signature treatment and a caret that blinks at 1050ms in steps. Chapters: the founding year as students with an office in a shared flat and the line "We are the new ones" on their business cards; the self-experiment years with the four-day week at full pay and a self-built studio; the award years advising large companies; the remote-work shock years; the four-day-week study years with three result cards (seventy-three percent continued; revenue and profit held steady; less stress and more sleep) and a report download button; the back-to-the-core years with the book and the training programme; and the final chapter, "Prototype. Now in series.", announcing that the consultancy becomes part of Northgate People next year while this site stays. Thank-you paragraphs follow, ending with the postscript "We are never in on Fridays." A "What is next" row shows three founder cards with a focus line each and contact links. Statistics count up when scrolled into view.

Discarded section: heading "Discarded: the stage." The first homepage head idea, kept as a museum piece: each announcement got its own stage appearance with a photograph, a timeline ran underneath, and the next item opened through a growing shape. A working miniature stage cycles three announcements with a progress bar, text entering over 1100ms on cubic-bezier(0.16, 1, 0.3, 1) with 120ms line stagger, the outgoing slide veiling over 500ms. A caption notes the date it was discarded and why.

Footer: heading "Thank you for fourteen colourful years." The last field shrinks slightly while scrolling, lifts, and tips to the right; at the bottom right it is open like a torn crisp packet, and the little heads roll there and fall out one by one under simple gravity, piling at the bottom edge, draggable with the pointer. Below: wordmark, years "2012 to 2026", legal notice, privacy, contact, and back-to-top links, plus the book line. Contact overlay and press-release overlay, book overlay, programme overlay, and a small game overlay ("Heads Up: fly through the city and collect our clients", a canvas placeholder with a play button and an end-game button) are all dialogs sharing the sheet entrance. The contact dialog shows a fictional email address written as hello@fernbrook.example inside a sentence so it never ends the line, and a note that general questions are welcome there. No real address, phone number, or registration detail appears anywhere.

## §8A Motion Table

Sources are labelled per row. "CDP rendered" means the animation was recorded running in a real browser engine during capture, with its rendered duration and delay. "CSS measured" means the timing was read from stylesheet declarations. "JS literal" means the value was read from script constants. Where the rendered record and the stylesheet disagree on easing, both are stated and the rendered duration and delay win; several looping CSS animations rendered with linear easing in capture while the stylesheet declares ease-in-out, and both facts are recorded. Every row uses plain CSS transitions, CSS keyframe animations, the Web Animations API, IntersectionObserver, or a canvas loop; no animation library is required. The free alternative column names what to use if a library is preferred anyway. Reduced-motion behaviour for every row is governed by the global rule at the end of this section unless a row says otherwise.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Scroll into view | Story headings and text, translate, opacity, filter | translateY 28px, opacity 0, blur 8px to rest | translate 1150ms, opacity 1000ms, filter 900ms; delay 0, 110, 220, or 330ms by sibling order | cubic-bezier(0.2, 0.8, 0.3, 1) for translate and opacity, ease for filter | IntersectionObserver, once, staggered by position | IntersectionObserver plus CSS transition; alternative: GSAP ScrollTrigger, which is free | CDP rendered, dozens of events |
| 2 | Scroll into view | Experiment cards and shape-framed photographs, filter | blur 10px and saturate 0.6 to clear | 900ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | IntersectionObserver, once | CSS transition; alternative: Motion One | CDP rendered, dozens of events |
| 3 | Scroll into view | Experiment reveal rows, translate | translateY 20px to 0 with overshoot | 620ms, delay 0ms | cubic-bezier(0.34, 1.38, 0.6, 1) | IntersectionObserver, once | CSS transition; alternative: Web Animations API | CDP rendered |
| 4 | Page load and scroll | Navigation pill, brand, veil | transparent to glass; wordmark to head-only; veil opacity 0 to 1 | 300ms background, padding, border; 450ms max-width; veil 350ms | cubic-bezier(0.34, 0.88, 0.34, 1) declared, ease rendered | Driven by scroll position past the hero | CSS transition | CDP rendered and CSS measured |
| 5 | Hover and press | Buttons, chips, icon buttons, transform and background | scale 1 to 1.03 hover, 0.97 press; wash deepens | transform 350ms, background 200ms | cubic-bezier(0.42, 1.67, 0.21, 0.9) spring-fast; cubic-bezier(0.34, 0.8, 0.34, 1) effect | Not scroll linked | CSS transition | CSS measured |
| 6 | Hover | Primary button letters, transform | letter roll translateY 0 to minus 100 percent, duplicate below | 500ms, stagger 14ms per letter | cubic-bezier(0.38, 1.21, 0.22, 1) spring | Not scroll linked | CSS transition with per-letter delay; alternative: GSAP | CSS measured |
| 7 | Continuous | Moon doze, head blink, scroll bob, sun sink | eyelid and bob cycles | moon 4500ms infinite; blink 5200ms infinite delay 1300ms; bob 1400ms infinite; sink 2600ms infinite | ease-in-out declared, linear rendered in capture | Pauses when tab hidden | CSS keyframes; alternative: Web Animations API | CDP rendered and CSS measured |
| 8 | Click moon | Theme flip plus confetti shapes, custom properties and transform | light palette to dark palette; about forty shapes burst and fall | palette 700ms; confetti 1100ms to 1500ms each, randomised | palette cubic-bezier(0.34, 0.88, 0.34, 1); confetti linear rendered | Not scroll linked | CSS transition on custom properties plus Web Animations API; alternative: canvas-confetti, which is free | CDP rendered, confetti burst recorded |
| 9 | Tap shape tile | Shape morph, border-radius and clip | one of thirteen shapes to the next | 900ms, delay 0ms | cubic-bezier(0.65, 0, 0.35, 1) flip | Not scroll linked | CSS transition; alternative: GSAP MorphSVG is paid, use border-radius morphing instead | CSS measured |
| 10 | Scroll into view | Chip rows tossed up, transform rotate | translateY 40px, rotate minus 8deg to rest with overshoot | 620ms, stagger about 60ms | cubic-bezier(0.34, 1.38, 0.6, 1) | IntersectionObserver, once, replayable in the demo | Web Animations API; alternative: GSAP | CDP rendered for the reveal, JS literal for stagger |
| 11 | Click flip button | Colour field, background-color and shape rotation | one colour pair to the next | 700ms field, 900ms card counter-rotation | cubic-bezier(0.65, 0, 0.35, 1) | Field shapes also drift at offset speeds while scrolling | CSS transition; alternative: none needed | CSS measured |
| 12 | Open overlay | Reading sheet and dialogs, transform and opacity; backdrop | translateY 24px, rotate minus 1.2deg, opacity 0 to straight and opaque; wheel spins in | sheet 700ms plus settle 1250ms; wheel 1000ms delay 120ms; backdrop 450ms | cubic-bezier(0.2, 1.15, 0.3, 1) and cubic-bezier(0.3, 1.25, 0.4, 1); wheel cubic-bezier(0.2, 1.35, 0.3, 1) | Page behind locks and blurs | CSS keyframes on dialog; alternative: Web Animations API | CSS measured |
| 13 | Close overlay | Sheet exit, transform and opacity | rest to translateY 16px, opacity 0 | sheet 340ms, backdrop 380ms, lightbox backdrop 280ms | cubic-bezier(0.4, 0, 1, 1) | Not scroll linked | CSS keyframes | CSS measured |
| 14 | Stage cycle | Discarded-stage slides, text lines and veil | lines rise and clear; outgoing slide veils | text 1100ms delay 420, 540, 640ms by line; veil 500ms | cubic-bezier(0.16, 1, 0.3, 1); veil ease | Auto-advances with progress bar, pauses on hover | CSS keyframes; alternative: GSAP timeline | CSS measured |
| 15 | Scroll into view | Letter signature heads hop; caret blink | two heads hop twice; caret steps | hop 620ms, delays 200 and 320ms, two iterations; caret 1050ms steps(1) infinite | cubic-bezier(0.3, 0, 0.4, 1) declared, linear rendered; steps for caret | IntersectionObserver, once | CSS keyframes | CDP rendered and CSS measured |
| 16 | Continuous | Decorative loops: finger wave, orbit spin, shine ring | gentle cycles | finger 6000ms with negative delays minus 400 to minus 3600ms; orbit 16000ms linear; shine 1600ms; ring 1500ms | ease-in-out declared, linear rendered | Pauses off-screen and when tab hidden | CSS keyframes | CDP rendered |
| 17 | Scroll | Footer pour-out, field transform and falling heads | field tips right; heads roll out and pile under gravity | scroll-linked tip; physics continuous | linear physics integration | Scroll-linked, then free physics with pointer drag | Hand-written canvas physics; alternative: Matter.js, which is free | JS literal pattern, canvas present in code |
| 18 | Hover | Folder lid and photographs peek | lid rotates open a crack, photos translate up | 500ms | cubic-bezier(0.38, 1.21, 0.22, 1) spring | Not scroll linked | CSS transition | CSS measured |
| 19 | Scroll into view | Statistic counters and segmented bars | count from zero; bar height grows | counters about 1400ms; bars 400ms | ease-out counters; cubic-bezier(0.16, 1, 0.3, 1) bars | IntersectionObserver, once | requestAnimationFrame counter; alternative: none needed | CDP rendered for bars, JS literal for counters |
| 20 | Menu toggle | More-menu cards, opacity, translate, icon rotate | hidden to shown, stagger 18ms from 60ms | opacity 200ms, translate 300ms, rotate 450ms | cubic-bezier(0.2, 1, 0.3, 1); rotate cubic-bezier(0.3, 1.5, 0.5, 1) | Not scroll linked | CSS transition | CSS measured |

Global reduced-motion rule: inside a prefers-reduced-motion reduce block, looping animations (rows 7, 15 caret, 16) are removed entirely, the moon and heads sit still with open eyes, reveals in rows 1 to 3 and 10 show final states immediately with no blur, no rise, and no toss, the theme flip in row 8 recolours instantly with no confetti, shape morphs and colour-field flips become instant swaps, sheets appear and disappear without tilt or settle, the stage shows its first slide statically, counters print final values, and the footer heads rest in a static pile. Transitions that remain drop to at most 200ms opacity-only. Nothing on the page may move continuously for a reduced-motion visitor.

Timing census behind the table, for the builder's intuition: the stylesheet's dominant durations are 350ms spring-fast for anything touched, 200ms effect for colour and opacity, 300ms effect-slow for surfaces, 500ms spring for gestures, and 700ms to 1150ms for scroll reveals and field flips. Overshoot curves with a control point above 1.2 are the signature; calm cubic-bezier(0.34, 0.8, 0.34, 1) is the counterpoint. Long durations belong only to ambient loops. If a new micro-interaction is needed, reach for 350ms spring-fast first and justify anything longer.

Honest capture caveats: this specification was assembled from fetched HTML, CSS, and JavaScript plus a headless browser capture with scripted scrolling, not from a live manual browsing session. Rendered durations and delays in CDP rows are measured; hover-only and overlay timings are stylesheet-measured because scripted capture does not hover or open dialogs. Mobile behaviour is partly read from media queries and partly from a 390px capture pass, where the hero headline measured 49.6px with no horizontal overflow. The physics pour-out and gaze-following are described from code structure; exact gravity constants are the builder's to tune to the feel described.

## Responsive

Breakpoints cluster at 1400, 899, 860, 800, 760, 700, 640, 560, and 520px. Above 1400px the column breathes toward its 1900px maximum. At 860px and below the navigation centre links fold into the More menu and the hero grid stacks, head below copy. At 760px chapter headings stop being sticky and sit above their text; the experiments wheel becomes a vertical stack. At 640px specimen rows stack label over sample, swatch cards go two per row, and the reading sheet becomes a bottom sheet. At 520px buttons go full width in the hero and folder collages go two columns. Hover-only behaviours (folder peek, squint, letter roll) are disabled under hover-none media and replaced by tap equivalents. The timeline strip scrolls horizontally at every width with snap points. Nothing may cause horizontal page overflow at 390px; shape tiles wrap, long words break, and the footer pile stays inside its field.

## What does not exist

- No pricing, packages, booking calendar, or checkout of any kind.
- No client logo wall, testimonial carousel, or case-study index; experiments and the letter carry the proof.
- No blog, newsletter form, search, or account area.
- No autoplay video with sound, no stock photography, no generated imagery; placeholders only.
- No second saturated colour field; the one field in section 4 is the only full-colour section.
- No mouth, arms, or pupils on the little head, ever, and no permanently distorted head.
- No real names, addresses, phone numbers, registration details, or external links that leave the page except inert placeholder anchors.

## Build

Build one HTML file. Structure: skip link, header pill navigation, main with hero, colour, type, shapes, head, motion, colour field, blocks, experiments, photographs, farewell letter, discarded stage, and footer pour-out, then dialog overlays for sheet, book, press release, programme, game, contact, and lightbox. Define the palette, radii, and motion tokens as custom properties on the root; theme flip transitions those properties. Draw the thirteen shapes and the little head as inline SVG or border-radius compositions; eyes are holes via mask or background-coloured ellipses. Implement reveals with one IntersectionObserver adding an in-class, stagger via inline delay custom property. Confetti and the footer pile share one small canvas helper; the pile uses simple gravity, floor collision, and pointer drag. The stage miniature is a timer with progress bar. Counters use requestAnimationFrame with ease-out. Keep all copy fictional and all media labelled placeholders. The file must open from disk with no network and no console errors.

## Verify

- Open the file offline: no network requests, no console errors, page readable with scripting disabled.
- Scroll the whole page: story text rises with blur clearing at 1150, 1000, and 900ms; experiment cards clear blur at 900ms; chip rows toss and land with overshoot.
- Wake the moon: palette flips over 700ms, confetti bursts once, moon laughs then dozes; flip back.
- Tap every shape tile: morphs over 900ms on the flip curve; poke the hero head: gaze follows, squint near cursor, shape changes.
- Open and close every overlay with mouse, keyboard, and Escape; focus returns to the opener; sheet settles from a tilt.
- Flip the colour field through all five pairs; confirm ink text stays readable on each.
- Check 390px width: no horizontal overflow, hero headline near 49.6px, sheet rises from the bottom.
- Enable reduced motion: no loops, no confetti, instant reveals, static head pile, counters final.
- Search the file for real-world names and currency symbols: none outside the source line in the header.
