---
title: Bramble Labs 39
sourceUrl: https://branch.com
siteType: Shopping & Retail
author: agot
tags: shopping, retail, homepage, motion, responsive
---
# Bramble Labs 39 — Shopping & Retail Homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page homepage for Bramble Labs 39, a fictional shopping & retail brand. Reproduce the structure, typography, spacing, colour, and motion defined below exactly. Every visible word must come from this prompt or be written in its spirit using only its fictional names; invent no extra brands, real people, real prices, or extra sections. All imagery is labelled placeholder media: neutral flat panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long, conversion-focused shopping & retail homepage. In order it contains: a slim sticky header with navigation and one primary action; a hero with a large headline, a supporting paragraph, and primary plus secondary actions; then these content sections in order — Home and auto insurance that’s simple to buy and built for savings.; What we do; Selected work; How it works; What clients say; Questions and answers; a closing call-to-action panel; and a large footer. The page should feel precise and calm: measured palette below, generous white space, hairline separators instead of heavy shadows, and motion that is mostly short entrance movement plus small hover shifts, exactly as timed in the motion section.

## Rules

- Use only the fictional names, copy, and numbers in this prompt. Do not add real company names, real people, real testimonials, or real contact details.
- Prices are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@bramblelabs.example, and it must never end a sentence; always follow it with more words, for example "write to that address for a reply within two working days" written out in full on the page.
- Media is labelled placeholders only: flat panels in the palette colours with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid in the darkest palette colour with a 2px offset on light ground, and 2px solid in the lightest palette colour on dark ground.
- Respect reduced motion everywhere as specified per animation in the motion section: entrance movement becomes instant, autoplay stops, and hover transitions become instant.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.
- Do not reproduce any third-party brand, logo, or copy. Bramble Labs 39 is fictional and is the only brand on the page.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet (most frequent colours first):

- `#ffffff` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#0b1f15` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#c93800` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#757774` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#f3f0ed` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#7a0000` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#fff` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#ffcebc` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#527059` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#dfd8d2` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.

Use the lightest measured colour as the default page ground and the darkest as body text unless a section below says otherwise; reserve the most saturated measured colour for primary actions, focus on dark ground, and small highlights only. Hairlines are 1px solid in a mid-light measured colour. Placeholder panels use a mid measured colour with a centred caption in a contrasting measured colour.

Type:

- Primary family: "Cabin", falling back to a system sans stack (Arial, Helvetica, sans-serif). Do not load a webfont from a third party; if the named face is unavailable the fallback must keep the same sizes and weights.
- No second family was measured; keep one family throughout and create hierarchy with size and weight only.
- Hero H1: clamp(40px, 6vw, 72px), line-height 1.05, weight 550, letter-spacing -0.03em. In the recorded mobile pass at 390px wide the H1 rendered at 36px; match that rendered size at 390px even if the clamp would give a different value, by adding a max-width 480px rule.
- Section H2: 36px desktop, 28px mobile, line-height 1.15, weight 500, letter-spacing -0.02em.
- Card H3: 20px, line-height 26px, weight 600. Body: 15px, line-height 24px. Small body: 13px, line-height 18px. Eyebrow labels: 12px uppercase, letter-spacing 0.08em, weight 600.
- Buttons: 14px, weight 550, no uppercase. Navigation links: 14px, weight 450.

Layout constants: content column max-width 1280px, side padding 40px desktop and 20px at 390px. Section vertical padding 96px desktop, 56px mobile. Card radius 16px, media radius 24px, pill and button radius 999px.

## §2 Header and navigation

A slim sticky header, height 72px, flat lightest ground, bottom hairline 1px, no shadow, z-index above content. Left: the wordmark "Bramble Labs 39" in 18px weight 600. Centre or right navigation links in order: Sign In, Use of Credit Disclosure, Back to Top, Our Story, Careers, Independent Agents, Become a Partner, Mortgage Payment Address. Right: one primary pill button "About", darkest ground, lightest text, padding 12px 22px, radius 999px. On hover the button ground shifts toward the accent colour and any arrow glyph moves 2px right, using the hover timing in the motion section. Navigation links have no underline at rest; on hover and focus an underline appears with a 4px offset. Below 768px the links collapse behind a "Menu" button that toggles a full-width panel listing the same links plus the primary button; the panel opens instantly unless a measured transition below covers it, closes on Escape, and returns focus to the Menu button.

## §3 Hero

Hero ground is the lightest palette colour, top padding 120px desktop and 72px mobile, bottom padding 80px. A small eyebrow line above the headline reads "Shopping & Retail" in 12px uppercase. The H1 reads: "The better way to get covered". Maximum width 820px, left aligned. Beneath it a supporting paragraph, max-width 620px, 16px, line-height 26px: "Home and auto insurance made easy! See your price and purchase within seconds with just your name and address." Rewrite that sentence only to remove anything that is not about Bramble Labs 39; keep its length and plain tone. Then an action row: primary pill button "About" and a quiet secondary link "Agents" with a 4px underline offset. Below the copy, a wide labelled placeholder panel, height 520px desktop and 300px mobile, radius 24px, caption centred: "Placeholder: Bramble Labs 39 hero artwork". If the reference hero is text-only, keep the panel but reduce its height to 360px desktop; do not add stock imagery either way. Entrance motion for the eyebrow, headline, paragraph, actions, and panel follows the first recorded animation rows in the motion section, in DOM order.

## §4 Content sections

### Section 1: Home and auto insurance that’s simple to buy and built for savings.

Open with a short lead paragraph (16px, line-height 26px, max-width 640px) that states the offer in plain words, then the content block described below. Keep one idea per screen, left-aligned, with 96px vertical padding on desktop and 56px at 390px wide.

Copy direction: "Share a few details and we will take care of the rest."

### Section 2: What we do

Present the items as a responsive grid: three columns at 1280px and above, two columns from 768px to 1279px, one column below 768px, gap 24px desktop and 16px mobile. Each card has a 16px radius, a 1px hairline border, 28px padding, and a labelled placeholder panel (aspect ratio 4:3, flat ground, centred caption naming the image) above its title.

Copy direction: "Bramble Labs 39 explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or cod"

### Section 3: Selected work

Use a two-column split: copy on the left (max-width 560px), a labelled placeholder panel on the right (min-height 420px desktop, 280px mobile, radius 24px). Stack copy above media below 900px. Any list here uses 14px rows with 12px vertical padding and hairline separators.

Copy direction: "Secure data helps fill in the details — so you don’t have to."

### Section 4: How it works

Show proof as quiet numbers and short quotes: statistic figures at 48px weight 600, labels at 13px uppercase letter-spacing 0.08em, quotes at 18px line-height 28px with a fictional first name and role. Never invent a real company, a real person, or a rating from an external platform.

Copy direction: "Bramble Labs 39 explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or cod"

### Section 5: What clients say

Close the section with one primary pill button and one quiet text link. The button ground is the darkest palette colour, text is the lightest, padding 14px 26px, radius 999px; on hover the ground shifts to the accent colour over the measured hover duration in the motion section.

Copy direction: "Lose most of the advertising. Partner with the top lending companies in the world to make insurance available when you really need it. Make buying so simple that you can do with only a few agents. Make bundling instant. Plus, give members tools and programs that reward them as the community grows."

### Section 6: Questions and answers

Keep this band visually calmer than the hero: flat ground, no gradient, no shadow except a 0 1px 0 hairline. Headings are 36px desktop / 28px mobile, weight 500, letter-spacing -0.02em; body copy is 15px, line-height 24px.

Copy direction: "Bramble Labs 39 explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or cod"

## §5 Cards and list items

Wherever a section above uses cards or list rows, use these measured item titles in order, each with fictional supporting copy written for Bramble Labs 39:

- "Simplicity is our superpower" — a card or list item with a 20px weight-600 title, two lines of 14px supporting copy written for Bramble Labs 39, and a text link "Learn more" with a 4px underline offset.
- "Why choose Bramble?" — a card or list item with a 20px weight-600 title, two lines of 14px supporting copy written for Bramble Labs 39, and a text link "Learn more" with a 4px underline offset.
- "Add the coverages you need" — a card or list item with a 20px weight-600 title, two lines of 14px supporting copy written for Bramble Labs 39, and a text link "Learn more" with a 4px underline offset.
- "If you ever need to file a claim, we got your back" — a card or list item with a 20px weight-600 title, two lines of 14px supporting copy written for Bramble Labs 39, and a text link "Learn more" with a 4px underline offset.
- "Backed by strength" — a card or list item with a 20px weight-600 title, two lines of 14px supporting copy written for Bramble Labs 39, and a text link "Learn more" with a 4px underline offset.

Card hover, where the card is a link: border colour darkens one step and the card translates up by 2px, using the measured hover duration and easing in the motion section; non-link cards do not move. Images inside cards are labelled placeholder panels with aspect ratio 4:3 and radius 12px.

## §6 Motion — measured, with CDP evidence

Evidence statement, stated honestly: a rendered capture of the reference homepage (desktop 1920 by 1000, load plus a stepped scroll to the page bottom, then a 390 by 844 mobile pass where it completed) recorded 18 genuine animation events after excluding consent-banner artefacts and loader-only artefacts. The rows below are grouped from those recorded events; durations, delays, and easings are the rendered values, not guesses. Implement every row; do not add extra entrance animations beyond them and the hover rules stated in this prompt.

1. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.MuiInputBase-input.MuiInput-input.quote-1jblg0m` (4 recorded instances, CSSAnimation, name `mui-auto-fill-cancel`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 10ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `linear` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
2. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textPrimary.MuiButton` (4 recorded instances, CSSTransition, name `color`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 250ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `cubic-bezier(0.4, 0, 0.2, 1)` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
3. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.element` (1 recorded instance, CSSTransition, name `opacity`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 200ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `cubic-bezier(0.4, 0, 0.2, 1)` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
4. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `background-color`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
5. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `padding-bottom`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
6. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `box-shadow`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
7. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `padding-left`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
8. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `padding-right`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
9. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `padding-top`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
10. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.jss5.jss6` (1 recorded instance, CSSTransition, name `z-index`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
11. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.MuiButtonBase-root.MuiButton-root.MuiButton-contained.MuiButton-containedPrimary` (1 recorded instance, CSSTransition, name `visibility`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
12. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.MuiButtonBase-root.MuiButton-root.MuiButton-contained.MuiButton-containedPrimary` (1 recorded instance, CSSTransition, name `opacity`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.

Stylesheet-measured transitions also present in the reference CSS (implement the ones that match elements in this prompt, with their exact values; ignore any that target components not in this prompt): `visibility 0.3s ease, opacity 0.3s ease`; `all 0.3s`; `all 0.3s ease`; `0.2s`; `background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms`; `fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms`; `box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms`; `background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,color 250ms cubic-bezi`; `background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,color 250ms cubic-bezi`; `background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,color 250ms cubic-bezi`.

Stylesheet-measured animation declarations: none measured in the fetched stylesheet. Keyframe names measured: `mui-auto-fill`, `mui-auto-fill-cancel`.

Measured CSS duration frequency (duration in ms, count): 250ms x24, 200ms x6, 300ms x5, 150ms x1. Measured CSS easing frequency: `cubic-bezier(0.4, 0, 0.2, 1)` x22, `ease` x3, `cubic-bezier(0.0, 0, 0.2, 1)` x3.

JavaScript-side motion literals found by grepping the page scripts (duration, ease arrays, stagger): none found in the fetched scripts; rely on the rendered rows above. Where a JS literal and a rendered row disagree, the rendered row wins.

General motion rules: trigger is page load for above-the-fold elements and first viewport entry for below-the-fold elements, observed with an IntersectionObserver at threshold 0.15; each entrance plays once. No scroll-scrubbed animation and no parallax unless a row above names a continuous linear animation, in which case it loops at its recorded duration and pauses when off-screen or when the tab is hidden. Hover transitions use the shortest measured CSS duration above (or 200ms ease if none was measured) for background-color, color, border-color, and transform. Library: native CSS and the Web Animations API are sufficient; free alternative if a library is preferred: GSAP core or Motion One. Reduced motion: add a prefers-reduced-motion reduce block — all entrance durations and delays become 0ms, continuous loops stop, autoplay stops, and hover transitions become instant, while layout and content stay identical.

## §7 Responsive behaviour

At 390px wide: side padding 20px, H1 at the mobile size stated in §1, section padding 56px vertical, grids collapse to one column, the header uses the Menu toggle, hero panel height 300px, and there must be no horizontal overflow (the recorded mobile pass showed no horizontal overflow; keep it that way). Between 768px and 1279px grids use two columns and side padding is 32px. Touch targets are at least 44px tall. Tables, if any section needs one, become stacked rows below 768px rather than scrolling sideways.

## §8 Questions, closing call to action, footer

Questions section: H2 "Frequently asked questions", accordion rows with hairline separators, question button 17px weight 500, answer 15px line-height 24px, max-width 760px. Write four questions about working with Bramble Labs 39 (cost written in words, timeline, who it is for, and how to start) with two-sentence fictional answers. Only one answer open at a time; the chevron rotates 180 degrees over the measured hover duration; answers open instantly if no height animation was measured above — do not invent a height duration.

Closing call to action: a full-width panel in the darkest palette colour, radius 24px, padding 64px desktop and 36px mobile, heading 36px in the lightest colour ("Start with Bramble Labs 39 today"), one supporting sentence, and the primary button inverted (lightest ground, darkest text). An email field may sit beside the button with a visible label; submitting shows an inline confirmation sentence and sends nothing anywhere.

Footer: darkest or lightest ground matching the closing panel choice, four link columns (Explore: Sign In, Use of Credit Disclosure, Back to Top, Our Story; Company: About, Careers, Press, Contact; Resources: Guides, Questions, Support, Status; Legal: Privacy, Terms, Accessibility), the wordmark "Bramble Labs 39", a one-line fictional tagline, and a copyright line with the current year and "Bramble Labs 39". Footer links are 14px, underline on hover only.

## §9 Acceptance checklist

- Header, hero, sections in the stated order (Home and auto insurance that’s simple to buy and built for savings.; What we do; Selected work; How it works; What clients say; Questions and answers), questions, closing panel, and footer all render with the exact fictional copy direction above and no real brand anywhere.
- Palette uses only the measured hex values in §1; type uses "Cabin" or its system fallback at the stated sizes, including the mobile H1 size stated in §1 at 390px.
- Every motion row in §6 is implemented with its exact duration, delay, stagger, and easing, plays once on load or first viewport entry, and becomes instant under reduced motion; no extra entrance animation exists.
- Hover states, focus rings (2px, 2px offset), the mobile Menu toggle with Escape handling, and the single-open accordion all work by keyboard alone.
- Prices appear only in words, the only email is the fictional example address and never ends a sentence, media is labelled placeholders only, and there is no cookie banner, pop-up, chat widget, or external image request.
- At 390px wide there is no horizontal overflow, touch targets are at least 44px, and content order matches desktop reading order.