---
title: Pursekey — Let Software Buy Anything Online
sourceUrl: https://www.agentcard.sh/
siteType: Finance
author: tole
tags: fintech, ai-agents, payments, developer-tools, blue-hero
---

# Pursekey — Let Software Buy Anything Online

## Role

You are a front-end developer building a single-page marketing homepage for Pursekey, a fictional payments platform for teams whose software assistants shop and check out on behalf of their users. Pursekey is invented for this build: the company, its customers, its backers, its partner tools, its store names, its figures, its card numbers, and every line of copy are fictional placeholders. The page has one argument, repeated at increasing levels of proof: a person saves a payment card once, approves each purchase with a passkey, a face unlock, or a spoken phrase, and their assistant can then buy at ordinary online checkouts without the raw card number ever being exposed to the assistant, the integrating company, or Pursekey itself.

Build one long scrolling homepage, not an app. The visitor path is: a slim funding announcement strip, a header with sign-in and start actions, a large blue hero with a two-line headline and a three-dimensional card visual, a dock-like section navigation, three customer proof cases, a four-product explorer, a browser-integration tab set with code and a staged checkout demonstration, a messaging-integration tab set with a phone conversation, a grid of companies building on the platform, a tabbed frequently-asked-questions section, a closing manifesto band, and a dense footer ending in a slow store-name marquee. The mood is bright, technical, and slightly playful: warm paper ground, saturated blue bands with a stepped grain edge, square corners almost everywhere, small monospace-feeling labels, and product demonstrations drawn as flat interface panels rather than photographs.

## Goal

A developer or founder evaluating payment infrastructure for an assistant product should understand the offer within the first viewport, see three kinds of customer already using it, compare the four products, inspect how integration looks in code and in a messaging thread, and get the hard questions answered without leaving the page. Every demonstration is staged and self-running or tab-driven; nothing requires an account, a real card, or a live checkout. Interactions enrich the explanation but never gate it: with scripting disabled, all cases, products, integration panels, and answers remain readable in stacked order.

## Rules

- Fictionalise everything. Pursekey, its customers, backers, partners, stores, figures, and claims are invented. Do not use any real company, product, store, payment network, messaging service, or browser-tool name anywhere in the build.
- Use only the seven measured colours listed in §1. Tints come from opacity over those colours or from the words white and black used sparingly. Do not introduce additional hex values.
- Type is described by character only: a grotesque display sans for headlines and labels, a neutral text sans for body copy. Do not load or name any proprietary typeface.
- Every card render, three-dimensional scene, dashboard, phone, code window, and logo is a labelled placeholder panel or flat shapes drawn in palette colours. Customer and partner names are plain fictional text wordmarks, never drawn logos. Never hotlink imagery.
- All links are inert: fragment links or addresses on the .example domain, such as hello@pursekey.example and https://pursekey.example/start. Card numbers are masked groups of dots ending in four invented digits; amounts are invented.
- No cookie banner, consent bar, chat widget, pop-up, modal gate, or newsletter overlay exists on this page.
- Motion must match §8A. Where the table says "not recorded", use a plain fade or no animation instead of inventing a duration. Respect prefers-reduced-motion by stopping marquees, drifts, grain, and staged demonstrations and showing their final state.
- Keep the page fully readable with JavaScript disabled and fully operable by keyboard: tabs are real buttons with visible focus, the questions use native disclosure elements, and the mobile menu is a real toggle button.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Ink #171818 — primary text, hairlines at low opacity, dark footer details, button text on light grounds.
- Paper #f2f1ec — the warm off-white page ground and the light band that follows each blue band.
- Signal blue #00f — the hero and closing bands, primary buttons, active tabs, links, progress bars, and the stepped grain edge between bands.
- Sky #ccdbff — pale blue fills inside demonstration panels, inactive tab grounds, and soft highlights on paper.
- Entrance deep #183d9e — the darkest step of the blue band gradient and deep shadow tint under raised panels.
- Entrance mid #4369c2 — the middle step of the blue band gradient and secondary blue text on paper.
- Entrance light #acc8e4 — the lightest step of the blue band gradient, pale borders on blue, and muted text on blue grounds.

White is a word, not an eighth hex value: it is the text colour on blue, the fill of cards and demonstration windows on paper, and the bright top edge of the bevelled buttons. Black is likewise a word, used only for the deepest text on the palest fills. The blue bands are not flat: they layer a vertical gradient through entrance light, entrance mid, entrance deep, and signal blue, finished at the lower edge by a stepped, grainy transition strip roughly nine pixels per step that dissolves blue into paper in four opacity steps. Buttons and cards are square-cornered by default; chips and small tags use a 2px radius, glassy demonstration windows use 8px, and only dots, avatars, and status lights are fully round. Borders are 1px hairlines in ink at low opacity. Shadows are bevels rather than blurs: a bright inset top edge, a darker inset bottom edge, and a short offset shadow, so controls feel like physical keys.

Typography character: headlines and labels use a tight grotesque display sans with slightly condensed proportions, medium weight, and line-height near 1.0 to 1.1; body copy uses a neutral text sans at regular weight with line-height near 1.5; code, file names, amounts, and status lines reuse the display sans at small sizes so the whole page feels like one instrument. Measured size steps to reproduce: display 112px on wide screens and 48px on narrow; hero headline 72px and 40px; section headline 52px and 34px; sub-headline 36px and 28px; card title 24px and 20px; lead paragraph 19px; control text 18px; body 16px; small text 14px; label 12px; micro label 10px. Labels and eyebrows are uppercase with wide letter-spacing. Headlines are sentence case, never uppercase, and break into short stacked lines.

## Announcement strip and header

A thin strip, one line high, sits above the header on paper with a hairline below. Centred small text announces a fictional funding round from three invented backers, ending with an arrow link reading "Read the announcement". On narrow screens the sentence shortens to the amount plus "Read more". The strip is not dismissible and carries no close button. Below it, the header is transparent over the blue hero at the top of the page and settles onto paper with a hairline once the visitor scrolls. On the left is the Pursekey wordmark: a small square keyhole mark drawn in ink beside the name in display type. On the right sit a quiet "Sign in" text link and a signal-blue square-cornered "Get started" button with white text and the bevelled key treatment. A skip link, "Skip to the product", is the first focusable element and appears on focus. On narrow screens the header compresses to the wordmark centred, a menu toggle at the right, and the start action hidden inside the menu; opening the menu shows a full-width paper panel with large navigation rows and the start button pinned at the bottom.

## Hero

The hero is a full-width blue band, roughly a full viewport tall on desktop, with the gradient and stepped grain edge described in §1 and a faint drifting meadow-like field of soft shapes low in the band. Content is centred and stacked. At the top, a small white label with a status dot reads "Backed by" followed by three fictional backer wordmarks in white. The headline, in white at hero size across two lines, reads "Let software buy" then "anything online". Beneath it, one lead paragraph in white at reduced opacity explains the mechanism in a sentence: users save a card once, approve with a passkey, face unlock, or voice, and their assistant pays at real checkouts. A white "Get started" button with ink text and a quiet underlined "Book a call" link sit below. The lower half of the band holds the centrepiece: a labelled placeholder panel captioned "Placeholder: three-dimensional payment card turning in space", drawn as a large tilted card in sky and white with masked digits, a chip rectangle, and the Pursekey mark, floating over the blue with a soft deep-blue shadow. Small floating status chips orbit the card reading "Approved", "Card saved once", and "Raw number never shown". The card's idle rotation timing is not recorded; keep it still or turn it only under the reduced-motion-safe rules in §8A.

## Dock navigation

Directly under the hero's grain edge, a floating dock bar on paper holds the page's section navigation: Home, Products with a small downward arrow, About, Pricing, and a blue "Get started" pill at the right end. The dock is a white square-cornered bar with a hairline border and bevel shadow, centred, narrower than the content column, and it sticks near the bottom of the viewport while the visitor scrolls the middle of the page, acting like an instrument tray. The Products item opens a small upward panel listing the four products with one-line descriptions. The active section's label is ink; inactive labels are ink at reduced opacity. On narrow screens the dock shrinks to four labels and drops the start pill.

## Proof cases

The first paper section opens with the section headline "Powering payments for assistant startups" and a lead line: consumer apps, business software, and digital-asset teams run their assistants' purchases on Pursekey. Below, three case rows stack vertically, each introduced by a small monospace-feeling file label such as "orchard.case" with a bent-arrow glyph and a bracket pair. Each row is a large quotation-style statement at sub-headline size, with the key clause underlined in signal blue, followed by one explanatory sentence and the customer name with its category as a small chip. The three fictional cases: a consumer app that buys groceries for customers using their saved cards; a business-software company that gives cards to company assistants and automates purchases from its team chat; a digital-asset company whose users fund cards from a crypto balance. Rows are separated by hairlines, text is left-aligned in the content column, and no logos or photographs appear.

## Products

The next section headline reads "Explore our products" with the lead line "Safe, Mint, Speak, and Onebuy: what an assistant needs to pay for things." Four product blocks follow in an alternating two-column rhythm, each pairing copy with a staged demonstration panel in white with hairline border and 8px radius.

Safe is the saved-card product: headline "Safe", copy explaining that customers' own cards are stored encrypted and used by the assistant only after approval, and an "Explore Safe" link. Its panel shows two masked cards labelled prepaid and commercial, each with dotted digit groups and a final four digits, beside a small checkout mock where a placeholder card is typed and then swapped at the moment of payment.

Onebuy is the buying endpoint: copy promises one tool for an assistant to search, buy, and track orders across millions of fictional stores, with a "Get started" link. Its panel shows a clicking counter, a row of invented store wordmarks — a bookshop, a grocer, a flight desk, a home store, a pharmacy, an office supplier — and a short order timeline from search to delivered.

Mint is the issuing product: headline "Mint", copy about creating one-time and multi-use cards for an assistant, and an "Explore Mint" link. Its panel, labelled "mint.product", lists three cards with masked digits: a single-use card closed after use, a multi-use monthly card still active, and a single-use card awaiting its purchase, each with an invented amount and status chip.

Speak is the voice-approval product: copy explains that customers approve purchases by speaking a phrase, with no screen to look at, and that it is in early access. Its panel, labelled "speak.product", is a conversation transcript: the assistant names a usual takeaway order and a code word, the customer repeats a sentence containing the word, and the assistant confirms the order will be ready.

## Browser integrations

A section headline reads "Integrates natively with the tools you use", with a lead line naming the fictional browser platforms and noting that a team's own browser works too. The first sub-block, "Browser integrations", explains that connecting any of these browsers lets an assistant automate purchases online. A tab row holds six fictional options: two hosted browser platforms, an open-source browser driver, a session-recording platform, a cloud browser, and "Your own browser". Each tab carries a thin progress bar that fills while its panel is shown, then the showcase advances to the next tab on its own; selecting a tab manually restarts the cycle from that tab.

Each panel pairs a code window with a staged demonstration. The code window is titled with a fictional file name, shows a short invented snippet that creates a session and attaches Pursekey with a user, a store, and an amount, and uses sky highlights for strings. The demonstration beside it is a miniature browser or dashboard window with a fictional address, a checkout summary, and a four-step status list — authorising, placeholder card typed, payment held for approval, approved and paid — whose steps tick in sequence while a caption underneath summarises the guarantee, such as the card being swapped in at the network edge or the session outlasting the approval. The final tab's demonstration is a terminal window showing a headless browser launch, the placeholder card typed, the payment request paused, approval by passkey, and the order placed, ending with a done-in-seconds line. All code is fictional, all stores and amounts are invented, and no snippet is runnable.

## Messaging integrations

The second sub-block, "Messaging integrations", explains that assistants built on fictional messaging platforms can complete payments inside the conversation. A two-tab set switches between two invented messaging providers. Each panel pairs a request window — a short fictional payment request with a handle, amount, currency, and store, plus a comment explaining that the approval arrives as a native bubble — with a phone-shaped conversation: the assistant asks "Found it. Ready to check out?", a payment card bubble shows the amount and store with an "Approve with face unlock" button, and a final bubble confirms approval. The second provider's panel shows the onboarding variant instead: a message containing a save-your-card link on the .example domain, the customer replying that the card is added, and the assistant promising to ask before buying anything. The phone frame is a white rounded rectangle with a hairline border; bubbles alternate between sky and paper fills.

## Companies building on Pursekey

A section headline reads "Working with Pursekey" with the lead line that personal-assistant companies use it as their payment infrastructure. Below is a grid of twelve fictional company wordmarks in plain display type — orchard, meadow, almanac, endstack, pickle, persona, ego, orgo, laso, bezal, runnable, and paperworks — each cell introduced by the bent-arrow glyph and bracket pair used in the proof cases, separated by hairlines into a ledger-like table. Cells are text only, three or four across on desktop, two on narrow screens, with a subtle background shift on hover.

## Frequently asked questions

A section labelled "faq.help" carries the headline "Frequently asked questions" and the lead line "Everything you need to know about Pursekey." Three topic tabs — General, Safe, and Mint — switch the question list. Questions are native disclosure rows with hairline separators; the question is set at control size, the answer at body size in ink at reduced opacity, and a plus glyph rotates as a row opens. Switching topics restaggers the rows in. The fictional answers cover, in order: what the platform does across its three buying products; which product to start with and why; that it sells to companies building assistants, not consumers; that merchants need no integration because it works at ordinary card checkouts; how it differs from a one-time-card wallet, keeping points, disputes, and recurring payments intact; how the onebuy endpoint searches, checks out, and tracks; that newer agent-payment protocols are not yet supported; the end-to-end purchase flow from saved card to approved checkout with a timestamped approval record; how the card is encrypted with a passkey on the user's phone so no party sees the raw number; that rewards and disputes stay with the user's bank; that approval is required by default with an optional auto-approve threshold; which cards and countries work; that the saved-card product is free up to an invented user count; why real cards beat one-time cards and network tokenisation; that approval can run inside the customer's own app; which checkout processors are covered, in generic terms; that bank authentication still applies when required; white-labelling of the saved-card form; a card router that picks the best card per store; camera card scanning; and, under Mint, who issues the cards in generic terms, single-use versus multi-use behaviour, per-card spending controls and category locks, funding by stablecoin or wallet payment, global issuance with restricted countries, invented pricing, wallet-only cards with no physical plastic, branding limits, shared and company cards, company-wallet prefunding, unsupported bank-transfer funding, no just-in-time drawing from a stablecoin balance, and who handles disputes. Every figure, limit, and claim is fictional and labelled illustrative where a number appears.

## Closing band and footer

The closing band returns to signal blue with the grain edge at its top. A small white label credits three fictional backers. The manifesto headline in white at display size reads across two lines: "We want software to buy anything online" and "that you can buy as a human." Beneath it, a white "Get started" button and a quiet link to a fictional security report and trust centre. The footer below sits on paper: the Pursekey wordmark with a back-to-top action, then five link columns — Product, Developers, Guides, Company, Legal — plus a Social column, each column headed by a micro uppercase label and listing plain text links to .example addresses. A final line above the marquee reads "Assistants buy at" followed by the invented store names and "and more", and the page ends with a slow horizontal marquee of those store wordmarks separated by asterisk glyphs, duplicated once for a seamless loop, in ink at reduced opacity.

## §8A Motion Table

Measured motion only, from live capture first, then the homepage stylesheet, then script literals. Exclusions, stated plainly: loader trace, loader unstroke, loader fill, and loader timeout animations are excluded as loading artefacts; zero-duration transitions are excluded; no consent, spinner, or skeleton motion was observed, and none is to be built. The script bundle contributed no usable duration literals beyond what capture and stylesheet already record.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover or focus | Links, buttons, tabs, cards | Background colour, border colour, and shadow shift together | 160ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover | Dock items and case rows | Small translate toward the pointer side | 160ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load and scroll into view | Dock card | Rises and fades into place | 220ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Demonstration start | Conversation bubbles and status rows | Rise in, staggered by index in 50ms to 60ms steps | 240ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Demonstration start | Picked row highlight | Scale and tint settle on the chosen row | 260ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Integration tab cycle | Status steps inside each panel | Steps tick in at 500ms, 1500ms, and 2500ms delays | 320ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Integration tab switch | Code window and demonstration panel | Cross-fade and rise | 360ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Question topic switch | Question rows | Fade and rise, staggered by roughly 22ms per row | 420ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Question topic switch | Outgoing question list | Quick fade out, from the stylesheet | 120ms | cubic-bezier(0.4, 0, 1, 1) |
| Hover | Wordmark and small glyphs | Short wobble | 420ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Idle, continuous | Grain strip between blue and paper | Stepped grain shimmer, looping | 640ms | steps(1) |
| Integration tab cycle | Tab progress bar | Linear fill across the panel's turn | 5000ms | linear |
| Integration panel play | Scrub and played indicators | Progress sweep after a 300ms delay | 4200ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Idle, continuous | Soft shapes low in the hero band | Very slow drift, looping, phase-shifted per shape | 130000ms to 190000ms | linear |
| Idle, continuous | Footer rule | Slow travelling line, looping | 48000ms | linear |
| Footer enters view | Footer accent | Stepped colour flicker | 520ms | steps(1) |
| Mobile menu toggle | Toggle glyph | Rotate and translate into a close mark | 200ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Scroll | Header ground and dock shadow | Opacity and translate settle | 240ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Idle | Hero card three-dimensional rotation | Turning card | not recorded | not recorded |
| Idle | Store marquee speed | Horizontal loop | not recorded | not recorded |
| Click | Products dock panel opening | Panel reveal | not recorded | not recorded |

Under prefers-reduced-motion, every looping row stops, demonstrations show their final state immediately, and tab panels switch without fading.

## Responsive

Measured breakpoints cluster at 1100px, 1023px, 900px, 767px, 700px, 599px, 560px, and 359px, with hover-only effects gated behind hover-capable fine pointers. Above 1023px the content column is wide with generous gutters, product blocks sit in two columns, integration panels pair code and demonstration side by side, and the company grid runs four across. Between 900px and 1023px the pairing narrows and the company grid drops to three across. At and below 767px the display and hero sizes step down to their narrow values, the header centres the wordmark with a menu toggle, product and integration blocks stack with the demonstration below the copy, tab rows scroll horizontally with their progress bars intact, the company grid runs two across, footer columns wrap to two per row, and the dock loses its start pill. At and below 359px labels shrink to micro size and the announcement strip shows its shortest form. Nothing overlaps at 390px wide: masked card digits truncate with dots, code windows scroll horizontally inside their panels, and the phone conversation keeps a fixed readable width centred in its column.

## What does not exist

There is no pricing table on this page, no sign-up form, no card-entry form, no live checkout, no dashboard, no search, no blog index, and no customer logo imagery. There is no cookie banner or consent bar of any kind, no chat widget, no pop-up, and no modal. The only form-like elements are the staged approval buttons inside demonstrations, which do nothing when pressed. Links to pricing, documentation, and legal pages exist as footer and dock text only and lead to .example addresses.

## Build

Build a single static page with semantic landmarks: announcement region, header, main with one section per block above, and footer. Use CSS custom properties for the seven palette colours, the size steps, the square radii, and the two easing curves from §8A. Draw every visual with flat shapes, hairlines, and labelled placeholder panels; use no external images, fonts, or scripts. Implement the integration showcase as a tab set with a five-second progress fill per panel that advances automatically, pauses on hover or focus within, and restarts on manual selection. Implement question topics as tabs controlling three disclosure lists. Keep the dock sticky within the middle of the page. Stage each demonstration with the staggered rises and step ticks from §8A, triggered when the panel becomes visible, and honour reduced motion throughout. All copy is fictional, all links point to fragments or .example addresses, and the page must read completely with scripting disabled.

## Verify

Check that the headline, backer label, and start action are visible in the first desktop viewport and that the card placeholder sits inside the blue band. Confirm only the seven §1 hex values appear anywhere in the styles. Tab through the page: skip link first, then header actions, dock items, integration tabs, question rows, and footer links, each with a visible focus ring. Switch every integration tab and question topic by keyboard and pointer, and confirm the progress bar fills over five seconds and the showcase advances. Open and close question rows and the mobile menu at 390px wide and confirm nothing overlaps or scrolls sideways. Enable reduced motion and confirm the grain, drift, marquee, and staged demonstrations stop with final states shown. Disable scripting and confirm every case, product, panel, and answer is still readable. Finally, search the build for any real company, store, network, or platform name and for any address not on the .example domain; both searches must return nothing.
