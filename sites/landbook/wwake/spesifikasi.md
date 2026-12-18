# Replica Specification — Solstice Roasters Two

- URL: https://solsticeroasterstwo.example
- Site type: online fine-jewelry store (e-commerce)
- Tab title: "Solstice Roasters Two | Fine Jewelry Mindfully Made in NYC"
- Language English; currency Saudi riyal ("SR", header "ر.س SA"). Hex values are visual estimates.

## Site map
- `/` homepage (built).
- `/pricing`, `/about`, `/blog`, `/careers` — one shared branded 404 with the full store below the message.
- `/contact` — a different plain, unbranded 404.

## Global design
White content background, pale cream sections (#ecf0eb), black text, purple accent #9681ff. Light sans (weight 300) body, uppercase section headings, small radii, 3–4 column product grids.

## Homepage order
Announcement marquee → sticky header → hero "Holiday Sale" → Shop By Category → The Holiday Sale [362] with tabs → One Of A Kinds [46] → Ceremonial [123] → Designed to Be Collected → four media tiles → FAQs (two groups) → Support → three promises → journal card → image row → footer. Full copy and prices are in the prompt file.

## Measured CSS
Marquee 20s linear infinite; header backdrop blur 5px, background .3s ease; announcement collapse .3s ease; tabs all .2s ease; accordion grid-template-rows .4s cubic-bezier(.4,0,.2,1).

## Not observed
Contents of the Earrings / Necklaces / Bracelets tabs; FAQ answers #2–#9; the country & currency dialog and the cart drawer.
