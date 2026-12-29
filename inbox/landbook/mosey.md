---
title: Northpath — Regional Compliance, the Easy Way
sourceUrl: https://mosey.com
siteType: SaaS
author: tole
tags: compliance, saas, pricing, accordion, carousel
---

# Northpath — Regional Compliance, the Easy Way

## Role

You are a senior front-end developer building a polished marketing homepage for a fictional business-compliance platform called Northpath. The product helps companies that employ people in many regions keep up with registrations, filings, notices, handbooks, and changing local rules from one calm dashboard. The page is a long, confident sales narrative: a slim announcement bar, a product-led header with a mega-menu, a large friendly hero, a trusted-by strip, a tabbed tour of the platform, role-based benefit cards, headline statistics, a three-step process, a reassurance carousel, customer quotes, three pricing tiers with an expandable comparison, a short FAQ accordion, a deep-green closing call to action, and a dense footer. Every name, person, company, figure, price, and quote in this specification is invented. Every visual asset is a labelled placeholder box; never fetch real photography, logos, product screenshots, illustrations, or fonts.

Evidence note, stated plainly so the build stays honest: the homepage HTML and its own linked stylesheets and entry script were fetched and dissected in a terminal, so section order, copy topics, palette values, and stylesheet transition timings below are measured from source. Rendered-motion capture was then completed by CDP at desktop 1440x900 and mobile 390x844: 455 raw desktop events (438 genuine started transitions after excluding 17 cancelled/null artifacts; no loader, spinner, consent, or popup artifacts were counted) and 216 raw mobile events (197 genuine started transitions after excluding 19 cancelled/null artifacts). Motion rows in §8A marked CDP rest on those measured rendered events; stylesheet-only rows are labelled as such, anything neither observed rendered nor measured in source is labelled "not recorded", and no timing has been invented to fill a gap.

## Goal

A visitor should understand within the first screen that regional compliance — the registrations, tax accounts, entity filings, notices, and handbook updates that multiply as a company hires in new places — can be handled in one place instead of through dozens of agency websites and spreadsheets. The page then earns that promise in layers: breadth of coverage, fit for each internal team, time and money saved, a simple three-step way of working, human review behind the software, proof from customers, and transparent tiered pricing. The tone is warm, plain-spoken, and quietly witty rather than legalistic; headlines are short sentences a non-specialist would say out loud, and supporting copy explains outcomes instead of naming statutes. Success means the page feels like a friendly expert: lots of breathing room, soft off-white surfaces, deep teal-green accents, rounded cards, and two clear next steps — start a guided setup, or talk to the team — repeated at natural intervals without ever feeling pushy.

## Rules

- Fictional content only. The company is "Northpath", its plans are "Essential", "Standard", and "Advanced", and every customer, person, statistic, price, and testimonial is invented for this replica. Do not use any real company name, real product name, real domain, or real marketing line anywhere in the build.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — dashboard card listing regional registrations with green status pills]`, `[LOGO PLACEHOLDER — short lowercase wordmark]`, `[AVATAR PLACEHOLDER — headshot of a finance director]`, and `[ILLUSTRATION PLACEHOLDER — friendly map with pins in several regions]`. Never hotlink, embed, trace, or imitate real media.
- Any email or link shown in the interface must use a `.example` address, for example `hello@northpath.example` and `https://northpath.example/pricing`.
- No cookie banner, consent dialog, pop-up, chat widget, age gate, or tracking prompt of any kind, under any label or language.
- No proprietary font names. Describe type by character only (see §1) and use a system or openly licensed geometric-humanist sans-serif equivalent throughout; this design uses one family for display and body alike.
- Colour is restricted to the seven measured palette values in §1. Use opacity variations of those colours for intermediate tones, borders, and shadows; do not introduce additional hex colours.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", use an instant or near-instant state change and do not invent a duration, easing curve, or keyframe sequence.
- Keep every interactive element keyboard reachable with a visible focus ring, give icon-only controls an accessible name, expose accordion and tab state to assistive technology, and honour `prefers-reduced-motion` by disabling carousel auto-advance and scroll-triggered movement.

## Replica Specification

## §1 Palette and type

Measured palette, seven values only, taken from the homepage markup and its own linked stylesheets:

- Deep teal-green, the primary brand colour for the logo, headings accents, primary buttons, and the closing panel: `#285d60`.
- Darkest green-ink, used for body text on light surfaces and dark card backgrounds: `#203435`.
- Muted sage-grey, used for secondary text, captions, and quiet icon strokes: `#516b66`.
- Pale sage, used for soft fills, inactive pills, hairline borders, and illustration washes: `#aebfbd`.
- Warm off-white, the dominant page and section background: `#f3f1ec`.
- Near-white, used for raised cards and the header surface: `#fcfbfa`.
- Soft charcoal, used for the darkest text, the burger icon strokes, and footer text: `#303131`.

The overall impression is a warm paper background with deep green ink: most sections sit on the warm off-white, cards lift off it in near-white, and the deep teal-green is reserved for actions, selected states, statistics, and the full-bleed closing band. Pale sage appears as tinted panels behind illustrations and as the resting state of pills and carousel controls. There is no bright accent colour; emphasis comes from size, weight, and the green-versus-paper contrast rather than from hue variety.

Type character: one friendly geometric-humanist sans-serif family carries everything. Display headlines are large, medium-to-semibold weight, tightly leaded, with slightly tightened letter-spacing and sentence-case wording that wraps into two or three short lines. Eyebrow labels above headlines are small, uppercase or small-caps in feel, letterspaced, and coloured muted sage-grey or deep teal-green. Body copy is a comfortable reading size with generous line-height in the darkest green-ink, never pure black. Card titles are semibold sentence case; prices are very large semibold numerals with a small muted suffix. Navigation and button labels are medium weight, sentence case, and never uppercase. Numerals in statistics are oversized and green. The whole system should feel rounded and approachable, like a consumer product, despite the regulatory subject matter.

## §2 Announcement bar and header

At the very top sits a slim announcement bar on a pale sage-tinted strip: a short line announcing that the fictional company has joined a larger fictional payroll group, followed by a muted separator and an invitation for existing customers of that group to view the combined offering, ending in a small underlined "Learn more" link. The bar is one line on desktop and wraps gracefully on narrow screens; it has no close button in this specification.

Below it, a sticky-feeling header on the near-white surface: the lowercase wordmark placeholder at the left, then primary navigation — Platform, Pricing, Resources, About, Blog, and Handbooks with a small green "New" pill — and at the right a quiet "Sign in" text link and a solid deep-green pill button labelled "Get started". The Platform item opens a mega-menu panel: a heading naming the platform for regional and local compliance, one explanatory sentence about lowering cost and avoiding penalties, a "Learn more" link, and four product rows, each with a small icon placeholder, a title, and a one-line description — payroll compliance with registration and monitoring, employee handbooks kept current automatically (again carrying the "New" pill), entity compliance for staying in good standing, and tax compliance for detecting where obligations arise. On mobile the navigation collapses behind a rounded burger button on a pale fill; the burger's two strokes animate into a close mark when the menu opens, and the menu becomes a full-width stacked list with the same items and actions. Header background, logo colour, and nav-link colour all transition smoothly rather than snapping (see §8A).

## §3 Hero

The hero sits on the near-white surface with generous top padding. Left-aligned on desktop, it opens with the large display headline "Regional compliance the easy way." followed by a supporting sentence explaining that everything needed to stay compliant across every region lives in one easy-to-use platform. Beneath the copy, a primary deep-green pill button invites the visitor to streamline their compliance, paired with a quieter secondary link to watch or read how it works. To the right, or below on smaller screens, a large rounded illustration placeholder shows a friendly compliance dashboard: region cards with green status pills, a checklist moving from setup to ongoing to recurring tasks, and a small map motif. Three small labelled chips — "Initial setup", "Ongoing", and "Recurring" — annotate the visual to suggest the lifecycle the product manages. The composition is airy: headline, one sentence, one action row, one big soft visual, nothing else competing for attention.

## §4 Trusted-by strip and platform overview

Directly under the hero, a "Trusted by" eyebrow introduces a single row of muted customer logo placeholders, evenly spaced and desaturated to sage-grey so they read as reassurance rather than decoration. The strip sits on the warm off-white background that carries most of the page from here down.

Next, the platform overview: a large headline "One platform for regional compliance" with a paragraph explaining that rules differ in every location and keep changing, and that the platform keeps a company compliant everywhere without figuring it out alone. An eyebrow reading "Everything you need" leads into a tabbed tour. Four audience tabs — Finance, Head of People, Startup, and Legal — switch a panel of benefit cards. Each panel holds three cards with an icon or illustration placeholder, a bold title, and two or three sentences: consolidating spend across budgets, eliminating manual work through automation, avoiding penalties and fines, automating payroll registration, identifying changing rules with alerts, digitising agency mail so no letter is missed, offloading compliance work to another teammate, keeping a minimum viable programme for small teams, opening accounts to hire a founding team anywhere, handling entity filings and annual reports, receiving registered-agent mail in the browser, and monitoring overall compliance risk. Only the selected tab's panel is visible; the selected tab is filled deep green with near-white text, the rest are pale sage pills. Below the tour, a wide call-to-action band asks whether the visitor is ready to transform their compliance programme, with a supporting sentence and a primary button.

## §5 Statistics and three-step process

A statistics section pairs the headline "Get compliant faster" and a short paragraph about offloading the figuring-out and saving money each year with three oversized green figures, each with a bold label and one explanatory sentence: coverage across all regions plus more than a thousand localities, a large percentage of cost and effort saved versus alternatives, and thousands of rules identified and resolved. The figures sit in a row on desktop and stack on mobile, separated by hairlines rather than boxes.

The process section is headed "How to get compliant" and presents three numbered steps, each with a playful plain-spoken title, one sentence, and an animated-illustration placeholder: first, a guided setup that walks through each area and identifies gaps; second, automation that registers accounts, embeds notices, receives mail, and calculates due dates; third, monitoring that sends alerts when action is needed as rules change. On desktop the steps behave like an accordion-meets-visual: selecting a step highlights it and swaps the accompanying visual, with the active step fully opaque and inactive steps muted. The same three steps repeat in a stacked form for narrow screens, so the content is never hidden behind interaction alone.

## §6 Peace of mind and testimonials

A reassurance section headed "Peace of mind" explains that the platform is guided by experts and backed by human support. Four benefit points rotate through a carousel: getting it right from the beginning instead of cleaning up later, guidance at every step written for non-experts, software with a human touch where filings are reviewed before submission, and surprisingly helpful support a message away. Each point has a title, two sentences, and a soft illustration placeholder; round arrow buttons and a progress indicator move between them, and the active slide is fully opaque while neighbours are softened.

Testimonials follow under a headline inviting the visitor to hear what folks are saying. A carousel shows one large quote at a time — invented quotes about avoiding an expensive professional-services contract, the guesswork disappearing, internal processes being transformed, hiring across jurisdictions without pitfalls, and back-office teams finally sharing one picture — each attributed to an invented name and role such as a finance director, a co-founder, an operations chief, a general counsel, or a head of people, with an avatar placeholder. A counter in the form "01 / 08" and round arrow controls sit below the quote. Quotes are set large in the darkest green-ink, attribution small and muted.

## §7 Pricing, FAQ, closing call to action, and footer

Pricing is headed "Select the right plan for your business" with a sentence spanning founding teams to complex enterprises. Three tier cards sit side by side on desktop and become a swipeable carousel on smaller screens: a small-business tier for teams of fifty or fewer registering in a first new location, a mid-market tier for fifty to two hundred employees needing ongoing coverage, and a large-business tier for two hundred to five hundred employees needing maximum coverage. Each card shows an audience eyebrow, plan name, one-line fit description, a large monthly price with an annual alternative, a one-time implementation fee line, and a primary button; the middle card is visually emphasised. A "Plan details" expander reveals a comparison table grouped by coverage, registration, entity management, human-resources compliance, payroll monitoring, tax account management, managed services, single sign-on, expert support, and multiple entities, with per-tier values such as region limits, included registrations per month, extra-registration fees, registered-agent coverage, handbook pricing, and footnote lines for exclusions and annual-agreement conditions. All figures are invented.

The FAQ section, headed "All the information you require", is a clean accordion of five questions: whether every region and city is covered, how mail ends up in one place, why the platform is still needed after registering in some places, whether it integrates with payroll providers, and how long getting up and running takes. Each answer is two or three plain sentences; only one item opens at a time, the chevron or plus icon rotates, and the answer fades and slides into place.

The closing call to action is a full-bleed deep teal-green band with near-white text: "Ready to get started?" above the line "The easy way to do regional compliance." and a light pill button. The footer below returns to the warm off-white, with the wordmark placeholder, three link columns — Resources (regional compliance, pricing, blog, handbooks, a compliance check, a newsletter), Company (contact, about, jobs), and Social and Media — then a bottom row with a fictional copyright line, privacy and terms links, and a contact email at `hello@northpath.example`.

## §8A Motion Table

Evidence order applied: rendered CDP capture outranks measured stylesheet values, which outrank script literals, which outrank impression. CDP capture at desktop 1440x900 recorded 455 raw events / 438 genuine started transitions, and at mobile 390x844 recorded 216 raw events / 197 genuine started transitions, excluding cancelled/null artifacts and any loader, spinner, consent, or popup artifacts (none of the latter were counted; no consent or popup target was clicked or hovered). Rows marked CDP are measured rendered events only; rows marked stylesheet were not separately confirmed rendered, and anything unobserved is "not recorded". No duration has been invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Header navigation links (desktop hover/scroll state) | Colour and background-colour transition | 400ms | ease | Measured CDP, desktop |
| Header container and burger button (mobile menu toggle) | Background-colour transition | 400ms | ease | Measured CDP, mobile |
| Burger button strokes (mobile menu toggle) | Background-colour, transform, and transform-origin transition | 400ms | ease | Measured CDP, mobile |
| Logo/icon paths (mobile) | Fill transition | 400ms | ease | Measured CDP, mobile |
| Lazy-loaded imagery and lazy illustration panels (trusted strip, reassurance, process, animated-illustration wrappers) | Opacity fade-in | 400ms | ease | Measured CDP, desktop and mobile |
| Benefit card background and card icon groups | Visibility transition on desktop; opacity transition on mobile | 375ms | ease | Measured CDP, desktop and mobile |
| Pricing points | Visibility transition; background-colour transition on mobile | 375ms | ease | Measured CDP, desktop and mobile |
| Benefit points (mobile) | Visibility transition | 375ms | ease | Measured CDP, mobile |
| Carousel arrow button | Opacity transition | 375ms | ease | Measured CDP, desktop and mobile |
| Pricing and benefit carousel slides (mobile) | Margin-right, width, and opacity transition on slide emphasis change | 375ms | ease | Measured CDP, mobile |
| Accordion dividing line | Visibility and opacity transition | 375ms | ease | Measured CDP, desktop and mobile |
| FAQ accordion content | Visibility transition, plus opacity, transform, and max-height transition on the opened item | 500ms | cubic-bezier(0.17, 0.17, 0.43, 1) | Measured CDP, desktop and mobile |
| FAQ accordion icon | Visibility and transform (rotation) transition | 500ms | cubic-bezier(0.17, 0.17, 0.43, 1) | Measured CDP, desktop and mobile |
| FAQ accordion button active state | Visibility transition | 500ms | ease | Measured CDP, desktop and mobile |
| Header container, logo paths, nav links, burger button and its strokes | Colour and background state changes on scroll, hover, and menu toggle | 400ms | not recorded (stylesheet shorthand, default curve) | Measured stylesheet transition |
| Carousel arrow buttons and their background shapes | Hover and active state change | 375ms | ease | Measured stylesheet transition |
| Benefit card background and card icon groups | Hover state change | 375ms | ease | Measured stylesheet transition |
| Reassurance carousel slides | Slide emphasis change as the active slide moves | 375ms | ease | Measured stylesheet transition |
| Pricing carousel slides | Slide emphasis change | 375ms | ease | Measured stylesheet transition |
| Pricing and benefit points | Opacity reveal of point items | 375ms | ease | Measured stylesheet transition |
| Accordion dividing lines | State change on open and close | 375ms | ease | Measured stylesheet transition |
| Process accordion items | Expand, collapse, and emphasis change | 735ms | ease | Measured stylesheet transition |
| FAQ accordion content | Fade in while rising from a downward offset; max-height expansion | 500ms | cubic-bezier(0.17, 0.17, 0.43, 1) | Measured stylesheet transition |
| FAQ accordion icon | Rotation on open and close | 500ms | cubic-bezier(0.17, 0.17, 0.43, 1) | Measured stylesheet transition |
| FAQ accordion button active state | Colour state change | 500ms | not recorded (stylesheet shorthand, default curve) | Measured stylesheet transition |
| Generic utility transitions (colour, background, border, fill, stroke, opacity, shadow, transform, filter) | Hover and focus state changes | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet transition |
| Duration utility variants | Longer hover and focus state changes where applied | 200ms and 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet transition |
| Article and newsletter links | Colour change on hover | 150ms to 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet transition |
| Lazy-loaded imagery | Opacity fade-in once loaded | 400ms | ease | Measured stylesheet transition |
| Carousel track movement | Horizontal slide translation | 200ms | linear | Measured stylesheet transition in carousel stylesheet |
| Carousel loading spinner | Rotating loader (artifact, excluded from genuine motion) | 1000ms | linear, infinite | Measured stylesheet animation; loader artifact only |
| Tab panels in the platform tour | Panel swap on tab selection | not recorded | not recorded | Script wires tab items; no timing literal measured |
| Animated step illustrations | Vector animation playback tied to the active step and viewport entry | not recorded | not recorded | Script literal references frame-rate-based playback; no fixed duration measured |
| Scroll-triggered section reveals | Entrance movement on scroll | not recorded | not recorded | Scroll-trigger module present in script; no timing literal measured |
| Testimonial carousel auto-advance | Timed slide change | not recorded | not recorded | Not observed as a distinct CDP event; no literal measured |
| Mega-menu opening | Panel reveal on hover or focus | not recorded | not recorded | Not observed as a distinct CDP event |
| Mobile menu panel reveal beyond header/burger transitions above | Panel reveal behind burger toggle | not recorded | not recorded | Header, burger, and stroke transitions measured by CDP above; separate panel timing not recorded |

## Responsive

The layout is designed desktop-first in feel but must remain fully usable at phone width. At wide widths, content sits in a centred column with generous side margins, the hero splits into copy and visual, statistics and pricing form three-across rows, and the footer spreads into columns. At tablet widths, pricing and the reassurance points become swipeable carousels, the tab tour keeps its pills in a scrollable row, and the process steps stack above their visual. At phone widths around 390px, navigation collapses behind the burger button, headlines wrap to three or four lines at a reduced size, cards stack full-width, the comparison table scrolls horizontally inside its expander rather than crushing, and testimonial quotes stay large with the counter and arrows beneath. Honest limits: rendered CDP capture was completed at desktop 1440x900 and mobile 390x844 for motion evidence, but exact breakpoints, mobile headline sizes, and carousel peek behaviour were not separately measured; the responsive behaviour above is specified from the markup structure and stylesheet utility classes, and anything beyond that is not recorded. Touch targets for arrows, tabs, and accordion rows must remain at least 44px tall regardless.

## What does not exist

- No cookie banner, consent dialog, pop-up, chat widget, or tracking prompt.
- No real brand name, logo, domain, customer, person, price, or quote; everything is fictional.
- No real photography, screenshots, illustrations, or fonts; only labelled placeholder boxes.
- No dark mode, theme toggle, or language switcher.
- No search box, login form, checkout, or account dashboard; this is a marketing homepage only.
- No video hero, parallax background, or scroll-jacking.
- No newsletter form fields beyond a footer link; no embedded third-party widgets.
- No additional accent colours beyond the seven measured palette values.

## Build

Build a single self-contained page with semantic landmarks: announcement bar, header with navigation and mega-menu, main with one section per numbered part above in order, and footer. Use CSS custom properties for the seven palette values and reuse them everywhere; derive tints with opacity. Implement the tab tour with real tab semantics, the process steps and FAQ as accordions with one open item at a time, the reassurance, testimonial, and pricing carousels with arrow buttons, counters where specified, and keyboard support, and the pricing comparison behind a "Plan details" expander. Placeholder boxes should be soft sage or near-white panels with a dashed hairline border, a small centred label, and the aspect ratio of the asset they stand for. Buttons are fully rounded pills; cards use large corner radii and hairline borders rather than heavy shadows. Apply the §8A timings exactly where given, keep "not recorded" interactions instant, and disable auto-advance and entrance movement under `prefers-reduced-motion`.

## Verify

Check that the page reads in the specified order from announcement bar to footer; that only the seven palette values appear as hex colours; that no real brand, person, or domain appears anywhere and every link or email uses a `.example` address; that every image, logo, avatar, and illustration is a labelled placeholder; that tabs, accordions, carousels, the mega-menu, the mobile menu, and the pricing expander all work by keyboard with visible focus and correct expanded or selected state; that motion durations match §8A and nothing labelled "not recorded" has been given an invented timing; that the layout holds at desktop, tablet, and 390px widths without horizontal scrolling outside the comparison table; and that no cookie banner, pop-up, or chat widget exists anywhere in the build.
