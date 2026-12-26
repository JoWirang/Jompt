---
title: Storycurrent — Interactive User Flows for Design Teams
sourceUrl: https://overflow.io/
siteType: Tech & SaaS
author: agot
tags: user flow tool, design presentation, product landing, mega menu, sticky media
---

# Storycurrent — Interactive User Flows for Design Teams

## Role

You are a senior front-end engineer rebuilding a long-form SaaS marketing
homepage for a design-presentation tool. You work from the measurements in
this specification only. Every brand, person, company, and address named
here is fictional; testimonials use invented names and roles, integration
partners are described generically, and all product screenshots and videos
become labelled placeholder media. The page is long, bright, and
confident: extra-bold headlines, generous white space, pastel gradient
accents, and motion that is mostly soft cross-fades and pill-shaped tab
indicators. Match the rhythm of the sections and the exact timings in
section 8A rather than inventing new flourishes.

## Goal

Build the homepage of Storycurrent, a tool that turns static design
screens into interactive user-flow diagrams, screen-by-screen prototypes,
and self-guided story walkthroughs for design critique. The page must sell
three ideas in order: one design story can be told three ways, the tool
saves time on tedious presentation work, and the whole team can review
without meetings. A visitor should be able to explore a mega menu, switch
between three presentation modes with animated tabs, watch placeholder
product videos, scroll a sticky-media feature sequence, open testimonial
and feature cards, and reach a free-trial download from the header, the
hero, and the footer. Nothing is behind a login; every call to action is a
link to an example address.

## Rules

- One marketing page, one scroll, roughly 12766px tall at desktop size.
  No pricing table on this page, no checkout, no live chat, no cookie
  banner in the rebuild even though marketing sites often carry one.
- All copy is the fictional copy in this specification. Do not name real
  design tools, real companies, or real people; say "your design tool"
  where an integration would be named.
- Media are labelled placeholders: gradient fields with a caption naming
  the intended screenshot or video, for example "Placeholder video:
  canvas view walkthrough". Seven video placeholders exist; each is
  muted, plays inline, has no controls, and pauses when off screen.
- Every animation honours section 8A. Rows labelled CSS-measured or
  JS-measured come from the stylesheet or script and were not triggered
  as rendered events; implement them exactly as written anyway.
- Reduced-motion rules in the stylesheet are real and must be reproduced:
  tab indicators, sticky media, header, buttons, and form controls lose
  their transitions under `prefers-reduced-motion: reduce`.
- Header, tabs, carousel controls, and the newsletter field are real
  interactive elements with keyboard support and visible focus.
- Links use example addresses only, never ending a sentence, for example
  [start the free trial](https://storycurrent.example/download) is the
  primary conversion path.

# Replica Specification

Measurement note, stated plainly: this specification was assembled from
the served HTML, CSS, and JavaScript plus a headless rendered-motion
capture at 1920 by 1000 and a mobile pass at 390 by 844. There was no live
human browsing session. States the capture triggered are labelled CDP in
section 8A; untriggered states are labelled CSS-measured or JS-measured.
The capture navigation timed out on the load event while the page itself
rendered fully, so layout values come from the rendered DOM after
settling, and a small number of consent-banner transitions were excluded
from the genuine event count. Where the rendered easing reads as a plain
keyword but the stylesheet declares a cubic-bezier curve, section 8A
records both.

## §1 Palette and type

Palette, with usage:

- Ink black `#000000` — headlines, body text, primary buttons, footer
  text. Near-black `#161637` appears in deep navy accents and shadows.
- Paper white `#ffffff` — page background, cards, header after scrolling.
- Mist grey `#f5f5f7` and lighter `#fafafc` — alternating section
  backgrounds; `#f2f2f4` for the darker grey band; `#f0f0f2` for button
  fills, tab pills, and hairlines; `#e8e8ea` for input borders; `#d1d1d4`
  for disabled and close-button fills.
- Signal blue `#149bfe` with deeper link blue `#0085e4` and sky
  `#16b4f2` — links, success buttons, highlights. Pale blue tints
  `#c3edfd`, `#d6f3ff`, and `#e5f8ff` wash feature cards.
- Warm accents: amber `#fcc01a`, coral `#fb5d2e`, soft coral `#fc7953`,
  and pale lavender `#e6e6f8` with `#f3f3ff` — used in floating
  decorations, card tints, and illustration placeholders.
- Signature gradients: a vertical rainbow sweep from `#ffc549` through
  `#ff8e42`, `#a252ff`, and `#6363f1` to `#67c5fc` behind the hero; a
  violet-to-blue gradient at 80 degrees from `#6565f9` to `#29a5ff` for
  the gradient button; pastel diagonal washes pairing `#ffb68b` with
  `#ffdc7a`, `#aeddff` with `#6fc2ff`, and `#bbe1ff` with `#bb9ffe` for
  feature cards.

Type system: one grotesque sans family in the Inter style, weights 400,
500, 550, 700, and 800. Body copy is 16px on a 28px line height. The hero
headline is 64px, weight 800, line height 71.7px, letter spacing -1.8px,
white on the gradient. Section headlines are 64px or 56px at weight 800
with letter spacing between -1.8px and -0.8px. Card and feature titles are
24px weight 800, letter spacing -0.2px. Eyebrow labels are 14px, weight
700, uppercase, letter spacing 1px, in muted lavender-grey. Buttons are
15px weight 550 with 0.2px letter spacing. Small print is 14px and 12px.
Content column is 1224px wide, centred, giving 348px side margins at a
1920px viewport. Breakpoints are 440px, 768px, 820px, 1024px, 1224px, and
1920px.

## §2 Header and mega menu

A fixed header 96px tall. At rest over the hero gradient it is
transparent with white text; once the page scrolls it gains a white
background and black text, cross-fading in 300ms. Left: the Storycurrent
wordmark. Centre-left: four nav items — Product, Plans, Examples, Blog —
plus Pricing. Product and Plans carry a small chevron that rotates on
hover. Right: Sign in as a plain link and a black pill button reading
"Download for free", 171px wide and 48px tall, white 15px text. Hovering
Product or Plans opens a full-width mega menu panel 393px tall that
slides down from above the viewport while a dimmed backdrop fades in
behind it; menu columns fade in with a 250ms delay. The Product menu has
four columns: the product itself (How it Works, Features, Design
Presentation, each with a one-line description), audiences (Product
Teams, Design Teams, Design Agencies, Tech Startups, Agile Teams,
Educational Institutions), integrations (three generic design-tool entries
plus two project-tracker entries and a See All Integrations link), and
plans (Pro and Enterprise with one-line descriptions and a Compare Plans
link). Menu links highlight with a mist-grey background on hover. Moving
the pointer away closes the panel with the reverse choreography. On
mobile the nav collapses behind a hamburger toggle whose two bars morph
into a close glyph; the opened menu is a full-screen white list.

## §3 Hero

The hero sits on the vertical rainbow gradient, top padding 77px, bottom
padding 72px, text centred and white. Eyebrow space, then the headline
"User flows done right" at 64px weight 800. Beneath it a two-line
subhead at 20px: "Create interactive user flows, polished design
presentations, and step-by-step walkthroughs that engage your audience in
live or asynchronous design critique." Then a black pill button, 213px by
56px, reading "Download — free trial", and under it a quiet line,
"Sync your work from your design tools", with small generic tool glyphs.
Below the fold edge, a wide placeholder video panel 1224px by 726px with
rounded corners and a soft shadow shows the product canvas; a small
"Watch product demo" link with a play glyph sits at its lower left. The
hero section measures about 697px before the video panel section, which
adds about 775px. Floating pastel decorations drift behind the panel with
the slow float animation in section 8A. A trust line follows: "Trusted by
more than 500,000 designers and product managers across the globe", set in
14px muted text, centred.

## §4 Three ways to tell it — tabbed presentation modes

Headline: "One design story. Three ways to tell it." at 64px, centred,
maximum width about 604px. Below, a pill tab bar with three tabs: Canvas
view, Prototype view, and Story presentation. The active tab carries a
mist-grey pill background that scales and fades in behind the label; the
label colour animates more slowly than the pill. Each tab panel shows a
placeholder video 1144px by 608px, a 24px weight-800 title, a paragraph,
and an "Open example" arrow link whose arrow slides right on hover:

- Canvas and user flows — "Bring in your designs from your favourite
  design tool, build flow diagrams that show the whole journey, and share
  a bird's-eye presentation with your team or clients."
- Prototype view — "Switch to a screen-by-screen view to show the fine
  details. Click through the rapid prototype or navigate with arrow keys."
- Story view — "Create interactive, self-guided walkthroughs and let your
  audience follow at their own pace, with feedback that needs no long
  email threads and no extra meetings."

Panels cross-fade with a slight scale when switching; only one panel is
visible at a time and inactive panels are removed from the tab order.
This section measures about 1503px tall.

## §5 Save time — sticky media sequence

On the lightest grey background `#fafafc`, headline "Save time for
creativity" at 56px, then an intro paragraph about spending less time on
tedious presentation upkeep. Three feature blocks follow, each with text
on one side and a placeholder video 664px by 600px on the other. The
media column is sticky: as the reader scrolls through the three text
blocks, the pinned media cross-fades between the three videos, each fade
400ms linear, the incoming panel becoming active while the outgoing one
dims. The blocks:

- Sync from any design tool — designs arrive in seconds, re-sync after
  each iteration, presentations stay current. A "Sync your work from
  design tools" arrow link follows.
- Visually enhance your story — add annotations, colours, styles, and
  branding without touching the underlying design. A short quote card
  sits inside this block: "Great for mapping complex products. Highly
  customisable and extremely easy to use." attributed to a fictional lead
  product designer.
- Work together with your team — invite editors, keep unlimited version
  history, meet documentation needs with little effort. A second quote
  card: "The top choice for telling the story behind a flow visually."
  attributed to a fictional senior designer.

This section measures about 2769px tall. On narrow screens the sticky
behaviour is removed and each video sits above its text block.

## §6 Story call to action

A darker grey band `#f2f2f4`, about 643px tall, centred text. Headline at
56px: "Tell your design story like never before". Subhead: "Create
interactive, step-by-step design walkthroughs and become a master
storyteller." One gradient pill button reading "Discover Storycurrent
Stories", using the violet-to-blue gradient, white text, fully rounded.

## §7 Discover cards

On `#fafafc`, headline "Discover your new superpowers" at 64px. A grid of
six white cards, radius 24px, soft shadow, each with a pastel decoration,
a 24px title, and body text that is partially hidden until hover: on
hover the card shadow deepens over 600ms, the hidden text fades in after
a 200ms delay, and the visible title shifts. The six fictionalised cards:
Present without even being there; Keep your design files tidy; Keep the
whole team in sync; Organise work in unlimited boards; Share only when
you are ready; Get feedback from back in time. Each card body is two
sentences expanding its title, written in the same plain product voice.
Cards are links to example addresses such as
[the boards overview](https://storycurrent.example/boards) and remain
fully readable without hover on touch devices, where the hidden text is
shown by default.

## §8 Testimonials

Headline at 48px: "What designers and product managers like you have to
say". A carousel of quote cards, one large centred card with smaller
neighbours peeking, round previous and next buttons 50px across, and a
pagination row of 32px by 2px bars whose active bar widens and darkens.
Slides cross-fade at 500ms. Four fictional quotes, each with an invented
name and role: a UX architect praising the filled void in their workflow,
a senior designer praising visual storytelling, a product designer eager
to document app flows, and a lead designer praising complex-product
mapping. No star ratings, no company logos, no photographs; initials in
pastel circles stand in for avatars.

## §9 Feature cards and case study

Headline at 64px: "Everything you need for that wow effect", with the word
wow set in the gradient. Six feature cards in two rows of three, each with
an icon glyph, a 24px title, and two sentences: Sync, Design,
Collaborate, Present, Publish, and Get feedback. An "Explore all
features" arrow link follows. Then a case-study band: a wide placeholder
image, an eyebrow reading "Case study", a 32px weight-800 headline about
a fictional agency improving asynchronous client communication, a byline
naming two fictional designers with their roles, and a "Read case study"
arrow link.

## §10 Footer

Four link columns on white: Product (How it works, Features,
Integrations, Stories, Pricing, Enterprise, Start for free), Use Cases
(Product Teams, Design Teams, Design Agencies, Tech Startups, Agile
Teams, Educational Institutions), Resources (Examples, Help Center,
Support, Events), and About (Our Story, Media Kit, Blog, Careers, Email
us). Column headings are 16px weight 700. Below, a newsletter row: "Get
the latest news about new features and product updates." with an email
input and a Subscribe button; submitting shows an inline thank-you message
without a page reload, and the address is never sent anywhere in this
build. Social links as glyph buttons: X, Facebook, YouTube, Instagram,
TikTok, LinkedIn, each to an example address. Legal row: Cookie
Statement, Terms of Service, Privacy Policy, and a copyright line for a
fictional company. A circular back-to-top button appears after scrolling
and smooth-scrolls to the top. The contact address
[team@storycurrent.example](mailto:team@storycurrent.example) is the
footer inbox.

## §11 Buttons and small components

Buttons share a 16px radius, 19px by 24px padding at large size, and a
400ms transform transition; on hover they lift by 2px, on press they
settle back. Variants: primary black, secondary mist grey, gradient
violet-to-blue, and outline. Small buttons use 8px radius. Arrow links
are link-blue `#0085e4`, weight 500, with an arrow glyph that translates
4px right on hover over 350ms. Inputs are white with a 1px `#e8e8ea`
border, 4px radius, and a blue focus ring. Pagination bars, tab pills,
and the close button follow sections 4 and 8. Floating decorations are
pastel shapes with the six-second float loop; they are aria-hidden and
never intercept pointer events.

## §8A Motion Table

Source labels: CDP means the rendered capture recorded the event;
CSS means declared in the stylesheet but not triggered; JS means a literal
in the page script. Trust order is CDP over CSS over JS.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Header gaining white background on scroll | transparent to white, text white to black | 300ms, delay 0ms | ease | CDP |
| 2 | Mega menu panel opening on nav hover | translateY -100vh to 0 | 250ms, delay 0ms; closing 200ms | ease-out | CDP |
| 3 | Mega menu columns entering | opacity 0 to 1 | 150ms, delay 250ms | ease-out | CDP |
| 4 | Mega menu backdrop | opacity 0 to 0.6, visibility toggles | 100ms in, 100ms out after 300ms delay | ease-out | CDP plus CSS |
| 5 | Nav link and menu link hover | colour and background cross-fade | 350ms, delay 0ms | ease rendered; stylesheet declares the same duration without a curve | CDP |
| 6 | Button hover lift | translateY 0 to -2px, border and background shift | 400ms, delay 0ms | ease | CDP |
| 7 | Sticky media cross-fade on scroll | opacity 0 to 1, previous panel 1 to 0 | 400ms, delay 0ms | linear | CDP |
| 8 | Testimonial slide change | opacity cross-fade between slides | 500ms, delay 0ms | ease | CDP |
| 9 | Carousel arrow button hover | background cross-fade | 350ms, delay 0ms | ease | CDP |
| 10 | Tab pill indicator switching | opacity 0 and scale 0.9 to opacity 1 and scale 1 | 600ms active, 300ms resting | cubic-bezier(0.25, 0.1, 0.25, 1) | CSS |
| 11 | Tab panel switching | opacity and visibility cross-fade | 400ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | CSS |
| 12 | Arrow link glyph on hover | translateX 0 to 4px | 350ms, delay 0ms | cubic-bezier(0.3, 0.86, 0.36, 0.95) | CSS |
| 13 | Discover card hover shadow and hidden text | shadow deepens; hidden text opacity 0 to 1 | shadow 600ms; text 600ms after 200ms delay; title 400ms | cubic-bezier(0.25, 0.1, 0.25, 1) | CSS |
| 14 | Pagination bar activation | width and opacity change | 600ms, delay 0ms | cubic-bezier(0.3, 0.86, 0.36, 0.95) | CSS |
| 15 | Floating decorations idle loop | translateY 0 to -10px to 0, infinite | 6000ms per cycle, delay 0ms | ease-in-out | CSS |
| 16 | Header underline sweep | scaleX 0 to 1, origin right | 1000ms, delay 0ms | default ease | CSS |
| 17 | Mobile menu opening | panel slide with staggered items | 500ms panel; items fade with 150ms stagger | circ.inOut for panel, default for items | JS |
| 18 | Smooth scroll to anchor or top | scroll position tween | 750ms default | power3.inOut | JS |
| 19 | Animated counter figures | number count-up with fade-in | 3000ms count, 1000ms fade | circ.out | JS |
| 20 | Banner or toast dismissal | opacity and height collapse | 200ms, delay from data attribute | power2.inOut | JS |

Notes on honesty: the interaction capture recorded 56 genuine animation
events and the scroll capture 7; a handful of consent-banner transitions
were excluded as artefacts and are not specified as page motion. Rows 10
to 16 are CSS-measured because the capture hover and click sweep did not
reach those exact states as rendered events, and rows 17 to 20 are
JS-measured literals from the bundled script, including its tween-library
defaults. The stylesheet contains exactly two keyframe loops, float-up
and float-down, both 10px vertical drifts; everything else is transitions.
Seven muted placeholder videos exist in the layout at the sizes given in
sections 3, 4, and 5; none autoplays with sound and none has controls.

## Responsive

- At 390 by 844 the capture measured: no horizontal scrolling, hero
  headline 40px, document height about 15676px, white background. Header
  collapses to wordmark, download button, and hamburger; mega menu
  becomes the full-screen list of section 2.
- At or below 767px: section headlines step to 40px and 32px, tab bar
  scrolls horizontally with the pill indicator intact, sticky media
  unsticks and stacks above its text, discover and feature grids become
  one column, testimonial neighbours stop peeking, footer columns stack
  two by two then one by one under 440px.
- Between 768px and 1023px: two-column card grids, content column fluid
  with 24px padding, hero video panel full width at 16 by 10 ratio.
- At or above 1224px the content column locks to 1224px; at or above
  1920px type stops growing and margins absorb the extra width.
- Reduced motion: the stylesheet removes transitions from tab pills and
  labels, sticky media, header and backdrop, buttons, and inputs under
  `prefers-reduced-motion: reduce`; reproduce that list exactly, and
  additionally pause the floating decorations and make slide changes
  instant. All content remains reachable without animation.

## What does not exist

No pricing table, no plan comparison grid, no checkout, no login form, no
search, no blog feed, no logo wall of real companies, no star ratings, no
chat widget, no cookie banner in the rebuild, no dark-mode toggle, no
language switcher, no breadcrumb, and no app-store badges. Integrations
are described generically; no third-party product is named or logoed. If
a component is not described here, do not invent it.

## Build

Build one self-contained page with semantic landmarks and a small amount
of vanilla script: header scroll state, mega menu hover intent with a
short close delay, tab switching with arrow-key support, sticky-media
scroll observer, testimonial carousel with buttons and pagination,
newsletter inline confirmation, and back-to-top. Use CSS transitions for
rows 1 to 16 of the motion table and a tiny tween helper for rows 17 to
20; no framework or tween library is required. Placeholder videos are
gradient panels with captions and a play glyph, aspect ratios matching
the measured pixel sizes, lazy-loaded below the fold. Load a grotesque
sans in the Inter style with weights 400 to 800 and `font-display: swap`.
Keep every interactive element reachable by keyboard with a visible focus
ring, and give the tab bar proper tab semantics.

## Verify

- At 1920 by 1000: content column 1224px, header 96px, hero headline
  64px, document height near 12766px, no horizontal scrollbar.
- Scroll 200px: header background cross-fades to white in 300ms.
- Hover Product: panel slides in over 250ms, columns fade at 150ms after
  a 250ms delay, backdrop reaches 60 percent opacity; leaving reverses.
- Switch all three tabs: pill scales from 0.9 to 1 over 600ms, panel
  cross-fades over 400ms, arrow keys move between tabs.
- Scroll the sticky sequence slowly: media panels cross-fade at 400ms
  linear, exactly one fully opaque at a time.
- Hover a discover card: shadow deepens over 600ms, hidden text appears
  after 200ms; on touch the text is visible without hover.
- Advance the testimonial carousel: slides cross-fade at 500ms,
  pagination bars widen over 600ms.
- At 390 by 844: headline 40px, no horizontal scroll, hamburger menu
  opens full-screen, sticky media stacked.
- With reduced motion emulated: tab, sticky, header, button, and input
  transitions are gone, decorations are still, content is complete.
- Search the built page for real company names, currency symbols, and
  non-example addresses; all three searches must return nothing.
