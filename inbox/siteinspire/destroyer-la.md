---
title: Saffronwick Canteen
sourceUrl: https://destroyer.la/
siteType: Food & Drink
author: agot
tags: cafe, menu, monospace, dark, playful
---
# Saffronwick Canteen

## Role

You are a front-end developer recreating a single-page cafe website as a faithful design study. Build the layout, typography, and motion described below with entirely fictional branding and copy. Every name, dish, place, and contact detail in this specification is invented; keep it that way and do not substitute any real business identity.

## Goal

Produce one long, dark, monospace page for a small daytime canteen. The page opens with a full-viewport typographic landing built from repeated letter rows, then a dated daily menu of seventeen dishes, then an information block with opening hours drawn as clock rings, a location marker, and contact lines, and finally a footer containing a small keyboard game. The whole experience should feel like a printed menu crossed with a terminal readout: white type on near-black, hairline rules, dotted leaders, and motion that is mechanical, stepped, and letter-based rather than soft or photographic.

## Rules

- One page only, with in-page anchor navigation to the menu, information, and journal sections.
- All copy is fictional. Dish names, ingredients, hours, and the address are invented examples; prices are written in words if shown at all, and no currency symbols or codes appear anywhere.
- Contact details use an example domain, for example hello@saffronwick.example, and that address must never end a sentence. No telephone numbers.
- Media are labelled placeholders: a pale rectangle with a caption such as "placeholder image: plated grains, overhead" replaces every photograph. No real photography, logos, or brand marks.
- Motion values below are labelled by source. CDP rendered values outrank CSS measured values, which outrank JS literal values. Where a state could not be triggered during capture, the specification says so honestly instead of inventing a value.
- Honour prefers-reduced-motion by disabling the looping pulses, the letter-row drift, and the game prompt blink, and by showing all menu rows at full opacity immediately.
- Keep the page usable with JavaScript disabled: menu, hours, and contact lines are plain HTML text, never canvas-only.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome. Background near-black #232323, body text white #ffffff, link blue #1bb3e9 with a darker hover blue #0e6e90, pale blue glow #b4dff1 used for the map marker shadow and dotted leaders, mid greys #777777, #999999, and #333333 for secondary rules and disabled states, light panel grey #f0f2f4, hairline grey #dddddd, and one warm accent, soft red #f6635e, reserved for a single alert or sold-out marker. A faint repeating background pattern sits over the near-black field at very low contrast; reproduce it with a subtle CSS gradient grid rather than an image file.

Type is a monospace grotesque throughout, regular and bold weights only. Use a freely available monospace stack such as "IBM Plex Mono", "Space Mono", monospace as the free alternative to the measured face. Menu ingredient lines are 13px with 1px letter-spacing and 1.7 line-height. Information copy is 13px, 1px letter-spacing, 1.0 line-height, with 15px between lines. Letter-row glyphs in the landing and footer star are 14px with 6px bottom margin and line-height 1. Navigation letters are spaced single characters, uppercase, widely tracked. Headings are not large display type; hierarchy comes from letter-spacing, repetition, and rules, not from size jumps. Body copy never exceeds about 15px except the clock numerals and date wheels.

## §2 Landing letter field

The first viewport is a full-height landing section, position relative, width and height 100 percent. Centred in it is a stacked wordmark built from nine letter rows, one row per letter of the fictional name, each row repeating its letter across the width. Rows are floated, clear both, and each row height is a percentage of the stack so the letters form a tapering column: roughly 19.13, 17.24, 15.34, 13.45, 11.55, 9.66, 7.76, 5.87, and 5.83 percent from first to last row, with a minimum row height of 16px. Only some letters in each row are visible at full opacity; the rest are dimmed, and which letters light up is seeded by the current date, so the pattern changes daily but is stable within a day. Implement the seed with a tiny deterministic random generator keyed on month, day, and year.

Above the landing, a fixed navigation bar carries three spaced-letter links, MENU, INFO, and JOURNAL, each letter separated by spaces, duplicated in a mobile navigation variant. Below the wordmark sits a scroll-down indicator: four stacked circles, each full width of a narrow column, border-radius 100px, opacity starting at 0, 10px bottom margin, line-height 0. The circles pulse in sequence to invite scrolling; exact timing is in the motion table.

## §3 Daily menu

The menu section begins with a fixed date module pinned at the vertical centre of the viewport while the menu scrolls past: a 10px wide, 466px tall container at left 50 percent, top 50 percent, translated up by half its height, z-index 100. Inside it, a month wheel, a day wheel, two dot dividers, and a year readout rotate or fade in when the menu first enters. The wheels show neighbouring values above and below the active value, dimmed, like a combination lock. The active day is bold white; adjacent days step down in opacity.

The menu itself is seventeen items in a three-column grid on desktop, each column about one third of a container capped near 48.75rem at widths up to 1280px and 30.75rem up to 930px. Each item has 60px top margin. A bold item title line is followed by ingredient lines, each ingredient an inline-block floated left, clear both, 13px, 1px letter-spacing, 1.7 line-height, 6px bottom margin, with a transition on margin-left of 500ms ease so hovering an ingredient nudges it sideways. Dotted leader fills run from dish names toward the right edge. A legend explains two small codes used beside dishes, for example a marker for dishes served all day and a marker for dishes containing nuts; the legend lines fade between opacity 1 and 0.4 on a timer. Two placeholder images, one above and one below the menu grid, are labelled as overhead food photography placeholders. Dish copy is fictional and ingredient-led, for example "soaked oats in date and almond milk, red currant, vanilla, toasted seeds, strained yogurt" and "seeded rye, house cultured butter, seasonal jam". Write seventeen such lines, breakfast-leaning, no prices.

## §4 Information and clock

The information section pairs opening hours with location. Hours are drawn as three concentric clock rings for seconds, minutes, and hours, built with SVG masks and dotted circles, plus a ring of hour numerals. On entering the section, each ring rotates from zero to the current time over 1800ms, then keeps rotating in real time: the seconds ring completes 360 degrees in 60000ms repeating, the minutes ring in 3600000ms, and the hours ring in 43200000ms, all linear. Dotted-line and numeral-circle objects tween alongside the intro. Beside the clock, plain lines state the fictional hours, for example "monday through thursday, eight in the morning to three in the afternoon" and "friday through sunday, eight in the morning to four in the afternoon", followed by a short note that a small percentage added to each bill supports staff health coverage and can be removed on request, written without any currency notation.

The location block shows a circular map graphic: a ring with a 1px border of white at 20 percent opacity, border-radius 1000px, and a centred 12px white marker dot offset by negative 6px margins, with a soft pale blue shadow, 0 0 3px #b4dff1. The marker pulses continuously; this is the one animation confirmed in rendered capture, detailed in the motion table. Under it, fictional address lines, the example-domain email written mid-sentence, a "no reservations required" line, and arrow glyphs pointing left and right close the block.

## §5 Journal strip

A journal section follows, mostly a row of placeholder image tiles with short fictional captions and dates, plus a slider with previous and next arrows positioned outside the content column, offset by negative 70px on medium screens. The slider arrows are simple chevrons. Because the strip content is placeholder material, keep captions generic, for example "notebook entry: preserving citrus" with a month and year. No external feeds, no social embeds, and no live data are required; the original behaviour of pulling a photo feed is replaced by static labelled placeholders.

## §6 Footer star and game

The footer repeats the letter-row motif as a star: thirty-six copies of the wordmark stack are rotated in 10 degree increments around a centre, each translated up 80px, forming a circular burst of letters. Only the middle copy is fully opaque; the rest are dim. On scroll into view, a star-burst timeline fades the copies in nine steps at 50ms intervals, each step 300ms with a Power2 ease-out, so the burst assembles from the centre outward.

Below the star, a row of roman-style letters 49px tall contains a small ship glyph, 63px wide, centred with a negative 31px left margin. A score readout sits left, bold monospace, letter-spacing 1px, initially opacity 0. A centred prompt in bold monospace with a soft white text shadow reads "press spacebar" and blinks when armed. Pressing the spacebar starts a tiny game: the ship moves with the arrow keys, a score counter increments, and an odometer-style digit roll, configured for 500ms, animates score changes. Sound effects are optional and off by default; if implemented, use short synthesized blips with a mute control, never autoplay audio. Footer links read DELIVERY, GIFT CARD, SUBSCRIBE, and INSTAGRAM, separated by wide 40px gaps, 11px, letter-spacing 1px, centred, with 50px bottom padding on the footer.

## §7 Navigation behaviour

Anchor links smooth-scroll to their sections. A scroll listener throttles work with a flag so layout updates run at most once per frame batch. The header gains a background once the page is scrolled. On touch devices a touch class on the root element disables hover-only nudges. Menu item layout is recomputed from per-word type parameters so ingredient lines wrap in a deliberate rag; reproduce this approximately with max-widths per column rather than exact per-word measurement, and label that simplification in code comments.

## §8A Motion Table

Sources are labelled per row. CDP rendered means the animation was recorded from the live page by the browser animation domain. CSS measured means the value was read from the served stylesheet. JS literal means the value was read from the served script; the tween library drives those animations from a ticker, so they do not appear as browser animation events, and several could not be triggered during capture because the page was slow to become interactive in the capture environment. That limitation is stated per row.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Page load, continuous | Map marker dot, opacity | 0.4 to 1 to 0.4 | 3000ms, delay 0, infinite | linear | None; runs in the information section | CSS keyframes; no library needed | Static opacity 1 | CDP rendered, 1 event |
| Armed game prompt | Spacebar prompt, opacity | 0.7 to 1 to 0.7 | 1000ms, infinite | linear (default) | None | CSS keyframes | Static opacity 0.85 | CSS measured; not triggered in capture |
| Landing, continuous | Four scroll-down circles, opacity | 0 to 1 hold, then 1 to 0 | Per circle 600ms in, 800ms hold, 800ms out, 800ms rest; circles offset in sequence; whole timeline repeats with negative 1000ms repeat delay | Power0 easeNone equivalent, linear | Stops mattering once scrolled past | GSAP TweenMax timeline; free alternative is the same GSAP core or CSS keyframes with delays | Circles shown static at opacity 0.6 | JS literal; not triggered in capture |
| Scroll into menu | Month wheel and day wheel, rotation and opacity | Offset to current month and day | Month 1300ms, day 1100ms, dot dividers 400ms each, year fade 800ms; steps at 0, 200, and 800ms | Power0 easeOut for the year, linear for wheels | Plays once on first entry | GSAP; free alternative CSS transitions with delays | Wheels set instantly | JS literal; not triggered in capture |
| Scroll into information | Clock rings, rotation | 0deg to current time, then continuous | Intro 1800ms; seconds 60000ms per turn, minutes 3600000ms, hours 43200000ms, all repeating | Linear | Plays once, then real-time | GSAP; free alternative requestAnimationFrame with Date | Rings set to current time, no continuous rotation | JS literal; not triggered in capture |
| Scroll into footer | Star letter copies, opacity | 0 to 1 in nine steps | 300ms per step, steps every 50ms, total about 700ms | Power2 easeOut | Plays once on entry | GSAP timeline; free alternative CSS animation with per-copy delay | All copies visible immediately | JS literal; not triggered in capture |
| Timer, every few seconds | Legend lines, opacity | 1 to 0.4 and back | Fade in 600ms, fade out 1200ms | Default tween ease | None | GSAP; free alternative CSS keyframes | Static opacity 1 | JS literal |
| Hover | Ingredient line, margin-left | 0 to small offset | 500ms | ease | None | CSS transition | No offset | CSS measured |
| Hover | Links, colour | #1bb3e9 to #0e6e90 | 1000ms on some links, 500ms on others | ease | None | CSS transition | Instant colour change | CSS measured |
| Section entry | Information text items, opacity | 0 to 1 | 400ms to 1500ms depending on item | ease | Once | CSS transition | Visible immediately | CSS measured |
| Score change | Odometer digits, vertical roll | Old digit to new digit | 500ms | Library default | None | Odometer script; free alternative CSS transform steps | Instant digit swap | JS literal |
| Wordmark build | Letter rows, height | Compressed to percentage heights | 5000ms timeline, all rows together | Linear | Landing only; function present but marked unused in the served script, so treat as optional | GSAP; free alternative CSS height transition | Final heights immediately | JS literal, dormant |

Two further keyframe sets exist in the stylesheet but are commented out or unused: a shimmer pulse, opacity 1 to 0.4 to 1 over 3000ms, on footer letters, and icon spin keyframes from an icon font. Do not implement the shimmer; mention it only as a dormant option. No reduced-motion rules exist in the served CSS, so the fallbacks above are additions required by this specification, not measured behaviour.

## Responsive

Breakpoints measured in the served CSS: 1280px, 930px and 931px, 750px, and 640px, plus em-based framework breakpoints at 47.938em, 59.938em, and 30em. At or below 1280px the content row caps at 48.75rem; at or below 930px it caps at 30.75rem and slider arrows move to negative 70px offsets. The menu grid collapses from three columns to one, the fixed date module is hidden on small screens, and the mobile navigation replaces the desktop bar. The landing letter stack scales by percentage heights so it fits a 390px wide viewport without horizontal overflow; letter rows keep their 16px minimum height. The clock rings shrink proportionally and the hours and location copy stack vertically with 180px bottom margin reduced to 60px. The footer star scales down as a whole using a transform scale so the 10 degree rotation pattern is preserved. Touch targets for navigation links are at least 44px tall on small screens even though the glyphs are small.

## What does not exist

There is no online ordering flow, no reservation form, no account system, no search, no cart, and no checkout; the delivery and gift card links are plain anchors. There are no prices on the menu, no photographs of people, no video anywhere on the page, no hero image, no testimonials, no newsletter form fields, and no map embed with pan or zoom, only the static ring and pulsing marker. There is no dark mode toggle because the page is already dark. There are no headings in the semantic sense in the measured markup; for accessibility this build adds visually hidden headings, which is an improvement, not a measured feature. No cookie banner, chat widget, or accessibility overlay is reproduced.

## Build

Build as a single static page with semantic HTML, one stylesheet, and one script. Use GSAP core from a public CDN for the timelines, or implement the same tweens with the Web Animations API; both are free. The date-seeded letter pattern uses a small seeded generator; do not use unseeded randomness, or the pattern will flicker between reloads. Clock rings are inline SVG with stroke-dasharray dotted circles. The game is a few dozen lines: keydown handling for spacebar and arrows, a ship element translated in 8px steps, and a score counter. Placeholder images are divs with a pale background, a dashed border, and a centred caption. Keep total script under about 60 kilobytes before compression, excluding the tween library. Fonts load with font-display swap and a monospace fallback so text never blocks on the webfont.

## Verify

Check that the landing fits one viewport with no horizontal scrollbar at 1920 by 1000 and at 390 by 844. Confirm the letter pattern is identical across reloads on the same day and changes when the system date changes. Scroll through the page and confirm the date wheels, clock intro, and star burst each play once. Confirm the map marker pulses at 3000ms and the spacebar prompt blinks at 1000ms once armed, and that the game starts, moves, and scores. Hover an ingredient line and confirm the 500ms margin transition. Enable reduced motion in the operating system and confirm pulses, blinking, and continuous clock rotation stop while all content remains readable. Disable JavaScript and confirm menu, hours, and contact lines are still present. Finally, search the built files for any real business name, real address, telephone number, currency symbol, or non-example email domain; there must be none.
