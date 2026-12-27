---
title: Scarlet Sonnet Writing Device
sourceUrl: https://valentine.getfreewrite.com
siteType: E-commerce
author: tole
tags: [product, editorial, typewriter, red, gallery]
---

# Scarlet Sonnet Writing Device

## Role

You are a front-end developer building a single-page product microsite for a fictional limited-edition distraction-free writing device. Work only from this specification and use fictional copy throughout.

## Goal

Create a bold, editorial, image-led landing page that sells one scarlet writing machine through oversized typography, a love-letter narrative, product photography, a heritage story, a founder quote, technical specifications, and a closing order call to action.

## Rules

- Use only the fictional name Scarlet Sonnet and fictional copy in this brief; do not use any real brand, designer, company, or product name.
- Use placeholder product photography described below; do not hotlink external product images.
- Any contact address must use an `.example` domain, for example hello@scarletsonnet.example. Order buttons may link to `#order`.
- Do not add a cookie banner, consent dialog, newsletter popup, account system, cart, checkout, search, or navigation menu.
- Keep the page as one long scrolling document with no routing.
- Motion timings must match the Motion Table; do not invent additional timed animation values.

# Replica Specification

## §1 Palette and type

Measured palette, limited to seven values: signal red `#e12d36`, near-black `#2b2b2b`, warm orange `#ff8f1c`, pale cream `#fde6bc`, white described in words, and a soft rose tint `#ffdede` for subtle photographic or background accents. Red is the dominant field colour for the hero and quote; white and cream carry the reading sections; orange is reserved for the order-button background and small product details; near-black carries body text and the mechanical keyboard in photography.

Typography is a tight grotesque sans for display and body, paired with a warmer serif-like secondary face for small labels, specification headings, and button text. Display headings are bold, very large, tightly tracked at about -0.03em, with compressed line-height around 0.8–0.85 and balanced wrapping. Body copy is light, roughly 1.5rem on desktop, line-height 1.5, letter-spacing about 0.02em. Small specification text is much smaller and set in compact rows. Text selection reverses to white on red.

## §2 Overall layout

The page alternates full-bleed colour fields with generous white editorial sections. Sections use about 3rem vertical padding on desktop and narrower side padding on small screens. Content containers are full width with side gutters rather than a narrow centred column, so headlines can run almost edge to edge. Photography is large, landscape or widescreen, with small 1rem gutters in grids. The rhythm is: red hero, pale letter section, image gallery, modern-product story, second gallery, heritage story, red quote, specifications, closing call to action.

## §3 Hero

The hero fills 100svh with a flat signal-red background and roughly 1.5rem by 3rem padding on desktop. Across the lower or central field sits one enormous white word, “Sonnet”, with a small superscript trademark-style mark, set at a fluid size around one fifth of the viewport width and cropped confidently by the composition. A large angled photograph of the scarlet device, black keys visible, overlaps the headline; the image is contained rather than cropped, occupies most of the hero width and height, is pointer-transparent, and sits above the type. In a bottom row with space between its ends, place the small label “Scarlet Sonnet Special Edition” and an orange rectangular “Order now” button. Keep the hero almost empty apart from word, machine, label, and button.

## §4 Love-letter introduction

Follow with a tall pale section, minimum height around 100svh on desktop, with a soft photographic paper-like background anchored low and generous padding that overlaps the neighbouring sections through large negative vertical margins. The heading reads “A love letter to writing.” in huge near-black grotesque type, broken over lines. Beside or below it, in a multi-column flex row with wide gaps, place two short paragraphs: one saying that in a world of digital distractions this device restores writing from the heart, and one listing what is absent — no browsers, apps, notifications, AI, or autocorrect — followed by automatic cloud backup. End the section with a stacked manifesto in large type: “No swiping. No scrolling. / No texting, no second-guessing. / Just you and your Sonnet.”

## §5 First gallery

Show a two-column image grid with 1rem gaps. Include a bird's-eye view of the scarlet machine, a three-quarter view in its open carrying case, and detail views of the keyboard, orange power button, and chrome knobs. Images use a 3:2 landscape aspect ratio, fill their cells, and have no captions, borders, or rounded corners. One image may span wider than the others to break the grid. Keep the background white so the red object carries all the colour.

## §6 Modern product story

A sticky-feeling editorial section pairs the huge heading “A modern sonnet.” with the year “2025” set as a small label. Body copy explains that writing tools should be as outspoken as their owner, that the fictional device wraps a beloved distraction-free writing experience in a bold red aluminium chassis with an orange power button and sleek black mechanical keyboard, and that it fits into a custom hard-plastic carrying case with a shoulder strap that playfully announces the machine. Use indented paragraph openings for the longer paragraphs. Place a large photograph of a person with the cased device beside the text, slightly wider than its column and bleeding toward the edge.

## §7 Second gallery and image modal

Repeat the gallery language with a taller two-column grid: flat-lay of everything included, close-up of the case, strap detail, keyboard macro, and another angled hero shot. Clicking a gallery image may open a full-screen modal showing that image large with a simple close icon in a corner; the modal is hidden by default and covers the viewport. Do not add thumbnails, arrows, captions, or a carousel counter unless needed for basic usability. The close control must be keyboard reachable.

## §8 Heritage story

Introduce the inspiration with the huge heading “Ode to a classic.” and the year label “1969”. Copy, kept fictional, explains that over half a century ago a legendary designer created a groundbreaking portable typewriter in a moulded body with an integrated carrying case, whose colour palette, exposed keys, and subversive design captured its cultural moment and made it a collectors' icon. Pair the text with an archival-style photograph of the original machine. Keep the layout offset from the modern story so the two chapters feel related but not identical.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing / delay | Source |
|---|---|---|---|---|---|
| Pointer move | Small fixed custom cursor dot | Follows the pointer with smoothed x/y movement, centred on the pointer | 200ms | power3 | JS literal |
| Cursor state change | Custom cursor | Background colour, width, and height transition | 375ms | cubic-bezier(0.625, 0.05, 0, 1) | CSS |
| Hover on order button | Each character span in the button label | Characters roll upward by 1.3em using a duplicated text-shadow copy | 600ms | cubic-bezier(0.625, 0.05, 0, 1); per-character delay increases by 10ms per index (0–80ms observed) | CDP + CSS + JS literal |
| Hover on order button | Orange button background | Background insets from 0 to 0.125em on all sides (top/right/bottom/left transitions observed) | 600ms | cubic-bezier(0.625, 0.05, 0, 1) | CDP + CSS |
| Heading enters viewport, desktop only | Section heading spans | Typewriter-style text reveal from empty to full heading text, once, triggered as the heading travels from bottom of viewport toward centre | 800ms | linear / none | JS literal |
| Page scroll | Whole document | Smooth scrolling wrapper | not recorded | not recorded | JS presence only |
| Hero image entrance | Hero product image | Initial slight scale state is defined for large screens; entrance timing | not recorded | not recorded | CSS initial state only |
| Gallery modal open/close | Modal overlay and image | Show/hide behaviour | not recorded | not recorded | not observed as a timed value |
| Loading spinner, if any | Spinner | Rotation loop | 800ms | linear, infinite | CSS; exclude from the visible design unless a loader is required |

Do not add parallax, marquee, or scroll-jacking beyond the smooth-scroll feel and the heading reveal above. On touch devices the custom cursor is hidden.

## §9 Founder quote

A full-bleed red section, at least about 1000px tall on desktop, flex-aligned with space between its elements, carries a very large white quote: “Modern designers are afraid of red. It's too bold, too opinionated, too personal. That's exactly why I love it. Red drips with emotion.” Attribute it to a fictional founder, for example “Mara Venn, Founder & CEO of Northlight Studio”, in smaller type. Add an oversized quotation-mark graphic or speech-bubble motif. No portrait is required; the scale of the type is the visual event.

## §10 Specifications

Present three specification groups — Device, Case, and Strap — in a four-column row on desktop with the fourth column narrower or left as breathing room. Each group has a small secondary-face heading and a stack of label/value rows with wide gaps. Device rows: Size 11.7 × 9.3 × 2.8 in; 298 × 237 × 70 mm; Writing canvas 121 × 68 mm; Console 113 × 18 mm; Weight 4.0 lbs (1.8 kg); Wi-Fi 2.4 GHz; Power: internal rechargeable battery; Materials: die-cast aluminium body, PBT keycaps, chrome knobs. Case rows: 9.9 × 12.8 × 3.3 in; 260 × 326 × 85 mm; Weight 1.6 lbs; ABS/PC body and top, foam gasket, nylon buckles. Strap rows: 62 × 2 in; 1575 × 51 mm; Pattern: woven wordmark jacquard; Materials: woven nylon strap with PU leather accents. Keep rows hairline-free and airy rather than table-like.

## §11 Closing call to action

Close on white or cream with a final 16:9 widescreen bird's-eye photograph, then the huge heading “Follow your passion.” and one supporting sentence inviting thousands of romantics to return to offline, distraction-free writing in style. Repeat the orange “Order now” button with the same character-roll hover. A final angled product image may anchor the very bottom. There is no footer navigation, social row, or legal block in the observed composition; if a footer line is needed, keep it to one small fictional line with an `.example` contact.

## Responsive

Breakpoints cluster around 991px, 767px, and 479px. Below tablet width, display type steps down from viewport-scale sizes to roughly 8rem, then 4rem, then about 3.5rem for secondary headings; section padding drops to about 1.5rem; the hero image grows wider than its container and may use most of the viewport height; the letter section background becomes cover-sized with a fade to white at the bottom; two-column galleries and four-column specification rows collapse into single-column stacks; the sticky story section becomes static. The heading typewriter reveal and custom cursor are desktop-only behaviours: below about 1024px headings render normally, and on coarse pointers the cursor is hidden. At 390×844 the hero word, product image, label, and order button must remain legible without horizontal scrolling, and specification label/value pairs must not collide.

## What does not exist

No top navigation bar, logo lockup, menu, search, account, cart, price, quantity selector, colour picker, reviews, FAQ, newsletter form, blog, social links, footer sitemap, cookie banner, consent dialog, chat widget, video player, audio, map, or multi-page routing. There is only one product, one colourway, and one repeated order action.

## Build

Build a single static page with semantic sections in the order above. Use CSS custom properties for the palette and type scale, fluid clamp-based display sizes, CSS grid for galleries and specifications, and flex rows for the letter and story sections. Implement the button character splitting in a small script, the smoothed cursor and once-only heading text reveal with an animation library or equivalent, and smooth scrolling that respects reduced-motion preferences. Use descriptive alt text for every product image. Ensure buttons are real links or buttons, the modal traps focus while open and closes with Escape, and all text remains readable if scripts fail — headings must not stay empty without JavaScript.

## Verify

Check at 1440×900 and 390×844: hero fills the viewport with the word and machine overlapping; no horizontal scroll; galleries and specifications collapse cleanly; order-button characters roll with staggered delay and the orange background insets on hover; desktop headings reveal once on scroll and mobile headings are simply present; the cursor follows smoothly on desktop and is absent on touch; the modal opens and closes; no real brand names, no external product links, and no cookie or consent UI appear anywhere.
