---
title: Chapter Relay — Collaborative Story Platform
sourceUrl: https://switch-lit.com/
siteType: Art, Culture & Media
author: agot
tags: collaborative-writing, storytelling, community, library, prompts
---

# Chapter Relay — Collaborative Story Platform

## Role

You are a senior front-end engineer building the public homepage for a fictional collaborative writing platform where two writers take turns writing chapters of one shared story. The page must explain the ritual, show a library of finished and in-progress stories, promote monthly prompts, and state the community values, all in a soft paper-and-sage editorial design with playful dot illustrations.

## Goal

Recreate the structure, proportions, colour system, and measured motion of the reference experience with entirely fictional platform, story, author, and community content. A visitor should understand the two-writer turn-taking idea within one screen, see the four-step process with its small animated dot diagrams, browse a story slider, and reach sign-up calls to action throughout.

## Rules

- Use only fictional platform, story, author, prompt, and community names. Do not reproduce any real platform name, story title, author handle, quotation, or programme name from the reference.
- The closing quotation must be an original fictional line attributed to a fictional writer, or omitted; never copy a real author's words.
- No video element exists in the reference homepage code; do not add hero video, background video, or canvas. Illustration is SVG dots, cards, and flat shapes.
- No currency symbols and no prices. Prizes and publishing are described in words only.
- Keep to the measured palette in section 1. Writer identity colours are the one place saturated colour appears; keep them as small dots and pills, never as section backgrounds.
- Implement every motion row in section 8A with its stated timing and source label. Do not invent scroll-jacking or parallax; the reference uses ordinary scroll with small transitions and scripted dot diagrams.
- Honour reduced motion per row even though the reference stylesheet contains no reduced-motion block; that absence is a caveat to record, not behaviour to copy.

# Replica Specification

## §1 Palette and type

Measured palette from the served stylesheet, confirmed against rendered computed styles:

- Paper `#F9F9F7` — page background and light button fill; rendered body background confirms this value.
- Ink `#000000` — primary text, dark button fill, borders.
- Sage border `#D2DDD2` — card borders, dividers, value-card outlines; the most frequent non-black colour in the stylesheet.
- Pale sage panel `#EDF0E9` — section and card fills, with a translucent variant rgba(233, 238, 231, 0.5) measured on value cards.
- Signal green `#31E992` — writer colour and success accents.
- Sky `#BED4FB`, chartreuse `#EDFE5E`, bright blue `#10B5FF`, soft yellow `#F7F0AF`, and acid `#E9FF2F` — the writer colour set; each writer picks one colour, shown as dots, pills, and chapter markers.
- Muted greys `#858585` and `#7F7F7F` — secondary meta text only.
- White `#FFFFFF` — card media backing and text on ink.

Typography:

- Display face: a heavy grotesque with tight spacing for the giant platform wordmark and section headings. Rendered measurement at 1600px viewport: wordmark and section heading both 67.6px, weight 700, line-height about 64px for the wordmark and 50px for headings, letter-spacing -0.01rem. The stylesheet sets the wordmark at 6.76rem with line-height 6.362rem on desktop and visually hides it on small screens where a compact header title takes over. Free alternative: "Archivo" weight 800 or "Inter Tight" weight 800.
- Serif-flare face for card titles, value headings, and pull quotes: a soft serif with flared terminals. Value-card titles measure 2.4rem. Free alternative: "Fraunces" with soft optical sizing, weight 400 to 600.
- Sans text face for body, buttons, and navigation: rendered body 16px. Call-to-action buttons measure 1.5rem text, 48px height, 24px radius, horizontal padding 29px. Free alternative: "Inter" or "Archivo" regular.
- Mono-leaning face for counters, step numerals, and meta labels; free alternative: "IBM Plex Mono" or "Space Grotesk" for numerals only.
- Variable-font behaviour is part of the design: menu links, footer links, story author names, and FAQ headings transition font-variation-settings over 300ms ease on hover, moving toward a heavier weight. Implement with a variable font such as "Archivo" or "Inter" variable, animating the weight axis from 400 to 700. Story cards apply the same 300ms weight shift to title and author name on hover and focus.

## §2 Page architecture

One long homepage, rendered height about 7526px at a 950px desktop viewport, in this order:

1. Top bar with navigation and account actions.
2. Hero header with giant wordmark, tagline, explanation, and sign-up call to action, plus a dot illustration.
3. Process section, four numbered steps, each with a small animated dot diagram.
4. Library section with a horizontal story slider and previous and next controls.
5. Monthly prompts section with media panel and call to action.
6. Core values section with five value cards and an active indicator.
7. Closing quotation block.
8. Footer with menu, tagline, legal line, newsletter and social links.

A full-screen menu overlay exists behind the top bar toggle, with its own navigation, sign-up and log-in actions, tagline, and legal links.

## §3 Top bar and menu

- Bar contents: primary links for home, start a story, the masked matchmaking round, prompts, library, about, and frequently asked questions; right side sign-up button and log-in link. On the homepage the bar is quiet: paper background, ink text, no shadow.
- Menu toggle is an animated two-line icon. Measured CSS choreography: the icon groups fade with 0ms duration and 200ms delay while the lines rotate and translate over 200ms, the second line delayed 200ms in one direction and the first line delayed 200ms in the other, so the hamburger folds into a close cross in two beats. Implement exactly: total sequence 400ms, lines transition transform 200ms, group opacity 0ms with 200ms delay, delays swapped between open and close states.
- Menu overlay links transition font-variation-settings 300ms ease on hover; the sign-up button inside the menu translates over 150ms ease on hover; the log-in link uses the same 300ms weight shift.
- The menu was not opened during CDP capture because the toggle was not reachable in the captured state; menu timings are CSS-measured and labelled as such in section 8A. Implement the overlay as a dialog with focus trap, Escape to close, and aria-expanded on the toggle.

## §4 Hero

- Centred composition. Small tagline line above or below the wordmark: a fictional equivalent of a collaborative-stories slogan, set in the sans face at about 20px.
- Giant wordmark at 67.6px desktop, centred, with a subtle blur treatment token in the stylesheet; keep the wordmark crisp in this build and note the blur variable as an unused-in-capture detail, or apply a 0px blur so text stays sharp.
- Dot illustration: a grid of coloured dots in the writer colour set, arranged in an eight-column wrapper with aspect ratio 9 to 1 measured in the stylesheet, positioned behind or beneath the wordmark. Dots are 14px to 22px circles in green `#31E992`, sky `#BED4FB`, chartreuse `#EDFE5E`, blue `#10B5FF`, and yellow `#F7F0AF`.
- Explanation paragraph, max-width 640px centred, about 20px, describing two writers alternating chapters as equals in imagination, ending with an inviting question. Write fresh fictional copy.
- Two calls to action: a primary dark pill button and a light pill button with shadow. Light call to action: paper `#F9F9F7` fill, ink text, radius 24px, height 48px, shadow 0 2px 6px rgba(0,0,0,0.2), hover shadow deepening to rgba(0,0,0,0.4), transition box-shadow 300ms ease. Dark alternate: ink fill, paper text, hover translate over 150ms ease. CDP capture recorded both behaviours: two box-shadow transitions at 300ms and two transform transitions at 150ms on these buttons during hover.
- Hero images lazy-load with an opacity fade: 500ms linear, CDP-recorded six times on lazy-loaded media. Apply the same fade to all below-fold imagery.

## §5 Process section

- Heading at 67.6px display face: a short fictional line meaning the process is simple.
- Four steps in a two-column alternating layout on desktop, stacked on mobile. Each step: circled numeral glyph, a title sentence in the serif-flare face, supporting controls or copy, and a dot diagram panel in pale sage `#EDF0E9` with sage border `#D2DDD2` and 12px radius.
- Step one, choose a colour: title asks which colour the writer will pick; a row of colour dots acts as a radio group; a sign-up button; three setting rows labelled chapters per writer, chapter word limit, and chapter time limit, each with a slider control. The diagram shows two writer dots. Slider dots and tracks are decorative in this build but must be real range inputs with labels for accessibility, values shown as plain numbers without units that imply pricing.
- Step two, find a partner: copy about collaborating with someone known through custom story settings, a start-a-story button, and a secondary panel for writers without a partner inviting them to a masked matchmaking round with an explore button. Diagram: partner dots and matchmaking dots.
- Step three, take turns: copy about alternating writing, reading, and editing each next chapter. Diagram: six chapter cards in sequence with two writer dots moving between them. The script bundle contains timeline animation code with sine and power easings for these diagrams; exact per-diagram timelines were not isolated during capture, so implement a gentle loop: dots pulse scale 1 to 1.25 over 1200ms sine in-out, chapter cards highlight in sequence every 900ms, and label these values as JS-informed estimates in code comments, not measured facts.
- Step four, publish: copy about submitting the finished story for featured publishing and prizes, described in words only. Diagram: a single story card with both writer colours.
- Register buttons in steps translate over 150ms ease on hover, matching the measured button rule.

## §6 Library slider

- Section heading at display size, previous and next arrow buttons at the right, and a see-all link.
- Slider of story cards. Card: cover media with 6px radius and a tall 150 percent padding-box aspect, title in serif-flare, and a byline reading written by, then two author names each preceded by their writer colour dot. Five fictional stories minimum, invented titles and handles.
- Card hover and focus: title and author names shift font weight over 300ms ease via font-variation-settings; author name also has its own 300ms weight transition rule. Author indicator tooltips fade over 300ms ease.
- Slider navigation buttons: opacity, background-colour, and border-colour transition over 150ms. CDP capture recorded background-colour transitions at 150ms on these buttons during interaction. The script bundle configures the slider library with speed 300ms; implement slide movement at 300ms ease, one card group per step, with keyboard arrows and swipe support. Free alternative: Swiper, which the reference bundle also uses, or a scroll-snap row with 300ms smooth scrolling.
- Explore-all button under the slider, dark pill style.
- Story menu links and names elsewhere on the page use opacity 300ms and weight 300ms transitions respectively; reuse those tokens.

## §7 Prompts, values, quotation, footer

- Monthly prompts: two-column block, media panel left with layered background panels that crossfade opacity over 300ms ease, text right explaining a new prompt each month with guest authors, and a read-latest-prompts button. Fictional prompt titles only.
- Core values: heading, intro line, and five value cards covering equality in imagination, cross-cultural connection, surprise, artistic traditions, and cognitive responsibility, rewritten in fresh fictional wording. Card: translucent sage fill rgba(233, 238, 231, 0.5), 1px sage border `#D2DDD2`, radius 12px from 576px up, padding 16px by 20px, title 2.4rem serif-flare, body text, and an indicator dot whose filled state fades opacity over 300ms ease when the card is active. Clicking or focusing a card makes it active; on mobile a stacked list replaces the desktop arrangement, matching the measured separate mobile container.
- Quotation: large serif-flare blockquote, original fictional line about sharing the pen, attributed to a fictional writer. Epilogue links inside use the 300ms weight transition.
- Footer: mini logo, tagline, menu links with 300ms weight-shift hovers, legal menu, copyright line with fictional studio credit and year, newsletter link, and one social link. Footer buttons transition colour, stroke, and fill over 150ms ease.

## §8A Motion table

Source labels: CDP means rendered events recorded by the Chrome DevTools Protocol Animation domain during load, slow scroll, and hover capture (22 genuine events in the interaction run, 14 in the plain load run; no consent or loader artefacts). CSS means measured in the served stylesheet but not triggered during capture. JS means literals or configuration read from the served script bundle. Trust order is CDP first, then CSS, then JS.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Image lazy-load completes | Media images, opacity | 0 to 1 | 500ms, delay 0ms | linear | Load-driven, below fold | CSS transition; free alternative none needed | Instant appearance | CDP, 6 events |
| 2 | Section state change during scroll | Unattributed elements, opacity | 0 to 1 | 300ms, delay 0ms | ease | Fires as sections enter during slow scroll | CSS transition | Instant | CDP, 10 events, node unattributed in capture |
| 3 | Hover on light call to action | Button shadow | 0 2px 6px rgba(0,0,0,0.2) to rgba(0,0,0,0.4) | 300ms, delay 0ms | ease | None | CSS transition | Instant shadow change | CDP, 2 events |
| 4 | Hover on dark call to action | Button transform | translateY(0) to translateY(-2px) | 150ms, delay 0ms | ease | None | CSS transition | No movement | CDP, 2 events |
| 5 | Hover on slider arrows | Arrow background, border, opacity | paper to sage tint | 150ms, delay 0ms | ease, default where unstated | None | CSS transition | Instant | CDP, 2 events, plus CSS |
| 6 | Slider navigation | Card track transform | one group left or right | 300ms, delay 0ms | ease | None, button and swipe driven | Reference bundle uses Swiper with speed 300; free alternative scroll-snap row | Instant jump | JS configuration |
| 7 | Hover on menu, footer, story, and FAQ links | Font variation weight axis | weight 400 to 700 | 300ms, delay 0ms | ease | None | Variable font plus CSS transition; free alternative Archivo variable | Instant weight change | CSS, many rules |
| 8 | Menu toggle click | Toggle icon lines, transform and group opacity | hamburger to close cross in two beats | lines 200ms, second line delay 200ms, group opacity 0ms with 200ms delay | default ease | None | CSS transitions | Instant icon swap | CSS |
| 9 | Value card activation | Indicator dot fill, opacity | 0 to 1 | 300ms, delay 0ms | ease | None | CSS transition | Instant | CSS |
| 10 | Prompt media change | Layered background panels, opacity | 0 to 1 crossfade | 300ms, delay 0ms | ease | None | CSS transition | Instant swap | CSS |
| 11 | Author indicator hover | Tooltip, opacity | 0 to 1 | 300ms, delay 0ms | ease | None | CSS transition | Instant | CSS |
| 12 | Page or panel fade | Fade enter and leave classes, opacity | 0 to 1 and reverse | 150ms, delay 0ms | ease | None | CSS transition classes | Instant | CSS |
| 13 | Process diagram loop | Writer dots and chapter cards, scale and highlight | dot scale 1 to 1.25, cards highlight in sequence | 1200ms pulse, 900ms sequence step, both estimates | sine in-out, informed by bundle ease literals | Starts when step enters viewport, pauses off-screen | Reference bundle contains GSAP timelines with power2, sine, power4, and expo easings; free alternative CSS keyframes or GSAP | Static diagram, no loop | JS literals, timings estimated |
| 14 | About-style colour panel | Panel background and text colour | sage to ink scheme and reverse | 800ms, delay 0ms | default ease | None | CSS transition | Instant | CSS |

Filled rows: 12 of 14 carry measured or configured timings; row 13 timings are estimates from bundle easing literals because per-diagram timelines were not isolated, and row 2 events could not be attributed to named nodes during capture. No keyframe animations exist in the stylesheet; motion is transitions, the slider, and scripted diagrams. Bundle easing frequency for reference: power2 in-out most common, then sine in-out, none, power4 in-out, power2 out, power1 in-out, power2 in, expo in-out; durations in the bundle range from 100ms micro-tweens to multi-second ambient loops, with 500ms and 300ms the most relevant to this homepage.

## §9 Responsive behaviour

- Breakpoints measured: 576px, 768px, 992px, 1200px, and 1440px, with hover-capable pointer queries gating hover styles.
- Desktop container: content column about 1400px at a 1600px viewport, headings 67.6px.
- Below 992px: process steps stack, prompts block stacks, values grid narrows.
- Below 768px: giant wordmark is visually hidden and a compact centred header title shows instead; CDP mobile measurement at 390px gives h1 32px with no horizontal overflow. Navigation collapses behind the menu toggle; value cards use the mobile stacked container; some panels gain opacity and visibility transitions of 150ms ease for show and hide states.
- Below 576px: card radius and padding reduce, slider shows one card with a peek of the next, call-to-action buttons go full width up to 320px.
- Hover styles apply only under hover-capable fine pointers; touch devices get active states instead.

## §10 What does not exist

- No hero video, background video, canvas, or WebGL; the served homepage contains no video element and no canvas.
- No keyframe animations in the stylesheet, no marquee, no parallax, no custom cursor, no pricing, and no currency content.
- No public writing editor on the homepage; starting a story leads away to account flows that are out of scope for this build. Buttons are links to placeholder routes written as fragment identifiers, never placeholder domains.
- No reduced-motion handling in the reference stylesheet; fallbacks in section 8A are additions required here.
- The menu overlay, value-card activation, prompt crossfade, and process diagram loops were measured in CSS or JS but not fully triggered during CDP capture; row labels in section 8A state this honestly, and the quotation is replaced with original fictional text.

## §11 Build

- Single HTML file or small component project; landmarks: header for the top bar, main with labelled sections, footer, dialog for the menu overlay.
- Tokens as CSS custom properties for palette, radii 6px, 12px, and 24px, durations 150ms, 200ms, 300ms, 500ms, and 800ms, and writer colours.
- Variable fonts: one display grotesque, one serif-flare, one sans, all with weight axes where the 300ms weight-shift hover is used; subset to Latin.
- Slider: Swiper from CDN at speed 300, or scroll-snap with buttons; both must support keyboard and announce position politely.
- Diagrams: inline SVG dots and chapter cards; loop with CSS keyframes or GSAP, started and paused by IntersectionObserver, honouring the estimated timings labelled in section 8A.
- Lazy media: loading lazy, decode async, opacity fade 500ms linear on load, aspect-ratio boxes to prevent layout shift.
- Forms: sign-up and newsletter are front-end only with inline confirmation; range inputs in step one are labelled and keyboard operable.
- Performance: total page weight under 500 kilobytes excluding fonts; no framework required.

## §12 Verify

- Load at 1600 by 950: wordmark and headings 67.6px, body paper `#F9F9F7`, hero buttons 48px high with 24px radius, lazy images fade in over 500ms linear.
- Hover light call to action: shadow deepens over 300ms ease. Hover dark call to action: 150ms lift. Hover slider arrows: 150ms background change; clicking moves the track over 300ms.
- Hover menu, footer, story, and FAQ links: weight axis shifts over 300ms ease without layout jump.
- Toggle the menu: icon folds in two 200ms beats with 200ms delays; overlay traps focus and closes on Escape.
- Activate each value card: indicator fades over 300ms; prompt panels crossfade over 300ms.
- At 390 by 844: compact header title, h1 about 32px, no horizontal overflow, stacked steps and values.
- With reduced motion emulated: no diagram loops, no lifts, fades effectively instant, slider jumps without animation.
- Search built files for real platform, story, author, and programme names, real quotations, currency symbols, and placeholder domains; all counts must be zero. Confirm every hex value used appears in section 1.
