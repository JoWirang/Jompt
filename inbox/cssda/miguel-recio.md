---
title: Marlo Vance Identity Portfolio
sourceUrl: https://miguelrecio.es
siteType: Portfolio
author: tole
tags: portfolio, brand identity, web design, marquee, editorial
---

# Marlo Vance Identity Portfolio

## Role

You are a senior front-end designer building a one-page portfolio for a fictional independent identity and web designer. Treat this document as the complete specification: layout, copy, colour, type character, interaction, and motion are all defined here. Build a polished, production-feeling page, not a wireframe and not a generic agency template.

## Goal

Create a long, confident scrolling portfolio that sells one idea: the same person designs the brand and builds the website, so nothing is lost between logo and launch. The page must move a visitor through proof in order — a huge typographic hero, scrolling service and sector strips, filterable selected work, three service pillars, a priced website-audit offer, an about and career story, client testimonials, a detailed FAQ, a trusted-by logo strip, and a large closing call to action with footer and a quote-request dialog. Every section should feel editorial and precise: hairline rules, small mono labels, oversized condensed display headlines, generous white space, and restrained red accents.

## Rules

- Use only the fictional names, copy, prices, and contact details given in this specification. Do not add real people, real companies, or real places.
- All media are labelled placeholder boxes with a short caption inside, for example "Placeholder — portrait, black and white". Never hotlink stock photography and never leave an empty grey rectangle without a label.
- Email addresses and links use the .example suffix only, for example hello@marlovance.example and https://marlovance.example/work.
- Do not build a cookie banner, consent bar, newsletter pop-up, chat widget, or any modal other than the quote dialog described below.
- Do not invent extra pages. Navigation items may scroll to sections on this page or point to .example links.
- Motion must follow the Motion Table exactly. Where a duration is given in milliseconds, use that duration; do not substitute a rounder number.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable marquees, cycling words, pulsing dots, and entrance movement, and show all content in its final state.
- Provide a visible "Pause motion" control in the footer that pauses every looping animation on the page, and a keyboard shortcut hint for a layout-grid overlay as decorative footer text only.
- Keep focus states clearly visible with a 2px outline offset from the element. Every interactive element must be reachable and operable by keyboard.
- The page must work without horizontal scrolling at desktop and phone widths.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only. Use no other hex values anywhere in the build; derive tints and hairlines from these with opacity.

- Paper background: #edeef1 — a cool light grey that carries most of the page.
- Ink: #161618 — near-black for headlines, body text, dark sections, and buttons.
- Signal red: #ff3a3a — used sparingly: availability dot, marquee separators, small markers, and hover emphasis. Never as a large background.
- Muted slate: #5b6074 — secondary text, captions, and mono labels on paper.
- Deeper paper: #dfe1e6 — alternating section background and card fills.
- Lightest paper: #f4f5f7 — raised cards and the testimonial area.
- Pale grey-blue: #a2a6b4 — secondary text on dark ink sections.

A dark appearance also exists: when the visitor's system prefers dark, the same layout inverts to near-black backgrounds with pale grey text, keeping the signal red. Implement this with the same seven values plus opacity, not with new colours. A small theme toggle in the header area may switch appearance manually; its exact iconography is a simple half-filled circle.

Typography by character, not by brand name:

- Display face: a very condensed, heavy, all-caps grotesque with tight letter-spacing and almost no internal counters showing at large sizes. Headlines are set uppercase, line-height around 0.92, and scale fluidly: hero roughly 76px to 190px, section headlines roughly 60px to 136px, smaller section headlines 48px to 104px, card headlines 30px to 40px.
- Body face: a clean humanist sans with open apertures, used at 17px with comfortable line-height, and lead paragraphs at 19px to 23px.
- Mono face: a technical monospace for eyebrows, figure captions, counts, prices' small print, footer meta, and button micro-labels, mostly 12px to 13px, often uppercase with slight letter-spacing.

Layout constants: side padding is fluid, about 16px to 40px, widening so content caps near 1680px on very large screens. The standard gap is 24px. The header is about 88px tall on desktop and 64px on phone. Corners are essentially square; the only fully round shapes are dots, avatars, and pill-shaped chips and buttons. Hairline dividers in ink at low opacity separate almost every block.

## §2 Header and navigation

A fixed or sticky top bar on paper background with a hairline bottom border. Left: the wordmark "Marlo Vance" in the display face, compact. Centre-left navigation: Work, Services, Templates, About, Contact. "Services" and "Templates" each open a dropdown panel on hover or focus: the Services panel lists Web design, Brand identity, and White-label work for agencies, each with a one-line descriptor such as "Design tool · builder or code" and "Logo and system · brand guidelines", plus a highlighted strip asking "Agency or studio?" with the line "Design and build for your team, under your name." The Templates panel lists template and component counts with fictional prices, for example "5 templates · free and from $45", "25 components · free and from $6", "1 template · from $95", and "Template setup from $650", ending with a prompt for a custom site. Right side: an availability pill with a blinking red dot and the text "Available for projects", a language switcher "EN / ES", and a Contact button that opens the quote dialog. On phone widths the navigation collapses behind a "Menu" button that opens a full-height panel with the same links, expandable Services and Templates groups, the language switcher, and a "Book a call" button. Dropdowns must close on Escape and when focus leaves them.

## §3 Hero

The hero fills most of the first viewport. A mono eyebrow line gives the fictional role and base: "Marlo Vance, freelance identity and web designer in Alderport". The headline is enormous condensed uppercase across three lines: "Design / that / delivers results." One word in the stack cycles through alternatives — design, build, create — using a vertical word roller inside the headline, so the line appears to flip between verbs while the rest of the headline stays still. Beneath, a lead paragraph: "Brand and websites for hotels, restaurants, event venues and gourmet producers. One designer from logo to launch, with 10+ years of experience. Today I work for agencies at home and abroad, and directly for businesses." Two calls to action follow: a solid ink pill "Book a call" with a mono sub-label "Free · 30 min", and a quieter text link "Or get a website audit". To the right, or below on phone, a portrait placeholder box labelled "Placeholder — portrait" with two mono figure captions under it, "Fig. 01 — B&W" and "Fig. 01 — Colour", suggesting a black-and-white to colour hover treatment: on hover the placeholder's label and background shift from monochrome grey to a warm tint over the standard transform timing. A short rotating testimonial line sits near the hero foot, cycling three fictional quotes with names and roles, changing every few seconds with a fade. Keep the hero mostly paper-coloured with ink type; the red appears only in the availability dot and tiny markers.

## §4 Marquee strips

Two full-width marquee bands follow the hero, separated by hairlines. The first scrolls service names in the display face, uppercase, roughly 24px to 36px: "Web design", "Brand identity", "Builder development", "Online shops", "Virtual walkthrough", "UX/UI", "Website audits", each separated by a small red asterisk-like glyph. The second band scrolls sectors in the opposite direction: "Boutique hotels", "Restaurants", "Event venues", "Gourmet producers", "Country houses", "Law firms". Both bands loop seamlessly by translating a duplicated track by half its width; the service band completes a loop in 34000ms and the sector band in 40000ms, both linear and infinite. Pause both when the footer pause control is used or reduced motion is preferred. The strips must not cause horizontal page scroll and their text must remain readable if animation is disabled, showing at least one full set of items.

## §5 Selected work

Section headline "Selected work" in the display face, with a supporting line: "Brand and web for businesses that sell through their site. Real clients first, concepts labelled as concepts." A row of filter chips follows: All (10 projects), Brand (2), Web (3), Concepts (4), Templates (1), with a mono counter "10 / 10" that updates as filters change. Selecting a chip filters the grid with a fade-and-rise of the remaining cards; an empty filter shows the message "No projects in this filter yet." The grid holds ten fictional project cards, each with a labelled placeholder image area, a category eyebrow, a title, a sector line, and a year. Use these fictional entries: a translation studio website (2026), a sustainable-energy shop site (2025), a law-firm identity (2023), a template collection (2026), an automotive workshop website (2026), automotive brand guidelines (2026), a winery concept (2025), a performance-car concept (2025), a seafood-restaurant concept (2025), and a cheesemaker concept (2024). Concept cards carry a visible "Concept" tag. Cards lift slightly and their placeholder scales a touch on hover. Below the grid, a wide hairline-topped block reads "Every project — Under NDA" with the copy "More work, shown in private. Most of my agency work is under NDA. On a video call I can walk you through live websites and high-fidelity prototypes." and a "Book a call" button. A "View all work" link closes the section.

## §6 What I do — service pillars

Headline "What I do" with the line "Two things, done by one person: the brand and the website, from the logo to the live site. No hand-offs, nothing lost in between." Three large pillar rows or cards follow, each with a placeholder visual, a headline, a paragraph, a checklist, and a mono timing note. First, Web design: "I design your website around what has to happen on it: a call, a booking or a sale. And I build it myself, in a visual builder or in code. Fast, editable and ready for search." Checklist: structure and copy built to convert; designs for desktop, tablet and phone; builder or code with your own content system; technical search basics and speed. Sub-links list online shop, virtual walkthrough, builder development, interface design, and UX/UI. Timing note: "Landing 2–3 weeks · full site 1–2 months". Second, Brand identity: "A brand is not a logo, it is a system: it makes your website, signage and social profiles recognisable before anyone reads the name." Checklist: logo, versions and symbol; colour and typography; brand guidelines; applications and final files. Two starting points are named, "Brand starter" and "Full identity", with a "1–4 weeks" note. Third, For agencies: a shorter band asking "Agency or studio?" explaining white-label design and build work inside the agency's own process, under NDA, with a link to the agencies page. An "All services" link sits above the pillars.

## §7 Website audit offer

A contrasting section, deeper paper or ink, with the headline "Your website gets visits. It should be getting clients." Copy explains a five-working-day diagnosis in four numbered parts, presented as a numbered list with hairlines: 01 How your website works today — the customer path from search or social to booking, call, or quote, with drop-off points marked. 02 What I would improve — the ten problems costing the most, on annotated screenshots, ranked by impact and effort, plus quick wins. 03 Technical and maintenance risks — speed, platform, forms, legal pages, and who holds the keys. 04 A roadmap with costs — now, in three months, and later, each step estimated. Two price cards sit beside or below: "Express €450 — home page plus up to 3 pages" and "Full €890 — home page plus up to 8 pages, 2 competitors and wireframes of your 2 key screens", each with a button. Small print in mono: sample report of 15–25 pages, 30–45 minute video call, follow-up after 15 days, works with any platform, plus VAT for local businesses, delivered in 5 days. Links: "See the audit" and "See a sample report".

## §8 About and career

Headline "Designing stories you can navigate." A two-column area: left, a career list with mono dates — independent identity and web designer (2024–present), freelance interface designer for a studio (2025–present), freelance brand designer for an overseas agency (2024–2026), and earlier agency roles grouped behind an "Expand agency work" toggle that reveals additional rows. Right, a large lead paragraph with selected words emphasised in ink while the rest sits in muted slate, describing a decade of brand, art direction, and interface work, designing in a design tool and building in a builder or code. A "Read more" toggle expands several paragraphs of fictional biography: training, early interface work, five years at a communications firm, opening a studio, and today's one-person brand-plus-website practice, working in two languages by video call. Links for a complete resume and "More about me" close the section. The emphasised-words treatment is important: it should read like a highlighted manifesto, not plain body text.

## §9 Testimonials

Headline "Kind words" with the line "Sixteen reviews from clients and agency teams. Read them where they were written, or leave yours." Links to review profiles use .example addresses. Three short pull-quotes appear first in large type, then a masonry-like grid of testimonial cards on the lightest paper, each with a quote, a fictional name, and a role such as "Founder at a translation studio", "Marketing director at a motorsport federation", or "Owner of a honey producer". Long quotes truncate with a "Read more" expansion. A "Show more reviews (10)" button reveals the remaining cards. Quotes should praise quality, interactivity of prototypes, professionalism, deadlines, and fair pricing, all in fictional wording you compose in that spirit. Cards enter with a fade-and-rise as they scroll into view.

## §10 FAQ

Headline "Your questions answered." A side card shows the designer's name, "Replies within one working day", and a "Still not sure? Book a free discovery call" prompt with a "Pick a time" button. The accordion lists about twelve questions with detailed answers: cost and fixed pricing with a 50/50 payment split; deadlines and typical durations; what happens after the first call; whether an existing site and logo mean starting from scratch; what the site is built on and whether the client can update it; search readiness; ownership of files and rights; experience with similar businesses; why one designer for brand and website; why a freelancer instead of an agency; working with clients abroad; and bringing the designer into an agency project. Only one answer opens at a time; the plus marker rotates as it opens, and height animates smoothly. Answers are practical and specific, mentioning written proposals, keeping existing URLs on redesigns, handover training, and thirty days of support.

## §11 Trusted-by strip and closing band

A mono label "Trusted by brands, firms and agencies" precedes a slow logo marquee of fictional wordmarks set in the display and mono faces at low opacity, looping in 59000ms linear. Then the closing band, on ink, carries the giant headline "Let's design incredible work together." with the verb cycling through design, build, and create on a 9000ms loop, beside a slowly rotating circular badge of text reading "Book a call ✱ Alderport — worldwide ✱" completing one rotation in 22000ms linear. Supporting mono lines: "30-minute call · free" and "I reply within one working day". Buttons: "Book a call", an email button showing hello@marlovance.example that copies the address and confirms with "Email copied", and a "Call me" link. The footer below lists columns — Based in Alderport; Work, Services, Website audit, Templates, Components, Template setup, Wallpapers, About; two award mentions with years; a newsletter line "Brand, web and what actually sells. Once a month." with an email field and a privacy acceptance checkbox; legal links; the "Pause motion" control; and a copyright line with the fictional name and year. A floating contact pill may appear after scrolling, offering "Contact" and "Book a call".

## §12 Quote dialog

The Contact buttons open a dialog titled "Request a quote" with the line "Fill out the form below or book a call." Fields: Name (required), Email (required), a message textarea labelled "Send a message or describe your project (optional)", a budget select with fictional ranges "Up to $3,000", "$3,000 – $6,000", "$6,000 – $9,000", "More than $9,000", "Not sure yet", and a required privacy acceptance checkbox. The submit button reads "Send message" and its label scrambles through random glyphs on hover before settling, a small terminal-like effect. The dialog traps focus, closes on Escape and on backdrop click, and returns focus to the button that opened it. Submitting shows an inline confirmation; it never navigates away.

## §8A Motion Table

Evidence priority was rendered behaviour first, then measured style values, then script timing literals. Durations below are the observed values; anything not observed is marked not recorded and must not be invented.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Page load / loop | Availability dot | Blink to 25% opacity at midpoint, stepped | 1600ms, infinite |
| Page load / loop | Availability dot halo | Pulse: fade out while scaling to 2.4 | 2000ms, infinite |
| Page load / loop | Hero verb roller | Vertical cycle through three verbs with holds | 10000ms, infinite |
| Page load / loop | Service marquee track | Translate to -50% for seamless loop | 34000ms linear, infinite |
| Page load / loop | Sector marquee track | Translate from -50% back to 0 | 40000ms linear, infinite |
| Scroll into view | Trusted-by logo track | Translate to -50% | 59000ms linear, infinite |
| Page load / loop | Closing verb roller | Vertical cycle through three verbs | 9000ms, infinite |
| Page load / loop | Circular badge | Full 360 degree rotation | 22000ms linear, infinite |
| Scroll into view | Section content blocks | Fade in while rising 16px | 600ms–700ms |
| Scroll into view | Testimonial cards | Fade and rise | 800ms |
| Hover | Links and nav items | Colour change | 300ms–350ms |
| Hover | Buttons and chips | Background, border, and text colour change | 300ms–400ms |
| Hover | Work cards and placeholders | Transform lift / scale | 450ms–600ms |
| Hover | Portrait placeholder | Monochrome to colour treatment shift | 500ms |
| Click | Filter chips | Cards fade out, then fade and rise in | 240ms out, 700ms in |
| Click | FAQ accordion | Height and marker rotation | 450ms |
| Hover / focus | Header dropdowns | Panel fade and rise after a short intent delay | 80ms delay, 240ms close delay |
| Interval | Hero testimonial rotator | Crossfade to next quote | 6500ms interval |
| Hover | Submit button label | Glyph scramble settling to final text | 900ms |
| Page transition | Route change | Fade / rise / sink of page shell | 350ms–750ms |
| Scroll | Header state change after 40px | Background and border settle | 350ms |
| — | Cursor follower or magnetic buttons | Not observed | not recorded |
| — | Parallax scrolling layers | Not observed | not recorded |

Easing character: entrances use a strong ease-out curve equivalent to cubic-bezier(0.16, 1, 0.3, 1); interface moves use cubic-bezier(0.43, 0.195, 0.02, 1); symmetric moves use cubic-bezier(0.77, 0, 0.175, 1); marquees and the rotating badge are linear. A spring-like overshoot curve, cubic-bezier(0.34, 1.56, 0.64, 1), is reserved for small pill and toggle settles.

## Responsive

Desktop layout was verified at 1440×900 and phone layout at 390×844; intermediate widths were not individually verified, so interpolate sensibly between the breakpoints named here. Measured breakpoints cluster near 1260px, 1100px, 1080px, 940px, and 760px, with small-phone adjustments near 389px, 359px, 345px, and 340px. At phone width: the header shrinks to about 64px with a Menu button; the hero headline remains huge but wraps within the viewport; the portrait placeholder moves below the calls to action; filter chips wrap or scroll horizontally without breaking the counter; work cards stack in one column; pillar rows stack with the placeholder first; audit price cards stack; the about columns stack with career list above the manifesto; testimonial cards stack; the FAQ side card moves above the accordion; footer columns stack. Touch targets stay at least 44px tall, hover-only treatments must have tap or focus equivalents, and no content may be hidden solely because animation has not run.

## What does not exist

There is no shopping cart or checkout on this page, no blog index, no search box, no account or login area, no live chat, no cookie or consent banner, no video hero, no cursor follower, and no parallax background. Template and component listings are navigation links only; do not build product pages for them. The language switcher is present as a control, but only this English page is specified. Award mentions are footer text links, not a separate awards section.

## Build

Build a single self-contained page with semantic landmarks: header, main with labelled sections, and footer. Use CSS custom properties for the seven palette values, the three type roles, fluid type sizes with clamp, side padding, and the easing curves. Implement marquees with duplicated tracks and transform animation; implement verb rollers with a clipped column translating in steps; implement filtering, accordion, dropdowns, mobile menu, theme toggle, pause-motion control, email copy confirmation, and the quote dialog with small vanilla scripts. Entrance animations should trigger once when elements enter the viewport, using an intersection observer, and must leave content visible if scripting fails. Placeholder boxes get a subtle hatched or tinted fill derived from the palette, a hairline border, and a centred mono label. Keep the total effect quiet and precise: the drama comes from scale and typography, not from decoration.

## Verify

Check the finished page against this list before calling it done. Header shows wordmark, navigation with two working dropdowns, availability pill with blinking dot, language switcher, and Contact button. Hero headline is condensed uppercase with a cycling verb, lead paragraph, two calls to action, labelled portrait placeholder with both figure captions, and a rotating quote. Both marquee bands loop seamlessly in opposite directions at the specified durations and pause with the footer control. Work filters update the grid and counter, concepts are tagged, and the under-NDA block is present. Three pillars, the four-part audit with two price cards, about with expandable career and biography, testimonials with show-more, a twelve-question accordion, the trusted-by strip, the closing band with cycling verb and rotating badge, the full footer, and the quote dialog all render with fictional copy only. Only the seven specified hex values appear. At 390×844 nothing scrolls horizontally, the menu opens and closes, and every control is keyboard reachable with visible focus. With reduced motion enabled, all loops stop and all content is visible. No cookie banner, no real names, no real addresses, and no non-.example links appear anywhere.
