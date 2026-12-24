---
title: Vermilion Ledger — Settlement Network for Business
sourceUrl: https://www.avax.network
siteType: Landing Page
author: tole
tags: blockchain, fintech, landing page, dark, marquee
---

# Vermilion Ledger — Settlement Network for Business

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page marketing site for a fictional high-performance settlement network. Work from this specification alone. Every name, person, organisation, statistic, headline, and paragraph in the finished page is fictional copy supplied below or invented in the same register; never substitute a real company, product, token, exchange, regulator, event, or publication. The result should feel like a confident infrastructure company speaking to banks, large enterprises, and consumer platforms at once: restrained, editorial, mostly black and white, with one disciplined red accent and generous whitespace interrupted by full-bleed imagery and oversized type.

## Goal

Build one long scrolling homepage that persuades a business decision-maker that this network is production-ready. The page must, in order: present a mega-menu header; state a short hero promise with two calls to action; prove adoption with a scrolling row of fictional client wordmarks; surface one featured announcement; explain four numbered capabilities in an interactive sequence; argue real-world impact and route three audiences onward; offer a downloadable guide in exchange for an email address; show story and video cards in sliders; offer resource downloads; point builders to a hub; list recent articles in a slider; collect a structured contact enquiry; and close with a dense footer topped by a fast wordmark marquee. Success is a page that reads as one system — same type, same hairlines, same red — from header to footer, at desktop and phone widths.

## Rules

- Fictionalise everything: brand, people, clients, articles, events, and metrics are invented. Contact details use `.example` addresses only, for example `hello@vermilionledger.example`, and placeholder links point to `#` or a `.example` address.
- Media are labelled placeholder boxes, never hotlinked photographs or logos. Each placeholder states what belongs there, its aspect ratio, and its crop, for example `[Placeholder image: abstract red network mesh over a dark city grid, 2400 × 890, wide crop]`. Client wordmarks are plain fictional text set in the page typeface, not drawn logos.
- Never build a cookie, consent, privacy-preference, or tracking banner, modal, or toggle of any kind, even as decoration.
- Use only the seven measured colours in §1. Do not introduce additional hex values, gradients in new hues, or tinted shadows; neutral greys come from the listed greys and from opacity of black or white.
- Type is described by character, not by proprietary name: a geometric-humanist sans for everything, with a mono only for tiny labels, dates, and numbers if needed.
- Motion follows §8A exactly. Where §8A says "not recorded", use a plain instant state change or a generic fade you do not present as measured; never invent a millisecond value and attribute it to the reference.
- Interactive controls must work with keyboard and touch: menus open and close, numbered capability selectors switch panels, sliders move by buttons and by swipe or drag, accordions expand, and forms validate locally and show a success state without sending anything anywhere.
- Keep the page self-contained: no external fonts, images, scripts, analytics, chat widgets, or embedded third-party players. Video cards show a labelled placeholder with a play affordance; pressing play swaps in a labelled "video placeholder" panel rather than loading a real player.
- Accessibility: visible focus rings in the red accent, sufficient contrast for body text, alt text or aria-labels on every placeholder and icon button, and `prefers-reduced-motion` disables marquees, parallax, and reveal movement.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- `#0A0A0A` — near-black page ground for dark sections and the footer; also the browser theme colour.
- `#000` — pure black for display type on light sections and for the darkest overlays.
- `#FFF` — white for light section grounds and type on dark.
- `#E6212F` — the single brand red: primary buttons, active numbers, focus rings, small rules, chart and diagram accents, and the footer marquee wordmark. Use it sparingly; a screen should be mostly black, white, and grey with red as punctuation.
- `#454F53` — slate grey for secondary body text on light grounds and muted labels on dark.
- `#F5F7F7` — off-white panel fill for cards and form fields on white.
- `#C2CCCE` — pale blue-grey for hairline dividers, card borders, disabled states, and placeholder-box fills.

Layout character: a wide container with slim side gutters on desktop, hairline rules separating almost every block, square or barely-rounded corners (small radius on buttons and cards only), flat surfaces with no drop shadows except a soft lift under the open mega-menu and sticky header. Sections alternate white, off-white, and near-black so the scroll rhythm is light, light, dark, light, dark footer. Imagery placeholders are wide and cinematic; diagrams are line-based in red, black, and pale grey on white or black.

Typography character: one sans family throughout, tight letter-spacing on display sizes, normal spacing on body, uppercase micro-labels with wide tracking for eyebrows, dates, and footer headings. Display headlines are very large, medium weight rather than extra-bold, with tight line-height around 1.0–1.15 and occasional italic or lighter second line for contrast. Body copy is 16–18px with line-height near 1.5. Numbers for the capability sequence are large tabular figures. Buttons are medium-weight sentence case, never all-caps. Dates use a numeric dotted format such as `12.17.2026`, reading times read `6 Minute Read`, and bylines read `By Vermilion Ledger`.

## §2 Header and mega-menu

A sticky header, white at rest with a hairline bottom border, height roughly 72–80px on desktop. Left: a compact geometric mark — an abstract upward chevron or peak formed from two strokes — beside the wordmark "Vermilion Ledger" in medium sans. Centre or right: four top-level menu buttons labelled "Industries", "Build", "Ecosystem", and "About". Far right: two buttons, a quiet outline "Get in touch" and a solid red "Start Building". On scroll the header stays pinned and gains a subtle shadow; it never hides.

Each top-level button opens a full-width mega-menu panel under the header on hover and on click or keyboard focus. The panel is white, divided into columns: a left column of grouped links with small uppercase group headings, and a right column holding one featured card. Concretely:

- "Industries": group heading "Industries" with links Institutions, Enterprises, Consumer Apps; group heading "Use Cases" with links Ticketing, Private Credit, Payments, Real World Assets, Governments, Fan Engagement, Settlement, Capital Markets. Featured card: eyebrow "Featured News", category "Institutions", date and reading time, a headline about post-quantum signing for shared treasuries, a one-line summary, and a "Read More" link, over a labelled placeholder image.
- "Build": links Developer Hub, Post-Quantum, Validators, Resource Hub, Documentation, Tools, Integrations, Builder Console, Grants, Academy, Network Status, Network Stats, Burned Fees, Block Explorer. Same featured-card pattern with its own fictional headline.
- "Ecosystem": links Ecosystem Hub, Events, Originals, The Ledger Report Newsletter, Community Teams, Merch Store, Annual Summit. Featured card becomes "Featured Event": a two-day conference with fictional dates, city, and a "Learn More" link.
- "About": links Foundation, Economics Research, Blog, Contact Us, Press, Sustainability, plus the featured news card again.

Only one panel is open at a time; moving between top-level buttons swaps panels, pressing Escape or clicking outside closes, and the active button shows a red underline or chevron rotation. On phone widths the four buttons and calls to action collapse behind a hamburger toggle labelled for assistive technology as "toggle mobile menu"; opening it reveals a full-height white sheet with the four groups as accordions, each expanding to its link list, and the two calls to action pinned at the bottom. No search field exists in the header.

## §3 Hero

A white hero with very large display type: "Technology Built for Business" set across two or three lines, left-aligned, black, with generous space above. Beneath it a two-to-three-line paragraph in slate grey: "From global payments to tokenised assets to consumer experiences, Vermilion Ledger carries the workloads real business depends on. Live today, built for whatever comes next." Two buttons follow: solid red "Start Building" and outline "Get in touch", reversing the header order so the primary action leads. To the right or below the copy, a wide labelled placeholder visual: an abstract red-and-black network diagram — nodes, connecting hairlines, a rising route — on white, with a small caption chip. The hero contains no statistics strip, no email field, and no video autoplay; its confidence comes from scale and whitespace. On load, headline lines reveal with a staggered rise-and-fade as specified in §8A; the buttons and visual follow in the same sequence.

Directly under the hero, a trust band: small uppercase label "Global Businesses Trust Vermilion Ledger", then an infinite horizontal marquee of fictional client wordmarks in muted grey text — for example Northgate Exchange, Halcyon Bank, Fairweather Capital, Portside Payments, Alder & Co., Meridian Tickets, Cobalt Credit, Fernway Markets, Atlas Fan Club, and Juniper Assurance — each separated by generous space, the row duplicated so the loop is seamless, edges fading to the background. The marquee pauses on hover and is static under reduced-motion. Wordmarks are text only, in varied weights to suggest different logos without drawing any.

## §4 Featured announcement

A single wide featured card, light ground, split between a labelled placeholder image (abstract shield-and-key line diagram in red on off-white) and text: eyebrow "Institutions", date line `12.17.2026 / By Vermilion Ledger / 6 Minute Read`, headline "Introducing Aegis: Quantum-Resistant Signing for Shared Treasuries", summary "Aegis is a native post-quantum signing layer for existing multi-signature vaults, so teams can upgrade security without moving funds or rewriting policy.", and a "Read More" text link with an arrow. The whole card is one link target with a hover state that shifts the arrow and deepens the image placeholder tint. This card echoes the mega-menu featured card but larger; keep copy identical in spirit, not necessarily word for word.

## §5 Numbered capabilities 01–04

The centrepiece explainer. A row or column of four large numbered selectors — `01`, `02`, `03`, `04` — each paired with a title, acting as tabs. Selecting one shows its panel: a headline, a short paragraph, a "Learn More" link, and a very wide labelled placeholder image (2400 × 890 proportion) beneath or beside the text. Only one panel is visible at a time; the active number is red, inactive numbers are pale grey; a thin progress rule under the selectors fills toward the active item. Panels cross-fade and slide slightly on change per §8A, and the sequence does not auto-advance on a timer that fights the reader — if it advances automatically at all, it pauses on hover, focus, and after any manual selection. The four fictional panels:

- `01` — "Predictable Performance at Scale". Copy: "Your money moves when you decide, not two business days from now. Instant finality shrinks counterparty exposure from days to moments, so trades, payments, and collateral movements settle in seconds." Placeholder: a red route line crossing a dark world-grid with node markers.
- `02` — "Infrastructure You Control. Standards You Know". Copy: "The control institutions have always needed, without compromise. Familiar tooling means the wallets, auditors, and contract libraries your teams already trust work natively here." Placeholder: layered control-panel line diagram with toggles and audit ticks.
- `03` — "Your Chain, Your Design, Your Economy". Copy: "Launch a dedicated network with your own fee token, your own validator set, and your own parameters, without giving up performance. Full control over economics, governance, and compliance." Placeholder: four modular blocks assembling into one chain diagram.
- `04` — "Private, Compliant, Connected". Copy: "The control of a private network with the liquidity of a public one. Identity, screening, and reporting tools are built into the infrastructure from day one, vetted with institutions and regulators." Placeholder: a gated bridge between a private vault and a public plaza, line style.

On phone widths the selectors become a horizontal scrollable row of numbers above the panel, titles move into the panel, and the wide image keeps its ratio full-bleed.

## §6 Impact manifesto and audience routing

A near-black section. Eyebrow "Built for Real World Impact". Headline "The World's Most Powerful Technology, Put to Use" in white display type. A manifesto paragraph in light grey: "For years, distributed ledgers were defined by what they could become. Today they are defined by what they are already doing — moving value around the world, powering financial markets, and connecting businesses to customers in entirely new ways. The future will not be built by companies talking about this technology. It will be built by companies using it. That is why the world's most serious businesses are putting it to work on Vermilion Ledger." Below, three audience cards in a row — "Institutions", "Enterprises", "Consumer Applications" — each a bordered dark panel with a short line of copy, a labelled placeholder thumbnail, and a "Learn More" link; hover lifts the border to red and nudges the arrow. A wide cinematic placeholder image (dark skyline with red network overlay, labelled as such) anchors the section, either above the cards or as a full-bleed band between manifesto and cards. Text stays left-aligned; nothing is centred except possibly the eyebrow.

## §7 Guide download capture

A light section split in two. Left: headline "Vermilion Ledger Is the Business Chain for Real-World Finance" and a short paragraph offering a fictional guide, "The Settlement Playbook: what finance leaders need to know before moving real workloads on-chain", with three small bullet points. Right: a compact form card on off-white with one email field labelled "Email*", a checkbox with the sentence "I have read and agree to the Privacy policy. I'd like to receive marketing communications from the Vermilion Ledger Foundation and understand I can unsubscribe at any time.", and a solid red submit button reading "Submit Download" with a loading state label "Loading" while a fake local submission resolves, then a success message replacing the form: "Thanks — your guide is on its way to your inbox." Validate the email shape and require the checkbox; show inline errors in red without clearing the field. Nothing is transmitted. The privacy-policy words are a placeholder link; the checkbox is an ordinary marketing opt-in, not a consent banner, and no other consent UI exists anywhere on the page.

## §8 Stories, video cards, and resources

A white section headed "Real stories. Real impact." with a supporting line and a "Learn More" link. A slider of wide story cards follows: each card has a labelled video-placeholder panel with a circular play button and "Play media" aria-label, a category eyebrow, a headline, a two-line summary, a named fictional speaker, and a "Watch Now" link. Example fictional cards: "The Invisible Layer of Global Financial Infrastructure" with a stock-exchange technology chief discussing tokenised equities; "The Economics of Vermilion Ledger" with a foundation economist explaining fee burning and network incentives; "Why Vermilion Ledger, Why Now" recorded at the fictional annual summit; and "Why Your Business Needs a Ledger" with a fictional chief commercial officer. Previous and next round arrow buttons sit at the slider's top-right, labelled "Swipe to previous slide" and "Swipe to next slide"; the track also responds to drag and swipe, snaps per card, and shows a thin progress bar. Pressing play replaces the placeholder with a labelled dark panel reading "Video placeholder — playback disabled in this replica" and a close control.

Below, a resource slider of narrower cards, each with a document-placeholder thumbnail, eyebrow, headline, summary, and a "PDF Download" button that triggers a harmless local state change ("Preparing…", then "Saved to your reading list") rather than a real download. Fictional examples: "The Future of Fan Engagement" on new revenue for sports clubs; "Northgate, Bringing Wall Street On-Chain" on a regulated tokenised-securities venue; and "Settlement at the Speed of Trading" on a clearing firm modernising post-trade. End the section with a builder call-to-action band: headline "Everything you need to know about building on Vermilion Ledger", one sentence of copy, and a red "Visit the Builder Hub" button.

## §9 News slider

A light section headed "Vermilion Ledger news & articles" with an "All news & articles" link at top-right. A slider of article cards, each with labelled placeholder image, category eyebrow, date/byline/reading-time line, headline, two-line summary, and "Read More". Three fictional articles minimum: the Aegis post-quantum announcement dated `12.17.2026`; "From Court Orders to Cross-Border Payments, a Gulf State Is Building on Vermilion Ledger" dated `12.11.2026`; and "Bringing Settlement Up to the Speed of Trading" dated `12.10.2026`, about a fictional clearing house. Same slider mechanics and arrow labels as §8. Cards are equal height; summaries clamp to two lines.

## §10 Contact form

A white or off-white section headed "Get In Touch" with subheading "What can we help you build on Vermilion Ledger?" A two-column form: First Name*, Last Name, Email*, a multi-select or checkbox group labelled "What use cases are you looking to explore on Vermilion Ledger?*" with options Payments, Capital Markets, Settlement, Real World Assets, Private Credit, Fan Engagement, Ticketing, and Governments, then a Message* textarea, the same marketing checkbox sentence as §7, and a red "Submit" button with "Loading" and then "Done" states. On success, replace the form with a confirmation panel: "Thanks for getting in touch — the Vermilion Ledger team will reply within two business days." plus the fictional contact address `hello@vermilionledger.example`. Required-field errors appear inline; the use-case group requires at least one selection. The form never sends data anywhere. Beside the form, a short column with office-style fictional details: "Vermilion Ledger Foundation, 14 Ledger Square, Portside" and response-time copy.

## §11 Footer

A near-black footer. Top: a fast infinite marquee of the wordmark "Vermilion Ledger" repeated in large white or red type, duplicated for a seamless loop, considerably quicker than the client marquee. Below, five link columns with uppercase headings — Industries, Build, Ecosystem, About, Legal — reusing the header link lists, plus Legal links Important Notice, Privacy Policy, Wallet Terms of Use, Terms of Use, Trademark Usage Policy, Forum Notice and Disclaimer. A "Socials" row lists GitHub, Discord, X, LinkedIn, and YouTube as text links with small generic icons. Bottom bar: the geometric mark, a fictional copyright line, "Created by Studio Northlight" as a fictional credit, and placeholder links only. Footer text is light grey on near-black, hover states turn white with a red underline. On phone widths columns stack two-across, then one, with headings kept visible rather than hidden behind accordions.

## §8A Motion Table

Only measured values appear as numbers. Evidence order: rendered capture first, then measured stylesheet values, then script literals; anything else is "not recorded". Durations below are stylesheet-measured unless stated otherwise.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / scroll into view | Headline lines and split-line text | Staggered translate rise, line by line, later lines carrying longer cumulative durations | 1000–2600 ms on desktop, up to 4600 ms on mobile for the longest stagger | cubic-bezier(.2,.6,.35,1) |
| Page load | Hero buttons and visual | Fade and slight rise after the headline | 500 ms | cubic-bezier(.2,.6,.35,1) |
| Scroll into view | Section content blocks | Translate rise (the dominant rendered transition) | 500 ms | cubic-bezier(.2,.6,.35,1) |
| Scroll into view | Wide capability images | Scale from slightly enlarged to rest with fade | 1000 ms | cubic-bezier(.2,.6,.35,1) |
| Hover | Buttons and text links | Colour, background, and arrow shift | 200 ms | cubic-bezier(.2,.6,.35,1) |
| Hover | Cards and menu items | Colour, opacity, and visibility change | 200 ms | cubic-bezier(.2,.6,.35,1) opening, cubic-bezier(.5,0,.6,.2) closing |
| Click / focus | Mega-menu panel | Fade and drop from header, with scale-in panel treatment | 1000 ms | cubic-bezier(.2,.6,.35,1) |
| Click | Mobile menu sheet | Slide in from top edge to rest | 1000 ms | cubic-bezier(.2,.6,.35,1) |
| Click | Capability selector 01–04 | Panel cross-fade, progress rule fill, number colour change | 500 ms | cubic-bezier(.6,0,.35,1) |
| Click / swipe / drag | Story, resource, and news sliders | Track translation to next card, snap at rest | not recorded | not recorded |
| Continuous | Client wordmark marquee | Linear infinite horizontal loop, duplicated track, translate to -100% | 56000 ms per loop | linear |
| Continuous | Footer wordmark marquee | Linear infinite horizontal loop, duplicated track | 5000 ms per loop | linear |
| Continuous | Diagram pulse accents | Opacity pulse on node markers | 4000 ms, infinite | cubic-bezier(.8,0,.2,1) |
| Continuous | Diagram stroke drawing | Stroke-dash travel around route lines | 30000 ms, infinite | linear |
| Submit | Guide and contact forms | Button loading state, then success panel fade | not recorded | not recorded |
| Hover | Client marquee | Pause on hover | not recorded | not recorded |

Notes: transition delays measured in the stylesheet include 100 ms, 200 ms, 250 ms, 300 ms, 400 ms, 500 ms, 600 ms, and 1000 ms steps, used for staggered reveals; apply them as stagger increments, not as standalone effects. A generic 150 ms and 200 ms colour transition and a 1500 ms slow fade also exist in the stylesheet for minor state changes. No parallax rate, scroll-jacking, cursor follower, or page-transition timing was measured; do not claim one. Slider speed is driven by script at runtime and was not recorded as a fixed value, so choose a comfortable snap and label it unmeasured in code comments if needed.

## Responsive

Breakpoints follow the measured stylesheet structure: a primary switch at 1025 px (desktop layout at and above, stacked layout below), with secondary adjustments near 640 px, 768 px, 1366 px, 1440 px, 1920 px, and 2560 px for container width and display type scale, and hover-only effects gated behind hover-capable pointers. At 1440 × 900 the header shows all four menu buttons and both calls to action, the hero type spans most of the container, capabilities show selectors beside or above a full-width wide image, audience cards sit three-across, and sliders show a partial next card as a swipe hint. At 390 × 844 the header collapses to mark, one call to action, and hamburger; hero type wraps to three or four lines; buttons stack full-width; the client marquee keeps moving with smaller wordmarks; capability selectors become a horizontal number row; audience and article cards stack or show one card plus a peek; forms become single-column with full-width fields; footer columns stack. Honest limits: this specification is grounded in desktop-first stylesheet evidence and the two viewport sizes named above; intermediate tablet widths, landscape phones, and ultra-wide behaviour beyond container caps are inferred from the breakpoint structure, not separately verified, and exact pixel positions of diagram artwork inside placeholders are left to the builder.

## What does not exist

- No cookie, consent, privacy-preference, or tracking banner, modal, wall, or toggle.
- No real brand, token, price, market data, live network statistics, block explorer data, or wallet connection.
- No search field, account sign-in, shopping cart, pricing table, or checkout.
- No autoplay video with sound, embedded third-party player, chat widget, or newsletter pop-up.
- No dark-mode toggle; dark sections are designed dark, light sections designed light.
- No blog article pages, documentation pages, or any route beyond this single homepage; every link is a placeholder.
- No drawn client logos, photographs, maps, or icon font; placeholders and generic inline icons only.
- No cursor follower, preloader screen, scroll-jacking, or horizontal page scroll.

## Build

Build a single self-contained page with semantic landmarks: header with nav, main with one section per numbered part above, and footer. Use CSS custom properties for the seven colours and the measured easings. Implement the mega-menu with buttons controlling panels (`aria-expanded`, Escape to close, focus returns to the button), the capability sequence as a tablist with arrow-key support, sliders as scroll-snap tracks with button controls and progress indication, marquees as duplicated tracks translating to -100% on a linear infinite loop with pause on hover and under reduced-motion, and reveal-on-scroll with an intersection observer that adds a visible class once. Forms validate locally, manage loading and success states in place, and never perform a network request. Placeholders are styled boxes with dashed or solid pale borders, a centred label naming the intended artwork and ratio, and `role="img"` with an aria-label. Keep JavaScript small and dependency-free; the page must remain readable with JavaScript disabled, with menus expanded as plain link lists and all capability panels stacked in order.

## Verify

Check, in order: the header opens each mega-menu by hover, click, and keyboard, and Escape closes it; the mobile sheet accordions expand and the calls to action remain reachable; hero copy, buttons, and trust marquee render with the marquee looping seamlessly and pausing on hover; each capability number switches its panel and progress rule, with arrow keys moving between tabs; story, resource, and news sliders move by buttons, drag, and swipe, and play buttons swap in the labelled video placeholder; both forms reject empty required fields, reject a malformed email, require the checkbox and at least one use case where applicable, and show loading then success without any network call; no consent or cookie UI appears at any point; only the seven §1 colours appear in computed styles; no real brand, person, client, or event name appears anywhere in visible copy; every image is a labelled placeholder and every link is `#` or a `.example` address; at 1440 × 900 and 390 × 844 nothing overlaps, no horizontal scrollbar appears, and focus rings are visible throughout; with reduced-motion enabled, marquees and reveals are static and all content is immediately visible.
