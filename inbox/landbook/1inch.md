---
title: Loopway Exchange
sourceUrl: https://1inch.com/
siteType: Finance
author: tole
tags: defi-swap, crypto-exchange, aggregator, fintech-landing, dark-footer
---

# Loopway Exchange

## Role

You are a front-end developer building a one-page marketing site for Loopway Exchange, a fictional decentralised token-swap aggregator. It is a product landing page, not a working trading terminal: there is no live price feed, no wallet connection that actually signs anything, no order form that submits, and no account area. In order, the page contains: a slim fixed header with a Personal / Business segmented switch, a wordmark, product navigation (Swap, Trade, Limit, Market, Terminal, Orbit, About), secondary links (Create position, Positions overview, Incentives, Leaderboard, Learn, Portfolio), a "Go to..." jump control and a dark "Connect wallet" pill; a full-viewport hero headed "Trust your swap" with the line "Secure, efficient crypto swaps across 18+ chains", a "Swap crypto" call to action, a "Scroll down" hint, and a field of small square pixels that flicker on in stepped motion behind and around the headline; a confidence section ("Swap crypto with confidence") with four selectable benefit tabs — Reliable, Fast, Transparent, Secure — and a large rounded visual panel whose content changes with the tab; a volume section ("Trade at any volume") describing 600+ liquidity sources and a fictional routing engine, with a "Swap" button; a bright yellow statistics band ("From DEX aggregator to cross-chain ecosystem" / "Loopway powers the onchain economy") carrying three large figures — 251M+ swaps, $819B+ volume, 28M+ wallets connected — that step through as the band scrolls; a news strip of three announcement cards; an ecosystem section ("What else can you do on Loopway?") with two large cards, a self-custody wallet card ("Secure your assets") and a portfolio tracker card ("Track your portfolio"); a dark security section ("DeFi is built on security") with three selectable topics — Risk management, Scam protection, Brand abuse takedowns — and a "Learn more" link; an eight-question FAQ accordion ("Questions? Answers."); and a dark footer with four link columns (Products, Company, Need help?, Loopway Network), a newsletter subscribe block, social icons, and Privacy Policy / Terms of Use links.

All copy, figures, product names and links in this prompt are the fictional ones given here. Every link is inert and points to an in-page anchor or an address ending in .example. Add nothing beyond this specification: no price chart, no token table, no live ticker, no sign-up form, no blog index, and no second page.

## Goal

One self-contained page that feels like a precise financial instrument wearing a friendly face: a pale grey ground, near-black ink, white rounded cards with very generous corner radii, one saturated blue used for the brand mark and key accents, and one loud yellow band as the single chromatic shout. Type is a clean grotesque sans throughout, medium weight for headlines, with huge display figures in the statistics band. Motion is playful but mechanical: pixels snap on in two steps, panels settle in a few hundred milliseconds, a radar ring pulses around benefit dots, and the statistics step through their three states as the visitor scrolls. Where a duration is not recorded in §8A, do not invent one. Imagery is represented by labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, copy and figures written in this prompt. Do not substitute real names, real statistics or real contact details anywhere. The three statistics (251M+, $819B+, 28M+) and the 600+ / 18+ figures appear exactly as written wherever they repeat.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, chart lines and placeholder fills. Token icons and card artwork are drawn with these colours only, or as labelled placeholders.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean grotesque sans-serif stack for everything, with a generic monospace stack only for small numeric or ticker-style labels if needed.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet values. Anything not listed is not recorded and must rest settled — no invented fades, slides or parallax beyond the recorded hero drift.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled and fully opaque at once — pixels already on, statistics showing all three figures legibly, no radar pulse, no spin, no scroll-linked stepping.
- All links point to in-page anchors or to addresses ending in .example, for example hello@loopway.example. The newsletter field is decorative: it accepts typing but submits nowhere, and its button is inert.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: phone mockup showing a swap confirmation screen".
- No banner, popup, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no cookie-settings control.
- The FAQ accordion and the two tab groups (benefits, security topics) are the only expanding or switching content. Everything else is always visible.
- "Connect wallet", "Swap crypto", "Swap", "Download Wallet" and "Track your assets" are inert placeholder controls. Nothing connects, signs, trades or downloads.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale grey #f7f7fa: the page ground.
- White #ffffff: card and panel grounds, header ground, text on dark and on blue.
- Subtle grey #f0f0f5: inset panels, segmented-control track, placeholder fills, hairline dividers.
- Near-black #141417: primary text, the dark security section and footer grounds, the "Connect wallet" pill.
- Mid grey #656569: secondary text, captions, inactive tab labels, quiet footer text.
- Saturated blue #0000fe: the brand mark, active accents, links that need emphasis, one family of hero pixels and benefit dots.
- Signal yellow #ffee00: the statistics band ground only, with near-black text on it. A shout, not a theme.

No other colours appear: no green/red price colours, no purple gradient, no orange. Where token or chain icons would normally be multicoloured, draw simple monochrome discs in near-black, blue or mid grey with a letter or symbol, or use a labelled placeholder.

Typography by character: one clean grotesque sans-serif — even stroke, neutral tone, slightly tight spacing — at regular weight for body copy, a slightly heavier book weight for supporting lines, and medium weight for headlines and buttons; nothing is bold-black or condensed. Measured scale: display headlines about 72 px and 60 px on desktop stepping down to about 40 px and 36 px on mobile; section headlines about 32 px desktop / 24 px mobile; sub-headlines 24 px / 20 px; body 18 px, 16 px and 14 px; captions 12 px and 10 px; buttons 16 px desktop and 14 px small. The statistics figures are far larger than any headline, scaling with the band, set in medium weight with tabular numerals. Hero headline is display scale, centred, with the supporting line at body-large size beneath it.

Layout character: a centred content column with wide side margins on desktop; sections are large rounded rectangles (corner radii measured at 44 px, 28 px, 24 px and 20 px, pills fully rounded) stacked with even gaps on the pale ground, so the page reads as a deck of soft cards rather than edge-to-edge bands — except the yellow statistics band and the dark footer, which run wider and darker for contrast. Favour calm, regular spacing over decoration.

## Header

A slim fixed header, about 72 px tall, white or pale ground, staying in place while the page scrolls beneath it. From left to right on desktop: a segmented pill switch with "Personal" selected and "Business" unselected, sitting in a subtle-grey track with a white selected segment; the Loopway wordmark — a simple blue geometric mark (a loop or ring with a notch) beside the name in near-black medium type; primary navigation links "Swap", "Trade", "Limit", "Market", "Terminal", "Orbit" and "About"; a second quieter row or group of links "Create position", "Positions overview", "Incentives", "Leaderboard", "Learn", "Portfolio" in mid grey; a "Go to..." jump control with a keyboard-shortcut hint; and a near-black pill button "Connect wallet" in white text, plus two small round icon buttons (theme and menu style) at the far right. All items are inert placeholder links except the segmented switch, which may toggle its selected segment without changing the page. On mobile the header compresses to the wordmark, a "Go to..." pill and the two round icon buttons, with a menu button; the full link list is not shown inline. No search field, no language selector and no price ticker appear in the header.

## Hero

The first section fills the viewport height, content centred. Behind and around the text sits a field of small square pixels — a loose grid of tiny squares in blue, near-black and mid grey at varying density, denser toward the edges and corners, sparse behind the headline so the words stay legible. The pixels snap on in two discrete steps (timing in §8A) in a scattered order shortly after load, then rest; a few icon-like clusters drift slowly upward as the hero scrolls away. Centred in front: the headline "Trust your swap" at display scale in near-black; beneath it the supporting line "Secure, efficient crypto swaps across 18+ chains" in mid grey at body-large size; beneath that a near-black pill button "Swap crypto" in white text. Near the bottom centre, a small "Scroll down" label with a tiny chevron or mouse glyph that nudges down 3 px and back in a stepped loop (timing in §8A). Nothing else is in the hero: no chart, no token logos row, no statistics, no secondary button.

## Swap with confidence (benefit tabs)

A white rounded card section headed "Swap crypto with confidence" at section-headline scale, with supporting copy: "Choose between classic DEX aggregator swaps and gasless intents with built-in MEV protection. Place crypto limit orders, or avoid bridges with atomic cross-chain swaps." Below or beside the copy, four tab buttons in a row — "Reliable", "Fast", "Transparent", "Secure" — the active tab filled near-black with white text, the others pale with near-black text. The large visual panel under the tabs changes with the selected tab: each state is a rounded inset panel (subtle grey ground) containing an abstract composition — orbiting token discs on concentric rings with small dots that pop in and a radar pulse on the active dot, route lines with a travelling trail, a shield or lock motif for Secure, a speedometer-like arc for Fast — drawn only in the palette colours or replaced by a labelled placeholder panel naming the artwork. Switching tabs cross-fades and slides the panel content (timings in §8A); the first tab, Reliable, is selected on load. Keep the four states visually distinct but structurally identical: same panel size, same caption position.

## Trade at any volume

A section headed "Trade at any volume" with copy: "600+ liquidity sources and RouteFinder v3 routing bring you great rates, low slippage and reliable execution across thousands of token pairs: crypto, stablecoins, tokenized RWAs and more." The fictional routing name here is "RouteFinder v3" exactly as written. A near-black pill button "Swap" sits under the copy. Beside or below the text, a wide rounded visual panel shows an abstract routing diagram — several source discs on the left converging through a central node to one destination disc on the right, connected by hairlines — or a labelled placeholder for that diagram. The panel content slides in from the right and fades as it enters view (timing in §8A).

## Statistics band (yellow)

A full-width signal-yellow band with near-black text. At its top, the headline "From DEX aggregator to cross-chain ecosystem" and the line "Loopway powers the onchain economy". Below, three statistics, each a very large figure over a small label: "251M+" / "swaps", "$819B+" / "volume", "28M+" / "wallets connected". On desktop the band is scroll-linked: as the visitor scrolls through it, the three figures step through three states — each state bringing one figure to full emphasis while the others sit smaller or dimmer — with eased steps between states (easing in §8A; the stepping is driven by scroll position, not by a clock). On mobile the same three figures stack and step similarly. Under reduced motion, or with scripting disabled, all three figures and labels show at once at equal emphasis. No other numbers, logos or copy appear in the band.

## News strip

Three announcement cards in a row on desktop, stacked on mobile, each a white rounded card with a small category or date label in mid grey, a headline, and a "Learn more" link. The three headlines, exactly: "RouteFinder v3 brings more efficient swap routes to Loopway", "Perpetuals now available through Loopway", and "Trade tokenized stock on Loopway". Each card may carry a small abstract placeholder panel at its top. Cards are inert links to .example addresses.

## Ecosystem cards

A section headed "What else can you do on Loopway?" with the supporting line "This isn't just about swaps. Meet the self-custody ecosystem for everything you do with crypto." Two large cards side by side on desktop, stacked on mobile. Card one: small eyebrow "Secure your assets", headline "Loopway Wallet", copy "Swap, trade perps and track your portfolio with the self-custodial crypto app designed to keep your assets safe.", a pill button "Download Wallet", and a tall placeholder panel labelled for a phone mockup showing a swap confirmation. Card two: eyebrow "Track your portfolio", headline "Loopway Portfolio", copy "Manage your digital assets, analyze PnL & liquidity protocols, and discover DeFi staking.", a pill button "Track your assets", and a placeholder panel labelled for a portfolio dashboard with a balance chart. Both cards are white or subtle-grey rounded rectangles with the same internal rhythm: eyebrow, headline, copy, button, artwork.

## Security section (dark)

A near-black rounded section with white text, headed "DeFi is built on security" with copy: "Protect your crypto against bad actors with wallet scanning, token warnings and the most-audited smart contracts in DeFi." Three selectable topic buttons in a row — "Risk management", "Scam protection", "Brand abuse takedowns" — the active one filled white with near-black text. Below, the active topic's panel: for the default state the copy "Wallet scanning, risk scoring and blocklists keep you safe from bad actors." and a "Learn more" link; the other two topics show one short sentence each in the same position (write plain, factual sentences in keeping with the headings; do not invent audit counts, partner names or certifications). A row of small monochrome logo placeholders may sit in the panel, rising in with a short fade (timing in §8A). No partner names are written anywhere; placeholders are labelled generically, for example "Placeholder: auditor logo".

## FAQ

A section headed "Questions? Answers." containing eight accordion rows, each a white or pale rounded row with the question in medium type and a plus/chevron control at the right. Rows expand and collapse with a height-and-opacity ease (timing in §8A); only the answer text is hidden, and with scripting disabled all answers show expanded. The eight questions, exactly, with answers in the same plain explanatory register (two to four sentences each, no real brand names, no jurisdiction promises beyond the generic wording given):

1. "What is a DeFi exchange?" — a decentralised platform for trading cryptocurrencies directly via smart contracts, without intermediaries, keeping users in control of their funds.
2. "What is a DEX aggregator?" — a service that combines liquidity from several decentralised exchanges to secure better prices, sometimes splitting one trade across platforms to reduce slippage.
3. "Is Loopway available in the USA?" — yes, directly and without a workaround, though some products or assets may not be available in every state.
4. "Where is Loopway available?" — across the USA, Europe, Asia and most other regions, except where access is restricted by sanctions or local rules.
5. "Do I need a VPN to access Loopway?" — no; and where access is restricted, using a VPN to circumvent the restriction is prohibited.
6. "How are DEX aggregators better than DEXes?" — they search multiple venues for the best price, lowest fees and most efficient routes, saving time and money versus a single venue.
7. "Can I swap tokens across chains?" — yes, cross-chain swaps move assets between supported networks in one transaction.
8. "What is MEV protection?" — protection against bots reordering transactions for profit, delivered through intent-based execution and cross-chain design.

## Footer

A dark near-black footer with white and mid-grey text. Top area: the Loopway wordmark and a row of social icon placeholders (video, photo, code, chat, professional network, blog, forum, microblog and community icons drawn as simple monochrome glyphs or labelled placeholders), all inert .example links. Four link columns: "Products" — Swap, Business, Wallet, Portfolio, Orbit, Tokens; "Company" — About, Press room, Security, Blog, Careers; "Need help?" — Documentation, Learn, Help Center, Talk to us, Suggest a feature; "Loopway Network" — Staking, Delegation, Governance. Beside or below the columns, a newsletter block headed "Get the latest updates" with an email field, a "Subscribe" pill button, and the small print "By subscribing, you agree to receive Loopway updates and marketing emails. You can unsubscribe anytime." plus a "Privacy Policy" link. Bottom row: "Terms of Use" and "Privacy Policy" links and a quiet credit line "Built by Loopway Labs". On mobile the columns collapse into stacked groups with expandable headings, and the newsletter block sits above them. No cookie-settings control, no language selector, no app-store badges.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 both loaded the full page (about 8180 px tall on desktop, 8432 px on mobile) and recorded thousands of started transitions and animations in each viewport. The overwhelming majority were the hero pixels snapping on: transform transitions of 120 ms in two discrete steps, repeated for every pixel in both viewports. The benefit-panel artwork contributed the next families on desktop: dots popping in at 300 ms with a 3600 ms radar pulse, a 12000 ms slow spin on orbiting rings, chips and copy sliding in at 500–700 ms. Measured stylesheet values agree with the rendered families: 120 ms stepped pixel transitions, 300 ms opacity eases, 600 ms width/height eases with cubic-bezier(0.7, 0, 0.2, 1), 150 ms accordion row eases, 200 ms colour and background eases. Scroll-linked sequences (statistics stepping, hero icon drift, benefit fill) are driven by scroll position; no clock duration is claimed for them. Loader and banner artefacts seen during capture are excluded and must not be built.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Pixels snap on | Page load, scattered order | Small square pixels in the hero field | 120 ms | staggered per pixel, exact steps not recorded | steps(2, end) | Rendered capture started this transform transition thousands of times in both viewports; stylesheet measures the same 120 ms two-step transition. Each pixel scales from 0 to full size in two discrete jumps, never smoothly. Under reduced motion all pixels are simply on. |
| 2 | Scroll hint nudge | Automatic loop in hero | "Scroll down" label and glyph | 1600 ms | 0 ms | steps(2, end) | Stylesheet-measured loop: the hint drops 3 px at the midpoint and returns, in stepped rather than smooth motion, repeating. |
| 3 | Hero icon drift | Scrolling through the hero | Icon clusters among the pixels | scroll-linked, no clock duration recorded | 0 ms | linear | Stylesheet ties the drift to scroll position; clusters translate downward at differing depths as the hero leaves. Rest settled under reduced motion. |
| 4 | Benefit dots pop in, radar pulse | Benefit panel entering view / tab change | Small dots on the orbiting rings | 300 ms pop-in; 3600 ms radar pulse | per-dot stagger, exact steps not recorded | cubic-bezier(0.2, 0.8, 0.2, 1) pop-in; linear pulse | Rendered on desktop for hundreds of dots. The dot scales from 0 to full; a ring around it pulses by scaling down and back within the 3600 ms cycle. |
| 5 | Orbiting rings rotate | Automatic while benefit panel present | Concentric rings with token discs | 12000 ms | 0 ms | linear | One full revolution per cycle, infinite; a counter-rotating ring runs in reverse at the same duration. |
| 6 | Benefit artwork enters | Panel entering view / tab change | Token cluster, chip labels, trail lines | 700 ms tokens; 500 ms chips after 150 ms delay; 300 ms trails | as stated | cubic-bezier(0.15, 0.85, 0.25, 1) tokens and chips; ease-out trails | Tokens rotate in from −120 degrees at small scale to rest; chips wipe in left-to-right; trails fade in. Rendered on desktop; on mobile the panel rests nearer settled. |
| 7 | Panel copy slides in | Section entering view | Benefit and volume section copy blocks | 600 ms | 0 ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Copy starts 80 px to the right and transparent, settles into place fully opaque. Rendered in both viewports. |
| 8 | Statistics step through states | Scrolling through the yellow band | The three figures and labels | scroll-linked, no clock duration recorded | 0 ms | cubic-bezier(0.45, 0, 0.55, 1) between states | Three held states with eased transitions between them, driven by scroll position. All three figures legible at rest and under reduced motion. |
| 9 | Security logos rise in | Security panel entering view | Small logo placeholders | 500 ms | 0 ms | cubic-bezier(0.2, 0.7, 0.2, 1) | Each placeholder rises 20 px while fading in. Rendered in both viewports. |
| 10 | Accordion expand / collapse | Pressing a FAQ question | FAQ answer rows | 150 ms | 0 ms | ease-in-out | Height and opacity ease together; stylesheet-measured. The chevron or plus rotates with a 150 ms ease-in-out transform. |
| 11 | Tab and button colour eases | Hover, focus, tab selection | Benefit tabs, security topics, header links, pills | 200 ms | 0 ms | ease / ease-out | Colour and background-colour transitions only; nothing scales or lifts. Rendered in both viewports. |
| 12 | Panel size eases | Tab change / layout shift | Benefit and security panels | 600 ms | 0 ms | cubic-bezier(0.7, 0, 0.2, 1) | Width and height ease when panel content changes size; accompanying colour changes run 400 ms. Rendered in both viewports. |
| 13 | Menu / overlay slide | Opening the mobile menu or jump control | Overlay panel and backdrop | 400 ms panel; 300 ms backdrop after 100 ms delay | as stated | cubic-bezier(0.4, 0, 0.2, 1) panel; ease backdrop | Stylesheet-measured: panel slides down from the top, backdrop fades in; reverse on close. Rendered on mobile. |
| 14 | Generic opacity settles | Sections entering view | Cards and section blocks | 250–500 ms | 0 ms | ease / ease-out | Rendered repeatedly in both viewports at 250 ms, 300 ms and 500 ms. Apply as a plain fade to fully opaque; never leave content hidden waiting for a reveal. |

No other motion exists in this specification. There is no marquee, no counting-up numbers, no typewriter effect, no page-transition effect and no scroll-jacking beyond the recorded scroll-linked stepping and drift. Anything not listed above rests in its final state from the moment the page loads, and under reduced-motion preferences every transition and loop above must settle at once, with the pixel field, statistics and artwork shown complete and still.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 (about 8180 px tall) and mobile 390 × 844 (about 8432 px tall) — and the stylesheet switches at measured steps around 600 px, 760 px, 800 px, 1023 px, 1200 px and 1400 px, but layout was not inspected at every intermediate width, so only the two ends are specified.

At wide widths: the full header with segmented switch, wordmark, both link groups, jump control and Connect wallet pill; hero headline at display scale with the pixel field spread wide; benefit tabs in a row above a wide artwork panel; volume copy and routing panel side by side; the yellow band with three figures in a row stepping on scroll; three news cards in a row; two ecosystem cards side by side; security topics in a row; FAQ rows full column width; footer with four columns and the newsletter block beside them.

At narrow widths: the header compresses to wordmark, "Go to..." pill and round icon buttons with a menu button opening the overlay; hero headline steps down to about 40 px and the pixel field stays behind it without covering the words; benefit and security tab rows wrap or scroll horizontally without shrinking tap targets; artwork panels go full width under their copy; statistics stack and still step on scroll; news and ecosystem cards stack in one column; footer columns become stacked expandable groups with the newsletter block above. Nothing scrolls horizontally, tap targets stay comfortably large, and no headline, figure or label clips or overlaps at either end. The build may choose its own breakpoint values as long as no width breaks, and no intermediate behaviour is claimed as verified.

## What does not exist

- No working swap, trade, limit-order or terminal interface; no token selector, amount field, rate quote or price chart anywhere on the page.
- No wallet connection, signing prompt, account area or portfolio data; "Connect wallet" is an inert pill.
- No consent or cookie banner of any kind, no cookie-settings control, and no popup, modal, toast or chat widget. The mobile menu overlay is the only overlay.
- No live prices, ticker, chart, token table or market data of any kind; the only numbers are the fictional figures written in this prompt.
- No real brand names, real partner or auditor names, real statistics or real contact details anywhere; every name is the fictional one given here and every address ends in .example.
- No working form: the newsletter field submits nowhere and its button is inert.
- No blog index, help-centre pages or second page; every footer and header link is an inert placeholder.
- No embedded video, audio, map or social feed; all artwork is drawn in palette colours or shown as labelled placeholder panels.
- No marquee, counting-up statistics, typewriter effect or scroll-jacking beyond the recorded scroll-linked stepping and hero drift in §8A.
- No dark-mode toggle that rebuilds the page; the page is pale-ground with dark security and footer sections at all times.
- No app-store badges, award badges or press logos with real names.

## Build

Build one self-contained page with embedded styles and minimal script only for the segmented switch, benefit and security tabs, FAQ accordion, mobile menu overlay, hero pixel field and scroll-linked statistics stepping; with scripting disabled every section, all three statistics, all FAQ answers and all tab panel copy must still read correctly in order. Load no external fonts, images, scripts or stylesheets. Use a generic clean grotesque sans-serif stack throughout, medium weight for headlines and buttons. Use only the seven measured hex values; never write any other colour as hex. Draw the pixel field, orbiting rings, token discs and routing diagram with plain elements or inline vector shapes in palette colours, and render phone, dashboard, logo and card artwork as labelled placeholder panels in subtle grey with mid-grey labels. Keep all copy, figures, tab labels, questions and addresses exactly as written in this prompt. Honour reduced-motion preferences by settling everything immediately — pixels on, statistics equal, no loops. Make sure the page is fully readable with no introductory state of any kind.

## Verify

Check the finished page against this list before calling it done:

- The header shows the Personal / Business segmented switch, Loopway wordmark, Swap / Trade / Limit / Market / Terminal / Orbit / About links, the quieter secondary links, "Go to..." and the dark "Connect wallet" pill on desktop; on mobile it compresses to wordmark, "Go to..." and icon buttons with a menu overlay.
- The hero fills the viewport: "Trust your swap", "Secure, efficient crypto swaps across 18+ chains", the "Swap crypto" pill, the "Scroll down" hint, and the stepped pixel field behind the text.
- "Swap crypto with confidence" shows the four tabs Reliable, Fast, Transparent, Secure with Reliable active, and switching tabs changes the artwork panel with the §8A timings.
- "Trade at any volume" carries the 600+ liquidity sources and RouteFinder v3 copy and the "Swap" pill.
- The yellow band shows "From DEX aggregator to cross-chain ecosystem", "Loopway powers the onchain economy" and the three figures 251M+ swaps, $819B+ volume, 28M+ wallets connected, stepping on scroll and all legible at rest.
- The news strip shows the three specified headlines with "Learn more" links; the ecosystem section shows the Wallet and Portfolio cards with their eyebrows, copy, buttons and labelled placeholder artwork.
- The dark security section shows its headline, copy, three topic buttons with the default panel copy and "Learn more", and no real partner names.
- The FAQ shows "Questions? Answers." and all eight questions in order, expanding and collapsing at 150 ms, with all answers readable when scripting is disabled.
- The footer is dark with the four specified columns, the "Get the latest updates" newsletter block with its small print, social placeholders, Terms of Use / Privacy Policy and the "Built by Loopway Labs" credit — and no cookie-settings control.
- Motion matches §8A exactly: 120 ms two-step pixels, 1600 ms stepped scroll hint, 300 ms dot pop-ins with 3600 ms radar, 12000 ms ring spin, 600 ms copy slides, scroll-linked statistics with cubic-bezier(0.45, 0, 0.55, 1), 150 ms accordion, 200 ms colour eases; no marquee, counting-up or invented timing.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling, overlap or clipped text, and reduced-motion preferences settle everything still and complete.
- No banner, popup, chat widget, working form, embedded media or external request exists anywhere on the page, and every address ends in .example.
