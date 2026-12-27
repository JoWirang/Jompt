---
title: Hymnal Works — A Brand Studio Built on Loyalty
sourceUrl: https://www.sistermary.nyc/
siteType: Agency & Studio
author: agot
tags: brand agency, packaging, blue and mint, marquee services, smooth scroll
---
# Hymnal Works — A Brand Studio Built on Loyalty

## Role
You are a senior front-end engineer building a one-page marketing site for a fictional independent brand design studio. You write semantic HTML, modern CSS with custom properties, and small vanilla JavaScript modules. You may load GSAP with ScrollTrigger and a smooth-scroll library from a public CDN for the menu, mode switching, and scroll feel, and you must also describe a free fallback using native scrolling, IntersectionObserver, and the Web Animations API so the page works with no library at all. You do not invent extra pages, case-study detail screens, dashboards, or checkout flows: this is one long homepage with a fixed navigation bar, a full-screen menu overlay, a giant stacked display headline, an autoplaying showreel placeholder, twelve hoverable service rows, a namesake story section, a leadership section, a newsletter form, and a footer.

## Goal
Recreate the reference page's structure, rhythm, palette, typography, and motion as closely as possible while every brand name, person, place, and sentence is fictional. The fictional studio is Hymnal Works, an independent brand design and innovation studio specialising in strategy, visual identity, and packaging for drinks and consumer goods. The page should feel loud, poster-like, and confident: white and pale grey grounds, pure black ink, one electric blue, one pale mint, huge condensed display type stacked in centred lines, hairline-free flat colour blocks, and service rows that flood with blue and reveal a scrolling marquee on hover.

## Rules
- One page only. Navigation links (Story, Approach, The Works, Reflections, Contact) are inert anchors pointing at example addresses such as https://hymnalworks.example/story and never navigate to a real service.
- Every photograph, packaging shot, portrait, animation, and video is a labelled placeholder box: a flat tinted rectangle with a centred caption such as "Placeholder — packaging photograph, canned drink range on blue". No external image URLs, no stock photography, no embedded real video, no real animation files.
- Copy is fictional and written for Hymnal Works. Do not reuse sentences from any real studio. Any figure that resembles a price is written in words, never with currency symbols; this page carries no prices at all.
- Motion values in the motion table are measured values. Implement them exactly; do not round 150ms to 200ms or swap an easing for a similar one. Where a row is labelled JS-measured, the value comes from the reference site's script literals; where a row is labelled CDP-rendered, the value was observed in a real browser animation event; where a row is labelled CSS-measured, it comes from a stylesheet declaration that was not triggered during capture.
- Respect prefers-reduced-motion: the showreel placeholder stays still, marquees stop, service rows change state instantly, smooth scrolling is disabled, and all text is fully visible on first paint.
- No analytics, no trackers, no form backend, no third-party embeds. The newsletter form validates locally and shows a fictional success message.
- Keep the page usable with JavaScript disabled: all copy visible, service names readable as a plain list, menu links present in the footer.

# Replica Specification

## §1 Palette and type
Palette, as CSS custom properties on :root, measured from the reference stylesheet variables:
- --ink: #000000 (primary text, dark grounds)
- --ink-soft: #252729 (secondary dark, from rgb triplet 37, 39, 41)
- --near-black: #141415 (deep panel tone)
- --paper: #FFFFFF (page background, reversed text)
- --paper-grey: #EFEFEF (alternate section background, from rgb triplet 239, 239, 239)
- --blue: #0080FF (the loud accent: service-row flood, highlights, focus rings)
- --mint: #B4F0D7 (the soft accent: alternate floods, badges, footer tint)
- --mint-deep: #A4E5CA (mint hover shade)
- --grey-line: #CCCCCC (hairlines on light)
- --grey-mid: #999999 (captions, disabled states)
- --red: #EA384C (form error text only)
Translucent variants are built from the same triplets: ink at 70% opacity for secondary text, ink at 20% for borders, white at 85% for overlays. The blue #0080FF and mint #B4F0D7 never change; sections alternate white, pale grey, blue, and mint grounds, with text flipping between #000000 and #FFFFFF to keep contrast.

Typography: two families only. Body and interface sans: a neutral grotesque in the spirit of a mid-century athletics sans, fallback Helvetica, Arial, sans-serif. Display face: a very condensed, heavy grotesque for the stacked headline and menu words, fallback "Arial Narrow", sans-serif, always uppercase. Do not load the real commercial fonts; use free equivalents (for example Inter or Archivo for body, Anton or Oswald for display) with the same roles.
- Display headline: condensed display face, centred, uppercase, line-height 1.0, letter-spacing -0.01em to -0.02em, scaling from about 64px on mobile to 96px and beyond on desktop (measured sizes include 4rem and 6rem steps).
- Section headlines: display face, 48px to 64px desktop (3rem to 4rem), line-height 1.1, uppercase.
- Body copy: sans, 18px, line-height 1.2, weight 400; lead paragraphs 24px (1.5rem).
- Service row labels: sans, 28px to 32px (1.75rem to 2rem), weight 500.
- Buttons and nav labels: sans, 14px, uppercase, letter-spacing 0.02em, weight 500.
- Captions and footer small print: sans, 12px to 14px.
Weights measured: 400, 500, 700. Line-heights measured: 1.0, 1.1, 1.2. Letter-spacing measured: 0, -0.01em, -0.02em.

Layout constants: content container max-width about 1440px with 24px side gutters on mobile widening to 48px on desktop; service rows are 8rem (128px) tall on desktop, 6rem (96px) at tablet width, 4rem (64px) on small phones; section vertical padding 96px to 160px desktop, 64px mobile. Breakpoints measured in the stylesheet: 1440px, 991px, 767px, and 479px, with 767px and 479px carrying most mobile rules. Hover rules are gated behind a fine-pointer media query.

## §2 Fixed navigation and full-screen menu
A fixed top bar, transparent over the hero, with the studio wordmark at left as a labelled placeholder mark ("Placeholder — animated wordmark") sized about 120px wide, and at right a menu button labelled "menu" in 14px uppercase beside a small blue dot, plus a "Contact" text link. Clicking the menu button opens a full-screen overlay: five giant condensed links stacked and centred — Story, Approach, The Works, Reflections, Contact — each with a small blue dot marker and an underline bar that scales in from the left on hover. A "close" label replaces "menu" while open. The overlay ground is white and the nav text colour tweens to black over 400ms when the menu opens (JS-measured GSAP timeline, duration 0.4 seconds, default ease). Menu link hover swaps the visible word for an absolutely positioned duplicate in blue. On mobile the giant links step down and the duplicate-word layer becomes the static visible word. Reduced motion: overlay appears instantly, no colour tween.

## §3 Hero — stacked display headline
The hero fills the first viewport on a white ground. Three centred lines of condensed display type, each line its own block with the middle line offset in stacking order so lines can overlap slightly: "WE BUILD", "BRANDS THAT", "INSPIRE LOYALTY". The words are black on white, with one word optionally knocked out in blue #0080FF. Above the headline sits the animated wordmark placeholder; below it a short lead sentence in 24px sans: "An independent studio for strategy, identity and packaging — for drinks and consumer brands that want to be chosen again and again." A scroll cue at the bottom edge reads "scroll" in 14px uppercase with a small downward chevron. Entrance is handled by scroll-triggered class toggles rather than keyframes: lines start visible in the no-JavaScript state and, when script runs, rise 24px and fade in over 600ms with a 120ms stagger as a progressive enhancement (labelled honestly in the motion table as an implementation choice, not a measured value). Reduced motion: headline fully visible on first paint.

## §4 Showreel section
Directly under the hero, a full-bleed 16/9 placeholder panel labelled "Placeholder — showreel video, packaging and identity work in motion", tinted #EFEFEF with a centred play glyph drawn in CSS. In the reference this is an autoplaying, looping, muted, inline video with a poster frame; in the replica it never loads media. The panel has no border radius and no shadow; it bleeds edge to edge. A caption row under it in 14px: left, "Showreel — selected work"; right, a fictional runtime written in words, "one minute twelve seconds". Reduced motion and no-JavaScript states are identical: a still labelled panel.

## §5 Services — twelve flood-and-marquee rows
The centrepiece. Twelve full-width rows, each 128px tall on desktop, separated by 1px #CCCCCC hairlines, each row centred text: the service name in 28px to 32px sans, weight 500. The twelve fictional service names, in order:
1. Brand and creative strategy
2. Consumer and cultural insights
3. Product and experience innovation
4. Portfolio architecture systems
5. Packaging and structure
6. Visual and verbal identity
7. Brand world building
8. Communications
9. Brand environments
10. Point of sale and marketing materials
11. Motion and digital
12. Websites and social media
Hover behaviour, CDP-rendered and CSS-measured: on pointer enter, a blue #0080FF fill layer grows from height 0% to height 100% over 150ms with cubic-bezier(0.39, 0.575, 0.565, 1), while a marquee layer fades from opacity 0 to opacity 1 over 200ms ease; the marquee repeats the service name five times in white uppercase text interleaved with small placeholder thumbnails, scrolling horizontally. On pointer leave both reverse with the same durations. If the pointer leaves through the bottom half of the row, the fill anchors to the bottom edge instead of the top, so the flood appears to drain in the direction of travel (JS-measured class toggles on mouseenter, mouseleave, and per-half leave handlers). Rows are links to example addresses such as https://hymnalworks.example/services/packaging. On touch devices there is no hover flood: rows are plain tappable links with a blue pressed state. Reduced motion: fill and marquee swap instantly with no marquee scroll; the service name stays legible in white on blue.

## §6 Namesake story
A two-column section on pale grey #EFEFEF. Left column: eyebrow "dedicated to" in 14px uppercase, then a display headline "OUR NAMESAKE" at 64px, then three paragraphs of fictional copy about the studio's invented patron: a mid-century printmaker and teacher whose bold screen-printed posters turned everyday objects into celebrations, who believed art should be cheap, public, and joyful, and whose studio rules — make it simple, make it for everyone, make it sing — still hang over the team's desks. Right column: a tall 3/4 placeholder portrait labelled "Placeholder — archival photograph of the namesake at a printing table", with a caption underneath giving a fictional title, year, and archive name. Below the columns, a wide statement in display type: "LEADING THE CHARGE" followed by a paragraph in 24px sans stating that the studio is proudly women-owned and led, that visible change drives action, and that the team is working to shift the ratio in the industry — all figures written as words, for example "one percent" rather than a numeral with a symbol. A "connect" link with an arrow points to https://hymnalworks.example/contact.

## §7 Leadership
A white section. Eyebrow "the partners", headline "TWO PAIRS OF HANDS, ONE POINT OF VIEW" in display type at 48px. Two portrait placeholders side by side (4/5 ratio, labelled "Placeholder — portrait of the creative partner" and "Placeholder — portrait of the strategy partner"), each with a name and role caption using fictional people: "Priya Anand — Creative Partner" and "June Okafor — Strategy Partner". Body copy in 18px across two columns describes a decade of partnership across design studios, art collectives, and innovation consultancies, and an agile process that keeps strategy and making in lock-step. Social icon placeholders (two 24px squares labelled "Placeholder — social icon") fade to 60% opacity on hover over 200ms (CSS-measured).

## §8 Newsletter — reflections signup
A mint #B4F0D7 band. Headline in display type: "SIGN UP FOR OUR REFLECTIONS". One sentence of copy: "Occasional notes on brands, packaging and loyalty. No noise." An email input with a 1px black border, white ground, 18px text, and a black submit button labelled "Sign up" in white uppercase 14px. Under the form, a consent line with a checkbox: "I have read and understood the Privacy Policy", the policy words linking to https://hymnalworks.example/privacy. Submitting with a valid address swaps the form for "Thank you for signing up!"; an invalid address shows "Oops! Something went wrong while submitting the form." in #EA384C. Validation is local only; nothing is sent anywhere. The email link and button hover states transition over 200ms (CSS-measured, all properties).

## §9 Footer
Footer on black #000000 with white text. Top row: a giant display word "CONNECT" repeated as a slow marquee placeholder strip, or static at 96px if motion is reduced. Middle columns: a fictional street address in three lines ("The Print Works / 14 Lantern Street / Kingsport"), a contact email hello@hymnalworks.example, and link columns mirroring the menu (Story, Approach, The Works, Reflections, Contact) plus Privacy Policy, all pointing at example addresses. Bottom row in 12px: "Copyright 2026 Hymnal Works, all rights reserved" and a second Privacy Policy link. Footer links hover to mint #B4F0D7 over 200ms ease. An animated footer wordmark placeholder ("Placeholder — animated footer lettering") sits above the bottom row, echoing the header mark.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. Capture disclosure: standard load plus stepped scroll in headless Chrome at 1920 by 1000 produced 8 genuine Animation-domain events and no artefacts — four service-fill height transitions at 150ms cubic-bezier(0.39, 0.575, 0.565, 1) and four service-marquee opacity transitions at 200ms ease, triggered as rows entered and left the viewport during the scroll pass. No consent, loader, spinner, or skeleton events were counted; the lightbox spinner in row 11 is specified from CSS only and excluded from the genuine count. GSAP and smooth-scroll rows are JS-measured because script-driven tweens do not emit browser animation events. Library: GSAP 3 with ScrollTrigger plus a Lenis-style smooth scroller; free alternative: IntersectionObserver for triggers, element.animate with the same durations and easings, and native scrolling with scroll-behavior smooth. Reduced-motion fallback for every row: final state applied instantly, marquees and showreel still, smooth scrolling off.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Service row fill, pointer enter or row entering view | height 0% → 100%, blue #0080FF layer | 150ms | cubic-bezier(0.39, 0.575, 0.565, 1) | CDP-rendered |
| 2 | Service row marquee, pointer enter | opacity 0 → 1 | 200ms | ease | CDP-rendered |
| 3 | Service row fill and marquee, pointer leave | height 100% → 0%, opacity 1 → 0, anchor flips to bottom when leaving downward | 150ms fill, 200ms marquee | cubic-bezier(0.39, 0.575, 0.565, 1) and ease | CDP-rendered |
| 4 | Navigation text colour, menu open and close | colour variable to black and back | 400ms | GSAP default ease | JS-measured |
| 5 | Internal link page transition | overlay covers, then navigation after delay | 1000ms delay before navigation | not stated | JS-measured |
| 6 | Smooth scrolling, wheel input | scroll position eased toward target, lerp 0.1, wheel multiplier 0.7, touch smoothing off | continuous | lerp 0.1 per frame | JS-measured |
| 7 | Section mode switch, scroll trigger at top 2% of viewport | colour-mode class toggled on target while section active | instant class change | none | JS-measured |
| 8 | Article and work-card image, hover | transform and filter settle (all properties) | 1400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS-measured |
| 9 | Social icons and social links, hover | opacity 1 → 0.6 | 200ms | default ease (not stated) | CSS-measured |
| 10 | Email links and form button, hover | all properties (colour and background swap) | 200ms | default ease (not stated) | CSS-measured |
| 11 | Lightbox controls and spinner (hidden viewer markup) | controls fade 300ms; spinner rotation 0deg → 360deg infinite 800ms | 300ms and 800ms | default ease and linear | CSS-measured, artefact class |
| 12 | Slider dots (hidden carousel markup) | background-color and colour swap | 100ms | default ease (not stated) | CSS-measured |
| 13 | Track text inside marquees, state change | opacity swap | 200ms | default ease (not stated) | CSS-measured |
| 14 | Hero headline lines, load (progressive enhancement) | opacity 0 → 1, translateY 24px → 0 | 600ms, stagger 120ms | ease-out | Implementation choice, not measured |

Scroll behaviour summary: smooth wheel scrolling with lerp 0.1 and wheel multiplier 0.7, stopped until the document is ready, refreshed 300ms after resize; sections toggle a colour mode as they cross the top 2% of the viewport; no scroll-jacking, no pinned sections, native scrollbar visible. The menu overlay locks scroll while open.

## Responsive
Breakpoints: 1440px, 991px, 767px, 479px. Mobile capture at 390 by 844 showed no horizontal overflow and a body scroll height of 5262px; there is no h1 element in the reference markup, so headline sizing below is media-query derived and labelled as such.
- At 991px and below: leadership portraits stack; story columns become one column with the portrait below the text; section padding steps down to 80px.
- At 767px and below: service rows shrink from 128px to 96px tall; menu duplicate-word layer becomes the static word; hero headline steps to about 72px; footer columns stack two-up.
- At 479px and below: service rows 64px tall with 20px labels; hero headline about 56px; gutters 20px; newsletter input and button full width stacked; footer single column. Mobile viewport target 390 by 844: no horizontal overflow, tap targets at least 44px.
- Hover flood and marquee effects are wrapped in a fine-pointer media query so touch devices never stick in a hover state; touch rows show a blue pressed background instead.

## What does not exist
- No case-study pages, no work index, no article pages: menu and service links are inert example anchors, even though hidden article-card and lightbox styles exist in the reference stylesheet.
- No real video, animation files, photographs, or portraits: labelled placeholders only, including the wordmark and footer lettering.
- No form backend, no mailing-list provider, no analytics, no chat widget, no cookie banner.
- No pricing, no shop, no client login.
- No dark-mode toggle: colour modes change automatically by section, not by user choice.

## Build
Single HTML file with embedded CSS and JS, or a small static project with one stylesheet and one script; either is acceptable. Use semantic landmarks: header, nav, main, section per block with aria-labelledby, footer. Define palette and type as custom properties, including rgb triplets for translucent variants. Build each service row as a link containing three layers: label, fill, and marquee; drive the fill height and marquee opacity with the measured transitions, and flip the fill anchor based on which half of the row the pointer leaves through. Marquee content is the service name repeated five times with placeholder thumbnails; animate it with a CSS keyframe translateX loop only while the row is hovered and motion is allowed. Implement the menu as a button toggling aria-expanded and an overlay region, with the 400ms colour tween via GSAP or element.animate. Load GSAP, ScrollTrigger, and the smooth scroller from a CDN if used; guard every animation behind a matchMedia reduced-motion check and a fine-pointer check for hover effects. If libraries fail to load, the IntersectionObserver fallback must still reveal all content and the menu must still open. Placeholder boxes: aspect-ratio set, background #EFEFEF or #B4F0D7 at 40% opacity, 1px border #CCCCCC, centred caption, role img with an aria-label repeating the caption.

## Verify
- Load at 1920 by 1000: stacked headline centred, showreel placeholder full-bleed, no horizontal scrollbar.
- Hover each service row: blue fill floods in 150ms, marquee fades in over 200ms and scrolls; leave downward and confirm the fill drains from the bottom anchor.
- Open and close the menu: overlay covers the screen, nav colour tweens over 400ms, giant links show the blue duplicate word on hover.
- Scroll the full page: wheel motion feels smoothed (lerp 0.1), colour mode flips as sections cross the top of the viewport, nothing pins or jacks the scroll.
- Submit the newsletter form empty, invalid, and valid: error text in #EA384C, then the thank-you message; nothing leaves the browser.
- Resize to 390 by 844: rows 64px tall, single column, no overflow, menu links tappable.
- Enable reduced motion: showreel and marquees still, rows swap instantly, native scrolling, all text visible immediately.
- Disable JavaScript: all copy and the twelve service names readable, footer links present.
- Check the palette with a colour picker: blue is exactly #0080FF, mint #B4F0D7, paper grey #EFEFEF, ink #000000.
- Confirm no currency symbols anywhere and every external-looking link ends at an example address.
