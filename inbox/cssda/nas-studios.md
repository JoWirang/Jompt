---
title: Loopframe Studio — Short Videos That Travel Far
sourceUrl: https://studio.nasdaily.com/
siteType: Agency & Studio
author: agot
tags: video-studio, short-form, marquee, pinned-scroll, lead-form
---

# Loopframe Studio — Short Videos That Travel Far

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Loopframe Studio, a fictional short-form video studio that helps brands earn attention with brief, story-led clips. You work from measured values only: every duration, easing, colour, and size in this specification was captured from rendered animation events, served style sheets, or served scripts, and each motion row is labelled with its source in trust order — CDP rendered capture first, then CSS measurement, then JS literal. Where a state could not be triggered during capture, the row says so plainly and is labelled CSS-measured or JS-measured instead of being presented as observed.

## Goal

Build one self-contained page that recreates the reference layout and motion character under a fully fictional brand: a dark, confident studio page with a huge hero promise, phone-shaped clip mockups, a counter strip, two service cards, a five-card reasons grid, a pinned horizontal testimonial track, two opposing ninety-second marquees, a results slider with analytics tiles, a formula section with count-up statistics, a client-logo marquee, a rounded call-to-action panel, a dark footer, and a modal lead form opened from several call-to-action buttons. All copy, names, numbers, logos, and imagery are invented placeholders; nothing on the page may identify any real studio, person, client, place, or product.

## Rules

- Fictionalise everything: brand, people, clients, places, statistics, and testimonials are invented. Media are labelled placeholders, never real photography, logos, or screenshots.
- Use the exact measured timings and easings in the motion table. Do not round ninety seconds into a faster marquee, and do not replace the two-hundred-millisecond hover transitions with a generic fade.
- No video element exists in the served markup and no moving-image file is referenced, so build the hero and cards from still placeholder panels with CSS and JS motion only. Do not add an autoplaying video hero.
- Respect reduced motion even though the reference ships no reduced-motion block: the fallback column in the motion table is mandatory, not optional.
- Keep the page usable with scripts disabled: content must be visible by default in the no-script state, with entrance states applied only once the script that animates them has loaded.
- Contact details use a reserved example domain and are never the final token of a sentence, for example write to hello@loopframe.example for a reply within two working days.
- Amounts, budgets, and results are written in words, never with currency symbols or currency codes.
- Honesty caveat: no live browser was available for manual operation during capture. Evidence comes from raw fetch, style and script dissection, and headless CDP rendered capture with load, scroll, and hover passes. States that need a click, such as opening the modal or advancing a slider by hand, are specified from CSS and JS measurement and labelled as untriggered.

# Replica Specification

## §1 Palette and type

Palette, measured from served CSS, most frequent first:

- Ink black `#060405` — page dark ground, footer, call-to-action panel, button hover fill.
- White `#ffffff` — primary text on dark, card surfaces on light sections.
- Warm cream `#f7f4e9` — light section ground behind services and reasons.
- Signal yellow `#ffc40c` and its brighter sibling `#ffcd1b` — primary button fill, highlight strokes, progress bar.
- Pale yellow `#ffe697` — start stop of the button border gradient, which runs at eighty-two degrees into a translucent amber.
- Amber `#f1b025` — secondary accent for small labels and chart marks.
- Sky accent `#00bbff` — sparing link and icon accent.
- Near-black text `#161616` — headings on cream.
- Muted grey `#67676f` — secondary text, form borders, country-list outline in the modal.
- Hairline greys `#dddddd`, `#efefef`, `#cccccc` — card borders and dividers.
- Link blue `#3898ec` — default link colour inherited from the builder base styles; override it with the yellow system everywhere it would otherwise show.

Type, measured from served CSS:

- Primary family: a humanist sans in the style of General Sans, falling back to system sans. It carries body copy, navigation, cards, and forms.
- Secondary family: a geometric sans in the style of Poppins for selected sub-headings and analytics numerals.
- Display family: a heavy rounded display face for the largest hero words only, falling back to the primary sans at weight eight hundred.
- Section titles measure three rem, capitalised, tight leading. Card titles sit between one point four and two rem. Body copy is one rem with a one point five line height; small labels are zero point eight seven five rem; analytics titles reach two point six two five rem. The hero headline uses a fluid clamp so it fills the first viewport width on desktop and wraps to three lines on a phone.
- Highlight treatment: key words inside headings carry a hand-drawn yellow underline stroke, implemented as a background image or an inline SVG path behind the text, never as a plain text decoration.

## §2 Header and navigation

A slim absolute header sits over the hero, inset from the top and left edges, stacking above the banner. Left: the Loopframe wordmark as text with a small play-triangle glyph in a yellow rounded square. Centre or right: four navigation links — Services, Work, Studio, Contact — plus one pill call-to-action button that opens the modal lead form. Each link carries a pseudo-element marker: on wide screens an eight-pixel dot, border radius ten rem, centred vertically and translated minus fifty percent on both axes; the dot is transparent unless the link is hovered, focus-visible, or marked current. Link colour and dot opacity both transition over two hundred milliseconds with the default ease, a behaviour confirmed in rendered capture. The header does not shrink or gain a background on scroll in the reference; keep it absolute over the hero and let it scroll away, with a second identical call to action reachable in the footer.

## §3 Hero banner

The hero is a dark full-viewport banner. A small eyebrow line names the studio promise, then the headline in three stacked lines, the middle line carrying the yellow highlight stroke and a small flame-like glyph drawn as inline SVG. Under it, one sentence of supporting copy and two actions: a yellow pill button that opens the modal, and a ghost link that scrolls to the services section. To the right and bleeding below the fold, five phone-shaped mockup panels stand in a loose fan, each a labelled placeholder reading, for example, Placeholder clip panel one, with a play glyph, a progress bar, and invented view counts written in words. Small reaction badges — heart, laugh, and share glyphs in white circles — float around the mockups. Entrance states measured in inline styles start several hero elements at opacity zero translated twenty-four pixels down, and larger blocks at fifty pixels down; the script animates them to rest. Reproduce that from-state exactly and animate to opacity one and zero translation. No video file plays here.

## §4 Counter strip

Directly under the hero, a strip of four statistics sits on the dark ground: invented figures such as clips published, combined views, partner brands, and average completion rate, each a large numeral over a small grey label. Numerals count up when the strip first enters the viewport, using the count-up behaviour specified in the motion table. The strip is separated from the hero by a hairline in translucent white.

## §5 Services

On the cream ground, a centred section title introduces two large service cards side by side. Card one offers featuring the brand inside the studio channel; card two offers growing the brand channel itself. Each card has a header image placeholder, a title with one highlighted word, two sentences of invented copy, a checklist of three deliverables, and a text link that opens the modal. Hovering a card reveals a dark overlay panel with a short extra line; the overlay rests at opacity zero and fades in, and the circular arrow button inside scales to one point zero five on header hover, both measured in CSS.

## §6 Reasons grid

A second cream section pairs a left-aligned title and paragraph with five reason cards in an asymmetric grid: audience trust, story craft, speed of production, platform fluency, and measurable results. Each card has a header placeholder image, a title, body copy, and a bottom row with a small invented client wordmark rendered as styled text. Cards enter with the fifty-pixel rise measured in inline styles. One card is taller than the rest and carries a dark background with yellow numerals to break the rhythm.

## §7 Pinned testimonial track and marquees

The testimonial section is pinned while the visitor scrolls: the section sticks at the top of the viewport and a horizontal track of testimonial slides translates sideways in proportion to scroll progress, scrubbed one-to-one, travelling exactly the track width minus one slide width. Slides carry an invented quote, a fictional name and role, and a portrait placeholder. Above and below the track, two marquee bands run in opposite directions. Each band repeats a row of short phrases separated by dot markers; the forward band animates from zero to minus one hundred percent translation over ninety seconds, linear, infinite, and the reverse band runs from minus one hundred percent back to zero over the same ninety seconds. Rendered capture confirmed two instances of each direction running concurrently. Duplicate the row content so the loop is seamless, and pause both bands under reduced motion.

## §8 Results slider

A light section presents six result cards in a swipeable slider with previous and next arrow buttons and a progress-bar pagination whose fill uses the signal yellow on a light grey track. Each card shows a media placeholder with a circular play button, an invented campaign title, and a grid of three analytics tiles with large numerals and small labels. The slider shows one card group at a time on narrow screens and auto-width cards with twenty-four-pixel gaps on wide screens, supports keyboard arrows, and moves at the measured speeds in the motion table. Arrow buttons are dark circles that turn yellow on hover over two hundred milliseconds.

## §8A Motion Table

Sources are labelled CDP for rendered capture, CSS for style-sheet measurement, and JS for script literals. Library column names the reference approach and a free alternative. Reduced-motion column is the required fallback.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Marquee band forward, transform | translate3d zero percent to minus one hundred percent | 90000ms, delay 0ms, infinite | linear | Runs regardless of scroll | CSS keyframes; free alternative is the same keyframes hand-written | Static row, no translation | CDP, two instances |
| 2 | Page load | Marquee band reverse, transform | translate3d minus one hundred percent to zero percent | 90000ms, delay 0ms, infinite | linear | Runs regardless of scroll | CSS keyframes; hand-written equivalent | Static row | CDP, two instances |
| 3 | Hover or focus | Navigation link colour and marker dot opacity | Muted to white, dot opacity zero to one | 200ms, delay 0ms | ease | None | CSS transition; no library needed | Instant colour change | CDP, seven colour and five opacity events |
| 4 | Hover or focus | Primary button background layer opacity and colour | Yellow fill to ink fill, gradient border fades | 200ms, delay 0ms | ease | None | CSS pseudo-elements; hand-written equivalent | Instant swap | CSS, with matching CDP opacity events |
| 5 | Hover | Footer menu item colour | Grey to white | 200ms, delay 0ms | ease | None | CSS transition | Instant | CDP |
| 6 | Page load | Hero headline block opacity and transform | Opacity zero, translateY 24px, to opacity one, zero | 500ms, delay 0ms, stagger 0ms between siblings | ease | Plays once on load | Builder interaction runtime; free alternative is a small IntersectionObserver plus CSS transition | Visible at rest immediately | CSS inline from-state plus JS duration literal, untriggered in capture |
| 7 | Scroll into view | Section blocks and reason cards opacity and transform | TranslateY 50px to zero, opacity to one | 500ms, delay 0ms | ease | Once per element on entry | Builder interaction runtime; free alternative is IntersectionObserver | Visible at rest | CSS inline from-state plus JS literal, untriggered |
| 8 | Scroll through section | Pinned testimonial track transform X | Zero to track width minus slide width | Scrubbed, no fixed duration, smoothing factor one | linear with scroll | Section pinned top to bottom | GSAP ScrollTrigger; free alternative is a scroll listener computing progress, or CSS scroll-driven animation where supported | Unpinned vertical stack of slides | JS literal |
| 9 | Slider navigation or swipe | Results slider track transform | One slide group to the next, twenty-pixel gaps | 300ms per move | ease | None | Swiper; free alternative is scroll-snap with buttons | Instant jump between groups | JS literal speed three hundred |
| 10 | Slider navigation | Wide results rail, auto-width cards, twenty-four-pixel gaps | Card to card | Default library speed, keyboard enabled | ease | None | Swiper; free alternative is scroll-snap | Instant jump | JS literal |
| 11 | Page load | Logo and phrase auto-scroll rails transform | Continuous loop, free drag allowed | Speed factor zero point five, reversed rail negated | linear | Runs regardless of scroll | Splide auto-scroll extension; free alternative is the ninety-second CSS marquee | Static row | JS literal |
| 12 | Scroll into view | Statistic numerals text content | Zero to final invented value | 3000ms default, per-element override allowed | ease-out count | Once, threshold zero, then unobserve | CountUp; free alternative is a requestAnimationFrame counter | Final value shown immediately | JS literal |
| 13 | Hover | Result card circular button transform | Scale one to scale one point zero five | 250ms | ease | None | CSS transition | No scale | CSS |
| 14 | Hover or focus | Service card overlay opacity | Zero to one | 300ms | ease | None | CSS transition | Overlay content always visible below card | CSS |
| 15 | Click call to action | Modal lead form opacity and panel transform | Hidden to shown, panel rises twenty-four pixels | 300ms | ease | Locks body scroll while open | Builder modal; free alternative is the native dialog element | Instant show, focus trapped | CSS and JS measured, untriggered because no live click was available |
| 16 | Hover | Generic links and icon buttons colour, border colour, background | Rest to hover colours | 200ms, some at 100ms and one background at 600ms | ease | None | CSS transition | Instant | CSS census: two hundred milliseconds dominates with thirty-three timed declarations |
| 17 | Loading states | Slider preloader spinner rotation | Zero to three hundred sixty degrees | 1000ms infinite, and a second spinner at 800ms | linear | None | CSS keyframes | Static placeholder with text label | CSS, excluded from genuine capture count |
| 18 | Dropdown open | Modal interest dropdown panel opacity and transform | Hidden to shown | 200ms | ease | None | Builder dropdown; free alternative is a native select | Instant | CSS, untriggered |

Easing census from CSS: linear dominates through the marquees and spinners, ease covers the hover system, and a spring-like cubic-bezier with values zero point three four, one point five six, zero point six four, one appears only inside a commented-out reaction keyframe block, so it must not be shipped as live motion. That commented block also confirms the reaction badges were once animated rising and fading; in the replica keep the badges static or give them the gentle two-hundred-millisecond hover treatment, and say so in code comments. No reduced-motion media block exists in the served CSS; the fallbacks above are an accessibility addition the replica must include.

## §9 Formula and statistics

A dark section explains the studio method in three numbered steps beside a large statement headline with highlighted words. Below, the count-up statistics repeat at larger scale with decimal-aware formatting: the counter preserves the number of decimal places written in the element text and reads an optional per-element duration, defaulting to three seconds. Invent every figure and label; write any budget or revenue figure in words.

## §10 Client marquee and call to action

A light band carries the heading about trusted brands above a reverse marquee of invented client wordmarks set as styled text in varied weights, separated by dots, running the same ninety-second linear loop. Then the call-to-action section: a dark panel with top corners rounded at three point seven five rem, occupying the lower sixty-two percent of its section behind the content, a large centred headline, and a yellow pill button opening the modal. Inside this dark panel the button inverts: ink fill, no gradient border, and a deeper pseudo-element inset.

## §11 Footer and modal lead form

The footer is ink black with top padding six point two five rem and bottom padding five point six two five rem: wordmark, short invented blurb, three link columns, social glyphs as inline SVG, and a legal line with a fictional company name and a contact address at hello@loopframe.example for general enquiries. The modal lead form opens from every call to action and contains labelled fields for name, work email, company, website address, telephone with a country selector, an interest dropdown, budget range written in words as selectable options, and a message area, plus hidden tracking fields that stay invisible. The country list is a translucent dark panel with a nineteen-pixel backdrop blur and a one-pixel muted border. Validation messages appear inline; submitting shows a success panel in place of the form. Escape closes the modal and returns focus to the button that opened it.

## Responsive

Breakpoints measured in CSS: eleven thirty-four, nine ninety-one, seven sixty-seven, and four seventy-nine pixels, with the navigation dot treatment switching at seven sixty-eight. Below nine ninety-one the hero mockups shrink and the reasons grid drops to two columns; below seven sixty-seven the navigation collapses to a burger that opens a full-height ink panel with large links, service cards stack, and the pinned track still scrubs but with narrower slides; below four seventy-nine type steps down, section titles near two rem, analytics tiles stack two per row, and the modal becomes a full-screen sheet. The mobile capture pass could not confirm a rendered headline size because the mobile navigation did not finish loading in the capture environment, so verify the three-hundred-ninety-pixel layout manually and ensure no horizontal overflow from the marquee bands, which must be clipped by their wrappers.

## What does not exist

- No video element, no moving-image file, and no embedded player anywhere in the served markup.
- No pricing table, no checkout, and no account system; the only conversion path is the modal lead form.
- No blog index, article pages, or search on this page.
- No cookie banner in the captured markup.
- No reduced-motion handling in the reference; the replica adds it.
- No live reaction-badge animation; that keyframe block is commented out in the source.
- No dark-mode toggle; the page is dark and cream by design.

## Build

Build as one static page with semantic landmarks: header, main, sections with labelled headings, footer, and a dialog for the modal. Use CSS custom properties for the palette and the two-hundred-millisecond hover timing so the census stays consistent. Implement marquees with duplicated lists marked aria-hidden on the copy. Implement the pinned track with GSAP ScrollTrigger or the free scroll-progress alternative, the sliders with Swiper or scroll-snap, the auto-scroll rails with Splide or the CSS marquee, and counters with CountUp or a small animation-frame loop. Apply entrance from-states only from script so no-script visitors see finished content. All imagery is labelled placeholder panels with descriptive text; wordmarks are styled text. Keep total script weight modest and defer non-critical code.

## Verify

- Confirm both marquee directions run at ninety seconds linear infinite and loop without a visible jump.
- Hover every navigation link and button and confirm two-hundred-millisecond ease transitions, including the marker dot.
- Scroll the testimonial section and confirm pinning, one-to-one scrub, and travel equal to track width minus one slide.
- Trigger the counters once and confirm three-second count-up with decimal places preserved.
- Open and close the modal by keyboard, confirm focus trap, escape handling, and focus return.
- Enable reduced motion and confirm marquees stop, counters show final values, and the pinned track becomes a stack.
- Check three hundred ninety, seven sixty-eight, nine ninety-one, and fourteen forty pixel widths for overflow and readable type.
- Search the finished page for real names, places, currency symbols, and unlabelled imagery; the count must be zero outside the source reference in the file header.
