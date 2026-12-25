---
title: Chorusfield — How Streaming Money Reaches Artists, Explained
sourceUrl: https://loudandclear.byspotify.com/
siteType: Music, Film & Entertainment
author: agot
tags: music transparency, royalty explainer, spotlight videos, dock cards, editorial report
---

# Chorusfield — How Streaming Money Reaches Artists, Explained

## Role

You are a senior front-end engineer and editorial designer building a one-page transparency report for Chorusfield, a fictional music-streaming service. The page explains, in plain language, how streaming revenue is calculated and how it reaches artists, labels, publishers, and songwriters. Build it as one self-contained HTML file with embedded CSS and JavaScript, or a small component project with identical behaviour. Use no real company names, no real artist names, no real publication names, and no copied copy; every headline, card title, and figure in your build is invented for Chorusfield. Media are labelled placeholders: spotlight cards use muted looping placeholder video areas or animated gradient panels with poster placeholders, and takeaway cards use drawn cover-art placeholders, never photographs of real people and never hot-linked media.

## Goal

Recreate the structure and motion character of a bold, friendly, data-transparency microsite: a slim header with a wordmark, section links, and a language selector; a large statement hero; a takeaways section whose ten finding cards form a macOS-dock-like overlapping row that magnifies on hover on desktop and becomes an auto-scrolling ticker on phones; a spotlight strip of six vertical video cards that expand sideways on hover while neighbours shrink; then a sequence of full-width content sections with eyebrow labels, big headlines, and call-to-action cards covering payouts, how the money process works, a policy roadmap, additional resources, and a frequently-asked-questions banner; finally a conventional multi-column footer with a cookie notice. Motion is tactile rather than cinematic: three-hundred-millisecond ease transitions on the spotlight flex cards, a four-hundred-fifty-millisecond ease-out dock magnification driven by a tween library, and a slow twenty-five-second ticker loop on small screens.

## Rules

- Fictional brand only: the service is Chorusfield, its artist programme is Chorusfield for Artists, and its newsroom is called The Chorusfield Journal. Never name any real streaming service, artist, label, publisher, publication, or social handle anywhere in the build.
- Amounts are written in words or as bare numbers with a unit word, for example "artists generating more than one hundred thousand units of currency a year". Never use a currency symbol or a currency code.
- Contact addresses, if any, use a reserved example domain and never end a sentence, for example write to artists@chorusfield.example for guidance, with more words after the address.
- Video exists in the reference: six muted, looping, inline spotlight videos with poster images. In your build, use labelled placeholder video areas, either muted looping placeholder clips you generate locally or animated gradient panels with a play glyph, and always provide a poster placeholder so the layout is complete before any media loads. Include a close control for an expanded video player overlay, matching the reference structure.
- Motion values are labelled by source. CDP means recorded from the rendered page in a headless browser capture. CSS means measured in the served stylesheet but not triggered during capture. JS means read from served script files, including a dedicated dock script. The standard capture timed out waiting for full page load because of the heavy video media; a domcontentloaded capture recorded zero animation events, and an interact variant that moved the pointer and hovered links recorded nine genuine events, all from the spotlight cards. State that honestly in code comments.
- Honesty caveat to preserve in your notes, not on the page: this specification comes from served HTML, CSS, and JavaScript plus headless CDP captures, with no live interactive browser session. Dock magnification, ticker behaviour, menus, and the video overlay were not triggered during capture and are specified from measured CSS and JS values only. The capture is thin by design of the page: most motion is hover-driven or tween-library-driven, which does not emit browser animation events.
- The reference stylesheet contains no reduced-motion rules; your build must add them anyway: disable the ticker auto-scroll, dock magnification, and spotlight expansion animation under a reduced-motion preference, keeping all content reachable.
- Keep the page usable at a three-hundred-ninety-pixel-wide phone viewport with no horizontal overflow; the capture measured a twenty-eight-pixel hero headline and no overflow at that width.

## Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet and expressed as hex with a leading hash. Note that much of the stylesheet is a general-purpose framework, so distinguish brand colours from framework defaults:

- Ink: #121212 for text and dark sections, used more than any other colour; softer ink #3b3b3b for secondary text on light.
- Paper: #fefefe and #ffffff for light sections and cards; light greys #f1f1f1, #e6e6e6, #d9d9d9, #cacaca, and #8a8a8a for borders, tracks, and muted fills; mid grey #767676 for captions.
- Brand green: #1ed760, the signature accent for highlights, active states, and chart emphasis, with a deeper green #157539 for text on light backgrounds and a pale mint #9bf0e1 for tinted panels.
- Vivid section colours: electric blue-violet #4100f5 and #3624e9 for one content band, magenta-violet #a25bfd for accents, amber #ffae00 for warnings or highlights, coral red #cc4b37 for alerts, and framework blue #1779ba with hover #14679e and deep navy #0c3d5d, which belong to default buttons and links rather than the brand; in your build, restyle primary buttons to ink or brand green instead of framework blue.
- Success and status greens from the framework, #3adb76, may appear in form states only.

Type system:

- Display and body: a humanist grotesque in the spirit of a custom streaming-service sans, with Helvetica and system fallbacks. Headlines are bold, tight, and large; the hero statement is a full sentence set across several lines, dropping to twenty-eight pixels on phones per the capture.
- Wide grotesque for eyebrows: section labels such as Takeaways, Payouts, and Process use a wide-cut bold sans, uppercase, twelve pixels on phones growing to eighteen pixels on larger screens, weight nine hundred, line height one point one.
- Body copy around sixteen to eighteen pixels, line height near one point five; card titles bold at eighteen to twenty-four pixels; small print and footer links at thirteen to fourteen pixels.
- Numbers in data callouts are large, bold, and tabular where possible.

Spacing and shape: content rows cap at one thousand two hundred eighty pixels with twenty-pixel side padding on phones and fifty-two pixels above the medium breakpoint. Content sections pad fifty-two pixels vertically. Cards use six-pixel corner radii, noticeably squarer than typical software marketing. Gaps between cards are twenty pixels, twenty-five pixels in the economics-style card grids. The spotlight strip caps at one thousand one hundred pixels wide with twenty-pixel gaps. Buttons are pill-shaped in the brand areas even though framework buttons are square; follow the brand treatment.

## §2 Header and language selector

Slim header with the Chorusfield wordmark on the left, navigation links labelled Takeaways, Payouts, Process, Policy Roadmap, Additional Resources, and FAQ, and a language selector offering several invented locale labels written generically, for example English, French, German, Spanish, and Portuguese, without copying the reference list verbatim. On phones the links collapse behind a menu button; the menu panel opens with an opacity transition of three hundred milliseconds ease, a CSS-measured value. Header links transition colour over three hundred milliseconds ease on hover toward brand green or ink underline. A duplicate mobile menu exists in the markup; build one responsive menu instead. The header is not required to be sticky; if you make it sticky, keep the height compact and add a hairline bottom border.

## §3 Hero statement

Full-width opening section with a large statement headline, invented copy along the lines of "Artists deserve transparency about how music streaming works", followed by a short paragraph explaining that the site shares the data behind royalty payments and shows how money flows through the global streaming economy. A primary pill button labelled The Takeaways scrolls to the takeaways section, and a secondary Explore now link sits nearby. The hero may sit on ink #121212 with paper text and a mint or green accent word, or on paper with ink text; the reference structure supports either, so choose ink for contrast with the light sections below and state the choice in code. No entrance animation was recorded for the hero in any capture variant, so keep the hero static on load or add only a gentle opacity fade labelled as your own addition; do not claim a captured hero animation.

## §4 Takeaways dock and ticker

Eyebrow label Takeaways, a large headline about analysing the latest royalty data and the ten findings that stood out most, an Explore now link, then the signature component: ten finding cards in an overlapping row. Desktop behaviour, from the dedicated dock script: at viewport widths of seven hundred sixty-eight pixels and above, each card rests at about thirteen point four percent of the row width with a negative right margin near negative three point seven percent so cards overlap like a fanned deck, aspect ratio one hundred seventy by two hundred twelve, transform origin at the bottom left, stacking order rising left to right, and a soft shadow of negative five pixels horizontal, ten pixels blur, black at ten percent opacity. Hovering magnifies the hovered card by a width scale of two hundred over one hundred seventy and a height scale of two hundred fifty over two hundred twelve, while neighbours shift sideways by a fraction of a card width, eighty-five over one hundred seventy on desktop and one hundred over one hundred seventy on tablet widths between seven hundred sixty-eight and one thousand one hundred ninety-nine pixels. The tween lasts four hundred fifty milliseconds with a quadratic ease-out, equivalent to cubic-bezier(0.25, 0.46, 0.45, 0.94) approximately, driven by a tween library in the reference; implement it with the Web Animations API or CSS transitions and label the source JS. Cards have transition none in CSS because the tween library owns the motion; if you use CSS transitions instead, use four hundred fifty milliseconds with the same easing and say so. Each card is a cover-art placeholder with a big index number, a short invented finding title, and one supporting figure in words. Clicking a card may open a detail view; that behaviour was not captured, so a simple expandable panel below the row is acceptable.

Phone behaviour below seven hundred sixty-eight pixels: the row becomes an auto-scrolling ticker. Cards are eighty-four by one hundred five pixels with twelve-pixel gaps, one set of ten cards measures nine hundred forty-eight pixels, the track is cloned twice for three sets total, and it scrolls right to left over twenty-five seconds per set width, wrapping seamlessly. The card nearest the centre scales up to one hundred twenty-eight by one hundred sixty pixels as it passes. Dragging is supported with a ten-pixel threshold before a drag counts, and auto-scroll pauses while dragging. Implement with requestAnimationFrame and transform translation, pausing off-screen and under reduced motion, where the ticker becomes a plain horizontally scrollable row.

## §5 Spotlight video strip

Eyebrow and headline about hearing firsthand from artists, experts, and service leaders, then six vertical spotlight cards in a flex row, capped at one thousand one hundred pixels, twenty-pixel gaps, each card flex one one zero percent basis, minimum width zero, aspect ratio one hundred fifty by two hundred twelve, six-pixel radius, overflow hidden, transform origin centre top. Each card holds a muted looping inline placeholder video with a poster placeholder, a text block near the bottom with an invented episode title, and an external-link icon. Hover behaviour is the captured heart of the page: the hovered card grows to flex one point six, adjacent cards are marked adjacent and adjust, the text block fades in with a three-hundred-millisecond delay, and the external-link icon fades, all transitioning flex-grow or opacity over three hundred milliseconds with the ease timing function. The interact capture recorded exactly nine events: three flex-grow transitions on spotlight items, two on adjacent items, one on the hovered item, two opacity transitions on external-link icons, and one delayed opacity transition on the card text, every one three hundred milliseconds ease, the text delay three hundred milliseconds. Reproduce those values exactly. On touch devices and narrow screens the strip becomes a horizontally scrollable row of fixed one-hundred-seventy-pixel-wide cards with twelve-pixel gaps, side padding of twenty pixels left and fifty pixels right, thirty pixels bottom padding, a thin white scrollbar eight pixels tall with a four-pixel-radius thumb, and a minimum height of three hundred thirty-four pixels. Clicking a card opens a video player overlay with a Close video player control; the overlay fades with an opacity and visibility transition of five hundred milliseconds ease, CSS-measured, and traps focus while open.

## §6 Payouts section

Centred eyebrow Payouts, headline about seeing exactly how many artists generate different levels of revenue each year, a Dive in button, and supporting copy. Present three or four invented data callouts as large numbers with labels, amounts in words, for example counts of artists passing yearly thresholds written as bare numbers with unit words. Any bar visualisation uses brand green #1ed760 for the highlighted series and #cacaca for comparison, animating width over five hundred milliseconds ease when scrolled into view; that growth is a CSS-measured approximation from the stylesheet height and transform transitions, not a captured event, so label it in code. Keep every figure visibly marked as an illustrative placeholder.

## §7 Economics, process, policy, and resources cards

A sequence of content sections, each with eyebrow, headline, short copy, and call-to-action cards:

- Music economics primer: headline about the fundamentals of music streaming explained, with two large box cards and two image cards in a grid, gaps twenty pixels growing to twenty-five, card containers flexing full width on phones and half width minus half the gap on larger screens, six-pixel radius, one card bordered with a one-pixel #d9d9d9 outline on paper, others filled with vivid colour such as #4100f5 or mint #9bf0e1 with ink or paper text. Image cards keep a fifty-six point one seven percent padding-bottom aspect box, image placeholder absolutely filling it, text container inset twenty-four pixels from the top and sides, and the image scales slightly on hover with a transform transition of three hundred milliseconds ease, CSS-measured.
- The Process: headline about uncovering how royalty calculations and artist payouts really work, with a link to find out how royalties work, and a simple three-step diagram drawn with markup: revenue pool, pro-rata share, payout to rights holders, each step a numbered card.
- Policy Roadmap: headline about public policies for boosting digital music and creators, presented as a banner card with an Explore now link.
- Additional Resources: headline about tips and news for artists, with three small link cards using generic invented titles.
- Frequently asked questions banner: headline along the lines of still have questions, we have answers, with an Explore now button. The questions themselves live on a separate page in the reference, so this page needs only the banner.

Box card text containers cap description width near fifty percent on the first card, one hundred thirty pixels on small screens, matching measured rules. Card hover states transition background-color and colour over three hundred milliseconds ease, and buttons transition background-color and colour over two hundred fifty milliseconds ease-out, both CSS-measured.

## §8A Motion Table

| # | Trigger | Element and property | From to | Duration, delay, stagger in ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Pointer hover | Spotlight card, flex-grow | flex one to flex one point six for the hovered card | 300 duration, 0 delay | ease | CDP, six flex-grow events across hovered, adjacent, and resting cards |
| 2 | Pointer hover | Spotlight card text, opacity | opacity zero to one | 300 duration, 300 delay | ease | CDP, one event |
| 3 | Pointer hover | Spotlight external-link icon, opacity | opacity zero to one or reverse | 300 duration, 0 delay | ease | CDP, two events |
| 4 | Pointer hover, desktop | Takeaway dock card, scale and neighbour shift | rest scale one to width scale two hundred over one hundred seventy and height scale two hundred fifty over two hundred twelve, neighbours shift by half a card width | 450 duration, 0 delay | quadratic ease-out from the tween library | JS, not captured |
| 5 | Automatic, phones | Takeaway ticker track, translateX | zero to negative one set width of nine hundred forty-eight pixels, wrapping across three cloned sets | 25000 duration per set, looping | linear | JS, not captured |
| 6 | Ticker passing centre | Takeaway card near centre, size | eighty-four by one hundred five pixels to one hundred twenty-eight by one hundred sixty pixels and back | continuous, tied to track position | linear interpolation | JS, not captured |
| 7 | Hover | Image call-to-action picture, transform scale | scale one to about one point zero five | 300 duration | ease | CSS |
| 8 | Hover | Buttons, background-color and colour | rest fill to hover fill | 250 duration | ease-out | CSS |
| 9 | Hover | Navigation and card links, colour | ink to accent | 300 duration | ease | CSS |
| 10 | Menu open | Mobile menu panel, opacity | opacity zero to one | 300 duration | ease | CSS |
| 11 | Video overlay open | Player overlay, opacity and visibility | hidden to visible | 500 duration | ease | CSS |
| 12 | Scroll into view | Payout bars, width | zero to full value | 500 duration | ease | CSS approximation, not captured |
| 13 | Form focus | Inputs, box-shadow and border-color | rest to focused ring | 500 shadow, 250 border | ease-in-out | CSS |
| 14 | Loading only | Carousel preloader, rotation | zero to three hundred sixty degrees, looping | 1000 duration, infinite | linear | CSS, artefact, do not build |
| 15 | Drag | Ticker track, translateX following pointer | manual, ten-pixel threshold before drag engages, auto-scroll paused | immediate | none | JS |

Capture accounting: the standard load-wait capture timed out at sixty seconds because of video weight; the domcontentloaded capture recorded zero events while scrolling; the interact capture recorded the nine genuine events in rows one to three. No consent, loader, spinner, or skeleton events are counted; the cookie notice and carousel preloader are artefacts. Reduced motion, which the reference lacks and you must add: rows four, five, six, and twelve become static, row one changes size instantly or not at all on touch, and the ticker becomes manually scrollable.

## §9 Footer and cookie notice

Conventional dark footer on #121212: wordmark, columns titled Company, Communities, and Useful Links with generic invented entries such as About, Jobs, Newsroom, For Artists, Developers, Advertising, Investors, Vendors, Support, Web Player, and Free Mobile App, plus a legal row with Privacy Centre, Privacy Policy, Cookies, About Ads, and a copyright line for the fictional brand with the current year. Footer links transition colour over three hundred milliseconds ease toward brand green. A cookie notice bar explains that the service and partners use cookies to deliver services and show interest-based advertising, with an OK, I Understand button; it is a consent artefact, so build it as a dismissible bar that stores the choice locally and never blocks content. Social icons, if shown, are generic glyphs, never real brand marks.

## Responsive

- Breakpoints that matter: seven hundred sixty-eight pixels switches the takeaway dock to the ticker and back; one thousand two hundred pixels switches dock shift ratios between tablet and desktop; content padding grows from twenty to fifty-two pixels above the medium breakpoint; spotlight cards become a fixed-width scroll row on narrow screens.
- At three hundred ninety by eight hundred forty-four, the hero headline is twenty-eight pixels, the ticker runs, spotlight cards scroll horizontally at one hundred seventy pixels wide, card grids stack full width within a three-hundred-seventy-five-pixel cap for the economics cards, and there is no horizontal page overflow, matching the capture.
- Eyebrow labels grow from twelve to eighteen pixels above small screens; section headlines scale fluidly between twenty-eight and about fifty-six pixels.
- Touch: spotlight expansion is hover-only, so on touch every card shows its title and icon without expansion, and tapping opens the overlay; dock magnification is disabled on touch in favour of the ticker or a scroll row.
- Focus visibility: every card, link, and button shows a clear focus ring in brand green or ink, and the video overlay returns focus to the card that opened it.

## What does not exist

- No pricing table, checkout, or account creation flow on this page.
- No embedded audio player chrome; the spotlight media are muted looping videos with a separate overlay player, and player controls are not part of the captured design.
- No testimonial carousel with real quotes, no real artist photography, and no real publication logos.
- No frequently-asked-questions accordion on this page; only a banner linking onward.
- No dark-mode toggle; dark and light sections alternate by design.
- No skeleton screens; the only spinner is a carousel preloader artefact.
- No real royalty data; every figure is an invented placeholder and must be labelled illustrative.

## Build

Build one semantic page: header, main with hero, takeaways, spotlight, payouts, economics, process, policy, resources, and questions banner sections, then footer and cookie bar. Use CSS custom properties for ink #121212, paper #fefefe, brand green #1ed760, mint #9bf0e1, violet #4100f5, and the measured greys. Spotlight cards are flex items with transition flex three hundred milliseconds ease, text opacity three hundred milliseconds ease with three-hundred-millisecond delay on hover, and icon opacity three hundred milliseconds ease; add adjacent and hovered classes from pointer events, and mirror the behaviour for keyboard focus. The dock uses pointer position to compute magnification with the exact scale and shift ratios and four-hundred-fifty-millisecond quadratic ease-out from the script, implemented with requestAnimationFrame interpolation or the Web Animations API; below seven hundred sixty-eight pixels, switch to the ticker with cloned sets, twenty-five-second loop, centre scaling, and drag support with a ten-pixel threshold. A tween library and a general utility library were present in the reference; your build needs neither if the behaviour matches. Placeholder videos are muted, looping, inline, with poster placeholders and preload metadata only, pausing when off-screen. The overlay player traps focus, closes on escape, and fades over five hundred milliseconds. Add the reduced-motion rules the reference lacks. Keep JavaScript dependency-free and pause all loops when the page is hidden.

## Verify

- Header check: fictional title, exact source address, valid site type, author, and five tags on one line.
- Spotlight check: hovering a card grows it from flex one to one point six over three hundred milliseconds ease, neighbours adjust, text fades in after a three-hundred-millisecond delay over three hundred milliseconds, and the icon fades over three hundred milliseconds, matching the nine captured events.
- Dock check at desktop width: hovered card magnifies by the two-hundred-over-one-hundred-seventy width scale over four hundred fifty milliseconds quadratic ease-out, neighbours shift smoothly, and leaving the row restores rest sizes without jumps.
- Ticker check at phone width: track loops seamlessly over twenty-five seconds per set, centre card scales up, dragging past ten pixels pauses auto-scroll, and releasing resumes it.
- Overlay check: opening a spotlight card fades the player in over five hundred milliseconds, escape and the close control dismiss it, and focus returns to the card.
- Reduced-motion check: ticker, dock, spotlight growth, and bar growth are static or instant, with all content still reachable by scrolling and keyboard.
- Mobile check at three hundred ninety by eight hundred forty-four: hero headline twenty-eight pixels, no horizontal overflow, spotlight row scrolls internally, economics cards stack within their cap.
- Content check: search the built file for any real brand, artist, publication, currency symbol, or currency code and confirm zero hits outside the source address in the specification header; confirm media are labelled placeholders and figures are marked illustrative.
- Honesty check: code comments record the capture history, standard timeout, zero-event domcontentloaded run, nine genuine interact events, and which rows are CSS-measured or JS-measured rather than captured.
