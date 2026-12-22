---
title: Cranklet Pocket Console
sourceUrl: https://play.date/
siteType: Product
author: tole
tags: handheld-console, product-landing, playful-hardware, game-store, specs
---

# Cranklet Pocket Console — a tiny handheld with a wind-up dial

## Role

You are a front-end builder recreating, from this specification alone, a long single-page product site for a fictional pocket game console. Build one self-contained page with semantic HTML, one embedded stylesheet, and a small amount of vanilla JavaScript for the sticky navigation colour change, the gallery lightbox, the newsletter form state, and gentle card tilt on hover. Everything named in this document is invented: the brand, the games, the people, the prices, and the copy. Do not import real product photography, real logos, real game art, or any third-party asset. Every visual is a labelled placeholder box drawn with CSS, so the page reads clearly as a layout and interaction study rather than a storefront clone.

## Goal

The page should feel like a toy brochure that grew up: huge friendly headlines, full-bleed colour bands that change as you scroll, a sticky pill navigation whose tint follows the section underneath it, and a steady rhythm of short, confident paragraphs next to oversized device placeholders. A visitor should understand within one screen that this is a small yellow handheld with a black-and-white reflective screen, a flip-out side dial, a season of surprise games delivered one per day, an on-device game store, free tools for making your own games, a desktop mirroring app, an education programme, a clear price, a full specification grid, a photo gallery, the story of the idea, the makers, a newsletter signup, and a help section. The tone is warm, plain-spoken, and a little mischievous; sentences are short, headings end with full stops, and the copy never sounds like a spec sheet until the actual spec sheet arrives.

## Rules

- Use only the fictional names, games, prices, and copy given here. Never substitute a real brand, studio, retailer, or product name anywhere in the page, its metadata, its alt text, or its code comments.
- Colours: use only the seven measured hex values listed in §1. Do not add gradients that introduce new hues, do not tint shadows with other colours, and do not invent extra accent colours for buttons or badges.
- Type: describe and implement type by character only — a rounded geometric humanist sans with generous x-height for everything, tight tracking on display headings, relaxed line-height on body copy. Do not name or load any proprietary font; use a local system sans stack that matches that character.
- Media: every image, video, screenshot, and photo is a labelled placeholder box with a dashed or solid border, a centred caption describing what would sit there, and the correct aspect ratio. No external image URLs, no stock photos, no emoji as icons.
- Links and email addresses use the `.example` suffix only, for example `https://shop.cranklet.example/` and `hello@cranklet.example`. Never use a real-looking domain.
- There is no cookie banner, no consent dialog, no age gate, and no pop-up of any kind. Nothing interrupts the first screen.
- Motion: implement only the timings in the §8A Motion Table. Anything marked "not recorded" must either be instant or omitted; do not invent durations, delays, or easing curves to fill gaps.
- Accessibility: visible focus rings on every interactive element, real buttons for actions, real links for navigation, alt-equivalent captions on placeholders, sufficient contrast on every colour band, and a `prefers-reduced-motion` block that disables the hero cloud blob wobble, the marquee, and card tilt.
- The page must work with JavaScript disabled for reading: all copy, specs, and placeholder captions visible; only the nav tint, lightbox, tilt, and form feedback are enhancements.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Signal yellow `#ffc833` — the hero band, the season band, primary call-to-action fills on dark bands, and the device body colour in placeholders.
- Ink `#312f28` — body text on light bands, borders, the dark "system" band background is the next value, and placeholder outlines.
- Deep charcoal `#212223` — the specifications band and footer-adjacent dark surfaces, with white text.
- Violet `#6c00ff` — the price band, the footer, primary buttons on light bands, and link colour on white.
- White `#ffffff` — the store band background, text on violet and charcoal, and card surfaces.
- Aqua `#21c6a9` — the education band background and its button fill, always paired with ink text.
- Signal orange-red `#ef5023` — reserved for form error text and the small "new" badges on game cards; never a background for large areas.

No other hex values anywhere, including shadows (use ink at low opacity), selection colour (yellow with ink text), and focus rings (violet on light, yellow on dark).

Type character: one rounded geometric humanist sans family throughout. Display headings are very large, bold, tightly tracked, sentence case, and end with a full stop ("The System.", "The Dial.", "All for just $179."). Body copy is a comfortable reading size with line-height around 1.5 and a measure near 34em. Small labels and spec headings are uppercase or small-caps in effect, letter-spaced, and quieter in weight. Buttons use the same family at semibold weight with sentence-case labels. Measured sizes from the reference stylesheet cluster around a 1em base with steps near 0.8em, 0.85em, 1.2em, 1.5em, 1.8em, 2.4em, and display sizes near 2.85rem, 3.85rem, 4rem, and 5rem; reproduce that ladder rather than a generic scale. Border radii measured in the reference cluster at 0.6rem for cards, 1em for panels and pills, 2em for large rounded containers, and 50% for circular badges; use those four values consistently.

## §2 Sticky navigation

A slim sticky bar sits at the top of the viewport for the whole page. On the left, a compact wordmark placeholder reading "Cranklet" in bold ink with a small registered-style superscript dot. Centre and right carry text links: Shop, Games, Make, Learn, Help, Sign In. At the far right, a pill-shaped violet button labelled "Buy Cranklet" with white text. The bar's background is translucent and its tint follows the colour band currently under it: grey over the hero's top strip, yellow over yellow bands, white over the store band, aqua over education, violet over price and footer. Text on the bar switches between ink and white to stay readable on violet. On narrow screens the centre links collapse behind a "Show menu" button that opens a simple stacked list; the buy button stays visible. The bar gains a subtle bottom border once the page is scrolled. A thin announcement strip above the bar on first load lists three fictional game names separated by middots — "A Joke Worth Two Coins", "Ratchet Garden", "Hidey Hollow" — with a "News" link at its end; it scrolls away and does not stick.

## §3 Hero

The hero occupies a grey-topped band that gives way to signal yellow. A wide placeholder box (16:9) labelled "Hero video placeholder — device waking, screen clock, dial flipping out" sits above or behind the headline area, with a caption noting that video is decorative and muted. The headline is the product name at display size, "Cranklet ®", followed by two short lines: "It's a tiny handheld game system with a bunch of brand-new games." and "We made Cranklet just for fun." Below, a large violet pill button "Buy Now" with an exclamation flourish in the label, and a secondary text link "See the games". The device placeholder beside the copy is a tall rounded rectangle in signal yellow with a black-and-white screen rectangle, a circular D-pad hint, two round buttons, and a side dial drawn as a small crank arm; label it "Device placeholder — front three-quarter view". Keep generous yellow negative space; nothing crowds the headline. Decorative soft cloud blob pieces (twelve, including pseudo-elements) drift in the hero background with the slow infinite wobble timed in §8A; they carry no text and are removed under reduced motion.

## §4 The System

A dark ink band with yellow headline "The System." and white body copy in a two-column arrangement on desktop: text left, exploded-view placeholder right labelled "Exploded view placeholder — shell, screen, board, battery layers". Copy, in your own arrangement of these fictional sentences: "Cranklet is familiar, but unlike anything you've ever seen. It has a very special black and white screen — not backlit, but super reflective — that looks way more amazing than you're probably imagining. It also has a peppy little processor, Wi-Fi, and a surprisingly loud loudspeaker. And when you're not using it, the screen doesn't turn off — it becomes a very nice low-power clock!" Emphasise "black and white screen", "super reflective", and "low-power clock" in yellow.

## §5 The Design

A white or light band, ink text, headline "The Design." Copy: "Thanks to our friends at a small industrial design studio, Cranklet looks incredible. It's colourful. It fits in your pocket. And we worked hard to make sure the buttons feel perfectly clicky and the dial action is silky smooth." Beside the text, a placeholder labelled "In-hand placeholder — device held in one palm, thumb on D-pad". A row of three small feature chips under the copy: "Pocket-sized", "Clicky buttons", "Silky dial", each a pill outline in ink with no fill.

## §6 The Dial

Headline "The Dial." on a yellow band. Copy in a playful question-and-answer rhythm: "Yes, the dial. Is it a gimmick? Nah. Does it charge the battery? Nope. Is it really fun? Yes, yes, yes. It's an analog controller that flips out from the side, allowing you to precisely dial in the action. Not every game uses it, but some really do." A wide placeholder labelled "Dial close-up placeholder — crank arm rotating, on-screen boat reeling in a fish" anchors the section, with a small caption naming a fictional example game, "Reel Trouble: A Fishing Fable". Add a simple interactive touch: dragging or arrow-keying a range input rotates a CSS dial arm and moves a progress fish; this is an enhancement, and its timing is not recorded, so keep it direct with no easing animation.

## §7 The Season and the store

Headline "The Season." Copy: "Here's the truly unique bit. There are many games for Cranklet, and you can buy them from our game store. But your new Cranklet also comes with a season of games. Once you set up your device, you'll receive a brand new game every day, for a week, starting with the breakout hit Burrow Bear. We call this Season Zero, the starting point to your Cranklet journey. And there are more seasons to discover in the store, each with its own schedule. It's the fun of weekly game discovery, built right into the system." Below, a grid of eight game-card placeholders for Season Zero, each a 4:3 box with a fictional title and one-line genre: Burrow Bear (cozy digging), Inventory Hero (backpack puzzler), Boomerang 360 (arcade), Laser Lagoon (shooter), Cribbage Cove (cards), Ratchet Garden (platformer), Star Sled (racing), Word Trip (letters). Cards have ink borders, 0.6rem radius, white or light-grey fills, and tilt slightly on hover per §8A. Three season tabs — Season One, Season Two, Season Three — sit above the grid as pill buttons; switching them swaps the card titles to other fictional sets, with the swap itself instant (timing not recorded). Then a white band, headline "The Store.", copy: "The fun continues with awesome new games made by developers around the world. Install our favourites from the on-device store, a little game shop right on your Cranklet. Grab some games!" A horizontally scrolling marquee strip of small game-cover placeholders runs beneath, moving continuously per §8A, pausing on hover and under reduced motion. A violet pill button reads "Browse the store" linking to `https://store.cranklet.example/`.

## §8 Make your own, mirror, education

Three stacked bands. First, yellow again, headline "Your games?" Copy: "You can also make your own Cranklet games. Our SDK is free to download, no special hardware required. And with the Pulpbox game maker, all you need is a web browser. Plus, sideloading games onto your Cranklet is easy." Placeholder labelled "Dev tools placeholder — editor, simulator, and sprite sheet windows", button "Visit the developer site" to `https://dev.cranklet.example/`. Second, a light band, headline "Big Screen Optional." Copy: "If you ever want to play on another screen, we've got that covered with the Cranklet Mirror app. It streams gameplay in real time to a desktop computer. Handy for recording your playthrough or using alternative controllers." Placeholder labelled "Mirror placeholder — laptop and device showing the same game", button "Get Mirror" to `https://mirror.cranklet.example/`. Third, an aqua band, headline "Cranklet for Education", subhead: "Its simplicity and scope make it perfect for teaching programming and game design." Copy: "Students create real, playable games on a device they can hold in their hands. They code on their computers, test on the device, then fine-tune. It's experiential, project-based, learning by doing at its very best. Qualified education customers receive a 15% discount on all hardware and accessories." Button "Learn more" to `https://learn.cranklet.example/`, ink text on white fill.

## §8A Motion Table

Only these measured timings may be implemented. Re-capture R19 on 23 Dec 2026 (desktop 1440×900 and mobile 390×844) produced genuine CDP animation events in both viewports — desktop 27 genuine of 27 started (29 raw), mobile 40 genuine of 42 started (49 raw, 2 zero-duration excluded); no loader, spinner, skeleton, or consent artefacts, and no consent or gate clicks. Rows marked CDP were directly observed in that capture; the remaining rows rest on measured stylesheet and script values only. Anything not listed is "not recorded" and must be instant or omitted.

| Element | Trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hero cloud blob pieces (12 pieces including pseudo-elements) | Page load, continuous | Soft blob wobble, infinite alternate; per-piece durations 3000ms (delay 220ms), 3500ms (delay 0ms), 4500ms (delay 660ms), and 5000ms (delays 120ms, 180ms, 200ms, 310ms, 570ms, 700ms, 810ms, 920ms, 1000ms) | 3000ms / 3500ms / 4500ms / 5000ms | linear | CDP re-capture R19, desktop + mobile |
| Nav bar tint | Scroll into a new colour band | Background colour cross-fade | 250ms | ease-in-out | CDP re-capture R19, desktop + mobile |
| Nav link underline / background position | Hover, focus | Background-position slide | 250ms | ease-in-out | measured CSS |
| Game card | Hover enter / leave | Transform tilt and lift | 150ms | ease-in-out | measured CSS and script literal |
| Season card wrapper | Tab switch | Transform settle | 300ms | ease-in-out | measured CSS |
| Button colour / shadow / transform | Hover, focus | Colour, box-shadow, and transform transition | 200ms | ease | CDP re-capture R19, desktop (colour) + mobile (colour, box-shadow, transform) |
| Generic fade elements | Class toggle | Opacity fade | 250ms | ease-in-out | measured CSS |
| Secondary fade elements | Class toggle | Opacity fade | 300ms | ease | measured CSS |
| Gallery lightbox | Open / close | Opacity and scale | 250ms | ease | measured CSS variable |
| Store marquee strip (two pseudo-element layers) | Page load, continuous | Horizontal scroll loop, infinite alternate / alternate-reverse | 40000ms | linear | CDP re-capture R19, desktop + mobile |
| Hero video reveal | Load | not recorded | not recorded | not recorded | unobserved |
| Scroll-triggered section reveals | Scroll | not recorded | not recorded | not recorded | unobserved |
| Season tab content swap | Click | not recorded | not recorded | not recorded | unobserved |
| Dial drag interaction | Pointer / keys | not recorded | not recorded | not recorded | unobserved |
| Newsletter submit feedback | Submit | not recorded | not recorded | not recorded | unobserved |
| Mobile menu open / close | Click | not recorded | not recorded | not recorded | unobserved |

The soft blob wobble and the marquee scroll are now tied to visible homepage elements by the R19 CDP capture, with the exact durations, delays, linear easing, and infinite alternate directions in the table above; implement those as written, and remove both under reduced motion. Other keyframes named in the reference stylesheet (scale, rotate, pulse) remain character notes only — their durations were not tied to visible homepage elements in either capture, so do not attach invented timings to them. If you use a pulse on the "new" badge, it must be removed under reduced motion and its timing labelled not recorded in code comments — or simply omit it. One interrupted button colour transition measured 44ms in the mobile capture is a reversal artefact of the 200ms transition, not a separate design timing; do not implement it.

## §9 Price

A violet band, white text, headline "All for just $179." Copy: "Includes the full Season Zero of games — eight original titles, delivered one per day, at no extra charge. Free shipping within the country. Visit the shop." A yellow pill button "Visit the Shop" with ink text, linking to `https://shop.cranklet.example/`. A device placeholder in profile view, labelled "Device placeholder — side profile with dial folded flat", sits beside the copy. Keep the band short and punchy; it is a palate cleanser before the specs.

## §10 Specifications and gallery

A deep charcoal band, headline "The Specs." in yellow, followed by a responsive grid of specification groups, each with a small uppercase heading and plain list items: Battery — 12 days standby clock, 7 hours active. CPU — 160 MHz low-power core, SDK supports Lua-like scripting and C. Storage — 16 MB RAM, 4 GB flash. Size — 74 × 72 × 9 mm. Included — device, user guide, USB cable. Wireless — 2.4 GHz Wi-Fi. Sound — built-in mono speaker, stereo headphone jack, condenser mic. Display — 400 × 240, 1-bit reflective. Inputs — D-pad, A and B buttons, sleep and menu, 3-axis accelerometer, side dial. Cost — $179 plus tax, free shipping. Above or below the grid, a gallery strip of six photo placeholders with captions: "Screen close-up", "Retail box, lid open", "Three devices on a desk", "Hands opening the cover", "Device beside dice on a wooden tray", "Devices at three angles". Clicking a gallery placeholder opens the lightbox (§8A timing) with previous/next buttons and a close button; Escape closes it; focus returns to the thumbnail. A text link "See it for yourself" scrolls to the gallery.

## §11 Idea, makers, newsletter, help, footer

Headline "The Idea." with a large pull-quote in a rounded speech-bubble panel: "If we made hardware, and built a tiny little game system that came with lots of surprise games, would that make people happy?" Headline "Who Made It?" Copy: "Cranklet was created by Fableworks, a small fictional studio making desktop software since 2004 and publishing odd, joyful games. Learn more from the first episode of our podcast." Buttons: "Listen to the podcast" and "View credits", both `.example` links. Headline "Stay in Touch!" Copy: "Sign up to get Cranklet news. Only the important stuff." An email field with label "Email Address" and a yellow submit button "Notify Me"; on submit, validate in-page, show an inline success message ("You're on the list. Talk soon.") or an orange-red error, with no network request and no timing animation (not recorded). Headline "Need Help?" Copy: "We're here. Head on over and we'll get you sorted." Button "Help / Contact / FAQ" to `https://help.cranklet.example/`. The footer is violet with white text: columns for Games, News, Podcast, Developer, Pulpbox, Education, Mirror app, Help, Press, Privacy, Store terms, Refund policy, Sign in, Sign up — all `.example` links — plus a fictional postal address, "Fableworks, 120 Example Street, Suite 4, Portland, OR 97205", a trademark line "Cranklet is a registered trademark of Fableworks", and a copyright line with the current year. A "Follow us" row uses text links only, no brand icons.

## Responsive

Reference observation covered a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths were not directly verified, so treat the breakpoints below as measured stylesheet values rather than observed layouts. Measured breakpoints cluster at 620px, 670px, and 1100px, with a small-screen rule from 240px. Implement: below 670px, single column everywhere, display headings near 2.85rem, nav links behind the "Show menu" button, game grid two columns, spec grid one column, hero placeholder full width. Between 670px and 1100px, two-column text/placeholder arrangements where space allows, game grid three columns, spec grid two columns. At 1100px and above, max content width near 1100px centred, display headings up to 5rem, game grid four columns, spec grid three columns, hero copy and device side by side. Colour bands always bleed full width; only inner content is constrained. Touch targets at least 44px on mobile. The hero blob wobble, marquee, and tilt are disabled under `prefers-reduced-motion`, and a dark-scheme media query may swap band order of ink and white only if contrast is preserved — otherwise omit it; its exact reference behaviour is not recorded.

## What does not exist

No cookie or consent banner. No account creation form on this page (sign-in is a link only). No shopping cart, checkout, or payment fields. No search box in the main flow. No comments, ratings, or reviews. No real photography, real game art, real logos, or external embeds. No autoplaying sound. No chat widget. No pricing tiers or comparison table — one price, stated plainly. No countdown timers, stock counters, or urgency banners. No footer newsletter duplicate; the signup appears once, in §11.

## Build

Deliver one HTML file with embedded CSS and a small script block. Structure: announcement strip, sticky nav, main with one section per numbered band above in order, footer. Use CSS custom properties for the seven palette values and the four radii. JavaScript responsibilities, in order: observe colour bands and set the nav tint class on scroll; card tilt on pointer move with the 150ms ease-in-out transform from §8A, resetting on leave; season tab title swap (instant); gallery lightbox open/close with focus management and the 250ms ease opacity/scale; newsletter validation with inline messages; dial range input rotating the CSS arm directly. No frameworks, no external requests of any kind, no analytics. Placeholder boxes share one component class with a caption element, so swapping in real art later is a one-line change. Comment the motion values with their §8A row names so a reviewer can audit them.

## Verify

Check, in order: (1) only the seven §1 hex values appear in the stylesheet; (2) no real brand, studio, game, or domain name appears anywhere, and every link and email ends in `.example`; (3) every media element is a labelled placeholder with the right aspect ratio; (4) each §8A duration and easing matches the table exactly, and nothing marked "not recorded" has an invented timing; (5) at 1440×900 the nav tint changes across at least four bands while scrolling, and at 390×844 the menu button, two-column game grid, and single-column specs all hold without horizontal scroll; (6) keyboard-only pass reaches every link, button, tab, gallery item, and form field with a visible focus ring, and Escape closes the lightbox; (7) with JavaScript disabled all copy and specs remain readable; (8) with reduced motion enabled the hero blobs and marquee are static and cards do not tilt; (9) the newsletter accepts a valid address, rejects an invalid one with the orange-red error, and makes no network request; (10) headings descend in order and each colour band's text passes contrast against its background.
