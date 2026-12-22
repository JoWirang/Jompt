---
title: Portcullis
sourceUrl: https://deck.co/
siteType: Tech & SaaS
author: agot
tags: browser agents, dark green, product console, authenticated workflows, SaaS landing
---

# Portcullis

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Portcullis, a fictional platform that gives software agents authenticated access to websites that offer no programming interface. Build the page as a polished, production-quality static site with hand-written HTML, CSS, and vanilla JavaScript. No framework is required; if you use one, keep the output visually and behaviourally identical to this specification. Every company, person, product, portal, amount, and quotation in the finished page must be invented for Portcullis. All imagery is drawn with CSS, inline SVG, and clearly labelled placeholder boxes; never hotlink a photograph, logo, screenshot, or icon set.

## Goal

Recreate a dark, deep-green, developer-platform homepage whose centrepiece is a living product console rather than a static screenshot. The visitor should understand within one viewport that Portcullis signs in on behalf of end users, performs tasks inside ordinary websites, and returns structured results with a full audit trail. The page then proves that claim in order: a wall of customer wordmarks, four concrete workflow cards, four alternating feature panels with animated miniature interfaces, three customer stories, and a four-cell trust grid, closing with a compact footer. Motion is the product story, so the console, the workflow miniatures, and the feature scenes must actually move: rows arrive, cursors travel, spinners turn, statuses flip, and ambient colour slowly breathes behind the hero stage.

## Rules

1. One page only. Navigation items are inert anchors or buttons; no route, checkout, sign-in form, or account area exists.
2. Dark theme throughout. The page background is near-black green; never introduce a light page section. Light surfaces appear only inside the miniature portal and console mock-ups.
3. Exact geometry matters more than decoration: a 1600px content ceiling, fluid gutters, a 64px navigation bar, hairline-separated card grids with square corners, and pill buttons are the visual signature.
4. Cards in the workflow, story, and trust grids share edges through a 1px gap over a faint background, producing a ruled ledger effect. Do not round their outer corners and do not add drop shadows to them.
5. Every animation in the motion table must be implemented with its stated trigger, duration, delay, stagger, and easing. Ambient loops run continuously; hover scenes run only while hovered or focused; scroll reveals fire once.
6. Respect reduced motion globally: ambient drift, marquee-style loops, cursor travel, typing, and pulsing stop, and all content rests in its final visible state.
7. Amounts are written in words, for example "two hundred fourteen units". Never print a currency symbol, currency code, real telephone number, real postal address, or a real company name.
8. Contact details, where shown, use the reserved example domain in the form hello@portcullis.example and must never end a sentence, so follow the address with further words or punctuation other than a full stop immediately after it.
9. Placeholder media boxes carry a small centred label describing what belongs there, such as "Customer story image placeholder". Wordmarks are typeset text, never copied logos.
10. The page must remain fully legible and operable with JavaScript disabled except for the looping console choreography, which then rests on its first completed state.

# Replica Specification

## §1 Palette and type

Define these custom properties on the root element and use them everywhere instead of ad-hoc colours:

- Page background: #0D100F. Raised panel: #0F1011. Inset row: #18191C. Header strip inside mock-ups: #17181B. Deepest mock-up well: #08090A.
- Primary text: #F6F6F6, with the slightly cooler #F7F8F8 inside product mock-ups. Secondary text: #CDCDCD. Muted text: #8A8A8A on the page and #8A8F98 inside mock-ups; faintest mock-up text #62666D.
- Brand greens: navigation call-to-action #24684F, its hover #2B7A5D, deep panel green #092C23, card green #19483D, mid green #286650, soft green #60917E, and the text-link green #77AB97.
- Accent cream: #FDFAC3, used sparingly for highlights and focus emphasis, with an eight-percent cream wash for tinted fills.
- Ambient hero gradient stops: lavender #D4C5E9, mauve #C77BC1, purple #6C4A99, deep purple #31205A, blue #547DC5, and pale blue #A2B9E2. The gradient cycles through these families; it is never a flat colour.
- Status colours inside mock-ups: success #4CB782, warning #F2C94C, error #F87171, orange #FB923C, and the bright activity green #4ADE80.
- Borders: #1E2E28 for structural rules, #2A3E36 for lighter rules, and white at eight percent for hairlines on dark cards. Card fills are white at three percent over the page background.
- Light mock-up surfaces: pure white #FFFFFF panels, #F8F9FA table headers, #E6E8EB rules, ink #1B1F24, secondary ink #3C4043, and faint ink #8B929B.

Typography: the display and body family is a neutral grotesque in the Plain and Inter lineage, weights 400 and 500 only, with system sans fallbacks. Monospace is reserved for run identifiers, code fragments, timestamps, and tabular figures, using a system mono stack. The hero headline is weight 500, line-height 1.0, letter-spacing -0.03em, sized with a container-relative rule of max(44px, 10.7cqi) so the first line fills the measure. Section headlines run clamp(40px, 5vw, 72px) at weight 500, line-height 1.05, letter-spacing -0.025em. Feature titles run clamp(36px, 3.9vw, 56px), line-height 1.1. Body copy is 16px to 22px at line-height 1.5 to 1.55; card titles are 16px weight 500; mock-up microcopy descends in deliberate steps of 13px, 12.5px, 12px, 11.5px, 11px, 10.5px, 10px, 9px, 8.5px, and 7.5px, always with tabular numerals where figures align. Radii: 12px for large panels, 8px for rows and inset cards, 6px for small controls, 999px for pills, and 0px for the ruled grid cells.

Layout constants: content ceiling 1600px; page gutter clamp(20px, 5.4vw, 96px); navigation height 64px; the shared transition token is 300ms with cubic-bezier(0.4, 0, 0.2, 1). The signature ease for reveals and arrows is cubic-bezier(0.22, 1, 0.36, 1); the reveal ease for fade-up blocks is cubic-bezier(0.16, 1, 0.3, 1).

## §2 Navigation

A fixed 64px bar sits over the page background, transparent at rest and gaining a background fill plus a hairline shadow once the page scrolls. Inside the guttered container: left, the Portcullis wordmark in 18px-high typeset form with a small square gate glyph drawn in SVG; centre-left, text links at 14px inside 32px-high pills with 12px horizontal padding, labelled Product, Solutions, Customers, Pricing, and Docs, where Product and Solutions carry a chevron and open a mega menu; right, a quiet pill reading "Talk to sales" on white at eight percent, and a solid green pill reading "Get started", both 36px high with 18px horizontal padding and 14px weight-500 text. Link colour rests at white seventy percent and rises to full white on hover over 300ms; pill backgrounds shift over 200ms ease.

The mega menu is a full-width panel under the bar whose viewport height animates over 300ms with cubic-bezier(0.22, 1, 0.36, 1). Each menu section is absolutely positioned, fading and sliding horizontally over 200ms ease for opacity and 300ms signature ease for transform. Items are two-line rows with 14px by 16px padding: a 14px weight-500 title, a 13.5px muted description at line-height 1.45, and a 16px arrow at the right that starts invisible and shifted -6px, arriving over 200ms opacity and 250ms signature ease on hover. A footer strip inside the menu, separated by a white-eight-percent hairline, carries one "latest release" line at 13.5px. Below 900px the centre links collapse into a 32px hamburger of two 18px by 1.5px bars with a 6px gap; the bars rotate into a cross over 300ms signature ease, and a full-height mobile menu fades in over 200ms ease with 24px weight-500 links stacked at line-height 1.3, padded 8px by the page gutter by 48px.

## §3 Hero

The hero begins below the navigation with padding-top of the navigation height plus clamp(48px, 4.6vw, 100px). The headline reads "Agents that connect where interfaces do not exist", set so the first line spans the container. Beneath it, with a bottom margin of clamp(28px, 3.9vw, 72px) under the headline, a subtitle at 22px, line-height 1.5, letter-spacing -0.01em, maximum width 20em, muted at white sixty-four percent, reads in invented copy: "Give your agents authenticated access to any website that offers no interface, and run real workflows at scale." The action row holds a solid pill button 44px high, 22px horizontal padding, 16px weight-500 text reading "Get started", whose padding grows to 32px right and 12px left on hover and focus over 350ms signature ease to reveal a trailing arrow, background shifting over 200ms ease; beside it a secondary "Copy prompt" pill with a row of small circular agent avatars, each a 50-percent-radius disc with a 2px ring and an inset hairline, overlapping by a fixed step, translating sideways over 600ms with a springy cubic-bezier(0.34, 1.4, 0.64, 1) as the set cycles, fading over 350ms ease and scaling over the same 600ms spring. Activating the copy pill swaps its label to "Copied" and draws an 18px check whose stroke dash offset animates from 16 to 0. A visually hidden status region announces the copy for assistive technology.

Entrance choreography: headline, subtitle, and actions rise through a blur fade, 600ms each, staggered at delays of 50ms, 200ms, and 300ms; the stage shot fades in over 800ms with a 400ms delay. These values are rendered measurements, not estimates.

## §4 Hero stage and live console

Below the actions, after a margin-top of clamp(64px, 8.5vw, 160px), a full-bleed stage band with vertical padding clamp(32px, 5.3vw, 96px) carries the ambient gradient at 160 degrees from lavender through mauve to purple. The gradient colours themselves cycle over 50000ms linear, and a soft radial drift layer moves over 28000ms linear, so the band slowly breathes between violet, blue, and green families without ever repeating abruptly. Registered colour custom properties make the interpolation smooth; provide a static gradient fallback where registration is unsupported.

Centred in the band is the product console: a dark rounded panel, radius 12px, with a left rail of navigation items 30px high, 12px text, 9px icon gaps, 6px radius, resting at white eighty-five percent and highlighting over 150ms ease; a top strip; and a main view that cycles between an activity feed, a remote browser view, and a results view, each view entering over 250ms. Activity rows step in over 300ms, typed by kind: prompt, authentication, action, and reasoning rows each carry a small coloured marker. A shimmer sweep crosses loading rows over 2200ms linear. Status pills pulse their dot over 1400ms. A field of tiny ambient dots behind the console blinks and blooms on individual cycles between 1500ms and 3200ms with negative delays so the field is already mid-life on load, breathing between 2600ms and 3000ms. The remote browser miniature shows a fake portal page that loads with a progress bar filling over 500ms ease-out, completes over 150ms, then fades over 300ms with a 150ms delay; its page content swaps with a 220ms ease-out web animation; a 16px pointer glides between targets with transform transitions of 100ms ease per hop, and a ghost highlight panel travels over roughly 1050ms to 1100ms with cubic-bezier(0.45, 0.05, 0.25, 1) while fading over 300ms. Tab bar indicators slide and resize over 300ms ease-out. The whole console is decorative: mark it aria-hidden and provide a text summary for assistive technology.

## §5 Customer wordmark wall

A section padded clamp(64px, 7vw, 112px) top and clamp(56px, 6vw, 100px) bottom opens with a 20px weight-400 headline at line-height 1.5, balanced wrapping, reading "Trusted by fast-growing startups and global enterprises", with a quiet "View customer stories" link. Below, a ruled grid of invented wordmarks, each cell clamp(96px, 8.5vw, 128px) high, white-three-percent fill, centred typeset wordmark rendered in white through a brightness-and-invert filter, transitioning filter over 400ms and background over 300ms ease. Cells that link to a story show a 14px arrow pinned 12px from the top-right corner at white forty percent, and on hover the wordmark blurs and fades while a centred 14px weight-500 label, starting 4px low and transparent, rises into place over 300ms opacity and 400ms signature ease, reading "Read the story". On narrow screens the wall becomes three columns by two rows with 36px row gaps and 24px column gaps, cells 88px high, headline 18px, hover label 13px. Six marks only; a seventh would orphan a row.

## §6 Workflow cards

Section padding clamp(40px, 5vw, 80px) top and clamp(96px, 11vw, 180px) bottom. Headline at the shared section size: "One platform built for any authenticated workflow". Four ruled cells in a two-by-two grid on desktop, each padded 20px, white-three-percent fill, background deepening over 300ms ease on hover. Each card has a 16px weight-500 title, a 16px description at line-height 1.5 in white sixty percent capped at 24em, a green text link at 16px with a 16px arrow that translates over 400ms signature ease on hover, spaced 32px above and 28px below, then a miniature scene.

Card one, Fetch: "Pull bills, statements, and documents from utility and vendor portals." The scene lists three portal rows, each 68px high, radius 8px, fill #18191C, 13px text, a 32px rounded favicon placeholder, a document label with an amount written in words, and a circular status ring 18px across. At rest one row is complete, one queued, one dimmed at reduced opacity over a 350ms ease; on hover the sequence finishes, rings filling with a green check in stagger.

Card two, Submit: "File claims, applications, and forms on government and payer sites." The scene is a form panel, radius 8px, fill #18191C, fields 36px high with white-five-percent fills brightening over 200ms ease, values typing character by character, each character revealing with a 55ms per-character stagger after its field delay, a 1px by 16px caret blinking on a 1000ms step cycle, then a submit button whose label cycles through submitting with a 12px spinner turning over 700ms linear, to a submitted state with a check.

Card three, Pay: "Pay invoices and bills on supplier and utility payment pages." The scene shows an account row, a balance in words, a card row with masked digits shown as four dots and invented final digits, and a confirm button 36px high, radius 6px, fill #F7F8F8, ink #0F1011, whose background and colour shift over 300ms ease; on hover the flow advances through awaiting approval, agent paying with spinner, and paid.

Card four, Swap: "Switch payment methods, or add new cards to existing accounts." The scene lists four account rows 50px high with 24px favicon placeholders and masked card pairs; on hover each row updates one by one, the old masked number dimming as the new one arrives, rows fading over 350ms ease in sequence, with a glass summary card overlapping the top edge: white sixteen percent fill, radius 18px, inset hairline, backdrop blur.

## §7 Feature panels

Four full-width panels, each a two-column grid with 20px gap and height clamp(480px, 40vw, 700px), padded 20px, white-three-percent fill, background deepening over 300ms ease. Copy column: title clamp(36px, 3.9vw, 56px) capped at 11em, description 18px at line-height 1.55 in white seventy-two percent capped at 30em with 28px top margin, and a green link at 18px with 40px top margin. Even panels mirror: copy moves right with padding mirrored from 12px/32px to 32px/12px. The visual column holds an animated miniature scene over a labelled placeholder backdrop, sometimes behind a glass frame inset 19 percent top, 20 percent sides, 13 percent bottom, radius 12px, white sixteen percent, blur 12px. Scenes are built at a fixed 360px by 368px minimum and scaled to fit.

Panel one, authentication: "Your users' logins, handled safely." Copy explains signing in on behalf of users, including two-factor and human-verification steps, credentials staying encrypted. The scene is a sign-in card: 28px address bar in #17181B at 10.5px, 15px title, 11.5px subtitle, 30px inputs, a 30px gradient button from #FAFAFA to #E2E3E5 with ink text, then a verification row with six 36px digit cells, a checkbox 18px with radius 5px whose check scales from 0.6 and fades in over 200ms and 250ms signature ease, a spinner 14px turning over 700ms linear, and a success disc 36px in success-green wash. A source row beneath shows where the credential is stored, with a 30px brand tile and a status pill 24px high flipping from connecting to connected over 300ms ease.

Panel two, agents: "Agents that work your way." Copy explains describing a task in plain language, choosing the site and output format. The scene pairs a task card, padded 14px by 16px by 16px, radius 8px, 12.5px name, field row with 28px gaps, above a remote browser window with a 28px bar, a live dot, a light portal page with 34px header, tiles, a table with 25px rows highlighting over 200ms ease, a download toast 24px high pinned 58px from the top, and a 16px pointer travelling over 700ms with cubic-bezier(0.65, 0, 0.35, 1) while fading over 300ms, clicking with an expanding ring over 600ms ease-out after a 350ms delay.

Panel three, reliability: "Reliable, every time." Copy promises the same result on every run even when a site changes, with self-recovery. The scene is a run waterfall: a 24px ruler, rows 22px high fading in over 250ms ease, mono identifiers at 10px, duration tags 12px high at 8.5px, bars filling in sequence, and a status dot changing colour over 300ms ease as retries resolve.

Panel four, observability: "Nothing happens in the dark." Copy promises recorded runs with screenshots and reasoning for audits and support. The scene is a viewer: a thumbnail strip with 6px gaps on #17181B, thumbnails selecting with shadow and opacity over 300ms ease, a main well in #08090A holding a 440px by 275px captured page entering over 400ms, a centred sign-in card 190px wide, a pointer with click ring, and a details list padded 14px by 16px by 16px at 11.5px with a 7px success dot.

## §8 Customer stories and trust

Stories section, same vertical padding as the workflow section. Headline "Already at work in products like yours", description 20px at line-height 1.5 capped at 28em, and a 20px green head link with 18px arrow translating over 400ms signature ease. Three ruled cards, padded 20px, each with a labelled image placeholder that scales its inner image over 400ms signature ease on hover with will-change transform, a 16px weight-500 balanced title naming an invented customer and outcome, for example a music-licensing platform unlocking portals, a finance team building twenty integrations in a day, and a property platform fetching bills across three hundred portals, plus a "Read the story" link. Amounts and counts in titles are written as words where they are quantities of money; plain counts may be numerals.

Trust section: headline "Built to be trusted with your users' logins", a short description, and four ruled cells, minimum height 260px, padded 20px, each with a 16px title, a short description, and a 64px line icon pinned to the bottom-left with 32px top padding in white seventy percent. Cells: encrypted vault, isolated execution, compliance with two seal icons side by side, and auditable by default. The compliance cell names invented attestation labels in generic terms rather than copying a real programme mark. On mobile the cells drop to 200px minimum height.

## §9 Footer

A compact footer on the page background with a top hairline: wordmark left, columns of inert links labelled Product, Company, and Resources covering authentication, browser agents, tasks and automation, observability, pricing, security, customers, documentation, and contact, each link 14px muted rising to white over 200ms, then a bottom row with an invented copyright line, privacy and terms links, and the contact address hello@portcullis.example followed by the words "for platform enquiries" so the address never ends the sentence. No social icons with real brand glyphs; use generic labelled circles if any.

## §8A Motion Table

Source labels: CDP means measured in a rendered browser capture; CSS means read from the stylesheet; JS means read from script literals. CDP outranks CSS, which outranks JS. Library column names the implementation used here and a free alternative. Reduced-motion behaviour applies to every row: loops and travel stop, entrances resolve instantly to final state, and hover scenes show their completed state without movement.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline, opacity and blur | Transparent and blurred to opaque and sharp | 600ms, delay 50ms | ease | None | CSS animation; free alternative is the same keyframes in any utility framework | CDP |
| 2 | Page load | Hero subtitle, opacity and blur | Transparent and blurred to opaque and sharp | 600ms, delay 200ms | ease | None | CSS animation; free alternative as row 1 | CDP |
| 3 | Page load | Hero actions, opacity and blur | Transparent and blurred to opaque and sharp | 600ms, delay 300ms | ease | None | CSS animation; free alternative as row 1 | CDP |
| 4 | Page load | Hero stage shot, opacity | Transparent to opaque | 800ms, delay 400ms | ease | None | CSS animation; free alternative as row 1 | CDP |
| 5 | Continuous | Stage gradient colours | Lavender, mauve, purple cycling through blue and green families | 50000ms loop | linear | None | Registered custom properties; fallback static gradient | CDP |
| 6 | Continuous | Stage drift layer, transform | Slow radial drift and return | 28000ms loop | linear | None | CSS keyframes; free alternative is a canvas-free transform loop | CDP |
| 7 | Copy pill cycle | Agent avatar discs, translate, scale, opacity | Slotted overlap to exited and re-entered | 600ms translate and scale, 350ms opacity | cubic-bezier(0.34, 1.4, 0.64, 1) and ease | None | CSS transitions; free alternative is a small script toggling classes | CDP |
| 8 | Console cycle | Console view panels, opacity | Previous view to next view | 250ms | linear | None | Script class toggle with CSS animation; free alternative identical | CDP |
| 9 | Console cycle | Activity rows, opacity and transform | Offset and transparent to settled | 300ms per row, sequenced | linear | None | CSS keyframes; free alternative as row 8 | CDP |
| 10 | Continuous | Loading row shimmer, background position | Sweep left to right | 2200ms loop | linear | None | CSS keyframes | CDP |
| 11 | Continuous | Ambient dot field, opacity and scale | Blink and bloom cycles, negative delays | 1500ms to 3200ms loops, breathing 2600ms to 3000ms | linear | None | CSS keyframes with per-dot delays | CDP |
| 12 | Continuous | Status pill dot, opacity | Dim to bright pulse | 1400ms loop | linear | None | CSS keyframes | CDP |
| 13 | Console cycle | Remote page load bar, width then opacity | Empty to full, then fade | 500ms fill, 150ms complete, 300ms fade with 150ms delay | ease-out then ease | None | CSS transitions | CDP |
| 14 | Console cycle | Remote page content, opacity | Old page to new page | 220ms | ease-out | None | Web Animations API; free alternative CSS keyframes | CDP |
| 15 | Console cycle | Pointer hops, transform | Target to target in steps | 100ms per hop | ease | None | Script positioning with CSS transition | CDP |
| 16 | Console cycle | Ghost highlight, transform and opacity | Previous element to next element | About 1050ms to 1100ms, fade 300ms | cubic-bezier(0.45, 0.05, 0.25, 1) | None | Web Animations API; free alternative CSS transitions | CDP |
| 17 | Console cycle | Tab indicator, transform and width | Previous tab to next tab | 300ms | ease-out | None | CSS transitions | CDP |
| 18 | Scroll | Navigation bar background and shadow | Transparent to filled with hairline | 200ms shadow, background on shared token 300ms | ease | Fires past a small scroll threshold, reverses at top | Script scroll listener; free alternative IntersectionObserver sentinel | CDP |
| 19 | Hover or focus | Primary pill padding and arrow | 22px sides to 32px right, 12px left | 350ms padding, 200ms background | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transitions | CSS |
| 20 | Hover or focus | Wordmark cell label and mark | Label 4px low and transparent, mark sharp, to label settled and mark blurred | 300ms opacity, 400ms transform and filter | ease and cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transitions | CSS |
| 21 | Hover or focus | Workflow card scene rows, opacity and status rings | Resting mid-run state to completed sequence | 350ms row fades, staggered | ease | None | CSS transitions with transition-delay; free alternative script sequencing | CSS |
| 22 | Hover or focus | Submit scene typed characters, max-width | Hidden characters to revealed | 0ms per character, 55ms stagger after field delay | step reveal | None | CSS transition-delay per character | CSS |
| 23 | Continuous in scene | Caret blink, opacity | Visible to hidden | 1000ms loop | steps(1) | None | CSS keyframes | CDP |
| 24 | Scene state | Spinner rotation | 0deg to 360deg | 700ms loop | linear | None | CSS keyframes | CDP |
| 25 | Hover or focus | Text link arrows, transform | Resting to shifted right | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transitions | CSS |
| 26 | Feature scene cycle | Authentication checkbox check, opacity and scale | Scale 0.6 transparent to scale 1 opaque | 200ms opacity, 250ms transform | ease and cubic-bezier(0.22, 1, 0.36, 1) | Starts when panel enters viewport | CSS transitions driven by script state | CSS |
| 27 | Feature scene cycle | Agent pointer, transform and opacity, click ring | Travel between targets, ring expands | 700ms travel, 300ms fade, ring 600ms after 350ms delay | cubic-bezier(0.65, 0, 0.35, 1), ease, ease-out | Starts in viewport, pauses off-screen | Script positioning; free alternative CSS offset path | CSS |
| 28 | Feature scene cycle | Waterfall rows, opacity and background | Hidden to visible in sequence | 250ms per row | ease | Starts in viewport | CSS transitions with delays | CDP |
| 29 | Feature scene cycle | Observability capture, opacity; thumbnails shadow and opacity | Capture enters; active thumbnail emphasised | 400ms capture, 300ms thumbnails | ease | Starts in viewport | CSS keyframes and transitions | CDP |
| 30 | Scroll into view | Fade-up blocks, opacity and transform | Offset and transparent to settled | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Once, at intersection | IntersectionObserver plus CSS class; free alternative scroll-driven animations | CSS |
| 31 | Hover | Mega menu viewport height, section opacity and transform, item arrows | Closed to open panel | 300ms height, 200ms opacity, 300ms slide, arrows 200ms and 250ms | cubic-bezier(0.22, 1, 0.36, 1) and ease | None | CSS transitions with script state | CSS |
| 32 | Tap | Mobile menu opacity and visibility, hamburger bars | Closed to open, bars to cross | 200ms menu, 300ms bars | ease and cubic-bezier(0.22, 1, 0.36, 1) | Locks body scroll while open | CSS transitions | CSS |
| 33 | Hover | Story placeholder inner image, transform | Scale 1 to slight zoom | 400ms | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | CSS |

Untriggered and honestly labelled: the mega menu, mobile menu, copy-pill confirmation, and hover-completed workflow states were specified from stylesheet values and were not all exercised in the rendered capture, which covered load, scroll, and the ambient console cycle. Their timings are CSS-sourced as marked. No video element exists on the page; all movement is CSS, script, and canvas-free DOM choreography.

## Responsive

Breakpoints at 1199px, 1024px, 960px, 900px, 860px, 768px, 640px, 600px, 480px, and 360px. The container gutter clamp handles most scaling. At 960px and below, feature panels stack to one column with automatic height, copy padded 12px by 12px by 4px, and the scene below. At 900px the navigation collapses to the hamburger pattern and centre links hide. At 768px the hero top padding becomes navigation height plus 64px, the headline floor drops to 32px so the first line still fits, the subtitle becomes 17px with a 32em cap, the stage margin becomes 72px with 24px vertical padding, workflow and story grids become one column, trust cells drop to 200px minimum height, and section headlines step down. The wordmark wall switches to three columns by two rows with 88px cells. Hover-only scenes gain a tap and focus equivalent, and on touch devices the completed state shows when the card enters the viewport. Nothing may overflow horizontally at 390px wide; the rendered check at that width showed a 37.226px headline and no horizontal overflow, with a total page height near eleven and a half thousand pixels.

## What does not exist

No pricing table, no sign-up or sign-in form, no dashboard, no documentation pages, no blog, no video player, no chat widget, no cookie banner in the replica, no light theme, no search, no language switcher, and no real customer logos, screenshots, or photographs. Buttons and links are inert. The console and scenes are choreographed mock-ups; they do not connect to any service, store credentials, or accept input beyond hover, focus, and the copy-pill label swap.

## Build

Build one static page with semantic landmarks: header, main, sections with labelled headings, and footer. Keep the console and scenes as nested decorative markup with aria-hidden true and one visually hidden summary each. Drive cycles with a small script using IntersectionObserver to start and pause scene loops off-screen, requestAnimationFrame only where a pointer path needs easing, and class toggles for state; stagger reveal blocks by setting a per-element transition delay of index multiplied by 100ms. Use registered custom properties for the ambient gradient with a static fallback. Draw every icon as inline SVG stroke paths; favicon tiles and story media are labelled placeholder boxes with initials. Fonts load from a system stack or a self-hosted grotesque; never depend on a third-party font service for layout. Ship no analytics, no external requests, and no images.

## Verify

Check at 1920px, 1280px, 900px, 768px, and 390px widths: headline fills its line, gutter clamps correctly, grids rule cleanly with 1px gaps, and nothing overflows horizontally. Time the hero entrance delays, the 50000ms ambient cycle start, avatar spring, console view changes, pointer hops, and hover completions against the motion table. Keyboard through navigation, mega menu, copy pill, cards, and links confirming visible focus and that hover scenes also complete on focus. Enable reduced motion and confirm all loops stop with content fully visible. Disable JavaScript and confirm the page reads completely. Search the finished source for currency symbols, real brand names, and any address ending a sentence, and confirm none exist.
