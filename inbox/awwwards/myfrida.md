---
title: Nola Cocoa
sourceUrl: https://myfrida.com/
siteType: Food & Drink
author: agot
tags: chocolate, fruit snacks, playful branding, product carousel, scroll snap
---

# Nola Cocoa — Chocolate-Covered Fruit Brand Site

## Role

You are a senior front-end developer and interaction designer rebuilding a playful, award-style food brand website as a single self-contained page with linked sub-page views. You work from the specification below only. Every brand name, person, product, place, price, and line of copy in this specification is fictional; use it exactly as written and invent nothing that contradicts it. Where a value is marked "not recorded", choose a sensible implementation and keep it subtle rather than guessing loudly.

## Goal

Build the marketing site for **Nola Cocoa**, a fictional maker of chocolate-covered fruit, frozen smoothie drops, and layered cake bars, fronted by a beloved fictional aunt figure, Aunt Nola. The site is a brand showcase, not a shop: there is no cart, no checkout, and no price anywhere. Its job is to make four product ranges feel joyful and tactile through full-height scroll-snap sections, floating fruit, flavour carousels with tabs, a flavour-word marquee, a hover-opened products dialog, a pointer-trail photo moment, and a newsletter footer. A visitor should leave remembering one phrase — the aunt's name next to the words "my moment" — and four ranges they can picture tasting.

## Rules

- One page, semantic HTML, one embedded stylesheet, one embedded script. No build step, no external assets, no web fonts loaded from a network: use local system font stacks that approximate the type described in §1.
- Every photograph, pack shot, and illustration is a labelled placeholder box: a flat colour panel with a short centred label in small caps, for example "PLACEHOLDER — MANGO PACK SHOT". Never hotlink or invent image URLs.
- No prices, no currency symbols, and no currency codes anywhere. If a price-like number is ever needed, spell the currency out in words as US dollar; in this build it is never needed.
- All links that leave the page point to addresses ending in .example, written so the address is never the last token of a sentence; follow it with a word such as "today" or wrap it in link text. The contact email is hello@nolacocoa.example and the shop link is https://shop.nolacocoa.example — both fictional.
- No real phone number, no real postal address, no real person. The two office addresses in the contact view are fictional and must stay fictional.
- Exactly one `h1` per view. Heading order must never skip a level.
- Motion must match §8A timings exactly where a timing is given. Where §8A says "not recorded", keep the movement gentle and do not present the chosen value as measured.
- Honour `prefers-reduced-motion: reduce` as specified per animation group in §8A, even though the reference build ships no reduced-motion rules of its own; the fallback is a requirement of this rebuild.
- Keyboard access: every carousel, tab strip, dialog, and form must be fully operable by keyboard, with a visible focus ring of at least 2px.
- Do not add features listed under "What does not exist".

# Replica Specification

## §1 Palette and type

Measured palette anchors (use these hex values literally):

- Paper white `#ffffff` — page background and hero headline.
- Ink black `#000000` — tab pills, footer text on light grounds, dialog text.
- Deep green-black `#020a0a` — the darkest section ground and body text colour.
- Berry pink `#f062a4` — the signature accent: pill links, badges, active dots, hover fills.
- Charcoal `#212529` — secondary headings and form labels.
- Slate grey `#6c757d` — captions, helper text, inactive tab labels.
- Mist `#f8f9fa` — alternating section ground and card fill.
- Bootstrap blue `#0d6efd`, danger red `#dc3545`, and success green `#198754` exist in the underlying utility layer; use them only for form validation states (focus ring blue is acceptable, error red, success green), never as brand colour.
- The script accent colour is a saturated violet; no measured hex was recorded, so use `#7b2d8b` as the build value for script words and the frozen-range pill, and keep it consistent everywhere violet appears.
- Chocolate browns for placeholder panels: milk `#8a5a3b`, dark `#3d2417`, white-chocolate cream `#f3e5d3`. Fruit panel colours: mango `#f5a623`, raspberry `#c2185b`, strawberry `#e53935`, banana `#f7d154`, cherry `#7b1e3b`, pineapple `#f2c94c`, blackberry `#3a2a5a`.

Type:

- Display and headings: a geometric humanist sans in the spirit of Josefin Sans — `font-family: "Josefin Sans", "Century Gothic", Futura, sans-serif`. Headings are bold, tight letter-spacing (-0.01em), line-height 1.05–1.2.
- Body: a friendly humanist sans in the spirit of Source Sans Pro — `font-family: "Source Sans Pro", "Segoe UI", Helvetica, Arial, sans-serif`, 16px base, line-height 1.55, colour `#020a0a`.
- Script accent: a casual handwritten face for single words and short phrases only ("my moment", "love", range nicknames) — `font-family: "Segoe Script", "Bradley Hand", cursive`, always in violet `#7b2d8b` or berry pink `#f062a4`, never for body copy.
- Scale: hero `h1` uses `font-size: calc(1.375rem + 1.5vw)` scaled up by a display class to roughly 88px at 1920px wide and 27.85px at 390px wide; section `h2` 44px desktop / 28px mobile; card titles 24px; body 16px; captions and tab labels 14px; footer small print 14px.
- Buttons and pills: uppercase, 14px, letter-spacing 0.08em, pill radius 999px, padding 14px 28px.

Layout system: full-viewport-height sections with CSS scroll-snap (`scroll-snap-type: y proximity` on the root scroller, `scroll-snap-align: start` on each section) so the page settles on whole sections; content column max-width 1280px, side padding 24px desktop / 16px mobile; generous vertical rhythm, at least 96px between section heading and its first control row.

## §2 Header and products dialog

A slim fixed header sits over the hero: left, the wordmark "NOLA COCOA" in bold white capitals with "Nola" allowed to switch to script violet on light sections; centre or right, three nav items in uppercase 14px — "PRODUCTS", "MEET NOLA", "CONTACT US". Nav links carry an underline that grows from scaleX(0) to scaleX(1) on hover (see §8A row 2). The logo returns the visitor to the top of the page. On narrow screens the nav collapses behind a hamburger that opens an off-canvas panel sliding in from the right (§8A row 23).

Hovering or focusing "PRODUCTS" opens a modal dialog, not a dropdown: a dimmed backdrop, a centred white panel (max-width 960px, radius 24px) headed "Fresh fruit under a chocolate shell", and four range cards in a row — Orchard Bites, Smoothie Drops, Frosted Orchard, Nola Layer Bars — each a labelled placeholder panel with the range name beneath. Cards stagger in (§8A row 17), their pictures fade and scale (§8A row 18), and the whole panel scales/fades in over 320ms (§8A row 16). A round close button labelled for assistive technology "Close products" sits top-right; closing plays the 220ms ease-in exit for panel and backdrop (§8A rows 19–20). The dialog must trap focus while open, close on Escape, and return focus to "PRODUCTS". Clicking a card scrolls to that range's section and closes the dialog.

## §3 Hero

Full-height section on a deep berry-to-violet gradient ground (build value: linear-gradient from `#7b2d8b` to `#f062a4` at 135deg) with six floating fruit placeholder shapes scattered around the edges — raspberry, strawberry, mango slice, cherry pair, banana, blackberry — each a labelled round panel drifting on its own slow loop (§8A row 5). Centre stage: a large product tub placeholder panel, and over it the single `h1`: "NOLA COCOA" in huge white bold capitals on one line, with "my moment" in violet script directly beneath, slightly overlapping. A circular rotating-look badge at upper right reads "AWARD-WINNING TREATS" around a star. Below the headline, a violet pill link "Frosted Orchard" and a white pill button "Explore the flavours" that smooth-scrolls about 2669px down to the Orchard Bites section at desktop height (implement as scrollIntoView with smooth behaviour; the exact pixel distance follows section heights). Hero button and badge lift on hover (§8A rows 3–4). The hero must look complete with no entrance animation: on load and on reload it is simply there, fruit already mid-drift because of negative animation delays.

## §4 Story intro

Light section (`#ffffff`). Eyebrow in slate: "THE AUNT EVERYONE CLAIMS". Heading: "Whatever you call her," followed by three stacked name lines in display type — "AUNT NOLA", "TANTE NOLA", "TETA NOLA" — each in a different accent (violet, berry pink, deep green-black), presenting the joke that every region has its own word for her. Body copy, two short paragraphs: first, that she always kept something sweet in her apron pocket and believed an ordinary afternoon could be rescued by one good bite; second, that the brand bottles that habit — real fruit, proper chocolate, no shortcuts. A text button "Meet Nola" with an arrow links to the story view (§11); its colour, background, and translate shift on hover (§8A row 6). A wide placeholder panel on the right is labelled "PLACEHOLDER — AUNT NOLA PORTRAIT, APRON AND BOWL OF BERRIES". No photograph of a real person is ever used; the portrait stays a labelled panel.

## §5 Flavour-word marquee

A full-bleed band on `#020a0a` carrying one row of large display words separated by berry-pink dots, scrolling sideways in step with page scroll (scroll-driven, two counter-moving tracks; timing not recorded — see §8A row 24). Words in order: "Irresistible", "Smoothie", "Dark", "Fruity", "Fresh", "Melty", "Irresistible", "Crunchy", "Milk", "Healthy", "Natural", "Irresistible", "Crunchy", "Dark", "Milk". Alternate white and outlined text. The band is decorative: mark it aria-hidden and provide the same words once in visually hidden text. It must never cause horizontal page overflow.

## §6 Product ranges

Four full-height sections, one per range, sharing one component pattern. At the top of the group, four category buttons — "Orchard Bites", "Smoothie Drops", "Frosted Orchard", "Nola Layer Bars" — switch which range section is in view, with a row of four dots beneath showing the active range (active dot berry pink, others slate). Each range section contains: an `h2` range name; a one-sentence description; a flavour tab strip (pill tabs, active tab black pill with white text, centred in the strip); a carousel stage showing one large pack placeholder panel flanked by smaller neighbour panels; prev/next round arrow buttons labelled "Previous flavour" and "Next flavour"; and a "Discover …" link to that range's sub-page view (§10). Changing flavour slides the stage (§8A rows 7, 9, 11, 13), cross-fades and rescales the fruit artwork (§8A row 25), and recolours the section ground to a tint of the flavour colour. Tab pills animate their background and transform over 250ms (§8A rows 8, 10, 12; row 14 timing not recorded for the fourth range, reuse 250ms ease). A small scroll-pager of page buttons under the stage jumps between flavour groups (§8A row 15).

Range content (all fictional):

1. **Orchard Bites** — freeze-dried fruit dipped in chocolate. Description: "Real freeze-dried fruit under a chocolate shell — crunchy, bright, and hard to put down." Thirteen flavours: Mango in Milk, Mango in Dark, Pineapple in Milk, Pineapple in White, Cherry in Dark, Cherry in Milk, Raspberry in Dark, Raspberry in White with Pistachio, Banana in Milk, Banana in Dark, Strawberry in Milk, Strawberry in White with Ube, Strawberry in White with Pistachio.
2. **Smoothie Drops** — frozen smoothie drops in a chocolate shell. Description: "Little frozen smoothie drops in a creamy shell — light, chewy, and properly refreshing." Four flavours: Mango and Passionfruit in Milk, Raspberry and Cranberry in Dark, Strawberry and Banana in Milk, Blueberry Cloud in White.
3. **Frosted Orchard** — fresh frozen fruit in chocolate. Description: "Fresh frozen fruit in chocolate — cool, creamy, and full of flavour." Three flavours: Blackberry, Raspberry, Strawberry, each shown in milk chocolate.
4. **Nola Layer Bars** — layered cake bars in chocolate, two bars per pack. Description: "A layered chocolate cake bar — rich, creamy, and made for moments that deserve a little ceremony." Nine flavours: Strawberry Cheesecake, Cappuccino Tiramisu, Brownie with Raspberry, Cream Cake with Blueberries, Spiced Biscuit, Mango Cheesecake, Golden Pistachio, Cherry Brookie, Coconut Toffee.

Each flavour card shows the flavour name, its coating, and three trait chips chosen from: Crunchy, Creamy, Fruity, Frozen, Smooth, Light, Soft, Rich, Cake. No prices, no weights with currency, no buy buttons; the only commerce affordance on the whole site is the footer shop link to https://shop.nolacocoa.example — presented as an external link, never as an on-page store.

## §7 Nature and sourcing

Section on mist `#f8f9fa`. Heading: "Let nature speak for itself". Copy: one paragraph explaining that the brand pairs orchard fruit from nearby growers with fine chocolate made from cacao grown by partner farming communities far to the south, and that bold flavour needs no palm oil and no flavourings pretending to be fruit. A mosaic of six labelled placeholder panels with captions: "Real chocolate, no palm oil, real fruit, natural cultures", "Aerial view of a cacao-growing community", "A freshly harvested cacao pod", "The chocolate village guest lodge", "Chocolate being poured during production", "The Nola Cocoa flagship store". Panels parallax gently against scroll (translateY from -15px to +15px and rotate -2deg to +2deg across the section's scroll progress; §8A row 26). Three stat chips under the mosaic: "100% natural ingredients", "Less than 1% fat in the fruit core", "Packaging 100% recycled and recyclable". These are the only statistics on the page besides the awards in §10 and §11; do not invent more.

## §8 Sweet Moments

Dark section (`#020a0a`), heading "Sweet Moments", copy: "You taste them with your eyes first — now with your hands too." and a large script prompt "TAP TAP". The stage is a photo-play area: moving the pointer across it spawns a trail of small tilted placeholder photo cards that bloom in, hold, then sink and fade over 4200ms (§8A row 27); on touch devices, tapping spawns the same cards, and a "Next photo" button cycles a stacked-card arrangement (front / near / far roles) whose front card re-enters over 340ms (§8A row 28). Cards are labelled "PLACEHOLDER — SWEET MOMENT PHOTO" with a number. The trail must cap the number of live cards so it never janks, must not spawn while the section is off-screen, and must be completely inert under reduced motion, leaving a static grid of three cards.


## §9 Newsletter and footer

Newsletter block on berry pink `#f062a4`: heading "Join the family", copy "Become part of the Nola family. Sweet news, small treats, and first tastes of whatever comes next." An email field with label "Email address", a black pill button "Sign up", helper text "By signing up you agree to the Privacy Policy and Cookie Policy." and "We respect your privacy. No spam, only sweetness." Submitting validates the address in-page and swaps the form for a thank-you line; nothing is sent anywhere. Invalid input shows an inline error in `#dc3545` and moves focus to the field.

Footer on `#020a0a`, white text, four columns: (1) wordmark and the line "Made with love and chocolate", with "love" in violet script; (2) "PRODUCTS" — Orchard Bites, Smoothie Drops, Frosted Orchard, Nola Layer Bars; (3) "HELP" — Contact Us, Meet Nola, Nola Cocoa shop (the external link to https://shop.nolacocoa.example — label it clearly as leaving the site); (4) "NOLA COCOA" city list — Velmara, Ostrelle, Brinwick, Talmera, Norvane, Selwick, Duvalla — all fictional towns, presented as plain text, not links. Below: "Follow us on Instagram and Facebook" with two icon links to https://instagram.nolacocoa.example — and https://facebook.nolacocoa.example — each followed by its network name in text so the address is never sentence-final. A social "bowl" element — a round berry-pink disc that rises and overshoots on hover (§8A row 22) — sits beside the social links; tapping it toggles the disc. Footer links transition colour, background, border, and transform over 180ms (§8A row 21). Bottom row: "© Nola Cocoa, 2026. All rights reserved." plus "Privacy policy" and "Cookie policy" links to https://legal.nolacocoa.example — again never sentence-final. Sister-brand links "Aunt Nola" and "Tante Nola" and a partner link "CLOU Studio" appear in the bottom row, all pointing to .example addresses with trailing words after them.

A cookie banner appears on first load only: "We value your privacy — cookies help us improve the visit, personalise content, and understand traffic. Choosing Accept All consents to that use." Buttons: "Accept all", "Reject analytics", "Customize". Choosing any option dismisses it and leaves a small persistent "Cookie settings" button at bottom-left that reopens it. Store the choice in memory only for the session view; do not use tracking of any kind.

## §10 Range sub-page views

Each range also has a sub-page view (same shell, swapped main content, its own single `h1`):

- **Orchard Bites view** — `h1` "Orchard Bites". Lead: "Freeze-dried pieces of real fruit dipped in chocolate — crunchy outside, naturally fruity inside." Trait chips: Freeze-dried for flavour, Naturally fruity, Crunchy, Light, Crunchy yet creamy. Awards block headed "Award-Winning, Naturally" with the line "The world noticed our treats first — and handed them prizes before the big chains did." Award chips: Best New Brand Award 2025, Great Taste Award 2024, Chocolate Awards 2024, Gold Award 2024. Stat chips: "In over 1500 retailers across 13 countries", plus the §7 stats. The thirteen-flavour tab strip and carousel from §6 repeat here, fully working.
- **Smoothie Drops view** — `h1` "Smoothie Drops". Lead: "Frozen bites of real fruit smoothie — fruity, juicy, and light." Chips: Fruity, Frozen, Smooth. Four flavours as §6.
- **Frosted Orchard view** — `h1` "Frosted Orchard". Lead: "Fresh frozen fruit dipped in chocolate — a juicy, creamy bite that tastes like summer, any time." Chips: Fruity, Frozen, Smooth. Three flavours as §6.
- **Nola Layer Bars view** — `h1` "Nola Layer Bars". Lead: "A layered cake bar in chocolate — creamy, rich, and soft, like a small celebration." Chips: Cake, Creamy, Soft, Rich. Nine flavours as §6, note "2 bars per pack".

Sub-page hero decorations reuse the slow float (7s / 8s / 9s ease-in-out infinite alternate, §8A row 29) and a 36s linear marquee strip may run under the lead (§8A row 30); both were measured in sub-page scope, so apply them only there.

## §11 Story and contact views

**Meet Nola view** — `h1` "Who is Aunt Nola?" Copy beats in order: she is the legendary aunt with a surprise up her sleeve who believed happiness tastes sweet; whatever you call her — auntie, tante, teta, or just Nola — she knows how to make a day better; "The finest chocolate and fresh, local fruit"; "From orchard and farm to bar"; "Great taste, fair, natural"; award chips "Great Taste Award 2024" and "18 awards in 13 countries"; closing block "Find out more about our sister brands" with links "Aunt Nola" and "Tante Nola" to .example addresses followed by trailing words. A simple map-like placeholder panel labelled "PLACEHOLDER — STORE MAP" carries store pins that lift on hover over 180ms (§8A row 31).

**Contact view** — `h1` "Contact" with a prominent second line "Retailers and Business Enquiries". Copy: retailers and business enquiries are welcome; use the form; the team replies as soon as it can; press enquiries should write PRESS in the subject line. A link "Nola Cocoa online store" points to https://shop.nolacocoa.example — labelled as external. Two fictional office blocks: "Nola Cocoa Foods d.o.o., Orchard Lane 5, 2000 Velmara" and "Nola Cocoa Foods GmbH, Market Square 16, 1010 Ostrelle". No email address or phone number is displayed; contact is form-only, matching the reference. Form fields: Name, Email address, Message, and a submit button labelled "Send message". On submit, validate, then replace the form with "Thank you. Your message arrived and the team will reply soon." Nothing leaves the browser.

## §8A Motion Table

Source labels rank evidence: CDP rendered (measured in the rendered page) above CSS measured (declared in stylesheets) above JS literal (constants in scripts) above live impression (seen, not timed). "Not recorded" means no timing evidence exists; do not present a chosen value as measured. Library column names the likely mechanism plus a free alternative; every group lists its reduced-motion fallback.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Source | Library + free alternative | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|---|
| 1 | Hover / focus | All site buttons, transform + background-color + color | Rest → lifted, recoloured | 180ms, delay 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | Plain CSS transitions; no library needed | Instant colour change, no lift |
| 2 | Hover / focus | Header nav link underline, transform scaleX | 0 → 1 | 220ms, delay 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | Plain CSS pseudo-element | Underline appears instantly |
| 3 | Hover / focus | Hero "Explore the flavours" button, transform | Rest → lifted | 180ms, delay 0 | ease | CSS measured | Plain CSS | No lift |
| 4 | Hover / focus | Hero badge and range pill, transform | Rest → lifted | 180ms, delay 0 | ease | CSS measured | Plain CSS | No lift |
| 5 | Ambient, on load | Six hero fruit shapes, transform float loop | Drift up/down and rotate, seamless loop | 6900ms / 7100ms / 7400ms / 8100ms / 8800ms / 9200ms per fruit, negative delays -3200ms / -2500ms / -1800ms / -4700ms / -5100ms / -6400ms so each starts mid-cycle | linear (rendered); easing not stated in the stylesheet longhands | CDP rendered | CSS keyframes; free alternative: WAAPI `element.animate` with negative delay | Fruit static at rest position |
| 6 | Hover / focus | Story "Meet Nola" button, color + background-color + translate | Rest → shifted and recoloured | 180ms, delay 0 | ease | CSS measured | Plain CSS | Instant state change |
| 7 | Next/previous click, tab click | Orchard Bites carousel stage, transform translateX | Current flavour → adjacent flavour | 450ms, delay 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | CSS transform with JS index; free alternative: scroll-snap strip | Instant swap, no slide |
| 8 | Tab click / hover | Orchard Bites flavour tab pill background + button transform | Inactive → black active pill, centred | 250ms, delay 0 | ease | CSS measured | Plain CSS | Instant pill change |
| 9 | Next/previous click | Smoothie Drops carousel stage, transform | Current → adjacent | 450ms, delay 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | As row 7 | Instant swap |
| 10 | Tab click / hover | Smoothie Drops tab pill + button | Inactive → active | 250ms, delay 0 | ease | CSS measured | Plain CSS | Instant |
| 11 | Next/previous click | Frosted Orchard carousel stage, transform | Current → adjacent | 450ms, delay 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | As row 7 | Instant swap |
| 12 | Tab click / hover | Frosted Orchard tab pill + button | Inactive → active | 250ms, delay 0 | ease | CSS measured | Plain CSS | Instant |
| 13 | Next/previous click | Nola Layer Bars carousel stage, transform | Current → adjacent | 450ms, delay 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | As row 7 | Instant swap |
| 14 | Tab click / hover | Nola Layer Bars tab pill + button | Inactive → active | not recorded (reuse 250ms as build choice) | not recorded (reuse ease) | Live impression | Plain CSS | Instant |
| 15 | Click | Product scroll-pager page buttons, transform + background-color | Inactive → active page | 250ms, delay 0 | ease | CDP rendered | Plain CSS | Instant |
| 16 | Hover / focus on PRODUCTS | Dialog panel, opacity + transform | Hidden → shown | 320ms, delay 0, fill both | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | Native dialog element plus CSS keyframes; free alternative: div with focus trap | Panel appears instantly |
| 17 | Dialog open | Four dialog range cards, opacity + transform | Offset and transparent → settled | 500ms, base delay 80ms, stagger 75ms per card | cubic-bezier(0.22, 1, 0.36, 1), fill both | CSS measured | CSS keyframes with per-card delay; free alternative: WAAPI stagger | Cards visible immediately, no stagger |
| 18 | Dialog open | Dialog card pictures, opacity then transform | Transparent → opaque; scaled → rest | Opacity 140ms; transform 180ms | ease; cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | Plain CSS | Instant |
| 19 | Close click / Escape | Dialog panel exit, opacity + transform | Shown → hidden | 220ms, delay 0, fill both | ease-in | CSS measured | CSS keyframes on a closing state class | Instant close |
| 20 | Close click / Escape | Dialog backdrop exit, opacity | Dimmed → clear | 220ms, delay 0, fill both | ease-in | CSS measured | CSS keyframes | Instant |
| 21 | Hover / focus | Footer links, buttons, input: color + background-color + border-color + transform | Rest → highlighted | 180ms, delay 0 | ease | CSS measured (border and colour legs also CDP rendered on the social tap button) | Plain CSS | Instant colour change |
| 22 | Hover / tap | Footer social bowl disc, opacity + transform with overshoot | Resting → risen, slight overshoot past final scale | Opacity 180ms; transform 280ms | ease; cubic-bezier(0.2, 0.9, 0.3, 1.25) | CDP rendered | Plain CSS transition; free alternative: WAAPI | Disc toggles opacity only |
| 23 | Hamburger tap (mobile) | Off-canvas nav panel, transform translateX | Off-screen right → in place | 300ms, delay 0 | ease-in-out | CSS measured | CSS transform; free alternative: native popover | Panel appears instantly |
| 24 | Page scroll | Flavour-word marquee tracks, translateX | Tracks counter-move with scroll progress | not recorded (scroll-driven; no duration exists) | not recorded | JS literal (scroll listener writing a CSS variable) | rAF scroll handler; free alternative: CSS scroll-driven animations where supported | Marquee static, words readable |
| 25 | Flavour change | Fruit artwork group, opacity + scale via WAAPI | Outgoing: opacity to 0 over 160ms ease-in, scale 1 → 0.94 over 160ms; incoming: opacity 0 → 1 over 480ms, scale 0.94 → 1 over 600ms; per-item stagger delay index × 10ms outgoing, index × 28ms incoming | 160ms / 480ms / 600ms as listed | cubic-bezier(0.16, 1, 0.3, 1) incoming; ease-in outgoing | JS literal | Web Animations API; free alternative: CSS classes with transition delays | Instant artwork swap |
| 26 | Page scroll | Nature mosaic panels, transform parallax | translateY -15px → +15px, rotate -2deg → +2deg across section progress | not recorded (scroll-linked, rAF) | linear with scroll | JS literal | IntersectionObserver plus rAF; free alternative: CSS scroll-driven animations | Panels static |
| 27 | Pointer move / tap in Sweet Moments | Trail photo cards, opacity + transform keyframes | Scale 0.16 rotate +16deg, opacity 0 → opacity 1 at 22% scale ×1.08 → hold to 82% → sink 34px, scale ×0.62, rotate -8deg, opacity 0 | 4200ms per card, small spawn delay | cubic-bezier(0.18, 0.86, 0.28, 1), fill forwards | JS literal | WAAPI; free alternative: CSS keyframe class | No trail; static three-card grid |
| 28 | Next photo tap (mobile stack) | Front stacked card, transform | translateY 20px, rotate -9deg from rest, scale 0.96 → rest | 340ms, delay 0 | cubic-bezier(0.2, 0.8, 0.3, 1) | JS literal | WAAPI; free alternative: CSS transition | Instant card change |
| 29 | Ambient, sub-pages | Sub-page hero decorations, transform float alternate | Drift and return | 7000ms / 8000ms / 9000ms, negative delays up to -6400ms | ease-in-out, infinite alternate | CSS measured | CSS keyframes | Static |
| 30 | Ambient, sub-pages | Sub-page marquee strip, translateX | Continuous loop | 36000ms | linear, infinite | CSS measured | CSS keyframes; free alternative: WAAPI | Static strip |
| 31 | Hover / focus | Story-view store pins, transform + background-color | Rest → lifted | 180ms, delay 0 | ease | CSS measured | Plain CSS | Instant |
| 32 | Wheel / touch scroll | Whole-page smooth scrolling | Native scroll eased with inertia | Lerp factor 0.085, wheel multiplier 0.9, touch multiplier 1, touch smoothing off | Exponential smoothing, no fixed duration | JS literal | Lenis-style smooth scroll; free alternative: CSS `scroll-behavior: smooth` for anchor jumps only | Native scrolling, no smoothing |
| 33 | Click "Explore the flavours" | Page scroll to Orchard Bites | Hero → range section (about 2669px at desktop) | not recorded | not recorded | Live impression | scrollIntoView smooth; free alternative: anchor jump | Instant jump |
| 34 | First load | Cookie banner entrance | Hidden → shown | not recorded | not recorded | Live impression | Plain CSS | Appears instantly |
| 35 | Category button click | Range group switch plus active dot | Previous range → chosen range, dot recolours | not recorded (dot colour follows the 250ms tab timing as build choice) | not recorded | Live impression | JS class toggle plus CSS | Instant switch |

General motion system to keep consistent: 180ms cubic-bezier(0.22, 1, 0.36, 1) for buttons and hovers, 250ms ease for tabs and pagers, 450ms cubic-bezier(0.22, 1, 0.36, 1) for carousel slides, on top of a 150ms ease-in-out utility base. No intro or splash sequence exists; the hero is present immediately. Scroll-snap settles the page on whole sections, so some single-page scrolls appear to stay inside the product group — that is intended behaviour, not a bug.

## Responsive

- At 390px wide the hero `h1` renders at 27.85px, the page must not scroll horizontally (scroll width equals viewport width), and total page height is roughly 5974px with sections stacking in the same order.
- Breakpoints: below 992px the dialog cards go two-by-two and the footer columns stack two-up; below 576px the marquee switches to its mobile track behaviour, range sections stack heading, tabs, then stage, the tab strip scrolls horizontally with the active pill centred, and the Sweet Moments stage becomes the tap-to-advance card stack of §8A row 28.
- The off-canvas nav (row 23) replaces the header links below 768px; the products dialog becomes a bottom sheet style panel on mobile (its mobile entrance timing was not separately recorded for this rebuild; reuse the 320ms desktop entrance).
- Touch targets at least 44px; carousel arrows remain reachable without covering the pack panel; placeholder labels stay legible at 12px minimum.
- Fluid type via clamp between the mobile and desktop sizes in §1; never let the script word wrap away from its headline.

## What does not exist

No shop, cart, checkout, prices, currency, discount codes, accounts, sign-in, search, booking, reservations, blog, news list, FAQ accordion (none exists anywhere on the site), reviews, ratings, live chat, video player, audio, map embed, real photography, real email address, real phone number, or real postal address. The only commerce path is the external shop link. No intro splash, no preloader, no age gate. Do not add any of these, even as decoration.

## Build

Deliver one self-contained HTML document: header, dialog, hero, story intro, marquee, four range sections, nature, Sweet Moments, newsletter, footer, cookie banner, and the six sub-page views (four ranges, story, contact) swapped in place of the home main content with the URL hash updated and focus moved to the view heading. Implement carousels with an index per range, wrap-around prev/next, tab click selection, arrow-key support on the tab strip, and aria-live announcements of the selected flavour. Implement the dialog with the native dialog element if available, falling back to a focus-trapped div. Implement smooth scrolling with a small lerp-based scroller matching row 32, disabled under reduced motion and on touch. Implement the marquee and parallax with one shared rAF loop gated by IntersectionObserver so off-screen sections cost nothing. Implement the Sweet Moments trail with WAAPI, a live-card cap, and pointer events throttled by distance. All placeholder panels are divs with role img and an aria-label matching their visible label. Keep total script modest and dependency-free; no external requests of any kind.

## Verify

Before calling the build done, check each item and fix failures rather than noting them:

1. Exactly one `h1` in the home view and in each sub-page view; heading levels never skip.
2. Hero fruit loops run at 6900–9200ms with negative delays, so fruit is mid-drift on first paint; no entrance animation anywhere.
3. Hovering PRODUCTS opens the dialog; cards stagger 80ms plus 75ms each; Escape closes with the 220ms exit; focus returns to PRODUCTS.
4. Every carousel advances and wraps; tabs select, centre, and announce; the stage slide is 450ms and the artwork cross-fade matches row 25 values.
5. Category buttons switch ranges and move the active dot; "Explore the flavours" lands on Orchard Bites.
6. Marquee words match §5 order and move with scroll without horizontal overflow; parallax panels stay within their mosaic cells.
7. Sweet Moments trail spawns, caps, and cleans up its cards; the mobile stack advances on tap; both are inert under reduced motion.
8. Newsletter and contact forms validate, error accessibly, and show their thank-you states without sending anything.
9. Cookie banner shows once, dismisses via any button, and reopens from Cookie settings.
10. No price, currency symbol, real contact detail, external asset, or feature from "What does not exist" appears anywhere; every outbound link ends in .example and is never sentence-final.
11. At 390px wide there is no horizontal scroll, the `h1` is about 27.85px, and the off-canvas nav opens and closes by keyboard.
12. With `prefers-reduced-motion: reduce`, every §8A fallback holds: no float, no trail, no smoothing, instant swaps.
