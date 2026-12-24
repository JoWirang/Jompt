---
title: LayerNest — Tidy Canvas Layers in One Pass
sourceUrl: https://sketchcleaner.com/
siteType: Landing Page
author: tole
tags: plugin, design-tool, landing, mint, one-page
---

# LayerNest — Tidy Canvas Layers in One Pass

## Role

You are a front-end builder recreating a bright, friendly one-page product site for a small add-on that helps interface designers tidy the layer panel of their design files. Build it as a single static page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for two overlay dialogs. Every name, sentence, price, and destination in this specification is fictional placeholder content: use it as written, and do not substitute any real product, studio, person, or place.

## Goal

A visitor should understand within one screen that this is a downloadable add-on for a vector design application, that it removes the tedious organising and renaming chores from preparing a design file for handoff, and that the next step is a single prominent download button. Scrolling then walks through six small features in a grid, three larger highlighted capabilities with visual panels, a video section, and a dark footer that repeats the download call to action and cross-promotes three sibling products from the same fictional studio. The mood is airy and optimistic: near-white icy backgrounds, a mint primary action colour, sky-blue gradients, very large rounded sans-serif headlines, and generous white space. Nothing on the page asks for an account, a form, or a purchase decision beyond the download overlay.

## Rules

- One page only. There is no navigation bar, no menu, no search, no pricing table, and no sign-up form anywhere in this design.
- All copy is the fictional copy given in this specification. Do not invent testimonials, statistics, customer logos, star ratings, or press mentions; none exist in the layout.
- Media is represented by labelled placeholder boxes with a short caption inside each box describing what the artwork would show. Do not hotlink or fabricate photographic imagery.
- The only interactive elements are: a "Watch video" link that opens a video overlay, two download buttons that open a download overlay, hover states on buttons and footer links, and small hover reactions on a few inline illustrations. Everything else is static.
- Links that would leave the page point to fictional destinations under a `.example` domain, for example `https://northbeam.example/layernest`. Never use a real external address.
- Do not add a cookie banner, consent bar, newsletter pop-up, chat widget, or announcement strip. None of those belong in this design.
- Colour is restricted to the seven measured values listed in §1. Do not introduce additional hex colours; tints between them may be produced with opacity over white.
- Motion is restricted to the values in the §8A Motion Table. Where the table says "not recorded", use an instant change or a plain opacity swap and do not invent a duration.

# Replica Specification

## §1 Palette and type

Measured palette, seven values total, used exactly as written:

- Mint action colour `#4df1db` — the download buttons, footer link text, and the top of the mint highlight gradient.
- Sky blue `#2ca7ff` — the deep end of the blue gradient used inside the second word of the wordmark and in the blue highlight panels.
- Deep navy `#093856` — button text and arrow colour on hover.
- Footer navy `#062a40` — the entire footer background.
- Pale ice `#e1f2fd` — the top of the hero backdrop shapes, the video-section wash, and other near-white blue surfaces.
- Slate heading grey `#3c424f` — section headings and feature titles on light backgrounds.
- White `#ffffff` — page background, button label colour, and the visual cards inside the highlight panels.

Body text on light backgrounds is a medium neutral grey described in words only; the hero wordmark's first word is a desaturated steel blue, also described in words, and its second word carries a left-to-right gradient from a lighter sky tone into `#2ca7ff`, clipped to the letterforms. The subtitle under the wordmark is a very pale blue-grey, large and light. Gradients to reproduce: the hero backdrop fades from pale ice at the top to white; the automator highlight panel fades from a translucent bright cyan-blue at the top to a deeper translucent blue at the bottom; the mint highlight panel fades from `#4df1db` down to a near-white mint; the video section washes horizontally from `#e1f2fd` toward white.

Typography is a single rounded humanist sans-serif family throughout, in weights from regular to extra-bold/black. Describe it by character only: soft terminals, open apertures, friendly geometric feel. The hero wordmark is about 88px at desktop width, medium weight, tight 1.1 line-height, with the second word extra-bold and gradient-filled. The subtitle is about 68px, pale, on one or two lines. Section headings are about 40px extra-bold in `#3c424f` with 1.2 line-height. Feature titles are about 22px semibold. Body copy is 16–17px with a comfortable 1.6 line-height. Buttons are uppercase, extra-bold, letter-spaced by about 2px, with 20px vertical and 36px horizontal padding and a barely-rounded 2px corner radius. The content column is at most 1280px wide with 40px side padding on desktop, narrowing at smaller widths.

## Hero

The page opens with a full-viewport-height hero, capped at about 880px tall, with roughly 104px of top padding. Behind the content sit three stacked, wide chevron or envelope-flap shapes clipped with a polygon that dips to a point in the centre; each layer is a pale-ice-to-white vertical gradient, and the three layers are offset so their pointed bottoms form a shallow nested V. The whole hero background also fades from pale ice to white.

Centred in the hero, top to bottom:

1. A product mark placeholder box, roughly square, labelled "LayerNest product mark — layered diamond with a shine sweep". A soft shine highlight sits over the mark and slowly pulses and rotates (see §8A); it is decorative and never intercepts clicks.
2. The wordmark as the page's single top-level heading: "Layer" in steel blue followed immediately by "Nest" in the sky-blue gradient, no space between the words.
3. A subtitle line in pale blue-grey: "A design-app add-on that leaves every file neat as a pin."
4. A "Watch video" link with a small triangular play glyph to its left, in sky blue, extra-bold, about 20px. Hovering deepens the link and the play glyph toward a darker blue.
5. The primary download button: mint `#4df1db` background, white uppercase label "Download", a small right-pointing arrow glyph after the label, and a soft mint-tinted drop shadow. On hover the label and arrow turn deep navy `#093856` and the shadow grows and softens.

There is no header navigation, no logo in a corner, and no secondary button in the hero. The composition is a single centred column over the chevron backdrop.

## Intro statement and feature grid

Below the hero, a centred intro block: a 40px heading "Speed up organising and renaming chores", then a paragraph of about two lines, constrained to a readable measure, reading: "LayerNest exists to speed up layer organisation and renaming chores, and to smooth the handoff to developers, fellow designers, and clients." The paragraph sits in the medium grey body colour.

Under it, a grid of six features in three columns and two rows on desktop, each cell left-aligned with a small illustrative icon placeholder above a 22px title and a short paragraph. The six fictional features, in order:

1. "Remove unused styles" — "If you are going for ultra-tidy design files, you have to do it properly. LayerNest removes layer styles that are switched off and not actively used anywhere."
2. "Find and select hidden layers" — "Finished files are no place for hidden, often forgotten layers. Select every hidden layer at once so you can review or delete them in a single batch."
3. "Fix border positions" — "Inconsistent border positions change how corner radii and margins are perceived. Keep border position consistent across every bordered layer in the file."
4. "Smart group renaming" — "Keep layer naming consistent by renaming groups from your own naming conventions combined with the text inside them, for example turning a group into button-donate."
5. "Interpretive layer renaming" — "Non-descriptive names like Rectangle 32 copy make handoff harder. LayerNest recognises a long, thin rectangle and renames it to divider."
6. "Identify mask groups" — "Groups containing masked content have to be expanded before anyone can see what is masked. Rename those groups in a logical way, automatically."

Two of the icon illustrations react to hover: a divider illustration whose parts shift colour, and a text-lines illustration whose lines swap emphasis. Both reactions are colour-only, 250ms ease-in-out (see §8A). The icons themselves are simple flat line-and-shape drawings in the palette blues and mint; placeholder boxes labelled with the feature name are acceptable.

## Highlight panel: the automator

A full-width band, about 804px tall on desktop, filled with the translucent cyan-to-blue vertical gradient and white text, with a soft blue shadow beneath it. Inside, a two-column row: text on one side, a white visual card on the other. The heading reads "Leave it to LayerNest" and the paragraph reads: "Let the automator run four of the most powerful tidying features at the same time. Perfect for putting a file in order after the fact." The visual card is white with a 2px radius, about 520px wide, vertically centred against the band, containing a placeholder box labelled "Screenshot placeholder — automator panel listing four tidying actions with toggles". The card slightly overlaps the band's vertical centre rather than sitting in normal flow padding.

## Highlight panel: bitmaps

A second full-width highlight, this time on white, with the mint gradient panel (`#4df1db` fading to near-white mint) forming a coloured block behind one half. Heading: "Find and select bitmaps". Paragraph: "Unused bitmaps clutter the layers panel and needlessly weigh down the file size. LayerNest searches the file for bitmaps and selects them for easy reviewing." The visual is again a white card with a placeholder box labelled "Screenshot placeholder — layers panel with bitmap layers selected", its image area keeping roughly a 5:3 ratio. Alternate the text/visual order relative to the automator panel so the page zig-zags.

## Highlight panel: sorting

A third highlight mirroring the bitmaps layout but with the blue gradient block, and the text/visual order flipped back. Heading: "Top-to-bottom group sorting". Paragraph: "Make sense of layer order again by sorting a selection of layers by their horizontal or vertical position on the canvas." Placeholder box label: "Screenshot placeholder — layer groups reordered top to bottom". These three highlights are the only coloured bands on the page; everything between them is white or pale ice.

## Video section

A pale section washed horizontally from `#e1f2fd` to white, with about 108px of vertical padding. Centred inside: a heading "See how it works" in sky blue at about 40px, with generous space beneath it, then a wide video placeholder box, at most about 1019px wide and 90% of the container, labelled "Video placeholder — two-minute walkthrough of the tidying features, 16:9". The placeholder is a flat panel with a centred play glyph; it does not autoplay and carries no controls of its own. Activating the hero "Watch video" link, or the placeholder, opens the video overlay described below.

## Overlays: video and download

Two fixed, full-viewport overlays share one pattern: a translucent black backdrop, content centred, hidden by default, toggled by fading. The video overlay contains a 16:9 placeholder box labelled "Embedded video placeholder" and closes when the backdrop area around it is clicked. The download overlay contains a white card, roughly 520px wide, with the heading "Get LayerNest", one line of fictional text — "Free for personal projects. A studio licence is $24 per seat, one time." — and a mint button labelled "Download now" pointing to `https://northbeam.example/layernest/download`. Both download buttons on the page (hero and footer) open this same overlay. Pressing the Escape key closes the download overlay when it is open. The fade duration of these overlays is not recorded; implement a plain fade without inventing a specific millisecond value, while the backdrop colour transition that is measured is listed in §8A.

## Footer

The footer is a deep navy `#062a40` region. Its top part repeats the hero composition in miniature on the dark background: the product mark placeholder with the same slow shine, the wordmark "LayerNest" with the gradient second word, and a second mint download button identical to the hero's, including the arrow glyph and hover behaviour. Behind this block, the three chevron shapes reappear as extremely faint pale outlines over the navy.

Below that, a row of three sibling-product columns, each with a small logo placeholder, a white 22px product name, a muted blue-grey description, and a mint link with a small arrow that shifts colour and nudges its arrow on hover:

1. "Northlight Code Theme" — "A gorgeous dark syntax theme designed with focus in mind. Supports eight or more languages." Link: "Visit Northlight" to `https://northbeam.example/northlight`.
2. "Confetti Canvas" — "Generate a cheerful confetti pattern in your design app with a single click. Easy as pie." Link: "Visit Confetti Canvas" to `https://northbeam.example/confetti-canvas`.
3. "Northbeam Studio" — "We are a design studio from the fictional city of Port Alba. We help startups and businesses refine, design, and launch their digital products." Link: "Visit Northbeam" to `https://northbeam.example/studio`.

The final line is a centred credit in muted blue-grey: "Built with ♥ by Northbeam Studio — Copyright 2026". The heart glyph is small; hovering the credit line makes the heart pulse and turn sky blue (see §8A). There are no social icons, no footer navigation columns, and no legal links beyond this credit line.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are only those actually measured; anything else is "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Always running | Shine highlight over hero product mark | Scale 1 → 1.2 → 1 with opacity 0.4 → 0.8 → 0.4, looping | 5000ms | ease-in-out | Measured stylesheet keyframes |
| Always running | Same shine highlight, rotation | Rotate 0deg → 360deg, looping | 40000ms | linear | Measured stylesheet keyframes |
| Always running | Shine highlight over footer product mark | Same pulse as hero | 5000ms | ease-in-out | Measured stylesheet keyframes |
| Always running | Footer shine rotation | Rotate 0deg → 360deg, looping | 40000ms | ease-in-out | Measured stylesheet keyframes |
| Hover | Download button (hero and footer) | Label colour, arrow fill, and shadow change | 250ms | ease-in-out | Rendered capture and stylesheet agree |
| Hover | "Watch video" link and play glyph | Colour and fill deepen | 300ms | ease | Rendered capture and stylesheet agree |
| Hover | Divider feature illustration parts | Colour shift | 250ms | ease-in-out | Measured stylesheet |
| Hover | Text-lines feature illustration | Colour/emphasis swap | 250ms | ease-in-out | Measured stylesheet |
| Hover | Footer sibling-product links and their arrows | Colour shift toward a deeper mint, arrow moves | 250ms | ease-in-out | Measured stylesheet |
| Hover | Footer credit line heart | Scale pulse 1 → 1.2 → 1 → 1.2 → 1, looping while hovered, fill turns sky blue | 1250ms | ease-in-out | Measured stylesheet keyframes |
| Overlay open/close | Video and download overlay backdrops | Backdrop background transition | 300ms | linear | Measured stylesheet |
| Click | Download buttons, "Watch video" link | Overlay fades in/out | not recorded | not recorded | Script toggles a fade with no duration literal |
| Scroll | Whole page | No scroll-triggered reveals, parallax, or pinned sequences were observed | not recorded | not recorded | Rendered capture |
| Page load | Hero content | No entrance animation observed | not recorded | not recorded | Rendered capture |

Notes: the button and watch-video transitions were confirmed in rendered captures at both desktop and mobile widths with the same 250ms and 300ms values. Interrupted hover transitions can report a near-zero residual duration in a capture; that is an artefact of the pointer leaving mid-transition, not a designed value, and must not be reproduced. There is no loader, spinner, marquee, carousel, or autoplaying media anywhere in the design.

## Responsive

Breakpoints measured in the stylesheet cluster at 1280px, 1024px, 768px, 680px, 414px, and 375px. Behaviour to reproduce:

- The content container keeps 40px side padding on wide screens, stepping down to 32px and then 24px as width shrinks.
- The hero wordmark steps down from about 88px through 80px and 68px and smaller; the subtitle steps down from about 68px through 60px and 52px. The hero's maximum height and top padding also shrink in steps (about 880px/104px, then 780px/80px, then 700px/64px).
- The six-feature grid collapses from three columns to fewer, and some feature cells are hidden entirely at small widths rather than stacked — at phone widths only a subset of the six features remains visible. Preserve that editorial choice: the hidden-on-small features are the border-position and hidden-layers cells.
- The highlight panels stack their text and visual card vertically on narrow screens; the white visual card stops being absolutely centred and flows below the text at full container width.
- At 768px and below, both download buttons change their label from "Download" to "Send Download Link", implying the overlay then offers to email a link instead of starting a direct download. Implement the label swap at that breakpoint; the overlay card copy may stay the same.
- The three footer sibling-product columns stack vertically on phones, and the footer wordmark and button remain centred.
- Both a desktop-width and a phone-width rendered capture were obtained, and the same hover transitions (250ms buttons, 300ms watch-video link) were present at both widths. Fine-grained layout at intermediate widths between the listed breakpoints was not individually verified; interpolate sensibly using the breakpoint steps above.

## What does not exist

- No navigation bar, menu, breadcrumb, or in-page anchor list.
- No pricing table, plan comparison, checkout, or account creation. The single fictional licence line lives only inside the download overlay.
- No testimonials, logos wall, ratings, statistics, or press quotes.
- No blog, changelog, documentation links, or support section.
- No social-media icons or share buttons.
- No cookie or consent banner, newsletter form, chat widget, or pop-up marketing offer.
- No scroll animations, parallax, pinned sections, carousels, accordions, tabs, or sliders.
- No dark-mode toggle; the only dark surface is the footer.
- No real brand, person, studio, city, or product names, and no real external links — every destination is a `.example` address and every name is the fictional one given here.

## Build

Build a single HTML page with one stylesheet and one small script. Structure: a header hero section with the chevron backdrop built from three clipped, gradient-filled layers; a main element containing the intro statement, the six-feature grid, the three highlight panels, and the video section; a footer containing the repeated wordmark and download button, the three sibling-product columns, and the credit line; and the two fixed overlays at the end of the body. Use inline SVG for the play glyph, button arrows, footer link arrows, the heart, and the two hover-reactive feature illustrations so their fills can transition. The shine over each product mark is an absolutely positioned, pointer-events-none layer running the two looping animations from §8A. The script does only four things: opens and closes the download overlay from both download buttons, opens and closes the video overlay from the watch-video link and backdrop clicks, closes the download overlay on Escape, and swaps the download button labels at or below 768px (re-checking on resize). External links open in a new tab. Keep the page fully usable with the script disabled except for the overlays. Contact, if needed anywhere, is `hello@northbeam.example`.

## Verify

- The hero shows the mark placeholder, two-tone wordmark, pale subtitle, watch-video link, and one mint download button, centred over three nested chevron layers, with no navigation anywhere.
- Exactly seven hex colours from §1 appear in the stylesheet; no other hex values are present.
- The feature grid shows six features on desktop and a reduced subset on a phone-width viewport, with the border-position and hidden-layers cells hidden when small.
- The three highlight panels alternate gradient colours (blue, mint, blue) and text/visual order, each with a white visual card and a labelled placeholder.
- Hovering a download button transitions label, arrow, and shadow over 250ms ease-in-out; hovering the watch-video link transitions over 300ms ease; the shine pulses at 5000ms and rotates at 40000ms; the footer heart pulses at 1250ms only while the credit line is hovered.
- Both download buttons open the same overlay; Escape closes it; the watch-video link opens the video overlay and clicking its backdrop closes it.
- At 768px and below, both download buttons read "Send Download Link".
- No cookie banner, form, pricing table, testimonial, or social icon exists anywhere on the page, and every link points to a `.example` address.
