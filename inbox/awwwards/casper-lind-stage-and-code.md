---
title: Casper Lind — Stage, Light and Code
sourceUrl: https://www.romanjeanelie.com/
siteType: Portfolio
author: tole
tags: portfolio, creative developer, black and red, typography, timeline
---

# Casper Lind — Stage, Light and Code

## Role

You are a front-end developer and motion designer building a single-page personal portfolio for a fictional creative developer. The person in this replica is Casper Lind, an invented former lighting designer and stage performer who now builds interactive websites. Treat every name, studio, client, project, date, place, and line of copy in this specification as fictional placeholder content written for the replica. Do not replace it with real-world names, and do not add biographical claims about any real person.

The reference experience is not a conventional scrolling marketing page. It is a fixed-viewport stage: one full-screen chapter is visible at a time, the page itself does not scroll in the ordinary way, and moving between chapters feels like changing scenes in a theatre. Black fills the frame, signal red carries the voice, white appears where project titles need maximum contrast, and enormous condensed uppercase type does most of the visual work. There are no cards with soft shadows, no pastel gradients, no rounded marketing panels, and no decorative illustration. The drama comes from scale, cropping, timing, and restraint.

## Goal

Build a complete, self-contained portfolio page with four chapters — Home, About, Work, and Contact — presented inside one locked viewport. A visitor should understand within seconds that Casper moved from stage lighting and performance into creative development, should be able to explore a three-step career timeline by hovering, should be able to scan nine selected projects, and should finish at a stark contact chapter with three short outbound labels.

The finished page must work with keyboard navigation as well as pointer and touch input, must remain legible when motion is reduced, and must degrade gracefully on narrow screens with an honest recommendation to use a wider display rather than a broken miniature of the desktop stage. Media must be labelled placeholder boxes, never hotlinked photography.

## Rules

- Use only the fictional copy supplied in this specification. Invented studio names, invented client names, and invented project titles are intentional; keep them.
- Do not add a cookie banner, consent dialog, marketing popup, newsletter modal, chat widget, or age gate. None of those belong in the replica.
- Do not add a conventional top navigation bar, hero photograph, testimonial carousel, pricing table, blog grid, or footer sitemap. The four-chapter stage is the whole structure.
- Keep the viewport locked on desktop: the document does not grow taller than the screen, and chapter changes replace the visible scene instead of scrolling a long page.
- Every image position is a labelled placeholder box with a short caption describing the intended artwork, for example "[Placeholder: project still — red-lit perfume bottle on black]". Do not fetch stock photos.
- Contact details use reserved example addresses only: hello@casperlind.example, with social links pointing to https://social.example/casperlind and https://network.example/in/casperlind.
- Motion timings in the motion table are measured values. Implement those values as written; where a row says "not recorded", choose a sensible implementation but do not present the chosen number as measured.
- Respect prefers-reduced-motion: chapter changes become instant or near-instant fades, blinking indicators stop blinking, and no content depends on animation to become visible.
- Text must never be hidden behind the rotated side menu, and the active chapter must be announced to assistive technology.

# Replica Specification

## §1 Palette and type

The palette is deliberately severe. Measured colours from the reference stylesheet, reduced to the six values that matter for the replica, are:

- Stage black: #000 — the page background, the fixed left margin strip, and the column-wipe overlay used between chapters.
- Paper white: #fff — project titles, timeline event labels, and selected high-contrast text.
- Signal red: #f00 — the default body text colour, the active timeline blocks, the loader cursor block, and the blinking active-menu marker. Red is the voice of the site, not an accent used sparingly.
- Signal green: #00ad4a — a rare secondary signal colour defined in the palette; use it only for a small status dot or a single timeline tick if needed, never as a background wash.
- Signal blue: #1f7bf3 — a rare secondary signal colour defined alongside the green; reserve it for focus outlines if a red outline would be invisible on a red element.
- Deep navy: #082138 — a dark blue defined in the palette variables; it may appear inside placeholder artwork descriptions, but the page chrome itself stays black, white, and red.

Translucent variants exist for layering: white at roughly twenty percent opacity for hairlines and inactive marks, and red at roughly sixty percent opacity for resting timeline blocks that become solid red when active. A light grey near #fff is used for secondary surfaces in the reference variables, but the replica should keep visible surfaces black so the stage effect is not diluted; if a grey is needed for placeholder boxes, derive it from white at low opacity over black rather than introducing a new hue.

Typography uses two characters of type. Display type is a tall, condensed, heavy sans in the spirit of a poster grotesque: uppercase, tight letter-spacing of about -0.025em, line-height between 0.85 and 1.0, and sizes that scale with the viewport so a name can span most of the screen width. The job title sits at roughly 3vw on desktop; the name is several times larger, set in a fluid unit system so it grows with both viewport width and height. Body and interface type is a bold geometric-humanist sans, also mostly uppercase for labels, at a base size near 16 units in the same fluid system, with line-height around 1.1. Menu labels, timeline years, project titles, and contact labels are all uppercase. The only sentence-case text is the About biography paragraph, which should still be set in a strong weight so it reads as a statement rather than an article.

The layout grid is fluid rather than fixed-pixel. A custom viewport unit blends width and height so type scales down on short screens instead of overflowing. On wide screens the grid uses twelve columns with generous outer margins; on narrow screens it collapses toward six columns with small margins. Selection of text is disabled on the stage in the reference; the replica may keep that behaviour for display type but must keep the contact email selectable.

## Global frame and side menu

A fixed black strip runs down the left edge of the desktop viewport, roughly 45 fluid units wide. Inside it, the chapter menu is rotated -90 degrees so the labels read bottom-to-top along the edge. The menu contains four links in this order: CONTACT, ABOUT, WORK, HOME, spaced evenly with gaps of about 30 fluid units, set in bold uppercase at the base interface size. The menu is hidden or translated out of view during the opening moment and then settles into place; its resting transform keeps the rotation while bringing it fully inside the strip.

The active chapter link carries a small marker rendered before the label. When a chapter becomes active, that marker blinks: opacity keyframes over 140ms per cycle, repeated three times, linear easing, ending in its final state. This blink was directly observed in rendered capture on the active menu link, so implement it exactly rather than inventing a softer pulse. Inactive links are dimmer; hovering a link nudges its transform with a fast 100ms ease transition, also directly observed across the menu and project links. Focus states must be at least as visible as hover states: use a white or blue outline offset from the label so keyboard users can track position on the rotated menu.

Chapter changes are covered by a column wipe: a row of black columns, each flexing to an equal share of the width, scaling on the X axis from zero with the transform origin at the left edge of each column. The wipe hides the swap of scenes and gives the page its theatrical curtain rhythm. The exact rendered duration of the full wipe sequence was not isolated in capture, so its timing is listed as not recorded in the motion table; keep it brisk and never let it trap the visitor on a black screen if a script fails.

A small red square motif recurs as a flexible spacer block in the Home and Work chapters on some breakpoints and is hidden on others. Treat it as a compositional counterweight: a solid red rectangle that can stretch to fill leftover space beside the giant type. It carries no text and no interaction.

## §2 Home chapter

The Home chapter is a vertical flex column with small gaps, filling the viewport inside the left margin strip. Near the top, in bold uppercase at about 3vw, sits the job title: "CREATIVE DEVELOPER". Directly beneath it, in the condensed display face at poster scale, the name appears across two lines: "CASPER" then "LIND". Each line sits inside a container with an 800px perspective, which supports a subtle three-dimensional letter or line entrance; letters may rotate in from a slight X-axis tilt as the chapter opens. The precise per-letter timing was not isolated in rendered capture, so entrance choreography beyond the measured values in the motion table is not recorded.

On narrow screens a short notice appears above the title: "For a better experience, please use a desktop". Keep this line; it is part of the reference character and sets honest expectations. It should not block the content beneath it.

Below the name, the chapter presents the career timeline as an interactive strip introduced by the hint "- hover the steps -" in small uppercase. Three steps are labelled CINEMA, THEATRE, and CODE, associated with the years 2011, 2016, and 2022 respectively. Each step is a red block, resting at roughly sixty percent red opacity with white uppercase text, and becoming solid red when active. Hovering or focusing a step activates it, updates an indicator label above the strip, and triggers a short red blink: background colour alternating between translucent and solid red over 300ms, played once, filling forwards. That blink is defined in the stylesheet for the active timeline event, so reproduce the 300ms single-play behaviour.

Beneath the steps, a single line lists previous collaborations in small bold uppercase, separated by slashes: "PREVIOUS COLLABORATIONS: NORTHLIGHT STUDIO / WORKSHOP VANDER / STUDIO KOBALT / MAISON FERRE / BUREAU IMPOSSIBLE". All five studio names are fictional. On short viewports this line may wrap to two lines, but it must never overlap the timeline strip.

## §3 About chapter

The About chapter centres its content horizontally, aligned toward the top, with the same timeline strip anchored along the bottom edge, offset so it begins after the left margin. The heading is a single huge condensed word: "WHO". Under it, a biography paragraph in strong sentence case, constrained to a readable measure, reads:

"Before writing code, I studied light and cameras for the stage, rigging follow-spots and shooting rehearsal films for small touring companies. In 2016 I moved in front of the lights, training as a performer and director, and spent four seasons building shows across three countries, including a one-room adaptation of a harbour-town ghost story and a wordless piece about migrating birds. When the theatres went dark for a season, I taught myself to code at a kitchen table. That is how I learned to make motion with visuals on a screen, the way lighting and staging once did in a room."

The paragraph should reveal as a block or in a few large chunks when the chapter opens; a per-word cascade is not required and its timing is not recorded. The bottom timeline in this chapter mirrors the Home steps, with the indicator label positioned above the line, centred on the active step, in uppercase. The three year markers 2011, 2016, and 2022 sit inside their blocks. Moving between steps here should feel identical to the Home chapter: same translucent resting red, same solid active red, same 300ms blink on activation.

No portrait photograph is required. If a visual anchor is wanted beside the heading, use a labelled placeholder box: "[Placeholder: rehearsal-room portrait — single red practical light, black background]" at a tall aspect ratio, cropped hard against the chapter edge.

## §4 Work chapter

The Work chapter is a flex row with small gaps. The main element is the project list: nine fictional projects, each a large uppercase white title link with a thumbnail placeholder beside or behind it. Titles are left-aligned, stacked from the top, and sized so the full list fits the viewport height on desktop without scrolling. The nine projects, in order, are:

1. Velvet Hour — fragrance launch site. Placeholder: "[Placeholder: project still — red-lit perfume bottle on black]".
2. Harbour Motors — electric car configurator. Placeholder: "[Placeholder: project still — silver hatchback in a dark studio]".
3. Blue Hour Skincare — product storytelling page. Placeholder: "[Placeholder: project still — blue gel texture macro]".
4. Paper Garden — stationery brand experience. Placeholder: "[Placeholder: project still — folded paper flowers, white on black]".
5. Winter Parade — seasonal retail campaign. Placeholder: "[Placeholder: project still — gold confetti over a night street]".
6. Kite & Co — toy brand microsite. Placeholder: "[Placeholder: project still — red kite against a white sky]".
7. Coccinelle Watch — jewellery product page. Placeholder: "[Placeholder: project still — ladybird-red enamel watch dial]".
8. Tribute to Bram — memorial film site. Placeholder: "[Placeholder: project still — empty theatre seat, single spotlight]".
9. Where Is Marta — interactive short-film teaser. Placeholder: "[Placeholder: project still — train window at dusk, red signal light]".

Hovering a project title or its thumbnail is a primary interaction: in rendered capture, hover targets alternated between project titles and their images down the list, confirming both are pointer-sensitive. The title link transform transition is the measured 100ms ease. Any image scale, reveal, or follow-cursor preview beyond that is not recorded; if implemented, keep it subtle, keep the title readable, and disable it for touch and reduced-motion visitors. Clicking a project may open a simple detail overlay inside the stage with the placeholder artwork enlarged, the project name, one sentence of fictional description, and a close control that returns to the list. Detail pages beyond that overlay are out of scope.

A flexible red square spacer may sit beside the list on wide screens and is hidden when space is tight, matching the Home chapter motif.

## §5 Contact chapter

The Contact chapter centres its content both ways, with the block shifted slightly upward from true centre. The heading is two enormous condensed lines: "MEET" and "ME", at roughly a third of the name-title scale, line-height about 0.85, letter-spacing about -0.025em, inside an overflow-hidden wrapper so the lines can slide up into place when the chapter opens. The slide timing is not recorded; keep it in family with the other chapter entrances.

Below the heading, three short uppercase labels act as the only contact routes: "MAIL", "LNKD", and "INSTA". MAIL links to hello@casperlind.example. LNKD links to https://network.example/in/casperlind. INSTA links to https://social.example/casperlind. The abbreviations are intentional and part of the reference character; do not expand them into full brand names. Each label uses the same 100ms ease transform transition on hover and focus as the other links. There is no contact form, no address block, and no map.

## §6 Viewport guards and loading state

Two guard messages exist for unsuitable viewports. If the window ratio is too extreme, a centred message reads "Please adjust your window to enjoy the website". If a phone is held in portrait where landscape is expected, a message reads "Please rotate your device to see the website". These guards overlay the stage rather than replacing the document, and they must disappear as soon as the viewport becomes usable. They are the only full-screen messages besides the loading state.

The loading state is minimal: a small square cursor block, about 19 fluid units, filled solid red, centred or following the pointer while assets settle. There is no percentage counter, no logo animation, and no progress bar in the replica. If loading completes instantly, the block may never be seen; that is acceptable.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals, then general impression. Rows marked "not recorded" were not isolated by any of those sources and must not be quoted as measured.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Chapter becomes active | Active side-menu link marker | Opacity blink, three cycles, ends in final state | 140ms per cycle | linear | Rendered capture, desktop |
| Hover / focus | Menu and project links | Transform nudge | 100ms | ease | Rendered capture, desktop |
| Hover / focus a timeline step | Active timeline block | Background blink between translucent and solid red, once, fill forwards | 300ms | not recorded | Measured stylesheet keyframes |
| Chapter or element fade | Fading panels | Opacity transition | 300ms | cubic-bezier(.445,.05,.55,.95) | Measured stylesheet |
| Chapter or element fade, slower | Fading panels | Opacity transition | 600ms | cubic-bezier(.445,.05,.55,.95) | Measured stylesheet |
| Chapter or element fade, slowest | Fading panels | Opacity transition | 700ms | cubic-bezier(.445,.05,.55,.95) | Measured stylesheet |
| Quick opacity change | Small interface elements | Opacity transition | 100ms | not recorded | Measured stylesheet |
| Pointer feedback | Interactive elements | Opacity and transform transition | 100ms | ease | Measured stylesheet |
| Transform move | Sliding elements | Transform transition | 400ms | cubic-bezier(.215,.61,.355,1) | Measured stylesheet |
| Transform move, long | Sliding elements | Transform transition | 900ms | cubic-bezier(.23,1,.32,1) | Measured stylesheet |
| Transform move, longest | Sliding elements | Transform transition | 1100ms | cubic-bezier(.215,.61,.355,1) | Measured stylesheet |
| Small transform adjustment | Interface elements | Transform transition | 200ms | cubic-bezier(.25,.46,.45,.94) | Measured stylesheet |
| Scripted entrances | Titles, lines, blocks | Tweened transforms and opacity; script literals include durations of 150ms, 200ms, 300ms, 400ms, 500ms, 600ms, 700ms, 900ms, 1000ms, 1400ms, 2000ms, and 2200ms, delays from 100ms to 2000ms, and staggers of 20ms, 40ms, and 100ms | see duration list | power2.out, power3.out, power4.out, expo.out, expo.inOut, power3.inOut, back.out(2) appear as script literals | Script literals only; assignment of each literal to a specific element is not recorded |
| Chapter change | Black column wipe | Columns scale on X from zero, origin left | not recorded | not recorded | Structure measured; timing not isolated |
| Home entrance | Name and job-title lines | Perspective line reveal | not recorded | not recorded | Structure measured; timing not isolated |
| Contact entrance | "MEET ME" lines | Slide up inside overflow-hidden wrapper | not recorded | not recorded | Structure measured; timing not isolated |
| Project hover | Thumbnail placeholders | Any scale or preview reveal beyond the 100ms link transform | not recorded | not recorded | Hover targets confirmed; effect not isolated |
| Mobile chapter motion | All elements at 390x844 | Any animation | not recorded | not recorded | Mobile capture produced no started animation events |

Rendered capture summary for honesty: at desktop size, 26 animation events started — 25 link transform transitions at 100ms ease and one 140ms blink — with the remaining raw events being cancellations. At mobile size, no animation events started. Do not claim mobile motion was verified.

## Responsive

Measured breakpoints in the stylesheet variables are 375px, 540px, 768px, 1024px, 1440px, and 1680px. The fluid unit system is tuned around a 1920x1080 desktop stage and a 390x844 phone stage, blending viewport width and height so type shrinks on short screens.

Desktop, roughly 1024px and wider: full stage behaviour. Rotated side menu in its black strip, four locked chapters, hover-driven timeline, nine-project list fitting one screen, column-wipe chapter changes.

Tablet, roughly 540px to 1023px: keep the locked chapters and side menu if the strip still leaves a usable stage; reduce display type through the fluid unit rather than redesigning. The project list may drop thumbnails to smaller placeholders so all nine titles still fit.

Phone, below roughly 540px: the reference itself recommends a desktop, shows the "please use a desktop" notice, and may show the rotate guard in portrait. The replica should present a simplified stacked version: menu becomes a fixed bottom bar with the four chapter labels in a row, chapters still switch rather than scroll where practical, the name scales to the width, timeline steps become three equal tap targets, and project titles stack with small placeholders. Mobile animation was not recorded in capture, so keep phone motion to the measured 100ms link transition and instant chapter swaps; do not invent a separate mobile choreography and present it as faithful.

At every size, content must not be clipped by the locked viewport: if a short landscape window cannot fit a chapter, allow that chapter alone to scroll internally rather than cutting off the contact labels or the last project.

## What does not exist

- No cookie banner, consent dialog, privacy popup, or marketing modal.
- No top navigation bar, hamburger menu, search box, or language switcher.
- No hero photograph, video background, or illustration set; media is placeholder boxes only.
- No testimonials, client logo wall beyond the one collaborations line, statistics counters, or awards list.
- No pricing, services grid, process section, blog, newsletter form, or footer sitemap.
- No contact form, map, or street address.
- No light theme; the stage is always black.
- No real names, real studios, real clients, or real projects; every proper noun in the copy is fictional.

## Build

Build one self-contained page with semantic landmarks: a nav for the rotated chapter menu, a main region containing four section elements with ids home, about, work, and contact, and headings in a sane order even though display type is huge. Chapter switching can be driven by a small script that toggles the active section, updates the menu marker, moves focus to the chapter heading, and runs the column wipe; anchor links with hash updates keep the back button meaningful. Timeline steps are buttons, not hover-only divs, so keyboard and touch users can activate CINEMA, THEATRE, and CODE. Project titles are links that open the detail overlay; the overlay traps focus while open and returns focus to the title on close.

Implement the fluid unit with CSS custom properties and clamp() so display sizes scale smoothly between the phone and desktop stages. Keep the palette to the six measured colours plus opacity-derived variants. Use system font stacks chosen for character: a condensed heavy sans for display, a bold humanist sans for interface and body. Do not load proprietary fonts and do not name any in the code comments.

Guard messages are overlay elements toggled by matchMedia listeners for extreme aspect ratios and portrait phones. The loading block is a single red square removed once the page is interactive, with a timeout fallback so it can never block the stage.

## Verify

- Open at 1440x900: black stage, rotated menu on the left, "CREATIVE DEVELOPER" above "CASPER LIND", timeline steps visible, collaborations line readable, no page scrollbar.
- Switch through ABOUT, WORK, and CONTACT from the menu and by keyboard: each chapter replaces the previous one, the active marker blinks three times over 140ms cycles, and focus lands on the new heading.
- Hover and keyboard-focus each timeline step: the block turns solid red with a single 300ms blink and the indicator updates.
- Hover every menu and project link: transform feedback completes in 100ms with ease; focus outlines are visible on the rotated menu.
- Confirm all nine fictional projects are listed with labelled placeholder boxes and that no external image is loaded.
- Confirm the contact labels read MAIL, LNKD, and INSTA, pointing only to the reserved example addresses.
- Resize to 390x844: desktop-recommendation notice appears, menu becomes a bottom bar, nothing is clipped, and the rotate guard appears only in the unsuitable orientation.
- Enable reduced motion: blinking stops, chapter changes are instant, and all content is visible without animation.
- Search the finished file for any real-world proper noun, any consent or cookie UI, and any colour outside the measured palette; there should be none.
