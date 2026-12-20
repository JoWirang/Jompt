---
title: Quillan Form
sourceUrl: https://www.voetsdesign.com/
siteType: Portfolio
author: agot
tags: portfolio, dark, product-design, cards, minimal
---

# Quillan Form

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page personal portfolio for a fictional digital product designer.
Work only from this specification. Every name, organisation, project,
place, figure, and sentence of copy in this document is fictional and
must be used exactly as written here. Do not substitute real brands,
real employers, real clients, or real people. Build one self-contained
page with semantic HTML, one stylesheet, and a small amount of vanilla
JavaScript for scroll reveals and the lightbox dialog. No framework is
required; if you prefer a framework, keep the rendered structure,
classes of behaviour, and measured timings identical to this spec.

## Goal

Recreate a dark, quiet, text-led portfolio page: a sticky header with a
small shield-like mark and three anchor links, a large serif-led hero
statement, three current-role cards, four project-highlight cards,
three previous-role entries, a client wordmark strip, and a closing
contact section with a second large heading. The page should feel
restrained and confident: near-black navy ground, white type, faint
translucent cards, generous vertical spacing, phone-shaped project
imagery, and very little motion. Motion is limited to a handful of
short measured transitions plus scroll reveals whose timing was not
recorded and must therefore be implemented plainly without invented
choreography. The finished page must work at desktop width, collapse
cleanly through three breakpoints, remain fully readable with
JavaScript disabled, and respect reduced-motion preferences.

## Rules

- Use only the fictional names and copy given in this specification.
  The designer is Ivo Renard. The studio mark reads as a small white
  shield containing a stylised letter Q. Never show a real personal
  name, real company, real product, or real place.
- Contact details are fictional: the email link points to
  hello@quillanform.example with the subject line "Let us chat", and
  the professional-profile link points to
  https://profiles.quillanform.example/ivo-renard as a placeholder
  destination written mid-sentence wherever it appears in prose.
- There are no prices anywhere on the page. Do not add pricing,
  currency amounts, or commerce controls of any kind.
- Every photograph or product screen is a labelled placeholder: a
  framed rectangle with a short caption naming what belongs there,
  for example "Placeholder: phone screen showing a video identity
  check". Never depict a real person. Any human figure is an abstract
  silhouette placeholder with a label.
- Two top-level headings exist and both are real heading elements:
  the hero heading and the closing contact heading. Do not demote
  either one, and do not add a third.
- Anchor navigation only: the header links jump to in-page sections.
  There are no separate pages to build. External links are inert
  placeholders except where this spec says otherwise.
- Measured motion values in the motion table are exact. Do not round,
  retime, or embellish them. Rows marked not recorded must stay
  simple: instant state change or a plain opacity change with no
  claimed duration.
- Keep the page free of carousels, sliders, autoplay media, popups on
  load, cookie banners, chat widgets, and newsletter forms. None of
  those exist in the reference.
- Alt text: decorative marks get empty alt text; informative
  placeholders get the caption text as their accessible name.

# Replica Specification

## §1 Palette and type

Ground and surface colours, measured from the stylesheet:

- Page ground: #020c1a, a near-black navy. The whole page sits on it.
- Deep navy variant: #020710, used for the darkest panels and shadows.
- Secondary navy: #08101f, used sparingly behind imagery.
- Primary text: #ffffff. Headings and card titles are pure white.
- Body text on dark: white at forty percent opacity for card body
  copy, sixty percent for emphasised lines and links, seventy-five
  percent for card imagery at rest.
- Card surface: white at five percent opacity, with a one-pixel
  border of white at five percent opacity, corner radius eight
  pixels, overflow hidden.
- Hairline separators inside cards: white at ten percent opacity.
- Muted greys present in the stylesheet for secondary UI text:
  #dddddd, #cccccc, #999999, #c8c8c8, #fafafa, #333333, #222222,
  and #050505. Use them only for small print and disabled states.
- Accent blue: #1496ff for the first employer label, with a related
  link blue #3898ec and a deeper blue #0082f3 in the palette.
- Accent green: #3edf90 for the sports-brand label.
- Accent amber: #ffba3b for the telecom label.
- Slate: #5d6c7b for quiet metadata.

Typography. Two families carry the page. Display text uses a serif
stack named here as "New York Medium", falling back to Georgia and
then generic serif; if that face is unavailable, use a high-contrast
serif with similar proportions. Interface and body text uses a
humanist sans stack named here as "SF Pro Text", falling back to the
system sans stack. A display sans variant appears for a few large
labels. Sizes, measured:

- Hero and closing headings: fifty-four pixels, weight six hundred,
  line height fifty-four pixels, maximum width fifty-five percent of
  the content column on desktop.
- Section titles: forty pixels, line height fifty-five pixels, width
  sixty-six percent.
- Card titles: twenty-five pixels, weight seven hundred, line height
  thirty pixels, six pixels of space below.
- Card body: fifteen pixels, line height twenty pixels.
- Navigation links: fourteen pixels, weight seven hundred, letter
  spacing one half pixel, line height fourteen pixels.
- Base document text: fourteen pixels, line height twenty pixels.

Layout rhythm. Content columns cap at one thousand two hundred and
eighty pixels for section headers and one thousand two hundred and
forty pixels for section content, with twenty-pixel side margins.
Section headers carry one hundred and forty-four pixels of top
padding. Section content carries sixty pixels of top padding. Card
grids use three columns of at most four hundred pixels each, a
twenty-pixel column gap, and a sixteen-pixel row gap. Card text
blocks pad twenty-four pixels on all sides. The client wordmark grid
uses six equal columns with forty pixels of top padding. The about
section content ends with one hundred and twenty pixels of bottom
padding. Keep these numbers; the calm of the page comes from them.

## §2 Header

A sticky header bar sits over the navy ground. At the left, a logo
link returns to the top anchor. The mark is a small white shield-like
glyph, roughly square, drawn as inline SVG or a labelled placeholder
image with empty alt text. The logo sits inside a container element;
both the image and its container carry measured transform transitions
described in the motion table, and hovering the container rotates it
to minus ninety degrees. At the right, three text links read
"Work.", "About.", and "Contact.", each with a trailing full stop,
spaced sixty-four pixels apart, vertically centred, white, bold,
fourteen pixels. Each link has eight pixels of top and bottom padding
at rest. On hover, a two-pixel solid white bottom border appears and
the bottom padding shrinks to six pixels so the text does not jump;
padding and border width animate over one hundred milliseconds with
an ease-out curve. Focus-visible state mirrors hover and adds a
clear outline offset so keyboard users see the same affordance. The
header contains no heading element, no search, no button, and no
menu icon on desktop. Below the tablet breakpoint the link container
is hidden entirely and only the mark remains; do not invent a burger
menu, because none was recorded.

## §3 Hero introduction

The first section is the introduction, anchored as the top of the
page. It opens with the first top-level heading: "I am Ivo —
digital product and experience designer." Set it in the display
serif at fifty-four pixels, white, maximum width fifty-five percent.
In the reference the heading and several following blocks begin at
opacity zero in the served markup and are revealed by script; with
script disabled they must still be readable, so the no-script state
shows everything at full opacity and the script adds the hidden
starting state only when it runs. Beneath the heading, a smaller
statement in the same display family reads: "I break down tangled
experience problems to create integrity-focused solutions that
connect very large numbers of people." Keep the tone plain and the
line length short. A large dark image area belongs to this section:
a square placeholder, one thousand by one thousand in source terms,
showing an abstract white mark centred on near-black navy with a
faint violet glow at the edges. Label it "Placeholder: abstract
shield mark on dark navy with a soft violet glow". The hero contains
no call-to-action button, no scroll indicator, no video, and no
canvas. A pixel comparison in the reference found the hero visually
static, so do not add ambient animation here. The reveal timing for
the heading was not recorded; implement a plain fade from opacity
zero to one when the section enters, with no claimed duration, or
simply show it. Either is faithful; inventing a long staged entrance
is not.

## §4 Current roles and side projects

Section heading, second level: "Current roles and (side) projects".
An introductory line in display type reads: "After time in two
harbour cities and one island capital, my latest adventure has
landed me in a northern capital, where I am focusing on the
following challenges." Then three cards in the three-column grid.
Each card is the translucent surface described earlier, with a phone
placeholder image at seventy-five percent opacity, a title, a year,
and a short paragraph in forty-percent white.

Card one: "Private Threads", year twenty twenty. Copy: "Leading
several product streams to turn a large messaging family into safer,
more private places to talk." Placeholder: "Placeholder: phone
screen showing a video identity check". Card two: "StrideLog App",
year twenty twenty-two. Copy: "Delivering a humane fitness tracking
experience, helping you document every step of your training
journey." It carries a "Download Now" link pointing to
https://apps.quillanform.example/stridelog as an inert placeholder.
Placeholder: "Placeholder: phone screen showing a weekly activity
ring". Card three: "Story Thyme", years twenty twenty to twenty
twenty-one. Copy: "Rethinking how people consume news articles by
creating a simple, snackable reader experience." Placeholder:
"Placeholder: phone screen showing a short article card". Cards
carry a measured transform transition of two hundred milliseconds
with no easing stated in the stylesheet; use the browser default
easing and do not add a hover lift, because no hover transform was
recorded for the card itself. The transition exists so scripted
state changes settle smoothly; at rest nothing moves.

## §5 Project highlights

Section heading, second level: "Project highlights". Introductory
copy: "Over the last decade I have worked on a number of interesting
projects. Below is a small selection of those that have made a
significant impact on me as a designer. You can contact me for more
detailed projects and case studies." The words "contact me" form an
anchor link to the contact section. Four highlight cards follow in
the same grid, wrapping to a second row. Each card shows a phone
placeholder at full opacity, an employer label in its accent colour,
a year, a title, a paragraph, and a footer link separated by a
hairline with sixteen pixels of space above and twenty-four pixels
of vertical padding.

Card one: label "SOCIAL PLATFORM · 2020" in accent blue, title
"Verification Platform". Copy: "I drove a product vision that
empowered people to verify their authentic identity across a family
of apps, allowing unrestricted product access and increased account
security." Link text "MORE DETAILS", inert placeholder destination
https://notes.quillanform.example/verification written as a link,
not as bare prose. Card two: label "SOCIAL PLATFORM · 2019", title
"Authenticity Platform". Copy: "A company-wide product effort to
drive greater accountability, allowing people to be more confident
that they know who is behind the content they are seeing." Link
text "LEARN MORE", inert. Card three: label "TELECOM · 2017" in
accent amber, title "Harbour Threads". Copy: "A messaging
platform that connects people and brands. Our renewed experience
helped transform the product to cater for growth to twenty million
users by twenty eighteen." Link text "WATCH PRODUCT REEL"; this
opens the lightbox dialog described later. Card four: label
"SPORTS BRAND · 2015" in accent green, title "Team Challenge".
Copy: "A product vision that changed the way a sports brand
approached user activation, focusing on the quantified self to
improve team sport performance." Link text "READ THESIS", pointing
to an inert document placeholder at
https://docs.quillanform.example/team-challenge-thesis as a link
destination. Placeholder images: a video-selfie identity screen, a
second identity screen with an overlaid smaller phone at thirty-five
percent width positioned near the bottom right, a video call screen
with an abstract silhouette, and an athlete profile screen with a
team badge. Label each placeholder with that description. No person
is depicted; silhouettes only.

## §6 Previous roles

Section heading, second level: "Previous roles". Introductory copy:
"Over the last decade I have worked for several companies that
helped me build, reflect, and grow my experiences, while giving me
the opportunity to work on some amazingly challenging projects."
Three entries follow, each a borderless transparent card variant
with eight pixels of vertical padding and no surface fill. Entry
one: "Social Platform", twenty seventeen to twenty twenty. Copy:
"On the central integrity team, I led projects focused on improving
account security and increasing user accountability, while
kickstarting the authenticity product space." Entry two: "Studio
North", twenty fourteen to twenty seventeen. Copy: "Crafting
interactive experiences and concepts for high-profile clients across
telecom, sport, and consumer electronics, while helping aspiring
startups with their first product experiences." Entry three:
"Yardlight", twenty twelve to twenty fourteen. Copy: "Helping
startups, cultural institutions, and early-stage companies reimagine
their digital presence, focusing on simple, scalable, and
user-friendly product experiences." No links appear in this section.
Keep the entries text-only; do not add logos, dates in pill badges,
or expandable accordions, none of which were recorded.

## §7 Client experience

Section heading, second level: "Client experience". Introductory
line: "I have also had the pleasure to work with a wide variety of
clients ranging from small startups to very large companies, such
as:" Then a wordmark strip: six fictional client wordmarks in the
six-column grid, rendered as quiet white text or simple geometric
marks at reduced opacity, followed by the words "AND MANY MORE".
Use these fictional names: "Northbeam Social", "Velocity Sport",
"Searchlight", "Waveform Audio", "Harbour Telecom", and "The
Metropolitan Gallery". The wordmarks are not links. They carry no
hover state that was recorded. On narrower screens the grid steps
down to three columns, then two, centred. Do not turn the strip into
a scrolling marquee; it is static.

## §8 Contact and footer

The closing section is anchored for the Contact link. It opens with
the second top-level heading: "Fancy a chat?" in the same display
serif at fifty-four pixels. Beneath it, a statement: "I would love
to connect — let us have a cup of coffee, whether it is for your
exciting new project, an upcoming talk, or just for fun. Feel free
to send me an email or reach out on my profile." The word "email"
links to hello@quillanform.example with the subject "Let us chat",
and the words "reach out" link to
https://profiles.quillanform.example/ivo-renard inline within the
sentence flow of the rendered page. There is no contact form, no
phone number, no postal address, and no copyright line. At the very
bottom, a centred logo link with the same shield mark returns to the
top anchor, reusing the measured logo transitions. The footer is
otherwise empty: no social icon row, no sitemap, no legal links.

## §8A Motion Table

Trust order used for this table: rendered capture first, then
measured stylesheet values, then script literals, then live
impression. A rendered capture of the reference recorded two
hundred and twenty-five transition events, every one of them the
logo image transform at two hundred and fifty milliseconds with the
same cubic-bezier curve, fired repeatedly while scrolling; that
confirms the stylesheet value exactly and shows the mark reacts
continuously to scroll position through script, while the
transition itself is the measured two hundred and fifty
milliseconds. No keyframe animation runs on the homepage itself.
The single defined keyframe set belongs to a lightbox loading
spinner whose component is absent from the served homepage, so it is
listed as not built. Slider dot and lightbox control transitions
likewise belong to absent components and are not built. Scroll
reveals exist — blocks start at opacity zero in markup — but their
duration and easing were not recorded in stylesheet, script
literals, or rendered events, so they stay unclaimed.

| # | Trigger | Element/property | From → to | Duration/delay/stagger (ms) | Easing | Source |
|---|---------|------------------|-----------|------------------------------|--------|--------|
| 1 | Scroll and hover on the header mark | Logo image transform | Resting transform → script-set transform | 250 / 0 / none | cubic-bezier(.755,.05,.855,.06) | CDP rendered |
| 2 | Hover on logo container | Logo container transform | rotate(0deg) → rotate(-90deg) | 200 / 0 / none | cubic-bezier(.47,0,.745,.715) | CSS measured |
| 3 | Hover or focus on navigation link | Navigation link padding-bottom | 8px → 6px | 100 / 0 / none | ease-out | CSS measured |
| 4 | Hover or focus on navigation link | Navigation link border-bottom width | 0 → 2px solid #ffffff | 100 / 0 / none | ease-out | CSS measured |
| 5 | Scripted state change on card | Card transform | Resting transform → script-set transform | 200 / 0 / none | not stated, use default | CSS measured |
| 6 | Section enters viewport on scroll | Hero heading and section blocks opacity | 0 → 1 | not recorded | not recorded | live |
| 7 | Page load | Hero image and mark | Static, no movement observed | not recorded | not recorded | live |
| 8 | Click "WATCH PRODUCT REEL" | Lightbox dialog open | Closed → open with labelled video placeholder | not recorded | not recorded | live |
| 9 | Lightbox loading state | Spinner rotation | rotate(0deg) → rotate(360deg), infinite | 800 / 0 / none | linear | CSS measured, component absent, do not build |
| 10 | Slider dot state change | Dot background colour and colour | Resting → active | 100 / 0 / none | not stated | CSS measured, component absent, do not build |
| 11 | Lightbox control hover | Control all properties | Resting → hover | 300 / 0 / none | not stated | CSS measured, component absent, do not build |
| 12 | Anchor link click | Page scroll to section | Current position → target section | not recorded | not recorded | live |

Implementation notes for motion. Row one: attach the transition to
the logo image exactly as measured; script may update its transform
on scroll, and the transition smooths each update. Do not add a
separate keyframe animation to the mark. Row two is a pure hover
rotation of the container; combined with row one the mark feels
mechanical and precise, which is the point. Rows three and four run
together so the underline grows without layout shift. Row five has
no recorded hover transform; keep the transition declaration so any
scripted transform settles over two hundred milliseconds, but do not
invent a lift or tilt. Row six: use an intersection observer with a
modest threshold, add a visible class once, and let opacity change
plainly; under reduced motion, show content immediately. Row eight:
the dialog traps focus, closes on Escape and on backdrop click, and
contains a labelled placeholder rather than a real video file; its
opening timing was not recorded, so open it without a claimed
animation. A free alternative to any animation library is plain CSS
transitions plus the intersection observer; no library is needed.
The reference script bundle is a general page-builder runtime with
an interactions module; reproducing its behaviour with the small
script described here is sufficient and preferred.

Reduced motion. The stylesheet contains no reduced-motion block, so
nothing was measured there. As a build requirement, honour the
preference anyway: disable the logo rotation, the navigation
transition, and the card transition, show revealed blocks
immediately at full opacity, and make anchor jumps instant. This is
an accessibility requirement of the build, not a claim about the
reference.

## Responsive

Three breakpoints were measured in the stylesheet: nine hundred and
ninety-one pixels, seven hundred and sixty-seven pixels, and four
hundred and seventy-nine pixels, plus one minimum-width rule at
seven hundred and sixty-eight pixels. Behaviour: at or below nine
hundred and ninety-one pixels, section headers lose their side
padding, card titles and contact titles take full width, and the
client grid drops to three columns. At or below seven hundred and
sixty-seven pixels, the navigation link container is hidden, the
hero and section titles widen to ninety percent, and grids begin to
stack. At or below four hundred and seventy-nine pixels, the hero
heading drops to thirty pixels with thirty-six pixels line height
and full width — a rendered mobile capture at three hundred and
ninety pixels wide confirmed a thirty-pixel heading, no horizontal
overflow, and a page height of roughly six thousand nine hundred
and seventy-seven pixels — the client grid drops to two centred
columns, and cards stack in a single column with the same
twenty-four-pixel internal padding. Keep tap targets at least
forty-four pixels tall on touch screens even though the desktop
navigation links are compact. Images scale to column width with
height automatic. Nothing on the page may cause horizontal
scrolling at three hundred and ninety pixels.

## What does not exist

No video element, no canvas, no slider or carousel, no autoplay
media, no contact form, no newsletter signup, no search, no
account or sign-in, no pricing, no shop, no blog index, no separate
case-study pages, no burger menu, no cookie banner, no chat widget,
no social icon row, no phone number, no postal address, no
copyright line, and no footer sitemap. The lightbox spinner, slider
dots, and lightbox controls exist only as unused stylesheet rules
for absent components; do not build them. External destinations are
inert placeholders. If a feature is not described in this spec, it
does not exist on the page.

## Build

Build one page with this structure in order: sticky header with logo
link and three anchor links; hero section with the first heading,
statement, and square placeholder; current roles section with three
cards; project highlights section with four cards and the lightbox
dialog; previous roles section with three borderless entries;
client experience section with the wordmark strip; contact section
with the second heading, statement, email and profile links, and
the centred logo link. Use semantic landmarks: header, main,
section elements with labelled headings, footer for the closing
mark. Class names are yours to choose, but keep them descriptive and
free of any real brand text. The script does three things only:
adds the hidden starting state and reveals blocks on intersection,
updates the logo transform on scroll within the measured
transition, and operates the lightbox dialog with focus trap and
Escape handling. Everything else is CSS. Placeholder imagery is
built with framed divs, subtle gradients in the navy palette, and
visible captions; do not fetch external images. Fonts fall back to
local serif and sans stacks if the named faces are unavailable; do
not load remote font files with real foundry names in the code.

## Verify

Check each item before calling the build done. Exactly two
top-level headings, hero first and contact second, with the exact
fictional wording. Header links read Work, About, Contact with
trailing full stops and jump to the right anchors. Hovering a
navigation link shows the two-pixel underline with the padding
shift over one hundred milliseconds ease-out, with no text jump.
Hovering the logo container rotates it to minus ninety degrees over
two hundred milliseconds with the specified curve, and scrolling
keeps the logo image transition at two hundred and fifty
milliseconds with its curve. Cards show the translucent surface,
eight-pixel radius, and two-hundred-millisecond transform
transition with no invented hover lift. The lightbox opens from
the reel link, traps focus, and closes on Escape. With JavaScript
disabled, every block is visible. With reduced motion enabled, no
rotation, transition, or reveal animation runs. At three hundred
and ninety pixels wide there is no horizontal overflow, the hero
heading measures thirty pixels, navigation links are hidden, and
cards stack. No real names, brands, places, prices, phone numbers,
or external image requests appear anywhere. The email and profile
links use the fictional placeholder destinations given in this
spec, written so they never end a sentence in prose.
