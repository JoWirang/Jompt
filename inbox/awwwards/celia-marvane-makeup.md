---
title: Celia Marvane Makeup
sourceUrl: https://www.serenacongiu.com/
siteType: Fashion & Beauty
author: tole
tags: makeup-portfolio, editorial-images, fixed-navigation, serif-type, minimal-white
---

# Celia Marvane Makeup

## Role

You are a front-end developer building the portfolio website of Celia Marvane, a fictional fashion makeup artist. The build has two views: a homepage that is one long centred column of thirty-six fashion-editorial project images on a plain white ground, and an Information view carrying a short biography, a Clients list, and three contact lines. Both views share the same furniture: a single navigation row fixed at the vertical middle of the screen — "[•] Home", "[ ] Information", "[ ] Projects", "[ ] Archive", with the dot marking the current view — and a footer fixed at the bottom of the viewport, the wordmark at the bottom left and the copyright line at the bottom right. The homepage has no headline, no introduction, and no captions; the images are the whole page. Every photograph is a labelled placeholder box; no real media is loaded.

## Goal

The site should feel like a quiet white gallery wall that happens to have a navigation row pinned across its middle. Everything is small old-style serif type in black on white, with light grey reserved for secondary text, and the only colour on the page arrives inside the editorial imagery itself — colour dresses, black-and-white portraits, one green printed word. There is no banner, no menu button, no search, and no decoration beyond the bracketed navigation labels and their small current-page dot. Motion is almost entirely absent from the build: the one measured transition belongs to a cursor element whose appearance was never recorded, and the observed load fade-ins carry no recorded timing, so every element rests settled in its final visible state.

## Rules

- Use only the fictional name, biography, client names, place, and copy written in this prompt. Invent no further clients, credits, awards, exhibitions, prices, or contact details.
- No hex colour values appear anywhere in the build. No distinct measured colour value was confidently recorded, so white, black, light grey, pale grey, and the colours inside the placeholder imagery are all described in words and set as named colour words or neutral mixes, never as new hex values.
- Motion must follow the motion table. The single rendered timing belongs to an unidentified cursor element and is listed but not built; where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only two controls switch views: "Home" and "Information" in the fixed middle navigation row. "Projects" and "Archive" are static, inert labels, because their destinations were not recorded, and no pages are built for them.
- The thirty-six homepage images are inert labelled placeholders. Their order within the column was not recorded, the final image and any end marker were not confirmed, and no click destination was recorded for them, so they carry no captions, credits, arrows, or links.
- The Information heading keeps its slightly ungrammatical plural exactly as written in this prompt. Do not correct it.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: editorial photograph — model in a scarlet dress against a white studio wall".
- Respect reduced-motion preferences: because no animation is built, the settled state is already the reduced-motion state, and nothing changes.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No measured hex values are used, because none were confidently measured; the palette is described in words only. The page ground is plain white throughout both views. All primary text — navigation, biography, client names, contact lines, and the footer — is black. Secondary text is a small light grey. The image placeholders rest on pale grey faces with their labels in quiet grey, standing in for imagery that mixes colour and black-and-white: colour dresses, black-and-white portraits, and one green printed word inside a single frame. A thin bright-green vertical line was once seen at the right edge of a hovered image, but whether it was a hover indicator could not be verified, so it is not built and no green accent appears in the interface itself. No other interface colour exists.

Typography by character only, never by name. Everything is set in one small old-style serif with gentle bracketed serifs and an even, bookish rhythm: the navigation row, the Information heading, the biography, the Clients list, the contact lines, and the footer wordmark "CELIA MARVANE" are all the same small serif, the wordmark simply capitalised. No sans-serif, no display face, no monospace, and no large headline type was observed anywhere. Hierarchy comes from position and whitespace alone, not from size or weight.

## Fixed middle navigation

Across both views, fixed at the vertical middle of the screen while the content scrolls beneath it, sits a single row of four items in this exact order: "Home", "Information", "Projects", "Archive", each preceded by a bracket pair — "[•] Home" when the homepage is showing, "[•] Information" on the Information view, and "[ ]" before the other three labels. The dot inside the brackets is the only current-page marker; there is no underline, colour change, or weight change. Hovering the navigation labels was observed twice with no clear change, so no hover state is built. Choosing "Home" shows the homepage and choosing "Information" shows the Information view; "Projects" and "Archive" do nothing, because their destinations were not recorded. There is no logo in the navigation, no menu button, and no search field.

## Homepage image column

The homepage is a single centred column of thirty-six fashion-editorial project images scrolling between the fixed middle navigation and the fixed footer, with generous white space around the column and no headline, introduction, caption, or credit anywhere. The recorded motifs are colour dresses, black-and-white portraits, a green printed word, and one frame lettered like a menswear editorial title; the order of the images within the column was not recorded, so the sequence below is a build assignment in that recorded motif mix, and the final image and any end marker were not confirmed, so the column simply ends after the thirty-sixth frame with no closing line. One item in the column was found in capture to contain a moving-image element rather than a still photograph; its content and playback behaviour were not recorded, so it is built as a labelled placeholder like the rest, with no playback. The thirty-six placeholder faces, in build order:

1. "Placeholder: editorial photograph — model in a scarlet dress against a white studio wall".
2. "Placeholder: black-and-white portrait — close crop, bare shoulders, gaze past camera".
3. "Placeholder: editorial photograph — model in a pale tailored suit, seated".
4. "Placeholder: editorial photograph — green printed word across a white garment".
5. "Placeholder: black-and-white portrait — profile view, hair pulled back".
6. "Placeholder: editorial photograph — model in a cobalt gown on a bare set".
7. "Placeholder: editorial photograph — two models in contrasting monochrome looks".
8. "Placeholder: black-and-white portrait — hands framing the face".
9. "Placeholder: editorial photograph — model in a mustard coat, full length".
10. "Placeholder: editorial photograph — beauty close-up, glossy skin, neutral backdrop".
11. "Placeholder: black-and-white portrait — model laughing, eyes closed".
12. "Placeholder: editorial photograph — model in a rose-pink dress with a long train".
13. "Placeholder: editorial photograph — menswear frame lettered with a studio title".
14. "Placeholder: black-and-white portrait — sharp jawline, dark backdrop".
15. "Placeholder: editorial photograph — model in an emerald evening dress".
16. "Placeholder: editorial photograph — beauty close-up, red lip, white ground".
17. "Placeholder: black-and-white portrait — model in profile wearing a veil".
18. "Placeholder: editorial photograph — model in a cream knit ensemble".
19. "Placeholder: editorial photograph — group shot, three models in pastel tailoring".
20. "Placeholder: black-and-white portrait — wet-look hair, direct gaze".
21. "Placeholder: editorial photograph — model in a violet dress against a grey wall".
22. "Placeholder: editorial photograph — beauty close-up, freckles, natural light".
23. "Placeholder: black-and-white portrait — older model, silver hair, smiling".
24. "Placeholder: editorial photograph — model in a tangerine suit, standing".
25. "Placeholder: editorial photograph — moving-image frame, model turning toward camera".
26. "Placeholder: black-and-white portrait — chin resting on folded hands".
27. "Placeholder: editorial photograph — model in a sky-blue dress, arms raised".
28. "Placeholder: editorial photograph — beauty close-up, metallic eye makeup".
29. "Placeholder: black-and-white portrait — model looking down, lashes in shadow".
30. "Placeholder: editorial photograph — model in a burgundy velvet gown".
31. "Placeholder: editorial photograph — two models back to back in black and white outfits".
32. "Placeholder: black-and-white portrait — close crop of lips and chin".
33. "Placeholder: editorial photograph — model in a lemon-yellow dress on a white set".
34. "Placeholder: editorial photograph — beauty close-up, dewy skin, soft pink backdrop".
35. "Placeholder: black-and-white portrait — model in a dark turtleneck, half in shadow".
36. "Placeholder: editorial photograph — model in a white dress, final frame of the column".

On load the images were observed fading in from pale-grey placeholders over a second or two, but no timing was recorded, so the placeholders are built in their final visible state. Hovering images was observed twice with no clear change, apart from the unverified bright-green line that is not built, so no hover state exists. Choosing an image does nothing in the build: no destination was recorded, and capture clicks on image items left the page address unchanged.

## Fixed footer

Fixed at the bottom of the viewport on both views, in the same small old-style serif, sit two lines: "CELIA MARVANE" at the bottom left and "©2026 Celia Marvane, All Rights Reserved" at the bottom right. Both are static text; neither is a link. Nothing else shares the footer — no social row, no address, no newsletter field, and no second footer beneath it.

## Information view — heading and biography

Choosing "Information" replaces the image column with a plain text page on the same white ground, keeping the fixed middle navigation with its dot moved to "[•] Information" and the same fixed footer. The view opens with the heading exactly as written, ungrammatical plural included: "Celia Marvane informations". Beneath it, two biography paragraphs in the small black serif, exactly:

"Celia Marvane was born in Valmere in 1992 with a great sensitivity to colour and image that she discovers during her childhood and develops during her studies. She attends the training course for theatre makeup artists at the Halloran Academy, refining and implementing her aesthetic techniques."

"Celia demonstrates her huge background, passion and experience on set, becoming an integral part of the northern creative scene since the age of 20, with also several experiences abroad."

On load this text was observed fading in line by line, staggered and slow over several seconds, with the last client name still pale grey seconds after load; no timing was recorded, so the text is built in its final visible state.

## Information view — Clients

Beneath the biography stands the heading "Clients" and a plain list of fourteen names in this exact order, one per line in the small serif, with no logos, links, or descriptions: "Violet Quarterly", "Mina Mina", "Prado Studio", "The Attic Atelier", "Adison Sport", "Nika Athletics", "Etna Studio", "Valeris", "MGS Studio", "10 Quarterly", "Voga North", "D la Gazette", "U la Gazette", "AZURINA". The list is static text; none of the names leads anywhere in the build.

## Information view — contact lines

Beneath the Clients list, three contact lines in the small serif, in this exact order: "info@celia-marvane.example", "Instagram", and "Valmere, [VL]". The address is plain inert text on an example domain, not a working link. "Instagram" is an inert label, because its destination was not recorded. The place line is static text. There is no contact form, no telephone number, and no map.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, hovering at each scroll step and clicking the non-anchor image buttons; no consent control was clicked on either viewport, and no gate control was found. On desktop exactly one animation was recorded as started and none as cancelled; on mobile none was recorded as started or cancelled. The page measured 900 px tall on desktop and 844 px tall on mobile — in both cases exactly the viewport height — so window scrolling did not traverse the long image column during capture, and motion deeper in the column, if any exists, was not reached. No running animation was found in any snapshot on either viewport. The headline findings against the earlier stylesheet-and-observation table are threefold. First, the one measured stylesheet value is now confirmed live: on desktop a fixed cursor element transitioned its opacity over exactly 100 ms with ease and no delay, and sampling caught its opacity travelling from fully opaque down to almost fully transparent; it never ran on mobile, and because the element's appearance was never recorded, it is listed but not built, exactly as the earlier table held. Second, the observed load fade-ins — homepage images rising from pale-grey placeholders, and the Information text arriving line by line — were not recorded running in this capture and still carry no measured duration, delay, easing, or stagger, so both views stay built in their final visible state. Third, capture found one homepage item containing a moving-image element, which the earlier table did not list at all; its content and playback were not recorded, so no playback is built. Clicks on image items during capture left the page address unchanged, and hovering the navigation and images produced no recorded transition on either viewport.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cursor opacity | Pointer movement during capture; exact trigger not isolated | A fixed cursor element, desktop only | Opacity transitions from opaque toward transparent; sampling caught it travelling from fully opaque to almost fully transparent, recorded once | 100 ms | 0 ms | ease | Opacity only; one iteration, filling backwards | Measured in rendered capture on desktop, matching the measured stylesheet value; appearance not recorded, not built |
| Homepage image load fade-in | Load and reload | The thirty-six homepage images | Images fade in from pale-grey placeholders over a second or two, as observed earlier; not recorded running in this capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, images shown settled |
| Information text staggered fade-in | Load | Information view text lines | Text fades in line by line, staggered and slow over several seconds, the last client name still pale grey seconds after load, as observed earlier; the Information view was not part of this capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, text shown settled |
| Navigation hover | Hover | The four fixed navigation labels | No clear change observed on two hovers, and no transition recorded during the capture hover pass on either viewport | Not recorded | Not recorded | Not recorded | Not recorded | Observed; no hover state built |
| Image hover | Hover | A homepage image | No clear change observed on two hovers, apart from a thin bright-green vertical line once seen at a hovered image's right edge whose meaning could not be verified; no transition recorded in capture | Not recorded | Not recorded | Not recorded | Not recorded | Unverified; not built |
| Image click | Click | A homepage image item | Capture clicked image items on both viewports and the page address was unchanged afterwards; any in-page effect was not recorded | Not recorded | Not recorded | Not recorded | Not recorded | Clicked in capture, effect not identified; images stay inert |
| Moving-image item | Not recorded | One homepage column item | The item contains a moving-image element rather than a still photograph; its content, autoplay, and playback behaviour were not recorded | Not recorded | Not recorded | Not recorded | Not recorded | Found in capture; built as a labelled placeholder with no playback |
| Navigation current-page dot | View change | The bracket pair before the current label | The dot sits inside the brackets of the current view's label and moves when the view changes; no transition was recorded | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built statically per view |
| View change | Click | Homepage to Information view and back | No transition timing was recorded for switching views | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded; views simply replace each other |

No other motion exists in the build: no parallax, carousel, marquee, counter, custom cursor, or scroll-driven effect. The kinetic character is stillness — a white column of editorial frames scrolling beneath a pinned row of bracketed words.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured exactly the viewport height at both sizes — 900 px on desktop, 844 px on mobile — so the column's scrolling happens inside the page rather than by growing the document, and capture scrolling did not traverse it; the navigation row stayed fixed at the vertical middle at both sizes, its four labels compressed into a single row across the narrow width rather than wrapping or collapsing into a menu; the image items stayed centred in one column at mobile width; the single cursor-opacity transition ran on desktop only and never on mobile; and no other animation was recorded at either size. Build decisions for narrow screens: keep the four bracketed navigation labels on one line at mid-screen in the same small serif, tightening the gaps rather than shrinking the type or adding a menu button; keep the image column centred and single, narrower with the same white margins; keep the footer wordmark bottom-left and the copyright line bottom-right on one line each; and on the Information view keep the heading, biography, Clients list, and contact lines in the same order in a slightly wider text measure. Nothing scrolls horizontally at any width.

## What does not exist

- No headline, introduction, caption, credit, or closing line on the homepage; the thirty-six images are the whole page.
- No confirmed final image or end marker; the column ends after the thirty-sixth frame without ceremony.
- No "Projects" or "Archive" pages, and no destinations behind those labels.
- No destination behind "Instagram" and no working contact link; the address is inert text on an example domain.
- No custom cursor, despite its measured opacity transition; its appearance was never recorded and the native pointer remains.
- No bright-green hover line on images; its meaning could not be verified.
- No load fade-in on either view; images and text are shown settled.
- No moving-image playback, despite one column item containing a moving-image element.
- No hover state on the navigation labels or the images, and no click destination on the images.
- No menu button, search, form, shop, prices, or newsletter field anywhere.
- No page transition between the homepage and the Information view.
- No real photography, logo artwork, or client logos; every image is a labelled placeholder box and every client is plain text.
- No working external links anywhere.
- No banner, popup, badge, chat widget, or consent prompt.
- No sans-serif, display, or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic small old-style serif stack for every word on the page, white and black and light grey described in words only, and no hex values at all. Lay out both views with the same furniture: the navigation row fixed at the vertical middle of the screen — "[•] Home", "[ ] Information", "[ ] Projects", "[ ] Archive" on the homepage, the dot moving to "[•] Information" on the Information view — with only "Home" and "Information" switching views and the other two labels inert; and the footer fixed at the bottom, "CELIA MARVANE" at the bottom left and "©2026 Celia Marvane, All Rights Reserved" at the bottom right, both static text. The homepage is the single centred column of the thirty-six labelled editorial placeholder faces in the build order given, scrolling between the fixed navigation and footer, with no headline, captions, hover states, click destinations, green line, custom cursor, or load fade-in, and the moving-image item resting as its labelled placeholder. The Information view shows the heading "Celia Marvane informations", the two biography paragraphs exactly as written, the "Clients" heading with the fourteen fictional names in order as plain text, and the contact lines "info@celia-marvane.example", "Instagram", and "Valmere, [VL]", all inert, with no staggered fade-in. Switching views replaces one with the other with no transition. Under reduced motion nothing changes, because no animation is built and everything already rests settled.

## Verify

- The homepage opens on plain white with no headline: the bracketed navigation row pinned at mid-screen with the dot on "[•] Home", the centred column of thirty-six labelled editorial placeholders scrolling beneath it, and "CELIA MARVANE" bottom-left with the copyright line bottom-right, both fixed.
- Scrolling moves only the image column; the navigation row and footer never move, and the column ends after the thirty-sixth frame with no closing line.
- Hovering the navigation labels and the images changes nothing, choosing an image does nothing, and no green line, custom cursor, or fade-in appears anywhere.
- Choosing "Information" shows the heading "Celia Marvane informations", the two biography paragraphs exactly as written, the fourteen client names in order, and the three contact lines, with the dot now on "[•] Information"; choosing "Home" returns to the image column, with no transition either way.
- "Projects", "Archive", "Instagram", the contact address, and the client names do nothing when chosen; no form, shop, search, or menu appears anywhere.
- No hex colour values, real photography, client logos, or working external links appear in the build; the only colours are white, black, and greys described in words, plus the colours named inside placeholder labels.
- At 390 px wide the four navigation labels stay on one line at mid-screen, the image column stays centred and single, the footer lines stay in their corners, and nothing scrolls horizontally.
