---
title: ParrotPath — Learn a Language by Playing
sourceUrl: https://www.duolingo.com
siteType: landing-page
author: tole
tags: [education, language-learning, gamified, mascot, landing]
---

# ParrotPath — Learn a Language by Playing

## Role

You are a front-end developer rebuilding a cheerful, game-first language-learning landing page for a fictional brand, ParrotPath, whose mascot is Pip, a round green parrot. Recreate the layout, rhythm, and measured motion described below with entirely fictional copy, names, and artwork placeholders. Do not copy any real brand, mascot, logo, illustration, or text.

## Goal

A single long scrolling page that converts a visitor into starting a first lesson: a split hero with mascot artwork and two chunky call-to-action buttons, a language-picker strip, alternating feature rows, a premium upsell band, an app-download band, and a dense multi-column footer. The tone is playful, rounded, and confident, with generous white space and short, punchy sentences.

## Rules

- Fictional brand and copy only; every link points to a `.example` address such as `https://parrotpath.example/start`.
- Use labelled placeholder boxes for the mascot, flags, phone mockups, and illustrations; never hotlink real artwork.
- No cookie or consent banner of any kind.
- Buttons are chunky, fully rounded rectangles with a thick darker bottom edge that compresses on press, giving a physical, toy-like feel.
- Motion timings come only from the measured table in §8A; anything marked "not recorded" must not be given an invented duration.
- Respect `prefers-reduced-motion` by disabling non-essential animation.

# Replica Specification

## §1 Palette and type

The palette is described in words because the measured stylesheet expresses almost all colour through design tokens rather than literal values; only one literal hex was measured in the homepage-linked CSS: a teal-green accent, `#00b086`. Build the rest from description: a vivid grass green as the primary brand and button colour, a slightly darker green for button bottom edges and pressed states, sky blue for secondary buttons and links, warm yellow for highlights and streak flames, coral red for hearts and errors, soft lavender and mint tints for alternating section backgrounds, near-black slate for body text, mid grey for secondary text, and white page background with light grey hairline dividers between sections. Type is a rounded geometric sans-serif with soft terminals, used at heavy weights for headings and bold weights for buttons (uppercase, slight letter-spacing), regular weight for body copy at a comfortable reading size with loose line-height. Headings are large, tight, and sentence-case; eyebrow labels are small, uppercase, and letter-spaced.

## §2 Header

A slim white header with a bottom hairline: wordmark placeholder on the left in the brand green, and on the right a small globe icon with a "Site language: English" text button. The header stays simple; there is no multi-item navigation menu. On mobile the wordmark centres and the language control shrinks to icon plus short label.

## §3 Hero

A two-column split on desktop. Left: a large placeholder box for Pip the parrot mid-celebration beside a speech-bubble-shaped placeholder. Right: a centred stack with a big headline such as "The free, fun, and effective way to learn a language!", a full-width green primary button "GET STARTED", and below it a white secondary button with blue text and a light border, "I ALREADY HAVE AN ACCOUNT". Buttons are tall (around 48–50px), uppercase, bold, with the thick bottom-edge treatment. On mobile the artwork moves above the headline and the buttons pin toward the bottom of the first screen, full width.

## §4 Language strip

Directly under the hero, separated by hairlines top and bottom, a horizontally scrollable strip of language options. Each item is a small rounded flag placeholder above or beside a language name in grey semibold text, with left/right chevron buttons at the edges on desktop. Items brighten on hover. On mobile the strip scrolls by touch and the chevrons disappear.

## §5 Feature rows

A series of alternating two-column rows, each pairing a large rounded illustration placeholder with a heading and one short paragraph. Suggested fictional rows: "Free. Fun. Effective." (learning through bite-sized games), "Backed by science" (research-based method), "Stay motivated" (streaks, leagues, and reminders), and "Personalised learning" (lessons adapt to the learner). Rows alternate image-left and image-right, separated by hairlines, with generous vertical padding. On mobile each row stacks with the illustration first.

## §6 Premium band

A full-width tinted band (soft lavender or deep indigo background with white text) promoting a premium tier, for example "ParrotPath Plus" with a mascot placeholder wearing a cape, a short line about unlimited hearts and no ads, and a contrasting button "TRY 2 WEEKS FREE". Keep it visually distinct from the white feature rows around it.

## §7 App band and footer

An app-download band with a phone-mockup placeholder, a heading such as "Learn anytime, anywhere", and two store-badge placeholder boxes. Below, a large footer on a tinted background with many link columns (About, Products, Apps, Help, Privacy, Social), small grey links, and a final row with a language list. Footer links all use `.example` addresses. On mobile the columns collapse to two per row, then one.

## §8A Motion Table

Evidence priority: rendered capture first, then measured CSS, then script literals; unobserved motion is "not recorded" and must not be assigned invented timings.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Page load | Hero content panels | Opacity fade-in from transparent to opaque | 300 ms, ease, fill forwards | Rendered capture, desktop and mobile |
| Hover / press | Header language button | Filter brightness change | 200 ms, ease | Rendered capture, desktop |
| Scroll into view | Feature-row card container | Border colour transition on all four sides | 300 ms, ease | Rendered capture, desktop and mobile |
| Scroll / hover | Feature-row card container | Transform shift | 400 ms, cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop and mobile |
| Hover | Chunky buttons | Filter brightness lift | 200 ms (measured CSS `filter .2s`) | Measured CSS |
| State change | Panels | Opacity fade | 250 ms (measured CSS `opacity .25s`) | Measured CSS |
| Slide in / out | Side panels | Horizontal slide with fade, 200px travel | 400 ms, ease-in-out, fill forwards | Measured CSS keyframes |
| Ambient | Progress indicator pulse | Scale 1 → 1.5 while fading out, delayed 1s, infinite | 1000 ms, 1000 ms delay, infinite | Measured CSS keyframes |
| Ambient | Mascot idle loop | Gentle bobbing or blinking | not recorded | Not observed in capture |
| Scroll | Parallax on illustrations | Any parallax movement | not recorded | Not observed in capture |

## Responsive

Verified at desktop 1440×900 and mobile 390×844 viewports; the page is substantially taller on mobile because rows stack. Measured breakpoints in the homepage CSS include min-width steps at 700px, 768px, and 1080px, plus max-width steps near 530px, 699px, 980px, and 1065px, and hover-only styles gated behind a hover-capable media query. Honest limits: intermediate widths between the two captured viewports were not rendered, so exact behaviour at tablet sizes is inferred from the breakpoint list, not verified; the language strip's chevron behaviour and the premium band's artwork placement at mid widths are likewise unverified.

## What does not exist

No cookie or consent banner. No top navigation menu with multiple sections. No pricing table, no testimonial carousel, no video hero, no search box, and no dark-mode toggle were observed on the homepage. There is no newsletter signup form in the footer.

## Build

Build one static page with semantic sections in the order above. Use CSS custom properties for the palette, a single rounded sans-serif stack, and placeholder boxes with dashed borders and labels for all artwork. Implement the chunky button with a bottom border or shadow that reduces on `:active` while the button translates down slightly. Add the §8A transitions exactly as tabled, gate hover effects behind a hover-capable media query, and disable animation under `prefers-reduced-motion`. All links use `.example` addresses; no external assets.

## Verify

Check at 1440×900 and 390×844: hero split versus stacked, buttons full-width on mobile, language strip scrolls, feature rows alternate then stack, premium band contrasts, footer columns collapse. Confirm button hover brightens over about 200 ms, hero panels fade in over about 300 ms, feature cards shift with the 400 ms spring-like curve, no consent banner appears, no real brand names or artwork are present, and every link resolves to a `.example` address.
