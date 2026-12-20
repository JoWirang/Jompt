---
title: Northledger
sourceUrl: https://withflow.com
siteType: Finance
author: agot
tags: embedded finance, banking platform, saas, colourful, b2b
---

# Northledger

## Role

You are a front-end developer rebuilding a single marketing homepage as a faithful structural and motion replica with entirely fictional branding and copy. Work from this specification alone. Every colour, size, duration, delay and easing curve below was measured from the reference page's served code or captured from its rendered behaviour; where a value could not be observed it is explicitly marked "not recorded" and you must choose a plain, restrained default rather than inventing a flourish.

## Goal

Build one long, bright, confident homepage for "Northledger", a fictional white-label embedded-finance provider that lets software platforms offer banking, payments and money automation to their own customers without becoming a bank. The visual identity is bold and playful for a finance product: a warm off-white background, deep indigo ink, and a four-colour accent system of teal, vivid orange, magenta-purple and sky blue, used in large rounded shapes, a multicoloured wordmark, chunky pill buttons and oversized display headlines in a rounded, tight, heavy typeface. The page structure is a classic product-marketing arc: header, hero, a layered product diagram, a customer case study, an implementation-services section with a without-versus-with comparison, two large quotations, a partner logo row, a compliance band, a benefits section, a closing call to action, and a detailed footer. Motion is concentrated in a short, staggered hero entrance; the rest of the page relies on springy hover and press states on interactive cards and buttons, one slow linear loop in the hero, and a logo carousel. There is no video anywhere on the page.

## Rules

- Fictionalise everything: the brand is Northledger, its platform product is Northledger OS, and every customer, partner, person, place, statistic and sentence in this specification is invented and must be used as written. Do not introduce any real company, real person, real address or real external service.
- All links point to placeholder addresses on the example domain, written mid-sentence such as https://northledger.example/contact and never as the final token of a sentence. The contact email is hello@northledger.example and likewise never ends a sentence.
- Photographs of people are never reproduced; use clearly labelled placeholder boxes describing the intended image. Product imagery such as payment cards is drawn as labelled placeholder panels or simple inline SVG shapes in the accent colours.
- Statistics in visible copy are written as invented round claims in words or plain numerals without currency symbols; no prices appear anywhere.
- No currency symbols, no telephone numbers, no real postal addresses, no registration or tax numbers. The footer address is a fictional street in a fictional town.
- The build must be self-contained: one HTML document with embedded styles and a small embedded script. No external fonts, images, libraries or network requests; approximate the typefaces with local rounded and neutral sans stacks, and draw shapes, logos and card art as inline SVG.
- Respect prefers-reduced-motion: when the user requests reduced motion, the hero entrance becomes an instant appearance at final positions, the slow hero loop and the logo carousel stop, and spring states become instant.
- Keep everything keyboard accessible: navigation, dropdown, carousel controls and calls to action are real links or buttons with visible focus outlines.

# Replica Specification

## §1 Palette and type

Measured palette (hex values taken from the served stylesheet's design tokens; the same colours also appear throughout as rgb triples):

- Deep indigo, the primary ink, headline colour and dark band background: #212877, with a darker variant #191f5c and a lighter variant #323a94 used in gradients and layered shapes.
- Vivid orange, primary call-to-action and accent: #ff6a00.
- Teal green, accent and success ticks: #00b7a1, with a brighter variant #15cfb9.
- Magenta-purple, accent: #bd33e1, with deeper variant #861aa2 and lighter variants #c455e1 and #c25dde.
- Sky blue, accent: #0099ff.
- Warm off-white page background: #f6f5f4, with a slightly deeper warm grey #e5e1de for bands, borders and the share-image backdrop, and #f4f2f0 as an intermediate surface.
- White #ffffff for cards and text on indigo; black #000000 and near-black #181818 for small text; mid greys #6e737d for secondary text, #a8a8a8 and #d3d3d3 for muted marks and hairlines, #f5f5f5 for faint fills.
- Translucent black at four percent and eight percent opacity for card borders and soft shadows; white at fifty percent opacity for secondary text on indigo.

The wordmark itself is a demonstration of the palette: chunky rounded letterforms in which each letter is split between two accent colours — teal with indigo, orange with teal, indigo with magenta, orange with magenta, teal with magenta — sitting beside a two-line orange tagline, "wow to win", in the fictional version rendered as "banking, beautifully" stacked in orange. Large soft circular shapes in indigo and purple crop in from the corners of hero and closing bands.

Typography, three families:

- Display: a rounded, tight, extra-bold grotesque used for headlines, the wordmark tagline and large quotations, with matching text and narrow cuts for sub-headlines. Approximate with a local stack of "Arial Rounded MT Bold", "Helvetica Rounded", "Segoe UI", system sans, always at weight 700 or heavier with tight letter spacing and line height near 1.05.
- Body: a neutral humanist sans in the style of a modern interface face, weights 400 to 700, used for paragraphs, navigation and buttons. Approximate with a system sans stack.
- Monospace: a plain mono face used sparingly for eyebrow labels, small tags and footer microcopy. Approximate with a local monospace stack.

Measured sizes in the served styles include 12px microcopy, 16px base text, 20px lead paragraphs and 24px sub-headlines, with display headlines scaling well beyond that through fluid sizing; exact desktop headline sizes were not recorded, so set the hero headline near 72px on desktop, section headlines near 48px, and quotations near 40px, all stepping down at the tablet and phone breakpoints. Corner radii measured: 24px on cards and panels, 40px on large feature panels and pill buttons, fully round on chips and icon buttons. Breakpoints measured: desktop at 1200px and above, tablet from 810px to 1199.98px, phone below 810px. At 390px wide the page measures about 10908px tall with no horizontal scrolling; the hero headline is not a top-level heading element in the served markup, so its phone size was not recorded.

## §2 Header

A header bar sits at the top, transparent over the off-white hero or solid off-white; its exact scroll behaviour was not recorded, so keep it static and simple, or sticky with a solid background if preferred — do not add a shrink or hide-on-scroll effect, since none was measured. Left: the multicoloured wordmark at roughly 32px tall. Centre or right: navigation links Products (with a small chevron indicating a dropdown), Case studies, About us, Careers, Contact, in 16px body sans, indigo text. Far right: a filled orange pill button, 40px radius, white text, reading "Schedule a call". The Products dropdown contains three product entries — Northledger Banking, Northledger Automate and Northledger Expenses — each with a one-line description; the dropdown opens on hover on desktop and on tap on touch devices, and its open and close timing was not recorded, so use a 150ms opacity and 4px rise fade, or an instant toggle under reduced motion. On phones the navigation collapses behind a menu button; the mobile menu panel styling was not recorded, so present the same links stacked in a full-width off-white panel with the call-to-action button at the bottom. Link colour changes animate over 300ms with the easing cubic-bezier(0.12, 0.23, 0.5, 1), measured in the served stylesheet.

## §3 Hero

The hero is a centred composition on off-white with large cropped indigo and purple circles entering from the top-left and bottom-right corners. Eyebrow or headline in the display face, indigo, reading "Delightful money management products". Beneath it a lead paragraph at 20px in secondary grey: "At heart, we are more product experts than finance people. We offer digital products that let financial service companies amaze their customers." Two actions follow: an orange pill button reading "Our products" that scrolls to the product section, and a quieter text link or outlined pill reading "Schedule a call". A small line reads "Funded by the people behind" followed by a row of three fictional investor wordmarks drawn as grey SVG text. A wide product visual anchors the hero: a labelled placeholder panel, 24px radius, showing payment cards and account tiles in indigo, purple, orange and teal, captioned in the build as "Placeholder product visual: payment cards and bank account tiles in brand colours". The hero content enters with the staggered rise-and-fade choreography detailed in the motion table: four groups (headline block, supporting block, product visual container, and a final group) start at opacity 0.001 and 50px below their resting position, then settle over 300ms each with delays of 100ms, 200ms, 250ms and 300ms. One hero element also carries a single 10000ms linear animation, captured in the rendered page; its visual property was not recorded, so implement it as a very slow, subtle drift or rotation of a decorative circle, or omit the visible effect while keeping the timing harmless — do not invent a conspicuous loop.

## §4 Product layer diagram

Section anchor for "Our products". Headline in display type: "Integrate banking into your product with Northledger OS". Supporting line: "Northledger OS brings relevant financial services and integrations to your platform through one integration layer." Below, a layered diagram built from stacked rounded panels: the top layer labelled "Your software platform", a middle layer described as "The software layer that enables our financial products to work seamlessly with your software", and three product cards beneath or beside it:

- Embedded banking — "Add banking features such as payment and savings accounts or cards."
- Open banking — "Let your customers connect any bank account and receive transactions."
- Money automation — "Automatically move money across accounts and investments, based on smart triggers."

Each card is white with a 24px radius, a hairline border at four percent black, an accent-coloured icon disc, a 20px bold title and 16px grey body text. Cards lift slightly on hover with a spring (stiffness 500, damping 60, measured in the served script); the exact lift distance was not recorded, so use a 4px rise and a soft shadow. A secondary spring configuration, stiffness 400 with damping 30, appears once in the served script and is assigned here to button press states: buttons scale to 0.98 while pressed and spring back on release.

## §5 Case study band

A full-width band, indigo or warm grey, presenting one customer story. Eyebrow: "Northledger for accounting software". Headline: "Bringing banking to Ledgerly", Ledgerly being a fictional accounting platform. Copy: "Ledgerly, trusted by thousands of accountants and businesses, now offers Ledgerly Banking — a fully integrated banking solution." A pill link reads "Read case study". Beside the text, a labelled placeholder panel shows the fictional customer's product screens. The band's exact background pairing was not recorded; indigo with white text matches the measured dark tokens and is the recommended choice.

## §6 Implementation services and comparison

Eyebrow: "Implementation services". Headline: "We do not stop at product implementation". Copy: "To create a truly successful commercial future, we help with your go-to-market strategy, sales, and marketing." Then a two-column comparison. Left column, headed "Without Northledger", lists four pain points, each with a muted cross icon: "Complex, cumbersome development process."; "Limited integration in your software leads to a hampered user experience."; "Additional financial products are complex to integrate and execute."; "Figure out your product strategy, pricing, and market entry yourself." Right column, headed "With Northledger", lists four gains with teal tick icons: "Three times faster to launch payment and money automation services."; "Sixty percent less engineering effort for a fully integrated, seamless financial experience inside your product."; "Northledger OS enables you to pick and choose additional financial products you want to offer."; "With our expertise, we help you develop a convincing go-to-market strategy." The with-column sits on a white or pale teal card with 24px radius to lift it above the without-column. A "Read more" pill link closes the section. No scroll-triggered reveal was measured for this section; content is simply present, and any entrance treatment beyond the hero is not recorded.

## §7 Quotations

Two large quotations in the display face, indigo, near 40px, each with an attribution in 16px grey. First, fictional: "Northledger helped us deliver what our users had been asking for: smarter banking, without the mental load." attributed to a fictional vice-president of product at a fictional platform company. Second: "We help you to wow your customers, and win them over. With Northledger, we wow to win." attributed to the fictional chief executive of Northledger. A wide placeholder photograph panel labelled "Placeholder photograph: a customer team celebrating a product launch" accompanies the quotations, 24px radius. Portrait photographs are not used; attributions are text only.

## §8 Partners

Heading: "Our partners". A horizontally scrolling logo carousel of fictional partner wordmarks in muted grey, drawn as inline SVG text in varied type styles, moving at a slow constant speed with pause on hover. A carousel component exists in the served code with a measured 50ms duration value whose role was not recorded; treat it as a small transition step inside the carousel rather than the full loop period, and set the visible loop to a gentle constant drift that completes a full cycle in roughly thirty seconds — that cycle length is an estimate, not a measurement, and is labelled as such. Under reduced motion the carousel stops and logos sit in a static wrapped row. Edge fading masks at both ends of the track are recommended; whether the original uses them was not recorded.

## §9 Compliance and security

Eyebrow: "Compliance and security". Headline: "Northledger ticks all compliance and security boxes". Copy: "Years of experience as a regulated payment institution make sure our products are fully secure and compliant." Four badge items in a row, each an icon disc with a label: "ISO 27001", "Open banking compatible", "Trusted partners", "Privacy compliant". These labels are generic descriptors in the replica; do not add certificate numbers or regulator names. A pill link reads "About compliance". The band may sit on warm grey #e5e1de to separate it from neighbouring sections; exact banding was not recorded.

## §10 Benefits

Headline: "Empowering users to work smarter, not harder". Three benefit rows with accent icons: "Time-saving: manual transfers are now automated"; "Clarity: finances organised in advance — no surprises"; "Delight: users feel in control and empowered". Supporting copy: "Templates like the tax fund are already among the most-used features in the new section, and more automations are on the roadmap." A "Read more" link follows. Beside the text, a labelled placeholder panel shows cards, bank accounts and automation tiles in brand colours. In the served markup this section's content repeats across breakpoint variants; in the replica build it once and restyle for each breakpoint.

## §11 Closing call to action

A large indigo panel, 40px radius, inset from the page edges, with cropped purple and orange circles in its corners. Headline in white display type: "Want to power banking services in your platform?" Supporting line in white at reduced opacity: "Northledger OS helps platforms launch smart, compliant banking experiences." An orange pill button reads "Schedule a call" and links to the fictional contact address https://northledger.example/contact as a plain anchor in the page. No form is embedded in this band.

## §12 Footer

Footer on off-white or indigo; choose indigo with white text to bookend the page, noting the exact original pairing was not recorded. Columns:

- Products: Northledger Banking, Northledger Automate, Northledger Expenses.
- Company: About us, Careers, Contact, Press kit.
- Visit us: the fictional company name "Northledger Money Automation", a fictional street address in a fictional town, written as plain text lines, and a mail line reading "Mail hello@northledger.example for details" so the address sits mid-sentence.
- Social links as two icon buttons (professional network and microblogging) drawn as simple SVG glyphs, linking to fictional placeholder addresses.

A bottom row carries a copyright line with the current year and the fictional company name, plus a legal sentence in small grey text: "Northledger is a financial technology company and not a bank. Banking services are provided by Northledger bank partners." No registration numbers, tax identifiers or real addresses appear.

## §8A Motion Table

Every row states trigger, element and property, from-to values, duration, delay or stagger in milliseconds, easing, and the evidence source. "CDP rendered" means captured from the rendered page; "JS literal" means read from the served script or its embedded animation data; "CSS measured" means read from the served stylesheet; "not recorded" means the behaviour exists but its timing could not be observed, in which case use the stated plain default.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---------|--------------------|-----------|----------------------------------|--------|--------|
| 1 | Page load | Hero group one (headline block): opacity and vertical translation | Opacity 0.001, 50px below rest → opacity 1, resting position | 300 / 100 / first of four | cubic-bezier(0.44, 0, 0.56, 1) | CDP rendered and JS literal (identical values in both) |
| 2 | Page load | Hero group two (supporting block): opacity and vertical translation | Opacity 0.001, 50px below rest → opacity 1, resting position | 300 / 200 / second of four | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP rendered and JS literal |
| 3 | Page load | Hero product visual container: opacity and vertical translation, with 1200px transform perspective | Opacity 0.001, 50px below rest → opacity 1, resting position | 300 / 250 / third of four | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP rendered and JS literal |
| 4 | Page load | Hero group four: opacity and vertical translation, with 1200px transform perspective | Opacity 0.001, 50px below rest → opacity 1, resting position | 300 / 300 / fourth of four | cubic-bezier(0.44, 0, 0.56, 1) | CDP rendered and JS literal |
| 5 | Page load | One hero element, property not recorded | Not recorded | 10000 / 0 / none, single iteration | linear | CDP rendered (one event captured; implement as a near-imperceptible decorative drift or omit the visible effect) |
| 6 | Hover on or off a text link | Link colour | Indigo → accent colour | 300 / 0 / none | cubic-bezier(0.12, 0.23, 0.5, 1) | CSS measured (the only transition declaration in the served stylesheet, present twice) |
| 7 | Hover on a product or benefit card | Card vertical translation and shadow | Resting → raised about 4px (distance not recorded) | Spring, no fixed duration; delay 0 | Spring stiffness 500, damping 60 | JS literal (spring configuration repeated across served script chunks) |
| 8 | Press and release a pill button | Button scale | 1 → 0.98 while pressed → 1 | Spring, no fixed duration; delay 0 | Spring stiffness 400, damping 30 | JS literal (second spring configuration in the served script; element assignment is an inference, labelled as such) |
| 9 | Continuous | Partner logo carousel track translation | Start → end of duplicated track, looping | Full cycle not recorded; a 50ms duration value exists inside the carousel code with unrecorded role; use roughly 30000 each cycle as a labelled estimate | linear | JS literal for the 50ms value; cycle length estimated |
| 10 | Hover or tap Products nav item | Dropdown panel opacity and translation | Hidden → visible, rising about 4px | Not recorded; use 150 / 0 / none | cubic-bezier(0.12, 0.23, 0.5, 1) | Not recorded |
| 11 | Scrolling through sections below the hero | Section content | No scroll-reveal events were captured; content is present without entrance motion | Not applicable | Not applicable | CDP rendered (thirteen events captured, all belonging to the hero entrance and its slow loop) |

Stagger summary for the hero: delays of 100ms, 200ms, 250ms and 300ms give steps of 100ms, 50ms and 50ms; total entrance completes at 600ms after load. The entrance runs once on load, not on scroll, and the initial states (opacity 0.001, 50px offset) are present in the served markup so there is no flash of unstyled content. If script fails, content must still become visible: apply initial hidden states only when script is available, or add a no-script fallback that forces final states. Reduced-motion fallback: rows one to four become instant final states, row five and row nine stop, rows seven and eight become instant, row six drops to zero duration. The original is built with a component framework plus a motion library providing tween and spring primitives; the replica needs no library — CSS transitions reproduce rows one to six and ten, and a few lines of script with the Web Animations API or requestAnimationFrame springs reproduce rows seven and eight. A free alternative to any commercial animation toolkit is the browser's own Web Animations API. Source maps are referenced by the served script chunks, but recovering original source was unnecessary because the embedded animation data and rendered capture already agree exactly.

## Responsive

Measured breakpoints: desktop at 1200px and above; tablet from 810px to 1199.98px; phone below 810px. A pointer-fine media query gates hover effects to devices with a precise pointer, and a dark colour-scheme query exists in the served styles whose exact effect was not recorded — the replica keeps one fixed light theme with indigo bands and does not implement a dark mode.

- Desktop, 1200px and above: centred content column with generous side margins; hero headline near 72px; product cards three across; comparison two columns; compliance badges four across; footer columns in a row.
- Tablet, 810px to 1199.98px: headline steps down toward 56px; product cards remain three across or wrap to two plus one; comparison stays two columns with tighter padding; footer wraps to two columns.
- Phone, below 810px: single column; navigation behind a menu button; hero headline near 40px (estimate, not recorded); product cards, comparison columns, badges and footer columns stack; call-to-action buttons full width or near it; page height near 10908px at 390px wide with no horizontal scrolling. The hero entrance delays and durations are unchanged on phones; the same four groups animate.
- Touch devices: hover lifts and link colour changes do not stick; dropdown and carousel remain operable by tap, and the carousel can be swiped or simply left static under reduced motion.

## What does not exist

Checked and absent; do not add: no video element or video file anywhere in the served code; no pricing table, plan picker or checkout; no account creation, login or dashboard; no embedded contact form on the homepage (the call to action links away); no search; no accordion, tabs or tooltip system beyond the Products dropdown; no cookie banner in the served markup; no dark-mode toggle; no live chat widget in the served markup; no counters or animated statistics; no parallax or scroll-linked transforms captured in the rendered page; no modal dialog. Sections below the hero have no measured entrance animation. Live interactive observation beyond the served code, the rendered capture and the page's own share image was not available during measurement, so dropdown timing, mobile menu styling, exact headline sizes, band background pairings, the slow hero loop's visual property and the carousel cycle length are honestly marked not recorded or estimated above rather than invented.

## Build

Build a single self-contained HTML file. Structure: header with wordmark, navigation, dropdown and call to action; main with hero, product layer diagram, case study band, implementation services with comparison, quotations, partners carousel, compliance band, benefits, and closing call to action; footer with product, company and visit columns plus the legal row. Style with embedded CSS using the palette tokens from section one as custom properties, the three local font stacks, 24px card radius and 40px panel and pill radius. Draw the multicoloured wordmark, corner circles, icon discs, badges, partner wordmarks and social glyphs as inline SVG. Photographs and product visuals are labelled placeholder panels in brand colours with descriptive captions. Script, embedded at the end of the body: apply the hero entrance exactly as table rows one to four specify, using CSS animations or the Web Animations API with the measured delays, durations and easing curves, starting from opacity 0.001 and a 50px offset; implement card hover and button press springs with a small spring integrator using stiffness 500 damping 60 and stiffness 400 damping 30 respectively, or approximate them with a 300ms cubic-bezier(0.12, 0.23, 0.5, 1) transition if script simplicity is preferred, noting the approximation; run the partner carousel as a linear translation loop that pauses on hover; toggle the Products dropdown and mobile menu. Honour prefers-reduced-motion in CSS and script, including the appear-animation check the original performs. All anchors use fictional placeholder addresses on the example domain. No external requests of any kind.

## Verify

Check the finished page against this list: only the fictional Northledger branding, customers, people and places appear; indigo #212877, orange #ff6a00, teal #00b7a1, magenta #bd33e1, sky #0099ff and off-white #f6f5f4 are exact; the wordmark letters are split between accent colours; the hero entrance runs once on load with four groups at delays 100ms, 200ms, 250ms and 300ms, each 300ms long, rising 50px from opacity 0.001, with easing cubic-bezier(0.44, 0, 0.56, 1) on groups one and four and cubic-bezier(0.12, 0.23, 0.5, 1) on groups two and three, completing by 600ms; link colour fades over 300ms with cubic-bezier(0.12, 0.23, 0.5, 1); card hover and button press use the measured spring constants or the labelled approximation; the partner carousel drifts linearly, pauses on hover and stops under reduced motion; no section below the hero animates on scroll; breakpoints at 810px and 1200px rearrange the layout as specified; at 390px wide there is no horizontal scrolling; every photograph is a labelled placeholder; the footer carries the fictional address, mid-sentence email and not-a-bank legal line with no registration numbers; keyboard focus is visible everywhere; and the page makes zero external requests.
