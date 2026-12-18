# Rivulet Ceramics Nine — Womenswear E-commerce Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial fashion storefronts: announcement bars, full-bleed hero video, long stacks of shoppable edit blocks.

## Goal
Build a 1:1 replica of the Rivulet Ceramics Nine site (fictional, https://rivuletceramicsnine.example) as ONE self-contained `index.html` (inline CSS and JS, no external assets, no images). It holds the homepage plus a second view, About / Our Story. English copy verbatim.

## Rules
1. Copy text VERBATIM as in this specification, including odd spellings and joined words. Do not complete truncated text.
2. Colours are described in words only. Do not invent hex codes or font names; use generic font families only (sans-serif, serif, monospace).
3. Animation durations: "not recorded" unless a measured value is given. Do not invent durations.
4. The cookie/consent banner and pop-up dialogs are NEVER replicated in the build; their text lives only in §12.
5. No audio elements. Video is replaced by a labelled placeholder with no playback.
6. Write capitals literally; do not use CSS that changes text case.
7. Text that exists only in page data (§12) does not go into the build.
8. Replicate the §8A table as is; only Verified animations move in the build, the rest stay static.

---

# Replica Specification

## §1 Identity
- Site name: Rivulet Ceramics Nine. URL: https://rivuletceramicsnine.example.
- Type: womenswear fashion e-commerce store; one homepage plus a second page About / Our Story.
- Language: English. No login gate, no age gate. A cookie banner appears after reload (not built).

## §2 Colour and type (words only)
- White background, black text.
- Top bar very dark brown, almost black; footer button dark brown.
- Logo "Rivulet Ceramics Nine" in a bold, wide sans; navigation in small plain sans; headings in large bold sans.

## §3 Header and navigation
- Top bar: "< NEW PARTY 26 COLLECTION | SHOP NOW >".
- Header: logo "Rivulet Ceramics Nine" left; centre "NEW ARRIVALS" "SHOP" "COLLECTIONS" "THE GET UP" "OUR STORY"; right "GBP £" plus search, account and bag icons.
- Hovering "SHOP" twice opened no dropdown and showed no visible change (possibly blocked by the cookie overlay).

## §4 Hero
- Full-width video/photo: blurred brown wood on first load; sharp after reload — a luggage trolley loaded with "Rivulet Ceramics Nine" boxes inside a lift.
- The frame shifts slightly between screenshots, consistent with a playing video.
- Overlay text: "WINTER SALE" and "UP TO 50% OFF SELECTED STYLES" — "SHOP SALE" — "T&CS APPLY".

## §5 Homepage content
Long page; blocks seen while scrolling, in order:
- "SHOP NEW IN" — "SHOP THE EDIT" — "THE ICONICS" [truncated] — "SHOP SALE" — "SHOP THE EDIT".
- "SALE" [truncated] — "SALE KNITWEAR" — "SHOP SALE KNITWEAR"; "SALE PARTY" — "SHOP SALE PARTY"; "SALE COATS" — "SHOP SALE COATS"; "SALE DRESSES" — "SHOP SALE DRESSES"; "SALE TAILORING" — "SHOP SALE TAILORING".
- "SHOP KNITWEAR" — "SHOP THE EDIT" — "SHOP THE LOOK" — "SHOP DRESSES"; "SHOP COATS & JACKETS"; "SHOP TAILORING" — "SHOP TROUSERS" — "SHOP TOPS"; "SHOP DENIM"; "SHOP THE HOLIDAY EDIT" — "SHOP DRESSES"; "SHOP ALL"; "SHOP THE PARTY EDIT"; "SHOP THE LOOK"; "SHOP DRESSES"; "SHOP THE EDIT"; "SHOP KNITWEAR"; "SHOP THE LOOK"; "SHOP ALL DRESSES"; "SHOP THE HOLIDAY EDIT"; "SHOP THE PARTY EDIT".
- Three-column editorial: "THE PARTY EDIT" [truncated] — "NEW PARTY '26" — "NEW ARRIVALS" [truncated] — "NEW PARTY '26" [truncated] — "SHOP THE NEW PARTY '26 COLLECTION" — "THE HOLIDAY EDIT" — "SHOP THE HOLIDAY EDIT" — "SHOP SALE"; "THE HOLIDAY EDIT" [truncated] — "SHOP THE HOLIDAY EDIT"; "SHOP THE COLLECTION" — "SHOP SALE"; "SHOP SALE PARTY" — "SHOP SALE DRESSES".
- "THE GET UP" — "SHOP THE GET UP" — "SHOP THE GET UP" — "SHOP THE GET UP".
- "Rivulet Ceramics Nine'S ICONIC STYLES" [truncated] — "The Rivulet Ceramics Nine pieces that are loved and worn on repeat, season after season." — "SHOP THE ICONICS"; "THE ICONIC DRESS" [truncated] — "SHOP THE ICONIC DRESS"; "THE ICONIC BLAZER" — "SHOP THE ICONIC BLAZER"; "THE ICONIC COAT" — "SHOP THE ICONIC COAT"; "THE ICONIC TROUSER" — "SHOP THE ICONIC TROUSER"; "SHOP THE ICONICS".
- "THE FESTIVE EDIT" — "SHOP THE FESTIVE EDIT"; "SHOP THE COLLECTION"; "THE PARTY EDIT" — "SHOP THE PARTY EDIT"; "SHOP NEW ARRIVALS"; "SHOP BESTSELLERS"; "THE KNITWEAR EDIT" [truncated] — "SHOP THE KNITWEAR EDIT"; "SHOP ALL DRESSES"; "SHOP THE GET UP"; "SHOP OUR FAVOURITES".

## §6 Footer
The footer was never reached on screen; its content exists only in page data (§12) and is NOT built.

## §7 Second view — About / Our Story
- "BRITISH STYLE WITHOUT COMPROMISE".
- "Mindful, unapologetic and current: Rivulet Ceramics Nine is the missing piece disrupting the fashion industry. Luxe in approach, high-end in feel and brilliantly accessible, Rivulet Ceramics Nine is powered by a small, London-based, female-run team that's united by a love of style – whether that be a well-structured suit, the silhouette of an easy denim dress or a firm commitment to making better choices for our planet."
- "Born in 2020, Rivulet Ceramics Nine seeks to bring about big change through every contemporary collection, striving to constantly improve and make responsible choices, while delivering styles that make you feel and look incredible. That's our promise."

## §8 Animation notes
- Hero video: frame shifts slightly between screenshots; blurred on first load, sharp after reload.
- Top bar: no visible motion; "<" ">" present, not clicked.
- Images on scroll: grey placeholders then decoded photos — loading, not animation.
- No measured durations.

## §8A Motion Table
| # | Motion / element | Trigger / location | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero video / photo, trolley in a lift | Load / reload, homepage hero | Verified | not recorded (build: slow placeholder pan) |
| 2 | Top bar "NEW PARTY 26 COLLECTION \| SHOP NOW" with "<" ">" | On load, top | Not observed | not recorded |
| 3 | Hover on "SHOP" nav | Hover, 2× | Not observed | not recorded |
| 4 | Scroll reveal / image loading | Scroll | Not observed (loading only) | not recorded |
| 5 | Cookie banner dims page | After reload | Not observed (appearance only) | not recorded |

## Responsive
Only desktop was checked. Build: below 768px the header wraps and the hero heading shrinks; other views not verified.

## What Does Not Exist
No loader, marquee or counter; no footer in the build; no cookie banner in the build; no real photos or video playback.

## Build
Single self-contained `index.html`, inline CSS/JS, generic sans-serif, labelled placeholders for hero video and product imagery, "OUR STORY" switches to the About view. `prefers-reduced-motion` stops the hero pan.

## Verify
All §3–§7 copy present verbatim; only the hero moves; no external requests; About view reachable from "OUR STORY".

## §12 Notes — spec only, not built
- Cookie dialog after reload: "We respect your privacy" — "THIS WEBSITE USES COOKIES TO ENSURE YOU GET THE BEST EXPERIENCE." — "LEARN MORE" — "ACCEPT" "DECLINE" "PREFERENCES".
- Footer (page data only): "NEWSLETTER" — "Sign up to our newsletter for 10% off your first order, early access to new collections and exclusive offers." — "SIGN UP"; "SHOP" "New Arrivals" "Bestsellers" "Sale" "Clothing" "Dresses" "Knitwear" "Coats & Jackets" "Tailoring" "Tops" "Trousers" "Denim" "Skirts" "Accessories" "Gift Cards"; "HELP" "Help Centre" "Delivery" "Returns" "Size Guide" "Store Locator" "Student Discount" "Contact Us" "FAQ"; "ABOUT" "Our Story" "Sustainability" "Careers" "The Get Up" "Store Locator"; "LEGAL" "Terms & Conditions" "Privacy Policy" "Cookie Policy"; social "Instagram" "TikTok" "YouTube" "Pinterest".
- Measured CSS (terminal): colours #fff, #000, top bar #24170f, #ececec, #665d57; body and heading fonts were a geometric sans and an extended grotesque (generic sans-serif in build); easing mostly ease / linear, cubic-bezier(.104,.204,.492,1); breakpoints 768px and 1068px.
