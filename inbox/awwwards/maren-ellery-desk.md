---
title: Maren Ellery — Independent Designer Portfolio with a Tilted Desk Board
sourceUrl: https://www.finniansturdy.com/
siteType: Portfolio
author: tole
tags: portfolio, split layout, tilted cards, desk board, independent designer
---

# Maren Ellery — Independent Designer Portfolio with a Tilted Desk Board

## Role

You are a senior front-end engineer and visual designer rebuilding the single-page portfolio of a fictional independent designer, Maren Ellery, who does brand, web and product design. You work from this specification alone. You do not fetch, copy or imitate any real designer, studio, client, project, product, publication, place, logo, photograph or piece of copy. Every name in the build — the designer, the fifteen projects, the client chips, the tools, the clock's city — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

## Goal

Build one self-contained portfolio page that feels like a designer's actual desk seen from above. The left column is a quiet, scrolling "about" column: a wave mark, a portrait, a big friendly headline, an accordion of five questions, a short personal section and two copy buttons. The right side is a full-height board of twenty-three slightly tilted cards — fifteen work cards, a live-feeling clock card, an availability status card, a writing card, a client-logo card and four photo cards — scattered at small angles with soft shadows, as if pinned or dropped onto the surface. There is no header, no navigation bar and no footer. The document itself does not scroll; the two columns scroll internally. The mood is warm, personal and playful without being noisy: warm off-white ground, near-black text, one green accent, serif body text against a grotesque sans for labels and cards.

## Rules

- Fictionalise everything: the designer is Maren Ellery. Do not name any real person, project, client, company, product, tool, publication or city as if it belonged to this page. Generic words such as "brand", "web", "product", "build", "desk", "visit" and "writing" are fine.
- One page only. Do not build project detail pages, an about page, a contact page, a blog or a shop. Opening a work card reveals an in-page case panel (see §6); every other link and button is an inert placeholder that must not navigate away, submit anything or copy to a real clipboard.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, intro loader, splash screen, percentage counter or enter gate: the page loads straight into the split layout, with the desk cards thrown in as described in §8A.
- No real photography, logos, screenshots or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: project poster". Never hotlink an image and never include a video or audio element that actually plays; hover-preview videos are represented by their poster panels.
- All links are inert placeholders pointing at example destinations such as `https://maren-ellery.example/` paths or `#` anchors. Contact details use `.example` domains only, for example `hello@maren-ellery.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Card panel colours beyond those are described in words only; do not invent extra hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a serif face for body text, a grotesque sans for headings, labels, buttons and card text, and a monospace face for code-like labels such as keyboard shortcuts.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the card throw-in, the status-dot blink, the clock hand transitions and all hover fades become instant or stop, and all content is simply visible and still.
- Keep the page accessible: one `main` landmark, a logical heading order, visible focus states, real buttons where a control is a button, aria-labels on the clock card and the work grid, and captions on placeholder boxes.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the throw-in, the clock, the accordion and the case panel. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Warm off-white `#f3f3f3` — the page background in the light scheme, and the primary text colour in the dark scheme.
- Near-black `#222` — primary text in the light scheme, and the page background in the dark scheme.
- Deep ink `#1f1f1f` — the darkest card panels and the strongest text accents.
- Pale warm grey `#f4f2ec` — warm muted card surfaces and quiet panel fills.
- Soft stone `#ecebe6` — secondary panel surfaces, hairlines and resting control fills.
- Green `#48d883` — the single accent: the availability status dot and link highlights, used in small doses.
- Burnt orange `#f1642a` — a rare warm highlight, used sparingly for a small mark or emphasis, never as a large field behind body text.

Described in words only, with no measured hex claimed: individual work-card panels range across black, dark grey, pale green, cream, brown-grey, tan, dusty rose and grey. Render each card panel in a flat tone from that family, derived from the palette above by opacity where needed, and do not assign the panels invented hex values. The dark scheme, via `prefers-color-scheme: dark`, inverts the ground to the near-black with off-white text; secondary text in both schemes is the primary colour at roughly eighty percent opacity, and hairlines are the primary at roughly sixteen to twenty-four percent.

Typography by character: body text is a bookish serif at 1rem with a generous line-height of 1.64 and slightly tight letter-spacing of −0.03em. Headings, labels, buttons and card text use a clean grotesque sans. The main headline is large and fluid, scaling with the viewport between about one-and-a-half and three times the body size. Supporting sizes step down through roughly 2.5rem, 2.2rem, 2rem and 1.5rem for display lines, then 0.95em, 0.875rem, 0.8125rem, 0.78rem, 0.75rem and 0.6875rem for labels, captions and eyebrows. A monospace face is used for code-like labels: keyboard-shortcut hints and a small fragment identifier near the copy buttons. Corner radii are soft throughout: a base radius of 0.75rem (12px) on cards, 0.5rem and 0.4rem on smaller controls, and fully round pills and dots. Cards carry soft, diffuse drop shadows; there are no hard borders doing the separating work.

## §2 Page structure at a glance

The page is a single split screen with no header, navigation bar or footer:

1. Left column — About (scrolls internally): wave mark, portrait placeholder, headline, intro paragraph, five-question accordion, a "bit more about me" section, and two copy buttons.
2. Right side — the Desk board (full height, scrolls internally): a group menu at the top with filter buttons and two toggles, then twenty-three tilted cards — fifteen work cards, one clock card, one status card, one writing card, one client-logo card and four photo cards.
3. Case panel — opening a work card reveals a case view in place over the page; the address never changes and there is no second page. One representative case is specified in §6.

The document itself does not scroll. On wide viewports the two columns sit side by side; below the narrow breakpoint they stack into one column (see Responsive).

## §3 Left column — About

At the top sits a small wave mark, then a portrait placeholder panel with a slight, neutral rotation, captioned "Placeholder: portrait photograph". It is the only image in this column and may be draggable in spirit, but the build keeps it still.

The headline introduces the designer by name with a pronunciation hint and one plain claim, in this invented spirit: "I'm Maren [MAH-ren], an independent designer giving brands and products their character." Beneath it, one intro paragraph, invented copy: more than a decade spent shaping how ideas look, behave and work, collaborating with new founders, agencies and growing teams, with an ever-expanding set of methods brought to every engagement.

Then an accordion of five questions, all collapsed at rest, each a heading-level button. The questions are invented in this spirit: design embedded in the idea rather than bolted on afterwards; brand and product drifting apart; a brand gone flat and forgettable after launch; a brand lacking a clear point of view; a team needing another pair of hands without close supervision. Each answer is two or three sentences of invented copy explaining how the designer would help. The accordion's open/close timing is given in §8A; the build may expand one answer at a time or keep all five closed, but it must not invent a different duration.

A short personal section follows, headed in the spirit of "A bit more about me", with invented body copy: the designer keeps a growing gallery of error pages with real personality and builds small tools for everyday annoyances — a drag-and-drop viewer for fast animation previews and an outline mode for websites. Three inert example links sit in this text.

The column ends with two copy buttons, each with a small hand-drawn-style copy icon: one labelled in the spirit of "Copy my email", showing the fictional address `hello@maren-ellery.example`, and one labelled in the spirit of "Copy my context", copying a short text fragment about the designer. In the build both are inert or show a brief confirmation label; they must not write to a real clipboard. Their hover fade and confirmation timing are in §8A.

## §4 Right side — the Desk board and work cards

The Desk is a full-height board. At its top is a group menu labelled "Desk", with filter buttons — Desk (all), Brand, Web, Product, Build — each carrying a monospace keyboard-shortcut hint (O, B, W, P, D), plus a comments toggle (C) and a sidebar toggle (F). The filters and toggles are inert in the build. The board region carries the aria-label "Work".

Twenty-three cards sit on the board at small static tilts, each with the base 0.75rem radius and a soft shadow. On load they are thrown in from below the viewport (see §8A); in the live reference they also tilt and pan gently as the board scrolls, a scroll-linked motion whose duration was not recorded, so the build keeps fixed tilts and claims no timing for it.

The fifteen work cards, all invented, in order:

1. "Puddle League" — Brand, Web, Build. A phone-browser game testing wrist reactions, with a daily round and a leaderboard.
2. "Longform Agents" — Brand, Web. Identity and site for a startup built around long-running agent-driven work. This is the one work card with no "Visit" link.
3. "Outline Kit" — Product, Tool, Build. An outline mode for the web showing type details, gaps and spacing.
4. "Daymark" — Product, Brand, Web. A time tracker that scores how each stretch of time felt.
5. "Setlist" — Brand, Web, Product. A booking platform where gigs are agreed, signed and paid in one thread.
6. "Northfield Homes" — Brand, Web, Build. Identity and website for a multifamily home builder.
7. "Lost Pages" — Self, Web, Tool, Build. A hand-picked collection of error pages worth discovering.
8. "Juniper Court" — Brand. Identity for a block of affordable homes.
9. "Meterly" — Web. A website redesign for a usage-based billing company.
10. "Saddle School" — Brand, Product, Web. Audio riding lessons from leading trainers.
11. "Fern Health" — Brand, Product, System. Remote care with same-day appointments by phone.
12. "Nine Arches" — Brand. Identity for an apartment building named after former nearby railways.
13. "Hush Monitor" — Product, Web, Build. A camera-free baby monitor with a single button.
14. "Motion Drop" — Self, Product, Tool, Build. A browser tool for previewing animation files.
15. "Calm Companion" — Product, Brand. An app that helps with difficult feelings, made with coaches and clinicians.

Each work card contains: a poster placeholder panel (or a plain colour panel where no poster exists), a comment pin with a hidden comment dialog holding one invented sentence about the project, an invisible open button labelled with the project name, and — on fourteen of the fifteen — an inert "Visit" link. Twelve cards carry a hover-preview video in the reference; the build shows only the poster panel, and the hover fade timing from §8A may be applied to the poster. No video element is built.

## §5 Clock, status, writing, logos and photo cards

The clock card shows an analogue clock face with hour, minute and second hands and a caption naming an invented coastal city, in the spirit of "Time in Porto Alba". The card carries an aria-label identifying it as that city's time. The hands move: the second hand ticks once per second and the hour and minute hands move smoothly, with the hand-transition timings in §8A. The build may drive the hands from the visitor's clock with a fixed offset, or show them still; if they move, they use the measured timings.

The status card carries an eyebrow in the spirit of "Next available", a green status dot in the accent colour, and one invented availability line, for example "Accepting new work from next quarter". The dot blinks on the measured cycle in §8A.

The writing card carries an eyebrow "Writing" and one inert example link with invented text, in the spirit of "Notes on writing image prompts that avoid an obviously generated look".

The logos card holds eighteen invented client chips, each paired with a stage label drawn from: Series B, Agency, Series C, Series A, VC studio, Seed, Pre-seed, Growth, VC firm. The chips are inert text, not links to real companies, and no real logo artwork is drawn — plain wordmark-style text in the sans face.

The four photo cards each show a placeholder panel with a short invented caption: a dark cat napping in the sun; light falling through an arched porch; a child holding up two drawings; a dog peeking out from behind a bed.

Two decorative day/night overlay layers exist in the reference and cross-fade on a long measured cycle (§8A). They are hidden from assistive technology. The build may include them as a very subtle warm-to-cool wash over the board, or omit them; if included, they use the measured cycle and never reduce text contrast below legibility.

## §6 Case panel

Opening a work card reveals a case view in place over the page; the address stays on the homepage. The case view has a small toolbar of icon buttons (close, maximise, minimise and a row of abstract glyph icons), a comments toggle, and a large square hero card — roughly 1080 by 1080 in the reference — holding a cover placeholder panel. Below or beside it sit five item panels captioned in the spirit of "Levels", "Screen 1", "Screen 3", "Screen 4" and "Web". The hero reveal uses the clip-path timing in §8A. The build renders one representative case, for the first work card, as a panel that opens and closes in place; its media are static placeholder panels and nothing plays. On a phone-width viewport the case instead arrives as a drawer: the drawer, the page sections and a background layer transition together on the measured mobile timing in §8A.

## §7 Inline links and small controls

Inline links inside the About column carry a small underline-like marker after the text. On hover the link colour eases while the marker shifts and fades with a slight overshoot, on the captured timings in §8A. Plain links elsewhere on the page ease their colour more slowly on hover, also captured. A small pill-shaped control near the board menu changes width on the captured timing when the sidebar state changes; the build may include the pill as a static control and claim no behaviour beyond the width transition. Filter buttons, toggles and comment pins have no recorded motion and change instantly or not at all.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width; "measured" means the value was read from the reference stylesheet or its own script for an element present on the page. Anything else is not recorded and must stay static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Desk board throw-in | Page load / reload | All 23 desk cards, arriving from below the viewport at 1.15× scale with rotation up to ±35° | 850ms | 100ms + 30ms per card | Strong ease-out (power4.out character) | Measured in script; board visibly rearranges on reload |
| 2 | Status dot blink | Continuous while page is open | Green status dot, opacity 1 down to 0.12 in a hard step | 1600ms | 0ms | steps(1, end), infinite iterations | Captured on desktop and mobile; still running at final snapshot |
| 3 | Clock second hand tick | Every second | Clock second hand, 6° per tick | 280ms | Not recorded | cubic-bezier(0.34, 1.4, 0.64, 1) | Measured in stylesheet; hands observed moving |
| 4 | Clock hour/minute hands | Continuously | Clock hour and minute hands | 400ms | Not recorded | ease | Measured in stylesheet |
| 5 | Copy button hover fade | Hover on a copy button | Copy button, opacity 0.8 to 1 | 100ms | Not recorded | ease | Measured in stylesheet; hover highlight observed |
| 6 | Copy confirmation label | Click a copy button | Confirmation message beside the button | Shown for 1800ms | 0ms | Not recorded | Measured in script |
| 7 | Case hero clip reveal | Click a work card's open control | Case hero card, clip-path reveal | 660ms | 275ms for a six-item case | cubic-bezier(0.3, 0.075, 0, 1) | Measured in script; case opening observed |
| 8 | Case drawer (phone width) | Open a case at phone width | Case drawer, page sections and case background together | 500ms | 0ms | cubic-bezier(0.32, 0.72, 0, 1) | Captured on mobile |
| 9 | Inline link hover | Hover on an inline link | Link colour | 200ms | 0ms | ease | Captured on desktop and mobile |
| 10 | Inline link marker | Hover on an inline link | Marker after the link text: transform, then opacity | 300ms transform; 150ms opacity | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) transform; ease opacity | Captured on desktop and mobile |
| 11 | Plain link hover | Hover on a plain link | Link colour | 600ms | 0ms | ease | Captured on desktop and mobile |
| 12 | Pill control width | Sidebar state change | Small pill-shaped button near the board menu | 420ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Captured on desktop and mobile |
| 13 | Work-card poster hover fade | Hover on a work card | Card poster, opacity down to 0.45 and back | 300ms | Not recorded | Ease-out (power2.out character) | Measured in script |
| 14 | Accordion open/close | Click an accordion question | Accordion answer panel height | 600ms | Not recorded | Not recorded | Measured in stylesheet |
| 15 | Day/night overlay cross-fade | Continuous while page is open | Two decorative overlay layers | 6000ms | Not recorded | linear | Measured in stylesheet |
| 16 | Desk cards tilt and pan on scroll | Scrolling the board | Desk cards | Not recorded | Not recorded | Not recorded | Observed; no measured duration maps to the scroll-linked transform, so the build keeps fixed tilts |
| 17 | Card layout rearrangement | Filter or layout change | Desk cards moving to new positions | 600ms | 0ms | cubic-bezier(0.3, 0.075, 0, 1) | Measured in script; filters are inert in the build |
| 18 | Sidebar auto-open | 6000ms after load | Sidebar | Not recorded | 6000ms after load | Not recorded | Measured in script; not built as behaviour |

Motion rules: the status dot is the only infinite loop. The throw-in happens once per load and never repeats on scroll. Hover fades are short and quiet; nothing bounces except the inline-link marker's slight overshoot. Under `prefers-reduced-motion`, the throw-in, blink, clock transitions, drawer and all fades become instant or stop, and the cards rest at their final tilts.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440×900) and phone width (390×844), and its stylesheet carries measured breakpoints at 400px, 479px, 767px and 991px, plus hover-capable and hover-none variants, a dark colour scheme and a reduced-motion scheme. The split layout collapses to a single column below 767px, the About column stacking above the Desk board, and the case view becomes the drawer described in §6 and §8A row 8. The build follows that structure: two internally scrolling columns on wide viewports, one stacked column below 767px, cards keeping their tilts and soft shadows at every width, and the board menu wrapping rather than shrinking labels below legibility. Intermediate widths between the two captured viewports were not separately verified; the build makes the structural choice above rather than claiming a checked reproduction at every size. Text sizes stay as specified in §1; the headline alone scales fluidly.

## What does not exist

- No header, navigation bar, footer, sitemap or copyright line.
- No second page: no project detail pages, about page, contact page or blog; the case view opens in place.
- No cookie, consent or privacy banner or dialog, in any language.
- No form, search box, newsletter signup, login, cart or checkout.
- No playing video or audio; hover-preview and case videos are static poster panels.
- No real names, logos, photographs, client marks or external links; every destination is an example placeholder.
- No intro loader, splash screen, percentage counter or enter gate.
- No hidden easter-egg text or ASCII art reproduced from anywhere; if the build adds a playful hidden line, it is invented and aria-hidden.

## Build

Single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure: one `main` containing the About column section and the Desk board section (aria-label "Work"), plus the case panel. The About column holds the wave mark, portrait placeholder, headline, intro, five-item accordion, personal section with three inert links, and two copy buttons. The Desk board holds the group menu (Desk label, four filter buttons with shortcut hints, comments and sidebar toggles) and the twenty-three cards in the order specified: fifteen work cards with poster placeholders, comment pins, open buttons and "Visit" labels (except the second card, which has none), then the clock, status, writing, logos and four photo cards interleaved in a scattered arrangement. Cards sit at small fixed tilts with 0.75rem radii and soft shadows. JavaScript, if used, covers only the throw-in, the clock hands, the accordion and the case panel, using exactly the §8A timings; the page must remain complete and readable with JavaScript disabled, cards at rest and the case panel shown as a static section. No external requests of any kind: no fonts, images, scripts, stylesheets, embeds or trackers. Colours come only from the seven measured hexes in §1, with card panels in words-described tones derived by opacity. Type uses generic serif, sans-serif and monospace stacks described by character. All links point at `.example` destinations or `#` anchors and do nothing.

## Verify

- The page shows the split layout with no header, navigation or footer, and the document itself does not scroll on a wide viewport.
- Twenty-three desk cards are present: fifteen work cards, clock, status, writing, logos and four photo cards, each slightly tilted with soft shadows.
- The second work card has no "Visit" label; the other fourteen do.
- On load the cards throw in over 850ms with the staggered delay, and under reduced motion they simply rest in place.
- The green status dot blinks on a 1600ms stepped cycle; the clock second hand ticks each second with its 280ms overshoot ease.
- Inline-link hovers run at 200ms with the marker at 300ms/150ms; plain-link hovers at 600ms; copy-button hover fades at 100ms.
- Opening a work card reveals the case panel in place with the 660ms clip reveal on desktop and the 500ms drawer transition at phone width.
- Below 767px the columns stack, About above Desk; at 390px wide nothing overlaps and labels stay legible.
- No cookie or consent dialog appears, no video or audio plays, no link leaves the page, and no real name, logo or photograph appears anywhere.
- Only the seven hexes from §1 appear in the CSS; all other colour is opacity over those values or words-described panel tones.
