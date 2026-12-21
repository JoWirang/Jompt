---
title: Marigold Folk Studio
sourceUrl: https://www.dopefolk.co.uk/
siteType: Studio
author: tole
tags: single-screen, floating-cards, pill-controls, minimal-studio, project-scatter
---

# Marigold Folk Studio

## Role

You are a front-end developer building a tiny two-view site for Marigold Folk Studio, a fictional one-person web design studio. The first view is a single screen with no scrolling content beyond it: a small centred logo mark at the top, one large central statement, nine colourful floating project cards scattered at varied angles around the headline, and two pill controls centred along the bottom. The second view, reached from the light bottom control, is a plain centred column with a back control, three headed blocks covering studio rules, a working process, and past clients, and a dark message control closing the page. Build both views in one self-contained page, switching between them plainly. Add nothing beyond this specification — no navigation menu, no footer, no pricing table, no case-study pages, no blog, and no contact form.

## Goal

One self-contained page that feels like a confident studio calling card: a clean white ground, black text, one bright yellow accent, and colour supplied almost entirely by the nine project cards floating around a single sentence. Copy is short, plain, and warm, in English throughout. Every project card is a labelled placeholder panel described in words, because no real project imagery, video, logos, or client marks are embedded. Motion is recorded honestly in the motion table: the measured entrance fades are used exactly, and where nothing was measured the element rests in its final readable state or changes plainly with no invented timing. Load nothing external and play no audio or video.

## Rules

- Use only the fictional studio name, project names, client names, and copy written in this prompt. No real brand, client, person, or place name appears anywhere in the build.
- Keep the palette to the measured hex values listed in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet or served animation values. Where a duration is marked not recorded, keep that element static or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every element settled in its final position at once, with no fade, scale, or rotation entrance.
- All links point to in-page anchors, switch between the two views, or point to addresses ending in .example. The contact address is hello@marigold-folk.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: colourful homepage screenshot for a bakery brand".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The nine cards never form a grid on wide screens: they scatter and overlap the empty space around the headline at slight angles, each settling at its own final rotation.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground on both views and the text on the dark message control.
- Black #000: the headline, body text, logo mark, and the dark message control's fill.
- Near-black #2a2a2a: softer secondary text on the second view.
- Bright yellow #fbf004: the single accent, used sparingly — a small highlight behind a word in the headline or a dot in the logo mark.
- Off-white #f9f9f9: the light more-information control's fill.
- Pale grey #fafafa: quiet panel grounds on the second view.
- Light grey #dedede: hairline rules between blocks on the second view.

Everything else is colour in words only: the nine project cards in flat named tones — coral red, sky blue, leaf green, tangerine, lilac, teal, rose pink, cobalt, and warm sand — plus translucent dark shadows under the cards and controls. Do not convert any of those named tones into hex values.

Typography by character only, never by name. A compact modern sans-serif carries everything: a friendly medium-weight headline at large size with a constrained measure, small plain labels on the controls and cards, and calm body text on the second view. A monospaced flavour is reserved for tiny details such as card category labels. Label type sits roughly between 12 px and 16 px; the headline scales fluidly with the viewport while staying clearly the largest element on the first view. Corners are fully round on the two pill controls and generously rounded on the project cards.

## Logo mark

A small logo mark sits centred at the very top of the first view: the fictional wordmark "Marigold Folk" set compactly, or a simple geometric mark with the studio initials, in black with the bright yellow accent used at most once. Nothing else shares the top row — no menu, no social icons, no search, no availability badge. The mark is decorative and is not a link, or links back to the first view when shown on the second view.

## Central statement

The middle of the first view holds one large centred statement, written in this spirit: "I build websites that turn passing strangers into loyal regulars." It is set in the friendly medium-weight sans-serif, black on white, with a constrained line length so it breaks over two or three balanced lines. One word may carry the bright yellow highlight. There is no subheading, no availability line, and no supporting paragraph beneath it; the sentence stands alone and the cards do the rest of the talking. The headline fades in on load at the measured timing in the motion table.

## Floating project cards

Nine project cards float around the headline at scattered positions and slight angles, overlapping the empty space rather than forming rows or columns. Each card is a rounded rectangle in one flat named tone carrying a short fictional project name and a small category label; three of the nine stand in for cards that held muted looping media on the reference, and in this build those three are still labelled placeholder panels like the rest — nothing plays. The nine fictional projects, each with its category and placeholder description:

1. Crumb & Craft — Bakery website. Placeholder: warm homepage screenshot with loaves and a cream ground, coral red panel.
2. Fernway Retreats — Booking site. Placeholder: forest cabin photograph with a booking bar, leaf green panel.
3. Loop Records — Label store. Placeholder: vinyl sleeves in a loose stack, cobalt panel.
4. Sunny Side Dental — Clinic site. Placeholder: bright treatment room with rounded shapes, sky blue panel.
5. Casa Loma Kitchen — Restaurant site. Placeholder: plated dishes on a tiled table, tangerine panel.
6. Paperplane Legal — Practice site. Placeholder: minimal document layout with a paper plane motif, lilac panel.
7. Tidepool Swim School — Lessons site. Placeholder: children splashing in a turquoise pool, teal panel.
8. Rosewater Beauty — Shop site. Placeholder: cosmetic jars against a pink backdrop, rose pink panel.
9. Hartley & Sons Builders — Trade site. Placeholder: timber frame house under construction, warm sand panel.

Cards vary modestly in size, sit at individual final rotations between about minus three and plus six degrees, and cast soft translucent shadows so they read as floating above the white ground. On load each card fades in while scaling up from about half size and rotating into its final angle, all nine together at the measured timing in the motion table. Cards are not links to case studies; activating one does nothing, or at most emphasises it plainly with no invented timing. Keep every card clear of the headline text and of the bottom controls at the captured desktop size.

## Bottom controls

Two pill controls sit side by side, centred along the bottom of the first view. The dark control is filled black with white text and reads "Message me"; it points to the .example contact address. The light control is filled off-white with black text and reads "More info"; it switches to the second view. Both are fully round, compact, and set in the small plain label type. Hover emphasis was observed on the reference but carries no measured timing, so the controls change plainly or not at all — invent no lift, shadow, or colour transition duration for them.

## Second view — overview

The second view replaces the first plainly; the fade through white observed between views on the reference carries no measured timing, so no page transition is built beyond the content fades in the motion table. The view is a plain centred column on the same white ground: a small back control at the top returning to the first view, then three headed blocks with generous spacing separated by light grey hairlines, then the dark message control closing the page. The content block fades in on arrival, and the closing message control fades in slightly after it, both at the measured timings in the motion table. There are no images, cards, or footer on this view.

## Second view — The Rules

The first block is headed "The Rules" and sets out how the studio works, paraphrased in short plain paragraphs or a simple list covering: what gets designed and what does not; how styling choices are made and who has the final say; how the finished work should feel to use; who supplies the words and pictures; how design and build run together rather than in separate silos; and how communication should work day to day. Keep the tone direct and good-humoured, each point one or two sentences. Write the points in this spirit, for example: "You bring the words and pictures; I make them impossible to ignore." Do not reproduce any real studio's rule text.

## Second view — The Process

The second block is headed "The Process" and walks through the engagement in order: an introductory call, a short questionnaire, staged invoicing across the project (for example a deposit, a midpoint payment, and a final payment on handover), a set number of feedback rounds, handover of the finished site, and optional ongoing support afterwards. Present it as a calm numbered sequence or short headed paragraphs. Any figures are clearly fictional example values; no real prices, percentages tied to a real business, or payment links appear.

## Second view — The People

The third block is headed "The People" and lists sixteen fictional past-client names in type only, for example: Crumb & Craft, Fernway Retreats, Loop Records, Sunny Side Dental, Casa Loma Kitchen, Paperplane Legal, Tidepool Swim School, Rosewater Beauty, Hartley & Sons, Northgate Physio, Willow Creek Weddings, Bramley Books, Alto Coffee, Meadowgate Vets, Juniper Yoga, and Fable Interiors. No logos are embedded, no entry is a link, and no testimonials, star ratings, or review counts are shown.

## Second view — closing control

A single dark pill control filled black with white text, reading "Message me", closes the second view and points to hello@marigold-folk.example. It fades in after the content block at the measured timing in the motion table. Nothing follows it — no footer, no social row, no newsletter field.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Headline fades in | Load | Central statement block | 500ms | 600ms | cubic-bezier(.44, 0, .56, 1) | Rendered capture on both desktop (1440x900) and mobile (390x844) viewports, matching the measured served appear-animation data; fades from near-transparent to full opacity at full scale |
| 2 | Project cards fade, scale up, and settle at varied angles | Load | Nine floating project cards | 500ms | 1000ms | cubic-bezier(.44, 0, .56, 1) | Rendered capture on both viewports, matching the measured served appear-animation data for nine distinct card elements, each scaling from about half size while fading in and rotating to its own final angle between about -3 and 6 degrees |
| 3 | Second-view content fades in | Arriving on the second view | Rules, process, and people blocks | 500ms | 1000ms | cubic-bezier(.44, 0, .56, 1) | Measured served appear-animation data for the second page's content element |
| 4 | Second-view message control fades in | Arriving on the second view | Closing dark pill control | 500ms | 1200ms | cubic-bezier(.44, 0, .56, 1) | Measured served appear-animation data for the second page's message-control container |
| 5 | Bottom controls lift or emphasise | Hover | Message and more-info pill controls | not recorded | not recorded | not recorded | Hover emphasis observed, but no transition, animation, or variant timing exists for these controls in the fetched files; render without hover motion |
| 6 | Page change fades through white | Switching views | Whole page | not recorded | not recorded | not recorded | A fade through white was observed when moving to the second page, but no measured page-transition timing exists beyond rows 3 and 4; switch plainly |
| 7 | Unidentified long linear animation | Load | One unidentified container element | 10000ms | 0ms | linear | Rendered capture recorded one 10000ms linear animation on an element that could not be identified with any visible component; not built, since mapping it would be guesswork |

## Responsive

Two viewports were captured and are the only sizes claimed as observed: a wide desktop viewport (1440x900) and a narrow phone viewport (390x844), and at both sizes the first view filled exactly one screen with no scrolling. The headline and card entrance timings rendered identically at both sizes. The served markup repeats the headline, controls, and several cards across breakpoint variants, with stylesheet steps at tablet and wide sizes. Intermediate widths are not verified. In this build, on narrow screens the nine cards stack in a simple column above the bottom controls, the headline shrinks while staying centred, and the two pill controls remain side by side or stack if space runs out; the second view's centred column simply narrows with comfortable margins. Scale type and spacing fluidly between sizes without presenting invented breakpoints as fact, and keep every card label and control readable at 390 px wide.

## What does not exist

No navigation menu, search, footer, blog, news section, pricing table, case-study pages, project detail pages, contact form, newsletter field, map, audio, playing video, canvas effect, award badge, chat widget, or consent or cookie banner of any kind. No availability badge or subheading under the headline. No real brand, person, client, address, phone number, logo, project screenshot, or social profile appears; every name and contact detail is fictional and every outbound address ends in .example.

## Build

Build one self-contained page with no external requests: inline styles and any small script needed only to switch between the two views and return via the back control. Use the seven measured hex values and named colours elsewhere, type by character with generic families, fully round pill controls, and generously rounded cards. Placeholder cards are flat named-colour panels with short labels. Implement only the motion rows with measured durations — the 500ms cubic-bezier(.44, 0, .56, 1) headline fade delayed 600ms, the nine cards fading, scaling from about half size, and rotating to their final angles over 500ms delayed 1000ms, and the second view's content and closing control fades at 500ms delayed 1000ms and 1200ms. Everything marked not recorded stays static or changes plainly. Honour reduced-motion preferences by settling all content at once. The first view fills one screen with no page margin; the second view scrolls only if its column needs the room.

## Verify

Check that the first view shows the centred logo mark, the single central statement with no subheading, nine scattered angled placeholder cards clear of the headline and controls, and the dark and light pill controls centred along the bottom. Switch to the second view and confirm the back control, the rules, process, and sixteen-name people blocks, and the closing dark control appear in order, and that back returns to the first view. Confirm only the seven measured hex values occur anywhere in the file, every contact address ends in .example, no real name or place appears, no banner of any kind is present, the headline fades over 500ms after 600ms, the cards settle over 500ms after 1000ms at their varied angles, the second view fades at its recorded delays, hover and view switching carry no invented timing, and the layout holds at both desktop and phone widths with the cards stacking on narrow screens.
