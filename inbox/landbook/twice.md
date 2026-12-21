---
title: Juniper Mint
sourceUrl: https://smiletwice.com
siteType: Shopping & Retail
author: agot
tags: oral care, toothpaste, family, shop, subscription
---

# Juniper Mint

## Role

You are a senior front-end engineer building a bright, editorial
e-commerce homepage for a fictional dentist-guided oral-care brand for
the whole family. You write semantic HTML first, one stylesheet, and a
small amount of vanilla JavaScript for the announcement rotator, the
mega-menu panels, the product filter tabs, the article tabs, the
scroll-reveal system, and the email form validation. There is no
framework and no build step in the reference; the page is a long,
sectioned storefront home page with a fixed header, a film-like hero,
a three-step routine story, bundle cards, a filterable product shelf,
two expert profiles, a giving-back band, a home-video rail, a review
band, an article rail, a children's line teaser, an email capture
band, and a four-column footer.

## Goal

Recreate, as closely as the measurements below allow, a one-page
storefront home page whose argument is a routine, not a single
product: rinse first, floss second, brush third, two minutes, morning
and night. The visual language is warm cream paper, near-black ink,
and one saturated marigold yellow used as a full-bleed field, with
pill buttons, chunky twenty-two-pixel card corners, serif display
headlines with an italic second line, and short declarative copy in
sentence fragments. Every brand name, product name, person, price,
rating count, and article title in your build is fictional; the
structure, section order, palette, spacing rhythm, and motion timings
are the measured ones given here.

## Rules

- Fictional brand throughout: the company is Juniper Mint. No real
  company, retailer, dentist, reviewer, foundation, or publication
  name may appear anywhere in the build.
- No photographs of people. Every portrait, family scene, or product
  photograph is a labelled placeholder block (for example "Product
  placeholder — toothpaste tube on yellow") with a flat cream or
  marigold background and centred caption text. The eight muted
  looping product videos in the reference become labelled video
  placeholder blocks with a poster frame colour and a small play
  glyph drawn in CSS; never a real media address.
- Amounts are spelled out in words with no currency symbol and no
  currency code, for example "thirty-five, one-time" for a gift set
  price and "save fifteen percent on refills" for the subscription
  saving. Star ratings may be drawn as five star glyphs with a
  spelled-out review count beside them.
- Links that would leave the page point to a placeholder address on
  the juniper-mint.example domain, always mid-sentence or inside an
  href, never as the final token of a sentence, for example a link
  to shop.juniper-mint.example inside a paragraph of body copy.
- One h1 only. Heading levels never skip. Every interactive element
  is reachable by keyboard and shows a visible focus ring of at
  least two pixels.
- Motion is measured, not invented: a staggered hero rise, a
  rotating announcement line, scroll reveals at two speeds, hover
  lifts on cards, a thirty-eight-second ticker, a six-second hero
  progress bar, and gentle floating bubbles in the children's band.
  If a movement is not listed in the motion table, do not invent it.
- Capture honesty: this specification was assembled from terminal
  CSS dissection of the served homepage and its inline style blocks,
  a JavaScript literal grep over the inline and external scripts,
  and a CDP rendered-animation capture. No live visual observation
  was available for this pass, so anything that could only be
  confirmed by eye is labelled "not observed" rather than guessed.
  CDP outcome, stated plainly: attempt one (standard load, wait,
  stepped scroll) timed out waiting for the load event and recorded
  no events. Attempt two (domcontentloaded variant) failed with a
  proxy connection error and recorded no events. Attempt three
  (domcontentloaded variant again) timed out and recorded no
  events. Attempt four (commit variant) reached the page but the
  body element was still absent when scrolling began, so it aborted
  with no events. Attempt five (commit variant, hardened to wait
  for the body element before scrolling, on a dedicated local proxy
  port) recorded one hundred and eighty animation events: seventy
  five transform transitions, sixty six opacity transitions, twenty
  colour transitions, six background-colour transitions, two
  clip-path transitions, one width transition, and ten keyframe
  animations. Only attempt five's events are used as rendered
  evidence below. Its mobile pass did not finish loading, so no
  mobile measurement is claimed from CDP; mobile values come from
  the stylesheet's media queries only.

## Replica Specification

## §1 Palette and type

Measured palette, in order of frequency in the stylesheet:

- Ink near-black `#141414` — primary text, borders, primary buttons,
  the dominant colour by a wide margin.
- White `#ffffff` — cards on cream, text on ink.
- Marigold `#ffdc00` — the single saturated accent: the hero field,
  star ratings, announcement highlights, badge fills. This is the
  brand colour; use it as a field, not a sprinkle.
- Pale grey `#eeeeee` — hairlines and quiet fills.
- Warm sand `#e2dac6` — secondary panel fills and placeholder blocks.
- Cream paper `#f6f1e7` — the page background.
- Soft butter `#fff3bf` — tinted band backgrounds and the cream
  custom property value.
- Pale cream `#fffae3` — the lightest band tint.
- Warm brown `#795531` — small editorial accents and captions on
  cream.
- Deep teal `#108474` — a rare secondary accent, used only a few
  times; keep it rare.
- Mid grey `#555555` and dark grey `#333333` — secondary text.

Type: a humanist sans (free substitute: Nunito Sans or Public Sans)
carries body copy, buttons, and navigation at weights four hundred
to seven hundred. A serif with soft bracketed serifs (free
substitute: Merriweather or Source Serif) carries display headlines,
with the second line of each headline set in italic serif. Measured
type scale: captions eleven to twelve pixels, small text thirteen
to fifteen pixels, body text fifteen to seventeen pixels, lead
paragraphs nineteen to twenty pixels, card titles twenty-two to
twenty-four pixels, section headings clamp from forty pixels at
five viewport-width units to sixty-eight pixels, and a secondary
heading step clamping from thirty-two to forty-four pixels. Buttons
are bold fifteen-pixel sans with a one-pixel line height.

Radii: pill buttons and chips use a full pill radius (measured at
nine hundred and ninety-nine pixels, with a ninety-nine-pixel
variant); cards use twenty-two-pixel corners as the house radius,
with eighteen, sixteen, and twelve-pixel steps for nested cards;
avatars and icon discs are fifty-percent circles. Content columns
cap at thirteen hundred and twenty pixels for the widest shell and
twelve hundred and forty pixels for the standard shell; prose caps
around six hundred and forty pixels.

Breakpoints measured in the stylesheet, mostly max-width guards:
eleven hundred and one, eleven hundred, one thousand and ninety
nine, one thousand, nine hundred and ninety two, nine hundred,
seven hundred and sixty eight, seven hundred and sixty, seven
hundred, six hundred and forty, six hundred, and five hundred and
sixty pixels, plus a min-width step at seven hundred and one pixels
paired with a five-to-four aspect-ratio guard for the hero film.
Use the same steps; seven hundred and sixty and seven hundred are
the main mobile steps.

## §2 Announcement bar and header

Above the header sits a rotating announcement bar. It cycles short
offers with previous and next chevron buttons at the edges: a
holiday order-by line with a gift-set link, a free-shipping
threshold line, a two-minute consultation line, a shop-the-routine
line, and a children's line waitlist line. Amounts inside these
lines are spelled out in words. The bar is ink text on cream with a
hairline below, thirteen-pixel type, and the rotating line fades
and rises on change; the exact rotation interval was not observed
and is labelled as such in the motion table.

The header is fixed, full width, offset by the announcement bar
height through a custom property, with a translucent white
hairline bottom border. On the left, a lowercase wordmark in bold
sans with a full stop. In the centre, three menu items — Shop,
Bundles and Save, and The Brush Up — each opening a mega-menu panel
on hover and focus. On the right, a consultation link, a search
button, an account link, and a cart button with a count badge
starting at zero. Over the yellow hero film the header is
transparent with ink text; once the hero stills or the page
scrolls, it gains a cream background, and the colour change is a
three hundred millisecond ease transition measured in CSS and
confirmed rendered by CDP on the logo, menu text, and call to
action. A two-pixel scroll-progress bar under the header fills with
page progress; CDP recorded its width transition at one hundred
milliseconds linear.

The Shop mega-menu is a wide panel headed by a routine tagline and
a consultation call to action, then four link columns: bundles
labelled website-exclusive, rinse and floss, brush and whiten, and
toothpaste, followed by a children's column with a "new" badge and
a waitlist note. The Bundles panel repeats the bundle list with a
subscribe-and-save column. The Brush Up panel leads with "answers
from our dentists" and links to reviews and the story. Panels are
cream with twenty-two-pixel corners and a soft shadow; their open
and close timing was not captured rendered and stays labelled not
observed, with only the header colour timing claimed.

## §3 Hero

The hero is a marigold field, position relative, overflow hidden,
fifty six pixels of top padding and seventy two pixels of bottom
padding, isolated stacking context. It behaves like a short film:
a sequence of full-bleed slides cross-fades on a six-second cycle
while a progress bar fills linearly across the active tab. The
headline is the single h1, two lines: a roman serif line, "Serious
care." then an italic serif line, "Made joyful." in the fictional
copy of the same length and rhythm. Under it, a pill call to action
"Shop the routine" (ink pill, cream text, two-pixel ink border,
fifty two-pixel minimum height, twenty six pixels of side padding)
and a quieter line for the undecided: "Not sure where to start?
Two minutes, guided by our dentists." with a "Get your
consultation" link.

Hero entrance is measured two ways. In CSS, hero children rise
with a nine hundred millisecond cubic-bezier(0.2, 0.8, 0.2, 1)
keyframe from opacity zero and eighteen pixels down, staggered by
delay: eyebrow at fifty milliseconds, headline at one hundred and
eighty milliseconds, the italic line at three hundred and forty
milliseconds, and the calls to action at five hundred milliseconds.
CDP rendered a matching word-level rise: four word spans at nine
hundred milliseconds with delays of zero, sixty, one hundred and
twenty, and one hundred and eighty milliseconds, plus slide
children rising eight hundred milliseconds ease at delays of zero,
one hundred and fifty, and three hundred milliseconds. Where the
two disagree, the CDP rendered values win; build the word stagger
at sixty-millisecond steps and the slide-child rise at eight
hundred milliseconds. Slide cross-fade is nine hundred
milliseconds ease on opacity, the active tab progress bar is a
six-second linear width keyframe, and the whole hero background
colour settles over nine hundred milliseconds ease when the slide
changes. Product imagery in the hero is a labelled placeholder
block on marigold; a clip-path reveal on hero images was recorded
rendered at one thousand milliseconds cubic-bezier(0.2, 0.8, 0.2, 1).

## §4 Why band and statistics

Directly under the hero, a quick-benefits strip lists three short
claims with small icons: a children's line note, a fluoride-free
note, and a consultation note. Then the why section: an eyebrow
"Why Juniper Mint." a serif heading "The routine is the result."
with the second phrase in italic, a lead line "Three steps, two
minutes, morning and night." and the three step words — Rinse,
Floss, Brush — as large serif words that reveal in sequence. CDP
recorded those step words transitioning transform and opacity at
six hundred milliseconds cubic-bezier(0.2, 0.7, 0.2, 1) with delays
of zero, seventy, and one hundred and forty milliseconds. Two link
cards follow: "Made by a dental family. For yours." and "Every
ingredient, explained." each with a chevron, twenty-two-pixel
corners, and a hover lift of three hundred and fifty milliseconds
cubic-bezier(0.2, 0.8, 0.2, 1) on transform with an ease shadow,
the arrow inside translating on the same timing. A "Shop the
routine" pill closes the section.

The statistics band is three columns on cream: eight years building
better daily routines, millions of products sold, and thirty five
plus years of the lead dentist caring for patients. Numerals are
large serif; labels are fifteen-pixel sans. The band reveals with
the standard scroll reveal described in section eight.

## §5 Three steps

The routine section is headed "Three steps. Two minutes." with an
italic second line "Morning and night." and a lead sentence about a
healthy mouth and a great result, plus a "Why this order" link.
Three numbered step cards follow, each with a large numeral, a
title, two sentences, and a product link: step one rinse first,
explaining that an alcohol-free rinse loosens what is stuck before
brushing; step two floss second, explaining that three strands
clear the gaps so paste can reach them; step three brush third,
explaining two minutes and spit, do not rinse. An AM/PM toggle
sits above the cards; switching it fades the card contents with a
three hundred and fifty millisecond ease keyframe from opacity
point two and six pixels down, measured in CSS. Step cards carry a
two hundred millisecond transform transition and a border-colour
transition of two hundred milliseconds ease with opacity at seven
hundred milliseconds on reveal. A ticker strip of short claims
runs under the section: a thirty-eight-second linear infinite
translate to minus fifty percent, duplicated content for a seamless
loop, ink text on butter.

## §6 Bundles and product shelf

The bundles section is eyebrowed "Website exclusive" with the
heading "Bundles. The whole routine, bundled." and a lead sentence:
full-size products, guided by dentists, fresh every three months,
save fifteen percent when you subscribe, or build your own. A "See
all bundles" link sits at the right. Three bundle cards: a holiday
gift set at thirty-five one-time in a gift-ready box, a one-person
bright routine at fifty-two subscribed or sixty-one one-time, and a
two-person routine at seventy-six subscribed or ninety one-time.
Each card has a badge ("Holiday gift", "Customer favourite", "The
two of us"), a labelled product placeholder, a serif title, one
sentence, and the spelled-out price line. Cards lift on hover at
two hundred milliseconds with a border-colour change.

The essentials shelf is eyebrowed "Shop by step" with the heading
"The essentials. Pick your favourites." and a "Shop all" link.
Filter tabs — All, Rinse and floss, Brushes, Toothpaste, Whiten,
Kids — are pill chips; the active chip is ink-filled, and chip
background changes at one hundred and fifty milliseconds. The shelf
is a horizontal snap-scrolling rail of product cards. Each card: a
claim badge ("No burn", "Three strands", "Hugs each tooth", "Five
percent nano-hydroxyapatite"), a labelled product placeholder with
a muted looping video placeholder on hover, a category line, a
serif product name, five marigold stars with a spelled-out rating
and review count, and a spelled-out subscribed and one-time price
pair. Fifteen products fill the rail in the reference: a mouthwash,
floss picks, two brushes, four toothpastes, whitening strips, and
six children's products marked coming soon with a waitlist link
instead of a price pair. Card images scale on hover at three
hundred and fifty milliseconds; the rail itself reveals card by
card at four hundred milliseconds transform and seven hundred
milliseconds opacity, both cubic-bezier(0.2, 0.8, 0.2, 1) and
cubic-bezier(0.2, 0.7, 0.2, 1) respectively, confirmed rendered by
CDP across nine cards. Filtering behaviour beyond the tab styling
was not observed; implement instant filtering with the measured
chip transition and label it as such.

## §7 Experts, giving, home videos, reviews

The experts section is eyebrowed "Our experts" with the heading
"Two dentists. Guiding your routine." and a lead paragraph about
dentists who guide the philosophy rather than only repairing teeth.
Two profile cards follow. Each has a labelled portrait placeholder
(never a real photograph), a fictional name with credentials, a
role line, three credential bullets, a "guides" or "builds" line,
a topics line, and a "Meet" link with chevron. The first profile is
the chief dental advisor with forty plus years in practice and
twenty nine patents; the second is a board-certified paediatric
dentist with fifteen plus years. Crew images scale at two hundred
milliseconds on hover. Two links close the section: how the experts
work, and watch a mission film.

The giving band is eyebrowed "Born on dental missions" with the
heading about grins beyond the home sink, in fictional copy
of the same length, a paragraph about
donating products on dental missions at home and abroad, an "Our
story" link, and a wide labelled placeholder image that drifts on
scroll: CDP recorded image drift transitions at twelve hundred
milliseconds cubic-bezier(0.2, 0.8, 0.2, 1) on transform with six
hundred milliseconds ease on opacity.

The home-video rail is eyebrowed "Seen at the sink" with the
heading "Family routines. Filmed at home." and a lead line inviting
a tap to shop what is in each clip. Eight vertical video placeholder
cards sit in a snap rail with previous and next buttons; each card
names a product and a spelled-out shop-now price. Card images scale
at five hundred milliseconds on hover. Tapping a card in the
reference opens a shop sheet; that sheet was not observed and is
labelled not observed.

The review band centres one large serif quote — a verified buyer
calling it a favourite toothpaste — with five marigold stars, the
reviewer's fictional first name and initial, and three statistics:
average rating four point nine, one thousand six hundred and sixty
eight reviews on site, and one thousand one hundred and forty four
reviews for the best-selling flavour, spelled out in words. A "Read
reviews" link follows. Behind the band, a slow marquee of review
cards runs at thirty six seconds linear infinite, recorded rendered
by CDP.

## §8 Articles, children's line, email, footer

The article section is eyebrowed with the journal name and headed
"Answers from our dentists." with a lead line about the newest
guides. Tabs switch between Latest and Trending; the tab underline
and panel fade use the measured three hundred and fifty millisecond
fade keyframe. Article cards carry a date badge, a serif title, an
author line, and a read-time in minutes. Eight latest and eight
trending fictional titles cover hydroxyapatite, holiday treats,
snoring, baby teeth, fluoride comparisons, bedtime battles, and
age-by-age care. The rail has previous and next buttons and an "All
articles" link.

The children's band is eyebrowed with a launch season and headed
with the children's line name in lowercase wordmark style, "The
routine kids ask for." with a lead line: six products, six friends,
one routine. Six character cards follow, each a labelled character
placeholder with a fictional name, a verb, and one sentence: one
protects, one learns, one practises, one rinses, one cleans, one
flosses. Floating bubbles drift behind the cards on an eight and a
half to nine second ease-in-out infinite keyframe translating nine
pixels across and twenty two pixels up, with per-bubble negative
delays so they start mid-cycle; per-element duration and delay
custom properties vary, so build six bubbles with durations between
eight and ten seconds and negative delays between zero and minus
four seconds. Character images scale at three hundred milliseconds
on hover, and the cards reveal at six hundred milliseconds with
seventy-millisecond stagger steps, confirmed rendered by CDP at
delays of zero through three hundred and fifty milliseconds.

The email band is headed "Better brushing starts here." with a lead
line about new flavours and short answers, a form with first-name
and email fields and a "Sign up" pill button, an inline error line
asking for a first name and a valid email, and a consent line
linking to privacy and terms on the juniper-mint.example domain
mid-sentence. The band reveals at six hundred milliseconds
cubic-bezier(0.2, 0.7, 0.2, 1). Form submission behaviour beyond
validation copy was not observed.

The footer is ink on cream with four link columns — Shop, Learn,
Help, Info — a large lowercase wordmark, an "Also at" line naming
fictional retailers in type, a copyright line with the fictional
company name and year, and a closing line about donating product on
dental missions. Footer links underline on hover; no footer-specific
timing was measured beyond the global colour transitions.

## §8A Motion Table

| Motion | Trigger | Timing | Source |
| --- | --- | --- | --- |
| Hero word rise, four words | Page load | 900ms cubic-bezier(0.2, 0.8, 0.2, 1), delays 0/60/120/180ms, opacity 0 and 18px down to rest | CDP rendered |
| Hero slide children rise | Slide becomes active | 800ms ease, delays 0/150/300ms, opacity 0 and 14px down to rest | CDP rendered |
| Hero slide cross-fade | Six-second cycle | 900ms ease opacity | CSS measured |
| Hero progress bar | Slide becomes active | 6000ms linear width 0 to 100 percent | CSS measured |
| Hero background settle | Slide change | 900ms ease background-colour | CSS measured |
| Hero image clip reveal | Page load | 1000ms cubic-bezier(0.2, 0.8, 0.2, 1) clip-path | CDP rendered |
| Header colour change | Scroll past hero | 300ms ease colour and background | CDP rendered |
| Scroll progress bar | Scroll | 100ms linear width | CDP rendered |
| Announcement rotation | Timer | Interval not observed; fade timing not observed | Not observed |
| Mega-menu open and close | Hover or focus | Timing not captured | Not observed |
| Scroll reveal, standard | Intersection, threshold 0.3 in one observer | 400ms transform cubic-bezier(0.2, 0.8, 0.2, 1), 700ms opacity cubic-bezier(0.2, 0.7, 0.2, 1) | CDP rendered |
| Scroll reveal, staggered group | Intersection | 600ms transform and opacity cubic-bezier(0.2, 0.7, 0.2, 1), 70ms stagger steps to 490ms | CDP rendered |
| Heading reveal | Intersection | 800ms transform and opacity cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| Page fade-in | Page load | 250ms ease-out opacity | CDP rendered |
| Why step words | Intersection | 600ms cubic-bezier(0.2, 0.7, 0.2, 1), delays 0/70/140ms | CDP rendered |
| Link card hover lift | Hover | 350ms cubic-bezier(0.2, 0.8, 0.2, 1) transform, 350ms ease shadow | CSS measured |
| Button press | Hover or active | 150ms transform, easing not stated | CSS measured |
| AM/PM toggle fade | Click | 350ms ease, opacity 0.2 and 6px down to rest | CSS measured |
| Claims ticker | Always | 38000ms linear infinite translateX to -50 percent | CSS measured |
| Filter chip change | Click | 150ms background | CSS measured |
| Product card image zoom | Hover | 350ms transform, easing not stated | CSS measured |
| Bundle card hover | Hover | 200ms transform and border-colour | CSS measured |
| Expert image zoom | Hover | 200ms transform, easing not stated | CSS measured |
| Giving image drift | Scroll into view | 1200ms cubic-bezier(0.2, 0.8, 0.2, 1) transform, 600ms ease opacity | CDP rendered |
| Home-video card zoom | Hover | 500ms transform, easing not stated | CSS measured |
| Review marquee | Always | 36000ms linear infinite | CDP rendered |
| Article tab fade | Click | 350ms ease, opacity 0.2 and 6px down to rest | CSS measured |
| Children's bubbles | Always | 8500 to 9000ms ease-in-out infinite, 9px across and 22px up, negative delays to -4000ms | CSS measured |
| Children's card reveal | Intersection | 600ms cubic-bezier(0.2, 0.7, 0.2, 1), 70ms stagger steps | CDP rendered |
| Email band reveal | Intersection | 600ms cubic-bezier(0.2, 0.7, 0.2, 1) | CDP rendered |
| Floating ingredient chips | Always | 5500ms and 6500ms ease-in-out infinite, 3.5 percent vertical drift, second delayed -2000ms | CSS measured |
| Consent dialog zoom | Dialog opens | 250ms linear zoom-in | CDP rendered |
| JavaScript duration literal | Unknown element | duration 250 in one inline script, element not mapped | JS literal |

Reduced motion: the stylesheet carries seven reduced-motion blocks.
Under prefers-reduced-motion, disable the ticker, review marquee,
bubbles, floating chips, hero film cycle, and all rises and
reveals; show every section at rest with opacity one and no
transform, keep the header colour change instant, and pause video
placeholders on their poster colour. The reference's exact
reduced-motion declarations were counted but not transcribed rule
by rule, so this fallback is the honest build instruction.

Libraries: no animation library was verified in the scripts. The
motion is CSS transitions and keyframes driven by
IntersectionObserver (threshold point three in one observer, a two
hundred pixel root margin in two others) and requestAnimationFrame
loops, all vanilla. Build it the same way; no free alternative is
needed because nothing proprietary is used.

## Responsive

Mobile values come from media queries only; the CDP mobile pass did
not finish loading and no mobile measurement is claimed. At seven
hundred and sixty pixels and below, section padding tightens,
headings step down toward the forty-pixel clamp floor, the
three-step cards stack, bundle cards stack, and the product and
video rails become full-bleed snap rails with the next card
peeking. At seven hundred pixels and below, the header centre menu
collapses behind a menu button, the announcement bar keeps its
chevrons, expert cards stack, statistics stay three across at
smaller size, and the footer columns wrap two by two. At six
hundred and forty and five hundred and sixty pixels, chips wrap,
the email form stacks field over button, and character cards go
two across. The hero film keeps a five-to-four aspect guard above
seven hundred and one pixels; below that it crops to the viewport
width. No horizontal overflow is permitted at three hundred and
ninety pixels wide; rails scroll internally instead.

## What does not exist

- No dark mode or theme toggle anywhere on the page.
- No pricing table or comparison chart; prices live only on cards.
- No blog index on the home page; articles are a rail, not a grid.
- No account dashboard, order tracking, or loyalty programme UI.
- No live chat widget in the measured markup.
- No canvas or WebGL anywhere; the page has zero canvas elements.
- No autoplaying sound; every video is muted, looping, inline, and
  preload-none with a poster.
- No newsletter modal; email capture is an inline band only.
- No breadcrumb trail on the home page.
- No language or currency switcher in the header.

## Build

Build one HTML file with embedded CSS and JavaScript, or three
files with no build step. Structure in order: skip link,
announcement bar, fixed header with three mega-menus, main with
hero film, quick-benefits strip, why band, statistics, three steps
with AM/PM toggle and ticker, bundles, essentials shelf with filter
tabs, experts, giving band, home-video rail, review band, article
rail with tabs, children's band with bubbles, email band, then the
footer. Use CSS custom properties for the palette: ink `#141414`,
marigold `#ffdc00`, cream `#f6f1e7`, butter `#fff3bf`, sand
`#e2dac6`. Implement reveals with one IntersectionObserver at
threshold point three adding a class that runs the measured
four hundred and seven hundred millisecond transitions, and a
stagger group variant at six hundred milliseconds with
seventy-millisecond steps. Implement the hero as slides cross-fading
every six seconds with a linear progress bar, pausing on hover,
focus, and reduced motion. Every image and video is a labelled
placeholder block; every price and count is spelled out in words;
every outbound link uses the juniper-mint.example domain
mid-sentence or in an href.

## Verify

- Header, announcement bar, hero, why, statistics, steps, bundles,
  shelf, experts, giving, videos, reviews, articles, children's
  band, email, and footer appear in that order with one h1.
- Hero words rise at nine hundred milliseconds with sixty
  millisecond stagger; slide children rise at eight hundred
  milliseconds; the progress bar fills in six seconds linear.
- Scroll reveals run four hundred milliseconds transform and seven
  hundred milliseconds opacity with the two measured
  cubic-bezier curves; staggered groups run six hundred
  milliseconds in seventy-millisecond steps.
- Ticker loops at thirty-eight seconds linear; review marquee at
  thirty-six seconds linear; bubbles drift ease-in-out with
  negative delays.
- Palette hex values match section one; pill buttons, twenty-two
  pixel card corners, serif italic second headline lines.
- No currency symbol or code, no real brand, person, retailer, or
  foundation name, no photograph of a person, no real media
  address, and every amount spelled out in words.
- Keyboard reaches menus, tabs, rails, and the form with visible
  focus; reduced motion stills every loop and reveal; three
  hundred and ninety pixel width has no horizontal overflow.
