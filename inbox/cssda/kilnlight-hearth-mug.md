---
title: Kilnlight — Self-Heating Drinkware
sourceUrl: https://ember.com
siteType: E-commerce
author: tole
tags: drinkware, product, storefront, warm-minimal, hardware
---

# Kilnlight — Self-Heating Drinkware

## Role

You are a senior front-end engineer and product designer building a complete, production-quality e-commerce homepage for a fictional self-heating drinkware brand. You write semantic, accessible HTML, modern CSS, and small amounts of vanilla JavaScript. You care about warm, editorial product storytelling: large serif headlines, generous whitespace, honest product photography placeholders, and restrained, measured motion.

## Goal

Build a single-page storefront homepage for "Kilnlight", a fictional brand whose mugs and tumblers keep coffee and tea at a temperature the drinker chooses. The page must sell two hero products — a self-heating desk mug in three sizes and a slimmer travel tumbler — then explain the ritual, the technology, the range, gifting, and a coffee subscription, and close with a full commerce footer. A visitor should be able to browse the range, compare sizes, add a product to a cart drawer, and sign up for email updates, all on one long, calm, scrollable page.

## Rules

- Every brand name, product name, person, price, award, and quote on the page is fictional; invent them in the spirit of the specification and never copy real-world branding.
- Use labelled placeholder boxes for all photography and video; never hotlink external images. Each placeholder states what the finished asset should show.
- Do not build a cookie or consent banner of any kind.
- Motion is restrained and purposeful: short ease transitions on interactive elements, gentle scroll-triggered reveals, smooth horizontal rails. Respect `prefers-reduced-motion` by disabling non-essential animation.
- All email addresses and links use `.example` domains (for example `hello@kilnlight.example`); never use a real domain.
- Prices are fictional and shown in USD with a compare-at price where a promotion is described.
- Keep the page fully usable with keyboard only: visible focus rings, labelled controls, aria-current on slider choices, and a cart drawer that traps focus while open and returns focus on close.
- No external fonts, libraries, or frameworks are required; describe type by character and use system stacks that match that character.

# Replica Specification

## §1 Palette and type

The palette is warm stone and ink with a single burnt-orange accent. Use only these measured colours: ink `#262626` for text and dark surfaces, warm off-white `#FAFAFA` for the page background, pale sand `#F2EAE2` for tinted section bands, hairline stone `#E6E3DD` for borders and dividers, burnt orange `#C64200` for primary buttons and the accent, deep rust `#9F3300` for accent hover states, and bright flame `#E85E1A` sparingly for small highlights such as badges, indicator dots, and link hovers on dark ground. Body copy sits at a readable 18px with small text at 14px and UI labels around 17px; dense commerce metadata (prices, captions, footer links) steps down through 15px, 14px, 13px, 12px, and 11px. Headlines use a warm, high-contrast serif with soft bracketed serifs and a slightly old-style feel, set bold with tight leading; body and labels use a clean geometric-humanist sans, regular for copy and semibold-to-bold for labels, with uppercase eyebrow labels tracked out by about 0.075em. A monospace face appears for small technical readouts — temperature figures, size labels, and spec ticks — at 11–13px. Corners are mostly soft: 8px radius on cards and media, 6px and 4px on smaller controls, fully pill-shaped (999px) primary buttons and chips, and circular 50% swatches and icon buttons. Layout breakpoints cluster at 750px and 990px, with a wide measure near 1180px; below 750px everything stacks into a single column with horizontal snap rails for card rows.

## Announcement bar and header

A slim ink-dark announcement bar sits above everything, centred small text announcing a seasonal promotion in fictional terms, for example "Save 25% + free expedited shipping through Sunday", flanked by small gift glyphs. It can rotate between two or three short messages with a slide-and-fade swap. Below it, a sticky header on the warm off-white ground carries the wordmark "Kilnlight" in the serif at left, primary navigation in the centre — Shop, Gift, Corporate, Support — and account, search, and cart actions at right, the cart showing a live count such as "Cart · 0". Nav items carry an underline indicator that thickens or colours on hover and for the active item, with a 150ms ease border-colour transition. "Shop" opens a full-width mega menu on hover or focus: columns for drinkware sizes (Large 16 oz Mug, Everyday 14 oz Mug, Small 10 oz Mug, 6 oz Espresso Cup, Travel Tumbler, Cold Tumbler), coffee and tea (Coffee, Tea, Matcha, Syrups, Coffee Club), and accessories (Colour Kits, Lids, Sliding Lid, Charging, Cleaning + Care, Gift Cards), plus a featured product card at the right with a placeholder image, name, colour count, and price pair. The mega menu fades and rises into place over 180ms ease and is inert while hidden. On mobile the header collapses to wordmark, cart, and a menu button opening a slide-in drawer from the left over a dimmed scrim; the drawer panel slides in over 240ms ease while the scrim fades over 200ms ease, and the drawer lists the same shop, gift, corporate, and support destinations as large tappable rows.

## Hero product slider

The hero is a two-slide, full-bleed product stage. Slide one introduces the desk mug: eyebrow "Meet the new morning ritual", a large serif headline such as "Your perfect sip, held exactly there.", supporting copy explaining that the self-heating mug keeps every sip at the chosen temperature with on-mug control, a sliding lid, and dishwasher-safe care, and a primary pill button "Shop the Mug". Slide two introduces the travel tumbler: eyebrow "Introducing the Travel Tumbler", headline "Your perfect coffee, wherever the day goes.", copy about a slimmer cupholder fit, on-tumbler temperature control, and top-rack dishwasher safety, a colour-and-price line such as "Charcoal & Sandstone · From $124.00", and a button "Discover the Tumbler". Each slide is backed by a full-bleed labelled placeholder for looping product video — steam curling from a mug on a morning desk for slide one, a tumbler carried through a commute for slide two — with a small circular pause/play control for the background video. Prev/next arrow buttons sit at the stage edges, and two choice chips under the copy ("Mug" and "Tumbler · New") jump directly between slides; the track scrolls smoothly to the chosen slide, arrow keys move between slides when the track is focused, inactive slides are inert and aria-hidden, and a polite live region announces "Travel Tumbler, slide 2 of 2". The stage aspect ratio eases over 200ms when it changes between breakpoints. Under reduced motion the video does not autoplay and slide changes are instant.

## Sticky shop bar

Once the visitor scrolls past the hero, a compact sticky shop bar fades and slides in at the top or bottom edge of the viewport: a thumbnail placeholder, the featured mug name and size, its price pair, a size selector, and an "Add to cart" pill button. It appears and disappears with a 180ms ease opacity-and-transform transition (visibility flipping after the fade), and its button lifts slightly with a 120ms ease transform-and-shadow transition on hover. It never covers the header navigation on desktop and collapses to name, price, and button on small screens.

## Awards strip

A quiet trust strip follows: a small eyebrow such as "Recognised design & technology" and "Over 4 million cups kept warm", above a row of fictional press and award wordmarks rendered as text placeholders in muted ink — for example "The Morning Review", "Gear Journal", "Kitchen Quarterly", "Design Annual", "Home Tech Awards" — evenly spaced, wrapping to two rows on mobile. The strip is static; logos do not animate.

## Mug features trio

A section headed "Meet your new morning ritual." with the line "Everything you love about a warm mug, made easier." presents three feature cards in a row (stacking on mobile). Card one, "Set temperature on the mug": choose the preferred temperature with the button on the mug, or fine-tune it in the companion app. Card two, "More time with every cup": the included sliding lid keeps a drink warm for over three hours on a charge. Card three, "A simpler clean-up": top-rack dishwasher safe; let it dry completely before charging. Each card has a labelled photo placeholder above the heading — a thumb pressing the mug's control ring, a lidded mug beside a notebook, a mug on a dishwasher rack — on the pale sand band, with 8px corners. Cards reveal on scroll with the standard fade-and-rise.

## Ritual steps

"Pour. Set. Savor." is a three-step horizontal story. Step one, "Pour your favourite hot drink", over a placeholder of coffee being poured into a white mug. Step two, "Set your perfect temperature", over a sage-green mug with its indicator lights visible beside a notebook. Step three, "Enjoy it at your pace", over a slow coffee break with an open book. Numbered monospace ticks (01 / 02 / 03) sit above each heading. On desktop the three steps form an editorial triptych with staggered vertical offsets; on mobile they become a snap-scrolling rail with a progress hint.

## Product shelf

A section headed "Every Kilnlight." lays out the full range as product cards in a horizontal rail with prev/next controls and a counter. Cards: 16 oz Mug ("Best for bigger pours", fictional price pair $164.00 / $104.00), 14 oz Mug ("Everyday coffee", $154.00 / $114.00, badge "Most loved"), 10 oz Mug ("Smaller pours", $134.00 / $99.00), 6 oz Espresso Cup ($104.00 / $79.00), Travel Tumbler ("Slim, cupholder-ready", $124.00), and Cold Tumbler ("For iced drinks", $84.00). Each card shows a labelled product placeholder on sand, colour swatches as small circles with a ring on the selected colour, name, one-line use case, price pair with the compare-at price struck through, a star rating with a fictional review count, and an "Add to cart" button that appears or firms up on hover. Card images scale very slightly on hover over the long 500ms ease; swatch selection transitions border colour and transform over 150ms ease. Adding a product opens the cart drawer.

## Tumbler feature band

A full-width band on ink-dark ground introduces the tumbler: eyebrow "On the go", serif headline "Your perfect coffee. Wherever the day goes.", copy about the morning commute to the sidelines with a chosen temperature in a slimmer tumbler, a colour/size/price line "Charcoal & Sandstone · 16 oz · From $124.00", and a light pill button. The right half is a tall labelled placeholder showing the tumbler carried along for the day. Text is warm off-white; the accent appears only in the eyebrow and button hover.

## Community videos rail

"Kilnlight, in everyday life." introduces a rail of short vertical creator videos under the eyebrow "The Kilnlight community" and the line "See how to make it part of your day." Four or more 9:16 cards each carry a labelled video placeholder, a play glyph, a fictional creator handle such as @slowmorningsclub, and a caption such as "Spend a cozy reading night with me!", "A slow morning by the coast.", "Your morning coffee just got an upgrade.", and "How I get through the 9-to-5." Prev/next buttons scroll the rail by one card width with smooth behaviour (instant under reduced motion), disable at the ends, and the rail supports arrow-key navigation. Videos only play while in view and pause when scrolled away.

## Which one is right for you

A guidance section headed "Which Kilnlight is right for you?" pairs a short paragraph — choose the mug for desk or home (16 oz for bigger pours, 14 oz for everyday coffee, 10 oz for smaller pours), the travel tumbler for hot drinks on the go with a slim cupholder shape, and the cold tumbler for iced drinks — with a simple comparison table: rows for capacity, best for, battery warmth, lid, and dishwasher safety across the three families. The table uses hairline stone dividers, monospace figures, and collapses into stacked definition lists on mobile.

## Technology section

"The heater is the mug." explains the engineering on the pale sand band. A row of five monospace spec ticks — "Uniform temperature", "Precision sensors", "Auto sleep", "Long-lasting battery", "Temperature + battery LEDs" — sits above copy explaining that a built-in heater and precision sensors maintain the preferred drinking temperature, set directly on the mug or in the optional app, with LEDs showing the temperature setting and battery level while charging. A large labelled placeholder shows a cutaway-style product shot. A secondary link, "How Kilnlight works", leads to a fictional `.example` page.

## Trust and club band

A two-part band combines reassurance and subscription. First, a short trust row: free expedited shipping over a fictional threshold, a two-year warranty, and a 60-day home trial, each with a simple line icon placeholder. Second, the coffee club offer: headline "A year of coffee. A mug on us.", copy describing an annual plan at a fictional $310 for the year with a grey everyday mug in the first shipment, or a monthly membership at $26 per shipment, and a button "Join the Coffee Club" beside a labelled placeholder of coffee bags and a mug.

## Gifting band

"A gift they'll use tomorrow morning. And every morning after." presents gifting with a labelled lifestyle placeholder, copy about choosing a size and colour they'll love, quick links "Gift guide", "How they drink", "Match their style", and "Corporate bulk gifting", and a primary button "Shop gifts". Gift cards from a fictional $25 are mentioned as a fallback.

## Design award note

A slim, centred note records a fictional design nomination: "Our new website is nominated." with a line inviting visitors to explore the entry and a text link "View the entry". Keep it typographic and quiet, with a small laurel placeholder glyph.

## Cart drawer

A right-hand cart drawer slides over a dimmed overlay. Empty state: heading "Your cart is empty", a "Continue shopping" button, and a note that account holders can log in to check out faster. With items: line items with thumbnail placeholder, name, size and colour, quantity stepper, and line price; an "Estimated total" row; a note that shipping and taxes are calculated at checkout; and a full-width "Check out" pill button. The drawer and overlay transition with the default 200ms ease (transform on the panel, visibility on the wrapper), close on overlay click, close button, and Escape, and quantity changes update the header cart count and estimated total immediately. No real checkout is performed; the button is a placeholder action.

## Footer

The footer opens with a newsletter block: serif heading "Stay in touch.", one line promising first word on new colours and small-batch drops, an email field with a floating label and a pill submit button; submitting shows an inline fictional confirmation. Below, three link columns — Shop (all drinkware sizes, coffee and tea, accessories, gift cards), Resources (Technology, Design, Our Story, Blog, Support, Account), and Legal (Privacy, Terms, Warranty, Returns, Accessibility) — all pointing at `.example` destinations, followed by a bottom row with the wordmark, fictional copyright line, country/language selector placeholder, payment-method text placeholders, and social links as labelled text. Footer links underline-thicken on hover with the short 100ms ease.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load / scroll into view | Section blocks and cards (scroll-triggered reveal) | Fade in while rising 2rem to rest, staggered by cascade order | 600ms, delay 75ms per cascade step | cubic-bezier(0, 0, .3, 1) | CDP rendered + measured CSS |
| Scroll into view | Fade-only blocks | Opacity from near-zero to full | 600ms | cubic-bezier(0, 0, .3, 1) | Measured CSS |
| Hover / focus | Primary and secondary buttons | Background, colour, border colour, and slight transform change | 180ms | ease | CDP rendered + measured CSS |
| Hover | Header nav items | Underline border colour change | 150ms (border colour) / 100ms (underline thickness) | ease | CDP rendered + measured CSS |
| Hover / focus | Mega menu panel | Opacity, transform, and visibility | 180ms | ease | CDP rendered + measured CSS |
| Click | Mobile drawer panel / scrim | Panel slides from off-canvas left; scrim fades | 240ms panel / 200ms scrim | ease | CDP rendered (panel) + measured CSS |
| Scroll past hero | Sticky shop bar | Opacity and transform in/out, visibility delayed | 180ms (visibility 0ms after 180ms) | ease | CDP rendered + measured CSS |
| Hover | Sticky shop button | Lift and shadow | 120ms | ease | Measured CSS |
| Click / arrow keys | Hero slider track | Smooth scroll to chosen slide; inactive slides inert | not recorded (native smooth scroll) | not recorded | JS literal |
| Breakpoint change | Hero stage | Aspect-ratio adjustment | 200ms | ease | Measured CSS |
| Hover | Hero choice chips and thumbnails | Transform; border colour and shadow | 150ms | ease | Measured CSS |
| Hover | Product card image | Slight scale / opacity settle | 500ms scale; 400ms opacity | ease; cubic-bezier(.25,.46,.45,.94) | Measured CSS |
| Click | Colour swatches | Border colour and transform on selection | 150ms | ease | Measured CSS |
| Click | Rail prev/next buttons | Smooth scroll by one card; disabled at ends | not recorded (native smooth scroll) | not recorded | JS literal |
| Scroll into view | Community videos | Play while visible, pause when out of view | not recorded | not recorded | JS literal |
| Open / close | Cart drawer and overlay | Panel transform slide; wrapper visibility | 200ms | ease | CDP rendered + measured CSS |
| Open | Menu, search, and disclosure panels | Fade in while dropping 1.5rem to rest | 200ms | ease | Measured CSS |
| Scroll | Header show/hide on scroll | Top position transition | 150ms | ease-out | Measured CSS |
| Resize / scroll | Header logo wrapper | Width adjustment | 300ms | cubic-bezier(.52,0,.61,.99) | Measured CSS |
| Rotate | Announcement messages | Slide and fade swap | 250ms | ease | Measured CSS |
| Ambient | Decorative media zoom drift | Slow orbital scale drift, infinite | 30000ms | linear | Measured CSS |
| Scroll | Zoom-in media | Scale ratio tied to percentage of element seen | not recorded (scroll-linked) | linear transition 100ms | JS literal + measured CSS |
| Any | Reduced-motion preference | Non-essential animation and transitions removed; video autoplay off; instant slide changes | 0ms | none | Measured CSS + JS literal |

## Responsive

Breakpoints cluster at 750px and 990px, with a wide measure near 1180px and a small-phone adjustment near 549px. At desktop widths (1440×900 class) the header shows inline navigation with the mega menu, the hero stage is wide and cinematic, feature and ritual sections run three-across, the product shelf is a controlled rail, and the footer columns sit side by side. Between 750px and 990px the header tightens, grids drop to two columns, and rails gain swipe behaviour. Below 750px (390×844 class) navigation moves into the slide-in drawer, the hero stacks copy over media with the choice chips full-width, feature cards stack, ritual steps and product cards become snap-scrolling rails, the comparison table becomes stacked lists, the sticky shop bar condenses, and the footer stacks with the newsletter first. Touch targets stay at least 44px, body text never drops below 14px for reading copy, and horizontal rails never cause page-level horizontal scrolling.

## What does not exist

There is no cookie or consent banner, no chat widget, no pop-up discount modal on load, no countdown timer, no autoplay sound, no real checkout, payment, account, or order system, no blog or article pages beyond footer links, no product detail pages beyond the shelf cards and cart drawer described here, and no third-party review widget — ratings are static fictional text. The companion app is mentioned in copy only; it is not built.

## Build

Build one self-contained page with semantic landmarks (header, nav, main, section, footer), a small design-token layer for the seven measured colours, type sizes, radii, and the duration scale (100ms short, 150ms, 180ms, 200ms default, 240ms, 250ms announcement, 300ms medium, 400ms, 500ms long, 600ms extra-long), and vanilla JavaScript for the hero slider, rails, mega menu, drawer, sticky bar, cart state, and scroll reveals via IntersectionObserver with a root margin that triggers slightly before elements enter. Keep all media as labelled placeholder boxes with descriptive captions and correct aspect ratios. Wire the cart count, quantity steppers, and estimated total to real in-memory state. Honour `prefers-reduced-motion` in both CSS and JS. Use `.example` domains for every link and email address.

## Verify

Check that: the announcement bar, sticky header, mega menu, and mobile drawer all open and close by keyboard and pointer; the hero slider moves by buttons, chips, arrow keys, and swipe, announces slide changes, and pauses its background video on request and under reduced motion; the sticky shop bar appears only after the hero and adds the featured product to the cart; every rail scrolls by button and keyboard and disables its end buttons; swatches, size selectors, and quantity steppers update state and totals; the cart drawer traps and returns focus and closes on Escape; reveals fire once per block with the 600ms rise-and-fade and are disabled under reduced motion; the layout holds at 1440×900 and 390×844 with no horizontal page scroll; and no real brand names, real domains, external images, or consent banner appear anywhere.
