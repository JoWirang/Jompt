---
title: Veldt & Volt — Interactive Design Studio
sourceUrl: https://cappen.com/
siteType: Agency & Studio
author: tole
tags: agency, immersive, portfolio, motion, editorial
---

# Veldt & Volt — Interactive Design Studio

## Role

You are a front-end developer building a single-page homepage for Veldt & Volt, a fictional interactive design studio. The page is a long, cinematic scroll: a brief preloader, a full-viewport hero with an enormous stacked headline over a moving visual scene, a featured-work sequence, a long archive list of projects, a manifesto and services block, a client wall, an awards ledger, a conversational contact form, and a footer. Every brand, person, project, place, price, and line of copy in this specification is fictional and invented for the build. Every image, video, and canvas scene is a labelled placeholder box; fetch no real photography or footage.

## Goal

Recreate the feeling of a confident, award-chasing studio homepage: near-black and off-white grounds alternating, gigantic tight-tracked type, small monospace labels, hairline outlines, and motion that is quick, eased, and physical — words flipping up in 3D, icons wiping in with a clip, circles scaling with a slight overshoot. Success means the hierarchy reads instantly at any scroll position, the work list feels like an editorial index rather than a card grid, and nothing on the page looks like a generic template.

## Rules

- Build one page only. Navigation destinations (Work, About, Updates, Start a Project) are labelled links; do not build those pages.
- All copy is the fictional copy given here. Invent no real brands, people, places, or awards, and add no sections beyond this specification.
- Media is always a labelled placeholder box (for example "Placeholder: hero scene, looping abstract 3D forms") with a small corner radius and object-cover behaviour.
- No cookie banner, consent dialog, marketing popup, newsletter modal, or chat widget of any kind.
- The contact form is front-end only: it steps through questions and shows a thank-you state; it sends nothing anywhere. The only email shown is hello@veldtvolt.example.
- Respect prefers-reduced-motion: with it set, text appears in place and transitions are effectively instant.

# Replica Specification

## §1 Palette and type

Measured palette, three colours only: off-white #fcfcfc (page ground and light text), pure black #000 (dark grounds and dark text), and outline grey #2b2b2b (hairlines and borders on dark). Everything else is described, not sampled: project placeholder boxes carry their own muted, saturated, or pastel fills per project so the index feels colourful against the monochrome frame; body copy on dark is off-white at reduced opacity; there is no single brand accent colour — colour arrives through the work itself.

Type is a four-voice system, described by character only. Display: a heavy, tight, neo-grotesque sans at black weight, uppercase, line-height near 0.9, used for the hero headline, section titles, and project names. Body: the same grotesque family at regular weight for paragraphs and descriptions. Editorial accent: an ultralight serif, often italic, used sparingly for single emphasised words inside grotesque headlines and for the manifesto. Labels: a light monospace, small, uppercase, letterspaced, for eyebrows, years, service tags, and footer meta. Root size scales fluidly with viewport width so the giant type grows with the screen; global page padding is a slim, constant gutter and corners are barely rounded (a quarter-rem radius).

## Preloader

A fixed full-screen off-white layer in dark text. A row (column on wide screens) of small square placeholder images sits across the frame with 3D perspective; more images appear as the viewport widens. Centred split text flips up word by word: "WARM HEARTS" then "CODE CRAFTERS", with a small centred paragraph on wide screens only: "an independent interactive studio crafting immersive digital experiences for ambitious brands since 2009." A "DISCOVER" label sits near the bottom. The preloader then clears to reveal the hero; do not gate the page behind a click.

## Header

A fixed top bar: wordmark "VELDT&VOLT" at the left, then Work, About, and Updates links, and a "Start a Project" link at the right. Each link pairs its label with a small diagonal-arrow icon inside a circle; on hover the icon wipes in via clip-path and the label shifts. The bar's background colour transitions as sections pass beneath it. On narrow screens the links collapse behind a simple menu button opening a full-screen list of the same four links plus the email address.

## Hero

Full viewport, near-black ground, a labelled placeholder for a looping abstract 3D scene filling the frame behind the type (two stacked canvas layers in spirit: scene plus grain/vignette). The headline is three stacked lines of enormous uppercase grotesque: "SHAPING" / "WHAT'S NEXT" / "FOR TODAY", with one glyph swapped for a small inline icon-like mark inside a word, as a playful detail. Under it, a short split-text line: "an independent interactive studio crafting immersive digital experiences for ambitious brands since 2009." Words and lines enter with the 3D flip described in the motion table. A scroll hint sits at the bottom edge.

## Intro statement

On the off-white ground, a large grotesque statement with serif-italic emphasis words: "We are a collaborative engine for bold ideas, beautiful code, and digital experiences that actually matter." Keep it to roughly three lines on desktop, left-aligned inside the gutter, with generous space above and below.

## Featured work

Eyebrow "Featured Work", then a two-line section title mixing grotesque and serif italic: "Handcrafted Experiences for Brands of All Sizes, Everywhere". Six featured projects follow as large editorial entries, alternating alignment. Each entry: a big placeholder image or video box, service tags in monospace (for example "UX/UI Design", "Front-End Dev"), a one-line outcome headline, the fictional client name in display type, and a "Launch Project" link with the arrow icon. The six fictional entries: Lumen Paints (2026, a scalable customer-first platform for a paint maker), Mara Voss (2020, a scrolling editorial runway for a fashion photographer), BrightLedger (2025, a design translated into a living finance product), Harbor Malls Group (2025, a modular platform for seven shopping centres), NorthPeak Apparel (2019, a heated-jacket companion app with voice control), and PaperMoon Press (2021, an immersive literary portal). Hovering an entry scales its media slightly inside its frame.

## Archive index

A long index of further projects, one row each, hairline-separated: project name in display type, year in monospace, two or three service tags, a two-sentence fictional description, and a "Launch Project" link. Twelve fictional rows spanning 2026 back to 2020: Undercurrent Culture, Pulsewave Publishing, AskBright, StudyNest, Coral Bay Residences, Meridian Partners, Studio 247, Forge Robotics, Verdant Systems, Harbor Today, Alto Motors, and Seabreeze Careers. Rows reveal on scroll; keep the rhythm dense and typographic, not card-like.

## Manifesto and services

Dark ground. A parenthesised headline: "(WARM HEARTS) CODE CRAFTERS". A paragraph with serif-italic accents about pushing digital craft, followed by two short supporting paragraphs. Then three service groups, each a monospace group label over a grotesque list: Digital Experience (Product Development, Websites & Platforms, Mobile Applications, Headless E-commerce); Immersive Experience (Installations & Activations, Brand Strategy, Brand & Visual Identity); Product Design (UX & UI, MVP Definition & Prototyping, Design & Innovation Sprints, Design Systems & Style Guides, 2D & 3D Motion Design).

## Client wall and awards

A line "From every industry, for every scale — the brands we have partnered with", then a typographic wall of about twenty fictional client names in display type at mixed sizes (no logos). Below, "Awards & Recognition" with the statement "To truly stand out, you have to break away from the ordinary", then a ledger of six fictional award bodies, each a row with the body name and its tally in monospace, for example "Site of the Day ×5, Honours ×13". Invent the bodies and tallies; use no real award names.

## Contact

A giant "LET'S TALK IDEAS" headline, a "TO: VELDT & VOLT (HELLO@VELDTVOLT.EXAMPLE)" line, and a conversational stepped form styled like a friendly bot: greeting, then one question at a time — name, email, project type (choice chips: website, mobile app, e-commerce, 2D/3D, product design, immersive experience, brand identity, motion design, installation), budget range (chips: up to 5k, 5k–20k, 20k–50k, 50k–100k, over 100k), and an optional note — each confirmed with an Enter button, ending in a "SEND REQUEST" action and a thank-you message. Front-end only; nothing is transmitted.

## Footer

Dark ground: a playful sign-off line "ROCKING & ROLLING SINCE '2009" in display type, social links as labelled text links (Awards profile, Portfolio profile, Photo feed, Professional network, Studio playlist) pointing at https://social.veldtvolt.example/, the email hello@veldtvolt.example with a copy-on-click affordance, and small monospace legal meta. No newsletter field.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything unobserved is "not recorded" and no duration is invented. Rendered evidence covers one desktop viewport pass; the mobile pass did not complete, so mobile-specific motion is not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / reveal | Split-text words | 3D flip up: rotateX from -90deg with scaleY settle, per-word delay 0–100ms | 500ms | cubic-bezier(0.45, 0, 0.55, 1) |
| Load / reveal | Split-text lines | Same 3D flip, per-line delay 0–100ms | 500ms | cubic-bezier(0.45, 0, 0.55, 1) |
| Reveal | Inline spans | Visibility toggle paired with reveal | 300ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Hover / reveal | Circular icon discs | Scale in | 350ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Hover | Pseudo-element circle fill | Scale with slight overshoot | 500ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Nav link arrow icon | Clip-path wipe in, delay 0–100ms | 500ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Arrow glyph | Translate nudge | 250–350ms | cubic-bezier(0.45, 0, 0.55, 1) / cubic-bezier(0.5, 1, 0.89, 1) |
| Reveal | Media / overlay pseudo-elements | Opacity fade | 650ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Scroll | Header bar | Background-colour shift between sections | 500ms | cubic-bezier(0.5, 1, 0.89, 1) |
| Reveal | Hero video placeholder | Visibility/fade in | 650ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Scroll | Archive rows, client wall, awards ledger | Reveal choreography | not recorded | not recorded |
| Hover | Featured-work media | Inner scale | not recorded | not recorded |
| Step | Contact form question advance | Panel transition | not recorded | not recorded |
| Load | Preloader image strip join/exit | Images gather then clear | not recorded | not recorded |

## Responsive

Rendered evidence is desktop-only (1440×900); the mobile capture pass did not finish, so small-screen behaviour below is inferred from stylesheet breakpoints, not observed. Stylesheet breakpoints sit at 600px and 1025px: below 600px the root type scale steps down, the preloader shows fewer images in a row, and its paragraph hides; from 1025px the preloader turns columnar, its paragraph appears, and type scales with the smaller of viewport width and height. Build accordingly: hero headline stays three stacked lines at every width, featured entries stack full-width on narrow screens, archive rows wrap tags under the name, service groups stack, and the contact chips wrap. Verify at 390×844 and 1440×900.

## What does not exist

No cookie or consent banner, no popup, no newsletter signup, no blog or article pages, no pricing table, no team grid with real people, no map, no search, no account area, no real client logos, and no second built page. The conversational form never sends data. There is no light/dark theme toggle; grounds alternate by section as specified.

## Build

One self-contained page with semantic landmarks (header, main, sections with aria-labels, footer), split-text spans generated by a small script, IntersectionObserver-driven reveals adding the show state, and CSS transitions exactly as tabled. Placeholder boxes are divs with role="img" and descriptive aria-labels. Keep the gutter, hairlines, and quarter-rem radius consistent. The form is a small state machine over the five questions with chip selection and a thank-you end state.

## Verify

Check: preloader clears without a click; hero words flip in at 500ms with the tabled easing; nav arrow icons wipe on hover; header background shifts over light and dark sections; six featured entries and twelve archive rows render with fictional copy only; the form walks all five questions to the thank-you state and sends nothing; no banner or popup appears at any point; layout holds at 390×844 and 1440×900 with no horizontal scroll; reduced-motion shows content in place.
