---
title: Tallyfern Plain-Language Website Analytics
sourceUrl: https://www.kerny.io/
siteType: Tech & SaaS
author: tole
tags: analytics, saas, dashboard, heatmaps, motion
---

# Tallyfern Plain-Language Website Analytics

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional website-analytics product called Tallyfern. Work to award-site standard: oversized rounded cards, one confident electric blue, a near-black feature stack, playful mascot details kept on a tight leash, and product panels that behave like small live instruments rather than screenshots. Every name, metric, date, price, person, and sentence below is invented for this build; do not substitute any real company, analytics platform, publication, or copy.

## Goal

Build one long marketing homepage that opens with a fixed pill navigation and a short, very large promise, drops a looping product film into a saturated blue stage, names the three frustrations of conventional reporting, then stacks four huge dark feature cards — an analyst alert, a metrics dashboard, an A/B test result, and a click heatmap — that rise over one another as the visitor scrolls. After the stack, explain setup in three steps, reassure the visitor about read-only data access in a blue strip, introduce the product as a proactive teammate with three benefit cards, present one simple price, run a six-card question carousel, and close on a blue field with a black rounded footer card. The feeling is friendly competence: plain words, big soft geometry, and motion that is mostly words tipping up, cards sliding over cards, charts drawing themselves, and numbers counting to a verdict.

## Rules

- Fictional content only. Use the invented names and copy in this specification exactly. Contact and app links point to `https://tallyfern.example/` placeholders or to in-page anchors; the only other domain form allowed anywhere is an `.example` address.
- Media is never real photography, video, logos, or screenshots. Every image, film, dashboard, chart, storefront, and mascot area is a labelled placeholder box or a hand-drawn inline SVG/CSS diagram: flat panels, simple line charts, dot grids, and captions such as `[ Product film — placeholder ]`. Where this specification says a placeholder "plays", animate its internal diagram, pattern drift, or opacity so timing can be judged; never load external media.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind, even as decoration. The privacy section below is ordinary page content, not a banner.
- Palette discipline: the seven measured values in §1 are the entire palette. Tints are made only with opacity of those values over one another. No other hex, named colour, or gradient stop may be introduced; the one permitted gradient is a soft radial heat wash built from the yellow at low opacity.
- Motion is measured, not decorative. Use only the durations, easings, staggers, and thresholds in the §8A Motion Table, each labelled with its evidence source. Anything listed as not recorded must not be given an invented timing; leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop smooth scrolling, word reveals, card stacking transforms, chart drawing, count-ups, mascot blinking and idling, cursor-click loops, and placeholder playback; show every word, card, number, and badge at its final state immediately.
- Keyboard and touch parity: navigation, trial buttons, metric tabs, carousel controls, question cards, and footer links are real links or buttons with a visible focus ring; nothing important is hover-only, the question rail is operable by its previous/next buttons and by keyboard, and the mobile menu opens, closes, and returns focus correctly.
- One page only. Navigation items scroll to sections on this page; sign-in, trial, blog, and docs links are `.example` placeholders, not separate routes.
- Screen-reader honesty: every word-split headline also exists once as plain visually hidden text, the split copy is `aria-hidden`, decorative diagrams and mascot artwork are hidden from assistive technology, and chart values are available as real text, not only as drawn lines.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Page paper, light section background: `#fafafc`
- Ink, primary text and dark pill buttons: `#111`
- Pure white, cards on paper and text on dark/blue: `#fff`
- Electric blue, product stage, privacy strip, pricing card, closing field, accents: `#5150ff`
- Near-black blue-grey, feature stack, step cards, footer card: `#1e1f25`
- Muted slate, secondary text on light grounds: `#5b5b74`
- Signal yellow, heatmap hotspots, winner badge, small highlights only: `#ffe11c`

Type is one humanist geometric sans throughout — open apertures, a double-storey a, slightly condensed feel at display sizes, weights from regular to semibold doing all the hierarchy work; no serif, no mono except tabular figures inside dashboard panels, which use the same sans with tabular numerals. Display headings are medium weight, very tight letter-spacing (about −0.05em), line-height at or just under 1.0, and set in short stacked lines. Body copy is regular weight at a comfortable reading size with −0.02em tracking and roughly 1.4 line-height. Eyebrow labels are small, medium weight, sentence case, preceded by a tiny arrow-like mark. Buttons are medium weight, pill-shaped, never uppercase. Dashboard micro-labels are small and muted; dashboard numbers are large, medium weight, and tabular.

Layout is built on a fluid unit that scales with viewport width, so the whole composition — card widths near 1340 units, corner radii near 80 units on the largest cards, section padding near 50 units inline and 100–150 units block — grows and shrinks proportionally on desktop instead of reflowing at many breakpoints. Content is centred, sections are full-bleed colour fields, and the recurring shape is the enormous rounded rectangle: feature cards, step cards, pricing card, and footer card all share that soft, inflated geometry. Shadows are soft, wide, and low-opacity, tinted from the ink; borders are hairlines of ink or white at low opacity.

## §2 Fixed navigation

A fixed top bar, transparent over the paper hero, holding three groups: a wordmark at left (the word "Tallyfern" with a small round mascot dot, drawn as a placeholder mark, about 87×28 units), centre links — Product, Features, How it works, Pricing, FAQ, Journal, Docs — and right actions: a quiet "Sign in" text link and a dark ink pill button "Start free trial" about 156×48 units with fully rounded ends. The bar knows what it is floating over: past a small scroll offset it gains a subtle scrolled state, and while it passes over the dark feature stack or the blue closing field its links and wordmark flip to white, with the trial pill inverting to white with ink text. Link colour changes are quick ease-out fades (see §8A); the pill's background, text, border, and shadow cross-fade together. On narrow screens the centre links and sign-in collapse behind a round menu toggle at the left; opening it drops a panel with the same links stacked, the toggle icon becomes a close mark, `aria-expanded` tracks state, tapping any link closes the panel, and pressing outside it closes it too. Anchor jumps land with a fixed offset so section headings clear the bar.

## §3 Hero

The hero sits on paper, roughly 485 units tall before the blue stage begins, with generous top padding under the fixed bar. Left-aligned within the centred column, the headline reads "Make sense of your visitor data. Turn more visits into customers." with the words "visitor data" in electric blue. It is set huge — the block is about 809 units wide over three lines — and a small round mascot face is tucked inline at the start of the headline like a punctuation mark, with a tiny speech bubble that pops in after the last word. Under it, one paragraph at about 20 units: "Tallyfern watches your site, spots what is quietly costing you conversions, shows you why with click maps, and helps you test a fix. No report spelunking. No prompt guesswork." Below, a signup row: at left an integration lockup — a small rounded square placeholder mark, the words "Works with" over the bold fictional platform name "Orbit Metrics" — and beside it a large blue pill button "Start 14-day free trial", about 56 units tall, with the quiet note "No card required" under it in muted slate. Every headline word tips up into place in sequence on load (§8A); the mascot scales in part-way through the stagger and the speech bubble arrives last with a blur-and-clip pop.

## §4 Product film stage

Immediately below the hero, a full-bleed electric-blue stage, height the lesser of half the viewport width or the viewport height minus a small margin, holds one enormous rounded frame inset by a few percent on every side. Inside the frame is the product film placeholder: a pale panel labelled `[ Product film — placeholder ]` containing a simplified animated dashboard diagram — a sidebar of muted rows, a rising line chart in blue, three metric tiles whose numbers tick upward, and a soft yellow hotspot pulsing once over a button shape. The diagram loops calmly; it starts only when the stage is essentially fully in view, pauses when scrolled away or when the tab is hidden, and shows a static final frame under reduced motion. On mobile the frame keeps its inset proportions and the diagram simplifies to two tiles and the chart. Nothing else sits on the blue: no caption, no controls, no play button.

## §5 The gap — three problem cards

Back on paper, a centred section about 719 units tall. An eyebrow label with the small arrow mark reads "The gap", then a two-line heading at about 54 units, "Website analytics should not require" over the blue-accented "an analytics degree", then one muted sentence: "Your numbers already exist. Getting a straight answer still takes tangled reports, the right questions, and a handful of extra tools." Below, three white cards in a row, each with a small square illustration panel on top, a two-line title, and a short paragraph:

1. "No digging through dashboards" — "Built for founders, not analysts. Tallyfern makes sense on day one, no tutorials or prep." Its illustration is a single tangled line that draws itself into a knot.
2. "No numbers without context" — "Simple figures in plain words. You always know what they mean and whether it is good news." Its illustration is a column of small metric chips that drop in one by one from above.
3. "No switching between tools" — "Analytics, behaviour insight, experiments, and an AI teammate, all in one place." Its illustration is three small generic tool tiles that start overlapped and spread apart into a row.

Cards fade in as a staggered sequence when they enter the viewport, each illustration animating with its card (§8A). The cards are not links; hover does nothing beyond, at most, a hairline emphasis that is not recorded and should be omitted.

## §6 Feature stack — four dark cards

The centrepiece: a near-black section, several thousand units tall, white text, introduced by the eyebrow "One simple workspace" and the heading "Everything you need to understand and improve your website". Inside, four enormous cards, each about 1340×640 units with 80-unit corners, stack in a sticky pile: as the visitor scrolls, each new card rises from below the viewport and covers the previous one, which recedes slightly in scale behind it. The stacking is scroll-driven — progress tied to scroll position, not time — and each card's inner demo starts when that card reaches the centre band of the viewport. The four cards, in order:

### §6.1 Analyst alert card

Title "AI Analyst", copy: "Tallyfern monitors your website, surfaces important changes, and suggests what to do next. It spots changes, explains why they matter, and helps you move faster." The demo panel shows a chat-like alert card: a small round avatar placeholder with blinking eyes and a gentle idle bob, a lightning badge that pulses once, and the message "I spotted an issue on /checkout — drop-off reached 61% this week while traffic stayed strong." Under it, a line chart (axis labels 0–80, invented dates across two weeks) draws itself left to right; then, after a short beat, a recommendation row slides up: "Suggested next step — Review /checkout · 3.1K visits · 61% drop-off" with a blue pill "Run a test". The avatar keeps blinking and bobbing on slow loops while the card is visible.

### §6.2 Metrics dashboard card

Title "Analytics, your way", copy: "See what matters without digging through reports. Choose the metrics and pages that matter, set how often Tallyfern checks them, and see trends, sources, and top pages in one view." The demo is a white dashboard panel with four metric tabs — Visitors 912 (+8%), Sessions 463 (+8%), Pages per session 2.10 (−2%), Bounce rate 47% (+8%) — above an area chart with a hoverable point that shows a small tooltip ("Friday, 12pm — 21 visitors, 14% of peak") and an hour axis from 12am to 9pm. Four benefit rows sit beside or below it: "Important metrics in one place", "Traffic sources and top pages", "Clear period comparisons", "Simple date and website filters", each with a small line icon. Tabs are real buttons; switching a tab swaps the highlighted metric and the chart's emphasis. The panel fades and rises in when the card centres; tab-switch timing is not recorded, so keep it instant or reuse the nearest measured fade and comment it.

### §6.3 A/B testing card

Title "A/B testing", copy: "Test an idea without setting up a complicated experiment. Pick a goal, run two versions, and Tallyfern tells you when one clearly wins." The demo shows two result bars: variant A at 5.1% with a yellow "Winner" badge and "+46% lift", variant B at 3.5%. When the card centres, both bars wipe open via clip-path while the percentages count up from 0.0% with a quartic ease-out, and the winner badge pops in with a small scale-and-fade as the count completes. On mobile the two results stack with their own small headings.

### §6.4 Heatmaps card

Title "Heatmaps", copy: "See where visitors click and how far they scroll. Heatmaps reveal which elements attract attention, which sections get ignored, and where visitors stop scrolling." The demo is a miniature generic storefront placeholder — a pale page sketch with a nav row, a headline block, product tiles, and a call-to-action button, all labelled placeholder shapes with no real brand, product, or price — overlaid with seven soft radial heat hotspots in the signal yellow at low opacity, strongest over the call-to-action and the first product tile, fading down the page. A benefit row beside it carries a cursor icon: when the card is fully in view the cursor glides in, presses with a quick scale dip, and small rays burst from the click point, while the benefit copy slides in from the left. A small stat chip reads "Clicks — main button · 287 (17% of visitors)".

## §7 How it works — three steps

On paper again, eyebrow "Getting started", heading "Start understanding your website in three steps" over two lines. Three tall near-black cards in a row, each about 441×595 units with 80-unit corners, white text, a numbered badge (01, 02, 03), a visual placeholder panel in the upper half, then title and copy:

1. "Connect your metrics" — "Sign in, pick your property, and grant read-only access to your visitor data."
2. "Tallyfern starts watching" — "It continuously analyses traffic, pages, conversions, and behaviour to find changes worth your attention."
3. "Get insight before you ask" — "Problems, opportunities, and recommended next steps come to you — and you can ask follow-up questions any time."

The visual panels are simple diagrams: a plug-and-key sketch, an eye over a rising chart, and a speech bubble with a check mark. Cards reveal with the same heading-word and fade language as the rest of the page; any per-card stagger beyond the measured heading stagger is not recorded.

## §8 Privacy strip and teammate

A slim full-bleed electric-blue strip, about 156 units tall, white text in a horizontal row: the heading "Your data stays under your control", one sentence — "Tallyfern requests read-only access to the properties you select. It uses that data to build dashboards and insight, and it cannot modify your account." — and a white underlined link "Learn how we use your data" pointing to an `.example` placeholder. A faint noise texture may sit over the blue at very low opacity; it must be generated in CSS/SVG, never an external image.

Then the teammate section on paper, about 894 units tall: a large heading with the mascot face inline again, "Tallyfern is your proactive analytics teammate", one supporting sentence — "It works like an analyst on your team: watching your numbers, spotting what needs attention, and helping you decide what to do next." — and three wide white cards in a row, each about 447×317 units with 62-unit corners, a small icon, a title, and two short lines: "Keeps an eye on your data — tracks what is happening across your website"; "Spots what matters — surfaces changes, issues, and opportunities worth your attention"; "Helps you act — explains what is happening and gives you a clear next step". The mascot's eyes blink on the same slow loop as the analyst avatar.

## §8A Motion Table

Evidence hierarchy: CDP rendered events first, then measured CSS, then JS literals, then live impression. Every row is labelled. Capture was run at 1440×900 and 390×844 with stepwise scrolling, hover, and a non-anchor click pass; consent controls were never clicked and no consent artifact is replicated. Headline counts: desktop 521 started events, mobile 120 started events, all with positive duration and none attributable to consent, spinner, font-loading, or video-player internals; the desktop total is inflated by repeated hover colour transitions on navigation links, so treat counts as evidence of presence, not of importance. Scroll-driven card stacking appears in CDP as very short linear animations because its progress is bound to scroll position, not time.

| # | Motion | Trigger | Duration / timing | Easing | Source |
|---|---|---|---|---|---|
| 1 | Heading words tip up: opacity 0→1, translateY 0.55em→0, rotateX 45deg→0 | Heading enters viewport (threshold 0.01, −8% bottom margin) | 760ms per word, 55ms stagger per word, base delay 300ms | cubic-bezier(0.16, 1, 0.3, 1) in CSS; CDP reports the effect easing as linear | CDP rendered (60 word events per viewport) + measured CSS + JS literal |
| 2 | Hero mascot entrance: opacity 0→1, translateY 0.18em→0, scale 0.86→1 | Load, after the first headline words | 620ms, delay = mascot word step × 55ms after the 300ms base | cubic-bezier(0.16, 1, 0.3, 1) | Measured CSS + JS literal (not separately resolved in CDP) |
| 3 | Hero speech bubble pop: fade, rise, scale 0.92→1, clip-path opens, blur clears | Load, after last headline word | 680ms, delay = base + last-word delay + 920ms; inner fade 180ms after 120ms | cubic-bezier(0.16, 1, 0.3, 1); fade ease-out | Measured CSS |
| 4 | Smooth wheel scrolling with anchor offset −88px | Wheel / anchor click | Continuous; lerp 0.12 (0.16 on the Safari path), touch not synced | Lerp, no fixed duration | JS literal |
| 5 | Navigation link colour change; pill background/text/border/shadow cross-fade | Hover, scroll past 12px, passing over dark sections | Colour 180ms; pill 220ms; some nav surfaces 320ms | ease-out; cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered + measured CSS |
| 6 | Product film placeholder starts/pauses | Stage essentially fully in view (threshold 0.99–1); pauses off-screen or tab hidden | Playback itself: not recorded | Not recorded | JS literal |
| 7 | Problem cards fade in, staggered | Card enters (threshold 0.15, −4% bottom margin) | 650ms fade; successive cards start at least 350ms apart | ease-out | CDP rendered + measured CSS + JS literal |
| 8 | Tangled-line illustration draws (stroke-dashoffset 1000→0) | With its problem card | 1000ms | linear | CDP rendered + measured CSS |
| 9 | Metric chips drop in (translateY −105px→0) | With its problem card | 750ms each, delay = card delay + 100ms + chip order × 90ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CDP rendered + measured CSS |
| 10 | Tool tiles spread apart (translate + scale 0.94→1) | With its problem card | 1000ms, delay = card delay + 80ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered + measured CSS |
| 11 | Feature cards rise over the previous card; covered card recedes to scale 0.94 | Scroll position through the stack (centre band −35% margins activates demos) | Scroll-driven, no fixed ms; CDP shows ~42ms linear scroll-timeline animations | linear against scroll progress | CDP rendered + measured CSS + JS literal |
| 12 | Analyst issue card and recommendation rise/fade | Card centres; recommendation 900ms after issue card | Transform 520ms, opacity 240ms (recommendation delayed a further 700ms in CSS, opacity 800ms) | cubic-bezier(0.16, 1, 0.3, 1); opacity ease-out | CDP rendered + measured CSS + JS literal |
| 13 | Analyst chart line draws (stroke-dashoffset) | With analyst card | 900ms, delay 520ms | linear | CDP rendered + measured CSS |
| 14 | Lightning badge pulse (scale 1→1.2→1) | Analyst card in view | 600ms | cubic-bezier(0.16, 1, 0.3, 1) out, cubic-bezier(0.45, 0, 0.55, 1) back | CDP rendered + measured CSS |
| 15 | Mascot/avatar eye blink (opacity window at 2–3% of cycle) | Continuous while visible | 5200ms loop, first cycle delayed 1800–2600ms | linear | CDP rendered (desktop) + measured CSS |
| 16 | Analyst avatar idle bob (rise 3 units, rotate −1.5deg→1deg) | Continuous while visible | 5500ms loop, delay 2600ms | ease-in-out | CDP rendered (desktop) + measured CSS |
| 17 | Dashboard panel and metric tabs fade/rise | Card centres | Transform 420ms, opacity 280ms | cubic-bezier(0.16, 1, 0.3, 1); opacity ease-out | CDP rendered + measured CSS |
| 18 | A/B result bars wipe open (clip-path) | Card centres | 1050ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered + measured CSS |
| 19 | A/B percentages count 0.0%→final | Card centres, with the bars | 1050ms | Quartic ease-out, 1−(1−p)^4 | JS literal |
| 20 | Winner badge pop (scale + fade) | Count completes | Transform 260ms, opacity 180ms | cubic-bezier(0.16, 1, 0.3, 1); opacity ease-out | CDP rendered + measured CSS |
| 21 | Heatmap benefit copy slides in from the left | Card fully in view (threshold 1) | 450ms, delay 100ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered + measured CSS |
| 22 | Heatmap cursor glides in, presses (scale 0.88 at 60%), releases | Card fully in view | 1000ms, delay 550ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered + measured CSS |
| 23 | Click rays burst (opacity + scale 0.75→1) | After cursor press | 300ms, delay 1150ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered + measured CSS |
| 24 | Question carousel track slides by one card; wraps at both ends | Previous/next buttons | Height/transform family 520ms; exact track transition: not recorded | cubic-bezier(0.16, 1, 0.3, 1) where measured | CDP rendered (height) + JS literal (wrap logic) |
| 25 | Button hover/active colour and shadow shifts | Hover / press | 180ms colour/background/shadow; 120ms opacity where present | ease-out | CDP rendered + measured CSS |
| 26 | Mobile menu panel open/close | Toggle tap | Not recorded — reuse row 5's 220ms cross-fade and comment it | Not recorded | Live impression only |
| 27 | Metric tab switching inside the dashboard demo | Tab click | Not recorded — keep instant or reuse row 17 and comment it | Not recorded | Live impression only |

## §9 Pricing

On white, eyebrow "Pricing", heading "Clear insight. Simple pricing.", one muted sentence: "Start free, explore your website data, and pay only for the projects you need." One enormous electric-blue card, about 1340 units wide with 80-unit corners, two columns: left, the plan name "Tallyfern Pro", the price "$24" very large with "per project / month" beside it, a white pill button "Start 14-day free trial" (ink text, inverting on press), and the note "No card required"; right, the heading "Everything you need to grow" over a checklist with small check marks: "Proactive AI analytics teammate", "Website analytics and custom reports", "Heatmaps and behaviour insight", "A/B testing and conversion tracking", "Flexible project-based pricing". A faint generated texture may sit inside the blue at low opacity. There is exactly one plan; do not invent tiers, toggles, or comparison tables.

## §10 Questions carousel

On paper, heading "Questions about Tallyfern" with previous/next round arrow buttons at the right. Below, a horizontal rail of six white cards, each about 440 units wide with generous 48-unit padding, a question in medium weight, and a short answer in muted slate; the rail shows roughly three cards at desktop width and slides by one card per button press, wrapping from last to first and first to last. The six invented pairs:

1. "What is Tallyfern?" — "A plain-language analytics workspace that connects to your existing visitor data, monitors traffic and conversions, and adds an AI analyst, click and scroll heatmaps, and A/B testing."
2. "Does it replace my current analytics?" — "No. It connects with read-only access and adds explanation, heatmaps, and testing on top of the data you already collect."
3. "Can I run A/B tests with it?" — "Yes. Create two page variants, choose a conversion goal, split traffic between them, and compare the results in one place."
4. "What do the heatmaps show?" — "Where visitors click and how far they scroll, so you can see which elements get attention and where people drop off."
5. "Who is it for?" — "Website owners, founders, small teams, and marketers who want clear answers without becoming analytics experts."
6. "What can I ask the analyst?" — "Anything about traffic changes, top pages, traffic sources, conversion opportunities, or what to focus on next — answered in plain language."

Cards are not accordions; answers are always visible. The rail must not trap keyboard focus, and off-screen cards remain reachable by the buttons.

## §11 Closing and footer

A full-bleed electric-blue closing field, about 1219 units tall, white text: a huge two-line heading "Your website data should give you answers", a blue-on-white pill "Start 14-day free trial" with the note "No card required", and a small-print line stating that the fictional metrics platform named in the hero is a trademark of its fictional owner and that Tallyfern is independent and unaffiliated. Below, inside the same blue field, the footer is one enormous near-black rounded card, about 1340×411 units with 92-unit corners: the wordmark and mascot at top-left, three link columns (Product: Features, Pricing, How it works; Resources: Journal, Docs, FAQ; Company: Privacy, Terms, Contact — all `.example` placeholders or in-page anchors), a "Designed by Studio Fernway" credit line, and a bottom row with "© 2026 Tallyfern. All rights reserved." The navigation bar flips to its white-on-dark state while passing over this section.

## Responsive

Measured breakpoints: up to 480px (phone), 481–768px (small tablet), 769–1024px (tablet), above 1024px (desktop), with coarse-pointer devices up to 1366px treated like the smaller tiers for hover-dependent behaviour, and the mobile menu governed by a 600px threshold. Both capture viewports rendered completely — desktop page height about 11306px, mobile about 10636px — and the same headline motion fired in both, so the responsive behaviour below is observed, not assumed.

- Desktop (above 1024px): the fluid-unit composition as specified; three-across problem, step, and teammate cards; feature cards 1340×640 units in a sticky stack; pricing in two columns; question rail showing about three cards.
- Tablet (769–1024px, and coarse pointers to 1366px): section inline padding tightens to about 32 units; feature, step, and pricing cards narrow proportionally with 40–60-unit corners; pricing columns compress, then stack at the small end; teammate cards become horizontal rows (icon left, copy right); problem cards stack with shorter height; hover-only affordances are removed.
- Phone (up to 480px, menu at 600px): single column throughout; hero headline wraps to more lines at a smaller fluid size, signup row stacks with the trial button full width; product stage keeps its blue field and inset frame with the simplified diagram; feature cards become tall stacked panels and the sticky pile still applies but with reduced travel; A/B results stack with their own headings; step cards become wide short rows; privacy strip stacks heading, sentence, and link; pricing is one column; question cards narrow to about 320–344 units and the rail slides one at a time; footer card corners tighten to about 60 units and link columns wrap two-across.
- At every size: no horizontal scrolling, tap targets at least 44px, headings never clip their descenders during the word reveal, and the fixed bar never covers section headings after an anchor jump.

## What does not exist

- No cookie banner, consent dialog, privacy pop-up, newsletter modal, chat widget, or exit-intent overlay — anywhere, in any state.
- No real logos, brand marks, product screenshots, photography, or video files; every visual is a labelled placeholder or a drawn diagram.
- No pricing tiers, billing toggle, comparison table, or currency switcher — one plan only.
- No testimonial wall, logo cloud, customer quotes, star ratings, or press mentions.
- No accordion FAQ, search box, language switcher, theme toggle, or settings menu.
- No sign-up form fields on the page; trial and sign-in are placeholder links only.
- No second page, modal route, or drawer beyond the mobile menu panel.
- No invented motion: anything in §8A marked not recorded stays static or reuses the named measured row with a code comment.

## Build

Build a single static page (semantic HTML, one stylesheet, one script; a small framework is acceptable but not required). Structure: fixed header nav; main with hero, product stage, problem, feature stack, how-it-works, privacy strip, teammate, pricing, questions, and closing sections; footer card inside the closing field. Implement the fluid unit with a CSS custom property tied to viewport width, clamped so type stays readable at extremes. Word-split headings in script only when motion is allowed, keeping a visually hidden plain copy for assistive technology. Use IntersectionObserver with the thresholds in §8A for heading reveals, problem cards, feature-demo activation (centre band), analyst sequence, heatmap click, and film start/pause; use scroll-driven animation (CSS scroll timelines where available, with a rAF scroll-progress fallback) for the feature-card pile and recede. Count-ups run on rAF with the quartic ease-out. The question rail is a transform on a track with wrap-around index logic. Smooth scrolling must respect reduced motion and must not break keyboard scrolling, find-in-page, or anchor focus. All placeholder media are inline SVG or CSS shapes with visible labels; no external requests of any kind — no fonts, images, scripts, or analytics from a network. System font stack only, chosen to match the humanist geometric character described in §1.

## Verify

- Header, palette, and type: exactly the seven §1 values appear as hex anywhere in the build; one sans family throughout; display headings tight-tracked and medium weight.
- Navigation: fixed bar flips to white-on-dark over the feature stack and closing field, gains its scrolled state after a small offset, mobile menu opens/closes with correct `aria-expanded`, closes on link tap and outside press, and returns focus to the toggle.
- Hero: words tip up in 55ms stagger over 760ms each, mascot and speech bubble land in sequence, trial pill and integration lockup match the layout, and reduced motion shows everything settled instantly.
- Product stage: blue field and inset rounded frame at both viewports; placeholder diagram loops only while essentially fully in view and pauses off-screen, on tab hide, and under reduced motion.
- Problem cards: three cards fade in at least 350ms apart; tangle draws over 1000ms, metric chips drop over 750ms with 90ms stagger, tool tiles spread over 1000ms.
- Feature stack: four cards pile by scroll with the covered card receding to 0.94; analyst chart draws over 900ms and the recommendation follows after the 900ms beat; avatar blinks on the 5200ms loop and bobs on the 5500ms loop; A/B bars wipe and count over 1050ms with the winner badge popping after; heatmap cursor presses and rays burst on the §8A timings; dashboard tabs switch by keyboard and pointer.
- Steps, privacy, teammate, pricing: three step cards, blue read-only strip, three teammate cards, and the single blue pricing card all match copy and geometry; no extra tiers or forms appear.
- Questions: six cards, rail slides one card per press and wraps at both ends, answers always visible, keyboard reachable.
- Closing: blue field, huge heading, trial pill, small print, and black rounded footer card with three link columns and credit line; nav is white-on-dark here.
- Responsive: check 1440×900, 1024, 768, 600, and 390×844 widths — no horizontal scroll, no clipped headings, tap targets at least 44px, menu behaviour correct at and below 600px.
- Honesty: no consent UI, no external requests, no real brand or copy, every unrecorded motion either static or commented as reusing a measured row, and the page works with JavaScript disabled showing all content in its final state.
