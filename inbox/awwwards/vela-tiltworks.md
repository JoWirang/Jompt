---
title: Vela Tiltworks — Tilt-Print Souvenirs
sourceUrl: https://www.orangepanda.nl/
siteType: Agency & Studio
author: tole
tags: tilt-print, souvenir-design, museum-retail, product-agency, scroll-story
---

# Vela Tiltworks — Tilt-Print Souvenirs

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page marketing site for a fictional design-and-sales studio. The studio invents, licences, manufactures, and wholesales tilt-print products: flat printed cards, bookmarks, magnets, postcards, and wall panels whose image appears to move, flip, or gain depth when the holder tilts them in the hand. Your job is to reproduce the structure, rhythm, typography, colour discipline, scroll choreography, and component behaviour described below, using entirely fictional branding, people, places, products, and copy.

## Goal

Build one long homepage that does five jobs in order. First, it stages a small piece of theatre: a loading counter and a hero in which a flat card seems to wake up and move. Second, it proves distribution, with a drifting wall of destination imagery and a claim about memorable places. Third, it shows the collections as tactile product cards that react to the pointer. Fourth, it explains formats and helps a retailer choose the right range for a shop. Fifth, it lets a visitor find a stockist by type and country, then start a project through a modal enquiry form. A retailer login link, a contact action, and a compact footer close the loop.

## Rules

- Homepage only. Do not invent extra routes, a shop, a checkout, a blog, or an account dashboard. Navigation anchors scroll within the page; the retailer login is a plain external-style link to a fictional address ending in .example.
- Every name, person, place, product, venue, and price-like figure in the build must be fictional and taken from this specification. Do not add real brands, real artworks, real cities as stockist locations, or real contact details.
- Email addresses and outbound links must use the .example suffix, for example hello@velatiltworks.example. Never use a real-looking domain.
- Media are labelled placeholder boxes, not stock photography. Each placeholder carries a short caption describing the intended image, its crop, and its mood, so a later production pass can swap in photography without changing layout. Placeholder boxes still need the correct aspect ratio, border radius, overflow behaviour, and hover treatment.
- Colour is restrained: near-black ink on white, one pale grey field, one very dark section, one warm bone tone for text on dark, and two mid greys for secondary UI. Product imagery placeholders may describe saturated artwork inside the box, but the page chrome itself stays monochrome.
- Typography is a single grotesque sans family in medium, semibold, and bold weights, set tight. No serif display face, no script, no decorative second family.
- Do not build a cookie or consent banner of any kind. Do not build a newsletter popup, a chat widget, or a discount modal. The only modal is the project enquiry form.
- Motion must follow the measured table in section 8A. Where a duration is not recorded there, do not invent a millisecond figure in code comments or visible copy; use a tasteful default and label it unmeasured in your own notes, not on the page.
- Respect reduced-motion preferences: counters, marquees, parallax, and tilt effects must settle to a static, fully legible state.
- Everything must work with keyboard alone: visible focus rings, a menu that traps focus politely while open, filter controls that are real buttons, pagination that announces the current page, and a modal that returns focus to its trigger on close.

# Replica Specification

## §1 Palette and type

The palette is measured and deliberately narrow. Use exactly these seven values and no others for page chrome:

- Paper white `#fff` — page background, card faces, button faces on dark.
- Ink black `#000` — body text, headings, primary buttons, hairlines at full strength.
- Pale field grey `#f5f5f5` — quiet section backgrounds, input fills, placeholder backing.
- Near-black `#080808` — the single dark formats section and the footer-adjacent call to action ground.
- Warm bone `#d0cec4` — secondary text and captions on the dark ground, never on white for body copy.
- Mid grey `#888` — map pins at rest, disabled pagination, secondary metadata.
- Light grey `#bbb` — map outlines, inactive filter text, placeholder borders.

Shadows are soft black at low opacity, described in words rather than extra hex values: a wide, faint drop shadow under the hero card, and a tighter contact shadow beneath product cards. Borders are hairlines in ink at reduced opacity. Focus rings are a two-pixel solid outline in the current foreground colour with a two-pixel offset, inverting automatically on dark sections.

Type is one humanist grotesque sans, weights 500, 600, and 700 only, with antialiased rendering. The root size scales fluidly with viewport width on desktop and steps up proportionally on small screens, so the whole layout behaves like a poster that shrinks rather than a document that reflows at every width. Headline scale: extra-large display at roughly four and three-quarter times root size, line-height 0.9, letter-spacing −0.04em; large headings at three times root, line-height 1.1, tracking −0.04em; medium headings at twice root, line-height 1.2, tracking −0.02em; small headings at one and a half times root, semibold, line-height 1.2. Body and small text sit at 0.875 root size, medium weight, tracking −0.01em; the small style is uppercase semibold and is used for eyebrows, buttons, filter labels, and metadata. Body weight overall leans bold for headings and medium for paragraphs, line-height 1.4.

Layout constants: a maximum page width of about ninety root units, centred, with the gutter growing beyond it; section vertical padding of about eight and three-quarter root units on desktop and five on mobile; card corner radius of about a third of a root unit; button radius of an eighth of a root unit, small and crisp rather than pill-shaped, except for filter chips and the menu button, which may be fully rounded.

## §2 Loader and hero

The page opens behind a brief loader. A centred heading reads, in fictional copy, "Loading your tilt-print moment", with a three-digit counter built from rolling digit strips: each digit sits in a narrow clipped slot, roughly 0.65em wide and 0.9em tall, and a vertical strip of numerals translates upward as the count climbs from 000 toward 100. The loader ground is transparent over the hero, pointer-events none, and it dismisses itself once assets settle; the exact counter duration is not recorded, so keep it short and never let it block content if scripting fails. Behind it, the hero is already composed so the reveal feels like a curtain lifting rather than a page arriving.

The hero fills the first viewport. Top row: the wordmark "Vela Tiltworks" at left in bold, a compact navigation cluster at centre or right (Products, Where to Buy, About), a retailer login link, and a Contact us button. On narrow screens this collapses to wordmark plus a Menu button whose label letters roll vertically on hover, each character delayed by its index. The headline is extra-large, two or three stacked lines, fictional copy along the lines of "Flat becomes / magic" replaced by our own line: "Stillness, / tilted." Beneath it, a medium paragraph: "Turning stories, collections and city icons into premium tilt-print products for galleries, attractions, destinations and retail brands." A primary button, "Explore the collection", anchors down to the products section, and a quieter text link, "Where to buy", anchors to the stockist finder.

The hero's centrepiece is a single large tilt-print card rendered on a canvas-like stage that spans the viewport height and sits above the background but below the header. The card placeholder is labelled: "Placeholder — oversized tilt-print postcard, harbour scene at dusk, image shifting between two states as the card tilts; soft drop shadow; slight perspective." As the visitor scrolls, the card travels, rotates, and scales down into the following sections, acting as a travelling mascot for the page; on mobile the shadow is removed and the travel is simplified. Pointer movement over the hero nudges the card's tilt a few degrees with the measured easing in section 8A. Headline lines reveal with a masked rise: each line sits in an overflow-hidden wrapper and translates up into place, staggered. The call-to-action fades in after the headline, and the company strapline slides in from a slight offset.

## §3 Header, menu, and announcement strip

After the hero, a slim announcement strip may appear under the header: a single line of small uppercase text, for example "New winter ranges now booking for spring delivery", with an extra line revealed by a toggle button. Expanding animates height and opacity; collapsing reverses it.

The full-screen menu, opened from the Menu button, is a white overlay with three oversized links — Products, Where to Buy, About Vela Tiltworks — each in large heading size with an underline that sweeps in on hover, followed by a retailer login link, a Contact us button with an arrow icon, and the strapline paragraph repeated at the bottom. The Menu/Close label is a rolling-character button: two stacked words, each character transitioning upward with an index-based delay, so the label appears to flip letter by letter. While the menu is open, background scroll is locked, the overlay is inert to assistive technology when closed, and pressing Escape closes it.

Buttons come in three variants: white face with ink text, ink face with white text, and glass — white text on translucent white — for use over imagery. All share small uppercase semibold text, compact padding, the small radius, and an opacity transition on press. Arrow icons are simple line SVGs, a bent arrow pointing up-right, drawn twice in a clipped box so hover can roll one copy out and the next in.

## §4 Destinations wall

The second section proves distribution. Eyebrow: "Stocked with intent". Heading, large: "Found across the places people remember". Below, a wide, edge-faded marquee or slow horizontal drift of destination placeholder cards in mixed widths — wide, square, and tight crops, all the same height on desktop and half that height on mobile, with the small corner radius and hidden overflow. Each placeholder is labelled with a fictional scene: "Placeholder — gallery shop shelf with tilt-print bookmarks", "Placeholder — harbour visitor centre postcard spinner", "Placeholder — night-market magnet wall", "Placeholder — observatory gift counter", "Placeholder — botanical garden shop window", "Placeholder — lighthouse museum display stand". The row drifts continuously and pauses on hover or focus; its exact drift duration is not recorded, so choose a slow, calm speed and honour reduced motion by stopping it entirely.

Under the wall, a short paragraph in medium text explains the claim in fictional terms: ranges are placed where visitors already linger — gallery shops, attraction exits, destination stores — and each range is drawn around that venue's own story rather than sold as generic souvenir stock. A row of small stat-like items may follow, for example "75 stockists", "13 countries", "4 formats", set in small uppercase with the numerals in heading size. These figures are fictional and must stay consistent with the stockist finder count in section 9.

## §5 Collections

Section heading, large, two lines: "Every story demands / a different visual language". Intro paragraph: "From fine-art rooms and cultural landmarks to attractions, city brands and future-facing concepts, every collection is designed around its own audience and experience." Then a grid or staggered stack of four collection cards. Each card has a media placeholder with a defined aspect ratio (horizontal cards roughly 1.4 to 1, vertical cards 1 to 1.5), a title in small heading size, a one-line description, and a text link "Explore the collection" with the sweeping underline. Fictional collections:

- "Harbour Lights" — a night harbour that flips between dusk and full dark as the card tilts; postcards and magnets.
- "The Clockwork Garden" — mechanical flowers opening in two frames; bookmarks and greeting cards.
- "Summit Weather" — a mountain ridge under moving cloud; postcards and wall panels.
- "Paper Coast" — layered cut-paper waves that slide against each other; magnets and bookmarks.

One card carries a playful caption line, for example "This magnet is on the move. Catch it if you can.", set as a small rotated label overlapping the media corner. Cards reveal on scroll with a masked rise and fade, staggered by index. On hover, the media placeholder scales very slightly and a second state of the artwork cross-fades in, mimicking the tilt effect; a canvas overlay may mirror the media for a sheen sweep, pointer-events none. The section closes with a centred button, "See all collections", which anchors to the formats section rather than leaving the page.

## §6 About the studio

Heading, large: "We create worlds / you can take home". Two fictional founders are named: Mara Voss and Jonah Pell, described as the driving force behind the studio, shaping vision, concepts, and direction for each collection. Body copy explains that they bring stories and creative expertise together to create original tilt-print collections and custom products for galleries, attractions, destinations, and brands. A wide placeholder photograph is labelled: "Placeholder — two founders in a bright studio, holding oversized tilt-print proofs against a white wall; candid, daylight." Beside or beneath it, three short principles in small heading plus paragraph form: "Drawn for the venue" (artwork begins with the place, not the product), "Printed to be handled" (surfaces survive pockets, post, and fridge doors), and "Reordered, not replaced" (ranges are refreshed seasonally rather than discarded). The layout is asymmetric: text column narrower than the image column on desktop, stacked on mobile, with generous section padding.

## §7 Projects in the wild

Heading: "Projects in the wild". Intro: "See how the products live beyond the studio — in gallery shops, attractions, destination brands and retail spaces." This is a gallery of in-situ placeholder images in a masonry-like or offset grid: a spinner rack in a bookshop, a postcard wall in a visitor centre, illuminated panels on a dark shelf, a hand holding a harbour postcard, a shop window with bookmark displays. Each tile is labelled with its scene and has a caption in small text naming a fictional venue type and town, for example "Harbour visitor centre, Port Sable" or "Observatory shop, Kellwick". Tiles reveal with the scroll-triggered fade-and-rise, and the whole grid parallaxes very slightly against the scroll, alternating columns moving at marginally different rates; the parallax is scrubbed to scroll position rather than timed. The grid must not become a lightbox; tiles are not links, and clicking does nothing.

## §8 Formats, dark section

This is the page's single dark act. The section ground is the near-black measured value, text white with bone for secondary copy, and it is pinned within a taller scroll region — roughly two and a half viewport heights of scroll on desktop, more on mobile — while its content stages through the formats. Heading, large, centred: "Find the right collection / for your store". Sub-copy in bone: "From gallery classics to custom designs, discover tilt-print collections made for your shop, your stories and your audience." Four format panels cycle or stack as the visitor scrolls through the pinned region: Bookmarks, Postcards, Magnets, Wall panels. Each panel shows a large placeholder of the format at true proportion, its name in medium heading, a one-line use case ("The quiet bestseller beside the till"), and a small spec line in uppercase, for example "55 × 148 mm · gloss tilt finish" for bookmarks, "105 × 148 mm · matte back for writing" for postcards, "70 × 70 mm · full magnetic back" for magnets, "297 × 420 mm · framed or unframed" for panels. A progress indicator — four small ticks or a counter reading "1 / 4" — tracks which format is active, and the active panel's title lines reveal with the masked rise. On mobile the pin still works but panels are full-width and the counter moves below the media.

## §9 Stockist finder

Heading: "Where to get yours", with a count in parentheses, for example "( 75 )", set in heading size with tabular numerals. Controls row: three filter chips — All, Galleries, Stores — as real toggle buttons with a clear active state (ink face, white text), and a Country dropdown listing fictional countries or regions, for example "All countries", "North Vale", "Kellwick Isles", "Port Sable Republic", "Alder Coast", "Brenmoor". The dropdown is a custom listbox with keyboard support: arrow keys move, Enter selects, Escape closes, and the button announces the current selection. Beside the controls, a simple map placeholder: an outlined region shape in light grey with pins in mid grey, the active or hovered pin in ink, labelled "Placeholder — stylised stockist map, pins only, no street detail".

Results are a paginated list, nine venues per page, each row or card giving a fictional venue name in small heading size and a fictional street address in medium text, for example "The Harbour Gallery, 4 Quay Lane, Port Sable", "Kellwick Observatory Shop, 1 Summit Road, Kellwick", "Paper Coast Store, 22 Tide Street, Alder Bay". Filtering by type or country animates the list: outgoing items fade and drop slightly, incoming items rise and fade in with a small per-item stagger, using the measured venue timings in section 8A. When no venue matches, an empty-state line reads "No locations match these filters yet." Pagination is Prev and Next buttons with a "1 / 9" indicator between them; disabled states use mid grey and are truly disabled. Changing filters resets to page one. The count in the heading updates to the filtered total.

## §10 Call to action and enquiry modal

A closing call to action on white or pale grey: heading, extra-large or large, "Let's build your / next iconic product". Supporting line: "Designed to engage visitors. Crafted to be remembered." A primary ink button, "Start a project", and beside it a text link showing the fictional email hello@velatiltworks.example. The button opens the enquiry modal.

The modal is a centred dialog over a dimmed backdrop, white face, small radius, generous padding. Title: "Tell us your story". Intro: "Share a few details and we will get back to you within one to two business days." Fields: name, email, organisation, venue type (select), and a message textarea, each with a visible label in small uppercase and an input on pale grey with an ink focus outline. Submit button: "Let's talk". A privacy line beneath: "By submitting this form, you acknowledge our privacy notice." Validation is inline and gentle: missing or malformed fields get an error message in words, not colour alone, and focus moves to the first problem. On submit, the form swaps to a success state — heading "Your story is on its way", copy "Thanks for reaching out. We have received your message and will reply within one to two business days." — with a Close button. A failure state exists too: "Something went wrong. Please try again or email us at hello@velatiltworks.example." The modal animates in with a fade and slight rise, its title lines revealing with the masked stagger; backdrop click and Escape close it, focus returns to the trigger, and background scroll locks while it is open.

## §11 Footer

The footer is compact and typographic. Top row: the wordmark large, "Vela Tiltworks", with a short line "Tilt-print products for places worth remembering." Columns: Explore (Products, Where to Buy, About), For retailers (Login, Start a project), Follow us (two fictional social links ending in .example, labelled by platform name only), and Contact (hello@velatiltworks.example and a fictional studio address, "Studio 9, Loom Yard, Port Sable"). A legal row carries the copyright line with the current year, "Privacy notice" and "Terms" as inert fictional links, and a credit line "Site by Vela Tiltworks studio". Footer links use the sweeping underline on hover.

## §8A Motion Table

Only measured motion is listed. Durations are milliseconds. Anything not listed here is not recorded and must not be given an invented figure.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover | Navigation and button label characters | Each character rolls up one line height, duplicate beneath | 600 ms, delay 12 ms × character index | cubic-bezier(.625,.05,0,1) |
| Hover | Menu label characters | Rolling word swap, Menu to Close | 600 ms, delay 30 ms × character index | cubic-bezier(.625,.05,0,1) |
| Hover | Text link underline | Underline sweeps out one side, in from the other | 500 ms | cubic-bezier(.65,0,.35,1) |
| Hover / press | Buttons | Opacity shift | 300 ms | default |
| Scroll into view | Headline and card lines | Masked rise with fade | 400 ms | cubic-bezier(.65,0,.35,1) |
| Scroll into view | Generic reveal blocks | Fade with slight rise | 300 ms | default |
| State change | Dropdown and popover panels | Fade, rise, visibility swap | 200 ms in, 300 ms transform | cubic-bezier(.215,.61,.355,1) |
| Layout change | Expanding grid columns in formats staging | Column widths animate, delayed start | 600 ms, delay 150 ms | cubic-bezier(.625,.05,0,1) |
| Filter change | Stockist list container | Fade and settle after filtering | 1000 ms, delay 300 ms | cubic-bezier(.215,.61,.355,1) |
| Filter change | Outgoing stockist items | Fade out | 200 ms | ease-in |
| Filter change | Incoming stockist items | Rise and fade in, staggered | 600 ms, delay 40 ms × item index | cubic-bezier(.215,.61,.355,1) |
| Pointer move | Hero card tilt | Card rotates toward pointer, settles back | 1000 ms out, 800 ms settle | power2.out |
| Scroll | Hero card travel | Card moves, rotates, scales through sections | 1200 ms segments | power2.out |
| Modal open | Dialog panel | Fade and rise, title lines masked-rise | 400 ms | cubic-bezier(.65,0,.35,1) |
| Modal open | Backdrop | Background colour fade | 400 ms | ease |

Scroll-scrubbed effects — the destinations drift, gallery parallax, and formats staging — are tied to scroll position rather than a clock, so no millisecond duration is recorded for them. The loader counter duration is likewise not recorded. No CSS keyframe animations were measured; all measured motion is transition- or script-driven, and the build should follow suit rather than inventing keyframe loops, except for the marquee drift, which must pause on hover, focus, and reduced-motion settings.

## Responsive

One breakpoint governs the layout, at roughly tablet-portrait width. Above it: fluid root scaling, multi-column grids, the travelling hero card at full size with shadow, section padding at the larger value, headline at full display size, and the stockist finder showing controls, map, and list side by side. Below it: root size steps up proportionally so type stays poster-like, display headline drops to about two and three-quarter root units, large headings to under two, body text to 0.75 root units, section padding to five root units, destination cards halve in height, collection cards stack in one column with full-width media, the hero card loses its shadow and simplifies its travel, the formats pin grows taller relative to the viewport so each panel gets a full screen, filter chips wrap above the country dropdown, the map stacks above the list, and the footer columns collapse into a single stacked list. Touch targets stay at least forty-four pixels. Hover-only effects — character rolls, underline sweeps, card second-state cross-fades — must not hide information on touch devices; everything they reveal is decorative. The menu is the primary navigation on small screens and must be reachable, labelled, and dismissible at every size. No horizontal scrolling at any width; the marquee and card stage clip within the page gutter.

## What does not exist

- No cookie or consent banner, settings dialog, or preference centre of any kind.
- No online shop, basket, checkout, prices, or currency anywhere on the page.
- No product detail pages, collection sub-pages, or routing of any kind; one homepage only.
- No blog, journal, news section, or press area.
- No lightbox on the projects gallery; tiles are inert.
- No newsletter signup, discount popup, chat widget, or exit-intent modal.
- No geolocation, directions, distance sorting, or real map tiles in the stockist finder.
- No account creation; the retailer login is a single outbound fictional link.
- No search field anywhere.
- No video with sound, autoplay audio, or sound toggle.
- No social feed embeds; footer social links are plain text links.
- No awards strip, client logo wall, or testimonial carousel.

## Build

Build a single static homepage with semantic landmarks: header, main with one section per numbered part above, and footer. Use one stylesheet organised by component — tokens, type scale, buttons, header and menu, hero stage, marquee, cards, dark formats, finder, modal, footer — and one script organised by behaviour: loader counter, menu, character rolls, scroll reveals, hero card tilt and travel, marquee pause, formats staging, finder filtering and pagination, and modal with simulated submission. Placeholder media are divs with the labelled captions visible in a discreet corner tag, correct aspect ratios, and the pale grey backing; they must not be replaced with external image URLs. Keep the seven measured colours as the only hex values in the stylesheet. Implement scroll reveals with an intersection observer adding a visible class; implement the formats pin with sticky positioning inside a tall region; implement the finder from a hard-coded fictional venue array. Honour prefers-reduced-motion by disabling drift, parallax, tilt, and rolling characters, and by showing all revealed content immediately. Ensure the page is fully legible with scripting disabled: loader absent, menu links reachable, formats stacked, finder showing the first page of venues, modal content present as a plain section or hidden without trapping content.

## Verify

Check the following before calling the build done. The loader counts and dismisses without blocking, and content is visible if it never runs. The hero headline, strapline, and both calls to action are present, and the card stage does not cover the header or block text selection. Menu opens, closes with Escape, traps focus, and its label rolls character by character. Navigation underlines sweep on hover and focus. The destinations wall drifts, pauses on hover and focus, and stops under reduced motion. Collection cards show title, description, link, and the playful caption on one card. The dark formats section pins, stages four formats with a working progress indicator, and stacks legibly without scripting. The finder filters by type and country, updates its count, paginates with a correct page indicator, shows the empty state for an impossible combination, and resets to page one on filter change. The modal opens from both contact triggers, validates inline, shows success and failure states, closes on backdrop and Escape, and returns focus. Only the seven specified hex values appear in the stylesheet. All emails and outbound links end in .example. No consent banner, shop, search, or newsletter exists. At mobile width there is no horizontal scroll, tap targets are comfortable, and every section remains in the same order. Keyboard-only traversal reaches every interactive element with a visible focus ring.
