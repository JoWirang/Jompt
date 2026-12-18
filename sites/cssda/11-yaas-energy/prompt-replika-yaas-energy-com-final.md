# Cairn Provisions 62 — Beverage Brand Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, responsive design, accessibility). You rebuild the Cairn Provisions 62 landing page (cairnprovisions62.example) so it matches the observed site 1:1: layout, copy, numbers, colours, components, motion and behaviour.

## Goal
Produce one self-contained homepage (inline CSS + JS) for a zero-sugar energy drink brand with five flavours: hero, flavour carousel, about + benefits, "Not For Everyone" statement, gallery mosaic, FAQ accordion, contact block and footer. All hex values are visual estimates.

## Rules
- Copy text verbatim. Do not paraphrase, change case or punctuation. Keep both spellings: "Flavours" in sections, "Flavors" in the nav.
- Do not change numbers: "200 mg", "$30 for a 12-can pack / $60 for 24", "11 Nov 2026".
- Add nothing: no extra sections, buttons, forms, newsletter, badges, eyebrow labels, marquees or copyright line.
- Keep the interaction model: the flavour carousel advances on click ("Next flavor"), the FAQ is an accordion, benefits 01–05 are all visible at once.
- Keep element placement: the children warning lives in the footer; pack prices live inside the FAQ answer.
- Display type is heavy and condensed; the About headline is a bold italic serif. Do not lighten weights.
- Replace all photos with generated mockups or CSS shapes of the same composition. Cans that did not load live are built as plain silver cylinders.
- Do not "improve" the design. When unsure, choose the version closest to the observation and list it under What Does Not Exist / uncertain notes.

---

# Replica Specification

## §1 Identity
Cairn Provisions 62 — cairnprovisions62.example — company profile / landing page for a zero-sugar energy drink in 5 bold flavours. Gallery award: Website of the Day, 11 Nov 2026, final jury score 8.53. Category: Food & Drink. One homepage plus one legal page (Privacy Policy, content not recorded).

## §2 Palette and Type
- Page background: pastel gradient lavender ~#E6D9F5 → pink ~#F6C9DD → peach ~#FBD9C0 → warm yellow ~#FBE9A8; hue shifts as you scroll.
- Cans: saturated blue ~#2E6BFF, red/pink ~#F43F5E, orange ~#FF7A1A.
- Flavour backgrounds: hot pink ~#FF2E88, pale mint ~#C8F0D8, pale blue ~#C9DCFF, pale yellow ~#FFF3B0.
- Footer black ~#000000 with white type; wavy red underline under the About headline ~#E63946.
- Display: very large, heavy, slightly condensed grotesque sans. Labels/nav: small tidy uppercase sans. Flavour names: tall bold condensed sans. No font names are published — use generic stacks.

## §3 Header and Preloader
- Preloader (verified live): black screen, outlined "Cairn Provisions 62" logotype, "0 %" counter bottom-right; clears to the hero within a few seconds.
- Header, one row: pill button "Shop now" left, centred pill nav "Flavors / About us / FAQ / Contacts", pill button "Photogram" right.

## §4 Hero
Giant "Cairn Provisions 62" wordmark on a pink–orange–yellow gradient with three tilted cans (Blueberry, Wild Strawberry, Orange) over the letters. No continuous bobbing. Small card: "Zero sugar Cairn Provisions 62 drink in 5 bold flavors". No hero CTA.

## §5 Flavours Carousel
- "Fruity Cairn Provisions 62. Zero sugar." / "Each flavour is built around a single fruit — not a mystery blend."
- Centre can + big flavour label, e.g. "WILD STRAWBERRY" on pink. Clicking "Next flavor" moves to "SOLAR ORANGE" on orange and recolours the section.
- Flavours: Citrus Lemon, Blueberry Rush, Wild Strawberry, Solar Orange, Green Apple.

## §6 About and Benefits
- Headline: "It's a real Cairn Provisions 62. For real focus."
- Body: "Cairn Provisions 62 isn't a party drink. It's an energy drink for focus, clarity and steady energy — without sugar, without the crash. Each can gives you 200 mg of caffeine and a clean, natural taste. No fake flavours. No weird aftertaste. Just something that works — and doesn't make you feel bad about it."
- Benefits (all visible): "01 — 200 mg of natural caffeine from green coffee beans" / "02 — Zero sugar, zero calories, zero aspartame" / "03 — L-theanine for smooth, focused energy" / "04 — B-group vitamins to support energy metabolism" / "05 — Adaptogens to help you stay steady under stress".

## §7 Not For Everyone, Gallery, FAQ, Contact, Footer
- Black full-width statement "Not For Everyone": "If you want a sugary soda with a caffeine kick — this isn't for you. But if you want focus without the crash, welcome. Cairn Provisions 62 is for people who work, train, create and stay in control of their day."
- Gallery: square-card mosaic — person with sunglasses at a pool, person beside a big pink can, two solid tiles (mustard yellow, burnt orange).
- FAQ (8, accordion, "+" becomes "−"): What is Cairn Provisions 62? / How much caffeine is in each can? / Is Cairn Provisions 62 sugar-free? / What's in a can of Cairn Provisions 62? / Is Cairn Provisions 62 vegan? / Is Cairn Provisions 62 safe for kids? / Where can I buy Cairn Provisions 62? / How much does Cairn Provisions 62 cost? Answer facts: 200 mg caffeine per can; 0 sugar, 0 calories, 0 aspartame; stevia and erythritol; carbonated water, natural flavours, citric acid, caffeine, L-theanine, B-group vitamins, adaptogens; vegan, gluten-free, not for under-18s or pregnant/breastfeeding women; sold via Marketplace One and ClipShop; $30 for a 12-can pack / $60 for 24.
- Contact: "Have a question? Want to collaborate? Or just say hi." + form (Name, Email, Message, "Send message" — never submits) + green block "Check out the full assortment" / "Shop on Marketplace One".
- Footer (black): "Cairn Provisions 62 — Made with care in the EU" / "Not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine." Links: Why Cairn Provisions 62, Flavors, FAQ, Contacts.
- Cookie banner: "Yes, we use cookies. Sugar-free. Analytics cookies show us how the site performs. No ads, no selling your data." — "Cool got it" / "No thanks".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Preloader | load | Black screen, outlined logotype, "0 %" counter, fades to hero | Verified |
| 2 | Flavour carousel | click | "Next flavor" swaps can, label and background colour | Verified |
| 3 | Hero cans | load | Three tilted cans, static (no bobbing) | Verified |
| 4 | Background hue shift | scroll | Gradient hue follows scroll: pink-orange → pink → pink-orange-yellow | Verified |
| 5 | FAQ accordion | click | "+" → "−", answer opens | Verified |
| 6 | Cookie banner close | click | Banner closes on either button | Not verified |
| 7 | Carousel autoplay, hover states, parallax | — | Not observed — do not add | Unobserved |

## Responsive
Observed on desktop only. On narrow screens stack columns, shrink the wordmark with clamp(), keep the header pills on one scrollable row.

## What Does Not Exist
No shop, cart or checkout; no login; no newsletter; no popup besides the cookie banner; no hero CTA; no copyright line; no video, audio, map or 3D; no carousel autoplay. The unverified gallery headline must not be used. Privacy Policy content and exact FAQ answer wording were not recorded.

## Build
One `index.html`, inline CSS and JS, generic font stacks, cans and photos drawn with CSS gradients/shapes, `prefers-reduced-motion` respected. Form does not submit.

## Verify
HTML parses cleanly; key strings present: "Cairn Provisions 62", "It's a real Cairn Provisions 62. For real focus.", "Fruity Cairn Provisions 62. Zero sugar.", "Not For Everyone", "200 mg", "$30", "Shop on Marketplace One", "Cool got it"; no external requests.
