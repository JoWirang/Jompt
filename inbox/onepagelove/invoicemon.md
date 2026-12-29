---
title: Halcyon Co 16
sourceUrl: https://invoicemon.com
siteType: Finance
author: agot
tags: finance, landing page, motion, responsive
---

# Halcyon Co 16 — Finance Homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page site for Halcyon Co 16, a fictional finance brand. Reproduce the structure, typography, spacing, colour and motion defined below exactly. Every visible word must come from this prompt; invent no extra brands, people, prices or sections. All imagery is labelled placeholder media: use neutral panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long, polished homepage in this order: a slim top navigation with a primary call to action; a tall hero with a large headline, a supporting paragraph, two actions and a wide placeholder media panel; a proof strip with three short fictional statistics; a feature or offering grid; a showcase section with fictional case or product cards; a process or story section with numbered steps; a testimonial or quote band with fictional names; a frequently-asked-questions accordion with five questions; a closing call-to-action panel; and a large footer. The reference homepage measured 1 top-level heading(s), 0 second-level headings, 0 third-level headings, 0 section elements, 2 images, 0 links and 39 buttons in its served markup, so keep the page comparably rich rather than reducing it to a hero plus footer. Video in served markup: no — do not add an autoplaying video hero; use still placeholder panels only.

## Rules

- Use only the fictional names, copy and numbers in this prompt. Do not add real company names, real people, real testimonials or real contact details.
- Prices, if a card needs one, are written in words only, for example "forty-nine credits per month". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@halcyonco16.example, and it must never end a sentence; always follow it with more words, for example "write to that address for a reply within two working days" written out in full on the page.
- Media is labelled placeholders only: a flat panel in #1a1816 or #171717 with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid #171717 with a 2px offset on light ground, 2px solid #fafafa on dark ground.
- Respect reduced motion everywhere as specified in the motion section: entrance animation is removed, elements appear in their end state, and hover transitions become instant.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.
- Keyboard: the accordion, menus and any slider must work with Tab, Enter, Space and arrow keys where a slider is present, with aria-expanded and aria-controls kept truthful.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet (most frequent hex values first): #fafafa ×25, #171717 ×20, #1a1816 ×14, #262626 ×14, #0a0a0a ×11, #f4f4f5 ×9, #737373 ×9, #e5e5e5 ×9, #f5f5f5 ×7, #4a4640 ×6, #121110 ×6, #e4e4e7 ×5, #f7f5f0 ×5, #e8e3d9 ×5. Assign them as follows and do not introduce other hues: page ground #fafafa; primary text and dark panels #171717; secondary panels and placeholder media #1a1816; hairlines and card borders #262626; muted text #0a0a0a; the single accent, used sparingly for the primary button, active states, statistic highlights and focus on dark, #f4f4f5. If the ground and text assignment above would fail contrast in your build, swap only those two roles and keep every other assignment; never invent a new colour.

Type, measured font families in the reference stylesheet: inter ×3, ui-monospace ×3, inter Fallback ×1, ui-sans-serif ×1, Georgia ×1. Use "inter" for display headings with a generic sans-serif fallback, and "ui-monospace" for body text, again with a generic fallback; do not load a commercial font file. Scale: hero headline 64px on desktop, 44px at 900px viewport width, 34px at 390px, line-height 1.02, letter-spacing -0.02em, weight 650. Section headings 40px desktop and 28px mobile, line-height 1.1. Body text 17px, line-height 1.6. Small labels 12px, uppercase, letter-spacing 0.14em. Buttons 15px, weight 600. Captions 13px. Mobile check from capture: viewport 390px wide, top-level heading rendered at not measured, horizontal overflow absent — keep it that way at every width.

## §2 Layout and sections

Page shell: maximum content width 1280px, side padding 32px desktop and 20px mobile, section vertical padding 112px desktop and 64px mobile. Navigation: fixed or sticky slim bar, 72px tall, logo wordmark "Halcyon Co 16" at left in 18px weight 700, four text links (Work, Services, About, Contact — rename the middle two to fit finance if needed, keeping four links), and one pill primary button at right labelled "Start a project" or the closest fictional equivalent for this category. On mobile the links collapse behind a menu button that opens a full-width panel under the bar; the panel opens with the menu motion in §8 and closes on Escape, returning focus to the menu button.

Hero: two-part composition, headline block first, then a wide placeholder media panel at 16:9 with 24px corner radius. Eyebrow label in 12px uppercase accent text. Headline is a fictional promise for Halcyon Co 16 in at most nine words. Supporting paragraph of two sentences, maximum 62 characters per line. Primary pill button and a quiet text link with an arrow glyph. Under the actions, a row of three fictional proof points separated by hairlines, each a number in words or digits plus a short label; digits are allowed for statistics, never for prices.

Feature grid: six cards in three columns desktop, two at tablet, one at mobile; each card has a 48px square placeholder icon panel, a heading, two lines of copy and a text link. Cards have 20px radius, 28px padding, a 1px border in #262626 and no drop shadow at rest. Showcase: four large cards in two columns, each with a 4:3 placeholder panel, a fictional title, two tags in pill outlines and one line of outcome copy. Process: four numbered steps in a row with a hairline above each, collapsing to a stacked list on mobile. Quote band: one large fictional quote at 28px, an invented name and role, and previous/next buttons if more than one quote is shown; autoplay, if used, is 6000ms, pauses on hover and focus, and stops entirely under reduced motion. FAQ: five accordion rows, hairline separated, plus/minus indicator rotating as specified in §8, only one row open at a time. Closing panel: dark ground #171717, light text #fafafa, headline, one email field with a visible label and one accent button; submitting shows an inline fictional confirmation, never a network request. Footer: four columns (brand blurb, sitemap, fictional contact, social text links), a hairline, then a small-print row with a fictional year and "All rights reserved" wording for Halcyon Co 16.

## §3 Components and states

Buttons: pill radius 999px, padding 14px 26px, primary ground #f4f4f5 with text chosen for contrast, secondary transparent with a 1px border in #171717. Hover, focus-visible and active states must all be distinct: hover shifts ground or border colour, focus shows the ring from the Rules, active presses down by translateY(1px). Cards: hover raises the card by translateY(-4px) and deepens the border; the whole card is not a link — only its text link is. Inputs: 52px tall, 12px radius, 1px border #262626, focus border #171717 plus the focus ring, error text in a plain dark tone with an icon glyph, never colour alone. Tags: pill outline, 6px 12px padding, 12px text. Accordion rows: button full width, left-aligned, 20px vertical padding, indicator at right. Menu panel, accordion and any slider must expose correct aria state at all times, and every state change must also be visible without relying on motion.

## §4 Responsive behaviour

Breakpoints: 1100px (feature grid to two columns, showcase stays two), 820px (navigation collapses, hero headline 44px, process stacks), 560px (single column everywhere, section padding 64px, hero headline 34px, buttons full width in the closing panel only). No horizontal scrolling at 390px, 820px or 1440px. Placeholder panels keep their aspect ratios at every width. Touch targets are at least 44px tall. The sticky navigation must never cover a section heading when jumping by anchor: use scroll-margin-top of 96px on sections.

## §5 Content

Write all copy as fiction for Halcyon Co 16. Headline, subcopy, statistics, card titles, quotes and FAQ answers are invented for this prompt and must not describe any real organisation. Keep sentences short and concrete. Statistics may use digits (for example 120 projects, 14 years, 98 percent) because they are counts, not prices. Any price-like figure is spelled out in words with the unit "credits". Names of people are invented first-plus-last names. Places, if mentioned, are generic ("our studio", "remote-first") rather than real addresses. The footer email follows the rule in the Rules section exactly.

## §6 Accessibility

Colour contrast at least 4.5:1 for body text and 3:1 for large text, checked against the palette assignments in §1. Focus order follows visual order. The accordion and menu are operable by keyboard alone. Placeholder panels carry role="img" and an aria-label naming what the image would show. Motion never conveys information by itself: every animated reveal ends in a fully readable state, and content is present in the DOM and readable with JavaScript disabled, with animation applied only as enhancement. Reduced-motion behaviour is defined per animation in §8 and is not optional.

## §7 Implementation notes

Plain HTML, CSS and a small amount of JavaScript is enough; a framework is allowed but not required. Reveal-on-scroll uses IntersectionObserver with a 0.15 threshold, unobserving each element after it reveals. Sliders, if present, use scroll-snap plus buttons rather than a heavy carousel library. Free alternatives for every motion below are named in §8; no paid library, font or asset is required. Keep total JavaScript small, defer it, and never block first paint on animation setup. The page must render its full content if every animation is disabled.

## §8 Motion — measured evidence and exact specification

Capture evidence, stated honestly: a Chrome DevTools Protocol Animation-domain capture of the reference homepage (load, timed scroll through the page, then a mobile-viewport pass) recorded 9 genuine animation events after excluding consent-banner artefacts (attempt that succeeded: load; total raw events including any excluded artefacts: 9). Stylesheet dissection of the fetched CSS found 25 transition/animation declarations; measured durations 150ms ×3, 520ms ×1, 3600ms ×1, 360ms ×1, 100ms ×1, 200ms ×1; measured easings ease ×2, ease-out ×1, ease-in-out ×1, cubic-bezier(.22,1,.36,1) ×1; measured delays none measured. Named keyframes in the fetched CSS: `enter`, `exit`, `hero-app-icon-glow-pulse`, `hero-side-card-fade-in`, `one-page-love-offer-enter`. Script-side motion literals found by grepping the fetched JavaScript chunks: durations none measured; easings none measured. Where the CDP rows and the stylesheet disagree, the CDP rows win because they are what actually rendered.

### §8.1 Captured animations (reproduce each group exactly)

- 3× trigger: page load or scroll into view; element: `.flex` (CSSTransition); animation name: `width`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 150ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `cubic-bezier(0.4, 0, 0.2, 1)`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.w-[11.5rem]` (CSSAnimation); animation name: `hero-side-card-fade-in`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 520ms; delay: 420ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `linear`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.w-[11.5rem]` (CSSAnimation); animation name: `hero-side-card-fade-in`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 520ms; delay: 140ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `linear`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.w-[11.5rem]` (CSSAnimation); animation name: `hero-side-card-fade-in`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 520ms; delay: 700ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `linear`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.w-[11.5rem]` (CSSAnimation); animation name: `hero-side-card-fade-in`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 520ms; delay: 0ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `linear`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.w-[11.5rem]` (CSSAnimation); animation name: `hero-side-card-fade-in`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 520ms; delay: 560ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `linear`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.
- 1× trigger: page load or scroll into view; element: `.w-[11.5rem]` (CSSAnimation); animation name: `hero-side-card-fade-in`; property: opacity and transform as authored in its keyframes; from: the keyframe start state (typically opacity 0 and/or a translated or scaled transform) to: opacity 1 and identity transform unless the keyframe states otherwise; duration: 520ms; delay: 280ms; stagger: use the delay differences between sibling instances exactly as listed, otherwise 0ms; easing: `linear`; scroll behaviour: starts once when the element enters the viewport, does not scrub with scroll position, and does not replay on scroll-up; library: native CSS/WAAPI as captured, free alternative: the Web Animations API (`element.animate`) with the same duration, delay and easing; reduced-motion fallback: jump straight to the end state with 0ms duration and no transform.

### §8.2 Stylesheet declarations (supporting evidence)

- `transition: `
- `transition: `
- `animation: .52s ease-out forwards hero-side-card-fade-in`
- `animation: 3.6s ease-in-out infinite hero-app-icon-glow-pulse`
- `animation: .36s cubic-bezier(.22,1,.36,1) both one-page-love-offer-enter`
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `
- `transition: `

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
