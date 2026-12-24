---
title: Tandem Field Studio
sourceUrl: https://emelecollab.com/
siteType: Agency & Studio
author: tole
tags: studio-portfolio, project-index, blur-hover, typographic-list, monochrome
---

# Tandem Field Studio

## Role

You are a front-end developer building a one-page portfolio index for Tandem Field, a fictional web design and branding studio working for architects, interior designers and other creative practices. The page is almost entirely typography: a fixed slim header, an enormous centred list of project names, and a small footer line. There is no hero headline, no paragraph of marketing copy and no call-to-action block. The work itself, named at display size, is the whole argument.

## Goal

Recreate the feeling of a studio confident enough to let twenty-seven project names fill the screen. A visitor should understand within seconds that this is a design practice, scan the client list as a poster, switch the index between List, Grid and Gallery presentations, and find one quiet route to make contact. Everything else is restraint: black, white, one grey, and a blur that softens whatever the pointer touches.

## Rules

- Use only the fictional studio name, project names, people and places written in this prompt. Invent no real clients and copy no real brand names.
- Media appears only as labelled placeholder boxes with a short caption inside, never as hot-linked photographs.
- Contact details use `.example` addresses only, for example `hello@tandemfield.example`.
- Do not add a cookie banner, consent dialog, newsletter popup, chat widget or promotional overlay of any kind.
- Keep the page to a single scrollable index. Studio and Lab are labelled links only; do not build extra pages.
- Motion must follow the Motion Table exactly. Anything marked "not recorded" stays still or changes instantly; never invent a duration.

# Replica Specification

## §1 Palette and type

The palette is measured and minimal: near-pure black `#000` for the opening screen and for text on the light ground, white `#fff` for text on black and for the page ground, and a mid grey `#a1a1a1` reserved for secondary labels and placeholder captions. No accent colour is used anywhere; project placeholder boxes are flat grey blocks with their caption centred inside. Type is a clean grotesque sans in two voices: a primary display voice for the giant project names, set uppercase, tightly leaded at roughly 0.8 to 0.9 of the font size, sized fluidly at about one rem plus six viewport-width units so a long name nearly touches both edges; and a smaller secondary voice at about 15px for the header, the opening screen and the footer. Letterforms stay plain and unadorned — no serif, no script, no decorative alternates. Alignment is centred for the project list and left/right anchored for header and footer furniture.

## Opening screen

On load the viewport is a full-height black field. A single small white line sits centred, reading "Tandem Field — Creative Studio", while a small stack of project placeholder boxes gathers in the bottom-right corner, each offset slightly over the last like prints being dealt onto a table. The screen then clears to reveal the index beneath. The exact timing of this sequence was not recorded, so implement it as a brief, simple reveal: show the black field, then fade it away once the page is ready, without adding counters, percentages or progress bars. Never trap the visitor behind it; if anything fails, the index must still appear.

## Header

A fixed header floats over the index with three groups. At the left, the wordmark "Tandem Field". At the right, two links, "Studio" and "Lab", each with comfortable horizontal padding. Centred between them on wide screens are three view switches: "List", "Grid" and "Gallery", with the active view shown slightly softened by a 2px blur while the others stay sharp — an inversion of the usual emphasis, and the signature detail of the page. The header background is transparent; text simply sits over whatever scrolls beneath. All header links share the blur-hover behaviour described in the Motion Table, and the pointer becomes a crosshair over the index area.

## Project index — List view

The body of the page is a centred column of twenty-seven fictional project names, each one a full-width link set at display size, uppercase, one name per line, lines packed so tightly they almost touch. Use these names in this order: 14.2.14.7; Marisol Vane; Petra Lindqvist; Kiln House; Bramble & Co; Northlight Labs; Saffron; Ines Duarte; Fieldnote; The Long Table; Future Practice; Solmar Swim; Tomas Rey Orchestra; June Calloway; Built by Hart; Hybrid Form Lab; Moxie Interiors; Into the Pines; Anders Vale; Studio Vestby; Bruno Salas; Fairway Fit; Forno Lidia; Casa Verde Living; Elena Bruk; Harbor & Pine; and Wren Atelier. The list is long enough to scroll several viewport heights on desktop and far longer on a phone. Hovering a name blurs it — gently on smaller screens, more strongly on large ones — while its neighbours stay sharp, so the eye is pushed to the names around the one being touched. Each link is inert in this build beyond that hover state.

## Project index — Grid and Gallery views

Selecting "Grid" reflows the same twenty-seven projects into a multi-column arrangement of labelled placeholder boxes, each box captioned with its project name beneath or inside it, columns narrowing as the viewport shrinks. Selecting "Gallery" presents the projects as larger placeholder panels, fewer per row, with more breathing room, like plates in a printed portfolio. In both views the names remain the primary text and no descriptions, dates, categories or filter controls are added. Switching views moves the softened-blur active state to the chosen switch. The precise column counts and switch transition were not recorded; choose sensible responsive columns and change views without an invented animation.

## Footer

After the final project name, a modest footer closes the page: at the left the words "Creative Studio", and at the right a single "Email Us" link pointing to `hello@tandemfield.example`. That is all — no address block, no social icons, no copyright line, no back-to-top button. The footer text uses the small secondary type voice and the same blur-hover behaviour as the header links.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover on / off | Header links and wordmark | Filter blur softens, then sharpens | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop |
| Hover on / off | Project name links | Filter blur, stronger on large screens | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop |
| Page load | Black opening screen with centred line and corner placeholder stack | Reveal of the index | not recorded | not recorded | Structure observed; timing not recorded |
| Click | List / Grid / Gallery switches | Index reflows; active switch gains 2px blur | not recorded | not recorded | Structure observed; timing not recorded |
| Scroll | Whole index | Smooth, eased scrolling feel | not recorded | not recorded | Not measured; do not invent values |
| Hover | Footer "Email Us" link | Filter blur softens, then sharpens | not recorded | not recorded | Same link treatment; not separately measured |

No looping animation, marquee, parallax, cursor follower or scroll-triggered reveal was recorded. If it is not in this table, it does not move.

## Responsive

Rendered motion evidence exists for the desktop viewport only; on the small-screen viewport no animation events were recorded, so mobile motion is honestly "not recorded" and the blur hovers should simply not be relied upon there — tapping a name follows the link. Layout still adapts: the display type scales fluidly with viewport width so names keep filling the measure, line-height loosens slightly on narrow screens, the centred view switches remain reachable in the header, and the Grid and Gallery placeholder boxes take a larger share of the width as the screen narrows, reaching near half-width on phones. The project column stays centred at every size and the footer keeps its two ends anchored left and right.

## What does not exist

There is no hero headline or strapline, no about paragraph, no services list, no team section, no testimonials, no pricing, no blog, no search or filtering, no project detail pages in this build, no contact form, no map, no social feed, no newsletter signup and no banner or popup of any kind. Do not add them. The index, its three views, the opening screen, the header and the two-word footer are the entire site.

## Build

Build one self-contained page with semantic landmarks: a header, a main region containing the three view presentations of the same project data, and a footer. Drive List, Grid and Gallery from a single array of the twenty-seven fictional project names so the views can never disagree. Implement the blur hovers as filter transitions using the exact durations and easing in the Motion Table, keep the active view switch blurred at 2px, and make every switch a real button with a visible focus state for keyboard users, since blur alone is not an accessible indicator. Placeholder boxes need an accessible label naming the project they stand for. Respect reduced-motion preferences by removing the blur transitions and the opening reveal.

## Verify

Check that all twenty-seven names appear once per view in the stated order; that hovering a header link blurs it over 300ms and a project name over 150ms with the specified easing; that the active view switch is the blurred one; that the opening screen clears without trapping the page; that no colour beyond black, white and the one grey appears; that the only contact address ends in `.example`; and that on a narrow viewport the names still fill the width, the switches stay tappable, and nothing depends on hover to be understood.
