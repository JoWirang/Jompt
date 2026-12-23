---
title: Chartreuse Bloom Studio
sourceUrl: https://heydaystudio.fr/
siteType: Agency & Studio
author: tole
tags: branding studio, chartreuse, marquee, project grid, floral motif
---

# Chartreuse Bloom Studio

## Role

You are a front-end builder recreating a single-page creative-studio homepage: a branding-and-places practice that pairs identity work with interiors, retail, and hospitality spaces. The page is loud in exactly one colour and quiet everywhere else — white ground, warm near-black ink, and a single electric chartreuse that carries the intro screen, the hover states, and the floral line motif. Build it as one self-contained page with a fixed header, a full-screen intro overlay that lifts away, a giant wordmark hero, a scrolling services marquee, an asymmetric project grid, a large-type about block, and a contact footer with a legal drawer and an info overlay.

## Goal

A visitor should understand within one screen that this is a design studio for brands and physical places, see the range of services scrolling past, browse five featured projects, read a short positioning statement set very large, and reach contact details without leaving the page. The fictional studio is called Chartreuse Bloom Studio, based in a fictional southern city; all names, project titles, people, and copy below are invented for this build and must be used as written.

## Rules

- One page only. Navigation items may point to in-page anchors or inert placeholder routes; do not build project detail pages, a shop, a blog, or a booking flow.
- Use only the measured palette in §1. No gradients, no drop shadows for decoration, no additional accent colours.
- All imagery is labelled placeholder boxes: flat blocks with a centred caption naming what belongs there (for example "Placeholder — floral identity, portrait"). Never hotlink photographs and never leave an empty grey void without a label.
- Type is described by character only: a clean grotesque sans for structure and a light italic serif for expressive lines. Use system-available equivalents; do not embed proprietary font files.
- Motion must follow §8A exactly where a duration is given. Where §8A says "not recorded", keep the interaction functional with no invented timing claim in code comments or copy.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate of any kind.
- Contact links use `.example` addresses only, for example `hello@chartreuse-bloom.example`. Never a real-looking domain.
- Respect `prefers-reduced-motion`: the intro, marquee, and sway loops must settle to a static, fully readable page.

# Replica Specification

## §1 Palette and type

Measured colours, homepage only, and the only hex values allowed anywhere in the build:

- Ink, warm near-black: `#2D2926` — body text, headings, hairline borders.
- Chartreuse, primary: `#D9F000` — hover text, accent words, the floral motif strokes.
- Chartreuse, intro field: `#D1F002` — the full-screen intro overlay background and group-hover title colour. It is a hair greener than the primary; keep both, do not merge them.
- Paper white: `#FFF` — page ground, header backdrop panel, footer ground.
- True black: `#000` — only for thin rules and the small square bullets where a harder edge is needed.

Everything else is a tint of ink on white achieved with opacity, not new hex values. The overall impression is a white sheet of paper stamped once with fluorescent yellow-green.

Type character:

- Structural sans: a neutral grotesque with tight tracking (about −0.02em), regular weight only, used for the wordmark, navigation, project titles, and body copy. Body size is large for a studio site: roughly 22px on small screens rising to about 30px on desktop, line-height near 1.0–1.1, so paragraphs read like posters.
- Expressive serif: a light, high-contrast serif used almost always in italic, with very tight tracking (about −0.06em) and line-height 0.95. It carries the big positioning lines at roughly 38px on mobile scaling to about 5.9vw on desktop, and small italic labels around 18px.
- Display sans headings scale fluidly to about 5.3vw on desktop from about 30px on mobile.
- Small print sits at 13–16px in the sans; project meta labels are 16px; navigation is about 20px on mobile and 32px on desktop.
- The hero wordmark is not typed text at body size: it is an oversized logotype spanning most of the viewport width, letters rising into place on load (see §8A). Recreate it as large SVG-style letterforms or very large tight-tracked sans text clipped by an overflow-hidden mask.

Layout constants: page side padding is 20px at all widths. Corners are barely rounded — 2px or 4px on image masks and chips, fully round only on small circular badges. Hairline borders are 1px ink. The main breakpoint is 768px; a secondary widening at 1000px affects only an inline spacer in the about headline. Nothing is centred in a narrow column: content runs edge to edge inside the 20px gutters.

## §2 Intro overlay

On first load a fixed, full-viewport chartreuse field (`#D1F002`) covers everything, above the header. Centred on it, the studio wordmark's letters and a simple line-drawn flower assemble: letter groups slide horizontally into place, a small italic serif line fades up beneath, and the flower rises. After a held beat the whole overlay slides up and off the top of the screen, revealing the hero, whose wordmark letters then rise in sequence. The overlay must not block interaction once gone, must not replay on in-page navigation, and under reduced motion it should simply not appear. Timings are in §8A; the total choreography is roughly four seconds from load to a settled hero. There is no "enter" button, no percentage counter, and no skip control — it is a timed curtain, not a gate.

## §3 Fixed header

A fixed header sits at the top with 20px top padding and 15px bottom padding, three columns on desktop: wordmark left, "Projects 18" centre-left, and "Info + Contact" right. On mobile the columns compress to wordmark, a narrow projects column, and the info control. The wordmark in the header starts hidden below its mask while the hero wordmark is on screen; once the visitor scrolls past the hero, the small header wordmark slides up into place and a white backdrop panel slides down behind the header so text stays readable over imagery. Scrolling back to the top reverses both. Navigation text is the structural sans at the sizes in §1. Hovering a nav item turns it chartreuse (`#D9F000`); there are no underlines, pills, or background fills. "Info + Contact" opens the info overlay described in §7; "Projects 18" is an anchor to the project grid, with the count set as a smaller superscript-style numeral.

## §4 Hero

The hero fills at least the first viewport on desktop and stacks naturally on mobile, arranged as a column with space between its top and bottom blocks. Its centrepiece is the giant wordmark, most of the viewport width, in ink, with the line-drawn flower tucked into the letterforms — the flower's stem sways gently and continuously, rotating a few degrees either side of vertical from a pivot at its base. Beneath the wordmark, a two-part strapline: "Creative Studio" in the sans and "Branding & Places" with the second phrase leaning into the italic serif, set large and tight. A row of service words sits under the strapline as plain text separated by generous spacing: Brand identity, Art direction, Print, Packaging, Retail design, Interior design, Commercial & hospitality. On desktop, moving the pointer across the hero reveals a trail of small portrait placeholder images that follow the cursor, each about 230px wide and 300px tall at most, fading in as they spawn and settling as the pointer moves; on mobile this trail is disabled and a single static image block appears instead. Keep the trail decorative and pointer-events-none so it never blocks text selection or links.

## §5 Services marquee

Directly under the hero, a full-width marquee scrolls the service list endlessly from right to left: "Brand identity, Art direction, Print, Packaging, Retail design, Interior design, Commercial & hospitality," repeated enough times to fill at least twice the viewport width, comma-separated, in the structural sans at body size. The strip is ink on white with no border bands above or below; it is simply a moving line of text in the flow of the page. It runs continuously, including while off-screen is acceptable, but it must pause under reduced motion and show the list statically. Duration and easing are in §8A.

## §6 Project grid

Five featured projects in an asymmetric twelve-column grid on desktop, single column stacked on mobile, with 40px vertical gaps and the section padded 20px at the top, 45px on desktop. Each project is a link block containing: a masked image area with 2–4px corner radius and hidden overflow, a row of small service tags above or below the image (16px, comma-separated), a project title in the sans, and a one-line descriptor. Image aspect ratios vary deliberately — square, portrait, and landscape blocks alternate so the grid feels editorial rather than tiled; offset some items by columns so rows do not align into a rigid table. On hover, the background image inside its mask grows taller (its height animates from 120% toward 125% of the mask, anchored at the bottom) and a second, contained foreground image layer appears over it; the title may shift to chartreuse on group hover. On mobile the hover growth and second layer are disabled entirely.

The five fictional projects, in order:

1. "Petal & Post" — identity for a florist; tags: Brand identity, Art direction. Portrait image block.
2. "Courtyard Riad" — a guesthouse identity; tags: Brand identity, Print, Packaging. Landscape image block.
3. "Ember Sauce Co." — a hot-sauce label system; tags: Brand identity, Print, Packaging. Portrait image block with a contained foreground layer.
4. "House S" — a full home renovation; tag: Interior design. Square image block.
5. "The Subject" — a restaurant identity; tags: Brand identity, Art direction, Print. Square image block.

Every image area is a labelled placeholder box naming the intended photograph, for example "Placeholder — florist identity, portrait". Below the grid, an "Explore" line with a large "All projects" link, underlined by a hairline rule, anchors back to the grid top; it does not open a separate page.

## §7 About, info overlay, and footer

The about section is white, with a small "About the studio" label, then two very large statements. The first mixes sans and italic serif with a wide inline spacer (about 31vw on screens 1000px and up) pushing part of the line across the page: a sentence about giving brands an original, recognisable colour and tone. A short interjection line follows, then a second large statement about evolving into a global design practice covering space, retail, and interiors. Inline among the large type, small portrait placeholder images about 130px wide sit inside the text flow like picture-words. Keep the measure full-width; the drama is the scale, not a narrow column.

"Info + Contact" opens a full-screen info overlay: studio description in large type (founded by a fictional founder, a decade-plus of experience, based in two fictional southern towns), a contact block, and a close control. A separate legal drawer, opened from the footer, contains fictional company registration details, address, and hosting credit, also with a close control. Both overlays sit above the header, scroll internally if needed, and close on their control and on Escape. Their open/close timing was not separately recorded; keep them simple fades or slides without claiming a measured duration.

The footer is white, generously spaced (about 80px top margin on mobile, 180px on desktop), with a "Contact" heading, then three rows — Mail, Phone, Social — each a label plus a large link with an outward arrow: `hello@chartreuse-bloom.example`, a fictional phone number, and `@chartreuse.bloom` pointing to a `.example` address. Below: a copyright line with the year, a "Legals" link opening the legal drawer, and a credit line for design and development. The line-drawn flower returns here at large scale, anchored bottom-right, partially cropped by the footer's hidden overflow, its circular petal ring rotating slowly and continuously. A small downward arrow near the contact block blinks on a one-second stepped loop.

## §8A Motion Table

Measured rows only. Durations are milliseconds. "Rendered" rows were observed running in a real browser at desktop and mobile sizes; "CSS" rows come from the homepage's own stylesheets; "JS" rows from script literals driving the intro and page transition. Anything not listed here is not recorded.

| Trigger | Element | Effect | Duration ms | Easing |
|---|---|---|---|---|
| Page load (rendered) | Hero flower stem paths | Sway rotate −10deg → 4deg → −10deg, infinite | 4000 | ease-in-out |
| Page load (rendered) | Footer flower paths | Rotate 30deg → 20deg → 30deg, infinite | 4000 | ease-in-out |
| Page load (rendered) | Services marquee strip | TranslateX loop, infinite | 20000 | linear |
| Page load (rendered) | Contact arrow | Blink visibility, infinite | 1000 | steps(3, start) |
| Hover project (rendered, desktop) | Project background image in mask | Height grows 120% → 125% | 400 | ease-out |
| Hover / state change (rendered) | Small inline blocks | Transform transition | 150 | not recorded |
| Pointer move (CSS) | Hero cursor-trail images | Transform follow | 400 | ease-out |
| State change (CSS) | Generic interactive elements | All-property transition | 400 | ease-out |
| Page load (JS) | Intro letter groups | Slide horizontally into place, delay 1400 | 800 | power3.inOut |
| Page load (JS) | Intro small serif line | Rise and fade in, stagger 50, delay 2000 | 300 | not recorded |
| Page load (JS) | Intro overlay | Slide up off screen, delay 3200 | 500 | power3.inOut |
| Page load (JS) | Hero wordmark letters | Rise into mask, stagger 100, delay 3200 | 800 | power3.out |
| Page load (JS) | Hero strapline lines | Rise and fade in, stagger 100, delay 3200 | 400 | power3.out |
| Scroll past hero (JS) | Header wordmark | Slide up into place | 400 | not recorded |
| Scroll past hero (JS) | Header white backdrop | Slide down behind header | 400 | power3.inOut |
| Scroll past hero (JS) | Hero flower | Slide down out of hero | 1000 | power2.out |
| Scroll to top (JS) | Hero flower | Return into hero | 800 | power2.out |
| Section enter (JS) | Revealed text lines | Rise and fade in, stagger 100 | 500 | power3.out |
| Page transition (JS) | Transition panel | Slide in / out, delay 400 on exit | 600 | expo.out |
| Page transition (JS) | Transition flower image | Rise and rotate to −15deg / 15deg | 600–700 | power3.out |
| Page load (CSS) | Footer circular petal ring | Rotate loop, infinite | 8000 | ease-in-out |
| Page load (CSS) | Wiggle motif | Rotate 0 → −25deg → 25deg → −15deg → 15deg → 0, infinite | 2000 | ease-out |

Notes: the intro curtain, marquee, flower sway, blink, and project-image hover growth were all confirmed running at both desktop and mobile sizes except hover growth, which is desktop-only by design. The cursor-trail follow, overlay open/close, and legal drawer timings beyond the rows above are not recorded. Do not invent durations for them.

## Responsive

The single structural breakpoint is 768px. Below it: the header compresses to three narrow columns, the hero stacks with a static image instead of the cursor trail, the project grid becomes one column with hover effects disabled, body type drops to about 22px, display lines to about 30–38px, and the footer gains large bottom padding so the cropped flower does not crowd the contact rows. At and above 768px: the twelve-column asymmetric grid, fluid display type, 32px navigation, and the cursor trail all switch on. A 1000px rule only widens the inline spacer in the about headline. Layout was verified at a desktop viewport (1440×900) and a mobile viewport (390×844); intermediate widths and very large monitors were not separately verified, so fluid units must carry those ranges without fixed pixel assumptions. Touch devices get no hover states; every link must remain fully usable by tap, and the marquee and sway loops are the only ambient motion on mobile.

## What does not exist

No shop, cart, pricing, booking calendar, blog, news feed, newsletter form, contact form, map, team grid with headshots, client logo wall, testimonial carousel, awards strip, search, language switcher, dark mode, cookie banner, chat widget, or social feed embed. There are no project detail pages in this build, no case-study text, and no statistics counters. If it is not described above, do not add it.

## Build

Build one self-contained page: semantic header, main, and footer; the intro overlay as a fixed layer removed after its exit; the marquee as a duplicated list translated by CSS animation; the project grid with masked placeholder blocks; the info overlay and legal drawer as dialog-style layers with focus trapped while open and Escape to close. Use CSS custom properties for the five palette values and fluid type with clamp-style scaling between the mobile and desktop sizes in §1. Letter-rise effects use overflow-hidden masks per line or letter group. The flower motif is a single inline SVG line drawing reused in hero, intro, transition, and footer at different scales, stroked in ink with chartreuse accents. Keep JavaScript minimal: intro sequencing, scroll-state header, cursor trail on fine pointers only, and overlay toggles. Everything must remain readable with JavaScript disabled except the intro, which must never trap content behind it.

## Verify

Check: the intro lifts within about four seconds and never blocks clicks afterwards; the header wordmark and white backdrop appear only after scrolling past the hero and reverse at the top; the marquee loops seamlessly with no visible jump; hovering each project on desktop grows the masked image and reveals the foreground layer, while mobile shows neither; only the five palette hex values appear anywhere; every image is a labelled placeholder; all contact links use `.example`; keyboard focus is visible on every link and overlay control; Escape closes overlays; reduced-motion gives a static, complete page; and at 390px wide nothing overlaps, crops text, or scrolls horizontally.
