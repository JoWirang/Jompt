---
title: Veld en Vorm — Architecture Through Narrative, Maximalism Through Minimalism
sourceUrl: https://dmva-architecten.be/
siteType: Real Estate & Architecture
author: agot
tags: architecture studio, day night video hero, oversized statements, pill navigation, monochrome palette
---

# Veld en Vorm — Architecture Through Narrative, Maximalism Through Minimalism

## Role

You are a senior front-end engineer building a single-page site for Veld en Vorm, a fictional architecture studio that treats every commission as a story told through space. The mood is stark, confident, and typographic: white and near-black surfaces, one cool grey-blue for quiet text, oversized light-weight statements that shout and then fall silent, pill-shaped navigation buttons with hairline black borders, and a full-width film panel that can show the same building by day and by night. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a top navigation with a studio wordmark, six section links presented as pill buttons, a language indicator, and a menu button that opens a full overlay menu with the same links and a close control; a hero built from a short provocative statement line, the studio name set as a huge headline, and a wide sixteen-by-nine film panel holding two muted looping placeholder films, one for day and one for night, with only one visible at a time; a sequence of vision statements, each pairing a small lead-in phrase with an oversized line, covering narrative in the city, a shout followed by silence, maximalism achieved through minimalism, interventions that are either large in mass or acupunctural, and an emotional, almost vocal statement about architecture; a materiality band where one word repeats three times at display size beside project imagery placeholders; a news section with a heading, a more-news link, and at least one dated news item with a read-more link; and a footer repeating the six section links. All copy, names, dates, and links in your build are invented for Veld en Vorm. Every photograph and film is a labelled placeholder panel, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real studio name, project name, person name, place name, slogan, or sentence from the reference, in any language. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every photograph and both films. The day and night films are drawn locally as labelled panels with a slow local shimmer and a day-night toggle; never embed, hotlink, or imitate a real project film, and never name a real building or client.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to studio@veldenvorm.example for new commissions. Write every amount in words, with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page, hovered controls, clicked the menu control, and scrolled in steps, recording the animations the browser actually started. Rows labelled CSS-measured were read from served stylesheets and were not triggered in that session, so implement them faithfully and label them untriggered in your own notes. Rows labelled JS-measured were read as literals from the served script bundle.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML of about thirty-eight kilobytes, four stylesheets totalling about one hundred and twenty kilobytes, and a main script bundle of about three hundred and eighty-four kilobytes, plus rendered capture sessions. Three capture variants were run. A document-ready session that scrolled in steps recorded zero animation events, because the page motion is driven largely by a scroll-triggered script library that animates through animation frames rather than browser-registered animations, and its film panel kept the load event from settling. A media-blocked session that refused images, films, and fonts also recorded zero events. A third, interaction-led session that hovered navigation and image elements, clicked the menu control, and scrolled in steps recorded two animation events, both of them a two-hundred-millisecond transform transition with ease timing on project imagery responding to hover. Both events are genuine page motion; neither was a consent, loader, spinner, player, or skeleton artefact, so both count. Desktop page height was about six thousand seven hundred and forty-one pixels at a nineteen-twenty by one-thousand viewport, the rendered headline size was one hundred pixels, and the mobile pass at three hundred and ninety by eight-hundred and forty-four reported no horizontal overflow and a headline size of thirty pixels. No form was submitted and no account was created during capture.
- The served homepage contains two video elements in its markup, both muted, autoplaying, and looping, one marked visible for the day film and one carrying a night marker, inside a wrapper with a sixteen-by-nine aspect ratio and hidden overflow. In your build both films are labelled placeholder panels; keep the day-night pairing and the single-visible-film behaviour, and add a clear toggle so the night state is reachable without waiting.
- Reduced motion is a first-class requirement. The served stylesheets do not expose a dedicated reduced-motion block, so the fallbacks in section 8A are your responsibility: statements appear in final position immediately, the film shimmer stops, hover transforms are removed, and every control stays reachable.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Navigation, the overlay menu, the day-night toggle, and news links are locally interactive only with invented data; nothing is sent anywhere.

# Replica Specification

## §1 Palette and type

The palette is monochrome with one cool grey-blue voice. Use these exact values, counted from the served stylesheets:

- Ink: #1E1E1E, the dominant text and surface tone, with pure black #000000 for borders, pill outlines, and the darkest panels.
- Paper: #FFFFFF, the page ground and the pill button fill.
- Cool grey-blue: #B2B8C3, the quiet secondary tone used for muted text, hairlines, and inactive states, tied with ink as the most repeated colour in the served styles.
- Mid greys: #313131 for secondary dark surfaces, #919191 for captions, and light panel greys #DDDDDD and #EEEEEE for placeholder grounds.
- No saturated brand colour exists on the reference homepage; the only saturated values in the served styles belong to generic editor and slider defaults and must not be used. Accent comes from photography placeholders and typography alone.

Type is a single grotesque family used at light weight for statements and regular weight for interface text, with a monospace fallback named in the served styles for small technical labels. In the build, use a locally available grotesque stack throughout and a mono stack for dates and labels; do not load web fonts. Measured sizes from the served styles follow a rem scale: interface text at one point six rem, lead text at one point eight and two rem, subheadings at two point five and three rem, section headings at four and five rem, statement lines at six rem with eight rem line height at weight three hundred, and the largest display lines at seven rem. The rendered hero headline measured one hundred pixels on desktop and thirty pixels on mobile. Pill buttons carry padding of zero point nine rem top, seven rem right, one point two rem bottom, and two point five rem left, a one-pixel solid black border, a five-rem border radius, a white fill, black text at one point six rem, and no wrapping; the generous right padding leaves room for an arrow or index mark inside the pill.

## §2 Navigation and overlay menu

The header holds the studio wordmark placeholder at the left and a row of six pill buttons — projects, vision, publications, news, contact, and about — each styled exactly as the pill specification in section 1, plus a language indicator and a menu button. The menu button opens a full overlay carrying the same six links at large size and a close control; the overlay is the primary navigation on narrow viewports, where the pill row collapses. The hamburger mark is built from stacked spans that overflow hidden and transition over two hundred milliseconds, so the icon can morph when the overlay opens. Opening and closing the overlay must move focus into it, trap focus while open, close on the escape key, and return focus to the menu button. Links are local anchors to page sections or example-domain addresses written mid-sentence; no real route exists in the build.

## §3 Hero statement and day-night film

The hero opens with a short provocative statement in medium type — an invented line to the effect that a building does not have to make sense to everyone — followed by the studio name as the huge headline at the measured one-hundred-pixel desktop size, with a small stacked monogram placeholder beside it. Below, the film wrapper spans the content width at a sixteen-by-nine aspect ratio with hidden overflow and holds two stacked placeholder film panels: a day panel, visible first, and a night panel, hidden until toggled. Each panel is labelled, carries a slow local shimmer suggesting moving light, and is muted and looping in spirit only; no real footage plays. A day-night toggle control, styled as a pill, swaps which panel is visible with the opacity timing from section 8A. Nothing else competes with the film: no headline overlay, no call-to-action pair, and no scroll indicator was recorded.

## §4 Vision statements

A sequence of five statement blocks carries the studio vision, each pairing a small lead-in phrase with an oversized light-weight line, alternating alignment so the page rhythm swings left and right as it scrolls. The statements, all reworded and invented, cover: a narrative unfolding amid urban chaos, introduced by a vision label; a shout and then a silence; maximalism achieved through minimalism; an intervention that can concern a large mass or be acupunctural; and an emotional, drawn-out vocal line about architecture, where a repeated vowel stretches across the measure before the word architecture lands. Set the oversized lines at the six-rem statement size with eight-rem leading on desktop, scaling down through the breakpoints in the Responsive section. Reveal behaviour is scroll-triggered through the script library pattern described in section 8A: lines rise and fade once when they enter the viewport. Keep the blocks text-only; no icons, numbers, or supporting paragraphs interrupt them.

## §5 Materiality band and project imagery

A band repeats one word — materiality — three times at display size, stacked or running across the measure, beside and between project imagery placeholders. The imagery uses the hover behaviour recorded in the rendered session: project thumbnails sit in overflow-hidden frames with the image absolutely positioned to cover the frame, and on hover the image transforms over two hundred milliseconds with ease timing. In the build, each placeholder panel scales very slightly inside its frame on hover and returns on leave, using exactly that timing, and the frame clips the overflow. Captions, if shown, use the mid-grey caption tone at small size with invented project names that name no real building, client, or place.

## §6 News and footer

A news section carries a display heading, a more-news pill link, and dated news items; the reference shows at least one item with a date line, a short title, and a read-more link. In the build, show three invented items, each with a mono date, a title in lead size, and a read-more text link, separated by hairlines in the cool grey-blue. Dates are invented and written as day, month, and year numerals with no other meaning. The footer repeats the six section links in a simple row or column on the paper ground, with the wordmark placeholder and a copyright line naming the fictional studio. No address block, telephone number, social icon row, newsletter form, or legal link farm is present; keep the footer to links, wordmark, and copyright.

## §7 Slider and script-library behaviour

The served script bundle includes a touch slider library and a scroll-triggered animation library, and the served styles carry the slider preloader spin and a pulsating indicator keyframe. No slider is required to explain the recorded homepage structure, so the build does not need a carousel; if you add a project image slider inside the materiality band, it must use the measured timings in section 8A, pause on hover and focus, and never autoplay under reduced motion. Scroll-triggered reveals follow the library pattern of short tweens between two hundred and five hundred milliseconds, matching the duration literals read from the bundle. Do not load either library from a network; a small local intersection-observer helper is the free alternative and is sufficient.

## §8A Motion Table

Trust order for every row: rendered capture first, then CSS-measured values, then script literals. The rendered session recorded exactly two events, both in row one; the two earlier sessions recorded zero, for the reasons stated in the Rules. Library column: the reference uses a scroll-triggered tween library and a touch slider library; the free alternative is a small local helper using the intersection observer and the Web Animations API, with no dependency. Scroll behaviour: statement reveals fire once on entry and are not scrubbed; nothing in the recorded set is tied continuously to scroll position. Reduced motion: every row resolves to its final state immediately, hover transforms and shimmer stop, and the overlay menu opens without animation.

| # | Element and trigger | From to | Duration and delay | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Project imagery inside its frame, on hover and leave | Image scales slightly within the clipping frame and returns | 200ms, delay 0ms, recorded twice | ease | Rendered |
| 2 | Pill buttons and main menu links, on hover | Fill, text colour, and border shift between white ground and black ground states | 200ms, delay 0ms, the dominant transition in the served styles with forty occurrences | ease | CSS-measured |
| 3 | Secondary interface elements, on hover or state change | Colour and background settle to their active state | 300ms, delay 0ms, six occurrences | ease | CSS-measured |
| 4 | Sliding panels and image frames, on state change | Transform moves the panel into or out of place | 400ms, delay 0ms, two occurrences | ease | CSS-measured |
| 5 | Day and night film panels, on toggle | Outgoing panel fades out while the incoming panel fades in, one visible at a time | 500ms opacity, delay 0ms | ease | CSS-measured |
| 6 | Hamburger spans, on menu open and close | Stacked spans shift and clip to morph the icon | 200ms, delay 0ms | ease | CSS-measured |
| 7 | Vision statement lines, on scroll into view | Line rises from below with a fade to full opacity, once | 300ms to 500ms by block, delay 0ms, from bundle duration literals of zero point three, zero point four, and zero point five seconds | ease-out family as written in the build notes | JS-measured |
| 8 | Pulsating indicator, continuous | Opacity and scale pulse in a loop | 1000ms, infinite | ease-out | CSS-measured |
| 9 | Slider preloader, while a slider loads | Ring rotates in a loop; build only if a slider is added, and never as a page loader | 1000ms, infinite | linear | CSS-measured |

Filled count: nine of nine rows carry a measured duration and easing, but only row one was triggered and recorded in the rendered session; rows two to six, eight, and nine are CSS-measured and row seven is JS-measured, and all eight must be labelled untriggered in the build notes. The served styles contain fifty-five transition declarations in total, dominated by the two-hundred-millisecond ease of row two, and exactly two keyframe animations, rows eight and nine. No consent banner, page loader, or skeleton animation appeared in any recorded session, and none should be built.

## Responsive

The served styles switch layouts most often at nine hundred and seventy-nine pixels and at seven hundred and sixty-six pixels, with further breakpoints near thirteen hundred and ninety-nine, ten hundred and seventy-nine, and five hundred and sixty-four pixels. In the build: above nine hundred and seventy-nine pixels the pill navigation row is fully visible, statement lines sit at the six-rem size, and the hero headline measures one hundred pixels; between seven hundred and sixty-seven and nine hundred and seventy-nine pixels the pill row tightens, statements step down toward four rem, and the materiality band stacks its repeated word above the imagery; at seven hundred and sixty-six pixels and below the pill row is replaced by the menu button and overlay, statements step down toward two point five to three rem, news items stack, and the hero headline measures thirty pixels, matching the rendered mobile pass. The film wrapper keeps its sixteen-by-nine ratio at every width. The rendered mobile pass at three hundred and ninety pixels wide reported no horizontal overflow; your build must match that, with the stretched-vowel statement line allowed to wrap or scale rather than overflow, and touch targets at least forty-four pixels tall.

## What does not exist

- No pricing, fees table, checkout, account system, or client login.
- No project filter, search box, map of projects, or case-study index on the homepage itself.
- No contact form, address block, telephone number, or newsletter signup.
- No testimonial carousel, client logo strip, awards list, or statistics counter in the recorded structure.
- No cookie or consent banner animation in the recorded motion set.
- No audio, voiceover, or sound toggle; both films are muted by design.
- No dark-mode toggle; the day-night film toggle changes the film panel only, never the page theme.
- No blog grid beyond the dated news items, and no comment section anywhere.

## Build

Build one self-contained HTML document with inline styles and a small inline script. Structure it semantically: header with wordmark, pill navigation, language indicator, and menu button; an overlay menu dialog; main with hero statement, headline, day-night film wrapper, five vision statements, materiality band, and news section; and a footer. Drive statement reveals with an intersection observer and the Web Animations API at the JS-measured durations, hover states with the CSS-measured transitions, and the film toggle with the five-hundred-millisecond opacity crossfade, keeping exactly one film panel visible and updating the toggle label and pressed state. Placeholder panels are labelled divs in the light panel greys with a short text label naming the day film, night film, or project image that would sit there. All links are local anchors or example-domain addresses written mid-sentence. Respect the reduced-motion media query in both styles and script: when it matches, statements appear immediately, shimmer and pulse stop, hover transforms are removed, and the overlay opens instantly. Keep the whole file free of external requests, tracking, and analytics.

## Verify

- Open the built page at nineteen-twenty by one-thousand and confirm the hero headline measures about one hundred pixels, the day film panel is visible first, and the night toggle crossfades over five hundred milliseconds with exactly one panel visible afterwards.
- Hover a project image and confirm the transform runs over two hundred milliseconds with ease timing inside its clipping frame, matching the two rendered events.
- Open and close the overlay menu by pointer, keyboard, and escape key, confirming focus moves in, stays trapped, and returns to the menu button.
- Scroll through the vision statements and confirm each rises and fades once at three hundred to five hundred milliseconds, with no scrubbing and no repeat on scroll back.
- Confirm the page contains no external asset request, no real studio, project, person, or place name, and no sentence in any language copied from a real studio site.
- Confirm every email address uses the example domain and never ends a sentence, no currency symbol or code appears, and no telephone number appears.
- Resize to three hundred and ninety by eight-hundred and forty-four and confirm no horizontal overflow, a headline near thirty pixels, overlay-only navigation, and the film wrapper still at sixteen by nine.
- Enable reduced motion and confirm all statements are present immediately, with no shimmer, pulse, hover transform, or menu animation.
