---
title: Posthaven — Deliverability Stack for Serious Senders
sourceUrl: https://www.helloinbox.email/
siteType: Tech & SaaS
author: agot
tags: email-deliverability, saas-landing, pricing, accordion, carousel
---

# Posthaven — Deliverability Stack for Serious Senders

## Role

You are a front-end developer building a single-page marketing site for a fictional email-deliverability software product. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the accordion, the review carousel, the pricing-period switch, the mobile navigation, and the sticky-header state. Every brand, person, company, testimonial, statistic, and price in this specification is fictional placeholder copy; keep it exactly in that spirit and do not substitute real organisations, real mailbox providers, real chat tools, or real people. All imagery is a labelled placeholder box or a simple inline icon drawn with CSS or inline SVG; do not fetch photographs, logos, fonts from a brand asset library, or screenshots.

## Goal

Recreate the structure, visual hierarchy, colour system, spacing rhythm, and motion of a warm, friendly, conversion-focused software landing page. The page sells one promise: a sender can find out why legitimate mail lands in the spam folder and fix it with guided tools plus an artificial-intelligence assistant trained on expert casework. The visitor should be able to scan the whole offer in one scroll: hero with a product-report preview, client strip and proof numbers, the problem, a nine-tool feature grid, an assistant section, a three-step process, a review carousel, four pricing tiers, frequently asked questions, a founder section, contact details, a dark closing call to action, and a footer. Motion is restrained and functional: two small hero animations on load, a sliding review carousel, an expanding accordion, and short colour transitions on interactive elements. Nothing loops decoratively except states that are explicitly noted as measured but not present on this page.

## Rules

- One page only. Navigation links scroll to sections on the same page; log-in and sign-up buttons are inert placeholder links.
- Use the exact hex colours, sizes, durations, delays, and easings given below. Where a rendered value and a declared value differ, both are stated and the rendered one wins for playback.
- Keep the fictional copy supplied here, or copy of the same length and tone. Never introduce a real company, person, place, product name, or testimonial.
- Write every amount in words, for example "forty-nine per month"; never use a currency symbol or a currency code.
- Media is labelled placeholder boxes with a short caption inside, for example "Placeholder: client logo" or "Placeholder: founder portrait". Icons may be simple inline SVG glyphs in the stated colours.
- The page must work with JavaScript disabled for reading: all copy visible, accordion answers reachable, pricing readable. JavaScript only enhances.
- Respect reduced-motion preferences as specified in the motion table; do not add parallax, scroll-jacking, autoplaying video, or entrance animations that are not listed.
- There is no video anywhere on this page. Do not add one.

# Replica Specification

## §1 Palette and type

Palette, with the role each colour plays:

- Page background and card background: #ffffff.
- Warm section background, used for the hero base and alternating bands: #fff4ed, the same value as the rgb(255 244 237) hero base.
- Ink, headings and darkest text: #0f172a. A slightly softer ink for the hero score percentage and the floating badge: #1a1a2e.
- Body copy grey: #55586b in the hero lead and hero checklist; #44475a for the hero pill text and provider names; framework muted text resolves to a translucent #0f172a at seventy-five percent opacity.
- Faint caption grey: #8a8da0 for the report window bar and score sub-label.
- Primary indigo, buttons, links, icon chips: #4f46e5, darkening to #433cc3 on hover and #3f38b7 when active. Link hover is also #3f38b7.
- Accent coral-red, the signature colour: #e94560, darkening to #d63850 on hover and for accent borders. The hero headline gradient runs from #e94560 to #ff8a5c.
- Success green: #22c55e for the score ring and provider bars, with #4ade80 as the lighter end of the bar gradient and #15803d for the green chip text on a twelve-percent #22c55e wash.
- Track and hairline greys: #eef0f4 for bar tracks and the empty part of the score ring, #e3e4ea for window dots, #e2e8f0 for card borders, #f1f5f9 for pale fills, #fbfbfd for the report window bar.
- Highlight wash behind emphasised words: #fff3cd, with a thick underline bar in #ffec99 where that treatment is used.
- Hero atmosphere: two radial glows over #fff4ed, one rgb(233 69 96 / 14%) sized 60rem by 30rem anchored at 85% -10%, one rgb(255 190 150 / 35%) sized 40rem by 24rem anchored at -10% 110%, fading to transparent at sixty percent. Over that, a faint grid of 1px lines in rgb(26 26 46 / 5%) on a 44px square, masked by a radial ellipse at 50% 40% that is solid to thirty percent and transparent by seventy-five percent.
- Dark closing band: a near-black slate background with white text and white-at-fifty-percent secondary text; use #0f172a so the band matches the ink.

Type:

- Headings use a rounded geometric sans stack, "Google Sans" first with a generic sans-serif fallback; if that family is unavailable the fallback is acceptable and the layout must not depend on it.
- Body text uses the system sans stack: system-ui, then the platform defaults, at 1rem with a line height of 1.5.
- The report address line uses a monospace stack.
- Hero headline: clamp(2.25rem, 3.9vw, 3.4rem), line height 1.05, letter spacing -0.03em, weight 700. The second line carries the coral-to-orange gradient clipped to the text.
- Section headings use a display size of calc(1.425rem + 2.1vw), weight 300 in the framework scale but rendered semibold in practice through utility weight; keep them large, tight, and centred where the section is centred.
- Hero lead: 1.2rem, colour #55586b, maximum width 34rem.
- Small print, checklists, and card body text sit between 0.85rem and 0.95rem; eyebrow labels are uppercase, letter-spaced, semibold, and coloured with the accent or primary depending on the section.
- Corner radii: cards 0.5rem to 1rem, the report window 1.25rem, large call-to-action buttons 0.75rem, pills and chips fully rounded at 999px. Card borders are 1px in #e2e8f0 with a soft small shadow on elevated cards only.

## §2 Sticky header

A sticky top bar, transparent over the hero at rest with a transparent bottom border, gaining a solid warm background and a visible hairline once the page scrolls; that state change is animated and is specified in the motion table. Left: a small square logo placeholder box beside the wordmark "Posthaven" in bold ink. Centre or right: five text links, Features, Reviews, Pricing, About, and Blog, plus Contact; each is a medium-weight nav link whose colour transitions on hover. Right: a quiet "Log In" text link and a filled primary button "Get Started Free". On narrow screens the links collapse behind a hamburger toggler; the toggler shows a focus ring whose box-shadow transitions, and the collapsed panel opens below the bar. Header padding is 0.5rem vertical on small screens and 1rem on large. Anchor scrolling is smooth, with a scroll padding top of 70px so section headings clear the sticky bar.

## §3 Hero

Two columns on large screens, stacked on small. Left column: a pill badge with a coral tag chip reading "New" and the text "Trusted by seven thousand plus businesses and marketers"; the pill has a one-pixel border in rgb(26 26 46 / 10%), a seventy-five-percent white background, a 6px backdrop blur, 0.875rem text in #44475a, and padding 0.35rem 0.9rem 0.35rem 0.4rem. Then the headline in two lines: "Deliverability Stack" in ink, "Built for Serious Senders" in the coral-to-orange gradient. One word in the headline carries a hand-drawn pencil underline: an inline SVG path, stroke #e94560, stroke width 2, round line caps, positioned 4px below the word, centred, 105% of the word width, drawn in on load as specified in the motion table. Lead paragraph: "Maximise inbox placement for your email marketing campaigns, backed by a top-rated deliverability expert." Then two large buttons side by side: filled coral "Get Started for Free" with a right-arrow glyph, and an outlined dark "Book Intro Call". Under them a checklist row in 0.9rem #55586b: "No credit card required" and "Free tools included", each with a small check glyph.

Right column: the product preview. A white report window, radius 1.25rem, border 1px rgb(26 26 46 / 8%), shadow 0 30px 60px -20px rgb(26 26 46 / 25%) plus 0 12px 24px -12px rgb(26 26 46 / 12%). Its top bar, background #fbfbfd, holds three 10px dots in #e3e4ea and a monospace address caption "Deliverability report · sender.example" in 0.8rem #8a8da0; note the address is a caption inside the mock window, not a link. Inside: a score ring 96px across, a conic gradient of #22c55e to ninety-four percent and #eef0f4 after, with a 76px white centre disc reading "94" over a 0.65rem "/ 100" sub-label, beside the label "Inbox placement" and three small chips reading "SPF", "DKIM", and "DMARC" in green chip styling. Below, four provider rows, each a 5.5rem name in #44475a, a flexible 8px rounded track in #eef0f4 with a green gradient fill, and a right-aligned percentage in #1a1a2e: "Provider A" ninety-six percent, "Provider B" ninety-two percent, "Provider C" ninety-five percent, "Provider D" ninety percent. The fills animate in on load as specified in the motion table. A small status line reads "AI fix plan ready" with a green chip. Two floating cards overlap the window: bottom-left, a white quote card, maximum width 20rem, radius 1rem, padding 1rem 1.1rem, 0.875rem text, holding a short fictional quote about open rates rising and click rates doubling, attributed to a fictional founder; top-right, a dark #1a1a2e badge with white 0.8rem text. The preview column reserves 8rem of bottom padding so the quote card overlaps only the window edge; below the large breakpoint the quote card becomes static, full width, with 1rem top margin, the badge moves to 0.5rem from the right, and the reserved padding is removed.

## §4 Client strip and proof numbers

A white band with top and bottom hairlines. A small centred eyebrow, "Some of Our Clients", then a row of six labelled logo placeholder boxes, each at most 48px tall, evenly spaced, wrapping on small screens. Below, four proof statistics in a row, each a large bold number over a muted label: "4+ Years in Business", "7,000+ Sending Domains Tested", "Three million plus in Revenue Recovered" written with the amount in words, and "100% Job Success Rate". Keep the numbers as fictional claims in the same positions.

## §5 The problem

Warm background band. Centred eyebrow "The Problem" in accent, heading "Your Emails Are Going to Spam", and a muted lead: "Most marketers have inbox problems they do not know about. Here is what is hurting your campaigns right now." Four cards in a row on large screens, two by two on medium, stacked on small. Each card: white, radius 1rem, padding 1.5rem, full height, a 48px rounded icon chip in a ten-percent wash of its colour, a semibold title, and muted body text. The four fictionalised cards are: "Spam Folder Trap", about crafted mail never reaching the inbox and losing thirty to fifty percent of potential revenue; "Authentication Failures", about broken records making providers suspicious; "Bad List Hygiene", about invalid addresses and unengaged subscribers hurting reputation; "Reputation Damage", about recovery taking weeks or months and prevention being ten times easier than repair.

## §6 Feature grid

White band. Eyebrow "The Solution", heading "Everything You Need to Master The Inbox", lead explaining that one expert and nine tools share one mission. Nine cards, three per row on large screens. Each card has a 52px icon chip, title, two or three lines of muted copy, and a text link with a right-arrow glyph. The nine tools, fictionalised but functionally identical in structure: an artificial-intelligence deliverability expert answering questions with specific steps; an email deliverability test analysing authentication, content, and reputation; domain-policy monitoring that collects reports and guides policy strengthening; list verification for single addresses or whole lists; a spam-word checker that flags trigger words and offers rewrites; an image alt-text generator for accessibility; sender profiles documenting setup for context; deliverability monitoring with alerts for blocklists, spam-rate spikes, and reputation drops; an inbox placement test across major providers; and a warmup toolkit with curated guidance. That is ten descriptions for nine slots in the source layout because the expert card leads; reproduce nine cards plus the leading expert treatment exactly as a three-by-three grid with the expert first, and fold the warmup item into the ninth card if space requires, keeping every link label short, for example "Ask your first question", "Test your emails", "Monitor your domains", "Clean your lists", "Check your content", "Generate alt text", "Create a profile", "Enable alerts", and "Run placement test".

## §7 Assistant section

Warm band, two columns. Left: eyebrow "AI-Powered Expertise", heading "Your Personal Deliverability Expert, Available Around the Clock", a paragraph contrasting searching the web or hiring consultants with instant tailored advice, and a filled button "Try the AI Assistant". Right: four stacked feature rows, each with a small icon chip, a semibold title, and muted copy: expert-level advice trained on thousands of cases; persistent memory of the sender profile and past conversations; chat with your test results; and pre-made prompts for common problems.

## §8 Three steps

White band. Eyebrow "How It Works", heading "Start Fixing Your Emails in 3 Steps". Three cards, each with a large numbered disc, title, and copy: step one, connect your domain and import data in under two minutes with guided setup; step two, test and analyse, verify lists, check spam triggers, and get instant insights; step three, fix and monitor, implement changes and watch placement improve while monitoring catches problems early.

## §9 Review carousel

Warm band. Eyebrow "Client Reviews", heading "Join Others Who Fixed Their Deliverability", and a lead noting the reviews come from consulting clients. A carousel with a minimum height of 588px for its inner track so slides do not jump, showing one review at a time: five star glyphs in warning yellow, a large quote, and an attribution with fictional initials in a dark disc, a fictional name, and a fictional role and company. Provide previous and next chevron controls and three round indicator dots; the active dot is a filled dark circle and inactive dots are the same circle at reduced opacity, cross-fading as specified in the motion table. Slides translate horizontally when changing. Include at least six fictional reviews of one to three sentences each, praising clarity, speed, and inbox results; do not reuse any real testimonial. The carousel advances on its own in the captured page even though its markup declares manual riding, so implement a gentle auto-advance that pauses on hover, focus, and reduced-motion, with manual controls always available; if you cannot confirm the interval, use five seconds and label it as an implementation choice in a code comment, not in visible copy.

## §10 Pricing

White band. Eyebrow "Pricing", heading "Simple, Transparent Pricing", lead "Start free. Upgrade when you need more power. No hidden fees." A monthly and annual switch, a pill toggle 3rem by 1.5rem with a pointer cursor, labelled "Monthly" and "Annual" with a small primary badge "Save 20%". Four tier cards in a row on large screens, stacking below: "Starter", for getting started, free forever, written as "zero per month"; "Pro", for professionals and freelancers, "forty-nine per month"; "Business", for businesses and marketing teams, "one hundred twenty-nine per month", carrying a "Best Value" badge and a slightly emphasised border; "Enterprise", for agencies, "Custom". Each card lists five to eight features with green check glyphs: counts of deliverability tests, assistant chats, sending domains, placement tests, verification credits, monitoring, and support channels described generically as "chat support" and "phone support" without naming real tools. Buttons: "Get Started Free" on Starter, "Try free for 7 days" on Pro and Business, "Book Intro Call" on Enterprise. Toggling to annual updates the two paid prices to their discounted equivalents written in words and may animate nothing else; the switch knob itself uses the form-switch background-position transition noted in the motion table.

## §11 Frequently asked questions

Warm band. Eyebrow "FAQ", heading "Common Questions". An accordion of eight items, each a bordered rounded item with 1rem bottom margin, a semibold button with a chevron that rotates when open, and a muted answer body. Questions, fictionalised: whether technical knowledge is needed; how this differs from other tools, answered without naming competitors; which providers are supported, answered generically as any sending platform; whether cancellation is possible at any time; whether the free plan is really free; how fast results appear, mentioning authentication changes taking twenty-four to forty-eight hours; what a sending domain is, with subdomains included; and what a sender profile is. Only one item opens at a time. Opening and closing animate height and chevron rotation as specified in the motion table.

## §12 Founder, contact, closing, footer

Founder section on white: eyebrow "Meet the Expert", heading "Built by a Human Expert. Powered by AI.", a portrait placeholder box with object-fit cover behaviour, two paragraphs introducing a fictional founder with four years of specialist experience, a pull-quote in their voice, and four credential chips: "4+ Years Experience", "100% Job Success", "Top Rated Specialist", and "5/5 Client Rating". Contact section on the warm band: eyebrow "Contact", heading "Get in Touch", availability "Monday to Friday, nine to five, Eastern Time" written in words, and four contact cards for phone, email, community chat, and headquarters city, all fictional; show the email as "hello@posthaven.example" followed by more words in the same sentence so the address is never sentence-final, and never print a real phone number, using a labelled placeholder instead. Closing band in dark ink: heading "Ready to Hit More Inboxes?", a line inviting the visitor to join thousands of marketers who stopped losing mail to spam, a filled coral button "Get Started Free", and small print "No credit card required. Set up in under 2 minutes." Footer: copyright line with the fictional brand and year, plus "Terms of Use" and "Privacy Policy" links.

## §8A Motion Table

Sources are labelled CDP for rendered capture, CSS for measured stylesheet declarations, and JS for script literals. Trust order is CDP first, then CSS, then JS. The rendered capture was taken with a headless browser driving load, scroll, hover, and click; there was no live human browsing session, so states that were not triggered are CSS-measured only and are marked as such. A page-loading progress bar produced many width transitions during capture; that is a loader artefact and is excluded from every count and row below. No consent banner, spinner, skeleton, or media player animation was counted.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Provider bar fills, transform scaleX, transform-origin left | scaleX(0) to scaleX(1), four bars together, no stagger | 1200ms duration, 300ms delay, one iteration, fill both | Declared cubic-bezier(.2,.8,.2,1); rendered capture reports linear, so play the declared curve and note the discrepancy | None; hero only, runs once on load | Plain CSS keyframes; free alternative is the Web Animations API with the same timing | Wrapped in a no-preference media query, so under reduced motion the bars appear at full width with no animation | CDP, 4 events, plus CSS |
| 2 | Page load | Pencil underline path, stroke-dashoffset | 300 to 0, dash array 300 | 1000ms duration, 500ms delay, fill forwards | ease | None; hero only | Inline SVG plus CSS keyframes; free alternative is a CSS background-size underline reveal | Not gated in the measured CSS; in this build, show the finished underline immediately under reduced motion | CSS; not captured in the rendered pass, so treat timing as declared |
| 3 | Carousel slide change, auto or manual | Review slides, transform translateX | Outgoing slide exits, incoming enters from the side, standard sliding carousel geometry | 600ms duration, 0ms delay | ease-in-out | None | Framework carousel; free alternative is a hand-rolled transform carousel with the same 600ms ease-in-out | Disable auto-advance and make slide changes instant | CDP, transform transitions on active and next slides |
| 4 | Carousel slide change | Indicator dots, opacity | Inactive dot reduced opacity to active dot full opacity, and the reverse | 600ms duration, 0ms delay | ease | None | Framework carousel indicators; free alternative is plain CSS opacity transition | Instant change | CDP, opacity transitions on dark round dots |
| 5 | Scroll past the top | Sticky header, background-color and border-bottom-color | Transparent over hero to solid warm background with hairline, and back at the top | 300ms duration, 0ms delay | ease | Triggered by scroll position; the header itself stays sticky | Plain CSS transition plus a scroll listener toggling a class; no library needed | Keep the state change but make it instant | CDP, both directions captured |
| 6 | Accordion button click | Accordion panel, height | Collapsed height 0 with overflow hidden to natural height, and back | 350ms duration, 0ms delay | ease | None; page reflows below the item | Framework collapse; free alternative is a measured-height transition in vanilla JavaScript | Instant open and close | CDP, height transition on the collapsing panel |
| 7 | Accordion button click | Accordion chevron, transform rotate | Closed chevron to rotated open chevron | 200ms duration, 0ms delay | ease-in-out | None | CSS transition on the button pseudo-element; no library needed | Instant rotation | CDP, one transform transition beside the accordion; CSS variable resolves to transform 0.2s ease-in-out |
| 8 | Hover, focus, active | Buttons and nav links, color, background-color, border-color, box-shadow | Resting colours to hover and focus colours, for example primary #4f46e5 to #433cc3 | 150ms duration, 0ms delay | ease-in-out | None | Framework button and nav styles; free alternative is plain CSS transitions with the same values | Instant colour change is acceptable; keep focus rings visible | CDP on an outlined button, a nav link, and the accordion button |
| 9 | Focus | Text inputs, border-color on all four sides and box-shadow | Resting border to focus border with ring shadow | 150ms duration, 0ms delay | ease-in-out | None | Framework form styles; free alternative is plain CSS | Instant | CDP, five transitions on one input |
| 10 | Pricing period toggle | Switch knob, background-position | Monthly position to annual position | 150ms duration, 0ms delay | ease-in-out | None | Framework form-switch; free alternative is a custom checkbox with a translating knob at the same timing | Instant | CSS; the toggle was not operated in the rendered pass |
| 11 | Anchor link click | Whole page, scroll position | Current position to target section, offset by 70px scroll padding | Browser-defined smooth duration, not measured | Browser-defined | This is the scroll behaviour; sticky header remains visible | CSS scroll-behavior smooth; free alternative is scripted scrolling with the same offset | Use instant jumps under reduced motion | CSS |
| 12 | Hover | Blog-style cards if reused, transform and box-shadow | Resting to slightly lifted with deeper shadow | 150ms duration, 0ms delay | ease | None | Plain CSS; no library needed | No lift | CSS; no such card was triggered on this page, include only if a card grid reuses the treatment |

Measured but absent on this page, so do not build them: a striped progress bar animating background position over 1000ms linear infinite; spinner rotation; placeholder glow and wave at 2000ms; a typing blink at 1000ms steps(5, start) infinite; a recording pulse at 1500ms ease-in-out infinite; modal dialog rise of translateY(-50px) over 300ms ease-out; off-canvas slide over 300ms ease-in-out; and fade opacity over 150ms linear. These exist in the shared stylesheet but no matching element appears in the page body, and none fired during capture. The stylesheet also carries many reduced-motion blocks that set transitions to none for framework components; honour that pattern globally: under reduced motion, every transition above becomes none except focus visibility, which must remain.

JavaScript motion literals: none were found. Script bundles contain no duration, easing-array, or stagger literals for page motion; all timing lives in CSS, and scripts only toggle classes for the carousel, accordion, collapse, and header state. Do not invent a JavaScript animation library for this page.

## Responsive

Breakpoints follow the framework scale: 576px, 768px, 992px, 1200px, and 1400px, with max-width companions at 575.98px, 767.98px, 991.98px, 1199.98px, and 1399.98px. Below 992px the hero stacks, the quote card becomes static, and feature cards go two per row then one. Below 768px the header links collapse behind the toggler, pricing cards stack, proof statistics wrap two by two, and the carousel keeps its 588px minimum track height so controls stay put. A rendered mobile pass at 390px wide showed no horizontal overflow, a hero headline at 36px, and a long single-column page; reproduce that: no sideways scrolling at 390px, tap targets at least 44px, and the report window fully readable without pinching. Container width steps up at each breakpoint in the usual framework manner.

## What does not exist

No video, no audio, no canvas, no WebGL, no parallax, no scroll-triggered reveals, no marquee, no countdown, no chat widget, no cookie banner in the captured page, no dark-mode toggle, no search, no form that submits anywhere, and no real logos, portraits, or provider names. The assistant, tests, and monitoring are described, not functional; buttons are placeholder links. If an element is not described above, do not add it.

## Build

Build one HTML file with embedded CSS and a small script, or three sibling files if your environment prefers; either way it must be self-contained with no external requests. Use semantic landmarks: header, nav, main, section with aria-labelledby, footer. Give the accordion real buttons with aria-expanded, the carousel real buttons with aria-labels and a polite live region for slide changes, and the pricing switch a real checkbox input with a visible label. Draw icons as inline SVG at 24px inside their chips. Keep class names descriptive of this fictional build. Order the stylesheet as tokens, base, header, hero, sections, components, motion, reduced-motion, then responsive overrides.

## Verify

Check at 1920px, 1280px, 768px, and 390px widths: no horizontal overflow, hero columns stack correctly, quote card overlaps only on large screens. Time the hero bars at 1200ms after a 300ms delay and the underline draw at 1000ms after 500ms. Operate the carousel by button, dot, keyboard, and auto-advance; confirm 600ms slide and dot fades. Open and close each accordion item; confirm 350ms height and 200ms chevron. Scroll and confirm the 300ms header colour change both ways. Toggle pricing and confirm prices change in words with no currency symbol anywhere on the page. Search the finished file for real company names, real people, and currency symbols; there must be none. Enable reduced motion and confirm bars and underline appear finished, the carousel does not auto-advance, and anchor jumps are instant. Disable JavaScript and confirm all copy, answers, and prices remain readable.
