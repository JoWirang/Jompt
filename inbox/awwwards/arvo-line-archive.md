---
title: Arvo Line Archive
sourceUrl: https://dvtk.us/
siteType: Agency & Studio
author: tole
tags: studio-archive, creative-direction, project-list, monospace-hero, permanently-closed
---

# Arvo Line Archive

## Role

You are a front-end developer building the archive website of Arvo Line, a fictional independent creative direction studio that no longer operates. The site is a memorial to finished work, not a sales page for a living practice. It has two views. The first and principal view is one long homepage: a full-screen hero made only of repeated letters and arrows, a short introduction naming the studio and its founders, a static "Permanently Closed" button, a long vertical list of twenty projects presented one screen-height block at a time under huge bold uppercase titles, and then a set of quieter lower sections covering studio information, publications, talks, consultancy, credits, an about heading, a thank-you heading, social continuation lines, a contact line, and a lexicon line. The second view is a single project page for the first project in the list: a pale green vertical rectangle in the centre of the frame, the project title set across its middle in large light-grey type, and a small arrow at each edge of the page. There is no shop, no login, no search, no news feed, no enquiry form, and no invitation to commission new work, because the studio is closed and the page says so plainly.

## Goal

The page should feel like a printed index left pinned to a white wall after the office has emptied. Almost everything is black type on a white ground. The hero is a dense typographic field rather than an image: the four letters of the studio's short name and four directional arrows, repeated in thin monospace-like lettering until the repetition itself becomes the picture and the large letterforms emerge from the pattern. Below it, the introduction is small and factual, the closed notice is a single bordered button that does nothing, and then the work takes over at architectural scale — one enormous uppercase title per screen, each preceded where recorded by a small slanted line of metadata, so that scrolling becomes walking past a sequence of posters. Colour is nearly absent from the homepage; it arrives only on the project page, as one pale green vertical field with light-grey lettering across it, and inside labelled placeholder media where moving images would otherwise sit. Motion is correspondingly spare and mostly a matter of opacity: lazy media fade in quickly, section titles and section media fade as sections become active, and on narrow screens the section media also settles from a reduced scale to full size. Nothing bounces, spins, parallaxes, or follows the pointer. Every photograph and moving image is a labelled placeholder box; no real photography, film, logo, or artwork is loaded.

## Rules

- Use only the fictional studio name, founder names, project titles, metadata, credits, and copy written in this prompt. Invent no further clients, brands, awards, locations, dates, prices, or contact details, and do not restore any real name that this prompt has replaced.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The pale green of the project page and any colour inside placeholder media are described in words only and carry no hex value.
- Motion must follow the motion table. Rendered capture takes priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The "Permanently Closed" button is static and inert. It opens nothing, submits nothing, and changes nothing when chosen, because no click behaviour was ever observed for it.
- Only the first project title leads anywhere: it opens the single project page described in this prompt. The remaining nineteen project titles, the edge arrows on the project page, and every social and footer line are static, inert text, because their destinations were not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: project film — fashion house mobile app".
- Respect reduced-motion preferences: under reduced motion every fade and the narrow-screen media scaling are skipped, and all content appears settled, fully opaque, and at full size from the start.
- No banner, popup, badge, chat widget, newsletter prompt, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: the hero lettering, the project titles, the body text, and the border of the closed button on the white homepage.
- Near-black #222: a softer black for secondary text where pure black would be too hard, such as small meta lines and lower-section body copy.
- Pale grey-blue #c1c8d1: the large light-grey title lettering across the pale green field on the project page, and the quietest placeholder faces.
- Light grey #dcdfe5: placeholder media faces, hairline rules between lower sections, and other near-invisible structure.
- Off-white #f7f7f7: a barely-there ground for placeholder media and for any section that needs to separate from the page without introducing colour.
- White #fff: the homepage background throughout, and the ground around the pale green rectangle on the project page.

The pale green of the project-page rectangle is described in words only. No measured hex value is assigned to it in this prompt, and none should be invented as a seventh palette colour; render it as a flat, muted, chalky pale green field and leave it at that. The same applies inside placeholder media: any imagined colour there is named in words on the placeholder label, never given a hex value. The overall impression is a white page and black type, relieved by greys so light they read as paper shadow, with a single pale green field held back for the project page.

Typography is described by character only, never by name. Three voices carry the whole site. First, a thin monospace-like lettering for the hero field, where every character occupies the same width so the repeated letters and arrows align into a strict grid. Second, a huge, bold, plain grotesque sans-serif for the project titles, set in uppercase, tightly leaded, and large enough that long titles wrap into stacked lines that fill the width of the column; the same bold sans, smaller, carries the lower-section headings and the closing lines. Third, a small plain sans-serif for body text, the introduction, and the credits, with a small slanted — italic — variant of that same sans for the metadata line above a project title. Nothing on the site is set in a serif face. Body line lengths stay short inside the narrow column; only the project titles are allowed to run to the full width of the frame.

## Homepage — overall structure

The homepage is a single narrow centred column on a white background, read from top to bottom in this order: the full-screen typographic hero; the introduction paragraph; the "Permanently Closed" button; the twenty project blocks, one per screen-height section; and the lower sections — studio information, publications, talks and panels, consultancy, workshops and lectures, credits, the about heading, the thank-you heading, the social continuation line, the contact line, and the lexicon line. There is no header bar, no navigation menu, no logo lockup, and no footer furniture beyond those closing lines; the hero itself is the identity. The column stays centred with generous white margins on either side at desktop width, and the project titles are centred within it. Scrolling is ordinary document scrolling from one full-height block to the next, with no scroll-jacking, no pinned panels, and no progress indicator.

## Hero — the letter field

The hero fills the first screen entirely. It is built from nothing but text: the four letters "A R V O" and the four arrows "→ ↓ ↑ ←", repeated line after line in thin monospace-like lettering, black on white, until the repeated characters form a dense rectangular field in which the shapes of the four large letters can be read. The exact original arrangement of characters was not transcribed, so compose the field as a build decision: set the sequence "ARVO →↓↑←" repeating across each line and down the full height of the viewport, with even letter-spacing and line-height so the grid stays regular, and let the repetition run edge to edge within the column. The field is the whole hero. There is no headline sentence, no strapline, no button, no scroll cue, no image, and no logo above or below it. The hero is static: no entrance animation, no letter cycling, no arrow movement, and no response to hovering or clicking was recorded for it, so build it settled and still from the first paint. Under reduced motion it is identical, because it never moves in the first place.

## Introduction

Directly below the hero, inside the narrow column, stands one short paragraph in small plain sans-serif text, centred or left-aligned within the column with generous white space around it:

"ARVO →↓↑← was an independent creative direction studio founded by Mara Venn and Jonas Tern, making new worlds through digital from 2016 to 2024. This website remains as an archive of our work."

That paragraph is the whole introduction. There is no portrait of the founders, no statistic row, no client list, and no second paragraph. It is set at reading size, noticeably smaller than everything that follows, so the page moves from the dense hero field to a quiet factual statement before the closed notice and the enormous project titles. No entrance animation was recorded for the paragraph itself; build it settled and fully visible.

## Permanently Closed button

Beneath the introduction sits a single button reading "Permanently Closed". It is a plain bordered rectangle — black text on white, a fine black border, modest padding, small plain sans-serif lettering — centred in the column with clear space above and below. It is a notice, not a control: choosing it does nothing, hovering it changes nothing that was recorded, and it leads nowhere. Build it as a static element that can receive focus for accessibility but triggers no navigation, no overlay, and no state change. It is the only button-like element on the homepage, and its stillness is part of the meaning of the page: the studio is closed, the archive remains, and there is nothing to apply for, book, or buy.

## Project list — twenty screen-height blocks

After the closed notice, the projects begin. Each project occupies its own screen-height block in the column, vertically centred in that block, so that one title dominates the viewport at a time as the reader scrolls. The pattern for each block is the same: where a metadata line is recorded, a small slanted line sits above the title; the title itself is set huge, bold, and uppercase in the plain grotesque sans, wrapping into as many stacked lines as its length requires; and the year, where recorded, sits with the block as small plain text. Only the first project's metadata line was recorded in full; the other blocks are built with their titles and years only, and no metadata lines are invented for them. The twenty projects, in order, are:

1. "MOBILE APP FOR A FASHION HOUSE" (2022), with the slanted metadata line above it reading exactly: "Fashion House Mobile App, Virtual World, 3D Environment, Mobile-first, Digital Branding, 2022".
2. "DIGITAL CATALOGUE FOR A READY-TO-WEAR LABEL" (2023).
3. "CONCEPT STORE WEBSITE FOR A DEPARTMENT STORE" (2019).
4. "VIRTUAL EXHIBITION FOR A DESIGN AWARDS PROGRAMME" (2021).
5. "PORTFOLIO FOR AN ARTIST DUO" (2023).
6. "ORCHARD".
7. "Paper Weather".
8. "Glass Atelier".
9. "Northbound".
10. "Through the Courtyard".
11. "Different Frequencies".
12. "Studio Marigold".
13. "Field Notes".
14. "Sharing Prosperity at the City Hall".
15. "AURA".
16. "Slowload".
17. "Theo Marchetti".
18. "Studio East".
19. "Velocity".
20. "The Surface of Stones".

The first five titles are descriptive and uppercase because they describe commissions for unnamed clients; several later titles keep the mixed-case form of a work's own name, and that contrast is preserved exactly as listed. Do not add client names, sector labels, or descriptive subtitles to any block beyond the one recorded metadata line. Within each block, placeholder media may sit with the title as a labelled box — "Placeholder: project film" or "Placeholder: project image" — in off-white or light grey, because moving-image and image areas belong to these sections; the placeholder never carries real photography or film, and its label stays visible. As each section becomes active during scrolling, its title and media fade in with the measured timings in the motion table, and on narrow screens the media additionally settles from a reduced scale. Hovering a title produces no recorded change — no colour shift, no underline sweep, no image reveal was verified — so build no hover effect on the titles. Only the first title is a working entrance: choosing it opens the project page. The other nineteen titles are inert text.

## Lower sections — studio information to credits

Below the last project block, the scale drops back down. A sequence of quieter sections follows in the same narrow centred column, each introduced by its heading in bold plain sans at a modest size, with generous white space between sections and hairline light-grey rules only where separation is needed:

- "Studio information"
- "Publications"
- "Talks & panels"
- "Consultancy, workshops and lectures"
- "Credits", followed by the credit line "Website by Bureau Lumen & Tomas Rey".

The body copy beneath the first four headings was not recorded, so build those sections as their headings with, at most, a single short line of plain placeholder-free text in the same factual register — or, more faithfully, leave the heading standing with white space beneath it rather than inventing publication lists, talk titles, venues, or dates. Do not invent a bibliography, a client roster, or a lecture history. The credits section carries its one recorded line and nothing else: no further names, no technology credits, and no copyright line beyond what this prompt lists. These sections fade with the same section system as the rest of the page where it applies; otherwise they rest settled. Nothing here is a link, a form, or an expandable accordion, because no such behaviour was verified.

## Closing lines — about, thanks, continuation, contact, lexicon

The homepage ends with a closing sequence, still in the narrow column, in this exact order:

- The heading "ABOUT THE STUDIO" in bold uppercase.
- The heading "THANK YOU FOR YOUR ATTENTION" in bold uppercase.
- The line "CONTINUE ON TWITTER, INSTAGRAM, LINKEDIN" in plain uppercase text. The three platform names are inert text; they open nothing, because their destinations were not verified.
- The line "START THE CONVERSATION" followed by the address hello@arvoline.example, the only contact address shown anywhere on the site. It is presented as text, not as a working mail link with any recorded behaviour.
- The final line "Lexicon: Permanently Closed", small and plain, closing the page the way the button near the top opened it.

There is no back-to-top control, no legal link row, no copyright notice, and no newsletter field after the lexicon line. The page simply stops, which suits an archive: the thanks are given, the conversation is pointed elsewhere, and the lexicon entry records the studio's status one last time.

## Project page — the pale green field

Choosing the first project title opens the single project page. Its composition is radically simple. In the centre of a white frame stands one tall vertical rectangle in flat pale green, described in words only, occupying most of the height of the viewport and a moderate portion of its width, like a phone-shaped field standing upright. Across the middle of that rectangle, in large light-grey bold uppercase type, runs the title "MOBILE APP FOR A FASHION HOUSE", wrapping within the rectangle's width so the lettering sits over the green rather than beside it. At the left and right edges of the page, vertically centred, sits one small arrow each — "←" at the left edge and "→" at the right — in plain black text. The arrows are inert: no previous-or-next destination was verified for them, so choosing one does nothing. The rectangle is a still placeholder for moving-image content whose motion and content could not be verified; build it as a flat pale green field with a small placeholder label, for example "Placeholder: project film — fashion house mobile app", placed unobtrusively so the title across the middle remains dominant. There is no body copy, no credits block, no gallery, no related-projects row, and no visible back button on this page; returning is left to the browser's own back action. No page-transition animation into or out of this view was recorded, so the view simply replaces the homepage, settled, and the lazy-media fade in the motion table is the only motion that applies to its placeholder field.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full page, hovering at each scroll step, and attempting the non-anchor click pass. On desktop, 13 animations were recorded as started and none as cancelled; on mobile, 29 were recorded as started and none as cancelled. The page measured 9470 px tall on desktop and 10067 px tall on mobile, confirming one long scrolling document that grows taller at phone width. No intro gate was found on either viewport — the introduction section was listed as a gate candidate, but no gated sequence or resulting animation was recorded — and the click pass found no non-anchor buttons to press, which matches the static, inert "Permanently Closed" notice. No waiting animations were present in the snapshots after load, after scroll, or at the end on either viewport; everything recorded was a short transition that fired and finished. The headline findings against the earlier stylesheet-only table are threefold. First, the lazy-media opacity fade is real and busy in practice: it fired eleven times on each viewport, on moving-image elements, with sampled opacity rising from 0 to 1 and no transform at any point. Second, and new against the earlier table, narrow screens run a section-media entrance that the stylesheet inspection never isolated: on mobile the section media faded over 100 ms while scaling from 0.8 to full size over 600 ms with a strong ease-out curve, recorded six times, alongside a matching 100 ms section-title fade recorded six times; sampling caught the media at 0 opacity and 0.8 scale settling to full opacity at full size. Third, the page-sections container fade was confirmed on desktop, firing twice at 50 ms on the archive container with sampled opacity dipping from 1 toward 0 and recovering, while no equivalent event was recorded on mobile. Counts below include repeated recordings of the same systems as the capture scrolled and hovered; they are evidence of the systems, not a list of distinct elements to build. Everything is opacity except the one mobile transform; there is no parallax, marquee, counter, carousel, or scroll-driven scaling beyond that single media settle.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Lazy media fade-in | Load and scroll | Lazy-loaded project media and placeholder faces | Each media element fades from transparent to opaque; recorded 11 times on desktop and 11 on mobile, sampling caught opacity rising from 0 to 1 with no transform | 200 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured in rendered capture on both viewports and in the stylesheet; built on placeholder media |
| Section media fade | Scroll into view, narrow screens | The media area of a project section | The media fades from transparent to opaque as its section becomes active; recorded 6 times on mobile, not recorded on desktop | 100 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured in rendered capture on mobile; built at narrow widths, settled on desktop |
| Section media scale settle | Scroll into view, narrow screens | The media area of a project section | The media scales from 0.8 to full size while it fades; recorded 6 times on mobile, sampling caught the 0.8 starting scale and the identity transform at rest; not recorded on desktop | 600 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Transform scale 0.8 to 1; one iteration; fill backwards | Measured in rendered capture on mobile; new against the earlier stylesheet table; built at narrow widths only |
| Section title fade | Scroll into view | The huge project title of the active section | The title fades from transparent to visible as its section becomes active, and non-active titles rest at opacity 0 in the stylesheet system; recorded 6 times on mobile, sampling caught opacity rising from 0 to 1 with no transform | 100 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured in rendered capture on mobile and in the stylesheet; built |
| Page-sections container fade | Load and scroll | The archive page-sections container | The container opacity eases briefly; recorded twice on desktop, sampling caught opacity dipping from 1 toward 0 and recovering to about 0.93 as capture ended; not recorded on mobile | 50 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and in the stylesheet; built as a brief container transition, settled visible at rest |
| Image placeholder fade | Load | The placeholder behind a lazy image | The placeholder fades as the image arrives | 200 ms | not recorded | ease | Opacity only | Measured stylesheet value; no separate rendered event isolated; built on placeholder faces with the lazy fade |
| Lazy no-fade variant | Load | Lazy media marked no-fade | No fade at all; the element is simply present | 0 ms | 0 ms | ease | None | Measured stylesheet value; built as settled media where the variant is used |
| Hero letter field | Load | The repeated letters and arrows | The field is static; no entrance, cycling, or arrow movement was recorded on either viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — build the hero settled and still |
| Hover on titles and closing lines | Hover | Project titles, social line, footer lines | Hovering produced no visible change and no hover-specific animation was recorded through the hover pass on either viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — build no hover effect |
| Permanently Closed button | Click | The closed notice | No click behaviour and no non-anchor button was found by the click pass on either viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — build the button static and inert |
| Project page transition | Click | The move from homepage to project page | No transition into or out of the project view was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the view change settled, with only the lazy-media fade inside it |
| Project film motion | Load | The moving image inside the pale green field | Motion and content could not be verified; the area is built as a still placeholder | not recorded | not recorded | not recorded | not recorded | Not recorded — build a still labelled placeholder, no video element |
| Video-player library transitions | Load and hover | Player controls, menus, sliders, poster, progress | A video-player library in the stylesheet carries its own control, menu, slider, poster, and progress timings between 200 ms and 350 ms | 200–350 ms | not recorded | ease and cubic-bezier(0.4, 0, 0.2, 1) | Library values only | Library values, not site design; not built, because no player is built |
| Unused rotation keyframes | — | An unnamed element | Rotation keyframes exist in the stylesheet with no animation declaration using them; usage and duration are unverified | not recorded | not recorded | not recorded | Rotation through 180 degrees and back | Not recorded — not built |

No other motion exists in the build: no slide-up reveals, no parallax, no marquee, no counter, no carousel, no page transition, and no pointer-following effect. The kinetic character is a still, poster-like page whose media quietly fade in, whose titles blink on as their section arrives, and whose narrow-screen media settle from slightly small to full size — and otherwise nothing moves at all.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. It is one long document on both: 9470 px tall on desktop and 10067 px tall on mobile, so the layout lengthens at phone width rather than merely shrinking. The lazy-media fade ran identically at both sizes, eleven times each, at 200 ms with ease. Beyond that, the two viewports divided the remaining systems between them: the section-title fade, the section-media fade, and the 600 ms media scale settle were recorded on mobile only, while the 50 ms page-sections container fade was recorded on desktop only. Treat that division as observed behaviour, not as proof of absence on the other viewport; the build follows it as recorded — the media scale settle is a narrow-screen behaviour, and desktop media rest at full size. Exact breakpoint values and the precise small-screen arrangement were not pinned down, so the following are build decisions. On narrow screens: keep the single centred column and let it take nearly the full width with slim side margins; let the hero letter field reflow to the narrower grid while still filling the first screen, reducing character size or column count so the repetition stays regular and nothing scrolls horizontally; set the introduction and closing lines at the same small reading size; keep the closed button centred and full enough to tap, though it remains inert; scale the huge project titles down to fit the width while keeping them bold, uppercase, and stacked, one project per screen-height block in the same order; let placeholder media take the column width, fading over 200 ms and settling from 0.8 scale over 600 ms with the measured curve as each section arrives; stack the lower sections and closing lines in the same order; and on the project page, narrow the pale green rectangle to fit within the frame with the edge arrows still at the page edges and the light-grey title still across its middle. Nothing scrolls horizontally at any width, and the recorded timings are identical wherever each system runs.

## What does not exist

- No header bar, navigation menu, logo lockup, search field, or language switcher.
- No working commission, booking, shop, checkout, login, or account of any kind; the studio is closed.
- No function behind the "Permanently Closed" button; it is a static notice.
- No destination behind nineteen of the twenty project titles, the project-page edge arrows, or the social and contact lines; only the first title opens the one project page.
- No second project page, case-study text, gallery, or related-projects row.
- No invented metadata lines, publication lists, talk titles, venues, or dates in the lower sections.
- No hero animation, letter cycling, arrow movement, hover effect, parallax, marquee, counter, carousel, or page transition.
- No video element or video-player chrome; moving images are still labelled placeholders.
- No newsletter field, form, overlay, thank-you state, banner, popup, badge, or chat widget.
- No real photography, film, logo, or artwork; every image is a labelled placeholder box.
- No serif type anywhere, and no colour beyond the six measured values and the word-described pale green.

## Build

Build two views in one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic monospace stack for the hero field, a generic bold sans-serif for the huge uppercase titles and headings, a generic regular sans-serif for body text, and its italic for the metadata line; use the six measured colours only, with the pale green project field described in words and given no hex value. Lay the homepage out in this order: the full-screen hero of repeated "ARVO →↓↑←" characters in thin monospace-like lettering, static and settled; the introduction paragraph exactly as written, naming Mara Venn and Jonas Tern and the years 2016 to 2024; the bordered "Permanently Closed" button, inert; the twenty project blocks in order, one per screen-height section in the narrow centred column, the first carrying its recorded slanted metadata line and opening the project page, the rest inert, each with labelled placeholder media fading in over 200 ms with ease, titles fading over 100 ms with ease as their section becomes active, and at narrow widths the media also fading over 100 ms while scaling from 0.8 to full size over 600 ms with cubic-bezier(0.19, 1, 0.22, 1); the archive container carrying its brief 50 ms opacity transition and resting fully visible; then "Studio information", "Publications", "Talks & panels", "Consultancy, workshops and lectures", and "Credits" with the line "Website by Bureau Lumen & Tomas Rey", without invented body copy; and finally "ABOUT THE STUDIO", "THANK YOU FOR YOUR ATTENTION", "CONTINUE ON TWITTER, INSTAGRAM, LINKEDIN", "START THE CONVERSATION" with hello@arvoline.example, and "Lexicon: Permanently Closed", all inert. Build the project page as the pale green vertical rectangle centred on white, "MOBILE APP FOR A FASHION HOUSE" in large light-grey type across its middle, a small placeholder label, and inert "←" and "→" arrows at the page edges, reached only from the first project title with no transition. Under reduced motion, skip every fade and the media scaling, and show all content settled, fully opaque, and full size.

## Verify

- The homepage reads in order: static full-screen letter-and-arrow hero, introduction, inert "Permanently Closed" button, twenty project blocks one per screen-height section, the five lower sections with credits, and the five closing lines ending in "Lexicon: Permanently Closed".
- The hero never moves, cycles, or responds to hover or click, and contains only the repeated letters and arrows.
- The first project carries the exact recorded metadata line and is the only title that opens anything; the other nineteen titles, the social line, and the contact line are inert, and the only address shown ends in .example.
- Placeholder media fade in over 200 ms with ease on both desktop and mobile widths, with no transform on desktop.
- Project titles fade over 100 ms with ease as their section becomes active; at narrow widths section media fade over 100 ms and scale from 0.8 to full size over 600 ms with cubic-bezier(0.19, 1, 0.22, 1).
- The archive container transition is 50 ms with ease and the container rests fully visible; no hover effect, parallax, marquee, carousel, or page transition occurs anywhere.
- The project page shows the pale green vertical rectangle centred on white, the light-grey title across its middle, a placeholder label, and inert arrows at both page edges, with no body copy or back button.
- Only the six measured hex values appear in the build, the pale green carries no hex value, and no real photography, film, logo, or artwork is loaded.
- No header, menu, form, overlay, banner, popup, video element, or external request appears on either view.
- At 390 px wide the column, hero field, titles, and pale green rectangle all fit without horizontal scrolling, the order is unchanged, timings match the table, and under reduced motion everything rests settled and fully visible.
