---
title: Canopyline Artists
sourceUrl: https://www.roofbooking.com/
siteType: Agency
author: tole
tags: booking-agency, artist-roster, giant-typography, hover-invert, custom-cursor
---

# Canopyline Artists

## Role

You are a front-end developer building a one-page website for Canopyline, a fictional international booking agency for electronic-music artists. The page is a single long scroll with almost no conventional interface: a brief starter splash carrying only a logo placeholder, a large soft custom cursor that follows the pointer, a header carrying only a small logo placeholder, a hero dominated by a huge glowing lime-yellow circular gradient behind giant black lettering spelling the agency name, one short introductory line, an alphabetical artist roster of twenty-six entries set in very large thin black type with each name repeated thirteen times across its row, and a solid black footer holding a request link, three social links, a legal-information block with blank registration values, and a small studio credit. Every name, artist, place, label, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no navigation menu, no search, no booking form, no artist biography pages, no audio player, no event calendar, no news section, and no banner of any kind.

## Goal

One self-contained page that feels like a poster that happens to scroll: a white ground, black ink, one pale lime-yellow glow, and typography so large it becomes the artwork. The hero name fills the viewport width and most of its height; the roster rows repeat each artist name like a marquee frozen mid-scroll, separated by hairlines; hovering a row inverts it to black with white text while a portrait placeholder appears and follows the pointer inside the row; a grey disc cursor with a white centre dot trails the pointer and shrinks away over links. The footer is a deep black block with generous empty space, small white text, and nothing decorative. Motion timings in this specification come first from rendered capture at desktop and mobile sizes, then from measured stylesheet values, then from script literals; anything not observed or measured is marked not recorded and must change state plainly or stay still. All logos and portraits are labelled placeholder panels. Nothing external is loaded, no audio plays, and no real agency, artist, platform, studio, or place is referenced anywhere.

## Rules

- Use only the fictional agency name, artist names, place, labels, and copy written in this prompt. Never substitute a real booking agency, a real artist, a real music platform, or a real studio.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including gradients, shadows, borders, placeholder fills, hover states, or inline styles. Any additional tone must be mixed from those six colours at partial opacity or described in words only.
- Motion must follow the motion table exactly. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing. In particular, never invent a duration for the artist portrait appearing, for the portrait following the pointer, for the roster names shifting on scroll, or for the hero spheres drifting; those mechanisms are real but carry no measured site duration.
- Respect reduced-motion preferences: when reduced motion is requested, skip the starter splash entirely so the page is simply present, hide the custom cursor and restore the ordinary pointer, disable smooth scrolling, stop the roster names and hero spheres from moving, and remove every transition in the motion table while keeping all content readable and every link usable.
- All links point to in-page anchors or to addresses ending in .example. Artist profile links, the request link, the social links, and the studio credit all point to .example addresses. One roster entry, named in the roster section, is deliberately not a link at all.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: artist portrait, Alder Nove".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page: no contact form, no request form, no search field, and no email input. The request action is a plain link to a .example address.
- The legal-information block in the footer keeps its registration values blank, exactly as specified; do not invent registration numbers, tax numbers, addresses, or a company suffix.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: primary text, the giant hero lettering, roster names at rest, the inverted roster-row background, and the footer ground.
- White #fff: the page ground, roster text on inverted rows, footer text, the cursor centre dot, and placeholder label text on dark panels.
- Dark grey #333: one of the blurred hero spheres, deepening the edge of the glow, and a quiet tone for placeholder panels.
- Mid grey #9e9e9e: another blurred hero sphere, the custom cursor disc at partial opacity, and hairline-adjacent neutral fills.
- Lime-yellow #def722: the brightest hero sphere and the core of the glowing circle.
- Lime #c0f424: the second saturated hero sphere, blending the glow from yellow toward green.

The hero glow is built only from black, dark grey, mid grey, lime-yellow, and lime, blurred heavily over white so the five discs merge into one soft luminous circle; do not introduce any further tint. Shadows, where used at all, are soft and neutral, mixed from black at low opacity. Corners are fully round on the hero spheres and on both parts of the custom cursor; roster rows, placeholder panels, and the footer are square-cornered. Borders are thin hairlines in black at partial opacity.

Typography by character only, never by name. One light, neutral, grotesque sans-serif carries the whole page, in a regular weight for small text and a bold weight only where the studio credit asks for it. The hero agency name is set enormous — about 17.4 percent of the viewport width on desktop and about 25.6 percent on mobile — with a line height slightly tighter than the type size and noticeably tightened letter spacing, so the two words stack and fill the hero. Roster names are very large and thin, about 2.22 percent of the viewport width on desktop and about 6.4 percent on mobile. The roster heading uses the same size as the roster names. The introductory line, footer links, legal block, and studio credit are small text, roughly 1.11 percent of the viewport width on desktop and 3.73 percent on mobile, with a still smaller subtitle size available at about 0.83 percent desktop and 3.2 percent mobile. Nothing is set in a serif, monospace, or display face anywhere. Headings do not shout in uppercase except the legal block heading, which is capitalised as written in the footer section.

## Starter splash

On first load, a full-screen white splash overlays the page carrying only the agency logo placeholder, centred. It asks for no click and holds no button. Shortly after the page loads it fades out over 210 ms with an ease-in-out curve — confirmed in rendered capture at the mobile size — and is then removed from the page entirely, with removal following about 300 ms after the fade begins. The splash is an introduction, not a gate: it must never block the page if scripting fails, so without scripting the page content shows directly and the splash stays hidden. Under reduced motion the splash never appears at all. Do not add a percentage counter, progress bar, tagline, or any text beyond the logo placeholder label.

## Custom cursor

A fixed custom cursor follows the pointer across the whole page: a large soft grey disc, about 5 percent of the viewport width on desktop and about 13 percent on mobile, fully round, at partial opacity, with a small white dot at its centre. It starts invisible and fades in as it begins following the first pointer movement, trailing the pointer with a smooth lag: each move retargets it over 890 ms with a strong ease-out character, so it glides after the pointer rather than snapping to it. When the pointer hovers any link — the header logo link or any roster artist link — the grey disc shrinks to nothing and fades out over 340 ms with a strong ease-in character, leaving the white centre dot; when the pointer leaves the link, the disc grows and fades back over 340 ms with a strong ease-out character. Over the black footer the cursor switches to a light theme instantly, with no transition, so the disc and dot stay visible against the dark ground. The ordinary system pointer remains usable beneath it, and the cursor never intercepts clicks. On touch devices with no pointer movement it simply never appears. Under reduced motion, hide the custom cursor entirely and use the ordinary pointer alone.

## Header

A top bar carries only the agency branding: a small logo placeholder linked back to the top of the page, sitting at the left with generous space around it. There is no navigation menu, no search field, no language switcher, and no call-to-action button in the header at either captured size. The branding fades out over 210 ms with an ease-in-out curve once scrolling passes about three percent of the page, and fades back in over the same 210 ms when the visitor scrolls back above that point; this fade was confirmed in rendered capture at both desktop and mobile sizes. The header itself does not pin a background bar over the content — only the logo placeholder appears and disappears. Keep the logo placeholder modest against the giant hero lettering below it.

## Hero

The hero occupies at least 89 percent of the viewport height. Behind everything sits the glow: five large, fully round, heavily blurred discs — dark grey, black, lime-yellow, mid grey, and lime — overlapping so they merge into one luminous lime-yellow circle centred in the hero, its edge dissolving into the white ground. As the pointer moves across the hero, the four outer discs drift outward or inward in proportion to the pointer's distance from the centre, by up to about half the viewport width and height; this drift is driven by pointer position, not by time, so it carries no duration and must never be given an invented one. Over the glow, the agency name "Canopyline" is set as a single giant heading in black, tight enough that the lettering fills the viewport width and reaches close to the bottom of the first screen; let it wrap or stack naturally at the measured sizes rather than shrinking it to fit politely. Below or beside the lettering sits one short introductory line in small black text: "International booking agency based in Northhaven." An empty intro paragraph element precedes the heading in the structure and carries no text; keep that breathing space and add no further hero copy — no subheading, no button, no scroll indicator, no statistics, and no portrait. At the mobile size the lettering grows relative to the width, the glow still centres behind it, and the introductory line stays small beneath.

## Artist roster

The roster section opens with the heading "Artists A–Z", right-aligned, set at the same very large thin size as the artist names, with a generous margin beneath it — about 8 percent of the viewport width on mobile and about 3 percent on desktop. Below it, twenty-six artist entries stack as full-width rows separated by thin hairlines. Each row is a link wrapping a heading in which the artist's name is repeated thirteen times in a single line of spans, so the name runs across and beyond the row width like a frozen marquee; the row clips the overflow. As the page scrolls, the repeated name spans shift horizontally in proportion to overall scroll progress, sliding sideways as the visitor moves down the roster; this shift is scroll-driven with a strong ease-out character and no measured duration, so do not invent one, and under reduced motion the names rest at their starting position. Each row also holds one portrait placeholder panel, hidden at rest. On hover, the row inverts instantly to a black background with white text — the colour swap itself has no transition — and the portrait placeholder appears, scaling up from slightly smaller as it fades in, then follows the pointer's position inside the row while the hover lasts; on mouse leave it fades and shrinks back to hidden. The portrait's appear, disappear, and follow movements carry no measured site duration and are marked not recorded in the motion table: implement them as plain state changes or gentle pointer tracking without claiming or inventing a timing. The twenty-six fictional artists, in order, are: Alder Nove; Brisa Vale; C.a.l.a; Cedra Loom; Delta Memory (live/dj); Elio Sarr; Fenn Marlowe; Gia Orsen; Halo Meridian; Iris Hollow; Joren Ku; Lumen Hart; Marlo Venn; Mira Solen; Nils Kade; Noa Fenn; Oren Mal; Ondine Rey; Pella Rune; Quinn Arlo; Rosa Miel; Selin Aro; Sorin Hale; The Quince Club; Velvet Cartographers; and Zeno Lark. Twenty-five of the rows link out to fictional profile addresses ending in .example, one per artist, for example alder-nove.example. One entry — Pella Rune — is deliberately not a link: render that row as a plain heading with the same repeated name and portrait placeholder, still inverting on hover, but with no anchor, no pointer cursor change, and no disabled or "coming soon" substitute. No row carries genre tags, locations, dates, biography text, or social icons; the repeated name and the hidden portrait are the entire content of each row. At the mobile size the names grow relative to the width, rows stay full-width and stacked, and portraits, having no hover on touch, simply stay hidden without harming readability.

## Footer

A solid black footer closes the page, with very generous padding: about 13 percent of the viewport width at the top, 8 percent at the sides, and 5 percent at the bottom on desktop; about 34 percent top, 8 percent sides, and 21 percent bottom on mobile. All footer text is small and white. First comes a prominent request link reading "Send a request", pointing to a .example address. Then three social links in a row or short stack, labelled "Photo feed", "Events listing", and "Social page", each pointing to a .example address. Then a legal-information block headed "LEGAL NOTICE" naming the fictional agency and its fictional city — "Canopyline, Northhaven" — followed by five labelled lines whose values are deliberately blank: "Registration entry:", "Register court:", "Sales tax ID:", "Tax no.", and "VAT:", each label present with nothing after it. Do not fill in numbers, an address, or any further legal text. Last comes a small studio credit link reading "Northlight Studio", with "Northlight" set in bold followed by "Studio" in regular weight, pointing to a .example address. The footer holds no large agency name, no email address, no newsletter field, no back-to-top button, and no copyright line beyond what is specified here. The custom cursor switches to its light theme over this black ground, as described in the cursor section.

## Scrollbar and smooth scrolling

Page scrolling is smooth, with a gentle inertial character, when the visitor has not requested reduced motion; under reduced motion, scrolling is ordinary and direct. While scrolling on desktop, a slim custom scrollbar thumb appears at the right edge: its opacity transitions over 300 ms with an ease curve, confirmed repeatedly in rendered capture at the desktop size, fading in as scrolling happens and back out afterwards. No equivalent thumb transition was recorded at the mobile size, so do not claim one there. There is no scroll progress bar, percentage readout, section indicator, or back-to-top control accompanying the thumb. The header logo fade and the roster name shift both key off the same scroll progress, as described in their sections.

## §8A Motion Table

Rendered capture at 1440 by 900 recorded 25 started animations and transitions; at 390 by 844 it recorded 2. The dominant rendered events at the desktop size were the custom scrollbar thumb's opacity transition, repeated as scrolling started and stopped, plus a single header-logo fade. The mobile capture recorded the starter splash fade and the header-logo fade, both at 210 ms ease-in-out. Script-literal and measured-stylesheet values below fill in the pointer-driven mechanisms rendered capture does not surface as discrete events, such as the cursor trail and its shrink over links. Several real mechanisms — the portrait reveal, the portrait following the pointer, the roster names shifting on scroll, and the hero discs drifting — carry no measured site duration and are honestly marked not recorded.

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Load | Starter splash | Splash fades out, then is removed | 210 ms | removal about 300 ms after the fade begins | ease-in-out | Confirmed in rendered capture at the mobile size; skipped under reduced motion | Rendered |
| Pointer move | Custom cursor | Grey disc and white dot trail the pointer and fade in on first move | 890 ms per retarget | 0 ms | power4.out character | Starts invisible; never intercepts clicks | Script literal |
| Hover on a link | Cursor disc | Disc shrinks to nothing and fades out, leaving the centre dot | 340 ms | 0 ms | power4.in character | Applies to the header logo link and every roster artist link | Script literal |
| Mouse leave from a link | Cursor disc | Disc grows back and fades in | 340 ms | 0 ms | power4.out character | Returns to the resting disc and dot | Script literal |
| Enter or leave footer | Custom cursor | Switches to light theme over the black footer, and back | instant | 0 ms | not recorded | A class swap with no transition | Script literal |
| Scroll past about 3 percent | Header logo | Logo fades out; fades back in above the threshold | 210 ms | 0 ms | ease-in-out | Confirmed in rendered capture at both sizes | Rendered |
| Hover | Roster row | Row inverts to black background with white text | instant | 0 ms | not recorded | A plain colour swap with no transition | Observed |
| Hover | Artist portrait placeholder | Portrait fades in and scales up from slightly smaller | not recorded | not recorded | not recorded | No measured site duration exists; invent none | Not recorded |
| Pointer move inside a hovered row | Artist portrait placeholder | Portrait follows the pointer position inside the row | not recorded | not recorded | gentle ease-out character | Pointer-driven, not time-driven | Not recorded |
| Mouse leave | Artist portrait placeholder | Portrait fades out and shrinks back to hidden | not recorded | not recorded | not recorded | No measured site duration exists; invent none | Not recorded |
| Scroll | Repeated roster name spans | Names shift horizontally in proportion to scroll progress | not recorded | not recorded | power4.out character | Scroll-driven; thirteen spans per row; rests still under reduced motion | Not recorded |
| Pointer move over hero | Four outer hero discs | Discs drift outward or inward with pointer distance from centre | not recorded | not recorded | not recorded | Progress-driven by pointer position, up to about half the viewport width and height | Not recorded |
| Scroll, desktop | Custom scrollbar thumb | Thumb opacity fades in while scrolling and out afterwards | 300 ms | 0 ms | ease | The most frequent rendered event at the desktop size; not recorded at mobile | Rendered |
| Load | Marquee keyframe | Do not build; an unused keyframe definition exists in the source styles | not recorded | not recorded | not recorded | The roster repetition is a scroll effect, not this keyframe | Does not exist |

Inspection-only values that must not be built: the unused marquee keyframe named in the table, generic framework transition and colour utilities that no element on this page uses, and any library-default tween duration — the portrait, name-shift, and disc-drift mechanisms run without an explicit site duration, and a library default is not a site value, so none of those rows may borrow one.

## Responsive

Two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. A measured breakpoint at 768 px governs the small layout, with larger framework breakpoints above it that do not change this page's structure; claim nothing about intermediate sizes beyond fluid scaling between the two captured sizes, since nearly every size on the page is proportional to viewport width. At the desktop size, the hero lettering sits at about 17.4 percent of the viewport width with tightened spacing, the cursor disc at about 5 percent, roster names and the roster heading at about 2.22 percent, small text at about 1.11 percent, the roster heading margin at about 3 percent, and footer padding at about 13, 8, and 5 percent. At the mobile size, the hero lettering grows to about 25.6 percent of the width and stacks taller, the cursor disc grows to about 13 percent, roster names and heading grow to about 6.4 percent so fewer repetitions fit across a row, small text grows to about 3.73 percent, the roster heading margin grows to about 8 percent, and footer padding becomes about 34, 8, and 21 percent, giving the black block a long empty approach. The splash fade, header logo fade, roster inversion, and footer structure run at both sizes with the same timings; the scrollbar thumb transition was recorded only on desktop, and hover-only behaviours — portrait reveal, portrait following, cursor shrink — simply do not occur without a pointer. No tablet layout was verified.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No navigation menu, search field, language switcher, theme toggle, or header call-to-action.
- No form of any kind: no contact form, request form, newsletter field, or email input.
- No artist biography pages, genre tags, event listings, tour dates, audio players, or embedded media.
- No hero button, subheading, scroll indicator, statistics row, or portrait photograph.
- No link on the Pella Rune roster row, and no disabled or placeholder substitute for one.
- No filled-in registration, court, or tax values in the legal block; the labels stand blank.
- No marquee animation on the roster names; their movement is the scroll-driven shift only.
- No real agency, artist, platform, studio, city, or copy from any existing site; everything is fictional and written for this build.
- No chat widget, award badge, back-to-top button, or autoplaying video or audio anywhere.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use a generic light grotesque sans-serif stack chosen by character. The logo and the twenty-six artist portraits are labelled placeholder panels using only the six measured colours at full or partial opacity; the hero glow is five heavily blurred discs in those same colours merging over white. Implement the splash fade, cursor trail and shrink, header logo fade, roster inversion, portrait reveal and pointer-follow, scroll-driven name shift, pointer-driven disc drift, and desktop scrollbar fade with exactly the durations in the motion table; everything marked not recorded changes state plainly or follows the pointer or scroll without an invented timing. The splash must never trap the page: without scripting the content shows directly, and under reduced motion the splash is skipped, the custom cursor is hidden, smooth scrolling is off, and all motion is removed while content and links remain fully usable. Links point only to in-page anchors or .example addresses, with the Pella Rune row left unlinked. Keep the legal block's values blank and the footer padding generous, especially on mobile.

## Verify

- Check that the only hex values anywhere in the build are the six listed in the palette section.
- Check the splash fades over 210 ms ease-in-out and is removed about 300 ms after the fade begins, never blocking the page without scripting or under reduced motion.
- Check the cursor trails the pointer over 890 ms, its disc shrinks over 340 ms on link hover and restores over 340 ms on leave, and it switches theme instantly over the footer.
- Check the header logo fades over 210 ms ease-in-out past about three percent scroll and back, at both captured sizes.
- Check each roster row repeats its artist name thirteen times, inverts instantly on hover, reveals its portrait placeholder to follow the pointer, and shifts its names with scroll — with no invented duration on any of those not-recorded mechanisms.
- Check the roster holds exactly the twenty-six fictional artists in order, twenty-five linked to .example addresses and Pella Rune plainly unlinked.
- Check the desktop scrollbar thumb fades over 300 ms ease, smooth scrolling disables under reduced motion, and no marquee animation exists anywhere.
- Check the footer: request link, three social links, legal block with blank values, and the bold-plus-regular studio credit, all .example where they link out.
- Check that no banner, form, menu, search, audio, video, or chat widget exists in the build.
- Check the layout at 1440 by 900 and at 390 by 844, including the larger mobile type proportions and footer padding, and make no claim about any other size.
- Check that every name, place, label, and line of copy is the fictional one written in this prompt, and that the page reads coherently with placeholders unfilled, scripting disabled, and reduced motion requested.
