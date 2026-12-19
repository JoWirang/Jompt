---
title: Pretzel
sourceUrl: https://krackerz.com/
siteType: Education
author: agot
tags: education, course, designers, pricing, stickers
---

# Pretzel

## Role

You are a senior front-end developer building a one-page marketing site for a fictional online sales course for designers called Pretzel. The page is a single long scrolling document with anchor navigation, a maroon splash intro, oversized mixed-case display headlines, photo-card collages, feature cards, testimonials, a founder profile with animated counters, a pricing section with a yearly and monthly toggle, a partner block, a single-open frequently-asked-questions accordion, a draggable sticker playground, a final call to action, and a footer. Every person, organisation, place, price, and quotation in this specification is fictional. All imagery is represented by clearly labelled placeholder boxes with descriptive text inside them, never by photographs of people and never by hotlinked media. Build with semantic HTML, modern CSS, and vanilla JavaScript; a component framework is acceptable only if the rendered structure, copy, and timings stay exactly as specified.

## Goal

Recreate a loud, playful, editorial course page that sells the soft skills design education leaves out: getting hired, getting promoted, and winning work. The visual language is deep maroon, warm cream, near-black ink, and acid lime, with huge condensed-feeling headlines that deliberately mix upper case and lower case inside the same phrase, tilted photo cards with caption chips, and chunky pill buttons. Motion is driven entirely by JavaScript in the measured build: there are no stylesheet transitions, no stylesheet animations, and no keyframes at all, so every movement below is specified from rendered capture, script literals, or live observation, and anything unmeasured is honestly marked not recorded rather than decorated with invented numbers. The page must work as one document: nav links jump to anchors, the pricing toggle swaps amounts in place, the accordion opens one answer at a time, stickers drag freely and reset on reload, and the splash intro replays on every full reload.

## Rules

1. Preserve the headline structure exactly: twenty level-one heading elements down the page, because each visual headline is split across several heading elements. Do not tidy this into one heading per section.
2. Keep the mixed casing inside headlines exactly as written, including lower-case words such as "don't", "school", "industry", "not", and "first" inside otherwise upper-case lines.
3. There is no stylesheet motion. Implement movement with the Web Animations API or a small script helper using the durations, delays, springs, and easings in the motion table. Do not add CSS transitions to compensate.
4. Prices are written in words, never with currency symbols or currency codes. The yearly view is the default. The toggle switch itself is the only clickable part; clicking the word "Monthly" does nothing.
5. The free tier, the full-access tier, and the student tier keep their order and their saving badges in both toggle states, even though the badges describe the yearly saving.
6. The accordion is single-open: opening one answer closes the previous one, and the plus sign becomes a minus sign on the open item.
7. Stickers drag with pointer events, stay where dropped during the session, and reset to their default positions on reload. There is no sticker price, cart, or checkout; the shop section is a toy, not a store.
8. There is no email address, phone number, postal address, contact form, sign-in, search, or cookie banner for the course itself. Two "GET IN TOUCH" headings exist as plain headings with no link attached; preserve that dead end.
9. Counters start at zero and animate to their final values when scrolled into view. The raw initial text is a zero placeholder, so the page must not hard-code final numbers as the starting state.
10. The splash intro replays on reload and the anchor in the address bar is preserved through it. Do not add a skip button, because none was observed.
11. The measured build contains no reduced-motion rules. Add the fallback described in the motion section anyway as a build-side safeguard, and label it honestly in a comment.
12. Keep all copy in English and keep every fictional name, city, and amount exactly as specified below.

# Replica Specification

## §1 Palette and type

Deep maroon #580D14 is the splash and primary dark ground. A darker plum-maroon #3B001B appears in text and shadow tints, with translucent variants #3B001B4D, #3B001B33, #3B001B1A, and #3B001B05. Warm cream grounds are #FEFAE7 and #F7F6F0. Ink is near-black #161616, with pure black #000000, charcoal #303030, and soft grey #4B4548 for secondary text. Acid lime #C8FF2E is the call-to-action fill, with a deeper lime #A7D426 and an olive #526123 for pressed and border states. Signal orange-red #F8330B and orange #F26C17 mark highlights, with a soft coral #FA775C. Card tints measured in the source tokens are lilac #F0BEFA, blush #F09FA8, mint #C0ECBF, periwinkle #82A0FF, pale periwinkle #C7CAFF, deep green #2D7864, darkest green #09352D, and magenta-plum #A0325A. White is #FFFFFF, sometimes at seventy percent opacity as #FFFFFFB3. Placeholder boxes use these flat tints with ink label text.

Type is a clean grotesque sans throughout, with a generic sans-serif fallback and a monospace stack reserved for small labels. Display headlines are very large, tight, and heavy-feeling, set in the mixed casing specified per section; at a three-hundred-and-ninety-pixel-wide mobile viewport the first heading renders at forty-eight pixels and the document runs to roughly ten thousand four hundred and ninety-eight pixels tall with no horizontal overflow. Body copy is a comfortable reading size in ink on cream, captions sit in small pill chips, and buttons are fully rounded pills with ink text on lime. Cards have generous corner radii and thin ink outlines, giving a sticker-book feel without any drop-shadow system beyond flat offset tints.

## §2 Splash intro and header

On every full load and reload, a solid maroon splash covers the viewport before the hero appears. Rendered capture shows the intro choreography beginning after a twenty-eight-hundred-millisecond delay: two elements animate over five hundred milliseconds, two container elements over eight hundred and ninety milliseconds, and one hidden-layer element over seven hundred and ninety milliseconds, all with a linear reported easing, while one long-running element animates over ten thousand milliseconds from zero delay. The exact visual mapping of those six rendered events to named splash parts is not recorded, so implement a maroon full-screen layer that holds, then lifts and fades to reveal the hero using those measured durations and the twenty-eight-hundred-millisecond start delay, and note the unmapped mapping in a comment. If the address bar carries a section anchor, the page lands on that section after the splash, and sticker positions reset.

The header carries the wordmark "PRETZEL" at the left, then five anchor links in order: Features, Pricing, For partners, FAQ, and Shop, each jumping to its section on the same page and updating the address-bar hash. At the right sits a lime pill button labelled "JOIN WAITLIST". Hovering that button produced no obvious visual change, so add no hover transformation. The waitlist button leads to an external early-access survey at https://pretzel-survey.example/ for interested designers; the survey itself is outside this build and nothing on this page submits a form.

## §3 Hero

A small badge pill reads "WORLD'S FIRST SALES COURSE FOR DESIGNERS". The main visual headline is split across three level-one headings in order: "FOR THE STUFF", "THEY don't TEACH", and "IN DESIGN SCHOOLS". Below and around the headline sits a collage of six tilted photo cards, each a labelled placeholder with a caption chip. The six captions are "Getting ready for my next interview", "Uplifting my design portfolio", "Cold outreaching without cringing", "Connecting with other designers", "Selling my work, not just making it", and "Defining my personal brand". Label the placeholders "Placeholder: designer at a desk", "Placeholder: portfolio review", "Placeholder: message thread", "Placeholder: two designers talking", "Placeholder: presentation screen", and "Placeholder: portrait with notebook". Cards enter with script-driven motion from a slightly lowered, transparent state; the measured initial state for headline text is opacity 0.001 with a ten-pixel downward offset, and the general script literals for entrances are durations of two hundred, three hundred, and four hundred milliseconds with cubic-bezier(0.44, 0, 0.56, 1). A two-second pixel comparison of the settled hero showed only a small sub-visible change of about one point four percent with no identifiable moving element, so the settled hero is effectively still: add no idle float, marquee, or looping decoration to the hero.

## §4 Problem statement

The next headline is split across level-one headings reading "DESIGN SCHOOL", "TAUGHT CRAFT. CASH", and "NOT CASH", which visually resolves to a statement that school taught craft, not cash. Two large cards follow. The first card is headed "BEYOND DESIGN school" with the copy "Designers softskills aren't taught in school. The skills that gets you hired, promoted and win work." Keep the grammar exactly as written. The second card is headed "THE industry DOESN'T WAIT" with the copy "Industries are moving faster than a college curriculum." Each card carries a labelled placeholder illustration and a tinted ground from the palette. Cards reveal on scroll with the script entrance values from the hero section; the exact per-card delay is not recorded.

## §5 Core features

The section heading is the level-one heading "HOW YOU'LL PRETZEL YOUR CAREER" followed by a lone level-one heading "PRETZEL" as an oversized decorative word. Three feature groups appear as selectable tabs or stacked cards: "SCENARIO BASED LEARNING" with the items Mock stakeholders, Mock engineers, and Convincing with design; "WIN WORK PREP" with Portfolio review, Interview practice, and Case studies prep; and "COMMUNITY" with Benchmark against other designers, Give each other feedback, and Join events like hackathon. Each group has a labelled placeholder visual. Clicking the "Win Work Prep" tab produced no visible change in live testing, with the scenario card staying on top, so implement the tabs as selectable labels that highlight without swapping the visible card, and record that behaviour in a comment rather than inventing a panel swap. There are no carousel controls anywhere on the page.

## §6 Testimonials

The heading is the level-one heading "YOU'RE not ALONE". Four testimonial cards sit in a static row, each with a labelled portrait placeholder, a quotation, a name, a city, and a status. The four fictional people are: Marta K. from the invented city of Brindle Bay, job seeking, saying she feels she cannot stand out among many talented applicants; Dev G. from the invented city of Kestrelford, in-house designer, saying interviews feel like a performance he never rehearsed; Farah S. from the invented city of Millhaven, job seeking, saying her portfolio shows craft but never the thinking behind it; and Kim L. from the invented city of Port Sable, job seeking, saying salary conversations freeze her every time. Cards do not rotate, slide, or paginate.

## §7 Founder profile

The heading is split across level-one headings "MEET WREN" and "WREN", with the strapline "the mind behind pretzel". The founder is Wren Halloway, founder of the fictional studio Biscuit Works. A large labelled portrait placeholder sits beside four animated counters that start at zero and count up when scrolled into view: eight plus years of product design experience, thirty-eight plus products and websites launched, two hundred and thirty plus clients worldwide, and forty-one plus designers mentored. The counter duration and easing are not recorded; implement a count-up triggered on first viewport entry using a threshold of one half, which matches the script literal threshold values found in the bundle, and mark the duration as a build choice in a comment. An awards line lists a fictional design award from twenty twenty-four and a fictional website award from twenty twenty-three. Do not add a biography beyond the strapline, the counters, and the awards.

## §8 Pricing

The heading is split across level-one headings "CHOOSE YOUR WAY TO" and "LEVEL UP". A toggle switch sits above three pricing cards, with yearly selected by default. Only the switch itself responds to clicks; the "Monthly" label beside it is inert. Card one, "JUST NIBBLING", offers a taste of the course: free, with access to the first module for fourteen days. Card two, "READY TO PRETZEL", offers full access to all courses at three hundred and fifty dollars per year, with a badge reading "Save seventy dollars". Card three, "STUDENTS", costs one hundred and sixty dollars per year, with a badge reading "Save thirty-two dollars". Toggling to monthly changes card two to thirty-five dollars per month and card three to fifteen dollars and ninety-nine cents per month, while the free card and both saving badges stay visible and unchanged. Toggling back restores the yearly amounts. The amount swap animation timing is not recorded; swap the text in place with the three-hundred-millisecond script entrance easing cubic-bezier(0.44, 0, 0.56, 1) as a build choice, and say so in a comment. There is no checkout, cart, or payment step behind any card.

## §9 Partners, questions, stickers, and closing

The partner block is headed "PARTNER WITH US" with the line "for RECRUITERS, DESIGN EDUCATORS, and DESIGN COMMUNITIES", followed by a plain level-two heading "GET IN TOUCH" with no link, button, or address attached. The questions section heading is split across level-one headings "BEFORE YOU" and "PRETZEL ON". It contains a single-open accordion. The first question, "Who is Pretzel for?", expands to an answer explaining that the course is for designers at every stage who want the commercial skills school skipped. The second question, "What will I actually learn?", expands to an answer about practising the real-world skills behind strong design careers, and opening it closes the first. Add two further fictional questions about time commitment and student eligibility with short answers in the same voice. The plus sign on the open item becomes a minus sign. Accordion timing is not recorded; use the script spring literals, stiffness three hundred to six hundred with damping forty to eighty, as the build choice for height animation, and label it as such.

The shop section heading is split across level-one headings "WORK IN STYLE" and "STYLE", with the lines "design your laptop" and "SHOP STICKERS" and the instruction "Drag the stickers to pretzel your style". A laptop placeholder forms the playground surface, scattered with draggable sticker placeholders including a red van sticker and a green trophy sticker. Dragging moves a sticker freely with the pointer, it can overlap other stickers, and a tooltip with the instruction becomes fully visible during interaction. Positions persist for the session only and reset on reload. No sticker has a price and nothing can be bought.

The closing call to action heading is split across level-one headings "BE THE first", "TO PRETZEL", and "PRETZEL", with a lime pill button "JOIN WAITLIST" leading to the same fictional survey address https://pretzel-survey.example/ for early access. The footer repeats the wordmark, the tagline "For the stuff they don't teach in design schools.", the line "Powered by Biscuit Works" linking to https://biscuitworks.example/ for the fictional studio, a professional-network icon linking to https://profnet.example/company/biscuitworks for the studio page, and the copyright line "© 2026 Pretzel. All Rights Reserved."

## §8A Motion Table

Source labels follow this trust order: CDP rendered first, then CSS measured, then JS literal, then live observation. The stylesheet census is an honest zero: no transitions, no animations, and no keyframes exist in the served styles, so no row below claims a stylesheet timing. Unobserved or unmapped behaviour is marked not recorded. The measured build has no reduced-motion rules; the fallback this replica adds is: under a reduced-motion request, skip the splash entirely, show all text at rest with full opacity, set counters directly to their final values, swap prices and accordion answers instantly, and keep stickers draggable without any animated easing.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Splash hold and reveal | Full load and reload | Maroon overlay and hero layers, opacity and transform | Covered to revealed | Start delay 2800ms; parts at 500ms, 790ms, and 890ms | Linear as rendered | CDP rendered |
| 2 | Splash long element | Full load | One unmapped splash element | Not recorded | 10000ms, delay 0ms | Linear as rendered | CDP rendered, not recorded mapping |
| 3 | Headline entrance | Load and scroll entry | Heading lines, opacity and translateY | Opacity 0.001 and 10px down to opacity 1 at rest | 200ms to 400ms script literals, stagger 0ms | cubic-bezier(0.44, 0, 0.56, 1) | JS literal |
| 4 | Card entrance | Scroll entry | Feature and problem cards, opacity and translateY | Lowered transparent to rest | 300ms to 400ms script literals, per-card delay not recorded | cubic-bezier(0.44, 0, 0.56, 1) | JS literal, live |
| 5 | Spring micro-interactions | Pointer interaction | Interactive elements, transform | Rest to pressed and back | Spring, no fixed duration | Stiffness 300, 400, 500, 600; damping 40, 60, 80 | JS literal |
| 6 | Founder counters | Scroll entry at threshold one half | Four numbers, text value | Zero to 8+, 38+, 230+, 41+ | Duration not recorded | Not recorded | Live, JS literal threshold |
| 7 | Pricing toggle | Switch click only | Two amount labels, text swap | Yearly amounts to monthly amounts and back | Not recorded | Not recorded | Live |
| 8 | Accordion open and close | Question click, single-open | Answer panel height and sign | Closed plus to open minus, previous closes | Not recorded | Not recorded | Live |
| 9 | Feature tab select | Tab click | Tab label highlight only | No visible card change observed | Not recorded | Not recorded | Live |
| 10 | Sticker drag | Pointer drag | Sticker position | Default spot to dropped spot, reset on reload | Follows pointer, no recorded easing | Not recorded | Live |
| 11 | Anchor navigation | Nav link click | Document scroll position and hash | Current section to target section | Not recorded | Not recorded | Live |
| 12 | Waitlist button hover | Pointer hover | Lime pill button | No obvious visual change | Not recorded | Not recorded | Live |
| 13 | Settled hero idle | None | Whole hero | Effectively still, about 1.41 percent sub-visible pixel change over two seconds | Not recorded | Not recorded | Live |
| 14 | Long script durations | Unknown mapping | Unmapped script elements | Not recorded | 4000ms and 12000ms literals exist in the bundle | Linear literal cubic-bezier(0, 0, 1, 1) also present | JS literal, not recorded mapping |

Library guidance: the measured build is a script-driven page-builder export, and its motion comes from that runtime. This replica needs no library: the Web Animations API covers the splash and entrances, a tiny spring integrator covers stiffness and damping values, and pointer events cover sticker dragging. The free alternative, if a library is preferred, is the open-source Motion One package, which accepts the same spring parameters. Scroll behaviour is ordinary document scrolling with anchor jumps and once-only entrances; there is no scroll-jacking and no parallax that could be identified.

## Responsive

At three hundred and ninety pixels wide the first heading renders at forty-eight pixels, the document is about ten thousand four hundred and ninety-eight pixels tall, and there is no horizontal overflow. Headline lines wrap as separate heading elements, the six hero cards stack and keep their tilts without clipping, testimonial and pricing cards become a single column, the founder counters wrap two by two, and the sticker playground keeps a usable drag surface with touch pointer events. The header condenses to the wordmark and the waitlist button, with anchor links wrapping beneath or collapsing, provided every anchor still reaches its section. Keep tap targets at least forty-four pixels tall for the toggle switch, accordion rows, and buttons.

## What does not exist

There is no checkout, cart, payment flow, sticker price, contact email, phone number, postal address, contact form, sign-in, account, search, cookie banner, carousel, video, audio, blog, or course player. The two "GET IN TOUCH" headings lead nowhere. The feature tabs do not swap panels. The "Monthly" label is not clickable. Do not invent any of these behaviours or destinations.

## Build

Build one document with the splash overlay, header, hero, problem cards, features, testimonials, founder profile, pricing, partners, questions, sticker playground, closing call to action, and footer in that order, with twenty level-one headings distributed exactly as specified. Drive entrances with the Web Animations API using two-hundred to four-hundred-millisecond durations and cubic-bezier(0.44, 0, 0.56, 1), starting from opacity 0.001 and a ten-pixel offset. Implement the splash with the twenty-eight-hundred-millisecond delay and the five-hundred, seven-hundred-and-ninety, and eight-hundred-and-ninety-millisecond parts. Implement counters with an intersection threshold of one half, the pricing toggle on the switch element only, the single-open accordion, and pointer-based sticker dragging that resets on reload. Keep every placeholder labelled, every amount in words, and every fictional link mid-sentence as specified.

## Verify

Reload and confirm the maroon splash appears, holds for about twenty-eight hundred milliseconds, reveals the hero, preserves any section anchor, and resets sticker positions. Count twenty level-one headings and check the mixed casing line by line. Click each nav anchor and confirm the hash and section change. Toggle pricing by the switch and confirm three hundred and fifty becomes thirty-five, one hundred and sixty becomes fifteen dollars and ninety-nine cents, badges stay, and clicking the "Monthly" word does nothing. Open both accordion questions in turn and confirm single-open behaviour and the plus-to-minus change. Drag the red van sticker over the green trophy and confirm it stays, then reload and confirm it resets. Scroll the founder counters into view and confirm they count from zero to eight plus, thirty-eight plus, two hundred and thirty plus, and forty-one plus. Resize to three hundred and ninety pixels wide and confirm the forty-eight-pixel heading and zero horizontal overflow. Enable reduced motion and confirm no splash, instant counters, and instant swaps.
