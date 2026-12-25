---
title: Nordhaven Living — Design by Tradition, Harbour by Heart
sourceUrl: https://jakobsencopenhagen.com/en/
siteType: Shopping & Retail
author: agot
tags: soft-seating furniture, fullscreen video hero, chalk and onyx, category filter, slow fades
---

# Nordhaven Living — Design by Tradition, Harbour by Heart

## Role

You are a senior front-end developer building a calm, editorial homepage for a fictional soft-seating furniture house. You are fluent in semantic HTML, modern CSS, scroll-triggered reveals, smooth scrolling, parallax, and precisely timed filter choreography. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, product, price, or claim that the specification does not describe.

## Goal

Build one long homepage for Nordhaven Living, a fictional maker of sofas, lounge chairs, footstools, and cushions, founded in the fictional year shown in the hero lockup. The page opens on a fullscreen muted looping film placeholder with the house name centred over it, then argues its case quietly: a welcome statement, a tradition-and-harbour manifesto, a three-card collection teaser, a featured sofa story, a craftsmanship chapter, a filterable all-products index with counts, a creative-perspectives story card, and a contact footer. Colour is chalk, sand, and onyx with muted sky-blue and light-brown accents. Motion is slow and soft: 700ms to 1000ms fades, a custom ease-out curve everywhere, character-safe line rises, and a 600ms staggered filter shuffle. Nothing bounces, nothing spins, nothing shouts.

All brand names, product names, people, places, and copy in this specification are fictional placeholders invented for this build. Every photograph and film is a labelled placeholder box; do not hotlink, embed, or reproduce any real logo, screenshot, film, or artwork.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The house is Nordhaven Living. The fictional products are the Asta one-and-a-half seater, the Sella three seater, and the round footstools. The fictional story subject is a textile artist named Ingrid Voss. Never write any real company, product, client, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: the hero film area and every product or story photograph are labelled boxes with a dashed inner border and a caption such as "Placeholder: hero film, slow pan across a pale sofa" or "Placeholder: lounge chair in bouclé". The hero placeholder carries a slow drifting gradient and a gentle parallax so the page still feels alive; it must not load a video file.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and reduced-motion behaviour.
- Smooth scrolling is part of the feel: wheel input eases the page rather than jumping, but keyboard scrolling, anchor jumps, and reduced-motion visitors keep native behaviour.
- Accessibility: visible focus states on every link, button, and filter control; the menu button carries aria-expanded; Escape closes the menu and returns focus; filter buttons carry aria-pressed; a skip-to-content link appears on focus.

# Replica Specification

## §1 Palette and type

Warm chalk ground, near-black onyx type, sand panels, and two quiet accents. Measured values, to be used exactly:

- Chalk white ground: #FAF8F4. Onyx type: #161614. Pure white #FFFFFF and pure black #000000 only for the skip link, scrims, and the hero overlay at 20 percent black.
- Sand grey panel: #E4E0DC, also used at 80 percent opacity as a translucent overlay #E4E0DCCC. Marble grey: #BEB8B2 for hairlines and disabled states.
- Charcoal grey: #504C4C for secondary text on chalk. Onyx at 50 percent and 30 percent for muted labels and borders.
- Light brown accent: #A57A4B, used sparingly for one section ground and small markers. Error red #A8392D exists in the system but does not appear on this homepage; do not invent a use for it.
- Sky accents for two themed sections: light sky blue #9FC9E4 and deeper sky blue #BDE1F4 as section grounds with onyx type. These are the only saturated colours on the page.
- The fixed header is transparent over the hero with chalk type, then takes the current section theme colour as its ground while scrolling: chalk, sand, sky, or onyx, with type flipping between chalk and onyx to stay legible. The header ground and colour cross-fade over 100ms.

Type is a flared serif display face for headlines, navigation, and labels, paired with a clean humanist sans for body copy; both are system stacks in this build, display falling back to a serif stack with weight 400 and sans to a system sans stack. Root size grows gently on very wide screens: 16px at 1440px wide, scaling up proportionally beyond that. The type scale is: small 13px, base 16px, large 24px, extra-large 30px, display-small 36px, display-medium 38px, display-large 60px, and an oversized statement size of 76px used once. Navigation and labels sit at base size in the display face. Section statements run 36px to 60px with tight leading around 1.1. Body copy is 16px sans at line-height 1.45 to 1.6, never wider than about 62 characters. Eyebrow labels are small, uppercase, letter-spaced. The hero lockup stacks three centred lines in the display face, uppercase, wide tracking: house name largest, city word smaller, founding year smallest. Everything else is sentence case; only the lockup, eyebrows, and category names shout.

Layout: a twelve-column grid with narrow gutters and a consistent side bleed of about 40px on desktop, 20px on phones. Sections are full-bleed with generous vertical padding, roughly 96px to 160px on desktop. Cards have square corners or a barely-there 2px radius; there are no drop shadows except on the floating menu card. Hairlines are 1px in marble grey or onyx at 30 percent.

## §2 Header, menu, and language toggle

Header: fixed at the top, full width, height 56px, z-index 100, pointer-events none except on interactive children. Left on desktop: primary nav in the display face — Products, Retailers, Stories — each link with a 1px underline that is transparent at rest and takes the current text colour on hover. Centre: the house wordmark as a small stacked lockup, centred absolutely, fading to 80 percent opacity on hover over 200ms. Right: About and Contact links, then a language toggle reading EN, a slash, DE, with the active language underlined. On phones the header becomes a single row: wordmark left, language toggle and a Menu button right, primary nav hidden.

Menu overlay: a floating card panel anchored under the header on the right, sand ground #E4E0DC, onyx type, padding 32px, containing the five nav links stacked large in the display face, the language toggle, and a small contact line with the fictional email hello@nordhaven.example written as a mail link. Cards inside the menu reveal with the card-reveal keyframe: opacity 0 and translateY 16px to opacity 1 and translateY 0 over 500ms with the custom ease. Body scroll locks while the menu is open; Escape or the close control dismisses it and returns focus to the Menu button. The menu is a state of this page only; every link inside it is an in-page anchor to the matching section below, never a navigation away.

Skip link: fixed top centre, white ground, black type, small padding, opacity 0 and pointer-events none until focused, then fully visible with a 2px focus ring. Its fade is the standard 150ms default transition.

## §3 Fullscreen hero

The hero is exactly one viewport tall, minimum height one screen, overflow hidden, chalk type on the film placeholder. The placeholder fills the hero, scaled to 108 percent, with an inner layer extending 20 percent above and below the frame so parallax never exposes an edge. A black overlay at 20 percent sits over the film for legibility. The caption reads "Placeholder: hero film, slow pan across a pale sofa in morning light".

Centred over the film: the house lockup as three stacked uppercase lines in the display face — NORDHAVEN at display-large size, LIVING smaller, EST 1978 smallest — inside a link back to the top of the page. On first view the lockup rises from translateY 40px and opacity 0 to rest over 1000ms with the custom ease; when scrolled out of view it eases back down and fades, and re-enters the same way when scrolled back. The whole hero section fades from opacity 0 to 1 over 700ms with the custom ease when it first intersects. There is no headline sentence, no button, and no scroll cue in the hero; the lockup and the film are the entire statement. The header over the hero is transparent with chalk type.

An intro veil exists in the system: a chalk panel with the lockup that fades out over 1000ms after a 1500ms delay on a first visit. In this build it is optional decoration only: it must never block content, must be skipped for reduced-motion visitors and on repeat visits within the same session, and must be removed from the accessibility tree. If in doubt, omit it; the hero choreography above is the required behaviour.

## §4 Welcome and manifesto

Welcome section on chalk: a two-column row. Left, an eyebrow "Welcome to Nordhaven Living" in the display face at base size. Right, a paragraph at large size: "Nordhaven Living represents a new generation of northern soft-seating furniture — rooted in workshop craftsmanship, shaped by the harbour city's creative spirit and designed for modern living." Below the paragraph, a border-link labelled "About the brand" whose underline sweeps as described in section 8A. The section fades in over 700ms on intersection.

Manifesto section on sand #E4E0DC: two stacked statement lines at display-medium to display-large size, "Design by tradition." then "Harbour by heart." Under them, two columns of body copy: the first on removing the unnecessary to create space for calm, balance, and lasting beauty, with historic streets, northern light, and calm materials side by side; the second on soft neutrals, warm earthy tones, muted blues, and understated textures reflecting the city's natural rhythm. A border-link "Discover more" closes the section. Statement lines rise line by line from behind masks when the section enters, 600ms per line with a 50ms stagger, as detailed in section 8A. A wide placeholder photograph of a calm interior sits below the copy, full bleed within the side margins, fading in over 700ms.

## §5 Collection teaser and featured sofa

Collection teaser on chalk: eyebrow "Explore our collection", then a three-card row with narrow gutters. Each card is a tall placeholder photograph with a caption block beneath: product name in uppercase display type, a slash, then the category in sentence case. The three fictional cards are "ASTA / one-and-a-half seater" over "Lounge chairs", "ROUND FOOTSTOOLS" over "Footstools", and "SELLA / three seater" over "Sofas". Cards fade and rise on intersection over 800ms with the custom ease, staggered by position. Hovering a card fades its photograph to 92 percent opacity over 200ms and sweeps the caption underline. On phones the cards stack full width.

Featured sofa section on light sky blue #9FC9E4: a split layout, placeholder photograph of a deep three-seater on one side, text on the other. Eyebrow "SELLA", then "/ northern comfort" at statement size, then one sentence: "Designed to bring warmth, balance, and effortless comfort into modern living spaces." A border-link "Explore Sella" follows. The photograph parallaxes gently against scroll, moving a few percent slower than the page, inside an overflow-hidden frame. Text lines rise on entry with the standard 600ms line rise.

## §6 Craftsmanship chapter

Craftsmanship section on chalk: two stacked statement lines, "Built on craftsmanship." and "Defined by detail." Two paragraphs follow: since the founding year, craftsmanship has guided the making, from the first sketch to the final stitch, through close collaboration between design, product development, and production; the result is furniture defined by lasting comfort, thoughtful construction, and a refined simplicity that stands the test of time. A border-link "Explore more" closes the text column. Beside or below the text, a row of three smaller placeholder photographs — hands stitching a seam, a frame being joined, fabric swatches fanned on a table — each labelled, fading in over 800ms with a short stagger. No numbers, no badges, no certification marks appear in this chapter.

## §7 All-products filter index

The index section is the interactive heart of the page. Left column: a category list in the display face at display-small size, each row a button with the category name and a small count beside it. The fictional rows are All products 28, Sofas 11, Lounge chairs 6, Footstools 8, Accessories 3. The active row is full opacity; inactive rows sit at 50 percent opacity, cross-fading over 800ms with the custom ease. The count beside each name is hidden at rest and fades in over 800ms when its row is hovered or active. Under the list, a description paragraph that changes with the selected category: the all-products text invites exploring the collection with comfort, craftsmanship, and flexibility in mind; sofas promise everyday living and flexible configurations; lounge chairs promise a place of your own, sculptural yet relaxed; footstools promise the finishing touch; accessories promise the personal touch of cushions. On desktop the description cross-fades with a 400ms duration and a 400ms delay so the old text leaves before the new arrives; hovering a different row previews its description the same way, and rows that are not hovered fade their descriptions out with no delay.

Right column: a grid of product cards, three across on desktop, each a placeholder photograph with name and category beneath, at least nine cards so every filter has something to show, each card tagged with exactly one category. Filtering choreography is exact: cards leaving the set fade to opacity 0 over 600ms with a 40ms stagger; the remaining cards then glide to their new grid positions over 600ms with the same ease; cards entering fade in over 600ms with a 60ms stagger. On first load the grid fades in card by card, 600ms each, 40ms stagger. The selected category is reflected in the page address query string without a reload, and the grid must remain fully usable by keyboard: rows are real buttons, focus is visible, and filtering never moves focus. On phones the category list becomes a horizontal scroll row above a two-column grid, and descriptions sit under the row.

## §8 Story card, contact, and footer

Story section on deeper sky blue #BDE1F4: eyebrow "Creative perspectives", a headline at 27px to 38px in the display face naming the fictional subject, "Creative perspectives: Ingrid Voss", one paragraph explaining that the harbour city is more than a place — a feeling shaped by creative minds, quiet rituals, craftsmanship, and human connection — and a border-link "Read the story". A portrait placeholder sits beside the text. The section fades in over 700ms; the headline lines rise at 600ms.

Contact and footer on onyx #161614 with chalk type: a statement "Contact us", one sentence offering help finding a retailer or learning more about the house, and a border-link "Begin a conversation". Below, a footer grid: an office-and-showroom block with a fictional street address written in words and numbers without any real postcode pattern, the fictional email hello@nordhaven.example as a mail link, and a phone number written only as the words "telephone on request" — never digits. Footer links: Privacy and cookie policy, and a social link labelled simply "Photo feed" pointing at an in-page anchor. The final line is a copyright notice with the house name and the current year, generated at runtime. Footer links use the sweeping underline; the footer itself fades in over 700ms and does not parallax.

## §8A Motion Table

Sources are labelled per row: CDP rendered means measured in a real browser session loading and scrolling the page; CSS measured means read from the served stylesheet; JS literal means read from the served script bundle. Where sources disagree, CDP rendered wins. The custom ease used across the site is cubic-bezier(0.165, 0.84, 0.44, 1); the secondary ease is cubic-bezier(0.4, 0, 0.2, 1). The script-side named ease "hop" is a soft ease-out; in this build approximate it with cubic-bezier(0.16, 1, 0.3, 1) unless a row says otherwise. Library column: the reference behaviour is achievable with GSAP plus its Flip plugin and Lenis for smooth scroll; the free alternative for every row is vanilla JavaScript with IntersectionObserver, the Web Animations API, and native scroll, and that alternative is acceptable for this build. Reduced-motion fallback for every row unless stated otherwise: no transform, no parallax, no smooth scroll; opacity changes become instant or a single 150ms fade; content is never hidden waiting for an animation.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load, hero intersects | Hero section opacity | 0 to 1 | 700ms, no delay | cubic-bezier(0.165, 0.84, 0.44, 1) | Once on entry | CSS transition; free: same | Instant | CDP rendered, 18 section fades at 700ms |
| 2 | Hero lockup enters or leaves view | Lockup opacity and translateY | opacity 0, translateY 40px to opacity 1, translateY 0, and reverse on leave | 1000ms, no delay | cubic-bezier(0.165, 0.84, 0.44, 1) | Repeats on re-entry | CSS transition plus IntersectionObserver; free: same | Instant, always visible | CDP rendered, 1000ms opacity and translate |
| 3 | Scrolling through hero | Hero film placeholder translateY, inner layer oversized by 20 percent top and bottom, outer scale 108 percent | Moves a few percent slower than scroll | Continuous, tied to scroll position | Linear with scroll | Parallax while hero in view | GSAP ScrollTrigger or Lenis-linked transform; free: scroll listener with requestAnimationFrame | No parallax, static placeholder | CSS measured structure; JS literal parallax directive |
| 4 | Scroll, section theme changes | Fixed header background-color and color | Previous theme colour to next theme colour | 100ms, no delay | cubic-bezier(0.165, 0.84, 0.44, 1) | Fires as themed sections pass under header | CSS transition; free: same | 100ms fade kept, no transform involved | CDP rendered, header colour and ground at 100ms |
| 5 | Hover or focus on wordmark | Wordmark opacity | 1 to 0.8 and back | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition; free: same | Kept, opacity only | CDP rendered, 200ms opacity |
| 6 | Section or card intersects | Section and card opacity, some with translateY | opacity 0 to 1 | 700ms sections, 800ms cards and category labels | cubic-bezier(0.165, 0.84, 0.44, 1) | Once per element | IntersectionObserver plus CSS; free: same | Instant | CDP rendered, 46 fades at 700ms, labels at 800ms |
| 7 | Statement section intersects | Headline lines translateY inside masks | translateY 120 percent to 0 | 600ms, 50ms stagger between lines | hop, approximated cubic-bezier(0.16, 1, 0.3, 1) | Once; reverse state uses 150ms power2-in if toggled | GSAP split lines; free: manual line spans plus WAAPI | Lines shown in place | JS literal, duration 0.6s, stagger 0.05s, threshold 0.1 |
| 8 | Hover on a border-link | Underline pseudo-element translateX, 300 percent wide gradient strip | Resting offset minus 33.33 percent; hover sweeps to 0; leaving sweeps through minus 66.66 percent back to rest | 300ms each way, forwards fill | ease-out | None | CSS keyframes border-link-in and border-link-out; free: same | Underline appears instantly | CSS measured; CDP rendered 9 border-link-out at 300ms |
| 9 | Menu opens | Menu cards opacity and translateY | opacity 0, translateY 16px to opacity 1, translateY 0 | 500ms, both fill | cubic-bezier(0.165, 0.84, 0.44, 1) | Scroll locked while open | CSS keyframe card-reveal; free: same | Cards shown instantly | CSS measured keyframe; untriggered in capture, labelled honestly |
| 10 | Category button clicked | Product cards leaving set, opacity | 1 to 0 | 600ms, 40ms stagger | hop | None; grid height animates with layout | GSAP Flip; free: FLIP by hand with WAAPI | Instant swap | JS literal |
| 11 | Category button clicked | Remaining product cards position | Old grid cell to new grid cell | 600ms, no stagger | hop | None | GSAP Flip; free: manual FLIP | Instant reposition | JS literal |
| 12 | Category button clicked | Product cards entering set, opacity | 0 to 1 | 600ms, 60ms stagger | hop | None | GSAP; free: WAAPI | Instant | JS literal |
| 13 | Filter index first intersects | All product cards opacity | 0 to 1 | 600ms, 40ms stagger | hop | Once | GSAP; free: WAAPI | Instant | JS literal |
| 14 | Hover or select category row | Row label opacity and count opacity | Label 0.5 to 1 when active; count 0 to 1 on hover or active | 800ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free: same | 150ms fade | CSS measured; CDP rendered 800ms label fades |
| 15 | Hover or select category row, desktop | Category description opacity | 0 to 1 for hovered or active row; others to 0 | 400ms duration, 400ms delay in; 0ms delay out | Default ease | None | CSS transition with delay; free: same | Instant text swap | CSS measured |
| 16 | First visit only, optional | Intro veil opacity | 1 to 0, then removed | 1000ms after 1500ms delay | ease | Scroll locked until veil clears | WAAPI; free: same | Skipped entirely | JS literal; skipped for automated browsers, not CDP-observed |
| 17 | Page load | Header lockup letters and hero caption block, WAAPI | Rise and fade into place | 400ms per letter group with 200ms, 400ms, 600ms, 800ms delays; caption 1200ms after 400ms delay | ease-in-out for letters; cubic-bezier(0.16, 1, 0.3, 1) for caption | Once | WAAPI; free: same | Shown in place | CDP rendered |
| 18 | Continuous, decorative | Sweep strip translateX, width-driven | 0 to computed negative offset, alternating | Width in pixels times 20ms per pass, infinite alternate | ease-in-out | None | CSS keyframe sweep; free: same | Static | CSS measured; decorative, may be omitted if unused |

Rows 9, 16, and 18 are honestly labelled as not observed in the rendered capture: the menu was not opened, the intro veil is suppressed for automated browsers, and the sweep strip is a utility that may not appear on this page. Every other row was either rendered in the browser capture or read directly from served code, as labelled. A consent dialog fade at 500ms was also rendered in capture; it is a third-party artefact, is not part of this design, and must not be built.

## Responsive

Desktop at 1920px wide: page height is roughly twelve thousand pixels of calm, full-bleed sections; header shows full nav; collection teaser is three cards; filter index is list-left, grid-right with three columns. At 1024px and below, the header collapses to wordmark, language toggle, and Menu button; the filter description moves under the category list; statement sizes step down one notch. At 390px wide the page is roughly ten thousand pixels tall with no horizontal overflow: hero lockup lines shrink to phone sizes, welcome and manifesto stack to one column, collection cards stack full width, featured sofa stacks photograph over text, the category list becomes a horizontal scroll row, the product grid is two columns, and footer blocks stack. Touch targets are at least 44px. The hero remains exactly one viewport tall at every size, and the header theme cross-fade keeps working on phones.

## What does not exist

- No prices, no basket, no checkout, no product detail pages; cards and links are anchors within this single page.
- No search, no account, no newsletter form, no chat widget, and no consent banner in this build.
- No carousel, slider, accordion, tab set, modal, or video controls; the hero film is a muted looping placeholder with no play button.
- No real photography, film, logo artwork, map, or retailer list; every visual is a labelled placeholder box.
- No second language version; the EN and DE toggle is a visual state only and does not translate the page.
- No social feed embeds, review stars, badges, or press logos anywhere on the page.

## Build

Build one HTML file with embedded CSS and JavaScript. Structure: skip link, fixed header, menu overlay, main containing hero, welcome, manifesto, collection teaser, featured sofa, craftsmanship, filter index, story, and contact sections, then the onyx footer. Use CSS custom properties for every palette value in section 1 and for the two easing curves. Implement reveals with IntersectionObserver adding a shown class; implement line rises with masked line spans animated through the Web Animations API; implement the filter with a hand-rolled FLIP sequence matching rows 10 to 13, or GSAP with Flip if a library is preferred, keeping the exact durations and staggers either way. Smooth scrolling may use Lenis or a small lerp-based wheel handler, disabled for keyboard, touch, and reduced-motion visitors. The header theme is driven by section sentinels: each section declares its theme, and the header adopts it as the section passes beneath. All placeholder boxes share one component style: dashed inner border, centred caption, subtle gradient ground in the section's accent family. The hero placeholder gradient drifts slowly and parallaxes; it never loads media. Keep the whole file self-contained and offline-capable.

## Verify

- Open the page at 1920 by 1000: hero fills the viewport, lockup centred, header transparent with chalk type, no horizontal scrollbar.
- Scroll slowly through the whole page: sections fade at 700ms, cards at 800ms, headline lines rise at 600ms with 50ms stagger, header ground cross-fades at 100ms through chalk, sand, sky, and onyx themes, and the hero lockup fades and drops 40px as it leaves, returning on the way back.
- Hover every border-link: the underline sweeps in over 300ms and sweeps out through the far offset when the pointer leaves.
- Operate the filter with mouse and keyboard: leaving cards fade over 600ms with 40ms stagger, survivors glide over 600ms, entering cards fade over 600ms with 60ms stagger, counts appear on hover, descriptions cross-fade with the 400ms delay on desktop, and the address query string updates without reload.
- Open and close the menu by button, Escape, and close control: cards reveal over 500ms, scroll locks, focus returns to the Menu button.
- Resize to 390 by 844: no horizontal overflow, nav collapsed, cards stacked, category row scrolls sideways, product grid two columns, hero still one viewport tall.
- Enable reduced motion: no parallax, no line rises, no smooth scroll, content visible immediately, filter swaps instantly, and nothing is hidden waiting for an animation.
- Search the file for currency symbols, real brand or place names, external URLs, and image or video file references: there must be none; the only email domain present is the fictional example domain, never at the end of a sentence.
