---
title: Saskia Lind — A Serif Drum-Wheel Portfolio
sourceUrl: https://kulbachny.com/
siteType: Portfolio
author: agot
tags: drum wheel, scroll rotation, serif type, day night theme, minimal portfolio
---

# Saskia Lind — A Serif Drum-Wheel Portfolio

## Role

You are a senior front-end developer building a single-screen personal portfolio whose entire content lives on a rotating three-dimensional drum. You are fluent in semantic HTML, CSS three-dimensional transforms, scroll-driven animation with a smoothing tween, and precisely measured geometry. You treat every degree, pixel, millisecond, and easing curve in this specification as a requirement, not as decoration, and you never add a section, image, logo, client name, or claim that the specification does not describe. The page has no header, no footer, no navigation, and no imagery; typography and rotation carry the whole design.

## Goal

Build one quiet, full-viewport portfolio page for Saskia Lind, a fictional design-studio founder. Twenty-three lines of centred serif text are mounted around an invisible horizontal drum, like the faces of a slot-machine reel or the pages of a Rolodex seen edge-on. Only the line facing the visitor is fully opaque; its neighbours curve away above and below, fading and tilting in perspective, and the whole drum is masked so text dissolves toward the top and bottom edges of the screen. Scrolling rotates the drum smoothly, bringing each statement to the front in turn: an introduction, six services separated by asterisk dividers, a side project, a location line with a live clock, a music line, a consulting line, and a closing invitation with social links. The colour scheme follows the visitor's local time of day, light by day and dark by night, cross-fading gently when it flips.

All names, the studio, the side project, the town, services, and copy in this specification are fictional placeholders invented for this build. There are no photographs, logos, avatars, or screenshots anywhere on the page. Links are fictional fragment links or addresses on the reserved example domain, written so they never end a sentence.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external image, and no network request of any kind. The serif face is a system serif stack; never load a web font.
- Fictional identity only. The person is Saskia Lind; the studio is Northlight Studio; the side project is Formfinder; the town is Port Sable. Never write any real person, studio, product, platform, book, or place name anywhere in the visible page, in class names, in comments, or in link text.
- The drum is the page. Do not add a hero image, a menu, a contact form, a project gallery, a testimonial, a pricing block, or a footer. The only elements are the fixed drum stage, its twenty-three items, and the scrollable body height that drives rotation.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: the drum items are real text in reading order, links inside faded items are removed from pointer interaction and should also leave the tab order until their item is near the front, the page works with keyboard scrolling, and a prefers-reduced-motion fallback presents the same twenty-three lines as a plain centred list with no rotation.
- Keep the page honest about scope: the clock shows a fictional harbour time, the social links are inert, and nothing is submitted, tracked, or stored.

# Replica Specification

## §1 Palette and type

The palette is two monochrome schemes swapped by time of day. Use these exact custom properties and reference them everywhere; do not introduce any other colour.

- Light scheme, used from 07:00 to 18:59 local time: background #ffffff, main text #000000, muted text #888888.
- Dark scheme, used from 19:00 to 06:59 local time: background #111111, main text #ececec, muted text #b3b3b3.
- The body transitions background-color and color over 250ms with the ease timing function whenever the scheme flips, including the first application after load when the computed scheme differs from the stylesheet default.
- Links inherit the main text colour, are underlined, and are set in italic serif. There is no accent colour anywhere; the asterisk dividers use the main text colour at full strength.

Type is a high-contrast display serif throughout, approximated with the system stack "Playfair Display", "Didot", "Bodoni MT", Georgia, serif, falling back gracefully with no web font request. Two text levels exist and nothing else.

- Main text: 1.6rem, which is 25.6px at the default root size, line-height 1.4, maximum width 500px, centred, colour from the main text property. Line breaks inside the introduction are deliberate and marked in section 3.
- Sub text: 0.8rem, 12.8px, italic, line-height 1.5, maximum width 450px, margin-top 12px, centred, colour from the muted text property.
- Divider text: three asterisks as main text with line-height 1 and vertical padding 22px, or 50px for the two loose dividers described in section 3.
- At viewport widths of 768px and below, main text drops to 1.1rem, 17.6px, maximum width 280px, and sub text drops to 0.65rem, 10.4px, maximum width 240px. Nothing else about the type changes.

## §2 The drum stage

The stage is a fixed container covering the whole viewport: position fixed at the top-left corner, width 100 percent, height 100vh, flex layout centring its child both ways, perspective 1400px, overflow hidden, and stacking order above the scrolling body. A vertical mask fades the stage at both ends: a linear gradient to bottom that is transparent at 0 percent, solid black at 28 percent, solid black at 72 percent, and transparent at 100 percent, applied as both the standard and the prefixed mask-image so the drum dissolves into the background near the top and bottom edges. The mask is what makes the reel feel endless even though it holds a finite list.

Inside the stage sits the wheel: position relative, width 100 percent, height 50px, transform-style preserve-3d. The wheel itself has no visible surface; it is the axle the items are mounted on, and its rotateX transform is the single animated value that scroll controls. At rest, before any scrolling, the wheel transform is none and the first item faces the visitor squarely.

Each item is absolutely positioned at full width inside the wheel, flex column, centred both ways, text centred, backface-visibility hidden so items on the far side of the drum never show mirrored text, with padding 16px vertically and 10px horizontally. Item number i, counting from zero, is placed with the transform rotateX of minus i times the angle step, then translateZ of the drum radius. There are twenty-three items, so the angle step is 360 divided by 23, which is 15.652 degrees. The radius is 340px when the viewport is 768px wide or wider, and 220px below that width; the radius is chosen once at load from the initial viewport width. With a 340px radius and a 15.652 degree step, adjacent items sit about 93px apart along the drum surface, which is why roughly five lines are readable at once before the mask and the fade take them.

Divider items carry reduced padding, 0 vertically and 10px horizontally, and their asterisk line is an inline block with line-height 1 and 22px vertical padding. Two dividers are loose, with 50px vertical padding instead: the divider immediately after the introduction, and the divider immediately before the closing invitation. Items directly before a divider have their main and sub text translated up by 10px, and items directly after a divider are translated down by 10px, so each statement breathes away from its neighbouring asterisks. These small offsets are static transforms on the inner text, never animated.

## §3 The twenty-three items

The content is a fixed array of twenty-three entries in this exact order. Even positions are statements and odd positions are asterisk dividers, except that the pattern is simply statement, divider, statement, divider, all the way down, ending on a statement. Write the fictional copy exactly in this spirit, keeping lengths close so the drum geometry feels the same.

1. Introduction, main text only, with deliberate line breaks: "Hello, I am Saskia Lind. I run" then a line break, then a link reading "Northlight Studio" then " — a digital" then a line break, then "design studio." The link is italic and underlined like every link on the page.
2. Loose divider, three asterisks, 50px vertical padding.
3. "We do product design, interface and experience." with sub text "We design the logic, from the first call to action to the final pixel."
4. Divider.
5. "Sound identity and audio branding." with sub text "Sound is a third of the feeling. An audio identity, composed with care."
6. Divider.
7. "Brand identity design." with sub text "Cinematic brand worlds, a visual language that tells the story."
8. Divider.
9. "Moving image direction." with sub text "Directing generated film and motion, with art direction throughout."
10. Divider.
11. "Web development." with sub text "Hand-built sites and familiar platforms alike, whatever it takes to bring a design to life."
12. Divider.
13. "Pitch deck design." with sub text "Presentations that raise capital, metrics turned into stories."
14. Divider.
15. "Also building" then a link reading "Formfinder" then " — a marketplace where you can find your fitness coach." Main text only, no sub text.
16. Divider.
17. "Currently based in Port Sable. Local time:" followed by a live clock span that updates every second in twelve-hour format with two-digit hour and minute, for example a morning reading with the letters for ante meridiem after it. Main text only.
18. Divider.
19. "I study electronic music and small audio experiments. Here is my" then a link reading "listening page" then a full stop. Main text only.
20. Divider.
21. "Consulting on design and studio management. Obsessed with long fantasy novels and slow Sunday markets." Main text only.
22. Loose divider, three asterisks, 50px vertical padding.
23. Closing invitation, main text only: "Follow the journey:" then three fictional social links separated by commas, reading "photo diary", "work profile", and "short films", then "Let us collaborate or be friends. Talk to me." Each link points at an inert fragment or an example-domain address that does not end the sentence.

Every link on the page uses the same treatment: inherited colour, underline, italic. No link opens a real destination; use fragment identifiers such as #studio, #side-project, #listening, #photos, #work, and #films so the build stays self-contained.

## §4 Scroll mechanics

The body is given an explicit pixel height so that scrolling maps linearly onto drum rotation, from the first item to the last and no further. The height formula is: the number of steps between first and last item, which is 22, multiplied by the angle step 15.652 degrees, divided by the scroll factor 0.25 degrees per pixel, plus the viewport height, plus a 400px tail. That is 22 times 15.652 divided by 0.25, which equals 1377.4px of scroll travel, plus viewport height plus 400px. On a 900px tall desktop viewport the body height is therefore about 2677px, and maximum scroll is about 1777px. Horizontal overflow is hidden on the body so the full-width items never cause a sideways scrollbar.

On every scroll event, registered as passive, the wheel rotation target is set to the vertical scroll position multiplied by 0.25 degrees. At maximum scroll on the example viewport that is 1777 times 0.25, which equals 444.25 degrees, a little past one full turn, landing the final invitation at the front. The rotation does not jump; it is tweened toward the target over 400ms with a power1.out easing, the quadratic ease-out that starts fast and settles gently. Rapid scrolling continually retargets the tween, which produces the characteristic heavy, damped reel feeling: the drum lags a fraction behind the scrollbar and glides to rest. Implement the tween with a small requestAnimationFrame loop or a free animation library; the specification values are the 400ms duration and the quadratic ease-out curve, equivalent to cubic-bezier(0.25, 0.46, 0.45, 0.94) if a CSS transition is preferred.

Visibility is computed from the current rendered rotation on every animation frame of the tween, not from the scroll position directly, so fading stays glued to the visible drum. For item i, the difference is the absolute value of i times the angle step minus the current rotation. The fade zone is three angle steps, 46.956 degrees. Inside the fade zone, opacity equals one minus difference divided by fade zone, raised to the power 1.5, rounded to three decimal places. Outside the fade zone, opacity is zero. The front item therefore sits at opacity 1, its immediate neighbours at about 0.544, the next pair at about 0.192, and everything further is invisible even before the mask is considered. Pointer events are enabled only when an item's opacity is above 0.5, so in practice only the front item, and briefly its neighbours mid-glide, can be clicked; faded links can never intercept a click meant for the front statement. Initial visibility is computed once at load with rotation zero, before any scrolling.

## §5 Day and night theme

The colour scheme is chosen from the visitor's local clock, not from a toggle and not from the operating system preference. From 07:00 inclusive to 19:00 exclusive the light scheme applies; at all other hours the dark scheme applies. The scheme is applied by setting a data-theme attribute on the body to the word light or the word dark, and the stylesheet keys its custom properties off that attribute, with the light values as the root default and the dark values under the dark attribute selector. The check runs once at load, again every 60000ms on an interval, and again whenever the page becomes visible after being hidden, so a tab left open across the evening boundary flips on its own. Because the body transitions background-color and color over 250ms with ease, the flip is a gentle cross-fade rather than a snap, and the same transition can be observed on first load when the local hour calls for the dark scheme against the light stylesheet default. There is no manual switch, no stored preference, and no icon; the absence of a control is part of the design, and the build must not add one.

## §6 The live clock

The location item contains an inline span whose text is the current time in the fictional harbour town, formatted with a two-digit hour, a two-digit minute, and a twelve-hour cycle with its meridiem marker. It updates every 1000ms on an interval and once immediately at load, so the minute flips within a second of the real boundary. The clock is plain main text, same size and colour as the sentence around it, with no tabular-figure requirement and no seconds display. If JavaScript is unavailable the span simply stays empty and the sentence still reads correctly up to the colon; the build should leave a short fictional placeholder time in the markup that script then replaces, so the line never looks broken.

## §7 Stillness as a feature

Apart from the drum rotation, the theme fade, and the clock, the page does nothing. There is no entrance sequence when it loads, no hover choreography on the italic links, no ambient drift, and no reward animation at the end of the scroll; the final invitation simply arrives at the front and waits. The build must preserve that restraint exactly, because the contrast between the heavy, damped rotation while scrolling and the complete stillness at rest is the character of the piece. Any added motion, however tasteful, would be a different design.

## §8A Motion Table

Every animation on the page is listed here; the design is deliberately spare, so the table is short and each row matters. Source labels say where the timing was measured: CDP means the rendered browser reported the animation starting with that duration and easing; CSS means the value was measured in the stylesheet; JS means the value is a literal in script, with the rendered end state sampled in the browser where noted. Reduced-motion fallback for every row: under prefers-reduced-motion, the drum is not built, the twenty-three lines render as a plain centred list in reading order with dividers between them, the body height returns to auto, the theme still applies but without its transition, and the clock still updates.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Scroll, passive listener | Wheel, transform rotateX | Current rotation to scroll position times 0.25 degrees; 0deg at top, 444.25deg at maximum scroll on a 900px viewport | 400ms per retarget, no delay, no stagger | power1.out, quadratic ease-out, equivalent cubic-bezier(0.25, 0.46, 0.45, 0.94) | Directly scroll driven; body height formula gives 1377.4px of travel plus viewport plus 400px | A free tween library such as GSAP, which is free; alternative: hand-written requestAnimationFrame lerp or CSS transition on transform | JS literal duration and easing; CDP sampled end state rotateX(444.25deg) at scroll 1777px |
| 2 | Every frame of row 1 | Each item, opacity | Computed from angular difference: 1 at the front, about 0.544 for neighbours, about 0.192 for the next pair, 0 beyond 46.956 degrees | Instant per frame, following the 400ms tween; exponent 1.5 on the falloff | Falloff curve is the power 1.5 formula, not a timing easing | Follows rendered rotation, not raw scroll | Vanilla JS style writes; alternative: CSS scroll-driven animations with view timelines where supported | JS literal formula; CDP sampled opacities 1, 0.544, 0.192, 0 |
| 3 | Every frame of row 1 | Each item, pointer-events | none below opacity 0.5, auto above 0.5 | Instant threshold switch | Not applicable | Follows rendered rotation | Vanilla JS; alternative: inert attribute toggling | JS literal threshold |
| 4 | Load, then every 60000ms, and on visibility return | Body, background-color | Light #ffffff to dark #111111, or the reverse at the morning boundary | 250ms, no delay | ease | Not scroll linked; fixed stage inherits the fade | CSS transition on custom-property-driven colours; alternative: Web Animations API colour tween | CDP rendered, 250ms ease transition observed; CSS measured |
| 5 | Load, then every 60000ms, and on visibility return | Body, color | Light #000000 to dark #ececec, muted #888888 to #b3b3b3 alongside | 250ms, no delay | ease | Not scroll linked | CSS transition; alternative: Web Animations API | CDP rendered, 250ms ease transition observed; CSS measured |
| 6 | Timer | Clock span, text content | Previous minute reading to current minute reading | Updates every 1000ms; text swap is instant with no fade | Not applicable | Not scroll linked | Vanilla JS interval; alternative: none needed | JS literal interval |
| 7 | Load | Item placement, transform | Each item rotateX of minus i times 15.652deg, translateZ 340px desktop or 220px below 768px width | Instant at build, no entrance animation | Not applicable | Static geometry; rotation comes only from row 1 | CSS three-dimensional transforms; alternative: none needed | CSS and JS measured geometry; CDP sampled matrix for the front item at translateZ 340px |

Note honestly what is not animated: there is no entrance choreography, no hover effect on links beyond the browser default, no cursor follower, no parallax layer, and no idle motion. When the visitor stops scrolling, the page is completely still except for the once-a-minute clock text and the twice-a-day theme fade. That stillness is the design, and the build must resist adding ambient motion.

## Responsive

At 768px width and below, three things change and nothing else: main text becomes 1.1rem with a 280px maximum width, sub text becomes 0.65rem with a 240px maximum width, and the drum radius chosen at load becomes 220px instead of 340px, which pulls neighbours closer to the axle and makes the curve feel tighter on a phone. The stage remains fixed at 100vh, the mask stops stay at 28 and 72 percent, the angle step stays 15.652 degrees, the scroll factor stays 0.25 degrees per pixel, and the body height formula is unchanged, so a phone visitor scrolls the same 1377.4px of travel. There is no horizontal scrollbar at 390px width, the front statement is fully readable, and neighbouring statements peek above and below at reduced opacity. Resizing after load does not rebuild the drum; the radius and body height reflect the viewport at load, which the build may improve with a debounced rebuild only if the rotation and reading position are preserved exactly. Landscape phones keep the same layout with the mask doing more of the work.

## What does not exist

There is no header, navigation, menu, logo, hero image, project gallery, case-study list, client roster, testimonial, award strip, pricing, contact form, newsletter field, footer, social icon row, theme toggle, language switcher, cookie banner, loading screen, custom cursor, or background music. The social presence is three italic text links inside the final statement and nothing more. The studio, the side project, and the listening page are single italic links inside sentences, not cards or banners. If an element is not one of the twenty-three drum items or the fixed stage around them, it does not belong on this page.

## Build

Build one HTML document. Put all CSS in a single style element: the reset, the two colour schemes as custom properties keyed off the body data-theme attribute, the body transition of 250ms ease on background-color and color, the fixed stage with 1400px perspective and the 28 to 72 percent mask, the preserve-3d wheel at 50px height, the item layout with hidden backfaces, the divider and offset rules, the two text levels, the italic underlined link style, and the single 768px media query. Write vanilla JavaScript at the end of the body, optionally with a free tween library, that holds the twenty-three-entry content array, builds the items with their rotateX and translateZ transforms, sets the body height from the formula, registers the passive scroll listener that tweens the wheel toward scroll position times 0.25 degrees over 400ms with quadratic ease-out, recomputes opacity and pointer-events from the rendered rotation on every tween frame using the 46.956 degree fade zone and the power 1.5 falloff, applies the time-of-day theme at load and every 60000ms and on visibility return, and updates the clock every 1000ms. Check prefers-reduced-motion before building the drum and render the plain list fallback instead. Keep every name fictional, every link inert, and the document free of external requests.

## Verify

Check the page at 1440px and 390px widths. At rest, the introduction faces front at opacity 1, the loose divider below it sits near 0.544 opacity, the next statement near 0.192, and text dissolves into the mask toward both edges with no horizontal scrollbar. Scroll slowly to the bottom and confirm the drum glides with a damped lag, settles without overshoot, and lands the closing invitation at the front at about 444.25 degrees of rotation on a 900px tall viewport; scroll back to the top and confirm the introduction returns exactly. Confirm only the front item's links respond to clicks and that faded links never intercept. Set the system clock to a morning hour and an evening hour in turn, reload, and confirm the light scheme of #ffffff and #000000 and the dark scheme of #111111 and #ececec, with a 250ms ease cross-fade when the scheme flips. Watch the clock span for a minute boundary and confirm it updates within a second. Turn on reduced motion and confirm the plain centred list with all twenty-three lines readable and no rotation. Finally, search the document for any real person, studio, platform, or place name and for any external address; there must be none.
