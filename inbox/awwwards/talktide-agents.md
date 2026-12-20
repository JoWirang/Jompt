---
title: Talktide
sourceUrl: https://agentlyy.framer.ai/
siteType: Tech & SaaS
author: tole
tags: ai-agents, customer-support, automation, dashboard, pricing
---

# Talktide

## Role

You are a front-end developer building the marketing homepage of Talktide, a fictional software product that lets sales and support teams deploy AI teammates across their customer channels. The site is one long page on a white ground: a thin header, a centred hero over a faint dotted field with a large product dashboard panel glowing blue beneath it, a trusted-by strip of placeholder logos, a problem section listing the costs of manual work, a feature-card section, two alternating two-column feature rows about building AI teammates and wiring them into flows, a saturated blue product-tour band with a still dashboard panel and a play button, a connections section with four large statistics, a three-card testimonial row with previous and next controls, a three-column pricing section with the middle plan highlighted, a five-question frequently-asked-questions list, a dark navy call-to-action band, and a quiet footer. There is no second page: every navigation item, button, and footer link is inert, because no destination is part of this design. No real photography, logo, screenshot, or video is loaded anywhere; every image area is a labelled placeholder box in a soft flat tone, and the dashboard panels are built from labelled placeholder regions, stat cards, and simple chart shapes rather than imagery.

## Goal

The page should feel like a bright, confident software pitch: white and pale blue-grey do almost all of the work, dark navy carries the text, and one saturated blue carries the primary buttons, the dashboard glow, the highlighted pricing plan, and the product-tour band, so the eye always knows where the action is. Small green pills mark positive percentages, and purple, green, and teal dots distinguish the three AI teammates in the dashboard list. A bold plain sans-serif carries the huge centred headline and every section heading; a smaller plain sans-serif carries body copy, cards, and buttons; small letter-spaced uppercase pill labels sit above each section heading like chapter markers; and a monospace accent is reserved for metric numerals inside the illustrative panels. Sections alternate between centred headings with rows of cards and two-column rows that pair copy with a small illustrative panel, so the page breathes as it argues: problem, tools, builder, flows, tour, connections, proof, price, questions, invitation. Motion is restrained and functional rather than theatrical, and every element ends settled, fully visible, and readable.

## Rules

- Use only the fictional brand, people, companies, statistics, prices, and copy in this prompt. Invent no further quotes, statistics, prices, dates, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, dot fields, glows, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The hero and every heading render in their final visible state once any recorded entrance has finished; nothing waits on a slow load, and no content is hidden behind an interaction.
- The horizontal scan line across the avatar list in the intent-routing card is a still decorative element unless the motion table records a rendered sweep for it.
- The pricing toggle rests with "Monthly" selected and does not switch prices; the testimonial previous and next controls and pagination are inert; the five questions do not open answers; the play button in the product-tour band does not play anything.
- Every navigation item, button, and footer link is inert and nothing navigates, submits, or downloads.
- No banner, consent prompt, popup, chat widget, floating promotional badge, video, or audio element appears anywhere.
- Contact details use the reserved example domain only, exactly as written in the footer.

# Replica Specification

## §1 Palette and type

Seven measured colours carry the whole page:

- `#070d24` — dark navy, the main text colour, the dark call-to-action band ground, and the deepest tone on the page.
- `#1248de` — saturated blue, the primary buttons, the dashboard glow, the product-tour band, the highlighted pricing plan, and the scan line.
- `#4485fc` — lighter blue, the hover fill of the outlined hero button, chart lines, and secondary highlights inside panels.
- `#e3f0ff` — pale blue, the panel grounds, pill-label grounds, placeholder fills, and the dotted hero field tint.
- `#00bc7d` — clear green, reserved for positive percentage pills, active-status dots, and one teammate icon.
- `#7d3bed` — violet, reserved for one teammate icon and small accents inside the illustrative panels.
- `#2b9ab0` — teal, reserved for one teammate icon and small accents inside the illustrative panels.

The page ground is white from header to footer. The hero sits on white washed with a faint dotted field in pale blue; illustrative panels sit on pale blue with white inner cards; the product-tour band is a full-width block of saturated blue with white text; the closing call-to-action band is dark navy with white text; and the footer returns to white with a hairline top border in navy at partial opacity. Text on light grounds is dark navy, with secondary copy in navy at partial opacity. Placeholder regions use the pale blue tone with a centred label in navy at partial opacity, so every panel reads correctly without real imagery. Positive percentage pills are green text on a green-tinted ground made from the measured green at partial opacity; no other green is introduced.

Type is a bold plain sans-serif for the huge hero headline and all section headings — tight, upright, and unadorned, with the hero headline set very large across centred lines. Body copy, card text, navigation, and buttons use a smaller plain sans-serif at a comfortable reading size with relaxed line height. Section labels are small uppercase pills with letter spacing, navy text on the pale blue ground, centred above their headings. Metric numerals inside the dashboard and feature panels use a monospace accent so figures align like instrument readings. Buttons are fully rounded pills; cards and panels have generously rounded corners and hairline borders in navy at partial opacity; the header is a thin white bar with a hairline bottom border. Nothing is set in a serif, and no italic display face appears anywhere.

## Header

A thin white header bar spans the top of the page with a hairline bottom border. On the left sits the wordmark "Talktide" in bold dark navy sans-serif. In the centre sit four text navigation items in smaller navy sans-serif: "Home", "Pricing", "About", and "Contact". On the right sits a saturated blue pill button reading "Try Talktide" in white. The bar is quiet and flat: no shadow, no dropdown, no mega-menu, and no search field. Every item is inert; hovering changes nothing that is recorded, and clicking does nothing. On a narrow screen the centre navigation collapses away and only the wordmark and the pill button remain, as described in the responsive section.

The header's proportions matter to the page's tone: it is deliberately thinner and plainer than the hero beneath it, so the dotted field and the huge headline arrive as the first real event. The wordmark aligns with the left edge of the centred page column, the navigation group is optically centred rather than pushed against either side, and the pill button aligns with the right edge of the column. The four navigation labels are spaced evenly with generous gaps, set at the same size as body copy, and none of them is marked as the current page — there is no underline, dot, or colour difference among them.

## Hero

The hero is centred on white over a faint dotted field: a regular grid of small pale blue dots that fades out toward the edges of the section, giving the white ground a graph-paper texture without competing with the text. At the top centre sits a small pill badge in pale blue with navy letter-spaced uppercase text reading "New conversational model". Below it, the headline reads "Sell More and Support Customers Around the Clock with AI Teammates" in very large bold navy sans-serif across centred lines. Under the headline, one centred subheading line reads "Reclaim hundreds of hours, lift close rates, and keep every customer feeling looked after by tireless AI teammates." Below that sit two centred pill buttons: a saturated blue button reading "Start free" in white, and an outlined button reading "Watch a demo" in navy with a hairline navy border on white.

Hovering the outlined "Watch a demo" button spreads a light blue fill across it; hovering the blue "Start free" button shows no recorded change, and it rests static. Both buttons are inert. The badge, headline, subheading, and buttons form a single centred column with even vertical rhythm — badge, headline, subheading, buttons — and generous white space above the badge and below the buttons before the dashboard panel begins. Nothing in the hero is a link, a form, or an input; there is no email field, no search box, and no scroll indicator.

## Dashboard panel

Directly beneath the hero buttons sits a large dashboard panel spanning most of the page column, lifted by a soft saturated blue glow that spills onto the white ground around its edges. The panel is a white rounded rectangle with a hairline border, and inside it the layout reads like a product home screen. At the top left, a greeting in bold navy reads "Hi, Priya!" with a smaller line beneath it: "Welcome back! Here is what your AI teammates have been handling today." Beneath the greeting, four stat cards sit in a row, each a white card on the pale panel ground with a large monospace numeral, a small label, and a green positive-percentage pill:

- "18,240" — "Conversations resolved", pill "+9.4%"
- "1m 12s" — "Average first response", pill "+6.1%"
- "96%" — "Customer satisfaction", pill "+2.8%"
- "2,310" — "Active workspaces", pill "+7.3%"

Below the stat cards, the panel splits into two regions. On the left, a wider panel titled "Revenue outlook, guided by AI" holds a labelled placeholder chart region reading "Placeholder: rising revenue forecast chart" in pale blue with a simple lighter-blue line shape suggesting an upward curve. On the right, a narrower panel titled "AI teammates" lists three rows, each with a coloured circular icon, a name, a chat count, a rating, and a green active-status dot with the word "Active":

- Violet icon — "Sales companion", "112 chats", "4.8/5", "Active"
- Green icon — "Pipeline scout", "84 chats", "4.9/5", "Active"
- Teal icon — "Care assistant", "69 chats", "4.7/5", "Active"

The dashboard is a still illustrative panel, not a working product: no row expands, no chart responds to the pointer, and no number counts up. Its job is to make the hero's promise concrete — volume handled, speed, satisfaction, and three named teammates already at work — before the page starts arguing in words. On a narrow screen the four stat cards wrap two by two and the forecast and teammate panels stack, forecast first.

## Trusted-by strip

Beneath the dashboard panel, a quiet strip carries one centred line in small navy text at partial opacity: "Already trusted by busy customer teams". Under the line sits a single row of six placeholder logo boxes, each a pale blue rounded rectangle with a centred label such as "Logo placeholder: fictional retailer", "Logo placeholder: fictional airline", "Logo placeholder: fictional bank", "Logo placeholder: fictional hotel group", "Logo placeholder: fictional software firm", and "Logo placeholder: fictional clinic". No real company name, wordmark, or logo appears. The row of boxes drifts sideways in a slow seamless loop, pausing while off screen, as the motion table records. The strip is otherwise deliberately understated — small text, flat boxes, generous white space — so it reads as social proof without shouting, and nothing in it responds to the pointer.

## The quiet leak

A centred section opens with a pale blue pill label reading "The quiet leak", then the heading "Manual Busywork Is Silently Draining Your Pipeline" in large bold navy, then one centred line: "You are not only losing hours — you are losing leads, sales, and customer trust every single day." Beneath the line, eight short problem statements sit in a two-column list, each with a small navy marker, in this order:

- "Leads going cold in an unanswered inbox"
- "Conversations scattered across five different apps"
- "Still forwarding messages by hand"
- "Typing the same answers every morning"
- "Two teammates replying to the same customer"
- "Six open tabs to look after one account"
- "Generic automation that flattens your brand voice"
- "Deals lost to slow first responses"

The section is text-only: no cards, no icons beyond the small markers, no illustration. Its plainness is the point — a checklist of familiar frustrations set in the same calm type as everything else, so the feature section that follows feels like relief. Nothing here is interactive, and no item expands or highlights under the pointer.

## One workspace

A centred section opens with a pill label reading "One workspace", then the heading "Turn Repetitive Chats Into Automatic Wins". Beneath the heading, feature cards sit in a row, each a white rounded card with a hairline border, a bold navy title, one line of body copy, and a small illustrative panel beneath the text. The first card is titled "Unified inbox" with the line "Read and reply to every customer message from every channel in one shared inbox." Its panel is a labelled placeholder reading "Placeholder: shared inbox thread list". The second card is titled "Intent routing" with the line "Spot the intent behind every message — sales, support, or a fresh lead — and send it to the right teammate." Its panel shows a short vertical list of circular avatar placeholders, each a pale blue disc with a generic silhouette label, and one horizontal saturated blue scan line resting across the list.

A third, wider card titled "Performance analytics" carries three metric readings in monospace numerals with small labels: "8 s" for "Response time", "82%" for "Resolution rate", and "88%" for "Automation coverage", above a labelled placeholder chart region reading "Placeholder: weekly performance chart". The three cards share the same padding, corner rounding, and title size; the analytics card is wider because its metrics need the room. The scan line is a still decorative element unless the motion table records a rendered sweep. No card lifts, tilts, or changes colour under the pointer, and every card is inert.

## Teammate builder

A two-column row pairs copy on one side with a small illustrative panel on the other. The copy column opens with a pill label reading "Teammate builder", then the heading "Build custom AI teammates in minutes", then a short feature list. The first feature is titled "No-code setup" with the line "Assemble a fully working teammate in under five minutes." Three further features follow as bold titles with a short supporting phrase each: "Custom knowledge" — "trained on your own help centre and documents"; "API connections" — "wired into the tools your team already uses"; and "Instant launch" — "live on your channels the moment you publish". The panel column holds a labelled placeholder reading "Placeholder: teammate builder canvas" on pale blue, with three small white chips inside it labelled "Greeting", "Knowledge", and "Handoff" to suggest a simple assembly flow. The row is inert: no chip drags, no feature expands, and the panel does not respond to the pointer.

The copy column is vertically centred against the panel, and the feature list uses even spacing with hairline dividers between entries, so the four features read as a calm inventory rather than four competing claims. The heading is set at the same large size as the other section headings but left-aligned within its column, which gives the alternating rows their editorial rhythm against the centred sections around them.

## Workflow canvas

The next two-column row mirrors the builder row, with the illustrative panel and copy swapping sides. The copy column opens with a pill label reading "Workflow canvas", then the heading "Multi-teammate flow builder", then one line of body copy that trails off exactly as written: "Design and manage layered conversation systems without…" The sentence stays unfinished; nothing completes it. The panel column holds a labelled placeholder titled "Support queue and sales pipeline" reading "Placeholder: flow diagram with branching paths", with small white node chips inside labelled "New message", "Qualify", "Resolve", and "Escalate" connected by thin navy lines at partial opacity to suggest a branching flow. As with the builder row, everything rests still and inert: no node can be moved, no path animates, and no tooltip appears.

Together the two rows make one argument in two beats — first a single teammate is easy to build, then many teammates are easy to orchestrate — and their mirrored layout keeps the page from feeling like a stack of identical blocks. The trailing-off sentence in this row is deliberate and must be reproduced exactly, ellipsis included.

## Product tour band

A full-width band of saturated blue breaks the white page. Inside it, centred white text opens with a small pill label in white at partial opacity reading "Product tour", then the heading "See Talktide in Action" in large bold white, then one centred line: "Watch how AI teammates hold conversations, route requests, and keep your inbox tidy." Beneath the line sits a still dashboard panel — a white rounded rectangle holding a labelled placeholder reading "Placeholder: product dashboard still" — with a circular white play button centred over it, carrying a saturated blue triangular play glyph. The play button is inert: pressing it plays nothing, opens nothing, and changes nothing. No video or audio element exists in the band or anywhere else on the page. The band's saturated ground is the page's loudest moment, placed after the feature rows and before the proof sections, and its white text and white panel keep it legible without any additional colour.

## Connections

A centred section returns to white. A pill label reads "Connections", the heading reads "Bring Every Customer Conversation Together", and beneath the heading sits a row of six placeholder logo boxes in pale blue, labelled "Logo placeholder: fictional chat channel", "Logo placeholder: fictional social channel", "Logo placeholder: fictional email service", "Logo placeholder: fictional help desk", "Logo placeholder: fictional storefront", and "Logo placeholder: fictional calendar". No real channel name or logo appears, and the row drifts sideways in a slow seamless loop, pausing while off screen, as the motion table records. Beneath the logo row, four large statistics sit in a row, each a large bold navy monospace numeral above a small label:

- "840K+" — "Conversations automated"
- "372K+" — "Issues resolved"
- "198K+" — "Leads qualified"
- "71%" — "Less manual workload"

The statistics are set large and plain, with no counting animation, no progress ring, and no supporting chart; they rest at their final values. The section argues scale in two registers — channels connected, then volume handled — and stays entirely inert.

## Customer stories

A centred section opens with a pill label reading "Customer stories", then the heading "Results Teams Can Point To". Beneath the heading, three testimonial cards sit in a row, each a white rounded card with a hairline border, a circular portrait placeholder in pale blue labelled "Portrait placeholder", a short quote, a name in bold navy, and a role line in navy at partial opacity:

- "We launched our first AI teammate in twelve minutes…" — Daniel Okafor, Operations Manager at Harbour and Pine
- "Our first-response time fell before the end of the first week." — Sofia Lindqvist, Support Lead at Fernway
- "It reads like our best hire on their best day." — Marcus Bell, Founder at Bellweather Studio

Beneath the cards sit a "Previous" control, a "Next" control, and a row of three pagination dots with the first dot filled in saturated blue and the others in navy at partial opacity. The controls and dots are inert: pressing them does not switch, slide, or reorder the cards, and all three cards rest visible at once. The quotes are short by design — one line each — so the section reads as three quick endorsements rather than three case studies. No star rating, company logo, or metric badge appears on any card.

## Pricing

A centred section opens with a pill label reading "Pricing", then the heading "Plans that grow with your team". Beneath the heading sits a pill-shaped toggle with two options, "Monthly" and "Yearly", the yearly option carrying a small green badge reading "-20%". The toggle rests with "Monthly" selected, shown as a saturated blue pill with white text, while "Yearly" rests in navy text on white; pressing either option changes nothing, and no yearly prices exist anywhere on the page.

Beneath the toggle, three pricing cards sit in a row, each a white rounded card with a hairline border, a plan name in bold navy, a large price with a small "/month" suffix, a feature list with small navy markers, and a pill button reading "Choose this plan". The middle card is highlighted: its ground is saturated blue, its text is white, it carries a small badge reading "Popular", and it stands slightly taller than its neighbours. The plans read:

- "Launch" — "$49/month": "4,000 active customers", "Up to 4 human teammates", "Unlimited AI teammates", "Unified inbox", "Up to 3 channels", "20,000 AI replies per month", "Standard AI model".
- "Grow" — "$89/month", badge "Popular": "25,000 active customers", "Up to 9 human teammates", "Unlimited AI teammates", "Unified inbox", "Up to 5 channels", "120,000 AI replies per month", "Advanced AI model".
- "Scale" — "$219/month": "Unlimited active customers", "Up to 25 human teammates", "Unlimited AI teammates", "Unified inbox", "Up to 10 channels", "400,000 AI replies per month", "Advanced AI model", "Round-the-clock dedicated support".

Every "Choose this plan" button is inert; on the highlighted card the button is white with saturated blue text, and on the other two it is saturated blue with white text. No card lifts or changes under the pointer, no feature line carries a tooltip, and no footnote, tax note, or currency switcher appears beneath the cards.

## Questions

A centred section opens with a pill label reading "Questions", then the heading "Everything You Need to Know". Beneath the heading, five questions sit in a single centred column as a list of white rounded rows with hairline borders, each row carrying the question in navy sans-serif on the left and a small plus glyph in navy at partial opacity on the right:

- "Do I need to code, or wrestle with a complex setup?"
- "Can Talktide work across chat, social messages, and my website?"
- "How accurate are the replies my customers receive?"
- "Is my customer data kept safe?"
- "How soon will my team see results?"

The rows are inert: pressing a question opens no answer, rotates no glyph, and expands nothing, and no answer text exists anywhere on the page. The list is deliberately only questions — an invitation to ask, rendered as a calm stack of rows with even spacing, narrower than the pricing row above it so the page narrows toward its close.

## Closing call to action

A full-width dark navy band closes the argument. Centred inside it, the heading "Change How Your Team Converses" is set in large bold white, with one supporting line beneath it in white at partial opacity: "Put an AI teammate on your busiest channel this week." Beneath the line sits a single saturated blue pill button reading "Try Talktide" in white. The button is inert. The band is plain — no illustration, no dotted field, no gradient — so the page ends on a single dark block with one sentence and one action, mirroring the saturated blue tour band earlier but darker and quieter.

## Footer

The footer returns to white with a hairline top border in navy at partial opacity. On the left sits the wordmark "Talktide" in bold navy with a small line beneath it: "AI teammates for sales and support teams." On the right sit three inert text links in small navy: "Privacy", "Terms", and "Contact", the last paired with the address "hello@talktide.example" in navy at partial opacity. Beneath, a single small line in navy at partial opacity reads "Copyright © 2026 Talktide. All rights reserved." No social icons, newsletter field, language switcher, or address block appears. Every footer item is inert, and the footer is short: wordmark, one line of description, three links, and the copyright line, with generous white space around them so the page ends as calmly as it began.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| Hero entrance | Load | Hero badge, headline, buttons, and dashboard panel | Blocks fade in while rising a short distance in a staggered sequence, then rest fully visible; the dashboard container carries the longest single entrance | 900–2000 ms (dashboard container 2000 ms; other hero blocks 900, 970, 1180, 1750, and 1850 ms) | 0–2000 ms (dashboard container 500 ms; later hero blocks 600 and 2000 ms) | cubic-bezier(0.16, 1, 0.3, 1) for the dashboard container; linear and sampled spring curves for the other blocks |
| Heading word reveal | Scroll into view | Section headings, word by word | Each word fades and rises into place one after another, fast per word, the whole heading settling in about a second, then resting in its final full state | 1000 ms per word | 0–350 ms in 50 ms steps by word position | Sampled spring curve, fast out (about two-thirds settled by a quarter of the duration, almost fully settled by half) |
| Block reveal | Scroll into view | Cards, panels, and list blocks throughout the page | Blocks fade in while rising a short distance, once, then rest still; no hover lift follows | 400 ms | 0 ms | Sampled spring curve, fast out |
| Logo row drift | Load, looping | Placeholder logo rows in the trusted-by strip and the connections section | Each row drifts sideways in a seamless linear loop, pausing while off screen and resting as a still row under reduced motion | 14600 ms for one row at both sizes; 25314 ms at the wide size and 12657 ms at the narrow size for the other row, infinite | 0 ms | linear |
| Outlined button hover fill | Hover | "Watch a demo" button | A light blue fill spreads across the button; the blue "Start free" button shows no visible hover change and rests static | 200 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Button hover layer | Hover | Hero buttons | A second spring-timed hover layer was rendered on the buttons with no separately recorded visual change; build no visible change beyond the outlined button's fill | 500 ms | 0 ms | Sampled spring curve, fast out |
| Scan line | Loop | Horizontal blue scan line in the intent-routing card | The line rests still across the avatar list; no sweep timing was rendered, so no sweep is built | not recorded | not recorded | not recorded |
| Testimonial controls | Click (not tested) | Previous, next, and pagination dots | Controls are inert; all three cards rest visible and nothing slides | not recorded | not recorded | not recorded |
| Pricing toggle | Click (not tested) | Monthly and yearly options | The toggle rests on "Monthly"; no yearly prices exist and nothing switches | not recorded | not recorded | not recorded |
| Question rows | Click (not tested) | Five question rows | Rows are inert; no answer opens and no glyph rotates | not recorded | not recorded | not recorded |
| Play button | Click (not tested) | Play button in the product-tour band | The button is inert; nothing plays and no media element exists | not recorded | not recorded | not recorded |

Rendered timings above were captured at a wide 1440 by 900 viewport and a narrow 390 by 844 viewport; where the two differ, both are given. The heading word reveal, block reveal, hero entrance, and button hover timings are the same at both sizes; only the second logo row's loop duration and the number of revealing blocks differ. Everything not listed rests settled or changes instantly. Under reduced motion, rest every entrance and reveal fully visible in its final position, still the logo rows, and keep the scan line resting where it sits.

## Responsive

The page was rendered at 1440 by 900 and at 390 by 844, and both passes completed, so the narrow layout below is verified in outline even though exact breakpoint values are not recorded. At the wide size the thin header, centred dotted hero, four-across stat cards, two-column feature rows, three-across testimonial and pricing cards, and centred question column hold as described. At the narrow size the header keeps only the wordmark and the pill button, the hero headline and buttons stack full-width, the dashboard stat cards wrap two by two with the forecast panel above the teammate list, the problem list and both feature rows stack in their original order, the testimonial and pricing cards stack with the highlighted plan keeping its saturated blue ground, and the question rows and footer run full-width. Motion timings are shared between the two sizes except the second logo row, which loops in 12657 ms at the narrow size against 25314 ms at the wide size, and more blocks reveal at the narrow size because more of the page starts below the fold. Exact intermediate breakpoints, tablet behaviour, and landscape behaviour were not verified.

## What does not exist

- No second page exists. There is no separate pricing, about, contact, blog, careers, or legal page; every navigation item, button, and footer link is inert.
- No account, login, signup flow, checkout, or working dashboard exists; the dashboard panels are still illustrative placeholders.
- No banner, consent prompt, popup, chat widget, floating promotional badge, video, or audio element appears anywhere.
- No real photography, portrait, logo, channel mark, screenshot, or chart image is loaded; every image area is a labelled placeholder box and every chart is a labelled placeholder region.
- No working carousel exists: the testimonial previous and next controls and pagination dots are inert and all three cards rest visible.
- No working pricing toggle exists: "Monthly" rests selected, no yearly prices exist, and pressing the toggle changes nothing.
- No accordion answers exist: the five questions are inert rows and no answer text appears anywhere.
- No video playback exists: the play button in the product-tour band is inert and no media element is built.
- No count-up, parallax, scroll-jacking, pinned sequence, modal, tooltip, dropdown, or mega-menu exists.
- No hover lift, tilt, or shadow change exists on any card; the only recorded hover response is the outlined hero button's light blue fill.
- No email form, search field, or any other input exists on the page.

## Build

Build a single static page with the sections in the order given: thin header, dotted centred hero with badge, headline, subheading, and two buttons, glowing dashboard panel with greeting, four stat cards, forecast placeholder, and three-teammate list, trusted-by strip of placeholder logos, the quiet-leak problem list, the one-workspace feature cards with the resting scan line, the teammate-builder row, the workflow-canvas row with its unfinished sentence reproduced exactly, the saturated blue product-tour band with its inert play button, the connections section with placeholder channel logos and four statistics, the three testimonial cards with inert controls, the pricing section with its resting monthly toggle and highlighted middle plan, the five inert question rows, the dark navy closing band, and the quiet footer. Use the seven measured hex values and no others; use named colour words or black and white at partial opacity for anything else. Set the bold plain sans-serif for headlines and headings, the smaller plain sans-serif for body copy and buttons, letter-spaced uppercase pills for section labels, and the monospace accent only for metric numerals. Implement only the motion in the table: the staggered hero entrance, word-by-word heading reveals, block reveals, the two drifting logo rows, and the outlined button hover fill; everything not listed rests settled or changes instantly. Keep every control inert, honour reduced-motion preferences by resting every recorded entrance in its final visible state, and load no external image, font file, logo, or media of any kind.

## Verify

- The header shows the wordmark, "Home", "Pricing", "About", "Contact", and the blue "Try Talktide" pill in order, and nothing in it navigates.
- The hero shows the dotted field, the "New conversational model" badge, the headline, the subheading, and the "Start free" and "Watch a demo" buttons centred, with the outlined button filling light blue under the pointer and the blue button resting static.
- The dashboard panel glows blue and shows the greeting, the four stat cards with green percentage pills, the forecast placeholder, and the three teammates with violet, green, and teal icons and active dots.
- The trusted-by strip, quiet-leak list of eight problems, one-workspace cards with the resting scan line, teammate-builder row, and workflow-canvas row with its unfinished sentence appear in order with their exact copy.
- The saturated blue tour band shows its heading, line, still dashboard placeholder, and inert play button, and no media element exists.
- The connections section shows six placeholder channel logos and the four statistics resting at their final values.
- The three testimonial cards rest visible together with inert previous, next, and pagination controls.
- The pricing toggle rests on "Monthly" with no yearly prices, the middle "Grow" plan is highlighted in saturated blue with its "Popular" badge, and every plan button is inert.
- The five question rows are inert with no answers, the dark navy closing band shows its heading, line, and inert button, and the footer shows the wordmark, three links, the example-domain address, and the copyright line.
- Only the seven measured hex values appear anywhere in the build, every image area is a labelled placeholder, and no banner, popup, floating badge, form, video, or second page appears anywhere.
