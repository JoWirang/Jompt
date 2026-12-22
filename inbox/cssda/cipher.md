---
title: Counterlight — Films for Culture and Its Counter
sourceUrl: https://cipher.tv/
siteType: Music, Film & Entertainment
author: agot
tags: film production, webgl carousel, dark minimal, custom cursor, loader
---

# Counterlight — Films for Culture and Its Counter

## Role

You are a senior creative developer building a single-page, full-viewport
website for a fictional film and image production studio. You work in plain
HTML, CSS and JavaScript (a component framework is acceptable if it compiles
to the same rendered result), with a WebGL canvas for the hero media layer, a
scroll-smoothing library, and a tween library for interface motion. Every
number in this specification is a requirement, not a suggestion: pixel sizes,
millisecond timings, easing curves and hex colours are stated exactly and
must be reproduced exactly. Where a behaviour could not be triggered during
measurement, the specification says so explicitly and gives the closest
measured substitute; do not invent additional motion to fill those gaps.

## Goal

Build the homepage of "Counterlight", a fictional production studio whose
tagline is "For culture and its counter." The page is not a scrolling
document in the conventional sense. It is a dark, fixed stage, exactly one
viewport tall, on which a carousel of film stills and muted looping clips
plays inside a WebGL shader layer. A percentage loader covers the stage
until the media is ready. Around the stage sits a thin frame of interface
chrome: a wordmark at top left, three navigation links spread across the
top, a small centred icon that changes with the current view, a works
information bar along the bottom, and a partner credit link at bottom right
with a rolling arrow. The whole interface uses difference blending so it
stays legible over any frame of film. The result should feel like a gallery
projector room: near-black, quiet, precise, with motion that is slow,
heavy and deliberate rather than bouncy.

## Rules

- Fictional content only. The studio name is Counterlight. Every project
  title, person, place and contact detail in this specification is invented.
  Do not substitute real brands, real films, real people or real addresses.
- Contact details use the reserved example domain, for example
  hello@counterlight.example, and must never be the final token of a
  sentence. Write "Write to hello@counterlight.example for new commissions"
  rather than ending a sentence on the address.
- No prices, fees, budgets or currency amounts anywhere on the page. If a
  figure would normally appear, omit it or describe it in words.
- No telephone numbers anywhere.
- All media are labelled placeholders. Each film frame is a placeholder
  panel or a muted looping placeholder clip with an accessible label such
  as "Placeholder film frame 03". Never hotlink stock footage and never
  reproduce a real campaign image.
- The page must be self-contained: one HTML document, its styles, its
  scripts and its placeholder media. No external fonts from a font service;
  use the local font stack named in section 1 with system fallbacks.
- Motion must respect the reduced-motion preference as described in the
  motion table. A visitor who prefers reduced motion gets the finished
  state of every element with no loader theatre, no shader distortion and
  no rolling arrows.
- Do not add sections that are not specified. In particular there is no
  pricing table, no testimonial block, no newsletter form, no cookie banner
  and no footer sitemap. The list under "What does not exist" is binding.
- Text is set in uppercase micro-type for all chrome. Do not introduce
  large display headlines; the loudest element on the page is the film
  itself.

# Replica Specification

## §1 Palette and type

Colours, exactly as measured:

- Stage black, the page background behind everything: #060403. The body
  background is #000000 and the dark theme surface is #060403; in practice
  the two are indistinguishable and both must be present, body #000000,
  stage #060403.
- Bone white, all interface text and the light theme surface: #e9eae4.
- Pure white, used only for the 4px cursor cube and selection text:
  #ffffff.
- Selection grey, the text-selection background: #676767, with selected
  text in #ffffff and difference blending.
- Scrollbar track and thumb: #000000, with the scrollbar itself 0px wide
  and 0px tall, so no visible scrollbar ever appears.

There are no accent colours. No gradients in the interface. Any colour on
screen comes from the film frames themselves, which are placeholders and
may use muted photographic tones, but the chrome must remain strictly
#060403, #e9eae4, #ffffff and #676767.

Type. Two variable font families, weights 100 to 900, both with swap
display behaviour:

- Primary grotesque for all chrome, navigation, labels and the works bar.
  Local stack: "Favorit", "Helvetica Neue", Arial, sans-serif. In this
  build, ship a locally hosted variable grotesque under that name or fall
  back cleanly to the system stack; do not load a remote font service.
- Secondary serif-mix for the cursor label and occasional italic-feeling
  annotations. Local stack: "Arizona", Georgia, serif.

Type scale, exactly four steps, defined as custom properties:

- --fontXXS: 8px, used for the cursor timer readout.
- --fontXS: 10px, used for the works information bar.
- --fontS: 12px, used for navigation and the cursor label.
- --fontM: 24px, reserved for larger annotations; the homepage chrome
  itself stays at 12px and below.

Navigation text: 12px, weight 500, line-height 120%, uppercase, letter
spacing normal. Works bar text: 10px, weight 400, line-height 19px,
letter-spacing 12%, uppercase. Cursor label: 12px secondary family,
weight 400, uppercase. Cursor timer: 8px, weight 500. Loader percentage:
11px, bone white, centred at the bottom of the stage as described below.
Headings h1 to h5 inherit size and weight, line-height 100%, margin 0;
the page h1 is visually hidden (display none) because the wordmark image
carries the name, but it must exist in the document for assistive
technology with the text "Counterlight".

Global resets: border-box everywhere, margin and padding 0, antialiased
text, optimised legibility, tap highlight transparent, overscroll
behaviour none on html and body, horizontal overflow hidden. Links inherit
colour, no underline, pointer cursor. Buttons are transparent, borderless,
inherit font and letter spacing. Images are block, width 100%, no border.

## §2 The stage and the shader layer

The page container is width 100%, minimum height 100svh, dark theme:
background #060403, text #e9eae4, and it aligns its content to the end
(flex, align-items flex-end) so the works bar sits at the bottom. A canvas
is fixed at top 0, left 0, width 100vw, height 100vh, behind the chrome.
This canvas is the film carousel: a WebGL plane showing the current
placeholder film frame full-bleed, with a shader transition between frames
(a soft displacement or crossfade is acceptable; the measured site uses a
custom shader whose exact fragment code is not part of this specification,
so any smooth shader crossfade that does not flash black is compliant).

The carousel holds thirteen placeholder works. Invent thirteen fictional
titles in the same register as a fashion-film studio, for example "Evidence
of Beauty", "The Circle", "Unequal", "The Dazzling", "Dualis", "The
Ultimate Shield", "Counter Culture" and six more of your own invention in
the same tone. Each work has a title, a category word (Film, Campaign,
Capsule, Editorial or Music Video) and either a still placeholder or a
muted looping placeholder clip. Clips are muted, looping, playsinline,
with no controls and no audio track. Advancing the carousel updates the
works bar (section 6) and the cursor label (section 5). The carousel
advances on wheel, on drag and on swipe; the page itself does not scroll,
so wheel input is captured by the stage. Measured behaviour: after the
loader completed, a wheel gesture advanced the stage and revealed the
first work title in the works bar while window scroll position stayed at
0. Reproduce that: scrollY remains 0 at all times on the homepage.

A second canvas belongs to the loader (section 3). Both canvases are
fixed, full viewport, and pointer-events none so they never block the
chrome.

## §3 Loader

On first load a loader covers the stage: fixed, top 0, left 0, width
100%, height 100vh, z-index 10, containing an overlay layer (absolute,
full size, pointer-events none) and its own fixed canvas at z-index 5.
A percentage readout sits fixed at bottom 18px, left 50%, translated
-50% on X, 11px, colour #e9eae4, z-index 50, initially opacity 0. The
readout counts from 0% to 100% as placeholder media preloads. In
measurement the count stayed at 0% for a long stretch while large video
files loaded, then completed; in this build the count must reflect real
preload progress of the placeholder assets, must never run backwards, and
must reach exactly 100% before the loader leaves. Do not fake a timed
count that finishes before assets are ready, and do not leave the loader
up after readiness: fade the percentage readout out over 400ms with linear
easing (measured, see motion table row 6), then remove the loader layer
from the tab order and from pointer events entirely.

While the loader is up, the navigation chrome is already present in the
document underneath it; measured text order shows the percentage first,
then the navigation labels, then the contact block. The chrome must not
be clickable through the loader. Under reduced motion, skip the loader
entirely: show the stage and chrome immediately, with the readout never
rendered.

## §4 Top chrome: wordmark, navigation, centre icon

Wordmark. A link fixed at top 18px, left 20.5px, z-index 11, difference
blend mode, containing the wordmark image at width 158px, height auto,
object-fit contain, user-select none, pointer-events none on the image
itself so the link receives the click. The wordmark is a labelled
placeholder: the word COUNTERLIGHT set in the primary grotesque, tracked
out, bone white on transparent. It links to the homepage root.

Navigation. A fixed bar at top 0, left 0, width 100%, z-index 10, display
grid with three equal columns (1fr 1fr 1fr), align-items center, padding
7px 20.5px, font-size 12px, weight 500, line-height 120%, uppercase,
colour #e9eae4, difference blend mode, pointer-events none on the bar and
pointer-events auto on its links and buttons, so the stage remains
draggable between links. The centre column is text-align center and holds
the Works link. The right column is a flex row, justify-content flex-end,
align-items center, gap 40px, holding Talents, Contact and About in that
order. Contact is a toggle button, not a link; it opens the contact panel
described in section 7. Each link and the toggle has padding 15px 0.
Link hover: opacity drops to 50% over 200ms ease-out (motion table row 2).
There is no underline, no background pill and no active-state colour; the
opacity dip is the only hover feedback.

Centre icon frame. A fixed layer, top 0, left 0, width 100%, height
100svh, z-index 12, pointer-events none, difference blend mode. Inside
it, an icon stack is absolutely positioned at left 50%, top 50%,
translated -50%, -50%. Four small glyph placeholders live in the stack:
home, works, work and about. On the homepage the home glyph is opacity 1
and the other three are opacity 0. When the view changes, the outgoing
glyph fades to 0 and the incoming glyph fades to 1; use the chrome
show/hide timings from the motion table (700ms out, 900ms in, both
power3.out) since the glyph swap itself could not be isolated in
measurement and is labelled untriggered in the table. The glyphs are
simple geometric marks, at most 24px, bone white; they are decorative and
aria-hidden.

Chrome hide and show. When a film is playing full-screen or the contact
panel opens, the chrome can hide: navigation, wordmark and the fixed
centre marker translate up by 100px (the marker also fades to opacity 0)
and the icon frame fades to opacity 0, all over 700ms with power3.out.
Showing reverses this to y 0 and opacity 1 over 900ms with power3.out.
These values are measured from the site's own script literals and are
binding. A reset state sets y 0 instantly with no tween.

## §5 Custom cursor

The native cursor remains available; in addition a custom cursor layer
follows the pointer. It has two fixed elements, both top 0, left 0,
z-index 20, pointer-events none, colour #e9eae4, difference blend mode,
uppercase, opacity 0 by default, transitioning opacity over 300ms
(motion table row 3). Adding the visible class sets opacity 1.

- The cube: a 4px square, aspect-ratio 1, background #ffffff, positioned
  relative at left 24px, top 30px inside its wrapper, so it trails offset
  from the pointer point rather than covering it.
- The label wrapper: relative, left 36px, top 42px, flex column,
  align-items flex-start. Inside it a timer row (flex, gap 5px, 8px,
  weight 500) showing elapsed timecode of the current clip, and the label
  itself in the secondary family at 12px, weight 400, showing the current
  work title or an action word such as "View" when hovering a link.

Elements that should summon the cursor label carry a marker class; moving
over the stage shows the current work title, moving over navigation hides
the label again. The cursor layer follows the pointer with transform
translation updated per animation frame; it must not lag visibly or use
CSS transition on transform, only the 300ms opacity fade. On touch
devices the cursor layer never becomes visible. Under reduced motion the
cursor layer is removed entirely.

## §6 Works information bar

Along the bottom of the stage, a bar of width 100%, display grid, three
equal columns, align-items center, padding 16px 20px, font-size 10px,
weight 400, line-height 19px, letter-spacing 12%, uppercase, colour
#e9eae4. Left column: the current work index and title, for example
"01 — Evidence of Beauty". Centre column: flex, justify-content center,
the category word. Right column: flex, justify-content flex-end, the
year or the word "Film". When the carousel advances, the bar text updates
to the new work; crossfade the text over 400ms linear, matching the
measured progress-readout fade, and label this as an inference in code
comments because the bar's own transition could not be isolated during
measurement. The bar is part of the stage, not fixed; it sits at the
bottom because the page container aligns content to the end. The partner
credit link (section 8) overlaps the bottom right corner above this bar,
so keep the right column text clear of the final 130px on wide screens.

## §7 Contact panel

The Contact toggle opens a panel containing exactly this fictional block,
set in the same micro-type, uppercase, bone white on #060403: a street
line such as "7 Lantern Passage", a city line such as "Northbridge", the
tagline "For culture and its counter", a "Work with us" line, the address
hello@counterlight.example followed by further words so it is not
sentence-final, and two social links labelled Instagram and LinkedIn
pointing at placeholder example addresses. In measurement this block was
present in the document text after the navigation labels, confirming it
is part of the homepage rather than a separate page. The panel opens with
the chrome-hide motion from section 4 (700ms power3.out) and closes with
the show motion (900ms power3.out); the panel's own entrance curve could
not be triggered in isolation and is labelled untriggered in the motion
table, so do not add extra easing flourishes. The toggle must expose
aria-expanded, the panel must be reachable by keyboard, and Escape closes
it and returns focus to the toggle.

## §8 Partner credit link with rolling arrow

At the bottom right, absolutely positioned bottom 2px, right 10px, sits a
partner credit link: a flex row, align-items baseline, gap 14px, padding
16px 10px, pointer-events auto, z-index 10. It contains a small partner
wordmark placeholder (text such as "Studio Lantern" in the primary
grotesque, about 60px wide, 16px tall) and a 15px by 15px arrow box:
relative, overflow hidden, flex centred. Inside the box are two copies of
an 8px by 8px diagonal arrow glyph. The resting copy sits at its natural
position; the incoming copy is absolute at left 50%, top 50%, translated
-150%, 150%, hidden below-left of the box.

On hover, three transforms run together over 450ms with
cubic-bezier(0.83, 0.12, 0.35, 0.96): the resting arrow translates to
150%, -150% (exits top-right), the incoming arrow translates to -50%,
-50% (lands centred), and the partner wordmark translates 10px on X.
On mouse-leave all three return over the same 450ms curve. This is the
one interaction captured directly in the browser's animation timeline
during measurement, six events in total (three elements in, three out),
and it is the reference motion for the whole page: slow, mechanical,
no overshoot. Reproduce it exactly, including the 10px wordmark shift,
which is easy to miss.

## §9 Scroll behaviour

A smooth-scroll library is loaded and its stylesheet rules are part of the
measured CSS: html and body height auto under the library class, stopped
state overflow clip, nested scroll regions contain overscroll, iframes
lose pointer events while smoothing. On the homepage itself there is
nothing to scroll: the stage is one viewport tall, wheel and drag drive
the carousel, and window scroll position stays at 0. Keep the library
wired so that if the contact panel content ever exceeds the viewport it
scrolls smoothly inside the panel, with the stage locked behind it.
Free alternative: native scrolling with scroll-behavior smooth inside the
panel only; never apply smooth behaviour to the stage itself.

## §8A Motion Table

Sources are labelled per row. CDP means the animation was captured in the
browser's own animation timeline during measurement. CSS means the value
was measured in the served stylesheet. JS means the value was measured as
a literal in the served script. Trust order is CDP first, then CSS, then
JS. Rows marked untriggered could not be fired during measurement; build
them as specified but do not claim they were observed.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|-----------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Hover partner credit link, and mouse-leave | Resting arrow transform; incoming arrow transform; partner wordmark transform | Arrow 0,0 → translate(150%, -150%); incoming translate(-150%, 150%) → translate(-50%, -50%); wordmark 0 → translateX(10px); all reverse on leave | 450ms, delay 0ms, no stagger, three elements simultaneous | cubic-bezier(0.83, 0.12, 0.35, 0.96) | None; stage locked, scrollY stays 0 | Plain CSS transition; no library needed | No roll; arrows static, wordmark static | CDP, 6 events captured (3 in, 3 out) |
| 2 | Hover navigation link or toggle | Link opacity | 1 → 0.5, reverse on leave | 200ms, delay 0ms | ease-out | None | Plain CSS transition | Instant opacity change, no transition | CSS |
| 3 | Pointer enters stage or a marked element | Cursor cube and cursor label opacity | 0 → 1 with visible class, 1 → 0 on leave | 300ms, delay 0ms | Default ease (no curve stated in CSS) | None; follows pointer per frame | Plain CSS transition plus rAF pointer tracking; free alternative is the same rAF code | Cursor layer removed | CSS |
| 4 | Chrome hide (film focus or contact open) | Navigation, wordmark, centre marker transform Y; marker and icon frame opacity | y 0 → y -100px; opacity 1 → 0 for marker and icon frame | 700ms, delay 0ms, all targets simultaneous | power3.out | None | GSAP tween; free alternative: Web Animations API with cubic-bezier(0.215, 0.61, 0.355, 1) approximation, or Motion One | Instant hide, no translation | JS |
| 5 | Chrome show (contact close, film unfocus) | Same elements as row 4 | y -100px → y 0; opacity 0 → 1 | 900ms, delay 0ms, simultaneous | power3.out | None | GSAP tween; free alternative as row 4 | Instant show | JS |
| 6 | Loader completes; also works bar text change | Percentage readout opacity; works bar text opacity | 1 → 0 for readout; bar text crossfades old → new | 400ms, delay 0ms | Linear (ease none) | None | GSAP tween; free alternative: CSS opacity transition 400ms linear | Readout never shown; bar text swaps instantly | JS for readout; bar crossfade inferred, untriggered |
| 7 | Icon frame fade during view change | Icon frame opacity | 0 → 1 on show; 1 → 0 is row 4 | 400ms, delay 0ms | Default tween ease (none stated) | None | GSAP tween; free alternative: CSS transition | Instant | JS |
| 8 | Small interface nudges (measured literals, exact targets not isolated) | Unspecified small elements, transform or opacity | Start state → end state per element | 150ms with power2.out; 300ms with power3.out; 500ms linear | power2.out; power3.out; linear | None | GSAP; free alternative: WAAPI with matching curves | Instant | JS, untriggered as specific elements |
| 9 | Carousel advance by wheel, drag or swipe | WebGL shader plane, frame blend | Current placeholder frame → next placeholder frame | Duration not captured; use 900ms to match chrome show | Custom shader curve exists in script as named bezier paths; use cubic-bezier(0.28, 0.304, 0.154, 0.658) style easing in the shader mix | Wheel captured by stage; page does not scroll | WebGL plus GSAP; free alternative: canvas 2D crossfade 900ms | Instant frame swap, no distortion | JS curve measured; advance observed, timing untriggered |
| 10 | Contact panel open and close | Panel opacity and Y offset, with chrome rows 4 and 5 | Hidden → visible; visible → hidden | 700ms open, 900ms close, delay 0ms | power3.out; a named custom curve for contact exists in script: cubic path M0,0 C0.255,0.335 0.444,0.742 0.515,0.81 0.652,0.942 0.818,1.001 1,1 | Panel scrolls internally if needed; stage locked | GSAP with CustomEase; free alternative: WAAPI cubic-bezier(0.255, 0.335, 0.515, 0.81) | Instant toggle | JS, untriggered in isolation |

Named custom easing paths measured in the script, for reuse where a row
calls for them: contact M0,0 C0.255,0.335 0.444,0.742 0.515,0.81
0.652,0.942 0.818,1.001 1,1; backstage M0,0 C0.339,0.012 0.389,0.533
0.589,0.815 0.773,1.017 1,1 1,1; shaders M0,0 C0.28,0.304 0.154,0.658
0.311,0.808 0.477,0.967 0.733,0.983 1,1; talents M0,0 C0.244,0.14
0.153,0.707 0.388,0.871 0.572,1 0.723,1 1,1. These are tween-library
custom eases; if you use the free WAAPI alternative, approximate each
with the first control segment as a cubic-bezier and note the substitution
in a comment. No stagger values were measured anywhere on this page;
stagger is 0 in every row and elements that move together start together.

## Responsive

One breakpoint governs everything: max-width 768px.

- Navigation: becomes a flex row instead of the three-column grid, fixed
  at top 51px, left 12px, padding 0. Links get padding 15px 8px, the
  toggle padding 10px 4px, and the right group gap collapses from 40px
  to 0. The centre Works link is no longer centred by grid; order is
  simply left to right.
- Wordmark: image width 131px instead of 158px; the link moves to top 0,
  left 0 with padding 20px 20px 0.
- Navigation link hover: opacity stays 100% and the transition is removed
  entirely at this width. Do not leave a stuck half-opacity link on touch.
- Works bar: grid collapses to one column and the centre column is
  display none, so only index, title and the right item remain, stacked
  in reading order.
- Partner credit link: gap 6px instead of 14px; arrow box 12px by 12px
  instead of 15px; arrow glyph 7px, with a later rule setting 8px, so
  8px wins; partner wordmark 44px wide, 12px tall; all hover transforms
  are disabled (transform none) and the incoming arrow is display none,
  and transitions are removed. The rolling arrow simply does not exist
  on small screens.
- Stage, loader, cursor: stage remains 100svh; loader remains 100vh;
  cursor layer never shows on touch. Measured mobile viewport 390 by
  844 showed no horizontal overflow (scroll width equal to inner width)
  and the hidden h1 computed at 16px; reproduce the no-overflow result
  and check it at 390px width before finishing.
- Type scale does not change at the breakpoint. Chrome stays 12px, works
  bar stays 10px. If text wraps, let the works bar grow upward; never
  shrink the film stage below 100svh.

## What does not exist

- No hero headline, subheadline or call-to-action button over the film.
- No scrolling sections below the stage: no about block, no services
  grid, no client logo wall, no testimonials, no news list.
- No pricing, rates, budgets or currency figures of any kind.
- No newsletter signup, no contact form fields; contact is the panel in
  section 7 with an example-domain address only.
- No cookie banner, no age gate, no pop-up modal other than the contact
  panel.
- No visible scrollbar, no scroll progress bar, no back-to-top button.
- No footer sitemap; the works bar and partner credit are the bottom of
  the page.
- No sound toggle, because placeholder clips have no audio.
- No light mode. The light theme surface #e9eae4 exists in CSS for other
  views, but the homepage is dark only.
- No search, no language switcher, no account or login.

## Build

Build as a single self-contained page. Suggested structure: a header
containing the wordmark link, the navigation grid and the icon frame; a
main stage containing the shader canvas, the loader layer with its canvas
and percentage readout, the cursor cube and label, and the works bar; the
contact panel as a section toggled by the Contact button; and the partner
credit link positioned over the bottom right. Keep z-index order exactly:
shader canvas lowest, loader canvas 5, navigation and loader 10,
wordmark 11, icon frame 12, cursor 20, percentage readout 50.

Implementation notes. Preload placeholder media and drive the percentage
from real load events. Drive chrome hide and show with a tween library
(GSAP is the measured choice; Motion One or the Web Animations API are
acceptable free alternatives with the curves named in the table). Drive
the carousel with WebGL if available and fall back to a canvas 2D
crossfade with identical timing if not; the fallback must still advance
on wheel, drag and swipe and must still update the works bar and cursor
label. Difference blending on navigation, wordmark, icon frame and cursor
is mandatory; test legibility over a bright placeholder frame and a dark
one. Every interactive element needs a visible focus state that does not
rely on colour alone: use a 1px outline in #e9eae4 offset by 4px, since
the measured design has no focus style and keyboard users must not be
left without one. Label every placeholder frame for assistive technology
and give the carousel region an aria-label naming the current work.

## Verify

Before calling the build done, check each item and fix failures rather
than explaining them away:

1. Loader counts 0% to 100% from real preload progress, never backwards,
   then the readout fades over 400ms linear and the loader stops
   intercepting clicks.
2. Navigation is a three-column grid at desktop width with Works centred,
   Talents, Contact and About right-aligned with 40px gaps, padding
   7px 20.5px, 12px uppercase weight 500, difference blend.
3. Wordmark is 158px wide at top 18px, left 20.5px; at 390px viewport it
   is 131px and navigation sits at top 51px, left 12px with no horizontal
   overflow.
4. Partner credit hover rolls both arrows and shifts the wordmark 10px,
   all over 450ms cubic-bezier(0.83, 0.12, 0.35, 0.96), and reverses on
   leave; at mobile width none of it moves.
5. Navigation hover dips opacity to 50% over 200ms ease-out on desktop
   and does nothing at mobile width.
6. Cursor cube is 4px, label shows the current work title, opacity fades
   over 300ms, and the layer is absent on touch and under reduced motion.
7. Chrome hide runs 700ms power3.out to y -100px; chrome show runs 900ms
   power3.out back to y 0.
8. Wheel, drag and swipe advance the carousel, update the works bar, and
   window scroll position remains 0 throughout.
9. Works bar is 10px, line-height 19px, letter-spacing 12%, padding
   16px 20px, three columns on desktop, one column with centre hidden on
   mobile.
10. Colours are exactly #060403, #000000, #e9eae4, #ffffff and #676767 in
    the chrome, with no other hex values outside placeholder media.
11. With reduced motion emulated: no loader, no shader distortion, no
    rolling arrow, no cursor layer, instant chrome and frame changes.
12. Keyboard only: wordmark, Works, Talents, Contact toggle and About are
    reachable in order, focus outline visible, Escape closes the contact
    panel and returns focus to the toggle.
13. No real brand, person, place, price, currency amount or telephone
    number appears anywhere; the only contact address uses the example
    domain and is never sentence-final.
