---
title: Clearpath Access
sourceUrl: https://ally.co
siteType: Business & Services
author: agot
tags: accessibility, compliance, audit, certification, services
---

# Clearpath Access

## Role

You are a senior front-end engineer building a marketing homepage for a
fictional full-service digital accessibility company. You write semantic,
accessible HTML first, then a single stylesheet, then a small amount of
vanilla JavaScript for the menu, the cookie banner, and smooth in-page
scrolling. The page you build must itself pass the standard it sells:
visible focus states, a skip link, correct heading order, labelled
controls, and motion that respects reduced-motion preferences.

## Goal

Recreate, as closely as the measurements below allow, a one-page marketing
site for a company that audits websites against WCAG 2.2 AA, remediates
the issues it finds, issues a compliance certificate, and keeps monitoring
afterwards. The page is a long, calm, text-led scroll: a cookie banner, a
sticky header, a large typographic hero, a "why it matters" section with
three statistics, four insight article cards, a four-step approach grid, a
mission statement, a client logo row, four testimonials, an experts
section, an accessibility-statement band, a book-a-call footer, and a
closing call to action. Every brand name, person, client, statistic
source, and article title in your build is fictional; the structure,
spacing rhythm, palette, and motion timings are the measured ones given
here.

## Rules

- Fictional brand throughout: the company is Clearpath Access. No real
  company, client, reviewer, publication, or university name may appear
  anywhere in the build.
- No photographs of people. Every portrait or team image is a labelled
  placeholder block (for example "Portrait placeholder — advisor photo")
  with a flat taupe background and centred caption text.
- Client logos are fictional wordmarks set in type, never copied artwork.
- Amounts, counts, and percentages that come from the reference are
  written as measured; money, if mentioned at all, is spelled out in
  words with no currency symbol and no currency code.
- Links that would leave the page point to a placeholder address on the
  clearpath-access.example domain, always mid-sentence or inside an href,
  never as the final token of a sentence.
- One h1 only. Heading levels never skip. Every interactive element is
  reachable by keyboard and shows a focus ring of at least 2px.
- Motion is restrained: hover and state transitions only, no entrance
  choreography, no parallax, no autoplaying anything. If a movement is
  not listed in the motion table, do not invent it.
- Capture honesty: this specification was assembled from terminal CSS
  dissection, JavaScript source recovered from the site's own published
  source map, and a CDP rendered-animation capture. No live visual
  observation was available for this pass, so anything that could only
  be confirmed by eye is labelled "not observed" rather than guessed.
  CDP outcome, stated plainly: the first capture attempt (load, wait,
  stepped scroll) recorded 0 animation events, because the page has no
  keyframe animations and its transitions only fire on hover or state
  change. A second attempt with a domcontentloaded variant plus scripted
  hovering over links and buttons and clicking the menu and cookie
  controls recorded 94 animation events, every one a CSS transition.
  Only the second attempt's events are used as rendered evidence below.

## Replica Specification

## §1 Palette and type

Measured palette, in order of frequency in the stylesheet:

- Ink near-black `#1e1e1e` — primary text, dark section backgrounds,
  primary buttons. This is the dominant colour by a wide margin.
- Warm taupe `#c2bab4` — card fills, placeholder blocks, soft section
  backgrounds, button variant background.
- Pale grey `#f1f1f1` — page background tint and icon chips.
- Amber `#fcaf17` — the single accent: link hover colour, underline
  highlights behind hero words, small markers. Used sparingly.
- Mid grey `#5e5e5e` — secondary text and captions.
- Dark grey `#4c4c4c` and `#3a3a3a` — borders and tertiary text.
- White `#ffffff` — cards on tinted grounds, text on ink.
- Signal red `#bb021f` — error and legal-risk accents only, rare.
- Hairline tints `#d8d3cf` and `#dad6d2` — dividers on taupe and pale
  grounds.

Type: a neo-grotesque sans in weights 400, 500, and 700 carries almost
everything (a free substitute with the same flavour is Inter or Public
Sans). A serif (free substitute: Vollkorn or Source Serif) appears for
large display statements and pull quotes. Two accessibility-first sans
faces are loaded for specific components; substitute Atkinson Hyperlegible
or Inclusive Sans, both free. A signature script face is loaded for one
handwritten-style mark; substitute a generic cursive stack and keep it to
that single spot.

Measured type scale (rem values converted at a 16px root): body text
17px, small text 15px, captions 14px, lead paragraphs 20px, card titles
24px, section headings 40px rising to 60px at desktop, hero display up
to 90px at the widest breakpoint. The CDP mobile pass at a 390px-wide
viewport measured the h1 at exactly 60px with no horizontal overflow and
a total page height of 11422px, so plan for a long page.

Radii: cards and panels use 24px or 28px corners; pill buttons use a
full pill radius (measured at 99px); small chips use 4px; avatars and
icon discs are 50 percent circles. Content columns cap around 620px for
prose and 660px for lead blocks; the page shell is fluid with generous
side padding.

Breakpoints measured in the stylesheet, mobile-first with range syntax:
480px, 640px, 768px (the main tablet step, the most-used query), 991px,
1199px (the main desktop step), 1320px, 1440px, and 1680px, plus a few
max-width guards at 767px and 375px. Use the same steps.

## §2 Cookie banner and skip link

The first element in the body is a cookie consent banner headed "Cookie
Information", one sentence explaining cookies are used to personalise the
experience and for analytics, a Privacy Policy link, and two buttons:
"I accept" (primary) and "Reject all" (secondary). It is a card, not a
full-width bar, anchored to a bottom corner. Choosing either button
dismisses it and stores the choice so it does not return on the next
visit. Banner link hover transitions colour and underline colour over
300ms with the default ease (CDP rendered, two events each). Directly
after the banner comes a "Skip to main content" link, hidden from sight
until focused, pointing at the main landmark. Activating it smooth
scrolls to the main content over 1000ms with an easeInOutCubic curve and
a 20px offset, then moves focus after the scroll completes plus a short
buffer; under reduced motion the jump is instant. That 1000ms duration
and the cubic curve are JavaScript literals from the recovered source.

## §3 Header and navigation

A sticky header: wordmark on the left (an image with alt text naming the
company and "Home", linking to the root), a primary menu of seven links
— Home, Services, Process, Insights, About, Careers, Contact — and a
pill "Get Started" button on the right. The current page link carries an
active class and aria-current. On narrow viewports the menu collapses
behind an "Open menu" button; opening it toggles an active class on the
header, locks body scroll (fixed positioning with the scroll offset
preserved, plus a touchmove guard for older mobile browsers), hides the
main and footer landmarks from assistive technology with aria-hidden,
moves focus to the first menu link after 100ms, and traps Tab within the
menu links, the call button, the logo, and the close button. Escape
closes it and restores scroll position and landmark visibility. The
header also contains a book-a-call panel with a rotating image: on each
page load the script advances an index stored in local storage and swaps
the image source, so repeat visitors see the next image in the set. Use
labelled placeholders for that image set. Header logo hover transitions
underline colour over 300ms ease-in-out (CDP rendered).

## §4 Hero

The hero is typographic, not photographic. A small eyebrow line invites
the visitor to get in touch with an accessibility expert, followed by the
h1 "Digital Accessibility, Simplified." set across three stacked lines —
"Digital", "Accessibility,", "Simplified" — with a measured amber-tinted
background block painted behind the heading text. That background is
sized by script: the heading width is measured at runtime and a
background element is given that width plus extra padding (32px at base,
45px and 52px at larger steps, from a custom property), recalculated on
resize and on DOM mutation, and revealed by adding a ready class after a
short timeout. Reproduce the effect with a highlight span if you prefer,
but keep the painted-block look and the padding steps. Under the heading,
one lead sentence: compliance made accurate, simple, and stress-free. A
pill "Get Started" button follows; on hover its corner radii animate
over 300ms ease-in-out — the button visibly morphs from pill toward a
squarer corner on one side (CDP rendered eight radius transitions across
the page's buttons, all 300ms ease-in-out). A second statement block in
the hero reads "Because Access Matters." in the same stacked display
style. No hero image, no video: the served HTML contains no video
element and no video file references at all, which was checked in code.

## §5 Why accessibility, with statistics

Section heading "Why Accessibility" with a large "Why?" display word.
Body copy explains that accessibility gives disabled people access while
helping the business reach more customers, reduce lost sales, improve
user experience, and lower legal risk, ending on the line that the
internet is for everyone, not just the majority. A statement follows:
accessibility is not optional, it is essential, and complex compliance
becomes clear guided action backed by legal confidence. Then three
statistic blocks in a row, each a huge number with a unit, a sentence,
and a fictional source line:

- Ninety-six percent — share of the top one million websites with
  detectable WCAG errors; source line names a fictional annual
  accessibility census, dated two years ago.
- Twenty-six percent — one in four adults living with some form of
  disability; source line names a fictional public-health survey.
- Four point six thousand — federal lawsuits filed in one year over
  inaccessible websites; source line names a fictional law-firm report.

Numbers are static text in the served HTML; no count-up animation was
found in the JavaScript, so do not add one. Statistic figures use the
display size (60px and up) in ink, with the unit smaller and raised.

## §6 Insights article cards

Heading "Clearpath Insights" with a lead sentence about expert guidance
on accessibility, compliance, inclusive design, and remediation. Four
article cards in a grid (two columns at tablet, four or two-by-two at
desktop — exact column count at desktop was not observed live; choose
two-by-two at 991px and four across at 1199px and note the choice).
Each card: a category label (Design and Development, Legal and Risk,
Accessibility Basics, Legal and Risk again), a date in the recent past,
a linked title, and a two-line excerpt. Fictional titles in the same
spirit: designing interactive maps everyone can use; whether every
company is required by law to have an accessible website; accessible
versus inclusive versus universal design; and the business case for
digital accessibility investment. Card title links transition colour and
underline colour over 300ms ease-in-out on hover (CDP rendered eight
events of each on these links). A pill "Explore All Insights" button
closes the section, with the same 300ms radius-morph hover as the hero
button.

## §7 Approach and services

Eyebrow "Our approach", display heading "We handle everything for you."
with "everything" emphasised, and copy about start-to-certification
service with lawyer-backed documentation, plus the line that it is not
just about passing a test. A link labelled "Our services" sits beside
the heading block. Below, a four-item process grid; each item has a
number or icon disc, an h3, and one sentence:

- Audit — manual testing plus automated tools to uncover every issue.
- End-to-End Remediation — fixes applied directly or alongside the
  client team.
- Certification — verification against WCAG 2.2 AA and an official
  compliance certificate.
- Ongoing Support — monitoring and updates as the site grows.

The grid equalises paragraph heights by script after load (measure the
tallest text block, apply that height to all four, after a 100ms delay
on window load). Reproduce with CSS grid stretch if simpler; the visual
result is four aligned text blocks. Card hover, where present, is the
standard 300ms ease-in-out all-properties transition that dominates the
stylesheet.

## §8 Mission, clients, testimonials

A mission section with the h2 statement that making accessibility simple
for customers drives meaningful change for everyone, two supporting
paragraphs (one on mission, one clarifying the company is a full-service
firm, not a platform or digital product), and an "About us" link. Next,
"Trusted by Industry Leaders." with a paragraph about partnering with
well-known organisations and a row of seven fictional client wordmarks:
a software company, a regional bank, a grocery delivery service, two
universities, an open-source software firm, and a research library. Set
them as muted grey type wordmarks in a wrapping row; the reference uses
logo images with descriptive alt text, so give each wordmark an
accessible name. Then "What it is like to work with Clearpath Access."
with a review-platform rating line (four point eight, on a fictional
review site) and four testimonial cards. Each card: a quoted paragraph
of praise (thorough report, speedy turnaround, flexibility, clear
communication), a fictional reviewer name, and a role line such as
Director of Interactive Strategy at an advertising agency, Creative
Director and Owner of a small studio, Partner at a digital agency (one
reviewer is anonymous), and Account Director at a brand consultancy. A
"Read all reviews" link notes that it opens in a new tab. Testimonial
cards are static; no carousel behaviour exists in the code.

## §9 Experts and accessibility statement

"Certified Experts. Real Impact." heading, copy about a team of
certified experts including people with lived experience of disability,
and a commitment that every delivered website meets the standard. Beside
or below it, a statement band headed "Accessibility, with care." with a
short paragraph describing the company and a "Read Our Accessibility
Statement" link. Keep this band on the taupe or pale ground with ink
text and the amber accent reserved for the link hover.

## §10 Footer and closing call to action

The footer opens with a book-a-call panel: a rotating placeholder image
(same per-load cycling behaviour as the header panel, with its own
stored index), the heading "Talk with an accessibility expert.", the
line "Schedule a call — no obligation, clear next steps.", and a "Get
Started" pill button. The footer itself carries the wordmark, a one-line
description, a contact email on the clearpath-access.example domain
written mid-sentence like "write to hello@clearpath-access.example and
we will reply within two working days", two link columns headed Company
(Our Services, Our Process, About Us, Careers, Contact Us) and Resources
(Insight Articles, How to Handle an Accessibility Lawsuit, Accessibility
for Credit Unions, Scan Your Website, Report an Accessibility Barrier,
AI Resources, Request a Free Snapshot), and four trust badges in a row,
each a small heading plus one line: WCAG Specialists, Certified Team,
Manual Testing, In-House Experts. The legal row closes the page:
copyright with the current year inserted by script, the fictional legal
entity name, and links to a social profile, Privacy Policy, Terms of
Use, and Accessibility Statement. One measured quirk: the footer element
transitions its bottom padding over 600ms ease-in-out when its state
class changes (CDP rendered one event), which is how the book-a-call
panel makes room; reproduce that single slow padding transition.

## §8A Motion Table

Source labels: CDP rendered means the event was recorded in the second
CDP capture (94 events); CSS measured means the declaration was counted
in terminal dissection of the served stylesheet; JS literal means the
value comes from the recovered JavaScript source. Reconciliation order:
CDP rendered over CSS measured over JS literal. Where CDP and CSS agree
(300ms ease-in-out everywhere), the value is stated once.

| # | Element and trigger | Property, from to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Buttons, hover | corner radii, pill toward squarer on one side | 300ms | 0ms | ease-in-out | CDP rendered (16 radius events) |
| 2 | Insight card title links, hover | colour and underline colour, ink to amber | 300ms | 0ms | ease-in-out | CDP rendered (8 + 8 events) |
| 3 | Header logo link, hover | underline colour | 300ms | 0ms | ease-in-out | CDP rendered (2 events) |
| 4 | Cookie banner links, hover | colour and underline colour | 300ms | 0ms | ease (default) | CDP rendered (2 + 2 events) |
| 5 | Footer, state class change | padding-bottom, expanded to compact | 600ms | 0ms | ease-in-out | CDP rendered (1 event) |
| 6 | Generic interactive elements, hover and focus | all properties | 300ms | 0ms | ease-in-out | CSS measured (40 identical declarations, the dominant pattern) |
| 7 | Secondary links and controls, hover | colour, border colour, background colour | 300ms | 0ms | ease-in-out | CSS measured (grouped declarations) |
| 8 | Small controls, hover | opacity, border colour, background colour, outline colour | 200ms | 0ms | ease-in-out or default ease | CSS measured (16 declarations at 200ms) |
| 9 | Fade elements, state change | opacity | 450ms | 0ms | default ease | CSS measured (2 declarations) |
| 10 | Skip link activation | window scroll position to main landmark | 1000ms | focus after scroll plus buffer | easeInOutCubic | JS literal |
| 11 | Mobile menu open | focus moves to first menu link | instant | 100ms delay | none | JS literal |
| 12 | FAQ accordion, click (component exists in code, not present on this homepage) | panel height slide up or down | 300ms, 0ms under reduced motion | 0ms | library default swing | JS literal |
| 13 | Hero heading background | width set from measured heading width plus 32/45/52px padding | instant, ready class after short timeout | not recorded | none | JS literal |
| 14 | Book-a-call images, page load | image source advances one step per visit via stored index | instant swap | 0ms | none | JS literal |
| 15 | Whole page, reduced motion | transitions removed | 0ms | 0ms | none | CSS measured (13 reduced-motion blocks setting transition none) |

Census behind the table: the stylesheet contains 105 transition
declarations and zero animation declarations and zero keyframes.
Durations counted inside transition declarations: 300ms ninety times,
200ms sixteen times, 450ms four times, 600ms twice, 350ms three times,
500ms once; the 350ms and 500ms declarations belong to components not
present on the homepage and are recorded here for completeness rather
than assigned to an element. Easing is ease-in-out in 96 of the counted
declarations, with one linear. The JavaScript is a jQuery bundle; no
animation library, no scroll-trigger library, and no intersection
observer were found, which matches the absence of entrance motion.
Scroll behaviour is native except for the skip-link and in-page hash
helpers (1000ms here; 450ms and 750ms variants exist for other pages and
are not used on the homepage). Reduced-motion handling is real: thirteen
media blocks remove transitions, and the script checks the preference
before smooth scrolling and accordion animation.

## Responsive

Mobile first. Below 768px: single column everywhere, hamburger menu,
hero heading at the measured 60px, statistic blocks stacked, insight
cards stacked, footer columns stacked, book-a-call panel image above its
copy. The CDP mobile pass at 390 by 844 confirmed no horizontal overflow
and a page height of 11422px. At 768px: two-column card grids, larger
section padding, hero display steps up. At 991px: full horizontal nav
replaces the hamburger (the exact switch width was not observed live;
991px is the stylesheet's third most-used breakpoint and the natural
candidate — verify by eye if you can). At 1199px: desktop type scale,
four-across process grid, widest content measure. At 1320px, 1440px,
and 1680px only padding and display sizes grow; layout does not change.
Touch targets stay at least 44px; the pill buttons keep their radius
morph on hover-capable devices only.

## What does not exist

- No video element, no video file, no embedded player anywhere in the
  served HTML; one iframe exists in the markup (a tag-manager style
  embed) and is not part of the visible design.
- No keyframe animations, no entrance or scroll-reveal choreography, no
  parallax, no marquee, no carousel, no count-up statistics.
- No pricing table, no plan comparison, no checkout, no login.
- No form on the homepage: the call to action links away to a separate
  get-started page. Form components exist in the code for other pages
  and are out of scope.
- No dark-mode toggle, no language switcher, no search box.
- No live chat widget in the initial render; a chat module loads on
  demand in the reference and is omitted here.
- Not observed (no live visual pass was available): exact desktop column
  count of the insight grid, the precise nav collapse width, hover
  states beyond what CDP recorded, and the visual order of the footer
  badges at intermediate widths. Each is flagged in place above.

## Build

Build a single static page: semantic HTML, one stylesheet, one small
script. Use CSS custom properties for the palette and the hero padding
steps. Implement the cookie banner with a stored consent choice, the
mobile menu with scroll lock, focus trap, Escape handling, and landmark
hiding exactly as specified, the skip link with the 1000ms
easeInOutCubic scroll (instant under reduced motion), the measured hero
highlight, the per-load image index cycling for both book-a-call panels,
the process-grid height equalisation (or grid stretch), and the dynamic
copyright year. A free animation alternative is unnecessary — plain CSS
transitions plus requestAnimationFrame for the scroll curve cover
everything; if a library is wanted, jQuery matches the reference but
adds nothing the vanilla version lacks. Fonts: load the grotesque and
serif substitutes with font-display swap, weights 400, 500, 700.

## Verify

- Header check: title is the fictional brand, sourceUrl is the real
  reference address, siteType is from the official list, tags are one
  comma-separated line of five or fewer.
- Search the build for the reference brand root and every real client,
  reviewer, and publication name: zero hits outside the sourceUrl line.
- Keyboard walk: skip link appears on first Tab, menu traps focus when
  open, Escape closes it, every link and button shows a focus ring.
- Hover the primary button, an insight title, the logo, and a cookie
  link: each transition completes in 300ms ease-in-out (cookie links
  with default ease); the footer padding shift takes 600ms.
- Enable reduced motion: transitions vanish, the skip-link jump is
  instant, and nothing moves on scroll.
- At 390px wide there is no horizontal scrollbar and the h1 measures
  60px; at 768px, 991px, and 1199px the grids step as specified.
- Reload twice: the book-a-call placeholder advances its index each
  visit, and the cookie banner stays dismissed after a choice.
- Confirm no video element, no keyframes, and no entrance animation
  exists in the finished files.
