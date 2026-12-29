---
title: Northledger Platform Bank
sourceUrl: https://column.com
siteType: Finance
author: tole
tags: banking-api, developer-platform, payments, fintech, dashboard
---
# Northledger Platform Bank

## Role
You are a front-end builder recreating a single long marketing homepage for a fictional chartered platform bank that lets developers build financial products on programmable accounts, payments, cards, and lending. Build one self-contained page: a slim announcement strip, a sticky navigation bar, a large hero pairing a bold statement with a live-looking account card and a code panel, a band of scale statistics, four customer-story panels each with a small ledger mock, a developer-first manifesto section, a tabbed building-blocks section with request examples, an audience and product grid, a closing call to action, and a dense footer. The mood is precise, institutional, and engineering-led: deep teal-green surfaces, white data cards, monospaced figures, and generous whitespace.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand, customer, person, account number, and sentence with the invented equivalents below. The visitor should understand, in order: this fictional bank moves and holds money at scale for builders, its numbers prove that scale, named customers trust it for distinct use cases, it was built by engineers close to the metal, its product blocks are programmable through an API, and starting in a sandbox or talking to sales is the conversion step. It is a marketing page, not a banking app: no real sign-in, no account opening form, no money movement.

## Rules
- Use only the fictional brand, customer names, people, figures, and copy supplied in this specification. Do not copy any real bank, customer, network, regulator, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://northledger.example/products`. Contact-style addresses use the same invented domain, for example `sales@northledger.example`.
- All imagery is a labelled placeholder box: a flat rectangle in a muted tone with a small caption inside it naming what would live there, such as `[Placeholder: customer team photograph]`. Ledger cards, code panels, and charts are drawn with markup and text, never screenshots.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, or toast notification, even as decoration.
- Account identifiers in mocks are masked or obviously fictional, for example `Operating Account ••• 4471` and `acct_example_001`. Never show a full account or routing number.
- Motion timings must match the Motion Table exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact.
- Respect `prefers-reduced-motion`: show hero, cards, and sections statically in their final positions and stop any blinking cursor or looping ticker.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Primary deep teal-green, hero and dark bands: `#167e6c`
- Dark slate-teal, headings on light and card borders: `#3a5057`
- Muted slate, secondary text: `#465962`
- Very dark teal, footer and code panel ground: `#172c34`
- Near-navy ink, deepest text and theme accents: `#0b1b34`
- Pale grey wash, alternating section background: `#f6f6f8`
- Warm orange, single sparing accent for status dots and highlights: `#ec652b`
White and black are used as plain white and plain black surfaces and text. Everything else is a tint, shade, or opacity of the values above, described in words rather than new hex values.

Type: a neutral grotesque sans for headings and body, tight letter-spacing on large headings, regular weight body copy with medium-weight labels; a monospaced companion face for code panels, account figures, amounts, timestamps, and small uppercase eyebrow labels. Headings are sentence case, never all-caps except tiny eyebrow labels. Amounts always carry a currency code or symbol and two decimal places.

## §2 Announcement strip and navigation
A thin strip above the navigation announces, in small text, "Announcing four new products." with a "Watch the keynote" link at the right. Below it, a sticky navigation bar: fictional wordmark at left, centre links "Products", "Developers", "Blog", "Company", and at right "Sign in" as plain text plus a filled "Get started" button and a quieter "Contact sales" link. The bar starts transparent over the hero and gains a translucent white background with a hairline bottom border once the page scrolls. Menu items with children open a dropdown panel on hover or focus; the panel lists product names with one-line descriptions. Dropdown timing is not recorded; keep it instant or plainly approximate.

## §3 Hero
The hero sits on the deep teal-green ground with white text. Left half: an eyebrow reading "Northledger Bank, Member insured", a very large two-line headline "Move, hold, and lend the dollar at scale", a supporting sentence explaining this is the only chartered bank designed to help builders create and fund new financial products, and two buttons, filled "Sign up" and outlined "Documentation". Right half: a stacked composition of a white account card showing "Operating Account", a city label, a large balance such as "$10,293.29 USD", a completed international wire row with a beneficiary name and a second currency amount, and beneath it a dark code panel showing a trimmed JSON transfer object with fictional identifiers, amounts, and a "submitted" status. The card and panel overlap slightly with soft shadows. A blinking cursor may sit at the end of the code panel.

## §4 Scale statistics
Directly under the hero, a light section opens with a large statement heading about moving hundreds of billions a month for sophisticated technology companies and financial institutions, one supporting paragraph about speed and control through regulated infrastructure, and a "Learn about our bank" link. Below, a four-up statistic row separated by hairlines: annual transaction volume in trillions, uptime percentage, a number-one ranking for real-time payment issuance, and international payments processed annually. Figures are large, dark, and monospaced-leaning; labels are small muted text under each figure.

## §5 Customer stories
Four story panels alternate light and pale-grey grounds. Each panel pairs a small ledger mock — two or three account rows with masked numbers, signed amounts, and currency codes, plus a named recipient row — with a headline of the form "[Customer] uses Northledger to …", tag chips naming the product areas used (for example "Bank Accounts", "Domestic Payments", "Card Programs"), and a short quote attributed to a fictional founder with name and title. The four use cases, in order: a business spend platform, modern personal and business banking, corporate cards in international markets, and personal loans at scale. The lending panel's mock instead lists three fictional borrowers with loan purposes, terms, and amounts. Quotes stay under two sentences.

## §6 Built for developers
A dark teal band headed "The only bank built from the ground up for developers" with an introductory sentence and a "Read our docs" link. Three pillars follow in a row: "Close to the metal" (own core, ledger, and dedicated connections to payment rails), "Scale for every size" (from seed-stage fintech to global institution), and "Flexible building blocks built on USD" (programmable infrastructure from day one). Beside or below the pillars, a simple stacked diagram shows the layers a builder sits on: company, middleware providers, core systems, sponsor banks, and the payment rails, drawn as labelled horizontal bars with the fictional bank's bar highlighted.

## §7 Building blocks with code
A tabbed section with four tabs: "Payments products", "Bank Accounts", "Card programs", and "Lending". Each tab shows a heading, two or three sentences of explanation, a dark request panel with a fictional curl-style example addressed to `https://api.northledger.example/...`, and a white result card: a completed transfer with description and masked account, an account balance with a scrolling list of recent movements, a virtual card with a fictional cardholder name, or a list of revolving loan facilities with dates and amounts. Switching tabs swaps the panel content; the recent-movements list may loop vertically as a ticker. Tab-switch timing is not recorded.

## §8 Audience and product grid
A section headed "Building blocks for the future of financial products" with audience tabs or chips — technology companies, domestic banks, international banks, real estate — and a paragraph that changes per audience. Below, a grid of product tiles grouped as lightweight payments and deposit products (ACH-style transfers, checks, wires, real-time, book transfers, international wires, bank accounts, stablecoins, global banking, multicurrency) and flexible card products. Each tile is a small card with an icon placeholder, a name, and one line of description.

## §8A Motion Table
Measured by CDP re-capture (desktop pass; durations and easing below are the captured values, anything unobserved stays not recorded).
| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero account-card and code-panel composition | Opacity fade-in after a 300 ms delay | 600 ms | ease-out |
| Idle | Eyebrow and code-panel cursors | Blink loop | 1000 ms | ease, infinite |
| Page load, delayed | Hero insured-badge pseudo-element | Single pseudo-element animation after an 8000 ms delay | 1600 ms | cubic-bezier(0.3, 0, 0.3, 1) |
| Scroll into view | Scale statistic items | Blur-out, fade-in-up, and slide-up together, staggered 0/200/400/600 ms | 1500 ms | cubic-bezier(0.1, 0, 0.1, 1) |
| Scroll into view | Scale-section tail wrappers | Paired long reveal animations, staggered in 35 ms steps up to 1470 ms | 2000 ms | cubic-bezier(0.5, 0, 0.01, 1) |
| Scroll into view | Building-block product links and demo container | Reveal, staggered 0/80/160/240 ms on the links | 400 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Audience icon wrapper | Single icon reveal | 200 ms | ease |
| Hover | Navigation dropdown pane | Opacity fade | 160 ms | ease-out |
| Hover | Navigation dropdown shell | Width and height resize | 220 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Navigation dropdown shell | Transform and opacity settle | 120 ms | ease-out |
| Hover | Get-started menu panel | Transform and opacity open | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Get-started menu choices | Background-colour shift | 100 ms | ease-out |
| Hover | Get-started trigger button | Background-colour and box-shadow shift | 200 ms | ease |
| Hover | Announcement strip link | Filter shift | 200 ms | ease |
| Scroll | Sticky navigation header | Transform shift on scroll direction change | 300 ms | ease |
| Click | Building-block and audience tabs | Panel content swap | not recorded | not recorded |
| Idle | Recent-movements ticker | Vertical loop | not recorded | not recorded |

## Responsive
Breakpoints cluster at small-phone, tablet, and wide-desktop widths (roughly 640 px, 768 px, and 1112 px in the measured styles). On desktop the hero is two halves, statistics are four across, pillars three across, and story panels pair mock and text side by side. On tablet the hero stacks with the account card below the copy, statistics become two by two, and pillars stack. On mobile the navigation collapses to wordmark, "Get started", and a menu button opening a full-width link list; headline size drops sharply, buttons go full width, code panels scroll horizontally rather than wrapping, ledger rows keep amount and currency on one line, and the footer link groups stack in two side-by-side groups then one. Nothing may overflow horizontally at 390 px wide.

## What does not exist
No cookie or consent banner, no chat widget, no newsletter popup, no pricing table, no real sign-in or account-opening form, no live balances or real account numbers, no map, no video player beyond the labelled keynote link, no blog article list on this page, and no dark-mode toggle. The sandbox and sales actions are placeholder links only.

## Build
Build a single self-contained page with semantic landmarks: header with announcement strip and navigation, main with hero, statistics, stories, developer band, tabbed building blocks, audience grid, and closing call to action ("Start building today" with "Create an account" and "Start building in sandbox" actions), then a footer with wordmark, short legal line, and link groups headed "Products", "Developers", and "Company", plus a "Come and say hello" contact block using `hello@northledger.example`. Tabs are real buttons with selected state and keyboard support. All figures, names, and identifiers are the fictional ones specified here or clearly invented in the same style.

## Verify
Check at desktop and mobile widths: the announcement strip and sticky navigation behave, the hero card and code panel overlap without clipping, statistics align on hairlines, all four story panels and all four building-block tabs render with fictional data only, the audience paragraph swaps, no horizontal scrolling appears on mobile, every link points at a `.example` address, no real brand or customer name appears anywhere, motion matches the Motion Table where a duration is given, and reduced-motion shows everything statically in place.
