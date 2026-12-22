---
title: Pitchline Archive
sourceUrl: https://hookbook.so
siteType: SaaS
author: tole
tags: saas, waitlist, library, monochrome, landing-page
---

# Pitchline Archive

## Role

You are a front-end builder recreating a single-page, pre-launch marketing site for a fictional business-to-business advertising library. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the accordion, the step selector, and the mobile menu. Do not use a framework, do not load external fonts or images, and do not reproduce any real brand, company, product, person, platform, or campaign. Every name, quotation, count, and example in this specification is invented for the replica and should be used as written.

## Goal

The page sells one idea: a searchable library of business advertisements, indexed by the opening line of each advertisement, so a marketer who half-remembers a line can find the advertisement it came from, filter it by why the opening works, save it into a shareable collection, and turn that collection into a creative brief. The product has not launched yet, so every call to action leads to a waitlist. The page must feel quiet, confident, and editorial: near-white surfaces, near-black ink, generous whitespace, pill-shaped buttons, softly rounded cards, and two slow horizontal tickers of advertisement tiles that supply almost all of the colour and movement. A visitor should understand the offer from the hero alone, then be walked through freshness, method, browsing categories, collections, pricing tiers, questions, and a final waitlist form.

## Rules

- Fictional content only. Use the invented brand, company names, opening lines, counts, and prices-free tier descriptions given here. Never substitute real companies or real campaign copy.
- No cookie or consent banner of any kind, and no modal, pop-up, chat widget, or newsletter overlay.
- No external assets. Advertisement tiles, logos, and avatars are labelled placeholder boxes with a short caption inside, never hotlinked images and never empty grey rectangles without a label.
- Links that would leave the page point to `https://pitchline-archive.example/` paths or to in-page anchors. The only email address shown is `hello@pitchline-archive.example`.
- Colour discipline: use only the seven measured colours listed in §1. Colour beyond that palette may appear only inside the labelled placeholder tiles, described in words as muted brand-tile tints, never as additional interface colours.
- Type discipline: describe and implement type by character only — a neutral grotesque sans for interface text and a slightly more geometric grotesque sans for display headings. Do not name or load any proprietary typeface.
- Motion discipline: implement only the motion rows in §8A, at the durations and easings given there. Anything marked "not recorded" must not be animated with an invented timing; leave it static or use an instant state change.
- Respect reduced-motion preferences: every ticker, pulse, ping, and fade must stop or become instant when the visitor prefers reduced motion.
- Keep the page usable without JavaScript: all copy, tiers, and questions remain readable, with the first step and first answer expanded by default.

# Replica Specification

## §1 Palette and type

Measured interface palette, seven colours and no others:

| Role | Colour | Use |
| --- | --- | --- |
| Ink | `#0b0b0c` | Headings, body text, filled buttons, the dark closing panel |
| Ink secondary | `#52525b` | Supporting paragraphs, captions, inactive labels |
| Ink tertiary | `#a1a1aa` | Meta text, timestamps, disabled and placeholder text |
| Surface | `#ffffff` | Page background, cards on tinted bands, text on ink |
| Surface tint | `#f4f4f5` | Alternating bands, inactive step cards, tile wells |
| Surface deeper | `#e9e9eb` | Hover state on tinted controls, pressed wells |
| Line | `#e4e4e7` | Hairline borders, dividers, card outlines |

There is no accent colour in the interface. Emphasis comes from ink-filled pills, weight, and scale. The only saturated colour on the page lives inside the advertisement placeholder tiles, which should be rendered as soft, varied tints — described here in words only, for example a muted coral tile, a sky tile, a deep blue tile, a warm yellow tile — each carrying a small invented company wordmark and a one-line caption so the ticker reads as a wall of real campaign thumbnails without copying any.

Type character: interface text is a neutral grotesque sans with open apertures, even stroke, and tabular-feeling numerals, set mostly at medium weight. Display headings use a related but slightly more geometric grotesque, tighter letter-spacing, and semibold weight, so headlines feel a touch more engineered than the body. A monospace is used sparingly for tiny status labels and counts, giving the build-status ticker its technical, log-like flavour.

Measured size scale to follow: micro labels 10–11px uppercase with wide tracking; captions and meta 13px; body 15–17px with relaxed line-height; card titles 19–22px; section headings 32–48px depending on viewport; the hero headline steps through roughly 44px, 56px, 64px, 72px, 80px, and up to 96px at the widest settings, always tight leading and slightly negative tracking. Buttons sit at 14–16px medium weight. Radius scale: small controls fully pill-shaped; tiles 10px on small screens and 14px from the medium breakpoint; cards 18px rising to 22px; large panels 24–36px. Breakpoints measured at 40rem, 48rem, and 64rem; hover styles apply only on devices that can hover.

Layout container: a centred column with comfortable side padding, wider than a text column but never edge-to-edge on desktop; section bands alternate white and surface tint, separated by hairlines rather than shadows. Shadows, where used at all, are extremely soft and low-contrast under floating cards.

## §2 Status ticker and header

At the very top, a slim status strip carries a repeating build log, scrolling slowly and continuously. Its items, in order, are: "LAUNCHING SOON" as a leading label, then "Importing business ads from professional networks — In progress", "Tagging every opening line by type — In progress", "Search by the line you remember — Building", "Collections you can share with clients — Building", and "Social and video ads — Up next". Each status word sits in a small pill. The whole sequence repeats so the strip never shows a gap, and it pauses entirely under reduced motion. The strip is ink text on white with a hairline beneath, small monospace-flavoured labels, and no close button.

Below it, the header is a simple bar: the wordmark "Pitchline Archive" at the left in semibold ink with a small square logo placeholder, three centre links — "How it works", "Categories", "Collections" — and at the right a text link "Join" plus a filled ink pill button "Join the waitlist". On narrow screens the centre links collapse behind a two-line menu button; opening it reveals the same links stacked in a white panel. The header is not sticky in any dramatic way and carries no shadow, only a hairline when separated from the hero.

## §3 Hero

The hero is centred text on white. First, a small pill badge: a pulsing dot beside the words "New ads added every week". Then the headline in display type across two or three lines: "Every business ad worth borrowing from". Beneath it, a supporting paragraph in ink secondary, two lines at desktop width: "Browse business video and static ads. Search by the opening line, save what works, ship better creative." A second, shorter variant of the same sentence is acceptable on narrow screens, but the meaning must not change.

Two buttons follow: a filled ink pill, 52px tall, "Join the waitlist", and a tinted pill of the same height, "See how it works", scrolling to the method section. Under the buttons, a quiet meta line in tertiary ink: "Free account to browse · Pro for everything else".

Below the text, the hero's visual weight is a wide, slow ticker of advertisement tiles: two duplicated rows of rounded placeholder tiles in mixed aspect ratios — tall portrait tiles, square tiles, and a few wide tiles — each labelled with an invented company name and a tiny caption such as "Northwind Ledger · professional network ad". The ticker drifts continuously and very slowly, is masked with a soft fade at both edges, and must not be draggable or clickable. Above the ticker, a small centred caption reads "Ads from the best business brands, including" followed by a row of eight invented wordmarks in tertiary ink: Northwind, Ledgerly, Figment, Atlas Works, Postmark Lane, Zapline, Boardroom, and Taskhaven. These are plain text wordmarks, not logos.

## §4 Freshness band

A tinted band introduces weekly freshness. Heading: "Fresh opening lines, every week". Supporting line: "Updated weekly. Professional-network ads first, social and video next." Three stat blocks sit in a row on desktop and stack on mobile: a large count with a small "+ new this week" suffix and the caption "Weekly new business video and static ads"; a second count captioned "Business video and static ads in the library"; a third captioned "Business brands, from seed-stage startups to enterprise software", with a sub-line "Brands from startups to enterprise". Counts are invented and should be plausible round figures in the hundreds for ads and dozens for brands; present them as display numerals in ink, captions in secondary ink.

Within or beneath this band, one featured advertisement card is shown at larger size: a placeholder tile, the invented brand and channel line "Harbourline · professional network", a quoted opening line in display type — "Your calls become notes. Your notes become next steps." — and two small tags, "Pain point" and "Software". A caption beside it explains the tagging: "Tagged every opening line, by type: big number, pain point, customer proof".

## §5 How it works

Section heading: "How it works". Intro paragraph: "Every ad is stored with its opening line, brand, platform and opening type. So you can find it by the words you remember, narrow it down by what makes it work, and turn the best ones into a board your team opens in one click."

Four numbered steps form an interactive selector. On desktop the steps are a column of cards on the left and a preview panel on the right; on mobile they stack, each card expanding in place. Exactly one step is active at a time; the active card is tinted, its number disc is ink-filled with white numerals, and its body copy is visible, while inactive cards are white, their discs tinted, and their body copy collapsed. Selecting a step swaps the preview panel content.

The steps, verbatim in spirit and close in wording:

1. "Search by the opening line" — "Type the line you half-remember and find the ad it came from, across every brand in the library." Preview: a search field placeholder containing the fragment "where your people and your agents", a result count "2 results", and two result rows, each a small tile, a quoted line, and a brand line: "Where your people and your agents work as one." — Fieldnote Systems · professional network, tagged "Us vs them"; and "See why the new assistant is the first choice for support teams." — Replydesk · professional network, tagged "Big number". Use those invented names exactly.
2. "Filter by what makes it work" — "Every ad is tagged by how it opens: big number, pain point, customer proof. Narrow down by industry and format too." Preview: a row of filter pills, one selected in ink, the rest outlined.
3. "Save it, share it" — marked with a small "Pro" tag — "Collect what works for a brief or a pitch, and send one read-only link to your team or client." Preview: a collection card with a share link field showing `https://pitchline-archive.example/boards/launch-references`.
4. "Brief your team" — also "Pro" — "Turn a collection into a creative brief: the references, why each one works and a direction for your campaign." Preview: a brief document placeholder with three labelled lines, "References", "Why it works", and "Direction".

## §6 Categories

Heading: "Search the way you think". Supporting line: "Pick an industry, a platform or an opening type." A "Popular opening types" row of pills follows: "Big number", "Pain point", "Customer proof", "Us vs them", "Question", "Before / after", "Warning". Below, a grid of six industry cards, each with a title and three invented example brands in secondary ink: "Software & productivity" — Taskhaven, Figment, Northwind; "Sales & marketing" — Replydesk, Ledgerly, Searchlight; "Fintech" — Paybridge, Vaultly, Tillpoint; "HR & recruiting" — Peoplepath, Staffline, Fernwood HR; "Data & AI" — Lakehouse Co, Frostfield, Gatherly; "Security" — Onekey, Gatekeeper, Sentinel Row; plus a seventh, wider card "Logistics" — Freightline, Parcelpost, Cloudpost. Cards are white with hairline borders and 18–22px radius, lifting only by a tint change on hover. A closing line under the grid reads "More every week" with a "Join the waitlist" text link.

## §7 Collections

Heading across two lines: "Save what works" then "Share it in one link". Paragraph: "Build moodboards for a brief, a pitch or a client. Every ad keeps its opening line, brand and platform, so your team knows why it is there." A three-item checklist with small check marks: "Save from anywhere with one click", "Add notes to each ad", "Share read-only links with clients". A filled pill button "Join the waitlist" follows.

The visual is a stack of three collection cards, slightly offset, each with a title, a count, and a meta line: "Quarter launch references — 24 ads · Edited 2h ago"; "Founder-led video — 41 ads · Shared with 3 people"; "Openings under 3 seconds — 17 ads · Edited yesterday". Each card shows a row of four small labelled placeholder tiles. Overlapping the stack, a small toast card reads: Saved to "Quarter launch references" with an "Undo" text button. The toast is part of the static composition, not a timed notification.

## §8 Pricing tiers

Heading: "Free to browse, Pro to work with it". Supporting line: "Look around for free. Upgrade when you want to save, share and brief." Two cards side by side on desktop, stacked on mobile. The Free card: title "Free", subtitle "For looking around", checklist — "Browse the full library", "Search by opening line", "Filter by opening type, industry and format", "New ads every week" — and an outlined pill button "Join the waitlist" with the caption "With a free account". The Pro card is visually stronger, ink or deeply tinted, with title "Pro", subtitle "For putting the ads to work", checklist — "Everything in Free", "Unlimited collections", "Share boards in one link", "Ad briefings for your team", "Opening-line breakdown per ad", "Competitor watchlists", "Export to your design tool", "Assistant connector for your AI tools" — and a filled pill button "Join the waitlist" with the caption "Pricing shared before launch". No prices, currency symbols, or billing periods appear anywhere; the product is pre-launch and pricing is explicitly unannounced.

## §9 Questions

Heading: "Questions, answered". Eight accordion items, hairline-separated, each a full-width button row with the question in medium ink and a plus indicator made of two thin bars at the right; opening an item rotates the vertical bar away and expands the answer with the grid-rows transition in §8A. Only one answer needs to be open at a time, and the first is open by default.

Questions and answer substance, in order: "What is Pitchline Archive?" — a library of business video and static ads, professional networks first, social and video next, each stored with opening line, brand, and type. "Why only business ads?" — consumer ads are everywhere, while strong business creative is scattered across ad libraries nobody browses; this puts it in one place, tagged by the opening that makes it work. "What is free and what is Pro?" — browsing is free with an account; collections, briefings, and the assistant connector are Pro. "Do I need an account to browse?" — yes, a free one; sign up with email and the library opens. "What are ad briefings?" — a collection turned into a brief: references, why each works, and a campaign direction, shareable in one link. "What is the assistant connector?" — it connects the library to the AI assistant the visitor already uses, so they can ask for ten fintech videos opening with a pain point and a drafted brief. "Does it work with design tools?" — yes, with Pro; export an ad or a whole collection with brand and type attached, ready for a moodboard or pitch. "When does it open?" — soon; waitlist members get in first.

## §10 Closing panel and footer

A large ink panel with 24–36px radius closes the page. Inside, centred: heading in white display type, "Start with a better opening line"; supporting line in tertiary-on-dark, "The library opens soon. Join the list and be the first to get in."; a second line, "Free account to browse, Pro when you want to put the ads to work." Then an email form: a white pill input labelled "Email address" and a white pill button "Join the waitlist", side by side on desktop and stacked full-width on mobile. Beneath, small print: "No spam, unsubscribe any time." Submitting the form does not navigate; it swaps the form area for a short confirmation line, "You are on the list. We will write to you at launch." — with no invented timing for that swap beyond the button press feedback in §8A.

Footer: a hairline, the wordmark, a "Privacy" link to `https://pitchline-archive.example/privacy`, the contact address `hello@pitchline-archive.example`, and the line "© 2026 Pitchline Archive". Nothing else: no social icons, no sitemap columns, no legal paragraphs.

## §8A Motion Table

Motion is restrained and mostly ambient. Two tickers run continuously, one small card fades up once, and everything interactive answers with a short colour, scale, or height transition on the same soft ease-out curve. There is no scroll-triggered reveal system to reproduce: sections below the fold are simply present when reached, and any entrance behaviour beyond the rows below is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Repeat |
| --- | --- | --- | --- | --- | --- |
| Page load, continuous | Status strip sequence (duplicated copy) | Translates left by exactly one full copy width, then loops seamlessly | 140000ms | linear | Infinite |
| Page load, continuous | Hero advertisement tile row (duplicated copy) | Translates left by exactly one full copy width, then loops seamlessly | 40000ms | linear | Infinite |
| Page load | Hero badge dot ring | Scales from 1 to 2 while fading to transparent, behind the solid dot | 1000ms | cubic-bezier(0, 0, 0.2, 1) | Infinite |
| Page load | Search-preview caret bar in the step preview | Opacity dips to one half at the midpoint and returns | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) | Infinite |
| Page load / preview appears | Search preview card (narrow, centred column) | Fades in from transparent while rising 12px into place, holding its end state | 500ms | cubic-bezier(0.22, 1, 0.36, 1) | Once |
| Hover | Filled and tinted pill buttons and links | Background colour, text colour, and scale transition together; filled buttons lighten slightly, tinted buttons deepen one tint step | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Per hover |
| Press | Pill buttons | Scales down to 0.97 while pressed, returning on release | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Per press |
| Hover / selection | How-it-works step cards and their number discs | Background colour cross-fades between white and surface tint; the active disc fills with ink | 300ms | cubic-bezier(0.22, 1, 0.36, 1) for cards; default ease for discs, exact disc easing not recorded | Per change |
| Click a step | Step body copy region | Expands or collapses by animating grid rows from 0fr to 1fr while fading opacity | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | Per toggle |
| Click a question | Accordion answer region | Expands or collapses by animating grid rows from 0fr to 1fr while fading opacity | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | Per toggle |
| Click a question | Accordion plus indicator | The vertical bar rotates/scales away so the plus becomes a minus, and returns on close | 300ms | Not recorded beyond the shared transform transition | Per toggle |
| Click menu button (small screens) | Two menu bars | Bars translate together and rotate to plus and minus 45 degrees, forming a close cross; reversing restores the two lines | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Per toggle |
| Hover | Text links in header and footer | Colour shifts one ink step lighter | 300ms | Not recorded | Per hover |
| Scroll | All sections | No parallax, pinning, or reveal animation; content is static under scroll — any such effect is not recorded | Not recorded | Not recorded | — |
| Form submit | Closing email form confirmation swap | Confirmation replaces the form; transition timing not recorded, so swap instantly apart from button press feedback | Not recorded | Not recorded | Once |

Reduced-motion handling is part of the design, not an afterthought: both tickers, the badge ping, the caret pulse, the fade-up, and the button transitions all switch off under a reduced-motion preference, leaving a fully static but complete page.


## Responsive

Breakpoints at 40rem, 48rem, and 64rem. Below 48rem: the header collapses to wordmark, Join link, and menu button; hero headline sits near the bottom of its size steps; the two hero buttons stack full-width at 48px tall; stat blocks, industry cards, tier cards, and collection cards stack in one column; step cards expand in place with no separate preview column; the email form stacks. From 48rem: tiles gain the larger 14px radius, industry cards form two columns, and type steps up. From 64rem: the full header links appear, steps sit beside their preview, tiers sit side by side, industry cards form three columns, and the hero headline reaches its largest steps. Tickers run at both sizes, with slightly tighter tile gaps on small screens. Touch targets stay at least 44px tall. No horizontal scrolling at any width; the tickers are clipped by their containers. Both a desktop-width and a mobile-width rendering were considered for this specification; any behaviour that could not be observed at one width is described from the shared stylesheet rather than asserted as seen, and is flagged as such in §8A where relevant.

## What does not exist

No pricing figures, no checkout, no login form, no search results page, no individual advertisement pages, no blog, no testimonial carousel, no customer logos beyond the invented text wordmarks, no video playback, no autoplay sound, no chat widget, no cookie or consent banner, no pop-up or exit-intent overlay, no dark-mode toggle, no language switcher, and no footer sitemap. The library itself is not browsable from this page; every path leads to the waitlist. Do not invent any of these to fill space.

## Build

Build one page, in this order: status ticker, header, hero with badge, headline, buttons, wordmark row and tile ticker, freshness band with featured card, how-it-works selector, categories, collections, pricing tiers, questions accordion, closing ink panel with email form, footer. Use semantic landmarks, real buttons for the menu, steps, and accordion headers, and a real form with an email input and label. Placeholder tiles are figure elements with a caption naming the invented brand and channel. Keep all copy fictional and as specified. Implement the accordion and step expansion with the grid-template-rows technique so height animates smoothly, the tickers with duplicated content translating by exactly one full copy width, and the badge dot with a ping ring behind a solid dot. Honour reduced motion globally. The page must remain complete and readable with JavaScript disabled, with the first step and first answer expanded.

## Verify

Check, in order: the seven-colour palette is the only interface colour used; no real brand, platform, or company name appears anywhere; every link is an anchor or an `.example` address; the status ticker and tile ticker loop without a visible jump and stop under reduced motion; exactly one step and one answer are open at a time and both are keyboard operable; buttons show the press scale from §8A; the layout holds at a narrow phone width and a wide desktop width with no horizontal scroll; the email form confirms in place without navigating; and nothing from the "What does not exist" list has crept in.
