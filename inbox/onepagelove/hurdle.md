---
title: Leapform — Strategy, Brand and Product Design That Ships
sourceUrl: https://hurdle.studio/
siteType: Agency & Studio
author: agot
tags: design studio, sky hero, logo marquee, selected work, service tiles
---

# Leapform — Strategy, Brand and Product Design That Ships

## Role

You are a senior front-end developer building a calm, premium one-page homepage for a small design and engineering studio. You are fluent in semantic HTML, modern CSS custom properties, canvas gradient painting, small vanilla JavaScript state machines, and precisely timed entrance choreography. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, client, price, or claim that the specification does not describe.

## Goal

Build one long homepage for Leapform, a fictional design studio that partners with early-stage founders on strategy, brand, website, product, and development work. The page opens over a fixed, rounded, full-viewport sky stage painted on a canvas — soft blue daylight with drifting cloud light — with a floating navigation bar, a very large white headline, a short supporting paragraph, a white pill call to action, and an endless trusted-by logo marquee along the bottom of the hero. Below the hero, the sky stays fixed behind everything while content cards slide over it: a white rounded selected-work card holding two large project tiles, a principles section whose headline sits directly on the sky in white, five white service tiles in a row, and a footer card with a huge two-line invitation and a collaborate link. The navigation text colour flips between white and black depending on which section is underneath it.

All brand names, client names, people, and copy in this specification are fictional placeholders invented for this build. Every photograph and logo is a labelled placeholder box or a text wordmark; do not hotlink, embed, or reproduce any real logo, screenshot, or artwork. No price appears anywhere on this page.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The studio is Leapform. The two fictional clients are Fieldledger and Routepay. Never write any real company, client, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image area is a labelled box with a dashed inner border and a short caption such as "Placeholder: project cover". The sky is painted with a canvas gradient and soft radial cloud blobs drawn in code; it must not load a photograph or a video file.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings, aria-expanded on the menu button, aria-labels on icon-only controls, alt text on every placeholder figure, and a prefers-reduced-motion block that stills the marquee, the sky drift, and every reveal.
- The contact actions are inert demonstrations. The collaborate link points at a fictional address written mid-sentence in the footer copy, for example hello@leapform.example, and never at the end of a sentence. Clicking any call to action shows a small fictional toast confirmation and never sends data anywhere.
- Keep the page honest about scope: no pricing table, no team grid, no blog index, no case-study article, and no booking form. Those destinations exist only as navigation and footer links pointing at inert fragment identifiers.

# Replica Specification

## §1 Palette and type

The palette is a daylight sky behind white cards and near-black ink. Use these exact custom properties on the root element and reference them everywhere; do not introduce other hues.

- Sky deep blue: #6fb4ec. Sky mid blue: #8abbec. Sky pale: #bcd9f5. Sky near-white: #e8f3fc. Cloud highlight: #fff6e8. Warm dawn tint for the lower sky: #f5bb86, used only as a faint warm wash near the horizon of the canvas painting.
- Card white: #ffffff. Soft section white: #fafafa. Tile hover ground: #fafafa. Media placeholder ground: #e5e5e5. Hairline: #e5e5e5.
- Ink: #09090b. Body ink on white: #171717. Muted text: #737373. Faint text: #a1a1a1. White at 85 percent for hero supporting copy, white at 70 percent for the marquee label, black at 10 percent for soft shadows.
- Success toast ground: #e6ffea with success ink #008c3d, used only by the fictional confirmation toast.

The sky colours live only inside the fixed canvas stage and inside small gradient accents; content surfaces are always white or soft white, so the page reads as white paper cards floating over a blue sky. Text over the sky is always white; text on cards is always ink or muted grey. There is no saturated brand accent colour — the blue of the sky is the accent.

Typography uses one grotesque system stack because the page must be self-contained: "Helvetica Neue", Arial, sans-serif for everything, with a mono stack of ui-monospace, "SF Mono", Menlo, Consolas, monospace reserved for the small uppercase marquee label and placeholder captions. Headings are weight 500, letter-spacing minus 0.04em at hero size and minus 0.025em at section size, line-height 0.92 for the hero and 1.05 for section headlines. The hero headline is 5.6vw on desktop, capped by a max-width of 800px, and 12vw on small screens. Section headlines are 30px on small screens and 48px from the medium breakpoint up, max-width 768px. Body copy is 16px to 18px, weight 500 in the hero and weight 400 to 600 in tiles, line-height 1.35 to 1.625. Tile titles are 16px medium; project titles are 18px to 20px medium; tags, years, and blurbs are 14px. The marquee label is 11px mono, uppercase, letter-spacing 0.08em.

Layout rhythm: content columns are max-width 1600px, centred, with 24px side padding on small screens and 40px from the medium breakpoint up. The sky stage is fixed with a 12px inset on all sides and a 16px corner radius, so a thin white frame of page background shows around the sky at all times. Cards use a 16px corner radius. Buttons are pill shaped, 44px tall, 20px horizontal padding, semibold 15px label with letter-spacing minus 0.1px. The navigation bar is 77px tall, fixed, inset 12px from the top to sit inside the sky frame.

## §2 Fixed sky stage and navigation

The first element in the body is the sky stage: position fixed, inset 12px, z-index 0, overflow hidden, border-radius 16px, pointer-events none, aria-hidden true. Inside it, a canvas fills the stage and paints a vertical daylight gradient from #6fb4ec at the top through #8abbec and #bcd9f5 to #e8f3fc near the bottom, with several large, very soft radial cloud blobs in #ffffff and #fff6e8 drifting slowly sideways and a faint warm #f5bb86 wash low in the frame. The stage fades in from opacity 0 on load per row 1 of the motion table. The canvas repaint is throttled and pauses when the tab is hidden. If canvas is unavailable, the stage falls back to a static CSS gradient using the same four sky hex values in the same order.

The navigation bar is fixed at the top, 12px from the top edge, full width, 77px tall, 24px side padding on small screens and 40px from the medium breakpoint, z-index 50, with its inner row capped at 1600px. Left: the Leapform wordmark as text, 18px semibold, with a small inline SVG leap mark — two ascending arcs — before it. Right on desktop: text links "Services" and "Work", 14px medium, letter-spacing tight, at 80 percent opacity, then a black pill button "Contact" with white text, 44px tall. The bar starts with white text over the sky. As the visitor scrolls and a white card passes underneath, the bar text colour transitions to black, and back to white over sky sections, over 200ms per row 6 of the motion table. Implement this with an IntersectionObserver watching each section's declared theme, or by sampling the section under the bar on scroll; either way the colour change must be a smooth 200ms transition, never a snap.

Below the medium breakpoint the text links and contact button are replaced by a hamburger button, 40px square, holding two 24px wide, 1px tall lines stacked 12px apart. Tapping it opens a full-width sheet under the bar with the same links stacked at 20px, the contact pill full width, and aria-expanded toggling on the button. The two lines rotate into a cross over 300ms with the curve in row 10 of the motion table. Escape closes the sheet and returns focus to the button.

A skip link precedes the header in the tab order, visually hidden until focused, then shown as a black pill at the top left.

## §3 Hero over the sky

The hero section is position relative, z-index 10, min-height 100svh, a flex column with 24px side padding (40px from medium up), 128px top padding (160px from medium up), and 40px bottom padding, so its content floats over the fixed sky. The copy block is capped at 1600px, centred, flex-1, vertically centred. It enters from opacity 0 with a 14px blur, resolving to full opacity and no blur, per row 2 of the motion table.

The headline, white, reads "We help early stage founders accelerate their design efforts." It is the only h1 on the page. Under it, a twelve-column grid row with 40px top margin: the supporting column spans six columns on desktop and holds an 18px medium paragraph in white at 85 percent opacity, max-width 46 characters, reading "Take your next leap with us. A design studio with over ten years of experience crafting delightful user experiences for start-ups, founders and established brands." Below the paragraph, 32px down, a white pill button "Work with us", 44px tall, ink text, which on click shows the fictional toast described in section 7. The right half of the grid row stays empty so the sky and clouds carry the composition; do not add a hero image, stat block, or badge.

At the bottom of the hero, pushed down by auto margin with 64px top padding, sits the trusted-by marquee described in section 4. The whole marquee block fades in with the delay in row 3 of the motion table.

## §4 Trusted-by logo marquee

The marquee block opens with a centred mono label, 11px uppercase, letter-spacing 0.08em, white at 70 percent opacity: "Trusted and recommended by". Under it, a full-viewport-width strip, overflow hidden, with a horizontal mask that fades the strip to transparent at both edges — transparent at 0 percent, fully opaque from 18 percent to 82 percent, transparent again at 100 percent. Inside, a single flex track, width max-content, whitespace nowrap, will-change transform, animated by the 100000ms linear infinite marquee in row 4 of the motion table, translating from 0 to minus 50 percent so the loop is seamless.

The track holds twenty slots: ten fictional client wordmarks, each repeated twice in the same order. Each slot is 128px wide on small screens and 160px from medium up, 64px tall (80px from medium up), with an 8px right margin (12px from medium up), flex centred. Each wordmark is plain text in the grotesque stack at varied weights and letter-spacing so the row reads like a logo wall without any real logo: for example Northbeam Health, Fieldledger, Routepay, Casa Verde, Alto Robotics, Fernway, Bluepine, Cartloop, Mediastack, and Orchard Labs. Wordmarks are white, rendered with a brightness-zero invert filter treatment in spirit — in this build simply set them white at 90 percent opacity. Hovering the strip pauses the marquee. The marquee is decorative: mark the repeated second set aria-hidden, and give the strip an aria-label naming it as a list of fictional clients.

## §5 Selected work card

Below the hero, still over the fixed sky, sits a white rounded card: max-width 1600px, centred, border-radius 16px, white ground, 24px padding on small screens and 48px from medium up, with 32px to 48px of sky showing above it. The section headline sits above the card, directly on the sky in white: "Selected work", 30px rising to 48px, weight 500, letter-spacing minus 0.025em, line-height 1.05, max-width 768px. Headline block and card each reveal on scroll per row 5 of the motion table.

Inside the card, a two-column grid on desktop (one column on small screens) with 16px gaps, 24px from medium up, holds exactly two project tiles. Each tile is one large link. The media area is a 4:3 aspect-ratio box, border-radius 16px, overflow hidden, placeholder ground #e5e5e5, containing a labelled placeholder figure — "Placeholder: Fieldledger product cover" on the first, "Placeholder: Routepay brand cover" on the second — drawn as a soft gradient panel with a dashed inner border and a mono caption. Over the media, top left, a row of small white tag pills with ink 12px text: the first tile reads "Product", "Mobile", "Web app"; the second reads "Brand", "Web", "Launch". Tags have 6px gaps, 6px vertical and 10px horizontal padding, full pill radius, and pointer-events none.

Under the media, a meta row with baseline alignment: project title at the left, 18px to 20px medium, letter-spacing tight — "Fieldledger" for the first, "Routepay" for the second — and the year at the right in 14px muted grey: 2026 for the first, 2025 for the second. Under the meta row, a 14px blurb in muted grey, one or two lines: first, "Product design for a construction finance tool, making job profit clear in real time."; second, "A cross-border payments brand that does not read like a bank." On hover, the placeholder cover scales to 1.02 over 500ms per row 8 of the motion table while the tile itself does not move. Both tiles are inert fragment links.

## §6 Principles and service tiles

The principles section sits directly on the sky: full width, 40px vertical padding on small screens and 64px from medium up, inner column max-width 1600px centred. Its header is a flex row on desktop, column on small screens, items aligned to the end, space between, 24px to 40px gaps, 48px to 64px bottom margin. Left: the white headline "We bring together strategy, design and technology, to build systems that flex as your future unfolds." at the same 30px to 48px section size. Right: a white pill link "Explore our services" with a right-arrow glyph; on hover the arrow translates 2px right over 300ms per row 9 of the motion table.

Under the header, a grid of five service tiles: one column on small screens, two columns from the small breakpoint, five columns from the large breakpoint, 12px gaps (16px from medium up). Each tile is a white rounded card, border-radius 16px, 24px padding (32px from medium up), min-height 280px (320px from medium up), flex column with space between, and a hover ground of #fafafa transitioning over the default 150ms in row 7 of the motion table. The five tiles, in order, each with a small inline SVG icon at the top (compass, fingerprint, globe, layers, code brackets), a 16px medium title, a 14px semibold muted paragraph with relaxed line-height, and an "Explore" link with a right-arrow at the bottom whose arrow slides 2px on tile hover:

1. Strategy — "Direction before pixels. Research, workshops, and competitive audits turn fuzzy goals into a brief the whole team can move on."
2. Brand — "More than a logo. We build the identity, voice, and guidelines as one system, so every new asset stays on-brand without a designer in the loop."
3. Website — "Marketing sites that earn the click. Clear messaging, fast-loading journeys, and a CMS your team can update without breaking the layout or the brand."
4. Product — "Software people actually want to use. We design the flows, screens, and design system, then validate with real users before engineering writes a line of code."
5. Development — "Code that ships, not decks. Designers and engineers work side by side, so what goes live matches what we designed, with performance and accessibility baked in."

Tiles reveal on scroll with the staggered rise in row 5 of the motion table, each tile delayed by its index. The whole tile is the link target; the Explore text is part of that link, not a nested interactive element.

## §7 Footer card, toast, and legal line

The footer is a white rounded card like the work card — max-width 1600px, centred, border-radius 16px, white ground, 24px to 48px padding — revealing on scroll per row 5, with sky visible around it and a final strip of sky below before the page ends. Inside, the invitation headline is huge: two lines, "Let's work" then "together", at clamp(48px, 8vw, 120px), weight 500, letter-spacing minus 0.04em, line-height 0.95, ink. Under it, a collaborate row: a black pill link "Let's collaborate" with a right-arrow that slides 2px on hover, and beside it 14px muted text reading "Write to us at hello@leapform.example and tell us where you want to land." Note the fictional address sits mid-sentence, never at the end of a sentence.

The legal row sits at the card bottom, separated by a 1px hairline #e5e5e5, 14px muted text, flex row wrapping with gaps: left, "Privacy policy" and "Cookie policy" as inert links at 80 percent opacity, hovering to 60 percent opacity; right, the line "© Leapform Studio 2026. All rights reserved." with the year written as digits.

Clicking "Work with us", "Contact", or "Let's collaborate" shows a toast: a small pill fixed at the bottom centre, success ground #e6ffea, success ink #008c3d, 14px semibold, reading "Thanks — a fictional reply is on its way." It enters with the blur-rise in row 11 of the motion table, stays about 2500ms, and leaves with row 12. Only one toast exists at a time; a second click restarts it. The toast never sends data and contains no real address.

## §8A Motion Table

Sources are labelled per row. "CDP rendered" means the animation was recorded running in a real browser engine during capture, with its rendered duration and delay. "CSS measured" means the timing was read from stylesheet declarations. "JS literal" means the value was read from script constants. Where the rendered record and the stylesheet disagree on easing, both are stated and the rendered duration and delay win. Every row uses plain CSS transitions, CSS keyframe animations, the Web Animations API, or a canvas repaint loop; no animation library is required. The free alternative column names what to use if a library is preferred anyway. Reduced-motion behaviour for every row is governed by the global rule at the end of this section unless a row says otherwise.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Sky stage, opacity | opacity 0 to opacity 1 | 700ms, delay 0ms | ease-out rendered | Fixed stage, plays once | Web Animations API; alternative: Motion One animate function | CDP rendered |
| 2 | Page load | Hero copy block, opacity and filter blur | opacity 0, blur 14px to opacity 1, blur 0 | 450ms, delay 550ms | ease-out rendered | Plays once on load, fill both | Web Animations API; alternative: Motion One | CDP rendered, 2 events |
| 3 | Page load | Logo marquee block, opacity | opacity 0 to opacity 1 | 450ms, delay 550ms | ease-out rendered | Plays once on load | Web Animations API; alternative: CSS keyframes | CDP rendered |
| 4 | Continuous | Marquee track, transform | translateX 0 to translateX minus 50 percent, looping | 100000ms, infinite | linear | Runs continuously, pauses on hover and when tab hidden | CSS keyframes; alternative: Web Animations API | CDP rendered |
| 5 | Scroll into view | Work intro, work card, principles section, footer card, opacity and transform | opacity 0, translateY 48px to opacity 1, translateY 0 | 700ms, delay 0ms, service tiles stagger 70ms per tile | ease-out rendered; stylesheet curve cubic-bezier(0.22, 1, 0.36, 1) acceptable | IntersectionObserver at 15 percent visibility, once | IntersectionObserver plus Web Animations API; alternative: GSAP ScrollTrigger, which is free | CDP rendered, 4 events |
| 6 | Scroll, section theme change | Navigation bar text colour | white to black, or black to white | 200ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Driven by which section sits under the fixed bar | CSS transition; alternative: none needed | CDP rendered, 2 events |
| 7 | Hover on tiles, links, buttons | Background colour, opacity, colour | Resting value to hover value | 150ms default; 300ms for hero headline and call-to-action opacity | cubic-bezier(0.4, 0, 0.2, 1) default; cubic-bezier(0, 0, 0.2, 1) for the 300ms opacity rows | Not scroll linked | CSS transition | CDP rendered for 300ms rows, CSS measured for 150ms default |
| 8 | Hover on project tile | Placeholder cover, transform scale | scale 1 to scale 1.02 | 500ms, delay 0ms | default ease | Not scroll linked | CSS transition | CSS measured |
| 9 | Hover on service tile or pill link | Arrow glyph, transform | translateX 0 to translateX 2px | 300ms, delay 0ms | default ease | Not scroll linked | CSS transition | CSS measured |
| 10 | Menu button toggle | Hamburger lines, transform rotate and translate | Two parallel lines to a cross | 300ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Not scroll linked | CSS transition | CSS measured |
| 11 | Call to action click | Toast entrance, opacity, filter, transform | opacity 0, blur 14px, translateY 24px, scale 0.9, through blur 2px at 60 percent, to opacity 1, blur 0, translateY 0, scale 1 | 480ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed overlay, not scroll linked | CSS keyframes; alternative: Web Animations API | CSS measured |
| 12 | Toast timeout, about 2500ms after entry | Toast exit, opacity, filter, transform | opacity 1, blur 0, translateY 0, scale 1 to opacity 0, blur 10px, translateY 8px, scale 0.94 | 280ms, delay 0ms | cubic-bezier(0.7, 0, 0.84, 0) | Fixed overlay | CSS keyframes | CSS measured |
| 13 | Continuous | Sky canvas cloud drift, painted positions | Cloud blobs drift sideways and wrap, warm wash breathes in opacity | Continuous repaint, full drift cycle about 60000ms | linear drift, sine breathing | Fixed stage behind all content, pauses when tab hidden | Canvas 2D repaint loop; alternative: CSS gradient with background-position animation | JS literal pattern |
| 14 | Accordion-style height changes, if a mobile menu sheet animates height | Sheet height | Collapsed to expanded | 200ms | ease-out | Not scroll linked | CSS transition on grid-template-rows; alternative: Web Animations API | CSS measured |

Global reduced-motion rule: inside a prefers-reduced-motion reduce block, every keyframe animation in rows 4, 11, and 12 is removed — the marquee track sits still showing the first set of wordmarks, and the toast appears and disappears instantly. Reveals in rows 1, 2, 3, and 5 show elements in their final state immediately with no blur and no rise. Transitions in rows 6 to 10 and 14 drop to 1ms, so the navigation colour still flips but without a fade. The sky canvas paints one static frame and never repaints. Nothing on the page may move continuously for a reduced-motion visitor.

Timing census behind the table, for the builder's intuition: the stylesheet's dominant transition duration is 300ms, followed by 500ms for media scaling and 200ms for the navigation colour; the default transition is 150ms with cubic-bezier(0.4, 0, 0.2, 1); cubic-bezier(0.22, 1, 0.36, 1) is the signature entrance curve and cubic-bezier(0.65, 0, 0.35, 1) appears on secondary opacity fades of 360ms to 460ms if extra fades are needed. Long durations belong only to the marquee loop and the sky drift. If a new micro-interaction is needed, reach for 300ms first and justify anything longer.

## Responsive

Breakpoints that matter, in order: 640px moves the service grid to two columns; 768px is the main structural break — hero headline switches from 12vw to 5.6vw, side padding grows from 24px to 40px, the work grid becomes two columns, the principles header becomes a row, card padding grows from 24px to 48px, and the navigation shows its text links instead of the hamburger; 1024px moves the service grid to five columns; 1280px and 1536px only widen the 1600px column breathing room. The hero supporting column spans the full width below 768px and six of twelve columns above it. Marquee slots shrink from 160px to 128px wide and 80px to 64px tall below 768px, and the marquee keeps its 100000ms loop at every width. The footer invitation scales with viewport width via its clamp, never overflowing.

The page must never scroll horizontally at 390px width: the marquee strip is clipped by its mask container, the work and service grids are single column, and the legal row wraps. At 390px the hero headline renders at about 47px, the sky frame inset stays 12px, touch targets stay at least 44px tall, and the first project tile is reachable within one scroll. Mobile behaviour is specified from the stylesheet's media queries; treat the 390px layout as a first-class design, not a squeezed desktop.

## What does not exist

There is no pricing table and no price anywhere. There is no team grid, no client testimonial, no statistics band, no blog index, no case-study article, no contact form, no booking widget, no search box, no language switcher, no cookie banner, no chat widget, no video file, and no real logo wall. Navigation, tile, and footer links are inert fragment links. The sky is a painted canvas gradient, never a photograph. The toast is a fictional confirmation, not a form submission. If a builder feels a section is missing, the correct move is to leave it out; this page is a studio homepage only.

## Build

Build in this order. First, the document skeleton with the skip link, fixed sky stage, fixed navigation, main sections in the order given, and the footer card, using semantic landmarks and heading order h1 once, then h2 per section, h3 per tile. Second, the design tokens from section 1 as root custom properties, then layout: sky frame, 1600px columns, cards, grids, pills, marquee strip with its edge mask. Third, the canvas sky painting: vertical gradient, soft cloud blobs, warm horizon wash, throttled repaint, static fallback gradient. Fourth, placeholder figures with labels and dashed inner borders, tag pills, and the inline SVG icons and arrows. Fifth, JavaScript behaviours: navigation theme flipping by section, mobile menu sheet with Escape and focus return, IntersectionObserver reveals, marquee pause on hover and on hidden tab, and the toast with its restart behaviour. Sixth, the motion layer exactly per section 8A, then the reduced-motion block. Seventh, responsive passes at each breakpoint. Keep all CSS in one style element and all JavaScript in one script element; use no external assets, fonts, or libraries, so the file works offline by double-clicking it.

Class naming is BEM-like and fictional: sky-stage, site-nav, hero-copy, logo-marquee, work-tile, service-tile, footer-card, and so on. No class, id, comment, or data attribute may contain a real brand, client, or person name.

## Verify

Check the finished page against this list before calling it done. One: the sky stage fades in over 700ms, the hero copy resolves from a 14px blur over 450ms after a 550ms delay, and the marquee block fades in on the same timing. Two: the marquee loops seamlessly over 100000ms linear, pauses on hover, and its edges fade through the 18 percent to 82 percent mask. Three: scrolling flips the navigation text between white and black over 200ms, never snapping. Four: work, principles, and footer blocks rise 48px and fade over 700ms once, and project covers scale to 1.02 over 500ms on hover. Five: the toast enters over 480ms with its blur-rise, leaves over 280ms, and never sends data. Six: with reduced motion emulated, nothing loops, the sky is one static frame, and all content is visible immediately. Seven: at 390px width there is no horizontal scrollbar, the hero headline is about 47px, and the hamburger opens the menu sheet. Eight: keyboard-only navigation reaches every link, tile, and button with a visible focus ring, and Escape closes the menu sheet. Nine: search the file for currency symbols and for any real company or client name; both searches must return nothing. Ten: every image area is a labelled placeholder, every logo is a text wordmark, and the page makes zero network requests.
