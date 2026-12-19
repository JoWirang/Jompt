---
title: Virelia Bio
sourceUrl: https://www.orakl-oncology.com
siteType: Health & Wellness
author: tole
tags: patient-avatars, petri-dish-hero, precision-medicine, team-grid, black-hero
---

# Virelia Bio

## Role

You are a front-end developer building the homepage of Virelia Bio, a fictional precision-medicine company that grows a living laboratory model from each patient's tumor sample — a "patient avatar" — so clinicians can see which treatment is most likely to work before the first dose is given. Build one long scrolling page: a black full-screen hero with a huge pale petri-dish circle behind a centred three-line headline, a centred intro statement, a four-step "Our Patient Avatars" row, an "Our Impact" counter row, a twelve-person "Our Team" photo grid, a three-card "The Latest" news grid, "Our Investors" and "Our Partners" logo rows, and a black footer dominated by very large "CONTACT US" text. There is no shop, no login, no checkout, no search, and no second page to build. Every photograph and logo is a labelled placeholder box; no real imagery is loaded.

## Goal

The page should feel like a quiet laboratory instrument rather than a hospital brochure: black fields at the top and bottom, a single pale dish glowing in the darkness of the hero, plain white and pale-grey sections in between, and small grey labels set against very large, bold, rounded headline type. The science is presented as a calm sequence — collect, grow, test, treat — with generous empty space around each block so the page reads slowly, one idea per screen. Nothing shouts. The only saturated colour is the small blue and orange detail inside the dish imagery and the blue accents in the palette; everything else is black, white, and grey. Motion is restrained and purposeful: a short staggered fade-in when the hero first appears, a gentle fade-and-rise as sections enter the viewport, and a quick border-colour change on the main call-to-action buttons. There is no carousel, no parallax, no rotating dish, and no auto-playing media.

## Rules

- Use only the fictional company name, people, headlines, dates, and copy written in this prompt. Invent no further team members, investors, partners, statistics, treatments, or contact details, and make no real medical claim: every statement about the fictional platform stays generic and illustrative.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The orange detail inside the dish is described in words only and rendered as a flat warm tone mixed from the palette at partial opacity, or left as a labelled area of the placeholder.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The hero entrance is built exactly as timed in the motion table: circle, headline, two small cross icons, and the scroll cue fade in on their measured delays and then stay settled. The dish itself never rotates, pulses, or drifts.
- Respect reduced-motion preferences: under reduced motion, the hero appears fully settled, section reveals become instant, and the button border change becomes an instant state change.
- All links point to in-page anchors only, or are static inert text where their destination was not verified. The news "READ" labels are inert. The two "CONNECT" buttons are inert buttons with only the measured hover border change. Contact addresses, if shown, use the .example domain only, for example hello@virelia.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: portrait of the chief scientist".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000: the hero ground, the footer ground, and the main text colour on light sections.
- White #fff: text on the black hero and footer, and the ground of the plainest mid-page sections.
- Pale warm grey #efece4: the pale petri-dish circle in the hero and the warmest light section grounds.
- Deep blue #0959aa: the stronger blue accent, used sparingly for small marks and the deeper blue detail inside the dish placeholder.
- Bright blue #198cff: the lighter blue accent, for the small bright specks inside the dish placeholder and any tiny highlighted label.
- Mid grey #616161: secondary copy, small labels, dates, and captions.
- Dark slate green #172d2f: the darkest tinted tone, for deep placeholder faces and the shadowed edge of the dish circle.

Colour beyond these values — chiefly the small orange accents observed inside the dish imagery — is described in words only; render those accents as a muted warm tone at partial opacity or as labelled regions of the placeholder, and introduce no further hex value for them. The overall impression is a black laboratory bench, one pale dish, white paper sections, grey annotation, and a few blue specks.

Typography by character only, never by name. The large headline and section headings use a very bold, rounded sans-serif with tight spacing, set large enough to dominate its screen. Body copy, labels, dates, and buttons use a plain, neutral sans-serif at a modest size, with small labels often in capitals with wide letter-spacing. A monospace voice may appear in tiny technical annotations, but it is not a visible feature of the design and should not be introduced for decoration. Corners are mostly square or gently rounded on cards and placeholder panels; buttons are compact rectangles or softly rounded pills with a thin border. Nothing is set in a serif face.

## Hero — the petri dish

The hero fills the first viewport on a black ground. Centred in it, slightly above the vertical middle, sits a huge pale circle in #efece4 representing a petri dish seen from directly above: it is wide enough to extend close to the viewport edges on desktop and is cropped by nothing — the whole disc is visible with black space around it. Inside the disc, the placeholder treatment shows a faint laboratory texture in words and tone: soft cloudy patches, a few small deep-blue and bright-blue specks, and a few small orange accents described in words, all kept subtle so the disc reads as pale and calm rather than busy. The disc carries a small placeholder label, for example "Placeholder: pale petri dish with blue and orange culture specks", placed so it does not fight the headline.

Two small cross-shaped icons flank the composition, one toward the upper area and one toward the lower area of the hero, rendered as simple pale plus marks. They are decorative scientific notation, not buttons.

Centred over the disc, in white very bold rounded sans-serif across three lines, stands the headline:

"Predicting drug response" / "before" / "the first dose."

The middle line, the single word "before", sits on its own line so the headline forms a centred stack with a narrow waist. Below the headline, near the bottom of the viewport, sits the scroll cue "SCROLL TO DISCOVER" in small capital letters with wide letter-spacing, in white or pale grey. A compact "CONNECT" button with a thin border sits in the hero's top bar area; its exact corner was not pinned down, so place it at the top right as a build decision. The company name "Virelia Bio" may appear as a small wordmark at the top left; keep it quiet. No navigation menu is visible in the settled hero, and none is built as a visible menu: a menu control exists in the page structure, but its items and open state were not verified, so no menu overlay, item list, or open/close behaviour is built.

On load, the hero elements arrive with the staggered fade described in the motion table — the disc and headline first, then the cross icons and scroll cue — and then everything is completely still. The disc does not rotate.

## Intro statement

Below the hero, on a white or pale ground, a centred single column of large plain text states the idea in one sentence:

"Virelia turns each patient's tumor into a living model of their cancer — a patient avatar — that reveals, in days, which treatment is most likely to work."

Around this statement, as smaller supporting lines in the same centred column, sit the following lines, in this order as a build decision because their exact original placement was not pinned down:

- "Helping clinicians choose the right treatment, for the right patient, at the right time."
- "Every year, millions of cancer patients receive treatments that don't work for them."
- "We believe every patient deserves the right treatment, first time."
- "Virelia Bio transforms each patient's tumor into a living model — a Patient Avatar — enabling clinicians to identify the most effective treatment before the first dose is given."
- Two small capitalised labels: "Drug Development" and "Precision Medicine".

Keep the column narrow, the line-height generous, and the supporting lines in mid grey #616161 so the main statement carries the section. No image, button, or statistic accompanies the statement.

## Our Patient Avatars — the four steps

A section headed "Our Patient Avatars" in large bold type. Beneath the heading, four steps stand in a single row of four equal columns on desktop, each step a large numeral, an em dash, and a single verb:

1. "1 — Collect"
2. "2 — Grow"
3. "3 — Test"
4. "4 — Treat"

Each column may carry a small labelled placeholder panel above or below its label, for example "Placeholder: sample collection", "Placeholder: growing culture dish", "Placeholder: treatment testing", and "Placeholder: treatment plan", kept pale and quiet. No paragraph of explanation is added to any step; the four verbs carry the whole process. Beneath the row, centred, sits the closing line: "From sample to answer in 7 days." The numeral-and-verb labels are set large; the closing line is smaller and in grey.

## Our Impact — the counters

A section headed "Our Impact". Beneath it, four counters stand in a row of four equal columns, each a very large numeral above a small grey label. Build the counters exactly in their observed settled state, with no count-up animation, because no count-up and no final values could be verified:

- "0" — "Patient Avatars in 2025"
- "0%" — "of cases" (the label reads with its value as "0% of cases")
- "0+" — "Partnered Trials" (reading "0+ Partnered Trials")
- "0+" — "Patient Avatars Created" (reading "0+ Patient Avatars Created")

Do not invent final numbers for these counters and do not animate them. They are static text in the build, presented plainly as a row of large figures with small labels, separated by generous space. This restraint is deliberate: the figures were never observed at any other value.

## Our Team — the twelve portraits

A section headed "Our Team", with the line "Meet the minds behind Virelia." beneath the heading. Below, twelve people stand in a grid of three columns and four rows on desktop. Each cell is a portrait placeholder box in a pale grey or slate tone, labelled for example "Placeholder: portrait of Mara Ellison", with the person's name in plain text beneath the box. Names only are shown; no job titles are added, because roles beyond the recorded qualifications were not verified. The twelve fictional people, in order, are:

1. Mara Ellison, PhD
2. Célia Moreau, PhD
3. Jonas Feld
4. Priya Nair, MD, PhD
5. Sofia Lindqvist
6. Daniel Okafor
7. Hélène Marchand
8. Tomas Berg
9. Ines Duarte
10. Karl Jensen
11. Anaïs Roche, PharmD
12. Hugo Meyer

Keep the portrait boxes uniform in size and quiet in tone, varying only slightly between pale grey, warm pale grey, and dark slate so the grid feels like a wall of laboratory portraits rather than a set of cards. No hover effect, biography, or link is attached to any portrait.

## The Latest — three news cards

A section headed "The Latest". Beneath it, three news cards stand in a row of three equal columns on desktop. Each card is a labelled image placeholder box above a headline, a small grey date, and a small capitalised "READ" label. The three fictional cards, in order, are:

1. Placeholder: laboratory announcement image. Headline: "Virelia Bio raises $28 million". Date: "Sep 19, 2025". "READ".
2. Placeholder: press coverage image. Headline: "Virelia Bio featured in The Morning Ledger". Date: "Sep 10, 2025". "READ".
3. Placeholder: hospital partnership image. Headline: "Virelia Bio and Northgate Hospital partner". Date: "Jun 17, 2025". "READ".

The "READ" labels are static and inert: they open nothing, because the article destinations were not verified and no article page is built. No card lifts, zooms, or changes on hover.

## Our Investors and Our Partners — logo rows

Two quiet sections, headed "Our Investors" and "Our Partners" respectively. Beneath each heading sits a single row of labelled logo placeholder boxes, for example "Placeholder: investor logo" and "Placeholder: partner logo", in pale tones with thin grey borders. No investor or partner names are shown, because none were verified; invent none. The rows are evenly spaced, modest in height, and carry no links or hover behaviour. These sections are deliberately the quietest on the page: two headings, two rows of pale boxes, and empty space.

## Footer — CONTACT US

The page ends on a black ground. Dominating the footer, in very large white bold type, stand the words "CONTACT US", sized to span most of the viewport width. Beneath or beside it sits the line: "We are hiring! Join us in our mission to transform cancer care." Three small contact labels follow: "General inquiries", "Business development", and "Careers", each static text or an in-page anchor; if an address is shown beside them it uses the .example domain only, for example careers@virelia.example. A second compact "CONNECT" button with a thin border sits in the footer, matching the hero button, with the same measured hover border change and no destination. The final footer line reads: "Virelia Bio" / "Privacy Policy" / "© 2025 Virelia Bio. All rights reserved." — small grey text on the black ground. No social icons, newsletter form, address block, or sitemap is built.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling stepwise through the full page height (about 16,972 px on desktop and 16,129 px on mobile), hovering visible links and buttons at each step. On desktop, 5 animations were recorded as started and none as cancelled; on mobile, 21 were recorded as started and none as cancelled. The same five hero entrance animations ran identically on both viewports. The sixteen additional mobile recordings were one button system: four border sides transitioning together, recorded four times as the capture hovered. No script-driven animation was running at any snapshot on either viewport, no intro gate was found, and — notably — no scroll-reveal transition, no counter count-up, and no dish rotation was recorded during the full scroll on either viewport, even though measured stylesheet rules for scroll reveals exist. Sampling of the hero elements confirmed opacity rising from 0 to 1 for all five, the scroll cue rising from a 20 px downward offset to none, and the disc changing opacity only, with no rotation and no scale change. The hero timings below therefore come from the rendered capture, which agrees exactly with the measured stylesheet; the scroll-reveal timings come from the measured stylesheet only and are built as a gentle enhancement that leaves every section fully readable if it never fires.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Hero disc fade | Load | The pale petri-dish circle | Opacity rises from 0 to 1; sampling showed no scale change and no rotation | 1000 ms | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Two keyframes, 0% and 100%, same easing; one iteration; fill forwards | Measured in rendered capture on desktop and mobile; built |
| Hero headline fade | Load | The three-line headline | Opacity rises from 0 to 1, settling at no offset | 700 ms | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Two keyframes, 0% and 100%, same easing; one iteration; fill forwards | Measured in rendered capture on desktop and mobile; built |
| Hero first cross icon | Load | The first small cross icon | Opacity rises from 0 to 1 | 1000 ms | 400 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Two keyframes, 0% and 100%, same easing; one iteration; fill forwards | Measured in rendered capture on desktop and mobile; built |
| Hero last cross icon | Load | The last small cross icon | Opacity rises from 0 to 1 | 1000 ms | 500 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Two keyframes, 0% and 100%, same easing; one iteration; fill forwards | Measured in rendered capture on desktop and mobile; built |
| Hero scroll cue | Load | "SCROLL TO DISCOVER" | Opacity rises from 0 to 1 while rising from a 20 px downward offset to none | 700 ms | 500 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Two keyframes, 0% and 100%, same easing; one iteration; fill forwards | Measured in rendered capture on desktop and mobile; built |
| Button border change | Hover | The "CONNECT" buttons | All four border colours transition together on hover and return on hover-out; recorded four times on mobile, not recorded on desktop | 200 ms | 0 ms | ease-out | Border colour only; one iteration | Measured in rendered capture on mobile; built for both buttons |
| Section title reveal | Scroll into view | Section headings and their inner spans | Opacity and transform ease from hidden and slightly offset to fully revealed | 500–700 ms | 0–100 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) for opacity; cubic-bezier(0.25, 0.46, 0.45, 0.94) for transform | Transition, not keyframes | Measured stylesheet value only; not recorded in the rendered capture — built gently, with content readable even if it never fires |
| Section description and text reveal | Scroll into view | Supporting paragraphs and text blocks | Opacity and transform ease from hidden to revealed, slightly after the title | 500–700 ms | 0–200 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) for opacity; cubic-bezier(0.25, 0.46, 0.45, 0.94) for transform | Transition, not keyframes | Measured stylesheet value only; not recorded in the rendered capture — built gently as above |
| Section media reveal | Scroll into view | Placeholder media panels, figures, and slides | Opacity eases in more slowly than the accompanying transform | 1100 ms opacity; 800 ms transform | 100 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) for opacity; cubic-bezier(0.25, 0.46, 0.45, 0.94) for transform | Transition, not keyframes | Measured stylesheet value only; not recorded in the rendered capture — built gently as above |
| Menu overlay | Menu open and close | A full-screen menu overlay and its mask | Measured stylesheet rules describe the overlay easing over 600 ms with cubic-bezier(0.38, 0.69, 0.33, 0.99), its hidden state over 400 ms, and its mask over 400 ms ease-out, with link opacity easing over 200 ms | 200–600 ms | not recorded | As listed in the effect | Transition, not keyframes | Measured stylesheet value only; no menu items or open state were verified and nothing was recorded — no menu is built |
| Page fade | Page change | The whole page | Opacity fades on leaving the page | 300 ms | not recorded | not recorded | Transition, not keyframes | Measured stylesheet value only; there is no second page — not built |
| Loading animation | Load | No element | A measured stylesheet rule describes a 1400 ms looping loading animation, but no element using it exists in the page and none was recorded | 1400 ms | not recorded | cubic-bezier(0.785, 0.135, 0.15, 0.86) | Looping; iterations infinite | Measured stylesheet value only; not assigned to any element — no loading screen is built |
| Counter count-up | Scroll or load | The four impact counters | No count-up was recorded during the full scroll on either viewport, and the counters were never observed at any value other than zero | not recorded | not recorded | not recorded | not recorded | Not recorded — counters are built static at their observed values |
| Dish rotation | Load or automatic | The petri-dish circle | No rotation was recorded; sampling showed opacity change only, and no rotation rule exists in the measured stylesheet | not recorded | not recorded | not recorded | not recorded | Not recorded — the disc is built still |
| News card and portrait hover | Hover | News cards and team portraits | No lift, zoom, or dim was recorded for cards or portraits | not recorded | not recorded | not recorded | not recorded | Not recorded — built static and inert |

No other motion exists in the build. There is no parallax, no carousel, no marquee, no cursor follower, no auto-playing media, and no page transition. The page's kinetic character is a one-second staggered fade at the top, a slow fade-and-rise as each section arrives, and one quick border change under the pointer.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On both sizes the same five hero entrance animations ran with identical durations, delays, and easing, the page remained one very long scrolling document (about 16,972 px tall on desktop and 16,129 px on mobile), and no scroll-reveal, count-up, or rotation was recorded on either. The button border transition was recorded on mobile but not on desktop; build it at both sizes. No breakpoint values were recorded, and the exact small-screen arrangement of the four-step row, counter row, team grid, news row, and logo rows was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the black hero at one viewport tall with the pale disc centred and scaled to fit the width, the three-line headline centred over it at a reduced size, and the scroll cue beneath. Stack the four steps and the four counters into two columns or a single column, reduce the team grid to two columns, stack the three news cards in one column, and let the logo rows wrap. Keep "CONTACT US" spanning the width at a reduced size. Nothing scrolls horizontally at any width, and all timings behave identically at both sizes.

## What does not exist

- No navigation menu, menu overlay, or menu item list; no open or close behaviour.
- No second page, article page, or external destination; the news "READ" labels are inert.
- No loading screen or loading animation, despite the unused stylesheet rule.
- No counter count-up and no invented counter values; the figures stay at their observed zeros.
- No rotating, pulsing, or drifting petri dish; the disc fades in once and is still.
- No carousel, slider, marquee, parallax, cursor follower, or page transition.
- No hover effect on news cards, team portraits, steps, or logo boxes.
- No investor or partner names, and no team job titles beyond the qualifications listed.
- No form, login, signup, checkout, search, or newsletter field.
- No social icons, address block, or sitemap in the footer.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, logo artwork, or video; every visual is a labelled placeholder box.
- No serif type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic rounded bold sans-serif for headlines and a generic plain sans-serif for everything else, with the seven measured colours only. Lay the page out in the order specified: black full-viewport hero with the pale disc, two cross icons, centred three-line headline, "SCROLL TO DISCOVER", and a bordered "CONNECT" button in the top bar; centred intro statement with its supporting lines and two labels; "Our Patient Avatars" with the four numbered steps and the closing line "From sample to answer in 7 days."; "Our Impact" with the four static zero counters; "Our Team" with the twelve named portrait placeholders in three columns; "The Latest" with the three fictional news cards and inert "READ" labels; "Our Investors" and "Our Partners" logo placeholder rows with no names; and the black footer with very large "CONTACT US", the hiring line, the three contact labels, the second "CONNECT" button, and the small final footer line. Implement the hero entrance exactly as measured: disc opacity over 1000 ms after a 300 ms delay, headline over 700 ms after 300 ms, first cross icon over 1000 ms after 400 ms, last cross icon over 1000 ms after 500 ms, and the scroll cue rising 20 px while fading over 700 ms after 500 ms, each with its specified easing, one iteration, fill forwards. Implement the button border-colour transition over 200 ms ease-out on hover. Implement the section reveals from the measured stylesheet values — titles at 500–700 ms, descriptions at 500–700 ms with up to 200 ms delay, media at 1100 ms opacity and 800 ms transform with 100 ms delay — in a way that leaves all content fully readable if the reveal never fires. Under reduced-motion preferences, show everything settled with instant state changes. Build nothing else that moves.

## Verify

- The hero fills one viewport on black, with the huge pale disc centred, small blue specks and word-described orange accents inside it, two pale cross icons, the centred three-line headline "Predicting drug response" / "before" / "the first dose.", "SCROLL TO DISCOVER" beneath, and a bordered "CONNECT" button in the top bar.
- On load the disc, headline, cross icons, and scroll cue fade in on their measured delays and durations, the scroll cue rising 20 px, and then the hero is completely still with no disc rotation.
- The intro statement and its five supporting lines appear centred in one narrow column, with the two labels "Drug Development" and "Precision Medicine".
- "Our Patient Avatars" shows the four steps "1 — Collect", "2 — Grow", "3 — Test", "4 — Treat" in a row, with "From sample to answer in 7 days." beneath.
- "Our Impact" shows the four counters exactly as "0", "0%", "0+", and "0+" with their labels, static, with no count-up and no invented values.
- "Our Team" shows "Meet the minds behind Virelia." and the twelve fictional names in order in a three-column portrait-placeholder grid, with no job titles.
- "The Latest" shows the three fictional news cards with their headlines, dates, placeholder images, and inert "READ" labels.
- "Our Investors" and "Our Partners" show headings and rows of labelled logo placeholders with no names.
- The black footer shows very large "CONTACT US", the hiring line, "General inquiries", "Business development", "Careers", a second "CONNECT" button, and the final line "Virelia Bio" / "Privacy Policy" / "© 2025 Virelia Bio. All rights reserved."
- Hovering either "CONNECT" button transitions its border colour over 200 ms ease-out; nothing else changes on hover anywhere.
- Only the seven measured hex values appear in the build, type is bold rounded sans-serif for headlines and plain sans-serif elsewhere, and no real artwork is loaded.
- No menu, second page, loading screen, carousel, form, banner, popup, or external request appears anywhere.
- At 390 px wide the hero remains one viewport tall with the disc and headline centred, the rows and grids reflow without horizontal scrolling, and under reduced motion everything appears settled instantly.
