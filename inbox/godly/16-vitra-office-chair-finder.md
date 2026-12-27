---
title: Seating Matchmaker
sourceUrl: https://findmy.vitra.com
siteType: Landing Page
author: tole
tags: questionnaire, product-match, circular-gallery, minimal, interactive
---
# Seating Matchmaker

## Role
You are a front-end developer building a single-screen, fictional product-matching experience for a design-led seating studio. Build it as a polished, self-contained web page with no backend, no real brand assets, and no external product photography.

## Goal
Recreate the feeling of a calm, playful guided questionnaire opener: a brief line-drawn loading moment, then a centred welcome message and start action surrounded by two very slowly rotating rings of seat images. The page should make starting the questionnaire feel effortless and should hint, through the orbiting products, that the result will be a personalised match rather than a catalogue browse.

## Rules
- Use only fictional names, copy, and placeholder media. Every product image is a labelled placeholder box, for example "[Placeholder: sculptural seat, front view]".
- Any email or link shown in the interface must use a .example address, such as hello@studio.example or https://studio.example/start.
- Do not add a consent banner, a newsletter popup, a shopping cart, prices, or a long marketing page. This is one viewport-tall intro screen.
- Keep the layout centred and quiet. White space does most of the work; colour is used sparingly for the selected or active state.
- Respect reduced-motion preferences by pausing the orbiting rings and shortening entrance movement.
- Make every control keyboard reachable with a visible focus ring, and give the start action a clear accessible label.

# Replica Specification

## §1 Palette and type
Measured palette, limited to seven values: white #fff as the page ground, near-black #000 for line work and primary text, dark grey #333 for the main button ground and secondary text, soft coral red #ef6b6b for active and selected states, pale pink #fcc9c9 for faint accents, light grey #e6e6e6 for hairlines and inactive fills, and mid grey #c4c4c4 for muted borders. Use coral sparingly; the screen should read mostly white, black, and grey.

Typography is a geometric humanist sans in the spirit of a classic grotesque: regular weight for the headline at large sizes, medium weight for emphasis, generous line height around 1.15 to 1.22, and slightly tight letter spacing on the biggest heading. Small labels sit around 14 to 18 pixels. The headline is centred, sentence case, and never uppercase. Buttons use the same family at a modest size with white text on dark grey.

## §2 Loading state
On first paint, show a fixed full-viewport white overlay with a progress cursor. In the centre sits a thin black line drawing of a seat, drawn as an outline only, roughly a quarter of the viewport width on a phone and much narrower on desktop. It reads like a technical sketch being traced. Once assets are ready, the overlay leaves and the intro below is revealed. Do not add a percentage counter, a progress bar, or explanatory loading copy.

## §3 Top bar
A slim fixed bar spans the top of the viewport. On the intro screen it is effectively hidden or empty, because the centred logo mark carries the identity. In later questionnaire steps it would hold a back arrow with a small "go back" label on the left and the studio wordmark centred. For this build, render the bar structure but keep it visually quiet on the intro: no navigation links, no menu, no search, and no account actions.

## §4 Centred intro column
The main content is a flex column, centred both ways, filling the viewport height with overflow hidden. From top to bottom: a small fictional studio wordmark, the headline "Welcome to the seating matchmaker", a single dark start button, and a short row of language options. The column is about 40 percent of the viewport width on desktop and narrows in steps on larger screens, while the headline stays centred with comfortable side margins on mobile. Nothing else competes with this stack.

## §5 Orbiting product rings
Behind the centred column, two concentric circular rings carry product placeholder boxes around the headline. The outer ring holds more items and the inner ring fewer; each placeholder is a square, transparent-looking box labelled with a fictional seat name and view, rotated to sit tangent to its ring. The whole circle assembly is larger than the viewport, centred, and clipped by the screen edges, so products drift in and out of view at the corners. The rings sit behind the text and never block the start button. On desktop each product box is roughly 12 percent of the viewport width; on mobile it is closer to 23 percent, so fewer, larger seats frame the message.

## §6 Start action and languages
The start action is a dark grey rounded rectangle with a small 5 pixel corner radius, a very soft shadow, and generous padding, labelled simply "Start". Activating it fades the centred column out before moving to the first question; in this standalone build, show a brief transition state and then a placeholder first-question panel asking how long the visitor usually sits, with three answer buttons: "A couple of hours", "Several hours", and "All day". Below the start button, language options appear as small lowercase text links in a row, with the current language shown in dark text and the others muted. Choosing a language resets the questionnaire state.

## §7 Answer and selected states
Answer controls follow the same visual language: white ground, a hairline light-grey border, 5 pixel radius, and dark text. A small square checkbox-style marker sits at the left of multiple-choice answers. When an answer is selected, its marker and ground shift toward the coral accent and a white check appears. Hover states are gentle colour changes, never scale jumps or shadows that lift the card off the page.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Whole intro container | Opacity from 0 to 1 | 200ms | not recorded | JS literal |
| Page load, delayed | Studio wordmark | Fades in while rising from 30px above its resting place | 1500ms, 200ms delay | cubic-bezier(0.32, 0.48, 0.27, 1.02) | JS literal |
| Page load, delayed | Headline | Fades in while rising from 50px below its resting place | 1500ms, 200ms delay | cubic-bezier(0.32, 0.48, 0.27, 1.02) | JS literal |
| Page load, delayed | Start button wrapper | Fades in while rising from 50px below its resting place | 1500ms, 450ms delay | cubic-bezier(0.32, 0.48, 0.27, 1.02) | JS literal |
| Page load, delayed | Language row | Fades in while rising from 20px below its resting place | 1500ms, 450ms delay | cubic-bezier(0.32, 0.48, 0.27, 1.02) | JS literal |
| After entrance settles | Inner product ring | Continuous full rotation, one turn | 250000ms, infinite | linear | CDP rendered |
| After entrance settles | Outer product ring | Continuous full rotation, one turn | 150000ms, infinite | linear | CDP rendered |
| Start activated | Centred intro column | Fades to transparent before the first question appears | 600ms | cubic-bezier(0.32, 0.48, 0.27, 1.02) | JS literal |
| Start activated | Navigation to first question | Waits, then advances | 800ms wait | not recorded | JS literal |
| Hover or selection change | Buttons and answer markers | Background and text colour cross-fade | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured CSS |
| Top bar state change | Fixed top bar | Slides vertically into or out of place | 800ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Measured CSS |
| Loading overlay | Line-drawn seat sketch | Tracing or draw-on timing | not recorded | not recorded | not recorded |

## Responsive
At desktop widths around 1440 by 900, the centred column is narrow, the headline is large at roughly 44 to 50 pixels, the wordmark sits fixed near the top centre, and both product rings are visible as a wide halo clipped by the viewport. Breakpoints step in around 768 and 1024 pixels, with further refinement at very wide screens. At mobile widths around 390 by 844, the headline drops to about 36 pixels, the column widens relative to the screen, product placeholders grow, and the rings become a single large circle centred behind the text. The page never scrolls on the intro screen; height follows the dynamic viewport height so mobile browser chrome does not crop the start button.

## What does not exist
There is no hero photograph, no feature grid, no testimonial section, no pricing table, no footer link farm, no search field, and no product detail content on this screen. There are no prices, no ratings, and no add-to-cart actions. Do not invent a catalogue, a blog, or an about section to fill space; the emptiness around the centred column is the design.

## Build
Build one self-contained page with semantic landmarks: a header for the quiet top bar, a main region for the intro, and a list for the language options. Use CSS custom properties for the seven palette values, viewport-relative sizing for the rings and column, and CSS keyframe rotation for the two rings. Entrance motion can be handled with a small animation library or plain CSS and JavaScript, as long as the timings in the motion table are honoured. Product placeholders are labelled boxes with fictional seat names; do not hotlink imagery. The first-question panel is a simple in-page state change, not a separate route.

## Verify
Check that the page fits one viewport height at 1440 by 900 and at 390 by 844 with no scrollbars, that the headline and start button stay centred and clickable above the rings, that both rings rotate slowly in the same direction without judder, that the entrance stagger matches the motion table, that activating Start fades the column before showing the sitting-time question, that selected answers turn coral with a visible check, that keyboard focus is always visible, and that reduced-motion settings pause the rings. Confirm no real brand names, no real product names, and no non-.example links appear anywhere in the build.
