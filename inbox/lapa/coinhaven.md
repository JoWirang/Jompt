---
title: Lumeno — Research First, Then You Decide
sourceUrl: https://moneda.com/
siteType: Finance
author: agot
tags: investing app, artificial intelligence research, portfolio tools, approval flow, dark hero
---

# Lumeno — Research First, Then You Decide

## Role

You are a senior front-end engineer and motion designer building a single-page marketing homepage for a fictional investing application whose assistant researches listed companies, funds, commodities, and digital assets, explains every answer with citations, watches a portfolio, and prepares trades that the account holder must approve before anything is signed. You care about exact measured motion values, honest labelling of evidence, large confident display type, alternating light and dark editorial sections, and a calm financial product that never feels like a trading terminal or a casino.

## Goal

Build one self-contained page recreating the reference structure and behaviour: a slim fixed header with product, investing, accounts, plans, and company entries plus help, log in, language, and download actions; a dark full-viewport hero with a four-line display headline, one primary call to action, and a supporting paragraph; a light statement section; a three-column why section; a five-row question list; a portfolio comparison section with an illustrative chart placeholder; a three-step approval section; a referral band; a closing call to action with very large stacked words; and a dense multi-column footer with a long legal paragraph. All copy, names, figures, and links are invented for the fictional brand in the title. Media appears as labelled placeholder boxes, never as copied or hotlinked assets, and short looping product films are represented by animated placeholder panels with captions.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, product name, engine name, slogan, statistic, partner name, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every photograph, application screen, chart, logo mark, icon, flag, code image, and film. A placeholder states what belongs there, for example a phone screen placeholder, and keeps the aspect ratio, radius, and border treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example a support address at the example domain followed by more words. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere; a fee is a plain number such as nine beside its label.
- Motion values in section 8A are measured, not decorative guesses. Implement durations in milliseconds, delays, and easing curves as written. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus a rendered capture session that loaded, scrolled, and hovered the page and recorded the animations the browser actually started. There was no freehand live browsing session. Pill-fill hovers, hero word rises, and scroll-linked reveals were recorded rendered; the marquee, language menu, download dialog, and cookie banner are described from code and labelled accordingly. Scroll-driven animations report compressed durations in capture tooling, so their timing is specified by scroll range, not by clock time.
- Reduced motion is a first-class requirement. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.
- Financial honesty is part of the design. Calls to action open an invented download dialog or scroll to a section; they never attempt a real account opening, never collect credentials or payment details, and never imply a real brokerage exists behind the page. The legal paragraph must state plainly that the fictional product is not a bank, that returns are not guaranteed, and that values can fall as well as rise.

# Replica Specification

## §1 Palette and type

The page alternates between a pale mist light theme and a near-black dark theme, with one vivid sky accent reserved for highlights, chart lines, and the closing band. Use these exact values:

- Ink black: #101010, dark section background, primary text on light sections, and the primary button ground.
- Deep ink: #0E0E0E, display headline colour on light grounds.
- White: #FFFFFF, light page background and text on dark sections.
- Mist wash: #E4ECEE, secondary light background, pill fills, and soft section fields.
- Aurora wash: #E0EAEC, gradient partner to the mist wash in pale panels.
- Mistia line: #C7D7DA, hairline dividers, column rules, and card borders on light sections.
- Slate mist: #8AA5AA, secondary text and secondary background on dark sections.
- Deep slate: #5E7379, captions and muted labels on light grounds.
- Sky accent: #1ADDFF, accent section background, chart stroke, focus highlights, and small status marks.
- Pale sky: #76EBFF, gradient partner and hover tint beside the sky accent.
- Deep sky: #15B1CC, pressed and deepened accent states.
- Pale blue grey: #E1E6EA and #E4EBF3, chart grid washes and placeholder grounds.
- Hairline grey: #E2E2E2, footer rules and input outlines.
- Charcoal: #303030 and #222222, raised surfaces inside dark sections.
- Signal green: #008013 and signal red #DC2626, used only inside the illustrative chart placeholder for rising and falling marks, never for body text.

Typography pairs a geometric display family for headlines with a neutral humanist sans for interface text. Free alternatives with the same feel are Space Grotesk or Sora for display and Inter for interface text. Body copy is 16px, weight 500, line height 21.6px, in ink on light sections and white on dark sections. The hero headline uses the display family at weight 500, letter spacing minus five percent, line height 0.95, sized with a fluid clamp from 52px on a phone to 122px on a wide desktop. Section headlines use the display family at weight 500, letter spacing minus six percent, line height 0.95, about 52px on desktop with a maximum measure near fourteen characters so headlines wrap into short stacked lines. Large supporting paragraphs are about 20px, weight 500, line height 1.35, capped near forty characters per line. Navigation labels are 14px to 15px, weight 500. Eyebrows are 12px to 13px, uppercase, with widened tracking. Buttons are 15px to 16px, weight 500, sentence case, centred, with generous horizontal padding. Antialiased font smoothing is applied globally.

Spacing follows a wide editorial rhythm. The side gutter is 32px on desktop and about 20px on mobile. Sections breathe with 96px to 160px of vertical padding on desktop and 56px to 80px on mobile. Corners are small and printed rather than soft: buttons and pills use a 4px radius, cards and media placeholders use 4px to 8px, and only avatars and status dots are fully round. Depth comes from theme changes, hairlines, and mist fills rather than shadows; there are almost no drop shadows in the resting design. Dividers are one-pixel mistia lines, and three-column rows are separated by vertical hairlines that become horizontal rules when the columns stack.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, about 64px tall, transparent over the dark hero with white text, and it gains a solid ground once the page scrolls. The left side carries a simple wordmark placeholder for the fictional brand. Centre entries read Assistant, Invest, Accounts, Plans, and Company, each a pill-shaped link whose mist fill grows upward from the bottom edge on hover and keyboard focus, the fill behaviour recorded rendered and specified in section 8A. The Company entry opens a small dropdown listing About, Journal, Careers, and Contact. The right side carries Help, Log in, a language selector showing a two-letter code, and a Download button in white on ink or ink on white depending on the header ground. The language selector opens a menu of six invented language codes. On mobile the centre entries collapse behind a Menu button; opening it reveals a full-height panel with stacked large links, the company sub-entries, help and log in rows, the language choices, and a full-width download button. The download button opens a dialog described in section 9.

## §3 Dark hero

The hero fills the viewport on the ink black ground. A small eyebrow line sits above a four-line display headline in white, each line rising and scaling in sequence on load, with one word carrying a drawn underline stroke that sweeps across after the words settle; both behaviours are specified in section 8A from rendered capture and served code. Below the headline sits one primary button, a white pill with ink text inviting the visitor to try the assistant free, followed by a supporting paragraph of about twenty words explaining that the assistant reads filings and live prices, helps build a portfolio, and keeps watch over it, naming an invented research engine. A small looping film placeholder, about 140px square, sits beside or below the headline block showing an abstract rotating token illustration, muted, looping, and decorative. The hero content is left aligned inside the gutter, vertically centred, with the headline measure capped so each phrase holds its own line on desktop and wraps to two lines per phrase on a phone.

## §4 Statement and three-column why section

The first light section opens with a single large display statement, about 52px, capped near fourteen characters per line, saying in invented words that research, portfolio, and trading live in one place with an assistant that has read the filings before any purchase. A pill link with the upward mist fill invites the visitor to the why section, beside an uppercase eyebrow naming the three activities. Below, three columns separated by vertical mistia hairlines carry the headings Research you can check, Know what you own, and From question to trade, each followed by a short paragraph: answers cite the filing or data behind them; portfolios can be built with the assistant or brought from elsewhere and are watched for changes; and purchases of shares, funds, digital assets, and commodity funds happen in the same application. Each column is at least about 245px tall on desktop, with the heading at the top and the paragraph anchored lower, and the whole row reveals with the scroll-linked scale-and-fade specified in section 8A. On mobile the columns stack, the vertical rules become horizontal rules, and the minimum height is removed.

## §5 Question list

A light section headed What you can ask it presents five question rows, each row a large display question on the left and a one-line explanation on the right, separated by mistia hairlines. The invented questions cover what changed in the latest filing, how the market is doing today, how a company compares with its peers, help getting started with a paper portfolio, and the bull and bear case for a holding. Each row is a pill-like link whose mist fill grows from the bottom edge to full height on hover and focus over 300ms, the exact behaviour recorded rendered seventeen times across the header pills and these rows. A See plans button with the same fill sits below the list. Rows stack on mobile with the explanation under the question.

## §6 Portfolio comparison and approvals

A pale section headed See how your portfolio measures up pairs a paragraph about comparing a portfolio with broad indices, rebuilding past performance, measuring volatility, and checking the chosen risk level, with a wide illustrative chart placeholder. The chart placeholder shows a sky accent line over pale grid washes, small green and red marks, and a caption stating that the chart is illustrative and not a projection of returns. A Check my portfolio button sits beneath. This section contains the scroll-linked three-state panel: a track twice the viewport height with a sticky full-viewport panel inside, three stacked states cross-fading as the visitor scrolls through the track, each state showing a different chart treatment and caption. The state timing is scroll-driven and specified in section 8A; under reduced motion only the first state shows and the track collapses to natural height.

The approvals section, headed You stay in control, presents three steps in a row: It does the research, It proposes and you decide, and You sign with your passkey. Each step has a short paragraph and a small media placeholder; the passkey step uses a square looping film placeholder about 140px across showing an abstract fingerprint illustration. A How approvals work button with the pill fill sits above the steps. The message throughout is that the assistant can prepare a trade but can never sign one.

## §7 Referral, closing call to action, and footer

A sky accent band invites the visitor to invite friends and earn assistant credits, with one paragraph explaining that invited friends earn points that convert to credits, and an Invite friends button in ink on white. A small looping film placeholder of a trophy illustration, about 128px wide and 75px tall, decorates the band. The closing section returns to ink black with a giant stacked headline of four short lines, Start with, one, good, question, each line at the hero display size, followed by one sentence saying the application is free to download and a Download the application button. A wide looping film placeholder, full content width and about 284px tall, runs along the bottom of the closing section as an abstract landscape band. A marquee strip of invented capability words separated by dots may run above the footer, translating left by half its width over eighteen seconds in a linear loop, pausing under reduced motion.

The footer is dense and editorial. Nine columns carry the headings Assistant, Invest, Accounts, Security, Developers, Get started, Learn, Company, and Legal, each with four to seven invented links in 14px text, including entries for research, portfolio, memory, how it works, shares, funds, commodities, digital assets, account types, passkeys, approvals, recovery, scam protection, documentation, and interface guides. Below the columns sits a long legal paragraph in 12px slate text covering the not-a-bank statement, licensed partners, unguaranteed returns, past performance, deposit protection, falling values, and the boundary that the assistant acts only within the account holder approvals and gives no personalised advice. A cookie banner may appear at the bottom with one sentence about counting visits, a privacy link, and Decline and Accept buttons; it is described from code, not from rendered capture.

## §8A Motion specification

Every row names its trigger, element and property, from and to values, duration and delay in milliseconds, easing, scroll behaviour, library, reduced-motion fallback, and evidence source. The reference uses plain CSS animations, CSS scroll-driven animation timelines, and small interface scripts; no heavy motion library is required. A free alternative for every row is the same CSS, since all of it is native.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline words, opacity and scale, transform origin centre bottom | Opacity 0.01 and scale 0.9 to opacity 1 and scale 1 | 500ms, delay 50ms plus 60ms per word index, recorded delays 50ms, 110ms, 170ms | cubic-bezier(0.215, 0.61, 0.355, 1) from code; capture reported linear | Plays once on load, fill both | Words visible immediately, no rise | CDP rendered plus CSS-measured |
| 2 | Page load | Hero underline stroke, width | Width 0 to width 100 percent | 500ms, delay 350ms plus 280ms per stroke index | cubic-bezier(0.215, 0.61, 0.355, 1) | Plays once on load, fill both | Stroke shown complete | CSS-measured |
| 3 | Page load | Hero paragraph, opacity and scale | Opacity 0.01 and scale 0.9 to opacity 1 and scale 1 | 500ms, delay 500ms | cubic-bezier(0.215, 0.61, 0.355, 1) from code | Plays once on load, fill both | Paragraph visible immediately | CDP rendered plus CSS-measured |
| 4 | Page load | Hero call to action, opacity and scale | Opacity 0.01 and scale 0.9 to opacity 1 and scale 1 | 500ms, delay 650ms | cubic-bezier(0.215, 0.61, 0.355, 1) from code | Plays once on load, fill both | Button visible immediately | CDP rendered plus CSS-measured |
| 5 | Scroll into view | Section blocks marked for reveal, opacity and scale | Opacity 0 and scale 0.75 to opacity 1 and scale 1 | Scroll-driven, range entry to cover 25 percent; nominal 1000ms in code | cubic-bezier(0.16, 1, 0.3, 1) | Animation timeline bound to element view position, fill both | Blocks visible, no scale | CDP rendered plus CSS-measured |
| 6 | Page load | Load-marked blocks, opacity | Opacity 0.01 to opacity 1 | 600ms, delay 50ms plus 50ms per index | cubic-bezier(0.16, 1, 0.3, 1) | Plays once on load, fill both | Blocks visible immediately | CSS-measured |
| 7 | Hover or keyboard focus | Header pill and question row fill, height of an absolutely positioned mist layer anchored to the bottom | Height 0 to height 100 percent | 300ms, no delay, recorded seventeen times | cubic-bezier(0.16, 1, 0.3, 1) | None | Fill appears instantly on focus, hover fill may remain instant | CDP rendered |
| 8 | Hover | Primary and secondary buttons, background colour, border colour, and text colour | Resting theme colours to hover theme colours | 200ms, no delay | Default ease from code | None | Instant colour change | CSS-measured |
| 9 | Scroll through a double-height track | Three stacked portfolio states, opacity, inside a sticky full-viewport panel | State one opacity 1 until 29 percent then 0 by 32 percent; state two 0 until 32 percent, 1 from 35 to 63 percent, 0 by 66 percent; state three 0 until 66 percent, 1 from 69 percent | Scroll-driven across the contain range of the track; no clock duration | Linear | View timeline on the track, sticky panel, fill both | Only state one shown, track height auto, panel static | CDP rendered plus CSS-measured |
| 10 | Continuous | Marquee strip, translate | Translate 0 to translate minus 50 percent | 18000ms, infinite | Linear | Runs regardless of scroll | Marquee stopped, strip static | CSS-measured |
| 11 | Continuous | Looping film placeholders, internal illustration movement | Abstract token, fingerprint, trophy, and landscape loops | Each loop a few seconds, muted and decorative | Not applicable | Plays while in view, pauses off screen where practical | Static poster placeholder with caption | CDP rendered presence, code for attributes |
| 12 | Click | Download dialog and language menu, opacity and visibility | Hidden to visible | 300ms, no delay | cubic-bezier(0.16, 1, 0.3, 1) | Locks page scroll while the dialog is open | Instant appearance, focus still trapped | CSS-measured, dialog not opened in capture |

Capture artefacts excluded from the table: the scroll-driven reveal and state animations reported compressed clock durations near 25ms and 33ms in capture tooling because their timelines are scroll positions rather than time; those numbers are not implemented anywhere. The hero rise easing reported as linear by capture while served code names the power curve; the code value governs and the conflict is recorded in row 1.

## §9 Dialogs, menus, and states

The download dialog is a centred panel over a dimmed backdrop, headed Get the application, with a square code placeholder for scanning, a desktop download row naming notifications and biometric lock, and a share row. It closes with a close button, the escape key, or a backdrop click, traps focus while open, and returns focus to the button that opened it. The language menu and company dropdown open on click or hover for pointer users and on focus for keyboard users, close on escape or outside click, and never move page layout. The mobile menu panel slides or fades in over the page with its own close control. The cookie banner, when shown, sits above the footer, remembers the choice for the session only, and never blocks the download dialog. Buttons show a visible focus ring in the sky accent on dark grounds and ink on light grounds. Hover fills never hide text: the mist layer sits behind the label at all times.

## Responsive behaviour

Breakpoints follow the reference rhythm near 480px, 768px, 992px, 1280px, 1376px, and 1760px. Below 992px the header centre entries collapse into the menu, the three-column rows stack with horizontal hairlines, and question rows stack their explanations beneath the questions. Below 768px section padding tightens, the hero headline uses the small end of its clamp near 52px, and buttons stretch to comfortable touch height. At 390px wide the captured page showed no horizontal overflow, the body scroll height stayed near nine thousand seven hundred pixels, and every section remained reachable by ordinary scrolling. The sticky portfolio panel keeps its full-viewport height on mobile, with chart placeholders scaling to the gutter width. Footer columns wrap from nine across to three, then two, then one, keeping the legal paragraph full width at every size. Under a reduced-motion preference, hero words, paragraph, and button appear without rising, the underline is complete, reveal blocks are visible without scaling, the three-state panel shows only its first state with a collapsed track, the marquee stops, film placeholders become static posters, and dialogs appear instantly while keeping focus management.

## What does not exist

There is no pricing table on this page, only links toward plans. There is no live price ticker, no trading interface, no account dashboard, no search box, and no chat widget beyond a single ask-the-assistant footer entry. There are no testimonials, no star ratings, no press logos, and no frequently asked questions accordion. The chart is illustrative only and must never be wired to real or simulated live data. The download dialog contains no working store links, the language menu does not translate the page, and the cookie banner sets no real cookies. Nothing on the page collects an email address, a password, or payment details.

## Build order

Build the theme tokens and type scale first, then the fixed header with pill fills, the dark hero with word rises and underline draw, the statement and three-column section, the question list, the portfolio section with its sticky three-state track, the approvals steps, the referral band, the closing section with marquee, and the footer with legal paragraph. Add the download dialog, language menu, company dropdown, mobile menu, and cookie banner last, then wire reduced-motion behaviour across every row of section 8A and test keyboard focus order from header to footer.

## Verify

Check that hero words rise over 500ms with 60ms stagger from a 50ms base delay, the paragraph follows at 500ms, and the button at 650ms. Hover and tab through header pills and question rows and confirm the mist fill grows from the bottom over 300ms with the expo curve. Scroll slowly and confirm reveal blocks scale from 0.75 while fading across the entry range, and that the portfolio panel sticks while its three states cross-fade near the 29, 35, 63, and 69 percent marks. Confirm the marquee loops seamlessly over eighteen seconds. Resize to 390px and confirm no horizontal overflow, stacked columns, and a working menu. Enable reduced motion and confirm every fallback in section 8A. Finally, search the built page for any real brand name, currency symbol, or external asset address and confirm none exists outside this specification header.
