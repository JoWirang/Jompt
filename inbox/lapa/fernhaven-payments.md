---
title: Fernhaven Payments — Cross-Border Business Money, Moved at the Shown Rate
sourceUrl: https://onboard.xyz/
siteType: Finance
author: tole
tags: fintech, cross-border payments, fx, business accounts, lime
---

# Fernhaven Payments — Cross-Border Business Money, Moved at the Shown Rate

## Role

You are a senior front-end engineer and visual designer rebuilding a single marketing homepage for a fictional cross-border business payments company. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, copy, logos, customer names, investor names, registration numbers, or legal text. Every name, person, company, quotation, figure, and contact detail in the build is invented for this fictional brand, Fernhaven Payments, or is a generic placeholder. Where this specification gives a measured value, you use that value exactly; where it says a value was not recorded, you do not invent a precise-looking substitute and present it as measured — you choose a sensible static treatment instead.

## Goal

Build one self-contained homepage that feels like a confident, friendly, modern fintech product for businesses that pay and get paid across borders. The page opens on a pale blue-grey hero with a very large bold rounded headline, a currency converter panel, and three trust chips. It then moves through a scrolling partner-logo strip, an old-way-versus-new-way comparison, a regulation and backing section, six numbered platform features, five use-case cards, customer stories, a backers list, three article cards, an eight-question FAQ, a closing call to action, and a footer with a repeated service-label strip. The overall mood is bright and plain-spoken: warm cream sections, dark olive-green text, electric lime as the single loud accent, white cards with soft corners, pill buttons, small uppercase eyebrow labels, and generous white space. Motion is restrained and purposeful — a staggered hero entrance, gentle fade-and-rise reveals as sections scroll into view, and slow infinite logo marquees — never bouncy, never a loader, never a gate.

## Rules

- Fictionalise everything: the brand is Fernhaven Payments; all customers, backers, people, and quotations are invented. Never use a real company, bank, regulator registration, app-store, or social-network name as if it belonged to this brand. Generic words such as "licensed", "regulated", "virtual card", and currency codes (USD, GBP, EUR, NGN, KES, IDR, GHS) are fine.
- One page only: the business homepage. Do not build a separate personal-app page, a sign-up flow, a dashboard, or a working converter. The converter is a static visual panel with a stand-in amount; it must not submit anything, call an API, or display an invented live exchange rate as if it were real.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, or enter gate: the page loads straight into the hero.
- No real photography, logos, screenshots, or video files. Every image area is a labelled placeholder media box: a flat coloured rectangle with a short caption inside it describing what would sit there (for example "Placeholder: partner logo"). Never hotlink an image.
- All links are inert placeholders pointing at example destinations such as `https://fernhaven.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@fernhaven.example`.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; neutrals may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a rounded, geometric humanist sans for headlines and a clean neutral sans for body text, both from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, the hero entrance and scroll reveals are disabled and content is simply visible, and the logo marquees stop.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, sufficient contrast for body text on cream and pale backgrounds, alt-style captions on placeholder boxes, and buttons that are real links or buttons, not clickable divs.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for scroll reveals and the testimonial arrows. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Electric lime `#c6ff00` — primary buttons, highlighted chips, small accents, the active state of interactive elements. Always paired with dark olive or near-black text, never white text.
- Dark olive `#454b1b` — headline and body text on light backgrounds, dark buttons, footer strip background accents.
- Warm cream `#f3efdd` — the main section background for the middle of the page.
- Pale blue-grey `#eef2f7` — hero background and other cool, airy panels; the hero may fade gently from this tone toward the cream below it.
- White `#ffffff` — cards, the converter panel, and text on dark bars.
- Near-black `#18181b` — the black service-label strip above the footer, the closing call-to-action bar, and the darkest text where olive would be too soft.
- Signal orange-red `#ff3600` — used extremely sparingly, if at all: a tiny sticker-like accent or a single small marker. It is not a second brand colour; most of the page should never show it.

Colour behaviour: the page alternates cool and warm — pale blue-grey hero, cream middle sections with white cards, then near-black bars with white text near the end. Lime appears in small, confident doses: buttons, one highlighted word or underline, chip dots, numbered feature markers. Soft grey is achieved with olive or near-black at low opacity for dividers and secondary text rather than a separate grey hex.

Typography, by character:

- Headlines: a bold, rounded, slightly condensed geometric sans with tight letter-spacing and very tight line-height. The main hero headline is set in large uppercase-feeling bold type at roughly 64px on desktop with a line-height near 1.05. Section headings sit near 40px with a line-height near 1.02. Headlines are dark olive, left-aligned in most sections, and broken across two or three short lines for punch.
- Eyebrows: small uppercase labels, letter-spaced, often inside a small pill outline or preceded by a lime dot, sitting directly above each section heading.
- Body: a regular-weight neutral sans at a comfortable reading size (about 16–18px), line-height around 1.5, dark olive at full or slightly reduced opacity. Body copy is short, plain, and sentence-case.
- Buttons: pill-shaped, semibold, sentence-case labels. Primary buttons are lime with dark text; secondary buttons are dark olive or near-black with white text; tertiary actions are plain text links with an arrow.
- Numbers and labels inside the converter and cards use tabular figures so amounts align.

Layout rhythm: a centred content column with wide side margins on desktop, sections separated by large vertical padding, thin low-opacity dividers between some sections, and white cards with generously rounded corners (roughly 20–28px radius) and very soft shadows. Nothing is sharp-cornered except the full-bleed black strips.

## §2 Navigation

A fixed top navigation bar sits over the pale hero background, becoming a solid pale bar with a hairline divider once the page scrolls. On the left, the wordmark "Fernhaven" in bold rounded type with a small lime dot or leaf-like mark. In the centre or right, plain text links: Personal, Business, Products, Company. On the far right, a quiet "Business log in" text link and a lime pill button labelled "Get started". The Products item may show a small chevron; in this build it does not open a working dropdown — clicking it does nothing or scrolls to the platform section. Keep the bar compact, with generous horizontal padding matching the content column. On narrow screens the links collapse into a simple wrapped row or a minimal menu button that toggles a stacked list; the lime button remains visible. No announcement bar above the navigation.

## §3 Hero

The hero fills the first viewport on pale blue-grey, fading toward cream at its lower edge. At the top, a small pill-shaped eyebrow label such as "Business payments, without the waiting". Below it, the headline in huge bold rounded type across two or three lines, for example "Money that crosses borders as fast as you do" — with one word or phrase picked out in lime highlight or underline. Under the headline, a two-sentence sub-line in plain language: foreign exchange and payouts for companies sending money internationally, with quicker settlement, the rate you see being the rate you pay, and a real human to talk to.

Beside or below the text sits the converter panel: a white rounded card containing two rows. The first row is labelled "Send" with a stand-in amount of 1,000 and a currency selector showing USD with a small placeholder flag box. The second row is labelled "Receive" with a muted placeholder amount and a selector showing NGN. Between the rows, a small circular swap icon. Beneath the rows, a quiet note line such as "Rate shown at the time of transfer — no hidden mark-up." The panel is a static visual: fields are not editable inputs, there is no submit button, and no live rate is displayed. Next to the panel, a text link "Try the demo" with an arrow.

Under the hero text and panel, three trust chips in a row, each a small pill with a lime dot: "Licensed & regulated", "Real-time settlements", and "Direct support". The hero entrance is staggered (see §8A): eyebrow, headline, sub-line, actions, trust chips, and panel rise and fade in one after another. There is no loader before it and nothing blocks scrolling.

## §4 Partner logo strip

Directly under the hero, a full-width strip of partner logos on the pale or cream background. Because no real logos may be used, each logo is a placeholder media box: a muted rounded rectangle captioned "Placeholder: partner logo", in varying widths to suggest different wordmarks. The strip is arranged as several horizontal rows that drift slowly and continuously in alternating directions — most rows moving one way over a long cycle, a minority row moving the opposite way even more slowly — creating a calm, endless conveyor. Edges fade out with a gradient mask. The strip carries no heading, or only a tiny centred eyebrow such as "Trusted by teams moving money in forty countries". It pauses when the user prefers reduced motion.

## §5 How it works — old way versus Fernhaven way

On warm cream, an eyebrow such as "How it works" and a bold heading along the lines of "Our way simply works". Below, a two-column comparison inside white cards. The left column, headed "The old way", lists five frustrations with muted cross markers: bank transfers that take three to five days; fees that are never explained; funds held with no stated reason; support tickets instead of people; consumer-grade limits on business volume. The right column, headed "The Fernhaven way", lists five answers with lime tick markers: fast, smooth set-up; the rate shown is the rate charged; no surprise fees and no frozen funds; a direct line to the people handling your account; and limits built for your volume. The right column is visually warmer — a lime-tinted edge or a small "Fernhaven" pill — so the eye lands there second and stays. A lime "Get started" pill button sits below the comparison, left-aligned with the heading.

## §6 Regulation and backing

Still on cream, an eyebrow about money being kept safe, then the heading "Regulated. Backed. Trusted." set as three short beats. A paragraph explains, in generic fictional terms, that the service operates under financial rules across three continents through licensed partners and registered money-services entities, without naming real regulators, companies, or registration numbers. A second line notes backing by invented investors, for example "Backed by Northloop Ventures, Kestrel Capital, Alba Partners, and more than twenty-five other firms." A "Get started" button follows. Keep this section text-led and calm; optionally place a placeholder media box beside the text captioned "Placeholder: map of payout corridors". Trust here comes from typography and space, not badges or seals.

## §7 Platform — six numbered features

An eyebrow such as "The platform", then a heading along the lines of "One platform. Every direction your money needs to travel." Below, a grid of six white cards, each numbered 01 to 06 in small lime or olive numerals, with a short bold title and two sentences of plain copy:

1. Collect payments from anywhere — take in money by bank wire, international transfer, local currency, or stablecoin, converted at the rate shown.
2. Hold, receive, and convert — keep balances in several currencies, receive like a local, and convert when the moment suits you.
3. Company cards — issue cards instantly for subscriptions, platforms, and supplier payments, with limits you control.
4. Instant payouts — suppliers and contractors are paid the moment you send, not days later.
5. Developer access — build foreign exchange and payouts straight into your own product or workflow with a tidy API.
6. Direct support — a human account team you can reach when it counts, not a ticket queue.

Cards have soft corners, a small placeholder icon box at the top of each, and lift very slightly on hover. A "Get started" button closes the section. The grid is three columns on desktop, two on tablet widths, one on phones.

## §8 Use cases

An eyebrow such as "Built for business" and a heading along the lines of "Made for companies with real FX volume", followed by one introductory sentence covering supplier payments, global payroll, and billing clients abroad. Five use-case cards follow, each with a category title, two or three sentences, and a placeholder media box:

- Importers and traders — paying overseas suppliers and settling trade invoices in several currencies without slow processing or steep bank charges.
- E-commerce businesses — taking in customer payments across currencies and converting revenue into the currencies the business actually spends.
- Digital agencies and startups — getting paid by clients abroad and paying distributed teams or contractors anywhere, in several currencies.
- Fintech companies — running cross-border payments for their own customers through the business app or the API, without building the infrastructure.
- Liquidity providers — reaching deep, dependable liquidity across African and worldwide currency routes through one integration.

Lay the cards out as an asymmetric grid — for example two wide cards over three narrower ones — so the section does not feel like a repeated template. Hovering a card may deepen its shadow slightly; nothing else moves.

## §9 Customer stories

An eyebrow introducing customer stories and a heading along the lines of "What companies say about Fernhaven". A carousel shows one story at a time on desktop, with previous and next arrow buttons at the side. Each story is a large quotation in bold rounded type, the invented company name, a one-line description of what they do, and a placeholder avatar or logo box. Invent six short stories in this spirit: a logistics firm that put its running costs and online purchases on one company card and stopped juggling channels; a cross-border shopper that collects local-currency payments at home and spends in dollars with suppliers abroad; a small agency whose card set-up to first payment took an afternoon; a trader pleased with a fair exchange rate and no failed payments; and two brief notes hoping the service stays affordable and keeps improving. The arrows advance the carousel; the advance timing was not recorded, so use a simple, unobtrusive crossfade or slide and do not claim a measured duration. On phones the stories stack or swipe horizontally. No real company names, handles, or domains appear anywhere.

## §10 Backers

An eyebrow marking the investor list and a short heading such as "Backed by people who build financial infrastructure". Below, a tidy multi-column list of fourteen invented backer names — a mix of plausible personal names and small firm names, all fictional — set in quiet olive type with generous line spacing, ending with a muted "and more" line. No logos, no photographs, no links to real profiles. This section is deliberately plain: it is a credibility footnote, not a showcase.

## §11 Articles

A heading along the lines of "Modern banking insights", a "View all" text link at the right, and four small category filter pills (for example Guides, Updates, Compliance, Product) that are visual only. Three article cards in a row, each with a placeholder media box at the top, a category label, a bold title, and a two-line summary. Invent the three pieces: a guide for freelancers on receiving payments from clients abroad; a seasonal community post about a December event with gifts and a raffle; and an explainer on compliance checks for cross-border payments. Cards lift slightly on hover over a short transition (see §8A). Dates, if shown, are generic. No real publication or author names.

## §12 FAQ

A heading "Frequently asked questions" and eight questions in an accordion list with hairline dividers, each row showing the question in semibold type and a plus or chevron marker. The eight topics: what the business account is; who it suits; which currencies are supported; what it costs; how fast payouts settle; how to get started; how to reach the API; and whether the service is regulated. Answers are two to four plain sentences each, written for the fictional brand. Indicative fictional figures may be used in the spirit of the category — for example a small percentage fee on dollar payments plus the payment-method fee, a lower percentage on stablecoin withdrawals, a flat one-unit fee on pounds and euros, other currencies free, and payout times from minutes on local rails to up to two business days on international wires — presented as this fictional company's own pricing, not as any real company's. The expand timing was not recorded; use a simple height or fade treatment without claiming a measured value. Only one answer needs to open at a time, and the accordion must work with a keyboard.

## §13 Closing call to action and footer

A full-bleed near-black or dark-olive closing band with a large white bold heading along the lines of "Your business moves fast. Your money should keep up." A supporting line invites the reader to open an account in minutes or talk to the team first, with no pressure either way. A lime "Get started" pill button and a quiet secondary link sit beneath. Contact, if shown, is `hello@fernhaven.example`.

Above or below the closing band, a black strip carries a repeated row of service labels in white uppercase type, separated by dots or lime markers: Global business accounts, API & developer tools, Cross-border payments, Payroll & bulk payments, Virtual cards, Licensed & regulated — repeated to fill the width. The footer itself sits on cream or near-black with columns of placeholder links (Products, Company, Resources, Legal), a short fictional legal paragraph stating that Fernhaven is a technology platform rather than a bank and that financial services are provided through licensed partners, a copyright line for the fictional brand, and Terms and Privacy placeholder links. Social links, if present, are generic labelled placeholder boxes, not real network logos or handles.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Hero entrance — fade in while rising | Page load | Six hero elements in sequence: eyebrow pill, headline, sub-line block, action row, trust-chip row, converter panel block | 1400ms each | Staggered 0ms, 100ms, 200ms, 300ms, 400ms, 500ms in that order | cubic-bezier(0.16, 0.84, 0.44, 1), fill both | Elements start transparent and translated down (about 100px at the keyframe start) and settle into place. No loader precedes it. Disabled under reduced motion, where content is simply visible. |
| 2 | Scroll reveal — fade in while rising | Scrolling into view | Section headings, cards, FAQ rows, footer blocks and similar content blocks throughout the page | 1000ms opacity and 1000ms transform | 0ms for most; some grouped blocks use 150ms, 300ms, 450ms, 600ms, or 1000ms stagger delays | cubic-bezier(0.16, 0.84, 0.44, 1) | Hidden state is transparent and translated down about 50px; revealed state is fully opaque with no transform. Reveal once; do not re-hide on scroll up. Disabled under reduced motion. |
| 3 | Partner logo marquee — continuous horizontal drift | Continuous, from load | Several logo rows moving in the main direction | 50000ms per cycle, infinite | 0ms | linear | Rows translate from 0 to -100% of their duplicated track width and loop seamlessly. |
| 4 | Partner logo marquee — reverse drift | Continuous, from load | A minority of logo rows moving opposite to row 3 | 80000ms per cycle, infinite | 0ms | linear | Rows translate from -100% back to 0, slower than the main rows, so the strip feels layered rather than uniform. |
| 5 | Customer-story card fade | Carousel change | Story cards in the testimonial carousel | 400ms opacity | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | Applies to the card crossfade when the story changes. |
| 6 | Carousel arrow fade | Hover | Previous / next arrow buttons | 300ms opacity | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | Arrows sit slightly muted and reach full opacity on hover or focus. |
| 7 | Navigation link fade | Hover | Top navigation and dropdown-style links | 200ms opacity | 0ms | ease | Subtle only; no underline sweep, no colour jump. |
| 8 | Button transition | Hover / focus | Pill buttons throughout the page | 300ms, all properties | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | Covers background, colour, outline, and a very slight transform if used. Keep it calm; no bounce. |
| 9 | Footer link transition | Hover / focus | Footer text links | 300ms, all properties | 0ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | The one slightly springy easing on the page; keep the visible change small (colour or opacity). |
| 10 | FAQ link fade | Hover | Links inside FAQ answers | 150ms opacity | 0ms | ease | The fastest transition on the page. |
| 11 | Article card hover | Hover | The three article cards | 300ms, all properties | 0ms | cubic-bezier(0.39, 0.575, 0.565, 1) | A gentle lift and shadow deepening. |
| 12 | Personal / Business tab switching | Click | Navigation audience tabs | Not recorded | Not recorded | Not recorded | In this build the tabs are static labels; do not invent a switching animation or duration. |
| 13 | Carousel advance mechanics | Click on arrow | Testimonial carousel track | Not recorded | Not recorded | Not recorded | Only the card fade in row 5 is measured. Use a plain crossfade or simple slide without claiming a measured timing. |
| 14 | Converter interaction | Typing / selecting | Converter panel | Not recorded | Not recorded | Not recorded | The panel is static in this build; no working inputs, no animated rate changes. |
| 15 | FAQ expand / collapse | Click on question | FAQ accordion rows | Not recorded | Not recorded | Not recorded | Use a simple, accessible expand treatment; do not present any duration as measured. |
| 16 | Products menu opening | Hover / click | Navigation Products item | Not recorded | Not recorded | Not recorded | No dropdown behaviour is built; the item is a static label or in-page anchor. |

General motion character: everything eases out softly and settles; nothing overshoots except the barely perceptible footer-link easing. Reveals are slow by web standards — a full second — which gives the page its calm, premium feel; do not shorten them. The marquees are slower still and should be almost unnoticeable at a glance. There is no parallax, no scroll-jacking, no pinned sequence, no cursor follower, and no animated background.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844. Design fluidly between and beyond them, but do not claim other sizes were checked.

- At 1440×900: wide content column, hero headline near 64px, section headings near 40px, converter panel beside or below the hero text with room to breathe, comparison in two columns, platform grid in three columns, use-case grid asymmetric, articles in three columns, footer in several columns.
- At 390×844: everything stacks into a single column. The headline scales down proportionally while keeping its tight line-height and multi-line break. The converter panel goes full width under the hero text. Trust chips wrap. The comparison columns stack with the old way first. Platform and use-case cards stack one per row. Customer stories show one at a time. Article cards stack. The footer columns stack, and the black service-label strip wraps or truncates gracefully without horizontal scrolling.
- Between those sizes, use fluid type scaling and grid breakpoints in the spirit of common practice — roughly, multi-column grids collapse below about 991px and the layout becomes fully single-column below about 767px — but treat those intermediate behaviours as sensible engineering, not as verified observations.
- Touch targets on the phone layout are at least 44px tall. The fixed navigation must not cover section headings when anchor links are used; add scroll margin. No horizontal scrollbar at either verified size; the marquees are clipped by their containers.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No announcement bar, funding banner, or promotional ribbon above the navigation.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No working currency converter, live exchange rate, sign-up form, log-in form, or application flow.
- No personal-app page, app-store badges, phone screenshots, or rating stars.
- No real logos, photographs, avatars, flags as image files, or video elements; placeholder media boxes only.
- No working Products dropdown menu, mega-menu, or hover panel.
- No chat widget, support bubble, newsletter pop-up, exit-intent modal, or timed overlay of any kind.
- No parallax, scroll-jacking, pinned scroll sequences, cursor effects, or animated gradient backgrounds.
- No real company, customer, investor, regulator, or social-network names; no real registration numbers, addresses, or legal text.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header with the navigation, a main element containing the hero, logo strip, comparison, regulation, platform, use cases, customer stories, backers, articles, FAQ, and closing call to action as sections with labelled headings, and a footer with the service-label strip and link columns. Style with embedded CSS using custom properties for the seven measured hex values from §1 and for the two easing curves that recur. Implement the hero entrance with CSS keyframes (fade plus rise, 1400ms, staggered delays from the Motion Table, fill both) and disable it under `prefers-reduced-motion`. Implement scroll reveals with an IntersectionObserver that adds a revealed class once per element, using the 1000ms opacity and transform transition and the stagger delays for grouped blocks; elements must be visible if JavaScript fails, so apply the hidden state from script rather than from CSS alone. Implement the logo marquees with duplicated tracks translating linearly over 50000ms and 80000ms in opposite directions, clipped by overflow hidden with edge fade masks, paused under reduced motion. The testimonial arrows and FAQ accordion use small vanilla JavaScript with proper button semantics and `aria-expanded` where appropriate; the story card crossfade uses the measured 400ms opacity timing. All placeholder media boxes are divs with a flat fill from the palette at low opacity, a dashed or hairline border, and a centred caption. All links point to `#` anchors or `https://fernhaven.example/` paths; the only email shown is `hello@fernhaven.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the hero with no loader, banner, or gate, and the six hero elements rise and fade in sequence over 1400ms with 100ms stagger steps.
- Scrolling reveals each section block once, over 1000ms, from transparent and offset below; scrolling back up does not re-hide anything.
- Logo rows drift continuously in both directions at the two measured cycle lengths, loop without a visible jump, and stop under reduced motion.
- With `prefers-reduced-motion` set, all content is simply visible and nothing moves.
- Only the seven measured hex values from §1 appear as brand colours; lime is always paired with dark text.
- Headline type is bold, rounded, tight, and near 64px on desktop; section headings near 40px; eyebrows are small, uppercase, and letter-spaced.
- The converter panel is static, shows a stand-in amount, and displays no live-looking exchange rate.
- Every image area is a captioned placeholder box; there are no external image, font, script, or stylesheet requests.
- No real brand, customer, investor, regulator, or social names appear anywhere; the fictional brand is Fernhaven Payments throughout, and contacts use `.example`.
- At 1440×900 the multi-column grids hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px.
- Keyboard users can reach every link, button, carousel arrow, and FAQ row, with a visible focus state, and the FAQ announces its expanded state.
- There is no cookie banner, announcement bar, chat widget, pop-up, or dropdown menu anywhere in the build.
