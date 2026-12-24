---
title: Penpost Bureau
sourceUrl: https://www.handwrytten.com/
siteType: Business & Services
author: agot
tags: handwritten-notes, robot-illustration, ambient-animation, saas-marketing, card-service
---

# Penpost Bureau

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing homepage for a fictional robotic handwriting service. Every brand, person, company, city, address, and sentence in this specification is fictional and must be used exactly as written. Do not substitute real service names, real integration partners, or real places anywhere in the build.

## Goal

Build one long, playful, illustration-led homepage for Penpost Bureau, a fictional service whose pen-holding robots write real handwritten notes at scale: the visitor types a message, the robots write it in pen ink on a chosen card, and the card is stamped and posted. The page reads top to bottom as: header with mega-menu navigation, a hero with a giant headline and an animated robot-hand illustration, a three-step how-it-works section, a card-gallery section, a resources section with four article cards, a testimonial wall, a closing call-to-action band, and a footer with a newsletter field. The visual character is warm paper ground, near-black ink, one hot coral for calls to action, one magenta-pink for accents, handwriting-style display accents, and constantly drifting illustrated elements: floating cards, waving robot arms, twirling pencils, and slow confetti. Motion is ambient and looping rather than scroll-choreographed, with a typewriter effect in the hero form mock. Every loop must stop cleanly under prefers-reduced-motion.

## Rules

- Single page, semantic HTML, one stylesheet, one script. A component framework is acceptable if the rendered output matches this specification.
- All imagery is labelled placeholder boxes or simple inline SVG shapes you draw yourself: a neutral rectangle with a centered mono caption, for example [ILLUSTRATION PLACEHOLDER: robot hand holding a pen]. Never hotlink stock photography, real card designs, or real logos.
- No currency symbols or currency codes anywhere. Any price-like figure is written in words, for example "from three credits per card".
- Every email address and outbound link uses the reserved example domain, for example hello@penpost.example, and is never placed at the very end of a sentence followed by a full stop.
- No telephone numbers. No real brand names, no real integration partner names, no real city names from any reference site.
- Durations and easings in section 8A are measured values. Implement them as written, including the long ambient loops of four, six, eight, twenty, and thirty seconds.
- Ambient loops pause when their section is off-screen and stop entirely under prefers-reduced-motion: reduce.
- Keyboard focus must be visible, menus must work without a pointer, and the testimonial wall must be readable with animation disabled.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet, with roles assigned for the replica:

- Ink, near-black blue-green, primary text and dark bands: #020f14 (the dominant color, 52 declarations)
- Coral, primary call-to-action and link hover: #ff5037 (34 declarations), with #e73f2f as its pressed state
- Paper ground, warm off-white: #f5f6f0, with #fafaf7 for raised cards
- Magenta-pink accent for highlights, badges, and illustration details: #ff0062
- Cream for soft section bands and card faces: #ffebcc
- Sky blue for secondary illustration details: #5897fb, with #0757fe and #0a7aff for rare link states
- Muted plum-grey for secondary text on paper: #433a44
- Mid grey for captions and borders: #949494, with #bfbdc0 and #d4cfd3 for hairlines
- Error red for form validation only: #dc3232

Type system, three voices:

- Primary grotesque for headlines and body: a clean grotesque in the Swiss tradition. Use a licensed grotesque if available, otherwise Helvetica, Arial, sans-serif. Headlines are tight, heavy, and often stacked one or two words per line.
- Serif accent for editorial moments: a transitional serif with old-style figures, used for the resources heading and pull quotes.
- Handwriting faces for the product itself: three fictional script faces named Penpost Ryan, Penpost Jeff, and Penpost Mason in the style picker mock, plus a fourth, Penpost Michael, in the footer. If script fonts are unavailable, use a cursive fallback stack and keep the labels; the point is that each style name renders in a visibly different hand.

Scale: hero headline clamps from about 45px on a 390px-wide phone (measured in the mobile capture pass) to roughly 96px on desktop, line-height 1.0. Section headlines sit near 48px to 64px, often broken into short stacked lines with one word in coral or in a handwriting face. Body copy is 17px to 19px with line-height 1.55. Buttons are pill-shaped, coral fill, white text, 16px medium. The grid is twelve columns, page padding 24px on mobile and 64px on desktop, content max-width about 1280px.

## §2 Header and navigation

A sticky header on paper ground #f5f6f0 with a hairline bottom rule. Left: the wordmark "Penpost Bureau" with a small pen-nib glyph. Center: five items, Business, Features, Integrations, Pricing, Resources, plus About. Right: Sign In as a text link and Sign Up as a coral pill button. Business, Integrations, Resources, and About open dropdown panels; Features and Pricing are plain links.

Dropdown contents, fictional and fixed. Business lists: Business Overview, then a Market Solutions group with Automotive Dealerships, Insurance Agents, Nonprofit Organizations, Political Campaigns, Real Estate and Mortgage, Retail and eCommerce, Solar Panel Installers, and a Book a Demo button. Integrations lists: Integrate and Automate, then fictional partner names Crmly, Flowbridge, Shopfront, Zapline, Relaykit, Syncport, Dealership Cloud, and Raisers Ledger, plus API Documentation. Resources lists: Tutorials, the 2026 Consumer Outreach Report, and Webinars. About lists: The Company, The Robots, Testimonials, FAQ, and Gift Cards. Panels open on hover for pointer users and on click or Enter for keyboard users, one at a time, Escape closes and returns focus. Under 900px the header collapses to wordmark, Sign Up, and a menu button opening a full-height panel with the same items as accordions and a contact block at the bottom.

## §3 Hero

Two-column hero on paper ground. Left column: eyebrow in handwriting face reading "Handwritten. AI-powered.", then the stacked headline "Your words. In pen ink." with "pen ink" in coral, then the subline "Connections at scale" and one paragraph: "Our handwritten note service allows you to scale your handwritten outreach, creating positive impressions and long lasting bonds." Below, a coral pill button "Start Writing" and a secondary text link "Book a Demo". Under the buttons, a small form mock labelled "You Type" with a typed-message field where a typewriter effect writes and rewrites a sample note.

Right column: a large illustration placeholder, [ILLUSTRATION PLACEHOLDER: robot hand holding a fountain pen over an open card], inside a wrapper that floats gently up and down on a three-second loop. Around it, small floating card placeholders and a twirling pencil placeholder drift on their own loops. A sample finished note card overlaps the illustration bottom-left, showing handwriting-face text: "Thank you so much for your generous gift! Many thanks again, Maren" — the name Maren is fictional and fixed. A logo scroller strip runs under the hero: a row of fictional company wordmarks in muted grey, duplicated once for a seamless thirty-second linear marquee, labelled [LOGO PLACEHOLDER] boxes with invented names such as Northwind Traders, Kite and Co, and Harbor Legal.

## §4 How it works

Section heading stacked: "You Type" then "We Write", with the second line in coral. Three steps in a row on desktop, stacked on mobile, each with an animated illustration placeholder, a step title, and a paragraph:

1. You Type — Simply type your note, or use our AI to perfect your message. Then choose from our beautiful selection of cards. You can even design your own stationery.
2. We Write — Penpost Bureau uses custom-designed handwriting robots that hold real pens to write out the notes in the handwriting style of your choice. Our AI ensures the note is complete and correctly formatted.
3. Stamped and delivered for you — We send all notes via first-class postage, with domestic delivery across the country and posting to one hundred ninety other countries. Sending real cards online has never been easier.

The middle step illustration is the signature one: a robot hand on a stretch arm that waves and writes, built from layered placeholder shapes so the hand, arm, and pen line animate independently on six-second loops. A "More Features" text link closes the section. Each step card fades and rises in when scrolled into view, then its ambient loops begin.

## §5 Card gallery

Heading stacked across lines: "Choose from our cards or design your own." with "cards" in a handwriting face. Paragraph: "Over one hundred designs to choose from or design your own. Our online card customizer makes it simple. All cards are printed on thick, luxurious stock. Feeling picky? We can print your own artwork too." Below, a fan of five card placeholders at slight rotations, each labelled [CARD PLACEHOLDER: design name], using the fictional design names Botanical Thank You, Confetti Birthday, Minimal Congratulations, Coastal Sympathy, and Bold Holiday. The center card drops and rises on an eight-second loop while its ruled lines squash and stretch in counterpoint; a pencil placeholder twirls beside the fan and a robot arm waves from behind it. A coral button "Our Cards" sits under the fan. Hovering a card straightens its rotation to zero and lifts it 8px over 500ms; the ambient loop pauses while hovered so the two motions never fight.

## §6 Resources

Heading: "As the world leading handwriting service, we are always writing on the power of handwritten outreach. Here are some of our latest thoughts." Four article cards in a two-by-two grid on desktop, one column on mobile, each with a media placeholder, a mono date label, a headline, and two sentences. All headlines and dates are fictional:

- Mar 12, 2026 — Best Handwritten Card Services Compared for 2026. Methodology: this comparison was researched and written by the Penpost Bureau editorial team based on publicly available information, including pricing and delivery times.
- Nov 4, 2025 — Sending Handwritten Notes Using Your CRM. Below is a full walk-through of the software, from connecting an account to triggering a card from a deal stage.
- Jul 27, 2026 — How to Send Handwritten Cards from a Chat Assistant. Our connector lets an assistant work with your Penpost Bureau account from a regular chat, browsing cards and drafting notes.
- Jun 30, 2025 — How to Set Up Birthday Card Automations. Never miss a birthday again: set up an automation once and handwritten birthday cards go out automatically to friends and clients.

A "More Resources" text link closes the section. Cards lift 6px with a soft shadow on hover over 300ms, and their headline color shifts to coral over the same 300ms.

## §7 Testimonials and closing band

Heading stacked: "Written words from our customers." with "Written words" in a handwriting face. A masonry-style wall of eight quote cards on cream #ffebcc and white, each with a quote, a fictional name, and a role line. Use these fixed fictional testimonials, trimmed to two or three sentences each:

- "I always want to send thank you cards, but I typically do not get around to it. Until now. Penpost Bureau makes it so simple to send handwritten thank you cards." — Sean Merrick, Founder
- "Penpost Bureau makes it easy to send business thank you cards. Using the website, it just takes a few minutes to select a card, type a message, and select a handwriting style." — Patrick Jellison, Sales Lead
- "It is so quick and easy to send follow-ups right after a meeting. Using the app, it is just a few clicks to send a card online." — Jenna Swartzman, Realtor
- "The handwriting looks real because it is real. I love using the app to send physical gift cards with my notes." — Kathy Gomez-Reyes, Office Manager
- "Customer experience is so important. We use Penpost Bureau to improve the onboarding experience of our users, and it increases retention." — Jarrett Kail, Head of Success
- "My company started using Penpost Bureau six years ago to send out cards after sales meetings. We now send over fifteen thousand cards a month." — Kristie M., Operations Director
- "The quality of the handwritten notes is unbelievable. You would never know these were not actually handwritten." — Roger Levitt, Agency Owner
- "The CRM integration allows our business to send handwritten cards automatically to customers at key touch points. I cannot recommend this service enough." — Sara Longfield, Marketing Manager

Closing band on ink #020f14 with white text: headline "Your words. In pen ink." repeated, one line "Companies of all sizes use Penpost Bureau to scale their outreach. We make it easy with our website, apps, and integrations into major platforms.", coral buttons "Business Integrations" and "Book a Demo", and a robot-hand illustration placeholder with a waving arm and a gauge whose needle swings on a six-second loop. A dismissible newsletter card may slide in from the bottom-right after a delay, with the heading "Subscribe to our newsletter", an email field, a Subscribe button, and a "No Thanks" dismiss link; submitting shows "Thank you. You have been subscribed."

## §8 Footer

Footer on ink #020f14. Columns: Company (Business, Gift Cards, Pricing, Trust Center, Affiliate Program), Connect (the fictional address "4180 S. Meridian Rd, Suite 134, Port Sable", and the email link hello@penpost.example), App (Sign In, Sign Up), and a newsletter block with the heading "Subscribe to our newsletter", an email field, and a Subscribe button that confirms with "Thank you." Bottom row: "Copyright 2026 Penpost Bureau. All Rights Reserved.", links Privacy Policy, Terms of Use, The Penpost Guarantee, FAQ, and API, plus a "Still need help? Send us a note." link opening a small form with First Name, Last Name, Company, Phone, and Email fields and a Submit button. The phone field is a labelled input only; never print an actual telephone number anywhere on the page.

## §8A Motion Table

Sources are labelled per row. CDP means recorded from the rendered page by a headless browser capture with the Animation domain enabled; CSS means measured from the served stylesheet declarations; JS means a literal in the served script files. Honest capture note: the capture was thin. The full load event and the domcontentloaded event both timed out at sixty seconds under headless conditions, so capture ran on the commit event with load-and-scroll, long-wait, and mouse-wheel variants; all three recorded exactly one genuine animation event, the hero wrapper float in row 1. The remaining ambient loops are gated behind a scroll-triggered class that the headless scroll never activated, so they are CSS-measured, not observed, and are marked CSS. No live interactive browser session was used. Declared versus rendered: the stylesheet declares the hero float as 3000ms ease-in-out infinite, while the capture reported the rendered easing as linear; implement ease-in-out as declared, since every sibling loop in the stylesheet uses ease-in-out and the linear reading is most likely a capture artefact of the keyframe timing report. Duration counts below exclude vendor-prefixed duplicates: the stylesheet ships each transition up to four times with prefixes, and only the unprefixed declaration is counted.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, ambient | Hero illustration wrapper, transform translateY | 0 to minus 10px to 0 across the cycle | 3000ms, infinite | ease-in-out declared; capture reported linear | None; runs immediately | Plain CSS keyframes; no library needed | Static wrapper | CDP |
| 2 | Section scrolls into view, then ambient | Floating cards and confetti pieces, transform translateY | minus 10px to 10px to minus 10px | 4000ms, infinite | ease-in-out | Starts when the section gains its in-view class; pauses off-screen | Plain CSS keyframes plus IntersectionObserver; free alternative is the same | Static cards | CSS |
| 3 | Section in view, ambient | Confetti image inside floating pieces, transform rotate | 0 to 360 degrees | 20000ms, infinite | linear | Same in-view gating | Plain CSS keyframes | Static confetti | CSS |
| 4 | Section in view, ambient | Robot hand and stretch arm, transform rotate and scale | Hand and arm swing through writing poses; exact keyframe stops per component | 6000ms, infinite | ease-in-out | Same in-view gating | Plain CSS keyframes on layered shapes; free alternative GSAP timeline if poses need syncing | Static pose, pen resting on card | CSS |
| 5 | Section in view, ambient | Gallery center card, transform translateY; its ruled lines, transform scaleY | Card 0 to 40px to 0; lines scaleY 0.35 to 0.75 to 0.35 | 8000ms, infinite, both elements in sync | ease-in-out | Same in-view gating | Plain CSS keyframes | Static card, lines at scaleY 0.55 | CSS |
| 6 | Section in view, ambient | Pencil placeholder, transform rotate | minus 20 degrees to 20 degrees to minus 20 degrees; a gentler variant uses smaller angles | 6000ms, infinite | ease-in-out | Same in-view gating | Plain CSS keyframes | Static pencil | CSS |
| 7 | Section in view, ambient | Waving robot arm hinge, transform rotate | minus 70 degrees through stepped stops at minus 55, minus 35, minus 10, back to minus 70 | 6000ms, infinite | ease-in-out | Same in-view gating | Plain CSS keyframes with percentage stops | Static arm | CSS |
| 8 | Section in view, ambient | Closing-band gauge needle, transform rotate | minus 50 degrees to 50 degrees to minus 50 degrees | 6000ms, infinite | ease-in-out | Same in-view gating | Plain CSS keyframes | Needle at 0 degrees | CSS |
| 9 | Ambient | Logo scroller track, transform translate3d X | 0 to minus 50 percent, duplicated content for a seamless loop | 30000ms, infinite | linear | None; pauses on hover | Plain CSS keyframes | Static row, scrollable by hand | CSS |
| 10 | Page load | Hero form mock typewriter, text content | Empty to full sample note, character by character, then holds | 80ms per character, no lifelike randomness, no cursor | Stepwise per character | None | TypeIt-style script; free alternative is a twenty-line vanilla typewriter | Full text shown instantly | JS |
| 11 | Scroll into view | Section content blocks, opacity and transform | Opacity 0 to 1, rise about 24px | 500ms most common, with 300ms, 750ms, 1000ms, and 1500ms variants per component | power3.in dominant in the script, power3.out for entrances, expo.in rare | Scroll-triggered scenes, once per section | GSAP with a scroll plugin in the reference; free alternative GSAP ScrollTrigger or IntersectionObserver plus CSS | Instant, final state | JS |
| 12 | Hover or focus | Links and buttons, color | Ink to coral #ff5037, or coral to pressed #e73f2f | 300ms | linear | None | Plain CSS transition | Instant color swap | CSS |
| 13 | Hover or focus | Cards and panels, all properties | Lift, shadow, and straighten combined | 500ms; one slower variant 750ms | cubic-bezier(0.5, 0, 0.5, 1) | None | Plain CSS transition | No lift | CSS |
| 14 | Hover | Gallery card rotation and lift, transform; opacity of overlays | Rotation to 0, translateY minus 8px; overlay opacity 0 to 1 | Transform 500ms; opacity 300ms | Transform ease-in-out; opacity linear | None; ambient loop pauses while hovered | Plain CSS transition | Instant state change | CSS |
| 15 | Menu open | Dropdown panels, opacity and transform | Opacity 0 to 1, translateY 8px to 0 | 300ms | linear for opacity | None; sticky header | Plain CSS transition | Instant open | CSS |
| 16 | Newsletter card appears | Slide-in card, transform and opacity | translateY 24px to 0, opacity 0 to 1 | 500ms | cubic-bezier(0.5, 0, 0.5, 1) | Triggered after scroll depth or delay, once, dismissible | Plain CSS transition plus a timer | Card appears statically or not at all | CSS |

Script inventory behind rows 10 and 11: the page loads a tween engine with a motion-path plugin, a draw-on-path plugin, a typewriter library, a scroll-scene controller, and a select enhancer. Measured script literals: duration 0.5 seconds appears 125 times, 1 second 114 times, 0.3 seconds 41 times, 0.75 seconds 18 times, 1.5 seconds 13 times, 0.2 seconds 13 times, with a long tail down to 0.1 seconds; easing power3.in appears 155 times, power3.out 25 times, expo.in 4 times. Reproduce the feel with those values rather than inventing new ones: entrances at 500ms to 1000ms, micro-interactions at 200ms to 300ms. The stylesheet contains no prefers-reduced-motion blocks at all, which this replica deliberately improves on: every row above carries a fallback, and the ambient loops must also pause when their section leaves the viewport to save battery. There is no video anywhere on the reference page; do not add any.

## Responsive

Breakpoints measured from the stylesheet: max-width steps at 1400px, 1300px, 1200px, 1024px, 900px, 768px, 750px, 650px, and 550px, with min-width steps at 900px and 1025px, plus one combined 769px to 1200px band. Under 1200px the hero illustration shrinks and the testimonial wall drops to two columns. Under 1024px the three how-it-works steps stack with the illustration left and text right. Under 900px the header collapses to the mobile menu, the hero stacks with copy first and illustration second, and the card fan becomes a horizontal scroll row with snap points. Under 650px section headlines drop to about 36px, buttons go full width, and the footer columns stack. The mobile capture pass at 390px wide measured the hero headline at 45px with no horizontal overflow; treat that as the acceptance bar. Ambient loops keep running on mobile but with reduced travel: halve the translate distances under 650px so floating elements never cross text.

## What does not exist

- No pricing table on this page; pricing is a nav link only, and no amounts appear anywhere.
- No card customizer, no checkout, no account dashboard; Sign In and Sign Up are links only.
- No video, no audio, no podcast player.
- No live chat widget in this replica, and no cookie banner.
- No search field, no language switcher, no dark-mode toggle.
- No real company logos in the scroller; every mark is an invented placeholder.
- No map, no office photography, no team portraits.
- No parallax background layers; depth comes from the floating illustrated elements only.

## Build

Structure the page as header, main with hero, logo scroller, how-it-works, card gallery, resources, testimonials, and closing band sections, then footer. Ambient animation is CSS keyframes gated by an in-view class from one IntersectionObserver with a 0.2 threshold; removing the class when a section leaves the viewport pauses its loops via animation-play-state. Entrance tweens use the measured script values: 500ms default, power3 easing family, implemented with GSAP plus ScrollTrigger or with plain CSS transitions and the same observer; either is acceptable if timings match section 8A. The typewriter is a small vanilla script at 80ms per character with no cursor, cycling three sample notes. Dropdowns use button triggers with aria-expanded, one open at a time, Escape to close. The logo scroller duplicates its track content once, translates minus 50 percent over thirty seconds linear, and pauses on hover and under reduced motion. Illustration placeholders are layered divs and inline SVG shapes with mono captions, sized so the hand, arm, pencil, and card layers can transform independently. Keep the coral reserved for actions and the magenta for accents; if everything is coral, nothing is.

## Verify

- Header with five nav items and dropdowns, hero with floating illustration wrapper, three steps, card fan, four resource cards, eight testimonials, closing band, and footer all render with the fictional copy exactly as specified.
- Hero wrapper floats on a 3000ms ease-in-out loop; floating cards loop at 4000ms; robot arms, pencils, and gauge at 6000ms; gallery card and lines at 8000ms in sync; confetti spins at 20000ms; logo scroller marquees at 30000ms linear and pauses on hover.
- Typewriter writes at 80ms per character with no cursor and holds the finished note before cycling.
- Section entrances run 500ms to 1000ms with power3-family easing, once per section, and ambient loops pause off-screen.
- Hover states: links shift color in 300ms linear, cards lift in 500ms cubic-bezier(0.5, 0, 0.5, 1), gallery cards straighten while their loop pauses.
- Prefers-reduced-motion stops every loop and lands all content in its final readable state.
- At 390px wide there is no horizontal overflow, the hero headline is near 45px, and the mobile menu opens as accordions.
- No currency symbols, no printed telephone numbers, no real brand, partner, or city names anywhere in the rendered page.
