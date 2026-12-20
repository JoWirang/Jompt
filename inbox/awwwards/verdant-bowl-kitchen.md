---
title: Verdant Bowl Kitchen
sourceUrl: https://www.saladproject.co.uk
siteType: Food & Drink
author: tole
tags: salad-bar, floating-pill-nav, menu-showcase, food-hero, recipe-book
---

# Verdant Bowl Kitchen

## Role

You are a front-end developer building a two-view site for Verdant Bowl Kitchen, a fictional chef-led salad bar group in the invented city of Port Ellery. The primary view is a long, bright, food-first homepage: a floating white pill navigation bar, a full-screen hero over food imagery with a huge centred headline, a menu showcase with a horizontal tab bar above a grid of bowl cards and a large stage image, then a stack of full-width feature bands — a signature-bowl feature, a cravings band for sides and drinks, a recipe-book band, a credo band, a team section, a find-us band, a newsletter band, and a black footer. The second view is a story page reached from the navigation, with the same floating pill nav and a headline-led layout. Add nothing beyond this specification: no cart drawer contents, no checkout, no account pages, no blog index, and no map embed.

## Goal

One self-contained page (plus the story view) that feels like walking into a bright, confident salad bar at lunch rush: cream ground, deep green type, white cards, oversized rounded headline lettering, and food photography carrying the colour. Every photograph is a labelled placeholder panel describing the dish in words, because no real photography or video is embedded. Motion is exact where it was measured in rendered capture: the page fades in on load, hero slides wipe upward in rotation, the floating nav panel expands and its toggle indicator slides, menu stage images and thumbnails crossfade and un-blur when a bowl is chosen, and a nutrition accordion opens smoothly. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional brand name, dish names, people, places, prices, and copy written in this prompt.
- Keep the palette to the measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Cream, white, black, and the solid deep green are described in words; food colours inside placeholder panels are described in words only.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the hero buttons' hover, for scroll-triggered section entrances, or for the newsletter submission.
- Respect reduced-motion preferences: when reduced motion is requested, show the first hero slide settled, the page fully opaque at once, the nav panel and nutrition accordion opening instantly, and menu selection changing with no fade, blur, or travel.
- All links point to in-page anchors, to the story view, or to addresses ending in .example. The contact address is hello@verdant-bowl-kitchen.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: overhead bowl of charred greens, grains, and a halved egg on a cream table".
- No banner, popup, promotional overlay, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no promotional popup even though a fading promotional layer exists on the reference page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values:

- Dark green at low alpha #1d433b1a: the measured deep-green tint used for soft fills, hairlines, and dimmed states over the cream ground.
- Pale green #dceeb0: the fresh accent field behind feature bands, selected menu states, and small highlights.
- Orange-red #d4380d: the sparing hot accent for prices, small labels, and the signature-bowl band's emphasis marks.
- Deep plum #270731: a near-black violet reserved for the darkest text moments and footer-adjacent detail.

Everything else is described in words and mixed from the values above at partial opacity: the page ground is a warm cream / off-white, cards and the floating nav pill are white, primary text and buttons are a solid deep green (the full-strength relative of the measured tint), and the footer is black. Food photography is full colour in spirit only — greens, grains, eggs, and dressings are named on placeholder labels, never painted with invented hex values.

Typography by character only, never by name. The headline face is a bold, rounded, friendly sans-serif set very large and tight, mostly in uppercase for band headings. Body copy, navigation, and card text use a smaller plain sans-serif with comfortable line height. Tabs, buttons, prices, and small labels are uppercase sans-serif with calm letter spacing. The wordmark in the pill nav is bold uppercase sans-serif. Corners are generously rounded: the nav is a full pill, cards and image panels have large soft radii, and buttons are pills.

## Floating pill navigation

A white pill-shaped navigation bar floats near the top of the viewport, inset from both edges, with a soft shadow described in words. At its left sits the wordmark "THE VERDANT BOWL" as a link home. Beside it stand two toggle controls, "ORDER" and "DISCOVER", and at the right end a language pair "EN | FR" with "EN" marked active by a permanent underline and "FR" underlined on hover. The underline itself grows in width at the measured 300 ms timing. "DISCOVER" leads to the story view; "ORDER" and "FR" are present as controls with no recorded destination beyond opening the nav panel behaviour below, so they open the panel or rest inert rather than navigating anywhere invented.

Activating a toggle expands a panel inside the pill: the panel's height animates at the measured 320 ms timing while it fades at 180 ms, and a small indicator behind the active toggle slides sideways and resizes — left position and width both at the measured 300 ms timing, its opacity settling at 200 ms. Build one panel with a short list of plain links (menu, story, find us, catering) pointing at in-page anchors or the story view; the exact panel contents were not recorded, so keep it spare and invent no prices, offers, or addresses inside it. The nav stays visible while scrolling, above all bands, at both captured sizes.

## Hero

The hero fills the first viewport: a full-bleed food image panel — labelled "Placeholder: hands tossing a large green salad in a steel bowl, leaves mid-air, bright kitchen light" — with a centred headline over it. The headline reads "FRESH, FAST, GREEN." in the huge rounded uppercase face, with the line "Chef-built bowls, chopped to order." beneath it, and two pill buttons below: "ORDER NOW" and "SEE THE MENU". Both buttons are deep green or white pills with uppercase labels; no hover colour or size change was recorded for them, so they keep their resting appearance under the pointer. "SEE THE MENU" scrolls to the menu section; "ORDER NOW" rests as a plain control with no invented destination.

The hero is not a single still: slides rotate, each incoming slide wiping upward over the previous at the measured 800 ms timing, caught repeatedly in both desktop and mobile rendered capture. Build three placeholder slides — the tossing-hands panel, "Placeholder: overhead row of finished grain bowls on a pale green counter", and "Placeholder: close crop of chopped herbs, citrus halves, and dressing being poured" — rotating with that 800 ms upward wipe, headline and buttons fixed above them. The exact rotation interval was not recorded, so choose a calm interval and do not present it as measured; pause rotation on hover, focus, and reduced motion. On load the whole page also fades in once at the measured 400 ms timing with its recorded easing, ending fully opaque.

## The menu showcase

Below the hero, on the cream ground, sits the menu. The heading reads "THE MENU" with the question "What are you craving?" beside or beneath it. A horizontal tab bar carries six uppercase tabs in order: "SIGNATURES", "CLASSICS", "BUILD YOUR OWN", "SIDES", "DRINKS", and "COFFEE & MATCHA". A tab's small dot marker and label shift colour and background position at the measured 180 ms timing when the active tab changes. Only the first tab's contents were recorded in detail, so build the signatures showcase fully and let the other tabs switch the active marker plainly with a short line such as "Full list at the counter." rather than inventing five more menus.

The showcase pairs a large stage panel with a grid of bowl cards in three columns on wide screens. The stage shows the selected bowl as a large labelled placeholder with its name and a protein line beneath; when selection changes, the stage image wrap travels and fades at the measured 240 ms timing, and the protein line fades at the same 240 ms. A row or grid of thumbnails sits with the cards: the selected thumbnail is sharp while unselected thumbnails rest blurred and dimmed, and that blur-and-dim state transitions — filter and opacity both at the measured 240 ms timing — when selection moves. This confirms the earlier static reading was a real timed state change, not a fixed style.

Build six signature cards, each a white rounded card with a placeholder image panel, an uppercase name, a one-line description, a price in orange-red, and two small pill buttons, "ADD" and "CUSTOMISE", which rest inert with no cart behaviour:

1. "THE CAPTAIN" — "Charred chicken, herbed grains, pickled onion, green goddess dressing." — £11.75. Placeholder: "sliced charred chicken over herbed grains with pickled pink onion".
2. "BANGKOK CRUNCH" — "Chilli-lime chicken, shredded cabbage, peanuts, mint." — £11.25. Placeholder: "shredded cabbage and chilli-lime chicken scattered with peanuts".
3. "HARBOUR POKE" — "Cured trout, rice, edamame, cucumber, sesame." — £12.25. Placeholder: "cured trout cubes over rice with edamame and cucumber ribbons".
4. "GREEN GODDESS" — "Avocado, little gem, cucumber, herbs, seeds." — £10.95. Placeholder: "avocado fans and little gem leaves under a pale herb dressing".
5. "SMOKE & BEET" — "Smoked beetroot, whipped feta, walnuts, honey." — £10.50. Placeholder: "deep red beetroot wedges with whipped white feta and walnuts".
6. "GOLDEN HOUR" — "Roast squash, quinoa, tahini, crispy chickpeas." — £10.95. Placeholder: "roast squash crescents over quinoa with tahini and chickpeas".

Under the stage, a nutrition toggle opens an accordion body: the body expands by grid rows and opacity at the measured 450 ms timing (a 360 ms pass was also recorded, so treat 450 ms as the opening value), the toggle's open and closed labels crossfade at 220 ms, and the toggle itself shifts background and text colour at 180 ms. Inside, show three plain fictional rows — "Energy", "Protein", "Fibre" — with modest invented values for the selected bowl, labelled as illustrative. An order pill inside the nutrition area shifts its background position and colour at 180 ms on hover and rests inert.

## Signature band — The Captain

A full-width feature band, pale green field, devoted to the signature bowl. The huge heading reads "THE CAPTAIN", with the line "The most craved bowl in Port Ellery. A captain for a reason." and a second line "Meet the Captain." beside a large placeholder panel labelled "Placeholder: the signature bowl held up to camera, dressing mid-drizzle". Keep the band typographic and confident, with the orange-red accent used only for a small label such as "SIGNATURE No. 1". No button destination was recorded here; if a button is shown it rests inert.

## Cravings band

A full-width band headed "SOMETHING FOR EVERY CRAVING", covering sides and drinks: a row of smaller placeholder panels labelled for chips, a green juice, an iced matcha, and a cookie, each with a short uppercase caption — "SEA-SALT CHIPS", "GREEN JUICE", "ICED MATCHA", "OAT COOKIE" — and small fictional prices. The band alternates the cream ground against the neighbouring pale green so the page rhythm reads band by band.

## Recipe book band

A full-width band headed "TRY THE CAPTAIN AT HOME" with the line "Our recipe book is out now." and a pill button "GET THE BOOK" that rests inert. Beside the text sits a placeholder panel labelled "Placeholder: a clothbound recipe book standing open at a salad spread, herbs scattered on the table". Invent no publisher, page count, or price for the book.

## Credo band

A two-column band headed "OUR CREDO" with the line "Good ingredients. Good people. Good energy." set large in one column and a placeholder panel in the other, labelled "Placeholder: market crates of leafy greens and citrus at dawn". Keep the copy to that recorded shape — three short declarations — and add no manifesto paragraphs.

## Team section

A two-column section headed "THE TEAM" with the line "More than a salad bar." and a grid of four placeholder portrait panels with fictional first names and roles only: "Mara — Head of Kitchen", "Jonas — Dressings", "Priya — Counter Lead", "Tom — Greens Buyer". Portraits are labelled placeholders, for example "Placeholder: portrait of a chef in a green apron holding a mixing bowl"; invent no biographies.

## Find-us band

A full-width band headed "THERE'S ALWAYS TIME FOR GOOD FOOD" with the line "Find us at one of our counters across Port Ellery." Below it, three location cards in a row — "North Market", "Harbour Steps", and "Old Library Quarter" — each a white rounded card with a placeholder storefront panel, the quarter name, and plain opening hours such as "Mon–Sat, 10:30–21:00". A measured stylesheet entrance for location cards exists (400 ms and 350 ms variants with the recorded easing), but it was not caught firing in rendered capture, so cards may rise-and-fade on scroll at 400 ms or simply rest visible; do not invent a different timing. Invent no street addresses or phone numbers; a card may carry the .example contact address.

## Newsletter band

Above the footer, a newsletter band headed "GET THE VERDANT BOWL IN YOUR INBOX" with the line "Join the list for new bowls, offers and openings.", an email field, and a pill button "JOIN THE LIST". The signup was never submitted on the reference page and no submission behaviour was recorded, so the field renders inert: no success message, no validation theatre, no stored address. The contact address hello@verdant-bowl-kitchen.example may appear as plain text nearby.

## Footer

A black footer with white text. It carries the line "©2026 Verdant Bowl Kitchen" and two loose columns of plain links: "Download App", "Order Pick-Up", "Visit Us", "Allergens & Nutrition", "Browse Menu", "Catering", "FAQs", "Our Story", "Journal", and "Merch". Only "Our Story" leads anywhere — to the story view; the rest point at in-page anchors or rest inert, with no invented destinations. No social icons with real brand marks; if socials are shown, use plain text labels pointing at .example addresses.

## Story view

The second view keeps the same floating pill nav and black footer, with a headline-led layout on the cream ground. It opens with the headline "We think fast food should be real food. So that is what we make." set large, followed by the heading "Curating the city's best bowl.", then an uppercase band heading "CHEF-BUILT COMBINATIONS, MADE FRESH TO ORDER" over a placeholder panel labelled "Placeholder: a long counter of chopped vegetables in steel trays, tongs resting across". Then the line "Raise the bar with us." as a recruitment-flavoured band with no form, then "Beyond bowls, shop our lifestyle pieces." over three small placeholder panels for a cap, a tote, and a dressing bottle, and a pill button "TRY OUR BOWLS" that rests inert or returns to the homepage menu anchor. No further sections, timelines, or founder letters.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 7,778 started animations and the mobile capture at 390 by 844 recorded 1,842, on pages roughly 4,944 px and 5,311 px tall respectively, with no errors. The headline findings overturn the older static reading of this page: the hero genuinely rotates with an 800 ms upward wipe (caught 18 times on desktop, 15 on mobile), the floating nav panel expands at 320 ms with a sliding 300 ms toggle indicator, menu thumbnails transition their blur and dimming at 240 ms rather than resting in a fixed state, and a nutrition accordion opens at 450 ms. The great majority of raw events are border-colour transitions on menu stage elements repeating during capture; they are summarised in one row and need no separate build effect. A slow 30,000 ms ambient drift, a 320 ms menu stack-in, and location-card entrances exist as measured stylesheet values but were not caught firing in rendered capture, so they are listed as stylesheet-only. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Whole page | Page fades in once, ending fully opaque, fill both | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Auto / rotation | Hero slides | Incoming slide wipes upward over the previous; headline and buttons stay fixed; rotation interval not recorded | 800 ms | cubic-bezier(0, 0, 0.3, 1) |
| Click | Floating nav panel | Panel height expands and collapses inside the pill | 320 ms | cubic-bezier(0.4, 0.14, 0.3, 1) |
| Click | Floating nav panel | Panel fades as it expands | 180 ms | ease |
| Click | Nav toggle indicator | Indicator slides sideways and resizes behind the active toggle (left and width) | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Nav toggle indicator | Indicator opacity settles | 200 ms | ease |
| Hover | Language toggle underline | Underline grows in width; active language keeps a permanent underline | 300 ms | cubic-bezier(0.32, 0.24, 0.15, 1) |
| Click | Menu stage image wrap | Stage image travels and fades when selection changes | 240 ms | cubic-bezier(0, 0, 0.3, 1) |
| Click | Menu thumbnails | Unselected thumbnails blur and dim; selected thumbnail sharpens (filter and opacity) | 240 ms | cubic-bezier(0, 0, 0.3, 1) |
| Click | Stage protein line | Protein line fades on selection change | 240 ms | cubic-bezier(0, 0, 0.3, 1) |
| Click | Menu tabs | Tab dot and label shift colour and background position on active change | 180 ms | ease |
| Click | Nutrition accordion body | Body expands and collapses by grid rows and opacity; a 360 ms pass was also recorded | 450 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Click | Nutrition toggle labels | Open and closed labels crossfade | 220 ms | cubic-bezier(0, 0, 0.3, 1) |
| Hover / click | Nutrition toggle and order pill | Background, background position, and text colour shift | 180 ms | cubic-bezier(0, 0, 0.3, 1) |
| Click | Side drawer inner | Drawer content travels; build no drawer contents beyond a plain panel if used at all | 200 ms | cubic-bezier(0, 0, 0.3, 1) |
| State change | Menu stage borders | Border colours transition on stage image and list items; summarised, no separate effect to build | 320 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Load (continuous) | Ambient images | Slow ambient drift, looping; stylesheet value only, not caught in rendered capture — optional, and off under reduced motion | 30000 ms | linear |
| Click | Menu showcase stack | Stack animates in when a tab becomes active; stylesheet value only, not caught firing | 320 ms | cubic-bezier(0, 0, 0.3, 1) |
| Scroll | Location cards | Cards animate in, fill both; stylesheet values only, not caught firing — resting visible is acceptable | 400 ms / 350 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | "ORDER NOW" / "SEE THE MENU" | No clearly visible colour or size change recorded; keep resting appearance | not recorded | not recorded |
| Scroll | Page sections | No obvious section fade or slide recorded beyond the rows above | not recorded | not recorded |
| Submit | Newsletter signup | Never submitted; field renders inert | not recorded | not recorded |
| Auto | Hero rotation interval | Slides rotate, but the pause between wipes was not recorded; choose a calm interval without claiming it as measured | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, with the page roughly 4,944 px tall on desktop and 5,311 px on mobile — a long scrolling page at both sizes, taller and more stacked on mobile. The floating pill nav stays inset and visible at both sizes, wordmark left, toggles and language pair right, with controls comfortably tappable on mobile. The hero headline stays centred over the slide at both sizes, stepping down in size on narrow screens without wrapping awkwardly. The menu tab bar scrolls horizontally within itself on narrow screens rather than wrapping or widening the page; the card grid moves from three columns on wide screens to fewer, stacked columns on mobile, and the stage panel sits above the cards. On mobile the showcase slides themselves were caught travelling and fading at 350 ms, so selection changes on narrow screens may use that 350 ms slide timing in place of the 240 ms desktop stage timing. Two-column bands — credo, team, book, signature — stack into one column on narrow screens with the placeholder panel after the text. Location cards stack vertically. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal menu or nutrition content.

## What does not exist

- No consent or cookie banner, floating consent icon, promotional popup, award badge, or chat widget anywhere — including no promotional overlay, despite a fading promotional layer on the reference page.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only, and no video element in the hero.
- No cart, checkout, account, or ordering flow behind "ORDER NOW", "ADD", or "CUSTOMISE"; those controls rest inert.
- No invented menus behind the five unrecorded tabs beyond a plain counter line.
- No newsletter submission, success state, or stored email address.
- No street addresses, phone numbers, publisher details, or biographies; .example contact only.
- No hover effect invented for the hero buttons, and no scroll-triggered section entrances beyond the stylesheet-only location-card row.
- No ambient drift under reduced motion, and no hero rotation while the hero is hovered, focused, or reduced motion is requested.

## Build

One self-contained page plus the story view, with semantic landmarks: the floating pill navigation as a header, a main element holding the hero, menu showcase, and feature bands in the recorded order, the newsletter band, and the black footer. Custom properties for the four measured hex values, with cream, white, black, and solid deep green carried as named word-described values mixed from them; transform, opacity, filter, and grid-template-rows for all animation, with the measured durations from the motion table applied exactly. Hero rotation wipes slides upward at 800 ms and pauses on hover, focus, and reduced motion. Menu selection moves the stage image, protein line, and thumbnail blur/dim states together at 240 ms (350 ms slide timing on narrow screens), tabs update their dot and label at 180 ms, and the nutrition accordion opens at 450 ms with its labels crossfading at 220 ms. The nav toggles expand the panel at 320 ms while the indicator slides at 300 ms, with aria-expanded kept honest and Escape closing the panel. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because the first hero slide, the full menu, and all bands are present in their final state.

## Verify

Check the finished page against this prompt: a floating white pill nav with "THE VERDANT BOWL", "ORDER", "DISCOVER", and "EN | FR", its panel expanding at 320 ms and indicator sliding at 300 ms; a full-screen hero with "FRESH, FAST, GREEN.", "Chef-built bowls, chopped to order.", and resting "ORDER NOW" / "SEE THE MENU" buttons over three placeholder slides wiping upward at 800 ms, with the page fading in once at 400 ms; a menu headed "THE MENU" with six tabs, six signature cards with fictional names, descriptions, and prices, a stage panel and thumbnails whose blur, dim, travel, and fade all run at 240 ms, and a nutrition accordion opening at 450 ms; the bands in order — "THE CAPTAIN", "SOMETHING FOR EVERY CRAVING", "TRY THE CAPTAIN AT HOME", "OUR CREDO", "THE TEAM", "THERE'S ALWAYS TIME FOR GOOD FOOD" with three location cards, the inert newsletter band, and the black footer with only "Our Story" leading to the story view; the story view with its recorded headline shape and no extra sections; only the four measured hex values anywhere, with food colours carried by words on placeholder labels; no external media, no real brand, dish, people, or place names, no addresses other than .example; no consent banner or promotional popup; and reduced-motion mode showing everything settled with no wipe, drift, or travel.
