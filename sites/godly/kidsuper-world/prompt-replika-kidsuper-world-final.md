# Cairn Provisions Digital — Fashion E-commerce Store (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds a painterly, product-first fashion store exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the live online store of Cairn Provisions Digital, a fictional art-and-fashion brand from New York (cairnprovisionsdigital.example). One self-contained `index.html` with four hash views: Home (`#/`), the AW26 collection (`#/aw26`), the VÉRO X Cairn Provisions Digital collab collection (`#/vero`) and About (`#/about`). English copy, USD prices. Prices and stock are a snapshot from 22 Nov 2026, not live values.

## Rules
- Copy text verbatim, including capitalisation, brackets and punctuation: "VÉRO x Cairn Provisions Digital Out Now", "Cairn Provisions Digital X Halden Motors German Faux Leather Jacket [Black]", "Cairn Provisions Digital X MC TAVI", "©2026, Cairn Provisions Digital".
- Keep every number exactly: "$595.00" (not "$595"), "129 products", "2011" (the live About text says 2011; an older note said 2013 — follow 2011), "Free Shipping on Orders Over $150", "since 2019".
- Do not add: an "Enter Cairn Provisions Digital World" entry, a "Skip intro — Enter the store" button, quick-add / add-to-cart, a story strip, a cookie banner, a newsletter popup, eyebrow labels, marquees or arrow icons. Those were old audit recommendations, not the real site.
- Do not build the separate 3D "World" experience (paint-to-reveal intro, animated painting portals, the playable Wurlo jukebox, rooms such as CairnMarket, the blue library, gallery, screen-printing studio, photo studio, podcast studio; flagship at 58 Ember Street, Williamsburg, 10,000 sq ft). It is a different build by Lowfloor Studio and is documented only so it is not mixed in.
- Keep the interaction model: the hero is a 7-slide slideshow with numbered indicators 1–7 and manual "Next slide"; no verified autoplay (live observation: slide 1 did not advance in more than 10 seconds), no scroll pinning. Product cards show name + price + inline sizes; no accordion, no quick-add.
- Keep the architecture multi-view; do not merge into one long page and do not build RUNWAY / STORES / ARTISTS / LOOKBOOKS / MUSIC / FILM pages (their content is unrecorded; links point to `#`).
- The announcement bar stays above the header; the copyright stays in the footer. The footer has no column headings.
- No hex codes or font names were published. Colours and type are described in words only: a light, warm, painterly look — full-bleed saturated campaign photography, hand-painted textures, pencil-sketch elements, warm paper tones, vivid paint colours, black sketch lines. Display type is bold, playful and hand-drawn in feel (not extra-bold); prices and sizes are small plain sans. Use generic font stacks.
- Copyrighted photos are replaced by colour blocks with descriptive labels. Unrecorded content is shown as a clearly labelled placeholder, never invented.
- Desktop only was observed; tablet and mobile layouts are unverified — stack simply below 800px.

---

# Replica Specification

## §1 Identity
Cairn Provisions Digital — art and fashion brand based in New York, founded by Rory Delane in 2011. Online store on a hosted commerce platform. Light theme, no dark-mode toggle, English only, USD, no language or currency picker.

## §2 Announcement bar + header (all views)
- Bar: "Free Shipping on Orders Over $150".
- Header: wordmark "Cairn Provisions Digital" (exact logo shape unrecorded); menu "SHOP", "COLLABS", "WORLD"; right side: search, account, cart icons (contents not built).
- SHOP mega-menu (observed live 23 Nov 2026): a full-width white panel drops below the header with a soft shadow on its bottom edge, categories in two columns and 3 featured products on the right; "SHOP" gets an up-caret. Items: New Arrivals, All, Outerwear, Tops, Bottoms, Shirts, Accessories, Sale, AW26, SS26, Cairn Provisions Digital CLUB, VÉRO X Cairn Provisions Digital, Cairn Provisions Digital X STRIDER, Cairn Provisions Digital X APEX, Cairn Provisions Digital X CORSARO, STELLA MARLOWE X Cairn Provisions Digital, Cairn Provisions Digital X SEAN WHITFORD, Cairn Provisions Digital X MC TAVI, Cairn Provisions Digital X ERIK BRAMANTE.
- COLLABS: VÉRO x Cairn Provisions Digital, Cairn Provisions Digital x Stella Marlowe, Cairn Provisions Digital x Strider.
- WORLD: ABOUT, RUNWAY, STORES (NYC, LONDON, PARIS), ARTISTS, LOOKBOOKS, MUSIC, FILM.
- Hover vs click opening is unrecorded; open on hover and on focus.

## §3 Home — hero slideshow
Full-bleed image, 7 slides, numbered indicators 1–7 and a "Next slide" control; a "Pause slideshow" control is present but autoplay was not observed.
- Slide 1: photo of a model in a green jacket — "VÉRO x Cairn Provisions Digital Out Now" + pill CTA "Shop Now".
- Slide 2 (observed by manual advance): a silver Halden 300 GT on grass — pill "Shop Cairn Provisions Digital X Halden Motors®".
- Slides 3–7: text not recorded (placeholder).

## §4 Home — featured products (snapshot 22 Nov 2026)
1. "Cairn Provisions Digital X Halden Motors German Faux Leather Jacket [Black]" — $595.00 — sizes XS S M L XL XXL
2. "Fur & Herringbone Coat [Green]" — $495.00 — sizes S M L XL XXL
3. "VÉRO x Cairn Provisions Digital The Trunk Check-In Roller in Cargo" — $428.00 (sizes not recorded)
4. "Tidewalk Top Cairn Provisions Digital Runner" — $120.00 (sizes not recorded)
Carousel price range observed: $95–$950.

## §5 Home — rest of page (only partly observed)
Live on 23 Nov 2026 a "Video playlist" region of 8 FW26 videos was found ("Video 2 of 8" → "Video 3 of 8": the centre item is fully opaque, off-centre items faded); playback could not be confirmed. Further product carousels (Halden Motors, AW26, VÉRO x Cairn Provisions Digital, Tidewalk) exist but their contents were not recorded. Render the playlist as poster placeholders with the "Video n of 8" label (no media tags) and mark the rest as not recorded.

## §6 Footer (no column headings)
"©2026, Cairn Provisions Digital", "Account", "Contact", "Terms and Policies", social links (platforms not recorded), email signup "Join our email list" — "Get exclusive deals, new drops and updates" (button label and placeholder not recorded).

## §7 AW26 view
H1 "AW26", no intro paragraph, "129 products". Filters: Availability, Price, Product Type, Size, Color, Artist/Collection. Sort: Featured, Most relevant, Best selling, Alphabetically A-Z, Alphabetically Z-A, Price low to high, Price high to low, Date old to new, Date new to old. The 129-product grid is not recorded (placeholder).

## §8 VÉRO X Cairn Provisions Digital view
Collection title "VÉRO X Cairn Provisions Digital" (menu label; exact H1 unrecorded). One recorded product: "VÉRO x Cairn Provisions Digital The Trunk Check-In Roller in Cargo" — $428.00. Total count and other products not recorded.

## §9 About view
H1 "ABOUT".
"Cairn Provisions Digital is an art and fashion brand based in New York. It was founded by Rory Delane in 2011 as a creative collective..."
[text between the two quotes not recorded verbatim]
"In recent years, we've worked with the likes of Strider, Maison Atelier Group, Apex, and more, and shown in Paris Runway Week every year since 2019"

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero slide change via indicators 1–7 / "Next slide" (instant swap, no crossfade caught) | click | verified |
| 2 | SHOP mega-menu drops below header | hover | verified (COLLABS/WORLD approximated) |
| 3 | Video playlist shifts one item left; side items faded | click "Video n of 8" | verified |
| 4 | Hero autoplay | auto | contradicted — not observed in >10 s |
| 5 | Product carousels "Next slide" | click | not observed |
| 6 | Header on scroll, loader, scroll reveal | scroll / load | not observed — none built |

## Responsive
Desktop observed only. Below 800px: nav wraps, the product grid becomes two columns, then one.

## What Does Not Exist
No testimonials on the home page, no audio, map or 3D on the store, no language/currency picker, no dark toggle, no footer column headings, no AW26 intro paragraph, no quick-add, no cookie banner or popup, no World 3D experience inside the store.

## Build
One `index.html`, inline CSS and JS, hash routing between the four views, slideshow with indicators, hover mega-menu, playlist with "Video n of 8" counter, colour-block image stand-ins, generic font stacks, `prefers-reduced-motion` respected.

## Verify
- All four views render; copy, brackets and prices match exactly ("$595.00", "129 products", "2011").
- Hero shows 7 indicators and does not autoplay; slide 2 shows the Halden Motors pill.
- None of the forbidden additions appear; no external requests and no media tags.
