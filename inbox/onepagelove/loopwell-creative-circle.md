---
title: Loopwell Creative Circle
sourceUrl: https://www.isomeet.com/
siteType: SaaS & Tools
author: tole
tags: waitlist, creative talent, hiring, marketplace, landing page
---

# Loopwell Creative Circle

## Role

You are a senior front-end builder recreating a polished pre-launch landing page for a fictional creative-talent platform. Build a single self-contained page that a visitor can open, scroll, and interact with immediately: a sticky pill navigation, a split hero with an auto-advancing portrait carousel, a waitlist form, a pastel feature-card section, a two-direction image marquee of creative disciplines, a hirer-versus-talent tabbed walkthrough, a paid username-reservation form with an accordion of questions, a closing call to action, and a quiet footer. Every brand, person, number, price, and sentence on the page is invented for this build. Media are labelled placeholder boxes with soft pastel fills and small captions describing what would sit there, never external image files.

## Goal

The page should feel like a friendly, trustworthy clubhouse for people who make things for a living. A visitor should understand within one screen that this is one place to meet verified creative collaborators, book them fairly, and manage the work without scattered chats. The primary conversion is joining a waitlist with an email address. The secondary conversion is reserving a unique username in advance for a small fictional fee. The design must stay light, airy, and rounded, with black text on white, pastel gradient cards, pill buttons, and occasional italic serif letters inside otherwise clean sans-serif headlines. Motion is gentle and purposeful: a slow marquee, a synced hero carousel, soft hover fades, and smooth scrolling. Nothing should feel like a dashboard, a pricing table, or a social feed.

## Rules

- Fictionalise everything: the brand is Loopwell, the studio credit is North Pier Studio, the contact address is hello@loopwell.example, and every link points to a fragment on this page or to a loopwell.example address. Never use a real company, product, place, person, or payment provider name.
- Use only the seven measured colours listed in section 1. Describe any other tint in words rather than adding new colour values.
- Set type by character, not by named proprietary families: a clean humanist sans for almost everything, and an elegant italic serif reserved for single accent letters inside headlines and for a few short emphasised words.
- Media are labelled placeholder boxes: rounded rectangles with a pastel or light-grey fill, a centred caption such as Portrait placeholder, and a consistent aspect ratio. Do not hotlink photographs, logos, avatars, or icons from elsewhere.
- Forms are front-end only. Validate required fields in the browser, show the success and error states described below, and never send data anywhere. The checkout step is a placeholder panel, not a real payment flow.
- Do not add a cookie banner, consent bar, chat widget, pop-up, countdown timer, pricing tiers, testimonial carousel, blog grid, or app-store badges. None of those belong on this page.
- Keep the page to one scrolling document with in-page anchor navigation. No routing, no separate pages, no login screen.
- Respect reduced-motion preferences: pause the marquee and carousel autoplay, and disable smooth scrolling, when the visitor asks for reduced motion.
- Keep all interactive elements keyboard reachable with a visible focus outline, and give the tab switch and accordion proper button semantics and expanded states.

# Replica Specification

## §1 Palette and type

The palette is deliberately small and mostly monochrome, warmed by four pastel card gradients.

- Ink black `#000` for headlines, body text, the primary button fill, and the active pagination dot.
- Paper white `#fff` for the page background, card surfaces that sit on pastel, and text on black buttons.
- Mist grey `#f2f2f2` for quiet panels, input wells, and placeholder fills.
- Lilac `#e5d7ff` as the deep end of the violet feature-card gradient, fading up into a near-white lavender described in words only.
- Mint `#b3e2cf` as the deep end of the green feature-card gradient, fading up into a pale seafoam.
- Rose `#fecdf4` as the deep end of the pink feature-card gradient, fading up into a blush white.
- Sky `#c0defe` as the deep end of the blue feature-card gradient, fading up into a powder blue-white.

Muted text is black at reduced opacity rather than a separate grey, roughly forty percent for secondary copy and eighty percent for pressed button states. Hairlines and outlines are black at about ten percent opacity. The username hint turns a clear warning red in words only when the character limit is reached; do not introduce an eighth colour value for it, use a named red keyword or an opacity treatment instead. Shadows are soft and low: a one-pixel contact shadow under the active tab pill and a broad, faint lift under floating cards.

Type is a clean humanist sans throughout, regular weight for body copy and medium weight for labels, buttons, and card titles. Headlines are large, tight, and sentence-case with slightly negative letter spacing: the hero headline sits near three and three-quarter rem on desktop with a line height around one point one, section headlines near three rem, and card titles near one and three-quarter rem. Body copy is one rem with a one point five line height. Supporting subheads are a touch larger than body, muted, and tight. Small print, form hints, and footer links drop to roughly nine-tenths of a rem and below. The signature typographic gesture is the italic serif accent letter: inside a sans headline, one or two letters, often a vowel or the first letter of a word, are set in an elegant italic serif at the same size, creating a gentle editorial wobble. Use it in the hero headline, the manifesto line, the for-everyone headline, the reserve headline, and the closing headline, and nowhere in body copy or buttons.

Corners are generously rounded everywhere. Buttons and navigation pills are fully rounded. Cards use roughly one to one-and-a-half rem radii, large panels up to two or three rem, and inputs a soft three-quarter rem. Spacing is roomy: sections breathe with large vertical padding, content sits in a centred column with comfortable side gutters, and grids use gaps around one rem.

## §2 Sticky pill navigation

A slim navigation bar sticks to the top of the viewport on a white background. On the left sits a simple wordmark placeholder: a small rounded square with the letter L, a thin vertical divider, and the word Loopwell in medium sans. In the centre or right, four quiet text links read Why Loopwell, Who it is for, Features, and Reserve a username, each scrolling to its section. The links are muted black at rest with a transparent bottom border; on hover the text darkens to full black and the border fades in. On the far right, a pill outline button reads Reserve my spot and scrolls to the waitlist form. The button has a hairline outline, medium weight text, and generous horizontal padding; hover fills it with a five-percent black wash and active deepens the wash. On narrow screens the links collapse behind a hamburger button at the top right; tapping it opens a full-width white menu panel under the bar with the same links stacked, and tapping a link closes the panel again. The bar itself never changes colour on scroll and carries no shadow heavier than a hairline.

## §3 Hero with synced carousel

The hero opens with a small pill badge reading Public launch on phones soon, set in small medium text with a hairline outline. Below it, the headline reads Meet. Make. Book. Finally, one place for all of it, broken across two or three lines, with italic serif accent letters sprinkled through the words. A muted subhead follows: Connect instantly with verified creative talent, plan the shoot, and keep every conversation in one calm space. Under that sits the waitlist form: a rounded email input with the placeholder Enter your email and a black pill button labelled Join the waitlist, side by side on desktop and stacked on mobile. Submitting a valid address swaps the form for a success panel with a party-popper emoji, the line You are on the list, and a short note that a message will arrive when Loopwell opens. An invalid submission shows a soft error line asking the visitor to check the address. Beneath the form, a small social-proof row shows a cluster of overlapping circular avatar placeholders and the text 4,200+ creatives already signed up for the beta.

The right half of the hero, or the block below the copy on mobile, is a tall rounded carousel card showing one portrait placeholder at a time. Five slides cycle automatically. Each slide is a pastel or mist-grey placeholder box with a caption naming a discipline, for example Portrait placeholder, photographer at work, and a small floating chip with a fictional first name and role, such as Maya, portrait photographer. Beside or below the main card, a narrower vertical stack shows the matching detail card for the active slide: a name, a discipline, a star rating written as text, and two small tags. The main carousel and the detail stack are locked together, so advancing one advances the other, and dragging or swiping either moves both. Pagination dots sit under the main card; the active dot is slightly larger and darker than the rest, and the dots are clickable. Slides loop endlessly, the visitor can grab and drag them, and keyboard arrows move between slides when the carousel has focus. The hero background stays plain white; all colour comes from the placeholder fills and chips.

## §4 Manifesto and why-choose cards

The next section, anchored as Why Loopwell, opens with a large centred manifesto line: Because creative work should not feel this complicated, again with italic serif accent letters. A muted paragraph underneath explains that the team has lived the creative chaos itself and built a simpler way to connect and collaborate. Below, three feature cards sit in a row on desktop and stack on mobile. Each card has a pastel gradient background, a rounded corner, a small placeholder illustration box at the top, a medium-weight title, and two lines of muted copy.

The first card, on the violet gradient, is titled One place for everything and explains that chats, plans, and project files live in one clean space instead of scattered messages. The second card, on the green gradient, is titled Fair, friction-free booking and promises clear pricing and instant rebooking so getting paid is never a guessing game. The third card, on the pink gradient, is titled A community you can trust and notes that every member is verified, so attention stays on the work. A fourth blue-gradient card may appear in the wider feature row lower on the page, but this trio is the core. Cards do not tilt, flip, or lift dramatically on hover; at most their outline darkens slightly. The section keeps generous white space above and below so the pastel row feels like a held breath between the hero and the marquee.

## §5 For everyone who creates, with marquee

Anchored as Who it is for, this section opens with the headline For everyone who creates, accent letters included, and a muted line inviting every discipline to find its people. The centrepiece is a two-row image marquee. Each row is a track of rounded placeholder tiles, each tile labelled with a discipline: photographers, models, videographers, hair stylists, content creators, marketers, makeup artists, musicians, influencers, actors, photo editors, brand specialists, drone operators, food stylists, florists, video editors, stylists, dancers, directors, and producers. That is twenty disciplines in total, split across the two rows. The top row drifts steadily in one direction and the bottom row drifts in the opposite direction, both looping seamlessly with duplicated tiles so there is never a visible seam or gap. Tiles are uniform in height, softly rounded, and filled with alternating pastel and mist-grey placeholders with the discipline name as a caption. The marquee pauses when the visitor prefers reduced motion, and it never blocks scrolling or captures the pointer. Under the marquee, a single quiet line or small pill button invites anyone whose craft is missing to join the waitlist anyway.

## §6 Features with hirer and talent tabs

Anchored as Features, this section opens with the headline We have done the hard part, now it is your turn to create, followed by a muted sentence promising that whether a visitor is looking for work or finding talent, everything flows. Below sits a pill tab switch with two options, Hirer and Talent, inside a mist-grey rounded track. The active tab is a white pill with black text and a faint contact shadow; the inactive tab is transparent with muted text. Switching tabs swaps the panel below without a page reload.

Each panel is a grid of four feature blocks. Every block has a small placeholder visual, a medium title, and one line of muted copy. The Hirer panel offers: Create a project, with requirements and reference uploads; Hire talent, choosing from verified profiles and starting the collaboration; Communication, with every direct message finally in one app; and Trust freely, choosing by rating and reviews. The Talent panel offers: Become a talent, turning followers into bookings; Find work, applying to projects and collaborating; Collaborate with peers, creating personal projects and finding partners; and Monetise your skills, turning a passion into income. The two panels share the same layout so switching feels like flipping a card rather than loading a new section. On mobile the grid collapses to a single column and the tab switch stretches full width.

## §7 Reserve a username, with questions

Anchored as Reserve a username, this section opens with the headline Reserve your username before someone else does, accent letters included, and a clear price line: a fictional twelve-dollar VIP access fee to reserve a username in advance. The form sits in a white or mist-grey rounded panel and asks for first name, last name, and email, with a hint that the email becomes the future sign-in address and cannot be changed later. A username field follows with the placeholder Enter username and a hint reading Maximum sixteen characters. Typing beyond sixteen characters is prevented, excess pasted text is trimmed, and the hint turns warning red when the limit is reached. Two radio options ask how the visitor plans to use Loopwell: Offer my services and get hired, or Find talent and hire for projects. The radios are custom circles that fill with a thick black border when chosen. A full-width black pill button reads Continue to checkout. Submitting shows a placeholder confirmation panel explaining that this is where checkout would open, and that a confirmation email would follow manual verification. Nothing is charged and no data leaves the page.

Beside or below the form, an accordion answers six questions, each row a button with the question in medium text and a plus icon made of two thin lines that rotates or collapses into a minus when open. Only one answer needs to be open at a time. The questions cover: reserving a trademarked or brand name, with extra verification and a refund if ownership cannot be shown; reserving multiple usernames, each tied to a different email; what happens if a chosen name is already taken, with a notification and full refund; whether the payment is refundable, yes, any time before launch; what happens after reserving, manual verification followed by a confirmation email; and when the username becomes usable, at public launch, signing in with the reservation email. Answers are short, calm, and written in the same friendly voice, with all brand references kept fictional.

## §8 Closing call to action and footer

The closing section centres a large headline, Ready to join the next era of creative collaboration, with italic serif accent letters, above a muted line inviting the visitor to join the early waitlist and be notified the moment Loopwell goes live. The waitlist form repeats here: email input plus black pill button, with the same success and error states as the hero form. Behind or around the copy, a loose collage of small rounded placeholder tiles in the pastel palette drifts at the edges, purely decorative and never overlapping the form. A soft radial glow, white at the centre fading to light grey, may sit behind a centred logo placeholder above the headline.

The footer is quiet and white with a hairline top border. It credits the team behind North Pier Studio, built by people who have lived it, with the studio name as a link to a northpier.example address. Link columns repeat the section anchors under a Sitemap heading and list the contact email hello@loopwell.example under an Email heading. A bottom row carries a fictional copyright line for Loopwell, a short made-with-care note naming an invented town, and a Follow us label beside a single circular social placeholder button. Footer links are muted and darken on hover with the same underline fade as the navigation.

## §8A Motion Table

Motion was reconciled from rendered behaviour first, then measured styles, then script values. Anything not observed is marked not recorded rather than invented.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load and loop | Marquee tracks, both rows | Steady horizontal drift, top row one way and bottom row reversed, translating a full track width plus the gap before looping | 30000 ms per loop, infinite | linear |
| Autoplay timer | Hero main carousel | Advances to the next portrait slide, looping, pausing for no interaction setting so it resumes after drags | 2500 ms between advances, 600 ms slide travel | ease |
| Synced with main carousel | Hero detail stack | Vertical creative transition: outgoing card fades to transparent and recedes, incoming card starts mostly transparent, offset below, and receded, then settles | 500 ms script value, rendered transitions observed at 600 ms | ease |
| Drag, swipe, dot click, arrow keys | Hero carousel and detail stack | Both move together to the chosen slide; grab cursor while dragging | 600 ms | ease |
| Hover | Navigation and footer links | Text darkens from muted to black and the bottom border fades in | 150 ms | ease |
| Hover and press | Pill buttons, outline buttons, social circle | Background wash deepens from transparent to a faint black tint, then a stronger tint while pressed | 150 ms | ease |
| Tab switch | Hirer and Talent pills | Active white pill, text colour, and contact shadow cross-fade between options | 150 ms | ease |
| Radio selection | Username form radios | Circle border thickens to a filled ring | 150 ms | ease |
| Slide change | Hero detail slides | Height, transform, and opacity settle as the stack reflows | 100 ms | ease |
| Scroll | Whole page | Smooth eased scrolling with a gentle wheel multiplier, disabled for touch and reduced motion | not recorded | not recorded |
| Scroll into view | Section headlines and cards | Gentle rise-and-fade reveals were present as initial offset states in markup, but a distinct rendered duration was not isolated, so the timing is not recorded | not recorded | not recorded |
| Accordion toggle | Question rows | Answer panel expands and the plus icon changes state; exact timing not recorded | not recorded | not recorded |
| Form submit | Waitlist and reservation forms | Success or error panel replaces the form; checkout placeholder appears after a short delay in the original flow, exact delay not recorded here | not recorded | not recorded |

No spinner, skeleton screen, or loading overlay is part of the design. If a build needs a busy state on a submit button, use a simple text change such as Please wait and keep it brief.

## Responsive

The layout is fluid with a root font size that scales down in steps as the viewport narrows, so rem-based type and spacing shrink gracefully instead of jumping. Breakpoints were measured at 1440, 991, 767, 479, and 375 pixels for the root scaling, with layout changes concentrated at the tablet and phone widths. The hero headline steps down from about three and three-quarter rem on desktop to roughly three point two, then two point eight rem on small screens; section headlines step from three rem to about two point six and then two point two five rem. Above the tablet breakpoint, the hero is two columns, feature cards sit three across, the tab panels are multi-column grids, and the reservation form and questions can sit side by side. At and below the tablet width, columns stack, the navigation collapses to the hamburger menu at phone width, the waitlist form stacks its input above its button, and the marquee tiles shrink while keeping both rows moving. The page was rendered and measured at a desktop viewport and at a phone viewport; the tablet range is breakpoint-inferred from the measured styles rather than separately rendered, so treat exact tablet column counts as inferred and verify them visually during the build. Nothing should cause horizontal scrolling at any width, and tap targets stay at least roughly forty-four pixels tall.

## What does not exist

There is no pricing table beyond the single username-reservation fee, no free-versus-paid plan comparison, and no checkout page. There is no login, dashboard, profile page, search, filtering, messaging interface, or project workspace; those are promised by the copy but never shown. There are no testimonials, press logos, statistics band, blog, help centre, or careers section. There is no video, no audio, no map, and no embedded social feed. There is no cookie or consent banner and none should be added. There are no app-store badges, QR codes, or download buttons; the launch is described as coming soon to phones without naming a store. There is no dark mode. The only forms are the two waitlist email forms and the username-reservation form, and the only accordion is the six-question list in the reservation section.

## Build

Build one self-contained page with semantic landmarks: header navigation, main sections in the order described, and a footer. Use the seven measured colours as the entire palette, black-at-opacity for muted text and hairlines, and the four pastel gradients for cards and placeholder fills. Set the sans and italic serif accent treatment by character using widely available system or open font stacks, keeping accent letters to headlines only. Implement the hero as two synchronised carousels, a horizontal portrait track and a vertical detail stack, with autoplay, looping, drag and swipe, clickable dots, and keyboard support. Implement the marquee as two duplicated tracks translating in opposite directions on a thirty-second linear loop. Implement the tab switch and accordion as buttons with correct expanded and selected states. Implement smooth scrolling with a light touch that respects reduced motion and never hijacks touch scrolling. Wire the three forms with client-side validation, the sixteen-character username cap with its warning hint, and the success, error, and checkout-placeholder states. Label every media placeholder with its caption and keep aspect ratios stable so nothing shifts while scrolling. Keep the code tidy and commented by section so a reviewer can map each block back to this specification.

## Verify

Open the page at a wide desktop width and confirm the sticky pill navigation, split hero, auto-advancing synced carousel, pastel trio, two-direction marquee, tab switch, reservation form with six questions, closing form, and footer all appear in order. Wait through at least two carousel advances and confirm the detail stack changes in lockstep and the dots update. Drag the carousel, click a dot, and use arrow keys to confirm manual control. Switch between Hirer and Talent and confirm both four-block panels render. Type seventeen characters into the username field and confirm the value stops at sixteen and the hint turns red. Submit each form empty, with an invalid email, and with valid details, confirming error and success states. Open and close every accordion row. Resize to a phone width and confirm the hamburger menu opens, links close it, forms stack, and nothing scrolls sideways. Check a tablet width visually since that range was breakpoint-inferred. Enable reduced motion and confirm the marquee and autoplay pause. Finally, search the finished page for any real brand, place, person, payment, or store name and for any colour value outside the seven measured ones; both searches must come back clean.
