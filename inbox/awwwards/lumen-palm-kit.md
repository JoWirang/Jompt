---
title: Lumen Palm Kit
sourceUrl: https://handkit.design
siteType: Landing Page
author: tole
tags: asset-pack, glowing-3d, pre-order, dark-landing, faq
---

# Lumen Palm Kit

## Role

You are a front-end developer building a one-page pre-order landing page for Lumen Palm Kit, a fictional downloadable pack of glowing translucent hand-gesture artwork for interface designers, presentation makers, and social-media art directors. The whole product lives on a single scrolling page: a minimal top row with a small rainbow logo mark and format markers, a hero row of five glowing translucent hands, a very large rainbow-gradient title with a short product description, a pre-order control with a small format note, a stats and features band, a preview grid of eighteen gesture panels, a repeated pre-order block, eight expandable question rows, and a one-line maker credit footer. Add nothing beyond this specification: no navigation menu, no pricing table with tiers, no testimonial wall, no blog, no newsletter form, no chat widget, and no second page. Every name, line of copy, and price in this prompt is fictional and written for this build; use them exactly as given and invent no further brand names, people, or claims.

## Goal

One self-contained page that feels like a dark studio wall lit by neon glass: a near-black dotted ground, a soft rainbow glow washing across the top of the page, five translucent hands glowing in teal, gold, red, green, and violet, and a huge bold title whose letters carry a static rainbow gradient from cyan through green and yellow to orange. The page sells one thing — a pack of eighteen hand gestures rendered in seven colour sets, 126 image files in total — and it sells it quietly: generous dark space, white primary text, muted grey secondary text, thin faint dividers, and only two kinds of motion, both measured in rendered capture. The pre-order control eases its colour and shadow over a quarter of a second when hovered, and plain links flicker their opacity almost instantly. Everything else rests still. The hand artwork itself is never embedded; each hand is a labelled placeholder panel describing the gesture and its glow in words, because no real renders ship with this build.

## Rules

- Use only the fictional product name, copy, gesture names, and price written in this prompt. The price is a fictional stand-in: no price was recorded for the reference page, so the figure below exists only to make the pre-order block buildable and must not be presented as a real offer.
- Keep the palette to the seven measured hex values in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, dots, and placeholder fills. The many other glow colours of the hands — teal, gold, red, violet, pink — are described in words on the placeholder labels and suggested with the measured colours at partial opacity, never painted with new hex values.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a load fade, for any shift of the preview panels on scroll or hover, or for the expansion of the question rows.
- The rainbow title gradient is static. Do not animate its background position, do not sweep it, and do not pulse the glow behind the hero; no such motion was recorded.
- Respect reduced-motion preferences: when reduced motion is requested, the pre-order control and links change state instantly with no transition at all, and every section is simply present.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@lumen-palm.example. The pre-order control points to an in-page anchor and submits nothing; there is no checkout, no form, and no payment step anywhere on the page.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: translucent teal hand, peace gesture, soft inner glow".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Load nothing external: no web fonts, no icon libraries, no image files, no scripts from a network, and no audio. The dotted ground, the rainbow glow, the logo mark, and the format markers are all drawn with plain CSS shapes and gradients from the measured palette.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black #0b0b0d: the page ground, the field behind every section, and the resting fill of the question rows.
- White #ffffff: primary text, the pre-order control label, the format marker outlines, and hairline dividers at full strength before they are dimmed by opacity.
- Muted grey #858585: secondary text, the format note under the pre-order control, the answer text inside the question rows, the gesture captions under the preview panels, and the maker credit line.
- Cyan #00daf4: the opening stop of the rainbow title gradient and the cool edge of the glow across the top of the page.
- Spring green #5edc99: the second stop of the title gradient, where cyan turns toward yellow.
- Amber yellow #ffc800: the third stop of the title gradient and the warm centre of the top glow.
- Deep orange #ff7800: the closing stop of the title gradient and the warm edge of the top glow.

The title gradient runs in that order — cyan, spring green, amber yellow, deep orange — clipped to the letterforms so the text itself is the rainbow and the ground shows through nowhere inside a glyph. The soft glow across the top of the page is a wide, heavily blurred wash of the same four gradient colours at low opacity over the near-black ground, strongest behind the hero hands and fading out before the stats band. The fine dot pattern over the whole ground is white at very low opacity: a regular grid of tiny dots, subtle enough that it reads as texture rather than pattern, present from the top of the page to the footer without a break. The five hero hands and the eighteen preview panels glow in teal, gold, red, green, violet, and pink; those colours are photographic qualities of the missing artwork and live only in the placeholder labels. If a panel needs a tonal field behind its label, mix the measured colours at partial opacity — a cyan-tinted darkness for a teal hand, an amber-tinted darkness for a gold hand, an orange-tinted darkness for a red hand — and let the label carry the exact colour story. Never introduce a red, violet, or pink hex value to paint a hand.

Typography by character only, never by name. Everything is set in a clean geometric sans-serif with even stroke weight and open apertures; there is no serif and no condensed display face anywhere. The product title is very large and bold, set tight, roughly a tenth of the viewport width per line at desktop size, and it is the only element on the page allowed to be loud. The product description beneath it is a calm reading size in white, two or three lines at most, centred. Section furniture is small: the format note, the stats labels, and the gesture captions are small muted text, some of it in a quiet small-caps manner with calm tracking. The question rows are the second-largest text on the page — a medium weight at a comfortable reading size, noticeably larger than body copy, dropping a step smaller on narrow screens — with their answers a step smaller again in muted grey. The maker credit is the smallest text on the page. Corners are generously rounded on the hand panels and the pre-order control, which is a full pill; the format markers in the top row are small pills; the question rows are square, separated only by hairline dividers.

## Top row

A minimal top row sits at the very top of the page, inside the same centred narrow column as everything else, with generous dark space above and below it. At the left sits the logo mark: a small rainbow headset-style glyph, an arc banding over two rounded ear-piece shapes, drawn in the four gradient colours so it reads as a tiny rainbow arch. It is a link back to the top of the page and carries no wordmark text beside it. At the right sit three small pill-shaped format markers in a row, each a thin white outline at partial opacity with a tiny label inside naming a file format the pack ships in: "PNG", "SVG", and "FIG". The markers are presentational; they are not buttons, they open nothing, and they carry no hover change beyond the plain-link opacity flicker if they are built as links at all — building them as inert labels is equally faithful. Nothing else stands in the top row: no menu, no sign-in, no cart, no language switcher, and no announcement bar above it.

## Hero hands

Below the top row, after a stretch of empty dotted darkness lit by the rainbow glow, five glowing translucent hand gestures stand in a single row across the column, evenly spaced, each one a labelled placeholder panel with rounded corners and a soft coloured shadow bleeding onto the ground beneath it. From left to right the hands glow teal, gold, red, green, and violet. The gestures differ — a peace sign, an open palm, a pointing finger, a pinch, a relaxed resting hand — and each panel label names its gesture and colour in words, for example "Placeholder: translucent teal hand, peace gesture, soft inner glow on dark ground". The panels are portrait-leaning, taller than they are wide, and the row as a whole is the visual headline of the page: it arrives before the title does and it is wider than the text column beneath it, though still comfortably inside the page margins. The hands rest completely still. No float, no bob, no parallax, and no entrance choreography is built for them, because none was recorded with a measurable duration; they are simply present, glowing, from the first frame.

## Title and description

Beneath the row of hands sits the product title, "Lumen Palm Kit", set very large and bold in the static rainbow gradient, centred, on one line at desktop width and allowed to wrap to two lines on narrow screens without shrinking into timidity. The gradient is clipped to the letters and does not move. Under the title, a short product description in white, centred, two or three lines: "Eighteen glowing hand gestures, rendered as translucent glass and light, ready to drop into decks, interfaces, and launch pages. Seven colour sets, transparent backgrounds, no cleanup." The description names the counts the stats band will repeat, and it makes no claim beyond them: no client names, no download counts, no awards, and no deadline. The dark space around this block is part of the design — the title block floats in the glow with nothing competing beside it, no side illustration, no badge, and no rating stars.

## Pre-order block

Directly under the description sits the pre-order control: a pill-shaped button, white label on a dark fill with a soft coloured shadow resting beneath it, reading "Pre-order the kit — $24". The price is the fictional stand-in declared in the rules. On hover, the control's label colour and its shadow ease together over the measured quarter-second timing in the motion table, the shadow deepening and warming as if the pill lifts toward the glow; on leaving, they ease back over the same timing. That hover is the most deliberate motion on the page and the only one with a bespoke easing curve. Under the pill, a small muted format note in one line: "PNG, SVG and design-tool files · transparent backgrounds · delivered by email at launch". The control is an in-page anchor and goes nowhere; there is no checkout, no email field, and no countdown beside it. The same block — pill plus format note, word for word — repeats once further down the page after the preview grid, and nowhere else.

## Stats and features band

Below the first pre-order block, after more dark space, a stats and features band lays out what is inside the pack as a row of quiet facts. Five entries stand across the column, each a large white figure or word over a small muted label: "18" over "hand gestures", "7" over "colour sets", "126" over "image files", "SVG" over "vector included", and "Alpha" over "transparent ground". The figures are arithmetic from the pack's inventory — eighteen gestures in each of seven colour sets — and they are the only numbers on the page besides the fictional price. The band has no card backgrounds, no icons, and no dividers stronger than the dotted ground itself; the entries simply stand in the darkness in a row, wrapping to two rows on narrow screens. Under the band, one muted line names the seven colour sets in words: "White, red, blue, green, dark, pink and yellow — every gesture in every set." Nothing in the band is a link and nothing in it moves.

## Preview grid

The preview grid shows the eighteen gestures as glowing panels, six across and three rows deep at desktop width inside the centred column, each panel a rounded placeholder with a soft coloured shadow and a small muted caption beneath it naming the gesture. The eighteen gestures, in order, are: thumb, rest, peace, pinch, grip, fist, hold, point-down, palm-up, palm-stretch, finger-heart, pinch-apple, point-thumb, rest-down, hold-two, pinch-two, point-thumb-two, and palm-up-two. Each caption is the gesture name alone, lowercase, in the small muted style; there are no prices, no download buttons, and no hover overlays on the panels. The panel glows cycle through the pack's colour story — teal, gold, red, green, violet, pink, and back again — described in each placeholder label, for example "Placeholder: translucent violet hand, finger-heart gesture, soft inner glow", with the panel field mixed from the measured palette at partial opacity as the palette section directs. The grid is presentational from edge to edge: panels are not links, clicking does nothing, and no lightbox opens. The panels rest still; any subtle shift on scroll or hover was observed without a measurable duration and is therefore not built — the grid reads as a calm wall of glowing hands, and its stillness is faithful.

## Repeated pre-order block

After the preview grid, the pre-order block repeats exactly: the same pill reading "Pre-order the kit — $24", the same measured hover easing of colour and shadow, and the same muted format note beneath it. Above the repeated pill, one short centred line in white sets it up: "Every gesture, every colour, one download." Nothing else is added — no second price, no bundle comparison, no urgency line, and no guarantee badge. The repetition is the page's whole sales rhythm: hero, facts, preview, ask again, then questions.

## Questions

Eight expandable question rows follow, stacked in the centred column, each row a medium-weight white question with a small plus marker at its right edge and a thin faint divider beneath it. Activating a row reveals its answer in smaller muted grey text under the question; activating it again hides the answer. The reveal itself changes state plainly with no invented timing, because no expansion duration was recorded — do not ease the height, do not fade the answer in on a guessed curve, and do not rotate the plus marker on an invented schedule; the marker may swap to a minus plainly. Only one behaviour is specified beyond that: the rows are real buttons, reachable by keyboard, and their expanded state is announced properly. The eight questions and answers, all fictional, are:

1. "What exactly is in the download?" — "Eighteen hand gestures in seven colour sets, 126 image files in total, each on a transparent background, plus vector versions of every gesture."
2. "Which formats do I get?" — "Transparent PNG renders for decks and social posts, SVG vectors for interfaces, and a design-tool file with every gesture already placed on its own layer."
3. "How large are the renders?" — "Each gesture is rendered large enough for full-screen slides and print posters, and the vectors scale to any size without softening."
4. "Can I recolour the hands?" — "The seven sets cover white, red, blue, green, dark, pink, and yellow. The vector versions can be tinted further, though the glow reads best in the supplied colours."
5. "What licence is included?" — "One licence covers personal and commercial work for a single maker or a single small team, including client projects. Reselling the raw files is not included."
6. "When does the kit ship?" — "Pre-orders are delivered by email at launch. If the launch slips, every pre-order is refunded automatically, no questions asked."
7. "Do the hands work on light backgrounds?" — "The dark and white sets are made for light grounds; the glowing sets are at their best on near-black, the way this page shows them."
8. "Who do I write to with a problem?" — "Write to hello@lumen-palm.example and a human will answer. Include your order email so the download can be re-sent quickly."

No ninth question, no search box above the rows, and no support widget beside them. The dividers are hairlines of white at low opacity, and the rows have no card fill — the dotted ground shows through between them.

## Footer

The page closes with a single centred maker credit line in the smallest muted text: "Lumen Palm Kit — a small glowing thing made by the Lumen Palm studio, hello@lumen-palm.example". The address is a plain link and carries the measured near-instant opacity flicker on hover from the motion table. There are no footer columns, no social icons, no legal links, no copyright year, and no back-to-top button. The dotted ground and a last trace of darkness run out below the credit line, and the page simply ends.

## §8A Motion Table

Motion evidence, in order of trust: rendered capture at desktop 1440×900 and mobile 390×844, in which sixteen animation-started events were recorded at each size, every one of them a CSS transition and none of them a keyframe animation; then the measured stylesheet values, which agree with the capture where they overlap. No script-driven animation was running at load, after scrolling, or at the end of either capture. The page's load event itself timed out during capture at both sizes while the rendered page — full height, hoverable controls, working transitions — was present and measurable, so the timings below are trusted and the absence of a load sequence is reported as not recorded rather than as proof that none exists.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Pre-order control colour and shadow ease | Hover on and off | The pre-order pill, both instances | 250ms | 0ms | cubic-bezier(0.02, 0.01, 0.47, 1) | Rendered capture at both sizes: paired colour and box-shadow transitions starting together on the same anchor, repeated across every hover pass, always 250ms with the same curve; one desktop reversal interrupted mid-flight reported a shortened remainder, which is the same transition reversing, not a second timing |
| 2 | Plain link opacity flicker | Hover on and off | Plain anchors such as the footer contact link and format markers built as links | 50ms | 0ms | ease | Rendered capture at both sizes: opacity transitions of 50ms with an ease curve on classless anchors, matching the measured universal stylesheet rule of all properties over 50ms ease |
| 3 | Hero hands and title fade in with a soft glow | Page load | Row of five glowing hands and the gradient title | not recorded | not recorded | not recorded | Observed fading in on the reference page, but rendered capture recorded no keyframe animation and no script-driven animation at load, and the measured stylesheet declares no animation at all; build the hero present and settled from the first frame |
| 4 | Preview panels shift subtly | Scroll and hover | Hand panels in the preview grid | not recorded | not recorded | not recorded | Observed shifting on the reference page, but no transition or animation event for the panels was recorded in capture and no measured stylesheet value covers them; build the grid static |
| 5 | Question rows expand to reveal answers | Activation of a question row | Eight expandable question rows | not recorded | not recorded | not recorded | The rows are expandable on the reference page, but capture found no clickable button targets to activate and the measured stylesheet carries row styling with no timing value; build the reveal as a plain state change with no invented duration |
| 6 | Rainbow title gradient sweep | None | Gradient title | not recorded | not recorded | not recorded | The measured stylesheet contains an unused background-position keyframe definition that no rule references, and capture recorded no keyframe animation; the title gradient is static and must not be animated |
| 7 | Entrance slide-and-scale | None | Unspecified toast-like element | not recorded | not recorded | not recorded | The measured stylesheet contains an unused slide-and-scale keyframe definition that no rule references and capture recorded nothing of the kind; build no entrance choreography and no toast |

Smooth scrolling is declared in the measured stylesheet with no duration attached; anchor jumps may glide, but no scroll timing is specified or to be invented. Beyond rows 1 and 2, the page is still: no marquee, no carousel, no auto-advance, no parallax, and no looping glow.

## Responsive

The page was captured rendered at exactly two widths — desktop 1440×900 and mobile 390×844 — and the measured stylesheet carries a single narrow-width breakpoint at 768px; behaviour is specified from those facts and not claimed beyond them. At desktop width the content sits in a centred narrow column with wide dark margins, the five hero hands stand in one row, the stats band runs five entries across, and the preview grid is six panels across. At mobile width the column fills the screen with modest side padding, the page grows taller, the hero hands wrap to fewer per row, the title wraps to two lines while staying large, the stats wrap to two rows, and the preview grid drops to three panels across. Under the 768px breakpoint the measured stylesheet enlarges and repositions the page wrapper background — the glow and dots grow bolder behind the hero — and the question-row type steps down from its desktop size, answers stepping down with it. The pre-order pill stays a full pill at both widths and remains comfortably tappable; its hover easing is a pointer behaviour and simply does not fire on touch, where the control rests in its final state. Nothing is hidden on mobile: all eighteen preview panels, all eight questions, both pre-order blocks, and the credit line remain present and in the same order. Widths between and beyond the two captured sizes are not verified; let the column, wrapping rows, and grid reflow plainly rather than inventing further breakpoints with distinct designs.

## What does not exist

- No cookie banner, consent prompt, or tracking furniture of any kind.
- No navigation menu, sign-in, cart, checkout, payment step, or email capture form; the pre-order pill is an in-page anchor and the price on it is a fictional stand-in, since no price was recorded.
- No second page: no about, licence, gallery, or contact page is linked or built, and the only onward destinations are in-page anchors and the .example contact address.
- No real hand artwork, photography, video, canvas scene, or embedded media; every hand is a labelled placeholder panel and every glow colour beyond the seven measured hex values lives in words.
- No testimonials, client logos, download counters, ratings, awards, countdown, or launch date.
- No load fade, preview-panel shift, question-row expansion timing, gradient sweep, entrance choreography, toast, marquee, carousel, or looping animation; the only motion is the two measured hover transitions in the motion table.
- No footer columns, social icons, legal links, newsletter block, chat widget, or back-to-top button.

## Build

Build one self-contained page with no external resources: no web fonts, no image files, no icon libraries, and no network scripts. Draw the dotted ground with a repeating radial-gradient of white at very low opacity over the near-black ground colour, and the top glow with wide blurred radial washes of the four gradient colours at low opacity, strongest behind the hero. Draw the logo mark and format markers with plain CSS shapes. Set the title in the static four-stop gradient clipped to the text. Build the eighteen preview panels and five hero panels as labelled placeholders with rounded corners, tonal fields mixed from the measured palette at partial opacity, and soft shadows in the same measured colours. Implement exactly two transitions — the pre-order pill's colour and box-shadow at 250ms with its measured curve, and plain-link opacity at 50ms ease — and no keyframe animation anywhere. Make the question rows real buttons that toggle their answers plainly with correct expanded state, honour reduced-motion by removing both transitions, and keep every link on an in-page anchor or the .example address. The layout is a single centred column: top row, hero hands, title and description, pre-order block, stats band, preview grid, repeated pre-order block, eight questions, credit line, in that order, reflowing as the responsive section describes.

## Verify

- The page ground is near-black and dotted from top to footer, with a soft rainbow glow across the top that fades before the stats band, and no hex value appears anywhere beyond the seven measured ones.
- Five hero hand placeholders glow teal, gold, red, green, and violet in words on their labels, above a very large static rainbow-gradient title that never moves.
- The stats band reads 18 gestures, 7 colour sets, 126 image files, vector included, transparent ground, and the colour-set line names white, red, blue, green, dark, pink, and yellow.
- The preview grid holds exactly eighteen captioned panels with the eighteen gesture names in order, none of them links, none of them moving.
- Both pre-order pills read identically with the fictional price and format note, and hovering either eases colour and shadow over 250ms with the measured curve and back again.
- Plain links flicker opacity over 50ms ease on hover; nothing else on the page transitions or animates, and there is no keyframe animation in the build at all.
- Eight question rows expand and collapse plainly with no invented timing, correct button semantics, and the fictional answers as written.
- At 390px wide everything remains present in order with wrapped hands, stats, and grid and smaller question type; at 1440px the column is centred with wide dark margins.
- No banner, form, checkout, second page, external resource, or real contact address exists; the only address is hello@lumen-palm.example.
