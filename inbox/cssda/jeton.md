---
title: Corvane
sourceUrl: https://www.jeton.com/
siteType: Finance
author: agot
tags: fintech, digital bank, orange, video hero, split text
---

# Corvane

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page marketing site for a fictional digital bank. You work from
measured values only: every duration, easing curve, colour and breakpoint
below was captured from the reference implementation's served code and its
rendered animation events, then re-skinned with an invented brand, invented
people and invented copy. Where a behaviour could not be observed, the
specification says so explicitly instead of inventing a value.

## Goal

Build one long scrolling homepage for "Corvane", a fictional app-first bank
for individuals and small companies. The page must feel warm, confident and
kinetic: a pale warm-grey ground, one saturated orange-red brand colour,
very large tight grotesque headlines, a full-bleed muted looping hero video,
character-by-character headline reveals, an orange numbered walkthrough, a
card showcase, a small currency converter, client testimonials and an
oversized closing statement above a dense legal footer. Smooth scrolling,
scroll-triggered reveals and small, fast interface transitions carry the
whole experience; there is no page reload anywhere in the journey.

## Rules

- Fictionalise everything: brand, product names, people, places, figures
  and copy in this document are invented; never substitute a real bank,
  a real regulator, a real address or a real customer.
- Money amounts are written in words (for example "eight units and
  fifty-eight hundredths"), never with currency symbols or currency codes.
- Any email or link shown in the interface uses a reserved example domain
  placed mid-sentence, for example "write to hello@corvane.example for
  help" followed by more words, never as the final token of a sentence.
- No photographs of real people. Avatars are initial monograms on coloured
  discs; lifestyle imagery is a labelled placeholder panel with a caption.
- Video is decorative only: muted, looping, inline, no controls, no audio,
  with a poster frame and a still-image fallback.
- Honour reduced-motion preferences globally even where the reference only
  disables one component (see the motion table notes).
- Keep every interactive target at least 44px tall on touch layouts.

# Replica Specification

## §1 Palette and type

Ground and surfaces:

- Page ground: #f6f6f6 (warm pale grey, set on both html and body so the
  first paint is never white).
- Card and header surface: #ffffff.
- Tinted wash panels: #fff6f5 and #fee9e6 (orange at roughly five and ten
  percent over white).
- Hairlines and dividers: #360802 at 5, 18 and 55 percent opacity steps,
  written as eight-digit hex with alpha where needed.

Brand and ink:

- Primary brand orange-red: #f73b20. Hover and pressed steps: #f74522,
  #f84d35 and the lighter #f96853; deep step for text on tint: #a21906.
- Ink: #360802, a near-black warm brown used for all body text, headlines
  and the footer legal block. Pure #000000 appears only inside media
  scrims and shadow colours.
- Secondary blue for links and informational accents: #105df1, light step
  #4984ef. Error red: #dc3636 (kept distinct from the brand orange).

Feature accent trio (used once each, as inline custom properties on three
feature cards): green #34c771, blue #477ee9, pink #fb2d54. Each card sets
its own --color value and every icon, underline and hover wash inside the
card reads from that single variable.

Type system:

- One grotesque family throughout, a neutral neo-grotesque in the spirit of
  a retail-banking sans, with Arial and system sans as fallbacks. Weights:
  regular 400 for body, medium 500 for labels and buttons, and a tight
  display weight for headlines with letter-spacing around -0.02em and
  line-height between 0.95 and 1.02.
- Fluid scale, all clamp() based: small label clamp(18px, 17.415px +
  100vw * 0.0015, 20px); body-large clamp(19px, 17.518px + 100vw *
  0.0038, 24px); subhead clamp(23px, 19.139px + 100vw * 0.0099, 36px);
  section head clamp(27px, 20.76px + 100vw * 0.016, 48px); large head
  clamp(32px, 22.484px + 100vw * 0.0244, 64px); hero-adjacent clamp(40px,
  28.105px + 100vw * 0.0305, 80px); display clamp(48px, 26.55px + 100vw *
  0.055, 120px); and the closing statement clamp(56px, 19.067px + 100vw *
  0.0947, 180px). A secondary display step clamp(72px, 57.726px + 100vw *
  0.0366, 120px) serves the card section.
- Layout grid: 16 columns, gap clamp(4px, -1.967px + 100vw * 0.0153,
  24px), outer margin clamp(16px, 2.896px + 100vw * 0.0336, 60px).
  Content max width is the viewport minus twice the margin; there is no
  fixed container cap below very wide screens.
- Radii: 12px and 16px tokens dominate cards and media; pills use a fully
  round radius; circular icon buttons use 100 percent. Media frames in
  the card section use a 20px radius collapsing to 8px on small screens.
- Breakpoints measured in the stylesheet: 1440px, 1290px, 1023px, 743px
  and 410px, plus hover-capable fine-pointer queries gating every hover
  effect, and a min-width 2000px tier that simply lets the fluid scale
  finish growing.

## §2 Header and account chooser

A fixed header sits over the hero. Left: the Corvane wordmark. Centre-left:
three menu groups labelled Personal, Business and Company. Each group
button shows its label once in the resting state and reveals a dropdown
panel on hover (fine pointers) or tap: Personal contains "Corvane Card"
and "Fees"; Business contains "Business Banking" and "Growth Network";
Company contains "About", "Newsroom", "Partnerships", "Media Assets" and
"Release Notes". Right: a language selector showing a two-letter code, a
"Log in" text button and a filled orange "Sign up" pill whose label is
split into individual characters for the hover roll described in the
motion table.

On scroll the header compacts: vertical padding, background colour and
shadow transition together over 300ms ease (rendered capture), the menu
button and language code font-size step down over the same 300ms, and the
bar gains a white background with a soft shadow once it leaves the hero.
The dropdown panel itself animates padding-top over 300ms ease while its
links fade in.

Activating "Sign up" (or the hero call to action) opens an account chooser
overlay, not a form. It is headed "Open an account" and offers two large
rows: "Corvane Individual — for you and your money" and "Corvane Business —
for companies and teams", with the reassurance line "Takes about three
minutes, no paperwork" beneath. The companion "Log in" overlay is headed
"Choose how you bank", repeats the same two rows, and closes with the
security line "Device verification and a six-digit PIN on every sign-in".
Both overlays are full-height sheets on mobile and centred panels on
desktop; the exact open and close choreography of these sheets was not
observed live, so implement them with the measured generic panel values
in the motion table and mark nothing fancier.

A cookie notice slides in from the bottom edge once, transform 240ms ease
(rendered capture), with accept and settings actions; under reduced
motion its transition is removed entirely, which is the one explicit
reduced-motion rule measured in the reference stylesheet.

## §3 Hero

The hero fills the first viewport. Behind everything, a 3840 by 2160 muted
looping video (poster frame first, object-fit cover) shows abstract
labelled placeholder footage of everyday payments; it fades from opacity 0
to 1 over 1200ms ease-out once it can play (rendered capture), so the pale
ground is what the visitor sees first. Over it, left-aligned on the grid,
the headline "One app for all needs" is set in the display clamp, split
into per-character spans grouped by word so lines never break mid-word.
Each character sits inside an overflow-hidden mask; on load the characters
rise from translateY(110 percent) to 0 over 500ms with
cubic-bezier(.165,.84,.44,1), delayed by 120ms plus 7ms per character
index, exactly as measured. A supporting line reads "Single account for
all your payments." and a small "Scroll" cue with a thin vertical rule
sits at the bottom edge.

Six small coin discs loop in the hero foreground on a 2000ms linear cycle,
phase-shifted by delays of 333ms, 667ms, 1000ms, 1333ms, 1667ms and
2000ms (rendered capture): each coin flips and settles in turn so the row
ripples continuously. Two colour variants of the loop exist, a neutral
disc and an orange disc. On the mobile capture the hero headline renders
at 48px with no horizontal overflow; keep that as the acceptance check at
390 by 844.

## §4 Unify section with three actions

A white section headed "Unify your finances" presents three action tabs —
Add, Send, Exchange — above a large media panel. Switching tabs swaps the
panel media (a 2880 by 2160 muted loop per action) and the caption; the
active tab carries an orange underline that slides between tabs. The tab
switch timing was not isolated in capture, so use the measured interface
standard of 300ms cubic-bezier(.2,0,0,1) for the underline transform and
200ms cubic-bezier(.25,.46,.45,.94) for the media crossfade, and label
both as derived from the stylesheet census rather than observed.

Below, three feature cards sit in a row, each tinted by its own accent
variable (green #34c771, blue #477ee9, pink #fb2d54): "All currencies, one
app — move your money across the region"; "Add or send in a few taps —
easily add or send money from your account"; "Fifty-plus payment methods —
connected with more than twenty-five countries and fifty payment
methods". A fourth wide strip closes the section: "Fast and safe
transactions at your fingertips." Cards lift and their accent wash deepens
on hover over 200ms; the five square 1080 by 1080 muted loops embedded in
this and the following sections autoplay only while in view and pause off
screen, which is an implementation requirement, not an observed timing.

## §5 Orange walkthrough

A full-bleed orange (#f73b20) section, white text, headed "Simple, fast
and safe" in two stacked lines. Five numbered steps run horizontally on
desktop and stack on mobile: 01 Account, 02 Add, 03 Method, 04 Review,
05 Done. A progress line fills as the section scrolls through the
viewport, driven by scroll position rather than time; each step number
and label brightens from 40 percent to full white as the line reaches it.
A "Restart" text button with the character-roll hover resets the sequence
to step one. The scroll-linked fill is a scrubbed animation: implement it
with a scroll trigger scrubbing scaleX from 0 to 1 with linear easing,
because the script bundle's dominant scroll pattern is a scrubbed tween
with ease "none"; the exact scrub smoothing value was not isolated and
must not be invented beyond a plain scrub.

## §6 App hero and card overview

A pale section headed "All your finances, in one app." with the line "Join
more than a million happy users today" and a "Get started" pill. A phone
placeholder panel (labelled, with a drawn interface skeleton: balance row,
action buttons, transaction list) tilts slightly toward the pointer on
fine-pointer devices; pointer-tilt angles were not measured, so keep the
tilt under four degrees and treat it as an enhancement that disappears on
touch and under reduced motion.

The card section follows: eyebrow "Corvane Card", headline "Contactless
payments? Sure. Spending limits? Check. Card freezing? Also check." set
across three lines, then a large 1960 by 1240 muted looping media panel
with 20px radius showing a labelled placeholder of the physical card, and
the subhead "Corvane Card: your go-to for every purchase" with a "Learn
more" character-roll link. Card artwork is a flat orange rectangle with
the wordmark, a chip rectangle and a contactless glyph drawn in vector;
no real card numbers, no real scheme logos.

## §7 Currency converter

A centred section on the tinted wash, headed "Exchange — convert cash
easily." Two large fields sit side by side with a swap button between
them. The left field is a number input (minimum zero, maximum one hundred
thousand, placeholder one hundred) labelled with a fictional currency name
in words, for example "harbour credits"; the right field shows the
converted result in a second fictional unit, for example "meadow marks",
with the example result written in words as "eight and fifty-eight
hundredths". Typing updates the result immediately; the swap button
rotates 180 degrees over 300ms cubic-bezier(.645,.045,.355,1) and exchanges
the two labels. A footnote states the rate is indicative and fictional.
No currency symbols, no currency codes, no live rates anywhere.

## §8 Testimonials

Headed "Hear it from our clients" with a "Recommended" badge. Four
testimonial cards in a row (a swipeable strip on mobile), each with a
monogram disc, an invented name and a short invented quote: for example
"Very happy with the app. Simple payments, quick verification, support at
any hour." attributed to "Marta K."; "Awesome app, very user friendly,
would recommend it to my friends." to "Jonas A."; "The best payment
solution I have used in years, support was always great." to "Petra R.";
"Easy and fast transfers, and the card works for everyday purchases too."
to "Tomas P.". Cards reveal with a staggered rise on scroll entry; the
script bundle's measured stagger literals are 10ms, 30ms, 50ms and 100ms,
and 50ms per card is the value consistent with the interface census, so
use 50ms and label it a script literal, not a rendered measurement.

## §9 Closing statement and footer

An oversized closing block: "A million users, plus you." in the 180px
display clamp, the line "It only takes a few seconds to get started", and
paired "Get started" and "Log in" actions. The headline words reveal on
scroll entry with the same masked-rise treatment as the hero but at word
level.

The footer is dense and quiet. Four link columns: Discover (Corvane Card,
Fees, Business, Growth Network); Company (About, Newsroom, Partnerships,
Media Assets, Promotions); Legal (Cookie Policy, Privacy Policy, Terms
and Conditions, Anti-Money-Laundering Policy, Complaints Handling Policy,
Licences and Regulations); Help (Developers, FAQ, Support, Release
Notes). A language selector repeats at the footer's right. Below, a long
legal paragraph in small ink text describes the fictional institution:
licensed and authorised by a fictional financial services unit, registered
in a fictional harbour republic, with an invented company number written
as words and digits in a clearly fictional format, and membership of a
fictional interbank messaging network. A "Past partnership" strip of
greyed placeholder wordmarks closes the page. Nothing in the footer may
name a real place, regulator, network or company.

## §8A Motion Table

Source labels: CDP rendered means captured from the running page; CSS
measured means read from the served stylesheet; JS literal means a value
found in the script bundle; not observed means the behaviour exists in
structure but its timing was never isolated, so the row carries the
closest measured standard and must be treated as provisional.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
|---|---------|--------------------|---------|----------------------------|--------|--------|
| 1 | Page load | Hero video opacity | 0 to 1 | 1200ms, no delay | ease-out | CDP rendered |
| 2 | Page load | Hero headline characters, translateY inside masks | 110 percent to 0 | 500ms, delay 120ms plus 7ms per character | cubic-bezier(.165,.84,.44,1) | CSS measured |
| 3 | Hover on pill or text button | Button label characters, translateY roll | 0 to -100 percent, duplicate label rolls in | 250ms, delay 7ms per character | cubic-bezier(.55,.085,.68,.53) | CSS measured |
| 4 | Continuous | Six hero coin discs, flip loop | rest to flip to rest, infinite | 2000ms cycle, phase delays 333 / 667 / 1000 / 1333 / 1667 / 2000ms | linear | CDP rendered |
| 5 | Scroll away from top | Header padding, background, shadow | tall transparent to compact white | 300ms | ease | CDP rendered |
| 6 | Scroll away from top | Menu button and language code font-size | large step to small step | 300ms | ease | CDP rendered |
| 7 | Menu open | Dropdown panel padding-top and link opacity | collapsed to open | 300ms | ease | CDP rendered |
| 8 | First visit | Cookie notice transform | below viewport to docked | 240ms | ease | CDP rendered |
| 9 | Page transition | Page root scale-in | scale 0.98 opacity 0 to scale 1 opacity 1 | 400ms | linear | CDP rendered |
| 10 | Navigation | Loading indicator transform | scaleX 0 to 1 | 100ms | ease | CDP rendered |
| 11 | Scroll entry | Section blocks opacity and translateY | opacity 0, 24px rise to rest | 600ms | cubic-bezier(.215,.61,.355,1) | CSS measured |
| 12 | Scroll entry | Media panels opacity | 0 to 1 | 200ms | cubic-bezier(.25,.46,.45,.94) | CSS measured |
| 13 | Hover, fine pointer | Feature card transform and accent wash | rest to 4px lift, wash deepens | 200ms | cubic-bezier(.25,.46,.45,.94) | CSS measured |
| 14 | Hover, fine pointer | Links and menu items background-color | transparent to tint | 200ms | cubic-bezier(.25,.46,.45,.94) | CSS measured |
| 15 | Tab switch | Action tab underline transform | previous tab to active tab | 300ms | cubic-bezier(.2,0,0,1) | not observed, stylesheet standard |
| 16 | Tab switch | Action media crossfade opacity | 0 to 1 | 200ms | cubic-bezier(.25,.46,.45,.94) | not observed, stylesheet standard |
| 17 | Scroll through section | Walkthrough progress line scaleX, step labels opacity | 0 to 1 across the section | scroll-scrubbed, no fixed duration | linear (ease none) | JS literal |
| 18 | Click swap | Converter swap button rotate | 0 to 180 degrees | 300ms | cubic-bezier(.645,.045,.355,1) | CSS measured |
| 19 | Scroll entry | Testimonial cards opacity and translateY | 0 and 24px rise to rest | 500ms, stagger 50ms per card | cubic-bezier(.165,.84,.44,1) | JS literal stagger, CSS measured duration |
| 20 | Loading state | Skeleton panel background loop | tint A to tint B, alternate infinite | 1000ms | ease-in-out | CSS measured |
| 21 | Loading state | Spinner icon rotate | 0 to 360 degrees, infinite | 1000ms | linear | CSS measured |
| 22 | Generic panel | Overlay sheet opacity and transform | opacity 0, 16px rise to rest | 300ms | cubic-bezier(.215,.61,.355,1) | CSS measured |
| 23 | Scroll entry | Closing headline words, masked rise | 110 percent to 0 | 500ms, delay 120ms plus 7ms per unit | cubic-bezier(.165,.84,.44,1) | CSS measured |
| 24 | Support widget | Chat button pop-in scale | 0.8 to 1 | 300ms | linear | CDP rendered |

Census behind the table, for the implementer: the stylesheet carries
roughly one hundred and thirty-five transition declarations (including
duplicated inline copies), dominated by 200ms and 300ms durations, then
150ms, 400ms, 500ms and 600ms; the easing vocabulary is ease plus the
curves cubic-bezier(.215,.61,.355,1), cubic-bezier(.23,1,.32,1),
cubic-bezier(.25,.46,.45,.94), cubic-bezier(.2,0,0,1),
cubic-bezier(.165,.84,.44,1), cubic-bezier(.55,.085,.68,.53),
cubic-bezier(.645,.045,.355,1), cubic-bezier(.77,0,.175,1) and
cubic-bezier(.445,.05,.55,.95) for the coin loop. The script bundle
contains a GSAP-style tween engine with a scroll-trigger plugin and a
smooth-scroll library; its duration literals cluster at 400ms, 500ms,
550ms, 600ms, 700ms, 800ms, 900ms and 1000ms with power and expo easing
names and staggers of 10ms, 30ms, 50ms and 100ms. A free equivalent stack
is GSAP with ScrollTrigger plus Lenis, or the Web Animations API with an
IntersectionObserver if no library is allowed. Reduced motion: the
reference explicitly removes only the cookie-notice transition under
prefers-reduced-motion; this rebuild must go further and disable the coin
loop, character rolls, scrubbed progress and video autoplay under that
preference, showing final states immediately. What was not observed: no
live browser session was available, so dropdown, overlay, tab and
testimonial-strip interactions are specified from structure and measured
standards, never from watched behaviour; rendered capture covered load
and a stepped scroll, which is why load and header rows carry the
strongest label.

## Responsive

- At 1290px and below the sixteen-column grid keeps its margins but
  feature cards move from three-across to a two-plus-one arrangement and
  the walkthrough steps wrap to two rows.
- At 1023px and below the header menu groups collapse behind a single
  menu button; the account chooser becomes a full-height sheet; hero
  headline drops to the 80px clamp step; testimonial cards become a
  horizontal swipe strip with snap points.
- At 743px and below everything stacks in one column: hero video stays
  full-bleed with the headline at 48px (the captured mobile value),
  converter fields stack with the swap button centred and rotating 90
  degrees instead of 180, footer columns become two-across then one, and
  media radii collapse from 20px to 8px. No horizontal overflow at 390 by
  844 is a hard requirement, matching the captured mobile pass.
- At 410px and below the closing statement uses its 56px floor and pill
  buttons stretch full width.
- Hover effects exist only inside hover-capable fine-pointer queries;
  touch layouts get pressed states with the same 200ms timing.

## What does not exist

- No pricing table, no fee schedule and no interest-rate figures on this
  page; fees live behind a menu link that is not built here.
- No real exchange rates, no currency codes and no currency symbols; the
  converter is a labelled fictional demo.
- No photographs of people, no real customer names, no star-rating
  widget, no app-store badges with real store branding.
- No dark mode toggle, no search field, no live chat transcript (only a
  support button that pops in), no blog or newsroom content.
- No form fields beyond the converter amount input; sign-up and log-in
  end at the account chooser overlay.
- No canvas or WebGL anywhere; all motion is DOM, video and vector.

## Build

Build a single static page with semantic landmarks: header, main with one
section per numbered block above, footer. Use CSS custom properties for
the palette, the accent trio, grid gap and margin so the fluid clamps are
defined once. Split headline text into character spans at build time or
on first script run, preserving an accessible full-text label on the
heading and hiding the split spans from assistive technology. Videos are
muted, looping, inline, preload metadata except the hero which preloads
fully, each with a poster and a labelled placeholder fallback if the file
is absent. Implement smooth scrolling with Lenis or an equivalent,
scroll reveals with a scroll-trigger plugin or IntersectionObserver,
and keep every duration and easing exactly as tabled. The converter is
pure client arithmetic with a fictional fixed rate, results rendered in
words. The account chooser and log-in overlays trap focus, close on
Escape and on backdrop click, and return focus to the invoking button.

## Verify

- Load at desktop width: hero video fades in over about 1.2 seconds,
  headline characters rise with a visible 7ms-per-character cascade, six
  coins ripple on a two-second cycle, header compacts on first scroll.
- Hover every pill: label characters roll upward one after another, never
  all at once. Open each menu group and both overlays; check focus trap
  and Escape.
- Scroll the orange walkthrough slowly: the progress line tracks scroll
  position in both directions and Restart returns it to step one.
- Switch Add, Send and Exchange tabs; type in the converter, swap units,
  confirm results are words with no symbols or codes anywhere on the page.
- Resize to 390 by 844: headline 48px, no horizontal scrollbar, footer
  stacked, testimonial strip swipes with snap.
- Enable reduced motion: no coin loop, no character roll, no autoplay
  video, cookie notice appears without sliding, all content visible in
  final state.
- Search the built page for any real brand, place, regulator, person or
  currency code; the count must be zero, and every contact address must
  use the reserved example domain mid-sentence.
