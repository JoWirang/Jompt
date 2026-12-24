---
title: Peekfield Curator Club
sourceUrl: https://telescope.fyi/
siteType: Landing Page
author: tole
tags: curator platform, scroll storytelling, sticky sections, chartreuse, product cards
---

# Peekfield Curator Club

## Role

You are a senior front-end engineer building a very long, scroll-driven landing page for a fictional recommendation platform: sticky pinned scenes, scroll-scrubbed transforms, masked portraits, precise micro-interactions.

## Goal

Recreate the experience of a pre-launch landing page for "Peekfield", a fictional platform where trusted curators publish recommendations — clothes, restaurants, records, hotels, objects — and visitors follow those curators, save favourites, and join a waitlist. It is a sequence of full-viewport sticky scenes: title with photo collage zooming into a curator portrait; full-bleed curator slider; beige explanation with product cards; tilted category bands; a long discover zoom into a collection list; waitlist finale; plus a fixed bar that expands into a brand panel.

## Rules

- One page only. No routing, no real accounts, no real network calls, no analytics.
- All imagery is labelled placeholder boxes: a flat warm-grey or chartreuse panel with a small mono caption such as `[ Placeholder — curator portrait, landscape ]`, `[ Placeholder — product photo, 4:3 ]`, or `[ Placeholder — collection cover ]`. Never hotlink photographs and never invent image URLs.
- Links point to `https://peekfield.example/...` paths and the only email shown anywhere is `hello@peekfield.example`. Never use a real domain.
- Do not add a cookie banner, consent bar, newsletter pop-up, chat widget, or app-store badge. None of those exist in this design.
- Motion values in §8A are measured. Use exactly those durations, delays, and easings where a row gives them. Where a row says "not recorded", do not invent a number: either scrub the value directly from scroll progress (no duration) or leave the transition out.
- Scroll-scrubbed scenes must be driven by scroll progress, not by timers. Pinning is done with `position: sticky` inside tall wrapper sections whose heights are specified per section.
- Respect `prefers-reduced-motion: reduce`: disable the word-rise entrances, the collage drift, and the zoom scaling, and show final states immediately.
- Buttons, dots, thumbnails, and cards must be real `<button>` or `<a>` elements, keyboard focusable, with a visible focus ring offset by 0.1rem.
- Keep the palette to the seven measured colours in §1. Do not introduce gradients except the soft dark overlay described in the discover scene, and do not add drop shadows; separation comes from colour blocks, clip paths, and scale.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven colours:

| Role | Value | Where it appears |
| --- | --- | --- |
| Ink black | `#1a1915` | Body text, black buttons, dark text on chartreuse |
| Warm beige | `#f4f3f0` | Page background of the explanation, collection, and waitlist scenes |
| Chartreuse | `#e3f794` | Primary accent: yellow buttons, slider arrows and cursor disc, odd category bands, browser theme colour |
| White | `#fff` | Fixed bar panel, collection sheet, modal sheet, text over photography |
| Mid grey | `#82868e` | Secondary descriptions, collection details, muted footer hover |
| Saved blue | `#0671ff` | Only the background disc behind a saved/bookmarked product-card button |
| Error red | `#d80000` | Only the sign-in form error message and invalid input border |

Type is a three-voice system. Describe and implement it by character, not by brand name:

1. A geometric display sans with near-circular letterforms and tight, even spacing, used for large titles.
2. A neutral grotesque sans for body copy, descriptions, card titles, and form fields, at roughly 0.85–1.15rem with line-height 1.05–1.2.
3. A monospace voice for labels: 0.7rem, letter-spacing 0.03em, line-height 1.1, always uppercase. This voice carries buttons, the fixed bar links, launch notes, tags, and the "currently in beta" line.

The root font size is fluid: it scales with viewport width against a 1512×982 desktop reference and a 375×812 mobile reference, clamped so text never becomes tiny or enormous.

Shared components:

- **Pill button.** Height 2.65rem. The visible pill is a rectangle with a semicircle bulge on each side: a centred inner bar with horizontal padding of 1rem, plus a circular pseudo-element 0.7rem wide and full height at each end, translated outward by half its width, sitting behind the bar. Three colourways: chartreuse background with ink text inverting to ink background with white text on hover/focus; ink background with white text inverting to chartreuse with ink text; white background with ink text inverting to ink with white text. The label is split into individual character spans for the hover roll described in §8A. Mono uppercase label.
- **Product card.** A vertical stack: a media area with aspect ratio 4:3 (some cards 1:1), overflow hidden, corner radius only 2px — almost square — holding a placeholder box that parallaxes slightly (the inner media is taller than its frame by a shift of about 2–3rem and translates against scroll). A circular 2rem save button sits 0.5rem from the bottom-right of the media; its disc is white, or saved-blue when the card is in the saved state, and the plus/bookmark glyph inside swaps when toggled. Below the media, 0.5rem of padding, then the product title in the grotesque voice and a mono uppercase tag 0.5rem under it.
- **Modal sheet.** A fixed full-viewport layer, centred content, a warm-grey backdrop at 75% opacity when open, and a white sheet whose top edge is revealed by a clip-path wipe while it rises 2rem. A circular close button overlaps the top centre of the sheet, half above it. Details in §7.

## §2 Fixed expanding bar

A fixed bar floats inset by the grid margin on the left, right, and top, above everything else (z-index 3 in a scale where raised content is 10, modals 20, page transitions 50). It is not a conventional header: it is the top strip of a tall white panel. Collapsed, only the strip is visible — a white rounded-off band about one button-height plus 0.6rem tall, clipped so the rest of the panel is hidden below it. The strip contains, left to right: a small group of mono links (for example "Collections" and "Curators"), then the primary buttons on the right — a white or chartreuse "Sign up" pill and a plain mono "Sign in" link — plus small social icon links. A centred mono line reading "Currently in beta" can appear in the strip area.

The panel can expand downward to roughly half the viewport height plus the strip height. When expanded it reveals: a very large centred wordmark (about 18.24rem wide and 3.8rem tall, scaling from 40% to full size as the panel opens) with a small circular image placeholder nested inside one of its letter counters, slightly scaled and offset; a "Currently in beta" mono line near the top third; and a bottom row with a column of extra mono links on the left (terms, privacy, credits) and an underlined credit link pushed to the right. Revealed rows fade in; the white background un-clips from the bottom.

Footer-style links inside the panel have an underline that grows from the right on hover: a 1px line, scaleX from 0 to 1, transform-origin flipping from right to left, 400ms with the swift easing `cubic-bezier(0.55, 0, 0.1, 1)`. Social icons scale to 1.1 on hover over 400ms with a gentle overshoot easing `cubic-bezier(0.17, 1.38, 0.35, 0.96)`. The credit link colour transitions to mid grey over 400ms with the same swift easing.

## §3 Hero — title, collage, and first zoom

The hero wrapper is 400svh tall with a negative bottom margin of −200svh so the next scene overlaps its tail. Inside, a sticky stage of 100lvh, overflow hidden, with a 100svh perspective, centres its content. Three layers share the stage:

1. **Title.** Centred, two lines of words in the 1.65rem title size, for example "Honest picks" / "by real people" — write your own fictional equivalent with the same rhythm: a short first line that fades, and flanking words that later slide apart. Each word is an inline-block span starting at opacity 0 and translated down 100%. On load the whole title wrapper comes forward from translateZ(−50lvh) to 0, the title itself settles from a 1.3rem downward offset (on desktop ending 1.5rem above centre), and the words rise and fade in with the staggered measured timings in §8A.
2. **Collage.** Twelve product-photograph placeholder boxes are absolutely positioned around and behind the title, bleeding off every edge: widths between 14vw and 36vw, aspect ratios between 0.9 and 1.4, some starting off-canvas at −15vw or −10% and overlapping each other, one tucked behind the title at z-index −1. As the visitor scrolls, the title lines split: the left line's words translate left and the right line's words translate right, up to 55vw, while also moving up by half their height, clearing the centre of the stage.
3. **Zoom portrait.** A full-stage layer, centred, scaled by scroll progress from small to full-bleed, containing a background placeholder and a foreground placeholder of the same fictional curator scene; the foreground is masked so the subject appears cut out over the background, and the background image is pre-scaled to 1.1. A white "Featuring curators from around the world"-style line — write a fictional equivalent — sits over it, its words initially transparent. By the end of the hero the portrait fills the screen and hands over to the slider.

The hero stage hides itself (opacity 0, visibility hidden) once scrolled past. All collage, split, and zoom movement is scroll-scrubbed; no durations apply to those transforms.

## §4 Curator slider

The slider wrapper is 350svh tall, white text, with a negative bottom margin of −100svh when the beige explanation follows it. Its sticky stage is 100dvh, overflow hidden. It presents four fictional curators in turn — invent four names, four short category descriptions such as "Food, health, music", "Culture, art, design", "Design, fashion, beauty", "Travel, food and wine, music", and a large geometric title per curator. The stage contains:

- **Full-bleed background.** One background placeholder per curator, stacked; the active slide is visible above the outgoing one. During a change, the incoming image animates scale 1.2 → 1.1 and the outgoing 1.1 → 1, both 1400ms with `cubic-bezier(0.645, 0.045, 0.355, 1)`, and the two halves are revealed through radial masks from the left and right. Images are object-fit cover, positioned at 50% 30%.
- **Intro title.** A centred one-line title, words inline-block with 0.4ch spacing, shown before the slider UI activates, then replaced by per-slide text: a description near the top (1rem from the top) and a large centred title whose words rise 19px and fade in, measured at 400ms with staggered delays of 0ms, 150ms, and 300ms on mobile. The outgoing title and description fade out over 400ms and 600ms respectively.
- **Name and rule lines.** The curator's name sits right of centre at 25% height, translated up by its own height, fading and rising with scroll progress; two 1.5px white diagonal lines (rotated 45° and 135°, each as wide as the viewport height) draw themselves by scaleX from the name outward as progress advances. Scrubbed; no duration.
- **Controls.** Circular chartreuse arrow buttons, 3rem diameter, ink glyph, the left one mirrored; they scale from 0 to 1 over 400ms with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` when the slider becomes active. On desktop a custom cursor disc replaces the pointer over the stage: a 3.5rem chartreuse circle that follows the mouse, containing a chevron made of two 0.8rem × 2px bars that rotate to point left or right depending on which half of the stage the pointer is in; the chevron bars transition transform over 400ms with `cubic-bezier(0.455, 0.03, 0.515, 0.955)`. The disc's follow easing was not recorded.
- **Dots.** A vertical column of dot buttons at the left grid margin, vertically centred, each hit area 1.5rem with a 0.4rem visible dot; the inactive dot is ink at 60% opacity, the active dot is a white disc scaling from 0 to 1 over 400ms. The whole column fades in over 400ms when the UI activates.
- **Thumbnails.** Bottom-right, a strip three grid columns wide with aspect ratio 215/100, holding one thumbnail per curator in a flex row. Each item rests at flex 0.2 except the last at flex 1; hovering the strip collapses the last item to 0.2 and expands the hovered item to flex 1, transitioned over 600ms with `cubic-bezier(0.19, 1, 0.22, 1)`. The strip slides in and out with the leave/enter transitions measured in §8A.

Slide changes are driven by scrolling through the 350svh wrapper, and also by the arrows, dots, and thumbnails. The exact mapping from scroll position to slide index was not recorded; any monotonic mapping that visits all four curators is acceptable.

## §5 Explanation and sample collection

A beige scene, overflow clipped, in two parts.

**Intro.** A 200lvh wrapper with a 100lvh sticky stage. A large paragraph of fictional copy — the equivalent of "Peekfield is a new platform to discover the best recommendations from the best curators. Follow your favourite tastemakers, save favourites, be inspired and widen your world." — is set word by word; each character starts transparent over a faint ghost of itself (ink at 25% opacity), and characters ink in as scroll progresses, with certain words underlined by a hand-drawn-style SVG stroke that fades and scales from 0.8 to 1 over 400ms. A small cursor glyph (1.35rem) follows the pointer in this scene, rotating from 45° and scaling from 0 with a bounce easing over 400ms when active, and shrinking away with a 100ms delay when it leaves. Below or beside the paragraph, a row of three product cards (the first square, the others 4:3) sits offset like a shelf, their titles and tags slightly enlarged (scale 1.2) and their save buttons scaled 1.3; the first card is the one that continues into the collection below, so keep its identity consistent.

**Collection.** Still on beige, a white sheet inset by the grid margin on both sides, starting 3rem below the intro. Below, product cards in columns with 0 1.5rem side padding and 2.5rem vertical gaps; on desktop multiple columns, on mobile a single column (extra columns are display:none below the breakpoint). Invent eight to twelve fictional products with titles and mono tags — a hoodie, a restaurant, a pair of trousers, a record, gloves, a daypack, socks — each card using the shared product-card component, with the save button toggling between plus and bookmark glyphs. The glyph swap is a scale transition: the outgoing glyph scales up and fades while the incoming starts at scale 1.5 and settles to 1, 400ms with `cubic-bezier(0.455, 0.03, 0.515, 0.955)`. The save disc background transitions over 300ms and its hover scale over 400ms with the bounce easing `cubic-bezier(0.47, 1.64, 0.41, 0.8)`.

## §6 Tilted category bands

Three stacked bands, each about 70svh tall (the last 60svh), overflow clipped, text centred, pointer-events none so they never intercept scrolling or clicks. Odd bands are chartreuse, even bands beige. Each band is clipped into a parallelogram slanting by 15svh: the first band's top edge rises to the right, the second band's top edge falls to the right, the last band slants on both top and bottom. Bands overlap each other by −40svh so the slants interlock without gaps. Inside each band, three huge geometric words are stacked — for example "Food / Health / Music", then "Culture / Art / Design", then "Travel / Food & wine / Music" — with a very large, faint, oversized SVG shape behind them at 220% size, offset −60% on every side. As the visitor scrolls, each band's words slide in horizontally from alternating directions (a full viewport width of travel), and individual letters within a word alternate a half-height vertical offset, so the line looks woven as it arrives. All of this is scroll-scrubbed; no durations were recorded.

## §7 Discover zoom, waitlist, and modals

**Discover zoom.** The longest scene: an 800svh wrapper with a 100lvh sticky stage, centred content, overflow hidden, overlapping the waitlist by −100lvh at its tail. It opens with a centred title whose words start transparent and translated down 100%, then split apart — left words travelling −(55vw + 5rem), right words +55vw — as a masked portrait placeholder scales up from the centre, exactly echoing the hero zoom but larger. The portrait again has a background layer scaling from 1.5 down to 1 as progress advances and a masked foreground fixed at scale 1.5; portrait and landscape mask shapes swap at the breakpoint. A curator name in white appears right of centre at 25% height with the same pair of diagonal drawing lines as the slider. Then the scene becomes a list: a full-bleed background placeholder (with a soft dark overlay at 20% opacity in one state), a column of collection names in large type scrolling upward through the stage — invent ten to fourteen fictional collection titles such as "Listening Rooms", "Watchlist", "Cycling Fits", "Porto City Guide", "Montreal Bakeries", "Perfect Vessels", "Dream Interiors" — where the active name is solid white and the rest are white at 50% opacity, colour transitioning over 200ms. Small thumbnail placeholders (aspect ratio 105/75, 6rem wide) sit at centre stage and crossfade as the active collection changes: incoming image fades in while scaling 1.1 → 1, outgoing fades out while scaling 1 → 1.1, both 300ms with `cubic-bezier(0.25, 0.46, 0.45, 0.94)`. A small white card appears at the top-right (0.75rem from the top, 1.5rem from the right, 20vw wide on desktop, 0.6rem padding, circular 2.25rem avatar placeholder, grey small line over an ink name) fading and rising 0.5rem into place: opacity 200ms, transform 400ms on entry. A mono label near the card quick-fades over 200ms when it changes. List travel and zoom are scroll-scrubbed.

**Waitlist.** A beige 400svh wrapper with a 100lvh sticky stage, centred. First an intro title — a fictional equivalent of "Be among the first to try Peekfield" — set in lines with one word underlined by an SVG stroke that scales from 0.25 to 1 with the bounce easing over 400ms while fading in. Then the waitlist block: the same title at 1.65rem across eight grid columns, its words rising 2rem and fading in, and a black pill "Sign up" button below it that rises from 50% offset and fades in, with an enlarged invisible hit area extending 3rem on every side. The button links to `https://peekfield.example/login`.

**Modals.** Two modal sheets share the component from §1. The sign-in modal is centred, sheet width max(495px, 32vw) on desktop, content centred in a column: a title, then a form with 1.25rem gaps — an email input on beige, height one button-height plus 0.6rem, 1rem side padding, 1px transparent border that turns ink on focus-visible and error-red when invalid, placeholder text in grey at 50% — and a black pill submit button labelled "Continue". An error message in red sits 1rem above the form, fading in over 400ms when shown. The credits modal is wider (six grid columns), left-aligned rows separated by 1px hairlines of ink at 20% opacity with 1rem vertical padding, underlined links, and quote blocks at 1.15rem. Both modals: backdrop fades to 75% over 400ms; the sheet clip-wipes from the top while rising 2rem, duration driven by a per-modal variable (exact value not recorded — use the 400ms family value and note it as an approximation in a code comment); the circular close button scales from 0 to 1 over 400ms with a 200ms delay, and its four-stroke glyph rotates ±15° on hover over 400ms.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Scrubbed" means the value is a direct function of scroll progress and has no duration.

| Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero title wrapper | translateZ −450px → 0 (desktop; −422px mobile) | 3000ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Page load | Hero title | translateY 24.7px → −28.5px desktop; 22.1px → 0 mobile | 2000ms | 1250ms | cubic-bezier(0.4, 0, 0, 1) |
| Page load | Hero first-line words | opacity 0 → 1, translateY 100% → 0 | 1500ms | 250ms / 350ms staggered | cubic-bezier(0.37, 0.31, 0, 1) |
| Page load | Hero flanking words | opacity 0 → 1, translateY 100% → 0 | 1000ms | 1850ms, 1950ms, 2050ms staggered | cubic-bezier(0.37, 0.31, 0, 1) |
| Page load (mobile) | Launch note | opacity 0 → 1 | 600ms | 1000ms | linear as rendered |
| Scroll through hero | Collage items, title split, portrait zoom | drift, ±55vw split, scale to full-bleed | scrubbed | — | — |
| Hover / focus | Pill button characters | each character rolls up −50% and back (slideUpDown keyframes) | 400ms | 12ms per character index | cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Hover / focus | Pill button colours | background and text colour swap | 400ms | 0ms | cubic-bezier(0.55, 0, 0.1, 1) |
| Slider activation | Arrow buttons | scale 0 → 1 | 400ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Slider activation | Dots column | opacity 0 → 1 | 400ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Slide change | Background image in / out | scale 1.2 → 1.1 in; 1.1 → 1 out, radial-mask reveal | 1400ms | 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Slide change | Slide title words | opacity 0 → 1, translateY 19px → 0 | 400ms | 0ms / 150ms / 300ms staggered | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Slide change | Slide description | opacity and translateY 19px → 0 in; fade out on leave | 600ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Hover | Thumbnail strip items | flex 0.2 ↔ 1 | 600ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Pointer half change | Cursor disc chevron bars | rotate to point left/right | 400ms | 0ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Scroll through explanation | Paragraph characters | ghost ink 25% → solid ink, word by word | scrubbed | — | — |
| Character underline activation | SVG stroke under word | opacity 0 → 1, scale 0.8 → 1 | 400ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Pointer in explanation | Cursor glyph | rotate 45° → 0, scale 0 → 1; shrink out with delay | 400ms | 0ms in / 100ms out | cubic-bezier(0.47, 1.64, 0.41, 0.8) in; cubic-bezier(0.25, 0.46, 0.45, 0.94) out |
| Save toggle | Plus / bookmark glyph swap | scale 1.5 → 1 in, scale up and fade out | 400ms | 0ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) |
| Hover | Save button disc | scale to 1.1; background colour to saved blue when saved | 400ms scale / 300ms colour | 0ms | cubic-bezier(0.47, 1.64, 0.41, 0.8) scale; cubic-bezier(0.25, 0.46, 0.45, 0.94) colour |
| Scroll through bands | Band words and letters | horizontal slide-in, alternating ±50% letter offsets | scrubbed | — | — |
| Scroll through discover | Title split, portrait zoom, name lines, list travel | ±55vw split, scale, line draw, list translateY | scrubbed | — | — |
| Active collection change | Centre thumbnail | crossfade with scale 1.1 ↔ 1 | 300ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Active collection change | List item colour | white 50% ↔ solid white | 200ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Active collection change | Curator mini-card | opacity 0 → 1, translateY 0.5rem → 0 | 200ms opacity / 400ms transform | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Label change | Mono label | quick fade in/out | 200ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Waitlist underline activation | SVG stroke under word | opacity 0 → 1, scale 0.25 → 1 | 400ms | 0ms | cubic-bezier(0.47, 1.64, 0.41, 0.8) |
| Fixed bar expansion | Revealed rows | opacity 0 → 1, visibility flip | 200ms | 0ms in / 200ms visibility out | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Panel link underline | scaleX 0 → 1, origin right → left | 400ms | 0ms | cubic-bezier(0.55, 0, 0.1, 1) |
| Hover | Social icons | scale to 1.1 | 400ms | 0ms | cubic-bezier(0.17, 1.38, 0.35, 0.96) |
| Modal open | Backdrop | opacity 0 → 0.75 | 400ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Modal open | Sheet | clip-path wipe from top, translateY 2rem → 0 | not recorded (variable-driven) | 0ms | cubic-bezier(0.55, 0, 0.1, 1) |
| Modal open | Close button | scale 0 → 1 | 400ms | 200ms | cubic-bezier(0.55, 0, 0.1, 1) |
| Hover | Close glyph strokes | rotate ±15° | 400ms | 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Form error | Error message / input border | opacity 0 → 1; border to error red | 400ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Generic fade | Small overlays and labels | opacity 0 ↔ 1 | 600ms standard / 200ms quick | 0ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) standard; cubic-bezier(0.25, 0.46, 0.45, 0.94) quick |

Smooth scrolling is eased/lerped; exact parameters not recorded — choose a gentle value, keep sticky pinning correct.

## Responsive

One breakpoint at 1024px.

- **Desktop (≥1024px, reference 1512×982, verified at 1440×900):** 12-column grid, 0.75rem margins and gutters. Hero title ends 1.5rem above centre. Collection shows multiple card columns. Discover mini-card is 20vw wide. Sign-in sheet is max(495px, 32vw); credits sheet spans six columns. Custom cursor disc active over the slider; thumbnail strip expands on hover.
- **Mobile (<1024px, reference 375×812, verified at 390×844):** 6-column grid, 0.6rem margins and gutters. The launch note fades in under the hero title (600ms after a 1000ms delay) instead of changing colour. Portrait mask shapes replace landscape ones in both zoom scenes. Collection collapses to a single card column. Slider arrows remain as 3rem chartreuse discs scaling in over 400ms; there is no hover cursor disc and no thumbnail hover expansion — thumbnails and dots are tap targets. The fixed bar keeps its strip layout with the same pill buttons; extra panel links stack. Waitlist title spans the narrower grid and its line breaks change (a manual break in the intro title is hidden on desktop and shown on mobile, or vice versa — keep both lines readable either way).
- Both viewports were captured successfully end to end; the full page is roughly twenty viewport heights of scrolling on desktop and slightly less on mobile. No viewport timed out, so no scene is desktop-only or mobile-only.
## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No top navigation menu with dropdowns, no search field, no filter bar, no pricing table, no testimonials carousel, no FAQ accordion, no blog grid, no map.
- No real photography, video, audio, or WebGL scene.
- No checkout, cart, prices, or ratings; cards carry title, tag, save toggle only.
- No dark mode toggle. Dark scenes are photographic backgrounds with white text, not a theme.
- No footer sitemap at the page bottom; footer content lives inside the fixed expanding bar.
- No loading spinner or progress bar in the finished experience; the hero title entrance is the opening moment.

## Build

Build a single HTML file with embedded CSS and JavaScript, or a small static project with one page component per scene. Structure:

1. Fixed bar (panel, strip, expanded content) — always mounted, highest chrome layer.
2. Hero section (400svh wrapper, sticky stage, title words, twelve collage placeholders, zoom portrait layer).
3. Slider section (350svh, sticky stage, four backgrounds, intro title, per-slide description/title/name/lines, arrows, cursor disc, dots, thumbnail strip).
4. Explanation section (beige; 200lvh intro with character-split paragraph, cursor glyph, three-card shelf; collection sheet with header and card columns).
5. Category bands (three clipped bands, huge words, oversized background SVG shapes).
6. Discover section (800svh, sticky stage, splitting title, zoom portrait, name and lines, background, scrolling collection list, centre thumbnails, mini-card, mono label).
7. Waitlist section (400svh, sticky stage, intro title, waitlist block, sign-up pill, scattered placeholders).
8. Sign-in modal and credits modal, hidden until triggered from the fixed bar and panel links.

Implementation notes: drive every scrubbed scene from one rAF loop reading scroll position, computing per-section progress as `(scrollY - sectionTop) / (sectionHeight - viewportHeight)`, clamped 0–1, and writing CSS custom properties (for example `--p`, `--p1`, `--p2`) that the transforms consume. Use IntersectionObserver only to toggle active classes for entrances (underlines, slider UI, dots). Split titles into word spans and the explanation paragraph into character spans at build time or on init, preserving accessible full text via `aria-label` on the parent and `aria-hidden` on the spans.

## Verify

- Load at 1440×900: title wrapper forward over 3000ms; words rise at 250/350ms and 1850/1950/2050ms delays; settled by about 3.25s; no console errors, no horizontal scrollbar.
- Scroll the hero: collage drifts, title splits to ±55vw, portrait zooms full-bleed, slider takes over without a jump.
- Slider: visit all four curators by scroll, arrows, dots, thumbnails; background scale 1.2 → 1.1 over 1400ms; thumbnail hover 600ms; cursor chevron flips at midline.
- Explanation inks in per character; underlines pop 400ms; save toggles swap glyph and disc colour.
- Bands interlock without gaps; discover list scrolls with solid/50% names, 300ms thumbnail crossfade, updating mini-card.
- Waitlist arrives centred; sign-in modal opens with backdrop, clip wipe, delayed close; empty email shows red error; credits modal renders; both close by backdrop, button, and Escape.
- Repeat at 390×844: single-column collection, portrait masks, launch-note fade, tap targets at least 3rem.
- Keyboard pass with visible focus; reduced-motion shows final states.
- Search the code: only the seven palette hex values; no real names; every link `.example`; no consent banner markup.
