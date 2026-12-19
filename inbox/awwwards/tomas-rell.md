---
title: Tomas Rell
sourceUrl: https://www.johnbolster.design/
siteType: Portfolio
author: tole
tags: portfolio, branding, cream, condensed-type, motion
---

# Tomas Rell

## Role

You are a front-end developer building a portfolio site for Tomas Rell, a fictional independent brand identity designer and art director based in the fictional town of Millbrook Vale. The site has a very long cream homepage, a full-screen black menu overlay, and a second services page. The homepage carries a giant condensed name in the hero, a year-by-year journey timeline with a travelling blue dot, six selected-work projects shown one at a time, one full-bleed orange feature panel for a printed brand-guidelines book, a counting stat, and a centred footer. Add nothing that is not specified.

## Goal

One self-contained site that feels like a printed poster that learned to move: pale cream ground, near-black ink, one bright blue line threading through everything, enormous tall capitals, small mono labels, and motion that is slow, staggered, and deliberate. All photography and project imagery is labelled placeholder boxes; load nothing external and embed no video.

## Rules

- Use only the fictional person, projects, places, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values. The dark theme state reuses those same colours in swapped roles.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the looping cue line, the card open-cues, the rocket flame, the loading bar and dots, and the sparkle; show the hero name, footer heading, panels, and counter already settled at their final values.
- All links point to in-page anchors, to the services page within this build, or to addresses ending in .example. The one contact address is hello@tomas-rell.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: duotone portrait photograph".
- The copy-email pill copies the .example address when scripting allows and briefly changes its label to confirm; without scripting it is a plain mail link to that address.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale cream #ECEAE2: the page ground, menu link colour, and light text on black.
- Near-black ink #121413: headlines and main text on cream.
- Muted grey-green #5E6360: body copy, captions, and secondary labels.
- Hairline beige #D3D0C6: quiet rules, card borders, and timeline tracks.
- Bright blue #2234E0: the diagonal hero line, the travelling timeline dot, active nodes, and small accent dots.
- Orange #F47920: the single full-bleed feature panel.
- True black #0A0A0A: the menu overlay, the footer ground, and the dark theme ground.

Placeholder panels sit inside these colours as labelled boxes; describe any photographic tone in words rather than adding hex values. One portrait placeholder is described as a teal and turquoise duotone photograph.

Typography by character only: headlines are a very tall, condensed, uppercase sans at poster sizes, tight enough that a name fills the viewport width; body text uses a plain neutral sans; small labels, numbers, and the right-edge markers use a monospace face in uppercase with wide spacing; an occasional elegant serif italic may appear for a single accent word. Corners are nearly square on panels, gently rounded on cards, and fully round on pill buttons and dots.

## Header

A slim fixed header on the cream ground: the wordmark "TOMAS RELL" in small condensed capitals on the left, and on the right a small light-and-dark theme switch with a round knob, then a "MENU" button in mono capitals. The switch knob slides at the measured timing and swaps the page between the cream state and a black state with cream text and the same blue accent; label colours ease between states at their measured timings. Hovering "MENU" produces no recorded visible change, so give it only a clear focus outline. The header stays reachable while scrolling and its colours follow the section beneath it.

## Hero

The hero fills the first viewport on cream. Centred, the giant condensed name "TOMAS RELL" spans almost the full width, each letter rising from below with a fade on load at the measured duration and per-letter stagger. A thin bright blue line crosses the hero diagonally, drawn once on load at the measured one-shot timing, while a short vertical cue line near the bottom loops, growing downward then shrinking away, at the measured loop timing; the scroll cue nudges down a few pixels twice at its measured timing and is labelled "Scroll to explore". Bottom-left, two lines: "I help ambitious brands find their voice — and the look to match." and, in mono, "Brand identity · Strategy · Art direction · Print · Web". On the right edge, a vertical marker reads "01 HOME" beside a small blue dot, with a column of tiny tick marks that fill and widen as sections pass, easing at the measured timing. A small four-point sparkle graphic near the name scales and rotates in a gentle loop at the measured timing.

## Journey

Heading "The journey so far" in large condensed capitals, with the teal duotone portrait placeholder beside the intro. A vertical timeline runs down the section: a hairline track with a glowing blue dot that travels down it as the visitor scrolls, each year node turning blue as the dot passes, easing at the measured timing. Year rows, titles only, in order: 2017 "The studio years"; 2018 "The studio years"; 2019 "Going independent"; 2020 "The studio years"; 2021 "The studio years"; 2022 "The studio years"; 2023 "The studio years"; 2024 "The studio years"; 2025 "The studio years". Rows fade and rise into view with the measured scroll reveal. A row of small square thumbnail buttons sits beside the timeline, each a labelled placeholder chip; pressing one gives the measured colour and springy transform feedback, a correct-feeling press pops it larger with a tilt, and a wrong-feeling press shakes it side to side, all at the measured timings. A small rocket graphic with a flickering flame, looping at the measured timing, decorates the end of the timeline.

## Selected Work

A giant condensed heading "SELECTED WORK", then six projects, one at a time, full width, in this order: 01 Harborline Mutual; 02 Fern Hollow Dairy; 03 Calder Legal Group; 04 Lumenara; 05 Westbrook University; 06 Trailhead Athletics. Each project is a large card with a labelled image placeholder ("Placeholder: project identity photograph"), its number in mono, its name in condensed capitals, and a small open cue whose arrow nudges right near the end of its measured loop; hovering or focusing the card stills the cue and widens its rule at the measured timing. Cards rise into view with the measured transform timing, their images ease their filter at the measured timing, and description text eases its weight at the measured timing. The viewer may auto-advance to the next project on the measured timer, pausing on hover, focus, or reduced motion, and every project must also be reachable by ordinary scrolling and keyboard focus.

## Fieldbound feature

One full-bleed orange panel wipes in from the bottom as it enters view at the measured panel-wipe timing. Text on the left: the wordmark "Fieldbound" and the subheading "Brand guidelines in a bound book, not a file." with a call to action whose underline grows on hover at the measured timing. On the right, a video-player mockup placeholder: a retro computer graphic whose loading bar fills and sticks at 99 percent on its measured loop, its loading dots blinking at their measured timing, and a round play button that shifts and fades slightly on hover at the measured timings. No video actually plays; the mockup is a labelled placeholder panel.

## Stat

Somewhere in the flow between work and footer, a large counter counts from zero to 240 beside a static plus sign and the label "Brands shaped", counting over the measured duration with a cubic ease-out when it enters view and resetting when scrolled past. With reduced motion or without scripting it simply reads "240+".

## Footer

The footer sits on true black with cream text in a single centred column. The giant condensed heading "Let's make something" arrives letter by letter, each letter rising with a slight rotation at the measured duration and stagger. Beneath it: "Have a project in mind? I would love to hear about it." Then a cream pill button "COPY EMAIL" whose colours ease at the measured timing with no other recorded hover change, and the address hello@tomas-rell.example in mono capitals. Link lists sit left and right: "MILLBROOK VALE" and "REMOTE CLIENTS" on one side; "PROFESSIONAL PROFILE" and "PHOTO JOURNAL" as .example links on the other. The last line reads "© 2026 TOMAS RELL DESIGN".

## Menu overlay

Pressing "MENU" opens a black full-screen overlay that wipes in with a clip-path reveal, a diagonal cream corner visible at the bottom-left as it arrives, at the measured timing. Inside, giant cream condensed links rise in stagger at the measured duration and delays: "ABOUT / JOURNEY / WHAT I DO / WORK / FIELDBOUND / CONTACT", anchoring to the sections above. Small mono links "SERVICES" and "FAQ" sit bottom-left, the services one leading to the services page, and a close cross sits top-right; its two strokes rotate at the measured timing as the overlay opens and closes. The overlay traps focus while open, closes on Escape, and returns focus to the menu button.

## Services page

A second page within the build, on the same cream ground, with an inline top navigation "WORK / SERVICES / FAQ / CONTACT" and no menu button. The giant condensed heading reads "BRAND STRATEGY, IDENTITY AND DESIGN", followed by the intro: "Tomas Rell is an independent brand identity designer and art director based in Millbrook Vale, with more than two decades of experience…" Then four sections. "WHAT I DO" lists Brand Strategy, Brand Identity, Art Direction, Print, and Web and Digital, each opening a detail panel whose opacity, transform, and height ease at the measured timings, with the item number and name easing colour at the measured timing. "HOW IT WORKS" is a numbered list: 01 Discover, 02 Strategy, 03 Design, 04 Deliver. "WHO I WORK WITH" lists Higher education; Healthcare and pharma; Nonprofits; Food, beverage and agriculture; Legal and professional services; Retail; Technology and startups. "SELECTED WORK" appears as a heading with the same six fictional projects available by anchor back to the homepage. The page ends with a "START A PROJECT" link to the footer contact area. Leaving either page plays the measured exit wipe, a clip-path sweep to the top, before the next page appears; with reduced motion the change is instant.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The hero letter rise, looping cue, menu wipe and link stagger, card entrances, open-cue loops, thumbnail and pill colour easing, tick marks, theme knob, sparkle, rocket flame, and loading bar and dots were all observed in rendered form at desktop and mobile sizes; the one-shot line draw, scroll and clip reveals, panel and exit wipes, footer letters, counter, and auto-advance carry their measured script values.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero name letters | Rise from below with opacity 0 to settled, delays 150 ms plus 55 ms per letter | 1300 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Load | Hero diagonal line | Drawn once by stroke offset, delay 650 ms | 1000 ms | cubic-bezier(0.6, 0, 0.2, 1) |
| Auto | Hero cue line | Scales down from the top, then away from the bottom, looping | 2200 ms loop | cubic-bezier(0.7, 0, 0.2, 1) |
| Load | Scroll cue | Nudges down 6 px at the midpoint, twice | 1200 ms | ease-in-out |
| Auto | Sparkle graphic | Scales and rotates with opacity change, looping | 1800 ms loop | ease-in-out |
| Menu open | Menu overlay | Clip-path wipe in with diagonal cream corner | 900 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| Menu open | Menu links | Rise in stagger, delays 0 ms, 60 ms, 120 ms, 180 ms, 240 ms, 300 ms | 900 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Menu open and close | Close cross strokes | Strokes rotate into and out of the cross | 500 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| Scroll | Right-edge tick marks | Background and width ease as sections pass | 400 ms | ease |
| Theme switch | Switch knob | Knob slides across the track | 200 ms | linear |
| Theme switch and scroll | Small mono labels and menu descriptions | Colour eases between states | 300 ms labels, 400 ms descriptions | ease |
| Scroll into view | Revealed sections | Fade in and rise 40 px, delay 120 ms plus 60 ms per index | 900 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll into view | Clip-revealed elements | Clip-path opens to fully visible | 900 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| Scroll | Journey timeline nodes | Node background turns blue as the dot passes | 350 ms | not recorded |
| Press | Journey thumbnail buttons | Background and colour ease; transform springs | 300 ms colour, 500 ms transform | cubic-bezier(0.3, 1.6, 0.4, 1) transform |
| Press | Journey thumbnail pop | Scales to 1.25 and rotates minus 14 degrees | not recorded | not recorded |
| Press | Journey thumbnail shake | Shakes side to side with rotation | 500 ms | cubic-bezier(0.3, 0.7, 0.4, 1) |
| Auto | Rocket flame | Flickers between smaller and larger scale, alternating | 180 ms loop | ease-in-out |
| Scroll into view | Project cards | Transform entrance | 800 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll into view | Project card images | Filter change | 500 ms | not recorded |
| Scroll into view | Project card descriptions | Font-weight change | 400 ms | not recorded |
| Auto | Project open cue arrow | Nudges 8 px right at 70 percent of the cycle, looping; stills on hover or focus while its rule widens | 3600 ms loop, 400 ms rule | cubic-bezier(0.6, 0, 0.2, 1) |
| Auto | Project viewer | Advances to the next project | 1200 ms timer | not recorded |
| Scroll into view | Orange feature panel | Clip-path wipe in from the bottom | 650 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| Hover | Feature play button | Transform and opacity change | 400 ms transform, 300 ms opacity | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Feature call-to-action underline | Width grows from 22 px to 36 px | 400 ms | not recorded |
| Auto | Computer loading bar | Fills and sticks at 99 percent, looping | 4200 ms loop | cubic-bezier(0.3, 0.6, 0.4, 1) |
| Auto | Computer loading dots | Dots blink off at the midpoint, looping | 1100 ms loop | steps(2, end) |
| Scroll into view | Stat counter | Counts 0 to 240, plus sign static, resets when scrolled past | 1100 ms | ease-out cubic |
| Scroll into view | Footer heading letters | Rise with rotation and opacity 0 to settled, delay 60 ms plus 38 ms per letter | 750 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover | Copy-email pill | Background and colour ease, no other visible change recorded | 300 ms | ease |
| Hover | Menu button | No visible change recorded | not recorded | not recorded |
| Interaction | Services detail panels | Opacity, transform, and height change; number and name colour ease | 350 ms opacity and colour, 450 ms transform and height | cubic-bezier(0.2, 0.8, 0.2, 1) transform |
| Page exit | Page wipe | Clip-path wipe out to the top | 750 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| Theme switch | Page palette | Palette interpolates between cream and black states | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844, and the same motion system ran at both sizes: hero letters rising with the same stagger, the looping cue, menu wipe and staggered links, card entrances and open-cue loops, thumbnail, pill, and label colour easing, the theme knob, sparkle, flame, and loading graphics. Measured stylesheet breakpoints sit at 760 px and 400 px, with an additional short-viewport rule and a no-hover rule. Below 760 px, keep the giant name spanning the width on fewer lines, stack the hero subtext under it, keep the right-edge marker and ticks slim, run the timeline in one column with its dot still travelling, show one project card at a time full width, stack the orange panel text above its mockup, and centre the footer lists in one column; the services navigation wraps rather than hiding. Hover effects become tap and focus states. Exact mobile spacing beyond those observations was not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No project case-study pages and no project descriptions beyond names, numbers, and labelled placeholders.
- No real photography, logos, or external media; placeholders only, and no playing video in the feature mockup.
- No shop, pricing table, booking flow, account area, or contact form; contact is the copy-email pill and the .example address.
- No invented timing for the thumbnail pop, the palette interpolation, or the menu-button hover.
- No additional projects, years, services, or sectors beyond the fictional sets above.
- No audio anywhere.

## Build

One self-contained build with semantic landmarks: homepage sections in the stated order, the menu as a true overlay dialog, and the services page as a second view reached by its links. Custom properties for the seven measured colours with a dark state reusing them, fluid clamp display type for the giant headings, transform and opacity for animation, clip-path for the wipes. Split the hero and footer headings into letter spans for their staggers, drive the timeline dot and tick marks from scroll position, count the stat with an eased frame loop, and keep every interactive element keyboard reachable with visible focus states and text alternatives on placeholders.

## Verify

Check the finished site against this prompt: cream ground with the seven measured hex values only; hero name rising letter by letter in 1300 ms with 55 ms stagger, blue line drawing once and cue looping in 2200 ms; timeline dot travelling with nodes easing in 350 ms; six project cards entering in 800 ms with open cues looping in 3600 ms; orange panel wiping in 650 ms with its loading bar sticking at 99 percent; counter reaching 240+ in 1100 ms; footer letters settling in 750 ms; menu wiping in 900 ms with links staggered to 300 ms; services panels easing at 350 ms and 450 ms; theme knob sliding in 200 ms; no external media, no real names, no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.
