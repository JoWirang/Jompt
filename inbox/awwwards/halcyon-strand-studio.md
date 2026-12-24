---
title: Halcyon Strand — We Make Rooms Feel Alive
sourceUrl: https://www.mantis.works/
siteType: Agency & Studio
author: tole
tags: experience-studio, horizontal-services, webgl-strands, grey-editorial, hover-video
---

# Halcyon Strand — We Make Rooms Feel Alive

## Role

You are a front-end developer building the one-page home site for Halcyon Strand, a fictional experience studio that designs live events, digital products and brand activations. The page is a grey, editorial, type-led studio homepage with a real-time strand-like WebGL sculpture behind the hero, a row of three featured project cards, an about statement, a horizontally scrolling services band, a why-us trio, client and award logo grids, and a large footer call to action. Every brand, project, client, award, place and line of copy in this prompt is fictional and invented for the build; do not substitute real organisations anywhere.

## Goal

A visitor should grasp within one screen that this studio sells feeling, not deliverables: an oversized headline, a short positioning sentence, three project cards already visible at the fold, and motion everywhere — film grain, a breathing strand sculpture, hover videos, rolling link text and a sideways services journey. The only conversions are copying the studio email address and following the project and social links, which exist as labelled destinations only in this build.

## Rules

- One page only. Project, work-index and social destinations are labelled links; do not build those pages.
- No cookie banner, consent popup, newsletter form, chat widget or modal of any kind.
- All imagery and video are labelled placeholder boxes or muted looping placeholder clips with descriptive labels; no real photography, logos or footage.
- The email control copies the address to the clipboard and swaps its label to a confirmation; it never opens a mail client form.
- Respect reduced-motion preferences: the grain animation stops and scroll-driven movement is minimised.
- Add nothing beyond this specification: no pricing, no team grid, no testimonials, no blog, no search.

# Replica Specification

## §1 Palette and type

The default theme is light grey: page ground `#bdbdbd`, ink `#252525`, muted text `#696969`, card surface `#cfcfcf`, and a single electric accent `#0f0` reserved for the big email button in the footer. A dark theme token set also exists — ground `#000`, text `#fff`, with the same accent — and the WebGL scenes read the active theme so tokens and sculpture agree from first paint; ship the light theme as the default and keep the dark tokens defined. Corners are barely rounded (about 4px) on cards and media. Type pairs a tight, grotesque display sans (medium weight, slightly negative tracking, very large fluid sizes for the hero and section headlines) with a monospace for body copy, labels, tags and navigation. Headlines are sentence case with full stops; small labels are mono. Layout uses a fluid container with wide side gutters and a three-column grid rhythm that most sections align to.

## Fixed navigation and grain

A fixed top bar spans the width in three zones: wordmark at the left, two centre links ("Our Work", "Our Services"), and at the right a city name with a live ticking clock ("Port Sable — 14:02:11") beside a "Contact Us" button that copies the email. The bar blends with the page using difference blending so it inverts over imagery, and it slides in or out on scroll direction. Every link label is duplicated in a stacked pair that rolls vertically on hover. Over the whole page sits a fixed, pointer-transparent film-grain layer, twice the viewport in each dimension, jittering in small steps; it never intercepts clicks. A brief loader overlay covers the first paint and staggers the hero text and project cards in once the sculpture is ready.

## Hero

The hero fills the first viewport. Bottom-aligned on a three-column grid: a huge two-column headline, "We make rooms feel alive.", and a narrower right column with the positioning sentence, "Halcyon Strand is an experience studio specialising in live, digital and brand activations." Behind and around the type floats the strand sculpture: a WebGL form of fine luminous threads, half-transparent, that tilts and rotates gently with scroll and leans away from the cursor. It is decorative and pointer-transparent; if WebGL is unavailable, leave the grey ground empty rather than substituting an image.

## Featured work row

Directly under the hero, three project cards sit in a row, each a rounded media panel with a title and two pill tags beneath: "Lumen Fair '26 — Live / Event Production", "Orbit Dev Summit '26 — Live / Conference", and "Northwind Cloud: Find Your Signal — Product Design / Web Design". Each card shows a still placeholder image that crossfades from a blurred version to a sharp one on load; on hover a muted looping placeholder video fades in over the still, and the hovered card gains a soft glow while its siblings dim slightly. Cards are links to labelled project destinations only.

## About statement

A section headed "We're Halcyon Strand." with a short manifesto in three beats: a fictional harbour-city studio designing ambitious experiences for ambitious brands; a belief that every great experience has a heartbeat found in the energy of a room; and a closing line about designing for the nervous system. An autoplaying muted looping placeholder reel sits beside or beneath the text, again arriving through the blur-to-sharp crossfade.

## Services horizontal band

On desktop this section pins to the viewport and translates sideways as the visitor scrolls vertically. It opens with an intro panel, "Here's what we can offer your team.", beside a wide placeholder image, then four service panels in sequence: "Best in class Live", "Integrated Digital", "Holistic Branding" and "Foundational Strategy". Each panel carries two or three sentences of fictional copy, its own small strand-sculpture canvas, and a "Related Services" list of eight to ten mono rows, each row ending in a right-arrow glyph (for example Spatial Design, Interactive Installations, Creative Technology, Event Production, Brand Activations). On smaller screens the pin and sideways travel are removed and the panels stack vertically.

## Why work with us

A headline "So why work with us?" above three columns: "Collaborative by design", "Creative — sharpened" and "Vision & craft", each with two short fictional paragraphs about working sessions, small senior teams and two decades of combined practice. Plain text on the grey ground; no cards, no icons.

## Clients and awards

Two logo-grid sections. First, "We've created experiences for the world's most impactful brands." above a five-column grid of fifteen surface-coloured cells, each holding a centred fictional wordmark placeholder label (invent neutral names such as Vireo, Alto, Brisk). Second, "The industry has taken note." above seven taller award cells, each with a fictional award-body label at the top and a large count numeral at the bottom (for example 24, 11, 10, 10, 6, 4, 1), followed by a short "Including" list of four fictional honours. Cells stagger in as they enter the viewport.

## Footer call to action

The footer is tall, with its own strand-sculpture canvas behind it. A headline reads "Let's build your next live project together." beside a full-width accent button labelled "Email Us" that copies hello@halcyon-strand.example and confirms with "Email Copied". Below are two rolling social links (labelled placeholders), an "Up Next" teaser linking to the second project card's destination, and a giant wordmark spanning two columns at the very bottom, flipping or settling into place as the footer arrives.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Always | Film-grain overlay | Jittering translate steps, infinite loop | 1000ms | steps(2, end) | Rendered capture, desktop |
| Image load | Card and reel stills | Blurred placeholder and sharp image crossfade opacity | 400ms | ease-out | Rendered capture, desktop |
| Scroll direction change | Fixed navigation bar | Transform slide in/out | 600ms | cubic-bezier(.76, 0, .24, 1) | Rendered capture, desktop |
| Card hover | Project card video | Opacity fade in over still | 400ms | ease | Rendered capture, desktop |
| Link hover | Duplicated link label pair | Vertical roll to the second copy | 400ms | cubic-bezier(.76, 0, .24, 1) | Measured stylesheet |
| Theme or colour state change | Page surfaces and text | Background and colour crossfade | 400ms | ease-out | Measured stylesheet |
| General UI transitions | Panels and overlays | Opacity/transform, standard token | 800ms | cubic-bezier(.84, 0, .16, 1) | Measured stylesheet |
| General UI transitions, fast token | Panels and overlays | Opacity/transform, fast token | 600ms | cubic-bezier(.84, 0, .16, 1) | Measured stylesheet |
| Page load | Loader, hero text, project cards | Staggered reveal once sculpture ready | not recorded | not recorded | Observed structure only |
| Scroll and cursor | Hero and service strand sculptures | Tilt, rotation, cursor avoidance | not recorded | not recorded | Observed structure only |
| Vertical scroll | Services band | Pinned horizontal translation | not recorded | not recorded | Observed structure only |
| Scroll into view | Headlines, descriptions, logo cells | Reveal and stagger | not recorded | not recorded | Observed structure only |
| Footer arrival | Giant wordmark | Flip/settle into place | not recorded | not recorded | Observed structure only |

Smooth scrolling is eased throughout the page; its exact parameters were not recorded. Under reduced-motion preferences the grain animation is disabled entirely.

## Responsive

Desktop evidence was captured at 1440×900; the mobile capture did not complete, so mobile behaviour below is taken from the measured stylesheet breakpoints rather than rendered observation, and exact mobile motion timings are not recorded. Breakpoints step the fluid container through tablet and phone widths. At and below roughly 1023px the navigation collapses to wordmark plus contact, the hero stacks with the headline above the positioning sentence, project cards become full-width rows with wide shallow media, the services band unpins into a vertical stack, client cells drop to three then two columns, award cells to three then two, and the footer becomes a single column with the giant wordmark last. The grain tile shrinks and its loop slows on small screens.

## What does not exist

No cookie or consent banner, no popup, no newsletter or contact form, no pricing, no team or testimonial sections, no blog, no search, no account area, no built project or work-index pages, and no real logos, photography or footage — placeholders only.

## Build

Build a single static page with a small amount of JavaScript: smooth scrolling, the live clock, copy-to-clipboard email buttons with label swap, hover-video play/pause on the three cards, scroll-direction navigation show/hide, intersection-based reveals, the pinned horizontal services band on desktop only, and a lightweight WebGL or canvas strand sculpture for hero, services and footer that degrades to empty ground without WebGL. Define light and dark theme tokens up front and have the sculpture read the active theme. Use placeholder boxes with visible labels for every image, video and logo cell.

## Verify

Check that the hero headline and three cards are visible in the first viewport at desktop size; the grain jitters without blocking clicks; the clock ticks every second; hovering a card fades its video in and glows it while siblings dim; link labels roll on hover; the services band travels sideways only on desktop and stacks below the tablet breakpoint; both email buttons copy hello@halcyon-strand.example and show the confirmation label; reduced-motion stops the grain; and no banner, popup or form appears anywhere.
