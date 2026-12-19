---
title: Plain Orbit
sourceUrl: https://digitalofthings.studio/
siteType: Agency & Studio
author: tole
tags: minimal, black, serif, sphere, overlay-card
---

# Plain Orbit

## Role

You are a front-end developer building a single-page homepage for Plain Orbit, a fictional user-experience practice. The whole experience is deliberately spare: a full-screen black room, a three-part header, one large white serif sentence with two small pill buttons embedded in it, and an enormous grey textured sphere occupying the centre-right of the frame. From that sentence a visitor can open a pale, rounded About card that floats over the black ground and scrolls inside itself, carrying three serif paragraphs, two photograph placeholders, one bold sans headline, and a closing invitation with a contact button. Add nothing that is not specified here: no project grid, client list, services index, footer, or form.

## Goal

One self-contained page that feels like a quiet black gallery with a single object in it. The first viewport must read instantly: who this is on the left, what they do in the centre of the header, a contact pill on the right, the invitation sentence on the left of the frame, and the sphere looming beside it. All imagery is labelled placeholder boxes or a labelled sphere panel; load nothing external, embed no video, and play no audio.

## Rules

- Use only the fictional practice, people, copy, and contact details written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, and placeholder fills. Tints needed for the sphere texture are described in words and mixed from those six colours only.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a rotation speed for the sphere.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero sentence fully settled at once, open the About card without sliding or staggering, stop the loading spinner, and use ordinary instant scrolling inside the card.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@plain-orbit.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: framed geometric poster beside a plant and a fan".
- The About card is the only overlay. It must be closable, keyboard reachable, and return focus to the control that opened it.
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: the page ground, the hero room, and text on the pale card.
- White #fff: the hero sentence, header text, and button labels on dark pills.
- Pale card grey #ececec: the About card surface and its inner panels.
- Pale yellow-green #dbffad: the single accent, reserved for the custom cursor ring and its filled hover state, and for small focus accents.
- Tag grey #212121: the contact pill, the inline sentence pills, and quiet dark chips.
- Mid grey #9c9c9c: the sphere body, its shading, and muted secondary text on black.

Shade the sphere as a textured grey ball, lighter toward its upper left and darker below, mixing only mid grey, tag grey, and black in words. Photograph placeholders are labelled pale panels with black label text.

Typography by character only, never by name. The hero sentence and the About body are a large, elegant, slightly expanded serif with generous line height, set in white on black in the hero and in black on the pale card in About. The wordmark, the bold About headline, labels, and buttons are a bold, compact, grotesque sans; small labels sit near 15 px with tight leading, body copy near 16 to 18 px, and the hero sentence scales fluidly, roughly clamp(32px, 5.6vw, 56px), so it stays a sentence rather than a poster. Corners are mostly square, gently rounded at about 10 px on the About card, and fully round on every pill button. The small black dots that mark the About inline buttons are plain circles, not icons.

## Header

A slim header floats over the black room in three parts. On the left, the wordmark "plain orbit" in lowercase bold compact sans, white. In the exact centre, the tagline "User experience practice" in the same small sans, white and quiet, never competing with the hero sentence below it. On the right, a dark tag-grey pill reading "→ Contact" in white, fully rounded, with comfortable horizontal padding. The wordmark anchors back to the hero and closes any open card. The contact pill is a mail link to hello@plain-orbit.example; it opens no form and no panel. On narrow screens the centre tagline may drop below the wordmark or be omitted from the row, but the wordmark and the contact pill must remain on the first line and never overlap.

## Hero

The hero fills the first viewport exactly, black edge to edge, with no scrolling on the homepage itself. On the left half, vertically centred, sits the sentence in large white serif: "Browse our work or learn a little more about us." Two words inside the sentence are replaced by small dark pill buttons with white sans labels, sitting on the text baseline like embedded objects: the first pill reads "Projects" where the sense of work falls, and the second pill reads "About" where the sense of learning more falls. The pills are part of the typography, not a navigation bar underneath it. The "About" pill opens the About card. The "Projects" pill is a labelled control whose destination content is not part of this build, so it behaves as a plain in-page anchor with no invented project list behind it.

Centre-right, overlapping the visual centre of the frame, hangs the sphere: a huge grey textured ball, roughly half the viewport height or more on desktop, cropped by nothing, casting no drop shadow, and carrying the accessible label "Placeholder: large grey textured sphere". In the reference experience the sphere turns and shifts very slowly and continuously, its lighting and orientation drifting over seconds; its turn speed was not recorded, so in this build it may either sit completely still as a shaded panel or drift only if a measured value is supplied later — never invent a period for it, and never make it react to the pointer, because that reaction was not verified. There is no headline above the sentence, no subheading below it, no scroll cue, no arrow, and no background image or video behind the sphere. 
On load, the reference page sits black for several seconds and then the hero sentence fades in slowly, its letters briefly appearing scrambled and overlapping before settling. The letter-split reveal behind that effect is measured in the motion table; the scrambled characters themselves were not recorded, so do not invent a scramble alphabet or a character sequence. A faithful build may fade the sentence in letter by letter at the measured timing, or simply present it settled; under reduced motion it is settled immediately. Nothing else animates in the hero.

## Custom cursor

On devices with a fine pointer, the native cursor is accompanied by a small custom ring: a 14 px circle outlined in pale yellow-green, blended against the background so it reads as a pale dot over black. Over the "Projects", "About", and "Contact" controls the ring shrinks to a filled 7 px dot, which is the only hover feedback those controls show — their colours do not change. The ring follows the pointer with the measured smoothing, appears and disappears at the measured timings, and is hidden entirely on touch devices and under reduced motion, where the ordinary cursor and visible focus outlines take over.

## About card

Activating "About" opens a pale rounded card over the black room. The card occupies most of the viewport with a margin of black visible on every side, its corners rounded at about 10 px, its surface pale card grey, and its content scrolling internally while the black homepage behind it stays fixed and still. Opening is a slide and settle at the measured timings in the motion table, with the card content staggering in behind it; closing reverses the motion and returns focus to the "About" pill. The page background eases between black and the paler card surroundings at the measured timing. Inside the card, scrolling is smooth at the measured duration, without parallax; a slim custom scrollbar fades in while scrolling at the measured timings.

The card header is a three-part row echoing the homepage header. On the left, the small sans label "Page". In the centre, the label "About". On the right, three quiet language links, "en / fr / de", in small sans, each a plain in-page anchor that changes nothing in this build beyond its measured opacity hover. A close control labelled "Close about panel" sits by the header row; Escape also closes the card.

Below the header, a row of three inline buttons marked by small black dots: "• Expertise", "• Projects", and "• Clients", in small sans on the pale surface. Like the hero "Projects" pill, these are labelled controls whose destination content is not part of this build; they must not open invented expertise lists, project grids, or client rosters. They sit as a quiet row under the card header and keep their measured hover behaviour only.

Then three serif paragraphs in black, at a comfortable reading size, in this order and with this fictional copy. First: "Our small team brings strategy, design, engineering, and production together as one coordinated unit instead of separate hand-offs. We care about precise build quality and honest schedules, and we favour tailored solutions over templates, so every decision in a project earns its place." Second: "We work closely with founders, cultural organisations, and independent makers to shape websites, products, and services that provoke a meaningful change, from large public platforms with wide audiences to small, socially minded initiatives. The work ranges from established brands to individual artists and neighbourhood institutions." Third: "Plain Orbit is a user-experience practice founded by Mara, who leads project management, brand identity, and strategy; Tomás, who designs interfaces and builds the front end; and June, who leads back-end development and technical planning. Our experience covers complex platforms, content-heavy environments, and performance-sensitive systems, always putting clarity, scalability, and long-term value ahead of short-lived trends."

Two photograph placeholders interrupt the text column as labelled pale panels with black label text: "Placeholder: framed geometric poster beside a plant and a desk fan" and "Placeholder: two studio shelves with books, models, and prototypes". They are plain rectangles in the flow of the card, not a gallery or lightbox, with no captions beyond their labels.

After the paragraphs and placeholders, a bold compact sans headline in black, much larger than the body serif: "We are proud of keeping it plain: imagine engaging ideas, then build them beautifully." The card closes with a serif line, "If this way of working sounds like yours, let us start a conversation.", followed by a dark tag-grey pill button reading "Contact", linking to hello@plain-orbit.example. There is no form, address block, social row, or footer inside the card; the conversation line and pill end the content, with empty pale space below.

## Loading state

While the page first loads, a small 40 px circular spinner may appear centred on the black ground, rotating at the measured loop timing, shaded from mid grey toward black. It is not the hero sphere and carries no percentage or text; it disappears once the sentence is present. Under reduced motion it does not rotate. No other loading, skeleton, or placeholder state exists anywhere on the page.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero sentence letters | Letters fade in from a brief scrambled, overlapping state to settled white serif; stagger per letter | 200 ms letter split, 500 ms hyphenated split, stagger 12 ms | power2.out |
| Auto | Loading spinner | Small circle rotates continuously while loading | 1100 ms loop | linear |
| Auto | Hero sphere | Turns and shifts slowly and continuously; pointer reaction not verified | not recorded | not recorded |
| Card open | About card | Slides in from off-frame and settles over the black ground | 600 ms open, 600 ms close | power2.out open, power2.in close |
| Card open | About card entrance | Card rises or shifts a short distance while fading in, after the load wait | 800 ms, delay 2000 ms | not recorded |
| Card open | About card content | Content fades and scales in with a small stagger; closing fades out | 350 ms open, 250 ms close, 600 ms scale, stagger 12 ms | power2.out open, power2.in close, power3.out scale |
| Card open | Card surface and overlay | Transform and shadow ease on the card; overlay opacity, transform, and backdrop blur ease behind it | 200 ms transform and shadow, 300 ms overlay opacity, 400 ms overlay transform | not recorded |
| View change | Page background | Background colour eases between black homepage and pale card surroundings | 1000 ms | ease-in-out |
| Scroll | About card interior | Smooth scrolling inside the card, wheel response slightly softened | 1000 ms | not recorded |
| Scroll | Custom scrollbar | Scrollbar fades in while scrolling; its thumb widens on approach | 250 ms opacity, 150 ms thumb width | not recorded |
| Pointer move | Custom cursor ring | Ring follows the pointer with smoothing; appears on entry and fades on leaving | 800 ms follow, 300 ms show, 300 ms leave | power2.out follow and show, power2.in leave |
| Hover | Custom cursor ring | Ring shrinks from 14 px outlined to 7 px filled over controls; width, height, border width, and background ease together (rendered on desktop, absent on touch) | 300 ms each | ease |
| Hover | Inline sentence pills | Colour, background, border, and decoration ease; no other change | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| State change | Contact pill | Opacity eases as the pill appears and settles | 400 ms | ease |
| Hover | Inline text links in card | Underline colour eases after a short delay; trailing arrow shifts | 200 ms, delay 200 ms underline | ease-in-out |
| Hover | Language links | Opacity eases | 200 ms | not recorded |
| Reveal | Card media placeholders | Placeholders fade in, then settle upward into place with stagger | 300 ms fade, 500 ms settle, stagger 100 ms | not recorded |
| Reveal | Card link items | Link row fades in and settles with stagger | 300 ms fade, 350 ms settle, stagger 50 ms | not recorded |
| Reveal | Card detail items | Paragraphs and headline fade and settle with stagger | 350 ms and 450 ms, stagger 70 ms | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the hero sentence wraps so its two embedded pills fall on successive lines, the loading spinner and card transitions still run, and no custom-cursor transitions occur, confirming the ring is a fine-pointer enhancement only. The stylesheet also carries measured breakpoints at 879 px and 1149 px, with further width steps at 640 px, 768 px, 1024 px, 1280 px, 1400 px, and 1536 px. Preserve the hierarchy at every width: wordmark and contact pill on the first line, hero sentence dominant on the left, sphere large beside or behind it, and the About card as a pale sheet over black with internal scrolling. Below about 879 px, let the sphere move behind the sentence or below it at a reduced size so the sentence and its two pills stay fully readable and tappable, stack the card header labels without overlap, keep the three dotted buttons in one wrapping row, and let the serif paragraphs run the full card width with the photograph placeholders stacked between them. Hover-only behaviour, including the custom cursor ring and pill colour easing, must degrade to plain tap and focus states on touch screens. Exact small-screen spacing, sphere placement, and card margins beyond those rendered observations were not verified; make conservative choices that keep the order and hierarchy above, avoid horizontal scrolling at 390 px wide, and do not claim pixel-level small-screen fidelity.

## What does not exist

- No project grid, project cards, case studies, or project names anywhere; "Projects" is a labelled control only.
- No client roster, logo row, testimonial, or client names; "Clients" is a labelled control only.
- No expertise or services list, pricing, or capabilities table; "Expertise" is a labelled control only.
- No separate About, Projects, Clients, or Expertise pages; About is one overlay card on this page.
- No footer, sitemap, social links, newsletter signup, or contact form.
- No hero headline, subheading, scroll cue, statistics, or call-to-action row beyond the sentence and its two pills.
- No invented rotation speed or pointer reaction for the sphere, and no invented scramble characters for the hero reveal.
- No real photography, logos, video, audio, or external media; labelled placeholders only.
- No banner, popup, or chat widget.
- No additional people, paragraphs, placeholders, or buttons beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a header, a main hero region, and the About card as a labelled dialog-like overlay. Custom properties for the six measured colours, fluid clamp serif for the hero sentence, and transform and opacity for all animation. The sentence pills are real buttons inside the sentence flow; the About card traps focus while open, closes on Escape and on its close control, scrolls internally with the measured smooth duration, and returns focus on close. The sphere is a shaded circular panel with its placeholder label exposed to assistive technology, still unless a measured drift value is later supplied. The custom cursor is an enhancement for fine pointers only and never replaces visible focus outlines. Every placeholder carries a text alternative, every control is keyboard reachable, and the page works with scripting disabled as a black hero with the About content presented as a plain pale section below it.

## Verify

Check the finished page against this prompt: black room edge to edge with no homepage scrolling; header in three parts with wordmark, centred tagline, and dark contact pill; hero sentence in large white serif with "Projects" and "About" pills embedded in the flow; huge grey sphere centre-right, still or drifting only at a supplied measured value, never reacting to the pointer; hero letters settling at 200 ms with 12 ms stagger or presented settled, with no invented scramble characters; custom cursor ring at 14 px shrinking to a filled 7 px dot over controls on fine pointers only; About card sliding in over 600 ms as a pale rounded sheet scrolling internally, with "Page", "About", and language links in its header, three dotted buttons, three fictional serif paragraphs, two labelled photograph placeholders, the bold sans headline, and the closing conversation line with its contact pill; loading spinner rotating at 1100 ms only while loading; only the six measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode showing everything settled with instant card opening; and a 390 px wide layout with no horizontal scrolling, tappable pills, and the card still fully readable.
