---
title: Redwall Proving — Adversarial Testing and Team Training
sourceUrl: https://in.security/
siteType: Business & Services
author: agot
tags: adversarial testing, team training, dark hero, red accent, service index
---

# Redwall Proving — Adversarial Testing and Team Training

## Role

You are a senior front-end developer building a polished marketing homepage for a specialist adversarial-testing consultancy. You are fluent in semantic HTML, modern CSS custom properties, small vanilla JavaScript state machines, inline SVG icons, and precisely timed micro-interactions. You treat every millisecond, easing curve, hex value, and breakpoint in this specification as a requirement, not as decoration, and you never add a section, claim, logo, or price that the specification does not describe.

## Goal

Build one long, dark, confident homepage for Redwall Proving, a fictional consultancy that tests how well organisations withstand determined attackers and trains their teams to spot, resist, and recover from attacks. The page opens with a dense top navigation carrying grouped menus and a telephone number, then a tall photographic hero with a mono pre-heading, a short promise headline, and two call-to-action buttons. Below the hero the argument runs in sequence: an introduction with a four-item proof strip, four training course cards, an events and workshops block, a three-card knowledge-base row, a numbered index of seven technical services with a detail panel, a closing call to action, and a large multi-column footer.

All brand names, people, course titles, event names, article headlines, metrics, and copy in this specification are fictional placeholders invented for this build. Every photograph and logo is a labelled placeholder box or a hand-drawn inline SVG; do not hotlink, embed, or reproduce any real photograph, logo, badge, or artwork. Prices never appear on this page; where a course is described as complimentary, keep it as words only, with no currency symbol and no amount.

## Rules

- One self-contained page: a single HTML document with embedded CSS in the head and embedded JavaScript at the end of the body. No build step, no framework, no external font file, no external image, and no network request of any kind.
- Fictional identity only. The brand is Redwall Proving. Never write any real company, product, accrediting body, event, customer, or person name anywhere in the visible page, in class names, in comments, or in placeholder labels.
- Media are placeholders: every image area is a labelled box with a dashed inner border and a short caption such as "Placeholder: testing laboratory" or "Placeholder: course cover". Nothing loads or imitates a real media file.
- Icons are inline SVG drawn by hand: chevrons, arrows, a telephone glyph, and simple geometric marks for the proof strip. No icon font and no icon library.
- Motion must follow the motion table in section 8A exactly: trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library choice with a free alternative, and a reduced-motion fallback for every row.
- Accessibility is part of the design: a skip link, visible focus rings in the red accent, aria-expanded on menu buttons, aria-labels on icon-only controls, alt text on every placeholder figure, and a prefers-reduced-motion block that stills every reveal and hover shift.
- Forms are inert demonstrations. The closing call to action is a pair of links, not a working form; nothing on the page sends data anywhere.
- Keep the page honest about scope: no pricing table, no booking checkout, no sign-in screen, no article reader, and no course player. Those destinations exist only as navigation and footer links pointing at inert fragment identifiers.

# Replica Specification

## §1 Palette and type

The palette is a near-black stage lit by one signal red, with warm dark-red depths behind panels and pale grey text. Use these exact custom properties on the root element and reference them everywhere; do not introduce other hues.

- Stage near-black: #151515. True black for the deepest bands: #000000. Panel ink: #111111. Deep red-brown panel ground: #511716. Primary accent red: #d21c19. Darker red for pressed and hover states: #a81614. Pale red tint for small highlights: #e98e8c.
- Paper white: #ffffff. Off-white ground: #f9fafb. Pale border: #dee2e6. Mid grey for secondary text on light: #6c757d. Dark grey body ink on light: #212529. Muted line on dark: #343a40.

The red accent is reserved for primary buttons, the mono pre-heading, active navigation states, focus rings, numerals in the service index, and small status marks; it never becomes a large background field except inside the closing call-to-action band, where a deep red-brown #511716 ground carries white text. Sections alternate near-black and off-white so the page reads black, white, and red at a glance.

Typography uses three system stacks, because the page must be self-contained. Headings use a geometric grotesque stack: "Space Grotesk", "Helvetica Neue", Arial, sans-serif, weight 600, letter-spacing minus 0.01em, line-height 1.08. Body copy uses the same sans stack at weight 400, 17px, line-height 1.6. Eyebrows, the hero pre-heading, service numerals, dates, and card microcopy use a mono stack: "Source Code Pro", ui-monospace, Menlo, Consolas, monospace, 12px to 14px, letter-spacing 0.06em, uppercase for eyebrows only. The hero headline is clamp(40px, 5.4vw, 72px). Section headlines are clamp(30px, 3.8vw, 50px). Card titles are 21px to 24px. Numbers in the proof strip use tabular figures so they do not jitter.

Layout rhythm: a centred column of max-width 1320px with 32px side padding on desktop, 20px on small screens. Sections breathe with 96px vertical padding on desktop and 64px below 768px. Cards use 8px corner radius, 1px borders, and no drop shadow on dark grounds; on light grounds a single soft shadow of 0 10px 28px rgba(0,0,0,0.08) is allowed. Buttons are rectangular with 4px radius, 50px tall, 26px horizontal padding, semibold 15px label, because this brand is blunt and technical rather than friendly and pill-shaped.

## §2 Top navigation

At the very top sits a sticky header on near-black #151515 with a 1px bottom hairline #343a40. Left: the Redwall Proving wordmark in white, 20px semibold, preceded by a 24px square red tile containing a white wall glyph drawn as inline SVG (three stacked brick courses with offset vertical joints). Centre navigation items, 15px medium, white at 88 percent opacity: About, Training, Technical Services, Knowledge Base. The About item opens a dropdown listing The Team, Accreditations, and Knowledge Base. The Training item opens a dropdown listing Upcoming Events, Adversarial Craft Training, Threat Hunting Training, Assumed Breach Simulation, Complimentary Awareness Session, and Password Habits 101. The Technical Services item opens a dropdown listing the seven services named in section 7. Right side: a telephone number in mono type, written as an invented number in words-and-digits pattern such as "Call 0800 555 0142", and a red button "Contact us". Below 992px the centre navigation collapses behind a hamburger button labelled "Menu"; the contact button stays visible.

Each dropdown is a dark panel, #111111 ground, 1px border #343a40, 8px radius, 20px padding, opening with opacity 0 to 1 and translateY minus 6px to 0 over 200ms with the house curve cubic-bezier(0.25, 0.1, 0.25, 1). Dropdown links are 15px, white at 85 percent, brightening to full white with a red left tick sliding in on hover over 100ms. The chevron beside each top item rotates 180 degrees over 100ms while its menu is open. Only one menu is open at a time; Escape closes it and returns focus to its button. A skip link precedes the header in the tab order, visually hidden until focused, then shown as a red pill at the top left.

On mobile the hamburger opens a full-height drawer from the right, near-black ground, with the same four groups as accordion rows. Each group row carries a chevron toggle at its right edge; tapping the toggle expands the child list with a height animation of 350ms and rotates the chevron 90 degrees. The telephone number and contact button sit at the foot of the drawer. A close button returns focus to the hamburger.

## §3 Hero

The hero is a tall photographic band, min-height 75vh on desktop and 62vh below 768px, built from a full-bleed placeholder labelled "Placeholder: operations room at night" with a dark gradient overlay from rgba(0,0,0,0.82) at the left to rgba(0,0,0,0.35) at the right, so white text stays legible. A decorative dotted grid sits at the bottom left on wide screens: a 180px square of small white dots at 28 percent opacity, drawn with a radial-gradient background at 18px spacing, masked to fade at its edges. Content is left aligned in the 1320px column, vertically centred.

A mono pre-heading in red #d21c19 reads "SPECIALIST ADVERSARIAL TESTING". The headline, two lines, reads "We test the wall before someone else does." with the word "wall" underlined by a 5px red rule. Under it, a 19px paragraph at 82 percent white, max-width 600px: "Manual testing, simulated attacks, and hands-on training that show exactly where your defences bend, and how to strengthen them." Two buttons follow in a row: a red primary button "Technical services" and an outlined white button "Training services". Under the buttons, three small social links in mono type with inline SVG glyphs: "Field notes", "Community", and "Recordings", each inert.

Hero text enters on load with the staggered rise described in the motion table: pre-heading, headline, paragraph, and buttons each fade and rise 18px, staggered by 90ms. The placeholder image itself settles from a very slight scale of 1.04 to 1 over 750ms. Below 660px the buttons stack full width and the dotted grid is hidden.

## §4 Introduction and proof strip

Directly under the hero, a light section on #f9fafb ground. Eyebrow "WHO WE ARE" in mono red. Headline: "Testers and trainers: guard the future of your organisation." Two paragraphs follow in dark ink at 17px. First: "Redwall Proving is a specialist testing consultancy founded by two invented practitioners, Mara Ellison and Devon Park, who have spent their careers finding the gaps that automated scans walk past." Second: "We run training for teams and management, raising awareness and teaching practical skills, and we provide hands-on testing for organisations that need immediate help with their infrastructure. The aim is simple: prevent the breach, and be ready if one comes anyway." A text link "More about us" with a right arrow sits under the paragraphs; the arrow slides 4px right on hover over 100ms.

Beside or beneath the copy, a proof strip of four items in a row on desktop, two by two below 900px, one column below 500px. Each item has a small red inline SVG mark, a bold 20px label, and a one-line grey description. The four fictional items: "Twenty-plus years of practice" with "Combined field experience across the senior team"; "Independently accredited" with "Assessed against a published testing standard"; "Personal service" with "You speak to the tester who did the work"; "Tailored reporting" with "Findings written for your board and your engineers". Items reveal on scroll with a 16px rise and fade, staggered by 70ms.

## §5 Training courses

A dark section, near-black ground, eyebrow "TRAINING", headline "Experts who teach the craft: prevent, detect, respond." Four course cards follow in a row on desktop, two below 1100px, one below 660px. Each card: a 4-to-3 cover placeholder labelled "Placeholder: course cover", a mono tag, a 22px title, two lines of copy at 78 percent white, and a "Learn more" link with an arrow.

The four fictional courses, in order: tag "HANDS-ON", title "Adversarial Craft Training", copy about thinking like an attacker against a laboratory network. Tag "DETECTION", title "Threat Hunting Training", copy about searching logs and endpoints for quiet intruders. Tag "COMPLIMENTARY", title "Awareness Session", copy about a short session that teaches staff to spot manipulation. Tag "COMPLIMENTARY", title "Password Habits 101", copy about why weak passwords fall and how passphrases help. Cards lift 4px and their border brightens to red on hover over 200ms; the cover placeholder scales from 1 to 1.03 inside its clipped frame over 400ms. Cards reveal on scroll staggered by 80ms.

## §6 Events and knowledge base

First, a light section: eyebrow "EVENTS AND WORKSHOPS", headline "Training sessions and workshops: upcoming dates." A link "All events" sits at the right of the headline row. One featured event card spans the column: a 21-to-9 placeholder labelled "Placeholder: workshop room", a mono date label reading an invented range such as "12 to 13 March 2027", the title "Breach the Perimeter, Spring Edition (Online)", and a line naming an invented host gathering, "Hosted with the Northfield Practitioners Forum". The card is one inert link; hovering it deepens its shadow and slides its arrow.

Second, a dark section on #151515: eyebrow "KNOWLEDGE BASE", headline "Latest notes and insights: from the field notebook." A link "All articles" sits at the right. Three article cards in a row, stacking below 900px, each with a 4-to-3 placeholder, a mono date, and a headline. Invent three fictional headlines in the pattern of a tooling note, a directory-services warning, and a detection write-up, for example "Automating the Guessing Game: Lessons From a Password Laboratory", "When the Group Key Opens Every Door", and "Following Quiet Footprints Through the Login Logs". Dates are invented month-and-year labels. Card hover follows the same lift as the course cards.


## §7 Technical services index

A light section, eyebrow "TECHNICAL SERVICES", headline "We have you covered: seven ways we test." The centrepiece is a two-part layout. On the left, a numbered index of seven rows, each row a full-width button with a mono red numeral 01 to 07, a 20px semibold service name, and a chevron at the right. On the right, a detail panel, white ground, 1px pale border, 8px radius, min-height 420px, showing the selected service: a large numeral watermark in pale red, a 28px title, a two-to-three-line paragraph, a three-item checklist with red tick discs, and a red button naming the service, such as "Penetration testing services". Selecting a row swaps the panel content with the 260ms fade-and-rise in the motion table and marks the row active with a red left bar and near-black text. The first service is selected on load. Below 900px the index sits above the panel and the rows shrink to 17px.

The seven fictional services, in order, each with invented copy in this pattern. 01 Penetration testing: in-depth manual testing of infrastructure, networks, and applications, so the organisation stays one step ahead of attackers; a proactive approach rather than a reactive one. 02 Vulnerability assessments: identifying weaknesses across digital assets so they can be fixed before they are used against the organisation. 03 Red team testing: a focused simulated adversary, run as a realistic exercise tailored to the organisation, testing people, process, and technology together. 04 Cloud configuration audit: as services move to hosted platforms, checking the configuration so convenience does not quietly widen the attack surface. 05 Directory password audit: measuring how many account passwords would fall to a determined guessing effort, and reporting the pattern without exposing the secrets. 06 Phishing assessments: testing the human attack surface with controlled, consented campaigns, then training the people who need it most. 07 Build reviews: reviewing how systems are assembled and hardened before they go live, so peace of mind is designed in from the start. Checklist items are invented per service, three each, in the pattern of scope, method, and reporting.

## §8 Closing call to action

A deep red-brown band, #511716 ground, with the dotted grid returning at low opacity in the top right corner. Headline in white: "Ready to get started?" Paragraph at 85 percent white: "Tell us what keeps you awake, and we will suggest the smallest test that answers it." Two elements sit side by side: a white button "Speak to us" with near-black text, and the invented telephone number in large mono white type as an inert link. Under them, the three social links from the hero repeat in mono type. The band reveals on scroll with a single 20px rise.

## §8A Motion Table

Sources are labelled per row. "CDP rendered" means the animation was recorded running in a real browser engine during capture, with its rendered duration and delay. "CSS measured" means the timing was read from stylesheet declarations. "JS literal" means the value was read from script constants or from the small scripted behaviours the page needs. Where the rendered record and the stylesheet disagree on easing, both are stated and the rendered duration and delay win. Every row uses plain CSS transitions, CSS keyframe animations, or the Web Animations API; no animation library is required. The free alternative column names what to use if a library is preferred anyway. Reduced-motion behaviour for every row is governed by the global rule at the end of this section unless a row says otherwise.

The rendered capture for this page was quiet, as befits a sober consultancy homepage: ten genuine animation events were recorded during load and scroll, dominated by 750ms visibility transitions on full-width images and 100ms colour, transform, and opacity transitions on icons and links, all on the house curve cubic-bezier(0.25, 0.1, 0.25, 1). Consent-banner motion was excluded from that count and must not be built. The table therefore leans on CSS-measured timings for hover and reveal states, labelled honestly per row.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load and scroll | Full-width placeholder images, visibility and opacity | Hidden and opacity 0 to visible and opacity 1 | 750ms, delay 0ms, four instances recorded | cubic-bezier(0.25, 0.1, 0.25, 1) | Fires as each image enters during scroll, once | CSS transition; alternative: Web Animations API | CDP rendered, 4 events |
| 2 | Hover or focus on links and icons | Colour, transform, opacity, width | Resting value to hover value | 100ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition; alternative: none needed | CDP rendered, 6 events |
| 3 | Page load | Hero text block, opacity and transform | opacity 0, translateY(18px) to opacity 1, translateY(0) | 600ms, stagger 90ms across pre-heading, headline, paragraph, buttons | cubic-bezier(0.25, 0.1, 0.25, 1) | Plays once on load, fill both | CSS keyframes; alternative: Motion One animate function | CSS measured curve, JS literal stagger |
| 4 | Page load | Hero placeholder image, transform scale | scale 1.04 to scale 1 | 750ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Once, fill forwards | CSS transition; alternative: Web Animations API | CSS measured, matching row 1 duration |
| 5 | Hover or focus on nav item | Dropdown panel, opacity and transform | opacity 0, translateY(-6px) to opacity 1, translateY(0) | 200ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Sticky header, not scroll linked | CSS transition; alternative: none needed | CSS measured |
| 6 | Menu open state | Nav chevron, transform rotate | 0deg to 180deg | 100ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition | CSS measured |
| 7 | Mobile drawer group toggle | Child list height and chevron rotate | Collapsed to expanded, chevron 0deg to 90deg | 350ms height, 100ms chevron | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition on grid-template-rows; alternative: Web Animations API | CSS measured pattern, JS literal toggle |
| 8 | Scroll into view | Proof items, course cards, article cards, opacity and transform | opacity 0, translateY(16px) to opacity 1, translateY(0) | 500ms, stagger 70ms to 80ms per item | cubic-bezier(0.25, 0.1, 0.25, 1) | IntersectionObserver at 20 percent visibility, once | IntersectionObserver plus CSS; alternative: GSAP ScrollTrigger, which is free | CSS measured curve, JS literal observer pattern |
| 9 | Card hover | Card transform and border colour | translateY 0 to minus 4px, border to red | 200ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition | CSS measured |
| 10 | Card hover | Cover placeholder scale inside clipped frame | scale 1 to scale 1.03 | 400ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition | CSS measured |
| 11 | Service row selected | Detail panel content, opacity and transform | opacity 0, translateY(10px) to opacity 1, translateY(0) | 260ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS keyframes re-triggered by class; alternative: Web Animations API | JS literal pattern |
| 12 | Service row hover or active | Left bar width and numeral colour | Bar 0px to 4px, numeral grey to red | 100ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition | CSS measured |
| 13 | Link hover | Arrow glyph, transform | translateX 0 to translateX(4px) | 100ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition | CDP rendered pattern, row 2 |
| 14 | Button hover | Background and border colour | Red #d21c19 to darker red #a81614 | 100ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Not scroll linked | CSS transition | CSS measured |
| 15 | Scroll into view | Closing band, opacity and transform | opacity 0, translateY(20px) to opacity 1, translateY(0) | 600ms, delay 0ms | cubic-bezier(0.25, 0.1, 0.25, 1) | IntersectionObserver, once | IntersectionObserver plus CSS; alternative: GSAP ScrollTrigger, which is free | CSS measured curve |

Global reduced-motion rule: inside a prefers-reduced-motion reduce block, every keyframe animation in rows 3 and 11 is removed and elements are shown in their final state (opacity 1, no transform); transitions in rows 1, 2, 4 to 10, and 12 to 15 drop to 1ms; the hero image never scales; card lifts and arrow slides do not occur, though colour changes may remain instant. Nothing on the page may move continuously for a reduced-motion visitor, and no content may depend on motion to become visible.

Timing census behind the table, for the builder's intuition: the stylesheet's dominant transition duration is 100ms on the single house curve cubic-bezier(0.25, 0.1, 0.25, 1), followed by 200ms and 400ms for larger surfaces, with 750ms reserved for image reveals. There are no looping animations on the homepage at all. If a new micro-interaction is needed, reach for 100ms on the house curve first and justify anything longer.

## §9 Footer

Footer on near-black #151515, top hairline #343a40. Top area in three parts. Left: wordmark and wall glyph, the invented telephone number in mono type, an invented email address written mid-sentence in the pattern "Write to hello@redwallproving.example and a tester will reply", and an invented postal address in the pattern "Unit 4, Harrowgate Yard, Millfield, Northshire" with an invented postcode. Middle: a link column headed "Technical Services" listing the seven services. Right: a link column headed "Training" listing the six training destinations from the navigation. A second row carries policy links: Cookies Policy, Privacy Policy, and the four About destinations. Bottom row: a copyright line with the current year and the fictional legal name "Redwall Proving Limited", plus an invented company registration number written in words-and-digits pattern. Below 768px the columns stack, services first, and the address block moves above them.

## Responsive

Breakpoints that matter, in order: 1400px and 1320px trim the column padding; 1200px reduces hero headline size and proof-strip spacing; 1100px moves course cards to two columns; 992px is the main structural break, where navigation collapses to the hamburger drawer, the hero min-height drops, and the service index stacks above its panel at 900px; 768px switches section padding, footer stacking, and headline sizes; 660px makes course and article cards single-column and hero buttons full width; 500px makes the proof strip single-column. The page must never scroll horizontally at 390px width: the service index rows, event card, and footer columns all shrink or wrap, and the mobile drawer is full width with its own close button. Touch targets stay at least 44px tall. The telephone number in the header hides below 768px, leaving the contact button and hamburger.

Mobile behaviour is specified from the stylesheet's media queries; treat the 390px layout as a first-class design, not a squeezed desktop. The hero headline at 390px is about 40px, the two hero buttons stack, and the first course card appears shortly after the proof strip so the offer still tells its story on a phone.

## What does not exist

There is no pricing table and no price anywhere. There is no sign-in form, no account dashboard, no booking checkout, no course player, no article reader, no search box, no language switcher, no cookie banner, no chat widget, no video file, no real logo wall, no testimonial photograph, and no map. Navigation, card, and footer links are inert fragment links. The service detail panel never loads remote content; all seven services are written into the page. If a builder feels a section is missing, the correct move is to leave it out; this page is a marketing homepage only.

## Build

Build in this order. First, the document skeleton with skip link, sticky header with dropdowns and mobile drawer, main sections in the order given, and footer, using semantic landmarks and heading order h1 once, then h2 per section, h3 per card. Second, the design tokens from section 1 as root custom properties, then layout: column, grids, cards, buttons, index rows. Third, the inline SVG artwork: wall glyph, chevrons, arrows, telephone glyph, proof-strip marks, and tick discs. Fourth, placeholder figures with labels and dashed inner borders. Fifth, JavaScript behaviours: dropdown open and close with Escape and focus return, mobile drawer with accordion groups, service index selection swapping the detail panel, and IntersectionObserver reveals. Sixth, the motion layer exactly per section 8A, then the reduced-motion block. Seventh, responsive passes at each breakpoint. Keep all CSS in one style element and all JavaScript in one script element; use no external assets, fonts, or libraries, so the file works offline by double-clicking it.

Class naming is BEM-like and fictional: redwall-header, hero-banner, course-card, service-index, service-panel, article-card, and so on. No class, id, comment, or data attribute may contain a real brand, product, or customer name.

## Verify

Check the finished page against this list before calling it done. One: full-width placeholder images reveal over 750ms and every hover transition is 100ms, 200ms, or 400ms on the house curve cubic-bezier(0.25, 0.1, 0.25, 1), with no looping animation anywhere. Two: selecting each of the seven service rows swaps the detail panel in 260ms and marks exactly one row active. Three: with reduced motion emulated, nothing rises, scales, or slides, and all content is visible immediately. Four: at 390px width there is no horizontal scrollbar, hero buttons stack, and the hamburger opens a full-width drawer whose groups expand. Five: keyboard-only navigation reaches every menu, card link, service row, and footer link with a visible red focus ring, and Escape closes menus. Six: search the file for currency symbols and for any real company or customer name; both searches must return nothing. Seven: every image area is a labelled placeholder and every icon is inline SVG. Eight: the page makes zero network requests.
