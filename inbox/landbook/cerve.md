---
title: Northpantry — Applied AI for Food and Drink
sourceUrl: https://cerve.com/
siteType: SaaS & Tech
author: tole
tags: ai-platform, food-and-beverage, enterprise, serif-editorial, customer-stories
---

# Northpantry — Applied AI for Food and Drink

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a single marketing homepage for a fictional enterprise AI company serving the food and beverage industry. Work from this specification alone. Everything named here — the company, its customers, its numbers and its copy — is invented placeholder content that preserves the structure, proportions, tone and motion of the reference page without reproducing any real brand, person, product or text.

## Goal

Produce one long, quiet, editorial homepage that sells applied AI to large food and drink businesses. The page must read as restrained and expensive rather than as a typical SaaS landing page: a full-bleed photographic hero with a very large light serif headline sitting low over a dark scrim, a short "what we do" statement followed by two side-by-side pillars with photographs, a horizontally scrolling row of three customer-story cards with previous/next controls, and a closing call-to-action block that merges into a sparse two-column footer. There are no pricing tables, no feature grids, no logos strip, no testimonials carousel with quotes, and no newsletter form. Whitespace, photography and typography do all of the persuading.

## Rules

- Build a single page only. Do not add routes, modals, dashboards, pricing, blog indexes or sign-up flows beyond the links named in this specification.
- Use only the seven measured colours listed in §1 as hex values. Any other colour you need must be described and mixed from those seven; do not introduce new hues.
- Do not name or load any proprietary typeface. Use a light editorial serif for display text and a neutral grotesque sans for interface and body text, chosen by character as described in §1.
- Every photograph is a labelled placeholder box with a caption describing the intended image. Do not hotlink stock photography and do not draw fake product screenshots.
- All links are inert placeholders pointing at `https://northpantry.example/…` paths or a `hello@northpantry.example` mail address. Never link to a real company.
- No cookie banner, consent dialog, chat widget, pop-up, exit-intent overlay or announcement bar exists on this page. Do not add one.
- Motion is limited to what §8A records. Do not add parallax, marquees, counters, typing effects, magnetic buttons, scroll-jacking or reveal animations on every section. Where §8A says "not recorded", leave the element still.
- Keep the page fully usable with JavaScript disabled except for the story-track buttons, which may degrade to native horizontal scrolling.
- Respect `prefers-reduced-motion`: the entrance fade and the hover opacity dip must be removed entirely for users who request reduced motion.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

- **Paper white** `#fff` — the page background below the hero, the story-card surface, the circular previous/next buttons, and text set over the hero photograph and over the blue button.
- **Ink** `#17181c` — primary text on white, the hero scrim colour (used at roughly 70% opacity at the bottom of the gradient, fading to fully transparent at the top), and the darkest panel tone.
- **Soft black** `#202227` — secondary dark surface, one step lighter than ink, used where a dark block needs to sit next to ink text without a visible seam.
- **Pale grey wash** `#f2f4f8` — hairline rules and dividers (notably the 1px rule above the customer-stories header), and the lightest panel fill behind content blocks.
- **Near-white wash** `#f8f9fb` — an even paler alternative page/panel background used in one template variant; treat it as interchangeable with paper white for large areas, never as a contrasting block next to white.
- **Signal blue** `#4166c5` — the single accent. It fills the primary "See a demo" button in the closing block and appears nowhere else at large scale. A lighter tint of the same blue exists in the source for small highlights; reproduce it only as a tint mixed from this blue and white, not as a new hex.
- **Muted grey** `#a0a4b1` — secondary text: footer legal links, captions, and de-emphasised labels on white.

Supporting greys between muted grey and ink (a mid slate for body copy on white, a lighter grey for borders and disabled states) exist in the source but are not listed as hex here; mix them from ink, muted grey and white so the page stays inside the seven-value palette. The overall impression is monochrome — white, ink and greys — with photography supplying all warmth and one blue button supplying the only saturated note. Do not add gradients anywhere except the hero scrim, and do not add drop shadows except, at most, a barely visible lift under the circular story buttons.

### Typography

Two type voices only.

1. **Display serif.** A light-weight (around 300) editorial serif with high stroke contrast, tight letter-spacing and a slightly old-style feel — the kind of face used for magazine headlines rather than book text. It sets the hero headline, every section heading, the pillar titles and the story-card titles. It is never bold and never uppercase. Italic is available in the source but is not used for visible homepage copy; do not italicise headlines.
2. **Interface sans.** A neutral grotesque sans in regular weight (400), with a medium weight reserved for small emphasis. It sets navigation, buttons, eyebrows, body copy, story summaries and the footer. Letter-spacing is slightly tight (about −0.02em) at all sizes.

Measured type scale (desktop, stepping down at the breakpoints in the Responsive section):

- Hero headline: serif, 96px at the widest layout, 77px at standard desktop, 64px at laptop width, 44px on phones; line-height 1.0–1.05; letter-spacing about −0.03em; weight light. Maximum measure about 1013px so the headline breaks into two or three lines.
- Section headings: serif, 40px desktop, 32px laptop/tablet, 28px phone; line-height 1.1–1.15; letter-spacing −0.02em; light.
- Pillar and story titles: serif, 28px desktop stepping to 22–24px on smaller screens; line-height 1.15–1.2.
- Body copy: sans, 16px, line-height 1.25–1.3, letter-spacing −0.015 to −0.02em.
- Small interface text (navigation, buttons, footer): sans, 13–16px, line-height 1.25.
- Eyebrows/kickers ("What we do", "Customer stories"): sans, small (13–16px), sentence case, ink or muted grey, sitting directly above their heading with a generous gap below the pair.

Corners are nearly square: the only measured radius is 4px on the small navigation buttons. Photographs, cards and panels have square or near-square corners; do not round them into pills or soft cards. The circular story buttons are the single round element on the page.

### Layout constants

- Content column: maximum 1392px at standard desktop, 1344px in the laptop variant, 1680px on very wide screens; side padding 64px desktop, 51px laptop, 40px tablet, 20px phone.
- Section rhythm is slow: the "what we do" block pads about 116px above and 160px below its content on desktop; the stories block leaves about 200px of space beneath the card track; gaps inside blocks run 59–80px between major groups, 26–37px inside a card or pillar, and 16–17px between tightly related lines.
- Page height is roughly three and a half viewport heights on both desktop and phone. Nothing is sticky except, optionally, nothing at all — the navigation is part of the hero, not a fixed bar. Do not make the header fixed.

## §2 Navigation bar

The navigation sits inside the top of the hero, over the photograph, with no background fill, no border and no blur. Left: the wordmark "Northpantry" as plain text (a placeholder logotype, roughly 89×20px at desktop, 107×24px in the footer variant), linking to the top of the page. Right: two small text buttons, "Log in" and "Demo", each with 4px corner radius and white text over the photograph. There are no other menu items — no Product, Solutions, Resources or Company links in the header. On phones the same three elements remain on one line: wordmark left, the two buttons right, reduced side padding (20px). There is no hamburger menu at any width. Hovering either right-hand button produces the measured 400ms opacity dip described in §8A; the wordmark has no recorded hover motion.

## §3 Hero

A full-bleed photographic hero, 760px tall at standard desktop (880px on very wide screens, 704px laptop, 720px tablet, 640px phone). The photograph fills the frame edge to edge with `object-fit: cover`. Placeholder caption: "[Placeholder photograph: a bright, high, wide view across a food distribution warehouse — long racking aisles, shrink-wrapped pallets, a forklift mid-aisle, cool daylight from skylights; no people facing camera, no visible logos.]" A second, tighter crop of a similar scene is used at tablet and phone widths; keep the same caption and simply re-crop.

Over the bottom 70% of the photograph lies a scrim: a vertical gradient from fully transparent ink at the top of the scrim to ink at about 70% opacity at the very bottom edge. Hero text sits low in the frame, left-aligned to the content column, above the scrim:

- Eyebrow, white sans, small: "Applied AI for food and drink"
- Headline, white display serif at the hero size, maximum measure about 1013px: "Solving the food and drink industry's hardest problems"

The gap between eyebrow and headline is about 17px. There is no sub-headline paragraph, no button, no scroll indicator and no badge row in the hero. The hero block as a whole performs the single measured entrance animation on load (650ms fade with a 10px rise, §8A). Keep the headline to two or three lines at desktop; do not shrink it to fit one line.

## §4 What we do — statement and two pillars

Directly below the hero, on paper white. Top padding about 116px, bottom padding about 160px, side padding per §1, content column 1392px maximum. The block is a single left-aligned column with about 74px between its major groups:

1. Eyebrow, ink sans, small: "What we do"
2. Statement heading, ink serif at section-heading size, maximum measure about 905px: "Northpantry brings together an AI platform, deployment teams and a strategic partnership to change how food and drink enterprises operate."
3. A two-column pillar grid, equal columns, 16px gutter, collapsing to one column on phones. Each pillar is a vertical stack: photograph, title, paragraph, with about 28–36px between elements and body text capped near 580px measure.

**Pillar one — "Forward deployed".** Photograph placeholder: "[Placeholder photograph: two engineers and a warehouse manager around a packing bench, laptop open, cardboard cases and a handheld scanner beside them; candid, daylight.]" Paragraph: "Our forward-deployed team partners with you to find the most critical problems, build the agents, prove the value, and then let them run."

**Pillar two — "Agentic operating system".** Photograph placeholder: "[Placeholder photograph: a calm operations office overlooking a chilled distribution floor through glass, one large wall screen showing abstract route lines; no readable data, no logos.]" Paragraph: "An agentic operating system for food and drink enterprises that connects your data, identifies opportunities, suggests solutions and executes them."

Pillar photographs are landscape (roughly 3:2) and fill their column width. There are no icons, numbers, checklists or links inside the pillars. Nothing in this section has recorded scroll-reveal motion; it is simply present when scrolled to.

## §5 Customer stories

Still on paper white, separated from the pillars by the slow section rhythm. The block opens with a header row: a 1px top rule in the pale grey wash, then the eyebrow "Customer stories" and the serif heading "Trusted by food and drink enterprises across the supply chain." Heading measure is capped near 688px. Side padding matches the content column.

Below the header is a horizontally scrolling track of story cards: a single row, 16px gap, side padding matching the column so the first card aligns with the heading while later cards bleed toward the right edge. The track scrolls natively (overflow-x auto, vertical overflow hidden) and is also driven by two circular white previous/next buttons, about 48–60px in diameter depending on breakpoint, each containing a simple left or right arrow glyph. The buttons sit at the right side of the header area / track edge; keep them reachable and labelled for assistive technology ("Previous stories", "Next stories"). Their exact click behaviour and scroll distance were not recorded — implement a smooth scroll by one card width and label that choice as an implementation decision, not a measured behaviour. No progress bar, dots or counter accompanies the track.

Three cards, each about 580px wide on desktop (464px laptop, 420px tablet, 300px phone), stacked vertically inside: photograph, customer name as a serif title, one-sentence summary in sans body text capped near 526px. Card internal gap about 37px. Cards have no border, no shadow and no background fill distinct from the page; the photograph defines the card.

1. **"Harbour & Vale Wholesale"** — "[Placeholder photograph: a wholesale cash-and-carry aisle, staff member with a tablet checking a promotional end-cap.]" Summary: "Harbour & Vale automated promotions management across more than 400 suppliers, saving over 11,000 hours a year."
2. **"Millbrook Foodservice"** — "[Placeholder photograph: a foodservice delivery driver wheeling stacked crates through a restaurant kitchen door.]" Summary: "Millbrook automated incoming orders, specification checks and invoice reconciliation, saving over 8,000 hours annually."
3. **"The Pantry Group"** — "[Placeholder photograph: independent retailers at a buying-group showcase, tasting samples at a plain trestle table.]" Summary: "The Pantry Group replaced spreadsheets and PDFs with a visual promotions portal and newsletter, growing group promotions volume by 32%."

Card titles and summaries are not links with recorded hover states; if you make the whole card a link to `https://northpantry.example/customers/…`, give it no hover animation beyond the browser default, since none was recorded. Leave about 200px of white space below the track before the closing block.

## §6 Closing call to action

A quiet closing block on paper white (one variant uses the near-white wash; either is acceptable, but do not alternate both). Generous padding — roughly 93px above and 128px below at laptop width, scaled with the column. Content is left-aligned in the same column:

- Eyebrow or small lead-in, sans: "Let's talk"
- Serif heading at section size, measure capped near 550px: "From problem to value, in weeks. We embed with your team and own the outcome, end to end."
- One primary button: signal-blue fill, white sans label "See a demo", followed by a small right-arrow glyph (about 24px). This is the only blue element on the page and the only filled button. Its hover produces the same measured 400ms opacity behaviour as the navigation buttons (§8A) on desktop; on touch devices no hover state applies.

No form fields, email capture, calendar embed or secondary button accompanies it.

## §7 Footer

The footer continues directly from the closing block with no colour change and no top border heavier than a hairline. Layout: a top row with the wordmark on the left (text placeholder, about 107×24px) and two link columns on the right; a bottom row with legal text left and a "Back to top" control right.

- **Company** column: "Careers", "Log in", "Let's talk".
- **Legal** column: "Terms of use", "AI policy", "Privacy policy".
- Column headings are small sans in muted grey or ink; links are sans body size in ink, stacked with comfortable line spacing. All links point to `https://northpantry.example/…` placeholders.
- Bottom row: "© 2026 Northpantry" and "All rights reserved" in small muted text on the left; on the right, a "Back to top" text link with a small upward-arrow glyph (about 24px) that scrolls to the top of the page. Its scroll behaviour (smooth or instant) was not recorded; use the platform default and respect reduced-motion.

There is no social-media icon row, no address block, no newsletter signup and no language selector in the footer.

## §8A Motion Table

Motion evidence was reconciled in this order: rendered animation events first, then measured stylesheet values, then script literals. The stylesheet itself contains no transitions and no keyframe animations at all — every observed movement is driven by script. Two genuine animation patterns were rendered, identically on desktop and phone. Anything not listed here was not observed and must be treated as "not recorded": build it still.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Hero content block (eyebrow + headline group) | Fades in while rising: opacity 0 → 1, translateY 10px → 0 | 650ms, no delay, plays once, fill both | Sampled ease-out curve: fast start, long gentle deceleration, no overshoot (progress ≈ 0.50 at 14% of the duration, ≈ 0.95 at 50%) | Rendered event on both viewports; sampled opacity/transform confirms 0 → 1 and 10px → 0 |
| 2 | Pointer hover (enter and leave) | "Log in" and "Demo" navigation buttons | Opacity dips to about 0.60 and returns to 1; no movement, no colour change | 400ms per direction, no delay, plays once per hover change | Sampled spring-like curve with slight overshoot (peak progress ≈ 1.015 before settling at 1) | Rendered events on both viewports (two per button: enter and leave); sampled opacity minimum ≈ 0.595 |
| 3 | Pointer hover | Blue "See a demo" button (closing block) | Same 400ms opacity behaviour as row 2; sampled opacity stayed at 1 in the capture, so the visible dip for this button specifically is not recorded — apply the row-2 treatment for consistency or leave it still | 400ms | Same sampled overshoot curve as row 2 | Rendered events on desktop only |
| 4 | Route change away from the homepage | Whole page | Cross-fade out/in: opacity to 0 on exit, from 0 on enter; no translation, rotation or scale | 200ms each way; exit delayed 200ms in one route pairing | Cubic-bezier (0.27, 0, 0.51, 1) | Script literal only — not rendered during capture, because no navigation was performed. Implement only if the recreation has multiple routes; on a single page, omit it |
| 5 | Scroll | All sections below the hero | Not recorded — no scroll-triggered animation fired during a full stepwise scroll of the page on either viewport | — | — | Absence in rendered events |
| 6 | Hover | Pillar photographs, story cards, footer links, wordmark | Not recorded — hovering these produced no animation events | — | — | Absence in rendered events |
| 7 | Click | Story previous/next buttons | Not recorded — the buttons were present but no click animation was captured; track scrolling behaviour is an implementation choice (see §5) | — | — | No click targets fired |
| 8 | Idle / ambient | Whole page | Not recorded — no looping, pulsing, marquee or ambient animation exists | — | — | No infinite iterations observed |

Implementation notes: reproduce rows 1 and 2 with the Web Animations API or CSS transitions using the durations above; approximate the sampled curves with a strong ease-out for row 1 and a slight-overshoot ease for row 2 rather than pasting sampled point lists. The hero entrance must not delay text readability: content is visible in the final state even if the animation never runs. A zero-duration placeholder animation also fired on load in the capture; it has no visible effect and must not be reproduced.

## Responsive

Breakpoints measured in the stylesheet: very wide ≥1920px; desktop 1440–1919px; laptop 1200–1439px; tablet 810–1199px; phone ≤809px. Behaviour per range:

- **Very wide (≥1920px):** content column widens to 1680px, hero grows to 880px tall, hero headline reaches 96px, story cards stay 580px.
- **Desktop (1440–1919px):** column 1392px, side padding 64px, hero 760px, headline 77px, section headings 40px, pillar grid two columns, story cards 580px.
- **Laptop (1200–1439px):** column narrows to about 1344px with an inner measure near 1114px, side padding 51px, hero about 704px, headline 64px, section headings 32px, story cards 464px, pillar grid still two columns with a 13px gutter.
- **Tablet (810–1199px):** side padding 40px, hero 720px with a tighter photographic crop, headline 64px, section headings 32px, story cards 420px, pillar grid remains two columns until the phone breakpoint.
- **Phone (≤809px):** side padding 20px, hero 640px, headline 44px, section headings 28px, pillar titles 22px, body text stays 16px, pillar grid collapses to a single column (photograph above text for each pillar, in order), story cards 300px wide in the same horizontal track, footer columns stack above the bottom legal row. Navigation remains wordmark plus two buttons on one line; no hamburger appears.

Both desktop (1440×900) and phone (390×844) renderings were captured and behaved the same way: identical sections in identical order, identical motion rows 1–2, page height roughly 3,500px in both cases. Tablet rendering was not captured directly; the tablet values above come from stylesheet measurements only, so treat exact tablet spacing as approximate. Nothing is hidden on phones — every section, card and footer link present on desktop is present on the phone layout.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No fixed or sticky header, no mega-menu, no hamburger menu, no search.
- No pricing, plans, comparison table or "book a call" calendar.
- No logo wall, press mentions, awards, statistics band or animated counters.
- No testimonial quotes, star ratings, avatars or video.
- No feature grid, icon set, product screenshots, dashboard mock-ups or code snippets.
- No blog cards, resource list, newsletter form or email capture.
- No chat widget, support bubble, toast notifications or announcement bar.
- No dark-mode toggle, language selector or region selector.
- No parallax, marquee, typing effect, magnetic cursor or scroll-jacking.
- No social-media icons in the footer.

If a component is not described in §2–§7, it is not on the page. Do not add it for completeness.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script for the story buttons and the two motion rows). Structure: header/nav inside the hero section; hero; "what we do" section with statement and pillar grid; customer-stories section with header, track and controls; closing call-to-action; footer. Use real heading order (one `h1` in the hero, `h2` for section headings, `h3` for pillar and story titles), alt text or labelled placeholder figures for every photograph, visible focus states on all links and buttons, and sufficient contrast for white hero text over the scrim (darken the placeholder box behind the headline if needed so the text passes contrast checks). The story track must be keyboard-scrollable and its buttons must work without a pointer. Keep total script minimal: entrance animation, hover opacity, track scrolling, back-to-top. No external fonts, no external images, no analytics, no third-party embeds.

## Verify

Check the finished page against this list before calling it done:

1. Only the seven §1 hex values appear in the stylesheet; every other colour is a mix of them.
2. Hero is full-bleed with the bottom-70% ink scrim, eyebrow above a light serif headline of at most three lines, and no button or sub-copy in the hero.
3. Navigation shows wordmark, "Log in" and "Demo" only, over the photograph, at every width, with no hamburger.
4. "What we do" statement, then exactly two pillars with photograph, serif title and one paragraph each; one column on phones.
5. Exactly three story cards in a horizontal track with working previous/next circular buttons and no dots, counter or progress bar.
6. Closing block has the serif heading and the single blue "See a demo" button; blue appears nowhere else at scale.
7. Footer has Company and Legal columns, copyright line and back-to-top; no social icons or forms.
8. On load, hero content fades in rising 10px over 650ms once; hovering nav buttons dips opacity to about 0.6 over 400ms; nothing else moves, loops or reveals on scroll.
9. With `prefers-reduced-motion`, the page is completely still and fully readable.
10. At 390px wide, every section is present in the same order, headline is 44px, cards are 300px, and there is no horizontal page overflow outside the story track.
11. No cookie banner, pop-up, chat widget or any item from "What does not exist" has crept in.
12. All names, numbers and copy are the fictional ones from this specification; all links use `.example` addresses.
