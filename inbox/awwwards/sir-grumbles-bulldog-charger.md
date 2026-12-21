---
title: Sir Grumbles — A Talking Bulldog Magnetic Phone Charger
sourceUrl: https://grumpyfrenchie.com/
siteType: Shopping & Retail
author: tole
tags: single product shop, magnetic charger, pill navigation, sticky buy bar, faq accordion
---

# Sir Grumbles — A Talking Bulldog Magnetic Phone Charger

## Role

You are a senior front-end engineer and visual designer rebuilding the single-product shop page of a fictional novelty gadget: Sir Grumbles, a French-bulldog-shaped magnetic wireless phone charger whose companion app gives it a voice and a short temper. You work from this specification alone. You do not fetch, copy or imitate any real brand, product, shop, platform, app store, social network, person or piece of copy. Every name in the build — the product, its app, its subscription tier, the support address — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

## Goal

Build one long, cheerful product page that sells exactly one object and never stops reminding the visitor of the price. A floating pill navigation rides at the top of the viewport. The hero shouts a big chunky headline over product imagery, three feature chips and a large adopt-style buy button. Below it, a featured-product block pairs a thumbnail gallery with a purchase panel — crowdfunding line, sale price against a struck-through regular price, quantity selector, add-to-cart button and trust notes. Then the page argues its case section by section: three how-it-works steps, phone compatibility rows, feature blocks about the talking app, a dress-up section for digital accessories, a row of six short talking clips, a comparison table against an ordinary magnetic stand, seven expandable FAQ rows, a dark closing call-to-action, a newsletter area and a footer. A sticky purchase bar sits at the bottom of the viewport with the product name, price and buy action. After a divider, a second, quieter FAQ page repeats the pill navigation over eleven expandable question rows, the newsletter area and the footer. The mood is bright and comic: white and light grey surfaces, black text, bright blue display lettering, small red and yellow accents, generously rounded cards and pill-shaped buttons everywhere.

## Rules

- Fictionalise everything: the product is Sir Grumbles. Do not name any real brand, shop platform, phone maker, app store, social network, crowdfunding site or person as if it belonged to this page. Generic words such as "magnetic", "wireless charging", "voice assistant", "app", "free shipping" and "returns" are fine. Phone categories are described generically — "recent magnetic phones", "magnetic Android handsets" — never by a real model line.
- One page build with two stacked documents: the homepage first, then a divider label, then the FAQ page. Do not build a cart, checkout, account area, search results, policy pages or product variants. Every link and button is an inert placeholder that must not navigate away, submit anything, open a drawer or change a cart count.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, intro loader, splash screen, percentage counter, age gate or enter gate: the page loads straight into the hero under the pill navigation.
- No real photography, logos, badges, screenshots or artwork. Every image and clip area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: bulldog charger holding a phone". Never hotlink an image and never include a video or audio element; the six talking clips and the how-it-works clip are static panels, and nothing autoplays or makes sound.
- All links are inert placeholders pointing at example destinations such as `https://sir-grumbles.example/` paths or `#` anchors. Contact details use `.example` domains only, for example `hello@sir-grumbles.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Accent colours beyond those are described in words only; do not invent extra hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a chunky rounded display face for headlines, large and tight, and a plain humanist sans-serif for body copy, buttons and navigation.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, every transition in §8A becomes instant, the sticky bar is simply present, FAQ rows open and close without animation, and all content is visible and still.
- Keep the page accessible: one `main` landmark per stacked document region, a logical heading order, visible focus states, real buttons where a control is a button, native disclosure rows for every FAQ question, a proper table for the comparison, and captions on placeholder boxes.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript. No frameworks, no external requests, no analytics, no web fonts, no form submission.

# Replica Specification

## §1 Palette and type

Measured palette — use these four values and no other hexes:

- White `#fff` — the dominant page and card surface, and the light text on the dark closing panel.
- Black `#000` — primary text, borders at full strength, and the darkest button fills.
- Near-black ink `#111417` — the deep blue-black used for the dark closing call-to-action panel, footer text blocks and the strongest secondary surfaces.
- Bright sky blue `#3295e0` — the headline lettering colour and the main accent for markers, links and selected states.

Described in words only, with no measured hex claimed: light grey section washes behind alternating blocks; a deeper blue for small markers and link hover states; and small red and yellow accents confined to badges, price flashes and artwork panels, never as large fields behind body text. Derive greys and hairlines from the black and ink above at reduced opacity over the white ground. The sticky purchase bar and the pill navigation sit on white with soft shadows; the closing panel inverts to the near-black ink with white text and the sky blue kept for its accents.

Typography by character: headlines use a chunky, rounded, slightly condensed display face, set large with tight line-height and tight letter-spacing, often in the sky blue or black. Body copy, buttons, navigation, prices and table text use a plain humanist sans-serif at a comfortable reading size with generous line-height. Eyebrows and chips are small, bold and uppercase with wide letter-spacing. Prices are large and bold, with the regular price smaller and struck through beside the sale price. Shape language is uniformly soft: the navigation is a full pill, buttons are pills, cards, accordion rows, gallery frames and panels carry generously rounded corners, and the sticky purchase bar is a wide rounded bar floating above the bottom edge. Shadows are soft and diffuse; separation comes from grey washes and shadow, not hard borders.

## §2 Page structure at a glance

The homepage is one long scrolling document under a fixed pill navigation, in this order:

1. Floating pill navigation — product name, three menu links, account and cart actions, adopt call-to-action.
2. Hero — display headline, two-line supporting statement, three feature chips, large buy button, price, product imagery.
3. Featured product — thumbnail gallery beside a purchase panel with crowdfunding line, prices, quantity selector, add-to-cart, trust notes and three accordion rows.
4. How it works — counted heading over three numbered steps: plug, snap, tap.
5. Compatibility — heading, subheading, four phone-category rows and an adapter note.
6. Features — heading over blocks for talking back, a three-level grouchiness slider, a hands-free wake word and task help, the last two marked as the paid tier.
7. Dress-up — heading over copy about digital accessories, colour palettes and voices.
8. Talking clips — counted heading over a row of six static clip panels.
9. Comparison — counted heading over a table against a typical magnetic stand.
10. FAQ — counted heading over seven expandable question rows and a link to the full FAQ page.
11. Closing call-to-action — dark panel, heading, supporting copy, add-to-cart button, price and trust line.
12. Newsletter and footer — counted newsletter heading, static email field, sign-up label, link columns, copyright line, policy links and social links.
13. Sticky purchase bar — fixed at the bottom of the viewport, product identification, price and buy action.

After a plain divider label, the FAQ page follows in the same document: the same pill navigation, a large FAQ heading, eleven expandable question rows, then the newsletter area and footer repeated. There is no cart drawer, search overlay, account area, lightbox or checkout anywhere in the build.

## §3 Pill navigation and hero

The navigation is a floating rounded bar fixed at the top of the viewport, inset from the edges, white with a soft shadow, and it stays fixed while the page scrolls beneath it. From the left it carries the product wordmark "Sir Grumbles" in the display face, then three menu links in this invented spirit: "Getting started", "FAQ" and "Support". At the right sit an account action, a cart action and a pill-shaped adopt call-to-action in the sky blue. All of them are inert placeholders. On the FAQ document the same bar repeats identically.

The hero opens with a large display headline in the chunky rounded face, naming the product as a bulldog phone charger with plenty to say — invented copy in this spirit: "The bulldog charger that talks back." Beneath it, a two-line supporting statement, also invented: it snaps to the back of the phone, charges it magnetically, and keeps up a running commentary while it does so. Three feature chips in a row cover fast magnetic charging, the voice assistant and the design, each a small rounded label with a simple mark. Below the chips sit a large pill buy button with adopt-style wording, in this spirit "Adopt yours today", and the price shown as $69 beside it. The product imagery is a large placeholder panel captioned "Placeholder: bulldog-shaped charger holding a phone upright", with smaller placeholder panels for alternate angles if the layout wants them. The hero ground is white or the palest grey wash, the headline lettering mixes black with the sky blue, and nothing in the hero moves on load beyond what §8A records.

## §4 Featured product and purchase panel

The featured-product block is two columns on a wide viewport: a gallery on one side, the purchase panel on the other. The gallery is one large placeholder frame captioned "Placeholder: product front view" over a row of thumbnail placeholder panels captioned for side, back, in-hand and on-desk views. Thumbnails are static in the build; selecting one changes nothing (see §8A). The purchase panel carries the product title in the display face, then a crowdfunding line recording 166 supporters and 237% funded, presented as a small badge-like statement. The price block shows the sale price $69.00 large and bold against the regular price $79.00 struck through. A short invented description follows: a six-inch-tall bulldog that holds the phone magnetically, charges it wirelessly and talks through the companion app. An adapter-required note states plainly that the wall adapter is a separate purchase. A quantity selector shows a minus button, the number 1 and a plus button, all inert. A full-width pill add-to-cart button follows, then three trust notes in a row or stack: free US shipping, 30-day returns and the free app. Below the panel, three accordion rows cover the overview, what is in the box and shipping and returns. The box contents are data: the charger unit, a charging cable and a stick-on magnet ring for handsets without built-in magnets. The shipping row records that US delivery costs nothing, overseas orders are not taken yet, and an unused unit in its original box may be returned within 30 days with return postage on the buyer.

## §5 How it works, compatibility and features

How it works carries a counted-style heading in this invented spirit, "Three steps to a grouchier desk", over three numbered steps, each with a number badge, a short heading, a paraphrased explanation and a placeholder artwork panel. Step one, plug: connect the charger to a suitable USB-C power adapter. Step two, snap: the phone clicks onto the bulldog's magnetic back and starts charging. Step three, tap: tap the dog or use the wake word and it answers through the app. One static placeholder panel stands in for the how-it-works clip, captioned "Placeholder: how-it-works clip"; it does not play.

Compatibility opens with a playful heading in this spirit, "All belly, plenty of battery", and a compatibility subheading, then four phone-category rows, each with a status mark. Recent magnetic phones attach directly. Magnetic Android handsets attach directly. Other wireless-charging handsets use the supplied stick-on magnet ring. Handsets without wireless charging cannot use it at all. An adapter note closes the section: a 20W or 25W class USB-C PD adapter suits it, while basic 5V bricks and laptop, television or car ports do not.

Features opens with a heading in this spirit, "Muscles outside, mischief inside", over feature blocks. Talking back: the app gives the dog a voice that comments on charging, timers and small talk. A grouchiness slider with three named levels — invented labels in this spirit: "Mildly put out", "Properly grouchy" and "Full outrage" — rendered as a static segmented control. A hands-free wake word block and a task-help block (reminders, timers, quick questions) are each marked with a small paid-tier badge. Two placeholder panels stand in for the phone-platform store badges, captioned as placeholders, with a note that the app is free to download on both platforms and the paid tier is an optional subscription charged through the platform stores. The free tier allows ten voice minutes daily, capped at forty monthly; the minimum age is 16.

## §6 Dress-up, talking clips and comparison

Dress-up carries a heading in this spirit, "Dress him up, he dares you", over copy recording more than 100 digital accessories across 5 colour palettes and multiple voices, with a few looks free and the full set behind the paid tier. A row of placeholder panels shows the dog in different digital outfits, captioned as placeholders; nothing is selectable.

Talking clips carries a counted-style heading in this spirit, "Six clips of pure attitude", over a row of six static clip panels, each captioned "Placeholder: talking clip" with a small play-shaped mark drawn as decoration. A note under the row says tapping a clip gives sound on the real product page; in the build the panels are inert, silent and still, with no video or audio element anywhere.

Comparison carries a counted-style heading in this spirit, "Against an ordinary stand", over a real table comparing Sir Grumbles with a typical magnetic stand across five rows: magnetic charging (both have it), personality (only the dog), talking back (only the dog), design (bulldog versus plain stand) and price ($69 against a $60–110 range for the typical stand). The product column is highlighted with the sky blue or a pale wash; check and cross marks are text or simple drawn marks, not icon-font glyphs.

## §7 FAQ, closing panel, newsletter and footer

The homepage FAQ carries a short counted-style heading, simply "Questions", over seven expandable question rows built as native disclosure elements with a plus marker that rotates when open (see §8A). Questions and answers are invented in this spirit, covering phone compatibility, cases, the power adapter, whether the app is needed, app pricing, shipping and returns. A link under the rows points to the full FAQ document further down the page and is an inert anchor.

The closing call-to-action is a dark near-black ink panel with light text: a grouchy-but-lovable heading in this spirit, "Grouchy on the outside, loyal on the charger", a line of supporting copy, an add-to-cart pill button, the $69 price and a trust line repeating free US shipping and 30-day returns.

The newsletter area carries a counted-style heading in this spirit, "Get the grumble-letter", a line of supporting copy, a static email field rendered as a non-submitting input or styled box, and a sign-up pill button. Nothing is submitted and no address is collected. The footer below it has link columns in this spirit — getting started, FAQ, support, shipping, returns, app privacy and terms — a 2026 copyright line for the fictional product, policy links for privacy, refunds, shipping and contact information, and four social links named generically by platform type rather than by real network: photo feed, short clips, micro-posts and discussion posts, all inert `.example` placeholders. A support address such as `hello@sir-grumbles.example` may appear in the footer.

The FAQ document after the divider repeats the pill navigation, then a large FAQ heading and eleven expandable disclosure rows. The topics, in order, are facts: phone compatibility, cases, the power adapter, whether the app is needed, app pricing and subscription, an Android app, the uncensored mode and children, voice-data handling, shipping destinations and cost, the return policy, and a closing still-stuck help row. Questions and answers are invented in that spirit, carrying the same data values as the homepage: the 20W or 25W adapter class, ten free voice minutes daily capped at forty monthly, minimum age 16, free US shipping with no overseas orders yet, and 30-day returns on an unused unit in its original box. The newsletter area and footer repeat below the questions.

The sticky purchase bar is a wide rounded white bar fixed at the bottom of the viewport with a soft shadow, carrying a small placeholder product thumbnail, the product name, the $69 price and a buy pill button. In the build it is visible and static from the start; it carries the measured transition from §8A but no scroll trigger is built, and it must not cover footer content irretrievably — give the document bottom padding so the last footer line can scroll clear of it.

## §8A Motion Table

Rendered re-capture update (batch 109): capture completed at 1440x900 (36 started; page height reported as one viewport, so desktop scroll coverage is unverified) and 390x844 (page height 9688, 299 started), superseding the no-capture note below. Rendered timings include hero-in 1000 ms linear with 0/100/200/300 ms delays, nav item-in 700 ms, nav glass-in 900 ms delay 150 ms, reveal opacity/transform 900 ms cubic-bezier(0.16,1,0.3,1) with 0-210 ms delays on mobile, and call-to-action background/shadow 300 ms ease with rotate/scale 450 ms cubic-bezier(0.34,1.56,0.64,1). Pulse 2000 ms is a loading artifact, recorded do-not-build.

Motion evidence note: rendered-animation capture for this page could not be completed — the shared capture slots stayed occupied for the full polling window, so no desktop or mobile rendered capture exists and rendered motion is honestly unknown. The timings below are therefore measured-CSS values from the site's own stylesheets, labelled as such, combined with the earlier live observation recorded in the source specification. Nothing below is presented as rendered-verified, and anything without a measured value is "not recorded".

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Sticky purchase bar slides up and fades in | Scrolling past the hero | Fixed purchase bar at the bottom of the viewport | 300ms | not recorded | cubic-bezier(0.32, 0.72, 0, 1) | Live-observed sliding in after scrolling past the hero; measured-CSS transition of transform, opacity and display on the bar, from transparent and translated below the viewport to full opacity in place. Rendered capture unavailable, so not rendered-verified. In the build the bar is visible and static, carrying this transition, with no scroll trigger. |
| 2 | FAQ row background and shadow change; plus marker rotates 45 degrees | Clicking a question row open or closed | FAQ disclosure rows on the homepage and the FAQ document, and their plus markers | 200ms | not recorded | not recorded | Live-observed rows responding on click; measured-CSS transitions on the row background and shadow and on the marker transform, with no timing function declared, so no easing is claimed. Rendered capture unavailable. Built with this transition on native disclosure rows. |
| 3 | Gallery thumbnails respond | Hovering or clicking a thumbnail | Product gallery thumbnails | not recorded | not recorded | not recorded | Live-observed responding on hover and click; no measured value maps to the gallery thumbnails themselves — the measured thumbnail transitions belong to a lightbox dialog that is not part of this build — so no duration is claimed and thumbnails stay static. |
| 4 | Talking clips play automatically | Clips coming into view while scrolling | Row of six short product clips | not recorded | not recorded | not recorded | Live-observed playing automatically in their row; video playback has no measured CSS duration. Not built as video; rendered as static panels. |

Measured-CSS entrance and hover values also exist in the site's stylesheets — hero line and button entrances, navigation glass and item entrances, a script-gated scroll reveal, button hover transitions and a navigation call-to-action transition — but none was separately live-observed and rendered capture was unavailable, so none is claimed as a row above and none is built as motion. If a later rendered capture confirms them, they can be promoted into this table with their measured values; until then the hero, navigation and sections simply appear, fully visible, on load.

## Responsive

Responsive behaviour beyond one desktop size was not verified for the reference layout, so treat the following as a sensible build treatment rather than a measured claim, and do not present any breakpoint below as observed. On wide viewports the featured-product block is two columns, the steps and feature blocks sit in rows, the six clip panels form one row or a three-by-two grid, and the comparison table uses its full width. As the viewport narrows, the gallery stacks above the purchase panel, steps and features stack into one column, clip panels wrap two or three across, the pill navigation sheds its menu links before it sheds the wordmark and buy action, and the sticky purchase bar stays full-width at the bottom with the price and buy button always reachable. Headline type scales down fluidly so the hero never overflows horizontally, placeholder panels keep their aspect ratios, and the comparison table may scroll horizontally inside its own container on very narrow screens rather than crushing its columns. No horizontal page scroll at any width.

## What does not exist

- No cookie, consent or privacy banner, dialog or notice of any kind, in any language — and no accessibility widget button either.
- No cart drawer, cart page, checkout, accelerated-checkout buttons, search overlay, account area, login or sign-up flow.
- No lightbox or image zoom dialog; gallery thumbnails never open anything.
- No video or audio element, no autoplay, no sound on tap, no voice playback of any kind.
- No real photography, logos, store badges, social icons or artwork; every visual is a labelled placeholder panel.
- No working quantity selector, add-to-cart, newsletter submission or form of any kind; hidden fields and tokens do not exist in the build.
- No announcement bar, countdown, pop-up, exit-intent modal, chat widget or age gate.
- No second product, variant picker, colour selector or bundle offer; the page sells one object.
- No real brand, platform, phone model, app store or social network names anywhere; no external links and no `.com` addresses — placeholders use `.example` only.

## Build

Build a single self-contained HTML file with embedded CSS and at most a small amount of vanilla JavaScript; native disclosure rows need no script at all. Use semantic landmarks: a header for the pill navigation, one `main` for the homepage sections, sections with labelled headings, a real table for the comparison, and a footer. Placeholder media are flat panels in the palette colours or their opacity-derived tones, each with a visible caption and an appropriate role and label. Keep the sticky bar and pill navigation fixed with soft shadows and enough document padding that neither hides content. Apply exactly the motion in §8A and nothing else: no entrance animations, no scroll reveals, no hover lifts beyond an instant or §8A-recorded change, no marquee, no parallax. With `prefers-reduced-motion` set, all transitions become instant. Focus states must be visible on every link, button and disclosure summary, and the plus markers must not be the only indication that a row can open.

## Verify

Check the finished page against this specification: the pill navigation is fixed and complete; the hero has the headline, supporting statement, three chips, buy button and $69 price; the purchase panel shows 166 supporters, 237% funded, $69.00 against $79.00, the adapter note, quantity selector, add-to-cart and the three trust notes; the steps read plug, snap, tap; the four compatibility rows and the 20W/25W adapter note are present; the grouchiness slider has three named levels and both paid-tier blocks are badged; dress-up records 100+ accessories and 5 palettes; there are exactly six static clip panels and no video or audio element; the comparison table has five rows and the $60–110 range; the homepage has seven FAQ rows, the FAQ document eleven, all native disclosures; the dark closing panel, newsletter area, footer and sticky bar are present; only the §1 hex values appear; no real brand or network is named; every link is inert or `.example`; no banner of any kind appears; and every motion value on the page matches §8A, with anything marked "not recorded" left static or instant.
