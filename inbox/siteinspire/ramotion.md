---
title: Meridian Studio 59
sourceUrl: https://ramotion.com
siteType: Agency & Studio
author: agot
tags: agency and studio, landing page, motion, responsive
---

# Meridian Studio 59 — Agency & Studio homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page homepage for Meridian Studio 59, a fictional agency & studio brand. Reproduce the structure, typography, spacing, colour and motion defined below exactly. Every visible word must come from this prompt or follow its fictional naming rules; invent no extra brands, people, prices or sections. All imagery is labelled placeholder media: use neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long homepage containing services, selected projects, process, team principles, testimonials and a booking invitation. The reference page measured about 4200px tall at a 1920px by 1000px viewport with 4 section landmarks, a body ground of #fff, body text of #111111, and a primary typeface in the style of "Graphik Web", Arial, sans-serif. The feeling to preserve is precise and confident: generous white space, a restrained palette led by #404042, large plain-spoken headings, small uppercase labels, and motion that arrives in short measured bursts rather than continuous decoration. On a 390px by 844px mobile viewport the main heading renders near 36px and the page must not overflow horizontally.

## Rules

- Use only fictional names, copy and numbers. Do not add real company names, real people, real testimonials or real contact details.
- Prices, if any section needs one, are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere.
- The only email address allowed is hello@meridianstudio59.example, and it must never end a sentence; always follow it with more words, for example "write to hello@meridianstudio59.example for a reply within two working days".
- Media is labelled placeholders only: a flat panel in #d4d6da or #111111 with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #111111 with a 2px offset on light ground, 2px solid #404042 on dark ground.
- Respect reduced motion everywhere as specified in the motion section: entrance movement becomes an instant state change and looping movement stops.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and rendered page:

- Page ground: #fff. Body text: #111111.
- Accent, used sparingly for calls to action, highlights and focus on dark: #404042.
- Supporting tones in measured order: #404042, #d4d6da, #464743, #6f7984, #ddd, #333.
- Hairlines and card borders: 1px solid #464743. Muted captions use #6f7984 at full opacity; never lighten body text below a 4.5 to 1 contrast ratio against #fff.

Type:

- Primary family: "Graphik Web", Arial, sans-serif. Use a system stack if the named face is unavailable; do not load a webfont from a third party.
- Hero H1: 56px desktop, line-height 1.04, weight 600, letter-spacing -0.03em, colour #111111. At 390px wide it renders near 36px with line-height 1.08.
- Section H2: 40px desktop and 30px mobile, line-height 1.1, weight 600, letter-spacing -0.02em.
- Card H3: 22px, line-height 28px, weight 600. Body: 16px, line-height 1.55. Captions and eyebrow labels: 12px uppercase, letter-spacing 0.08em, weight 600.
- Buttons and navigation links: 15px, weight 550, no uppercase.

Layout constants: content column max-width 1280px, side padding 40px desktop and 20px at 390px. Section vertical padding 96px desktop, 56px mobile. Card corner radius 16px, media radius 20px, pill radius 999px. Grid gap 20px desktop, 14px mobile.

## §2 Header and navigation

A slim header, height 72px, ground #fff, bottom hairline 1px solid #464743, sticky at the top with no shadow. Left: the wordmark "Meridian Studio 59" in 18px weight 650 followed by a small 8px circle in #404042. Navigation links in order: Overview, Work, About, Contact. Right: a pill button "Get started", ground #111111, text #fff, padding 12px 22px; on hover the ground shifts to #404042 over 250ms with ease timing and the text stays readable against it. Below 768px the links collapse behind a "Menu" button that toggles a full-width panel on #fff listing the same links plus the call to action; the panel opens instantly, takes focus to its first link, closes on Escape, and returns focus to the Menu button.

## §3 Hero

The hero opens with a small uppercase eyebrow label, "A fictional agency & studio homepage", in 12px #404042, then the H1: "Meridian Studio 59 — made with intent". Maximum width 820px, left aligned. Beneath it a paragraph, max-width 620px, 18px, line-height 28px: "Meridian Studio 59 brings services, clear proof and a calm next step together on one page, so a visitor understands the offer in under a minute and knows exactly what to do next." Then a row with the primary pill button "Get started" and a quiet text link "See how it works" with an underline offset of 4px. Below the copy, a wide placeholder panel, height 520px desktop and 300px mobile, radius 24px, ground #111111, caption centred in #fff: "Placeholder: hero artwork for Meridian Studio 59". A short proof strip under the panel lists three fictional measures in words and numerals without currency: "twelve thousand happy visitors", "ninety-eight percent would return", and "four point nine average rating", each separated by a 1px hairline in #464743.

## §4 Content sections

### Section 1: Product & brand design agency

Ground #ffffff with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 1" in 12px uppercase #404042. H2 "Product & brand design agency" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #464743, padding 28px, ground #fff. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #d4d6da, caption "Placeholder: services artwork". Card hover deepens the border to #404042 over 200ms ease; there is no lift and no shadow growth.

### Section 2: For companies with tech leverage

Ground #d4d6da with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 2" in 12px uppercase #404042. H2 "For companies with tech leverage" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #464743, padding 28px, ground #fff. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #d4d6da, caption "Placeholder: services artwork". Card hover deepens the border to #404042 over 200ms ease; there is no lift and no shadow growth.

### Section 3: At the intersection of product and brand

Ground #ffffff with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 3" in 12px uppercase #404042. H2 "At the intersection of product and brand" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #464743, padding 28px, ground #fff. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #d4d6da, caption "Placeholder: services artwork". Card hover deepens the border to #404042 over 200ms ease; there is no lift and no shadow growth.

### Section 4: What our partners say

Ground #d4d6da with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 4" in 12px uppercase #404042. H2 "What our partners say" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #464743, padding 28px, ground #fff. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #d4d6da, caption "Placeholder: services artwork". Card hover deepens the border to #404042 over 200ms ease; there is no lift and no shadow growth.

## §5 Closing call to action and footer

A dark closing panel, ground #111111, radius 24px, padding 64px desktop and 36px mobile, inside the 1280px column. H2 in #fff: "Ready when you are." Paragraph in #6f7984: "Tell us what you are making and we will reply with a short, honest plan and a start date." The pill button "Get started" uses ground #404042 and text #111111; beside it, the line "or write to hello@meridianstudio59.example for a reply within two working days" in 14px. The footer below has ground #fff, top hairline 1px solid #464743, four link columns headed Explore, Company, Resources and Legal, each with four plain fictional links, then a bottom row with "© Meridian Studio 59" on the left and "Made with care" on the right, both 13px in #6f7984. Footer links transition colour to #404042 over 200ms ease on hover and show the standard focus ring.

## §6 Responsive behaviour

At 1024px the three-card grids become two columns and the hero H1 steps down by roughly one fifth. At 768px navigation collapses to the Menu button, section padding becomes 56px, and the proof strip stacks vertically with hairlines between rows. At 390px side padding is 20px, cards are one column, the hero media panel is 300px tall, buttons stretch to full width with a minimum height of 48px, and no element may cause horizontal scrolling; the reference mobile pass at 390px by 844px reported overflow absent, and yours must match. Tap targets are at least 44px tall. Images and placeholder panels keep their aspect ratios at every width so layout never shifts while loading.

## §7 Motion

Motion evidence, stated honestly: a rendered capture of the reference homepage (load, then stepped scrolling to the bottom, then a mobile pass) recorded 4 genuine animation events after excluding consent artefacts; no consent control was clicked. The stylesheet dissection found 131 transition declarations and 15 animation declarations across 1 external stylesheet files plus inline styles (189681 bytes of CSS examined), with keyframe names including videoBtn, popupIn, fadeInUp, fadeInLeft, scaleInOut, slideInUp. JavaScript-side motion literals found by grep: none in the first fetched script chunks, so treat the rendered events below as the authority. Where the rendered capture and the stylesheet disagree, the rendered values below win.

Implement each measured movement exactly:

1. **scaleInOut** on elements like `.element` (1 recorded): trigger is page load or entering the viewport while scrolling; property scaleInOut moves from its start value to its end value; duration 500ms, delay 0ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

2. **fadeInUp** on elements like `.element` (1 recorded): trigger is page load or entering the viewport while scrolling; property fadeInUp moves from its start value to its end value; duration 700ms, delay 0ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

3. **fadeInUp** on elements like `.element` (1 recorded): trigger is page load or entering the viewport while scrolling; property fadeInUp moves from its start value to its end value; duration 800ms, delay 0ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

4. **fadeInUp** on elements like `.animate-blockquote` (1 recorded): trigger is page load or entering the viewport while scrolling; property fadeInUp moves from its start value to its end value; duration 700ms, delay 0ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

General motion rules: entrance movement runs once and leaves content in its final state if scripting fails; never hide content behind an animation that has not run. Hover and focus transitions use the durations above and reverse along the same easing. Nothing loops except the long ambient movements listed, and those pause off screen and under reduced motion. Under `prefers-reduced-motion: reduce`, set every duration and delay in this section to 0ms, stop looping movement, and keep all content visible. Do not add parallax, cursor followers, marquee drift or scroll-jacking beyond what is listed; restraint is part of the reference character.

## §8 Implementation notes

Build with semantic HTML, one stylesheet, and a small script for the mobile menu and viewport-entry triggers only. Use CSS custom properties for the palette: --ground #fff, --ink #111111, --accent #404042, --line #464743, --muted #6f7984. IntersectionObserver with a 0.15 threshold adds the entered class once per section; elements must be visible by default and only animate from their start values when scripting is present, so no-script visitors see the finished page. Placeholder panels are divs with role img and an aria-label matching their caption. The mobile menu button carries aria-expanded and aria-controls; Escape closes it. Forms, if the closing panel is extended, need labels for every field and error text in a clear red with an icon-free message. Keep total scripting under a few kilobytes; no animation library is required, and the free alternative named in the motion section covers every movement.

## §9 Acceptance checklist

- Header, hero, 4 content sections, closing panel and footer appear in the order specified, with the exact headings and button labels given.
- Palette values #fff, #111111 and #404042 are used as specified; no other brand colour appears.
- Hero H1 is 56px on desktop and near 36px at 390px; the page never scrolls horizontally.
- Every movement in the motion section matches its duration, delay, easing and stagger in milliseconds, and reduced motion makes each one instant.
- No real brand, person, logo, photograph, currency symbol or external image appears anywhere; prices, if added, are words only.
- Keyboard order follows visual order, focus rings are visible, and the mobile menu opens, closes on Escape, and returns focus correctly.
- With scripting disabled, all copy and placeholder panels are still visible in their final positions.
