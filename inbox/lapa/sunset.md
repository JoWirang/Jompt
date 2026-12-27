---
title: Afterglow Ledger — Find What They Left Behind, Settle It Gently
sourceUrl: https://www.hellosunset.com/
siteType: Finance
author: agot
tags: estate settlement, account discovery, warm minimal, serif display, guided process
---

# Afterglow Ledger — Find What They Left Behind, Settle It Gently

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single marketing homepage for a fictional estate-settlement platform. You work
in semantic HTML, modern CSS, and a small amount of vanilla JavaScript, with
two well-known motion libraries loaded from a public CDN. You care about
exact measured values: every duration, delay, easing curve, colour, and type
size in this specification was captured from a rendered page or measured in
its stylesheets and scripts, and you reproduce those numbers rather than
inventing rounder ones. Where the specification labels a value as rendered,
that value wins over any declared value that disagrees with it.

## Goal

Build one long, calm, trustworthy homepage that explains how a fictional
service finds every financial account a deceased person left behind and then
guides the family, step by step, through claiming, closing, and distributing
those accounts. The page must feel like warm paper rather than a bank portal:
a cream background, near-black warm ink, a serif display face for headlines,
a clean grotesque for body text, generous vertical rhythm, and restrained
motion that never hurries a grieving visitor. The visitor should always know
what happens next, should see social proof early, should understand the
five-step process without reading dense legal copy, and should reach one
repeated call to action that begins the search.

## Rules

- Fictional everything: the brand is Afterglow Ledger, the people, towns,
  institutions, prices, and statistics below are invented, and no real brand,
  domain, person, or place name may appear anywhere in the build.
- One page only. Navigation links, footer links, and calls to action point to
  in-page anchors or to placeholder addresses on the reserved example domain,
  written mid-sentence so they never end a sentence, for example a contact
  link labelled with the address hello@afterglowledger.example followed by
  ordinary punctuation inside the same sentence.
- Media are labelled placeholder boxes with a caption describing the intended
  photograph or illustration. Never hotlink stock imagery, never draw a fake
  logo wall with real institution names, and never reproduce a photograph of
  a real person.
- Prices are written out in words, never with currency symbols or currency
  codes. The family plan costs fifty dollars per estate and the professional
  plan starts at five hundred dollars per asset search, always spelled out.
- Motion is measured, not decorative guesswork. Use the exact durations,
  delays, and easing curves in the motion table. Respect reduced-motion
  preferences everywhere, even where the reference page did not.
- Accessibility is part of the design: visible focus rings, sufficient
  contrast on cream, a skip link, labelled controls, keyboard-operable
  accordion and slider, and alt text on every placeholder box.
- No cookie banner, no chat widget, no exit-intent modal, no autoplaying
  sound, and no video hero. The reference page contains no video element at
  all, and the replica keeps it that way.

# Replica Specification

## §1 Palette and type

Measured palette, resolved from the stylesheet custom properties and confirmed
against the rendered body background and text colour:

- Page background, warm cream: #f7f3eb
- Primary ink, warm near-black: #211e19
- Secondary ink, warm grey-brown: #535048
- Tertiary ink, stone: #878275
- Hairline and card border, pale sand: #dcd5ca
- Raised panel, lighter cream: #ede6da
- Pure white for cards and button text on dark: #ffffff
- Accent clay red, used sparingly for emphasis and small markers: #ad5137
- Accent ochre: #d1ac30
- Accent burnt orange: #9e5f20
- Accent slate blue: #415573
- Accent muted plum: #605169
- Deep green panel background: #243226
- Mid green panel background: #364438
- Bright orange highlight, rare: #fd9518

The rendered body computed to background rgb(247, 243, 235), which is #f7f3eb,
and text rgb(33, 30, 25), which is #211e19, so those two values are rendered
truth, not merely declared tokens. Body copy sits on cream at roughly
fourteen to one contrast; secondary copy #535048 on cream remains comfortably
above seven to one. Clay red #ad5137 is decorative or large-text only and
never carries small body copy on cream.

Typography pairs a serif display face with a grotesque sans. The reference
uses a licensed serif for headings with a Georgia fallback and a grotesque
sans for everything else. For the replica, load a free serif with soft,
bookish terminals such as Fraunces or Source Serif as the display face, with
Georgia as the named fallback, and Inter or a similar grotesque as the body
face, with the system sans stack as fallback. Measured type scale, expressed
as the clamp behaviour found in the stylesheet:

- Heading one: fluid from forty pixels up to seventy-two pixels, line height
  one, letter spacing minus three hundredths of an em, regular weight. The
  rendered desktop headline measured exactly seventy-two pixels at a
  nineteen-twenty viewport.
- Heading two: fluid from thirty-two pixels up to fifty-six pixels, line
  height one point one, letter spacing minus three hundredths of an em.
- Heading three: fluid from twenty-four pixels up to forty pixels, line
  height one point zero five, letter spacing minus three hundredths of an em.
- Heading four: thirty-two pixels, line height one point one.
- Heading five: twenty-four pixels, line height one point two.
- Heading six: twenty pixels, line height one point two.
- Body: fluid around fourteen to sixteen pixels, line height one point five,
  regular weight, no letter spacing. Small print drops to twelve pixels.
- Eyebrow labels: twelve to fourteen pixels, uppercase, letter spacing
  widened, often with a small rule or arrow after the text.
- Buttons: fourteen to sixteen pixels, medium weight, sentence case except
  the primary call to action, which is lowercase in the reference and stays
  lowercase in the replica as a deliberate, gentle choice.

Layout container is a centred column with wide side gutters on desktop,
roughly eighty pixels each side at full width, narrowing to twenty-four
pixels on small phones. Sections breathe with one hundred twenty to one
hundred sixty pixels of vertical padding on desktop and sixty-four to eighty
pixels on mobile. Cards use sixteen to twenty-four pixel corner radii,
one-pixel borders in #dcd5ca, and either white or #ede6da fills. Shadows are
almost absent; separation comes from borders and background shifts, which is
part of the calm register.

## §2 Header and navigation

A fixed header sits over the cream hero, transparent at first, then gaining
the solid cream background once the visitor scrolls. Left: the wordmark
Afterglow Ledger in the serif face, with a small sun-arc glyph drawn as an
inline SVG placeholder. Centre or right: Pricing, How It Works, and a What
We Find dropdown whose panel lists eight invented categories — Bank Accounts,
Life Insurance, Credit Cards and Debts, Retirement Accounts, Investment
Accounts, Real Estate, Unclaimed Property, Vehicles, and Business Ownership.
Far right: a quiet Login link and a dark pill button labelled begin search
in lowercase. On narrow screens the links collapse behind a square menu
button with two horizontal lines that morph into a cross.

The dropdown panel is a white card with a soft shadow, twelve-pixel radius,
and links whose hover state deepens a shadow rather than changing colour
abruptly. The header background transition is script-driven and specified in
the motion table; do not replace it with a CSS scroll listener that snaps.

## §3 Hero

Above the headline, a small trust line with a row of five filled stars and
the invented claim Trusted by over twenty thousand families. The headline
reads Find what they left behind, set in the serif at seventy-two pixels on
desktop, broken across two lines with left behind on the second line. The
supporting paragraph explains, in two or three sentences, that the platform
searches over two thousand five hundred fictional financial institutions for
every account in the deceased person's name, then helps the family claim and
close them. One dark pill button, begin search, sits below the paragraph,
followed by a quiet reassurance line about staying in control.

To the right, or below on mobile, place a labelled placeholder box for a
warm photograph of a family at a kitchen table with paperwork, captioned as
such. The hero has no video, no parallax, and no entrance choreography beyond
the gentle page reveal described in the motion table; the stillness is the
point. A thin marquee or logo strip is not part of the hero.

## §4 Testimonial slider

A section headed Loved by families, trusted by financial institutions, with
a short paragraph noting that families save over two hundred hours on
average. Below it, a slider of quote cards, two visible at a time on desktop
and one on phones, each card carrying a short bold theme line such as Stress
Free, Easy Process, Surprising Finds, Felt Cared For, Made It Doable, Less
Scary, Clear Next Steps, Felt Protected, Guided the Whole Way, Peace of
Mind, or Step by Step, then a one-to-three sentence invented quotation, then
an invented first name with a surname initial and an invented town. Eleven
cards is the right count. Previous and next arrow buttons sit above or beside
the track, and the slider loops.

Invent every quotation in the same register: relief, clarity, and feeling
accompanied, mentioning concrete details such as a life insurance claim, a
car title, a small business account, or probate papers. Never copy a real
testimonial. The slider behaviour, speed, breakpoints, and spacing are
measured values in the motion table.

## §5 Institution strip and reassurance trio

A centred line states that the service works with all national and local
institutions, above a row of labelled placeholder boxes standing in for
institution wordmarks, rendered in muted stone so they never compete with
the headline. Then a section headed Always know what comes next introduces
three columns: Simple, expert-guided process, explaining one question at a
time; Fully reimbursable from the estate, explaining that administration
expenses can be paid from the estate rather than out of pocket; and At your
pace, in your control, explaining that nothing moves forward without the
executor's approval and that fraud protection runs throughout. Each column
gets a small line icon placeholder, a serif subheading, and two sentences.

## §6 Comparison: on your own versus with the service

A two-column comparison headed There is a better way to find and secure
their assets. The left column, On your own, lists five burdens: sorting mail
for months, waiting for creditors to call, searching unknown accounts using
the deceased person's devices, never knowing whether everything was found,
and risking fraud and identity theft. The right column, With Afterglow
Ledger, answers each burden in order: automated discovery finds all
accounts, an instant list of creditors and debtors appears, expert guidance
covers every step, confidence replaces doubt, and time, money, and energy
are saved. The right column sits on the deep green panel #243226 with cream
text, or on white with a clay check marker per row; either treatment is
acceptable if the contrast holds and the left column reads visibly heavier.

## §7 Coverage grid

A section headed If it exists, we will find it, with a paragraph covering
banks, brokerages, insurers, retirement plans, real estate, and unclaimed
property records. Below, a grid of sixteen small labelled tiles naming
account types: Individual Retirement Account, Workplace Retirement Plan,
Savings, Checking, Certificate of Deposit, Stocks, Bonds, Life Insurance,
Funeral Insurance, Health Savings Account, Credit Card, Property, Vehicle,
Crypto, Business, and Pension. Tiles are white or #ede6da cards with a small
icon placeholder and a serif label, four across on desktop, two on phones.
Hover lifts nothing; colour deepens slightly and the border darkens, using
the measured two-hundred-millisecond state-link timing in the motion table.

## §8 Five-step process

A section headed Afterglow Ledger handles everything from search to
settlement, followed by five numbered rows, each with a two-digit number in
the serif, a heading, and two sentences:

1. Search and discovery — a few simple questions and basic document uploads,
   after which most families find every asset within a week.
2. Probate documents — documents generated for every county in the fictional
   service area, filed with a lawyer or independently.
3. Estate bank account — a tax identification number is filed for the estate
   and a dedicated account receives all transferred funds and pays expenses.
4. Financial transfer — each account is closed and transferred, property is
   sold if the family wishes, and funds gather in the estate account under
   the executor's control.
5. Inheritance distribution — funds are distributed to beneficiaries
   according to the will, the trust, or local law.

Rows are separated by hairlines in #dcd5ca. A text link under the list,
Learn more about how it works, carries an animated underline described in
the motion table.

## §8A Motion Table

Trust order for every row: rendered capture first, then measured stylesheet
values, then script literals. Rendered and declared easing are both stated
where they differ. All durations, delays, and staggers are in milliseconds.
The captured rendered set for this page was six genuine animation events in
the interact variant, plus the page reveal on load; script-driven motion
runs on a requestAnimationFrame ticker and therefore does not appear as
browser animation events, which is why those rows are labelled as script
literals rather than rendered events.

| # | Trigger | Element and property | From to | Duration | Delay | Stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Page wrapper opacity | zero to one | 250 | 50 | 0 | rendered linear; declared ease-out | none, plays once and holds forwards | plain CSS animation; no library needed | show final state immediately | CDP rendered, one event, easing corrected from declared |
| 2 | Hover and unhover | Primary button colour, background colour, border colour | dark pill to deepened dark and back | 300 | 0 | 0 | rendered ease; declared no easing token, so ease | none | plain CSS transition; no library needed | instant colour swap | CDP rendered, four events, plus CSS measured |
| 3 | Slider navigation | Quote slider track transform | current slide offset to next slide offset | 600 | 0 | 0 | rendered cubic-bezier(0.645, 0.045, 0.355, 1) | none, button and swipe driven | Swiper from CDN; free alternative is a scroll-snap track with buttons | jump cut between slides | CDP rendered, one event; script literal speed six hundred agrees |
| 4 | Scroll past hero top | Fixed header background colour | transparent cream rgba(247, 243, 235, 0) to solid cream rgba(247, 243, 235, 1) | 600 | 0 | 0 | power2.out | scroll-triggered at page top, reverses on return | GSAP with ScrollTrigger from CDN; free alternative is IntersectionObserver plus CSS transition | apply solid background without fade | JS literal, timeline defaults |
| 5 | Same scroll trigger, simultaneous | Header container padding | roomy padding to zero vertical padding | 1200 | 0 | 0 | power4.inOut | same trigger as row four, starts at the same time | GSAP with ScrollTrigger; free alternative is a CSS class toggle with a twelve-hundred-millisecond transition | apply compact padding immediately | JS literal |
| 6 | Mobile menu tap, narrow screens only | Two menu lines, vertical offset | separated lines to centred lines | 200 | 0 | 0 | power4.in | none | GSAP timeline; free alternative is CSS transforms on a toggled class | cross appears without travel | JS literal, matchMedia at most forty-eight rem |
| 7 | Mobile menu tap, overlapping | Menu lines rotation | zero degrees to plus forty-five and minus forty-five degrees | 300 | 100 overlap into previous step | 0 | power4.inOut | none | GSAP timeline; free alternative is CSS transform transition | cross appears without rotation | JS literal |
| 8 | Mobile menu tap, simultaneous | Menu lines and button background colour, panel opacity and scale | ink lines on cream to cream lines on dark; panel opacity zero and scale zero point nine to opacity one and scale one | 600 | 0 | 0 | power4.inOut | none; closing runs at double time scale | GSAP timeline; free alternative is CSS transitions on a toggled class | panel appears at full opacity and scale | JS literal |
| 9 | Hover | Navigation link and dropdown toggle colour | ink to clay or deepened ink | 600 | 0 | 0 | cubic-bezier(0.075, 0.82, 0.165, 1) | none | plain CSS transition | instant colour swap | CSS measured |
| 10 | Hover | Wordmark colour | ink to accent and back | 1200 | 0 | 0 | ease, no token declared | none | plain CSS transition | instant colour swap | CSS measured |
| 11 | Hover | Dropdown link shadow | flat to raised soft shadow | 300 | 0 | 0 | cubic-bezier(0.19, 1, 0.22, 1) | none | plain CSS transition | instant shadow | CSS measured |
| 12 | Hover | Sidebar and footer links, colour and background colour | stone to ink, transparent to panel cream | 800 for sidebar links, 200 for footer icons | 0 | 0 | ease, no token declared | none | plain CSS transition | instant swap | CSS measured |
| 13 | Hover | State and jurisdiction links, colour and background colour | ink on cream to cream on green | 200 | 0 | 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | none | plain CSS transition | instant swap | CSS measured |
| 14 | Hover and focus | Text input colour, background colour, border colour | resting border to focused border | 300 | 0 | 0 | cubic-bezier(0.165, 0.84, 0.44, 1) on border colour | none | plain CSS transition | instant swap | CSS measured |
| 15 | Hover | Filter button background colour and transform | panel cream to deeper cream, no lift to slight lift | 200 | 0 | 0 | ease, no token declared | none | plain CSS transition | instant swap, no lift | CSS measured |
| 16 | Slide change | Individual slide opacity, transform, and filter | dimmed and slightly filtered to full opacity and clear | 1200 | 0 | 0 | cubic-bezier(0.16, 1, 0.3, 1) | none | plain CSS transition on slide classes; Swiper supplies the classes | instant slide swap | CSS measured, inline style block |
| 17 | Hover | Small icon transform and colour | resting to nudged arrow | 300 | 0 | 0 | cubic-bezier(0.16, 1, 0.3, 1) | none | plain CSS transition | instant swap | CSS measured, inline style block |
| 18 | Hover | Text link underline and eyebrow rule, transform scale X | zero to full width, origin left | 800 | 0 | 0 | cubic-bezier(0.19, 1, 0.22, 1) | none | plain CSS transition on a pseudo-element | underline appears at full width | CSS measured, inline style block |
| 19 | Continuous scroll | Whole page smooth scrolling | native scroll to eased scroll | continuous | 0 | 0 | library default easing, ticker driven | smooths wheel scrolling, synchronised with scroll triggers, lag smoothing disabled | Lenis from CDN; free alternative is native scrolling with scroll-behavior smooth for anchors only | disable smooth scrolling entirely | JS literal, deferred loader |
| 20 | Slider idle | Quote slider configuration | loop enabled, twenty-four pixel gaps, one slide per view at three-twenty and seven-sixty-eight widths, two per view at seven-twenty and ten-twenty-four widths | 600 speed | 0 | 0 | library default | none | Swiper from CDN; free alternative is scroll-snap with matching breakpoints | no autoplay exists to disable; keep manual only | JS literal |

Census notes, so the builder does not over-animate: the stylesheet contains
twenty-five transition declarations and four animation declarations, with two
keyframe sets, one of which is a generic spinner that never appears on this
homepage and must not be rebuilt as a loader. Measured durations cluster at
three hundred milliseconds twelve times, two hundred milliseconds ten times,
six hundred milliseconds seven times, eight hundred milliseconds four times,
and twelve hundred milliseconds three times, with single instances at one
hundred, two hundred fifty, and twenty-four hundred milliseconds. The
twenty-four-hundred-millisecond value belongs to a generic slider wrapper
rule; the rendered quote slider actually moved in six hundred milliseconds,
and row three follows the rendered value. One dropdown rule in the inline
styles declares a unitless twelve hundred, which browsers discard; treat the
dropdown panel as appearing with the shadow timing of row eleven and do not
reproduce the invalid declaration. There are no reduced-motion rules in the
reference stylesheet; the reduced-motion column above is therefore an
instruction to add, not a measurement. There is no video element, no canvas,
and no scroll-jacking beyond the smooth-scroll library in row nineteen.

## §9 Frequently asked questions

An accordion of seven questions, each expanding to two or three short
paragraphs: What is Afterglow Ledger, covering the family plan at fifty
dollars per estate and the professional plan starting at five hundred
dollars per asset search for attorneys, fiduciaries, trustees, and aftercare
specialists; What does it mean to settle an estate; What should I do first
after someone dies, covering certified death certificates, finding the will,
securing home, car, and mail, and not paying debts from personal funds before
authority is clear; How do I find out what accounts and assets they had,
covering the search across institutions, credit bureaus, and unclaimed
property records, with most accounts found within a day and some
confirmations taking up to two weeks; Can you settle an estate without a
lawyer; What security measures are in place, covering independent security
certification, identity and fraud prevention, and staff background checks,
all described generically without naming any real standard's owner; and Can
I give this as a sympathy gift, covering a one-time gift code that does not
expire. Accordion panels open with a height and opacity transition in the
three-hundred-millisecond family, chevrons rotate, and only one panel needs
to stay open at a time. Buttons expose expanded state to assistive
technology.

## §10 Closing call to action and footer

A closing band headed Take care of what they left behind, with one sentence
saying that a name and a phone number are enough to start, and the same dark
begin search pill. Then a footer on cream or deep green with four link
columns: Get Started, Company Info, Help, and Financial Search, listing the
eight account categories again, plus social icon placeholders, a copyright
line for the fictional company, and a short paragraph of honest fine print
explaining that no search is perfect, that some assets may not be found, and
that the fictional company is a technology company rather than a bank, with
banking services provided by an invented partner institution. Footer links
use the two-hundred-millisecond icon and link timing from row twelve.

## Responsive

Breakpoints measured in the stylesheet are nine hundred ninety-one pixels,
seven hundred sixty-seven pixels, and four hundred seventy-nine pixels, with
the mobile menu script switching at forty-eight rem. Above nine hundred
ninety-one pixels: two-column hero, three-column reassurance trio, two
testimonial slides per view from ten twenty-four pixels, four coverage tiles
across, and the full header navigation. Between seven hundred sixty-eight
and nine hundred ninety-one pixels: hero stacks with the placeholder below
the copy, trio becomes one column or a two-plus-one arrangement, coverage
tiles drop to three across, and header links tighten before collapsing.
Below seven hundred sixty-seven pixels: the square menu button appears and
opens the full-screen panel from rows six to eight, one testimonial slide
per view, coverage tiles two across, comparison columns stack with the
service column second, and section padding drops to sixty-four pixels.
Below four hundred seventy-nine pixels: headline approaches forty pixels,
buttons stretch full width, footer columns stack, and gutters narrow to
twenty pixels. The rendered page at nineteen-twenty width had no horizontal
overflow and a scroll height near eight thousand seven hundred pixels;
preserve that unhurried length rather than compressing sections to fit a
screen. Mobile emulation in capture was interrupted by slow network
conditions, so mobile values above come from the stylesheet breakpoints and
the menu script rather than a rendered mobile pass, and the builder should
verify the small-screen layout directly.

## What does not exist

No video hero or any video element. No pricing table on the homepage beyond
the two spelled-out figures inside the first answer. No live chat, no cookie
banner, no newsletter form, no search box in the header, no account creation
form, no dashboard preview, no map, no countdown, no stock ticker, and no
dark mode toggle. No parallax layers, no cursor follower, no magnetic
buttons, no text splitting animation on the headline, and no scroll-pinned
sections. The generic spinner keyframes in the stylesheet belong to a
lightbox component that this homepage never opens; do not build a loader
around them. Institution logos do not exist as real marks; only labelled
placeholder boxes stand in for them.

## Build

Build a single static page with semantic landmarks: header, main, named
sections with headings in order, and footer. Load the serif and grotesque
from a free font CDN with display swap and the named fallbacks. Load the
animation library and its scroll plugin, the slider library, and the smooth
scroll library from public CDNs, deferred, with the page fully readable if
every script fails. Initialise the quote slider with loop, twenty-four pixel
spacing, six-hundred-millisecond speed, and the breakpoints in row twenty.
Wire the header background timeline and the mobile menu timeline exactly as
rows four to eight specify, including the double time scale on menu close.
Guard every script enhancement behind a reduced-motion check. Keep all
invented copy in the HTML itself; no content management system, no build
step beyond optional minification, and no external images.

## Verify

Check the rendered page at nineteen-twenty by one thousand and at three
hundred ninety by eight hundred forty-four. Confirm the headline measures
seventy-two pixels on desktop, the body background is #f7f3eb, the ink is
#211e19, and there is no horizontal scrollbar at either width. Hover the
primary button and confirm a three-hundred-millisecond colour transition;
advance the quote slider and confirm a six-hundred-millisecond track move;
scroll one pixel and confirm the header background fades over six hundred
milliseconds while its padding compacts over twelve hundred; open the
mobile menu and confirm the two lines centre in two hundred milliseconds,
rotate over three hundred, and the panel scales from zero point nine with
opacity over six hundred, closing at double speed. Toggle reduced motion in
the operating system or browser and confirm every row of the motion table
collapses to its final state with smooth scrolling disabled. Tab through the
page and confirm visible focus on every link, button, accordion header, and
slider control. Finally, search the built files for any real brand, domain,
person, or place name, for currency symbols, and for any placeholder that
lost its label; all three searches must come back empty.
