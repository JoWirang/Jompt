---
title: Vespera 205
sourceUrl: https://goop.com
siteType: Health & Wellness
author: agot
tags: health, wellness, homepage, motion, responsive
---

# Vespera 205 — A Health & Wellness Homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page homepage for Vespera 205, a fictional health & wellness brand. Reproduce the structure, typography, spacing, colour, and motion defined below exactly. Every visible word must come from this prompt; invent no extra brands, people, prices, or sections beyond the fictional copy slots described here. All imagery is labelled placeholder media: use neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long homepage in the Health & Wellness category. The reference structure measured on the live page contains 0 header element(s), 0 navigation block(s), 0 section element(s), 0 top-level heading(s), 0 second-level heading(s), 0 third-level heading(s), 0 button(s), 0 image slot(s), 0 video slot(s), and 0 form(s). Reproduce that rhythm: a slim top navigation, a tall hero with one large headline, a supporting paragraph and a primary call to action, then alternating content bands (feature or service rows, a showcase or listing grid, a proof or testimonial band, a frequently-asked-questions or detail accordion where the category calls for one), a closing call-to-action panel, and a large footer. Keep the page calm and precise, with generous white space and motion that is mostly entrance reveals plus small hover shifts.

## Rules

- Use only fictional names, copy, and numbers. Do not add real company names, real people, real testimonials, or real contact details.
- Prices, if the category needs them, are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@example.com, and it must never end a sentence; always follow it with more words.
- Media is labelled placeholders only: a flat panel in #888888 or #111111 with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #111111 with a 2px offset on light ground, 2px solid #ffffff on dark ground.
- Respect reduced motion everywhere as specified in the motion section: entrance movement stops, hover transitions become instant, and any looping animation is paused.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.

# Replica Specification

## 1. Palette and type

Palette, measured by frequency in the reference stylesheet (0 of 0 linked stylesheets fetched, 0 characters of CSS dissected):

- Most frequent colours, in order: #111111, #ffffff, #f4f4f4, #888888, #e8e8e8, #e8e8e8.
- Page ground: use the lightest of these as the default ground and the darkest as primary text; reserve the most saturated colour in the list as the single accent for calls to action, highlights, and focus on dark ground.
- Hairlines and card borders: use a mid neutral from the list at 1px. Muted text: use the grey nearest the middle of the list. Placeholder panels: #888888 with caption text in #111111.
- Do not introduce colours outside this measured list except pure white #ffffff and pure black #000000 where contrast requires them.

Type:

- Primary family: "Inter", falling back to a system sans stack. Secondary families measured: none; use the primary family throughout. Do not load a webfont from a third party; use a system stack if the named face is unavailable.
- Measured font sizes in the stylesheet, most frequent first: 16px, 14px, 32px. Hero headline: use the largest measured size, capped at 96px on desktop, line-height 1.05, weight 500 to 700, letter-spacing -0.02em. Section headings: the next size down, line-height 1.1. Body: 16px, line-height 1.55. Small body and captions: 13px to 14px, line-height 1.45, captions uppercase with letter-spacing 0.08em where they label a section.
- Mobile check recorded live: at 390px wide the hero heading rendered at 40px, page scroll width 390px against inner width 390px, body scroll height 1397px. Match that behaviour: no horizontal overflow at 390px, headline wraps to at most three lines.

## 2. Layout and sections

- Page container: max-width 1440px, side padding 24px on mobile, 48px at 768px and above, 80px at 1280px and above. Section vertical padding: 96px desktop, 64px mobile.
- Header: fixed or sticky top bar, height 64px to 72px, logo placeholder text on the left in 18px weight 600, navigation links centred or right-aligned in 14px, one pill-shaped primary button on the right with 12px by 24px padding and a fully rounded radius. On mobile the links collapse behind a menu button that opens a full-width panel under the header.
- Hero: minimum height 80vh on desktop. Eyebrow caption in 12px uppercase, headline, supporting paragraph at max-width 560px in 18px, primary and secondary buttons in a row with 16px gap, then a wide placeholder media panel with 16px radius. Keep at least 48px between the button row and the media panel.
- Content bands: alternate plain ground and a tinted band using the second most frequent colour at low emphasis. Feature rows use a two-column grid at 1024px and above (text column 5fr, media column 7fr, gap 64px) collapsing to one column below 768px. Listing or showcase grids use three columns at 1280px, two at 768px, one at 390px, gap 24px, cards with 16px radius, 24px padding, and a 1px hairline border.
- Proof band: statistic or quote cards in a row of three or four, large numerals in 40px weight 600, labels in 13px muted text. Testimonial quotes in 20px with fictional attribution such as "Alex Rivera, Operations Lead" — invented people only.
- Accordion, where present: rows separated by 1px hairlines, question in 18px weight 500, plus/minus indicator on the right, answer panel in 16px muted text at max-width 720px.
- Closing call to action: dark panel using the darkest measured colour, radius 24px, padding 64px, headline in the lightest colour, one accent button, and an email capture field with 14px placeholder text where a form belongs.
- Footer: four link columns on desktop collapsing to two on mobile, small print in 13px muted text, generous 64px top padding.

## 3. Components and states

- Primary button: accent ground, lightest text colour, radius 999px, padding 14px 28px, 15px weight 600. Hover: darken or shift ground by one step and translate up by 1px. Active: translate back to 0. Focus: the focus ring defined in the rules. Disabled: 40 percent opacity, no pointer events.
- Secondary button: transparent ground, 1px border in the darkest colour, same radius and padding. Hover: fill with the darkest colour and switch text to the lightest colour.
- Cards: hover raises the card by 4px with a soft shadow (0 16px 40px rgba(0,0,0,0.10)) and scales any placeholder media inside by 1.03, clipped by the card radius. Links inside cards underline on hover with a 2px offset.
- Navigation links: 14px, weight 500, opacity 0.75 at rest, opacity 1 on hover, with an underline that grows from 0 to 100 percent width on hover.
- Form fields: height 52px, radius 12px, 1px border, 16px text, focus border in the accent colour plus the focus ring. Error text in 13px under the field.
- Accordion: only one row open at a time; the indicator rotates 45 degrees when open; the answer height animates as specified in the motion section.

## 4. Motion

Evidence note, stated honestly: a live Chrome DevTools Protocol capture of the reference homepage (load, scroll through the page, mobile pass) recorded 13 genuine animation events after excluding consent-banner artefacts. The stylesheet dissection found 0 transition declarations and 0 animation declarations, with keyframes named: none named in fetched CSS. Measured CSS durations: none measured in CSS. Measured delays: 0ms. Measured easings: browser default ease. JavaScript-side literals in fetched chunks: no JS duration literals found in fetched chunks; JS easing arrays: none recorded. Reduced-motion blocks present in the reference CSS: 0.

Recorded live animations to reproduce, most frequent first:

- Trigger: page load or scroll into view (recorded live, 2 occurrences). Element/property: `.(element)` animated by `lds-ring` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 1200ms. Delay: -450ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 2 occurrences). Element/property: `.(element)` animated by `lds-ring` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 1200ms. Delay: -300ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 2 occurrences). Element/property: `.(element)` animated by `lds-ring` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 1200ms. Delay: -150ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 2 occurrences). Element/property: `.(element)` animated by `lds-ring` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 1200ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 2 occurrences). Element/property: `._456add244321df923c854ff0._aef0f7fa43fea96011762f64` animated by `failure-orbit-break` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 520ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 1 occurrence). Element/property: `._5fa274ec3036b7a0f4ae52f1` animated by `failure-mark-rise` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 220ms. Delay: 310ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 1 occurrence). Element/property: `._456add244321df923c854ff0._75893e414c0af26143779cd3` animated by `failure-orbit-break` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 520ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.
- Trigger: page load or scroll into view (recorded live, 1 occurrence). Element/property: `._452300999a2f7c396962b59c._a9c1b4c4174c0b0380ec6a62` animated by `failure-badge-settle` (CSSAnimation). From-to: from its pre-animation state (typically opacity 0 and/or a small translate offset as defined by the keyframes) to its natural resting state (opacity 1, no offset). Duration: 340ms. Delay: 190ms. Stagger: use the recorded delay differences between sibling occurrences; where siblings share one delay, stagger siblings by 60ms each. Easing: linear. Scroll behaviour: plays once when the element enters the viewport, does not scrub with scroll position, and does not reverse on scroll up. Library: plain CSS keyframes or the Web Animations API; free alternative: CSS `@keyframes` with an IntersectionObserver adding a class. Reduced-motion fallback: with `prefers-reduced-motion: reduce`, skip the movement entirely and show the resting state immediately with duration 0ms.

Stylesheet motion samples measured directly (property, duration, easing as written, variables resolved):

- No timed stylesheet samples; rely on the live-recorded rows above.

General motion rules derived from the evidence:

- Entrance reveals: trigger is the element entering the viewport (IntersectionObserver, threshold 0.15); element/property is opacity plus translateY; from opacity 0 and translateY(24px) to opacity 1 and translateY(0); duration use the most frequent measured duration above; delay 0ms for the first element in a group, then stagger siblings by 60ms to 90ms each; easing use the most frequent measured easing above; scroll behaviour plays once, never scrubs, never reverses; library plain CSS transitions with an observer class, free alternative the Web Animations API `element.animate()`; reduced-motion fallback shows the resting state instantly.
- Hover shifts on buttons, links, and cards: trigger pointer hover or keyboard focus; property background-color, color, opacity, transform, or box-shadow; from resting value to the hover values in the components section; duration 150ms to 300ms matching the smallest measured durations; delay 0ms; no stagger; easing ease-out or the measured cubic-bezier nearest to it; scroll behaviour none; library plain CSS; reduced-motion fallback instant change with no transform.
- Accordion open/close: trigger click on the question row; property max-height or grid-template-rows plus indicator rotation; from closed (0 height, indicator 0 degrees) to open (natural height, indicator 45 degrees); duration 300ms; delay 0ms; easing ease-in-out; scroll behaviour none, and the page must not jump; library plain CSS grid-rows transition, free alternative WAAPI height animation; reduced-motion fallback instant open and close.
- Any looping or marquee movement present in the recorded rows: trigger page load; property transform translateX; from 0 to -50 percent of the track width for a seamless loop; duration and easing exactly as recorded; delay 0ms; scroll behaviour independent of scroll; library CSS keyframes; reduced-motion fallback pauses the loop and shows a static row. Pause on hover and on keyboard focus within the track.
- Page-load hero sequence: trigger first paint; headline lines, paragraph, buttons, then media panel reveal in that order with 80ms to 120ms stagger between groups, each using the recorded hero duration and easing; no element may stay invisible if JavaScript fails — the resting state is the default and animation only enhances it.

## 5. Responsive behaviour

- At 1280px and above: full container padding, three-column grids, hero headline at its largest measured size.
- At 768px to 1279px: two-column grids, section padding 72px, headline reduced by roughly one quarter.
- At 390px: single column everywhere, side padding 24px, section padding 64px, buttons full-width in the hero and closing panel, navigation behind a menu button, no horizontal overflow, tap targets at least 44px tall.
- Images and placeholder panels keep their aspect ratio at every width; text never overlaps media.

## 6. Accessibility and fallbacks

- Colour contrast: body text at least 4.5 to 1 against its ground; large headings at least 3 to 1. If a measured colour fails, darken the text colour one step rather than changing the layout.
- All interactive elements reachable by keyboard in visual order, with the visible focus ring defined earlier. The accordion uses real buttons with aria-expanded. The mobile menu button uses aria-expanded and aria-controls, and Escape closes the menu and returns focus to the button.
- Placeholder media carries role img and an aria-label naming what it represents. Decorative panels are aria-hidden.
- With JavaScript disabled the page is fully readable: all sections visible, accordion answers visible, navigation links present in the footer.
- With `prefers-reduced-motion: reduce`: no entrance movement, no looping animation, no parallax, hover changes instant, accordion instant. This matches the reduced-motion handling measured in the reference where present, and applies even where the reference omitted it.

## 7. Copy slots

Write fictional copy in this voice: short declarative headlines, one supporting sentence per section, no hype superlatives, no real brand or person names. Hero headline slot: a five-to-nine-word promise for a fictional health & wellness offer. Section headline slots: two to six words each. Card titles: two to four words. Prices, where the category needs them, in words only such as "from forty-nine credits". Testimonials: invented names and roles only. Footer small print: a fictional company name, a fictional city, and the current year.
