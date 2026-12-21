---
title: Tavin Marlo
sourceUrl: https://gavril-portfolio.vercel.app/
siteType: Portfolio
author: tole
tags: portfolio, product-design, split-layout, pinned-column, case-studies
---

# Tavin Marlo

## Role

You are a front-end developer building a single-page portfolio homepage for Tavin Marlo, a fictional product designer and art director based in Lyon, France. The page is a quiet two-column split: a narrow white introduction column stays pinned on the left while a tall column of eight large project cards scrolls past it on the right, followed by a short story-and-recognition block, a social row, and a small footer column. The whole page is restrained, mostly white and warm off-white, with black text, soft grey captions, and colour arriving only inside the project imagery. Build exactly what is specified here and add nothing that is not specified: no extra sections, no extra navigation, no invented project pages, and no decorative motion beyond the one measured pill transition described in the motion table.

## Goal

One self-contained homepage that lets a visitor read who Tavin is without ever losing sight of him while browsing the work. The pinned left column carries the giant lowercase wordmark, the role line, a short introduction, an availability note, a contact pill, a scroll hint, the selected-work count, and a CV pill. The scrolling right column carries eight numbered project cards in a fixed order, each a large rounded-corner image with a caption bar beneath it and a small pill-shaped "Learn More" link. After the eighth card the visitor reaches "The Story Behind", a recognition list, four social links, and a two-line footer. Every image is a labelled placeholder panel; load nothing external.

## Rules

- Use only the fictional person, projects, places, copy, and contact details written in this prompt. Do not substitute real names, real brands, or real destinations.
- Keep the palette to the five measured colours in the palette section; do not add further hex values. The muted colours inside project imagery are described in words only and are placeholder panels, not palette colours.
- Motion must follow the measured values in the motion table. The only rendered transition observed is the project pill background change at 200 ms with ease, observed on the small-screen pass. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- The pinned left column is a layout effect, not a timed animation: it stays in place while the right column scrolls, with no duration, delay, or easing assigned to it.
- A second measured stylesheet duration and easing exist but could not be mapped to any element; do not assign them to anything. They are recorded in the motion table as unmapped and must stay unmapped.
- Respect reduced-motion preferences: remove the pill transition entirely and present every image and caption in its settled state at once.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@tavin-marlo.example. The "Learn More" pills, the social links, and the CV pill are inert anchors; they must not navigate to any real external destination.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project cover image".
- No consent overlay, no newsletter form, no chat widget, and no audio or video anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- White #fff: the pinned left introduction panel, the pill buttons, and the caption bars beneath each project image.
- Warm off-white #f2f2f2: the page background behind the scrolling right column and the softest surface tone on the page.
- Pale grey #ececec: placeholder fill behind project images while they settle, and quiet panel separation.
- Light grey #e6e6e6: thin borders around the white pill buttons and hairline dividers between caption elements.
- Black #000: the giant wordmark, headings, body text, and pill labels.

No accent colour exists in the stylesheet; all stronger colour lives inside the project imagery itself. Those image colours are described in words only: muted sage green, pale peach, pale blue-grey, and warm grey, rotating from card to card. Soft grey is used for secondary captions and quiet meta text, also described in words rather than as an extra hex value. Do not invent a brand accent, a link colour, or a hover colour beyond a background shift between the measured greys and white.

Typography by character only, with no named fonts: a very heavy, tight, lowercase rounded sans-serif for the giant "tavin" wordmark, set so large that it dominates the pinned column; a small plain sans-serif for the introduction, captions, and body text; a small bold sans-serif for section labels such as the selected-work heading and the story heading; and a monospace character for small meta details such as the project numbers, years, and counts, giving the page a faint technical register against the rounded wordmark. Corners are generously rounded on project images, fully round on pills, and square on the two main columns. Type sizes step down in clear tiers: wordmark first, then role line, then introduction, then captions and meta smallest.

## Top bar

A slim top bar introduces the page with the single line "Tavin Marlo — Product Designer & Art Director, Lyon". It is plain text on the page background, small and quiet, with no navigation menu, no search, no language switcher, and no call-to-action button competing with it. The top bar does not stick, shrink, or change colour on scroll; any such behaviour is not recorded, so keep it static. Its only job is to name the person, the discipline, and the city before the two-column split begins.

## Pinned introduction column

The left column is narrow, white, and pinned: as the visitor scrolls through the project cards, this column stays fixed on screen while everything to its right moves. From top to bottom it contains, in this order:

- The giant lowercase wordmark "tavin", very heavy and tight, filling the width of the column.
- The role line "Product Designer & Art Director".
- The location line "Based in Lyon, France — designing digital products for the world."
- The introduction paragraph: "I design premium interfaces and brands for ambitious startups and global teams — transforming complex ideas into elegant, user-centered products."
- The availability note "Available for freelance", set small and plain.
- A white pill button with a thin grey border labelled "Get in touch", pointing to hello@tavin-marlo.example.
- The scroll hint "Scroll", indicating that the work column moves.
- The section label "Selected Work (8)".
- The meta line "More than 20 projects · 4 countries".
- A white pill button with a thin grey border labelled "Download CV". No CV file exists in this build; the pill is an inert anchor and must not download anything.

The column reads as a fixed identity card: name, role, place, pitch, availability, contact, and counts, always visible beside whichever project the visitor is looking at. On small screens this column stops being a side column and becomes the opening block of a single stacked column, with a smaller wordmark variant at the top; the exact stacking order beyond introduction-first is not recorded, so keep the same top-to-bottom order.

## Selected work — the scrolling column

The right column is a vertical stack of eight project cards on the warm off-white background. Each card has the same anatomy: one large rounded-corner project image, shown as a labelled placeholder panel in one of the muted image tones, and directly beneath it a white caption bar. The caption bar carries the two-digit project number, the project name, a short descriptor, and the year on the left, and a small white pill with a thin grey border labelled "Learn More" on the right. The pill is an inert anchor in this build. Cards are separated by generous vertical breathing room, and the column scrolls natively; there is no carousel, no grid toggle, no filtering, and no pagination.

The eight cards appear in exactly this order, with exactly this caption copy:

1. "01 Sipwell — App Vision — 2025", placeholder image in muted sage green.
2. "02 Basketly — The New Way to Shop — 2025", placeholder image in pale peach.
3. "03 Scribble — Design System — 2024", placeholder image in pale blue-grey.
4. "04 Calmora — Wellbeing App — 2024", placeholder image in warm grey.
5. "05 Counterpoint — Fast Food Counter — 2024", placeholder image in muted sage green.
6. "06 Vitalis — Wellness Platform — 2023", placeholder image in pale peach.
7. "07 Fernway — Brand Evolution — 2023", placeholder image in pale blue-grey.
8. "08 Slicehouse — Mobile App — 2023", placeholder image in warm grey.

On load, each project image appears after a brief grey placeholder state; the placeholder panel is visible first and the image settles into it. The timing of that settle is not recorded, so present the placeholder and the settled image without inventing a fade duration. No project descriptions, client names, outcome metrics, or case-study text appear on the cards beyond the caption line and the pill; do not add any.

## Project card anatomy

Each card is deliberately plain so the imagery carries the colour. The image panel has rounded corners on all four sides and a consistent wide aspect across all eight cards. The caption bar sits flush beneath it as a white strip, visually attached to the image rather than floating over it. The number is set in the small monospace character, the project name in the small bold sans, the descriptor and year in the small plain sans with soft grey for the quieter parts, separated by em dashes exactly as written in the card list. The "Learn More" pill is small, white, fully rounded, thin grey border, black label. Hovering or focusing the pill shifts its background between the measured light greys and white over 200 ms with ease; that background transition is the one rendered motion observed on this page, recorded on the small-screen pass. No image zoom, card lift, shadow growth, arrow slide, or caption movement was observed, so none may be added.

## The Story Behind

After the eighth project card, the scrolling column reaches a text block headed "The Story Behind", with the supporting line "The story behind the designs". Beneath it sits a short recognition list of three items, in this order: "Design awards", "Best in class", and "Honorable Mention". The block is typographic only: no portrait photograph, no biography paragraphs, no timeline, no client logos, and no award badges or seals. Keep the heading in the small bold sans used for section labels, the supporting line in the small plain sans, and the three recognition items as a plain stacked list with hairline separation. Any entrance motion for this block is not recorded; it simply arrives with the scroll.

## Social row

Below the story block, a single row of four text links: "Professional profile", "Portfolio gallery", "Design community", and "Email". The first three are inert anchors pointing to .example addresses; "Email" points to hello@tavin-marlo.example. They are plain text links in the small sans, evenly spaced in one row on wide screens and allowed to wrap on narrow screens. No icons, no follower counts, and no external destinations. No visible hover change for these links was verified; keep them still on hover apart from a standard focus outline for keyboard users.

## Footer column

The page closes with a small footer column of two lines: "© 2025 Tavin Marlo — Lyon, France" and "Designing products, telling stories." There is no sitemap, no newsletter signup, no back-to-top button, and no legal link row. The footer sits at the end of the scrolling column after the social row; there is no separate full-width footer band beyond the last project area. Keep both lines small, black on the warm off-white background, with the second line allowed to sit in soft grey.

## Layout and scroll behaviour

The defining layout behaviour is the split itself: a narrow pinned introduction column on the left and a long scrolling work column on the right, under a slim static top bar. Scrolling is plain native scrolling; the pinned column holds its position through the full height of the work column, the story block, the social row, and the footer, so the wordmark and contact pill remain visible at every scroll depth. Reloading the page preserves the scroll position rather than resetting to the top. There is no scroll-jacking, no horizontal scrolling, no progress bar, no section snapping, and no parallax. The desktop page is tall — roughly six and a half viewport heights of scrolling content — while the small-screen page is roughly three and three-quarter viewport heights, because the cards become shorter relative to the screen. Those proportions are guidance for card sizing, not pixel targets.

## Interaction states

Interactive elements are few and quiet. "Get in touch" is a mail link to the .example address. "Download CV" is inert. Each "Learn More" pill is an inert anchor whose only behaviour is the measured 200 ms ease background transition on hover or focus. The four social links are inert .example anchors with no verified hover change. Keyboard focus must be visible on every pill and link, using a clear outline in black. Nothing opens a modal, drawer, dropdown, tooltip, or overlay. There is no form anywhere on the page, so there are no validation states, success messages, or error messages to build.

## Content tone and accessibility

The copy voice is short, confident, and plain: one role line, one location line, one two-clause introduction, and then numbers. Nothing on the page explains process, lists services, quotes clients, or argues for the work at length; the eight captions and the three recognition items carry the proof. Preserve that restraint exactly — do not add a services list, a process section, a testimonial, or a longer biography to fill space, because the emptiness around the cards is part of the design. The pinned column must remain readable at every scroll depth, so its text keeps full black on white with no transparency, blur, or overlap from the scrolling column. Caption text stays small but never below a comfortable reading size, the soft grey meta text is reserved for genuinely secondary details such as years and counts, and every pill label is black on white. Placeholder panels announce what belongs in them in visible text, so the page makes sense with images absent, and each card's caption remains meaningful without its image. Focus order follows the visual order: contact pill and CV pill in the introduction column, then each "Learn More" pill in card order, then the social links. On narrow screens the same order holds in the single stacked column, and the wordmark scales down rather than cropping.

## §8A Motion Table

Rendered timings first, then measured stylesheet values that could not be mapped. The small-screen rendered pass recorded repeated background-colour transitions on the project "Learn More" pills at 200 ms with ease. The desktop rendered pass recorded no animation events at all, even though the same pill rule exists in the stylesheet; the table therefore credits the pill transition as rendered on small screens and stylesheet-measured for desktop, and invents nothing for the desktop pass. No load sequence, scroll reveal, image zoom, or hover movement was verified on either pass.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover or focus | "Learn More" pill | Background colour shifts between light grey and white; rendered repeatedly on the small-screen pass | 200 ms | ease |
| Hover or focus | "Learn More" pill, desktop | Same background rule present in the stylesheet; no event rendered on the desktop pass | 200 ms, stylesheet-measured only | ease |
| Load | Project images | Images appear after a brief grey placeholder state | not recorded | not recorded |
| Scroll | Pinned introduction column | Column stays fixed while the work column scrolls; layout effect, not a timed animation | not recorded | not recorded |
| Hover | Social links | No visible change verified | not recorded | not recorded |
| Hover | "Get in touch" and "Download CV" pills | No visible change verified beyond the shared pill background rule | not recorded | not recorded |
| Scroll into view | Story block, social row, footer | Blocks arrive with native scroll; no reveal verified | not recorded | not recorded |
| Unmapped | Unknown stylesheet element | A second measured duration exists in the stylesheet but matches no observed element; do not assign it | 600 ms, unmapped | cubic-bezier(.2,.7,.2,1), unmapped |

The unmapped 600 ms duration and its cubic-bezier(.2,.7,.2,1) easing are recorded here only so they are not lost; they must not be attached to the pill, the images, the pinned column, or any other element. If an element is not listed in this table, it does not move.

## Responsive

Rendered and measured at 1440 by 900 desktop and 390 by 844 mobile. At desktop size the two-column split holds, the introduction column is pinned, the wordmark uses its large desktop variant, and the page scrolls to roughly 5944 px of content height. At mobile size the layout becomes a single stacked column: a smaller wordmark variant at the top, the introduction block first, then the eight project cards at full width with their caption bars and pills, then the story block, social row, and footer, at roughly 3127 px of content height. The pill background transition was rendered on the mobile pass, so it must exist on small screens as a tap or focus state as well as hover. Exact breakpoints between the two measured sizes are not recorded; choose a single sensible breakpoint where the pinned column unpins and stacks above the work, and do not claim pixel-level fidelity at intermediate widths. At 390 px there must be no horizontal scrolling, captions must not overflow their bars, and the pill must remain tappable beside the caption text or wrap beneath it cleanly.

## What does not exist

- No individual project or case-study pages; every "Learn More" pill is inert.
- No CV file; the "Download CV" pill downloads nothing.
- No navigation menu, search, language switcher, or account area.
- No biography, portrait, timeline, client logo wall, testimonial, or statistics section.
- No contact form, newsletter signup, booking flow, shop, or pricing.
- No real photography, renders, logos, or external media; labelled placeholders only.
- No video and no audio anywhere.
- No load sequence, scroll reveal, parallax, carousel, filtering, or pagination.
- No invented timing for the image placeholder settle, the social-link hover, or the unmapped stylesheet duration.

## Build

One self-contained page with semantic landmarks: a header for the top bar, an aside for the pinned introduction column, a main region for the scrolling work column with one article per project card, and a footer for the closing lines. Use CSS custom properties for the five measured colours, a sticky or fixed position for the introduction column on wide screens, fluid type for the wordmark so it fills its column without overflowing, and a single breakpoint that stacks the columns on narrow screens. The pill transition is a plain background-colour transition at 200 ms ease, removed under reduced-motion preferences. Placeholder panels are labelled in text and carry text alternatives. Every link is an in-page anchor or an .example address, focus states are visible, and nothing loads from outside the file.

## Verify

Wordmark "tavin" giant, lowercase, and pinned beside every card on desktop; introduction, availability, contact pill, scroll hint, "Selected Work (8)", meta line, and CV pill all present in order; eight cards in the exact numbered order with exact caption copy and rotating muted placeholder tones; story block with its three recognition items; four social links; two-line footer. Pill background transitions at 200 ms ease and nothing else moves; the 600 ms unmapped value is assigned to nothing; only five hex values appear; no external media, real names, or real destinations; .example addresses only; reduced motion fully still; 390 px layout stacked with no horizontal scrolling.
