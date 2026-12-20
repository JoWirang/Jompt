---
title: Relaypost
sourceUrl: https://loops.so
siteType: Tech & SaaS
author: agot
tags: email platform, marketing automation, transactional email, agent demo, developer tools
---

# Relaypost

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a modern email-platform marketing homepage. Work from this specification alone. Every brand, company, person, product, metric, and sentence below is fictional and must be used exactly as written; do not substitute real-world company names, real customer names, real assistant names, or copied marketing copy from anywhere else. The page is dense with small animated product demos, so treat the motion table in section 8A as a contract, not decoration.

## Goal

Build one responsive homepage for Relaypost, a fictional platform that sends marketing campaigns, behaviour-triggered lifecycle sequences, and transactional email from one product. Top to bottom the page reads as: a slim top navigation; a centred hero with a short headline, one supporting sentence, two pill buttons, and a large animated agent-and-product demo panel; a customer wordmark strip with "customer since" captions; then a repeating rhythm of feature sections, each pairing a headline and a short paragraph with a living miniature of the product (a workflow canvas, a theme editor, a segments dashboard, a code panel, an integrations grid, a deliverability board); a customer-stories band with three large statistics; a final call-to-action panel; and a multi-column footer with a status line. A fixed side section-index rail and a book-a-demo dialog complete the page. The visual character is quiet and paper-like: warm off-white surfaces, near-black warm ink, hairline warm-grey borders, small radii, one restrained orange accent, and fast, soft interface motion. There is no hero video and no autoplaying media anywhere; every moving thing is interface animation.

## Rules

1. Use only the fictional names, copy, statistics, and labels in this specification. Never invent a real company, customer, assistant, integration, or person name.
2. Write every amount, count, percentage, and duration in marketing copy in words (for example "ten million plus"), never with a currency symbol and never as a bare numeral in prose. Pixel, millisecond, and easing values in the specification itself stay numeric.
3. All imagery is drawn interface: panels, cards, nodes, charts, and wordmarks built with markup and CSS. Do not use photographs of people, stock photography, or external image files.
4. Email addresses and links that need a host use a fictional host written mid-sentence, for example write to hello@relaypost.example for a walkthrough, and never place that host at the end of a sentence.
5. Motion must match section 8A: trigger, element, from-to values, duration, delay, stagger, and easing. Where a row says the easing was measured in CSS, use that curve even if a runtime capture reported a simpler value.
6. Every demo panel must settle into a complete, readable final state. Animation is an entrance and a gentle cycle, never a gate that hides content if scripts fail; with scripting disabled the final state of each panel is visible.
7. Honour prefers-reduced-motion: replace entrances, cycles, shimmer, and progress bars with instant final states, keep opacity changes at most one hundred milliseconds, and stop all infinite animation.
8. Keep the page fully responsive with no horizontal scrolling at three hundred ninety pixels wide, and keep every interactive control reachable by keyboard with a visible focus ring.

## Replica Specification

## §1 Palette and type

The palette is a warm paper scale with one hot accent. Page background and large panels use #f9f9f8; raised cards and the demo surfaces use #fdfdfc and pure #ffffff; sunken element fills use #f1f0ef; hairline borders step through #e9e8e6, #e2e1de, and #dad9d6, with #cfceca for stronger dividers. Primary ink is #21201c, secondary text is #494844, muted captions are #63635e, and faint labels are #b5b3ad. The single saturated accent is a signal orange, #fc5200, used sparingly for a live dot, a chart highlight, and one underline stroke; a chartreuse #b7f719 appears only inside one small status chip in the engineering demo, and a soft rose #fca5a5 only for a suppressed-message state. Code panels invert to #191918 with #eeeeec text. Shadows are warm and shallow: a one-pixel inset top highlight plus a soft drop shadow of two to five pixels at roughly twelve percent ink opacity; never use blue-grey shadows.

Typography pairs a neutral grotesque sans for interface and headlines with a soft serif for occasional italic emphasis words inside headlines, and a mono face for code, keyboard hints, and tiny eyebrow labels. Headlines use the display cut of the sans at tight letter-spacing; body copy is fifteen to sixteen pixels with a line-height near one point five; interface text inside demos is eleven to fourteen pixels; eyebrow labels are eleven to twelve pixels, uppercase, letter-spaced, in muted #63635e. The hero headline is forty-four pixels on mobile and scales up on desktop; section headlines sit near thirty-four to forty-four pixels. Buttons are full pills with a minimum height of thirty-six pixels and eight by twelve pixels of padding. Card radii run from six to fourteen pixels, small chips four to seven pixels, and avatars and status dots are perfect circles. Layout containers cap near twelve hundred pixels with forty-eight-pixel side margins inside demo panels.

## §2 Top navigation

A slim bar sits at the top on the page background, separated from the hero by a hairline border in #e9e8e6. On the left is the Relaypost wordmark: a small circular glyph of two interlocking arcs followed by the name in semibold ink. Centre-left links read Product, Guides, Customers, Pricing, and Docs in fourteen-pixel medium text, colour #494844, darkening to #21201c on hover. On the right sit a plain "Log in" link and a dark pill button labelled "Start for free" with white text on a #21201c gradient. The whole bar fades in on load over four hundred sixty-seven milliseconds. On narrow screens the centre links collapse behind a menu button; the wordmark and the dark pill remain visible. A "Skip to content" link is the first focusable element and appears only on keyboard focus.

## §3 Hero and agent demo

The hero is centred. A small pill eyebrow above the headline reads "One platform for every email" in muted text on a #f1f0ef fill. The headline itself is short and two lines at most, for example "Send product email your whole team can edit", with one word set in the serif italic for contrast. Beneath it, one sentence explains that transactional messages, behaviour-triggered sequences, and marketing campaigns run from one interface and one programming interface. Two pill buttons follow: the dark "Start for free" and a white outlined "Book a demo" with a #dad9d6 border. The three hero text blocks rise twelve pixels while fading in, staggered by roughly sixty milliseconds, and the buttons share the same entrance.

Below the buttons sits the centrepiece: a wide rounded panel, radius near fourteen pixels, border #e2e1de, surface #fdfdfc, containing a two-part animated demo. The left part is an assistant chat: tabs labelled with three fictional assistant names plus "Terminal" and "You", a user message asking the assistant to build an onboarding sequence for a fictional workspace, and a reply describing a contact-added trigger, a welcome email, a one-day timer, and a branch, noting that checks pass and the result stays a draft. A reply field at the bottom shows a blinking caret. The right part is a miniature of the product itself: a browser-chrome bar with a fictional app address, a left rail listing Home, Templates, Campaigns, Sequences, Transactional, Audience, and Forms, and a home view with count cards for campaigns, sequences, and transactional messages, plus template rows with small emoji-free glyph chips. Chat bubbles, cards, and nodes enter in a choreographed cascade when the panel scrolls into view, then the demo cycles through its states on a long progress bar of about nineteen seconds before restarting; a tab progress indicator fills linearly across that cycle. A caption strip under the panel offers "Try with" buttons for the three fictional assistants and a link to set up another client. On mobile the chat stacks above the product miniature and the left rail collapses to icons.

## §4 Customer wordmark strip

Directly under the hero demo, a quiet strip lists ten fictional customer wordmarks, each rendered as styled text rather than a logo image, each paired with a caption in the form "customer since" followed by a month and year written in words, for example "customer since December two thousand twenty-two". Wordmarks sit in muted #63635e and darken on hover; a final "More" link with a right arrow closes the row. The strip wraps to multiple rows on smaller screens and each wordmark reveals with the same four-hundred-twenty-millisecond fade used by the hero caption buttons, staggered by about forty-nine milliseconds. No customer is given a photograph, a quotation, or a metric in this strip; it is names and dates only.

## §5 Lifecycle sequences section

The first feature section headline reads "Lifecycle sequences that run themselves", followed by a paragraph about reaching users after they close the tab, naming onboarding, activation, upgrade, and winback messages set up once and improved over time. The demo beside the copy is a workflow canvas on a dotted paper background: a "Contact added" trigger node, a "Send email" welcome node, a three-way branch node, audience-filter nodes, further send nodes, and an exit node, connected by curved lines with small arrowheads. Two small toggle chips labelled "Human" and "Agent" sit above the canvas, with the active chip filled dark. Nodes fade and rise in sequence when the section enters the viewport, the canvas background fades first over two hundred twenty milliseconds, and each node follows over two hundred sixty milliseconds. Under the copy, a "Learn" row lists three documentation links (Triggers, Branching, Playbooks) and a "More" link, in small text with hairline separators. This Learn row pattern repeats at the foot of every feature section with section-specific labels.

## §6 Theme editor section

The second feature section headline reads "Design every email from one theme", with copy about themes and components carrying a brand into every message, edited by hand or with an assistant. The demo shows an email editor miniature: a toolbar, a left panel of reusable components, a centred email canvas with a headline, a paragraph, and a button, and a right panel of style controls with colour swatches drawn from the section 1 palette. A "Loading interactive preview" state with a small spinner may flash briefly before the editor settles, mirroring a lazy-loaded preview; the spinner rotates once per eight hundred milliseconds while visible. Theme swatches cross-fade when the demo cycles, using a scale-from-ninety-two-percent swap over roughly two hundred twenty milliseconds. Human and Agent toggle chips appear again above the panel, reinforcing that both can edit.

## §7 Marketing and segments section

The third feature section headline reads "Email marketing in sync with product", with copy about seeing which messages lead to upgrades, lower churn, and add revenue, and segments that stay current as properties change. The demo is a compact analytics board: a goal-conversions card with three rows (a free-to-paid row, an onboarding-complete row, and a referral-click row) each showing a count and percentage written in words in the visible copy, and a saved-segments card listing three segments (paying customers, recent signups, and people who did not open the last campaign) with their filter descriptions in mono text. Rows cascade in with a two-hundred-sixty-millisecond rise staggered by forty-eight milliseconds, like a checklist being ticked off. Small bar meters beside each conversion row fill to their proportion after the rows land.

## §8 Engineering section

The fourth feature section headline reads "An easy yes from engineering", with copy about connecting product data and stressing the small setup details. The demo is a dark code panel on #191918 showing a create-contact request: a method chip, a fictional endpoint address written mid-line, and a JSON body with an email field, first and last name fields holding fictional placeholder names, a source field, a subscribed flag, and a group field, syntax-coloured in soft greens, oranges, and greys. Below the panel, an install command row shows a package-manager command in mono with a copy button, a weekly-downloads caption written in words, and a row of fictional language and framework chips. Code lines fade in over two hundred milliseconds each with a short stagger, and a shimmer sweep crosses the install row once over twelve hundred milliseconds. A companion card, "Send this to your engineering team", shows a pre-written note with a subject line, two sentences, and three labelled links (interface reference, integrations, and software kits), plus Copy and Email buttons; copying shows a brief check state. The fictional host in the note appears mid-sentence only, for example the note points readers to relaypost.example for the full reference and then continues the sentence.

## §9 Integrations section

The fifth feature section headline reads "Works with the tools you already use", with copy about backfilling contacts from a spreadsheet upload and keeping them current through an integration. The demo is a grid of ten fictional integration tiles, each a rounded square with a simple geometric glyph and a name label beneath, plus a "View all" tile. Tiles reveal with the four-hundred-twenty-millisecond fade and a forty-nine-millisecond stagger. Hovering a tile lifts it two pixels and deepens its border from #e2e1de to #cfceca. The Learn row here lists billing events, user sync, and auth sync topics in generic words, never naming a real vendor.

## §10 Deliverability section

The sixth feature section headline reads "Built-in protection for sender reputation", with copy about the team reviewing sending, and hard bounces and spam complaints being suppressed automatically. The demo is a sending board: a health summary chip reading "Healthy" and "Handled for you", then rows for individual messages (a welcome email, a password reset, a monthly update) each with a status pill such as Suppressed, Delivered, Batched, or Retrying, the suppressed state tinted with the rose #fca5a5 and the delivered state with a soft green. Rows rise in over four hundred twenty milliseconds staggered by forty milliseconds, status dots pop in last at about seven hundred sixty milliseconds of delay, and a drawn check or shield line completes over nine hundred milliseconds. A safeguards list names manual review, send pacing, bounce suppression, and retries, each with a small check glyph that draws itself over two hundred eighty milliseconds.

## §11 Customer stories and final call to action

A stories section headline reads "See why teams stay with Relaypost", with copy about retention and building for existing customers. Three large statistic cards follow, each with an oversized numeral-free figure written in words: "one hundred percent" of one fictional customer's email, "forty percent" average open rate on product updates, and "ten million plus" emails sent in a year, each with a "Read the story" link. Cards rise on scroll with the standard fade. The final call-to-action panel is a wide rounded card on #f1f0ef with a two-line headline "Start sending better email today", one supporting sentence naming marketing, lifecycle, and transactional email in one platform, and the same pair of pill buttons as the hero. A small book-a-demo card with a calendar glyph, a "Choose a time" caption, and animated day dots sits beside or beneath the buttons and opens the booking dialog.

## §12 Footer, section rail, and booking dialog

The footer has four link columns headed Company, Product, Resources, and Connect, listing customers, about, careers, credits, pricing, documentation, templates, examples, comparisons, changelog, free tools, agent setup, and migration, plus email and social links named generically. A bottom row carries a copyright line with a fictional company name and the year in words, links for privacy, terms, trust, and data agreements, a note inviting agents to post feedback to a fictional endpoint written mid-sentence, and a green-dot status line reading "All systems operational". A fixed rail on the right edge, vertically centred, shows small tick marks for each major section; it fades in over three hundred milliseconds once the hero is scrolled past, the active tick widens from fourteen to twenty-eight pixels over two hundred milliseconds, and clicking a tick smooth-scrolls to its section. The book-a-demo dialog opens from any "Book a demo" button: a centred card enters over one hundred ninety-six milliseconds, calendar day dots pop in at one hundred fifty-four milliseconds each, list items slide at one hundred sixty-eight milliseconds, divider lines draw at one hundred ninety-six milliseconds, and a small arrow nudges at one hundred sixty-eight milliseconds; closing reverses the fade over one hundred milliseconds. The dialog traps focus, closes on Escape, and returns focus to the button that opened it.

## §8A Motion Table

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Top navigation opacity | 0 → 1 | 467ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered duration; CSS measured easing |
| 2 | Page load | Hero text blocks opacity and translateY | 0 and 12px → 1 and 0px | 350ms, delays about 58ms, 496ms, 613ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered; CSS keyframe from-values |
| 3 | Scroll into view | Wordmark and caption buttons opacity and translateY | 0 and 8px → 1 and 0px | 420ms, stagger about 49ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 4 | Hover / press | Pill buttons background, border, colour | surface swap | 180ms, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured inline |
| 5 | Hover / press | Pill buttons shadow and transform | flat → raised, scale 1 → 1.01 | shadow 220ms, transform 220ms | shadow cubic-bezier(0.23, 1, 0.32, 1); transform cubic-bezier(0.34, 1.56, 0.64, 1) | CSS measured inline |
| 6 | Demo cycle | Hero demo tab progress bar width | 0% → 100% | 19060ms linear, then cycle restarts | linear | CDP rendered |
| 7 | Demo state change | Chat bubbles and cards opacity and translateY | 0 and 10px → 1 and 0px | bubble 360ms, card 340ms, rise 320ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured; CDP confirmed |
| 8 | Demo state change | Demo page swap opacity | 1 → 0 out, 0 → 1 in | out 100ms, in 240ms | out linear, in cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 9 | Demo state change | Workflow node entrance opacity and scale | 0 and 0.96 → 1 and 1 | 320ms, delays 70ms to 180ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 10 | Demo state change | Connector line draw stroke-dashoffset | full → 0 | 200ms, delays 70ms and 140ms | linear | CDP rendered |
| 11 | Demo state change | Check mark draw | hidden → drawn | 280ms, delay 30ms | linear | CDP rendered |
| 12 | Scroll into view | Lifecycle canvas background opacity | 0 → 1 | 220ms | ease-out | CDP rendered |
| 13 | Scroll into view | Lifecycle nodes opacity and translateY | 0 and 8px → 1 and 0px | 260ms, stagger about 60ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 14 | Scroll into view | Segments checklist rows opacity and translateY | 0 and 8px → 1 and 0px | 260ms, stagger 48ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 15 | Scroll into view | Engineering code lines opacity | 0 → 1 | 200ms, short stagger | ease-out | CDP rendered |
| 16 | Scroll into view | Install row shimmer background-position | left → right sweep | 1200ms, once | linear | CDP rendered |
| 17 | Scroll into view | Deliverability rows opacity and translateY | 0 and 10px → 1 and 0px | 420ms, stagger 40ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 18 | Scroll into view | Deliverability status dots scale | 0 → 1 | 320ms, delay about 760ms | cubic-bezier(0.34, 1.56, 0.64, 1) | CDP rendered |
| 19 | Scroll into view | Shield or check outline draw | hidden → drawn | 900ms | linear | CDP rendered |
| 20 | Scroll | Section rail opacity | 0 → 1 | 300ms | ease | CSS measured inline; CDP confirmed |
| 21 | Scroll / hover | Section rail tick width, height, background | 14px → 28px wide, 3px tall | 200ms | ease | CSS measured inline; CDP confirmed |
| 22 | Open dialog | Booking card opacity and scale | 0 and 0.98 → 1 and 1 | 196ms, delay about 1050ms in capture because it was scroll-triggered; use delay 0ms on click | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 23 | Open dialog | Calendar day dots scale | 0 → 1 | 154ms each, stagger about 30ms | cubic-bezier(0.34, 1.56, 0.64, 1) | CDP rendered |
| 24 | Open dialog | Booking list items and arrow | offset → rest | items 168ms, arrow 168ms, divider lines 196ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| 25 | Hover | Text links colour and underline offset | muted → ink | 150ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CSS measured |
| 26 | Demo cycle | Ribbon cap sweep (script-driven) | off-panel → across | 1990ms | linear | CDP rendered, script animation |
| 27 | Demo cycle | Script-driven panel accents | various | 1450ms, eight instances | linear | CDP rendered, script animation |
| 28 | Loading state | Preview spinner rotation | 0deg → 360deg | 800ms, infinite while loading | linear | CSS measured |
| 29 | Loading state | Chat caret blink opacity | 1 → 0 → 1 | 760ms, infinite, steps | steps(1, end) | CSS measured |
| 30 | Theme swap | Editor theme preview opacity and scale | 0 and 0.92 → 1 and 1 | 220ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured keyframes |

Capture honesty note: durations and delays above come from a rendered capture of the reference page (two hundred five animation events) reconciled against measured CSS; the capture reported a plain linear easing for stylesheet animations, so easing values are the measured CSS curves. No live browser session was available to this specification's author, so interactive states such as the booking dialog and demo tabs are specified from the fetched document structure and stylesheet rather than from operated clicks, and their triggers should be implemented as described even where a delay could not be observed directly.

## Responsive

Breakpoints follow a four-step ladder: wide desktop at twelve hundred pixels and up, small desktop and tablet from eight hundred ten to eleven hundred ninety-nine, large phone from five hundred to eight hundred nine, and small phone below five hundred. The hero headline is forty-four pixels at three hundred ninety pixels wide with no horizontal overflow, and the page is long, roughly nine thousand pixels of scroll on mobile. Feature sections stack copy above demo below eight hundred ten pixels; the workflow canvas keeps its nodes but tightens spacing; the integrations grid drops from five columns to two; footer columns wrap two by two, then one by one. The section rail hides below eight hundred ten pixels. Hover-only lifts and underline animations are disabled on coarse pointers, replaced by press states. Demo panels keep a minimum readable text size of eleven pixels and scroll internally rather than shrinking type further.

## What does not exist

There is no video anywhere on the page, no autoplaying media, no photograph of any person, and no customer portrait or logo image; wordmarks are styled text. There is no pricing table, no price of any kind, no currency figure, and no checkout. There is no dark-mode toggle, no language switcher, no search box, no cookie banner in the specification, no testimonial carousel, no blog feed, and no map. The assistant names, customer names, integration names, statistics, and the company in the copyright line are all fictional; nothing on the page names a real business. The demos are illustrative miniatures, not a working product: the chat does not accept real messages, the editor does not send email, and the booking dialog does not reserve a real time.

## Build

Build a single self-contained page with semantic landmarks: header navigation, main with one section per feature, and a footer. Use CSS custom properties for the palette tokens in section 1 so every panel shares them. Implement each demo as ordinary markup whose final state is the default, then layer entrances with an intersection observer that adds a revealed class once per section; cycle the hero demo with a timer aligned to the nineteen-second progress bar, pausing when the panel is off-screen or the tab is hidden. A small animation library with spring and stagger support, or plain CSS animations plus the Web Animations API, both suffice; no heavy framework is required, and a free alternative to any commercial motion tool is the native Web Animations API. The booking dialog uses the native dialog element or an equivalent focus-trapped overlay. All icons are inline SVG strokes. Keep total scripting modest: reveal observation, demo cycling, dialog handling, copy-to-clipboard feedback, and the section rail are the only behaviours.

## Verify

Check the finished page against this list. The header, hero, wordmark strip, six feature sections, stories, final call to action, and footer appear in order with the exact fictional copy. Every statistic and amount in visible copy is written in words with no currency symbol anywhere. No real company, customer, assistant, or integration name appears, and no photograph is used. At three hundred ninety pixels wide there is no horizontal scrolling and the hero headline measures forty-four pixels. Each motion row in section 8A can be triggered and matches its duration, delay, stagger, and easing within a frame or two. With scripting disabled, every demo shows its final readable state. With prefers-reduced-motion enabled, entrances and cycles are instant and nothing animates infinitely. The booking dialog opens from every demo button, traps focus, closes on Escape, and returns focus. Keyboard focus is visible on every link, button, tick, and tile.
