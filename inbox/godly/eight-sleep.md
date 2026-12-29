---
title: Vespera Halo — The Holidays, Well-Rested
sourceUrl: https://www.eightsleep.com
siteType: Health & Wellness
author: tole
tags: smart-bedding, temperature-control, ecommerce, dark-hero, reviews-marquee
---
# Vespera Halo — The Holidays, Well-Rested

## Role
You are a senior front-end developer and interaction designer rebuilding a premium smart-bedding homepage as a single self-contained page. Work only from this specification. Every brand name, product name, person, statistic, price, and sentence below is invented for the rebuild; do not substitute real-world brands, real product names, real people, or copied copy from anywhere else. All photography is represented by clearly labelled placeholder panels, never by external image URLs.

## Goal
Recreate the feeling of a calm, high-end night-technology shop: a dark starry hero that slowly lightens as the headline fades in, a pale grey product explainer, a four-part feature list, audience tabs for partners, women, athletes, and quieter nights, a five-step night timeline with phone-app placeholder cards, a solo-size offer, clinical-style statistics, expert endorsements on black, an endlessly drifting wall of member reviews over a deep-blue gradient, a performer testimonial carousel, a seasonal sale band, three reassurance cards, and a quiet footer. A visitor should understand within one screen that this is a temperature-regulating mattress cover system, and reach a sale call to action without leaving the page.

## Rules
- One page only. No routing, no checkout flow, no account pages; links that would leave the page point to placeholder destinations on the `.example` domain, for example `https://vespera.example/shop`.
- No cookie banner, no consent dialog, no age gate, no pop-up newsletter modal, and no exit-intent overlay anywhere in the build.
- No external fonts, images, scripts, or stylesheets. Use system font stacks that approximate the described type character, inline SVG icons, and labelled placeholder panels for all media.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values; derive tints with opacity over those colours instead.
- Respect `prefers-reduced-motion`: show the hero fully lightened with all copy visible immediately, pause the review marquee and the pulsing dot, and disable fade-up reveals.
- Keep every interactive control keyboard reachable with a visible focus ring; the audience tabs must support arrow-key navigation with a proper tablist pattern, and the testimonial carousel needs labelled previous and next buttons.
- Prices, statistics, and review counts are invented and must never be presented as real offers or real research findings.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used exactly as written:
- Near-black ink: `#151514` — headlines, body text, dark bands, and primary buttons on light ground.
- Pure white: `#ffffff` — page ground, cards, and text on dark bands.
- Pale grey wash: `#f7f7f7` — explainer and sale section backgrounds.
- Warm stone line: `#edeae8` — hairline rules, card borders, and quiet panel fills.
- Warm mid grey: `#696765` — secondary text, captions, and inactive tab labels.
- Signal blue: `#1862ff` — links, active states, chart accents, focus accents, and the cool-side temperature marks.
- Deep night blue: `#1b315f` — the lower end of the reviews gradient and dark placeholder tones.
Type character, described without proprietary names: everything is set in one clean neo-grotesque sans-serif in regular and medium weights, sentence case, with tight letter-spacing on large headlines and generous line-height near 1.5 for paragraphs. A monospace is used sparingly for small numeric readouts such as temperatures and scores. Eyebrow labels are small sans in the mid grey. Headline scale is fluid: the hero title reaches roughly 64–88px on wide desktop, section titles 40–56px, card titles 20–24px, body text 16–18px, and captions 13–14px. Buttons are softly rounded rectangles with about an 8px radius; cards and image panels use 16px radii; small chips and badges use 4px radii; the pulsing dot and carousel arrows are fully round.

## Header
A slim header floats over the dark hero with transparent ground: a simple invented wordmark at the left, centred navigation reading "How it works", "Accessories", and "Reviews", and a light pill button at the right reading "Shop the sale". On scroll the header gains a white ground, ink text, and a stone hairline beneath. On narrow screens the navigation collapses behind a menu button that opens a full-width white panel with the same three links stacked, plus the sale button. A skip-to-content link is the first focusable element.

## Hero — night sky lightening
The hero fills the first viewport with a labelled placeholder panel for a night-sky photograph over a bed, graded from near-black at the top to deep night blue. Two stacked veil layers sit over the image: a dark veil that fades away entirely, and a lighter veil that fades to about one-third opacity, so the scene visibly lightens during the first two seconds. Centred lower-third copy fades in over it: the headline "The holidays, well-rested" in large white sans, a supporting line reading "Get up to $350 off the Halo Cover and Lift Base." with the amount emphasised, a white pill button reading "Shop the sale", and a small caption beneath reading "Free shipping, free returns". No other hero controls exist; the composition is type over sky with generous dark negative space above.

## What is it — three parts
On the pale grey wash, a section title asks "What is the Halo?" Above three columns, small tab-like labels read "Cover", "Core", and "App". Each column pairs a tall placeholder image panel with a title and one sentence: "An intelligent mattress cover" that cools, heats, and tracks nightly metrics on both sides; "Powered by a small Core" that fits under most bed frames and adjusts temperature all night; and "Personalised to you in the app" for setting temperature and alarm and reading daily insights. A centred underlined link beneath reads "See how it works". On mobile the three columns become a swipeable row of cards.

## Feature list — four capabilities
A white section opens with a small eyebrow naming the product generation, then a vertical list of four large rows separated by stone hairlines: "Cools and heats", "Tracks rest and health", "Automatically adjusts", and "Reduces snoring". Each row expands on click or tap to reveal a placeholder image panel, a short invented paragraph, and a small numeric readout in monospace where relevant — for example left side 64 degrees and right side 76 degrees for the temperature row, a range note of 55 to 110 degrees Fahrenheit, and a snore-reduction note for the last row. Only one row is open at a time; the open row's title turns ink while closed rows sit in mid grey. A "See how it works" link closes the section.

## Audience tabs — for the life you live
A gradient section fading from pale grey to white carries the title "For the life you live" and a supporting line about workouts, slow days, pregnancy, and menopause. Four tabs — "Partners", "Women", "Athletes", and "Snoring" — sit in a row with a thin ink indicator line that slides beneath the active tab; inactive labels are mid grey and darken on hover. Each panel pairs a large placeholder lifestyle photograph with a headline and paragraph in the invented voice: partners get "Quit fighting over the thermostat", women get "Your body changes. Your bed should, too.", athletes get "Intense workout? The Halo boosts your recovery.", and the snoring panel gets "Your snoring problem, finally solved". Small floating app-card placeholders overlay the photograph, showing invented temperature readouts, a hot-neutral-cold scale, and a pulsing dot marker. Panel content fades and rises slightly when the tab changes.

## A night with the Halo — five steps
A white section titled "A night with the Halo, personalised to you" explains that preferences and health-app integrations shape the temperature from an hour before bedtime. Five steps alternate text and phone-shaped placeholder cards down the page: deeper cooling during deep rest, snore detection with a gentle head lift, a warm vibrating wake-up that does not disturb a partner, a morning score card reading an invented 96, and a stages chart placeholder with deep and REM durations. Each phone card is white with a 16px radius, soft shadow, monospace numerals, and signal-blue chart accents. Steps reveal with a gentle fade-up as they enter the viewport.

## Solo sizes offer
On pale grey, a split band announces "Solo sizes starting at $1,899" with copy explaining the same technology for twin sizes or one side of a larger bed, a "Shop the sale" button, and two placeholder photographs: a cover on one side of a queen bed and a cover on a twin bed in a small room. Two short benefit lines with small icons sit beneath: optimal for one person on one side, and twin sizes for smaller rooms and teenagers.

## Research statistics
A white section titled "Our members feel the difference" introduces an invented in-house research team and three large statistics in a row: up to 41 percent less time to fall asleep, up to 31 percent more deep rest, and a 29 percent average increase in rest-quality scores, each with a short label. Beneath, three study cards with placeholder chart panels each carry one invented finding sentence and a "Read the study" link in signal blue.

## Experts on black
A black band titled "Backed by industry leaders" shows two expert cards side by side: a black-and-white placeholder portrait, an invented name such as "Dr. Elena Marsh, Ph.D.", and a one-line invented credential describing a neuroscientist and podcast host, and a second invented professor and author. Text is white with mid-grey credentials; no logos or links appear in this band.

## Reviews wall — drifting marquee
A section fading from black to deep night blue opens with a rating summary: an invented 4.5 score, "38,000+ reviews", the headline "Over one million nights improved, and counting", and a "Read more reviews" link. Below, several horizontal rows of review cards drift continuously sideways in alternating directions, pausing on hover. Cards mix two kinds: short social-style posts with an invented handle, a one-or-two-line invented quote, and a timestamp; and member stories with a placeholder portrait, an invented first name, a longer invented quote, and a "Read more" link. Cards are white or translucent dark with 16px radii. The marquee is decorative duplication for assistive technology: provide one static list equivalent and mark the drifting copies aria-hidden.

## Performer testimonials
On a pale grey ground with a stone hairline above, the title reads "Trusted by top performers. Awarded again and again." A carousel shows one wide card at a time: a placeholder action photograph on one side, a large invented quote, an invented name, and an invented role such as race driver, team performance director, professional padel player, cyclist, ballerina, or model. Previous and next round arrow buttons and a small progress indicator sit beneath; the card cross-fades on change. Invent six testimonials; never use real people, teams, or brands.

## Seasonal sale band and reassurances
A white closing band titled "Shop the Holiday Sale" invites visitors to wrap up gifting and save up to $350 on the cover and base bundle, with a dark "Shop the sale" button and a placeholder photograph of the Core unit tied with a ribbon on deep red velvet, represented as a labelled panel. Beneath, three reassurance cards in a row: "Try risk-free for 30 nights" with a full-refund note, "Free shipping and returns" across an invented number of countries, and "Worry-free warranty" with up to five years of protection. A small-print shipping-regions paragraph in mid grey follows.

## Footer
The footer is white with a stone hairline above: columns of invented links grouped under Shop, Company, and Support, a short brand paragraph, social icon buttons as inline SVG, a region selector, and a bottom row with an invented copyright line and Privacy, Terms, and Accessibility links. No giant wordmark and no newsletter form appear in the footer.

## §8A Motion Table
Evidence order: rendered capture first, then stylesheet values, then script behaviour, then live observation. Durations below are measured; anything not observed is marked not recorded and must not be invented. CDP re-capture (desktop 1440x900, mobile 390x844) added the rows marked CDP capture; loader and dialog-container artifacts from that capture are excluded from the table.
| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero dark veil | Opacity fades from full to zero through stepped stops | 1454ms after a 214ms delay | linear | Stylesheet |
| Page load | Hero light veil | Opacity fades from near-full to about one-third | 1454ms after a 214ms delay | linear | Stylesheet |
| Page load | Hero headline | Opacity fades in | 2013ms | ease-in-out | Stylesheet |
| Page load | Hero supporting copy and button | Opacity fades in late | 400ms after a 2025ms delay | ease-out | Stylesheet |
| Continuous | Pulsing dot marker core | Scale swells and settles, infinite | 2000ms | ease-out | Stylesheet |
| Continuous | Pulsing dot ring | Scale expands while fading out, infinite | 2000ms after a 400ms delay | cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet |
| Tab change | Audience tab indicator | Slides and resizes under active tab | 300ms | ease | Stylesheet |
| Hover or selection | Audience tab label | Colour darkens to ink | 200ms | ease | Stylesheet |
| Tab change | Audience panel content | Fades in while rising 10px | not recorded | not recorded | Stylesheet keyframes only |
| Scroll into view | Member story cards | Fade in from left, below, and right with staggered delays of 450ms, 550ms, and 650ms | 600ms desktop, 500ms mobile | ease-out | Stylesheet |
| Continuous | Review marquee rows | Constant sideways drift, infinite, alternating direction | not recorded | linear | Stylesheet |
| Hover | Buttons, links, and cards | Colour, background, and shadow transitions | 200ms to 250ms | ease-out | Stylesheet |
| Expand or collapse | Feature list rows | Panel height and opacity change | not recorded | not recorded | Live structure only |
| Carousel change | Performer testimonial card | Cross-fade between testimonials | not recorded | not recorded | Live structure only |
| Scroll | Header ground change | Floating header container transitions background colour, margin-top, width, corner radii, and max-width; logo filter transitions with it | 300ms | ease-in-out | CDP capture (desktop) |
| Page load / mount | Desktop header navigation items | Opacity transition as the nav mounts | 500ms | ease-in-out | CDP capture (desktop) |
| Hover / interaction | Header navigation link | Opacity transition | 200ms | ease-out | CDP capture (desktop) |
| Scroll / interaction | Navigation slider container | Transform transition as the floating nav settles | 500ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture (desktop and mobile) |
| Scroll into view | Footnote list items | Opacity transition | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP capture (mobile) |

## Responsive
Measured breakpoints sit near 600px, 1024px, and 1440px. At desktop widths the three-part explainer, statistics, experts, and reassurances sit in multi-column rows, audience panels split photograph and text side by side, and the night steps alternate. Below 1024px columns stack or become swipeable card rows, the audience tab list scrolls horizontally with its scrollbar hidden, phone cards centre above their step text, and the performer carousel card stacks photograph over quote. Below 600px the header collapses to wordmark, sale button, and menu button; hero type scales down while keeping the lightening veils; review cards narrow but keep drifting; and tap targets stay at least 44px. Hover-only effects simply do not occur on touch, while tabs, expandable rows, and carousel arrows remain fully tappable. Exact behaviour between breakpoints beyond these measured rules was not separately verified, so keep intermediate widths a sensible interpolation rather than claiming pixel fidelity.

## What does not exist
No second page, product page, or checkout; no cart drawer; no search; no account or login; no blog or journal; no pricing table beyond the two invented sale figures; no video, canvas, or WebGL scene; no cookie or consent banner; no newsletter modal or exit-intent overlay; no live chat widget; no real reviews, real statistics, or real endorsements; no footer newsletter form; no giant footer wordmark.

## Build
Build one self-contained page with inline styles and scripts and no external requests. Structure it in order: skip link, header, hero with two veil layers, three-part explainer, four-row expandable feature list, audience tabs, five night steps, solo offer, statistics, experts, reviews marquee, performer carousel, sale band, reassurances, and footer. Implement the hero lightening with the measured veil, headline, and copy timings from §8A; the tab indicator slide at 300ms; the pulsing dot at 2000ms; and the marquee as duplicated aria-hidden tracks translating minus one hundred percent on a linear infinite loop, paused on hover and under reduced motion. All imagery is labelled placeholder panels using only the §1 palette with opacity-derived tints. Every invented name, quote, statistic, and price stays clearly fictional, and every outbound link points to the `.example` domain.

## Verify
Check that the hero lightens over roughly the first two seconds with headline and copy fading in on the measured schedule, and that reduced motion shows the final state immediately. Confirm the feature list keeps one row open, the audience tabs work by pointer, touch, and arrow keys with the indicator sliding in 300ms, and the performer carousel advances both ways with labelled buttons. Confirm the review rows drift in alternating directions, pause on hover, and expose a single static equivalent to assistive technology. Resize through 1440px, 1024px, 600px, and 390px widths and confirm no horizontal scrolling, no overlapping text, and tap targets of at least 44px. Finally, search the build output to confirm no external URLs except `.example` placeholders, no hex values outside the seven in §1, and no consent or cookie banner anywhere.
