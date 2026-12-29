---
title: "Miette Maison — Shell Cakes and Slow Mornings"
sourceUrl: https://madie.es
siteType: restaurant
author: tole
tags: bakery, cafe, menu, catering, one-page
---

# Miette Maison — Shell Cakes and Slow Mornings

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional neighbourhood bakery-café. Work like a careful art director: the page should feel warm, edible and slightly theatrical, with oversized display type, deep burgundy fields, cream paper tones, pink accents and generous photography placeholders. Every name, address, flavour description and social handle in this specification is invented for the replica; keep it that way and do not substitute any real business identity.

## Goal

Build one long scrolling page that sells three things in order: freshly baked shell-shaped butter cakes, specialty coffee and colourful lattes, and catering for celebrations. A visitor should understand within the first viewport that the cakes are baked every morning, that a new flavour appears each week, and that the shop is a small local place worth visiting. Further down, the page tells a short family-recipe story, presents the full menu as browsable categories, promotes event catering, invites people to follow the shop's social feed, and finishes with an illustrated map, opening hours and contact details.

## Rules

- One page only, with in-page anchor navigation; no routing, no shop checkout, no account system.
- Use labelled placeholder boxes for every photograph: a soft cream or pink box with a centred caption describing the intended image, for example "[Photo: glass counter stacked with shell cakes]". Never hot-link real photography.
- All copy is fictional and in English. Email addresses use the .example suffix only, such as hello@miette-maison.example. Social and map links point to placeholder destinations such as https://social.example/miette-maison.
- Do not include a cookie banner, consent dialog, newsletter pop-up or location prompt of any kind.
- Respect reduced-motion preferences: looping and entrance motion must switch off or settle instantly when the visitor prefers reduced motion.
- Keep interactive elements keyboard reachable with visible focus rings, and give icon-only buttons clear aria-labels.
- Motion timings must follow the Motion Table in section 8A exactly; where a timing is marked not recorded, choose a restrained default and do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as the whole colour system:

- Deep burgundy `#63001e` — primary background field, header and footer ground, selection colour.
- Dark burgundy `#3d0012` — deepest panels, overlay menu ground, text on cream.
- Bright burgundy `#8b1c3c` — secondary accents, hover states, small highlights on dark fields.
- Cream `#f6efe6` — main light surface, text on burgundy, card backgrounds.
- Pale cream `#ecdfd0` — quieter light panels, dividers and placeholder fills.
- Rose pink `#ff99d3` — playful accent for badges, the shopfront illustration, marquee text and highlights.
- Pale rose `#ffc5e6` — soft tint behind badges, hover washes and decorative shapes.

Body text on cream is a near-black warm ink described in words only; white is reserved for tiny highlights and map details. Gradients, where used over imagery, run from transparent dark burgundy at the top to a deeper burgundy at the bottom so cream headline text stays legible.

Typography is described by character, not by named typefaces. Headlines use a bold, high-contrast display serif with a slightly quirky, editorial cut — large, tight leading, mixed case with occasional all-caps bursts. A secondary unicase display style, where lower-case letters sit at cap height, is used for the wordmark and short labels. Body copy is a clean neutral grotesque sans with comfortable line height. Small metadata — hours, counts, eyebrows, map labels — uses a monospace face with wide letter spacing and uppercase. A handwritten script accent appears sparingly for annotations such as "drag me" and flavour notes. Eyebrow labels are small, uppercase, letterspaced, often preceded by a short 28-pixel rule line.

Corners are generously rounded: cards and image frames around 24–28 pixels, pills fully rounded. Shadows are soft and warm, never grey-black. The overall rhythm alternates burgundy and cream sections so each chapter feels like a new course.

## §2 Header and overlay menu

A slim fixed header sits over the hero. Left: the wordmark in the unicase display style, linking back to the top. Centre or right: a language switcher with three short options (EN, ES, FR as fictional labels) where the active language is underlined, and a menu button labelled with a hamburger icon and the word "Menu". A thin announcement line above or inside the header rotates three short messages: "Fresh from the oven every morning", "Now catering your events" and "Rosewood Quarter, Alder City".

Activating the menu button opens a full-screen burgundy overlay. It contains a "Navigate" eyebrow, three very large display links — Menu, Catering, Visit us — each anchoring to its section and closing the overlay, followed by contact rows for social, messaging and email, then two columns: "Find us" with the fictional address "14 Willow Lane, Rosewood Quarter, 10115 Alder City" and a phone number, and "Hours" with the weekly schedule listed in section 7. A small footer line inside the overlay carries the copyright and a "Site by Studio Fern" credit. The overlay reveals with a clip-path or panel transition (see Motion Table) and the close control is clearly labelled.

## §3 Hero

The hero fills the first viewport on a burgundy field with a large photographic placeholder as its backdrop or right-hand panel: "[Photo: iced specialty latte beside a pink shell cake on a café table]". A rating badge floats near the top: "4.9" with five stars and "102 reviews" in monospace. The headline, in huge display serif across two lines, reads "French shell cakes. / Alder City mornings." with the second line possibly in rose or italic contrast. Beneath it, a paragraph: "New in the Rosewood Quarter. Shell cakes baked every day, paired with specialty coffee — a new flavour each week, the classics you already love, and a little treat for four-legged friends." The word for the neighbourhood is highlighted in rose.

Two calls to action follow: a cream pill button "Find your favourite →" anchoring to the menu, and a quieter text link "About the coffee" anchoring to the story. A rotating circular badge — text on a circular path reading "FRESH EVERY MORNING •" around a small cake glyph — floats at a corner and turns slowly. A scrolling marquee strip along the hero's lower edge repeats "KEEP · SCROLLING · KEEP · SCROLLING ·" in outlined or rose display type, acting as the scroll cue, with a small arrow that nudges sideways. Supporting placeholder images of the display counter, gift boxes and the pink shopfront may appear as a small collage or rotating stack; captions describe each intended photograph.

## §4 Story — a tradition, reinvented

The story section opens with an eyebrow "Our story" and a large heading "A tradition reinvented", with "tradition" or "reinvented" styled in italic or rose. Body copy in two short movements: first, "At Miette Maison we believe a shell cake can tell far more than a recipe. It begins with a traditional French recipe, handed down from generation to generation — a simple, delicate, careful craft, inspired by bakeries where the smell of freshly baked butter is part of the memory." Then a highlighted line: "That original recipe is the heart of MIETTE MAISON." and a closing statement: "Because MIETTE MAISON is not just a café. It is a place where tradition is reinvented."

Beside or below the text sits a draggable horizontal gallery of four placeholder photo cards — counter display, gift boxes, shopfront, colourful lattes — with a handwritten "Drag me" annotation, previous/next buttons and a counter reading "01 / 04" in monospace that updates as cards move. Cards have rounded corners, slight rotation at rest, and captions. Dragging or using the buttons advances the gallery; the active card is fully opaque while neighbours are softened.

## §5 Menu — the stars

The menu section heading pairs an eyebrow "Menu" with a huge title "The stars" and an intro: "Baked every morning following the original family recipe. Crisp outside, tender inside. Every flavour, a story." Three large category tabs switch the listing: "Shell cakes", "Coffee" and "To take home", each tab showing its name twice in a stacked display treatment (small label above, large word below) and the active tab filled cream on burgundy or burgundy on cream depending on the section ground.

Within the shell-cake tab, groups are headed by a display subheading and a monospace count. "Classics — 03": Vanilla ("The classic French recipe: tender, fluffy, with a delicate vanilla aroma. Simple, authentic, perfect beside coffee."), Chocolate ("Intense cocoa with a soft, fluffy centre. A classic for lovers of pure chocolate.") and Marbled ("Vanilla and chocolate swirled in one soft, fluffy cake. Classic, nostalgic, addictive."). "Specials — 11": White Pistachio (badge "Best seller"; "Creamy white-chocolate coating with chopped pistachio. Soft, elegant, with the perfect toasted note."), Rose ("Fruity coating with floral notes over a fluffy centre — delicate, special and very visual."), Matcha (badge "Best seller"; "Matcha-chocolate coating balancing sweetness with Japanese green tea. Creamy and intense."), Blueberry ("Creamy blueberry coating with natural fruit topping. Sweet, fresh, with an irresistible tart edge."), Lemon ("A smooth, refreshing lemon glaze."), Coconut Charcoal ("Sweet coconut meets black cocoa with activated charcoal. Exotic, creamy, unlike any other." — with a small note "Contains tree nuts."), Chai ("Inspired by classic chai tea: cinnamon, vanilla and cardamom. Aromatic, warm, comforting."), Strawberry ("Strawberry-chocolate coating with crunchy fruit topping. Sweet and intense, like an elegant sweetshop treat."), Orange ("Glazed with natural orange and a refreshing citrus touch. Light, aromatic, juicy."), Mango ("Creamy mango coating, soft and tropical. Fresh and exotic.") and Blue Spirulina ("A vivid blue glaze with a gentle vanilla heart.").

The coffee tab has "Specialty coffee — 04": Latte, Cappuccino, Espresso and Americano, each with a one-line description of milk, foam and intensity; and "Premium drinks — 06": Coconut Matcha, Chai Latte, Ube Matcha Latte ("Our most special mix: sweet, creamy ube with Japanese matcha. Visual, different, surprisingly addictive."), Iced Matcha, Thai Tea Latte and Ube Latte. The take-home tab has "Gift packs — 06": Vanilla Trio, Chocolate Trio, Mini Mix, Classic Mix, "The Maison Box" ("Artisan shell cakes in boxes of 6, 12 or 24.") and "Cakes for Dogs" ("Only for a limited time!"), plus "Coffee and tea bags — 01": a single-origin bean bag named for its fictional farm.

Each item is a row or card with a small square placeholder thumbnail captioned with the item name, the name in display type, an optional rose "Best seller" badge, and the description in body sans. Rows are separated by hairline dividers in cream or burgundy at low opacity, with a small index number or dot marker. Switching tabs animates the incoming list (see Motion Table). No prices are shown anywhere; the menu is about flavour, not cost.

## §6 Catering and social

The catering section is a bold burgundy panel with a photographic placeholder of gift boxes and a platter of assorted cakes. The heading shouts in all-caps display type: "BIG DAYS, SWEETER WITH MIETTE MAISON". Copy: "Weddings, openings, a Tuesday at the office that wants to feel less like a Tuesday. We prepare special orders and personalised experiences for any occasion." A cream pill button "Order now →" links to orders@miette-maison.example. Decorative floating cake shapes drift gently in the background.

The social section flips to cream. Eyebrow: "Miette Maison on social". Heading: "See what is baking before anyone else." Copy explains that seasonal creations debut on the feed first and invites visitors to join "1,365 people who never miss a batch". A burgundy pill button reads "@miette.maison on the feed →" pointing to a placeholder social URL. Below, a horizontally scrollable strip of placeholder photo cards — trays of colourful cakes, a rose cake with a flower, two iced lattes before a neon sign — with a "Swipe" hint and drag scrolling.

## §7 Visit, map and footer

The visit section heading reads "Find us in the Rosewood Quarter." with the neighbourhood name in rose. The centrepiece is an illustrated, stylised street map drawn with simple shapes: cream ground, pale streets, a burgundy pin with a soft pulsing ring at the shop, and labelled fictional streets — Willow Lane, Cedar Avenue, Meadow Walk, Memory Avenue, Almond Street and Garden Street — plus nearby stops named Rosewood, Islands, Canal, Market and Hilltop. Map controls sit in a corner: zoom in (+), zoom out (−) and reset (⌖), each with an aria-label, and the map supports arrow-key panning with plus/minus zoom and zero to reset, described in its aria-label. A card over or under the map repeats the address "14 Willow Lane, Rosewood Quarter, 10115 Alder City" with an "Open in maps →" placeholder link.

Below, a contact grid with four columns: Address (as above), Hours (Mon–Tue 13:00–20:30; Wed closed; Thu–Fri 13:00–20:30; Sat 11:00–20:30; Sun 14:30–20:30), Phone ("+00 600 123 456") and Email (hello@miette-maison.example for general mail, orders@miette-maison.example for orders), plus a "Follow us" row of social, messaging and email icon links. The footer closes with "© 2026 Miette Maison — All rights reserved", Privacy and Terms placeholder links, and the language switcher repeated. A wavy divider with a subtle grain texture may separate the visit section from the footer.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Scroll into view | Section blocks marked for reveal | Fade in while rising 14px to rest | 900ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Measured stylesheet |
| Scroll into view, staggered | Reveal items with delay steps 1–4 | Same fade-rise, delayed | 900ms after 80ms / 160ms / 240ms / 320ms delay | cubic-bezier(0.2, 0.7, 0.3, 1) | Measured stylesheet |
| No script / fallback | Reveal items | Forced visible after a pause | 10ms after 1400ms delay | linear | Measured stylesheet |
| Ambient loop | Hero marquee strip | Track translates from 0 to −50% for a seamless loop | 45000ms, infinite | linear | Measured stylesheet |
| Ambient loop | Floating decorative shapes | Drift up 5px and rotate −1deg, then down 5px and rotate 1deg | 6000ms, infinite | ease-in-out | Measured stylesheet |
| Ambient loop | Circular hero badge | Full 360deg rotation | 22000ms, infinite | linear | Measured stylesheet |
| Ambient loop | Scroll cue arrow | Nudges 7px sideways and back | 1300ms, infinite | ease-in-out | Measured stylesheet |
| Ambient loop | Map pin ring | Scales 0.65 to 2.6 while fading from 0.7 opacity to 0 | 2400ms, infinite | cubic-bezier(0, 0, 0.2, 1) | Measured stylesheet |
| Menu tab switch | Incoming menu list text | Gallery text entrance | 500ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Measured stylesheet |
| Overlay menu open/close | Full-screen menu panel | Clip-path reveal | 1100ms | cubic-bezier(0.83, 0, 0.17, 1) | Measured stylesheet |
| Hero image change | Hero photo stack | Cross-fade with scale 1.15 to 1 | 700ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Measured stylesheet |
| Hover / state change | Buttons, links, cards | Colour and border-colour transitions | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Cross-fade | Rotating hero captions and stacked labels | Opacity transition | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover / state change | Larger panels | Transform transition | 550ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Measured stylesheet |
| Entrance | Headline lines | Rise 30px while fading in | not recorded | not recorded | Measured stylesheet keyframes only |
| Entrance | Header elements | Drop 22px while fading in | not recorded | not recorded | Measured stylesheet keyframes only |
| Drag | Story gallery cards | Follow pointer, settle to nearest card | not recorded | not recorded | Not observed |
| Click | Map zoom controls | Map scales around the pin | not recorded | not recorded | Not observed |

Rendered capture confirmed the table above in both a desktop and a mobile viewport: the floating drift at 6000ms, the scroll nudge at 1300ms and the map pulse at 2400ms were all running on load; the reveal fallback fired at 10ms after its 1400ms delay; gallery text entrances ran at 500ms; the overlay panel's translate, scale, rotate and opacity transitions ran at 1100ms with cubic-bezier(0.83, 0, 0.17, 1); hero framing transitions ran at 700ms after a 500ms delay; and everyday hover colour changes ran at 150ms with cubic-bezier(0.4, 0, 0.2, 1), while opacity cross-fades ran at 500ms on the same curve. The marquee loop and rotating badge are specified from the measured stylesheet, as their long loops were not separately confirmed in the rendered pass.

Reduced motion: the map pulse and scroll nudge switch off under prefers-reduced-motion in the measured stylesheet; apply the same courtesy to the marquee, floating shapes and rotating badge.

## Responsive

The layout is designed mobile-first with breakpoints at roughly 640px, 768px, 1024px, 1280px and 1536px. On a phone-width viewport the hero headline stacks to two or three lines, the rating badge shrinks, category tabs become a horizontally scrollable row or stacked full-width buttons, menu items become single-column rows with small thumbnails, the story gallery shows one card with the next peeking in, and the contact grid collapses to one column with hours first. On desktop the hero splits into text and imagery, menu items may form two columns, the story text and gallery sit side by side, and the map card overlays the illustrated map. Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured and rendered without errors, so the stacked mobile layout and the wide desktop layout are both verified; intermediate widths between those two points are interpolated from the measured breakpoints rather than separately captured.

## What does not exist

There is no online shop, cart, checkout or price list. There is no booking or reservation system, no account or login, no blog, no loyalty programme and no newsletter form. There is no cookie or consent banner, no pop-up of any kind, and no real map embed — the map is an illustration. Languages other than the fictional switcher labels are not implemented; the page itself is English only. Flavours beyond those listed, allergen tables beyond the single tree-nut note, and delivery options do not exist in this specification.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per chapter (hero, story, menu, catering, social, visit), and footer. Use CSS custom properties for the seven palette colours. Implement the overlay menu, category tabs, draggable story gallery with counter, social strip drag, illustrated map with zoom controls and keyboard support, marquee, rotating badge and scroll-reveal with an intersection observer plus the timed fallback so content is never trapped invisible. Placeholder boxes carry captions and keep the aspect ratios of the intended photography: portrait for hero and gallery cards, square for menu thumbnails, landscape for catering and social cards. Keep all fictional copy exactly as specified, emails on .example, and links as placeholders.

## Verify

Check that the page reads correctly with motion disabled and with scripts off (reveal fallback). Confirm the overlay menu opens, closes, traps focus sensibly and its links anchor correctly. Switch all three menu tabs and confirm counts and badges match section 5. Drag the story gallery and use its buttons; the counter must track 01–04. Test map zoom, reset and keyboard panning. Resize from phone to wide desktop and confirm no horizontal scroll, no overlapping badge or headline, and readable contrast of cream on burgundy and burgundy on cream. Finally, search the finished page for any real-world brand, street or domain names — there must be none outside this specification's source reference — and confirm every email ends in .example and every image is a labelled placeholder.
