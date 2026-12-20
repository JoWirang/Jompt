---
title: Maison Verano Estates
sourceUrl: https://www.agencevandenabeele.be/nl
siteType: Real Estate & Architecture
author: tole
tags: real-estate, serif-display, stat-list, marquee-headings, news-carousel
---

# Maison Verano Estates

## Role

You are a front-end developer building the website of Maison Verano Estates, a long-established property agency in the fictional canal city of Brinford, specialising in the stewardship of co-owned buildings and in the management and letting of homes. The site has two views. The homepage opens with a white header carrying a three-line stacked wordmark and two rows of navigation, then a full-bleed photographic hero with a large serif headline and a circular badge, an intro paragraph that breaks off mid-thought, a vertical list of four enormous thin serif statistics each paired with a short line of text and a small tilted photograph, two service sections introduced by full-width repeating marquee headings, a horizontal row of six news cards that runs off the right edge of the screen, and a black footer dominated by a huge red serif letter "V". The second view is an about page reached from the navigation: a breadcrumb, a large serif headline, five section headings, and an inert advice form heading with a single button. The other navigation labels, the service buttons, and the news cards are inert beyond their hover states, because what they open was never verified. There is no property search, no listings grid, no account system, no booking flow, and no working form. No real photography is loaded: the hero, the statistic photographs, the service photograph, and the six news card images are labelled placeholder boxes.

## Goal

The site should feel like a printed annual report for a very old, very confident firm: white pages, black type, and one bright red accent used sparingly and always at the point of emphasis — the founding date in the hero headline, the full stop after each statistic, the giant letter in the footer, and the social block. The display voice is a high-contrast elegant serif set very large and very thin, so the statistics read as architecture rather than data, while the wordmark and navigation are bold capital sans and the body text is a plain regular sans. Photographs sit slightly tilted, as if pasted into a ledger, and the two service names repeat across the full width of the page as marquee headings before each section begins. Motion is smooth and unhurried and uses a single easing character throughout: statistics and their photographs reveal over seven-tenths of a second after a short delay as they enter the viewport, news cards respond to hover over three-quarters of a second, and buttons change colour over three-tenths of a second. A large red circle with left and right chevrons follows the cursor over the news row to suggest dragging. Nothing loops for decoration, nothing bounces, and every element ends settled and fully readable.

## Rules

- Use only the fictional company name, city, statistics, article titles, dates, and copy written in this prompt. Invent no further services, people, properties, prices, or contact details.
- Keep the palette to the three measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other visible colour is described in words only and set as a named colour word or as black or white at partial opacity, never as a new hex value.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The intro paragraph and three of the four statistic lines are deliberately cut off with an ellipsis, exactly as written in this prompt. Do not complete them.
- The stewardship section has no body paragraph, and the management section has neither a body paragraph nor a photograph, because neither was verified. Do not fill those gaps.
- The fifth and sixth news cards carry no category, because none was verified for them. Do not assign one by pattern.
- The about view shows section headings only, with no body text under them, and its advice form is inert with no fields. Do not invent the missing text or fields.
- Every photograph is a labelled placeholder box. No real media is loaded, and no placeholder is given photographic detail beyond its flat named-colour field and its label.
- Respect reduced-motion preferences: under reduced motion the statistics and photographs rest fully revealed, card and button hovers change instantly, the marquee headings rest static, and the cursor circle does not appear.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values were confidently measured:

- Bright red #f84444: the single accent colour — the founding-date line in the hero headline, the full stop after each statistic, the huge serif letter in the footer, and the social block in the footer's bottom-right corner.
- Light red #fa7d7d: a measured pale tint of the accent whose exact visible role was not verified; keep it out of the visible design rather than guessing a role for it.
- Pale yellow #fff580: a measured pale yellow whose exact visible role was not verified; keep it out of the visible design rather than guessing a role for it.

No other hex value was confidently measured, so every remaining visible colour is described in words only: white for the page ground and header, black for body text and the footer ground, warm brown for the vertical wood-slat wall in the hero placeholder, pale grey for statistics before they reveal (achieved with black at partial opacity rather than a new colour value), mid grey and dark grey inside placeholder fields and labels, and the natural muted tones of the placeholder photographs described in words. The overall impression is a white ledger page with black serif figures and one confident red punctuation mark per view. Placeholder boxes use flat named-colour fields in warm brown, grey, and dark grey, never new hex values, and no second accent colour is introduced for links, rules, or highlights.

Typography by character only, never by name. Three voices are used. A high-contrast elegant serif with thin strokes and sharp serifs carries the hero headline, the four statistic numbers at enormous size, the marquee headings, the service headings, the about headline and section headings, and the giant footer letter. A bold capital sans carries the stacked wordmark and the primary navigation, set tight and confident. A regular sans carries body text, statistic lines, card titles, and footer links, with small capital sans labels for the news pill, card categories, and footer column headings. Nothing is set in italic. The contrast of the whole site is the huge thin serif figures against the small bold sans furniture around them.

## Header and navigation

At the top of the homepage is a white header. On the left sits the wordmark in bold capital sans, stacked in three lines reading exactly "MAISON", "VERANO", and "ESTATES". To the right are two rows of navigation. The primary row, in bold capitals, reads in exact order "STEWARDSHIP", "MANAGEMENT", "TO LET", "FOR SALE", and "CONTACT". The secondary row, in regular sans mixed case, reads in exact order "News & Advice", "About us", and "Legislation". Activating "About us" switches to the about view described below; every other label is inert, because what it opens was never verified. No hover change was recorded on the navigation labels, so they render static. The header carries no search box, account control, telephone number, or separate logo image; the stacked wordmark is the whole identity. At narrow widths the navigation rows give way to a hamburger button at the top right, described in the responsive section.

## Hero

Below the header is a full-bleed hero photograph filling the width of the screen: a labelled placeholder box reading "Placeholder: woman in black walking past a warm brown vertical wood-slat wall, sunlight casting long shadows", a flat warm brown field with vertical slat lines suggested in a darker brown and its label small and pale where it stays readable. Overlaid on the photograph is the headline in large thin serif, reading exactly "Masters of Brinford property. Since 1938.", with the second sentence, "Since 1938.", set in the bright red accent and the first sentence in black. Near the bottom of the hero sits a circular badge containing the text "Discover how we can help you" with a down arrow beneath the words; the badge is inert and shows no recorded hover change. The hero rests in its final visible state on load: an earlier observation described the hero image fading in over a few seconds, but no such animation appeared in the rendered capture and its timing was never measured, so no load fade is built.

## Intro paragraph

On the white ground below the hero, a single intro paragraph in regular sans reads exactly "Do you own property? Then you know how much time and work its care can take… Our figures do not lie:" and stops there, cut off with its ellipsis and colon exactly as written. Nothing completes the thought; the statistics below it are the continuation.

## Statistics

The statistics form a vertical list of four rows. Each row holds an enormous thin serif number ending in a full stop set in the bright red accent, a short line of regular sans text to the right of the number, and a small photograph resting at a slight tilt, built as a labelled placeholder box. The four rows, in exact order, are:

- "84." — "84 years. In practical and technical terms our Brinford office has of course evolved…" — placeholder: "Placeholder: small tilted photograph for the years statistic".
- "9." — "9 specialists in Brinford property…" — placeholder: "Placeholder: small tilted photograph for the specialists statistic".
- "1180." — "1180 clients handed their workload to us…" — placeholder: "Placeholder: small tilted photograph for the clients statistic".
- "3420." — "3420 homes in our care." — placeholder: "Placeholder: small tilted photograph for the homes statistic".

The first three text lines stay cut off with their ellipses exactly as written; only the fourth is a complete sentence. Each row reveals as it enters the viewport with the timing in the motion table: the row fades from pale grey partial opacity to full black, the strong text within it changes colour with it, and the tilted photograph fades in while its backing panel settles into place. Below the fourth row sits the link "Meet our team", which is inert. The list has no rules between rows, no boxes, and no icons; the huge thin numbers are the whole component.

## Stewardship section

A marquee heading repeats the word "Stewardship" across the full width of the page in large thin serif, reading "Stewardship Stewardship Stewardship…" and continuing to both edges. An earlier observation described these repeating headings shifting as the page scrolls, but no such animation appeared in the rendered capture and its timing was never measured, so the heading is built as static repeated text. Below it, the stewardship section pairs a tilted photograph on one side — a labelled placeholder box reading "Placeholder: tilted photograph of a cared-for apartment building facade" — with the serif heading "Your building steward in and around Brinford." and a pill-shaped button reading "Our strengths as steward" on the other side. The button is inert beyond its hover colour change. No body paragraph appears in this section, because its text was never verified and none is invented.

## Management section

A second marquee heading repeats the word "Management" across the full width in the same large thin serif, reading "Management Management Management…" and built as static repeated text for the same reason as the first. Below it, the management section shows the serif heading "We manage and let your property." and the link "Discover our 3 management formulas", which is inert. This section deliberately has no body paragraph and no photograph: both were only glimpsed and never verified, so only the heading and the link are built, and the resulting asymmetry with the stewardship section above it is part of the design as specified.

## News and advice

The news section opens with the serif heading "News & advice", followed by a horizontal row of six cards that runs off the right edge of the screen, suggesting that the row can be dragged or swiped sideways. Each card holds a photograph built as a labelled placeholder box, a small pill label reading "NEWS", a title in regular sans, a date, a category in small capitals where one is specified, and the words "Read more". The six cards, in exact order, are:

- "Our summer closing hours 2025" — 11/07/2025 — category "GENERAL" — placeholder: "Placeholder: news photograph for the summer closing hours article".
- "Expansion joints in buildings: a small detail with a large role" — 09/05/2025 — category "STEWARDSHIP" — placeholder: "Placeholder: news photograph for the expansion joints article".
- "Letting out property: why it remains one of the soundest investments" — 14/03/2025 — category "LETTING" — placeholder: "Placeholder: news photograph for the letting investment article".
- "Working capital and provisions: what is the difference, and why does it matter for your owners' association?" — 07/02/2025 — category "STEWARDSHIP" — placeholder: "Placeholder: news photograph for the working capital article".
- "New opening hours for a better client service" — 16/05/2024 — no category — placeholder: "Placeholder: news photograph for the opening hours article".
- "Discover the city renovation grant: invest wisely in your home" — 02/05/2024 — no category — placeholder: "Placeholder: news photograph for the renovation grant article".

Hovering a card animates it with the timing in the motion table: the card frame's clipping, the photograph, and the caption block all transform while the pill label and the "Read more" link change colour. The exact end values of those transforms and colours were not captured, so the build decision is a modest, tasteful response: the photograph scales up very slightly inside its frame, the caption rises by a few pixels, the pill fills with the bright red accent and its text turns white, and "Read more" turns bright red, all reversing when the pointer leaves. While the pointer moves over the row, a large bright red circle containing left and right chevrons appears and follows the cursor, indicating that the row can be dragged; it appears on entry, tracks the pointer position directly with no timing claimed, and disappears when the pointer leaves the row. The cards themselves are inert. After the row sits the link "View all articles", also inert.

## Footer

The footer is a black ground carrying a huge thin serif letter "V" in the bright red accent, large enough to dominate the footer's height, beside three link columns in white regular sans with small capital headings. The columns, in exact order, are:

- "Our services": "Stewardship", "Management", "To let", "For sale", "News & Advice", "Insurance".
- "Maison Verano Estates": "About us", "Vacancies", "Contact", "Legislation".
- "Contact us": "14 Canal Row, Brinford", "hello@maison-verano.example".

All footer links are inert. Along the bottom run the lines "© 2026 Maison Verano Estates", "Privacy policy", "Disclaimer", "Cookie Policy", and "site by Studio Northlight". In the bottom-right corner sits a bright red block containing the words "follow us" and three plain circles in a row for the social profiles, drawn as simple ring shapes with no network names or logos. The footer has no newsletter field, map, or back-to-top control.

## About view

Activating "About us" in the navigation switches from the homepage to the about view, instantly, since no view-switch timing was recorded. The about view opens with the breadcrumb "Home > About us" in small sans, where "Home" switches back to the homepage. Below it, the headline in large thin serif reads exactly "Experts in property management. We keep a top home in top condition." Then come five section headings in serif, in exact order, with no body text under any of them because none was verified:

- "Masters of Brinford property. Since 1938."
- "Your partner in property management."
- "A safe choice"
- "Unmatched knowledge and expertise."
- "A team of 16 specialists." — including the line "Your name here? Take a quick look at our vacancies!"

The view closes with the form heading "Curious what our property specialists think?" and a pill-shaped button reading "Get free advice". The form renders inert with no input fields, because whether it submits and what fields it holds were never verified. The about view carries the same white header and black footer as the homepage.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the page, hovering links and controls at each scroll step, and clicking non-anchor controls, with no consent control ever clicked. The page measured 9470 px tall on desktop and 6260 px tall on mobile. On desktop, 331 animations were recorded as started and 121 as cancelled; on mobile, 264 were recorded as started and 146 as cancelled, and the one non-anchor click target on mobile was the hamburger button. The mobile navigation initially timed out at sixty seconds while waiting for the load event, although the page itself arrived and its content was present, scrollable, and hoverable; that timeout is recorded honestly and the mobile evidence below comes from the page as captured after it. Every started animation on both viewports was a CSS transition, and every one shared a single easing, cubic-bezier(0, 0.15, 0.3, 1). The headline findings against the earlier stylesheet-only table are fivefold. First, the statistic reveal is real and now timed: on desktop the statistic rows, their photographs, and the strong text within them transition opacity, colour, and transform over 700 ms after a 140 ms delay, and sampling showed a row resting at fifteen percent opacity before revealing to full, confirming the earlier pale-grey impression with measured values where the old table had none. Second, the news cards do respond to hover, contrary to the earlier observation that no visible change could be seen: the card frame's clip-path, the photograph and caption transforms, and the pill label and link colours all transition over 750 ms with no delay, recorded repeatedly on both desktop and mobile, although the exact end values were not captured. Third, buttons change colour on hover over 300 ms — text, background, and all four border colours together — on both viewports, a behaviour the old table never recorded. Fourth, several observed behaviours produced no rendered animation at all: the hero load fade, the marquee headings shifting with scroll, and the cursor-follow red circle are driven outside CSS transitions or were absent in capture, so their timings remain not recorded and they are built settled, static, or tracking the pointer directly as specified. Fifth, the statistic reveal was recorded only on desktop; no statistic transitions appeared in the mobile capture, so applying the same reveal at narrow widths is a build decision, and the hamburger button produced no rendered transition when clicked on mobile, leaving its stylesheet timing as the only measured value for it. Fractional durations in the raw capture are interrupted and reversed transitions restarting mid-flight; the nominal values of 700, 750, and 300 ms are the measured timings.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Statistic row reveal | Scroll into view, desktop | Statistic row and the strong text within it | Row fades from fifteen percent opacity to full while its strong text changes colour from pale grey to black | 700 ms | 140 ms | cubic-bezier(0, 0.15, 0.3, 1) | Opacity and colour; one iteration | Measured in rendered capture on desktop; built at both sizes |
| Statistic photograph reveal | Scroll into view, desktop | Tilted statistic photograph, its image, and its backing panel | Photograph fades from invisible to full opacity while image and backing panel transform and settle into the resting tilt | 700 ms | 140 ms | cubic-bezier(0, 0.15, 0.3, 1) | Opacity and transform; one iteration | Measured in rendered capture on desktop; exact transform end values not isolated, resting tilt is a build decision |
| News card hover | Hover or focus, desktop and mobile | Card frame, photograph, caption block, pill label, and "Read more" link | Frame clip-path, photograph transform, and caption transform change together while pill label and link colours change, reversing on leave | 750 ms | 0 ms | cubic-bezier(0, 0.15, 0.3, 1) | Clip-path, transform, and colour; one iteration | Measured in rendered capture on both viewports; end values not captured, modest end states are a build decision |
| Button hover | Hover or focus, desktop and mobile | Pill buttons | Text, background, and all four border colours change together, reversing on leave | 300 ms | 0 ms | cubic-bezier(0, 0.15, 0.3, 1) | Colour only; one iteration | Measured in rendered capture on both viewports; end colours not captured, red fill with white text is a build decision |
| Hamburger button | Click, mobile | Hamburger button in the narrow-screen header | Button transforms as the menu toggles; background colour changes after a short delay | 150 ms transform; 0 ms background | 0 ms transform; 100 ms background | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform and background colour | Measured stylesheet value; no rendered transition captured on click; built |
| Hero load fade | Load | Hero photograph and headline | Hero image was once observed fading in over a few seconds with the headline appearing on load | Not recorded | Not recorded | Not recorded | Not recorded | Observed once, absent from rendered capture; not built, hero rests in final state |
| Marquee heading shift | Scroll | "Stewardship" and "Management" repeating headings | Headings were once observed shifting as the page scrolls | Not recorded | Not recorded | Not recorded | Not recorded | Observed once, absent from rendered capture; not built, headings rest static |
| Cursor-follow red circle | Pointer move over the news row | Large bright red circle with left and right chevrons | Circle appears over the news row and follows the cursor, indicating drag or swipe, disappearing on leave | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built tracking the pointer position directly with no timing claimed |
| Navigation and badge hover | Hover | Navigation labels and circular hero badge | No visible change could be seen, and no transition was recorded for them in capture | Not recorded | Not recorded | Not recorded | Not recorded | No change observed or measured; controls render static |
| About view switch | "About us" and breadcrumb "Home" activation | Homepage and about views | The two views replace each other | Not recorded | Not recorded | Not recorded | Not recorded | Build mechanism; instant, no timing claimed |

No other motion exists in the build: no counter animation on the statistics, no carousel auto-play, no parallax, no slide or rotate beyond the resting photograph tilts, no hover lift or shadow, and no endless loop of any kind. The kinetic character is a ledger revealing itself row by row, then cards and buttons answering the pointer in the same smooth easing.

## Responsive

The page was captured rendered at 1440 by 900 on desktop, where it measured 9470 px tall, and at 390 by 844 on mobile, where it measured 6260 px tall, while the earlier observation covered one desktop size only, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: on desktop the header shows the stacked wordmark with both navigation rows and no hamburger button; on mobile a hamburger button sits at the top right of the header and was the one clickable non-anchor control; the news card hover timing of 750 ms and the button hover timing of 300 ms were recorded identically on both viewports; the statistic reveal timing of 700 ms with its 140 ms delay was recorded on desktop only; and the mobile page is substantially shorter, indicating a more compact stacked arrangement. Build decisions for narrow screens: keep the stacked wordmark at the top left and the hamburger button at the top right, opening a plain white panel holding the same eight navigation labels in the same order, with "About us" still switching views and the rest inert; stack the hero headline over the placeholder at a smaller serif size with the circular badge below it; stack each statistic row so the huge number sits above its text line and tilted photograph; stack the stewardship photograph above its heading and button; let the news row scroll horizontally with the first card fully visible and the second peeking from the right edge, with no cursor circle on touch; and stack the footer columns above the red social block while keeping the huge red "V". Apply the desktop statistic reveal timing at narrow widths as a build decision, and keep every other recorded timing identical. Nothing scrolls horizontally except the news row, which is designed to run off the right edge.

## What does not exist

- No completed intro paragraph or statistic lines; the ellipses stay exactly as specified.
- No body paragraph in the stewardship section, and no body paragraph or photograph in the management section.
- No category on the fifth and sixth news cards.
- No body text under the about section headings, and no fields in the advice form; the form is inert.
- No working navigation destinations beyond the about view switch, no working service buttons, and no article pages behind the news cards.
- No property search, listings, prices, account system, or booking flow.
- No hero load fade, no marquee scroll shift, and no hover change on navigation labels or the hero badge.
- No counter animation, carousel auto-play, parallax, or endless loop.
- No real photography or moving media; every image area is a labelled placeholder box with a flat named-colour field.
- No visible light red or pale yellow; those two measured values stay reserves outside the visible layout.
- No banner, chat widget, award badge, or consent prompt anywhere.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic high-contrast serif stack for display type, a generic bold sans for the wordmark and primary navigation, and a generic regular sans for body text. Hold the three measured hex values as the only hex values in the build, using the bright red visibly and keeping the light red and pale yellow out of the visible layout, and describe white, black, warm brown, pale grey, and the placeholder greys in words. Lay out the homepage in exact order: the white header with the wordmark stacked as "MAISON", "VERANO", "ESTATES" and the navigation rows "STEWARDSHIP", "MANAGEMENT", "TO LET", "FOR SALE", "CONTACT" and "News & Advice", "About us", "Legislation", with only "About us" active; the full-bleed hero placeholder labelled "Placeholder: woman in black walking past a warm brown vertical wood-slat wall, sunlight casting long shadows" with the headline "Masters of Brinford property. Since 1938.", its second sentence in bright red, and the inert circular badge "Discover how we can help you" with a down arrow, resting in final state with no load fade; the cut-off intro paragraph exactly as specified; the four statistic rows "84.", "9.", "1180.", and "3420." with red full stops, their text lines exactly as specified, and their tilted photograph placeholders, each row revealing from fifteen percent opacity and each photograph fading and settling over 700 ms after a 140 ms delay with cubic-bezier(0, 0.15, 0.3, 1) as it enters the viewport, followed by the inert "Meet our team" link; the static repeating "Stewardship" marquee heading, then the tilted facade placeholder beside the heading "Your building steward in and around Brinford." and the pill button "Our strengths as steward" with no paragraph; the static repeating "Management" marquee heading, then only the heading "We manage and let your property." and the link "Discover our 3 management formulas"; the "News & advice" heading and the six specified cards running off the right edge, each with its placeholder, "NEWS" pill, title, date, category where specified, and "Read more", hovering a card animating frame clip, photograph, caption, pill, and link over 750 ms with cubic-bezier(0, 0.15, 0.3, 1) to the modest build-decision end states, the large red chevron circle following the pointer over the row, and the inert "View all articles" link after it; and the black footer with the huge red serif "V", the three specified link columns, the bottom lines, and the red "follow us" block with three plain circles. Pill buttons change colour over 300 ms with the same easing on hover. The about view switches instantly from "About us" and back from the breadcrumb "Home", showing the headline, the five headings with the vacancies line, and the inert form heading with its "Get free advice" button and no fields, between the same header and footer. At narrow widths, replace the navigation rows with the hamburger button toggling its panel with the 150 ms stylesheet timing, stack every section as specified, keep the news row running off the right edge without the cursor circle, and keep all recorded timings identical. Under reduced motion, rest the statistics fully revealed, make hovers instant, and omit the cursor circle.

## Verify

- The homepage shows, in order, the white header with the three-line stacked wordmark and both navigation rows, the full-bleed hero placeholder with the headline and its red second sentence, the circular badge, the cut-off intro paragraph, the four statistic rows, the two marquee headings with their sections, the six-card news row running off the right edge, and the black footer with the huge red "V".
- The statistics read "84.", "9.", "1180.", and "3420." with red full stops and their text lines exactly as specified, the first three still cut off, and each row reveals from pale partial opacity over 700 ms after a 140 ms delay as it enters the viewport.
- The stewardship section has its tilted placeholder, heading, and button with no paragraph; the management section has only its heading and link, with no paragraph and no photograph.
- The six news cards appear in the specified order with their titles, dates, and placeholders, categories on the first four cards only, and hovering a card animates it over 750 ms while the red chevron circle follows the pointer over the row.
- Pill buttons change colour over 300 ms on hover, and navigation labels and the hero badge show no hover change.
- "About us" switches instantly to the about view with its breadcrumb, headline, five headings, vacancies line, and inert form heading and button with no fields, and "Home" switches back.
- At 390 by 844 the hamburger button replaces the navigation rows and toggles its panel, sections stack, the news row still runs off the right edge, and every recorded timing matches the desktop values.
- No invented paragraph, category, form field, property listing, visible light red or pale yellow, banner, or consent prompt appears anywhere, and no real media is loaded.
