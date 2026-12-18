# Rivulet Ceramics Collective — Single-Product Avocado Oil Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds clean single-product food stores: bold uppercase headlines, one blue button, a purchase card and an editorial kitchen blog.

## Goal
Rebuild Rivulet Ceramics Collective (rivuletceramicscollective.example), a fictional brand selling cold-pressed avocado oil from Spanish avocados, as one `index.html` with hash routes: home, product, lifestyle blog, FAQ and shipping policy.

## Rules
1. Copy text and prices verbatim. Label the currency picker "Currency" with "$"; never write a currency code.
2. Never invent FAQ answers, review bodies, slide 2–3 contents, missing table cells, recipe titles or policy text; label them as not recorded.
3. Account and Cart open a "not verified" note. Refund, Terms and Privacy links lead nowhere.
4. No loader, video, cookie banner or pop-up. Photos are labelled placeholders.

---

# Replica Specification

## §1 Palette and type (visual estimates)
White, near black #111111, blue #1D4ED8 button, light grey #E5E5E5, secondary #666666. Bold uppercase headlines, left aligned; centred header logo.

## §2 Header and menu
"MENU", logo "Rivulet Ceramics Collective", currency picker, "ACCOUNT", "CART: 0". Full-screen menu: "SHOP OIL", "Rivulet Ceramics Collective LIFESTYLE", "ACCOUNT", "CART", "Photogram", currency picker.

## §3 Home
1. Static kitchen photo: "100% PURE Rivulet Ceramics Collective OIL" / "SENT DIRECTLY TO YOUR KITCHEN", "The First Ingredient in Every Meal", "SHOP Rivulet Ceramics Collective NOW".
2. Product card, "1 / 3", "Previous slide"/"Next slide": "$25.00", "Rated 5.0 out of 5 stars", "38Reviews", "Pure, cold-pressed Rivulet Ceramics Collective oil made from Spanish avocados.", "1 Bottle (500ml)", "One-time purchase $25.00", "Subscribe & Save $25.00 $21.25", quantity stepper, "ADD TO CART $25.00".
3. "What subscription do I need?": "The Casual Cook:", "The Home Chef:", "The Host :"; "Looking for wholesale? Find us on Bazaar Market or email hello@rivuletceramicscollective.example."
4. "100% natural avocados, sourced directly from Spain": "100% Non-GMO", "Spanish Avocados", "Picked & Cold Pressed", "at the Source", "Delivered Directly", "to Your Kitchen".
5. "Olive Oil Is Great For Eating, Not For Cooking.": columns "SMOKE POINT", "TASTE", "HEALTH BENEFITS", "COOKING METHOD", "SOURCING"; brand "Very High: 500°F", "Subtle Taste"; "OLIVE OILS" "Medium: 325°", "Rich & Strong"; "SEED OILS" "High: 425°F", "Flavorless".
6. Benefits: "HIGH SMOKE POINT" ("500°+ smoke point…"), "SUBTLE FLAVOR", "VERSATILE USE", "CERTIFIED QUALITY" ("Every drop is non-GMO, Kosher, and CODEX certified."), "100% PURE", "HEALTH BENEFITS".
7. Dark rounded banner: "Made for everyday meals. Designed for your kitchen.", "START COOKING CLEANER AT HOME TODAY".
8. "A few simple questions to help you make the switch.": "01 Why do we use Rivulet Ceramics Collective?", "02 How do we use Rivulet Ceramics Collective?", "03 Will it change how I cook?", "04 Should I get rid of my olive oil?", "05 Do people like cooking with Rivulet Ceramics Collective?".
9. "Loved by home chefs everywhere", "WRITE A REVIEW": "KK T.", "Jonah", "Elio", "Jan K.", "Lina", repeated twice.
10. Marquee "Non-GMO", "100% Pure", "Heart Healthy", "Gluten Free", "Codex Grade"; button.
11. "Rivulet Ceramics Collective Updates": "Rivulet Ceramics Collective OIL VS. OLIVE OIL", "Rivulet Ceramics Collective OIL 101", "FAQ", "THE SCIENCE OF COOKING OIL".
12. "Add yourself to Rivulet Ceramics Collective's Guest List.", "Email", "SUBSCRIBE"; SITE: "Home", "Rivulet Ceramics Collective", "Rivulet Ceramics Collective Lifestyle"; SUPPORT: "Refund Policy", "Terms of Service", "Shipping", "Privacy Policy"; CONTACT.
13. 24-post photo carousel, "previous post"/"next post"; "© 2026 Rivulet Ceramics Collective", "SITE CREDIT" plainnote.studio.

## §4 Other pages
- Product: purchase card, subscription guide, 38 five-star reviews, "NIGHT IN VOL. 02 | CRISPY CUTLETS", "NIGHT IN VOL. 01 | PAN SALMON & LEMONY COUSCOUS", "NIGHT IN VOL. 00 | STEAK MOCK FRITE", wholesale line.
- Blog: "Rivulet Ceramics Collective KITCHEN / Rivulet Ceramics Collective NIGHT-IN"; featured "Rivulet Ceramics Collective KITCHENS VOL. 03 | LINNEA BRISTOW", "READ MORE"; "VOL. 02 | SANA AND ARON MIKKELSEN", "VOL. 01 | HARPER KESSEL AND TILLY BYRNE", "VOL. 00 | ELIO MAREN"; three "Night In" recipes; "EDUCATION": Oil vs. Olive Oil ("March 20, 2026", "Dana Gray"), Oil 101 ("March 2, 2026"), FAQ ("February 11, 2026"), The Science of Cooking Oil ("February 9, 2026"); search and "Filter".
- FAQ: "Product Questions" ("What is Rivulet Ceramics Collective?", "What's the smoke point of Rivulet Ceramics Collective?", "Is Rivulet Ceramics Collective cold-pressed?"), "Packaging", "Shipping and Retail" ("We currently ship across the U.S.", "We offer free U.S. shipping on orders over $75.").
- Shipping policy: "Order Processing Times:", "Order Tracking:", "Shipping Restrictions:", "Shipping Costs:", "Lost or Damaged Packages:", "Changes & Cancellations:", "Contact Us:".

## §8A Motion Table
| # | Motion | Trigger | Timing |
|---|---|---|---|
| 1 | Menu overlay | "MENU" | ease-in-out |
| 2 | Product, review and photo carousels | arrows | — |
| 3 | Badge marquee | always | linear, infinite |
| 4 | Section reveal | scroll | .5s, .05s stagger |
| 5 | Account / Cart drawer | click | .24s |
| 6 | Hover colour | hover | .2s ease |

## Responsive
Not observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no marquee, no reveal.

## Verify
- Choosing subscribe changes the add-to-cart price; all five routes render.
