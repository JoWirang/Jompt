---
title: Baseline Studio Prime
sourceUrl: https://www.designme.agency
siteType: Agency & Studio
author: agot
tags: agency, studio, landing page, motion, responsive
---

# Baseline Studio Prime — a small team building brands and websites

## Role

You are a senior front-end developer and interaction designer building a faithful single-page marketing site for Baseline Studio Prime, a fictional agency & studio brand. Reproduce the structure, typography, spacing, colour and motion defined below exactly. Every visible word must come from this prompt; invent no extra brands, people, prices or sections. All imagery is labelled placeholder media: neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long, calm, conversion-focused homepage for Baseline Studio Prime: a small team building brands and websites. In order it contains a slim top navigation with one call to action; a tall hero with a large headline, a supporting paragraph and a primary button; a first content band titled "Capabilities"; a second band titled "Selected work"; a third band titled "How a project runs"; a proof band with three statistic cards; a frequently-asked-questions accordion with four questions; a closing call-to-action panel; and a large footer. The rendered reference measured 8 section elements, 23 headings, 65 images and a desktop scroll height of about 11392px, so keep the page in that register: generous white space, one idea per band, and motion that supports reading rather than decorating it.

## Rules

- Use only the fictional names, copy and numbers in this prompt. Do not add real company names, real people, real testimonials or real contact details.
- Prices, if a card needs one, are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@example.com, and it must never end a sentence; always follow it with more words, for example "write to hello@example.com for a reply within two working days".
- Media is labelled placeholders only: a flat panel in #f5f5f5 or #03111c with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #03111c with a 2px offset on light ground, 2px solid #ffffff on dark ground.
- Respect reduced motion everywhere as specified in the motion table.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.

# Replica Specification

## 1. Palette and type

Palette measured from the fetched stylesheet and the rendered page:

- Page ground: #ffffff. Body text: #03111c.
- Measured colour frequency in the CSS, most common first: #000, #fff, #f5f5f5, #2d6e27, #86d97f, #b42318, #f97066, #0f0e17, #f4f5f7, #9aa0a8.
- Use the first two colours as ground and ink, the third as the muted panel ground, and reserve the most saturated colour in the list for exactly one job: the primary button hover state and the active accordion marker. Do not introduce any other hue.
- Hairlines and card borders: 1px solid a colour mixed from #03111c at 14 percent opacity. Card ground sits one step lighter than the page ground.

Type:

- Primary family: "var(--font-display)", falling back to system-ui, -apple-system, "Segoe UI", sans-serif. If that family is unavailable, use the fallback stack unchanged rather than substituting a lookalike display face.
- Hero headline: 77.76px on desktop, weight 600, line-height 1.04, letter-spacing -0.02em, maximum width 14ch. On a 390px phone it measured 45.36px; reproduce that step-down at the 640px breakpoint.
- Section headings: 40px desktop / 30px phone, weight 600, line-height 1.12. Card titles: 20px, weight 600. Body: 16px, line-height 1.6. Small labels: 12px, uppercase, letter-spacing 0.14em.
- Paragraph measure never exceeds 68ch. Headings use balanced wrapping; body text uses pretty wrapping.

## 2. Layout system

- Content column: max-width 1240px, side padding 24px on phone, 40px from 768px, 64px from 1200px.
- Vertical rhythm: section padding 96px top and bottom on desktop, 64px on phone. The gap between a section heading and its first row of content is 40px; between cards, 24px.
- Grid: twelve columns with 24px gutters on desktop, four columns with 16px gutters on phone. Cards in the first content band span four columns each (three across), collapsing to one per row under 768px.
- Radii: cards 16px, buttons 999px (full pill), placeholder panels 12px, the closing panel 24px.
- Navigation bar: 72px tall, sticky, ground #ffffff at 88 percent opacity with a 12px backdrop blur and a hairline bottom border. Left: the wordmark "Baseline Studio Prime" in 18px weight 600. Centre or right: links labelled Home, Work, About, Journal, Contact. Far right: the primary button "Book an intro call".
- Buttons: primary is #03111c ground with #ffffff text, padding 14px 28px, 15px weight 600; secondary is transparent with a 1px #03111c border. Hover moves the primary ground to the accent colour over the measured hover timing in section 6.

## 3. Page structure and copy

### Hero

Eyebrow label: "AGENCY & STUDIO". Headline: "Baseline Studio Prime: a small team building brands and websites." Supporting paragraph, two sentences maximum: "A focused offer, explained plainly, with the details that matter kept in view. Start in minutes, and keep full control of what happens next." Primary button: "Book an intro call". Secondary link: "See how it works". Under the buttons, a row of three short proof points separated by hairlines: "No long contract", "Reply within two working days", "Cancel or pause anytime". To the right on desktop (below on phone), a placeholder panel 560px by 420px captioned "Placeholder: hero artwork".

### Capabilities

Section heading "Capabilities", intro line "The essentials, grouped so nothing important hides." Three cards, each with a 12px uppercase label, a 20px title, two lines of body copy and a text link "Learn more": card one label "Start", title "Begin without friction", body "A short first step with clear expectations and no hidden requirements."; card two label "Grow", title "Add depth as you go", body "Optional layers you can switch on when the basics feel easy."; card three label "Keep", title "Stay in control", body "Plain settings, plain language, and an exit that is always visible."

### Selected work

Section heading "Selected work". A two-column split: left, three numbered rows (01, 02, 03) titled "Understand", "Decide", "Act", each with one sentence of explanation and a hairline divider; right, a tall placeholder panel 520px by 560px captioned "Placeholder: process artwork". Rows highlight on hover with the panel-ground colour; the number turns the accent colour.

### How a project runs

Section heading "How a project runs". A full-width band on the muted panel ground containing four list items in a two-by-two grid, each item a bold lead-in followed by one sentence: "Clarity first — every claim on this page can be checked."; "Honest pricing — written in words, with nothing added later."; "Human support — a person answers, not a script."; "Quiet by default — no pop-ups, no autoplay sound, no dark patterns."

### Proof band

Three statistic cards: "twelve thousand" with label "customers served"; "ninety-eight percent" with label "would recommend us"; "four point nine" with label "average rating out of five". Numbers at 44px weight 600, labels 13px uppercase.

### Questions

Accordion with four questions: "How do I get started?", "What does it cost?", "Can I change my mind later?", "Who do I contact for help?". Each answer is two sentences, mentions no real brand, and the help answer uses the hello@example.com address followed by more words. Only one panel open at a time; the chevron rotates 180 degrees.

### Closing panel and footer

Closing panel on #03111c ground, #ffffff text, 24px radius, heading "Ready when you are." and the primary button "Book an intro call" inverted. Footer: four columns (brand line, Explore links, Company links, Legal links), a hairline top border, and a bottom row reading "(c) Baseline Studio Prime. A fictional brand built for demonstration." plus "Privacy", "Terms" and "Accessibility" links.

## 4. Components in detail

- Card: panel ground, 16px radius, 28px padding, hairline border, title 20px, body 15px at 1.6 line-height, link with a 6px gap arrow that translates 4px right on hover.
- Accordion item: 20px vertical padding, hairline divider, question 17px weight 600, answer 15px, chevron 16px.
- Placeholder panel: flat colour, centred 13px caption in muted ink, 12px radius, no gradient, no shadow.
- Statistic card: transparent ground, hairline border, 28px padding, number then label, left aligned.
- Form fields, if the closing panel carries an email capture: 52px tall, 12px radius, 1px border, 16px text, label above in 13px weight 600, error text 13px in a deep red with an icon, success message replaces the form in place.

## 5. Responsive behaviour

- Breakpoints: 1200px, 960px, 768px, 640px. The navigation collapses under 860px to wordmark, primary button and a menu button that opens a full-height sheet with the same links at 28px.
- Hero stacks under 960px with the placeholder panel after the proof row. The two-column split stacks under 900px, numbered rows first.
- Phone check from capture: viewport 390px wide, horizontal overflow absent; keep it that way — no element may exceed the viewport width.
- Tap targets are at least 44px tall. Body text never drops below 15px.

## 6. Motion

Capture evidence, stated honestly: a Chrome DevTools Protocol Animation-domain pass over load, safe hover and a full scroll recorded **327 genuine animation events** on the reference (consent-banner artefacts excluded, never replicated). Stylesheet census from the fetched CSS (164498 bytes across 0 fetched sheets plus inline blocks): 124 `transition` declarations, 50 `animation` declarations, 39 distinct keyframe names. Literal times inside transition and animation declarations, most frequent first: 200ms x27, 280ms x22, 600ms x16, 300ms x11, 260ms x11, 400ms x10, 120ms x7, 320ms x6, 420ms x6, 700ms x6. Easings inside those declarations: ease-out x150, ease x55, linear x21, ease-in-out x10, cubic-bezier(.44,0,.56,1) x5, cubic-bezier(.22,1,.36,1) x2, cubic-bezier(.34,1.56,.64,1) x1, cubic-bezier(.76,0,.24,1) x1. JavaScript-side literals from the fetched chunks: no JS duration/ease/stagger literals found in the fetched chunks; motion is CSS/WAAPI driven.

Reproduce the captured motion with these exact parameters. Each row is one distinct captured animation group: trigger, element and property, from-to, duration, delay, easing, scroll behaviour, library with a free alternative, and the reduced-motion fallback.

| ID | Trigger | Element / property | From to | Duration | Delay | Easing | Scroll behaviour | Library + free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| M1 | load or scroll into view (capture pass) | `.roll-logo` (WebAnimation `web-animation`, 50 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 620ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M2 | load or scroll into view (capture pass) | `.element` (CSSTransition `translate`, 28 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 180ms | 0ms | ease-out | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M3 | load or scroll into view (capture pass) | `.panel` (CSSTransition `height`, 20 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 450ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M4 | load or scroll into view (capture pass) | `.panel` (CSSTransition `height`, 20 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 380ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M5 | load or scroll into view (capture pass) | `.element` (CSSTransition `height`, 16 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 260ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M6 | load or scroll into view (capture pass) | `.nav-link` (CSSTransition `color`, 14 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 220ms | 0ms | cubic-bezier(0.2, 0, 0, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M7 | load or scroll into view (capture pass) | `.element` (CSSTransition `width`, 12 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 260ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M8 | load or scroll into view (capture pass) | `.element` (CSSTransition `border-top-left-radius`, 12 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 260ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M9 | load or scroll into view (capture pass) | `.element` (CSSTransition `border-top-right-radius`, 12 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 260ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M10 | load or scroll into view (capture pass) | `.element` (CSSTransition `border-bottom-left-radius`, 12 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 260ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M11 | load or scroll into view (capture pass) | `.element` (CSSTransition `border-bottom-right-radius`, 12 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 260ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M12 | load or scroll into view (capture pass) | `.nav-pill` (CSSTransition `opacity`, 8 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 200ms | 0ms | ease | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M13 | load or scroll into view (capture pass) | `.plus` (CSSTransition `transform`, 8 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 250ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M14 | load or scroll into view (capture pass) | `.element` (CSSAnimation `stack-float`, 5 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 3000ms | 0ms | linear | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M15 | load or scroll into view (capture pass) | `.mm-overlay` (CSSTransition `opacity`, 5 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 350ms | 0ms | ease | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M16 | load or scroll into view (capture pass) | `.panel-inner` (CSSTransition `transform`, 4 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 450ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M17 | load or scroll into view (capture pass) | `.panel-inner` (CSSTransition `opacity`, 4 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 300ms | 60ms | ease | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M18 | load or scroll into view (capture pass) | `.mm-plate` (CSSTransition `height`, 4 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 450ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |

Additional rules that apply to every row:

- Hover transitions on links, buttons and cards use the most frequent measured time from the census above (or 200ms if none was measured) with ease-out, animating colour and background-color only; transform hovers are limited to the 4px arrow nudge and a 2px card lift.
- Scroll-triggered entrances use an IntersectionObserver with a 0.15 threshold and root margin "0px 0px -10% 0px"; elements start at opacity 0 and translateY(24px) and settle to opacity 1 and translateY(0) unless a captured row above specifies otherwise. Stagger siblings by 80ms per index, capped at 400ms total.
- The accordion opens by animating grid-template-rows from 0fr to 1fr over 320ms ease-in-out while the chevron rotates 180 degrees over the same timing; closing reverses it. Focus moves to the question button, never into the closing panel.
- The mobile menu sheet slides from translateX(100%) to translateX(0) over 360ms cubic-bezier(0.22, 1, 0.36, 1); the backdrop fades from opacity 0 to 0.4 over 240ms linear. Escape closes it and returns focus to the menu button.
- No animation loops forever except a captured row whose iteration count says so; ambient loops pause when off-screen and when the tab is hidden.
- Under `prefers-reduced-motion: reduce`: every entrance is instant at its resting state, hover transitions are 0ms, the accordion and menu open instantly, smooth scrolling is disabled, and no element is left at opacity 0.
- Use native CSS transitions and the Web Animations API; the free alternative for any JS-driven row is Motion One, and for scroll entrances a hand-rolled IntersectionObserver. No animation library may block first paint.

## 7. Accessibility and quality bar

- Colour contrast: body text at least 4.5 to 1 against its ground; large headings at least 3 to 1. If the measured accent fails on the page ground, darken it until it passes and note the change in a code comment.
- Keyboard order follows visual order; the skip link "Skip to content" is the first focusable element and appears on focus.
- Headings descend in order with exactly one h1. Placeholder panels carry role="img" and an aria-label matching their caption.
- The page works with JavaScript disabled: all copy visible, accordion answers expanded, navigation links present.
- Performance: no webfont may block rendering (font-display: swap), placeholder panels reserve their aspect ratio so layout shift stays under 0.05, and total JavaScript stays under sixty kilobytes gzipped.

## 8. Acceptance checklist

1. Navigation, hero, the three named bands, proof band, questions, closing panel and footer appear in the order and with the copy given above.
2. Palette and type match section 1, including the 77.76px desktop and 45.36px phone headline sizes.
3. Every motion row in section 6 runs with its stated duration, delay and easing, and the reduced-motion fallbacks all hold.
4. No real brand, person, price figure or contact detail appears anywhere; prices are words only.
5. At 390px wide there is no horizontal scrolling, tap targets are at least 44px, and the menu sheet opens, traps focus and closes with Escape.
6. With JavaScript disabled the page is fully readable and every link still works.
