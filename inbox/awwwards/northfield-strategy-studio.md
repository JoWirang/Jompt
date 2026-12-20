---
title: Northfield Strategy Studio
sourceUrl: https://thisislandscape.com/
siteType: Agency & Studio
author: tole
tags: design-strategy-studio, hero-carousel, outcomes-list, pill-navigation, profile-page
---

# Northfield Strategy Studio

## Role

You are a front-end developer building the website of Northfield Strategy Studio, an independent design and strategy studio working with leaders in science, technology, social, environmental, arts, and culture. The build has two views: a homepage as the main view, and a Profile view reached from the navigation. The homepage is short and confident — a slim header with a serif wordmark and a row of grey navigation pills, a two-image hero carousel with a caption, an arrow, and small progress dashes, one large intro paragraph, a numbered list of four outcomes, and a footer led by a huge "Start a Project" line above a row of footer pills. The Profile view opens with a long headline paragraph, a large pale-grey block whose contents were never seen, and then five stacked sections: Outcomes, Testimonials, Sectors, Expertise, and Select Clients. There is no contact form, no pricing, and no project grid on either view.

## Goal

The site should feel like a quiet white room with a few large, deliberate statements in it. Everything sits on white, in black and greys, with colour arriving only inside the hero imagery — cream, orange-red, and grey blocks. The serif wordmark is the single classical note against an otherwise bold, plain sans-serif voice that carries headlines, body copy, pills, and the enormous footer line. The numbered outcomes list is the homepage's centre of gravity: four grey rows that turn black under the pointer while a description and an arrow fade in. Motion is slow and plain — sections fade in over a full second as they arrive, hero figures cross-fade, pills gain a black outline, and outcome rows recolour — with nothing bouncing, sliding, or spinning. Every image is a labelled placeholder box; no real imagery is loaded.

## Rules

- Use only the fictional studio name, project names, people, companies, and copy written in this prompt. Invent no further projects, clients, testimonials, sectors, services, addresses, or contact details.
- Keep the palette to the five measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the cream and orange-red of the hero imagery are described in words and mixed from the palette at partial opacity, because no measured value for them was recorded.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only one control switches views: "Profile" in the header opens the Profile view, and the wordmark on the Profile view returns to the homepage. "Work", "News", "Events", and "Contact" in the header, the hero caption and arrow, the outcome rows, the "Start a Project" line, and every footer pill are static, inert labels, because their destinations were not recorded.
- Only the first hero slide is shown. The carousel was observed auto-advancing and its figures were recorded cross-fading, but the interval between slides was not recorded, so no auto-advance is built and the two further captions in this prompt are not displayed.
- Only the first outcome row has a description, exactly as written. No descriptions were recorded for rows two to four, so none are shown for them, even though their description areas exist in the layout.
- Testimonials are names and roles only, with no quotation text, because no testimonial body text was recorded. Sectors and Expertise are headings only, because nothing beneath them was transcribed.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero image — cream and orange-red campaign photograph".
- Respect reduced-motion preferences: under reduced motion the section fades, figure fades, pill outlines, and outcome reveals are all skipped, and every element rests settled, fully opaque, and readable, with the first outcome description visible.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values. Their roles below are the closest observed match and should be treated as the build assignment, not as a recovered fact, except where a role was verified:

- Black #000: the main text colour, the active outcome row, the pill outline on hover, and the darkest areas of the placeholder imagery.
- White #fff: the page background throughout both views, and the lightest placeholder faces.
- Off-white #f8f8f8: verified as the off-white background field; used for the pale-grey block on the Profile view and the palest placeholder faces.
- Light grey #cccccc: the navigation and footer pill fills, hairline rules between outcome rows, and quiet placeholder grounds.
- Mid grey #bbbbbb: the resting outcome rows, progress dashes, and secondary placeholder tones.

Colour beyond these values — the cream and orange-red of the hero campaign imagery — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a white page in black and grey, warmed briefly by the hero imagery, with no coloured section, button, or footer field anywhere.

Typography by character only, never by name. Two voices. The wordmark alone is set in a classical serif, title case with a registered mark, quiet and bookish against everything else. Everything else — headlines, the intro and Profile paragraphs, outcome titles, pills, captions, and body copy — is one bold, plain sans-serif, set large and tight for statements and small for labels, with no light-weight register and no decorative flourishes. The "Start a Project" footer line is the largest type on the site, the same bold sans at display size. Nothing is set in a monospace face.

## Header

Across the top of both views runs one slim header on white. At the left, the serif wordmark "Northfield®". At the right, a row of five light-grey pills with small bold sans labels, in this exact order: "Work", "Profile", "News", "Events", "Contact". At rest the pills are plain grey with no outline. On hover, a black outline eases in around the pill — border and label colour together over the measured pill timing in the motion table — and retreats when the pointer leaves. Only "Profile" does anything: it opens the Profile view. "Work", "News", "Events", and "Contact" are inert labels, because their destinations were not recorded. The header itself was recorded easing its background colour and vertical position as the page scrolls, over the measured header timing; the exact states it moves between were not transcribed, so the build keeps the header settled at the top on white and applies only the background-colour ease, with no hide-and-show movement invented. There is no search field, no telephone number, and no call-to-action button in the header. No hamburger control was seen on screen at either captured size, so none is built, even though hamburger timings exist in the measured stylesheet values.

## Hero carousel

Beneath the header sits the hero: a two-image carousel, two large images side by side filling the width, with a caption and an arrow below them and a row of small progress dashes at the bottom-right. The first slide is shown, its caption reading exactly: "Alder — Finding calm in daily ritual. Launching the natural standard for inclusive skincare." with a plain arrow mark beneath the caption. Build both images as labelled placeholder boxes in cream, orange-red, and grey tones: "Placeholder: hero image — cream campaign photograph with orange-red product" and "Placeholder: hero image — grey studio photograph, soft shadow". Two further slides were recorded but are not displayed, because the auto-advance interval was not recorded; their captions, kept here only so the set is complete, are "Northbeam — Reframing an energy storage leader for its next era." and "Fieldloom — A brand made to be shared". Note the third caption has no closing full stop, exactly as recorded; do not add one. The progress dashes are static marks: they do not advance, fill, or respond to the pointer, and the caption and arrow are inert. On arrival the hero fades in as a whole over the measured section timing, and its figures fade over the measured figure timing; an earlier observation that the hero first rendered as blank white is explained by that slow fade, so no blank state, spinner, or dark opening is built. A soft pulsing placeholder tone behind the figures was recorded running continuously; it is a loading treatment, not part of the settled design, so it is not built and the placeholder faces rest still.

## Intro paragraph

Below the hero, above a hairline rule, one large paragraph in the bold sans, reading exactly: "Northfield is an independent design and strategy studio working with leaders in science, technology, social, environmental, arts, and culture." It is the homepage's whole introduction — no heading above it, no supporting columns, no statistics, and no button beneath it. The paragraph fades in over the measured section timing as it arrives, travelling from transparent to fully opaque with no movement. Nothing else shares its band.

## Outcomes list

Next comes the numbered outcomes list: four full-width rows separated by hairline rules, each row holding its number at the left, its title in the centre, and a description area at the right with a small arrow at the far right. The rows, in this exact order:

1. "01" — "Create Meaningful Brands" — "We make complex ideas clear, resonant, and true to who you are."
2. "02" — "Make Technology Human" — no description recorded.
3. "03" — "Make an Enduring Impact" — no description recorded.
4. "04" — "Grow Without Losing Soul" — no description recorded.

At rest every row is mid grey, the description area is transparent, and the arrow is hidden. On hover, the hovered row turns from grey to black while the other rows stay grey, and its description and arrow fade in; moving the pointer away reverses all three changes. The colour change and the two fades run over the measured outcome timings in the motion table — rendered capture showed the description arriving by opacity, so no height expansion is built despite an older stylesheet value suggesting one. Only the first row's description text exists; rows two to four reveal only their arrow, their description areas staying empty. The rows are not links and choosing one does nothing. Each row fades in over the measured section timing as the list arrives.

## Footer

The homepage closes with the footer. First, one enormous line in the bold sans at display size, reading "Start a Project" with a plain arrow mark beside it, spanning most of the width. Beneath it, a row of six light-grey pills in this exact order: "Contact", "Photo feed", "Professional network", "Careers", "Subscribe", "Privacy Policy". The pills behave like the header pills, gaining a black outline on hover over the measured pill timing. The huge line, its arrow, and every pill are inert labels, because no destinations were recorded; there is no form, no email address, no postal address, and no legal line beneath them. The footer block fades in over the measured section timing as it arrives. The same footer closes the Profile view.

## Profile view — headline and pale block

Choosing "Profile" in the header replaces the homepage with the Profile view, which repeats the same header — serif wordmark at the left, the five grey pills at the right — so the view can be navigated, and choosing the wordmark returns to the homepage. The view opens with one long headline paragraph in the bold sans, reading exactly: "Northfield is an integrated creative studio providing brand strategy, design systems, and campaign production to clients pursuing intentional, sustainable, and influential change across a range of sectors—science, technology, social, environmental, arts, and culture." Note the unspaced dash before "science", exactly as written. Beneath the headline sits one large pale-grey block filling the width, built as a labelled placeholder box reading "Placeholder: pale-grey block — contents not recorded". No image or video was seen inside it in the time observed, so nothing is shown inside it and it does not move, play, or respond. The page change itself was observed taking a few seconds with the old carousel lingering, but no transition timing was recorded, so the Profile view simply replaces the homepage with no slide or fade invented.

## Profile view — Outcomes, Testimonials, Sectors, Expertise

Below the pale block, the sections stack in order, each introduced by its heading in the bold sans. "Outcomes" repeats the four numbered titles from the homepage — "01 Create Meaningful Brands", "02 Make Technology Human", "03 Make an Enduring Impact", "04 Grow Without Losing Soul" — as plain rows; whether they carry the homepage's hover behaviour on this view was not recorded, so they rest settled in black with no reveal built. "Testimonials" lists four names and roles only, in this exact order, with no quotation text beside any of them:

- "Daniel Hartley (Founder, Fernwell)"
- "Erik Lindqvist (Founder, Northbeam)"
- "Adam Reyes (VP, Communications & Public Policy, Northbeam)"
- "Mara Quinn (Co-Founder & Co-CEO, Alder)"

"Sectors" and "Expertise" are headings only: nothing beneath either heading was transcribed, so each stands alone with empty space after it and no list is invented to fill it. No photographs, logos, or ratings appear in any of these sections.

## Profile view — Select Clients

The last section is headed "Select Clients" and lists twenty-one client names in this exact order, as plain bold sans text with no logos: "Alder, Fernwell, Northbeam, Fieldloom, Hartley Group, Quinn & Co, Beacon Labs, Copperline, Daymark, Elmsworth, Fairhaven, Granite Peak, Holloway, Ironbridge, Juniper, Kestrel, Larkspur, Millbrook, Norwood, Oakenshield, and Pemberton." The names are inert labels; none is a link and none opens a case study. The footer — the huge "Start a Project" line with its arrow and the six grey pills — closes the view exactly as on the homepage.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage and hovering at each scroll step; no consent control was clicked on either viewport, no intro gate was found, and the click pass reached no non-anchor buttons. On desktop, 132 animations were recorded as started and 48 as cancelled; on mobile, 88 were recorded as started and 40 as cancelled. The page measured 3322 px tall on desktop and 3016 px tall on mobile. The headline findings against the earlier stylesheet-only table are fourfold. First, the blank-first-render mystery is solved: whole sections — the hero, the intro paragraph, each outcome row, and the footer block — fade in over 1000 ms with ease-out, sampling catching them travelling from zero opacity to fully opaque on both viewports; the old table never listed this system. Second, the outcomes hover reveal runs on opacity, not height: the heading colour change was recorded 34 times at 300 ms with cubic-bezier(0.4,0,0.2,1), and the description and arrow each faded over the same 300 ms, while the older 200 ms max-height value was never recorded running. Third, the nav pill outline, previously only an untimed observation, is measured: border and label colour ease over 300 ms with cubic-bezier(0,0,0.2,1). Fourth, the hero figures genuinely cycle — figure opacity and visibility fades of 600 ms with ease-out were recorded on both viewports, twenty of them on mobile — but the interval between slides was not recorded, so the cross-fade is built on arrival only and no auto-advance runs. A continuous 4000 ms pulse behind the figures and a consent dialog's entrance were also recorded; neither is built. The hamburger, work-navigation, menu, and single-page values from the stylesheet were not recorded running on either viewport and stay unbuilt. Partial durations are the same systems caught mid-flight, not separate timings, and counts include repeated recordings of the same systems.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Section fade-in | Load and scroll into view | Hero block, intro paragraph, each outcome row, footer block | Each section fades from transparent to fully opaque with no movement; sampling caught the hero, intro, outcome rows, and footer travelling the full opacity range on both viewports | 1000 ms | 0 ms | ease-out | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Figure fade | Load | Hero figures and their images | Each figure fades between transparent and opaque with visibility switching alongside; recorded on both viewports, twenty times on mobile as slides cycled | 600 ms | 0 ms | ease-out | Opacity and visibility; one iteration | Measured in rendered capture on both viewports; built on arrival only, since the slide interval was not recorded |
| Outcome heading colour | Hover | Outcome row titles | The hovered row's title turns from grey to black while sibling rows stay grey; recorded 34 times at full length on desktop | 300 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | Colour only; one iteration | Measured in rendered capture on desktop; built |
| Outcome description fade | Hover | Outcome description area | The description fades from transparent to opaque on hover and back on leave; sampling caught it travelling the full range repeatedly | 300 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | Opacity only; one iteration | Measured in rendered capture on desktop; built — replaces the older max-height value, which was never recorded running |
| Outcome arrow fade | Hover | Small arrow at the right of each outcome row | The arrow fades in alongside the description and out on leave | 300 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| Pill outline | Hover | Header and footer pills | A black outline eases in around the pill, border and label colour together, and retreats on leave | 300 ms | 0 ms | cubic-bezier(0,0,0.2,1) | Border colour and colour; one iteration | Measured in rendered capture on desktop; built |
| Link underline colour | Hover | Text links generally | The underline colour eases alongside hover states | 300 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | Text-decoration colour only; one iteration | Measured in rendered capture on desktop; built where underlines appear |
| Header ease | Scroll | The header bar | Background colour and vertical position ease together as the page scrolls; recorded twice on each viewport, exact states not transcribed | 300 ms | 0 ms | cubic-bezier(0.4,0,0.2,1) | Background colour and translate; one iteration | Measured in rendered capture on both viewports; background ease built, no hide-and-show movement invented |
| Figure placeholder pulse | Load | Tone behind hero figures | A soft pulse repeats continuously behind the imagery, a loading treatment | 4000 ms | 0 ms | linear | Opacity dip at the midpoint; infinite iterations | Measured in rendered capture on both viewports; not built — placeholder faces rest still |
| Hero auto-advance interval | Load | Hero carousel | Slides were observed advancing over several seconds and their cross-fades recorded, but the interval between slides was never measured | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — first slide shown, no auto-advance built |
| Outcome description height | Hover | Outcome description area | Height expansion from the measured stylesheet value; rendered capture showed opacity instead | 200 ms | Not recorded | cubic-bezier(0.770,0,0.175,1) | Max-height only; one iteration | Measured stylesheet value, not recorded live; not built |
| Hamburger lines | Not recorded | A hamburger control | Line translate, rotate, opacity, and background changes from the measured stylesheet values; no hamburger was seen on screen at either size | 100 ms, with 150 ms and 100 ms delays on some lines; 300 ms background | 100 ms and 150 ms on some lines | ease; ease-in-out for background | Translate, rotate, opacity; one iteration | Measured stylesheet values, not recorded live; no hamburger built |
| Work navigation height | Not recorded | A work-navigation panel | Height expansion from the measured stylesheet value; no such panel was seen | 200 ms | Not recorded | cubic-bezier(0.770,0,0.175,1) | Max-height only; one iteration | Measured stylesheet value, not recorded live; not built |
| Menu and filter fades | Not recorded | Menu items and a header filter | Colour, visibility, and opacity changes from the measured stylesheet values; neither element was identified on screen | 400 ms colour, 700 ms visibility, 600 ms and 900 ms opacity | Not recorded | ease-out for opacity | Colour, visibility, opacity; one iteration | Measured stylesheet values, not recorded live; not built |
| Page background ease | Not recorded | Page and dark or off-white fields | Background colour easing from the measured stylesheet value; no background change was recorded | 400 ms | Not recorded | ease-in-out | Background colour only; one iteration | Measured stylesheet value, not recorded live; fields rest settled |
| Next-project link | Not recorded | A next-project link | Colour and opacity easing from the measured stylesheet value; no such link exists on either view | 300 ms | Not recorded | Not recorded | Colour and opacity; one iteration | Measured stylesheet value, not recorded live; not built |
| Consent dialog entrance | Load | A consent dialog | Its entrance was recorded once on each viewport; it is not part of the design | 500 ms | 0 ms | cubic-bezier(0.65,0,0.35,1) | Transform only; one iteration | Measured in rendered capture; never built — no consent prompt appears |
| Page change | Navigation | Homepage to Profile view | Earlier observation: the change took a few seconds with the old carousel lingering; no transition timing was recorded | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — views simply replace each other |
| Pooled utility durations | Not recorded | Unspecified elements | Short utility transition durations found in the stylesheet, never assigned to a recorded element | Not recorded | Not recorded | Not recorded | Not recorded | Pooled values; never assigned, not built |

No other motion exists in the build: no parallax, counter, marquee, scroll-driven scaling, or carousel autoplay. The kinetic character is a slow fade and a pointer-led list — sections arriving over a full second, pills outlining under the pointer, and grey outcome rows turning black as their descriptions fade in.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile; the earlier observation covered one desktop viewport only, and the Profile view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 3322 px tall on desktop and 3016 px tall on mobile, so the mobile page is the same composition in a slightly shorter stack, not a different site; the 1000 ms section fade, the 600 ms figure fade, and the header ease ran at both sizes with identical durations and easings; the pill outline and outcomes hover systems were recorded on desktop, where hover exists, and not on mobile; and no hamburger control appeared at either size. Build decisions for narrow screens: keep the header on one line with the wordmark at the left and the five pills wrapping beneath it if they cannot fit beside it, "Profile" still switching views; stack the hero's two images one above the other with the caption, arrow, and progress dashes beneath, still showing only the first slide; keep the intro paragraph at a large readable size; stack each outcome row with its number and title on one line and the first row's description visible beneath it, since there is no hover to reveal it, and the arrows omitted; let the "Start a Project" line wrap to two lines at display size with the footer pills wrapping into rows beneath; and on the Profile view stack the headline, pale block, and five sections in their recorded order with the client names wrapping as running text. Nothing scrolls horizontally at any width, and every timing is identical at both sizes.

## What does not exist

- No carousel auto-advance and no second or third slide on display; the interval was not recorded and the further captions stay undisplayed.
- No descriptions for outcome rows two, three, or four, and no height-expansion reveal; the description arrives by opacity only.
- No testimonial quotations, and no content beneath the Sectors or Expertise headings.
- No client logos, case studies, or project pages; the client names are plain inert text.
- No contact form, email address, postal address, pricing, or legal line anywhere.
- No hamburger menu, work-navigation panel, header filter, or next-project link, despite their measured stylesheet values; none was seen on screen.
- No pulsing placeholder tone behind the hero figures, and no blank or dark loading state.
- No page transition between the homepage and the Profile view.
- No destinations behind "Work", "News", "Events", "Contact", the hero caption, the outcome rows, "Start a Project", or any footer pill.
- No real photography, logo artwork, or client imagery; every image is a labelled placeholder box.
- No working external links are shown.
- No banner, popup, badge, chat widget, or consent prompt.
- No monospace type anywhere, and no serif type beyond the wordmark.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic classical serif stack for the wordmark alone and a generic bold plain sans stack for everything else, and the five measured colours only, mixing the hero's cream and orange-red at partial opacity. Lay out the homepage in exact order: the header — serif "Northfield®" left, grey pills "Work", "Profile", "News", "Events", "Contact" right, black outlines easing in over 300 ms with cubic-bezier(0,0,0.2,1) on hover, only "Profile" switching views; the two-image hero with the "Alder" caption, arrow, and static progress dashes, first slide only, figures fading in over 600 ms with ease-out; the intro paragraph exactly as written; the four outcome rows in order, grey at rest, the hovered row turning black over 300 ms with cubic-bezier(0.4,0,0.2,1) while its description and arrow fade in over the same timing, only the first row carrying description text; and the footer with the huge "Start a Project" line, its arrow, and the six pills in order. Every section fades in over 1000 ms with ease-out as it arrives, with no movement. The Profile view repeats the header, shows the headline paragraph exactly as written with its unspaced dash, the labelled pale-grey placeholder block, then "Outcomes" with the four titles, "Testimonials" with the four names and roles and no quotations, "Sectors" and "Expertise" as bare headings, "Select Clients" with the twenty-one names in order, and the same footer; the wordmark returns home and the view change has no transition. Under reduced motion, show everything settled and fully opaque: no section or figure fades, no pill outline easing, and the first outcome description visible without hover.

## Verify

- The homepage opens with the serif wordmark and five grey pills, then the two-image hero with the "Alder" caption, arrow, and progress dashes, the intro paragraph, the four outcome rows, and the huge "Start a Project" footer line above six pills.
- Sections fade in over 1000 ms with ease-out as they arrive; hero figures fade over 600 ms; no slide ever advances and the progress dashes never move.
- Hovering an outcome row turns it black over 300 ms while its arrow fades in, and the first row's description fades in with it; rows two to four reveal no text. Hovering any pill eases a black outline in over 300 ms.
- Choosing "Profile" opens the Profile view with the headline paragraph, pale-grey placeholder block, Outcomes, Testimonials with names and roles only, bare Sectors and Expertise headings, and the twenty-one client names in order; the wordmark returns home with no transition.
- "Work", "News", "Events", "Contact", the hero caption, the outcome rows, "Start a Project", and every footer pill do nothing when chosen; no form, menu, or consent prompt appears.
- Only the five measured hex values appear in the build, and no real photography or logo artwork is loaded.
- At 390 px wide the page stacks in the same order with the hero images one above the other, the first outcome description visible without hover, and unchanged timings; nothing scrolls horizontally, and under reduced motion everything rests settled and fully visible.
