---
title: Quillan Voss — A Corkscrew of Type in Blue
sourceUrl: https://www.simonrogers.info/
siteType: Portfolio
author: agot
tags: typographic portfolio, corkscrew animation, serif type, infinite loop, single page
---
# Quillan Voss — A Corkscrew of Type in Blue

## Role
You are a senior front-end engineer building a one-page portfolio for a fictional graphic designer and web developer. You write semantic HTML, modern CSS with custom properties, and a small amount of vanilla JavaScript. No animation library is required: the entire choreography is five CSS keyframe sets selected by viewport aspect ratio, plus a handful of CSS transitions. If you prefer a library, GSAP may drive the same transforms, and the free alternative is plain CSS keyframes exactly as specified here, which is also the preferred implementation because it keeps the loop seamless with no script at all. You do not invent extra pages, project grids, case-study screens, or a contact form. The whole site is one full-viewport stage on which a short biographical text, set line by line, rises forever through three-dimensional space like the thread of a corkscrew.

## Goal
Recreate the reference page's structure, rhythm, palette, typography, and motion as closely as possible while every name, place, employer, date, and sentence is fictional. The fictional person is Quillan Voss, a designer and developer who lives and works in the fictional harbour city of Brindlewick. The page should feel like a printed title page set loose in space: a flat white ground, one saturated blue for every glyph, an old-style serif with old-style numerals, centred lines that enter from below the viewport edge already turned edge-on, rotate open as they climb past the centre, turn away again, and leave above the top edge, replaced endlessly by the next copy of the same text. There is no scrolling, no navigation bar, no photograph, and no button. The only interactive elements are a few inline links inside the moving lines and one email link, and the only way to read comfortably is to watch a line pass through the flat, front-facing moment at the middle of its journey.

## Rules
- One page only, exactly 100vh tall, overflow hidden in both directions. There is no scrollbar and no scroll behaviour of any kind; the document body never scrolls.
- Every name, employer, city, and sentence is fictional and written for Quillan Voss. Do not reuse sentences from any real portfolio. The email address is hello@quillanvoss.example and every employer link points at an example address such as https://harbourlight.example/studio and never navigates to a real service.
- There are no photographs, videos, canvases, illustrations, or placeholder images on this page. The typography is the entire visual content. Do not add a portrait, a logo, or a decorative graphic.
- Prices do not appear on this page at all. If a future editor adds one, it must be written in words, never with a currency symbol.
- Motion values in the motion table are measured values. Implement them exactly; do not round 39000ms to 40000ms, do not shorten the 500ms stagger step, and do not swap the linear easing for an eased curve, because the constant angular velocity is what makes the corkscrew read as a solid rotating object.
- Respect prefers-reduced-motion: the corkscrew stops completely, the three repeated copies collapse to one static copy, and the full text is presented as a calm centred column that can be read and tabbed through. The reference stylesheet contains no reduced-motion block, so this fallback is an addition you must make, labelled as such in the motion table.
- No analytics, no trackers, no third-party embeds, no webfont from a commercial foundry. Use a free old-style serif with the same roles.
- Keep the page fully readable with JavaScript disabled. The animation is pure CSS, so this is automatic; JavaScript, if present at all, only adds the drag-to-pause behaviour described below.
- Links inside moving lines must remain keyboard-focusable, and when a link receives keyboard focus the whole animation must pause so the focused line holds still. This is an accessibility requirement of the replica, stated here so it is not forgotten during the build.

# Replica Specification

## §1 Palette and type
Palette, as CSS custom properties on :root. The measured palette is extremely small: one blue, one white, and a few greys that belong to framework and utility styles rather than to the visible page.
- --blue: #3366FF (the single ink colour; every glyph on the page, body text and links alike; measured in the stylesheet in its short form)
- --white: #FFFFFF (the page background, and reversed text on the rare dark chip)
- --black: #000000 (only in utility styles: progress bar, hover chip text)
- --grey-line: #CCCCCC (hairline rules and disabled utility states)
- --grey-mid: #999999 (rule background in utility styles)
- --slider-blue: #3498DB (a component-library blue that ships in the bundle but is not used by the visible page; define it only if you also ship the unused component styles, otherwise omit it and note the omission)
- --error-ink: #47494E and --error-grey: #7F828B on --error-paper: #F7F8FB (framework error-page colours, never visible on the portfolio itself; listed so a colour audit of the bundle reconciles, not to be used in the design)
The visible design therefore uses exactly two colours: #3366FF on #FFFFFF. Do not introduce a secondary accent, a tint for links, or a grey for dates. Dates are distinguished by italic, employers by being links, and the person's name by letter-spacing, never by colour.

Typography: one family does everything. The measured design sets the whole page in an old-style serif in the spirit of a Caslon revival, with a second, quirkier serif face declared for the moving list itself. Do not load either real commercial face. Use one free old-style serif for both roles, for example EB Garamond or Newsreader, with Georgia, serif as the fallback stack, and keep the two-role structure in the CSS so a future editor can split them again.
- Base size steps with viewport width: 14px at 767px and below, 16px from 768px to 1023px, 18px from 1024px to 1699px, 20px at 1700px and above. Line-height 1.3 for the moving list, 1.35 for the document base. Letter-spacing 0.01em throughout.
- The moving lines themselves are sized by viewport height and aspect ratio, not by the base size: 2vh in the narrowest band, then 2.5vh, 3.5vh, 4vh, and 4.5vh in the widest band (exact bands in section 3). At a 1920 by 1000 viewport the lines are therefore 40px; at 390 by 844 they are about 17px.
- Old-style numerals are mandatory: font-variant-numeric oldstyle-nums and font-feature-settings "pnum", "onum" on the list, so the years in the employment dates sit on the baseline with ascenders and descenders like lowercase letters.
- The person's name is set in capitals with letter-spacing 0.05em, using a dedicated class. One employer name also uses that class for its first word.
- Dates are italic, same size, same colour. A small-caps utility class with font-feature-settings "smcp" exists in the stylesheet; keep it available even if the fictional copy uses it only once.
- Weight is 400 everywhere on the visible page. A 500 weight exists in the font declarations and in the unused navigation styles; do not bold anything in the moving text.
- Antialiased rendering: -webkit-font-smoothing antialiased on the root.

Layout constants: the stage is the full viewport, 100vh tall and 100 percent wide. The list is position relative to that stage, overflow hidden, white-space nowrap, text-align center, and perspective 50vh, which is the single most important layout value on the page because it decides how violent the foreshortening looks. Each line is position absolute, top 0, width 100 percent, backface-visibility hidden, transform-style preserve-3d, and starts at translateY(100vh) before its animation takes over. Page-margin custom properties exist in the bundle (1.5em desktop and tablet, 1em phone) together with a grid-column system of 12, 18, 21, and 24 columns depending on width, but the visible page does not use the grid; record the variables, do not build a grid layout from them.

## §2 The stage
The body carries a background-colour class and the measured rule sets background-color #FFFFFF and color #3366FF with the colour marked important. The content wrapper and every ancestor up to the html element are height 100 percent, so the stage fills the viewport with no margin and no padding anywhere. There is no header, no footer, and no navigation on the rendered page, even though navigation styles ship in the bundle (a fixed bar with left, middle, and right groups, mix-blend-mode difference, z-index 102). Those styles belong to other routes of the reference site. Do not render a navigation bar in this replica; section 7 records it under what does not exist. The stage must not scroll, must not show a scrollbar, and must clip lines cleanly at all four edges. Because each line is width 100 percent and centred, long lines in narrow viewports are clipped symmetrically on both sides rather than wrapping; white-space nowrap guarantees this, and it is part of the design, not a bug to fix.

## §3 The corkscrew list
The entire content is one unordered list of 78 list items: the same 26-line text repeated three times, end to end, with no separator. Each of the 26 lines is one item. Blank lines are empty items, and they matter as much as the words because they set the rhythm of the screw. One copy reads, with fictional copy written for this replica:
1. QUILLAN VOSS is a designer and developer who (name in capitals, letter-spacing 0.05em)
2. lives and works in Brindlewick. Engaged in
3. the fields of editorial, publishing, fashion, music
4. and art, his work has been recognised by
5. publications and institutions internationally…
6. (blank)
7. †
8. (blank)
9. Harbourlight Studio (a link)
10. March 2020 – June 2023 (italic)
11. (blank)
12. The Loom Room / Fenwick Type Foundry (two links separated by a slash)
13. January 2018 – February 2020 (italic)
14. (blank)
15. Velvet Static Magazine (a link)
16. May 2016 – December 2017 (italic)
17. (blank)
18. NORTHLIGHT Studio (first word letter-spaced, whole line a link)
19. August 2015 – April 2016 (italic)
20. (blank)
21. @
22. (blank)
23. hello@quillanvoss.example (a mail link, shown in full)
24. (blank)
25. ¶
26. (blank)
Then the identical 26 lines again, then a third time. The dagger, the at sign, and the pilcrow each sit alone on their own line as typographic ornaments marking the three movements of the text: biography, employment, contact. Keep them. The ellipsis at the end of line 5 is a single ellipsis character, not three full stops. The date ranges use an en dash with spaces around it.

Each item runs the same 39000ms linear infinite animation, offset by a per-item delay that steps by exactly 500ms: item 1 has delay -21500ms, item 2 has -21000ms, and so on through item 44 at 0ms, item 45 at 500ms, up to item 78 at 17000ms. Negative delays mean most lines are already mid-journey on first paint, so the screw is fully formed the instant the page loads, with no empty stage and no entrance sequence. Because 78 items times the 500ms step equals 39000ms, the delay ladder exactly fills one animation period, which is why the loop is seamless: as one copy finishes, the next copy is precisely where the first began. If you generate the delays in a loop, generate all 78 values from the formula delay = -21500ms + (index - 1) * 500ms and write them as explicit nth-child rules or inline custom properties, so the values can be audited in the stylesheet.

Which keyframe set an item uses depends only on the viewport aspect ratio, chosen by five media queries:
- Aspect ratio up to 2/3 (tall phones): font-size 2vh, keyframes corkscrew-a.
- Aspect ratio from 2/3 to 1/1: font-size 2.5vh, keyframes corkscrew-b.
- Aspect ratio from 1/1 to 3/2: font-size 3.5vh, keyframes corkscrew-c.
- Aspect ratio from 3/2 to 2/1 (most laptops and desktops): font-size 4vh, keyframes corkscrew-d.
- Aspect ratio from 2/1 upward (ultrawide): font-size 4.5vh, keyframes corkscrew-e.
All five sets run 39000ms linear infinite. They differ in how far the line travels and how many degrees it turns, so that the apparent pitch of the screw stays readable at every shape of window. The exact transforms are given in the motion table; implement all five, because resizing the browser across a band boundary must visibly change the screw's travel and rotation, and a verifier will resize to check.

## §4 Links inside the moving text
Four employer lines and the email line are links. Measured link styling is minimal: text-decoration none, colour inherit in every state including hover and active, so a link is indistinguishable from plain text until the pointer is over it, and even then the colour does not change. The only hover affordance in the bundle is a rule for a button inside a link, which inverts to background #FFFFFF and colour #000000; the visible page has no such button, so in practice links give no visual hover feedback at all. Keep this restraint, but add a cursor pointer and, for keyboard users, a visible focus outline in #3366FF offset by 2px, plus the pause-on-focus behaviour from the rules. Employer links point at example addresses: https://harbourlight.example/studio for the first, https://loomroom.example and https://fenwicktype.example for the pair on line 12, https://northlight.example for the fourth. The email link is a mailto to hello@quillanvoss.example and displays the address itself as its text. Because backface-visibility is hidden, a link is only visible, and only sensibly clickable, during the front-facing half of its rotation; do not try to make the back-facing half clickable.

## §5 Drag to pause
The stylesheet contains one interaction class: a dragging class that sets animation-play-state paused on the list items. The replica implements it as follows. Pressing and holding anywhere on the stage, with mouse or touch, adds the dragging class and freezes every line exactly where it is; releasing removes the class and the screw resumes from the frozen positions with no jump, because pausing a CSS animation preserves its current time. While frozen, the cursor changes to grabbing; at rest it is grab, signalling that the stage can be held. Do not implement drag-to-scrub, inertia, or velocity: the measured design only pauses. A short press that does not move must not trigger any link underneath, so suppress the click that follows a hold longer than 250ms. Keyboard equivalent: holding the space bar while the stage is focused pauses in the same way, and focus inside any link pauses automatically as required in section 4. Reduced motion: the stage is already static, so dragging does nothing and the cursor stays default.

## §6 Utility and framework styles in the bundle
A faithful audit of the reference bundle finds styles that never render on this page, and the replica should know about them without necessarily shipping them. A top progress bar: position fixed, height 2px, background #000000, z-index 999999, transition width 100ms and opacity 400ms, with a failed state in red. A lazy-image fade: opacity 0 while loading, opacity 1 when loaded, transition opacity 250ms ease-out. A document colour transition: the root transitions color over 1000ms ease, which would animate a theme change if one existed. A slider component with rail #CCCCCC, process bar #3498DB, and a tooltip that fades with transition all 300ms. An error page in #47494E and #7F828B on #F7F8FB. None of these are visible on the portfolio. The motion table lists the progress bar, lazy fade, colour transition, and tooltip fade as CSS-measured rows for completeness, clearly marked as not rendered, so that the measured census reconciles; you may omit the components themselves. What you must not do is invent visible UI to justify them.

## §7 What the page withholds
The restraint is the design. There are no project thumbnails, no client logos, no portrait, no social icons, no menu, no language switcher, no dark mode, and no footer. A visitor who wants the work must use the email link or follow an employer link. The replica keeps exactly this withholding: if a reviewer asks where the portfolio pieces are, the answer is that the page is a title page, not a gallery, and section 8A plus the corkscrew are the whole experience. Do not add a scroll hint, a loading screen, or an intro overlay; the screw is already turning on first paint because of the negative delays, and any overlay would break that first impression.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. Capture disclosure: the standard load-and-scroll capture variant, desktop viewport 1920 by 1000, recorded 78 genuine Animation-domain events and no artefacts. Every event was the same animation, corkscrew-d, at 39000ms linear, one per list item, with delays spanning -21500ms to 17000ms in 500ms steps, exactly matching the stylesheet ladder; rendered easing and declared easing agree, both linear, with no rendered-versus-declared difference to record. The corkscrew-d set was the one rendered because 1920 by 1000 falls in the 3/2 to 2/1 aspect band; the other four sets are CSS-measured from their media queries and were not triggered during capture. No video, canvas, spinner, skeleton, consent, or player artefacts were present; the page contains no video or canvas element at all. The script bundle is a Vue and Nuxt application; a grep of the chunks found no duration, ease-array, stagger, or spring literals for this page, so there are no JS-measured rows. Library for every row: none, plain CSS; free alternative if a library is insisted on: GSAP with a linear ease and the same transforms, though CSS is preferred. Reduced-motion fallback for every row: animation removed, one static copy of the 26 lines shown as a centred column, all links reachable, no pause interaction needed. The reference stylesheet has no reduced-motion block and no reduced-motion custom-property redefinitions, so this fallback is specified by the replica, not measured.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Each of 78 list items, on load, aspect 3/2 to 2/1, font-size 4vh | transform rotateY(90deg) translateY(120vh) rotate(10deg) at 0 percent, rotateY(-12.5deg) translateY(30vh) rotate(10deg) at 25 percent, rotateY(-115deg) translateY(-60vh) rotate(10deg) at 50 percent, rotateY(-217.5deg) translateY(-150vh) rotate(10deg) at 75 percent, rotateY(-320deg) translateY(-240vh) rotate(10deg) at 100 percent | 39000ms, infinite, per-item delay -21500ms to 17000ms, stagger step 500ms | linear | CDP-rendered, 78 events |
| 2 | Each list item, aspect up to 2/3, font-size 2vh | transform rotateY(90deg) translateY(110vh) rotate(5deg) → rotateY(-150deg) translateY(-70vh) rotate(5deg) | 39000ms, infinite, same delay ladder | linear | CSS-measured |
| 3 | Each list item, aspect 2/3 to 1/1, font-size 2.5vh | transform rotateY(90deg) translateY(120vh) rotate(10deg) → rotateY(-180deg) translateY(-100vh) rotate(10deg) | 39000ms, infinite, same delay ladder | linear | CSS-measured |
| 4 | Each list item, aspect 1/1 to 3/2, font-size 3.5vh | transform rotateY(90deg) translateY(120vh) rotate(10deg) → rotateY(-270deg) translateY(-190vh) rotate(10deg) | 39000ms, infinite, same delay ladder | linear | CSS-measured |
| 5 | Each list item, aspect from 2/1, font-size 4.5vh | transform rotateY(90deg) translateY(120vh) rotate(10deg) → rotateY(-390deg) translateY(-290vh) rotate(10deg) | 39000ms, infinite, same delay ladder | linear | CSS-measured |
| 6 | Whole list, pointer held down on stage | animation-play-state running → paused on every item, positions frozen, resume on release with no jump | instant state change, held for the duration of the press | not applicable | CSS-measured |
| 7 | Whole list, keyboard focus enters a link | animation-play-state running → paused until focus leaves the list | instant state change | not applicable | Replica requirement, not measured |
| 8 | Root element, colour change if a theme ever toggles | color crossfade | 1000ms, delay 0ms | ease | CSS-measured, not rendered |
| 9 | Lazy image utility, load complete | opacity 0 → 1 | 250ms, delay 0ms | ease-out | CSS-measured, not rendered |
| 10 | Top progress bar utility, route change | width 0 → 100 percent, opacity 1 → 0 | width 100ms, opacity 400ms, delay 0ms | default ease, not stated | CSS-measured, not rendered |
| 11 | Slider tooltip utility, hover | opacity 0 → 1, all properties | 300ms, delay 0ms | default ease, not stated | CSS-measured, not rendered |

Scroll behaviour summary: there is no scrolling. The document is exactly one viewport tall, overflow hidden, and the capture's scroll steps moved nothing; body scroll height at the mobile viewport equalled the viewport height exactly. The only motion is the infinite corkscrew, the pause interaction, and the unrendered utility transitions. Nothing is pinned, scrubbed, or parallaxed, and the native scrollbar never appears.

A note on reading the screw: because backface-visibility is hidden, each line is visible only while its rotateY is between -90deg and 90deg, roughly the middle portion of its journey, and it is perfectly flat and legible only near rotateY 0deg, which for corkscrew-d happens a little before the 25 percent keyframe, when translateY is near 40vh. The constant 10deg rotate in every keyframe of sets b to e, and 5deg in set a, tilts the whole screw so lines climb diagonally rather than straight up. Preserve both details; removing the tilt or showing backfaces destroys the effect.

## Responsive
Mobile was captured directly: at 390 by 844 the page showed no horizontal overflow, scroll width equalled inner width at 390px, body scroll height equalled 844px, and there is no h1 element to measure. The aspect ratio at that size is below 2/3, so corkscrew-a applies with font-size 2vh, about 17px, and the gentler 5deg tilt and 240deg total turn. Width breakpoints for the base size are 767px, 1023px, and 1699px as listed in section 1, but the visible line size is governed by the five aspect-ratio bands, so a short wide window and a tall narrow window of the same width show different screws. Test at minimum: 390 by 844 (set a), 768 by 1024 (set b), 1200 by 1000 (set c), 1920 by 1000 (set d, the captured band), and 2560 by 1080 (set e). At every size the stage must fill the viewport exactly, lines must clip symmetrically, and no scrollbar may appear. Touch: press-and-hold pauses, as in section 5; there is no swipe gesture. Long lines will clip on narrow screens; that is measured behaviour, and the fictional copy above is written to the same line lengths as the reference so the clipping matches.

## What does not exist
- No navigation bar, header, footer, menu, or logo, despite navigation styles shipping in the bundle for other routes.
- No photographs, videos, canvas, WebGL, or placeholder boxes; the page is type only.
- No project grid, case studies, client list beyond the four employer lines, testimonials, or awards section.
- No contact form, newsletter signup, cookie banner, chat widget, or social icons.
- No dark mode or theme toggle, even though the root colour transition would animate one.
- No loading screen, intro animation, or entrance sequence; negative delays mean the screw is mid-turn on first paint.
- No scrolling, scroll hint, or scrollbar at any viewport size.
- No slider, progress bar, or lazy images on the rendered page; those are bundle utilities only.

## Build
Single HTML file with embedded CSS and a small script, or a static project with one stylesheet and one script; either is acceptable. Semantic structure: a main landmark containing one unordered list of 78 items, generated from the 26-line copy repeated three times, with the name span, italic date spans, and links marked up as described. Generate the delay ladder from the formula in section 3 and emit it as nth-child rules so the values are auditable. Define the palette as custom properties, set perspective 50vh on the list, backface-visibility hidden and preserve-3d on items, and write all five keyframe sets with their aspect-ratio media queries exactly as tabled. The script only toggles the dragging class on pointer down and up, suppresses the click after a hold over 250ms, and pauses on focus within the list; guard nothing behind the script, because the animation must run with JavaScript disabled. Add the reduced-motion media query that removes the animation, hides two of the three copies, and restacks the remaining 26 lines as a static centred column with normal wrapping allowed. Keep the email and employer links at example addresses exactly as written in section 4.

## Verify
- Load at 1920 by 1000: the stage is white, every glyph is #3366FF, lines climb diagonally while rotating, the screw is already fully formed on first paint, and no scrollbar appears.
- Time one line: a full cycle takes 39000ms, neighbouring lines are offset by 500ms, and the pattern repeats seamlessly with no visible jump or empty gap.
- Press and hold: every line freezes instantly; release and motion resumes from the frozen positions. Tab to a link: the screw pauses and a focus outline is visible.
- Resize through 390 by 844, 768 by 1024, 1200 by 1000, 1920 by 1000, and 2560 by 1080: line size steps through 2vh, 2.5vh, 3.5vh, 4vh, and 4.5vh, travel and rotation change per band, and nothing overflows.
- Check the type: old-style numerals in the dates, letter-spaced capitals for the name, italic dates, dagger, at sign, and pilcrow each alone on a line, three identical copies of the 26 lines.
- Enable reduced motion: one static copy, fully readable, links tabbable, no rotation.
- Disable JavaScript: the corkscrew still turns and all copy is present; only hold-to-pause is absent.
- Colour-pick the text and background: exactly #3366FF on #FFFFFF, with no other visible colour anywhere.
- Confirm no currency symbols anywhere and every external-looking link ends at an example address.
