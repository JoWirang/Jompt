---
title: Alto Fern Collective
sourceUrl: https://www.ko-collective.com/
siteType: Agency & Studio
author: tole
tags: creative-collective, giant-serif-logo, project-grid, fashion-campaigns, talent-representation
---

# Alto Fern Collective

## Role

You are a front-end developer building a one-page homepage for Alto Fern Collective, a fictional collective working across production, talent representation, and creative direction. The composition is led by an oversized two-line serif wordmark at the top left, a small scattered navigation at the top right, a short tagline in typewriter-like lettering, and then a long alternating sequence of nine very large project photographs, each about three-quarters of the page width, with its caption in a narrow column beside it. Near the bottom sit three pale service cards side by side, and the page ends below them: the homepage contains no footer block and no about section, so nothing follows the cards except open white space. Build this single page only. Add no project detail pages, no artist roster pages, no journal, no pricing, no form, and no newsletter prompt beyond the inert subscribe word recorded in the about columns.

## Goal

One self-contained page that feels editorial, spacious, and quietly confident: a white ground, black serif lettering at a scale that dominates the first screen, small even-spaced mono-style text for navigation and captions, generous white intervals between projects, and colour arriving almost entirely through the large project imagery and two small caption dots. Scrolling is the only journey; the visitor moves from the wordmark down through nine alternating campaigns to the three service cards, where the page ends. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box describing the intended picture, built from the measured palette at full or partial opacity. Motion is restrained to the three rendered transitions in the motion table — link colour, a small hover dot's opacity, and image opacity — each 300 ms with the same easing; everything else stays still.

## Rules

- Use only the fictional name, project titles, people, copy, addresses, and contact details written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, dots, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Link colour, the small hover dot's opacity, and image opacity each transition over 300 ms with cubic-bezier(0.16, 1, 0.3, 1) and no delay, as rendered. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing; in particular, never invent a timing for the header on scroll.
- The loading overlay, page-transition keyframes, and pooled transition-delay utility recorded in the motion table were never observed running in the rendered captures and are not built; do not assign their values to any element. The 300 ms duration is built only on the link, dot, and image rows where it was rendered.
- Respect reduced-motion preferences: under reduced motion, disable the three 300 ms transitions so links, the hover dot, and images sit directly in their final readable states.
- All links point to in-page anchors or to addresses ending in .example; no contact address, office address, or footer line appears anywhere on the homepage.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: campaign photograph, model in layered winter tailoring".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- White #FFFFFF: the page ground and the lightest placeholder panels.
- Black #000000: the giant wordmark, primary text, captions, and the darkest placeholder panels.
- Pale grey #F2F2F2: pale card backgrounds and the lightest grey placeholder fills.
- Pale tan #C0B590: one of the two small dots beneath project captions, the warm tint of the second card background at partial opacity, and warm placeholder fills.
- Pale green #9FC2B2: the second small dot beneath project captions and cool placeholder fills.
- Deep oxblood #740A09: the single deep red magazine-cover panel in the project sequence, and nothing else at full strength.

Colour beyond these values — the grey of resting navigation text, the beige wash of a card, the mid-tones inside a campaign photograph, skin, fabric, and sky — is described in words and mixed from the colours above at partial opacity. Resting navigation text is black softened toward grey; it darkens to full black on hover. The page itself stays white and black, with tan and pale green used sparingly as dots and tints, and the oxblood cover as the one saturated interruption.

Typography by character only, never by name. The wordmark is a large, elegant serif with refined, high-contrast strokes, set on two lines at a scale that fills much of the first screen width. Navigation, the tagline, and project captions are small, even-spaced, typewriter-like lettering with calm line height, so they read as typed annotations against the serif. Card body text is a small plain sans-serif. There is no intermediate display size: the page jumps from the giant serif directly to small annotation text, and that contrast is the typographic idea. Corners are square throughout; panels, cards, and dots aside, nothing is rounded, and there are no shadows.

## Header

At the top left stands the giant serif wordmark on two lines: "Alto Fern" on the first line and "Collective" on the second, in black on white, left-aligned, with tight line spacing so the two lines read as one block. At the top right, scattered rather than in a tidy row, sit five small navigation words in the typewriter-like lettering, resting in grey: "Creative", "Production", "Artists", "About Us", and "Archive". Hovering a navigation word darkens it from grey to black over 300 ms with cubic-bezier(0.16, 1, 0.3, 1) and no delay, as rendered for link colour. The destinations of "Creative", "Production", "Artists", and "Archive" were not verified, so those four render as inert text with only the hover darkening. "About Us" is inert text like the other four, because no about section exists on this homepage and its destination was not verified. There is no separate logo mark, no menu control, no search, and no button in the header. The header is built at its top, huge state and stays that way: on the reference page the header appeared to change size between scroll positions, but no consistent shrink rule and no timing could be verified, so no resize, sticky slimming, or scroll-linked header behaviour is built.

## Tagline

Inside the header block, in its right-hand column beneath the navigation words and in the same small typewriter-like lettering, stands the tagline: "True collaboration unlocks the power of shared creativity." It sits in open white space with generous room around it, left-aligned with the wordmark, and nothing accompanies it: no button, no arrow, no supporting paragraph, and no image. It belongs to the header, not to the project sequence: keep it in the header's right-hand column, clearly subordinate in scale to the wordmark, with the first project beginning below the whole header block.

## Project sequence

Nine projects follow in the order below. Each project is one very large photograph, about three-quarters of the page width, alternating sides down the page: the first sits to one side with its caption in the narrow remaining column beside it, the next mirrors that arrangement, and so on, so the eye zigzags as it scrolls. Captions are set in the small typewriter-like lettering in the narrow column, aligned near the top of their photograph, and beneath each caption sit two small static dots, one pale tan and one pale green. Generous white space separates one project from the next. The exact subjects of the photographs were not recorded beyond their captions, so each is built as a labelled placeholder box in the measured palette, with the label naming the intended campaign picture:

1. "Lumen Retail / Winter Chapter 2" — placeholder: campaign photograph, model in layered winter tailoring against a pale studio ground.
2. "June Hart / Say Yes Slowly" — placeholder: campaign photograph, singer in a pale dress in soft window light.
3. "Tomas Rey / Early Spring 26" — placeholder: campaign photograph, tailored coats in muted tan and grey.
4. "Fern Nutrition / Grown by Nature" — placeholder: campaign photograph, hands holding green botanical ingredients.
5. "Harbours" — placeholder: editorial photograph, figures beside calm water at dawn.
6. "Daisy Tailor / Before Autumn" — placeholder: campaign photograph, floral dresses in late-summer light.
7. "Scarlet Review" — the deep oxblood magazine-cover panel, built as a labelled placeholder reading "Placeholder: deep red magazine cover, masthead and cover lines in white", with fictional cover lines set in white typewriter-like lettering: "Mara Ilves", "Jonas Feld", "Ana Sorin", "Studio North", and "Petra Lind".
8. "Second Skin x Ana Vale" — placeholder: campaign photograph, denim and plain white tees in hard sunlight.
9. "Hearth Style No. 9 Spring" — placeholder: editorial photograph, a set table and spring garments in a bright room.

The captions and panels are inert in the build: clicking was not verified to open a distinct project page, so they carry no navigation. A small pale tan circle appears beneath a hovered project caption, fading in opacity from 0 to 1 over 300 ms with cubic-bezier(0.16, 1, 0.3, 1) and no delay, and fading back out when the hover leaves; the two small dots beneath each caption stay static at all times. Image panels fade in opacity from 0 to 1 over 300 ms with the same easing and no delay when they load — seven image transitions were rendered on desktop and seven on mobile — after which every panel sits fully visible in its final state. No loading overlay is built.

## Service cards

Below the ninth project, three cards stand side by side across the width of the page, each on a pale background — pale grey and pale tan tints mixed from the measured colours — with an image on the left half of the card and its label and any body text to the right, in small plain sans-serif. The three cards are:

- "Creative" — body text "A multidisciplinary studio that develops engaging strategic content with visually arresting narratives.", beside a labelled placeholder: studio table with printed campaign layouts.
- "Production" — body text "We turn creative visions into reality with a full-service offering based in two northern cities." beside a labelled placeholder: film set with lighting rigs and a backdrop.
- "Artists" — body text "We represent visionary artists who inspire, create and collaborate across fashion, luxury, sport, and beauty.", beside a labelled placeholder: portrait wall of represented artists.

The cards are inert in the build, with no hover change recorded and none built. Their pale backgrounds are flat tints with square corners and no shadow, and the three cards share one row height on wide screens.

## Page end

The three service cards are the last content on the homepage. Below them the page simply ends in open white space: there is no footer block, no copyright or credit line, no repeated wordmark, no about section, no information columns, and no second set of service cards on this page. Anything of that kind belongs to other pages of a larger site and is not built here. The section order of the whole homepage is therefore exactly: header with wordmark, navigation, and tagline; nine alternating project blocks; three service cards; end.

## §8A Motion Table

Rendered captures were taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering and stepwise scrolling. Desktop recorded 254 started transitions: 137 link-colour, 110 small-dot opacity, and 7 image-opacity. Of those, 228 ran at exactly 300 ms; the remaining 26 were shortened paired reverse transitions of about 92.5 to 160.1 ms when hover left early, which a plain 300 ms transition reproduces naturally. Mobile recorded 7 started transitions, all image opacity at 300 ms. Every started transition on both viewports used cubic-bezier(0.16, 1, 0.3, 1) with no delay. These captures reported page heights of 7960 px on desktop and 3646 px on mobile, against 16163 px in the earlier layout pass at desktop size; that height difference is unresolved, so the layout above follows the earlier pass and the motion rows follow these captures. No loading-overlay, page-transition, or other animation was observed running in either capture, and everything the rendered passes did not show is marked not recorded rather than invented.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Loading overlay fade | Load | Loading overlay spans (three spans) | Spans fade in and out in sequence, opacity 0 to 1 and back, repeating | 1100 ms | Not recorded for the first span; 200 ms for the second; 400 ms for the third | cubic-bezier(0.16, 1, 0.3, 1) | 0% and 100% opacity 0; 50% opacity 1 | Measured in stylesheet only; never observed running in either rendered capture — recorded here, not built |
| Link colour | Hover | Navigation words and other links | Resting grey navigation text darkens to black on hover; colour endpoints for other links not recorded | 300 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | not recorded (transition) | Rendered on desktop: 137 started, 124 at 300 ms and 13 shortened reversals; none observed on mobile. Build the navigation darkening at these values |
| Small hover dot opacity | Hover | Small round dot shown with a hovered or active link, seen beneath a hovered project caption | Opacity rises from 0 to 1 on hover and falls back when hover leaves | 300 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | not recorded (transition) | Rendered on desktop: 110 started, 97 at 300 ms and 13 shortened reversals paired with the link-colour reversals; none observed on mobile. Build the caption hover dot at these values; the two static caption dots do not move |
| Image opacity | Load | Project and card images (seven observed per viewport) | Opacity rises from 0 to 1 as each image loads | 300 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | not recorded (transition) | Rendered: 7 started on desktop and 7 on mobile, all at 300 ms. Build image placeholder panels fading in at these values, then fully visible |
| Pooled transition utilities | not recorded | No element mapping | Transition delay and duration utilities available site-wide | 300 ms (pooled) | 300 ms (pooled delay utility) | not recorded | not recorded | Measured pooled values only; the pooled delay was never observed (rendered transitions had no delay) and no pooled utility is applied to any element; not built |
| Page transition in | not recorded | No usage rule found | Opacity held at 0, then rising to 1 | not recorded | not recorded | not recorded | 0% opacity 0; 40% opacity 0; 80% opacity 1 | Keyframes measured only; usage and duration not found; not built |
| Page transition out | not recorded | No usage rule found | Opacity falling from 1 to 0 | not recorded | not recorded | not recorded | 60% opacity 1; 80% opacity 0 | Keyframes measured only; usage and duration not found; not built |
| Header resize on scroll | Scroll | Header | Header appeared huge at the top, slimmer after scrolling, and larger again further down; no consistent shrink rule could be verified | not recorded | not recorded | not recorded | not recorded | Not recorded — no header transition was observed in either rendered capture; header built static at its huge state |
| Page scroll | Scroll | Whole page | Scrolling moves the page upward through the nine projects, cards, footer, and about section | not recorded | not recorded | not recorded | not recorded | Normal scrolling only; a horizontal scrollbar seen on the reference is not built |

No other motion exists in the build. There is no marquee, no carousel, no parallax, no reveal-on-scroll system, no cursor follower, and no looping animation of any kind. Beyond the three rendered 300 ms transitions above, scrolling and hovering started nothing else in either capture. The scroll row's wording reflects the capture session; the built page order is the inventory in the specification above — header, nine projects, three service cards, end — with no footer or about section to scroll through.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and at 390 by 844 on mobile. Its total height is honestly unresolved: the desktop motion capture measured 7960 px tall, an earlier layout pass measured 16163 px, and the mobile capture measured 3646 px, and no one of those figures is adopted as a build target. The section inventory above — header, nine projects, three service cards, and nothing after — is the fixed part; the finished height follows from the placeholder panels' aspect ratios and the white intervals between projects, so do not stretch or compress the page to hit any recorded pixel height, where the only rendered motion was seven image-opacity transitions at 300 ms with cubic-bezier(0.16, 1, 0.3, 1). No breakpoint values were recorded, so small-screen layout was not verified; treat the following layout as build decisions rather than observed facts, with the mobile image fade as the one verified mobile behaviour. On narrow screens, keep the wordmark on two lines and let it scale with the viewport width so it never overflows or scrolls sideways. Let the five navigation words wrap into a compact block beneath or beside the wordmark, keeping the 300 ms grey-to-black hover transition for pointer devices and plain grey text on touch. Stack each project vertically: the placeholder panel at full column width first, its caption and two dots directly beneath it, preserving the recorded order of the nine projects and generous white intervals. Stack the three service cards into one column, image above label within each card, and stack the three about columns in their recorded order — "Careers", "Follow us", "Offices" — before the repeated cards. Keep all annotation text small and readable without horizontal scrolling at 390 px wide, and never reproduce the horizontal scrollbar seen on the reference.

## What does not exist

- No project detail pages, artist pages, or second view of any kind; captions, panels, and cards do not navigate.
- No loading overlay, counter, or opening gate; the only load motion is the 300 ms image-opacity fade, after which the page is settled.
- No header resize, sticky slimming, or scroll-linked header behaviour; the header stays at its huge state.
- No dot beyond the small pale tan hover dot beneath a hovered caption; the two caption dots beside it are static.
- No page-transition effect between views, and no pooled transition utility applied to any element.
- No navigation destinations for "Creative", "Production", "Artists", or "Archive"; they are inert text with a 300 ms hover darkening only.
- No footer, copyright line, about section, information columns, office addresses, contact addresses, or repeated service cards anywhere on the homepage; the page ends below the three service cards.
- No subscribe action, form, search, or menu control anywhere on the page.
- No real photography, illustration, video, or audio; every image is a labelled placeholder box.
- No marquee, carousel, parallax, reveal system, cursor effect, or looping animation.
- No banner, popup, badge, chat widget, consent prompt, or horizontal scrollbar.
- No rounded corners or shadows on panels and cards.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic serif stack for the wordmark, a generic monospace stack for navigation, tagline, and captions, and a generic sans-serif stack for card text, with the six measured colours only. Lay the desktop page out in exactly this order: the giant two-line wordmark at the top left with the five navigation words scattered at the top right and the tagline in the header's right-hand column, nine alternating project blocks each about three-quarters width with a narrow caption column and two static dots, and three pale service cards in one row, after which the page ends in white space with no footer and no about section. Do not force the page to any recorded total height; its height follows from the panel aspect ratios and intervals. Implement the three rendered transitions at 300 ms with cubic-bezier(0.16, 1, 0.3, 1) and no delay: navigation words darkening grey to black on hover, the small pale tan dot fading in beneath a hovered caption and back out on leave, and image placeholder panels fading in opacity from 0 to 1 on load. Implement no other motion: no overlay, no header resize, no page transition. Under reduced motion, disable all three transitions. Keep every other element static and inert, collapse to a single column on narrow screens as described in the responsive section, and ensure no horizontal scrolling at any width. All links point to in-page anchors or .example addresses.

## Verify

- The header shows "Alto Fern" and "Collective" as a giant two-line serif wordmark at the top left, with "Creative", "Production", "Artists", "About Us", and "Archive" in small grey typewriter-like lettering at the top right, darkening to black on hover over 300 ms with cubic-bezier(0.16, 1, 0.3, 1).
- The tagline reads "True collaboration unlocks the power of shared creativity." inside the header's right-hand column, beneath the navigation words.
- Exactly nine project blocks appear in the recorded order, alternating sides, each about three-quarters width with a narrow caption column, two static dots (pale tan and pale green) beneath the caption, and a labelled placeholder panel, including the deep oxblood "Scarlet Review" cover with its five white cover lines.
- Three pale service cards stand side by side — "Creative", "Production", and "Artists", each with its recorded body sentence — each with a labelled placeholder image on the left, and the page ends below them: no footer, no about section, no repeated cards, and no contact or office addresses anywhere.
- Hovering a caption fades the small pale tan dot in over 300 ms and back out on leave, image panels fade in over 300 ms on load, and scrolling starts no other animation; the header never resizes and no overlay appears.
- Only the six measured hex values appear in the build, corners are square, and there are no shadows.
- No banner, popup, form, video, audio, external request, real photograph, or horizontal scrollbar appears anywhere.
- At 390 px wide the page is a single readable column — wordmark, navigation, stacked projects with captions beneath, stacked cards — with no horizontal scrolling.
