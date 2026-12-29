---
title: Flicker and Flint Creative Studio
sourceUrl: https://glitchandgrit.com
siteType: Agency & Studio
author: tole
tags: creative-studio, portfolio, split-screen, scroll, film
---

# Flicker and Flint Creative Studio

## Role
You are a front-end developer and interaction designer recreating a single-page creative-studio homepage as a polished, self-contained web page. Work from this specification alone. Every name, project, client, and line of copy below is fictional and is the copy to use; do not substitute real company names, real project names, real people, or real contact details.

## Goal
Build a full-viewport, split-screen portfolio homepage for a fictional creative studio that blends artistry with strategy across brand identity, content and marketing, web and digital work, and film. The page is not a conventional scrolling document with stacked sections. It is a fixed stage: fourteen full-screen projects are layered on top of one another, each split into a left and a right visual half, and scrolling scrubs a wipe transition from one project to the next, looping back to the first at the end. A short loader sequence types and then flies the two halves of the studio wordmark into a fixed bottom navigation bar, while three quiet frame links — Work, Info, Contact Us — sit in a fixed top row. Everything must feel bold, graphic, and filmic: enormous uppercase project titles centred over moving-image halves, tiny semibold labels, cream and black grounds, and one fresh green accent used sparingly.

## Rules
- Use only the fictional brand, projects, and copy in this specification.
- Media must be labelled placeholder panels with descriptive labels, never hotlinked images, stock photography, or embedded third-party video. A placeholder may use flat colour, a simple drawn pattern, and a caption such as "Placeholder film — left half, running campaign".
- Links and email addresses, where needed, must use the .example suffix only, for example hello@flickerandflint.example and https://flickerandflint.example/work.
- Do not add a cookie banner, consent popup, newsletter popup, chat widget, pricing table, blog feed, testimonial carousel, or footer sitemap; none of those belong to this homepage composition.
- Motion must follow the measured timings in the motion table. Scroll-scrubbed movement has no fixed millisecond duration; tie it to scroll progress instead of inventing one. Where a timing is marked not recorded, keep the effect simple and do not claim a measured duration.
- Respect reduced-motion preferences: with reduced motion on, skip the loader flight, show the first project immediately, replace scrubbed wipes with simple cross-fades or instant changes, and stop placeholder motion.
- Keep keyboard focus visible, keep the burger control a real button with an expanded state, make the mobile menu closable with the same control and with the Escape key, and give every project link a clear accessible name.
- Only the active project may receive pointer events; inactive layered projects must be hidden from assistive technology as well as from clicks.

# Replica Specification

## §1 Palette and type
Use at most these measured colours, and no others as literal colour values:
- Black for dark grounds, primary text on cream, and one loader half: #000
- Warm cream for the light ground, text on dark, and the other loader half: #fffbf6
- Fresh studio green for the brand accent, active states, and small highlights only: #9be187
- Pale card grey-cream for quiet placeholder panels and form fields: #f5f4f2
- White for text and placeholder detail over imagery: #fff
- Soft charcoal for secondary text and hairlines on light grounds: #222

Tints and translucency may be derived from these with opacity or colour mixing; do not introduce further hues. The overall impression is black and warm cream in equal halves, with the green appearing as punctuation rather than as a wash. Avoid gradients except a very subtle neutral darkening at the foot of a visual half if a label needs legibility.

Typography is by character, not by named proprietary face. One clean grotesque sans carries the whole page. Display project titles are weight 900, uppercase, letter-spacing about -0.05em, line-height about 0.8, and fluid up to roughly 16rem on wide desktop, stepping down to about 8rem at tablet width and about 6rem on small phones. The wordmark and section headings use the same sans at weight 900, uppercase, letter-spacing about -0.035em, line-height about 0.925, up to roughly 4.5rem before fluid scaling. Body and navigation text are weight 600, letter-spacing about -0.035em, line-height about 1.125, fluid between about 14px and 24px for the main size, about 20px for the large label size, and about 12px for the small label size. Category labels and frame links are uppercase at the large or main size, never letterspaced wide; the tight tracking is part of the identity. There is no serif and no monospace voice on this homepage.

Layout constants measured from the reference: a twelve-column feeling grid with a 1rem gutter, fluid side margins between about 1rem and 1.5rem, a maximum site width of about 2000px, square corners everywhere, and no drop shadows. Depth comes from layering, clipping, and blend modes, not from elevation.

## §2 Loader
On first load, scroll is locked and a fixed loader covers the viewport above everything. Its background is two vertical halves, left and right, each half the viewport width, one cream and one black or the inverse of the stage beneath. In the centre sits the split wordmark: the word FLICKER on one side, an ampersand, and the word FLINT on the other, initially set large. The two words reveal letter by letter as if typed, the centred lockup shifts slightly left, then each word flies outward and downward to the exact position it will occupy in the bottom navigation bar while shrinking to navigation size. As the words land, the two loader halves slide away vertically in opposite directions — the left half up, the right half down — revealing the first project already in place, the real navigation fades in, and the loader fades out and stops receiving pointer events. Scroll is then released. The whole sequence is described with measured timings in §8A; do not add a percentage counter, a progress bar, or a spinning logo, because none exists here. If the visitor prefers reduced motion, or if scripting fails, the loader must not trap the page: show the first project and navigation directly.

## §3 Fixed frame: top links and bottom navigation
Two fixed layers frame the stage and stay put while projects wipe beneath them, both using difference blending so their text inverts against light or dark imagery and remains legible over either half.

The top frame is a full-viewport fixed layer that itself ignores pointer events, with a single row of three links across the top in a three-column grid: Work at the left, Info in the centre, and Contact Us at the right, each uppercase, weight 600, with generous invisible padding around the word so the tap target is larger than the text. The link for the current page is fully opaque and its siblings sit at about forty percent opacity, returning to full opacity on hover; that dimming transition is measured in §8A. Links point to fictional .example addresses only.

The bottom navigation is fixed to the bottom edge, also difference-blended, laid out as a grid with a narrower left column, a wide centre, and a narrower right column. The centre carries the split wordmark lockup — FLICKER, ampersand, FLINT — as a home link with an accessible label such as "Flicker and Flint, home". The wordmark is uppercase and, at rest in the bar, sits at main text size rather than display size; its large form belongs only to the loader. On narrow screens the grid simplifies to two columns and a burger control appears: three thin horizontal lines, each about 1px tall with roughly 0.45rem of space above and below, inside a touch area at least 4rem tall. There is no row of section links inside the bottom bar itself; navigation lives in the top frame on desktop and behind the burger on mobile.

## §4 The split-screen project stage
Beneath the frame, the project stage is fixed to the viewport at full height, using small-viewport-height units so mobile browser chrome does not crop it. Fourteen projects are layered absolutely over one another in order, each filling the stage, each initially ignoring pointer events except the active one. Scrolling does not move the stage; instead, an invisible column of scroll triggers, one viewport tall per project plus a shorter final trigger of about three quarters of a viewport, drives the transitions, and the total scroll length is roughly one hundred viewport heights per project plus about seventy-five. At the end of the sequence the first project is cloned after the last so the loop wraps seamlessly back to the beginning without a jump or a visible rewind.

Each project is a two-column grid with no gap: a left visual half and a right visual half, each a full-height placeholder panel. In the reference these halves are mostly moving image, with a few still images; here each half is a labelled placeholder, for example "Placeholder film — left half" and "Placeholder film — right half", using flat colour from the palette, a simple drawn motif, and a small caption in a corner. Alternate the tonal balance from project to project — dark left and light right, then light left and dark right, occasionally the green as one half — so the wipe between projects always has contrast to reveal. Placeholder panels cover their half completely with no letterboxing and no rounded corners.

Centred over the split, above the visuals, sits the project content: a column, centred both ways on desktop, containing the category labels, the enormous title, and a View full project button. The title is capped at about twelve characters per line, centred, uppercase, weight 900, and may wrap to two or three stacked lines; it is the largest thing on the page and should nearly touch the edges of the viewport on wide screens. Category labels sit above or below the title as a short stacked or inline list of two or three disciplines, for example "Brand & Identity" and "Content & Marketing", at large label size, weight 900, uppercase. The button is a plain text button reading "View full project" with a small arrow glyph in a clipped square beside it; it has no filled pill background at rest. The content block is duplicated in effect across the two halves during transitions — the left portion of the content is clipped to the left half and the right portion to the right half — so that as the wipe travels, the title appears to be sliced by the centre seam. Implement that slicing with clipping on two copies of the content, or an equivalent technique, keeping only one copy exposed to assistive technology.

The fourteen fictional projects, in order, with their category labels, are:
1. Petal and Post Full-Service — Brand & Identity; Content & Marketing.
2. North Table London — Content & Marketing; Web & Digital.
3. Model Works for Business — Content & Marketing; Web & Digital.
4. Living Craft Series — Film & Documentary.
5. Harbour Talent Agency — Content & Marketing; Brand & Identity.
6. Planet Meadow — Film & Documentary.
7. Meadow Ledger — Web & Digital; Content & Marketing; Brand & Identity.
8. Strider Running — Content & Marketing; Brand & Identity.
9. Riverbend Film Festival — Film & Documentary; Content & Marketing; Brand & Identity.
10. Meadow Arcade — Content & Marketing; Web & Digital.
11. Apex Running — Content & Marketing; Web & Digital.
12. Stadium App — Content & Marketing.
13. Fairway Footwear — Brand & Identity; Film & Documentary.
14. Mill and Oak — Content & Marketing; Film & Documentary.

Each project links to a fictional .example address such as https://flickerandflint.example/work/petal-and-post. Activating a project would, in the reference, play a split exit in which the two visual halves slide outward to opposite edges while the content halves follow; in this single-page replica the link may simply be present and focusable, and if a transition is implemented it must use the measured page-transition timing in §8A and must not strand the visitor on a blank stage.

## §5 Scroll behaviour and project transitions
Scrolling is smooth and eased rather than native-stepped, with the smoothing duration not recorded; keep it gentle and never let it fight the visitor's input or delay the wipe noticeably. As each scroll trigger crosses the centre of the viewport, the incoming project wipes in over the outgoing one in a mirrored split: the incoming left half is revealed by a clip that opens from the bottom edge upward, while the incoming right half is revealed by a clip that opens from the top edge downward, so the two halves arrive from opposite directions and meet at the centre seam. Inside each half, the placeholder artwork counter-moves vertically by about a fifth of its height, settling to rest as the wipe completes, which gives the halves a parallax drift against their clipping windows. The outgoing halves drift the opposite way. The content follows the same mirrored logic: the incoming left content is clipped open from below and the incoming right content from above, the incoming content blocks travel from about thirty viewport heights away — the left block rising from below, the right block descending from above — and the outgoing blocks leave by the reverse paths. All of this is scrubbed directly to scroll position, easing only in the sense that the content blocks accelerate out and decelerate in; there is no fixed millisecond duration for a wipe, and reversing the scroll reverses the wipe exactly. Only the active project and its immediate neighbours are visible and, where placeholder motion exists, playing; distant projects are hidden so the stage stays performant. When the final trigger passes, the scroll position wraps by one full loop length to the cloned first project, so the visitor can scroll forever in one direction.

## §6 Mobile menu and contact form
On narrow screens the burger control in the bottom bar opens a full-screen fixed menu overlay above the stage but below the loader, with its own internal scrolling and no visible scrollbar. The overlay ground is cream with black text, or black with cream text; keep it flat, with no imagery. Inside, the same three destinations — Work, Info, Contact Us — appear as large stacked links at heading size, followed by a compact contact form with two fields, Name and Email Address, and a submit button. Fields are plain: a label above or inside the field, a hairline underline or pale card-grey fill, square corners, and main-size semibold text. On submission the form is replaced in place by a short confirmation, "Thank you! Your submission has been received!", and a failure state reads "Oops! Something went wrong while submitting the form." In this replica the form must not send anything anywhere; prevent submission, show the confirmation state, and keep the entered values out of any network request. The burger lines animate into a close mark as the menu opens: the middle line fades while the outer lines rotate to plus and minus forty-five degrees, and the overlay fades in; timings are in §8A. Closing returns focus to the burger control.

## §7 Hover and micro-interactions
Hover behaviour is quiet and mechanical. On the View full project button, and on any link carrying the arrow, the arrow slides out of its clipped square in the direction it points while a second identical arrow slides in from the opposite side, so the glyph appears to pass through the box; the container also fades and settles from a slight offset. Buttons transition opacity, border colour, text colour, and background colour together, and a hovered primary button may drop to about thirty percent opacity rather than changing hue. Top frame links fade between forty percent and full opacity as described in §3. Where a list of links is hovered as a group, the non-hovered siblings dim to about forty percent while the hovered item stays full. Placeholder artwork inside a hovered card-style link may scale to about one hundred and ten percent inside its clipping window. None of these hovers may move layout, change the size of the stage, or trigger a project change; the project only changes by scrolling. Touch devices get no hover-only information: every label and button is visible and tappable without hovering first.

## §8A Motion Table
Live animation capture was recorded on desktop (1440×900) and mobile (390×844): the capture emitted genuine animation-started events for the project button wrapper's opacity fade on both viewports (row marked "live capture" below). The remaining timings are measured from the homepage's own styles and scripts; the scroll-scrubbed sequences produced no fixed-duration capture events, so their fixed duration stays not recorded rather than estimated.

| Element | Trigger | Effect | Duration | Easing |
|---|---|---|---|---|
| Loader wordmark words | Load, after a short delay | Each word reveals letter by letter, typed in place | 800ms, after a 300ms delay | Linear |
| Loader centred lockup | Load | Lockup shifts left by about 1.25rem | 1200ms | power3.inOut |
| Loader words to navigation | Load sequence | Each word flies to its bottom-bar position | 950ms | expo.inOut |
| Loader wordmark size | Load sequence | Wordmark shrinks from display size to navigation text size | 900ms | expo.inOut |
| Loader background halves | Load sequence | Left half slides up out of view, right half slides down | 1000ms | expo.inOut |
| Bottom navigation | Loader finish | Fades from transparent to opaque | 400ms | power2.inOut |
| Loader layer | Loader finish | Fades out and stops receiving pointer events | 400ms | power2.inOut |
| Project visual halves | Scroll | Mirrored clip wipe, left opening upward, right opening downward | Scrubbed to scroll; fixed duration not recorded | Linear with scroll |
| Placeholder artwork inside halves | Scroll | Counter-drift of about twenty percent of half height, settling to rest | Scrubbed to scroll; fixed duration not recorded | Linear with scroll |
| Project content halves | Scroll | Mirrored clip wipe matching the visual halves | Scrubbed to scroll; fixed duration not recorded | Linear with scroll |
| Incoming content blocks | Scroll | Left block rises from about 30vh below, right block descends from about 30vh above | Scrubbed to scroll; fixed duration not recorded | power2.out character |
| Outgoing content blocks | Scroll | Blocks leave by the reverse paths | Scrubbed to scroll; fixed duration not recorded | power2.in character |
| Loop wrap | Scroll past final trigger | Scroll position jumps back by one loop length to the cloned first project | Instant; duration not recorded | None |
| Smooth scrolling | Scroll input | Eased scroll smoothing | Not recorded | Not recorded |
| Arrow in button or link | Hover | First arrow slides out, second arrow slides in through clipped square | 400ms for the outgoing arrow; 500ms for the incoming arrow | cubic-bezier(.25, .1, .006, 1.001) on the incoming arrow |
| Button surface | Hover | Opacity, border colour, text colour, background colour transition together | 200ms | Not recorded |
| Top frame links | Hover or current-page state | Opacity between about forty percent and full | 200ms | Not recorded |
| Grouped link list | Hover | Non-hovered siblings dim to about forty percent | 300ms | ease |
| Placeholder artwork in card link | Hover | Scales to about 110 percent inside its window | 500ms | ease |
| Burger lines | Menu toggle | Middle line fades, outer lines rotate to plus and minus 45 degrees | 400ms | power4.inOut |
| Mobile menu overlay | Menu toggle | Fades in over the stage | 200ms within the 400ms menu timeline | power4.inOut |
| Project exit to detail page | Project link activation | Visual halves slide outward to opposite edges, content halves follow, button fades first | 1750ms for halves and content; 200ms for the button fade | expo.inOut; power2.inOut for the button |
| View full project button wrapper, both clipped content copies (live capture) | Click on the project button, observed on desktop and mobile | Opacity transition fading from fully opaque toward transparent | 200ms, delay 0ms | ease |
| Return to top from current-page link | Click | Smooth scroll back to the first project | 500ms | Not recorded |

## Responsive
Breakpoints measured from the homepage styles fall at about 991px, 767px, and 479px. Above 991px the composition is exactly as described: split halves side by side, centred content, top frame row, bottom wordmark bar, no burger. At and below 991px the display title steps down to about 8rem, the main heading size to about 2.5rem, and main text to about 1rem; the split stage itself remains two halves rather than stacking, because the mirrored wipe depends on the centre seam. At and below 767px the display title steps down again to about 6rem, headings to about 2rem, the bottom navigation grid simplifies to two columns, the burger control appears, the top frame row gives way to the mobile menu, and project content aligns toward the bottom of the stage and to the left instead of dead centre, with the title's side margins removed so it can use the full width. At and below 479px only small visibility utilities change; keep the same single-stage composition, ensure the title wraps within the viewport without horizontal scrolling, keep category labels and the View full project button clear of the bottom bar, and keep every tap target at least about 44px tall. The stage height uses small-viewport-height units at every size. Treat the narrow-screen arrangement above as derived from the measured breakpoints and rules rather than as pixel-verified, and prioritise legibility of the title and reachability of the burger and button over preserving desktop proportions.

## What does not exist
There is no hero headline separate from the first project, no introductory paragraph, no services grid, no client logo wall, no statistics band, no testimonial, no pricing, no blog or news list, no newsletter signup, no search, no language switcher, no cookie or consent banner, no chat widget, and no conventional footer with columns of links. The only form is the compact name-and-email form inside the mobile menu. The only navigation is the top frame row, the bottom wordmark bar, and the mobile menu. If an element is not named in this specification, do not invent it to fill space; the emptiness around the split stage is intentional.

## Build
Build one self-contained page with semantic landmarks: a header or navigation landmark for the fixed frame, a main landmark containing the project stage as a list of fourteen project articles, and the mobile menu as a dialog-like overlay region. Each project article contains two labelled placeholder figures and one content block with category list, title heading, and View full project link; the duplicated clipped content copies used for the seam effect must be hidden from assistive technology so each title is announced once. Implement the stage as a fixed layer with an invisible scroll-trigger column behind it, drive clip paths and transforms from scroll progress with requestAnimationFrame or a scroll-linked animation library, and clone the first project after the last for the loop wrap. Keep only the active project interactive and visible to assistive technology, updating that state as the active index changes. Placeholder panels are drawn with CSS and inline vector shapes only; no external media or fonts are required. The contact form validates both fields, then shows the confirmation state without any network request. With scripting disabled, show the projects as a simple stacked list of split panels with titles and links, and the frame links at the top.

## Verify
Check the finished page against this list. The loader types, flies, and splits away without trapping scroll, and is skipped under reduced motion. The top frame shows Work, Info, and Contact Us with the current link full opacity and siblings dimmed. The bottom bar shows the split wordmark and stays legible over both dark and light halves. Scrolling wipes each project in with mirrored halves, counter-drifting artwork, and content blocks arriving from opposite directions, reversing exactly when scroll reverses, and the sequence loops from the fourteenth project back to the first without a jump. All fourteen fictional projects appear in order with the correct category labels and .example links, and no real brand, client, or project name appears anywhere. Titles are uppercase, weight 900, tightly tracked, and never overflow horizontally at desktop, tablet, or phone widths. The burger opens and closes the mobile menu with the line rotation and fade, the form shows its confirmation without sending data, and Escape closes the menu and returns focus. Hovering a View full project button passes the arrow through its square without shifting layout. Keyboard focus is always visible, only the active project is tabbable and announced, and with reduced motion the page is calm and immediately usable. No cookie banner, popup, or invented section is present.
