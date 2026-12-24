---
title: Afterwild Institute — Studies for a More-Than-Human World
sourceUrl: https://instituteforpostnaturalstudies.org/
siteType: Education
author: agot
tags: research institute, pill navigation, audio playlist, card archive, orange accent
---

# Afterwild Institute — Studies for a More-Than-Human World

## Role

You are a senior front-end developer building the homepage of a small independent research institute where artists, ecologists, and philosophers study life after the idea of untouched nature. You work in semantic HTML, modern CSS custom properties, and small vanilla JavaScript state machines. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement. You never add a section, claim, partner logo, price, or person that the specification does not describe, and you keep the page feeling like a printed programme that happens to move: flat colour, hairline rules, mono labels, and one loud orange.

## Goal

Build one long homepage for Afterwild Institute, a fictional institute running online seminars, mid-term study programmes, residencies, exhibitions, curatorial research, and a small internet radio station. The page opens behind a plain white loader, then reveals a sticky three-column header built from pill-shaped bars, a six-track audio playlist widget whose track titles scroll as marquees, and a tall archive grid of eighteen full-height programme and project cards, each card a flat category colour carrying a large bold title, a mono category label, a status line, and a photographic or moving-image placeholder. A compact footer closes the page with two link columns and a legal line.

All names, programmes, track titles, people, dates, places, and copy in this specification are fictional placeholders invented for this build. Every photograph and moving image is a labelled placeholder box; do not hotlink, embed, or reproduce any real photograph, artwork, logo, or recording. Where a card calls for a video placeholder, draw a labelled still frame with a small play triangle and the word Video; nothing autoplays and no media file loads.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The brand is Afterwild Institute. Never write any real institute, programme, publication, venue, city programme, artist, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image area is a labelled box with a dashed inner border and a short caption such as "Placeholder: flooded greenhouse" or "Placeholder: video, marsh at dusk". Nothing loads or imitates a real media file.
- Icons are inline SVG drawn by hand: a right arrow, a plus sign, a play triangle, a pause pair of bars, and a next-track chevron. No icon font and no icon library.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings in the orange accent, aria-expanded on every menu and accordion button, aria-labels on icon-only controls, alt text on every placeholder figure, and a prefers-reduced-motion block that stills the marquee, the loader fade, and every slide.
- The playlist is a demonstration player. Play and pause toggle an invented progress bar and timer; no audio file exists and nothing is fetched. The subscribe control is an inert link, not a working form; nothing on the page sends data anywhere.
- Keep the page honest about scope: no application form, no checkout, no sign-in, no article reader, and no archive search. Those destinations exist only as navigation and footer links pointing at inert fragment identifiers.

# Replica Specification

## §1 Palette and type

The palette is white paper, black ink, and a set of flat category colours used as full card grounds, led by a signal orange. Use these exact custom properties on the root element and reference them everywhere; do not introduce other hues.

- Paper white: #ffffff. Ink black: #000000. Figure grey for placeholder grounds: #e6e6e6. Hairline black at full strength is used for rules; there are no soft grey borders.
- Primary accent and academy colour, signal orange: #ff591c. Programme red: #d92d22. Projects warm taupe: #837870. Radio pale pink: #ffccff. Links and reading-room tan: #cc9966. Shop green, used only as a tiny status dot: #7cfc00. Pages black: #000000.
- Selection colours invert: black ground #000000 with white text #ffffff. The loader ground is plain #ffffff.

Category colour is meaning, not decoration. Academy and seminar cards sit on #ff591c, programme cards on #d92d22, project and exhibition cards on #837870 or #e6e6e6, radio surfaces on #ffccff, and reading links on #cc9966. Text on orange, red, taupe, and pink is black; text on black is white. Never place white text on the orange.

Typography uses three system stacks because the page must be self-contained. Display and card titles use a bold grotesque stack: "Helvetica Neue", Arial, sans-serif, weight 700, letter-spacing minus 0.025em, line-height 0.92, uppercase for programme titles and sentence case for exhibition titles. The largest display size is 128px on wide screens, stepping to 96px, then 64px, then 48px at the breakpoints in the Responsive section. Card titles use the extra-medium step: 96px wide, 64px medium, 48px small, 32px on the narrowest screens, line-height 1.04. Body copy uses the same sans stack at weight 500, 18px, line-height 1.45. Every label, category, status line, timer, and footer link uses a mono stack: ui-monospace, "SF Mono", Menlo, Consolas, monospace, 12px, line-height 17.5px, letter-spacing 0, uppercase for categories and status lines only.

Layout rhythm comes from a single unit token of 10px. Page side padding is 10px. Gutters between columns and rows are 20px. Small gaps are 10px, medium gaps 30px, large gaps 60px, and the gap before a major section is 120px. The pill height token is 30px and the header height equals one pill. Rules are 1px. Corners are square everywhere except the pill bars, which are fully rounded at 999px radius. There are no drop shadows anywhere on the page.

## §2 Loader and sticky pill header

On first load a fixed white loader covers the viewport at the highest stacking level, showing only the words "Afterwild Institute" in 12px mono at the top left, 10px from each edge. While the loader is present the body cannot scroll and ignores pointer input. After a 600ms hold the loader fades out over 600ms and is then removed from interaction, and scrolling is restored; the exact timings are rows 1 and 2 of the motion table. The loader never returns during the session.

Beneath it, the header is sticky at the top of the viewport, a three-column grid with 20px column gaps and 10px side padding, pointer events disabled on the grid itself and re-enabled on its children so the page shows through the gaps. The left column holds the wordmark pill: a 30px tall white bar with a 1px black border and fully rounded ends, containing "Afterwild Institute" in 12px mono, left aligned, with 10px inner padding. The centre column holds the menu pill, identical in shape, containing the word "Menu" and a plus icon at its right end. The right column holds a radio pill on pale pink #ffccff containing the words "Field Radio" and a small black play triangle; activating it scrolls to the playlist widget using the smooth anchor behaviour in row 11 of the motion table.

Activating the menu pill opens the navigation panel directly beneath the header. On wide screens the panel is a white sheet with a 1px black top rule, laid out as six category columns matching the institute structure. Each column head is a pill bar in its category colour with a 12px mono label, and beneath it a vertical list of item pills, white with 1px black borders, 30px tall, 12px mono labels, each with a right-arrow icon that shifts on hover. The six fictional categories and their items are: Academy in orange #ff591c with Online Seminars, Mid-term Programmes, Long-term Programmes; Projects in taupe #837870 with Exhibition, Research, Curatorial; Programme in red #d92d22 with Public Programme, Workshops, Residencies; Archive in black #000000 with Past Programmes, Publications, Recordings; Field Radio in pink #ffccff with Live Schedule, Past Broadcasts, About the Station; About in tan #cc9966 with The Institute, People, Contact. On screens at or below 1180px the panel becomes a single column of category rows, each row an accordion: tapping the category pill slides its item list open over 300ms and rotates its plus icon 45 degrees into a cross, and tapping again slides it shut. Only one category is open at a time on narrow screens. Escape closes the panel and returns focus to the menu pill.

Every pill in the header and panel shares the same hover language on devices with a fine pointer: the ground fills with its category colour over 300ms, the label stays black, and a right-arrow icon, where present, translates 4px to the right over 200ms. A plus icon rotates 45 degrees over 300ms while its panel or accordion is open. Focus-visible state is a 2px solid orange #ff591c outline offset by 2px.

## §3 Field Radio playlist widget

Directly under the header sits the playlist widget, a full-width block on pale pink #ffccff with 10px side padding and a 1px black top and bottom rule. Its head row is a mono label line: "FIELD RADIO" at the left, "SIX LISTENING SESSIONS" in the centre on wide screens, and a small live dot with the word "Archive" at the right. Beneath the head, six track rows stack vertically, each row 30px tall on wide screens and separated by a 1px black hairline, laid out as a grid of a 64px square thumbnail placeholder, a flexible title area, a timer, and three 30px controls.

Each thumbnail is a labelled square placeholder with a caption such as "Placeholder: reed bed" and a dashed inner border. The title area shows the track title and its invented makers as one line of 18px medium sans, for example "Salt Pan Letters by Mara Venn, Theo Lindqvist, Ana Ruiz" and five more invented titles in the same pattern: "What the Marsh Keeps", "Stromatolite Lullabies", "Rift Weather", "Slow Metabolism, a Conversation", and "Rest as Return". Because the titles are longer than their column, each title runs as a marquee: the line is duplicated once, the track is twice the content width, and it translates from 0 to minus 50 percent of its own width, linear, looping forever. The loop duration is proportional to the title length at 250ms per character, which in practice lands between about 20500ms and 35250ms for titles of this length; compute it from the actual character count rather than hard-coding one duration for all six. A mask fades the right edge of the title area to transparent over the last 20px. The marquee pauses while the pointer hovers the row and while the row contains keyboard focus.

The timer shows current time, a slash separator, and total time in 12px mono, for example "00:00 / 44:49", with invented totals between 19 and 66 minutes. The controls are play or pause, next track, and a progress bar that spans the row width beneath the title on narrow screens and sits inline on wide screens. Activating play starts an invented clock: the current time advances once per second, the progress bar fills in black over the pink ground, and the play triangle becomes a pause pair. Activating next moves the active state to the following row, resets its clock to zero, and starts it. Only one track is active at a time; the active row title is bold. No audio exists, so the clock is driven by a timer and stops at the invented total, then advances to the next track automatically.

## §4 Archive card grid

The main body of the page is the archive grid: eighteen cards in two columns on wide screens with 20px gutters, one column at or below 840px. Each card is tall, height calc(100vh minus 120px) on wide screens with a sensible minimum so content never clips, overflow hidden, ground filled with its category colour, and laid out as a grid with the media placeholder occupying the upper portion and the caption block anchored at the bottom. Some cards span both columns as full-width features; in the eighteen, make cards 1, 7, and 13 full width and the rest half width, so the rhythm alternates feature, pair, pair, feature.

The caption block of every card contains three lines: the title in bold display type at the extra-medium step, a mono category line such as "MID-TERM PROGRAMMES", and a mono status line such as "APPLY BY 15 NOVEMBER", "ONGOING PROGRAMME", "APPLICATIONS CLOSED", or a place and year such as "HARBOUR CITY, 2025". Above the caption, the media area is a labelled placeholder in landscape ratio for half-width cards and a wide ratio for full-width cards; four of the eighteen cards, numbers 2, 6, 11, and 16, carry video placeholders instead, drawn as a still frame with a centred play triangle, the word "Video" in mono at the top left, and a caption such as "Placeholder: video, flooded greenhouse". Video placeholders reveal with the same opacity fade as image placeholders and never play.

Invent eighteen fictional card titles in the institute register, mixing uppercase programme names and sentence-case exhibition names, for example: "AFTERWILD INDEPENDENT PROGRAMME 2027", "Gardening After the Flood", "Sound Ecologies, Volume Two", "International Residency for Artistic Research 2027", "Situated Ecologies: Exchanging Methods Across Art and Science", "Queer Ecologies: The Unnatural Garden", "NATIONAL RESIDENCY FOR ARTISTIC RESEARCH 2026", "ALTERNATIVE ECOLOGIES POSTGRADUATE PROGRAMME", "Built and Unbuilt: Relational Pedagogies", "Ideas for a River Futurism", "CRYPSIS", "The Listening Affect", "From Flesh to Data", "A Green Jade Lake", "Foodscapes: A Biennale of Eating", "Ecological Practices for Interspecies Care", "Down to Earth: Film Experiences", and "Night Pollinators". Each card is one inert link. On fine-pointer hover the media placeholder fades to 82 percent opacity over 300ms while the caption ground deepens to the category colour at full strength and the caption text stays black; the title does not move, scale, or underline. Placeholder images start at opacity 0 and fade to opacity 1 over 300ms linear as they enter the viewport, once only, in the manner of a lazy-load reveal.

Between the playlist and the grid there is no hero headline and no introductory paragraph; the institute name in the header and the density of the grid carry the page. A single mono line above the grid reads "PROGRAMMES, PROJECTS AND BROADCASTS, 2022 TO 2027" with a count at the right, "18 ENTRIES".

## §5 Footer

The footer is a white block with a 1px black top rule, 10px side padding, and 60px of vertical padding. It is a three-column grid on wide screens: an information column with the wordmark in bold 32px sans and a two-line mono address invented for this build, a social column listing Field Radio, Subscribe, Photo Feed, and Questions as mono links, and a legal column listing Privacy Policy and Terms and Conditions. A bottom row carries the copyright line in 12px mono, "Copyright 2027 Afterwild Institute. All rights reserved.", at the left and a "Back to top" pill at the right. Activating back to top smooth-scrolls to the top over 450ms with the house curve. Footer links brighten to the orange accent on hover over 300ms; the back-to-top pill fills orange over 300ms and its up arrow rises 4px over 200ms. Below 840px the footer columns stack in one column with 30px gaps.

## §6 Page transition behaviour

Navigation links that would leave the homepage are inert in this build, but the page still demonstrates its transition language in two places. Opening the menu panel slides and fades the panel content in, and closing reverses it, both over 300ms with the house curve cubic-bezier(0.8, 0, 0.2, 1). Anchor jumps to the playlist and back to the top animate the scroll position rather than jumping, over 450ms for back-to-top and 600ms for the radio pill anchor, both with the same house curve. While any of these transitions run, a guard class on the body prevents a second transition from starting until the first completes, mirroring a check-then-lock pattern: a control that is already transitioning ignores further activation until its 300ms lock expires.

## §8A Motion Table

Evidence note: durations and easings below were measured in the served stylesheet, in the page scripts, and in a rendered browser capture. The rendered capture confirmed the 300ms linear placeholder fade on twenty-four thumbnails, one 300ms ease pill background change, and five marquee loops between 20500ms and 35250ms. The house timing token is 300ms and the house easing token is cubic-bezier(0.8, 0, 0.2, 1); script timings are multiples of the same 300ms unit. No reduced-motion rules were present in the measured stylesheet, so the reduced-motion column is a required addition for this build, not a measured behaviour. Trust order for every row: rendered capture first, then stylesheet measurement, then script literal.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Loader hold before fade | Fully opaque white sheet, held | 600ms delay, no stagger | Not applicable | Body scroll locked during hold | Vanilla timer; free alternative is the same timer, no library needed | Skip the hold, remove loader immediately |
| 2 | After the hold | Loader opacity | Opacity 1 to 0, then removed | 600ms, delay 0 | Default ease of the fade helper | Scroll restored on completion | Vanilla CSS transition on opacity; free alternative identical | No fade, instant removal |
| 3 | Placeholder enters viewport | Card and thumbnail placeholder opacity | Opacity 0 to 1 | 300ms, delay 0, no stagger, once only | Linear | Triggered by intersection, not scroll position polling | IntersectionObserver; free alternative is the same native observer | Placeholders visible immediately at opacity 1 |
| 4 | Always, looping | Playlist title marquee track transform | TranslateX 0 to minus 50 percent of track width, duplicated content | 250ms per character, about 20500ms to 35250ms per title, infinite | Linear | Independent of scroll; pauses on row hover and focus | CSS keyframes with script-set duration; free alternative identical | Marquee stopped, title truncated with ellipsis |
| 5 | Hover, fine pointer | Pill bar background colour | White or category tint to full category colour | 300ms, delay 0 | Ease | None | CSS transition; free alternative identical | Instant colour change |
| 6 | Hover, fine pointer | Pill right-arrow icon transform | TranslateX 0 to 4px | 200ms, delay 0 | cubic-bezier(0.8, 0, 0.2, 1) | None | CSS transition; free alternative identical | Arrow static |
| 7 | Menu or accordion toggle | Plus icon transform | Rotate 0deg to 45deg while open | 300ms, delay 0 | cubic-bezier(0.8, 0, 0.2, 1) | None | CSS transition; free alternative identical | Instant rotation |
| 8 | Menu toggle at or below 1180px | Navigation panel and category lists, height and opacity | Collapsed to expanded, and reverse | 300ms, delay 0, one category at a time | cubic-bezier(0.8, 0, 0.2, 1) | Panel sits under sticky header, page does not scroll | Vanilla height animation; free alternative is a CSS grid-rows transition | Panel appears and disappears instantly |
| 9 | Hover, fine pointer | Card media placeholder opacity and caption colours | Media opacity 1 to 0.82, caption ground to full category colour | 300ms, delay 0 | Ease | None | CSS transition; free alternative identical | Instant change |
| 10 | Hover, fine pointer | Text links in captions, footer, and lists, colour | Black to orange #ff591c, or to category accent | 300ms, delay 0 | Ease | None | CSS transition; free alternative identical | Instant change |
| 11 | Radio pill activation | Window scroll position to playlist | Current scroll to playlist top minus header height | 600ms, delay 0 | cubic-bezier(0.8, 0, 0.2, 1) | Animated scroll, user input cancels | Vanilla requestAnimationFrame scroll; free alternative is native smooth scrolling with the same duration approximated | Instant jump to playlist |
| 12 | Back-to-top activation | Window scroll position | Current scroll to 0 | 450ms, delay 0 | cubic-bezier(0.8, 0, 0.2, 1) | Animated scroll, user input cancels | Vanilla requestAnimationFrame scroll; free alternative is native smooth scrolling | Instant jump to top |
| 13 | Play activation | Playlist progress bar width and timer text | Progress 0 to 100 percent across invented total, timer counts each second | One tick per 1000ms, total 19 to 66 minutes per track | Linear | Independent of scroll | Vanilla interval timer; free alternative identical | Progress still advances but without smoothing; timer text unchanged |
| 14 | Menu panel open and close on wide screens | Panel opacity and translateY | Opacity 0 and translateY minus 10px to opacity 1 and translateY 0, reverse on close | 300ms, delay 0 | cubic-bezier(0.8, 0, 0.2, 1) | None | CSS transition; free alternative identical | Instant appearance |

Rows 3, 4, and 5 were confirmed in the rendered capture. Rows 1, 2, 8, 11, and 12 come from script literals built on the 300ms unit: loader hold and fade at twice the unit, anchor scroll at twice the unit, back-to-top at one and a half times the unit, slides at one unit. Rows 6, 7, 9, 10, and 14 come from stylesheet declarations with the timing and easing tokens resolved. Row 13 is the demonstration clock specified for this build.

## Responsive

Breakpoints measured in the stylesheet are 1280px, 1180px, 840px, 600px, 480px, and 360px, with orientation variants. Above 1180px the header is three columns, the navigation panel is six columns, the archive grid is two columns, and card titles sit at the 96px step with display type up to 128px. At or below 1180px the navigation panel becomes the single-column accordion, card titles step to 64px, and the playlist timer moves beneath the title. At or below 840px the archive grid becomes one column, card height relaxes to auto with a 70vh minimum, the footer stacks, and card titles step to 48px. At or below 600px the header keeps three columns but the centre pill label shortens to "Menu" only with no category words, side padding stays 10px, and playlist thumbnails shrink to 48px squares. At or below 480px body copy steps to 16px and card titles to 32px. At or below 360px the radio pill label shortens to "Radio" and timers hide their total, showing current time only. A rendered mobile pass at 390px wide showed no horizontal overflow and a very long page, about 13362px tall; preserve that long-scroll character rather than paginating. Portrait orientation at tablet widths uses the one-column grid earlier, at 1180px instead of 840px.

## What does not exist

- No hero headline, hero photograph, or introductory manifesto section; the header, playlist, and grid are the whole opening.
- No working audio, video playback, or media file of any kind; playlist and video surfaces are labelled demonstrations.
- No application form, enrolment flow, checkout, or payment surface; status lines such as "APPLY BY 15 NOVEMBER" are text only.
- No search, filtering, or sorting of the archive grid; the eighteen cards are static in order.
- No sign-in, account area, comments, or newsletter form; subscribe is an inert link.
- No partner or sponsor logo strip, no testimonial block, and no statistics band.
- No dark mode and no theme switcher; the category colour system is fixed.
- No cookie banner was measured; do not add one.
- Inner pages for programmes, projects, and broadcasts do not exist in this build; every card and menu item is an inert fragment link.

## Build

Build one self-contained HTML file with embedded CSS and JavaScript. Define the palette, unit, timing, and easing tokens as root custom properties and reference them throughout. Structure the body as loader, skip link, sticky header with three pills, navigation panel, playlist widget with six track rows, archive grid with eighteen cards, and footer. Write the JavaScript as small modules: a loader timer, a transition lock helper that refuses to start a second transition on an element already transitioning, a menu and accordion controller with aria-expanded, a marquee sizer that sets each loop duration from character count at 250ms per character, a demonstration playlist clock, an intersection observer that fades placeholders in once, and animated anchor scrolling with the house curve. Draw all icons as inline SVG. Keep every placeholder labelled and every invented name consistent with the fictional register above.

## Verify

- The loader holds 600ms, fades over 600ms, and never returns; scrolling is locked only while it is present.
- Header shows three 30px pills in a sticky three-column grid; the menu panel opens as six category columns on wide screens and as a one-at-a-time accordion at or below 1180px, with plus icons rotating 45 degrees over 300ms.
- Six playlist rows show square thumbnails, marquee titles looping between about 20500ms and 35250ms at 250ms per character, mono timers, and a working demonstration clock with only one active track.
- Eighteen archive cards appear in two columns with cards 1, 7, and 13 full width, category grounds in #ff591c, #d92d22, #837870, #ffccff, and #e6e6e6, bold titles, mono category and status lines, and four labelled video placeholders that never play.
- Placeholders fade from opacity 0 to 1 over 300ms linear once when they enter the viewport; pill hovers fill over 300ms ease and arrows shift 4px over 200ms with cubic-bezier(0.8, 0, 0.2, 1).
- Radio pill scrolls to the playlist over 600ms and back-to-top returns over 450ms, both with the house curve, and both jump instantly under reduced motion.
- At 390px wide there is no horizontal overflow, the grid is one column, and the page remains a long scroll.
- No real institute, programme, person, venue, or media name appears anywhere; contact links, if shown, use an address at the afterwild.example domain written mid-sentence so the domain is never sentence-final.
