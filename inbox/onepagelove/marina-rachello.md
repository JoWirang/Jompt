---
title: Elena Voss Portfolio
sourceUrl: https://marinarachello.com
siteType: Portfolio
author: tole
tags: portfolio, designer, editorial, marquee, accordion
---

# Elena Voss Portfolio

## Role

You are a front-end developer and interaction designer rebuilding a single-page personal portfolio for a fictional digital product design lead named Elena Voss. Build the page from this specification alone. Every name, employer, place, project, and sentence below is fictional placeholder content written for this replica; keep the structure, proportions, colour blocking, typography character, and motion behaviour, and do not substitute real brands or real people.

Motion evidence note: rendered capture was completed at 1440×900 and 390×844. Section §8A marks which rows were observed in that capture; script-driven behaviour that produces no animation event keeps its measured script values, and anything unmeasured is marked “not recorded”.

## Goal

Produce one long, bold, editorial scrolling page that introduces the designer with an oversized two-line greeting, shows eight wide project snapshots in a scroll-driven horizontal track, lists four career stops in an endlessly drifting horizontal strip, presents seven expandable skill rows beside a sticky heading, states personal likes and dislikes in huge centred type, and ends with a fixed red footer revealed at the page bottom under a giant scrolling farewell marquee. The page should feel confident, warm, and typographic rather than corporate: flat colour fields, almost no cards, shadows, or rounded corners, and type doing nearly all of the visual work.

## Rules

- One page only. No routing, no separate project pages, no blog, no shop, no login, and no contact form.
- No top navigation bar, logo lockup, hamburger menu, or hero buttons. The only links are a skip link at the very start and three contact links in the footer.
- Use flat colour sections stacked edge to edge with no gaps, dividers, or drop shadows between them, except where this specification explicitly calls for a hairline rule.
- Media must be labelled placeholder boxes, never stock photography and never hot-linked images. Each project snapshot is a wide placeholder panel with a short fictional caption label inside it.
- Email and profile links must use a `.example` address, for example `hello@elenavoss.example` and `https://profile.elenavoss.example`. Never use a real domain for fictional links.
- Do not add a cookie banner, consent popup, newsletter modal, chat widget, preloader, custom cursor, or back-to-top button. None of those exist on this page.
- Respect `prefers-reduced-motion`: title reveals become instant and fully visible, the farewell marquee stops, the career strip stops drifting, the greeting word stops cycling, and the snapshot track becomes a plain horizontally scrollable row.
- Keep the page accessible: one `h1`, section headings in order, visible focus states, accordion rows operable by keyboard with `aria-expanded`, decorative duplicate content hidden from assistive technology, and meaningful alternative text on every placeholder panel.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as flat fields rather than gradients:

- Signal red `#e84025` — the dominant brand colour: hero background, career heading, skills section family, footer background, and accent words in the likes section.
- Slightly deeper red-orange `#e8472a` — the skills section background field, close enough to the signal red to read as the same family but measurably distinct.
- Warm beige `#f2ede4` — primary light text on red and dark fields, skill names, and the first farewell word.
- Pure white `#ffffff` — small supporting text on red, accordion body copy, and the mobile hero name line.
- Charcoal `#2a2a2a` — the project snapshots section background on desktop.
- Near-black `#1a1a1a` — the greeting line, skills heading, career names, the second farewell word, and the mobile snapshots background. The likes section background is a very dark grey a shade darker than the charcoal, described in words only.
- Light grey `#d5d5d5` — the career section background field.

Hairlines are translucent white on red and a muted warm grey on the light career field; describe those in words rather than adding more hex values.

Typography is a two-family system. Display type is a warm, slightly quirky old-style serif with soft bracketed serifs, used regular for the hero name line and the likes text, bold for the greeting line, section headings, and farewell words, and bold italic for the career heading and the mobile snapshots heading. Body and interface type is a clean humanist sans-serif in light (300), regular (400), medium (500), and bold (700) weights. Never name proprietary typefaces in code comments or visible copy; pick freely available equivalents with the same character.

Scale is extreme and fluid. The hero title is sized by script to fill the available width, clamped between roughly 48px and 288px on desktop and 32px minimum on small screens, with a tight 0.88 line-height and slight negative letter-spacing. Section headings use a fluid clamp from about 56px to 112px at 1.05–1.12 line-height. Skill names are about 50px light sans on desktop. Career names are bold sans up to about 80px. The farewell marquee words are viewport-scaled at about 26vw. Small text sits at 12–18px: 14px light for the hero topline and bio, 12px for career metadata and copyright, 18px medium for footer links.

## §2 Hero introduction

The first section fills at least the full viewport height on desktop (`100svh`) with the signal red field and hidden overflow. There is no imagery in the hero at all; the type is the image.

At the very top, an absolutely positioned topline row sits 24px from the top and both edges, split left and right with baseline alignment. Left, in 14px light white at about 60% opacity: “Digital Product Design Lead”. Right, right-aligned in the same style: “Currently at Northwind Brand Studio”.

Below it, starting around 14vh from the top with narrow side padding, the `h1` occupies the full width in two stacked lines. Line one, regular serif in warm beige, reads “Elena Vos-” on one unbroken line. Line two, bold serif in near-black with tighter tracking, is a single greeting word, defaulting to “hello!”. The hyphen at the end of line one is deliberate: the name visually runs into the greeting. A fitting script measures both lines, including the widest greeting word in the rotation list, and scales the title font size so the wider line exactly fills the available width, recalculating on resize and after fonts load.

The bio block is anchored to the bottom-right corner, right-aligned, maximum about 340px wide on large screens (about 200px at intermediate widths), in 18px light beige at 1.55 line-height. Two short paragraphs: first, “I am a visual designer with a product mindset. I love to work at the intersection of craft, research and strategy — from shaping the vision to seeing it built.” Second, “I am currently part of the Experience and Innovation team at Northwind in Riverton.” Paragraphs are separated by about 16px.

On desktop, hovering the title cycles the greeting word through greetings in many languages — for example “ciao!”, “hola!”, “bonjour!”, “hallo!”, “olá!”, “merhaba!”, “namaste!”, “aloha!”, “shalom!”, “jambo!” — swapping the word every 140ms, and leaving the title restores “hello!”. The name line never changes during the cycle, and the title is pre-fitted to the widest word so the layout does not jump. On mobile there is no hover, so the cycle runs automatically: “hello!” rests for 3000ms, then the greeting list plays through at 150ms per word, then rests again, looping. Reduced-motion users always see the static “hello!”.

## §3 Project snapshots track

The second section is a charcoal field with generous top padding (about 180px on desktop) and no visible heading on desktop. It contains eight wide project snapshot panels in a single horizontal track. Each panel is a labelled placeholder box with a roughly 2560×1498 aspect ratio (about 1.71:1), capped at 900px wide and 92vw, labelled inside with a fictional project caption such as “[Placeholder: harbour retail associate app]”, “[Placeholder: private markets website]”, “[Placeholder: network platform dashboard]”, “[Placeholder: clinic imaging interface]”, “[Placeholder: pet care shopfront]”, “[Placeholder: number verification flow]”, “[Placeholder: savings banking app]”, and “[Placeholder: news media layouts]”. Panels sit vertically centred in the viewport-height stage with gaps of about 32–48px and side padding of about 24–48px. There are no captions, titles, dates, or links under the panels; the image area alone carries each project.

On desktop the section is taller than the viewport by exactly the horizontal distance the track needs to travel. A sticky stage pins at the top for the full viewport height while the visitor scrolls vertically, and scroll progress maps linearly onto the track's horizontal offset, so the eight panels glide sideways as the page scrolls down, then release into the next section. The mapping is direct and scrubbed — no easing, no snapping, no autoplay — recalculated on scroll, resize, and image load via animation frames.

On mobile (768px and below) the scroll-jacking disappears. A bold italic red serif heading appears instead — “Some things / that I have / designed” across three lines at about 48px — above a native horizontal swipe carousel on a near-black field. Cards are about 72vw wide, centre-snapping with mandatory scroll snap, hidden scrollbar, and side padding that centres the first card. The set loops seamlessly: clones of the full set are placed before and after the originals, and scrolling past either end silently jumps by one set width so the carousel feels endless.

## §4 Career strip

The third section sits on the light grey field with about 180px of vertical padding on desktop and a 10px signal-red bottom border. Its heading is bold italic serif in signal red, fluid up to about 112px, three lines: “The places that / shaped the designer / I am today”, padded about 32px from the left edge with about 100px of space below it.

Under the heading, a horizontal strip of career cards drifts left continuously and loops seamlessly. There are four unique stops, duplicated once to make eight cards so the loop can wrap. Each card is separated by a thin warm-grey left border, padded about 16px top, 32px right, 28px bottom, 24px left, minimum height about 240px, with content pushed to the top and bottom edges. At the top of each card, small 12px light metadata at half opacity, for example “2012 – 2016 / Portside”. At the bottom, the employer name in bold sans up to about 80px, near-black, tight tracking, never wrapping, prefixed with its number: “1. Fern Studio”, “2. Atlas and Theory”, “3. Pennywise Bank”, “4. Northwind”. The fictional dates and cities are “2012 – 2016 / Portside”, “2016 – 2019 / Riverton”, “2019 – 2022 / Riverton”, and “2022 – Present / Riverton”. Gaps between cards are about 100px.

The drift runs only while the strip is at least 20% visible, advancing about 1.2px per animation frame and wrapping by one set width; it pauses off-screen and never runs under reduced motion. There is no hover pause, no drag, and no click behaviour on the cards. On mobile the section's large vertical padding collapses to the standard mobile section padding and the heading drops to about 48px, but the strip keeps drifting.

## §5 Skills accordion

The fourth section is the deeper red-orange field with about 80px vertical and 48px horizontal padding on desktop. Inside, a two-column grid with a 48px gap: the accordion list occupies the left column and the heading the right column. The heading, “What I am / good at” over two lines, is bold serif in near-black, fluid up to about 112px, right-aligned, and sticky at the section's top padding so it stays in view while the list scrolls past. Its reveal is opacity-only, without the upward slide other headings use.

The list has a translucent white top hairline, and each of the seven items ends with a matching bottom hairline. Each row is at least about 130px tall on desktop with 32px vertical padding, the skill name in 50px light beige sans on one line at the left, and a 40px square toggle button at the right holding a 24px plus icon placeholder. Clicking anywhere on a row opens that item and closes all others — a strict single-open accordion. The open item shows a body paragraph under the row, 14px light white at 1.6 line-height, maximum about 480px wide, with 24px bottom padding, and its icon swaps to a minus. Opening and closing is instant: the body is shown or hidden with no height animation, fade, or slide. The toggle carries `aria-expanded` and an expand/collapse label.

The seven fictionalised skills, in order, are: “Digital Product Design”, “Visual Design”, “Design Systems”, “Strategic Thinking”, “Research and Discovery”, “Client Leadership”, and “AI-Assisted Design Practice”. Each body is two to three sentences of invented first-person copy in the same register, for example for the first: “End-to-end product work: research, ideation and strategy, design and prototyping, testing and validation, handoff and development — from initial vision through to production-ready outcomes.” Write equivalent original sentences for the other six; do not copy real portfolio text. All items start closed.

At 820px and below the grid collapses to one column: the heading becomes static, left-aligned, about 40–64px, above the list; skill names shrink to roughly 16–21px and may wrap; rows shorten to about 24px vertical padding. Section padding becomes about 60px vertical and 24px horizontal.

## §6 Likes and dislikes

The fifth section is a very dark grey field, centre-aligned, with about 180px top padding, bottom padding of at least 180px or 32vh, and fluid side padding up to about 80px. A visually hidden heading names the section for assistive technology; visually, two stacked text blocks carry it, separated by about 48px.

Each block is one flowing paragraph in regular serif, fluid from about 56px to 112px at 1.12 line-height, warm beige, centred, wrapping naturally across the width. The opening words are signal-red italic accents: “I love” begins the first block and “I hate” the second. The listed items switch to the sans-serif family at regular weight inside the same paragraph, comma-separated, ending with a full stop. Fictionalised content: “I love pixels and sticky notes, silence, getting to know good people, documentaries, plants that are hard to kill, solving complex problems, my dog Biscuit.” And: “I hate coriander, slow walkers, being late, clusters of small holes, cruelty, and small-mindedness.” There are no icons, images, bullets, or links in this section, and no hover behaviour.

## §7 Fixed footer and farewell marquee

The footer is fixed to the bottom of the viewport behind the main content, on the signal red field, initially non-interactive. A transparent spacer after the last section reserves exactly the footer's height, so as the visitor scrolls to the very bottom the main content slides away and the red footer is revealed underneath, at which point it becomes interactive. The reveal is scroll-position driven with no fade or slide of its own; the spacer height is kept in sync on resize and font load.

Inside the footer, a marquee track runs the full width, overflowing hidden, with four repetitions of a word pair in bold serif at about 26vw, baseline-aligned, never wrapping: “Thank you” in warm beige followed by “Bye” in near-black, each pair separated by a space. The track animates leftward by half its width over 16000ms, linear, infinite, so the farewell scrolls endlessly. Under reduced motion the marquee is static.

Below the marquee, three centred contact links stack vertically in 18px medium beige sans at double line-height, underlining on hover and focus: “Don't be shy, say hi! →” linking to `mailto:hello@elenavoss.example`, “Check my profile ↗” linking to `https://profile.elenavoss.example`, and “Download my CV ↓” linking to a placeholder document on the same `.example` domain. At the very bottom, a 12px beige copyright line at half opacity: “© 2026 Elena Voss”. Footer padding is about 48px top and 20px bottom; links have about 40px top padding and 48px side padding on desktop, 24px on mobile.

## §8A Motion Table

Rendered capture (1440×900 desktop, 390×844 mobile) recorded 10 genuine desktop and 11 genuine mobile animation events, with no loader, consent, or popup artifacts among them. Rows marked “CDP” below were observed in that capture with the stated duration and easing; rows driven by script intervals or scroll position produce no animation event, so they keep their measured script values and are labelled as such. Anything not measured is marked “not recorded” rather than estimated.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Section titles entering viewport (20% visible, −5% bottom margin) | Fade from opacity 0 and rise 24px to rest, once only | 700ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP desktop + mobile: paired transform and opacity transitions on the hero title, career heading, both likes blocks, and (mobile) the snapshots heading; script threshold |
| Skills heading entering viewport | Opacity fade only, no rise | 700ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP desktop: opacity transition only, no transform event; mobile instance not recorded in capture |
| Skip link on focus | Slides down from −150% vertical offset to rest | 350ms | cubic-bezier(0.33, 1, 0.68, 1) | Measured stylesheet |
| Hero greeting, desktop hover | Word swaps through multilingual greetings, restores on leave | 140ms per word | Step change, no easing | Script literal; no CDP animation event (text swap) |
| Hero greeting, mobile automatic | Rests on default word, then cycles the greeting list, looping | 3000ms rest, 150ms per word | Step change, no easing | Script literal; no CDP animation event (text swap) |
| Snapshots track, desktop scroll | Sticky stage; vertical scroll progress maps linearly to horizontal track offset | Scroll-scrubbed, no fixed duration | Linear mapping | Script behaviour; no CDP animation event (scroll-driven) |
| Snapshots carousel, mobile swipe | Native horizontal scroll, centre snap, seamless loop jump at ends | User-driven | Native scroll physics, not recorded | Script + stylesheet |
| Career strip while ≥20% visible | Continuous leftward drift, wraps by one set width | About 1.2px per animation frame | Linear | Script literal; no CDP animation event (frame-driven) |
| Skills accordion row click | Body shows/hides instantly, single-open, icon swaps plus/minus | Instant, 0ms transition | None | Script behaviour; not exercised in capture, no transition measured |
| Footer farewell marquee | Track translates 0 to −50% width, infinite | 16000ms per loop | Linear | CDP desktop + mobile: running infinite animation, 16000ms, linear |
| Footer reveal at page bottom | Fixed footer uncovered by scrolling; interactivity switches on at the bottom | Scroll-driven, no fixed duration | None | Script behaviour |
| Footer link hover/focus | Underline appears | Not recorded | Not recorded | Stylesheet state only |
| Hero title fitting on resize/font load | Font size recalculated to fill width | Not recorded | Not recorded | Script behaviour |

No other animations exist. In particular there is no page-load intro sequence beyond the title reveal, no parallax beyond the snapshots scrub, no hover scaling on project panels, and no animated counters. A measured 5000ms carousel interval token exists in the design tokens but no behaviour using it was observed, so do not implement an auto-advancing carousel.

## Responsive

Measured breakpoints from the stylesheet: 1024px (larger bio and career names), 821px/820px (skills grid collapse), and 769px/768px (the main mobile switch). The 1440×900 and 390×844 viewports were rendered in capture; the rules below combine that with the measured stylesheet and script paths.

At 768px and below: the hero becomes a normal flow column with 24px side padding; the employer half of the topline is hidden, leaving only the role; the title sits statically in flow with the name line in white; the bio moves below the title with a large top margin (about 180px), right-aligned, maximum about 267px or two-thirds width, 14px white. The snapshots section gains its red italic heading and becomes the swipe carousel described above. Career and likes sections swap their 180px padding for 100px mobile section padding with 24px side padding; the career heading is about 48px. The likes text keeps its fluid scale with 24px side padding. The footer keeps its fixed reveal and marquee, with tighter link padding.

Honest limits: only the 1440×900 and 390×844 viewports were rendered; intermediate widths are inferred from measured rules rather than visually verified. Tablet behaviour around 768–1024px follows the stylesheet rules above but was not seen. The hero title fitting at very narrow widths is not verified. Landscape phones, ultrawide monitors, and print layout are not recorded. Touch behaviour follows the mobile script paths only, not a physical device.

## What does not exist

- No navigation bar, menu, logo, search, or breadcrumb anywhere.
- No hero image, portrait, video, illustration, or call-to-action button.
- No project titles, case-study links, client logos, testimonials, awards, statistics, or pricing.
- No about-page, blog, newsletter signup, contact form, map, or social icon row; contact is three text links only.
- No cookie banner, consent dialog, popup, modal, toast, preloader, custom cursor, scroll progress bar, or back-to-top control.
- No dark-mode toggle, language switcher, or theme settings; the colour fields are fixed.
- No footer sitemap, legal links, or secondary footer columns; only the marquee, three links, and the copyright line.
- No hover effects on project panels, career cards, skill rows (beyond the click), or likes text.

## Build

Build a single static page with semantic sections in this order: skip link, hero, snapshots, career, skills, likes, spacer, fixed footer. Use CSS custom properties for the seven palette colours, the two type families, the 700ms and 350ms durations, and the shared easing curve so the motion system stays consistent. Implement the hero title fitter by measuring the widest greeting word and scaling the font size to the container, clamped as specified, rerunning on resize and font load. Implement the greeting cycle with intervals at the exact measured timings, gated by viewport width and reduced-motion preference. Implement the snapshots desktop scrub by sizing the section height to viewport height plus horizontal travel, pinning the stage with sticky positioning, and mapping scroll progress to track offset inside animation frames; swap to the cloned looping swipe carousel at mobile widths. Implement the career drift with an animation-frame loop gated by an intersection observer at 20% visibility, wrapping by one set width, with the duplicated set hidden from assistive technology. Implement the accordion as single-open with instant show/hide and correct `aria-expanded` state. Implement the footer as fixed behind the content with a height-matched spacer, toggling interactivity only at the page bottom. Keep all placeholder panels as labelled boxes with aspect-ratio sizing and alternative text; do not fetch external images. The only external resources allowed are the two type families.

## Verify

- Hero fills the viewport on desktop, topline split left/right, two-line title fills the width without wrapping or overflow, bio anchored bottom-right.
- Hovering the desktop title cycles greetings at a rapid step and restores the default word on leave; on a narrow viewport the cycle runs automatically after a three-second rest.
- Scrolling through the snapshots section pins the stage and moves all eight panels sideways in proportion to scroll, releasing cleanly into the career section with no jump or gap.
- On mobile the snapshots heading appears, cards centre-snap at about 72vw, and swiping past either end loops seamlessly.
- Career cards drift left only while visible, wrap without a visible seam, and stop under reduced motion.
- Exactly one skill can be open at a time; opening is instant; icons and `aria-expanded` stay in sync; keyboard operation works.
- Likes text is centred, accents are red italic serif, items are sans, and nothing in the section is interactive.
- The footer is revealed only at the page bottom, its links are inert before that point and work after it, and the farewell marquee loops seamlessly at constant speed.
- Section titles fade and rise once at 700ms with the specified easing; the skills heading fades without rising.
- With reduced motion enabled: no marquee, no drift, no greeting cycle, titles visible immediately, snapshots become a plain scrollable row.
- No horizontal page scrollbar at desktop or mobile widths, no colour outside the seven measured values, and no real names, brands, or domains anywhere in visible copy.
