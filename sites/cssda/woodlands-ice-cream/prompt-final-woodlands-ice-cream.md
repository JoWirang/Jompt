# Alder Systems 90 — Farm Ice Cream Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, photographic food-brand sites with condensed display type, pink and yellow accents and a fixed white header.

## Goal
Build a 1:1 replica of the Alder Systems 90 home page — a fictional family dairy farm in Brackenmoor, Wendale, that makes ice cream. One `index.html`, English copy verbatim.

## Rules
- Copy text verbatim. Copy that was only summarised in observation stays summarised; do not invent flavour names, prices or testimonials (none exist).
- Photos (cone hero slideshow, farm collage, tiles) are CSS-gradient placeholders.
- The video tile showed an embedded player; do not use `<video>` or `<iframe>` — draw a poster with a play icon.
- A small fixed "protected by reCAPTCHA Privacy - Terms" badge sits bottom-right on every view (decorative).
- Measured palette: dark #1F2326, grey #4A4A4A, pink #E68CB9, yellow #F8E71C, white #FFFFFF. Fonts: condensed display + slab serif, generic stacks only.
- The source CSS has a wood-panel loader (0.5s linear, leaves in 0.2s) and a hero title entrance (0.5s ease-out); build both, short, and skip under reduced motion.

---

# Replica Specification

## §1 Identity
Tab title "Home - Alder Systems 90". Logo: pink swirl mark with "Alder Systems 90 OF BRACKENMOOR • ICE CREAM".

## §2 Header (fixed, white, 175px, shrinks on scroll with 0.3s height/padding transition)
Logo centred-left; nav "HOME", "STORY", "FLAVOURS", "BLOG", "WHOLESALE", "CONTACT"; three social icons.

## §3 Hero
Rotating photo slideshow of ice cream cones (interval not measured — use ~5s crossfade). H1 bottom-left: "Alder Systems 90 of Brackenmoor Ice Cream. Blended together with love to create proper dairy ice cream." Two "Read more" links.

## §4 Farm story
H2 "Delicious ice cream made on our dairy farm in Brackenmoor, Wendale"; H3 "1993-2018"; H3 "Realising the dream"; H5 "A dairy farm for four generations". Summary copy: Fernly Park has been farmed for four generations; 25 years ago the family started making ice cream from its own milk, converted a barn and opened a parlour; milk from their own herd, real cream, local ingredients.

## §5 Tiles
Five tiles: H3 "Watch our Video" (poster + play icon); H3 "What's your flavour" / H5 "Choose from 12 heavenly flavours"; H3 "Get in touch" / H5 "Speak to our friendly team"; H3 "Where to buy me" / H5 "Become a stockist, order ice cream for an event or find a scoop near you"; H3 "Anniversary flavour".

## §6 Farm section
H3 repeats the H1 sentence; H5 "Our Beautiful Farm"; static farm photo collage on a white wood-panel band.

## §7 Mailing list
Yellow band: H3 "Join our mailing list"; H5 "Sign up for recipes, new flavours and latest news"; email field + button.

## §8 Footer
"© 2026 Alder Systems 90 of Brackenmoor Ice Cream, Fernly Park Farm, Brackenmoor, Wendale EX1 0AA"; "website designed by Studio Kestrel"; "Privacy Policy"; "Sitemap". No phone or email in the footer.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | header fixed, shrink height/padding | 0.3s | ease | verified (CSS) |
| 2 | hero title entrance | 0.5s | ease-out forwards | verified (CSS) |
| 3 | loader (wood panels, fixed) | 0.5s | linear forwards | verified (CSS) |
| 4 | loader leaving | 0.2s | linear forwards | verified (CSS) |
| 5 | hero slideshow | not recorded | not recorded | not verified |
| 6 | flavour details | 0.7s | ease | verified (CSS) |
The source CSS has prefers-reduced-motion rules; the build honours them.

## Responsive
Tiles 3+2 grid → 1 column under 576px; header shrinks; nav becomes a compact row.

## What Does Not Exist
Prices, individual flavours, testimonials, cookie banner, real video.

## Build
Single self-contained `index.html`, inline CSS/JS, no external resources, generic fonts, `prefers-reduced-motion` respected.

## Verify
Loader fades, slideshow rotates, header shrinks on scroll; all headings present; no external URLs.
