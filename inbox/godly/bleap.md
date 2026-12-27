---
title: "Northloop Money — Beyond Ordinary Money"
sourceUrl: https://www.bleap.finance/
siteType: Finance
author: tole
tags: [fintech, dark-mode, hero-video, marquee, faq-accordion]
---

# Northloop Money — Beyond Ordinary Money

## Role

You are a front-end developer rebuilding a single-page marketing homepage for a fictional digital-money app as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, near-black palette, and motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, video, testimonial, partner mark, or legal text from the reference; every name, person, figure, rating, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, dark, confident homepage for "Northloop Money", a fictional app that lets people hold, spend, send, save, and trade digital balances from one account. The page opens with a full-viewport hero: a huge centred two-word statement whose second word cycles through alternatives letter by letter, four small tilted video cards scattered around the type that straighten and grow on hover, a faint square grid behind everything, a white pill call to action, and a quiet "featured in" logo row at the foot of the screen. Scrolling first fades and blurs the hero away, then hands over to a full-screen muted looping video. Below that, the page becomes a calm product tour: a large split section with a card visual, a bento grid of four tall and short feature cards, a manifesto section, a community section with two counter-scrolling testimonial marquees, a partner-logo wall with two switchable groups, a download panel glowing with a blurred blue gradient disc, a long FAQ accordion, and a plain multi-column footer. Almost everything is black, white, and charcoal; colour appears only in placeholder media, pastel avatar initials, and the one blue glow.

## Rules

- Fictional content only. The product is "Northloop Money", people, publications, partners, ratings, percentages, and account claims are invented, and every outbound link uses an `.example` host (for example `https://northloop.example/card/`). Never reproduce a real company, card network, publication, person, licence, or place name, and never state a real fee, rate, or regulatory status.
- No cookie, consent, privacy, or tracking banner of any kind. Do not build one, do not reserve space for one, and do not mention one in the UI. A plain "Cookie settings" text link in the footer legal row is the only permitted trace, and it is inert.
- No external fonts, icon fonts, analytics, maps, chat widgets, or third-party scripts. Use system font stacks matching the character in §1, inline SVG for the wordmark, icons, stars, and placeholder logos, and CSS-generated or locally drawn placeholder artwork for every image and video poster.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: show the hero in its final state immediately, stop the cycling word on its first value, pause both testimonial marquees and the partner scroll, and do not autoplay the hero or main video.
- The page must remain readable with JavaScript disabled: hero statement visible with a static second word, all sections in normal flow, FAQ answers reachable (open by default without script), footer complete. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, descriptive `alt` text on placeholder artwork, visible keyboard focus states, and buttons (not clickable divs) for the FAQ, tabs, and menu are required.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference is overwhelmingly monochrome. Use only these measured values for chrome, text, borders, and the single glow; placeholder media and pastel avatar initials may contain their own soft colours because they are imagery, not interface colour. Muted text and hairlines are white at reduced opacity (roughly 40%, 60%, and 10% respectively), never a separate grey hex.

| Token | Value | Measured role |
|---|---|---|
| Ground | `#000000` | Page ground for every section, header backdrop, footer; text on white buttons |
| Ink white | `#ffffff` | Headings, primary text, primary button ground, hero grid lines at low opacity, logo marks |
| Charcoal | `#1a1a1a` | Navigation pill ground, testimonial card ground, avatar disc ground, secondary surfaces |
| Mid grey | `#666666` | Inactive partner-group tab labels before hover/selection |
| Glow blue | `#2478f4` | Middle stop of the blurred gradient disc behind the download panel |
| Deep navy | `#050730` | Final stop of that gradient disc, sinking into the black ground |
| Pale mist | `#f4f5f0` | First stop of that gradient disc, its lightest edge |

Feature cards sit on a very subtle vertical charcoal gradient (slightly lighter at the top, near-black at the bottom) built from the charcoal and ground tokens. No accent colour, success green, or validation colour appears in the chrome; focus is a 2px white outline offset 2px.

### Type character

Three voices are used, distinguished by character rather than by name. Substitute system stacks that preserve each character; do not load webfonts.

1. **Display voice** — a clean neo-grotesque sans with even stroke weight, tall x-height, tight apertures, and slightly condensed proportions, used at regular weight (400) for almost everything: hero statement, section titles, card titles, body copy, navigation, buttons, and footer. It should feel like neutral Swiss signage, never bold and never uppercase except for small tracked labels. Fallback stack: `"Helvetica Neue", Helvetica, Arial, sans-serif`. Headings carry tight letter-spacing (about −0.02em at large sizes); small labels carry wide tracking (0.2em) in uppercase; buttons and nav carry a slight 0.03em.
2. **Accent serif voice** — a light, high-contrast italic serif with delicate bracketed serifs, used only for single emphasised words inside large headings, at the same size as the surrounding sans with 0.03em tracking. Fallback stack: `Georgia, "Times New Roman", serif`, always italic, always regular weight.
3. **Utility voice** — a neutral humanist sans used only inside small functional matter such as avatar initials (12px, medium weight) and rating badges. Fallback stack: `"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif`.

### Type scale (measured steps)

- Hero statement: 40px at line-height 80% on small screens, 80px from 768px up. Weight 400, centred, words laid out as a wrapping flex row with a 0.2em gap.
- Hero description: 16px/120% centred in a 226px measure on mobile; 20px, left-aligned, from 768px.
- Section titles: 40px/90% rising to 48px (manifesto, community, partners, download) and 64px/90% for the split-section title, whose italic serif word matches at 40px then 64px. FAQ title 40px/100% rising to 64px/110%, centred.
- Feature-card titles: 32px/100% rising to 40px; card descriptions 20px/130% on mobile settling to 18px on desktop, muted white, fixed measures around 230–270px.
- Body and manifesto copy: 20px/130%, muted white, measures around 342px on mobile and 409px on desktop.
- Navigation and buttons: 16px with 0.03em tracking; small primary button 14px. Partner tabs 14px rising to 17px, uppercase, 0.2em tracking. "Featured in" label small, uppercase, widely tracked, muted.
- FAQ questions: 20px/120% rising to 32px/110%, near-white; answers 16–18px muted with generous paragraph spacing.
- Footer: column titles 20px rising to 24px at 70% white; links 16px rising to 20px at 40% white; legal row and copyright 14px rising to 16px at 40% white. All footer type carries −0.02em tracking and 110% line-height.

Preserve the tight percentage line-heights with the sizes; the hero and card compositions depend on them.

## §2 Header and navigation

The header is fixed to the top of the viewport, full width, very high stacking order, transparent over the hero, with a soft blurred backdrop layer behind its contents so type scrolling underneath is veiled rather than hidden. Inner padding is 20px vertical / 24px horizontal on mobile and 24px all round from 768px. The header itself transitions transform and top over 300ms ease-in-out (used when a slim announcement strip above it appears or collapses; on this homepage no announcement strip is visible, so the header simply sits at the top). On load the whole header drops in from 40px above with a fade (see §8A).

Composition is three-part: wordmark left, a centred pill navigation on desktop, and actions right. The wordmark is a simple invented geometric mark plus "Northloop" in the display voice, linking to `https://northloop.example/`. The centre navigation is a charcoal (`#1a1a1a`) pill with a 28px radius containing three tab buttons — Products, Tools, About us — each 48px tall, 12px/16px padding, 16px type at 60% white, colour transitioning over 200ms ease to full white on hover or when active. Hovering or focusing a tab opens a dropdown panel clipped inside the pill's bounds on wide screens: a two-column list of links with small icons, for example under Products: Card, Cashback, Trade, Savings, Regional account; under Tools: Compare cards, Explore assets, Blog, Events; under About us: Careers, Legal. Dropdown links are `.example` destinations, white at rest, with the standard 200ms colour transition. The exact open/close timing of the dropdown panel was not recorded as a distinct measured transition; implement it as an immediate show/hide tied to hover/focus and do not invent a slide duration.

Right side: a language selector showing "EN" with a small chevron (inert, `.example` options), and a white pill "Sign up" button — ground `#ffffff`, black text, 1000px radius, 40px tall with 8px/16px padding at 14px on mobile, growing to the standard 56px height, 16px/24px padding, 16px type on desktop. All primary buttons share this treatment: `all 150ms ease` transition, hover ground softening to white at 90% opacity, and a pressed scale of 0.95. On mobile the centre pill and language selector collapse into a hamburger that opens a full-screen drawer: accordion groups mirroring Products / Tools / About us with chevron buttons rotating over 200ms ease-in-out, sub-items indented, and a footer area in the drawer with the sign-up button. The drawer's own slide timing was not recorded; show and hide it immediately.

## §3 Hero — statement, cycling word, video cards

The hero fills the viewport height minus the header, black ground, content centred as a column. Behind the type sits a faint square grid: a 1648×1236px field of 136px cells (13 columns by 10 rows) drawn with 1px white hairlines at low opacity, centred and overflowing the section, fading in as part of the entrance. A soft radial vignette (black centre dissolving to transparent) keeps the middle calm. The grid scales in from 1.5 to 1 while its opacity is tied to the entrance progress (see §8A).

The statement is the page `h1`, two words on one centred line at desktop size: a fixed first word and a cycling second word, for example "Beyond" followed by a rotating "money / control / limits / growth / trading" sequence (invent equivalent fictional words; five values total, the first being the resting word). Each word is an inline-block; the cycling word reserves the width of its first value with a hidden spacer so the line never reflows. The cycle runs on timers: the word rests for 1800ms, exits letter by letter (each letter dropping 50px and fading, 400ms, 40ms stagger per letter, on `cubic-bezier(1, 0, 1, 1)`), the next word enters letter by letter from 50px above (500ms on `cubic-bezier(0.5, 0, 0, 1)`, per-letter delay spread across the word), then rests again; the entering phase is allotted 1500ms before the next pause. The whole title block also performs the load entrance: it starts scaled to 1.25 and shifted down 62px, settling to scale 1 and y 0 over 800ms after a 650ms delay on `cubic-bezier(0.5, 0, 0, 1)`, with its words staggering in at 150ms intervals, each word rising from scale 2, y 50, opacity 0 over 500ms on `cubic-bezier(0.2, 0.8, 0.2, 1)`.

Beneath the statement: a short centred description (for example "A smarter way to spend, send, earn and trade" — write equivalent fictional copy), then the white pill "Join now" button. The description and button enter together from y 44, opacity 0, over 550ms after a 900ms delay on `cubic-bezier(0, 0, 0, 1)`. The description appears twice in the markup (mobile and desktop placements); show exactly one per breakpoint.

Four small square video cards (152×152px on desktop, about 90px on mobile, 16px radius on desktop, 10px on mobile, overflow hidden) are absolutely positioned around the statement at the corners of the composition, each rotated to a resting tilt (roughly −51°, −35°, −38°, and −51°). Each card holds a muted looping placeholder video or animated poster with a caption beneath it — a short claim such as "Cashback on purchases" plus a "Learn more" row with a small right chevron in muted grey. Entrance: each card starts rotated 45° further than its resting tilt, scaled to 0, transparent, and animates rotate and scale over 1500ms on `cubic-bezier(0.5, 0, 0, 1)` with staggered delays of 1050ms, 1250ms, 1450ms, and 1650ms, while a parallel opacity value ramps over the same timing. On hover (pointer devices only) a card straightens to rotate 0 and scales to 1.4 over 800ms on `cubic-bezier(0.5, 0, 0, 1)`, its caption becomes fully opaque, and the other three cards dim to 30% opacity over 480ms linear; leaving restores all four. Clicking a card follows its "Learn more" destination (`.example`). On touch devices there is no hover: tapping a card first selects it (straighten, grow, others dim) and tapping it again follows the link; tapping elsewhere clears the selection.

At the foot of the hero, a "FEATURED IN" label (small, uppercase, tracked, muted) sits above a row of four invented publication wordmarks as inline SVG, evenly spaced, muted white. This block enters from y 40, opacity 0, over 800ms after a 650ms delay on `cubic-bezier(0, 0, 0, 1)`, and its opacity is multiplied by the scroll fade described next.

Scroll behaviour: as the visitor scrolls through the hero, the statement, description, button, and featured-in row fade out over the first 20% of the hero's scroll progress, the video cards fade across the full progress while blurring from 0 to 64px (ease `cubic-bezier(0.5, 0, 0, 1)`), and the cards also drift along gentle curved paths. These are scroll-linked values, not timed transitions; implement them as progress mappings with no duration. Immediately below the hero is a full-viewport black panel containing one muted, looping, inline placeholder video (poster plus CSS-animated scene if no video asset is available). When that panel is about 85% entered and the hero entrance has completed, the page briefly locks scrolling, smoothly animates the scroll position to align the video panel over 400ms on `cubic-bezier(0.33, 1, 0.68, 1)`, holds for 2000ms, then releases. As the visitor scrolls past, the video panel insets itself: its width shrinks by up to 160px on desktop (96px tablet, 48px mobile) and it gains a top offset of up to 80px (60px tablet, 40px mobile), revealing black margins — again scroll-linked, no duration. Under reduced motion or without JavaScript, skip the lock entirely and let the panel scroll normally.

## §4 Split section — the only account you need

A black section, padding 32px/24px on mobile, 48px from 768px, and from 1440px a centred 1240px-max row, 800px tall, with text left and visual right (1024px tall stacked at tablet, 720px on mobile). The text column holds the title with one italic serif word (for example "The *only* account you need" with "only" in the accent serif), a muted subtitle of two short sentences in a 260–336px measure, and a white pill button ("Get card", `.example`). The visual is a large placeholder card-and-phone composition, 380×336px on mobile, 620×552px at tablet, 564×500px at desktop, centred in its half. No entrance animation was recorded for this section; it is simply present as it scrolls into view. Do not add fade-ups here or anywhere below the hero unless §8A lists them.

## §5 Feature bento — four product cards

A centred container, padding 48px/24px, 48px from 768px, and from 1440px a 1440px-max row. Inside, two columns (stacked on mobile) with 16px gaps rising to 24px. The left column holds one tall card (736px) and the right column stacks the remaining cards (356px each) in a matching rhythm; on mobile all four stack full width. Each card is a link (`https://northloop.example/...`) with a 24px radius, 24px padding rising to 32px, overflow hidden, the subtle charcoal vertical gradient ground, a 32–40px title at the top, a muted description beneath it, and a large placeholder product visual anchored to the bottom-right, bleeding off the card edge. The four fictional cards, in order: "Send money globally" (tall; cross-border payments without the fees), "Cashback on every purchase" (save as you spend), "A smarter way to save" (earn a fictional yield on balances), and "Trade digital assets" (buy and sell thousands of tokens). Invent the percentages and counts; do not reuse real figures. Hover lifts the whole card 4px (`translateY(-4px)`) over 600ms on a spring-like `linear()` easing curve that overshoots slightly (peak about 1.043) before settling — reproduce the curve from §8A rather than substituting a generic ease. There is no shadow change and no image zoom on hover.

## §6 Manifesto — why this exists

A full-width black section, 792px tall on mobile, 880px from 768px, 800px from 1440px, side padding 24px, content vertically centred, with a 108px gradient fade at the bottom edge from transparent to black. Inside: a 40–48px title ("Why Northloop exists" — fictional), then three short paragraphs of 20px/130% muted copy in a 342–409px measure, 32px gaps, arguing in invented terms that modern money runs on permission, that balances should be owned rather than borrowed, and that the app removes the intermediary — closing with a short white sign-off line and the two-word tagline. Keep the copy generic and fictional; no real company history, founders, or regulatory claims. No timed entrance was recorded.

## §7 Community — ratings and testimonial marquees

A black section, max-width 1440px centred, padding 48px vertical on mobile and 64px from 768px. The header row (stacked on mobile; from 1440px a row with the title left and ratings right, aligned to the bottom) holds a 40–48px title with an inline cluster of overlapping circular avatars (32px, 40px from 768px, charcoal discs with pastel initial tiles) woven into the line — for example "Join a community of [avatars] thousands of users" — and two rating badges: a store name in small type beside a star row and a fictional score such as 4.8 and 4.5. Invent the store labels generically ("App store", "Play store") and the scores.

Below, two full-width testimonial rows scroll in opposite directions as seamless marquees. Each row is a flex strip of cards with 16px gaps, width fit-content, animated by keyframes translating X from 0 to −25% (top row) and from −25% to 0 (bottom row), each 65000ms linear infinite; the card set is repeated four times so the −25% loop point is invisible. Edge fade overlays (black-to-transparent gradients on both sides) soften the entry and exit. Each card is 320×206px with a 16px radius on mobile, 424×280px with a 32px radius from 768px, charcoal ground, 16–24px padding, column layout with the quote at the top and a footer row (pastel initial avatar, invented name, five small stars) at the bottom. Use five distinct fictional testimonials with invented names and initials; quotes praise ease, low fees, and rewards in generic terms with no real figures. The marquees do not pause on hover in the reference; do not add a pause, but do stop them under reduced motion.

## §8 Partners — switchable logo wall

A black section, padding 64px vertical, 128px bottom from 768px, centred column. A 32–48px centred title ("Partnered with the best" — equivalent fictional wording), then two uppercase tab labels ("Our partners" and "Angels from", 14–17px, 0.2em tracking, mid grey `#666666` at rest, white on hover or when selected, colour transitioning over 200ms ease). Below, a logo strip: groups of invented partner wordmarks (inline SVG text marks, muted white, varied widths) in a row with 96px gaps rising to 128px, repeated so the strip scrolls as a seamless linear marquee at constant speed; switching tabs swaps which group of marks is shown and the loop duration rescales with the group's width (measured loop durations ranged from about 16800ms on a narrow viewport to 61400ms for the wider desktop group, linear, infinite). Implement constant-speed scrolling rather than a fixed duration, and swap groups immediately on tab click. No real partner, investor, network, or employer names may appear — invent neutral marks such as "Harbor Ventures", "North Peak", "Loop Capital".

## §9 Download panel — blue glow

A black section with 80px top margin, 128px from 768px, overflow hidden, centred. Inside, a panel up to 1440px wide, 598px tall on mobile and 800px from 768px, holding a centred 32–48px title in a 340–586px measure ("Download the app and open your account in seconds" — equivalent fictional copy), a white pill "Get app" button beneath it, and a large blurred gradient disc behind everything: a circle 1140px across on mobile, 1520px at tablet, 1900px at desktop, rotated −128.18deg, positioned low and to the left so only its upper arc glows into the panel, filled with the vertical gradient pale mist `#f4f5f0` → glow blue `#2478f4` at about 51% → deep navy `#050730`, blurred by 150px. A wide placeholder illustration (app screens as flat shapes) anchors to the bottom of the panel, 175% wide on mobile, natural width from 768px. The disc is static; no rotation or pulse was recorded.

## §10 FAQ accordion

A centred container, padding 48px/24px, 80px/48px from 768px, 128px/80px and 1440px max from 1440px. A centred 40–64px "FAQ" title, then a list separated by white-at-10% hairlines: the list has a top border and 24–40px top padding, each item a bottom border and 24–40px bottom padding, gaps of 24px rising to 40px. Each item is a full-width button row: the question left (20–32px, near-white) and a plus icon right (about 40px) whose wrapper rotates from 0deg to −90deg when open, transitioning transform over 300ms ease-in-out. The answer region animates with the grid-rows technique: `grid-template-rows` 0fr to 1fr, opacity 0 to 1, and top padding 0 to its open value, all over 400ms ease-in-out. Answers are muted 16–18px paragraphs with occasional lists and inert `.example` links (link hover fades opacity to 0.8 over 200ms). Write twelve to fourteen fictional questions covering what a digital-balance card is, how the fictional app works, fees in invented generic terms, eligibility, custody, yield, wallet payments, and getting started. No real licence numbers, regulators, networks, countries, or fee schedules. Multiple items may be open at once unless the build chooses otherwise; the reference does not force single-open behaviour that was recorded, so do not claim it.

## §11 Footer

A black footer, padding 48px/24px/32px on mobile, 48px from 768px, 48px/80px with a 1440px max from 1440px. Top row: the wordmark and two-word tagline left, separated from the link columns by hairlines above and below. Link columns: Products (Card, Cashback, Trade, Savings, Regional account, Digital card), Tools (Compare cards, Explore assets, Blog, Events, Converter, Buy assets), About us (Careers, Legal, Ambassadors, Help, Status, Contact us), and Social Media (six invented text links to `.example` profiles). Column titles 20–24px at 70% white with 24–32px bottom margin; links 16–20px at 40% white, colour transitioning over 200ms ease to full white on hover. Bottom row: legal links (Legal agreements, Pricing disclosure, Conflict of interest policy, Risk disclosure, Privacy policy, Cookie settings) as small muted text links, and a copyright line with the fictional company name and year. No newsletter form, app badges, language switcher, or back-to-top control in the footer.

## §8A Motion Table

Evidence priority: live capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts observed during capture are excluded from this table and from the build.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Header | Opacity 0 → 1, y −40 → 0 | 800ms | 650ms | cubic-bezier(0, 0, 0, 1) | JS literal |
| 2 | Hero enters view (10% threshold) | Hero grid field | Scale 1.5 → 1, opacity ramps with entrance | 800ms | 650ms | cubic-bezier(0.5, 0, 0, 1) | JS literal |
| 3 | Hero enters view | Hero title block | Scale 1.25 → 1, y 62 → 0 | 800ms | 650ms | cubic-bezier(0.5, 0, 0, 1) | JS literal |
| 4 | Same entrance, staggered 150ms per word | Statement words | Scale 2 → 1, y 50 → 0, opacity 0 → 1 | 500ms | 150ms × index | cubic-bezier(0.2, 0.8, 0.2, 1) | JS literal |
| 5 | Hero enters view | Description + join button | y 44 → 0, opacity 0 → 1 | 550ms | 900ms | cubic-bezier(0, 0, 0, 1) | JS literal |
| 6 | Hero enters view | Featured-in block | y 40 → 0, opacity 0 → 1 | 800ms | 650ms | cubic-bezier(0, 0, 0, 1) | JS literal |
| 7 | Hero enters view, staggered | Four video cards | Rotate (resting −45°) → resting tilt, scale 0 → 1 | 1500ms | 1050 / 1250 / 1450 / 1650ms | cubic-bezier(0.5, 0, 0, 1) | JS literal |
| 8 | Same entrance | Video card opacity values | 0 → 1 (multiplied by scroll fade) | 1500ms | as row 7 | cubic-bezier(0.5, 0, 0, 1) | JS literal |
| 9 | Cycle timer, after 1800ms rest | Cycling word letters (exit) | y 0 → 50, opacity 1 → 0, 40ms stagger per letter | 400ms | 40ms × index | cubic-bezier(1, 0, 1, 1) | JS literal |
| 10 | 600ms after exit starts | Cycling word letters (enter) | y −50 → 0, opacity 0 → 1, delay spread across word | 500ms | index/(len−1) × len × 80ms | cubic-bezier(0.5, 0, 0, 1) | JS literal |
| 11 | Hover video card (pointer) | Hovered card | Rotate resting → 0deg, scale 1 → 1.4 | 800ms | 0ms | cubic-bezier(0.5, 0, 0, 1) | JS literal |
| 12 | Hover video card | Other three cards | Opacity 1 → 0.3 | 480ms | 0ms | linear | JS literal |
| 13 | Scroll through hero | Statement, description, button, featured-in | Opacity 1 → 0 across first 20% of hero progress | scroll-linked | — | linear mapping | JS literal |
| 14 | Scroll through hero | Video cards | Opacity 1 → 0 and blur 0 → 64px across full progress; gentle curved drift | scroll-linked | — | cubic-bezier(0.5, 0, 0, 1) for blur | JS literal |
| 15 | Main video panel ~85% entered, entrance complete | Page scroll | Lock, animate scroll to align panel, hold 2000ms, release | 400ms | 0ms | cubic-bezier(0.33, 1, 0.68, 1) | JS literal |
| 16 | Scroll past main video | Video panel | Width insets up to 160/96/48px, top offset up to 80/60/40px | scroll-linked | — | linear mapping | JS literal |
| 17 | Hover feature card | Card | translateY 0 → −4px | 600ms | 0ms | linear() spring curve, overshoot ≈1.043 | CSS |
| 18 | Always (loop) | Testimonial row 1 | translateX 0 → −25% | 65000ms | 0ms | linear, infinite | CSS keyframes |
| 19 | Always (loop) | Testimonial row 2 | translateX −25% → 0 | 65000ms | 0ms | linear, infinite | CSS keyframes |
| 20 | Click FAQ question | Answer region | Grid rows 0fr → 1fr, opacity 0 → 1, top padding grows | 400ms | 0ms | ease-in-out | CSS |
| 21 | Click FAQ question | Plus icon wrapper | Rotate 0deg → −90deg | 300ms | 0ms | ease-in-out | CSS |
| 22 | Hover / press primary button | Button | Ground white → white 90%; press scale 0.95 | 150ms | 0ms | ease | CSS |
| 23 | Hover nav tab, partner tab, footer link | Label | Colour muted → white | 200ms | 0ms | ease | CSS |
| 24 | Hover text link in FAQ answer | Link | Opacity 1 → 0.8 | 200ms | 0ms | ease (default) | CSS |
| 25 | Announcement strip appears/collapses | Header | Transform/top shift | 300ms | 0ms | ease-in-out | CSS |
| 26 | Tap drawer accordion chevron | Chevron | Rotate | 200ms | 0ms | ease-in-out | CSS |
| 27 | Hover nav tab | Dropdown panel | Show/hide | not recorded | not recorded | not recorded | — |
| 28 | Tap hamburger | Mobile drawer | Show/hide | not recorded | not recorded | not recorded | — |
| 29 | Always (loop) / click partner tab | Partner logo strip | Seamless translateX marquee at constant speed; tab swaps group and rescales loop | 16800–61400ms per loop (width-dependent) | 0ms | linear, infinite | CDP |
| 30 | Scroll | Sections below hero | Scroll-triggered reveal | not recorded — none exists; do not add | — | — | — |
| 31 | Load | Preloader / intro gate | None exists; hero choreography is the intro | n/a | n/a | n/a | — |

Notes: the hero entrance is gated by an intersection observer (10% threshold) and completes about 3150ms after it starts, which also arms the scroll-lock handover in row 15. The spring curve in row 17 is a sampled `linear()` easing rising through roughly 0.007, 0.029, 0.063, 0.106, 0.157, 0.281, 0.418, 0.557, 0.686, 0.797, 0.887, 0.954, 1.001, 1.029, 1.042, 1.043, then settling back through 1.036, 1.024, 1.011, 1.001, 0.994, 0.991, 0.992, 0.995 to 1. Testimonial marquees are pure CSS keyframes and run regardless of scroll position; the partner strip marquee is injected at runtime with a width-dependent duration, hence the range in row 29. Live capture confirmed the cycling-word letter timings, both testimonial loops, and the partner loop on desktop and mobile.

## Responsive

Breakpoints measured in the stylesheet are min-width 768px and 1440px for the custom layout, with a utility layer underneath using 40rem, 48rem, 64rem, 80rem, and 96rem steps that rarely affect this page's composition. Align custom work to 768px and 1440px.

- **<768px:** header wordmark + sign-up + hamburger, drawer navigation; hero statement 40px, description centred 226px, video cards about 90px at tighter offsets, featured-in row compact; split section stacked 720px tall with a 380×336px visual; feature cards stacked, tall card still 736px in proportion; manifesto 792px; testimonial cards 320×206px; partner tabs 14px; download panel 598px with the 1140px disc; FAQ questions 20px; footer columns wrap two-up then stack.
- **768–1439px:** centre pill navigation appears, header padding 24px; hero statement 80px, description 20px left-aligned, video cards 152px; split section 1024px tall, visual 620×552px; feature columns side by side; manifesto 880px; testimonial cards 424×280px; download panel 800px with the 1520px disc; FAQ title 64px, questions 32px; footer padding 48px.
- **≥1440px:** content caps at 1240px (split) and 1440px (bento, community, download, FAQ, footer) with 80px side padding; split section becomes a row 800px tall, visual 564×500px; community header becomes a row; disc grows to 1900px; black ground extends beyond the caps.
- **Touch:** video-card hover becomes tap-to-select then tap-to-follow; dropdowns become drawer accordions; marquees and cycling word keep running. **Reduced motion:** final hero state, static word, paused marquees, no autoplay, no scroll lock.

Verify at 390×844, 768×1024, 1024×768, 1440×900, and 1920×1080. Responsive behaviour between those points follows the two measured breakpoints; intermediate widths were not separately verified, so do not claim pixel fidelity there.

## What does not exist

- No cookie/consent banner, privacy notice bar, or tracking prompt — excluded deliberately; do not build one.
- No preloader, loading spinner, percentage counter, or click-through intro gate.
- No light mode, theme toggle, or inverted section; the page is black from header to footer.
- No pricing table, plan comparison, currency converter widget, or live price ticker on the homepage.
- No search box, filter bar, sort control, or pagination.
- No contact form, newsletter signup, map, chat widget, or social feed embed.
- No team grid, office photography, or press-release list; publications and partners appear only as muted wordmarks.
- No scroll-triggered fade-up reveals below the hero, parallax backgrounds, sticky sidebars, or progress indicators.
- No carousel with arrows or dots; the only looping motion is the two testimonial marquees and the cycling hero word.
- No back-to-top button, breadcrumb, or sticky bottom call-to-action bar.
- No real names, real partners, real testimonials, real ratings, real rates, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: fixed header (wordmark, pill nav with three dropdowns, language selector, sign-up, hamburger + drawer), main (hero, main video panel, split, bento, manifesto, community, partners, download, FAQ), footer.
2. Tokens: seven palette values, three font stacks, percentage line-heights, pill buttons, charcoal surfaces, white focus outline.
3. Header entrance, dropdown show/hide on hover/focus, drawer accordions with rotating chevrons.
4. Hero grid field, vignette, title entrance with word stagger, cycling word with hidden spacer and letter timers, description/button and featured-in entrances.
5. Four tilted video cards with staggered entrance, hover straighten/grow/dim, touch select-then-follow, captions with learn-more rows.
6. Scroll-linked hero fade/blur/drift, main video panel with the one-time scroll lock and align animation, inset-on-scroll panel.
7. Split, bento (600ms spring lift), manifesto sections as static compositions.
8. Community header with avatar cluster and rating badges; two counter-scrolling marquee rows, fourfold repetition, edge fades.
9. Partner tabs with immediate group swap; download panel with the blurred gradient disc; FAQ accordion with grid-rows animation and rotating plus icons.
10. Footer columns, legal row, copyright. Responsive steps at 768px and 1440px; reduced-motion overrides last.

## Verify

- Load at 1440×900: header drops in, the grid and statement settle from scale, the second hero word begins cycling letter by letter after its first rest, four tilted video cards swing in at the corners with staggered timing, and the featured-in row rests at the foot of the screen. No banner, spinner, or gate appears.
- Hover a video card: it straightens and grows to about 1.4× over roughly 800ms while the other three dim; leave and all four restore. Hover a feature card: it lifts 4px with a slight spring overshoot. Hover nav tabs, partner tabs, and footer links: labels brighten over about 200ms.
- Scroll slowly: hero type fades within the first fifth of the scroll, cards blur and drift away, the main video panel aligns itself with a brief scroll lock, then insets with black margins as you continue. Sections below simply arrive — no fade-ups.
- Watch the community section: the two testimonial rows drift in opposite directions at a constant slow pace with no visible loop jump and soft edge fades. Switch the partner tabs: the logo group changes immediately.
- Open and close FAQ items: answers expand smoothly over about 400ms while the plus icon rotates; several can stay open. Check the download panel glow is a soft blue arc, not a hard circle.
- Resize 390×844 / 768×1024 / 1024×768 / 1920×1080: drawer below 768px, pill nav above, statement 40px then 80px, cards stack then pair, content caps at 1440px with black beyond.
- Keyboard: wordmark, nav tabs and dropdown links, sign-up, hero button and cards, feature cards, partner tabs, FAQ buttons, footer links — visible white outline throughout, FAQ operable with Enter/Space.
- Disable JavaScript: statement static and readable, all sections in flow, FAQ answers reachable, footer complete. Enable reduced motion: no cycling, no marquee drift, no autoplay, no scroll lock.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example`, no real names, figures, or domains appear anywhere, and no external assets are requested.
