---
title: Pixelform
sourceUrl: https://www.fullstackui.com/
siteType: Education
author: tole
tags: video-course, interface-design, dark-theme, lesson-grid, landing-page
---

# Pixelform

## Role

You are a front-end developer building Pixelform, a fictional single-page site for a compact video course that teaches people to build interface components by hand. Build one long, dark, centred page: a small centred wordmark header with a quiet author credit beside it, a very large gradient headline, one short supporting sentence, two call-to-action buttons, a row of four checkmarked selling points, a soft glowing horizon decoration behind the hero, a grid of nine lesson cards that each contain a small live-looking component preview, a short about-the-author block with a portrait placeholder, and a one-line footer. Thin dashed vertical guide lines run the full height of the page behind everything, like the column guides in a design tool. Every link is inert and points at a placeholder address. Add nothing beyond this specification: no pricing table, no checkout, no sign-up form, no newsletter field, no blog, no frequently-asked-questions block, no second page, and no multi-column footer.

## Goal

One self-contained page that feels like a calm, premium night-mode classroom. The ground is a near-black blue; panels sit one step lighter; hairline borders separate every region instead of shadows; the only saturated colour is a clear medium blue used inside the lesson previews and for hover text. Type is a clean, neutral, geometric-humanist sans-serif in character — tight and enormous in the headline, small and workmanlike in card metadata. The page sells through demonstration: each lesson card shows the actual component the lesson builds, rendered as a small static or gently looping mock, so the grid itself is the argument. Motion is measured and specific: hero elements drop in one after another on load, the guide lines crawl slowly, a halo of light breathes behind the hero, and hovers are short colour changes. Load nothing external, play no audio, and use labelled placeholder panels wherever a photograph, icon, or logo would otherwise sit.

## Rules

- Build a single page only. No routing, no lesson detail pages, no modal player, no search.
- Use only the seven measured hex colours listed in §1. Do not invent additional brand colours; derive tints and shades by opacity over those colours.
- Use a generic sans-serif stack with a clean, neutral, slightly geometric character. Do not load a webfont and do not name a commercial typeface.
- Every image-like element — tool icons, checkmarks, the author portrait, decorative artwork — is a labelled placeholder box or a simple inline shape you draw yourself. No external images, no icon fonts, no emoji.
- All copy is the fictional copy given in this specification. Do not add real product names, real people, real place names, or real company names anywhere.
- Links use placeholder addresses on the `.example` domain, or in-page anchors. Nothing leaves the page.
- No cookie banner, no consent dialog, no pop-up, no toast, no chat widget, and no announcement bar of any kind.
- Respect `prefers-reduced-motion`: when it is set, entrance animations, the crawling guides, the halo, the starfield, and all looping preview motion stop, and every element rests in its final visible state.
- Interactive-looking controls inside lesson previews (stepper, save button, notification close marks, feedback faces) are demonstrations. They may loop or respond to hover, but they must not submit anything, store anything, or navigate anywhere.
- Keep the layout honest at small widths: one column of cards, the hero decoration hidden, and no horizontal scrolling at any width.

# Replica Specification

## §1 Palette and type

Measured palette — exactly these seven hex values, nothing else:

- `#020617` — page ground, a near-black blue. The whole page sits on this.
- `#030712` — deepest panel tone: card preview wells grade toward this, and it is the focus-ring offset colour.
- `#111827` — raised panel and hairline-border tone: card borders, preview-well gradient start, metadata dividers.
- `#f3f4f6` — primary text, an off-white with a cool cast.
- `#9ca3af` — muted text: selling points, card descriptions, durations, footer line.
- `#d6def0` — pale periwinkle used as the end stop of the headline gradient and in the soft glow behind the hero.
- `#3b82f6` — the single saturated accent, a clear medium blue: the save-button preview, hover text on cards, focus rings at half opacity.

Text selection inverts to a slate panel with pale text; approximate it with `#111827` behind `#f3f4f6`. White at low opacity (roughly one-eighth strength) draws the dashed guide lines. Everything else — hover washes, preview chips, chat bubbles — is one of the seven colours at reduced opacity over the ground.

Type character: one neutral sans-serif family throughout, clean and unadorned, with tabular-feeling numerals for durations. The headline is extra-large (about 48px on small screens, 60px at medium widths, 80px with roughly 92px line-height at large widths), tight letter-spacing, semibold, filled with a vertical gradient from `#f3f4f6` down to `#d6def0` using background-clip text. The supporting sentence is about 20px, regular weight, muted, centred, and constrained to roughly three-fifths of the container width on desktop. Card titles and metadata are 14px semibold; card descriptions are 14px muted; the footer line is 12px muted. The wordmark is 14px: a medium-weight word followed by a small bold badge with a 2px white border, 8px radius, wide letter-spacing, and tight padding, like a keycap. Buttons are 14px medium weight with 8px radius and roughly 12px by 20px padding. Card radius is 12px; inner preview chips and buttons use 8px; small tags use 6px; circular elements (stepper buttons, feedback faces, portrait) are fully round.

Layout frame: content is centred in a container capped at about 1280px with 16px side padding. Behind the content, an overlay of vertical guide lines spans the full page height: two lines always visible (one near each container edge), a third appearing at medium widths, a fourth at large widths, spaced evenly across the container. Each guide is a 1px dashed line — 8px dash cycle, white at low opacity — and the dashes crawl slowly upward on alternating lines and downward on the others. The overlay ignores pointer events and sits above the ground but below interactive content visually, so it reads as drafting paper behind the page.

## §2 Header

A centred header with generous vertical padding (about 32px top and bottom). In the middle, the wordmark: the word "Pixelform" in medium weight, immediately followed by a small bordered badge containing the letters "PF" in bold with wide tracking. To the right of the wordmark, separated by a small gap, a quiet author credit link reading "by @marenbuilds" in off-white at half opacity, brightening to full off-white on hover over 150ms. A tiny four-pointed star sparkles just above the credit link: it slowly rotates a full turn over 4000ms linear, looping, while fading in and out on a 2000ms linear loop (invisible, briefly visible around one-fifth of the cycle, gone again by about one-third). The star is a small drawn shape in a warm amber derived by opacity is not available in the palette, so render it in `#d6def0` with a slight blur. The header contains nothing else: no navigation menu, no sign-in button, no search field.

## §3 Hero

Directly under the header, a centred hero block with vertical spacing of about 24px between its parts.

Headline, two lines, centred: "Learn to build" on the first line, "interface components" on the second. Gradient-filled as described in §1. On load it performs the title entrance: starting rotated slightly back in 3D (about 20 degrees around the horizontal axis), shifted up 24px, and fully transparent, it settles to flat, in place, and opaque over 1000ms with the page's signature easing, `cubic-bezier(0.2, 0.7, 0.3, 1)`, after a 100ms delay, holding its starting state during the delay.

Supporting sentence, centred, muted, about 20px: "A compact video course about building polished components with plain markup, styles, and scripts." It enters with the standard drop-in: from 24px above and transparent to resting place over 1000ms with the same signature easing, after a 250ms delay.

Two buttons in a centred row with a 16px gap, wrapping on narrow screens. The primary button is light: off-white ground, near-black text, label "View lessons", anchoring to the lesson grid; on hover its ground dims slightly toward the pale periwinkle over 150ms. The secondary button is a ghost: transparent ground, hairline border in the panel tone, off-white text, label "Browse the source", preceded by a small placeholder box where a code-hosting icon would sit; on hover its ground washes with the panel colour at reduced opacity. The button row drops in over 1000ms with the signature easing after a 500ms delay.

Below the buttons, a centred row of four selling points, wrapping as needed, each a small checkmark placeholder (a 20px box with a drawn tick) followed by muted 14px text: "7+ hours of video", "Plain markup, styles, scripts", "Starter and finished files", "Instant, free access". Each point drops in over 1000ms with the signature easing, staggered: the row starts at a 700ms delay and each successive point adds roughly 100ms (the last measured delay is 300ms beyond the base). Keep the stagger visible but gentle.

Behind and below the hero text, visible only at medium widths and up, sits the horizon decoration. A very wide, short starfield band — far wider than the viewport, clipped by the page — carries a slowly rotating conic gradient of white and deep blue tints, masked so it fades out at both ends and is visible only through a scattered star pattern of tiny dots; the rotation completes one full turn over 8000ms, linear, looping. In front of it, a huge soft halo: an ellipse of pale light, roughly 1800px tall, anchored at its bottom centre, multiply-blended, that sways and breathes — rotating from -15 degrees to 15 degrees while fading in, blurring heavily at its midpoint, and fading out again. Three layered halos run at different periods: 6000ms ease after a 1500ms delay, 10000ms with the signature easing after a 750ms delay, and 4000ms ease-in-out alternating. The combined effect is a slow aurora-like glow rising behind the lesson grid, never distracting from text. The whole decoration block drops in over 1000ms with the signature easing after a 1150ms delay. On small screens the decoration is removed entirely, not merely shrunk.

## §4 Lesson grid

The main section, anchored as the target of the primary hero button. A grid of nine lesson cards: one column on small screens, two columns from about 768px, three columns from about 1024px, with consistent gutters and each card carrying 16px of horizontal margin inside its cell so the guide lines show between cards. Cards in a row stretch to equal height; the description area flexes so the footer row of every card aligns.

Each card is a single link-styled panel: 12px radius, 1px border in `#111827`, overflow hidden, transparent ground. On hover the border lightens one step and the card's footer text turns accent blue, both over 150ms with the signature easing `cubic-bezier(0.2, 0.7, 0.3, 1)`; the change is a colour shift only — no lift, no shadow, no scale. Inside, three stacked regions separated by hairline borders:

1. **Preview well** — a 16:11 aspect-ratio area with a diagonal gradient from `#111827` to `#030712`, containing a centred miniature mock of the component the lesson teaches (described per lesson below). Preview content is small, centred, and mostly static except where a loop is specified.
2. **Metadata row** — left cell: the lesson number at half opacity ("#1") followed by the lesson title in semibold off-white, 14px, with 12px padding and a hairline divider on its right; right cell: the duration (for example "6:04") in semibold at half opacity.
3. **Description and footer** — a muted 14px paragraph with 12px padding, then a footer row reading "View lesson" with a rightward arrow. On card hover the footer text and arrow turn `#3b82f6`; the arrow itself does not move.

The nine lessons, in order, with fictional titles, durations, descriptions, and previews:

1. **Intro and setup** — 6:04 — "We get the workspace ready and meet the tools used throughout the course." Preview: two small placeholder boxes (labelled as design tool and editor) with a large muted "+" between them.
2. **Design tokens** — 30:51 — "Roll up your sleeves: the colour, spacing, and type foundation every later component reuses." Preview: three large letters "A b c" in off-white at descending sizes, suggesting a type scale.
3. **Content loading placeholder** — 1:25:14 — "A sleek skeleton that holds the layout steady before real content arrives." Preview: two or three horizontal skeleton bars in the panel tone with 4px radius, gently pulsing in opacity on a 500ms cycle while their widths re-randomise between about 40% and 100% every 1500ms, width changes easing over 300ms with `cubic-bezier(0.4, 0, 0.2, 1)` and each bar delayed slightly more than the one above (about 50ms steps from a 200ms base). This is a demonstration loop inside the card only.
4. **Save button** — 34:14 — "A simple button with a satisfying loading state and a springy transition." Preview: a blue `#3b82f6` button, 8px radius, that loops between two states every 1000ms: resting ("Save") and saving ("Saving", ground at half opacity, extra right padding revealing a small circular spinner outline). The morph between states takes 150ms with an overshooting easing, `cubic-bezier(0.175, 0.885, 0.32, 1.275)`, animating background colour, text colour, and right padding together; the spinner fades in and out over the same 150ms. This loop is the card's demonstration.
5. **Amount chooser** — 1:04:56 — "Increment and decrement controls, familiar from travel booking flows." Preview: a small panel labelled "Adults — travellers over 18" with a minus circle, the number 0, and a plus circle in a row.
6. **Notifications** — 59:26 — "Want to notify your users? Here is one elegant way to do it." Preview: a stack of three small notification cards, each with a short message ("You have three new messages.", "A call is waiting.", "A new email arrived.") and a "Close" label at the right; the stack slightly overlaps so it reads as a pile.
7. **Feedback** — 1:00:18 — "Spice up a rating prompt with a row of expressive response buttons." Preview: the question "How was your day?" above four circular placeholder faces in a row, each a simple drawn expression from unhappy to delighted. No emoji; draw or label the circles.
8. **Chat** — 1:33:58 — "A snappy conversation view with smooth transitions and playful interactivity." Preview: a short column of chat bubbles alternating sides — "Hey, how are you doing?", "I was thinking of you today!", "That is great to hear.", "All good here — how about you?", "Coffee this weekend?", "Sounds good. The corner place?", "You remembered my favourite." — incoming bubbles in the panel tone, outgoing in accent blue at reduced opacity, all with 12px radius and small text, clipped by the well.
9. **Goodbye** — 0:40 — "Every journey ends. Thank you for building along." Preview: a single large waving-hand placeholder box, gently bouncing — rising by a quarter of its height and settling back over a 1000ms loop with the standard bounce timing (accelerating ease `cubic-bezier(0.8, 0, 1, 1)` on the way down, decelerating `cubic-bezier(0, 0, 0.2, 1)` on the way up).

Card previews must not overflow their wells; clip them. Preview text is 14px or smaller. Nothing inside a preview is focusable.

## §5 About the author

Below the grid, a left-aligned block inside the same container, with comfortable vertical padding. A horizontal row: a 36px square portrait placeholder (labelled, 8px radius) that does not shrink, then a column with an 12px gap containing a semibold heading "About the author" and a muted 14px paragraph: "Hi, I am Maren Lindqvist, a design engineer. I wrote my first lines of markup when I was ten. Since then I have wandered through drawing, 3D modelling, graphic design, and photography before settling on building interfaces — and that wandering made me a generalist with a holistic approach to design." The author's name inside the paragraph is semibold off-white. Under the paragraph, a row of three quiet text links — "Portfolio", "Social", "Professional network" — 14px, muted, brightening or dimming on hover over 150ms, pointing at `.example` placeholder addresses. There is no newsletter form, no contact form, and no second column.

## §6 Footer

A single centred line, 12px muted text, with about 48px of padding below it: "Made in the evenings in a small northern harbour town." Nothing else: no link columns, no copyright block, no social icons, no back-to-top button.

## §8A Motion Table

Evidence priority: live browser capture first, then the homepage stylesheet, then script literals, then impression. Capture summary: desktop genuine started events 200 of 341 started (471 raw events); mobile genuine started events 323 of 500 started (756 raw events). Skeleton-bar width/pulse events and spinner events were excluded from the genuine count as placeholder/loader artifacts, although the skeleton and save-button loops are specified above as intentional card demonstrations because they are the subject of their lessons. No consent interface was present and nothing of that kind was clicked; the only click targets recorded were none, and hover was exercised over the header, buttons, and cards. Durations below are in milliseconds.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Headline | Rotates from 20deg X-tilt and -24px rise, fades in, delay 100ms | 1000ms | cubic-bezier(0.2, 0.7, 0.3, 1) | capture + CSS |
| Page load | Supporting sentence | Drops in from -24px, fades in, delay 250ms | 1000ms | cubic-bezier(0.2, 0.7, 0.3, 1) | capture + CSS |
| Page load | Button row | Drops in from -24px, fades in, delay 500ms | 1000ms | cubic-bezier(0.2, 0.7, 0.3, 1) | capture + CSS |
| Page load | Four selling points | Drop in staggered, base delay 700ms, about +100ms each | 1000ms | cubic-bezier(0.2, 0.7, 0.3, 1) | capture + CSS |
| Page load | Horizon decoration | Drops in, delay 1150ms | 1000ms | cubic-bezier(0.2, 0.7, 0.3, 1) | CSS |
| Page load | Guide lines | Grow from zero height, fade in by midpoint | 1500ms | linear | capture + CSS |
| Ambient loop | Guide dashes | Dash pattern crawls 8px, alternating direction per line | 1000ms | linear, infinite | capture + CSS |
| Ambient loop | Halo layers | Sway -15deg to 15deg, fade and blur through midpoint | 6000ms / 10000ms / 4000ms | ease / signature curve / ease-in-out | capture + CSS |
| Ambient loop | Starfield gradient | Conic gradient rotates one full turn | 8000ms | linear, infinite | capture + CSS |
| Ambient loop | Author star | Rotates one full turn; fades in and out | 4000ms / 2000ms | linear, infinite | capture + CSS |
| Ambient loop | Globe outline in decoration | Floats up 36px and returns, alternating | 5000ms | ease, infinite alternate | capture + CSS |
| Ambient loop | Goodbye preview | Bounces up by 25% of height and settles | 1000ms | cubic-bezier(0.8, 0, 1, 1) / cubic-bezier(0, 0, 0.2, 1) | capture + CSS |
| Demonstration loop | Skeleton bars (lesson 3) | Widths re-randomise every 1500ms; opacity pulse | 300ms width / 500ms pulse | cubic-bezier(0.4, 0, 0.2, 1) | capture + script literals |
| Demonstration loop | Save button (lesson 4) | Toggles resting/saving every 1000ms; colour and padding morph | 150ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | capture + script literals |
| Hover | Lesson card | Border lightens; footer text turns accent blue | 150ms | cubic-bezier(0.2, 0.7, 0.3, 1) | capture + CSS |
| Hover | Primary button | Ground dims toward pale periwinkle | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Hover | Author credit and footer links | Text colour brightens or dims | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | capture + CSS |
| Hover | Notification preview rows | Row ground washes lighter | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | capture |
| Scroll | Any element | Scroll-triggered reveals | not recorded | not recorded | not observed |
| Click | Any element | Click responses beyond navigation | not recorded | not recorded | not observed |

Notes: the signature easing `cubic-bezier(0.2, 0.7, 0.3, 1)` governs entrances and card hovers; the overshooting `cubic-bezier(0.175, 0.885, 0.32, 1.275)` appears only in the save-button demonstration; plain interface hovers use the default `cubic-bezier(0.4, 0, 0.2, 1)` at 150ms. Entrance animations hold their starting state during their delays (backwards fill) so nothing flashes visible before its turn. No parallax, no scroll-jacking, and no magnetic or cursor-following effects were observed.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px, with the meaningful layout changes at 768px and 1024px. Below 768px: the lesson grid is one column; the horizon decoration (starfield, halos, globe) is hidden entirely; only two guide lines show; the headline is about 48px; the supporting sentence spans roughly three-quarters of the width; buttons and selling points wrap onto multiple centred lines. From 768px: the grid becomes two columns, a third guide line appears, the headline grows to about 60px, the supporting sentence narrows to about three-fifths width, and the horizon decoration appears. From 1024px: the grid becomes three columns, a fourth guide line appears, and the headline reaches about 80px with roughly 92px line-height. The container caps at about 1280px and simply centres beyond that; the starfield band is clipped by the page at every width and must never cause horizontal scrolling (the page hides horizontal overflow). Card metadata rows keep their two-cell structure at all widths; durations never wrap. These behaviours were verified from the stylesheet and from desktop and mobile captures; intermediate widths between the named breakpoints were not individually recorded, so interpolate plainly rather than inventing additional layout states.

## What does not exist

No navigation menu or hamburger. No pricing, checkout, cart, or payment anything. No account creation, sign-in, or user avatar. No search field. No newsletter or contact form. No blog, article list, or testimonial section. No frequently-asked-questions block. No video player or playable media. No cookie banner or consent dialog. No pop-up, modal, toast, or chat widget. No social icon row. No multi-column footer, sitemap, or legal links. No light theme or theme toggle. No language switcher. No breadcrumb. No pagination. Nothing beyond the header, hero, nine-card lesson grid, about block, and one-line footer specified above.

## Build

Produce one self-contained HTML file with embedded CSS and, only where the two demonstration loops need it, a small amount of embedded script. Structure it semantically: a header for the wordmark, a main containing the hero section, the lesson grid section, and the about section, and a footer with the single line. Draw the guide-line overlay as a fixed-height absolute layer behind the content with pointer events disabled. Implement entrances with CSS keyframes matching the §8A table, including backwards fill during delays. Implement the starfield with a masked, oversized band and a rotating conic gradient; implement halos as blurred, multiply-blended ellipses with transform-origin at bottom centre. Lesson previews are static markup except the skeleton bars (interval-driven width changes) and the save button (interval-driven class toggle); both loops must pause under `prefers-reduced-motion`. Placeholder boxes are bordered panels with a small centred label naming what they stand for. All links point to `.example` addresses or the in-page lesson anchor. The page must render correctly with scripts disabled except that the two demonstration loops simply rest in their initial states.

## Verify

Check the finished page against this list before calling it done. Ground is `#020617` everywhere with no white flash on load. Only the seven §1 hex colours appear in the stylesheet. Headline gradient runs from off-white to `#d6def0` and the text remains selectable. On load, headline, sentence, buttons, selling points, and decoration arrive in that order with the specified delays and the signature easing, with no element visible before its turn. Guide dashes crawl continuously in alternating directions and the correct number of guides shows at small, medium, and large widths. The halo glow is present but never reduces text contrast, and it disappears entirely below 768px. The grid shows nine cards in one, two, and three columns at the specified widths, cards in a row are equal height, and hovering a card lightens only its border and footer text over 150ms. The skeleton bars change width every 1500ms and the save button toggles every 1000ms with its overshooting morph. With reduced motion requested, everything is still and fully visible. At 390px wide there is no horizontal scrollbar, no overlapping text, and every duration remains on one line. No external resource is requested, no real brand or person is named, and no banner, dialog, or widget appears at any point.
