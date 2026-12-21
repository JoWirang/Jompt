---
title: LedgerLens
sourceUrl: https://letmeexplain.eu
siteType: Education
author: agot
tags: education, finance, video-library, letter-animation, cream
---

# LedgerLens

## Role

You are a senior front-end engineer building a one-page companion site for LedgerLens, a fictional video channel that teaches candidates preparing for a three-level professional finance analyst programme. Build one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. All names, people, statistics, and copy in this specification are invented. The founder portrait and any channel artwork are labelled placeholder boxes, never photographs of real people.

## Goal

Recreate a warm, editorial landing page on a cream background: a slim navigation with a year-and-level learning library menu, a large headline whose letters animate in one by one, a short directory description, two credential statistics, a founder card, a membership unlock panel, and a long small-print disclaimer above a quiet footer. The defining motion is typographic: headline and paragraph text is split into individual letters that rise and fade with staggered delays, while whole blocks drop in from above the fold on load. There are no CSS transitions on the page at all; every movement is script-driven, so the build must reproduce the measured script timings exactly.

## Rules

- Split animated text into per-letter spans in JavaScript, preserving spaces and line breaks, and give the parent an accessible label with the full sentence so screen readers never read letter by letter.
- Use the exact palette, type sizes, breakpoints, and motion values below. Do not add hover transitions that are not specified; unmeasured hover behaviour is labelled not recorded.
- Honour prefers-reduced-motion: reduce by showing all letters and blocks in their final state immediately, with no drop, rise, or fade.
- Placeholder media carry a small label such as "FOUNDER PORTRAIT PLACEHOLDER" inside the box.
- The disclaimer is real readable text at small size, never an image.
- Do not add pricing, a checkout, a login form, a course catalogue grid, or a newsletter signup; none belong on this page.

# Replica Specification

## §1 Palette and type

Colours, measured from the stylesheet tokens:

- Cream page background: #f3efea.
- Ink: #0d0d0d for text and dark panels. Soft black: #201f1f.
- Sand border and divider: #e3dad0, also used at sixty percent opacity for hairlines.
- Lavender accent: #e1cdf4.
- Signal red accent: #e93118.
- Deep burgundy accent: #54071c.
- Lime accent: #e4ff7c.
- Link blue, used only inside body copy links: #0099ff.

The accent colours appear as flat blocks and chips behind the founder and membership areas: lavender, red, and burgundy panels with cream or ink text, and a lime highlight behind key words. Keep them flat, with no gradients and no shadows heavier than a hairline.

Type:

- Primary face: a neo-grotesque in the PP Mori family, weight 400 with semibold 600 for emphasis. Fallback stack: "PP Mori Regular", Inter, sans-serif. If the named face is unavailable, Inter at the same sizes is the approved substitute.
- Base size 18px, line height 123 percent, letter-spacing -0.02em.
- Hero headline: 62px, line height 100 percent, letter-spacing -0.02em, weight 400. A secondary display size of 54px and a tertiary size of 52px are used for the largest supporting lines.
- Section display lines: 36px and 32px, line height 100 percent.
- Supporting sizes measured on the page: 24px, 22px, 20px, 18px, 16px, 14px, 13px, and 12px. Navigation and menu items are 14px to 16px. The disclaimer is 12px to 13px in ink at reduced opacity.
- Paragraph spacing token: 40px. Bold weight 600; italic emphasis uses Inter italic at weight 700.

Layout:

- Content column centred with generous side padding: 32px on desktop, 20px on mobile. Section padding measured at 64px vertical and 32px horizontal for large blocks, 40px by 32px for panels, 24px by 32px for cards, and 22px by 16px for compact rows.
- Corner radius 12px on cards and panels. Buttons are pills.
- Breakpoints measured: 1440px, 1024px to 1439.98px, 810px to 1023.98px, and at or below 809.98px. A second component family switches at 810px to 1439.98px versus at or below 809.98px.
- On a 390px wide phone the hero headline renders at 36px, the page is about 3187px tall, and there is no horizontal overflow.

## §2 Navigation

A slim top bar on the cream background. Left: a small square logo placeholder and the wordmark "LedgerLens" in 16px semibold. Centre or right: "Learning Library" with a chevron, and "FAQ". The Learning Library item opens a menu organised by exam year and level:

- 2026 — Level 1 module coverage, Level 2 module coverage, Level 3 module coverage.
- 2027 — Level 1 module coverage, Level 2 module coverage, Level 3 module coverage.
- 2028 — Level 1 module coverage, Level 2 module coverage, Level 3 module coverage.

Each entry is a plain link in 14px ink on cream, grouped under a muted year label, with sand hairlines between groups. The menu is a dropdown panel with 12px radius and a sand border. Its open and close timing was not recorded; build it as an instant toggle with aria-expanded state, and do not invent a fade. On mobile the same entries stack in a full-width panel under the bar, years first, levels indented.

The whole navigation block drops into place on load: it starts translated 94px above its final position at full opacity and settles over 500ms with cubic-bezier(0.12, 0.23, 0.5, 1) and no delay. A second long linear animation of 10000ms runs on the same container in the rendered page; its visual purpose was not recorded, so do not reproduce any visible effect for it beyond the drop.

## §3 Hero

The hero opens with a small eyebrow line, "Official companion to the LedgerLens video channel", set as a display line, followed by the main headline "Video Channel" at 62px, or combined as one two-line headline block: line one at 36px to 52px, line two at 62px. Under it, a directory paragraph at 20px to 22px: "A complete directory of videos, upcoming releases, and answers to programme questions." A second paragraph explains the channel: "LedgerLens is a video channel dedicated to analyst programme candidates, offering high-quality, comprehensive video tuition across all three exam levels since twenty twenty-one."

Every word of the eyebrow, headline, and paragraphs is split into letters. On load, letters rise from a small offset and fade in with the stagger system measured in §8A: the dominant pattern is 400ms per letter with cubic-bezier(0.44, 0, 0.56, 1), delays stepping through 0ms, 100ms, 300ms, 450ms, 600ms, and 750ms across a line; larger display letters use 800ms on the same curve with delays of 0ms and 200ms. The effect is a soft typewriter wave, not a bounce: no overshoot, no rotation, no scale change.

Hero blocks also drop in as whole units before their letters play: one block starts 462px above its place and settles over 700ms after a 300ms delay; another starts 334px above and settles over 600ms after 200ms; another starts 208px above over 600ms after 100ms; a centred block starts 82px above over 400ms after 100ms, keeping its horizontal centring transform throughout. All four use cubic-bezier(0.12, 0.23, 0.5, 1) at full opacity. Two supporting blocks fade up instead: opacity 0.001 to 1 while rising 56px, over 400ms cubic-bezier(0.44, 0, 0.56, 1) after a 700ms delay. One small block fades up 25px over 400ms on the same curve with no delay. One element is set instantly with a 0ms linear step and must simply be present.

## §4 Credential statistics and founder

Two statistic blocks sit in a row under the hero copy, each with a large display value and a label:

- "Programme prep provider since 2025" — the label under a badge-style block.
- "120k+" with the label "Loyal subscribers".

Values are 36px display type; labels are 14px to 16px. These blocks use the fade-up pattern: opacity 0.001 to 1, rising 10px, over 400ms cubic-bezier(0.44, 0, 0.56, 1) after a 200ms delay, identical across all breakpoints.

The founder block pairs a portrait placeholder box, radius 12px, with text: "LedgerLens was founded by Tomas Lindqvist, a charterholder and fellow member of the accountants association. He has been a full-time finance tutor for the last twenty years, focusing on financial statement analysis, investment, and risk management." A footnote line explains the association abbreviation. Under the text, a link "Find Tomas on the professional network" and a caption naming the founder and role: "Tomas Lindqvist, Founder of LedgerLens". The founder block letters animate with the same 400ms and 800ms letter system when it enters; the exact scroll trigger threshold was not recorded, so start it when the block is first visible in the viewport and run it once.

Accent panels in lavender #e1cdf4, red #e93118, and burgundy #54071c sit behind or beside the statistics and founder areas as flat colour fields with 12px radius. Text on red and burgundy is cream #f3efea; text on lavender is ink #0d0d0d. A lime #e4ff7c highlight marks one key phrase in the founder copy.

## §5 Membership panel

A wide panel, radius 12px, padding 40px by 32px, ink #0d0d0d background with cream text, or cream background with a sand border in the alternate breakpoint variant. Heading at 32px to 36px: "Unlock full channel access with channel memberships". Body at 18px: "Most of our content is exclusive to members. Join LedgerLens through channel memberships to unlock the full library, including premium videos and upcoming releases." A pill button labelled "Unlock access" in cream on ink, or ink on lime #e4ff7c in the dark variant, links outward; in the build it points to a placeholder address on the example domain, written mid-sentence in any surrounding copy, for example "the button links to memberships.ledgerlens.example and opens in a new tab" as a code comment only, never as visible copy.

The panel heading letters animate with the 800ms letter pattern; the body uses 400ms letters. The button itself has no measured hover or press animation; keep it static except for a visible focus ring, and label hover behaviour not recorded in code comments.

## §6 Disclaimer and footer

Below the membership panel, a long disclaimer in 12px to 13px ink at reduced opacity, several sentences covering: the channel is an approved prep provider for the programme; only approved providers may use the institute's copyrighted materials; materials are updated every year and validated; the products substantially cover the curriculum; question counts refer to unique original questions; official mock exam questions are not included beyond end-of-reading questions; the institute does not endorse or warrant the products; and the programme names are trademarks of the institute. Write this in your own fictional wording for the invented programme; do not copy any real institute text. A "Read more" link follows the paragraph.

Footer: a sand hairline, then a row with "Learning Library" year and level links repeated in compact form, "FAQ", and "Privacy policy". A second row holds "Cookie Settings" as a button, the copyright line with the fictional brand and year, and "Designed by Studio Northlight" as a credit. On mobile the footer stacks: links first, then cookie settings, copyright, and credit. The footer blocks fade up 10px over 400ms cubic-bezier(0.44, 0, 0.56, 1) after a 200ms delay, matching the statistics pattern.

## §8A Motion Table

Source labels: CDP means rendered capture of the live page, JS means a script or appear-animation literal, CSS means measured in the stylesheet, and not recorded means unverified. There are zero CSS transition or animation declarations on this page; every row is script-driven. Reduced-motion fallback for every row: final state immediately, no letter stagger, no drop or rise.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Load | Navigation container translateY | -94px to 0, opacity 1 throughout | 500ms / delay 0ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP and JS |
| 2 | Load | Navigation container long linear pass | purpose not recorded | 10000ms / delay 0ms | linear | CDP |
| 3 | Load | Centred hero block translateY, keeping horizontal centring | -82px to 0 | 400ms / delay 100ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP and JS |
| 4 | Load | Tall hero block translateY | -462px to 0 | 700ms / delay 300ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP and JS |
| 5 | Load | Hero block translateY | -334px to 0 | 600ms / delay 200ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP and JS |
| 6 | Load | Hero block translateY | -208px to 0 | 600ms / delay 100ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP and JS |
| 7 | Load | Supporting block opacity and translateY | 0.001 and 56px to 1 and 0 | 400ms / delay 700ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP and JS |
| 8 | Load | Second supporting block opacity and translateY | 0.001 and 56px to 1 and 0 | 400ms / delay 700ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP and JS |
| 9 | Load | Small block opacity and translateY | 0.001 and 25px to 1 and 0 | 400ms / delay 0ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP and JS |
| 10 | Load | Instant element opacity | set immediately | 0ms / delay 0ms | cubic-bezier(0, 0, 1, 1) | CDP and JS |
| 11 | Load and scroll | Body letters opacity and rise, main pattern | hidden offset to placed | 400ms / delays 0ms, 100ms, 300ms, 450ms, 600ms, 750ms across lines | cubic-bezier(0.44, 0, 0.56, 1) | CDP |
| 12 | Load and scroll | Display letters opacity and rise | hidden offset to placed | 800ms / delays 0ms and 200ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP |
| 13 | In view | Statistics and footer blocks opacity and translateY | 0.001 and 10px to 1 and 0 | 400ms / delay 200ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP and JS |
| 14 | Load | Small delayed accent fade | hidden to shown | 10ms / delay 1400ms | ease-out | CDP |
| 15 | Load | Small accent settle | offset to placed | 50ms / delay 2300ms | ease-in-out | CDP |
| 16 | Load | Spring-like settle on one element | offset to placed | 650ms / delay 0ms | sampled linear curve, near cubic-bezier(0.22, 1, 0.36, 1) shape | CDP |
| 17 | Hover | Navigation and menu links | colour change only if any | not recorded | not recorded | not recorded |
| 18 | Click | Learning Library menu open and close | hidden to shown | instant toggle in build | none | not recorded |
| 19 | Hover | Membership button | static in build | not recorded | not recorded | not recorded |

Rendered capture summary for scale: eight hundred eighty-one animation events fired during load and scroll, almost all of them per-letter tweens of 400ms or 800ms on cubic-bezier(0.44, 0, 0.56, 1). The same two curves, cubic-bezier(0.12, 0.23, 0.5, 1) for block drops and cubic-bezier(0.44, 0, 0.56, 1) for fades and letters, account for nearly every movement on the page. Script literals agree: durations cluster at 400ms, 500ms, 600ms, 700ms, and 800ms, delays at 0ms, 100ms, 150ms, 200ms, and 300ms, with no spring stiffness values in the page chunk and no scroll-linked parallax.

Free library alternatives: the Web Animations API with per-letter spans reproduces everything; Motion One or GSAP core, both free, are acceptable helpers if the measured durations, delays, and curves are kept. No smooth-scroll library and no scroll-jacking.

## Responsive

- At or above 1440px: full desktop layout, hero headline 62px, statistics side by side, founder portrait beside text.
- 1024px to 1439.98px: same structure, headline steps toward 54px, side padding stays 32px.
- 810px to 1023.98px: headline 52px to 54px, membership panel padding 40px by 32px, founder block still two columns with a narrower portrait.
- At or below 809.98px: single column, side padding 20px, hero headline 36px at 390px width, statistics stack, founder portrait above text, footer stacks, and the Learning Library menu becomes a full-width stacked panel.
- Letter animation timings do not change across breakpoints; the same appear values are declared for desktop, tablet, and mobile variants.
- No horizontal overflow at any width; long disclaimer text wraps within the content column.

## What does not exist

- No pricing, plans, or checkout; membership is a single outbound button.
- No video player or embedded video on the homepage; videos live in the library pages and on the channel.
- No course catalogue, lesson list, or search box on this page.
- No testimonials, logos row, or press mentions.
- No newsletter form, contact form, or login.
- No dark mode; the ink panel is a section, not a theme.
- No CSS hover transitions anywhere; do not invent them.

## Build

Build a single page in this order: navigation with learning library menu; hero with eyebrow, headline, and two paragraphs, all letter-split; credential statistics; founder block with accent panels; membership panel; disclaimer with read-more link; footer. Implement a small letter-splitter that wraps each character in a span, assigns delays from the measured delay ladder per line, and animates with the Web Animations API using cubic-bezier(0.44, 0, 0.56, 1) at 400ms for body text and 800ms for display text. Block drops use cubic-bezier(0.12, 0.23, 0.5, 1) with the measured offsets and delays. Trigger below-fold letter groups once, when first visible. Keep JavaScript dependency-free.

## Verify

Check at 1440px, 1024px, 810px, and 390px widths: hero headline sizes step as specified and render at 36px on the phone, no horizontal overflow, navigation drops 94px over 500ms, hero blocks drop from their measured offsets, letters stagger through the 0ms to 750ms delay ladder without rotation or scale, statistics and footer fade up 10px after 200ms, the menu toggles instantly with correct aria state, the disclaimer is readable selectable text, and reduced motion shows everything in final position immediately. Confirm all copy uses the fictional brand, founder, and programme names, and that placeholder boxes are labelled.
