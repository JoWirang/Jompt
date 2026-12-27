---
title: Handcrafted Interfaces Portfolio
sourceUrl: https://johnyvino.com
siteType: Portfolio
author: tole
tags: portfolio, interaction design, dark, horizontal scroll, motion
---

# Handcrafted Interfaces Portfolio

## Role

You are a senior front-end designer-developer building a single-page personal portfolio for a fictional human-interface designer, Mara Linden. The page should feel like a quiet, expensive product keynote crossed with a craftsman's notebook: near-black canvas, huge confident type, frosted-glass cards, horizontally scrolling case-study rails, and motion that is felt in the fingertips rather than announced. Every name, employer, product, testimonial and link in this specification is fictional and must stay fictional in the build.

## Goal

Recreate the structure, rhythm and interaction character of a one-page designer portfolio: a fixed slim header with a menu dropdown and a light/dark toggle, a full-viewport hero whose giant headline is filled with living particle/gestalt canvas artwork, a short philosophy statement ending in a hand-drawn signature that draws itself, two horizontally scrolling project rails (recent shipped work, then earlier cross-industry work), a full-bleed video panel for an interaction library, a talks and workshops card grid with a photo lightbox, three glass testimonial cards, an after-hours hobby card row, and a full-viewport closing section with a click-to-copy email address and social links. The visitor should leave convinced this designer sweats micro-interactions.

## Rules

- One page only. No routing, no backend, no real accounts, no real people, no real companies, no real product names.
- All copy is the fictional copy given here or close paraphrases of it. Do not import biography, client lists or testimonials from anywhere else.
- Email and links use `.example` addresses only, for example `hello@maralinden.example` and `https://social.example/maralinden`.
- Every photograph, video and portrait is a labelled placeholder box (for example "Placeholder: portrait photograph", "Placeholder: phone UI video still") with a subtle gradient or hatch fill. No external media, no stock URLs, no generated faces.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no password gate. Nothing interrupts the first paint.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", keep the effect static or use a plain instant state change; never invent a duration.
- Respect `prefers-reduced-motion`: collapse animation and transition durations to effectively zero, stop autoplay placeholders from animating, and make scrolling instant.
- Keep the page usable with keyboard alone: visible focus rings, a skip link, Escape closes the menu and the lightbox, arrow keys move in the lightbox.
- Horizontal rails must not trap vertical page scroll on touch devices, and must be reachable by keyboard.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Canvas, near-black with a blue hint: `#09090b`
- Primary text and light surfaces: `#ffffff`
- Secondary text, slightly softened white: `#e6e6e6`
- Muted text and captions: `#999999`
- Faint text, hairline emphasis, disabled states: `#666666`
- Pale blue link tint: `#c3d9f3`
- Light-mode canvas, warm-neutral off-white: `#f0f0f0`

Everything else is derived with transparency over these: glass cards are white at roughly 5–8% opacity with a 12–18% white hairline border and backdrop blur; overlays are black at 40%, 60% and 80%. Light mode swaps the canvas to the off-white above, text to near-black described in words (no extra hex), and glass to black at 3–5% opacity. The pale blue is the only chromatic accent; there is no brand colour block anywhere.

Type is a clean humanist sans with open apertures and a slightly warm voice, paired with a monospace for eyebrows, counters and timestamps. Do not name or load a proprietary face; a system humanist sans stack is correct. Scale: hero display up to about 180px on wide screens (fluid down from there), section titles about 56px, large body and lead paragraphs about 24px, body about 17px, captions about 13px, mono eyebrows 11–12px with wide letter-spacing and uppercase. Weights are essentially two: regular 400 for everything and bold 700 for emphasis; headlines rely on size and tight leading, not extra weight. Line length for prose stays near 60–70 characters. Layout tokens: content max-width about 1280px, page gutter about 48px on desktop, section vertical padding about 120px, radii generous and pill-like — cards roughly 28–44px radius, buttons and chips fully rounded.

## §2 Fixed header, menu and theme toggle

A fixed header, about 44px tall, spans the top with small horizontal padding. At rest it is fully transparent over the hero; after scrolling it gains a frosted background (saturated backdrop blur around 20px) with a hairline bottom edge. Left: a "Menu" button with a two-line glyph, `aria-haspopup` and `aria-expanded`. Centre or left-of-centre: the wordmark "Mara Linden" in 17px semibold-feeling text. Right: a circular theme toggle showing a sun icon in dark mode and a moon icon in light mode, with an accessible label such as "Toggle light mode".

Opening the menu reveals a floating dropdown panel anchored under the Menu button: minimum width about 220px, very dark translucent fill, strong backdrop blur (saturate plus roughly 40px blur), 28px radius, small internal padding. It lists five destinations — Work, Interaction Library, Talks & Workshops, About Me, Contact — each a full-width row that lightens on hover. Selecting one smooth-scrolls to that section and closes the panel. The panel fades and rises a few pixels as it opens; see §8A.

Shortly after first load, a small tooltip bubble appears beside the theme toggle hinting that light mode exists, then gently pulses. It must not block clicks and must disappear permanently once the toggle is used. A skip link ("Skip to main content") sits off-screen until focused, then slides into view at the top.

## §3 Hero — giant headline over living canvas

The hero fills the viewport height, content centred, generous side padding, overflow hidden. Behind everything sits a full-bleed canvas layer of slowly drifting particles / gestalt dots that react subtly to the pointer; it is decorative, `aria-hidden`, and pauses when off-screen or when reduced motion is preferred. The headline is two words on two lines — "Humanise" / "Design" — set at display size with tight leading. The letters themselves act as a mask: the fill is the animated canvas artwork showing through transparent text, so the words shimmer with moving points of light rather than a flat colour. The headline is not selectable. Beneath it, a single quiet line of supporting text in muted colour, for example "Interfaces made by hand, refined by iteration." A scroll cue may sit at the bottom edge, understated. Nothing else competes: no buttons, no badges, no logos in the hero.

## §4 Philosophy statement and self-drawing signature

Directly after the hero, a centred narrow column of large prose (about 24px, secondary text colour) tells a short craft parable in fictional words, for example: "A hand-stitched bag feels different. Because it is made with care, shaped by experience, built to fit. You can feel the difference. That is how I design — hand-crafted, shaped by many perspectives, refined through persistent iteration to meet the highest standards." Paragraphs fade and rise into view on scroll. The block ends with a handwritten signature rendered as an SVG stroke path in primary text colour; when it enters the viewport the stroke draws itself left to right and a final dot pops in near the end. The signature is decorative with an accessible name such as "Signature of Mara Linden". No portrait is required here; if one is used, it is a labelled placeholder box.

## §5 Shipped work rail (recent years)

A section header row: a small mono eyebrow with a date range such as "2019 — PRESENT", a 56px title such as "Human Interface Designer at Northbeam", and a lead paragraph explaining, in fictional terms, that the designer is an inventor on several patents and that only a glimpse of shipped work can be shown. The employer name is fictional and may be a text link styled with a soft underline in the pale blue tint.

Below, a horizontally scrolling rail of large project cards. Each card is roughly 900px wide on desktop (portrait variants narrower, around 420px), flex-shrink none, inside a scroll container with hidden scrollbar, grab cursor, and momentum scrolling. Cards alternate wide and portrait proportions. Each card: a big rounded visual area (placeholder box labelled with the fictional feature, for example "Placeholder: visited-places map UI on a phone"), sometimes dark, sometimes light, sometimes a short looping video placeholder with a small circular play/pause button in a corner; beneath, an info block with a 24px project title and a two-to-three-line description in muted text. Five fictional projects, in this spirit: an intelligent visited-places system for a mobile maps app; refreshed place-summary cards across phone, desktop and watch; a saved-places library unifying guides, hikes and routes; offline map downloads with storage management; and a first-party ratings and photo contribution system built from zero. At the rail's top-right, small circular previous/next buttons and a thin progress track whose fill translates as the rail scrolls; the buttons disable or hide at the ends. Dragging with the mouse scrolls the rail; vertical wheel over the rail still scrolls the page unless the rail is being dragged.

## §6 Earlier work rail (cross-industry years)

The same rail pattern repeats with a second header: eyebrow "2015 — 2019", title "Across Products and Industries", and a lead paragraph listing fictional sectors — finance, education, healthcare, automotive, productivity — from pitch-stage startups to products with millions of users. Five more fictional cards: animated mail flows prototyped to pitch a design vision to leadership; a business platform for a specialist trade covering correspondence, orders, accounting and a shop; a game-based health app for mental, physical and social wellbeing; a cloud-native automotive retail platform built with product and engineering partners; and dashboards for data visualisation, invoicing and expenses, plus marketing sites and pitch decks. Some visuals are slideshows: stacked placeholder stills cross-fading slowly (see §8A), pausing when off-screen. Reuse the rail controls and progress behaviour from §5; do not invent a different pattern.

## §7 Interaction library panel

An eyebrow "SPECIALTY", title "Thinking in Motion", and a lead paragraph: interaction design is the designer's strength — the micro-moments, the transitions, the details — behind every one, a thousand discarded ideas, and here is a library of the good, the bad and the crazy. Below, one full-bleed rounded panel (radius about 44px) wrapped in a hairline gradient border with a soft top highlight, containing a wide video placeholder labelled "Placeholder: montage of micro-interaction prototypes". A pill-shaped call-to-action sits over or under the panel reading "OPEN LIBRARY" in mono uppercase, linking to `https://library.example/interactions`. The whole panel lifts and tilts very slightly toward the pointer on hover-capable devices, with a deepening shadow; the tilt is gentle, a few degrees at most, and disabled for touch and reduced motion.

## §8 Talks, workshops and lightbox

Eyebrow "SPEAKING", title "Sharing the Craft", lead paragraph about teaching as a way of learning: an online class, workshops on two continents, anywhere people want to dig into the craft. A grid of five talk cards, each with a visual area (placeholder still or slideshow), a title and a one-line detail: a mobile interaction design class with lesson and student counts; a live design session at a fictional software company's headquarters; a feature in a book on interface design philosophy; a conference talk on meaningful micro-interactions; and a workshop series for several hundred participants. Cards lift with the same gentle tilt-and-shadow hover as §7. At least one card is a button that opens a photo lightbox: a near-opaque dark overlay with backdrop blur, a large centred image placeholder, a mono counter such as "3 / 8", previous/next circular buttons at the sides, a close button top-right, and a thumbnail strip along the bottom with scroll-snapping. Escape closes; arrow keys navigate; focus returns to the card that opened it. The lightbox image settles from a slight scale-down as it appears; timings in §8A.

## §9 Testimonials

Eyebrow "TESTIMONIALS", title "Kind Words". Three glass cards in a row on desktop, each full-height, 40px internal padding, 36px radius, backdrop blur, hairline border. Each holds a short fictional quote in large text and an attribution line in muted text — invented names and invented roles at invented companies, for example a founder of a fictional creative network, a leadership figure at a fictional business-software firm, and a senior director at a fictional stock-media company. Quotes praise rarity, cleanliness, thoughtfulness, creativity and a unique spin on familiar experiences. Cards may be links to `https://quotes.example/...` but must not point anywhere real.

## §10 After hours

Eyebrow "AFTER HOURS", title "Volleyball, Camera, Gardening". A lead paragraph about travelling and photographing new places, playing beach and grass volleyball, learning to cook three cuisines, and otherwise being in the garden or the woodworking workshop. Below, four tall hobby cards — Volleyball (grass, beach, indoor), Photography (people, animals, nature), Favourites (movies, shows, games), Well Made (cars, watches, more) — each a tall rounded placeholder visual with the label and sub-label beneath or overlaid, sharing the tilt-and-shadow hover. The row may scroll horizontally on narrow screens rather than crushing the cards.

## §11 Closing contact section and footer

A final full-viewport section, content centred in a column: mono eyebrow "MESSAGE ME", then the email address `hello@maralinden.example` set very large (fluid, roughly 36–64px) as a button. Under it, a mono hint "CLICK TO COPY". Clicking copies the address and briefly swaps the hint or address styling to confirm, for example "COPIED", then reverts; if clipboard access fails, the address remains selectable text. Below, a row of social text links — professional network, photo sharing, design community, writing, video, short posts — all pointing to `.example` URLs, muted at rest and brightening on hover. The footer is a single quiet line: a copyright range with the fictional name and "All rights reserved", plus the same social links in miniature if space allows. A local-time readout for the designer's fictional city may appear near the footer, updating once a minute; it is optional and must not tick every second.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is "not recorded" and must not be given an invented duration in the build.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Scroll into view | Prose blocks, section headers, cards with fade-in | Opacity 0 to 1, rise 20px to rest | 800ms | ease; triggered by intersection at about 10% visibility with a -40px bottom root margin (script literal) |
| Scroll | Fixed header | Transparent to frosted background, backdrop blur | 300ms | ease |
| Hover / focus | Menu button, dropdown rows, social links, inline links | Background or colour lightens; link underline colour shifts | 200ms | ease |
| Click Menu | Dropdown panel | Fade in, rise from -8px offset | 250ms | ease |
| After load | Theme-toggle tooltip | Fades/slides in after a delay, then pulses opacity 1 to 0.6 and back | 400ms in after 2000ms delay; pulse 2000ms, delay 2400ms, infinite | ease in; ease-in-out pulse |
| Hover | Glass buttons and icon buttons | Background and border lighten | 300ms | ease |
| Scroll into view | Signature stroke | Stroke draws itself (dash offset to zero) | 3000ms | cubic-bezier(0.4, 0, 0.2, 1), forwards |
| Scroll into view | Signature final dot | Opacity 0 to 1 | 150ms after 2100ms delay | ease, forwards |
| Hover | Rail previous/next buttons, lightbox controls, thumbnails | Background, border, opacity, slight scale on lightbox buttons | 180ms | ease |
| Rail scroll | Progress fill | Translates to reflect scroll position | 250ms | ease |
| Hover (pointer) | Full-bleed library panel, talk cards, hobby cards | Lift/tilt in 3D, shadow deepens | 600ms transform, 400ms shadow | cubic-bezier(0.23, 1, 0.32, 1) for transform; ease for shadow |
| Automatic | Slideshow stills in project/talk cards | Cross-fade between stacked images | 1500ms fade | ease; interval between slides not recorded |
| Click workshop card | Lightbox overlay | Fade in | 200ms | ease, forwards |
| Lightbox open / navigate | Lightbox image | Fade in, scale 0.97 to 1 | 250ms | ease, forwards |
| Click email | Email display | Opacity dip/confirmation swap | 300ms | ease |
| Theme toggle | Whole page palette | Light/dark swap; a scripted view-transition-style cross-fade of about 800ms with cubic-bezier(0.4, 0, 0.2, 1) is recorded as a script literal | 800ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Pointer move | Hero particle/gestalt canvas | Dots drift and react to pointer | not recorded | Canvas animation frame loop; no fixed duration |
| Pointer move | Card tilt following cursor | Rotation eases toward pointer position | not recorded | Frame-loop interpolation; no fixed duration |
| Scroll | Delayed-loop video placeholders | Play when visible, pause off-screen | not recorded | Intersection-triggered at threshold 0 (script literal) |
| Load | Hero headline entrance | not recorded | not recorded | Do not invent an entrance; headline may simply be present |
| Any | Page-level view transition on navigation | None; explicitly disabled | 0ms | Root view-transition animation set to none |

Reduced motion: under `prefers-reduced-motion: reduce`, all animation and transition durations collapse to 0.001ms, iteration count becomes 1, scroll behaviour becomes instant, and autoplay video placeholders stay on their first frame.

## Responsive

Breakpoints recorded in the stylesheet: around 1024px, 960px, 768px and 734px. At and below about 734px the layout becomes single-column: page gutter shrinks, section padding reduces, the hero headline scales fluidly with viewport width, testimonial and talk grids stack, rail cards take most of the viewport width so the next card peeks in, lightbox padding tightens and its side buttons shrink to about 38px, and the closing email scales down fluidly. Some elements exist in desktop-only and mobile-only variants; keep the same content in both, changing only presentation. The header stays fixed and slim at all widths; the menu dropdown remains anchored under the Menu button and must not overflow the right edge. Honest limits: only the breakpoints above were measured; exact intermediate card widths, the precise mobile hero size, and tablet rail behaviour between 734px and 1024px were not separately verified, so choose fluid values that preserve the peek-next-card rail and the single-column stack without claiming pixel parity. Test at 1440×900 and 390×844 at minimum; no horizontal page scroll at either size, rails excepted.

## What does not exist

No cookie or consent banner. No password gate or login. No newsletter form, no contact form, no chat widget. No pricing, no services list, no client logo wall. No blog index, no case-study sub-pages — the rails and the library panel are the whole story. No search. No real employer, product, school, conference or social network names, and no real person's name anywhere. No external fonts, images, videos or embeds. No analytics. If an element is not described above, do not add it.

## Build

Build one self-contained page: semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` in the hero, `h2` per section title, `h3` for card titles. Use CSS custom properties for the seven palette values, the type scale, spacing, radii and the three duration tokens (200ms, 400ms, 600ms) with the easing curves from §8A. Implement the hero canvas with plain 2D canvas particles clipped by the headline text (for example background-clip on text over an animated layer, or drawing dots only inside glyph shapes); keep particle count modest and pause off-screen. Rails are native overflow-x containers with scroll-snap optional, drag-to-scroll for mouse, buttons that scroll by one card, and a progress fill driven by scroll position. Intersection observers drive fade-ins, the signature draw, slideshow pausing and video-placeholder play states. The theme toggle flips a class on the body, persists the choice locally if storage is available, and swaps the sun/moon icon. The lightbox is a dialog-like overlay with focus management as described. The email button uses the clipboard API with a graceful fallback. All placeholder media are labelled boxes with role-appropriate text alternatives. No build step, no framework requirement; vanilla HTML, CSS and JavaScript are sufficient and preferred.

## Verify

Check each item before calling the page done. Header: transparent over hero, frosted after scroll, menu opens/closes with Escape and outside click, five destinations scroll to the right sections, theme toggle swaps palette and icon and the tooltip never returns after first use. Hero: headline fills with moving canvas artwork, no layout shift, canvas pauses off-screen and under reduced motion. Signature draws once when scrolled into view, dot lands near the end. Rails: drag, buttons, progress fill and end states all agree; vertical page scroll is not trapped; keyboard can reach every card. Slideshows cross-fade at 1500ms and pause off-screen. Library panel and cards tilt gently on hover-capable devices only. Lightbox opens from the workshop card, counter and thumbnails agree, arrows and Escape work, focus returns. Email copies and confirms, with a selectable fallback. Responsive: no horizontal page scroll at 1440×900 or 390×844, rails peek the next card on mobile, grids stack, dropdown stays on-screen. Motion audit: every duration in the build appears in §8A; anything marked "not recorded" has no invented timing. Content audit: search the build for real names, real companies and non-`.example` addresses — there must be none.
