---
title: Vellum Vellum Vellum Studio
sourceUrl: https://andandand.studio/
siteType: Agency & Studio
author: tole
tags: architecture, interiors, horizontal-gallery, minimal, serif
---

# Vellum Vellum Vellum Studio

## Role

You are a front-end developer building a single-page homepage, with one secondary about view reached from the navigation, for Vellum Vellum Vellum Studio, a design practice working across architecture, interiors, product design, and creative direction. Build the homepage in this order: a small top navigation row; the studio name set as four giant words spread across the full width of the page, with one repeated word in italics; and a very wide horizontal gallery of interior photographs separated by huge amounts of white space, which travels sideways as the reader scrolls down. There is no conventional footer on the homepage, no hero image, no headline paragraph, no project list, no pricing, no login, and no checkout. The about view holds two black-and-white founder portraits in a left column, a studio description in a right-hand text column, the studio name again in large type at the lower left, and a quiet newsletter and contact block below.

## Goal

The page should feel almost empty: black serif type on a plain white field, with photographs appearing one at a time, small to medium in size, set at different heights and mostly isolated in white space. Nothing competes with the name and the images. The signature behaviours are the sideways gallery driven by ordinary vertical scrolling, and the photographs resting washed out in pale grey until they are revealed in full colour. The about view keeps the same restraint: portraits, three short paragraphs, large type, and a small inert form. Every photograph and portrait is a labelled placeholder box; no real photography or video is loaded.

## Rules

- Use only the fictional studio name, people, copy, and contact detail written in this prompt. Invent no further projects, clients, awards, statistics, addresses, or biographical claims.
- Keep the palette to the two measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; every other tone, including the warm colours inside the photograph placeholders and the pale grey of the washed-out state, is described in words and mixed from those two colours at partial opacity or shown as a labelled tint.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled in its final readable state or change state plainly with no invented timing.
- The sideways gallery is driven by scroll position, not by a clock: it must track the reader's scrolling smoothly and reversibly, and it must never trap the reader or hide content from keyboard navigation.
- A photograph placeholder must never stay unreadable: on touch screens, on keyboard focus, and under reduced-motion preferences, placeholders rest in their revealed, full-colour state.
- Respect reduced-motion preferences: when reduced motion is requested, present the gallery as a plain vertical stack in reading order, show every placeholder revealed at once, and remove the load fades.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@vellumvellumvellum.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: interior photograph, warm wood kitchen".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values were measured in the stylesheet; no other colour values exist there, so none are invented here:

- Black #000: all text, the giant studio name, the navigation, and the portrait placeholders' darkest tones.
- White #FFF: the page ground everywhere, the space between photographs, and the lightest tones in the placeholders.

Colour beyond these values is described in words only. In their revealed state the interior photographs are full colour: warm wood, a deep red kitchen island, green plants, and pale stone. In their resting state the same photographs look washed out, a very pale grey, almost disappearing into the white page. The two founder portraits on the about view are black-and-white. Placeholder fills for the photographs are soft tints mixed from black and white at partial opacity, warmed or cooled in words in each label; do not introduce any further hex value to fake the photographic colours. The overall impression is a white page, black type, and colour that exists only inside the photographs, and only once they are revealed.

Typography by character only, never by name. The giant studio name is set in very large, bold letters with small, refined serifs, spread in a single wide row across the whole width so the four words sit far apart with white space between them; one of the three repeated words is set in a matching italic serif, which reads as a quiet joke inside an otherwise formal name. The top navigation and the body copy use a small, plain serif at a comfortable reading size. The founders' roles on the about view are set in italic serif. Form labels and small utility lines use the same small serif, plain and unadorned. There is no sans-serif display type, no monospace, and no uppercase shouting anywhere in the visible design; even the navigation is sentence case. Corners are square throughout: photographs, portraits, and form fields have no rounding, no borders worth naming, and no shadows.

## Top navigation

At the very top of the homepage stands one quiet row of four small serif items, spread across the width rather than clustered: "Gallery", "Index", "About", and "Inquire". "About" opens the about view described below. The destinations of "Gallery", "Index", and "Inquire" were not verified, so those three render as static, inert text in the build; none of them navigates, opens a menu, or expands. No logo mark, wordmark image, search field, or menu button accompanies the row; the giant name below does all of that work. No hover change on the navigation was recorded, so the items rest still.

## Giant studio name

Directly below the navigation, the words "Vellum Vellum Vellum Studio" stand in a single wide row spread across the full width of the page, each word very large, bold, and serifed, with generous white gaps between the words. The first "Vellum" is set in italics and the other three words upright, as on first load. Which of the repeated words is italic was observed to change between loads and between pages, with no visible transition, an instant change of type style; that switching is not reproduced in the build, which always shows the first word italic. There is no tagline, strapline, date, or location line under the name. The name is present and settled from the start; no entrance animation for the name itself was recorded.

## Horizontal gallery

Below the name, the rest of the homepage is one very wide horizontal gallery of interior photographs. The page holds 42 images in total; the build shows a representative set of eight labelled placeholder boxes and does not claim to show all 42. The placeholders are small to medium in size, placed at different heights along the strip, mostly isolated in huge amounts of white space, so that at any moment only one or two are comfortably in view. Vertical scrolling moves the strip sideways: scrolling down carries the photographs from right to left, scrolling up reverses the journey, and the movement follows the scroll position rather than playing on a timer. No conventional footer was reached at the end of the homepage, so none is built; the gallery simply ends in white space.

The eight placeholder boxes, in order, are labelled:

1. "Placeholder: interior photograph, warm wood kitchen"
2. "Placeholder: interior photograph, deep red kitchen island"
3. "Placeholder: interior photograph, plants by a window"
4. "Placeholder: interior photograph, pale stone room"
5. "Placeholder: interior photograph, warm wood living room"
6. "Placeholder: interior photograph, pale stone bathroom"
7. "Placeholder: interior photograph, plants and warm wood"
8. "Placeholder: interior photograph, deep red kitchen detail"

At rest on a pointer-driven screen, each placeholder sits washed out: very pale grey, nearly colourless, at a fraction of its full strength, as if seen through frosted glass. Bringing the pointer over a placeholder, or moving keyboard focus to it, reveals it in full colour and full strength; moving away lets it wash out again. On touch screens, where there is no pointer to hover with, the placeholders rest revealed in full colour, because the washed-out state was only ever recorded where hovering was possible. The gallery as a whole, and the first photographs within it, fade in gently as the page loads, as recorded in the motion table. No captions, project names, dates, or index numbers sit under the photographs; the labels inside the placeholder boxes are a build device, not visible copy in the design's own voice. No hover change beyond the reveal was recorded.

## About view

Choosing "About" in the navigation opens the about view, built as a second view within the same page, with a quiet "Back to Home" line as a build device for returning. The layout is two columns on the same white ground. In the left column stand two black-and-white portrait placeholders, one above the other, labelled "Placeholder: black-and-white portrait, Mara Ellison" and "Placeholder: black-and-white portrait, June Okafor". Beneath or beside each portrait, the founder's name and roles stand in small serif, the roles in italics:

- "Mara Ellison / Principal Architecture / Founder"
- "June Okafor / Creative Director / Founder"

In the right-hand column, the studio description stands in three short paragraphs of small plain serif:

"Vellum Vellum Vellum Studio is a Port Sable-based design practice encompassing a diverse range of disciplines, from architecture and interiors to product design and creative direction. Driven by an original vision of beauty, the work is underscored by an artistry and unique understanding of the blurred lines between nostalgia and modernity."

"The practice leads a new wave in design, where personal ritual, wellness and self-expression meet the rigour and precision of architectural design."

"Vellum Vellum Vellum Studio proudly donates a portion of our profits to charitable foundations."

At the lower left of the about view, the studio name appears again in large bold serif type, "Vellum Vellum Vellum Studio", with the first word italic, echoing the homepage. Below the description stands a newsletter block: the word "Newsletter", an email field labelled "Your email", a "Submit" control, and the line "I accept our Terms and Privacy Policy". The form renders static and inert in the build; its behaviour was not observed, no address is collected, and nothing is sent. Around it stand a few quiet utility lines, all static and inert because their destinations were not verified: "Work with us", "Start a Project", "Press", the contact address hello@vellumvellumvellum.example as inert text, "Social", "Photo Journal", "Professional Profile", and "Site credit". No street address, telephone number, map, or opening hours appear anywhere.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 899 animations were recorded as started; on mobile, 35. No intro gate was found on either viewport. The desktop page measured 3600 px tall and the mobile page 3376 px tall, a scroll length of roughly four viewports at both sizes, consistent with vertical scrolling driving the sideways gallery. The in-page sampler watched computed opacity and transform: the gallery section faded from near-transparent to fully opaque on load at both sizes, gallery images moved between opacity 0 and 1, and no transform movement was sampled on any watched element. The counts below include repeated recordings of the same systems as the capture scrolled and hovered; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Sideways gallery journey | Scroll | The horizontal gallery strip | The strip of photographs travels left as the reader scrolls down and returns as the reader scrolls up, following the scroll position smoothly and continuously; no transform animation was sampled in the rendered capture, so the movement is script-driven from scroll position | not recorded | not recorded | not recorded | not recorded | Measured as scroll-driven behaviour, not timed; no duration applies |
| Photograph reveal | Hover, and keyboard focus in the build | Gallery photographs, recorded several hundred times on desktop as paired filter and opacity transitions | A photograph rests washed out, very pale grey and nearly colourless at a fraction of full strength, and on hover eases to full colour and full opacity; leaving lets it wash out again; interrupted recordings show shorter partial durations, consistent with the transition reversing mid-way | 300 ms | 0 ms | ease | Filter and opacity only; one iteration; fill backwards | Measured in rendered capture on desktop, matching the measured stylesheet rule for the washed-out resting state; not recorded on mobile, where no hover exists, so touch builds rest revealed |
| Gallery section fade | Load | The gallery section as a whole, recorded once on each viewport | The section fades from near-transparent, sampled from about 0.09 opacity on desktop and about 0.03 on mobile, up to fully opaque, with no movement | 600 ms | 0 ms | ease-out | Opacity only; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Photograph fade-in | Load | Gallery photographs, 10 recorded on each viewport | Each photograph fades from opacity 0 to 1 with no movement as the page loads | 600 ms | 0 ms | ease-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile |
| Italic word switch | Load and navigation | One repeated word in the giant studio name | Which repeated word is set in italics changes between loads and pages, instantly, with no visible transition | not recorded | not recorded | not recorded | not recorded | Observed between loads; not recorded as an animation, and not built — the first word is always italic |
| Navigation hover | Hover | The four navigation items | No visible change was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the navigation still |
| Overview, background, button, and icon transitions | Not isolated | Unassigned elements in the measured stylesheet | Short opacity, background, colour, and all-property transitions exist in the stylesheet, at 50 ms, 150 ms, and 300 ms with ease or ease-in-out, but none was recorded firing in the rendered capture and none could be assigned to an observed element | not recorded | not recorded | not recorded | not recorded | Measured in stylesheet only; not recorded in rendered capture — build none of them |
| View-transition fade | Page or view change | The whole page during a view change | A fade between views, recorded only as view-transition machinery in the capture | not recorded | not recorded | not recorded | Fade in and fade out | Recorded as view-transition machinery only; not built as a page effect |
| Marquee, carousel, counter, or cursor effect | — | Whole page | None was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build none of these |

No other motion exists in the build. There is no page-transition effect, no cursor follower, no parallax layer beyond the scroll-driven gallery strip, no auto-playing media, and no entrance animation on the giant name or the navigation. The page's signature is the contrast between stillness and reveal: almost nothing moves except the sideways drift of the strip under the reader's own scrolling, and colour arrives in a photograph only while the reader is attending to it, then drains away again over the same 300 ms.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 3600 px tall and the mobile page 3376 px tall, so the scroll journey is slightly shorter on a phone rather than fundamentally different. The same load behaviour ran at both sizes: the gallery section faded in over 600 ms and ten photographs faded in over 600 ms on each viewport, and the same number of hover targets was found. One difference was recorded clearly: the paired filter and opacity reveal transitions fired several hundred times on desktop, where the capture hovered at each scroll step, and never on mobile, where there is no hover. The mobile pass therefore did not show a washed-out resting state or a hover reveal, and it did not pin down the exact small-screen arrangement of the giant name, the navigation row, or the spacing of the strip; treat the following as build decisions rather than observed facts. On narrow screens, keep the four navigation items in one spread row in small serif, let the giant name wrap or shrink so all four words stay on the page with the first word italic, keep the gallery travelling sideways under vertical scrolling with one placeholder comfortably in view at a time, rest the placeholders revealed in full colour since touch has no hover, and stack the about view into one column: portraits first, then the description, the large name, and the newsletter block. Nothing scrolls horizontally except the gallery strip inside its own scroll-driven container, and under reduced-motion preferences the gallery becomes a vertical stack at every width.

## What does not exist

- No conventional footer on the homepage; none was reached, and none is built.
- No hero image, tagline, project list, client list, pricing, or statistics anywhere.
- No captions, project names, dates, or index numbers under the gallery photographs.
- No destinations behind "Gallery", "Index", or "Inquire"; all three are inert.
- No working newsletter form; it collects nothing and sends nothing.
- No street address, telephone number, map, or opening hours.
- No italic-word switching between loads; the first repeated word is always italic.
- No navigation hover effect, marquee, carousel, counter, cursor effect, or page transition.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography or video; every visual is a labelled placeholder box.
- No sans-serif display type or monospace anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic serif stack throughout, bold with small serifs for the giant name and plain for everything else, with the two measured colours only. Lay the homepage out as: the spread navigation row with "Gallery", "Index", "About", and "Inquire", the last three inert except "About", which opens the about view; the giant name "Vellum Vellum Vellum Studio" in one wide row with the first word italic; then the sideways gallery inside a tall scroll container, carrying the eight labelled placeholder boxes at varied heights in huge white space, ending without a footer. Build the about view as a second view in the same page: two labelled black-and-white portrait placeholders with the founders' names and italic roles in a left column, the three description paragraphs in a right column, the large name at the lower left, the inert newsletter block, and the inert utility lines including hello@vellumvellumvellum.example. Drive the gallery strip from scroll position so it travels left as the reader scrolls down and returns on the way up. Implement the photograph reveal exactly as measured: on pointer-driven screens each placeholder rests washed out, pale grey and nearly colourless at a fraction of full strength, and eases filter and opacity to full colour and full strength over 300 ms with ease on hover or keyboard focus, reversing over the same timing when attention leaves; on touch screens placeholders rest revealed. Fade the gallery section and its first photographs in from transparent over 600 ms ease-out on load. Keep the name, navigation, and about view still, and every unverified link inert. Under reduced-motion preferences, stack the gallery vertically with every placeholder revealed and no fades.

## Verify

- The navigation row shows "Gallery", "Index", "About", and "Inquire" spread across the top in small serif, with only "About" doing anything.
- The giant name "Vellum Vellum Vellum Studio" spans the full width in bold serif, first word italic, with no tagline beneath it.
- Scrolling down drives the gallery strip sideways through huge white space, one or two placeholders in view at a time, and scrolling up reverses it; the homepage ends with no footer.
- On a pointer-driven screen each placeholder rests washed out in pale grey and reveals in full colour over 300 ms on hover or focus, then washes out again; on touch it rests revealed.
- The gallery section and its first photographs fade in over 600 ms on load; no other motion appears.
- The about view shows the two labelled portrait placeholders with Mara Ellison and June Okafor and their italic roles, the three description paragraphs, the large name at the lower left, the inert newsletter block, and the inert utility lines with the .example contact address.
- Only the two measured hex values appear in the build, type is serif throughout, and no real photography is loaded.
- No banner, popup, working form, video, audio, or external request appears anywhere.
- At 390 px wide the page remains one column with the sideways gallery intact, placeholders revealed, and no uncontrolled horizontal scrolling; under reduced motion the gallery stacks vertically with everything settled immediately.
