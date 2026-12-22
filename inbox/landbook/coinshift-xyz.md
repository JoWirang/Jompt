---
title: Stratvault — Institutional Credit Yield, Verified Onchain
sourceUrl: https://www.coinshift.xyz/
siteType: Finance
author: agot
tags: institutional credit, tokenised yield, dark landing page, vault product, wave hero
---

# Stratvault — Institutional Credit Yield, Verified Onchain

## Role

You are a senior front-end engineer and motion designer building a single-page marketing homepage for a fictional tokenised institutional credit product: a regulated, allowlisted note token backed by private credit sleeves, wrapped by a permissionless vault token so the yield can be used as collateral and traded inside decentralised finance. You care about exact measured motion values, honest labelling of evidence, a near-black canvas with one hot orange accent, restrained institutional typography, and proof surfaces, live figures, reserves, audits, and named operating entities, that make the product feel verifiable rather than speculative.

## Goal

Build one self-contained page recreating the reference structure and behaviour: a fixed translucent header with product mark, points programme, analytics, and legal entries plus a launch button; a dark hero over layered drifting wave lines with a regulator eyebrow, a two-line headline, a supporting paragraph, a launch button, and a live statistics panel; an investor logo row; a problem section naming the frictions of private credit; a solution section listing credit sleeves; an infrastructure section naming the operating entities; a composability section with a four-step deposit-to-use flow and upcoming integrations; a vision statement; a closing call to action; and a compact footer. All copy, names, figures, entities, and links are invented for the fictional brand in the title. Media appears as labelled placeholder boxes, never as copied or hotlinked assets.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, token name, entity name, investor name, slogan, statistic, audit detail, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every logo, icon, chart, wave illustration, and partner mark. A placeholder states what belongs there, for example an investor logo placeholder, and keeps the aspect ratio, radius, and border treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example a contact address at the example domain followed by more words. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere; a minimum is a plain number such as fifty thousand beside its label.
- Motion values in section 8A are measured, not decorative guesses. Implement durations in milliseconds, delays, and easing curves as written. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, CSS, and JavaScript, including lazily loaded section chunks, plus two rendered capture sessions that loaded, scrolled, and hovered the page and recorded the animations the browser actually started. There was no freehand live browsing session. Hero entrances, wave drift, header and button transitions, and scroll reveals were recorded rendered. Several middle sections render lazily and their headings did not appear in captured text, so those sections are described from their served code chunks and labelled accordingly. Live statistics come from a data endpoint in the reference; here they are invented static figures with skeleton placeholders shown briefly on load.
- Reduced motion is a first-class requirement. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.
- Financial honesty is part of the design. Launch buttons are inert links to the example domain; they never connect a wallet, never request a signature, and never imply a real offering exists behind the page. Yield figures are labelled historical and annualised, and the footer carries a legal and disclaimers entry.

# Replica Specification

## §1 Palette and type

The page is a near-black institutional canvas with neutral greys doing almost all of the work and one hot orange accent reserved for the primary button, hairline gradients, and small highlights. Use these exact values:

- Canvas black: #0A0A0A, page background and the ground behind every section.
- Warm black: #130A06 and #0F0F0F, barely warmer grounds inside the hero wave area.
- Panel black: #171717, raised cards, the statistics panel, and menu surfaces, often at partial opacity over the canvas.
- Border neutral: #262626, card outlines and section rules.
- Deep neutral: #404040, stronger dividers and disabled marks.
- White: #FFFFFF, primary headlines at full strength, button text, and inverted logo placeholders.
- Soft white: #E5E7EB, secondary headline lines and large supporting text.
- Neutral grey: #9CA3AF, body copy, captions, and navigation labels at rest.
- Hot orange: #FA3812, primary accent, button hover ground, gradient hairlines, and focus ring tint.
- Deep orange: #DB310F, primary button resting ground, darkening further when pressed.
- Emerald: a standard emerald green near #34D399, used only for the small live status dot beside fresh statistics.
- White at six to ten percent opacity, hairline borders on dark cards, skeleton blocks, and icon chip grounds.

Typography is a single neutral sans family throughout, with a mono family reserved for figures, addresses, and small data labels. A free alternative with the same institutional feel is Inter, which the reference itself uses, with a system mono for data. Body copy is 16px, weight 400, line height 24px, in neutral grey. The hero headline is 48px on desktop and 34px on a 390px phone, weight 600, line height 1.08, letter spacing minus 1.2px, in soft white with balanced wrapping. Section headlines are 36px to 48px, weight 600, letter spacing tight, line height 1.08. Large supporting paragraphs are 18px to 20px, weight 300 to 400, line height relaxed, in neutral grey, capped near twenty-eight rem. Eyebrows are 12px to 13px, uppercase, letter spacing widened, in neutral grey or orange. Navigation labels are 14px. Buttons are 14px to 16px, weight 500. Statistic figures are 30px to 48px, weight 600, with 12px uppercase captions above them. Antialiased font smoothing is applied globally.

Spacing is generous and dark. The content column is capped near 1152px with 20px to 24px side gutters. Sections carry 96px to 128px of vertical padding on desktop and 64px on mobile. Cards use 12px to 16px corner radii, buttons 8px to 12px, icon chips 8px, and only the live dot and avatar-like marks are fully round. Depth comes from translucent panel grounds, one-pixel white-at-low-opacity borders, backdrop blur in the header, and soft radial glows rather than drop shadows. A faint mesh illustration sits behind the hero at twenty percent opacity, and a soft white radial glow at three to four percent opacity warms the upper right of the hero.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, about 64px tall, transparent at rest and becoming a translucent near-black panel with backdrop blur once the page scrolls; the background and blur transition over 300ms and was recorded rendered. The left side carries a square logo placeholder and the fictional product wordmark. Centre or right entries read Points Programme, Analytics, and Legal in 14px neutral grey, brightening to white on hover over 150ms. The right side carries a Launch application button, 36px tall, deep orange ground, white text, 8px radius, with a small arrow glyph that slides three pixels right on hover while a soft arrow shadow fades in; both micro-movements run over 150ms and were recorded rendered. On mobile the entries collapse behind a menu toggle with a hamburger glyph; opening it reveals a translucent near-black panel under the header with stacked links and a full-width launch button, expanding in height and fading in over 200ms, described from code. Social icon chips, 32px squares with 8px radius, sit in the header or footer and brighten from neutral grey to white on hover.

## §3 Hero with drifting waves and live statistics

The hero fills at least the viewport on the canvas black ground. Behind the content, a faint mesh placeholder covers the area below the header at twenty percent opacity under a forty percent black wash, a soft radial glow sits toward the upper right, and three layered wave line illustrations, each twice the viewport width, drift leftward along the bottom at different speeds, specified in section 8A. A gradient fade from transparent to canvas black covers the lowest 128px so the waves dissolve into the next section. Content begins with an eyebrow row: a small shield icon placeholder and invented text naming a licensed asset manager, entering first. The headline follows in two lines, an invented statement about the scale of credit markets and the visitor share in it, entering with a short delay. A supporting paragraph of about fifteen words says that leading credit managers sit behind one token that stays liquid and composable, entering next, then the large launch button, 48px to 52px tall with 12px radius, entering last. The entrance stagger is specified in section 8A from rendered capture.

Below or beside the hero copy sits the statistics panel, a translucent panel-black card with a white-at-six-percent border. Rows inside show a thirty-day yield figure labelled historical and annualised, a net asset value figure labelled as verified by an oracle, and a live row naming three invented networks with a pulsing emerald dot and the word Live. Each row uses a grid of icon chip, label and caption, and figure, separated by hairline borders, with generous 24px to 28px padding. Figures arrive after a brief skeleton state: grey rounded blocks pulsing at fifty percent opacity on a two-second cycle, recorded rendered. A proof link row carries a small arrow that nudges one pixel up and right on hover. Under the hero, an investor row shows five invented investor logo placeholders, 24px to 28px tall, at sixty percent opacity, brightening to full opacity on hover, fading in as a group when scrolled into view over 800ms.

## §4 Problem and solution sections

These two sections load lazily in the reference and are described from their served code chunks; their reveal motion matches the shared fade-and-rise pattern in section 8A. The problem section opens with an eyebrow, The problem, and a headline in the pattern of the best yield in finance being hard to reach, followed by five short friction statements as large lines or rows: high minimums, long lockups, low liquidity, quarterly gates, and zero composability, each with a one-line invented explanation. The solution section presents the credit sleeves behind the token as a list of allocation rows: each row names an invented manager and strategy, such as a prime brokerage credit sleeve, a diversified credit sleeve, and a vault sleeve on an invented network, with a share figure, a short description, and a view link with the nudging arrow. A summary block compares the product across liquidity profile, regulatory standing, and oracle compatibility, and a reserves line states the as-of time of the figures. Rows are separated by hairlines, figures use the mono family, and no row implies a purchasable offer.

## §5 Infrastructure and entities

Also described from served code, the infrastructure section names the operating entities as a grid of cards, each with a role title, an invented entity name, and a two-line responsibility statement. The six roles are: a tokenised note issuer that is the legal entity behind the instrument; a product architect and technical provider responsible for design, contract infrastructure, and integrations; a licensed asset manager handling allocation, rebalancing, and investment decisions under regulated fiduciary oversight; a regulated strategy advisor providing investment strategy and co-signing; an oracle verification layer publishing independent net asset value feeds and proof of reserves; and an independent net asset value agent computing the daily figure independently of the manager and architect. Cards use the panel-black ground, white-at-low-opacity borders, 12px to 16px radii, and reveal with the shared fade-and-rise pattern. Entity names are invented and no regulator is named as endorsing the fictional product.

## §6 Composability flow and integrations

The composability section carries an eyebrow, an invented headline in the pattern of your yield works harder here, and a paragraph explaining that the wrapper token follows a standard vault interface and can travel anywhere tokens go. A four-step flow follows, each step a card with an uppercase step label, a large token or action name, and a one-line note: you deposit a stable-value token; you receive the note token, net-asset-value linked and allowlisted; you wrap it into the permissionless vault token instantly; and you use it as collateral, in liquidity pools, or to trade yield. Arrows or hairlines connect the steps, which stack vertically on mobile. Below, an upcoming integrations list shows three invented integration rows, each with a name, a one-line purpose such as fixed-rate lending with the vault token as collateral, tokenising yield to lock fixed rates, and exchange liquidity, and a curator credit line. On wide screens part of this section may stick while the flow scrolls, described from code. The section headline and paragraph reveal with the shared pattern at 800ms with small delays, recorded rendered.

## §7 Vision, closing call to action, and footer

The vision section is a large statement block: a 36px to 48px headline in two lines, an invented claim about institutional credit built to be verified with every sleeve underwritten and every valuation published, followed by a paragraph saying any strategy passing the diligence framework becomes a new sleeve with structured liquidity and composable yield. The closing call to action centres a headline inviting the visitor to start earning institutional credit yield, one supporting line naming onchain construction, licensed management, and oracle verification, and the large launch button. The footer is compact: the product mark and wordmark, one line describing institutional credit yield as liquid and composable, entries for the points programme, analytics, and launch, social icon chips, a copyright line with an invented year and entity, and a legal and full disclaimers entry. A separate security and audits page exists in the reference, listing contract reviews, monitoring, and contract addresses with copy buttons; it is out of scope for this homepage build and is noted only so the builder does not invent it here.

## §8A Motion specification

Every row names its trigger, element and property, from and to values, duration and delay in milliseconds, easing, scroll behaviour, library, reduced-motion fallback, and evidence source. The reference uses a React motion library for entrances and reveals plus plain CSS for waves, pulse, and hover transitions. A free alternative is the open-source Motion library, or the same values implemented with the Web Animations API and an intersection observer.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero eyebrow row, opacity and vertical offset | Opacity 0 to 1, offset small to 0 | 500ms, no delay | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Plays once on load | Visible immediately | CDP rendered plus JS-measured |
| 2 | Page load | Hero headline, opacity and vertical offset | Opacity 0 to 1 | 500ms, delay 50ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Plays once on load | Visible immediately | CDP rendered plus JS-measured |
| 3 | Page load | Hero paragraph, opacity and vertical offset | Opacity 0 to 1 | 500ms, delay 120ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Plays once on load | Visible immediately | CDP rendered plus JS-measured |
| 4 | Page load | Hero launch button wrapper, opacity and vertical offset | Opacity 0 to 1 | 500ms, delay 200ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Plays once on load | Visible immediately | CDP rendered plus JS-measured |
| 5 | Page load | Statistics panel, opacity and vertical offset | Opacity 0 to 1 | 600ms, delay 250ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Plays once on load | Visible immediately with figures | CDP rendered plus JS-measured |
| 6 | Scroll into view | Section blocks, opacity and vertical offset of 30px, 20px, or 12px depending on block | Opacity 0 and offset to opacity 1 and offset 0 | 800ms, delays 0ms to 300ms in steps near 50ms, 80ms, 100ms, 120ms, and 150ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Fires once when the block enters, viewport margin minus 40px to minus 80px | Blocks visible, no offset | CDP rendered plus JS-measured |
| 7 | Scroll into view | Investor logo row, opacity | Opacity 0 to 1 | 800ms, no delay | Default ease from code | Fires once, viewport margin near minus 60px | Logos visible | JS-measured |
| 8 | Continuous | Three hero wave layers, horizontal translate | Translate 0 to translate minus 50 percent | 30000ms, 20000ms reversed, and 15000ms, all infinite | Linear | Runs regardless of scroll, pointer events none | Waves static | CDP rendered plus CSS-measured |
| 9 | Continuous | Live status dot and statistic skeletons, opacity | Opacity 1 to 0.5 and back | 2000ms, infinite | cubic-bezier(0.4, 0, 0.6, 1) in code | Runs while visible | Dot and skeletons static at full opacity | CDP rendered plus CSS-measured |
| 10 | Scroll | Fixed header, background colour and backdrop filter | Transparent to translucent near-black with blur | 300ms, no delay | cubic-bezier(0.4, 0, 0.2, 1) | Toggles after slight scroll | Instant ground change | CDP rendered |
| 11 | Hover or press | Launch buttons, background colour | Deep orange to hot orange on hover, darker on press | 150ms, no delay | cubic-bezier(0, 0, 0.2, 1) | None | Instant colour change | CDP rendered |
| 12 | Hover | Button arrow glyph, transform and opacity of its shadow copy | Translate 0 to translate 3px right; opacity 0 to 1 | 150ms, no delay | cubic-bezier(0, 0, 0.2, 1) | None | Arrow static | CDP rendered |
| 13 | Hover | Navigation labels, social chips, and investor logos, colour or opacity | Neutral grey to white; logos 0.6 to 1 opacity | 150ms for labels and chips, default duration for logos | cubic-bezier(0.4, 0, 0.2, 1) for colour | None | Instant change | CDP rendered plus CSS-measured |
| 14 | Hover | Proof and sleeve link arrows, transform | Translate 0 to 1px up and 1px right | 150ms, no delay | Default ease from code | None | Arrow static | CSS-measured |
| 15 | Click | Mobile menu panel, opacity and height | Opacity 0 and height 0 to opacity 1 and natural height | 200ms, no delay | Default ease from code | Locks nothing; closes on link click | Panel appears instantly | JS-measured |

Capture artefacts excluded from the table: one zero-millisecond transform transition on a proof arrow, which is the resting state of row 14 rather than a separate animation, and repeated skeleton pulses counted once in row 9. No other artefact classes were present; every remaining recorded event maps to a table row.

## §9 States and data honesty

Statistic figures show skeleton blocks briefly, then invented figures with an as-of caption; if figures are unavailable the skeletons remain and no error banner appears, matching the reference behaviour described from code. The live dot pulses only beside fresh figures. The mobile menu closes when a link is chosen and returns focus to the toggle. Buttons show a visible focus ring in orange at seventy percent opacity with a two-pixel offset against the canvas. Hover states never move layout: arrows translate inside their button padding, and logo brightening changes opacity only. The launch buttons point to the example domain and must be labelled so no visitor mistakes them for a working application. Yield and valuation figures carry their historical and as-of captions at every viewport size.

## Responsive behaviour

Breakpoints follow the reference rhythm near 640px, 768px, 1024px, and 1280px. Below 768px the header entries collapse behind the menu toggle, the hero headline drops to 34px, the launch button grows to full comfortable height, and the statistics rows keep their three-column grid with tighter padding. The four-step flow stacks vertically below 1024px, entity cards move from three columns to two then one, and sleeve rows wrap their figures under their names on narrow screens. At 390px wide the captured page showed no horizontal overflow and the hero headline rendered at 34px. The wave layers keep their double width and drift at every size, cropped by the hero overflow. Footer entries wrap into a single column on phones with the legal entry last. Under a reduced-motion preference, hero elements and section blocks appear without offset or fade, waves and the live dot stop, skeletons are static, header and button transitions become instant, and the mobile menu appears without expanding animation while keeping focus behaviour.

## What does not exist

There is no wallet connection, no deposit form, no calculator, and no pricing table on this page. There are no testimonials, no frequently asked questions, no blog list, and no newsletter signup. The security and audits material lives on a separate page and must not be folded into this homepage. Statistic figures are invented and static; nothing polls a real endpoint, and the live dot does not indicate a real data feed. The points programme, analytics, and legal entries are inert links, and the integrations are upcoming placeholders, not working connections. Nothing on the page requests a signature, an email address, or personal details.

## Build order

Build the dark theme tokens and type scale first, then the fixed header, the hero with mesh, glow, waves, entrance stagger, and statistics panel, the investor row, the problem and solution sections, the infrastructure grid, the composability flow and integrations, the vision statement, the closing call to action, and the footer. Add the mobile menu and skeleton-to-figure swap last, then wire reduced-motion behaviour across every row of section 8A and test keyboard focus order from header to footer.

## Verify

Check that hero elements enter over 500ms with delays of 0ms, 50ms, 120ms, and 200ms, and the statistics panel follows at 600ms with a 250ms delay, all on the measured curve. Scroll slowly and confirm section blocks rise 12px to 30px while fading over 800ms, firing once with the stated viewport margins. Confirm the three wave layers drift at thirty, twenty, and fifteen seconds with the middle layer reversed, and that the live dot pulses on a two-second cycle. Hover launch buttons and confirm the orange deepens over 150ms while the arrow slides three pixels. Scroll and confirm the header gains its translucent blurred ground over 300ms. Resize to 390px and confirm no horizontal overflow, a 34px headline, and a working menu. Enable reduced motion and confirm every fallback in section 8A. Finally, search the built page for any real brand or token name, currency symbol, or external asset address and confirm none exists outside this specification header.
