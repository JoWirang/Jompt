---
title: Proscenium Review
sourceUrl: https://www.pw-magazine.com/
siteType: Art, Culture & Media
author: tole
tags: live-arts-magazine, editorial-stream, vertical-nav, article-grid, black-and-white
---

# Proscenium Review

## Role

You are a front-end developer building the website of Proscenium Review, an online magazine devoted to the variety of artistic practices that happen live, in a room, in front of other people. The build is one self-contained page with two views: a long scrolling magazine front page as the main view, and an About view reached from the navigation and shown in place of the front page, with a way back through the masthead. The front page is deliberately plain in its furniture and extravagant only in its photographs: a fixed narrow vertical navigation at the left, a centred masthead at the top, one full-screen photographic hero with its headline at the bottom centre, and then a long stream of articles — full-width photographs with headlines beneath them, interrupted at intervals by three-column grids of smaller article cards, plain advertisement blocks, one full-width quotation, one text-only article card, an about blurb, a newsletter blurb, a final three-column row, and a white four-column footer closed by a large masthead at the very bottom. The About view presents the publication, its founding and its cities, its editorial team, and the existence of long contributor lists. There are no article pages, no archive page, no search page, and no working form anywhere in the build; only the About view and the return to the front page actually switch views, because the other destinations were not recorded.

## Goal

The page should feel like a printed arts journal that has been unbound and laid out in one long column on a white table: white ground, black type, pale grey only where something is quiet, secondary, or for sale, and full-colour performance photography carrying every other colour on the page. Nothing competes with the images. The navigation is small, narrow, and stacked at the left edge; the masthead is centred and modest at the top, then enormous again at the foot of the footer, bookending the issue. Headlines are large, bold, and plain, set directly under the photograph they belong to, with no kickers, dates, bylines, excerpts, or reading times cluttering the stream. The rhythm alternates between immersion and browsing: a photograph wide enough to step into, then three smaller cards to scan, then wide again. One italic serif question interrupts the stream at full width, and one article appears with no image at all, so the eye rests on words alone for a moment. Every photograph is a labelled placeholder box; no real photography, logo artwork, or production imagery is loaded.

## Rules

- Use only the fictional publication name, artist names, headlines, team names, cities, and copy written in this prompt. Invent no further articles, contributors, events, or contact details; the contributor lists are acknowledged as existing but their names were not recorded, so no contributor name is invented to fill them.
- Keep the palette to the five measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other colour inside placeholder imagery is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. The one measured timing — the hero's arrival fade — is built exactly as measured. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing; in particular, do not invent a scroll-reveal duration, a hover-fade duration, or a page-transition duration.
- The front page and the About view are the only two views. "ABOUT" switches to the About view, and the masthead or any other navigation label in the About view switches back; "CONVERSATIONS", "DISCOURSE", "PUBLICATIONS", and "SEARCH" are static, inert labels on the front page because their destinations were not recorded.
- Article headlines are labels, not links: choosing one opens nothing, because no article page was recorded. The newsletter "SUBSCRIBE" is a static label, not a working form, and no email field is built.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: performance photograph — two dancers mid-fall against a bare stage".
- Respect reduced-motion preferences: under reduced motion the hero arrival fade is skipped and the hero rests sharp, settled, and fully opaque from the first moment.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values. Their exact roles were not all verified against the live design, so each role below is the closest observed match and should be treated as the build assignment, not as a recovered fact:

- Black #000: the main text colour, the masthead, every article headline at rest, and the darkest areas of the placeholder imagery.
- White #fff: the page background, the footer background, and the lightest placeholder faces.
- Pale grey #f0f0f0: the advertisement blocks and the palest section dividers between parts of the stream.
- Mid grey #aaa: the light-grey hover state of article headlines, described in words in the sections below because its timing was not recorded, and quiet secondary marks.
- Cool grey #9ca3af: a measured value whose role is unverified and which may belong to a framework default rather than to the design itself; use it only for the faintest secondary text, such as the small footer labels, or not at all — never as a brand colour.

Colour beyond these values — stage lighting, costume, skin tones, set paint inside the performance photography — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a white page in black and pale grey, interrupted again and again by full-colour photographs.

Typography by character only, never by name. Three voices carry everything. The first is a plain, small, narrow sans-serif for the vertical navigation, the advertisement labels, the footer links, and other small labels, set in capitals and kept quiet. The second is a large, bold, plain sans-serif for the article headlines and the masthead: unfussy letterforms, tight but not condensed, sized so a headline under a full-width photograph reads across the room and a headline under a grid card still dominates its column. Body text — the blurbs and the About view — uses the same plain sans at a comfortable reading size. The third voice is a small italic serif, used sparingly for names and quotations, and scaled up once, for the single full-width question in the middle of the stream. Nothing is set in a decorative display face, and there is no monospace voice in the visible design.

## Masthead and vertical navigation

Centred at the top of the front page sits the masthead, in bold plain capitals on the white ground: "PROSCENIUM–REVIEW" on the first line and, smaller beneath it, "DEDICATED TO LIVE PERFORMANCE". It is a wordmark made of type alone — no symbol, no rule, no coloured band, no search field, and no button beside it. Fixed at the left edge of the screen, vertically centred against the viewport rather than attached to any section, runs the narrow vertical navigation: five small capital labels stacked one above another in the narrow sans — "CONVERSATIONS", "DISCOURSE", "PUBLICATIONS", "SEARCH", "ABOUT". The strip stays in place while the article stream scrolls past it, so the labels are always present at the margin like the running head of a journal. Only "ABOUT" does anything: it switches to the About view. The other four labels are inert on the front page, because their destinations were not recorded; hovering the first of them was tested and produced no visible change, so the whole strip is built static, with no hover colour, underline, or expansion invented for it. There is no hamburger, no horizontal menu bar, and no footer-style link row at the top.

## Hero

Directly beneath the masthead, the front page opens with one full-screen photographic hero: a single performance photograph filling the viewport, built as a labelled placeholder box in full-colour stage tones, labelled "Placeholder: hero performance photograph — performers in warm stage light, full colour". At the bottom centre of the photograph, over the image, sits the lead headline in the large bold sans: "Back to Back: A Conversation on Performance, Closeness and Belonging". No kicker, date, byline, excerpt, button, or scroll hint accompanies it; the photograph and the headline are the whole opening. On arrival the hero fades in with the one measured timing in the motion table — an opacity fade, quickly, with its measured easing — and then rests sharp and fully visible. An earlier observation described the photograph arriving soft and sharpening; only the opacity component of that arrival was ever measured, so the build fades the placeholder in and invents no blur value or sharpening duration. Whether the hero rotates through several photographs was not verified — only one hero image was seen per load — so the build uses a single hero image with no carousel, no autoplay, no arrows, and no dots. The headline is a label, not a link.

## Article stream — opening full-width articles

Below the hero the stream begins, and its basic unit never changes: a photograph, then its headline directly beneath it in large bold black sans, left-aligned with the image, with generous white space before the next unit. The opening run is three full-width articles in a row, each photograph spanning the content width, each headline set large beneath it:

1. "Marlooooo: The Art of Sitting Still" — full-width
2. "Ines Duarte: A Queer, Radical Reimagining of the Body" — full-width
3. "Tomas Hale: The Art of Seeing" — full-width

There are no category labels, dates, author lines, excerpts, or "read more" links under any headline, here or anywhere else in the stream; the headline alone carries the article. Each photograph is a labelled placeholder box, for example "Placeholder: performance photograph — a seated figure alone on an empty stage". Headlines rest in black. On the original, hovering a card faded its headline from black toward light grey; the fade was observed but its duration was never recorded, so the build keeps headlines black and settled, and invents no hover timing — the grey is described here so the intent is known, not built as an animation. Earlier observation also saw articles reveal themselves as they entered the viewport while scrolling, a fade or slide-in of under a second; no duration, delay, or easing was recorded for it, so every article in the build is simply present, fully visible, from the moment the page loads.

## Advertisement blocks

Three times in the stream, the articles pause for a plain advertisement block: a pale grey rectangle, quieter than everything around it, carrying a single small capital label centred in it — "ADVERTISEMENT" — and nothing else. No product, no image, no logo, no link, and no close button; the block is a labelled placeholder for advertising space, built exactly as that. Their exact positions between articles were not recorded, so the build places them at the three natural joints of the stream: the first after the third opening full-width article and before the first three-column grid, the second after the second pair of full-width articles and before the second grid, and the third after the text-only article card and before the next full-width article. Each block spans the content width, sits in the same white margins as the articles, and is separated from its neighbours by the same generous spacing, so the stream's rhythm absorbs it without ceremony.

## Article stream — grids and full-width articles

After the first advertisement block the stream changes scale: a three-column grid of smaller article cards, each card a photograph with its headline beneath it in the same bold sans at a smaller size, the three columns separated by white gutters. The first grid carries:

4. "Lena Voss, Artist and Choreographer" — three-column grid
5. "Kofi Mensah: In Motion and In Between" — three-column grid
6. "Ruth Adler: Walking with and against the Grain of Time" — three-column grid

The stream then returns to full width for two articles — "Silvio Marchetti: A Conversation with the Choreographer and Visual Artist" and "The Promise of the Impossible" — passes the second advertisement block, and opens into a second three-column grid:

9. "Marta Kowal: This Is How You Eat Like a Wolf" — three-column grid
10. "June Park: The World Is My Oyster" — three-column grid
11. "Costumed: A Conversation with the Performers" — three-column grid

One more full-width article closes this stretch of the stream: "Elias Brandt: An Hour at the Sea and Its Shadows". The assignment of individual headlines to full-width, grid, or text-only positions was not recorded per article in the original observation; the build distributes the headlines in their recorded order across the recorded layout pattern — full-width runs, three-column grids, full-width runs — exactly as listed here and in the sections that follow, seventeen headlines in total across the whole front page. Grid cards follow the same rules as full-width articles: photograph above, headline below, nothing else, headlines black and settled, placeholders labelled.

## Full-width quotation

After that full-width article, the stream stops for a single line of text at full width, centred, set large in the italic serif voice: "But what does it mean to watch a body move?" It is the only quotation on the page, the only place the serif voice is allowed to grow large, and it carries no attribution, no quotation marks added beyond the sentence itself, no rule above or below, and no photograph. White space does the framing: the line sits alone in a generous band of the white ground, a held breath between the browsing rhythm of the grids and the quieter second half of the page. It is not a link and does not respond to hovering or choosing.

## Text-only article card

Immediately after the quotation comes the stream's one text-only article card: a headline with no photograph above it, set in the same large bold sans on the white ground — "Rafael Costa and Andre Lima: Repertoire No. 2". The absence is the design: after a page of images, one article is announced by words alone, aligned with the same content column as the full-width articles so the missing photograph reads as a deliberate gap rather than a loading failure. No placeholder box, grey panel, border, or decorative mark stands in for the missing image. The third advertisement block follows this card.

## Article stream — closing full-width article

After the third advertisement block, the stream returns once more to full width for a single article: a full-width performance photograph, labelled as a placeholder, with the headline beneath it — "Nadia Cherif: On Belonging and Becoming". It is the last of the large immersive units, and it closes the main run of the stream before the page turns from articles to the publication itself. The same rules hold: headline in black, settled, no byline, no date, no excerpt, and no link behind the card.

## About and newsletter blurbs

Beneath the closing article, the front page speaks about itself in two short blurbs, set in the plain sans at reading size on the white ground. The first is the about blurb, three beats in order: the statement "Proscenium Review is a magazine dedicated to live performance.", then the invitation "Read and Support Us", then the sentence "In a time when independent media is under pressure, we remain committed to slow, careful and open publishing." The second is the newsletter blurb: "Get our newsletter and stay up to date on new articles, events, and the ever-changing landscape of live performance. We promise not to spam you (we are too lazy for that)." — followed by the single capital label "SUBSCRIBE". The dry aside in parentheses is part of the voice and is kept exactly. "SUBSCRIBE" is a static label, not a working form: no email field, no button behaviour, and no confirmation state is built, because none was recorded. "Read and Support Us" is likewise a label; no support page, payment flow, or donation amount was recorded, and none is invented.

## Final three-column row

After the blurbs, the stream resumes for one last row: a final three-column grid of smaller article cards, photograph above and headline below, closing the seventeen headlines of the front page:

15. "Beatriz Melo: The Urgency of Rebellion" — final three-column row
16. "Petra Holm: Of Money and Its Absence" — final three-column row
17. "An Ambivalent Approach: Reimagining the Role of the Dramaturg" — final three-column row

The row sits between the newsletter blurb and the footer with the same gutters and spacing as the earlier grids, so the page ends its article stream in the browsing scale rather than the immersive one, and then hands over to the footer without any "load more", pagination, or archive link.

## Footer

The page closes with a white footer arranged in four columns of small plain text: an about column, a get-in-touch column, a newsletter column, and link columns carrying the site's small capital labels — "ARCHIVE", "GET IN TOUCH", "NEWSLETTER", "CHANNEL", "PHOTO FEED", "IMPRINT", "PRIVACY POLICY", and "ACCESSIBILITY". The exact split of the labels across the four columns was not recorded, so the build groups them under the recorded column headings in the order listed, keeping every label present exactly once. Beneath the columns, spanning the width of the footer, sits the masthead again at large scale — "PROSCENIUM–REVIEW" with "DEDICATED TO LIVE PERFORMANCE" beneath it — so the issue is signed off with the same wordmark that opened it, grown to poster size. Every footer label is static and inert, because no destination was recorded for any of them; there is no copyright line beyond the masthead, no address block, no social icon row, and no second footer beneath this one. Any contact address shown in the get-in-touch column ends in .example, for example hello@prosceniumreview.example, and is display text only.

## About view

Choosing "ABOUT" in the vertical navigation replaces the front page with the About view, which repeats the centred masthead and the fixed vertical navigation so the view can be navigated, and then presents the publication in plain sans text on the white ground. It opens with the statement: "Proscenium Review is an online publication dedicated to the diversity of artistic practices in the field of live performance." Then the founding line: "Founded in 2018 in Alderport, the Review operates from there as well as from Brinehaven and Solmere." Then the editorial team, named in full: "Editorial team: Jonas Feld, Mira Sandoval, Petra Lindqvist, and Samir Haddad." After the team come the contributor lists — long rolls of writers and of photographers. Their names were not recorded, so the build acknowledges both lists by their headings, "Writers" and "Photographers", with a plain note that the full contributor lists belong here, and invents no contributor name to fill them. An earlier observation saw a thin black hand-drawn wavy line appear near the top centre of the page while the About view loaded; its duration, easing, and what it depicts were never recorded, so the build switches views plainly, with no squiggle, fade, or other transition invented. The masthead in the About view, or any navigation label other than "ABOUT", returns to the front page. There is no team photograph, no map, no contact form, and no history timeline in this view.

## §8A Motion Table

Rendered re-capture update (batch 109): capture completed at 1440x900 (page height 8962, 137 started) and 390x844 (8781, 118 started), superseding the earlier timeout below. Rendered timings confirm opacity and fill transitions of 200 ms cubic-bezier(0.4,0,0.2,1) across article/headline elements in both viewports, transform 100 ms ease on the loading indicator (recorded, do not build a loading bar), colour 200 ms ease, and small pooled 75 ms cubic-bezier(0.4,0,0.2,1) transitions now rendered but still not assigned beyond their elements. Hero/scroll/hover rows below may use the rendered 200 ms opacity value where they describe the same fade.

A rendered capture was attempted at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, but it did not complete: the desktop pass timed out while the page was still loading, recording zero started animations, and no mobile capture was produced at all. That gap is stated plainly here because it shapes everything below — this table rests on the earlier direct observation and on measured stylesheet values, not on rendered timings, and no timing has been promoted beyond what those sources support. Against that background the findings are narrow. Exactly one timing is measured and tied to a specific element: the hero's arrival, an opacity transition of 200 ms with cubic-bezier(.4,0,.2,1), recorded in the stylesheet against the hero's intro state. The stylesheet also contained pooled utility durations of 75 ms, 150 ms, and 200 ms and an ease-in-out easing, none of them tied to a named element; pooled values are never assigned to a row below. Everything else was observed without a clock: articles revealing on scroll, headlines fading toward light grey on hover, a hand-drawn squiggle during the move to the About view, and a navigation label that did nothing at all when hovered twice. Whether the hero rotates was never verified. The build therefore animates one thing — the hero fade — and leaves everything else settled and readable, which matches the stillness of the design: a journal page whose only movement is the first photograph arriving.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero arrival fade | Load | Hero photograph | The hero fades from transparent to fully opaque on arrival; an earlier observation described it arriving soft and sharpening, but only the opacity component was measured | 200 ms | Not recorded | cubic-bezier(.4,0,.2,1) | Opacity only; one iteration | Measured stylesheet value tied to the hero intro state; built as the opacity fade, with no blur value invented |
| Scroll reveal of articles | Scroll | Article photographs and headlines | Articles appear as they enter the viewport, a fade or slide-in of under a second | Not recorded | Not recorded | Not recorded | Not recorded | Observed without timing; not built — every article rests fully visible |
| Hover headline fade | Hover | Article card headline | The headline fades from black toward light grey | Not recorded | Not recorded | Not recorded | Not recorded | Observed without timing; not built — headlines rest in black |
| Navigation label hover | Hover | "CONVERSATIONS" navigation label | No visible change when hovered twice | Not recorded | Not recorded | Not recorded | Not recorded | Observed; the navigation is built static |
| Squiggle page transition | Click, navigation | Page transition to the About view | A thin black hand-drawn wavy line appears near the top centre while the new view loads; what it depicts was not verified | Not recorded | Not recorded | Not recorded | Not recorded | Observed without timing; not built — views switch plainly |
| Hero rotation | Not recorded | Hero photograph | Whether the hero rotates through several photographs; only one hero image was seen per load | Not recorded | Not recorded | Not recorded | Not recorded | Not verified — a single hero image is built |
| Pooled utility durations | Not recorded | Unassigned utility classes | Stylesheet durations of 75 ms, 150 ms, and 200 ms and an ease-in-out easing exist without a recorded element | Not recorded | Not recorded | Not recorded | Not recorded | Pooled values only; never assigned to any element in the build |

No other motion exists in the build: no parallax, no carousel autoplay, no marquee, no counter, no scroll-driven scaling, and no page transition. The kinetic character is a held stillness — one photograph fading in at the top, and then a long quiet column of images and headlines that simply are there.

## Responsive

Responsive behaviour was not verified in the original observation, which covered one desktop viewport only, and the attempted rendered capture produced no mobile record, so small-screen arrangement is a build decision rather than a recovered fact. The recorded facts are the desktop ones: the fixed narrow vertical navigation at the left, the centred masthead, the full-screen hero, the alternation of full-width articles and three-column grids, and the four-column footer. Build decisions for narrow screens, keeping the order and the stillness intact: the vertical navigation stays fixed at the left edge but narrows further, its five labels shrinking so the stream keeps the rest of the width; the masthead stays centred and scales down; the hero stays full-screen with its headline at the bottom centre, wrapping to two or three lines; full-width articles stay full-width; each three-column grid, including the final row, stacks into a single column of cards in the same order, photograph above headline; the quotation stays centred and large; the text-only card, advertisement blocks, and blurbs keep their places in the stream at full content width; and the footer's four columns stack into one column in the same order above the large closing masthead, which scales to fit. Nothing scrolls horizontally at any width, and the single measured timing — the hero fade — is identical at every size.

## What does not exist

- No article pages; every headline, including the hero headline, is an inert label.
- No separate pages or destinations behind "CONVERSATIONS", "DISCOURSE", "PUBLICATIONS", or "SEARCH"; their targets were not recorded.
- No working newsletter form, email field, or confirmation state; "SUBSCRIBE" is a static label.
- No support, donation, or payment flow behind "Read and Support Us".
- No hero carousel, autoplay, arrows, or dots; whether the hero rotates was not verified, and a single hero image is built.
- No blur or sharpening effect on the hero; only its measured opacity fade is built.
- No scroll reveal; articles were observed revealing without a recorded timing, and all rest fully visible.
- No hover headline fade as an animation; the grey hover state is described, and headlines rest in black.
- No squiggle or any other page transition; the About view switches plainly.
- No contributor names in the About view; the writers and photographers lists are acknowledged by heading only, because their names were not recorded.
- No category labels, dates, bylines, excerpts, reading times, pagination, or "load more" anywhere in the stream.
- No real photography, logo artwork, or production imagery; every image is a labelled placeholder box, and the advertisement blocks contain only their label.
- No working contact links; the only address shown ends in .example.
- No banner, popup, badge, chat widget, or consent prompt.
- No audio and no video anywhere in the build.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic plain sans stack — narrow for the navigation and small labels, bold and large for headlines and the masthead — and a generic italic serif stack for the quotation and occasional names; use the five measured colours only, mixing imagery tones at partial opacity. Lay out the front page in exact order: the centred masthead "PROSCENIUM–REVIEW / DEDICATED TO LIVE PERFORMANCE"; the fixed narrow vertical navigation at the left — "CONVERSATIONS", "DISCOURSE", "PUBLICATIONS", "SEARCH", "ABOUT" — static except for "ABOUT"; the full-screen hero placeholder fading in over 200 ms with cubic-bezier(.4,0,.2,1), headline "Back to Back: A Conversation on Performance, Closeness and Belonging" at the bottom centre; three full-width articles; the first pale grey "ADVERTISEMENT" block; the first three-column grid; two full-width articles; the second advertisement block; the second three-column grid; one full-width article; the centred italic quotation "But what does it mean to watch a body move?"; the text-only card "Rafael Costa and Andre Lima: Repertoire No. 2"; the third advertisement block; the closing full-width article; the about blurb and the newsletter blurb with its static "SUBSCRIBE" label, keeping the parenthetical aside exactly; the final three-column row; and the white four-column footer with all eight small labels grouped under their headings, closed by the large masthead. All seventeen headlines appear in the order listed in the sections above, in black, with labelled placeholder photographs except for the one text-only card. The About view repeats the masthead and navigation, then the opening statement, the founding line with its three cities, the four named editors, and the "Writers" and "Photographers" headings with a plain note that the full lists belong there; the masthead or any other navigation label returns to the front page, with no transition. Under reduced motion, the hero rests fully opaque from the first moment and nothing else moves, because nothing else moves at any setting.

## Verify

- The front page opens with the centred masthead, the fixed vertical navigation at the left, and the full-screen hero with its headline at the bottom centre; the hero fades in over 200 ms and then rests sharp and still, with no carousel controls.
- Scrolling passes, in order: three full-width articles, an advertisement block, a three-column grid, two full-width articles, an advertisement block, a second three-column grid, a full-width article, the italic quotation, the text-only card, the third advertisement block, the closing full-width article, the two blurbs, the final three-column row, and the four-column footer closed by the large masthead.
- All seventeen headlines appear exactly once, in the listed order, in black, with no dates, bylines, excerpts, or category labels; hovering a headline or a navigation label changes nothing.
- The newsletter blurb keeps its parenthetical aside, "SUBSCRIBE" does nothing when chosen, and no email field exists anywhere.
- "ABOUT" switches to the About view — statement, founding line, four named editors, and the two contributor headings without invented names — and the masthead returns to the front page, plainly, with no squiggle or fade.
- Only the five measured hex values appear in the build, every photograph is a labelled placeholder, the advertisement blocks contain only their label, and the only address shown ends in .example.
- At 390 px wide the grids and footer columns stack in order, the hero stays full-screen, the navigation stays fixed and narrow at the left, nothing scrolls horizontally, and under reduced motion the hero is simply present, fully opaque.
