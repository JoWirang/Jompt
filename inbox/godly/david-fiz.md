---
title: Jules Aren — Identity, Interaction and Photography
sourceUrl: https://www.davidfiz.com
siteType: Portfolio
author: agot
tags: designer portfolio, glass interface, design grid, photography view, tiny typography
---

# Jules Aren — Identity, Interaction and Photography

## Role

You are a senior front-end engineer with an obsession for interface physics: frosted glass, specular rims, segmented controls that slide, panels that grow rather than pop. You are building a one-page portfolio for a fictional designer, Jules Aren, who works across visual identity, interaction design and photography. The entire interface is set in one tiny type size, and the work itself is the page: a full-bleed grid of project media with a small floating glass navigation pill. Reproduce the measurements in this specification exactly; the charm of the piece is precision at small scale.

## Goal

Build a single page with three views switched from one floating tab bar: Design, Photography and About. Design is a scrolling full-width grid of project rows on a black ground. Photography is a dark, still room with one centred photograph at a time, numbered switching and drag navigation. About opens a glass dropdown panel under the tabs with a biography, contact links, services, studio history, a client list, awards and a gratitude list, while a small live clock tile follows the cursor. A frosted intro veil greets the visitor with one sentence, then dissolves. An availability pill in the top-right corner copies an email address when clicked. Everything else is restraint: no hero headline, no footer, no marketing copy beyond the panel text supplied below, all of it fictional.

## Rules

- One page, three views. Switching views never reloads the page and never changes the scroll position of the design grid when returning to it.
- All project media and photographs are labelled placeholder boxes: flat panels in muted greys with a small uppercase caption naming the fictional project or photograph. No real brand work, no real client logos, no faces.
- Every person, studio, client and award named below is fictional. Do not substitute real companies, real publications or real awards.
- Contact details use the reserved example domain in the form hello@jules-aren.example and must never end a sentence, so always follow such an address with more words or punctuation other than a full stop.
- No prices, rates, fees or currency of any kind appear anywhere; availability is expressed in words only.
- There is no public editing interface, no upload, no drag-to-rearrange authoring mode and no settings panel in the replica, whatever the underlying build may support. Visitors only view, switch, drag photographs and copy the email address.
- Implement every row of the motion table in section 8A with its stated duration, delay and easing, and honour reduced motion as specified there.
- The interface must remain fully operable by keyboard: tabs are real buttons with selected state, photograph numbers are real buttons, and focus is always visible against glass.

# Replica Specification

## §1 Palette and type

The palette is black, white and the greys between them, with colour arriving only inside the placeholder media. Light ground behind the interface is #eeeeee. Ink is #000000, secondary ink is rgba(0, 0, 0, 0.4), paper is #ffffff and secondary paper is #eeeeee. Hairline rules are rgba(0, 0, 0, 0.12). The glass recipe: fill rgba(255, 255, 255, 0.7), selected-segment fill rgba(255, 255, 255, 0.5), rim highlight rgba(255, 255, 255, 0.7), glass edge line rgba(255, 255, 255, 0.45), edge highlight rgba(255, 255, 255, 0.35), soft shadow rgba(0, 0, 0, 0.1), and a backdrop blur of 12px as the standard frost, rising to 48px on the intro veil. A specular rim is drawn as a 1px padded overlay with a 135-degree linear gradient, brightest at the top-left edge, simulating light falling from the upper left; it is pointer-events none and sits above the fill but below the text.

Photography view inverts the whole system: ink becomes #ffffff, secondary ink rgba(255, 255, 255, 0.4), paper #1c1c1c, secondary paper #000000, rules rgba(255, 255, 255, 0.14), glass fill drops to rgba(255, 255, 255, 0.04), selected segment rgba(255, 255, 255, 0.1), rim rgba(255, 255, 255, 0.12), shadow rgba(0, 0, 0, 0.35), and the page ground becomes pure #000000. The design grid ground is #000000 in both themes, so project rows sit on black while the light interface floats above the pale page edge. One blue, #0a84ff with a lighter companion #2b94ff, exists in the system for focus and selection accents only; use it sparingly for focus rings. Muted text on empty states is #888888, and secondary borders use #333333 and #444444 in dark contexts.

Typography is radically disciplined: one size for everything. The interface size is 11.44px, line-height 1.06, letter-spacing 0.04em, in a neutral grotesque sans with Helvetica Neue and Arial fallbacks. Headings, biography, lists, tabs, captions and buttons all share this size; hierarchy comes from colour, spacing and hairlines, never from scale. The single exception is the clock tile, which uses a seven-segment style digital face for its numerals. Antialiased rendering is on. Uppercase is used for the intro sentence and small labels; body panel text is sentence case.

Spacing tokens, all derived from one scale: gap 8.8px, the distance of floating elements from the viewport edge; segment padding 3.52px; tab vertical padding 7.04px and horizontal padding 35.2px; navigation width 354.64px; project list padding 7.04px; about panel padding 8.8px; about section gap 17.6px; small gap 3.52px; availability pill padding 10.56px vertical and 14.08px horizontal; a baseline nudge of 0.075em applied to tab text. Border radius on the tab bar and panels is small and consistent, with the selected segment at 3px radius. Hairlines are 0.5px where the design calls for a rule.

## §2 Intro veil

On arrival a fixed veil covers the viewport at z-index 100, flex-centred, horizontal padding twice the gap token, background rgba(255, 255, 255, 0.7) with backdrop blur 48px, so the design grid glows through frosted glass. Centred in it, one uppercase sentence at the standard interface size, letter-spacing 0, balanced wrapping: visual identity, interaction design and photography. The sentence fades in, holds, fades out, and then the veil itself dissolves, background and blur easing to transparent over 900ms, before being removed from the layout. The whole greeting lasts only a few seconds and must never block interaction once dissolved; a click or key press during the veil dismisses it immediately. Under reduced motion the veil transitions collapse to 10ms, effectively appearing and vanishing without blur animation.

## §3 Glass tab bar and dropdown panel

The navigation is a fixed glass pill at top 8.8px, left 8.8px, z-index 20, width 354.64px, maximum width calc(100vw - 17.6px). Inside, a flex row of three tab buttons, Design, Photography and About, shares the inner width exactly, each flex 1 1 auto with min-width 0, padding 7.04px plus the 0.075em nudge on top, 35.2px horizontal, no border, pointer cursor, secondary ink colour, darkening to full ink on hover and when selected. Behind the labels, an absolutely positioned selected segment, top and bottom inset by the 3.52px segment padding, radius 3px, fill rgba(255, 255, 255, 0.5), slides and stretches between tabs: its transform and width both transition over 420ms with cubic-bezier(0.3, 0.9, 0.3, 1), while its background colour cross-fades over 350ms. The segment only animates after first layout, so it never flies in from the corner on load.

Beneath the tabs, inside the same glass shell, a dropdown region rests at height 0 with overflow hidden and grows to the height of its content over 280ms with cubic-bezier(0.22, 0.8, 0.24, 1), background colour cross-fading over 350ms. Three panels live in the dropdown, each display none and opacity 0 at rest, transitioning opacity over 200ms ease-out with a 60ms delay when shown: the project index for Design, the photograph caption block for Photography, and the about text for About. Only one panel shows at a time, and closing the dropdown returns its height to 0 with the same grow easing. In the Design view the dropdown stays closed until the visitor asks for the index; in Photography and About it opens with the view.

## §4 Design view: project grid and index

The design grid fills the width, minimum height 100vh, background #000000. It is a stack of rows; each row is a flex line, width 100 percent, position relative, and each cell in a row is flex 1 1 0 with min-width 0 and overflow hidden, so a row of two cells splits the screen in half and a row of three splits it in thirds, with no gutters anywhere. Cell media fills the cell completely, object-fit cover, pointer-events none, so the grid reads as one continuous mosaic wall. Rows have varying heights driven by their media aspect ratios, with a default ratio of 1.5 for stills. Build at least ten rows mixing one, two and three cells, every cell a labelled placeholder naming a fictional project, for example an identity system for a fictional museum, a typeface specimen, an exhibition wayfinding set, a record sleeve series, a fashion lookbook layout, a data visualisation wall, a packaging family, a festival identity, a book design and an interface prototype. Some cells are marked as moving-image placeholders with a small play glyph and a caption; they drift very slowly internally so the wall feels alive without real film.

The project index panel lists the same fictional projects as text links under a small secondary-ink label, padding 7.04px, each link darkening or lightening to secondary ink on hover depending on theme. Choosing a project from the index smooth-scrolls the grid to that row. The grid scrolls natively and endlessly feels like the whole site; the glass tab bar and availability pill float above it at all times.

## §5 Photography view

Switching to Photography fades the grid out, locks page scrolling, and inverts the interface to the dark theme over a pure black ground. One photograph at a time sits centred in a stage 53.125vw wide and 70.83vh tall, absolutely centred with translate(-50%, -50%), media object-fit contain so the whole frame is always visible with black breathing room around it. Photographs cross-fade: the outgoing frame fades over 280ms, a 140ms theme gap separates the beats, and the incoming frame fades in over 420ms. The dropdown panel shows a row of number buttons, one for each photograph, opacity 0.2 at rest, 0.6 on hover, 1 for the selected photograph, opacity transitioning over 200ms, above a 0.5px hairline; below the rule, a caption block with name, place and date lines, each on its own line, empty lines hidden. Captions use fictional titles and generic place descriptions such as a northern coastline or a studio interior, with years only.

Photographs can also be dragged: pressing and pulling horizontally moves the current frame with the pointer, neighbouring frames following with a 16px gap between them, and on release the strip settles to the nearest photograph with a transform transition of 380ms cubic-bezier(0.22, 0.8, 0.24, 1). Touch behaves the same way, with touch-action none on the stage so the drag is never hijacked by scrolling. Arrow keys move between photographs when the view is active. If no photographs exist, a centred muted message in #888888 says so plainly.

## §6 About panel, availability pill and clock tile

The About panel scrolls internally: maximum height calc(100dvh - 17.6px - 4em), overflow-y auto, overscroll contained, scrollbar hidden. Its bottom edge fades out through a mask whose fade length animates from 0 to 56px over 250ms when more content sits below, so the text dissolves into the glass instead of ending at a hard line. Inside, padding 8.8px, sections stacked with 17.6px gaps. First the biography in one paragraph: Jules Aren works across identity and interaction design within the worlds of art, commerce, culture, fashion and technology, based in a northern capital and working worldwide, with the place described generically and no real city named. Then sections, each headed by a secondary-ink title over a 0.5px hairline with 3.52px padding beneath: Contact, listing Email, Photo feed and Reading list as links, the email copying hello@jules-aren.example to the clipboard and confirming inline, with trailing words after the address wherever it is written out; Services, listing creative direction, design, web, product and photography; Studios, listing five fictional studio names; Clients, listing about sixteen fictional client names in one column; Features and Awards, listing about eleven fictional honours; and With Gratitude, a long column of fictional personal names. Panel text style is locked: nothing pasted or saved can restyle it, every element inherits the one interface size.

The availability pill is fixed at top 8.8px, right 8.8px, z-index 20, glass fill with 12px backdrop blur, padding 10.56px by 14.08px, reading available for contract work. It enters by dropping from above the top edge: resting translate 0 calc(-100% - 8.8px - 4px), then translating to 0 over 550ms with cubic-bezier(0.22, 0.8, 0.24, 1) shortly after load, colour and background cross-fading over 350ms. Hovering lightens its text to secondary ink. Clicking copies the email address and swaps the label to a copied confirmation for a few seconds, typed out character by character at 28ms for each character where the typewriter effect is used.

While About is open on a desktop pointer, a small glass clock tile, 96px by 52px, fixed, z-index 30, follows the cursor with a slight lag, showing a live twelve-hour clock in the digital face: hours and minutes large, seconds smaller, with AM or PM, weekday and date labels positioned around the numerals. It fades in over 200ms ease when About opens and out when it closes, ticking once each second aligned to the wall-clock second boundary. It is decorative, aria-hidden, and never appears on touch devices.

## §8A Motion Table

Sources are labelled honestly. CDP means the behaviour was rendered and measured in a real browser engine during capture; CSS means measured in the stylesheet; JS means read from the site script. Rendered values outrank stylesheet values, which outrank script literals. There is no animation library and no keyframe animation in this design: everything is CSS transitions plus a small amount of requestAnimationFrame for dragging, the clock follow and the glass refraction. The free alternative for every row is therefore plain CSS and vanilla script, which is also the primary implementation.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Load | Intro sentence, opacity | 0 → 1 | 600ms | ease | none, fixed veil | CSS transition | 10ms, no blur change | CSS |
| 2 | Intro ends | Intro veil background and backdrop blur | rgba(255,255,255,0.7) blur 48px → transparent blur 0 | 900ms | ease | none | CSS transition | 10ms | CDP |
| 3 | Shortly after load | Availability pill, translate | 0 calc(-100% - 12.8px) → 0 0 | 550ms | cubic-bezier(0.22, 0.8, 0.24, 1) | none, fixed | CSS transition | pill present immediately | CDP |
| 4 | Tab click | Selected segment, transform and width | previous tab box → new tab box | 420ms, background 350ms | cubic-bezier(0.3, 0.9, 0.3, 1) | none | CSS transition | segment jumps, colour still cross-fades 350ms | CDP |
| 5 | Tab click | Dropdown height | 0 → content height, or reverse | 280ms | cubic-bezier(0.22, 0.8, 0.24, 1) | panel content scrolls internally | CSS transition with measured height | height changes instantly | CDP |
| 6 | Panel swap | Index, caption and about panels, opacity | 0 → 1 | 200ms, delay 60ms | ease-out | none | CSS transition | opacity instant | CDP |
| 7 | View switch to Photography | Page ground and interface theme, background-color | #eeeeee light theme → #000000 dark theme | 400ms ground, 350ms glass fills and text colour | ease | grid scroll locked in photo view | CSS transitions on custom properties | theme swaps instantly | CDP |
| 8 | Photograph change | Photo frames, opacity | outgoing 1 → 0, incoming 0 → 1 | 280ms out, 140ms gap, 420ms in | ease | none | script-timed CSS opacity | instant swap | JS |
| 9 | Drag photograph | Photo strip, transform | follows pointer → settles to nearest frame, 16px gaps | 380ms on release | cubic-bezier(0.22, 0.8, 0.24, 1) | touch-action none on stage | pointer events plus rAF; free alternative is the same | no glide, snap directly | JS |
| 10 | Hover | Tab labels, project links, pill text, colour | secondary ink ↔ full ink | 350ms | ease | none | CSS transition | colour change instant | CDP |
| 11 | Hover | Photograph number buttons, opacity | 0.2 → 0.6, selected 1 | 200ms | ease | none | CSS transition | instant | CSS |
| 12 | About opens | Clock tile, opacity and visibility | hidden → visible, then follows cursor with lag | 200ms fade, continuous follow | ease | none, fixed | rAF lerp follow | tile static or omitted | CDP |
| 13 | Every second | Clock numerals | previous second → next second | 1000ms tick aligned to wall clock | none | none | script interval | same, it is information | JS |
| 14 | About scroll | Bottom fade mask length | 0 → 56px when more below | 250ms | ease | internal panel scroll | registered custom property transition | fade present without animation | CDP |
| 15 | Copy email | Pill and contact label, typed confirmation | label replaced character by character | 28ms for each character | linear steps | none | script interval | whole label swaps at once | JS |
| 16 | Scroll | Design grid rows | native scroll, media static in cells | no animation | none | page scroll, tab bar fixed | native | native | CDP |

Rows 8, 9, 13 and 15 are script-timed and were not individually triggered during rendered capture; their values are script-measured and labelled JS. Everything else was rendered and measured, including the 420ms segment slide, the 280ms dropdown growth, the 550ms pill drop and the 900ms veil dissolve. Note the discipline: interface colour changes are almost always 350ms ease, geometry changes use one of the two cubic-bezier curves, and nothing bounces, overshoots or loops.

## Responsive

One breakpoint at 700px, plus a hover-none condition. At or below 700px the interface grows by about ten percent for touch: interface size 12.58px, gap 9.68px, tab vertical padding 7.74px, project padding 7.74px, about padding 9.68px, about section gap 19.36px, small gap 3.87px, pill padding 11.62px by 15.49px, segment padding 3.87px. The tab bar keeps its 354.64px width but is capped by calc(100vw - 2 * gap), so on a 390px phone it spans nearly the full width with the availability pill moving below it or shrinking to its label; there must be no horizontal overflow, and horizontal overflow is clipped at the root as a safeguard. The photography stage keeps its proportional size, 53.125vw by 70.83dvh, so portrait photographs still breathe on a phone, and drag remains the primary navigation with number buttons as the accessible alternative. The clock tile does not appear on touch devices. The design grid rows keep their flex proportions at every width; cells never wrap to a new line.

## What does not exist

There is no hero headline, no footer, no newsletter, no shop, no booking or enquiry form, no case-study pages, no blog, no search, no account, no comments, no social feed embed, no cookie banner and no language switcher. There are no prices, rates or currency anywhere. There is no public editor, upload flow or rearrangement mode in the replica. Do not invent client logos, real awards, a real city of residence, a real email address or any biographical claim beyond the fictional panel copy supplied above.

## Build

Build one self-contained page: a header containing the glass tab bar and dropdown, a main containing the design grid and the photography stage, the availability pill as a button, the intro veil and the clock tile as decorative layers. Use CSS custom properties for every token in section 1 and swap the dark theme by toggling one class on the body, letting the 350ms and 400ms transitions carry the change. Measure the selected tab and dropdown content in script and set explicit pixel values so the transitions have real endpoints. Placeholder media are figure elements with figcaption labels, object-fit cover in the grid and contain on the photo stage. Tabs use role tablist semantics with aria-selected, photograph numbers are buttons with aria-labels naming each photograph, the pill announces its copied state politely, and Escape closes the dropdown. Focus rings use the blue accent and remain visible on glass in both themes.

## Verify

Load the page and confirm the veil sentence fades in over 600ms and the veil dissolves over 900ms, the pill drops in over 550ms, and the grid is already visible through the frost. Click each tab and confirm the segment slides and stretches over 420ms with cubic-bezier(0.3, 0.9, 0.3, 1), the dropdown grows over 280ms, and panels fade in over 200ms after a 60ms delay. Switch to Photography and confirm the ground reaches pure black over 400ms, the interface inverts, one photograph sits centred in the 53.125vw by 70.83vh stage, numbers switch frames with the 280ms, 140ms, 420ms fade rhythm, and dragging settles over 380ms with 16px gaps. Open About and confirm internal scrolling, the 56px bottom fade, the following clock tile ticking each second, and the email copy confirmation. Resize to 390px wide and confirm the enlarged interface tokens, no horizontal overflow and no clock tile. Enable reduced motion and confirm the veil, segment, dropdown and pill all change state without travel. Finally, search the finished page text to confirm the only designer named is Jules Aren, every client and award is fictional, and no currency symbol or real place appears anywhere.
