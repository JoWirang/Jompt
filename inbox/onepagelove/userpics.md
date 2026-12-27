---
title: Facefolio Avatar Pack
sourceUrl: https://userpics.craftwork.design/
siteType: Art, Culture & Media
author: agot
tags: avatar-pack, illustration, free-download, landing-page, design-assets
---

# Facefolio Avatar Pack

## Role

You are a senior front-end engineer rebuilding a cheerful one-page product site for a fictional free avatar illustration pack. Work only from the measured specification below. Every brand, product name, price, and line of copy is invented for this build; do not substitute any real studio, marketplace, design tool, or person. Values marked rendered were captured as real animation events in a headless browser session. Values marked declared exist in the stylesheet or scripts but were not triggered during capture, and must be implemented as written without claiming they were observed.

## Goal

Build a bright, white, illustration-led landing page that gives away a pack of one hundred fictional avatar portraits and then upsells a subscription library of illustration packs. The page is a classic long-form asset giveaway: a centred hero with a huge headline and a blue pill download button, rows of colourful avatar placeholders, three feature sections with big centred headings, a download card, a subscription band, a grid of nine related packs, a newsletter block, and a dense footer. The measured body height was 10479px on desktop and 11373px at mobile width, so this is a tall, generous page with large vertical rhythm, not a compact app screen. The tone is friendly and plain-spoken. Nothing should look like a dark-mode software product, a portfolio grid with hover zooms, or a pricing page with comparison tables; it is a gift page with a shop attached at the bottom.

## Rules

1. Fictional everything: the pack is Facefolio, the studio is Northlight Studio, the subscription is Northlight Pro Access, and every related pack name below is invented. No real marketplace, design application, or social network may be named; refer to tools generically, for example "compatible with popular design tools".
2. No currency symbols anywhere. Prices are written as plain numbers followed by the word credits, for example 149 credits per quarter, so the layout keeps its price rhythm without implying a real currency.
3. No telephone numbers and no real email addresses. The only address allowed is hello@northlight.example and it must always appear mid-sentence with words after it.
4. Every avatar, illustration, and pack cover is a labelled placeholder: coloured tiles with captions such as "Placeholder avatar: smiling person with curly hair". Never reproduce, hot-link, or imitate a real illustration, and never use a photograph of a person.
5. Exact values win: the 1000ms reveal, the 100ms delay steps, the 72px headline, the blue pill button, and the hex colours below are measured or declared and must not be rounded into a house style.
6. Reduced motion must be honoured. The source stylesheet carries twenty-three reduced-motion media blocks, mostly from its framework layer; your build must go further and disable the scroll reveals entirely under that preference, showing all content in its final state.
7. The download and checkout actions are decorative. Buttons may open a simple dialog saying the pack would download here, but no file, payment, or account flow may be wired up.
8. Accessibility: real heading order, alt text or aria labels on every placeholder, visible focus rings, form labels that are not placeholder-only, and touch targets of at least 44px.

# Replica Specification

## §1 Palette and type

The page is white-first. Rendered body background is #ffffff and rendered body text is #000000. The working palette, measured from the site stylesheet and declared framework tokens, is:

- Page white: #ffffff.
- Ink black: #000000 for headings and the dark subscription block.
- Soft panel grey: #f8f8f8 for alternating section panels.
- Framework grey 900: #212529, grey 600: #6c757d, and border grey: #dee2e6 for secondary text, captions, and hairlines.
- Pale grey wash: #f8f9fa and #e9ecef for the lightest panel fills.
- Primary blue: #0047ff, the download pill background.
- Hover blue: #336cff, the download pill hover background.
- Deep indigo: #3121e6 for small accents and link emphasis.
- Lime highlight: #bcfe2f, used sparingly as a sticker-like accent behind badges.
- Peach tint: #ffeee1, sky tint: #c0f1ff, and pink tint: #ffd5e8 as the three pastel section washes behind avatar rows.
- Muted caption greys: #979797 and #8b8b8b for footer small print.
- Framework status colours exist in the stylesheet (#0d6efd blue, #dc3545 red, #198754 green, #ffc107 amber, #0dcaf0 cyan) but belong to the framework layer; use them only for form validation states, never as brand colour.

Avatar placeholder tiles should cycle through the pastel tints plus saturated flat colours of your choosing, since the originals are colourful character illustrations; keep each tile flat, with a simple geometric face motif and a visible caption, so nobody mistakes them for finished artwork.

Typography is a single geometric-humanist sans family for everything, self-hosted with light, regular, semibold, and bold weights, falling back to a system sans. Headings are weight 600, colour #000000, letter spacing -0.04em on the largest sizes. The measured scale is:

- Heading 1: 72px, line height 72px, letter spacing -0.04em, margin bottom 40px, maximum width 730px, centred. At mobile width it steps down to 54px with 58px line height, confirmed in the mobile capture where the rendered h1 size was 54px.
- Heading 2: 48px, line height 54px, margin bottom 50px, maximum width 730px, centred; some sections narrow the measure to 644px and raise the bottom margin to 60px. At smaller widths it steps to 42px.
- Body text: 18px to 20px for lead paragraphs, 16px root size confirmed at both widths.
- Download pill: 20px type, 28px line height, padding 20px by 40px, border radius 40px. A compact variant used lower on the page has 18px type, 20px line height, letter spacing -0.01em, padding 23px 30px 23px 25px, and border radius 10px.
- Section blocks: border radius 20px, padding 30px, border 1px solid rgba(26, 7, 104, 0.15). The dark variant is background #000000 with a #000000 border and white text.
- Vertical rhythm is large: major section rows carry margin bottom 200px, the final content section carries padding bottom 120px, and the hero download pill carries margin bottom 200px before the next section begins. Do not compress this rhythm; the airiness is the design.

Breakpoints follow a framework ladder at 576px, 768px, 992px, 1200px, and 1400px, with matching max-width queries just below each step. The avatar rows use a seven-column row on desktop that wraps down through the ladder.

## §2 Header

A slim white header with the fictional Northlight Studio wordmark at the left and a small set of text links at the right, ending in a highlighted Pro Access link. The header elements participate in the same scroll-reveal system as the rest of the page: the logo and the Pro Access link were both captured revealing with the standard 1000ms animation, the link with a 100ms delay. Keep the header static rather than sticky, since no sticky behaviour was measured, and keep it white with no shadow and no bottom border beyond a hairline if needed. On mobile the links collapse to the wordmark plus the Pro Access link; do not invent a full-screen menu overlay, because none was measured.

## §3 Hero

Centred column: a small eyebrow line reading "Free avatar pack", then the heading 1, "100 free avatars for your design projects are here!", then the blue pill button "Download for free" in #0047ff with white text, hovering to #336cff. A secondary text link above or beside the hero reads "More vector and 3d illustrations" and scrolls to the related-packs grid. Below the button, a wide row of avatar placeholder tiles in seven columns, each tile a rounded square with a flat colour background and a simple face motif, captioned as placeholders. The hero stack reveals in sequence: logo first, headline with a 200ms delay, the avatar row with a 400ms delay, and the download pill with a 300ms delay, all on the standard reveal described in the motion table. The hero sits on white; the colour comes entirely from the tiles.

## §4 Colourful characters section

Heading 2: "Colorful set of characters". Lead line: "These friendly heroes are ready to beautify your designs and make them even more useful". A wide illustration placeholder panel follows, then a supporting line: "Edit images as you wish to make them fit your view of design". Layout is centred text over a full-width panel, with the panel image placeholder labelled "Placeholder illustration: crowd of diverse avatar characters". The heading, lead, and panel reveal with delays of 0ms, 200ms, and 300ms respectively in capture, so stagger them in that order.

## §5 Styles and formats section

Heading 2: "100 free avatars created in various styles", with the line "These illustrations are great to be implemented in application design" and a row of avatar placeholders in mixed styles: flat, outline, duotone, and chunky 3d-look tiles, each captioned with its style. Then heading 2: "Each avatar is available in circle and square formats", above a tab-like pair labelled Circle and Square. Switching the tab re-crops every placeholder tile in the preview row from rounded square to full circle and back. The tab content container itself reveals with a 100ms delay in capture. Implement the toggle as two real buttons with aria-pressed state; the crop change may animate border radius over 300ms, which matches the general transition timing measured on the page, but label that choice as your own since the tab switch itself was not captured. Do not add further format options; circle and square are the whole feature.

## §6 Download card

Heading 2: "Grab high-quality vector illustrations for free". Below it, a two-part card: on one side the pack summary, "Facefolio pack — improve your design project using a free package of avatars", with a checklist reading "100 vector avatars created in various styles", "For commercial use", "Vector and raster sources included", "Compatible with popular design tools", and a large "Free" label; on the other side the compact download button variant described in §1. The two halves reveal with 100ms and 200ms delays, the second half being a dark section block. The checklist uses simple tick marks, not icon-font glyphs. The button opens the decorative dialog described in the rules.

## §7 Subscription band

A wide band, split into a dark block and a light block. The dark block, background #000000, carries the pitch: "Get one subscription to take advantage of all the Northlight possibilities", with three benefit lines: "Create beautiful design with thousands of vector illustrations", "Boost your workflow with great-quality interface kits", and "New assets available for you for free during a year". The light block carries the price line "From 149 credits per quarter" and an "Explore Pro Access" button. Both blocks are section blocks with 20px radius and 30px padding, revealing with 100ms and 200ms delays. Keep the price as plain text with the word credits; no currency symbol, no per-month toggle, no feature comparison table.

## §8 Related packs grid

Heading 2: "Need more packs?". A grid of nine pack cards, three per row on desktop, two on tablet, one on small phones. Each card has a cover placeholder, a small category tag reading either Vector or 3D, a fictional pack name, and a price line in credits. Use these invented names and prices: "Isometrica Rooms" 58 credits, "Superscene Worlds" from 28 credits, "Do It Yourself" 38 credits, "Manufactory" 38 credits, "Oh My Startup" 38 credits, "Nuts and Bolts" 28 credits, "Humanity" 38 credits, "Boom" 38 credits, and "Control Room" 38 credits. Cards reveal in reading order with the standard animation and delays cycling through 0ms, 100ms, 200ms, 300ms, and 400ms. Card covers are flat placeholder panels with captions; do not add hover zoom, quick-view, or add-to-cart controls, none of which were measured.

## §9 Newsletter block

Heading 2: "Subscribe to our newsletter to be aware of all releases and updates", with the reassurance line "No spam. Only releases, updates and discounts". A single email field and a subscribe button sit centred under the heading, the block revealing with delays of 0ms for the heading and 500ms for the closing line in capture. The form must have a real label, an email input type, and a decorative submit that shows an inline thank-you message without sending anything. A note under the form may say that questions go to hello@northlight.example and are answered within a few working days.

## §10 Footer

A dense white footer opening with the line "High-quality interface assets for designers and startup creatives", then four link columns. Projects: Storyline, Circa, Icons, Studio. Products: Pro Access, Illustrations, Interface Kits, Graphics, Freebies. Northlight: Order design, Become an Author, About us, Contact us, Blog. Info: License, Privacy policy, Refund policy, Cookies, Terms of use. Below the columns, a row of generic social placeholder icons labelled as placeholders rather than named networks, the studio wordmark, and a copyright line for Northlight Studio with the current year. Footer columns reveal with delays of 100ms, 200ms, 300ms, and 400ms in capture order. All links are decorative anchors to page sections or to a simple placeholder page; none may point at a real external site.

## §8A Motion Table

Trust order: CDP rendered events first, then CSS measured declarations, then JS literals. The capture used a load-mode pass with scroll and hover at 1920 by 1000, plus a mobile pass at 390 by 844. No live human browser observation was performed. The page has no video element and no video files in markup or scripts, and no canvas; all motion is DOM reveal and transition work.

The dominant motion is one reveal used everywhere: elements start at opacity 0 translated -20px vertically, and animate to opacity 1 at translateY 0 over 1000ms with fill mode both, triggered when scrolled into view, with per-element delays of 0ms, 100ms, 200ms, 300ms, 400ms, or 500ms. In capture this appeared as 164 total events: roughly thirty-three genuine 1000ms reveal animations on elements that had received their animated state, a similar number of 0ms initial-state events on the same elements before triggering, which are excluded from the genuine count, and a large set of visibility transitions at 200ms ease-in-out and 500ms ease that are side effects of the reveal system toggling visibility, counted separately below rather than as independent design motion.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Scroll into view, or load for hero | Headings, rows, cards, footer columns: opacity and translateY | Opacity 0, translateY -20px to opacity 1, translateY 0 | 1000ms, delays 0ms, 100ms, 200ms, 300ms, 400ms, 500ms by element | Linear as reported by CDP; the keyframes declare no timing function, so the browser default applies | Once per element, triggered by viewport entry; elements below the fold wait | Scroll-reveal library plus an animate stylesheet; free alternative is IntersectionObserver adding a class that runs the same keyframes | No animation, content visible immediately | CDP rendered, CSSAnimation 1000ms with delays 0 to 500ms, plus CSS measured keyframes |
| 2 | Reveal system bookkeeping | Revealing elements: visibility | Hidden to visible | 200ms on most elements, 500ms on full-width image rows | ease-in-out at 200ms, ease at 500ms | Same trigger as row 1 | Framework and reveal-library side effect; free alternative is to not transition visibility at all | No transition | CDP rendered, CSSTransition visibility, counted as artefact, not design motion |
| 3 | Scroll, sticky pill bar | Pill container: background colour, margin top, backdrop filter, opacity, z-index, visibility | Transparent and static to blurred, offset, opaque | 300ms, no delay | ease-in-out | Changes state after scrolling past a threshold | CSS transitions; free alternative is the same CSS | Instant state change, no blur animation | CDP rendered, CSSTransition 300ms ease-in-out on the pill container |
| 4 | Hover | Download pill and primary buttons: background colour | #0047ff to #336cff | 200ms, from the all-property transition declared six times in the stylesheet | ease-in-out | None | CSS transition | Keep colour change, drop duration | CSS measured, declared; hover pass produced no separate captured event |
| 5 | Hover and focus | Links, inputs, buttons: colour, background, border, shadow | Resting to hover or focus state | 150ms per property | ease-in-out | None | Framework CSS transitions | Instant | CSS measured, declared |
| 6 | Tab switch, circle and square | Preview tiles: border radius and crop | Rounded square to circle | 300ms suggested, matching the page transition family | ease-in-out suggested | None | CSS transition; free alternative is instant swap | Instant swap | Not captured; builder choice, labelled as such |
| 7 | Accordion or collapse, if added | Collapsible panels: height | Collapsed to expanded | 350ms | ease | None | Framework CSS; free alternative is the details element | Instant | CSS measured, declared, no such component confirmed on the page |
| 8 | Carousel, if added | Slides: transform | Slide to slide | 600ms | ease-in-out | None | Framework CSS | Instant | CSS measured, declared, no carousel confirmed on the page |
| 9 | Loading indicators | Spinner and progress stripes | Rotation and background position loops | 750ms linear infinite for spinners, 1000ms linear infinite for stripes | linear | None | Framework CSS | Static indicator | CSS measured, declared, excluded from genuine count as loader artefacts |
| 10 | Legacy animation library | Bounce, flash, pulse, shake, swing, tada, wobble, fade and zoom families | Various | 1000ms default from the animated base class | Library defaults | None | Animate stylesheet; free alternative is to omit entirely | Omit | CSS measured, declared, only the fade-down-small keyframes are actually used |

Genuine event accounting: 164 events were recorded. Excluding the 0ms initial-state duplicates, the visibility bookkeeping transitions, and any loader artefacts leaves roughly thirty-three genuine 1000ms reveal animations plus the six 300ms pill-container transitions. That is comfortably above zero, and the reveal system is the page motion identity: one animation, five delay steps, applied to everything. Script-side motion literals were absent: the scripts are a legacy DOM library, a framework bundle, and a small checkout-script loader, with no duration, easing-array, or stagger literals to report. The checkout loader must not be reproduced; the decorative dialog replaces it.

## Responsive

At 390 by 844 there was no horizontal overflow, scroll width equalled the 390px inner width, the root font stayed 16px, the h1 rendered at 54px, and body height grew to 11373px as columns stacked. The seven-column avatar row wraps to fewer, larger tiles; keep tiles at least 72px wide so faces remain legible. The nine pack cards go three, two, then one per row across the 992px and 576px breakpoints. The subscription band stacks dark over light. The download card stacks summary over button, and the compact button variant with 10px radius is the mobile form. Section row bottom margins of 200px should step down on small screens, but keep at least 96px so the page still breathes. The newsletter field and button stack full width. Footer columns wrap two by two, then one by one. Reveal delays should be capped at 200ms on mobile so stacked content does not feel laggy, which is a builder judgement, not a measured value.

## What does not exist

There is no video, no canvas, no WebGL, no audio, no dark mode, no search, no account area, no cart, no checkout, and no real download. There is no pricing comparison table, no testimonial, no logo wall, no blog feed, and no comment section. There is no sticky header, no mega menu, and no full-screen mobile menu. The circle and square toggle is the only interactive widget besides forms and buttons. The legacy animation library in the stylesheet defines dozens of effects, but only the small fade-down reveal is used; do not sprinkle the others around. Prices, pack names, and the studio itself are fictional, and the credits wording must stay so the page never implies a real store.

## Build

Build as a static page or a light component application; no framework is required. The original stack is a framework grid plus a scroll-reveal library and an animate stylesheet, but the free and cleaner equivalent is semantic HTML, modern CSS grid for the avatar rows and pack cards, and a small IntersectionObserver script that adds the animated class with the per-element delay read from a data attribute. Define the reveal keyframes once: from opacity 0 and translateY -20px, to opacity 1 and translateY 0, duration 1000ms, fill mode both. Generate avatar placeholders locally as inline SVG tiles with flat colours and simple face motifs, each with a caption or aria label. Self-host the sans font with font-display swap. Keep external requests at zero beyond fonts. The decorative download and newsletter interactions are a few lines of script with inline feedback messages. Ensure content is visible if JavaScript fails: the reveal system must enhance, never gate, so set the hidden initial state from script rather than from CSS alone.

## Verify

One: search the build for video tags, canvas elements, and currency symbols, and confirm zero results. Two: confirm the hex values in §1, especially #0047ff, #336cff, #bcfe2f, #ffeee1, #c0f1ff, and #ffd5e8, appear literally in the stylesheet. Three: load at 1920 by 1000 and confirm the hero reveals in order with delays near 0ms, 200ms, 300ms, and 400ms, each over 1000ms from opacity 0 and -20px. Four: scroll the full page and confirm every section heading, card, and footer column reveals once and stays visible. Five: switch Circle and Square and confirm every preview tile re-crops and the buttons expose their pressed state. Six: at 390 by 844 confirm no horizontal overflow, a 54px headline, stacked bands, and one pack card per row. Seven: enable reduced motion and confirm all content is visible with no translation or fading. Eight: disable JavaScript and confirm the page is fully readable. Nine: tab through the page and confirm visible focus on every link, button, tab, and field. Ten: confirm the only email address is hello@northlight.example, never sentence-final, and that no real studio, tool, marketplace, or network is named.

Honesty caveats for the builder: this specification comes from served markup, stylesheet dissection, script inspection, and headless DevTools-protocol animation capture with load, scroll, and hover passes. No live human browser session was used, so the exact feel of hover states and the tab switch is reconstructed from code, and the tab timing in row 6 is explicitly a builder choice. Declared framework motion in rows 7 to 10 was not triggered and may belong to components the page does not use. The reveal values in row 1, by contrast, were rendered repeatedly and can be trusted to the millisecond.
