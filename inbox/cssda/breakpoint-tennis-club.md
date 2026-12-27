---
title: Clayline Courts
sourceUrl: https://www.breakpoint-club.com
siteType: Landing Page
author: tole
tags: tennis club, membership, pricing, gallery map, editorial
---
# Clayline Courts — Racket Club Homepage

## Role
You are a senior front-end developer and visual designer recreating a premium racket-club homepage. You care about oversized condensed display type, square corners with clipped diagonal cuts, quiet off-white paper surfaces, clay-red and olive accents used sparingly, full-viewport moving imagery, sticky scroll scenes, and precise measured motion. Build exactly what this specification describes and nothing extra.

## Goal
Produce one responsive homepage for a fictional tennis and padel club called Clayline Courts. Top to bottom it reads as: a slim fixed navigation bar with a menu button, centred wordmark and booking action; a full-viewport hero over aerial court imagery with a huge welcome headline, three small fact tags and a sound toggle; an introductory club section with a large statement and three numbered facts; a coaches teaser with a very large two-line headline; a membership section with a monthly/annual billing toggle and four pricing plans; an eleven-question FAQ accordion; a sticky reviews scene where member messages arrive on scroll, plus a review submission modal; a tournaments band; an interactive gallery map that zooms and pans; a closing booking call-to-action over aerial imagery; and a pale footer with visit, hours, club, contact and legal columns. Every name, person, place, price and sentence below is fictional and must be used as written or kept equally fictional.

## Rules
- Use only the fictional names, copy and contact details in this specification. Do not import real company, founder, coach, place or agency names from anywhere.
- Every email address and external-looking link must use a `.example` domain, for example `hello@clayline.example` and `https://clayline.example/book`. Never use a real domain for a fictional link. The only real-looking address allowed is the source reference in the front matter, which must never be rendered on the page.
- Media is represented by clearly labelled placeholder boxes with a short caption inside each box, for example `[Placeholder: aerial view of red clay courts at dusk, floodlights on]`. Do not hotlink photographs or video, do not invent image URLs, and do not leave empty grey rectangles without labels. Where moving imagery is described, use a labelled placeholder panel with a very slow pan, keeping its caption readable.
- Do not add a cookie banner, consent bar, privacy pop-up, chat widget, shop, blog feed, testimonial carousel with arrows, or account dashboard. A menu overlay and a review modal are present; nothing else pops up.
- Corners are square everywhere: buttons, cards, panels and media have zero border radius. The signature shape is a clipped diagonal corner cut on selected panels and buttons, made with a clip-path polygon that slices one corner at roughly nine percent of the box.
- Colour is restrained: paper white and pale grey grounds, near-black ink, warm snow text on imagery, and clay red plus muted olive as small accents for eyebrows, markers, active states and the highlighted plan. Never flood a whole section with clay or olive.
- Motion must follow the motion table in section 8A exactly. Where a duration is given in milliseconds, use that duration. Where the table says "not recorded", do not invent a number; use a plain instant change or the closest already-specified timing and note that choice in a code comment.
- Respect `prefers-reduced-motion`: stop placeholder panning, sound-bar, scroll-wheel, grain and pulse loops, make reveals and accordion changes instant, and keep every section, plan, question and gallery spot reachable without animation.
- Keep visible focus states: a one-pixel solid outline in the current text colour, offset slightly, on links, buttons, toggles and accordion headers. Provide a skip-to-content link as the first focusable element.

# Replica Specification

## §1 Palette and type
Measured palette, seven colours only: paper `#ffffff` for the page ground and light panels; pale stone `#f1f1ef` for plan cards, the gallery ground and the footer; ink `#0e0e0d` for body text, headlines and dark panels; warm snow `#f4f3ef` for text over imagery and on ink; clay `#9c441f` for eyebrows, small markers and the highlighted plan accent; olive `#646544` for secondary accents and surface tags; pale sun `#fff3da` for tiny warm highlights such as a lit-court glow note or active dot. Hairlines are ink at roughly twelve percent opacity on light grounds and snow at roughly fourteen percent on dark grounds. Muted text is ink softened toward grey; never introduce a blue, purple or saturated green.

Type has two voices. Display type is a heavy condensed sans, always uppercase, tight line-height near one, used for the hero headline, section headlines, plan names, prices and footer call-to-action. Sizes are fluid: hero and closing headlines scale from about 64px to 176px, extra-large section headlines from about 56px to 164px, standard section headlines from about 34px to 60px. Body type is a clean humanist sans at 16px with 14px small text and 12px micro-labels. Eyebrows and tags are 12–14px, uppercase or small-caps feeling, letter-spaced, often preceded by a small index number such as "01". Layout uses a twelve-column grid with 16px gutters and 16px page edge on desktop, 12px edge on small screens, and very generous section spacing that scales from 72px up to about 220px.

## §2 Fixed navigation and menu overlay
A slim fixed bar, about 56px tall (52px on narrow screens), sits over the hero with three plates: left, a "Menu" button with two stacked lines that morph toward a close mark; centre, the wordmark "CLAYLINE" in condensed uppercase on a small plate; right, a solid ink "Book a court" button with snow text and one clipped corner. Plates are paper-white with hairline borders so they read over imagery. Scrolling past the hero keeps the bar fixed and legible.

Opening the menu reveals a large panel under the bar, at most about 800px wide, as a two-column grid of tiles with 4px gaps and its own scroll if needed. Four main tiles link to About, Coaches, Tournaments and Memberships, each with a large condensed label, a small tag line and a diagonal arrow; a fifth tile leads to Contacts. Below the tiles, contact cells show "Call +1 (555) 010-0142", "Visit 480 Palm Terrace, Solana City", hours "Mon–Fri 6 AM–11 PM, Sat–Sun 7 AM–10 PM", and social links labelled Instagram and YouTube pointing to `https://clayline.example/social`. A full-width "Book a court" action closes the panel. The panel clips open rather than fading plainly; see section 8A.

## §3 Hero
The hero fills the viewport height with a minimum of about 560px and 16px frame padding. Behind everything is a labelled placeholder panel: `[Placeholder: slow aerial drift over sixteen courts — red clay, green hard courts, grass and padel cages — floodlights warming up at dusk]`, darkened by a soft ink shade so snow text stays readable. A small tag at upper left reads "The racket club of Marta Ellison"; a "Sound on" toggle with three animated bars sits at upper right. The headline block sits low-left: an eyebrow "Welcome to" in snow, then "CLAYLINE" in the largest condensed uppercase size, snow coloured, one word filling much of the width. Beneath, three fact tags in a row separated by hairlines: "01 — Solana City, Harbour Palms", "480 Palm Terrace" and "16 courts". A scroll cue — a small outlined mouse/wheel glyph with a moving dot — sits bottom-centre. The sound toggle switches its label between "Sound on" and "Sound off" and pauses the bars when off; no actual audio file is required.

## §4 The club in numbers
On paper white, an eyebrow "The club" and a huge two-line headline: "Clay, grass and hard courts for people who play after work and never rush." Under it, a right-aligned action "Ready for your next court?" as an outline button with a clipped corner. A paragraph follows in a narrower column: "Clayline is a club for people who finish work and head straight for a baseline. Book a court in under a minute, find a partner at your level, train with a coach who remembers last week, then cool off on the terrace. Sixteen courts, lit until closing time." Below, three fact cells divided by hairlines, each with a giant condensed value and a small caption: "16 — courts; surfaces: clay, hard, grass, padel"; "6–23 — open Mon–Fri, 7–22 on weekends"; "Solana — Harbour Palms, 80 parking spaces". Words in the headline reveal in a staggered rise on scroll; the facts count or settle in without bouncing.

## §5 Coaches teaser
A full-width band, still on paper, with an eyebrow "Courts, lessons and academy". The headline is extra-large condensed uppercase across two lines: "Twenty coaches. One of them is yours." with "yours" picked out in clay. A short paragraph sits to the right: "Tennis and padel, first lessons to tournament prep. Pick by level, language or the hour you are free." A solid ink button "Meet the coaches" links to `https://clayline.example/coaches`. Behind or beside the text, a wide labelled placeholder strip shows `[Placeholder: row of coach portraits on court, rackets resting on shoulders, late-afternoon light]`; portraits are anonymous silhouettes, never named people. The strip may drift slowly sideways on scroll; the exact drift distance is not recorded, so keep it subtle and disable it under reduced motion.

## §6 Membership and pricing
Eyebrow "Prices and questions", headline "Membership made for play" in large condensed uppercase, and a paragraph: "Members get the good hours first, people to play with and a place to stay after the match." A solid button "Be a member" sits beside it. A small index pair "01 / 06" and the note "Prices in USD, tax included. Cancel any month." frame the plan grid. A billing toggle offers "Monthly" and "Annual −15%" as two square segments; switching updates every price and billing caption.

Four plan cards in a row on desktop, pale stone ground, square corners, generous padding, each with plan name in condensed uppercase, price, "/ month", billing note, one-line description, a "What's included" label, a hairline-divided feature list and a full-width outline button at the foot:
- "Pay as you play" — $0/month, "No card on file", "Book a free court when you feel like playing." Features: court hours from $40 at drop-in rates; book up to 3 days ahead; balls at the desk; open draws as a guest. Button "Book a court".
- "Weekday" — $99/month, "Billed monthly", "For early mornings and lunch breaks before 4 PM." Features: 6 court hours a month before 4 PM; book up to 7 days ahead; 10% off coaching; one guest pass a month. Button "Choose Weekday".
- "Club" — $189/month, flagged "Most popular" with a clay marker, "Play three times a week, at any hour." Features: 12 court hours a month, peak included; 20% off coaching and extra hours; book up to 14 days ahead; member nights and early entry to draws; two guest passes a month. Button "Become a member".
- "Family" — $349/month, "Two adults and up to two juniors on one plan." Features: 20 shared court hours a month; 25% off the junior academy; book up to 14 days ahead; monthly racket restring. Button "Talk to the desk".
Annual billing shows the monthly-equivalent price reduced by fifteen percent with the caption "Billed annually". Under the grid, a slim strip reads "Court hour without a plan — Weekdays before 4 PM · peak from 4 PM" with two rate cells whose exact figures are not recorded; label them "Off-peak rate" and "Peak rate" with fictional values $32 and $48. Cards lift slightly with a soft shadow on hover.

## §7 FAQ accordion
Beside the pricing, or directly beneath it, a two-column area: left, eyebrow "FAQ", headline "Answers before you ask" and a "Book a court" button; right, eleven accordion rows divided by hairlines, each question in medium sans with a plus/minus marker, expanding to a short answer:
1. "Can I book without a membership?" — "Yes. Pay as you play costs nothing a month: book any free court up to three days ahead at the drop-in rate."
2. "How does annual billing work?" — "You pay for twelve months upfront and save 15%. Your court hours still reset every month."
3. "Do unused court hours roll over?" — "On Club and Family, up to four unused hours move to the next month. On Weekday they reset."
4. "Can I pause or cancel?" — "Monthly plans cancel any time before the next billing date. Weekday pauses for up to one month a year, Club and Family for up to two, for travel or injury."
5. "What counts as peak time?" — "Weekdays from 4 PM until close. Weekends have one flat rate all day."
6. "Can my partner use my hours?" — "On Family, all four players share the hours. On Club and Family, bring two guests a month; they pay their share of the court."
7. "Do you lend rackets?" — "Yes. The front desk finds you a racket if you forgot yours, and padel rackets and balls are free to borrow."
8. "Can juniors play?" — "Juniors play on every surface. Under twelve, an adult stays on site outside academy hours."
9. "When do you open and close?" — "Weekdays 6 AM–11 PM, weekends 7 AM–10 PM. The last booking starts an hour before closing."
10. "Is there parking?" — "Yes. The club in Harbour Palms has 80 parking spaces."
11. "How do I book a coach?" — "Pick a coach on the coaches page, choose one of their next free hours and book it. Prices vary by coach."
Only one answer needs to stay open at a time; rows are real buttons with expanded state announced.

## §8 Reviews, tournaments, gallery map and closing call-to-action
Reviews: eyebrow "Reviews", headline "What members text us after a match" with "match" in clay, subline "Played here? Tell us how it went. The desk reads every one." and a "Send a review" outline button. The scene sticks while scrolling: short message bubbles styled like phone texts arrive one by one into a column, each with a small dot marker, a one-or-two-sentence fictional message, a first name and plan label, for example "Clay was perfect after the rain. Booked again before I reached the car. — Ana, Club member" and "Coach remembered my backhand from last week. That never happens. — Dev, Weekday member". Invent eight such messages in the same voice; none may name a real person. "Send a review" opens a modal titled "Send a review" with fields Name, About (a select: The club, Coaching, A tournament, Membership), "How was it?" rating choices, a Your review textarea, a consent checkbox "The club may publish this with my first name and last initial", the note "Reviews are read by the front desk before they go up", and a "Send review" button. Submitting swaps the modal to a thank-you state: "Thank you — your review is with the front desk. We publish the good ones and answer the rest." with a Close button. The form goes nowhere; validate empty fields inline with small error text.

Tournaments: a band with the headline "Draws, finals and the occasional upset." ("upset" in olive), paragraph "Friday Night Doubles, the Club Open and the Club Championship. Members apply first; guests take every open spot." and a "Tournament calendar" button linking to `https://clayline.example/tournaments`. A wide placeholder shows `[Placeholder: finals-day crowd along a clay court fence, scoreboard in soft focus]`.

Gallery map: on pale stone, eyebrow "Club gallery", headline text "Courts, coaches and the odd trophy. Pick a spot on the map to zoom in, then drag or scroll to wander through the club." The stage is a large labelled placeholder map `[Placeholder: illustrated club grounds map — clay courts north, padel cages east, terrace and clubhouse south]` with pulsing spot markers. Clicking a marker zooms the stage toward that spot and shows a small caption card; a "Back to all" button resets the view. Dragging pans while zoomed. Markers pulse gently; the zoom itself is smooth, exact duration not recorded.

Closing call-to-action: a full-width aerial placeholder `[Placeholder: top-down aerial of courts at blue hour, nets casting long shadows]` with snow text: hours "Mon–Fri 6 AM–11 PM · Sat–Sun 7 AM–10 PM", then the mega headline "Court is free. Take it." and a solid snow button "Book a court" linking to `https://clayline.example/book`.

## §8A Motion Table
CDP-measured timing tokens used across the page: 400ms for colour and opacity fades, 700ms for transforms, shadows and tile fades, 1000ms for large reveals and lifts, and 2400ms for the slowest clipped-card reveals. Easings measured in capture: a strong ease-out `cubic-bezier(.22, 1, .36, 1)`, an ease-in-out `cubic-bezier(.65, 0, .35, 1)`, a soft ease `cubic-bezier(.45, 0, .15, 1)`, a springy overshoot `cubic-bezier(.34, 1.36, .64, 1)` for lifts and pops, plus plain `ease` and `ease-in-out` where listed. Rows below are CDP-measured only; anything not observed in capture is marked "not recorded" and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Fixed navigation bar on scroll | transform / translate settle | 1000ms | cubic-bezier(.22, 1, .36, 1) | CDP desktop + mobile |
| Navigation plates (menu, wordmark, booking, sound) | translate settle; box-shadow fade | 1000ms translate; 700ms shadow | cubic-bezier(.22, 1, .36, 1) | CDP desktop + mobile |
| Menu button lines | transform morph toward close mark | 1000ms | cubic-bezier(.34, 1.36, .64, 1) | CDP desktop |
| Menu panel open/close | clip-path reveal from under the bar | not recorded | not recorded | not observed in CDP capture |
| Buttons hover | translate lift; colour swap; box-shadow | 700ms translate; 400ms colour; 700ms shadow | cubic-bezier(.34, 1.36, .64, 1) lift; ease colour; cubic-bezier(.22, 1, .36, 1) shadow | CDP desktop |
| Links hover | background-size underline sweep | 700ms | cubic-bezier(.22, 1, .36, 1) | CDP desktop |
| Hero placeholder | very slow pan/drift | not recorded | not recorded | not observed in CDP capture |
| Hero sound bars | bars bounce in loop while sound is on | 1100ms loop | ease-in-out | CDP desktop + mobile |
| Sound toggle bars container | opacity fade | 400ms | cubic-bezier(.22, 1, .36, 1) | CDP desktop + mobile |
| Hero scroll cue dot | dot travels down the wheel outline in loop | 1800ms loop | cubic-bezier(.65, 0, .35, 1) | CDP desktop + mobile |
| Club fact labels and values on scroll | transform rise with opacity fade, staggered delays observed from 400ms to 1500ms | 700ms and 1000ms transform; 400ms and 700ms opacity | cubic-bezier(.22, 1, .36, 1) | CDP desktop + mobile |
| Clipped photo / coach / wide cards on scroll | clip-path reveal | 2400ms | cubic-bezier(.45, 0, .15, 1) | CDP desktop + mobile |
| Media images on scroll/hover | opacity fade; scale settle | 700ms opacity; 1000ms scale | ease opacity; cubic-bezier(.22, 1, .36, 1) scale | CDP desktop + mobile |
| Media video panels | scale settle | 1000ms | cubic-bezier(.22, 1, .36, 1) | CDP desktop |
| Highlighted plan card hover | translate lift | 1000ms | cubic-bezier(.34, 1.36, .64, 1) | CDP desktop + mobile |
| Plan card shadow | box-shadow fade | 1000ms | cubic-bezier(.22, 1, .36, 1) | CDP desktop |
| Billing toggle option | colour change on switch | 700ms | ease | CDP desktop |
| FAQ plus marker | transform rotate | 1000ms | cubic-bezier(.34, 1.36, .64, 1) | CDP desktop |
| FAQ accordion height open/close | height and opacity expand | not recorded | not recorded | not observed in CDP capture |
| Review message cards on scroll | transform tilt/settle into sticky stage | 1000ms | cubic-bezier(.34, 1.36, .64, 1) | CDP desktop |
| Message dot pulse | small dot fades in loop, delays 0ms / 150ms / 300ms | 1000ms loop | ease-in-out | CDP desktop + mobile |
| Review modal open | pop with slight overshoot | not recorded | not recorded | not observed in CDP capture |
| Gallery map tiles | opacity fade | 700ms | ease | CDP desktop + mobile |
| Gallery markers | ring pulse outward in loop | not recorded | not recorded | not observed in CDP capture |
| Gallery zoom/pan | stage scales toward chosen spot, drag pans | not recorded | not recorded | not observed in CDP capture |
| Back-to-top button | opacity and background fade; translate lift | 400ms fade; 1000ms translate | ease fade; cubic-bezier(.34, 1.36, .64, 1) translate | CDP desktop + mobile |
| Film grain overlay, if used | stepped grain shift | 800ms loop | steps(1) | CDP desktop + mobile |
| Closing aerial placeholder | slow pan | not recorded | not recorded | not observed in CDP capture |

## Responsive
Desktop layout is a twelve-column grid with four plan cards in a row, two-column menu tiles, and side-by-side FAQ heading and accordion. Width thresholds measured in the stylesheet cluster around 1100px, 1000px, 900px, 760px, 720px, 640px, 560px and 520px. Below roughly 1000px plan cards wrap two-by-two and the coaches paragraph drops under the headline; below roughly 760px the FAQ stacks, menu tiles become one column, and fact cells stack; below 640px the page edge tightens to 12px, hero fact tags wrap, plan cards go single-column, and the navigation bar shortens to about 52px with the wordmark plate shrinking before the booking button ever wraps. Display type is fluid via clamp at every width, so headlines shrink rather than overflow. Hover lifts only apply on devices that support hover; touch targets stay at least 44px. State honestly in code comments which narrow-screen behaviours are inferred from those thresholds rather than directly observed.

## What does not exist
No cookie or consent banner, no chat widget, no shop or checkout, no blog, no member login or dashboard, no live court-availability grid, no coach directory with real names or photos, no map embed from a mapping service, no newsletter form, no client or sponsor logo wall, and no footer award badge. Booking buttons are links to `.example` addresses only; nothing on the page takes payment or personal data beyond the fictional review modal, which submits nowhere.

## Build
Build one self-contained page with semantic landmarks: header navigation, main with hero, club, coaches, membership, FAQ, reviews, tournaments, gallery and closing sections in that order, then footer. Use CSS custom properties for the seven palette colours, the CDP-measured duration tokens in section 8A (400, 700, 1000 and 2400ms, plus the measured loop durations) and the measured easings, and reference the tokens everywhere instead of hard-coding timings. Implement the menu overlay, billing toggle, accordion, review modal with thank-you state, sticky review scene and zoomable gallery stage with small vanilla scripts; keep all state in the page. Every image or video area is a labelled placeholder box with its caption visible. Footer: pale stone ground, four columns — Visit (480 Palm Terrace, Solana City, FL 33133; "Get directions" link), Hours (Mon–Fri 6 AM–11 PM; Sat–Sun 7 AM–10 PM), Club (About, Coaches, Tournaments, Memberships, Contacts, Book a court), Contact (+1 (555) 010-0142, `hello@clayline.example`, Instagram, YouTube) — plus a Legal row (Privacy Policy, Terms of Service, Club Rules) and a bottom line "© 2026 Clayline Courts · Solana City, Florida · 25.73° N, 80.23° W". All footer links use `.example` domains.

## Verify
Check that: the page renders top to bottom in the specified order at desktop and narrow widths with no horizontal scroll; only the seven palette colours appear; no real brand, founder, city-district or agency name appears anywhere in the rendered page; every email and external link uses a `.example` domain; every media area is a labelled placeholder; the menu, billing toggle, accordion, review modal and gallery zoom all work by keyboard and announce their state; motion timings match section 8A and "not recorded" items use instant or token-based timing with a comment; reduced-motion users get a still, fully usable page; and no cookie banner, chat widget, shop, login or payment element exists.
