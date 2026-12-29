---
title: Alderline — The Practice Front Office That Runs Itself
sourceUrl: https://www.clarionhealth.com
siteType: Landing Page
author: tole
tags: healthcare-ai, saas, warm-neutral, marquee, tabs
---

# Alderline — The Practice Front Office That Runs Itself

## Role

You are a front-end developer building a single-page marketing site for Alderline, a fictional AI practice-operations platform for outpatient clinics. It answers patient calls, books appointments, converts referrals, and follows up after visits, so a practice loses less revenue to missed calls. Build one self-contained page with labelled placeholder boxes for every logo, dashboard screenshot, illustration, and portrait. All names, figures, and copy below are invented for this build.

## Goal

Recreate a calm, warm, editorial healthcare SaaS homepage: a floating pill navigation, a centred hero with one large statement and two calls to action, an endless clinic-logo marquee, three outcome cards, a tabbed platform showcase, a statistics band with animated counters, a four-item capability list, two integration marquees moving in opposite directions, an implementation story told as a horizontally scrolling card row on desktop, a trust section, a photographic closing call to action, and a quiet footer. The mood is cream paper and dark brown ink rather than clinical blue, with one deep teal used sparingly as an accent.

## Rules

- Use only the fictional brand Alderline and the fictional copy in this specification. Never use real company, clinic, product, or person names.
- Every email or external link uses an `.example` address, for example hello@alderline.example. In-page anchors are fine.
- All media are labelled placeholder boxes stating what belongs there and its aspect ratio. Do not hotlink images, logos, or fonts from elsewhere.
- Do not add a cookie or consent banner, a pricing table, a blog, search, login, checkout, or any section not listed here.
- Where §8A says a duration is not recorded, do not invent one; use a plain state change or the nearest recorded house timing only where §8A allows it.
- Respect reduced-motion preferences: stop the marquees and counters and show final states immediately.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only: warm paper `#fbfaf8` as the page ground, near-white `#fdfcfb` for cards and button text, dark espresso brown `#3c210c` for primary text and primary buttons, soft stone `#eeece3` for alternate bands and hover fills, pale taupe `#cec9b8` for hairlines and muted borders, warm mid-brown `#453d30` for button hover, and deep teal `#072d35` reserved for one dark accent panel and small highlights. Everything else is a tint or shade described in words: muted taupe-grey body copy, warm sand card fills, and a soft apricot glow behind the hero panel.

Type is a humanist grotesque sans throughout, in character close to a modern geometric-humanist UI sans: medium weight, tight letter-spacing around -0.03em on display lines. Display heading about 3.5rem at line-height 1.1, section headings about 3rem, card headings about 1.75rem, body 1rem at line-height 1.5, large paragraph 1.25rem. Buttons are 48px minimum height with 0.75rem corner radius. Sections breathe with roughly 6.25rem to 7.5rem of vertical padding inside a centred container with generous side gutters. Cards use large radii, around 1.125rem to 1.5rem, thin taupe borders, and almost no shadow.

## §2 Floating pill navigation

Fixed at the top with a small offset, transparent ground, and an inner pill bar in warm paper with a hairline border and full rounding. Left: a simple wordmark placeholder reading “Alderline”. Centre links: Home, Company, and a “By specialty” dropdown listing fictional specialty pages (Cardiology, Dermatology, Gastroenterology, Ophthalmology, Orthopedics, Primary Care, Value-Based Care, Women’s Health). Right: a quiet text link “Try it out” and a dark espresso pill button “Schedule a demo”. The dropdown opens as a soft white panel under the pill; its exact open timing is not recorded. On narrow screens the centre links collapse behind a three-bar menu button whose bars are short dark strokes.

## §3 Hero

Centred column with large top padding, about 8.5rem, clearing the fixed nav. A small eyebrow is optional; the dominant element is the display line “The front office that runs itself.” set across at most two lines. Beneath it a muted paragraph, max width about 42rem: “From answering every call to processing referrals and bringing patients back for care, Alderline keeps your practice running without adding headcount.” Then a centred button row: primary dark “Schedule a demo” and secondary light “Try it out” with a taupe border. Below the buttons sits a very wide rounded panel, aspect ratio roughly 3:1 with a minimum height near 35rem on desktop, containing a labelled placeholder: “Placeholder — product scene: an incoming patient call being answered and an appointment booked into a calendar.” A soft apricot-to-cream wash sits behind the panel. A “Try it out” dialog may exist in the page structure (first name, last name, work email, phone, submit) but it is not opened on load; its open/close timing is not recorded.

## §4 Clinic logo marquee

Directly under the hero, a full-width marquee of fictional clinic wordmarks rendered as small grey placeholder boxes with invented names such as “Northgate Clinic”, “Harborview Care”, and “Elm Street Health”, duplicated into two identical halves so the loop is seamless. The track is masked with a horizontal fade at both edges (transparent at the edges, opaque from 10% to 90%). Hovering pauses the track. Under reduced motion the track is static.

## §5 Scale your practice — three outcomes

Section heading “Scale your practice” with the subline “Simplify everyday tasks so your team can focus on what matters most.” Three equal cards in a row, each with a small icon placeholder, a one-word heading, and two lines of copy: “Capture — Answer every call, text, and message around the clock. No patients lost to hold music or after-hours gaps.”; “Convert — Turn referrals into booked appointments in hours, not weeks.”; “Recover — Cut no-shows and automatically backfill cancelled slots to keep the schedule full.” Cards are near-white on the paper ground with taupe hairlines and large radii.

## §6 One unified platform — tabs

Heading “One unified front office platform”. A row of three tab pills: “Inbound receptionist”, “Documents & referrals”, and “Outbound engagement”. The active pill is dark espresso with near-white text; inactive pills are stone-filled. Each tab shows a two-column panel: copy on one side (a short paragraph and a “Schedule a demo” button) and a large rounded placeholder visual on the other (“Placeholder — call transcript and booked appointment”, “Placeholder — referral document becoming a chart note”, “Placeholder — reminder messages and a rebooked slot”). Tab copy, in order: scheduling, rescheduling, refills, patient questions, and escalations handled with the practice’s own workflows; incoming faxes and referrals sorted, patient and insurance details pulled into the chart, benefits verified, outreach started; reminders, confirmations, no-show rebooking, and overdue-patient outreach across voice and text. Only one panel is visible at a time.

## §7 Revenue engine — statistics and capabilities

Heading “Your front office revenue engine” with the line “Everything your front office handles today, done automatically and at any hour.” A band of four large figures that count up when scrolled into view: “68% fewer no-shows”, “97% decrease in hold time”, “2x referral conversion”, “58% of calls resolved end-to-end”. These figures are fictional. Below, four capability rows in a two-by-two grid, each with an icon placeholder, heading, and one sentence: Schedule management; Referrals; Billing and insurance; Around-the-clock patient support. Keep the grid airy, separated by hairlines rather than boxes.

## §8 Built into your systems — integration marquees

Heading “Built into the systems you already use” with a paragraph explaining that the platform works inside the existing record system: scheduling rules, provider availability, payer logic, and patient records all run through systems already in place. Three labelled groups follow: “Records & practice management”, “Phones & messaging”, and “Compliance & security”, the last with a short line about healthcare-grade compliance and audit trails. The first two groups each carry a logo marquee of fictional vendor placeholder boxes; the records marquee drifts left-to-right and the phones marquee right-to-left, both pausing on hover and stopping under reduced motion. Edge fading matches §4.

## §8A Motion Table

Evidence priority used here: rendered observation first, then measured stylesheet values, then script literals. Rows marked CDP-measured were recorded in a rendered capture at 1440×900 and 390×844. Anything not measured is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero copy and panel | Fade in from transparent | 400ms | ease-out | Measured stylesheet keyframes |
| Continuous | Clinic logo marquee (§4) | Track translates left by exactly one duplicated half, looping | 100000ms per loop | linear | CDP-measured, desktop and mobile |
| Hover | Any marquee | Animation pauses in place | not recorded | not recorded | Measured stylesheet state |
| Continuous | Records logo marquee (§8) | Track translates from one-third offset back to zero, looping | 60000ms per loop | linear | CDP-measured, desktop and mobile |
| Continuous | Phones logo marquee (§8) | Track translates left by one quarter, looping | 44000ms per loop | linear | CDP-measured, desktop and mobile |
| Hover | Buttons and links | Background colour shifts to the warm mid-brown or stone fill | 300ms typical, 350ms on larger cards | default ease | Measured stylesheet transitions |
| Hover | Primary buttons | Background colour transitions | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP-measured, desktop and mobile |
| Hover | Primary buttons | Outline width transitions | 200ms | ease | CDP-measured, desktop and mobile |
| Hover | Navigation links (desktop) | Text colour transitions | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP-measured |
| Hover | Footer links | Text colour and outline width transition together | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP-measured, desktop and mobile |
| Hover | Footer social links (mobile) | Opacity and outline width transition together | 350ms | ease | CDP-measured |
| Hover | Primary-button icon (mobile) | Filter transitions | 200ms | ease | CDP-measured |
| Click | Mobile menu button bars | Top, middle, and bottom bars transform; the middle bar also fades in opacity | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP-measured, mobile |
| Hover | Card and panel surfaces | All-property settle (colour, border, shadow) | 200ms to 600ms depending on component | default ease; some panels cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet transitions |
| Scroll into view | Statistic figures (§7) | Number counts up to its final value | 1600ms default | not recorded | Script literal |
| Tab select / slide change | Platform tabs and card slider (§6, §9) | Panel or slide translates to the next position | 600ms | not recorded | Script literal |
| Scroll (desktop) | Implementation card row (§9) | Row translates horizontally while the section is pinned, after a short hold | not recorded (scroll-linked) | none / linear scrub | Script structure |
| Click | “By specialty” dropdown, try-it dialog | Panel opens or closes | not recorded | not recorded | Unobserved |
| Scroll | Section reveals generally | Fade or rise on entry | not recorded | not recorded | Unobserved; do not invent |

## §9 Implementation made easy

Heading “Implementation made easy” with the subline “We do the setup and stay on the hook for the results long after you go live.” Five story cards in a horizontal row: “You only pay when a call is handled.”, “We set it all up for you.”, “One platform, not just a phone bot.”, “Built by a clinician.”, and “We stay with you.”, each with two or three sentences of fictional copy and a small placeholder visual. On desktop the row is pinned and scrubs sideways as the visitor scrolls; on tablet and mobile it becomes a swipeable slider with the recorded 600ms slide speed. Card width is roughly a third of the container so the next card peeks in.

## §10 Why practices choose Alderline

Heading “Why leading practices choose Alderline” with a subline about mirroring your best staff, simplifying escalations, and keeping data secure. Four trust items in a grid: Real-time monitoring; AI you can trust; Enterprise-grade security; Seamless escalation — each a heading, one sentence, and an icon placeholder. A centred quiet button reads “Speak with our team”. One item may sit on the deep teal accent panel with near-white text for contrast; the rest stay on paper.

## §11 Closing call to action and footer

A full-width photographic band (labelled placeholder: “Placeholder — warm clinic reception at golden hour”, wide crop, text overlaid) carrying the heading “See how Alderline can transform your patient communication” and a light inverted “Schedule a demo” button. Footer on paper: wordmark, columns for Company (About us, Careers, Contact), legal links (Terms of Use, Privacy Policy), two social icon placeholders, and the line “© 2026 Alderline. All rights reserved.” Contact uses hello@alderline.example.

## Responsive

Breakpoints at roughly 991px, 767px, and 479px. Below 991px the nav links collapse to the menu button, display type steps down (about 3.25rem, then 2.5rem on small phones), the three outcome cards and tab panels stack vertically, the statistics band becomes two columns then one, and section padding shrinks. The implementation row switches from pinned horizontal scrub to a swipeable slider on tablet and mobile. Marquees keep running at the same loop durations but with smaller logo boxes and tighter gaps. Buttons remain at least 48px tall and full-width in the hero on small phones. Nothing overlaps the fixed pill nav; hero top padding reduces but always clears it.

## What does not exist

No cookie or consent banner. No pricing table or per-seat calculator. No blog, news list, or resource library on this page. No live chat widget, no real phone number, no working form submission, no login, and no patient portal. No dark-mode toggle. No video that autoplays with sound. No section beyond §§2–11.

## Build

Build a single self-contained page with semantic landmarks: header/nav, main with one section per numbered block, and footer. Implement the marquees with duplicated track halves and pure CSS translation so the loop point is invisible; pause on hover and disable under reduced motion. Implement tabs with buttons, `aria-selected`, and one visible panel. Counters animate once when first visible, landing exactly on the stated figures, and show final values immediately under reduced motion. The implementation row uses scroll-linked horizontal translation on wide screens and a swipeable, snap-scrolling row below that, with no scroll-jacking of vertical page scroll outside the pinned region. All interactive elements are keyboard reachable with visible focus rings in the deep teal accent.

## Verify

Check that: the page ground is warm paper with espresso text and only the seven palette values appear as hex; the hero statement, both buttons, and the wide placeholder panel appear in that order; each marquee loops seamlessly, pauses on hover, and is static under reduced motion; the three tabs switch panels and only one panel shows; the four counters land on 68%, 97%, 2x, and 58%; the implementation row scrubs on desktop and swipes on mobile; at 390px wide nothing overlaps the pill nav and no horizontal page scrollbar appears; every link is an anchor or an `.example` address; and no banner, pricing, blog, or login element exists anywhere on the page.
