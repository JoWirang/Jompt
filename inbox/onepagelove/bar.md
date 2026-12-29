---
title: Nocturne Room — A Late-Night Venue Beneath the Restaurant
sourceUrl: https://www.11elevenbar.com
siteType: Restaurant & Hospitality
author: tole
tags: late-night venue, scroll story, drinks list, reservations, dark editorial
---

# Nocturne Room — A Late-Night Venue Beneath the Restaurant

## Role

You are a front-end developer and interaction designer rebuilding a single, long, scroll-driven page for a fictional late-night room tucked beneath a fictional restaurant in the invented harbour city of Port Sable. The page is closer to a short film than to a conventional hospitality site: a black opening stage, a pinned origin story told one line at a time, an events announcement over a full-bleed photograph, a centred drinks list, a reservations scene floating over a scattered photo collage, and a flat clay-red contact finale. Reproduce the pacing, proportions, typography, colour blocking, and scroll choreography faithfully, with every name, place, price, and sentence replaced by the fictional material in this specification.

## Goal

Build one self-contained page that a visitor scrolls from top to bottom without ever meeting a conventional navigation menu. The opening screen must feel theatrical and quiet: darkness, a large centred wordmark, a horizontal procession of tall photographs, and two outlined actions near the bottom edge. Scrolling then shrinks the wordmark toward the top, peels the photographs away, and hands the visitor to a pinned story sequence. After the story, the page opens out into practical material — events, drinks, reservations, contact — while keeping the same restrained type, generous vertical space, and slow, scrubbed motion throughout. The finished page should read as an invitation to stay later than planned, not as a booking funnel with decoration attached.

## Rules

- Use only the fictional brand, people, places, drink names, ingredients, prices, and contact details given here. Invent nothing that resembles a real venue, a real city district, a real spirits label, or a real social account.
- Every photograph and moving image is a labelled placeholder box with a short caption describing the intended scene, for example "Placeholder: candlelit counter, guests in profile". Never hotlink, embed, or imitate real photography.
- Links use reserved example addresses only, such as `https://reserve.nocturne-room.example` and `hello@nocturne-room.example`. Never use a real domain, a real telephone number, or a real social handle.
- No tracking notice, permission panel, newsletter pop-up, age gate, chat widget, or promotional overlay of any kind.
- No top navigation, hamburger menu, footer sitemap, opening-hours table, map, review carousel, or online shop. If a component is not described below, it does not exist on this page.
- Motion is scroll-scrubbed and slow. Nothing bounces, spins, autoplays with sound, or loops for attention except the small sound-toggle equaliser described in the motion table.
- Sound is off by default and only ever starts from an explicit press of the fixed sound toggle. Provide the toggle as a visual control with an accessible label; do not attach any real audio file.
- Keep the page usable with a keyboard: visible focus outlines, a working skip control for the story sequence, and text that remains legible if animation is disabled or reduced motion is preferred.

# Replica Specification

## §1 Palette and type

The palette is measured and deliberately tiny. Use exactly these five colours and no others, apart from transparency applied to them:

| Role | Value | Where it appears |
| --- | --- | --- |
| Stage black | #000 | Page background, opening stage, events backdrop, drinks section, reservations backdrop |
| Paper white | #fff | Primary text on black, hairline outlines, progress rail fill, button borders |
| Soft off-white | #f7f7f7 | Story lines and the story skip control, slightly gentler than pure white |
| Espresso brown-black | #221514 | Story section background, with a translucent wash of the same tone over its photograph |
| Clay red | #c5554a | The entire final contact section, edge to edge |

Photograph placeholders sit inside these colour fields, so give them muted, desaturated fills derived from the palette at low opacity, with their captions in small italic type. Do not introduce gold, neon, gradients of colour, or drop shadows. The single permitted gradient is a transparent-to-black fade at the foot of the drinks list, easing that section into the scene below it.

Typography is one humanist sans-serif family with gently flared terminals, used at regular weight only, with a true italic companion. Headings are never bold and never condensed; their authority comes from size, spacing, and isolation. The root size is set so that one rem equals ten pixels, and the measured scale is small and calm: section headings and story lines at 2.4rem with a line-height of 1.1 and slightly tightened letter-spacing; body copy at 1.6rem with a line-height of 1.32; drink names at 2rem; drink prices at 1.4rem, raised beside the name; the story skip control at 1.3rem, uppercase, with wide 0.12em letter-spacing. Button labels are 1.6rem uppercase with a line-height of one. Italic is reserved for ingredient lines, the events follow-up line, and placeholder captions. Text is centred almost everywhere; there is no left-aligned column anywhere on the page. Keep line lengths short — the story column never exceeds about 60rem, and the reservations heading wraps inside roughly 30rem on wide screens.

## §2 Fixed furniture: wordmark, sound toggle, progress rail

Three elements float above the scrolling page. First, the wordmark: a simple typographic lockup reading "NOCTURNE" over "ROOM" in spaced capitals, drawn as text or inline vector shapes inside a placeholder-free mark. On wide screens it begins dead centre of the opening stage, up to about 27.6rem tall, and as the visitor scrolls through the first viewport it travels upward, settling near the top at about 6rem from the edge and shrinking to roughly 10rem tall, where it remains for the rest of the page. On narrow screens it starts near the top already, centred, at the smaller size. It is decorative once shrunk; it is not a home link and never gains a background panel.

Second, the sound toggle: a fixed square outline button, 4.8rem on each side, pinned to the lower-left corner — 2.4rem from each edge on small screens, 6rem on wide screens. Inside it, a speaker glyph drawn with thin strokes and three short vertical strokes of increasing height. In its resting state a diagonal slash crosses the glyph and the strokes sit at low opacity. When pressed, the slash fades away and the three strokes pulse in sequence like a tiny equaliser. The button border is a one-pixel white hairline; on hover the whole control softens slightly in opacity, and keyboard focus draws a two-pixel outline offset from the square.

Third, the progress rail: a one-pixel vertical line fixed at the right edge, 1.8rem in from the side, vertically centred, no taller than half the viewport or 16rem, whichever is smaller. Its track is white at very low opacity and its fill is solid white scaling from the top. It is invisible during the opening stage and fades in only while the pinned story sequence is active, reporting progress through that sequence, then fades out again. It never accepts pointer input.

## §3 Opening stage

The first section is exactly one viewport tall, black, overflow hidden, with its contents centred. Behind everything sits a full-bleed moving-image placeholder labelled "Placeholder: slow pan across a dim room, glassware catching low light", initially transparent and fading in over three seconds once the page settles; a still photograph placeholder beneath it guarantees the stage never looks empty. In front of that, a horizontal procession of eight tall portrait photograph placeholders stands in a single row, each clipped to a narrow upright rectangle, separated by a consistent gap of about 3.6rem, with a wider empty spacer of roughly 16rem at the centre where the wordmark sits, so the procession reads as two groups of four flanking the name. The placeholders show, in order: a doorway with warm light spilling out; hands resting on a dark counter; a coupe glass against black; a guest laughing in profile; shelves of bottles in shadow; a musician's hands; a tiled wall with a single sconce; and coats hanging in a narrow hall.

Near the bottom edge, centred, sit two outlined rectangular actions with a 1.6rem gap: "Reserve a Table" and "See the Drinks". Each is a hairline white border with generous padding, an uppercase label, and a per-character rollover on hover described in the motion table. There is no headline, strapline, scroll arrow, date, or address on this stage; the wordmark and the photographs carry it. As the visitor begins to scroll, the whole stage content drifts downward slightly while the photograph placeholders are clipped away from the bottom upward in mirrored pairs from the outside in, each rising as it disappears, and the two actions lift a little and fade out. The effect is a curtain being taken apart piece by piece rather than a page simply scrolling away.

## §4 The origin story

The story section sits on the espresso brown-black ground. A full-bleed photograph placeholder — "Placeholder: empty dining room after service, chairs turned, one lamp still lit" — fills the section under a translucent wash of the same espresso tone, and the section pins to the viewport while the visitor scrolls through an extended track, so the room itself stays still and only the words move. One line at a time appears in the centre, in soft off-white, at heading size, centred within a column of about 52rem on small screens and 60rem on wide screens. Each line rises a short distance as it fades in, holds, then continues rising as it fades out, replaced by the next. The fictional lines, in order, are:

- "Supper was never supposed to outlast the candles."
- "When the restaurant upstairs first opened, the same thing kept happening."
- "Late in the evening the tables emptied, yet nobody reached for a coat."
- "People stayed."
- "Another bottle was opened."
- "Chairs were drawn closer together."
- "Everyone drifted toward the counter."
- "The room quietly changed its shape."
- "By midnight it felt like somewhere else entirely."
- "Looser."
- "Warmer."
- "More awake."
- "It was no longer supper."
- "It was the beginning of the night."
- "So the room downstairs was given a name of its own."
- "Not before the meal."
- "Not after the party."
- "The turning point between them."
- "Nothing about it was planned."
- "It was simply noticed."

A quiet "Skip the Story" control sits at the bottom centre of the pinned section, small, uppercase, widely tracked, at reduced opacity until hovered or focused. Pressing it smooth-scrolls past the story track to the events section over about two seconds. The progress rail at the right edge fills in step with the lines. After the final line, the section releases and the page continues normally; the last line lingers a beat longer than the others before the release.

## §5 Events announcement

The events section is a full-viewport black stage with a single full-bleed photograph placeholder behind the text: "Placeholder: small stage corner, microphone stand, audience silhouettes". The photograph is scaled slightly larger than its frame and drifts vertically at a different rate from the scroll, producing a gentle parallax. Centred over it, a heading at 2.4rem reads "Evenings, Coming Soon", and beneath it one italic line: "Follow along on our photo feed or our social page for the first dates." The words "photo feed" and "social page" are underlined links with a small underline offset, pointing to reserved example addresses, softening in opacity on hover. Nothing else appears here: no calendar, no ticket button, no performer names, no dates. The restraint is the message — the room is announcing that something is coming, not selling it yet. On narrow screens the section keeps its full height and the heading wraps to two centred lines.

## §6 The drinks list

The drinks section returns to plain black with very generous top padding — roughly 24rem — so the list arrives slowly after the events photograph, and side padding of about 3.6rem. A large parent-restaurant mark, drawn as spaced capitals reading "MAREN'S", sits absolutely positioned behind the upper part of the section at low presence, partially cropped by the section edge, as a watermark rather than a heading. The visible heading is "Drinks" in uppercase at 2.4rem, centred. Below it, ten fictional drinks are listed in a single centred column with about 3.6rem between entries. Each entry is a name at 2rem with its price in smaller type beside it, and one italic ingredient line underneath at 1.6rem. The list, with invented names, ingredients, and prices, is:

- **Velvet Hour — 18.** Sparkling wine, passion fruit, white chocolate, mint.
- **Paper Moon — 14.** Clear spirit, exotic fruit, yoghurt, vanilla.
- **Green Room — 16.** Botanical spirit, cucumber, green pepper, chives.
- **Cinder — 16.** Smoked spirit, coffee, cinnamon, orange oils.
- **Low Tide — 17.** Sea-herb spirit, thyme, tart red fruit, soft cheese wash.
- **Orchard Smoke — 18.** Aged spirit, pear, lapsang tea, blossom honey.
- **Salt Meridian — 17.** Dark rum, pineapple, apricot, toasted coconut.
- **Night Garden — 18.** Agave spirit, strawberry, basil, black pepper.
- **First Frost — 15.** Citrus spirit, beetroot, pomegranate, grapefruit soda.
- **Amber Static — 19.** Whisky, fig, mango, fortified wine.

Prices are plain numerals with no currency symbol, exactly as a printed list in the room might show them. There are no photographs of drinks, no tasting notes beyond the ingredient line, no dietary markers, and no ordering controls. At the foot of the section a sticky transparent-to-black fade, about 24rem tall, softens the transition into the reservations scene.

## §7 Reservations over the collage

The reservations section is a tall scroll track — about three viewport heights — with a pinned stage inside it. Seven photograph placeholders are scattered across the stage at deliberately uneven positions and sizes, expressed in viewport units: one large central image around 40vw wide and 34vh tall beginning a third of the way down; a tall image at the upper left; one dropping from the very top near the centre-left; a small portrait at the upper right; a wider image mid-right; and two along the bottom, left and centre-right. Their captions suggest fragments of an evening: a table being set, a hand on a door handle, ice in a mixing glass, a singer mid-phrase, friends leaning in, a coat check ticket, and the street outside at night. As the visitor scrolls through the track, every placeholder scales up from its resting size — the central one growing most and rising above the others — while a centred text block scales up from slightly small and fades in over them: a heading reading "Tables at Maren's and the Nocturne Room can be reserved online." followed by a smaller line, "For larger parties or particular requests, write to us and we will help." and one outlined action, "Reserve a Table", using the same character-rollover treatment as the opening actions and pointing to a reserved example address. The text block ignores pointer input except on the action itself, so scrolling never snags on it. Leaving the section, the whole stage drifts upward slightly and dims, handing over to the red finale.

## §8 Contact finale

The final section is a full viewport of flat clay red, edge to edge, with no photograph and no border. Centred in it, a column with about 2.4rem between items: a heading "Find Us" at 2.4rem in white; an underlined telephone line showing the fictional number "+00 20 7946 0300"; an underlined email line, "hello@nocturne-room.example"; and an uppercase underlined line reading "Reserve Online" pointing to the reserved example address. Near the bottom edge, centred, a row of two uppercase underlined social links — "Photo Feed" and "Social Page" — separated by about 1.6rem, also pointing to reserved example addresses. All links soften to half-opacity white on hover with a short colour transition. There is no address block, no opening hours, no copyright line, no credits, and no back-to-top control; the red field and the handful of lines are the entire ending, and the fixed wordmark and sound toggle remain visible above it.

## §8A Motion Table

Every duration and easing below was measured from the rendered page or its styles and scripts. Scroll-scrubbed rows are driven by scroll position, so their timeline values are relative units rather than wall-clock time; where no duration could be measured, the row says so instead of inventing one.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page settles | Opening moving-image placeholder | Opacity fades from transparent to full over the still image | 3000 ms | cubic-bezier(0.5, 0, 0, 1) | Rendered, confirmed in styles |
| Scroll through first viewport | Wordmark | Travels from centre to top edge while shrinking from about 27.6rem to 10rem tall | Scrubbed; wall-clock not recorded | power2.inOut | Script literal |
| Scroll through first viewport | Opening stage content | Drifts downward about 20rem as the stage leaves | Scrubbed; wall-clock not recorded | Linear | Script literal |
| Scroll through first viewport | Opening actions | Rise slightly and fade out | Scrubbed; wall-clock not recorded | power2.inOut | Script literal |
| Scroll through first viewport | Photograph procession | Mirrored pairs clip away from the bottom upward while rising about 34rem; inner images scale to 1.2 | Scrubbed timeline of 3 and 2 relative units; wall-clock not recorded | power1.inOut for clipping, linear for scaling | Script literal |
| Narrow viewport, idle | Opening procession container | Very slow continuous drift loop | 48000 ms, repeating | Linear | Rendered on mobile only; desktop equivalent not recorded |
| Scroll through pinned story | Each story line | Rises 48px while fading in, then rises a further 48px while fading out | 480 ms in, 520 ms out, inside a scrubbed timeline | power2.out in, power2.in out | Script literal |
| Story active | Progress rail | Fades in, fill scales from the top with story progress, fades out after | 350 ms for opacity and visibility | ease | Rendered and styles |
| Hover or focus | Story skip control | Opacity rises from 0.65 to full, colour firms | 350 ms | ease | Rendered and styles |
| Press | Story skip control | Smooth-scrolls past the story track | 2000 ms | Exponential ease-out | Script literal |
| Scroll through events | Events photograph | Parallax drift, scaled to 1.08, moving between −12 and +12 percent vertically on wide screens, −8 and +8 on narrow | Scrubbed; wall-clock not recorded | Linear | Script literal |
| Hover | Events social links | Opacity softens to 0.8 | 300 ms | ease | Rendered and styles |
| Scroll through reservations track | Seven collage placeholders | Each scales up from rest, the central image most, inside a pinned stage | Scrubbed timeline of 1 relative unit; wall-clock not recorded | Linear | Script literal |
| Scroll through reservations track | Reservations text block | Scales from 0.7 to full while fading in | Scrubbed timeline of 1 relative unit; wall-clock not recorded | power2.out | Script literal |
| Leaving reservations | Whole reservations stage | Drifts up 8 percent and dims to 0.3 opacity | Scrubbed; wall-clock not recorded | Linear | Script literal |
| Hover | Outlined actions, per character | Each character rolls upward by one line height, staggered left to right | 500 ms per character, 10 ms stagger between characters | ease | Rendered and styles |
| Hover | Contact and social links | Colour softens toward half-opacity white | 300 ms | ease | Rendered and styles |
| Hover or press | Sound toggle | Whole control and its glyph soften or firm in opacity; border colour shifts | 250 ms | ease | Rendered and styles |
| Sound on | Sound toggle strokes | Three vertical strokes pulse in sequence, scaling and brightening | 900 ms per cycle, repeating, delays of 0, 120, and 240 ms | ease-in-out | Rendered, confirmed in styles |
| Sound toggled | Sound toggle slash | Slash fades in or out | 200 ms | ease | Rendered and styles |
| Any | Page transitions between sections | No route change exists; section handovers are the scroll effects above | Not recorded | Not recorded | Single page only |

Two further easing curves are defined in the styles — cubic-bezier(0.8, 0, 0, 1) and cubic-bezier(0.43, 0.195, 0.02, 1) — but no element was observed using them, so do not assign them to anything. Respect reduced-motion preferences by replacing scrubbed travel with simple opacity changes and showing story lines as a static centred list.

## Responsive

Two measured breakpoints organise the layout: 700px and 1024px. At and above 1024px, the wordmark starts centred and large, the story column widens to about 60rem, and the sound toggle sits 6rem from the corner. Below that width, the wordmark starts near the top at its small size, the story column narrows to about 52rem with 2.4rem side padding, and the toggle moves to 2.4rem from the corner. At and above 700px the events section clips its overflow and locks to exactly one viewport height, and the reservations heading is capped near 30rem wide; below 700px the events section may grow taller than the viewport rather than crop its text. The opening procession, the collage positions, and the drinks column are all sized in viewport or rem units and compress continuously rather than rearranging into grids: on a narrow phone the procession placeholders become slim vertical strips either side of the wordmark, the collage keeps its scattered overlap with smaller images, and the drinks list stays a single centred column with the same spacing. Both a wide desktop viewport and a narrow phone viewport were exercised for this specification and the full sequence — opening, story, events, drinks, reservations, contact — completed in each; intermediate tablet widths follow the same two breakpoints and were not separately verified, so treat exact mid-width proportions as following the rules above rather than as measured fact. Text never drops below 1.3rem, tap targets for the outlined actions and the sound toggle stay at least 4.8rem in their smaller dimension, and nothing requires horizontal scrolling at any width.

## What does not exist

There is no navigation menu, header strip, or footer. There is no address, map, opening-hours listing, dress code, age policy, or frequently-asked-questions block. There are no performer biographies, event dates, ticket prices, or booking calendar; reservations leave the page through a single outbound action. There is no food menu, wine list, or merchandise. There are no testimonials, press quotes, ratings, or social feeds embedded in the page. There is no search, filter, account, loyalty scheme, gift-card flow, or newsletter form. There is no tracking or permission interface of any kind. If the build seems to need one of these, it has drifted from the specification.

## Build

Build a single page with semantic sections in the order given: opening stage, story, events, drinks, reservations, contact, plus the three fixed elements. Use a scroll-animation approach that supports pinning and scrubbing for the story and reservations tracks, smooth scrolling for the skip control, and plain style transitions for hovers and the sound toggle. Keep the wordmark, sound toggle, and progress rail outside the scrolling sections so they persist. Represent every photograph and the opening moving image as a labelled placeholder box with the captions specified, sized and positioned exactly where the real media would sit, including the procession of eight, the story backdrop, the events backdrop, and the seven scattered collage pieces. Set the root font size so one rem equals ten pixels, apply the five measured colours, and set type in a humanist sans-serif with a true italic at regular weight only. Wire the outlined actions, social links, telephone, and email to the fictional details and reserved example addresses given. The sound toggle must be a real button with an accessible pressed state and label, changing only its own appearance. Ensure the story can be skipped by keyboard and that every interactive element shows a visible focus outline. Do not add analytics, embeds, external fonts beyond a generic system stack, or any third-party widget.

## Verify

Check the finished page against this list. The opening stage fills the viewport, shows eight portrait placeholders flanking a centred wordmark with two outlined actions near the bottom, and contains no headline or navigation. Scrolling shrinks the wordmark to the top, clips the procession away in mirrored pairs, and fades the actions out. The story pins, shows one centred line at a time in the order given, fills the right-edge progress rail, and its skip control lands on the events section. The events section shows one heading and one italic line over a parallax placeholder. The drinks section lists ten centred entries with prices and italic ingredient lines on black, under the faint parent mark. The reservations stage pins while seven scattered placeholders scale up and the text block fades in, and its action is the only clickable element in that block. The contact finale is a full viewport of clay red with the heading, telephone, email, reserve line, and two social links, and nothing else. Hovering an outlined action rolls its characters upward in stagger; the sound toggle pulses its three strokes only after being pressed. Colours match the five measured values with no additions, type stays at regular weight in the sizes specified, and no real brand, place, price, handle, or address appears anywhere. Finally, resize to a narrow phone width and confirm the sequence still completes without horizontal scrolling, overlapping text, or unreachable controls, and enable reduced motion to confirm the story remains readable as static text.
