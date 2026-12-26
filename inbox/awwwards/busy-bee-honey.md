---
title: Amber Hollow
sourceUrl: https://www.busybeehoney.com/
siteType: Food & Drink
author: tole
tags: honey, traceability, e-commerce, playful, editorial
---
# Amber Hollow

## Role
You are a senior front-end developer and interaction designer rebuilding a single-page marketing and shopping homepage for a fictional raw-honey brand. Work from this specification alone. Every brand name, person, product, place, price, quotation, and line of copy below is invented for the rebuild; use it as written rather than substituting anything from elsewhere. Media are labelled placeholder boxes, never fetched imagery. Links point only to in-page anchors, invented internal paths, or `https://amberhollow.example/...` addresses, and any email address uses an `.example` domain.

## Goal
Build a warm, loud, storybook homepage that sells traceable raw honey through sheer typographic scale and constant small motion. The page argues one idea from top to bottom: a jar should be traceable from flower to hive to harvest to table. It opens with a full-viewport hero whose headline is set at poster size, follows with a repeating marquee ribbon, a journey section, a best-sellers product row, a family-story band, a review grid, a retailer band, a store-finder call to action, and a large footer. Animated bee mascots with flapping wings recur throughout as separators, marquee ornaments, and hover companions, and a rotating circular emblem overlaps section boundaries. The tone is cheerful and confident, never minimal: cream paper backgrounds, deep brown ink, saturated honey yellow, and accent bands of dusty blue, leaf green, and brick red.

## Rules
- One page only. Navigation items are anchors or invented internal paths; no other page is built.
- All copy is the fictional copy in this specification. Do not add real brands, retailers, places, people, or claims.
- Every photograph, video, logo, and illustration is a labelled placeholder box with its label visible, sized and proportioned as specified.
- No cookie or consent banner, popup, or preferences dialog of any kind, even as decoration.
- No external fonts, images, scripts, or stylesheets. Type is described by character; use local system stacks that match that character.
- Motion timings come only from the motion table in §8A. Anything marked "not recorded" gets a sensible static state or an instant change, never an invented duration.
- Respect `prefers-reduced-motion`: wing flapping, emblem rotation, marquee travel, and scroll prompts stop; content remains fully readable.
- Interactive elements are real links and buttons with visible focus states and descriptive labels. The skip link is the first focusable element.
- Prices, ratings, and review counts shown are the invented figures in this specification.

# Replica Specification

## §1 Palette and type
Measured colours, and only these seven, carry the whole page:

- Pale cream `#f2ebd0` — the default page background, product-card ground, and light text on dark bands.
- Deep brown `#3b2722` — primary ink for headlines, body text, borders, and line work on light grounds.
- Honey yellow `#ffca50` — hero accents, primary call-to-action fills, circular highlights, and the page-transition wash.
- Dusty blue `#6aacc2` — one accent band, highlighted words on dark grounds, and secondary circular markers.
- Leaf green `#6fa162` — one accent band, form-active states, and tertiary circular markers.
- Brick red `#a0342a` — highlighted words on light grounds, one accent band, and small emphatic details.
- Warm off-white `#fef9f1` — raised panels and banner interiors sitting on the cream ground.

Sections alternate grounds drawn from this set; when a band is dark or saturated, its text flips to pale cream and its highlighted words flip to honey yellow or dusty blue. Thin rules and hairline borders use the deep brown at reduced opacity rather than a new colour. Shadows, where used at all, are soft brown-tinted blurs; the design mostly separates areas with colour blocks and generous rounded corners instead of elevation.

Type has three voices, described by character only:

- Display voice: a chunky, hand-drawn-feeling, slightly irregular sans with tight apertures and poster weight, always uppercase, line-height between 80% and 82% so stacked lines nearly touch. It carries the hero headline at about 258px on wide desktop and about 100px on small phones, first-level headings at about 135px desktop and 68px mobile, second-level headings at about 90px desktop scaling down fluidly to about 50px mobile, and third-level headings at about 72px desktop and 48px mobile. Smaller display steps run about 56px, 48px, and 40px on desktop.
- Detail voice: a friendly rounded sans for navigation labels, eyebrows, buttons, and captions, uppercase with slight letter-spacing in nav contexts. Sizes run about 20px for large detail, 14px for medium detail and desktop navigation, 12px for small detail, 16px for medium calls to action, and 14px for small calls to action, each stepping down by roughly 1–4px on mobile. Mobile menu links switch to the display voice at about 40px.
- Body voice: a monospace-flavoured typewriter sans for paragraphs and review text, giving the page a stamped-label feel against the poster headlines. Large body is about 20px at 150% line-height, medium body about 16px at about 160%, small body about 12px at 130%; mobile steps these to about 16px, 14px, and 12px.

Corners are emphatically rounded: large content boxes and medium panels use a 40px radius, small panels 16px, buttons are fully pill-shaped, and circular markers and the emblem are true circles. A few solid rectangular buttons use a tight 2px radius instead, which reads as a deliberate contrast. Layout breakpoints cluster at 700px, 960px, 1280px, and 1440px, with additional wide steps at 1600px and 1920px; hover-only behaviour is gated behind hover-capable, fine-pointer media queries.

## §2 Skip link and header navigation
A "Skip to content" link sits visually hidden until focused, then appears at the top-left over the page. The header is a fixed top bar, transparent over the hero and gaining a solid ground and a hairline bottom border once the page scrolls or a menu opens; its background, text colour, border, transform, and opacity cross-fade together (see §8A). On the left sits a wordmark placeholder box labelled "Amber Hollow wordmark", roughly 170px wide on desktop, shrinking on smaller screens. Centre or right, five navigation items in the detail voice: "Trace your jar", "Products", "Our story", "Kitchen", and "Where to buy". Each nav item carries a small animated underline made of layered coloured lines in green, yellow, and dusty blue that sweep in on hover or focus. At the far right is a compact icon button placeholder labelled "Open basket" on desktop. Below 960px the inline items collapse behind a hamburger button; opening it reveals a full-screen menu whose links are set in the display voice at about 40px, stacked with generous spacing, over a saturated ground. The hamburger icon itself morphs: its bars translate and rotate into a close cross (timings in §8A). The header never contains a search field, account menu, or language switcher.

## §3 Hero
The hero fills the viewport height (100svh), centres its content, and clips overflow so oversized type and mascots can bleed to the edges. The ground is pale cream with deep-brown ink, washed with a honey-yellow field behind the headline block. A small eyebrow in the detail voice reads "HONEST HONEY, JAR BY JAR". The headline, in the display voice at the largest step, stacks as "KNOW YOUR" over "HONEY", centred, uppercase, lines nearly touching. Beneath it, two supporting lines in a smaller display step read "TASTE YOU CAN TRACE." and "FROM THE HOME OF THE HIVE." A pill-shaped primary button labelled "Trace your jar" anchors to the journey section. A placeholder box labelled "Honey bear jar product photograph" stands beside or below the headline block, and several bee mascot placeholders labelled "Bee mascot, wings flapping" are scattered at different scales around the type; their wings flap continuously (see §8A). A scroll prompt at the bottom centre cycles two short messages, "SCROLL" and "FOR THE GOOD STUFF", sliding vertically through a masked slot on a loop. On mobile the headline drops to about 100px, the jar placeholder moves below the supporting lines, and the mascots reduce in number but keep flapping. The hero contains no video background, carousel, or email capture.

## §4 Marquee ribbon
Directly under the hero, a full-width ribbon on a saturated ground carries an endlessly travelling track of repeated items. Each item pairs the phrase "MADE WITH CARE, TRACED WITH PRIDE" in the detail voice with a small bee mascot placeholder whose wings flap as it rides the ribbon. Items are separated by generous horizontal padding, never wrap, and the track loops seamlessly by repeating its content. The ribbon ground contrasts with both the hero above and the journey section below. Its exact travel duration is not recorded, so implement a steady linear loop at a readable pace and pause it under reduced-motion; do not claim a measured speed. There is no pause button, speed control, or second counter-scrolling ribbon.

## §5 Journey section
This section explains traceability in four beats. An eyebrow reads "FROM OUR FAMILY TO YOURS" is not used here; instead the heading block opens with the second-level display heading "TRACE YOUR JAR'S JOURNEY" and the supporting line "FROM FLOWERS TO HIVES TO HARVEST TO YOU." in a smaller display step. Four step cards follow in a row on desktop, each a rounded 40px panel on the warm off-white ground with a numbered circular marker in one accent colour, a short display-voice title, and one or two sentences in the body voice:

1. "FLOWERS" — "Our bees forage wildflower meadows within a few miles of each hive, and we log the bloom they worked."
2. "HIVES" — "Every hive carries a code, and every frame pulled from it keeps that code through extraction."
3. "HARVEST" — "Honey is strained, never heated past hive temperature, and settled before it ever meets a jar."
4. "YOU" — "Scan the lid code to see the meadow, the beekeeper, and the week your jar was filled."

A pill button labelled "Get started" sits under the cards and anchors back to the top of the section's own trace form placeholder: a labelled box reading "Jar-code lookup form placeholder" with a single text field labelled "Enter your lid code" and a submit button labelled "Trace it". Submitting does nothing beyond a polite inline message, "That code would open your jar's story here." Cards rise and fade in as they enter the viewport (see §8A). On mobile the four cards stack vertically in order, markers left-aligned.

## §6 Best sellers
A product section on the pale-cream ground opens with the second-level heading "OUR VERY BEST SELLERS" and a right-aligned text link "See more products" pointing to an invented internal path. Five product cards follow. Each card is a rounded panel whose upper two-thirds is a placeholder box labelled with the product photograph description, and whose lower third holds the product name in a display step, a one-line body-voice note, an invented price, and a "Learn more" button. Card grounds rotate through the accent colours so the row reads as a striped shelf. The five invented products are:

- "340 G RAW WILDFLOWER HONEY" — "Our everyday jar, floral and bright." — $9.50 — placeholder "Squeeze bear of wildflower honey".
- "454 G RAW WILDFLOWER HONEY" — "The family size, same single-meadow batch." — $12.25 — placeholder "Tall jar of wildflower honey".
- "TRAVEL PACKETS, BOX OF 20" — "Single-serve honey for lunchboxes and trails." — $8.75 — placeholder "Box of honey travel packets".
- "680 G RAW WILDFLOWER HONEY" — "The pantry bear for serious tea drinkers." — $16.00 — placeholder "Large bear bottle of honey".
- "340 G RAW CREAMED HONEY" — "Whipped smooth, spreads like soft butter." — $10.50 — placeholder "Tub of creamed honey".

On hover or keyboard focus, a card's inner panel scales up slightly and its button content fades between states (timings in §8A); the whole card is also a link to an invented product path. On desktop the cards form a single row that may overflow into a horizontally scrollable strip with prev/next arrow buttons at the ends; the arrows hide when the row fits. On mobile cards stack or snap-scroll one at a time. There are no star ratings, badges, quantity selectors, or add-to-basket buttons on the cards themselves.

## §7 Family story band
A full-bleed saturated band — leaf green ground, pale-cream text — carries the story beat. A placeholder box labelled "Beekeepers checking frames at golden hour" occupies one half; the other half holds the eyebrow "FROM THEIR BUZZING HIVE TO YOUR BUSY HOME", the second-level heading "HONEST HONEY FROM THE HEARTLAND", and two body-voice paragraphs: "Three generations of our family have kept bees on the same river-bottom meadows, and we still taste every batch before it is jarred." and "If a batch does not taste like the meadow it came from, it does not ship. That is the whole quality programme." A pill button labelled "Learn more" points to an invented story path. A rotating circular emblem placeholder labelled "Rotating circular emblem" overlaps the band's top edge at the centre, turning slowly and continuously (see §8A), and a bee mascot placeholder crosses the band's corner. On mobile the photograph placeholder stacks above the text and the emblem stays centred on the seam.

## §8 Reviews
The reviews section returns to pale cream. Its heading reads "HONEST REVIEWS", with a text link "View all reviews" to an invented internal path. Four review cards in a two-by-two grid on desktop (one column on mobile) each show a row of five star placeholders, a display-voice quotation at a medium step, and an attribution in small detail type. The invented reviews are:

- "NOT ALL HONEY IS CREATED EQUAL. THIS ONE IS SMOOTH AND DELICIOUS." — "Mara, verified buyer".
- "LOVE THIS STUFF. SUSTAINABLE AND TRACKABLE, JAR AFTER JAR." — "Devon, verified buyer".
- "TASTY AND TRACEABLE. THE ONLY PANTRY STAPLE I HAVE EVER REVIEWED." — "Priya, verified buyer".
- "SWEET WITH A DELIGHTFULLY FLORAL SCENT. TEA IS RUINED WITHOUT IT." — "Tom, verified buyer".

Cards use the warm off-white ground with 40px corners; stars are honey yellow. There is no aggregate score, rating histogram, review form, or pagination.

## §9 Retailer band and store finder
A narrow band states "AVAILABLE AT FINE GROCERS NEAR YOU" in a display step, flanked by three placeholder boxes labelled "Retailer logo placeholder" in a row. Below it, the store-finder section pairs the heading "TRULY TRACEABLE HONEY NEAR YOU" with a short body-voice line, "Tell us your town and we will point you at the nearest shelf stocking this season's batch.", a text field labelled "Town or postcode", and a pill button labelled "Find a store". A placeholder box labelled "Stylised region map" sits beside the form; its regions are flat shapes in the accent colours whose fills cross-fade on hover (see §8A). Submitting the form shows the inline message "Store results would appear here." No real map, geolocation prompt, or distance calculation exists.

## §10 Footer
The footer is a deep-brown band with pale-cream text. Its top row repeats the primary links — "Trace your jar", "Products", "Live hive", "Our story", "Kitchen", "Where to buy" — where "Live hive" points to an invented internal path and is paired with a small pulsing dot placeholder. A second row holds "FAQ" and "Contact us" (the contact link may use `mailto:hello@amberhollow.example`). The wordmark placeholder returns at large scale, with the brand name also set in the display voice across the footer's width as a closing poster line, "AMBER HOLLOW", partially cropped by the footer's bottom edge. Legal links read "Privacy policy", "Terms and conditions", and "Supply-chain transparency statement", followed by the line "Amber Hollow Provisions. © 2026 all rights reserved." A bee mascot placeholder perches on the poster line, wings still flapping. There is no newsletter form, social icon row, payment mark row, or back-to-top button in the footer.

## §11 Mascots, emblem, and cursor trail
The bee mascot is a reusable component: a body placeholder with two wing placeholders layered above it, wings hinged at the body. Wherever it appears — hero, marquee, story band, footer — the wings flap on the same fast alternate cycle (see §8A), and the whole mascot may be scaled down (about 0.4 in the marquee, about 0.25 in the cursor trail) without changing the flap timing. The circular emblem is a ring of text or pattern around a centre mark, rotating one full turn on a slow linear loop, overlapping section seams at the horizontal centre. On fine-pointer devices a cursor trail may follow the pointer: a fixed, non-interactive overlay drawing a short line behind a small bee mascot that lags the cursor. Its exact lag and line-decay timings are not recorded; implement it as a lightweight pointer-follow that disappears on touch devices and under reduced-motion, or omit it entirely rather than inventing measurements. Page transitions between in-page anchors may wash a honey-yellow circle across the viewport; the wash duration is not recorded, so keep anchor jumps instant unless the wash can be done without claiming a measured timing.

## §8A Motion Table
Measured motion only. Durations are milliseconds; easing names are the measured curves. Rows marked "not recorded" must not be given invented timings.

| Element / trigger | Effect | Duration | Easing |
|---|---|---|---|
| Bee mascot wings, continuous | Each wing rotates and skews between two poses, alternating direction forever | 50ms per swing | ease-in-out |
| Circular emblem, continuous | Rotates one full turn, looping | 8000ms | linear |
| Scroll prompt messages, continuous | Two messages slide vertically through a masked slot, looping | 2000ms | ease-in-out |
| Header bar, scroll / menu state change | Background colour, text colour, border colour, transform, and opacity cross-fade together | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Navigation underline lines, hover / focus | Layered coloured lines sweep horizontally | 300ms / 500ms / 700ms / 1000ms by layer | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Button content, hover / focus | Inner content fades between states | 200ms | ease-in-out |
| Product card inner panel, hover / focus | Scales up slightly and settles back on leave | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Journey and grid cards, entering viewport | Fade in while rising 20px into place | 600ms | ease-out |
| Filter-style expandable region, toggle | Fades and expands height open; reverses on close | 250ms | ease-out |
| Mobile hamburger bars, menu toggle | Bars translate into place | 300ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) |
| Mobile hamburger bars, menu toggle | Bars rotate into a close cross after a delay | 700ms with 300ms delay | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Map region shapes, hover | Fill colour cross-fades | 200ms | ease-out |
| Icon and link fills, hover | Fill colour cross-fades | 200ms | ease-out |
| Generic colour / border hovers | Background, text, and border colours cross-fade | 200ms | ease-in-out |
| Marquee ribbon travel | Track translates horizontally in a seamless loop | not recorded | linear |
| Cursor-trail bee lag | Mascot follows the pointer with a trailing line | not recorded | not recorded |
| Anchor page-transition wash | Honey-yellow circle washes across the viewport | not recorded | not recorded |
| Hero headline entrance | Poster type settles into place on load | not recorded | not recorded |
| Product strip arrow scrolling | Strip scrolls by one card | not recorded | not recorded |

Script-driven entrance choreography exists beyond the table — staggered word and character reveals with short per-item offsets are part of the page's character — but where a specific element's timing was not isolated, treat it as not recorded and keep the reveal simple: opacity and a small rise, finishing promptly, with no invented millisecond values stated anywhere in code comments or documentation.

## Responsive
Verified structure at desktop (1440px wide) and mobile (390px wide) widths, with measured breakpoints at 700px, 960px, 1280px, and 1440px governing the steps between. At and above 1440px, display sizes reach their full steps (hero about 258px, second-level headings about 90px); between 960px and 1440px headings scale fluidly with viewport width; below 700px the mobile type steps apply (hero about 100px, second-level headings about 50px, body text 12–16px). Navigation collapses to a hamburger below 960px, and mobile menu links use the display voice at about 40px. Journey cards, review cards, and the story band stack vertically on small screens; product cards become a snap-scrolling strip or a single column. Hover effects — card scaling, underline sweeps, map fill changes — apply only on hover-capable fine-pointer devices and must have focus equivalents. Page height is long and scroll-driven at both widths; nothing is pinned for more than the header. Exact intermediate layouts between 700px and 960px, landscape-phone behaviour, and very wide screens beyond 1920px were not separately verified, so interpolate conservatively using the same stacking rules. Touch targets stay at least 44px tall on mobile.

## What does not exist
There is no cookie or consent banner, no newsletter popup, no account system, no checkout, no basket drawer with contents, no search, no blog index, no recipe grid on this page, no video player with controls, no live chat, no language or currency switcher, no breadcrumb trail, no sidebar, and no second page. The trace form, store finder, and basket button are front-end placeholders that never submit anywhere. No prices change, no stock states appear, and no personalisation occurs. If an element is not described in this specification, do not add it.

## Build
Build a single self-contained page with semantic landmarks: header, main, sections with labelled headings, and footer. Use CSS custom properties for the seven measured colours, the radius steps (40px, 16px, pill, 2px), and the measured easing curves so the motion table is implemented from shared tokens. Implement the bee mascot, emblem, product card, review card, and journey card as reusable components. Wing flapping, emblem rotation, and the scroll prompt are CSS keyframe animations at the measured durations; hover and state changes are CSS transitions at the measured durations; card entrances trigger once when cards enter the viewport. The marquee duplicates its track content for a seamless loop and hides the duplicate from assistive technology. All placeholder boxes show their labels, use the accent grounds, and keep the aspect ratios implied by their sections. Keep every link internal, anchored, `.example`, or `https://amberhollow.example/...`. Honour reduced-motion by disabling looping animations and entrance rises while keeping all content visible. The page must work with scripting disabled except for the mobile menu toggle, card entrances, and placeholder form messages, none of which may hide content when scripting is absent.

## Verify
Check the finished page against this list before calling it done. Header: skip link first, five nav items, underline sweeps on hover and focus, hamburger below 960px with morphing bars. Hero: full viewport height, poster headline at the specified steps, supporting lines, one pill call to action, flapping mascots, cycling scroll prompt. Marquee: seamless loop, repeated phrase with mascots, no wrapping. Journey: four numbered cards with the specified copy, trace form placeholder with its inline message. Products: five cards with the specified names, notes, and prices, hover scaling, learn-more buttons. Story band: green ground, photograph placeholder, emblem overlapping the seam and rotating. Reviews: four cards, five stars each, specified quotations and attributions. Retailer band and store finder: three logo placeholders, town field, map placeholder with hover fill changes. Footer: link rows, poster brand line, legal links, flapping mascot. Motion: every duration in the implementation matches §8A, nothing marked "not recorded" carries an invented timing, and reduced-motion stills all loops. Colour and type: only the seven measured colours appear, display type is uppercase at the specified steps, body text uses the monospace-flavoured voice. Finally, confirm no consent banner, no external assets, no real brand names, and no element outside this specification has crept in.
