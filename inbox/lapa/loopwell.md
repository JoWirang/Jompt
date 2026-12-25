---
title: Relayroom — Team Chat Where People and Agents Work Together
sourceUrl: https://offloop.org/
siteType: Tech & SaaS
author: agot
tags: team chat, ai agents, saas landing, chat mockups, benchmark charts
---

# Relayroom — Team Chat Where People and Agents Work Together

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for Relayroom, a fictional team-chat product where human teammates and software agents share the same channels, hand work to each other with mentions, pause for approvals, and return finished work for review. Build the complete page as one self-contained HTML file with embedded CSS and JavaScript, or as a small component project if the host environment prefers it, but keep every behaviour described below identical either way. Use no real company names, no real people, no real product names from the reference, and no copied copy. Every name, message, metric, and testimonial-like detail in your build must be invented for Relayroom. Media are labelled placeholders: draw chat windows, avatars, charts, and logos with CSS, inline SVG, and initials, never with photographs of people and never with hot-linked images.

## Goal

Recreate the structure, rhythm, and motion character of a modern, light, editorial software landing page: a slim top navigation that fades in, a large two-column hero with a display headline on the left and a short right-aligned supporting paragraph, a row of calls to action, then a sequence of feature sections that each pair a short claim with a realistic, fully mocked chat thread showing an agent doing multi-step work. After the feature stories comes a benchmark section with three small bar charts comparing accuracy and cost per task in words and plain numbers, a numbered frequently-asked-questions accordion, a closing call to action, and a dense multi-column footer. The page must feel calm and precise rather than flashy: near-white background, near-black ink, hairline borders, generous whitespace, small uppercase labels, monospace microcopy for file names and statuses, and motion that is mostly a soft rise-and-fade on load plus quick, springy micro-interactions on menus, accordions, and buttons.

## Rules

- Fictional brand only: the product is Relayroom, its example agents have invented names such as Coordinator, Outreach Manager, and Reviewer, and its example teammates have invented first names. Never mention any real chat product, model provider, code assistant, operating system brand, or app store by name; say "your existing chat tool", "a local coding agent", "desktop app", and "continue on the web" instead.
- Amounts are written in words or as bare numbers with a unit word, for example "about two units of currency per task" or "twenty thousand credits included". Never use a currency symbol or a currency code anywhere.
- Contact addresses use a reserved example domain and never end a sentence, for example write to hello@relayroom.example for help, with more words after the address.
- No video element exists on the reference page, so build none. The only embedded frame in the source is a hidden analytics tag; do not reproduce tracking of any kind.
- Motion values below are labelled by source. CDP means the animation was recorded from the rendered page in a headless browser capture. CSS means the value was measured in the served stylesheet but the state was not triggered during capture. JS means the value was read from served script bundles. Where CDP and CSS disagree on easing, implement the CSS easing and note the discrepancy in a code comment, because the capture reported a flattened easing for the entrance animations.
- Honesty caveat to preserve in your own notes, not on the page: this specification was assembled from served HTML, CSS, and JavaScript plus a headless CDP capture, with no live interactive browser session. Hover, menu, accordion, and dialog states that were not triggered during capture are specified from measured CSS and JS values only. The CDP capture was thin: forty-three animation events in total, of which thirty-four were pulsing placeholder avatar circles that are excluded as skeleton artefacts, leaving nine genuine events listed in the motion table.
- Respect reduced motion everywhere: every entrance animation has a reduced-motion variant that removes it entirely, and your build must do the same through a media query.
- Keep the layout usable at a three-hundred-ninety-pixel-wide phone viewport with no horizontal overflow; the capture measured a forty-four-pixel hero headline and no overflow at that width.

## Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet and expressed as hex with a leading hash:

- Page background: #fafafa to #ffffff, effectively near-white; use #fcfcfc for the page and #ffffff for cards and chat windows.
- Primary ink: #09090b for headlines and primary buttons; primary button foreground #ffffff, inverting to a #fafafa button with #0b0b0b text in dark contexts.
- Secondary ink: #3f3f46 for body copy, #52525b for supporting text, #71717a-equivalent muted grey for captions; the measured greys include #a1a1aa, #d4d4d8, #e4e4e7, and #f4f4f5 for borders, dividers, and muted fills.
- Dark surfaces: #171717 and #18181b for dark panels and code-like blocks, #101828 for deep navy-tinted panels.
- Accents, used sparingly inside chat mockups and charts: blue #3b82f6, violet #8b5cf6, amber #f59e0b, green #00c758 and #22c55e and #34d399, red #dc2626 for destructive or error states only, pale red fill #fecaca.
- Hairlines: one-pixel borders in #e4e4e7 on light surfaces; card outline strokes are ink at about five percent opacity.

Type system:

- Sans: a clean grotesque in the Inter family, with system fallbacks, for navigation, body copy, buttons, and chat mockups. Body text sits around fifteen to sixteen pixels with a line height near one point five.
- Display: a wide, slightly condensed display face with variable width and weight settings for the hero and section headlines; approximate it with a tight-tracking grotesque at weight four hundred twenty, or a variable font if available. The hero headline is capped near five hundred six pixels wide, balanced wrapping, and drops to forty-four pixels with line height one point one and zero tracking on small screens, matching the mobile capture.
- Serif italic accents: an Instrument-Serif-like italic may appear for a single emphasised word in a headline; keep it optional and tasteful.
- Mono: a JetBrains-Mono-like monospace for file names, branch names, status lines such as "worked for four minutes", keyboard hints, and chart axis labels, at eleven to thirteen pixels.
- Labels: eleven-to-twelve-pixel uppercase labels with wide letter spacing for eyebrows, avatar initials, and section kickers.

Spacing and shape: content column maxes at one thousand two hundred eighty pixels with twenty-pixel side padding on phones and thirty-six pixels from the small breakpoint up. Navigation height is seventy-two pixels. Cards and chat windows use twelve-to-sixteen-pixel corner radii, one-pixel hairline borders, and very soft shadows. Buttons are pill or near-pill, forty to forty-four pixels tall. Section vertical padding is generous, roughly ninety-six to one hundred forty pixels on desktop.

## §2 Navigation

A fixed or sticky header, seventy-two pixels tall, content capped at one thousand two hundred eighty pixels, logo mark plus the word Relayroom on the left, centred or left-aligned links labelled Features, Compare, Pricing, Blog, Resources, and Contact, and a Sign in link plus a dark Get started button on the right. Link labels use a playful duplicate-letter hover treatment in the reference markup, where each letter is rendered twice for a rolling effect; reproduce it as a per-letter vertical roll on hover, staggered by a few milliseconds per letter, and keep the accessible name a single clean word. The whole bar fades in on load with the nav-rise animation specified in the motion table. A campaign banner variant exists in the code: a fixed strip above the header that slides up out of view and fades when dismissed or when scrolling, transitioning translate and opacity over three hundred milliseconds with the entrance easing; the capture recorded exactly that transition, including a shortened one-hundred-seventy-nine-millisecond interruption when it reversed. Implement the banner as an optional thin announcement bar that hides on scroll down and returns on scroll up. On mobile, collapse links behind a menu button opening a full-width panel; the panel and its items use the slide-down-and-fade animation at one hundred fifty milliseconds.

## §3 Hero

Two-column grid on large screens. Left column, first row: the display headline, invented copy along the lines of "Team chat built for people and their agents", set large, balanced, maximum width about five hundred six pixels. Right column, first row, aligned to the bottom and right-aligned on desktop: a short supporting paragraph of at most about three hundred thirty-one pixels, explaining that the team and its agents chat, share files, and finish work in one place. Second row spanning both columns: a wrapping row of calls to action, a dark primary Get started button, a secondary Download the desktop app button, and a quiet Continue on the web link, with horizontal gaps of twelve pixels on phones and twenty-four pixels above. The three hero blocks rise and fade in sequence with delays of zero, eighty, and one hundred sixty milliseconds, each lasting six hundred twenty milliseconds, translating from twenty-two pixels below and zero opacity to rest. Below the calls to action, place a large product stage: a wide, light panel containing a mocked chat window with a channel sidebar, message thread, and composer, drawn entirely with markup. Avatar circles in the mockup may pulse gently while "loading" in the reference; in your build use static initial avatars instead, because the pulsing placeholders are skeleton artefacts, not a design feature to copy. Keep the stage image-free: window chrome dots, sidebar channel names, message bubbles, reaction chips, and a composer with a mention pill.

## §4 Feature story one: agents in channels

Section pattern used four times: an eyebrow label, a large claim headline, one or two sentences of explanation, a Learn more link, and a detailed chat mockup card. First story: agents work right inside team chat; mention an agent in any channel to hand off work with shared context and built-in approvals. The mockup shows a teammate mentioning a coordinator agent, the agent adding two people to the channel, a permission request card with a Grant access button and a note that access lasts until the grant expires or is revoked, a status line reading "worked for four minutes" in mono, then a confirmation that monitoring is ready and new items will post a summary in the channel. Permission cards have a pale background, a small key icon, and two buttons, primary Grant access and quiet Not now. Status lines use a small spinner-free check icon and muted mono text. The card enters on scroll with a rise-and-fade; that scroll reveal is CSS-measured only, so use the same six-hundred-twenty-millisecond entrance easing and a sixteen-pixel rise as a faithful approximation, labelled as such in code.

## §5 Feature story two: multi-step flows

Second story: automated flows keep work moving; agents handle multi-step work, pause for team decisions, and return work ready to review. Mockup: a teammate asks an outreach-manager agent to verify contact details in a shared sheet and add research notes to two named columns; a file chip shows a spreadsheet placeholder labelled as a media placeholder with a file-type badge; the agent replies that it created a flow for the task, shows a workflow card with a numbered identifier written in words or bare digits, a current iteration counter such as one of thirty-two, and a line noting the agent added a specialist agent and a teammate to the channel. Include a small progress track inside the workflow card. Hovering the card lifts it by two pixels with a soft shadow over two hundred milliseconds ease-out, a CSS-measured micro-interaction.

## §6 Feature story three: shared local agents

Third story: share local coding agents with your team; connect a local agent running on your own machine to any channel and share the work at no extra credit cost, with a three-step setup link. Mockup is a three-message debugging thread: a teammate reports a duplicate order after a checkout timeout in staging, mentions a coding agent tied to a teammate machine, asks it to reproduce the issue in a named project folder, add a regression test, and fix the retry; the agent replies that the retry generated a new idempotency key, that it now reuses the original key, and that the regression test passes; a second agent on another machine reviews the diff, especially behaviour after a page reload; the first teammate confirms verification in staging and marks it ready to ship. File paths and branch names are mono, invented, and generic. Code-ish text stays short; no syntax-highlighted code block is required, but a small diff chip with plus and minus counts in words is a nice touch.

## §7 Feature story four: tools, skills, and memory

Fourth story: your agents, your way of working; plug in team tools with scoped connectors, save reusable skills, and keep shared agent memory. Present this one as a row of three smaller cards instead of one chat thread: Connectors, with a grid of generic placeholder tool marks drawn as simple geometric SVG glyphs and no real logos; Skills, with a short list of saved instruction cards; Memory, with a note card showing remembered preferences. Each card has a title, one sentence, and a Learn more link. Cards stagger in on scroll by eighty milliseconds each, reusing the hero rise timing; this stagger is inferred from the hero pattern and the JS delay values found in the bundles, so label it JS/CSS-measured, not captured.

## §8 Benchmark section

Headline along the lines of "Better results, at a fraction of the cost", with a sentence explaining that multi-model routing pairs strong reasoning with isolated execution for higher accuracy at lower cost, and a Start for free button. Below, three small chart panels, each with a title, a legend distinguishing Relayroom score, leading-system score, Relayroom cost, and leading-system cost, and grouped horizontal or vertical bars. Invent all numbers: for example accuracy scores in the low-to-mid eighties as bare percentages, and cost per task expressed in words such as "about two units per task" versus "about five units per task" and "about fourteen units per task". Axis labels are mono, eleven pixels, muted. Bars animate their width or height from zero when scrolled into view over about eight hundred milliseconds with the entrance easing; this is a JS-measured approximation, since script bundles contained duration values of zero point eight, zero point four five, and zero point four two seconds, and no chart animation was recorded in the capture. Add a footnote that figures are illustrative placeholders. Never present invented numbers as real measurements.

## §8A Motion Table

| # | Trigger | Element and property | From to | Duration, delay, stagger in ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Navigation bar, opacity | opacity zero to one | 450 duration, 0 delay | cubic-bezier(0.22, 1, 0.36, 1) in CSS; capture reported linear | CDP, two events |
| 2 | Page load | Hero headline block, opacity and translateY | opacity zero, translateY twenty-two pixels, to opacity one, translateY zero | 620 duration, 0 delay | cubic-bezier(0.22, 1, 0.36, 1) in CSS; capture reported linear | CDP |
| 3 | Page load | Hero supporting paragraph, opacity and translateY | same rise as row two | 620 duration, 80 delay | same as row two | CDP |
| 4 | Page load | Hero call-to-action row, opacity and translateY | same rise as row two | 620 duration, 160 delay, giving an eighty-millisecond stagger across rows two to four | same as row two | CDP |
| 5 | Scroll or dismiss | Fixed announcement banner, translate and opacity | visible at translateY zero, opacity one, to translateY negative one hundred percent, opacity zero | 300 duration, 0 delay; one captured reversal completed in about 179 | cubic-bezier(0.22, 1, 0.36, 1) | CDP, four transition events |
| 6 | Hover | Navigation link letters, translateY roll | each letter rolls up to reveal its duplicate | about 200 duration, per-letter stagger a few ms, exact value not captured | ease-out approximation | CSS, untriggered |
| 7 | Menu open | Dropdown or mobile panel, opacity and translateY | opacity zero, translateY negative six pixels, to rest | 150 duration, 0 delay | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 8 | Dialog open | Overlay scrim, opacity | opacity zero to zero point eight | duration from popup spring token, 150 | linear spring stops zero, zero point six six six two, zero point nine six two three, one point zero zero zero six, one | CSS |
| 9 | Popover open | Popover surface, opacity and transform | scaled and faded in with a slight overshoot | 150 duration | same linear spring stops as row eight | CSS |
| 10 | Drawer open | Side drawer, transform | off-canvas to rest | 300 duration | cubic-bezier(0.387, 0.846, 0.137, 1) | CSS |
| 11 | Accordion toggle | Frequently-asked-questions panel, height and opacity | height zero, opacity zero, to measured content height, opacity one, and reverse on close | 200 duration, the collapsible default | ease-out | CSS |
| 12 | Hover | Buttons and links, background-color | rest fill to hover fill | 140 duration | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 13 | Hover or focus | Icon buttons, opacity | muted to full | 150 duration | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 14 | Layout shift | Header padding-top when banner state changes | taller to shorter header offset | 160 duration | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 15 | Tooltip hide | Tooltip, opacity and visibility | opacity one to zero, visibility flips after | 70 duration, visibility delay 70 | cubic-bezier(0.4, 0, 1, 1) exit easing | CSS |
| 16 | Scroll into view | Feature cards, opacity and translateY | opacity zero, translateY sixteen pixels, to rest | 620 duration, 80 stagger between sibling cards | cubic-bezier(0.22, 1, 0.36, 1) | CSS and JS, not captured |
| 17 | Scroll into view | Benchmark bars, width or height | zero to full value | about 800 duration | cubic-bezier(0.22, 1, 0.36, 1) | JS, not captured |
| 18 | Agent working state | Status shimmer text, background-position | negative one hundred percent to two hundred percent, stepped | 1450 duration, twenty-five steps, runs once | steps(25) | CSS |
| 19 | Ambient, optional | Status dot ping, scale and opacity | scale one, opacity one, to scale two, opacity zero, looping | 1000 duration, infinite | cubic-bezier(0, 0, 0.2, 1) | CSS |
| 20 | Startup reveal | App shell badge, opacity | hidden to visible after load | 140 duration, 650 delay, forwards | cubic-bezier(0.22, 1, 0.36, 1) | CSS |

Excluded from the genuine count: thirty-four pulsing placeholder avatar circles at two thousand milliseconds, a skeleton artefact, plus skeleton shimmer and deferred skeleton fades in the stylesheet. Do not build skeleton screens. Reduced motion: rows one to four, sixteen, and seventeen are removed entirely under a reduced-motion preference, matching the motion-reduce utility classes in the source; rows eleven and twelve become instant.

## §9 Frequently asked questions

Eyebrow plus headline "Frequently asked questions", a one-line subhead about quick answers, then seven numbered accordion items, numbers in mono from zero one to zero seven. Invent questions and answers covering: what the product is; how it differs from a conventional chat tool with an assistant bolted on; sharing local agents; how agents retain context through memory and saved skills; permissions and human approvals with scoped grants that can be revoked; pricing charged for shared agent usage rather than per human seat, with a thirty-day free trial and twenty thousand credits included, amounts in words; and where to download or start on the web. Each item is a full-width row with hairline dividers, a plus icon rotating to a close icon, and the height-and-opacity animation from row eleven of the motion table. Only one item open at a time is acceptable; the reference behaviour was not triggered during capture, so state your choice in code. Below the accordion, a help line with the example-domain address placed mid-sentence, followed by the closing call to action repeating the hero headline idea, Get started and Download buttons, and the Continue on the web link.

## §10 Footer

Dense footer on near-white or very light grey: logo and one-line description on the left, then link columns titled Features, Compare, Resources, and Company, with invented generic entries such as Channels, Teammates, Agent profiles, Agent memory, Connectors, Skills, Local agents, and Flows under Features; comparison entries phrased generically without naming rivals; resource entries such as guides and a blog; and legal links at the bottom with a copyright line using the fictional brand and the current year. Footer links use the one-hundred-forty-millisecond background or colour hover from the motion table. No social icons with real brand marks; use generic glyphs or text links.

## Responsive

- At and below about sixty-four rem, the hero stacks: headline, then paragraph left-aligned, then calls to action; the product stage chat mockup hides its sidebar and shows only the thread.
- At three hundred ninety pixels wide, the hero headline is forty-four pixels, line height one point one, zero tracking, matching the capture; side padding is twenty pixels; buttons wrap full-width in pairs; no horizontal overflow anywhere, which the capture confirmed.
- Feature mockups keep message text at fourteen pixels minimum on phones; permission cards stack their buttons vertically.
- Benchmark panels stack one per row on phones, two plus one on tablets, three across on desktop.
- The accordion and footer columns collapse to a single column on phones; footer link groups may become two columns.
- Touch targets are at least forty-four pixels tall; hover-only letter rolls and card lifts simply do not trigger on touch, and nothing essential hides behind hover.

## What does not exist

- No video element, no autoplaying media, and no photographic imagery anywhere on the page.
- No pricing table on this page; pricing is a separate destination linked from navigation and the questions section.
- No testimonial carousel, logo wall of real companies, or customer quotes; the connector grid uses generic placeholder glyphs only.
- No live chat widget, cookie banner design, or newsletter form in the captured structure; if a consent banner appears in a given region it is an artefact, not part of this design.
- No dark-mode toggle is specified; dark surfaces appear only as panels inside the light page.
- No skeleton loading screens, despite skeleton utilities existing in the stylesheet.
- No real benchmark data; every number is an invented placeholder and must be labelled illustrative.

## Build

Build one semantic page: header, main with hero, four feature sections, benchmark section, questions section, closing call to action, and footer. Use CSS custom properties for the palette, the entrance easing cubic-bezier(0.22, 1, 0.36, 1), the exit easing cubic-bezier(0.4, 0, 1, 1), the pulse easing cubic-bezier(0.45, 0, 0.55, 1), and the popup spring linear stops. Implement entrance animations as keyframes named rise and nav-fade with fill mode both, delays of zero, eighty, and one hundred sixty milliseconds on the hero blocks, and a reduced-motion media query removing them. Use an intersection observer for scroll reveals and chart bars, adding a class once, with the timings in the motion table, and disconnect after reveal. The accordion uses measured scroll height for the open animation at two hundred milliseconds ease-out, with proper button semantics, expanded state attributes, and keyboard support. The announcement banner hides on scroll down past a small threshold and returns on scroll up, transitioning translate and opacity over three hundred milliseconds. Chat mockups are static markup with invented messages; the only interactive elements are navigation, banner, accordion, and buttons. A smooth-scroll library and a three-dimensional library were present in the served bundles, but no canvas element was found in the markup, so do not add a three-dimensional scene; native smooth scrolling for anchor links is enough, disabled under reduced motion. Keep total JavaScript small and dependency-free.

## Verify

- Header check: fictional title, exact source address, valid site type, author, and five tags on one line.
- Load check: navigation fades in over four hundred fifty milliseconds; hero blocks rise twenty-two pixels over six hundred twenty milliseconds with eighty-millisecond stagger; no layout shift after animations complete.
- Banner check: scrolling down slides the banner up and fades it over three hundred milliseconds; scrolling up reverses it; interrupting mid-transition reverses smoothly from the current position.
- Accordion check: each panel animates height and opacity over two hundred milliseconds, chevron or plus icon rotates, keyboard operation works, and only the chosen open behaviour occurs.
- Menu check: dropdown or mobile panel uses the one-hundred-fifty-millisecond slide-down-and-fade; popovers use the spring stops; tooltips hide in seventy milliseconds.
- Reduced-motion check: with the preference emulated, entrances, reveals, and chart growth are instant or absent, and nothing remains invisible.
- Mobile check at three hundred ninety by eight hundred forty-four: headline forty-four pixels, no horizontal overflow, buttons wrap, mockups remain legible.
- Content check: search the built file for any real brand, person, place, currency symbol, or currency code and confirm zero hits outside the source address in the specification header; confirm every media area is a labelled placeholder and every metric is marked illustrative.
- Honesty check: code comments label which motion values were CDP-recorded, which were CSS-measured, and which were JS-inferred, including the easing discrepancy on the entrance rows and the exclusion of pulsing placeholder avatars from the genuine capture count.
