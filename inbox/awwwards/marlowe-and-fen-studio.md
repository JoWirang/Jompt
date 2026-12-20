---
title: Marlowe & Fen Studio
sourceUrl: https://registered-commons.com/
siteType: Agency & Studio
author: tole
tags: design-studio, left-rail-nav, letter-stagger, metrics-row, gradient-hero
---

# Marlowe & Fen Studio

## Role

You are a front-end developer building the website of Marlowe & Fen, a fictional design-led brand studio. Build two views inside one page shell: a long homepage and an about view, switched by the "Home" and "About" links in a narrow left rail that stays on screen for both. The rail also carries "Work" and "Contact" links, but those two are inert and open nothing. Every photograph is a labelled placeholder panel in flat tones; no real photograph, logo artwork, video, or audio is loaded. The homepage runs from a huge two-tone headline through a statistics row, a large two-column image area, capability pills, a staggered grid of case-study panels, a testimonials heading, an insights heading, and a closing invitation. The about view runs from a gradient hero band through a philosophy statement, two argument sections, a team roster, and a closing line. Nothing on either view sells anything, takes a booking, or opens a form.

## Goal

The site should feel like a printed studio prospectus that happens to move: a white page held inside a thin dark frame, a quiet monospace route rail down the left edge, and very large, heavy, tightly set headlines doing the talking in the wide column beside it. One red-orange accent carries all the emphasis — half the hero headline, the active route, small labels, and the about hero's gradient into pink. Secondary copy drops down to a small typewriter-style monospace, and the about statement switches to a large serif-like voice, so the page alternates between poster, ledger, and essay. Motion is precise rather than playful: the whole page fades in, the hero headline arrives letter by letter with a short rise, a red wave passes through the accented half of the headline, images clear from transparent to full strength, hairline rules draw themselves along section edges, and copy blocks fade in with long, deliberate delays as they enter the viewport. Links and pills answer the pointer with a quick colour change, and a slow pulse breathes along the footer border forever. Nothing bounces, spins, or flashes.

## Rules

- Use only the fictional studio name, people, headings, statistics, and copy in this prompt. Invent no further clients, case-study titles, testimonial quotes, article titles, prices, or contact details beyond the single example email in the footer.
- Keep the palette to the six measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first. Where a timing is not recorded, change the element instantly or keep it settled; never invent a duration.
- The "Home" and "About" rail links must work, swapping the two views inside the same shell and moving the accent colour to the active link. The swap itself is instant, because no view-change timing was isolated in the capture. "Work" and "Contact" are inert.
- The three statistics render as final static values that fade in. They never count up, tick, or roll, on load, on scroll, or on hover.
- Case-study cards are blank labelled photo panels with no titles, client names, or captions. The testimonials and insights sections show their headings and labelled empty panels only; no quote or article copy was captured, so invent none.
- No banner, consent prompt, popup, chat widget, newsletter form, booking form, login, or checkout exists in this build.
- Placeholder panels carry centred labels at partial opacity describing what would sit there, for example "Photograph: studio team reviewing printed brand boards". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries both views:

- `#e8362a` — the principal red-orange accent: the second half of the hero headline, the active rail link, small section labels, and the warm end of the about hero gradient.
- `#cb2116` — a deeper brick red, used where the accent needs weight at small sizes: pill borders on hover, the red wave's darkest pass, and fine rules beside labels.
- `#cd256e` — a saturated pink, reserved for the far end of the about hero gradient and the faintest tint inside placeholder panels.
- `#fc8f22` — a clear orange, used sparingly for the warm opening of the about gradient and tiny marker squares beside monospace labels.
- `#141414` — near-black, the main text colour, the thin page frame, hairline rules, and the dark headline on the gradient band.
- `#f5f5f5` — a pale neutral grey, used for placeholder panel fills, the statistics row's backing blocks, and quiet panel surfaces.

Everything else is a colour word, never a further hex value. The page ground is white. Body copy is black, with secondary lines in a medium grey. Text on the gradient band is near-black, not white. Placeholder panels use flat pale tones described in words — pale warm grey, soft blush grey, light stone — with their labels centred in black at partial opacity. The only gradient on the site is the about hero band, running from the measured orange through the red-orange accent into the measured pink; there are no photographic gradients, glows, or drop shadows of any consequence. Corners are essentially square: panels, pills excepted, meet at right angles, and the whole composition is ruled by hairlines rather than cards.

Type works in three voices. The display voice is a very large, heavy, tight plain sans-serif with compressed letter spacing, used for the hero headline, the oversized "About Us", section headings, and the closing invitation. The working voice is a small monospace, typewriter-style face used for the rail links, labels, statistics captions, capability pills, and most secondary paragraphs; it is often uppercase with wide letter spacing at label size. The third voice is a large serif-like face reserved for the about view's statement paragraphs, set big and loose like a magazine pull-quote. Ordinary body copy alternates between a plain sans-serif at reading size and the small monospace. The contrast is the identity: poster-weight sans, ledger monospace, and one editorial serif moment, with nothing in between.

## The shell and left rail

Both views share one shell. The white page sits inside a thin near-black frame with a small margin of white outside it. Down the left side runs a narrow vertical rail, separated from the content by a hairline rule. At the top of the rail sits the wordmark "Marlowe & Fen™" in heavy sans-serif, stacked over two lines if the rail demands it. Below it, after a generous gap, a small monospace heading reads "Routes", and under that the four route links stack vertically in small monospace: "Home", "Work", "About", "Contact". The active link is set in the red-orange accent; the others are black. The wide content column occupies everything to the right of the rail. The rail does not collapse into a top bar at wide sizes, does not shrink on scroll, and carries no search box, social icons, or call-to-action button.

On load, the whole shell fades in from transparent over 500 ms after a 150 ms delay, with the easing cubic-bezier(0.5, 0.5, 0, 0.95); the frame, rail, and wordmark arrive together as one piece rather than staggering. Hovering a rail link changes its colour over 200 ms with the same easing, and the colour settles back when the pointer leaves; there is no underline slide, background fill, or movement. Clicking "Home" or "About" swaps the content column instantly and moves the accent to the clicked link. Clicking "Work" or "Contact" does nothing at all. Keyboard focus moves through the four links in order, and activating a focused "Home" or "About" swaps the view the same way.

## Homepage hero

The homepage opens with a headline that fills most of the content column's width, set in the heavy display voice across several tight lines: "We help brands grow roots and revenue". The first half, "We help brands grow", is near-black; the second half, "roots and revenue", is the red-orange accent. The split is a hard colour change mid-sentence with no gradient inside the letters at rest. Beneath the headline, a paragraph in the small monospace voice reads: "We are a design-led studio working where strategy, content, and commerce meet. We build brands that do more than look sharp — they perform, sell, and scale." The paragraph sits in a narrower measure than the headline, left-aligned, with nothing beside it.

The headline does not fade in as a block. Each letter starts transparent and 8 pixels below its resting place, then fades and rises into position over 500 ms, the letters staggered with delays running from about 325 ms for the first letters to about 969 ms for the last, so the sentence assembles left to right like type being set. The fade uses cubic-bezier(0.45, 0.25, 0, 0.95) and the rise uses cubic-bezier(0.5, 0.5, 0, 0.95). While the letters settle, a red wave passes once through the accented half of the headline: over 1500 ms after a 250 ms delay, with cubic-bezier(0, 0.6, 0.5, 1), the accented words deepen toward the brick red and return to the resting accent, like a flush moving through the type. The wave plays once on load and never repeats, on hover or otherwise. The supporting paragraph fades in over 500 ms with a delay in the 150–525 ms range. By roughly two seconds the hero rests completely still. Reloading replays the sequence. Under reduced motion, the headline, wave, and paragraph render immediately in their final state.

## Measured impacts

Below the hero paragraph sits a statistics block. A small monospace label reads "Measured Impacts", and beneath it three large figures stand in a row, each in the heavy display voice with a small monospace caption under it:

- "$5.4M+" — "Client Revenue"
- "4x–6.5x" — "Return on Ad Spend"
- "$30K" — "Minimum Engagement"

Each figure and its caption sit on a pale grey backing block, the three blocks separated by hairlines, so the row reads as a ledger strip rather than three floating numbers. The figures are final values from the first frame they appear: they fade in over 500 ms with delays stepping through 1000 ms, 1075 ms, and 1150 ms across the three columns, using cubic-bezier(0.45, 0.25, 0, 0.95), and the pale backing blocks fade in alongside them over 500 ms after a 1000 ms delay. There is no count-up, no rolling digits, and no suffix animation at any point; a visitor who scrolls away and back sees the same settled figures. Nothing in the row is a link, and hovering a figure changes nothing.

## Image area

Below the statistics, a large two-column image area spans the content column: a small portrait panel at the left and a very large landscape panel at the right, the pair sharing a top edge and the large panel dominating the width. Both are labelled placeholder panels in flat pale tones. The small panel's label reads "Photograph: founder portrait against a studio wall" and the large panel's label reads "Photograph: campaign shoot on a city rooftop at dusk". No caption, credit, or overlay text sits on either panel.

The panels clear into view rather than sliding: each starts transparent and reaches full strength over 350 ms with no delay and the easing cubic-bezier(0.5, 0.5, 0, 0.95), a quick, even reveal that finishes before the headline letters have fully settled. The same 350 ms reveal applies to the case-study panels further down the page. There is no zoom, pan, parallax, or hover change on any image panel, and clicking one does nothing.

## Capabilities

Below the image area, a section opens with a small monospace label reading "Capabilities" and a large display heading that doubles as a link: "Explore Our Capabilities". Under the heading, six pill buttons sit in a wrapping row: "Strategy", "Brand Identity", "Content Production", "Web Development", "Paid Media", and "Analytics & Insights". The pills are fully rounded, white with a hairline near-black border, their labels in the small monospace voice. They are the only rounded shapes on the page, which makes the row read as a set of tags pinned to the ledger.

The heading, label, and pill row fade in over 500 ms as the section enters the viewport, with delays around 1000 ms for the supporting blocks and a hairline rule drawing itself horizontally along the section's top edge over 750 ms after a 250 ms delay, easing cubic-bezier(0.5, 0.5, 0, 0.95). Hovering a pill changes its text and border colour toward the accent over 200 ms with the same easing, settling back on leave; the pill does not lift, fill, or scale. Clicking a pill or the heading does nothing and navigates nowhere — no capability detail page, filter, or expanding panel exists.

## Our work

The work section opens with a small monospace label reading "Work", a large display heading "Our Work", and a monospace link reading "View All Work" aligned to the section's edge. Below, case-study panels form a two-column staggered grid: large placeholder photograph panels alternate in height and vertical offset, so the columns never align into a tidy table. Each panel is a flat pale tone with a centred label at partial opacity naming the scene, for example "Photograph: packaging range on a studio table", "Photograph: retail window at night", "Photograph: editorial spread, hands turning pages", and "Photograph: product film still, steam over a cup". No panel carries a title, client name, category tag, year, or caption, and no panel is a link.

Panels reveal with the same 350 ms transparent-to-full fade as the hero image area when they enter the viewport. Section copy around the grid fades in over 500 ms with delays in the 750–1150 ms range, and vertical hairline dividers between staggered items draw themselves downward over 500–750 ms with delays between 250 ms and 1250 ms, easing cubic-bezier(0.5, 0.5, 0, 0.95), scaling from nothing to full height. Hovering a panel changes nothing; there is no image zoom, title reveal, or cursor label. "View All Work" answers the pointer with the standard 200 ms colour change and otherwise does nothing.

## Testimonials, insights, and closing

Below the work grid, a section headed "What Our Clients Say" in the display voice contains labelled empty panels only — flat pale rectangles whose centred labels read "Testimonial panel: client quote and attribution". No quote, name, company, star rating, or avatar appears, because none was captured and none is invented. A following section headed "Recent Insights" likewise contains labelled empty panels reading "Article panel: headline, date, and thumbnail". No article title, date, category, or excerpt appears. Both sections fade in over 500 ms on scroll with the page's standard delays, and their panels are inert.

The homepage closes with a single large invitation set in the display voice: "Let's Build Something Lasting". It is styled as a link and answers the pointer with the 200 ms colour change toward the accent, but clicking it navigates nowhere; no contact form, email composer, or booking page opens. Beneath it, the footer carries the wordmark "Marlowe & Fen" in heavy sans-serif, the line "© 2025 Marlowe & Fen Studio. All rights reserved." in small monospace, and the example contact "hello@marloweandfen.example" in small monospace. Along the footer's top border, three small pulse markers breathe in sequence: each fades from transparent to full and back over 3000 ms with cubic-bezier(0.45, 0.25, 0, 0.95), delayed 0 ms, 1500 ms, and 3000 ms respectively, repeating forever so a slow wave of light travels the border. A footer navigation row fades and becomes visible over 200 ms when it appears, using the same easing as the link colour changes. Under reduced motion the pulse markers rest at partial opacity and the footer simply sits still.

## About view: gradient hero and statement

Switching to "About" replaces the content column while the rail, frame, and wordmark stay put, and the accent moves to the "About" link. The view opens with a full-width gradient band running from the measured orange through the red-orange accent into the measured pink. On the band, in large heavy near-black type, sits the headline "Changing the world through design". The text is dark on the saturated ground, not white, and the band has square corners meeting the content column's edges. Below the band, on white, "About Us" is set in the display voice at poster size, larger than any homepage heading, filling the column width in near-black.

The shell fade, letter stagger, and red wave belong to the homepage load; the about view's headline and "About Us" arrive with the instant view swap and then rest. Copy blocks below them fade in over 500 ms as they enter the viewport, with the same delay range as the homepage, and hairline rules draw along section edges over 500–750 ms. Nothing on the gradient band is a link or button, and hovering it changes nothing.

## About view: philosophy and argument

The first text section is headed "The Philosophy" in the display voice. Its arrangement is two-column: a large serif-like statement on the right and smaller monospace paragraphs beneath and beside it. The statement reads: "We are a full-service creative and marketing studio. We build content operations, brand systems, and campaigns that keep working long after launch day." A monospace paragraph follows: "Our pursuit is to change the world through design. We create work that does not simply perform, but earns a permanent place in people's routines."

Two argument sections follow, each with a display heading and monospace body copy in a narrow measure. "We Build Brands, Not Just Results" carries the paragraphs: "Every project is an opportunity to make an impact. We take a vision and reflect it in reality, then keep refining it until the numbers follow." and "We approach every brand as an entity reflective of its owner. It is something that grows with the company, and it deserves a system that grows with it." Then "One Operator vs. One System" carries: "A system, guided by executive creative direction, provides dedicated specialists for each discipline, so no single pair of hands becomes the ceiling." and "Hiring a single operator to execute three to five specialist roles creates a severe bottleneck. While one person context-switches, the brand waits." Each heading and paragraph fades in over 500 ms on scroll, staggered with delays between 150 ms and 1150 ms, and no pull-quote, statistic, or image interrupts the argument.

## About view: team and closing

The team section is headed "Our Team" in the display voice, followed by four roster blocks, each with a name-and-role heading in heavy sans-serif and a monospace paragraph beneath:

- "Elena Marlowe, CEO & CMO" — "Elena leads the company with a focus on strategy, operations, and long-term vision. She builds partnerships that last beyond a single campaign."
- "Tomas Fen, CCO & Creative Director" — "Tomas leads the creative vision across all projects, blending aesthetic precision with strategic sense on every brief that leaves the studio."
- "Production Team" — "Our in-house production team includes award-winning filmmakers, designers, and photographers with a shared obsession for craft at speed."
- "Strategy & Growth Team" — "This team partners with clients to define strategy, refine positioning, and fuel growth, combining market research with creative instinct."

No portrait panels, social links, or biographies beyond these paragraphs appear. The view closes with the display heading "Executive Leadership. Specialist Execution." and one monospace paragraph: "Every great brand deserves a content operation built to last. We are ready to be the creative and strategic partner behind yours." The same footer as the homepage — wordmark, copyright line, example email, and the breathing border pulse — closes the about view. Roster blocks and the closing section fade in over 500 ms on scroll like the rest of the site.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 340 animations started; on mobile, 164 started. The dominant family in both captures is a 500 ms fade with cubic-bezier(0.45, 0.25, 0, 0.95), fired with long staggered delays as copy enters the viewport, paired with 500 ms rises and hairline draws using cubic-bezier(0.5, 0.5, 0, 0.95). The hero headline's letters each run both a fade and an 8-pixel rise. One 1500 ms red wave, one 350 ms image reveal family, 200 ms colour transitions under the pointer, and a 3000 ms infinite footer pulse complete the vocabulary. No count-up animation, view-swap timing, or panel hover effect was recorded, so statistics rest as final values, view swaps are instant, and panels do not react to the pointer.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Shell fade-in | Load | Whole page frame, rail, and content | Fades from transparent to full as one piece | 500 ms | 150 ms | cubic-bezier(0.5, 0.5, 0, 0.95) | not recorded |
| Headline letter assembly | Load | Each letter of the hero headline | Fades in while rising 8 px into place, staggered left to right | 500 ms | about 325–969 ms across the letters | cubic-bezier(0.45, 0.25, 0, 0.95) fade; cubic-bezier(0.5, 0.5, 0, 0.95) rise | not recorded |
| Red wave | Load | Accented half of the hero headline | Colour deepens toward brick red and returns to the resting accent, once | 1500 ms | 250 ms | cubic-bezier(0, 0.6, 0.5, 1) | not recorded |
| Image reveal | Load and scroll into viewport | Hero image panels and case-study panels | Fades from transparent to full strength, no movement | 350 ms | 0 ms | cubic-bezier(0.5, 0.5, 0, 0.95) | not recorded |
| Statistics fade | Scroll into viewport | Three figures, captions, and backing blocks | Fades in as final static values; never counts up | 500 ms | 1000 ms backing; 1000, 1075, 1150 ms figures | cubic-bezier(0.45, 0.25, 0, 0.95) | not recorded |
| Copy fade | Scroll into viewport | Paragraphs, headings, labels, roster blocks | Fades from transparent to full, siblings staggered | 500 ms | 150–1150 ms | cubic-bezier(0.45, 0.25, 0, 0.95) | not recorded |
| Item rise | Scroll into viewport | Grouped list items and staggered blocks | Fades in while rising 8 px into place | 500 ms | 750–1150 ms | cubic-bezier(0.5, 0.5, 0, 0.95) | not recorded |
| Hairline draw | Scroll into viewport | Section rules and vertical dividers | Rule scales from nothing to full length along its axis | 500–750 ms | 250–1250 ms | cubic-bezier(0.5, 0.5, 0, 0.95) | not recorded |
| Link and pill colour | Hover | Rail links, capability pills, section links, closing invitation | Colour shifts toward the accent and settles back on leave | 200 ms | 0 ms | cubic-bezier(0.5, 0.5, 0, 0.95) | not recorded |
| Footer nav appearance | Scroll into viewport | Footer navigation row | Fades and becomes visible | 200 ms | 0 ms | cubic-bezier(0.5, 0.5, 0, 0.95) | not recorded |
| Footer border pulse | Load, continuous | Three markers on the footer top border | Each marker fades up and down in sequence, repeating forever | 3000 ms per cycle | 0, 1500, 3000 ms | cubic-bezier(0.45, 0.25, 0, 0.95) | not recorded |
| View swap | Click | "Home" and "About" rail links and content column | Content swaps and the accent moves; timing not isolated, so the change is instant | not recorded | not recorded | not recorded | not recorded |
| Statistics count-up | Scroll into viewport | The three figures | No count-up recorded; figures render as final static values only | not recorded | not recorded | not recorded | not recorded |
| Panel hover | Hover | Image and case-study panels | No visible change recorded; panels rest as they are | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the shell, headline, statistics, and all sections render immediately in their final state, the red wave does not play, the footer pulse rests at partial opacity, and view swaps remain instant.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. At the narrow size the left rail survives but slims down: the wordmark stacks, the "Routes" heading and four links stay in the rail at small monospace size, and the content column takes the remaining width as a single stacked column, noticeably taller than the wide layout. The hero headline wraps over more lines at a smaller size while keeping its two-tone split and letter-by-letter assembly. The three statistics stack vertically, each figure above its caption on its pale block, still fading in as final values. The image area stacks the small portrait panel above the large panel at full column width. Capability pills wrap into several rows. The case-study grid becomes one column of full-width panels, keeping the stagger as uneven panel heights rather than offsets. Testimonial and insight panels stack, the closing invitation wraps, and the footer stacks wordmark, copyright, and email. On the about view, the gradient band and "About Us" shrink to the column, the philosophy statement stacks above its monospace paragraphs, and roster blocks run in reading order. The same shell fade, letter stagger, red wave, 350 ms image reveals, 500 ms copy fades, hairline draws, and footer pulse apply at the narrow size with the same durations and easings. Nothing exists at one size that is absent at the other.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every visual is a labelled placeholder panel in flat tones.
- No Work page and no Contact page; those rail links are inert, and no contact form, booking form, newsletter signup, login, or checkout exists.
- No case-study titles, client names, categories, or years on the work panels.
- No testimonial quotes, attributions, star ratings, article titles, dates, or excerpts; those sections hold headings and labelled empty panels only.
- No statistics count-up, rolling digits, or animated suffixes; the figures are final static values.
- No image zoom, parallax, cursor label, or hover reveal on any panel, and no underline slide or background fill on links.
- No team portraits, social links, or biographies beyond the four roster paragraphs.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build one page shell with a thin near-black frame, a narrow left rail carrying the wordmark, the "Routes" heading, and the four route links, and a wide content column holding two switchable views. Use the six measured hex values exactly as given and colour words for everything else. Set headlines in a heavy, tight plain sans-serif, labels and secondary copy in a small monospace style, and the about statement in a large serif-like face. The homepage runs hero headline with its two-tone split, supporting paragraph, statistics ledger, two-column image area, capabilities pills, staggered work grid, testimonials and insights headings with empty labelled panels, closing invitation, and footer. The about view runs gradient band, oversized "About Us", philosophy, the two argument sections, the four roster blocks, closing heading, and the same footer. "Home" and "About" swap views instantly and move the accent; "Work" and "Contact" do nothing. Implement only the recorded motion: the 500 ms shell fade after 150 ms, the headline letters fading and rising 8 px over 500 ms with delays from about 325 ms to 969 ms, the single 1500 ms red wave after 250 ms, 350 ms image reveals, 500 ms copy and statistics fades with their long delays, 500–750 ms hairline draws, 200 ms hover colour changes, and the 3000 ms infinite footer pulse. Honour reduced motion by rendering everything settled.

## Verify

Check that the rail carries the wordmark, "Routes", "Home", "Work", "About", and "Contact" with the accent on the active link; that the homepage headline reads "We help brands grow roots and revenue" with the second half in the accent, assembling letter by letter over 500 ms with the red wave passing once through the accented words over 1500 ms; that the statistics read "$5.4M+", "4x–6.5x", and "$30K" as final static values that fade in and never count; that the image area pairs a small portrait panel with a large panel, both clearing over 350 ms; that six capability pills wrap beneath "Explore Our Capabilities" and answer hover with a 200 ms colour change; that the work grid staggers blank labelled panels with no titles; that testimonials and insights show headings and empty labelled panels only; and that "Let's Build Something Lasting" and the footer with its pulsing border close the page. Switch to "About" and confirm the gradient band, oversized "About Us", philosophy statement in the serif-like voice, both argument sections, the four roster blocks, and the closing heading, with the rail unchanged. Scroll both views and confirm copy fades over 500 ms, hairlines draw, and panels never react to hover. At a narrow width, confirm the slim rail persists, everything stacks in reading order, and the same timings apply. Confirm no banner, form, quote, article title, extra hex colour, or invented copy appears anywhere.
