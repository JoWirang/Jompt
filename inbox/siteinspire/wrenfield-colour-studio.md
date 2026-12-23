---
title: Wrenfield Colour Studio
sourceUrl: https://www.ambermiro.com/
siteType: E-commerce
author: tole
tags: artist shop, paintings, prints, pattern goods, editorial commerce
---

# Wrenfield Colour Studio

## Role

You are a front-end builder recreating, from this specification alone, the homepage of a one-painter art shop: original paintings, made-to-order prints and canvases, and a pattern-goods range (tea towels, clutches, journals, tumblers) sold from a single warm, editorial storefront. Everything named here is fictional — the painter, the studio, every product, price, place and line of copy. Build a faithful structural and visual replica of the described page, not a copy of any real shop's assets or wording.

## Goal

A visitor should understand within one screen that a single painter sells hand-painted originals and prints, feel the warmth of layered colour on cream paper, and be able to move into three buying routes — originals, prints, pattern goods — plus commissions and workshops. The page must feel like a gallery that happens to have a till: generous whitespace, large serif headlines with italic accents, full-bleed image bands, quiet product cards, and motion that is slow, soft and painterly rather than snappy.

## Rules

- Use only the fictional names, products, prices and copy given in this specification. Invent nothing that resembles a real brand, person, domain or social handle.
- Every image is a labelled placeholder box (for example "[Placeholder: rotating hero painting, coral florals on cream]") with the stated aspect ratio and object-fit behaviour; never hotlink or generate real artwork.
- Colours: use only the measured hex values listed in §1, at most the seven distinct values given. Do not introduce additional hex colours anywhere.
- Type by character only: an elegant high-contrast serif for display and a humanist sans for body and labels. Do not name or load any proprietary font.
- Links and emails use .example addresses only (for example hello@wrenfield-colour.example). Never use a real domain.
- No cookie banner, consent bar, chat widget, exit popup or newsletter modal is replicated, even if such furniture is common on shops of this kind.
- Motion timings come only from the §8A table. Anything marked "not recorded" must be built without inventing a millisecond value — use a plain state change or omit the effect.
- Respect prefers-reduced-motion: every animation and transition named in §8A switches off under that media query, and rotating hero panels freeze on their first image.

# Replica Specification

## §1 Palette and type

Measured palette (seven distinct values, homepage only): paper cream #FBF3EE as the page ground; near-white paper #FFFDFB for header, cards and light sections; warm blush #F9DEDA for image wells and the statement band; coral rose #E5556F as the single action colour (buttons, italic headline accents, links); deep rose #B8324E for action hover; plum-brown #6E2B45 for the newsletter band; ink #1B1B1B for text and hairline-strong borders. Softer text tones, hairlines and peach tints exist in the original but are described here in words only — muted mauve-grey body copy, pale blush hairlines, peach-cream italic accents on the dark band — so no further hex values are introduced.

Type: display serif, regular weight (400) with occasional medium (500), tight line-height around 1.05–1.15, slight negative letter-spacing on large headlines, and italic serif used as the accent voice inside headlines (often in coral). Body sans at 15–17px with 1.6–1.7 line-height. Eyebrows and labels are sans, 11–12px, uppercase, letter-spacing roughly 0.16–0.18em, semibold. Headline scale is fluid: hero clamp(38px, 5vw, 64px); section heads clamp(28px, 3vw, 44px) to clamp(30px, 3.6vw, 46px); statement clamp(30px, 4vw, 50px). Product titles are serif around 19–21px in the carousel; service titles serif 26px. Corners are essentially square — imagery, cards, inputs and buttons have no meaningful radius; the only circles are the 48px carousel arrow buttons (50% radius). Shadows are rare and soft, appearing mainly under hovered product imagery and solid buttons.

## §2 Announcement bar and header

A slim announcement strip sits above the header: centred small sans text, "New paintings and studio notes, delivered to your inbox." with an underlined "Sign up →" link, on the cream ground. Below it a sticky header on near-white paper with a pale blush bottom hairline, 84px tall on desktop, laid out as three columns: navigation left ("Originals", "Prints", "Pattern Shop", "About"), the fictional wordmark "Wrenfield Colour" centred in serif, and utilities right ("Search", "Account", "Cart (0)"). Nav links are small uppercase-tracked sans; hover colour change is recorded in §8A. The header sticks to the top while scrolling (position sticky, high z-index). On narrow screens it reflows to two rows — wordmark and cart on the first row, navigation spanning the second — with auto height and 14px vertical padding.

## §3 Hero: rotating scenes and centred headline

The hero opens with a full-bleed diptych: two side-by-side image panels, no gap, each aspect-ratio 4/3 on desktop, warm blush behind the imagery. Each panel is a rotating stack of three placeholder paintings cross-fading on a slow 30-second cycle, the two panels offset from each other so they never change at the same moment (delays and keyframe percentages in §8A). Panels are links into the shop. Under the diptych, a centred headline block on near-white paper with 64px top and 80px bottom padding: an eyebrow "Original paintings · The North Coast", then the serif H1 "Hand-painted colour for the rooms you love most." with an italic accent word, max-width about 22ch, then a lede paragraph (max 60ch, 17px, muted) introducing the fictional painter June Wrenfield and her florals, marshes and abstracts, each original signed and one of a kind. Two buttons sit in a centred wrapping row with 12px gap: a solid coral "Shop original paintings" and an outlined "Explore prints". Buttons are rectangular, uppercase-tracked small sans, and lift 1px on hover with a soft coral shadow (§8A).

## §4 Pattern Shop carousel

First commerce section, on paper cream, 88px top / 80px bottom padding. Header row: left, an eyebrow "The Pattern Shop", a serif H2 "Painted patterns, made to be used every day." with italic coral accent, and a 16px sub-paragraph (max 520px); right, a "Shop all patterns" arrow link and two 48px circular outline arrow buttons (previous/next) with 18px arrow glyphs. The track is a horizontally scrolling, snap-aligned row (scroll-snap x mandatory, hidden scrollbar, contained overscroll) of product cards: card width is computed so about 4.3 cards show on desktop inside a 1320px measure with 28px gaps and fluid side gutters, the partial card inviting scroll. Twelve fictional products, each a square-ish image placeholder, serif title and price: "Marigold Drift Tea Towel — $31", "Indigo Lattice Wristlet Clutch — $64", "Harbour Houses Straw Tumbler, 20 oz — $42", "Swallowtail Hardcover Journal — $29", "Cottage Garden Mini Clutch — $43", "Bluebell Trellis Tea Towel — $31", "Marigold Drift Personalised Notebook — $41", "Petal Sketch Wristlet Clutch — $62", "Swallowtail Straw Tumbler, 20 oz — $42", "Harbour Houses Mini Clutch — $43", "Indigo Lattice Hardcover Journal — $29", "Cottage Garden Personalised Notebook — $41". Cards lift 6px on hover, image scales to 1.04 (a second image, where present, to 1.06), title turns coral, and a soft shadow blooms under the image — timings in §8A. Beneath the track a 1px progress hairline with a 25%-wide ink segment that translates with scroll position (200ms linear). Arrow buttons fill ink with paper-coloured glyph on hover; disabled arrows drop to 25% opacity; focus rings are 2px coral with 3px offset.

## §5 Newest series: four originals

A cream section presenting the newest series: eyebrow "The newest series", serif H2 "Saltmarsh + Lilac. Four originals on paper, each one of a kind." and a short line about watercolour and acrylic, signed, dated and ready to ship. Below, a four-up grid of product cards (collapsing as space narrows) with fictional works: "Morning Saltmarsh — $680", "Evening Saltmarsh — Sold", "Lilac Field, Horizontal — $680", "Lilac Field, Vertical — $640", each captioned with medium and size ("Watercolour and acrylic, 11 × 14 in", one "framed", the last "9 × 12 in"). Sold works show a "Sold" tag instead of a price. Card behaviour matches §4: hover lift, image zoom, title colour change. Cards enter with the scroll-reveal described in §8A, staggered by column.

## §6 Ways to bring the work home

A three-route section headed by a centred minimal serif H2, "Ways to bring my work home". Three service cards in a row, each a wide image placeholder, a serif H3 at 26px, a 15px muted one-sentence description, and a bottom-aligned uppercase arrow link: "Original Paintings" ("One-of-a-kind paintings, signed and dated, in watercolour on paper and acrylic on canvas, painted by hand and carefully shipped to you." — "Shop originals"), "Prints + Canvas" ("Fine art prints from $27 and framed canvases ready to hang, each made to order so the colour stays true to the original." — "Shop prints"), and "The Pattern Shop" ("My painted patterns on notebooks, journals, tumblers, clutches and tea towels. Made to order and easy to gift." — "Shop patterns"). Card image zooms to 1.04 over 1000ms and the title turns coral over 250ms on hover; arrow links widen their gap to 12px and turn coral over 250ms (§8A). The grid stacks on narrow screens.

## §7 Statement band and lifestyle grid

A warm-blush statement band, 96px vertical padding: centred serif H2 (clamp(30px, 4vw, 50px), max 28ch) "Colour has a way of changing a room." with italic accent, followed by a lifestyle grid of six room-scene placeholder images, three columns with 16px gaps, each cell 4/5 aspect with cover fit on a paper-coloured well. Cell images zoom to 1.05 over 1000ms on hover (§8A). A centred footnote line (14px, muted) invites owners to tag the fictional handle "@wrenfield.colour", rendered as a coral underlined link. The grid drops to two columns, then one, as width narrows; band padding drops to 64px on mobile.

## §8 Meet the artist

A slim story section, 80px vertical padding, two columns (image 1fr, copy 1.1fr, no gap): a tall rotating portrait placeholder: two stacked images of the fictional painter cross-fading on a 14-second cycle (two frames at 7 seconds each, §8A), then copy padded 0 64px, max 540px — eyebrow "Meet the artist", serif H2 at 38px "Painting the colour I find in everyday places.", two 16px paragraphs (1.65 line-height) about a river at golden hour, a salt marsh at dawn and a garden in full bloom, and an "About June" arrow link. The whole block scroll-reveals as one unit (§8A). On mobile it stacks, copy padding becomes 48px 32px.

## §9 Work with me: commissions and workshops

On cream, 96px padding, centred head: eyebrow "Work with me", serif H2 clamp(30px, 3.6vw, 46px) "Beyond the gallery, made together." with coral italic accent, and a centred intro paragraph (max 52ch). Below, a two-column grid (40px gap) of service cards, each a wide image placeholder, a small uppercase kicker ("Commissions" / "Workshops"), serif H3 at 26px ("A painting made for you" / "Paint with me"), 15px muted paragraph, and a bottom-aligned uppercase arrow link ("Start a commission" / "Plan a workshop"). Card image zooms to 1.04 over 1000ms and the title turns coral over 250ms on hover. Mobile: single column, 28px gap, 64px section padding.

## §10 Wave ticker

A full-width band on near-white paper, 56px vertical padding, hairlines top and bottom, containing a 200%-wide stage that scrolls −50% over 42 seconds linear, pausing on hover. The stage carries one repeated line of large sans text (60px, weight 500, peach tint) set along a gentle wave: "Painted by hand on the North Coast · Every original signed and one of a kind ~" repeated to fill the width. Mobile: 140px stage height, 42px text, 32px padding. Reduced motion freezes the stage.

## §11 Newsletter and footer

Newsletter band on plum-brown #6E2B45, centred, 80px padding: serif H2 clamp(28px, 3vw, 40px) in paper colour, "New paintings, straight to your inbox." with peach italic accent; a muted paper paragraph (max 480px); and a joined form (max 480px) — transparent email input with a translucent paper border (no right border), 14px/18px padding, placeholder in faded paper, beside a paper-coloured "Subscribe" button in 12px uppercase-tracked semibold that turns coral on hover. Footer on cream: a short brand line ("Original paintings, canvases and home goods by June Wrenfield. Painted by hand on the North Coast."), then link columns "Shop" (Originals, Prints, Canvas, Pattern Shop), "Studio" (About June, Workshops, Get in Touch, Instagram), "Care" (Contact, Search, Your Privacy Choices), and a legal row with fictional copyright, Privacy / Refund / Terms / Shipping policy links and a contact email hello@wrenfield-colour.example. Footer text is 14px muted sans with serif column heads.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured from the homepage's own styles unless marked not recorded. The shared easing is cubic-bezier(.2, .6, .2, 1) unless stated linear.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Load | Hero scene images (3 per panel, stacked) | Cross-fade rotation, opacity 1 to 33%, 0 at 40–93%, back at 100%; panels offset by negative delays (−5s/−15s/−25s vs 0s/10s/20s) | 30000ms cycle, infinite |
| Load | Hero imagery (single-image variant) | Settle from scale 1.03, opacity 0 to scale 1, opacity 1 | 1100ms |
| Load | Product tag/badge | Rise from translateY(−4px) scale(.94), opacity 0 to rest | 550ms |
| Scroll into view (12% visible, −40px bottom margin) | Product cards, section heads, story grid, pattern feature grid, trust grid, quicklink row | Fade in while rising translateY(18px) to 0; card stagger delays 80ms / 160ms / 240ms by column | 800ms, delays as stated |
| Hover | Product card | Lift translateY(−6px); image shadow blooms | 450ms |
| Hover | Product card image | Scale to 1.04 (secondary image 1.06), opacity cross-fade | 900ms transform, 450ms opacity |
| Hover | Product card / service card title | Colour to coral | 250ms |
| Hover | Lifestyle grid cell image | Scale to 1.05 | 1000ms |
| Hover | Service card image | Scale to 1.04 | 1000ms |
| Continuous | Story portrait (2 stacked images) | Cross-fade rotation, 7s per frame | 14000ms cycle, infinite |
| Hover | Button | Background/border/colour change, lift translateY(−1px), shadow | 250ms, shadow 350ms |
| Hover | Arrow link | Gap widens 8px to 12px, colour to coral | 250ms |
| Hover | Carousel arrow button | Fill ink, glyph to paper; disabled at 25% opacity | 250ms |
| Scroll (carousel track) | Progress segment | TranslateX follows scroll fraction, linear | 200ms |
| Continuous | Wave ticker stage | TranslateX 0 to −50%, linear, pauses on hover | 42000ms cycle, infinite |
| Hover | Nav / footer links | Colour change | 250ms |
| Click | Carousel arrows scrolling the track | Smooth-scroll behaviour | not recorded |
| Load | Announcement bar entrance | Any entrance animation | not recorded |

Reduced motion: all of the above transitions and animations are disabled, transforms removed, hero and portrait rotation frozen on the first image, ticker stopped, and scroll-reveal targets are shown immediately (the reveal script also checks the preference before observing).

## Responsive

Breakpoints measured at 980px, 900px, 720px and 560px. At 980px and below the hero diptych becomes one column (second scene hidden in the narrowest treatment, panel aspect 4/5 then 3/2), multi-column grids begin collapsing, and the header reflows to its two-row form. The pattern carousel tightens: 900px gives 20px gaps, 24px gutters and cards sized for about 2.4 across with 64px/56px section padding; 720px gives 16px gaps and 66vw cards, the carousel head stacks vertically, arrow buttons disappear (swipe only), card titles drop to 19px and the progress segment loses its transition. Statement padding drops to 64px, story stacks with 48px/32px copy padding, work-with-me stacks to one column, the lifestyle grid drops three → two → one columns, and the wave ticker shrinks as described in §10. Fluid type via clamp() carries headlines between breakpoints; body text stays 15–17px. Nothing is hidden except the second hero scene and carousel arrows at small widths; cart, search and account remain reachable in the header.

## What does not exist

No cookie or consent banner, no chat widget, no exit-intent or discount popup, no countdown timer, no star-rating badges on cards, no quick-add buttons on the homepage cards, no mega-menu, no dark mode toggle, no currency or language switcher in the header, no video hero, no parallax scrolling, no sticky add-to-cart bar, and no blog or journal section on this page. Prices show no strikethrough compare-at values. The newsletter is a plain inline form, never a modal.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script) with the sections in order: announcement bar, sticky header, hero diptych plus centred headline, pattern carousel, newest series grid, three-route tiles, statement band with lifestyle grid, story, work-with-me, wave ticker, newsletter, footer. Implement the carousel as a native overflow-x scroll-snap track with arrow buttons scrolling by one card width and a progress segment updated on scroll; implement scroll-reveal with an intersection observer at threshold 0.12 and root margin "0px 0px -40px 0px", adding the revealed class once and unobserving, with column-based stagger delays, and skip observing entirely under reduced motion. Hero rotation is pure CSS keyframes with the stated delays. All imagery is labelled placeholder boxes with the stated aspect ratios and cover fit. Keep the palette to the seven hex values in §1 and type to generic serif/sans stacks by character.

## Verify

Check at 1440×900 and 390×844: header sticks and reflows; hero panels cross-fade on the 30s cycle without synchronising; carousel snaps, arrows disable at the ends, progress segment tracks scroll, and a partial card peeks on desktop; cards lift and zoom on hover with the §8A timings; reveal fires once per block at 12% visibility with stagger; wave ticker loops seamlessly and pauses on hover; lifestyle cells zoom on hover; newsletter form joins input and button with no gap; no horizontal page scroll at either width; reduced-motion emulation freezes rotation, ticker and reveals; focus rings are visible on arrows, links and inputs; and a text search of the built page finds no real brand names, no non-.example addresses, and no hex values beyond the seven listed.
