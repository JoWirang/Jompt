---
title: Clarivo Support
sourceUrl: https://canto.framer.ai/
siteType: Tech & SaaS
author: tole
tags: ai-support, saas-landing, product-tabs, logo-marquee, dark-dashboard
---

# Clarivo Support

## Role

You are a front-end developer building the homepage of Clarivo, a fictional AI customer-support platform for modern service teams. Build one long marketing page only: a slim top bar, a centred hero with two buttons and a large dark dashboard panel, a short statement section, a continuously scrolling strip of fictional company names, a four-tab product section, six alternating feature rows, a dark closing call-to-action panel, and a footer. Every dashboard, screenshot, logo, and feature image is a labelled placeholder panel in flat tones; no real screenshot, photograph, logo artwork, video, or audio is loaded. The four product tabs work. Every other link and button is inert and navigates nowhere.

## Goal

The page should feel like a calm, premium software launch page: a very pale grey ground, white cards, black rounded-feeling headline type, and one saturated bright blue doing all the persuasive work. The hero is centred and spacious, with the promise stated in one large sentence, a single supporting line, two pill buttons side by side, and then a wide dark product panel that gives the pale page its weight. Below that, the page alternates quiet centred statements, a moving ribbon of company names, a tabbed product tour, and six generous feature rows that alternate sides. A near-black closing panel repeats the invitation before a plain footer. Motion is soft and plentiful but never frantic: hero pieces rise and fade in a staggered sequence on load, sections fade and rise as they enter the viewport, the company ribbon drifts left in a steady loop, and small links and cards brighten from partial opacity under the pointer. Nothing bounces, spins, or flashes.

## Rules

- Use only the fictional product name, company names, headings, and copy in this prompt. Invent no further customers, prices, metrics, testimonials, integrations, or contact details beyond the single example email in the footer.
- Keep the palette to the measured hex values in §1. Add no further hex anywhere, including shadows, borders, gradients, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the §8A motion table, which is built from rendered capture timings first. Where a timing is not recorded, change the element instantly or keep it settled; never invent a duration.
- The four product tabs must work: "The Inbox" is open by default, clicking a tab swaps the panel and moves the active tab pill, and the swap itself is instant because its timing was not isolated in the capture.
- Three tab panels and all six feature rows show headings and placeholder panels only. Their body copy was not captured, so invent none.
- Footer columns show their three headings only; no footer link labels were captured, so render none under them.
- No banner, consent prompt, popup, chat widget, login, signup, demo-booking form, pricing page, documentation page, or help page exists in this build.
- Placeholder panels carry centred labels at partial opacity describing what would sit there, for example "Dashboard panel: conversation queue with reply drafts". Labels are part of the build, not captions beneath it.

# Replica Specification

## §1 Palette and type

A small measured palette carries the whole page:

- `#3d4ff5` — saturated bright blue, the principal accent: primary buttons, the active tab pill, small labels, and fine highlights.
- `#7a88ff` — a softer periwinkle blue, used for secondary accents, chart-like bars inside placeholder panels, and quiet highlights on dark surfaces.
- `#97a9ff` — the palest blue of the family, used for faint glows, inactive tab text on dark, and the lightest placeholder details.
- `#34c759` — a clear green, reserved for small "resolved" or "online" status dots and ticks inside the dashboard placeholders.
- `#0b0b0d` — near-black, the darkest surface: the closing call-to-action panel and the deepest parts of the dashboard panels.
- `#141518` — dark charcoal, the main fill of the hero dashboard panel and the tab screenshot panels.
- `#181818` — a close charcoal sibling, used for inner cards and rows inside those dark panels so layers separate without borders.

Everything else is a colour word, never a further hex value. The page ground is a very pale grey, barely darker than white. Cards, the top bar, and the tab section sit on white. Headlines and body text on pale surfaces are black, with secondary copy in a medium grey. Text on the dark panels is white, with secondary lines in light grey and accents in the measured blues. Company names in the scrolling strip are black at partial opacity. Placeholder panels inside the feature rows use flat pale tones described in words — pale blue-grey, soft lilac-grey, warm light grey — with their labels centred in black at partial opacity. There are no photographic gradients; any softness comes from flat tones and generous corner rounding.

Type works in three voices. The display voice is a bold, slightly rounded plain sans-serif with tight letter spacing, used large for the hero headline, medium-large for section headings, and medium for feature-row headings. The working voice is a regular plain sans-serif at small-to-medium size for subcopy, tab labels, buttons, and footer text. The third voice is a small monospace style used sparingly for tiny labels, status words, and placeholder annotations inside the dark dashboard panels, usually in the pale blue or light grey. Small section labels are uppercase with wide letter spacing. Buttons and the active tab are fully rounded pills. Cards and panels carry large, soft corner radii, roughly a card's own padding in feel, and shadows are soft, wide, and black at low opacity. The overall geometry is friendly and rounded rather than sharp.

## Top bar

A slim white top bar sits at the top of the page. On the left is the wordmark "Clarivo" in bold black sans-serif, with a small bright-blue rounded square mark before it. In the centre are four navigation items in a row: "Product", "Pricing", "Docs", and "Help", in small black text resting at partial opacity. On the right are "Sign in" in small black text and a bright-blue pill button reading "Book Demo" in white. All six items are inert: clicking them does nothing and navigates nowhere, and no menu opens from any of them on wide screens. Under the pointer, the centre navigation items and other small links brighten from 0.8 opacity to full opacity over 200 ms with the easing cubic-bezier(0.4, 0, 0, 1), then settle back when the pointer leaves; the blue button itself shows no recorded change on hover and simply rests. The bar does not shrink or change shape on scroll.

## Hero

The hero is centred on the pale grey ground with generous space above and below. A small uppercase label in bright blue sits above the headline, reading "AI SUPPORT, HANDLED". The headline is set large, bold, black, and tight, wrapping over two or three centred lines: "AI agents that resolve every customer conversation". Beneath it, one centred paragraph in medium grey reads: "Clarivo answers customer conversations instantly — drafting replies, completing actions, and knowing exactly when to bring in a human." Below the paragraph, two pill buttons sit side by side: a bright-blue primary reading "Book a demo" in white, and a white secondary with a light grey border reading "See how it works" in black. Both are inert.

Beneath the buttons sits the hero's weight: a very wide, dark dashboard panel with large rounded corners, filled with the measured charcoal tones. Inside it, placeholder structure suggests a support workspace without drawing a real screenshot: a narrow darker sidebar column with small pale rows, a central conversation list of inner charcoal cards with light-grey label lines and small green status dots, and a right-hand reply panel with pale blue accent bars. A centred label at partial opacity reads "Dashboard panel: conversation queue with reply drafts". No real text, avatar, or chart is rendered inside; the inner rows are flat bars and dots only.

On load, the hero assembles in a staggered rise-and-fade. The label and headline pieces fade from near-invisible while rising about 12 to 16 pixels, over 450 ms to 800 ms with delays stepping from 0 ms through 180 ms, 600 ms, 680 ms, 760 ms, and 840 ms, all with the easing cubic-bezier(0.4, 0, 0, 1) for the longer pieces and cubic-bezier(0.44, 0, 0.56, 1) for the 450 ms pieces. The two buttons rise about 16 pixels and fade in over 800 ms, delayed 750 ms and 830 ms. The dashboard panel arrives last and largest: it fades in while scaling from 0.9 to full size and rising about 24 pixels, over 1200 ms after a 550 ms delay, with cubic-bezier(0.4, 0, 0, 1). Text may look briefly soft mid-transition; by roughly two seconds everything rests sharp and fully opaque. Reloading replays the same sequence. Under reduced motion, the whole hero renders immediately in its final state.

## Statement and company strip

Below the hero, a centred statement section opens with the heading "Your support team, now ten times faster" in large bold black type. One supporting line in medium grey sits beneath it: "Customer support should not be a cost centre. It should be your best product." Nothing else accompanies the statement — no button, statistic, or image.

Under the statement, a small uppercase label in medium grey reads "TRUSTED BY TEAMS LIKE". Beneath it, a single-row strip of eight fictional company names scrolls continuously leftwards in a seamless loop: "Lumenfield", "Northmere", "Brightlane", "Fernholt", "Vantage Row", "Cloudhaven", "Horizon Labs", and "Atlas Row". The names are set in a plain sans-serif at medium size, black at partial opacity, evenly spaced, with the row cropped at both edges of its container and the sequence repeated so the loop never shows a gap. One full loop takes 10000 ms, linear, restarting seamlessly; the strip never pauses, reverses, or responds to the pointer. Under reduced motion the strip rests static with the first names visible. The statement heading, its supporting line, and the strip label fade and rise into view on scroll like the rest of the page, as described in §8A.

## Product tabs

The product section is a white card with large rounded corners on the pale ground. Across its top sits a row of four tab buttons: "The Inbox", "Insights", "Knowledge", and "Escalations". The active tab carries a bright-blue pill behind its label with white text; inactive tabs are plain black text at partial opacity on white. "The Inbox" is open by default.

Each panel pairs text on the left with a dark dashboard placeholder panel on the right, built from the same charcoal tones, inner cards, green status dots, and pale blue bars as the hero panel, with its own centred label. The default panel's text reads, as a heading, "The Inbox — every conversation at a glance", with one supporting line beneath: "The shared inbox your team will actually enjoy opening." Its placeholder label reads "Dashboard panel: unified inbox with priorities". The other three panels show only their heading and placeholder panel, with no body copy at all: "Insights" with the label "Dashboard panel: resolution charts and trends", "Knowledge" with "Dashboard panel: help-centre articles and sources", and "Escalations" with "Dashboard panel: human handoff queue". Do not invent supporting lines for these three.

Clicking a tab swaps the panel content and moves the active pill to the clicked tab. The swap is instant — no fade, blur, or slide is built, because that transition's timing was not isolated in the rendered capture — and the newly shown panel rests fully visible immediately. Inactive tab labels brighten from 0.8 opacity to full opacity under the pointer over 300 ms with the easing cubic-bezier(0.25, 0.1, 0.35, 1). Keyboard focus moves through the four tabs in order, and activating a focused tab swaps the panel the same way.

## Feature rows

Below the product card, six feature rows alternate sides down the page. Each row pairs a heading block on one side with a large rounded placeholder panel on the other; odd rows put the heading left and the panel right, even rows reverse them. The headings, in order, are:

- "AI-first by default, human when it matters"
- "Built for teams that care about great support"
- "Clarivo works where your customers already are"
- "Plays well with the tools in your stack"
- "Designed for teams of every size"
- "Enterprise-grade security and compliance"

Each heading is set in the bold display voice at medium-large size, black, left-aligned within its half. No body copy, bullet list, icon, link, or button accompanies any heading — that copy was not captured and none is invented. The placeholder panels are flat pale tones in words — pale blue-grey, soft lilac-grey, warm light grey, repeating — each with a centred label at partial opacity naming the scene, for example "Feature panel: agent drafting a reply", "Feature panel: team inbox on a laptop", "Feature panel: chat, email, and social channels", "Feature panel: integration tiles", "Feature panel: small team at work", and "Feature panel: security shield and audit log". Inside each panel, a few flat bars, dots, and rounded rectangles in white and the measured blues may suggest interface structure, but no readable fake text, logo, or photograph appears. Rows are generously spaced, and each row's heading and panel fade and rise into view on scroll with the page's standard reveal. Hovering a row changes nothing, and clicking does nothing.

## Closing call to action

Above the footer sits a wide, near-black rounded panel in the darkest measured tone. Centred inside it, a large bold white heading reads "Still doing support the slow way?" with one supporting line beneath in light grey: "Bring Clarivo into your stack." Below the line, two pill buttons sit side by side: a bright-blue primary reading "Book a demo" in white, and a dark charcoal secondary with a light border reading "See pricing" in white. Both are inert. Small pale-blue monospace annotations may sit in the panel's corners as decoration, but no further copy, form, or price appears. The heading, line, and buttons fade and rise into view on scroll with the standard reveal, the buttons arriving a step after the heading.

## Footer

The footer rests on the pale ground below the dark panel. On the left, the "Clarivo" wordmark repeats with its small blue mark, and beneath it the line "© 2025 Clarivo Labs. All rights reserved." in small medium-grey text, followed by the example contact "hello@clarivo.example" in small black text. To the right stand three columns headed "Product", "Company", and "Legal" in small bold black text, with nothing beneath any heading — no link labels were captured, so none are rendered. Along the footer's bottom edge, four small inert items sit in a row: "Terms", "Privacy", "Cookies", and "Status", in small medium-grey text, brightening to full opacity under the pointer over 200 ms with cubic-bezier(0.4, 0, 0, 1). Nothing in the footer navigates anywhere.

## §8A Motion Table

Rendered capture evidence governs this table. On desktop, 577 animations started; on mobile, 322 started. The dominant family in both captures is a 900 ms fade-and-rise with cubic-bezier(0.4, 0, 0, 1) and staggered delays, fired as elements enter the viewport during scrolling. Hero pieces use 450 ms, 800 ms, and 1200 ms variants on load. Small links and cards brighten from 0.8 opacity under the pointer. One 10000 ms linear animation drives the company strip. No tab-swap timing, hover effect on the primary blue button, or menu-panel timing was isolated, so those changes are instant or absent.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero label and headline rise | Load | Hero label, headline pieces | Fade from near-invisible while rising about 12–16 px, staggered | 450–800 ms | 0–840 ms, stepping 0, 180, 600, 680, 760, 840 | cubic-bezier(0.44, 0, 0.56, 1) at 450 ms; cubic-bezier(0.4, 0, 0, 1) at 800 ms | not recorded |
| Hero buttons rise | Load | "Book a demo" and "See how it works" | Fade in while rising about 16 px, one after the other | 800 ms | 750 ms and 830 ms | cubic-bezier(0.4, 0, 0, 1) | not recorded |
| Hero dashboard arrival | Load | Dark dashboard panel | Fade in while scaling from 0.9 to 1 and rising about 24 px | 1200 ms | 550 ms | cubic-bezier(0.4, 0, 0, 1) | not recorded |
| Scroll reveal | Scroll into viewport | Section headings, supporting lines, tab card, feature rows, closing panel pieces | Fade from near-invisible while rising about 8–16 px; siblings stagger | 900 ms | 50–600 ms, stepping through 100, 160, 200, 260, 300, 350, 400, 450, 500, 550, 600 | cubic-bezier(0.4, 0, 0, 1) | not recorded |
| Company strip loop | Load, continuous | Eight company names | Row drifts left seamlessly and repeats, cropped at both edges | 10000 ms per loop | 0 ms | linear | not recorded |
| Small link brighten | Hover | Top-bar navigation, footer bottom items | Opacity rises from 0.8 to 1 and settles back on leave | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0, 1) | not recorded |
| Tab label brighten | Hover | Inactive product tabs | Opacity rises from 0.8 to 1 and settles back on leave | 300 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.35, 1) | not recorded |
| Card and row brighten | Hover or tap | Small cards and rows inside panels | Opacity rises from 0.8 to 1 with a soft spring-like settle | 700 ms | 0 ms | spring-like linear curve as captured | not recorded |
| Tab panel swap | Click | Product tabs and panel | Panel content swaps and the active pill moves; timing not isolated, so the change is instant | not recorded | not recorded | not recorded | not recorded |
| Primary button hover | Hover | "Book Demo" and "Book a demo" | No visible change recorded; the button rests as it is | not recorded | not recorded | not recorded | not recorded |
| Mobile menu toggle | Tap | Narrow-screen menu button and panel | Panel appears and disappears; timing not isolated, so the change is instant | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, the hero and all sections render immediately in their final state, the company strip rests static, hover brightening still applies without movement, and tab swaps and the menu toggle remain instant.

## Responsive

Responsive behaviour was verified only at the two captured sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. At the narrow size the page is a single centred column and noticeably taller: the top bar collapses to the wordmark on the left and a menu button on the right, with the centre navigation, "Sign in", and "Book Demo" folded into a panel that the menu button toggles instantly. The hero headline wraps over more lines at a smaller size while staying centred and bold; the two hero buttons remain side by side, each narrower. The dashboard panel stays full-width with its inner structure simplified to fewer columns. The statement, company strip, and closing panel stack in reading order at full width, the strip still looping and cropped at both edges. The product card stacks its text above its placeholder panel, and the four tabs wrap into two rows of two if needed, keeping "The Inbox" first and active by default. Feature rows stack heading above panel in reading order, losing the alternation but keeping all six headings and labels. The footer's three column headings stack above the copyright line, and the four bottom items wrap. The same load stagger, 900 ms scroll reveals, strip loop, and brightening apply at the narrow size, with the same durations and easings. Nothing exists at one size that is absent at the other, apart from the menu button replacing the folded navigation.

## What does not exist

- No banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; every visual is a labelled placeholder panel with flat bars and dots.
- No login, signup, demo-booking form, checkout, pricing page, documentation page, or help page; every link and button outside the four product tabs and the narrow-screen menu button is inert.
- No body copy in the "Insights", "Knowledge", or "Escalations" tab panels, and no body copy, bullets, or links in any of the six feature rows.
- No footer link labels beneath "Product", "Company", or "Legal".
- No prices, metrics, testimonials, star ratings, customer logos as artwork, or named integrations.
- No hover effect on the primary blue buttons, no tab-swap fade or blur, and no animated menu slide; those timings were not recorded.
- No further hex colours beyond the seven measured values, and no proprietary typeface names.

## Build

Build one long homepage in a single page. Use the seven measured hex values exactly as given and colour words for everything else. Set headlines in a bold, slightly rounded plain sans-serif with tight spacing, body copy and controls in a regular plain sans-serif, and tiny labels and panel annotations in a small monospace style. Render the hero dashboard, tab panels, and feature images as labelled placeholder panels in the measured charcoals or flat pale tones, with inner bars, green status dots, and pale blue accents but no readable fake text. Implement the working four-tab product section with "The Inbox" open by default and instant panel swaps. Implement only the recorded motion: the staggered hero load sequence (450–800 ms pieces, buttons at 800 ms delayed 750 and 830 ms, dashboard scaling from 0.9 over 1200 ms after 550 ms), the 900 ms cubic-bezier(0.4, 0, 0, 1) scroll reveals with staggered delays between 50 and 600 ms, the 10000 ms linear company-strip loop, and the 200 ms, 300 ms, and 700 ms opacity brightening on small links, tab labels, and cards. Honour reduced motion by rendering everything settled and the strip static.

## Verify

Check that the top bar carries the wordmark, "Product", "Pricing", "Docs", "Help", "Sign in", and one blue "Book Demo" pill; that the hero shows the blue label, the headline "AI agents that resolve every customer conversation", its supporting line, the two buttons, and the wide dark dashboard placeholder, assembling in the staggered load sequence with the panel scaling from 0.9 over 1200 ms; that the statement and the looping eight-name company strip follow, one loop taking 10000 ms; that the four tabs swap panels instantly with "The Inbox" open first and only its panel carrying a supporting line; that the six feature headings alternate sides with labelled placeholder panels and no body copy; and that the near-black closing panel and the footer with its three bare column headings, example email, and four bottom items close the page. Scroll the full page and confirm sections fade and rise over 900 ms as they arrive, small links brighten from 0.8 opacity, and the primary buttons never change on hover. At a narrow width, confirm the menu button folds and unfolds the navigation instantly, the hero buttons stay side by side, and everything stacks in reading order. Confirm no banner, form, price, testimonial, extra hex colour, or invented copy appears anywhere.
