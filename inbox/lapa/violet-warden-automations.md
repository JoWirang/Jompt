---
title: Violet Warden — Guard and Automate Your On-Chain Positions
sourceUrl: https://avaprotocol.org/
siteType: Tech & SaaS
author: tole
tags: automation, wallet-guardian, chat-assistant, dark-landing, fintech
---
# Violet Warden — Guard and Automate Your On-Chain Positions

## Role
You are a senior front-end builder recreating a single-page marketing site for a fictional on-chain automation assistant. Build a polished, static, responsive landing page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the mobile menu, the example tabs, the three-step selector, the community "show more" reveal, and the FAQ accordion. Do not use a framework, a build step, external fonts, external images, analytics, a backend, a real wallet connection, or any real messaging, lending, exchange, or blockchain service.

## Goal
Present Violet Warden as a calm guardian that watches a person's on-chain positions, suggests useful actions, and carries out approved routine jobs while the owner is away. Within the first screen a visitor should understand three things: they can start read-only with a public wallet address, they approve every permission before anything runs, and ongoing jobs only ever touch a separate funded automation wallet. The mood is dark, quiet, and precise rather than loud or speculative: near-black ground, soft charcoal cards, hairline pale borders, white headings, muted grey body copy, and a restrained violet accent used for the primary action, small highlights, and gradient text. Every name, person, handle, amount, quotation, link, and claim in this specification is fictional and must be used as written or replaced only with equally fictional material.

## Rules
- Build one page only. Navigation and footer items may point to in-page anchors or to fictional `.example` addresses; they must never open a real service, a real chat application, a real wallet, or a real exchange.
- Use labelled placeholder boxes for every logo, avatar, icon, phone mock, chat screenshot, dashboard preview, and decorative glow. A placeholder is a visible box with a short label such as "Placeholder: chat conversation preview"; never hot-link media and never leave an empty image frame.
- Do not add a cookie banner, consent dialog, chat widget, newsletter pop-up, countdown, fake notification, price ticker, or social-proof toast. Nothing auto-opens on load, on scroll, on exit intent, or after a timer.
- Keep the fictional brand name Violet Warden throughout. Do not introduce real companies, real protocols, real messaging products, real social networks, real tokens, or real people anywhere in copy, alt text, comments, or accessible names.
- Links use `https://violetwarden.example/` paths and email uses `hello@violetwarden.example`. Primary calls to action link to `https://violetwarden.example/start`; the web-app call to action links to `https://violetwarden.example/app`.
- Motion must match the measured timings in §8A. Where a timing is marked "not recorded", do not invent a duration; either omit that motion or make the state change immediate.
- Respect `prefers-reduced-motion`: entrance rises and fades become immediate, staggered delays are removed, and hover and menu changes happen without travel.
- Keep focus visible with a clear violet outline offset from the element. Tabs, the step selector, the show-more control, the mobile menu, and the FAQ must all work by keyboard with correct selected and expanded states.
- Copy must stay short, concrete, and honest about limits. Never promise profit, safety, or that a position cannot be liquidated; say what is watched, what is approved, and what can be paused or revoked.
- Amounts are illustrative only. Use the fictional amounts given below, label example jobs and results as examples, and never present them as live balances or executed transactions.

# Replica Specification

## §1 Palette and type
Use only these measured colours, plus ordinary black and white described in words where a neutral is unavoidable:
- Page ground: `#121212` — the near-black background of the whole page and header.
- Card charcoal: `#141414` — the fill of the large rounded cards and panels, barely lighter than the ground.
- Border grey: `#272727` — hairline card borders and dividers, often at reduced opacity over the ground.
- Violet action: `#802cfd` — primary buttons, selected states, focus accents, and the deep end of the headline gradient.
- Lilac highlight: `#bc90fe` — gradient text, small dots, eyebrow accents, and the light end of decorative glows.
- Success green: `#51cf66` — the single "Active" status pill and tiny positive ticks; use it sparingly.
- Muted grey text: `#a3a3a3` — body copy, captions, secondary labels, and footer links.




Type by character: bold geometric-humanist sans headings, neutral sans body (regular/medium, semibold for labels). Hero about 68/80 px desktop, 32/40 px phone; section headings 40/52 px desktop, 24/32 px phone; card titles 18–20 px; body 14–16 px; captions 12–14 px; smallest legal line about 10 px; buttons 14–16 px medium. Eyebrows are small, medium, sentence case in lilac or muted grey. Layout: centred container, section margins about 64 px on phones rising to 96–128 px wide; cards 16 px radius, inset rows 8–12 px, pills and primary buttons fully rounded; card padding 20–24 px; one-pixel hairline borders.

## §2 Header
A slim header sits at the top on the page ground, about 80 pixels tall including its vertical padding, with three zones. Left: a small placeholder logo box labelled "Placeholder: Violet Warden shield logo", roughly 26 pixels tall, beside the wordmark "Violet Warden" in white semibold. Centre: two quiet text links, "Guardian" and "Docs", in muted grey turning white on hover. Right: a fully rounded violet primary button reading "Try in chat" with white text.

Header and navigation links fade their opacity on hover over 150 ms with a standard ease curve; the primary button cross-fades opacity and background colour over 250 ms with ease, and dims slightly while pressed. On narrow screens the centre links and the right button collapse behind a hamburger control at the right, labelled for assistive technology as "open navigation menu". Tapping it opens a full-width sheet anchored to the bottom of the viewport, listing Guardian, Docs, and a full-width violet "Try in chat" button in large tap targets; the sheet itself fades and settles over 200 ms ease-in-out, and the hamburger's two bars rotate into a close mark with a 150 ms transform using the same standard ease curve. Closing returns focus to the hamburger. It closes on Escape.

## §3 Hero
The hero is centred text on the page ground with a soft violet glow placeholder behind and below the copy, kept at low opacity so text contrast never suffers. The headline reads "Protect and automate your on-chain positions" on the first line and "Working while you're away" as a second, quieter line, with one key word — "automate" — carrying the violet-to-lilac gradient. The lead paragraph reads: "Violet Warden suggests actions based on your portfolio and acts only within limits you set." A fully rounded violet button below reads "Try in chat" and links to `https://violetwarden.example/start`. Under it, a small muted reassurance line reads "Start read-only with a wallet address. No connection or deposit."

Beneath the copy sits a wide product panel: a charcoal card with a 16-pixel radius and hairline border containing a labelled placeholder box, "Placeholder: guardian dashboard preview", drawn abstractly with divs rather than faked as a screenshot — a left column of three position rows with small status dots, a centre column with a health gauge arc and a threshold marker, and a right column with two queued job rows. Two small floating elements overlap the panel's top edge: a green-tinted status pill reading "Active" with a success-green dot, and a small white card reading "Debt repaid — 240 Lumen Dollars" with a tiny tick placeholder. These are illustrative, so caption the panel in small muted text: "Illustrative jobs and results. Ongoing automation needs funds and an approved permission."

Entrance motion is measured and specific. The status pill rises and fades in over 300 ms ease-out after a 700 ms delay. The white result card follows over 350 ms ease-out after a 900 ms delay. Two tiny decorative dots on the panel's edge fade in over 300 ms ease-out, one after about 200 ms and its pair after about 600 ms, repeating the pattern once more at roughly 450 ms and 850 ms for a second pair.

## §4 Put it to work — three job cards
Section eyebrow: "Put Violet Warden to work". Heading: "Your positions need attention" followed by "Let Violet Warden handle the routine" as the second line. Lead copy: "Automate a repayment, schedule a swap, or start with a wallet scan." Below, three equal charcoal cards in a row on desktop, stacking on phones. Each card is a whole-card link to a fictional `.example` path, with a small icon placeholder at the top, a bold title, two lines of muted copy, and a quiet arrow or "Start" label at the bottom. Hover lightens the card fill from card charcoal toward the raised panel and brightens the border; that colour change uses the general 250 ms ease, and any lift or shadow change is not recorded, so do not add a lift.

The three cards, in order:
1. "Put a lending repayment rule to work" — "Check your health factor every hour. Repay a set amount when it falls below your threshold."
2. "Trade on a swap venue every day" — "Buy a small amount of the network coin with stable tokens every day, without needing to be online."
3. "Not ready to automate? Scan a wallet" — "Paste any address in chat. Violet Warden flags risky approvals, suspicious tokens, and loan health, then suggests what to watch."

Cards enter on scroll with a rise and fade of 400 ms ease-out, staggered by about 50 ms per card from the first to the last, with the whole group also observed entering after longer delays up to about 400 ms when it first crosses the viewport — implement a single clean stagger and do not replay it on every scroll pass. Section headings in this and later sections enter over 450 ms ease-out with no delay.

## §5 How it works — example tabs and three steps
Eyebrow: "How Violet Warden works". Heading: "Give Violet Warden the job" with the second line "It follows through while you're away". Lead: "Violet Warden suggests the job. You approve its permission. Violet Warden handles the execution." Under the lead, a row of three example tabs labelled "Lending", "Swaps", and "Payments", rendered as quiet pills; the selected pill takes the raised-panel fill and white text, the others stay muted. Tab switching swaps the example panel below; the swap itself is immediate because no tab-panel fade timing was recorded, so do not invent one.

The default "Lending" example panel is a wide charcoal card split into a conversation side and a job side. The conversation side shows one user bubble: "If my lending health factor drops below 1.5, repay 240 Lumen Dollars of my debt." The job side shows an "Example job" card titled "Lending repayment" with the green "Active" pill, then three labelled rows: "When — Health factor below 1.5, checked hourly"; "Action — Repay 240 Lumen Dollars on your lending position"; "From — Violet Warden automation wallet". Beside or below it, an "Example result" card reads "Debt repaid — 240 Lumen Dollars — On your lending position". The "Swaps" example replaces the bubble with "Buy 25 Lumen Dollars of network coin every morning at nine" and the rows with a daily schedule, a small fixed amount, and the same automation-wallet source; its result card reads "Swap completed — 25 Lumen Dollars". The "Payments" example uses the bubble "Send 60 Lumen Dollars to the studio wallet on the first of each month" with monthly rows and a result card reading "Payment sent — 60 Lumen Dollars". Keep every figure fictional and keep the caption "Illustrative jobs and results. Ongoing automation needs funds and an approved permission." visible under the panel.

Under the panel, a three-step selector lists "1 — Tell Violet Warden the job", "2 — Review and enable it", and "3 — Review the result" as three columns on desktop and a stacked list on phones; selecting a step highlights its number in violet and emphasises the matching part of the panel with a border change only. The panel's internal rows enter with a measured stagger: the small label chip over 250 ms ease-out, the header row after about 50 ms, and the three detail rows after about 100, 150, and 200 ms, each 250 ms ease-out. The wider panel container enters over 350 ms ease-out after about 250 ms, and a second related block over 350 ms after about 500 ms.

## §6 Inside chat
Eyebrow: "Inside chat". Heading: "See Violet Warden in chat". Lead: "Watch a recorded Violet Warden conversation in a messaging app." The layout pairs copy on one side with a tall phone-frame placeholder on the other, labelled "Placeholder: recorded chat conversation", its frame in raised panel grey with a 24-pixel radius and a dark fade at the bottom edge. Inside the placeholder, draw abstract chat bubbles with divs: a short user bubble, a longer assistant bubble with two small buttons, and a result row with a green tick. Supporting copy reads: "Violet Warden watches your lending health factor and warns you before liquidation risk gets serious." Then a sub-heading, "Start with your lending position", a quoted prompt in a raised-panel chip — "Watch my lending health factor." — and the line "Start read-only. Add a repayment rule when you're ready." A violet "Try in chat" button closes the section. The copy block enters over 350 ms ease-out; any phone-frame tilt, parallax, or scroll-linked movement is not recorded, so keep the frame static. On phones the frame stacks below the copy at a comfortable width and never overflows.

## §7 Permissions and control
Eyebrow: "Permissions & control". Heading: "Review the permission" with the second line "Then put Violet Warden to work". Lead: "Sign each transaction yourself, or authorise ongoing jobs from a Violet Warden automation wallet." Below, three charcoal cards in a row on desktop, stacked on phones, each with an icon placeholder, a small eyebrow, a bold title, and two or three lines of muted copy:
1. Eyebrow "Transparency", title "Every action is visible" — "See each step in the chat, review every job run in the web app, and verify on-chain actions on a block explorer."
2. Eyebrow "Security", title "Non-custodial by design" — "You hold your wallet keys. Ongoing jobs run from an automation wallet you fund and can only use what you put in it."
3. Eyebrow "Control", title "You decide how Violet Warden acts" — "Sign each transaction yourself, or authorise ongoing jobs. Review runs, pause a job, revoke its permission, or withdraw."

These three cards enter over 400 ms ease-out with delays of about 0, 100, and 200 ms from first to last.

## §8 What it can and can't do — Manual versus Auto
Heading: "What Violet Warden can and can't do". Two large side-by-side panels on desktop, stacked on phones. The left panel is headed "Manual" with the sub-line "You sign each action" and copy: "Violet Warden prepares each transaction. You review and sign it in your own wallet. Violet Warden never holds your wallet's private keys." Inside it, an example chip reads "Repay 240 Lumen Dollars on my lending loan", followed by three rows: "Prepared by — Violet Warden", "Sent from — Your wallet", "Signed by — You". The right panel is headed "Auto · optional" with the sub-line "You approve ongoing access" and copy: "Fund a Violet Warden automation wallet and sign its permission. Enabled jobs then run without asking each time, using only what's in that wallet." Its example chip reads "Repay my lending loan if my health factor drops below 1.5", followed by rows: "Sent from — Your Violet Warden automation wallet", "Spending limit — None by default", "Expires — After 365 days". A short "Auto can't" list follows with three plain items: "Touch funds outside your automation wallet", "Call contracts outside its permission", and "Act after the permission expires or expand its own permission".

Under both panels, a full-width muted paragraph in small text carries the honest caveat, fictionalised but complete: "Your own wallet stays in your control. Violet Warden can only use what you put in your automation wallet, and you can withdraw it or pause at any time. The standard permission has no practical spending limit and does not cap losses. On the web you can choose a narrower permission with a spending limit on one token instead, or revoke access at any time."

## §9 Community wall
Eyebrow: "From the community". Heading: "What on-chain users are saying". A masonry-style wall of small charcoal quote cards, three columns on desktop, two on tablet, one on phones. Each card shows a circular avatar placeholder, a fictional display name in semibold white, a fictional handle in muted grey prefixed with @, and a short quotation in 14-pixel muted-white text. The first eight cards are visible; a centred quiet button below reads "Show 6 more" and reveals the remaining six cards, then changes to "Show fewer". Reveal timing is not recorded; cards appear immediately and the button keeps focus.

Use these fictional quotations, in order: "I used to check my wallet constantly. Refreshing, switching tabs, making sure nothing came in or went out. It adds up, and I don't like the stress." — Mara Ellison, @mara_watches. "If wallets are mobile, automations should be too. Good to see the tooling catching up with how people actually use this stuff." — Theo Lindqvist, @theo_onchain. "Set it once, stop babysitting wallets." — Priya Nair, @priya_builds. "Testing the guardian workflow this week — still early, but the automation flow itself is seriously impressive." — June Okafor, @june_ops. "Finally, mobile gets the love." — Sam Reyes, @sam_swaps. "It handles multiple payments in one flow, which is clean. Doing it one by one every time is pretty annoying." — Alex Moreau, @alex_flows. "The real value here is psychological as much as technical. Users stop second-guessing every step." — Noor Haddad, @noor_notes. "Simulation before deployment is a feature users will appreciate." — Felix Braun, @felix_checks. Then the hidden six: "I do not miss the late-night tab refreshing at all." — Ivy Chen, @ivy_ledger. "Wallet ops from a beach chair season." — Marco Ruiz, @marco_roams. "Mobile automation just levelled up. The studio view on the go is a total win." — Grace Adeyemi, @grace_ships. "This is how on-chain tools should be used — not just trading, but simplifying real tasks." — Tom Becker, @tom_tinkers. "Finally, no need to open my laptop for this." — Lena Fischer, @lena_light. "Focusing on correctness over hype is the right approach. If it fails once, trust is gone." — David Osei, @david_audits.

## §10 Web app panel
Eyebrow: "Violet Warden on the web". Heading: "See what's running" with the second line "Decide what happens next". Lead: "Review runs, sign transactions, and manage jobs and permissions." A wide charcoal panel below holds a labelled placeholder, "Placeholder: web app job list preview", drawn abstractly: a top bar with three window dots, a left rail of four nav rows, and a main area with three job rows showing a name, a schedule, a status pill, and a pause control. One row's status pill is green and reads "Active"; the others read "Paused" and "Scheduled" in muted grey. A violet button under or beside the panel reads "Open web app" and links to `https://violetwarden.example/app`. The panel enters over 350 ms ease-out after about 500 ms when it first appears; any row hover beyond the general 250 ms colour change is not recorded.

## §11 FAQ accordion
Eyebrow: "FAQ". Heading: "Common questions before you start". Eight questions in a single centred column, each a full-width row with the question in semibold white, a plus/minus indicator at the right, and a hairline divider in border grey. Only one answer opens at a time. The answer region's height and opacity transition is not separately recorded for this page, so use the measured general pattern only where it applies — the indicator rotates with a 150 ms transform on the standard ease curve, matching the menu bars — and let the answer appear without an invented long slide. Answers are two or three plain sentences each, in muted grey.

Questions and answer gist:
1. "What can I put Violet Warden to work on?" — repayment rules, scheduled swaps, recurring payments, and read-only wallet scans.
2. "Will my jobs keep running when I close the chat?" — yes, approved ongoing jobs run from the automation wallet; results are reported back in chat and the web app.
3. "How much access does Violet Warden get to my wallet?" — none by default; read-only first, manual signing next, and ongoing access only inside a separate funded wallet.
4. "Do I need to connect a wallet to try Violet Warden?" — no; a public address is enough for a scan and for watching a position.
5. "What does it cost?" — fictional pricing stated plainly, for example a small monthly fee after a free read-only start, with network fees paid from the automation wallet.
6. "Which networks and venues can Violet Warden use?" — a short fictional list described generically as major lending and swap venues, with no real names.
7. "Do I need to code or build my own runner?" — no; jobs are described in plain words in chat and reviewed before enabling.
8. "How do I stop an operation?" — pause the job, revoke its permission, or withdraw from the automation wallet at any time.

## §12 Closing call to action and footer
Closing section, centred: heading "Give Violet Warden your first on-chain job" at about 32 pixels, lead "Start with a lending watch, a repayment rule, or a scheduled swap.", and a violet "Try in chat" button linking to `https://violetwarden.example/start`, with the small reassurance line "Start read-only. Add automation when you're ready." A soft violet glow placeholder sits behind the heading at low opacity, static like the hero glow.

Footer on the page ground with a hairline top border. Left: logo placeholder, wordmark, and the line "Violet Warden is non-custodial software. Nothing on this site is financial advice." Centre columns: "Product" with Guardian, Web app, Docs; "Company" with Home, About, Blog, Contact; "Legal" with Privacy, Chat Bot Privacy, Community Bot Privacy, Community Bot Terms, Privacy choices. All links point to `https://violetwarden.example/` paths. Right: a row of circular social placeholder boxes labelled "Placeholder: social icon" with generic accessible names, plus the email `hello@violetwarden.example`. Footer links fade opacity over 150 ms on the standard ease curve, matching the header. Bottom row: "© 2026 Violet Warden. All rights reserved."

## §8A Motion Table
Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as not recorded and must not be given an invented duration. Press-ripple artifacts from the component library and zero-duration placeholder animations are excluded from this table and must not be recreated as design features.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Hero "Active" status pill, on load | Rise and fade in, after 700 ms delay | 300 ms | ease-out | Rendered, both viewports |
| Hero white result card, on load | Rise and fade in, after 900 ms delay | 350 ms | ease-out | Rendered, both viewports |
| Hero panel edge dots, on load | Fade in, delays about 200/600 ms and 450/850 ms | 300 ms | ease-out | Rendered, both viewports |
| Section heading blocks, on scroll into view | Rise and fade in | 450 ms | ease-out | Rendered, both viewports |
| Job and community cards, on scroll into view | Rise and fade in, staggered about 50 ms apart, group delays up to about 400 ms | 400 ms | ease-out | Rendered, both viewports |
| Permission cards, on scroll into view | Rise and fade in, delays about 0/100/200 ms | 400 ms | ease-out | Rendered, both viewports |
| Example panel container, on scroll into view | Rise and fade in, after about 250 ms delay | 350 ms | ease-out | Rendered, both viewports |
| Secondary panel block, on scroll into view | Rise and fade in, after about 500 ms delay | 350 ms | ease-out | Rendered, both viewports |
| Example label chip and detail rows, on scroll into view | Fade/rise, delays about 0/50/100/150/200 ms | 250 ms | ease-out | Rendered, both viewports |
| Chat copy block, on scroll into view | Rise and fade in | 350 ms | ease-out | Rendered, both viewports |
| Header, nav, and footer links, on hover | Opacity change | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, both viewports |
| Primary buttons, on hover and press | Opacity and background-colour change | 250 ms | ease | Rendered, desktop |
| Mobile menu sheet, on open | Fade and settle | 200 ms | ease-in-out | Rendered, mobile |
| Hamburger bars, on toggle | Transform rotation into close mark | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, mobile |
| General colour transitions in stylesheet | Colour, background, and border change | 150–250 ms | ease / cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Example tab panel swap, on select | Panel content change | not recorded | not recorded | Not observed; swap immediately |
| Step selector emphasis, on select | Border/highlight change | not recorded | not recorded | Not observed; change immediately |
| Community "show more" reveal | Additional cards appear | not recorded | not recorded | Not observed; reveal immediately |
| FAQ answer open and close | Height and opacity change | not recorded | not recorded | Not observed; no invented slide |
| Card hover lift or shadow | Transform or shadow change | not recorded | not recorded | Not observed; colour change only |
| Hero glow and phone frame | Parallax, tilt, or pulse | not recorded | not recorded | Not observed; keep static |
| Chat simulation | Typing dots or message playback | not recorded | not recorded | Does not exist; static bubbles only |
| Header scroll state | Background or border change | not recorded | not recorded | Not observed; immediate if added |

No loader, spinner, skeleton screen, or consent artifact is part of the design.

## Responsive
Two rendered viewports anchor this specification: a wide desktop around 1440×900 and a narrow phone around 390×844, with the phone page substantially taller because every grid stacks.

Desktop: three cards across, split example panel, Manual/Auto side by side, community in three columns. Phone: single column, 32 px hero, 24 px section headings, hamburger bottom-sheet menu, stacked cards and panels, community in one column, footer stacked. The floating hero card stays inside the panel edge; nothing scrolls horizontally at 390 px. Entrance timings are identical on both viewports.

## What does not exist
There is no pricing table, no monthly/annual toggle, no token sale or token price, no yield or returns chart, no live balance or wallet-connect button, no network switcher, no logo wall, no star-rating row, no testimonial carousel, no blog grid on this page, no newsletter form, no chat widget, no cookie or consent banner, no light mode, no language switcher, no search box, and no real screenshot or recorded video. Do not invent any of these to fill space. There is also no parallax, cursor follower, magnetic button, page-transition effect, typing simulation, or looping ambient animation; the page's character comes from the dark ground, the violet accent, the floating example cards, and the calm staggered entrances.

## Build
Single HTML file with embedded CSS and a small script, or three plain files; no build step. Structure: header, hero, job cards, tabs/steps, inside chat, permissions, Manual/Auto, community, web app, FAQ, closing call to action, footer, mobile menu sheet. CSS custom properties for the seven palette colours; placeholders drawn with divs/inline SVG, decorative pieces aria-hidden. Script: menu with Escape/focus return, tabs with arrow keys, step emphasis, show-more toggle, one-open FAQ, one-time entrance observation with measured timings and visible fallback. All links use `https://violetwarden.example/`; only email is `hello@violetwarden.example`. No external requests.

## Verify
Before calling the page done, check each item and fix failures rather than describing them away:
- At desktop width the hero, three job cards, example panel, permission cards, Manual/Auto panels, community wall, web app panel, FAQ, and footer match the sections above, with no horizontal scrolling.
- At about 390 pixels wide every section stacks, the hamburger opens and closes the bottom sheet menu, the example tabs fit, and the floating hero card stays inside the panel.
- The hero status pill enters at 300 ms after 700 ms and the result card at 350 ms after 900 ms; section headings enter at 450 ms, cards at 400 ms with their stagger, and example rows at 250 ms — all ease-out, all once only.
- Links fade at 150 ms, primary buttons cross-fade at 250 ms, the mobile sheet settles at 200 ms ease-in-out, and nothing marked "not recorded" has been given an invented animation.
- Tabs, steps, show-more, menu, and FAQ all work by keyboard with correct selected and expanded states and visible focus.
- Every image-like element is a labelled placeholder box; there are no external requests, no real brand, protocol, product, token, or person names, and no links outside the fictional example domain.
- Colour use stays within the seven measured palette values plus plain black/white neutrals described in words, and the success green appears only on status pills and ticks.
- The Manual/Auto caveat paragraph is fully visible, example figures are labelled illustrative, and no copy promises profit or safety.
- Headings form a sensible outline, interactive elements have accessible names, and the page is fully readable with JavaScript disabled except for the menu, tabs, step emphasis, show-more, accordion, and entrance states.
