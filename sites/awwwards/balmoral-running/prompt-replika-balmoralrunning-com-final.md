# Kopi Senja Works — Running Apparel Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds refined apparel stores: ivory pages, outline serif campaign type, quiet product grids and a self-hiding header.

## Goal
Build a 1:1 replica of Kopi Senja Works, a fictional Northmerian sportswear label. One `index.html` with the home view and "About Us". English copy verbatim.

## Rules
- Keep every price, even though "30% OFF SITE WIDE" does not match the shown reductions.
- Keep "Solmare (USD)" pre-selected in the first-visit modal.
- No bottom footer on the home view (it was never seen). Do not invent the country list or product descriptions.
- Colour dots have no hover effect.
- Photos are labelled image placeholders. Described colours, generic serif and sans; no external requests.

---

# Replica Specification

## §1 First-visit modal
Over the hero, "Solmare (USD)" and "English" pre-selected, country and language selects, "Save preferences" and an X. It does not return after a reload.

## §2 Bar and header
"30% OFF SITE WIDE – USE CODE: BLACKFRIDAY30". Header: "Collection", "Tops", "Bottoms", "Accessories", "The brand" left; "Kopi Senja Works" centred; "Search", "Login", "Cart" right.

## §3 Hero (pinned, slow zoom)
Pale photo with a huge dark-blue outline serif "BLACK FRIDAY", "30% OFF SITE WIDE", "USE CODE: BLACKFRIDAY30"; bottom-left "Black Friday" "SHOP THE SALE".

## §4 New in
"NEW IN" "Winter 26": "For Winter 2026, Kopi Senja Works presents a range of accessories made to meet the shift in season, insulating where it counts, refined in every detail. From crisp mornings to colder nights, each piece balances warmth and structure with a quiet sense of purpose, shaped equally by performance and daily wear."
Cards with colour dots and "XS S M L XL": Ribbed Wool Blend Beanie Black / Ivory USD $80; Race Day Off-White USD $210.00 / From $260.00; Wool Blend Turtleneck Midnight, Green, Navy, Black, Wine USD $165.00 / From $220.00; Wool Blend Scarf Off-White, Midnight, Wine, Navy USD $150.00 / From $185.00.

## §5 Categories, about, list
"Shop by category": "Tops", "Bottoms", "Accessories". "About Us" "A commitment to performance, crafted in Northmere" "Kopi Senja Works is a Northmerian label crafting functional sportswear for the modern athlete." "Discover more" "The Brand". "JOIN THE LIST" "SUBSCRIBE TO OUR NEWSLETTER". Cookie box bottom-right: "We use cookies and other technologies to personalize your experience, perform marketing, and collect analytics. Learn more in our Privacy Policy." "Manage preferences", "Decline", "Accept".

## §6 About Us view
Dark red textured hero (placeholder) with white serif "About Us" bottom-left. "THE BRAND": "Kopi Senja Works was founded in Northmere to create timeless garments shaped by the country's distinct climate and way of life. Drawing from its Northmerian heritage, the brand takes inspiration from landscapes where long winters demand protection, resilience, and warmth, and short summers invite lightness and movement. Each collection reinterprets essential pieces through this seasonal contrast, balancing function and refinement." Links "Contact Us", "Instagram", "FAQs", "Shipping & returns", "Start a return", "Press", "Terms & policies"; "SUBSCRIBE TO OUR NEWSLETTER"; "SELECT LANGUAGE" English / Français; "SELECT COUNTRY" from "Afghanistan (USD)" … "Zimbabwe (USD)"; "Copyright © 2026 Kopi Senja Works"; "CREDITS / MILLET3".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero zoom and pan while pinned | scroll | verified |
| 2 | Cards and headings fade and slide in | scroll | verified |
| 3 | Header hides going down, returns going up | scroll | verified |
| 4 | Dot hover, modal and cookie entrances | — | unverified |

With `prefers-reduced-motion`: no zoom, pinning or reveals.

## Responsive
Only desktop was observed. Under 900px use two product columns and wrap the header.

## What Does Not Exist
Home footer below the newsletter, working cart or login, hover effects on dots.

## Build
One `index.html`, sticky hero, hash view, modal remembered with session storage.

## Verify
- Twelve cards with exact prices; modal closes and stays closed.
- No external requests.
