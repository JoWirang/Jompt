---
title: Emberlane — The Winter Edit, Where the Magic Begins
sourceUrl: https://xmas.designplus.gr/
siteType: Shopping & Retail
author: agot
tags: furniture, seasonal campaign, ecommerce, marquee, magnetic buttons
---

# Emberlane — The Winter Edit, Where the Magic Begins

## Role

You are a senior front-end developer building a seasonal campaign landing page for a furniture and homeware retailer. You are fluent in scroll-driven reveals, draggable product rails, magnetic buttons, a marquee, a sticky video moment, and precise measured motion. You reproduce timing values exactly as specified and you label honestly which values were rendered in capture and which were measured from code.

## Goal

Build a long, dark, festive campaign page for Emberlane, a fictional furniture retailer, presenting its Winter Edit. The page opens with a full-screen hero announcing that the magic begins now, over a deep oxblood and near-black backdrop with a gold accent. It then walks through a numbered selection of seven pieces in a draggable rail, a day-by-day gift calendar rail of six pieces at twenty percent off, gift tiers by budget, a repeated editorial interlude, popular categories, a grid of six discounted pieces, an invitation to visit two physical stores, a video moment, and a closing call to action with a full footer. Every product name, price, store, street, and line of copy in this specification is fictional. Prices are written out in words, never with currency symbols. Every product photograph is a labelled placeholder box.

## Rules

- Dark first. The campaign lives on near-black and oxblood; light sections use warm cream. Gold is the single festive accent.
- One h1 only, in the hero. Section headings are h2, product names are h3.
- Product rails are draggable with snap points and show a position counter such as 01 / 07.
- Discount badges read minus twenty percent, or up to minus thirty percent in the hero offer line; never invent a deeper discount.
- Prices appear as a current price in words followed by a struck-through former price in words, for example three thousand nine hundred eighty-six, formerly four thousand nine hundred eighty-three.
- No currency symbols anywhere. No real brand, product, city, street, or person names. Any email address uses the reserved example domain and never ends a sentence.
- Magnetic buttons are an enhancement for fine pointers only; touch and keyboard users get the same actions without magnetism.
- Reduced motion: rails remain scrollable, marquee stops, floating badges rest, reveals present final states.
- Honesty rule: values labelled CDP were rendered in a headless capture that loaded the page, waited, and scrolled through it. Hover states were not hand-operated in a live browser; they are CSS and JS measured. Mobile metrics come from an emulated 390px viewport in the same capture, plus media queries in the stylesheet.

## Replica Specification

## §1 Palette and type

Palette, measured from stylesheet variables and repeated literals:

- Background dark: `#000000`.
- Background light: `#f3efe7`, warm cream for light sections.
- Text light: `#f7f4ee`.
- Text dark: `#171714`.
- Accent offer: `#5a1719`, a muted oxblood for offer text on light ground.
- Hairline on dark: white at twenty-two percent opacity, derived from `#f7f4ee`.
- Deep oxblood family for hero and panels: `#49040c`, `#35030a`, `#49030b`, `#2e0207`, `#2b0206`, `#3f0307`, `#5e0a14`, `#5a0911`, and `#8a1420` for lifted edges.
- Festive red for hover and badges: `#e30e1b`, with a deeper `#c20b17` and a bright `#c4101c` seen inline.
- Gold accent: `#f3cf8e`, used for one hero word and small festive marks.
- Warm near-black browns: `#1a0d06` and `#1a1a17` for editorial panels.
- Neutral greys: `#9ca3af` for muted text and `#e5e7eb` for light borders.

Type: one geometric-humanist sans family serves both display and body, weights from regular to bold, with Georgia serif only as a display fallback. Hero headline words are uppercase, tightly tracked, and very large on desktop; the recorded mobile render at 390px wide shows the h1 at 24.18px, because the hero words stack as separate lines sized to the viewport. Small labels are uppercase with letter spacing between `0.14em` and `0.16em` at 11px to 12px. Buttons are pill shaped, uppercase or sentence case depending on section, with generous horizontal padding: 28px by 12px on desktop, 16px by 10px on mobile. Focus visible state is a 2px solid outline in the light text colour, offset 3px, radius 1px.

## §2 Fixed header

A fixed header spans the top, stacking order 50, with a bottom hairline border, a translucent dark background at fifty-five percent, and a backdrop blur. It contains a menu button labelled Menu, the fictional Emberlane wordmark as text, and an offer line reading Winter Edit, selected seasonal offers up to minus thirty percent. The header transitions background colour, backdrop filter, and border colour over 500ms when the page scrolls from hero into content; that transition was recorded rendered in capture, including each border side separately. The menu opens a full navigation overlay listing Selected Pieces, Furniture, Decoration, Paintings, Office, Kitchen, Garden, Sofa Beds, Mirrors, Lighting, Rugs, and Contact; the overlay itself is JS-driven and its open animation was not triggered in capture, so implement it as a fade and rise using the measured 600ms curve in section 8A and label it inferred.

## §3 Hero

The hero fills the viewport. Behind the type is a deep oxblood gradient field with a large placeholder photograph box of a festive interior, inset by two and a half percent on the framed variant that was recorded animating. A small pill badge announces the Winter Edit. The h1 stacks three lines: THE MAGIC, NOW, BEGINS, with the middle line in gold `#f3cf8e`. Each line starts translated down seventy percent, blurred 10px, opacity 0, and resolves in sequence; the inline starting styles were measured in the served markup and the rendered animation is in section 8A. Under the headline, a scroll cue: the words SCROLL DOWN above a thin vertical line whose bright segment travels downward on an 1800ms loop, with a small pinging dot, a 1000ms ping that scales to twice its size while fading out, disabled under reduced motion. A rounded call-to-action button with a white border inverts to white background with oxblood text on hover, over 300ms.

Below the hero fold, a marquee band repeats one product name, the fictional Marlow sofa, eight times in large type, translating from zero to minus fifty percent over 26000ms linear infinite, so the loop is seamless when the track content is duplicated. Pause the marquee under reduced motion and when the tab is hidden.

## §4 Christmas Selection rail

Heading: Christmas Selection, with the subline Seven pieces, one setting, and a drag hint with arrows reading Drag. The rail holds seven product cards with snap-centre alignment, hidden scrollbar, grab cursor, and a counter reading 01 / 07 that updates as the rail moves, plus previous and next arrow buttons that are 40px circles with a white border at forty-five percent opacity, inverting on hover. The featured card is a three-seat leather sofa in brown, dimensions two hundred twenty-six by one hundred ten by sixty-seven centimetres, priced at three thousand nine hundred eighty-six, formerly four thousand nine hundred eighty-three, with a View the product link whose arrow slides right on group hover. Each card image is a labelled placeholder box; on hover the image scales to one hundred five percent over 700ms. The remaining six cards follow the same anatomy with fictional names, dimensions in centimetres written in words or numerals without currency, and paired prices in words.

## §5 Gift calendar rail

Heading: Christmas Calendar, subline Every day a new box opens, with supporting copy inviting the visitor to scroll and see selected pieces at minus twenty percent. The rail holds six cards, counter 01 / 06. The featured card is a tabletop champagne cooler in gold metal, thirty-two by thirty-two by forty centimetres, priced at one hundred thirty-three, formerly one hundred sixty-six, badge minus twenty percent, with the same View the product link pattern. One card in this rail carries a gentle floating animation, rising and settling between translateY one point two percent and minus one point six percent over 5500ms ease-in-out infinite alternate; it stops under reduced motion. Rail mechanics match section 4: drag, snap, hidden scrollbar, arrow buttons, live counter.

## §6 Gifts for everyone

Heading: Gifts for Everyone, subline Chosen gifts for every budget. Three numbered tier rows: 01 Gifts up to fifty, 02 Gifts from fifty to one hundred, 03 Gifts over one hundred, each with a Discover link and arrow. Amounts are written in words with no currency symbol. Rows are separated by hairlines, the number is small and muted, the tier name is large, and the whole row is a link whose arrow translates on hover using the magnetic or slide behaviour in section 8A. A featured product card interrupts the tiers: a wooden dining table in brown, one hundred seventy-five by ninety by seventy-six centimetres, priced at seven hundred thirty-seven, formerly nine hundred twenty-one, badge minus twenty percent.

## §7 Editorial interlude and categories

A full-bleed editorial panel repeats twice in the page rhythm: the line The magic begins when we are together, set large over a warm dark placeholder interior box, with the same featured table card beside or beneath it. The repetition is intentional campaign rhythm; keep both instances, identical copy, so the page breathes between rails. Then a Popular Categories section lists seven category links: Vases, Paintings, Decorative Objects, Cushions, Stools and Poufs, Side Tables, and Coffee Tables. Each is a pill or row link with hover inversion over 300ms. Category names are generic furniture words and safe to use as written.

## §8 Discounted grid

Heading: Winter Edit, subline Selected pieces at minus twenty percent. A grid of six product cards, each with a minus twenty percent badge, placeholder image box, name, dimensions, current and former price in words, and a View the product link. The six fictional pieces: a mirrored side table in a champagne triangle finish, thirty-two by thirty-two by fifty-three point five centimetres, one hundred eighty-nine, formerly two hundred thirty-six; a gold dining table, two hundred by one hundred by seventy-five centimetres, one thousand twenty-two, formerly one thousand two hundred seventy-eight; a swivel chair in white fabric, sixty-two point five by sixty-three point five by eighty-five centimetres, three hundred fifty-seven, formerly four hundred forty-six; a sideboard in beige marble, one hundred forty by forty-five by seventy-seven centimetres, one thousand twenty-two, formerly one thousand two hundred seventy-eight; a ceiling light in silver glass, forty-seven by forty-seven by fifty centimetres, one hundred ninety-one, formerly two hundred thirty-nine; and a round wall mirror in gold metal, one hundred thirty-eight by two by ninety-three centimetres, four hundred eighty-nine, formerly six hundred eleven. Cards reveal on scroll with the measured curve; image hover scale is 700ms.

## §8A Motion Table

Trust order: CDP rendered first, then CSS measured, then JS literals. Declared and rendered easing are both stated where they differ. Each row gives trigger, element and property, from-to, duration, delay, stagger, easing, scroll behaviour, library plus free alternative, and reduced-motion fallback.

Row 1. Source: CDP rendered. Trigger: page load. Elements: the three hero headline lines, transform, filter, and opacity. From translateY seventy percent, blur 10px, opacity 0, to translateY 0, blur 0, opacity 1. Duration 1100ms each, delays 0ms, 160ms, and 320ms, so the stagger is 160ms per line; the gold middle line is the third recorded node at 320ms. Easing rendered cubic-bezier(0.22, 0.61, 0.36, 1), matching the JS easing literal found five times in the bundles. Scroll: none, hero entrance. Library: a motion library driving the Web Animations API; free alternative is element.animate with identical keyframes. Reduced motion: lines visible immediately, no blur.

Row 2. Source: CDP rendered. Trigger: page load. Element: framed hero media inset by two and a half percent, opacity and scale. Duration 600ms, delay 0ms, easing rendered cubic-bezier(0.22, 0.61, 0.36, 1). A companion pair of 360ms nodes on the same curve accompanies it, interpreted as badge accents. Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: media present at final state.

Row 3. Source: CDP rendered. Trigger: page load, late. Element: hero bottom group, the scroll cue cluster, opacity and rise. Duration 900ms, delay 1500ms, easing rendered cubic-bezier(0.22, 0.61, 0.36, 1). Scroll: none. Library: Web Animations API; free alternative element.animate. Reduced motion: visible immediately.

Row 4. Source: CDP rendered and CSS measured. Trigger: continuous. Element: scroll cue line segment, transform and opacity. Keyframes: translateY minus one hundred percent at opacity 0, opacity 1 at twenty percent, translateY two hundred percent at opacity 0. Duration 1800ms, infinite. Declared easing in CSS is cubic-bezier(0.65, 0, 0.35, 1); the capture reports the animation with linear timing because the curve is applied per keyframe segment. State both. Scroll: none. Library: CSS keyframes; free alternative is the same. Reduced motion: cue static, text remains.

Row 5. Source: CDP rendered and CSS measured. Trigger: continuous. Element: ping dot behind the scroll cue. From scale 1 opacity 1 to scale 2 opacity 0 at seventy-five percent through the cycle. Duration 1000ms, infinite, declared easing cubic-bezier(0, 0, 0.2, 1), rendered reported linear. The element carries an explicit reduced-motion animation none utility. Library: CSS keyframes. Reduced motion: no ping.

Row 6. Source: CDP rendered, the largest group in capture with over forty events. Trigger: pointer proximity and hover on magnetic elements. Elements: pill buttons, their inner labels, arrow icons, and circular arrow buttons, translate property. The magnetic system translates the element by a fraction of pointer offset, recorded inline as a calc using pointer variables scaled by zero point three for one layer, with inner content following at its own fraction. Transition: translate 600ms cubic-bezier(0.2, 1.7, 0.4, 1), an overshoot curve, while colour, background colour, border colour, and opacity transition at 300ms. When the magnet is actively engaged, duration shortens to 160ms with ease-out so the element tracks the pointer tightly, then releases back through the 600ms overshoot. Scroll: none. Library: custom pointer code plus CSS transitions; free alternative is the same hand-written handler, no dependency. Reduced motion: no translation, colour hover only. Custom cursor note: when the custom cursor is active, native cursor is hidden over marked regions except magnetic elements, which keep pointer cursor; implement only for fine pointers.

Row 7. Source: CDP rendered and CSS measured. Trigger: group hover on product cards and links. Elements: arrow icons translate X by 4px, duration 300ms, easing cubic-bezier(0.4, 0, 0.2, 1); card images scale to one hundred five percent, duration 700ms, same easing; button colour inversions, duration 300ms. These were recorded as transitions firing during the capture scroll pass; the hover itself was not hand-operated, so from-to values are CSS measured. Scroll: none. Library: CSS transitions. Reduced motion: instant state change.

Row 8. Source: CDP rendered. Trigger: scroll, header state change and rail progress. Elements: fixed header background colour, backdrop filter, and border colours, 500ms cubic-bezier(0.4, 0, 0.2, 1); progress hairlines width and background colour, 500ms same easing, widths 16px resting and 32px active, colours white at thirty-five percent and full white. Scroll behaviour: these are scroll-state transitions, not scroll-linked scrubbing. Library: CSS transitions toggled by scroll listener; free alternative is the same. Reduced motion: state changes without transition.

Row 9. Source: CSS measured, not separately rendered in the capture window. Element: marquee track, transform translateX 0 to minus fifty percent, duration 26000ms, linear, infinite. Element: floating calendar card, translateY one point two percent to minus one point six percent, duration 5500ms, ease-in-out, infinite alternate. Both stop under reduced motion; the floating card has an explicit reduced-motion rule. Library: CSS keyframes. Scroll: none.

Row 10. Source: JS measured literals. Bundles contain the hero easing array cubic-bezier(0.22, 0.61, 0.36, 1) five times, durations of 200ms, 280ms, 550ms, 600ms, 700ms, 900ms, 1100ms, and 1300ms, and a delay ladder from 50ms to 380ms in roughly 30ms steps, plus 1100ms and 1500ms late delays. Interpret the ladder as staggered card and category reveals on scroll, each card rising and fading over 700ms on the hero curve with 30ms stagger steps; label this JS-measured, since individual card reveals during the capture scroll are folded into the transition counts rather than named separately. Library: motion library with in-view triggers; free alternative is IntersectionObserver plus element.animate. Reduced motion: cards present at final state.

Row 11. Source: CSS measured. Global reduced-motion block: under prefers-reduced-motion reduce, all animation durations collapse to 0.001ms, iteration count to one, transition durations to 0.001ms, and scroll behaviour to auto. Reproduce this global guard exactly; it is the page's own stated fallback and overrides every row above.

Capture summary: the headless capture recorded seventy-four animation events while loading and scrolling the full page, of which the magnetic translate group, hero lines, scroll cue, ping, header, and progress transitions are genuine designed motion; there were no loader, consent, or skeleton artefacts to exclude. Mobile emulation at 390px recorded no horizontal overflow and a document height of about fifteen thousand five hundred nineteen pixels, confirming a long scrolling campaign.

## §9 Stores invitation

Heading: Live the Emberlane Experience Up Close. Copy invites visitors to the physical stores this winter to see pieces in person, feel textures, and choose gifts with help from interior experts. Two store cards: the Northport store at nine Lantern Street, and the Southfield store at thirty-four Alder Avenue, each with a Find it on the map link. City and street names are fictional. Cards sit on cream or deep oxblood with hairline borders and hover inversion on the link.

## §10 Video moment and closing

A video section invites the visitor to watch the film. A video element exists in the served markup with a poster placeholder, preload none, inline playback, object-cover filling its frame, and an accessible label. Implement it as a labelled placeholder box with a large circular play button, 80px on mobile and 96px on desktop, white border at eighty percent, white at ten percent background, backdrop blur, scaling to one hundred ten percent on group hover over 300ms. Do not autoplay with sound; the original preloads nothing until interaction. If no real film is supplied, the placeholder box with a play affordance and a caption is the correct deliverable.

Closing section: the Winter Edit eyebrow, the line The magic now begins, the offer line Selected seasonal offers up to minus thirty percent, supporting copy about selected design pieces for the holidays, a large pill button reading Discover the Whole Collection, and a small note that offers run while selected stock lasts. A final repeated line, The magic now begins, with a short summary sentence, leads into the footer.

## §11 Footer

Footer columns: Navigation with Selected Pieces, Furniture, Decoration, Paintings, Office, Kitchen, Garden, Sofa Beds, Mirrors, Lighting, Rugs, and Contact. A contact line may use hello@emberlane.example followed by further words so the address never ends a sentence. Copyright line: copyright 2026 Emberlane, all rights reserved. A credit line may name a fictional studio, for example storytelling and campaign page by Studio Lantern. Footer background returns to near-black with hairline separators.

## Responsive

Measured breakpoints: 640px, 768px, 1024px, 1280px, and 1536px minimum widths, plus landscape orientation rules, a minimum height rule at 620px that makes certain panels sticky, and a 380px small-phone rule adjusting label size and tracking. The recorded 390px render has no horizontal overflow, h1 at 24.18px, and a very long document, so the campaign is a single column scroll on phones: rails remain horizontally draggable with snap, the grid collapses to one column, store cards stack, and the video frame keeps its aspect ratio. Magnetic behaviour and the custom cursor apply only where a fine pointer exists. Mobile statements beyond the recorded viewport metrics are derived from media queries, not a hand-held test.

## What does not exist

No cart drawer, no checkout, no account sign-in, no search field, no price filter, no size selector, no wishlist heart on cards in this campaign composition, no newsletter popup, no cookie banner in the designed layout, and no second language switcher in the visible header. Product links point outward to a catalogue that is out of scope; in the replica they are placeholder links. Do not invent stock counts, delivery promises, or financing offers.

## Build

Build one long page with semantic sections in the order specified. Use scroll-snap rails with native overflow scrolling plus pointer drag enhancement, updating counters from scroll position. Implement magnetic buttons with pointermove handlers writing CSS variables, gated by a fine-pointer media query and reduced-motion check. Implement reveals with IntersectionObserver and element.animate using the hero curve and the 30ms stagger ladder. Keep the header state toggle on scroll with the 500ms transition. Generate no external assets: placeholder boxes are styled divs with visible placeholder labels and dimensions. The video is a placeholder frame with a play button unless a film file is supplied by the stakeholder. Ensure every interactive element is keyboard reachable, rails are focusable with arrow-key scrolling, and focus outlines match the measured 2px style.

## Verify

One: hero lines resolve at 0ms, 160ms, and 320ms delays over 1100ms on cubic-bezier(0.22, 0.61, 0.36, 1), from blur 10px and seventy percent rise. Two: scroll cue loops at 1800ms and ping at 1000ms, both stopping under reduced motion. Three: magnetic buttons translate with 600ms overshoot release and 160ms engaged tracking, colour changes at 300ms. Four: marquee loops seamlessly at 26000ms linear. Five: rails snap, counters read 01 / 07 and 01 / 06 and update, arrows move one card. Six: header transitions over 500ms on scroll. Seven: at 390px wide there is no horizontal overflow. Eight: search the output for currency symbols, real brand or place names, and any email ending a sentence; counts must be zero. Nine: with reduced motion, the global guard collapses durations and every section is fully legible. Ten: all prices are written in words with former prices struck through and badges reading minus twenty percent or up to minus thirty percent only.
