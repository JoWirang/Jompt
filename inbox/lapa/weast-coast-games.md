---
title: Bramblewick Tabletop Studio
sourceUrl: https://weastcoast.games/
siteType: Games & Sports
author: agot
tags: tabletop games, dark editorial shop, oversized type, cart drawer, dice animation
---

# Bramblewick Tabletop Studio

## Role

You are a senior front-end engineer and visual designer building a complete, production-quality single-page storefront for a fictional independent tabletop-game studio. You work from the measured specification below, not from generic e-commerce templates. Every colour, size, spacing value, timing, and easing curve in this brief is deliberate: implement it exactly, and where a value is labelled as measured, treat it as the target rather than an approximation to be rounded toward a framework default.

## Goal

Build one long, dark, editorial homepage that sells four small-box card and tile games through atmosphere first and commerce second. The page opens with a thin ruled header, a manifesto sentence set at poster size, four full-bleed illustrated game banners, a three-column shop grid, a three-column praise wall, and a split footer with a newsletter form. Two pieces of chrome float above the page: a cart drawer that slides in from the right edge, and a newsletter card that rises from the bottom-left corner shortly after arrival. A small four-frame dice mark animates on hover. The finished page must feel like a printed poster that happens to have a working basket, not like a software dashboard.

## Rules

- Use only the fictional brand, game names, quotations, and copy supplied in this brief. Do not invent prices, discounts, star ratings, review counts, shipping promises, or stock states; where commerce data would normally appear, use clearly labelled placeholders such as [price placeholder] and [packshot placeholder].
- No currency symbols or currency codes anywhere, no telephone numbers, and no real postal addresses. The only contact address is hello@bramblewick.example, always followed by further text in the same sentence so it never ends a sentence.
- All artwork is placeholder illustration: labelled panels with a short art-direction note inside, for example [illustration placeholder: foxes circling a lantern]. Never hotlink stock photography and never reproduce any real product art.
- Keep the palette to the measured near-black and warm off-white, with black overlays for legibility on banners. Do not introduce a bright brand accent colour for buttons or links; the design is monochrome by intent.
- Motion is restrained and mechanical: slide, fade, and a stepped four-frame dice cycle. No parallax, no scroll-jacking, no entrance choreography beyond the two floating panels, and no hover lift shadows.
- Respect prefers-reduced-motion by disabling the dice cycle, the disabled-button pulse, and both panel slides, while keeping every control fully operable.
- The cart and newsletter must work as real interface states with keyboard support, visible focus, Escape to close the drawer, and aria-expanded / aria-hidden kept in sync. A purely decorative mock is not acceptable.
- Semantic landmarks are required: header, nav, main, section with labelled headings, footer, and a complementary region for the cart drawer. Heading order must stay logical even though the visual sizes are extreme.

# Replica Specification

## §1 Palette and type

Measured palette (CSS-measured from the stylesheet custom utilities):

- Page background and panel background: #151616, a green-leaning near-black. This is the dominant surface; the whole page sits on it.
- Primary text, borders, rules, and icon strokes: #ffffeb, a warm ivory rather than pure white. Every hairline on the page is this colour at full opacity, 1px.
- Pure black #000000 appears only as a translucent scrim behind pill buttons on illustrated banners, at 30 percent opacity, and inside artwork placeholders.
- Disabled and secondary text may step down to a muted grey, but body copy never drops below the ivory on #151616 pairing, which carries the contrast for the whole design.
- A single stray pink, #fd57a7, exists in a seasonal announcement style; do not build a system around it. If an announcement bar is included, keep it ivory on #151616 like everything else.

Type system (CSS-measured):

- Display face: a characterful serif with soft, slightly irregular terminals, used for game titles, the cart heading, section kickers, and footer headings, always uppercase, always normal weight, never bold. Free alternative: Fraunces at optical size with weight 400, or EB Garamond if a quieter tone is preferred. Letter-spacing stays at 0; the size does the work.
- Text face: a neutral grotesque sans for navigation, manifesto, body copy, and buttons, weight 500 as the page default and 300 for the manifesto. Free alternative: Inter or Archivo.
- Manifesto and game-title size ladder: 24px at the smallest width, 6vw on extra-small screens, 4.75vw from the small breakpoint, and a hard cap of 60px (3.75rem) at extra-large widths, line-height exactly 1.0. This fluid ladder is the signature of the page; do not replace it with a fixed clamp that changes the mid-range behaviour.
- Secondary sizes: 20px (1.25rem) for navigation-adjacent text, pill labels, and footer headings; 24px (1.5rem) for large pill labels; 30px (1.875rem) for the largest pill labels and mid headings; 18px (1.125rem) for banner taglines and praise quotes on medium screens; 36px (2.25rem) for the empty-cart heading; 14px and 12px only inside small print.
- Uppercase is applied to game titles, pill labels, the shop heading, the praise heading, and footer headings. The manifesto and praise quotations stay in sentence case.

Layout constants (CSS-measured):

- Page gutter: 24px on both sides at every width, applied to the root element, so even full-bleed banners respect the gutter and never touch the viewport edge.
- Content column: maximum width 1536px, centred, for header and footer; main sections run the full guttered width.
- Hairline system: 1px ivory borders under the header, under the manifesto, under the shop heading, above and below the footer wordmark band, between praise columns on large screens, and around both floating panels. Corners are square everywhere except the pill buttons (fully rounded) and the top corners of the newsletter card (24px radius).

## §2 Header

A ruled masthead, maximum width 1536px, centred, padding-top 24px on mobile and 40px from the medium breakpoint, padding-bottom 8px, margin-bottom 24px from medium up, with a 1px ivory bottom border. On the left sits the wordmark: an inline SVG logotype in ivory, aspect ratio roughly 8.6 to 1, 192px wide and 24px tall on small screens, shrinking to 144px by 16px at medium, returning to 192px by 24px at large. The wordmark is the page h1 for accessibility, with visually hidden text naming the studio, and it links home.

Navigation is deliberately plain text, no pills, no underlines: Shop, About the Studio, and Stockists, stacked as block items from the medium breakpoint and inline with 16px right margins below it. At the right end of the header row sit two 20px square icon links, a social icon and a basket icon, the basket carrying a small count badge that starts at 0 and updates when items are added. Icons are ivory line SVGs, stroke-based, no fill. There is no sticky behaviour: the header scrolls away and nothing replaces it. Do not add a search field, an account link, or a promotional bar above the header; the measured page has none of these in the masthead itself, although a slim seasonal shipping note may sit directly under the header as plain 14px text when the fictional studio needs one.

## §3 Manifesto

Immediately below the header, a single left-aligned statement at the full display size ladder, weight 300, line-height 1.0, with the studio name and two or three key nouns switched into the display serif at normal weight for contrast inside the sentence. Suggested fictional copy: BRAMBLEWICK makes small, beautiful games about foxes, weather, and friendly betrayal, with lush illustration, sturdy components, and rules you can teach in five minutes. The block carries right padding of 12vw at extra-large widths and 384px at the widest breakpoint so the text column never runs the full measure, padding-bottom 48px from medium up, and a 1px ivory bottom border. No button, no image, no eyebrow label: the sentence is the hero. Keep the strong elements in the serif exactly as specified; that mixed-type texture is the brand voice.

## §4 Game banners

Four stacked banner links, section padding-top 24px, each banner separated by 24px of vertical space. Each banner is one large anchor containing, in order: a tagline line at 18px rising to 20px on large screens with 4px to 8px of space below it; the game title in the display serif, uppercase, at the full size ladder with line-height 1.0 and 16px below; and a pill label reading Learn More. The whole banner sits over a full-bleed illustrated background panel, background-size cover, centred, with the text block padded inside it so copy never touches the artwork edge. Use these fictional games and taglines, each with its own labelled illustration placeholder and art direction:

- Tagline: Card combos and cheerful chaos. Title: Bramble Foxes. Art direction: two foxes trading playing cards under a paper moon.
- Tagline: Steal the orchard, keep your friends. Title: Orchard Thieves. Art direction: a ladder, a basket of plums, and one very smug badger.
- Tagline: Befriend a rival, then outwit them. Title: Serpent Season. Art direction: green snakes braided into a wreath over dark water.
- Tagline: Two players, one well, no mercy. Title: The Dry Well. Art direction: a desert well, two buckets, and a long shadow.

The pill label is an inline-flex element with an 8px gap for a small arrow glyph, uppercase, 1px ivory border, fully rounded corners, padding 4px vertical and 16px horizontal, background black at 30 percent opacity so it stays legible over art, font-size 20px rising to 24px on large screens and 30px at the widest breakpoint. The pill is a label inside the anchor, not a nested button. Hovering a banner may brighten the artwork slightly through the placeholder panel only; do not scale the banner, move the text, or animate the pill, because no such motion was measured.

## §5 Shop grid

A second manifesto-style heading block repeats the display treatment: the words Shop all games in sentence case at the size ladder, weight 300 with the serif switch on the final word, vertical padding 24px, right padding 12vw at extra-large, and a 1px ivory bottom border. Below it, section padding-top 24px rising to 32px on large screens, a grid that is one column on phones and three columns from the small breakpoint, gap 32px on mobile, 24px on small, 32px on large.

Four product cards, each a link wrapping a packshot placeholder panel, then a row with the game name left and an add button right. Names are display serif, uppercase, 20px on mobile, 18px on small, 20px on medium, 24px on large. The four cards are Serpent Season, described as a tactical tile-laying duel; The Dry Well, a two-player desert card duel; Bramble Foxes, a set-collecting card game about polite theft; and The Whole Orchard, the complete bundle of all the card games in one box, which is where Orchard Thieves is sold. Each card shows a [price placeholder] line under the descriptor. The add button is a 32px square, flex-centred, containing a plus glyph, with the hover and disabled motion specified in §8A. Clicking it must not navigate; it adds the item, increments the header count, and opens the cart drawer.

## §6 Praise wall

A third display heading, Praise for our games, same ladder and borders, then a section with vertical padding 24px rising to 32px, which becomes a three-column grid on large screens with 1px ivory dividers between columns. Each of the three quotations is a full-height flex column, space-between, gap 16px rising to 24px, horizontal padding 40px on large screens except the first column which has no left padding, and 32px bottom margin on mobile. The quote text is 18px from the medium breakpoint, preceded by a decorative rule: a 32px wide, 2px tall ivory bar positioned at the left, with the quote block padded 48px from the left so the bar sits in the margin. Attribution sits at the bottom of each column: an invented first name and surname, then a role line such as Tabletop forum member. Write three fresh fictional quotations about teaching the games to sceptical relatives, the mischief-to-rules ratio, and two-player depth; keep each under thirty words and never attribute words to any real person.

## §7 Footer and newsletter

Footer maximum width 1536px, centred, padding-bottom 24px. At its top, a full-width wordmark band: a block link with vertical margin 24px, vertical padding 24px, and 1px ivory borders top and bottom, containing the logotype at large scale. Below, a two-column split from the small breakpoint with a 32px gap: the left half holds a Stay Updated heading in display serif uppercase at 20px, one sentence of copy, and an email form with a text input and a submit button positioned in a 48px wide zone at the right edge of the field; the left half is separated from the right by a 1px ivory right border and 32px of right padding. The right half holds a wrapping row of plain links with 16px gaps: Contact, Stockists, Questions, Returns and Refunds, Terms and Privacy. A final line, right-aligned, 1px ivory top border, margin-top 24px, padding-top 16px, carries the copyright line with the fictional studio name and the current year. Submitting the form swaps the form area to a thank-you message in place; no page reload, no modal.

The floating newsletter card is separate from the footer form: fixed at left 24px, bottom animated as specified in §8A, maximum width 384px, background #151616, padding 24px with 64px top padding, 1px ivory border with no bottom border, top corners rounded at 24px, z-index above page content. It contains a close button, 16px square, absolute at top 24px and left 24px; a Stay Updated heading; one sentence promising first word of future releases; and the same email form pattern as the footer. A second, similar card for the thank-you state sits at left 48px with larger bottom padding and a slower slide, shown after a successful signup and auto-hidden after a few seconds. Both cards must be dismissible and must remember dismissal for a day using local storage, matching the measured behaviour described in §8A.

## §8 Cart drawer

The cart is a fixed panel anchored to the right edge: width 90vw, maximum width 400px, full height, background #151616, padding 24px, 1px ivory left border, z-index above everything except its own close control, internally scrollable. Inside, a header row with the word Cart in bold uppercase 20px and a 16px close button; below, either the empty state, a centred block with 96px vertical padding, an empty-cart heading in display serif uppercase at 36px, and one playful sentence inviting the visitor to fetch some games, or the list of added items with quantity controls and remove buttons. Quantity changes are debounced before totals update, per §8A. The drawer opens from the header basket icon and automatically after an add-to-cart click; it closes from its close button, from the Escape key, and from clicking a remove control only insofar as the item leaves the list. Focus moves into the drawer on open and returns to the opener on close.

## §8A Motion Table

Evidence labels: CDP means the animation was recorded by the browser Animation domain during capture; CSS means the value was measured in the stylesheet; JS means the value was read in the site script. Where rendered easing differs from declared easing, both are given and the rendered value governs the replica.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 1 | Hover or an animated class on the dice mark (CDP, interact variant; CSS declared) | Four stacked dice frames, opacity | Frame one visible 0 to 24 percent then hidden; frame two visible 25 to 49 percent; frame three 50 to 74 percent; frame four 75 to 100 percent | 1000ms per cycle, delay 0ms, no stagger, infinite iterations | Declared cubic-bezier(1, -1, 0, 2); rendered easing reported as linear because the keyframes are stepped opacity holds, so implement stepped holds, not a smooth fade | None; runs in place wherever the mark sits | Plain CSS keyframes; free alternative is the same CSS, no library needed | Show frame one statically, no cycling |
| 2 | Page load, 500ms after DOMContentLoaded, if not dismissed within the previous day (CDP; JS timer) | Newsletter card, bottom | bottom -300px to 0px | 300ms, delay governed by the 500ms script timer, no stagger | ease-out, cubic-bezier(0, 0, 0.2, 1), rendered and declared agree | Fixed panel; page scroll does not affect it | CSS transition on bottom plus a small script; free alternative is transform translateY with the same timing | Card appears in place with no slide |
| 3 | Close button on the newsletter card (JS; CSS transition) | Newsletter card, bottom | bottom 0px to -300px, and the dismissal timestamp is stored | 300ms, delay 0ms | ease-out, cubic-bezier(0, 0, 0.2, 1) | Fixed panel | CSS transition; free alternative as row 2 | Instant hide |
| 4 | Successful newsletter signup (JS; CSS) | Thank-you card, bottom | bottom -300px to 0px, holds, then returns to -300px | 500ms slide, auto-hide after 3500ms, delay 0ms | ease-out, cubic-bezier(0, 0, 0.2, 1) | Fixed panel | CSS transition plus script timer; free alternative as row 2 | Appear and disappear without sliding, keeping the 3500ms hold |
| 5 | Basket icon click, or add-to-cart click (JS; CSS transition) | Cart drawer, right | right -400px, initially parked beyond the edge at -102 percent, to 0 | 300ms, delay 0ms | ease-out, cubic-bezier(0, 0, 0.2, 1) | Fixed panel with its own internal scroll; body scroll stays enabled behind it | CSS transition on right; free alternative is transform translateX(100 percent) to 0 with identical timing | Drawer appears in place |
| 6 | Close button or Escape key (JS; CSS transition) | Cart drawer, right | right 0 to -400px | 300ms, delay 0ms | ease-out, cubic-bezier(0, 0, 0.2, 1) | Fixed panel | CSS transition; free alternative as row 5 | Instant hide |
| 7 | Hover on a product add button (CSS) | Add button, transform scale | scale 1 to scale 1.1 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1), the framework default transition timing | None | CSS transition-all utility equivalent; free alternative is a hand-written transition declaration | No scaling; keep a visible focus and hover outline instead |
| 8 | Add or remove request in flight (CSS) | Disabled add or remove button, opacity pulse | opacity 1 to 0.5 at the midpoint and back | 2000ms per cycle, delay 0ms, infinite while disabled | cubic-bezier(0.4, 0, 0.6, 1) | None | CSS keyframes; free alternative is the same keyframes hand-written | Static 60 percent opacity while disabled |
| 9 | Quantity field change in the drawer (JS) | Cart totals update, debounced | Pending state to committed totals | 400ms debounce after the last change before the update fires | Not applicable; a timer, not an easing | Inside the drawer only | Vanilla script timer; free alternative is the same setTimeout pattern | Unchanged; timing is functional, not decorative |

Notes on the table: the dice cycle is the only looping decorative animation on the page and it runs only while hovered or while an animated class is applied by script; frames two to four are display none until the cycle starts, then display block with their opacity keyframes. No scroll-triggered reveals, no marquee, and no page-load entrance animation were measured anywhere else, so none may be added. The two panel slides and the drawer slide share one easing signature, cubic-bezier(0, 0, 0.2, 1), at 300ms, with the thank-you card as the single 500ms exception.

## Responsive

Breakpoints follow the measured utility ladder: extra-small fluid type below 640px, small at 640px, medium at 768px, large at 1024px, extra-large at 1280px, and the widest tier at 1536px. At 390px wide the page must show no horizontal overflow: the 24px gutters hold, the shop grid is a single column, praise quotations stack with 32px gaps, the footer split stacks with the newsletter half first, and the cart drawer takes 90vw. The manifesto and game titles sit at 6vw in this range, roughly 23px at 390px, still line-height 1.0. From 640px the shop grid becomes three columns, titles switch to 4.75vw, and the footer split begins. From 768px the header gains its larger top padding and stacked navigation, banner taglines reach 18px, and the manifesto gains 48px bottom padding. From 1024px the praise wall becomes three divided columns, shop gaps widen to 32px, pill labels reach 24px, and the cart drawer wrapper becomes a fixed full-width layer so the panel can overlay without shifting layout. From 1280px display type caps at 60px and the manifesto right padding becomes 12vw; from 1536px that padding becomes 384px and pill labels reach 30px. The newsletter card keeps its 24px left offset and 384px maximum width at every size, shrinking only when the viewport is narrower than the card plus its offset, in which case it spans the guttered width.

## What does not exist

No hero image or video, no carousel, no sticky header, no search, no account menu, no mega-menu, no breadcrumbs, no price filtering or sorting, no product quick-view, no ratings or review stars, no discount badges, no countdown timers, no chat widget, no cookie banner in the replica, no social feed embed, no map, and no secondary navigation in the footer beyond the five plain links listed. There is no light mode and no theme toggle. There are no rounded cards in the shop grid and no drop shadows anywhere; separation is achieved with hairlines and space alone. Do not add a back-to-top button.

## Build

Build as a single static page with semantic HTML, one stylesheet, and one small script; a component framework is acceptable only if the rendered output matches the measurements exactly and ships no extra chrome. Structure the script around four behaviours: newsletter timing and dismissal memory, thank-you card timing, cart state with add, remove, quantity debounce, count badge, and drawer toggling, and the dice hover class for touch devices where hover is unavailable, toggling the animated class on tap. Artwork placeholders are inline panels with a labelled art-direction note and a subtle two-tone treatment in #151616 and #ffffeb so the layout reads correctly before real illustration exists. Keep the total script small and dependency-free; the free alternative for every motion row is hand-written CSS and vanilla script, which is also the recommended implementation.

## Verify

Check the finished page against this list before calling it done. Palette: background #151616 and text #ffffeb sampled from the rendered page, hairlines 1px ivory. Type: manifesto at 60px on a 1440px viewport, 4.75vw at 800px, line-height 1.0, serif switches present. Layout: 24px gutters, header and footer capped at 1536px, shop grid three columns at 1024px and one column at 390px with no horizontal scroll. Motion: dice frames cycle in four 250ms holds over a 1000ms loop on hover; newsletter card rises 300ms ease-out starting about 500ms after load and stays away for a day after dismissal; thank-you card slides over 500ms and leaves after 3500ms; cart drawer slides 300ms ease-out from the right, opens on add, closes on Escape, and returns focus; add button scales to 1.1 over 150ms and pulses opacity over 2000ms while disabled; quantity edits commit after a 400ms debounce. Accessibility: heading order logical, drawer labelled, focus visible on every control, reduced-motion removes all slides, the dice cycle, and the pulse. Content: fictional names only, placeholders labelled, no currency, no telephone numbers, and the example contact address never ends a sentence.
