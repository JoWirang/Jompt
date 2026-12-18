# Fairway North — Golf Apparel Store (1:1 Replica Prompt)

## Role
Rebuild the inspected independent golf-apparel storefront as a self-contained English replica, with a homepage, four matching branded 404 pages and one generic contact 404.

## Goal
Preserve the editorial golf-club look, hero, short brand story, featured products and Rand prices, collection/story/community tiles, local identity, giving-back statement, partner cards, first-load newsletter panel, and observed page errors.

## Rules
- Use this prompt and `spesifikasi-odd-ritual.md`; do not browse or copy any live source assets.
- Fictional brand `Fairway North`; fictional location `Cape Meridian`, South Africa. No original name, source domain, partner brand, maker name, staff/member identity, real email, telephone, or social URL. Use `hello@fairwaynorth.example` only as printed text; do not make a `mailto:` link.
- Keep prices and product order, preserving Rand (R), sale prices and SOLD OUT states. Do not invent product descriptions or quantities.
- No copied photos. The hero is a labelled CSS/photo placeholder, not an image element; the product collection uses large labelled product panels rather than drawn product illustrations. Partner logos become text-only cards.
- No H1 on homepage, no cookie dialog, no video or iframe. Do not add preloader, interaction or animation beyond the observed dismissible first-load newsletter panel, FAQ toggle if included, and local 404 navigation.
- Homepage: `index.html`. Four matching branded 404 routes: `/pricing.html`, `/about.html`, `/blog.html`, `/careers.html`. Generic unbranded `/contact.html` error. Keep all files self-contained; inline CSS/JS only, no external assets or requests.

---

# Replica Specification

## §1 Identity and direction
Fictional Cape Meridian golf apparel label `Fairway North`. White field, restrained black text, editorial contrast, wide photographic placeholder, simple product typography, Rand pricing. Generic serif display and sans body; no external fonts. Responsive breakpoints around 991, 767 and 479px. The reference's motion was not clearly observed; do not simulate transitions, scroll reveals or slideshow.

## §2 Header and hero
Header logo `Fairway North.` at upper left; `SHOP NOW` and `CART` upper right. Main hero visual placeholder describes two golfers with a golf bag and a folded newspaper; caption text is an accessible label only, not rendered under the panel. Bottom-left actions `SHOP NOW` and `EXPLORE OUR FIRST COLLECTION`. Indicators `01`, `02`, `03` and `Scroll`; they are static because slideshow movement was not verified. No H1 on homepage.

## §3 Intro and products
Intro heading `Born from a love of the game, rooted in a vision of authenticity and creativity.` Explain a shared love of golf, authenticity, creative self-expression through clothing, good times on and off course, and cultural overlaps.

`( FEATURED PRODUCTS )`, one non-interactive horizontal collection/grid and `VIEW ALL PRODUCTS`. Render each product once (the report duplicated the carousel inventory); use text-labelled visual panels, no product-image imitation. Exact names, listed sale/original prices, and availability:
- THE CADDIE JACKET [NAVY] — R 1,900.00 / R 3,200.00
- FAIRWAY NORTH TRADITIONS CREWNECK [BURGUNDY] — R 1,400.00 / R 2,100.00
- 1990S HERITAGE POLO — R 950.00 / R 1,650.00 — SOLD OUT
- PLEATED DAILY TROUSER [KHAKI] — R 990.00 / R 1,300.00 — SOLD OUT
- PLEATED DAILY TROUSER [BLACK] — R 990.00 / R 1,300.00 — SOLD OUT
- REFLECTIONS T-SHIRT [BLACK} — R 750.00 / R 1,000.00
- MINIMAL WORDMARK T-SHIRT [DUCK GREY] — R 700.00 / R 900.00
- MINIMAL WORDMARK T-SHIRT [WHITE] — R 700.00 / R 900.00
- FAIRWAY NORTH T-SHIRT [WHITE/BLUE] — R 1,000.00
- NORTH LOOP X FAIRWAY NORTH T-SHIRT [NAVY] — R 750.00 / R 1,000.00 — SOLD OUT
- HERITAGE ROPE CAP [KHAKI] — R 550.00 / R 750.00
- SCRIPT DAD CAP [CHARCOAL] — R 490.00
- SCRIPT DAD CAP [BROWN] — R 490.00
- SCRIPT DAD CAP [RUST] — R 490.00
- VERSA NYLON CRUSH CAP [BLACK] — R 450.00
- VERSA NYLON CRUSH CAP [GREY] — R 450.00
- FAIRWAY NORTH CREW SOCKS [WHITE] — R 100.00 / R 200.00 — SOLD OUT
- 2X FAIRWAY NORTH CREW SOCKS [WHITE] — R 200.00 / R 349.00
- Other script/rope caps — R 750.00

Note panel: product inventory appeared twice in the report; each item appears once here. Reported range R 100.00–R 1,900.00; original prices reach R 3,200.00.

## §4 Collection, story, community and local identity
Three editorial tiles, no made-up external link targets:
- `OUR PRODUCTS`, `COLLECTION 01 & 02`, `SHOP NOW`
- `OUR STORY`, `ABOUT US`, `READ MORE`
- `OUR COMMUNITY`, `SOCIAL`, `INSTAGRAM` (service name only)

Local brand line: `FAIRWAY NORTH ©2025`, `DESIGNED AND MADE LOCALLY`; `CAPE MERIDIAN`, `SOUTH AFRICA`. `GIVING BACK`, `FN_26`, `01`; concise neutral statement about supporting community causes without fabricated impact totals.

## §5 Community and newsletter
`OUR GREATER COMMUNITY`; four fictional text-only partners with `VISIT WEBSITE` displayed inertly:
- `FAIRWAYS TO AFRICA` — bespoke golf travel, renamed `SOUTHERN FAIRWAYS`.
- `STARTWELL FOUNDATION` — fighting malnutrition, renamed `GOOD START PROJECT`.
- `242` — slowing down, coffee and connections, renamed `STILLROOM 24`.
- `RUNNING LATE CLUB` — community for everyday athletes at all paces, renamed `OPEN PACE CLUB`.

`MORE THAN JUST` follows the partner section. On first load only, show a centred modal over the page: `BECOME PART OF THE FAIRWAY NORTH COMMUNITY.`; `Be the first to hear about drops, events, and exclusive offers. No spam, just good stuff.`; labelled `NAME SURNAME` and `EMAIL` fields; `SUBMIT` and `X`. X closes it; submit is inert (do not collect personal data). Persist dismissal for this browser session so it does not reappear after reload. Accessible dialog label, close control and visible field labels. No success confirmation.

## §6 Footer
Fictional footer: `FAIRWAY NORTH GOLF CLUB`, `A MODERN EXPRESSION OF HERITAGE`, newsletter labels Name/Email and inert Submit; site index SHOP NOW/HOME/ABOUT US/CONTACT US; social label only; `GET IN TOUCH`, `hello@fairwaynorth.example`; legal PRIVACY POLICY/REFUNDS/SHIPPING/TERMS OF SERVICE; `ALL RIGHTS RESERVED _ FAIRWAY NORTH ©2025`. The footer text was transcribed from page text and not visible in screenshots. Remove the original maker credit and all real contact details.

## §7 Error pages
`pricing.html`, `about.html`, `blog.html`, `careers.html`: identical minimal branded 404, title `Page Not Found – Fairway North`; white background, labelled document/exclamation CSS glyph, H1 `PAGE NOT FOUND`; text `The page you are looking for doesn't exist or has been moved`; `RETURN HOME` to `index.html` and `Shop our first collection` to the local homepage. No header, footer or site nav.

`contact.html`: generic unbranded 404, title `404 Not Found`; no H1, nav, contact details or form. Warning-triangle glyph; H3 `What happened?`, text `Something went wrong.`; H3 `What can I do?`, text `404 Not Found`, `Return to the previous page.` with working browser-back button.

## §8 Motion and exclusions
No verified animation, transitions, image movement, loader or scroll effects. Hero numbers do not move. Newsletter alone is fixed until dismissed and is session-once. No cookie consent UI, video, iframe, external font/image/script, real partner link, or social destination.

## Build and verify
Six self-contained HTML files (homepage plus five errors). Use CSS panels, no `<img>`, `<video>`, `<audio>` or `<iframe>`. Verify there is no homepage H1, correct product order/prices/statuses, only one product set, functional X and local 404 links, generic contact 404, no real names/domain/contacts, and no external requests.
