---
title: Munchpop
sourceUrl: https://eatsnackish.com
siteType: Food & Drink
author: tole
tags: chips, protein, marquee, playful, ecommerce
---

# Munchpop

## Role

You are a front-end developer building the website of Munchpop, a protein-powered potato chip company. The site has two views in one page. The homepage is a single scrolling column: a brown announcement bar, a pale yellow navigation bar with an orange lowercase wordmark, a full-screen hero photograph of five colourful chip bags standing in snow under a bright blue sky with snow falling over it and no headline text at all, a horizontally scrolling "crunch attack" marquee strip, a five-card "shop the flavors" row with a "shop all" pill, a "NEW! MUNCHPOP IS AT FRESHMART" image-and-text band, a "munchpop tv" video panel rendered as a still, a "why munchpop?" band with four claim chips and a comparison image, a three-card "what are people saying?" review row, another "shop all" pill, a "follow @munchpop" image grid, a centred newsletter block, and a footer in columns with certification badges. The second view is an "our story" page: the same navigation, a big headline, one intro paragraph, a five-entry timeline, and the same footer. The "our story" nav item and the "About Us" footer link switch to the story view; the wordmark switches back. Every other control is inert, because where it leads or what it opens was never verified. No real photography is loaded: every image area is a labelled placeholder box in a warm or sky tone, and no video or audio exists anywhere.

## Goal

The site should feel like a toy aisle for grown-ups: loud, rounded, lowercase, and cheerful. Pale cream carries the page, brown carries the text and the announcement bar, pale yellow fills the navigation, and orange shouts the wordmark and the buttons, while the five chip bags supply red, green, orange, yellow, and pink accents described in words. A very heavy rounded display lettering carries every headline, mostly lowercase; a smaller bold rounded sans-serif carries body copy, navigation, and buttons. Motion is constant but gentle: snow drifts down over the hero forever, the marquee strip scrolls sideways forever, wavy decorative edge strips slide in a seven-second loop, two floating badges near the top of the page wander and wave on slow loops, flavour cards lift their imagery and reveal an overlay on hover, and every pill button nudges, shadows, and recolours in a quick 220 ms. Nothing ever blocks reading, and everything except the loops ends settled and still.

## Rules

- Use only the fictional brand, flavours, retailer, people, reviews, and copy in this prompt. Invent no further products, claims, prices, dates, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing; the snowfall and the marquee are the two disclosed exceptions, built as slow continuous loops whose exact period was not recorded.
- The marquee really moves: build it as a continuous linear sideways scroll of its repeated phrases, duplicated so the loop never shows a gap. Its exact period is not recorded; choose a slow, readable pace and state nothing more precise.
- The snowfall really falls: white dots drift slowly downward over the hero image and loop forever. Its exact period is not recorded; choose a slow fall.
- The wavy edge strips really slide: one full loop in 7,200 ms, linear, repeating forever, on desktop and mobile alike.
- The two floating badges really move: one wanders on a 6,800 ms ease-in-out loop, the other waves from the corner on a 5,600 ms ease-in-out loop, both repeating forever and never intercepting clicks.
- Pill buttons and quick-add buttons respond on hover in 220 ms with the recorded easing; flavour card imagery and overlays respond in 300–500 ms as recorded. On touch screens these hover states simply never fire.
- No cart drawer, checkout, account area, login, search, store locator, or email-capture pop-up is built, whatever the buttons say. The cart icon, "QUICK ADD", "find in store", "shop all", and the signup button are inert.
- The hero carries no headline, subheading, or button. Do not add one; the photograph and the snowfall are the whole hero.
- Every photograph is a labelled placeholder box. Load no real image, logo, icon font, or media file, and build no video element for the television panel.
- The only contact-style text allowed is the placeholder address given in the newsletter section, on an `.example` domain.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#7b4c36` — warm brown. The announcement bar, body text, headings on cream, and the footer text.
- `#d66c0b` — burnt orange. The wordmark, primary pill buttons, and orange accents.
- `#fcaa00` — amber. Highlights, claim chips, stars or dots where used, and the brighter edge of orange panels.
- `#ffde9d` — pale yellow. The navigation bar fill and soft section washes.
- `#ffcdb0` — peach. Placeholder photograph fills and soft card grounds.
- `#bde6a2` — pale green. One flavour card ground and gentle accent washes.
- `#99def3` — sky blue. The hero sky placeholder tone and cool accent washes.

Pale cream, described in words, is the page ground. White carries cards and text on brown or orange. The five chip bags are red, green, orange, yellow, and pink, all described in words; add no further hex for them. Black appears only at partial opacity for shadows and hairlines.

Type has two characters. Headlines use a very heavy, rounded, bold display face with tight line-height, set large and mostly lowercase, with punctuation kept exactly where the copy has it. Body copy, navigation, flavour names, claims, and buttons use a smaller bold rounded sans-serif at a comfortable reading size, also mostly lowercase; the few uppercase moments — "QUICK ADD", the retailer band heading, and the footer badges — stay uppercase. No proprietary font name is specified; choose freely available faces with those characters.

## Announcement bar

A thin full-width brown bar at the very top, with one centred line of small bold pale text: "📍 find us in store!". The bar is static and inert; clicking it goes nowhere. A sliding strip transition of 300 ms with an ease curve was recorded on a horizontal slider track in this region, so if the bar's message is built as a slider track it may slide on that timing, but no message rotation was verified: keep the single message above visible and still, and invent no further messages.

## Navigation

Below the announcement bar sits a pale yellow navigation bar. On the left, the wordmark "munchpop" in the heavy rounded display face, orange, lowercase. The links read "shop", "our story", "find munchpop", "let's be friends", and "login", in bold brown lowercase sans-serif, and a cart icon button sits at the right end showing a count of "0". The bar is sticky: on scroll it can translate away and return with a 300 ms transition using cubic-bezier(0.4, 0, 0.2, 1), and its bottom corners and the page's top padding adjust on the same 300 ms timing. "our story" switches to the story view, and the wordmark switches back home. "shop", "find munchpop", "let's be friends", "login", and the cart icon are inert and open nothing. On a narrow screen the links collapse behind a menu toggle; the drawer and its three toggle lines animate over 300 ms with cubic-bezier(0.4, 0, 0.2, 1) — the drawer fading and translating, the outer lines rotating into a cross and the middle line fading out. The drawer lists the same links, "our story" still switches views, and the rest stay inert.

## Hero

The hero is a full-screen photograph panel, rendered here as a sky-blue placeholder box labelled "Photograph: five colourful chip bags standing in snow under a bright blue sky". The five bags stand in a row in the snow, coloured red, green, orange, yellow, and pink in words, and white snow dots fall slowly and continuously over the whole panel, looping forever; the exact fall period is not recorded, so choose a slow drift and keep it gentle. There is no headline, no subheading, and no button anywhere in the hero. Two decorative floating badges sit near the top of the page over this region, rendered as small labelled placeholder shapes that never intercept clicks: one near the top-right wanders gently on a 6,800 ms ease-in-out loop, and a second at its corner waves on a 5,600 ms ease-in-out loop, both repeating forever on desktop and mobile. Under reduced-motion preferences the snow and both badges hold still.

## Marquee strip

Directly under the hero, a horizontal strip carries two phrases alternating and repeating: "crunch attack" and "protein-powered potato chips", in the heavy rounded display face. The strip scrolls continuously sideways in a seamless linear loop, its content duplicated so no gap or jump ever shows; the exact loop period is not recorded, so choose a slow-to-medium readable pace. It never pauses on hover, carries no links, and its text is decorative: screen readers should meet each phrase once, not endlessly. Wavy decorative edge strips of the kind that border sections on this site slide sideways in a 7,200 ms linear loop, repeating forever at both widths; where a section edge is wavy, animate it on that timing and keep the wave shape itself a simple repeating scallop in a palette colour.

## Shop the flavors

The heading reads "shop the flavors" in large lowercase display lettering. Five flavour cards sit in a row, each with a placeholder photograph box of its chip bag, the flavour name in bold, two claim lines, and a full-width "QUICK ADD" button. The five cards, in order: "flaky salt", "sour cream & chive", "cheddar chili crunch", "smoky maple bbq", and "cinnamon cloud" — each with the lines "8g protein" and "gut-happy fiber" beneath its name. Card grounds rotate through the pale palette tones and the bag colours described in words. On desktop hover, a card's imagery layer and its soft shadow layer scale and fade over 500 ms with cubic-bezier(0.18, 1, 0.3, 1), an overlay layer fades in over 300 ms with cubic-bezier(0, 0, 0.2, 1), the caption block at the card's foot fades over 500 ms with cubic-bezier(0.4, 0, 0.2, 1), and small carousel-style controls at the card's sides fade in over 300 ms with cubic-bezier(0.4, 0, 0.2, 1). The "QUICK ADD" button itself transitions opacity, visibility, translate, and box-shadow over 220 ms with cubic-bezier(0.22, 1, 0.36, 1), lifting slightly with a deeper shadow on hover; it is inert and adds nothing to any cart. Beneath the row, centred, a pill button labelled "shop all" in orange with white text; it transitions background colour, colour, translate, and box-shadow over the same 220 ms with the same easing on hover, and it is inert.

## Retailer band

An image-and-text band: a placeholder photograph box labelled "Photograph: chip bags on a supermarket shelf" beside the heading "NEW! MUNCHPOP IS AT FRESHMART" in large display lettering, the one shouty uppercase moment on the page, and a pill button labelled "find in store". The button uses the standard 220 ms hover transition with cubic-bezier(0.22, 1, 0.36, 1) and is inert; no store locator, map, or list of shops exists.

## Munchpop TV

The heading reads "munchpop tv", with the line "Munchpop TV: Chips, but make it TV." beneath or beside it. Below sits one wide video panel, rendered as a still placeholder box labelled "Video still: a chip bag hosting a tiny television show". There is no video element, no play button that works, no sound, and no autoplay; the panel is a picture that sits still. A large invisible overlay button transition of 420 ms opacity and a sliding panel transition of 420 ms translate with cubic-bezier(0.16, 1, 0.3, 1) were recorded in the page's overlay layer, but no drawer or overlay is built in this replica; those values are recorded in the motion table for honesty only.

## Why munchpop?

The heading reads "why munchpop?" and the line beneath it reads "the chip that actually crunches back." Four claim chips sit in a row or wrap: "8g protein", "prebiotic fiber", "no seed oils", and "no added sugar", each a small rounded label in amber or pale yellow with brown text. Beside or below the claims sits a placeholder image box labelled "Illustration: munchpop vs. other chips", a comparison graphic against ordinary chips. The section is static apart from the wavy edge treatment where used; the chips are labels, not buttons, and open nothing.

## What are people saying?

The heading reads "what are people saying?" Three review cards sit in a row on white or pale grounds with soft corners, each holding one short quote in bold rounded type: "the loudest crunch i have ever heard.", "i hid the bag from my own family", and "tastes too good to be a health food". No names, star ratings, or dates appear on the cards, and the cards are not links. Beneath the row, centred, the "shop all" pill appears again, identical to the one under the flavours, with the same 220 ms hover transition, and equally inert.

## Follow grid

The heading reads "follow @munchpop". Below it, a grid of still placeholder image boxes labelled as social photographs — hands holding bags, chips mid-air, a picnic blanket — in the pale palette tones. The tiles are not links, open nothing, and carry no captions, counts, or handles beyond the heading.

## Newsletter

A centred block on a pale yellow or peach wash. The heading reads "get 15% off your first order" and the line beneath reads "join the crunch club". Below sit an email input with the placeholder "you@munchpop.example" and a pill button labelled "sign up". The input and button are inert: nothing submits, validates, or confirms, and no success message exists. No pop-up version of this signup appears anywhere on the site.

## Footer

A footer in columns on cream or pale yellow. It carries the wordmark "munchpop" in orange display lettering, link columns reading "Shop", "Merch", "About Us", "Find in Store", "Creator Club", "Careers", "Contact", "Terms & Conditions", "Privacy Policy", "Accessibility", and "FAQ", and a row of four badges reading "Non-GMO", "Gluten Free", "Kosher", and "Women Owned". The closing line reads "© 2026 Munchpop". "About Us" switches to the story view; every other footer link is inert. No address, phone number, or further contact detail exists.

## Our story view

The story view keeps the announcement bar, navigation, and footer, and replaces everything between. The headline reads "chips, every single day" in huge lowercase display lettering. Beneath it, one intro paragraph: "Feeling a little munchy? Us too. Life is too short not to eat chips every single day. So we built Munchpop and changed what a chip could be. Now we eat chips every day, and you can too." Below the paragraph, a timeline of five entries, year then line: "2020 — Maya creates Sweetroot"; "2024 — The vision for Munchpop is born"; "2025 — The everyday chip for a new generation"; "2026 — A women-led crunch club is built"; "TODAY — Munchpop launches in the world!". The timeline is static text with simple markers; it does not fill, scrub, or animate on scroll, and its entries are not links. The story view appears in its final visible state when switched to, with the snowfall, marquee, badges, and wavy edges behaving exactly as on the homepage wherever those elements appear.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Snowfall | Continuous | Hero photograph panel | White dots drift slowly downward over the bags, looping forever; exact period not recorded | not recorded | not recorded | not recorded | not recorded |
| Marquee | Continuous | "crunch attack" / "protein-powered potato chips" strip | Seamless sideways scroll of the duplicated phrases, looping forever; exact period not recorded | not recorded | not recorded | linear | not recorded |
| Wavy edge strips | Continuous | Decorative scalloped section edges | The wave pattern slides sideways in a seamless loop, seven identical strips running at once | 7,200 ms | 0 ms | linear | wave (infinite) |
| Floating badge wander | Continuous | Badge near the top-right of the page | Gentle wandering drift, returning to its start each loop | 6,800 ms | 0 ms | ease-in-out per keyframe | badge-wander (infinite) |
| Floating badge corner wave | Continuous | Second badge at the first badge's corner | Slow waving motion, returning to its start each loop | 5,600 ms | 0 ms | ease-in-out per keyframe | badge-corner-wave (infinite) |
| Pill and quick-add hover | Hover | "shop all", "find in store", "QUICK ADD", outline and solid buttons | Slight lift with deeper shadow; background colour, colour, opacity, and visibility transition together | 220 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | translate, box-shadow, background-color, color, opacity, visibility transitions |
| Flavour card imagery | Hover (desktop) | Card image layer and shadow layer | Imagery and shadow scale and fade as the card is hovered | 500 ms | 0 ms | cubic-bezier(0.18, 1, 0.3, 1) | scale and opacity transitions |
| Flavour card overlay | Hover (desktop) | Card overlay layer | Overlay fades in over the card | 300 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | opacity transition |
| Flavour card caption | Hover (desktop) | Caption block at the card's foot | Caption fades as the card state changes | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | opacity transition |
| Card side controls | Hover (desktop) | Small controls at the card's sides | Controls fade in at the card's edges | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | opacity transition |
| Sticky header | Scroll | Navigation bar | Bar translates away and returns; bottom corners and page top padding adjust with it | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | translate, border-radius, and padding transitions |
| Mobile menu drawer | Tap | Drawer and toggle lines | Drawer fades and translates; outer toggle lines rotate into a cross, middle line fades | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | opacity, translate, and rotate transitions |
| Slider track | Slide change | Horizontal slider track in the announcement region | Track translates between slides; no message rotation is built | 300 ms | 0 ms | ease | transform transition |
| Overlay layer | Recorded only | Full-screen overlay and sliding panel | Recorded from the page's overlay layer; no drawer or overlay is built and the cart stays inert | 420 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) translate, cubic-bezier(0.4, 0, 0.2, 1) opacity | translate and opacity transitions |
| Television panel | Load | "munchpop tv" panel | Still picture; no video element, no playback | not recorded | not recorded | not recorded | not recorded |
| Story timeline | Scroll | Five timeline entries | Static markers and text; no fill or scrub | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the wavy strips, both badges, the 220 ms button hover, the card hovers, the sticky header, and the mobile drawer were all seen running at desktop and phone widths, the card hovers on desktop only. The snowfall and marquee run continuously but no period was measured for either, so both are built as slow loops with no number claimed. The overlay row is recorded for honesty and deliberately not built.

## Responsive

Two widths were exercised: a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the loop and hover timings above held at both, with the card hover layers firing on desktop only. On the phone, the navigation links collapse behind the menu toggle with its 300 ms drawer, the hero stays a full-screen panel with falling snow and no headline, the five flavour cards stack or scroll in a single column with their "QUICK ADD" buttons full width, the retailer and "why munchpop?" bands stack image over text, the three review cards stack, the follow grid drops to fewer tiles across, the newsletter input and button stack full width, and the footer columns wrap. No exact breakpoint values were recorded; choose breakpoints that achieve those layouts, and keep every loop and transition timing identical across widths. Hover states simply never fire on touch screens, and nothing essential may hide behind them.

## What does not exist

- No cookie or consent banner, age gate, or privacy prompt of any kind.
- No email-capture pop-up, discount overlay, or marketing modal; the only signup is the inert newsletter block.
- No hero headline, subheading, or hero button.
- No working cart, cart drawer, checkout, account area, login, search, or store locator; the cart icon, "QUICK ADD", "find in store", and "shop all" never change anything.
- No working email signup, validation, or success message.
- No nav or footer destinations beyond "our story" and "About Us" switching views and the wordmark returning home.
- No video element, audio, sound toggle, or autoplay media; the television panel is a still.
- No prices anywhere; no product page for any flavour.
- No review names, star ratings, dates, or review submission.
- No timeline animation, progress fill, or entry links.
- No real photography, logo files, or icon fonts; every image is a labelled placeholder box.
- No address, phone number, or contact details beyond the `.example` placeholder in the newsletter input.
- No colours beyond the seven measured hex values, cream and bag colours described in words, white, and black at partial opacity.

## Build

Build one self-contained page with two views switched by plain scripting and no page reload: the homepage view and the story view. "our story" and "About Us" open the story view; the wordmark returns home; switching scrolls to the top and plays no transition. The announcement bar, navigation, and footer stay in place across both views. Generate the snowfall with a small set of white dots drifting downward on a slow continuous loop, the marquee as duplicated content translating sideways seamlessly, the wavy edges as repeating scallop strips translating over 7,200 ms linear, and the two badges on their 6,800 ms and 5,600 ms ease-in-out loops, all pointer-transparent where decorative. Buttons lift on hover over 220 ms with cubic-bezier(0.22, 1, 0.36, 1); flavour cards run their 300–500 ms hover layers on devices that can hover. The sticky header translates on scroll over 300 ms, and the mobile drawer and toggle lines animate over 300 ms. Under reduced-motion preferences, the snow, marquee, wavy strips, and badges hold still and hover transitions become instant. Placeholder photograph boxes are flat fills in the measured peach, pale yellow, pale green, or sky tones, each with a centred caption naming the photograph it stands for. All inert buttons and links should still be real, focusable controls with visible focus states; they simply do nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the seven hex values as the only hex in the stylesheet.

## Verify

- The brown announcement bar shows "📍 find us in store!" and stays still; the pale yellow navigation shows "munchpop", "shop", "our story", "find munchpop", "let's be friends", "login", and a cart icon with "0".
- The hero is a full-screen sky placeholder with five bags in snow, snow falling continuously, two badges wandering and waving on their 6,800 ms and 5,600 ms loops, and no headline or button anywhere in it.
- The marquee scrolls "crunch attack" and "protein-powered potato chips" seamlessly forever, and wavy section edges slide on the 7,200 ms linear loop.
- "shop the flavors" shows the five flavours in order, each with "8g protein", "gut-happy fiber", and "QUICK ADD"; card hovers run their 300–500 ms layers on desktop, buttons lift over 220 ms, and "shop all" sits centred beneath, inert.
- The retailer band reads "NEW! MUNCHPOP IS AT FRESHMART" with an inert "find in store"; "munchpop tv" shows its line and a still panel with no video element; "why munchpop?" shows "the chip that actually crunches back.", the four claim chips, and the comparison placeholder.
- The three review quotes appear verbatim, followed by the second "shop all" pill, the "follow @munchpop" grid, the newsletter with "get 15% off your first order", "join the crunch club", the `.example` placeholder, and an inert "sign up".
- The footer shows the wordmark, the eleven links, the four badges, and "© 2026 Munchpop"; "About Us" and "our story" open the story view with "chips, every single day", the intro paragraph, and the five timeline entries, and the wordmark returns home.
- At 390 by 844 the menu toggle opens and closes the drawer over 300 ms, cards and bands stack as described, and all loop timings match desktop.
- No banner, pop-up, cart drawer, checkout, working signup, hero headline, video, price, real media, or extra colour appears anywhere, and the only hex values in the build are the seven measured ones.
