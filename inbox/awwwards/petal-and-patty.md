---
title: Petal & Patty
sourceUrl: https://www.dashburger.ie/
siteType: Food & Drink
author: tole
tags: burger-restaurant, pink-loader, hero-zoom, menu-page, locations
---

# Petal & Patty

## Role

You are a front-end developer building a homepage and a menu view for Petal & Patty, a fictional smash-burger restaurant with two small locations. The design is loud, pink, and photographic: a pale-pink loader screen with a large serif percentage, a simple navigation row, a full-bleed hero photograph with the restaurant name set huge in pale pink across its lower edge, a very large condensed heading about the craft of smashing, a three-column photo row, two story sections (one light, one dark), a dark full-bleed photo band carrying the name in large pink italic letters above six rounded photo cards, a locations section with two tall photographs, and a black footer with a giant pink italic wordmark. The second view is the menu: a full-bleed griddle photograph, stacked menu lists with prices, an order call to action, and the same two locations. Add no login, no checkout, no booking flow, no blog, and no further pages.

## Goal

One self-contained build that feels like a confident neighbourhood burger joint with a fashion-shoot colour palette. Pale pink and a warm off-white carry the quiet areas, black carries the text and the footer, a deeper saturated pink (described in words, with no hex value) carries the buttons and the italic wordmarks, and dark green and dark teal appear only in the navigation. Headings are very large, tall, condensed, and heavy; the wordmark is slanted and heavy; body copy is small and plain. Motion is concentrated at load: the loader number fades in, the desktop header drops in from far above, an overlaid hero image zooms in from small, and the hero photograph itself zooms slowly and continuously. A small flashing accent blinks on desktop, and a custom cursor disc grows over links. No scroll-triggered reveal was recorded, so every section below the hero simply rests in its final state.

## Rules

- Use only the fictional brand, copy, menu items, prices, place names, and contact details written in this prompt. Invent no further menu items, locations, opening hours, testimonials, or story copy; where copy was not recorded, the section is built with headings and placeholder boxes only.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The deeper saturated pink of the buttons and italic wordmarks, the bright blue of some navigation links, and the warm browns of the food-photography placeholders are described in words only and mixed from the measured colours.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- The loader percentage count has no recorded interval, and the moment the loader leaves has no recorded timing. Build the loader as a first full-screen section that the visitor scrolls past, showing the percentage settled at "100%", rather than inventing a counting speed or a dismissal delay.
- No scroll-triggered fade or slide-up is built. A full stepwise scroll with hovering at each step recorded no such animation starting on either viewport, so sections render settled.
- Respect reduced-motion preferences: when reduced motion is requested, show the header, hero, and every section settled at once, stop the hero zoom and the flashing accent, and restore the ordinary pointer with no custom cursor disc.
- All links point to in-page anchors, to the menu view, or to addresses ending in .example. The contact address is hello@petalandpatty.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero photograph, guest biting a cheeseburger against a pink tiled wall".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale pink #F3C0DB: the loader ground, the fixed glow circle, and the hovered state of the custom cursor disc.
- Softer pale pink #F2D1E2: the huge hero wordmark and the palest pink panels.
- Warm off-white #F9F6F0: the page background behind the intro area and the large condensed heading.
- Dark green #007518: one navigation accent tone.
- Dark teal #2A393C: the "Order Now" navigation item and the dark story section ground, deepened toward black in words where needed.
- Black #000000: primary text, the loader percentage, the dark photo band, and the footer ground.
- White #FFFFFF: the plain page areas and light card faces.

Colour beyond these values is described in words only. The buttons and the large italic wordmarks use a deeper, more saturated pink mixed from the pale pinks; some navigation links use a bright blue; the food-photography placeholders use warm browns, tans, and salmon tones; map thumbnails use a light grey. The overall impression is a pale-pink and off-white page, black condensed type at very large sizes, saturated pink punctuation, dark photographic bands, and a black footer.

Typography by character only, never by name. Headings are set in a very large, tall, condensed, heavy sans-serif, tight enough that a short heading fills the width of the page. The restaurant name, where it appears as a wordmark, is set in a slanted, italic, heavy sans-serif at enormous sizes. The loader percentage is a large black serif numeral. Navigation, body copy, menu items, and prices use a small, plain, neutral sans-serif, with menu category headings and statement lines in uppercase. There is no monospace anywhere in the visible design.

## Loader screen

The page opens with a full-screen pale-pink section in #F3C0DB. Centred on it stands one very large black serif percentage, settled at "100%", with a small descriptive label beneath it reading "Placeholder: loading screen, percentage settled at 100%". The number fades in on load with the measured timing in the motion table. No counting sequence is built, because no counting interval was recorded, and the screen does not slide, fade, or dismiss itself on a timer, because no dismissal timing was recorded; it is simply the first screen, and scrolling moves past it into the navigation and hero.

## Navigation

Beneath the loader screen stands a navigation row on a pale ground. It carries five items in small plain text: "Menu", "About", "Friends", "Journey", and "Order Now", with the wordmark "PETAL & PATTY" placed at the right of the row as a build decision, since its exact position was not pinned down. "Order Now" is set in dark teal #2A393C, with dark green #007518 as the neighbouring accent tone; the remaining items are rendered in a bright blue described in words, as a build decision, because exactly which links carried the blue was not pinned down. "Menu" leads to the menu view; "About", "Friends", "Journey", and "Order Now" are static and inert, because their destinations were not verified. On the menu view, "Menu" is underlined. On desktop the header arrives with the long drop-in recorded in the motion table; on mobile no header entrance was recorded, so the header rests settled. A small flashing accent dot sits beside "Order Now" on desktop as a build decision for the recorded blinking element, whose exact placement was not recorded; it does not appear on mobile, where no blinking element was recorded.

## Hero

The hero is a full-bleed photograph placeholder, labelled "Placeholder: hero photograph, guest biting a cheeseburger against a pink tiled wall", in warm pink and brown tones mixed in words. Across its bottom edge, overlapping the photograph and the ground below, stands the name "PETAL & PATTY" in enormous pale-pink letters in #F2D1E2, set in the tall condensed heavy style and spanning nearly the full width. An overlaid image element within the hero zooms in from small and transparent to full size and opacity on load, with the measured timing in the motion table; build it as a labelled placeholder shape inside the hero, for example a pale rounded badge reading "Placeholder: overlaid hero image". The hero photograph itself zooms slowly and continuously, scaling from its natural size to about a third larger over the recorded duration and then repeating, so the image is never quite still. No narrowing side bars are built: that effect was glimpsed once, was not measured, and did not appear in rendered capture.

Directly below the hero, as a build decision for two buttons whose exact positions were not pinned down, stands a row of two dark buttons: "View Menus", which leads to the menu view, and "Our Journey", which is static and inert.

## The craft of the smash

On the warm off-white ground #F9F6F0 stands a very large black condensed heading: "The Craft of the Smash". Beneath it, an uppercase statement line reads: "WE COOK BURGERS THE ONLY WAY THEY DESERVE: HOT, FRESH, SMASHED." Two buttons follow: a small quiet button reading "LEARN MORE" and a saturated-pink button, described in words, reading "SEE WHAT'S COOKING". Both are static and inert; their destinations were not verified. An intro paragraph above this section was observed in the reference material but its copy was not recorded, so no paragraph text is built; the off-white area above the heading stays empty apart from the fixed pale-pink glow circle described in the motion table, which rests still behind the content because what drives its movement was not recorded.

## Photo row

A row of three equal photograph placeholders stands below the heading section, each labelled: "Placeholder: photograph, patties on a hot griddle", "Placeholder: photograph, smiling guest holding a burger", and "Placeholder: photograph, cook plating an order". The placeholders use warm brown, salmon, and tan tones described in words.

## Our story, light

A two-column section on a light ground carries the heading "OUR STORY" and the subheading "MORE THAN A BURGER COUNTER", placed here as a build decision because the subheading's exact position was not pinned down. One column holds the headings; the other holds a photograph placeholder labelled "Placeholder: photograph, our story" in a tan tone described in words. No body copy was recorded for this section, so none is built and none is invented; the text column carries the two headings only, with generous empty space beneath them.

## Dark photo band

A full-bleed dark band follows, built as a black placeholder labelled "Placeholder: dark photograph with large pink italic wordmark". Across it stands "PETAL & PATTY" in large saturated-pink italic letters, the pink described in words. Below the wordmark runs a row of six rounded-edge photo cards, each a placeholder labelled "Placeholder: photo card 1 of 6" through "Placeholder: photo card 6 of 6", in alternating pale-pink, salmon, tan, and warm-brown tones described in words.

## Our story, dark

A dark section on the dark teal #2A393C ground, deepened toward black in words, carries the heading "OUR STORY" in pale type. It holds two photograph placeholders: "Placeholder: photograph, restaurant interior" and "Placeholder: photograph, guest at a table". Beneath them stands one button reading "View Our Story", static and inert because its destination was not verified.

## Come and find us: locations

A locations section opens with the heading "COME AND FIND US" and the subheading "Our Locations". Two tall photograph placeholders stand side by side, labelled "Placeholder: location photograph, Harbour Lane" and "Placeholder: location photograph, Mill Row", each with a small map thumbnail placeholder beneath it, labelled "Placeholder: map thumbnail, Harbour Lane" and "Placeholder: map thumbnail, Mill Row", in light grey described in words.

Under the first photograph stands the location name "Petal & Patty Harbour Lane" and one line of copy: "Harbour Lane was our first home and it is small inside with a takeaway rhythm. We pour cold drinks and keep the griddle loud." Under the second stands "Petal & Patty Mill Row" and the line: "Our Mill Row home has more seats, a long terrace for the summer and drinks on tap. Our idea was always simple: come hungry, leave happy." Both locations carry the same hours line: "We're open from 12pm to 9pm every day, walk-ins only." Under each location stand two small links, "Click & Collect" and "Delivery", both static and inert because their destinations were not verified.

## Footer

The footer stands on black #000000. At its left, or spanning its width, stands "PETAL & PATTY" in huge saturated-pink italic letters, the pink described in words. At the right stand three link columns in small pale text:

- "Locations": "Harbour Lane", "Mill Row", "Coming soon"
- "Follow us": "Photo feed", "Short videos", "Community page"
- "More": "Press pack", "FAQs", "Vacancies"

Every footer link is static and inert; no destinations were verified. One quiet line at the foot of the footer may carry the contact address hello@petalandpatty.example as inert text. No newsletter field, legal small print, or social icons are built.

## Menu view

The menu view is a second view reached from the "Menu" navigation item and the "View Menus" button, with a "Back to Home" link returning to the homepage. It opens with the same pale-pink loader screen settled at "100%", then the same navigation row with "Menu" underlined, then a full-bleed photograph placeholder labelled "Placeholder: menu photograph, hand smashing a patty on a griddle" in warm brown tones described in words. Below the photograph stand the menu lists, stacked in one column, each category headed in uppercase condensed type with items and prices in small plain text:

- "BURGERS": "Petal Double Smash" €12.50, "Bacon Double Smash" €14.50, "Triple Smash" €14.50, "Bacon Jam Double Smash" €14.50, "Chipotle Double Smash" €13.50, "Kids Cheeseburger and Fries" €11.00
- "FRIES + SIDES": "Regular Fries" €4.50, "Cajun Spiced Fries" €5.50, "Parmesan Fries with Truffle Mayo" €7.00, "Garlic, Cheese and Bacon Fries" €8.50, "Jalapeño Poppers x 6" €10.50
- "TENDERS": heading only, because no items were recorded; invent none.
- "SAUCES": one line reading "€2.75 each", because no sauce names were recorded.
- "SOFT DRINKS": one line reading "€2.90–€3.25", because no individual drinks or prices were recorded.

After the lists stands a large "ORDER NOW" call to action, static and inert, followed by the same two locations as the homepage, with the same photographs, map thumbnails, copy, hours line, and inert "Click & Collect" and "Delivery" links.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the full page. On desktop, 5 animations were recorded as started; on mobile, 6. Navigation on both viewports timed out while waiting for the load event, but the page itself rendered, the full page height was measured (8930 px on desktop, 6974 px on mobile), and the scroll and hover passes ran, so the started-animation events and the in-page sampler are the evidence below; anything that only fires after a fully settled load may be missing, and unobserved motion stays not recorded. No intro gate needed clicking. Of the six mobile recordings, three were short width, height, and visibility transitions on an embedded third-party container; they are not part of the restaurant design and are not built. The sampler watched computed opacity and transform: the loader number faded from opacity 0 to 1, the desktop header travelled from 2000 px above its resting place to rest while fading in, the overlaid hero image grew from about 0.3 scale to full size while fading in, the hero photograph scaled slowly upward, and the desktop flashing accent cycled its opacity between 0 and 1.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Loader number fade | Load | The large serif percentage on the loader screen | Fades from opacity 0 to 1 with no transform | 500 ms | 0 ms | ease-in-out per keyframe; overall linear | Offsets at 0% and 100%; one iteration; fill none | Measured in rendered capture on desktop and mobile |
| Header drop-in | Load | The fixed header row, desktop only | Falls from 2000 px above its resting position to rest while fading from opacity 0 to 1 | 2000 ms | 0 ms | ease per keyframe; overall linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop; not recorded on mobile, where the header rests settled |
| Overlaid hero image zoom-in | Load | One absolutely positioned image inside the hero | Grows from about 0.3 scale and opacity 0 to full scale and opacity 1 | 3000 ms | 0 ms | ease per keyframe; overall linear | Offsets at 0% and 50%, settling to the final state; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Hero photograph zoom | Load, then continuous | The full-bleed hero photograph | Scales slowly from 1.00 to 1.30, then repeats; the sampler caught it near 1.20 on desktop and near 1.30 on mobile | 30000 ms | 0 ms | ease-out per keyframe; overall linear | Offsets at 0% and 100%; repeats indefinitely in rendered capture; fill none | Measured in rendered capture on desktop and mobile; the repeating behaviour is the rendered evidence and takes priority over an earlier stylesheet reading of a single run |
| Flashing accent | Load, then continuous | One small inline accent element, desktop only; exact placement not recorded | Opacity cycles down to 0 at the midpoint and back to 1 | 1000 ms | 0 ms | linear | Single offset at 50% with opacity 0; repeats indefinitely; fill none | Measured in rendered capture on desktop; not recorded on mobile. Build one small blinking dot beside "Order Now" on desktop as a disclosed placement decision |
| Loader screen reveal | Load | The loader wrapper and its inner block | Opacity, visibility, and transform transitions were measured in the stylesheet, but no dismissal moment or counting interval was recorded, and no such transition started in rendered capture | 800 ms | not recorded | ease-in-out | not recorded | Measured in stylesheet only; not built as motion. The loader is a static first screen settled at "100%" |
| Loader wordmark fade | Load | A wordmark element inside the loader | Opacity transition measured in the stylesheet only | 500 ms | not recorded | ease-in-out | not recorded | Measured in stylesheet only; not built as separate motion |
| Loader percentage counting | Load | The loader percentage | Counts upward over several seconds in the reference material | not recorded | not recorded | not recorded | not recorded | Not recorded — no interval was measured; build the percentage settled at "100%" |
| Custom cursor disc | Hover over links | A small circular disc following the pointer | A black disc of about 20 px grows to about 45 px, turns pale pink #F3C0DB, and blends by exclusion over the page beneath | 300 ms | not recorded | ease | not recorded | Measured in stylesheet only; no cursor motion started in rendered capture, because the capture pointer does not move like a hand. Build it on pointer devices only, and remove it under reduced motion or on touch |
| Pale-pink glow circle | Not recorded | A fixed pale-pink circle behind the content, about 950 px across on desktop and 350 px on mobile, fully rounded, in #F3C0DB | A transition on all properties was measured in the stylesheet, and its movement is script-driven, but whether it follows the pointer or the scroll position was not recorded, and it did not move in rendered capture | 450 ms | not recorded | ease-out | not recorded | Measured in stylesheet only; build the circle resting still behind the pale sections and invent no movement |
| Floating shapes | Automatic | Decorative shape elements measured in the stylesheet only | A slow drifting and rotating loop was measured in the stylesheet, but no such shape was observed in the recorded views and none started in rendered capture | 40000 ms | not recorded | ease-in-out | not recorded | Measured in stylesheet only; not built |
| Scroll fade and slide-up | Scroll into view | Headings, text, and photo cards | No such animation started during a full stepwise scroll with hovering at each step on either viewport | not recorded | not recorded | not recorded | not recorded | Not recorded in rendered capture — build every section settled, with no scroll reveal |
| Navigation and button hover | Hover | Navigation items, buttons, and photo cards | No visible colour, size, or shadow change was recorded; hovering "Menu" twice showed no change, and the only hover effect measured is the cursor disc | not recorded | not recorded | not recorded | not recorded | Not recorded — build no hover states beyond the cursor disc |
| Hero side bars narrowing | Load | The hero photograph | Black side bars were glimpsed narrowing once; no measured rule exists and nothing of the kind appeared in rendered capture | not recorded | not recorded | not recorded | not recorded | Not recorded — not built |
| Menu view motion | Load | The menu view | The menu view was not part of rendered capture; only its loader screen, navigation underline, lists, and locations are specified | not recorded | not recorded | not recorded | not recorded | Not recorded — build the menu view settled, reusing the loader number fade only |

No other motion exists in the build. There is no marquee, no carousel, no parallax layer, no page-transition effect, and no counter animation.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 8930 px tall and the mobile page 6974 px tall, so the mobile layout is shorter, not taller, which suggests tighter stacking rather than one long column of full-height blocks. The same load cluster ran at both sizes — loader number fade, overlaid hero image zoom-in, and the continuous hero zoom — while the header drop-in and the flashing accent were recorded on desktop only, and the glow circle shrinks from about 950 px to about 350 px across. On narrow screens, keep the loader screen full-height with the percentage centred; let the navigation row wrap or shrink so all five items and the wordmark remain visible without horizontal scrolling, with the header resting settled and no flashing dot; keep the hero full-bleed with the wordmark spanning the width at a smaller size; stack the two hero buttons, the three photo placeholders, the story columns, the six photo cards (two across is acceptable), and the two locations into one column each; keep the menu lists in one column; and let the footer wordmark span the width with the three link columns stacked beneath it. Nothing scrolls horizontally.

## What does not exist

- No login, signup, checkout, basket, booking form, or ordering flow; every call to action is inert except the links to the menu view and back home.
- No blog, story pages, friends page, or further views beyond the homepage and the menu view.
- No loader counting sequence and no timed loader dismissal; the loader is a static first screen settled at "100%".
- No scroll-triggered reveal, marquee, carousel, parallax, page transition, or counter animation.
- No intro paragraph and no story body copy; none was recorded and none is invented.
- No tenders items, sauce names, or individual soft drinks; only the headings and price lines specified are built.
- No real photography, illustration, video, or audio; every visual is a labelled placeholder box.
- No banner, popup, badge, chat widget, or consent prompt.
- No monospace type anywhere in the visible design.

## Build

Build one self-contained page plus the menu view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use generic condensed, sans-serif, and serif stacks by character, and the seven measured colours only, with the saturated pink, bright blue, and warm placeholder tones mixed and described in words. Lay the page out as a single column in the order specified: loader screen, navigation, full-bleed hero with the overlapping wordmark and the two buttons beneath it, the condensed heading section on off-white with the still glow circle behind it, the three-column photo row, the light story section, the dark photo band with six rounded cards, the dark story section, the two locations, and the black footer. Implement the motion exactly as measured: the loader number fading in over 500 ms with ease-in-out keyframes; on desktop only, the header dropping from 2000 px above rest to rest while fading in over 2000 ms with ease keyframes and fill both; the overlaid hero image growing from about 0.3 scale and opacity 0 to full over 3000 ms with ease keyframes and fill both; the hero photograph scaling from 1.00 to 1.30 over 30000 ms with ease-out keyframes, repeating indefinitely; on desktop only, the small accent dot beside "Order Now" blinking with opacity 0 at the midpoint of a 1000 ms linear loop; and, on pointer devices, the custom cursor disc growing from about 20 px black to about 45 px pale pink #F3C0DB with exclusion blending over 300 ms with ease when hovering links. Build no scroll reveal, no hover colour change, no loader counting or dismissal, no glow movement, and no floating shapes. Keep every unverified control static and inert. Under reduced-motion preferences, show everything settled at once, stop the hero zoom and the blinking dot, and restore the ordinary pointer.

## Verify

- The loader screen is pale pink #F3C0DB with a large black serif "100%" that fades in over 500 ms, and scrolling moves past it without any counting or timed dismissal.
- The navigation shows "Menu", "About", "Friends", "Journey", and "Order Now" in dark teal, with the wordmark at the right; on desktop the header drops in over 2000 ms and a small dot blinks beside "Order Now" on a 1000 ms loop, while on mobile both rest settled and absent respectively.
- The hero placeholder is full-bleed with the enormous pale-pink wordmark overlapping its bottom edge, the overlaid image zooms in over 3000 ms, and the hero photograph keeps scaling from 1.00 toward 1.30 over 30000 ms and repeating.
- The "View Menus" and "Our Journey" buttons stand below the hero, and "View Menus" opens the menu view.
- The condensed heading, uppercase statement, and the "LEARN MORE" and "SEE WHAT'S COOKING" buttons stand on off-white with the still pale-pink glow circle behind them and no intro paragraph.
- The three photo placeholders, light story section with headings only, dark band with pink italic wordmark and six rounded cards, and dark story section with two placeholders and the "View Our Story" button appear in order.
- The locations section shows both tall placeholders, map thumbnails, names, copy, the shared hours line, and inert "Click & Collect" and "Delivery" links.
- The black footer shows the huge pink italic wordmark, the three link columns, and the contact address.
- The menu view shows the loader screen, underlined "Menu", the griddle placeholder, the five menu categories with exactly the items and prices specified, the inert "ORDER NOW", both locations, the same footer, and a working "Back to Home" link.
- Scrolling triggers no reveal animation anywhere, and hovering links changes nothing except the cursor disc growing to about 45 px pale pink over 300 ms on pointer devices.
- Only the seven measured hex values appear in the build, type is condensed heavy for headings, slanted heavy for wordmarks, serif for the loader number, and plain sans-serif elsewhere.
- No banner, popup, form, video, audio, external request, or real photograph appears anywhere.
- At 390 px wide nothing scrolls horizontally, the header rests settled with no blinking dot, and under reduced motion everything is settled immediately with the ordinary pointer restored.
