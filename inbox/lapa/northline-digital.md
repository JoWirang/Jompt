---
title: Pressline Works
sourceUrl: https://tibdigital.com/
siteType: Agency & Studio
author: agot
tags: ai agency, dark hero, accordion services, testimonial deck, security section
---

# Pressline Works

## Role

You are a senior front-end engineer and motion designer building a long-form agency homepage for a fictional digital product studio called Pressline Works. The studio pairs human designers and engineers with machine-assisted workflows, and the page sells that combination with confidence, humour, and a light industrial metaphor of pressing, smoothing, and finishing work properly. Every brand, person, client, award, statistic, date, and sentence in the finished page is invented. Use labelled placeholder boxes for all imagery, portraits, logos, and video, and never reproduce real artwork, trademarks, testimonials, or security advisories.

## Goal

Build a dark, editorial, conversion-focused homepage that opens with a preloader-style grain stage resolving into a huge three-line headline, then moves through proof points, a manifesto statement, four capability accordions, recent work, a why-us statistics band, a security services section with three fictional advisory cards, an awards list, a fanned testimonial deck, and a closing call to action with a giant footer wordmark. The design alternates near-black sections with pale panels, uses one electric green accent and one warm coral accent, mixes a clean grotesque sans with a mono face for labels, and keeps every section anchored by oversized type and small uppercase eyebrow labels.

## Rules

- Build one self-contained page with semantic landmarks, a skip link, labelled navigation, real buttons for accordion rows and carousel arrows, and lists for capabilities, awards, and testimonials.
- Invent all copy. Fictional clients, fictional award bodies, fictional people with fictional roles, and fictional statistics written as plain numbers or words. Never present invented figures as audited facts; they are placeholder marketing copy inside a fictional build.
- Use placeholder boxes with visible labels for project covers, portraits, award marks, and the two video regions. Video placeholders must include a play affordance, a duration label written in words or plain numbers, and a note that no external media loads.
- Contact details must use the reserved example domain, for example hello@pressline.example, and must never end a sentence in a way that appends a full stop directly after the domain.
- Do not show prices, currency symbols, currency codes, phone numbers, street addresses, or maps.
- Security cards must be clearly fictional: invented vulnerability names, invented severity labels, and no real CVE identifiers, version numbers of real products presented as advisories, or instructions that facilitate wrongdoing. The section sells audits and patching help only.
- Every interactive element needs visible focus, an accessible name, and keyboard operation. Accordions use button plus region semantics with aria-expanded. The testimonial deck supports arrow buttons, keyboard arrows when focused, and swipe on touch.
- Motion values in the motion table are requirements. Implement stated durations, delays, staggers, and easings, and label approximations honestly in code comments.
- Honour prefers-reduced-motion: remove grain drift, split-character travel, scrubbed parallax, deck fanning, and smooth scrolling; keep accordion and deck state changes instant or near-instant.
- No consent banner, analytics prompt, chat widget, or newsletter popup may appear. Consent and preloader artefacts are excluded from genuine motion counts, although a brief branded intro stage is part of the design and must never block content.
- The page must remain readable with animation disabled: headlines, accordions in their first open state, statistics, awards, and testimonials all present in static markup.

## Replica Specification

The reference experience is a confident agency homepage with a playful finishing metaphor, a machine-assisted delivery story, and a surprisingly prominent security offering. Its rhythm is: dark hero, proof strip, manifesto, capabilities, work, statistics, security, awards, testimonials, closing call to action, footer. Sections are separated by generous vertical padding, eyebrow labels in mono uppercase, and headline sizes that regularly reach forty to eighty pixels, with a display treatment up to about one hundred and forty pixels in the closing area.

Capture honesty note: this specification was assembled from served markup, measured stylesheets, script literals, and rendered animation capture in a headless browser at desktop and mobile sizes. No live visual browsing session was used, so exact image crops, video content, canvas effects, and hover artwork are described as functional requirements rather than verified pixels. Rendered capture confirmed genuine visibility transitions on project thumbnails and testimonial arrows, plus background and shadow transitions on a testimonial card. Grain animation on the intro stage and any consent artefacts are excluded from the genuine count. Script-driven tweens that do not surface as browser animation events are labelled as script literals.

## §1 Palette and type

Palette, measured from stylesheet variables and utilities:

- Page black: #0a0c10 for the body background, with #0b0c10 for the intro stage and #040508 for the deepest panels.
- Pale ink: #e9eceb for primary text on dark and for pale panel backgrounds, with #ffffff for card surfaces and inverted text.
- Electric green accent: #00ff85, used for active labels, check marks, statistics highlights, and small glows. Use it as a signal colour, never as body text on white.
- Warm coral accent: #ff4b2f, with a lighter companion #ff6b50, used for severity labels, underline strokes, and hover warmth.
- Hairlines and shadows: #0000001a, #00000026, #00000040, and #00000080 for black at rising opacity; #ffffff1a and #ffffff80 for white at low and half opacity; #141b231a and #141b2333 for blue-black tinted shadows.
- Neutral placeholder grey: #d9d9d9.
- A bright blue #007aff appears only as a carousel library theme default; override it with the green accent so no stray blue survives in the finished build.

Typography:

- Primary sans: a clean grotesque in the style of a modern neo-grotesque, weights four hundred through seven hundred, system sans fallbacks, antialiased rendering.
- Mono face for eyebrows, labels, statistics captions, bubble chips, and footer meta: a neutral coding mono with monospace fallback, uppercase, letter-spacing around minus zero point zero four em on large labels and slightly positive on small eyebrows.
- Body base is large: about twenty pixels with normal line-height, because the page is poster-like. Small text is fourteen pixels, base text sixteen pixels, large text eighteen pixels.
- Headline scale: two rem, two point five rem, three rem, five rem, and eight point seven five rem steps appear in the stylesheet. The hero headline uses a fluid clamp from about forty-eight pixels to about one hundred and four pixels at nine viewport-width units. Section headlines commonly sit at forty pixels on mobile rising to forty-eight or eighty pixels on desktop. Accordion titles are forty pixels with normal line-height.
- Eyebrow labels use a fluid clamp from about ten pixels to about twelve point five pixels. Bubble chip text clamps from twelve pixels to sixteen pixels. A secondary display line clamps from about seventeen pixels to forty pixels.
- Split-character headlines wrap each character in spans for staggered reveals; preserve the full sentence for screen readers with an aria-label and hide decorative spans from assistive technology.

Layout tokens:

- Breakpoints: forty rem, forty-eight rem, sixty-four rem, eighty rem, ninety point zero six two five rem, ninety-six rem, and one hundred and twenty-five rem, with hover-capable and portrait-orientation variants.
- Cards use eight to sixteen pixel radii, testimonial cards use eight pixel radius with twenty-four to forty-eight pixel padding depending on breakpoint.
- Project thumbnails in list rows are fifty-six pixels square on mobile and eighty pixels square from the medium breakpoint, with eight pixel radius and overflow hidden.
- Round arrow buttons are forty, forty-four, then forty-eight pixels across the small and medium breakpoints, white fill, soft shadow, scaling to one hundred and ten percent on hover and ninety-five percent on active press.

## §2 Intro stage and header

The page opens with a brief intro stage: a dark full-viewport panel with animated film grain, a centred mono label in pale ink, and a progress or status line. Grain is two layered animations: a fast stepped drift of seven hundred milliseconds with three steps, infinite, translating between small percentage offsets, and a slow float of nine thousand milliseconds linear infinite through four gentle offsets. Both are decorative, pointer-transparent, and excluded from genuine motion accounting as loader artefacts, but they set the texture language for the hero. The intro must resolve within about two seconds, must never trap focus, and must be skippable by any key press or click. Under reduced motion it is removed entirely.

The header is fixed or sticky over the hero with a fictional wordmark on the left, navigation links for Work, About, and For Partners, and a pill call to action labelled with an invitation to talk. A menu button appears on smaller screens and opens a full-screen overlay menu with large links, a business enquiry label, the fictional contact address on the example domain, and social placeholder links rendered as text labels rather than real brand icons. Menu links roll or fade with staggered timing, the overlay background transitions background colour and shadow over four hundred milliseconds, and closing returns focus to the menu button. The header gains a solid background and shadow after scrolling past the hero, transitioning over four hundred milliseconds.

## §3 Hero

The hero is a dark stage with a mono eyebrow announcing the studio metaphor and a founding year written as a fictional plain number, a three-line headline at fluid display size combining human craft, machine assistance, and readiness for what comes next, a short supporting paragraph, and two calls to action: start a project and see the work. A row of machine-stack chips lists three fictional tool names as text labels with small status dots; do not use real product names or logos. A repeated marquee or ticker line may run beneath the hero with the studio slogan, pausing on hover and under reduced motion.

Around the hero stage, four floating label bubbles with checkbox squares anchor near a central ring or orbit graphic. On wide screens the bubbles sit roughly thirteen rem left and four point five rem right of centre, with vertical offsets between minus five point three rem and plus six point six rem. In the stacked layout below sixty-four rem or in portrait, offsets tighten to eleven rem and three rem. On phones below forty rem, offsets tighten further to eight rem and two rem, chip padding shrinks to fourteen pixels horizontal and six pixels vertical, and checkbox squares shrink to eight pixels. Bubble positions are updated per frame by script with connector lines; the stylesheet anchors are the no-script fallback. Bubbles fade and scale in with staggered script timing and must not overlap the headline at any tested width.

Hero entrance choreography uses split characters rising with rotation, supporting copy fading up, and calls to action staggering in. Script literals across the page cluster around durations of two hundred and fifty to one thousand two hundred milliseconds, exponential and power easings, and staggers of twenty to one hundred and fifty milliseconds. The hero sequence should complete within about one thousand eight hundred milliseconds of the intro resolving.

## §4 Proof strip and manifesto

Beneath the hero, a proof strip lists five short claims as stacked rows or a horizontal ticker: a first prototype within a day, design systems that ship, machine agents in production, design and engineering in one team, and founder-led delivery. Each claim is a headline-sized line with a small index number, revealing on scroll with a scrubbed or once-only rise. Keep claims fictional and unquantified beyond plain words.

The manifesto section pairs a large quotation mark with a two-to-three-line statement about craft surviving automation while studios that adopt better tools pull ahead, written fresh for this build. A mono ticker line with the studio name and slogan separates the manifesto from capabilities. The statement words reveal with a scroll-scrubbed opacity ramp so reading pace follows scroll pace; under reduced motion the full statement is simply visible.

## §5 Capabilities accordion

A section eyebrow and a two-line headline introduce four capabilities, followed by a paragraph positioning the studio as a growth partner rather than a toolbox. The four fictional capability rows are: human-led design, machine-accelerated delivery, workflow agents, and embedded engineering. Each row is an accordion with a forty-pixel title, a tag list such as interface design, motion, identity, and prototyping on the first row, and a body paragraph of two to three invented sentences.

Accordion expansion animates grid-template-rows from zero fraction to one fraction over five hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1), while opacity fades over four hundred milliseconds with the default ease. Only one row is open at a time on desktop; on mobile allow independent toggling if that prevents content jumping. The active row title shifts colour toward the green accent or coral underline, and a plus icon rotates to a cross. Keyboard users can tab to each row button, toggle with Enter or Space, and move between rows with arrow keys.

## §6 Recent work

A work section introduces recent projects with a headline, a supporting sentence, and a view-all link. Project rows or cards show a thumbnail placeholder, a fictional project name, sector tags, and a view-project affordance. List thumbnails are fifty-six pixels square rising to eighty pixels, with eight-pixel radius, and their visibility transitions over three hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1) as rows enter or filter; rendered capture confirmed fifteen such thumbnail transitions plus four further visibility transitions on related elements, making this the anchor genuine motion family for the build.

Hovering a project row scales the thumbnail image placeholder slightly, slides an arrow, and brightens the row background over four hundred milliseconds. Filtering, if implemented, must keep the visibility transition and announce result counts politely. Do not invent real client names; use fictional product names with sector labels such as finance platform, creator tools, health dashboard, and commerce system.

## §7 Why us and statistics

A pale or dark band asks why this studio, with a two-line headline about being the right partner for what comes next and a paragraph contrasting bolted-on automation with a rebuilt practice. Three statistics anchor the band: a multiplier for faster delivery written with a multiplication sign, a full percentage for human creative direction, and a one-day figure for first prototype. Each statistic has a small caption above or below, counts up or reveals on scroll, and uses green accent numerals on dark or black numerals on pale.

Four principle cards follow: machine-first rather than machine-added, design and engineering together, momentum without shortcuts, and building for the long term. Each card has a title, two invented sentences, and a subtle border that brightens on hover over eight hundred milliseconds with cubic-bezier(0.2, 0.8, 0.2, 1) across background, shadow, and border colour. Cards reveal with staggered rises as the band enters the viewport.

## §8 Security section

A security section with a mono eyebrow and a two-line headline about holes found, patched, and finished offers an audit call to action. An introductory paragraph explains, in fictional terms, that serious flaws in common web stacks were disclosed recently and that the studio finds exposure before attackers do. Three advisory cards follow, each with a fictional date, a severity label in coral, an invented vulnerability nickname, a one-sentence description, and a fixed-in line written without real product version claims. Severity labels use words such as critical and high with plain invented scores only if clearly fictional.

Below the cards, four service rows describe exposure audit, emergency patching, compromise check, and hardening for next time, each with one invented sentence. The section must read as defensive help only: no exploit detail, no proof-of-concept language, no real identifiers. Cards hover with background and shadow transitions over four hundred milliseconds, and severity chips pulse subtly only under no-preference motion settings.

## §9 Awards and testimonials

An awards section lists six fictional recognitions in rows: award body placeholder name, honour label, and year written as a plain number. Rows reveal with staggered fades and a hairline sweep. Do not use real award programme names; invent bodies such as a fictional design index, a fictional interface annual, and a fictional studio showcase.

Testimonials use a fanned three-card deck from the small breakpoint upward, with perspective of twelve hundred pixels, preserve-3d transforms, and backface hidden. The centre card is solid white with a deep shadow, twenty-five pixel vertical offset, sixty-five pixel blur, and dark text. Side cards are frosted translucent white with lighter shadow and reduced opacity. Card background, shadow, border, and opacity transition over eight hundred, eight hundred, eight hundred, and six hundred milliseconds respectively, all with cubic-bezier(0.2, 0.8, 0.2, 1). Slide transform timing uses the same easing with hardware acceleration hints. Rendered capture confirmed a testimonial card background and shadow transition of four hundred milliseconds with the default ease in the stacked state, plus visibility transitions of three hundred milliseconds on previous and next arrows.

On phones below forty rem the deck becomes a plain cross-fade: one white card at a time, no perspective, no fanned neighbours, shared card height equal to the tallest quote so the fade is the only movement, and a soft shadow. Under reduced motion slide transition duration collapses to one millisecond. Each testimonial is an invented quote of two to four sentences, an invented person name, and an invented role at an invented company. Five testimonials cycle, duplicated in markup only if the carousel implementation requires loop clones, with clones hidden from assistive technology.

Arrow buttons are round, white, shadowed, forty to forty-eight pixels, scaling to one hundred and ten percent on hover and ninety-five percent on press, with colour inverting to white on black. Their visibility transitions over three hundred milliseconds as the deck initialises.

## §10 Closing call to action and footer

The closing section opens with a mono eyebrow asking whether the visitor is ready, then a huge two-line headline inviting them to smooth something out with the studio, written fresh. A primary start-a-project button and an alternative contact line with the fictional address on the example domain follow. Social placeholder links appear as text labels. The footer carries a giant studio wordmark at display size, a copyright line with a fictional year and company suffix, a privacy link, and repeated social labels. A back-to-top control may appear after scrolling, transitioning transform and position over two hundred milliseconds.

Two video placeholder regions belong to the page story, one near the hero or manifesto and one near the closing section, each labelled as a studio film placeholder with a play button and a note that the build ships without external media. If a real video element is used with a generated local source, it must be muted, looped, playsinline, poster-first, and paused under reduced motion and when off-screen.

## §8A Motion Table

Source labels use this trust order: CDP rendered first, then CSS measured, then JS literal. Rows marked untriggered were measured in code but not confirmed in rendered capture during this pass, and must be implemented as specified while being described honestly as untriggered in any audit.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll into view and list initialisation | Project thumbnails, visibility | Hidden to visible | 300ms, no delay | cubic-bezier(0.4, 0, 0.2, 1) | Rows reveal as section enters | Plain CSS transition; no library needed | Instant visibility | CDP rendered, fifteen events |
| 2 | Deck initialisation | Testimonial previous and next arrows, visibility | Hidden to visible | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS; no library needed | Instant | CDP rendered, two events |
| 3 | Deck state change | Testimonial card, background colour and shadow | Frosted translucent to solid white with deep shadow | 400ms in stacked state | ease | None | Plain CSS | Instant | CDP rendered, two events |
| 4 | Hover and press | Round arrow buttons, transform and colour | Scale 1 to 1.1 on hover, 0.95 on press, colours invert | 300ms | ease-out family, cubic-bezier(0, 0, 0.2, 1) rendered | None | Plain CSS | Colour change only | CDP rendered visibility plus CSS measured scale |
| 5 | Intro stage | Grain layer, transform | Small percentage offsets cycling | Drift 700ms steps(3, end) infinite, float 9000ms linear infinite | steps and linear | None, fixed stage | CSS keyframes | Grain static or removed | CSS measured, excluded from genuine count as loader artefact |
| 6 | Hero entrance | Split headline characters, transform and opacity | Offset and rotated to place | About 900ms, stagger 20ms to 80ms | expo.out and power2.out family | None | GSAP; free alternative is WAAPI with computed delays | Headline visible | JS literal |
| 7 | Hero entrance | Supporting copy and calls to action, transform and opacity | translateY offset and opacity 0 to place | 400ms to 800ms, delays 30ms to 250ms | power2.out | None | GSAP; free alternative is CSS transitions | Copy visible | JS literal |
| 8 | Scroll | Manifesto words, opacity | Dim to full word by word | Scrubbed to scroll position | none, scrub true | ScrollTrigger scrub | GSAP ScrollTrigger; free alternative is IntersectionObserver threshold ramp | Full opacity | JS literal |
| 9 | Scroll into view | Proof strip rows and section headlines, transform and opacity | translateY offset and opacity 0 to place | 550ms to 1100ms, stagger 40ms to 120ms | power2.out, expo.out | Once at viewport entry | GSAP; free alternative is IntersectionObserver plus CSS | Visible | JS literal |
| 10 | Accordion toggle | Accordion body, grid-template-rows and opacity | 0fr and opacity 0 to 1fr and opacity 1 | Rows 500ms, opacity 400ms | cubic-bezier(0.4, 0, 0.2, 1) and ease | None | Plain CSS grid animation | Instant open | CSS measured |
| 11 | Hover | Principle and security cards, background, shadow, border | Resting border to brightened state | 800ms principle cards, 400ms security cards | cubic-bezier(0.2, 0.8, 0.2, 1) and ease | None | Plain CSS | Instant | CSS measured |
| 12 | Reveal | Media and image placeholders, filter, opacity, transform | Blurred, transparent, scaled to sharp and placed | Filter 1800ms, opacity 1500ms, transform 1800ms | cubic-bezier(0.1, 0.9, 0.2, 1) and ease-out | Once at viewport entry | Plain CSS transitions | Sharp and visible | CSS measured |
| 13 | Slide change, small screens and up | Testimonial deck cards, transform, background, shadow, border, opacity | Side frosted card to centre solid card | Background, shadow, border 800ms, opacity 600ms | cubic-bezier(0.2, 0.8, 0.2, 1) | None | Swiper creative effect; free alternative is a custom transform deck | Cross-fade at 1ms | CSS measured |
| 14 | Slide change, phones | Testimonial card, opacity | One card fades to next at shared height | Library fade duration, height fixed to tallest quote | ease family | None | Swiper fade; free alternative is opacity toggle | 1ms duration | CSS measured |
| 15 | Menu open and close | Overlay menu, background, shadow, link stagger | Transparent to solid, links rise | 400ms background and shadow, link stagger about 70ms | ease and power2.out | Locks body scroll | GSAP or CSS; free alternative is CSS transitions | Instant overlay | CSS measured plus JS literal |
| 16 | Header scroll state | Header background and shadow | Transparent to solid | 400ms | ease | After hero threshold | Plain CSS class toggle | Instant | CSS measured |
| 17 | Back-to-top appearance | Control transform and position | Offset hidden to placed | 200ms | ease family | After scroll threshold | Plain CSS | Instant | CSS measured |
| 18 | Bubble float | Hero label bubbles and connectors, transform | Anchored positions with gentle per-frame drift | Continuous, script updated | Linear interpolation per frame | None | Custom script; free alternative is CSS keyframe float | Static anchors | CSS measured anchors, JS literal updates, untriggered in capture |
| 19 | Statistics reveal | Numerals, count or clip reveal | Zero or clipped to final figure | About 1200ms to 1800ms, stagger about 150ms | expo.out | Once at viewport entry | GSAP; free alternative is WAAPI count with text update | Final figures shown | JS literal |
| 20 | Carousel auto-advance | Testimonial deck index | Centre card advances | Delay about 1500ms in script literals, pause on hover and focus | Deck easing above | None | Swiper autoplay; free alternative is setInterval with pause controls | No auto-advance | JS literal, untriggered in capture |
| 21 | Consent notice | Notice entrance, opacity and transform | translateY 12px and opacity 0 to place | 400ms | ease-out | None | CSS keyframes | Not present in build | CSS measured, excluded artefact, must not be built |

Script literal clusters to respect as a family: durations of two hundred, two hundred and fifty, two hundred and eighty, three hundred, three hundred and fifty, four hundred, four hundred and fifty, five hundred, five hundred and fifty, six hundred, eight hundred, nine hundred, one thousand, one thousand one hundred, one thousand one hundred and fifty, one thousand two hundred, one thousand four hundred, and one thousand eight hundred milliseconds; easings power1, power2, power3, and power4 in out, in, and in-out forms, expo out and in-out, back out with overshoot two point two for small pops, and none for scrubbed work; staggers of twenty, twenty-five, forty, seventy, eighty, one hundred and twenty, and one hundred and fifty milliseconds; delays of thirty, fifty, sixty, seventy, ninety, one hundred and sixty, two hundred and fifty, one thousand one hundred, one thousand two hundred, one thousand five hundred, one thousand eight hundred, and three thousand milliseconds for staged sequences. A fifteen-second delay literal belongs to a long idle or reminder timer and must not block content.

## Responsive

At three hundred and ninety by eight hundred and forty-four, rendered capture showed the hero heading at about thirty-six point four pixels, no horizontal overflow, and the stacked testimonial cross-fade layout. Below forty rem, bubbles use the tight phone anchors, accordion titles must not wrap awkwardly, statistics stack vertically, and award rows wrap honour labels beneath body names. Between forty and sixty-four rem, the testimonial deck fans with reduced side-card offset, capabilities remain single column, and work rows keep eighty-pixel thumbnails. Above sixty-four rem, hero bubbles use wide anchors, capabilities may pair the intro column with the accordion column, and statistics sit in three columns. Above eighty and ninety-six rem, increase section padding and headline size rather than stretching line lengths beyond about seventy characters for body copy. Portrait orientation uses the stacked bubble layout even on wide tablets. Short landscape viewports reduce hero padding and hide the ticker so calls to action remain visible.

## What does not exist

There is no pricing table, no checkout, no account system, no blog index, no search, no map, no live chat, no newsletter form, and no light theme toggle. There are no real client logos, no real award badges, no real product names in the machine-stack chips, and no real security identifiers. The intro grain stage is not a blocking preloader with a percentage gate. Any build that adds these elements, or that presents fictional statistics and advisories as real, has drifted from the specification.

## Build

Structure the build as one page with components for intro stage, header and overlay menu, hero with bubbles, proof strip, manifesto, capabilities accordion, work list, statistics and principles, security cards and services, awards, testimonial deck, closing call to action, and footer. Keep testimonials, capabilities, projects, awards, and advisories in data arrays rendered into semantic markup so counts and labels stay consistent.

Implement split-character and split-word reveals with runtime wrapping that preserves accessible text. Use an animation library timeline for hero and section reveals, scroll-triggered once-only reveals for rows and cards, and a scrubbed opacity ramp for the manifesto. Provide a free-alternative path in code comments: IntersectionObserver plus CSS transitions for reveals, WAAPI for character stagger, and native scrolling instead of smooth-scroll smoothing.

Implement the testimonial deck as a three-position transform system on larger screens and an opacity cross-fade on phones, sharing one index state, arrow controls, keyboard support, swipe support, pause on hover and focus, and a polite live region announcing the current testimonial author. Clone slides only for looping and hide clones from assistive technology.

Implement accordions with button semantics, aria-expanded, aria-controls, and region labelling. Animate with the grid-rows technique and measure nothing in script. Keep the first capability open by default so static and no-script states show real content.

Use placeholder boxes with gradients from the measured palette, visible labels, and correct aspect ratios for covers, portraits, and video regions. Load no external images, fonts beyond a system or self-hosted grotesque and mono pairing, or third-party widgets. All animation code checks reduced-motion preference at runtime.

## Verify

Verify at nineteen hundred and twenty by one thousand and at three hundred and ninety by eight hundred and forty-four. Confirm no horizontal overflow, hero heading near thirty-six point four pixels on the mobile viewport, bubbles clear of headline text, accordion titles on one line where space allows, and the testimonial deck fanned on desktop but cross-fading on phones.

Verify motion with browser animation inspection: project thumbnails and testimonial arrows must show visibility transitions of three hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1), and a testimonial card must show background and shadow transitions. Confirm accordion expansion at five hundred milliseconds for rows and four hundred milliseconds for opacity, deck card transitions at eight hundred and six hundred milliseconds, and reduced-motion collapse of deck and grain animation.

Verify interaction: menu open and close with focus return, accordion keyboard operation, deck arrows, keyboard arrows, swipe, pause on hover, work row hover, security card hover, closing call to action, and contact address behaviour. Verify contrast of pale ink on black, black on white cards, green accent used only as a signal, and coral severity labels paired with text rather than colour alone.

Verify content hygiene: search the finished page for real company names, real award bodies, real product names, real vulnerability identifiers, currency symbols or codes, phone-number patterns, and any non-English copy. Confirm every person, client, statistic, award, and advisory is fictional, every media region is a labelled placeholder, and the contact address uses the example domain without a trailing full stop glued to it.

Final honesty check: if any motion row could not be triggered during verification, record it as untriggered with the reason, rather than claiming it was observed. Intro grain, consent, and spinner artefacts never count as genuine design motion.
