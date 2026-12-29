---
title: Meridian Counsel — Legal Advisory for New Technology
sourceUrl: https://axisgroup.xyz
siteType: Agency & Studio
author: tole
tags: legal, advisory, navy, editorial, licensing
---

# Meridian Counsel — Legal Advisory for New Technology

## Role

You are a front-end developer building a single, polished marketing homepage for a fictional law and regulatory advisory practice. Build it as one self-contained page with semantic landmarks, accessible controls, and no external assets. Every photograph, logo, portrait, and article cover is a labelled placeholder box drawn with CSS gradients and borders, never a hot-linked image.

## Goal

Recreate the feeling of a premium, navy-led advisory homepage: a full-viewport photographic hero with a light serif headline, an expanding expertise index, a pale track-record band with six large figures, a licence-regime index, an auto-advancing four-step process carousel over a dark gradient, an insights carousel, and a closing call-booking panel over classical architecture imagery. The visitor should understand within one screen that this practice helps founders of new-technology companies obtain licences, structure companies, and stay compliant, and should always be one click from booking a call.

## Rules

- Use only the fictional brand, people, figures, dates, and copy in this specification. Do not introduce real company names, real client logos, or real contact details.
- Contact links use the `.example` suffix only, for example `hello@meridiancounsel.example` and `https://meridiancounsel.example/book`. Never use a real domain for fictional links.
- Media are labelled placeholder boxes: a bordered, gradient-filled rectangle carrying a short centred label such as `[Hero photograph: stone gateway at dusk]`. No stock-photo URLs, no embedded maps, no video files.
- Do not build a cookie banner, consent dialog, newsletter pop-up, chat widget, or age gate. None of those belong in the replica.
- Keep every interactive control keyboard reachable, give icon-only buttons an accessible label, and honour `prefers-reduced-motion` by disabling the drift, entrance, and progress animations.
- Motion timings come only from the motion table in §8A. Where the table says "not recorded", use a plain instant state change rather than inventing a duration.
- The page is a homepage only. Navigation items may point to in-page anchors or `.example` placeholder routes; do not build service detail pages, a blog index, or a checkout.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values allowed anywhere in the build:

- Deep navy `#061230` — page-dark background, hero overlay base, footer, process and closing panels.
- Secondary navy `#0b2463` — mid stop of the dark diagonal gradients behind the process carousel.
- Pale mist `#eef3fb` — light section background for track record, licence regimes, and insights.
- Electric blue `#0f5efe` — accent: small square markers, codes on hover, links, and the dark end of the italic headline gradient.
- Pale signal cyan `#7de3ff` — the thin progress bar on auto-advancing carousels and the small square marker on dark backgrounds.
- Near-black `#131313` — body text on light surfaces where navy would be too blue.
- White `#fff` — text and filled buttons on navy, card surfaces on mist.

No other hex values. Tints and overlays are made with opacity of these seven colours over one another, for example white at 70% for secondary text on navy, navy at 65% for secondary text on mist, and navy at 15% for hairline rules. The italic accent word inside headlines carries a blue-to-pale gradient clipped to the text on light backgrounds, and a white-to-pale-blue gradient on dark backgrounds; build both gradients only from the palette above.

Type is described by character, not by name. Headlines use a light-weight, high-contrast serif display face with tight letter-spacing (about −0.02em) and a line-height near 1.02; the final word or phrase of each headline switches to the italic cut of the same serif and takes the gradient treatment. Body copy, navigation, and buttons use a clean humanist sans with medium weight for labels. Eyebrow labels are sans, 11–12px, uppercase, letter-spacing about 0.16em, preceded by a 6px square marker in accent blue or signal cyan. Service codes and step counters use tabular numerals so columns of figures do not jitter. Hero headline scales from roughly 46px on a phone to 64px on a small tablet, 84px on desktop, and 100px on very wide screens. Section headlines run 40px on mobile and 64px on desktop; the closing headline is larger, 48px rising to 104px.

Layout rhythm: horizontal padding is 16px on mobile, 120px on desktop, and 200px on very wide screens. Light sections breathe with 64–80px of vertical padding. Corners are mostly square; buttons and cards use a small radius (about 6px), large image panels about 20–28px, and circular arrow buttons are fully round. Hairline dividers, numbered rows, and code labels give the page its ledger-like, editorial structure.

## Header and services mega-menu

A fixed header sits over the hero. On the left, a compact white wordmark: a small geometric mark beside "Meridian Counsel" in two stacked lines or one line depending on width. Centre or right, the primary navigation: Services, Testimonials, Team, Blog, and a filled white "Book a call" button with navy text and a small diagonal arrow glyph. On mobile the navigation collapses behind a round "Open menu" button.

Opening Services reveals a wide mega-menu panel on white, organised in four columns under a short heading line, "Legal, regulatory & corporate advisory":

1. Digital assets — four rows with codes DA-01 to DA-04: authorisation for crypto-asset service providers, compliant white papers, token classification opinions, and structuring for protocols and token launches. Each row shows the service name, its code right-aligned in small uppercase tabular type, and a one-line description beneath.
2. Regulatory & licensing — six rows, codes RL-01 to RL-06: compliance strategy and audits, payment institution licensing, electronic money licensing, investment firm licensing, fund set-up, and operational-resilience compliance.
3. Legal & corporate — three rows, codes LC-01 to LC-03: corporate structuring and governance, contracts and disputes, and buy-side and sell-side transaction advice, followed by a highlighted "Marketplace — New" strip for companies for sale and buyers looking to acquire.
4. Accounting — four rows, codes AC-01 to AC-04: bookkeeping and management accounts, tax and VAT, payroll, and financial compliance, followed by a dashed-border "Coming soon" card announcing a corporate services arm launching next year.

Beneath the columns, a footer strip inside the panel asks "Not sure what you need?" with a "Book a call" link. Hovering a row tints its background very lightly with navy, turns its code accent blue, and nudges a small arrow. The panel entrance is the short menu-enter motion in §8A. The menu must close on Escape and return focus to the trigger; exact open/close timing beyond the entrance is not recorded.

## Hero

A full-viewport navy section. The background is a labelled placeholder box, `[Hero photograph: monumental stone gateway under a deep blue evening sky]`, covered by two navy gradient overlays: a vertical fade that is transparent near the top and about 72% navy at the bottom, and a horizontal fade that darkens the left half. The background layer slowly drifts and scales as described in §8A; it must not distract from the text.

Content sits bottom-left, above generous top padding so the fixed header never collides. First the eyebrow: signal-cyan square marker, then "Legal · Regulatory · Digital assets" in white at 70%. Then the headline in light serif white: "Where technology" on line one, "meets *trust.*" on line two, with "trust." in italic gradient. Below, a paragraph of at most about 520px: "Meridian specialises in emerging technology, helping founders navigate legal and regulatory challenges." Then a button row: a filled white "Book a call" button whose arrow glyph slides diagonally on hover while the fill drains to transparent and the text turns white, and an outlined "Explore our expertise" button with a downward arrow that nudges down on hover, linking to the expertise section. Under the buttons, a quiet underlined text link: "Or send us a message" pointing to a `.example` address.

On desktop only, the bottom-right corner carries a vertical "Scroll to explore" label in 10px uppercase with a small down-arrow beneath it, gently bobbing per §8A. On mobile this cue is hidden and the buttons stack full-width or wrap.

## Expertise index

A navy section headed by a slim top bar: "Explore" on the left and "Meridian Advisory / Meridian Ledger" on the right, separated by a hairline. Below, four numbered, expandable rows, each a full-width button-like row with a large index numeral (01–04), the practice name, a three-word serif strapline, a one-sentence description, and a plus sign at the right edge inside a circle:

1. Advisory — "Authorisation. Disclosure. Opinions." Digital-asset authorisation, disclosure documents, and legal opinions under the European crypto-asset rulebook.
2. Advisory — "Strategy. Licensing. Compliance." Compliance strategy and end-to-end licensing for payments, e-money, and investment firms.
3. Advisory — "Structure. Contracts. Transactions." Day-to-day counsel and corporate structuring for growing technology businesses.
4. Ledger — "Books. Tax. Payroll." Bookkeeping, tax, payroll, and financial compliance for digital-asset, fintech, and technology businesses.

Expanding a row reveals a panel of sub-service links with their codes; the plus rotates into a close mark and its circle fills white while the glyph turns navy. Rows invert or lighten on hover with the colour transitions in §8A, and any background photograph inside a row scales slowly on hover. After the four rows, a dashed-border "Coming soon" strip announces "Meridian Corporate Services — a corporate services provider for companies established abroad, launching next year", with a "Register interest" link. Which row starts open, and the exact expand/collapse easing, are not recorded; default to the first row open and an instant height change if no measured motion is available.

## Clients strip

Directly under the expertise index, still on navy, a "Clients & partners" eyebrow label sits left of a horizontally scrolling strip of client wordmarks. Every wordmark is a labelled placeholder box such as `[Client wordmark]` in muted white, repeated enough times to fill the width, with the strip edges faded by a left-right mask so marks dissolve at both ends. The strip's scroll speed and looping behaviour are not recorded; if implemented, keep it slow, pause on hover, and stop it entirely under reduced motion. No real logos.

## Track record

A mist-background section. Eyebrow "Track record" with an accent square, then the headline "Real people," / "*real results.*" in navy serif with the gradient italic second line. To the right of the headline on desktop, a short paragraph: "Licensing, transactions and regulatory engagement, measured in outcomes for our clients." and a small "06 figures" note. Below, a grid of six statistic cells, three across on desktop and stacked or two across on smaller screens, each cell separated by hairlines and containing a small numbered label, a very large serif figure, and a one-line caption:

1. 01 — Transactions: "$2.4B+" — total value of transactions advised on.
2. 02 — Clients: "180+" — clients served in the past year.
3. 03 — Authorisations: "45+" — regulatory authorisations advised on.
4. 04 — Jurisdictions: "12+" — a presence in more than twelve jurisdictions.
5. 05 — Backing: "8B+" — clients backed by investors with large funds under management.
6. 06 — Portfolio: "$3.1B" — combined valuation of the client portfolio.

Figures count up from zero when the section enters the viewport; the count-up duration and easing are not recorded, so either present the final figures immediately or use a short, plain count that finishes without overshoot. Never leave a figure stuck at zero if scripting fails: the final value is the default content.

## Testimonials band

A tall navy band between track record and licence regimes holding client testimonials: a large serif quotation, the speaker's fictional name and role, and previous/next controls. The exact quotation text, number of slides, and autoplay behaviour are not recorded, so use two or three short fictional quotes, for example: "They turned a licensing maze into a checklist we could actually finish." — Lena Hart, chief executive of a fictional payments company. Keep the band's height generous (roughly a full screen on desktop) so the page rhythm alternates light, dark, light. If slide motion cannot be measured, cross-fade instantly rather than inventing a slide duration.

## Licence regimes

A mist section. Eyebrow "Licence regimes", headline "Different regimes." / "*One clear route.*", and a short line: "Find the route behind your next licence." On the right, a 16:9 rounded image placeholder, `[Photograph: harbour city skyline at blue hour]`, with a navy border tint. Below, an index of four regime rows, each with an index numeral, a service count, the regime name in serif, its rulebook abbreviations, and a plus control:

1. 01 — 2 services — Payments — payment services and e-money rulebooks.
2. 02 — 3 services — Digital assets — crypto-asset rulebook.
3. 03 — 2 services — Investment services — markets-in-financial-instruments rulebook.
4. 04 — 1 service — Investment funds — alternative and retail fund rulebooks.

Rows highlight on hover, the plus rotates and fills as in the expertise index, and expanding a row lists its services. A closing row offers "Discuss your licence" and "All advisory services" links. Expansion timing is not recorded.

## How we work

A dark navy section over a diagonal gradient from deep navy through secondary navy to a brighter blue, with a photographic placeholder layer dimmed by a navy overlay. A header row carries the small title "How we work" on the left and, on the right, a tabular counter "01 / 04", round previous/next arrow buttons, and a pause button for the automatic advance. A thin signal-cyan progress bar runs along the top edge of the active step, filling linearly over the step's dwell time per §8A.

The active step shows an eyebrow such as "Meridian / Step 01", a large serif title, a paragraph, and a text link. The four steps:

1. Onboarding & initial consultation — a thorough consultation to understand business goals and regulatory needs, ensuring a strong foundation. Link: "Start with a call".
2. Tailored legal and regulatory strategy — a written route map covering structure, licensing perimeter, and timeline.
3. Strategy execution — filings, regulator engagement, and document production handled end to end.
4. Ongoing support — reporting calendars, audits, and counsel as the business scales.

Beneath the active step, a row of four selectable step titles lets visitors jump directly; the active title is full white, the rest muted. The carousel auto-advances on the progress-bar timing, pauses on hover, focus, or the pause button, and wraps from step four to step one. Slide transition easing beyond the progress bar is not recorded.

## Insights

A mist section separated by a hairline. Eyebrow "Insights", headline "Resources &" / "*insights.*", a short line "Stay informed with our latest legal insights.", and an "All articles" link. Below, a horizontally paged carousel of article cards with previous/next round buttons and its own signal-cyan progress bar. Each card holds a cover placeholder box `[Article cover]`, a category eyebrow such as "EU Regulation (Crypto)", a serif title, a standfirst of two or three lines, a date and fictional author line, and a "Read article" link whose arrow nudges on hover. Use six fictional articles, for example:

- "Navigating the new cyber-resilience rulebook" — a regulatory brief, 12 March 2027, by Tomas Vale.
- "Operational resilience, twenty months on" — a regulatory brief, 26 February 2027, by Tomas Vale.
- "Token launch platforms and the licensing perimeter" — 9 February 2027, by Priya Nair.
- "Do prediction markets fall under investment-services law?" — 31 January 2027, by Tomas Vale.
- "The finance function of a licensed crypto-asset firm" — 20 January 2027, by Mara Lindqvist.
- "Warehouse lending comes to digital assets" — 6 January 2027, by Priya Nair.

Card covers scale slowly on hover per §8A. The carousel dwell time is given in §8A; card slide easing is not recorded.

## Book a call

A closing navy panel over a labelled placeholder, `[Photograph: classical stone colonnade against a deep blue sky]`, with the same dual navy gradient overlays as the hero and a slow drift on the background layer. Eyebrow: "A conversation. A clear direction." Headline in very large light serif: "Talk to us in" / "less than *10 minutes.*", the final phrase in italic gradient and kept on one line. To the right, a short paragraph: "Available Monday to Friday, 7am to 6pm. Book a call, or message us directly." with a filled white "Book a call" button and an outlined "Message us" button, both pointing to `.example` addresses. Above the footer, a large serif sign-off line: "The go-to law firm for your start-up."

## Footer

A navy footer with hairline-separated columns. First column: wordmark and a one-line description. Then "Practice" links (Advisory, Ledger, Corporate Services (soon), Marketplace), "Explore" links (Licensing, How we work, Team, Blog), and "Connect" links (Email, Messaging, Social) using `.example` addresses. A bottom row carries "© 2027 Meridian Counsel. All rights reserved.", Privacy Policy and Terms of Service placeholder links, and a "Back to top ↑" link that returns to the hero. Footer link hover colour transitions use the 200ms timing in §8A.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is written as "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero eyebrow, headline, paragraph, message link | Fade in while rising 16px and scaling from 0.985 to 1; staggered by inline delays of 0ms, 80ms, 160ms, and 320ms | 500ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Rendered capture, desktop and mobile, plus inline delays |
| Page load, continuous | Hero and closing-panel background layers | Slow drift: scale 1.04 to 1.14 while translating to −1.5%, −1.5%, then reversing | 28000ms, infinite alternate | ease-in-out | Rendered capture, desktop and mobile |
| Page load, continuous | "Scroll to explore" arrow | Opacity dips to 0.5 at midpoint while moving down 6px and back | 2200ms, infinite | ease-in-out | Rendered capture, desktop and mobile |
| Open services menu | Mega-menu panel | Fade in while dropping from −8px to place | 180ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Rendered capture, desktop and mobile |
| Hover | Buttons, nav links, menu rows, footer links | Colour, background, and border transitions | 200ms or 300ms depending on element | Default / ease-out | Rendered capture |
| Hover | Button arrow glyphs | Diagonal or downward nudge of about 2px | 300ms | Default | Rendered capture |
| Hover | Expertise and regime rows | Background and text colour inversion; plus glyph rotates 90 degrees and its circle fills | 500ms | Default | Rendered capture |
| Hover | Article covers and row background photographs | Image scale to about 1.06 | 700ms to 1200ms | ease-out; the 1200ms case uses cubic-bezier(0.2, 0.7, 0.3, 1) | Rendered capture |
| Hover | Header card surface | Background, border, and shadow transition | 300ms | Default | Rendered capture |
| Auto-advance | How-we-work progress bar | Signal-cyan bar scales from 0 to full width, left origin, then the next step shows | 8000ms per step | linear | Rendered capture, desktop and mobile |
| Auto-advance | Insights progress bar | Signal-cyan bar scales from 0 to full width, left origin, then the next card page shows | 9000ms per page | linear | Rendered capture, desktop and mobile |
| Scroll into view | Section headlines and rows | Rise-and-fade reveals; script literals include durations of 800ms, 1100ms, and 1800ms, a 90ms stagger, a 36px rise, and expo / power-style easings | See left | expo, power3.out, power4, sine.inOut among literals | Script literals; exact element mapping not recorded |
| Scroll into view | Track-record figures | Count up from zero to the final figure | not recorded | not recorded | Live impression only |
| Hover / click | Expertise and regime row expansion | Panel opens with a max-height transition, plus rotates and becomes a close mark | 500ms | Default | Rendered capture, desktop |
| Auto / click | Testimonials band slide change | Quotation change | not recorded | not recorded | Not observed |
| Continuous | Clients wordmark strip | Horizontal scroll with faded edges | not recorded | not recorded | Not observed |
| Reduced motion | Drift, scroll hint, entrance, menu animations | Disabled entirely | 0ms | n/a | Measured stylesheet media query |

## Responsive

The layout was specified from desktop and mobile widths. At phone width (about 390px) the header collapses to wordmark plus menu button, the hero headline is about 46px, buttons wrap or stack, expertise and regime rows keep their numeral, title, and plus on one line with the description below, statistic cells stack, the process step titles become a compact list, and article cards show one at a time. At desktop width (1440px) the 120px side padding, multi-column mega-menu, three-across statistics, and side-by-side headline-and-paragraph arrangements apply. Between those widths, use the natural breakpoints implied by the type scale (headline steps at small-tablet and desktop widths, side padding stepping up again on very wide screens). Tablet-specific arrangements beyond those steps, and any landscape-phone behaviour, are not recorded; keep the single-column flow until the desktop arrangement clearly fits, and never allow horizontal scrolling except inside the intended carousels and wordmark strip.

## What does not exist

- No cookie banner, consent dialog, or privacy pop-up of any kind.
- No newsletter signup form, chat widget, or floating contact bubble.
- No pricing table, checkout, account system, or client login.
- No real client logos, real photographs, maps, or embedded video.
- No service detail pages, team directory, or article body pages; this is the homepage only.
- No dark-mode toggle; the navy-and-mist scheme is fixed.
- No search box.

## Build

Build one static page with semantic sections in the order above: header, hero, expertise, clients strip, track record, testimonials, licence regimes, how we work, insights, book a call, footer. Use CSS custom properties for the seven palette colours and nothing else. Implement the mega-menu, expandable rows, and both carousels with small, dependency-free scripting: buttons with `aria-expanded`, regions with `aria-hidden` managed honestly, a pause control on the auto-advancing process carousel, and progress bars driven by the same timer that advances the slide so they can never disagree. Placeholder media are divs with gradient backgrounds, a hairline border, and a centred label. Statistic figures render at their final values in markup; any count-up is progressive enhancement. Respect `prefers-reduced-motion` in both stylesheet and script timers.

## Verify

- Check that only the seven palette hex values appear in the finished code, and that no real brand, person, client, or domain name appears anywhere; fictional links end in `.example`.
- Tab through the page: menu trigger, mega-menu rows, hero buttons, every expandable row, carousel controls, and footer links are reachable with a visible focus state, and Escape closes the menu.
- Confirm both progress bars fill in 8000ms and 9000ms respectively, pause correctly, and that the counter reads 01 / 04 through 04 / 04.
- Resize to about 390px and 1440px: no horizontal page scroll, hero text never collides with the header, and the scroll cue appears only on desktop.
- Enable reduced motion: drift, bobbing arrow, entrance rises, and auto-advance stop, and all content remains visible.
- Disable scripting: headline, figures at final values, first process step, and article cards are still readable.
