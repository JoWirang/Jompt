---
title: Winglight Studio
sourceUrl: https://stagecrew.studio/
siteType: Agency & Studio
author: tole
tags: design-studio, project-list, minimal-header, black-and-white, portfolio-index
---

# Winglight Studio

## Role

You are a front-end developer building the website of Winglight Studio, a deliberately small international design practice with a fierce collaborative streak. The build has two views in one page: a Work view, which is a long single column of large project photographs with small titles set out on the white space beside them, and an Info view, which explains the studio in numbered sections and ends with a huge pale wordmark laid over a large orange fabric photograph. A fixed white header sits over both views, carrying the studio name on the left and a short navigation row on the right, with the current view marked by a black pill. There is no shop, no checkout, no account system, no contact form, and no large hero headline anywhere; the work itself is the opening statement, and the single sentence that introduces the studio waits near the bottom of the Work view, above the footer.

## Goal

The site should feel like a quiet white room with pictures hung down one side: white ground, black type, nothing decorative competing with the photography. The photographs carry all the colour — a red fashion image, an orange fabric image, black-and-white dance images — while every interface element stays black on white except the one black pill that marks the active navigation item, whose label is white. Type is a plain sans-serif throughout, small and businesslike, bold only where a name needs to hold its place. Motion is nearly absent, and that restraint is the point: the only timed movement measured in rendered capture is a plain white overlay lifting away at load in a tenth of a second, after which the page simply sits there. Project images do not zoom, lift, or change colour under the pointer. Nothing bounces, drifts, parallaxes, loops, or scrolls sideways. Every photograph is a labelled placeholder box; no real media is loaded.

## Rules

- Use only the fictional studio name, project titles, people, and copy written in this prompt. Invent no further projects, clients, people, places, dates, prices, or contact details.
- No measured hex value exists for this design, so the palette is described in words only. Do not introduce any hex value anywhere, including shadows, gradients, borders, and placeholder fills; white, black, grey, red, and orange are set as named colour words or mixed from black at partial opacity, never as new hex values.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Build exactly four project rows, the four named in this prompt, in the order given. The full length of the original list and its complete order were not verified, so do not pad the list out to look longer.
- The navigation items other than Work and Info are static, inert labels, because their destinations were not recorded. Only Work and Info switch views.
- The footer clock is static text showing the reading given in this prompt. Do not make it tick, because the ticking pace was not recorded as a timed system.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: red fashion photograph".
- Respect reduced-motion preferences: under reduced motion the load overlay is skipped entirely and every element rests settled and fully opaque in its final state.
- No banner, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No hex value was confidently measured for this design, so no hex value appears in the build. Colour is described in words only:

- White: the page ground on both views, the fixed header, the wide empty right-hand side of every project row, and the label inside the active navigation pill.
- Black: all text, the studio name in the header, the project titles, the service labels, the numbered section headings on the Info view, and the solid pill behind the active navigation item.
- Grey: only as a passing state — a hovered navigation label looks faded and grey — and as a possible tone inside the black-and-white placeholder photographs. Grey is mixed from black at partial opacity over white; no separate grey value is introduced.
- Red: inside one fashion photograph placeholder only.
- Orange: inside the large fabric photograph placeholder on the Info view only, where the huge wordmark over it is a pale, washed-out tone, close to white but warmed by the fabric beneath.
- Full colour generally inside the project photographs, including the red fashion image and the orange fabric image, set against black-and-white dance images.

The overall impression is a black-on-white index card system: the interface contributes exactly two tones, and every other colour arrives inside a picture frame.

Typography by character only, never by name. Everything is a plain, neutral sans-serif with no decorative detail, no serifs, no monospace, and no italics. The header studio name is bold and small, set in capitals. Project titles are small and bold. Service labels at the far right of each row are small and regular. Navigation labels are small and regular, turning white only inside the black active pill. Body copy — the introduction paragraph, the numbered Info sections, and the footer lines — is regular weight at a comfortable reading size, left-aligned, with generous line spacing and no justification. The one typographic event on the site is the wordmark on the Info view: the studio name set very heavy, very wide, and enormous, in capitals, pale against the orange fabric, large enough to read as a graphic shape before it reads as a word. Nothing else on either view approaches that scale; the contrast between the tiny index type and that single giant word is the whole typographic idea.

## Header

Both views share one fixed header across the top of the page, white, with no visible border, shadow, or dividing rule recorded. On the left sits the studio name, "WINGLIGHT", in small bold black capitals. On the right sits a single row of five small navigation labels, in this exact order: "Work / Info / Wings / Social / Email". The slashes here describe the order of the row, not literal characters between the labels; each label is its own item with even spacing between items. The label for the current view sits inside a solid black pill with rounded ends, and its text turns white; on the Work view the pill holds "Work", and on the Info view the pill holds "Info". The other four labels are plain black text on white. Choosing "Info" from the Work view replaces the project list with the Info view and moves the pill from Work to Info, with no page flash and no transition timing recorded; choosing "Work" returns the same way. "Wings", "Social", and "Email" are inert labels that lead nowhere in the build, because their destinations were not recorded. Hovering a navigation label makes that label look faded and grey, quickly; no timing was recorded for the fade, so in the build the dim is instant and the label returns to full black the moment the pointer leaves. The header stays fixed while the page scrolls beneath it, and the content of each view begins below it with clear white space, never tucked underneath the header text.

## Work view — project list

The Work view has no hero, no headline, and no introductory text at the top. Directly below the header, the project list begins: a long single column of large project photographs running down the left side of the page, each photograph occupying roughly forty percent of the page width, with the remaining sixty percent left as empty white. Each project is one row. The photograph sits at the left of its row. The project title, in small bold black type, sits out on the white right-hand side at about the vertical middle of its photograph, so the eye crosses a stretch of blank white between picture and name. A short service label in small regular black type sits at the far right edge of the row, roughly level with the title. Rows are separated by generous white gaps; there are no rules, numbers, dates, or dividing lines between them, and no captions under the photographs.

Exactly four project rows are built, in this exact order, each with its photograph placeholder, title, and service label:

1. "Tomas Rye" — service label "Photography" — placeholder labelled "Placeholder: portrait photograph in full colour".
2. "INNERFIELD" — service label "Visual Identity" — placeholder labelled "Placeholder: black-and-white dance photograph".
3. "HALDEN" — service label "Digital" — placeholder labelled "Placeholder: red fashion photograph".
4. "Mara Quinn" — service label "Photography + Film" — placeholder labelled "Placeholder: black-and-white dance photograph, second frame".

The exact service label attached to each original row was not recorded; the four labels above are drawn from the studio's own list of expertise on the Info view and are part of the fictional copy of this prompt, so build them exactly as written and add no others. The full count of projects in the original list and its complete top-to-bottom order were not verified — the list is long, titles reveal as they enter view, and a reload restored a mid-page scroll position, so the first project seen after reloading differed from the first seen on the initial load. The four rows above are therefore the whole built list, presented as a complete list in their own right, with no "more projects" control, no counter, and no suggestion that further rows exist below.

Project rows are static. Hovering a project photograph produces no visible change at all: no zoom, no overlay, no colour shift, no title movement, confirmed by hovering twice in observation and by rendered capture, where hovering the rows started no animation on either viewport. The titles and photographs are not all visible at once on a tall list; they appear as they enter view while scrolling. No reveal timing was recorded for that appearance, and rendered capture started no scroll-triggered animation, so in the build every row simply rests in its final visible state and scrolling is ordinary page scrolling with no reveal effect added.

## Work view — introduction and footer

Near the bottom of the Work view, after the last project row and a stretch of white space, sits the studio's single introducing sentence, in regular black body type, left-aligned, reading exactly: "WINGLIGHT is a deliberately small, international design studio with a fierce collaborative streak." This sentence is the closest thing the site has to a headline, and it deliberately arrives after the work rather than before it. Below it sits the footer, in the same small regular black type, as three lines in this exact order:

- "For new partnerships and general enquiries, reach out on: office@winglight.example"
- "© 2026 / We do not use AI, generative or otherwise, in our work."
- "14:07:32 Central European Time"

The third line is a clock reading. In the original it ticks as a live clock; its pace was not recorded as a timed system, so in the build it is static text that never changes, showing exactly the reading above. The footer has no columns, no address block, no social icons, no newsletter field, and no back-to-top control. The contact address is the only contact detail on the site, and it uses an example domain, as written.

## Info view — numbered sections

Choosing "Info" replaces the project list with the Info view under the same fixed header, with the black pill now holding "Info". The Info view is a text page built from numbered sections in small-to-reading-size black type on white, left-aligned, with wide white margins and no sidebar. The sections appear in this exact order, with this exact copy.

First, the heading "1. Introduction", followed by its paragraph: "WINGLIGHT's primary goal is to create lasting work through a creative process that encourages curiosity, conversation and open-mindedness, and by fostering an infectious, collaborative energy; one which brings together different skills, perspectives, and personalities to reach a common goal with enthusiasm and respect. We seek to make great things with great people, all around the globe."

Second, the heading "2. Pitch", which stands as a heading over three numbered subsections, each set as a single line that names the subsection and then lists its items separated by slashes, in this exact order:

- "2. 1 Areas of Expertise — Creative Direction / Strategy / Storytelling / Visual Identity / Photography + Film / Digital"
- "2. 2 Operating Sectors — Culture / Sustainability / Fashion / Arts / Hospitality / Food & Drink / Product"
- "2. 3 Core Principles — Collaboration / Respect / Intention / Enjoyment / Curiosity"

Note the spacing in the subsection numbers exactly as written: "2. 1", "2. 2", "2. 3", with a space after the first full stop. The slash-separated lists are single lines of text, not columns, chips, or bulleted lists, and they may wrap naturally at narrow widths while keeping their order.

After the three subsections comes the statement about the studio's mark, as its own paragraph: "OUR MARK represents the wings of a theatre; a magical space that runs behind and beside the stage, where the team moves unseen to produce the show. We love what this represents; an all-hands-on-deck, energetic coming together of people to create something uniquely human."

Then, as its own short paragraph, the studio's position on machine-made work: "We firmly reject the use of generative AI in favour of authentic human creativity."

Then the sign-off, standing alone as a short line of capitals: "WLWW".

No team list, client list, awards list, address, or biography appears on the Info view. The numbered structure, the mark statement, the rejection line, and the sign-off are the entire text content of the view.

## Info view — wordmark image

The Info view also carries two images. The large one is a photograph of orange fabric filling a wide frame, with the studio name "WINGLIGHT" set over it in enormous, very heavy, wide capitals in a pale washed-out tone, so the word spans the fabric like a printed banner. In the build this is a placeholder box labelled "Placeholder: large orange fabric photograph with a huge pale wordmark over it", with the word "WINGLIGHT" itself set as real text over the placeholder face at that giant scale, because the wordmark is part of the design rather than part of the photograph. The small image is a clear-plastic object photographed on its own, placed at the right side of the view, much smaller than the fabric image; in the build it is a placeholder box labelled "Placeholder: small clear-plastic object photograph". The exact placement of these two images relative to the numbered text sections was not verified in full, so the build places the large fabric-and-wordmark block after the sign-off, full width of the content column, with the small clear-plastic placeholder at the right of the same region, and that arrangement is a build decision rather than a recorded fact. Neither image has a caption, a border, or any hover behaviour.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, loading the Work view, scrolling, hovering the visible links, images, and controls, and choosing the non-anchor buttons. On desktop, 3 animations were recorded as started and none as cancelled; on mobile, 3 animations were recorded as started and none as cancelled. All six are the same event seen on two viewports: a single overlay element leaving the page. No running animations were present in the snapshots taken after load, after scrolling, or at the end on either viewport, and the sampler caught only that overlay's opacity travelling from fully opaque down toward transparent — on mobile it was sampled all the way to effectively zero, on desktop it was caught partway through the same fall. The page measured exactly one viewport tall in the capture frame at both sizes, 900 px on desktop and 844 px on mobile, which means the long project list scrolls inside the page frame rather than extending the captured document height; no scroll-triggered animation started during the scrolling pass on either viewport. The Info view was not part of the rendered capture, so nothing about its motion is claimed from capture.

The headline findings against the earlier observation-only table are threefold. First, the slow load fade now has a measured core: what observation described as a blank white screen with only the header, taking a few seconds before images and text appeared, resolves in capture to a white overlay whose removal is a 100 ms ease-in-out transition of opacity, visibility, and stacking order together, identical on both viewports. The long blank wait before that removal — content still loading behind the overlay — has no recorded duration and is not built; only the 100 ms lift itself is built, so the build opens promptly instead of reproducing a multi-second blank screen. Second, the scroll reveal and the navigation hover fade produced no recorded animation at all: hovering every visible target and scrolling the full list started nothing beyond the overlay, so both stay unbuilt as timed effects — rows rest visible, and the navigation dim is instant. Third, two stylesheet values remain unassigned: a 150 ms duration and a pooled cubic-bezier(0.4, 0, 0.2, 1) easing were measured in the stylesheet but never recorded running on any element in either capture, so neither is built; the 100 ms stylesheet duration, by contrast, is now assigned, because it is exactly the overlay transition capture recorded. Counts include the three property transitions of the single overlay event; there are no other motions to count.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Load overlay lift | Load | The plain white overlay covering the page, header visible above it | Opacity falls from fully opaque to transparent while visibility and stacking order switch away, revealing the project list beneath; recorded identically on both viewports, and sampling caught the opacity travelling down toward zero | 100 ms | 0 ms | ease-in-out | Opacity, visibility, and stacking order only; one iteration, filling backwards | Measured in rendered capture on both viewports; built |
| Blank wait before reveal | Load | Whole page behind the overlay | A blank white screen with only the header while images and text load, lasting a few seconds in observation; the wait itself has no recorded duration | Not recorded | Not recorded | Not recorded | Not recorded | Observed; not built — the build lifts the overlay promptly with the measured 100 ms transition and never holds a blank screen |
| Scroll reveal | Scroll | Project titles and photographs | Titles and images appear as they enter view; titles are not all visible at once on the long list; no scroll-triggered animation started in capture on either viewport | Not recorded | Not recorded | Not recorded | Not recorded | Observed in earlier pass, not recorded live as a timed system; not built — every row rests in its final visible state |
| Navigation hover fade | Hover | Navigation label | The hovered label looks faded and grey, quickly, under half a second in observation; hovering started no animation in capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built as an instant dim with no timed transition |
| Project image hover | Hover | Project photograph | No visible change: no zoom, overlay, or colour change, confirmed by repeated hovering and by capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built static |
| View change pill move | Choosing "Info" or "Work" | Active navigation pill and page content | The pill moves from Work to Info and the view replaces the list with the numbered sections, with no page flash seen | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built as an instant view replacement with the correct pill on each view |
| Footer clock tick | Continuous | Footer clock reading | The clock reading ticks as a live clock in the original; no timed system was recorded for it | Not recorded | Not recorded | Not recorded | Not recorded | Observed; not built — the reading is static text |
| Unassigned stylesheet duration | Unknown | Unknown | A 150 ms duration measured in the stylesheet but never assigned to an element and never recorded running on either viewport | 150 ms | Not recorded | Not recorded | Not recorded | Measured stylesheet value, unassigned; not built |
| Pooled stylesheet easing | Unknown | Unknown | A cubic-bezier(0.4, 0, 0.2, 1) easing measured in the stylesheet but never recorded running on any element | Not recorded | Not recorded | cubic-bezier(0.4, 0, 0.2, 1) | Not recorded | Measured stylesheet value, unassigned; not built |
| Mobile menu button | Choosing "+ Menu" at mobile width | The "+ Menu" button in the header | The button was present and chosen during capture; no animation started in response and the resulting state was not recorded | Not recorded | Not recorded | Not recorded | Not recorded | Present in capture; built as a static label with no recorded behaviour |

No other motion exists in the build: no parallax, carousel, ticker, marquee, counter, cursor follower, or scroll-driven scaling. The kinetic character of the site is a white sheet lifting in a tenth of a second, and then complete stillness.

## Responsive

The Work view was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only, and the Info view was captured at neither size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: at desktop width the header holds the studio name at the left and the five navigation labels in a row at the right, and the project photographs occupy roughly the left forty percent of the width with titles out on the white right-hand side. At mobile width the header compresses to the studio name at the left and a single "+ Menu" button at the right, with the five navigation labels no longer shown in the header row; the project photographs stack in a single column at close to the full width of the screen, one below another, so the wide white right-hand field of the desktop row disappears. The load overlay lift ran at both sizes with the same 100 ms duration and ease-in-out easing. The captured page frame measured exactly one viewport tall at both sizes, so the list scrolls within the frame while the header stays fixed.

Build decisions for narrow screens: keep the header fixed and white, with "WINGLIGHT" at the left and the "+ Menu" label at the right as a static, inert control, since its behaviour was not recorded; because the navigation row is hidden at this width, the Work and Info views are reached at mobile width by the same view state the page loaded with, and no menu panel is invented. Stack each project row vertically: photograph placeholder at close to full width, then its title in small bold type beneath it, then its service label in small regular type beneath the title, left-aligned, with the same generous white gaps between rows and the same four rows in the same order. Keep the introducing sentence and the three footer lines full width, left-aligned, in the same order, with the clock reading still static. On the Info view at narrow widths, keep the numbered sections in order at full width, let the slash-separated lines wrap naturally, scale the giant wordmark down to fit the fabric placeholder's width while keeping it heavy, wide, and pale, and place the small clear-plastic placeholder below the fabric block at the right rather than beside it. Nothing scrolls horizontally at any width, and the one timing that runs at both sizes is identical.

## What does not exist

- No hero headline, tagline, or introductory text at the top of the Work view; the introducing sentence sits near the bottom, above the footer.
- No further project rows beyond the four built titles, and no project counter, archive link, or load-more control.
- No hover effect on project photographs: no zoom, overlay, colour change, or title movement.
- No timed scroll reveal; rows rest in their final visible state.
- No multi-second blank loading screen; the overlay lifts with the measured 100 ms transition and nothing holds the page blank.
- No ticking clock; the footer reading is static text.
- No working destinations for the "Wings", "Social", or "Email" navigation labels, and no working mobile menu panel; "+ Menu" is a static label.
- No page transition between the Work and Info views; one view simply replaces the other and the pill moves instantly.
- No team list, client list, awards, address block, biography, or contact form on either view.
- No real photography; every image is a labelled placeholder box, with the giant wordmark set as real text over its placeholder.
- No banner, chat widget, badge, or consent prompt anywhere on the page.
- No serif, monospace, or italic type anywhere in the visible design.
- No hex colour value anywhere in the build; colour is named in words only.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic plain sans stack throughout — small and bold for the header name and project titles, small and regular for navigation and service labels, regular at reading size for body copy, and very heavy and wide for the single giant wordmark — with colour named in words only and no hex value anywhere. Lay out the two views in exact order. On load, a plain white overlay covers the page with the fixed header visible above it, and the overlay lifts away over 100 ms with ease-in-out, its opacity falling to transparent as its visibility and stacking order switch off, revealing the Work view beneath; under reduced motion the overlay never appears. The fixed white header carries "WINGLIGHT" at the left and "Work / Info / Wings / Social / Email" at the right, the current view's label inside a black pill with white text, the other labels plain black and dimming instantly to faded grey on hover, with only Work and Info switching views and the rest inert. The Work view shows the four project rows in order — "Tomas Rye" with "Photography", "INNERFIELD" with "Visual Identity", "HALDEN" with "Digital", "Mara Quinn" with "Photography + Film" — each row a labelled photograph placeholder at roughly forty percent width on the left, its small bold title at mid-height on the white right-hand side, and its small regular service label at the far right, rows separated by generous white gaps, photographs completely static under the pointer. Below the rows, the introducing sentence, then the footer with the example contact line, the copyright and no-AI line, and the static clock reading, in that order. The Info view keeps the header with the pill on "Info" and shows "1. Introduction" with its paragraph, "2. Pitch" with the three numbered slash-separated lines exactly as written, the mark statement, the rejection line, and the "WLWW" sign-off, then the large orange fabric placeholder with "WINGLIGHT" set over it in enormous pale heavy capitals and the small clear-plastic placeholder at the right. At mobile widths the header shows the name and a static "+ Menu" label, project rows stack photograph, title, then service label at close to full width, and everything else keeps its order, with nothing scrolling horizontally.

## Verify

- The page opens under a plain white overlay with the header visible, and the overlay lifts over 100 ms with ease-in-out to reveal the Work view; no blank screen is held, and under reduced motion there is no overlay at all.
- The header shows "WINGLIGHT" at the left and "Work / Info / Wings / Social / Email" at the right, with "Work" inside the black pill on the Work view and "Info" inside it on the Info view; hovering a label dims it instantly to faded grey, and "Wings", "Social", and "Email" lead nowhere.
- The Work view has no headline at the top and exactly four project rows in order — "Tomas Rye", "INNERFIELD", "HALDEN", "Mara Quinn" — each photograph placeholder at roughly forty percent width on the left, title at mid-height on the white right-hand side, service label at the far right, with no hover change on any photograph.
- Below the rows sit the introducing sentence and then the three footer lines in order, ending with the static clock reading "14:07:32 Central European Time", which never ticks or changes.
- Choosing "Info" instantly replaces the list with the numbered sections — "1. Introduction", "2. Pitch", the three "2. 1" / "2. 2" / "2. 3" slash-separated lines, the mark statement, the rejection line, and "WLWW" — followed by the orange fabric placeholder carrying the giant pale "WINGLIGHT" wordmark and the small clear-plastic placeholder at the right; choosing "Work" returns just as instantly.
- At 390 px wide the header shows the name and a static "+ Menu" label, the four rows stack photograph, title, then service label at close to full width in the same order, and nothing scrolls horizontally.
- No hex value, banner, chat widget, badge, or consent prompt appears anywhere, and every photograph is a labelled placeholder box.
