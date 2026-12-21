---
title: Harrowmere Collective
sourceUrl: https://www.kinncollective.co.uk/
siteType: Agency & Studio
author: tole
tags: branding-studio, hospitality, serif-hero, project-grid, testimonial
---

# Harrowmere Collective

## Role

You are a front-end developer building the website of Harrowmere Collective, a fictional creative studio specialising in branding and design for hospitality, leisure, and luxury travel. The build is one self-contained page with two views: the homepage as the main view, and one project view, Aldermere Hall, reached from the first project card and left again through the studio wordmark in the header. The homepage is a calm, image-led stack: a slim header, a full-bleed hero photograph with the studio name in huge white serif letters cropped at the base of the image, a short studio-introduction paragraph, a client wordmark strip, a large statement paragraph, two large photographs side by side, a four-card selected-projects grid, a testimonial, a small brand wordmark grid, a pale footer and contact area, and a dark narrow bottom bar. The project view is a single column: a large hall photograph with its name in pale serif over it, a second large photograph below carrying the hall name in large letters, and two project link labels. Every photograph and wordmark is a labelled placeholder box; no real photography, logo, or client mark is loaded. Navigation labels other than the wordmark and the first project card are present and styled but inert, because their destinations were not recorded.

## Goal

The page should feel like a quiet luxury-hospitality portfolio: pale cream ground, near-black text, elegant high-contrast serif display type at very large sizes, and small plain sans labels in capitals. Colour is rationed to the photographs and two remembered load fields — a burnt-orange field that appears before the hero photograph settles, and a dusty-blue field that appears before the project photograph settles — while the resting page stays cream, stone, brown, and white. The hero wordmark is the theatrical moment, cropped by the bottom edge of the photograph as if too large for the frame. Motion, where it is built at all, is slow and soft: a long opacity settle for the hero intro, gentle scroll reveals, and small hover easings on links and buttons, all sharing one measured easing curve. A pale pill label following the cursor over project photographs was observed; it is described in the motion table with its measured timing and built only in that simple fading form, with no invented tracking behaviour beyond following the pointer inside the card. Nothing bounces, spins, parallaxes, or autoplays.

## Rules

- Use only the fictional studio name, project names, person name, places, addresses, and copy written in this prompt. Invent no further clients, brands, awards, statistics, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other colour inside placeholder imagery is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered capture is the authority here: a desktop pass at 1440 by 900 and a mobile pass at 390 by 844, with hovering per scroll step and no consent control clicked, started 188 desktop and 94 mobile animations, confirming the measured stylesheet values below. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The homepage and the Aldermere Hall project view are the only two views. The wordmark returns home and the first project card opens the project view; every other navigation, footer, legal, social, and project label is static, inert text because its destination was not verified.
- The client strip and the brand grid use generic labelled placeholder blocks only. The individual names in those rows were not recorded, so no client or brand name is invented for them.
- The newsletter name and email fields and the sign-up label in the footer are inert: they accept typing, send nothing, and show no confirmation. No newsletter pop-up is built; one exists in the underlying code but was never observed on screen.
- The project view carries no body paragraph. A paragraph was present there but its text was not recorded, so the space is left as described and no copy is invented for it.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero photograph — stone hall reflected in still water".
- Respect reduced-motion preferences: under reduced motion every reveal, fade, load field, and hover easing is skipped, the cursor pill never appears, and all content rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values. Two roles are measured directly as named variables; the rest are the closest observed matches from the measured sample and should be treated as build assignments, not recovered facts:

- Near-black #1A1A1A: the main text colour, the dark narrow bottom bar, and the darkest placeholder faces. This is the measured black variable.
- Off-white #FEFEFE: the hero wordmark, pale text over photographs, and the lightest placeholder faces. This is the measured white variable.
- Warm cream #E7D8C8: the pale page background and footer field, mixed toward off-white where a lighter ground is needed. Its exact original role was not verified.
- Burnt orange #CD5E30: the solid load field seen before the hero photograph appears. It is close to the observed burnt-orange block, but that match is not verified; it is used for that field and nowhere as a resting background.
- Dusty blue #4E758B: the solid load field seen before the project photograph appears, and the deep tone inside project placeholder imagery. It is close to the observed dusty-blue block, but that match is not verified.
- Deep brown #754328: stone, timber, and shadow tones inside placeholder photographs, and quiet secondary text where near-black would be too hard. Its exact original role was not verified.
- Pale blue-grey #B4CAD5: mist, water, and sky tones inside placeholder photographs, and hairline divisions on the cream ground. Its exact original role was not verified.

Colour beyond these values — olive foliage, stone grey, reflected water, evening sky — is described in words only and mixed at partial opacity; no further hex value is introduced for them. Bright highlight values present in the measured sample are treated as likely debug colours and are not part of the design. The overall impression is a cream page in near-black serif and sans, interrupted by large brown, stone, and blue-grey photographs and by the two brief load fields in burnt orange and dusty blue.

Typography by character only, never by name. Two voices carry everything. The first is a large, elegant, high-contrast serif: the hero wordmark at a size that overflows and is cropped by the photograph, the project heading over its photograph, the large statement paragraph, project names, and the testimonial are set in it, light rather than bold, with tight leading at display sizes. The second is a plain, small sans used for body text, navigation, footer text, and — in capitals with slight letter spacing — section labels such as "WE WORK WITH" and "SELECTED PROJECTS". The header wordmark is small and drawn like a tiny hall or castle mark beside the studio's short name. Nothing is set in a monospace face in the visible design, and body line lengths stay short and editorial even on wide screens.

## Header

Across the top of both views runs one slim header row on the pale ground. At the left, the short wordmark "Harrowmere", drawn as a small hall-like mark with the name beside it. In the middle or toward the right, four small sans navigation labels in a row: "About", "Projects", "Journal", and "Contact". At the far right, the greeting label "Say hello". The row has generous side padding matching the page margins below, and no heavy rule, shadow, or coloured band separates it from the hero. Choosing the wordmark returns to the homepage view; the four navigation labels and "Say hello" are inert, because their destinations were not recorded, though their hover easing follows the measured timing in the motion table. Measured header transitions are listed in the motion table; what scroll state they serve was not verified, so the header rests settled. No search field or burger menu is built.

## Hero

The hero fills the first viewport width and most of its height: a full-bleed photograph of a stone hall or castle-like hotel reflected in still water, in dark brown, olive, and stone-grey tones. Build it as one large labelled placeholder box in deep brown and blue-grey with a pale horizontal band suggesting the reflection, labelled "Placeholder: hero photograph — stone hall reflected in still water". Across the base of the photograph, cropped by its bottom edge, sits the studio name "Harrowmere Collective" in very large off-white serif letters, so the lower parts of the letterforms are cut by the frame. Nothing else sits on the photograph: no button, no scroll cue, no caption, no credit line. On first load and on reload, a solid burnt-orange field is seen for about a second before the photograph appears; whether that field is a loading placeholder or a slideshow frame was not verified. In the build the field may show briefly in burnt orange and then settle to the photograph, using the measured hero-intro opacity timing in the motion table, and under reduced motion the photograph is simply present from the start. Hovering the hero changes nothing that was recorded.

## Studio introduction

Below the hero, on the cream ground, sits one short paragraph in the plain sans, left-aligned with the page margin and set at a comfortable reading size: "A creative studio specialising in branding and design for the hospitality, leisure, and luxury travel sectors. We create beautifully crafted brands that engage audiences and stand the test of time." The paragraph stands alone with generous pale space around it. There is no heading above it, no link inside it, and no statistic, client count, or founding year beside it.

## Client wordmark strip

A section label in small sans capitals reads "WE WORK WITH", followed by a long horizontal row of client wordmarks. The individual client names were not recorded, so the row is built as a series of generic labelled placeholder blocks, each reading "Client wordmark", evenly spaced and quiet in tone against the cream ground. The strip was described in observation as a marquee, but no marquee animation rule exists in the measured stylesheet, so no scrolling, sliding, or looping movement is built and no timing is assigned to it: the row rests static. If the row is wider than the screen on narrow viewports, it wraps or clips plainly rather than scrolling, as described in the responsive section. Nothing in the strip is a link.

## Large statement

A large statement paragraph in the elegant serif, set much larger than body text and given wide margins: "We believe a brand is more than a logo. It's the feeling people get when they think of you." Beneath or beside it sits the small label "Find out more", inert because its destination was not recorded, carrying the measured link hover easing. There is no supporting paragraph, image, or button row in this section; the statement carries the whole moment.

## Two photographs

Two large photographs stand side by side with a narrow gutter between them, equal in height and together spanning the page width inside the margins. Build them as labelled placeholder boxes in stone, brown, and blue-grey tones: "Placeholder: photograph — hotel interior in warm stone tones" and "Placeholder: photograph — gardens and water at dusk". No captions, credits, or links sit on or under them, and hovering changes nothing that was recorded.

## Selected projects

A section heading in small sans capitals reads "SELECTED PROJECTS". Below it, four project cards stand in a grid, each a large photograph placeholder above a serif project name and a short sans strapline. In order:

1. "Aldermere Hall" — "A landmark reimagined", placeholder "Placeholder: project photograph — stone hall above a lake".
2. "The Fernmoor Estate" — "A brand in the wild", placeholder "Placeholder: project photograph — estate grounds and woodland".
3. "The Crescent Row Hotel & Spa" — "A landmark reimagined", placeholder "Placeholder: project photograph — curved hotel facade".
4. "Millthorpe Hall" — "A new destination awaits", placeholder "Placeholder: project photograph — hall and gardens at golden hour".

The repetition of the strapline "A landmark reimagined" on the first and third cards is deliberate and is kept exactly as written. Only the first card does anything: choosing "Aldermere Hall" opens the project view. The other three cards are inert, because their project pages were not recorded. Over a card photograph on hover, a small pale pill-shaped label reading "View project" appears and follows the cursor within the card; its opacity easing carries the measured timing in the motion table, and under reduced motion or on touch screens it never appears. Beneath the grid sits the label "View all projects", inert because its destination was not recorded. There are no dates, categories, locations, or result figures on the cards.

## Testimonial

Below the project grid, one testimonial in large serif: "Harrowmere consistently delivers creative work of a high standard. They are the most innovative and forward-thinking creative partner we have worked with, and I would have no hesitation in recommending them." Beneath it, the attribution in small sans: "Eleanor Vance, Founder & Managing Director, Millthorpe Hall". There is no portrait, star rating, logo, or second testimonial, and nothing in the section is a link.

## Brand wordmark grid

A section label in small sans capitals reads "BRANDS WE'VE WORKED WITH", followed by a small grid of brand wordmarks. As with the client strip, the individual brand names were not recorded, so the grid is built from generic labelled placeholder blocks, each reading "Brand wordmark", arranged in neat rows on the cream ground. The grid is static, with no marquee, carousel, or hover behaviour, and nothing in it is a link.

## Footer and contact

The page ends in a pale footer and contact area, followed by a dark narrow bottom bar. The footer carries, in order: the short wordmark "Harrowmere" and the label "Say hello"; the two studio place labels "BRINDLEFORD" and "LARKHURST" in small sans capitals; a "CONTACT" label with the address hello@harrowmere.example; the two studio addresses "Studio 4, 12 Mill Lane, Brindleford" and "Harrowmere Collective, 8 Larkspur Square, Larkhurst"; the social handle "@harrowmerecollective"; the line "A part of Larkspur Group"; the line "2026 © Harrowmere Collective. All rights reserved."; the inert labels "Privacy policy" and "Cookie policy"; and a newsletter block headed "Sign up to our newsletter" with a "Name" field, an "Email" field, a "Sign up" label, and the line "By clicking Sign up, you are agreeing to our Privacy Policy." Arrange these groups across the footer in the order given; that arrangement is a build decision. The newsletter fields accept typing but send nothing and show no confirmation; every footer label, including the legal and social lines, is inert text, though the address is shown in full. Below the pale footer, a dark narrow bar in near-black closes the page, carrying no recorded text of its own. There is no back-to-top button or language switcher.

## Aldermere Hall project view

Choosing the first project card replaces the homepage with the Aldermere Hall view; choosing the wordmark in the header returns home. The header remains as on the homepage. The view opens with a large photograph of the hall, built as a labelled placeholder box in dusty blue, stone, and brown tones, labelled "Placeholder: project photograph — stone hall above still water", with the heading "Aldermere Hall" in large pale serif over it. On arrival, a solid dusty-blue field is seen for about a second before the photograph appears, mirroring the homepage load field; in the build it may show briefly and settle with the measured fullscreen-content timing in the motion table, and under reduced motion the photograph is simply present. Below the first photograph sits a second large photograph carrying the word "ALDERMERE" in large letters across it, built as a labelled placeholder box reading "Placeholder: project photograph — ALDERMERE lettering over the hall grounds". Beneath the photographs sit two link labels, "ALDERMERE HALL" and "aldermerehall.example", both inert because their destinations were not recorded. A body paragraph was present on this view but its text was not recorded, so no paragraph is built and no copy is invented in its place. There is no gallery, results section, next-project link, or enquiry form in the view beyond what is listed here.

## §8A Motion Table

Rendered capture completed at desktop 1440 by 900 and mobile 390 by 844, hovering per scroll step, no consent control clicked: 188 started animations on desktop and 94 on mobile (page heights 9593 and 7517). Rendered evidence confirms the earlier measured table: scroll reveals run 1200 ms cubic-bezier(.22,.61,.36,1) in both viewports, with child delays of 95, 190 and 285 ms on desktop; the hero wordmark layer settles at 1200 ms with a 600 ms delay; the header wrapper moves in 350 ms; navigation links ease transform in 300 ms on desktop hover; the header logo fades in 150 ms; and the cursor pill fades in 200 ms ease, seen on mobile hover targets. One soft easing curve dominates. Load fields (about a second) were observed directly. The client strip produced no marquee animation, so it stays static. Code-only accordion, table, search, carousel, and pop-up systems remain unbuilt.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero intro settle | Load | The full hero wordmark layer | The wordmark layer eases in opacity as the hero settles after the burnt-orange load field | 1200 ms | 600 ms | cubic-bezier(.22,.61,.36,1) | Opacity only | Measured; built, skipped under reduced motion |
| Burnt-orange load field | Load and reload | The hero photograph area | A solid burnt-orange field is seen for about a second, then the photograph appears; whether it is a placeholder or a slideshow frame was not verified | About a second, exact value not recorded | Not recorded | Not recorded | Not recorded | Observed directly; built only as a brief field settling with the hero intro timing above |
| Dusty-blue load field | Load | The project photograph area | A solid dusty-blue field is seen for about a second, then the hall photograph appears | About a second, exact value not recorded | Not recorded | Not recorded | Not recorded | Observed directly; built only as a brief field settling with the fullscreen timing below |
| Fullscreen content fade | Load | Fullscreen content layer on the project view | The content eases in opacity after a delay | 300 ms | 500 ms | ease-in-out | Opacity only | Measured; built on the project view settle |
| Body background colour | State change, not verified | The page body | The background colour eases between states after a matching delay | 350 ms | 350 ms | cubic-bezier(.22,.61,.36,1) | Colour only | Measured; available on the page, no visible change built |
| Scroll reveal | Scroll | Section blocks as they enter the viewport | The block eases from transparent to opaque; no dramatic slide was clearly visible in observation | 1200 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | Opacity only; group children share this timing, delayed children after 200 ms | Measured; built gently, content settled under reduced motion |
| Fade-up | Scroll | Section blocks marked for rising entry | Opacity and transform ease together as the block arrives | 1200 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | Opacity and transform | Measured; built only where a block plainly rises, otherwise settled |
| Reveal-grow | Scroll | Image blocks marked for clipped entry | A clip-path reveal opens over the image | 1200 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | Clip-path only | Measured; built on large placeholder faces |
| Grow, origin left | Scroll | Rules and bars growing from the left | The element scales horizontally from a left origin | 1000 ms | 0 ms | ease-in-out | Transform only; a top-origin variant runs 1200 ms and group children share the left-origin timing | Measured; built only on plain rules, none invented |
| Cursor pill | Hover | The pale "View project" pill over a project card | The pill fades in and follows the cursor inside the card, and fades out on leaving; observed fast, under half a second | 200 ms | 0 ms | ease | Opacity only | Measured and observed; built in this simple fading form, never on touch or under reduced motion |
| Buttons | Hover | Button labels and their underline layer | All properties ease together on hover | 300 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | All properties; arrow icons and emphasised underline layers share this timing | Measured; built on inert button-style labels |
| Link underline | Hover | The underline layer beneath text links | All properties ease together as the underline responds | 300 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | All properties | Measured; built on "Find out more" and footer labels |
| Header movement | Scroll or state change, not verified | The header and its wrapper | The header eases in transform as its state changes; sampling never verified the movement | 350 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | Transform only | Measured; header rests settled, no visible movement built |
| Header wordmark | State change, not verified | The header wordmark and its drawn paths | The wordmark eases in opacity, and its paths ease in fill | 150 ms opacity, 250 ms fill | 0 ms | cubic-bezier(.22,.61,.36,1) | Opacity and fill | Measured; wordmark rests settled |
| Header navigation | State change, not verified | The navigation row and its links | The row eases in opacity; each link eases all properties on hover | 250 ms row, 300 ms links | 0 ms | cubic-bezier(.22,.61,.36,1) | Opacity; all properties on links | Measured; link hover built, row rests settled |
| Search overlay | Not recorded | A search overlay, its results area, and its submit label | The overlay eases in opacity and transform, results ease in position, the submit label eases all properties | 250 ms overlay, 350 ms results, 300 ms submit | 0 ms | cubic-bezier(.22,.61,.36,1) | Opacity, transform, position | Measured; contents never recorded, so no search is built. Burger, accordion, and table code values at 250-300 ms are likewise unbuilt |
| Footer labels | Hover | Footer information and navigation label layers | All properties ease together on hover | 300 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | All properties | Measured; built on inert footer labels |
| Project gallery asset veil | Hover | The veil layer over a project gallery image | The veil eases in opacity over the image | 300 ms | 0 ms | cubic-bezier(.22,.61,.36,1) | Opacity only | Measured; built as a quiet veil on card placeholders |
| Accordion | Click | An accordion icon and item content | The icon eases in transform; content eases in height and opacity | 300 ms | 0 ms | cubic-bezier(.22,.61,.36,1) icon, ease-out content | Transform, height, opacity | Measured; no accordion recorded, none built |
| Newsletter pop-up | Not recorded | A newsletter pop-up, its input, and its consent checkbox | The pop-up eases in opacity, the input in border colour, the checkbox in all properties | 300 ms pop-up, 200 ms input and checkbox | 0 ms | ease on the checkbox, otherwise not recorded | Opacity, border colour, all properties | Measured; never observed on screen, not built |
| Carousel library system | Load and hover | A carousel spinner, arrows, pagination, and progress bar | The spinner rotates on a loop; arrows, pagination, and progress ease in colour and width | 1000 ms spinner loop, 200 ms arrows and pagination, 400 ms progress | 0 ms | linear spinner, ease-in-out arrows, ease progress | Rotation, colour, width | Library values, not site design; no carousel built |
| Client strip movement | Not recorded | The "WE WORK WITH" wordmark row | Described as a marquee in observation, but no marquee animation rule exists in the measured stylesheet | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the row static |
| Exact scroll-reveal form | Scroll | Page sections | Sections appear as they are reached; no dramatic slide or fade was clearly visible, and the exact form could not be verified beyond the measured reveal values above | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded beyond the measured values — build gently or settled |

No other motion exists in the build: no parallax, counter, page transition, or scroll-driven scaling, and pooled utility durations are never assigned to an element without a measured mapping. The kinetic character is a still, editorial portfolio that settles once on arrival — load field clearing, wordmark easing in — and then reveals its sections slowly as they are reached, with only link underlines, a quiet image veil, and the pale cursor pill answering the pointer.

## Responsive

Rendered capture ran at both desktop and mobile sizes and confirmed the same timings at each, but small-screen arrangement itself was not pinned down in observation, so the layout choices below are build decisions, stated plainly. Build decisions for narrow screens: keep the wordmark at the left and the navigation labels in a single row if they fit, otherwise let "About", "Projects", "Journal", "Contact", and "Say hello" wrap beneath the wordmark in small sans, all still inert except the wordmark; keep the hero full-bleed with "Harrowmere Collective" still cropped at the base of the photograph, scaling down so the cropping effect survives; keep the introduction, statement, and testimonial at readable sizes with the same margins; let the client wordmark row wrap into two or three rows of generic blocks rather than scrolling sideways; stack the two large photographs one above the other; stack the four project cards in a single column in the same order, names and straplines kept with their placeholders, and never show the cursor pill on touch; set the brand grid in two or three columns of generic blocks; stack the footer groups in the same order, headings kept with their items, the newsletter fields full width, and the dark bottom bar still closing the page. The project view stacks the same way, the pale heading scaling down over its photograph and the "ALDERMERE" photograph following beneath. Nothing scrolls horizontally at any width, and every timing is identical at both sizes.

## What does not exist

- No pages for "About", "Projects", "Journal", or "Contact", and no project pages for the second, third, or fourth cards; those labels are inert.
- No working search overlay or burger menu, despite their measured timings; their contents were not recorded.
- No newsletter pop-up; it exists in code but was never observed on screen, and the footer newsletter fields send nothing.
- No marquee movement in the client strip; no such animation rule was measured, so the row is static.
- No body paragraph on the project view; its text was not recorded and none is invented.
- No client or brand names in the wordmark rows; only generic labelled blocks.
- No accordion, table, or carousel, despite measured code values for each; none was recorded in the design.
- No statistics, awards, founding story, team section, or enquiry form beyond the footer contact block.
- No working footer, legal, social, or project links; only the wordmark and the first card switch views, and the only addresses shown end in .example.
- No audio player, video player, counter, or parallax.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography or logo artwork; every image and wordmark is a labelled placeholder box.

## Build

Build one self-contained page with no external requests: no web fonts, image files, libraries, or audio/video files. Use a generic elegant high-contrast serif for display text and a generic plain sans for body and capitalised labels; use the seven measured colours only, mixing photograph tones at partial opacity. Lay the homepage out in order: header ("Harrowmere" left; "About", "Projects", "Journal", "Contact", "Say hello" right; 300 ms link hovers; only the wordmark acts); full-bleed hero placeholder with "Harrowmere Collective" cropped at its base, settling after a brief burnt-orange field, wordmark easing over 1200 ms after 600 ms; introduction exactly as written; "WE WORK WITH" static generic blocks; statement exactly as written with inert "Find out more"; two photograph placeholders; "SELECTED PROJECTS" four cards in order with the 200 ms fading cursor pill, only the first card opening the project view, inert "View all projects" beneath; testimonial exactly as written; "BRANDS WE'VE WORKED WITH" static generic grid; pale footer groups in order with inert newsletter block, closed by the dark bottom bar. Sections reveal over 1200 ms where the motion table assigns them. The project view reuses the header: large hall placeholder with "Aldermere Hall" in pale serif, settling after a brief dusty-blue field, "ALDERMERE" placeholder beneath, inert "ALDERMERE HALL" and "aldermerehall.example" labels, no body paragraph. Under reduced motion everything rests settled, with no load fields, reveals, or cursor pill.

## Verify

- The homepage reads in order: header, full-bleed hero with the cropped studio name, introduction, client strip, large statement, two photographs, selected projects, testimonial, brand grid, pale footer, dark bottom bar; the first card opens the Aldermere Hall view and the wordmark returns home.
- On arrival the burnt-orange field clears and the hero wordmark settles over 1200 ms after a 600 ms delay; on the project view the dusty-blue field clears the same quiet way; under reduced motion neither field appears.
- The client strip and brand grid are static rows of generic blocks with no names and no sideways movement.
- The four project cards keep their order and repeated strapline, the "View project" pill fades over 200 ms and follows the cursor only inside a card, and only the first card does anything.
- The statement, introduction, and testimonial read exactly as written, with the fictional attribution.
- The footer newsletter fields accept typing, send nothing, and show no confirmation; no pop-up appears.
- The project view shows the pale heading, the "ALDERMERE" photograph, and the two inert labels, with no invented paragraph.
- Only the seven measured hex values appear in the build, burnt orange and dusty blue stay in their load fields and placeholder tones, and no real photography or artwork is loaded.
- Every label except the wordmark and the first card is inert, and the only addresses shown end in .example.
- At 390 px wide sections stack in order, nothing scrolls horizontally, the cursor pill never appears on touch, timings are unchanged, and under reduced motion everything rests settled and fully visible.
