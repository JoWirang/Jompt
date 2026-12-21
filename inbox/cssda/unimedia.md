---
title: "Partnerforge — Co-Creating and Co-Growing with Partners"
sourceUrl: https://unimedia.co.jp
siteType: Agency & Studio
author: agot
tags: open-innovation, navy-serif, marquee-bands, slow-reveals, corporate
---

# Partnerforge — Co-Creating and Co-Growing with Partners

## Role

You are a senior front-end developer building a faithful, self-contained replica of a corporate homepage for a performance-based open-innovation company. Recreate the structure, section order, palette, type scale, repeating marquee bands, numbered service blocks, and measured motion values exactly as specified below. All copy is fictional English written for this replica; the reference copy is in another language and none of it is translated word for word. All brand names, service names, client counts, and figures are fictional stand-ins. Never place a real company, real product, real person, or real place name anywhere in the page. Where the reference shows client logos or service screenshots, rebuild them as labelled panels made from type, rules, and simple shapes — never as a photograph of a person and never as a copied image.

## Goal

Build one long corporate homepage for Partnerforge, a company that creates new businesses together with partner companies and grows with them, sharing risk and reward instead of charging only for advice. The page must contain, in order: a slim top navigation, a full-height navy hero with a serif line and a huge condensed headline, a business-structure section introducing three services, a detailed open-innovation section with a five-phase process, a value section with four numbered strengths, a co-creation patterns section with four cards, a management-support section with track-record figures and four support areas, an in-house services section with eight product cards, a clients section with three large statistics, a news strip, and a footer. Between major sections, repeating outlined marquee bands scroll the section name sideways. Every animation uses the measured durations and easings in the motion table in section 8A: slow two-second reveals, twenty and thirty second linear marquee travel, and a four-hundred-millisecond interface easing. The finished page should feel quiet, navy, serif-accented, and spacious, with light grey grounds and thin rules.

## Rules

- The fictional brand is Partnerforge. The fictional tagline is "Co-creating and co-growing with partners." Contact links point to hello@partnerforge.example in the middle of a sentence, never at the end of a sentence, so the address is always followed by more words.
- Invent every service name, product name, and figure. Fictional in-house products include a hometown-giving portal, a crowdfunding variant of that portal, a commerce news digest, a crowdsourcing operations service, a document-digitisation service combining automation with human checking, an annotation service for learning data, a systems maintenance desk, and a corporate giving assistant.
- Write amounts and large figures in words: more than two thousand client organisations, market value created of more than one hundred fifty billion in local currency units stated without any currency name or symbol, and more than one hundred forty business launches. Never print a currency symbol or a currency code.
- No photograph of a person anywhere. Portraits, if a layout slot suggests one, become abstract navy panels with a serif initial.
- No video element exists on the reference homepage, so build none. Motion comes from CSS transitions, marquee bands, and scroll-triggered reveals.
- Keep the page self-contained: one HTML file, inline styles, inline script, and font stacks with system fallbacks so nothing external is required for layout.
- Honour reduced-motion preferences: when the visitor prefers reduced motion, stop every marquee band, set reveals to their final state immediately, and remove the slow fades.

# Replica Specification

## §1 Palette and type

Palette, measured from rendered backgrounds and heading colours:

- Deep navy `#052d4a` — hero ground, section headings, footer accents. This is the dominant brand colour.
- Mid navy `#0b4068` — sub-headings, card titles, link colour.
- Light grey ground `#f5f5f5` — page background.
- Panel grey `#eeeeee` and hairline greys `#e5e5e5`, `#ededed`, `#cccccc`.
- White `#ffffff` — cards and reversed hero type.
- Body ink `#333333`, near-black `#292929`, black `#000000` for the darkest text.
- Small functional accents measured in the framework stylesheet, used only for tiny status marks: coral `#f84f65`, blue `#4b9cfb`, link blue `#007cff`. Keep these almost invisible; the page identity is navy on light grey.

Type system, measured from the rendered page and the project font configuration:

- Serif display family for the hero line and phase labels: a refined serif stack such as `"Noto Serif", "Playfair Display", Georgia, serif`. The hero serif line renders at thirty-two pixels in white.
- Condensed display family for the giant hero headline and marquee bands: `"Roboto Condensed", "Arial Narrow", sans-serif`, uppercase, rendering at seventy-two pixels in white on desktop with tight line height, split across three lines.
- Sans family for body and headings: `"Noto Sans", "Helvetica Neue", Arial, sans-serif`. Section service headings render at twenty-four pixels in deep navy `#052d4a`; long explanatory headings render at fourteen pixels in `#333333` with generous line height; card titles render at twenty pixels in mid navy `#0b4068`; phase labels render at thirteen pixels serif.
- Project type classes measured in configuration: Title-XL forty-eight pixels bold line-height one point three; Title-L thirty-two pixels bold line-height one point four; Title-M twenty-four pixels bold line-height one point four; Paragraph-L sixteen pixels regular line-height one point five; Paragraph-M twelve pixels regular line-height one point four. The body family in those classes is an Inter-led sans stack; the replica may use `"Inter", "Noto Sans", sans-serif` for paragraphs while keeping serif and condensed display stacks as above.
- Eyebrow labels such as BUSINESS STRUCTURE, OPEN INNOVATION, and OUR CLIENTS are small uppercase sans or condensed type with wide letter spacing, navy on light grounds and white on navy.
- Corner radii are restrained: four to six pixels on cards and buttons, forty pixels on pill buttons, fifty percent on circular icon holders. Most panels are square-cornered with hairline borders, giving a formal corporate feel.

Layout rhythm: full-width bands alternating light grey `#f5f5f5`, white, and deep navy `#052d4a`; a centred container; very large vertical padding; numbered items with oversized pale numerals; thin horizontal rules separating rows. The rendered page height measured about seven thousand six hundred sixty pixels at a nineteen-twenty by one-thousand viewport. Keep it long and airy; do not compress it.

## Top navigation

A slim header, transparent over the navy hero at first and settling to a light ground, carries the Partnerforge wordmark at left and five uppercase navigation items at right: About, Company, News, Career, Contact. Items are small, letter-spaced, and separated by generous gaps. Hover shifts colour toward mid navy `#0b4068` or white depending on ground, over four hundred milliseconds with easing `cubic-bezier(0.4, 0.4, 0, 1)`, the measured interface easing. On mobile the items collapse behind a menu button opening a full-screen navy panel; the reference project includes a dedicated menu modal page, so build the overlay with the same five items stacked at large condensed size plus a close control. The overlay state was not operated live in this pass and is labelled unobserved.

## Hero

The hero fills the first viewport on deep navy `#052d4a`. Composition, top to bottom: the navigation, then a serif line at thirty-two pixels in white reading "Creating together. Growing together." then the giant condensed uppercase headline at seventy-two pixels across three lines: "Co-creating", an ampersand line, and "Co-growing". Beneath, a smaller line reading "with partners" in a script-like or italic serif treatment, and near the bottom edge a small "scroll" indicator with a thin vertical line or chevron that invites scrolling. The hero background may carry a very subtle abstract shape or gradient from `#052d4a` toward `#0b4068`; keep it dark and quiet so the white type dominates. No photograph, no video.

Hero entrance is slow and ceremonial, matching rendered capture: elements fade in over two thousand milliseconds, some with a five-hundred or six-hundred millisecond delay, and translate gently into place over two thousand milliseconds with easing `cubic-bezier(0.4, 0.4, 0, 1)` or ease-out. One hero element scales in over fifteen hundred milliseconds after a five-hundred millisecond delay, and a filter transition of sixteen hundred milliseconds with a six-hundred millisecond delay softens an image-like panel from blurred to sharp. A fixed element appears with a scale transition delayed four thousand milliseconds, consistent with a delayed fixed contact or back-to-top control. Reproduce this pacing: nothing in the hero should snap; everything arrives over about two seconds.

## Business structure

On light grey, an eyebrow "Business Structure" and a twenty-four-pixel navy heading: "How Partnerforge services are organised". Two short paragraphs explain, in fictional English, that the company watches the latest technology trends, business models, and market shifts, keeps creating products that can become new businesses, and runs three services built on that experience. Three numbered service rows follow, each with a large pale numeral, an English service name in condensed uppercase, a subtitle, and a "View detail" link with an arrow:

1. Open Innovation — new-business creation and growth support.
2. Management Support — executive and operational support.
3. In-House Service — products the company operates itself.

Rows are separated by hairlines. Hovering a row warms its background toward white and slides the arrow, over four hundred milliseconds with the measured easing. Clicking a row scrolls to the matching detailed section below.

## Open innovation detail

A section headed by the eyebrow "Open Innovation" and a subtitle "New-business creation and growth support". Long explanatory headings at fourteen pixels state that support covers every phase from idea creation and development through post-launch growth, that practical specialist help is offered for every business-development challenge, and that engagement can start from whichever phase matches the partner situation.

Below, a five-phase process strip, each phase with a thirteen-pixel serif label, an icon glyph in a circle, a short title, and two or three sub-items, connected by chevron separators:

- Idea — idea creation; idea workshops and hackathons.
- Proof — business validation; market verification, marketing analysis, prototype development.
- Develop — development; interface design, system building, infrastructure build.
- Operate — operations support; service operation on behalf of the partner, system maintenance, infrastructure maintenance.
- Growth — growth support; planning and marketing, sales, growth measures designed and executed.

Icons are simple line glyphs: a light bulb, a search mark, gears, a play or run mark, and a rising chart. Draw them as inline SVG strokes in navy; do not use an icon font that requires an external file. Phase blocks reveal in sequence on scroll, each fading and translating over two thousand milliseconds.

After the process strip, a marquee band repeats the words "Open Innovation" seven times in large outlined condensed type travelling sideways. The band is a signature device of the page and reappears after each major section with that section name. Rendered capture shows these bands as transform transitions of twenty thousand and thirty thousand milliseconds, linear, looping through duplicated content. Implement each band as a duplicated track translating from zero to negative fifty percent over twenty seconds linear infinite for standard bands and thirty seconds for the slowest bands, with outlined text using a transparent fill and navy or grey stroke on light grounds, white stroke on navy.

## Value section

Eyebrow: "How Partnerforge gives value". Intro copy explains that the company offers more than a service provider role and acts as a partner that grows together with each client. Four numbered strengths follow in a two-by-two grid or stacked rows, each with a pale numeral, an English title in serif or condensed type, a subtitle, a paragraph, and two small tag chips:

1. Quickly — rapid market entry. The company prototypes new business ideas quickly and brings them to market, so partners catch opportunities early and secure an advantage. Tags: securing competitive advantage; latest technology trends.
2. Spread of risk — sharing and dispersing risk. Launching alone concentrates risk; co-creating disperses it while sharing knowledge and resources for success. Tags: stronger risk management; diversity of resources.
3. Knowledge — deep expertise and experience. Long experience and specialist knowledge in business creation let partners launch using proven practice and current technology trends. Tags: proven practice; adapting to market change.
4. Revenue sharing — commitment through performance-based reward. After launch, growth support is premised on sharing revenue according to results, a structure chosen to commit fully to the partner growth rather than ending at launch support. Tags: growth commitment; shared outcomes.

A closing line invites partners to ask for a co-creation pattern proposal, noting that reliable new-business development needs a systematic approach that looks ahead to commercialisation and results, matched to situation, challenges, and budget. Amounts, if mentioned, stay in words with no currency name or symbol.

## Co-creation patterns

Four cards, each labelled "Example co-creation pattern", with a twenty-pixel navy title, a one-line description, and three check-marked benefits:

- Custom build — systems and business models developed in-house, customised and provided to the partner. Benefits: speedy launch; high customisability; a rich prototype library.
- Incubation — launch from zero, whether or not the partner brings a business idea. Benefits: launch from zero; a large case-study library; higher success probability.
- Business transfer — a business already succeeding in-house is transferred or moved to joint operation. Benefits: high certainty; deep know-how; resources available.
- Launch on behalf — the company launches the business as its own, operates it for a period, then judges commercialisation. Benefits: launch from zero; reduced uncertainty; minimised risk.

Cards are white with hairline borders and small radius. Hover lifts the card and deepens its shadow over four hundred milliseconds. A navy contact button labelled "Contact" follows the grid.

## Management support

Eyebrow "Management Support", subtitle "Executive support", and one paragraph: the management support team solves challenges around partner leadership with a performance-based mindset. A marquee band repeats "Management Support". Then a track-record block: a heading "Our management team track record" with three statements — business creation from zero to one with a combined scale of more than one hundred fifty billion in value written in words; many mergers, acquisitions, and post-merger integrations; multiple public listings achieved. No currency name or symbol appears with the figure.

Four support areas follow as numbered rows or cards:

1. Capital raising — funding plans and materials; finding and introducing strong investors; negotiation support with financial institutions and investors.
2. Operational efficiency — business turnaround planning and execution; cost reduction planning and execution; group reorganisation and shareholder structuring.
3. Business growth — new-business development; merger and acquisition execution; alliance support.
4. Investor relations — stronger contact with individual investors; share-price countermeasures, described without naming any real market or index.

A navy "Contact" button closes the section.

## In-house services

Eyebrow "In-House Service", subtitle "Products we operate ourselves", and a paragraph explaining that web-centred services use advanced technology such as automation and distributed ledgers, described generically. Eight product cards in a grid, each with a fictional product name, a one-line description, and an external-link glyph:

1. Hometown Giving Portal — a portal listing many municipalities and regional specialities for hometown donation programmes.
2. Hometown Giving Crowdfunding — a crowdfunding style hometown donation site.
3. Commerce Digest — a news site for everyone involved in mail order and online commerce, delivering industry news early.
4. Partnerforge Operations — a next-generation outsourcing service using crowdsourcing.
5. Document Digitiser — high-accuracy digitisation of paper forms through a process combining automation with human checking.
6. Annotation Works — a learning-data creation service linked with microtask crowdsourcing.
7. Systems Maintenance Desk — maintenance and operations support fitted precisely to each system.
8. Corporate Giving Assistant — a site for choosing donation recipients for corporate hometown-giving programmes.

Cards reveal on scroll with the slow two-second fade and translate. Hover raises the card over four hundred milliseconds and colours the external-link glyph navy. A marquee band repeats "In-House Service" after the grid.

## Clients and statistics

Eyebrow "Our Clients" and a heading noting business with companies of many sizes and industries. Copy explains that since founding, the company has traded with many companies, public bodies, and institutions, and introduces a selection of clients in no particular order. A logo wall of fictional wordmarks in grey type follows: Northgate Foods, Harbor Rail, Cedar Bank, Brightpath Retail, Loopway Mobility, Stonebridge Insurance, Fairwind Energy, and similar invented names, set in varied weights to suggest logos without images. Three large statistics close the section, numerals in condensed navy type with captions: more than two thousand client organisations to date; market value created of more than one hundred fifty billion, written in words in the caption with no currency name; more than one hundred forty business launches to date. The numerals may count up on scroll; if they do, keep the count slow, about two seconds, matching the reveal pacing, and land exactly on the stated figures. A marquee band repeats "Our Clients".

## News and footer

A news strip with eyebrow "News" and a "View all news" link, followed by a marquee band repeating the fictional brand name. Two large footer panels side by side: "Company" with the caption "Company information", and "Contact" with the caption "Get in touch". Under them, the tagline "A performance-based open-innovation company", links to a privacy policy and a security policy, a repeat of the five navigation items, a back-to-top chevron button, and a copyright line with the fictional brand and "All rights reserved". A contact sentence may read: write to hello@partnerforge.example to discuss a co-creation pattern, with the address mid-sentence as required. Footer panels hover from light grey toward navy with white type over four hundred milliseconds, or keep navy ground with a subtle lift; choose one treatment and keep it consistent.

## §8A Motion Table

Trust order used for this table: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Rendered capture succeeded on retry and recorded one hundred forty-nine animation events during load and stepped scrolling, plus a mobile pass with no horizontal overflow and no heading element measured in that pass. The first capture attempt failed with an empty response and was retried once, as recorded here honestly. Live-browser observation was not available in this pass, so menu overlay and hover states are labelled unobserved where they could not be operated.

| # | Trigger | Element/property | From → to | ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Load and scroll | Marquee band track transform, standard bands | start position → travelled one duplicated width, looping | 20000 | linear | CDP rendered, ninety-eight events at twenty seconds |
| 2 | Load and scroll | Marquee band track transform, slow bands | start position → travelled one duplicated width, looping | 30000 | linear | CDP rendered, seven events at thirty seconds |
| 3 | Scroll into view | Section block opacity | zero → one | 2000 | ease-out | CDP rendered, six events with six-hundred millisecond delay |
| 4 | Scroll into view | Section block translate | offset → settled | 2000 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, ten events across block and text nodes |
| 5 | Scroll into view | Text block opacity | zero → one | 2000 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, five events |
| 6 | Load | Hero element translate and opacity | offset and transparent → settled and opaque | 2000 | ease-out | CDP rendered, five events each with five-hundred millisecond delay |
| 7 | Load | Hero panel scale | slightly small → full size | 1500 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, one event with five-hundred millisecond delay |
| 8 | Load | Hero panel filter | blurred → sharp | 1600 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, one event with six-hundred millisecond delay |
| 9 | Load, delayed | Fixed control scale | hidden scale → shown | 0 duration after delay | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, one event with four-thousand millisecond delay |
| 10 | Load | Late hero opacity | zero → one | 2000 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, one event with two-thousand millisecond delay |
| 11 | Hover | Navigation and row background or colour | resting → navy tint | 400 | cubic-bezier(0.4, 0.4, 0, 1) | CSS measured, six declarations of all four hundred milliseconds |
| 12 | Hover | Card lift and shadow | resting → raised | 400 | cubic-bezier(0.4, 0.4, 0, 1) | CSS measured interface easing |
| 13 | Hover | Small link and chip state | resting → highlighted | 300 | cubic-bezier(0.4, 0.4, 0, 1) | CSS measured, two declarations of all three hundred milliseconds plus opacity three hundred |
| 14 | Open | Menu overlay panel | hidden → shown | 600 | cubic-bezier(0.4, 0.4, 0, 1) | CSS measured single declaration of all six hundred milliseconds; overlay unobserved live |
| 15 | State change | Border colour on framed panels | grey → navy on all four sides | 300 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, four border-colour events |
| 16 | State change | Background colour wash | light → tinted | 500 | cubic-bezier(0.4, 0.4, 0, 1) | CDP rendered, one event |
| 17 | Load | Loading spinner rotation | rotate zero → three hundred sixty degrees, infinite | 1000 | linear | CSS measured animation one second linear infinite |
| 18 | Scroll | Statistic count-up | zero → stated figure | 2000 | ease-out | Specified to match reveal pacing; count-up itself unobserved |
| 19 | Resize | Layout change at project breakpoints | desktop → tablet → mobile | instant | none | Project configuration breakpoints at eight hundred forty and five hundred forty pixels |

Notes on motion evidence: the framework stylesheet census found fifteen transition declarations, ten of them using `cubic-bezier(0.4, 0.4, 0, 1)` at three hundred, four hundred, or six hundred milliseconds, plus one linear spinner keyframe. The richer two-second reveals and the twenty and thirty second marquee travel exist only in rendered capture and inline project styles, not in the framework stylesheet, which is why rendered values govern rows one to ten. Script literals in the bundle include a duration of five hundred and an ease array of point two five, point one, point two five, one; neither was mapped to a specific element, so both are recorded here as unmapped rather than assigned to a row. No reduced-motion block exists in the measured stylesheet, so the reduced-motion fallback in this replica is an added accessibility requirement. No video element or video file reference exists in the homepage markup or the rendered page. The homepage shell is client-rendered; content was read from the rendered document, and the server markup alone contains almost no visible copy.

## Responsive

Project breakpoints measured in configuration: tablet at max-width eight hundred forty pixels and mobile at max-width five hundred forty pixels. At eight hundred forty and below, the navigation collapses behind the menu button, the value grid and product grid drop to two columns, the five-phase strip wraps, and the giant hero headline scales down from seventy-two pixels toward the Title-XL forty-eight pixel size. At five hundred forty and below, grids become one column, service rows stack numeral above title, statistics stack vertically, footer panels stack, and marquee type shrinks while keeping its twenty or thirty second travel. The rendered mobile pass at three hundred ninety by eight hundred forty-four showed no horizontal overflow; preserve that. Hero serif line and condensed headline must never overflow their navy band.

## What does not exist

- No video hero, no background video, and no video element of any kind.
- No photograph of a person, no team grid, and no portrait testimonial.
- No pricing table, no price figures, and no currency symbols or currency names on the homepage.
- No dark-mode toggle and no language switcher in the measured page.
- No canvas or WebGL scene; motion is marquee travel plus slow fades.
- No search box and no newsletter form in the measured homepage.
- The menu overlay, contact modal, and download page exist as project routes but were not operated in this pass; they are specified from configuration and labelled unobserved.

## Build

Build a single self-contained HTML file. Structure: header navigation, navy hero, business structure, open-innovation detail with five-phase strip and marquee band, value section, co-creation patterns, management support with track record, in-house services grid, clients with statistics, news strip, footer panels and footer. Use CSS custom properties for the navy palette, the three font stacks, and the type classes in section 1. Implement marquee bands as duplicated tracks translating negative fifty percent, twenty seconds linear infinite for standard bands and thirty seconds for slow bands, with outlined condensed type. Implement reveals with an intersection observer adding a visible class: opacity and translate over two thousand milliseconds, ease-out for opacity-led blocks and `cubic-bezier(0.4, 0.4, 0, 1)` for translate-led blocks, with five-hundred to six-hundred millisecond delays on hero elements. Interface hovers run four hundred milliseconds with `cubic-bezier(0.4, 0.4, 0, 1)`; small links run three hundred milliseconds; the menu overlay opens over six hundred milliseconds. A fixed back-to-top or contact control appears after a four-second delay on load. Keep every fictional name consistent: Partnerforge, the eight fictional products, and the fictional client wordmarks. All figures stay in words where they are amounts, with no currency name or symbol.

## Verify

- Open the file at desktop width and confirm the section order matches this specification and the page is long, roughly seven thousand six hundred pixels of scroll.
- Confirm the navy hero with thirty-two pixel serif line and seventy-two pixel condensed headline, the three numbered services, the five phases, the four strengths, the four patterns, the four support areas, the eight products, and the three statistics all render with fictional English copy only.
- Watch each marquee band and confirm smooth linear travel with no jump at the loop point, standard bands completing a cycle in about twenty seconds and slow bands in about thirty.
- Scroll slowly and confirm sections fade and rise over about two seconds, never snapping, and hero elements arrive with their half-second delays.
- Hover navigation items, service rows, cards, and footer panels and confirm four-hundred-millisecond easing with no layout shift.
- Resize through eight hundred forty and five hundred forty pixel widths and confirm the menu button appears, grids collapse, and no horizontal overflow occurs at three hundred ninety pixels wide.
- Enable reduced motion and confirm marquee bands rest, reveals show final states immediately, and all copy remains readable.
- Search the file for any real brand, real product, real place, currency symbol, currency code, or video element and confirm none exist.
