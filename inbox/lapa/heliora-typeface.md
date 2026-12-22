---
title: Heliora Variable Typeface
sourceUrl: https://casadisolare.com/
siteType: Landing Page
author: tole
tags: typography, variable-font, landing-page, scroll-animation, type-tester
---

# Heliora Variable Typeface

## Role

You are a front-end developer and interaction designer rebuilding a single-page promotional site for a fictional variable display typeface named Heliora, published by the fictional foundry Aurenza Type. The page is a scroll-driven showcase: it opens with a full-viewport typographic hero, moves through a manifesto statement, a catalogue of weights and cuts, an atmospheric image interlude, a working type tester, a designer story, and a purchase call to action with a footer. Treat the typeface itself as the hero product and the main visual material; almost every section is set in the display face at large sizes.

## Goal

Build one self-contained page that feels warm, sunlit, and editorial. A visitor should understand within the first viewport that this is one versatile variable font, then be able to explore its families, try it live with size, weight, and intensity controls, read the designer's story, and reach a purchase action. Motion should feel slow, soft, and deliberate rather than snappy or playful, with letterforms revealing, rotating, and cross-fading as sections enter.

## Rules

- Use only the fictional names Heliora and Aurenza Type; invent all copy in that voice and do not copy text from any existing site.
- Every email address and outbound link must use a `.example` domain, for example `hello@aurenza.example` and `https://aurenza.example/fonts/heliora`.
- All photography, illustration, and canvas artwork must be labelled placeholder boxes with a short description of what belongs there, such as `[Placeholder: warm portrait of the designer]`. Do not hotlink external images.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, or any overlay that was not specified below.
- Keep the page to one route with in-page section navigation; the purchase buttons are links to the fictional shop address above.
- The type tester must actually work: editable sample text plus sliders that visibly change size, weight, and a serif-intensity axis.
- Respect reduced-motion preferences by disabling looping and scroll-triggered animation while keeping all content visible.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum: warm beige `#ece4d5` as the dominant page background, lighter beige `#f3ebda` for raised panels, golden amber `#ffaf37` for the hero mask field, active states, and circular button accents, deep cocoa brown `#563e3b` for primary text on beige, soft off-white `#f0ece0` for secondary surfaces, pure white `#ffffff` for button pills and text on amber, and black `#000000` used sparingly for the darkest text. The overall impression is a sun-bleached paper background with one saturated amber field and brown ink; never introduce blue, green, or grey UI chrome.

Typography is described by character, not by named fonts. The display face is a contemporary variable design that slides between a clean sans and a soft serif as its intensity axis increases, with light-to-black weights and matching italics; use a variable font with weight and serif-like axes if available, otherwise approximate with a warm humanist serif for headlines and switch weight and slant to suggest the range. Supporting UI text uses a neutral grotesque sans in bold, tight letter-spacing, small sizes around 14px, scaling up on wide screens. Headlines are very large, tightly leaded at about 1.1 line-height, often broken one or two words per line. Labels and navigation are small, bold, and uppercase only where noted; body copy is a comfortable reading size in cocoa brown.

Layout is full-bleed with generous side padding, sections stacked vertically, and a fixed header. Breakpoints measured on the reference: a main small-screen breakpoint at 650px, with further adjustments at 1024px and 1280px, plus hover-only styles gated behind hover-capable fine pointers.

## §2 Fixed header and section navigation

A fixed header sits near the top of the viewport with small top offset and side padding matching the page gutter. On the left, four text buttons — Intro, Weights, Test, Story — sit in a row; each label is bold grotesque text with an amber underline or background sweep that grows on hover and marks the active section. In the centre or right, a small circular logo mark drawn as simple SVG paths. On the right, a pill-shaped white purchase button labelled "Purchase Heliora" with an amber circle attached at its right edge containing a small arrow; on hover the circle and arrow shift and the pill clips open. On narrow screens the purchase pill moves into the hero flow and the navigation collapses behind a round menu button that opens the four links stacked large.

Clicking a navigation button smooth-scrolls to its section. Header text and logo colour cross-fade when the background behind the header changes between beige and amber sections.

## §3 Hero

The hero fills the viewport over the beige background, with a tall scroll region behind it so the opening sequence can play while scrolling begins. A large amber mask shape with a circular cut-out reveals the scene; inside, the word "Heliora" is set enormous, one letter per inline span so letters can flip in individually, in beige type over the amber field. At the lower left, a short line reads "A contemporary, versatile display typeface from Aurenza Type." with the foundry name underlined, accompanied by a small asterisk-like mark. At the lower area, a "Scroll to discover" label sits beside a rotated arrow inside a thin track; two arrow paths chase each other through the track in a continuous loop.

Behind or within the mask, include a labelled placeholder box for a slowly morphing canvas artwork of warm light and letterform fragments. The hero letters start rotated flat and transparent, then flip upright with a stagger; the supporting line and scroll cue fade and rise into place. As the visitor scrolls, the mask circle expands and the hero content scales and fades away, handing over to the manifesto.

## §4 Manifesto statement

A beige section with a very large stacked statement, words appearing line by line, mixing the sans and serif ends of the variable range and light-to-black weights within the same sentence, for example: "A timeless font — inspired by the glow of the human soul." Follow with a short paragraph explaining that Heliora extends the foundry catalogue as a hyper-useable variable font for a wide field of applications, and a text link "Purchase the font" with a double underline. Words reveal with a slight upward drift and opacity change as the section enters; the exact scroll-linked timing is not recorded, so keep it gentle and tied to scroll position.

## §5 Families, weights, and cuts

A heading block reads "Heliora (Explore available weights & cuts)" with the parenthetical set smaller, followed by the word "Families" and a link "Explore the family". Below, list fifteen cuts in three groups of five — Fine, Light, Regular, Medium, Black; the same five with "Intense" appended; and the same five with "Italic" appended. Each cut name is set large in that cut's own weight and style so the list itself is the specimen. Rows are separated by hairlines in a muted beige-brown. Hovering a row shifts its label and icon sideways and may preview the cut at larger size; rows reveal on scroll with a masked rise. Keep the list fully legible without hover.

## §6 Atmospheric interlude

A full-width image section with a labelled placeholder box: `[Placeholder: sunlit architectural interior with warm shadows]`. Overlaid large type reads "A sanctuary inspired by the cosmic radiance of the sun", set once in a light cut and echoed in a second style, positioned so the words wrap around the image edges. The image parallaxes slightly against the text while scrolling; parallax distance is not recorded, so use a subtle offset and disable it for reduced motion.

## §7 Type tester

A section headed "Type tester" with three labelled sliders — Size, Weight, Intensity — and a button "Generate new pangram". Below, a large editable text area prefilled with "The quick brown fox jumps over a lazy dog." plus a hint "(type your own text)". Moving Size changes the sample's font size, Weight changes its variable weight, and Intensity moves it between sans and serif character; changes should transition smoothly rather than jump. The pangram button swaps in a different pangram sentence. A circular progress-style ring or arc near the controls fills as values change. On entry, the tester background scales up from a sliver and fades while the controls rise in.

## §8 Story

A heading "The story of Heliora" with a note "(hover to reveal illustration)"; hovering or focusing the heading reveals a labelled placeholder illustration of hand-drawn letterforms beside or behind the text. Below, a subheading "From the designer", a pull-quote in large type describing the face as named for sunlight and human warmth, ranging from sans to serif and light to bold, made with childlike enthusiasm, and an attribution block with a labelled portrait placeholder, the fictional designer's name, and the role "Founder & Designer". The quote words fade in on scroll.

## §8A Motion Table

Only measured values are listed. Anything not listed here is not recorded and must not be given invented millisecond values.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, looping | Scroll-cue arrow paths (two) | Arrows translate through their track in alternating halves of the cycle, infinite iterations | 1500ms | ease-out per keyframe |
| Hover / section change | Header navigation labels | Colour and opacity cross-fade | 500ms | ease-out |
| Hover | Purchase pill circle and content | Transform and clip-path open the pill | 750ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover | Purchase pill arrow | Transform shift, delayed after the circle | 750ms, 100ms delay | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover | Navigation link background sweep | Transform grows the amber sweep | 750ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Section enter | Family row content and icon | Transform rise into place | 750ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Stylesheet transition | Generic transform reveals | Transform | 550ms / 750ms / 1000ms variants | cubic-bezier(0.19, 1, 0.22, 1) |
| Stylesheet transition | Opacity fades | Opacity | 350ms | ease-out |
| Stylesheet transition | Clip-path reveals | Clip-path | 750ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Stylesheet transition | Variable-font axis changes in tester | Font variation settings | 750ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Load sequence | Hero mask circle radius | Mask radius expands from centre point | 1500ms | expo.inOut |
| Load sequence | Hero supporting lines | Rise 3rem and fade in, 100ms stagger | 1500ms | expo |
| Load sequence | Canvas artwork layer | Fade in | 1500ms | linear |
| Load sequence | Fixed header | Fade in | 1000ms | power1 |
| Load sequence | Hero letters | Flip from rotated flat to upright, 50ms stagger; opacity companion 625ms | 750ms | power2.inOut |
| Scroll cue state change | Scroll indicator and label | Slide up and fade out; companion label fades in | 200ms | power1 |
| Tester enter | Tester background | Scale from 0.025 to 1.1, then fade; canvas fades 125ms | 750ms | power2.inOut |
| Tester enter | Slider value sweep | Value animates to its resting position | 1000ms | power2.inOut |
| Heading reveal | Story heading letters | Rotate and rise, 50ms stagger, with 250ms opacity companion | 250ms | power2.inOut |
| Link hover | Underlined text links | Two halves converge from 0.35em offsets; underline rises, 50ms stagger | 500ms | power1.inOut |
| Page transition | Section content swap | Fade out old, fade in new | 500ms | power1 |

Scroll-linked manifesto word reveals, interlude parallax distance, and canvas artwork internal motion are not recorded; implement them as smooth scroll-tied effects without claiming specific timings.

## §9 Purchase call to action and footer

A closing section with a large heading "Start creating with Heliora", another purchase pill button identical to the header's, and the line "Thank you for visiting". The footer contains a Contact block with the fictional email `hello@aurenza.example` and social handles written as plain text links to `https://social.example/aurenza`, a "Discover more typefaces" list with three fictional sibling face names, utility links About, FAQ, EULA, and Privacy pointing at `.example` addresses, and a newsletter signup with an email input and submit button that shows inline success or retry messages without leaving the page. A final credit line reads "Website by Aurenza Studio" as a fictional credit.

## Responsive

Below the 650px breakpoint, navigation collapses behind a round menu button, hero type scales down but stays dominant, the purchase pill appears in the hero flow, family rows centre their labels, and tester controls stack above the sample text. Between 650px and 1024px the header row and two-column story layout return. Above 1280px, cap line lengths for body copy while letting display type continue to scale with the viewport. Hover-only effects, including the story illustration reveal and row previews, must have focus or tap equivalents and must never hide essential content on touch devices. The page must remain fully usable at 390px wide with no horizontal scrolling.

## What does not exist

There is no pricing table, shopping cart, checkout, account system, blog, search, language switcher, dark mode, cookie or consent banner, chat widget, or video player. There are no real photographs or external font files to fetch; all imagery is labelled placeholders. Do not invent additional sections such as testimonials, client logos, or a glyph grid beyond what is specified above.

## Build

Build a single page with semantic sections in the order specified: header, hero, manifesto, families, interlude, tester, story, purchase, footer. Use CSS custom properties for the seven palette colours, fluid type sizing with clamp, and a variable font if one is available in the environment, otherwise layered serif and sans stacks approximating the axis range. Implement the hero mask with a radial clip or mask whose radius is animated on load and tied to scroll, letters as individual spans, and the scroll cue as two SVG paths with the looping keyframes from the motion table. Use an intersection observer for section reveals and requestAnimationFrame for scroll-linked effects, honouring the measured durations and easings in §8A exactly. The tester sliders must update CSS variables for size, weight, and intensity on the editable sample, with the 750ms font-variation transition applied. Keep everything in one file or a small component tree with no external network requests.

## Verify

Check that the header navigation scrolls to Intro, Weights, Test, and Story; that the hero letters flip in with stagger and the scroll cue loops at 1500ms; that hover states on navigation, purchase pill, family rows, and underlined links match the durations in §8A; that all fifteen cuts render in visibly different weights and styles; that the tester sliders and pangram button work and the sample stays editable; that the story illustration reveals on hover and focus; that the newsletter form shows success and retry messages; that the layout holds at 1440px and 390px widths with no horizontal scroll; that reduced-motion mode shows all content without looping animation; and that every link and email uses a `.example` domain with no external assets requested.
