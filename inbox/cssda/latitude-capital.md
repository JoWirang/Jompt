---
title: Northhaven Capital — Patient Wealth, Placed With Care
sourceUrl: https://infinity9.com
siteType: Finance
author: agot
tags: private capital, real estate, family wealth, gem facet art, editorial serif
---

# Northhaven Capital — Patient Wealth, Placed With Care

## Role

You are a front-end developer recreating the homepage of a fictional private capital firm called Northhaven Capital. The firm helps families from abroad place long-term wealth into institutional real estate in a northern harbour city, and the page argues for patience: a serif hero beside a faceted gem and pineapple artwork, a podcast strip, three paths for three kinds of client, a four-axis evaluation method, a development showcase, a note for investors from abroad, a writing and listening section, an art and library section, a correspondence signup, and a long disclosure footer. A full-screen menu with four groups, Clients, Investments, Resources, and About, sits above everything, opened from a burger in a utility bar.

Build a faithful structural and motion replica with fictional branding, people, places, projects, publications, and figures. Every artwork, portrait, building image, and logo is labelled placeholder art drawn with inline SVG and CSS; never hotlink, trace, or approximate any real mark, mural, photograph, or brand asset. The signature motion is a single easing curve, cubic-bezier(0.22, 1, 0.36, 1), applied at four durations, 200ms, 260ms, 320ms, and 480ms, plus a slow illustrated scene in the hero whose tiles, leaves, boat, fish, bird, sun, and waves move on their own long cycles.

## Goal

Produce a self-contained page that feels like a printed annual letter that happens to move. The visitor should land on a cream page with a rising serif headline and a faceted artwork assembling tile by tile, read two proof figures, pass a podcast invitation, choose among three client paths, learn the four evaluation axes, see the current development, browse writing and episodes, and finish at a correspondence choice above careful disclosures. Competence is demonstrated by typographic hierarchy, hairline rules, numbered axes, restrained colour, and motion that is slow, soft, and identical in character everywhere.

Success means the hero artwork assembles in its measured stagger, sections reveal once with the 480ms rise as they enter, the menu panels and items arrive in sequence, hover states answer at 200ms to 320ms on the same curve, the illustrated scene loops without jank, and reduced-motion visitors receive a static but complete page.

## Rules

- Fictionalise everything: firm, founder, city, project, architects, publications, programmes, figures, and contact details are invented for Northhaven Capital. No real firm, person, city, building, award, regulator, or publication may be named anywhere.
- Amounts are written in words, never with currency symbols or currency codes. Percentages, counts, and years may use numerals.
- The palette is deep navy ink on warm cream, one steel blue, one muted clay, and one sparing orange. Do not add gradients as decoration, glassmorphism, or soft shadows; depth comes from hairlines, flat panels, and the facet artwork.
- The artwork is inline SVG with named facet groups so its stroke and filter transitions can run exactly as measured. Decorative art is aria-hidden; all copy, navigation, and controls are real DOM with visible focus states.
- No video exists on this page. Episode rows are text with a play glyph that links nowhere real; do not add a video element, an embedded player, or autoplay of any kind.
- One easing curve governs interface motion. Do not introduce bounce, elastic, or stepped easing outside the single measured steps() hold in the menu system.
- Disclosures are part of the design, not an afterthought: keep the three disclosure blocks, set small, complete, and readable, with fictional regulatory wording that makes no real claim.
- The page must remain complete with scripting disabled: reveals default to visible, the menu groups are reachable as plain links, and the signup form is present though inert.

## Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and dominant declarations, to be used exactly:

- Deep navy ink, primary text, dark panels, and the footer ground: #0A101F.
- Warm cream page background: #FEFAF3, with close cream steps #FDFAF4, #F4EFE4, #F1EADD, and #E7E0D3 for panels, cards, and rules, and #E3DCCE for stronger hairlines.
- Steel blue, links, facet strokes, and secondary accents: #4373AC.
- Muted slate for secondary text: #5A6072, with darker slate #3A3F4C for captions and pale grey #CFCECC for disabled and divider states.
- Clay, the warm accent for markers and one facet family: #C2604A.
- Signal orange, used sparingly for the sun in the illustrated scene and one highlight: #FF6900.
- White #FFFFFF appears inside artwork and on dark panels; pure black #000000 appears only in placeholder art.

Typography uses three voices. The display voice is a condensed old-style serif, used for the hero headline and section statements, regular weight, letter spacing near minus 0.02em, line height between 1em and 1.2em; a free condensed serif is an acceptable substitute. The text voice is a humanist grotesque, used for body copy, navigation, and buttons, line height 1.4em. The label voice is a monospace face used for kickers, figures, dates, and disclosure headings, set small with wide tracking and uppercase. A base unit of 24px drives gaps, a section padding unit of 96px drives vertical rhythm, and a 6px radius unit drives corners, though most panels are square or nearly so. Key sizes measured in capture: the hero headline renders at 62px on a 1600px viewport and 34px on a 390px viewport; section statements render at 50px, 48px, 38px, and 34px depending on rank; article titles render at 28px. Body copy sits near 17px to 18px, kickers near 11px to 12px, and disclosures near 12px.

## §2 Utility bar, navigation, and menu

A slim utility bar at the very top carries a fictional city label on the left, a language cluster reading EN, ES, PT in the centre or right, and an Investor portal link with an outward arrow. Beneath it, the main navigation bar holds the Northhaven wordmark, four group labels, Clients, Investments, Resources, and About, a Request Private Briefing button, and a burger of three lines. When the page scrolls, the bar sticks and gains a soft shadow over 260ms on the house curve; capture recorded that box-shadow transition firing as the bar stuck. The burger lines transform over 320ms into a close mark.

Opening the menu reveals a full-screen cream sheet. Each group panel fades in over 260ms, and its items rise 10px while fading in over 440ms on the house curve, staggered by about 40ms per item; a slower variant of the same entrance runs 360ms. The groups contain, in fictional form: Clients, with Investors for families and family offices, Investors from abroad covering title, taxes, and structure, Developers seeking capital and a partner, and Commercial real estate held in the client name; Investments, with a comparison of two strategies, Private credit described as lending and being paid before equity, Private equity described as owning and being paid last, and the current development; Resources, with Overview, Films, Guides, Insights, Quarterly reports, News, Episode library, Subscribe, and three fictional programmes, two in the second language and one solo series; About, with The firm, The Facet Method, Team, and a founder introduction. Each item is a title with a one-line description, separated by hairlines, and hover moves the title 4px right while its colour deepens over 200ms. A language row and a portal link close the sheet. The sheet closes on the burger, on Escape, and on choosing an item, with items leaving over 200ms and visibility held until the fade completes.

## §3 Hero and faceted artwork

The hero is cream, two columns on desktop. The left column opens with a mono kicker, Welcome to Northhaven, then the serif headline: Southern wealth is rising. We put it to work. A lede follows: The first boutique platform growing family wealth from abroad through institutional northern real estate. Two actions sit beneath: a solid navy Request a Private Briefing button and a quiet link, Not ready to talk, see how we decide, with an arrow that slides 4px on hover over 200ms. Two proof figures follow in mono: more than one hundred million managed for more than eighty-five families in more than ten countries, as of a fictional month and year, and fewer than one percent of reviewed opportunities reaching an investor. A risk line in small type states that all investment involves risk, including possible loss of capital, and a founder line reads Founded and led by an invented founder name, with an arrow.

The right column is the artwork: a faceted gem and pineapple composition drawn as inline SVG, hundreds of small paths in navy, steel blue, clay, and cream. On load, twelve facet tiles animate in over 900ms each with delays spread from 250ms to 1290ms, the leaves settle over 1200ms after a 1300ms delay, and the whole art block rises from 26px right and half its height offset to rest over 1200ms after a 240ms delay on the house curve. Pointer movement over the artwork continuously restrokes facets: capture recorded thousands of 180ms linear stroke and filter transitions on facet paths as the pointer and scroll disturbed them, which is the artwork shimmering rather than a defect; reproduce it by transitioning stroke and filter over 180ms linear on facet paths and shifting their stroke colour on hover and on a slow ambient cycle. Beneath the artwork, a small illustrated harbour scene runs its own loops: a boat bobbing over 5000ms, two fish swimming over 11000ms and 14000ms with the second offset by a negative 4000ms delay, a bird flying once over 6000ms after 500ms, waves drifting over 9000ms, and a sun translating over 2600ms on the house curve. All scene elements are simple flat shapes in the page palette, labelled as placeholder illustration.

A logo draw-in precedes or accompanies the hero: the wordmark strokes draw over 1200ms on cubic-bezier(0.4, 0, 0.2, 1) after a 100ms delay, the fill fades in over 500ms after 1050ms, and nine letterforms rise and fade over 550ms each with delays stepping from 770ms to 1330ms. Keep the total introduction under two seconds and never block reading on it; copy is visible from first paint.

## §4 Podcast strip and three paths

A navy strip follows the hero, headed The podcast, with the line Conversations with founders and allocators, in two languages, and a Browse every episode link. The strip reveals with the standard 480ms opacity and transform rise. The platform section is headed Choose how you want to grow, with a kicker Our platform and an introduction explaining that most visitors invest their own family capital, while developers raising capital and buyers acquiring directly also have a path. Three large cards follow, each with a mono kicker, a serif title, two sentences, and an arrow link: Investment management, marked Most visitors start here, titled Invest with discipline, describing income or growth under one standard and fewer than one in a hundred opportunities surviving review; Developer partnership, titled Build with alignment, describing sitting alongside developers as a financial partner; and Commercial real estate, titled Own with confidence, describing harbour-city commercial assets held in the client name. Cards have cream faces, hairline borders, and hover that deepens the border over 320ms and lifts the card 4px over 320ms on the house curve. The three cards reveal in sequence with 120ms stagger.

## §5 The Facet Method

A section headed The ninety-nine we decline are the actual work, with the kicker How a deal earns its place, explains that every opportunity is scored on four axes before capital moves, that an internal engine prepares the evidence, and that people make the decision. Four numbered rows follow, each with a mono number, a serif axis name, and one line: 01 Product, what is actually being built; 02 Market, whether anyone needs it there; 03 Finance, whether the numbers survive stress; 04 People, whether the sponsor has done it before. Rows are separated by hairlines, reveal with the 480ms rise staggered by 80ms, and hover shifts the number to clay over 200ms. Two figures close the section: more than five thousand confidential offerings in a proprietary database, and fewer than one percent reaching an investor, above a link to the method page. A faceted gem diagram beside the rows echoes the hero artwork at smaller scale, its facets transitioning stroke over 180ms linear on hover.

## §6 Development showcase and investors from abroad

A wide panel presents the current development under the kicker What we are building now, headed with an invented project name and district, for example The Quill, Old Harbour. Copy describes a co-development with invented partners and architects, and investors entering the capital stack at the beginning on negotiated terms. A large placeholder elevation drawing fills the panel, flat navy and cream with steel-blue glazing lines, labelled as placeholder artwork. The panel reveals over 760ms, slower than the standard rise, as measured for this block. Beneath, a quieter band addresses investors from abroad: most client families are not local taxpayers, so before strategy the firm answers how title is held, what it costs, and what happens if something goes wrong, with a link for those readers. This band reveals over 520ms opacity only.

## §7 Writing, listening, art, and library

A section headed Notes on capital, risk and family wealth, kicker From the desk, introduces guides, letters, and conversations written for families investing across borders. Three article cards follow under Latest writing, each with a 28px serif title, a two-sentence summary, and a Read link with an arrow: an invented essay on yield as a warning, an invented note on design awards for the firm site, and an invented guide to setting up a family office in the right order. Cards hover with border deepening over 260ms and title colour shifting to steel blue over 260ms. A Watch column lists two episode rows with a play glyph, an invented episode title, an invented guest name, and a programme name, closing with an All episodes link; rows are links with no embedded player.

The next section is headed Before the capital, the conversation, kicker Insight before access, with copy promising everything published in two languages without asking for anything back. Three columns follow: The art, describing a commissioned artist turning principles into eight chapters, forty-three marks, and a mural, with an Explore the artwork link; The library, describing guides, market notes, and the quarterly report, with a Read the guides link; and Two podcasts and a solo series, in two languages, with a Listen link. Each column carries a small placeholder illustration, a facet mark, a book stack, and a waveform, drawn in the page palette.

## §8 Correspondence, footer, and disclosures

The correspondence section is headed Choose what reaches you, kicker Correspondence, with copy offering guides, conversations, and the quarterly report in the reader language and nothing else. A form offers a company or name field, an email field, and a Subscribe button; write to letters@northhaven.example for the demonstration address pattern, never a real address. Small print states every email allows changing preferences in one click, beside a Choose topics link. Submitting shows a fictional confirmation in place, rising 10px and fading in over 440ms, and sends nothing anywhere.

The footer is navy with cream text. A contact block gives an invented city, firm name, street address, email on the example domain, and a fictional telephone number written with spaces. Four link columns follow: Clients, Investments, Insights, and Firm, each with four to seven fictional links, plus a founder column with invented programme and writing links. A legal row carries the copyright line, Privacy, Terms, Manage subscription, and two social links. Three disclosure blocks close the page under Important disclosures, headed The firm, Risk, and Not advice, plus a separate-entities note; the wording is fictional, states that nothing is an offer or advice, that past performance does not guarantee future results, and that separate activities operate through separate entities. A final serif line, The bridge for patient capital, signs off. Footer blocks reveal with the 480ms rise as they enter, as capture recorded for the footer meta, disclaimer, navigation, and subscription blocks.

## §8A Motion Table

Sources are labelled per row. CDP means rendered events captured from the live page in a headless browser; CSS means values measured in the fetched stylesheet and inline style blocks; JS means literals measured in the fetched scripts, of which this page has almost none, its motion being CSS and observer driven. Untriggered rows are labelled CSS-measured and were not observed firing; nothing is invented. The house easing is cubic-bezier(0.22, 1, 0.36, 1); the duration tokens are fast 200ms, mid 260ms, slow 320ms, and enter 480ms. Capture reported several keyframe animations with a linear timing function because the easing sits in the shorthand variables; the CSS-measured easing is the one to implement.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Page load | Hero art block, opacity and transform | 0 and 26px right at half-height offset to 1 and rest | 1200ms, delay 240ms | cubic-bezier(0.22, 1, 0.36, 1) | Once on load | CSS keyframes; free alternative is the Web Animations API | Art at rest | CDP |
| Page load | Facet tiles, opacity and scale | 0 to 1, settling into the gem | 900ms each, delays 250ms to 1290ms across twelve tiles | cubic-bezier(0.22, 1, 0.36, 1) | Once on load | CSS keyframes with per-tile delay | Tiles visible | CDP, twelve events |
| Page load | Pineapple leaves, transform | Offset to rest | 1200ms, delay 1300ms; a related 400ms transform transition also fired | cubic-bezier(0.22, 1, 0.36, 1) | Once on load | CSS keyframes | Leaves at rest | CDP |
| Page load | Wordmark strokes, stroke-dashoffset then fill | Undrawn to drawn, fill transparent to solid | 1200ms delay 100ms, then 500ms delay 1050ms | cubic-bezier(0.4, 0, 0.2, 1), then ease | Once on load | CSS keyframes on SVG | Wordmark solid | CDP |
| Page load | Wordmark letterforms, opacity and transform | 0 and offset to 1 and rest | 550ms each, delays 770ms to 1330ms, nine letters | cubic-bezier(0.22, 1, 0.36, 1) | Once on load | CSS keyframes | Letters at rest | CDP, nine events |
| Pointer and ambient | Facet paths, stroke and filter | Rest stroke to highlighted stroke and back | 180ms per change, thousands of events in capture | linear | Continuous while interacting | CSS transitions on SVG paths | No shimmer | CDP, over five thousand events |
| Scroll entry | Sections, strips, footer blocks, opacity and transform | 0 and 18px below to 1 and rest | 480ms | cubic-bezier(0.22, 1, 0.36, 1) | IntersectionObserver, once | CSS transitions plus observer; free alternative is a scroll-driven animation | Blocks visible | CDP, twenty-four events |
| Scroll entry | Development panel, opacity and transform | 0 and below to 1 and rest | 760ms | cubic-bezier(0.22, 1, 0.36, 1) | Once | CSS transitions | Panel visible | CSS-measured |
| Scroll entry | Abroad band, opacity | 0 to 1 | 520ms | cubic-bezier(0.22, 1, 0.36, 1) | Once | CSS transitions | Visible | CSS-measured |
| Scroll | Navigation bar, box-shadow | Flat to soft shadow when stuck | 260ms | cubic-bezier(0.22, 1, 0.36, 1) | On stick | CSS transitions | Shadow appears instantly | CDP |
| Continuous | Harbour scene boat, transform | Bob down and up | 5000ms loop | ease-in-out character | Hero only | CSS keyframes | Still | CDP |
| Continuous | Harbour scene fish, transform | Swim across and back | 11000ms and 14000ms loops, second delay minus 4000ms | linear travel | Hero only | CSS keyframes | Still | CDP, two events |
| Page load | Harbour scene bird, transform | Fly across once | 6000ms, delay 500ms | linear travel | Once | CSS keyframes | Hidden or still | CDP |
| Continuous | Harbour scene waves, transform | Drift sideways | 9000ms loop | linear | Hero only | CSS keyframes | Still | CDP |
| Scroll entry | Harbour scene sun, transform | Low to high | 2600ms | cubic-bezier(0.22, 1, 0.36, 1) | Once | CSS transitions | Sun at rest | CDP |
| Menu open | Menu panel, opacity | 0 to 1 | 260ms | cubic-bezier(0.22, 1, 0.36, 1) | On activation | CSS keyframes | Panel appears | CSS-measured, untriggered |
| Menu open | Menu items, opacity and translateY | 0 and 10px below to 1 and rest | 440ms, stagger about 40ms; compact variant 360ms | cubic-bezier(0.22, 1, 0.36, 1) | On activation | CSS keyframes | Items visible | CSS-measured, untriggered |
| Menu settle | Menu sheet, opacity and transform | Offset to rest | 620ms | cubic-bezier(0.22, 1, 0.36, 1) | On activation | CSS keyframes | Sheet at rest | CSS-measured, untriggered |
| Menu hold | Menu entrance guard, visibility | Hidden to visible | 4000ms in one step | steps(1, end) | On activation | CSS keyframes | Visible immediately | CSS-measured, untriggered |
| Hover | Links and menu items, color, opacity, transform | Rest to hover, title shifts 4px | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Pointer and focus | CSS transitions | Instant | CSS-measured |
| Hover | Cards, background-color, color, transform, border-color | Rest to lifted with deeper border | 260ms to 320ms | cubic-bezier(0.22, 1, 0.36, 1) | Pointer and focus | CSS transitions | Instant | CSS-measured |
| Hover | Buttons, background-color and color | Navy to steel blue and back | 260ms | cubic-bezier(0.22, 1, 0.36, 1) | Pointer and focus | CSS transitions | Instant | CSS-measured |
| Overlay | Sheet and dialog surfaces, opacity, transform, visibility | Hidden below to shown, visibility delayed on exit | 260ms to 450ms, visibility held 260ms to 350ms | cubic-bezier(0.22, 1, 0.36, 1) | On activation | CSS transitions | Instant | CSS-measured, untriggered |
| Slow reveal | Wide imagery, transform | Slight scale or offset to rest | 1100ms, delay 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Once on entry | CSS transitions | Image at rest | CSS-measured |
| Form submit | Confirmation message, opacity and translateY | 0 and 10px below to 1 and rest | 440ms | cubic-bezier(0.22, 1, 0.36, 1) | On submit | CSS keyframes | Message appears | CSS-measured, untriggered |

## Responsive

Breakpoints measured in the stylesheet are 991px, 767px, and 479px, with a further 478px variant and a 992px to 1180px band. At 390px by 844px, capture measured the headline at 34px, document scroll height near 11097px against 7137px on desktop, and no horizontal overflow. The hero stacks headline above artwork, and the artwork scales to full width while keeping its facet transitions. The utility bar keeps the city label, language cluster, and portal link in one row at reduced size; the main bar keeps wordmark, briefing button, and burger, with group labels moving into the menu sheet. Three path cards, article cards, and the art columns stack to one column; numbered axes keep number and name on one line with the description beneath. Footer columns stack two then one. Touch targets are at least 44px. The harbour scene loops continue on mobile but may be simplified to boat and waves to save paint.

## What does not exist

There is no video element, no audio player, no embedded episode player, no canvas, no WebGL, no dark mode, no working language switcher beyond the label cluster, no cookie banner in the replica, no investor login, no real form submission, and no live market data. Figures are static fictional text, not counters. No real firm, founder, city, project, architect, artist, guest, programme, award, regulator, address, or telephone number appears anywhere; every mark and image is an invented placeholder. Capture was performed with a headless browser and terminal inspection only; no live interactive browsing session was used, so menu opening, overlay behaviour, and form confirmation are CSS-measured and labelled untriggered rather than observed, and the fetched static document was largely a navigation shell, with full section copy confirmed from the rendered document text during capture.

## Build

Build one self-contained page with semantic landmarks: utility bar, header navigation, main with eight sections, and footer with disclosures. Use CSS custom properties for the palette and the four duration tokens, 200ms, 260ms, 320ms, and 480ms, with the single house easing. Implement reveals with an IntersectionObserver adding a class once, defaulting to visible without scripting. Draw the gem and pineapple artwork and the harbour scene as inline SVG with grouped facet paths carrying 180ms linear stroke and filter transitions. Implement the menu as a dialog-like sheet with focus trapping, Escape to close, and aria-expanded on the burger. Keep the page dependency-free; no animation library is required, since every measured motion is CSS keyframes, transitions, and one observer, matching the source approach.

## Verify

Check the hero artwork assembles with tile delays between 250ms and 1290ms and the art block rises over 1200ms after 240ms. Check the wordmark draws, fills, and letters land by about 1900ms without blocking copy. Scroll the full page and confirm each section reveals once over 480ms, the development panel over 760ms, and the navigation shadow appears over 260ms when stuck. Open the menu by keyboard, confirm panels fade over 260ms and items rise over 440ms in stagger, and close with Escape. Hover cards, links, and buttons and confirm 200ms to 320ms answers on the house curve with no bounce. Confirm the boat, fish, and waves loop smoothly and the facet shimmer transitions at 180ms. Resize to 390px and confirm no horizontal overflow and a 34px headline. Enable reduced motion and confirm everything is visible, nothing loops, and the menu still works. Search the finished file for currency symbols, currency codes, real names and places, and any email address that is not on the example domain or that ends a sentence; all searches must return nothing.
