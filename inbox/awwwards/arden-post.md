---
title: Arden Post
sourceUrl: https://www.bodeyco.com/
siteType: Agency & Studio
author: tole
tags: production-company, work-rail, culture-rail, approach-list, theme-switch
---

# Arden Post

## Role

You are a front-end developer building the website of Arden Post, a creative production company that develops and produces campaigns and commercials. The build has two views: a homepage as the primary view, and a Studio view reached from the Studio navigation label. The homepage is a plain single column on white: a small header, a large text statement with no hero image, a drifting featured-work rail of five cards, four collapsed numbered approach rows, a second drifting culture-stories rail, and a one-line footer. The Studio view is a white two-column text page with two intro paragraphs, services and clients lists, social labels, and two inquiry addresses. There is no shop, search, or form.

## Goal

The site should feel quiet and confident: white ground, black text, mid-grey navigation, small plain type, and full-colour imagery carried by labelled placeholder boxes of different heights. Character comes from motion: both rails drift sideways at constant speed, navigation labels roll upward to a duplicate under the pointer, imagery reveals on scroll, text and a soft overlay change on hover, the page fades in, and a header switch flips the page between light and dark grounds. No real media is loaded.

## Rules

- Use only the fictional company name, campaign titles, client names, story titles, dates, addresses, and copy written in this prompt. Invent no further campaigns, clients, stories, people, offices, or contact details.
- Keep the palette to the colours described in words below. No hex value appears anywhere, including shadows, borders, and placeholder fills; tones are named colour words or black and white at partial opacity. Earlier measured samples belonged to platform interface elements or had unverified roles, so none is built.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only the Studio label and the wordmark switch views. The Work, Culture, Careers, and Contact labels, the five campaign cards, the culture cards, and the social labels are static, inert labels, because their destinations were not recorded.
- The approach rows stay collapsed. They were observed as click-to-expand rows that were never expanded, so no expanded copy exists in the build and choosing a row does nothing.
- The theme switch works: it flips the page between the light ground and a dark ground and back. The exact dark tones were not measured, so the dark state is built in words only — near-black ground, white text, pale-grey secondary navigation — with the recorded colour transition timings.
- The two rails drift continuously and pause while the pointer rests on them or while they hold keyboard focus; the featured-work rail carries its recorded keyboard instruction label. No rail has arrows, dots, or a progress bar.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: campaign still — a runner tying a shoe at dawn".
- Respect reduced-motion preferences: under reduced motion the rails rest still in their first positions, the page-enter fade, label roll, image reveal, hover colour and overlay changes, and theme crossfade are all skipped, and every element rests settled and fully opaque in its final state.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No measured hex value is built. The only colour samples measured in the earlier pass belonged to platform interface elements or carried unverified roles, so the whole palette is described in words, and the build uses named colour words and black or white at partial opacity only:

- White: the page ground in the light state, on both views.
- Black: all primary text, the wordmark, headings, card titles, and the approach numbers and row labels.
- Mid-grey: the centre navigation labels at rest and other secondary text.
- Pale grey: hairline dividers between approach rows, the resting track of the theme switch, and the quiet fill behind placeholder boxes before their labels are read.
- Near-black: the page ground in the dark state, with white primary text and pale-grey secondary navigation.
- Full colour inside the placeholder boxes only, described per card in words — food, faces, fashion, and street scenes — never as flat colour fields in the page chrome.

There is no accent colour in the interface: no coloured buttons, links, badges, or highlights were observed, and none is built.

Typography by character only, never by name: one small plain sans-serif with even stroke weight throughout, the hero statement in the same face at a clearly larger size across most of the column. Headings, titles, rows, and list entries stay close to body size, separated by weight rather than scale. No serif, display, or monospace type appears.

## Header

Both views open with the same header row. On the left sits the wordmark "Arden Post" in small black plain sans. In the centre sit four navigation labels in mid-grey small type, in this exact order: "Work", "Culture", "Careers", "Studio". On the right sit a small theme switch — a short pill-shaped track with a round knob, resting in its light position — and the label "Contact" in black. Only "Studio" and the wordmark act, switching between the Studio view and the homepage; "Work", "Culture", and "Careers" and "Contact" are inert labels, because their destinations were not recorded. Hovering a centre label or "Contact" rolls its text upward to reveal an identical duplicate label beneath, over the measured roll timing in the motion table, and its colour changes over the measured navigation colour timing; leaving reverses both. Choosing the theme switch flips the whole page to the dark ground, and choosing it again flips back, with paragraph colour changing over the measured paragraph timing and navigation colour over the measured navigation timing. On narrow screens the centre labels and "Contact" are replaced by a single "Menu" button at the right, beside the wordmark; the menu panel behaviour was not recorded, so the button simply reveals the same five labels stacked in a plain list, with "Studio" still switching views and the rest inert, and no timing is invented for the reveal.

## Homepage — hero statement

Beneath the header, with generous white space around it, stands the hero statement in the larger plain sans, exactly: "Arden Post is a creative production company developing and producing campaigns and commercials across advertising, fashion, technology, and entertainment." There is no hero image, subheading, button, or scroll cue above or below the statement; the text is the whole hero. The statement is a paragraph, so its colour joins the measured paragraph colour change when the theme switch flips the ground.

## Homepage — featured work rail

Beneath the hero statement stands the heading "Featured work", then a horizontal rail in three visible columns, placeholder imagery at deliberately different heights so the row feels uneven and editorial. The rail drifts left at constant speed over the measured duration in the motion table, restarting each pass, first card cut off at the left edge mid-drift. It pauses under the pointer or keyboard focus and carries the label "Use arrow keys to browse or Space to pause or play"; arrow keys nudge it and Space pauses or resumes, with no nudge timing invented. The five cards, in exact order, are:

1. "Mara Vale and Northline Footwear present the Harbor Runner" — placeholder face: "Placeholder: campaign still — a sprinter tying a shoe on wet pavement at dawn".
2. "Lumen Botanics — Salt, Smoke, and Citrus" — placeholder face: "Placeholder: campaign still — hands holding a cut citrus fruit over dark stone".
3. "Casa Vela — Spring Summer 2026" — placeholder face: "Placeholder: campaign still — models in pale tailoring against a sunlit wall".
4. "The Ledger Review — The Harbor Files" — placeholder face: "Placeholder: campaign still — an archive table covered with photographs and notebooks".
5. "Tern Eyewear — Summer 2025" — placeholder face: "Placeholder: campaign still — a face in round sunglasses against a bright sky".

Each card is its placeholder face with the title in small black type beneath it. The cards are inert; no destination was recorded for any of them. Hovering a card brings in a soft overlay across its placeholder face over the measured overlay timing and changes its title colour over the measured paragraph timing, reversing on leave; no scaling, arrow, or caption appears. As each card scrolls into view its imagery reveals itself over the measured image reveal timing, settling sharp and fully opaque.

## Homepage — our approach

Beneath the featured-work rail stands the heading "Our approach", followed by four numbered rows separated by thin pale-grey dividing lines, in this exact order: "01 Creative Development", "02 Art Direction", "03 Production", "04 Post-Production". Each row is a single line of small black type with the number set apart from the label, and every row rests collapsed. Hovering a row changes its label colour over the measured paragraph timing and brings in the soft overlay wash over the measured overlay timing, reversing on leave; hovering never expands a row. Choosing a row does nothing, because the expanded content was never observed and none is invented. There is no description, icon, plus sign, or arrow on any row.

## Homepage — culture stories rail

Beneath the approach list stands the heading "Culture stories", followed by a second horizontal rail built like the first: three visible columns of cards with placeholder imagery of different heights, drifting slowly and continuously to the left at a constant speed over its own measured rendered rail duration in the motion table, which is shorter than the featured-work rail duration, and pausing under the pointer or keyboard focus in the same way. The four cards, in this exact order, are:

1. "Building the Arden Post Brand" — placeholder face: "Placeholder: studio photograph — printed logo proofs pinned above a desk".
2. "December 2, 2026" — placeholder face: "Placeholder: studio photograph — a lighting test on a bare set".
3. "November 23, 2026" — placeholder face: "Placeholder: studio photograph — crew members reviewing frames on a monitor".
4. "November 4, 2026" — placeholder face: "Placeholder: studio photograph — a table of props and fabric swatches".

No summary, author, or category line is invented beyond these titles and dates. The cards are inert, reveal over the measured image timing on scrolling into view, and take the same hover overlay and title colour change as the featured-work cards; the earlier blurred-then-sharp image is that same reveal settling.

## Homepage — footer

The homepage closes with a single footer line: "A Creative Production Company" on the left and the social label "Photo feed" on the right, both in small type. The social label is inert, because its destination was not recorded. There is no address block, sitemap, copyright line, or back-to-top control in the footer.

## Studio view — introduction

Choosing "Studio" replaces the homepage with the Studio view, keeping the same header and theme switch. The view is a white two-column text page titled "Studio — Arden Post". The first paragraph reads exactly: "Arden Post is a creative production company working across film, image, and culture. Based in Port Sable and working worldwide, we develop ideas and produce films and imagery across advertising, fashion, technology, and entertainment." The second paragraph reads exactly: "Rooted in a passion for storytelling and a belief that great work comes from great people, we bring together our creative, production, and post-production teams with a global network of directors, artists, and collaborators to create work we collectively believe in." Both paragraphs are small plain sans in black, and both join the measured paragraph colour change when the theme flips. The Studio view was not part of the rendered capture, so its motion is carried from the homepage systems and marked as such in the motion table.

## Studio view — services and clients

Beneath the introduction stand two plain lists. First, under the heading "Services", nine entries in this exact order: "Concept Development", "Creative Direction", "Art Direction", "Copywriting", "Design", "Photography", "Film", "Production", "Post-Production". Second, under the heading "Clients", seventeen fictional client names in this exact order: "Northline Footwear", "Lumen Botanics", "Casa Vela", "The Ledger Review", "Tern Eyewear", "Harborlight Hotels", "Vela Records", "Copperfield Bank", "Atlas Air", "Fernway Grocers", "Studio Marrow", "Kite and Anchor", "Bellweather Insurance", "Ostara Skin", "Fieldnotes Press", "Marlow Motors", "Juniper Home". No service or client has a description, logo, or destination; the lists are the whole sections, set as plain small black type in the two-column arrangement.

## Studio view — socials and inquiries

The Studio view closes with three short blocks in this exact order. First, under the heading "Socials", two inert labels: "Photo feed" and "Video feed". Second, under the heading "Inquiries", the address "office@ardenpost.example". Third, under the heading "Opportunities", the address "careers@ardenpost.example". The addresses are plain text, not working links. There is no form, map, or office address anywhere on the view.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage, hovering at each scroll step, and clicking the non-anchor buttons, which included the theme switch on desktop and the "Menu" button on mobile. On desktop, 139 animations were recorded as started and 36 as cancelled; on mobile, 9 were recorded as started and 2 as cancelled. The page measured 2549 px tall on desktop and 1712 px tall on mobile. Both captures hit a load-wait timeout before scrolling, so early load motion is thinner than interaction motion. The Studio view was not captured. The headline findings against the earlier stylesheet-only table are sixfold. First, the carousels the old table left unmeasured are now measured rendered: the featured-work rail runs as one long linear pass of 193235 ms and the culture rail as one long linear pass of 110294 ms, sampling caught the featured rail translating steadily leftward, and the featured rail was recorded restarting a fresh pass, so both rails are built drifting and restarting; neither rail animation was recorded on mobile, where the rails rest still in this build. Second, the navigation label roll the old table never listed is measured: label text and its duplicate layer translate over 500 ms with cubic-bezier(0.77, 0, 0.175, 1), sampling caught the label travelling upward, and navigation colour changes over 180 ms with ease on both viewports — this is also where the earlier pooled 500 ms duration and pooled easing belong. Third, the theme switch the old table left unverified works: clicking it fired a page-wide burst of paragraph colour changes over 200 ms with ease and navigation colour changes over 180 ms, so the dark state is built, in words only. Fourth, image reveal is measured rendered at 850 ms with ease-in-out on both viewports, superseding the old 300 ms stylesheet image opacity value, and it matches the earlier blur-to-sharp observation. Fifth, a soft overlay opacity change of 700 ms with ease-in-out was recorded repeatedly during hover on desktop, confirming the old blurred-element stylesheet value as a live hover overlay. Sixth, the page-appear animation of 260 ms with ease-out keyframes was recorded on both viewports and is built as the page-enter fade, while the old 350 ms and 300 ms page animations, the 800 ms spinner, and the unmapped opacity values were not recorded running and are not built; a circular rotate-and-dash loader pair was recorded instead and is likewise not built. Counts include repeats from hovering and scrolling, and partial hover durations are not built; the full durations below are.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Page appear | Load and view change | The main page wrapper on both views | The page fades in on arrival; recorded on both viewports, with the sampler resting at full opacity after the fade | 260 ms | 0 ms | ease-out | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Featured-work rail drift | Continuous from load | The featured-work card rail | The rail translates steadily to the left in one long constant-speed pass, then restarts a fresh pass; sampling caught the horizontal travel; recorded on desktop only | 193235 ms | 0 ms | linear | Horizontal translation only; one pass, restarted | Measured in rendered capture on desktop; built on desktop widths, resting still at mobile widths |
| Culture rail drift | Continuous once scrolled into view | The culture-stories card rail | The rail translates steadily to the left in one long constant-speed pass, shorter than the featured-work pass, then restarts; sampling caught the travel; recorded on desktop only | 110294 ms | 0 ms | linear | Horizontal translation only; one pass, restarted | Measured in rendered capture on desktop; built on desktop widths, resting still at mobile widths |
| Rail pause | Hover, keyboard focus, or Space | Both card rails | The drift pauses while the pointer rests on the rail or the rail holds focus, and Space pauses or resumes it under the recorded instruction label; no separate pause timing was recorded | Not recorded | Not recorded | Not recorded | Not recorded | Observed instruction label; built as an instant pause with no invented timing |
| Navigation label roll | Hover a centre label or "Contact" | The label text and its duplicate layer | The label rolls upward to reveal an identical duplicate beneath, reversing on leave; sampling caught the upward travel; recorded on desktop | 500 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | Vertical translation only; one iteration | Measured in rendered capture on desktop; built where a pointer exists |
| Navigation colour change | Hover and theme switch | Centre navigation labels, "Contact", and the mobile "Menu" button | Label colour changes under the pointer and across the whole header when the theme flips; recorded on both viewports | 180 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on both viewports; built |
| Paragraph colour change | Hover and theme switch | Paragraph text, card titles, approach row labels, and body copy | Text colour changes under the pointer on cards and rows, and across the whole page in one burst when the theme switch flips the ground; the busiest motion on the page, recorded on desktop | 200 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on desktop; built |
| Hover overlay | Hover a card or approach row | The soft overlay layer across card faces and rows | The overlay fades in under the pointer and out on leave; recorded repeatedly during desktop hover | 700 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| Image reveal | Scroll into view | Card placeholder imagery on both rails | Imagery reveals itself and settles sharp and fully opaque, matching the earlier blurred-then-sharp observation; the exact keyframe properties were not captured, so the reveal is built as an opacity fade; recorded on both viewports | 850 ms | 0 ms | ease-in-out | Opacity only as built; one iteration | Measured in rendered capture on both viewports; built |
| Theme flip | Choose the theme switch | The whole page ground and text | The ground flips between white and near-black with text and navigation colour crossfading at their measured timings; the dark tones themselves were not measured and are built in words only | 200 ms text, 180 ms navigation | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on desktop; built |
| Circular loader | Load | A circular rotate-and-dash loader pair | A ring rotates while its dash pattern cycles, starting after a short delay; recorded twice on desktop, never on mobile | 2000 ms rotate, 1500 ms dash | 250 ms | linear, with ease-in-out dash keyframes | Rotation and dash only; repeating | Measured in rendered capture on desktop; not built, page opens settled |
| Page enter variants | Page enter and transition | The main page wrapper | Two further page-enter animations from the measured stylesheet values; neither was recorded running on either viewport, and the recorded 260 ms page appear supersedes them | 350 ms and 300 ms | Not recorded | ease | Not recorded | Measured stylesheet values, not recorded live; not built |
| Page transition shift | Page transition | The page transition layer | Opacity and transform transition from the measured stylesheet value; no transform transition was recorded on the wrapper | 300 ms | Not recorded | ease | Opacity and transform only; one iteration | Measured stylesheet value, not recorded live; not built |
| Spinner | Load | A spinner element | Spinning loader from the measured stylesheet value; the recorded loader was the circular pair above, and no spinner was observed | 800 ms | Not recorded | linear | Rotation only; repeating | Measured stylesheet value, not recorded live; not built |
| Image opacity, stylesheet value | Image load | Card imagery | The earlier stylesheet image opacity value; superseded by the rendered 850 ms image reveal | 300 ms | Not recorded | ease | Opacity only; one iteration | Measured stylesheet value, superseded by rendered capture; not built |
| Unmapped opacity changes | Not recorded | Unidentified elements | Two opacity transitions from the measured stylesheet values, one with a delayed visibility change; neither could be mapped to an observed element and neither was recorded running | 200 ms, and 250 ms with 250 ms visibility delay | 0 ms and 250 ms | ease | Opacity and visibility only; one iteration | Measured stylesheet values, not recorded live; not built |
| Approach row expansion | Choose an approach row | The four approach rows | Rows are click-to-expand in character but were never expanded, so no expanded content or expansion timing exists | Not recorded | Not recorded | Not recorded | Not recorded | Observed collapsed only; not built, rows stay collapsed |
| Custom cursor | Pointer move | A small solid black dot following the pointer | A dot cursor was observed in the earlier pass; no cursor motion was recorded in the rendered capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, standard cursor used |
| Mobile menu reveal | Choose "Menu" | The stacked navigation list on narrow screens | The "Menu" button exists at mobile widths; its panel behaviour and timing were not recorded, so the list simply appears | Not recorded | Not recorded | Not recorded | Not recorded | Button recorded on mobile; reveal built instant with no invented timing |

No other motion exists in the build: no parallax, counter, ticker, marquee text, scroll-driven scaling, or entrance stagger. The kinetic character is two slow rails of uneven cards drifting past a quiet column of small black type, labels rolling under the pointer, and a switch that turns the whole sheet dark.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the Studio view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 2549 px tall on desktop and 1712 px tall on mobile, so the mobile page is a shorter stack of the same sections, not a different site; the page-appear fade, navigation colour change, and image reveal ran at both sizes with the same durations and easings; neither rail drift, the label roll, the paragraph colour burst, nor the hover overlay was recorded on mobile; and the header at mobile widths carries a "Menu" button at the right in place of the centre labels. Build decisions for narrow screens: keep the wordmark at the left and the "Menu" button at the right, revealing the five labels as a plain stacked list when chosen, with "Studio" still switching views; run the hero statement at a reduced size across the full width; stack each rail as a single column of its cards in the same order, resting still with no drift, each placeholder keeping its varied height; keep the four approach rows full width and collapsed; keep the footer as one line with the sign-off and social label; on the Studio view, stack the introduction, services, clients, socials, and inquiry blocks in one column in the same order. The theme switch remains available at mobile widths with the same colour timings. Nothing scrolls horizontally at any width, and every timing that runs at both sizes is identical.

## What does not exist

- No hero image, subheading, button, or scroll cue; the statement is the whole hero.
- No destinations behind "Work", "Culture", "Careers", "Contact", the campaign cards, the culture cards, or the social labels; all stay inert.
- No expanded approach content, description, icon, or arrow on any approach row.
- No rail arrows, dots, progress bar, or card captions beyond the titles and dates written here.
- No culture card summaries, authors, or categories beyond the recorded titles and dates.
- No loader, spinner, or blank pause; the page opens settled after its short fade.
- No custom dot cursor; the standard pointer is used.
- No accent colour, coloured button, badge, or highlight anywhere in the interface.
- No hex value anywhere in the build; every tone is a colour word or black and white at partial opacity.
- No real photography, logo artwork, or footage; every image is a labelled placeholder box.
- No working external links; the two inquiry addresses are plain text on an example domain.
- No shop checkout, search, contact form, newsletter field, map, or address block.
- No banner, popup, badge, chat widget, or consent prompt.
- No serif, display, or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic small plain sans stack throughout, the hero statement at a larger size in the same face, and colour words only — white ground, black text, mid-grey centre navigation, pale-grey hairlines and placeholder fills, near-black dark ground with white text — with no hex value anywhere. Lay out the homepage in exact order: the header with wordmark "Arden Post" at the left, centre labels "Work", "Culture", "Careers", "Studio" in mid-grey, and the theme switch plus "Contact" at the right, labels rolling upward over 500 ms with cubic-bezier(0.77, 0, 0.175, 1) and changing colour over 180 ms with ease on hover; the hero statement exactly as written; the "Featured work" rail of the five campaign cards in order, placeholder faces at varied heights, drifting left in one linear pass of 193235 ms and restarting, pausing under pointer, focus, or Space, carrying the label "Use arrow keys to browse or Space to pause or play"; the "Our approach" list of four collapsed numbered rows with hairline dividers; the "Culture stories" rail of four cards in order drifting left in one linear pass of 110294 ms and restarting with the same pause behaviour; and the one-line footer "A Creative Production Company" with "Photo feed". Card imagery reveals over 850 ms with ease-in-out as it scrolls into view, card and row hover brings in the overlay over 700 ms with ease-in-out and changes title and label colour over 200 ms with ease, and the page fades in over 260 ms with ease-out on load and on every view change. The theme switch flips the ground between white and near-black, paragraph colour crossfading over 200 ms with ease and navigation colour over 180 ms with ease. The Studio view keeps the header and shows "Studio — Arden Post", the two intro paragraphs exactly as written, the nine services in order, the seventeen clients in order, "Socials" with "Photo feed" and "Video feed", "Inquiries" with office@ardenpost.example, and "Opportunities" with careers@ardenpost.example, in a two-column text arrangement; only "Studio" and the wordmark switch views. At mobile widths the header shows the wordmark and a "Menu" button revealing the five labels stacked, both rails rest still in a single column, and the Studio blocks stack in one column. Under reduced motion, show everything settled and fully opaque: no rail drift, page fade, label roll, image reveal, hover change, or theme crossfade.

## Verify

- The homepage opens on the white ground with the header, hero statement exactly as written, "Featured work" rail, "Our approach" list, "Culture stories" rail, and one-line footer in order; no hero image, loader, or prompt appears, and the page fades in over 260 ms.
- The featured-work rail drifts left at a constant speed over a 193235 ms pass and restarts, the culture rail drifts over a 110294 ms pass and restarts, both pause under the pointer, keyboard focus, or Space, and the featured rail carries its keyboard instruction label.
- Hovering a centre label or "Contact" rolls the label upward to its duplicate over 500 ms with cubic-bezier(0.77, 0, 0.175, 1) and changes its colour over 180 ms; leaving reverses both.
- Card imagery reveals over 850 ms with ease-in-out on scrolling into view, and hovering a card or approach row fades in the overlay over 700 ms while its title or label colour changes over 200 ms.
- Choosing the theme switch flips the page to the near-black ground with white text, paragraph colour crossfading over 200 ms and navigation colour over 180 ms, and choosing it again flips back.
- The four approach rows stay collapsed when chosen, and "Work", "Culture", "Careers", "Contact", the cards, and the social labels do nothing when chosen.
- Choosing "Studio" opens the Studio view with its title, two paragraphs exactly as written, nine services, seventeen clients, social labels, and the two example addresses in order; the wordmark returns to the homepage.
- No hex value appears anywhere in the build, and no real photography, logo artwork, or footage is loaded.
- At 390 px wide the header shows the wordmark and "Menu" button, the rails rest still in one column, sections stack in the same order, and nothing scrolls horizontally; under reduced motion everything rests settled and fully visible.
