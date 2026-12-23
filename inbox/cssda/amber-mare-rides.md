---
title: Amber Mare Rides
sourceUrl: https://rahwan.horse
siteType: Travel & Hotels
author: tole
tags: horse-riding, desert, editorial, serif-display, marquee
---

# Amber Mare Rides

## Role

You are a front-end developer building a one-page, story-led homepage for Amber Mare, a fictional family stable offering private horseback rides across open desert, dune country, and a warm shoreline. The page reads like a small illustrated book: numbered chapters, large italic serif headlines, parchment-toned paper panels laid over a near-black brown ground, thin hand-drawn-feeling rules and flourishes, and full-bleed photographic bands. A second, mirror version of the same homepage exists for the stable's other valley; a quiet switch in the header crosses between the two worlds, and the closing section invites the visitor to turn the book over. Nothing on the page behaves like a booking engine — every call to action opens a letter-writing dialog or leads to a simple list of rides.

## Goal

Recreate the feeling and structure of a slow, literary riding homepage: a cinematic hero, three short chapters about land, horse, and places, three destination panels with practical details, a drifting ribbon of guest fragments, and a closing invitation to write a letter. The visitor should finish the page wanting to send one message, not fill in a form with twelve fields.

## Rules

- Fictional content only: the brand, people, places, rides, and quotes in this specification are invented. Do not introduce real place names, real businesses, or real contact details.
- Use only `.example` addresses for email and links, for example `hello@ambermare.example`. Never use a real domain.
- Media are labelled placeholder boxes with a short description of the intended image inside each box; do not hotlink photographs.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or promotional modal of any kind.
- Colours come only from the measured palette in §1. Do not add extra hues for buttons, badges, or states.
- Type is described by character only; pick widely available faces that match the description. Do not name or load proprietary fonts.
- Motion uses only the durations and easings in the §8A table. Anything not listed there stays still or is marked not recorded.
- Respect reduced-motion preferences: the marquee and drawn rules stop, and content is fully visible without animation.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Ground, near-black warm brown: `#0a0604` — page background, hero scrims, footer.
- Gold accent: `#f2c84b` — small labels on dark, underline strokes, the horseshoe-like mark, focus highlights on dark.
- Ink on dark, warm off-white: `#faf7f2` — headlines and body copy over photography and the dark ground.
- Paper: `#f2e7cd` — the parchment panels that carry chapter text.
- Paper deep: `#e9d9b6` — panel edges, secondary paper surfaces, the letter sheet gradient end.
- Gold ink on paper: `#775610` — labels, links, and small caps details on parchment, where the bright gold would not read.
- Pen brown: `#2f2010` — body text and hairlines on paper, usually at reduced opacity for rules and quiet text.

Type character:

- Display: a high-contrast old-style serif with elegant italics, used large and often italic for headlines. Headline sizes are fluid: roughly 40–74px for chapter headlines, 50–86px for the largest display lines, 28–40px for place names. Tight leading, slight negative tracking at display sizes.
- Body and interface: a clean geometric humanist sans, regular and medium weights. Body text sits around 17px with 1.75 line-height on paper; lead paragraphs around 21px with 1.6 line-height.
- Labels: the same sans at 11–12px, uppercase, wide letter-spacing (about 0.3em), gold on dark and gold-ink on paper.
- Script accent: a flowing handwritten script used sparingly — a signature, a single word in the wordmark lockup, marginal notes. Never for body copy.
- Small interface text runs 13–15px; navigation links around 13.5–14px.

Shape language: corners are essentially square. Paper panels have at most a 4px radius and often an irregular, torn-edge mask. The only fully round elements are small circular icon buttons (999px radius) and the dot markers. Hairlines are 1px. Shadows are deep, warm, and soft, as if paper sheets float above the dark ground.

## Header chrome

A fixed, transparent header overlays the hero. On the left, a stacked wordmark: the brand name split across two lines in the display serif with a script word tucked beside it, small enough to feel like a bookplate rather than a logo. In the centre-right on desktop, a quiet navigation row — The Journey, Rides, Gallery, The Stable — in small sans with a thin gold underline that draws in from the left on hover. Beneath the navigation, a hand-drawn-feeling horizontal rule with a small flourish at one end draws itself across shortly after load. On the far right, a two-option world switch naming the two valleys, with the current one lit in gold and the other dimmed; choosing the other crosses to the mirror homepage. On mobile the navigation collapses to a single Menu button that opens a full-screen dark overlay with the same links stacked large in serif, plus a close control. The header stays legible over both dark photography and pale paper by shifting its ink colour as sections pass beneath it; the exact scroll thresholds for that shift are not recorded.

## Hero — two worlds

The first viewport is a full-height photographic scene: a labelled placeholder box describing a horse and rider crossing pale sand in near-silhouette, mane and tail rimmed with low sunlight, a vast sky above. A soft dark gradient rises from the bottom and a lighter one falls from the top so text stays readable. Lower-left, an eyebrow label in gold small caps reads "Horse riding in the Amber Valley", followed by the display headline "Every ride is a story." in large italic serif, then one lead sentence: private rides from the high plateau to the warm shore, led by the family that saddles the horses at dawn. Two actions sit beneath: a primary pill-free button, "Begin your story", with a small arrow that rotates on hover, and a quiet text link, "See the rides". At the right edge, a vertical hint invites crossing to the other valley, worded as an aside rather than a button. A thin progress-like rule near the bottom edge and a small scroll hint complete the scene. The hero copy fades and rises into place on load; the background itself may drift very slowly, but any parallax rate is not recorded. The mirror version of the hero swaps the valley name, the landscape description, and the direction of the crossing hint, keeping every other element identical.

## Chapter One — The Land

The page settles onto the dark ground and a parchment panel, slightly rotated by about a degree, carries the first chapter. A small-caps label reads "Chapter One · The Land", followed by the serif headline "The desert has no fences." Two or three short paragraphs in pen brown describe open sand, dawn light on the plateau, old caravan ground, and wind erasing tracks by evening — all in invented, generic terms. A decorative flourish line draws itself under the label. Beside or beneath the panel, a tall photographic placeholder shows a rider leading a second saddled horse across pale sand with distant high ground in haze. The panel edge looks torn or deckled, with a fibrous paper texture and a warm drop shadow; the rotation is subtle enough to feel placed by hand, not styled.

## Chapter Two — The Horse

The second chapter mirrors the first with the panel and image swapped sides. Label: "Chapter Two · The Horse". Headline: "A loose rein, and a horse who listens." The copy explains a light seat, a long rein, and a horse trusted to choose her own footing — a partner, not a rental. A second tall placeholder shows a saddled pale horse from behind with a darker horse beyond it and low hills in the distance. Keep the rhythm identical to Chapter One so the page feels like turning pages: same label style, same headline scale, same paper, same flourish.

## Chapter Three — The Places

A centred introduction — label "Chapter Three · The Places", headline "You start on firm sand and end in the sea." — opens three destination panels, each a full-width band alternating image and paper text:

1. The High Plateau. Eyebrow "The First Place · The Plateau", headline "Above the palm line". Copy about firm plateau sand, morning cool, and long shadows. A five-item detail list with small gold markers: rides at dawn or golden hour; sure footing for a first canter; old stone towers on the skyline; palm groves along the desert edge; suitable for a first ride or a thousandth. Actions: "Ride at dawn" and "See the rides". A wide placeholder shows the sun behind a stone tower tip with riders in silhouette on a ridge, plus a small line-drawing placeholder of the plateau.
2. The Sand Sea. Eyebrow "The Second Place · The Dunes", headline "A real sand sea, beyond the oasis". Copy about high dunes, long rides, and camps carried ahead by vehicle, ending at a lake. Detail list: hours with no road to cross; desert camps prepared ahead; sandboarding on the big slopes; a still lake and fossil valley nearby; clear nights around the fire. Actions: "Ride the dunes" and "See the rides". Placeholder: a dune sloping to still water under a gold-to-blue sky, plus a small dune line drawing.
3. The Warm Shore. Eyebrow "The Third Place · The Shore", headline "Where the riding meets the sea". Copy about striped canyon trails, reef water, and beach gallops ending with horses swimming. Detail list: canyon rides through coloured rock; snorkelling in clear reef water; a lagoon reached by boat; sunset gallops on hard beach sand; swimming with the horses. Actions: "Ride to the sea" and "See the rides". Placeholder: layered red canyon walls worn smooth, plus a small waterline drawing.

Each panel's primary action opens the letter dialog pre-addressed to that place; the secondary action leads to the rides list. Detail lists use hairline separators in pen brown at low opacity.

## Guest fragments marquee

Between the places and the closing chapter, a single row of short guest fragments drifts slowly and continuously across the dark ground, duplicated so the loop is seamless: "At the gate before sunrise." — Mara; "Nobody hurried us." — June; "Quiet enough to hear the sand move." — Petra; "I stopped steering." — Ana; "The horses kept walking into the sea." — Tomas; "A whole morning to remember how." — Elif. Set in italic serif at a modest size, off-white at reduced opacity, separated by small gold dots. The row pauses or stops entirely under reduced-motion settings and in still/print modes. No cards, no star ratings, no avatars.

## Chapter Five — Your Story, and turning the book over

The closing chapter returns to a centred parchment panel. Label "Chapter Five · Your Story", headline "The desert will take whatever time you can give it." One short paragraph: one morning or six days; saddle, guide, and golden hours included; write and a horse will be held for you. A single primary action, "Begin your story", opens the letter dialog. Below the panel, on the dark ground, a quieter block addresses the mirror world: "You have been riding the valley side. The other valley is the same book, turned over." with a "Turn it over" action that crosses to the mirror homepage. This block is typographic only — no image, generous space, a drawn rule above it.

## Letter dialog

Every primary action opens the same letter dialog: a dimmed dusk backdrop fades in, and a parchment sheet rises into the centre like a page placed on a table. The sheet carries a small label ("Write to us"), a serif headline, fields for name, email, chosen place, and a free-text letter area styled as ruled paper lines, and a "Send the letter" action. A circular close button sits at the sheet's corner. Submitting composes a message to `hello@ambermare.example`; there is no account, no payment step, and no date-picker grid. Field focus states use the gold-ink colour on paper. Validation behaviour beyond required-field marking is not recorded.

## Footer

A dark footer closes the page: the wordmark again, a short line naming the stable's home ground in invented terms, columns of quiet links — Write to us, The Rides, Gallery, The Stable, Begin your story — the world switch repeated, and a small "Colophon" link. Text is small sans in off-white at reduced opacity, brightening on hover, with gold underlines drawing in like the header. No social icon row, no newsletter field, no legal wall of text.

## §8A Motion Table

Measured and rendered values only. Durations are milliseconds. Anything not listed is not recorded; do not invent timings for scroll reveals, parallax, or page transitions.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Header drawn rule | Stroke draws across (dash offset to zero), 500ms delay | 1700ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Page load | Flourish line near hero label | Stroke draws in, 150ms delay | 700ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Page load | Hero copy block | Opacity fades in | 1200ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Page load | Hero copy block | Rises into place (translate) | 900ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Page load | Header paper backing | Fades in from transparent | 350ms | not recorded |
| Hover | Navigation and footer links | Gold underline scales in from the left | 400ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Flourish beside a link | Stroke draws; opacity follows | 600ms stroke, 300ms opacity | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Links, buttons, switch options | Colour, border colour, and shadow transitions | 300ms | ease |
| Hover | Primary action arrow | Rotates a quarter turn | 700ms | not recorded |
| Hover | World-switch mark | Rotates | 300ms | not recorded |
| Continuous | Guest fragments row | Translates from 0 to -50% and loops seamlessly | 48000ms | linear, infinite |
| Dialog open | Dusk backdrop | Fades in | 260ms | linear |
| Dialog open | Letter sheet | Rises and settles into place | 460ms | linear |
| State change | Hero scrim gradients | Background cross-fades between worlds | 600ms | ease |
| State change | Overlay backing | Opacity fades | 450ms | ease |

Notes: the marquee, drawn rules, and dialog timings were confirmed in rendered capture at both desktop and mobile sizes; hover transitions were confirmed on desktop. Scroll-triggered reveals for chapter panels, any hero parallax, and the world-crossing page transition were not measured as discrete timed events and remain not recorded — implement them, if at all, as gentle opacity changes using the 300–600ms range above, or leave content static. Under reduced-motion preferences the marquee and drawn-rule animations are disabled.

## Responsive

Breakpoints measured in the stylesheet cluster around 768px for the main layout change, with additional steps at 40rem, 64rem, 80rem, and 96rem, plus orientation-specific rules and a small-screen adjustment near 380px. Desktop layout was verified at 1440×900 and mobile at 390×844; intermediate widths were not individually verified, so treat the behaviour between those points as interpolation from the breakpoint structure, not observation.

- At and above 768px: header shows the full navigation row and world switch; chapters alternate panel and image side by side; place panels split image and text; display headlines reach their fluid maxima.
- Below 768px: navigation collapses to the Menu button and full-screen overlay; hero copy stacks above the actions with the crossing hint moved below them; chapter panels and images stack full-width with the slight paper rotation kept; place detail lists remain single-column; the marquee continues at the same speed; the letter sheet fills most of the viewport width with comfortable margins.
- Fluid type does most of the work: headlines, leads, and labels scale with viewport width between their measured minima and maxima rather than jumping at breakpoints.
- Touch targets for the menu, close, and primary actions stay at least about 36–44px. Hover-only effects (underlines, flourishes, arrow rotation) simply do not occur on touch; nothing essential is hover-gated.

## What does not exist

- No booking calendar, availability grid, price table, or checkout anywhere on the page. Prices are never shown; the letter is the only conversion path.
- No cookie or consent banner, no newsletter capture, no chat bubble, no exit-intent pop-up.
- No testimonial cards, ratings, review counts, or press logos — only the drifting fragment row.
- No search field, filter, map embed, or itinerary builder.
- No social feed, video autoplay with sound, or carousel with arrows and dots. The only continuous motion is the marquee.
- No account creation, login, or saved-favourites feature.
- The Gallery, Rides, and Stable destinations exist as links, but their pages are outside this specification; do not invent their layouts beyond a simple placeholder route.

## Build

Build a single-page site with semantic landmarks: header, main with one section per chapter, footer, and a dialog element for the letter. Use CSS custom properties for the seven palette colours and the fluid type scale. Paper panels get their texture from layered gradients and an SVG turbulence mask for the torn edge; keep the effect subtle and ensure text contrast stays on the flat paper colour. Placeholder boxes carry their image descriptions as visible captions in small sans, with a warm gradient suggesting the scene's light. The marquee is a duplicated list inside an overflow-hidden row, animated with a single translate keyframe; mark the duplicate aria-hidden. The world switch swaps valley names, hero description, and accent copy in place or via a query parameter — either is acceptable if the mirror state is complete and consistent. The letter dialog traps focus, closes on Escape and backdrop click, and returns focus to the action that opened it. All interactive elements are reachable by keyboard with a visible gold focus outline on dark and gold-ink on paper.

## Verify

- Header, hero, three chapters, three place panels, marquee, closing chapter, turn-over block, letter dialog, and footer all present in order, with fictional names and `.example` addresses only.
- No more than the seven palette colours appear; no extra hues in states, badges, or placeholders.
- Motion matches the §8A table exactly; marquee loops seamlessly at 48000ms linear and stops under reduced motion; drawn rules complete and stay drawn.
- At 1440×900 the navigation row and world switch are visible; at 390×844 the Menu overlay opens and closes, chapters stack, and nothing overflows horizontally.
- The letter dialog opens from every primary action, pre-addressed per place, and closes via button, Escape, and backdrop.
- No cookie banner, prices, ratings, maps, or booking widgets anywhere.
- Keyboard-only pass: every link, switch option, and dialog control reachable with a visible focus state.
