---
title: Tern Trail Outdoor Dog Care
sourceUrl: https://moremud.co
siteType: E-commerce
author: tole
tags: dog care, e-commerce, outdoor, editorial commerce, product story
---

# Tern Trail Outdoor Dog Care

## Role

You are a senior front-end builder recreating a single e-commerce homepage as a faithful, self-contained page. Build the page described below, in English, with the fictional brand, fictional copy, fictional people, and fictional prices given in this specification. Treat every labelled placeholder box as a stand-in for photography, film, or a press wordmark: draw the box, label it clearly, and keep its proportions, cropping behaviour, and position in the layout. Do not fetch stock imagery, do not hotlink assets, and do not invent extra sections, popups, banners, account flows, or checkout steps beyond what is specified here.

## Goal

The page sells one hero product for dogs that spend their days outside, and it argues a point of view before it asks for a purchase. A visitor should understand within the first viewport that this is daily, unscented, dog-first care rather than perfumed pampering, then be led through a short manifesto, a strip of press praise, three plain-spoken reasons the product exists, a full-bleed film moment, a community gallery, and a newsletter invitation in the footer. The tone is blunt, dry, and confident: short declarative sentences, large tight headlines, small mono labels, and generous white space around black type. Commerce controls stay quiet and functional so the argument carries the page.

## Rules

- Use only the fictional brand name, product names, quotations, prices, and contact details written in this specification. Any email address or outbound link you need must use a `.example` address, for example `hello@terntrail.example` or `https://terntrail.example/shop`.
- Keep the page to one homepage. Navigation items, account, and bag are visual controls on this page; do not build product detail pages, a working cart, sign-in, search results, or checkout.
- Media is always a labelled placeholder box with a short caption inside it, such as `[Photo: wet spaniel shaking off river water]`. Placeholder boxes must preserve the aspect ratios and full-bleed or inset behaviour described per section.
- Do not add a cookie banner, consent wall, newsletter popup, discount modal, chat widget, age gate, or any overlay that interrupts reading. The only signup form is the one described in the footer.
- Do not add prices, ratings, review counts, ingredient claims, veterinary claims, or delivery promises beyond the fictional ones stated here.
- Motion must stay inside the measured timings in the motion table. Where the table says a timing is not recorded, either keep that element still or use a plain, immediate state change; never invent a duration or easing for it.
- Keep type to the two character families described in the palette and type section: a sturdy grotesque sans for headlines and body, and a plain monospace for small labels and details. Do not name or load a proprietary typeface.

# Replica Specification

## §1 Palette and type

The measured palette is almost entirely black, white, and warm grey, which is the point: photography and film supply the colour, while interface chrome stays neutral and editorial.

- `#000` — primary ink: headlines, body copy, header text, filled buttons, and dark bands.
- `#fff` — page ground, reversed type on black, input fields, and light cards.
- `#cecec7` — warm stone grey for hairline borders, section dividers, and quiet panel fills.
- `#c3c3bb` — slightly deeper stone grey for secondary borders and muted placeholder fills.
- `#878778` — olive-tinged mid grey for small captions, placeholder labels, and de-emphasised meta text.
- `#666666` — neutral mid grey for secondary paragraph text where black would shout.
- `#e6e6e6` — pale grey for soft panel backgrounds and input-adjacent fills.

Use black and white as the dominant pair. Stone greys should read as paper and concrete, never as blue-grey corporate chrome. There is no bright accent colour in the interface; if a state needs emphasis, invert black and white rather than introducing a hue. Error or sale colour is not part of this homepage vocabulary.

Typography pairs a sturdy grotesque sans, used at medium, semibold, and bold weights, with a plain monospace reserved for labels, eyebrow lines, bag counts, and small details. Headlines are bold, tightly leaded, and slightly tight-tracked: the largest heading runs at roughly forty pixels on a small phone, stepping up through the high forties at the first breakpoint to the mid seventies on wide screens, with line height tightening from about ninety percent to about eighty-five percent as it grows. Secondary headings sit in the high twenties on mobile and low forties on desktop, at medium weight with full line height. Body copy is a steady sixteen pixels at medium weight with about one hundred thirty percent line height. Small body text, captions, and footer links step down from there, while mono labels stay small and widely spaced relative to their size. Buttons use semibold sans at small sizes, never letterspaced display type. The overall impression is a printed field manual crossed with a fashion editorial: confident, plain, and a little severe.

Layout is a centred column with comfortable side padding that grows at larger widths. Hairlines in stone grey separate major bands. Corners are mostly square; inputs and some buttons carry a modest ten-pixel radius. Shadows are absent or negligible — separation comes from borders, inversion, and space, not elevation.

## Announcement bar and header

At the very top sits a slim announcement bar, black ground with white centred mono-style text, reading: "FREE UK SHIPPING ON ORDERS £30+". It is a single line, small type, with modest vertical padding, and it does not count down or dismiss. Its text crossfades on a slow cycle (see the motion table); alternate message wording is not recorded, so keeping this one line static is acceptable. Below it, the header is white with black text and a stone hairline beneath. On the left, the wordmark "TERN TRAIL" appears as a compact black logotype placeholder, roughly three times as wide as it is tall. In the centre on wide screens, navigation links read "Shop All", "About", "FAQ", and "Magazine", in small semibold sans with generous gaps. On the right, "Account" and "Bag 0" sit as quiet text controls, the bag count shown as a plain numeral after the word rather than a badge bubble. A small weather-style detail may sit near the announcement area as a mono label reading "— °C" as a placeholder for local conditions; keep it understated and never let it push the navigation out of line. On narrow screens the centre navigation collapses away and the header reduces to wordmark, account, and bag, with the announcement bar still pinned as the first line. The header should feel like a masthead, not an app toolbar: flat, bordered, and calm. Hover states on navigation are a simple opacity or colour shift within the measured transition timing in the motion table; no underlines slide in and no menus drop down on this page.

## Hero

The hero opens with a large photograph placeholder filling the width, labelled `[Photo: retriever mid-stride on a wet hillside path]`. Let the image area dominate the first viewport on desktop while remaining a strong, tall crop on mobile. Overlaid or directly beneath the photograph, depending on width, the headline reads "Everyday Essentials for Outdoor Dogs" in the largest bold grotesque, tight-tracked, broken across two or three lines. A single call to action, "shop now", sits as a black pill or squared black button with white lowercase semibold text, linking to `https://terntrail.example/shop`. There is no price in the hero, no star rating, no badge cluster, and no secondary button competing with it. The composition is deliberately spare: one animal, one claim, one button. Keep the headline left-aligned on desktop with the button beneath it; on mobile, stack headline then button with comfortable spacing and let the photograph keep its height so the page still opens with the dog, not with chrome.

## Manifesto block

Directly after the hero, a manifesto block repeats its argument in a loop-like rhythm. The copy reads: "Modern pet culture turned dogs into dolls — perfumed, polished, stripped of instinct. Tern Trail is here to change that. This is a new generation of dog care — rooted in instinct, sustainability, and respect. Care that restores a plainer, honester bond between humans and their dogs." Present this as large medium-weight sans text in a measured column, with the brand sentence given visual weight. In the reference layout the same paragraph cycles as if on a slow carousel; in this replica, show the paragraph once, fully legible, and only cycle it if you can do so without hiding text from a reader who does not interact. A loading placeholder state is not part of the finished page: never leave the word "Loading" visible in the delivered replica. Keep the block airy, with stone hairlines above or below, and resist adding icons, statistics, or supporting bullets here. The repetition is rhetorical, not informational, so one clean statement beats three faded copies.

## Press praise strip

Next comes a press strip: a horizontal band of short quotations paired with publication wordmark placeholders. Use these fictional quotations and fictional outlets, each shown as a quote in medium sans with a wordmark placeholder box beneath or beside it, sized like a small masthead logo: "Tern Trail signals a new era for the pet industry." — `[Wordmark: The Field Review]`; "Best New Brand 2025." — `[Wordmark: Design Weekender]`; "A revolution in dog care." — `[Wordmark: Northlight Magazine]`; "Dog care rethought with instinct, interaction and ethics in mind." — `[Wordmark: The Future Laboratory Journal]`; "One of my favourite projects of the year." — `[Wordmark: Print & Process]`; "Tern Trail makes pet care chic." — `[Wordmark: Hype Journal]`. The strip scrolls or marquees horizontally on wide screens and can be swiped or simply wrapped on narrow screens; whichever behaviour you choose, every quotation must remain reachable and readable, and the wordmark placeholders must keep their varied widths so the band feels like real mastheads rather than uniform tiles. Keep the band on white with stone dividers, quotes in black, wordmarks in black on transparent ground. Do not add star icons, scores, or "as seen in" labelling beyond the quotes themselves.

## Why the wash exists

A section headed "Why the Tern Trail Everyday Wash is special" introduces the product argument, with a supporting headline "We don't mess with their nose" in large bold type and a black button reading "Shop Everyday Wash" linking to `https://terntrail.example/everyday-wash`. The fictional product is the Everyday Wash at £18 for a 250 ml bottle, with a refill pouch at £14; show that price once, plainly, near the button in mono type, and nowhere else on the page. A product photograph placeholder sits beside the copy, labelled `[Photo: matte black wash bottle on wet stone beside a dog lead]`, in a tall portrait crop. The section label above the heading is a small mono eyebrow reading "For humans who care properly". Layout is two columns on desktop — copy left, product image right, or the reverse if the photograph needs the wider measure — collapsing to a single stacked column on mobile with the heading first, image second, button last. This is the commercial centre of the page, yet it should still read as an argument first and a shop shelf second: no quantity picker, no subscription toggle, no review stars, and no ingredient table belong here.

## Three arguments: nose, skin, paws

Beneath the product introduction, three argument blocks run in sequence, each with a bold headline, two or three short paragraphs, and room to breathe. Alternate text alignment or image placement subtly between blocks so the sequence feels paced rather than templated, and separate blocks with stone hairlines.

The first argument is headed by the nose claim and reads, in fictionalised form: "A dog's sense of smell is vastly stronger than yours. They can smell emotion, illness, and you in a crowd of strangers. Your dog's nose is a superpower. You smell shampoo; they smell every molecule of it. That artificial calming scent you love is, to them, a sensory assault they cannot escape. Tern Trail smells like nothing. On purpose."

The second argument opens with the line "Your dog's skin is not your skin. Still think you can share shampoo?" and continues: "Their skin sits closer to neutral than human skin, yet most dog shampoos are human formulas in cuter packaging. They strip skin, dull coats, and cause problems. Tern Trail is balanced for dogs. Because your dog isn't a person."

The third argument is headed in full capitals, "THE GROSSEST PART OF YOUR DOG ISN'T WHAT YOU THINK." and continues: "Would you walk barefoot through puddles, grit, and street filth, then lick your own foot? Your dog does that every day. Washing their paws after walks isn't pampering. It's part of letting them live dirty and stay healthy. Tern Trail is made for daily filth, not monthly spa days."

Keep each block's paragraphs short, with line breaks that let single sentences land. Bold only the closing sentence of each argument. Do not add icons, numbered badges, or comparison tables; the rhetoric is the design. On mobile the three blocks stack in order with generous vertical padding; on desktop they may sit in a narrower centred column so line length stays readable even on very wide screens.

## Film band and statement

After the arguments, a full-bleed film band carries the line "TESTED ON ANIMALS. THEY LOVE IT." in large bold capitals, with a black button reading "Shop ALL" linking to `https://terntrail.example/shop`. The film area is a wide placeholder box labelled `[Film: slow-motion dogs shaking off lake water, looped, muted]`, filling the band edge to edge with the headline and button overlaid in white or placed on a black strip beneath it, whichever keeps the type legible without a heavy gradient. The film is muted, looping, and decorative; provide a still placeholder state that looks complete if motion is reduced or unavailable, and never autoplay sound. Immediately following, a statement band reads "THEY'RE DOGS. AND WE'RE NOT HERE TO CHANGE THAT." in the largest bold type, centred, on white or pale grey, with nothing else competing in the band. These two bands are the emotional peak of the page: keep them stark, keep the buttons singular, and do not add captions, credits, or playback controls beyond what accessibility requires.

## Community gallery

A gallery section headed "Tern Trail in use" with the handle "@terntrail.example" as a mono link introduces a row or grid of community photograph placeholders. Use four distinct placeholders, each labelled plainly: `[Photo: spaniel rinsed at an outdoor tap]`, `[Photo: collie drying on a doorstep]`, `[Photo: terrier mid-shake in a garden]`, and `[Photo: hound asleep after a long walk]`. On desktop they form a single row of equal portrait or square crops; on mobile they become a swipeable row or a two-by-two grid. The sequence may repeat to suggest a loop, but every placeholder must remain reachable and the repetition must not trap keyboard or screen-reader users in an endless list. Beneath the gallery, a closing line reads: "Tern Trail exists to honour the wild in every dog. Because real care isn't about making them fit into our world; it's about helping them thrive in theirs." Set this in medium sans at a comfortable reading size, centred, with space around it. No like counts, comment counts, or social icons belong in this section beyond the handle itself.

## Footer and newsletter

The footer is black ground with white type if the statement band above it is light, so the page ends with weight, separated by a strong top hairline. A large wordmark placeholder, "TERN TRAIL", anchors the footer, scaled wide. Link columns are headed in small mono capitals: "QUICK LINKS" with "Store" and "Magazine"; "CONNECT" with "Contacts", "Instagram", and the fictional label "Field Notes Board"; "LEGAL STUFF" with "Terms & Conditions" and "Privacy Policy"; and "ABOUT" with "About Us" and "FAQs". All links point to `.example` addresses such as `https://terntrail.example/store`. Beside or below the columns, a newsletter block headed "Join the Dirty Revolution" reads: "Be the first to hear about new drops, filthy ideas, and the products your dog actually needs. Plus, receive 20% off your first order." Two inputs follow: an email field with placeholder "Email" and a text field with placeholder "Your dog's name", then a "Sign up" button. Inputs are white with black text, a black or stone border, ten-pixel radius, and comfortable height; the button inverts against the footer ground. A small line beneath reads: "By signing up, you agree to our privacy policy, and of course, you're free to unsubscribe at any time." The form is visual on this page: submitting it must not send data anywhere, and any confirmation state you show must be a plain inline message. The final line of the page reads "All rights reserved © 2026, Tern Trail" in small mono type. Contact, if shown, is `hello@terntrail.example` only.

## §8A Motion Table

Motion is restrained. The page relies on film, a scrolling press strip, and small interface transitions rather than choreographed entrances. Timings below are only those measured in rendered capture at desktop 1440x900 and mobile 390x844. Anything not observed there is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Idle, repeating about every 6000 ms | Announcement bar text | Opacity crossfade between messages; alternate wording not recorded | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP desktop and mobile, repeated |
| Scroll | Header band | Opacity and visibility shift as the header hides and returns | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP desktop |
| Hover / focus | Buttons | Background-colour shift | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP desktop |
| Hover / focus | Navigation links and text controls | not recorded | not recorded | not recorded | No timed transition observed in capture |
| Page load | Hero headline and button entrance | not recorded | not recorded | not recorded | Not observed as a timed entrance |
| Scroll | Manifesto paragraph cycling | not recorded | not recorded | not recorded | Cycle timing not measured |
| Idle | Press praise strip movement | not recorded | not recorded | not recorded | Strip speed not measured |
| Idle | Film band playback | Muted loop; loop length not recorded | not recorded | not recorded | Film present, timing not measured |
| Scroll | Section reveal on scroll | not recorded | not recorded | not recorded | No timed reveal measured |

Respect reduced-motion preferences: pause the film placeholder animation, stop any strip movement, and make transitions instant. Never let motion hide copy that a still page would show.

## Responsive

Rendered checks were completed at desktop 1440x900 and mobile 390x844, and the responsive description below also rests on the measured homepage styles. Breakpoints measured in the homepage styles cluster at 640 px and 1080 px, with wider adjustments near 1240 px and very wide screens beyond that. Below 640 px, the page is a single column: announcement bar on one line, compact header without centre navigation, hero photograph tall and full width, headline at its smallest large size, manifesto and arguments stacked, press strip swipeable or wrapped, gallery in a swipeable row or two-by-two grid, footer columns stacked above the newsletter form, and inputs full width. Between 640 px and 1080 px, type steps up, side padding grows, the product section can begin to split into two columns, and the gallery settles into a row. At 1080 px and above, centre navigation appears in the header, headlines reach their largest sizes, argument blocks sit in a measured centred column, and the film band runs truly edge to edge. Near 1240 px the header centre navigation is fully spaced and the weather detail, if shown, takes its place without crowding. On very wide screens, cap the reading column rather than stretching paragraphs; photographs and the film band may bleed wider than the text column. Touch targets for navigation, buttons, and inputs must stay comfortably tappable at every width, and no horizontal scrolling may appear except inside the press strip and gallery rows where it is intentional and contained.

## What does not exist

There is no cookie banner, consent overlay, discount popup, exit-intent modal, chat bubble, or age gate on this replica, and none may be added. There is no search box, no mega menu, no product grid beyond the single hero product argument, no quantity picker, no subscription toggle, no review section with stars, no ingredient table, no comparison chart, and no pricing table. There is no working cart, checkout, account dashboard, order tracking, or sign-in form; "Account" and "Bag 0" are static header controls. There are no social share buttons, like counts, follower counts, or embedded social feeds; the community gallery is labelled placeholders only. There is no blog article list on the homepage, even though "Magazine" appears in navigation. There are no statistics counters, award badges beyond the press quotations, trust seals, or payment icons. If an element is not described in this specification, it does not belong on the page.

## Build

Build one self-contained homepage with semantic landmarks: announcement bar, header with navigation, main containing hero, manifesto, press strip, product argument, three argument blocks, film band, statement band, and community gallery in that order, then footer with newsletter form. Use the palette and type character from the first specification section, the fictional copy exactly as written, labelled placeholder boxes for every photograph, film, and wordmark, and `.example` addresses for every link and email. Keep the announcement text, navigation labels, button labels, and footer headings verbatim. Make the press strip and gallery reachable by keyboard, give every placeholder an accessible label matching its caption, label both newsletter inputs, and ensure focus states are visible against both black and white grounds. The page must look complete with motion disabled and with placeholder boxes unfilled.

## Verify

Check the finished page against this specification in order. Confirm the announcement bar, header navigation, hero headline and single button, manifesto paragraph, six press quotations with wordmark placeholders, product section with its single fictional price, three argument blocks with bold closing sentences, film band headline and button, statement band, four gallery placeholders with closing line, and footer columns with newsletter form all appear once and in sequence. Confirm no cookie banner, popup, chat widget, search, cart, checkout, or review section exists. Confirm every link and email uses a `.example` address, every media area is a labelled placeholder, and no real brand, person, publication, or product name appears anywhere. Resize through narrow phone, tablet, and wide desktop widths and confirm the header collapses and expands as described, type steps at the stated breakpoints, and nothing overlaps or scrolls sideways outside the intentional strips. Finally, disable motion and confirm the page remains fully legible, then re-enable it and confirm transitions stay within the measured timings in the motion table.
