---
title: Vessal
sourceUrl: https://ossou.com/
siteType: Fashion & Beauty
author: tole
tags: womenswear, denim, full-screen-hero, split-modules, giant-wordmark
---

# Vessal

## Role

You are a front-end developer building the website of Vessal, a fictional women's ready-to-wear label centred on denim and the quiet foundation pieces of a wardrobe. The site has two views. The homepage is a short editorial sequence of four image-led modules between a header and a footer: a full-screen hero photograph, two half-and-half split modules that alternate which side carries the image, and one full-width image-with-text module. There is no product grid, no prices, and no editorial article list on the homepage; each module carries only a short heading line and one call-to-action label, and the whole module acts as one large inert link surface. The second view is a short story page: a centred three-beat heading, two centred paragraphs, one link label, and one large sandy-toned image. The header carries small navigation labels with drop-down mega-menus on desktop and a menu drawer on mobile, a centred serif wordmark, and utility labels. The footer carries a subscribe prompt, a list of small service links, a copyright line, and a giant dark-brown serif wordmark stretched across the full width of the page so that the name itself becomes the closing architecture of the site. Shopping destinations, accounts, and search exist only as labels whose destinations were not verified, so they render as inert text and open nothing beyond the menus described here.

## Goal

The page should feel like a held breath: pale, warm, and almost empty. A deep brown announcement bar and a white header set a formal frame, and then large calm fashion photographs do all of the persuading, one module at a time, with generous pale space around the split-module text. Colour is restrained to browns, sandy beiges, pale warm off-whites, black, and white. Type is equally restrained: a large elegant serif is reserved for the wordmark, in the header at a modest size and in the footer at a monumental one, while every label, heading line, link, and paragraph is set in a plain small sans-serif. Motion, where it exists at all, is slow and soft: the wordmark settles from a full-screen opening state down into the header on arrival, hero text fades in late and gently, mega-menus and the mobile drawer fade rather than snap, call-to-action labels shift colour or opacity on hover, and sections fade or slide a short distance as they enter the viewport. Nothing bounces, spins as decoration, parallaxes, or auto-rotates; every module image is a still image and stays the same for the whole visit. Every photograph is a labelled placeholder box; no real photography, logo artwork, or product imagery is loaded.

## Rules

- Use only the fictional brand name, labels, headings, and copy written in this prompt. Invent no further products, prices, collections, people, places, awards, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; tones inside imagery are described in words and mixed from those colours at partial opacity, or shown as labelled placeholder faces.
- Motion must follow the motion table. Rendered timings outrank measured stylesheet timings, which outrank anything else; where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- This is a two-view site: the homepage and the story page. The story page is reached from the "About" label in the header and footer, and the header wordmark returns to the homepage. The desktop mega-menus and the mobile menu drawer open and close as described, but every destination label inside them is inert text, because its destination was not verified; none of them opens a page.
- Every module call to action, header utility label, and footer label other than "About" is static, inert text styled as a link. None of them navigates, and none opens a search overlay, account dialog, or bag drawer, because none of those was opened or verified.
- The subscribe prompt in the footer is presentational: its submit label renders as inert text, sends nothing, and shows no confirmation state, because no submission behaviour was verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero photograph — model in a beige trench coat".
- Respect reduced-motion preferences: under reduced motion the wordmark starts at its final header size, every fade and slide is skipped, menus and the drawer appear settled, and all content is fully opaque.
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000: the main text colour for navigation, paragraphs, and links on light ground.
- Darkest brown #261c12: the deepest brown, close to the announcement bar ground and the giant footer wordmark.
- Deep brown #332518: the dominant brown of the site, used for module text on light ground, dark placeholder faces, and the ground behind the hero image while it loads.
- Mid warm brown #755638: a softer brown accent, the ground behind the full-width image module and a mid-tone placeholder face.
- Sandy beige #e9e4d7: the sandy, tan-leaning tone close to the large story-page image and to warm pale fills.
- Warm off-white #fbfaf7: the pale page background and the light ground of the story page, split-module text panels, and footer.
- White #fff: the header ground, the announcement bar text, light text over imagery on mobile, and the lightest placeholder faces.

Colour beyond these values — the pale grey of a studio background, the beige of a coat, a dark accessory accent — is described in words only and mixed at partial opacity; no further hex value is introduced for it. The overall impression is warm off-white and deep brown, with sandy beige as the middle register and black reserved for small text.

Typography by character only, never by name. Two voices carry everything. The first is a large elegant serif, used only for the wordmark: centred in the header at a refined, clearly legible size, and repeated in the footer at a giant scale that fills the width of the page. The second is a plain, clean, small sans-serif used for everything else: the announcement bar line, the header navigation, mega-menu and utility labels, each module's heading line and call-to-action label, the story heading's supporting text, the two story paragraphs, the footer subscribe prompt and disclaimer, and every footer link. The story heading itself is set larger than body text but stays quiet and centred rather than shouting. Nothing is set in a monospace face, no italic display treatment is used, and letterforms stay calm: no condensed poster type, no outlined letters, and no rotated text anywhere. Line lengths for the story paragraphs stay moderate and centred; labels stay short and single-line.

## Announcement bar

Across the very top of the homepage runs one slim dark brown bar, full width, carrying a single centred line of small white sans-serif text: "Complimentary shipping and returns on every order." The bar is shallow — a strip, not a section — and its text sits on one line with comfortable padding above and below. It contains no link, no close button, no rotating messages, and no second line; whether it slides in or out was not recorded, so build it settled in place from the first paint, with no entrance movement and no dismissal control. The same bar appears at the top of the story view, because the story view reuses the homepage's top bar, header, and footer as its frame.

## Header and mega-menus

Directly below the announcement bar sits a white header, also full width, arranged in three groups on one horizontal line. On the left, six small black sans-serif labels in this order: "Shop", "Denim", "Sale", "Collections", "Conversations", "About". In the centre, the wordmark "VESSAL" in the elegant serif, larger than the labels, optically centred in the bar regardless of the width of the side groups. On the right, three small black sans-serif labels in this order: "Search", "Account", "Bag". The header is airy: generous side padding, clear space between labels, and enough vertical padding that the wordmark breathes. There are no icons, no logo mark beside the wordmark, no search field, no bag count badge, and no call-to-action button.

Three of the left-hand labels open a desktop mega-menu on hover, fading in with the rendered timing in the motion table. The panel is a wide, pale, full-width sheet below the header holding a single quiet column of small labels, with a small image placeholder and a "Follow Vessal" label resting at its lower edge. "Shop" opens a category list in this order: "New Arrivals", "Shop All", "Jeans", "Pants", "Jackets & Coats", "Knitwear", "Shirts & Tops", "T-Shirts & Tanks", "Skirts & Shorts". "Denim" opens a short list: a small muted line reading "Our denim", then "Jeans" and "Fit Guide". "Collections" opens a season list in this order: "Spring–Summer Collection", "Pre-Spring Collection", "Autumn–Winter Collection", "Pre-Autumn Collection", "Past Season Archive". "Sale", "Conversations", and "About" open no panel; "About" switches to the story view. Every label inside a mega-menu, including "Follow Vessal", is inert text whose destination was not verified, and the panel closes when the pointer leaves the header area. Build the header with nothing open on arrival.

"Search", "Account", and "Bag" open nothing: no search overlay, no account dialog, and no bag drawer is built, because none of those was ever opened or verified. The single working navigation element besides "About" is the wordmark, which returns the visitor to the homepage view.

The header also participates in the arrival sequence described in the motion table. On load, the wordmark begins in an oversized, full-screen opening state — stretched nearly the full width of the viewport, low in the frame, and transparent — and settles over one second into its final centred header size, while the navigation labels and utility labels fade in after a delay. Build that sequence exactly with the measured timings, and make sure the end state is the calm static header described above: if the animation is interrupted, disabled, or reduced-motion is requested, the header must simply be there, complete and legible, with the wordmark at its final size. The header does not stick, shrink, change colour, or gain a shadow on scroll in any verified behaviour, so build it in its final position and let it scroll away with the page.

On mobile the left-hand label group is replaced by a single "Menu" label that opens a menu drawer, described in the responsive section.

## Hero — full-screen photograph

Below the header, the hero fills the remaining height of the first screen as one single full-screen photograph, edge to edge, with no border, no rounded corners, no overlay panel, and no gradient scrim darkening it. Build it as a labelled placeholder box in pale grey and beige tones mixed from the palette at partial opacity, labelled "Placeholder: hero photograph — model in a beige trench coat against a pale studio background". A separate mobile crop of the same photograph exists, so the placeholder may change its crop at small widths, but it is the same image and the same label. No badge, price, product name, or caption appears inside the hero.

Resting over the photograph at the middle left on desktop, inset from the left edge, sit two short lines of small dark sans-serif text: the heading line "The Last Stitch" and, beneath it, the link-styled call-to-action label "Shop the Latest Arrivals". On mobile the same two lines move to the centre of the hero and turn light against the image. That is the entire textual content of the hero. There is no large headline, no paragraph, no button with a filled background, no scroll cue, no slide indicator, no pagination dots, and no arrow controls. The hero text fades in on arrival with the measured hero timings — the content items slowly and late, the call-to-action label more quickly — and then rests fully visible. The whole hero surface behaves as one large link surface, but its destination was not verified, so it navigates nowhere.

The hero is a still image. It does not auto-rotate, cross-fade to another slide, pan, zoom, or drift during the visit, and reloading returns the same image. Build exactly one hero image and no rotation mechanism, no hidden slides, and no ambient slow movement of the photograph.

## Split module — pale wash

Directly below the hero, the first split module divides the full width into two equal halves that stretch to the same height. The text half comes first, on the left: a pale warm off-white panel holding two short lines of small dark sans-serif text, the heading line "A Gentler Wash" and the call-to-action label "Introducing the Pale Stone Wash", resting quietly in the panel with generous empty space around them. The image half, on the right, is one tall fashion photograph built as a labelled placeholder box in sandy and denim-blue-grey tones described in words and mixed from the palette, labelled "Placeholder: split photograph — model in pale washed denim". There is no paragraph, no price, no product name, and no button; the whole module is one inert link surface. Its call-to-action label shifts colour on hover with the rendered timing in the motion table.

## Split module — knitwear

The second split module mirrors the first: the image half comes first, on the left, and the pale text panel sits on the right. The image is one tall fashion photograph built as a labelled placeholder box in warm neutral tones, labelled "Placeholder: split photograph — model in textured knitwear". The text panel holds two short lines of small dark sans-serif text: the heading line "A Study in Texture" and the call-to-action label "Shop New Knits", again with generous empty space around them and nothing else — no paragraph, price, product name, or button. The whole module is one inert link surface, and its call-to-action label shifts colour on hover with the same rendered timing as the first split module. The alternation between the two split modules — text left then text right — is the rhythm of this part of the page; do not add a third split module.

## Image-with-text module — seasonal edit

Below the split modules, one full-width image-with-text module closes the homepage sequence before the footer. A single wide fashion photograph fills the module edge to edge, built as a labelled placeholder box in warm brown and beige tones over the mid warm brown ground, labelled "Placeholder: wide photograph — seasonal edit, model in layered neutrals". A separate mobile crop of the same photograph exists. Resting over the image at the middle left on desktop, inset from the left edge, sit two short lines of small dark sans-serif text: the heading line "The Seasonal Edit" and the call-to-action label "Browse Everything". On mobile the same two lines move to the centre and turn light against the image. There is no paragraph, no discount percentage, no countdown, no price, and no button; the whole module is one inert link surface, and its call-to-action label shifts opacity on hover with the rendered timing in the motion table. Scrolling from this module leads directly to the footer: there is no product grid, no featured collection, no editorial block, and no newsletter section between this module and the footer.

## Footer — subscribe, links, and giant wordmark

Immediately below the last module begins the footer, on the warm off-white ground, in three stacked parts. The first part is the subscribe prompt: the line "Subscribe for updates" in small sans-serif text, with the submit label "Submit→" beside or below it, followed by a short disclaimer in smaller text: "By entering your email address above, you agree to receive marketing messages from Vessal and agree to our Terms of Service and Privacy Policy." The subscribe area is presentational only. No working form behaviour was verified, so the submit label is inert text: clicking it sends nothing, validates nothing, and shows no thank-you or error state. Do not add a discount offer, a first-order incentive, or any promotional copy to this area; the quiet prompt and the disclaimer are all that appears.

The second part is a list of small sans-serif footer labels, in this order: "About", "Denim Fit Guide", "Contact", "Press", "Shipping Policy", "Returns", "FAQ", "Privacy", "Terms & Conditions", "Accessibility", "Follow Vessal", and the copyright line "© 2026 Vessal". They sit as a calm list or loose row of small text with generous spacing, in black on the off-white ground, with no icons, no social glyphs, no payment marks, and no flag or currency selector. Of these, only "About" does anything: it switches to the story view. Every other label is inert text whose destination was not verified; "Denim Fit Guide" opens no guide, "FAQ" opens no accordion, "Contact" shows no address, phone number, or email, and "Follow Vessal" shows no social links. Do not invent contact details to fill these labels out.

The third part closes the page: the wordmark "VESSAL" repeated in the elegant serif at a giant scale in dark brown, stretched to fill the full width of the footer from edge to edge, so the letters are as large as the page allows and read as architecture rather than as a logo. It sits below the links with clear space above it and little or no space below, ending the page on the name itself. It is static text: it does not animate, fill, outline, or respond to hover in any verified behaviour, and it is not a link. The same footer, including the giant wordmark, closes the story view unchanged.

## Story page — heading, paragraphs, and image

The second view is the brand's story page, framed by the same announcement bar, white header with mega-menus, and footer as the homepage, with its own quiet content between the header and the footer on the warm off-white ground. The content is centred and narrow: a centred column of text with wide empty margins on both sides, generous space above the heading, and nothing competing with it — no sidebar, no pull-quote, no timeline, no team photographs, and no statistics.

At the top of the column stands the heading, centred, in three short beats separated by full stops: "Stripped Back. Essential. Enduring." Below it, two centred paragraphs of plain sans-serif text, set at a comfortable reading size with relaxed line spacing, in this order and with this exact fictional copy:

"Rooted in the quiet strength of a well-made seam, Vessal takes its name from an old word for the vessel that holds a shape — the unseen structure beneath everything. It is a symbol of strength and simplicity, and it speaks to what is fundamental, refined, and lasting."

"Vessal is a women's ready-to-wear label with a singular vision: to elevate the foundation of a modern wardrobe. Grounded in the idea of durability and longevity, its design philosophy embraces a reinvention of traditional forms, beginning with denim cut to be worn for years."

Below the paragraphs sits one small link-styled label, centred: "Explore Vessal". Its destination was not verified, so it renders as inert text and navigates nowhere. Below the link, filling a large area of the page width, stands one large image in sandy, tan tones: build it as a labelled placeholder box in sandy beige mixed from the palette, labelled "Placeholder: story photograph — a curved, hat-like sculptural form in sandy tones". The image is wide and calm, with no caption, no credit line, and no overlay text. After the image, the footer follows with its subscribe prompt, link list, and giant wordmark, exactly as on the homepage. The story view contains no product links, no shop-the-look block, and no further sections.

## §8A Motion Table

Rendered capture (desktop 1440x900 and mobile 390x844) confirmed a small set of timings in the browser: call-to-action label colour and opacity transitions at 300ms ease on both viewports, a desktop mega-menu visibility and opacity transition at 300ms ease, and on mobile a drawer visibility and opacity transition at 200ms ease-in-out with a child-menu reveal animation at 300ms ease-in-out. A third-party newsletter slide-in animation (1000ms) also rendered on both viewports; it is recorded here only as do-not-build and no popup is built. The arrival sequence, scroll reveals, and media fades below produced no rendered events in capture, so their measured stylesheet values stand as labelled, and anything without a measured value is built settled with no invented timing. Timings that belong to components that do not exist on the two built views — product cards, search and bag drawers, accordions, slideshows — are recorded for completeness but build nothing.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Status |
|---|---|---|---|---|---|---|---|
| Wordmark load settle | Load | Header wordmark link | Wordmark shrinks from a full-screen opening state (nearly viewport-wide, low in the frame, transparent) to its final centred header size | 1000ms | not recorded | cubic-bezier(0.2, 0, 0.1, 1) | Measured — build it; end state is the static header |
| Header groups fade | Load | Navigation group, wordmark link, utility labels | Header groups fade in after the wordmark settles | 1000ms | 700ms | ease-out | Measured — build it |
| Hero content fade | Load | Hero text items | Hero lines fade in late and slowly | 1000ms | 700ms | ease-out | Measured — build it |
| Hero call-to-action fade | Load | Hero call-to-action label | Label fades in | 300ms | not recorded | ease | Measured — build it |
| Scroll-trigger fade-in | Scroll | Sections marked for fade-in | Section fades in as it enters the viewport | 600ms | not recorded | cubic-bezier(0, 0, 0.3, 1) | Measured — build it; content must end fully visible |
| Scroll-trigger slide-in | Scroll | Sections marked for slide-in | Section slides a short distance into place as it enters the viewport | 600ms | calc(order × 75ms) per item | cubic-bezier(0, 0, 0.3, 1) | Measured — build it; content must end fully visible |
| Media image fade | Load | Images inside media containers | Image fades in | 400ms | not recorded | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Measured — build it for placeholder faces |
| Header logo width | Load | Header logo wrapper | Logo wrapper width adjusts | 300ms | not recorded | cubic-bezier(0.52, 0, 0.61, 0.99) | Measured — part of the arrival sequence |
| Section header position | Scroll | Section header | Header top position transitions | 150ms | not recorded | ease-out | Measured — no sticky behaviour observed; build header in final position |
| Menu background fill | Hover / Click | Navigation background fill | Background fill fades | 200ms | not recorded | ease | Measured — build it behind the mega-menu panel |
| Mega-menu | Hover | Mega-menu content | Visibility and opacity transition as the panel opens and closes | 300ms | 0ms | ease | Rendered-confirmed on desktop — build it |
| Mobile drawer | Click | Mobile menu drawer | Drawer fades and toggles visibility | 200ms | 0ms | ease-in-out | Rendered-confirmed on mobile — build it |
| Child menu reveal | Click | Child menu inside the mobile drawer | Child menu reveals | 300ms | 0ms | ease-in-out | Rendered-confirmed on mobile — build it |
| Call-to-action labels | Hover | Split-module and image-with-text labels | Label colour (split modules) and opacity (image-with-text) transitions | 300ms | 0ms | ease | Rendered-confirmed on both viewports — build the 300ms ease label transition |
| Search and submenu menus | Click | Search modal, header submenu, share fallback, localisation list | Menu opens | 200ms | not recorded | ease | Measured — none was opened; build none of them |
| Cart and facets drawers | Click | Cart drawer inner, mobile facets inner | Drawer slides in | 300ms | not recorded | ease-out | Measured — neither was opened; build neither |
| FAQ accordion | Click | FAQ marker and answer | Marker rotates; answer expands and fades | 200ms marker; 1000ms answer height; 500ms answer opacity | not recorded | ease | Measured — no FAQ section exists on the built views; do not build |
| Card hovers | Hover | Product and article cards, payment and poster buttons | Card lifts; image and shadow change | 500ms; 6000ms hover transform; 3000ms buttons on hover; 300ms vertical-lift card; 200ms vertical-lift buttons; 250ms hover image; 100ms card arrow; 120ms scrollbar thumb | not recorded | ease; ease-out-slow; linear for the thumb | Measured — no cards exist on the built views; do not build |
| Field inputs | Focus / Input | Form fields, inputs, labels | Field shadow, label position and size change | 100ms | not recorded | ease | Measured — subscribe area is inert text; build no field motion |
| Ambient image motion | Load | Images with ambient animation | Slow ambient movement, infinite | 30000ms | not recorded | linear | Measured — module images are still; do not build ambient movement |
| Loading spinner and progress | Load | Spinner, spinner path, progress bar | Spinner rotates; progress bar animates | 1400ms; 750ms progress value | not recorded | linear; ease-in-out | Measured — loading indicators only; do not build |
| Header menu icon | Click | Header menu icon | Icon transforms and fades | 150ms | not recorded | ease | Measured — part of the mobile drawer toggle |
| Zoom-in image scale | Load | Zoom-in images | Image scales | 100ms | not recorded | linear | Measured — images rest at final scale |
| Newsletter overlay | Load / Hover | Newsletter overlay | Overlay fades | 200ms | not recorded | ease | Measured — no overlay observed; do not build |
| Fit guide, lookbook, slideshow | Load / Hover | Fit guide image, collection lookbook, article slideshow | Images and slides fade | 300ms fit guide; 100ms lookbook and slideshow | not recorded | ease-in-out | Measured — none exists on the built views; do not build |
| Promotion meter | Load | Promotion meter fill | Meter fill width changes | 300ms | not recorded | ease | Measured — no promotion meter exists; do not build |
| Link underlines | Hover | Active menu item, rich-text links | Underline thickness changes | 100ms | not recorded | ease | Measured — no underline change observed; links stay static |
| Hero slide rotation | Time | Hero slides | Hero changes to the next slide | not recorded | not recorded | not recorded | Not recorded — no rotation observed and reload returned the same image; build one still hero |
| Announcement bar slide | Load | Announcement bar | Bar slides in or out | not recorded | not recorded | not recorded | Not recorded — build the bar settled in place |
| Theme duration scale | Theme | Theme-wide durations | Standard duration steps used across the theme | 100ms; 200ms; 300ms; 500ms; 600ms; 750ms; 3000ms | not recorded | not recorded | Measured — reference scale only; use the per-element values above |

## Responsive

Rendered capture covered a desktop viewport (1440x900) and a mobile viewport (390x844), and the stylesheet's main small-screen breakpoint sits at 768px. Confirmed at mobile width: the header's left label group is replaced by a single "Menu" label that opens a menu drawer listing the same navigation labels, with child menus revealing inside it and an "Account" label at its foot; the hero and image-with-text text lines move from middle left to the centre and turn light against the image; and separate mobile crops of the hero and image-with-text photographs are served. The mega-menus are a desktop behaviour; on mobile the drawer carries the same lists instead.

Not separately verified, so build the following as a sensible, clearly-labelled build decision rather than as a replica claim: the two split modules stack at small widths with the image half above the text panel in both cases, keeping the heading line and call-to-action label together; the announcement bar text wraps or shrinks to stay on the page without overlapping; the footer link list wraps into multiple lines; the giant footer wordmark scales with the viewport width so it always fills the footer edge to edge without causing horizontal scrolling; and the story column narrows with comfortable side margins while its heading, paragraphs, link, and large image stay centred and stacked in the same order. At every width, both views must remain fully legible with no horizontal overflow, and the arrival sequence must still end in the same calm static header.

## What does not exist

- No product grid, product cards, prices, or shop-the-look block on the homepage; the four image modules are followed directly by the footer.
- No additional hero slides and no hero auto-rotation, cross-fade, pan, zoom, or ambient drift; one still hero image only, with a mobile crop.
- No third split module and no second image-with-text module; the homepage sequence is hero, split, split, image-with-text, footer.
- No search overlay, account dialog, cart or bag drawer, or facets drawer; "Search", "Account", and "Bag" are inert labels.
- No banner, popup, discount modal, award badge, chat widget, or consent prompt anywhere on either view.
- No working subscribe form, confirmation state, or promotional first-order offer in the footer.
- No destination pages for any mega-menu, drawer, module, or header label other than "About"; they are inert labels only, with no invented addresses, phone numbers, email addresses, or social links behind them.
- No destination pages for "Denim Fit Guide", "Contact", "Press", "Shipping Policy", "Returns", "FAQ", "Privacy", "Terms & Conditions", "Accessibility", or "Follow Vessal"; they are inert labels only.
- No FAQ accordion, fit-guide imagery, lookbook, article slideshow, or promotion meter on either built view.
- No sticky or shrinking header, no scroll progress bar, and no back-to-top control.
- No real photography, logo artwork, or external assets; every image is a labelled placeholder box.
- No third view of any kind: the homepage and the story page are the entire site.

## Build

Build a small static site with the two views described above — the homepage as the default view and the story page reached from the "About" label, with the header wordmark returning home. Use semantic landmarks for the announcement bar, header, main content, and footer on both views. Implement the palette with exactly the seven measured hex values and no others, mixing them at partial opacity for placeholder tones. Set the wordmark in an elegant serif and everything else in a plain small sans-serif, described by character only. Build the homepage modules in order — full-screen hero, text-left split, image-left split, full-width image-with-text — each as one inert link surface with its heading line and call-to-action label. Implement the desktop mega-menus, the mobile menu drawer with child menus, the arrival sequence, and the scroll fade and slide-in with the timings from the motion table, ensuring every animated element ends fully visible in its final position even if scripting is unavailable, and honour reduced-motion preferences by presenting everything settled. Keep every unverified label inert: no dead links that navigate, no buttons that open unbuilt panels, and no form that submits. Placeholder boxes must carry their descriptive labels visibly. The giant footer wordmark must scale to fill the footer width at any viewport size without horizontal overflow.

## Verify

Check the finished build against this prompt point by point. Confirm the homepage order is announcement bar, header, full-screen hero, text-left split module, image-left split module, full-width image-with-text module, footer, with nothing between the last module and the footer. Confirm the header shows the six left labels, the centred serif wordmark, and the three right labels, and that hovering "Shop", "Denim", and "Collections" opens the correct mega-menu lists while "Sale" and "Conversations" open nothing. Confirm the hero is one still placeholder image with only "The Last Stitch" and "Shop the Latest Arrivals" at its middle left on desktop and centred in light text on mobile, and that it never rotates. Confirm the split modules read "A Gentler Wash" with "Introducing the Pale Stone Wash" and "A Study in Texture" with "Shop New Knits" on alternating sides, and the image-with-text module reads "The Seasonal Edit" with "Browse Everything". Confirm the footer shows the subscribe prompt, the inert "Submit→" label, the disclaimer, the eleven footer labels and copyright line in order, and the giant dark-brown wordmark filling the width. Confirm "About" reaches the story view, the wordmark returns home, and every other label is inert. Confirm the story view shows the heading, the two paragraphs exactly as written, the "Explore Vessal" label, and the large sandy placeholder image, framed by the same bar, header, and footer. Confirm only the seven measured hex values appear anywhere in the code, that no font is named, that motion matches the motion table with unrecorded items settled, that reduced motion presents everything static and legible, that no banner or popup appears, and that at a narrow width the menu drawer opens, the modules stack, and nothing overlaps, clips, or scrolls horizontally.
