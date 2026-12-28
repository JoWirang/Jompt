---
title: Lumenloop — Your Pocket Coach for Emotional Fitness
sourceUrl: https://ahead-app.com
siteType: Health & Wellness
author: tole
tags: wellness-app, landing-page, pocket-coach, testimonials, purple-gradient
---
# Lumenloop — Your Pocket Coach for Emotional Fitness

## Role
You are a senior front-end developer rebuilding a friendly emotional-wellness app landing page as one self-contained page. Work only from this specification. Every brand, person, quote, and sentence below is invented for the rebuild; never substitute real brands, real universities, real publications, or copied copy. All imagery is represented by clearly labelled placeholder panels, never by external image URLs.

## Goal
Recreate the feeling of a warm, science-backed pocket coach: a white app bar, a violet-to-white gradient hero with a bold white headline and a cheerful phone-illustration placeholder, an awards-and-reviews proof strip, a muted "as seen in" press row, four alternating feature rows that slide in from the right on scroll, a centred call to action, a masonry wall of four five-star testimonial cards, and a quiet footer with store-badge placeholders. A visitor should understand within one screen that this is a daily emotional-fitness app, and be able to reach the try-it action from the header, the hero, and below the features.

## Rules
- One page only. Links that would leave the page point to placeholder destinations on the `.example` domain, for example `https://lumenloop.example/try`, and the contact address is `hello@lumenloop.example`.
- No cookie banner, no consent dialog, no age gate, no newsletter modal, and no exit-intent overlay anywhere in the build.
- No external fonts, images, scripts, or stylesheets. Use a system sans-serif stack approximating the described type, inline SVG icons for stars and the menu button, and labelled placeholder panels for all media.
- Use only the seven measured colours listed in §1. Derive tints with opacity over those colours instead of introducing new hex values.
- Respect `prefers-reduced-motion`: show feature rows immediately at full opacity with no slide, and remove button colour transitions.
- Keep every control keyboard reachable with a visible focus ring; the mobile drawer must close with Escape and return focus to the menu button.
- Testimonials are invented; present them as illustrative quotes, never as real reviews of a real product.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used exactly as written:
- Violet primary: `#6442ef` — hero gradient start, primary buttons, footer contact link, and scrollbar-style accents.
- Teal primary: `#03a199` — secondary contained buttons and their resting state.
- Deep teal: `#008483` — teal button hover state.
- Near-black ink: `#212121` — headlines and body text on light sections.
- White: `#ffffff` — app bar, hero headline text, testimonial cards, and gradient end.
- Pale grey fill: `#f4f4f4` — quiet panel and disabled-state fills.
- Star yellow: `#ffd231` — the five filled stars on each testimonial card, used nowhere else.

The hero background is a vertical linear gradient from the violet at the top to white at the bottom. Type is a geometric-humanist sans-serif throughout, described without proprietary names: medium and semibold weights for headlines, regular for body. The hero headline is about 45px/54px semibold on desktop and about 22px/33px centred on small screens. Feature headlines are about 28px/38px medium; feature subheads about 22px, regular, ink at roughly 60% opacity. The testimonial heading is about 30px/40px medium, centred. Buttons are uppercase, semibold, about 15px, with 4px radius; large call-to-action buttons use generous padding around 16px by 36px. Testimonial cards use a 16px radius, a hairline border at low ink opacity, 32px padding, and a soft shadow.

## Header
A white app bar with a subtle elevation shadow sits at the top, absolute over the gradient. At the left, a small wordmark placeholder panel labelled "Placeholder — Lumenloop wordmark", roughly 77 by 26px. On desktop, centred text buttons read About Us, For Teams, Stories, Science, Community, and FAQ, in ink with no fill. At the right, a white pill-ish contained button with violet text reads "Try it". On mobile the text buttons collapse behind a hamburger icon button at the right; tapping it opens a right-side drawer listing the same destinations, sliding in as described in §8A.

## Hero — gradient, headline, proof strip
The hero fills the first viewport over the violet-to-white gradient. Centred near the top, the invented headline reads "Daily training for your emotional fitness" in white semibold. Beneath it, a supporting line in white at about 24px on desktop reads "Your pocket coach, designed with behaviour scientists and available around the clock." A large violet contained button labelled "Try it" follows. Below, a wide illustration placeholder panel labelled "Placeholder — smiling character with phone illustration" occupies the centre, flanked or followed by two smaller proof placeholder panels labelled "Placeholder — award badges" and "Placeholder — review score summary". Keep generous white space so the gradient breathes around the type.

## As seen in
On the white canvas below the hero, a small muted heading reads "As seen in" at about 18px, ink at roughly 60% opacity, followed by a wide, low placeholder strip labelled "Placeholder — press logos row", about 40% of the container width on desktop and full width on mobile. No real publication names or logos may appear.

## Feature rows — four alternating rows
A container with 10% side margins and about 100px top margin holds four feature rows. Each row pairs a tall illustration placeholder panel, maximum width about 480px, labelled "Placeholder — feature illustration", with a text block: a 28px medium headline and a 22px muted subhead. Rows alternate direction: text-left/image-right, then image-left/text-right, and so on. The invented copy is: 1) "Start a personalised journey built with behaviour scientists." / "Lumenloop is your new pocket coach, here day and night to help you steady your emotions." 2) "Understand the why behind your feelings." / "Spot your patterns early and notice emotions before they take the wheel." 3) "Explore 100+ evidence-informed techniques." / "Find the small practices that actually fit your day." 4) "Track your progress, one day at a time." / "Celebrate the wins and learn gently from the setbacks." Each row starts invisible and slides in from the right when it enters the viewport, exactly as timed in §8A; it plays once and stays.

## Call to action
Below the fourth row, a centred large violet contained button labelled "Try it" with the same uppercase semibold treatment, linking to the placeholder try destination.

## Testimonials — masonry wall
A centred heading at about 30px reads "Hear what the Lumenloop circle is saying", with about 70px top margin. Below, a masonry layout at about 95% width with 32px gutters holds four white cards. Each card shows five filled yellow stars, a bold one-line summary, a paragraph of invented quote text, and an invented username. Invent four, for example: "It helped me untangle a busy mind" — a short paragraph about returning to completed lessons on rough days — by "morningmapper"; "A calm companion" — a paragraph about procrastination and small insights — by "quietquill"; "Fits my mornings" — a paragraph about daily lessons over breakfast — by "briskbeacon"; "The direction I was missing" — a paragraph about noticing what happened and how it felt — by "steadyfern". Cards vary in height with their text; do not force equal heights.

## Footer
A white footer with the wordmark placeholder at a larger size, roughly 178 by 55px, followed by two store-badge placeholder panels labelled "Placeholder — app store badge" and "Placeholder — play store badge", each about 136 by 41px. A column of text links reads For Professionals, Self-Awareness Quiz, Journal, Privacy Policy, and Contact, all pointing to `.example` destinations. A social icon placeholder, about 44 by 44px, sits below. The contact line shows `hello@lumenloop.example` in violet medium text, then an invented company line such as "Lumenloop Studio — Example Street 12, 10115 Example City". A final "Try it" button closes the page.

## §8A Motion Table
Evidence priority: rendered observation first, then measured styles, then script literals. Anything not observed is marked not recorded; no duration below is invented.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Scroll into view | Each of the four feature rows | Fades in while sliding from a large rightward offset to rest, once, fill both | 700ms | Ease per keyframe; rows start at opacity 0 |
| Hover / press | Contained buttons | Background colour shifts violet to a lighter violet, teal to deep teal on hover | 250ms | cubic-bezier(0.4, 0, 0.2, 1), no delay |
| Tap menu button (mobile) | Navigation drawer and its backdrop | Drawer translates in from the right while backdrop opacity rises | 225ms | Easing not recorded |
| Page transition | Main content wrapper | Plain fade-in | 700ms | Ease per keyframe; observed on desktop only |
| Scroll | Header shadow, hero gradient, testimonial cards | No parallax or reveal observed | not recorded | Do not add scroll effects here |
| Hover | Feature illustrations, testimonial cards, press strip | No transform or lift observed | not recorded | Keep static on hover |
| Load | Hero headline and illustration | No entrance animation observed | not recorded | Render visible immediately |

A thin top progress bar with a spinner was observed during navigation clicks; it is a loading indicator, not page content, and may be omitted or reproduced as a simple 2px violet bar. Its exact timing is not part of this specification.

## Responsive
The layout was verified at 1440×900 and 390×844. Breakpoints follow a 600px / 900px / 1200px rhythm: below 900px the header navigation collapses into the drawer, the hero headline centres and shrinks, and feature rows stack vertically with the illustration above or below the text; below 600px margins tighten further. The testimonial masonry narrows to fewer columns on small screens and a single column on phones. Behaviour at intermediate widths between the two verified sizes, and on very large displays, was not directly observed; interpolate using the breakpoint rhythm above rather than inventing new layouts. The page height grows substantially on mobile as rows stack; preserve that single-column reading order.

## What does not exist
No pricing table, no plan comparison, no FAQ accordion content, no blog grid, no video player, no carousel, no chat widget, no login form, and no cookie or consent banner exist on this page. Navigation items lead away from the page; do not build their destinations. There is no dark mode toggle and no language switcher.

## Build
Build one self-contained page with semantic landmarks: header, main with hero, press, features, call-to-action and testimonial sections, and footer. Implement the feature-row reveal with an intersection observer that adds the slide-in class once per row, starting from opacity 0. Implement the drawer with a backdrop, Escape-to-close, and focus return. Use inline SVG for stars and the menu icon. All placeholder panels must be labelled boxes with visible text, sized to the proportions described, using pale grey or low-opacity violet fills.

## Verify
Check that: the gradient runs violet to white behind a white headline; exactly four feature rows alternate direction and each slides in once over 700ms on scroll; button hovers transition over 250ms; the mobile drawer slides in over 225ms and closes with Escape; four testimonial cards each show five yellow stars in a masonry arrangement; every link and email uses the `.example` domain; no real brand, person, university, or publication name appears anywhere; only the seven §1 colours are used; and with reduced motion enabled all content is visible immediately with no sliding.
