---
title: Alderline — Automated Trading, Built Calmly
sourceUrl: https://www.investcomposer.com/
siteType: Finance
author: tole
tags: automated trading, strategy builder, backtesting, brokerage, fintech landing
---

# Alderline — Automated Trading, Built Calmly

## Role

You are a senior front-end engineer and product designer building a single, polished marketing homepage for a fictional automated-trading platform. Semantic, accessible, responsive, and faithful to the layout, rhythm, colour blocking, and looping product vignettes below. Every name, person, figure, testimonial, price, and holding in this specification is fictional placeholder content invented for the build; do not substitute real companies, real tickers, real people, or real performance claims.

## Goal

Build one long scrolling homepage that sells one idea in sequence: describe a trading strategy in plain language, let software draft it, backtest it against a benchmark, then let it execute and rebalance automatically inside a brokerage account. The page should feel like a friendly consumer product rather than a terminal: warm off-white ground, near-black ink, big rounded grotesque headlines, saturated pink, blue, green, and amber accents, and a series of self-playing miniature product scenes — a chat that types a strategy into existence, holdings rows that pulse as they rebalance, a conditional logic tree that lights up branch by branch, a community table with a wandering cursor, and a backtest chart that draws itself.

## Rules

- One page only. Navigation items, calls to action, and footer links are inert placeholders pointing at `#` or at `.example` addresses such as `hello@alderline.example`; never link to a real service and never use a real-looking domain.
- All copy is the fictional copy supplied in this specification. Keep the tone plain and jargon-light; let each vignette carry the detail.
- Media is drawn, not photographed: every visual is a labelled placeholder box, an inline SVG chart, a CSS-drawn interface card, or a simple geometric avatar disc with initials. No external images, no stock photography, no embedded video.
- Colour comes only from the seven measured values in §1. Tints and shades are made by layering those colours at reduced opacity over the off-white or ink grounds, never by introducing new hues.
- No consent banner, cookie notice, age gate, newsletter modal, chat widget, or exit-intent overlay of any kind. The page opens directly on the announcement bar and hero.
- Motion is decorative and looping, never blocking: content is readable with animation disabled, and a reduced-motion preference stops every loop and leaves each vignette in its finished state.
- Numbers on the page are illustrative. Anywhere a return, volume, or fee figure appears, keep the small-print disclaimer that sits with it in this specification.

# Replica Specification

## §1 Palette and type

Palette — exactly these seven measured colours, used as flat fills and never as photographic gradients except where a soft blurred orb is specified:

- Warm off-white `#f6f2ee` — page ground, card faces on dark sections, text on ink.
- Near-black ink `#101516` — headlines, body text, dark grounds, footer.
- Signal pink `#f6609f` — primary accent: headline words, chart lines, cursor dots, one blurred orb.
- Trading blue `#1871da` — links, logic branches, benchmark lines.
- Growth green `#1ec072` — positive values, buy actions, check marks, logo bars on hover.
- Amber `#ffbb38` — stars, highlights, notification chips, shimmer text.
- Deep navy `#002e50` — deepest panel colour, retirement band and chart wells.

Type character: a tight, friendly grotesque sans for everything — display headlines with slightly condensed proportions, generous x-height, and tight letter-spacing at large sizes; a neutral humanist sans at small sizes for interface labels inside the vignettes; tabular figures wherever numbers line up in columns. Do not name or load a proprietary typeface; use a system grotesque stack and let weight and size do the work. Measured size ladder: display headlines step through roughly 64px, 56px, 44px, and 40px on desktop; section titles sit near 36–40px; card titles near 24–32px; body copy at 16–20px with a comfortable 1.5 line height; interface labels, table text, and small print at 12–14px. Headlines are sentence case, never all-caps, and often break across two or three short lines with one word or phrase recoloured in pink, green, or amber. Corner radii are small and consistent: 3px and 6px on interface cards, rows, and buttons, 20px on large feature panels, and fully round pills and discs for avatars, cursors, and orb shapes.

Layout rhythm: centred column, wide gutters, generous section padding, alternating off-white and ink/tinted grounds so each feature reads as a chapter. Most features pair a text block (eyebrow, headline, two sentences, one link) with an animated vignette card; a few reverse the order. Only the announcement bar, dark bands, and footer are edge-to-edge.

## §2 Announcement bar and header

A slim ink bar across the very top carries one centred line of small off-white text: “Running a small company? Open an Alderline Business Account today.” followed by an underlined “Learn more” placeholder link. Below it, a sticky header on the off-white ground: at left, the wordmark “Alderline” beside a small four-bar chart glyph whose bars rise left to right; centre navigation with four items — “Trade with AI”, “Business Accounts”, “Retirement”, “Pricing” — plus a “Resources” item with a chevron; at right, a plain “Log in” text link and a pill-shaped ink “Sign up” button with off-white text. On narrow screens the centre navigation collapses behind a “Menu” button that opens a simple stacked panel with the same items; the sign-up pill stays visible. Hovering the logo animates its bars and gradient slashes in a quick staggered pulse, green filling the bars and pink-to-amber sweeping the slashes (timings in §8A).

## §3 Hero — meet the platform

The hero is centred text on the off-white ground with two soft blurred orbs behind it, one pink and one blue, drifting slowly. A small pill eyebrow reads “Automated trading, no code required”. The headline is two stacked lines: “Meet” on the first line in ink, “Alderline” on the second, very large, with the final letters or an underline stroke picked out in pink. Under it, one sentence: “Build trading algorithms with AI, backtest them, then execute — all in one platform. No coding skills required.” Then a short bold tagline, “Trading. Built calmly.”, and a single large ink pill button, “Get started”, with a small arrow that slides on hover. Beneath the button, a row of three fictional proof statistics separated by hairlines: “$48B+ trading volume”, “21M+ orders executed”, “2.4M+ account rebalances”, each with the number large and the label small beneath. A muted “As seen on” strip follows: six labelled placeholder boxes with fictional publication names — “The Ledger Post”, “Market Weekly”, “Northbeam News”, “Capital Review”, “The Ticker”, “Fintech Daily” — in ink at reduced opacity. Below the text, a wide vignette card shows a miniature dashboard: a rising pink line over a blue benchmark, three holdings rows, and a green “Rebalanced” chip; four short bars in its corner grow in sequence on a loop.

## §4 AI-powered strategy creation

First feature chapter, text left, vignette right, on off-white with the pink and blue orbs returning at low opacity. Eyebrow: “Create with AI”. Headline: “AI-powered strategy creation”. Body: “Explain your goals, strategy, and risk concerns in natural language — our AI-assisted editor will draft the strategy for you.” A small-print line links to “important disclosures” as a placeholder. The vignette is a chat card: a user bubble asks, “I'd like a strategy that benefits from demand for harbour cranes and port logistics.” The assistant reply types itself in word by word — “Here's a strategy that focuses on companies involved in the building and servicing of port equipment:” — each word fading and rising in sequence. Below the reply, a performance table fades in with three fictional rows (Cumulative Return, Annualised Return, Sharpe Ratio) and two columns (Your AI-generated strategy, Benchmark), values in green and ink. Two line charts draw themselves across a small plot, pink for the strategy and blue for the benchmark. Under the table, a “Current holdings” list shows three fictional holdings with weight bars — “Harbourline Cranes 10%”, “North Pier Logistics 50%”, “Tidewater Systems 40%” — and a “New holdings” divider beneath. The whole scene loops: chat, table, chart draw, hold, reset.

## §5 More automation

Text right, vignette left. Headline: “More automation”. Body: “Alderline executes your trading strategy, making trades and rebalancing automatically — on schedule, without you watching a screen.” The vignette is a holdings card whose rows pulse one after another: each row's background flashes from pale grey to white while a small detail line and percentage fade in, hold, and fade out, staggered down the list, on a long calm loop. Above the card, three category chips float and bob gently at slightly different phases: “Long Term”, “Copy the Greats”, “Technology Focus”, with a fourth, “Ride the Momentum”, half-hidden at the card edge. A green check chip pops in with a blur-to-sharp scale whenever a rebalance completes.

## §6 Discover pre-built strategies

Headline: “Discover pre-built strategies”. Body: “Find strategies you can invest in right away, across purpose-driven categories like Long Term, Technology Focus, and Diversification.” The vignette is a tall card containing a vertical stack of strategy rows — name, one-line description, small sparkline, risk dots — that slowly scrolls upward inside its frame, pauses, eases back partway, and returns, like someone browsing. Rows are fictional (“Steady Harbour Dividend”, “Northern Grid Renewables”, “Quiet Compounders”, “Small-Cap Gardeners”) with pink, blue, green, or amber category tags; soft fades mask the card's top and bottom edges.

## §7 A portfolio that reacts to the market

Headline: “A portfolio that reacts to the market”. Body: “Don't get caught up in emotions and sensationalised headlines. Trade based on data and market movements.” The vignette is a logic tree drawn with connecting lines: a condition block expands open — “Is the 20-day cumulative return of the Broad Market Index higher than 2%?” — then two branches drop down, a green “Buy” branch leading to a fictional broad-market fund card and an ink “if not” branch leading to a fictional bond fund card. Asset cards slide in from the left and their action chips scale in from the right, branch by branch, while a vertical drop-line grows to connect them. The sequence holds with everything lit, then collapses and repeats.

## §8 Community

Headline: “Community”. Body: “See what others are creating with Alderline. Invest directly, make changes, or submit your own strategies to the community.” Two buttons sit under the text: “Publish to Community” (ink pill) and “Remix” (outlined pill). The vignette is a community table of four fictional strategy rows — “#STEADY The Steady Harbour: Rising Rates with a Volatility Switch”, “#BETA Beta Baller”, “#PATENT Top Patent Approvals, 2012–2019”, “#GARDEN The Patient Gardeners” — each with an author initial disc and a small return figure. A black cursor dot with a white ring travels down the rows, pausing and shrinking as if clicking; each row it visits flashes white, and on the last row a small action popover scales in with “Invest” and “Remix” options, nudges up, settles, and fades. A circular community icon beside the table rotates a half-turn, holds, and completes the turn on the same loop.

## §9 Brokerage, pricing, and retirement bands

Three stacked value bands, each a wide rounded panel. First, on ink: headline “Alderline is the brokerage”, body “Fully automated trading execution, end to end. Create and fund your account in the app.”, with three small floating chips labelled “Stocks”, “Funds”, and “Crypto” bobbing at staggered phases around a central ring motif — concentric circles expanding and fading like a radar, with an arrow glyph flipping through the middle. Second, split into two cards side by side: “No commissions on trades” with “Zero commissions, zero management fees.” and small print “Other fees may apply; see the full fee schedule.”; and “Transparent pricing” with “No subscription needed to start. Upgrade to Advanced or Pro for more automated strategies.” Third, on deep navy: “Tax-smart active trading in your retirement account”, two account chips (“Traditional retirement account”, “Roth-style retirement account”), a line “We'll cover your transfer fees (limits apply)”, and a “Learn more” link. A jewel-like star badge on the navy panel pulses gently, scaling up and back. Hovering the retirement panel makes its star shapes fade in sequence.

## §10 Start automating — plan summary

A centred chapter on off-white: headline “Start automating your trading today”, body “Automate your first strategy with no subscription cost, then upgrade as you grow. Starter, Advanced, and Pro plans all include automated trading, just at different scales. One plan covers trading in every account you open, including retirement accounts.” A single “See plans” pill button. Behind the text, faint diamond outlines with short horizontal line segments grow and shrink in width at staggered delays, like a quiet circuit pattern.

## §11 Customize and create

Headline: “Customize and Create”, with a small “scroll” hint and a thin progress line beside the chapter. Body: “Every strategy on Alderline is fully editable. Swap out assets, adjust programmatic logic, and tweak parameters. Use our no-code, visual editor to modify strategies or create your own from scratch.” Below, four numbered feature rows, each with a small vignette: “Apply weighting — Custom weight, inverse volatility, market cap, or balance equally.” with weight bars sliding; “If this, then that — Add conditionals to control the flow of logic.” reusing the logic-tree motif at small scale; “Sort, filter, select — Start with a pool of candidates and dynamically select those that meet your criteria.” with rows reordering; and “Learn and adapt — Backtest your strategy. Compare it to a benchmark or to another strategy. Learn from what you see. Tinker and try it out again. And again.” The backtest vignette shows a cursor dot moving to an “Add benchmark” control, benchmark chips fading in, a chart line drawing itself with a legend chip clipping open, and a historical-allocation strip visualising holdings shifting over time, captioned “The Historical Allocation Graph visualises movements in a strategy's holdings over time.” and “Model the value of your strategy — fees, slippage, and final value are calculated for you.” A closing row, “Share what you build — Share your strategy with others. They'll be able to test it and even invest in it.”, ends the chapter. A notification stack beside it shows three toast cards rising, holding, and fading while table rows shuffle upward.

## §12 Testimonials

Headline broken across three lines: “What / people / are / saying”, with “saying” recoloured. A loose masonry of quote cards on off-white, each with a fictional quote, a name, and an initial disc: “Alderline is by far the best product I've come across in a long time. It's an absolute gamechanger.” — Mara J.; “I've been doing this for 35 years and have never seen a tool like this. Not even my old terminal!” — Douglas T.; “It opens up to anyone the same level of tools that large quantitative funds hire armies of specialists to build internally.” — Priya S.; “It makes it ridiculously simple to create automated trading strategies.” — @harbourtrades; “Most automations require detailed spreadsheets and unique coding languages. That is not the case here.” — Leon K. One card carries an amber shimmer sweeping across its headline text. Under the grid, small print: “Third-party testimonials may not be representative of the experience of all clients and may not be indicative of future performance or success.” and a “Sign up” pill.

## §13 Frequently asked questions

Headline: “Frequently Asked Questions”, two lines. An accordion list of twelve fictional questions, each row separated by a hairline, with a chevron that rotates on open: “How do I open an Alderline account?”, “What types of brokerage accounts can I open?”, “Where will my assets be held?”, “Can I connect an external brokerage account?”, “What fees are associated with the plans?”, “Are there any other fees?”, “Can I transfer assets from another brokerage?*”, “How are my trades executed?”, “What security measures protect my account?”, “Can I use Alderline if I'm not based in this country?”, “How does the AI-driven trading work?”, “How can I contact customer support for help?” Each answer is two or three sentences of generic fictional explanation with placeholder links where a document is mentioned. Only one answer open at a time; opening animates height and opacity together.

## §14 About and team

Headline: “About Us”. Body: “Founded in 2021, our mission is to create investing software that feels fun, stimulating, and creative. We're proud to be leading a movement that makes sophisticated quantitative investing accessible to all. Join us!” A “Previously backed by” strip of labelled placeholder boxes with fictional backer names. Then a team grid: portrait placeholder discs with initials, name, and role — “Ben Alder, Founder”, “Ananda Vale, Co-founder”, “Ronny Lee, Co-founder”, “Mikael Strand, Design”, “Anja Kovac, Research”, “Vincent Roy, Engineering”, “Serhii March, Web”, “Joshua Feld, Web”, “J. B. Charbon, Backend”, “Alexander Berg, Mobile”, “Michael Liu, Marketing”, “Mike Warden, Chief Business Officer *”, “Nellie Wise, Brokerage Operations *”. Hovering a team card makes its detail line flicker twice, quickly. A footnote explains the asterisk in fictional terms: listed employees are associated with the fictional Alderline Technologies, except those marked *, who are registered with the fictional Alderline Securities.

## §15 Footer

An ink footer with the wordmark and chart glyph at top left, columns of placeholder links (Product, Company, Resources, Legal), and a contact line “hello@alderline.example”. Below, several paragraphs of small-print fictional disclosure at 12px in off-white at reduced opacity: securities products offered by a fictional registered broker-dealer, member of fictional self-regulatory bodies; accounts carried by a fictional clearing firm; investing involves risk, capital at risk, past performance is no guarantee of future results; examples are illustrative and not recommendations; options trading involves significant risk; the platform does not provide tax advice; a cash-sweep programme note; and links labelled “Terms of Service”, “Privacy Policy”, “Payment Agreement”, “Customer Relationship Summary”, and “Important legal disclosures”, all placeholders.

## §8A Motion Table

Motion is looping CSS vignettes that pause off-screen and resume in view; no scroll-jacking or pinned sequence. Timings are measured; anything unmeasured is not recorded — do not invent it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / in view | Hero strategy bars (four blocks) | Width grows to full, holds, collapses; staggered by block | 5000ms loop, delays 0 / 500 / 1000 / 1500ms | cubic-bezier(0, 0.9, 0.4, 1) |
| In view | Radar rings behind brokerage arrow | Six concentric rings expand about 20px and fade, staggered inward | 3000ms loop, delays 1000 / 800 / 600 / 400 / 200 / 0ms | ease-in-out |
| In view | Arrow glyph in rings | Slides right, blurs, flips, re-enters from left | 2000ms loop (2500ms in business variant) | not recorded |
| In view | Holdings rows (automation) | Row background pulses pale; detail and percent fade in, hold, fade out, staggered per row | 10000ms loop, delay 400ms + 150ms per row | ease-in-out |
| In view | Discover strategy rows | Stack translates up, pauses, eases back, returns | 10000ms loop, 3000ms delay | cubic-bezier(0.42, 0, 0.34, 1.26) |
| In view | Logic tree condition and branches | Condition expands, drop-line grows, asset cards slide in, action chips scale in, hold, collapse | 8000ms loop | cubic-bezier(0.59, 0, 0.36, 1.13) for condition; cubic-bezier(0.36, 0.17, 0.18, 1.71) for assets |
| In view | Community table and cursor | Cursor dot travels down rows, clicks; rows flash; action popover scales in and nudges | 10000ms loop | cubic-bezier(0.36, 0.17, 0.18, 1.71) for popover |
| In view | Community icon | Rotates 180 degrees, holds, completes 360 degrees | 10000ms loop | ease-in-out |
| In view | AI chat reply | Assistant bubble grows open; words fade and rise one by one | 10000ms loop | ease-in-out |
| In view | AI performance table and charts | Table widens in; two chart lines draw via stroke offset; card shadow deepens as panel scales from 0.97 to 1 | 10000ms loop | cubic-bezier(0.12, 0.33, 0.45, 1.48) for panel |
| In view | Blurred orbs behind AI section | Two orbs drift around a slow rectangular path | 10000ms loop | not recorded |
| In view | Backtest vignette | Cursor moves and clicks; benchmark chips fade up; chart line draws; legend clips open | 10000ms loop | cubic-bezier(0.36, 0.17, 0.18, 1.71) for chips; ease-in-out for line |
| In view | Notification toasts and table rows | Three toasts rise, hold, fade in sequence; rows shuffle upward | 10000ms loop | ease-in-out |
| In view | Floating category chips | Bob up 4px with blur clearing, hold, sink back; staggered phases | 4000ms loop, delays 0 / 150 / 250ms | cubic-bezier(0.36, 0.17, 0.18, 1.71) |
| In view | Diamond line pattern | Short line segments grow to set widths, hold, collapse; staggered | 5000ms loop, delays 500–2200ms | cubic-bezier(0, 0.9, 0.4, 1) |
| In view | Retirement star badge | Scales 1 to 1.2 and back | 4000ms loop | ease-in-out |
| Hover | Logo bars and slashes | Bars squash and refill green; slashes shift and fill pink to amber, staggered | 500ms, delays 0–550ms | cubic-bezier(0.075, 0.82, 0.165, 1) |
| Hover | Team card detail | Opacity flickers twice | 200ms × 2 | not recorded |
| Hover | Buttons, links, cards | Background, colour, opacity, and transform transitions | 150–500ms (200ms opacity and 150–200ms background most common; 500ms on logo-adjacent fills) | not recorded |
| Click | FAQ accordion | Height and opacity open and close | 300ms | cubic-bezier(0.87, 0, 0.13, 1) |
| Click | Header dropdown | Fades in dropping 4px | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Ambient | Shimmer headline text | Amber gradient sweeps across clipped text | 2500ms loop | linear |
| Ambient | Ping dot / spinner (interface only) | Expanding fade ring; rotation | 1000ms loop | cubic-bezier(0, 0, 0.2, 1) / linear |
| Scroll reveal | Section entrances generally | not recorded — sections are present on scroll; vignette loops start when in view | not recorded | not recorded |

## Responsive

Measured breakpoints cluster at 479px, 767px, 991px, and 1440px, with utility steps at 640px, 768px, 1024px, 1280px, and 1536px. Behaviour to build: above 1440px the column stops widening and gutters grow; between 992px and 1440px feature sections keep their two-column text-plus-vignette split with the vignette slightly narrower; at 991px and below the split stacks — headline and body first, vignette card full width beneath — and the testimonial masonry becomes two columns; at 767px and below the header navigation collapses behind the Menu button, hero statistics wrap to a single column of three, the press strip wraps to two rows, and display type steps down toward 40px; at 479px and below vignette cards use tighter padding, table text stays at 12px, and the footer link columns stack. Vignette internals scale down rather than reflow: logic-tree branch cards shrink, the community table keeps four rows, and chart plots keep their aspect ratio. Observed at desktop and mobile widths; intermediate widths are interpolated from measured breakpoints, not separately verified.

## What does not exist

No pricing table, checkout, sign-up form, login form, or account dashboard on this page — every call to action is a placeholder. No live prices, tickers, order book, or real chart data; every chart is a drawn line with fictional values. No video, no photography, no press logos as images, no app-store badges, no social feed embed, and no map. No consent or cookie banner, no modal of any kind, and no sticky bottom bar. No dark-mode toggle: the alternation of off-white, ink, and navy sections is fixed. No blog index, careers list, or help centre beyond the FAQ accordion and footer links.

## Build

Single static page, semantic landmarks, one section per chapter. CSS custom properties hold the seven colours, radius steps, and loop durations. Each vignette is a self-contained keyframed component, paused until an intersection observer marks its section in view. Charts are inline SVG stroke-draw paths; the logic tree is positioned cards over an SVG connector layer; the community cursor follows keyframed waypoints. Reduced motion disables loops and shows final states. JavaScript only for accordion, mobile menu, and the in-view observer; links are `#` placeholders except the `.example` contact.

## Verify

Confirm section order matches this specification, only the seven colours appear as flat fills, every name/figure/holding is fictional, no real brand, ticker, regulator, or domain is named, and no consent banner or modal exists. Scroll at desktop and mobile widths: vignette loops start in view, pause off-screen, and match §8A; FAQ opens one answer at a time in 300ms; mobile menu and logo hover work. With reduced motion, all content shows in final state. Tab through: focus order follows visual order with visible focus rings.
