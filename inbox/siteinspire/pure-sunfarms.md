---
title: Glasmere Glasshouse
sourceUrl: https://puresunfarms.com/
siteType: Shopping & Retail
author: agot
tags: botanical retail, age gate, product grid, ticker, cream and green
---

# Glasmere Glasshouse

## Role

You are a senior front-end engineer building a complete, self-contained marketing and retail homepage for Glasmere Glasshouse, a fictional glasshouse-grown botanical extracts brand sold only to adults. You write semantic HTML, modern CSS, and small vanilla JavaScript modules. You do not copy any real brand, product, person, place, photograph, logo, or sentence. Every name, cultivar, price, store, and line of copy in this specification is invented for the build, and every image is a labelled placeholder box with a fixed aspect ratio so the layout never shifts while assets load.

## Goal

Deliver one long homepage that opens behind a two-step age and location gate, then reveals a cream and deep-green retail page: a sticky header, a full-bleed hero, a moving ticker, a cultivar collection grid, product cards with prices in words, brand story cards, a store-finder strip, a subscribe panel, and a prefooter plus footer. The page must feel sunlit, orderly, and tactile rather than clinical: large uppercase display type, mono labels with 1px letter-spacing, pill buttons, thin borders, and short ease-in-out motion in the 100ms to 500ms range, with one slow 15000ms ticker as the only long loop. A visitor who passes the gate should understand within one screen what is sold, why the glasshouse method matters, and where to shop.

## Rules

1. Build the age gate as a real first screen, not a decorative overlay. Until the visitor picks a location chip, answers yes to the age question, keeps the consent checkbox checked, and presses Proceed, the homepage content stays hidden and the page does not scroll.
2. Use only the palette and type scale in section 1. No extra accent colours, no gradients except a flat placeholder wash inside media boxes, and no drop shadows heavier than a 1px border.
3. Every price is written in words, for example 42 US dollars, never with a currency symbol or a three-letter currency code.
4. Every email address uses an example domain and is never the last token of a sentence, for example write to hello@glasmere.example for wholesale notes.
5. Media is always a labelled placeholder box: a flat fill, a 1px inner border, and a small mono caption naming the intended shot, such as Placeholder: glasshouse rows at dawn.
6. Motion follows the motion table in section 8A exactly. Do not invent spring physics, parallax speeds, or reveal distances that are not listed there.
7. Respect reduced motion: when the visitor prefers reduced motion, stop the ticker, the wiggle, and the arrow bounce, and make every transition instant while keeping every state change visible.
8. Keep the page usable with a keyboard alone: visible focus rings in pale yellow on green and in deep green on cream, logical tab order through the gate, and Escape closes any modal or lightbox.
9. Do not add accounts, checkout, search results, chat widgets, cookie banners, or social feeds. The sections listed here are the whole page.
10. Write all copy in plain English, in the voice of a confident grower: short sentences, concrete nouns, no medical claims, no promises about effects, and no slang.

# Replica Specification

## §1 Palette and type

Palette, used exactly as written:

- Deep glasshouse green #173d32: header background, gate background, footer background, primary text on cream, button fills.
- Warm cream #f2eee6: page background, gate panel text, card surfaces.
- Pale cream #fbf6ed: raised card surface and subscribe panel.
- Sand #ebe6db: alternating section background and placeholder fill.
- Sage #8d996b: secondary borders, cultivar tags, muted labels, hover fills.
- Dark moss #3e542d: small text on cream where sage would be too light, and tag text.
- Pale sun yellow #eaec90: gate headline, ticker text on green, focus ring on green, selected location chip fill.
- Coral #e75546: one small accent only, used for the sold-out label and the age-gate error line. Never use coral for buttons.
- Hairline grey #e6e6e6: dividers inside cards on cream.
- Soft grey #f4f4f4: disabled chip fill.

Type, with two fictional families loaded as local system stacks so the build needs no webfont service:

- Display mono, stack "Glass Mono", "Courier New", monospace. Headline level one is 52px, weight 300, line-height 1.1, uppercase. Gate headline is 14px in the same family, weight 400, letter-spacing 1px, line-height 15.96px, colour #eaec90, uppercase. Eyebrow labels are 12px, letter-spacing 1px, uppercase.
- Serif display, stack "Field Serif", Georgia, serif. Headline level two is 44px, weight 400, letter-spacing 2px, line-height 1.1, uppercase, colour #173d32 on cream and #f2eee6 on green.
- Body sans, stack "Field Sans", Helvetica, Arial, sans-serif. Body text is 16px, weight 300, line-height 1.38. Small text is 14px with line-height 1.45. Button text is 14px, weight 500, letter-spacing 0.5px, uppercase.
- At viewport widths below 768px, headline level one drops to 34px and headline level two drops to 30px with letter-spacing 1px. Body text stays 16px so reading never shrinks.

Layout constants: content column maximum 1440px with 48px side padding at desktop, 24px at tablet, and 16px below 768px. Section vertical padding is 96px desktop and 56px mobile. Card radius is 16px, chip radius is 999px, button radius is 999px, and every border is 1px solid sage at 40 percent opacity unless a rule below says otherwise.

## §2 Age and location gate

The gate fills the viewport, background #173d32, with a header row holding a fictional wordmark on the left, set in display mono at 20px in cream, and the line Please verify your age on the right in 14px pale yellow. The centre panel is at most 720px wide, centred, with 48px padding.

Step one is labelled Step one in a 12px mono eyebrow, followed by the heading Confirm your location at 28px serif. Below it, a wrapping row of location chips, each a pill 40px tall with 16px horizontal padding, 1px cream border at 50 percent opacity, transparent fill, and cream text at 14px. The fictional locations are North Vale, East Vale, South Vale, West Vale, Harbor District, Highland District, Lowland District, River District, and two wider options labelled National and International. One chip, labelled Harbor District, starts in a disabled state with fill #f4f4f4, text #173d32 at 50 percent opacity, and a tooltip line under the grid reading Not available in Harbor District under current rules. The selected chip fills with #eaec90 and its text turns #173d32. Hover and selection animate border colour, background colour, and text colour over 100ms ease-in-out, which is the fastest motion on the page and the signature feel of the gate.

Under the chips sits a consent line at 14px in cream at 80 percent opacity: You consent to our use of location services to display content relevant to you, and you may adjust your location manually at any time. A checked checkbox with a 20px box and a pale yellow tick sits before the line.

Step two is labelled Step two, followed by the question Are you over 21 years of age at 28px serif. Two large pill buttons sit side by side, each 160px wide and 56px tall: No with a cream outline and transparent fill, Yes with a cream fill and green text. Pressing No replaces the panel with a single line, Come back when you are of legal age, plus a text link back to step one. Pressing Yes marks the button selected with a pale yellow fill.

Below step two, a legal line at 13px reads: By entering this site you confirm you are of the legal age in your current location and accept the privacy policy and terms of use, with the two policy names as underlined text links pointing to placeholder routes. The Proceed button is a full-width pill 56px tall, fill #eaec90, text #173d32, label Proceed in 14px uppercase. It starts disabled at 40 percent opacity and becomes enabled only when a location is selected, Yes is chosen, and the consent box is checked. Pressing Proceed fades the gate out and fades the homepage in using the visibility timing in the motion table, then restores page scrolling and moves focus to the homepage headline.

## §3 Header and navigation

After the gate, a sticky header 72px tall sits at the top, background #173d32, with the wordmark left, navigation centre, and actions right. Navigation items are Shop, Collections, Our Glasshouse, Journal, and Find a Store, each 14px uppercase with 1px letter-spacing in cream. Hovering a navigation item fades its colour to #eaec90 over 250ms ease-in-out. The right side holds a Search text button, a Cart text button with a count badge showing 0 in a 20px pale yellow circle, and a pill button labelled Shop now with cream fill. Below 1080px the centre navigation collapses into a Menu button that opens a full-height panel in deep green; menu items stack at 24px serif with 24px gaps, and the panel fades and slides using the 400ms and 450ms pairing in the motion table. The header gains a 1px bottom border in sage when the page has scrolled more than 8px, animated over 250ms ease-in-out.

## §4 Hero

The hero is a full-width block with no vertical padding, line-height 0 on the media wrapper, and overflow hidden, so the media touches both edges. Inside, a placeholder box at 16 by 7 aspect ratio on desktop and 4 by 5 on mobile, fill #8d996b, caption Placeholder: glasshouse rows under morning light. Overlaid at the lower left, inside the content column, sits an eyebrow reading Glasshouse grown, small batch, a headline level one in cream reading What goes in the jar is what matters, and a 18px paragraph at most 560px wide: We grow under glass, cure slowly, and pack by hand, so every jar tastes like the plant it came from. Two buttons follow: Shop the collection in pale yellow and Read our story as a cream outline. A small bouncing arrow, a 24px chevron in a 48px cream circle, sits centred at the hero bottom and uses the arrow-bounce timing in the motion table. Hero text fades in on gate exit with opacity over 500ms ease-in, delayed 250ms, so the media settles before the words arrive.

## §5 Ticker

Directly under the hero, a ticker band 48px tall, background #173d32, overflow hidden, holds one repeating line in 14px mono uppercase pale yellow: Small batch, Glasshouse grown, Packed by hand, Lab checked, each phrase separated by a 8px sage dot. The track is duplicated once so the loop is seamless, and it translates from 0 to negative 100 percent of its own width over 15000ms linear, infinite, with visibility held visible throughout. Hovering the band does not pause it. Under reduced motion the track stops and the first four phrases remain readable as a static line.

## §6 Collections and cultivar cards

A cream section opens with an eyebrow Nº 01 Collections, a headline level two reading Grown slow, named plainly, and a paragraph explaining that each cultivar is named for the bench it grew on. A tab row follows with three tabs, All, Bright, and Calm, each a pill 40px tall; the active tab fills deep green with cream text, inactive tabs carry a sage border, and switching tabs fades the card grid out over 50ms and back in over 400ms, matching the paired timing in the motion table.

The grid holds six cultivar cards, three per row at desktop, two at tablet, one below 768px, with 24px gaps. Each card has a pale cream surface, 16px radius, 24px padding, a placeholder box at 4 by 3, a sage tag naming the family, a 22px serif name, a two-line description, and a footer row with the price in words and a text button labelled View. The fictional cultivars are Bench Four Citrus at 42 US dollars, North Row Pine at 38 US dollars, Glasshouse Berry at 45 US dollars, Slow Cure Earth at 36 US dollars, Morning Light Herb at 40 US dollars, and Harbor Fog at 44 US dollars. One card, Harbor Fog, carries a coral sold-out label and its button reads Join the waitlist. Hovering a card lifts it by 4px and deepens its border to full sage over 250ms ease-in-out; the placeholder inside scales from 1 to 1.04 over 500ms ease-in-out with overflow hidden on its wrapper. Clicking View opens a lightbox: a scrim at deep green 70 percent opacity, a centred panel at most 880px wide with a larger placeholder left and details right, zooming in over 400ms and out over 400ms, closing on Escape, on the scrim, or on a 40px close button.

## §7 Product strip, story cards, and store finder

A sand section holds a horizontal product strip with four compact product blocks, each with a square placeholder, a name, a size line such as 3.5 grams, and a price in words. Arrow buttons at the strip ends scroll it by one card width with smooth scrolling, and the arrows wiggle once on hover using the 550ms rotateY timing in the motion table.

Next, a deep green story section with three brand cards in a row: Under Glass, Slow Cure, and Packed by Hand. Each card has a numbered mono label, a 24px serif heading, and three sentences of invented copy about light, time, and hands. Cards fade up on scroll entry: opacity from 0 to 1 over 500ms ease with a 500ms delay on the second card and the same pattern repeated, transform from translateY 16px to 0 over 500ms ease-out.

The store-finder strip is cream, with a heading Find a store near you, a text input 56px tall with a sage border and the placeholder Enter a town name, and a pill button labelled Search. Submitting with an empty field shows the coral error line Please enter a town name. Submitting with text shows three fictional result rows, each with a store name, a district, and opening hours in words, for example Vale Market, North Vale, open nine to nine. Results fade in over 250ms ease-in-out.

## §8 Subscribe, prefooter, and footer

A pale cream subscribe panel, 16px radius, holds a heading Join the harvest letter, a line promising one letter per harvest and no noise, an email input, and a deep green pill button labelled Subscribe. A valid address swaps the panel content to a thank-you line over 250ms; an invalid address shows the coral error line. Write to hello@glasmere.example for wholesale notes appears as a small line under the form, phrased so the address is never sentence-final.

The prefooter is deep green with a large serif line, Grown under glass, shared with care, at 44px, plus two pill buttons, Shop the collection and Find a store. The footer below it, also deep green with a sage top border, holds four columns: Shop, Company, Support, and Legal, each with four text links at 14px in cream at 80 percent opacity, hovering to full cream over 100ms ease-in-out. A bottom row carries the copyright line with the fictional brand name and year, plus Privacy, Terms, and Accessibility links. No social icons, no payment badges, and no newsletter form in the footer, because the subscribe panel already covers it.

## §8A Motion Table

Sources are labelled honestly. CDP rendered means the timing was observed starting in a real browser session. CSS measured means the value was read from stylesheet declarations and the state was not triggered in the captured session. JS literal means a value read from script code. Rendered easing matched declared easing in every captured case, so no row needs a correction note. One infinite spinner animation and two autofill background transitions lasting 5000 seconds are artefacts and are excluded from this table and from the build.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover or select | Location chip border, background, colour | Cream outline to pale yellow fill | 100ms, delay 0ms | ease-in-out | None, gate is fixed | Plain CSS, no library needed | Instant colour swap | CDP rendered |
| 2 | Hover | Navigation link colour | Cream to #eaec90 | 250ms, delay 0ms | ease-in-out | Header is sticky | Plain CSS | Instant | CSS measured |
| 3 | Hover | Card lift and border | translateY 0 to negative 4px | 250ms, delay 0ms | ease-in-out | None | Plain CSS | No lift, border only | CSS measured |
| 4 | Hover | Card placeholder scale | Scale 1 to 1.04 | 500ms, delay 0ms | ease-in-out | None | Plain CSS | No scale | CSS measured |
| 5 | Gate exit | Hero text opacity | 0 to 1 | 500ms, delay 250ms | ease-in | None | Plain CSS | Visible immediately | CSS measured |
| 6 | Page load after gate | Ticker track translateX | 0 to negative 100 percent | 15000ms, delay 0ms, infinite | linear | None, band is in flow | Plain CSS keyframes | Static line | CSS measured |
| 7 | Hover | Product strip arrow rotateY | 0deg to negative 15deg at midpoint to 0deg | 550ms, delay 0ms, infinite while hovered | ease-in-out | None | Plain CSS keyframes | No wiggle | CSS measured |
| 8 | Page load | Hero arrow bottom offset | 50px, dipping to 20px at 40 percent and 35px at 60 percent | 2000ms, delay 0ms, infinite | ease, declared as the default | None | Plain CSS keyframes | Arrow rests at 50px | CSS measured |
| 9 | Tab switch | Card grid opacity | 1 to 0, then 0 to 1 | Out 50ms, in 400ms, delay 0ms | ease-in-out | None | Plain CSS plus a class toggle | Instant swap | CSS measured |
| 10 | Menu open | Mobile menu panel opacity and transform | Hidden to visible | 400ms transform, 450ms opacity, delay 0ms | ease-in-out | Panel locks body scroll | Plain CSS | Instant show | CSS measured |
| 11 | Modal open | Modal visibility | Hidden to visible, fill both | 250ms and 350ms variants, delay 0ms | ease, declared default | Body scroll locked | Plain CSS keyframes | Instant show | CSS measured |
| 12 | Modal close | Modal visibility | Visible to hidden, fill both | 250ms and 350ms variants, delay 0ms | ease, declared default | Scroll restored after | Plain CSS keyframes | Instant hide | CSS measured |
| 13 | Lightbox open | Lightbox panel zoom | Scale 0.96 to 1 with opacity | 400ms, delay 0ms | ease, declared default | Body scroll locked | Plain CSS keyframes | Fade only, 0ms | CSS measured |
| 14 | Lightbox close | Lightbox panel zoom | Scale 1 to 0.96 with opacity | 400ms, delay 0ms | ease, declared default | Scroll restored after | Plain CSS keyframes | Instant hide | CSS measured |
| 15 | Content image reveal | Image container opacity | 0 to 1 | 400ms, delay 0ms | ease, declared default | Triggered once on entry | IntersectionObserver, free in every browser | Visible immediately | CSS measured |
| 16 | Scroll entry | Story card opacity and translateY | Opacity 0 to 1, translateY 16px to 0 | 500ms, second card delay 500ms | ease-out for transform, ease for opacity | Triggered once at 20 percent visibility | IntersectionObserver | Visible immediately | CSS measured |
| 17 | Hover | Footer link colour | Cream 80 percent to cream | 100ms, delay 0ms | ease-in-out | None | Plain CSS | Instant | CSS measured |
| 18 | Form submit | Result rows and thank-you panel opacity | 0 to 1 | 250ms, delay 0ms | ease-in-out | None | Plain CSS | Instant | CSS measured |
| 19 | Hover | Button background | Deep green to dark moss, or pale yellow to cream | 250ms, delay 0ms | ease-in-out | None | Plain CSS | Instant | CSS measured |
| 20 | Focus | Input border colour | Sage to deep green | 150ms, delay 0ms | ease-in-out | None | Plain CSS | Instant | CSS measured |

General motion rules: the dominant pattern is all properties over 250ms ease-in-out, used across buttons, links, and cards, with 100ms reserved for small colour-only changes in the gate and footer, 400ms to 500ms for panels and reveals, and the 15000ms ticker as the only ambient loop besides the arrow bounce. No scroll-driven animation, no parallax, and no spring easing anywhere. Stagger is used only in the story cards, where the second card waits 500ms.

## Responsive

Breakpoints are 768px, 1080px, and 1600px, matching the measured stylesheet. Below 768px: side padding 16px, headline level one 34px, headline level two 30px, hero placeholder 4 by 5, cultivar grid one column, story cards stack, location chips wrap to two per row, Yes and No buttons stretch full width stacked with 12px gaps, and the footer columns stack two by two. Between 768px and 1079px: side padding 24px, cultivar grid two columns, navigation collapsed to the Menu button, hero placeholder 16 by 9. From 1080px: full navigation, three-column grids, hero 16 by 7. From 1600px: content column stays 1440px and side padding grows so the column centres with wider margins. At 390px wide there must be no horizontal scrolling: the ticker band clips its track, the product strip scrolls inside its own container, and long cultivar names wrap rather than overflow. Touch targets are at least 40px tall everywhere, and hover-only effects have tap equivalents through focus and active states.

## What does not exist

No checkout, no cart page, no account system, no search results page, no blog index, no individual product pages, no map embed, no chat widget, no cookie banner, no age-gate bypass link, no video, no canvas scene, no countdown timer, no pop-up discount modal, no social feed, no review stars, and no medical or effects claims. The subscribe panel and store finder are front-end only and send nothing anywhere. The lightbox and mobile menu are the only overlays besides the gate.

## Build

Build as a single page with three small script modules: gate logic, tab and lightbox logic, and form plus scroll-reveal logic. Keep all state in the DOM with classes for selected, active, disabled, and open. The gate writes nothing to storage in this replica; refreshing returns to the gate, which keeps the demo honest and testable. Use CSS custom properties for the palette so every colour above is defined once. Placeholder boxes are divs with role img and an aria-label naming the intended shot. The ticker track is aria-hidden with a visually hidden static summary for screen readers. Forms use real label elements, autocomplete attributes, and error text linked with aria-describedby. The lightbox traps focus while open and returns focus to the View button that opened it.

## Verify

Check these points before calling the build done. One, the gate blocks scrolling and the Proceed button stays disabled until location, Yes, and consent are all set, and the disabled Harbor District chip cannot be selected. Two, chip hover and selection animate in 100ms ease-in-out and the selected chip is pale yellow with green text. Three, the ticker loops seamlessly in 15000ms linear with no jump at the seam, and stops under reduced motion. Four, tab switching fades the grid out in 50ms and in over 400ms, and the sold-out card shows the coral label. Five, the lightbox opens and closes in 400ms, traps focus, and closes on Escape. Six, prices appear only in words, the only email address uses an example domain mid-sentence, and no real brand, place, or person name appears anywhere. Seven, at 390px wide there is no horizontal scroll, targets are at least 40px, and the Yes and No buttons stack. Eight, with reduced motion enabled, the ticker, wiggle, and arrow bounce are still, and every state change is instant but visible. Nine, keyboard-only use reaches every control with a visible focus ring. Ten, every placeholder box keeps its aspect ratio with no layout shift.
