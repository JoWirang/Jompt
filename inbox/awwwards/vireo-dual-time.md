---
title: Vireo
sourceUrl: https://singerreimagined.com/
siteType: Shopping & Retail
author: tole
tags: luxury-watch, hero, carousel, collections, scroll-reveal
---

# Vireo

## Role

You are a front-end developer building a homepage for Vireo, a fictional luxury watch house. Build one long scrolling homepage only: a white header with a handwritten-script wordmark, a hero announcing a dual-time watch above a large full-width watch photograph, a short world-of-the-brand statement, a horizontal carousel of nine new watches, a restored-archive section, a horizontal row of nine collections, two large text sections, a video area, a closing design statement, and a black footer with a newsletter field and contact details. Add no product page, no collection page, no shop, no checkout, no login, and no further views. Every control whose destination is not described here renders static and inert.

## Goal

One self-contained page that feels quiet, expensive, and editorial. The ground is white and pale grey, headlines are black, and colour arrives mainly through the watch photography placeholders — deep green, gold, and one burnt-orange accent reserved for pill-button hover states and small footer labels. Type pairs a large elegant high-contrast serif for headlines with small plain sans-serif capitals for navigation and labels, and a loose handwritten script for the wordmark alone. The hero assembles itself on load with a short staggered rise, the hero photograph settles from a raised, scaled-down state while fading in, and sections below reveal as they enter the viewport. Load nothing external, embed no real photography or video, and play no audio. Every photograph and the video area is a labelled placeholder box.

## Rules

- Use only the fictional brand, watch names, collection names, copy, address, and contact details written in this prompt. Invent no prices, specifications, retailers, testimonials, or further copy; where a section is described as heading-only, build the heading only.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled in its final position at once and let hover changes apply instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@vireo.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: close-up photograph of a steel bracelet watch".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.
- No prices appear anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #FFFFFF: the header ground, the page ground, and the lightest card faces.
- Near-black #111111: headlines, body text, the footer ground, and dark pill buttons.
- Dark grey #313131: the resting ground of the hero pill button and other dark controls before hover.
- Mid grey #616161: small eyebrow labels, secondary text, and quiet captions.
- Pale grey #F2F2F2: section panels, card grounds, and the resting fill of photograph placeholders.
- Deep green #274030: the principal dial colour suggested inside the hero and watch placeholders.
- Burnt orange #E68752: the pill-button hover ground, the small hand suggested in the hero placeholder, and small footer labels.

Colour beyond these values — the gold in the dial, the steel of the bracelet, hairline borders, soft shadows, and the varied dial tones of individual watches — is described in words and mixed from the colours above at partial opacity. The overall impression is a white editorial page with black serif headlines, pale grey panels, deep green and gold inside the imagery, and rare burnt-orange punctuation.

Typography by character only, never by name. Headlines are a large, elegant, high-contrast serif; in the hero headline the year is set in italic and the model name in upright capitals on the same line. Navigation items, eyebrow labels, button text, and footer labels are small plain sans-serif capitals with generous letter spacing. Body copy is a plain sans-serif at a comfortable reading size. The wordmark alone is a loose handwritten script, set large enough to read as a signature rather than as text. There is no monospace anywhere in the visible design. Buttons are fully rounded pills; cards and panels have square or barely rounded corners, and shadows, where present, are faint and diffuse.

## Header

A white header stands at the top of the page. At the left is the wordmark "Vireo" in the handwritten script. Toward the centre and right sit four navigation items in small sans-serif capitals: "WATCHES", "JOURNAL", "CARE", and "FIND A BOUTIQUE". The destinations of the navigation items were not verified, so all four render as static, inert text in the build; none of them navigates or opens a menu. On load the header bar drops in from a small upward offset, as recorded in the motion table. On narrow screens the navigation collapses behind a single menu button at the right of the header; its opened state was not verified, so build the button only and invent no menu design beyond revealing the four items as static text.

## Hero

The hero opens on white with a small grey eyebrow in capitals: "TWO HOURS, RECONSIDERED". Beneath it stands a very large black serif headline on one line: "1972 TWINTRACK", with "1972" in italic and "TWINTRACK" in upright capitals. To the right of the headline block sits a dark grey pill button reading "DISCOVER". The button is static and inert as a link; its hover change is built, as recorded in the motion table. Below the headline stretches a large full-width watch photograph: a close-up of a steel bracelet watch with a deep green and gold dial and a single orange hand. Build it as a labelled placeholder box reading "Placeholder: close-up photograph of a steel bracelet watch with a deep green and gold dial and an orange hand", suggesting the dial with simple shapes in deep green, gold described in words, and burnt orange. No real photograph, logo, or dial text appears inside it.

The hero assembles on load in a short stagger: the headline and its rich-title block rise and straighten from a slight tilt while fading in, the button follows, and the photograph settles down from a raised, scaled-down state while its image fades in over a longer duration. Exact timings are in the motion table.

## Intro statement

Below the hero, a quiet statement section on white carries a small label, "THIS IS THE WORLD OF VIREO", followed by a large statement in capitals: "SHAPED BY DESIGN. DRIVEN BY CURIOSITY. WE REBUILD ICONS WITH WARMTH, BEAUTY AND PRECISION." Beneath the statement sits a pill button or text link reading "DISCOVER OUR STORY". Its destination was not verified, so it renders static and inert. Nothing else stands in this section.

## New watches carousel

A section headed "OUR 2027 NOVELTIES" holds a horizontal carousel of nine watch cards, with "Previous" and "Next" controls and a "SEE ALL WATCHES" button. The controls and the button render static and inert in the build; carousel advance on click was not verified, so build the nine cards as a horizontal strip that can be scrolled or swiped, with the controls present but not driving any recorded motion. Each card holds a watch photograph placeholder above a small code-and-name heading. The nine watches, in order, are:

- "VR811-2 1972 TWINTRACK MOSS"
- "A72 GOLD VR620-1 ARCHIVE"
- "VR702-3 VOYAGER TITANIUM HARBOUR BLUE"
- "VR511-2 TWINTRACK MERIDIAN GREEN"
- "VR811-5 1972 TWINTRACK DARK COFFEE BROWN"
- "A72 STONE-GREY VR621 ARCHIVE"
- "VR702-5 VOYAGER TITANIUM"
- "VR511-4 TWINTRACK EMBER RED"
- "VR811-3 1972 TWINTRACK COBALT BLUE"

Each placeholder is labelled, for example "Placeholder: watch photograph, VR811-2 1972 TWINTRACK MOSS", and suggests its dial tone in words — moss green, gold, harbour blue, meridian green, dark coffee brown, stone grey, plain titanium, ember red, and cobalt blue respectively — mixed from the palette at partial opacity. Where a card carries a second image, hovering the card crossfades between the primary and secondary image, as recorded in the motion table. No prices appear on any card.

## Restored archive

A spare section carries the small label "RESTORED" above the large serif heading "ARCHIVE A72". No body copy and no image were recorded for this section, so build the label and heading only, with generous white space around them, and invent nothing further.

## Collections row

A section headed "Our COLLECTIONS" — with "Our" in the serif italic manner and "COLLECTIONS" in upright capitals — holds a horizontal row of nine collection cards and a "SEE ALL COLLECTIONS" button that renders static and inert. Each card holds a collection photograph placeholder above its name. The nine collections, in order, are:

- "1972 TWINTRACK"
- "TWINTRACK"
- "VOYAGER"
- "ARCHIVE"
- "1968"
- "SEAWARD"
- "CIRCUIT"
- "SKYWARD"
- "VLS"

Each placeholder is labelled, for example "Placeholder: collection photograph, 1972 TWINTRACK", on a pale grey ground. Hovering a card with two images crossfades between them, as in the carousel above. No prices, counts, or descriptions appear on the cards.

## Mechanical muscle

A large text section carries the heading "MECHANICAL MUSCLE" in the serif headline manner. No body copy was recorded for this section, so build the heading only, set large on white or pale grey, and invent no supporting text, figures, or imagery.

## Two cities at a glance

A second large text section carries the heading "TWO CITIES, AT A GLANCE". As above, no body copy was recorded, so build the heading only and invent nothing further. The two heading-only sections stand in sequence, separated by the video area described next only where the order below places it: mechanical muscle first, then two cities, then the video area.

## Video area

A wide video area follows, holding an embedded video player with "Pause", "Unmute", and "Progress" controls. Build it as a labelled placeholder box reading "Placeholder: embedded video player with pause, unmute, and progress controls", on a near-black ground, with the three controls shown static and inert. Whether the video plays automatically was not verified, so build no playing video, no poster image beyond the placeholder ground, and no audio. The placeholder fades in briefly when it appears, as recorded in the motion table. The area is wide and cinematic on desktop and nearer to square on narrow screens.

## Closing statement

A closing section carries the small label "LED BY CRAFT" above the statement "PRECISION is not A FEATURE. IT'S A HABIT.", keeping the mixed case exactly: the first and last words in capitals, the middle words in lower case. Nothing else stands in this section — no button and no supporting copy.

## Footer

A black footer closes the page, in three parts. At the left stands the script wordmark "Vireo" in white. In the centre stands the newsletter block: the label "NEWSLETTER" in small burnt-orange capitals, one line of pale text reading "Join our circle of collectors for early word on new watches, gatherings and private viewings", an empty email field, and a "SUBSCRIBE" pill button. The field and button render static and inert; no placeholder text was recorded for the field, so build none, and no submission behaviour exists. At the right stands the contact block: the label "CONTACT" in small burnt-orange capitals, then "VIREO TIMEPIECES SA", "14 LANTERN QUAY, 1204", "VALMONT, HELVETIA", "+99 (0)20 555 01 40", the address hello@vireo.example as inert text, and a "CONTACT US" link that renders static and inert. Along the foot of the footer runs a quiet row: "SITE BY STUDIO NORTHLIGHT", "FAQ", and "LEGALS & PRIVACY POLICY", all static and inert.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 681 animations were recorded as started; on mobile, 9. On both viewports the page did not reach its load event within the capture window, although it rendered and could be scrolled and hovered on desktop; timings below therefore rest on the started-animation events and the in-page sampler, which watched computed opacity and transform. The desktop count is dominated by repeated hover colour transitions on buttons and links and by image crossfades during the hover pass; the mobile pass recorded the hero intro, a loading spinner, and the video placeholder fade, but no scroll or hover transitions, so mobile scroll-reveal behaviour is not recorded. No intro gate was found on either viewport. Where rendered capture did not confirm a motion, the measured stylesheet value is given and marked as such.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Header bar intro | Load | Header menu bar | Drops from a 24 px upward offset to its final position at full opacity | 400 ms | 550 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) per keyframe | Offsets at 0% and 100%; one iteration; fill forwards | Measured in rendered capture on desktop; not recorded on mobile, where the bar is replaced by a menu button |
| Hero headline intro | Load | Hero headline block and rich-title block, two elements | Each fades from opacity 0 to 1 while rising from a 20 px upward offset and straightening from a −5 degree tilt to no transform | 400 ms | 400 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) per keyframe | Offsets at 0% and 100%; one iteration; fill forwards | Measured in rendered capture on desktop and mobile |
| Hero button intro | Load | Hero pill button | Fades from opacity 0 to 1, settling to no transform | 400 ms | 600 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) per keyframe | Offsets at 0% and 100%; one iteration; fill forwards | Measured in rendered capture on desktop and mobile |
| Hero photograph settle | Load | Hero photograph container | Settles from a 150 px downward offset at 0.8 scale to no offset at full scale | 800 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) per keyframe | Offsets at 0% and 100%; one iteration; fill forwards | Measured in rendered capture on desktop and mobile |
| Hero image fade | Load | Hero photograph image | Fades from opacity 0 to 1 with no transform | 1100 ms | 150 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) per keyframe | Offsets at 0% and 100%; one iteration; fill forwards | Measured in rendered capture on desktop and mobile |
| Pill button hover | Hover | Pill buttons, on their background layer | Background colour changes to burnt orange while the layer scales to 1.05; text colour transitions alongside | 400 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured in rendered capture on desktop; the scale and colour pairing is confirmed by the measured stylesheet |
| Button and link colour hover | Hover | Header buttons, navigation links, and text links | Text colour transitions on hover and back on leave; hundreds of starts were recorded during the hover pass | 400 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured in rendered capture on desktop; not recorded on mobile |
| Card image crossfade | Hover | Primary and secondary images on watch and collection cards | The primary image fades and settles from full scale while the secondary image, resting at opacity 0 and 1.05 scale, fades in; the pair reverses on leave | 400 ms | 0 ms | Opacity cubic-bezier(0.25, 0.46, 0.45, 0.9); transform cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured in rendered capture on desktop; not recorded on mobile |
| Carousel control hover | Hover | Carousel previous and next controls | Background colour transitions on hover | 300 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured in rendered capture on desktop |
| Video placeholder fade | Appearance | Video player wrapper and its placeholder layer | Opacity fades in briefly as the player area appears | 125 ms | 0 ms for the wrapper; 100 ms for the placeholder layer on mobile | ease-out | Not recorded | Measured in rendered capture on desktop and mobile; whether any video plays is not recorded |
| Loading spinner | Load | A circular loading indicator | Rotates continuously while a dash segment cycles | 1500 ms | 0 ms | Linear for rotation; ease-in-out for the dash | Offsets at 0% and 100%; infinite iterations | Measured in rendered capture on desktop and mobile; build nothing for it beyond a transient loading state |
| Section title reveal | Scroll into view | Section headings below the hero | Opacity and transform reveal as the heading enters the viewport | 500 ms | Not recorded | Opacity cubic-bezier(0.25, 0.46, 0.45, 0.9); transform cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured stylesheet value; not confirmed in rendered capture, so keep headings readable if the reveal does not run |
| Section button reveal | Scroll into view | Buttons within sections | Opacity and transform reveal, with colour transitioning alongside | 500 ms for opacity and transform; 400 ms for colour | 300 ms | Opacity cubic-bezier(0.25, 0.46, 0.45, 0.9); transform and colour cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured stylesheet value; not confirmed in rendered capture — one sampled button remained at opacity 0 with a downward offset and slight tilt throughout |
| Section media reveal | Scroll into view | Photograph blocks within sections | Opacity fades in over a longer duration while transform settles | 1100 ms for opacity; 800 ms for transform | 100 ms for opacity; not recorded for transform | Opacity cubic-bezier(0.25, 0.46, 0.45, 0.9); transform cubic-bezier(0.25, 0.46, 0.45, 0.94) | Not recorded | Measured stylesheet value; not confirmed in rendered capture |
| Carousel card entrance | Load or scroll into view | Watch carousel cards | Transform and opacity entrance, staggered per card | 800 ms | Not recorded; the per-card stagger value was not found | Transform cubic-bezier(0.23, 1, 0.32, 1); opacity cubic-bezier(0.25, 0.46, 0.45, 0.9) | Not recorded | Measured stylesheet value; not confirmed in rendered capture, and no stagger delay may be invented |
| Collection card entrance | Scroll into view | Collection row cards | Transform and opacity entrance, staggered per card | 1300 ms | Not recorded; the per-card stagger value was not found | Transform cubic-bezier(0.19, 1, 0.22, 1); opacity cubic-bezier(0.25, 0.46, 0.45, 0.9) | Not recorded | Measured stylesheet value; not confirmed in rendered capture, and no stagger delay may be invented |
| Carousel controls fade | Load | Carousel previous and next controls | Controls fade in after the carousel appears | 500 ms | 800 ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Not recorded | Measured stylesheet value; not confirmed in rendered capture |
| Skeleton loading | Load | Placeholder blocks for images and titles while content loads | A repeating loading shimmer | 1400 ms | Not recorded | cubic-bezier(0.785, 0.135, 0.15, 0.86) | Not recorded | Measured stylesheet value; build the settled state only |
| Carousel advance | Click | Previous and Next controls | The strip advances by one card | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build the controls static and inert over a scrollable strip |
| Navigation dropdown | Hover | Header navigation items | No dropdown or menu opening was observed | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build no dropdown; only the colour transition above applies |
| Menu, modal, and page transitions | Click | Mobile menu button and any overlay | Opening behaviour was not verified | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded — build no overlay motion |

No other motion exists in the build. There is no marquee, no parallax layer, no cursor follower, no counter animation, and no looping motion apart from the transient loading spinner, which is not part of the settled page. The signature sequence is the hero assembly: headline and title rising and straightening at 400 ms after a 400 ms delay, the button following at a 600 ms delay, the photograph settling over 800 ms, and its image fading in over 1100 ms after a 150 ms delay.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 8252 px tall and the mobile page 7889 px tall, so the mobile layout is a slightly shorter single column rather than a taller one. The hero intro ran identically at both sizes — headline, button, photograph settle, and image fade at the same durations and delays — while the header bar intro was recorded on desktop only, and on mobile a single menu button stood in the header as its only click target. The mobile pass recorded only 9 started animations in total and no scroll or hover transitions, so small-screen reveal and hover behaviour is not recorded; treat the following as build decisions rather than observed facts. On narrow screens, stack the hero with the eyebrow, headline, and button first and the photograph beneath; keep the watch carousel and collections row as horizontally scrollable strips with cards sized to show a partial next card; stack the footer parts with the wordmark first, the newsletter second, and the contact block third; and let the video placeholder take a nearer-to-square shape. Type scales down modestly, but the hero headline stays very large, with the italic year and upright model name still sharing a line where width allows and wrapping cleanly where it does not. Nothing scrolls horizontally except the two card strips.

## What does not exist

- No product page, collection page, shop, checkout, account, or login; every call to action is inert.
- No prices, specifications, movement details, or retailer listings anywhere.
- No body copy in the restored-archive, mechanical-muscle, or two-cities sections beyond their labels and headings.
- No navigation dropdown, mega-menu, modal, or overlay design; none was verified.
- No playing video, audio, or poster image; the video area is a labelled placeholder with inert controls.
- No real photography, logo artwork, or dial text; every visual is a labelled placeholder box.
- No marquee, parallax, cursor effect, counter, or looping animation in the settled page.
- No banner, popup, badge, chat widget, or consent prompt.
- No newsletter submission behaviour and no email field placeholder text.

## Build

Build one self-contained homepage with no external requests: no web fonts, no image files, no libraries, and no audio. Use generic serif, sans-serif, and cursive stacks matching the character described in the palette section, and the seven measured colours only. Lay the page out as a single column in the order specified: header, hero, intro statement, new watches carousel, restored archive, collections row, mechanical muscle, two cities, video area, closing statement, and black footer. Implement the hero assembly exactly as measured: header bar dropping from a 24 px upward offset over 400 ms after a 550 ms delay on desktop; headline blocks fading in while rising from a 20 px upward offset and a −5 degree tilt over 400 ms after a 400 ms delay; the hero button fading in over 400 ms after a 600 ms delay; the photograph container settling from a 150 px downward offset at 0.8 scale over 800 ms; and its image fading in over 1100 ms after a 150 ms delay — each one iteration, fill forwards, with the per-keyframe easings in the motion table. Implement pill-button hover as a 400 ms background-colour change to burnt orange with the background layer scaling to 1.05, button and link colour hover at 400 ms, card image crossfade at 400 ms between a primary image at full scale and a secondary image resting at opacity 0 and 1.05 scale, carousel control hover at 300 ms, and the video placeholder fade at 125 ms ease-out. Implement the stylesheet-measured reveals — section titles at 500 ms, section buttons at 500 ms after a 300 ms delay, section media at 1100 ms opacity and 800 ms transform, carousel cards at 800 ms, and collection cards at 1300 ms — with the easings in the motion table, no invented stagger delays, and a safeguard that content is fully readable if a reveal never runs. Keep every control static and inert as specified, the two card strips horizontally scrollable, and the footer field empty and submittable by nothing. Under reduced-motion preferences, show all content settled at once.

## Verify

- The white header shows the script wordmark and the four navigation items, inert, with a menu button instead on narrow screens.
- The hero shows the eyebrow, the italic-year headline, the dark pill button at the right, and the labelled full-width watch placeholder beneath.
- The intro statement, the nine named watches in order, the restored-archive heading, the nine named collections in order, the two heading-only sections, the video placeholder with its three inert controls, and the mixed-case closing statement appear in sequence with exactly the copy specified.
- The black footer shows the script wordmark, the newsletter block with an empty field and inert subscribe button, the contact block with the fictional address and hello@vireo.example, and the quiet bottom row.
- On load the hero assembles with the recorded stagger: 400 ms headline after 400 ms, 400 ms button after 600 ms, 800 ms photograph settle, and 1100 ms image fade after 150 ms.
- Hovering a pill button runs the 400 ms burnt-orange and 1.05 scale change; hovering a two-image card runs the 400 ms crossfade; no other hover system appears.
- Only the seven measured hex values appear in the build, type follows the serif, sans-serif, and script character described, and no prices appear anywhere.
- No banner, popup, form submission, playing video, audio, external request, or real photograph appears anywhere.
- At 390 px wide the page is a single column with a header menu button, scrollable card strips, and no page-level horizontal scrolling, and under reduced motion everything is settled immediately.
