---
title: Vellmar Atelier
sourceUrl: https://helmutagency.com/
siteType: Agency
author: tole
tags: luxury-agency, production-house, works-grid, giant-wordmark, sticky-filters
---

# Vellmar Atelier

## Role

You are a front-end developer building the homepage for Vellmar Atelier, a fictional luxury creative agency and production house. The page is one long scrolling document on a white ground: a fixed split navigation header, a giant VELLMAR wordmark across the top, a full-width moving-image hero panel carrying a large statement, a sticky filter bar, a grid of thirteen campaign project cards, an expertises section with five service groups, and a footer closed by a second giant wordmark. Build exactly that homepage and nothing beyond it: no blog, no pricing table, no team grid, no testimonials, no newsletter block, and no working second page. A fuller works index exists in the reference behind the navigation, and its character is described where relevant, but this build is the homepage only; every navigation, filter, and footer link is inert.

## Goal

The page should feel like a gallery wall for luxury campaigns: almost everything is white, black, and photographic, with the imagery doing all of the colour work. Type is the other loud element — a very large, bold, condensed uppercase sans-serif carries the wordmark and headings, while navigation, filter labels, category tags, and body copy stay small, plain, and quiet so the contrast in scale becomes the design. Dark navy and warm gold appear inside the hero imagery rather than as interface colours. Motion is slow and deliberate: project cards fade in over a long, soft ease as they enter the viewport, headings and label blocks rise and fade over a full second, expertise rows stagger in with hairline rules, the header slides away and returns as the page scrolls, and hover underlines sweep in under navigation and filter labels. Nothing bounces, nothing loops except the muted hero film, and nothing moves without a scroll, hover, or menu trigger. Load nothing external, embed no real photography or film, and play no audio.

## Rules

- Use only the fictional names, project titles, addresses, and copy written in this prompt. The agency is Vellmar Atelier; every client, campaign, street, and contact detail below is invented. Do not substitute real-world equivalents anywhere.
- Keep the palette to the measured colours listed in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Colour inside placeholder media is described in words on the label.
- Motion must follow the rendered timings in the motion table. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing.
- The hero film and the project-card films are placeholder panels only. Build no video element, no autoplay, and no sound. Each panel is a labelled box describing the imagery it stands for.
- The filter bar is presentation only. Its labels may show a hover underline and an active state on the first label, but selecting a filter does not hide, show, or reorder any card.
- The menu button may open a simple full-screen overlay listing the same navigation labels, with a close control; the overlay links are inert. If the overlay is omitted, the button rests statically — but do not invent a different navigation pattern.
- Respect reduced-motion preferences: when reduced motion is requested, every reveal rests in its final visible state, the header stays put, and hover changes apply instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is studio@vellmar-atelier.example.
- Media is placeholder only: labelled tonal panels, never real photographs, logos, film stills, or brand marks copied from anywhere.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- White #ffffff: the page ground, card faces, and text set over dark imagery or dark panels.
- Black #000000: the wordmark, headings, body text, navigation and filter labels, hairline rules, and the dark field behind the hero panel before its imagery resolves.
- Deep navy #192240: the darkest tonal field, used sparingly for the hero placeholder panel and any deep background block, standing in for the dark navy of the hero imagery.
- Pale grey #f3f4f6: quiet panel fills, placeholder media tones, and the faintest section separations.
- Light grey #e5e7eb: hairline dividers, filter-bar rules, and placeholder panel edges.
- Mid grey #9ca3af: quiet secondary labels, placeholder label text, and the pale outlined treatment of a giant wordmark where an outline variant is needed.

Warm gold, skin tones, jewel colours, and every other hue belong to the campaign imagery and are described in words on the placeholder labels; never introduce them as interface hex values. If a placeholder needs a tonal field, mix black, white, navy, and the greys at partial opacity rather than introducing a new hue.

Typography by character only, never by name. Headings and the wordmark use a bold condensed uppercase sans-serif with tight letter-spacing and sharp, slightly chamfered letterforms, set very large — the wordmark spans nearly the full viewport width, hero and section headings are a large fraction of the viewport width, and both scale fluidly with the viewport rather than stepping at fixed sizes. Navigation links, filter labels, category tags, buttons, and footer headings use a small plain uppercase sans-serif with modest tracking. Body copy and service lists use a small plain sans-serif at a comfortable reading size, left-aligned, never justified. Nothing is set in a serif or a monospace anywhere on the page. Buttons are rectangular with square or barely rounded corners; the contact button is an outlined rectangle that fills on hover.

## Header

A fixed header sits at the very top of the viewport, transparent over the white ground, with no shadow. Navigation is split: three links on the left — Home, Works, Expertises — and three on the right — Company, Careers, Contact. All six are small uppercase labels in black. A menu button labelled "menu" in lowercase sits with the navigation, and an outlined Contact button sits at the right end. On scroll the whole header slides up out of view and slides back when the scroll direction reverses; the slide is a half-second transform of the header's top position, eased with a smooth decelerating curve (see the motion table). Hovering a navigation link sweeps a one-pixel black underline in from the left beneath the label over half a second; on mouse-leave the underline retracts toward the right. The underline is a scaled rule, not a text decoration, so its origin flips between entry and exit. The header never gains a background fill, border, or shadow in any state.

## Giant wordmark

Directly below the header, the word VELLMAR is set across the top of the page in the bold condensed uppercase face at a size approaching a quarter of the viewport width, so the seven letters nearly touch both page edges. It is solid black on white, with tight tracking and cropped, poster-like presence; it reads as architecture rather than as a logo. There is no tagline, strapline, or secondary mark beside it. The wordmark is plain text, not an image, and it does not link anywhere. On the fuller works index in the reference the same wordmark appears as a pale grey outline; on this homepage it is solid, and the outline variant is not used.

## Hero

Below the wordmark sits a full-width moving-image hero panel, edge to edge, taller than it is wide on narrow screens and a broad cinematic band on desktop. In the reference it is a muted, looping showreel: a winged horse over a celestial globe, dark navy and gold. Here it is a single labelled placeholder panel in deep navy with a worded description of that imagery, and no film plays. On first load the hero area may rest black for a few seconds before the imagery resolves; that load-in has no recorded duration, so the panel simply appears in its final state.

Over and around the panel, three text elements carry the statement. A large uppercase line reading "CREATIVE AGENCY AND PRODUCTION HOUSE" sticks in place as the hero scrolls past, so it holds its position while the imagery moves beneath it. A second large heading reads "THE FUTURE IS A CREATIVE ACT." Beneath it, a short paragraph in small plain type says, in paraphrase, that the studio crafts narratives, builds cultural relevance for luxury houses, and produces every campaign to an exacting standard under one roof. Keep the paragraph to two or three lines on desktop. The hero text is black on white where it sits outside the panel and white where it crosses dark imagery; never place body copy over a busy part of the placeholder.

## Filter bar

Between the hero and the works grid sits a filter bar that sticks to the top of the viewport once reached, remaining visible while the grid scrolls beneath it. It carries six small uppercase labels in a row — All, Campaign, Creative Factory, Tailor Made, Social, Activation — separated on desktop by thin vertical dividers, with a hairline rule beneath the whole bar. "All" rests in the active state. Hovering any label sweeps an underline in beneath it, matching the navigation treatment. The bar itself fades in once when it first enters view, over half a second. The bar is presentation only: no card is ever hidden, shown, or reordered by it, and the active state does not move. Its background is white so cards pass cleanly beneath it, and it carries no shadow.

## Works grid

The grid holds thirteen project cards. Each card is a tall or broad placeholder panel — still-image or film-poster in character — with small uppercase category labels above or below it and a project title in the condensed uppercase face. The thirteen fictional projects, with their categories, are:

1. Maison Verre — Orphée Colours Activation (Campaign, Activation)
2. Parfums de Lumière — Holiday 26 (Campaign, Tailor Made)
3. Atelier Roche — Holiday 26 (Campaign)
4. Aurelia Beauty — Holiday 26 Campaign (Campaign)
5. Maison Céleste — Reverso Time (Campaign)
6. Domaine Ravier — Always On (Social)
7. Yseult Beauty — Creative Content Factory (Creative Factory)
8. Prisme Beauty — Luna Carbon (Creative Factory)
9. Aurelia Beauty — Make-Up Look (Creative Factory)
10. Maison Vallon — Grand Prix Monaco (Creative Factory)
11. Lumière Paris — Mess With Lumière (Campaign)
12. Isolde Miyara — Sel d'Isolde (Campaign)
13. Susanne Kaufeld — Skin Ritual (Campaign)

Cards are arranged in an editorial rhythm rather than a uniform matrix: some span half the row, some a third, and heights vary so the grid feels like a magazine spread. Placeholder panels are labelled with a short worded description of the campaign imagery — a perfume flacon in amber light, a watch face in macro, a lipstick still life — and filled only from the palette tones. As each card scrolls into view it fades in slowly over 1200 ms with a soft symmetric ease, small delays of 0, 75, or 150 ms staggering neighbours; the media inside the card settles with its own quicker 400 ms opacity ease. Cards never scale, tilt, or lift on hover, and no play button, duration badge, or caption overlay appears on any card. Titles and category labels are plain text and do not link anywhere.

## Expertises

Below the grid, an expertises section opens with two stacked headings — "Our works" in a smaller mixed-case line and "expertises" large in the condensed face — followed by a short paragraph saying, in paraphrase, that every skill needed to imagine, produce, and finish a luxury campaign is gathered under one roof. Five service groups follow, each with a group heading in the condensed uppercase face, a hairline rule, and a plain list of services in small type:

- Brand and communication: brand strategy, brand platform, creative strategy, campaign development, global launches, integrated campaigns.
- Social and activation: social strategy, editorial strategy, influence, activations, cultural partnerships, entertainment, social content.
- Production and made-to-measure: production, content factory, live content production, AI production, AI workflows, talent sourcing and management.
- Post-production and 3D studio: AI experts, 3D studio, motion design, flame finishing, colour grading, beauty retouch, photo editing.
- Studio services: cyclorama stage, photo and film equipment, set building and storage, bespoke catering, rooftop and natural light, full production support.

The group headings and their accompanying label blocks rise and fade in over a full second as they enter view, staggered by delays stepping from 50 ms to 250 ms, while the hairline rules draw in over the same second with delays stepping from 75 ms to 475 ms. A single "See Expertises" link in small uppercase type closes the section; it is inert and carries the same hover underline as the navigation.

## Footer

The footer opens with the giant VELLMAR wordmark again, solid black, spanning the width of the page at the same poster scale as the top. Beneath it, two blocks sit side by side on desktop and stack on narrow screens. The first is headed "Contact Us" in small uppercase type and lists two fictional studio addresses — Vellmar Atelier, 14 Rue des Ateliers, Paris, France; and Studio V, 8 Rue Victor Lenoir, Valbrune, France — followed by the contact address studio@vellmar-atelier.example and a telephone number shown as plain text. The second block is headed "Follow Us" and lists two social links, Instagram and LinkedIn, as small uppercase text links pointing to .example addresses. Footer links take the same hover underline as the navigation. There is no copyright line beyond a single quiet line of small type if one is needed, no legal link farm, no newsletter field, and no back-to-top button. The page ends on white.

## §8A Motion Table

Rendered timings were captured at desktop 1440×900 and mobile 390×844; 136 animation-start events were recorded on desktop and 186 on mobile. Rendered values below take priority over any stylesheet-only figures. Anything not observed is written as not recorded.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Project card fade-in | Scroll into view | Works grid cards | 1200 ms | 0, 75, or 150 ms stagger | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered on both viewports: card opacity transitions at 1200 ms with the three delay steps as cards entered view during stepwise scrolling. |
| 2 | Card media settle | Scroll into view / hover pass | Film and image panels inside cards | 400 ms | 0 ms | cubic-bezier(0.65, 0, 0.35, 1) | Rendered repeatedly on both viewports (12 desktop, 48 mobile starts) on card media opacity. The exact split between scroll entry and hover was not isolated; do not invent a hover zoom from this. |
| 3 | Heading and label block reveal | Scroll into view | Section heading blocks and their label columns | 1000 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Rendered on both viewports: paired transform and opacity transitions, six blocks each, rising from a 50 px offset while fading in. |
| 4 | Expertise heading stagger | Scroll into view | Expertise group headings and side label rows | 1000 ms | 50–250 ms in 50 ms steps | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered on both viewports across the five groups, delays stepping per row. |
| 5 | Hairline rule draw-in | Scroll into view | Thin rules between expertise rows | 1000 ms | 75–475 ms in 75 ms steps | cubic-bezier(0.76, 0, 0.24, 1) | Rendered on both viewports: rule transform transitions with the stepped delays. |
| 6 | Filter bar fade-in | First scroll into view | Sticky filter bar | 500 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Rendered once per viewport on the filter bar's opacity. |
| 7 | Navigation underline sweep | Hover | Header navigation links | 500 ms | 0 ms | cubic-bezier(0.76, 0, 0.24, 1) | Rendered on desktop during the hover pass: underline pseudo-element transform transitions; origin flips between entry and exit. |
| 8 | Filter and label underline sweep | Hover | Filter labels and desktop label rules | 500 ms | 0 ms | cubic-bezier(0.83, 0, 0.17, 1) | Rendered on desktop during the hover pass: one-pixel rule transform transitions under labels. |
| 9 | Header slide away and return | Scroll direction change | Fixed header | 500 ms | 0 ms | cubic-bezier(0.25, 1, 0.5, 1) | Rendered on desktop: header top-position transitions, with the navigation container height easing over the same 500 ms and curve. |
| 10 | Menu overlay open and close | Menu button / close control | Full-screen menu (mobile) | 500 ms | not recorded | cubic-bezier(0.25, 1, 0.5, 1) | Rendered on mobile: menu and close controls were exercised and the navigation container transform eased over 500 ms. Per-link stagger inside the overlay was not isolated in the rendered capture. |
| 11 | Outlined button fill | Hover | Contact button and bordered links | 500 ms fill; 300 ms transform; 500 ms label colour | 0 ms | cubic-bezier(0.83, 0, 0.17, 1) fill; ease transform; cubic-bezier(0.22, 1, 0.36, 1) colour | Rendered on both viewports: a black fill panel scales up inside the bordered button while the label colour cross-fades. |
| 12 | Card image drift | Scroll into view | Still-image card panels (mobile) | 1000 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Rendered on mobile: image transform transitions as cards entered view. No equivalent was isolated on desktop; keep desktop images still. |
| 13 | Hero load-in | First load / reload | Hero panel | not recorded | not recorded | not recorded | Observed only: the hero area rests black for a few seconds while imagery loads, then resolves. No duration was measured; the panel appears in its final state. |
| 14 | Sticky statement and filter bar | Scroll | Hero statement line; filter bar | not recorded | not recorded | not recorded | Position behaviour, not an animation. Both hold their place while content scrolls beneath; no timing applies. |

No keyframe animation, marquee, carousel, parallax layer, cursor follower, or looping interface motion was recorded on either viewport. The only continuous motion in the reference is the muted hero film and the card films, which this build replaces with still placeholder panels.

## Responsive

Two rendered viewports ground this section: desktop 1440×900, where the page measured about 8376 px tall, and mobile 390×844, where it measured about 11091 px tall. Measured breakpoints in the reference stylesheet sit at 600 px and 1023 px maximum widths and 1024 px, 1400 px, 1640 px, and 1680 px minimum widths; treat the layout as fluid between them rather than designing for each step.

On desktop the navigation is split left and right with the menu button and outlined contact button present, the wordmark spans the width at poster scale, the filter bar shows dividers between labels, the works grid mixes half-row and third-row cards, the five expertise groups sit in columns with rules between rows, and the footer contact and social blocks sit side by side. On mobile the split navigation collapses behind the menu button, which opens the full-screen overlay with a close control; the wordmark and headings scale down with the viewport but keep their condensed uppercase character; the filter bar remains sticky with its labels in a single row; cards stack to a single column at full width; expertise groups stack with their rules; and the footer blocks stack beneath the giant wordmark. Card fade-ins, heading reveals, and the expertise stagger run at the same rendered durations on both viewports. Nothing in the rendered capture supports a tablet-specific layout, a horizontal scroll region, or a bottom navigation bar; do not invent any of them. Text never overlaps the sticky filter bar, and the giant wordmark never clips its own letters at any width.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, chat widget, or award badge anywhere.
- No video element, autoplay film, sound, or play button; all moving imagery is a labelled still panel.
- No working filter: the filter bar never hides, shows, or reorders a card.
- No working second page: works index, company, careers, and expertises pages are not built, and their links are inert.
- No contact form, booking flow, search field, or map anywhere on the page.
- No blog, news list, press section, team grid, client logo wall, testimonial, or pricing table.
- No carousel, marquee, parallax, cursor follower, preloader percentage, or page-transition curtain.
- No real photography, real client names, real addresses, or real social accounts; every name and contact is fictional and every external-looking link ends in .example.
- No dark mode, theme toggle, language switcher, or accessibility toolbar.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts from elsewhere. Use semantic landmarks — header, main, section, footer — with a single top-level heading for the hero statement and section headings in order. The giant wordmarks are text, sized fluidly with viewport-relative units so they span the width without clipping. Placeholder media are labelled panels filled only from the palette tones, each with a short worded description of the imagery it replaces, exposed as accessible text. Implement the reveals with an intersection observer adding a visible class once per element, using exactly the durations, delays, and easings in the motion table; elements must be fully readable if scripting never runs, so the hidden starting state is applied by script, not baked into the markup. The header slide responds to scroll direction with the recorded half-second ease and never traps focus. The sticky hero statement and sticky filter bar use plain sticky positioning. Hover underlines are scaled one-pixel rules with flipping transform origins. The menu overlay, if built, traps focus while open, closes on its close control and on the escape key, and returns focus to the menu button. Honour reduced-motion preferences by resting every element in its final state. Keep every link inert or pointing to an in-page anchor or a .example address.

## Verify

- The header shows Home, Works, and Expertises on the left; Company, Careers, and Contact on the right; a menu button; and an outlined contact button — and it slides away and returns on scroll over 500 ms.
- The VELLMAR wordmark spans the top of the page in solid black condensed uppercase, and repeats at the same scale in the footer.
- The hero is one labelled navy placeholder panel with no video element, carrying the sticky statement line, the future heading, and a two-to-three-line paraphrased paragraph.
- The filter bar sticks while scrolling, shows All, Campaign, Creative Factory, Tailor Made, Social, and Activation with All active, and selecting a label changes nothing in the grid.
- Exactly thirteen project cards appear with the fictional titles and categories listed, each a labelled placeholder panel, fading in over 1200 ms with 0, 75, or 150 ms stagger.
- Five expertise groups appear with their service lists, headings staggering in over 1000 ms and rules drawing in over 1000 ms, followed by an inert See Expertises link.
- The footer shows Contact Us with two fictional addresses and a .example contact address, and Follow Us with Instagram and LinkedIn text links.
- Only the six measured hex values appear anywhere in the build, and no real brand, domain, address, or font name appears outside the source reference.
- At 390 px wide the navigation collapses behind the menu button, cards and expertise groups stack, and nothing overlaps the sticky filter bar; at 1440 px wide the split navigation, editorial grid, and side-by-side footer blocks hold.
- With reduced motion requested, every element rests visible and still; with scripting disabled, the whole page is readable in its final state.
- No banner, popup, form, carousel, or second page exists anywhere in the build.
