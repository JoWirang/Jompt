---
title: Sahra Qamar Films
sourceUrl: https://www.sadumedia.com/
siteType: Music, Film & Entertainment
author: agot
tags: film, production, video-hero, scroll, desert
---

# Sahra Qamar Films

## Role

You are a senior front-end engineer and motion designer rebuilding a film
production house site as a faithful structural and behavioural replica. The
company, people, clients, projects, city, and copy in this specification
are fictional placeholders. Reproduce the oversized typography, desert
video atmosphere, scroll-driven headline, sticky sections, teal menu, work
grid, and measured timings exactly as specified, and do not substitute a
generic agency template with cards, gradients, and a contact form.

## Goal

Build a bold, cinematic site for Sahra Qamar Films, a fictional production
company based in the fictional city of Dunehaven. The home page opens with
a full-screen desert-sky video and a centred wordmark, then a giant
scroll-driven headline whose words appear one by one with small inline
images between them, an about statement that carries the page's single
level-one heading, a six-project work grid, a trusted-by logo row, a
three-phase services summary, a night-photograph contact call to action,
and a footer built from giant navigation words. Supporting pages cover
about with a named team, a works index with a grid and list toggle, a
services page with three phases of five items each, a contact page made of
two giant links, one project detail page pattern, and a legal page. Motion
is video plus scripted scroll effects; the stylesheet itself contains no
keyframes and no animations at all, only transitions, and that restraint is
part of the replica.

## Rules

- The home page has exactly one level-one heading, and it is the about
  statement below the hero, not the giant hero headline and not the intro
  overlay words. The works index has zero level-one headings; its giant
  WORKS word is display text only. About, services, contact, project
  detail, and legal pages each have exactly one.
- Every film still, portrait, logo, and photograph is a labelled placeholder
  panel with a caption naming what belongs there. The hero is a looping,
  muted, inline video placeholder with a desert-sky poster caption; never
  hotlink a real film, photograph, or client logo, and never reproduce a
  real person's likeness.
- There is no contact form, booking system, shop, cart, price, rate card,
  search, account, or login anywhere. Contact is a giant email link and a
  giant telephone link. Write the email as hello@sahraqamar.example in the
  menu, contact page, and legal page, always followed by more words in the
  same sentence so the address never ends a sentence. The telephone number
  is the fictional placeholder +000 000 0000, labelled as a placeholder.
- Preserve two deliberate imperfections as fictional equivalents: one
  project title uses a shortened city spelling, Jedda-style, written here
  as the fictional Dunehaven E-Prix with the short spelling Dunhaven in the
  project name, and the video-network social label is spelled with an acute
  accent as Viméo in the footer. Do not silently correct either.
- Preserve the mismatch between the home services summary and the services
  page: each lists five items per phase, and the two lists differ. Keep
  both versions in their places and never merge them.
- Do not invent motion values. Section 8A labels every timing by source:
  rendered capture first, then measured stylesheet values, then script
  literals, then live observation. Rendered capture of this site was
  blocked twice by a firewall page returning a forbidden response with zero
  animation events, so no row rests on rendered capture; rows rest on the
  measured stylesheet, script literals, and live observation, and anything
  unmeasured says not recorded.
- The intro overlay replays on every page load and after reload, and scroll
  resets to the top. It must still be skippable by keyboard and must never
  trap focus or block content if scripting fails.
- The measured stylesheet contains no reduced-motion handling at all: zero
  declarations. State that absence honestly in a comment and in the build
  notes rather than inventing a fallback and claiming it was observed.
  A builder may still honour reduced-motion for the intro as an
  accessibility improvement, labelled as an addition, not a replica fact.
- A cookie banner exists and is part of the replica. No accordion, slider,
  carousel, tab set beyond the grid and list toggle, or dialog other than
  the menu overlay and the video player overlay exists.

# Replica Specification

## §1 Palette and type

Measured stylesheet colours, near-black and bone with a single electric
accent family:

- Near-black ground and text: #161818
- Pure black for video wells and list inversion: #000000
- Bone for light grounds and reversed text: #eceeee
- Pure white for the centred hero wordmark: #ffffff
- Deep turquoise for menu ground and active marks: #00a8a0
- Electric turquoise accent: #00fff3
- Bone at low alpha for hairlines on dark: #eceeee33
- Near-black at low alpha for hairlines on light: #16181833
- Bone at faint alpha for panel washes: #eceeee1a
- Near-black at mid alpha for overlays: #16181866
- Near-black at strong alpha for scrims: #161818cc

Use #161818 as the dominant dark ground, #eceeee as the light ground,
#00a8a0 for the full-screen menu field, and #00fff3 sparingly for the
active-page strikethrough line, hover marks, and small accents. The desert
hero supplies its own warm sky colours through the video placeholder
poster; do not add orange or sand interface colours to compensate. Work
cards sit on #000000 wells so film stills read as cinema frames. The list
view inverts rows to #eceeee text on #000000, or the reverse, on hover.

Type system: a condensed black display face at weight 900 for giant
headlines, menu words, footer navigation, and project titles, set uppercase
with tight leading near 1.0 and slight perspective distortion on the
largest lines; and a neutral grotesque sans in medium and bold weights for
body copy, labels, credits, and buttons. Free substitutes that preserve the
contrast are Archivo Black or Anton for the display face and Inter or
Archivo for the sans. The about heading renders at about 48px on small
screens and 96px on extra-large screens. Body copy is 16px to 20px with
1.4 to 1.5 line height. Labels such as Commercial and the year are 12px to
14px uppercase with letter-spacing. Giant words are sized in viewport units
so WORKS, SERVICES, ABOUT, and CONTACT each nearly fill the footer width,
with full stops included as part of the words.

Layout constants: full-viewport hero, sticky section stacking during
scroll, a twelve-column-feeling grid with the about heading spanning the
first six columns, container padding that grows at large breakpoints, and
hairlines in the alpha tones above. Corner radius is zero throughout. There
are no drop shadows and no rounded cards. Spacing scale is built on a
0.1rem base unit with large section gaps measured in viewport height.

## Intro overlay

Every page load and every reload opens with an intro overlay carrying the
words WE ARE SAHRA QAMAR in giant display type, part of the lettering
distorted by perspective, with a small film still or video placeholder at
the centre. The overlay then clears to reveal the page and scroll position
is at the top. Duration, delay, stagger, and easing were observed live but
not recorded as measured values, and rendered capture was blocked, so
implement a short scripted reveal, label the timing not recorded in a
comment, provide a skip control and Escape handling, and exclude the intro
row from the motion count. The overlay words are not a heading.

## Hero video panel

The first home panel is a full-screen desert sky at sunrise or sunset as a
muted looping video placeholder with a poster caption describing the sky,
low sun, and empty horizon. A white wordmark for Sahra Qamar Films sits at
the exact centre, a small logo placeholder sits at the top left, and a MENU.
button with its full stop sits at the top right. Live pixel sampling of the
hero found only 3.559 percent of sampled pixels changed between two frames
about two seconds apart, with the same sky, sun, and wordmark and only a
very subtle light shift, so the hero video must move extremely slowly or
nearly hold still; no fast clouds, camera pans, or flashing cuts. Several
videos in the observation browser failed to play and rendered black, so the
poster placeholder must carry the scene on its own and the layout must not
depend on video playback. Video duration and loop point are not recorded.

## Scroll-driven headline

Below the hero, the giant line WE CRAFT CULTURE THROUGH FILM AND CONTENT
assembles as the visitor scrolls: words appear one by one in sequence, with
small inline image placeholders set into the text flow between words,
captioned as a race car, a desert road, and a uniformed figure. Sections
stick while scrolling, and the largest titles carry a perspective
distortion that makes letterforms lean as if seen from slightly below.
This is scripted scroll motion; the stylesheet has no scroll timeline and
no keyframes for it. Per-word duration, stagger, and easing were observed
live but not recorded per element. Script-literal grep of the site bundle
found the motion library set and duration literals listed in section 8A,
which may inform the implementation but must be labelled unmapped script
literals, not measured per-word values. The headline is display text, not
a heading.

## About statement panel

The about panel carries the home page's only level-one heading, written in
the markup as a sentence and rendered uppercase: A production company built
for excellence. The paragraph reads: At Sahra Qamar, we turn ideas into
powerful films, documentaries, and brand films that do not just look good,
they mean something. We are more than a production house, we are
storytellers, crafting narratives that connect, inspire, and leave a
lasting impact. A MEET SAHRA QAMAR link leads to the about page. Keep the
heading in this below-hero position; moving it into the hero breaks the
replica.

## Works grid panel

Six project cards form the home grid, each a black video well with a
placeholder still, a title in display type, and the label Commercial with a
year. The fictional projects in order are: Dunhaven E-Prix, Commercial,
2025, keeping the short city spelling in the title; Burger Barn Mini
Wrap, Commercial, 2024; Skyway Summer Is Calling, Commercial, 2025;
Terra Motors T1 Campaign, Commercial, 2025; Burger Barn Crispy Chicken,
Commercial, 2025; and Fizz Cola National Day 94, Commercial, 2024. A See
all works link leads to the works index. Hovering a card enlarges it
slightly and plays its muted preview video; the enlargement amount and
timing were observed live but not recorded. Cards must remain legible when
video cannot play, with title and label outside or over a scrim, never
dependent on the moving image.

## Trusted-by panel

A row of fictional client logo placeholders, each a labelled panel rather
than a drawn logo, sits around the centred text TRUSTED BY THE BEST.
Clearly placed names are the fictional Meridian Groupe, Terra Motors, Burger Barn, the E-Prix series,
the fictional Palm Investments, and
Fizz Cola. Additional logo placeholders may be partly obscured by the
centre heading, as some were in observation and could not be read with
certainty; caption those as additional client logo placeholders and do not
invent names for them. No statistics figures belong here, because none
could be re-verified in observation; do not add project counts, award
counts, or year counters to this panel.

## Services summary panel

The home services panel shows the three phase names PRE-PRODUCTION,
PRODUCTION, and POST-PRODUCTION in display type with the description:
Setting the stage for unforgettable storytelling. We plan, design, and
refine every detail so the shoot runs flawlessly. The home version of the
five-item lists reads: Pre-production, Creative Concept and Ideation,
Scriptwriting, Storyboarding, Casting, Location Scouting. Production,
Direction, Photography, Sound Recording, Set Design and Art Direction,
Logistics and Permits. Post-production, Editing, Colour Grading, Sound
Design and Mixing, Motion Graphics and Visual Effects, Subtitling and
Localisation. A Discover our services link leads to the services page.
Phase switching on the home panel was not fully tested in observation;
only the pre-production description was confirmed visible there, so any
home phase selector is an implementation choice labelled not recorded.

## Contact call to action and footer

The closing home panel is a night photograph placeholder captioned as an
Arabic coffee pot beside a fire with a drum and string lights, carrying
the line LET'S TALK ABOUT YOUR NEXT PROJECT and a Contact us button leading
to the contact page. The footer is giant navigation: WORKS. SERVICES. then
a logo placeholder, then ABOUT. CONTACT. each word a link in display type
with its full stop. Below sit a Legals. link, the social labels Instagram,
LinkedIn, and Viméo with the acute accent preserved, a credit line reading
Website made by Studio Lumière as the fictional builder credit, and a
copyright line for the current year naming Sahra Qamar Films. Social links
point to placeholder profiles at sahraqamar.example with descriptive words
after each address.

## Menu overlay

The MENU. button opens a full-screen turquoise overlay in #00a8a0 with
giant stacked words WORKS. SERVICES. ABOUT. CONTACT. The current page word
is white with a turquoise strikethrough line in #00fff3 across it; the
others are grey. A CLOSE. button closes the overlay. The overlay foot has
three blocks: CONTACTS with the email hello@sahraqamar.example followed by
the words write to the studio, and the placeholder telephone +000 000 0000;
VISIT US with the fictional address 12 Palm Court, Palm Quarter,
Dunehaven, labelled as a placeholder address with a placeholder map link at
sahraqamar.example followed by the words open the map; and SOCIAL with
Instagram, LinkedIn, and Viméo. A leftover French home label, Accueil,
exists in the menu markup as a builder remnant; include it as a visually
secondary home link so the imperfection is replicated rather than cleaned
up. Overlay open and close timing was observed live but not recorded.
Focus moves into the overlay, Escape closes it, and focus returns to the
MENU. button.

## Cookie banner

A banner at the bottom left reads: Sahra Qamar Films uses cookies to
understand how you interact with our website, with Learn more, Decline, and
Accept controls. Accepting dismisses the banner and the choice persists
across reload, so it does not reappear; a cookie preferences region remains
in the markup without a visible button after consent. Banner buttons
transition opacity over 500ms cubic-bezier(.23, 1, .32, 1), measured in
the stylesheet; the banner root is script injected, which is why it is
absent from served markup, and the banner was confirmed live. Decline
behaviour beyond dismissal was not verified, so implement dismissal with
stored choice and label the rest not recorded.

## Video player overlay

Project pages and the home page carry a video player overlay whose controls
are PAUSE, SOUND with OFF and ON states, FULLSCREEN, and CLOSE, present in
the markup. No audio was played during observation and several videos
reported unable to play, so implement the controls faithfully with a muted
placeholder video, a poster caption, and graceful black-well fallback.
Player open, close, and control timing are not recorded. Sound must never
start without an explicit visitor action on the SOUND control.

## About page

The about page heading is one long sentence rendered as the single
level-one heading: Sahra Qamar Films is a desert-based production house
that builds powerful content, commercials, documentaries, and brand films
that do not just look good, they mean something. A giant visual line reads
WE ARE SAHRA QAMAR as display text, with the line Crafting content that
matters since 2022. The fictional team of seven, each with a portrait
placeholder, is: Amara Khoury, Founder and Executive Director; Rana
Jaber, Director of Operations; Sami Osman, Head of Production; Hana
Alami, Producer; Mira Azar, Head of Client Services; Adel Rashid, Head of
Marketing and Public Relations; and Rami Taher, Art Director. A client
name list reads Burger Barn, the E-Prix series, Skyway, Terra Motors, Red
Dune Authority, Culture Commission, Travelhaven, Palm Investments, Fizz
Cola, Desert Development Bank, Event Investment Fund, and Talent
Foundation, all as text or labelled placeholders, never drawn logos.

## Works index page

The works index has no level-one heading. A giant WORKS display word, a
GRID and LIST toggle, and the label 22 PROJECTS head the page. Grid view
shows project still placeholders whose titles appear on hover; list view
shows twenty-two rows with project name and client, and rows invert colour
on hover to light text on black. Row titles in the fictional list include
Quality of Life for a culture and sports authority group, Burger Barn
Brand Trust Campaign, Event Investment Fund National Day 95, Burger Barn
Crispy Chicken, Dunhaven E-Prix, Skyway Summer Is Calling, Dune Arch, Burger Barn Mini Wrap, Terra Motors T1
Campaign, Desert Development Bank Anti-Fraud Campaign, Talent Foundation,
Palm Investment National Day 94, Fizz Cola National Day 94, an awareness
series covering dyslexia, multiple sclerosis, autism, and attention
disorder as four entries, Sahra Qamar Launching Promo, and Travelhaven
League. Fill remaining rows with clearly fictional commercial titles so the
count reaches twenty-two. The toggle works by pointer and keyboard, keeps
focus visible, and its transition timing is not recorded beyond the
measured duration utilities in section 8A.

## Services page

The services page heading is SERVICES as the single level-one heading. The
hero line reads PRODUCTION, FROM A TO DONE over a placeholder photograph
captioned as a race car in a tunnel. Three phases each list five items in
the services-page version, which differs from the home summary: 
Pre-Production, Creative Development, Research and Scriptwriting, Casting,
Location Scouting and Permits, Budgeting and Scheduling. Production,
Direction, Cinematography, Sound, Lighting, Art Direction and Set Design.
Post-Production, Editing, Colour Grading, Sound Mixing, Motion Graphics
and Visual Effects, Subtitling and Localisation. Numbered selectors 01, 02,
and 03 jump between phases; activating 02 under pre-production scrolls to
and opens the production section whose line begins From Action to Cut, we
bring the vision to life. Selector scroll timing and easing are not
recorded. Keep both item-list versions exactly where they belong.

## Contact page

The contact page heading is YOU BRING THE BRIEF. WE'LL BRING IT TO LIFE. as
the single level-one heading. The page is otherwise two giant links: the
email hello@sahraqamar.example followed by the words start the brief, and
the placeholder telephone +000 000 0000 labelled as a placeholder number,
each set in display type with a trailing full stop as punctuation of the
design, taking care that the email address itself is followed by words so
it never ends a sentence. Below sit VISIT US with the fictional placeholder
address and placeholder map link at sahraqamar.example followed by the
words plan a visit, and SOCIAL with Instagram, LinkedIn, and Viméo. There
is no form, no office hours table, and no embedded map.

## Project detail page

The project detail pattern uses the Dunhaven E-Prix as the worked example.
Its single heading is DUNHAVEN E-PRIX in display type, keeping the short
city spelling. A secondary heading reads YOU LIVE THE MOMENT. WE DRIVE THE
EXCITEMENT. Metadata lists Services as Pre-Production, Production, and
Post-Production; Industry as Automotive and Sports; Year as 2025. Credits
list Director, Duo The Dune Brothers;
Assistant Director, Adam Daly; Director of
Photography, Victor Credo; Executive Producer,
Sami Osman; Producer, Hana Alami. The description paragraph, fictionalised,
reads: The electric racing championship returned to the city for the first
time, and Sahra Qamar Films was there to capture the thrill. The race was
not just a race, it was a high-voltage spectacle set against the city
skyline. From the roar of electric engines to the energy of the crowds,
every second pulses with excitement. Through dynamic cinematography and
sharp storytelling, we created a film that brings the speed, precision, and
electric atmosphere of the series to life. It is more than motorsport, it
is a celebration of innovation, adrenaline, and the future of racing. A
next-project link leads to Skyway Summer Is Calling. The video player
overlay controls belong to this page.

## Legal page

The legal page heading is LEGALS. Fields list Company Name as Sahra Qamar
Films; Commercial Registration Number as a fictional placeholder number
labelled placeholder; Tax Identifier as a fictional placeholder labelled
placeholder; Headquarters as Dunehaven; Email as hello@sahraqamar.example
followed by the words for legal notices; and Design and development as
Studio Lumière with a fictional street address in a fictional city and the
email hello@studiolumiere.example followed by the words builder contact.
Navigation sections are Informations, Design and development, Legal
Disclaimer, Use of Website, Limitation of Liability, External Links, and
Data Privacy. Those sub-sections were not opened in observation, so their
body text is not recorded; write short generic placeholder paragraphs under
each and label them placeholder legal text. Link transitions on this page
use the measured default-page link value in section 8A.

## §8A Motion Table

Trust order applied per row: rendered capture, then measured stylesheet,
then script literal, then live observation. Rendered capture was blocked
twice with a forbidden response and zero animation events, so it
contributes no values; that block is recorded honestly rather than filled
with guesses. Unmeasured rows say not recorded.

| # | Movement | Trigger | Element and property | From to | Duration | Delay and stagger | Easing | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Cookie button fade | Banner state change | Accept, Close, and Save button opacity | Visible to dismissed | 500ms | 0ms | cubic-bezier(.23, 1, .32, 1) | Measured stylesheet, banner observed live |
| 2 | Short duration utility | Element state change | Elements carrying the 200ms utility | State A to state B | 200ms | 0ms | Not recorded per element | Measured stylesheet, present on home page |
| 3 | Long duration utility | Element state change | Elements carrying the 600ms utility | State A to state B | 600ms | 0ms | Not recorded per element | Measured stylesheet, present on home page |
| 4 | Base transition utilities | Element state change | Colour, opacity, and transform base utilities | State A to state B | 0ms base, real duration from the element utility | 0ms | ease | Measured stylesheet, not motion on its own |
| 5 | Medium duration utility | Element state change | 400ms utility with no home-page carrier | State A to state B | 400ms | 0ms | Not recorded | Measured stylesheet, not counted for home page |
| 6 | Lazy image fade | Image load | Lazy image loaded state | Transparent to opaque | 300ms | 0ms | Not recorded | Measured stylesheet, selector absent from home markup, not isolated live |
| 7 | Anchor transition | Anchor state change | Anchor component | State A to state B | 400ms | 0ms | Not recorded | Measured stylesheet, selector absent from home markup |
| 8 | Default-page link | Link hover on legal-style pages | Content link | Resting to hover | 200ms | 0ms | Not recorded | Measured stylesheet, other-page rule |
| 9 | Script duration literals | Scripted reveals and scroll effects | Unmapped bundle values | Varies | 200ms, 400ms, 500ms, 600ms, 700ms, 800ms, 1000ms, 1200ms, 1400ms, 3600ms | Stagger literals 31.25ms, 62.5ms, 100ms | Not recorded as array easings | Script literal grep, unmapped to elements |
| 10 | Hero desert video | Page load | Full-screen video | Sky frame to sky frame, near still | Not recorded, loop | Not recorded | Not applicable | Live observation, 3.559 percent pixels changed |
| 11 | Intro overlay | Every page load and reload | Giant words and centre still | Overlay to page | Not recorded | Not recorded | Not recorded | Live observation, excluded from count |
| 12 | Scroll headline assembly | Scroll | Headline words and inline images | Hidden to shown, word by word | Not recorded per word | Not recorded per word | Not recorded | Live observation, script driven |
| 13 | Sticky sections and perspective titles | Scroll | Section stack and giant titles | Flat to distorted lean | Scroll linked | Not applicable | Not applicable | Live observation |
| 14 | Work card hover | Card hover or focus | Card scale and preview video | Resting to enlarged and playing | Not recorded | 0ms | Not recorded | Live observation |
| 15 | List row inversion | Row hover | Works list row colours | Dark on light to light on black | Not recorded | 0ms | Not recorded | Live observation |
| 16 | Menu overlay | MENU. and CLOSE. buttons | Turquoise overlay | Closed to open | Not recorded | Not recorded | Not recorded | Live observation |
| 17 | Services phase selectors | Activating 01, 02, or 03 | Phase section scroll and open | Phase to phase | Not recorded | Not recorded | Not recorded | Live observation |
| 18 | Grid and list toggle | Toggle activation | Works index view | Grid to list | Not recorded | 0ms | Not recorded | Live observation |
| 19 | Video player controls | Player open and control use | Pause, sound, fullscreen, close | Closed to open | Not recorded | Not recorded | Not recorded | Live observation of controls, playback not verified |

Dominant measured stylesheet durations were 500ms five times, 400ms three
times, 200ms twice, 600ms once, and 300ms once, plus seven 0ms base
utilities, with no measured delays. Dominant easings were ease seven times
on the base utilities, cubic-bezier(.23, 1, .32, 1) six times as the house
ease, cubic-bezier(.25, .46, .45, .9) twice, and linear twice. There are
no keyframes and no animations in the measured stylesheet. Script-literal
grep confirmed a GSAP and ScrollTrigger style scroll system with a Lenis
style smooth-scroll layer in the bundle, duration literals at 0.2, 0.4,
0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.4, and 3.6 seconds with 0.4 and 1.4 the most
frequent, and stagger literals at 0.03125, 0.0625, and 0.1 seconds; these
are unmapped bundle values and must be labelled as such wherever used. A
free implementation stack is GSAP with ScrollTrigger plus Lenis, or plain
script with IntersectionObserver as a free alternative, preserving the
measured stylesheet transitions rather than replacing them. Scroll
behaviour: smooth scrolling, sticky section stacking, word-by-word headline
assembly tied to scroll progress, and reload resetting scroll to the top
while replaying the intro.

Reduced motion: the measured stylesheet contains zero reduced-motion
declarations. There is no fallback to replicate. State that absence in a
code comment and in the build notes; any reduced-motion handling added for
accessibility is an addition beyond the replica and must be labelled so.

## Responsive

Measured stylesheet breakpoints sit at 375px, 768px, 1024px, 1200px,
1440px, 1920px, and 2560px, with hover-only rules guarded by a hover-capable
media query and several max-height queries tightening giant type on short
viewports. The about heading steps from about 48px to 96px at extra-large
widths. Rendered mobile emulation could not be trusted because capture was
blocked by the firewall page, so no mobile heading size or overflow figure
is claimed. On small screens the hero wordmark stays centred, the MENU.
button remains reachable, giant words scale in viewport units without
overflowing, the work grid becomes one column, the trusted-by logos wrap
around the centred line, services phases stack, footer words stack with
their full stops, the contact giant links wrap without breaking the email
address mid-word, and tap targets are at least 44px tall. Hover-only
previews must have a focus and tap equivalent that shows title and label
without requiring video playback.

## What does not exist

There is no price, package, rate card, shop, cart, checkout, booking
system, contact form, newsletter field, search, account, login, accordion,
slider, carousel, map embed, statistics counter, testimonial block, client
logo artwork, or social feed embed. Statistics figures were not
re-verified in observation and must not be invented. Some trusted-by logos
were partly obscured and remain unnamed placeholders. Home services phase
switching was not fully tested. Legal sub-sections were not opened. Works
grid titles are hover or list only, not shown in the default grid. Video
motion beyond the near-still hero could not be fully verified because
several videos failed to play in the observation browser.

## Build

Build a static site with semantic landmarks, the heading counts exactly as
specified including zero headings on the works index, an intro overlay with
skip control on every page, a full-screen desert video hero with poster
placeholder and centred wordmark, a scroll-driven word-by-word headline
with inline image placeholders, sticky sections with perspective-distorted
giant titles, the about statement carrying the home heading, a six-card
work grid with hover preview, a trusted-by placeholder row, both versions
of the services item lists in their correct places, a night-photograph
contact panel, a giant-word footer preserving the Viméo spelling, a
turquoise menu overlay with the Accueil remnant and active strikethrough, a
persistent cookie banner with the measured 500ms button fade, a video
player overlay with pause, sound, fullscreen, and close controls, about,
works with grid and list toggle, services with numbered phase selectors,
contact with two giant links, a project detail pattern keeping the short
city spelling, and a legal page with placeholder fields. Keep every name,
project, client, and address fictional, keep the email
hello@sahraqamar.example mid-sentence wherever it appears, and put source
labels in comments beside each motion value.

## Verify

Check heading counts page by page: home one in the about statement, works
zero, about, services, contact, project, and legal one each. Load and
reload every page and confirm the intro replays and scroll resets. Confirm
the hero is near still over two seconds and legible with video disabled.
Scroll the headline and confirm words and inline images assemble in order
with sticky stacking. Hover and focus work cards and list rows. Toggle
grid and list and count twenty-two projects. Open the menu and confirm the
turquoise field, active strikethrough, contacts, visit block, social block,
and Accueil remnant. Accept the cookie banner, reload, and confirm it stays
gone while button fades measure 500ms with cubic-bezier(.23, 1, .32, 1).
Use the services selectors 01, 02, and 03 and confirm both item-list
versions remain different in their places. Confirm the short city spelling
in the project title, the Viméo spelling in the footer, the email address
never ending a sentence, no form or price anywhere, the reduced-motion
absence stated in comments, and small-screen layouts with no overflow and
44px tap targets.
