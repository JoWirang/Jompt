---
title: Vitrine Studio for Startups
sourceUrl: https://www.ecrin.digital
siteType: Agency & Studio
author: agot
tags: design engineering studio, startup websites, mobile apps, pricing, scroll motion
---

# Vitrine Studio for Startups

## Role

You are a front-end developer building the home page of Vitrine Studio, a
fictional small independent studio where design and engineering are done by
the same hands. The studio designs and codes custom websites and mobile apps
for funded business-to-business startups and established small companies that
need a site or product carrying more weight than a template can. Build one
self-contained page with semantic HTML, one stylesheet, and one script. No
build step and no framework are required: plain HTML, CSS, and vanilla
JavaScript are enough, with an optional animation library for the two
scroll-scrubbed effects described below. Every name, client, person, city,
award, and figure in this specification is fictional; build exactly what is
described and invent nothing beyond it.

## Goal

A first-time visitor should understand four things within one screen: this
is a design and engineering studio for funded startups, design and code come
from the same hands, a site can be live in four to fourteen weeks, and the
client owns all the code. Below the hero the page proves that claim in a
fixed order: a client marquee, an about block with hard numbers, four
selected works with hover video, two service crafts, a four-step process,
two launch packages plus four smaller offers, client proof with an awards
stage, five resource guides, a booking contact section, and a very large
footer. The visual character is near-monochrome: white and near-black
surfaces, hairline borders, one small iridescent orb as the only colour
event, dot-matrix decorations, and generous ninety-six to one-hundred-forty
four pixel section padding on desktop.

## Rules

- Fictional brand throughout: the studio is Vitrine Studio, its founder is
  Adrian Vale, and every client, product, and award named below is invented.
  Never name a real studio, client, app, award body, or technology company
  as if it were a partner; generic craft words such as React, Astro, and
  WebGL may appear only as skill labels in lists.
- No currency symbols anywhere, and no amount written with digits plus a
  currency code. Every amount is written in words, for example "from six
  thousand, and you own all the code" and "from seventy-nine a month",
  exactly as given in the pricing section. Counts, weeks, percentages, and
  install numbers stay as numerals.
- Contact details use a reserved example domain, written mid-sentence like
  this: write to hello@vitrine.example for a first reply within one working
  day, and the sentence continues after the address. Never place an example
  address at the end of a sentence, and never let a full stop follow the
  example domain directly.
- No photographs of people. Work thumbnails are labelled placeholder panels
  with captions naming what belongs there, for example "Placeholder: finance
  dashboard on a laptop screen, no people". Client logos are plain text
  wordmarks, never traced artwork, and testimonial avatars are initials
  monograms.
- Motion values are exact. Use the millisecond durations and cubic-bezier
  curves in the motion table; the reveal system runs at eight hundred
  milliseconds, image reveals at one thousand one hundred milliseconds, and
  ordinary hover colour changes at two hundred milliseconds. Do not
  substitute longer generic transitions.
- Respect prefers-reduced-motion: under that media query the marquee, the
  orb spin, and every dot-matrix animation stop, the word-by-word opacity
  scrub and the custom cursor are disabled, smooth scrolling is off, hover
  videos never autoplay, and all revealed content is shown in its final
  state immediately with no translate offset.
- The page must work with JavaScript disabled: all copy, prices, and links
  are readable in sequence, the mobile menu anchors remain reachable, and
  the script only adds reveal, cursor, marquee duplication, awards staging,
  and smooth-scroll behaviour as enhancement. Content must never stay
  invisible because a script failed; the hidden reveal state applies only
  when a script has marked the document as scripted.

# Replica Specification

## §1 Palette and type

The palette is measured from the served stylesheets. Page white is #ffffff
and the soft card surface is #fafafa. Near-black ink is #0a0a0a, pure black
#000000 is used for the darkest panels, and the deep panel tone is #0b0b0e.
Muted text on dark surfaces is white at sixty-two percent opacity, written
in the source as the eight-digit hex #ffffff9e. Hairline borders on dark
surfaces are #ffffff29, and the translucent navigation surface is
rgb(12 12 12 / 0.55) with a border of rgb(255 255 255 / 0.1). A warm paper
tone #fffbf5 appears twice as a light section tint. The single colour event
is the twenty-four pixel orb: a conic gradient through #0b0b0e, #3b3b4a,
#a99bff at one hundred twenty degrees, #ffb08a, #8fe3ff at two hundred ten
degrees, and back to #0b0b0e at two hundred eighty degrees, blurred by
three pixels under a radial highlight. Status colours exist only in form
states: error red #b91c1c, success green #22c55e and #16a34a. There is no
brand accent colour for buttons or links; emphasis is achieved by inverting
black and white.

Type uses three families. Display headings use a geometric grotesque in the
spirit of Geist, falling back to a system sans; body copy uses an
Inter-like humanist sans at light weight for lead paragraphs; labels,
indexes, and metadata use a monospace stack at eleven pixels, uppercase,
with letter-spacing of 0.08em and line-height of sixteen pixels. The hero
headline is clamp(2.6rem, 7.2vw, 7.5rem), weight four hundred,
letter-spacing minus 0.045em, line-height 0.98, maximum width twenty
characters, and it uses mix-blend-difference so it inverts over the hero
media. Section headings are clamp(2rem, 4.4vw, 4.25rem) with
letter-spacing minus 0.035em and line-height 1.05. Lead paragraphs are
sixteen pixels rising to eighteen at the medium breakpoint, line-height
1.625, maximum width about thirty-six rem. The footer wordmark is
clamp(3rem, 8vw, 7rem), weight five hundred, letter-spacing minus 0.04em,
line-height one. Section padding is ninety-six pixels vertical on mobile
and one hundred forty-four pixels from the medium breakpoint, with
horizontal padding of twenty-four, forty-eight, and ninety-six pixels at
the small, medium, and large breakpoints. Cards use a sixteen pixel radius,
large panels twenty-four pixels, and pills are fully rounded. The two
named easing tokens are an ease-out quint, cubic-bezier(0.23, 1, 0.32, 1),
used by every reveal, and an ease-out cubic, cubic-bezier(0.215, 0.61,
0.355, 1), used by buttons and navigation; a third curve,
cubic-bezier(0.22, 1, 0.36, 1), drives the awards stage, and an in-out
cubic, cubic-bezier(0.645, 0.045, 0.355, 1), is defined for symmetric
moves. The default utility transition is one hundred fifty milliseconds
with cubic-bezier(0.4, 0, 0.2, 1), but almost every component overrides it
with the exact values in the motion table.

## §2 Navigation and mobile menu

A fixed navigation bar sits at the top with a high stacking order. On the
left, a logo group pairs the wordmark "Vitrine Studio" with a copyright
mark; in the centre or right, a links group holds Work, Apps, Studio,
Newsroom, Pricing, and Contact; then a language toggle reading "EN / FR";
then a primary pill button "Book a call". The groups sit on the translucent
dark surface with a hairline border and backdrop blur, and the whole bar
inverts its ink when it passes over light sections: navigation colour
transitions at two hundred milliseconds ease, group background and border
at two hundred fifty milliseconds with the ease-out cubic. Link hover is a
colour and background change at two hundred milliseconds ease. The menu
button scales with a one hundred twenty millisecond ease-out cubic press
transition, and its two burger strokes rotate at two hundred fifty
milliseconds with the ease-out quint into a close cross. A scroll progress
indicator fades in at three hundred milliseconds ease-out once scrolling
starts.

The mobile menu is a full overlay panel. Closed, it is transparent,
translated slightly, and visibility hidden with the visibility flip delayed
by two hundred fifty milliseconds; open, opacity runs two hundred fifty
milliseconds ease-out, transform three hundred milliseconds ease-out
quint, and visibility flips immediately. Its six numbered links, 01 Work
through 06 Contact, each rise and fade at two hundred fifty and three
hundred milliseconds with a stagger delay of sixty milliseconds plus
thirty-five milliseconds per index. Below the links sit the email address
hello@vitrine.example in mid-sentence form, the line "Remote, Marenna",
and a live local clock reading "--:-- CET" before script fills it in. A
"Book a call" button and a Close control complete the overlay. A small
studio banner for other design studios can slide in at the bottom with a
four hundred millisecond transform and three hundred millisecond opacity;
its copy reads "Design studio? We code your designs, white label or
credited." with a "Book a twenty-minute call" action.

## §3 Hero

The hero is a padded panel, eight pixels of page padding on mobile and
twelve from the medium breakpoint, containing a full-viewport composition.
A dot-matrix field of small square dots animates behind or beside the
headline: dots ripple, spiral, and chase in rings on a shared cycle whose
base period is one thousand five hundred milliseconds, with rendered dot
animations measured at about one thousand one hundred eleven milliseconds
for the spiral and ring patterns and one thousand two hundred milliseconds
for the echo ripple, each dot delayed by a fraction of the cycle so waves
travel across the grid. Dot opacity steps through base sixteen percent,
mid thirty-two percent, and peak one hundred percent. A separate square
nine-by-nine dot motif runs a five thousand two hundred millisecond cycle,
and a circular motif steps through twelve positions with steps(12, end).
The exact per-dot delay formula is a per-element custom property; reproduce
the travelling-wave effect with delay proportional to dot distance from an
origin, and label the precise formula as not recorded rather than guessing
a closed form.

The headline reads "The design and engineering studio for funded B2B
startups." in the display face described above, revealed with an eight
hundred millisecond opacity and transform transition, delay one hundred
milliseconds. The lead paragraph follows at delay two hundred milliseconds:
"Design and code by the same hands, for your website and your mobile app.
Live in four to fourteen weeks, from six thousand, and you own all the
code." An awards line lists five fictional mentions separated by middle
dots: an honourable mention, a site of the day, a design award, a small
agency award for the previous year, and a drawing app with more than two
hundred ten thousand installs. Two calls to action follow: a primary pill
"Book a twenty-minute call" and a quiet link "See our work". Buttons
transition transform at one hundred twenty milliseconds ease-out cubic on
press, background, border, and shadow at two hundred milliseconds ease,
and their arrow translates at two hundred milliseconds ease-out cubic on
hover. The twenty-four pixel iridescent orb described in the palette
section spins its conic gradient on a nine thousand millisecond linear
infinite rotation and sits beside the primary call to action. A muted,
looping, inline hero video panel may sit behind the headline with
mix-blend-difference type over it; it has no controls, is hidden from
assistive technology, and is replaced by a still placeholder panel under
reduced motion.

## §4 Client marquee and about

Directly under the hero, a marquee band labelled "Teams we have worked
with" scrolls fictional client wordmarks: Fernloop, Cartwright, Aldergrove,
Pause Studio, Viewline, Hearloop, Monteverde, Auric, Captain Fox, The Open
Commons, Dodds, Aquabranch, and Vesperline.
The track is a flex row of maximum content width, duplicated so the loop is
seamless, translating to minus fifty percent over thirty-eight thousand
milliseconds linear infinite. Edge fading uses a mask gradient that is
transparent at both ends and opaque from eight percent to ninety-two
percent. Under reduced motion the animation is removed entirely and the
wordmarks sit static.

The about section is indexed "(00) About" with the heading "An independent
studio where design and engineering meet, dedicated to transforming
ambitious visions into award-winning digital products." The body copy is a
word-by-word scroll scrub: nineteen or more word spans start at opacity
one half and reach full opacity one by one as the block crosses the
viewport, driven by a scroll trigger starting at "top eighty percent" and
ending at "bottom forty-five percent", scrub smoothing of zero point four,
stagger of eighty milliseconds between words in timeline units, and linear
easing. The scrub library loads lazily only after the first pointer, wheel,
touch, or key interaction and only when the block is within six hundred
pixels of the viewport; under reduced motion the words are simply full
opacity. A question heading "What is Vitrine Studio?" introduces three
paragraphs: the studio is small and independent, founded in twenty
twenty-three by Adrian Vale, deliberately staying small, taking a handful
of projects a year so the people who scope the work design and ship it;
clients are funded startups and established small companies; the team works
in English and French, remotely, across three invented regions. A stat row
of four cells with hairline top borders shows "Founded twenty twenty-three",
"Awards and mentions five", "Drawing app installs more than two hundred ten
thousand", and "Projects from six thousand". Stat cells reveal with the
standard eight hundred millisecond transition and delays of zero, sixty,
one hundred twenty, and one hundred eighty milliseconds across the row.

## §5 Selected work

The work section is indexed "(01) Work" with the heading "Selected work."
Four large case rows follow, each a sixteen-by-ten media panel with a
hairline border, an index number, a title, a category and year line, a
discipline line, and a one-sentence outcome. The invented cases are: one,
"Viewline, a finance website shipped in four weeks", Web, year written as
twenty twenty-six, Development, outcome about a four-week build rated five
out of five by the client marketing lead; two, "Hearloop, an award-winning
support platform website", Web, Development with partners, a scroll-driven
site with two fictional honours; three, "Auric, a digital platform for a
street-art agency", Web, an editorial magazine-like stage for an urban art
agency in the invented city of Marenna; four, "Drawloop, draw and it moves
instantly", Product design, an animated drawing app with a native engine
used by more than two hundred ten thousand people across three platforms.
Media panels reveal as images: opacity from one percent and scale from
1.03 to natural size over one thousand one hundred milliseconds ease-out
quint. Each panel contains a muted looping inline video at nine hundred
sixty by six hundred that fades in at two hundred fifty milliseconds ease
when playing; videos preload nothing, have no picture-in-picture, are
hidden from assistive technology, and play on hover or when scrolled into
view on touch devices. A custom cursor badge follows the pointer over work
rows on fine-pointer devices only: it fades at two hundred milliseconds
ease-out, scales at two hundred fifty milliseconds ease-out quint, and its
position is smoothed with a quick-to tween of four hundred fifty
milliseconds power3.out on both axes, snapping instantly to the entry
point on pointer enter and hiding on leave. Under reduced motion the
smoothing duration is zero and the badge still appears without travel lag.
Below the rows, an "All works" link and a playful line "Our own game:
Pawzzle, a cozy cat block puzzle" with a
"View" action close the section.

## §6 Services and process

Services are indexed "(02) Services" with the heading "Two crafts, one
team, from design to code." Two large cards follow. Card one, "Websites and
platforms", explains that design and code come from the same hands so the
approved site is the site that ships, fast, accessible, and alive in
motion; its tag list is Art direction, UI and UX design, Motion and WebGL,
Astro and Next.js as generic skill labels, Headless CMS, and SEO and
performance. Card two, "Mobile applications", covers iOS and Android from a
single cross-platform codebase with the same care for motion, noting the
founder co-created drawing app passing two hundred ten thousand installs;
its tags are Product design, Cross-platform apps, Native modules, Fluid
animations, Store release, and Maintenance. Each card has a circular arrow
button whose background, colour, and rotation transition at two hundred,
two hundred, and two hundred fifty milliseconds ease on hover. Tags are
pills whose background, colour, and border transition at two hundred
milliseconds. Inline text links use an underline background-size sweep at
two hundred fifty milliseconds ease-out cubic, with their arrow translating
at two hundred milliseconds.

Process is indexed "(03) Process" with the heading "From first call to
launch, in four steps." Four step cards, each a minimum height of eighteen
rem on desktop with a sixteen pixel radius, reveal at eight hundred
milliseconds with delays of zero, eighty, one hundred sixty, and two
hundred forty milliseconds. Step one, "Within twenty-four hours, First
call": a short call about product, users, and goals. Step two, "Roadmap,
from one thousand five hundred, deducted": a paid scoping of one to two
weeks covering goals, architecture, design direction, and a fixed price in
three options, nothing starting before sign-off. Step three, "Same hands,
Design and build": mockups, prototypes, then code, with regular check-ins
and a live preview link. Step four, "And beyond, Launch": go live or ship
to stores, SEO, monitoring, and iterations, and the client owns the code.
Step cards transition background, colour, and translate at two hundred
milliseconds ease on hover, lifting slightly.

## §7 Pricing

Pricing is indexed "(04) Pricing" with the heading "Two ways to launch
your site." Two large package cards sit side by side on desktop. Package
one, "Marketing website, Launch Sprint": a five to nine page site that
explains the product and converts, from six thousand, four to eight weeks,
with rows Design custom design, Motion polished motion, Story a dash, CMS
included, Languages English and French, and SEO technical and readable by
AI. Package two is the dark card, "Immersive website, Signature": a site
people remember, built to award-winning standards, from twelve thousand,
eight to twelve weeks, with rows Design plus full art direction, Motion
plus real-time 3D and advanced motion, Story plus scroll storytelling, CMS
included, Languages English and French, and SEO technical and readable by
AI. Each card ends with a "Book a twenty-minute call" button. The dark card
reveals with a delay of eighty milliseconds against the light card at zero.
Below, a smaller offers list headed "(Apps, platforms and after launch)"
has four rows with arrows: three, App, iOS and Android, from twelve
thousand; four, Platform, web application, from fifteen thousand; five,
Care, twelve-month plan, from seventy-nine a month; six, Partner, four
days a month with a three-month minimum, from two thousand two hundred a
month. Row arrows transition background and colour at two hundred
milliseconds ease. A footnote states prices exclude tax, every project
starts with a Roadmap from one thousand five hundred deducted if signed
within thirty days, and a "See pricing" link follows. All amounts stay in
words exactly as written here; never add a symbol or code.

## §8 Proof, awards, and resources

Proof is indexed "(05) Proof" with the heading "What our clients and the
industry say." Four testimonial quotes appear with invented names and
roles: a co-founder and marketing lead praising effortless communication
and a final product that raised the bar; a chief executive praising a fast,
polished result; a chief executive praising ownership of a complex booking
system; and a co-founder praising generous, on-point input. Quotes are
plain text with initials monograms, never photographs. Beside or below the
quotes, an awards stage lists five honours: a site of the day, a star
award, a special kudos, a best small agency award, and an honourable
mention, under the heading "Awards and mentions, zero five". The active
award name is full ink while inactive names sit at sixteen percent ink,
colour transitioning at four hundred fifty milliseconds with
cubic-bezier(0.22, 1, 0.36, 1). The active award meta line fades and slides
from minus six pixels at four hundred milliseconds. A stage panel of height
minimum of twenty-six rem or seventy-eight viewport widths moves vertically
to align with the active row, transform transitioning at seven hundred
milliseconds cubic-bezier(0.22, 1, 0.36, 1), while stacked award cards
cross-fade at five hundred fifty milliseconds opacity and six hundred
fifty milliseconds transform, their images at five hundred fifty
milliseconds ease. Activation follows pointer enter and focus on desktop,
and on scroll it follows progress through a trigger from "top seventy-two
percent" to "bottom forty-two percent", mapping progress to the nearest of
the five rows. On smaller screens the stage does not translate.

Resources are indexed "(06) Resources" with the heading "Guides to plan
your project well" and a lead line about budgets, timelines, and technical
choices walked through before starting, free to read. Five guide rows with
kind labels follow: a studio guide for funded startups, an award-level
website guide covering jury criteria, budget, and timeline, a case study of
the support platform site, a finance product case study, and a guide to
designing for AI-native business software. An "All resources" link sits
beside the heading. Rows reveal with the standard eight hundred millisecond
transition and small stagger delays.

## §9 Contact and footer

Contact is indexed "(07) Contact" with the heading "Let's build something
great together." A booking panel offers a twenty-minute call with the
founder who leads every project, no slides and no sales script, listing
three agenda points: the product, users, and what the site or app must
achieve; a first idea of scope, timeline, and budget; and a clear next
step, a Roadmap or an honest no. A calendar embed area shows "Loading the
calendar" until script replaces it; in the replica it is a labelled
placeholder panel. Beside it, a short form invites the visitor to tell what
they are building, a new site, a redesign, or a mobile app, promising a
reply within twenty-four hours and noting the next step is a Roadmap from
one thousand five hundred, deducted from the project. The email line reads
hello@vitrine.example in mid-sentence form with following copy, never at
sentence end.

The footer is a dark panel with twelve pixels of page padding. A link index
lists thirteen numbered destinations: Works, Mobile apps, Pawzzle,
Pixel Pups, framework agency pages, About
us, Newsroom, Pricing, Contact, and Legal notice. Social links for five
networks appear as text labels in parentheses. A giant line asks "Ready to
build something people can't ignore?" with a "Book a call" action. The
footer wordmark in clamp(3rem, 8vw, 7rem) with mix-blend-difference
reveals at eight hundred milliseconds. Footer links reveal with stagger
delays stepping by fifty milliseconds up to about six hundred milliseconds,
and their hover opacity transitions at two hundred milliseconds with
cubic-bezier(0.33, 1, 0.68, 1); social icons translate at three hundred
milliseconds cubic-bezier(0.22, 1, 0.36, 1) on hover. The bottom row reads
copyright twenty twenty-six Vitrine Studio, all rights reserved, design and
engineering studio, websites and mobile apps for business startups, remote
in the invented region of Marenna, with a live clock and a UTC offset label.

## §8A Motion Table

Sources: CDP means rendered animation events captured from the live page in
a headless browser during load and scroll; CSS means values measured in the
served stylesheets including inline style blocks, with reduced-motion
blocks stripped before counting; JS means literals measured in the served
scripts. Where CDP and CSS disagree, CDP wins. Unobserved behaviour is
marked not recorded and must not be invented.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Scroll into view | Reveal block opacity and transform | opacity 0, translateY 20px → opacity 1, no offset | 800 / per-element delay, commonly 0 to 240 | cubic-bezier(0.23, 1, 0.32, 1) | CDP and CSS |
| 2 | Scroll into view | Text reveal transform | translateY 12px → 0 | 800 / per-element delay | cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| 3 | Scroll into view | Image reveal opacity and scale | opacity 0.01, scale 1.03 → opacity 1, scale 1 | 1100 / 0 | cubic-bezier(0.23, 1, 0.32, 1) | CDP and CSS |
| 4 | Page load | Hero headline reveal | hidden → shown | 800 / delay 100 | cubic-bezier(0.23, 1, 0.32, 1) | CDP |
| 5 | Page load | Hero lead reveal | hidden → shown | 800 / delay 200 | cubic-bezier(0.23, 1, 0.32, 1) | CDP |
| 6 | Continuous | Client marquee track transform | translateX 0 → minus 50 percent, loop | 38000 / 0 | linear | CDP and CSS |
| 7 | Continuous | Orb conic gradient rotation | rotate 0 → 360 degrees, loop | 9000 / 0 | linear | CDP and CSS |
| 8 | Continuous | Dot-matrix spiral and ring dots | opacity and scale wave, loop | about 1111 / per-dot delay 0 to about 1067 | linear | CDP |
| 9 | Continuous | Dot-matrix echo ripple dots | opacity wave, loop | 1200 / per-dot delay 0 to 672 | linear | CDP |
| 10 | Continuous | Dot-matrix base cycle token | shared cycle for ripple family | 1500 base, variants scaled by factors such as 0.46 to 1.3 | cubic-bezier(0.42, 0, 0.58, 1) or ease-in-out | CSS |
| 11 | Continuous | Square nine dot motif | stepped dot sequence, loop | 5200 / per-dot delay | not recorded | CSS |
| 12 | Continuous | Circular dot ring | twelve stepped positions, loop | 1500 / per-dot delay | steps(12, end) | CSS |
| 13 | Scroll scrub | About words opacity | 0.5 → 1 word by word | scrub 400 smoothing / stagger 80 | none, linear | JS |
| 14 | Hover or in view | Work video opacity | 0 → 1 when playing | 250 / 0 | ease | CDP and CSS |
| 15 | Pointer move over work | Custom cursor position | follows pointer with lag | 450 quick-to / 0 | power3.out | JS |
| 16 | Pointer enter or leave work | Custom cursor opacity and scale | hidden → shown and back | 200 opacity, 250 scale / 0 | ease-out, cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| 17 | Award row active | Award name colour | ink at 16 percent → full ink | 450 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 18 | Award row active | Award meta opacity and transform | opacity 0, translateX minus 6px → shown | 400 / 0 | ease and cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 19 | Award row active | Awards stage transform | aligns to active row | 700 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CDP and CSS |
| 20 | Award row active | Award card opacity and transform | stacked card → front card | 550 opacity, 650 transform / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CDP and CSS |
| 21 | Hover | Button transform, background, border, shadow | rest → hover and press | 120 transform, 200 colours / 0 | cubic-bezier(0.215, 0.61, 0.355, 1), ease | CSS |
| 22 | Hover | Button arrow transform | rest → shifted | 200 / 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS |
| 23 | Scroll over light section | Navigation colour and group surface | dark surface → light surface | 200 colour, 250 surface / 0 | ease, cubic-bezier(0.215, 0.61, 0.355, 1) | CDP and CSS |
| 24 | Menu open | Mobile menu opacity, transform, visibility | hidden → shown | 250 opacity, 300 transform / visibility delay 250 when closing | ease-out, cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| 25 | Menu open | Mobile menu links | hidden → shown | 250 opacity, 300 transform / delay 60 plus 35 per index | ease-out, cubic-bezier(0.23, 1, 0.32, 1) | CSS |
| 26 | Hover | Service arrow background, colour, rotate | rest → hover | 200, 200, 250 / 0 | ease | CSS |
| 27 | Hover | Process step card background, colour, translate | rest → lifted | 200 / 0 | ease | CSS |
| 28 | Hover | Inline link underline background-size | 0 → full width | 250 / 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS |
| 29 | Scroll | Scroll progress opacity | hidden → active | 300 / 0 | ease-out | CDP and CSS |
| 30 | Page transition | View transition old and new root | fade out and fade in | 400 out, 500 in, group 600 to 900 / 0 | cubic-bezier(0.33, 0, 0.67, 1) | CSS |
| 31 | Smooth scroll | Wheel and touch smoothing | native scroll → eased scroll | duration 1200, lerp 0.08, touch lerp 0.08 | not recorded | JS |
| 32 | Banner appears | Studio banner transform and opacity | off-canvas → shown | 400 transform, 300 opacity / 0 | cubic-bezier(0.22, 1, 0.36, 1), ease | CSS |
| 33 | Hover | Footer link opacity, social icon transform | rest → hover | 200 link, 300 icon / 0 | cubic-bezier(0.33, 1, 0.68, 1), cubic-bezier(0.22, 1, 0.36, 1) | CSS |

Library notes: the word scrub and awards scroll mapping use a GSAP-style
scroll trigger loaded lazily after first interaction; a free alternative is
IntersectionObserver plus requestAnimationFrame interpolation of word
opacity from scroll progress. Smooth scrolling uses a Lenis-style lerp of
0.08 with duration one thousand two hundred milliseconds; a free
alternative is native scrolling with scroll-behavior smooth, accepting a
different feel. The custom cursor uses a quick-to tween; a free alternative
is a requestAnimationFrame lerp toward the pointer. Reduced-motion
fallback: every row above collapses to its final state, loops stop, scrub
and cursor smoothing are disabled, and videos show still placeholders.

## Responsive

Breakpoints measured in the stylesheets are forty rem, forty-eight rem,
sixty-four rem, and eighty rem from the utility layer, plus component
queries at six hundred forty pixels maximum, seven hundred sixty-eight
pixels minimum, and one thousand twenty-four pixels minimum, with hover
and pointer queries gating cursor and hover effects. The captured mobile
pass at a narrow viewport measured the hero headline at about forty-one
point six pixels with no horizontal overflow. On mobile the navigation
collapses to logo, language, call button, and burger; work rows stack with
media first; services, process, and pricing cards stack in one column;
section padding drops to ninety-six pixels vertical and twenty-four
horizontal; the awards stage stops translating and cards stack; the footer
index wraps and the giant wordmark scales by viewport width. On desktop,
section headings span nine of twelve columns with the index label in the
first three, pricing cards sit two across, process steps four across, and
the awards stage translates beside its list. Pointer-fine and hover-capable
devices get the custom cursor and hover video; coarse pointers get tap
targets and in-view video only.

## What does not exist

There is no pricing calculator, no currency selector, no shopping cart, no
account login, no search field, and no newsletter form on this home page.
There is no photograph of any person, no traced client logo artwork, and no
map. There is no hero carousel; the hero is one composition with dot-matrix
motion and optional video. There is no chat widget. The calendar is an
embed placeholder, not a built booking system. Exact per-dot delay formulas
for the dot-matrix field, the precise hero video poster frame, and any
analytics behaviour are not recorded and must not be invented. No source
maps were served with the measured stylesheets or scripts, and no behaviour
beyond load, scroll, hover, menu, awards, and booking actions was observed.

## Build

Build one page with semantic landmarks: header navigation, main with hero,
marquee, about, work, services, process, pricing, proof, resources, and
contact sections in that order, then footer. Use CSS custom properties for
the palette, the three easing tokens, and the dot cycle. Implement reveals
with one IntersectionObserver adding an in-view class, honouring per-element
delay custom properties; implement the marquee by duplicating the track
content once and translating minus fifty percent; implement dot-matrix
fields as grids of spans with per-dot delay custom properties; implement
the word scrub, awards stage, and custom cursor in vanilla script or with
a free animation library, loading heavy code lazily after first
interaction. Videos are muted, looping, inline, preload none, with
placeholder posters. Keep every amount in words, every name fictional, and
the example email mid-sentence.

## Verify

Check that the hero headline, lead, awards line, and both calls to action
are visible without script; that reveals run at eight hundred milliseconds
and image reveals at one thousand one hundred; that the marquee loops in
thirty-eight seconds with faded edges; that the orb spins in nine seconds;
that about words brighten one by one while scrolling; that work videos fade
in at two hundred fifty milliseconds and the cursor badge follows with
four hundred fifty millisecond smoothing on fine pointers; that award rows
activate by hover, focus, and scroll with the stage moving at seven hundred
milliseconds; that the mobile menu links stagger by thirty-five
milliseconds; that pricing amounts appear only in words with no symbol or
code; that no real brand, client, person, or city name appears anywhere;
that reduced motion stops every loop and shows final states; and that a
narrow mobile viewport shows no horizontal overflow with the headline near
forty-two pixels.
