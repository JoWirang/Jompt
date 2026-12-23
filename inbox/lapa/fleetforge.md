---
title: Yardline — The Operating System for Construction Fleets
sourceUrl: https://t3.tech/
siteType: Tech & SaaS
author: agot
tags: construction fleet, telematics, dash cams, dark hero, testimonials
---

# Yardline — The Operating System for Construction Fleets

## Role

You are a senior front-end designer and creative developer building a complete one-page marketing site for a fictional construction fleet management platform. You care about warm off-white paper tones against near-black sections, light-weight display type with tight tracking, eyebrow labels, image cards that answer hover with a slow zoom, split-word headline reveals, and a disciplined expo-out motion system. Every name, company, person, place, figure, quote, and contact detail below is fictional placeholder content invented for this build. Photographs and film are labelled placeholders, never real jobsite material, and no real company's likeness, logo, or product shot is reproduced.

## Goal

Create a long scrolling homepage that opens with a dark full-viewport hero over a machine photograph placeholder, an eyebrow, a large light headline, and a request-demo call to action. Below it, a statement band, an eight-card solutions grid, a why-we-were-built story, an all-in-one platform section, a why-choose-us list of four proofs, a testimonial carousel, a how-it-works sequence of four steps, a frequently-asked-questions accordion, a demo request panel, and a footer with app badges and link columns. A fixed navigation bar starts transparent over the dark hero with inverted text, then flips to the paper ground with dark text once the visitor scrolls past the hero midpoint. Motion follows measured tokens: 300ms colour and border hovers, 400ms control fills, 600ms card link rises and accordion opens, 800ms underline sweeps, and 1200ms image zooms, split-word reveals, menu links, and drawn line graphics, all on expo-out easing unless a row says otherwise.

## Rules

- Use only the fictional platform, companies, people, places, figures, quotes, and copy written in this prompt.
- Media are labelled placeholders with captions and aspect ratios; never hotlink real imagery, film, logos, or app badges.
- Write in confident, plain English aimed at fleet managers; figures and quotes are fictional sample content.
- Use the motion tokens in the motion table; do not invent new durations for standard interactions.
- Every interactive element is keyboard reachable with a visible focus ring and an accessible name; the accordion and carousel work without a pointer.
- Respect reduced-motion preferences: split-word reveals, parallax, drawn graphics, carousel fades, and smooth scrolling must all have calm fallbacks.
- Do not add a shop, pricing table, map embed, live chat, or social feed.
- Contact may use hello@yardline.example inside a sentence or button label, and that address must never be the final token of a sentence.
- Amounts are written in words with no currency symbols; a saved-equipment figure reads as two hundred thousand in avoided loss, never as a priced amount.
- The build is self-contained with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

The page ground is warm paper #FFF5EB with a secondary band #EBE0D5, and ink is near-black warm brown #0D0A08 with a raised dark surface #1F1B16. Secondary text is #524B44, tertiary text and borders are #BAB4AD, and inverted text on dark sections returns to #FFF5EB. Accent colours are construction orange #F06824, soft orange #FFA958, deep blue #355698, and bright blue #2565E5, used sparingly for eyebrow ticks, drawn line graphics, chart-like details inside placeholders, and success markers. A warm grey #DFDDD6 and stone #888680 appear in placeholder washes and disabled states, with white #FFFFFF reserved for card faces and form fields. Dark sections invert the whole token set: ground #0D0A08, text #FFF5EB, borders #524B44. Selection colour uses the ink and paper pair inverted, and focus rings use the orange accent at full strength.

Typography is a single neutral sans family throughout, variable weight, with Arial as the fallback spirit; a free pairing in the same spirit is one variable sans for everything. Display headings are light weight with letter spacing near minus 0.02em: the largest heading clamps between 40px and 90px at line-height 1.2, the second level is similarly light, the third level tightens tracking to minus 0.05em at about 32px, and card headings sit near 20px to 24px. Body text clamps between 14px and 16px at line-height 1.5, small text is 12px to 14px, and eyebrows are 12px uppercase with wide tracking. Buttons use the eyebrow style with vertical padding near 20px and horizontal padding near 24px. Headlines use balanced wrapping, and split-word reveal masks clip each line so words rise from below their own baseline.

Layout is a centred container with generous section padding, hairline borders in #BAB4AD on paper and #524B44 on dark, and cards with small radii and image tops. Breakpoints sit at 991px, 767px, and 479px, with a navigation and vehicle-strip change near 768px and a mobile menu below about 767px. Hover styles apply only under hover-capable media queries. Scrollbars are hidden on hover-capable devices, overscroll is contained, and text rendering is antialiased throughout.

## §2 Navigation

The fixed navigation bar holds the wordmark at left, a Solutions dropdown toggle, a short list of menu links for hardware, industries, and support, a text link for articles, a login link, and a Request Demo outline button at right. Over the dark hero every element is inverted paper colour and the bar has no fill; when the hero midpoint passes the top of the viewport, a 300ms power4-out timeline flips the logo, toggle, links, and menu button to ink, the demo button border and text to ink, and the bar background to paper #FFF5EB, reversing when the visitor scrolls back. The Solutions toggle chevron rotates minus 180 degrees over 300ms expo-out when open, and its dropdown lists the eight solutions with small icons. Menu links and the logo fade to 0.7 opacity over 300ms ease on hover, and the demo button border and text fill toward the brand ink over 300ms ease, measured in rendered capture across colour and all four border sides. On small screens a three-line menu button morphs into a close cross while a full-screen menu sheet fades and scales from 1.1 to 1 over 600ms expo-out, its links sliding in from the right over 1200ms with 200ms stagger and its call to action rising over 1200ms; closing plays the same timeline at double speed in reverse.

## §3 Hero

The hero fills the viewport on the dark ground. A wide machine photograph placeholder, captioned as a wheel loader with asset-information overlays, sits behind or beside the copy with a slow parallax drift from minus 5 percent to plus 5 percent vertical travel scrubbed across the hero's scroll range. An eyebrow reads as an invitation to optimise the fleet, the headline names the platform as the operating system for construction in light display type, and a subheading promises real-world solutions for modern fleet managers. A Request Demo button and a quieter explore link sit beneath. Headline, eyebrow, subheading, and button start hidden and reveal with the split-word motion: words masked by line, rising from 100 percent below their baseline to rest over 1200ms power4-out with a total stagger amount of 500ms spread across the words, once, when the block enters the viewport. A strip of vehicle-type placeholders, captioned for loaders, excavators, trucks, lifts, and attachments, anchors the hero foot; on narrow screens that strip translates sideways to minus 75 percent scrubbed across its section.

## §4 Statement band

A dark statement band follows, headed by a claim that the platform is built for vehicles, every equipment type, and any manufacturer, with a paragraph explaining that one connected platform brings tracking, maintenance, and safety together, backed by hardware, installation specialists, and hands-on support. Three small proof markers sit beneath the paragraph as fictional sample figures written in words, covering connected assets, locations served, and years in the field. The heading uses the split-word reveal, and the paragraph fades up over 600ms expo-out once in view.

## §5 Solutions grid

A section headed as everything a fleet needs in one platform presents eight solution cards in a grid: fleet management, camera safety, safety and accountability, compliance and reporting, service and maintenance, mobile app, security and theft prevention, and integrations. Each card has a labelled image placeholder captioned for its subject, such as a loader moving material, a camera mounted in a windshield, workers on lifts, a driver behind the wheel, a technician servicing components, a worker checking the app in a cab, a keypad on a control panel, and machines working a site. At rest the card heading sits 16px low and its learn-more link is transparent and lowered; on hover the heading and link rise to rest over 600ms expo-out, the link arrow slides in from minus 100 percent over the same 600ms, and the image placeholder scales to 1.1 over 1200ms expo-out, the single most repeated rendered transition in capture. Cards reveal on scroll with the split-word heading above them and a soft rise per card. On touch devices the link and arrow are visible at rest, since hover cannot be assumed.

## §6 Why we were built and all-in-one platform

A story section explains that the platform was built by contractors who lived the same challenges fleet managers face, founded in a fictional year, now running one of the largest mixed fleets in its fictional market, pushing the platform to its limit so smaller fleets can trust it. A wide dashboard placeholder, captioned as an asset list with equipment locations on a map, illustrates the section, with a drawn line graphic of a raised lift beside it whose strokes draw themselves over 1200ms expo in-out with 300ms stagger when scrolled into view, reversing when scrolled away. The all-in-one section follows on a dark ground, describing a living digital twin of equipment and jobsite where every machine, vehicle, tool, and attachment is mirrored in real time, with an Explore Solutions button. Four animated diagram placeholders, labelled as motion figures, may stand in for product animation, each with a caption and a pause under reduced motion; never embed real product film.

## §7 Why choose us

A section asking why contractors with mixed fleets choose the platform lists four proofs in rows: proven hardware built for the job, tested on the builder's own fleet with plug-and-play harnesses and no cutting of factory wiring; installation by specialists rather than third parties, working around the customer's schedule; onboarding that sticks, with guided implementation and role-based learning; and real people giving real support by phone, in-app chat, and a help centre. Each row pairs a heading, a paragraph, and a labelled placeholder captioned for its subject, such as a technician connecting a tracker, a support team at monitors, or a keypad beside a steering wheel. Rows reveal with split-word headings and 600ms fades, and a hand-drawn morse-like line graphic between rows draws over 1200ms expo in-out with 300ms stagger.

## §8 Testimonials carousel

A testimonial carousel presents fictional quotes from fictional fleet managers at fictional companies, each with a name, role, and company, covering avoided courtroom time thanks to camera evidence, better visibility from work started to work completed, pinpointing a problem machine from states away, camera durability, equipment recovered the same day it was taken with two hundred thousand in avoided loss, scanning alerts for phone use and following distance, checks and balances replacing an old paper system, and drivers growing more cautious once cameras spoke to them. Slides crossfade with a 300ms ease opacity transition, loop, and are driven by previous and next round controls whose background disc scales from 0.85 to 1 and fills with brand ink over 400ms expo-out on hover while the arrow icon turns paper colour over the same 400ms. The carousel pauses on hover, focus, and reduced motion, and announces slide changes politely.

## §9 How it works

A how-it-works section sequences four steps: connect every asset for total fleet visibility; seamless hardware and connectivity for powered, non-powered, heavy iron, trucks, and trailers; data-driven decisions that raise utilisation, prevent downtime, improve security, and cut costs; and simple onboarding with ongoing support from hardware setup to hands-on training. Each step is a numbered row or card with a short paragraph, revealing in sequence with 600ms expo-out rises and the split-word section heading. A closing line offers help in plain words and points to the demo panel.

## §10 Questions and demo panel

A frequently-asked-questions accordion answers five fictional questions: who built the platform, whether it can replace other tracking systems, whether it works with an existing mixed fleet, what the platform is, and what hardware connects equipment and vehicles. Each question row has a plus icon in a circle; opening a row animates the answer height from zero to auto over 600ms expo-out while the icon rotates 90 degrees, its horizontal line scales to zero over 700ms, and a border line scales to full width over 600ms, all starting together; closing reverses the same timeline. Only the tapped row changes state, and rows are real buttons with expanded state announced. Below, a demo panel invites the visitor to tell the team about their fleet, with a short fictional form of name, work email using an address such as hello@yardline.example inside the helper sentence, company, fleet size, and a Request a Personalised Demo button; submitting shows an in-page thank-you state only, sending nothing anywhere. A three-step progress marker above the form ticks steps complete with check marks as fields are filled.

## §11 Footer

The footer opens on the dark ground with the platform tagline in display type, a copyright line with the current year, and two app-badge placeholders labelled for the two major app stores as text badges, never real badge art. Link columns list Solutions with the eight solution names, Industries and roles, Support with onboarding guide, customer support, help centre, and questions, and Company with articles, privacy, terms, subscription terms, careers, and product updates. A giant wordmark or drawn mark closes the page, its rectangular strokes revealing on scroll. Footer links fade opacity over 300ms ease on hover, and a credit line names a fictional site maker.

## §8A Motion Table

Source labels: CDP means rendered events captured in a headless browser session; CSS means measured in the stylesheet including its motion tokens; JS means literal values in scripts. Rendered capture found 114 genuine site-motion events on the commit plus media-block variant with hover, scroll, question, and carousel interaction; an earlier variant that clicked through navigation recorded 33 events and is not the headline count. No consent, loader, or player-chrome artefacts are counted. The 114 events are dominated by solution-card image zooms at 1200ms, navigation demo-button colour and border transitions at 300ms, card link visibility at 600ms, carousel control fills at 400ms, and testimonial slide fades at 300ms. Script-driven split-word reveals, drawn graphics, accordion timelines, and menu choreography run through a tween library with requestAnimationFrame, so their literals below come from script and are labelled JS. Mobile capture could not read the hero size because media blocking removed assets, so mobile values come from stylesheet media queries.

Motion tokens measured: colour hover 300ms, control fill 400ms, card rise 600ms, accordion 600ms with a 700ms icon line, underline sweep 800ms, image zoom 1200ms, split-word reveal 1200ms with 500ms total stagger, drawn graphics 1200ms with 300ms stagger, mobile menu links 1200ms with 200ms stagger, spinner 800ms linear. Easings measured: expo-out cubic-bezier(0.16, 1, 0.3, 1) as the house curve, a sharper expo cubic-bezier(0.19, 1, 0.22, 1) for underlines and dropdowns, cubic-bezier(0.165, 0.84, 0.44, 1) on one border transition, plain ease for colour hovers, and script easings power4.out, expo.out, and expo.inOut.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hover solution card | Card image placeholder, transform scale | 1 to 1.1 | 1200ms | cubic-bezier(0.16, 1, 0.3, 1) | In place | CSS transition; free alternative WAAPI | No zoom | CDP |
| 2 | Hover solution card | Card heading and learn-more link, transform color visibility | translateY(16px) and transparent to rest and visible, arrow from minus 100 percent | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | In place | CSS transition | Instant, link visible | CDP |
| 3 | Hover or scroll flip | Navigation demo button, color and border colours | inverted to ink, border to brand | 300ms | Ease | Fixed bar, flips at hero midpoint | CSS transition | Instant | CDP |
| 4 | Hover | Solutions toggle and menu links, opacity | 1 to 0.7 | 300ms | Ease | Fixed bar | CSS transition | Instant | CDP |
| 5 | Hover carousel control | Control disc and arrow icon, transform background color | scale 0.85 transparent to scale 1 brand fill, icon to paper | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | In place | CSS transition | Instant fill | CDP |
| 6 | Carousel next or previous | Testimonial slide, opacity | outgoing slide to incoming slide crossfade | 300ms | Ease | In place, loops | Carousel library fade; free alternative CSS opacity stack | Instant swap | CDP |
| 7 | Scroll into view | Split-word headings, transform opacity | words at yPercent 100 masked by line to rest | 1200ms, stagger amount 500ms total | power4.out | Once, trigger at viewport bottom | Tween library plus split text; free alternative WAAPI word spans | Words at rest | JS |
| 8 | Scroll past hero midpoint | Navigation colour flip timeline | inverted bar to paper bar with ink text | 300ms | power4.out | Toggle play and reverse at midpoint | Tween library plus scroll trigger; free alternative observer plus CSS class | Instant flip | JS |
| 9 | Scroll | Hero image parallax, transform | yPercent minus 5 to plus 5 | Scrubbed, no fixed duration | Linear scrub | Scrub across hero range | Tween library scroll trigger; free alternative scroll listener | Static image | JS |
| 10 | Scroll, narrow screens | Vehicle strip, transform | rest to xPercent minus 75 | Scrubbed | Linear scrub | Scrub across section, below 768px only | Tween library match media; free alternative native horizontal scroll | Static strip | JS |
| 11 | Mobile menu open | Menu sheet, opacity scale | autoAlpha 0 scale 1.1 to autoAlpha 1 scale 1 | 600ms | expo.out | Overlay | Tween timeline; free alternative CSS transition | Instant sheet | JS |
| 12 | Mobile menu open | Menu links and call to action, transform | links xPercent 100 to rest, call to action yPercent 100 to rest | 1200ms, link stagger 200ms | expo.out defaults at 300ms for colour steps | Overlay | Tween timeline; free alternative WAAPI delays | Instant links | JS |
| 13 | Mobile menu toggle | Menu button lines, width scale rotation | three lines to cross, middle line scaleX 0, outer lines rotate 45 and minus 45 degrees, width to 16px | 300ms steps offset 100ms and 300ms, close at double speed | expo.out | Fixed bar | Tween timeline; free alternative CSS transition | Instant icon | JS |
| 14 | Question tap | Answer height, icon rotation, icon line, border | height 0 to auto, icon rotate 90 degrees, line scaleX to 0, border scaleX to 1 | 600ms, icon line 700ms | expo.out | In place, reversible | Tween timeline; free alternative CSS grid rows | Instant open | JS |
| 15 | Scroll into view | Drawn line graphics, stroke draw | draw 0 percent to full | 1200ms, stagger 300ms | expo.inOut | Play and reverse on re-entry | Tween library draw plugin; free alternative stroke-dashoffset WAAPI | Fully drawn | JS |
| 16 | Hover text link | Underline sweep, transform scaleX | scaleX 0 origin right to scaleX 1 origin left | 800ms | cubic-bezier(0.19, 1, 0.22, 1) | In place | CSS transition | Instant underline | CSS |
| 17 | Dropdown open | Toggle chevron, transform rotate | rest to rotate minus 180 degrees | 300ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed bar | CSS transition | Instant chevron | CSS |
| 18 | Hover success card | Card image and scrim, transform opacity | scale 1 to 1.05, scrim to transparent | 300ms | Ease | In place | CSS transition | No scale | CSS |
| 19 | Page scroll | Smooth scrolling | native jump to eased glide synced to scroll triggers | Continuous, lag smoothing off | Library default | Whole page | Smooth-scroll library; free alternative native scrolling | Native scrolling | JS |
| 20 | Loading state | Spinner, transform rotate | 0 to 360 degrees, looping | 800ms infinite | Linear | In place | CSS keyframes | Static marker | CSS |

Script libraries measured: a tween library with scroll-trigger, split-text, and draw plugins drives reveals, parallax, accordion, menu, and line graphics; a smooth-scroll library syncs to the scroll triggers; a carousel library provides the testimonial fade. Script easing literals are power4.out, expo.out, and expo.inOut, with durations of 300ms, 600ms, 700ms, and 1200ms and staggers of 200ms, 300ms, and a 500ms total amount. The stylesheet carries no reduced-motion block, so the build must add the calm fallbacks in the table rather than mirroring an absence.

## Responsive

Below 991px grids drop a column, the solutions grid goes two-up, and section padding tightens. Below 767px navigation collapses to wordmark, demo button, and menu button with the full-screen menu sheet; hero type scales toward the 40px floor; the vehicle strip becomes the scrubbed sideways strip; solution cards stack single column with links visible at rest; testimonial controls move below the quote; question rows keep 44px tap targets; footer columns stack two-up then one-up. Below 479px paddings tighten further, buttons go full width in the demo panel, and app badges stack. Hover effects are gated behind hover-capable queries, with touch fallbacks keeping card links and arrows visible. No horizontal overflow is allowed; the vehicle strip clips inside its section.

## What does not exist

No shop, pricing, map embed, live chat, blog index, search, account area, or social feed. No real logos, photography, film, app badges, company names, or customer quotes. The demo form sends nothing and stores nothing. There is no light-only or dark-only theme; paper and near-black sections alternate down the page.

## Build

Build one self-contained page with semantic landmarks and labelled sections. Implement split-word reveals with masked word spans rising over 1200ms power4-out and a 500ms total stagger, or WAAPI with an intersection observer as the free alternative. Navigation flip, hero parallax, vehicle strip, accordion, mobile menu, and drawn graphics follow the script timelines in the table, with a tween library plus scroll trigger or the named free alternatives. Solution cards use the 600ms rise and 1200ms image zoom on hover, with touch fallbacks. The testimonial carousel crossfades at 300ms with round 400ms-fill controls, keyboard support, and polite announcements. Placeholder media are labelled divs with aspect-ratio boxes, captions, and palette washes; animated diagram placeholders pause under reduced motion. Smooth scrolling is optional and must disable itself under reduced motion.

## Verify

Check card image zoom at 1200ms and card rise at 600ms on the house expo-out curve, navigation colour transitions at 300ms, carousel control fill at 400ms, slide fade at 300ms, split-word reveal at 1200ms with 500ms total stagger, accordion at 600ms with the 700ms icon line, drawn graphics at 1200ms with 300ms stagger, underline sweep at 800ms, and the mobile menu links at 1200ms with 200ms stagger. Confirm the 991px, 767px, and 479px breakpoints collapse grids and navigation with no horizontal overflow, reduced motion stills parallax, reveals, drawn graphics, and smooth scrolling, focus order runs navigation then hero then sections, the demo form sends nothing, and every name, figure, quote, and placeholder is fictional.
