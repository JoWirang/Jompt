---
title: Saffron Quay Hotels — Art-Led Boutique Stays
sourceUrl: https://thedrake.ca
siteType: Hospitality
author: tole
tags: hospitality, boutique hotel, editorial, carousel, booking
---

# Saffron Quay Hotels — Art-Led Boutique Stays

## Role

You are a senior front-end developer and interaction designer building a single-page marketing homepage for a fictional boutique hotel group. Work only from this specification. Every name, place, property, event, article, price, address, and contact detail below is invented for the build; do not substitute real-world brands, real venues, real publications, or real people. Media are labelled placeholder boxes, never stock photography, never hotlinked imagery, and never generated likenesses of real places.

## Goal

Build a long, editorial, art-led hotel homepage that sells three stays at once: a city hotel with a basement music room, a lakeside inn in wine country, and a retro roadside motor lodge. The page must feel like a cultural magazine that happens to take reservations: oversized display headlines with underlined key words, small monospace eyebrow labels, numbered property lists, full-bleed image placeholders with slow clip reveals, horizontal carousels for events and stories, and a persistent booking entry point in the header. A visitor should be able to pick a location from the header, open a full-screen menu, open a booking panel with three tabs (stay, dining, event), browse properties, scan what's on, read story teasers, and reach a contact footer — all on one page, with no routing.

## Rules

- Fictional content only. Use exactly the invented names in this specification: Saffron Quay (the group), Saffron Quay City Hotel, The Cellar Room, Saffron Quay Lakeside, and Saffron Quay Motor Lodge. Places are Port Sable and Mireille County. Never introduce a real city, real hotel, real artist, or real publication.
- All links point to `.example` addresses only (for example `https://saffron-quay.example/stay`); all email addresses end in `.example` (for example `stay@saffron-quay.example`). Never use a real domain.
- Media are labelled placeholder boxes: a flat colour field or subtle diagonal hatch, a centred monospace label naming the intended shot (for example `[ Placeholder: lakeside terrace at dusk, 16:9 ]`), and the aspect ratio preserved at every viewport. No photographic assets, no external image URLs, no icons drawn from a brand set.
- No cookie banner, consent dialog, newsletter pop-up, age gate, or marketing modal of any kind. The only overlays are the location dropdown, the full-screen menu, and the booking panel described below.
- Type by character, not by proprietary name: a geometric-humanist sans for display and body, and a monospace for eyebrows, labels, dates, and meta. Do not name or load a commercial typeface.
- Colour: use only the measured palette in §1. Do not invent additional hex values; tints are made with opacity over the cream or ink fields.
- Motion: implement only the timings in §8A. Where §8A says "not recorded", do not invent a duration — either omit the animation or use an instant state change.
- Accessibility: every interactive element is a real button or link, focus is visible, carousels are keyboard operable, overlays trap focus and close on Escape, and `prefers-reduced-motion` disables reveals, parallax, and carousel autoplay while keeping content visible.
- The page must work with JavaScript disabled as a readable document: all sections, prices, dates, and contact details present in the initial HTML, carousels degrading to a horizontally scrollable strip.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, use no others):

- Ink, near-black warm charcoal: `#222223` — body text, header text, footer field, primary buttons.
- Cream, warm off-white: `#f0eeeb` — alternating section fields, card fields, hairline separators on white.
- Jade green: `#20a556` — sparing accent: active states, small markers, one property's colour chip.
- Wine, deep burgundy: `#672b3c` — second property chip, event category accents, hover underlines in the stories rail.
- Lavender, pale periwinkle: `#b5b7d8` — third property chip, soft panel fields behind the art section.
- Pistachio, pale green: `#d5e7b5` — highlight wash behind underlined headline words and the newsletter strip.
- Coral red: `#e25856` — rare alert/accent: sold-out tags, the live-event dot, form error text.

Plain white is used in words only as the base page field and card surface; black is reserved for the deepest footer band. Do not add further hex values.

Typography by character:

- Display sans: a medium-weight geometric-humanist sans with tight letter-spacing, used at clamp sizes — hero and section headlines roughly `clamp(2.625rem, 2.14rem + 2.07vw, 4rem)`, the largest display lines up to `clamp(3rem, 2.21rem + 3.38vw, 5.25rem)`, sub-headlines around `clamp(1.625rem, 1.56rem + 0.28vw, 1.8125rem)`. Line-height near 1.0–1.1 for display, sentence case, never all-caps at display size.
- Body sans: same family, book weight, 1.0625rem base, 1.5 line-height, measure capped near 630px for intro paragraphs.
- Monospace labels: 0.625–0.75rem, uppercase, letter-spacing roughly 0.08em, for eyebrows, dates, prices, property numbers, and button micro-labels. Small UI text sits at 0.875rem.
- Headline treatment: one or two key words per section headline carry a hand-drawn-feeling underline — a thick stroke under the word whose corner radius animates (see §8A) — or a pistachio highlight wash. Eyebrows sit above headlines as a short rule plus monospace label.

Layout system: a 12-column grid on desktop with 20px gutters and 32px page margins; 4 columns, 16px gutters and margins on mobile. Buttons are pills or near-pills (fully rounded ends) at 44–50px height in the header, larger 72–120px tall block buttons for property rows. Cards and image placeholders use a small 0.25rem corner radius; circular badges are fully round. Hairlines are 1px in cream on white or ink at low opacity.

## §2 Header and location picker

A fixed header, transparent over the hero and gaining a white field with a hairline once scrolled. Left: the wordmark "Saffron Quay" in display sans, as a link to the top. Centre-left: a "Pick a location" button with a small chevron; activating it opens a dropdown panel listing, grouped by place — "Port Sable" with "Saffron Quay City Hotel" and "Weddings", then "Mireille County" with "Saffron Quay Lakeside" and "Saffron Quay Motor Lodge" — each row a link to a `.example` address, the panel field shifting colour on open (600 ms, §8A). Right: a language toggle labelled "Fr", a "Menu" button, and a filled ink "Book" pill. On mobile the header compresses to wordmark, Menu, and Book, with "Pick a location" dropping to a second row beneath. The header secondary row hides and reveals on scroll direction; its colour transitions run 400 ms.

## §3 Full-screen menu and booking panel

Menu overlay: a full-viewport ink panel that slides in with a 600 ms transform (§8A). Top row mirrors the header with a "Close" button. Body: two columns — property links grouped by place on the left (Port Sable: City Hotel, Weddings; Mireille County: Lakeside, Motor Lodge), and a stacked list on the right: About, What's On, Careers, Art Programme, Journal, Gift Cards, Contact, FAQ, Terms. Footer of the overlay: a newsletter line "Don't miss a thing" with an email field and Subscribe button, then monospace social links (Instagram, TikTok, Spotify, TripAdvisor-style review link — all `.example`). Menu links reveal with staggered word translation: 460 ms translate, 100 ms stagger between words, opacity snapping (0 ms) after a 500 ms delay (§8A).

Booking panel: opened by "Book", also a full-height overlay sliding in over 600 ms, with a "Close" button and three tabs — Hotel, Dining, Event. Switching tabs plays a 400 ms slide-in-up on the incoming panel (§8A).

- Hotel tab: "Choose a property" select (City Hotel / Lakeside / Motor Lodge), check-in and check-out date fields with the hint "Please select a valid check-in and check-out date", a "Guests (Room 1)" group with Adults and Children steppers, an "Add room" text button, and a full-width "Check availability" pill. Submitting with no dates shows the hint as an error in coral; a valid submit shows a confirmation line with the chosen property and nights, computed in-page, no network call.
- Dining tab: property select and a "Book a table" heading, date, time select in half-hour steps, party size, and a submit pill; confirmation summarises the fictional reservation.
- Event tab: contact fields (first name, last name, email, phone, company), a newsletter opt-in checkbox, event details (nature of event, location select with City Hotel / Lakeside, date, start and end time selects in half-hour steps from 12:00 AM, number of people, additional information, "How did you hear about us?" select), and a "Make an enquiry" pill. Required fields are marked with an asterisk; validation messages appear inline.

## §4 Hero — meet the properties

Full-viewport hero (minimum height one screen, at least 800px on desktop). A rotating set of three full-bleed placeholder panels, one per property, cross-fading or sliding on a timer with a thin progress bar in the call-to-action chip that fills over 200 ms steps (§8A — the progress element's transform transitions at 200 ms). Overlaid, lower-left: eyebrow "Meet Saffron Quay", then a numbered list — "01 Saffron Quay City Hotel, Port Sable", "02 Saffron Quay Lakeside, Mireille County", "03 Saffron Quay Motor Lodge, Mireille County" — each row selectable, the active row underlined and its number in jade. "Previous" and "Next" text buttons sit at the hero's lower-right. Headline words reveal with the staggered-word treatment (460 ms). A scroll cue is a small monospace "Scroll" label; no bouncing arrow unless reduced-motion safe. Hero imagery placeholders are labelled per property: `[ Placeholder: city hotel facade with neon sign at blue hour ]`, `[ Placeholder: lakeside inn lawn sloping to water ]`, `[ Placeholder: retro motor lodge pool and low roofline ]`.

## §5 Introduction and locations

Intro section on white: eyebrow "Port Sable / Mireille County", a large display paragraph — "In the heart of Port Sable and along the Mireille County shore, Saffron Quay stays blend art, music, and dining for curious travellers who like to keep things interesting." — followed by a 630px-measure body paragraph about creativity sparked by connection, and an "About us" pill button. Reveal on scroll: opacity and translate over 1000 ms with 100 ms stagger (§8A).

Locations section on cream: eyebrow and headline "Explore our locations" with "locations" underlined. Two large alternating rows. Row one, "Port Sable": a wide placeholder `[ Placeholder: downtown street, hotel entrance, cyclists passing ]`, display heading, two paragraphs about the urban core, galleries, and late-night dining, and an "Explore" link with arrow. Row two, "Mireille County": placeholder `[ Placeholder: vineyard rows and lake horizon ]`, heading, paragraphs about waterfront views, local food and wine, weddings, and slow weekends, "Explore" link. The large image block reveals with a 2000 ms clip-path wipe and a 2000 ms inner-image transform delayed 100 ms (§8A); text blocks use the 1000 ms reveal.

## §6 Discover the properties and the art programme

Properties section: headline "Discover our properties". A list of four tall block rows (72–120px), each a full-width link with a colour chip, eyebrow ("Experience Port Sable — Urban stays", "Experience Mireille County — County stays"), display name, and a "Visit …" label with arrow: City Hotel (jade chip), The Cellar Room (wine chip, the basement music venue), Lakeside (lavender chip), Motor Lodge (pistachio chip). Hovering a row fills it with its chip colour at low opacity and slides the arrow; colour and transform transitions run 400 ms, and the row's corner radius eases over 800 ms (§8A). Rows reveal with 1000 ms translate-and-opacity, staggered 100 ms.

Art section on lavender-tinted field: headline "Take your shot of art" with "art" highlighted, body copy explaining that the rotating collection turns guest rooms, dining rooms, walls, nooks, and hallways into a pop-up gallery, and a "Discover the art programme" pill. Beside the copy, a staggered collage of three placeholder boxes labelled `[ Placeholder: framed print above a hotel bed ]`, `[ Placeholder: mural in a stairwell ]`, `[ Placeholder: sculpture in the lobby window ]`, each with a monospace caption crediting an invented artist (for example "M. Okafor, Lobby Study No. 4"). Captions use the tiny-label reveal (1000 ms).

## §7 What's on, journal, and footer

What's On: headline "What's on" with a "View calendar" link and Previous/Next controls driving a horizontal carousel of event cards. Each card: placeholder image box, monospace category and date line, display title, property name, age note ("All ages"), one-sentence description, and a "View" link. Invented events, in order: "Prime Cuts — steak and half-price bottles, every Monday, $38" (Food + Drink, City Hotel); "County Wine Tours — a handpicked route through Mireille County vineyards" (Lakeside); "Golden Hour — $13 cocktails and 30% off favourite plates, daily 4–6 PM" (City Hotel); "Winter Feast at the City Hotel" (two nights, December); "Winter Feast at the Lakeside" (one night); "Winter Feast Takeout" (Lakeside). Carousel slides transition transform and opacity over 1000 ms (§8A). Prices are fictional and shown in monospace.

Journal: headline "Latest from the journal", "View all articles" link, Previous/Next, and a carousel of story cards with category eyebrow, date, title, and two-line teaser. Invented stories: "New Year's Eve in Port Sable: dinner and disco at the City Hotel"; "Celebration dining: you throw the party, we'll handle the house"; "Where to stay for the Winter Design Fair in Port Sable"; "The One-of-a-Kind craft show: shop local, stay local"; "Where to stay for the Royal Winter Fair"; "Backstage pass: a night at The Cellar Room"; "The Green Room with June Calloway of The Paper Boats"; "Where to stay during the Port Sable film festival". Card corner radius animates over 800 ms on hover/active; titles underline in wine on hover over 400 ms.

Contact and footer: a "Contact us" section — eyebrow "Reach us", the fictional address "48 Lantern Street West, Port Sable", phone "+1 (555) 014-2200", and a definition list of departments with `.example` emails: Marketing + PR `marketing@saffron-quay.example`, Hotel Sales `sales@saffron-quay.example`, Events + Venue Sales `events@saffron-quay.example`, Cellar Room Programming `programming@saffron-quay.example`. Definition terms and descriptions reveal with the 1000 ms translate treatment. Below, a seasonal band with three display words — "Gather / Unwind / Celebrate" — over a placeholder `[ Placeholder: patio string lights, long table ]` and the line "Looking for Port Sable's best hotel patio? The Quay Café: a street-level patio on Lantern Street." Footer proper on ink: property links grouped by place, utility links (About, What's On, Careers, Art, Journal, Gift Cards, Contact, FAQ, Terms and Conditions), a "Don't miss a thing" subscribe form, monospace social links, and a copyright line "© 2026 Saffron Quay Hotels". No consent or cookie-management link, banner, or dialog anywhere.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the values actually observed; anything not observed is marked "not recorded" and must not be invented. The dominant easing is a custom spring-like curve expressed as a sampled linear() function — fast initial rise, long settle: `linear(0, 0.012 0.9%, 0.049 2%, 0.409 9.3%, 0.513 11.9%, 0.606 14.7%, 0.691 17.9%, 0.762 21.3%, 0.82 25%, 0.868 29.1%, 0.907 33.6%, 0.937 38.7%, 0.976 51.3%, 0.994 68.8%, 1)`. Reuse that exact curve for every transition marked "spring curve". Reduced-motion preferences collapse all of these to instant, content-visible states (the stylesheet itself zeroes its transition variables under that preference).

| # | Trigger | Element | Effect | Duration | Easing / delay | Evidence |
|---|---------|---------|--------|----------|----------------|----------|
| 1 | Page load / hero rotation | Hero progress chip bar | Transform fill step | 200 ms | spring curve | Rendered, both viewports |
| 2 | Booking tab switch | Incoming tab panel | Slide-in-up (translate + fade) | 400 ms | spring curve | Rendered, both viewports |
| 3 | Hover / scroll state | Header items, location toggler, image inners, link colour | Colour / transform | 400 ms | spring curve | Rendered desktop; stylesheet variable |
| 4 | Menu open, headline reveal | Staggered words | Translate into place, 100 ms stagger; opacity 0 ms after 500 ms delay | 460 ms | spring curve | Rendered, both viewports |
| 5 | Menu / booking open-close | Overlay containers | Transform slide | 600 ms | spring curve | Rendered desktop |
| 6 | Location dropdown open | Dropdown panel | Background-colour shift | 600 ms | spring curve | Rendered desktop |
| 7 | Hover / active state | Card and headline-underline corner radius | Border-radius morph | 800 ms | spring curve | Rendered, both viewports (most frequent event) |
| 8 | Scroll into view | Section text, property rows, labels, contact list | Reveal translate + opacity, 100 ms stagger | 1000 ms | spring curve | Rendered, both viewports |
| 9 | Carousel advance | Event / story slides | Transform + opacity | 1000 ms | spring curve | Rendered, both viewports |
| 10 | Scroll into view | Large location image block | Clip-path wipe; inner image transform | 2000 ms | spring curve; inner delayed 100 ms | Rendered desktop |
| 11 | Reveal leave / reset | Revealed text, labels, buttons | Opacity / transform out | 360 ms | spring curve | Rendered, both viewports; stylesheet variable |
| 12 | Fast micro-interactions | Small opacity toggles | Opacity | 200 ms | linear | Stylesheet variable |
| 13 | Slow emphasis | Background-colour, transform, opacity, radius | Various | 600–800 ms | spring curve | Stylesheet variables (slow / slower steps of a 200/400/600/800/1000 ms scale) |
| 14 | Hero auto-advance interval | Hero rotation timer | Slide change cadence | not recorded | — | Not observed; choose a calm cadence or none |
| 15 | Carousel autoplay / drag physics | Event and story rails | Autoplay interval, swipe inertia | not recorded | — | Not observed |
| 16 | Parallax on scroll | Hero / image blocks | Scroll-linked translation | not recorded | — | Not isolated in capture |
| 17 | Page-load intro sequence | Whole page | Any loader or intro gate | not recorded | — | None observed; do not add one |
| 18 | Form success animation | Booking / enquiry confirmation | Confirmation entrance | not recorded | — | Not observed |

Notes: the 200/400/600/800/1000 ms scale is systematic — fast, base, slow, slower, slowest — so any additional micro-transition should pick from that scale rather than inventing a new value. Spinner and placeholder-fade artifacts that exist in generic component styles are not part of this design and must not be reproduced.

## Responsive

Desktop reference is 1440×900; mobile reference is 390×844, and both were captured successfully, so the following is observed rather than guessed. The page is long in both cases (roughly 8,400px desktop, 9,600px mobile), confirming a single-column stack on mobile rather than hidden content.

- Grid: 12 columns / 20px gutters / 32px margins on desktop; 4 columns / 16px gutters / 16px margins on mobile.
- Header: wordmark, location picker, language, Menu, Book on desktop; on mobile the location picker drops to a second row and Menu/Book stay pinned right. Header height is roughly two 44px button rows.
- Hero: full viewport height in both; the numbered property list stays overlaid lower-left, Previous/Next lower-right, type scaling via the clamp sizes in §1 rather than breakpoint jumps.
- Locations rows: image and text side by side on desktop, stacked image-first on mobile; the clip-path reveal still runs (2000 ms) on mobile.
- Property block rows: full-width at both sizes, height stepping down from the 120px desktop maximum toward 72px on mobile; eyebrow, name, and Visit label wrap without truncation.
- Carousels: multiple cards visible on desktop, one card plus a peek of the next on mobile, swipeable, with Previous/Next retained. Slide transitions remain 1000 ms on mobile.
- Menu and booking overlays: full-viewport in both; booking form fields go single-column on mobile, time selects remain native selects.
- Footer: multi-column link groups on desktop collapsing to stacked groups on mobile; subscribe form stacks input over button.
- Type: display sizes are fluid clamps, so no separate mobile headline scale is needed; monospace labels stay 0.625–0.75rem at both sizes. Nothing in the capture suggested content being removed on mobile — do not hide sections at small widths.

## What does not exist

- No cookie banner, consent dialog, or cookie-management link.
- No newsletter pop-up, exit-intent modal, age gate, or promotional overlay; the only overlays are location dropdown, menu, and booking panel.
- No real photography, real logos, real maps, or embedded third-party widgets (no booking-engine iframe, no review widget, no social embeds) — booking is an in-page fictional form.
- No prices for rooms, no availability calendar grid, no room-type listing on this page; only the event prices quoted in §7.
- No search box, no account/login, no cart, no checkout.
- No loader, preloader, or intro gate animation.
- No parallax values, autoplay cadences, or drag physics were recorded — do not present invented values as observed; §8A marks them "not recorded".
- No dark mode toggle; the ink footer and menu are fixed dark bands, not a theme.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script; a framework is permitted but not required). Structure: skip link, header, location dropdown, menu overlay, booking overlay with three tab panels, main with hero, intro, locations, properties, art, what's-on carousel, journal carousel, contact, seasonal band, footer. Use CSS custom properties for the seven palette values, the grid, and the 200/400/600/800/1000 ms transition scale, with the spring linear() curve as a single shared variable; zero the transition variables under `prefers-reduced-motion`. Reveals use IntersectionObserver adding an in-view class; staggered words are split into spans in script (with the unsplit text present for no-JS). Carousels are scroll-snap rails enhanced with Previous/Next buttons scrolling by one card. Overlays are `<dialog>`-like regions with focus trap, Escape to close, and scroll lock. Forms validate in-page and render a confirmation summary; nothing is transmitted. Placeholder boxes are divs with aspect-ratio, a flat palette field or hatch, and a centred monospace label. All links use `.example` hrefs; all emails use `.example`. Keep total weight modest: no webfont downloads beyond a system geometric sans stack and system monospace, no image assets at all.

## Verify

- Header: location dropdown opens/closes, lists both places and all properties, Escape closes and returns focus; Menu and Book overlays slide in over 600 ms, trap focus, and close via Close button and Escape.
- Booking: three tabs switch with the 400 ms slide-in-up; hotel tab rejects empty dates with the coral hint, accepts valid dates and reports the correct night count; dining and event tabs validate required fields and summarise submissions; nothing leaves the page.
- Hero: three property panels rotate, numbered list reflects the active property, Previous/Next work, progress chip animates at 200 ms steps, rotation pauses on hover/focus and under reduced motion.
- Scroll: every section reveals once at 1000 ms with 100 ms stagger; the large location image wipes via clip-path over 2000 ms; no content is invisible if scripting or observation fails.
- Carousels: Previous/Next advance one card with 1000 ms slide transitions, keyboard arrows work when focused, mobile swipe works, ends are handled without dead controls.
- Responsive: at 390×844 the header wraps as specified, all sections stack, no horizontal overflow, tap targets at least 44px; at 1440×900 the 12-column grid and 32px margins hold.
- Content audit: every name, place, price, and email is fictional; every href and email ends in `.example`; placeholder boxes are labelled; no cookie banner or pop-up exists; palette contains only the seven measured hex values; no proprietary font is named or loaded.
- Motion audit: every implemented duration appears in §8A; rows marked "not recorded" have no invented timing presented as observed; reduced-motion renders the page fully static and complete.
