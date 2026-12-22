---
title: Wayfarra Travel
sourceUrl: https://xplore-travel.webflow.io/
siteType: Travel & Hotels
author: tole
tags: travel-agency, tour-packages, destinations, testimonials, dark-green
---

# Wayfarra Travel

## Role

You are a front-end developer building the website of Wayfarra Travel, a fictional tour and travel agency. The site has two views. The homepage is the primary build: a slim top navigation with a booking button, a centred hero with a small eyebrow line and a very large mixed-style headline, a row of five tour package cards, a values section with four belief items beside a photograph panel, a picture-gallery section, a traveller-stories testimonial area with arrow controls, a closing call-to-action with a short enquiry form, a static row of partner marks, and a dark footer with a newsletter field. The second view is an about page reached from the navigation: an intro statement, mission and vision blocks, a team strip, a services list, a destinations band, two assurance blocks, a closing invitation, and the same footer. No real photography is loaded anywhere: every image area is a labelled placeholder panel in a flat landscape tone, and no video or audio element exists.

## Goal

The site should feel like the first page of a well-made travel brochure: bright, confident, and easy to skim. A mostly white ground carries black text, light grey cards, and pale grey bands, while a deep green-teal anchors the destination band and the footer so the page keeps returning to one calm, outdoorsy colour. The hero headline does the persuading, set enormous and centred with selected words switched into an italic serif so the line reads like a poster rather than a paragraph. Package cards present their prices plainly, with no fine print and no urgency tricks. The values section slows the pace with four short belief statements, the gallery lets pictures breathe, and the testimonial area puts traveller voices in a dark quote card beside a photograph. Motion is deliberately quiet: everything rests settled and readable, the only measured movement is the narrow-screen navigation panel sliding in, and the testimonial arrows swap quotes instantly rather than performing.

## Rules

- Use only the fictional agency name, package names, places, prices, people, and copy in this prompt. Invent no further tours, prices, dates, ratings, or contact details.
- Keep the palette to the measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- Both views render immediately in their final visible state. No blank first paint, no loading screen, and no scroll fade or rise is built.
- The testimonial arrows and dots work, but they swap the quote instantly; no slide timing was recorded, so no sliding animation is built.
- Package cards and the hero button show no hover change. Do not add hover lift, zoom, shadow growth, or colour swaps anywhere they are not specified.
- The partner-mark row rests static. No sideways drift is built, because its timing was not recorded.
- Navigation items other than the home and about view switches, the booking button, the package buttons, the gallery panels, the partner marks, and the footer links are inert and navigate nowhere. The enquiry form and newsletter field accept typing but submit nothing.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Only a small family of measured colours was recorded for this site, all of them muted blues and blue-greys:

- `#3b79c3` — a mid travel blue, used sparingly for small links, small labels, and fine highlights against the white ground.
- `#5d6c7b` — a slate blue-grey, used for secondary text, captions, and quiet meta lines such as durations and locations.
- `#758696` — a paler blue-grey from the same family, used for the quietest captions, placeholder labels, and hairline details.

Everything else is a colour word, never a further hex value. The page ground is mostly white with black text. Cards are light grey and alternating page bands are pale grey. The destination band on the about view and the footer on both views are a deep green-teal, named in words only because no measured value for that colour was recorded; it is dark enough to carry white text comfortably and reads as forest green leaning toward teal. The testimonial quote card is likewise dark, either the same green-teal family or near-black, with white text. Placeholder panels use flat landscape tones described in words: sea blue, lagoon green, sand, warm stone, soft sage, and slate, so a row of panels still suggests coast, jungle, and mountain without loading a single photograph. Buttons are solid dark green-teal or black with white lettering, or white with dark lettering on dark bands. There are no gradients anywhere; every field is flat.

Type works in three voices. The display voice is a bold, slightly rounded sans-serif used at very large size for the hero headline, large for section headings, and medium for card titles. The accent voice is an italic serif that appears inside display headlines, replacing selected words so a heading alternates between upright bold sans and flowing italic serif within the same line; it is a seasoning, never the main voice, and it never appears in body copy. The working voice is a plain sans-serif at small size for body copy, card details, form labels, and footer columns. Eyebrow labels and small section kickers are small, uppercase, and letter-spaced. Prices are bold and larger than the card text around them. Corners are gently rounded on cards, panels, and buttons, with no heavy shadows; separation comes from the grey grounds and the dark bands, not from elevation.

## Header

A slim header sits at the top of both views on the white ground. On the left is the wordmark "Wayfarra" in bold dark lettering with a small abstract mark beside it, drawn as a plain shape with no extra lettering. In the centre are four navigation items in a row: "Home", "About", "Packages", and "Stories", set in small plain lettering. On the right is a single solid button reading "Book Now". The header is plain: no search field, no language switcher, no phone number, and no secondary row. "Home" and "About" are the working view switches; "Packages", "Stories", and "Book Now" are inert, and clicking them does nothing and navigates nowhere. Hovering any header item produces no recorded change, so labels rest as they are, with no underline sweep, colour swap, or rolling-text effect claimed. On wide screens the header does not shrink, stick, or change shape on scroll; it scrolls away with the page like ordinary content. On narrow screens it collapses to the wordmark and a burger button that slides the navigation panel in from the right, as described under Responsive.

## Hero

The homepage opens centred on the white ground. A small uppercase eyebrow line reads "The best place to start your adventure". Beneath it, the headline is set enormous across several centred lines, alternating the bold display voice with italic serif words: "Set out on a *journey*, not *just* destinations, with *our trips.*" The italic words are the emotional ones, and the line breaks fall so each short phrase gets its own breath. Under the headline, one sentence of plain body copy reads: "Open the door to different cultures, wide landscapes, and journeys that stay with you long after you come home." A single solid button reading "Explore Now" sits beneath the sentence; it is inert and navigates nowhere, and hovering it changes nothing.

Below the button stretches a wide hero photograph area, rendered as a labelled placeholder panel in a flat sea-blue and lagoon-green tone, for example "Hero panel: coastline and islands in morning light". The panel spans most of the page width with gently rounded corners. Nothing in the hero moves: no parallax, no slow zoom, no headline reveal, and no load choreography of any kind, because none of that timing was recorded. The hero is complete the moment the page paints, headline fully opaque and button ready, even though it never leads anywhere.

## Must-experience packages

The packages section opens with a large heading that mixes the two display voices: "Must *experience* packages". A short paragraph beneath it reads: "Hand-built journeys that put you inside the places you came to see, not just in front of them." A button reading "See all Packages" sits with the heading block; it is inert.

Five package cards stand in a row, each a light grey card carrying a labelled placeholder photograph panel at the top, a destination name in bold, a small slate meta line, and a bold price. The five cards read:

- "Coral Bay", "7 days, 6 nights", "$799", panel labelled "Package panel: reef and white sand"
- "Lantern Coast", "6 days, 5 nights", "$1199", panel labelled "Package panel: harbour lights at dusk"
- "Pearl Atolls", "5 days, 4 nights", "$999", panel labelled "Package panel: lagoon and palm shade"
- "White Cliff Isles", "4 days, 3 nights", "$599", panel labelled "Package panel: white villages above the sea"
- "Highpine Alps", "8 days, 7 nights", "$899", panel labelled "Package panel: snow ridge and pine forest"

The cards rest statically. Hovering a card produces no visible change: no lift, no photograph zoom, no price emphasis, and clicking a card does nothing. No ratings, review counts, discount badges, or departure dates appear on any card; name, duration, price, and panel are the whole card.

## Our beliefs

The next section pairs words with a photograph. Its heading again mixes voices: "Our true *beliefs* for *your* benefit". A paragraph beneath reads: "These beliefs are not decoration. They are the foundation under every journey we plan, from the first route sketch to the last transfer home." Beside or below the heading block sits a tall labelled placeholder panel, for example "Beliefs panel: guide and travellers on a ridge path".

Four belief items follow, each a small icon panel in a flat tone beside a bold title and two lines of plain copy:

- "Traveller First" — "Your pace, your interests, and your comfort steer every itinerary we build."
- "Gentle Footprints" — "We plan routes that respect the places we visit and leave them as we found them."
- "Real Encounters" — "Local hosts, working kitchens, and unscripted hours, not staged performances."
- "Guides Who Know" — "Every journey is led by people who know the ground and love showing it."

The items alternate light and dark card treatments in a loose grid, white or pale cards beside near-black ones, so the section has a chequered rhythm without any extra colour. Nothing here is clickable, and nothing animates on arrival, on scroll, or on hover.

## Journey in pictures

A quieter section follows, headed "Our journey in pictures" with the line "See what makes each journey with us feel different." beneath it. A row or loose grid of labelled placeholder panels in landscape tones carries the section: coast, market street, mountain pass, desert road, and harbour at dawn, each labelled in plain words at partial opacity, for example "Gallery panel: market street in warm light". The panels are stills, not a slideshow; there are no arrows, no autoplay, no captions beyond the panel labels, and clicking a panel does nothing. The section exists to let the page breathe between the beliefs and the traveller stories.

## Traveller stories

The stories section opens with the heading "Real *stories* from travellers". Below it, a two-column area pairs a dark quote card on the left with a labelled photograph panel on the right, for example "Stories panel: traveller laughing at a harbour cafe". The quote card carries a large quotation mark, one traveller quote in white text, and the speaker's name and home place in smaller lettering. Five quotes rotate through the card:

- "Their care for travellers is obvious in every detail. If you want a journey beyond the ordinary, go with them." — Amara Lindqvist, North Harbour
- "An adventure I will never forget. The stays were superb and the route was planned to perfection." — Diego Ferreira, Porto Vale
- "The range of destinations and the steady, thoughtful service make them my first call for every trip." — Sofia Marchetti, Bellano
- "They opened up the culture and the landscape in a way I could never have managed alone." — Jonas Keller, Highpine Town
- "Every day felt considered, from the guides to the smallest transfer. I came home already planning the next one." — Mei-Lin Chao, Coral Bay

Arrow controls and small dots sit with the card. Clicking an arrow or a dot swaps the quote instantly, with no sliding, fading, or scaling, because no transition timing was recorded. The photograph panel does not change with the quote. No star ratings, company logos, or job titles accompany the names; name and home place stand alone.

## Ready to embark

The closing section is headed "Ready to *embark* on a *new* journey?" with a paragraph beneath: "Do not let the trip you keep imagining stay imaginary. Tell us where you want to go, and we will shape the journey around you." A short enquiry form follows: two fields side by side labelled "Your name" and "Your email", one wide field labelled "Where do you want to go?", and a solid button reading "Send Enquiry". The fields accept typing, but the button submits nothing, shows no confirmation, and navigates nowhere; no success or error message exists in this build.

Beneath the form, a quiet line reads "Trusted by our partners and brands", above a static row of six plain partner marks, each a simple wordmark-style label in muted slate lettering: "Northwind Air", "Harbour Hotels", "Trailhead Gear", "Atlas Rail", "Seabreeze Ferries", and "Summit Insurance". The row rests exactly as composed, cropped calmly by the page margins if needed; no sideways drift is built, because its timing was not recorded, and the marks are inert.

## Footer

The footer is a deep green-teal field with white text. It opens with the wordmark "Wayfarra" and the line "Wayfarra is a tour and travel agency that creates journeys you will retell for years." A newsletter block follows with the lines "Stay up to date on the latest from Wayfarra." and "Subscribe to our newsletter.", an email field with the placeholder "Enter your email", and a button reading "Subscribe". The field accepts typing; the button submits nothing and shows no confirmation.

Three columns of small plain links sit beside or below the newsletter block. The first is headed "Explore" and lists "Home", "About", "Packages", and "Stories". The second is headed "Company" and lists "Our Team", "Careers", "Press", and "Contact". The third is headed "Follow" and lists "Photo Feed", "Travel Journal", "Social Page", and "Short Posts". Every item is inert and navigates nowhere, and hovering changes nothing. The footer closes with the contact line "hello@wayfarra.example" and the copyright line "© 2026 Wayfarra Travel. All rights reserved." There is no address block, no map, and no back-to-top control.

## About view

Opening "About" replaces the homepage with the about view, keeping the same header and the same dark footer. The view opens with a small eyebrow reading "About Company" above a large mixed-voice statement: "Discover the world with Wayfarra, where adventure meets comfort." A short paragraph beneath reads: "We are a small team of route planners, guides, and storytellers who believe a journey should feel personal from the first message to the last mile."

Mission and vision follow as two stacked blocks. "Our Mission" carries the line "To make remarkable places feel reachable, personal, and gently paced for every traveller." "Our Vision" carries the line "A world where travel leaves people, and places, better than it found them." A team strip headed "Our team" shows four labelled portrait panels with names and roles: "Elena Voss — Founder", "Marcus Hale — Head of Routes", "Lena Nair — Lead Guide", and "Tomás Rivera — Traveller Care". No biographies or social links accompany them.

A services block headed "Our services" lists four plain items: "Tailored itineraries", "Guided small-group journeys", "Honeymoon and celebration trips", and "Corporate retreats". A deep green-teal destinations band headed "Destinations" carries five destination cards as labelled panels: "Coral Bay", "Lantern Coast", "Pearl Atolls", "White Cliff Isles", and "Highpine Alps", with an inert "See all" button. Two assurance blocks follow: "Best Price Guarantee" with the line "Find the same journey for less within a week of booking and we will match it.", and "Exceptional Traveller Care" with the line "A real person on call from the day you book until the day you are home." The view closes with the heading "Ready to start your next adventure?" and an inert "Travel with Us" button above the shared footer. The "Home" navigation item or the wordmark returns to the homepage instantly, with no page transition.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Two rendered captures were taken at 1440 by 900 and 390 by 844, on pages roughly 5,312 and 6,712 pixels tall respectively, and the pair was repeated with identical results. The desktop capture recorded no started animations at all across load, stepwise scrolling, a hover pass over links, buttons, and cards, and a click pass; the mobile capture recorded exactly one started animation, the navigation panel sliding in. No infinitely looping animation appeared in either capture, and no errors were recorded. That single mobile event is the only measured movement on the site: a transform transition of 400 ms with a plain ease, carrying the panel from off-screen right to flush. Everything the older reading described — sections fading in on scroll, a sliding testimonial carousel, hover changes on cards — started nothing in the rendered captures, so none of it is built with an invented timing; those elements rest settled or swap instantly. Measured stylesheet durations of 100 ms, 300 ms, and 800 ms exist in the site styles, along with a spin keyframe, but none of them appeared in the rendered captures tied to a visible element, so they are not built as separate effects and no spinner exists in this build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Mobile navigation slide | Tap | Navigation panel on narrow screens | Panel slides in from the right edge and settles flush; closing reverses the slide | 400 ms | 0 ms | ease | not recorded |
| Scroll fade and rise of sections | Scroll | Page sections | Described in the older reading as a slow fade and slide on entry; nothing started in the rendered captures, so sections render in their final visible state | not recorded | not recorded | not recorded | not recorded |
| Testimonial quote change | Click (arrow or dot) | Quote card | The quote swaps instantly in place; no slide or fade timing was recorded | not recorded | not recorded | not recorded | not recorded |
| Package card hover | Hover | Package cards | No visible change in the hover pass or the older reading; cards rest unchanged | not recorded | not recorded | not recorded | not recorded |
| Hero and header hover | Hover | "Explore Now" button, navigation items, booking button | No visible change recorded; labels and buttons rest as they are | not recorded | not recorded | not recorded | not recorded |
| Partner row drift | Load, continuous | Partner-mark row | The row of marks is composed wider than its container, suggesting drift, but no timing was recorded and nothing started, so the row rests static | not recorded | not recorded | not recorded | not recorded |
| Hero panel movement | Load, scroll | Hero photograph panel and headline | No parallax, zoom, or reveal started in either capture; the hero rests complete from first paint | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the mobile navigation panel appears and disappears without sliding, and everything else already rests in its final state.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The build keeps a single-column flow that holds up at narrow widths: the hero headline scales down while staying enormous and centred with its italic words intact; the five package cards stack in reading order, each keeping its panel, name, duration, and price; the beliefs grid stacks title above copy; the gallery panels wrap into a single column; the stories area stacks the dark quote card above its photograph panel, with arrows and dots still reachable; the enquiry form fields stack full width; the partner row wraps or crops calmly without drifting; and the footer's newsletter block and three columns stack above the copyright line. On the about view, the mission and vision blocks, team panels, services list, destination cards, and assurance blocks stack in order, with the green-teal band staying full width. The one verified narrow-screen behaviour is the header: at 390 wide it collapses to the wordmark on the left and a burger button on the right, and tapping the burger slides the navigation panel in from the right over 400 ms with a plain ease, the panel starting off-screen to the right and settling flush; tapping again, or choosing "Home" or "About", slides it back out. Nothing else is hidden on narrow screens, and no content exists at one size that is absent at the other.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all photography is still labelled placeholder panels, and the hero has no play button or video behaviour.
- No blank first paint and no loading screen; both views render immediately in their final visible state, with no spinner despite a spin keyframe existing in the measured styles.
- No scroll fade or rise, no hero parallax or zoom, and no headline reveal; those timings were not recorded, so the sections rest settled.
- No testimonial sliding or fading; arrows and dots swap the quote instantly.
- No hover effect on package cards, buttons, navigation items, gallery panels, partner marks, or footer links.
- No partner-row drift; the row of marks rests static.
- No working booking, checkout, enquiry submission, or newsletter submission; "Book Now", "Explore Now", "See all Packages", "See all", "Send Enquiry", "Subscribe", and "Travel with Us" are all inert, and no confirmation or error message exists.
- No ratings, review counts, discount badges, departure dates, maps, address block, or back-to-top control anywhere.
- No further hex colours beyond the measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the about view, switching between them when "Home", "About", or the wordmark is activated, instantly, with no page transition. Use the three measured blue and blue-grey values exactly as given, colour words for everything else, and keep the deep green-teal of the destination band and footer as a named colour word rather than a hex value. Set headlines in a bold, slightly rounded sans-serif with selected words switched into an italic serif, body copy and captions in a small plain sans-serif, and eyebrow labels small, uppercase, and letter-spaced. Render every image area as a labelled placeholder panel in a flat landscape tone with its label centred at partial opacity and gently rounded corners. Implement only the recorded motion: on narrow screens, the navigation panel sliding in from the right over 400 ms with a plain ease, and the testimonial arrows and dots swapping quotes instantly. Keep every other element settled in its final state — hero complete at first paint, package cards static under the pointer, partner row still, forms accepting typing but submitting nothing — and honour reduced motion by showing and hiding the navigation panel instantly.

## Verify

Check that the header carries the wordmark, "Home", "About", "Packages", "Stories", and one "Book Now" button; that the hero shows the eyebrow, the enormous mixed-voice headline with its italic words, the single sentence, the inert "Explore Now" button, and the wide labelled panel; that the five package cards show their names, durations, and prices in order with no hover change; that the beliefs section carries its heading, paragraph, photograph panel, and four belief items; that the gallery panels and the stories section follow, with arrows and dots swapping the five quotes instantly beside the photograph panel; and that the closing enquiry form, the static partner row, and the dark green-teal footer with its newsletter field, three inert columns, example email, and copyright line close the homepage. On the about view, check the intro statement, mission and vision, the four team panels, the services list, the green-teal destinations band with its five cards, the two assurance blocks, and the closing invitation above the shared footer, with "Home" returning to the homepage. At a narrow width, check that the burger slides the navigation panel in from the right over 400 ms and back out again. Confirm no banner, video, audio, extra hex colour, hover effect, scroll reveal, testimonial slide, partner drift, form submission, or invented copy appears anywhere.
