---
title: Driftless Nine
sourceUrl: https://ideogram.ai
siteType: Tech & SaaS
author: agot
tags: tech and saas, landing page, motion, responsive
---

# Driftless Nine — Tech & SaaS Homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page site for Driftless Nine, a fictional tech & saas brand. Reproduce the structure, typography, spacing, colour and motion defined below exactly. Every visible word must come from this prompt; invent no extra brands, people, prices or sections. All imagery is labelled placeholder media: use neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long, polished homepage in this order: a slim top navigation with a primary call to action; a tall hero with a large headline, a supporting paragraph, two actions and a wide placeholder media panel; a proof strip with three short fictional statistics; a feature or offering grid; a showcase section with fictional case or product cards; a process or story section with numbered steps; a testimonial or quote band with fictional names; a frequently-asked-questions accordion with five questions; a closing call-to-action panel; and a large footer. The reference homepage measured 1 top-level heading(s), 13 second-level headings, 16 third-level headings, 12 section elements, 62 images, 276 links and 23 buttons in its served markup, so keep the page comparably rich rather than reducing it to a hero plus footer. Video in served markup: yes — include one muted, looping, plays-inline placeholder video panel with a poster caption and a pause control.

## Rules

- Use only the fictional names, copy and numbers in this prompt. Do not add real company names, real people, real testimonials or real contact details.
- Prices, if a card needs one, are written in words only, for example "forty-nine credits per month". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@driftlessnine.example, and it must never end a sentence; always follow it with more words, for example "write to that address for a reply within two working days" written out in full on the page.
- Media is labelled placeholders only: a flat panel in #15101f or #272038 with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #272038 with a 2px offset on light ground, 2px solid #ebebec on dark ground.
- Respect reduced motion everywhere as specified in the motion section: entrance animation is removed, elements appear in their end state, and hover transitions become instant.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.
- Keyboard: the accordion, menus and any slider must work with Tab, Enter, Space and arrow keys where a slider is present, with aria-expanded and aria-controls kept truthful.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet (most frequent hex values first): #ebebec ×17, #272038 ×15, #15101f ×6, #a881f6 ×3, #f1f1f2 ×2, #87878e ×2, #3b82f6 ×2, #dbeafe ×2, #2b5581 ×2, #bd9fff ×2, #f7f4fc ×2, #f8f8f8 ×2, #c8bdf5 ×1, #18426a ×1. Assign them as follows and do not introduce other hues: page ground #ebebec; primary text and dark panels #272038; secondary panels and placeholder media #15101f; hairlines and card borders #a881f6; muted text #f1f1f2; the single accent, used sparingly for the primary button, active states, statistic highlights and focus on dark, #87878e. If the ground and text assignment above would fail contrast in your build, swap only those two roles and keep every other assignment; never invent a new colour.

Type, measured font families in the reference stylesheet: Geist Variable ×48, Geist Mono Variable ×2, Geist Mono ×2, Exposure ×2, ui-sans-serif ×1, ui-monospace ×1. Use "Geist Variable" for display headings with a generic sans-serif fallback, and "Geist Mono Variable" for body text, again with a generic fallback; do not load a commercial font file. Scale: hero headline 64px on desktop, 44px at 900px viewport width, 34px at 390px, line-height 1.02, letter-spacing -0.02em, weight 650. Section headings 40px desktop and 28px mobile, line-height 1.1. Body text 17px, line-height 1.6. Small labels 12px, uppercase, letter-spacing 0.14em. Buttons 15px, weight 600. Captions 13px. Mobile check from capture: viewport 390px wide, top-level heading rendered at not measured, horizontal overflow absent — keep it that way at every width.

## §2 Layout and sections

Page shell: maximum content width 1280px, side padding 32px desktop and 20px mobile, section vertical padding 112px desktop and 64px mobile. Navigation: fixed or sticky slim bar, 72px tall, logo wordmark "Driftless Nine" at left in 18px weight 700, four text links (Work, Services, About, Contact — rename the middle two to fit tech & saas if needed, keeping four links), and one pill primary button at right labelled "Start a project" or the closest fictional equivalent for this category. On mobile the links collapse behind a menu button that opens a full-width panel under the bar; the panel opens with the menu motion in §8 and closes on Escape, returning focus to the menu button.

Hero: two-part composition, headline block first, then a wide placeholder media panel at 16:9 with 24px corner radius. Eyebrow label in 12px uppercase accent text. Headline is a fictional promise for Driftless Nine in at most nine words. Supporting paragraph of two sentences, maximum 62 characters per line. Primary pill button and a quiet text link with an arrow glyph. Under the actions, a row of three fictional proof points separated by hairlines, each a number in words or digits plus a short label; digits are allowed for statistics, never for prices.

Feature grid: six cards in three columns desktop, two at tablet, one at mobile; each card has a 48px square placeholder icon panel, a heading, two lines of copy and a text link. Cards have 20px radius, 28px padding, a 1px border in #a881f6 and no drop shadow at rest. Showcase: four large cards in two columns, each with a 4:3 placeholder panel, a fictional title, two tags in pill outlines and one line of outcome copy. Process: four numbered steps in a row with a hairline above each, collapsing to a stacked list on mobile. Quote band: one large fictional quote at 28px, an invented name and role, and previous/next buttons if more than one quote is shown; autoplay, if used, is 6000ms, pauses on hover and focus, and stops entirely under reduced motion. FAQ: five accordion rows, hairline separated, plus/minus indicator rotating as specified in §8, only one row open at a time. Closing panel: dark ground #272038, light text #ebebec, headline, one email field with a visible label and one accent button; submitting shows an inline fictional confirmation, never a network request. Footer: four columns (brand blurb, sitemap, fictional contact, social text links), a hairline, then a small-print row with a fictional year and "All rights reserved" wording for Driftless Nine.

## §3 Components and states

Buttons: pill radius 999px, padding 14px 26px, primary ground #87878e with text chosen for contrast, secondary transparent with a 1px border in #272038. Hover, focus-visible and active states must all be distinct: hover shifts ground or border colour, focus shows the ring from the Rules, active presses down by translateY(1px). Cards: hover raises the card by translateY(-4px) and deepens the border; the whole card is not a link — only its text link is. Inputs: 52px tall, 12px radius, 1px border #a881f6, focus border #272038 plus the focus ring, error text in a plain dark tone with an icon glyph, never colour alone. Tags: pill outline, 6px 12px padding, 12px text. Accordion rows: button full width, left-aligned, 20px vertical padding, indicator at right. Menu panel, accordion and any slider must expose correct aria state at all times, and every state change must also be visible without relying on motion.

## §4 Responsive behaviour

Breakpoints: 1100px (feature grid to two columns, showcase stays two), 820px (navigation collapses, hero headline 44px, process stacks), 560px (single column everywhere, section padding 64px, hero headline 34px, buttons full width in the closing panel only). No horizontal scrolling at 390px, 820px or 1440px. Placeholder panels keep their aspect ratios at every width. Touch targets are at least 44px tall. The sticky navigation must never cover a section heading when jumping by anchor: use scroll-margin-top of 96px on sections.

## §5 Content

Write all copy as fiction for Driftless Nine. Headline, subcopy, statistics, card titles, quotes and FAQ answers are invented for this prompt and must not describe any real organisation. Keep sentences short and concrete. Statistics may use digits (for example 120 projects, 14 years, 98 percent) because they are counts, not prices. Any price-like figure is spelled out in words with the unit "credits". Names of people are invented first-plus-last names. Places, if mentioned, are generic ("our studio", "remote-first") rather than real addresses. The footer email follows the rule in the Rules section exactly.

## §6 Accessibility

Colour contrast at least 4.5:1 for body text and 3:1 for large text, checked against the palette assignments in §1. Focus order follows visual order. The accordion and menu are operable by keyboard alone. Placeholder panels carry role="img" and an aria-label naming what the image would show. Motion never conveys information by itself: every animated reveal ends in a fully readable state, and content is present in the DOM and readable with JavaScript disabled, with animation applied only as enhancement. Reduced-motion behaviour is defined per animation in §8 and is not optional.

## §7 Implementation notes

Plain HTML, CSS and a small amount of JavaScript is enough; a framework is allowed but not required. Reveal-on-scroll uses IntersectionObserver with a 0.15 threshold, unobserving each element after it reveals. Sliders, if present, use scroll-snap plus buttons rather than a heavy carousel library. Free alternatives for every motion below are named in §8; no paid library, font or asset is required. Keep total JavaScript small, defer it, and never block first paint on animation setup. The page must render its full content if every animation is disabled.

## §8 Motion — measured evidence and exact specification

Capture evidence, stated honestly: a Chrome DevTools Protocol Animation-domain capture of the reference homepage (load, timed scroll through the page, then a mobile-viewport pass) recorded 13 genuine animation events after excluding consent-banner artefacts (attempt that succeeded: domcontentloaded+interact; total raw events including any excluded artefacts: 13). Stylesheet dissection of the fetched CSS found 28 transition/animation declarations; measured durations 160ms ×6, 200ms ×4, 180ms ×4, 150ms ×3, 800ms ×1, 24000ms ×1, 500ms ×1, 450ms ×1, 300ms ×1, 320ms ×1, 900ms ×1; measured easings ease ×17, linear ×3, cubic-bezier(.22,1,.36,1) ×2, ease-out ×1; measured delays 160ms ×11, 150ms ×1, 240ms ×1. Named keyframes in the fetched CSS: `contact-sales-wait`, `home-customer-logos-marquee`. Script-side motion literals found by grepping the fetched JavaScript chunks: durations none measured; easings none measured. Where the CDP rows and the stylesheet disagree, the CDP rows win because they are what actually rendered.

### §8.1 Captured animations (reproduce each group exactly)

- 2× trigger: page load or scroll into view; element: `.capability-card` (CSSTransition); animation name: `transform`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 180ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `ease`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 2× trigger: page load or scroll into view; element: `.home-model-launch-play-icon` (CSSTransition); animation name: `transform`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 200ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `ease`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 2× trigger: page load or scroll into view; element: `.no-class` (CSSTransition); animation name: `background-color`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 200ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `ease`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 2× trigger: page load or scroll into view; element: `.no-class` (CSSTransition); animation name: `opacity`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 150ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `ease`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 2× trigger: page load or scroll into view; element: `.no-class` (CSSTransition); animation name: `transform`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 300ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `ease`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.no-class` (CSSTransition); animation name: `transform`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 500ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `cubic-bezier(0.22, 1, 0.36, 1)`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.no-class` (CSSTransition); animation name: `transform`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 499.26228394651775ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `cubic-bezier(0.22, 1, 0.36, 1)`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.brand-shell-header` (CSSTransition); animation name: `background-color`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 180ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `ease`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.

### §8.2 Stylesheet declarations (supporting evidence)

- `transition: `
- `transition: `
- `transition: `
- `transition: opacity .8s`
- `animation: 24s linear infinite home-customer-logos-marquee`
- `transition: transform .5s cubic-bezier(.22,1,.36,1)`
- `transition: opacity .15s`
- `transition: opacity .45s`
- `transition: opacity .2s`
- `transition: transform .2s`
- `transition: background .2s`
- `transition: transform .3s`
- `transition: background-color .18s`
- `transition: opacity .18s`
- `transition: opacity .15s,visibility 0s linear .15s`
- `transition: opacity .2s`
- `transition: transform .32s cubic-bezier(.22,1,.36,1),opacity .24s`
- `transition: transform .18s`

For each declaration above: trigger is the state change its selector describes (hover, focus, open/closed class toggle, or scroll-reveal class added by IntersectionObserver); element and property are the selector's element and the transitioned property named in the declaration, defaulting to opacity and transform for reveal classes; from-to values are the resting state to the hover/open/revealed state described in §3; duration, delay and easing are exactly as written in the declaration; stagger for grouped siblings is 60ms per index unless a captured row above gives a different delay pattern, in which case the captured pattern wins; scroll behaviour is once-on-enter for reveals and none for hover states; library is native CSS transitions, free alternative is the Web Animations API with identical timing; reduced-motion fallback is an instant state change with 0ms duration.

### §8.3 Interaction motion not dependent on capture

- Navigation link hover: trigger pointer hover or keyboard focus; element nav link underline; property transform scaleX; from 0 to 1, transform-origin left; duration 240ms; delay 0ms; stagger 0ms; easing cubic-bezier(0.22,1,0.36,1); scroll behaviour none; library native CSS, free alternative Web Animations API; reduced motion: underline appears instantly.
- Primary button hover: trigger hover/focus; element button; properties background-color and transform; from resting ground to the hover ground in §3 and translateY(0) to translateY(-2px); duration 200ms; delay 0ms; stagger 0ms; easing ease-out; scroll behaviour none; library native CSS; reduced motion: colour changes instantly, no lift.
- Card hover: trigger hover/focus-within; element feature/showcase card; property transform and border-color; from translateY(0) to translateY(-4px); duration 280ms; delay 0ms; stagger 0ms; easing cubic-bezier(0.22,1,0.36,1); scroll behaviour none; library native CSS; reduced motion: border changes instantly, no movement.
- Accordion open/close: trigger click or Enter/Space on the row button; element answer panel and indicator; properties grid-template-rows (or max-height) and indicator rotation; from 0fr/rotate(0deg) to 1fr/rotate(45deg); duration 320ms; delay 0ms; stagger 0ms; easing cubic-bezier(0.4,0,0.2,1); scroll behaviour none, and the page must not jump when a row opens; library native CSS, free alternative Web Animations API height animation; reduced motion: panel toggles instantly.
- Mobile menu: trigger menu button; element menu panel; properties opacity and transform; from opacity 0, translateY(-8px) to opacity 1, translateY(0); duration 260ms; delay 0ms; stagger links 40ms per index; easing ease-out; scroll behaviour none, body scroll locks while open; library native CSS; reduced motion: panel appears instantly.
- Scroll reveal for sections not covered by a captured row: trigger IntersectionObserver at 0.15 threshold; element section heading, card or panel; properties opacity and transform; from opacity 0, translateY(24px) to opacity 1, translateY(0); duration 700ms; delay 0ms; stagger 80ms per sibling index capped at 320ms; easing cubic-bezier(0.22,1,0.36,1); scroll behaviour once on enter, never scrubbed, never replayed; library IntersectionObserver plus CSS, free alternative is the same with no library at all; reduced motion: elements are visible immediately with no transform.
- Quote slider change: trigger button, arrow key or autoplay tick; element quote track; property transform translateX; from current slide offset to next slide offset in 100 percent steps; duration 550ms; delay 0ms; stagger 0ms; easing cubic-bezier(0.4,0,0.2,1); scroll behaviour none; library scroll-snap or transform, both free; reduced motion: slide changes instantly and autoplay is off.

## §9 Acceptance checklist

- Palette and type match §1 hex-for-hex and family-for-family, with no extra hues and no commercial font.
- Every section in §2 exists in order, with the fictional copy rules of §5 obeyed and no real brand, person, price or contact detail anywhere.
- Each captured animation group in §8.1 is reproduced with its exact duration, delay and easing, and the honest captured-event count stays stated in the motion section.
- Hover, focus, accordion, menu and slider states match §3 and §8.3, are keyboard operable, and show visible focus.
- At 390px there is no horizontal overflow, touch targets are at least 44px, and the mobile heading size follows §1.
- With prefers-reduced-motion enabled, all content is visible immediately, autoplay is off, and every state change is instant.
- With JavaScript disabled, the full page content is still readable.
