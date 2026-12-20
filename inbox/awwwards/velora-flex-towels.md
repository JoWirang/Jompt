---
title: Velora
sourceUrl: https://typical.net/en-ca
siteType: Shopping & Retail
author: tole
tags: flex-towel, product-grid, orange-footer, awards-strip, about-page
---

# Velora

## Role

You are a front-end developer building the website of Velora, a shop selling one hero product, the Velora Flex Towel. The site has two views. The homepage is a single column: a bright orange announcement bar, a thin white header, a full-width hero with a large towel photograph placeholder on the left and a very large black headline, one short line, and a shop button on the right, a four-column product grid, an awards strip, a run of alternating two-column text-and-photograph bands, a three-photograph band, a review band with four photographs, and a full-width orange footer carrying a giant wordmark, three link-column headings, and an email signup. The second view is an about page: a full-screen black-and-white photograph placeholder of a person wrapped in a towel, an orange four-lobed badge, an "ABOUT" heading, a short run of text, a numbered list of three towel kinds, and a collection heading with a shop button. One navigation item switches to the about view and the wordmark switches back. Every other control is inert, because where it leads or what it opens was never verified. No real photography or moving media is loaded: every image area is a labelled placeholder box, and the hero is a still panel.

## Goal

The site should feel like a loud, cheerful product poster that happens to be a shop. White does most of the work, black carries the enormous headline and the body text, and one saturated orange owns the announcement bar, the about badge, and the entire footer, so the page is bookended in orange. Warm cream and beige tones, pink, navy, khaki, and green appear only as named colours inside the placeholder fields, with a measured red and two measured greens kept for the smallest accents. The headline lettering is very large, bold, and condensed-looking; navigation, labels, and buttons use a small plain uppercase sans-serif; body copy is a regular plain sans-serif. Motion is quiet and mostly in the header: navigation items dim their neighbours to half strength under the pointer, the header ground cross-fades as the page scrolls, and everything else rests settled and fully readable. Nothing bounces, nothing parallaxes, the awards strip never drifts in the build, and no section waits hidden for a scroll trigger.

## Rules

- Use only the fictional brand, products, awards, prices, and copy in this prompt. Invent no further products, variants, descriptions, ratings, quotes, link items, or contact details.
- Keep the palette to the four measured hex values below; only four site colours were confidently measured, so no fifth hex is invented. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- Sections and photographs rest in their final visible state. An earlier gentle scroll fade-and-slide was never reproduced in the rendered pass, so no scroll entrance is built.
- Product cards show their add-to-cart button at rest. The earlier hover reveal was not timed in the rendered pass, so no reveal timing is invented.
- The awards strip rests static. A slow sideways track was recorded in the rendered pass, but which strip it belonged to was never verified, so no drift is built.
- No menu panel, drawer, announcement rotator, or marketing slide-in is built, even though all four appeared in the rendered pass; their contents were never verified.
- The about view rests in its final visible state; its earlier black-then-fade-in load was not part of the rendered pass and is not reproduced.
- Every image area is a labelled placeholder; no real media loads and no moving-media element is built.
- All navigation except the about switch and the wordmark, the shop buttons, the add-to-cart buttons, the email signup, and the country selector stay inert, their destinations never having been verified.
- Under reduced motion the navigation dimming and header cross-fade are instant and everything rests fully visible.
- No banner, chat widget, award badge overlay, consent prompt, seasonal greeting, or marketing overlay appears anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values were confidently measured for the site's own design; two further measured blues belonged to the shop platform's own interface and are deliberately excluded:

- Signal orange #F16222: the saturated brand orange of the announcement bar, the about badge, and the full-width footer.
- Towel red #d64a4a: a measured warm red kept for the smallest accent bands inside placeholder fields.
- Fresh green #17b26a: a measured bright green for tiny success-style accents inside placeholder fields.
- Leaf green #4caf50: a measured softer green paired with the fresh green in placeholder fields.

Every remaining colour is described in words only: white for the page ground and header; black for the headline, body text, and buttons; warm cream and beige for the towel and skin tones inside placeholder fields; pink, navy, khaki, and green for towel colour fields; grey for hairlines and quiet secondary text. Placeholders use flat named-colour fields, the measured orange, red, and greens only as flat accent bands where a label needs contrast. The impression is a black-and-white poster page wrapped top and bottom in signal orange.

Typography by character only, never by name. The hero headline, band headlines, and the giant footer wordmark use very large, bold, condensed-looking display lettering, tight and poster-like. Navigation items, section labels, product names, prices, and buttons use a small plain uppercase sans-serif. Body lines, the awards copy, and the about text use a regular plain sans-serif at a comfortable reading size. The contrast is enormous condensed headlines over small, plain, workmanlike shop text.

## Announcement bar

A bright signal-orange bar runs across the very top of the homepage, carrying one centred line of small uppercase black text reading exactly "FREE SHIPPING ON ORDERS OVER $120". It rests static: the rendered pass found small previous-and-next controls and a fading message row at this height, suggesting other rotating messages, but no other message was verified, so no rotator, arrows, or second message is built. The bar is inert.

## Header

Below the announcement bar stands a thin white header. On the left stands the wordmark reading exactly "VELORA" in bold condensed lettering; its exact header treatment was not separately verified, so it rests as plain bold type. The navigation items stand in exact order reading exactly "GIFT GUIDE", "SHOP", "OUR WORLD", "SEARCH", "ACCOUNT", and "CART", in small uppercase type. "OUR WORLD" switches to the about second view instantly and the wordmark switches back to the homepage instantly, no switch timing having been recorded; which control opened the about page was never verified, so this pairing is a build mechanism. "GIFT GUIDE", "SHOP", "SEARCH", "ACCOUNT", and "CART" are inert and open nothing: wide menu panels with fading contents and turning chevron marks appeared repeatedly in the rendered pass, and a slide-in drawer appeared on narrow screens, but no menu contents were verified, so none of them is built. Hovering or focusing one navigation item dims its neighbours to about half opacity over 500 ms with cubic-bezier(0.215, 0.61, 0.355, 1), recorded well over a hundred times on desktop with sampled opacity running between full and one half, reversing on leave; many starts were cut short mid-transition as the pointer moved on, which is the same 500 ms transition reversing, not a separate timing. The header ground transitions its background colour over 400 ms with the same easing as the page scrolls, recorded at both captured sizes, and a header logo image cross-faded its opacity over 500 ms with the same easing; the build keeps the white ground, applies the 400 ms background transition on scroll, and lets the wordmark rest at full opacity, the exact scrolled colours never having been captured. Under reduced motion the dimming and cross-fade are instant.

## Hero

The hero is full width: a large towel photograph placeholder fills the left half, a warm cream field labelled exactly "Placeholder: large photograph of the flex towel in use", and the right half carries, in exact order, the very large black condensed headline reading exactly "THE FLEX TOWEL", the short line reading exactly "Don't forget to flex.", and a black button reading exactly "SHOP NOW". The hero is a still panel: no moving-media element is built, any hero motion never having been verified, and no hero entrance was recorded in the rendered pass, so headline, line, button, and placeholder rest settled from the start. Hovering "SHOP NOW" changes nothing in the build; its exact hover colour change could not be verified and no button colour transition appeared in the rendered pass. The button is inert, its destination never having been verified.

## Product grid

Below the hero stands the product grid under the heading reading exactly "SHOP THE FLEX TOWEL" in large condensed lettering. The grid runs four columns wide; only three products were verified, so exactly three cards are built and the fourth column space rests empty rather than inventing a product. Each card is a labelled placeholder field with the product name, price, and add-to-cart button beneath it, in exact order. First, a cream field labelled exactly "Placeholder: Spotty flex towel photograph", the name reading exactly "Spotty", the price reading exactly "$64", and a button reading exactly "ADD TO CART". Second, a khaki field labelled exactly "Placeholder: Feral flex towel photograph", the name reading exactly "Feral", the price reading exactly "$64", and a button reading exactly "ADD TO CART". Third, a pink field labelled exactly "Placeholder: Colour Flip flex towel photograph", the name reading exactly "Colour Flip", the price reading exactly "$64", a small label reading exactly "SOLD OUT", and a button reading exactly "ADD TO CART"; the sold-out label was verified on one variant of the third product, and per-card pricing was not separately verified, so the single verified price stands on every card. No descriptions, ratings, or further variants appear, none having been verified. The add-to-cart button rests visible on every card: an earlier observation saw it appear over the card on hover, fast, but no card hover transition was identified in the rendered pass, so the button is built in its final visible state with no invented reveal timing. All three buttons are inert.

## Awards strip

Below the product grid stands a slim awards strip on white, carrying two lines of small plain text in exact order: first reading exactly "halodot winner 2026", then the longer line reading exactly "Best towel Innovation in the Morning Daily Bath M-Awards 2026 Halo Dot Award Winner 2026 Future Form Innovation by Design Award", capitalisation kept exactly as written here. The strip rests completely static in the build. The rendered pass recorded a slow sideways track at both sizes, one full pass taking about 130,150 ms on desktop and about 51,750 ms on mobile, linear, with its row also fading opacity over 500 ms, and a further paused endless track of about 17,067 ms on mobile; which strip or row those tracks belonged to was never verified, so they are recorded only and no drift, loop, or duplicated awards copy is built.

## Flex your towel. Not your patience.

This band puts text on the left and a photograph placeholder on the right. The left column carries the large condensed headline reading exactly "Flex your towel. Not your patience." and the short line reading exactly "Made to flex."; the exact placement of that short line within the band was not verified, so it stands directly beneath the headline as a build decision. The right column is a beige field labelled exactly "Placeholder: photograph of the towel flexing around shoulders". No further copy appears in this band, none having been verified. The band rests settled; no scroll entrance is built.

## Flex Your Body. Flex Your Towel.

This band mirrors the previous one: a photograph placeholder on the left, a navy field labelled exactly "Placeholder: photograph of a morning flex beside the towel", and text on the right carrying only the large condensed headline reading exactly "Flex Your Body. Flex Your Towel.", capitalisation kept exactly. No further copy appears, none having been verified. The band rests settled.

## IT ONLY LOOKS LIKE AN ORDINARY TOWEL.

This band puts text on the left and a photograph placeholder on the right. The left column carries the large condensed headline reading exactly "IT ONLY LOOKS LIKE AN ORDINARY TOWEL." and the short line reading exactly "Wash & dry like a normal towel."; the exact placement of that short line within the band was not verified, so it stands directly beneath the headline as a build decision. The right column is a green field labelled exactly "Placeholder: photograph of the towel folded on a rail". No further copy appears, none having been verified. The band rests settled.

## The gift they'll actually keep.

This band puts a photograph placeholder on the left, a pink field labelled exactly "Placeholder: photograph of the towel wrapped as a gift", and text on the right carrying only the large condensed headline reading exactly "The gift they'll actually keep." No further copy appears, none having been verified, and no gift-guide list, prices, or button is built. The band rests settled.

## Flex it. Snap it. Fold it.

This band puts text on the left and four stacked photograph placeholders on the right. The left column carries only the large condensed headline reading exactly "Flex it. Snap it. Fold it." The right column stacks four fields in order, labelled exactly "Placeholder: photograph of the towel flexing", "Placeholder: photograph of the towel snapping back", "Placeholder: photograph of the towel folding flat", and "Placeholder: photograph of the folded towel stack", in cream, khaki, navy, and pink fields. No further copy appears, none having been verified. The band rests settled.

## Flex it. Snap it. Fold it. Gift it.

This band carries the large condensed headline reading exactly "Flex it. Snap it. Fold it. Gift it." above a row of three photograph placeholders, labelled exactly "Placeholder: photograph of the towel being handed over", "Placeholder: photograph of the towel unwrapped", and "Placeholder: photograph of the towel in daily use", in beige, green, and cream fields. No further copy appears, none having been verified. The band rests settled.

## You'll know it when you hold it.

This review band carries the large condensed headline reading exactly "You'll know it when you hold it." above a row of four photograph placeholders, labelled exactly "Placeholder: customer photograph with the towel, first", "Placeholder: customer photograph with the towel, second", "Placeholder: customer photograph with the towel, third", and "Placeholder: customer photograph with the towel, fourth", in cream, pink, khaki, and navy fields. A review quote stood with this band, but its text was never verified, so no quote, name, star rating, or attribution is built and none is invented. The band rests settled.

## Footer

The footer is a full-width signal-orange block. At its top stands the email signup: the line reading exactly "Don't forget to flex. We occasionally send reminders." above a quiet field labelled exactly "Email"; the signup is inert and submits nothing, no submission behaviour having been verified. Below stand three link columns in exact order under the headings reading exactly "OUR WORLD", "FOLLOW", and "CONTACT"; the headings stand alone with no link text beneath them, no individual link items having been verified. Below the columns, in exact order, stand the copyright line reading exactly "© VELORA 2026. All Rights Reserved", the inert country selector reading exactly "Select Country US $", and the small note reading exactly "This site is protected by a captcha check". The giant wordmark reading exactly "VELORA" in enormous black condensed lettering spans the foot of the orange block, the last thing on the page. Every footer item is inert. No social row, payment marks, or further copy appears, none having been verified.

## About second view

Activating "OUR WORLD" switches here and the wordmark switches back, instantly, no switch timing having been recorded. The view opens with a full-screen black-and-white photograph placeholder, a grey field labelled exactly "Placeholder: black-and-white photograph of a person wrapped in the towel", with an orange four-lobed badge over it carrying three lines in exact order reading exactly "THE VELORA FLEX TOWEL", "PATENT PENDING", and "TRADEMARK". Below the photograph stands the heading reading exactly "ABOUT" in large condensed lettering, then the text beginning exactly "There was a time when a catalogue lived on your kitchen table…" — the sentence breaks off there and stays broken off — followed by the two lines reading exactly "You'll know it when you hold it." and "Don't forget to flex." Below stands the numbered collection list in exact order reading exactly "01 BATH TOWELS", "02 HAND TOWELS", and "03 FACE TOWELS", then the heading reading exactly "The Collection" above a black button reading exactly "SHOP THE FULL COLLECTION", which is inert, its destination never having been verified. The view rests in its final visible state: an earlier observation saw the page arrive black before the photograph and badge faded in over about a second, but the about view was not part of the rendered pass, so that load is recorded only and never reproduced. No further about copy appears, none having been verified. The same orange footer closes the view.

## §8A Motion Table

Rendered capture at 1440 by 900 and 390 by 844 scrolled the homepage, hovered controls at each step, and clicked non-anchor controls, never clicking any consent control. The desktop page measured 7,421 px tall and the mobile page 5,492 px tall. The desktop navigation to the page timed out at sixty seconds while waiting for full load, yet the page rendered and the full scroll, hover, and click passes completed, so the desktop evidence stands with that timeout noted; the mobile pass reported no errors. On desktop, 252 animations were recorded as started and 143 as cancelled or otherwise ended; on mobile, 28 started and 13 cancelled or ended. Headline findings against the earlier observation-and-stylesheet table, in which every row was untimed: first, the header is where the timed motion lives — navigation items dim their neighbours to about half opacity over 500 ms, recorded well over a hundred times on desktop, the header ground cross-fades over 400 ms at both sizes, and a header logo image fades over 500 ms; the dimming and ground transition are built, the logo fade resting as a settled wordmark. Second, wide menu panels opened repeatedly under the pointer, each with two web animations of 320 ms and 260 ms, a contents fade of 300 ms, and chevron marks turning over 300 ms, thirteen panels in all; their contents were never verified, so the whole menu behaviour is recorded only and the navigation stays plain and inert. Third, the awards strip question is partly answered: a slow sideways track was recorded at both sizes, about 130,150 ms per pass on desktop and about 51,750 ms on mobile, linear, its row fading over 500 ms, plus a paused endless track of about 17,067 ms on mobile — but which strip each track belonged to was never verified, so the awards strip still rests static. Fourth, the earlier scroll fade-and-slide, estimated at about a second, never appeared as a section entrance in the rendered pass at either size, and neither did any product-card hover reveal, shop-button colour change, or hero motion; sections, cards, button, and hero all rest settled, exactly as the earlier build had them, now with rendered evidence behind the decision. Fifth, live elements with no verified contents appeared: an announcement message row fading over 200 ms with previous-and-next controls and thin progress bars scaling over 200 ms on mobile, a narrow-screen drawer sliding in with a 325 ms transform after a 187.5 ms delay over a 450 ms backdrop fade, a marketing panel sliding in from the side over 1,000 ms at both sizes, and two outlined paths drawing themselves over 1,300 ms on desktop; all are recorded only, none built. Finally, the about view was not part of the rendered pass, so its black-then-fade-in load stays untimed and unbuilt.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Navigation neighbour dimming | Hover or focus on a navigation item, wide screens | Header navigation items | Neighbours of the hovered item fade toward about half opacity, sampled between full and 0.5, reversing on leave; many starts cut short as the pointer moved on | 500 ms | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Opacity only; one iteration | Rendered desktop, well over 100 starts; built |
| Header ground cross-fade | Scroll | Header background | Background colour transitions as the page scrolls; exact colours not captured | 400 ms | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Background colour; one iteration | Rendered at both sizes; built on the white ground |
| Header logo fade | Scroll | Header logo image | Opacity cross-fades, sampled from invisible to full on desktop and full to invisible on mobile | 500 ms | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Opacity only; one iteration | Rendered at both sizes; recorded, wordmark rests at full opacity |
| Menu panel opening | Hover on navigation, wide screens | Wide menu panel, its contents, chevron marks | Panel animates in two web animations, contents fade from invisible to full, chevrons turn; contents unverified | 320 ms and 260 ms panel, 300 ms contents fade, 300 ms chevron turn | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) panel; cubic-bezier(0.215, 0.61, 0.355, 1) contents and chevrons | Opacity and transform; one iteration | Rendered desktop, thirteen panels; recorded only, no menu built |
| Sideways track drift | Continuous | Unidentified sideways row, possibly the awards strip | Row translates sideways in one long linear pass, its opacity also fading over 500 ms; a further endless track sat paused on mobile | About 130,150 ms desktop, about 51,750 ms mobile; paused track about 17,067 ms | 0 ms | linear; opacity cubic-bezier(0.215, 0.61, 0.355, 1) | Transform and opacity | Rendered at both sizes; recorded only, awards strip rests static |
| Announcement rotator | Timed or previous-and-next controls | Announcement message row and progress bars | Message row fades, thin bars scale sideways from nothing toward full; other messages unverified | 200 ms fade, 200 ms bar scale | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Opacity and transform; one iteration | Rendered mobile, controls seen desktop; recorded only, single static message built |
| Drawer entrance | Menu button, narrow screens | Slide-in drawer, its backdrop and footer | Drawer slides in from the side after a short delay, backdrop fades in, drawer footer fades in later; contents unverified | 325 ms slide, 450 ms backdrop, 300 ms footer fade | 187.5 ms slide, 200 ms footer | cubic-bezier(0.25, 0.1, 0.25, 1) per keyframe | Transform and opacity; one iteration | Rendered mobile; recorded only, no drawer built |
| Marketing panel slide-in | Timed after load | Marketing panel | Panel slides in from the side, sampled from 420 px offset to rest on desktop | 1,000 ms | 0 ms | ease per keyframe | Transform; one iteration | Rendered at both sizes; recorded only, no overlay built |
| Outlined path draw | Scroll into view, presumed | Two outlined paths, identity unverified | Stroke draws itself along the path | 1,300 ms | 0 ms | ease-in-out per keyframe | Stroke dash offset; one iteration | Rendered desktop twice; recorded only, nothing drawn in the build |
| Scroll section entrance | Scroll into view | Sections and photographs | Earlier observation estimated a gentle fade-and-slide of about a second; no section entrance appeared in the rendered pass | Not recorded | Not recorded | Not recorded | Not recorded | Not rendered; sections rest in final visible state |
| Product card button reveal | Hover on a product card | Add-to-cart button | Earlier observation saw the button appear over the card, fast; no card hover transition was identified in the rendered pass | Not recorded | Not recorded | Not recorded | Not recorded | Not rendered; button rests visible |
| Shop button hover and hero motion | Hover; load | "SHOP NOW" button; hero | Hover colour change and any hero motion could not be verified; neither appeared in the rendered pass | Not recorded | Not recorded | Not recorded | Not recorded | Not rendered; button static, hero a still panel |
| About load fade | Load of the about view | About photograph and badge | Earlier observation saw black first, then photograph and badge fading in over about a second; the about view was not captured rendered | Not recorded | Not recorded | Not recorded | Not recorded | Recorded only; about view rests in final visible state |
| View switch | "OUR WORLD" and wordmark activation | Homepage and about view | Views swap | Not recorded | Not recorded | Not recorded | Not recorded | Build mechanism; switch instant |

No other motion exists in the build: no parallax, carousel, counter, image zoom, marquee, or decorative loop. The kinetic character is a bold poster page that sits still, with only the header quietly answering the pointer and the scroll.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop, 7,421 px tall, and at 390 by 844 on mobile, 5,492 px tall; earlier observation covered one desktop size only, and the about view was not captured rendered at either size, so small-screen arrangement beyond the recorded facts is a build decision. Recorded facts: the header ground cross-fade and logo fade recorded at both sizes with identical timings; the navigation neighbour dimming and menu panels recorded on desktop only, hover not being a touch behaviour; the sideways track ran at both sizes but far faster on mobile; the announcement progress bars, drawer entrance, and menu button appeared on mobile only; and the page stays one long scroll at both sizes, shorter on mobile. Build decisions for narrow screens: keep the announcement line centred on one line, keep the wordmark left and the navigation items wrapping onto a second row rather than building the unverified drawer, stack the hero with the placeholder above the headline, line, and button, run the product grid two columns wide with the three cards in order, let the awards lines wrap, stack every band with its headline above its placeholder or placeholders keeping the desktop reading order, keep the four stacked placeholders stacked and the three- and four-photograph rows at two per row, stack the footer columns, and let the giant wordmark shrink to fit the width. On the about view, keep the full-screen placeholder, badge, heading, text, numbered list, and collection block in one column. Every recorded timing stays identical, and nothing scrolls horizontally.

## What does not exist

- No menu panel, chevron turn, or slide-in drawer; those live elements carried no verified contents.
- No announcement rotator, previous-and-next controls, progress bars, or second announcement message.
- No marketing slide-in panel or any other overlay.
- No sideways drift on the awards strip or anywhere else; the recorded tracks belonged to unverified rows.
- No outlined path drawing itself anywhere.
- No scroll fade-and-slide entrance; every section rests in its final visible state.
- No product-card hover reveal; the add-to-cart buttons rest visible.
- No shop-button hover colour change and no hero motion; the hero is a still panel.
- No black-then-fade-in load on the about view; it rests in its final visible state.
- No fourth product, product descriptions, ratings, or extra variants; only three products were verified.
- No review quote text, name, or star rating in the review band; the quote was never verified.
- No footer link items beneath the three column headings; only the headings were verified.
- No working gift-guide, shop, search, account, cart, shop-now, full-collection, email-signup, or country-selector destinations; all stay inert.
- No delayed view transition; the homepage and about view switch instantly.
- No parallax, image zoom, hover lift, carousel, or decorative loop.
- No real photography or moving media; every image area is a labelled placeholder box.
- No banner, chat widget, consent prompt, or marketing overlay anywhere.

## Build

Build one self-contained page with no external requests: no web fonts, image files, libraries, or audio or video files. Use a generic bold condensed sans-serif stack for the headline, band headlines, and giant wordmark, and a generic plain sans-serif stack for navigation, labels, buttons, and body copy. Hold the four measured hex values — #F16222, #d64a4a, #17b26a, and #4caf50 — as the only hex values, describing white, black, cream, beige, pink, navy, khaki, green, and grey in words. Lay out the homepage in exact order: the signal-orange announcement bar reading "FREE SHIPPING ON ORDERS OVER $120"; the thin white header with the "VELORA" wordmark and the six navigation items, neighbours dimming to half opacity over 500 ms on hover and the ground cross-fading over 400 ms on scroll, "OUR WORLD" switching views instantly; the hero with its labelled placeholder left and "THE FLEX TOWEL", "Don't forget to flex.", and inert "SHOP NOW" right; the "SHOP THE FLEX TOWEL" grid with the Spotty, Feral, and Colour Flip cards at "$64", the third carrying "SOLD OUT", every "ADD TO CART" button resting visible and inert; the static awards strip with its two lines; the seven bands in order — "Flex your towel. Not your patience.", "Flex Your Body. Flex Your Towel.", "IT ONLY LOOKS LIKE AN ORDINARY TOWEL.", "The gift they'll actually keep.", "Flex it. Snap it. Fold it." with four stacked placeholders, "Flex it. Snap it. Fold it. Gift it." with three placeholders, and "You'll know it when you hold it." with four placeholders and no quote; and the signal-orange footer with the inert email signup, the three column headings, copyright, country selector, captcha note, and the giant "VELORA" wordmark last. The about view holds the full-screen black-and-white placeholder with its orange four-lobed badge, "ABOUT", the broken-off catalogue sentence, the two short lines, the "01 BATH TOWELS", "02 HAND TOWELS", "03 FACE TOWELS" list, "The Collection" with its inert "SHOP THE FULL COLLECTION" button, and the same orange footer, the wordmark returning home instantly. At narrow widths wrap the navigation, stack hero, bands, and footer in one column, run the product grid two wide, and keep timings identical. Under reduced motion rest everything fully visible and make the header transitions instant.

## Verify

- The announcement bar reads "FREE SHIPPING ON ORDERS OVER $120" on signal orange and never rotates, fades, or shows arrows or progress bars.
- The header shows the "VELORA" wordmark and the six navigation items in order, neighbours dimming to half opacity over 500 ms on hover, the ground cross-fading over 400 ms on scroll, "OUR WORLD" switching views instantly, and no menu panel or drawer ever opening.
- The hero shows its labelled placeholder beside "THE FLEX TOWEL", "Don't forget to flex.", and the inert "SHOP NOW" button, all settled from the start with no moving media.
- The product grid shows Spotty, Feral, and Colour Flip at "$64" in order, "SOLD OUT" on the third, every "ADD TO CART" button visible at rest and inert, and no fourth card.
- The awards strip shows its two lines exactly and rests completely static, never drifting or looping.
- The seven bands appear in order with their exact headlines, short lines, and labelled placeholders, resting settled with no scroll entrance.
- The review band shows four labelled placeholders and no quote, name, or rating.
- The orange footer shows the inert email signup, the three column headings with nothing beneath them, the copyright line, "Select Country US $", the captcha note, and the giant "VELORA" wordmark last.
- The about view shows the black-and-white placeholder, orange badge with its three lines, "ABOUT", the broken-off catalogue sentence, the two short lines, the numbered list, "The Collection", and its inert button, resting visible with no black fade-in, and the wordmark returns home.
- At 390 by 844 the navigation wraps, hero and bands stack in one column, the product grid runs two wide, and timings match desktop.
- No menu, drawer, rotator, marketing panel, drift, path drawing, scroll entrance, hover reveal, banner, consent prompt, overlay, or real media appears anywhere.
