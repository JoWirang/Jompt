# Bramble & Oak — Streetwear Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, photo-led fashion storefronts: a white header with a centred wordmark, full-screen stacked photos and an oversized footer wordmark.

## Goal
Rebuild the fictional Bramble & Oak streetwear store (https://brambleoak.example), Holiday 26 collection and a collaboration with a fictional footwear brand, 1:1. One `index.html` with the home view and a second view for the lookbook ("Holiday 2026"). English copy verbatim.

## Rules
- Copy text verbatim; truncated text stays truncated. The copyright line at the very bottom was unreadable and is not built.
- Colours and fonts are words only: white header and footer, black text and wordmark, dark photos with white lettering at bottom left; collection titles in a display serif, everything else a plain grotesque sans. Use invented values and generic font stacks. Photos are labelled CSS placeholders.
- The shipping-location panel appears on first load covering the right third and is closed with its own close button (not a cookie control). The small cookie box at bottom left is NOT built. No newsletter popup, no chat widget.
- The newsletter email field is static text, not a working form.
- Hover motion was not verified: the SHOP mega-menu appears instantly on hover with "SHOP" underlined; "LOOKBOOK" only gets an underline, no dropdown. The two hero photos do not move on their own and swap only as the page scrolls.
- No `<video>`, no external resources. Desktop only was observed; stack under 800px.

---

# Replica Specification

## §1 Header
White bar: "SHOP", "LOOKBOOK", "STORES", "PROJECTS", centred black wordmark "Bramble & Oak", "$USD (EN)", "CART (0)".

## §2 Mega-menu (hover on "SHOP")
Large white panel, instant: "Shop All", "Bramble & Oak x Stridex", "Holiday 26", "Classics", "Gift Card"; "TOPS": "All Tops", "Jackets & Fleeces", "Knits & Shirts", "Hoodies", "Crewnecks", "T-Shirts", "Women"; "BOTTOMS": "All Bottoms", "Shorts", "Pants", "Sweatpants", "Women"; "ACCESSORIES": "All Accessories", "Hats", "Belts", "Bags & Wallets", "Socks", "Misc."

## §3 Hero photos
Two full-screen stacked photos. Photo 1 (a man with a black car on a dark road): title "Bramble & Oak x STRIDEX AERO-SD-LITE™", button "SHOP". Photo 2 (a man in a dark quilted jacket in front of a brick building): title "Holiday 26", button "SHOP". Titles are large, white, bottom left.

## §4 Footer
White. Newsletter: "Know everything" / "JOIN OUR NEWSLETTER" / "Email address" / "You may unsubscribe at any time. To find out more, please visit our Privacy Policy." Columns: "HELP CENTER": "Contact", "Shipping & Returns"; "FOLLOW US": "Instagram", "Tik Tok", "Youtube", "Facebook", "Spotify"; "SERIOUS STUFF": "Privacy Policy". A very large black wordmark "Bramble & Oak" at bottom right.

## §5 Shipping-location panel (first load)
"Select your shipping location." Options: "Canada $ CAD", "United States $ USD", "Japan ¥ JPY", "United Kingdom £ GBP", "Europe € EUR", "Australia $ AUD", "South Korea ₩ KRW", "Switzerland Fr. CHF", "Rest of the world $ USD". "LANGUAGE": "English", "Français", "日本語". Button "CONFIRM" and a close control.

## §6 Lookbook view
Opened by "LOOKBOOK". Content: "Holiday 2026", "HOLIDAY 2026 HIDE DETAILS", "01 29", "INDEX CLOSE". Photo placeholders in sequence; a way back to the home view.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Hover | SHOP mega-menu | Large white panel appears instantly | Not verified | not recorded |
| 2 | Hover | LOOKBOOK | Underline only | Not verified | not recorded |
| 3 | Scroll | Stacked hero photos | No automatic motion; photos change with scroll | Not verified | not recorded |

## Responsive
Desktop only observed. Under 800px stack header items and footer columns.

## What Does Not Exist
Cookie box, newsletter popup, chat widget, working forms, video, real photography, the copyright line.

## Build
One `index.html`, inline CSS and JS; hover mega-menu; closable shipping overlay; view switch for the lookbook; `prefers-reduced-motion` removes any transitions.

## Verify
- All header, menu, footer and panel strings match.
- Mega-menu opens on hover; shipping panel closes with its own button; lookbook opens and returns.
- No `<video>`, no cookie box, no external requests.
