---
title: Northloop
sourceUrl: https://www.getcluster.ai/
siteType: Tech & SaaS
author: tole
tags: agentic-platform, lead-generation, dark-landing, prospecting, blog
---

# Northloop

## Role

You are a front-end developer building the website of Northloop, an agentic platform that automates business-to-business lead generation. The site has two views. The homepage is the primary build: a dark near-black landing page with a faint dotted grid, a thin dark header, a centred serif hero with a backing badge and two buttons, a row of integration chips, a centred "How It Works" section, a signals and in-market intent section with four statistics, an agentic prospecting panel with a search box and a blinking cursor beside a table of grey placeholder bars, a gifting section with notification cards, a closing call to action inside a pale cream footer block, a collapsed FAQ accordion, and a giant faded "Northloop" watermark across the footer. The second view is a blog index in the same dark theme: the same header, a title and intro line, a filter row, a "Featured" label, and two dark article cards side by side. No real photography, logo, or product imagery is loaded anywhere: every image or logo area is a labelled placeholder box in a soft flat tone, and every integration chip is plain text with a small coloured dot.

## Goal

The site should feel like a quiet control room at night: near-black ground, a faint dotted grid like graph paper seen in the dark, white serif headlines set large and centred, and one bright orange accent that appears sparingly — a single italic word in the hero headline, a small status pill, a few tiny markers — so the eye always knows where the live element is. Body copy is a clean plain sans-serif in white and muted grey, small and calm against the drama of the headings. The middle of the page reads as a sequence of centred statements, each one a label, a large serif heading, and a small piece of product theatre: signal names, four statistics, a prospecting panel with a blinking search cursor, gifting notification cards. The page ends by inverting itself: a pale cream footer block with dark text, a centred black pill button, three link columns, and the brand name watermarked giant and faded behind everything. The blog view keeps the same night-time mood, quieter still, with two dark cards under a featured label. Motion is quiet but alive in the product theatre: the integration row drifts in a slow marquee, the orange headline word carries a slowly drifting glow, connector lines and placeholder bars shimmer, the search cursor blinks, and sections fade and rise gently as they enter view. Nothing bounces, nothing auto-plays, and every element ends settled and fully readable.

## Rules

- Use only the fictional brand, integration names, statistics, dates, and copy in this prompt. Invent no further quotes, statistics, prices, dates, or contact details. The only contact address anywhere is hello@northloop.example.
- Keep the palette to the six measured hex values below plus the named colour words near-black, white, bright orange, pale cream, and muted grey. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity. The near-black ground, the bright orange accent, and the pale cream footer were observed as colours but were not isolated as measured hex values, so they stay colour words and must not be given invented hex codes.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The looping animations that run are exactly the rendered ones in the motion table: the integration marquee, the headline glow drift, the connector-line shimmer, the placeholder-bar shimmer and sheen, and the blinking search cursor, each on its recorded cycle. No other loop is invented.
- Sections below the hero reveal once as they enter view, fading and rising on the rendered timing in the motion table, then rest fully visible. No section may sit as an empty black gap waiting for a scroll trigger; if a reveal cannot run, the section rests visible.
- The FAQ renders collapsed: seven questions, each with a "+" marker, and no answers in the build. Clicking a question does nothing.
- The "Blog" navigation item switches between the homepage view and the blog view, and the wordmark returns to the homepage. Every other navigation item, button, chip, card, and footer link is inert and nothing navigates anywhere else.
- The prospecting table rows are grey placeholder bars with a slow shimmering sheen. They never load or resolve into names.
- The "Researching…" pill renders statically with its orange marker; it does not pulse, spin, or count.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Six measured accent colours carry the small coloured details of the page — signal tags, chip dots, scene accents, and card markers:

- `#0070e8` — clear blue, a small accent for one integration dot and scene detail.
- `#2f5c43` — deep green, a dark accent for signal tags and scene detail.
- `#5f9d9b` — muted teal-green, a mid accent for chip dots and card markers.
- `#6b7fc4` — periwinkle blue, a soft accent for signal tags and scene detail.
- `#573789` — deep purple, a dark accent for one chip dot and card marker.
- `#8f2f4a` — wine red, a warm dark accent for scene detail and small markers.

Everything else is colour words only. The page ground is near-black with a faint dotted grid in white at very low opacity. Headings and primary text are white; secondary text, captions, and the prospecting placeholder bars are muted grey. The single loud accent is bright orange, reserved for the italic word in the hero headline, the "Researching…" pill, and tiny live markers. The closing block inverts to pale cream with near-black text, a black pill button with white text, and the giant watermark in near-black at very low opacity. Dark cards and panels sit slightly lighter than the ground — near-black lifted a step, described in words — with hairline borders in white at low opacity. Placeholder fields use muted grey and the measured accent tones at low opacity with a centred label in white or near-black at partial opacity, so the layout reads correctly without any real imagery.

Type is an elegant serif for the big headings — refined, high-contrast letterforms with a calm editorial feel — set large, centred, and tightly leaded. One word of the hero headline switches to the same serif in italic and bright orange. Body copy, buttons, navigation, chips, and labels use a clean plain sans-serif: neutral, even, and quiet, with generous line height in paragraphs. Small labels — the backing badge, section labels, signal names, dates, and reading times — are small sans-serif, sometimes uppercase and letter-spaced. A casual handwritten style may appear for tiny annotations in the product theatre, used sparingly if at all. Buttons are fully rounded pills. Cards and panels have moderately rounded corners and hairline borders. The header is thin and dark with no visible band behind it; the dotted grid runs continuously behind header and hero alike.

## Header

A thin dark header sits at the top of both views, transparent over the dotted near-black ground. On the left is the wordmark "Northloop" in white. In the centre are the items "Features", "Pricing", and "Blog" in small white sans-serif. On the right is a black pill button reading "Get free trial" in white, its edge defined by a hairline border in white at low opacity so it reads against the dark ground. The wordmark returns to the homepage view and "Blog" switches to the blog view; "Features", "Pricing", and "Get free trial" are inert and clicking them does nothing. Hovering navigation items and links shifts their colour gently over 150 ms; the pill itself shows no stronger change. The header stays in place at the top of the page; no shrink, shadow, or background change on scroll is recorded, so none is built.

## Hero

The hero is centred on the near-black dotted grid with generous space above and below. At the top centre is a small badge reading "BACKED BY Kestrel Ventures / Loopcamp" in small letter-spaced uppercase sans-serif, muted grey with the two backer names in white. Below it, the headline reads "Revenue infrastructure for your agents" across centred serif lines, very large, with the final word "agents" in italic bright orange serif, carrying a soft orange glow whose gradient drifts slowly back and forth on a 5000 ms ease-in-out alternate loop; the word itself never moves and stays fully readable. Under the headline, a single centred paragraph in muted grey sans-serif reads "Northloop is an agentic platform that automates business-to-business lead generation, helping teams capture qualified prospects and grow pipeline." The paragraph sits in a narrow centred column so its lines stay short.

Below the paragraph are two centred pill buttons: a light pill reading "Get free trial →" in near-black text, and a dark pill reading "Book a demo" in white with a hairline border. Both are inert. The hero rests in its final visible state on load; no entrance animation is recorded for the badge, headline, paragraph, or buttons, so none is built. The vertical rhythm is badge, headline, paragraph, buttons, each separated by an even calm gap, with the largest gap above the badge. Nothing else sits in the hero: no photograph, no product screenshot, no scroll indicator.

## Integration chips

Directly below the hero buttons, a single centred row of eight integration chips names the tools the platform connects to: "Chatlane", "Ledgerly", "Pipewise", "Notewell", "Prospectra", "Mailroom", "Flowlink", and "Calendra". Each chip is a small dark pill with a hairline border, a tiny coloured dot in one of the measured accent tones, and the name in small white sans-serif. The chips are plain text only — no real logos are drawn or loaded — and they are inert: clicking does nothing. The row is a slow marquee: the eight chips repeat seamlessly and drift sideways in a 32000 ms linear loop, clipped at the column edges with the ends fading into the dark ground. Under reduced motion the marquee rests as a still centred row. On a narrow screen the same drifting row continues at the same speed, clipped by the viewport edges. No heading or caption sits above the row; it reads as a quiet footnote to the hero buttons.

## How It Works

A centred single-column section with generous space around it. A small label reads "How It Works" in muted grey sans-serif. Below it, a large centred serif heading reads "Self-Improving Campaign Sequences" in white. Below the heading, one short centred line in muted grey reads "Launch a campaign and watch Northloop iterate…" — the line ends with its ellipsis exactly as written and is not completed. No diagram, screenshot, or step list is built for this section beyond the label, heading, and line; the space around them is part of the design, a quiet pause between the hero and the signals section. The section rests fully visible, with at most the measured gentle fade-up as it enters view.

## Signals and in-market intent

A centred single-column section. At the top, a single line of signal names in small sans-serif reads "Signals: Hiring Signal · Job Post · Budget Signal · Funding Round · Hiring Signal", with the repeated "Hiring Signal" kept exactly as written; small markers in the measured accent tones may separate the names. Below it, a large centred serif heading reads "In-Market Intent, Detected Early" in white. Below the heading, a smaller subheading reads "In-Market Stats" in white sans-serif. Beneath that, four statistics sit in a row, each a large white figure over a small muted grey label: "58% More Replies", "2.1x Pipeline Growth", "37% Less Time Wasted", and "3.2x Faster Follow-Ups". The figures do not count up, tick, or animate; they rest at their final values from the moment the section is visible. No chart, graph, or supporting paragraph is built here.

## One Prompt. Infinite Execution.

A large centred serif heading reads "One Prompt. Infinite Execution." in white. Below it sits the prospecting panel: a dark rounded panel with a hairline border, wider than the text column, containing the product theatre. At the top of the panel, a label reads "Agentic Prospecting" in small white sans-serif. Below the label is a search box — a dark rounded field with a hairline border — containing the text "Search: 'Founders · Seed-stage B2B · Hiring |'" in small sans-serif, followed by a blinking text cursor that blinks continuously on its measured cycle. The search box is decorative: it takes no input, and typing is not possible. Beside or below the search box sits an orange pill reading "Researching…" in near-black or white text with a small orange marker; the pill renders statically and does not pulse or spin.

Beneath the search box, a table of prospect rows renders as static grey placeholder bars: several rows, each row a set of rounded muted-grey bars of varying widths suggesting names, companies, and scores that never resolve. The bars carry a slow shimmering sheen that travels across them on an 1800 ms ease-in-out loop, with a slower 3400 ms sheen on the bar fills, and faint connector lines in the panel carry a travelling shimmer on a 2600 ms loop; the bars never load or resolve. The panel as a whole is inert — nothing in it can be clicked, edited, or expanded. The blinking cursor is the only moving element in the panel, and under reduced motion it rests as a still caret.

## Gifting, Done Right

A centred section heading in large white serif reads "Gifting, Done Right", with a subheading below it reading "Surprise & Delight, at Scale" in smaller white sans-serif. Below, a card area holds two notification cards and two agent labels. The first card reads "Gifting campaign launched" with a small bright orange "LIVE" marker. The second card reads "Gift delivery scheduled". Each card is a dark rounded panel with a hairline border, a small marker dot in a measured accent tone, and its text in small white sans-serif. Near the cards, two small labels read "Gifting agent" and "Personalization agent", each with a tiny avatar placeholder — a small labelled circle in a flat accent tone, no face drawn. The cards render statically; no slide-in, stack, or notification motion is recorded, so none is built, and the whole area is inert. On a wide screen this card area sits in a two-column arrangement beside the prospecting table area; on a narrow screen it stacks below it in the same order.

## Closing call to action

Inside the pale cream footer block, a centred closing statement opens the inverted end of the page. A large centred serif heading in near-black reads "Turn your pipeline ideas into reality today". Below it, a centred black pill button reads "Get free trial →" in white. The button is inert. The cream block has generously rounded top corners where it meets the dark page above, and the heading and button sit with calm space around them, so the inversion from near-black to pale cream feels like the page exhaling. No paragraph, form, or pricing detail accompanies the heading.

## FAQ

On the dark ground, a single-column accordion list holds seven questions, each row a hairline divider, the question in white sans-serif on the left, and a "+" marker in muted grey on the right:

- "What is Northloop?"
- "Is Northloop a replacement for my CRM or sales team?"
- "How does Northloop find and reach the right prospects?"
- "How does Northloop personalize outreach?"
- "Is my data secure with Northloop?"
- "What do I need to get started with Northloop?"
- "Can I control what Northloop sends?"

Every row renders collapsed and inert. No answers exist in the build, clicking a row expands nothing, and the "+" markers never rotate or change. The list sits in the same narrow centred column as the body copy, with even row height and calm spacing, and rests fully visible.

## Footer

The footer lives inside the pale cream block beneath the closing call to action. Three link columns sit in a row in near-black text. The first column is headed "Product" and lists "Features", "Pricing", "Blog", "Book a demo", and "Get free trial". The second column is headed "Company" and lists "About us", "Careers", "Contact", and "Legal", with the contact line showing hello@northloop.example beneath it in small muted text. The third column is headed "Follow us" and lists "Chirper", "Linklane", and "Viewtube". Column headings are small and letter-spaced; the links are plain sans-serif. Every footer link is inert except "Blog", which switches to the blog view.

Below the columns, a copyright row reads "© 2026 Northloop Systems Inc. All rights reserved." on one side and the inert links "Privacy Policy" and "Terms of Service" on the other, all in small muted text. Behind and beneath everything in the cream block, the word "Northloop" is watermarked giant and faded in near-black at very low opacity, cropped by the bottom edge of the block so only the upper portion of the letterforms shows. The watermark is decoration only: it is not a link, does not move, and never overlaps the copyright row's readability.

## Blog view

The second view keeps the same thin dark header, dotted near-black ground, and type system. A large serif heading reads "Northloop - Blog" in white. Below it, an intro line in muted grey reads "Insights, playbooks, and product updates…" — ending with its ellipsis exactly as written. Below the intro, a filter row reads "Filter by: All" in small sans-serif, with "All" shown as the selected value; the filter is inert and no other options exist in the build. Below that, a small label reads "Featured" in muted grey.

Under the label, two dark article cards sit side by side, each a rounded panel slightly lighter than the ground with a hairline border. The first card carries a labelled placeholder box at the top reading "Article image: abstract signal waves over a dark grid" in a flat accent tone, then the title "What is agentic marketing?" in white serif, then the excerpt "Agentic marketing is not a tool — it is a new way to run growth. Here is what it means, why it matters, and how it works." in muted grey, then a meta line reading "Mar 12, 2026 · 6 min · Northloop Team" in small muted text. The second card carries a labelled placeholder box reading "Article image: pipeline stages as rising steps" and the title "How leading teams use agents to build pipeline", then the meta line "Mar 12, 2026 · 6 min · Northloop Team" — and no excerpt, because none was verified for the second article and none is invented. Both cards are inert; clicking them opens nothing. The wordmark in the header returns to the homepage view. No further articles, pagination, search field, or newsletter form exists in this view.


## §8A Motion Table

Rendered capture evidence comes first: on a wide viewport the page started many animations, including every loop below running at once — the marquee translating steadily, the placeholder bars shimmering, the connector lines and bar fills carrying their sheens, the headline glow drifting, and the search cursor blinking — alongside repeated unnamed reveal animations and short colour and rotate transitions during scrolling and hovering. On a narrow viewport the same named loops started, but the capture sampled only a small spinning indicator and reported a page height equal to the viewport, so narrow-screen layout behaviour is not verified from capture (see Responsive). Where rendered and measured stylesheet values agree, that value is used; where they differ, the rendered value wins and the difference is noted.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Integration marquee | Loop | Row of eight integration chips below the hero buttons | Chips repeat seamlessly and drift sideways, clipped at the column edges; sampled translating steadily on a wide viewport | 32000ms | not recorded | linear | marquee |
| Headline glow drift | Loop | Bright orange italic word "agents" and its glow layer | Soft orange gradient glow drifts back and forth behind the word; the word itself does not move | 5000ms | not recorded | ease-in-out | gradient-drift |
| Connector shimmer | Loop | Faint connector lines in the hero scene and prospecting panel | A travelling sheen runs along the horizontal and vertical connector lines | 2600ms | not recorded | cubic-bezier(.6,0,.05,1) | connector shimmer |
| Placeholder-bar shimmer | Loop | Grey placeholder bars in the prospecting table | A soft sheen travels across each bar; bars never resolve into content | 1800ms | not recorded | ease-in-out | skeleton shimmer |
| Bar sheen | Loop | Bar fills in the prospecting panel | A slower sheen sweeps the filled portion of each bar | 3400ms | not recorded | cubic-bezier(.6,0,.05,1) | bar sheen |
| Caret blink | Loop | Text cursor after the search text in the prospecting search box | Cursor blinks continuously | 1100ms | not recorded | step-end | caret blink |
| Section reveal | Scroll | Sections and blocks below the hero | Fade in while rising a short distance, once, then rest fully visible; rendered as repeated unnamed animations, superseding the faster measured fade-up utility of 200ms / 300ms ease-out, which is not used | 600ms | not recorded | cubic-bezier(.6,0,.05,1) | not recorded |
| Secondary reveal | Scroll | Smaller blocks within sections | Same fade-and-rise at the shorter rendered duration | 500ms | not recorded | cubic-bezier(.6,0,.05,1) | not recorded |
| Link colour change | Hover | Navigation items and text links | Colour shifts gently under the pointer and back on leave | 150ms | not recorded | cubic-bezier(.4,0,.2,1) | not recorded |
| Icon rotate | Hover | Small marker icons | Short rotate transitions were rendered, but their exact element was not pinned down; no rotate is built and the FAQ "+" markers stay still | not recorded | not recorded | not recorded | not recorded |
| "Researching…" pill | Loop (observed static) | Orange pill in the prospecting panel | Renders statically; no pulse, spin, or count is built | not recorded | not recorded | not recorded | not recorded |
| FAQ accordion | Click (not tested) | FAQ answers | Questions render collapsed with "+" markers; clicking expands nothing and no answers exist | not recorded | not recorded | not recorded | not recorded |
| Statistic count-up | Scroll | Four in-market statistics | No count-up is recorded; figures rest at final values | not recorded | not recorded | not recorded | not recorded |
| Gifting cards | Scroll | Gifting notification cards | No card motion is recorded; cards reveal with their section and rest still | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, every loop rests: the marquee becomes a still centred row of chips, the glow, shimmers, and sheens freeze at a settled state, the caret rests visible, and sections rest fully visible with no reveal travel.

## Responsive

Responsive behaviour was only partly verified. A wide-viewport capture showed the full page: centred hero, drifting chip marquee, stacked centred sections, prospecting panel, gifting cards, FAQ, and the pale cream footer block. A narrow-viewport capture started the same named loops — marquee, glow drift, connector shimmer, placeholder shimmer, bar sheen, and caret blink — which shows the product theatre runs at narrow widths, but it sampled only a small spinning indicator and reported a page height equal to the viewport, so the narrow layout itself, including whether the header collapses to a burger menu, was not verified and no breakpoint values are claimed.

The build therefore keeps the centred single column at every width and stacks sensibly where the wide layout has columns: the four statistics wrap to two per row, the prospecting panel and gifting card area stack with the panel first, the two blog cards stack one above the other, and the three footer columns stack in order. The header keeps the wordmark, the three items, and the pill on one line while they fit; if they cannot fit, the centre items may drop away leaving wordmark and pill — but no burger menu is invented, because none was verified. The hero headline scales down so "agents" stays on its line, the chip marquee keeps drifting clipped by the viewport edges, the search text truncates rather than wrapping, and the giant footer watermark stays cropped by the bottom edge. Nothing scrolls sideways at any width.

## What does not exist

- No banner, consent prompt, popup, chat widget, video, or audio element exists anywhere.
- No real logos, photographs, product screenshots, or avatar faces exist; every image area is a labelled placeholder box and every chip is plain text with a coloured dot.
- No FAQ answers exist; the seven questions render collapsed and inert.
- No excerpt exists for the second blog article; none was verified and none is invented.
- No filter options beyond "All" exist on the blog view, and the filter does nothing.
- No pricing table, sign-up form, login, or checkout exists; "Get free trial" and "Book a demo" are inert everywhere they appear.
- No navigation exists for "Features", "Pricing", or the footer links other than "Blog"; only the wordmark and "Blog" switch views.
- No count-up, chart, graph, or live data exists behind the four statistics.
- No typing, searching, or results exist in the prospecting search box; the placeholder bars never resolve.
- No pulse or spin exists on the "Researching…" pill, and no slide-in exists on the gifting cards.
- No burger menu, sticky-header change, scroll indicator, or back-to-top control is built, because none was verified.
- No invented hex values exist for the near-black ground, bright orange accent, or pale cream footer; those stay colour words.

## Build

Build two views in one page. The homepage view runs header, hero, integration marquee, How It Works, signals and statistics, prospecting panel, gifting, FAQ, and the pale cream closing block with footer, in that order. The blog view runs the same header, the blog title, intro, filter row, featured label, and two article cards. Switching views replaces the main content and returns scroll to the top; the header and dotted ground persist. Use the six measured hex values only for small accents — chip dots, signal markers, card markers, and placeholder tones — and colour words for everything else, with no additional hex in shadows, gradients, or borders. Set headings in an elegant serif, body and interface text in a clean plain sans-serif, and reserve bright orange for the headline word, the researching pill, and tiny live markers. Implement the loops and reveals exactly as the motion table records, honour reduced motion by resting every loop and reveal, and keep every control inert except the wordmark and "Blog" view switch. All copy is the fictional copy in this prompt, including the two lines that end in an ellipsis, which stay unfinished.

## Verify

Check the finished build against this prompt section by section. Confirm the header, badge, headline with its orange italic final word and drifting glow, subheading, and two buttons match; that the eight fictional chips drift in a seamless slow marquee and rest still under reduced motion; that the How It Works line and blog intro keep their trailing ellipses; that the signal line repeats "Hiring Signal" and the four statistics rest at their final values with no count-up; that the prospecting search text, blinking caret, static researching pill, shimmering placeholder bars, and connector shimmer are all present and inert; that the gifting cards and agent labels render statically; that the FAQ shows seven collapsed questions with no answers; that the cream block carries the closing heading, black pill, three footer columns, the example contact address, the copyright row, and the cropped giant watermark; and that the blog view shows the filter row, featured label, first card with excerpt, and second card without one. Confirm no hex appears beyond the six measured values, no real brand, logo, or photograph appears anywhere, no banner or popup appears, and nothing navigates except the wordmark and "Blog" view switch. Finally, narrow the viewport and confirm the column stacks cleanly, the marquee clips without sideways scrolling, and the headline and search text stay readable.
