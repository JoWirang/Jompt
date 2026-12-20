---
title: Callora Voice Agents
sourceUrl: https://atton.webflow.io/
siteType: Tech & SaaS
author: tole
tags: ai-voice-agents, customer-support, saas-landing, pricing, testimonials
---

# Callora Voice Agents

## Role

You are a front-end developer building a one-page marketing site for Callora, a fictional company that sells always-on AI voice agents to customer-support teams. The page is a long, bright, conversion-focused landing page: a slim black announcement bar, a sticky white pill navigation, a centred hero with a very large black headline and two calls to action, a wide wavy ribbon visual in orange and blue, a grey row of trusted-partner wordmarks, a feature grid on soft purple-grey cards, a two-plan pricing section with a monthly/annual toggle, a testimonial section with a pause control, a short frequently-asked-questions accordion, a centred sign-up call to action, and a four-column footer. Build exactly this page and nothing beyond it: no blog index, no about page, no dashboard, no chat widget, no newsletter popup, and no extra marketing sections invented to fill space. Every name, company, person, price, and sentence in this prompt is fictional and is the copy to use.

## Goal

One self-contained page that reads like a calm, confident software product: a white ground, near-black type, one saturated purple primary action, soft purple-grey card fields, and generous white space between large centred section headings. A visitor should understand the offer in the first screen — an AI agent that answers support calls — then move through proof (partner wordmarks), capability (six features), price (two plans), reassurance (testimonials and questions), and a final free-trial invitation. Motion is quiet and functional rather than theatrical: navigation and card backgrounds ease over a measured 300 ms on hover, the sticky bar compacts its top padding over 500 ms once the page is scrolled, the announcement arrow shifts on hover, button labels roll over 450 ms, and the question accordion opens over 600 ms. Where a timing was not recorded, the element simply rests in its final readable state. Load nothing external, embed no real photography, and play no audio.

## Rules

- Use only the fictional brand, partner names, people, prices, and copy written in this prompt. Do not substitute real companies, real testimonials, or real product names anywhere.
- Keep the palette to the three measured hex values in the palette section, plus the plain named colours described there in words. Do not add further hex values anywhere, including shadows, gradients, borders, focus rings, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing; in particular, never invent a timing for section reveal fades, for the pricing toggle, or for any automatic movement of the testimonial row.
- Respect reduced-motion preferences: when reduced motion is requested, the announcement arrow, button labels, sticky bar, and accordion change state instantly, and every section is visible and sharp at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@callora-voice.example and the sign-up address is callora-voice.example/signup.
- Media is shown as labelled placeholder panels that describe in words what belongs there, for example "Placeholder: wide wavy ribbon in orange and blue flowing left to right". Never hotlink an image, a logo, an avatar, or a video.
- No banner, popup, award badge, chat bubble, or consent or cookie banner of any kind appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values:

- Signal blue #0082f3: the blue accent. Use it sparingly — the blue half of the hero ribbon placeholder, small interactive accents, the annual-saving note in pricing, and focus outlines.
- Near-black ink #060610: the announcement bar ground, the headline colour, and the darkest text.
- Blue-black ink #060911: body text, footer text, and secondary headings, a fraction cooler than the headline ink.

Everything else is described in words and must be carried by plain named colours only, with no additional hex invented for it:

- White: the page ground, the sticky navigation pill, and the pricing and feature section grounds.
- Purple: the single primary action colour — the "Get Started" pills, the popular-plan badge, and the final trial button. White text sits on it.
- Orange: the warm half of the wide wavy ribbon below the hero, paired with the signal blue above.
- Soft purple-grey: the feature cards, the pricing cards, the question rows, and the testimonial cards — a pale, low-contrast field that separates cards from the white ground without hard borders.
- Mid grey: the trusted-partner wordmarks, captions, the "No credit card required" note, and other quiet supporting text.
- Black: reserved for the announcement bar field behind white text, reading as the near-black ink at full strength.

Type is described by character only. Headlines use a tight, bold grotesque sans-serif with slightly condensed letterforms and tight line spacing, set large and centred; the hero headline is by far the largest text on the page and wraps over two or three lines. Body copy uses a regular, neutral humanist sans-serif at a comfortable reading size with relaxed line height, mostly centred in section introductions and left-aligned inside cards. Small labels — the "New" tag, section eyebrows such as "Features", plan names, prices' "/month" suffixes, and the numbered question markers — use a monospace face in uppercase or small sizes, giving the page a faint technical, telephony feel against the soft cards. Buttons use the body sans at medium weight. Partner wordmarks are set in the headline sans, bold, uppercase, letterspaced, and grey, each in a slightly different weight or spacing so the row reads as six distinct invented logos rather than one repeated word.

Layout rhythm: a centred content column with wide side margins on desktop, sections separated by large vertical padding, every section introduced by a small mono eyebrow or a large centred heading plus a one-line grey subheading, and cards arranged in even grids with consistent gaps and generously rounded corners. Buttons are fully rounded pills. The navigation is a floating white pill with a soft shadow, inset from the page edges, sticking to the top of the viewport as the page scrolls.

## §2 Announcement bar

A slim full-width bar in near-black ink at the very top of the page, above the navigation, with centred white text in three parts: a small mono "New" tag in a purple pill, the sentence "Callora 2.0: Smarter voice agents are here.", and a "Learn more →" link in white. The arrow is a separate small element at the end of the link: on hover the link colour eases and the arrow shifts slightly to the right, both over a measured 300 ms with a plain ease. The bar is static, not dismissible, and carries no close button. On narrow screens the sentence and link stay on one line if they fit, otherwise the "New" tag drops away first and the sentence shortens visually by wrapping to two centred lines; the arrow hover shift still applies to tap focus.

## §3 Navigation

Directly below the announcement bar sits the sticky navigation: a white pill, rounded fully at both ends, floating with side margins and a soft shadow, containing the wordmark "Callora" in bold near-black at the left, then the links "Products", "Use Cases", "Pricing", "Blog", and "About Us", then a plain "Sign up" text link and a purple pill button "Get Started" with white text at the right. One item, "Pages", is a dropdown button with a small chevron icon; the chevron rotates on hover and while the menu is open, over a measured 300 ms ease, and the button and each link wash with a soft purple-grey background on hover over the same measured 300 ms ease — this hover wash is the most repeated motion on the page and should feel identical on every nav item. Once the visitor scrolls, the bar enters its scrolled state: its top padding compacts smoothly over a measured 500 ms with a strong ease-out curve, cubic-bezier(0.22, 1, 0.36, 1), so the pill settles closer to the top edge without jumping. The dropdown panel itself, when opened, is a white rounded card under the pill listing "Features", "Integrations", "Use cases", and "Categories" as plain links; its opening timing was not recorded, so it appears plainly in its final state. On mobile the links collapse behind a menu button at the right of the pill; opening it stacks the same links vertically in a white panel, each row full width, with "Sign up" and the purple "Get Started" pill below them. The menu button's own animation timing was not recorded.

## §4 Hero

The hero is centred on white with very generous top padding. A small mono eyebrow may sit above the headline reading "AI VOICE AGENTS FOR SUPPORT TEAMS" in grey; the headline itself, in the tight bold grotesque at the largest size on the page, reads "AI agents that handle customer support" across two or three centred lines in near-black ink. Beneath it, one grey sentence: "Our trusted partner AI agents that seamlessly handle crucial tasks." Below that, two pill buttons side by side: the purple primary "Get Started" with white text, and a white secondary "Book a Demo" with a thin grey outline and near-black text. Inside each button the label sits in a clipped rolling track: on hover the label rolls upward and a duplicate label rolls in from below, over a measured 450 ms with cubic-bezier(0.65, 0, 0.35, 1) — a smooth in-out roll, never a bounce. Under the buttons, a small grey line reads "Built by Callora, Inc." The hero contains no photograph, no product screenshot, and no form; its visual weight comes from type size, white space, and the ribbon that follows. Whether the headline or buttons fade or rise on load was not recorded, so they rest visible and sharp from the first paint.

## §5 Ribbon visual and demo play control

Immediately below the hero copy, spanning nearly the full content width, is a wide, short visual panel: a labelled placeholder describing "Placeholder: wide wavy ribbon flowing left to right, orange on the left melting into blue on the right, soft folds like silk". The placeholder field itself is split between the named orange and the measured signal blue #0082f3, blended in the middle, with the label in small white mono text at a corner. Centred on the ribbon is a circular white play button with a purple triangle; its background eases on hover over a measured 300 ms with a plain ease. The button is a visual control only — pressing it does not open a video player, because no video exists in this build; it may simply toggle its own label between "Play demo" and "Demo placeholder". The ribbon does not move, parallax, or loop; any such motion was not recorded and must not be invented.

## §6 Trusted partners

Below the ribbon, a quiet proof strip on white: a small centred grey mono label "Our Trusted Partners", then a single row of six invented wordmarks in bold uppercase grey letterspaced type — "OMMIX", "QONIX", "VELYSSA", "NOVARE", "ZENTIQ", and "AXELOR" — evenly spaced across the content width. They are text only, never image logos, and they are not links. No marquee, fade, or hover effect applies to them; none was recorded. On mobile the row wraps into two rows of three, keeping the same grey weight so the strip stays subordinate to the sections around it.

## §7 Features

The features section opens with a small mono eyebrow "Features", the large centred heading "What Callora does for your business", and no long introduction. Below is a grid of soft purple-grey rounded cards, three across on desktop, each with a small icon placeholder, a bold card title, and two or three lines of grey body copy. The six cards, in order, are:

1. "AI Voice Agents" — "Meet Callora, your always-on AI voice agent. It answers every call, understands every question, and resolves issues — so your customers get help in seconds, not hours."
2. "Knowledge Base" — "Connect your help centre, manuals, and policy documents once. Callora answers from your own material and cites the source on every call summary."
3. "Seamless Handoff" — "When a caller needs a person, Callora transfers the call with a live transcript and a one-line summary, so nobody repeats themselves."
4. "Analytics" — "Every conversation is tagged by topic, sentiment, and outcome. See which questions spike, which answers land, and where callers drop off."
5. "Automation Workflows" — "Book appointments, check order status, reset passwords, and update records mid-call through simple, auditable workflow steps."
6. "Security and Compliance" — "Calls are encrypted in transit and at rest, recordings follow your retention rules, and sensitive details are redacted automatically."

Card images were not verified in the reference, so each card's visual is a labelled placeholder panel in white or pale purple-grey, for example "Placeholder: waveform of a phone call resolving into a checkmark", "Placeholder: stacked documents with a search highlight", "Placeholder: two speech bubbles passing a baton", "Placeholder: rising bars with a sentiment line", "Placeholder: flowchart of three connected steps", and "Placeholder: shield over a padlock". On touch and hover the card background deepens slightly, easing over a measured 300 ms with a plain ease — recorded on the mobile capture as the same 300 ms background transition used in the navigation. A repeated wide card or banner under the grid restates "AI Voice Agents" with the line "Hear it handle a real support call, start to finish." Under the grid, two centred text actions: "Explore features" as an underlined link and "Try Callora Free" as a purple pill. Cards rest fully visible; a staggered scroll fade was described in early observation but its timing was not recorded in rendered capture, so no stagger timing is invented here.

## §8 Pricing

The pricing section is white, introduced by the large centred heading "Simple pricing for every business" and the grey subheading "Choose the plan that fits your team." Beneath sits a pill-shaped toggle with two options, "Monthly" and "Annual", the selected option filled purple with white text and the other plain; switching it updates the two prices and shows a small signal-blue note "Annual billing saves about 20%". The toggle's own animation timing was not recorded, so the fill and prices change plainly. Two large soft purple-grey cards sit side by side:

- "Part time" — "$89 /month" on monthly billing, "$71 /month" billed annually. For small teams covering overflow and after-hours calls. Includes one voice agent, 500 included minutes, knowledge-base answers, call summaries by email, and standard support.
- "Full time" — "$219 /month" on monthly billing, "$175 /month" billed annually, carrying a purple badge "Our most popular plan". For support teams running Callora as the first line, all day. Includes three voice agents, 2,000 included minutes, seamless human handoff, analytics and topic tagging, automation workflows, and priority support.

Each card lists its inclusions as a simple ticked list in grey, then a full-width pill button "Get Started" — purple on the popular plan, white with a grey outline on the other — with the same 450 ms rolling-label hover as the hero buttons. Prices are set large in the headline sans with "/month" small in mono grey beside them. On mobile the two cards stack, popular plan first, and the toggle stays centred above them.

## §9 Testimonials

The testimonial section opens with the large centred heading "Loved by teams everywhere" and the grey subheading "Here's what our customers say." Below is a row of soft purple-grey quote cards, each with a short quote, a fictional name and role, and a small grey company wordmark placeholder. Use these six fictional quotes, in this order: "Callora picked up our overnight queue in a week. Callers get answers at 3 a.m. and my team starts the day with summaries, not voicemail." — Mara Ellison, Support Lead, Northwind Retail Group. "The handoff is the whole trick. When the agent is unsure, a human joins with the transcript already open." — Dev Okafor, Operations Manager, Brightpath Clinics. "We stopped paying an answering service that only took messages. This actually resolves the call." — Lena Fischer, Founder, Fischer Home Goods. "Topic tagging showed us one confusing invoice line caused a third of our calls. We fixed the invoice, not the team." — Tomás Rivera, CX Director, Rivera Logistics. "Setup was mostly uploading our help centre. The first week it answered in our tone better than our old scripts did." — Priya Nair, Head of Support, Kite & Co. Software. "Callers ask for it by name now, which I did not expect from a voice agent." — Jonas Weber, Service Manager, Weber Auto Care. A small outlined pill button labelled "Stop Now" sits with the section as a pause control for the row; it appears twice in the reference, once at each end of the row's controls. Whether the row moves automatically was not verified and no marquee timing was recorded, so the row is built static and fully readable, and "Stop Now" simply toggles its label to "Resume" and back without moving anything. A small testimonial logo mark fades its opacity over a measured 400 ms ease when its card becomes active or hovered; that is the only testimonial motion with a recorded timing.

## §10 Questions accordion

A short questions section follows, headed "Questions, answered" with the grey line "The things support teams ask us first." It is a stack of soft purple-grey rounded rows, each row showing a mono number in grey ("01" to "05"), the question in bold near-black, and a plus icon at the right. The five fictional questions and answers are: "How long does setup take?" — "Most teams connect a phone number, upload their help centre, and take their first live call within a day. Voice, greeting, and escalation rules are plain settings, not a project." "What happens when the agent doesn't know?" — "It says so, offers a callback or a human handoff, and logs the gap so you can add the answer to your knowledge base." "Can it work in more than one language?" — "Yes. Callora greets callers in your default language and switches when the caller does, keeping the same knowledge and rules." "How are recordings handled?" — "Recordings and transcripts follow the retention period you set, sensitive details are redacted automatically, and you can export or delete everything at any time." "Can I cancel anytime?" — "Monthly plans cancel in two clicks and run to the end of the period. Annual plans can be paused once a year." The first row starts open. Opening a row animates its answer area by expanding its grid rows over a measured 600 ms with cubic-bezier(0.22, 1, 0.36, 1), the plus icon's vertical bar rotates away over a measured 500 ms with the same curve so the plus becomes a minus, and the row number shifts colour over a measured 400 ms ease. Only one row is open at a time; closing uses the same timings in reverse. This accordion is the most precisely measured motion on the page and should feel smooth and unhurried, never snappy.

## §11 Sign-up call to action

A centred closing section on white: a small mono eyebrow "Sign up", the large heading "Try Callora free today", a purple pill button "Try for free" with the rolling-label hover, and beneath it the small grey line "No credit card required." Nothing else — no form fields, no email input, no countdown, no logos repeated. The button links to callora-voice.example/signup. The section has generous padding above and below so the page exhales before the footer.

## §12 Footer

The footer sits on white with a hairline grey rule above it. At the left, the wordmark "Callora" in bold near-black and the grey line "Your AI voice agents for customer support.", plus the contact address hello@callora-voice.example in small mono. To the right, four link columns with bold small headings: "Products" — "AI Voice Agents", "Knowledge Base", "Analytics", "Automation"; "Use Cases" — "Customer Support", "Sales Teams", "E-commerce", "Healthcare"; "Company" — "About Us", "Careers", "Blog", "Contact"; "Legal" — "Privacy Policy", "Terms of Service", "Cookie Policy". Footer links are grey, darkening on hover with the same measured 300 ms background/colour ease family as the navigation; no separate footer timing was recorded beyond that. A bottom row carries the small grey line "© 2026 Callora Inc. All rights reserved." On mobile the brand block sits above a two-by-two grid of the four columns, and the copyright line stays last.

## §8A Motion Table

Rendered capture is the authority for every timing below. Timings are in milliseconds; "not recorded" means the motion was described or implied but no rendered timing exists, so the element rests in its final state.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Hover / focus | Navigation links and dropdown button | Soft purple-grey background wash fades in and out | 300 | 0 | ease | none, transition |
| Hover / open | Navigation dropdown chevron | Rotates to point up | 300 | 0 | ease | none, transition |
| Hover / focus | Announcement bar link | Colour eases | 300 | 0 | ease | none, transition |
| Hover / focus | Announcement bar arrow | Shifts slightly right (transform) | 300 | 0 | ease | none, transition |
| Scroll | Sticky navigation pill | Top padding compacts into the scrolled state | 500 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | none, transition |
| Hover / focus | Primary and secondary button labels | Label rolls up, duplicate rolls in (transform) | 450 | 0 | cubic-bezier(0.65, 0, 0.35, 1) | none, transition |
| Hover / tap | Feature cards | Background deepens slightly | 300 | 0 | ease | none, transition |
| Hover / focus | Ribbon play button | Background eases | 300 | 0 | ease | none, transition |
| Hover / active | Testimonial mini logo | Opacity fades | 400 | 0 | ease | none, transition |
| Click | Question accordion answer | Expands/collapses via grid rows | 600 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | none, transition |
| Click | Question accordion plus icon | Vertical bar rotates away, plus becomes minus | 500 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | none, transition |
| Click | Question accordion number | Colour shifts | 400 | 0 | ease | none, transition |
| Page load / scroll into view | Page sections and feature cards | Reveal fade described in observation; no rendered timing captured | not recorded | not recorded | not recorded | not recorded |
| Automatic | Testimonial row | Movement implied by the "Stop Now" control; not verified | not recorded | not recorded | not recorded | not recorded |
| Click | Pricing monthly/annual toggle | Fill and prices change | not recorded | not recorded | not recorded | not recorded |
| Click | Mobile menu button and dropdown panel | Panel appears | not recorded | not recorded | not recorded | not recorded |
| Hover | Footer links | Colour darkens within the navigation ease family | 300 | 0 | ease | none, transition |

No looping keyframe animation was recorded in rendered capture at either viewport; a spinning keyframe existed in the measured stylesheet but was never observed running on a named element, so no spinner is built. The dominant rhythm of the page is the 300 ms plain ease on hover backgrounds, with the slower cubic-bezier(0.22, 1, 0.36, 1) reserved for the sticky bar and the accordion.

## Responsive

Rendered capture covered a desktop viewport of 1440×900 and a mobile viewport of 390×844; exact breakpoints between them were not recorded, so the rules below are stated as behaviour at those two sizes rather than invented pixel thresholds. On desktop the content column is wide with large side margins, the navigation pill shows every link inline, the hero headline wraps over two or three centred lines, feature cards sit three across, pricing cards sit two across, testimonials form a horizontal row, and the footer shows four columns beside the brand block. The page is long — many viewport heights — and scrolls as one continuous column with the pill navigation sticking throughout. On mobile the announcement bar compresses, the navigation collapses to wordmark plus menu button with links stacking vertically when opened, the hero headline wraps to more lines at a smaller size, the two hero buttons stack full width, the ribbon placeholder keeps its wide proportions, partner wordmarks wrap three per row, feature and pricing cards stack in one column with the popular plan first, testimonial cards stack, accordion rows stay full width with the number, question, and icon on one line, and the footer becomes a brand block over a two-by-two link grid. The same measured motion applies at both sizes: the 300 ms hover/tap background eases, the 500 ms sticky-bar compaction, the 450 ms button-label roll on focus, and the 600/500/400 ms accordion timings were recorded across the two captures. Tablet widths, landscape phones, and very large monitors were not verified; keep the centred column, card grids, and stacking order sensible there without claiming a measured breakpoint.

## What does not exist

- No real brand, logo, partner company, customer, price, or testimonial from any real site; every name and number here is fictional.
- No embedded video, audio call, live demo, or working voice agent; the play button and ribbon are labelled placeholders.
- No product screenshot, dashboard, analytics chart, or phone mockup; card visuals are labelled placeholder panels only.
- No sign-up form, email capture, checkout, or account area; calls to action link to an .example address or in-page anchors.
- No blog, about, pricing, features, contact, use-case, integration, or category sub-pages; this is the single landing page only, and navigation items beyond the dropdown are plain links.
- No automatic testimonial marquee, carousel autoplay, parallax, scroll-jacking, or looping background animation; none was verified.
- No section reveal choreography with invented timings; sections rest visible where no timing was recorded.
- No chat widget, newsletter popup, award badge, or consent or cookie banner of any kind.
- No additional hex colours beyond the three measured values, and no named proprietary typefaces; type is described by character only.

## Build

Build one self-contained page with semantic landmarks: a header containing the announcement bar and sticky pill navigation, a main element with one section per part above in order — hero, ribbon, partners, features, pricing, testimonials, questions, sign-up — and a footer with the four link columns. Use the three measured hex values and the named colours exactly as assigned in the palette section, with purple reserved for primary actions and the popular-plan badge. Set headlines in a tight bold grotesque sans stack, body in a neutral sans stack, and labels, eyebrows, numbers, and price suffixes in a monospace stack. Implement the interactions with small, dependency-free scripts: the scrolled state on the navigation pill, the dropdown and mobile menu toggles, the pricing monthly/annual switch updating both prices and the saving note, the single-open accordion using the measured grid-row expansion, and the "Stop Now" label toggle. Button labels use a clipped two-line rolling track for the 450 ms hover roll. Every placeholder panel carries its descriptive label as visible text. Keep focus states visible in signal blue, keep the accordion and menus keyboard operable with proper expanded states, and honour reduced-motion by removing the transitions while keeping every state change functional.

## Verify

Check the finished page against this list before calling it done. The announcement bar, pill navigation, hero, ribbon, partners, features, pricing, testimonials, questions, sign-up, and footer appear in that order with the fictional copy exactly as written, and no real brand or person appears anywhere. Only the three measured hex values occur in the stylesheet; purple, orange, white, and the greys are named colours. Hovering a navigation link washes its background over 300 ms, the chevron rotates over 300 ms, the announcement arrow shifts over 300 ms, scrolling compacts the pill's top padding over 500 ms with cubic-bezier(0.22, 1, 0.36, 1), button labels roll over 450 ms with cubic-bezier(0.65, 0, 0.35, 1), feature cards and the play button ease their backgrounds over 300 ms, and the accordion opens over 600 ms with its icon at 500 ms and number colour at 400 ms. The pricing toggle swaps $89/$219 with $71/$175 and shows the annual saving note. The testimonial row is static, "Stop Now" only toggles its label, and no section depends on an invented reveal timing to become visible. At 390×844 the menu button stacks the links, cards go single column with the popular plan first, and nothing overlaps or scrolls sideways. Every link is an in-page anchor or ends in .example, every media area is a labelled placeholder, reduced-motion removes transitions without hiding content, and there is no banner, popup, chat widget, or consent element anywhere on the page.
