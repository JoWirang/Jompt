---
title: Mara Voss Portfolio — Trusted Clarity for Founders
sourceUrl: https://danielsun.space
siteType: Portfolio
author: tole
tags: portfolio, web-design, branding, saas, minimal
---

# Mara Voss Portfolio — Trusted Clarity for Founders

## Role

You are a senior front-end designer-developer building a one-page personal portfolio for a fictional independent web and brand designer, Mara Voss, who works with early-stage technology founders. Recreate the layout, hierarchy, spacing rhythm, and interaction character described below as a faithful structural replica, using only the fictional names, project titles, and copy supplied here.

## Goal

The page should convince a founder, within one scroll, that this designer brings calm, trusted clarity to a product's web and brand presence. It opens with a large personal greeting and a single call to action, proves the claim with a grid of seven project cards and a row of client logos, explains four services in plain language, and closes with an invitation to collaborate plus social links. Everything feels light, airy, and precise, with generous white space and restrained monochrome styling.

## Rules

- Use only the fictional copy in this specification; do not invent real client names, real people, or real company logos.
- Media are labelled placeholder boxes describing what each image shows; do not hotlink external imagery.
- Contact links use `.example` addresses only, for example `hello@maravoss.example` and `https://social.example/maravoss`.
- Do not add a cookie banner, consent dialog, newsletter popup, pricing table, testimonial carousel, blog, or any section not listed here.
- Keep the palette monochrome and measured; do not introduce a saturated brand colour.
- Motion must stay subtle and must respect reduced-motion preferences.

# Replica Specification

## §1 Palette and type

Measured palette, homepage only: page white `#FFFFFF`, ink black `#000000`, soft charcoal `#303030` used for dark chips and secondary panels, pale grey `#F5F5F5` used in very subtle diagonal gradients on cards, border grey `#CCCCCC` for hairline dividers and card outlines, and near-white `#F7F7F7` as a secondary card wash. Translucent black shadows and overlays sit over the white ground; there is no saturated accent colour in the design itself.

Typography is a four-voice system. Display lines use an elegant, high-contrast serif with tight letter-spacing, set very large for the hero greeting and section headlines. Body and interface text use a tight, neutral grotesque sans-serif at comfortable reading sizes with roughly 24–26px line-height for paragraphs. Small labels, tags, and metadata use a clean monospace voice, often uppercase or small. Occasional handwritten script annotations add a personal, notebook-like aside next to headings and cards. Headings are black on white, body copy is charcoal, and metadata is mid-grey.

## §2 Header navigation

A slim, quiet header sits at the top on white. On the left is the designer's wordmark, "Mara Voss", in the sans voice. On the right are two text links, "Works" and "Story", followed by a dark pill-shaped button reading "Let's chat" that links to `hello@maravoss.example`. The header has no heavy background, border, or shadow; it simply floats over the white page with comfortable horizontal padding aligned to the content column below.

## §3 Hero greeting

The hero is a large typographic statement, left-aligned in a wide content column. The headline reads, in fictionalised form: "Hey! I'm Mara Voss, a designer who brings trusted clarity into your web and brand experiences." Individual letters and words are set as separate spans so they can reveal in sequence, mixing the serif display voice with sans words for a playful editorial contrast. Beneath the headline is a dark pill button, "Start a project with me", linking to `hello@maravoss.example`. Below that, a short supporting line reads: "6+ years designing for tech founders. Seed to Series C, across fintech, dev tools, and Web3." A small handwritten annotation may sit near the headline. The hero contains no photograph; type itself is the visual.

## §4 Selected works grid

Directly after the hero is a grid of project cards, each card a large rounded rectangle with a 16px corner radius, a hairline border, and a labelled placeholder box for the project visual. Under or over each visual sit the project name in the sans voice and two or three small monospace tags describing the work. The seven fictional projects, in order, are: "Northbeam" (Web design, Marketing), "Kindlework" (Branding, Web design, Development), "Tomas Hale" (Web design, Development), "Ledgerly" (Branding, Platform design), "Dune Pay" (Branding, Platform design), "Chainfield" (Branding, Platform design), and "Garnet Card" (Branding, Web design, Development). Placeholder descriptions should evoke laptop product shots, playful illustrations, logo-on-dark brand boards, tablet-in-hands scenes, and payment-card photography respectively, without naming any real product. A final muted card reads "More projects coming soon". Cards sit on white or the pale grey diagonal gradient wash, with soft translucent shadows.

## §5 Companies helped

Below the works grid, a quiet strip headed "Companies I helped:" presents a row of fictional client wordmarks as labelled placeholder boxes, for example "Northbeam", "Fernbank", "Chainfield", and "Dune Pay", repeated as a slow marquee-style row in muted grey. The logos are small, monochrome, and evenly spaced, acting as social proof rather than a visual centrepiece. No statistics, quotes, or investor names accompany this strip.

## §6 Services

A large serif-and-sans headline reads: "Everything your product needs to be taken seriously." Under it are four service blocks, each with a title and a short paragraph. "Web design" — starting from scratch, defining the goals the site must achieve, then shaping structure, navigation, and every interface element around them. "Development" — building what was designed in a modern site builder, down to the smallest interactions that make a site feel alive without pulling focus. "Brand identity" — from logo and type to colours, patterns, and graphics, delivered as one handoff the team can actually follow. "Illustration" — custom icons, product visuals, and isometric scenes made only for this product, as the fastest way to explain it and make people feel something. The blocks are separated by hairlines, with generous vertical padding and no icons required beyond small placeholder marks.

## §7 Closing and footer

The closing section carries another large headline: "Pushing my limits through curiosity." Beneath it, a status line reads "Currently open to collaborations", followed by the email address `hello@maravoss.example` set prominently, and a "Connect on socials" group of six small circular icon links pointing to `https://social.example/maravoss` placeholders, labelled for short-form video, photo, professional, text, pinboard, and design-community networks. The footer repeats the wordmark "Mara Voss" with "Works" and "Story" links, closing the page as quietly as it opened.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / scroll into view | Hero headline letters, words, and reveal elements | Staggered fade-and-rise reveal of individual spans and blocks | 1200ms, delays 0ms / 100ms / 200ms / 300ms on desktop and up to 500ms on mobile | Custom linear() easing curve | CDP re-capture 26 Dec 2026: dominant measured WebAnimation (344 desktop / 337 mobile events at 1200ms) |
| Page load / scroll into view | Longer reveal elements | Slower fade-and-rise reveal | 2000ms, mostly 200ms delay | linear / custom linear() | CDP re-capture: 54 events at 2000ms in each viewport |
| Page load / scroll into view | Reveal element pairs | Short companion motion alongside the longer reveals | 100ms / 200ms / 300ms, 0ms delay | linear | CDP re-capture: repeated paired short WebAnimations in both viewports |
| Scroll into view | Section headlines and cards | Fade in as they enter the viewport | 400ms | ease | CDP re-capture: 12 opacity CSSTransitions at 400ms ease on desktop |
| Hover | Project cards and buttons | Soft opacity / overlay shift | 400ms | ease | Measured opacity transition |
| Page load | Page shell | Gentle fade-in of the whole page | 900ms | ease | CDP re-capture: single html opacity CSSTransition at 900ms ease in each viewport |
| Continuous | Client logo row | Slow horizontal marquee drift | not recorded | not recorded | Repeated logo sequence observed; timing not recorded |
| Hover | Social icon links | Subtle opacity change | not recorded | not recorded | not recorded |

## Responsive

The layout is a single centred content column with wide side padding on desktop. The works grid uses multiple columns on wide screens and collapses toward a single stacked column on narrow screens, with cards keeping their 16px radius and tags wrapping beneath titles. The hero headline scales down while keeping its mixed serif/sans character, the header keeps wordmark, links, and pill button on one line where space allows, and the services blocks stack vertically. Exact breakpoint widths were not recorded, so choose sensible breakpoints that preserve the hierarchy rather than inventing precise values; verify at a wide desktop width and a narrow phone width.

## What does not exist

There is no pricing section, no testimonial quotes, no statistics band, no blog or article list, no contact form (contact is by email link only), no newsletter signup, no dark-mode toggle, no search, and no cookie or consent banner. There are no real client logos, real project screenshots, or real social profiles; every visual is a labelled placeholder and every link is an `.example` address.

## Build

Build a single static page with semantic landmarks: header, main, and footer. Use CSS custom properties for the six measured colours, a fluid type scale for the hero and section headlines, and a responsive grid for the works cards. Split the hero headline into word and letter spans for the staggered reveal, implement the measured 400ms ease opacity transitions for cards and scroll reveals, the 900ms ease page fade, and a CSS marquee for the logo row. Add visible focus states, alt-equivalent labels on placeholder boxes, and a reduced-motion media query that disables the marquee and reveals.

## Verify

Check that the header, hero, seven project cards plus the "More projects coming soon" card, logo strip, four services, closing headline, email, six social links, and footer all appear in order; that only the measured monochrome palette and the four type voices are used; that every link is an `.example` address; that no banner, form, pricing, or testimonial section exists; that the 400ms and 900ms ease opacity transitions are present; and that the page remains readable and uncluttered at both wide desktop and narrow phone widths.
