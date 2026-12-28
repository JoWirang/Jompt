---
title: Cinder Works Works
sourceUrl: https://atlason.com/
siteType: Shopping & Retail
author: agot
tags: shopping, retail, homepage, motion, responsive
---
# Cinder Works Works — Shopping & Retail Homepage

## Role

You are a senior front-end developer and interaction designer building a faithful single-page homepage for Cinder Works Works, a fictional shopping & retail brand. Reproduce the structure, typography, spacing, colour, and motion defined below exactly. Every visible word must come from this prompt or be written in its spirit using only its fictional names; invent no extra brands, real people, real prices, or extra sections. All imagery is labelled placeholder media: neutral flat panels with a centred caption naming what the image would show, never stock photography, never a real logo, and never a photograph of a person.

## Goal

Build one long, conversion-focused shopping & retail homepage. In order it contains: a slim sticky header with navigation and one primary action; a hero with a large headline, a supporting paragraph, and primary plus secondary actions; then these content sections in order — Works; More; What we do; Selected work; How it works; What clients say; a closing call-to-action panel; and a large footer. The page should feel precise and calm: measured palette below, generous white space, hairline separators instead of heavy shadows, and motion that is mostly short entrance movement plus small hover shifts, exactly as timed in the motion section.

## Rules

- Use only the fictional names, copy, and numbers in this prompt. Do not add real company names, real people, real testimonials, or real contact details.
- Prices are written in words only, for example "forty-nine credits". Never use a currency symbol or a currency code anywhere on the page.
- The only email address allowed is hello@cinderworksworks.example, and it must never end a sentence; always follow it with more words, for example "write to that address for a reply within two working days" written out in full on the page.
- Media is labelled placeholders only: flat panels in the palette colours with a small centred caption such as "Placeholder: hero artwork". No external image requests.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, and no loading spinner as a designed feature. The page must be usable immediately.
- Every interactive element needs a visible focus ring: 2px solid in the darkest palette colour with a 2px offset on light ground, and 2px solid in the lightest palette colour on dark ground.
- Respect reduced motion everywhere as specified per animation in the motion section: entrance movement becomes instant, autoplay stops, and hover transitions become instant.
- Semantic landmarks: one header, one nav, one main, one footer, sections labelled by their headings, buttons for actions and links only for navigation.
- Do not reproduce any third-party brand, logo, or copy. Cinder Works Works is fictional and is the only brand on the page.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet (most frequent colours first):

- `#fff` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#00b2ff` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#000` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#4a5464` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#728197` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#212121` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#e3e3e3` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#b0b0b0` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#dcdfe5` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.
- `#23282f` — measured in the reference stylesheet; use it in the order listed for grounds, text, hairlines, and accents, keeping contrast at or above 4.5:1 for body text.

Use the lightest measured colour as the default page ground and the darkest as body text unless a section below says otherwise; reserve the most saturated measured colour for primary actions, focus on dark ground, and small highlights only. Hairlines are 1px solid in a mid-light measured colour. Placeholder panels use a mid measured colour with a centred caption in a contrasting measured colour.

Type:

- Primary family: "var(--font-sans)", falling back to a system sans stack (Arial, Helvetica, sans-serif). Do not load a webfont from a third party; if the named face is unavailable the fallback must keep the same sizes and weights.
- Secondary family measured on the page: "var(--font-mono)", used only where the reference uses a second voice (labels or italic accent words), same fallback rule.
- Hero H1: clamp(40px, 6vw, 72px), line-height 1.05, weight 550, letter-spacing -0.03em. The mobile pass did not complete for this capture, so set the H1 to 36px at 390px wide via a max-width 480px rule.
- Section H2: 36px desktop, 28px mobile, line-height 1.15, weight 500, letter-spacing -0.02em.
- Card H3: 20px, line-height 26px, weight 600. Body: 15px, line-height 24px. Small body: 13px, line-height 18px. Eyebrow labels: 12px uppercase, letter-spacing 0.08em, weight 600.
- Buttons: 14px, weight 550, no uppercase. Navigation links: 14px, weight 450.

Layout constants: content column max-width 1280px, side padding 40px desktop and 20px at 390px. Section vertical padding 96px desktop, 56px mobile. Card radius 16px, media radius 24px, pill and button radius 999px.

## §2 Header and navigation

A slim sticky header, height 72px, flat lightest ground, bottom hairline 1px, no shadow, z-index above content. Left: the wordmark "Cinder Works Works" in 18px weight 600. Centre or right navigation links in order: Close, Cinder, (+1) 212 966 4040, inquiry@​Cinder.​com, press@​Cinder.​com, Instagram, Linkedin, Newsletter. Right: one primary pill button "Get started", darkest ground, lightest text, padding 12px 22px, radius 999px. On hover the button ground shifts toward the accent colour and any arrow glyph moves 2px right, using the hover timing in the motion section. Navigation links have no underline at rest; on hover and focus an underline appears with a 4px offset. Below 768px the links collapse behind a "Menu" button that toggles a full-width panel listing the same links plus the primary button; the panel opens instantly unless a measured transition below covers it, closes on Escape, and returns focus to the Menu button.

## §3 Hero

Hero ground is the lightest palette colour, top padding 120px desktop and 72px mobile, bottom padding 80px. A small eyebrow line above the headline reads "Shopping & Retail" in 12px uppercase. The H1 reads: "Cinder Works Works — Shopping & Retail made clear". Maximum width 820px, left aligned. Beneath it a supporting paragraph, max-width 620px, 16px, line-height 26px: "Cinder is a New York industrial, furniture, and packaging design studio creating award winning products for global brands like IKEA, DWR, and MoMA." Rewrite that sentence only to remove anything that is not about Cinder Works Works; keep its length and plain tone. Then an action row: primary pill button "Get started" and a quiet secondary link "Learn more" with a 4px underline offset. Below the copy, a wide labelled placeholder panel, height 520px desktop and 300px mobile, radius 24px, caption centred: "Placeholder: Cinder Works Works hero artwork". If the reference hero is text-only, keep the panel but reduce its height to 360px desktop; do not add stock imagery either way. Entrance motion for the eyebrow, headline, paragraph, actions, and panel follows the first recorded animation rows in the motion section, in DOM order.

## §4 Content sections

### Section 1: Works

Open with a short lead paragraph (16px, line-height 26px, max-width 640px) that states the offer in plain words, then the content block described below. Keep one idea per screen, left-aligned, with 96px vertical padding on desktop and 56px at 390px wide.

Copy direction: "594 Broadway, Floor 2 New York City 10012 (+1) 212 966 4040"

### Section 2: More

Present the items as a responsive grid: three columns at 1280px and above, two columns from 768px to 1279px, one column below 768px, gap 24px desktop and 16px mobile. Each card has a 16px radius, a 1px hairline border, 28px padding, and a labelled placeholder panel (aspect ratio 4:3, flat ground, centred caption naming the image) above its title.

Copy direction: "Cinder Works Works explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or "

### Section 3: What we do

Use a two-column split: copy on the left (max-width 560px), a labelled placeholder panel on the right (min-height 420px desktop, 280px mobile, radius 24px). Stack copy above media below 900px. Any list here uses 14px rows with 12px vertical padding and hairline separators.

Copy direction: "Cinder Works Works explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or "

### Section 4: Selected work

Show proof as quiet numbers and short quotes: statistic figures at 48px weight 600, labels at 13px uppercase letter-spacing 0.08em, quotes at 18px line-height 28px with a fictional first name and role. Never invent a real company, a real person, or a rating from an external platform.

Copy direction: "Cinder Works Works explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or "

### Section 5: How it works

Close the section with one primary pill button and one quiet text link. The button ground is the darkest palette colour, text is the lightest, padding 14px 26px, radius 999px; on hover the ground shifts to the accent colour over the measured hover duration in the motion section.

Copy direction: "Cinder Works Works explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or "

### Section 6: What clients say

Keep this band visually calmer than the hero: flat ground, no gradient, no shadow except a 0 1px 0 hairline. Headings are 36px desktop / 28px mobile, weight 500, letter-spacing -0.02em; body copy is 15px, line-height 24px.

Copy direction: "Cinder Works Works explains this part of the shopping & retail offer in concrete terms: who it is for, what changes after using it, and what the next step is. Write two short sentences in that spirit, using only the fictional names in this prompt, and keep any price written in words such as "forty-nine credits" with no currency symbol or "

## §5 Cards and list items

Wherever a section above uses cards or list rows, use these measured item titles in order, each with fictional supporting copy written for Cinder Works Works:

- "First offering" — a card with a 20px weight-600 title, two lines of 14px supporting copy, and a "Learn more" text link.
- "Second offering" — a card with a 20px weight-600 title, two lines of 14px supporting copy, and a "Learn more" text link.
- "Third offering" — a card with a 20px weight-600 title, two lines of 14px supporting copy, and a "Learn more" text link.
- "Fourth offering" — a card with a 20px weight-600 title, two lines of 14px supporting copy, and a "Learn more" text link.

Card hover, where the card is a link: border colour darkens one step and the card translates up by 2px, using the measured hover duration and easing in the motion section; non-link cards do not move. Images inside cards are labelled placeholder panels with aspect ratio 4:3 and radius 12px.

## §6 Motion — measured, with CDP evidence

Evidence statement, stated honestly: a rendered capture of the reference homepage (desktop 1920 by 1000, load plus a stepped scroll to the page bottom, then a 390 by 844 mobile pass where it completed) recorded 8 genuine animation events after excluding consent-banner artefacts and loader-only artefacts. The rows below are grouped from those recorded events; durations, delays, and easings are the rendered values, not guesses. Implement every row; do not add extra entrance animations beyond them and the hover rules stated in this prompt.

1. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.menu-page-wrap.relative.origin-top-left.pointer-events-none` (2 recorded instances, CSSTransition, name `transform`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 500ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
2. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.element` (1 recorded instance, CSSTransition, name `opacity`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 1000ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `ease` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
3. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.absolute.inset-0.z-2.flex.the-menu.text-black.p-scroll-right` (1 recorded instance, CSSTransition, name `transform`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 1000ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `cubic-bezier(0.54, 0.15, 0.15, 1)` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
4. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.absolute.inset-0.z-2.flex.the-menu.text-black.p-scroll-right` (1 recorded instance, CSSTransition, name `translate`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 1000ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `cubic-bezier(0.54, 0.15, 0.15, 1)` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
5. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.font-disp.font-medium.m-auto.text-[23vw].lg:text-[20vw].menu-logo` (1 recorded instance, CSSTransition, name `transform`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 1000ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `cubic-bezier(0.54, 0.15, 0.15, 1)` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
6. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.font-disp.font-medium.m-auto.text-[23vw].lg:text-[20vw].menu-logo` (1 recorded instance, CSSTransition, name `translate`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 1000ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `cubic-bezier(0.54, 0.15, 0.15, 1)` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.
7. Trigger: page load / element entering the viewport during the recorded load-and-scroll pass. Element: `.circle` (1 recorded instance, CSSAnimation, name `cursor-bip`). Property: the animated property named by the keyframes, from its offset / transparent starting state to its resting state (translate to zero, opacity to one) unless the keyframe name states otherwise. Duration: 300ms. Delay: 0ms. Stagger: use the recorded delay differences between sibling instances as the stagger step; where siblings share one delay, stagger them by 60ms in DOM order. Easing: `linear` exactly. Scroll behaviour: play once when the element first enters the viewport, do not replay on scroll up, and do not scrub with scroll position. Library: native CSS transitions / Web Animations API; free alternative: GSAP core or Motion One, both free for this use. Reduced motion: under `prefers-reduced-motion: reduce`, set duration and delay to 0ms and show the resting state immediately.

Stylesheet-measured transitions also present in the reference CSS (implement the ones that match elements in this prompt, with their exact values; ignore any that target components not in this prompt): `opacity 1s,visibility 1ms 1s`; `opacity 1s`; `opacity 1s .5s,filter 1s`; `none!important`; `transform .5s`; `box-shadow .3s`; `transform .4s ease-in-out`; `all .3s`; `transform .3s`; `height .35s cubic-bezier(.4,0,.2,1),width .35s cubic-bezier(.4,0,.2,1)`.

Stylesheet-measured animation declarations: `.5s both show`; `.5s both hide`; `.5s .8s both show`; `.5s .5s both show`; `1s both hide`; `1s both collapse`; `to-top 1s var(--ease-in-bazi)both`; `to-bottom 1s var(--ease-out-bazi)both`. Keyframe names measured: `to-top`, `to-bottom`, `collapse`, `hide`, `show`, `header-hide`, `header-show`, `cursor-bip`, `plyr-progress`, `plyr-popup`, `plyr-fade-in`.

Measured CSS duration frequency (duration in ms, count): 1000ms x10, 300ms x8, 500ms x7, 200ms x6, 400ms x3, 350ms x2, 100ms x2, 1ms x1, 800ms x1. Measured CSS easing frequency: `ease-in-out` x3, `cubic-bezier(.4,0,.2,1)` x2, `ease-in` x1, `ease-out` x1, `linear` x1.

JavaScript-side motion literals found by grepping the page scripts (duration, ease arrays, stagger): none found in the fetched scripts; rely on the rendered rows above. Where a JS literal and a rendered row disagree, the rendered row wins.

General motion rules: trigger is page load for above-the-fold elements and first viewport entry for below-the-fold elements, observed with an IntersectionObserver at threshold 0.15; each entrance plays once. No scroll-scrubbed animation and no parallax unless a row above names a continuous linear animation, in which case it loops at its recorded duration and pauses when off-screen or when the tab is hidden. Hover transitions use the shortest measured CSS duration above (or 200ms ease if none was measured) for background-color, color, border-color, and transform. Library: native CSS and the Web Animations API are sufficient; free alternative if a library is preferred: GSAP core or Motion One. Reduced motion: add a prefers-reduced-motion reduce block — all entrance durations and delays become 0ms, continuous loops stop, autoplay stops, and hover transitions become instant, while layout and content stay identical.

## §7 Responsive behaviour

At 390px wide: side padding 20px, H1 at the mobile size stated in §1, section padding 56px vertical, grids collapse to one column, the header uses the Menu toggle, hero panel height 300px, and there must be no horizontal overflow (the recorded mobile pass showed no horizontal overflow; keep it that way). Between 768px and 1279px grids use two columns and side padding is 32px. Touch targets are at least 44px tall. Tables, if any section needs one, become stacked rows below 768px rather than scrolling sideways.

## §8 Questions, closing call to action, footer

Questions section: H2 "Frequently asked questions", accordion rows with hairline separators, question button 17px weight 500, answer 15px line-height 24px, max-width 760px. Write four questions about working with Cinder Works Works (cost written in words, timeline, who it is for, and how to start) with two-sentence fictional answers. Only one answer open at a time; the chevron rotates 180 degrees over the measured hover duration; answers open instantly if no height animation was measured above — do not invent a height duration.

Closing call to action: a full-width panel in the darkest palette colour, radius 24px, padding 64px desktop and 36px mobile, heading 36px in the lightest colour ("Start with Cinder Works Works today"), one supporting sentence, and the primary button inverted (lightest ground, darkest text). An email field may sit beside the button with a visible label; submitting shows an inline confirmation sentence and sends nothing anywhere.

Footer: darkest or lightest ground matching the closing panel choice, four link columns (Explore: Close, Cinder, (+1) 212 966 4040, inquiry@​Cinder.​com; Company: About, Careers, Press, Contact; Resources: Guides, Questions, Support, Status; Legal: Privacy, Terms, Accessibility), the wordmark "Cinder Works Works", a one-line fictional tagline, and a copyright line with the current year and "Cinder Works Works". Footer links are 14px, underline on hover only.

## §9 Acceptance checklist

- Header, hero, sections in the stated order (Works; More; What we do; Selected work; How it works; What clients say), questions, closing panel, and footer all render with the exact fictional copy direction above and no real brand anywhere.
- Palette uses only the measured hex values in §1; type uses "var(--font-sans)" or its system fallback at the stated sizes, including the mobile H1 size stated in §1 at 390px.
- Every motion row in §6 is implemented with its exact duration, delay, stagger, and easing, plays once on load or first viewport entry, and becomes instant under reduced motion; no extra entrance animation exists.
- Hover states, focus rings (2px, 2px offset), the mobile Menu toggle with Escape handling, and the single-open accordion all work by keyboard alone.
- Prices appear only in words, the only email is the fictional example address and never ends a sentence, media is labelled placeholders only, and there is no cookie banner, pop-up, chat widget, or external image request.
- At 390px wide there is no horizontal overflow, touch targets are at least 44px, and content order matches desktop reading order.