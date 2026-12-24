---
title: Roaring Ember — Bold Simmer Sauce for Real Life
sourceUrl: https://www.eathungrytiger.com/
siteType: Product Landing
author: tole
tags: food, sauce, product, bold-typography, recipes
---

# Roaring Ember — Bold Simmer Sauce for Real Life

## Role

You are a front-end builder recreating a single, long, scroll-driven product landing page for a fictional jarred simmer sauce. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for smooth scrolling, scroll-linked text reveals, a cart drawer, a product-detail overlay, recipe expanders, and a newsletter form state. No framework is required; if you use one, the rendered result must match this specification exactly.

## Goal

The page sells one hero product — a fire-roasted tomato and warm-spice simmer sauce in a glass jar — through oversized typography, saturated brown and amber colour fields, playful ingredient iconography, a "what is inside" story, a tradition section, a jar-benefits section, three expandable recipes, a discount newsletter block, and a dark footer. A visitor should be able to open a cart drawer from the fixed header, open a product overlay with ingredients and nutrition facts, expand any recipe to read its breakdown, and submit an email address for a fictional first-order discount. Everything is fictional: brand, product names, copy, prices, people, places, and contact details in this specification are invented and must be used as written.

## Rules

- Homepage only. Do not build separate shop, about, recipe-index, game, or contact pages; header and footer links that name those destinations are inert placeholders pointing at `#` or at in-page anchors.
- Use only the fictional copy supplied here. Do not substitute real brand names, real product names, real addresses, or real email addresses. The only email address on the page is `hello@roaring-ember.example`.
- Media are labelled placeholder boxes, never external images. Each placeholder is a bordered, softly filled box with a centred caption describing the intended artwork, for example `[Placeholder: hero jar photograph]`. Keep the aspect ratios stated per section.
- Colour is restricted to the measured palette in §1. Do not introduce additional hues; tints may be made only by applying transparency to a palette colour.
- Type is described by character, not by proprietary name. Use a locally available expressive display face for headlines and a clean grotesque sans for labels and body copy.
- Motion timings come only from the measured values in §8A. Where §8A says "not recorded", implement the state change without inventing a duration claim in code comments or visible copy; a plain, immediate state change is acceptable there.
- Never add a cookie banner, consent dialog, marketing popup, age gate, or newsletter modal. The newsletter is an inline section near the footer only.
- Keep the page fully usable with keyboard focus visible, honour `prefers-reduced-motion` by disabling the rotating badge, smooth scrolling, and scrubbed text, and keep all interactive targets at least 40px tall.
- Prices are fictional: one jar is $9.50 USD. The cart starts empty at $0.00 USD.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Ember brown `#823513` — the hero field and the page's base background colour.
- Marigold amber `#faae33` — primary text colour on brown, large amber section fields, buttons on dark ground.
- Dark cocoa `#402011` — primary text colour on amber, borders, icon discs, input outlines, at reduced opacity for hairlines and placeholders.
- Near-black brown `#281006` — footer, full-screen menu, and the darkest full-bleed panels.
- Magenta-rose `#d1255c` — small pill tags only, with amber or pale text on top.
- Saffron dot `#f7ac32` — the repeating dotted rule between blocks and warm accent details.
- Selection pink `#e0005c` — text-selection background only, inheriting the selected text colour.

White and near-white appear only inside placeholder boxes, form error/success panels, and small icon glyphs; describe them in words and do not add further hex values.

Type character:

- Display face: an expressive, high-contrast display face with a hand-cut, poster-like feel, used almost exclusively in uppercase with tight letter-spacing (about -0.02em) and very tight line-height (about 0.8). Headlines are enormous relative to the viewport: the base font size scales with viewport width (about 1vw on desktop) and display lines run from roughly 5em for small section titles up to about 14.8em for the largest hero word. Words stack on separate lines and may bleed to the edges of their colour field.
- Text face: a clean grotesque sans for navigation labels, buttons, body copy, recipe text, and form fields. Labels are uppercase, small (roughly 0.7–0.9em), medium weight, with slight positive letter-spacing. Body copy is sentence case, medium weight, line-height around 1.1–1.3, never justified.
- Numerals in the tradition section use large Devanagari-style glyphs (१, २, ३) as decorative markers; keep them as text, not images.
- A subtle grain texture overlays large colour fields: a fine radial dot pattern at very low opacity, pointer-events disabled, sitting above the background but below interactive elements. Headline text may carry a faint textured fill at low opacity over its solid colour.

## §2 Fixed header and menu

A fixed header spans the full viewport width at the top, above all sections, with no solid background of its own; its contents sit in a row with generous side padding (about 16–24px) and a height of roughly 72px.

- Left: a row of small uppercase text links — Sauce, About, Recipes, Game, Contact — in the text face. The current-page link is visually distinguished (full opacity versus slightly reduced opacity for the rest). Links are pill-shaped hit areas with transparent backgrounds.
- Centre: the wordmark placeholder `[Placeholder: Roaring Ember wordmark]`, about 120px wide, linking to the top of the page.
- Right: a pill "Buy now" button with a small basket glyph placeholder, which opens the cart drawer (§3). On narrow screens the left link row collapses to a single "Menu" control on the left and the buy button shrinks to a compact pill; the wordmark stays centred.
- Over the tradition and newsletter sections, the header switches to a difference-blend appearance so its amber contents invert against those fields; elsewhere it renders normally. The switch is scroll-position driven (see §8A).
- The full-screen menu (mobile) is a near-black brown `#281006` panel covering the viewport, listing Home, Sauce, Recipes, About, Contact, Game, and Where to buy in large uppercase display type, followed by contact information: "14 Lantern Row, Cedar Falls, IA 50613, USA" and `hello@roaring-ember.example`, plus a social icon placeholder. A circular close button with a cross glyph sits at the top. Opening and closing durations are not recorded; implement as a plain state change with focus moved into the panel and returned on close.

## §3 Cart drawer and product overlay

Two overlays share a visual language: amber or pale panels, dark cocoa text, pill-shaped inputs and buttons, hairline borders in dark cocoa at reduced opacity, and a circular dark close button (40px) with a pale cross glyph.

Cart drawer, sliding from the right over a dimmed page:

- Header row: "Bag" in display type, the running total "$ 0.00 USD", and the close button.
- Empty state: "No items found." centred in the body, because the fictional cart starts empty.
- A line-item template (hidden while empty) showing a product thumbnail placeholder, name, price, a quantity number input, and a "Remove" text button.
- Footer: "Subtotal" with "$0.00 USD", a "taxes" row, "shipping — calculated at checkout", a "Pay with browser." note, and a full-width dark pill button "Continue to Checkout".
- An error line, hidden by default: "Product is not available in this quantity."

Product overlay, opened from "Buy now" buttons in the body sections:

- Left column (about 55% width on desktop) is a near-black brown `#281006` panel, roughly two-thirds of the viewport height or taller, holding a large jar placeholder `[Placeholder: jar front label]` and a slowly rotating circular badge placeholder `[Placeholder: rotating seal badge]` overlapping its corner (rotation timing in §8A).
- Right column is amber with the heading "What makes it roar", a two-tab switch — "Ingredients" and "Nutrition facts" — each tab half the row width and about 54px tall, the active tab filled with dark cocoa at low opacity.
- Ingredients tab copy: "Nothing to hide — just real ingredients, bold spices, and a little creamy magic." followed by icon rows, each with a small round icon placeholder: "Tomato purée", "Garlic, ginger", "Fenugreek", "Cumin, coriander, chili, cloves, cinnamon", "Contains: Milk", then three "no" rows with a red-cross-style icon placeholder: "No artificial flavor enhancers", "No MSG", "No added sweeteners".
- Nutrition tab copy, set as a dotted-leader table: "Serving size: 1/4 cup (59 ml)", "Servings per container: 6", "Total fat 15g", "Saturated fat 6g", "Trans fat 0g", "Polyunsaturated fat 0.5g", "Monounsaturated fat 8g", "Cholesterol 130mg", "Sodium 190mg", "Total carbohydrates 8g", "Dietary fiber 2g", "Sugar 2g", "Protein 2g".
- A quantity stepper and an "Add to bag — $9.50 USD" pill button close the overlay; an out-of-stock line "This product is out of stock." exists in the markup but stays hidden in the default state.
- Tab switching, drawer sliding, and overlay opening durations are not recorded beyond the hover/focus transitions in §8A.

## §4 Hero

The hero is a full-viewport (100vh) ember-brown `#823513` field with the grain overlay, containing:

- A small uppercase eyebrow near the top: "Fire-roasted simmer sauce".
- The product name stacked in gigantic uppercase display lines, amber `#faae33`, for example "Bold flavor" on one line and "Ember tomato" beneath it, sized so the widest line nearly touches both viewport edges. Headline words are split into word and character spans for the scroll/entrance reveal (§8A); before the reveal runs they are transparent, so provide a no-script fallback that leaves them visible.
- A centred jar placeholder `[Placeholder: hero jar with splashing sauce]` overlapping the headline's lower lines, portrait aspect, roughly one-third of the viewport width on desktop.
- A short supporting line: "Bold flavors from the kitchens of the old spice roads. Crafted for those who crave more."
- A pill "Buy now" button in amber with dark cocoa text, opening the product overlay.
- Two hand-shaped decorative placeholders `[Placeholder: illustrated hand reaching in]` entering from the left and right edges at mid-height, purely decorative and hidden from assistive technology.
- The rotating seal badge placeholder appears once in this section as well, overlapping the jar.

Below the hero, a short blank spacer band in the same brown carries the eye into the next section; do not add copy there.

## §5 Story sections — new angle, unwrap, what's inside

Three stacked editorial sections alternate amber and brown fields, each with an oversized uppercase display heading, a paragraph, and icon-led rows. Body copy is dark cocoa on amber and amber on brown.

Section A, "A new angle of flavor": heading stacked over two lines; paragraph "Discover how our creamy tomato blend and authentic spices elevate every meal."; a wide landscape placeholder `[Placeholder: sauce being spooned over a plated dish]`; then the sub-heading "Unwrap the adventure" with the paragraph "Crack open the jar and you're hit with the bold scent of fenugreek, garlic, and our signature spice blend. Rich, aromatic, and ready to transform any dish." A magenta-rose `#d1255c` pill tag reading "Small batch" overlaps the image corner. A "Buy now" pill button follows.

Section B, "A new perspective on taste": a short centred statement, "Bold flavors, smooth textures, and a timeless taste of tradition — all in one jar.", set large with word-by-word scrubbed opacity as it scrolls through the viewport (§8A).

Section C, "What's inside": heading stacked as "What's" / "inside"; paragraph "Our ember tomato sauce is made with real ingredients for real flavor."; three rows, each with a round icon placeholder (tomato, butter, spice blend) and one line: "Fire-roasted tomatoes for a smoky, rich base", "Cream and butter for a smooth, velvety texture", "A signature spice blend that brings every bite to life". Beneath, three short display lines stacked: "No fillers." / "No shortcuts." / "Just bold taste in every jar", separated by the saffron dotted rule (`#f7ac32` dots, about 4px tall, repeating every 10px).

## §6 Tradition and creation

A full-bleed section with a photographic placeholder background `[Placeholder: spice market scene, dark and warm]` under a dark overlay, amber text, and the heading "Tradition & creation" stacked in display type. Intro paragraph: "From handpicked spices to small-batch cooking, we capture the real taste of tradition in every spoonful." Three numbered rows follow, each led by a large Devanagari numeral and one line:

- १ — "Rooted in old spice-road culinary traditions"
- २ — "Carefully prepared in small batches"
- ३ — "Bringing the warmth of home to your table"

Rows are separated by hairlines in amber at reduced opacity. This is one of the two sections over which the fixed header uses its difference-blend appearance.

## §7 Why the jar matters, and the unlock call to action

Heading: "Why the jar matters", with the line "The sturdy glass jar keeps the sauce safe and ready to use, whenever you need it." A three-card row follows; each card has a tall portrait image placeholder, an icon placeholder, a display sub-heading, and a paragraph:

- "Freshness" — "Sealed tight to keep every bite bold and rich. The airtight glass preserves the vibrant freshness of each batch, so every spoonful is just as flavorful as the first."
- "Aroma & flavor" — "By locking in every aromatic note, our jars preserve the depth and warmth of real spices and slow-simmered tomatoes. It's authentic taste and aroma in every bite."
- "Nutrients locked in" — "The airtight glass locks in not just taste and aroma, but the natural richness of every ingredient. From fresh tomatoes to warming spices, each batch stays vibrant and wholesome — ready to elevate every bite."

A small stacked label above the cards reads "Sealed in" / "Locked freshness" / "Full flavor". Cards fade in opacity on hover (timing in §8A) and stack vertically on narrow screens.

Then a full-bleed call-to-action panel: a wide placeholder `[Placeholder: full-bleed table scene with open jar]` with the stacked display heading "Unlock the magic inside the jar" overlaid and a "Buy now" pill button beneath it, opening the product overlay.

## §8 Recipes

Heading "Let's get cooking" with an "All recipes" pill link at the side. Three recipe cards in a row on desktop (stacked on mobile); each card shows a landscape dish placeholder, a small "Recipe" tag, a time label, a title, and a one-line description. Clicking a card expands an in-page detail panel (only one open at a time) with a close cross button, a "The breakdown" row (prep time, cook time, serves, total), an ingredients list, a tip note with a note-icon placeholder, and numbered instructions. Card opacity transitions on hover/expand per §8A; the expansion duration itself is not recorded.

Card 1 — "Easy ember chicken", 20 min. "Bold, oven-charred chicken in just 20 minutes. Marinated in rich ember flavor." Breakdown: prep 10 min, cook 10 min, serves 2, total ~20 min. Ingredients: "10 oz chicken thigh, cut into 1-inch pieces", "1 lime (zested and halved)", "Scallions (thinly sliced)", "1/2 jar Roaring Ember sauce", "Fresh cilantro (for garnish)". Tip: "Marinate the chicken for extra depth of flavor. Charred edges = oven magic." Instructions: 1 Preheat the oven to 500°F (260°C). 2 Zest and halve the lime; thinly slice the scallions. 3 Toss the chicken with the sauce and marinate for 30 min. 4 Lightly oil a baking sheet. 5 Bake 7–10 minutes, rotating halfway, until cooked and slightly charred. 6 Plate with lime halves; garnish with lime zest, scallions, and cilantro. 7 Enjoy!

Card 2 — "Ember chicken with rice", 30 min. "A comforting classic with tender chicken and rice. Simmered in bold, creamy sauce." Breakdown: prep 10 min, cook 20 min, serves 2, total 30 min. Ingredients: "8 oz chopped chicken breast or thigh", "1/2 cup rice", "3/4 cup water", "1 small onion (use half)", "1 green pepper (optional for extra flavor/crunch)", "1/2 jar Roaring Ember sauce", "Fresh cilantro (roughly chopped)", "1 tbsp butter", "Salt & pepper to taste", "Cooking oil". Instructions: 1 Wash and dry all produce; halve the onion and thinly slice one half; roughly chop the cilantro; pat the chicken dry and season with salt and pepper. 2 Combine rice, water, and a pinch of salt; bring to a boil, cover, and simmer 15–18 minutes. 3 Heat oil in a large pan; cook onion 2–3 minutes, add green pepper 1–2 minutes, then cook the chicken 5–8 minutes until browned and cooked through (165°F/74°C). 4 Stir in half a jar of sauce; cook about 2 minutes, then simmer 1–2 minutes until slightly thickened; stir in half the cilantro and season. 5 Fluff the rice with a fork and stir in the butter; season. 6 Divide rice between plates, top with the chicken, and garnish with remaining cilantro.

Card 3 — "Ember cheese with rice", 15 min. "Soft cheese curds meet fragrant sauce and buttered rice. A cozy vegetarian favorite, ready fast." Breakdown: prep 10 min, cook 18–20 min, serves 2, total ~30 min. Ingredients mirror card 2 with "8 oz firm cheese curds, chopped into bite-sized pieces" in place of the chicken. Tip: "Stir the curds gently to keep them from crumbling. Pairs beautifully with buttered rice." Instructions mirror card 2, cooking the curds 1–2 minutes until lightly golden before adding the sauce.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Only measured rows appear; anything else is "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Continuous, from load | Rotating seal badge image | Full 360deg rotation, infinite loop | 15000ms | linear | Rendered capture, both viewports; stylesheet keyframes agree |
| Hover / focus | Header text links | Opacity and outline-width transition | 400ms | ease | Rendered capture |
| Hover / focus | Circular icon buttons and icon discs | Opacity and outline-width transition | 400ms | ease | Rendered capture |
| Hover / focus | Header "Buy now" cart button | Opacity and outline-width transition | 400ms | ease | Rendered capture, both viewports |
| Hover / expand | Recipe cards | Opacity transition | 450ms | ease | Rendered capture, both viewports |
| Focus / hover | Newsletter email input | Border colour on all four sides | 400ms | ease | Rendered capture |
| Hover / focus | Newsletter submit button | Background colour transition | 400ms | ease | Rendered capture |
| Scroll (page level) | Whole document | Smooth vertical scrolling, mouse multiplier 1, touch multiplier 2, smooth touch off | 1200ms | Exponential ease-out, min(1, 1.001 − 2^(−10t)) | Script literal |
| Scroll scrub | Statement paragraph words (§5B) | Each word fades from opacity 0.2 to full, staggered per word, scrubbed between "top 90%" and "top centre" of viewport | 200ms per word, 400ms stagger step | power1.out | Script literal |
| Scroll into view | Split display headlines | Word/character spans reveal when the headline top reaches 60% of viewport height; leaving back past the bottom resets progress to 0 and pauses | not recorded | not recorded | Script literal (trigger points only) |
| Scroll position | Fixed header over tradition/newsletter sections | Difference-blend class toggles when either section crosses the viewport midpoint | not recorded | not recorded | Script literal |
| Stylesheet defaults | Most interactive elements | `all` property transition; a minority use 300ms, 450ms, 600ms, or 1500ms variants, and dropdown links transition opacity only | 400ms dominant | ease (default) | Measured stylesheet |

Notes: a generic 800ms linear infinite spinner keyframe exists in the stylesheet for loading states; do not add a visible page loader — it is not part of the rendered design. Cart drawer sliding, menu opening, overlay opening, tab switching, and recipe expansion durations are not recorded. Reduced-motion preferences disable the rotation, smooth scrolling, and scrubbed text.

## §9 Newsletter and footer

Newsletter section (the second header-blend section), on a dark warm field with amber text: a display heading is not required; the lead line reads "Flavor-packed updates straight into your inbox + 10% off your first jar." Below it, an inline form: a pill email input with uppercase placeholder "Your email", and a pill submit button "Subscribe". Under the form, small print: "By signing up for updates, you agree to our privacy policy and terms." with the two policy words as inert `#` links. On submit with a valid address, replace the form with the success line "You're in! Thanks for subscribing — enjoy 10% off your next order." On an invalid address, show the error line "Oops! Something went wrong while submitting the form." in a pale pink-tinted panel. Input height about 54px, border dark cocoa at reduced opacity, background transparent; placeholder text is dark cocoa at reduced opacity on light fields and amber at reduced opacity on dark fields.

Footer on near-black brown `#281006`, amber text, generous top padding, containing:

- The wordmark placeholder, large, at the top left.
- Link columns: Sauce, Recipes, About, Game, Where to buy; and Terms of use, Sales policy, Privacy policy (all inert `#` links).
- Contact block headed "Contact information": "14 Lantern Row, Cedar Falls, IA 50613, USA" and `hello@roaring-ember.example`, plus a social icon placeholder in a circular outline button.
- Bottom row: the current year (set by script), "© Roaring Ember", "All rights reserved", and a credit line "Website by Studio Lantern" — all fictional.
- The saffron dotted rule separates the footer columns from the bottom row.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured rendered, and the page height measured roughly 15,300px on desktop and 15,200px on mobile, so the long single-column scroll holds at both sizes. Stylesheet breakpoints sit at 991px, 767px, and 479px. Behaviour to implement: below 991px the header link row collapses to the menu control, the product overlay's two columns stack with the dark panel first, and recipe and jar-benefit cards go two-up then one-up; below 767px display headlines scale down via the viewport-relative base size but remain stacked and edge-to-edge, cards are single column, and the newsletter form stacks input above button; below 479px side padding tightens to about 12px and pill buttons stretch full width where they sit in overlays. The exact mobile headline sizes per section were not separately recorded beyond the viewport-relative scaling rule; keep proportions consistent with desktop rather than inventing new sizes. Touch scrolling is not smoothed (smooth-touch off in the scroll script), so mobile scroll is native while desktop wheel scrolling is eased.

## What does not exist

- No cookie banner, consent dialog, age gate, or marketing popup of any kind.
- No separate shop, about, game, contact, or recipe-index pages; those links are inert.
- No real checkout, payment fields, account login, or order tracking; the cart is an empty-state drawer with a fictional total.
- No search box, language switcher, currency switcher, or live chat.
- No video, audio, canvas scene, or WebGL element; all media are labelled placeholder boxes.
- No testimonial carousel, review stars, press logos, or social feed embed.
- No visible page loader or preloader animation in the rendered design.

## Build

1. Create one HTML document with the header, menu panel, cart drawer, product overlay, the sections in order (hero, spacer, story A, statement B, what's inside C, tradition, jar benefits, unlock call to action, recipes, newsletter, footer), and the script at the end of the body.
2. Define the seven palette values as custom properties and reference them everywhere; add transparency variants only by alpha-blending those values.
3. Set the base font size to scale with viewport width on desktop (about 1vw) with a sensible minimum, display headlines uppercase at the stated relative sizes, and the grain overlay and dotted rule as reusable classes.
4. Implement placeholders as figure elements with captions, keeping the stated aspect ratios and overlaps (jar over headline, badge over jar, tag over image corner, heading over the call-to-action image).
5. Wire interactions: menu open/close, cart drawer, product overlay with tabs and quantity stepper, recipe expanders (one open at a time), newsletter validation with success/error states, dynamic footer year, header blend toggle on scroll, split-headline reveal, word-scrub statement, and smooth scrolling — all with the §8A timings and reduced-motion fallbacks.
6. Ensure focus is trapped in open overlays, Escape closes them, and focus returns to the invoking button.

## Verify

- Open the page at 1440×900 and 390×844: hero fills the first viewport, headline lines nearly touch the edges, jar placeholder overlaps the headline, and no horizontal scrollbar appears.
- Check the palette: only the seven §1 hex values appear in the stylesheet; selection colour is the selection pink.
- Hover header links, icon discs, the buy button, and recipe cards; confirm the 400ms/450ms ease transitions and the badge's slow 15-second linear rotation.
- Scroll the full page: smooth wheel scrolling on desktop, statement words scrub from faint to full, headlines reveal at the 60% trigger, and the header inverts over the tradition and newsletter sections.
- Open and close the menu, cart drawer, and product overlay by mouse, touch, and keyboard; switch overlay tabs; expand each recipe in turn; submit the newsletter form with valid and invalid addresses.
- Confirm no cookie banner or popup appears, all copy is the fictional copy above, the only email is `hello@roaring-ember.example`, and every media slot is a labelled placeholder box.
