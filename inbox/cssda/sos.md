---
title: Hydralume — Electrolyte Powders for Daily Hydration
sourceUrl: https://soshydration.com/
siteType: Food & Drink
author: agot
tags: electrolytes, hydration, dark-theme, neon-cyan, ecommerce
---
# Hydralume — Electrolyte Powders for Daily Hydration

## Role
You are a senior front-end engineer building a dark, neon, story-driven product homepage for a fictional electrolyte drink brand. One self-contained page: semantic HTML, one stylesheet, one script, no framework. Product photography, portraits, and pack shots are labelled placeholder boxes with flat fills from the palette; never hotlink real imagery or logos. The page sells one idea with comic-book energy: a small amount of sugar plus sodium absorbs faster than water alone, told through chapters, villains, and a glowing cyan hero product.

## Goal
Recreate a long scrolling narrative storefront: a fixed translucent header, a hero with a glowing product placeholder and an offer headline, a format picker runway, a science chapter sequence that activates as it scrolls through the viewport centre, a cast of three mascot villains and hero, a use-case rail, customer voices, a guarantee band, and a finale with a magnetic glowing buy button. Motion is the identity: 900ms expo-out reveals with 90ms stagger steps, pulsing rings, spinning dashed orbit rings, chapter crossfades at 500ms, and a cursor spotlight.

## Rules
- Everything is fictional: the brand is Hydralume, the mascots are Baron Neon, Captain Salt, and Ray the Raisin, reviewers are invented first names with invented towns.
- No currency symbols anywhere; write the offer as twenty percent off the first tub and describe shipping thresholds in words.
- Placeholder boxes carry visible labels such as "Hero tub placeholder, portrait 4 by 5".
- Use the exact measured timings and the single house easing curve; do not round values.
- prefers-reduced-motion: reduce disables pulse, orbit, scroll-dot, and spotlight animation, and reveals appear without translation.
- Focus outline: 2px solid #2de0ff, offset 3px.

# Replica Specification

## §1 Palette and type
Custom properties measured at the root:
- --void #030b14 page background, near-black blue. --ink #071929 raised surface. --ink-2 #0c2438 card surface. --panel #102a40 panel surface.
- --foam #eef8fc primary text. --mist rgba(238, 248, 252, 0.72) secondary text. --muted #9fb6c6 captions. --line rgba(255, 255, 255, 0.1) hairlines.
- --cyan #2de0ff primary neon accent. --cyan-2 #00c2e0 deeper cyan. Glow gradient stops #7af5e8 mid mint. --coral #ff5e3a villain accent.
- Flavour accents: --lemon #f0d45a, --mango #ff9a3c, --berry #b44dff, --coconut #e2d0b0, --watermelon #ff6288. Success green #52f6a4 appears in status and meter fills.
- Translucent cyan washes are the cyan at low alpha, used for rings, glows, and chip fills; white at 2 to 8 percent alpha fills glass panels.
Type: display headings in a geometric grotesk sans, weight 600, letter-spacing -0.035em, line height 1.08, sized clamp(2.2rem, 5vw, 3.6rem) for section displays and larger in the hero. Body text in a humanist sans, system fallback, 16px base. Kickers are 0.7rem, weight 700, letter-spacing 0.16em, uppercase, coloured #2de0ff, with a pulsing dot before the text. Small UI text runs 0.58rem to 0.9rem; card titles 1.05rem to 1.35rem. Header height 72px. Radius: cards 24px, buttons fully round pills, chips fully round. House easing: cubic-bezier(0.16, 1, 0.3, 1), an expo-out curve stored as one custom property and reused everywhere.

## §2 Fixed header and bag
The header is fixed, 72px tall, transparent at rest with a 1px transparent bottom border. On scroll it gains a translucent dark background, a visible hairline, and backdrop blur; the transition is background 350ms house easing, border-color 350ms, backdrop-filter 350ms, top 150ms linear. Left: the Hydralume wordmark. Centre or right: nav links (Shop, Science, Reviews, Learn) transitioning colour over 200ms, an Account link, and a bag button showing item count. The bag button transitions background 250ms and transform 250ms house easing, and plays a pop keyframe (scale to 1.06 at 40 percent) over 400ms house easing when an item is added. A cart drawer slides from the right over 350ms house easing above a dim overlay fading in over 300ms; inside, a free-shipping progress bar fill transitions width over 400ms house easing, and line items fade over 200ms. The drawer starts empty with the line "Empty. Do not be a raisin." and a checkout button. A cursor spotlight layer follows the pointer across the page, fading opacity over 400ms.

## §3 Hero
Full viewport height section on --void with radial cyan glows. Left column: kicker with pulsing dot reading "Rapid hydration science", H1 display headline "Your first tub, twenty percent off.", supporting paragraph, then a row with the extra-large glowing pill button "Buy now" (padding 1.15rem by 2.2rem, 0.85rem text, gradient 120deg from #2de0ff through #7af5e8 at 55 percent to #00c2e0, text #030b14, layered cyan shadow) and a ghost button "See the science" with an arrow. Underneath, three proof stats. Right column: the hero product placeholder, portrait 4 by 5, which enters with opacity 550ms and transform 700ms house easing, plus a floating callout card entering with the same pair of timings, and a background image layer whose object-position transitions over 450ms house easing as flavours change. A scroll cue at the bottom centre contains a dot animating translateY 0 to 12px while fading out, 1600ms ease-in-out infinite. The buy button is magnetic: it translates toward the cursor within a small radius and returns on leave, transform transition 300ms house easing, shadow transition 300ms.

## §4 Format runway
Headed "Pick your weapon." with a "Full range" arrow link. A horizontal runway of three format cards: Packets, Daily Tub (featured, taller, with a "most popular" chip), and Bulk / Subscribe. Each card holds a product placeholder, name, one-line use case, and a select button. Cards reveal with the standard 900ms reveal and stagger delays of 0ms, 90ms, and 180ms by index. Card hover transitions transform 450ms house easing, border-color 350ms, background 350ms, opacity 450ms. Behind the featured card, two dashed orbit rings rotate: outer ring stroke-dashoffset animation 18000ms linear infinite, inner ring 12000ms linear infinite in reverse. On narrow screens the runway becomes a swipeable scroller with snap points, a hint arrow animating a 3px diagonal nudge over 1100ms ease-in-out infinite, progress dots whose width and background transition over 300ms house easing, and a one-time peek animation translating the track -18px at 35 percent over 1800ms house easing with 600ms delay, playing once. Stage imagery inside cards transitions transform over 500ms house easing on selection.

## §5 Science chapters
A sticky visual panel on one side and a column of chapters on the other; each chapter is at least 70vh tall, vertically centred, resting at opacity 0.28 and translateY(20px). The chapter nearest the viewport centre becomes active at opacity 1 and translateY(0); both properties transition 500ms house easing. Chapter sequence: "Fast, Effective Hydration" with three fact rows (low sugar at three grams, added vitamins, rapid absorption); "The kryptonite." about neon sugar drinks; "Co-transport unlocked." explaining glucose plus sodium; "Four times the absorption." with a meter whose fill animates by script with no CSS transition. A transform photo in this zone scales with scroll through a 100ms linear transform transition, giving a scrubbed feel. A hydrate card stage image similarly follows pointer or scroll with transform and filter transitions of 120ms linear. On mobile, chapters lose the dimmed state: opacity 1, no translation, natural height.

## §6 The cast
"Two villains. One hero." introduces three character cards: Baron Neon (glowing syrup, sugar crash), Hydralume the hero (just right), and Captain Salt (seawater logic). Each card has a character placeholder portrait, a name, a short comic paragraph, and a verdict line. Cards use the power-card pattern: minimum width the smaller of 300px and 78vw, 1.25rem padding, 24px radius, --ink-2 background, 1px --line border, scroll-snap start; hover transitions border-color 300ms and transform 350ms house easing, lifting the card. A footnote states the mascots are storybook characters, not real brands.

## §7 Use-case rail
"Anytime you would rather not be a raisin." heads four tiles: Exercise, Travel, Daily, Recovery, each with a one-line joke caption and an image placeholder, followed by a "Your move." tile containing the glowing buy button. Tiles reveal with 900ms house easing and 90ms stagger steps. The rail scrolls horizontally with snap on small screens and grids on desktop.

## §8 Voices
"Former houseplants. Now heroes." with a status line and subheading, then review cards: one featured wide card and smaller entry cards, each with five star glyphs, a quote, a fictional first name, a flavour tag such as Daily Lemon, and a "Verified buyer" label. Cards reveal at 900ms with delays 0ms, 90ms, 180ms across the row. A review-widget spinner style exists in the stylesheet (800ms linear infinite rotation) but no spinner was observed rendered; include the style only if a reviews embed placeholder is added, labelled as such.

## §9 Guarantee and finale
The guarantee band centres its content with the standard reveal: headline "You think you are fine. That is the problem.", a risk-free promise paragraph, and three assurance chips (free shipping over a stated threshold, ships in one to two business days, thirty-day money-back guarantee). The finale repeats the offer: display headline "Do not be a raisin. Drink Hydralume.", the magnetic glowing buy button, and small print. A region-redirect panel pattern also exists: a centred card entering with opacity 0 and translateY(12px) scale(0.98) to rest over 450ms house easing, offering the other regional store with a full-width glowing button; show it only as a dismissible pattern, never blocking content. The footer holds link columns, a newsletter field, and legal small print; footer links transition colour over 200ms.

## §8A Motion Table
Source labels: CDP means rendered events captured in a real browser at 1920 by 1000 with staged scrolling, hover, and magnetic-button approach; CSS means stylesheet-measured; JS means script behaviour. House easing means cubic-bezier(0.16, 1, 0.3, 1).
1. Reveal on scroll. Trigger: element enters viewport via IntersectionObserver. Elements: headings, kickers, cards, voices, guarantee and finale content. From opacity 0, translateY(32px) to opacity 1, translateY(0). Duration 900ms both properties, delay equals index times 90ms (observed 0ms, 90ms, 180ms), easing house. Scroll behaviour: once, stays revealed. Library: IntersectionObserver plus CSS transitions; free alternative is the same vanilla pair. Reduced motion: no translation, opacity only or instant. Source: CDP (dozens of 900ms house-easing opacity and transform events with 0/90/180ms delays) and CSS.
2. Chapter activation. Trigger: chapter crosses viewport centre. From opacity 0.28, translateY(20px) to opacity 1, translateY(0), and back when leaving. Duration 500ms, easing house. Source: CDP (500ms events on active and inactive chapters) and CSS.
3. Hero product entrance. Trigger: page load. Opacity 550ms, transform 700ms, easing house, from slightly lowered and transparent. Source: CDP and CSS.
4. Hero callout entrance. Same timings as row 3 on the floating callout card. Source: CDP and CSS.
5. Hero image reframing. Trigger: flavour change. Property object-position, duration 450ms, easing house. Source: CDP and CSS.
6. Magnetic buy button. Trigger: pointer move near and over the button. Property transform toward cursor, returning on leave. Duration 300ms, easing house; box-shadow 300ms. Seven transform events were captured during one approach. Source: CDP and CSS and JS.
7. Button hover lift. All pill buttons: transform 300ms house easing, box-shadow 300ms. Source: CSS, corroborated by CDP on the glow variant.
8. Header scrolled state. Trigger: scroll past threshold. Background 350ms house, border-color 350ms, backdrop-filter 350ms, top 150ms linear. Source: CDP (350ms events on the scrolled header) and CSS.
9. Kicker pulse ring. Keyframes pulseRing: box-shadow ring expanding to 12px spread while fading to transparent by 70 percent. Duration 2000ms, easing ease-out declared, rendered linear in capture, infinite. Also on the callout eyebrow dot. Source: CDP and CSS; record both easings, rendered first.
10. Scroll cue dot. Keyframes scrollDot: translateY 0 to 12px, opacity 1 to 0. Duration 1600ms, ease-in-out declared, rendered linear, infinite. Source: CDP and CSS.
11. Orbit rings. Keyframes ringSpin: stroke-dashoffset to -100. Outer 18000ms linear infinite, inner 12000ms linear infinite reverse. Source: CDP (three events each) and CSS.
12. Power card hover. Border-color 300ms, transform 350ms house easing lift. Source: CDP and CSS.
13. Runway card hover and selection. Transform 450ms house, border-color 350ms, background 350ms, opacity 450ms house; stage image transform 500ms house. Source: CSS; reveal portion CDP-confirmed.
14. Runway peek. One-time track translation to -18px at 35 percent, duration 1800ms, delay 600ms, house easing, fill both, narrow screens only. Source: CSS.
15. Runway hint arrow. Diagonal nudge 3px with opacity 0.55 to 1, 1100ms ease-in-out infinite. Source: CSS.
16. Runway dots. Width and background 300ms house easing. Source: CSS.
17. Spotlight follow. Pointer-tracked radial glow, opacity fade 400ms. Source: CDP (opacity 400ms) and JS.
18. Scrubbed photo scale. Transform transition 100ms linear, updated per scroll frame. Source: CSS and JS.
19. Hydrate stage follow. Transform and filter 120ms linear. Source: CDP (120ms linear transform events) and CSS.
20. Cart drawer and overlay. Drawer transform 350ms house easing, overlay opacity 300ms, shipping bar width 400ms house, line item opacity 200ms house. Source: CDP (shipping bar width 400ms house) and CSS.
21. Bag pop. Keyframes pop scale 1.06 at 40 percent, 400ms house easing on add. Source: CSS.
22. Arrow link hover. Colour 200ms, gap 250ms house, arrow span transform 250ms house. Source: CSS.
23. Nav and footer link hover. Colour 200ms. Source: CSS.
24. Region panel entrance. Opacity and translateY(12px) scale(0.98) to rest, 450ms house easing. Source: CSS.
25. Filter chips, flavour swatches, accordion marker, tilt cards. Chips and swatches transition all over 200ms; accordion marker transform 200ms house; tilt cards transform 250ms house and opacity 250ms ease. These belong to shop and product patterns; include only where those components appear. Source: CSS.
Reduced-motion block: pulse, orbit, scroll cue, spotlight, region panel, and runway animations are set to none; chapters render fully opaque without translation on small screens regardless.

## Responsive
Breakpoints measured: 980px, 960px, 920px, 900px, 820px, 720px, 680px, 640px, 620px, 560px, plus a max-height 820px rule. Display headings shrink to clamp(2rem, 9vw, 2.7rem) with line height 1 on small screens. The science chapters stack with the visual first and lose dimming. The runway and cast rails become horizontal snap scrollers; the featured runway card keeps its chip. Header nav collapses to wordmark, account, and bag. Captured mobile pass at 390 by 844: H1 computed 32.76px, no horizontal overflow, page height about 9988px. Hero stacks with product placeholder below the copy and the buy button full width.

## What does not exist
No video or canvas element in the served homepage, no carousel autoplay, no modal newsletter popup observed, no dark-light toggle (the theme is always dark), no mega menu, no breadcrumb, and no loader in normal play. Stylesheet sections for quiz, journal, research, and device pages exist in the shared bundle but those components do not appear on the homepage; do not build them here.

## Build
One HTML file, one stylesheet with the root custom properties above, one script. Script duties: IntersectionObserver adding the revealed class with per-element stagger index, chapter centre detection, header scrolled class, magnetic button pointer tracking, spotlight pointer tracking, scrubbed photo scale, cart drawer open and close with the shipping bar, and the runway peek and dots on narrow screens. All pointer effects check prefers-reduced-motion and pointer fineness before binding. Placeholder boxes use role img with aria-labels.

## Verify
At 1920 by 1000 and 390 by 844: reveals run 900ms with 90ms stagger steps; chapters crossfade at 500ms through the centre; hero product settles by 700ms; magnetic button follows and returns over 300ms; orbit rings rotate at 18s and 12s in opposite directions; header gains blur and hairline over 350ms; drawer slides 350ms with the shipping bar at 400ms; H1 about 33px at 390px wide with no horizontal overflow; reduced motion stills every loop; no currency symbol, real brand, or real reviewer appears.

## Capture honesty
The standard load capture timed out at 60 seconds because of third-party trackers and embeds; the successful pass used domcontentloaded with tracker, review-widget, privacy-banner, and media requests blocked, then staged scrolling, pointer movement, and a magnetic-button approach. That pass recorded 103 animation events, all genuine page motion: reveals, chapters, hero entrances, magnetic transforms, header state, pulse and orbit loops, spotlight, and the shipping bar. No consent banner, loader, spinner, or skeleton events were counted; the review-widget spinner exists only as a stylesheet rule. Two loops rendered with linear easing in capture while the stylesheet declares ease-out and ease-in-out; both values are recorded with the rendered one first. Cart, region panel, runway peek, and shop-pattern timings are stylesheet-measured because those states were not triggered during capture. Mobile figures come from a 390 by 844 emulated pass in the same session.
