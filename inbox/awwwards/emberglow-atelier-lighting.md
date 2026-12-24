---
title: Emberglow Atelier — Handcrafted Lighting
sourceUrl: https://www.luminaireauthentik.com/
siteType: E-commerce
author: tole
tags: lighting, e-commerce, editorial, custom, atelier
---

# Emberglow Atelier — Handcrafted Lighting

## Role

You are a senior front-end engineer and editorial art director rebuilding a single long-form e-commerce homepage for a fictional handcrafted-lighting atelier. Work as if the page will be reviewed side by side with a warm, gallery-like reference: generous cream fields, deep espresso-brown text, clay and sand accents, oversized serif headlines mixed with light humanist sans body copy, and product photography presented as labelled placeholder boxes. Every brand name, collection name, product name, price, person, place, and sentence in the build must be invented for this fictional atelier. Nothing on the page may identify any real company, real collection, or real product.

## Goal

Build one self-contained homepage that sells configurable pendant, wall, ceiling, multi-light, and outdoor fixtures while also presenting the atelier as a design studio. The page must, in order, announce a new collection in a slim moving banner, offer a full mega-menu header, open with a full-bleed hero slider of featured collections, state a short manifesto, run an editorial grid of collection stories, present a shoppable selection with prices and customise / add-to-cart actions, let visitors shop by mood, celebrate two new finish colours, show project case studies with the fixtures used in them, offer appointment services, and close with a newsletter signup and a complete footer. The result should feel calm, tactile, and expensive without ever becoming dark or stark: cream is the ground, brown is the ink, and clay is used sparingly for emphasis.

## Rules

- One homepage only. Do not build product detail pages, a cart page, checkout, account pages, or any second route; every link is an in-page anchor or a clearly fictional placeholder link.
- All copy, names, prices, and imagery are fictional. Media are labelled placeholder boxes that describe the intended photograph or video in words, for example `[Placeholder image: opal glass pendant glowing above a travertine dining table]`. Never hotlink a real photograph.
- Use only the measured palette in §1. Do not introduce additional hex colours anywhere in the build.
- Describe type by character only. Do not name or load any proprietary typeface; use a light humanist sans for interface and body text and a high-contrast editorial serif for display headlines, both from system or freely available stacks chosen by character.
- Never build a cookie banner, consent dialog, privacy popup, or marketing popup of any kind.
- Motion must follow the §8A Motion Table exactly where a duration is given. Where the table says "not recorded", either keep the element still or use a plain instant state change; never invent a millisecond value.
- Prices are fictional and shown in a neutral dollar format such as `$640`. Contact details use `.example` addresses only, for example `studio@emberglow.example`.
- The page must remain fully readable with JavaScript disabled: the hero shows its first slide, the menu links are reachable, and every product card shows its name, category, and price.
- Keep the layout fluid from a 390 px phone to a wide desktop, with no horizontal scrolling at any width.

# Replica Specification

## §1 Palette and type

Measured palette, and the only hex values allowed in the build:

- Espresso brown `#433c35` — primary text, header ink, footer ground accents, button text on cream.
- Warm sand `#c3af9f` — secondary accents, hairlines, icon strokes, quiet labels, hover fills.
- Cream `#fff7e9` — the main page ground and the text colour on brown or clay surfaces.
- Pale stone `#e8e0d2` — alternating section ground, card wells behind product placeholders, banner-adjacent surfaces.
- Fired clay `#8c4630` — the single saturated accent: announcement banner ground, active states, price emphasis, and small calls to action.
- White `#fff` — product-card surfaces and the brightest placeholder highlights.

No other hex colour may appear. Tints needed for shadows or overlays must be produced with opacity on one of the six colours above, not with new hex values.

Typography by character: display headlines use an elegant high-contrast editorial serif with tight leading, sentence case, and occasional italicised words for warmth. Interface labels, navigation, prices, and body copy use a light-weight humanist sans with generous line height and small uppercase eyebrow labels with wide letter spacing. Headlines are large and unhurried — the manifesto line spans most of the viewport width in uppercase serif — while product names stay modest so the placeholder imagery carries the card. Buttons are pill-shaped or softly rounded rectangles in brown or clay with cream text; secondary actions are underlined text links with a small arrow.

Layout rhythm: a slim announcement banner sits above a tall header; the hero is full-bleed; content sections alternate cream and pale-stone grounds with very wide side margins on desktop; editorial cards form an asymmetric two-column rhythm with staggered vertical offsets; product rails are horizontal rows of equal cards; the footer is a deep brown field with cream type.

## §2 Announcement banner

A slim full-width bar in fired clay with cream text runs across the very top of the page. It carries one short fictional announcement, for example "Discover our new Kilnstone collection", repeated as a slow horizontal marquee so the phrase travels continuously across the bar, each repetition separated by generous space and acting as a link to the collection-stories section. The bar is roughly 48 px tall on desktop and stays legible on mobile, where the same repeating phrase continues at a smaller size. The banner fades in on load as recorded in §8A; the marquee travel speed itself was not recorded, so implement a slow, even drift and label the exact speed as not recorded rather than claiming a measured value. The banner never contains a dismiss button, a countdown, or any consent-style control.

## §3 Header and mega menu

Below the banner, a tall cream header holds three zones. On the left: a "Menu" button with a two-line toggle icon, a "Trade" link for design professionals, and a "Design consultation" link. In the centre: the fictional wordmark "Emberglow Atelier" in serif capitals, with a compact version of the mark that appears when the header condenses on scroll. On the right: a search button, a language and currency selector showing a fictional label such as "EN — USD $", and quiet account and cart affordances. Header links change colour and background on hover over 300 ms as recorded in §8A.

Activating "Menu" opens a full-width mega menu on a cream ground, organised as five editorial columns, each with a serif heading, a one-line description, a list of links, an image placeholder, and a closing call to action:

1. "Shop our lighting" — pendant lighting, multi-light, wall mount, ceiling light, outdoor, quick-ship collection, and "Design your own".
2. "For designers and professionals" — trade programme, material library, custom projects, finish samples, professional resources.
3. "Create your light fixture" — choose, customise, visualise; all materials; colours; glass globes; order a sample kit.
4. "Inspiration and projects" — commercial projects, residential projects, shop by collection, shop by mood, shop by room, catalogues.
5. "Consultations and showrooms" — in-store private meeting, in-home design service, virtual meeting, model library, custom project, showrooms.

A featured-collections strip inside the menu shows four small labelled placeholder tiles with fictional collection names. The menu closes with a clearly labelled "Close" control. On mobile the same content becomes a single-column accordion inside a full-screen panel, with the language selector and search field at the bottom of the panel. Search opens a full-width bar under the header with a large input and a suggestions list of fictional product thumbnails; submitting search does not leave the page.

## §4 Hero slider

The hero is a full-bleed slider, close to viewport height, presenting featured collections one at a time. Each slide is a large labelled placeholder image of a lit interior — for example a sculptural stone pendant over a kitchen island — with a small uppercase eyebrow ("Featured collections"), a large serif collection name, and a quiet "Discover" link. Fictional slide names might be "Kilnstone", "Petalwork", "Quarry", and "Emberline", plus a "Quick ship" slide. Slides crossfade and the active slide's caption settles upward; the exact slide interval was not recorded, so advance on a calm, unhurried cadence and do not claim a measured interval. A short video placeholder may occupy one slide, labelled as a muted looping film of glass being blown, with a still poster placeholder for reduced-motion and no-JavaScript states. Small progress indicators or a slide counter sit at the lower edge. On mobile the hero keeps its full-bleed crop, the headline scales down, and swiping moves between slides with the 300 ms transform recorded in §8A for the sliding track.

## §5 Manifesto

Directly under the hero, a cream section carries one very large uppercase serif statement, for example "Handcrafted in our valley workshop. Designed to brighten your everyday." The line wraps across most of the viewport width with tight leading and espresso-brown ink. Beneath it, a single underlined "Our story" link with an arrow. Nothing else competes in this section: no image, no statistics, no logos. The manifesto is the emotional hinge between the hero and the collection stories, so give it generous vertical padding above and below.

## §6 Collection stories

An editorial grid of story cards follows, alternating cream and pale-stone grounds, in a staggered two-column layout on desktop where alternate cards are offset downward. Each card contains a large labelled placeholder image, a small uppercase eyebrow, a serif headline of one to three lines, and a "Discover" text link. Invent six to eight stories in the spirit of a lighting atelier, for example:

- A new cast-stone collection exploring geometry and raw material where lighting meets sculpture.
- A new linear fixture combining a simple bar form with soft curves.
- A new deep, warm colour inspired by wine, velvet, and dark wood.
- Two new stone shades joining an existing collection.
- A retro collection inspired by postmodern forms.
- A core collection available for quick shipping.
- Appointment services, in person or virtual, plus in-home help.
- A petal-inspired collection with soft layered curves.
- A workshop story: custom lighting made for residential and commercial projects.

One card may be wider than the others and carry a short paragraph instead of only a headline. Card images gently crossfade to a second placeholder view on hover over 300 ms, as recorded in §8A. On mobile the grid becomes a single column with the same order and no stagger.

## §7 Shoppable selection

A section headed "Discover our selection of fixtures" presents a horizontal rail of product cards, preceded by a short intro pairing a featured product with the line "A colourful, creative, and versatile design to personalise your own atmosphere" and links to the material library and the design-your-own tool. Each card shows a labelled placeholder image on a white or pale-stone well, a category eyebrow such as "Pendant light" or "Wall mount", a fictional product name with a fictional model code, a fictional price, a wishlist heart toggle with "Add to wishlist" / "Remove from wishlist" states, and, where relevant, a "New" badge. Hovering a card reveals "Customise" and "Add to cart" actions rising over the image; the reveal uses the 1000 ms visibility transition recorded in §8A for the action button, with its label and image layers switching without a recorded duration. A "View more" link closes the rail. Invent at least four products with distinct silhouettes: an opal globe pendant, a sculptural wall sconce, a two-light bar, and a petal wall light, each with its own invented price.

## §8 Shop by mood

A section headed "Shop by mood" opens with a short paragraph about how the interplay of light, colour, and material sets the tone of a room. Below it, a rail of mood cards pairs a labelled placeholder image with a mood name — for example "Luxe", "Post-modern", "Minimalism", "Contemporary" — and the fixture shown in that mood, again with fictional name, price, and "Customise" / "Add to cart" actions. Mood names are large serif words overlaid or set beneath the image. The rail scrolls horizontally on both desktop and mobile; on mobile the sliding track transform is 300 ms as recorded in §8A.

## §9 New colours

A two-panel colour story introduces two fictional finishes, for example "Matt Cocoa" described as a neutral matte brown with subtle green and golden undertones, and "Matt Ember" described as textured like oxidised steel with deep brown and red-orange nuances. Each panel is a large colour field — built only from the §1 palette, clay for one and espresso brown for the other — with the finish name in large serif, two short descriptive lines, and a labelled placeholder image of a fixture in that finish. A single "Discover our new colours" link closes the section. Do not add swatch hex values beyond the §1 palette; describe any other finish in words only.

## §10 Projects

A section headed "Projects" opens with a paragraph about working closely with design professionals to create pieces that transcend trends, and a "See all projects" link. It then lists fictional case studies in a two-column editorial layout. Each project card shows a labelled placeholder interior photograph, an entirely fictional project name — for example "The Tidal Restaurant", "Harbour Residence", "Stillwater Retreat", "The Linden Apartment", "The Vineyard Hotel", and "Core House, Vol. 2" — followed by the fixture used in that project with its fictional model code, price, and "Customise" / "Add to cart" actions. The point of the section is the pairing: every beautiful room is immediately shoppable. Keep project names, people, and places entirely invented.

## §11 Services and appointment

A calm section headed "Our services" repeats the appointment offer: private appointments in person or virtually, plus in-home services tailored to the visitor's needs. A single prominent "Book an appointment" button sits beneath the text. The button is a placeholder action that opens an in-page panel with fictional choices — in-store, virtual, in-home — and a contact line using an `.example` address; it must not load any real scheduling service. Beside the text, a labelled placeholder image shows a consultant and a client reviewing finish samples at a long table.

## §12 Newsletter and footer

The footer is a deep espresso-brown field with cream type. At its top, a newsletter block headed "Sign up to receive our promotions and news" offers first-name, last-name, and email fields with a "Submit" button; submitting shows an in-page thank-you message and sends nothing anywhere. Below, four link columns organise the fictional site: "The company" (about, journal, careers, contact, confidentiality, become a distributor), "Our services" (catalogues, artist residency programme, orders, gift card, international, custom project), "Customer service" (general information and maintenance guides, terms and conditions, frequently asked questions), and a contact column with the fictional studio address, an `.example` email, and showroom hours. The very bottom row carries a fictional copyright line, "Projects" and "Contact" links, and the language and currency selector repeated. No cookie or consent control appears anywhere in the footer.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the recorded values; anything not observed is marked "not recorded" and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Announcement banner, on load | Opacity fade-in | 600 ms | ease | Rendered capture, both viewports |
| Hero slider container, on load | Padding-top settle as the hero takes its height | 600 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture, both viewports |
| Header, on scroll state change | Top offset shift as the header condenses | 600 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture, both viewports |
| Hero video layer, on load | Padding-top settle matching the hero | 600 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture, both viewports |
| Header links, menu button, trade button, search button, on hover | Background-colour and colour change | 300 ms | cubic-bezier(0.65, 0, 0.35, 1) | Rendered capture, desktop |
| Product-card image, base and hover views, on hover | Opacity crossfade between the two placeholder views | 300 ms | cubic-bezier(0.32, 0, 0.67, 0) | Rendered capture, desktop |
| Product action button ("Customise" / "Add to cart"), on card hover | Visibility reveal of the action layer | 1000 ms | cubic-bezier(0.33, 1, 0.68, 1) | Rendered capture, both viewports |
| Product action label, image, and text layers, on card hover | Visibility switch | 0 ms (instant) | ease | Rendered capture, both viewports |
| Sliding rail track, on swipe or advance (mobile) | Transform slide | 300 ms | ease | Rendered capture, mobile |
| Small active indicator, on slide change | Bottom offset and opacity shift | 250 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered capture, desktop |
| Circular progress stroke, ambient | Rotate and dash drawing | 2000 ms rotate, 1500 ms dash | linear | Rendered capture, both viewports |
| Buttons and links generally, on hover | Background-colour, colour, border-colour, and underline changes | 300 ms | cubic-bezier(0.65, 0, 0.35, 1) or cubic-bezier(0.33, 1, 0.68, 1) | Measured stylesheet |
| Image and card transforms, on hover | Transform scale or translate | 500 ms | cubic-bezier(0.65, 0, 0.35, 1) | Measured stylesheet |
| Banner text, on rotation | Opacity fade-in 1200 ms, fade-out 1000 ms | 1200 ms / 1000 ms | ease-in-out | Measured stylesheet keyframes |
| Small pop-in elements, on appearance | Opacity from 0 and scale from 1.3 to 1 | 300 ms | ease-in-out | Measured stylesheet keyframes |
| Scripted entrance and scroll animations generally | Fade, rise, and settle movements | 300–1600 ms, most commonly 500 ms, 800 ms, and 1000 ms | power2.out most commonly; also power2.in, expo.out, sine.out, circ.out | Script literals |
| Hero slide auto-advance interval | Slide change cadence | not recorded | not recorded | Not observed |
| Announcement marquee travel speed | Continuous horizontal drift | not recorded | not recorded | Not observed |
| Mega-menu open and close | Panel reveal | not recorded | not recorded | Not observed |
| Search bar open and close | Panel reveal | not recorded | not recorded | Not observed |
| Scroll-triggered section reveals | Entrance of story, product, and project cards | not recorded | not recorded | Not observed as discrete events |
| Wishlist heart toggle | State change | not recorded | not recorded | Not observed |

Loader, spinner, and consent-widget artifacts are excluded from this table and must not be rebuilt. Reduced-motion preferences must disable the marquee drift, the hero auto-advance, and all non-essential transitions, leaving instant state changes.

## Responsive

Desktop was captured at 1440 × 900 with a page height of about 9901 px; mobile was captured at 390 × 844 with a page height of about 7620 px, so the homepage is a long scroll in both cases and the mobile layout is genuinely shorter, not merely narrower. On desktop the mega menu is a five-column panel, story cards stagger in two columns, and product and mood rails show several cards at once with hover reveals. On mobile the header condenses to menu button, centred wordmark, and search; the menu becomes a full-screen single-column accordion; the hero keeps its full-bleed crop with swipe navigation; story and project cards stack in one column; product actions must be reachable by tap rather than hover, since hover does not exist on touch; and the footer columns stack above the newsletter block or below it in a single column. Breakpoints between these states were not individually recorded, so choose fluid breakpoints that preserve the two captured layouts at their widths and avoid horizontal scrolling everywhere in between. The announcement banner, manifesto, colour panels, and services section must all remain legible at 390 px without shrinking body text below a comfortable reading size.

## What does not exist

- No cookie banner, consent dialog, privacy popup, or marketing popup, in any language or form.
- No real brand, collection, product, project, person, or place names, and no real prices, model codes, or photography.
- No product detail page, cart page, checkout, account area, or order tracking; "Add to cart" is an in-page state change only.
- No real scheduling, newsletter, search, or payment service; every form resolves inside the page.
- No dark-mode toggle, no language switcher that actually translates the page, and no currency converter; the selector is a labelled placeholder control.
- No blog index, journal article, catalogue download, or gift-card purchase flow beyond footer placeholder links.
- No loader, spinner, preloader, or intro gate; the page is usable immediately.
- No chat widget, support bubble, or social-media feed embed.

## Build

Build a single self-contained HTML file with embedded CSS and JavaScript, no build step and no external requests. Structure the document semantically: banner, header with navigation and mega menu, main with hero, manifesto, stories, selection, mood, colours, projects, and services sections, then footer with the newsletter form. Use the six §1 hex values as CSS custom properties and reference them everywhere; do not write any other hex value. Implement the marquee with a duplicated track and a CSS keyframe drift, the hero as a small slider with buttons, indicators, swipe support, and pause on hover or focus, the mega menu and search as toggleable panels with proper expanded state and focus management, product rails as horizontally scrollable regions with visible focus, and wishlist and add-to-cart as in-page toggles with announced state changes. Every image or video is a labelled placeholder box with a descriptive caption, a pale-stone or sand ground, and the same aspect ratio the real photograph would occupy, so the layout is identical with or without final media. Honour the §8A durations and easings exactly, keep unrecorded motions instant or still, and gate all non-essential motion behind a reduced-motion check. Contact links use `.example` addresses only.

## Verify

Before finishing, check the build against this specification: the banner repeats one fictional announcement and contains no dismiss or consent control; the header shows menu, trade, consultation, wordmark, search, and language selector, and the mega menu opens with five columns plus a featured strip; the hero advances, pauses, and works by swipe on a 390 px viewport; the manifesto is a single large uppercase serif statement; story, product, mood, colour, project, and services sections appear in order with entirely fictional names and prices; product cards reveal customise and add-to-cart actions on hover and by tap; the newsletter form validates and thanks the visitor without sending anything; the footer carries four link columns and a fictional copyright line. Search the file to confirm that only the six §1 hex values appear, that no real brand or collection name appears anywhere, that no `.example` rule is broken by a real domain, and that every duration in the code matches the §8A Motion Table or is an instant state change. Finally, test at 1440 × 900 and 390 × 844 with keyboard navigation, with JavaScript disabled, and with reduced motion enabled, and confirm there is no horizontal scrolling and no consent-style element at any size.
