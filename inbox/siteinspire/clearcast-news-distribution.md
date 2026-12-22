---
title: Clearcast News Distribution Platform
sourceUrl: https://vividand.co/
siteType: SaaS
author: tole
tags: press-release, ai-visibility, distribution, reporting, saas
---

# Clearcast News Distribution Platform

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional press-release distribution platform. Build the complete page described below as one self-contained, responsive page. Every brand, person, publication, score, quotation, and company name in this specification is fictional placeholder content invented for the build; use the fictional names given here and do not substitute real organisations.

## Goal

The page must persuade communications teams, agencies, startups, and large companies that this platform distributes announcements to premium publications, structures them so answer engines can discover and cite them, and then reports exactly how readers and answer engines responded. The visual argument is calm, editorial, and data-led: a light mist background, near-black ink, one confident blue, hairline borders, small squared corners, generous white space, and dense but readable proof sections — a comparison table, customer quotations, and audience tabs — rather than decorative illustration. A visitor should scan the hero, understand the three-part promise (distribute, be discovered, measure), compare the platform against three fictional legacy rivals, read proof from three kinds of customer, and reach a final call to action without hype graphics.

## Rules

- Use only the fictional brand Clearcast and the fictional people, publications, and rivals named here. Do not add real company, publication, product, or person names anywhere.
- Use only the seven measured colours listed in §1. Do not introduce additional hex colours; derive tints by opacity of those colours.
- Describe type by character, not by proprietary font name: a neutral grotesque sans for everything, tight tracking on headings, regular weight body text.
- Every image, logo, portrait, badge, chart, and video is a labelled placeholder box with a visible caption naming what belongs there. Do not hotlink external media.
- Links that would leave the page use fictional addresses ending in .example, for example hello@clearcast.example and https://clearcast.example/pricing. Never use a real domain.
- Do not build a consent banner or dialog, age gate, newsletter pop-up, or chat widget. The thin announcement bar at the very top is ordinary page content with a close control, nothing more.
- Motion must follow the §8A Motion Table exactly. Where the table says "not recorded", leave the element still or use a plain instant state change; never invent a duration.
- Keep copy in English, headings short and declarative, and numbers in the comparison table exactly as specified.
- This is a marketing homepage only: no sign-up form fields beyond call-to-action buttons, no checkout, no account dashboard, no article reader.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Ink, for headings, primary buttons, and the closing banner ground: #171919
- Charcoal, for strong body text and table row labels: #2f3232
- Slate, for secondary text, captions, and inactive tab labels: #616666
- Signal blue, for links, active states, check marks, and selection background: #0c55f1
- Pale blue wash, for highlighted cells, the featured comparison column, and soft card grounds: #e9f0fe
- Mist, for the page background and alternating section ground: #fafcfc
- Hairline border grey, for dividers, card outlines, and table rules: #c7cdcd

White card surfaces are plain white by colour word on the mist ground; do not add an eighth hex for them. The impression is a pale, almost white page with near-black type, one blue used sparingly, and grey hairlines doing the structural work shadows do elsewhere. Corners are small and squared: cards and buttons use a 2px to 4px radius, pills and avatars are fully round, nothing uses large soft rounding. Shadows, where needed for dropdowns and the hero panel, are very light and diffuse.

Type is a single neutral grotesque sans throughout, similar in character to a Swiss neo-grotesque: even stroke, closed apertures, no decorative terminals. Headings are medium weight with tight letter spacing and tight line height. Measured scale: hero heading 56px over 56px, section headings 44px over 48px, card headings 32px over 36px, sub-headings 28px over 32px and 20px over 24px. Body text runs 18px over 26px for lead paragraphs, 16px over 24px standard, 14px over 20px for small paragraphs and button labels, and 12px over 16px for captions, eyebrows, and table footnotes. Eyebrow labels above section headings are small and slate, paired with a tiny square marker. Buttons use 14px medium text with a small arrow glyph right of the label. The content column is capped at about 1200px, centred, with wide side gutters on desktop.

## §2 Announcement bar and navigation

At the very top sits a thin announcement bar, one line high, on a white or pale ground with a hairline bottom border. Left-aligned small text reads: "Rated higher than the three legacy wires on every satisfaction measure in the latest independent grid report." A short blue "Read more" link follows. A small close cross sits at the far right; closing the bar removes it and lets the navigation move up. Keep the bar quiet: 12px to 14px text, no colour block, no marquee.

Below it, the main navigation is a white bar with a hairline bottom border containing three zones. Left: the Clearcast wordmark as a labelled placeholder box reading "Clearcast logo", bold ink with a small blue square before the word. Centre: two dropdown groups and three plain links. The first dropdown, "Platform", opens a panel listing How it works, Our network, Answer-engine visibility, and Reporting, each row with a small arrow that slides in on hover. The second, "Solutions", lists Agency, Startup, Enterprise, and Publishers. Plain links are Resources, Newsroom, and Pricing. Right: a quiet "Log in" text link, an outlined "Request demo" button, and a solid ink "Get started" button with white text and an arrow. Dropdown panels are white cards with hairline border, small radius, soft shadow; rows highlight with a pale wash on hover and the label darkens to ink. On narrow screens centre links collapse behind a hamburger of three horizontal lines; logo and solid "Get started" remain visible. The mobile menu is a full-width white panel under the bar listing the same groups stacked, group labels in slate small caps above their links.

## §3 Hero

The hero occupies the first viewport below the navigation on the mist ground. Behind the content, a full-bleed background media layer is a labelled placeholder box captioned "Background video placeholder: slow photo-animation of a train crossing a landscape, muted, looping". A soft white-to-transparent gradient overlays its lower part so text stays legible; the effect is a bright editorial photograph washed almost to paper, not a dark video hero. Content is two columns on desktop: text left, product visual right, vertically centred, with a logo parade spanning the full width beneath both.

Left column: a small pill with hairline border containing two tiny publication placeholder marks and the text "The only distribution platform trusted by Northgate Journal and Meridian Review", publication names in ink, the rest slate, 12px to 14px. Then the 56px heading "Your news, delivered for answer engines." in ink, medium weight, tight leading. Then an 18px lead paragraph in charcoal: "The only distribution platform engineered for answer-engine visibility, with premium publisher placement, actionable insight, and straightforward pricing." Then two buttons: solid ink "Get started" with arrow, outlined white "Request demo". Below, five small award-badge placeholder boxes captioned "Award badge placeholder", small squares with a star glyph and two lines of 10px to 12px text such as "Easiest to use" and "Best support", monochrome ink and slate.

Right column: a large product visual placeholder, roughly square, captioned "Dashboard placeholder: release performance panel with visibility chart, mention count, and sentiment gauge". Build it as a simple mock panel: white card, hairline border, small radius, top bar with three dots and the words "Release report", a pale blue area-chart shape drawn with blocks or an inline SVG path, three stat blocks labelled "Answer-engine mentions", "Citations", and "Sentiment", and three fictional publication rows with check marks. Numbers fictional and round. The panel feels like a calm analytics product, not a marketing illustration.

Beneath both columns, the logo parade: full-width strip with hairline top border, about ten fictional publication wordmark placeholder boxes in slate, evenly spaced: Northgate Journal, Meridian Review, Harbor Ledger, Capital Post, The Field Report, Union Gazette, Beacon Finance, Civic Herald, Atlas Weekly, and Pioneer Times. Static in the resting state; if it moves at all, follow the motion table. Logos are grey, never full colour, smaller than the hero type.

## §4 Answer-engine visibility section

On white with a hairline top border. Eyebrow: small blue square marker and slate label "Answer-engine visibility". Heading 44px: "The best distribution. The biggest impact on discovery." Under it, a two-column intro: left, a 16px charcoal paragraph explaining that answer engines learn who a brand is from credible, verified news, and that the platform pairs a trusted publication network with data on how coverage travels and how engines describe the brand because of it. Right, measured white space; do not add a second competing message.

Below, two large cards side by side, white, hairline border, small radius, generous padding. Card one: visual placeholder captioned "Structured release placeholder: headline, summary, and fact box arranged for machine reading", heading 28px "Optimised for answer-engine discovery", a paragraph explaining that answer engines read sources and cite the best answer rather than returning a list of links, so releases are structured to be read cleanly and published on the sites engines pull from, and a blue link "Built for discovery" with arrow. Card two: visual placeholder captioned "Visibility report placeholder: mention trend line with cited sources listed beneath", heading "Measure the true impact of your news", a paragraph about moving beyond potential reach to reporting that shows how often engines mention the brand, what sentiment they express, and which prompts surface the news, and a blue link "Reporting" with arrow. Links sit at the bottom of each card. On mobile cards stack, visual first.

## §5 Features section

On the mist ground. Eyebrow "Features". Heading 44px: "A better distribution experience". Lead: "Built for today's communications teams: high-quality publishers, transparent pricing, and deep reporting." The body is an asymmetric grid of white feature cards with hairline borders, mixing wide and narrow cells like a product bento.

The widest card: heading "Exclusive, premium publications", a paragraph about publishing on outlets the audience already trusts, naming only the fictional publications from the hero parade, a blue link "Our network", and a row of small publication placeholder marks along its base. Second card, "Publish news that readers and engines rely on", explains human editorial review plus automated fact and technical checks measured against published quality standards, with link "How it works" and a placeholder captioned "Editorial checklist placeholder". Then three narrower cards in a row: "Always-on customer support" (dedicated team over phone and email, from strategy to publication), "On-time publication" (schedule with confidence; same-day distribution is standard), and "No hidden fees" (no extra charges for added characters, logos, or images; price known upfront). Each narrow card has a small line-icon placeholder above its heading — headset, clock, price tag as labelled boxes — and two to three lines of 14px text. The final card spans full width: heading "See the impact of your news with our reporting dashboard", a paragraph about live data on page views, answer-engine visibility, and search performance inside the account, a blue link "Reporting", and a wide placeholder captioned "Reporting dashboard placeholder: page views, visibility score, and search performance panels". Card padding consistent, headings 20px to 28px by card width, gaps about 16px to 24px so the bento reads as one composed surface.

## §6 Comparison table section

On white, eyebrow "Independent reviews", heading 44px: "Ranked first by customers over the legacy wires". Lead: "On every satisfaction measure the independent grid report tracks, customers rate Clearcast above the three legacy services." A blue link "Learn why customers chose us" follows, then a 12px slate source footnote: "Source: satisfaction ratings of the fictional Grid Report for Press Release Distribution, autumn edition."

The comparison is a table on desktop with five columns: the measure, Clearcast (featured, pale blue wash column, ink heading, check marks beside its scores), and three fictional rivals Legacy Wire A, Legacy Wire B, and Legacy Wire C in slate. Rows, scores in order Clearcast, A, B, C: Product direction 100%, 71%, 70%, 83%. Ease of doing business with 100%, 82%, 88%, 91%. Ease of admin 100%, 76%, 82%, 88%. Ease of setup 98%, 76%, 81%, 88%. Quality of support 98%, 82%, 90%, 92%. Ease of use 97%, 75%, 85%, 88%. Likelihood to recommend 97%, 79%, 82%, 88%. Meets requirements 94%, 81%, 89%, 90%. Average time to go live 0 months, 1 month, 2 months, 1 month. Average return on investment 5 months, 16 months, 11 months, 10 months. Row labels charcoal 14px to 16px, scores tabular numerals, featured scores ink and semibold with a small blue check, rival scores slate. Hairline rules separate rows; no vertical rules except the featured column edges. On mobile the table becomes ten stacked cards, one per measure, each titled with the measure and listing the four services with scores, Clearcast first and highlighted. Do not squeeze the five-column table onto a phone.

## §7 Trusted brands and audience tabs

On mist, eyebrow "Product overview", heading "Trusted brands choose Clearcast", lead paragraph about streamlining the communications workflow with a platform built for speed, transparency, and premium placement. A large quotation in a white card: a fictional quote praising the platform for modernising a legacy industry through transparency, performance, and ease of use, attributed to "Maya Lindqvist, chief marketing officer" with a round portrait placeholder beside the name. Quote at 20px to 24px ink, generous line height.

Below, eyebrow "Use cases", heading 44px "Built for the teams doing real communications work", a lead line, and a solid ink "Get started" button. Then audience tabs: three large labels — Agencies, Enterprises, Startups — at heading size in a row, active label ink with a blue underline marker, inactive slate. Each panel is two columns: left, an image placeholder captioned for that audience (agency team reviewing placements; enterprise communications office; small founding team at a shared desk) plus three fictional client logo placeholders; right, a 28px panel heading, three bullet rows each beginning with a blue arrow glyph, and a blue "Learn more" link. Agencies heading: "Impress clients with top-tier publishers and transparent reporting"; bullets cover placement on the two flagship fictional publications, best-in-class citation and visibility reporting, and predictable pricing that fits client budgets. Enterprises heading: "Place your news in high-quality environments to protect brand value"; bullets cover real-time reporting with traffic and visibility data, editing releases even after they are live, and upfront pricing easy to budget and approve. Startups heading: "Punch above your weight, without a communications team or a big budget"; bullets cover tracking brand and news in answer engines, investor-grade credibility with flagship publications, and getting started in fifteen minutes with no sales call. Beneath each panel, one fictional customer quotation with name and role: an agency chief executive, a head of communications, and a founder. Only one panel visible at a time. On mobile tab labels shrink or wrap, panels stack image above text.

## §8 Closing banner and footer

The closing banner is a full-width ink panel with white text and small radius inset within the content column. Eyebrow in pale blue: "Get started". Heading 44px white: "Simple. Powerful. Secure." Paragraph in pale grey-white: "Create, distribute, and amplify your news to the most trusted media outlets on a single platform." One button: white ground, ink text, "Get started" with arrow. No gradient, no illustration, just type and space.

The footer is on white with a hairline top border. Left column: Clearcast logo placeholder, a line "Made with care in a fictional city", copyright "© 2026 Clearcast Holdings. All rights reserved.", a status line with a small green-by-colour-word dot and "All systems operational", and a row of small award-badge placeholders. Then link columns with slate small-caps headings: Platform (How it works, Our network, Answer-engine visibility, Reporting), Solutions (Agency, Startup, Enterprise), More (Newsroom, Pricing, Publishers, Resources, Comparison, About), Comparison (three links naming Clearcast against each fictional legacy rival), Legal (Terms of Service, Privacy Policy, Content Guidelines, Submission Agreement), and Connect (Professional network, Email hello@clearcast.example). Footer links 14px charcoal, darkening to ink on hover. On mobile columns wrap two per row, brand column first and full width.

## §8A Motion Table

Trust order: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is "not recorded" and must not be given an invented duration. Consent, loader, spinner, skeleton, and progress artefacts, and zero-duration no-ops, are excluded from the genuine motion here and are not to be built.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Navigation dropdown row arrow | Hover on dropdown row | Arrow fades in and slides from 6px left offset to rest | 50ms | ease-in-out | Rendered capture and measured stylesheet |
| Navigation dropdown row label | Hover | Label colour darkens to ink | 200ms | ease | Measured stylesheet |
| Buttons and text links | Hover | Background and text colour cross-fade | 200ms | ease-in-out | Measured stylesheet |
| Small links and footer links | Hover | Colour change | 100ms | ease-in-out | Measured stylesheet |
| Card and panel surfaces | Hover where interactive | Background colour shift | 200ms | ease-in-out | Measured stylesheet |
| Announcement bar close | Click | Bar removed, navigation moves up | not recorded | not recorded | Structure only |
| Dropdown panels | Hover or click on group label | Panel appears below navigation | not recorded | not recorded | Structure only |
| Mobile menu | Hamburger click | Navigation dropdown wrappers change visibility as the menu opens under the bar | 300ms | ease-in-out | Rendered capture |
| Hero background media | Page load | Muted looping photo-animation behind gradient | not recorded | not recorded | Media placeholder only |
| Logo parade strip | Resting state | Static row of grey wordmarks | not recorded | not recorded | Structure only |
| Audience tab label | Hover or activation | Background colour and text colour cross-fade on the active tab label | 200ms | ease-in-out | Rendered capture |
| Audience tab panel | Tab click | Panel content swaps | not recorded | not recorded | Structure only |
| Comparison card button | Hover | Background colour shift | 200ms | ease | Rendered capture |
| Scroll reveal of sections | Scroll into view | Not observed as a distinct effect | not recorded | not recorded | Not observed |
| Page load entrance | Load | No staged entrance observed | not recorded | not recorded | Not observed |
| Status dot in footer | Continuous | Gentle opacity blink loop, infinite | 1600ms | ease-in-out | Rendered capture and measured stylesheet keyframes |

Rendered capture confirmed the status-dot loop, the 50ms dropdown-arrow transition, 200ms tab-label and button colour transitions, and the 300ms mobile navigation visibility transition above. Excluded from genuine motion: one consent-banner opacity transition in each viewport, which is not part of the page design and must not be built. No scroll-reveal, logo-parade movement, testimonial rotation, or staged page-load entrance was observed in either viewport, so those remain not recorded rather than invented.

## Responsive

Measured breakpoints cluster at 991px, 767px, and 479px, with the content column capped near 1200px. Above 991px: full navigation with dropdowns, two-column hero, two-card visibility row, asymmetric feature bento, five-column comparison table, tab panels in two columns, footer brand column plus link columns. Between 768px and 991px: navigation centre links give way to the hamburger, hero columns narrow, feature cards reflow to two per row, and the comparison switches to stacked cards below 991px for readability. At 767px and below: hero stacks text above product panel, heading scale drops (hero about 36px over 40px, section headings about 28px over 32px, card headings about 24px over 28px), visibility cards stack, feature cards go one per row, tab labels shrink and panels stack, footer columns wrap two per row. At 479px and below: hero buttons stack full width, badge placeholders wrap to two rows, logo parade wordmarks wrap or reduce count, and table cards keep the featured service first. Honest limits: exact behaviour between 992px and 1200px, the precise mobile menu animation, and any tablet-specific tab layout were not verified at every width; implement them sensibly from the rules above. Touch targets for tab labels, dropdown rows, and footer links stay at least 40px tall on touch screens.

## What does not exist

- No consent banner, preferences dialog, or tracking notice of any kind.
- No pricing table, plan cards, checkout, or payment form; pricing is a link only.
- No sign-up or log-in form fields; those actions are buttons and links only.
- No newsroom article list, article reader, search box, or category filter on the homepage.
- No frequently-asked-questions accordion on the homepage.
- No chat widget, support bubble, newsletter pop-up, exit-intent modal, or video lightbox.
- No dark-mode toggle, language switcher in the visible navigation, or currency selector.
- No customer logo wall in full colour; publication marks are grey placeholders only.
- No real publication, rival, customer, or award names; every proper noun is fictional.
- No external fonts, images, scripts, or embeds; everything renders from the single built page and its placeholder boxes.

## Build

Build one self-contained page with semantic landmarks: header for announcement bar and navigation, main containing hero, visibility, features, comparison, trusted brands and tabs, and closing banner sections in that order, and footer last. Use real heading hierarchy: one h1 in the hero, h2 for section headings, h3 for card headings. Implement dropdowns with buttons and panels that open on hover for pointer users and on click or focus for keyboard users, closing on escape and on focus leaving the group. Implement audience tabs with proper tab semantics, arrow-key movement, and one visible panel at a time. The comparison must be a real table on desktop and an equivalent stacked list on mobile with the same data. Placeholder boxes need visible captions and a consistent style: mist or pale blue ground, hairline border, slate caption centred. Buttons and links need visible focus rings in signal blue. Keep the page usable with scripting disabled as far as possible: dropdown content and all three tab panels should still be reachable in document order. Do not add analytics, tracking, or third-party requests.

## Verify

- Check the hero at desktop width: pill, 56px heading, lead, two buttons, five badge placeholders, product panel, and logo parade visible without overlap, background placeholder washed pale behind text.
- Hover every navigation dropdown row and confirm the arrow fades and slides in quickly while the label darkens; open each dropdown by keyboard and close it with escape.
- Click the announcement close control and confirm the bar disappears and the navigation moves up cleanly.
- Switch all three audience tabs by pointer and keyboard; confirm only one panel shows, the active label is ink with its marker, and each panel keeps its heading, three arrow bullets, link, logos, and quotation.
- Read the comparison table row by row against §6 and confirm all ten measures and forty scores match, featured column highlighted, then narrow the viewport and confirm stacked cards preserve order and values.
- Resize through 1200px, 991px, 767px, and 479px and confirm navigation collapse, hero stacking, card stacking, and footer wrapping with no horizontal scroll.
- Search the built page for any real organisation name, any address not ending in .example, and any hex colour outside the seven in §1; all three searches must come back empty.
- Confirm there is no consent banner, pop-up, chat bubble, or form field anywhere, and every media area is a labelled placeholder box.
- Confirm motion matches §8A: hover fades quick and subtle, footer status dot blinking gently, nothing else animating with an invented duration.
