---
title: Rare Occasion, Ltd.
sourceUrl: https://www.specialoffer.inc/
siteType: Creative Agency
author: tole
tags: creative-studio, client-lists, slideshow, condensed-type, project-archive
---

# Rare Occasion, Ltd.

## Role

You are a front-end developer building the website of Rare Occasion, Ltd., a small creative technology studio working across music, fashion, brands, and cultural institutions. The homepage is one long scrolling page on a pale beige ground: a fixed corner navigation, a very large condensed capital headline, a full-bleed photographic project sequence with a progress indicator and fading captions, dense four-column client lists in small type, a portrait-and-museum section, a ten-person team list, a contact section, a dated press list, further full-bleed project images, and a one-line footer. A second view, the project archive, repeats the fixed navigation and the opening project image above a search field and an archive area whose entries were never verified, so none is invented. The studio name switches back to the homepage from the archive, and "Project Archive" switches to the archive; "Information", "Contact", the contact button, the press entries, and the search field are inert, because where they lead and how they behave were never verified. No real photography, portrait, or logo is loaded: every image area is a labelled placeholder box.

## Goal

The site should feel like a printed roster that happens to move. Pale beige and black carry almost everything, the type does the shouting — one enormous condensed headline, then page after page of small, dense, plainly set names — and full-bleed photographic fields break the lists at full width. A single deep blue vertical tab and the colour inside the placeholder fields supply nearly all the chromatic incident. Motion is sparse and mechanical: project slides cross-fade while a thin progress bar runs its seven-second cycle, captions fade in and out as slides change, navigation labels blink in hard steps rather than easing, and the fixed header's opacity cross-fades as its state changes. Nothing bounces, nothing parallaxes, nothing rises gently into place, and every list rests still and fully readable.

## Rules

- Use only the fictional studio name, client names, people, projects, publications, and copy written in this prompt. Invent no further clients, team members, projects, press entries, archive entries, or contact details.
- Keep the palette to the six measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other visible colour is described in words only and set as a named colour word or as black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The headline is built complete, in its final visible state, with a static block cursor after the final letter. No opening black screen, no letter-by-letter typing, no red flash, and no address panel is built, whatever was glimpsed during loading.
- The client, team, and press lists contain exactly the names given here, in the given order. Cut-off copy stays cut off; nothing is completed or corrected.
- Every photograph, portrait, and logo is a labelled placeholder box. No real media is loaded, and no placeholder is given a photographic texture or invented detail beyond its flat named-colour or measured-hex field and its label.
- "Information", "Contact", the contact button, the press entries, and the search field stay inert, because what any of them opens was never verified.
- Respect reduced-motion preferences: under reduced motion the slideshow rests on its first slide, the progress bar rests full or hidden, captions rest visible, and no label blinks.
- No banner, chat widget, award badge, consent prompt, or marketing overlay appears anywhere on either view.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values were confidently measured:

- Deep blue #0500ad: the saturated blue of the vertical project tab and the strongest accent on the page.
- Bright blue #4378ff: a lighter, electric blue for secondary accents inside project fields.
- Signal red #de0000: the hard red glimpsed in the loading sequence and held in reserve for the progress indicator's accent.
- Pale yellow #ECDC5A: a flat, poster-like yellow used inside placeholder fields.
- Peach #FEC476: a warm peach used inside placeholder fields.
- Leaf green #00a726: a flat green used inside placeholder fields.

No other hex value was confidently measured, so every remaining visible colour is described in words only: pale beige for the page ground; black for the headline, the lists, and all body text; white for text set over photographic fields and for the fixed navigation where it crosses an image; and mid grey for hairlines and secondary detail. Placeholder boxes use flat fields in the measured yellow, peach, green, and blues above, or in named-colour fields of charcoal, warm brown, and slate, never new hex values. The overall impression is a beige printed sheet with black type, interrupted at full width by saturated photographic colour and one deep blue tab.

Typography by character only, never by name. The headline and section headings are a huge, tall, narrow, bold, condensed sans-serif character, set in capitals, tight enough that a single line fills the width of the page. The client lists, team list, press list, navigation, and captions use a small, plain, narrow sans-serif character in the same broad family feeling, regular weight, mixed case for names and capitals only where a heading demands it. Nothing is set in a serif character in the visible layout, and no script or decorative face appears; the whole typographic contrast is scale — one enormous condensed line against hundreds of small names.

## Fixed corner navigation

Navigation is fixed to the corners of the viewport rather than gathered into a conventional header bar. At the top left sits the studio name reading exactly "Rare Occasion, Ltd."; at the top centre, the label reading exactly "Project Archive"; at the top right, the label reading exactly "Information"; and at the bottom right, the label reading exactly "Contact". All four are small plain text with no background panel, no rule line, and no shadow, set in white where they cross a photographic field and in black where they cross the beige ground. "Project Archive" switches to the archive second view, and on that view "Rare Occasion, Ltd." switches back to the homepage; on the homepage the studio name is inert. "Information" and "Contact" are inert on both views. On narrow screens the top-right label shortens to read exactly "Info". The header's opacity cross-fades over 300 ms with cubic-bezier(0, 0, 0.2, 1) when its state changes, recorded repeatedly at both captured sizes; the exact trigger and resting opacities were not captured, so the build keeps the navigation fully visible at rest and uses that timing only for the cross-fade between its white-over-image and black-over-beige states. Navigation labels blink in hard steps: on desktop, hovering or focusing a label blinks it over 250 ms with a stepped keyframe at the halfway point, repeating for as long as the pointer rests there; on narrow screens, "Info" and "Contact" blink permanently over 500 ms with the same stepped halfway keyframe. No colour change, underline, or size change accompanies the blink, and under reduced motion no label blinks.

## Headline

Below the fixed navigation, filling the width of the beige ground, stands the headline in huge condensed black capitals reading exactly "THERE BUT FOR A TURN OF LUCK GO I", followed by a static black block cursor after the final letter. The line is complete and readable the moment the page appears. Whether it ever cycles to another phrase could not be verified, so this single line is the whole headline and it never changes. The cursor does not blink in the build: the measured blinking animation was found attached to the navigation labels in the rendered capture, not to this cursor, so the cursor rests solid. No sub-headline, introduction, or button accompanies it.

## Opening project sequence

Directly under the headline runs a full-bleed photographic project sequence, edge to edge, with no margin and no frame. Its first slide is a placeholder labelled exactly "Placeholder: pop singer in a saturated studio portrait", a flat field in pale yellow #ECDC5A with its label small and dark where it stays readable. Over the lower left of the slide sits the project caption reading exactly "Mina Vale — glass", in small white text. Down one side runs a vertical tab in deep blue #0500ad with white text reading exactly "mina vale / mirror songs / encore", set vertically so it reads bottom to top. A thin progress indicator runs with the sequence: its bar travels over 7,000 ms with linear easing, restarting with each slide, and its fill width updates smoothed over 100 ms with ease. When the cycle completes, the sequence advances: the outgoing and incoming slides cross-fade over 300 ms with ease, and the caption fades over 300 ms with ease as it changes, recorded many times over at desktop size. Only two project names were verified, so the sequence holds exactly two slides — the opening singer portrait captioned "Mina Vale — glass" with its blue tab, and a second placeholder labelled exactly "Placeholder: fashion designer collection photograph" in a flat peach #FEC476 field, captioned exactly "Juno Hartley" with no tab — and then loops. Any sideways travel of the slides was seen only as positions, never as a timed transition, so the build cross-fades in place with no horizontal slide. Under reduced motion the sequence rests on the first slide with its caption visible and the progress bar still.

## Client lists

Below the project sequence, on the beige ground, stand the client lists in four columns of small black text, each column under its own heading. The headings read exactly, in order, "People", "Music", "Companies", and "Institutions", and the columns hold exactly these names in this exact order, with no further names added:

- "People": "Marta Ellison", "Felix Marlowe", "House of Linen", "Paper Plane Quarterly", "Sasha Vale", "Juno Hartley", "Mina Okafor", "Brenner", "Almost Famous", "Night Signal", "Theo Marchetti", "Harbor Craft Fair".
- "Music": "Nico Fern", "Lola Reyes", "Northline Records", "Basement Radio", "Mina Vale", "Harbor Records", "The Ferns", "Lin Hsiao", "Sana Iqbal", "Vera Lume", "Dario Sol", "Romy Hart", "Night Train Radio", "Crownline", "Sona Music", "OPALINE", "Miles Corin", "Velvet Antelope", "DJ Meridian".
- "Companies": "7AM", "Studio 9 / 3AM", "Blank Studio", "Amara Drinks", "Blue Green Works", "Coastal Picture Project", "Carmina", "Coinfield", "Citronne", "The Department Store", "Ergon", "Fantina", "PlayAbove", "Glimmer", "Kindred", "H&N", "Kensington Row", "Harbor Opera", "Found Planet", "Maison Corvane", "Maison Céleste", "Channel Nine", "Stride", "Homecoming", "First Ceremony", "Casa Prata", "Quarter Loaves", "Open Maps", "Splash", "Ember Date", "Widow's Vine".
- "Institutions": "Fondazione Bellini", "Harlow Foundation", "FIELD", "Museum of Contemporary Art, Harbor City", "Museum of Modern Works (MoMW)", "New Lab", "Atelier North", "Performia", "The Next Museum", "Harbor City Museum of Art", "Revival Society", "Type Designers' Circle", "University of Harbor City", "Yarrow University".

The columns are plain text with generous line spacing and no logos, links, rules, or grouping beyond the four headings. The names are inert. Nothing in the lists animates: no reveal, no hover change, and no filtering was recorded, so the lists rest exactly as set.

## Portrait and museum section

Next, still on beige, a section pairs two image placeholders with two large condensed headings. On one side stand a placeholder labelled exactly "Placeholder: portrait of a fictional princess in evening dress", a flat charcoal field, and beside it a smaller placeholder labelled exactly "Placeholder: museum wordmark panel", a flat white field with its label in black. Against them, the headings read exactly, in order, "PRIZE WINNING CREATIVE TECH STUDIO" and "ART DIRECTION & DESIGN FOR / A SPREAD OF CULTURAL? PROJECTS", the question mark set exactly as shown and the slash marking the line break. No paragraph, credit line, or button accompanies the headings, and neither placeholder is a link.

## Team list

The team section opens with the condensed heading reading exactly "FROM A TEN PERSON TEAM OF / DESIGNERS, DIRECTORS, AND PRODUCERS", the slash marking the line break. Below it, in the same small plain text as the client lists, stand exactly these ten entries in this exact order, the first carrying no role and the rest carrying theirs after a slash: "Ellis Marlowe", "Priya Anand / Executive Director", "Clara Whitfield / Studio Director", "Jonas Feld / Art Director", "Marcus Vane / Art Director", "Theo Lindqvist / Designer", "Rafael Ortiz / Designer", "Nadia Perret / Developer", "June Okafor / Senior Producer", and "Daniel De Luca / Creative Assistant". No photographs, biographies, or links accompany the names, and the list rests still.

## Contact section

The contact section opens with the condensed heading reading exactly "CONTACT RARE OCCASION, LTD.". Beneath it sits a paragraph that reads exactly "Rare Occasion's work encompasses creative direction, art direction, campaign identity, visual identi…" — cut off mid-word with an ellipsis, exactly as set, and never completed. Below that, a line reads exactly "For more information on Rare Occasion, Ltd., please submit your inquiry to office@rareoccasion.example", and below that a plain button reading exactly "Contact Us". The button is inert and submits nothing; no form fields appear anywhere in the section.

## Recent press

The press section opens with the heading reading exactly "Recent Press:", followed by exactly these ten dated entries in this exact order, each ending in the word "View": "May 2025 Transfer Weekly View", "February 2025 The Harbor Times View", "January 2025 Papered Rooms View", "November 2024 It's Nice Out View", "November 2024 Almost Famous View", "October 2024 Type Designers' Circle View", "July 2024 The Harbor Times View", "July 2024 Harbor Style View", "October 2022 The Other Review View", and "April 2020 Hype Sheet View". The entries are small plain text, inert, with no thumbnails, summaries, or hover change recorded.

## Closing project images and footer

After the press list, the page returns to full-bleed project imagery: the same two verified projects appear again at full width — the placeholder labelled exactly "Placeholder: pop singer in a saturated studio portrait" captioned "Mina Vale — glass" with its deep blue #0500ad vertical tab reading "mina vale / mirror songs / encore", and the placeholder labelled exactly "Placeholder: fashion designer collection photograph" captioned "Juno Hartley". Scrolling moves through them normally; no scroll-driven sideways travel is built, because its timing was never recorded, and no further project names were verified, so none is invented. The page closes with a single footer line in small black text reading exactly "© 2016 – 26, All Rights Reserved." No footer columns, social links, or newsletter field appear.

## Project archive second view

Activating "Project Archive" switches from the homepage to the archive second view, and activating "Rare Occasion, Ltd." there switches back; the switch itself has no recorded timing, so it is instant. The archive view keeps the same fixed corner navigation — studio name top left, "Project Archive" top centre, "Information" top right (shortening to "Info" on narrow screens), "Contact" bottom right, with the same blinking behaviour — then repeats the opening project image: the placeholder labelled exactly "Placeholder: pop singer in a saturated studio portrait" with the caption "Mina Vale — glass" and the deep blue vertical tab. Below the image sits a search field with the placeholder text reading exactly "Search"; the field is inert and filters nothing, because its behaviour was never verified. Below the field, the archive area rests empty on the beige ground: its entries were never verified, so no project rows, dates, thumbnails, or categories are invented. The headline, client lists, team, contact, and press sections do not repeat on this view.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the page, hovering links and controls at each scroll step, and clicking non-anchor controls, with no consent control ever clicked. The desktop page measured 7,346 px tall and the mobile page 6,831 px tall, both without errors. On desktop, 31 animations were recorded as started and 12 as cancelled or otherwise ended; on mobile, 214 were recorded as started and 153 as cancelled or otherwise ended, the mobile count dominated by a progress fill updating over and over. The headline findings against the earlier stylesheet-only table are fivefold. First, the blinking animation is real and rendered, but it belongs to the navigation, not the headline cursor: on desktop it runs 250 ms with a stepped keyframe at the halfway point on the "Information" label, the studio name, "Project Archive", and "Contact" as they are hovered and clicked, while on mobile "Info" and "Contact" carry it permanently at 500 ms with the same stepped halfway keyframe — where the earlier table had attached the 250 ms blink to the cursor after the headline and left it unbuilt. Second, the project sequence is a timed slideshow: on mobile a progress bar travels over 7,000 ms with linear easing, restarting three times in the capture, its fill width updating over 100 ms with ease 201 times, and slides cross-fade over 300 ms with ease — where the earlier table had recorded only an untimed scroll-driven sideways sequence. Third, captions fade over 300 ms with ease, recorded 24 times on desktop as slides changed, a behaviour the earlier table never mentioned. Fourth, the fixed header's opacity cross-fades over 300 ms with cubic-bezier(0, 0, 0.2, 1) at both sizes, likewise unrecorded before. Fifth, the generic 300 ms ease-out reveal from the stylesheet was not seen running on any element in the rendered capture, so it stays recorded-only and unbuilt, and the lazy-image preloader spin likewise never appeared. The opening black screen, letter-by-letter typing, red flash, and address panel were not captured as timed animations and remain unbuilt, with the headline complete and its cursor static; sideways slide travel was seen only as resting positions offset by one viewport width, never as a timed transition, so no horizontal slide is built.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Slideshow progress bar | Slide cycle, narrow screens recorded | Progress indicator bar | Bar travels across its track and restarts with each slide | 7,000 ms | 0 ms | linear | Transform; one cycle per slide | Measured in rendered capture on mobile; built at both sizes |
| Progress fill update | Slide cycle | Progress indicator fill | Fill width updates in small smoothed steps | 100 ms | 0 ms | ease | Width only; repeated | Measured in rendered capture on mobile, 201 times; built |
| Slide cross-fade | Slide change | Project slides | Outgoing slide fades out as the incoming slide fades in | 300 ms | 0 ms | ease | Opacity only; one iteration | Measured in rendered capture on mobile; built |
| Caption fade | Slide change | Project caption, lower left | Caption fades out and the next caption fades in | 300 ms | 0 ms | ease | Opacity only; one iteration | Measured in rendered capture on desktop, 24 times; built |
| Navigation blink, desktop | Hover or focus | "Information", studio name, "Project Archive", "Contact" | Label switches off and on in hard steps while hovered | 250 ms | 0 ms | linear with stepped keyframe at 50% | Opacity; repeats while hovered | Measured in rendered capture on desktop; built |
| Navigation blink, mobile | Always, narrow screens | "Info" and "Contact" | Label switches off and on in hard steps, permanently | 500 ms | 0 ms | linear with stepped keyframe at 50% | Opacity; repeats indefinitely | Measured in rendered capture on mobile; built |
| Header opacity cross-fade | State change while scrolling | Fixed corner navigation | Whole navigation fades between its over-image and over-beige states; trigger and resting opacities not captured | 300 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | Opacity only; one iteration | Measured in rendered capture at both sizes; built for the state cross-fade |
| Headline typing | Load | Huge headline | Letters were seen appearing one by one after a black screen | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not captured as timed animation; not built, headline complete |
| Loading sequence | Load and reload | Full-screen stages | Black screen, red flash, and address panel were glimpsed in turn | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, transient; not built |
| Headline cursor blink | Load | Block cursor after the headline | No blinking was captured on the cursor; the measured blink belongs to the navigation | Not recorded | Not recorded | Not recorded | Not recorded | Not built; cursor static |
| Generic reveal | Load | Unidentified elements | A 300 ms ease-out reveal exists in the stylesheet but was not seen running | 300 ms | Not recorded | ease-out | Opacity | Measured stylesheet value only; not built |
| Lazy-image preloader spin | Loading | Image preloader | A spinning preloader exists in the stylesheet but never appeared | Not recorded | Not recorded | Not recorded | Rotation | Keyframes name measured only; not built |
| Sideways slide travel | Slide change or scroll | Project slides | Slides were seen resting offset by one viewport width, with no timed transition captured | Not recorded | Not recorded | Not recorded | Not recorded | Positions observed only; not built, cross-fade instead |
| View switch | "Project Archive" and studio name activation | Homepage and archive second view | Views swap | Not recorded | Not recorded | Not recorded | Not recorded | Build mechanism; instant |

No other motion exists in the build: no parallax, no scroll reveal, no counter, no hover rise, underline, or colour change, no image zoom, and no decorative loop beyond the slideshow cycle and the navigation blink. The kinetic character is a printed roster interrupted by a mechanical slideshow — hard-stepped blinking labels, a seven-second progress bar, and captions dissolving as slides change.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, measuring 7,346 px and 6,831 px tall respectively, while the earlier observation covered one desktop size only, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: on mobile the top-right navigation label shortens to "Info", and "Info" and "Contact" blink permanently over 500 ms with a stepped halfway keyframe, where desktop labels blink only while hovered, over 250 ms; the slideshow progress bar, fill updates, and slide cross-fades were recorded on mobile at 7,000 ms linear, 100 ms ease, and 300 ms ease; caption fades and the header opacity cross-fade recorded the same 300 ms values at both sizes; and the page is one long scroll at both sizes. Build decisions for narrow screens: keep the four corner labels in their corners with the shortened "Info"; let the headline wrap to two or three lines at the same condensed character, still filling the width, with its static cursor after the final letter; keep the project sequence and closing images full-bleed with captions lower left and the blue tab vertical; set the client lists in two columns — "People" beside "Music", then "Companies" beside "Institutions" — preserving every name and order; stack the portrait and museum placeholders above their headings; keep the team, contact, and press lists in one column; and keep the archive search field full width. Every recorded timing stays identical at narrow widths except the navigation blink, which takes its recorded mobile value, and nothing scrolls horizontally at any width.

## What does not exist

- No opening black screen, letter-by-letter typing, red flash, or address panel; the headline is complete on arrival.
- No blinking headline cursor; the cursor rests solid, and the measured blink belongs to the navigation.
- No generic scroll reveal and no lazy-image preloader spin as page design.
- No scroll-driven or timed sideways slide travel; slides cross-fade in place.
- No further clients, team members, projects, or press entries beyond those listed, and no archive entries at all.
- No working "Information", "Contact", contact button, press entries, or search field; all stay inert.
- No headline phrase cycling; the single headline line never changes.
- No prices, forms, newsletter field, social links, or footer columns.
- No real photography, portrait, or logo; every image area is a labelled placeholder box with a flat field.
- No banner, chat widget, award badge, consent prompt, or marketing overlay anywhere.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic condensed bold sans-serif stack for the headline and section headings and a generic plain narrow sans-serif stack for navigation, lists, and captions. Hold the six measured hex values — #0500ad, #4378ff, #de0000, #ECDC5A, #FEC476, and #00a726 — as the only hex values in the build, describing pale beige, black, white, charcoal, warm brown, slate, and mid grey in words. Lay out the homepage in exact order: the fixed corner navigation with "Rare Occasion, Ltd." top left, "Project Archive" top centre, "Information" top right, and "Contact" bottom right, labels blinking over 250 ms in hard steps while hovered on desktop, the header opacity cross-fading over 300 ms with cubic-bezier(0, 0, 0.2, 1) between its over-image and over-beige states; the huge condensed headline "THERE BUT FOR A TURN OF LUCK GO I" complete with a static block cursor; the full-bleed two-slide project sequence — "Mina Vale — glass" with its deep blue #0500ad vertical tab "mina vale / mirror songs / encore", then "Juno Hartley" — cross-fading over 300 ms with ease, captions fading over 300 ms with ease, the progress bar travelling over 7,000 ms linear per slide with its fill updating over 100 ms with ease; the four client columns "People", "Music", "Companies", and "Institutions" with exactly the names and orders specified; the portrait and museum placeholders beside "PRIZE WINNING CREATIVE TECH STUDIO" and "ART DIRECTION & DESIGN FOR / A SPREAD OF CULTURAL? PROJECTS"; the ten-person team list under its heading; the contact section with its cut-off paragraph, the office@rareoccasion.example line, and the inert "Contact Us" button; the ten dated press entries under "Recent Press:"; the two closing full-bleed project images; and the footer "© 2016 – 26, All Rights Reserved.". The archive second view holds the same corner navigation, the opening project image with caption and tab, the inert "Search" field, and an empty archive area, with "Project Archive" and the studio name switching views instantly. At narrow widths, shorten "Information" to "Info", blink "Info" and "Contact" permanently over 500 ms in hard steps, wrap the headline, set the client lists in two columns, stack the portrait section, and keep every other recorded timing identical. Under reduced motion, rest the slideshow on its first slide, keep captions visible, still the progress bar, and stop all blinking.

## Verify

- The corner navigation reads "Rare Occasion, Ltd.", "Project Archive", "Information", and "Contact" in their corners; hovering a label on desktop blinks it in hard steps, and "Information" and "Contact" open nothing.
- The headline "THERE BUT FOR A TURN OF LUCK GO I" is complete on arrival with a static cursor, and no black screen, typing, red flash, or address panel appears on load or reload.
- The project sequence shows "Mina Vale — glass" with its deep blue vertical tab, then "Juno Hartley", cross-fading over 300 ms as the progress bar completes its seven-second cycle and restarts, captions fading with each change.
- The four client columns hold exactly the specified names in order under "People", "Music", "Companies", and "Institutions", resting still with no hover change.
- The portrait and museum placeholders stand beside "PRIZE WINNING CREATIVE TECH STUDIO" and "ART DIRECTION & DESIGN FOR / A SPREAD OF CULTURAL? PROJECTS", question mark included.
- The team list holds exactly ten entries in order under its heading, the first without a role.
- The contact heading, cut-off paragraph ending "visual identi…", the office@rareoccasion.example line, and the inert "Contact Us" button appear in order and submit nothing.
- "Recent Press:" holds exactly the ten dated entries in order, all inert, followed by the two closing project images and the footer "© 2016 – 26, All Rights Reserved.".
- "Project Archive" opens the archive view with the same navigation, opening image, inert "Search" field, and empty archive area; the studio name returns home.
- At 390 by 844 the top-right label reads "Info", "Info" and "Contact" blink permanently in hard steps, the headline wraps, client lists sit in two columns, and the slideshow timings match the desktop values.
- Under reduced motion the slideshow rests on its first slide and nothing blinks.
- No generic reveal, preloader, sideways slide travel, banner, consent prompt, marketing overlay, or real media appears anywhere.
