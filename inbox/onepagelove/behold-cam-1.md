---
title: Fernwatch — The Patient Little Garden Camera
sourceUrl: https://www.behold.cam/
siteType: SaaS & Tech
author: tole
tags: wildlife-camera, dark, 3d-reveal, minimal, crowdfunding
---

# Fernwatch — The Patient Little Garden Camera

## Role

You are a front-end developer rebuilding a very spare, dark, single-product launch page for a fictional wildlife camera called the Fernwatch Hedgerow One. The whole page is an exercise in restraint: a near-black charcoal ground from top to bottom, one small centred camera-mark that begins in the middle of the screen and settles at the top, a five-word headline that resolves word by word out of a blur, a tall sticky three-dimensional product stage that the visitor scrolls through, and then a narrow 600px column of quiet text — a product statement, a crowdfunding call to action, two short manifesto paragraphs, a contact row, and a plain footer. There is no conventional navigation bar, no feature grid, no pricing table, no specification list, no testimonial, and no gallery. Everything is invented: the brand, the product name, the copy, the contact details, and the campaign are placeholders, and all media are neutral placeholder assets described below.

## Goal

Recreate the measured composition and behaviour faithfully: the loading state with its cycling mark and fading cover; the mark travelling from screen centre to its resting place at the top centre; the hero headline sharpening word by word from a 10px blur with 100ms stagger steps; the quiet "discover" link rising in at the bottom of the first viewport; the 235svh scroll-driven product presentation with its sticky full-height stage, soft radial glow, reveal caption, and fading hint; the hero overlay dissolving within the first 80px of scroll; and the narrow left-aligned text column that follows, with its outlined pill button inverting on hover, its two centred emblem breaks on smaller screens, and its understated footer. Keep the palette almost monochrome, the type at weight 400 throughout, the tracking slightly negative, and every duration exactly as measured in §8A. Nothing on the page should feel busy; the drama is the product emerging from darkness while the words stay calm.

## Rules

- English only, fully fictionalised naming. Do not use any real brand, product, campaign, platform, person, place, or social-handle names anywhere in the build; invent equivalents (for example "Fernwatch", "Hedgerow One", "the crowdfunding campaign", "@fernwatchhq"). Example links use the `.example` domain only, e.g. `https://fernwatch.example/campaign` and `hello@fernwatch.example`.
- Placeholder media only: the camera mark, wordmark, and emblems are simple invented line or silhouette marks drawn as inline SVG or neutral placeholder boxes with labels; the product on the stage is a labelled placeholder model or a neutral rendered stand-in of a small rounded wildlife camera. Never hotlink real logos, product photography, or wildlife photography.
- No cookie banner, consent dialog, newsletter modal, chat widget, announcement bar, or preloader percentage of any kind. The brief loading cover described in §2 is a plain fading ground with the mark, nothing more.
- Hex discipline: use only the seven measured hex values listed in §1, plus plain white and black expressed as keywords or opacity over those values, and the near-black charcoal ground described in words. Do not introduce additional hex colours for shadows, borders, or states.
- Motion discipline: only the transitions, keyframes, scroll-linked values, and timings in §8A. No parallax beyond the specified sticky stage and overlay fade, no cursor follower, no marquee, no hover scaling, no scroll-triggered rises in the text column.
- One humanist grotesque sans family at weight 400 for everything visible; hierarchy comes from scale, colour, and spacing, not from weights, serifs, or italics.
- Respect `prefers-reduced-motion`: the loading cover and travelling mark settle instantly, the stage glow rests at full strength, the reveal caption appears without its offset, the hint and drag note are hidden, and the headline words appear sharp and settled.

# Replica Specification

## §1 Palette and type

Measured palette — seven hex values, no others:

| Token | Hex | Measured use |
| --- | --- | --- |
| Warm paper | `#F4F0EB` | Product-stage text and wordmark colour on the dark ground |
| Muted silver | `#B8B8B8` | Manifesto paragraphs, contact links, copyright line |
| Footer grey | `#666666` | Footer policy links at rest |
| Terracotta | `#C05131` | The single small brand dot beside the stage wordmark |
| Caption taupe | `#AAA29B` | Reveal-caption eyebrow and hint sub-line |
| Glow umber | `#292725` | Centre of the radial glow behind the product stage |
| Button ink | `#111111` | Call-to-action text when the pill fills white on hover |

The page ground itself is a near-black charcoal, a very dark neutral grey at roughly seven percent lightness, used for the loading cover, the product stage, and every text section so the page reads as one continuous dark slab with no visible seams. Headline, statement, tagline, and button text at rest are plain white. Hairlines and quiet fills are white at low opacity over the charcoal. The stage glow is a radial ellipse centred near 50% across and 42% down, running from glow umber at the centre through a slightly darker warm tone to transparent at about 56% of its radius; build the mid tone from glow umber darkened toward the ground, never a new hue. A second, fainter pair of radial washes sits behind the hero spacer, one centred just right of middle and one low-left, each fading to transparent by half its radius.

Type is a single humanist grotesque sans (a Helvetica/Arial-class stack is the right register), weight 400 everywhere, antialiased. The hero headline is 42px, line-height 1.2, letter-spacing −0.84px, centred, white. The product statement is 26px, line-height 1.5, letter-spacing −0.52px, left-aligned, white, with any registered-mark style superscript set at 0.4em. Body and manifesto text is 18px, line-height 1.5, letter-spacing −0.36px. The discover link, tagline, and contact links are 16px at line-height 1.2 to 1.5 with −0.32px tracking; the tagline is uppercase. Footer and copyright text is 14px, line-height 1.5. On the product stage, the reveal-caption headline is fluid, `clamp(24px, 3vw, 40px)`, letter-spacing −0.04em; its eyebrow is 12px with wide 0.17em tracking in caption taupe; its supporting line is 14px, letter-spacing 0.025em, in a soft warm grey described in words; the hint is 14px with a 12px sub-line. The stage wordmark, where it appears, is 32px at weight 800 with −2px tracking and a 7px terracotta dot — the one heavy element on the page, and it belongs to the stage furniture rather than the text column.

Geometry constants: the text column is max-width 600px, centred, with 24px side padding; the product statement section pulls itself up with a −180px top margin and pads 180px top, 24px sides, 100px bottom; the manifesto section pads 80px top and bottom, 24px sides; emblem breaks pad 40px top and bottom; the footer pads 40px top and bottom, 24px sides. The camera mark is 55px wide. The call-to-action pill has 56px radius, 12px vertical and 17px horizontal padding, a 1px white border, and 18px text. Breakpoints that matter: 991px (general type scale steps down), 900px (stage furniture tightens), 768px (centred emblems hide at and above this width), and 650px (small-phone stage and caption positions). Focus-visible is a 2px pale-green outline with 2px offset, described in words; do not add a hex for it.

## §2 Loading cover and the travelling mark

On first paint the page is covered by a fixed, full-viewport layer of the near-black charcoal ground, stacked above the content but below the camera mark. Centred in the viewport sits the 55px camera mark — an invented, simple rounded-camera silhouette with a lens circle, drawn as a placeholder SVG — in its loading position, exactly centred both ways. While loading, the mark cycles through a small set of invented variants of itself (five frames, for example the lens aperture opening, a leaf crossing the frame, an eye blinking), swapping to a random variant every 200ms; the swap is a hard cut with no cross-fade. A skip-to-content link exists for keyboard users, parked 40px above the top edge and sliding to the top edge on focus over 200ms ease-in-out, with a pale ground and dark text described in words.

When the product stage reports ready — and in any case after a measured 800ms minimum — the cover fades to transparent over 900ms with the standard ease and stops receiving pointer events, and the mark travels from screen centre to its resting place: fixed at the top centre, 1rem of top margin, horizontally centred. The travel animates top, margin-top, and transform together over 900ms ease. The mark stays fixed there for the rest of the visit, above every section, a small quiet presence at the top centre of the screen while the visitor scrolls. It is clickable in principle, but on this page it leads nowhere visible; give it a pointer cursor and no other behaviour. Under reduced motion the cover and mark transitions are removed entirely and both rest in their final states immediately.

## §3 Hero overlay — headline and discover link

Over the first viewport sits an absolutely positioned overlay, one viewport tall, full width, pointer-events none except for its link, stacking above the product stage. Its single headline is centred both ways: five words across two lines, an invented equivalent of "The patient little / garden camera", 42px white at weight 400, pulled to the vertical middle of the initial viewport height. Each word is its own inline-block span, initially blurred at 10px and fully transparent, animation paused. When the intro starts, the headline container itself transitions opacity and filter over 500ms ease-out, and each word runs the blur-reveal keyframes over 1000ms, ease-out per keyframe segment, fill forwards, with delays of 0ms, 100ms, 200ms, 300ms, and 400ms in reading order. The keyframes are exact: at 0% blur 10px and opacity 0; at 50% blur 5px and opacity 0.5; at 100% blur 0 and opacity 1. The effect is the sentence condensing out of fog, one word at a time, left to right, top line then bottom line.

At the bottom of the overlay, centred, 2rem above the bottom edge (respecting the safe-area inset), sits the discover link: 16px white text, an invented equivalent of "Discover Fernwatch Hedgerow One" with the superscript mark at 0.6em. It begins transparent and shifted 20px down. A measured 1500ms after the intro is ready it becomes visible, transitioning opacity and transform over 800ms ease-out with a 300ms delay, rising to its resting place. Hovering it drops its opacity to 0.7. Clicking it smooth-scrolls the visitor down into the product presentation; it is the only invitation on the first screen besides scrolling itself. As soon as the visitor scrolls, the whole overlay fades in direct proportion to scroll position: opacity is 1 minus scrollY divided by 80, clamped at zero, so the headline and link are gone within the first 80px of travel and never return until the visitor scrolls back to the very top. This fade is scroll-linked with no transition of its own.

## §4 Product presentation — the sticky stage

Beneath the overlay, the centrepiece of the page is a tall presentation region, 235svh high, on the charcoal ground with warm-paper text. Inside it, a workspace sticks to the top of the viewport at 100svh for the whole scroll through the region, and the stage fills that sticky frame edge to edge. The stage background is the charcoal ground with the radial glow described in §1, its opacity driven by a scroll-linked glow value that rises as the product is revealed; under reduced motion the glow rests at full opacity. Centred on the stage is the product: a labelled placeholder model of a small, rounded, pebble-like wildlife camera — a soft squircle body, a prominent circular lens, a subtle status dot — presented large, roughly centred slightly above the middle of the frame, lit warmly against the darkness. Build it as a neutral generated stand-in or a clearly labelled placeholder box with the same silhouette and proportions; never a real product render.

Scrolling through the 235svh region drives a single reveal value from 0 to 1. As it rises, the product settles into its hero pose and the stage furniture resolves: at the bottom-left, 40px from the left and bottom edges, a reveal caption whose opacity equals the reveal value and which rises from a 10px downward offset as the value climbs. The caption carries a 12px wide-tracked eyebrow in caption taupe (an invented equivalent of "HEDGEROW ONE"), the fluid headline at `clamp(24px, 3vw, 40px)` (an invented equivalent of "It waits, so you can watch"), a 14px supporting line in soft warm grey, and a 12px drag hint beneath. Centred at the bottom, 40px up, a hint in warm paper at 14px with a 12px taupe sub-line — an invented equivalent of "Scroll to reveal" over "the garden wakes up" — whose opacity is 1 minus the reveal value, so it dissolves exactly as the caption arrives; when fully revealed the hint is disabled and hidden. The stage also carries a fixed transparent header row, 80px tall with 40px side padding, pointer-events none except for its children, holding the heavy stage wordmark in warm paper with its terracotta dot; in the presentation state the project title, stage label, view bar, side panel, and stage footer are all hidden, so the stage reads as pure product and caption. The canvas accepts vertical touch scrolling; horizontal dragging, where supported, orbits the placeholder model slightly, but the exact orbit limits are not recorded and must stay subtle. The precise mapping from scroll position to product pose is not recorded beyond the reveal and glow values above; keep the motion slow, continuous, and tied to scroll, with no easing jumps, no autoplay rotation, and no timed animation on the stage.

## §5 Product statement and call to action

Immediately after the presentation region, the page narrows to its 600px text column. The statement section overlaps the tail of the stage with its −180px top margin, padding 180px at the top so the text clears the stage, 24px at the sides, 100px at the bottom, all on the charcoal ground, left-aligned, flex column, items aligned to the start. First the statement itself at 26px white, line-height 1.5, letter-spacing −0.52px, with 1.5rem of space beneath: an invented two-clause sentence in the spirit of "With automatic species recognition and clear video, day and night — Fernwatch Hedgerow One does the waiting so you can enjoy the watching", with the superscript mark at 0.4em after the brand name. Then one line at 18px in muted silver, letter-spacing −0.36px, 2rem of space beneath, announcing availability in invented words, for example "Now funding on our crowdfunding campaign." Then the call to action: an inline-flex pill, 56px radius, 1px solid white border, transparent ground, white 18px text, 12px by 17px padding, 10px internal gap, aligned to the start of the column, linking to `https://fernwatch.example/campaign` in a new tab. Its label is an invented equivalent of "Back the campaign". On hover the pill fills plain white and its text turns button ink, both over 200ms. That is the entire section: statement, availability, one button. No price, no reward tiers, no countdown, no progress bar.

## §6 Emblem break and manifesto

Below the statement, an emblem break: a full-width centred row with 40px vertical padding on the charcoal ground at 70% opacity, holding a single invented emblem mark — for example a circular badge with a hedgerow sprig and a curved motto — rendered as a white silhouette placeholder, 100px square on screen regardless of its intrinsic size. At viewport widths of 768px and above the emblem is hidden entirely, so on desktop the manifesto follows the statement with only whitespace between; on smaller screens the emblem appears as a quiet divider. A second identical break, with a different invented emblem (for example a fox silhouette badge), sits between the manifesto and the footer under the same rules.

The manifesto section is the same 600px column, 80px vertical padding, 24px sides, left-aligned. It opens with the invented wordmark as a white silhouette placeholder, 120px wide, 2rem of space beneath. Then two paragraphs at 18px in muted silver, line-height 1.5, letter-spacing −0.36px, each with 1.5rem of space beneath except the last: the first an invented reflection on technology handing attention back to the wild — the hedgehog under the fence, the owl on the shed roof, the hidden life sharing the garden unnoticed; the second a short invented credo about animals mattering once they are seen. Then the tagline in uppercase 16px white, letter-spacing −0.32px, an invented equivalent of "MADE FOR ANIMALS". Then a contact row, flex with 2rem gaps and 2rem of top margin: a social handle link and an email link, both 16px in muted silver, turning white on hover over 200ms ease, pointing at `https://fernwatch.example/social` and `hello@fernwatch.example` respectively. Nothing else: no team photos, no press logos, no newsletter field.

## §7 Footer

The footer closes the page in the same 600px column, 40px vertical padding, 24px sides, charcoal ground. Its content is a left-aligned flex column with 1rem gaps: first the copyright line at 14px in muted silver, line-height 1.5, an invented equivalent of "© 2026 Fernwatch"; then a vertical stack of policy links with 0.5rem gaps, each 14px in footer grey, turning muted silver on hover over 200ms ease, pointing at `https://fernwatch.example/privacy`, `https://fernwatch.example/terms`, and a third policy page under the same `.example` domain. The fixed camera mark remains at the top centre above the footer, as it has for the whole page. There is no back-to-top button, no sitemap, no language switcher, and no social icon row.

## §8A Motion Table

Evidence priority used throughout: rendered animation events first, then measured stylesheet values, then script timing literals. Rows are labelled with their source. Anything not listed here is not recorded and must not be invented.

| Trigger | Element | Effect | Duration / delay | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Page load, while loading | Camera mark variants | Hard-cut swap to a random variant | Every 200ms | None | Script literal |
| Stage ready, minimum wait | Loading cover | Fade opacity 1→0, pointer events off | 800ms minimum, then 900ms | Ease | Script literal + rendered |
| Stage ready | Camera mark | Travel centre→top centre (top, margin-top, transform) | 900ms | Ease | Rendered |
| Intro start | Headline container | Opacity 0→1, blur 10px→0 | 500ms | Ease-out | Rendered |
| Intro start | Headline words (×5) | Blur 10px→5px→0, opacity 0→0.5→1 | 1000ms, delays 0/100/200/300/400ms | Ease-out per segment | Rendered |
| Intro ready | Discover link | Opacity 0→1, rise 20px→0 | 1500ms wait, then 800ms with 300ms delay | Ease-out | Script literal + rendered |
| Scroll, first 80px | Hero overlay | Opacity 1→0 proportional to scrollY/80 | Scroll-linked | Linear | Script literal |
| Scroll through 235svh region | Stage glow | Radial glow opacity rises with reveal | Scroll-linked | Linear | Stylesheet |
| Scroll through region | Reveal caption | Opacity = reveal, offset 10px→0 | Scroll-linked | Linear | Stylesheet |
| Scroll through region | Scroll hint | Opacity = 1 − reveal, then hidden | Scroll-linked | Linear | Stylesheet |
| Hover | Discover link | Opacity to 0.7 | 300ms | Ease | Stylesheet |
| Hover | Call-to-action pill | Fill white, text to button ink | 200ms | Ease | Rendered |
| Hover | Contact links | Colour muted silver→white | 200ms | Ease | Rendered |
| Hover | Footer links | Colour footer grey→muted silver | 200ms | Ease | Rendered |
| Keyboard focus | Skip link | Slides from −40px to top edge | 200ms | Ease-in-out | Stylesheet |
| Loading state on stage | Loading dot | Opacity pulse to 0.3 at midpoint | 1000ms infinite | Ease | Stylesheet |

Not recorded: the exact scroll-to-pose mapping of the product model, any orbit or drag limits on the stage, the mark's click behaviour, and any transition on the emblem breaks. Do not invent timings for these.

## §9 Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were rendered and measured; the page height is roughly 3300px on desktop and 3530px on mobile. The layout is essentially one column at every width, so responsiveness is a matter of furniture and spacing rather than reflow. At and below 991px the general type scale steps down (headings and copy shrink to their mobile sizes) and pill padding tightens. At and below 900px the stage header padding narrows to 22px and stage furniture insets shrink. At and above 768px the centred emblem breaks are hidden; below that width they show at 100px square and 70% opacity, which is why the mobile page runs longer. At and below 650px the stage header is 70px tall with 22px padding, the reveal caption moves to 24px left and 30px bottom, the hint sits 30px up and never wraps, and the stage wordmark steps down to 28px. The hero headline stays 42px and centred at both measured widths, the text column stays max-width 600px with 24px side padding, and the fixed mark stays 55px at the top centre. The discover link respects the safe-area inset on notched phones. No horizontal scrolling occurs at either width; overflow-x is hidden on the root.

## What does not exist

- No navigation bar, menu, or link row beyond the fixed mark, the discover link, and the footer policy links.
- No feature list, specification table, comparison, pricing, reward tiers, or countdown.
- No photography of animals, gardens, or people; no video element; no gallery or carousel.
- No testimonials, press logos, partner marks, or social-proof strip.
- No newsletter form, email capture, account system, cart, or checkout.
- No cookie banner, consent dialog, chat widget, announcement bar, or modal of any kind.
- No light theme or theme toggle; the page is dark throughout.
- No scroll-triggered fade-ups in the text column, no parallax layers, no marquee, no cursor effects.
- No additional pages in scope: policy links and the campaign link are placeholders under the `.example` domain.

## Build

Build a single static page with a small amount of script for the loading sequence, the scroll-linked values, and the stage. Structure: skip link; fixed loading cover; fixed camera mark; main containing the hero overlay, the 235svh presentation region with its sticky stage, the statement section, an emblem break, the manifesto section, a second emblem break, and the footer. Drive the overlay fade, stage glow, caption, and hint from scroll position with two CSS custom properties — one for reveal, one for glow — updated on scroll and clamped between 0 and 1; the overlay opacity is computed directly from scrollY over 80px. The headline words are individual spans with per-word delay custom properties, animation paused until the intro class lands. The mark variant cycle runs on a 200ms interval only while loading, and the intro sequence waits for the stage-ready signal with an 800ms floor before fading the cover, travelling the mark, starting the headline, and scheduling the discover link at 1500ms. The stage product is a placeholder model or labelled stand-in; if a real-time 3D canvas is used, it must accept vertical touch scrolling, render only while the presentation region is near the viewport, and settle to a static pose under reduced motion. Use semantic landmarks, a single h1 in the hero overlay, alt text on every mark and emblem, visible focus outlines, and `.example` hrefs throughout. Keep the whole page weight-conscious: one font family at one weight, inline SVG marks, and no third-party embeds.

## Verify

Check the loading sequence first: cover opaque, mark centred and cycling variants every 200ms, then after readiness and at least 800ms the cover fades over 900ms while the mark travels to the top centre over the same 900ms. Confirm the headline words sharpen in order with 100ms stagger, each taking 1000ms from 10px blur through the 50% midpoint, and that the discover link rises in after its 1500ms wait plus 300ms delay over 800ms. Scroll slowly: the overlay must be fully gone by 80px, the stage must stick for the full 235svh, the glow and caption must rise together while the hint dissolves, and the statement section must overlap the stage tail by 180px without a visible seam. Hover every link and the pill and confirm the 200ms colour changes and the pill inversion. Resize through 991px, 900px, 768px, and 650px: emblems appear only below 768px, caption and hint insets tighten at 650px, and nothing scrolls horizontally at 390px wide. Finally enable reduced motion and confirm the cover and mark settle instantly, the glow rests full, the caption sits without offset, and the hint is hidden; tab through the page to confirm the skip link, discover link, pill, contact links, and footer links are all reachable with a visible outline.
