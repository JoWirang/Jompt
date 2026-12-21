---
title: Thumbprint Reels
sourceUrl: https://www.videotoflip.com
siteType: E-commerce
author: tole
tags: flipbook-gifts, video-keepsake, product-landing, playful-commerce, gift-shop
---

# Thumbprint Reels

## Role

You are a front-end developer building a one-page commerce landing site for Thumbprint Reels, a fictional small workshop that turns a customer's short phone clip into a pocket-sized printed flip book: dozens of still frames bound along one edge, so thumbing the pages replays the moment in the hand. The page is one long, cheerful sales scroll. In order it contains: a slim header with a four-path logo mark, three navigation links and a dark rounded create button; a hero with an oversized display headline, a supporting paragraph naming gift occasions, a price block with the higher price struck through beside a reduced price, a create button and a free-shipping note, flanked by three muted looping clip panels in rounded frames with pale overlay panels; a four-step how-it-works sequence with the price block and create button repeated beneath it; three gift-occasion blocks; a short loved-by strip; an about-the-product section with five feature points; a warm highlighted reassurance band; a product-details list; a customer section with three portrait clip panels carrying playback controls; a bulk-order section with its own looping clip panel and three benefit points; a long questions section grouped under three headings and rendered as a static list; a closing summary of the workshop's family story; and a footer with a support email line, gift-category links, company links, a creators link, a copyright line and legal links.

Add nothing beyond this specification: no cart drawer, no checkout, no account area, no search, no newsletter form, no blog index, no chat widget and no second page. Every create, upload and order control is an inert placeholder link. There is no working upload, no form and nothing that can be submitted.

## Goal

One self-contained page that feels bright, warm and gift-shop friendly: a white ground, near-black text, vivid yellow and blue calls to action, a warm yellow highlight band and pale yellow clip frames, red discount accents, pale grey overlay panels and card grounds, and dark grey secondary text. Headlines are chunky serif display type at large sizes; body copy is a clean sans-serif; small labels are plain sans-serif. The product is motion held in the hand, so the page leans on clip panels that play in place, a four-colour logo mark that cycles its fill on hover, gentle entrance settling on the hero clip panels, and soft 140 ms hover emphasis on buttons and 200 ms colour shifts on links. Where a duration was not recorded, do not invent one: keep that element settled in its final readable state. Photography and clips are represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, people, prices, figures and copy written in this prompt. Do not substitute real names, real prices or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section, plus the accent colours described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. The vivid yellow, vivid blue, warm yellow, pale yellow and red accents are named colours or colour words only, never hex.
- Type is described by character only. Do not name or load any proprietary font; use a generic chunky serif display stack for headlines and a generic clean sans-serif stack for everything else.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every panel, label and logo path settled and fully opaque at once, with no colour cycling, no entrance settling and no hover scaling.
- All links point to in-page anchors or to addresses ending in .example. The support address is hello@thumbprint-reels.example and the creators address is creators@thumbprint-reels.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted looping clip of a toddler blowing out birthday candles, replayed as printed frames".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The questions are a static list. Do not build expanding accordions, and do not hide any answer behind a click.
- Prices, dimensions, page counts, delivery estimates and shipped counts are the fictional figures given in this prompt; keep them consistent everywhere they repeat.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground, card grounds and light text on dark buttons.
- Near-black ink #111827: body text, headings, the dark header create button and the footer text.
- Slate #374151: secondary headings, detail-row labels and hover states on dark controls.
- Mid grey #4b5563: secondary body text, captions and the quieter footer links.
- Pale border grey #d1d5db: hairline borders on cards, detail rows and question dividers.
- Mist grey #e5e7eb: overlay panels on clip frames, step-card grounds and the loved-by strip ground.
- Soft paper grey #f3f3f3: alternating section grounds and placeholder panel fills.

Accent colours, described in words only and never written as hex: a vivid sunny yellow for the main create buttons; a vivid royal blue for secondary calls to action and occasion links; a warm marigold yellow for the highlighted reassurance band; a pale butter yellow for clip-panel frames and step-number discs; and a clear signal red reserved for the struck-through price, the discount badge and small sale accents. No other accent colours appear. Shadows are soft, wide and low-contrast, tinted with the mist and border greys rather than black.

Typography by character: headlines use a chunky, high-contrast serif display face with tight leading and slightly condensed proportions, set very large in the hero and stepping down through section headings. Body copy uses a clean, neutral sans-serif at a comfortable reading size with generous line height. Buttons, labels, prices and footer links use the same sans-serif, with buttons in a semibold weight and small labels in a plain medium weight, sometimes letterspaced in capitals for eyebrow labels above section headings. Numerals in prices and counts are tabular so repeated price blocks align.

Layout character: a centred column of generous width with large vertical spacing between sections. Corner rounding is large on clip panels and cards — roughly 20 to 30 px on media frames — and about 14 px on buttons and fully round on badges and number discs. The hero pairs centred text with a grid of rounded clip panels; the steps sit in a row of four on wide screens; gift-occasion blocks alternate text and imagery; feature points and detail rows form simple grids; customer clips sit three across in portrait frames; the questions form a single left-aligned list; the footer spreads link columns across the width.

## Header

A slim header in normal document flow at the very top of the page; it is not sticky and does not follow the scroll. On the left, the logo: a small four-path mark — four rounded petal or page shapes arranged in a loose pinwheel — beside the wordmark "Thumbprint Reels" in the chunky serif display face at a modest size. The four paths are filled in the accent colours: sunny yellow, royal blue, marigold yellow and signal red, one colour per path. Hovering the logo link starts the colour cycle described in the motion table; at rest the paths keep their assigned colours.

In the centre or right of the header, three plain navigation links in the sans-serif: "Journal", "Examples" and "Our Story". At the far right, a dark rounded button in near-black ink with white text reading "Make my reel". The button carries the rendered 140 ms hover emphasis: its ground lightens toward slate and it scales up very slightly. The navigation links shift colour on hover over 200 ms. Header height is compact, with generous side padding aligned to the centred column, and a hairline border in pale border grey along its bottom edge. On narrow screens the navigation links compress and may drop to a second row or shrink in size, but the logo and the dark button always remain visible; no hamburger menu is specified.

## Hero

The hero is centred text over the white ground, with clip panels arranged around and beneath it. At the top, a small eyebrow label in letterspaced capitals: "A pocket-sized replay of your favourite seconds". Below it, the oversized display headline in the chunky serif, two or three lines, reading: "Your best little clip, printed page by page". The headline is the largest type on the page, near-black, tightly leaded, and centred.

Under the headline, a supporting paragraph in mid grey sans-serif, centred and limited to a comfortable measure, naming the occasions the product suits: a partner's laugh kept in a coat pocket, a first dance handed to wedding guests, a goal celebration given to the whole team, a grandparent's wave that never needs charging. Keep the paragraph to three or four lines at desktop width.

Below the paragraph sits the price block, centred: the regular price "$58" struck through in signal red, beside the reduced price "$41" in large near-black semibold, with a small red pill badge reading "Save 29%". Directly under the price block, the main create button: a large sunny-yellow rounded button with white semibold text reading "Make my reel", carrying the 140 ms hover emphasis with a slight scale. Beneath the button, a quiet free-shipping note in small mid-grey text: "Free tracked shipping on every order, printed and posted within two working days."

Flanking and below the text is a grid of three clip panels in rounded frames with pale butter-yellow borders and pale mist-grey overlay panels along their lower edges. Each panel is a labelled placeholder: the first shows a couple laughing on a picnic blanket, the second a toddler taking wobbly first steps toward the camera, the third a dog leaping to catch a thrown ball at the beach. Each overlay panel carries a short caption in small sans-serif, such as "Maya and Tom, the picnic laugh" — all names fictional. In the live character of the page these three panels play muted, looping clips in place from page load; in the build they are placeholder panels, and any entrance settling follows the motion table. The panels sit in a row of three on wide screens, the middle one slightly larger or raised, and reflow into fewer columns with reordered rows on narrow screens.

## Four steps

A section headed, in the chunky serif, "From clip to keepsake in four easy steps", centred, with a short supporting line beneath: "No design skills, no minimum order, no waiting for a proof by post — you see every frame before we print."

Four step cards in a row on wide screens, stacking on narrow ones. Each card has a pale butter-yellow number disc with the step number in near-black semibold, a small placeholder panel or simple line icon area, a heading in the serif or semibold sans, and one or two lines of explanatory text:

1. "Send us your clip" — upload a video of up to thirty seconds from your phone or computer; shaky, vertical and imperfect are all welcome.
2. "Pick a cover colour" — choose from twelve cover colours and add a short title or date printed on the front.
3. "Check every frame" — we pull the stills, lay them out in order and show you the full sequence to approve or trim.
4. "We print and post" — your reel is printed, bound and shipped free, usually arriving within four to six working days.

The cards rest on mist-grey or soft paper-grey grounds with large corner rounding and hairline borders. Beneath the four cards, the price block and create button repeat exactly as in the hero: "$58" struck through in red, "$41" beside it, the "Save 29%" badge, the sunny-yellow "Make my reel" button, and the same free-shipping note. The repetition is deliberate; do not vary the figures or wording.

## Gift occasions

Three occasion blocks, each pairing text with a placeholder image panel, alternating sides on wide screens and stacking with the image first on narrow screens. Each block has an eyebrow label, a serif heading, a short persuasive paragraph and a royal-blue text link with an arrow.

First block, eyebrow "For partners": heading "The laugh you never want to lose". The paragraph describes giving a partner the exact second they snorted with laughter on a train platform, printed small enough to live in a wallet or coat pocket and thumbed open on hard days. Link: "Make a keepsake for two". Placeholder panel: a couple laughing on a station platform, coats and coffee cups in hand.

Second block, eyebrow "For weddings": heading "Favours guests actually keep". The paragraph describes printing the couple's first-dance dip or the confetti throw as a favour for every place setting, with the date and names on the cover, so guests replay the day on the train home. Link: "Plan wedding favours". Placeholder panel: a row of small printed reels tied with ribbon beside place cards on a wedding table.

Third block, eyebrow "For teams and events": heading "A souvenir with a heartbeat". The paragraph describes clubs, conferences and launch nights handing out the winning goal, the product reveal or the keynote applause as a branded pocket reel instead of another tote bag. Link: "Order for your event". Placeholder panel: a sports team celebrating under floodlights, arms raised.

The blue links carry the 200 ms colour-shift hover. Paragraphs stay short — three to five lines — in mid grey, with headings in near-black.

## Loved-by strip

A quiet horizontal strip on the mist-grey ground: a small centred label, "Loved by gift-givers, newlyweds and very proud grandparents", above a row of five or six fictional press and community wordmarks rendered as plain text in slate and mid grey, in varied weights and styles to suggest logos without copying any real masthead. Invent the names: for example "The Weekend Post", "Gift Guide Weekly", "Paper & Pixel", "The Keepsake Club", "Small Joys Magazine" and "Craft Fair Radio". The strip is static; nothing scrolls or marquees.

## About the product

A section headed "Why a printed reel beats another saved video", with five feature points in a simple grid — two or three across on wide screens, stacked on narrow ones. Each point has a small disc or icon placeholder in a pale accent tint, a short semibold heading and two lines of text:

- "Ridiculously easy" — if you can send a video to a friend, you can make one of these; the whole order takes about three minutes.
- "Your cover, your words" — twelve cover colours, your title and date on the front, and a short message printed inside the back cover.
- "Made for the moment" — birthdays, anniversaries, thank-yous, new babies, retirements and just-because Tuesdays all qualify.
- "A proper surprise" — it arrives in a plain padded envelope, so the first thumb-through happens in person, out loud.
- "Printed to be thumbed" — thick matte stock and a reinforced binding rated for thousands of flicks without tearing or fading.

Feature headings are near-black; body text is mid grey. Cards, if used, sit on soft paper grey with hairline borders and large rounding, matching the step cards.

## Highlighted reassurance band

A full-width band in warm marigold yellow, breaking the white ground, with near-black text. Inside, a large serif statement centred: "Small book, enormous grin." Beneath it, four reassurance lines in a row on wide screens and stacked on narrow ones, each with a small check or disc marker:

- "Free tracked shipping, always"
- "Printed in two working days, delivered in four to six"
- "Every occasion covered, from first steps to golden anniversaries"
- "More than 12,400 reels already thumbed open"

The band has generous vertical padding. Text stays near-black or slate for contrast on the yellow; no white text on this band. The band is static — no counting-up animation on the shipped figure, no marquee, no parallax.

## Product details

A section headed "The details, plainly", presenting a two-column list of label-and-value rows with hairline dividers in pale border grey, labels in slate semibold and values in mid grey:

- Size — 11 × 5.5 × 1.2 cm, about the size of a matchbox stretched lengthwise; fits a shirt pocket.
- Materials — thick matte recycled card for the pages, a heavier coloured cover stock, and a reinforced cloth-tape binding.
- Pages — 64 printed frames per reel, pulled evenly from your clip so the motion reads smoothly.
- Customisation — twelve cover colours, a title and date on the front, and an optional message inside the back cover.
- Print quality — full-colour printing on both sides of every sheet, checked by hand before binding.
- Clip length — up to thirty seconds; longer clips are trimmed with you at the frame-check step.

Rows align in a single centred column of moderate width on all screens, with the label column narrowing on small screens rather than the rows wrapping awkwardly.

## Customer clips

A section headed "Fresh from the postbox", with a supporting line inviting the visitor to imagine their own clip in the frame. Three portrait clip panels in a row on wide screens, stacking on narrow ones, each in a rounded frame with a poster-style placeholder and visible playback controls drawn as part of the placeholder: a play triangle in a white disc, a thin progress bar along the bottom and a small time readout such as "0:12". These three panels do not autoplay; they wait behind their controls. Captions beneath each panel give a fictional first name, occasion and one-line reaction:

- "Priya, for her dad's seventieth — 'He has shown the neighbours twice.'"
- "Jonas, wedding favours — 'Guests were flicking them before dessert.'"
- "Bea, new baby — 'The first yawn, on loop, forever.'"

Placeholder subjects: an older man laughing at a kitchen table; wedding guests at a long table holding small books; a newborn yawning in a knitted blanket. Controls are drawn, not functional; clicking does nothing.

## Bulk orders

A section headed "Ordering a stack of them?", pairing a looping clip panel on one side with text on the other. The clip panel is a labelled placeholder showing a workshop bench with freshly bound reels being fanned and stacked, in a rounded frame with a pale overlay caption: "Binding day at the workshop". In the live character of the page this panel plays muted and looping in place; in the build it is a placeholder, and any entrance settling follows the motion table.

The text side carries three benefit points with small markers:

- "Tiered pricing" — discounts start at ten reels and deepen at fifty and two hundred; the per-reel price drops to $24 at the largest tier.
- "Your branding on the cover" — your logo, colours and message printed on every cover, with a proof approved before the run.
- "Fast turnaround" — bulk runs are printed and bound in-house, most leaving the workshop within five working days.

Beneath the points, a royal-blue rounded button reading "Get a bundle quote", carrying the 140 ms hover emphasis. A quiet line under the button gives the fictional contact for bulk enquiries: "Or write to bundles@thumbprint-reels.example and tell us the occasion."

## Questions

A section headed "Questions, answered", with the questions grouped under three subheadings and rendered as a single left-aligned static list. Each question is a semibold near-black line; each answer is two or three lines of mid grey beneath it; hairline dividers separate entries. Nothing expands or collapses.

Group one, "The basics":

- "How long can my clip be?" — Up to thirty seconds works best. Shorter is fine too; we spread the frames evenly so a five-second laugh still fills the book.
- "Does the video need to be high quality?" — No. Ordinary phone footage prints beautifully at this size, and a little motion blur actually helps the pages flow.
- "Can I use a clip someone sent me?" — Yes, as long as it is yours to share. If a friend filmed it, a quick message asking permission keeps everyone happy.
- "What if my clip is vertical?" — Vertical clips are ideal; the portrait page was designed for phone footage first.

Group two, "Ordering and shipping":

- "How fast will it arrive?" — We print within two working days and delivery usually takes four to six working days after that, with tracking from the moment it leaves.
- "Is shipping really free?" — Yes, tracked shipping is included in the price on every single-reel order, with no minimum spend.
- "Can I send it straight to the recipient?" — Yes. Add their address at checkout and a gift message for inside the back cover; the envelope stays plain.
- "What if it arrives damaged?" — Send us a photo within thirty days and we reprint and reship free, no return needed.

Group three, "Bulk and events":

- "What counts as a bulk order?" — Ten or more reels of the same clip, or ten different clips for one event; both unlock tiered pricing.
- "Can you match our wedding colours?" — Yes. Send a swatch or a colour reference and we will match the cover stock as closely as print allows, with a proof first.
- "How far ahead should we order for an event?" — Three weeks is comfortable; two is usually fine. Tell us the date and we will be honest about whether it fits.

## Our story, in short

A closing section summarising the workshop's story, headed "A family workshop, still thumbing". Two or three short paragraphs in a single centred column beside or above a large placeholder photograph panel showing two fictional founders, siblings Marta and Felix Lindqvist, at a binding bench covered in printed frames. The story, in fictional form: the reel began in 2019 as a side project at a kitchen table, making birthday gifts for friends from clips nobody wanted to lose in a camera roll; after a quiet few years it relaunched properly in late 2025 when the siblings brought printing, binding, cutting and shipping in-house, tired of inconsistent quality from local print shops; they built their own frame-extraction tooling so the motion reads smoothly at 64 frames; and the section closes with a thank-you to everyone who has trusted the workshop with a first step, a first dance or a last wave.

Beside the paragraphs, a small support panel on soft paper grey: "Not sure your clip will work? Send it to hello@thumbprint-reels.example and we will tell you honestly before you pay." Beneath it, a sunny-yellow rounded button reading "Make my reel" with the usual 140 ms hover emphasis. This section is a summary on the homepage; there is no separate story page.

## Footer

A footer on white or soft paper grey with a hairline top border, spreading link columns across the centred column's width. First column: the four-path logo mark and wordmark again, a one-line description — "Pocket flip books printed from your favourite clips." — and the support line: "Questions? Write to hello@thumbprint-reels.example".

Second column, headed "Gift ideas", with links: "For partners", "Wedding favours", "New babies", "Birthdays", "Thank-you gifts" and "For teams". Third column, headed "Company", with links: "Our story", "Journal", "Examples", "Bulk orders" and "Work with us". Fourth column, headed "Creators", with the single link "For creators" pointing to creators@thumbprint-reels.example, plus a short line inviting photographers and videographers to offer reels to their clients.

Along the bottom, a final row: the copyright line "© 2026 Thumbprint Reels. Made slowly, thumbed quickly." on the left, and legal links on the right: "Terms of use", "Privacy policy" and "Contact us". All footer links are plain sans-serif in mid grey, shifting colour on hover over 200 ms, and point to in-page anchors or .example addresses. The footer contains no social-media icons, no payment badges and no newsletter field.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings outrank stylesheet values; stylesheet values outrank impressions. Clip playback itself is native media behaviour: the panels play muted and loop in place, but no loop length is stated anywhere, so loop duration is not recorded and the placeholder panels rest still.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Clip panels play in place | Page load and scroll into view | Three hero clip panels and the bulk-order clip panel | not recorded | not recorded | not recorded | Muted, looping, no controls on these four; the three customer panels wait behind drawn controls and do not autoplay. Loop lengths are not recorded; placeholders rest still. |
| 2 | Button hover emphasis | Hover | Create buttons and bundle button | 140 ms | 0 ms | transform cubic-bezier(0.25, 0.46, 0.45, 0.94); background colour ease | Rendered capture measured both the transform and background-colour transitions at 140 ms on the yellow, blue, black and white button variants: the ground shifts toward slate and the button scales up very slightly. |
| 2b | Link hover colour shift | Hover | Navigation, occasion and footer links | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture measured the colour transition at 200 ms; links shift toward the vivid blue on hover. |
| 3 | Logo colour cycle | Hover on the logo link | Four logo-mark paths | 2000 ms | 0 ms, 500 ms, 1000 ms and 1500 ms across the four paths | steps across five colour stops | Each path cycles its fill through the accent colours in five steps, repeating indefinitely while hovered, paths offset by their delays. At rest, and under reduced motion, paths keep their assigned colours. |
| 4 | Hero clip entrance settling | Page load | Three hero clip panels and their pale overlay panels | 350 ms | 500 ms | custom ease curve, exact values not recorded | All properties settle together after the delay; panels end fully opaque in their final positions. If the easing cannot be matched, use a gentle ease-out at the same duration and delay rather than inventing a curve. |
| 5 | Bulk clip entrance settling | Scroll into view | Bulk-order clip panel | 1500 ms | 700 ms | not recorded | A slow all-property settle as the section arrives; the panel ends fully opaque in place. |
| 6 | Clip-panel loading spinner | While a clip panel is loading | Circular spinner centred in the clip panel | container rotation 1568 ms; mask spins 1333 ms; fill-and-unfill rotation 5332 ms | 0 ms | linear, with cubic-bezier(0.4, 0, 0.2, 1) per keyframe segment | Rendered capture measured the three-part circular spinner on the loading clip panels at both viewports. It disappears once the clip is ready; placeholder panels may show it briefly or rest without it, and under reduced motion it must not spin. |
| 7 | Header and controls while scrolling | Scroll | Header, create buttons | not recorded | not recorded | not recorded | No sticky or fixed positioning is specified: the header and buttons sit in normal flow and scroll away with the page. Build no floating create or chat control. |

No other motion exists. There is no scroll-triggered reveal on headings, cards or paragraphs, no parallax, no marquee, no counting-up numbers, no accordion animation in the questions, and no page-transition effect. Beyond the clip-panel loading spinner, no other loading indicator is part of the page. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

The layout is built mobile-first in spirit and verified at two captured viewports: a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844. Only behaviour at those sizes is claimed as captured; intermediate widths follow the same rules by interpolation and are not separately verified.

At desktop width: the header shows logo, three navigation links and the dark button on one line; the hero headline is at its largest, with the three clip panels in a row beneath the centred text; the four steps sit in one row; occasion blocks alternate text and image side by side; feature points form a multi-column grid; the reassurance band shows its four lines in a row; customer clips sit three across; the bulk section pairs clip and text side by side; footer columns spread across the width.

At mobile width: the header compresses, keeping logo and dark button visible with navigation links shrunk or wrapped; display type steps down so the headline wraps to three or four lines without overflowing; hero clip panels reflow into fewer columns with reordered rows, the strongest panel first; the four steps stack vertically; occasion blocks stack with the image above the text; feature points, reassurance lines and customer clips stack in one column; the bulk clip sits above its text; the questions remain a single left-aligned list; footer columns stack. Price blocks, buttons and captions stay centred where they were centred, tap targets stay comfortably large, and nothing scrolls horizontally.

Breakpoints in the underlying design sit at the usual small, medium, large and extra-large thresholds; the build may choose its own breakpoint values as long as the two captured viewports match the behaviour above and no intermediate width breaks, overlaps or clips content.

## What does not exist

- No sticky or fixed header, and no floating create, chat or help control following the scroll.
- No consent or cookie banner of any kind, and no popup, modal, toast or newsletter prompt.
- No cart, checkout, account, login, search or order-tracking interface.
- No working upload, form, file input or submit button; every call to action is an inert placeholder link.
- No expanding accordions in the questions; answers are always visible.
- No separate story, journal or examples page; those links are inert anchors.
- No embedded video, audio, map or social feed; all media are labelled placeholder panels.
- No social-media icons, payment badges, award badges or app-store buttons.
- No marquee, parallax, scroll-jacking, counting-up statistics or scroll-triggered text reveals.
- No dark mode; the page is white-ground at all times.
- No real brand names, real people, real prices or real contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and, only where the motion table requires it, a small amount of embedded script for the logo colour cycle and entrance settling. Load no external fonts, images, scripts or stylesheets. Use a generic chunky serif display stack for headlines and a generic clean sans-serif stack for body text. Use only the seven measured hex values plus the named accent colours; never write an accent as hex. Render every clip, photograph, logo and wordmark area as a labelled placeholder panel or simple drawn shapes in the specified colours. Keep all copy, prices, dimensions, counts and addresses exactly as written in this prompt, including where the price block and create button repeat. Implement the motion table at its exact measured durations and delays; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Keep the header in normal flow. Make sure the page is fully readable and correctly laid out even with scripting disabled: entrance settling must never leave content hidden.

## Verify

Check the finished page against this list before calling it done:

- Header shows the four-path logo mark, wordmark, three navigation links and the dark pill button, in normal flow, scrolling away with the page.
- Hero headline, occasion paragraph, struck-through "$58" beside "$41", "Save 29%" badge, green create button and free-shipping note all appear, centred, above three rounded clip placeholder panels with pale overlay captions.
- Four step cards appear in order with numbered discs, followed by the repeated price block and create button with identical figures.
- Three occasion blocks alternate sides on desktop and stack image-first on mobile, each with eyebrow, heading, paragraph and blue link.
- Loved-by strip shows the label and six invented wordmarks as plain text, static.
- Five feature points, the marigold reassurance band with its four lines including "More than 12,400 reels", and the six detail rows with 11 × 5.5 × 1.2 cm and 64 pages all appear.
- Three customer clip panels show drawn playback controls and fictional captions, and do not autoplay.
- Bulk section pairs its clip placeholder with tiered-pricing, branding and turnaround points, the blue bundle button and the bundles@thumbprint-reels.example line.
- Questions list shows all three groups with every question and answer visible, nothing expandable.
- Story summary, support panel and footer columns appear, ending with the copyright line and the three legal links.
- Hovering buttons produces the 140 ms ground-and-scale emphasis and links the 200 ms colour shift; hovering the logo cycles the four path colours over 2000 ms with the specified per-path delays; hero panels settle over 350 ms after a 500 ms delay; the bulk panel settles over 1500 ms after a 700 ms delay; nothing else moves.
- At 1440 × 900 and at 390 × 844 the layout matches the responsive section, with no horizontal scrolling, overlap or clipped text.
- No banner, popup, chat widget, form, embedded media or external request exists anywhere on the page, and every address ends in .example.
