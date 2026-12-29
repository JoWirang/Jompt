---
title: OrbitDesk 67
sourceUrl: https://proofeditor.ai/
siteType: Tech & SaaS
author: agot
tags: tech and saas, landing page, motion, responsive
---

# OrbitDesk 67 — Tech & SaaS homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page homepage for OrbitDesk 67, a fictional tech & saas brand. Reproduce the structure, typography, spacing, colour and motion defined below exactly. Every visible word must come from this prompt or follow its fictional naming rules; invent no extra brands, people, prices or sections. All imagery is labelled placeholder media: use neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long homepage containing a product promise, feature grid, workflow explanation, proof points, pricing in words and a trial invitation. The reference page measured about 3887px tall at a 1920px by 1000px viewport with 6 section landmarks, a body ground of #f5f3ec, body text of #26251e, and a primary typeface in the style of "Switzer", Arial, sans-serif. The feeling to preserve is precise and confident: generous white space, a restrained palette led by #266854, large plain-spoken headings, small uppercase labels, and motion that arrives in short measured bursts rather than continuous decoration. On a 390px by 844px mobile viewport the main heading renders near 36px and the page must not overflow horizontally.

## Rules

- Use only fictional names, copy and numbers. Do not add real company names, real people, real testimonials or real contact details.
- Prices, if any section needs one, are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere.
- The only email address allowed is hello@orbitdesk67.example, and it must never end a sentence; always follow it with more words, for example "write to hello@orbitdesk67.example for a reply within two working days".
- Media is labelled placeholders only: a flat panel in #f7f7f4 or #26251e with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #26251e with a 2px offset on light ground, 2px solid #266854 on dark ground.
- Respect reduced motion everywhere as specified in the motion section: entrance movement becomes an instant state change and looping movement stops.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and rendered page:

- Page ground: #f5f3ec. Body text: #26251e.
- Accent, used sparingly for calls to action, highlights and focus on dark: #266854.
- Supporting tones in measured order: #266854, #f7f7f4, #1f8a65, #edeae0, #f7f4ec, #ff5f57.
- Hairlines and card borders: 1px solid #1f8a65. Muted captions use #edeae0 at full opacity; never lighten body text below a 4.5 to 1 contrast ratio against #f5f3ec.

Type:

- Primary family: "Switzer", Arial, sans-serif. Use a system stack if the named face is unavailable; do not load a webfont from a third party.
- Hero H1: 58px desktop, line-height 1.04, weight 400, letter-spacing -0.03em, colour #26251e. At 390px wide it renders near 36px with line-height 1.08.
- Section H2: 40px desktop and 30px mobile, line-height 1.1, weight 600, letter-spacing -0.02em.
- Card H3: 22px, line-height 28px, weight 600. Body: 16px, line-height 1.55. Captions and eyebrow labels: 12px uppercase, letter-spacing 0.08em, weight 600.
- Buttons and navigation links: 15px, weight 550, no uppercase.

Layout constants: content column max-width 1280px, side padding 40px desktop and 20px at 390px. Section vertical padding 96px desktop, 56px mobile. Card corner radius 16px, media radius 20px, pill radius 999px. Grid gap 20px desktop, 14px mobile.

## §2 Header and navigation

A slim header, height 72px, ground #f5f3ec, bottom hairline 1px solid #1f8a65, sticky at the top with no shadow. Left: the wordmark "OrbitDesk 67" in 18px weight 650 followed by a small 8px circle in #266854. Navigation links in order: Overview, Work, About, Contact. Right: a pill button "Sign in with Every", ground #26251e, text #f5f3ec, padding 12px 22px; on hover the ground shifts to #266854 over 250ms with ease timing and the text stays readable against it. Below 768px the links collapse behind a "Menu" button that toggles a full-width panel on #f5f3ec listing the same links plus the call to action; the panel opens instantly, takes focus to its first link, closes on Escape, and returns focus to the Menu button.

## §3 Hero

The hero opens with a small uppercase eyebrow label, "A fictional tech & saas homepage", in 12px #266854, then the H1: "Your agent's favorite way to write documents". Maximum width 820px, left aligned. Beneath it a paragraph, max-width 620px, 18px, line-height 28px: "OrbitDesk 67 brings features, clear proof and a calm next step together on one page, so a visitor understands the offer in under a minute and knows exactly what to do next." Then a row with the primary pill button "Sign in with Every" and a quiet text link "See how it works" with an underline offset of 4px. Below the copy, a wide placeholder panel, height 520px desktop and 300px mobile, radius 24px, ground #26251e, caption centred in #f5f3ec: "Placeholder: hero artwork for OrbitDesk 67". A short proof strip under the panel lists three fictional measures in words and numerals without currency: "twelve thousand happy visitors", "ninety-eight percent would return", and "four point nine average rating", each separated by a 1px hairline in #1f8a65.

## §4 Content sections

### Section 1: Mobile comments rollout plan

Ground #ffffff with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 1" in 12px uppercase #266854. H2 "Mobile comments rollout plan" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #1f8a65, padding 28px, ground #f5f3ec. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #f7f7f4, caption "Placeholder: features artwork". Card hover deepens the border to #266854 over 200ms ease; there is no lift and no shadow growth.

### Section 2: Start in 10 seconds

Ground #f7f7f4 with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 2" in 12px uppercase #266854. H2 "Start in 10 seconds" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #1f8a65, padding 28px, ground #f5f3ec. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #f7f7f4, caption "Placeholder: features artwork". Card hover deepens the border to #266854 over 200ms ease; there is no lift and no shadow growth.

### Section 3: Leave .md files behind

Ground #ffffff with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 3" in 12px uppercase #266854. H2 "Leave .md files behind" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #1f8a65, padding 28px, ground #f5f3ec. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #f7f7f4, caption "Placeholder: features artwork". Card hover deepens the border to #266854 over 200ms ease; there is no lift and no shadow growth.

### Section 4: Connect your agent

Ground #f7f7f4 with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 4" in 12px uppercase #266854. H2 "Connect your agent" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #1f8a65, padding 28px, ground #f5f3ec. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #f7f7f4, caption "Placeholder: features artwork". Card hover deepens the border to #266854 over 200ms ease; there is no lift and no shadow growth.

### Section 5: Ready to try it?

Ground #ffffff with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 5" in 12px uppercase #266854. H2 "Ready to try it?" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #1f8a65, padding 28px, ground #f5f3ec. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #f7f7f4, caption "Placeholder: features artwork". Card hover deepens the border to #266854 over 200ms ease; there is no lift and no shadow growth.

### Section 6: Your agent's favorite way to write documents

Ground #f7f7f4 with 96px vertical padding on desktop and 56px on mobile. Eyebrow label "Part 6" in 12px uppercase #266854. H2 "Your agent's favorite way to write documents" at 40px, max-width 720px. Supporting paragraph, max-width 640px, 16px, line-height 26px: "This part of the page explains one idea plainly, shows the evidence beside it, and ends with a single next step, keeping the rhythm of the reference: heading, short explanation, visual panel, then action." Below, a grid of three cards (one column at 390px, gap 20px), each card radius 16px, border 1px solid #1f8a65, padding 28px, ground #f5f3ec. Card one is titled "Clear from the start" with body "The first screen answers what this is, who it is for, and why it matters, in that order." Card two is titled "Evidence, not adjectives" with body "Numbers, examples and named fictional outcomes carry the argument instead of superlatives." Card three is titled "One next step" with body "Every section ends by pointing at the same calm action, never at three competing ones." Each card carries a placeholder media panel, aspect ratio 4 by 3, radius 12px, ground #f7f7f4, caption "Placeholder: features artwork". Card hover deepens the border to #266854 over 200ms ease; there is no lift and no shadow growth.

## §5 Closing call to action and footer

A dark closing panel, ground #26251e, radius 24px, padding 64px desktop and 36px mobile, inside the 1280px column. H2 in #f5f3ec: "Ready when you are." Paragraph in #edeae0: "Tell us what you are making and we will reply with a short, honest plan and a start date." The pill button "Sign in with Every" uses ground #266854 and text #26251e; beside it, the line "or write to hello@orbitdesk67.example for a reply within two working days" in 14px. The footer below has ground #f5f3ec, top hairline 1px solid #1f8a65, four link columns headed Explore, Company, Resources and Legal, each with four plain fictional links, then a bottom row with "© OrbitDesk 67" on the left and "Made with care" on the right, both 13px in #edeae0. Footer links transition colour to #266854 over 200ms ease on hover and show the standard focus ring.

## §6 Responsive behaviour

At 1024px the three-card grids become two columns and the hero H1 steps down by roughly one fifth. At 768px navigation collapses to the Menu button, section padding becomes 56px, and the proof strip stacks vertically with hairlines between rows. At 390px side padding is 20px, cards are one column, the hero media panel is 300px tall, buttons stretch to full width with a minimum height of 48px, and no element may cause horizontal scrolling; the reference mobile pass at 390px by 844px reported overflow absent, and yours must match. Tap targets are at least 44px tall. Images and placeholder panels keep their aspect ratios at every width so layout never shifts while loading.

## §7 Motion

Motion evidence, stated honestly: a rendered capture of the reference homepage (load, then stepped scrolling to the bottom, then a mobile pass) recorded 7 genuine animation events after excluding consent artefacts; no consent control was clicked. The stylesheet dissection found 8 transition declarations and 4 animation declarations across 0 external stylesheet files plus inline styles (23341 bytes of CSS examined), with keyframe names including fadeIn. JavaScript-side motion literals found by grep: none in the first fetched script chunks, so treat the rendered events below as the authority. Where the rendered capture and the stylesheet disagree, the rendered values below win.

Implement each measured movement exactly:

1. **fadeIn** on elements like `.btn-primary` (3 recorded): trigger is page load or entering the viewport while scrolling; property fadeIn moves from its start value to its end value; duration 800ms, delay 400ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

2. **fadeIn** on elements like `.logo-proof` (1 recorded): trigger is page load or entering the viewport while scrolling; property fadeIn moves from its start value to its end value; duration 800ms, delay 0ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

3. **fadeIn** on elements like `.btn-secondary` (1 recorded): trigger is page load or entering the viewport while scrolling; property fadeIn moves from its start value to its end value; duration 800ms, delay 460ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

4. **fadeIn** on elements like `.hero-text` (1 recorded): trigger is page load or entering the viewport while scrolling; property fadeIn moves from its start value to its end value; duration 800ms, delay 200ms, easing linear; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

5. **opacity** on elements like `.logo-proof-fallback` (1 recorded): trigger is a state change such as hover, focus, opening, or entering the viewport while scrolling; property opacity moves from opacity 0 to opacity 1; duration 200ms, delay 0ms, easing ease; stagger sibling elements by 60ms each up to five siblings, then hold the last delay; scroll behaviour is once per entry, never scrubbed to scroll position. Library: plain CSS transitions and keyframes are enough; a free alternative with the same values is the Web Animations API via element.animate. Reduced motion: apply the end state instantly with 0ms duration and no delay.

General motion rules: entrance movement runs once and leaves content in its final state if scripting fails; never hide content behind an animation that has not run. Hover and focus transitions use the durations above and reverse along the same easing. Nothing loops except the long ambient movements listed, and those pause off screen and under reduced motion. Under `prefers-reduced-motion: reduce`, set every duration and delay in this section to 0ms, stop looping movement, and keep all content visible. Do not add parallax, cursor followers, marquee drift or scroll-jacking beyond what is listed; restraint is part of the reference character.

## §8 Implementation notes

Build with semantic HTML, one stylesheet, and a small script for the mobile menu and viewport-entry triggers only. Use CSS custom properties for the palette: --ground #f5f3ec, --ink #26251e, --accent #266854, --line #1f8a65, --muted #edeae0. IntersectionObserver with a 0.15 threshold adds the entered class once per section; elements must be visible by default and only animate from their start values when scripting is present, so no-script visitors see the finished page. Placeholder panels are divs with role img and an aria-label matching their caption. The mobile menu button carries aria-expanded and aria-controls; Escape closes it. Forms, if the closing panel is extended, need labels for every field and error text in a clear red with an icon-free message. Keep total scripting under a few kilobytes; no animation library is required, and the free alternative named in the motion section covers every movement.

## §9 Acceptance checklist

- Header, hero, 6 content sections, closing panel and footer appear in the order specified, with the exact headings and button labels given.
- Palette values #f5f3ec, #26251e and #266854 are used as specified; no other brand colour appears.
- Hero H1 is 58px on desktop and near 36px at 390px; the page never scrolls horizontally.
- Every movement in the motion section matches its duration, delay, easing and stagger in milliseconds, and reduced motion makes each one instant.
- No real brand, person, logo, photograph, currency symbol or external image appears anywhere; prices, if added, are words only.
- Keyboard order follows visual order, focus rings are visible, and the mobile menu opens, closes on Escape, and returns focus correctly.
- With scripting disabled, all copy and placeholder panels are still visible in their final positions.
