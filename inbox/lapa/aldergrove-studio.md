---
title: Aldergrove Studio
sourceUrl: https://studio-nordost.com/
siteType: Agency
author: tole
tags: design-studio, brand-identity, scroll-reveal, testimonial-carousel, giant-wordmark
---

# Aldergrove Studio

## Role

You are a front-end developer building a one-page website for Aldergrove Studio, a fictional three-partner design studio that helps ambitious young companies make a lasting first impression. The page is a single long scroll that alternates pale and near-black bands: a fixed pill-button header with a contact popover, a huge grotesk headline above a showreel panel that grows toward full-bleed as the visitor scrolls, three statistic cards that invert to dark and reveal their supporting copy on hover, a dark statement band listing five services, three tall project cards, an auto-advancing testimonial carousel with eight invented endorsements, three commitment cards using the same hover-reveal treatment, a five-line capabilities list whose lines light up one at a time as they cross the middle of the viewport, a centred discovery-call card, and a dark footer with a live clock, mono link groups, and a giant wordmark that rises and fades in as the page ends. Every person, company, project, statistic, quote, address, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no blog, no pricing table, no team grid, no newsletter block, no contact form, no second page, and no banner of any kind.

## Goal

The page should feel like a quiet gallery wall crossed with a well-set annual report: near-black ink on white and pale grey, then white type on near-black, with one small green accent reserved for availability dots and focus rings. Type does almost all the work — a tight, medium-weight grotesk at very large sizes for headlines, a slightly narrower grotesk for card titles and figures, a text grotesk for body copy, and an uppercase monospace for eyebrows, tags, the clock, and footer links. Corners are nearly square: a 2px radius on controls and icon chips, 4px on media, 8px on cards, and fully round only on the carousel progress pill and the 8px status dots. Motion is restrained and measured: scroll reveals rise 12px while fading in over 900ms, benefit cards answer hover over 450ms and project media over 600ms, buttons tint over 240ms, the testimonial carousel advances every 7000ms with a filling progress segment, a small cursor label trails the pointer with a spring lag on fine-pointer devices, and the hero reel, capabilities spotlight, and footer wordmark are scrubbed directly by scroll position. Where a behaviour was not recorded, the element simply rests in its final readable state. All imagery and footage are labelled placeholder panels; nothing external is loaded and no audio plays.

## Rules

- Build one self-contained page. Load no external fonts, images, video, scripts, or stylesheets; use local system font stacks that approximate a medium grotesk and a monospace, and draw every visual as a labelled placeholder panel, an inline SVG shape, or a CSS gradient in the palette below.
- Use only the seven measured hex values listed in §1, plus plain white described in words. Do not invent additional hex colours; tints are made by mixing those values with transparency.
- Every name, company, project, statistic, and quote is fictional and given verbatim in this specification. Do not substitute real brands, real people, real studies, or real places, and do not link out to any real website. The only address used is `hello@aldergrove.example`; social and legal links are inert in-page anchors.
- Never build a cookie banner, consent bar, privacy-preferences dialog, or any similar overlay, even as decoration. The contact popover is the only overlay on the page.
- Motion timings come first from rendered capture at desktop and mobile sizes, then from measured stylesheet values, then from script literals. Anything not observed or measured is marked not recorded in §8A and must stay still or change state plainly; do not invent durations or easings.
- Respect `prefers-reduced-motion: reduce`: reveals, scrubbed growth, the carousel auto-advance, the cursor label, smooth scrolling, and the pulsing dot all stop, and every element rests fully visible in its final state.
- Keep the page fully readable with JavaScript disabled: no content may depend on a reveal, a carousel state, or a scroll scrub to become visible.
- Placeholder media panels carry a short centred label in the mono style, such as `SHOWREEL PLACEHOLDER — 16:9`, and never imitate a real photograph, logo, or product screenshot.
- Interactive elements are real links and buttons with visible focus rings in the green accent, correct `aria-selected` state on carousel dots, and a labelled dialog role on the contact popover.

# Replica Specification

## §1 Palette and type

Measured palette, seven hex values maximum:

- Ink black `#090909` — primary text on light bands, dark band ground, black icon chips, theme colour.
- Soft black `#1a191b` — dark card ground, dark button ground, tag ground on dark bands.
- Mid grey `#676767` — secondary text on light bands.
- Pale grey `#b7b7b7` — secondary text on dark bands, dimmed capabilities lines.
- Light grey `#e7e7e7` — light card and tag ground, media placeholder ground on light bands.
- Mist grey `#f5f5f5` — softest light ground, text on dark buttons.
- Signal green `#24d854` — 8px availability dot, focus outlines. Nothing else is green.
- White is used for the light page ground, primary text on dark bands, and the white button variant; it is described in words here and needs no hex token in the build.

Light bands: white ground, ink-black primary text, mid-grey secondary text, light-grey card ground, mist-grey soft ground. Dark bands invert exactly: ink-black ground, white primary text, pale-grey secondary text, soft-black card ground. Adjacent bands of the same mode share one continuous ground with no divider rule and no doubled vertical padding between them.

Type system, all weight 500, no bold anywhere:

- Display grotesk for the hero headline only: fluid size `clamp(2.625rem, 1.2738rem + 5.765vw, 7.5rem)`, line-height 0.92, maximum measure about 19 characters, balanced wrapping.
- Heading grotesk for section headlines, card titles, project names, statistic figures, and the capabilities list. Section headlines `clamp(2rem, 1.5843rem + 1.774vw, 3.5rem)` at line-height 1. Statistic figures `clamp(2rem, 1.5843rem + 1.774vw, 3.5rem)` with tabular numerals and −0.03em tracking. Card titles and project names `clamp(1.5rem, 1.4307rem + 0.296vw, 1.75rem)` at line-height 1.15. Capabilities lines `clamp(2.25rem, 1.4878rem + 3.252vw, 5rem)` at line-height 1.05.
- Text grotesk for body copy, button labels, and tags: body 1rem at line-height 1.25, small text 0.875rem at line-height 1.35, tags 0.75rem.
- Monospace, uppercase, −0.01em tracking, 0.75rem, line-height 1.05 for eyebrows, the footer clock, footer links, and mono tags. The clock uses tabular numerals so its width never jumps.

Layout tokens: content column maximum 1728px, centred, with fluid side gutters `clamp(1.25rem, 0.4878rem + 3.252vw, 4rem)`; section vertical padding `clamp(6rem, 4.337rem + 7.095vw, 12rem)`, removed at the top of a section that follows a same-mode section; grid gap 0.5rem between cards; card padding 2rem; control height 2.625rem; icon chip 1.5rem square. Radii: 0.125rem controls and chips, 0.25rem media, 0.5rem cards, 999px only on the carousel dot pill, 50% only on the status dot.

## §2 Header and contact popover

A fixed header spans the top of the viewport, transparent, pointer-events disabled except on its three interactive groups so page content beneath its empty areas stays clickable. Inside the content column, a flex row holds: at the left, the wordmark `ALDERGROVE` set in the display grotesk at about 20px height inside a small chip; centred, a navigation pair of grey pill buttons labelled `Work` and `Studio`; at the right, a dark pill button labelled `Contact`. Pill buttons are 2.625rem tall with 1rem inline padding, 2px radius despite the pill name, a background layer that tints 5% toward the opposite tone on hover over 240ms, and a 1rem text-grotesk label. `Work` and `Studio` are inert in-page anchors to the work section and the statement section. A skip-to-content link precedes the header and appears on focus.

Because the header floats over alternating light and dark bands, a duplicate wordmark is fixed at the same coordinates with `mix-blend-mode: difference` in white, so the mark inverts legibly over either ground; the original chip fades out while the blended copy is active. On viewports up to 1023.98px wide the header retracts: scrolling down more than 120px from the last direction change slides it up out of view over 420ms, scrolling back up more than 40px returns it, and it never retracts within the first 120px of the page. On wider viewports it never retracts.

Activating `Contact` opens a popover panel, 24rem wide at most, anchored below the header at the right gutter, with an 8px radius, a mist-grey ground blurred over the page behind it, a soft shadow, and 2rem padding. It contains the title `Let’s talk` in the heading grotesk, one sentence — `Have a project in mind, or just a question? Pick a time for a call, or write to us directly.` — in mid grey, then two stacked full-width buttons: a dark button `Book Free Discovery Call` carrying the green 8px dot before its label, and a white button showing `hello@aldergrove.example`. The panel fades and settles from a −0.25rem vertical offset over 240ms on open and close. The booking button is an inert anchor; the email button copies the address on wide fine-pointer viewports and shows a `Copied` state for 3000ms, and behaves as a plain mail link otherwise. Escape and outside click close the panel and return focus to `Contact`.

## §3 Hero headline and growing showreel

The first light section opens below the header with the single `h1`: `Aldergrove is a design studio that helps ambitious startups leave lasting impressions.` Set in the display grotesk at the fluid size from §1, ink black, left aligned, wrapping to roughly four lines on desktop and more on mobile. No eyebrow, no subheading, no buttons in the hero.

Below the headline, after a generous gap, sits the showreel panel: a 16:9 placeholder panel in light grey with a 4px radius and a centred mono label `SHOWREEL PLACEHOLDER — 16:9`, standing in for muted looping footage. As the visitor scrolls from the top of the page until the panel’s top reaches the top of the viewport, the panel scales up from its top edge toward full viewport width and height, its corner radius shrinking to zero as it grows, with reserved space below so following content is never overlapped. The growth is scrubbed one-to-one by scroll position with no easing and no independent duration; scrolling back up reverses it exactly. On narrow screens the panel uses a taller 4:5 ratio. A play/pause toggle badge — a 1.5rem dark chip with a white play or pause glyph at the panel’s bottom-right — appears only while the placeholder is in its paused state on touch devices; on desktop the panel is simply a link-shaped surface to the work section carrying the cursor label `See Our Work`. No audio ever plays and no real footage is embedded.

## §4 Statistic cards — why invest in brand

A light section, centred column maximum about 60.75rem. Eyebrow in mono: `Why invest in brand`. Headline in the heading grotesk, centred: `Design isn’t decoration. It changes behaviour.` Below, a three-column grid with 0.5rem gaps holds three statistic cards, each at least 17.25rem tall on desktop, light-grey ground, 8px radius, 2rem padding. Each card opens with a 1.5rem black icon chip with a white glyph, then a large tabular figure with a percent sign, then a caption in the heading grotesk at card-title size, secondary grey, measure about 9 characters per line. The three invented statistics are:

1. `41%` — `more time from investors` — supporting copy: `In an invented survey of early-stage backers, clearer pitch materials held attention noticeably longer than cluttered ones.`
2. `28%` — `higher revenue growth` — supporting copy: `Across an invented panel of public companies, the strongest design investors outgrew their peers year after year.`
3. `33%` — `higher market cap for strong brands` — supporting copy: `In an invented four-year sample, rising brand consideration tracked closely with rising company value.`

At rest the supporting copy and a `Read the study` link with an up-right arrow glyph are hidden in the card footer. On hover or keyboard focus within a card, the whole card inverts to the soft-black ground with white primary text and pale-grey secondary text, lifts 4px, and the footer copy rises and fades in; the inversion, lift, and reveal all run over 450ms with the ease-out curve from §8A. The `Read the study` link is inert. On touch devices and narrow screens the supporting copy is simply visible without hover, since there is no pointer to reveal it.

## §5 Dark statement and services list

The first dark band. A mono eyebrow in pale grey reads `What we do`. The statement follows in the heading grotesk, white, maximum width about 56rem: `We deliver brands from concept to launch. Three senior partners, full focus on helping you grow.` Further down, a second mono eyebrow reads `Services`, and beneath it a vertical list of five services in the heading grotesk at card-title size, each line a muted blend of pale grey and white that brightens to full white on hover over 120ms: `Brand Identity Design`, `Brand Strategy`, `Motion Design & 3D`, `Webdesign`, `Development`. The lines are inert anchors. The whole block reveals on scroll as one staggered group.

## §6 Recent work — three project cards

Still on the dark ground, continuous with §5. A mono eyebrow reads `Recent Work`. A three-column grid with 0.5rem column gaps and 4rem row gaps holds three project cards. Each card is a single link-shaped surface: a 4:5 media placeholder panel in soft black with a 4px radius and a centred mono label, then below it the project name in white heading grotesk, the sector line in pale grey at the same size, and a wrapping row of small tags with soft-black grounds and white 0.75rem text. The three invented projects are:

1. `Fernlab Bio` — `Alpine Biotech Startup` — tags `Brand Strategy`, `Brand Identity`, `Motion Identity` — placeholder label `PROJECT PLACEHOLDER — 4:5`.
2. `Harbourline Finance` — `Fintech Startup` — tags `Brand Identity`, `Website` — placeholder label `PROJECT PLACEHOLDER — 4:5`.
3. `Vellamo Mobility` — `Nordic Mobility Startup` — tags `Brand Strategy`, `Brand Identity`, `Website` — placeholder label `PROJECT PLACEHOLDER — 4:5`.

Hovering a card scales its placeholder panel’s inner surface to 1.06 over 600ms ease-out, clipped by the panel’s radius, and shows the cursor label `View Case Study` on fine-pointer devices. The third card’s placeholder stands in for muted looping motion work and carries the same corner play/pause badge behaviour as the hero reel. Cards are inert anchors; there are no case-study pages.

## §7 Testimonial carousel

Still dark, continuous with §6. A mono eyebrow reads `Clients and Partners`. Below it, one testimonial card at a time, full column width, soft-black ground, 8px radius, 2rem padding. Each slide shows, at the top, a 40px square portrait placeholder with a 4px radius beside the person’s name in 0.875rem white and their role in pale grey, then the quote in 1rem text grotesk at line-height 1.25. Eight invented slides:

1. `Mara Lindqvist`, `Harbourline Finance` — `Working with Aldergrove has been a genuine pleasure. The final product was loved by our customers and partners, and I would recommend them to anyone looking to elevate their brand.`
2. `Tomas Reyes`, `Southline Rail` — `They bring a fresh perspective to design, which is increasingly tough when every brand is trying to stand out. Skilled, and extremely personable humans you would love to work with.`
3. `Felix Braun`, `Ravenwood & Finch` — `Usually wisdom comes with age, but every now and then youth brings a raw talent that feels every bit as valuable as seniority — paired with a maturity you would expect from decades in the field.`
4. `Petra Novak`, `Novak Studio` — `Working with Aldergrove means joy and maturity. The joy comes from fresh, user-focused, purposeful design; the maturity shows in their reliability and the professional way they handle constraints.`
5. `June Park`, `Colab Ventures` — `Incredibly fast, creative, and thoughtful in the details, which makes the whole process feel smooth, collaborative, and genuinely fun. A super reliable partner to work with.`
6. `Jonas Weber`, `Fernlab Bio` — `We wanted to stand out in a crowded market. Aldergrove impressed us with the depth of their strategic process, and the resulting identity will be a real asset as we head into our seed round.`
7. `Greta Hoffmann`, `Studio Hoffmann` — `Aldergrove gave us clear guidance as we refined our brand and came up with an out-of-the-box solution that truly fit our needs. Friendly, structured, and responsive.`
8. `Martin Adler`, `Adler & Partner` — `Ease, professionalism, charm, perfection. If I had to put it in one sentence: a highly inspiring collaboration at a very high level, deeply in tune with the times.`

Slides crossfade over 600ms ease-out; inactive slides are transparent and hidden from assistive technology. Under the card, centred, sits a pill-shaped control bar in soft black with 999px radius containing eight dot buttons; the active dot widens over 240ms and carries a progress fill that scales from left to right across 7000ms, at which point the carousel advances to the next slide and wraps after the eighth. Hovering or focusing within the carousel pauses the advance; clicking the card advances one slide and shows the cursor label `Next Testimonial` on fine-pointer devices; clicking a dot jumps to that slide; left and right arrow keys move between slides and move focus to the corresponding dot. Each dot is labelled `Testimonial N of 8` with the person’s name and carries correct selected state.

## §8 Commitment cards — how we work

Back on a light ground. Eyebrow `Our commitments`, centred headline `How we work`, then the same three-card grid as §4 with the same hover inversion, 4px lift, and rising footer reveal over 450ms. Each card has a black icon chip, a title in the heading grotesk at card-title size with a measure of about 10.5 characters, and supporting copy revealed in the footer on hover or focus, always visible on touch:

1. `Direct Senior Access` — `You work directly with the three senior leads from day one to launch. By taking on only a handful of projects each year, we stay deeply involved from start to finish.`
2. `Human Taste & AI Speed` — `Automation helps us move faster. Human judgment leads every call, so speed never costs you taste.`
3. `Long-Term Impact` — `We approach every project with deep intent and conviction, prioritising long-term value, craft, and honest collaboration.`

## §9 Capabilities spotlight list

Light ground, continuous with §8. A mono eyebrow reads `Our capabilities`. Beneath it, the same five services as §5, now set very large in the heading grotesk at `clamp(2.25rem, 1.4878rem + 3.252vw, 5rem)`, one per line, line-height 1.05: `Brand Identity Design`, `Brand Strategy`, `Motion Design & 3D`, `Webdesign`, `Development`. As the list scrolls through the viewport, exactly one line is ink black — the line whose band crosses the vertical centre of the viewport — while the others sit in pale grey; colour changes crossfade over 600ms ease-out. The first line starts active. With reduced motion or no JavaScript, all five lines rest in ink black.

## §10 Discovery-call card

Light ground, continuous with §9, anchored as the contact target. A centred card, maximum width 35.8rem, 8px radius, ground mixed from light grey and mist grey, 4rem padding, centred text. Eyebrow `Book a Discovery Call` in mono, title `A free 30 minute call.` in the heading grotesk, then one sentence in mid grey: `Tell us where your brand is now, and we’ll give you an honest read on what’s holding it back. No pitch.` Two buttons sit side by side, each stretching to fill half the row: a dark button `Book Free Discovery Call` with the green dot, and a white button `hello@aldergrove.example` with the copy-to-clipboard behaviour and `Copied` state from §2. The card carries the cursor label `Nice to meet you!` and the email button the label `Copy address` on fine-pointer devices.

## §11 Footer with live clock and giant wordmark

A dark footer. The top row wraps between two groups. Left: a live clock in mono pale grey showing `HH:MM:SS` in 24-hour tabular numerals, updating every 1000ms, beside a small mono tag reading `LOCAL`. Right: three mono link groups separated by thin vertical rules — `LinkedIn`, `YouTube`, `Instagram`, `X`; then `Imprint`, `Privacy`; then `Preferences` — all inert in-page anchors in pale grey brightening to white on hover. Below, the word `ALDERGROVE` spans the full content width as a giant wordmark, aspect ratio roughly 1472:336, filled with a vertical gradient from pale grey toward soft black, non-interactive and hidden from assistive technology. As the end of the page scrolls into view, the wordmark rises from a 40% downward offset and fades from transparent to full opacity, scrubbed by scroll progress with a smoothstep curve applied to the last 65% of the approach; on desktop the scrub runs while the page bottom travels from the viewport bottom to the viewport top, on mobile while the footer top travels from the viewport bottom to 33% of viewport height. At rest at the page end it sits fully risen and opaque.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then script literals. Unobserved behaviour is marked not recorded and must not be animated beyond a plain state change.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Scroll reveal groups (headlines, cards, lists) entering at 85% viewport height | Fade from opacity 0 and rise 12px, staggered 80–120ms per item by group | 900ms | power2.out equivalent | Script literal |
| 2 | Blur reveal variant, where applied | As row 1 plus blur from 8px to 0 | 450ms for the blur | power2.out equivalent | Script literal |
| 3 | Hero showreel panel, scroll from page top until panel top hits viewport top | Scale from inset toward full-bleed, radius to 0, scrubbed | Scroll-linked, no duration | None (linear scrub) | Script literal + stylesheet |
| 4 | Statistic and commitment cards, hover/focus | Invert to dark ground, lift 4px, footer copy rises and fades in | 450ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop and mobile (cell transform; desktop colour, background, footer opacity and flex-grow) |
| 5 | Project card media, hover | Inner surface scales to 1.06, clipped | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop |
| 6 | Testimonial slides, auto-advance | Crossfade (opacity and visibility), outgoing hidden | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop and mobile |
| 7 | Testimonial auto-advance timer and dot progress fill | Advance every interval; fill scales 0 to 1 across it; active dot widens; pauses on hover/focus | 7000ms interval; 240ms dot width | Linear fill; cubic-bezier(0.22, 1, 0.36, 1) dot | Script literal for the interval; rendered capture, desktop and mobile, for the dot width |
| 8 | Capabilities lines crossing viewport centre | Active line ink black, others pale grey, crossfade | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop and mobile, plus script literal |
| 9 | Footer wordmark, page-end approach | Rise from 40% offset, fade in, smoothstep on last 65% | Scroll-linked, no duration | Smoothstep curve | Script literal + stylesheet |
| 10 | Header retract/return, viewports ≤1023.98px, scroll direction | Slide up out of view / return | 420ms | cubic-bezier(0.24, 0.58, 0.47, 0.99) | Rendered capture, mobile, plus script thresholds 120px/40px |
| 11 | Contact popover open/close | Fade plus settle from −0.25rem offset (opacity and translate) | 240ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop and mobile |
| 12 | Buttons, hover | Background layer tints 5% toward opposite tone | 240ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, desktop and mobile |
| 13 | Green status dot, while its button or hover surface is hovered | Opacity breathes 1 → 0.3 → 1, looping, stops at loop end after pointer leaves | 2400ms per cycle | ease-in-out per keyframe | Rendered capture, desktop (not observed on mobile, where hover does not apply) |
| 14 | Services list lines and footer links, hover | Colour brightens to full primary | 120ms | cubic-bezier(0.24, 0.58, 0.47, 0.99) | Rendered capture, desktop and mobile, for footer links; stylesheet for services lines |
| 15 | Cursor label, fine pointer over labelled surfaces | Small dark label offset 8px from pointer, spring-lagged follow, fades in/out | 160ms fade; per-frame spring follow (0.09 pull, 0.6 damping), no fixed follow duration | cubic-bezier(0.24, 0.58, 0.47, 0.99) fade; spring follow | Rendered capture, desktop, for the fade; script literal for the spring |
| 16 | Email copy confirmation | `Copied` label state, then revert | 3000ms hold | Plain state change | Script literal |
| 17 | Footer clock | Seconds tick, tabular numerals | 1000ms interval | Plain state change | Script literal |
| 18 | Smooth scrolling | Eased wheel scrolling synced to scroll triggers; disabled with reduced motion | Not recorded as a fixed duration | Not recorded | Script literal (library present) |
| 19 | Page-to-page view transition | Old page fades out, new page fades in | 90ms out, 120ms in | cubic-bezier(0.24, 0.58, 0.47, 0.99) | Stylesheet |
| 20 | Rendered-capture coverage | Capture at desktop and mobile sizes confirmed rows 4–8 and 10–15 as marked; rows 1–3, 9 and 16–19 produced no rendered animation events (scroll-scrubbed and script-driven behaviour), so they rest on stylesheet and script evidence only, and anything beyond them is not recorded | As listed per row | As listed per row | Rendered capture, desktop and mobile |

Shared timing tokens: fast 120ms and standard 240ms rendered at both widths; the slow group renders at 450ms for benefit cards (row 4, both widths) and 600ms for slides, capabilities lines and project media (rows 5, 6 and 8); ease cubic-bezier(0.24, 0.58, 0.47, 0.99); ease-out cubic-bezier(0.22, 1, 0.36, 1). Anything not listed here — including any entrance animation for the hero headline itself, any marquee, and any parallax beyond rows 3 and 9 — is not recorded and stays still.

## Responsive

- Above 1023.98px: three-column card and project grids, centred header navigation, header never retracts, cursor labels active on fine pointers, hero reel 16:9.
- At and below 1023.98px: header retracts on downward scroll per §2; gutters tighten to 3rem then 1.5rem; section padding steps down toward 5rem; card padding 1.25rem; benefit-card transitions render at 450ms at both widths (see §8A row 4); the blended wordmark copy drops to 16px height.
- At and below 767.98px: card and project grids collapse to one column with cards capped at 28rem and centred; hero headline steps to 2.625rem; hero reel switches to a 4:5 ratio; button labels shrink to 0.875rem; footer top row stacks with centred groups; testimonial card padding 1.25rem; supporting card copy is visible without hover.
- At and below 479.98px: further type and spacing reductions only; no content is removed at any width.
- Hover-only reveals never hide essential copy on coarse pointers: statistic and commitment supporting text, and the `Read the study` links, are readable without hover wherever hover is unavailable.
- The contact popover always fits within the viewport width minus both gutters, and the discovery-call buttons stack full-width when the card is too narrow for two columns.

## What does not exist

- No cookie banner, consent bar, privacy-preferences dialog, or tracking notice of any kind.
- No blog, news, pricing, careers, team grid, client logo wall, FAQ, newsletter signup, or search.
- No contact form, booking calendar, chat widget, or map; contact is the popover, the inert booking button, and the copyable email address only.
- No case-study pages, service detail pages, or second page of any kind; `Work` and `Studio` are in-page anchors.
- No real photography, real footage, real logos, real client names, real statistics, or outbound links; every visual is a labelled placeholder and every link is inert or in-page.
- No audio, no sound toggle, no autoplay with sound; placeholder panels are silent.
- No dark-mode toggle; light and dark bands are fixed by section as specified.
- No marquee, ticker, preloader, custom scrollbar, or back-to-top button.

## Build

Build a single self-contained HTML page with embedded styles and script. Structure it as: skip link, fixed header with blended wordmark copy and contact popover, main with eight sections in the order hero, statistics, dark statement, recent work, testimonials, commitments, capabilities, discovery call, then the dark footer. Drive light and dark bands from one set of colour tokens swapped per section mode, so adjacent same-mode sections merge seamlessly. Implement scroll reveals with an intersection observer at the 85% viewport line, applying the 900ms rise-and-fade once per group with its stagger, and remove the hidden starting state entirely when reduced motion is preferred or scripting is unavailable. Implement the hero growth, capabilities spotlight, and footer wordmark from scroll position with requestAnimationFrame, scrubbed and reversible, never time-based. Implement the carousel with a 7000ms timer that pauses on hover and focus, dot progress fills, click-to-advance, dot navigation, and arrow-key support. Implement the cursor label only for fine pointers, spring-lagged, hidden otherwise. Implement the header retract only at or below 1023.98px with the 120px/40px thresholds. Keep every placeholder panel labelled, every control focusable with a green focus ring, and the clock ticking every 1000ms in tabular numerals.

## Verify

- Header: wordmark legible over both light and dark bands; `Work` and `Studio` pills and `Contact` present; popover opens with the exact title, sentence, and two buttons, closes on Escape and outside click, and returns focus.
- Hero: exact headline, display size, no eyebrow or buttons; reel panel grows scrubbed to full-bleed with radius reaching zero and reverses on scroll up.
- Statistics: three cards with figures 41%, 28%, 33%, exact captions and supporting copy, hover inversion with 4px lift and rising footer over 450ms, copy readable without hover on touch.
- Dark band: exact statement, five services brightening on hover over 120ms, three project cards with exact names, sectors, and tags, media scaling to 1.06 on hover.
- Carousel: eight slides with exact names, roles, and quotes; advances every 7000ms with filling dot progress; pauses on hover/focus; dot and arrow-key navigation work; selected state is correct.
- Commitments and capabilities: three exact cards with hover reveal; five large capability lines with exactly one ink-black line at viewport centre while scrolling.
- Discovery call and footer: exact card copy and buttons, email copies with a 3000ms `Copied` state on wide viewports, clock ticks every second beside the `LOCAL` tag, giant wordmark rises and fades in scrubbed at the page end.
- Motion audit against §8A: every duration and easing matches the table, nothing unlisted moves, and reduced-motion and no-script states show all content at rest.
- Palette audit: only the seven hex values from §1 plus white appear; no real names, brands, studies, or outbound links anywhere; the only address is `hello@aldergrove.example`; no banner or consent element exists in the DOM.
- Responsive audit at wide desktop, 1024px, 768px, and 390px widths: grids collapse as specified, header retracts only on narrow viewports, nothing overflows horizontally, and all copy remains readable.
