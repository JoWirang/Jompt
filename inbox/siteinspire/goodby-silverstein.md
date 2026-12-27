---
title: Marlow & Fenwick Partners
sourceUrl: https://goodbysilverstein.com
siteType: Agency & Studio
author: tole
tags: advertising-agency, video-portfolio, oversized-type, dark-editorial, case-films
---

# Marlow & Fenwick Partners

## Role

You are a front-end developer building a one-page homepage for Marlow & Fenwick Partners, a fictional full-service advertising agency. The page is a long, dark, cinematic scroll made almost entirely of full-bleed film stills and enormous uppercase headlines. In order it contains: a fixed transparent header with a centred wordmark and a menu trigger; a full-viewport hero film with a client-and-project caption at the bottom right and a small bouncing scroll-down arrow; one full-width image module; a giant statement heading; then a repeating rhythm of full-width case-film modules alternating with giant headline modules, eight cases in all; and a dark footer with two office addresses, new-business and press contacts, social links and a jobs email.

Add nothing beyond this specification: no services grid, no client-logo wall, no team section, no statistics band, no newsletter form, no search, no chat widget and no cookie or consent banner of any kind. Every link is inert and points to an in-page anchor or an address ending in .example. All film and photography is labelled placeholder media; never hotlink real footage.

## Goal

Recreate the feeling of an agency that lets the work fill the screen: near-black ground, white condensed display type at poster scale, edge-to-edge moving-image placeholders, and almost no explanatory copy. A visitor should understand the agency's claim within one scroll and then simply watch headline after headline roll past.

## Rules

- One page only; the header menu opens an overlay list, it does not navigate to real sub-pages.
- No real brand, client, campaign, person or domain names anywhere; every name below is fictional and must stay fictional.
- Emails and external links use .example only.
- No cookie banner, consent popup, age gate or newsletter modal.
- Media are labelled placeholders with a play affordance where a film belongs; do not embed third-party video players.
- Motion timings come only from the Motion Table; anything marked "not recorded" must be implemented without invented millisecond values, using a plain, restrained default or none.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum: near-black blue-grey `#1e2326` (page ground, hero and footer), white `#fff` (display type and captions), black `#000` (deepest overlays), burnt orange `#f77c46` (the single warm accent, used sparingly for hovers and small marks), pale grey `#efefef` (light panels), mid grey `#7f8082` (secondary footer text), and olive `#a0b234` (rare secondary accent). No other hex values; derive tints with opacity over the near-black ground.

Type has three voices, described rather than named: a condensed, heavy, uppercase display sans for the giant headlines and wordmark, set tight with line-height 1; a clean humanist sans for navigation, captions and footer text; and a monospace for small labels and contact details. Giant headings run about 9.9vw on wide screens, capped near 85px at tablet widths and about 52px on phones, always uppercase, left-aligned, occupying roughly three quarters of the viewport width with a generous left margin. The header wordmark is uppercase, roughly 50–62px on desktop and 29px on mobile, centred. Captions over film are large white sans, about 40px desktop and 24px mobile.

## §2 Fixed header and menu overlay

The header is fixed, full width, transparent over the hero, with padding around 60px sides on desktop and 18px on mobile. The fictional wordmark "MARLOW & FENWICK" sits centred; a menu trigger sits at one side. On scroll the header gains a background and compacts (padding shrinks toward 22px vertical); past the fold it can translate away and return, using the measured header transition in the Motion Table. Opening the menu reveals a full-screen dark overlay listing, in large uppercase type, each item doubled by a smaller duplicate label (a rollover-style pairing): About, Work, Communities, Design, Labs, Studio School, Brand Camp, News, Careers, Academy. Items are inert anchors. The overlay closes with the same trigger; no other chrome appears.

## §3 Hero film

The hero fills the viewport height on the near-black ground. A full-bleed film placeholder (labelled "Hero film placeholder — museum campaign") covers it, with a centred play button image affordance. Bottom right, right-aligned, a two-line caption names a fictional client and project, for example "Northwind Museum / Unhidden Heroines". A small down-arrow icon sits low in the hero and bounces gently forever after a long initial delay (see Motion Table). Nothing else: no headline, no call-to-action button, no scroll percentage.

## §4 Full-width image module

Immediately after the hero, one edge-to-edge still-image placeholder module with no caption and no padding, acting as a visual breath before the statement. Keep it tall (roughly viewport-height on desktop, squarer on mobile) and labelled as a placeholder.

## §5 Statement heading

A centred-flex heading module, minimum height around one viewport width on desktop, holding one giant uppercase statement broken across lines, for example: "WE BELIEVE / CREATIVITY / CAN / SOLVE ANY PROBLEM". Individual words may carry the orange accent. No supporting paragraph, no button.

## §6 Case-film and headline rhythm

The body of the page repeats one rhythm eight times: a full-width film module (some in a wider rectangle crop, most full-bleed), then a giant headline module. Each film placeholder carries a play affordance and a bottom-right two-line caption naming a fictional client and project. Each headline module states the idea in poster type, sometimes with a small client/project caption beneath. Fictional examples in the same register: "THE DINOSAUR FILM WORKS, THANKS TO A TELECOM"; "A MUSEUM REVEALS HISTORY'S UNHIDDEN HEROINES"; "A FAMOUS ACTOR TAKES THE HELM FOR A BUSINESS NETWORK"; "A SNACK HOSTS AN 80s TELETHON FOR A SMALL TOWN"; "A MONSTER FINDS HIS SPARK WITH FIBRE BROADBAND"; "INSTEAD OF A SPOKESPERSON, A CRISP BRAND HIRED A SPOKESHAND"; "A SURREALIST FILM, 100% MACHINE-GENERATED, BRINGING AN UNMADE VISION TO LIFE"; "99% OF PEOPLE EAT CRISPS WITH THEIR DOMINANT HAND." Headlines may use the medium and small size steps (about 8.85vw and 7.29vw) when the copy is long. A thin video-player bar with a loaded-progress segment may sit at the foot of a playing placeholder; it is decorative in this build.

## §7 Footer

The footer stays on the near-black ground. A large stacked wordmark ("Marlow / Fenwick / & Partners") heads it. Two office blocks follow: "SF — 45 Example Street, San Francisco, CA 94105, Tel: (415) 555-0100" and "NY — 622 Example Avenue, Floor 19, Manhattan, NY 10017". Then contact blocks: New Business (a fictional name, Chief Growth Officer, newbusiness@marlowfenwick.example), Public Relations (a fictional name, Head of Communications, press@marlowfenwick.example), Social (Facebook, Instagram, Twitter as inert .example links), and Jobs (jobs@marlowfenwick.example). Secondary text uses the mid grey; headings stay white. No copyright wall, no sitemap columns beyond these blocks, no cookie-policy link.

## §8A Motion Table

Only measured timings are given. "CDP" means observed in a rendered capture at 1440×900 and 390×844; "CSS" means read from the homepage stylesheet.

| Trigger | Element | Effect | Duration | Delay / easing | Source |
|---|---|---|---|---|---|
| Page load, then forever | Scroll-down arrow icon | translateY −3px → 3px, alternate, infinite | 1000ms | 3000ms delay, ease-in-out | CDP both viewports |
| Scroll past fold / return | Fixed header | transform (hide/compact) and background-color | 500ms | cubic-bezier(0.5, 0, 0.2, 1) | CDP desktop + mobile; CSS |
| Hover | Text links | color change | 250ms | cubic-bezier(0.5, 0, 0.2, 1) | CDP desktop; CSS |
| Film playing | Player bar | transform slide | 1000ms | not recorded | CDP desktop |
| Film loading | Player loaded segment | width growth | 250ms | not recorded | CDP desktop |
| Hover / state change | Cards, captions, media | transform | 500ms | cubic-bezier(0.5, 0, 0.2, 1) | CSS |
| Hover / state change | Captions, overlays | opacity | 250ms | cubic-bezier(0.5, 0, 0.2, 1) | CSS |
| Menu open/close | Overlay items | not recorded | not recorded | not recorded | — |
| Scroll into view | Giant headings | reveal treatment not recorded | not recorded | not recorded | — |
| Scroll into view | Case films | autoplay behaviour not recorded | not recorded | not recorded | — |

Loading spinners and image-loading fades were observed during capture but are loading artefacts, not page motion; do not replicate a spinner as a design element.

## Responsive

Breakpoints measured in the stylesheet cluster at 659px, 1023px, 1024px and 1600px. At 390×844 the page still renders the same sequence — hero, image, statement, film/headline rhythm, footer — with the header wordmark near 29px, side padding near 18px, hero height near one viewport width, headings near 52px with 40px side padding, and captions near 24px right-aligned. The captured mobile page height was roughly half the desktop height, consistent with squarer film crops. Tablet behaviour between 660px and 1023px uses the capped heading sizes noted in §1. Anything beyond these observed widths is not verified; do not claim additional breakpoints.

## What does not exist

No cookie or consent banner, no age gate, no newsletter or signup form, no search, no filters, no client-logo wall, no services or capabilities grid, no team grid, no statistics, no testimonials, no blog cards on the homepage, no chat widget, no back-to-top button, and no second page. The menu overlay and the footer contact blocks are the only navigation.

## Build

Build a single static page (semantic header, main, section and footer elements) with the modules in the order specified. Use labelled placeholder blocks with fixed aspect ratios for every film and image, a play affordance on film placeholders, and the decorative player bar only where §6 allows it. Implement the menu overlay as a toggled full-screen panel, the header compaction on scroll, and only the Motion Table timings. Keep all copy fictional, all emails and external links on .example, and the palette to the seven measured values.

## Verify

Check at 1440×900 and 390×844: hero fills the first viewport with caption bottom right and the arrow bouncing after its delay; the statement and each case headline render in condensed uppercase poster type without overflow; the film/headline rhythm repeats eight times; the header compacts on scroll with the 500ms transition; link hovers shift colour in 250ms; the menu overlay lists all ten items and closes; the footer shows both offices and all contact blocks with .example addresses; no cookie banner, spinner-as-design, real brand name or non-.example link appears anywhere.
