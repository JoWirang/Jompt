---
title: Marlowe Meadow — Leakproof and Everyday Underwear
sourceUrl: https://periodaisle.com/
siteType: E-commerce & Retail
author: tole
tags: underwear, leakproof, e-commerce, product-grid, organic-cotton
---

# Marlowe Meadow — Leakproof and Everyday Underwear

## Role

You are a front-end developer building a one-page commerce homepage for Marlowe Meadow, a fictional underwear label selling two families side by side: leakproof styles for periods and light bladder leaks, in three absorbency tiers, and everyday anti-odour styles with a prebiotic lining that are explicitly not leakproof. The page is a working storefront front door, not a brand essay. In live order it contains: a slim sale announcement bar; a sticky header with a centred wordmark, category navigation with drop-down panels, and search, account, and cart controls; a sale hero with two shopping calls to action; two large category panels, one per family, each with style shortcuts; a short trust strip; a "Shop New Arrivals" product grid of nine cards; a "Compare Our Leakproof Systems" section with three tier summaries above a second product grid of nine cards; a reviews band with five short quotes repeated as a looping row; a body-mapped fit section with style tabs; a heavy-and-overnight feature block followed by a four-column technology comparison; an organic-cotton banner; a three-card reassurance section; a newsletter signup; and a two-column footer. Hidden states — an empty cart drawer, an account popover, and a search overlay with trending terms — complete the page.

The distinction between the two families must stay unmistakable at every step. Leakproof cards say so; everyday cards say "Non-Leakproof" in plain words. Never blur the two, never imply the everyday lining absorbs anything, and never drop the disclaimer to save space. Prices, discounts, and per-pair maths are part of the design: sale price first, regular price struck through, a discount badge on the image, and a per-pair line on multi-packs.

Add nothing beyond this specification: no checkout flow, no product detail page, no quiz page, no blog index, no size-chart page, and no second route. Every link points to an in-page anchor or a .example address and goes nowhere. The cart stays empty, the account popover stays signed out, and the newsletter form is inert.

## Goal

One self-contained page on a warm cream ground with near-black plum-tinted ink, deep teal primary buttons, pale blue-grey hairlines and accents, and white product imagery areas. Display headings use a light, condensed serif character — tall, narrow, elegant — while everything else uses a clean geometric-humanist sans in regular and bold. The mood is calm, domestic, and matter-of-fact about a bodily topic: soft photography placeholders, generous white space, pill-shaped buttons, small uppercase eyebrow labels, and dense but tidy product cards with colour swatches. Motion is quick and commercial: short fades and slides in the 60–300 ms range, a 500 ms hero entrance, hover image swaps around 250 ms, and a slow looping reviews row (about 43 seconds per loop on desktop, 25 seconds on mobile). Where a duration is not recorded in §8A, do not invent one. All photography is represented by labelled placeholder panels; load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, tier names, prices, and copy written in this prompt. Do not substitute real names, real products, real certifications, or real contact details anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, badges, swatches, and placeholder fills. Garment colour swatches are named in text and rendered from the palette family plus opacity, never from new hex values.
- Type is described by character only. Do not name or load any proprietary font; use a generic light condensed serif stack for display headings and a generic geometric-humanist sans stack for body, navigation, prices, and buttons.
- Motion must follow §8A, whose timings come from rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded and must rest settled — no invented parallax, reveals, or page transitions.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once, stop the reviews loop, and remove transitions.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@marlowe-meadow.example and the newsletter form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: folded leakproof briefs in shale grey on a cream ground".
- No banner, popup, award badge, chat widget, or consent or cookie banner of any kind appears anywhere. The only overlays are the cart drawer, account popover, and search overlay described below, each opened by its labelled control.
- Keep product names, tier names, prices, and discount percentages consistent everywhere they repeat, including the technology comparison and the search overlay's trending terms.
- The everyday family is always labelled non-leakproof, in its panel, on its cards, and in any summary. This wording is content, not decoration.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm cream ground: `#EAE7E0` — page background, panel fills, footer ground.
- Near-black plum ink: `#0B0016` — headings, body text, wordmark, star ratings.
- Deep teal: `#144747` — primary buttons, sale announcement bar, selected states.
- Pale blue-grey: `#B6CED3` — hairline borders, category panel accents, quiet fills.
- Warm charcoal: `#292623` — secondary text, secondary buttons, input text, review ink.
- Pale sage tint: `#E9EEEA` — primary-button hover ground, secondary-button ground, soft section bands.
- White: `#FFFFFF` — product image areas, card grounds, text on teal, drawer and popover grounds.

Use opacity of the ink and charcoal for muted text, hairlines, and shadows rather than new colours. Discount badges are deep teal pills with white text; the sale bar is deep teal with white text.

Type character: display headings in a light condensed serif — narrow letterforms, gentle bracketed serifs, sentence-case, tight leading; navigation, eyebrows, prices, and body in a geometric-humanist sans, regular for copy and bold for prices, badges, and buttons. Measured sizes: main heading fluid from 1.5rem to 3rem with viewport width; secondary headings 1.25rem; card titles 1rem; paragraph text 0.875rem with 1.5 line height; small labels 0.8125rem and 0.75rem. Eyebrow labels are uppercase sans with wide letter spacing. Buttons are pill-shaped (100px radius), inputs and popovers use an 8px radius, chips use a 40px radius, and cards use a soft radius near 0.8rem to 1rem. Breakpoints that matter: 750px separates mobile from desktop layout, 990px widens grids and navigation, and 1400px caps the widest rows.

## §2 Announcement bar and header

A slim deep-teal bar sits above everything: centred white sans text reading "Winter Sale — FREE shipping on orders over $99", with a small "See offer" link. Activating it expands a short panel listing four links — "Shop Flexline Deals", "Shop Top Deals", "Shop Multi-Packs", "Shop All Sale" — and a "Show less" control collapses it. On mobile the same message shows in one line with the offer link beside or beneath it.

Below it, a sticky cream header: left, navigation items "Shop All", "Leakproof", "Anti-Odor Undies" with a small "New" tag, "Multi-Packs", "Bralettes", "Reusable Pads", and "More"; centre, the wordmark "Marlowe Meadow" in the condensed serif; right, search, account, and cart icon buttons, the cart showing a count of 0. On desktop, "Shop All" and "Leakproof" open drop-down panels in three columns — "Shop by Category" (Shop All, Best Sellers, Leakproof, Anti-Odor Undies, Multi-Packs, Reusable Pads, Accessories, Bralettes), "Shop by Style" (Shop All, Boxers, Briefs, Hipsters, Bikinis, Thongs), and "Shop by Absorbency" (Lightline, Flexline, Maxline, Recommendation Quiz) — with small image tiles labelled "Shop Anti-Odor Undies", "Shop Leakproof Undies", and "Shop Multi-Packs" at the panel edge. Panels open on hover or focus and close when pointer or focus leaves. On mobile navigation collapses behind a menu button into a drawer listing the same groups; wordmark stays centred, icon buttons stay visible.

The account button opens a white popover: heading "Account", a "Sign in" button, "Other sign in options" as quiet text, and links "Orders" and "Profile". The cart button opens a right-side drawer: heading "Your cart is empty", the line "Have an account? Log in to check out faster.", and a "Continue shopping" button that closes it. The search button opens a full-width overlay with a search field, a "Cancel" control, and "Trending Searches" chips: Thong, Boxer, Booster, Flexline, Hipster, Bra, Teen, Brief, Maxline Boxer, Maxline, Cotton, Everyday, Period Underwear, Bikini, Pads. None of these navigate anywhere; closing returns focus to the opening control.

## §3 Sale hero

A wide hero band on cream with a large placeholder photograph panel — label: "Placeholder: three models in soft neutral underwear against a warm cream studio backdrop" — and text: eyebrow "Winter Sale", serif heading "Shop sitewide markdowns", supporting line "Start the new year with better undies", and two pill buttons, primary deep teal "Shop Leakproof" and secondary pale sage "Shop Anti-Odor Undies". On desktop text sits left over the image's quiet area; on mobile image stacks above text and buttons stretch to comfortable tap width. Hero content enters with the measured fade-and-rise in §8A; the image does not zoom, pan, or parallax.

## §4 Two category panels

Two large panels side by side on desktop, stacked on mobile, each with a placeholder image, serif title, one-line promise, feature lines, and style shortcuts with small "Shop" links.

Left, leakproof: title "Leakproof", promise "For your period or light bladder leaks", features "Three absorbencies" and "Leakproof lining", summary "For periods and light bladder leaks. Three absorbency levels." Shortcuts in order: Boxers, Hipsters, Thongs, Briefs, each with a small placeholder tile and "Shop" link.

Right, everyday: title "Anti-Odor", promise "For every day", features "MeadowBiome™ lining with prebiotics" and "Not leakproof", summary "Everyday underwear with prebiotic lining. Not leakproof." Shortcuts: Bikinis, Thongs, Briefs, each with a tile and "Shop" link.

Panels use pale blue-grey hairline borders and cream-to-white grounds. The "Not leakproof" line is the same size and weight as other feature lines — never smaller, never greyed into invisibility.

## §5 Trust strip

A centred row, wrapping on mobile, of four items: "8,400+ 5-Star Reviews" with five ink stars, "Independently certified fabrics", "No added fluorinated treatments*", and "Certified responsible business". The asterisk is explained in §11. The strip sits on cream with pale blue-grey hairlines above and below.

## §6 Shop New Arrivals grid

Serif title "Shop New Arrivals", then a grid: three columns on desktop, two tight columns on mobile. Nine cards in order, each with a white image area and labelled placeholder, discount badge pill, colour swatch dots named for assistive text (black, shale, navy, denim, espresso, golden hour, taupe, fawn, eucalyptus), product name, family label, bold sale price with small "USD", struck-through regular price, per-pair line on packs, "Add" and "Choose" buttons, and a quiet "More" link:

1. 8-Pack Softform Bikini — Anti-Odor, Non-Leakproof — 50% off — $112.00, was $224.00, $14.00 per pair.
2. 8-Pack Softform Thong — Anti-Odor, Non-Leakproof — 50% off — $112.00, was $224.00, $14.00 per pair.
3. 8-Pack Softform Brief — Anti-Odor, Non-Leakproof — 50% off — $112.00, was $224.00, $14.00 per pair.
4. 9-Pack Maxline — Leakproof — 54% off — $218.00, was $474.00, $24.22 per pair.
5. 9-Pack Lightline — Leakproof — 51% off — $168.00, was $342.00, $18.67 per pair.
6. 9-Pack Boxer — Leakproof — 52% off — $218.00, was $456.00, $24.22 per pair.
7. Softform Bikini — Anti-Odor, Non-Leakproof — 20% off — $22.40, was $28.00.
8. Softform Thong — Anti-Odor, Non-Leakproof — 20% off — $22.40, was $28.00.
9. Softform Brief — Anti-Odor, Non-Leakproof — 20% off — $22.40, was $28.00.

Hovering a card on a hover-capable device cross-fades the placeholder to a second labelled view (flat lay to on-model); on touch devices buttons are always visible. "Add" and "Choose" do not change the cart count; they may show a brief pressed state only. Placeholder labels name garment and colour, for example "Placeholder: Softform Bikini in black, front view on white".

## §7 Compare Our Leakproof Systems

Serif title "Compare Our Leakproof Systems", then three tier summaries in a row: "Lightline — Moderate coverage", "Flexline — Adjustable coverage", "Maxline — Heavy coverage", each with a droplet indicator (light, adjustable, heavy). Below, a second nine-card grid in the same card format as §6:

1. Lightline Thong — Leakproof — 40% off — $20.40, was $34.00.
2. Maxline Boxer — Leakproof — Up to 30% off — $44.00, was $55.00.
3. Flexline Boxer — Leakproof — Up to 60% off — $32.50, was $55.00.
4. Lightline Boxer — Leakproof — Up to 40% off — $33.60, was $42.00.
5. Maxline Hipster — Leakproof — Up to 69% off — $28.80, was $48.00.
6. Flexline Hipster — Leakproof — 60% off — $19.20, was $48.00.
7. Lightline Hipster — Leakproof — Up to 61% off — $22.80, was $38.00.
8. Flexline Brief — Leakproof — 62% off — $19.25, was $50.00.
9. Lightline Brief — Leakproof — Up to 40% off — $22.80, was $38.00.

"Up to" wording is part of the badge where shown; do not normalise it away.

## §8 Reviews band

A pale sage band: heading "8,400+ 5 Star Reviews", supporting line "At the forefront of leakproof design since 1998.", and a horizontally looping row of five quote cards, duplicated once for a seamless loop, each with five stars, a quote, and a name:

- "Soft, breathable and no leaks!" — Robin T.
- "Perfect amount of protection" — Natalie F.
- "Great for overnight" — Zoe L.
- "High quality, super absorbent, and barely noticeable" — Riley
- "My last pairs lasted 7 years!" — Gill D.

The row drifts slowly per §8A, pauses on hover or focus within, and under reduced motion becomes a static wrapped row. Quote cards are white with soft radius and ink text.

## §8A Motion Table

Timings in priority order: rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded and must rest settled. No consent, popup, or third-party widget motion is replicated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero text blocks | Fade in while rising 16px | 500 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Hero buttons | Same fade-and-rise, delayed | 500 ms after 100 ms delay | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Category/resource cards | Fade in | 150 ms | linear at effect level |
| Hover / focus | Navigation drop-down panel | Clip-path reveal of the submenu | 360 ms | ease-in-out |
| Hover / focus | Navigation drop-down inner content | Opacity fade | 270 ms | ease-in-out |
| Hover | Mega-menu links, header actions | Colour, underline, and opacity fades | 125 ms | ease-in-out |
| Hover | Product card image | Cross-fade to second view; shadow deepens | 250 ms | ease-out |
| Hover | Reassurance cards and calls to action | Border and text colour shift | 200 ms | ease |
| Hover | Primary button | Ground shifts teal to pale sage, text to charcoal | 240 ms | ease-in-out |
| Press | Buttons and chips | Slight scale-down settle | 100 ms | cubic-bezier(0.5, 0, 0.75, 0) |
| Open / close | Account popover panel | Translate and opacity settle | 300 ms | ease-in-out |
| Open / close | Cart drawer dialog and backdrop | Move-and-fade with backdrop filter fade | 125 ms | ease-in-out |
| Open / close | Reassurance detail drawer and overlay | Panel transform slide; overlay opacity fade | 350 ms / 300 ms | ease-in-out |
| Continuous | Reviews row, desktop | Linear horizontal loop, duplicated set | 43301 ms per loop, infinite | linear |
| Continuous | Reviews row, mobile | Linear horizontal loop, duplicated set | 25000 ms per loop, infinite | linear |
| Tab change | Fit-section style tabs | Content change | not recorded | not recorded |
| Focus | Inputs and search field | Border and label shift | 200 ms | ease |

Measured values behind the table: standard interface speed 240 ms ease-in-out, with 125 ms, 150 ms, 200 ms, and 62.5 ms variants for smaller or slower state changes; hover transitions 250 ms ease-out; bounce-settle easing cubic-bezier(0.34, 1.56, 0.64, 1) reserved for small popover and search entrances; fade-out easing cubic-bezier(0.4, 0, 0.2, 1). Scroll-triggered reveals beyond the hero are not recorded; sections below the fold rest settled. The reviews loop durations above are rendered values and differ by viewport because the duplicated row width differs; keep the loop linear, seamless, and stopped under reduced motion.

## §9 Body-mapped fit section

Serif title "Body-mapped designs", supporting line "Explore different rises and coverage", and a tab row: Shop All, Boxers, Hipsters, Thongs, Briefs, Bikinis. Active tab is a deep teal pill with white text; inactive tabs are cream pills with charcoal text and pale blue-grey borders. Below, a wide placeholder panel — label: "Placeholder: line diagram of rises and coverage across five silhouettes" — with a one-sentence caption per tab, for example Boxers: "Longer leg, full seat coverage, front-to-back gusset." Switching tabs cross-fades the caption and swaps the placeholder label; "Shop All" shows the combined diagram. Tabs are real buttons with a clear selected state.

## §10 Heavy and overnight, technology comparison

Feature block: serif title "Heavy + Overnight Protection", copy "Designed with longer and wider front-to-back gusset coverage for leakproof coverage you can count on.", placeholder labelled "Placeholder: Maxline Boxer in navy, side view showing extended gusset", and uppercase text links "SHOP BOXERS" and "OUR TECH".

Below, a four-column comparison, each column with title, "Best for", "Features", "Available styles", and a "Shop now" link:

- MAXLINE — Best for: "Heavy flow and overnight, for a leak-free sleep." Features: "Dual-layered gusset for extra absorbency. Boxers with front, back, and down-the-leg coverage." Available styles: Boxer and Hipster.
- FLEXLINE — Best for: "Change your absorbency, not your underwear, with our easy-swap booster." Features: "Removable booster lets you customise absorbency to fit your needs in the moment." Available styles: Boxer, Hipster, Brief.
- LIGHTLINE — Best for: "Soft, lightweight protection for moderate flow." Features: "Ultra-thin absorbent gusset that feels just like regular underwear." Available styles: Boxer, Hipster, Brief, Thong.
- PADS — Best for: "Comfortable, affordable protection you can rely on." Features: "Soft cotton gusset with quick-absorbing layers and edge-to-edge leak protection." Available styles: Mini, Maxi and Super Pad, Liner, Extended Liner.

On mobile the columns stack into four cards in the same order, labels attached to values.

## §11 Organic cotton and reassurance

Wide banner: serif title "Technical Organic Cotton", copy "Leakproof underwear built with a moisture-wicking organic cotton gusset engineered to keep you dry.", uppercase "SHOP NOW" link, placeholder labelled "Placeholder: macro view of organic cotton gusset fabric in natural cream".

Then serif title "Made with you in mind" and three cards:

- "Independently certified" — "Our fabrics are certified free from harmful substances, gentler on skin, safer for long-term wear, and ultimately reducing irritation."
- "Stitched, not glued" — "Stitched seams hold up through 100+ washes. Bonded construction stretches out and breaks down over time."
- "No added fluorinated treatments*" — "No fluorinated or unnecessary chemical treatments in our leakproof layers, designed to be safe against your skin." with a "PROVE IT." link and "Open in new tab" affordance pointing to a .example address.

The asterisk from §5 resolves here; keep wording consistent between the two places.

## §12 Newsletter and footer

Signup band on pale sage: heading "Sign up to stay in the know", email input labelled "Email", deep teal pill submit button. Submitting shows only a brief pressed state; no success message is recorded, so show none. The form posts to a .example address.

Footer on cream with hairline top border: wordmark and contact line hello@marlowe-meadow.example; two link columns — column one: Our Tech, Our Impact, Size Guide, Compare Products, Matchmaker Quiz, Find a Retailer, Wholesale, Treatment Testing; column two: FAQ, Shipping, Returns, Become an Ambassador, Our Story, Blog, Accessibility. Below, a policies row — Terms and Policies, Return Policy, Privacy Policy, Terms of Service, Shipping Policy, Contact Information — the line "© 2026 Marlowe Meadow", and social links labelled Facebook, Instagram, YouTube, and TikTok pointing to .example addresses. On mobile columns stack, policies wrap, copyright sits last.

## Responsive

At 750px and above: full navigation with drop-down panels, two category panels side by side, three-column product grids, four-column technology comparison, footer columns in a row. Below 750px: menu-button drawer navigation, stacked category panels, two tight product columns, stacked technology cards, wrapped trust strip, stacked footer. At 990px and above grids gain breathing room; at 1400px widest rows cap and centre. Main heading scales fluidly between 1.5rem and 3rem. Touch targets stay at least 44px tall. Nothing scrolls horizontally except the clipped reviews loop. Announcement bar, header, and hero compose cleanly at both 1440×900 and 390×844 without overlap or clipped buttons.

## What does not exist

No checkout, payment form, or order confirmation. No product detail page, size selector page, or quiz flow — the quiz is a link label only. No blog or lookbook section. No live chat, help widget, or floating badge. No consent or cookie banner, and no popup on load, scroll, exit, or timer. No video, audio, or autoplaying media. No dark mode toggle. No currency or language selector. No account dashboard; the account popover is signed-out only. No real photography, logos, certifications, or brand names — every image is a labelled placeholder and every name is fictional. No scroll-jacking, parallax, or pinned sequences.

## Build

Build one self-contained page with semantic landmarks: announcement region, header with navigation, main with one section per numbered part above in order, and footer. Use buttons for tabs, drawer, popover, search, and offer expansion, with expanded and selected states exposed, visible focus rings in deep teal, and Escape closing any overlay and returning focus. Product data for both grids comes from one shared list so names and prices cannot drift. Placeholder panels are styled blocks with centred labels, palette-only, portrait aspect for cards and landscape for hero and banners. Keep all styling and behaviour inline; load no external fonts, images, scripts, or stylesheets. Honour reduced-motion preferences across every animation in §8A, including stopping the reviews loop.

## Verify

Check at 1440×900 and 390×844: announcement bar and sticky header compose without overlap; drop-down panels, cart drawer, account popover, and search overlay open, close, and return focus; hero shows both calls to action; both category panels keep the non-leakproof wording at full size; both grids show nine cards each in the specified order with correct badges, prices, struck-through regular prices, and per-pair lines; tier summaries read Lightline, Flexline, Maxline; reviews band shows five quotes looping seamlessly and pauses on hover; fit tabs switch captions; technology comparison keeps labels attached on mobile; newsletter and footer complete the page. Confirm only the seven palette hex values appear, no proprietary font is named or loaded, every link is an anchor or .example address, no banner or popup appears, and with reduced motion enabled everything rests settled with no loop running.
