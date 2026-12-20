---
title: Kindred Goods — Digital-First Brand and Web Studio
sourceUrl: https://www.somefolk.co
siteType: Agency & Studio
author: agot
tags: portfolio, branding, web design, scramble text, smooth scroll
---

# Kindred Goods — Digital-First Brand and Web Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page studio portfolio as a faithful structural and behavioural
replica. The brand, people, clients, cities, copy, and contact details in
this specification are fictional. Build the page described here, not a
generic agency template: the oversized uppercase type, the pale frost
ground, the mono micro-labels, the scramble-text reveals, the split-char
headlines, the award ledger, and the page-transition choreography are the
identity of the piece and must all be present and working.

## Goal

Produce one long scrolling homepage for Kindred Goods, a fictional
collective led by a design director and creative developer, specialising
in entertainment and lifestyle brands. A visitor should be able to read
the offer in the first viewport, scan three recent projects, understand
the studio story and its three service lines, see where the team works,
inspect a detailed recognition ledger, and reach a contact footer —
without any account, shop, search, or form getting in the way. Motion
must feel precise and typographic: small labels decode letter by letter,
big headlines rise character by character, project media drifts with
scroll, and navigation between pages is covered by a rising panel.

## Rules

- Fictional content only. Use the invented studio name Kindred Goods,
  the invented clients named in this specification, and invented people.
  Never reproduce a real studio, client, award body logo, photograph, or
  paragraph from any reference site.
- No photographs of people. Every image and video slot is a labelled
  placeholder panel stating what belongs there, for example
  "Placeholder: project cover artwork, wide crop". Project media may be
  abstract colour fields, typographic posters, or device silhouettes.
- Amounts, if any are ever added, are written in words. There are no
  prices on this page and no currency symbols anywhere.
- The contact address appears mid-sentence as
  write to hello@kindredgoods.example for new projects, and the same
  pattern is reused in the footer so the address never ends a sentence.
- Exact values win over adjectives. Use the hex colours, viewport-width
  type sizes, millisecond timings, and easings given below. Do not
  substitute vague easing words where a named curve is specified.
- Every animated element must have a reduced-motion fallback, even where
  the reference capture recorded none; the fallback is specified in the
  motion table and is a requirement, not an option.
- Keep the page usable with JavaScript disabled: all copy visible, all
  links real anchors, placeholders labelled, no content hidden behind an
  animation that never runs.
- English copy only, sentence case for body text, uppercase only where
  the specification calls for uppercase display or label type.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and census:

- Frost ground and light text: #f6f6eb. This is the dominant page
  background and the colour of light type on dark sections. It is a warm
  off-white, never pure white, and large areas of it must stay flat with
  no gradient, shadow, or texture overlay except the faint animated
  grain described in the motion table.
- Charcoal ink: #343434. Primary text, dividers, and dark button labels
  on the frost ground.
- Deep near-black: #1d1d1d, used for the darkest panels and footer
  contrast blocks.
- Signal coral: #f56363, reserved for one accent family: a case-study
  tint, small markers, and hover emphasis. It must remain rare; if coral
  appears in more than roughly one element per viewport it is overused.
- Acid lime: #d6ff62, a second rare accent for tags and the occasional
  highlighted label on dark ground.
- Supporting neutrals from the census: #dddddd for hairlines on light
  ground, #999999 for muted meta text, #fafafa for raised card fills,
  and #ffffff only inside placeholder artwork, never as page ground.

Type system, three voices used consistently:

- Display and body sans: a Helvetica-style grotesque (Helvetica Now
  Display in the reference; a free substitute such as Inter Tight or
  Archivo with tight tracking is acceptable). Headline level two is
  uppercase, weight 500, font-size 7vw, line-height 0.76em,
  letter-spacing -0.1vw, centred where the section calls for it. Body
  copy is 0.8em at weight 400 with line-height 1.3em on desktop and
  14px with 17px line-height in the small breakpoint.
- Editorial serif: a high-contrast Didone-style serif (PP Editorial New
  in the reference; Playfair Display or Cormorant as a free substitute),
  used for subheadings at 1.7em, weight 200, uppercase, line-height
  1em, dropping to 26px in the small breakpoint. The serif is the
  "storyteller" voice and appears in section eyebrows and the story
  split, never for body paragraphs.
- Mono micro-labels: a typewriter mono (Swizzy Mono in the reference;
  Space Mono or IBM Plex Mono as a free substitute), uppercase,
  font-size 0.7em, line-height 0.88em, letter-spacing -0.02em, becoming
  12px with 11px line-height on small screens. Mono labels carry counts,
  coordinates, tags, award tallies, and footer meta. They are the
  elements that scramble on scroll.
- Caps subheadings: grotesque, weight 800, font-size 0.8em,
  letter-spacing -0.02em, uppercase, line-height 1em. The dark button
  variant is underlined, charcoal, and carries the measured 200ms
  opacity transition.
- Navigation links: uppercase grotesque at 0.9em, weight 400,
  line-height 1em, frost coloured on dark, 14px at the tablet step and
  3.75vw at the phone step.

Layout constants: full-bleed sections with generous vertical rhythm,
hairline dividers of 1px in charcoal or frost at low opacity, content
edges aligned to a consistent page margin of about 1.2em, and project
media cropped wide. Corners are square or nearly square; do not round
cards into pills. Buttons are text with an underline or a small bracket
count, not filled lozenges.

## §2 Header navigation

A slim top bar sits over the hero and stays reachable while scrolling.
Left: the wordmark Kindred Goods with a small registered-style mark and
the line "Quality digital goods for sale" in mono. Centre or right: four
text links — Selected Work with a bracketed count such as [10],
Information, Skills, and Contact — each followed by a comma in the
reference manner, so the row reads like a list being spoken. A short
social link labelled IG sits at the far right. Each link has an
underline element that scales in on hover and focus; the underline is a
separate 1px bar so it can animate without shifting text. The current
page link carries a persistent underline state. On phone widths the
links shrink to 3.75vw rather than collapsing into a burger, keeping all
four destinations visible in one row; if space truly runs out, allow the
row to wrap to two lines before hiding anything. The header must not
cover hero type: the hero reserves top padding of 12em on desktop.

## §3 Hero

The hero wrapper is position relative, overflow hidden, z-index above
the page ground, and its primary block is a flex column, justified to
the end, aligned to the end, minimum height 100vh, padding-top 12em.
Content, top to bottom: a mono line "Recent work — brand and web
design"; the level-one headline "Brand identity plus website design" in
split-char display type; a caps line "Entertainment and lifestyle
specialists"; a mono line "Custom made in a northern capital" naming a
fictional home city; and the contact sentence containing
hello@kindredgoods.example mid-sentence. A giant stacked monogram of
the studio initials and the current year pair, for example KG over an
apostrophe and two digits, anchors one corner at display size. Behind
or beside the type sits a wide muted looping video placeholder labelled
"Placeholder: showreel video, muted, looping, no people". The reference
page embeds three video elements with multiple renditions; the replica
uses labelled placeholder panels with a play-state toggle instead of
real footage, and the panels must not autoplay with sound. Hero text
elements marked for entrance rise and fade with the staggered timing in
the motion table; the hero image settles from scale 1.05 to scale 1.

## §4 Recent work

A section headed by a serif eyebrow "Stories by Kindred Goods" and a
mono handle line. Three project rows follow, each a full-width link
block: project name in large grotesque, a one-line descriptor, a mono
domain-style label ending in an invented example domain written
mid-sentence, and a single-letter monogram at display size. The three
fictional projects are: Northgate Equity, "a new class of ownership",
monogram N; Flexkit, "a developer toolkit built to bend", monogram F;
and Petfund, "for the love of companion animals", monogram P. Each row
has a wide cover placeholder with parallax drift, and hovering a row
reveals or emphasises the cover while the descriptor labels scramble.
Rows are separated by 1px dividers. A "Discover more" caps button and a
"View all" link close the section. Project names are links with real
href values pointing at in-page anchors in the replica; they must be
keyboard focusable with a visible focus ring in coral #f56363.

## §5 Digital-first introduction

Two columns on desktop. Left: a serif eyebrow "A digital-first
mindset" and the studio statement in body copy: the collective is the
portfolio of an invented design director, Mara Ellison, collaborating
with specialists across multiple disciplines, working with ambitious
brands that have powerful stories, specialising in entertainment, music,
and lifestyle, helping clients grow an audience with a digital-first
identity they are proud to stand behind. Close with the short line
"Always bespoke. Never off the shelf." Right: a tall placeholder panel
labelled "Placeholder: studio artwork collage, no people" with a mono
caption. Below, a second statement block headed "Serious storytellers"
with a single oversized initial letter as a graphic device, explaining
that the studio works on identity and website projects for brands
breaking the mould, in invented words. Body copy here is light on dark
or dark on frost depending on the section ground; keep contrast at
least 4.5 to 1 in both directions.

## §6 Services and expertise

A heading row: mono label "Services plus expertise", then three service
rows, each with a serif or grotesque title, a plain descriptor, and a
bracketed mono count. Row one: Branding, "your visual identity", count
(06). Row two: Web design and development, "your digital presence",
count (06). Row three: Content creation, "your brand message", count
(05). A fourth quiet row reads "And more" with a "View all" link. Rows
are divided by hairlines, titles sit left, descriptors centre, counts
right, and each row is a link or button that scrambles its mono count on
hover. Under the rows, a caps line repeats the studio promise and a
mono tag cluster lists sectors in brackets: music, film, technology,
sport, fashion. No prices, no packages, no booking widget: the only
call to action is the contact sentence.

## §7 Studio story split

A two-panel split presenting the collective as two bases. Panel one:
mono labels "Design network", "Based in a southern harbour city", an
established year and a two-digit year mark, and a placeholder portrait
substitute labelled "Placeholder: abstract monogram artwork, no person
photograph". Panel two: "Design director", "Based in a northern
capital", the same established year, and the line "Brand identity plus
web design". Each panel carries the repeating mono footer strip
"Quality digital goods for sale / Entertainment and lifestyle
specialists / Local mindset, global reach". The panels slide or fade in
as a pair; on phone widths they stack with the director panel first.
Names of real cities are replaced with the fictional descriptors above
so no real place is claimed.

## §8 Worldwide list

A section headed "Working with clients" with the word Worldwide at
display size, followed by a repeating city ticker in heading type:
six invented or generic city names, for example Harbourton, Portside,
Kingsmere, Alba, Northfield, and Solmar, separated by a studio year
mark, and the whole sequence duplicated once so a marquee loop can be
seamless. The ticker moves horizontally at a constant rate when motion
is allowed and is static, fully readable, when reduced motion is
requested. Two coordinate-style mono lines in degrees, minutes, and
seconds with hemisphere letters frame the section as decorative meta;
invent the numbers. A mono line "Based in a northern capital" and the
contact sentence close the block.

## §9 Recognition ledger

A section headed "Industry recognition" with a short honest paragraph:
awards are not everything, but they help; every project starts with the
goal of cutting-edge work delivering on creativity and purpose, in
invented words. Then a ledger of award groups. Each group has a body
name invented for the replica, for example the Aurora Web Awards, the
Motion Craft Awards, the Forward Site Awards, and the Interface Design
Awards; a category label such as Independent or Agency partner; a mono
total in brackets; and rows naming honour types with bracketed counts,
for example Site of the Day (14), Developer Award (08), Honourable
Mention (19), Independent of the Year nominee (03), Site of the Month
nominee (03). Rows use the award-row flex pattern: honour left, count
right, hairline between. Mono counts scramble into view on scroll. The
ledger must remain a readable table-like list for assistive technology,
not an image of text. Totals must add up: if a group total is shown,
the row counts beneath it should sum to that total or the total must be
labelled as including unlisted honours.

## §10 Footer

The footer opens with the giant line "Quality digital goods (for sale)"
split across two lines at display size, a founding date in mono, and
three short belief lines: believers in the power of collective
collaboration, in pursuit of a common goal, for entertainment, music,
and lifestyle brands, each line invented and set in grotesque with mono
support. Social links are bracketed mono pairs: (IG) Instagram,
(LI) LinkedIn, (AW) awards profile, (FW) forward awards profile, each
pointing at an invented example domain written mid-sentence where a
full address is shown. The contact sentence with
hello@kindredgoods.example mid-sentence repeats here, plus a
"Contact us" caps button. A bottom strip carries copyright with the
current year, the studio name, "Working worldwide", and a back-to-top
link. Footer ground is the deep near-black #1d1d1d with frost type, or
frost with charcoal type if the preceding section is already dark;
either way the giant line must dominate the final viewport.

## §8A Motion Table

Sources are labelled honestly. CDP rendered means the value was
captured from the running page in a headless browser during load and
scroll. CSS measured means the value was read from the stylesheet.
JS literal means the value was read from the application script bundle.
Where capture found nothing, the row says not recorded rather than
inventing a number.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| Scroll into view, label top reaches 90 percent of viewport | Mono and caps scramble labels, opacity plus character scramble | opacity 0 to 1, random glyphs resolving to final text | 1500ms, delay 0ms, scramble speed factor 0.5 | default tween ease, not separately recorded | JS literal |
| Pointer enters a hover-scramble container | Child hover targets, opacity plus scramble | opacity 0 to 1, glyphs resolving | 1500ms, delay 500ms | default tween ease, not separately recorded | JS literal |
| Headline centre reaches viewport bottom, viewport wider than 1024px | Split headline characters, translateY percent | yPercent 118 to 0, inside overflow-hidden word masks | 1500ms, stagger amount 200ms spread across all characters | power4.inOut | JS literal |
| Page enter after navigation | Entrance-marked elements with the up variant, translateY and opacity | y 4vw to 0vw, opacity 0 to 1 | 800ms, delay 200ms on first load variant and 600ms on transition variant, stagger 50ms | power2.out | JS literal |
| Page enter after navigation | Entrance-marked elements without the up variant, opacity | opacity 0 to 1 | 800ms, delay 200ms or 600ms by variant, stagger 50ms | power2.out | JS literal |
| Page enter | Hero cover media, scale | scale 1.05 to 1 on first variant, 1.03 to 1 on transition variant | 800ms, delay 0ms or 600ms by variant | power2.inOut, then power2.out on transition variant | JS literal |
| Route change, leaving | Current page container and its overlay, translateY and opacity | container y 0 to -20vh, overlay opacity 0 to 0.6 | container 1000ms, overlay 800ms, start offset 300ms in the leave sequence | power2.inOut | JS literal |
| Route change, entering | Next page container, translateY | y 100vh to 0vh, positioned absolute, z-index 2 | 1000ms, delay 0ms | power2.inOut | JS literal |
| Scroll through a project cover | Cover media inner element, translateY | y 0 percent to 10 percent, scrubbed to scroll between cover top at viewport top and cover bottom at viewport top | scroll-linked, no fixed duration | none, linear scrub | JS literal |
| Hover or focus on dark caps button | Caps subheading button, opacity | opacity 1 to a reduced hover value and back | 200ms, delay 0ms | ease | CDP rendered, twelve events captured, and CSS measured |
| Hover on small controls | Background colour and text colour | colour swap both ways | 100ms each property, delay 0ms | not stated in declaration | CSS measured |
| Generic interactive state change | All properties on the utility class | state A to state B | 300ms, delay 0ms | not stated in declaration | CSS measured |
| Continuous | Loading spinner, rotation | rotate 0deg to 360deg, infinite | 800ms per turn | linear | CSS measured |
| Continuous | Grain overlay, background position or opacity noise | noise steps, infinite | 200ms cycle | steps implied by keyframes, not separately recorded | CSS measured |
| Wheel and touch scroll | Whole page, smooth-scroll interpolation | native scroll position eased toward target | interpolation factor 0.1 per frame in the library defaults; sync-touch factor 0.075 | exponential ease-out curve in library defaults | JS literal, library defaults |
| Autofill state | Form input background | held against browser autofill tint | 5000000ms, an anti-autofill hold, not a motion duration; exclude from motion design | not applicable | CSS measured |

Reduced-motion fallback for every row: scramble labels appear as final
text at opacity 1 with no glyph cycling; split headlines render as
plain text with no character rise; entrance elements start visible;
page transitions become instant swaps with no rising panel and no
overlay fade; cover parallax is disabled; the city ticker is static;
spinner and grain animations stop; smooth scrolling is disabled and
native scrolling is restored. The reference stylesheet recorded no
reduced-motion block, so this fallback is an added requirement of the
replica, stated plainly rather than claimed as captured behaviour.

Library guidance: the reference behaviour is achievable with GSAP plus
ScrollTrigger for scramble, split, and scrub effects, and Lenis for
smooth scrolling. Free alternatives that satisfy the same table: the
Web Animations API with IntersectionObserver for reveals, a small
hand-written scramble function, CSS scroll-driven animations for cover
parallax where supported, and native scrolling with scroll-behavior
set to auto. Whichever route is chosen, the millisecond values and
easings in the table are the contract.

## Responsive

Breakpoints measured in the stylesheet: max-width 991px, max-width
767px, and max-width 479px, with min-width guards at 768px and 992px.
At or below 991px, two-column introduction and story split stack,
project rows keep full width, and hero top padding reduces so the
headline stays in the first viewport. At or below 767px, heading level
two grows from 7vw to 9vw, body copy becomes 14px with 17px
line-height, mono labels become 12px with 11px line-height, serif
subheadings become 26px, and navigation links become 14px. At or below
479px, navigation links become 3.75vw with 3.7vw line-height, the
giant footer line wraps to three lines, award rows keep honour and
count on one line by shrinking mono counts first, and the city ticker
keeps its size but slows or stops under reduced motion. Split-char
headline animation only runs above 1024px viewport width; at or below
that width the headline text is restored as plain visible text, which
the replica must reproduce exactly so phones never wait on a character
animation. A mobile capture at 390 by 844 recorded no horizontal
overflow and a first heading computed at 12px, consistent with the small
caps heading style; the replica must also show no horizontal scrollbar
at 390px width, with the ticker and giant monogram clipped by their
overflow-hidden wrappers rather than widening the page.

## What does not exist

There is no shop, cart, checkout, price list, or booking flow, despite
the goods-for-sale wording, which is a studio slogan rather than a
store. There is no search box, filter, newsletter form, contact form,
chat widget, cookie banner in the captured page, language switcher,
theme toggle, account system, blog index, or comment section. There is
no map embed, no client logo wall of real brands, and no testimonial
carousel. Video slots are placeholders in the replica; no real footage,
no sound, and no autoplay audio exist. Anything not named in the
sections above should not be invented to fill space.

## Build

Build a single static page with semantic landmarks: header, main with
labelled sections, and footer. Use CSS custom properties for the
palette tokens #f6f6eb, #343434, #1d1d1d, #f56363, and #d6ff62, and
for the three font stacks. Implement scramble labels with a data
attribute holding final text, split headlines with word masks only
above 1024px, IntersectionObserver or ScrollTrigger for the 90 percent
and centre-bottom triggers, and a page-transition overlay that rises
from 100vh only when navigating between replica pages. Placeholder
panels are div elements with role img and an aria-label, a flat colour
field, a mono caption, and a dashed or hairline border. Keep all copy
in the HTML so the page reads correctly before scripts run. Honour
prefers-reduced-motion in both CSS and script checks. Target a
lightweight page: system font fallbacks first, webfonts swapped in
without layout shift, and no image file required for first paint.

## Verify

Check the finished page against this list. One: hero fills the first
viewport, headline split-rises on desktop, plain text on phone widths.
Two: every mono label scrambles once on scroll at 1500ms and settles on
the exact final text. Three: dark caps buttons fade at 200ms with ease.
Four: project covers drift to 10 percent under scrub and stop under
reduced motion. Five: award ledger totals match their rows. Six: at
390 by 844 there is no horizontal overflow and navigation stays
visible. Seven: with JavaScript disabled all copy, counts, and contact
sentences are present. Eight: with reduced motion requested there is
no scramble, no ticker movement, no parallax, and no smooth scrolling.
Nine: no real brand, person, city claim, photograph, price, or currency
symbol appears anywhere, and the only email pattern is the invented
example address written mid-sentence. Ten: keyboard focus is visible
on every link in coral, and the page passes a contrast check on both
frost and near-black grounds.
