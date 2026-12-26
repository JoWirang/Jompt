---
title: Taperline Barbers — Five Shops, One Chair at a Time
sourceUrl: https://www.myrendezvous.ca/
siteType: Fashion & Beauty
author: agot
tags: barbershop, booking, locations, client reviews, editorial serif
---
# Taperline Barbers — Five Shops, One Chair at a Time

## Role

You are a senior front-end engineer and brand designer building a single-page marketing homepage for Taperline Barbers, a fictional group of five barbershops in the fictional city of Northbridge. Build exactly the page specified below: same section order, same black-and-white editorial palette, same serif, typewriter, and grotesque type trio, same five location cards, same client-review slider, same app band, same journal slider, same four-column FAQ, and the same measured motion timings. Every brand, shop name, street, person, review, article, and statistic in this specification is fictional and must be used as written. Do not substitute any real company, real barbershop, real street address, real reviewer, or real booking provider anywhere in the build, including alt text, aria labels, class names, file names, comments, and placeholder captions.

## Goal

Produce one sharp, editorial, quietly luxurious barbershop homepage. The journey is: a slim header with a menu, shop links, and a persistent book-now action; a large serif hero statement about modern short hair; a manifesto line about the pleasure of feeling yourself; a five-card locations section with opening hours and contact rows; a client-review slider with portrait placeholders; an app band with three numbered benefits and download buttons; a journal section called Paper with a free-scrolling article slider; a four-column FAQ of dropdowns; a closing book-now band; and a compact footer. A floating book-now pill follows on scroll until the booking panel is ready. The mood is a printed grooming magazine: white fields, near-black ink, hairline rules, uppercase micro-labels, italic serif accents, and motion dominated by 200ms ease transitions, an 800ms review slider, and a 1200ms smooth-scroll glide. Nothing is playful, nothing is rounded into softness; the page should feel like a well-kept shop window.

## Rules

- Fictional brand only: the group is Taperline Barbers, short name Taperline. Its five fictional shops are Queen Street, Scarborough Lane, Yonge and Wellington, King and Bathurst, and Mutual Street, all in fictional Northbridge. Never introduce another company or shop name.
- Every link that would leave the page points to a path on taperline.example written mid-sentence, for example "the full price list lives at taperline.example/services for reference", never as the final token of a sentence.
- Contact address, where needed, is hello@taperline.example written mid-sentence so no full stop directly follows the domain. Phone numbers are fictional 555 numbers written in full.
- Prices and money amounts are written in words if mentioned at all, for example "cuts from forty-five dollars" spelled out in full, with no currency code and no currency symbol. Percentages, counts, times, and day numbers may use digits.
- Media are labelled placeholder boxes with a visible caption such as "Placeholder: barber finishing a skin fade, 1200 by 1500px". Never hotlink photography and never reproduce photographs of people; portrait and interior frames are empty warm-grey boxes with captions.
- The hero film is a labelled video placeholder: a muted, looping, inline film area represented by a still warm-grey panel with a visible caption and a play control that opens a labelled panel. Do not embed any real film file or third-party player.
- One page only. No routing, no working booking engine, no payment, no account system, and no analytics. Book-now controls open a simple labelled booking panel with shop, service, and time choices that confirm nothing.
- Use semantic landmarks: one header, one nav, one main, one footer, and exactly one h1. Menu, dropdown, slider, and booking controls are real button elements; location and article cards are anchor elements.
- Motion values in section 8A are measured values, not suggestions. Implement them literally, including rendered easing where it differs from a declared value, and keep the source label of every row in a code comment.
- Respect prefers-reduced-motion exactly as described in section 8A. The measured stylesheet contained no reduced-motion block, so the fallback in this specification is an added accessibility requirement, labelled as such.
- No vague sizing. Every headline, gap, padding, radius, and duration below is given in exact px, rem, vw, or ms; do not round them into a generic scale.

## Replica Specification

## §1 Palette and type

- Paper white: #ffffff, the dominant field for header, hero, locations, journal, and footer. Soft field: #fafafa for alternating bands and card interiors. Hairline greys: #dddddd for rules, #cccccc for stronger dividers, #c8c8c8 for slider tracks, #eeeeee for quiet fills, #f2f2f2 for input fields.
- Ink: #000000 for display headlines and primary buttons, #222222 for body text and card titles, #333333 for secondary text, #999999 for muted labels and disabled slider arrows. Deep blue-black #020014 appears only in the darkest footer strip and the booking panel backdrop at 75 percent opacity.
- Accent green: #c7d9a7, a pale sage used sparingly for the app band field, the open-state dropdown marker, and the floating book-now pill hover wash. Accent orange: #ff622b, used only for the small "new shop" tag and form-error text. Link blue #3898ec and #0082f3 are framework defaults measured in the stylesheet; do not use them for visible links, which stay ink with an underline offset of 3px.
- Slate tones #5d6c7b and #282c32 appear in secondary button borders and the app band text. Shadows are minimal: 0 1px 3px black at 8 percent on location cards, 0 8px 24px black at 10 percent on the booking panel, nothing else.
- Type trio: an editorial serif for display headlines and review quotes, a typewriter face for labels, hours, and article meta, and a clean grotesque sans for body, navigation, and buttons. In code, name the stacks --font-serif, --font-typewriter, and --font-sans, falling back to Georgia, Courier New, and system sans. Never load a real brand font file.
- Display scale: hero h1 88px / 1.02 serif at 1440px wide, 72px at 1024px, 56px at 768px, 51px at 390px as rendered in capture. Section h2 56px / 1.05 serif desktop, 40px tablet, 32px mobile. Card h3 28px / 1.15 serif. Body 17px / 1.6 sans desktop, 16px mobile. Micro-labels 12px / 1.4 typewriter uppercase, letter-spaced 0.1em. Review quotes 24px / 1.45 serif italic. Hours and contact rows 14px / 1.5 typewriter.
- Layout: max container 1400px, side padding 48px desktop, 32px tablet, 20px mobile. Section vertical padding 120px desktop, 88px tablet, 64px mobile. Hairlines 1px in #dddddd. Radius: 0px on cards and media, 999px on pill buttons and the floating book-now pill, 4px on inputs and dropdown panels.
- Buttons: primary pill, ink field, white text, 52px tall, 32px horizontal padding, 15px sans semibold, with a small circular arrow badge at the right edge. Secondary pill, transparent field, 1px ink border, ink text. Hover states are measured 200ms ease transitions, section 8A rows 2 and 3.

## §2 Header and floating book-now pill

- Header: absolute over the hero at rest, then sticky with a white field and 1px bottom rule after 80px of scroll. Height 80px desktop, 64px mobile. Left: wordmark "Taperline" in 24px serif with "Barbers" in 12px typewriter uppercase beneath it. Centre navigation, 15px sans, 28px gaps: "Company", "Appointment", "App", "Services and Prices", "Reviews", "FAQ", "About us", "Join the team", "Taperline Paper". Right: a shop switcher listing the five fictional shops, social icon buttons, and a primary pill "Book now".
- Mobile: navigation collapses behind a menu button at 991px and below. Opening the menu stops smooth scrolling; closing it, or tapping any menu link, restarts smooth scrolling, exactly as measured in the inline script. The menu panel is full-height white, links 28px serif stacked with 20px gaps, shop list and book-now pill pinned at the bottom.
- Floating pill: a fixed "Book now" pill, bottom centre on mobile and bottom right on desktop, ink field, white text, 56px tall, radius 999px, appears after 400px of scroll. It is a placeholder for the booking action: once the booking panel script reports ready, the pill fades out and is removed after 150ms; in this replica, clicking it opens the labelled booking panel directly. Keep the 150ms removal timing in code comments as the measured behaviour.
- Booking panel: modal sheet, white field, radius 4px, max-width 520px, backdrop #020014 at 75 percent. Fields: shop select with the five fictional shops, service select with "Skin fade", "Classic cut", "Beard trim", "Hot towel shave", and "Cut and finish", barber select with fictional names, and a grid of time chips. A confirm button closes the panel with the message "This is a design replica; no appointment was booked." Focus is trapped while open and returns to the invoking button on close.

## §3 Hero and manifesto

- Hero: white field, content starting 168px from the top desktop and 120px mobile. Eyebrow, 12px typewriter uppercase muted: "Five shops in Northbridge". H1 serif ink, max-width 1100px: "Northbridge-based barbershops specialising in the latest modern short hair styles". The words "modern short hair" are italic serif. Supporting line, 19px sans, max-width 560px: "It is not just about getting a haircut. It is about the luxury of taking time for yourself in a busy schedule."
- Two pill buttons: primary "Book now" opening the booking panel, secondary "Download app" scrolling to the app band. Both 52px tall. Beneath them, a row of three proof items in 13px typewriter: "5 locations", "Walk-ins welcome", "Open seven days", separated by 1px vertical rules.
- Hero media: a full-width 21 by 9 film placeholder below the copy, warm-grey field, caption bottom-left "Placeholder: looping film inside a Taperline shop, chairs and mirrors, 2100 by 900px", circular play button centre opening a labelled panel that reads "Film placeholder. No real video is embedded in this replica." The panel never autoplays sound.
- Manifesto band: soft field #fafafa, centred, 96px vertical padding. Small label "When you look good, you feel good" in 12px typewriter uppercase, then H2 serif 48px: "It is all about the pleasure to feel yourself", with "pleasure" in italic. One supporting sentence, 17px sans muted, max-width 620px: "A chair, a mirror, and forty unhurried minutes that belong to nobody else."
- Hero and manifesto reveal: section blocks fade and rise as they enter the viewport under the script section check; the measured capture recorded the resulting 200ms ease transitions on interactive children rather than a separate block animation, so implement block reveal as opacity 0 to 1 and translateY(24px) to 0 over 600ms ease-out, labelled as an interpretation in code, while keeping every measured row in section 8A literal.

## §4 Locations

- Section heading row: H2 serif "Locations" left with a large count "5" in 96px serif outline style beside it, and a right-aligned paragraph: "Five chairs, five neighbourhoods, one standard. Every shop keeps the same hours and the same quiet."
- Five location cards in a horizontal scroll row on desktop with 24px gaps and snap points, stacking vertically on mobile. Card width 420px desktop, full width mobile, white field, 1px border #dddddd, radius 0, padding 0 with an inner info block padded 28px.
- Each card: a 4 by 3 placeholder panel with caption, H3 shop name in 28px serif, then three labelled info rows in 14px typewriter, each label 12px uppercase muted above its value: "Opening hours" with "Monday to Friday 10:00 to 20:00, Saturday 10:00 to 19:00, Sunday 11:00 to 18:00"; "How to find us" with a fictional address; "We would like to hear from you" with a fictional 555 phone number. A "Learn more" pill button and a "Book now" text link close the card. Each info row is a dropdown row with a chevron icon; opening one rotates its chevron over 200ms ease, section 8A row 1, and only one row per card stays open.
- Card one: "Queen St", address "309 Queen Street West, Northbridge", phone "+1 555-010-2383", caption "Placeholder: Queen Street shop interior, five chairs".
- Card two: "Scarborough Lane", address "2078 Lawrence Avenue East, Unit A, Northbridge", phone "+1 555-010-1644", caption "Placeholder: Scarborough Lane shop interior, brick wall".
- Card three: "Yonge and Wellington", address "33 Yonge Street, Suite 110, Northbridge", phone "+1 555-010-1333", caption "Placeholder: Yonge and Wellington shop interior, tall mirrors".
- Card four: "King St and Bathurst", address "720 King Street West, Unit 135, Northbridge", phone "+1 555-010-4265", caption "Placeholder: King Street shop interior, evening light".
- Card five: "Mutual St", address "30 Mutual Street, Unit 3, Northbridge", phone "+1 555-010-6232", caption "Placeholder: Mutual Street shop interior, newest chairs", with a small orange #ff622b tag reading "Newest shop".
- Card hover: border deepens to #222222 and the placeholder panel scales to 1.03 over 300ms; the transition is a CSS-measured all 300ms row, section 8A. The scroll row shows a thin progress track in #c8c8c8 with an ink fill.

## §5 Clients slider

- Heading row: H2 serif "Clients" left, slider arrows right: two circular outline buttons, 56px diameter, 1px ink border, chevron icons. The previous arrow starts disabled at 40 percent opacity; disabled state changes opacity over 200ms ease, section 8A row 4, and outline-width transitions on focus and hover are also measured at 200ms ease.
- Slider: one review visible on mobile at 320px breakpoint settings, auto-width slides with 62px gaps on desktop, parallax on slide media, slide speed 800ms, navigation wired to the two arrow buttons. These are JS-measured values, section 8A rows 10 and 11. Implement with a slider library or a scroll-snap track plus scripted arrow movement matching the 800ms speed; free alternative is native scroll-snap with scroll-behavior smooth and the same gap.
- Six fictional reviews. Each slide: a 3 by 4 portrait placeholder with caption, H3 first name in 24px serif, quote in 24px serif italic, and a 13px typewriter line naming the shop and barber. Reviews: Mateo — "I have visited the Wellington shop three times now and every time the service has been exceptional. Technique is first class and the welcome is world class." Shop line "Yonge and Wellington, chair of Hamo." Rowan — "Amazing experience, truly the best in the city. Super nice interior, drinks offered, friendly staff. Could not recommend enough." Shop line "Queen St, chair of Stas." Andres — "Hands down the best barbershop I have been to. Cut was amazing, experience was amazing. Would recommend anytime, twenty out of ten." Shop line "King St and Bathurst, chair of Cesar." Paul — "A great spot, good atmosphere and skilled barbers. My barber has taken care of me for a few years. Always good laughs and a perfect skin fade every time." Shop line "Mutual St, chair of Jay." Kris — "Thrilled with my experience at the newest location of this established barbershop. A solid five-star experience." Shop line "Mutual St, chair of Endis." Edson — "My barber is the man. The best, very professional, pays attention to detail and efficient. I will definitely keep coming back." Shop line "Scarborough Lane, chair of Issa." All names are fictional first names; captions read "Placeholder: client portrait, not a real person" with the slide number.

## §6 App band and Paper journal

- App band: pale sage field #c7d9a7 at 35 percent over white, or solid #c7d9a7 with ink text for contrast, 96px vertical padding, two columns desktop. Left: H2 serif "Our app lets you:" and three numbered benefits, each with a 40px serif numeral, H3 20px sans semibold, and one sentence. Benefit one: "Reschedule or cancel without picking up the phone." Benefit two: "Save time and leave the stress to someone else. With the Taperline app, setting up your next haircut appointment is free and easy." Benefit three: "Receive reminders. You will never forget or miss out on another appointment." Right: a phone-shaped placeholder panel, 320px wide, radius 36px, caption "Placeholder: Taperline app booking screen", H2 serif "Download now" beneath it, and two store buttons drawn as ink pills labelled "Download on the App Store" and "Get it on Google Play" as text only, opening labelled panels. No real store badges or logos.
- Paper journal: heading row with H2 serif "Paper", a "View all" text link, and a right-aligned line "Notes on grooming, style, and keeping a cut sharp." Article slider: auto-width slides, free mode with momentum, mousewheel forced to the horizontal axis, 24px gaps. These are JS-measured settings, section 8A row 12. Six article cards, width 380px desktop and 300px mobile: 4 by 3 placeholder panel with caption, category label 12px typewriter uppercase, date 13px typewriter muted, H3 24px serif, two-line summary 15px sans, and a circular arrow button. Fictional articles: Grooming, December 6, 2026, "Neckline Shapes: Tapered, Blocked, or Rounded?" summary "Which neckline suits you? Our barbers compare tapered, blocked, and rounded necklines, how each grows out, and how to ask for the right one." Style, December 6, 2026, "Sideburns: How to Choose the Right Length and Shape", summary "Not sure how long sideburns should be? Our barbers explain sideburn styles and how to match them to your face." Grooming, December 2, 2026, "New Year's Eve Grooming: How to Look Sharp at Midnight", summary "Timing, finish, and the small details that carry a cut through a long night." Style, November 28, 2026, "Men's Haircut Trends for 2027: What Our Barbers Are Seeing", summary "Shorter sides, softer tops, and the shapes clients keep asking for by name." Grooming, November 21, 2026, "Holiday Party Haircut Timing: When to Book Before Your December Events", summary "Book too early and the fade grows out; book too late and the chair is gone. Here is the window." Style, November 14, 2026, "Curly Hair Barber: What to Look For and What It Costs", summary "Dry cutting, honest consultation, and pricing in words: cuts from forty-five dollars."

## §7 FAQ, closing band, and footer

- FAQ: H2 serif "Faq" with the supporting line "Everything else, answered plainly." Four columns desktop, two tablet, one mobile, each column headed by an H3 20px sans semibold and containing dropdown rows with chevron icons rotating over 200ms ease. Columns: "General Information and Contacts" with rows "Where are your shops?", "How do I contact a shop?", "Do you take walk-ins?"; "Additional Information and Support" with rows "What products do you use?", "Can I buy gift cards?", "Is parking available?"; "Services and Conditions" with rows "What does a classic cut include?", "How long does a skin fade take?", "What is your late policy?"; "Booking and Cancellation" with rows "How far ahead can I book?", "How do I reschedule?", "What if I need to cancel on the day?". Each answer is two fictional sentences maximum, written plainly, with prices in words only. Only one dropdown per column stays open; panels expand with a 300ms height and opacity transition, labelled as interpretation where the capture measured only the chevron.
- Closing band: ink field #000000, white text, centred, 96px vertical padding. H2 serif 56px "Book now", supporting line "or via app" in 17px sans, primary white pill button "Book now" opening the booking panel, and a secondary outline pill "Download app" scrolling to the app band.
- Footer: white field, 1px top rule, four columns: wordmark and one-line summary; shop list with the five fictional shops; company links "About us", "Join the team", "Services and Prices", "Reviews", "FAQ", "Paper"; contact column with hello@taperline.example written mid-sentence and the Queen Street fictional phone number. Bottom row: "© 2026 Taperline Barbers. All rights reserved." in 13px muted sans, social icon buttons with aria labels for three networks, and text links "Privacy" and "Terms" pointing to taperline.example paths written mid-sentence in their aria descriptions. Footer links transition colour over 400ms with cubic-bezier(0.165, 0.84, 0.44, 1), section 8A CSS rows.

## §8A Motion Table

Capture summary, stated honestly: rendered-motion capture was attempted four times. A load-wait attempt failed when the mobile pass closed early and saved nothing; a domcontentloaded attempt recorded 21 genuine events; a commit attempt recorded 19; an interact attempt with a hover sweep recorded 34 genuine events and is the primary source below. No consent, loader, spinner, player, skeleton, or challenge events are counted in the 34; the two 0ms transform events in the interact run are included in the total and noted in row 3. Trust order for every row: CDP rendered first, then CSS measured, then JS literal, each labelled.

| # | Element / trigger | From → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Dropdown chevron icons, locations and FAQ, on open and close | transform rotate 0deg → 180deg and reverse | 200ms, delay 0ms, 15 icons | ease | CDP rendered, interact, 15 events |
| 2 | Rounded pill buttons on hover | transform shift of the pill and its label span | 200ms, delay 0ms | ease | CDP rendered, interact, 7 events across button and span |
| 3 | Rounded pill button instant state resets | transform snap | 0ms, delay 0ms, 2 events | ease | CDP rendered, interact, noted honestly |
| 4 | Clients slider arrows, disabled state and focus | opacity 1 → 0.4 disabled; outline-width change; transform nudge | 200ms, delay 0ms | ease | CDP rendered, interact, 10 events |
| 5 | General hover transitions | all properties | 200ms most common, six declarations; 300ms once | default ease as declared | CSS measured, 19 transition declarations |
| 6 | Link and label colour transitions | colour and background-color | colour 400ms; background-color 200ms; colour 200ms; background-color 100ms with colour 100ms | cubic-bezier(0.165, 0.84, 0.44, 1) on the 400ms row | CSS measured |
| 7 | Menu and panel slide | transform with top, left, or right offsets | 200ms per property | default ease as declared | CSS measured |
| 8 | Image and card reveal | opacity 0 → 1; transform slide | opacity 800ms once, 200ms once; transform 525ms | cubic-bezier(0.165, 0.84, 0.44, 1) on the 525ms row | CSS measured |
| 9 | Slider preloader spin, excluded from genuine count | rotate | 1000ms, infinite | linear | CSS measured, excluded |
| 10 | Clients slider movement | slide translate with parallax on media | speed 800ms, space between slides 62px, slides per view auto desktop, 1 at 320px with auto height | slider default | JS literal, inline script |
| 11 | Clients slider navigation | previous and next arrow buttons | wired to the two circular arrows | n/a | JS literal, inline script |
| 12 | Paper slider movement | free-mode momentum scroll, mousewheel forced to axis | slides per view auto, free mode on | momentum decay as library default | JS literal, inline script |
| 13 | Smooth scrolling | eased page glide, vertical, touch multiplier 2, smooth touch on | duration 1200ms | exponential ease-out, min(1, 1.001 − 2 to the power of −10t) | JS literal, inline script |
| 14 | Smooth-scroll and menu coupling | menu open stops glide; menu close or link tap restarts glide; scroll events update scroll triggers | immediate | n/a | JS literal, inline script |
| 15 | Floating book-now pill removal | opacity and visibility out, then node removed | 150ms after booking readiness | default | JS literal, inline script |
| 16 | Booking warm-up triggers | first scroll, touch, pointer move, key press, wheel, or 4000ms after load | once | n/a | JS literal, inline script, behaviour only, no third-party widget in replica |
| 17 | Section-in-view check | sections marked visible as scroll position passes section top | on scroll and ready | n/a | JS literal, inline script |
| 18 | Script duration literals in bundles | 500 most frequent, then 800, 400, 200, 600 | milliseconds as listed | ease names expo and power4 present in bundles | JS literal grep |
| 19 | Reduced motion, added requirement | smooth glide off, sliders jump without parallax, chevrons and pills change instantly, block reveals off | 0ms | none | Added accessibility requirement, no measured block |

Scroll behaviour: smooth glide at 1200ms with the exponential ease-out in row 13 drives the whole page and pauses while the mobile menu is open. The locations row and Paper slider scroll horizontally inside the page without trapping vertical scroll; mousewheel over the Paper slider is forced to its axis. Reveals trigger once per section and do not reverse.

Library guidance: implement rows 10 to 14 with a slider library plus a smooth-scroll library and a scroll-trigger helper, matching the literal settings above. Free alternatives: native scroll-snap with scripted 800ms arrow movement for the clients slider, overflow-x auto with momentum for Paper, and CSS scroll-behavior smooth as a reduced substitute for the 1200ms glide, noting the easing difference in a comment. Chevron, pill, and arrow transitions are plain CSS.

## Responsive

- Breakpoints measured in the stylesheet: 1440px, 991px, 767px, and 479px max-width queries, with a 768px min-width query for slider settings. Use exactly these.
- At 1440px and below, side padding steps from 64px to 48px and the hero h1 from 96px to 88px. Above 1440px the 1400px container centres.
- At 991px, navigation collapses to the menu button, locations cards narrow to 360px, clients slider keeps auto-width slides, FAQ goes two columns, app band stacks copy above the phone panel.
- At 767px, header height 64px, hero h1 56px, section padding 64px vertical, locations stack vertically full width, clients slider one slide per view with auto height, Paper cards 300px wide, FAQ one column, footer columns stack two by two.
- At 479px, side padding 20px, hero h1 51px as rendered in capture at a 390px-class viewport, buttons full width stacked with 12px gap, proof row wraps, floating pill spans the width with 20px side margins.
- Mobile capture check: at a 390px-class viewport the rendered h1 measured 51.2699px with no horizontal overflow; the replica should show no horizontal scrollbar at 390px and keep the h1 near 51px.
- Touch targets: arrows 56px, pills at least 52px tall, dropdown rows at least 48px tall, with 8px clear space between neighbouring targets.

## What does not exist

- No working booking engine, payment, account, loyalty points, or barber calendar. Book-now controls open the labelled replica panel only, and no third-party booking widget is loaded.
- No real film files, no third-party video player, no hotlinked photography, and no photographs of people; every visual is a captioned placeholder panel.
- No consent banner, chat widget, newsletter pop-up, discount badge, countdown, or exit-intent overlay. The floating pill is a booking shortcut, not an advertisement.
- No price table with currency symbols, no product shop, no gift-card checkout, and no live queue or wait-time indicator.
- No blog index beyond the six Paper cards, no individual article pages, no shop detail pages, and no careers application form on this page; links point to labelled panels or taperline.example paths written mid-sentence.
- No parallax background layers, cursor follower, preloader, or page-transition wipe. Motion is the measured set in section 8A and nothing else.

## Build

- Single static page: semantic HTML, one stylesheet with custom properties for the palette and type trio in section 1, and one script for the menu and smooth-scroll coupling, dropdowns, both sliders, the floating pill, and the booking panel.
- Keep every placeholder caption visible in the layout, not as alt text only, and give the film placeholder a real play button that opens its labelled panel.
- Fonts: system serif, typewriter, and sans stacks only; do not fetch font files. Icons: inline SVG strokes in ink, 1.5px stroke width, round caps; chevrons are 16px.
- Slider implementation must expose previous and next buttons with aria labels, a polite live region announcing the current review name, and keyboard arrow support when the slider is focused.
- Accessibility: one h1, heading order without skips, visible focus outline 2px ink with 2px offset, dropdown buttons with aria-expanded, booking panel focus management as specified, and the reduced-motion behaviour of row 19.

## Verify

- Open the page at 1440px, 991px, 767px, and 390px widths. Confirm the section order: header, hero, manifesto, locations, clients, app band, Paper, FAQ, closing band, footer, with no horizontal scrollbar at any width and the h1 near 88px, 72px, 56px, and 51px respectively.
- Open and close every location and FAQ dropdown and confirm chevrons rotate over 200ms ease and only one row per group stays open.
- Hover every pill button and slider arrow: transforms and outline-width settle over 200ms ease, the disabled previous arrow sits at 40 percent opacity, and no element moves layout.
- Advance the clients slider and confirm an 800ms slide movement with 62px gaps and media parallax; drag the Paper slider and confirm free-mode momentum; scroll the page and confirm the 1200ms exponential glide, paused while the mobile menu is open.
- Scroll past 400px and confirm the floating book-now pill appears; click it and confirm the booking panel opens, traps focus, and closes with the replica message.
- Enable reduced motion and confirm the glide, parallax, and transitions are off and all content is present immediately.
- Search the built files for any real brand or shop name, any currency symbol or code, and any sentence ending in the example domain; all three searches must return nothing. Confirm every placeholder caption is visible and every control is reachable and operable by keyboard alone.
