# Pebble Craft 73 — Type Foundry and Store (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds tile-grid foundry storefronts with exact fidelity, including their 404 states and hidden panels.

## Goal
Build a 1:1 replica of Pebble Craft 73 (pebblecraft73.example), a fictional design studio that "makes fonts, creates products, takes commissions and welcomes collaborations", as one `index.html` with hash routes: home, `#/store`, `#/about`, `#/faq`, four product pages (`#/p/book`, `#/p/tee`, `#/p/pillow`, `#/p/manual`) and a shared 404 for `#/pricing`, `#/blog`, `#/careers`, `#/pebble-33`, `#/inquiries`. Home tab title "Pebble Craft 73". Observed live on desktop, 26 Nov 2026; CSS checked by terminal on 27 Nov 2026.

## Rules
- Copy text verbatim, mostly ALL CAPS as on the source. Add nothing not listed.
- No H1 in the home content. No conventional footer: home ends with the factory image strip.
- No cookie banner, pop-up or loader observed (the CSS holds a loading spinner class, never seen; do not show it).
- Photos become labelled CSS blocks. No video element: the About embed and the Lettering Manual play control become labelled panels.
- Menu items whose pages were blocked by bot protection (WORK, FONTS, JOURNAL, EVENTS, CONTACT) stay as links without built pages.
- The measured brand fonts are proprietary geometric sans families; use a generic sans stack.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Brand "Pebble Craft 73", founded 1993 by Ari Calder and Reed Moray.
- Palette: white #ffffff, black #000000 / ink #111111, secondary #333333 and #666666, light grey blocks #f5f5f5, borders #e5e5e5 / #d9d9d9 / #cbcac9, measured accent orange #e7713a, tan "Fonts!" graphic #c9a27a, green "&" on MUNICIPAL #2e7d32.
- Type: bold geometric sans for logo and caps titles; regular sans for body. Prices as "$50.00".
- Layout: full width with container, radius 0, no shadows, boxy tiles.

## §2 Header (all pages)
Left "MENU" button; centre logo link "Pebble Craft 73"; right icon controls "Search", "Account", "Cart".

## §3 MENU overlay
Full overlay listing "WORK", "FONTS", "JOURNAL", "STORE", "PEBBLE 33", "INQUIRIES", "FAQ", "ABOUT", "EVENTS", "CONTACT", "ACCOUNT", plus three social icons. PEBBLE 33 and INQUIRIES lead to the 404.

## §4 Home opening tiles
Largest tile "DESIGN & FONTS"; beside it "GLYPH COLLECTION PILLOW", "THE PROCESS IS THE INSPIRATION", "OBJECTS SHOP".

## §5 Home graphic and tiles
Large tan graphic "Fonts!", then tiles "MUNICIPAL" (with a green "&"), "PEBBLE FONTS TEE", "BROWSE FONTS".

## §6 Newsletter (home)
Heading "WHAT'S UP AT PEBBLE?"; fields "First Name", "Last Name", "Enter Your Email!", "ZIP Code" (required), "Title" select "I’m a…" with "Art Director", "Brand Enthusiast", "Event Attendee", "Freelancer", "Graphic Designer", "IT Professional", "Member of the Press"; black button "SUBMIT"; line "STAY UP TO DATE ON NEW RELEASES, PRODUCTS AND EVENTS".

## §7 Factory strip
Labelled image strip "Pebble Craft 73 Factory". End of page.

## §8 Store
Grid of names only, no prices: "THE PROCESS IS THE INSPIRATION BOOK", "TILDE STOCKING", "GLYPH COLLECTION PILLOW", "TUGGLE ORNAMENTS", "MUNICIPAL CANVAS MONOPRINTS", "PEBBLE CRAFT 73 LETTERING MANUAL", "PEBBLE WORKS LOGO TOTE", "PEBBLE WORKS LOGO TEE", "MARLO NEVILLE SANTA PRINT", "PEBBLE FONTS TOTE", "HOT ROD RAT T-SHIRT BLACK", "AMPERSAND PRINTS", "PEBBLE FONTS TEE", "ENSOR ARROW PRINT", "ANATOMY OF LETTERFORMS PRINT", "VELO SOCKS", plus flour-sack towels and trays.

## §9 About
"Pebble Craft 73 is a design studio that makes fonts, creates products, takes commissions and welcomes collaborations." Founded 1993 by Ari Calder and Reed Moray. Clients include Jem Kittredge, Shore Shack, Maison Verlaine, The Metro Weekly, Jon Merrow, Mujo, Brickly, Dreamcastle Studios and Hearth Ceramics. Work is held by a national design museum and a museum of American industry. Embedded video panel showing "Sorry" / "Because of its privacy settings, this video cannot be played here."

## §10 FAQ
"HOW MUCH DO YOUR FONTS COST?" — "Our pricing varies by collection. The best way to get basic and extended pricing is to click the ‘Buying Options’ button at the top of each font collection’s page." Licences: "Traditional desktop license", "Webfont license" (sold per domain), "Mobile App License" ("contact us for mobile app pricing"). Nonprofits get "preferred rates". Contact: hello@pebblecraft73.example, phone 000-000-0000.

## §11 Product pages
Shared layout: media block with manual arrows "◀" / "▶" and label "CLICK TO ZOOM", name, price, variant selector, "QTY" 1, "ADD TO BAG"; a hidden panel "ITEM ADDED TO BAG!" with "KEEP SHOPPING" / "VIEW BAG" (present, never shown).
- THE PROCESS IS THE INSPIRATION BOOK — "$50.00"; colours "BLACK", "BURGUNDY", "WHITE", "CHARCOAL", "DARK RED"; "EMAIL ME WHEN THIS ITEM IS BACK IN STOCK." with "EMAIL" field and "NOTIFY ME"; points "FOREWORD BY JULES ARDEN", "LIMITED-EDITION COVER COLORS", "400 PAGES", "FOUR DIFFERENT PAPER STOCKS", "METALLIC INKS & SPOT VARNISHES", "8.5″ × 10″ (216 × 254 MM)", "LIKE, 4 POUNDS OR SO (2 KILOS)"; "ALSO FROM:" "RIVERMART", "BARLOW & NOEL", "INDIESHELF", "PAGEWELLS".
- PEBBLE FONTS TEE — "$29.00"; sizes "SM", "MD", "LG", "XL", "XXL"; "100% COTTON T-SHIRT", "UNISEX".
- GLYPH COLLECTION PILLOW — "$260.00"; patterns "TILDE PATTERN (MOSS)", "PARENTHESES PATTERN (PAPAYA)", "I PATTERN (FOREST)", "POUND PATTERN (BLUSH)"; "PRODUCED IN HARBOR TOWN, LAKESHIRE", "PROCESSING TIME COULD TAKE UP TO 7-10 DAYS", "INCLUDES REMOVABLE PILLOW INSERT", "MEASURES 15″ × 15″ × 5″".
- PEBBLE CRAFT 73 LETTERING MANUAL — "$25.00"; "SIGNED BY KIT", "WRITTEN BY KIT BARLOW", "FOREWORD BY JEM KITTREDGE", "PREFACE BY ARI CALDER", "208 PAGES", "LAVISHLY ILLUSTRATED", "FULL-COLOR PRINTING WITH METALLIC AND SPOT INKS", "RIDICULOUS COVER EMBOSSING", "8.5″ × 11″ (216 × 280 MM)", "ENDORSED BY BARNABY KOTE"; "ALSO AVAILABLE FROM:" seven retailers; a centred ▶ play control in a black square over the image (panel, not video).

## §12 404
Title "The page you were looking for doesn't exist (404)"; circular black "Pebble" logo; H1 "WE'RE SORRY!"; "THE PAGE YOU ARE LOOKING FOR DOES NOT EXIST"; link "TAKE ME HOME".

## §8A Motion Table
| # | Movement | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Link hover colour | Hover | Colour/background change | 150ms (CSS) | Measured in CSS, not observed |
| 2 | Background transitions | Hover | Background change | 200ms | Measured in CSS |
| 3 | Opacity transitions | State change | Fade | 250ms / 500ms | Measured in CSS |
| 4 | Other transitions | Various | — | 100–600ms, 1s; ease, cubic-bezier(0.19,1,0.22,1) | Measured in CSS |
| 5 | MENU overlay open/close | Click | Overlay appears; animation not observed | not recorded | Unverified |
| 6 | Product carousel arrows | Click | Manual only, no auto-advance | not recorded | Unverified |
| 7 | Loading spinner, marquee, counters, autoplay video, hero carousel | — | Not observed | — | Not present |

## Responsive
Only desktop observed. Stack the tile grid to one column below 768px and let the store grid go to two columns (replica choice).

## What Does Not Exist
H1 on home, footer, cookie banner, pop-up, loader, pricing page, blog, careers page, prices in the Store grid, video element, marquee, counters.

## Build
One `index.html`, inline CSS/JS, hash routing, working MENU overlay, labelled CSS blocks, generic sans stack, no external requests or URLs, `prefers-reduced-motion` respected.

## Verify
All strings verbatim; prices only on product pages; hidden "ITEM ADDED TO BAG!" panel never visible; every 404 route shows "WE'RE SORRY!"; no http URLs in the file.
