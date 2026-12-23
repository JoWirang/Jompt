---
title: North Vale Web Studio
sourceUrl: https://eydev.it
siteType: Agency & Studio
author: tole
tags: web-design, portfolio, pricing, alpine, one-page
---

# North Vale Web Studio

## Role

You are a senior front-end designer and developer building a complete, polished one-page marketing site for a fictional one-person web studio. You work alone, care about typography more than decoration, and treat every section as a printed poster that happens to scroll. You write semantic, accessible markup, hand-tuned CSS, and small, purposeful JavaScript. You do not reach for a page builder, a generic component kit look, or stock-template spacing. Every invented name, price, place, project, and sentence in this specification is fictional and must be used as written or replaced only with equally fictional material.

## Goal

Build a single-page site for North Vale, a fictional solo studio that designs and builds websites for small rural guesthouses, farm stays, and local service businesses in a fictional mountain valley. The page must convince a busy owner, within one scroll, of four things: one named person does all the work, the first draft is free, the price is fixed per month, and the site will be live in one to two months. The visitor should end at a short contact form or a booking call-to-action for a free introductory call. The design language is editorial and alpine: warm paper, near-black ink, enormous display type, hairline rules, small mono labels, ticket-like pricing cards, and slow, confident reveal motion. Nothing should feel like a software dashboard, a startup landing page with gradient blobs, or an agency site full of buzzwords.

## Rules

- Use only the fictional brand, people, projects, places, prices, and copy given here. Do not introduce any real business, person, town, mountain, or domain.
- Media are labelled placeholder boxes only. Each placeholder states what photograph belongs there, its crop, and its subject. Do not hotlink images and do not generate fake photography.
- Email and link targets use `.example` addresses only, for example `hello@north-vale.example` and `https://north-vale.example/work`. Never use a real-looking domain.
- Use only the seven measured hex colours listed in §1. Do not add new hex values anywhere, including shadows, states, and placeholders; use opacity of those colours instead.
- Do not name or load a proprietary typeface. Describe and implement type by character: a tight grotesque sans for display and UI, an elegant old-style serif for italic accents and large statements, and a mono for labels, coordinates, prices codes, and the clock.
- Do not build a cookie banner, consent dialog, newsletter pop-up, chat widget, or exit-intent overlay. None of those exist in this design.
- Motion timings come from the §8A Motion Table only. Where the table says "not recorded", do not invent a duration; use an instant state change or a plain opacity change with no claimed timing.
- Respect `prefers-reduced-motion`: reveals become instant, parallax and marquee movement stop, and no content may depend on animation to become visible.
- Keep all interactive elements keyboard reachable with a visible focus ring, keep heading order logical, and give every placeholder an accessible label.
- The page is one long page with in-page anchors for Work, Process, Pricing, and Contact. Legal links in the footer are plain fictional links to `.example` targets.

# Replica Specification

## §1 Palette and type

Palette, exactly seven measured colours and no others:

- Warm paper `#f4f2ed` — the page background, card faces, and light text on ink.
- Near-black ink `#171717` — display type, body text, dark bands, and primary buttons.
- Soft ink `#5e5a52` — secondary paragraphs, captions, and muted labels on paper.
- Hairline stone `#d6d1c6` — rules, card borders, table dividers, and placeholder outlines.
- Night grey `#a39f96` — secondary text and labels on dark ink bands.
- Pale alpine blue `#d6ecfa` — one restrained accent wash behind the hero image placeholder and selected-work hover states.
- Warm cream `#f8f0e6` — a second quiet wash for the process panel and the middle pricing ticket.

Type character, described without proprietary names:

- Display sans: a tight, neutral grotesque with slightly condensed proportions, used at very large sizes with tight line-height around 0.95 and slight negative tracking. Hero display size is fluid, roughly `clamp(4rem, 2.23rem + 8.24vw, 9.69rem)`; work-section display can reach about `clamp(3.5rem, 1.9rem + 7.5vw, 11.5rem)`.
- Heading sans: the same grotesque at `clamp(1.875rem, 1.22rem + 3.08vw, 4rem)` for section headings and `clamp(1.5rem, 1.19rem + 1.45vw, 2.5rem)` for card and step headings.
- Serif accent: an elegant old-style serif with delicate italics, used for one or two italic words inside display lines, for the large manifesto statement at about `clamp(1.31rem, 0.75rem + 2.39vw, 2.9rem)`, and for pull quotes. Never set whole paragraphs in it.
- Body sans: 1rem, line-height about 1.55, soft ink for secondary copy and ink for primary copy, measure capped near 62 characters.
- Mono labels: 0.75rem, uppercase, letter-spacing around 0.08em, used for eyebrows, step numbers, coordinates, ticket codes, the header clock, and footer metadata. A slightly larger 0.875rem mono or sans label is used for ticket captions.
- Brand wordmark: about 1.375rem grotesque, tight tracking, uppercase.

Shape and spacing character:

- Radii are small and deliberate: 0.25rem for chips and small controls, 0.5rem for the menu panel, 0.625rem for tiles, 1rem for large panels, 1.25rem for pricing tickets, and fully round only for pill buttons and dots. Display type blocks and image placeholders stay square-cornered or nearly so.
- Layout is a wide editorial grid with generous side margins, hairline rules between sections, and numbered mono eyebrows. Sections breathe: large vertical padding, one idea per screenful, and no dense card grids except pricing.
- Buttons are pill-shaped, ink-filled with paper text for the primary action and outlined in ink for the secondary action, with a small arrow glyph that nudges on hover as specified in §8A.

## §2 Header and navigation

A slim fixed or sticky header sits on paper with a hairline bottom rule. Left: the wordmark "NORTH VALE" in the brand size. Centre or right on desktop: a small mono location label "VALE TOWN" and a live clock reading hours and minutes in mono, updating once a minute; before the clock script runs it shows a neutral placeholder such as "--:--". Right: three compact nav fields labelled Work, Pricing, and Contact, each a small bordered cell rather than a plain text link, plus a square menu tile button at the far right. The menu tile opens a full overlay panel in ink with paper type: large links for Home, Work, Pricing, and Contact, smaller legal links for Imprint and Privacy, and the wordmark repeated. Menu items rise and fade in with the staggered timing in §8A; the tile's two lines rotate and translate into a close mark over 450ms. On mobile the three nav fields shrink, the clock may hide, and the menu tile remains the primary navigation. A skip-to-content link is the first focusable element. The header must never cover section headings when anchor-jumping; use scroll margin on sections.

## §3 Hero

The hero is a poster. A mono eyebrow row carries the studio name, the fictional valley name, and a year marker. Below it, three stacked display lines in the huge grotesque, each word masked and rising on load: "NORTH VALE", then "Websites for", then "the high valley", with one word — "high" — set in the italic serif for contrast. Under the display block, a two-column row: left, a short paragraph, "I build your website myself, from the first conversation to the last pixel. Websites for farm stays, guesthouses, and small local businesses." Right, two pill buttons, "See the work" (outlined) and "Free intro call" (ink-filled). Beneath, a row of four small proof chips with hairline borders: "Fixed price", "First draft free", "Live in one to two months", "Two languages". The lower half of the hero is a wide placeholder box labelled "Placeholder: dawn photograph of a fictional alpine ridge above a village, wide crop, pale blue sky", washed with the pale blue accent, entering with the slow 1800ms float-in from §8A. The hero words rise over 1000ms each with 100ms stagger; the eyebrow mark fades in at 600ms after a 300ms delay; the two buttons enter at 600ms after a 500ms delay; a small chip enters at 600ms with no delay. Nothing in the hero loops, pulses, or auto-plays.

## §4 Manifesto

A quiet section on paper headed by a display line split across three lines, "One day / in the / mountains", again with one serif italic word. Below, a large serif statement: "Good businesses deserve an appearance as good as their work." Then two short paragraphs in body sans: most owners the studio works with have built something worth seeing, but their website does not show it yet; that gap costs more than enquiries, it costs the certainty that guests understand what the business stands for. A closing line lists the audience plainly: "Farm stays, guesthouses, advice practices: different businesses, the same standard." Lines reveal on scroll with the masked line rise described in §8A. Keep this section mostly empty space; the restraint is the point.

## §5 Selected work

Heading block: mono eyebrow "Selected work", then a very large display heading "Selected Work." with a year marker "'26" in mono at the side. Two large project rows follow, each a full-width link card with a hairline top rule. Project one: "Meadow Farm" — caption "In the fictional village of Larkspur Hollow: brunch sign-up directly on the site, in three languages." — action label "Read the case study". Project two: "Valley Farms" — caption "Fifteen fictional farms on one shared page." — action label "View the site (opens in a new tab)". Each row contains a large placeholder box labelled with its subject, for example "Placeholder: farmhouse terrace with breakfast tables, morning light, landscape crop" and "Placeholder: fifteen small farm portraits in a contact-sheet grid, square crops". On hover, the card lifts slightly with the 100ms translate and shadow transition in §8A, the placeholder image area scales or clips with the 700ms transform/clip-path timing, and a backdrop blur layer fades over 300ms. The reveal of the work grid on scroll uses the 600ms box-and-cell uncover with delays of 800ms, 900ms, and 980ms from §8A. Below the rows, a plain text link "All work" with an arrow. Do not add filters, tags clouds, or a masonry gallery; two confident rows only.

## §6 Process

Eyebrow "Process", heading "Three steps, the same on every project." Three numbered steps are presented as an interactive sequence: step dots or tabs labelled "Step 01 Talk", "Step 02 Draft", "Step 03 Build", with Back and Next buttons. Only one step panel is fully expanded at a time on desktop; on mobile the steps stack and the controls remain. Step 01 Talk: "A call or a coffee at your business. I ask what you offer, who should book with you, and what has been missing online. Afterwards it is settled what will be built and what it costs." Checklist chips: "Call or meeting", "Understand the business", "Fix the scope", "Collect texts", "Review photos", "Fixed price", "Date". Step 02 Draft: "You receive a first draft before you pay anything. Homepage, your real texts, your photos. No filler text, no template. Whatever does not fit, you tell me and I change it." Chips: "First draft", "Costs nothing", "Checked on a phone", "Real texts", "Your photos", "Revision rounds", "Approval". Step 03 Build: "I finish the site by hand, without a page builder. It sits well on a phone, loads fast on a weak connection, and can be found on search engines. In one to two months it is live. And if something comes up later, you write to me; the same person answers as the first time." Chips: "No page builder", "Phone first", "Weak connection", "Findable on search", "One to two months", "Hosting included", "Reachable afterwards". The panel background uses the warm cream wash. Step changes animate with the timings in §8A; where a specific panel timing is not recorded, swap instantly. A decorative stair of four hairline bars at the section edge rises on scroll over 1000ms with 0ms and 100ms delays.

## §7 Mountain band and about

A full-bleed ink band carries a huge display line in paper type, split as "From the valley / for the valley", with a mono caption giving a fictional summit and coordinates, for example "Mount Larkspur, 2,412 m — 46° 31′ 10″ N, 11° 29′ 05″ E", repeated as a quiet marquee-like strip if space allows; if the strip moves, it moves slowly and stops under reduced motion, and its exact speed is not recorded so do not claim one. A placeholder box labelled "Placeholder: black-and-white ridge photograph, high contrast, panoramic crop" may sit behind or below the type at low opacity. Then the about section on paper: eyebrow "About me", three stacked display lines "One person." "One price." "One call.", a fictional phone number in mono such as "+00 000 000 0000" clearly presented as a placeholder, and a paragraph: "I am Mara Vale, web designer and developer from the valley. No call centre, no project manager, no intern: I build your website myself, from the first conversation to the last pixel. I do this because too many good businesses here look worse online than they work." A square placeholder portrait labelled "Placeholder: portrait of the fictional studio owner at a workbench, natural light, square crop" sits beside the text. Footer-style words at the section base rise over 1000ms with 100ms stagger on scroll.

## §8 Pricing

Eyebrow "Pricing", heading "A fixed price per month. First draft free." Three ticket-style cards in a row on desktop, stacked on mobile, each with a perforated or hairline-separated stub, a mono ticket code, a minimum term note, and a monthly price. Ticket one, code "NV/PKT.01-E": "Essentials — The appearance", from 69 credits per month, for businesses that need a clear page and want to be found on search; includes one page with everything guests need to know, menu, rooms, or offer at a glance, and map, contact, and enquiry form. Ticket two, code "NV/PKT.02-P", highlighted with the warm cream wash: "Premium — The whole website", from 140 credits per month, for businesses that want to show more than one page, with a design made only for them; includes several pages, gallery, menu, directions and film placeholders, and enquiry with dates, reviews, and weather. Ticket three, code "NV/PKT.03-U": "Ultra — Website and your own app", from 190 credits per month, for owners who want to change things themselves without asking anyone; includes everything in Premium plus a small companion app for phone, and self-managed prices, images, calendar, and enquiries. Each ticket states "Minimum term 12 months" and "per month from" above the large price numeral. Below the tickets, a reassurance paragraph: whichever package, every page is perfect on a phone and live in one to two months; hosting, domain, and care are included in the monthly price; after twelve months it can be cancelled monthly; the first draft costs nothing. Then a secondary line for larger projects: "A bigger undertaking for your business? There are no packages for that, just a conversation." with a link "Request a project". Prices are fictional and must stay fictional; do not convert them into a real currency claim about any real business.

## §8A Motion Table

Evidence order used here: rendered capture first, then measured stylesheet values, then script literals. Durations below are milliseconds. "Not recorded" means no timing was observed or measured; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Delay / stagger |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero display words, masked spans | Rise into place (translate up, clipped) | 1000ms | cubic-bezier(0.76, 0, 0.24, 1) | 100ms stagger; delays 0ms, 100ms, 200ms, 300ms |
| Page load | Hero image placeholder | Slow float-in (opacity and translate) | 1800ms | not recorded | 0ms |
| Page load | Header/hero mark label | Fade/rise in | 600ms | cubic-bezier(0.76, 0, 0.24, 1) | 300ms delay |
| Page load | Hero buttons | Fade/rise in | 600ms | cubic-bezier(0.76, 0, 0.24, 1) | 500ms delay |
| Page load | Hero proof chip | Arrive (opacity/translate) | 600ms | cubic-bezier(0.76, 0, 0.24, 1) | 0ms |
| Scroll into view | Section display words | Masked rise, same character as hero | 1000ms | cubic-bezier(0.76, 0, 0.24, 1) | 100ms stagger |
| Scroll into view | Stair hairline bars at process edge | Rise in sequence | 1000ms | cubic-bezier(0.76, 0, 0.24, 1) | delays 0ms and 100ms |
| Scroll into view | Footer/about base words | Rise into place | 1000ms | cubic-bezier(0.76, 0, 0.24, 1) | 100ms stagger |
| Scroll into view | Selected-work grid box, then cells | Uncover (clip/opacity) | 600ms | cubic-bezier(0.69, 0, 0.31, 1) | box 800ms delay; cells 900ms and 980ms delay |
| Hover (fine pointer) | Work card | Slight translate lift plus shadow | 100ms | ease-out | 0ms |
| Hover (fine pointer) | Work card image area | Transform and clip-path shift | 700ms | not recorded | 0ms |
| Hover (fine pointer) | Work card blur layer | Backdrop-filter fade | 300ms | not recorded | 0ms and 150ms variants observed |
| Hover (fine pointer) | Buttons and chips | Translate and shadow nudge | 100ms | ease-out | 0ms |
| Hover (fine pointer) | Text links | Underline colour change | 100ms | not recorded | 0ms |
| Click | Menu tile lines | Translate and rotate into close mark | 450ms | not recorded | 0ms |
| Click | Menu overlay items | Transform rise with opacity | 450ms transform; 100ms opacity | not recorded | delays 150ms, 200ms, 250ms |
| Click | Process step dots/buttons | State change; panel swap timing not recorded | not recorded | not recorded | not recorded |
| Scroll into view | Manifesto and statement lines (script literal) | Masked line rise, yPercent from 120 to 0 | 1000ms | not recorded | stagger amount capped at 500ms, 100ms per line |
| Scroll into view | Small list rows (script literal) | Rise to yPercent 0, then button shell fades in | 500ms | not recorded | 70ms stagger |
| Pointer move | Hero interactive layer strength (script literal) | Follow with quick smoothing | 250ms | power2.out equivalent | 0ms |
| Pointer enter/leave | Hero interactive layer strength (script literal) | Strength up on enter, down on leave | 600ms enter; 800ms leave | power2.out equivalent | 0ms |
| Hover | Marquee strip speed change (script literal) | Time-scale ease to slower/faster | 500ms | cubic-bezier(0.625, 0.05, 0, 1) | 0ms |
| Click | Expanding clip panel (script literal) | Clip-path open/close | 400ms | not recorded | 0ms |
| Any | Clock tick, form submit feedback, accordion behaviour | not recorded | not recorded | not recorded | not recorded |

General motion character: long, soft, editorial reveals (600ms to 1800ms) with a strong ease-out curve, contrasted with very short 100ms hover nudges. Stagger is always small and regular: 100ms for words, 70ms for list rows, 50ms class of stagger for generic lists, 22ms class for individual letters if letters are ever split. A spring-like 450ms token and duration tokens of 100ms, 300ms, 600ms, 900ms, and 1200ms exist in the measured stylesheet; use them as the only duration vocabulary. No bounce, no elastic overshoot, no spinning loaders, and no scroll-jacking: the page scrolls natively and reveals trigger once.

## §9 Contact

Heading "Tell me about your business." Subcopy: "15 minutes, no obligation. You choose the time, I confirm within 24 hours." A compact form with labelled fields for name, business, email, preferred time, and a short message, plus a submit button "Send message". Beside or below the form: a "Free intro call" pill button, quick links to Work and Pricing, and a contact block reading "Email — hello@north-vale.example — Answer within 24 hours". Form validation messages are plain text under each field; successful submission replaces the form area with a thank-you line and the same email address. Submission feedback timing is not recorded; do not animate a fake progress bar. The form must work with keyboard only, labels must stay visible (no placeholder-only labels), and focus must move to the thank-you heading after submission.

## §10 Footer

An ink footer with paper type. Top row: the wordmark large, the fictional town label, a mono clock or year "2026", and the studio legal line "North Vale Studio — Vale Town". A mono metadata block lists a fictional registration line such as "Reg. No. NV 00000000000" and "High Valley". Link columns: Pricing, Reviews (opens in a new tab), Imprint, Privacy — all pointing to `.example` targets. The footer base words rise on scroll as specified in §8A. No social icon row, no newsletter field, and no badge wall.

## Responsive

Observed viewports were desktop at 1440 by 900 and mobile at 390 by 844; behaviour between and beyond those sizes is inferred from measured breakpoints, not directly verified at every width. Measured breakpoints cluster at 48em and 64em for layout changes, with additional rules near 30em, 47.99em, 62.5em, 65em, and a minimum width of 810px for some components. Implement accordingly: below about 48em, display type uses the low end of its fluid clamp, the hero columns stack, proof chips wrap two per row, work rows become single-column with the placeholder above the caption, process steps stack with controls below, pricing tickets stack full-width with the stub at the bottom, and the contact form fields go full-width. Between 48em and 64em, pricing may sit two-plus-one and the hero paragraph and buttons may remain side by side if measure allows. At 64em and above, use the full editorial grid, three pricing tickets, and the widest display sizes. Hover effects apply only under a fine pointer with hover capability; touch devices get the same content with tap states and no hover-dependent information. Page height is long — roughly thirteen desktop screens and twelve mobile screens in observation — so keep section rhythm consistent and do not compress it into a short landing page. Text must never overflow its masked reveal spans at 390px width; allow display lines to wrap to additional lines rather than shrinking below the clamp minimum.

## What does not exist

No cookie or consent banner. No newsletter pop-up, chat bubble, or booking widget embed. No blog, news grid, or article cards. No team grid, client logo wall, testimonial carousel, star-rating block, or awards row. No search field, filter bar, or pagination. No dark-mode toggle; the ink band and footer are fixed design moments, not a theme. No video background, autoplay media, or sound. No map embed; location is expressed in type and coordinates only. No multi-page navigation beyond in-page anchors and fictional legal links. No e-commerce, cart, or checkout. No loading spinner or splash screen; content is present immediately and reveals are enhancements only.

## Build

Build one self-contained page with semantic landmarks: header, main with labelled sections, and footer. Use CSS custom properties for the seven colours, the fluid type clamps, radii, and the duration tokens of 100ms, 300ms, 600ms, 900ms, and 1200ms, plus the two named easing curves cubic-bezier(0.76, 0, 0.24, 1) and cubic-bezier(0.16, 1, 0.3, 1) for general expo-out movement. Implement masked word reveals by wrapping each display word in an overflow-hidden span with an inner span that translates up; trigger reveals once with an intersection observer and unobserve afterwards. The menu overlay traps focus while open, closes on Escape, and returns focus to the menu tile. The process stepper updates aria-selected and panel visibility, and Back/Next disable at the ends. The clock updates once a minute from local time and is aria-hidden with a visually hidden text alternative. Placeholder boxes use hairline borders, the pale blue or cream washes, a centred mono label describing the intended photograph, and a fixed aspect ratio per placement. Keep JavaScript small and dependency-light; no framework is required, and the page must remain fully readable with JavaScript disabled, with all reveal states defaulting to visible in that case.

## Verify

Check the finished page against this list before calling it done. One: only the seven §1 hex colours appear anywhere in the code. Two: no real brand, person, place, or domain appears; every email and external link uses `.example`. Three: hero words rise over 1000ms with 100ms stagger, hero placeholder floats in over 1800ms, buttons enter at 600ms after 500ms, and work-card hover lift is 100ms ease-out, matching §8A. Four: at 390px width there is no horizontal scroll, display type wraps cleanly, pricing tickets stack, and the menu opens, traps focus, and closes with Escape. Five: at 1440px width the editorial grid, three tickets, and two work rows match the described layout. Six: with reduced motion enabled, all content is visible immediately and nothing moves. Seven: with JavaScript disabled, all copy, prices, and the contact email are readable. Eight: keyboard-only use reaches every link, button, step control, and form field with a visible focus ring, in a logical order. Nine: heading order is one h1 followed by h2 sections and h3 cards, and every placeholder has an accessible label. Ten: no cookie banner, pop-up, chat widget, or other item from "What does not exist" has crept in.
