---
title: Noctiluca — Light Objects in Stone, Ceramic and Metal
sourceUrl: https://latentelight.com
siteType: Shopping & Retail
author: agot
tags: lighting shop, stone lamps, day night toggle, horizontal catalogue, editorial commerce
---

# Noctiluca — Light Objects in Stone, Ceramic and Metal

## Role

You are a senior front-end engineer and art director building a single-page marketing and catalogue site for Noctiluca, a fictional studio that makes sculptural light objects: stone, ceramic and metal bodies with the light hidden inside, an object by day and a room by evening. Build the complete page as one self-contained HTML file with embedded CSS and JavaScript, or as a small component project if the host environment prefers it, but keep every behaviour described below identical either way. Use no real company names, no real people, no real place names and no copied copy. Every product name, maker, client, price and sentence in your build must be invented for Noctiluca. All photography and film are labelled placeholder boxes drawn with CSS gradients, inline SVG and captions, never photographs of people and never hot-linked media.

## Goal

Recreate the structure, rhythm and motion character of a dark, cinematic, editorial commerce site for handmade lamps. The page opens on a full-viewport room scene that can be shown at two times of day, early afternoon and late evening, with the same lamp unlit in daylight and glowing after dark. A slim fixed header floats over the scene and changes its ink colour as the background behind it changes. Below the hero, a horizontal catalogue strip lets the visitor travel sideways through the pieces, then a three-column collection grid presents nine pieces with material, kind and price. Further sections explain the material thinking, show three installed rooms as a slider with counter, thumbnails and arrows, play a workshop film placeholder, introduce the makers, and close with a large footer carrying a one-letter newsletter form. A cart drawer and a full-screen menu exist as overlays. The mood is quiet and expensive: near-black warm browns, cream ink, sand fills, amber accents, a light italic serif for display lines, a neutral grotesque for interface text, and motion that develops slowly like a photograph rather than snapping like an app.

## Rules

- Fictional brand only: the studio is Noctiluca, its nine pieces have invented names such as Bruma, Calha, Duna, Fenda and its makers and clients have invented names. Never mention any real lighting brand, designer, city or client from the reference.
- Amounts are written in words or as bare numbers with a unit word, for example "seven thousand two hundred units" or "ships in eight weeks". Never use a currency symbol or a currency code anywhere.
- Contact addresses use a reserved example domain and never end a sentence, for example write to studio@noctiluca.example for the full price list, with more words after the address.
- Film exists on the reference as muted looping room and workshop clips, including a scroll-scrubbed living-room sequence. In your build every film is a labelled placeholder panel with a play glyph, a duration caption and a gradient that suggests lamplight; do not embed real video files.
- Motion values below are labelled by source. CDP means the animation was recorded from the rendered page in a headless browser capture. CSS means the value was measured in the served stylesheet but the state was not triggered during capture. JS means the value was read from served script bundles. Where CDP and CSS disagree, implement the CDP duration and note the declared easing in a code comment.
- Honesty caveat to preserve in your own notes, not on the page: this specification was assembled from served HTML, CSS and JavaScript plus a headless CDP capture with scripted scrolling, with no live interactive browser session. Hover, menu, cart, day-night toggle and product states that were not triggered during capture are specified from measured CSS and JS values only. The capture recorded eighty-one animation events, all genuine interface motion: rolling header letters, header veil and colour transitions, and the installed-rooms slider chrome fading in.
- Respect reduced motion everywhere: the reference stylesheet carries dozens of reduced-motion blocks that remove transitions and animations, and your build must do the same through a media query.
- Keep the layout usable at a three-hundred-ninety-pixel-wide phone viewport with no horizontal overflow; the capture measured no overflow at that width and a very long page, roughly ten thousand seven hundred sixty-eight pixels tall on mobile.
- A landscape phone shows a polite rotate prompt in the reference; reproduce it as a full-screen overlay asking the visitor to turn the phone upright, removed in portrait.

## Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet and expressed as hex with a leading hash:

- Night background: #0c0707, the deepest page tone and the browser theme colour.
- Umber: #1b1009, the main dark surface, plate fill at ninety-four percent opacity, and the ink colour on light surfaces.
- Stage: #1b1510 for raised dark panels; charcoal #302c28 for secondary dark fills; menu glow #201211 behind the open menu.
- Cream: #feeac6, the primary ink on dark surfaces, used at full strength for headlines, at about eighty-five percent for soft primary text, sixty-two percent for secondary text and fifty percent for placeholders.
- Sand: #f6dbb5, the light fill for buttons and light sections, with umber text on top of it.
- Amber: #d39459 for focus rings, error text and small warm accents; clay #8b6342 for focus on light surfaces and muted rules.
- Day air: #dcd7ce, the pale daylight tone behind the afternoon version of the hero scene.
- Hairlines: cream at twelve percent opacity on dark, umber at fifteen percent on light; field borders at forty percent; pressed fills at ten to twelve percent.
- Scrim: #0f0802 at about ninety-two percent opacity behind drawers and the menu.

Type system:

- Display: a light italic serif in the manner of a modern editorial serif, with a classical serif fallback stack, for hero lines, section headlines and pull quotes. Sizes are fluid, driven by a viewport unit variable: the largest display lines sit near eighty-six units, section headlines near fifty-six, card headlines near forty-two and thirty-six, all with tight line height near one point zero five and slight negative tracking.
- Body and interface: a neutral grotesque with system sans fallbacks. Interface text is twelve to fourteen pixels with a floor of ten to twelve pixels on small screens, medium weight for labels, tabular numerals for prices, counters and times.
- Script accent: a fine cursive face used once or twice for a handwritten aside, never for information the visitor must read to proceed.
- Labels: eleven-to-twelve-pixel uppercase or small-caps style labels with wide letter spacing for eyebrows, material lines and time-of-day markers such as the afternoon and evening stamps.

Spacing and shape: the layout is built on a fluid unit so margins, gutters and type scale together with viewport width. Side gutters are generous, roughly thirty-two units on desktop and sixteen on phones. Cards and photo plates use large soft corner radii, buttons are pills or near-pills about forty-eight pixels tall, and circular controls such as the slider explore button reach about two hundred ten pixels across on desktop and one hundred eighty on smaller screens. Section vertical padding is very generous; the page is long and slow by design.

## §2 Header and menu

A fixed header spans the top of the viewport above every section. On the left, a two-part wordmark: the studio name in the grotesque with a small mark. In the centre or right, a row of text links labelled Collection, Stories, Workshop and About, then a cart button showing the item count in tabular numerals and a menu button. Header links use a rolling-letter hover treatment: each letter is duplicated and rolls upward inside a clipped line box, staggered per letter, with a text-shadow glow that the capture recorded at one hundred milliseconds per letter after a one-hundred-fifty-millisecond delay. The header ink colour transitions over two hundred milliseconds with the standard easing whenever the section behind it flips between dark and light, and three custom veil properties transition over four hundred eighty milliseconds to redraw a soft gradient veil behind the header so text stays legible over photography. Opening the menu covers the viewport with the menu-glow background, large display-serif links, a close cross drawn from two lines that draw themselves in sequence, and small print at the bottom. Menu links roll on hover exactly like header links. The cart button opens the cart drawer described later; its count badge updates without a page reload.

## §3 Hero scene with two times of day

The first viewport is a full-bleed room scene placeholder: a living room at dusk, an armchair, a curtain edge and one floor lamp glowing beside the chair, drawn as layered gradients with a caption chip naming the scene. Over it, a display-serif headline in cream, invented copy along the lines of "An object by day. A room by evening.", set large at the lower left with a short supporting line about stone, ceramic and metal bodies with the light inside. A time-of-day control offers two states stamped with clock times, early afternoon and late evening. Switching cross-fades the scene between the pale day-air version, lamp unlit and passing for sculpture, and the night version, lamp lit and the room closed in around it. The cross-fade develops over about six hundred to nine hundred milliseconds with the develop easing, and the headline ink swaps over three hundred twenty to four hundred eighty milliseconds. A scroll hint sits at the bottom edge. In the reference the living-room sequence is a scroll-scrubbed film of one hundred fifty-eight frames at twenty-four frames per second; in your build, scrub a gradient and a glow radius with scroll progress over the first viewport height instead, and label the panel as a film placeholder. The hero must never autoplay sound and must pause its scrub under reduced motion, showing the evening state statically.

## §4 Horizontal catalogue

Directly after the hero, a horizontal catalogue strip: the visitor scrolls vertically and the strip travels sideways, or drags it directly on touch devices. Each panel is one piece, shown large on its plate background with name, kind, material and price beneath, alternating dark and light plates so the strip breathes. Nine pieces in total: floor, table, wall and pendant kinds. Invented examples: a floor piece in smoked oak and pale stone at seven thousand two hundred units, a mineral-composite column at six thousand eight hundred, a travertine pendant at four thousand two hundred, a bronze table piece at two thousand four hundred, a ceramic pendant at five thousand four hundred and a brass-and-stone pendant at six thousand two hundred, with three more of your invention to complete the nine. Panels reveal with a slow opacity develop as they enter, images scale almost imperceptibly, and a progress rule under the strip fills with travel. Smooth scrolling is eased with a lerp-based scroller in the reference; reproduce it with a free smooth-scroll library or native scrolling with scroll-snap, and disable the sideways travel entirely under reduced motion, stacking the panels vertically.

## §5 Collection grid

A section headline in display serif, invented copy along the lines of "Nine pieces, made to order. Floor, table, wall or ceiling: pick the one that fits the place you found.", followed by a three-column grid of piece cards with sixteen-pixel gaps, collapsing to one column on phones. Each card is a photo placeholder plate with the piece name, kind and material line, price in tabular numerals, and a small tag on the newest piece. Hovering a card cross-fades the plate from the afternoon state to the evening state over about six hundred milliseconds, so every piece is shown at both times of day in the grid and on its own page. A filter row above the grid offers All, Floor, Table, Wall and Pendant; filtering animates cards out with a short fade and the survivors into place. Under the grid, three short promises in columns: cut, cast and finished by hand, most pieces leave in eight weeks; every piece sits on a magnetic base with power hidden inside, so no electrician is needed to move it; crated, insured and unpacked where it will stand.

## §6 Product detail pattern

Each piece has a detail view, presented in your build as a full-screen overlay or a dedicated section pattern. Layout: a large scene plate on one side with afternoon and evening toggle, and on the other side the name in display serif, a one-line room suggestion such as "a living room of about thirty square metres", material and dimensions table, price, lead time in weeks, and an order button that adds the piece to the cart. Below, three hotspot points on the plate open short notes about the sculpted body, the textured light panels and the low circular base; hotspot markers pulse gently with a two-step pulse animation, the second marker delayed so the pulses alternate. A short essay block describes following the curve around the back of the piece. Downloads row offers a specification sheet and a three-dimensional model request, both as labelled placeholder links. Related pieces appear as a row of three cards reusing the grid card.

## §7 Material rooms

A section about where the light lives: marked stone blocks, slab thicknesses in millimetres, ceramic fired to match, and a shelf of samples by the saw. Present it as a wide strip of material plates, each labelled with material name and thickness, that the visitor can drag or scroll sideways, with room suggestions under each piece kind: a corridor or bedside for the wall piece, a desk or reading chair for the table piece, a table for six under the pendant. Plates develop in with staggered opacity as the section enters. Copy is invented but keeps the measured, workshop voice: thinner slabs crack on the blade, thicker ones stay dark whatever is behind them.

## §8 Installed rooms slider

Three installed rooms, each with a client story: a house among pine trees, a small hotel in a merchant house, a twelve-seat restaurant with one long oak table. The slider shows one large photo placeholder, a counter in tabular numerals, a row of thumbnails, previous and next arrows, and a large circular explore button that rolls its label on hover. The capture recorded this chrome fading in on scroll: thumbnails over six hundred milliseconds with the develop easing and no delay, counter, arrows and explore circle over six hundred milliseconds after a one-hundred-twenty-millisecond delay, and the photo itself cross-fading over three hundred milliseconds. Each story pairs two or three sentences of invented narrative with a pull quote and an invented attribution, for example a fictional architect saying the corner finally stopped asking for a painting. Changing slides cross-fades the photo, slides the caption up a few pixels, and updates the counter; auto-advance is off, the visitor drives.

## §9 Workshop film and makers

A full-width film placeholder for the workshop: a bench, hands finishing a lamp, duration caption of about ten seconds, muted loop behaviour described but rendered as a still gradient with a play glyph in your build. Beside or below it, the founding story in display serif and body text: a single piece of stone tested at the end of a working day, the surface changing when the light came on, and the decision to stay. Then a makers row: four invented people with roles such as co-founder who runs the workshop, co-founder who builds the light, stone lead since a stated year, and clay and kiln lead. Portraits are initial medallions, never photographs. A rotating makers mark, a small circular badge, spins slowly and continuously beside the section headline; it stops under reduced motion.

## §10 Cart drawer and checkout note

The cart is a right-hand drawer over the scrim. Empty state: one quiet line saying nothing is in the order yet, and a button back to the collection. Filled state: rows with thumbnail plate, name, kind, quantity stepper, line price in words or bare numerals, and a remove control; rows enter with a rise-and-fade, and removal collapses the row height before it leaves. A values block at the bottom shows subtotal, delivery note and lead time, with the numbers rolling vertically when they change, like a mechanical counter. The checkout button leads to a simple form asking only for an email address and a consent tick box, with validation messages for an incomplete address and an unticked box, and a confirmation line after sending. State clearly in small print that this is a concept catalogue and nothing is for sale; the form sends one note and places no order. The drawer slides in over about eight hundred milliseconds with the develop easing and closes faster, about four hundred milliseconds, matching the measured open and close durations.

## §11 Footer and the one letter

The footer is a tall dark block. At the top, a newsletter invitation framed as one letter, not a mailing list: a short line promising a single note from the founder, an email field, a consent tick box, and a send button whose arrow glyph slides on hover. After sending, the form swaps to a thank-you line with a gentle rise; the idle and sent states are stacked in the same grid cell and cross-fade. Below, columns of links: Collection, Stories, Workshop, About, plus Privacy, Cookies, Terms and a withdrawal form link, social glyphs drawn as inline SVG, and a contact line using an example-domain address mid-sentence. A giant wordmark spans the footer width at the very bottom, cropped by the viewport edge, in cream at low opacity. Small print notes the concept nature of the catalogue and that prices, sizes and delivery times are part of the story.

## §8A Motion Table

Every row lists trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, reduced-motion fallback, and the source label. Durations are milliseconds unless a row says otherwise.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load and section change | Header veil custom properties | previous veil → new veil | 480 / 0 / none | cubic-bezier(.4, 0, .2, 1) | Fixed header, reacts to section behind it | CSS custom properties; free alternative is a plain background fade | Instant swap | CDP |
| 2 | Section change behind header | Header ink colour | cream → umber or reverse | 200 / 0 / none, one interrupted run measured at 197 | cubic-bezier(.4, 0, .2, 1) | Fixed header | CSS transition; no library needed | Instant swap | CDP |
| 3 | Hover on header or menu link | Rolling letters, text-shadow glow | resting shadow → warm glow, letters roll one line up | 100 / 150 / per-letter stagger in the roll | ease for the glow; cubic-bezier(.625, .05, 0, 1) declared for the roll | None | CSS transitions; free alternative is a simple colour change | No roll, colour change only | CDP for glow, CSS for roll |
| 4 | Roll link hover, declared | Letter translate | 0 → minus one line height | 500 in, 300 out / stagger steps of about 12 per letter index | cubic-bezier(.625, .05, 0, 1) | None | CSS; free alternative as row 3 | Removed | CSS |
| 5 | Scroll into installed rooms | Slider thumbnails opacity | 0 → 1 | 600 / 0 / none | cubic-bezier(.22, .61, .36, 1) | IntersectionObserver reveal, once | CSS plus observer; free alternative is a scroll listener | Visible immediately | CDP |
| 6 | Scroll into installed rooms | Slider counter, arrows, explore circle opacity | 0 → 1 | 600 / 120 / none | cubic-bezier(.22, .61, .36, 1) | IntersectionObserver reveal, once | CSS plus observer | Visible immediately | CDP |
| 7 | Slide change | Slider photo opacity | 0 → 1 cross-fade | 300 / 0 / none | ease | None, visitor driven | CSS transition | Instant swap | CDP |
| 8 | Hover on sand button | Button fill scale from left | scaleX 0 → 1, origin left | 300 / 0 / none | cubic-bezier(0, 0, .2, 1) | None | CSS transform; free alternative is background colour swap | Instant fill | CDP |
| 9 | Time-of-day toggle | Hero scene cross-fade and headline ink swap | afternoon plate → evening plate | 600 to 900 develop / ink swap 320 to 480 | cubic-bezier(.22, .61, .36, 1); ink cubic-bezier(.4, 0, .2, 1) | None; scroll scrub of glow over first viewport | CSS opacity; free alternative is a single static evening scene | Static evening scene, no scrub | CSS |
| 10 | Scroll through catalogue | Horizontal strip travel and progress rule | start → end of strip | Scroll-linked, lerp smoothing | Lerp about 0.1 per frame in the reference scroller | Vertical scroll drives horizontal travel, pinned section | Lenis-style smooth scroll; free alternative is native overflow-x with scroll-snap | Vertical stack, no pinning | JS |
| 11 | Card hover | Collection card plate cross-fade | afternoon → evening | 600 / 0 / none | cubic-bezier(.22, .61, .36, 1) | None | CSS opacity | Instant swap | CSS |
| 12 | Menu open and close | Full-screen menu opacity and link rise | hidden → shown | 800 open, 400 close / links staggered about 60 each | cubic-bezier(.22, .61, .36, 1) | Locks page scroll while open | CSS transitions; free alternative is a simple disclosure panel | Instant show and hide | CSS |
| 13 | Cart open and close | Drawer translate and scrim opacity | off-canvas right → docked | 800 open, 400 close / none | cubic-bezier(.22, .61, .36, 1) | Locks page scroll while open | CSS transitions | Instant show and hide | CSS |
| 14 | Add to cart | Cart row rise and fade; values counter roll | below and transparent → resting; digits roll one line | 350 rise / counter 500 | cubic-bezier(.23, 1, .32, 1) | None | CSS keyframes; free alternative is instant row insertion | Instant insertion | CSS |
| 15 | Product plate idle | Hotspot marker pulse | ring scale 1 → 1.6, opacity 0.6 → 0 | 2000 loop / second marker delayed half cycle | ease-out | None | CSS keyframes | Static markers | CSS |
| 16 | Makers section idle | Rotating makers mark | rotate 0 → 360 degrees | 14000 linear loop | linear | None | CSS keyframes | Static badge | CSS |
| 17 | Section entrance, general | Headlines and plates opacity and translate | 24 pixels below, opacity 0 → resting | 900 to 1600 / stagger 120 to 160 between siblings | cubic-bezier(.22, .61, .36, 1) and cubic-bezier(.25, 1, .5, 1) | IntersectionObserver, once, threshold about 0.2 | Motion-style JS animation; free alternative is CSS transitions with an observer | Visible immediately | JS |
| 18 | Newsletter submit | Form state swap, idle to sent | idle opacity 1 → sent opacity 1, rise 8 pixels | 400 / 0 / none | cubic-bezier(.22, .61, .36, 1) | None | CSS grid stacking plus opacity | Instant swap | CSS |
| 19 | Small interface feedback | Buttons, chevrons, field borders | resting → hover or focus state | 120 to 200 / some delayed 100 | cubic-bezier(.23, 1, .32, 1) and cubic-bezier(.4, 0, .2, 1) | None | CSS transitions | Instant state change | CSS |
| 20 | Page transition between views | Veil panels inset and radius morph | full veil → revealed | 600 / 0 / none | cubic-bezier(.22, .61, .36, 1) | None | CSS transitions on inset and border-radius; free alternative is a plain fade | Plain fade or instant | CSS |

Library note: the reference bundles a React-style component runtime, a motion library for entrance choreography, an animation engine with scroll triggers, and a lerp smooth scroller. Your build may use any free equivalents, for example plain CSS transitions plus IntersectionObserver for rows 5, 6 and 17, and native scroll-snap for row 10, provided the measured durations and easings above are preserved.

## Responsive

Breakpoints measured in the stylesheet cluster around forty rem and sixty-four to sixty-five rem, with portrait-orientation variants, plus hover-capable and coarse-pointer media queries. Below sixty-five rem in portrait, the collection grid drops to fewer columns, the slider photo widens to about seven hundred four units and its arrows move to the left, and the explore circle shrinks to about one hundred eighty. Below forty rem, the grid is one column, gutters shrink to sixteen, the slider photo is about three hundred fifty-eight wide, header links collapse behind the menu button, and display type steps down through the fluid unit rather than jumping. Hover treatments, including the rolling letters and card evening cross-fade, apply only where hover and a fine pointer exist; on touch, tapping a card toggles its evening state. The capture at three hundred ninety by eight hundred forty-four measured no horizontal overflow and a page about ten thousand seven hundred sixty-eight pixels tall. A landscape phone shows the rotate-upright overlay instead of the page.

## What does not exist

- No real photography, film files, or portraits of people; every visual is a labelled placeholder.
- No payment step, card fields, or real ordering; the checkout form asks for an email address only and states that nothing is for sale.
- No cookie banner, analytics, tracking scripts or third-party embeds; storage is limited to keeping the cart while the tab is open.
- No search, account, wishlist, reviews, ratings, discount codes or sale pricing.
- No currency symbols or codes anywhere; amounts are words or bare numerals with a unit word.
- No auto-advancing carousel, no sound, no autoplay with audio, and no pop-up newsletter modal.
- No light theme toggle for the page itself; the only day and night switch is the time-of-day state of the lamp scenes.

## Build

Build one self-contained page with semantic landmarks: header, main with hero, catalogue, collection, material, slider, workshop and makers sections, footer, plus menu and cart overlays with focus trapping and escape-to-close. Define the palette and easing tokens as CSS custom properties exactly as measured: night, umber, cream, sand, amber and clay colours; develop, roll, out-strong, out-quint, standard and accelerate easings; roll-in five hundred, roll-out three hundred, develop six hundred, open eight hundred, close four hundred and follow two hundred millisecond durations. Implement reveals with IntersectionObserver, the horizontal catalogue with a pinned section and transform driven by scroll progress, the slider with buttons and thumbnails, and the cart as in-memory state with a rolling values counter. Every placeholder plate carries a visible caption naming what the photograph or film would show. Keep all copy invented, all names fictional, and the concept disclaimer in the footer and checkout.

## Verify

Check the finished page against this list. Header ink and veil transition over two hundred and four hundred eighty milliseconds when scrolling between dark and light sections. Rolling letters glow after a one-hundred-fifty-millisecond delay on hover. The installed-rooms chrome fades in at six hundred milliseconds, thumbnails first and counter, arrows and explore circle after one hundred twenty milliseconds. The time-of-day toggle cross-fades hero and cards between afternoon and evening states. The catalogue travels sideways under vertical scroll and stacks vertically under reduced motion. The cart drawer opens in about eight hundred milliseconds, closes in about four hundred, and its values roll when quantities change. At three hundred ninety pixels wide there is no horizontal overflow, the grid is one column, and a landscape phone shows the rotate prompt. With reduced motion enabled, no transition or animation runs and every section is visible immediately. Search the file for currency symbols, real brand or place names, and non-example email domains; there must be none.
