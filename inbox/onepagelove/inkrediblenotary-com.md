---
title: Waxstamp Hollow — Mobile and Remote Document Sealing
sourceUrl: https://inkrediblenotary.com/
siteType: Business & Services
author: agot
tags: notary, documents, marquee, brutalist, pricing
---

# Waxstamp Hollow — Mobile and Remote Document Sealing

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional mobile and remote document-sealing service. You care about oversized condensed display type, hard 2px rules, flat warm paper colour, and motion that is measured rather than decorative. Every number in this specification was captured from a reference page by three methods, in trust order: rendered animation events recorded in a real browser engine (labelled CDP), declarations dissected from the served stylesheet (labelled CSS), and literals found in the served scripts (labelled JS). Where the three disagree, the CDP value wins and the disagreement is stated.

## Goal

Recreate the reference page as a fictional brand: a fixed bordered navigation bar, a viewport-height hero with a giant uppercase headline and a rounded image panel, a scrolling service marquee, alternating editorial service rows, a tabbed pricing block with enormous numerals, an accordion of questions, two closing calls to action, and a near-black footer. The page must feel printed and stamped: warm off-white paper, near-black ink, one umber accent, square corners everywhere except the hero image panel and pill buttons, and no shadows anywhere.

## Rules

- Use only the fictional brand, copy, people, and figures written in this prompt. Do not invent a real company, a real place, a real association, or a real credential.
- Prices are written as plain numbers with no currency symbol and no currency code, exactly as shown here.
- Placeholder contact text, if needed, is written mid-sentence in the form hello at waxstamp dot example, never as the final token of a sentence, and never with a real domain.
- No video element exists on the reference page; do not add one. Imagery is still photography and inline SVG star icons only.
- Every animation must implement the trigger, from-to values, duration, delay, easing, and reduced-motion behaviour in the motion table. Do not add entrance animations that are not listed.
- Keep all borders at 2px solid #010101 unless a section says otherwise. Border radius is 0 except the hero image panel at 48px and pill buttons at 999px.
- The page is one route. Navigation links scroll to in-page anchors; the schedule button is a placeholder link.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet custom properties (CSS):

- Paper: #fbf7f4, the page background and navigation background.
- Ink: #010101, text, borders, pricing header, question title block, and footer background.
- Raw umber: #936a54, hero image panel background behind the photograph.
- Davey grey: #4a4a4a, marquee text and secondary copy.
- Drab brown: #262a10, occasional deep accent panels.
- Columbia blue: #c7e8f3, one soft accent panel.
- Seal brown: #532a12, deepest warm accent, used sparingly for stamps and seals.
- Pure white #ffffff and light greys #dddddd, #cccccc, #999999 appear only in legacy framework chrome (slider dots, lightbox controls) that this replica does not need to reproduce visibly.

Type. Two families only. Display: a condensed heavy sans in the spirit of the reference display face, weight 500 to 700, always uppercase, line-height 0.95 to 1, letter-spacing 1px on section headings. Free substitute: Oswald or Archivo Narrow from a public font library, weight 600. Body: a clean grotesque sans, weight 300 to 400, line-height 1.5. Free substitute: Inter or Public Sans. Sizes measured in CSS: hero headline 13vw, the largest display heading 17vw, section headings 4.8vw with line-height 0.95, pricing numerals 11vw rising to 17vw and 27vw at small widths, marquee text 40px weight 500, navigation buttons 2em, question body copy 1.5em with line-height 1.5, small labels 13px to 14px, body copy 18px to 24px in editorial rows. The hero headline is centre-aligned in one variant and left-aligned in the flex variant; this replica uses the flex variant with the image panel beside the type.

Layout constants: page side margins 20px for the fixed navigation, section padding 60px vertical and 5 percent horizontal in the hero, 40px horizontal in question rows, content max-width none — sections run edge to edge between 2px rules. There is no drop shadow, no gradient, and no blur anywhere on the page.

## §2 Fixed navigation

A fixed bar inset 20px from each side, background #fbf7f4, bordered left, right, and bottom with 2px solid #010101. Inside, a grid of two columns (brand block, then menu). The brand is the wordmark in display type at roughly 32px with a small four-point star icon. Menu items, left to right: Who are we, Add'l Services, Pricing, FAQs, and a filled Schedule now button on the right edge. Each menu cell is full height with a 2px bottom border and a right border in #010101, font-size 2em in display type, uppercase. The current-page cell carries an extra marker class but no visible colour change. Hovering any cell transitions its background colour over 300ms with the default ease; this is the single most-repeated rendered animation on the page, recorded 15 times in one CDP pass across the plain, right-side, schedule, and current variants of the cell (CDP). At widths of 991px and below the menu collapses behind a burger button and the button row is hidden; the bar remains fixed with the same 20px insets.

## §3 Hero

Minimum height 86vh, rising to 91vh at one breakpoint and 75vh at another; use 86vh at desktop. Padding 60px top and bottom, 5 percent sides. Bottom border 2px solid #010101. Layout is a flex row, space-between, centre-aligned, with a 100px column gap: text block left, image panel right. Above the headline, a small uppercase eyebrow reads "mobile and remote online" at 14px with wide letter-spacing. The headline reads "we seal the paperwork" set in display type at 13vw, weight 700, line-height 1, uppercase, margin 0. Under it, one sentence of body copy at 24px: a fictional promise that signing can happen at a kitchen table, an office desk, or on a video call, in about ten minutes. Two pill buttons follow: Schedule now, filled #010101 with #fbf7f4 text, and See pricing, outlined 2px. The image panel has max-width 600px, background #936a54, border-radius 48px, overflow hidden, and holds a still photograph of hands, paper, and a stamp; use a placeholder image with descriptive alt text and never a photograph of an identifiable real person. A circular star badge overlaps the panel corner. No entrance animation was recorded for hero elements in CDP; the hero is present on first paint. Do not add a fade or rise.

## §4 Service marquee

Directly under the hero, a full-width strip between 2px rules carries a repeating list of services in display type at 40px, weight 500, uppercase, colour #4a4a4a, each item separated by a small circle-star SVG icon. The list, duplicated once for a seamless loop, reads: apostille services, acknowledgements and jurats, oaths and affirmations, immigration documents, copy certification, real estate, business documents, vehicle title transfers, consent forms, power of attorney, signature witness, prenup agreements, and much more. In the reference the strip is driven by script-based interaction code rather than a CSS keyframe; no marquee keyframe exists in the stylesheet and no marquee animation event was captured by CDP, because the movement is transform updates from script, not a registered animation. Implement it as a CSS keyframe translating the track from 0 to -50 percent, linear, infinite, at a slow constant speed of roughly 40 seconds per loop, and label this honestly in code comments as a reconstruction, not a measured value. Pause on hover. Under reduced motion the strip is static and the list wraps.

## §5 Editorial introduction rows

Two stacked rows, each a grid with a narrow label column and a wide copy column, separated by 2px rules. Row one heading, display type 4.8vw uppercase: "beyond the stamp". Copy: a short paragraph saying the service is not only ink and paper, that the team guides clients through paperwork and checks every line before sealing. Row two heading: "digital sealing magic". Copy: two paragraphs, the first about encrypted documents and a personal touch, the second about trained, screened, bonded and insured signing agents who keep the process straightforward. A third short row carries the heading "fast, convenient, and professional" with a single badge line, "Bonded and insured", beside a star icon. Section headings in one variant carry a light text-shadow that transitions over 200ms (CSS); implement the shadow as 3px 3px 0 #c7e8f3 on hover only, transition text-shadow 200ms ease. Body copy in these rows is 24px, line-height 1.5, max-width about 900px.

## §6 Additional services

A heading row reading "additional services" in display type, then six service blocks. Each block has a small uppercase label, a display heading at 4.8vw, one paragraph, and a star icon, laid out in alternating two-column rows with 2px top rules. The six, with fictional copy in the same spirit: estate planning, heading "getting your ducks in a row", about wills and trusts checked and sealed; apostille services, heading "world-ready docs in a jiffy", about preparing documents and handling the legwork with the relevant state office; field inspector, heading "keeping it real with on-site detail", about confirming property details in person; depositions and affidavits, heading "your words set in stone", about sworn statements locked in legally; construction agreements, heading "building bonds, sealing deals", about contractor signatures verified; performing marriage ceremonies, heading "making your big yes official", about legally certifying the ceremony. A pill button under the grid reads Check availability. Blocks have no scroll-triggered reveal in the captured data; they are static on entry. The only motion in this section is button hover, covered in the motion table.

## §7 Pricing

Heading "brutally simple pricing" in display type at 11vw. Below, a tabbed block: a grid of 1.2fr to 3fr, tab list left, panel right, gap 0. The pricing header strip is background #010101 with #fbf7f4 text, padding 4px vertical. Three tabs: Mobile, Remote online, Apostille. Each panel shows the words "starting at", then the figure in display type at 11vw, then a paragraph, then a bulleted list with star bullets. Mobile starts at 60: travel to home or office, one document with one certificate, on-demand printing, 8 for each additional certificate, 5 for each additional signer. Remote online starts at 25: signed and verified from anywhere in ten minutes or less, one document with one certificate, 8 for each additional certificate, 5 for each additional signer, up to five participants. Apostille starts at 295: documents made globally recognised in three to seven days, courier coordination, expedited delivery, remote online sealing included, 5 for each additional signer, state processing fees included. Tab switching in the reference is script-driven; no tab animation event was captured, so implement an instant panel swap with the active tab inverted to #010101 background and #fbf7f4 text, and give the tab buttons the same 300ms background transition as the navigation cells. Figures are plain numbers with no currency symbol or code.

## §8 Questions accordion

A flex grid: title block 40 percent width, background #010101, padding 80px 40px 0, carrying the eyebrow "frequently asked questions" and the heading "must-know info" in #fbf7f4 display type; question list 60 percent. Each question row has padding 40px 40px 30px, a 2px bottom border, cursor pointer, the question in display type at 32px, and an arrow SVG at the right. Eight questions with fictional answers in the same spirit: do I need an appointment; what do I need for my appointment; are you available on weekends; can you give me legal advice; how does online sealing work; can you seal my documents if I am out of the country; what type of documents can you seal online; is online sealing even legal. Answers are 1.5em, line-height 1.5, max-width 98 percent, overflow hidden. The reference opens answers with script-driven height animation; no accordion animation event was captured by CDP and no height transition exists in the stylesheet, so implement a measured reconstruction: animate max-height and opacity over 300ms ease, rotate the arrow 45 degrees over the same 300ms, allow only one open row at a time, and label it a reconstruction in comments. Keyboard: each row is a button with aria-expanded.

## §8A Motion Table

Source labels: CDP means a rendered animation event recorded in the browser engine during load, scroll, hover, and click passes. CSS means a declaration dissected from the served stylesheet, with the raw count of transition declarations sanity-checked at 11. JS means a literal in the served scripts. Trust order is CDP, then CSS, then JS. Artefact animations from consent banners, loaders, spinners, and media players were excluded; the one spinner in the stylesheet belongs to a lightbox that never opened and is listed only as not existing.

| # | Element and trigger | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Navigation cell background, hover and focus | transparent to filled tint | 300ms, delay 0 | ease | none, fixed bar | plain CSS transition; no library needed | instant change, no transition | CDP, 15 events |
| 2 | Schedule cell background, hover | filled to lighter fill | 300ms, delay 0 | ease | none | plain CSS | instant | CDP, 2 of the 15 events |
| 3 | Bordered link block background, hover | paper to tint | 300ms, delay 0 | ease (default, not stated) | none | plain CSS | instant | CSS |
| 4 | Circular button, all properties, hover | rest to hover state | 300ms, delay 0 | ease (default) | none | plain CSS | instant | CSS |
| 5 | Rounded pill button, all properties, hover | rest to hover state | 200ms, delay 0 | ease (default) | none | plain CSS | instant | CSS |
| 6 | Primary button background, hover | ink to umber | 200ms, delay 0 | ease (default) | none | plain CSS | instant | CSS |
| 7 | Secondary button background, hover | paper to tint | 200ms, delay 0 | ease (default) | none | plain CSS | instant | CSS |
| 8 | Section heading light shadow, hover | no shadow to offset shadow | 200ms, delay 0 | ease (default) | none | plain CSS | no shadow | CSS |
| 9 | Service marquee track, continuous | translateX 0 to -50 percent, loop | about 40000ms per loop, reconstruction | linear | runs regardless of scroll; pause on hover | CSS keyframes; free alternative is the same keyframes, no library | static wrapped list | JS-driven in reference; no CDP event, no CSS keyframe |
| 10 | Question accordion open and close, click | height 0 and opacity 0 to natural height and opacity 1; arrow rotate 0 to 45 degrees | 300ms, delay 0, reconstruction | ease | none | plain CSS plus a small script; free alternative is the native details element | instant open, arrow still rotates instantly | JS-driven in reference; no CDP event |
| 11 | Pricing tab swap, click | panel A to panel B, active tab inverted | 0ms swap, 300ms tab background | ease | none | plain script; no library | instant | JS-driven in reference; no CDP event |

Honest caveats for this table. The reference stylesheet contains exactly 11 transition declarations and one keyframe, a lightbox spinner at 800ms linear infinite, which never rendered. There is no reduced-motion block in the reference stylesheet at all; every reduced-motion behaviour above is an accessibility addition by this replica, not a measured value. Script grep found a single duration literal of 500 and one easing name, both inside framework code, with no stagger values; no JS-side motion parameter could be attributed to a visible element, so none is specified. The marquee, accordion, and tab movements are real but script-driven, so their timings are reconstructions and are labelled as such.

## §9 Closing calls to action and footer

Two stacked blocks between 2px rules. First: heading "need a document sealed" in display type, one sentence offering an appointment as early as today, and a filled pill button reading Schedule now. Second, aimed at property professionals: heading "are you a real estate professional or title company", a paragraph about a dependable signing agent for mortgage closings, lawful process, clear loan-document guidance, and swift digital returns, and an outlined pill button reading Let's chat. The footer is background #010101, padding 40px vertical, overflow hidden, with a navigation row space-between: wordmark and star left, links right with 40px left margins, then a bottom row with a copyright line for the fictional brand and links reading Terms and Conditions and Contact Us. Footer text is #fbf7f4 at 1rem, weight 300. A giant display-type wordmark may sit cropped at the footer bottom edge, as the reference footer is built to clip oversized type; keep it aria-hidden.

## Responsive

Breakpoints measured in CSS: max-width 991px, 767px, and 479px, plus min-width 1440px and 768px. At 991px and below: navigation menu collapses to a burger, hero min-height drops toward 75vh, pricing grid becomes one column, question title block goes full width with padding 20px 40px 4px. At 767px and below: hero stacks, headline stays viewport-scaled, pricing figure grows to 17vw, question rows padding 30px sides, footer navigation stacks in a column centred with 60px top margin and 80px gaps. At 479px and below: pricing figure 27vw, question rows padding 20px sides, answer max-width 93 percent, terms-style padding 20px sides. At 1440px and above, display sizes keep scaling with viewport width; cap the hero headline at 260px to avoid absurdity on very wide screens, noting this cap is a replica addition. Mobile rendered capture could not be completed in the headless browser because the page stream stalled in the document head on the small viewport, so these rules come from the stylesheet breakpoints only and are labelled CSS, not CDP.

## What does not exist

No video element, no embedded player, and no moving hero background. No contact form, no booking form, and no checkout; scheduling is an outbound placeholder link. No testimonial carousel, although legacy slider and lightbox styles ship in the stylesheet; their dots, controls, and 800ms spinner never render and must not be built. No cookie banner was observed. No dark mode. No search. No blog or article list. No map. No price calculator. No live chat widget. No scroll progress bar. No parallax was captured. No entrance or reveal animation was captured for any section.

## Build

Build one static page with semantic landmarks: header with nav, main with labelled sections, footer. Use CSS custom properties for the seven palette colours. Use one small script for the accordion, pricing tabs, and marquee pause; everything else is CSS. Fonts: load the free display and body substitutes with font-display swap. Images: placeholder stills with width, height, and alt text; star icons as inline SVG. Keep total script under 10 kilobytes. Anchor ids: who, services, pricing, faqs. Focus styles: 2px outline in #936a54 offset 2px, never removed. Colour contrast: #010101 on #fbf7f4 passes everywhere; #4a4a4a marquee text on #fbf7f4 is large display type only.

## Verify

Check each item before calling the build done. One: navigation cells transition background over exactly 300ms ease on hover and focus. Two: pill and primary buttons transition over 200ms, circular buttons and bordered links over 300ms. Three: marquee loops seamlessly with the list duplicated once, pauses on hover, and is static under reduced motion. Four: accordion allows one open row, is keyboard operable, and reports aria-expanded. Five: pricing tabs swap instantly, invert the active tab, and show figures 60, 25, and 295 with no currency symbol or code anywhere on the page. Six: no video element exists in the markup. Seven: at 390px wide there is no horizontal scroll, the burger menu opens, and the pricing figure is near 27vw. Eight: with reduced motion emulated, every transition is instant and the marquee does not move. Nine: search the built page for the fictional brand only; no real company, place, association, or credential appears. Ten: all borders are 2px, radius appears only on the hero panel and pills, and no shadow appears except the heading hover shadow.
