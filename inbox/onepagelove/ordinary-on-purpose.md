---
title: Ordinary On Purpose
sourceUrl: https://jacobleech.com
siteType: Portfolio
author: tole
tags: portfolio, coming-soon, ticker, scroll-morph, brutalist
---

# Ordinary On Purpose

## Role

You are a front-end developer and interaction designer rebuilding a single-page, deliberately anti-polished portfolio holding page for a fictional independent web designer and maker. The page is a joke told with total technical seriousness: the studio calls itself ordinary, presents that ordinariness like a dictionary entry and a gallery piece, and announces that the real portfolio is still on its way. Build it as one self-contained page with real, working motion — a letter-by-letter entrance, a scroll-scrubbed morph of the giant wordmark from one letterform style to another, an endless ticker, and a blurred, hue-cycling image panel behind a "coming soon" message.

## Goal

Recreate the structure, proportions, colour clash, typography behaviour, and motion of the reference homepage as closely as possible, using entirely fictional branding and copy. The finished page should feel like a printed poster that happens to be alive: a flat acid-green field, deep red type, hairline grey rules and fixed vertical grid lines, tiny mirrored mono labels in the corners, a grey ticker band, an enormous wordmark wider than the viewport, and one centred announcement panel. A visitor should understand in seconds that this is a placeholder with intent — an email link, a clock-like label, a "since" label, and a promise that more is coming — and should be rewarded for scrolling by watching the wordmark's letterforms melt from a decorative display cut into a clean grotesque cut while the definition and announcement fade in beneath it.

## Rules

- Use only the fictional brand, people, and copy given in this specification. Do not reuse any real studio name, personal name, email address, or wording from the reference.
- Media must be labelled placeholder boxes or simple inline vector shapes drawn by you. Do not hotlink, copy, or imitate any real photograph, animation, logo artwork, or image file.
- The giant wordmark must be built from individual letter shapes (inline SVG paths or large text spans) so each letter can animate and morph independently. Do not render it as a single flat image.
- Every millisecond value in the Motion Table is measured; reproduce those timings and easings exactly. Anything marked "not recorded" must be implemented with a sensible default and must not be presented as measured.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- No navigation menu, no footer link columns, no project grid, and no contact form. The only interactive element on the page is one email link.
- Keep the page to a single scroll: hero field, ticker, wordmark section, definition line, announcement panel, end. Do not invent extra sections.
- Links and email addresses must use the `.example` domain only.
- Respect `prefers-reduced-motion`: stop the ticker and hue cycle, show the wordmark in its final letterform, and reveal all content immediately.
- The page must remain legible and unbroken at 1440×900 and 390×844, even though the wordmark intentionally overflows the viewport width.

# Replica Specification

## §1 Palette and type

The palette is a three-colour clash plus one shadow tone, measured from the homepage stylesheet:

- Acid green field: `#26ff00` — the full page background.
- Deep signal red: `#c20000` — all primary type, the wordmark fill, the small logo mark, and a solid block behind the announcement image.
- Light neutral grey: `#d9d9d9` — hairline rules, fixed vertical grid lines, the ticker band background, and the announcement panel background.
- Slightly deeper green: `#21db01` — used only as a hard offset drop shadow behind the giant wordmark (5px right, 5px down, no blur) and as a flat block colour.
- A near-transparent white at roughly five percent opacity appears in an optional column-overlay debug layer; it is not part of the visible design and may be omitted.

That is the entire palette. There are no gradients in the visible design except inside the blurred announcement image treatment, no soft shadows, no rounded corners anywhere, and no secondary accent. The red-on-green pairing is intentionally uncomfortable and must not be "fixed" into something tasteful.

Typography uses three character classes, and the contrast between them is the design:

- Display face: a heavy, condensed, slightly irregular poster sans with tight letterfit, used for the ticker word, the announcement headline, and the first state of the giant wordmark. In its resting state it is set with extremely tight word spacing so multi-word phrases compress into a single block; on hover it swaps to the body face.
- Body grotesque: a clean, neutral neo-grotesque sans in regular and heavy weights, used for the definition line and as the second, morphed state of the wordmark letterforms. Headline-weight usage is weight 900, uppercase.
- Mono face: a bold monospace, small (about 14px), tight letter-spacing, used for all corner labels, the email link, the clock, and the temperature readout.

Base size is 16px with a 1.25 line height. The ticker word is about 50px with very wide letter-spacing (about 1.25em). The announcement headline is fluid, roughly 3.25vw, uppercase, single line, never wrapping. The definition line is small, about 14px. Spacing follows a simple scale of 4, 8, 16, 32, and 64px, with an 8px site gutter on both edges and a 12-column grid underneath, even though most elements ignore the columns and sit at the edges.

## §2 Fixed grid decoration and hairlines

Behind everything, fixed to the viewport and ignoring pointer events, draw thin vertical grey lines: one near each edge (about 8–9px in from the left and right), one at the exact centre, and two fainter companions at the quarter and three-quarter marks on a layer beneath. These lines run the full viewport height and stay still while the page scrolls, giving the impression of graph paper or a layout grid left switched on. A 1px grey horizontal rule sits fixed about 8px from the top of the viewport, and matching 1px rules close the top hero section and the bottom wordmark section about 8px above their lower edges. Nothing else decorates the background: no texture, no vignette, no pattern beyond these lines. An optional fixed noise layer at partial opacity may sit behind the content, but it must be subtle enough that the green still reads as flat.

## §3 Top hero field — corner labels

The first viewport-height section is almost empty, which is the point. It is a column flex layout, minimum height 100svh, with a header row pinned to the top and a footer row pinned to the bottom, and a vast green void between them.

Header row, three zones, each flexible, left/centre/right aligned, 8px padding:

- Left: a small stacked logo mark, about 50px wide, fixed in place near the top-left corner (about 9px from the left, 10px from the top) so it stays visible while scrolling. Draw it as simple red vector letterforms spelling the fictional studio initials in two rows. It sits above the grid lines.
- Centre: empty.
- Right: a single email link labelled "EMAIL" in bold mono, fixed near the top-right corner, and flipped horizontally with a negative X scale so the word reads mirrored. It is a mailto link to `hello@ordinary.example`. The mirroring is deliberate and must be kept; do not add an underline or button styling.

Footer row of the top section, three zones, aligned to the bottom edge, 8px padding, all bold mono at about 14px:

- Left: a clock-like time label, for example "03:33", also mirrored horizontally.
- Centre: a founding label, for example "SINCE 2012".
- Right: a temperature-like label, for example "03°", set in sideways vertical writing mode so it reads bottom-to-top along the right edge.

These labels are static text, not live data widgets; do not wire them to a real clock or weather service. Their slight positional nudges (a fraction of an em left or right) are part of the handmade feel and may be approximated.

## §4 Ticker band

Immediately below the top hero field sits a full-width ticker band with a light grey background and a 1px grey bottom border. Inside, a horizontal track about 100px tall carries the same short word repeated sixteen times in the display face at about 50px, uppercase, red, with letter-spacing around 1.25em so each repetition is widely spaced. Use a fictional repeated word such as "TICKER" or "ORDINARY" — one word, repeated, no separators, no icons. The track is twice as wide as its content needs and translates left by half its width over 120000ms, linear, infinite, producing a slow, stately crawl rather than a news-ticker hurry. The band sits above the wordmark layer. The repeated words are decorative: hide the track from assistive technology and provide no pause button, though reduced-motion users must see it stopped.

## §5 Giant wordmark and scroll morph

The centrepiece is the fictional studio name — use a single eight-letter word such as "ORDINARY" — rendered as enormous individual red letter shapes in an inline SVG roughly 106vw wide, wider than the viewport, centred, with a hard green offset shadow (5px, 5px, no blur). The section holding it is at least one viewport tall, and the wordmark begins fixed and centred in the viewport while the visitor scrolls through the hero, then settles into its natural position in the flow once the scroll sequence completes.

Each letter exists in two letterform states: a decorative, heavy display cut and a clean grotesque cut. On page load, if the page is at the very top, the letters start at half scale and fully transparent, then grow to full scale and fade in, staggered from the last letter backwards, each letter taking 500ms with an ease-in-out curve, a 30ms stagger step, after a 500ms delay. If the page loads already scrolled, skip the entrance and show the letters immediately.

As the visitor scrolls through the hero, the letterforms morph from the display cut to the grotesque cut, scrubbed directly to scroll position — scrolling back reverses the morph. Each letter's morph is a 1000ms ease-in-out tween on the timeline, offset by 100ms per letter from first to last, and the whole timeline is driven by scroll progress across the hero rather than by time, so the perceived duration is however long the visitor takes to scroll. Implement this with an SVG path morphing library or by interpolating between two sets of path data; a crossfade between two stacked wordmarks is an acceptable fallback only if true path morphing is unavailable, and the fallback must still be scroll-scrubbed and staggered per letter.

When the scroll sequence finishes, the wordmark un-fixes and rests in the document flow, and the content beneath it (definition and announcement) fades in. Scrolling back up re-fixes the wordmark and hides that content again. A placeholder space with the wordmark's aspect ratio (roughly 1621:303) reserves its place in the layout so nothing jumps.

## §6 Definition line

Beneath the wordmark, in the revealed content area, sits a small dictionary-style definition of the fictional studio name, set in the body grotesque at about 14px, left-aligned within the grid. Format it like a dictionary entry: a phonetic transcription in italics, the part of speech, then a short, self-deprecating definition. Fictional example: "/ˈɔːdɪnri/ adjective: unremarkable. of no special quality, plain, everyday." Keep it to one or two lines. This block starts fully transparent and fades in over 150ms once the wordmark sequence completes; without scripting it must simply be visible.

## §7 Announcement panel

Below the definition, separated by large vertical margins (about 150px above and below), is the announcement panel. On wide screens it occupies the right-hand portion of the 12-column grid (roughly columns 7 to 13); on narrow screens it spans the full width. The panel has 1px grey top and bottom borders. Inside, a grey inner block, minimum height about 70vh, centres its content with generous padding (about 200px top, 190px bottom, 15px sides) and hides overflow.

Centred in the panel is a single uppercase headline in the display face, fluid at about 3.25vw, red, single line, compressed word spacing, blended with difference mode against what is behind it. Fictional copy: "BACK SOON" or "MORE SHORTLY" — two words, no punctuation, no subheading, no button, no date.

Behind and around the headline, filling the panel absolutely, is a media layer: a labelled placeholder box standing in for a looping animated image, treated with a heavy blur (about 7px), a continuously rotating hue, hard-light blending, and cover fit, over a solid red backing block. The hue rotates a full turn over 8000ms, linear, infinite. The placeholder must be labelled as placeholder media in its accessible text, and the blur plus hue treatment must be applied to it so the panel still reads as a smeared, shifting colour field behind the headline.

Hovering the panel does two things at once: the headline swaps from the display face to the body grotesque at weight 900, grows to about 4vw, turns acid green, and normalises its word spacing; and the media layer scales to 1.1 and rotates 2 degrees. The headline change transitions over 150ms; the media transform transitions over 330ms. Moving the pointer away reverses both. On touch devices the panel simply rests in its default state.

The page ends after this panel. There is no footer content, no copyright line, no social links, and no further sections. The bottom of the page is the panel's lower margin against the green field, with the fixed grid lines and corner labels still visible.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured unless marked "not recorded".

| # | Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|---|
| 1 | Page load at scroll top | Each wordmark letter | Scale 0.5 → 1 and opacity 0 → 1, staggered from last letter backwards, 30ms stagger step, 500ms start delay | 500ms per letter | Ease-in-out (power2.inOut character) |
| 2 | Scroll through hero (scrubbed) | Each wordmark letter | Letterform morphs from display cut to grotesque cut, 100ms timeline offset per letter, driven by scroll progress and reversible | 1000ms per letter on the timeline; perceived duration is scroll-dependent | Ease-in-out (power2.inOut character) |
| 3 | Scroll sequence completes | Definition + announcement content block | Opacity 0 → 1 | 150ms | Default ease; reverses when scrolling back up |
| 4 | Continuous, from load | Ticker track | Translate X 0 → −50% of track width, looping | 120000ms per loop | Linear, infinite |
| 5 | Continuous, from load | Announcement media layer | Hue rotation 0 → 360deg with constant 7px blur, looping | 8000ms per loop | Linear, infinite |
| 6 | Hover on announcement panel | Announcement headline | Display face → body grotesque 900, size 3.25vw → 4vw, red → acid green, word spacing normalises | 150ms | Default ease |
| 7 | Hover on announcement panel | Announcement media layer | Scale 1 → 1.1 and rotate 0 → 2deg | 330ms | Default ease |
| 8 | Hover on a display-face button label, if any is added | Button label | Display face → body face, size grows to 1.5em, weight 500 | not recorded | No transition declared; treat as instant swap |
| 9 | Scroll | Fixed grid lines, logo, email link, top hairline | No movement; they remain fixed while content scrolls beneath | not recorded | Static by design, not an animation |
| 10 | Page load already scrolled | Wordmark letters | Entrance skipped; letters shown at full opacity immediately | 0ms | Conditional on initial scroll position |

No loader, spinner, intro gate, cursor follower, parallax layer, or page-transition effect exists. Smooth scrolling may be applied to the page scroll itself, but its exact smoothing value is not recorded and must not be presented as measured; if used, keep it subtle so the scrubbed morph still tracks the visitor's hand.

## Responsive

Two breakpoints were measured in the stylesheet: 768px and 900px. At 768px and above, the revealed content block gains a slight negative top margin (about −1.5%) so it tucks under the wordmark. At 900px and above, the announcement panel moves into the right-hand columns of the grid; below 900px it spans the full width. Everything else is fluid rather than breakpoint-driven: the wordmark is viewport-width based and overflows by design at every size, the announcement headline scales with viewport width and never wraps, the ticker word stays about 50px, and the corner labels stay small mono. The top hero field uses small-viewport-height units so mobile browser chrome does not crop it. Exact intermediate behaviour between 390px and 1440px widths beyond the two measured breakpoints is not recorded; verify at 1440×900 and 390×844 and keep the layout unbroken in between. On narrow screens the mirrored email link and sideways temperature label must remain inside the viewport and must not overlap the logo.

## What does not exist

- No navigation, menu, or hamburger control.
- No project list, case studies, client logos, testimonials, or services section.
- No about text beyond the one-line dictionary definition.
- No contact form, newsletter signup, or social links; one mirrored email link only.
- No footer, copyright line, or legal links.
- No cookie or consent banner, modal, toast, or chat widget.
- No search, filtering, pagination, or any second page.
- No prices, products, booking, or commerce of any kind.
- No dark mode or theme toggle; the green field is the only theme.
- No video, audio, or photographic imagery; one blurred placeholder media layer only.

## Build

Build a single page with semantic landmarks: one hero section containing the top label field, the ticker, and the wordmark section with its revealed content. Use inline SVG for the logo mark and the eight wordmark letters, with two path states per letter for the morph. Use CSS custom properties for the four palette colours, the spacing scale, and the 8px gutter so the clash stays consistent. Implement the ticker and hue cycle as CSS keyframe animations at exactly 120000ms and 8000ms, linear, infinite. Implement the entrance stagger, the scroll-scrubbed morph, and the content reveal with a scroll-triggered animation library or equivalent hand-rolled scroll progress calculation; the morph must reverse on scroll up and the content must hide again. Apply the hover states with CSS only. Add the reduced-motion fallbacks described in the Rules. Keep all copy fictional, all media labelled placeholders, and the single email link on the `.example` domain.

## Verify

- At 1440×900, the first screen is a green field with fixed grid lines, a small red logo top-left, a mirrored "EMAIL" top-right, and mirrored time, "SINCE" label, and sideways temperature along the bottom; nothing else.
- The ticker band crawls slowly and continuously, one repeated word, grey band, red display type, and stops under reduced motion.
- On load at the top, wordmark letters grow and fade in from the last letter backwards over about half a second each after a short delay.
- Scrolling morphs each letter from the display cut to the grotesque cut in sequence, scrubbed to scroll, fully reversible; at the end the wordmark settles into the flow and the definition plus announcement fade in over 150ms.
- The announcement panel shows a single-line uppercase headline over a blurred, hue-cycling placeholder field; hovering swaps the headline face, size, and colour over 150ms while the media scales and tilts over 330ms.
- Palette check: only the four measured colours plus the placeholder media colours appear; no gradients, no rounded corners, no soft shadows.
- At 390×844 nothing overlaps, the wordmark still overflows symmetrically, the panel spans full width, and the page scrolls through the same sequence.
- No banner, modal, menu, footer, form, or second page exists; the only link is the mirrored email link to an `.example` address.
