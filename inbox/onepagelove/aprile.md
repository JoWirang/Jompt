---
title: Velaire — The Suspended Petal Seat
sourceUrl: https://www.thatsaprile.com/
siteType: Architecture & Interior
author: tole
tags: hanging chair, limited edition, scroll story, parallax, product
---

# Velaire — The Suspended Petal Seat

## Role

You are a front-end developer and creative technologist building a single-page, scroll-driven product story for a fictional limited-edition hanging seat. The page is a slow, poetic sales piece, not a shop grid: a calendar-style preloader counts down through the days of a spring month, a large suspended seat floats in a pale void with drifting petal shapes, three dated chapter interludes play muted looping film inside a petal-shaped mask, three product chapters alternate image and text with small expandable specification accordions, a draggable circular gallery lets the visitor throw the seat around a ring, a dark designer-quote section interrupts the cream, and the page closes with a finish switcher with prices, an enquiry form, and a quiet footer with press and technical-sheet requests. Every photograph, film, signature, and logo is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of lightness held still: warm cream and white surfaces, one gold accent used sparingly for eyebrows and the primary button, large quiet serif-flavoured chapter lines, small tracked-out uppercase labels, and a product that never quite touches the ground. The visitor should feel they are turning the pages of a short illustrated story — date, memory, product fact, date, memory, product fact — before being asked, very gently, to enquire. Success means the scroll feels continuous and unhurried, the petal motif recurs in the mask, the parallax layers, and the gallery, the accordions and finish switcher respond with soft overshoot rather than snapping, and nothing on the page looks like a conventional e-commerce template. There is no cart, no checkout, no navigation bar, and no menu: the story itself is the interface, and the only exits are the enquiry form and the footer requests.

## Rules

- Fictional content only. The product is "Velaire", made by the fictional workshop "Studio Brumale" and designed by the fictional designer "Elio Marchetti" of the fictional town of "Valserena". Invent every person, place, finish name, price, dimension, and line of copy. Do not use any real brand, real product, real person, real studio, or real place name anywhere in the interface, the code comments, or the placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — suspended petal seat in pale lacquer, three-quarter view]`, `[VIDEO PLACEHOLDER — open spring fields under moving cloud, muted loop]`, `[IMAGE PLACEHOLDER — dark walnut seat detail, steel ring clip]`, `[SIGNATURE PLACEHOLDER — designer signature stroke]`. Placeholder boxes may carry a subtle animated gradient or slow drift so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown in the interface must be fictional and use a `.example` address, for example `hello@velaire.example`, `press@velaire.example`, and `https://journal.velaire.example/`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice modal, newsletter pop-up, chat widget, or tracking prompt of any kind, even as a visual imitation. The journal subscribe field in §9 is an inline form field only.
- No proprietary font names. Describe and implement type by character only (see §1) using a system sans-serif for UI text and an openly licensed high-contrast serif equivalent for chapter lines and the preloader numerals.
- Colour is restricted to the measured palette in §1. Do not invent accent colours or extra greys as hex values; intermediate tones come from opacity over the cream, white, or dark surfaces.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- Films are muted, looping, inline, and silent; nothing autoplays audibly, and a still fallback placeholder replaces a film that cannot play.
- The whole experience must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents, and the draggable gallery needs button and keyboard equivalents.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity over these:

| Role | Hex | Usage |
|---|---|---|
| Cream | `#FBF9F6` | Main story background, button text on gold, active accordion fill, form surface in the dark finish state |
| Ink | `#1A1918` | Preloader panels' near-black family, button hover fill, form text, dark input fill in the dark finish state |
| Gold | `#BB9704` | Date eyebrows, primary button fill, link underline accent |
| Pale taupe | `#E5DEDC` | Placeholder text in form fields, hairline details |
| Warm grey-brown | `#4E4746` | Secondary text on dark surfaces, muted labels |
| Charcoal | `#333131` | Headline text, active accordion label |
| Gallery black | `#090808` | Designer-quote section background |

White sections sit between the cream chapters without a separate palette entry; treat white as the plain paper surface and cream as the story surface, alternating as described in §5. Muted body text is a warm mid-grey derived from the charcoal at reduced opacity rather than a new hex. The dark finish state (§8) re-skins the closing sections toward the ink and warm grey-brown end of the palette with cream text; it is a finish preview, not a visitor theme toggle.

Type character, two voices:

- A clean humanist sans-serif for everything functional: headlines, body, labels, buttons, form fields. Headlines are medium weight, 31px/33px with −0.5px letter-spacing on small screens, rising to 44px/46px at the first breakpoint (see Responsive). Body text is 18px/21px, letter-spacing 0, in muted warm grey, nudged 8px from the left edge of its column. Form fields are 16px medium. The primary button label is 18px/20px.
- A high-contrast display serif for the poetic lines only: the three chapter memory lines (§4) and the preloader numerals (§2). Chapter lines are centred, 31px/38px with −0.1px letter-spacing on small screens, rising to 53px/67px with −0.36px letter-spacing at the first breakpoint. Preloader numerals are 56px/64px with old-style figures, centred in their window.
- Gold date eyebrows are bold sans, uppercase, centred: 12px with 2.29px letter-spacing and 27px line-height on small screens; 14px with 2.67px letter-spacing and 14px line-height, with a 26px bottom margin, at the first breakpoint.
- Accordion labels (§5) are bold sans, uppercase, 11px with 2.1px letter-spacing and 14px line-height, in a pale warm grey that deepens to charcoal on hover and when active.
- Price text (§8) is medium sans, 14px/19px, 0.4px letter-spacing, tabular numerals, centred, muted, with the currency portion paler still.

Layout constants measured from the reference: story sections are full-viewport height on desktop (100vh, minimum 800px, rising to a 1200px minimum at very wide screens) and auto height on small screens; white product sections carry 20px side padding on small screens and none on desktop; content columns follow a 12-column grid with the text column typically spanning 5 of 12 columns on desktop and the full width on mobile, and chapter interludes spanning 10 of 12. Corner radius is small and consistent: 4px on buttons and form fields, 3px on accordion labels, 50% only where a shape is genuinely circular (gallery dots, the petal-mask fallback). There are no drop shadows in the chrome; depth comes from parallax layers and the petal mask.

## §2 Preloader — the calendar countdown

On load, before anything else, the visitor sees a calendar page. A fixed full-viewport layer holds a centred card 260px wide and 220px tall, vertically centred, on a cream backing. Near the top of the card sits a small wordmark placeholder about 60px wide; below it, a numeral window 97px wide and 68px tall with hidden overflow shows one large serif numeral at a time. Behind the card, four near-black panels (top, bottom, left, right) frame a clear aperture around the card: the top and bottom panels are each `calc(50vh - 100px)` tall, the left and right panels each `calc(50vw - 100px)` wide, so the card appears to sit in a dark room seen through a rectangular opening.

The numerals count down the days of a spring month: 30, 29, 28 … down to 1, stacked in a column inside the window. Two measured behaviours run together. A slow ambient drift translates the numeral column upward over 40000ms (script-measured), so the count is always gently moving even while assets load. When loading completes — and never before roughly five seconds have passed, so the calendar is actually seen — the column is stopped and re-run as a finishing sweep to −96.5% over 2000ms with the easing `cubic-bezier(0, 0, 0.18, 0.99)` (script-measured), landing near the final numeral. A separate cream overlay fades out over 4000ms after a 2000ms delay with ease-in-out (measured CSS keyframes, opacity to 0, forwards).

The exit is theatrical: after a 1000ms delay the whole preloader scales up enormously (scale proportional to viewport height, measured as height × 6 / 100) while translating down by 1.4 × viewport height, over a duration of viewport height / 600 seconds, with a strong ease-in-out character (script-measured), so the dark aperture appears to swallow the screen and reveal the hero behind it. Simultaneously the hero seat scales from 0.90 to 1 and fades in over 4000ms after a 500ms delay with an ease-out-quart character, and the hero wordmark arrives from scale 0.80, opacity 0, x −50px, rotation 5deg to rest over 2800ms after an 800ms delay with a back ease-out character (both script-measured). The preloader is then removed from the document entirely. Do not add a percentage, a progress bar, or a "loading" label; the calendar is the only progress metaphor. If assets are already cached, keep the minimum dwell so the countdown still reads; if loading stalls, the slow 40000ms drift continues and the page must still become usable — never trap the visitor behind the calendar.

## §3 Hero — the suspended seat

The hero is a full-viewport pale stage. Centred near the top, in a column spanning 6 of 12 grid columns, sits the wordmark placeholder. Below and behind it, the seat itself fills the stage as a large contained placeholder, `[IMAGE PLACEHOLDER — suspended petal seat, dark walnut, hanging from four slim rods]`, anchored top-left, with a second layered placeholder for the seat's leg or lower structure above it so the two layers can move at slightly different rates. Four petal shapes float over the stage as parallax layers with measured depths 0.10, 0.30, 0.60, and 0.90 — the shallowest barely moves, the deepest travels most — each a soft petal silhouette placeholder drifting with pointer movement on fine-pointer devices and with scroll on touch devices. The exact pointer-to-translation mapping was not recorded; keep the deepest layer's travel modest (tens of pixels, not hundreds) and mark the mapping as an estimate in code.

There is no headline, no sub-headline, no call to action, and no scroll hint in the hero: wordmark, seat, petals, and silence. The hero section is followed directly by the first chapter interlude (§4), whose cream background begins below the fold; on desktop the interlude block carries a large top margin so the seat has room to breathe before the story starts. The seat placeholder should sway almost imperceptibly — a slow sine ease-in-out rotation and vertical drift in the spirit of the measured petal loops (§8A) — but the exact hero sway values were not recorded, so keep it below the threshold of conscious notice and mark it as an estimate.

## §4 Chapter interludes — dated memories in a petal mask

Three times in the page, the story pauses for a dated memory. Each interlude is a full-height cream section, content vertically centred in a 10-of-12 column, containing exactly three elements: a gold date eyebrow, a centred serif memory line of two or three short lines with the final phrase in full ink while the rest sits in muted grey, and a looping muted film masked inside a large petal shape behind or around the text. The three fictional chapters are:

1. Eyebrow "VELAIRE THE 9TH", memory: "A morning of years past, the open meadow. / The light, calling us. / **Everything was possible.**" Film placeholder: `[VIDEO PLACEHOLDER — open spring meadow under slow cloud, muted loop]`.
2. Eyebrow "VELAIRE THE 17TH", memory: "Small hands running through the herb hedge. / Its scent, a hint of slow Sundays. / **Simple, like the best things.**" Film placeholder: `[VIDEO PLACEHOLDER — hands brushing a green hedge in sunlight, muted loop]`.
3. Eyebrow "VELAIRE THE 25TH", memory: "Clouds crossing a spotless sky. / Our aimless gaze, lost in its size. / **We had no use for clocks.**" Film placeholder: `[VIDEO PLACEHOLDER — clouds crossing a clear sky, muted loop]`.

The film sits inside a petal-shaped clip — a rounded leaf silhouette, pointed at one end — with a still fallback placeholder of the same scene shown if the film cannot play. A small circular element about 200px across, associated with the petal, participates in the scroll choreography, and one extra parallax petal with depth 0.80 and a 100deg rotation range floats in each interlude. As the visitor scrolls into an interlude, the eyebrow and memory line reveal with the measured headline pattern (§8A): elements rise from below with a strong ease-out over 1200ms (script-measured for the split headline characters), the memory line's characters staggering in. The precise mask-scale choreography as the interlude scrolls through the viewport was not fully recorded; implement a restrained version — the petal mask grows from a small leaf to its full size as the section centres, then holds — and mark the scroll mapping as an estimate in code. On touch devices the film may be replaced by its still fallback with the same mask; the text choreography is unchanged.

## §5 Product chapters and specification accordions

Between the interludes sit three white product chapters, each a full-height section with a large seat placeholder occupying one side (right, then left, then right) inside a container clipped by a soft organic curve — the image edge bulges like a petal rather than ending in a straight line — and a text column of 5 of 12 grid columns on the other side, vertically centred. Each chapter has a medium sans headline (31px small, 44px at the first breakpoint), one short paragraph of muted body text in which the product name is picked out, and one specification accordion. The three fictional chapters are:

1. Headline "Inspired by spring mornings". Paragraph: "Velaire is a feeling suspended in time. A quiet, innocent sense of lightness — the essence of a luminous month, kept indoors." Accordion label "SIZE", rows: "Seat width: 61 cm / 24 in", "Seat height: 9 cm / 4 in", "Seat depth: 35 cm / 14 in". Image placeholder: `[IMAGE PLACEHOLDER — pale lacquer seat in a bright room, side view]`.
2. Headline "Simple, made by hand". Paragraph: "Velaire is simple, like the best things in life. A floating seat shaped after spring petals, swinging gently, designed and handcrafted in our Valserena workshop." Accordion label "MATERIALS", rows: "The seat is made in two finishes: matte lacquered high-density timber, or solid dark walnut." and "All hardware is marine-grade stainless steel, resistant to harsh conditions." Image placeholder: `[IMAGE PLACEHOLDER — dark walnut seat detail with steel ring clip]`.
3. Headline "A daydream in limited edition". Paragraph: "Velaire carries the light of a special moment wherever it is placed. As few elements as possible, apparently weightless — it feels like flying, seated." Accordion label "INSTALLATION AND LOAD", rows: "Velaire hangs from the ceiling on four 3 mm stainless rods, adjustable in length on request." and "Each rod sustains up to 340 kg, for a total maximum load of 1,360 kg." Image placeholder: `[IMAGE PLACEHOLDER — seat suspended in a tall pale interior]`.

The accordion is a single pill-like label button, 11px uppercase bold with 2.1px tracking, padding 15px top, 12px bottom, 22px left, 40px right, 3px radius, with a small 8px cross icon at its right edge, 20px from the edge, vertically centred. At rest the cross is rotated 315deg; when the accordion opens it rotates to 0deg over 600ms with `cubic-bezier(0.49, -0.01, 0.59, 1.02)` (measured CSS), the label deepens to charcoal on a cream fill over 300ms ease, the chapter image shifts slightly (the measured behaviour toggles a "move" state on the image; the exact offset was not recorded, so use a small translate and mark it as an estimate), and the specification rows reveal character by character: each word rises from yPercent 100 and opacity 0 to rest, staggering at 10ms per word with an ease-out-quadratic character (script-measured; the per-word duration itself was not recorded). Closing reverses the cross rotation and fades the words out with the same 10ms stagger. Only one accordion needs to exist per chapter; opening one does not need to close the others, but the cross, label colour, and image state must always agree with the open or closed state. The button is a real button with an expanded state announced to assistive technology, and the rows are a real list.

## §6 Gallery — the draggable ring

After the third product chapter, a cream section holds the gallery: a gold eyebrow reading "GALLERY" and a large draggable carousel of six cells arranged as a ring. Each cell is wide — on desktop one cell spans roughly the viewport width divided by 1.7, on mobile the full viewport width — and contains a petal shape behind a seat placeholder, `[IMAGE PLACEHOLDER — seat in pale lacquer, front view]` alternating with `[IMAGE PLACEHOLDER — seat in dark walnut, three-quarter view]` and detail crops, clipped by a mask so the seat appears to pass behind a curved aperture. The ring is endless: dragging horizontally throws the cells around with inertia, the centred cell rises to full height while its neighbours sink by up to 80px, and each seat placeholder shifts vertically inside its cell (from yPercent −30 toward 0) as it approaches the centre, settling with a snap to the nearest cell when the throw ends. Measured script values: drag edge resistance 0.65, snap to whole cell widths, cell vertical travel 80px, seat yPercent range −30 to 0, and a linear ("none") easing for the ring's own progress mapping. The throw duration and inertia decay were not recorded; tune them so a firm flick advances two or three cells and settles without bounce, and mark the values as estimates.

Below the ring, a row of six small dots indicates the active cell; the active dot is filled, the rest are hollow or muted. Clicking a dot animates the ring to that cell. Keyboard visitors can move with left and right arrow keys when the gallery is focused, and two quiet prev/next buttons must exist for touch and assistive use even if visually minimal. Dragging must not fight vertical page scroll on touch: horizontal drags belong to the ring, vertical drags scroll the page. The gallery section itself reveals on scroll with the same 1200ms ease-out rise as the headlines.

## §7 Designer quote — the dark interruption

The gallery gives way to the page's one dark section: gallery black background, full height, content centred in a 7-of-12 column. A large centred quote in cream, in the serif voice, reads: "I designed Velaire to bring some lightness into everyday life — to give everyone a chance to take flight, even when sitting down." Beneath it, the attribution "Elio Marchetti, designer" in small muted type, and a signature placeholder, `[SIGNATURE PLACEHOLDER — designer signature stroke]`, drawn as if signed by hand. A portrait placeholder, `[IMAGE PLACEHOLDER — designer portrait in the workshop]`, may sit beside or behind the quote; keep it dim so the quote remains the subject. The section's arrival is a hard tonal cut from cream to black — do not fade the background colour gradually across the boundary; the measured design lets the dark section scroll up as a solid block. Text inside reveals with the standard 1200ms ease-out rise. No buttons, no links, and no other content live in this section.

## §8 Limited edition, finish switcher, and price

Returning to cream, the closing sales movement begins with the headline "Own a piece of our story" and a paragraph explaining the edition: "Velaire comes in a limited edition of 28 + 28, like the days of a short spring month. Each seat is engraved with the first words of one chapter of our story, '28 days of Velaire'. Only if you own one will you be able to read the whole story. Curious now?" Two large seat placeholders — one per finish — sit side by side or stacked, each with drifting petal parallax layers behind it: `[IMAGE PLACEHOLDER — Mist finish seat, matte pale lacquer]` and `[IMAGE PLACEHOLDER — Ember finish seat, solid dark walnut]`.

Below, a finish switcher lets the visitor choose between the two finishes, labelled "Mist" and "Ember", presented as a sliding toggle: a track with a knob that translates 24px between states over 300ms ease-in-out (measured CSS for the switch), with the active finish name in full ink and the inactive one muted. Choosing Ember re-skins the closing sections (this section, the form section, and their surfaces) into the dark finish state: backgrounds move to the ink and warm grey-brown end of the palette, text becomes cream, form fields become dark with cream text, and the preview seat placeholder swaps to the Ember image; choosing Mist restores the cream state. The re-skin transitions over 300ms ease-in-out (measured CSS on the section backgrounds). A running-petals layer crosses this section: petal shapes travel horizontally across the viewport on long linear loops with sine ease-in-out bobbing, rotation, and blur (script-measured ranges in §8A), entering from one side and leaving by the other, above the background but below the text.

The price for the chosen finish appears centred under the preview, 14px tabular numerals, muted with a paler currency portion: "Mist — €8,400 (VAT incl.)" and "Ember — €10,200 (VAT incl.)", swapping with a short vertical slide as the finish changes (the price container is 20px tall with hidden overflow; the exact slide duration was not recorded). Under the price, a short line — "Orders are open. Choose your finish and your number, and become one of the 56 Velaire owners in the world." — and the primary call to action, a gold button with cream text, 18px label, padding 17px vertical and 60px horizontal, 4px radius, minimum width 200px, labelled "Order your Velaire", which scrolls to the enquiry form (§9). Its hover state fills with ink over 300ms ease-in-out (measured CSS).

## §9 Enquiry form and journal

The form section is cream (or dark in the Ember state), content in a centred 5-of-12 column. A short heading, "Any questions?", sits above three stacked fields: first name, email, and a message textarea, each a borderless rounded field, 4px radius, 25px padding, 16px medium text, white surface with ink text in the Mist state and ink surface with cream text in the Ember state, placeholder text in pale taupe, centred. Below the fields, a checkbox row offers "Subscribe to the Velaire journal": a 1.15em square checkbox with a 2px pale border and 0.15em radius, whose check mark fades in over 200ms ease-in-out (measured CSS). The submit button is the same gold primary button as §8, labelled "Enquire", but it begins in a quiet state — cream surface, muted label at 60% opacity — and only becomes gold with a full-opacity label once the fields are validly filled; the state change transitions over 300ms ease-in-out (measured CSS). Submitting shows the confirmation line "Thank you, we received your message" in place of or beneath the button, and an invalid email shows a small centred error line, 12px, beneath the field (its colour is a muted red described without a palette hex; use a restrained red and mark it as an estimate). The form never actually sends anything; it is a front-end demonstration with `hello@velaire.example` shown as the contact address for anyone who prefers email. A "Privacy Policy" text link to `https://velaire.example/privacy` sits quietly under the form.

## §10 Footer — press and technical requests

The final section is white, quiet, and two-column. At the top, two logo placeholders face each other across the grid: the product wordmark at the left, `[IMAGE PLACEHOLDER — Velaire wordmark]`, and the workshop mark at the right, `[IMAGE PLACEHOLDER — Studio Brumale mark]`, each in a 5-of-12 column, left- and right-aligned respectively. Below, two request blocks mirror each other. Left: a "Press relations" label, the line "Press kit will be sent to", an email field, and a small "Request" button, with the heading "Request Press Kit →" and a validation message "please check the email address" that appears on an invalid entry. Right, right-aligned: a "Get in touch" label, the line "Document will be sent to", an email field, a "Request" button, and the heading "Request Technical Sheet →" with the same validation behaviour. The request buttons carry a small animated underline or arrow flourish on hover: measured CSS includes a 300ms keyframed flourish in which an element fades to full opacity while translating up by 40% and collapsing its width to 0. The exact flourish geometry was not fully recorded; implement a restrained underline sweep and mark it as an estimate.

The very bottom row is a single quiet line, small muted type: "Dreamt and handcrafted by Studio Brumale in Valserena", a "Privacy Policy" link to `https://velaire.example/privacy`, a "Terms of Use" link to `https://velaire.example/terms`, a social link to `https://social.velaire.example/studio`, and "© 2026". On mobile the two request blocks stack, the logo row stays two-column at half width each, and the bottom row centres. Nothing in the footer is sticky; it is simply where the story ends.

## §8A Motion Table

Measured rows only. "CSS" means measured in the page's own stylesheets, "JS" means a literal measured in the page's own scripts, and "CDP" means observed in rendered capture. Where a value is a range, the script randomises within that range.

| Element / trigger | Property | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|
| Cream overlay on load | opacity to 0, forwards | 4000ms | 2000ms | ease-in-out | CSS keyframes, CDP |
| Preloader numeral column, ambient | translateY 0 to −100% | 40000ms | 0ms | not recorded | JS literal |
| Preloader numeral column, finishing sweep | translateY to −96.5% | 2000ms | 0ms | cubic-bezier(0, 0, 0.18, 0.99) | JS literal |
| Preloader exit | scale to height × 6 / 100, translateY 1.4 × height | height / 600 s | 1000ms | strong ease-in-out character | JS literal |
| Hero seat on reveal | scale 0.90 to 1, opacity 0 to 1 | 4000ms | 500ms | ease-out-quart character | JS literal |
| Hero wordmark on reveal | scale 0.80 to 1, opacity, x −50px to 0, rotation 5deg to 0 | 2800ms | 800ms | back ease-out character | JS literal |
| Split headline characters on scroll | rise from below, opacity | 1200ms | stagger not recorded | strong ease-out character | JS literal |
| Section and block reveals on scroll | rise, opacity | 1000–1200ms | not recorded | ease-out character | JS literal |
| Accordion cross icon | rotation 315deg to 0deg | 600ms | 0ms | cubic-bezier(0.49, -0.01, 0.59, 1.02) | CSS, CDP |
| Accordion label and fill | colour, background | 300ms | 0ms | ease | CSS, CDP |
| Accordion specification words | yPercent 100 to 0, opacity 0 to 1 | not recorded | 10ms stagger per word | ease-out-quadratic character | JS literal |
| General link and button hovers | all properties | 300ms | 0ms | ease | CSS, CDP |
| Section background re-skin (finish switch) | background, colour | 300ms | 0ms | ease-in-out | CSS, CDP |
| Primary button hover and valid state | background, colour, opacity | 300ms | 0ms | ease-in-out | CSS, CDP |
| Finish switch knob | translateX 24px | 300ms | 0ms | ease-in-out | CSS, CDP |
| Journal checkbox check mark | opacity | 200ms | 0ms | ease-in-out | CSS |
| Large soft transitions (image and mask moves) | all properties | 1200ms | 0ms | cubic-bezier(0.82, 0.01, 0.24, 1.01) | CSS |
| Medium soft transitions | all properties | 500ms | 0ms | cubic-bezier(0.65, 0.05, 0.36, 1) | CSS |
| Background-position shifts | background-position | 500ms | 0ms | ease | CDP |
| Footer request flourish | opacity to 1, translateY −40%, width to 0 | 300ms | 0ms | not recorded | CSS keyframes |
| Chapter line slide-in | translateY 1.5em to 0, opacity 0 to 1 | 600ms | 0ms | cubic-bezier(0.5, 0, 0.5, 1) | CSS keyframes |
| Drifting petals, vertical bob | y +50 to +150px, yoyo, infinite | 4000–8000ms | 0ms | sine ease-in-out | JS literal |
| Drifting petals, rotation | rotation 100–360deg, yoyo, infinite | 4000–12000ms | 0ms | sine ease-in-out | JS literal |
| Drifting petals, crossing | x across viewport + 100–500px, linear | not recorded (velocity-based) | 0ms | linear | JS literal |
| Petal fade in / out at crossing ends | opacity | 1000–2500ms | velocity-based | sine ease-in-out | JS literal |
| Gallery ring progress mapping | cell x, y sink 80px, seat yPercent −30 to 0 | drag-driven | — | linear | JS literal |
| Gallery drag | edge resistance 0.65, snap to cell width | inertia, duration not recorded | — | not recorded | JS literal |

Rendered capture confirmed the table's core timings in both viewports: the cream overlay fade ran at 4000ms with a 2000ms delay, the dominant interface transition was 300ms ease and 300ms ease-in-out across colour, background, spacing, and border properties on accordion labels, buttons, form fields, gallery dots, and the finish switch, the accordion timing appeared as 600ms with `cubic-bezier(0.49, -0.01, 0.59, 1.02)`, and 500ms ease transitions appeared on background-position changes. Script-driven transforms (preloader sweep, petal drift, gallery ring) do not surface as CSS transition events, so their rows above rest on the measured script literals.

Anything not listed here — the hero sway, the petal-mask scroll mapping, the accordion image offset, the price slide, the gallery throw decay, the pointer-parallax mapping — was not recorded and must be implemented as a tasteful estimate, marked as an estimate in code comments.

## Responsive

Measured breakpoints in the page's own stylesheets are sparse: a first breakpoint at 40.063em (about 641px) where headlines rise from 31px to 44px, chapter lines from 31px to 53px, gold eyebrows from 12px to 14px, sections become full-viewport height with an 800px minimum, and white sections lose their 20px side padding; further steps at 1300px, 1400px, and 2000px, the last raising the section minimum height to 1200px; and a tablet-portrait query (768–1024px). Below the first breakpoint, columns stack full width, product images sit above their text, the gallery cell spans the full viewport width, the footer request blocks stack while the logo row stays two half-width columns, and chapter lines stay at 31px/38px so the memory text never overflows a 390px phone. Touch devices may swap the interlude films for still fallbacks and lose pointer parallax; scroll-driven reveals, the accordion, the finish switcher, and the gallery drag must all keep working by touch. Honest limits: exact intermediate layout values between breakpoints, the precise mobile image crop positions, and the tablet-portrait adjustments were not fully recorded — implement them fluidly from the constants in §1 and verify at 390px, 768px, and 1440px widths rather than inventing fixed values.

## What does not exist

- No navigation bar, menu, hamburger, breadcrumb, or footer sitemap.
- No cart, checkout, quantity picker, stock counter, or payment step; ordering is an enquiry only.
- No cookie banner, consent dialog, chat widget, newsletter pop-up, or exit-intent modal.
- No search, filters, sorting, product grid, related products, or reviews.
- No account, login, wishlist, or saved-items feature.
- No blog index, article pages, or multi-page routing; the journal is a subscribe field and an external fictional link only.
- No sound, music, voice-over, or audible autoplay anywhere.
- No percentage loader or progress bar; the calendar countdown is the only loading metaphor.
- No social feed, share buttons, or embedded third-party widgets.
- No dark-mode toggle for the visitor; the dark state exists only as the Ember finish preview and the designer-quote section.

## Build

Build a single self-contained page with semantic sections in story order: preloader, hero, then interlude and product chapter alternating three times, gallery, designer quote, limited edition with finish switcher, enquiry form, and footer. Use CSS custom properties for the seven palette colours, the two type voices, and the measured durations and easings from §8A so every timing in the page traces back to the table. Implement scroll reveals with an intersection observer or a scroll-linked animation library, splitting headline and accordion text into word spans for the staggered rises; keep the split text accessible by preserving the original text for assistive technology. Implement the petal mask with an SVG clip path or CSS mask over the film placeholder, the parallax petals as absolutely positioned layers with the measured depths, the gallery as a transform-driven ring with pointer drag, inertia, snap, dots, and keyboard support, and the finish switcher as a real toggle that re-skins the closing sections and swaps preview and price together. The preloader must respect a minimum dwell of about five seconds, finish its numeral sweep, exit with the scale-and-drop, and remove itself; it must also dismiss itself if loading stalls, and honour reduced-motion preferences by shortening or skipping the theatrical exit. All media are labelled placeholder boxes with the labels given in each section; no external requests of any kind.

## Verify

- Load the page fresh: the calendar card appears in its dark aperture, numerals count down with a slow drift, the finishing sweep lands near the last numeral after about five seconds, the preloader scales away, and the hero seat and wordmark arrive with their measured timings. Reload with cache disabled and with throttled network; the visitor is never trapped.
- Scroll the full page slowly: three dated interludes with petal-masked films alternate with three product chapters (image right, left, right), headlines rise over about 1200ms, and nothing jumps or overlaps at 390px, 768px, or 1440px widths.
- Open and close each accordion: the cross rotates between 315deg and 0deg over 600ms with the measured overshoot easing, words stagger in at 10ms intervals, label colour and image state agree with the open state, and keyboard operation announces the expanded state.
- Drag the gallery hard in both directions: the ring throws with inertia, neighbours sink up to 80px, the centred seat settles at yPercent 0, the ring snaps to a whole cell, dots track the active cell, and dot clicks plus arrow keys reach every cell. Vertical touch scroll still scrolls the page.
- Switch the finish to Ember and back: knob travels 24px, closing sections re-skin over 300ms, preview placeholder and price swap together, and the form fields invert. Submit the form empty, with an invalid email, and validly: quiet button, error line, gold button, and thank-you line each appear in the right state, and nothing is sent anywhere.
- Check the footer request blocks with invalid and valid emails, confirm every link and email uses a `.example` address, confirm no real brand, person, place, or product name appears anywhere outside the source reference, and confirm there is no cookie banner, menu, cart, or sound anywhere on the page.
