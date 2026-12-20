---
title: Nils Arvonen
sourceUrl: https://jakubjakubik.com/
siteType: Portfolio
author: tole
tags: minimal-portfolio, pill-navigation, independent-designer, white-space, information-page
---

# Nils Arvonen

## Role

You are a front-end developer building the portfolio website of Nils Arvonen, an independent designer and developer. The site has exactly two views. The homepage is one extremely minimal white viewport: a thin-bordered rectangular navigation bar at the top left holding a small parenthesised initials mark and four small pill-shaped labels, one small line of capital text in the exact centre of the page, and one small blue handwritten copyright mark at the bottom centre. Nothing else is on the homepage — no work images, no project list, no biography, no footer, and nothing below the fold, because the page does not scroll. The second view, the Information page, is a single left-aligned column of small grey capital headings with bold black text beneath each: an About section of three short paragraphs, a Services list, and a Contact section with an email address and a social label. The same navigation bar sits at the top left of the Information page, with the Information pill shown in its active state, black with white text. There is no shop, checkout, account system, contact form, newsletter field, search, or comment system anywhere in the build.

## Goal

The site should feel almost empty on purpose: a plain white ground, small black type, pale grey pills, and a great deal of untouched white space doing the talking. The homepage says one thing — what Nils Arvonen is — in a single centred line, and trusts the restraint to carry the impression. The only colour accent on the homepage is the small blue handwritten copyright mark at the bottom, which reads like a signature scrawled under an otherwise typeset page. The Information page keeps the same restraint: short bold statements, a plain list of services, and two contact lines, with no photographs, no client names, no project thumbnails, and no decoration. Motion is nearly absent. The single live movement in the build is the navigation pills darkening from pale grey to medium grey under the pointer over a measured 400 ms. Everything else is still, settled, and immediately readable: no counting loader, no fade-in, no scroll animation, no parallax, and no page-transition effect.

## Rules

- Use only the fictional name, initials mark, place, email address, and copy written in this prompt. Invent no further projects, clients, services, social accounts, or contact details.
- No measured hex colour values exist for this site, so the palette is described in words only. Use named colours only — white, black, pale grey, medium grey, grey, and blue — and do not introduce any hex value anywhere, including borders, shadows, gradients, and hover states.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- Only the "INFORMATION" pill does anything: it switches from the homepage to the Information view. The initials mark returns from the Information view to the homepage as a build decision, because a way back is needed and its original behaviour was not recorded. "INDEX OF WORK", "EMAIL", and "SOCIAL" are static, inert labels; what the first of these opens was never verified, so no index-of-work view is built and it leads nowhere.
- The homepage is a single non-scrolling viewport at desktop size. Do not add content below it, and do not make it scroll.
- No photograph, illustration, logo image, or video appears anywhere. There are no placeholder boxes either, because no image position was ever recorded.
- Respect reduced-motion preferences: under reduced motion the pill darkening applies instantly with no timed transition, and everything else is already still.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

No hex colour values were confidently measured for this site, so there are none to list: the palette is words only, and the build must use named colours throughout rather than inventing values. The colours are:

- White: the page background of both the homepage and the Information page, and the text colour of the active "INFORMATION" pill.
- Black: the primary text colour — the initials mark, the pill labels, the centred homepage line, and the bold About, Services, and Contact text on the Information page — and the fill of the active "INFORMATION" pill.
- Pale grey: the resting background fill of the navigation pills.
- Medium grey: the background fill of a navigation pill while the pointer hovers over it, reached over the measured 400 ms timing in the motion table.
- Grey: the small capital section headings on the Information page — "ABOUT", "SERVICES", and "CONTACT" — quieter than the bold black text beneath them.
- Blue: the single handwritten copyright mark at the bottom centre of the homepage, the only saturated colour on the site.

The thin border of the navigation bar is a quiet neutral line in words only — a pale-to-medium grey rule framing the mark and pills against the white ground; its exact shade was not recorded. No other colours are asserted, and no gradient, shadow colour, or tinted panel appears anywhere.

Typography by character only, never by name. Everything except the bottom mark is a plain, clean sans-serif with no decorative detail. The navigation pill labels and the Information page body text are small and bold. The centred homepage line is small plain sans-serif capitals. The Information section headings are small grey capitals, lighter in presence than the bold text below them. The bottom copyright mark is set in a loose blue handwriting style, as if signed by hand, and it appears inside quotation marks. Nothing is set in a serif or monospace face in the visible design; the handwritten mark is the only departure from the plain sans, and it is small.

## Navigation bar

At the top left of both views sits a thin-bordered rectangular bar holding, in this exact order: the initials mark "( NA )", then four small pill-shaped labels reading "INDEX OF WORK", "INFORMATION", "EMAIL", and "SOCIAL". The mark is plain black text, not a pill. Each of the four labels sits on its own pale grey pill-shaped background with black bold text, and the pills sit in a single row inside the bar with small even gaps. The bar hugs its contents rather than stretching across the page; the rest of the top of the viewport is empty white.

On the homepage every pill rests in the pale grey state. On the Information page the "INFORMATION" pill is shown active: filled black with white text, while the other three pills stay pale grey with black text. Hovering any resting pill darkens its background from pale grey to medium grey, and its text colour transitions with it, both over 400 ms with ease shaping and no delay, exactly as recorded in the motion table; moving the pointer away reverses the same change over the same timing. No lift, scale, shadow, underline, or other movement accompanies the hover. Whether hovering the already-active black pill changes it was not recorded, so in the build the active pill simply stays black with white text under the pointer.

Choosing "INFORMATION" on the homepage switches instantly to the Information view, with that pill becoming the black active one. Choosing the "( NA )" mark on the Information view returns instantly to the homepage with all pills resting pale again; this return behaviour is a build decision, not a recorded fact. "INDEX OF WORK", "EMAIL", and "SOCIAL" do nothing when chosen: no view opens, no mail client is invoked, and no external destination is built, because none of those destinations was verified.

## Homepage centre line and bottom mark

The centre of the homepage holds exactly one line of small black capital text, centred horizontally and vertically in the viewport: "INDEPENDENT DESIGNER AND DEVELOPER". There is no name above it, no tagline beneath it, no button, no arrow, and no image. The line is the whole message of the homepage, surrounded by white space on every side.

At the bottom centre of the homepage sits the copyright mark: the text "©2027" in loose blue handwriting, appearing inside quotation marks, small against the white ground. It is decorative text, not a link, and it does not move, blink, or change on hover. No footer accompanies it: no footer links, no postal address, no legal line, and no second row of text were recorded, so none is built.

The homepage does not scroll. Scrolling down by two full screens changed nothing in observation, and rendered capture measured the page at exactly one viewport tall at both captured sizes — 900 px at the desktop size and 844 px at the mobile size. The navigation bar, centre line, and bottom mark are the complete homepage, in that order from top to bottom, and the build keeps them inside one fixed viewport frame.

## Information page

The Information view keeps the same top-left navigation bar, with the "INFORMATION" pill active in black with white text, and below it a single left-aligned column of text on the white ground. The column reads in this exact order: an About section, a Services section, and a Contact section. Each section opens with a small grey capital heading, followed by bold black text. There are no images, dividers, cards, borders, or background panels in the column; white space alone separates the sections.

The first heading reads "ABOUT", followed by three short bold paragraphs, in this exact order and wording:

1. "Nils Arvonen is an Independent Designer and Developer based in the harbour city of Valmere. Creating websites that combine clarity, function and performance."
2. "With a background in visual design, I see each project as more than technical work — it is a way to tell a story and build real connections between brands and people."
3. "Working across different areas to deliver effective and lasting solutions for businesses and individual clients."

The second heading reads "SERVICES", followed by a bold list of seven services, in this exact order, one per line: "Interface Design", "Brand Identity", "Creative Direction", "Web Applications", "Decoupled CMS", "E-commerce", and "Front-end Development". The list carries no descriptions, prices, icons, numbers, or links; it is seven plain bold lines under the grey heading.

The third heading reads "CONTACT", followed by two bold lines, in this exact order: the email address "hello@nilsarvonen.example" and the label "Social profile". Neither line is a working link in the build, because their destinations were not verified; they render as bold text exactly as written. Nothing follows the Contact section: no form, no map, no availability note, and no footer.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling, hovering the visible navigation labels, and looking for non-anchor buttons to choose. On desktop, 14 animations were recorded as started and none as cancelled; on mobile, 6 were recorded as started and none as cancelled. Every recorded animation on both sizes was the same kind of event: a colour transition on a navigation pill, alternating between background colour and text colour in pairs, each running 400 ms with no delay and ease easing, one iteration, fired during the hover pass over the pills. Desktop offered five hover targets — the initials mark plus the four pills — while mobile offered three: the mark plus two pills. No non-anchor button was found to choose at either size, and no intro or enter gate control was found. Snapshots of running animations taken after load, after scrolling, and at the end were empty at both sizes, and sampled pill opacity stayed at full strength with no transform change throughout, so nothing was animating continuously at any point. The page measured exactly one viewport tall at both sizes, confirming the fixed, non-scrolling frame.

The headline findings against the earlier stylesheet-only table are threefold. First, the navigation pill hover is now confirmed live at both sizes with its exact measured values: background colour and text colour each transition over 400 ms, delay 0 ms, ease — so unlike the earlier build, which left the pills unhovered, this build implements the darkening. Second, the counting loader and its 600 ms fade-in never fired during either capture: no opacity transition was recorded, no running animation existed at any snapshot, and the pills sampled at full opacity from the start, so the homepage is built settled and fully visible with no loader sequence. Third, none of the other stylesheet transitions — the 800 ms menu opacity change, the separate 400 ms link colour change, the 400 ms button transition, the 1000 ms placeholder opacity change, the 200 ms text colour change, or the 200 ms fixed-element transform — fired at either size or could be tied to a visible element, so none of them is built as live motion. No keyframe animation of any kind was recorded; there is no endless, looping, or ambient motion on the site.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Navigation pill hover | Pointer enters or leaves a resting pill | The four navigation pills | Background darkens from pale grey to medium grey and text colour transitions with it; 14 transitions started on desktop and 6 on mobile, all of this kind | 400 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on both viewports; built |
| Counting loader | Load | A centred parenthesised number on a white screen | Number counts upward from zero, seen partway through its count, over several seconds before the page appears | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, never recorded in capture; not built, page settled and visible |
| Loader fade-in | Load, once the loader finishes | Navigation bar and centre line | Opacity fades in after the counting loader | 600 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built, content settled |
| Menu opacity | State change | A menu element | Opacity transition | 800 ms | Not recorded | ease | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| Link colour | Hover or state change | A link element, not separately identified | Colour transition | 400 ms | Not recorded | ease | Colour only; one iteration | Measured stylesheet value, not recorded live; not built separately from the pill hover |
| Button transition | Interaction | A button element; no button was found in capture | Unspecified transition | 400 ms | Not recorded | ease | Not recorded | Measured stylesheet value, not recorded live; not built |
| Placeholder opacity | State change | A placeholder element | Opacity transition | 1000 ms | Not recorded | Not recorded | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| Text colour | State change | A text element | Colour transition | 200 ms | Not recorded | Not recorded | Colour only; one iteration | Measured stylesheet value, not recorded live; not built |
| Fixed element transform | State change | A fixed element at the bottom right | Transform transition | 200 ms | Not recorded | ease | Transform only; one iteration | Measured stylesheet value, not recorded live; not built |
| View switch | Choosing "INFORMATION", or the initials mark to return | Homepage and Information views | One view replaces the other, with the Information pill becoming or ceasing to be the black active pill | Not recorded | Not recorded | Not recorded | Not recorded | Observed as a page change, timing not recorded; built as an instant switch |
| Scroll | Scrolling | Homepage | Nothing moves and no further content appears; the page measured exactly one viewport tall at both captured sizes | Not recorded | Not recorded | Not recorded | Not recorded | Observed and measured; built as a single non-scrolling viewport |

No other motion exists in the build: no parallax, carousel, marquee, counter animation, scroll-driven reveal, image zoom, cursor effect, or ambient loop. The kinetic character of the site is a single quiet darkening under the pointer on an otherwise perfectly still white page.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the Information page was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured exactly one viewport tall at both sizes, 900 px on desktop and 844 px on mobile, so the homepage stays a fixed non-scrolling frame at mobile width rather than becoming a long page; the pill hover timing is identical at both sizes, 400 ms with ease and no delay, for both background colour and text colour; and the hover pass found five targets on desktop — the initials mark and all four pills — but only three on mobile, the mark and two pills, which indicates that two of the four pills are not present or not reachable at the mobile width, though which two and the exact small-screen bar arrangement were not directly verified visually.

Build decisions for narrow screens, following that capture evidence: keep the thin-bordered bar at the top left with the "( NA )" mark and only the "INDEX OF WORK" and "INFORMATION" pills inside it, omitting "EMAIL" and "SOCIAL" at mobile width, with the same pale grey resting fill, the same black active state on the Information view, and the same 400 ms ease darkening on hover or touch press. Keep the centre line centred in the viewport, allowing it to wrap onto two centred lines if the width demands it, with the same wording and capitals. Keep the blue handwritten "©2027" mark at the bottom centre. On the Information view, keep the single left-aligned column with the same headings, paragraphs, services, and contact lines in the same order, letting the column use most of the width with comfortable side padding; the Information column may scroll vertically at mobile width if its text exceeds the frame, since its small-screen height was not recorded. Nothing scrolls horizontally at any size, and the homepage itself never scrolls.

## What does not exist

- No index-of-work view, project list, case study, or portfolio gallery; "INDEX OF WORK" renders inert because its destination was never verified.
- No work imagery of any kind: no photographs, thumbnails, illustrations, videos, or placeholder boxes on either view.
- No counting loader and no fade-in; both views render settled and fully visible immediately.
- No menu, button, placeholder, text-colour, or fixed-element transition motion; those stylesheet values stay unbuilt.
- No working email or social destination; "EMAIL", "SOCIAL", the example address, and "Social profile" are inert text.
- No footer, footer links, postal address, or legal line beyond the blue handwritten copyright mark.
- No contact form, newsletter field, search, account, sign-in, shop, checkout, or comment system.
- No banner, chat widget, award badge, or consent prompt on either view.
- No hex colour values, gradients, shadows, or tinted panels; named colours only.
- No serif or monospace type in the visible design, and no type beyond the plain sans and the small handwritten mark.
- No scrolling homepage, scroll animation, parallax, marquee, carousel, or ambient loop.
- No client names, prices, dates, awards, or biography beyond the three About paragraphs written in this prompt.

## Build

Build one self-contained page with two views and no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic plain sans stack throughout, small and bold for the pill labels and Information body text, small capitals for the centre line and the grey section headings, and a loose handwriting style only for the blue bottom mark. Use named colours only — white, black, pale grey, medium grey, grey, and blue — with no hex value anywhere in the build.

Lay out the homepage as one fixed viewport-tall, non-scrolling white frame in exact order: the thin-bordered rectangular navigation bar at the top left holding "( NA )", "INDEX OF WORK", "INFORMATION", "EMAIL", and "SOCIAL", the four labels on pale grey pills with black bold text; the single centred line "INDEPENDENT DESIGNER AND DEVELOPER" in small black capitals at the exact centre; and the blue handwritten "©2027" inside quotation marks at the bottom centre. Hovering a resting pill darkens its background to medium grey with its text colour transitioning alongside, both over 400 ms with ease and no delay, reversing over the same timing when the pointer leaves; no other hover effect exists. Choosing "INFORMATION" switches instantly to the Information view; "INDEX OF WORK", "EMAIL", and "SOCIAL" do nothing.

Lay out the Information view with the same navigation bar at the top left, the "INFORMATION" pill filled black with white text and the other pills resting pale, above a single left-aligned column: the grey heading "ABOUT" with the three bold paragraphs exactly as written in this prompt, beginning "Nils Arvonen is an Independent Designer and Developer based in the harbour city of Valmere."; the grey heading "SERVICES" with the seven bold lines "Interface Design", "Brand Identity", "Creative Direction", "Web Applications", "Decoupled CMS", "E-commerce", and "Front-end Development" in that order; and the grey heading "CONTACT" with the bold lines "hello@nilsarvonen.example" and "Social profile", both inert. Choosing the "( NA )" mark returns instantly to the homepage. At mobile widths keep the fixed homepage frame and every timing, show only the mark, "INDEX OF WORK", and "INFORMATION" in the bar, allow the centre line to wrap centred, keep the blue mark at the bottom centre, and let the Information column use most of the width, scrolling vertically only if its text requires it. Under reduced motion, apply the pill darkening instantly with no timed transition.

## Verify

- The homepage fits exactly one viewport height at 1440 by 900 and at 390 by 844, does not scroll, and shows only the navigation bar, the centre line, and the blue bottom mark.
- The navigation bar sits at the top left inside a thin border and reads "( NA )", "INDEX OF WORK", "INFORMATION", "EMAIL", "SOCIAL" in that order on desktop, with the four labels on pale grey pills.
- Hovering a resting pill darkens it from pale grey to medium grey over 400 ms with ease, text colour transitioning with it, and leaving reverses the change over the same timing; nothing lifts, scales, or casts a shadow.
- The centre line reads exactly "INDEPENDENT DESIGNER AND DEVELOPER" in small black capitals at the centre of the viewport, with no other text or image around it.
- The bottom centre shows "©2027" in small blue handwriting inside quotation marks, and no footer appears anywhere.
- Choosing "INFORMATION" switches instantly to the Information view with that pill black and its text white; choosing "( NA )" returns instantly to the homepage; "INDEX OF WORK", "EMAIL", and "SOCIAL" do nothing.
- The Information column shows "ABOUT" with the three exact bold paragraphs, "SERVICES" with the seven exact bold service lines in order, and "CONTACT" with "hello@nilsarvonen.example" and "Social profile", all left-aligned under small grey capital headings.
- No loader, fade-in, banner, consent prompt, image, placeholder box, working external link, or extra section appears on either view, and the page is fully visible immediately on load.
- At mobile width the bar shows only the mark, "INDEX OF WORK", and "INFORMATION", the homepage still fits one viewport without scrolling, and the pill timing remains 400 ms ease.
- No hex colour value appears anywhere in the build, and under reduced motion the pill darkening is instant while everything else remains still.
