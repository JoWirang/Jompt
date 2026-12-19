---
title: Loopribbon
sourceUrl: https://lottiefiles.com/
siteType: Tech & SaaS
author: agot
tags: animation platform, motion library, creator tools, saas landing, marquee
---

# Loopribbon

## Role

You are a senior front-end engineer and motion designer building a complete, self-contained marketing homepage for Loopribbon, a fictional platform where designers and developers find, create, edit, optimise, host, and embed lightweight vector animations for websites and apps. You care about exact spacing, exact timing values, and honest behaviour: every interactive element named in this specification must actually work in the finished page, and nothing may be faked with a dead button or a decorative control that does nothing.

## Goal

Build one long, bright, white-dominant homepage that feels like a generous creative tool rather than a corporate brochure. The page must present, in order: a sticky header with five dropdown menus, a search trigger, a language selector, and sign-in actions; a centred hero with a large headline, two calls to action, and a colourful illustrated scene; a trusted-by logo strip; a four-tab product showcase; a horizontally scrolling case-study carousel with working arrow buttons; a twelve-card workflow grid; an accessibility statement section with two images; a four-number statistics strip; a trending-animations section with category tabs and two endlessly drifting marquee rows; a testimonial marquee; an integrations grid whose tiles gently bob up and down with staggered delays; a three-step how-it-works section; a final call to action; and a large footer with app badges and seven link columns. A cookie-consent banner appears on first load and can be dismissed. Motion is mostly quiet and fast for interface feedback, with three slow ambient loops providing the page's sense of life.

## Rules

- Use only fictional brand, people, product, company, and place names exactly as given here. Do not invent real-world companies as customers; every logo in the trusted-by strip is a fictional wordmark rendered as styled text.
- Every price or amount is written in words, for example "nineteen ninety-nine per user per month". Never use a currency symbol and never use a currency code.
- Contact details, if shown, use an address at loopribbon.example inside a sentence, never at the end of a sentence, so the sentence continues after the address.
- No photographs of people. Every human figure is a flat illustrated placeholder with a visible label describing what the illustration shows.
- The hero is a static illustration. There is no hero video, no autoplay media, and no video element anywhere on the page; testimonial cards are static panels with an illustrated avatar placeholder.
- Interface feedback transitions are short: one hundred fifty milliseconds is the default, with two hundred and three hundred millisecond variants where specified. Do not slow interface feedback down for effect.
- The three ambient loops run at their measured periods: two marquee rows at one hundred thousand milliseconds linear infinite, and the integration-tile bob at three thousand milliseconds infinite with per-tile delays in two-hundred-millisecond steps.
- Respect reduced-motion preferences: under a reduced-motion setting the bobbing tiles stop completely, both marquee rows stop, and interface transitions collapse to instant state changes.
- The page must be fully usable by keyboard: dropdowns open on focus and hover, close on Escape, tabs are real tab controls with arrow-key support, and every button has a visible focus ring.
- Keep the layout self-contained in a single page with no external assets; draw illustrations with inline shapes and gradients and label each one.

## §1 Palette and type

Colours, as measured from the reference design's stylesheet and reused here as the palette contract:

- Page background: #ffffff, with soft section washes of #f0f4f7.
- Primary text: #18181b. Secondary text: a sixty-percent black, equivalent to #00000099 on white.
- Hairline borders: #0000001a for card outlines, #0000000d for the faintest dividers, #00000026 for stronger outlines.
- Accent teal: #019d91, used for the hero's large hand-like shape, links on hover, and the primary button's hover state.
- Accent blue: #3399ff, used sparingly for focus rings and small highlights.
- Mint wash: #b9ffeb at low opacity behind the statistics strip and the final call to action.
- Category tile pastels, one per trending tile, cycling through #ffe8d6, #e3f6f0, #e8e4ff, #fff3c4, #ffe0e6, and #dff1ff.
- Footer background: #ffffff with a top hairline of #0000001a; footer headings #18181b, footer links sixty-percent black.

Typography:

- Headings use a geometric humanist sans in the spirit of a rounded grotesque, weight five hundred, tight letter-spacing of minus one percent, line-height one point one. The hero headline is forty-eight pixels on a three-hundred-ninety-pixel-wide phone viewport, scaling to sixty-four pixels at tablet width and eighty pixels on wide desktop.
- Body text uses a neutral grotesque sans, sixteen pixels, line-height one point five, weight four hundred; small text fourteen pixels; micro labels twelve pixels uppercase with eight-percent letter-spacing.
- Buttons are sixteen pixels, weight five hundred. Card titles eighteen pixels, weight six hundred. Section headings forty pixels desktop, thirty-two pixels phone.
- Monospace is reserved for the keyboard shortcut hint in the search trigger and for code-flavoured illustration labels.

Spacing and shape:

- Content column maximum width one thousand two hundred eighty pixels, side padding twenty-four pixels phone, forty-eight pixels desktop.
- Section vertical padding ninety-six pixels desktop, sixty-four pixels phone.
- Cards have sixteen-pixel corner radius, one-pixel hairline border, and no shadow at rest; on hover a soft shadow of zero offset, eight-pixel blur, #0000001a.
- Pills and primary buttons are fully rounded. Secondary buttons have twelve-pixel radius.

## Header

A sticky header, seventy-two pixels tall, white at ninety-percent opacity with a backdrop blur, bottom hairline #0000000d. Left: the Loopribbon wordmark in #18181b with a small teal loop glyph. Centre-left navigation: five dropdown buttons labelled Products, Integrations, Tools, Customers, and Learn, followed by a plain Pricing link. Right: a search trigger styled as a muted input pill reading "Search animations" with a monospace shortcut hint, a language button reading "En", a quiet "Log in" link, and a solid near-black "Sign up" pill.

Each dropdown opens a panel below the header on hover and on focus or click, listing four to seven items, each with a small illustrated icon placeholder, a bold item name, and a one-line description. The Products panel lists Loop Creator, Loop Editor, Optimiser, Creator Bridge, Motion Copilot, Raster to Vector, and Prompt to Vector. Opening is a fade plus a four-pixel downward settle; pressing Escape closes the panel and returns focus to its button. Only one panel is open at a time. On phone widths the navigation collapses behind a menu button that opens a full-height sheet with the same items as expandable groups; the search trigger shrinks to an icon button.

## Hero

Centred column, generous top padding. The single top-level heading reads "Great designs come alive with motion!" across two lines on desktop. Beneath it, one line of sub-copy: "Free lightweight animations, tools and plugins for web and app designers." Two buttons sit side by side: a solid near-black pill "Start animating" and an outlined pill "Explore animations". Below the buttons, a wide illustrated scene, aspect ratio roughly sixteen by seven, on a plain white ground: two stylised flat figures, one holding a phone and one holding a tablet, surrounded by oversized playful shapes including a large teal hand-like form, coral arcs, a yellow starburst, and floating play-button discs. The illustration is static; it does not drift, parallax, or loop. Label the illustration region for assistive technology as a colourful illustration of two designers with devices. Under the scene, a small muted line: "No credit card needed. Free forever for personal projects."

## Trusted-by strip

A centred muted sentence: "Trusted by sixteen million designers and developers from over two hundred eighty thousand companies worldwide." Below it, a single row of fifteen fictional customer wordmarks rendered as styled text in muted grey, wrapping to three rows on phone: Northwind, Paperplane, Bloomly, Kartwheel, Sundae, Vectorly, Campfire, Lumen Labs, Orbitpay, Fable, Snippet, Wander, Metricly, Alto, and Bramble. The strip is static; it does not scroll. Wordmarks sit at forty-percent opacity and rise to seventy percent on hover over one hundred fifty milliseconds.

## Product showcase tabs

Section heading: "Your motion creation, in one place." A tab bar of four tabs: Loop Creator, Loop Editor, Optimiser, and Creator Bridge. The first tab is selected by default. Each panel is a two-column layout: left, a bold panel title, two sentences of description, and a text link with an arrow; right, a framed illustration of that tool's interface with a labelled placeholder inside the frame. The Creator panel reads "Create animations from scratch, or from text, images or video." with the link "Try Loop Creator" and an interface illustration captioned as a welcome screen. The Editor panel describes trimming, recolouring, and retiming existing animations. The Optimiser panel describes shrinking file size while keeping every curve. The Creator Bridge panel reads "Bring Loopribbon into your design workflow. Connect your tools to search, generate and edit animations without leaving your editor." with the link "Explore Creator Bridge" and a code-editor illustration. Switching tabs swaps the panel content instantly with a one-hundred-fifty-millisecond fade; the selected tab gains a near-black underline pill. Arrow keys move between tabs.

## Case-study carousel

Section heading: "Loved by teams everywhere." A horizontally scrolling row of eleven case-study cards, each three hundred twenty pixels wide, with a pastel illustrated header area, a fictional company name, and a headline such as "How Bloomly keeps learning fun with motion", "How Paperplane ships product stories faster", and "How Kartwheel made checkout feel alive". Two round arrow buttons labelled for assistive technology as "Scroll left" and "Scroll right" sit at the section's top right. The left button starts disabled; pressing right scrolls the row by one card width plus gap with smooth behaviour, enables the left button, and eventually disables the right button at the end. Cards snap to the left edge. On phone, the row scrolls by touch with the same snap, and the arrow buttons remain available.

## Workflow grid

Section heading: "Motion for every workflow." A grid of twelve link cards, four columns on desktop, two on tablet, one on phone. Each card has a small illustrated icon, a title, and a one-line description: Explore Animations ("Get inspired by three million animations"), Loop Creator, Loop Editor, Loop Optimiser, Convert Vector Art, Convert Image to Animation ("Raster to vector, automatically"), Motion Copilot, Web Player, Mobile App, Plugins, Export to GIF, and Export to Compact Format. Hovering a card lifts it two pixels and deepens its border over one hundred fifty milliseconds; the whole card is one link with a visible focus ring.

## Accessibility statement

Two-column section. Heading: "We make motion accessible to everyone." Body copy explains that Loopribbon is the go-to platform for motion design, that animations ship with reduced-motion fallbacks, captions for meaning-bearing motion, and keyboard-safe controls. Two links: "Get started for free" and "Explore animations". Right column: two stacked illustrations, one of a laptop showing the Creator interface and one of a designer holding an oversized pen, each labelled. Beneath the copy, a prompt line: "Join sixteen million creators worldwide."

## Statistics strip

A mint-washed band with four statistics in a row, two by two on phone: "Three million plus Animations", "Sixteen million plus Creators", "Two hundred eighty thousand plus Companies", and "Fifty thousand plus Teams". Numbers are forty pixels, weight six hundred, #18181b; labels are fourteen pixels muted. The numbers are static text; they do not count up on scroll.

## Trending animations

Section heading: "Get inspired by what is trending." A tab row of four category tabs: All Animations, Trending, New, and Featured. Below, two marquee rows of animation tiles drifting in opposite directions. Each tile is a pastel rounded square with a simple looping illustrated motif drawn in shapes — a dancing figure, a heart, a loading ring, a smiling face, fireworks, confetti, a thumbs-up, and a waving hand — a title beneath such as "Happy dancing", "Heart", "Loading ring", "Fireworks", "Confetti", "Thumbs up", and "Hello", and a small "Try Loop Creator" link. The first row drifts left, the second row drifts right; each row's track is duplicated so the loop is seamless, translating by one thousand four hundred pixels plus three point seven five rem over one hundred thousand milliseconds, linear, infinite. Hovering a row pauses that row. Switching the category tab reorders and re-tints the tiles with a one-hundred-fifty-millisecond fade; the marquee motion itself never changes speed. Under reduced motion both rows are static and horizontally scrollable instead.

## Testimonials

Section heading: "Design teams love Loopribbon." A single marquee row of six testimonial cards, duplicated once for a seamless loop, drifting left at the same one-hundred-thousand-millisecond linear period. Each card holds a short quote, a fictional person's name such as Maya Chen, Jonas Weber, Priya Nair, Tomas Silva, Aisha Bello, or Erik Lund, their fictional role and company, and a circular illustrated avatar placeholder labelled with their initials. Cards are static panels; there is no video, no play button, and no audio. Hovering pauses the row. A note under the section invites readers to write to stories at loopribbon.example for a chance to be featured, with the sentence continuing after the address.

## Integrations

Section heading: "Unlock motion in your favourite tools." A grid of ten tool tiles: Sketchpad, Motion Studio, Sitebuilder, Framely, Paintly, Pressly, Loopribbon Mobile, Pagecraft, Prototypo, and Loop Web Player. Each tile is a white card with a colourful illustrated tool glyph and the tool name beneath. The glyphs bob gently: each rises seven pixels and returns over a three-thousand-millisecond infinite cycle, and the tiles are staggered with animation delays stepping by two hundred milliseconds from zero to three thousand milliseconds across the grid, so the bob ripples rather than pulsing in unison. A link beneath reads "Explore integrations". Under reduced motion the glyphs are still.

## How it works

Section heading: "Your creativity, supercharged." Three numbered steps in a row, stacking on phone: "One. Create — build your animations with drawing tools, text prompts, or imported artwork." "Two. Share — export in seconds in every format your stack needs." "Three. Integrate — add motion to your projects with our plugins and libraries." A centred link beneath: "Create an animation now".

## Pricing summary

Although the homepage itself shows no prices, include a compact pricing teaser band so the Pricing link has somewhere meaningful to land within the page: three cards named Individual, Team, and Team Plus. Individual is "nineteen ninety-nine per user per month, billed annually" for solo designers and freelancers. Team is "twenty-four ninety-nine per user per month, billed annually" for teams working on commercial projects. Team Plus is "tailored to seats and usage" with a "Contact sales" button, suited to teams of five to fifty editors and developers. A muted line notes that subscriptions can be cancelled anytime and that credit top-ups cost "twenty cents a credit, in packs of fifty or one hundred". No currency symbols or codes appear anywhere in this band.

## Final call to action

Centred on a mint wash. Heading: "Start animating for free." One solid pill button: "Create a free account". A muted reassurance line about the free tier sits beneath.

## Footer

Top area: the line "We believe motion should be accessible", two link cards reading "For enterprise — Talk to us" and "For community — Get certified", and four app-badge placeholders labelled for a headset store, a phone store, a second phone store, and a desktop store, each drawn as an outlined rounded rectangle with a small glyph and two lines of text. Below, seven link columns headed Products, Integrations and Tools, Customers, Resources, Company, and Terms and Policies, the last including Privacy Policy, Security, Terms and Conditions, Terms of Sale, Cookie Policy, Community Guidelines, and Upload Guidelines. A row of five social links labelled Facebook, Instagram, X, YouTube, and Dribbble as text links. Bottom line: a fictional copyright line for Loopribbon Studio and the line "Made with care, everywhere." Footer links brighten from sixty-percent black to full #18181b over one hundred fifty milliseconds on hover.

## Cookie banner

On first load a banner sits at the bottom of the viewport: "We use cookies to improve your experience." with a solid "Got it" button and a "Read our cookie policy" link. The banner fades and rises into place over two hundred fifty milliseconds; pressing "Got it" dismisses it with the same timing and it does not return during the session. The banner never covers the final call to action on phone; it stacks above the footer content with its own background and shadow.

## §8A Motion Table

| # | Trigger | Element/property | From → to | Duration/delay/stagger ms | Easing | Source label |
|---|---|---|---|---|---|---|
| 1 | Page load, ambient | Trending marquee row one, transform translateX | 0 → calc(-1400px - 3.75rem), looped | 100000 duration, 0 delay, infinite | linear | CDP rendered and CSS measured |
| 2 | Page load, ambient | Trending marquee row two, transform translateX | calc(-1400px - 3.75rem) → 0, looped | 100000 duration, 0 delay, infinite | linear | CDP rendered and CSS measured |
| 3 | Page load, ambient | Testimonial marquee row, transform translateX | 0 → calc(-1400px - 3.75rem), looped | 100000 duration, 0 delay, infinite | linear | CDP rendered |
| 4 | Page load, ambient | Integration glyph, transform translateY | 0 → -7px → 0, looped | 3000 duration, delays staggered 0 to 3000 in 200 steps, infinite | linear as rendered; stylesheet declares ease-in-out | CDP rendered, CSS measured for the declared easing |
| 5 | Hover or focus | Header dropdown panel, opacity and translateY | opacity 0, translateY 4px → opacity 1, translateY 0 | 150 duration, 0 delay | ease | CSS measured, operated live |
| 6 | Escape key or pointer leave | Header dropdown panel, opacity | opacity 1 → opacity 0, then hidden | 150 duration, 0 delay | ease | CSS measured, operated live |
| 7 | Click or arrow key | Product showcase tab panel, opacity | opacity 0 → opacity 1 | 150 duration, 0 delay | ease | CSS measured, operated live |
| 8 | Click arrow button | Case-study carousel, scroll position | current → one card width plus gap further | smooth scroll, duration set by the browser | not stated | Operated live |
| 9 | Hover or focus | Workflow card, transform and border colour | translateY 0 → translateY -2px | 150 duration, 0 delay | ease | CSS measured |
| 10 | Hover | Trusted-by wordmark, opacity | 0.4 → 0.7 | 150 duration, 0 delay | ease | CSS measured |
| 11 | Hover | Footer and navigation links, colour | sixty-percent black → #18181b | 150 duration, 0 delay | ease | CSS measured |
| 12 | First load | Cookie banner, opacity and transform | opacity 0, translateY 8px → opacity 1, translateY 0 | 250 duration, 0 delay | ease | CSS measured, operated live |
| 13 | Click "Got it" | Cookie banner, opacity and transform | opacity 1 → opacity 0, then removed | 250 duration, 0 delay | ease | CSS measured, operated live |
| 14 | Click category tab | Trending tiles, opacity and tint | opacity 0 → opacity 1 with new tints | 150 duration, 0 delay | ease | CSS measured |
| 15 | Hover on a marquee row | Marquee track, animation play state | running → paused | 0, immediate | not applicable | Build rule from observed marquee behaviour |
| 16 | Reduced-motion setting | Bobbing glyphs and marquee rows, animation | running → none, rows become scrollable | 0, immediate | not applicable | CSS measured reduced-motion rules |
| 17 | State change in dialogs and menus | Enter and exit panels, opacity and scale | enter from opacity 0, exit to opacity 0 | 150 duration, 0 delay | ease | CSS measured |
| 18 | Accordion open and close | Accordion region, height | collapsed → expanded and back | 200 duration, 0 delay | ease-out | CSS measured |
| 19 | Loading indicator | Spinner, rotation | 0deg → 360deg, looped | 1000 duration, infinite | linear | CSS measured |
| 20 | Loading placeholder | Pulse block, opacity | 1 → 0.5 → 1, looped | 2000 duration, infinite | cubic-bezier(0.4, 0, 0.6, 1) | CSS measured |

Notes on the table: the hero has no motion at all; a sampled comparison of two hero frames about two point three seconds apart showed zero percent of sampled pixels changed, so no hero animation is specified. The bobbing glyphs are the one place where the rendered easing and the declared easing disagree: the rendered capture reports linear while the stylesheet declares ease-in-out for the same three-thousand-millisecond cycle; build the cycle so the rise and fall feel smooth, matching the declared ease-in-out, and keep the measured period and the two-hundred-millisecond stagger steps exactly. Interface transitions in the stylesheet cluster at one hundred fifty milliseconds with two hundred, two hundred fifty, three hundred, and four hundred millisecond variants; only the values attached to visible homepage elements are specified above.

## Responsive

Breakpoints follow the measured stylesheet: forty rem, forty-eight rem, sixty-four rem, eighty rem, and ninety-six rem, with a wide step at one thousand four hundred forty pixels. At three hundred ninety pixels wide there is no horizontal overflow, the hero headline is forty-eight pixels, the header collapses to wordmark, search icon, menu button, and sign-up pill, the showcase tabs scroll horizontally, the workflow grid is one column, statistics are two by two, integration tiles are two columns with the bob stagger preserved, and the footer columns stack two per row then one. The marquee rows keep their one-hundred-thousand-millisecond period at every width; only tile size shrinks. The case-study carousel keeps snap scrolling and its arrow buttons at every width.

## What does not exist

- No hero video, no video element, no poster frame, and no playable media anywhere; testimonial cards are static.
- No count-up animation on the statistics, no parallax, no scroll-triggered reveal choreography, and no page-load intro sequence; content is present immediately.
- No real customer logos, no photographs of people, and no external images; every visual is a labelled illustration or styled text.
- No currency symbols or currency codes; all amounts are written in words.
- No search results page, account area, or checkout; search, log in, and sign up are present as controls that open simple in-page panels explaining the fictional product, and they must not submit anything anywhere.
- No dark mode toggle; the page is light throughout.

## Build

Build a single self-contained page with semantic landmarks: header, navigation, main with one section per heading above, and footer. Implement dropdowns, tabs, the carousel, the cookie banner, and the marquee pause behaviour with small vanilla scripts; implement all motion with CSS transitions and keyframe animations using the exact durations, delays, and easings in the motion table. Draw every illustration with inline shapes, gradients, and labels. Use CSS custom properties for the palette so the hex values in the first section appear verbatim. Duplicate marquee tracks in markup for the seamless loop and mark the duplicates hidden from assistive technology. Keep the bob stagger as per-tile delay values stepping by two hundred milliseconds. Everything must work with scripting disabled except the dropdowns, tabs, carousel buttons, and banner dismissal, and even then all content must remain readable.

## Verify

Check the finished page against this list before calling it done. One: the hero is static over several seconds and contains no video element. Two: both trending marquee rows and the testimonial row drift at a one-hundred-thousand-millisecond linear period and pause on hover. Three: integration glyphs bob seven pixels over three thousand milliseconds with delays stepping by two hundred milliseconds, and stop under reduced motion. Four: each of the five header dropdowns opens on hover and focus, closes on Escape, and only one is open at a time. Five: the four showcase tabs switch panels, with arrow-key support, and the carousel arrows scroll by one card, disabling at each end. Six: the cookie banner appears once, dismisses with its button, and stays dismissed. Seven: at three hundred ninety pixels wide there is no horizontal overflow and the hero headline measures forty-eight pixels. Eight: every amount is written in words with no currency symbol or code, every name is fictional, and no photograph of a person appears anywhere.
