---
title: Fenn and Field
sourceUrl: https://www.vogel.haus/
siteType: Agency & Studio
author: tole
tags: app-studio, pill-nav, constellation-hero, app-cards, receipt-footer
---

# Fenn and Field

## Role

You are a front-end developer building the homepage of Fenn and Field, a small app design and development studio, plus a second view for one of its own apps. The homepage opens under a floating pill-shaped navigation bar on a dark navy hero with a small constellation graphic and a large centred serif headline. Below the hero sit two large app cards side by side, a short statement about the studio's work, a two-column studio section, a horizontal row of four review cards that the visitor can scroll sideways, and a footer built around a printed-receipt block centred on a dark ground. The second view is a centred hero for the studio's circadian rhythm app, Dayrise, with a download button and a way back home. There is no login, no checkout, no form, and no search anywhere in the build.

## Goal

The page should feel like a small studio that tends its products the way a gardener tends beds: calm, warm, and quietly confident. The dark hero reads as night sky, the two app cards carry the two brand colours at full strength — deep navy for the sleep app, vivid orange-red for the money app — and the light sections below breathe on warm off-white and pale grey. The receipt in the footer is the one playful gesture, a printed till slip thanking the visitor for stopping by. Type does the rest of the work: an elegant serif at large sizes for headlines, a plain sans-serif for everything else, and a monospace voice for the receipt. Every photograph, app screen, and graphic is a labelled placeholder box; no real imagery is loaded.

## Rules

- Use only the fictional studio name, app names, people, and copy written in this prompt. Invent no further products, clients, statistics, prices, team members, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; tones beyond those seven are described in words and mixed from them at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The constellation graphic is completely static. No twinkle, drift, parallax, or star animation is built, because none was measured.
- The review row never moves on its own. It is a sideways scroll-snap row the visitor scrolls by hand; no auto-scroll, carousel timer, or marquee is built.
- All links point to in-page anchors only. "Dayrise" in the navigation leads to the Dayrise view and "Back to Home" returns; every other navigation item, the announcement pill, the download button, and the footer links are static, inert text because their destinations were not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: studio interior photograph".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.
- Respect reduced-motion preferences: the one built motion sequence, the small-screen menu opening, becomes an instant state change under reduced motion.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep navy #081562: the Dayrise app card and the darkest brand tone, the colour of the sleep app.
- Vivid orange-red #fe4e02: the Tally app card and the announcement pill's accent, the colour of the money app.
- Night indigo #0e0b3d: the darkest end of the hero gradient and the dark footer ground.
- Warm off-white #faf6f0: the light section backgrounds below the hero.
- Pale grey #e0e0e0: review card faces, hairlines, and quiet panel edges.
- Warm white #fffdfa: the receipt paper and the lightest text on dark grounds.
- Near-black #111: body text on light sections and the receipt's printed ink.

Colour beyond these values — the lighter blue-grey the hero gradient fades toward, the soft blue of the studio placeholder, the muted tones inside app-screen placeholders — is described in words only and mixed from the seven colours above at partial opacity; no further hex value is introduced for them. The overall impression is a night-sky hero, two saturated product cards, warm paper-like light sections, and a white receipt on a near-black footer.

Typography by character only, never by name. Headlines use an elegant, high-contrast serif with tight letter-spacing, set very large — the hero headline is the largest type on the page, around eighty pixels on a wide screen, on a single line-height with slightly tightened tracking. Body text, navigation, buttons, and labels use a plain, neutral sans-serif at modest sizes. The receipt and other small printed details use a monospace face, like type from a till printer. Section headings such as "The apps we built." return to the serif, smaller than the hero but still generous, each ending with a full stop. Nothing is set in all capitals except the receipt's customer line.

## Floating pill navigation and announcement

Centred near the top of the page, floating over the hero, sits a pill-shaped navigation bar: a fully rounded capsule with a soft translucent ground, holding a small brand mark at its left end and five items in plain sans-serif — "Dayrise", "Tally", "Work", "About", and "Journal". The bar stays in place as the page scrolls beneath it. Only "Dayrise" is a working link, leading to the Dayrise view; "Tally", "Work", "About", and "Journal" render as static, inert text in the same style, because their destinations were not verified. Hovering the navigation items produced no visible change in observation, and no hover effect is built for them beyond the measured transitions recorded in the motion table, which are not assigned to a hover trigger.

Below the navigation, still over the dark hero, sits a smaller announcement pill reading "Tally 2026.2 is here", with the orange-red as its accent. It renders static and inert; its destination was not verified, hovering it produced no visible change, and it opens nothing. On narrow screens the pill navigation collapses to the brand mark and a menu toggle button at the right end; choosing the toggle opens the menu with the measured sequence in the motion table, the toggle's two lines rotating into a cross while the menu contents fade in.

## Hero — constellation and headline

The hero fills the first screen with a dark navy-blue gradient, deepest at the top and fading toward a lighter blue-grey lower down, with white text centred throughout. Near the top centre, above the headline, sits a small constellation graphic: a cluster of tiny white star dots joined by hairline strokes, roughly two hundred and sixty pixels wide, centred horizontally. It is built as a labelled placeholder panel — "Placeholder: constellation star graphic" — with the star dots drawn as small pale points on the dark ground. It does not twinkle, drift, or respond to the pointer; it is a still piece of night sky.

Beneath it, in the large elegant serif, centred, the headline reads: "Good apps are not shipped. They are tended." Below the headline, in plain sans-serif at a comfortable reading size, the subtext reads: "From the first sketch to the store shelf, we design and build calm, reliable apps that people genuinely keep." Nothing else competes in the hero: no buttons, no statistics, no logos, no scroll cue is built, because none was verified as part of the settled desktop hero. The hero is present and settled on arrival; reloading shows the same hero with no load animation, and none is built.

## The apps we built

On the warm off-white ground below the hero, the serif section heading reads "The apps we built." Beneath it, two large app cards sit side by side with a clear gutter between them, each card a tall rounded panel in its brand colour with white text.

The left card is deep navy #081562. It carries the app name "Dayrise" and the line "A circadian rhythm companion for phone and watch. Waking up to a better day." Inside it, a labelled placeholder box stands in for the app screens: "Placeholder: Dayrise app screens on phone and watch". The right card is vivid orange-red #fe4e02. It carries the app name "Tally" and the line "A friendly companion for your finances. Money, minus the stress." Its placeholder reads: "Placeholder: Tally app screens on phone". The cards are static: hovering them produced no visible change in observation, and no lift, tilt, or enlargement is built. The measured two-hundred-millisecond transform transitions recorded for the product pair in the motion table are not assigned to a hover effect, because no such effect could be verified on screen.

## Work

Below the app cards, a short statement section headed "Work" in the serif. Its body copy, set large and plain, reads: "We care deeply about the products we build, and the people who use them." A second, shorter line follows: "The apps we make." That is the whole section — no project grid, no client logos, no case-study links, and no figures are built, because none belongs to the verified structure of this page. The restraint is deliberate: the two app cards above are the portfolio, and this section simply says so in words.

## Our studio

The next section is headed "Our studio." in the serif and splits into two columns. On one side, plain sans-serif text reads: "We are a small team of designers, engineers, and product people." On the other side sits a labelled placeholder box for the studio photograph: "Placeholder: studio interior photograph", in a soft blue-grey tone mixed from the palette. No team member names, portraits, headcount, founding year, or office address is built, because none was verified for this page. The two columns are vertically centred against each other, and the section keeps the warm off-white ground.

## Kind words

The testimonials section is headed "Kind words." in the serif. Beneath it runs a horizontal row of four review cards on pale grey faces with near-black text, arranged in a sideways scroll-snap row: the row scrolls horizontally by hand, cards snapping gently into place, with the next card partly visible at the edge to invite the scroll. The row never advances on its own; no auto-scrolling motion was seen or measured, and none is built. Each card carries one quotation and one attribution, in this order:

1. "Their creativity, enthusiasm and work ethic set them apart from anyone I have worked with." — "Rowan Ellis, CTO"
2. "They take full ownership of everything they do and deliver at the highest quality." — "Maren Vos, CEO"
3. "The best team I have worked with in my twenty-plus-year career." — "Joris Lindt, CTO"
4. "They are the first team that actually understood our users." — "Saskia Renner, PM"

The cards are plain text: no star ratings, no company logos, no portraits, and no links accompany them, and choosing a card opens nothing.

## Footer — the receipt

The footer sits on the dark night-indigo ground. Centred on it is a printed-receipt block: a narrow warm-white paper card, set in the monospace face with near-black ink, reading from top to bottom:

- "Receipt"
- "Customer" — "YOU"
- "Services" — "Good apps, built with care."
- "Date" — "7/1/2026 12:20"
- "Thank you for visiting the studio."
- "Do not watch user"
- "Please come again."

The odd line "Do not watch user" is kept exactly as written; it is part of the receipt's character and is not corrected, explained, or removed. Label-and-value lines sit on shared rows with the label at the left and the value at the right, separated by dotted leader lines in the manner of a till slip, and the closing lines are centred. Below the receipt, in small plain sans-serif on the dark ground, a row of footer links reads: "Fenn and Field", "Dayrise", "Tally", "Work", "About", "Journal", "Professional network", "Video channel", "Social feed", "Design community", "Code host", "Photo feed", "Privacy Policy", and "Terms of Service". All of them render static and inert, because their destinations were not verified. Beneath the links, two closing lines read "© 2026 Fenn and Field Studio. All rights reserved." and "Made with care in a canal-side city". No newsletter field, address, or contact button is built.

## Dayrise view

Choosing "Dayrise" in the navigation replaces the homepage with a second view of the same page, shown and hidden in place rather than as a separate document. It is a centred single-column hero on the deep navy ground with white text. The view's title line reads "Dayrise: Circadian Rhythm App for Phone and Watch". In the large serif, centred, the headline reads: "Waking up to a better day." Beneath it, in plain sans-serif: "Sleep at the right time, wake at the right time, and start your day with more energy." Below the copy sits a labelled placeholder box, "Placeholder: Dayrise app screens on phone and watch", and a single download button reading "Download the app". The button renders static and inert, because its destination was not verified. A "Back to Home" link returns to the homepage; it is a build device for moving between the two views. No pricing, feature list, screenshot gallery, or testimonial is built into this view, because none was verified as part of its settled hero. Switching between the views is plain, with no page transition, because none was recorded.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with stepwise scrolling through the full page, hovering at each scroll step, and a click pass over non-anchor buttons. On desktop, no animations were recorded as started and none as cancelled; every animation snapshot was empty and the sampler recorded no changing element, across a page about 5307 pixels tall. On mobile, seven animations were recorded as started and two as cancelled, across a page about 5606 pixels tall, and all seven belong to a single event: the menu toggle being chosen and the small-screen menu opening. No keyframe animation exists in the measured stylesheets, and no script-driven animation was running at any snapshot on either viewport outside that menu sequence. No intro gate was found on either viewport. The headline finding is that the page is essentially still: the constellation, the app cards, and the review row never move, and the only motion that actually fired in rendered capture is the mobile menu opening.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Menu toggle lines to cross | Choosing the menu toggle on a narrow screen | The two line spans inside the toggle button | Each line rotates by transform into a cross; sampling caught the rotation settling at about forty-five degrees with a small upward shift | 320 ms | 0 ms | ease | Transform only; one iteration; fill backwards | Measured in rendered capture on mobile; this is built |
| Menu contents fade in | Choosing the menu toggle on a narrow screen | The brand mark and the mobile menu container | Opacity rises from 0 to 1; sampling caught both elements moving from fully transparent to effectively opaque | 320 ms | 100 ms | ease-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on mobile as script-driven animation; this is built |
| Menu toggle slide | Choosing the menu toggle on a narrow screen | The toggle button itself | The button slides horizontally by transform from a large leftward offset to its resting place | 480 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transform only; one iteration; fill none | Measured in rendered capture on mobile as script-driven animation; this is built |
| Navigation bar resize | The menu opening on a narrow screen; any desktop trigger was not isolated | The floating navigation bar | Width and height change together as the bar expands for the open menu; both recordings were cancelled before completing, consistent with the resize being interrupted or superseded | 480 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Width and height only; one iteration; fill backwards | Measured in rendered capture on mobile and matching the measured stylesheet value; the bar's settled sizes are built, and the resize transition is applied to the menu opening only |
| Navigation colour and corner | Not isolated | The floating navigation bar | Colour change at the shorter duration; corner radius change at the longer duration | 320 ms colour; 480 ms corner radius | not recorded | cubic-bezier(0.4, 0, 0.2, 1) for the corner radius; colour easing not recorded | not recorded | Measured stylesheet values only; nothing matching fired in rendered capture on either viewport, so no colour or corner animation is assigned a trigger |
| Navigation edge fades | Not isolated | The navigation bar's before and after pseudo-elements | Opacity change on each pseudo-element | 360 ms | not recorded | not recorded | not recorded | Measured stylesheet values only; not recorded in rendered capture, so no edge fade is built |
| Navigation second rule | Not isolated | The floating navigation bar | Background, colour, and width change together | 200 ms | not recorded | not recorded | not recorded | Measured stylesheet values only; not recorded in rendered capture, so this rule is not built as a separate behaviour |
| Product pair transform | Not isolated; hovering the app cards produced no visible change | The two app-card links and their pictures | Transform change on each card link and on the picture inside it | 200 ms | not recorded | not recorded | not recorded | Measured stylesheet values only; no animation started on desktop during the hover pass, so the cards are built static with no hover transform |
| Book cover transform | Not isolated | A book-cover element | Transform change | 500 ms | not recorded | cubic-bezier(0.2, 0.7, 0.2, 1) | not recorded | Measured stylesheet value only; no book section belongs to the verified page structure, so no book element and no such motion is built |
| Constellation twinkle or drift | Load or continuous, presumed | The constellation graphic | No visible motion; the element is a static, absolutely positioned graphic with no animation rule | not recorded | not recorded | not recorded | not recorded | Not recorded in rendered capture or stylesheet — build the constellation completely still |
| Review row auto-scroll | Continuous, presumed | The review card row | No auto-scrolling motion; the row is a horizontal scroll-snap container with no animation rule | not recorded | not recorded | not recorded | not recorded | Not recorded — build a hand-scrolled scroll-snap row that never moves on its own |
| Announcement pill and navigation hover | Hover | The announcement pill and navigation items | No visible change on repeated hovering | not recorded | not recorded | not recorded | not recorded | Not recorded — build both static and inert |
| Load or reload entrance | Load | The hero | The same settled hero on reload, with no fade or entrance captured; desktop capture recorded no started animation at all | not recorded | not recorded | not recorded | not recorded | Not recorded — build the hero settled on arrival |
| View switch | Choosing "Dayrise" or "Back to Home" | The homepage and Dayrise views | No transition between the two views was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — switch views plainly with no invented timing |

No other motion exists in the build. There is no scroll reveal, no parallax, no carousel timer, no counter, no cursor follower, and no auto-playing media. Apart from the small-screen menu opening, the page's kinetic character is stillness: a fixed night-sky hero, two saturated cards, and a receipt.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured about 5307 pixels tall and the mobile page about 5606 pixels tall, so the same sections stack taller on a narrow screen. On desktop, no animation started during scrolling and hovering; on mobile, the only motion was the menu-opening sequence in the motion table, triggered by the menu toggle that replaces the full navigation row. No breakpoint values were recorded, and the exact small-screen arrangement of every section was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the pill navigation with the brand mark and menu toggle, keep the announcement pill beneath it, centre the constellation and headline with the serif scaled down to fit, stack the two app cards vertically with Dayrise above Tally, stack the studio split with text above the placeholder, and keep the review row as a sideways scroll-snap row with one card mostly in view. The receipt stays centred at a comfortable reading width, and the footer links wrap into centred rows. Nothing scrolls horizontally at the page level at any width; only the review row scrolls sideways, by hand. Under reduced-motion preferences, the menu opens instantly with no fade, slide, or rotation.

## What does not exist

- No constellation twinkle, drift, parallax, or pointer response; the star graphic is still.
- No review row auto-scroll, carousel timer, or marquee; the row moves only by hand.
- No app-card hover lift, tilt, enlargement, or colour change.
- No load animation, entrance sequence, scroll reveal, or page transition.
- No book section or book-cover element, despite the measured stylesheet rule recorded in the motion table.
- No project grid, client logos, statistics, pricing, or case-study links.
- No team names, portraits, headcount, founding year, or office address.
- No star ratings, company logos, or portraits on the review cards.
- No form, login, signup, checkout, search, or newsletter field.
- No working destinations for "Tally", "Work", "About", "Journal", the announcement pill, the download button, or the footer links; all are inert text.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, app screens, or artwork; every image is a labelled placeholder box.
- No audio or video of any kind.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic elegant serif stack for headlines, a generic plain sans-serif stack for body and navigation, and a generic monospace stack for the receipt, with the seven measured colours only. Lay out the homepage in order: the floating pill navigation with brand mark and "Dayrise", "Tally", "Work", "About", "Journal"; the inert announcement pill "Tally 2026.2 is here"; the dark gradient hero with the static constellation placeholder, the headline "Good apps are not shipped. They are tended.", and its subtext; "The apps we built." with the navy Dayrise card and orange-red Tally card side by side; the "Work" statement; the "Our studio." split with its photograph placeholder; "Kind words." with the four review cards in a hand-scrolled scroll-snap row; and the dark footer with the monospace receipt, inert footer links, and closing lines. Build the Dayrise view as a second view of the same page, switched in place: title line, headline "Waking up to a better day.", supporting copy, app-screen placeholder, inert download button, and "Back to Home". "Dayrise" and "Back to Home" switch between the views; every other item is inert text. Implement only the measured menu motion: on narrow screens, choosing the toggle rotates its two lines into a cross over 320 ms with ease, fades the brand mark and menu container from transparent to opaque over 320 ms with a 100 ms delay and ease-out, slides the toggle into place over 480 ms with cubic-bezier(0.4, 0, 0.2, 1), and resizes the navigation bar over 480 ms with the same easing; under reduced motion all of it is instant. Build nothing else that moves.

## Verify

- The floating pill navigation sits centred over the dark hero with the brand mark and the five items in order, the announcement pill beneath it, and only "Dayrise" responds as a link.
- The hero shows the static constellation placeholder above the centred serif headline "Good apps are not shipped. They are tended." and its subtext, settled on arrival with no entrance motion and no twinkle.
- "The apps we built." presents the deep navy Dayrise card and the vivid orange-red Tally card side by side with their lines and labelled placeholders, and hovering them changes nothing.
- The "Work" statement and the "Our studio." split read exactly as specified, with no logos, figures, team names, or address added.
- "Kind words." shows the four quotations with their attributions in order, in a row that scrolls sideways by hand with gentle snapping and never advances on its own.
- The footer receipt reads exactly as specified, including "Do not watch user", on warm-white paper over the dark ground, with inert footer links and the two closing lines beneath.
- Choosing "Dayrise" switches in place to the Dayrise view with its title line, headline, copy, placeholder, inert download button, and "Back to Home"; switching back restores the homepage with no transition.
- Only the seven measured hex values appear in the build, type follows the serif, sans-serif, and monospace character described, and no real imagery is loaded.
- At 390 px wide the navigation collapses to brand mark and menu toggle, the sections stack, the review row still scrolls by hand, nothing scrolls horizontally at the page level, and choosing the toggle opens the menu with the measured 320 ms and 480 ms timings, instantly under reduced motion.
- No banner, popup, form, login, checkout, search, audio, video, or external request appears anywhere.
