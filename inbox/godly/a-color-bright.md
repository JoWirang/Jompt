---
title: Prism and Plain Studio
sourceUrl: https://www.acolorbright.com
siteType: agency
author: tole
tags: design-studio, hero-carousel, monochrome, portfolio, minimal
---

# Prism and Plain Studio

## Role

You are a front-end developer building the homepage of Prism and Plain, a fictional brand and product design studio. The page is deliberately almost empty. It is not a long marketing page and it does not explain services, list clients, show prices, or stack sections of copy. In order it contains only: a fixed top navigation bar; one full-viewport hero carousel of eight project slides, where a single large portrait-format project panel sits in the centre and the neighbouring projects peek in as small scaled-down panels at the left and right edges; a short caption under the centred panel naming the current project in one plain sentence; and a large, quiet footer that opens with a pale grey contact card and closes with three columns of small links. That is the whole homepage.

The restraint is the point. The studio presents itself by showing one piece of work at a time, very large, on a white ground, with almost no interface chrome around it. There is no hero headline, no subheading, no call-to-action button in the hero, no logo wall, no testimonial, no statistics row, and no scroll-triggered storytelling. A visitor either steps through the eight projects with the side panels, arrow keys, or a swipe, or scrolls once to the footer and writes to the studio. Build exactly that and nothing more.

All names, projects, people, addresses, and copy in this prompt are fictional. Use them as written. Every project image or moving-image panel is a labelled placeholder box; do not embed real photography, real video, or external media of any kind.

## Goal

One self-contained page that feels like a white gallery wall with a single framed piece hanging in the middle and the edges of its neighbours just visible. The palette is monochrome: white ground, near-black text, one mid grey for secondary text, and pale greys for the footer card and for media surfaces while they load. Colour appears only inside the placeholder panels themselves, which you should render as flat, muted, clearly labelled blocks so the page reads as a layout study rather than a finished portfolio. Type is a single clean neo-grotesque sans-serif at a small number of sizes, mostly 16px, with the footer invitation set larger at 24px. Nothing is uppercase, nothing is letterspaced wide, and headings are not bold.

Motion is sparse and mechanical. The headline interaction is the carousel step: every panel glides sideways and rescales over 600ms on a standard ease curve while the caption cross-fades in 300ms. Around that, the fixed header slides away and back over 300ms as the visitor scrolls, the mobile menu fades over 200ms, links and pill buttons change colour over 150–200ms, and media surfaces pulse gently over 1600ms while loading. Every duration in this prompt is measured; where a behaviour is not recorded, it rests settled and you must not invent a timing for it.

## Rules

- Use only the fictional brand, project names, person, address, and copy written in this prompt. No real studio, client, product, or contact detail may appear anywhere.
- Keep the palette to the seven measured hex values in §1. Do not introduce additional hex values for borders, shadows, gradients, focus rings, or placeholder fills; use opacity variations of the listed near-black and white where a hairline or overlay is needed.
- Describe type by character only. Do not name or load any proprietary typeface; use a generic humanist neo-grotesque sans-serif stack with regular and medium weights.
- Motion must follow §8A exactly. Timings there come from rendered capture and from measured stylesheet and script values. Anything not listed is not recorded: leave it static rather than inventing a fade, slide, parallax, or reveal.
- Respect reduced-motion preferences. When reduced motion is requested, the carousel step duration collapses to zero, colour and opacity transitions are removed, the media pulse stops, and every element is shown settled.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@prismandplain.example. No link may leave the page for a real destination.
- Media is placeholder only: flat labelled boxes with a short caption inside each, such as "Project panel — portrait image placeholder". No embedded video, no autoplay, no audio, no external fonts, images, or scripts.
- Do not add a cookie banner, consent dialog, newsletter form, search, chat widget, or announcement bar. None of these exist on this page.
- Keep the page to the four parts specified: fixed header, hero carousel with caption, footer contact card, footer link columns. Do not add sections between the hero and the footer.

# Replica Specification

## §1 Palette and type

Measured palette, seven values, used for everything except the flat fills inside placeholder panels:

- `#ffffff` — page ground, header ground, mobile menu ground at 92% opacity, text on the dark pill button.
- `#1a1a1a` — primary text, wordmark, navigation links, dark pill button background, focus ring on light surfaces.
- `#6a6a6a` — secondary text: the first half of the footer invitation, the role line under the portrait, footer column headings, hover state of navigation links and of the dark pill button.
- `#f5f5f5` — media surface behind project panels and the portrait while loading; the resting colour of the loading pulse.
- `#f4f4f4` — footer contact card background.
- `#e9e9e9` — placeholder surface for empty media areas.
- `#000000` — used only at low opacity: a 5% hairline border on pill buttons, a 5% hover wash on the light pill button, and a 60% focus outline on the carousel side panels.

Placeholder panel fills are the one exception to strict monochrome, because the real panels carry project imagery. Render each of the eight panels as a flat, desaturated block in a muted tone of your choosing from ordinary CSS colour keywords, with its label centred in small near-black or white text as contrast requires. Keep the tones quiet and matte; no gradients, no patterns, no drop shadows. The page chrome around them must stay within the seven hex values above.

Type: one neo-grotesque sans-serif throughout, regular weight for almost everything, medium only where emphasis is needed, never bold on this page. The measured scale is small and flat:

- 46px, line-height 1.2, letter-spacing −0.02em — largest heading size in the system; on this homepage it is not used for visible copy, because the only top-level heading is visually hidden. Reserve it; do not invent a headline to fill it.
- 32px, line-height 1.2, letter-spacing −0.02em — second heading size, likewise unused visibly here.
- 24px, line-height 1.35 — the footer invitation sentence, and the mobile menu links.
- 20px, line-height 1.45 on wide screens, dropping to 16px below the large breakpoint — body size in the system; the hero caption sits in this range.
- 16px, line-height 1.3 — the workhorse size: navigation links, menu button, pill buttons, footer headings, footer links, name and role lines, caption support text.
- 14px, line-height 1.2 — smallest heading size in the system, unused visibly here.

Spacing rhythm: 16px page side padding at all widths; a 60px tall navigation bar; hero vertical padding of 16px top and 24px bottom on small screens; footer padding of 128px top and bottom on wide screens, collapsing to 40px top and 96px bottom on small screens, with a 128px gap between the contact card and the link columns on wide screens and 64px on small screens. Corner radii are minimal: 8px on the footer contact card, a full pill (99px) on buttons, a circle on the portrait, and square corners on the project panels. Buttons are 34px tall with 16px horizontal padding.

Breakpoints that matter for this page: the large breakpoint at 1024px switches the hero from its mobile geometry to its desktop geometry, reveals the inline navigation links, and hides the menu button; the medium breakpoint at 768px switches the footer link columns from stacked to side-by-side and the contact card's inner layout; smaller steps at 640px and 420px exist in the system but change little on this page. A hover-capable, fine-pointer condition at 768px and up gates hover-only affordances.

## §2 Fixed header

A fixed bar across the top of the viewport, 60px tall, white ground, 16px side padding, content vertically centred, sitting above everything else. On the left, the wordmark "Prism and Plain" as a single line of 16px near-black text, acting as the home link; give it a small 4px radius focus treatment and no logo mark, icon, or symbol beside it. On the right, on screens 1024px and wider, three text links in a row with 24px gaps: "Work", "Studio", "Observations". Each link is 16px, near-black, in a 34px tall hit area, and on hover its colour eases to the mid grey `#6a6a6a` over 200ms. There is no underline, background pill, or active-state marker on the links in their resting state.

Below 1024px the three links disappear and a single "Menu" text button appears at the right instead: 16px, near-black, 34px tall, colour transition 200ms, announcing that it opens a dialog. Tapping it opens the mobile menu described in §3. The header itself reacts to scrolling: it translates vertically, sliding up out of view when the visitor scrolls down into the footer and returning when they scroll back up, over 300ms with an ease-in-out curve. At the top of the page it is always fully visible. A soft white gradient wash, 160px tall, fades from solid white at the top to transparent below the bar so content scrolling underneath dissolves rather than clipping; its opacity transitions over 300ms. Do not add a border under the header; the gradient is the only separation.

## §3 Mobile menu

Below 1024px, the menu is a full-viewport fixed overlay: white at 92% opacity with a backdrop blur, fading in and out over 200ms ease-in-out. Inside, the same three destinations — "Work", "Studio", "Observations" — are stacked as large 24px links with 8px vertical padding each, vertically centred in the available space with 16px side padding, colour easing over 150ms on press or hover. Beneath the links, small 16px contact lines: the email address hello@prismandplain.example and two social text links, "Instagram" and "LinkedIn", all pointing to .example addresses. The "Menu" button toggles to a close affordance while the overlay is open; the exact close label treatment beyond the toggle is not recorded, so keep it as plain text in the same position and size. The overlay never appears at 1024px or wider, even if left open while resizing — hide it at that breakpoint. No slide-in panel, no staggered link animation, and no background image: a flat fade is the whole behaviour, and link-by-link entrance timing is not recorded.

## §4 Hero carousel

The hero occupies the full viewport height minus the 60px navigation bar, is a positioning context for its panels, and centres its content. A visually hidden top-level heading carries the studio name for assistive technology; there is no visible headline anywhere in the hero. Eight project slides exist in a fixed order. Each slide is a portrait-format panel, aspect ratio 0.8 (four units wide, five tall) for most slides, with one square slide in the sequence; panels have square corners, hidden overflow, and a pale `#f5f5f5` surface behind their placeholder fill. While a panel's media is notionally loading, its surface pulses: background colour breathing between `#f5f5f5` and a half-mix toward white over 1600ms ease-in-out, repeating indefinitely, and stopping under reduced motion. In this build the pulse may run on the placeholder surface itself.

Geometry, desktop (1024px and wider): the centred panel is 41.94% of the container width, capped so its height fits the viewport with room for the caption below — the cap subtracts the navigation height, 48px, a further 10% of viewport height, and 42px from the viewport height, then takes 80% of the remainder as the width limit for a 0.8-ratio panel. The centred panel's centre sits at 50% of the container width, vertically centred in the hero. The previous and next panels peek at the edges: each is scaled to about 0.268 of the centred panel's size (an 11.25%-of-container peek width against the 41.94% centre width), with centres at roughly 5.6% and 94.4% of the container width, so a sliver of each neighbour is visible at the extreme left and right, vertically centred like the main panel. Panels two steps away sit off-canvas at centres near −38.75% and 138.75% and are invisible; panels further away are not rendered in the visible row. Stacking: the two peek panels sit above the centred panel, the centred panel above the off-canvas ones.

Geometry, mobile (below 1024px): the centred panel width is about 69% of the viewport width minus 64px of total side allowance — precisely, 0.6904 × (100vw − 64px) — centred at 50vw. Peek panels keep the same layout width but are scaled to about 0.224, with centres near 10.6vw and 89.4vw; off-canvas centres sit near −28.9vw and 128.9vw. The hero keeps the same full-height-minus-navigation sizing, with 16px top and 24px bottom padding and a 28px gap between the panel row and the caption.

The eight fictional projects, in order, each with its caption sentence. The caption shows the project name followed by its sentence, exactly as written:

1. "Northbeam — Moving a payroll platform's brand from spreadsheet-grey to something people open on purpose."
2. "Ferryline — A booking flow for island crossings that reads like a timetable and feels like a holiday."
3. "Copperfield Health — Making appointment letters calm enough to read twice."
4. "Atlas & Vine — A wine club identity with labels you can read across a cellar."
5. "Loopwire — Product design for a repair marketplace that treats broken things as beginnings."
6. "Sable Hotels — A booking site as quiet as the rooms it sells."
7. "Fieldnotes — An observations journal for a research team that publishes in public."
8. "Mono Ceramics — An online shop where every glaze gets one honest photograph."

Slide 3 is the square-format panel; the other seven are portrait 0.8. Each placeholder panel is labelled inside with its project name and the words "project panel placeholder". The centred panel is a link to that project's case page, pointing to an in-page anchor or .example address, with a visible 2px focus outline in black at 60% opacity, offset by 2px. The peek panels are buttons: the left peek steps to the previous slide, the right peek steps to the next, each filling its panel area, with screen-reader labels "Previous slide" and "Next slide" and the same focus outline treatment. There are no arrow icons, dots, progress bars, slide counters visible on screen, thumbnails, or autoplay. The sequence wraps around: stepping past the eighth slide returns to the first, and stepping before the first goes to the eighth.

Interaction: clicking a peek panel, pressing the left or right arrow key while the carousel is focused or hovered, or swiping horizontally on touch devices advances or retreats one slide. During a step, every panel transitions its transform — horizontal position and scale together — over 600ms with cubic-bezier(0.4, 0, 0.2, 1); the incoming panel grows from peek scale to full size while sliding to centre, the outgoing panel shrinks toward the opposite peek position, and the next neighbour slides in from off-canvas. Panels more than two steps from centre fade to invisible rather than travelling across the stage. Input is locked during the 600ms step so rapid clicks cannot queue overlapping transitions; a short settle buffer after the transition ends before the next step is accepted is part of the measured behaviour, but its exact length beyond the transition is an internal detail — keep input locked until the transition completes and do not add visible delay. Under reduced motion the step duration is zero and panels swap instantly. Dragging a panel part-way and releasing, with any rubber-band or snap-back physics, is not recorded: implement swipe as a discrete gesture that triggers one step, with no live drag-following.

## §5 Hero caption

Directly under the centred panel, left-aligned to the panel's left edge and no wider than the panel, sits the caption: the project name and its one-sentence description as a single block of text, name first, then the sentence, in near-black at body size with relaxed line-height. On desktop the caption's top edge sits 24px below the centred panel's bottom edge, computed from the same height cap as the panel so the pair stays optically centred as a unit. When the slide changes, the caption cross-fades: the outgoing caption fades out and the incoming fades in, opacity only, over 300ms with cubic-bezier(0.4, 0, 0.2, 1). The caption text does not slide, rise, or stagger by word or line. The whole caption is also part of the centred panel's link target in spirit — clicking the caption area should behave like clicking the panel — but visually it is plain text with no underline, arrow, or "view project" label. Screen readers announce the current slide as, for example, "Northbeam, [sentence], slide 1 of 8".

## §6 Footer contact card

After the hero, the footer begins. Its first element is a full-width card with an 8px radius and `#f4f4f4` background, 24px padding on all sides. Inside, on wide screens, a single row: on the left, the invitation sentence at 24px — "Got something to work on?" in mid grey `#6a6a6a`, followed by "Let's talk." in near-black, same line where width allows. On the right, a cluster: a circular portrait placeholder 44px across (labelled "Portrait placeholder", with the same 1600ms loading pulse on its `#f5f5f5` surface), beside it two stacked 16px lines — the name "Maren Voss" in near-black and the role "Co-Founder" in mid grey — and then two pill buttons. The first pill is solid near-black with white text, "Book 30 minutes", 34px tall, full pill radius, 16px horizontal padding, a 5%-black hairline border, hovering to mid grey `#6a6a6a` over a 150ms colour transition, linking to a .example address. The second pill is transparent with near-black text, "Send an email", same dimensions and border, hovering to a 5% black wash over 150ms; it is a button that copies or reveals the contact address hello@prismandplain.example — the exact confirmation wording after activation is not recorded, so keep feedback minimal and textual, for example swapping the label briefly, with no toast, modal, or animation beyond the colour transition. Focus rings: 2px, offset 2px, white ring on the dark pill and near-black ring on the light pill.

Below the large breakpoint the card stacks: invitation first, then the portrait-and-name row, then the buttons wrapping beneath, left-aligned, with the same 24px padding and 16px–24px gaps. On the smallest screens the portrait row and buttons stack vertically, full width. Nothing else is in the card: no form fields, no availability badge, no response-time promise, no second contact person.

## §7 Footer link columns

Below the card, after the large footer gap, three columns of small 16px text. First column: a mid-grey heading "Find Us", then the studio name and address as one link block in near-black, underlining on hover — "Prism and Plain", then "14 Canal Yard", then "10115 Berlin" on following lines, pointing to a .example address. Second column: a mid-grey heading "Contact", then three stacked near-black links, each underlining on hover: hello@prismandplain.example, "Instagram", and "LinkedIn", all .example destinations. Third column, pushed to the right edge on wide screens: three stacked near-black links with no heading — "Legal Notice", "Code of Conduct", "Privacy Policy" — underlining on hover, pointing to in-page anchors or .example addresses. Column headings are the same 16px size as the links, regular weight, distinguished only by their grey colour; there is no uppercase, tracking, or rule line. On screens below 768px the columns stack vertically with 32px gaps, left-aligned, in the same order. The footer ends there: no copyright line, no back-to-top button, no giant wordmark, no newsletter field, and no social icons — the social links are plain text.

## §8A Motion Table

Measured rows only. "Rendered" means the animation was observed running in a live capture of the page; "stylesheet" and "script" mean the value was measured in the page's own style and script values. Anything not listed here is not recorded and must rest settled.

| Element / trigger | Property | Duration | Easing | Source |
|---|---|---|---|---|
| Carousel panels on prev/next step (click peek, arrow key, swipe) | transform: horizontal position + scale, centre ↔ peek ↔ off-canvas | 600ms | cubic-bezier(0.4, 0, 0.2, 1) | script |
| Carousel panels at rest between steps | transform | 0ms | linear | script |
| Hero caption on slide change | opacity cross-fade | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | script |
| Fixed header on scroll down / up | translate Y, out of view / back | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| White gradient wash under header | opacity | 300ms | not recorded beyond the transition itself | stylesheet |
| Navigation links, hover | colour to `#6a6a6a` | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Menu button, hover/press | colour | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | stylesheet |
| Mobile menu overlay, open/close | opacity | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Mobile menu links, hover/press | colour | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Footer pill buttons, hover | background colour | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Media surfaces while loading (project panels, portrait) | background colour pulse, `#f5f5f5` toward half-white and back, infinite | 1600ms | ease-in-out per keyframe | rendered |
| Header bar colour state change | colour / background colour | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | stylesheet |
| Default transition for any other colour/opacity change | as applicable | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | stylesheet |

Notes on the table. The 600ms carousel step collapses to 0ms under reduced motion, as do the colour and opacity transitions, and the 1600ms pulse stops entirely. A hero fade-in keyframe (opacity 0 to 1) exists in the stylesheet, but no duration for it was measured in use on this page, so do not apply an entrance fade to the hero; panels are simply present on load. Video-player chrome, loading spinners, and any motion inside the project panels' own media are not part of this specification and are not recorded; placeholder panels stay still apart from the surface pulse. Scroll-triggered reveals for the footer card and link columns are not recorded — they are present and settled when scrolled into view, with the header slide-away as the only scroll-linked motion. Page-transition motion between this homepage and other pages is not recorded.

## Responsive

Two geometries are verified: desktop at 1440×900 and mobile at 390×844, and the layout rules above are stated in terms of the breakpoints that separate them, principally 1024px for the hero geometry and navigation, and 768px for the footer columns. Between those widths the hero uses the mobile geometry with the desktop footer, which follows directly from the breakpoint rules but was not separately captured at an intermediate width; treat tablet rendering as derived from the rules, not independently verified. The centred panel's height cap keeps the caption on screen at short viewport heights on desktop; at very short heights the exact caption position is derived from the stated formula rather than captured. Landscape phones, ultrawide monitors beyond the stated container percentages, and print rendering are not verified. Text sizes step down once, at the 1024px breakpoint, where body-size text drops from 20px to 16px; no fluid type scaling between breakpoints is recorded. The carousel peek slivers remain visible at mobile width by design and must not be hidden to "clean up" the layout.

## What does not exist

No visible hero headline, subheading, or call-to-action. No services list, capabilities grid, client logo wall, testimonial, award, statistic, pricing, team grid, journal teaser, or newsletter form on the homepage. No carousel arrows, dots, counters, thumbnails, progress indicator, or autoplay. No search, account, cart, language switcher, theme toggle, chat widget, announcement bar, cookie banner, or consent dialog. No footer copyright line, back-to-top control, giant wordmark, or social icons. No drop shadows, gradients (other than the white header wash), decorative shapes, background patterns, or colour accents in the page chrome. No entrance animation on load, no scroll-triggered reveals, no parallax, and no hover zoom or tilt on the project panels — hover motion on panels is not recorded and panels must not move under the pointer. If an element or behaviour is not described in this prompt, it does not exist on the page; do not add it.

## Build

Build one self-contained page with semantic landmarks: a fixed header containing the navigation, a main region containing the hero section with its visually hidden heading, and a footer containing the contact card and link columns. Implement the carousel as eight absolutely positioned panels inside a relative hero, each panel's transform computed from its signed distance from the active slide using the centre, peek, and off-canvas positions in §4, with the 600ms transform transition applied only while a step is in progress and 0ms at rest. Keep the active index wrapping modulo eight. Lock step input during the transition. Support peek-panel buttons, left/right arrow keys, and discrete horizontal swipe; announce slide changes politely to assistive technology with the "slide N of 8" phrasing. Cross-fade the caption over 300ms on change. Slide the header away on downward scroll and back on upward scroll over 300ms, always showing it at the top. Implement the mobile menu as a fading full-screen overlay below 1024px only. Use the seven hex values from §1 and no others in the chrome; placeholder panels are flat labelled blocks. Honour reduced motion by zeroing the carousel duration, removing transitions, and stopping the pulse. All links go to in-page anchors or .example addresses. Load nothing external.

## Verify

Check the finished page against this list. At 1440×900: header 60px with wordmark left and three links right; centred portrait panel at 41.94% container width with peek slivers at both edges scaled near 0.268; caption left-aligned under the panel, 24px below it; no visible headline. Stepping with the right peek, right arrow key, and swipe each advance one slide with a 600ms glide and 300ms caption fade, wrapping from slide 8 to slide 1; input during the glide does not queue. At 390×844: menu button replaces the links, the overlay fades in over 200ms with 24px links, the centred panel follows the 0.6904 × (100vw − 64px) width with peek scale near 0.224, and the footer stacks. Scrolling down slides the header away over 300ms and scrolling up returns it. Footer card is `#f4f4f4` with 8px radius, grey-then-black invitation at 24px, 44px circular portrait placeholder, and two 34px pills whose hovers transition over 150ms. Media surfaces pulse over 1600ms and stop under reduced motion, where the carousel also steps instantly. Colours in the chrome use only the seven listed hex values. No cookie banner, no extra sections, no external requests, and no real names or destinations anywhere.
