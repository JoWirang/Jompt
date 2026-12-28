---
title: Halftone Studio Craft
sourceUrl: https://dayy.com
siteType: Agency & Studio
author: agot
tags: agency, studio, landing page, motion, responsive
---

# Halftone Studio Craft — a small team building brands and websites

## Role

You are a senior front-end developer and interaction designer building a faithful single-page marketing site for Halftone Studio Craft, a fictional agency & studio brand. Reproduce the structure, typography, spacing, colour and motion defined below exactly. Every visible word must come from this prompt; invent no extra brands, people, prices or sections. All imagery is labelled placeholder media: neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long, calm, conversion-focused homepage for Halftone Studio Craft: a small team building brands and websites. In order it contains a slim top navigation with one call to action; a tall hero with a large headline, a supporting paragraph and a primary button; a first content band titled "Capabilities"; a second band titled "Selected work"; a third band titled "How a project runs"; a proof band with three statistic cards; a frequently-asked-questions accordion with four questions; a closing call-to-action panel; and a large footer. The rendered reference measured 8 section elements, 15 headings, 82 images and a desktop scroll height of about 99661px, so keep the page in that register: generous white space, one idea per band, and motion that supports reading rather than decorating it.

## Rules

- Use only the fictional names, copy and numbers in this prompt. Do not add real company names, real people, real testimonials or real contact details.
- Prices, if a card needs one, are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@example.com, and it must never end a sentence; always follow it with more words, for example "write to hello@example.com for a reply within two working days".
- Media is labelled placeholders only: a flat panel in #f4f1ea or #000000 with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #000000 with a 2px offset on light ground, 2px solid #ffffff on dark ground.
- Respect reduced motion everywhere as specified in the motion table.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.

# Replica Specification

## 1. Palette and type

Palette measured from the fetched stylesheet and the rendered page:

- Page ground: #000000. Body text: #000000.
- Measured colour frequency in the CSS, most common first: #000000, #000000, #f4f1ea, #c8bfae, #2e4a3f.
- Use the first two colours as ground and ink, the third as the muted panel ground, and reserve the most saturated colour in the list for exactly one job: the primary button hover state and the active accordion marker. Do not introduce any other hue.
- Hairlines and card borders: 1px solid a colour mixed from #000000 at 14 percent opacity. Card ground sits one step lighter than the page ground.

Type:

- Primary family: "Times New Roman", falling back to system-ui, -apple-system, "Segoe UI", sans-serif. If that family is unavailable, use the fallback stack unchanged rather than substituting a lookalike display face.
- Hero headline: 32px on desktop, weight 600, line-height 1.04, letter-spacing -0.02em, maximum width 14ch. On a 390px phone it measured 36px; reproduce that step-down at the 640px breakpoint.
- Section headings: 40px desktop / 30px phone, weight 600, line-height 1.12. Card titles: 20px, weight 600. Body: 16px, line-height 1.6. Small labels: 12px, uppercase, letter-spacing 0.14em.
- Paragraph measure never exceeds 68ch. Headings use balanced wrapping; body text uses pretty wrapping.

## 2. Layout system

- Content column: max-width 1240px, side padding 24px on phone, 40px from 768px, 64px from 1200px.
- Vertical rhythm: section padding 96px top and bottom on desktop, 64px on phone. The gap between a section heading and its first row of content is 40px; between cards, 24px.
- Grid: twelve columns with 24px gutters on desktop, four columns with 16px gutters on phone. Cards in the first content band span four columns each (three across), collapsing to one per row under 768px.
- Radii: cards 16px, buttons 999px (full pill), placeholder panels 12px, the closing panel 24px.
- Navigation bar: 72px tall, sticky, ground #000000 at 88 percent opacity with a 12px backdrop blur and a hairline bottom border. Left: the wordmark "Halftone Studio Craft" in 18px weight 600. Centre or right: links labelled Work, Services, About, Contact, Instagram, Twitter / X. Far right: the primary button "Book an intro call".
- Buttons: primary is #000000 ground with #000000 text, padding 14px 28px, 15px weight 600; secondary is transparent with a 1px #000000 border. Hover moves the primary ground to the accent colour over the measured hover timing in section 6.

## 3. Page structure and copy

### Hero

Eyebrow label: "AGENCY & STUDIO". Headline: "Halftone Studio Craft: a small team building brands and websites." Supporting paragraph, two sentences maximum: "A focused offer, explained plainly, with the details that matter kept in view. Start in minutes, and keep full control of what happens next." Primary button: "Book an intro call". Secondary link: "See how it works". Under the buttons, a row of three short proof points separated by hairlines: "No long contract", "Reply within two working days", "Cancel or pause anytime". To the right on desktop (below on phone), a placeholder panel 560px by 420px captioned "Placeholder: hero artwork".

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

Closing panel on #000000 ground, #000000 text, 24px radius, heading "Ready when you are." and the primary button "Book an intro call" inverted. Footer: four columns (brand line, Explore links, Company links, Legal links), a hairline top border, and a bottom row reading "(c) Halftone Studio Craft. A fictional brand built for demonstration." plus "Privacy", "Terms" and "Accessibility" links.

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

Capture evidence, stated honestly: a Chrome DevTools Protocol Animation-domain pass over load, safe hover and a full scroll recorded **25 genuine animation events** on the reference (consent-banner artefacts excluded, never replicated). Stylesheet census from the fetched CSS (0 bytes across 0 fetched sheets plus inline blocks): 0 `transition` declarations, 0 `animation` declarations, 0 distinct keyframe names. Literal times inside transition and animation declarations, most frequent first: no literal times extracted. Easings inside those declarations: browser default easing. JavaScript-side literals from the fetched chunks: no JS duration/ease/stagger literals found in the fetched chunks; motion is CSS/WAAPI driven.

Reproduce the captured motion with these exact parameters. Each row is one distinct captured animation group: trigger, element and property, from-to, duration, delay, easing, scroll behaviour, library with a free alternative, and the reduced-motion fallback.

| ID | Trigger | Element / property | From to | Duration | Delay | Easing | Scroll behaviour | Library + free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|
| M1 | load or scroll into view (capture pass) | `.element` (WebAnimation `web-animation`, 19 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 800ms | 0ms | linear(0 0%, 0.0049 1.2658227848101267%, 0.0188 2.5316455696202533%, 0.0403 3.79746835443038%, 0.0684 5.063291139240507%, 0.102 6.329113924050633%, 0.1401 7.594936708860759%, 0.1817 8.860759493670885%, 0.2261 10.126582278481012%, 0.2724 11.392405063291138%, 0.32 12.658227848101264%, 0.3682 13.92405063291139%, 0.4166 15.189873417721516%, 0.4646 16.455696202531644%, 0.5118 17.72151898734177%, 0.5579 18.987341772151897%, 0.6025 20.253164556962023%, 0.6454 21.51898734177215%, 0.6865 22.784810126582276%, 0.7255 24.050632911392402%, 0.7623 25.316455696202528%, 0.7969 26.582278481012654%, 0.8291 27.84810126582278%, 0.859 29.113924050632907%, 0.8866 30.379746835443033%, 0.9119 31.64556962025316%, 0.9349 32.91139240506329%, 0.9557 34.177215189873415%, 0.9743 35.44303797468354%, 0.9909 36.70886075949367%, 1.0055 37.974683544303794%, 1.0183 39.24050632911392%, 1.0293 40.506329113924046%, 1.0387 41.77215189873417%, 1.0466 43.0379746835443%, 1.053 44.303797468354425%, 1.0581 45.56962025316455%, 1.0621 46.83544303797468%, 1.0649 48.101265822784804%, 1.0668 49.36708860759493%, 1.0678 50.632911392405056%, 1.0681 51.89873417721518%, 1.0676 53.16455696202531%, 1.0666 54.430379746835435%, 1.065 55.69620253164556%, 1.063 56.96202531645569%, 1.0607 58.22784810126581%, 1.0581 59.49367088607594%, 1.0552 60.759493670886066%, 1.0521 62.02531645569619%, 1.049 63.29113924050632%, 1.0457 64.55696202531645%, 1.0424 65.82278481012658%, 1.0391 67.0886075949367%, 1.0359 68.35443037974683%, 1.0327 69.62025316455696%, 1.0296 70.88607594936708%, 1.0265 72.15189873417721%, 1.0236 73.41772151898734%, 1.0209 74.68354430379746%, 1.0182 75.94936708860759%, 1.0158 77.21518987341771%, 1.0134 78.48101265822784%, 1.0113 79.74683544303797%, 1.0093 81.01265822784809%, 1.0074 82.27848101265822%, 1.0057 83.54430379746834%, 1.0042 84.81012658227847%, 1.0028 86.0759493670886%, 1.0015 87.34177215189872%, 1.0004 88.60759493670885%, 0.9995 89.87341772151898%, 0.9986 91.1392405063291%, 0.9979 92.40506329113923%, 0.9973 93.67088607594935%, 0.9967 94.93670886075948%, 0.9963 96.20253164556961%, 0.996 97.46835443037973%, 0.9957 98.73417721518987%, 1 100%) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M2 | load or scroll into view (capture pass) | `.element` (CSSAnimation `grain`, 3 captured instances) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 8000ms | 0ms | linear | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M3 | load or scroll into view (capture pass) | `.element` (WebAnimation `web-animation`, 1 captured instance) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 800ms | 10ms | linear(0 0%, 0.0049 1.2658227848101267%, 0.0188 2.5316455696202533%, 0.0403 3.79746835443038%, 0.0684 5.063291139240507%, 0.102 6.329113924050633%, 0.1401 7.594936708860759%, 0.1817 8.860759493670885%, 0.2261 10.126582278481012%, 0.2724 11.392405063291138%, 0.32 12.658227848101264%, 0.3682 13.92405063291139%, 0.4166 15.189873417721516%, 0.4646 16.455696202531644%, 0.5118 17.72151898734177%, 0.5579 18.987341772151897%, 0.6025 20.253164556962023%, 0.6454 21.51898734177215%, 0.6865 22.784810126582276%, 0.7255 24.050632911392402%, 0.7623 25.316455696202528%, 0.7969 26.582278481012654%, 0.8291 27.84810126582278%, 0.859 29.113924050632907%, 0.8866 30.379746835443033%, 0.9119 31.64556962025316%, 0.9349 32.91139240506329%, 0.9557 34.177215189873415%, 0.9743 35.44303797468354%, 0.9909 36.70886075949367%, 1.0055 37.974683544303794%, 1.0183 39.24050632911392%, 1.0293 40.506329113924046%, 1.0387 41.77215189873417%, 1.0466 43.0379746835443%, 1.053 44.303797468354425%, 1.0581 45.56962025316455%, 1.0621 46.83544303797468%, 1.0649 48.101265822784804%, 1.0668 49.36708860759493%, 1.0678 50.632911392405056%, 1.0681 51.89873417721518%, 1.0676 53.16455696202531%, 1.0666 54.430379746835435%, 1.065 55.69620253164556%, 1.063 56.96202531645569%, 1.0607 58.22784810126581%, 1.0581 59.49367088607594%, 1.0552 60.759493670886066%, 1.0521 62.02531645569619%, 1.049 63.29113924050632%, 1.0457 64.55696202531645%, 1.0424 65.82278481012658%, 1.0391 67.0886075949367%, 1.0359 68.35443037974683%, 1.0327 69.62025316455696%, 1.0296 70.88607594936708%, 1.0265 72.15189873417721%, 1.0236 73.41772151898734%, 1.0209 74.68354430379746%, 1.0182 75.94936708860759%, 1.0158 77.21518987341771%, 1.0134 78.48101265822784%, 1.0113 79.74683544303797%, 1.0093 81.01265822784809%, 1.0074 82.27848101265822%, 1.0057 83.54430379746834%, 1.0042 84.81012658227847%, 1.0028 86.0759493670886%, 1.0015 87.34177215189872%, 1.0004 88.60759493670885%, 0.9995 89.87341772151898%, 0.9986 91.1392405063291%, 0.9979 92.40506329113923%, 0.9973 93.67088607594935%, 0.9967 94.93670886075948%, 0.9963 96.20253164556961%, 0.996 97.46835443037973%, 0.9957 98.73417721518987%, 1 100%) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M4 | load or scroll into view (capture pass) | `.element` (WebAnimation `web-animation`, 1 captured instance) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 800ms | 20ms | linear(0 0%, 0.0049 1.2658227848101267%, 0.0188 2.5316455696202533%, 0.0403 3.79746835443038%, 0.0684 5.063291139240507%, 0.102 6.329113924050633%, 0.1401 7.594936708860759%, 0.1817 8.860759493670885%, 0.2261 10.126582278481012%, 0.2724 11.392405063291138%, 0.32 12.658227848101264%, 0.3682 13.92405063291139%, 0.4166 15.189873417721516%, 0.4646 16.455696202531644%, 0.5118 17.72151898734177%, 0.5579 18.987341772151897%, 0.6025 20.253164556962023%, 0.6454 21.51898734177215%, 0.6865 22.784810126582276%, 0.7255 24.050632911392402%, 0.7623 25.316455696202528%, 0.7969 26.582278481012654%, 0.8291 27.84810126582278%, 0.859 29.113924050632907%, 0.8866 30.379746835443033%, 0.9119 31.64556962025316%, 0.9349 32.91139240506329%, 0.9557 34.177215189873415%, 0.9743 35.44303797468354%, 0.9909 36.70886075949367%, 1.0055 37.974683544303794%, 1.0183 39.24050632911392%, 1.0293 40.506329113924046%, 1.0387 41.77215189873417%, 1.0466 43.0379746835443%, 1.053 44.303797468354425%, 1.0581 45.56962025316455%, 1.0621 46.83544303797468%, 1.0649 48.101265822784804%, 1.0668 49.36708860759493%, 1.0678 50.632911392405056%, 1.0681 51.89873417721518%, 1.0676 53.16455696202531%, 1.0666 54.430379746835435%, 1.065 55.69620253164556%, 1.063 56.96202531645569%, 1.0607 58.22784810126581%, 1.0581 59.49367088607594%, 1.0552 60.759493670886066%, 1.0521 62.02531645569619%, 1.049 63.29113924050632%, 1.0457 64.55696202531645%, 1.0424 65.82278481012658%, 1.0391 67.0886075949367%, 1.0359 68.35443037974683%, 1.0327 69.62025316455696%, 1.0296 70.88607594936708%, 1.0265 72.15189873417721%, 1.0236 73.41772151898734%, 1.0209 74.68354430379746%, 1.0182 75.94936708860759%, 1.0158 77.21518987341771%, 1.0134 78.48101265822784%, 1.0113 79.74683544303797%, 1.0093 81.01265822784809%, 1.0074 82.27848101265822%, 1.0057 83.54430379746834%, 1.0042 84.81012658227847%, 1.0028 86.0759493670886%, 1.0015 87.34177215189872%, 1.0004 88.60759493670885%, 0.9995 89.87341772151898%, 0.9986 91.1392405063291%, 0.9979 92.40506329113923%, 0.9973 93.67088607594935%, 0.9967 94.93670886075948%, 0.9963 96.20253164556961%, 0.996 97.46835443037973%, 0.9957 98.73417721518987%, 1 100%) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |
| M5 | load or scroll into view (capture pass) | `.element` (WebAnimation `web-animation`, 1 captured instance) | opacity 0 to 1 and/or transform from its offset start to resting position, exactly as keyframed | 0ms | 0ms | linear(0 0%, 1 100%) | fires once when its trigger is reached; scrolling back does not replay unless the element leaves and re-enters | CSS/WAAPI native; free alternative: Motion One `animate()` | under `prefers-reduced-motion: reduce`, jump straight to the resting state with 0ms duration |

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
2. Palette and type match section 1, including the 32px desktop and 36px phone headline sizes.
3. Every motion row in section 6 runs with its stated duration, delay and easing, and the reduced-motion fallbacks all hold.
4. No real brand, person, price figure or contact detail appears anywhere; prices are words only.
5. At 390px wide there is no horizontal scrolling, tap targets are at least 44px, and the menu sheet opens, traps focus and closes with Escape.
6. With JavaScript disabled the page is fully readable and every link still works.
