---
title: Union & Field Studio
sourceUrl: https://confederationstudio.com/
siteType: Agency & Studio
author: tole
tags: branding-agency, editorial-serif, work-grid, testimonials, project-form
---

# Union & Field Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional global branding agency. Work only
from this specification. Every brand, person, client, project, quotation and
figure below is invented for the rebuild; do not substitute any real agency,
client or person.

## Goal

Build one long, warm, editorial homepage that sells an integrated branding
and digital studio: a compact header with expanding navigation, a very large
serif hero statement with inline linked words and a full-bleed showreel
placeholder, a short positioning paragraph, a six-project work grid, a client
logo strip, an expertise list, a process statement, a testimonial sequence, a
latest-news list, a big closing call to action, a footer, and a slide-in
"Start a project" enquiry form. The page should feel confident, friendly and
uncluttered, with generous whitespace, pill-shaped buttons and soft rounded
media cards on a warm oatmeal ground.

## Rules

- Fictional content only: use the invented names and copy in this document.
  Never add real company names, real logos, real people's names or real
  contact details.
- Contact details use `.example` addresses only, for example
  `hello@unionandfield.example`. Never use a real domain.
- All photography, video and logos are labelled placeholder boxes describing
  what would sit there (for example "Placeholder: showreel video, studio team
  at work"). Do not hotlink or invent image URLs.
- Do not build a cookie or consent banner of any kind.
- Colours come only from the measured palette in §1. Do not introduce extra
  brand colours; tints are made with opacity of the palette colours.
- Type is described by character only. Do not name or load any proprietary
  typeface; pick freely available equivalents with the same character.
- Motion timings come only from §8A. Where §8A says "not recorded", use a
  plain, unanimated state change rather than inventing a duration.
- Keep the whole page usable with a keyboard: visible focus states, a skip
  link, labelled form fields and buttons that are real buttons.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, no others):

- Warm oatmeal ground: `#efe9e4` — the page background behind everything.
- Near-black ink: `#070708` — primary text, primary buttons, footer text.
- White: `#fff` — cards, the header surface when scrolled, text on ink.
- Light grey: `#f2f2f2` — secondary panel and input backgrounds.
- Mid light grey: `#ececec` — hairlines, dividers, placeholder fills.
- Electric blue: `#2835f6` — sparing accent: link underlines, active states,
  small highlights in project cards.
- Pale chartreuse yellow: `#f1fd7e` — sparing accent: highlight chips,
  hover fills behind key words, the news tag.

Derived tints are the ink or white at reduced opacity (for example ink at
60% for secondary text, ink at 10–20% for hairlines on oatmeal). Buttons:
primary is ink fill with white text, hovering to a slightly softened ink;
secondary is white fill with ink text and a grey border, hovering to light
grey. Corner radii are soft throughout: media cards and panels about
14px, large panels about 15px, small controls about 8px, and buttons and
chips fully pill-shaped.

Typography has two voices:

- Display serif: a light, high-contrast editorial serif with delicate
  hairlines, tight letter-spacing (about −0.02em) and line-height near 1.0–1.1.
  Used for the hero statement, section headings, large quotations and big
  numbers. Light weight only, with its italic used for single emphasised
  words inside headings.
- Neutral grotesque sans: a clean, even-coloured humanist-grotesque sans in
  regular and medium weights, letter-spacing about −0.01em to −0.02em. Used
  for navigation, body copy, buttons, labels, tags and form fields.

Measured size scale (desktop, root unit 10px): hero/display headings step
through roughly 56px, 88px and 120px across breakpoints; section headings
roughly 48px, 66px and 85px; sub-headings roughly 40px, 56px and 72px; large
body text 18–24px at line-height 1.2–1.4; standard body 16–20px at
line-height 1.3–1.4; small labels and tags 12–14px. Headings are sentence
case, never all-caps; small eyebrow labels may be sentence case in the sans
at medium weight.

Layout rhythm: side margins about 20px on small screens and 24px on larger
ones, gutters to match. Vertical section spacing steps through roughly 25px,
50px, 100px and 150px on desktop (smaller on mobile). Content sits in a
full-width fluid column with those margins rather than a narrow centred
container, so media cards run close to the viewport edges.

## §2 Header and expanding navigation

A slim fixed header, about 96px tall on desktop, sits over the oatmeal
ground. Left: the wordmark "Union & Field" in the sans at medium weight,
with a small ampersand. Centre/right: plain text links — Work, Services,
Sectors, About, Archive, Latest, Contact. Far right: a pill primary button
labelled "👋 Start a Project". A "Skip to content" link is the first focusable
element and appears on focus.

Three nav items (Services, Sectors, About) open an expanding panel beneath
the header on hover or focus. Each panel is a white rounded sheet containing
a short list of large sans links with a small leading emoji or arrow on the
final "see all" item:

- Services panel: Branding, Digital, Brand Rollout, Campaigns, UI Design,
  E-commerce, then "✏️ See all Services".
- Sectors panel: Healthtech, Edtech, Fintech, Technology, E-commerce, AI,
  then "🌟 See all sectors".
- About panel: Why Us, Our Process, Team and Culture, then "👋 Get in touch".

Archive, Latest and Contact are plain links with no panel. Only one panel is
open at a time; moving the pointer away or pressing Escape closes it. On
scroll the header gains a white background (see §8A) and condenses slightly;
it never disappears entirely. On mobile the links collapse behind a menu
button that opens a full-height stacked list in which Services, Sectors and
About are expandable rows with a chevron that rotates when open, followed by
Archive, Latest, Contact and the "👋 Start a Project" pill.

## §3 Hero

The hero opens with a huge light-serif statement, left-aligned, wrapping
across most of the viewport width:

"We build *brands* and *digital* experiences, from zero to launch and
beyond."

The words "brands" and "digital" are links (to the branding and digital
service pages respectively), set in the serif italic, and carry a soft
yellow highlight that fills behind the word on hover. Beneath the statement,
a pill secondary button "See all services" with a small arrow.

Below that sits a full-width rounded media card (about 14px radius) holding
the showreel: a labelled placeholder box, "Placeholder: showreel video —
fast-cut brand identities, packaging and websites", with a centred circular
play control. The card keeps a wide cinematic aspect ratio on desktop and a
taller crop on mobile. A row of small client wordmark placeholders may run
along the bottom edge of the hero as a quiet trust strip; keep them grey,
evenly spaced and unlabelled beyond "Placeholder: client logo".

## §4 Positioning statement

A centred, narrow column of large body text (18–24px sans) on the oatmeal
ground:

"Whether you are a fresh-faced startup with a big idea or an established
brand with big ambitions, it is all about grabbing attention quickly,
building trust fast, and showing the world you mean business. That is where
we come in."

Under it, two pill buttons side by side: "Why work with us" (primary) and
"See our work" (secondary). Generous space above and below; nothing else
competes with the paragraph.

## §5 Selected work grid

A section heading row: large serif "Selected work" on the left and a pill
link "View all work" on the right. Below, a grid of six project cards, two
columns on desktop, one column on mobile, with even gutters. Each card is a
link containing:

- A large rounded media placeholder (labelled, for example "Placeholder:
  identity and website mockups for a venture fund") with a soft grey fill.
- A row of small pill tags naming the disciplines, for example
  "Positioning · Tone of Voice · Branding · UI Design · Website".
- The project name in medium sans, then a one-line serif-italic strapline.

The six fictional projects:

1. "Northlight Capital" — "A new dawn for early-stage investing." Tags:
   Positioning, Tone of Voice, Branding, UI Design, Website.
2. "Bedrock Machines" — "Advanced autonomy for the built world." Tags:
   3D Motion, Art Direction, Identity, UI Design, Brand Rollout.
3. "Newfield Coffee" — "Expertly crafted coffee meets social
   responsibility." Tags: Branding, Website, UI Design, Packaging.
4. "Clearpath Health" — "Removing the friction from post-acute care."
   Tags: Branding, Campaign, Illustration, Messaging, Video.
5. "Wise Otter" — "A playful language platform for curious kids." Tags:
   Art Direction, Brand Update, Campaign, UI Design, Website.
6. "Bright Tutors" — "Branding and a website for the next decade of
   success." Tags: Art Direction, Brand Rollout, Campaign, UI Design.

On hover, a card's media placeholder scales very slightly inside its rounded
frame and the project name gains the electric-blue underline; the exact
hover timing is in §8A. After the grid, repeat the centred pill link
"View all work".

## §6 Client logos and expertise

First, a quiet strip headed "Who we have helped" in small sans, followed by
two rows of grey client wordmark placeholders (labelled boxes, evenly
spaced, no real logos). The strip may drift slowly sideways; its loop
timing was not recorded, so either keep it static or move it with a plain
CSS loop clearly treated as decorative — do not claim a measured duration.

Then the expertise block. Left column: a serif heading "Our expertise" and
a paragraph: "We are a fully integrated agency, delivering cohesive,
high-impact design solutions. With one dedicated team working closely with
you, we bring your vision to life — without the headaches." Right column: a
stacked list of five large service rows separated by hairlines, each row a
link with the service name in large sans and a one-line description:

- Branding — "Unique and enduring brand identities that spark real change."
- Digital — "Websites and products that feel effortless to use."
- UI Design — "Interfaces with clarity, character and craft."
- Brand Rollout — "Guidelines and toolkits that keep every touchpoint
  consistent."
- Campaigns — "Launch moments people actually remember."

Hovering a row shifts its text colour toward electric blue and nudges an
arrow in from the right (timing in §8A).

## §7 How we work

A two-column statement block. Left: serif heading "How we work" with the
strapline "Simple, project-specific processes that work." Right: a paragraph
of large body text: "Our straightforward, collaborative approach, paired
with our full-service expertise, allows us to produce brands that are
innovative and relevant. We focus on understanding the pulse of the present,
creating brands that resonate with today's world and have the power to
drive positive change from the outset." Beneath, a pill button
"See our process". Keep the block airy, with the largest section spacing
above and below.

## §8 Testimonials

A heading row: serif "Hear what our clients think" and a small note with a
waving-hand emoji, "👋 our team works globally and remotely". Below, a
sequence of large quotations, one prominent at a time in a wide column,
each in the light serif at sub-heading size, followed by the speaker's name
in medium sans and their role and fictional company in secondary ink.
Provide previous/next pill buttons and a simple progress indicator; the
slide-change timing was not recorded, so change slides instantly or with
the measured 300ms ease-out used elsewhere for panel content, and say so in
code comments rather than presenting it as observed.

Use these invented quotations (four is enough; do not add real people):

1. "The team operates with incredible synergy. Their approach feels like an
   extension of our own team — no fluff, no wasted time, just exceptional
   results." — Maya Ellison, CEO and Co-Founder, Wise Otter.
2. "They are our trusted brand guardians. They have done an incredible job
   developing our brand and website, and the team are a pleasure to partner
   with." — Jonas Feld, Co-Founder and Director, Newfield Coffee.
3. "We had a client stop us during a meeting to comment on how great our
   brand looked. That had never happened before." — Priya Nair, Head of
   Brand, Northlight Capital.
4. "The talent of a big agency with the nimbleness of a smaller one." —
   Tomas Lindqvist, Founder, Bright Tutors.

## §9 Latest news

Heading row: serif "The latest from our design studio" and a pill link
"See what's new". Below, a list of four news rows separated by hairlines.
Each row: a small tag chip ("Launch" in pale yellow, "News" in light grey),
the fictional client name in medium sans, a colon, then a short headline in
regular sans, and an external-link arrow at the right. Rows are links.

1. Launch — "Bedrock Machines: finally out of stealth. Brand and website
   launch."
2. Launch — "Northlight Capital: a new identity for an early-stage
   investment platform."
3. Launch — "Giftloop: new brand and website now live, helping businesses
   send perfect gifts."
4. News — "Bright Tutors: great to see our brand work on television, where
   it was described as ten-out-of-ten branding."

After the list, a centred pill link "View our work".

## §10 Closing call to action and footer

A large rounded white panel spanning the content width. Inside, a huge
serif line, "Let's discuss your project!" and beneath it, in large body
text, "Drop us a message even if you don't have a brief 👋". A primary pill
button "Start a Project" opens the enquiry form (§11). The panel is the
visual full stop of the page: extra internal padding, centred text.

Footer, on the oatmeal ground: left, "© 2026 Union & Field Studio. All
rights reserved." Centre or right: text links "Privacy Policy", "LinkedIn"
and "Instagram" pointing to `https://social.example/unionandfield` style
`.example` addresses, plus the contact email `hello@unionandfield.example`.
Keep the footer to one or two quiet rows in small sans.

## §11 Start-a-project form

Clicking any "Start a Project" button opens an enquiry panel that slides in
over the page (timing in §8A), with a dimmed backdrop and a close button.
Heading in serif: "Start a project". Sub-line: "Drop us a message, and
let's supercharge your brand 🚀". Fields, each with a visible label and a
light-grey rounded input:

- First Name (required)
- Last Name (required)
- Email (required)
- Company Name (required)
- How can we help? (required, textarea)
- Where did you hear about us? (optional)
- Do you have a budget in mind? (optional)
- Desired deadline (optional)

A primary pill "Submit" button closes the form. Submitting shows an inline
thank-you message in the panel ("Thanks — we will be in touch within two
working days.") and sends nothing anywhere. Escape and the close button
dismiss the panel and return focus to the button that opened it. The form
must never be pre-filled with anyone's real details.

## §8A Motion Table

Timings below are reconciled from rendered animation evidence first, then
measured stylesheet values. Anything not observed is marked "not recorded"
and must be built as an instant state change.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover / focus | Pill buttons | Background and border colour change | 150ms | linear |
| Hover / press | Pill buttons | Slight transform (scale/translate settle) | 500ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll | Header | Background colour fades to white | 300ms | ease-in-out |
| Scroll | Header | Transform condense/settle | 500ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view | Section blocks and cards | Transform rise/settle reveal | 433ms after a 300ms delay | ease-out |
| Hover | Cards and rows | Small transform shift | 150ms | ease |
| Load / scroll into view | Media placeholders and images | Opacity fade-in | 350ms | ease |
| Scroll into view | Client logo strip items | Web-animation fade/settle | 300ms | ease-out |
| Open / close | Start-a-project panel | Transform slide-in | 750ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Open / close | Start-a-project panel | Opacity fade | 250ms | linear |
| Hover | Expertise and gallery links | Text colour change | 750ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Hover | Nav panel links, chevrons | Chevron rotation, submenu rows | 250ms (stylesheet grid-rows/radius transition) | linear |
| Hover | Hero linked words | Yellow highlight fill | not recorded | not recorded |
| Click | Testimonial previous/next | Quotation change | not recorded | not recorded |
| Ambient | Logo strip sideways drift | Continuous loop | not recorded | not recorded |
| Load | Page intro / hero entrance | Any staged reveal | not recorded | not recorded |

Supporting measured stylesheet values, for consistency where the table is
silent: the house easing curve is cubic-bezier(0.165, 0.84, 0.44, 1); common
transition durations are 125ms, 150ms, 200ms, 250ms, 300ms, 350ms, 500ms and
750ms; a loading shimmer on media placeholders runs 1500ms linear infinite
(placeholder only — remove it once real media would have loaded, and never
let it block content); small icon popovers fade in over 200ms and slide up
over 300ms. Respect `prefers-reduced-motion` by disabling reveals, the logo
drift and the shimmer.

## Responsive

Measured breakpoints cluster at 768px and 1034px, with wider steps at
1200px and 1400px. Behaviour:

- Below 768px (mobile, verified at 390×844): single column everywhere; the
  work grid stacks; hero type at its smallest step (about 56px); header
  collapses to wordmark, menu button and the project pill; the stacked menu
  uses expandable rows; form panel fills the screen; side margins about
  20px; body text 16–18px.
- 768px to 1033px (tablet): this range is breakpoint-inferred from the
  stylesheet rather than separately rendered — keep two-column work grid
  where it fits, hero type at its middle step (about 88px), header links
  visible if they fit without crowding, otherwise keep the menu button.
- 1034px and above (desktop, verified at 1440×900): full header with
  expanding panels, two-column work grid, hero type up to about 120px,
  section headings up to about 85px, margins about 24px, root unit 10px
  (9px below the desktop step, so rem-based sizes shrink slightly).
- 1200px and 1400px steps only increase spacing and the largest heading
  sizes; layout structure does not change.

Both desktop and mobile rendered captures completed, so the mobile layout
above is observed, not assumed; only the tablet range is inferred.

## What does not exist

- No cookie or consent banner, and no consent settings UI.
- No pricing table, checkout, cart or account/login area.
- No search box, filter bar or sort control on the homepage.
- No blog article body on this page — only the four latest-news rows.
- No team member grid or individual profiles on this page.
- No statistics counters, awards shelf or map.
- No chat widget, pop-up newsletter box or exit-intent modal; the only
  overlay is the start-a-project form.
- No dark-mode toggle; the oatmeal ground is the only theme.
- No real client logos, photographs or video files — labelled placeholders
  only.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, small
vanilla script) with sections in this order: skip link, header with
expanding nav, hero, positioning statement, selected work, client logos,
expertise, how we work, testimonials, latest news, closing call to action,
footer, and the start-a-project overlay. Use the §1 palette and type
character, pill buttons, 14px-radius media cards and the spacing rhythm
described. Implement the nav panels, mobile stacked menu, testimonial
stepper and form overlay with real buttons, Escape-to-close and focus
return. Apply §8A timings exactly where given; leave "not recorded" items
instant. All media are labelled placeholder boxes with descriptive text and
the correct aspect ratios. Links that would leave the page point to
`.example` addresses or in-page anchors.

## Verify

- Header: three expanding panels open one at a time, close on Escape and on
  pointer-leave; mobile menu rows expand with rotating chevrons.
- Hero statement wraps without overflow at 390px and 1440px widths; linked
  words show the yellow highlight on hover and focus.
- Work grid shows six fictional projects with tags and straplines; no real
  company or person is named anywhere on the page.
- Buttons change colour over 150ms linear and settle with the 500ms house
  curve; header background fades over 300ms on scroll.
- Section blocks reveal with the 433ms ease-out transform after a 300ms
  delay; media placeholders fade in over 350ms.
- The form panel slides in over 750ms, traps focus while open, validates
  required fields, shows the thank-you message on submit and sends nothing.
- Testimonials step through the four invented quotations with working
  previous/next controls.
- No cookie banner appears at any viewport; no external images, fonts or
  scripts are loaded; every contact address ends in `.example`.
- With `prefers-reduced-motion`, reveals, drift and shimmer are disabled
  and all content is immediately visible.
- Keyboard-only pass: skip link, nav, panels, cards, stepper and form are
  all reachable with a visible focus ring.
