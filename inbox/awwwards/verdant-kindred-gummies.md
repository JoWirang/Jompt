---
title: Verdant Kindred — Plant-Based Daily Gummies
sourceUrl: https://ethicallifeworld.com/
siteType: Health & Wellness
author: tole
tags: wellness, e-commerce, gummies, plant-based, landing page
---

# Verdant Kindred — Plant-Based Daily Gummies

## Role

You are a senior front-end designer-developer building a single-page marketing and shopping homepage for a fictional plant-based daily multivitamin gummy brand. Work from this specification alone: every colour, spacing rhythm, section order, interaction, and motion value you need is stated here. Where a value is marked "not recorded", do not invent a number for it — use a sensible static treatment or omit the effect.

## Goal

Recreate the feel of a warm, values-led wellness storefront: a calm split hero with a large square product photograph, a row of three value pillars, a mosaic of customer reviews mixed with animal photography, a violet gradient mission panel, a founder story, a photographic closing call to action, expandable ingredient and question panels, and a generous footer. The page should feel soft, rounded, and friendly rather than clinical — big pill-shaped buttons, generously rounded cards (roughly 22–32px radii), pale lavender surfaces, one confident indigo-blue for actions, and short, plain-spoken copy that leads with compassion for animals.

## Rules

- Fictional brand only: the brand is "Verdant Kindred", the product is "Kindred Daily Gummies", the founder is "Dr. Mara Ellison", and all people, places, prices, offers, and reviews in this specification are invented. Do not introduce any real company, marketplace, charity, person, or place name.
- Contact details use `.example` addresses only, for example `hello@verdantkindred.example`. Links point to `#` fragments or `.example` destinations.
- All photography is represented by clearly labelled placeholder boxes (for example "Placeholder: square product photo, bottle among pine sprigs") with the aspect ratios stated per section. Do not hotlink or generate real product imagery.
- No cookie banner, consent dialog, age gate, newsletter pop-up, or discount pop-up of any kind is built. The page opens directly on the hero.
- Use only the seven measured hex colours listed in §1. Every other colour is described in words and should be derived as a tint or shade of those seven.
- Type is described by character only. Do not name or load a proprietary typeface; pick freely licensed or system sans-serifs that match the described character.
- Motion values in §8A are measured. Use them exactly where stated; where a duration is "not recorded", never fabricate milliseconds.
- The layout must work at desktop (1440×900) and mobile (390×844) widths, with the responsive behaviour described in the Responsive section.
- Health copy stays general and non-medical: talk about everyday nutritional support, never disease treatment or cure, and keep the small-print disclaimer in the footer area.

# Replica Specification

## §1 Palette and type

Measured palette (seven hex values, used exactly):

- Deep ink violet `#2A2552` — headings, primary text, footer text on pale surfaces.
- Action indigo `#4949E9` — primary buttons, links on hover, icon strokes, dashed offer-code border, logo mark.
- White `#FFFFFF` — card surfaces, button text, offer-code chip background.
- Pale lavender `#E6DDF6` — pillar card borders and soft section washes.
- Mid violet `#6A5FC7` — start of the mission-panel gradient.
- Soft lilac `#A58DD7` — end of the mission-panel gradient.
- Citrus lime `#DCF343` — small accents only: star rows, tiny badges, underline flourishes. Never a large surface.

Supporting colours, described in words and derived from the seven above: a warm off-white page background, a muted slate-violet for secondary paragraph text, a very pale lilac-pink wash behind the closing panel on mobile, and a translucent white (about 85% opacity) for the pillar cards so they sit softly on the page wash. Shadows are soft, diffuse, and violet-tinted, never hard black.

Type character:

- Headings: a geometric-humanist sans-serif with slightly rounded terminals, semibold (600), tight line-height around 1.06–1.15, sentence case, no letter-spacing tricks. The hero headline is fluid, roughly clamp(2.3rem, 5.4vw, 4.5rem); section headings are roughly clamp(1.7rem, 3.4vw, 2.6rem).
- Body: a neutral grotesque sans-serif, regular weight, about 18px base with 1.45–1.5 line-height. The hero sub-line is larger (about 1.3rem), semibold, and in the ink colour.
- Small labels and pillar titles reuse the heading face at semibold; offer codes are bold with slight letter-spacing (about 0.04em).
- Star ratings are literal ★ characters in the lime accent or indigo, not icon fonts.

Overall geometry: content sits in a centred container with comfortable side padding; sections are separated by large vertical gaps (about 92–110px on desktop, 64–72px on mobile). Cards use 22–24px radii; large panels use 26–32px radii; buttons and chips are fully pill-shaped. Borders are hairline (1px) in pale lavender.

## §2 Header and navigation

A slim top header, white or transparent over the page wash, carrying:

- Left: a simple wordmark — a small indigo leaf-in-circle mark (drawn as inline SVG or a labelled placeholder) beside "Verdant Kindred" in the heading face, semibold, ink violet.
- Centre/right: four text links — About, Shop, Blog, FAQ — in ink, medium weight. Under the link row (or following the hovered/active link) sits a thin sliding indicator bar, about 5px tall, in the current text colour, positioned a few pixels below the links; it glides horizontally and resizes to the width of the link being hovered (see §8A for its measured timing).
- Far right: a compact "Social" group listing Instagram, Facebook, TikTok, and LinkedIn as text links (or small labelled icon placeholders), plus a pill "Shop" button in action indigo with white text.
- On mobile the link row collapses behind a simple menu button; the wordmark and Shop pill stay visible. The exact mobile menu choreography is not recorded — keep it a plain, instant toggle.

Hovering a nav link shifts its colour toward the action indigo; the indicator movement is the signature header motion and must be present on desktop.

## §3 Hero

A two-column split, vertically centred, text left (slightly wider, flex about 1.15) and image right, with about 40px gap and a small top padding. Bottom margin about 110px on desktop.

Text column, top to bottom:

- H1 in the heading face: "No animal should be part of a vitamin." (fictionalised wording in the same spirit; keep it one short sentence, sentence case, full stop included).
- Sub-line, semibold, about 1.3rem, max-width about 560px: "Formulated by a plant-based pharmacist with three decades of practice and a certified nutrition coach."
- Button row (flex, wrap, about 20px gap, vertically centred): a solid indigo pill button "Shop now" with white text, and a plain text link "Shop on a marketplace" in ink with an indigo underline offset a few pixels.
- Offer line: bold "15% off" followed by "with code" and a chip containing "KINDRED15" — white background, 1px dashed indigo border, 8px radius, indigo bold text, small horizontal padding.
- Proof line in muted slate-violet, smaller: "Free shipping · 30-day money-back guarantee".

Image column: a square (1:1) photograph placeholder, width the smaller of 540px, 100%, or about 74vh, with rounded corners (about 22–32px) and a soft violet-tinted shadow. Label: "Placeholder: square product photo — gummy bottle among pine sprigs and pinecones, bright daylight". The image is decorative-product, not a lifestyle scene; keep the bottle centred.

## §4 Value pillars

Directly under the hero, a three-column grid (about 14px gaps) of value cards. Each card: translucent white surface, 1px pale-lavender border, 22px radius, padding about 22px 24px, horizontal flex layout with a circular icon badge on the left.

- Icon badge: 42×42px circle, very pale indigo wash background, indigo line icon (about 22px, 2px stroke, round caps) — a heart for the first card, a shield-check for the second, a sprout/leaf for the third. Inline SVG line icons are fine.
- Title in heading face, semibold, about 1.2rem: "Compassion", "Health", "Planet".
- One-line description in muted slate-violet, about 0.98rem: respectively "Made with fruit pectin, never gelatin.", "Everyday plant-based nutrition, no artificial colours or flavours.", "Packed in a recycled bottle, shipped plastic-free."

Section bottom margin about 92px on desktop.

## §5 Reviews mosaic

Centred heading block: H2 "Loved by our customers", beneath it a muted line "Rated 5.0 across 50 reviews" with a lime/indigo star row.

Below, a three-column mosaic grid (about 18px gaps) mixing review cards and photo placeholders in a checkerboard rhythm — roughly: review, photo, review / photo, review, photo. Review cards: white, 1px very pale lilac border, 24px radius, padding about 24px 26px, minimum height about 250px, content vertically centred, left-aligned text. Each contains a five-star row, a short quoted sentence in ink, and a first name in semibold. Invent three warm, specific reviews, for example:

- "The taste is genuinely lovely. I actually look forward to taking them every morning." — Priya
- "Met the team at a plant-based market. Their care for animals and people is the real thing." — Daniel
- "Clean ingredients, no gelatine, no fuss. Exactly what I was looking for." — June

Photo placeholders are square-ish (1:1 on mobile, taller on desktop) with about 18px radius, labelled for example "Placeholder: two rabbits in grass with daisies", "Placeholder: bottle beside a morning coffee", "Placeholder: hen with chicks in grass". Under the mosaic, a centred text link "Read all reviews" with indigo underline.

## §6 Mission panel

A full-container-width panel, 32px radius, padding about 72px 28px, centred text, background a 135deg linear gradient from mid violet `#6A5FC7` to soft lilac `#A58DD7`. Inside:

- H2 in white: "Compassion in every purchase"
- One white paragraph, max-width about 640px, centred: "A portion of every order helps feed neighbours in need and supports animal sanctuaries doing quiet, daily work."
- Optionally a row of three small animal photo placeholders (hen, lamb, small bird on a hand) with 14–18px radii above or below the text, each labelled.
- A white pill button with indigo text: "See how it works".

No pattern or texture over the gradient; keep it flat and calm.

## §7 Founder story

A pale lavender-wash panel (white-to-lilac tint), 32px radius, padding about 56–72px, two columns on desktop: portrait placeholder left (labelled "Placeholder: founder writing in a notebook by a window"), text right.

- Eyebrow in indigo, semibold, small: "Our story"
- H2: "Formulated by a pharmacist"
- Paragraph: "Verdant Kindred was created by Dr. Mara Ellison, a pharmacist with over 30 years in healthcare who has eaten plant-based for twelve years and is a certified plant-based nutritionist. She wanted a daily vitamin that asked nothing of animals — so she made one."
- Text link: "Read our story" with indigo underline.
- A small membership badge placeholder: "Placeholder: animal-friendly business badge" as a modest logo-sized box; do not reproduce any real organisation's logo or name.

## §8 Closing call to action

A wide photographic panel, 32px radius, minimum height about 420px, overflow hidden, position relative. A full-bleed photo placeholder fills it (labelled "Placeholder: wide photo — woman and child gently holding a duck on a small farm", object-position biased right, about 75% 45%). Text sits over the left side in a block with about 56px padding and max-width about 560px; ensure contrast with a soft white radial glow or a translucent white wash behind the text if the placeholder is dark.

- H2: "Small gummy. Big heart."
- Short line: "Nine essential nutrients, fruit-pectin based, and kind to every creature."
- Button row identical in style to the hero: solid indigo pill "Shop now" plus underlined text link "Shop on a marketplace".

On mobile this panel becomes a stacked card: photo on top (about 230px tall), text below on a pale lilac-pink wash, centred, buttons full-width.

## §9 Expandable information panels

Below the closing panel, a stack of four expandable disclosure panels (native details/summary behaviour is acceptable), each a white or pale card with a hairline lavender border, about 18–22px radius, summary row in heading face semibold with a plus/chevron marker, body text in muted slate-violet with comfortable padding (about 4px 22px 22px inside). Panel titles and fictional content:

1. "What's inside" — H3 "Clean ingredients you can feel good about", a short paragraph, then a checklist: 100% plant-based; cruelty-free; gelatin-free, pectin-based; non-GMO; no artificial colours; no artificial flavours; made in an audited facility; packaged in recycled bottles. End with a text link "View our resource hub".
2. "Benefits" — H3 "Benefits of a daily gummy", intro line, then three sub-blocks with H4-style headings "Energy support", "Immune support", "Hair, skin and wellness support", each with two or three sentences of general, non-medical copy about everyday nutritional support and morning routines.
3. "Who they are for" — H3 "Who our daily gummies are for", a short paragraph and a bullet list of reader types (plant-based eaters, people avoiding gelatin, people tired of large pills, people building a simple routine), closing with a values sentence.
4. "Questions and answers" — a list of question/answer pairs, question semibold in ink, answer muted: Why no gelatin? Who is this for? What is in it? (nine nutrients, named generically) Is the vitamin D plant-derived? Why a little sugar? How do I take it? (two gummies a day, 30-day bottle) Who should ask a doctor first? Where is it made and is it tested? How does my order help? Shipping and returns?

Open/close animation for these panels is not recorded — use the browser's native disclosure behaviour with no added height animation, or a plain instant toggle.

## §10 Footer

A pale lavender-blue footer surface with ink-violet text; links turn indigo on hover. Layout: several columns on desktop, stacking on mobile.

- Brand column: wordmark, one-line mission sentence, and a soft white radial glow decoration behind the column is acceptable.
- "Index" column: Home, About, Shop, Blog, FAQ.
- "Social" column: Instagram, Facebook, TikTok, LinkedIn.
- "Contact" column: `hello@verdantkindred.example` as a mailto link.
- Bottom row, smaller semibold text: "© 2026 Verdant Kindred", "Privacy Policy", "Terms of Service", and the disclaimer in small muted type: "These statements have not been evaluated by a food and drug authority. This product is not intended to diagnose, treat, cure, or prevent any disease."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" and must not be given invented milliseconds. Marketing pop-up and form-error artefacts observed during inspection are excluded from the genuine motion below and are not to be built at all (see Rules).

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / move across header links (desktop) | Sliding nav indicator bar | Glides horizontally (`left`), resizes (`width`), and transforms to sit under the hovered link | 400 ms | ease | Rendered capture, repeated many times |
| Hover (mobile capture) | Primary pill button | Background-colour shift | 400 ms | ease | Rendered capture |
| Hover on links and buttons generally | Buttons, cards, links | Background-colour, colour, transform, opacity transitions in the 300–500 ms band | 300–500 ms | ease | Measured stylesheet |
| Hover on slider-style arrows (if a slider is added) | Prev/next arrows | Nudge 4px toward their direction | not recorded for the nudge itself; surrounding transform transitions measure 300 ms | ease | Measured stylesheet |
| Page scroll | Reveal / parallax elements | Scroll-linked movement exists in the site's scripts (scroll-triggered and horizontal-move hooks) | script literals of 600 ms, 1000 ms, 1500 ms and 4000 ms were measured, but their element mapping is not recorded | script easing literals include a power2-out curve, an expo-in-out curve, and linear ("none") | Script literals only |
| Indicator in stylesheet (secondary definition) | Underline indicator | `left` and `width` transition | 500 ms | cubic-bezier(0.75, 0, 0.25, 1) | Measured stylesheet; the rendered 400 ms ease above takes priority |
| Decorative rotating badge (if used) | Circular badge / spinner-like ornament | Continuous rotation | 4000 ms, 8000 ms, or 16000 ms variants measured | linear, infinite | Measured stylesheet |
| Disclosure panels open/close | §9 panels | Native toggle | not recorded | not recorded | Not observed |
| Mobile menu open/close | Header menu | Plain toggle | not recorded | not recorded | Not observed |
| Hero entrance on load | Headline, photo, pillars | No entrance animation was rendered during inspection | not recorded | not recorded | Not observed — keep hero static on load |

Implementation notes: the nav indicator is the one motion that must feel exact — a 5px bar easing over 400 ms as it slides and stretches between links. Buttons should feel soft: background and slight transform changes around 300–400 ms with `ease`. Do not add scroll-jacking, pinned sequences, or a loading screen; none were part of the genuine rendered behaviour. Respect `prefers-reduced-motion` by disabling the indicator glide and any rotation.

## Responsive

Verified at desktop 1440×900 and mobile 390×844; both captures completed, page height roughly 5100–5200px in each. Breakpoint behaviour measured in the stylesheet around 767px (and a 992px footer breakpoint):

- Hero: two columns become a single column in reverse visual order on mobile — photo first, then centred text; headline drops to about 2.1rem; sub-line about 1.1rem and centred; buttons stack full-width with about 14px gaps; hero photo becomes full-width up to about 340px, square, 22px radius, shadow removed.
- Pillars: three columns become one column, cards slightly tighter (about 16px 18px padding), section margin about 64px.
- Reviews mosaic: three columns become two columns with about 10px gaps; review cards lose their minimum height, padding about 18px 16px, text about 0.95rem; photo placeholders become square with 18px radius.
- Mission and founder panels: padding about 48px 20px, radius about 26px, text centred where the desktop version is centred; founder columns stack.
- Closing panel: stacked card as described in §8, photo about 230px tall on top, text block about 26px 18px 30px, buttons full-width.
- Section spacing generally tightens from 92–110px to 64–72px; container side padding stays comfortable (about 20px).
- Footer columns stack; below about 992px the footer sits above any sticky elements (z-index care) and its wide column minimum (about 530px on desktop) is released.

Intermediate tablet widths were not separately verified; let the grids collapse at the stated breakpoints and keep type fluid via the clamp values in §1.

## What does not exist

- No cookie or consent banner, and no marketing/newsletter/discount pop-up — do not build either, even as a dismissible overlay.
- No loading screen, intro gate, age check, or "enter" splash.
- No video hero, autoplay media, or sound.
- No product grid or catalogue on this page; shopping happens through the Shop links and buttons only.
- No price table, subscription toggle, quantity picker, or cart drawer on the homepage.
- No testimonials slider with arrows on the homepage — reviews are a static mosaic (slider-arrow styles exist in the stylesheet but no rendered slider was observed).
- No blog cards, press logos row, or awards strip.
- No dark mode toggle.
- No chat widget.
- No real brand names, marketplace names, charity names, founder identity, customer names, discount codes, or contact addresses from any real site — everything is the fictional set defined in Rules.

## Build

Build a single static page (semantic HTML, one stylesheet, minimal vanilla script for the nav indicator and mobile menu toggle; disclosure panels may use native details/summary). Structure: header, main with hero, pillars, reviews, mission, founder, closing panel, information panels, then footer. Use the seven hex colours from §1 as custom properties; derive tints from them. Draw the leaf mark and pillar icons as inline SVG line icons; every photograph is a labelled placeholder box with the stated aspect ratio, radius, and a muted lilac fill with centred label text. Buttons are pills; the primary button is indigo with white text and a 400 ms ease background transition; text links carry an indigo underline with a small offset. The header indicator is an absolutely positioned 5px bar whose `left` and `width` transition over 400 ms with `ease`, updated on link hover/focus and returning to the active link on leave. Keep copy exactly in the fictional voice defined above, keep the disclaimer, and make sure focus states are visible (indigo outline) for keyboard users.

## Verify

- Open at 1440×900: hero is a split with square photo right; pillars are three across; reviews form a mixed mosaic; mission panel shows the violet-to-lilac gradient; closing panel is photographic with left text; footer columns are side by side.
- Hover each header link: the 5px indicator glides and resizes under it in about 400 ms with an ease curve; hover the primary button and confirm a soft 400 ms background shift.
- Open at 390×844: hero photo sits above centred text, buttons are full-width, pillars stack, reviews are two columns, closing panel stacks photo-over-text, footer stacks, and nothing scrolls horizontally.
- Expand each of the four information panels; content matches §9 and no invented animation timing is claimed.
- Search the built page for any real brand, marketplace, charity, person, or place name, any non-`.example` email, and any hex colour outside the seven in §1 — there must be none.
- Confirm there is no cookie banner, pop-up, loader, or gate anywhere in the build, and that reduced-motion settings calm the indicator and any rotation.
