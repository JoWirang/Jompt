---
title: Twinlead Studio
sourceUrl: https://uxmachina.co
siteType: Agency & Studio
author: tole
tags: agency, portfolio, minimal, typography, founders
---

# Twinlead Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page agency site from this specification alone. You have no access to
any original assets, photographs, logos, or copy. Every name, person, project,
client category, and sentence in your build is fictional and comes from this
document. Where this document says "placeholder box", render a clearly
labelled neutral rectangle with the stated aspect ratio and caption; never
hot-link, guess, or generate a substitute photograph of a real person or
product. Build one self-contained page that a visitor can scroll from a quiet
intro hero to a contact footer, and make the motion feel measured and
deliberate rather than decorative.

## Goal

Create the homepage of Twinlead Studio, a two-founder practice offering design
and technical leadership from first idea to launch. The page must convince a
prospective client, in one long scroll, of four things: the studio leads both
design and engineering; the two founders personally carry deep award-level
experience; selected work exists across product, interactive, and spatial
formats; and seven capabilities cover the path from concept to ongoing
leadership. The conversion goal is a single repeated action, "Discuss your
project", plus direct email and phone contact in the header area and footer.
The tone is calm, editorial, and confident: very large type, generous white
space, thin rules, small uppercase labels, numbered sections, and almost no
colour. Nothing on the page should look like a template landing page with
cards, gradients, badges, or stock iconography.

## Rules

- Fictional content only. Use the studio name, founder names, project names,
  counts, and copy given here. Do not invent real-sounding client logos,
  awards bodies, or employers beyond the generic category labels specified.
- Contact details use reserved example addresses only:
  hello@twinlead.example and the phone number +00 000 000 000 shown as plain
  text. Social links point to https://social.example/twinlead and
  https://network.example/twinlead.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or
  tracking notice of any kind.
- No proprietary font names anywhere in code or comments. Describe and select
  type by character only, as specified in §1.
- Colours: use only the seven measured hex values listed in §1. Derive tints
  by opacity of those colours, never by introducing new hex values.
- Motion timings come only from the §8A Motion Table. If a behaviour is not
  listed there, keep it instant or mark it not recorded in a comment; do not
  invent durations.
- Media are labelled placeholder boxes with visible captions such as
  "Portrait placeholder — Founder A, 3:4". Keep alt text equally explicit.
- The page must remain fully readable with JavaScript disabled and with
  reduced-motion preferences enabled: no content may depend on an animation
  finishing to become visible.
- Semantic landmarks: one header, one main, one footer, a single h1, and
  heading order that never skips a level. Interactive elements are real links
  or buttons with visible focus states.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, in order of visual weight:

- Warm near-black ink `#2E2626` — primary text, rules, and the dark footer
  field. This is the dominant colour of the page.
- White `#FFFFFF` — page background and text reversed out of dark fields.
- Soft black `#111111` — secondary dark panels and image placeholder fills.
- Pale blue-grey `#F0F4F7` — quiet section washes behind founder and
  capability blocks.
- Signal red `#F50004` — a single accent used sparingly: the multiplication
  sign in the wordmark lockup, one index numeral per section at most, and
  the hover underline of the primary call to action. Never use it for body
  text or large fills.
- Warm paper `#FBF3EB` — the intro hero background tint, barely warmer than
  white, so the first viewport feels printed rather than screened.
- Pure black `#000000` — hairline rules and the deepest placeholder tone
  only.

Everything else is opacity: muted text is ink at roughly sixty percent,
hairlines are ink at fifteen percent, and placeholder hatching is white at
eight percent over soft black.

Type is a two-voice system. The primary voice is a neutral grotesque sans
with tight apertures, even stroke weight, and slightly condensed capitals;
use it for headlines, navigation, labels, and body copy. Headlines are set
very large with tight line-height near 0.95 and slight negative tracking,
sentence case, never all-caps. Small labels are the same sans at 11–12 px,
uppercase, medium weight, with wide letter-spacing. The secondary voice is a
high-contrast editorial serif used only for single italicised words inside
headlines and for founder role words such as "tech" and "art"; it should
feel like a margin note, not a display face. Body copy is 16–18 px sans with
line-height around 1.5 and a measure of roughly 55 characters. Numerals in
counts and indexes are tabular so columns of figures align.

Layout grid: a four-column grid on small screens widening to eight columns
from the medium breakpoint, with wide gutters and page padding that grows
from about 40 px on mobile to about 160 px on large desktop. Sections are
separated by full-width hairline rules and large vertical padding, roughly
80–120 px. The overall page is long — plan for a scroll depth many times the
viewport height — because founder biographies, brand-category lists, project
lists, award lists, works, and capabilities each occupy their own band.

## §2 Header and navigation

A fixed header spans the top of the viewport, transparent over the hero and
remaining legible over every section. Left: the wordmark, set as two stacked
or side-by-side words, "Twin" and "lead", with a small red multiplication
sign between the initials in the compact lockup "T × L". Centre or right:
three numbered navigation items, "/01 Home", "/02 About", "/03 Contact",
each numeral small and muted, each label in the primary sans. On mobile the
three items collapse behind a single button labelled "/01 Menu" at the top
right; activating it opens a full-screen overlay in warm paper with the
three numbered links set very large, contact email and phone beneath, and
the same button relabelled "/01 Close". The overlay is a plain opacity and
translate transition per §8A; focus moves to the first link on open and
returns to the button on close, and Escape closes it. A skip-to-content link
is the first focusable element. The header itself fades and settles in on
load using the 300 ms timing in §8A; it does not hide on scroll down or
reappear on scroll up — no such behaviour was recorded.

## §3 Intro hero

The first viewport is an intro composition on the warm paper tint. The
wordmark appears large at the top, followed by the single h1, set across
several lines at display size: "Design and technical leadership. From first
idea to launch." Each word is its own inline span so the line can reveal
word by word; the words "technical" and "launch" may carry the serif italic
voice for contrast. Beneath the headline, a small uppercase label reads
"How we help" and one supporting sentence: "We shape the idea, design the
experience and guide the build." A horizontal strip of four short phrases
follows, separated by the multiplication sign motif: "T × delivery",
"T × direction", "T × design", "T × ideas". The bottom edge of the hero
carries the contact row: email on the left, phone in the middle, and the
"Discuss your project" button on the right, all above a hairline rule. A
single canvas-like placeholder band may sit behind or beneath the headline
as a labelled box, "Generative line-field placeholder, 16:6", in soft black
at low opacity; it must not contain text and must not block reading. The
hero reveal uses the long 1730 ms linear-timed word/line reveal recorded in
§8A, staggered by the small delays listed there. Content is visible by
default in the DOM; the reveal is an enhancement layered on top, so a
visitor without animation support simply sees the finished hero.

## §4 Founders overview

A section headed "We × T" with the kicker "Meet the founders" introduces the
two partners side by side on desktop and stacked on mobile. Each founder
block contains: a portrait placeholder box at 3:4 with caption; the name in
large type split over two lines; the role, "CEO" for Founder A and "CCO" for
Founder B; a one-word serif-italic discipline tag, "tech" and "art"
respectively; and a "Bio" label above two short paragraphs. Founder A is
"Adam Keller", who leads technical direction — architecture, infrastructure,
and development — defines a workable approach, reviews implementation, and
validates work for release, including work produced by coding agents. His
second paragraph notes a background as a technical director at a fictional
interactive studio, a master's degree in informatics, and a certificate in
machine learning, plus experience judging feasibility, security, performance,
and scalability. Founder B is "Ben Ostra", who leads concept development,
user experience, interface design, and art direction, shaping the experience
and reviewing implementation through delivery. His second paragraph notes
more than a decade designing digital and interactive experiences across
augmented reality, virtual reality, real-time 3D, and large-scale
installations. Keep both biographies generic and fictional; do not name real
employers, universities, brands, or productions.

## §5 Founder evidence lists

Directly under each biography, three stacked evidence lists repeat in the
same rhythm for both founders, each introduced by a small uppercase label
and a hairline rule. First, "Brand experience" with a category line —
"High-tech companies" for Founder A, "Luxury & craft" for Founder B —
followed by six generic category entries set as plain text rows, for example
"Consumer electronics", "Search platforms", "Enterprise software", "Film
studios", "Sportswear", and "Automotive" for Founder A; "Search platforms",
"Sportswear", "Social platforms", "Automotive", "Consumer electronics", and
"Fashion houses" for Founder B. These are categories, never logos. Second,
"Earlier projects" with a large count, "50+" for Founder A and "+56" for
Founder B, followed by five fictional project titles as text rows, such as
"Orbital Rescue Arcade", "Mirror City Reflection", "Backbone & Brains
Exhibit", "Signal 1984 Listening Room", and "Island Circuit Launch" for
Founder A; "Pixel Defence World Tour", "Gallery Unframed", "Centenary
Concept Reveal", "First Encounters Demo", and "Harbour Lights Installation"
for Founder B. Third, "Awards" with a large count, "100+" and "+76"
respectively, followed by generic award-category rows such as "Site of the
Year", "Design Lions category", "Interactive annual", "Craft pencil
category", "Festival innovation prize", and "Best of show shortlist". Counts
are set at display size with tabular numerals and reveal with the section
using the 760 ms timing in §8A. Lists are text only: no logo walls, no
badge images, no outbound links on individual rows.

## §6 Selected works

A section labelled "Works" with the word "Selected" as its display heading
lists three projects. Each project row shows a wide placeholder box at 16:9
captioned with the project name, a slash-prefixed title, and a discipline
label: "/Signature Shot — Court Series" with "Product Design";
"/Dream Booth — Conference Installation" with "Interactive Design"; and
"/Spin Prototype — Spectacles Study" with "Spatial". Rows are separated by
hairlines, titles are large sans, discipline labels are small uppercase, and
the whole row is a single link to a reserved example address such as
https://work.example/signature-shot. Hovering a row shifts the title a few
pixels and draws the red underline using the 250 ms colour/background timing
in §8A; the placeholder itself does not scale, because no image zoom was
recorded. On mobile the placeholder sits above the title and the discipline
label beneath it. Only three works are shown; there is no "view all" button,
filter, or carousel.

## §7 Capabilities and closing

A "Capabilities" section with the kicker "How we help" lists seven numbered
capabilities in a two-column desktop layout collapsing to one column on
mobile. Each item shows a slash numeral "/01" through "/07", a title, and
three comma-separated sub-items: 01 Concept development — Ideation,
Feasibility, Product direction; 02 UX & UI design — User flows, Interfaces,
Design systems; 03 Technical direction — Architecture, Infrastructure,
Scalability; 04 Development leadership — Coding agents, Code review,
Validation; 05 Production reviews — Usability, Security, Reliability;
06 Prototyping — Proof of concept, Testing; 07 Ongoing leadership —
Technical direction, Design direction, Partnerships. Numerals are muted with
at most one red accent, titles are medium sans, sub-items are muted body
text. Below the list, a closing band carries the display line "Redefine
engagement with us", the kicker "How we work", and the label "People × AI",
followed by two paragraphs: the studio helps decide what to build, designs
how it works, and chooses the technical approach, reviewing design and code
against agreed requirements during development, including work produced by
coding agents; and, for teams that already have a prototype, it reviews
experience, security, and reliability, then helps prepare the product for
production, leading the team, delivering the work, or providing ongoing
design and technical leadership. The "Discuss your project" button repeats
here at large size.

## §8 Footer

The footer is a dark ink field with white text, laid out on the same grid.
It contains the wordmark with the line "Design and technical leadership.",
the three numbered navigation links, email and phone in large type, the two
social links labelled "Instagram" and "LinkedIn" pointing at the reserved
example addresses, and a bottom row with "© twinlead.example" and the year.
There is no newsletter form, no address block, no sitemap beyond the three
links, and no consent or settings control. Footer text links use the 150 ms
colour timing in §8A on hover and focus. The footer fades in with the 300 ms
timing when it first enters the viewport, matching the header treatment.

## §8A Motion Table

All rows below are measured. Evidence priority was rendered animation events
first, then measured stylesheet values, then script literals. Anything not
listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Delay / notes |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero headline words and intro lines | Opacity/transform reveal, word by word | 1730 ms | linear (sampled keyframes) | Stagger delays of 0, 50, 100, 150, 200, 300, 400, 500 ms recorded across elements |
| Page load | Header | Fade/settle in | 300 ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Fill both |
| Scroll into view | Footer, section rules, centred divider lines | Fade/slide reveal | 300 ms | cubic-bezier(0.25, 0.1, 0.35, 1) | Repeated across many sections |
| Scroll into view | List items, capability rows, evidence rows | Reveal | 1730 ms | linear (sampled keyframes) | The dominant long reveal; fill both |
| Scroll into view | Count figures and selected blocks | Reveal | 760 ms | linear | Recorded on a smaller set of blocks |
| Scroll into view | One long-form block | Reveal | 1520 ms / 1640 ms / 1690 ms variants | linear | Single instances; use 1600 ms class only if needed, otherwise not recorded |
| Menu button | Mobile navigation overlay | Opacity/transform transition | 500 ms | cubic-bezier(0, 0, 0.2, 1) | Mobile only; fill backwards |
| Hover / focus | Text links, buttons | Colour, background, border transition | 150 ms | ease | Stylesheet-measured |
| Hover / focus | Work rows, larger controls | Background, transform, underline transition | 250 ms | ease | Stylesheet-measured |
| Hover | Stroke icons | Stroke transition | 150 ms | ease | Stylesheet-measured |
| Loading indicator | Spinner graphic | Rotation loop | 1000 ms | linear, infinite | Loader artifact; include only if a loading state exists |
| Script literal | Spring-driven element | Spring settle | not recorded as ms | stiffness 500, damping 50 | Script-measured constants only |
| Script literal | Timed sequence | Duration 1 s and 1.5 s literals | 1000 ms / 1500 ms | ease-in-out | Script-measured; exact element mapping not recorded |

Reduced motion: a prefers-reduced-motion rule exists in the measured
stylesheet; honour it by disabling the long reveals and showing final states
immediately. Parallax, cursor followers, marquees, page transitions, and
scroll-jacking were not recorded — do not add them.

## Responsive

Both viewports were verified: desktop at 1440×900 and mobile at
390×844, with the same content order and the same reveal system in each.
Desktop uses the eight-column grid, side-by-side founder blocks, two-column
capabilities, and the three-item numbered navigation inline. Mobile uses the
four-column grid, stacked founders, single-column capabilities, the
"/01 Menu" overlay navigation, and slightly tighter page padding; the
display headline wraps to more lines but keeps its relative scale. Measured
breakpoints in the stylesheet cluster at 640, 768, 1024, 1280, and 1536 px;
use those rather than inventing new ones. The page is very long on both
viewports — roughly twenty-two thousand pixels tall on desktop and twenty-one
thousand on mobile — so section rhythm and hairline separation
must carry orientation without sticky side navigation. Touch targets for the
menu button, call to action, and footer links must be at least 44 px tall.
No horizontal scrolling at any width; placeholder boxes scale with their
column while keeping aspect ratio.

## What does not exist

No pricing, no packages, no testimonial carousel, no client logo wall, no
blog or news list, no team grid beyond the two founders, no careers section,
no contact form, no map, no video player, no audio, no search, no language
switcher in the visible layout, no dark-mode toggle, no cookie or consent
banner, no pop-up, no chat widget, no newsletter signup, no social feed
embed, and no e-commerce element of any kind. There are exactly three
navigation destinations, three selected works, seven capabilities, and two
founder evidence sets. If a familiar agency-site component is not described
in this specification, leave it out.

## Build

Build a single static page with semantic HTML, one stylesheet, and a small
script for the menu overlay and scroll-triggered reveals. Use an
IntersectionObserver to add a visible class once per section; elements start
visible in the no-script state and the script adds the pre-reveal state only
when animation is allowed, so content can never be trapped invisible.
Implement the long reveal as a sampled keyframe animation matching the
1730 ms linear timing, the section reveal at 300 ms with
cubic-bezier(0.25, 0.1, 0.35, 1), counts at 760 ms, and hover transitions at
150 ms and 250 ms ease, exactly as tabled. Placeholder boxes are divs with
the soft-black or pale wash fill, a dashed inner border in ink at fifteen
percent, and a centred caption in small uppercase type. Keep the total
palette to the seven hex values, set type by character with system fallbacks
only, and write all copy from this document. The call to action is a button
styled as large text with a red underline draw on hover; it links to
mailto:hello@twinlead.example. Ensure the fixed header never overlaps
anchored section headings by adding scroll margin to sections.

## Verify

Check the finished page against this list before calling it done. One h1 with
the exact hero sentence; three numbered nav items; menu overlay opens,
closes with Escape, and returns focus; both founders present with role,
discipline tag, biography, brand-category list, earlier-projects count and
list, and awards count and list; exactly three works with discipline labels;
exactly seven capabilities with slash numerals; closing band with the
"People × AI" label; dark footer with email, phone, two social links, and
copyright line. Search the code to confirm only the seven permitted hex
values appear, no proprietary font names appear, no real brand or person
names appear, and every email and link uses a reserved example address.
Confirm timings in code match §8A and nothing else animates. Test at
1440×900 and 390×844 for stacking, padding, and no horizontal scroll; test
with JavaScript disabled and with reduced motion enabled to confirm all
content is readable; tab through the page to confirm visible focus and a
logical order; and confirm no banner, pop-up, or widget appears at any
point.
