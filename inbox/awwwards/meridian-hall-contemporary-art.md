---
title: Meridian Hall for Contemporary Art
sourceUrl: https://kunsthallebasel.ch/en
siteType: Art, Culture & Media
author: tole
tags: art-institution, full-screen-carousel, serif-display, annual-programme, menu-overlay
---

# Meridian Hall for Contemporary Art

## Role

You are a front-end developer building the homepage and About view for Meridian Hall for Contemporary Art, a fictional institution for contemporary art in the fictional city of Northhaven. The homepage is not a conventional stacked page. It is one full-viewport slide at a time: a pale stone facade carrying a large white serif headline, a solid bright green panel announcing today's opening hours, the same facade lit with coloured neon shapes, and a white annual-programme list. A white box with a black letter M sits at the top left, with "Menu" and "Visit" underneath it. Seven small carousel dots and a narrow sliver of the next slide at the right edge complete the first view. Scrolling through the carousel to its end reaches a black footer. A second, About view carries a huge centred serif heading, a short introduction, a team list given only as initials, a history heading, an "In the building" heading, and the same black footer. A click on "Menu" opens a white full-screen menu overlay with a huge dark grey M, a large serif list, a search field, a membership button, a language selector, and "Close" at the top right. Build these views and nothing else.

## Goal

One self-contained page that feels like a quiet institution speaking in very large type. White, black, pale stone grey, and one saturated green carry almost everything; neon pink, blue, green, and yellow appear only inside the labelled facade placeholder on the third slide. Headlines and the menu list are set in a large, elegant serif with thick-and-thin strokes, while navigation, buttons, opening hours, and the footer use a small plain sans-serif. The carousel advances sideways with the measured module movement, its title and small text cross-fading at the measured short duration, and the header and page entering with their own measured timings. Every photograph is a labelled placeholder box describing the intended picture. Load nothing external, embed no real photography or video, and play no audio.

## Rules

- Use only the fictional institution name, people, exhibition titles, copy, address, and contact details written in this prompt. No real institution, artist, city, domain, or logo appears anywhere in the build.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, dots, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, change state plainly with no invented timing or keep the element in its final readable state. In particular, never invent an auto-advance interval, a menu-overlay transition, or a hover timing for "Menu" or "Plan your visit".
- The carousel does not auto-advance in the build, because its interval was not recorded. Slides change only when the visitor scrolls, uses the dots, or uses the previous/next zones, and the sideways movement itself uses the measured module timing.
- Respect reduced-motion preferences: when reduced motion is requested, show each slide, the header, and the About view settled in their final states at once, with no sideways travel and no fading.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@meridian-hall.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: pale grey stone building facade, photographed straight on".
- No banner, popup, award badge, chat widget, verification interstitial, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #FFFFFF: the page ground, the menu overlay, the programme slide, the header logo box, and text set on dark or saturated panels.
- Black #000000: primary text, the letter M in the header box, the footer ground, and the full-width module button.
- Off-white #F2F2F2: the pale wash a homepage module takes on hover where hover is available, and the lightest placeholder fills.
- Institution green #078E49: the solid bright green second slide, and nothing else at full strength.
- Dark grey #444444: the huge letter M in the menu overlay and secondary text that must stay quieter than black.
- Stone grey #BDBDBD: the pale grey stone facade placeholders on the first and third slides, and the resting carousel dots.
- Neon pink #F67DE4: one of the coloured neon shapes inside the third slide's facade placeholder, and nothing else.

Colour beyond these values is described in words and mixed from them at partial opacity: the remaining neon shapes are clear blue, vivid green, and warm yellow, staying inside their placeholder.

Typography is described by character only, never by name. Display text — slide headlines, the annual-programme heading and entries, the About heading, and the menu list — is a large elegant serif with pronounced thick-and-thin strokes, tight leading, and a calm, editorial weight; it is never bold in the heavy sense and never condensed. Navigation, the "Menu" and "Visit" labels, buttons, opening hours, the search field label, the language selector, and the footer are a small plain sans-serif with neutral letterforms and comfortable line height. The search field in the menu overlay is the one exception, set large in the serif at a fluid size that grows with viewport width, so typing there feels like writing a headline. Corners are square throughout: slides, buttons, the logo box, and placeholder panels have no rounding and no shadow. The carousel dots are the only round elements on the page.

## Header

At the top left, over whichever slide is showing, stands a white square box carrying a single black serif letter "M", large enough to read as a mark rather than a word. Directly underneath the box, stacked in small sans-serif, are the two words "Menu" and "Visit". "Menu" is a real control: clicking it opens the white full-screen menu overlay described below, and "Close" in that overlay returns the visitor to the carousel. "Visit" carries no verified destination, so in the build it is static, inert text with no hover change and no navigation. There is no top navigation bar, no row of links across the top, no search icon in the header, and no membership button in the header; all of that lives inside the overlay or the footer. The header enters and shifts with the measured header timing in the motion table as slides change, settling into the same top-left position each time. A thin dark edge on the white box is a build device so the box stays visible against the white programme slide; keep it hairline-thin and mixed from black at partial opacity.

## Carousel slide 1 — facade and headline

The first slide fills the viewport with a labelled placeholder reading "Placeholder: pale grey stone building facade, photographed straight on", filled with stone grey and off-white so it reads as a pale, quiet elevation rather than a flat grey field. At the bottom left, in large white serif type across two lines, the headline reads: "Artists of Tomorrow. On View Today." Nothing else stands on this slide: no date line, no exhibition title beneath the headline, no button, and no caption. The header box and its two labels sit over the placeholder at the top left, and a narrow sliver of the green second slide is visible at the right edge, announcing that the carousel continues sideways. The headline is part of the slide's title text and takes part in the measured title cross-fade when the slide changes.

## Carousel slide 2 — green panel and opening hours

The second slide is a solid panel of institution green filling the whole viewport, with no photograph and no placeholder label. At the bottom left, in white type, it reads "Open today 11am – 6pm", set as the slide's headline text, with a black full-width-style module button beneath or beside it labelled "Plan your visit" in white sans-serif. The button's destination was not verified, so in the build it is static and inert: it navigates nowhere and shows no hover change. Its entrance, when the slide arrives, uses the measured slide-in timing recorded in the motion table, dropping in from above into its resting place; under reduced motion it is simply present. Anchoring both to the bottom left is a build decision. A sliver of the next slide shows at the right edge, as on every slide.

## Carousel slide 3 — facade with neon shapes

The third slide returns to the building facade, now lit with coloured neon shapes. It is built as a labelled placeholder reading "Placeholder: building facade lit with coloured neon shapes in pink, blue, green and yellow", filled with stone grey, with simple neon shape blocks laid over it: one in neon pink from the measured palette, and the blue, green, and yellow shapes described in words and mixed from the palette at partial opacity. No headline was recorded for this slide, so the build gives it none: no title, no date, no button, and no caption beyond the placeholder label itself. The header remains at the top left and the next-slide sliver remains at the right edge.

## Carousel slide 4 — annual programme

The fourth slide is white, with black text. Its heading, in large serif, reads "Annual Program 2027". Beneath it stand eight programme entries in the serif, each on its own line, in exactly this order, with fictional artists and dates in the same format as recorded:

1. "Lena Voss 22.01 – 18.04.2027"
2. "Marco Tancredi 12.02 – 17.05.2027"
3. "Sana Al-Rami 14.05 – 08.08.2027"
4. "Delia Joyce Hartman"
5. "Svetla Morozova 27.08 – 14.11.2027"
6. "Jonas Okafor Back Wall Project 24.09.2027 – August 2028"
7. "Alex Ayden 29.10.2027 – 23.01.2028"
8. "Regionale 28 27.11.2027 – 02.01.2028"

The fourth entry carries no dates, exactly as recorded; do not invent dates for it. The entries are static text in the build: clicking one was not verified to open an exhibition page, so they carry no navigation and no hover change. In the reference the carousel looped back to the green slide after this one; the build keeps the same order and may wrap from the last slide back to the first when the visitor keeps advancing, using the same measured sideways movement, but it never advances on its own.

## Carousel controls

Seven small dots stand as the carousel's controls, one per position in the full sequence, resting in stone grey with the current position shown in black. Clicking a dot moves to that position with the measured sideways module movement and the measured title and small-text cross-fades. A narrow static strip at the right edge of the carousel shows a sliver of the next slide at all times; how much of the next slide shows was not pinned down, so a slim strip is a build decision, and it must never cover the headline or the dots. Previous and next zones at the left and right edges carry a small cursor label that fades in and out at the measured short duration recorded in the motion table as the pointer enters and leaves each zone; the label follows the pointer within its zone and rests invisible otherwise. On touch devices the zones and their cursor label have no equivalent and simply do not appear; the dots and scrolling remain. Vertical scrolling advances the carousel sideways slide by slide, and scrolling through the carousel to its end reaches the black footer beneath it.

## Footer

Beneath the carousel stands a black footer with white text, in small sans-serif, carrying exactly these lines: "Stay in touch"; "14 Canal Square, 40210 Northhaven"; "Mo, Tu, Fr 11am – 6pm Th 11am – 8:30pm Sa, Su 11am – 5pm"; "+00 000 000 00 00"; "hello@meridian-hall.example"; "Instagram"; "Facebook"; and a "Become a member ↗" button. None of these destinations was verified, so every line and the button render static and inert, with no hover change and no navigation. The same footer, with the same copy, closes the About view.

## About view

The About view is a white page section reached from the menu's "About" entry. At its top, a huge centred serif heading reads "About / Meridian Hall". Beneath it, an introduction begins: "Meridian Hall is one of the oldest institutions for contemporary art in the region..." Only the beginning of this introduction was recorded, so the build shows exactly that opening line and no further invented paragraphs. Below it, a "Team" heading introduces a list of eight sets of initials, in this order, with no names attached: "M. K. Z. L.", "G. G. A. S.", "E. A.", "L. S.", "S. D.", "A. F.", "B. M. A.", "M. S." Further down stand a "History" heading with the line "Meridian Hall – Ahead of Its Time Since 1874", and an "In the building" heading with no further recorded copy beneath it. The black footer closes the view. In the reference this view first appeared as blank white and its content arrived after a delay; that delay was not measured, so the build shows the view fully visible in its final state, entering only with the measured page fade in the motion table.

## Menu overlay

Clicking "Menu" opens a white full-screen overlay. A huge dark grey serif letter "M" dominates the background of the panel. Over or beside it stands a large serif list, in exactly this order: "Visit", "Exhibitions", "Events", "Art Mediation", "Bookshop", "About". Of these, "About" leads to the About view; the other destinations were not verified, so they render static and inert with no hover change. The overlay also carries a "Search" field, set large in the serif as described in the palette and type section, which is static in the build and returns no results; a "Become a member ↗" button, static and inert; an "En" language selector, static, offering no other language in the build; and "Close" at the top right, which dismisses the overlay and returns to the carousel exactly as it was left. No transition for the overlay was recorded, so it appears and disappears plainly, with no fade, slide, or scaling, and no invented timing. The page behind it does not scroll while it is open.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 with hovering, scrolling, and clicking, and 16 animations were recorded as started there, all of them short transitions: one module translate, one module height change, one header translate, one page fade, five title and small-text fades, one small-text leave fade, and six previous-zone cursor fades. No looping animation and no keyframed animation was recorded as started, and no animation was running at the moments the page was sampled after load, after scroll, or at the end, which fits timings this short. The desktop page measured exactly one viewport tall, 900 px, confirming the full-screen carousel with no conventional page height beneath the first view. A mobile rendered capture at 390 by 844 did not complete — the page load timed out and no mobile animation was recorded — so no mobile timing is claimed anywhere in this specification. Measured stylesheet values that were not seen running are marked as such in the table and are built only where the element they belong to is identified.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Module sideways movement | Scroll, dot click, or previous/next zone | Homepage carousel module | The module translates sideways as one slide leaves and the next arrives | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Not recorded; one iteration, fill backwards | Measured in rendered capture on desktop; confirmed against the measured stylesheet leave rule at the same duration and easing |
| Module height change | Slide change | Homepage carousel module | The module's height transitions as slides of different content height swap | 400 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Not recorded; one iteration | Measured in rendered capture on desktop, confirming the stylesheet value |
| Title cross-fade | Slide change | Slide headline title | The outgoing title fades to transparent and the incoming title fades in, each as its own transition | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity between 1 and 0; sampled down to about 0.007 on leave and up to about 0.97 on enter | Measured in rendered capture on desktop; new — no title-fade rule was recorded in the earlier stylesheet inspection |
| Small-text cross-fade | Slide change | Small text accompanying the slide title | The outgoing small text fades out and the incoming small text fades in | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity between 1 and 0; sampled across the full range | Measured in rendered capture on desktop, confirming and extending the stylesheet leave rule to the enter direction |
| Previous-zone cursor fade | Pointer entering or leaving the previous zone | Cursor label in the previous zone | The label fades in as the pointer enters the zone and out as it leaves, following the pointer while visible | 150 ms | 0 ms | ease | Opacity between 0 and 1, with the label's position tracking the pointer | Measured in rendered capture on desktop, six times; new — not recorded in the earlier inspection |
| Header shift | Slide change | Header block | The header translates as the slide changes, settling back at the top left | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Not recorded; one iteration | Measured in rendered capture on desktop, confirming the stylesheet value |
| Page enter fade | Page or view change | Whole page view | The incoming view fades from transparent to fully visible; the outgoing view fades to transparent | 300 ms | 0 ms | ease | Opacity between 0 and 1; sampled from 0 to 1 on enter | Measured in rendered capture on desktop, confirming the stylesheet leave value and its enter direction |
| Module button slide-in | Slide arrival | Black full-width module button, white text | The button slides in from above, from fully raised to its resting place | 500 ms | Not recorded | cubic-bezier(0.4, 0, 0.2, 1) | From translateY(-150%) to translateY(0) | Measured in the stylesheet only; not recorded as started in rendered capture — build it on the "Plan your visit" button with exactly this timing |
| Header module leave fade | View change | Header module | Opacity transition as the header module leaves | 150 ms | Not recorded | ease | Opacity toward 0 | Measured in the stylesheet only; not recorded as started in rendered capture |
| Homepage module hover wash | Hover, where hover and a fine pointer are available | Homepage carousel module | Background colour changes to the off-white wash | Not recorded | Not recorded | Not recorded | Not recorded | Measured in the stylesheet as a colour change only, with no duration — build it as a plain state change with no transition |
| Blink | Not recorded | Not recorded; the rule that uses it was not found | Opacity pulses from full to transparent and back | Not recorded | Not recorded | Not recorded | 0% opacity 1, 50% opacity 0, 100% opacity 1 | Keyframes measured in the stylesheet only; usage and duration not recorded — do not build |
| Carousel auto-advance | Auto | Carousel slides | In the reference, slides changed on their own after a short wait without scrolling | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — the interval was never measured; do not build auto-advance and invent no interval |
| Menu overlay appearance | Click | Menu overlay | The overlay appears on click; no transition could be distinguished | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the overlay appearing and disappearing plainly, with no timing |
| "Menu" and "Plan your visit" hover | Hover | "Menu" label and "Plan your visit" button | Hovering produced no visible change | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build no hover state on either control |
| About delayed appearance | Load | About view content | The view was first blank white, then content appeared after a delay | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the About view fully visible, entering only with the measured page fade |

No other motion exists in the build. There is no marquee, no parallax layer, no cursor follower beyond the previous-zone label, no loading counter, and no looping animation of any kind. The sideways carousel movement is the 500 ms module translate above and nothing slower: an earlier visual impression of roughly a second per slide was not borne out by rendered capture and must not be built.

## Responsive

The desktop layout was captured rendered at 1440 by 900 and measured exactly one viewport tall, with the 16 started transitions listed in the motion table. The mobile rendered capture at 390 by 844 did not complete: loading the page timed out, no mobile animation was recorded as started, and no mobile layout was verified. No breakpoint values were recorded at any size. Everything in this section beyond the desktop facts is therefore a build decision, not an observed fact. On narrow screens, keep one slide filling the viewport at a time, keep the header box and its "Menu" and "Visit" labels at the top left at a size that stays legible, and let the serif headline wrap within the slide's width without shrinking into body text. The annual-programme entries stack in their recorded order and may wrap to two lines each rather than overflowing. The seven dots stay reachable above the footer, the next-slide sliver may narrow but must not cover text, and the previous/next cursor label does not appear on touch devices. The menu overlay remains full-screen with its serif list, search field, membership button, language selector, and "Close" all reachable without horizontal scrolling. The About heading may wrap, the team initials stay in order, and the footer lines stack.

## What does not exist

- No carousel auto-advance, and no invented interval for one; slides move only when the visitor acts.
- No menu-overlay transition, and no hover state on "Menu" or "Plan your visit".
- No headline, date, or button on the third, neon-facade slide.
- No dates invented for the fourth annual-programme entry, and no further programme entries beyond the eight recorded.
- No introduction copy beyond the one recorded opening line on the About view, and no names behind the team initials.
- No exhibition, event, bookshop, or visit detail pages; the menu entries other than "About" are inert.
- No working search, no second language behind the "En" selector, and no membership or ticketing flow.
- No verification interstitial, no loading gate, and no blank-then-appearing delay on the About view.
- No real photography, illustration, video, or audio; every image is a labelled placeholder box.
- No marquee, parallax, looping animation, or blink effect.
- No banner, popup, badge, chat widget, or consent prompt.
- No rounded corners or shadows, apart from the round carousel dots.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic elegant serif stack for display text and a generic plain sans-serif stack for everything practical, and use only the seven measured colours, mixing other tones from them at partial opacity. Build the header as a white square box with a black serif "M" at the top left, "Menu" and "Visit" stacked beneath it, "Menu" opening the overlay and "Visit" inert. Build the carousel as four full-viewport slides in the recorded order — facade placeholder with the white serif headline, solid green panel with the opening hours and black "Plan your visit" button, neon facade placeholder with no headline, white annual-programme slide with its eight entries — with seven dots, a slim next-slide sliver at the right edge, previous/next edge zones, and the black footer reached by scrolling through the carousel. Implement the motion exactly as measured: module sideways translate at 500 ms with cubic-bezier(0.4, 0, 0.2, 1) and no delay; module height at 400 ms with the same easing; title and small-text cross-fades at 150 ms with the same easing; previous-zone cursor fade at 150 ms with ease, following the pointer; header translate at 300 ms with cubic-bezier(0.4, 0, 0.2, 1); page enter and leave fades at 300 ms with ease; and the module button sliding in from translateY(-150%) to translateY(0) at 500 ms with cubic-bezier(0.4, 0, 0.2, 1). Implement the homepage-module hover wash as a plain background change to off-white, only where hover and a fine pointer are available, with no transition. Build no auto-advance, no overlay transition, and no other timing anywhere. Build the About view with its huge centred heading, the single recorded introduction line, the eight sets of team initials, the history line, the "In the building" heading, and the same black footer. Build the menu overlay full-screen in white with the huge dark grey "M", the six serif entries in order with only "About" active, the large serif search field, the membership button, the "En" selector, and "Close" at the top right, appearing and disappearing plainly. Under reduced-motion preferences, every slide, the header, the button, and the About view rest settled in their final states with no travel and no fading. All links, if any are used at all, point to in-page anchors or .example addresses.

## Verify

- The first view is one full-viewport slide: pale stone facade placeholder, large white serif headline "Artists of Tomorrow. On View Today." at the bottom left, white box with a black "M" at the top left, "Menu" and "Visit" beneath it, seven dots, and a sliver of green at the right edge.
- The second slide is solid institution green with "Open today 11am – 6pm" and an inert black "Plan your visit" button; the third is the neon facade placeholder with no headline; the fourth is the white "Annual Program 2027" slide with exactly the eight recorded entries in order, the fourth without dates.
- Slides change only on scroll, dot click, or previous/next zone use — never on their own — moving sideways at 500 ms with cubic-bezier(0.4, 0, 0.2, 1), with title and small-text cross-fades at 150 ms, module height at 400 ms, and the header shifting at 300 ms.
- The previous-zone cursor label fades at 150 ms with ease and follows the pointer; it never appears on touch devices.
- Scrolling through the carousel reaches the black footer with "Stay in touch", the Northhaven address, the opening-hours line, the phone line, hello@meridian-hall.example, "Instagram", "Facebook", and "Become a member ↗", all inert.
- "Menu" opens the white full-screen overlay with the huge dark grey "M", the six serif entries in order, the large serif search field, the membership button, "En", and "Close" at the top right, appearing plainly with no transition; only "About" leads anywhere.
- The About view shows "About / Meridian Hall", the single recorded introduction line, the eight sets of team initials in order, "History" with "Meridian Hall – Ahead of Its Time Since 1874", "In the building", and the same black footer, fully visible with only the 300 ms page fade.
- Only the seven measured hex values appear in the build, display type is an elegant thick-and-thin serif, practical type is a small plain sans-serif, and corners are square apart from the dots.
- No banner, popup, verification interstitial, form, video, audio, external request, or real photograph appears anywhere.
- At 390 px wide the page stays one readable slide at a time with no horizontal scrolling — a build decision, since the mobile layout was not verified — and under reduced motion everything rests settled immediately.
