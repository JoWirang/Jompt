---
title: Atelier Vessa Interiors
sourceUrl: https://www.studioplato.co/
siteType: Real Estate & Architecture
author: tole
tags: interior-design, split-screen-slider, portfolio, masonry-grid, architecture
---

# Atelier Vessa Interiors

## Role

You are a front-end developer building a one-page site for Atelier Vessa, a fictional contemporary interior design studio. The page has two views presented in sequence. First comes a full-viewport split-screen slider of three featured projects: each slide is two side-by-side full-height interior photographs of the same project, divided by a vertical seam at the centre, with a headline and an underlined project link at the bottom left and slider controls at the bottom right. A header is overlaid on top of the slider, and an intro statement sits over the first slide. Below the slider, present the projects view: a white field with a large heading, a staggered masonry grid of nine project cards, then a black section holding a horizontal strip of tall portrait cards cut off at both edges, and finally a plain footer. Add nothing beyond this specification: no services section, no team grid, no pricing, no journal, no contact form, and no newsletter block.

## Goal

One self-contained page that feels quiet, warm, and architectural. The slider view is photographic: warm beige, wood brown, cream, and dark brown interior tones with white text laid over the images. The projects view inverts the mood — white ground, black text, one red date range, then a black gallery strip with white text. Motion is restrained and exact where it was measured: navigation underlines grow under the pointer, small line elements settle with a measured fade of visibility, and project imagery eases between opacity, scale, and filter states. Where a timing was not recorded — the slide change, any automatic advance, the opening wipe, the intro fade — the element rests in its final readable state or changes state plainly; never invent a duration for those. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box describing the intended interior image.

## Rules

- Use only the fictional studio name, project names, copy, and contact details written in this prompt.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Warm photographic tones beyond those colours are described in words and mixed from the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled or change state plainly with no invented timing. In particular, never invent a timing for the split-wipe slide change, the automatic slide advance, the opening wipe, or the intro fade-in.
- Respect reduced-motion preferences: when reduced motion is requested, show the first slide and every section settled at once, stop the horizontal strip and scroll indicator loops, and make slide changes and hovers instant.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@atelier-vessa.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: warm beige living room, full-height photograph, left half of slide".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000000: projects-view text, the black gallery strip, the filled contact button in the projects header, and the footer text.
- Near-white #fafafa: text over the slider photographs, the projects-view ground, the footer ground, and text on the black strip.
- Signal red #ea384c: the date range in the projects heading only.
- Mid grey #757575: quiet metadata, secondary footer text, and the resting state of small line elements.
- Warm light grey #d3d2d1: hairline rules, card borders, and the pale side of placeholder panels.
- Soft black #222222: secondary dark panels and the darker side of placeholder panels where pure black would be too hard.

The warm photographic cast of the slider — beige, cream, tan, wood brown, and dark brown — is described in words and mixed from warm light grey, mid grey, soft black, and near-white at partial opacity; do not introduce a seventh hex value for it. The contact button over the slider is grey-white: near-white text with a near-white outline over the photograph. In the projects header the same button becomes a black filled pill with near-white text.

Typography by character only, never by name. Everything is set in a plain humanist sans-serif; no serif face appears anywhere. The wordmark is bold, compact, and uppercase. Headings are medium weight at a comfortable display size with calm leading. Project descriptions are smaller and lighter in weight. Labels — slide counters, footer column headings, card links — are small, with the counter set in tabular figures so "01/03" never shifts width. Corners are square or barely softened; the only rounded shapes are the pill contact button and the small slider dots. Hairline rules in warm light grey separate footer columns.

## Header

A slim header is overlaid on top of the slider, transparent, with near-white text. On the left sits the wordmark "VESSA" in bold uppercase. On the right, four navigation items in order — "Projects", "Studio", "Services", "Insights" — followed by an outlined pill button reading "Let's Connect". Each navigation item carries a thin underline element beneath its label; on hover the underline grows horizontally with the measured 300 ms transform timing in the motion table, and it recedes the same way when the pointer leaves. The destinations of "Studio", "Services", and "Insights" were not verified, so those items anchor to the projects view or rest as plain labels; invent no further pages. "Let's Connect" points to hello@atelier-vessa.example. No visible colour, size, or underline change was recorded for the contact button itself, so it rests unchanged under the pointer apart from the measured button colour timing if a state change is applied.

The projects view carries its own header strip on the white ground: the same wordmark and navigation in black, "Projects" underlined as the current item, and "Let's Connect" as a black filled pill with near-white text. The header over the slider must not float over the white projects view; it belongs to the slider view only.

## Intro overlay

Over the first slide sits a short intro statement: the line "Atelier Vessa" with "Spaces that are an expression of your values" beneath it, in near-white. Its exact position was not pinned down, so centre it over the seam of the first slide, clear of the headline block at the bottom left. On the reference page the intro text begins shifted halfway down and fades in, but no duration for that fade was recorded, so build the overlay settled and fully visible from the start; do not animate it in with an invented timing. The overlay is plain text and carries no action. A separate tagline was noted on the reference page but its position was never pinned down, so no tagline appears in this build.

## Slider

The slider fills the first viewport exactly. Three slides stand in sequence; one is visible at a time. Each slide is two side-by-side full-height placeholder panels showing two views of the same project, split by a vertical seam at the centre of the viewport. At the bottom left of each slide, a counter and project title in medium-weight near-white, a one-line description beneath it in smaller lighter type, and an underlined "View Project" link. At the bottom right, the controls: the same counter, a pause icon, and "<" and ">" arrow controls. Activating an arrow moves to the previous or next slide, wrapping from the third back to the first; the counter updates to match. The slide change on the reference page is a horizontal split wipe in which the two halves travel at once, but its site duration was not recorded, so slides change state plainly with no wipe timing invented. Slides on the reference page also advanced on their own on a timer, but that interval was not recorded, so build no automatic advance; the pause icon rests as a static control beside the counter. Arrow keys may move between slides as a plain state change. Scrolling past the slider reaches the projects view; do not hijack the scroll to change slides.

The three slides, in order:

1. "01/03 Pocket Loft" — "Interior design project for a compact city apartment." Left panel warm beige, right panel wood brown. Placeholders: "Placeholder: compact living room in warm beige, full-height photograph, left half of slide" and "Placeholder: timber kitchen wall, full-height photograph, right half of slide".
2. "02/03 Linden Residence" — "Architecture and interior design project for a private residence." Left panel warm beige, right panel dark brown. Placeholders: "Placeholder: pale stone hallway, full-height photograph, left half of slide" and "Placeholder: dark walnut library, full-height photograph, right half of slide".
3. "03/03 Hillside Residence" — "Interior design for a residence above the valley." Left panel cream, right panel dark brown. Placeholders: "Placeholder: cream sitting room with wide windows, full-height photograph, left half of slide" and "Placeholder: dark timber staircase, full-height photograph, right half of slide".

No hover change was recorded for "View Project", so the link keeps its resting underline under the pointer. The small line elements beside the controls settle with the measured 500 ms visibility timing in the motion table. A scroll-down indicator may sit at the bottom centre, bobbing with the measured 1000 ms alternate loop; under reduced motion it stands still.

## Projects view

Below the slider, the page turns white. A heading at the top left reads "Selected Projects '24 — '26", with the date range "'24 — '26" set in signal red and the rest in black. Beneath it, a staggered masonry grid of nine project cards in this order; columns start at uneven heights so the grid feels hand-placed rather than ruled. Each card is a placeholder panel in a warm named tone — tan, beige, wheat, sienna, burlywood, sandybrown, bisque, peru, and chocolate casts mixed from the measured palette — with a visible label describing the intended photograph, the project title beneath it in black, a one-line description where one is given, and an underlined "Explore project" link. No hover change was recorded for that link, so it rests unchanged under the pointer. Where a card image changes state, it eases with the measured opacity, scale, and filter timings in the motion table; cards otherwise rest still.

The nine cards, in order:

1. "Fern Tea Bar" — "Interior design project for a small tea bar." Placeholder: "Placeholder: green-tiled tea counter, portrait photograph".
2. "Linden Residence" — title only, no description. Placeholder: "Placeholder: stone and walnut living room, landscape photograph".
3. "Pocket Loft" — title only, no description. Placeholder: "Placeholder: compact apartment nook, portrait photograph".
4. "Ridge Retreat House" — "Architecture and interior design concept project for a getaway house in the mountains." Placeholder: "Placeholder: timber retreat house in mist, landscape photograph".
5. "Hillside Residence" — title only, no description. Placeholder: "Placeholder: cream sitting room, portrait photograph".
6. "Wren Residence" — "Architecture and interior design project for a family residence." Placeholder: "Placeholder: family kitchen in pale oak, landscape photograph".
7. "Yoga and Tea Room" — "Interior design for a yoga and tea studio." Placeholder: "Placeholder: calm studio with floor cushions, portrait photograph".
8. "Corner Coffee Room" — "Interior design project for a neighbourhood coffee shop." Placeholder: "Placeholder: coffee counter with stools, landscape photograph".
9. "Garden Retreat Villa" — "Architectural and interior design for a garden retreat villa." Placeholder: "Placeholder: villa terrace among trees, portrait photograph".

## Black gallery strip

After the grid, the page turns black. A horizontal strip of tall portrait placeholder cards crosses the section, cut off at both edges so the row plainly continues beyond the viewport. No copy was recorded for these cards, so each carries only its placeholder label, for example "Placeholder: tall portrait interior photograph, warm brown tones", in near-white on the dark panel. The strip drifts sideways in the measured 2000 ms ease infinite loop; under reduced motion it stands still with every card readable. The passage from the white grid into the black strip was observed only as a scroll change, not as a confirmed scroll-triggered animation, so build no reveal motion at that boundary: the section simply arrives as the visitor scrolls.

## Footer

The footer rests on the near-white ground with black text, in quiet columns. The first column is headed "Info" and reads: "North District", "1000, Example City", and the contact address hello@atelier-vessa.example. The second column is headed "Links" and lists, in order: Homepage, Projects, Studio, Services, Insights, Contact, Contemporary Interior Design, 3D Visualization, Studio Partnership. The third column is headed "Follow" and lists: Photo Journal, Professional Network, Pinboard, Portfolio, Patron Page. Footer links anchor to in-page sections or rest as plain labels; invent no destinations beyond the contact address. The footer closes with "© 2026 | Atelier Vessa", a "Privacy Policy" label, and the credit line "by Northlight Works". No telephone number appears; none is invented.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. The rendered capture was partial: both the desktop capture at 1440 by 900 and the mobile capture at 390 by 844 timed out while the page was still loading, so each recorded only the first viewport — thirteen desktop events and five mobile events, with no script-driven animations reported in either. What the capture does confirm is the navigation underline: on desktop hover its transform transition ran at 300 ms with the standard ease, the underline scaling horizontally from nothing toward half width in the sampled frames. It also confirms the small line elements beside the slider controls settling with a 500 ms ease visibility transition on both viewports. The headline finding is that underline: earlier stylesheet inspection had recorded a 300 ms transition on the link line without naming its property, and the rendered capture shows it is the transform, driven by hover. Everything below the first viewport — the projects grid, the black strip, the footer — rests on measured stylesheet values, and the slide change itself was never captured, so its timing stays not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Navigation item underline | Underline scales horizontally under the label; rendered capture confirms transform | 300 ms | ease |
| Load | Small line elements beside slider controls | Visibility settles as the controls arrive; rendered on desktop and mobile | 500 ms | ease |
| Hover | Navigation link button | Colour and background colour shift; stylesheet value | 200 ms | not recorded |
| Hover | Contact button | Background colour and colour shift if a state is applied; stylesheet value | 200 ms | not recorded |
| Hover | Slider icon | Icon transform shifts; stylesheet value | 300 ms | not recorded |
| Hover | Cases navigation button and its icon | All properties shift; stylesheet value | 350 ms | cubic-bezier(.075,.82,.165,1) |
| Hover | Slider inner element | Transform shifts; stylesheet value | 250 ms | not recorded |
| Hover | Full-screen project image | Opacity, scale, and filter ease together; stylesheet value | opacity 1000 ms, scale 1000 ms, filter 1250 ms | cubic-bezier(0.165,0.84,0.44,1) |
| Hover | Project content paragraph | Colour and opacity ease; stylesheet value | 500 ms | cubic-bezier(0.45,0,0.55,1) |
| Hover | Insight image | Transform eases; stylesheet value | 600 ms | cubic-bezier(.165,.84,.44,1) |
| Hover | Category link | Colour shifts; stylesheet value | 250 ms | not recorded |
| Hover | Awards item wrapper | All properties shift; stylesheet value | 250 ms | not recorded |
| Hover | Includes element | Border colour shifts; stylesheet value | 250 ms | not recorded |
| Focus | Input field | Border colour shifts; stylesheet value, no form is built | 200 ms | not recorded |
| Hover | Pagination button | All properties shift; stylesheet value | 150 ms | not recorded |
| Hover | Full-screen project block | Colour shifts; stylesheet value | 150 ms | not recorded |
| Click | Close icon | Scale shifts; stylesheet value, no overlay is built | 400 ms | ease |
| Auto | Horizontal gallery strip | Strip drifts sideways in an infinite loop; stylesheet value | 2000 ms loop | ease |
| Auto | Scroll-down indicator | Indicator bobs in an infinite alternate loop; stylesheet value | 1000 ms alternate | cubic-bezier(0.645,0.045,0.355,1) |
| Load | Lightbox spinner | Spinner turns infinitely; stylesheet value, no lightbox is built | 800 ms loop | linear |
| Load | Lazy preloader | Preloader turns infinitely; stylesheet value | 1000 ms loop | linear |
| Click | Slider dot | Background colour and colour shift; stylesheet value | 100 ms | not recorded |
| Click | Lightbox control | All properties shift; stylesheet value, no lightbox is built | 300 ms | not recorded |
| Auto | Pagination indicator | Opacity shifts; stylesheet value | 300 ms | not recorded |
| Auto | Dynamic pagination bullets | Transform, top, and left shift; stylesheet value | 200 ms | not recorded |
| Click / keys | Slide change | Two half-images travel in a split wipe; site duration never captured, change state plainly | not recorded | not recorded |
| Auto | Slide advance | Slides advanced on a timer on the reference page; interval not recorded, build no automatic advance | not recorded | not recorded |
| Load | Opening wipe | Hero image wipes in from the left over a white screen; no measured rule, hero rests settled | not recorded | not recorded |
| Load | Intro overlay | Text begins shifted halfway down and fades in; no duration recorded, overlay rests visible | not recorded | not recorded |
| Hover | "View Project", "Let's Connect", "Explore project" | No visible change recorded; keep the resting appearance | not recorded | not recorded |
| Scroll | Grid to black strip boundary | Observed only as a scroll change; build no reveal motion | not recorded | not recorded |

## Responsive

Responsive behaviour was not verified beyond the two captured viewports, and both captures timed out during load, so treat the following as construction guidance rather than measured fact. At the desktop size the slider seam sits at the centre, the headline block anchors to the bottom left, and the controls to the bottom right. At the narrow mobile size the header keeps the wordmark and contact button while the navigation items may collapse behind a plain menu label, the two slide halves stack or narrow while keeping the vertical seam readable, and the headline and controls remain clear of each other at the bottom. The masonry grid reduces to fewer columns, then one, keeping the staggered offsets subtle. The black strip keeps its tall portrait cards and edge cut-off at every width. Nothing may overlap the counter, and the intro overlay must never cover the headline block.

## What does not exist

- No automatic slide advance, because its interval was not recorded.
- No split-wipe slide motion with an invented duration; slides change state plainly.
- No opening wipe and no intro fade-in motion; both rest settled.
- No tagline, because its position was never pinned down.
- No below-fold homepage sections beyond the projects view described here.
- No lightbox, no form, no login, no checkout, and no signup flow.
- No hover change on "View Project", "Let's Connect", or "Explore project" beyond the measured button colour timing.
- No scroll-triggered reveal at the grid-to-black-strip boundary.
- No real photography, video, or audio; every image is a labelled placeholder.
- No banner, popup, or consent notice of any kind.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries fetched over the network. Use a generic sans-serif stack and the six measured hex values only, mixing warm photographic tones from them at partial opacity. Structure the page as the slider view first — header, intro overlay, three slides, controls — then the projects view with its own header strip, heading, masonry grid, black gallery strip, and footer. Slide navigation, the counter, and the pause icon are plain state changes; the navigation underline, control lines, strip drift, and scroll indicator carry the measured timings from the motion table. Every placeholder panel shows its descriptive label. Links anchor in-page or use the .example contact address. Honour reduced-motion preferences throughout.

## Verify

Check the finished page against this specification before calling it done. Confirm the slider fills the first viewport with the seam at the centre, three slides in order, counters reading 01/03, 02/03, and 03/03, and arrows wrapping from the third slide to the first. Confirm no slide advances on its own and no wipe or fade timing has been invented. Hover each navigation item and confirm the underline grows at the measured pace. Scroll into the projects view and confirm the red date range, nine cards in order with titles only where no description is given, the black strip cut off at both edges, and the footer columns complete. Search the build for hex values and confirm only the six measured colours appear. Confirm every image is a labelled placeholder, every link is an anchor or the .example address, no banner of any kind appears, and reduced-motion settings leave the whole page settled and readable.
