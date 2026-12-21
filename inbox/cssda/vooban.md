---
title: Quorvia
sourceUrl: https://vooban.com
siteType: Agency & Studio
author: agot
tags: ai consultancy, split-text reveal, case carousels, blue call to action, editorial grid
---

# Quorvia

## Role

You are a senior front-end engineer rebuilding the homepage of a fictional
artificial-intelligence and digital-transformation consultancy, Quorvia, as
one self-contained page. You work from measured values, not impressions.
The evidence for this page has a specific shape, and your build notes must
keep it honest: the served markup was captured in full and a
rendered-animation capture succeeded with one hundred twenty-six animation
events, but the external stylesheet and script bundles returned a forbidden
response, so no stylesheet rules could be read directly. Palette and type
values that only the stylesheet would state are therefore written as not
recorded, with the measured inline values given exactly. Motion values
come from the rendered capture and from inline custom properties in the
markup. Where a behaviour could not be observed, this specification says
not recorded and you must not invent a value for it.

## Goal

Build a bright, editorial consultancy homepage that argues one point:
everyone talks about artificial intelligence, this firm deploys it. A
compact header with dropdown menus sits above a hero with a background
video, an oversized split-text headline, and a circular play button that
opens a modal video player. Four expertise tiles follow, then an approach
statement, a case-study carousel, a downloadable-guides carousel, a client
wordmark grid, a highlighted manifesto paragraph, a sustainability showcase
with measured impact figures, a careers band with company statistics, a
podcast and news carousel, and a full-viewport deep-blue closing call to
action above a rich footer with offices, a newsletter form, and social
links. The design language is light grounds, deep ink text, one royal-blue
accent, mono-spaced labels, masked text rails that scroll sideways inside
buttons and badges, and a single signature reveal: lines of text rise
behind a clip mask over eight hundred milliseconds with a thirty
millisecond stagger.

## Rules

- One homepage only. Links point to fictional routes on
  https://quorvia.example/expertises and sibling paths named in each
  section, always written mid-sentence like that, never as a bare final
  token. The contact address is hello@quorvia.example inside a sentence,
  never at the end of one.
- All copy is the fictional English copy given here, verbatim. Do not add
  real client names, city names, prices, phone numbers, or people. Impact
  figures are fictional and written in words.
- No photographs of people. Imagery is abstract placeholder artwork,
  diagrams, and labelled panels. Client logos are fictional wordmarks set
  in type.
- Three video elements exist and no more: the hero background video, a
  second muted inline video lower on the page, and the modal player with
  controls. The first two are muted, looping, and decorative.
- Use the exact hex colours and millisecond timings stated here. The
  signature reveal easing is cubic-bezier(0.53, 0, 0, 1) at eight hundred
  milliseconds; the header easing is cubic-bezier(0.645, 0, 0, 1) at six
  hundred milliseconds.
- Carousels use previous and next buttons with accessible labels; autoplay
  timing for carousels is not recorded, so do not autoplay them.
- The newsletter form and chat button are front-end demonstrations. The
  form confirms inline and sends nothing; the chat button opens a small
  panel with a fictional greeting and a disabled input.
- Respect prefers-reduced-motion as described in the Responsive section.
  No reduced-motion rules could be read from the reference stylesheet, so
  that fallback is an accessibility requirement of this build.

# Replica Specification

## §1 Palette and type

Measured inline palette. The external stylesheet was not readable, so
theme colours beyond these values are not recorded; build only from what
follows and do not introduce extra hues.

- Ink: #151f26, the deep blue-black used for text and dark grounds,
  measured inline.
- Secondary ink: #232020, measured once inline, suitable for footer text.
- Paper: #ffffff, the light section ground.
- Royal blue accent: #003399, written in the markup in its short form
  inside inline vector fills, the accent behind labels, the blue closing
  section, and primary buttons. The markup names this role the accent
  colour and the royal text colour; the exact stylesheet variable values
  are not recorded.
- Muted grey ground: a light grey utility ground appears once for a quiet
  panel; its exact hex is not recorded, so use a neutral light grey and
  label it a build choice.
- Themes: sections alternate a light theme, a colour theme, and one blue
  theme for the closing call to action. Text on the blue theme is white.
  Exact theme background hexes beyond the accent above are not recorded.

Type. Font families are not recorded, because they live in the unreadable
stylesheet. The markup's type classes describe the system: a display style
for headings in several steps, a body style, a medium style, a small style,
a label style, a button style, and a mono-spaced style used heavily for
eyebrows, tags, and metadata. Reproduce that hierarchy with a neutral
grotesque for display and body and a mono face for labels; do not claim a
specific reference typeface. One size is measured: at a three hundred
ninety pixel wide viewport the main heading renders at thirty-two point
thirteen pixels, the page has no horizontal overflow, and the full mobile
document height is fourteen thousand six hundred forty-six pixels, so the
page is long and section-rich on mobile too. Desktop heading sizes are not
recorded; scale the hero heading fluidly from the measured mobile size.
Labels are uppercase mono with wide tracking. Buttons pair a text label
with a circular icon container holding an arrow glyph.

## §2 Header and menus

A header bar with the Quorvia wordmark on the left and navigation on the
right. Primary items: Expertises with a dropdown, Approach, Product, Case
studies, Guides, About, and Careers with a dropdown, plus a language
switch labelled "en" that toggles to the alternate language label without
translating the page. The Expertises dropdown lists four services:
Artificial intelligence, Web and mobile development, Data management and
business intelligence, and Cybersecurity, each linking to its fictional
route under https://quorvia.example/expertises/artificial-intelligence and
the same pattern. The Careers dropdown lists Open roles, Our culture, and
Apply. A separate menu button opens a full menu overlay repeating the
primary navigation, with a secondary list adding Articles, Webinars, Events
and training, and Speakers, and a close button. The secondary menu carries
an inline menu-items delay of two hundred milliseconds, so its items
cascade in after the overlay opens. The header inner container transitions
transform over six hundred milliseconds with cubic-bezier(0.645, 0, 0, 1),
measured in the rendered capture, which is the header show-and-hide or
menu-open movement; reproduce it as the header sliding on scroll direction
change and when the menu opens. A skip link to the main content is the
first focusable element. Dropdown open timing is not recorded.

## §3 Hero

The hero carries a background video filling its frame with cover fit:
autoplay, muted, loop, playsinline, metadata preload, picture-in-picture
and remote playback disabled, with a poster frame. Over it, a row of small
labels reads "Method", "Quorvia", and a play control; an "About" label
sits nearby. The headline is split text, revealed line by line: "Everyone
talks about AI. At Quorvia, deploying it is our trade." with the word
"deploying" emphasised on its own line. Each split line rises behind a
clip mask: transform and clip-path both transition over eight hundred
milliseconds with cubic-bezier(0.53, 0, 0, 1), delays stepping by thirty
milliseconds per line from zero upward, the pattern measured across the
capture with delays reaching three hundred ninety milliseconds on long
headings. Inline custom properties support the system: a master delay of
fifty milliseconds on nine elements and an extra delay of one hundred
milliseconds on six. A large circular play button, its label repeated
around or across it as a scrolling text rail, opens the modal video
player described in §10. Hero height and exact overlay layout are not
recorded; make the hero at least one viewport tall with the headline in
the lower half.

## §4 Expertises

An eyebrow label "Expertises", then the heading "Everything to complete
your digital transformation under one roof." and a paragraph, verbatim:
"Since two thousand fourteen, we have helped organisations reinvent
themselves by designing tailored solutions that combine data, artificial
intelligence, and software development." Four expertise tiles follow, each
with a ratio box, an icon, a background layer, a "Services" mono label,
the service name as a heading, and a learn-more link with an arrow button:
Artificial intelligence; Web and mobile development; Data management and
business intelligence; Cybersecurity. Tiles use a hover-scale treatment on
their imagery and a hover-underline treatment on their links; both timings
are not recorded, so keep them subtle and label them build choices. An
approach block follows inside the same section flow: eyebrow "Method",
heading "The Quorvia approach, a proven method", a paragraph explaining
that finding the right transformation project is not always simple and that
the approach identifies the best opportunities so each initiative delivers
real impact, and a button linking to https://quorvia.example/approach
written mid-sentence in the surrounding copy pattern.

## §5 Case-study carousel

Eyebrow "Case studies", heading "Results that speak for themselves",
previous and next buttons, and a link to all projects. Five case tiles in a
carousel, each with an aspect-video image, an optional impact badge, a
title, and mono metadata rows for client, service, and industry. The five
fictional cases: "How a fictional aerospace supplier saves more than a
million each year with AI", client Tavren Aerospace, services artificial
intelligence, web and mobile, and data; "How to be a quarter more
efficient in quality control with AI", client Brivane Foods, service
artificial intelligence, industry agri-food; "How a steel group gained
efficiency by automating weld quality control", client Selvora Steel,
industry manufacturing; "A tailored operations platform that changes
everything", client Corvanta Logistics, service web and mobile; and "Using
AI to reduce carbon emissions", client an unnamed maritime transport
company, industry logistics. Amounts stay in words exactly as written. Two
of the five carry the impact badge with a scrolling masked text rail
reading "AI for good". Carousel slide timing is not recorded.

## §6 Guides carousel and client grid

Eyebrow "Guides", heading "Concrete advice to move to action", previous and
next buttons, and five guide tiles: "AI maturity assessment: identify your
highest-return opportunities" with the note "Free analysis framework";
"Is your organisation ready to deploy AI agents" with the note "Answer five
questions to see if you are ready"; "AI vendor evaluation guide" with the
note "Downloadable grid"; "AI agents in cybersecurity" with the note "The
guide for security and technology chiefs"; and "AI for finance chiefs"
with the note "A concrete project example covering costs, return, and
earnings". Then the client section: eyebrow "Our clients", heading "They
turned technology into a productivity lever." and a grid of eight fictional
wordmarks set in type: Tavren, Brivane, Selvora, Corvanta, Nuvora, Elvanto,
Rovena, and Talmora, each in a quiet distinct treatment, no links.

## §7 Manifesto and impact showcase

A highlighted paragraph section, single column, with the statement
"Buzzwords will not fix your business issues. AI will." followed by a
paragraph explaining that technology choices rest on two criteria, solving
a real problem and optimising performance. The paragraph uses the split or
highlighted reveal on scroll with a twenty-percent offset trigger recorded
in the markup. Then an engagement block: eyebrow "Commitment, AI for
good", a paragraph about building a sustainable future where artificial
intelligence drives progress for business, society, and the environment,
and a note that high-impact projects carry the "AI for good" label across
the site. Two impact showcases follow, each with an image, a title, three
metric lines in words, and a case link. First: "Tonnes of plastic recycled
through predictive maintenance." with metrics "Half as many unplanned
stops", "Two-fifths more productivity", and "One extra tonne of plastic
recycled every hour". Second: "Optimising concrete while minimising
environmental impact." with metrics "Five hundred sixty-five tonnes of
cement saved in three months", "Savings equal to four hundred eighty
tonnes of carbon dioxide", and "The equivalent of four hundred return
flights between two distant cities". A second muted inline video with
cover fit and lazy autoplay sits in this part of the page as ambient
footage of abstract industrial motion.

## §8 Careers, podcast, and news

Eyebrow "Careers", heading "Join a team shaping the future", and a button
to all open roles. Three statistics with expanding image strips: "Four
offices", "More than three hundred projects", and "One hundred eighty
employees", each with a "See more" control that reveals a strip of
placeholder images; eleven statistic images exist across the three items
in the reference markup. The reveal timing is not recorded. A podcast
block follows: "Signal and Scale, a podcast powered by Quorvia" with a
listen-on-your-platform link. Then news: eyebrow "News", heading
"Articles, announcements, and more", previous and next buttons, an
all-articles link, and five article tiles with category labels: "AI agents:
why your productivity is not moving and the three gain levels possible",
labelled Webinar; "With our knowledge platform, your experts' know-how no
longer has to leave with them", labelled Artificial intelligence; "The
knowledge of your best employees, your AI still ignores it", labelled
Artificial intelligence; "Retirements: how AI can prevent expertise loss",
labelled Artificial intelligence; and "Agentic AI will redefine work by
automating decisions, not just tasks", labelled Artificial intelligence.
Article dates are not reproduced; omit them rather than inventing a
publication calendar.

## §9 Blue closing call to action and footer

A blue-theme section, one small-viewport height tall with a minimum height
of eight hundred pixels, laid out as a three-row grid with the message
centred: "Ready to take the leap? Let us discuss your next digital
transformation project." and a contact button linking to
https://quorvia.example/contact in the mid-sentence pattern. The footer is
a light theme with primary and secondary navigation columns repeating the
services, approach, case studies, guides, and news links; a contact line
inviting mail to hello@quorvia.example inside the sentence; four social
links labelled for four fictional networks; three office blocks named
North Office, Central Office, and West Office with fictional street
addresses you invent in a neutral format, no real city names; a newsletter
block headed "Subscribe to our newsletter" with a paragraph describing a
fictional AI briefing, an email input, a honeypot field labelled "Do not
fill", and a subscribe button confirming inline; legal links for privacy
policy and cookie preferences; a language switch; and a copyright line
naming Quorvia and the current year. A floating chat button with an
animated icon sits above the footer; its icon animation runs five thousand
milliseconds linear, measured in the capture, looping as a gentle pulse or
rotation, exact keyframe shape not recorded.

## §10 Modal video player and text rails

The modal contains a video player with controls, autoplay on open,
playsinline, and metadata preload, plus a close button. Opening it from
the hero play button starts playback; closing pauses and resets. Modal
open timing is not recorded. Two text-rail systems run across the page. A
button rail, a horizontally scrolling label list inside pill buttons,
animates over six thousand milliseconds linear. A masked rail, used in
impact badges and labels, animates over fifteen thousand milliseconds
linear in some instances and twenty-five thousand milliseconds linear in
others; assign the shorter duration to small badges and the longer to wide
label bands, and note that assignment as a build choice. Both rails loop
seamlessly by duplicating their label list. Button icon containers
transition colour over four hundred milliseconds with a two hundred
millisecond delay and the default ease, measured in the capture, which is
the hover colour change of the circular arrow buttons.

## §8A Motion Table

Source labels: CDP means measured in the rendered-animation capture of one
hundred twenty-six events; Inline means an inline custom property or
attribute in the served markup. No row is stylesheet-measured, because the
external stylesheet returned a forbidden response.

| Trigger | Element / property | From to | Duration ms | Delay / stagger ms | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Load and scroll into view | Split-text line transform | offset below mask to rest | 800 | 0 to 390, step 30 | cubic-bezier(0.53, 0, 0, 1) | CDP |
| Load and scroll into view | Split-text line clip-path | clipped to open | 800 | 0 to 390, step 30 | cubic-bezier(0.53, 0, 0, 1) | CDP |
| Scroll or menu | Header inner transform | shown to shifted | 600 | 0 | cubic-bezier(0.645, 0, 0, 1) | CDP |
| Scroll | Decorative stroke dash offset | undrawn to drawn | 600 | 0 | cubic-bezier(0.645, 0, 0, 1) | CDP |
| Hover | Button icon container colour | rest to hover | 400 | 200 | ease | CDP |
| Ambient loop | Button text rail list | scroll loop | 6000 | 0 | linear | CDP |
| Ambient loop | Masked label rail, short | scroll loop | 15000 | 0 | linear | CDP |
| Ambient loop | Masked label rail, long | scroll loop | 25000 | 0 | linear | CDP |
| Ambient loop | Chat button icon | pulse loop | 5000 | 0 | linear | CDP |
| Reveal system | Master delay custom property | per element | not recorded | 50 | not recorded | Inline |
| Reveal system | Extra delay custom property | per element | not recorded | 100 | not recorded | Inline |
| Menu open | Secondary menu items cascade | hidden to shown | not recorded | 200 base | not recorded | Inline |
| Scroll | Highlighted paragraph trigger | offset twenty percent | not recorded | 0 | not recorded | Inline |
| Hover | Tile image scale | rest to scaled | not recorded | 0 | not recorded | Inline class only |
| Hover | Link underline | rest to underlined | not recorded | 0 | not recorded | Inline class only |
| Carousel | Slide change, three carousels | slide to slide | not recorded | 0 | not recorded | Inline structure only |
| Click | Modal video open and close | hidden to shown | not recorded | 0 | not recorded | Inline structure only |

Scroll behaviour uses scroll-trigger attributes with twenty-percent
offsets on highlighted paragraphs and progress-linked elements; a smooth
scroll library is hinted by prevent attributes on overlays, but its
parameters are not recorded. Implement reveals with IntersectionObserver
at a twenty-percent threshold equivalent, carousels with Swiper or an
equivalent free library, and keep every not-recorded row visibly labelled
as such in code comments. The capture load time was about twenty-one
seconds on a throttled headless run; that is an evidence note, not a
performance target.

## Responsive

Measured mobile facts: at three hundred ninety pixels wide there is no
horizontal overflow, the main heading is thirty-two point thirteen pixels,
and the document is fourteen thousand six hundred forty-six pixels tall.
Container queries appear throughout the markup, including a seven hundred
pixel container threshold for tile gaps, so components respond to their
container width, not only the viewport; reproduce the expertise and case
tiles with container queries where practical. Below tablet widths the
header collapses to the menu button, expertise tiles stack, carousels show
one tile at a time, the client grid wraps to two columns, statistics stack,
and the blue closing section keeps its eight hundred pixel minimum height.
Desktop breakpoints are not recorded. Under prefers-reduced-motion: stop
both ambient videos on poster frames, freeze the text rails and chat icon,
replace the eight-hundred-millisecond masked reveals with instant
appearance, and keep the header transform instant. This fallback is
required even though no reduced-motion rules could be read.

## What does not exist

No pricing, no shop, no booking flow, no search, no dark theme toggle, no
testimonials carousel, no team member grid, no pricing calculator, no
fourth video, no audio outside the modal player, and no people photography
anywhere. Do not add a preloader. Do not invent stylesheet values for
theme colours, fonts, or hover timings and present them as measured; the
not-recorded labels are part of the design's honesty.

## Build

Build one page with semantic landmarks: skip link, header with dropdowns
and menu overlay, main with hero, expertises, approach, case carousel,
guides carousel, clients, manifesto, impact, careers, podcast, news, and
blue closing sections, then the footer, modal player, and chat button.
Implement split-text reveals by wrapping lines in masked spans animated
with the eight-hundred-millisecond curve and thirty-millisecond stagger,
rails as duplicated label lists translating linearly, carousels with
Swiper or equivalent, and the modal with native video controls. All links
use the fictional routes named above. Forms validate locally and confirm
inline. No analytics, no external requests beyond fonts and libraries, no
real brand assets, no real client or city names.

## Verify

Check that three video elements exist with the stated attributes and no
more; that the hero headline reveals with eight-hundred-millisecond
transform and clip-path transitions, cubic-bezier(0.53, 0, 0, 1), delays
stepping thirty milliseconds; that the header inner transform runs six
hundred milliseconds with cubic-bezier(0.645, 0, 0, 1); that button icon
colour changes over four hundred milliseconds after a two-hundred
millisecond delay; that button rails loop at six thousand milliseconds and
masked rails at fifteen and twenty-five thousand milliseconds, all linear;
that the chat icon loops at five thousand milliseconds linear; that four
expertise tiles, five case tiles, five guide tiles, eight client
wordmarks, three statistics, and five article tiles are present with the
fictional copy verbatim and amounts in words; that the blue closing
section is one small-viewport height with an eight-hundred-pixel minimum;
that at three hundred ninety pixels wide there is no horizontal overflow
and the heading is near thirty-two pixels; that reduced-motion freezes
video, rails, and reveals; and that every not-recorded value stays
labelled not recorded rather than invented.
