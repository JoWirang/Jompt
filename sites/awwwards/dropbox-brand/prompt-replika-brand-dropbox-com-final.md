# Clearway Craft — Brand Guidelines Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean brand-guideline sites: a pale blue grid on white, saturated flat colour tiles and very large geometric sans headings.

## Goal
Rebuild the fictional Clearway Craft brand guidelines site (https://clearwaycraft.example) 1:1. One `index.html` with two views: the home page and the "Logo" page (tab title "Logo - Clearway Craft"; home tab title "Clearway Craft"). English copy verbatim.

## Rules
- Copy text verbatim, including extraction artefacts that are kept on purpose: "TheTab is aplane." and "visualidentity". Truncated bodies stay truncated and are NOT completed.
- Colours and fonts are words only: white page with a thin pale blue grid, strong blue for the open-box mark and the big "Brand Clearway Craft" heading, black body headings; one flat bright colour per category tile; clean geometric sans of medium weight with very large bold headings. Use invented values and generic font stacks.
- There is no conventional top bar. A small blue square button with three horizontal lines ("Navigation menu") sits at the middle of the left edge; the current section name is written vertically along the left edge ("Brand Clearway Craft" on home, "Logo" on the Logo page).
- The cookie card (bottom left, both views) is kept as is. Its buttons do nothing.
- No footer on the home page (the tiles are the bottom of the page). No prices, no login, no forms.
- Clicks on the menu button, on tiles other than "Logo", on cookie controls, on the Logo-page footer links and on the interactive tab element had no observed effect: keep them inert. Menu entries are listed but their pages are not built.
- No `<video>`, no external resources. Desktop only observed.

---

# Replica Specification

## §1 Navigation
"Navigation menu" button (blue square, middle-left edge) and a vertical section label on the left edge. Menu entries (listed only): "Partner Info", "0 Framework", "1 Voice", "2 Logo", "3 Typography", "4 Iconography", "5 Color", "6 Imagery", "7 Motion".

## §2 Home hero
A large blue open-box mark above the hero. Heading: "At Clearway Craft, our Brand Clearway Craft help us infuse everything we make with identity." Then: "From icons to illustration, logos to language, this collection is the foundation for how Clearway Craft looks, feels, and sounds." Then a very large blue heading "Brand Clearway Craft".

## §3 Category tiles (8, in order)
"Framework" (dark navy), "Voice" (yellow), "Logo" (pale blue / cyan), "Typography" (orange-red), "Iconography" (lime green), "Color" (orange), "Imagery" (dark magenta / pink), "Motion" (pale lavender). Each tile has a small drawn image and its label. Only "Logo" opens a page.

## §4 Cookie card
White card at the bottom left of both views: "We use cookies to provide, improve, protect and promote our services. Visit our Privacy Policy and Privacy Policy FAQs to learn more. You can manage your personal preferences, including your ‘Do not sell or share my personal data to third parties’ setting using the “Customize cookies” button below." Underlined link "Customize cookies"; black pill buttons "Decline" and "Accept All"; small "×" at top right.

## §5 Logo view
Heading "Our logo is the most instantly recognizable symbol of the brand" with a small blue box-mark diagram showing "115°" and "65°". Label "System". Heading "The Clearway Craft logo has two expressions-".
- "Version A" — "The full logo" — "The Clearway Craft logo is made up of two elements: the glyph and the word mark. It’s the foundational logo…" [truncated].
- "Version B" — "The tab" — "The Tab is a combination of the glyph within a plane. It’s most often accompanied by the word mark s…" [truncated].
- "The Tab serves as a fulcrum that organizes and motivates the page layout. TheTab is aplane."
- Heading "Planes are at the heart of our visualidentity" — "They distinguish groups of content, ensuring hierarchy, recognition, and cohesion across platforms a…" [truncated].
- Interactive element label: "An interactive element that showcases how the Clearway Craft tab remains at the center of Clearway Craft ads."
- Footer links: "Clearway Craft Terms of Service", "Clearway Craft Privacy Policy", "Impressum", "Modern Slavery Statement", "Cancel Contract", "Cookies & CCPA preferences".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / reload | Home | Line-drawing intro: only the blue box outline and grid, then the text appears | Verified | not recorded |
| 2 | Click | Tile "Logo" | Opens the Logo page | Verified | not recorded |
| 3 | Click | Menu button, other tiles, cookie controls, footer links, tab element | Effect unknown | Not observed | — |
| 4 | Scroll | Tiles and text | Static | Not observed | — |

## Responsive
Desktop only observed. Under 800px reduce the grid to 2 tile columns.

## What Does Not Exist
Conventional top bar, home footer, prices, login, forms, other section pages, video.

## Build
One `index.html`, inline CSS and JS, SVG draw-on intro (stroke-dashoffset) with `prefers-reduced-motion` showing everything immediately, view switch via tile click.

## Verify
- Heading, tile, cookie and Logo-page strings match, artefacts kept.
- Intro draws the box and grid, then text appears; "Logo" tile opens the Logo view.
- No `<video>`, no external requests.
