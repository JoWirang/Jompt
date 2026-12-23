---
title: Screenpattern Library
sourceUrl: https://www.pttrns.com
siteType: Landing Page
author: tole
tags: design-library, mobile-ui, inspiration, free-account, patterns
---

# Screenpattern Library

## Role
You are a front-end developer building a faithful single-page replica of a free mobile interface design-pattern library landing page. Recreate the layout, hierarchy, spacing rhythm, and restrained motion described below using original fictional copy and labelled placeholder media. Do not copy any real brand name, logo artwork, screenshot, or proprietary text.

## Goal
The page persuades interface designers to create a free account. It opens with a direct promise about staying current and becoming a better interface designer, explains that full access is now free, lists three benefits, adds community-scale social proof, and closes with a single free-account card and a compact footer. Every call to action points to a fictional sign-up destination such as https://signup.screenpattern.example or a mail link such as hello@screenpattern.example.

## Rules
- Use only the fictional brand Screenpattern Library in visible copy.
- Media must be labelled placeholder boxes, for example "Placeholder: collage of mobile app screens" or "Placeholder: designer community portraits". Never hotlink real screenshots.
- Do not add a cookie or consent banner, a chat widget, a newsletter pop-up, paid pricing tiers, testimonials with named people, or a search-results interface.
- Keep the page light, airy, and text-led; the design relies on white space, one violet-blue accent, and small grey supporting text rather than decoration.
- Buttons are compact with modest corner rounding; avoid pill shapes except for tiny badges.
- All links are fictional .example destinations. Form fields, if shown in the login dialog, must not submit anywhere real.

# Replica Specification

## §1 Palette and type
Measured colours, maximum seven: page white #ffffff, primary violet #5b53ff, supporting blue #296bef, near-black text #111111, soft dark grey #313131, muted grey #999999, and pale panel grey #f4f4f4. Use violet for the main sign-up button and small highlights, blue sparingly for links or secondary accents, near-black for headings, soft dark grey for body copy, and muted grey for captions and footer text.

Typography is a clean geometric-humanist sans-serif throughout: headings feel rounded, confident, and slightly geometric with tight line-height; body text is a neutral humanist sans at a comfortable reading size. Measured text sizes cluster around 14px, 15px, 16px, 18px, 20px, and 25px, with larger display headings above that range. Navigation and captions sit at the small end, benefit-card titles around 20px, section headings larger and bold, and the hero headline is the largest text on the page. Corner radii measured in the stylesheet are mostly 3px, 4px, 5px, and 10px, with fully round 50% used only for circular icon or avatar elements.

## Header
A slim white header spans the top. On the left sits a simple fictional wordmark placeholder. Centre or right navigation carries short category links such as Free access, Blog, Technologies, Troubleshoot, How To, Design, and Software, followed by a search icon button and a Log in link. A violet sign-up button may appear at the far right on wide screens. The header is quiet: small dark text, generous horizontal padding, and a hairline separation from the hero. On mobile the category links collapse behind a hamburger control whose three lines are drawn as thin strokes.

## Hero
The hero is centred or left-aligned within a wide container, with a large bold headline along the lines of "Stay ahead of the curve and become a better interface designer." Beneath it, a short paragraph explains that the library is now completely free: create an account for full access to thousands of curated mobile design patterns, online advice, and a community of designers worldwide. A single violet "Sign up free" button follows. Below or beside the copy, place a labelled placeholder box representing a collage of mobile app interface screens. Keep the hero uncluttered, with no background photograph, gradient wash, or decorative shapes beyond the placeholder collage.

## Social proof strip
Directly under the hero, a small centred line reads along the lines of "Used daily by individuals, teams, and companies of all sizes." It is set in muted grey at caption size, acting as a quiet divider before the benefits. Do not invent company logos; if logo placeholders are used, label each one "Placeholder: company logo" in pale grey boxes.

## What you get
A section heading "What you get" introduces three benefit blocks in a row on desktop, stacking on mobile. The first, "UX and UI Patterns", explains learning industry best practices that can be applied to an app for the best possible user experience. The second, "App database", describes saving research time with a curated collection of in-production app interfaces and screenshots. The third, "Favorites and Collections", describes staying organised by storing research and inspirational finds as favourites or in project collections. Each block has a small icon placeholder, a bold title near 20px, and two or three lines of grey body text. Cards, if boxed at all, use white or pale grey #f4f4f4 fills with 4px to 10px radius and no heavy shadow.

## Community and inspiration
A wider text section states that this is where strong designers go for inspiration and community, noting that tens of thousands of designers trust the library as a top source for production interface research. Supporting copy promises improved ideation and concept generation while saving research time, and repeats that joining is free for designers across the globe. A labelled placeholder box for community or workspace imagery may sit beside this copy. Keep the tone factual; do not add star ratings, review quotes, or named testimonials.

## Free account card
Near the bottom, a prominent heading announces that the library is now completely free, with supporting copy inviting visitors to create an account for full access to everything, with no card, no trial, and no upgrade. Below it sits one centred account card labelled as a free account at $0. Its bullet list states: completely free, no credit card required, full access to everything with thousands of patterns and counting, save favourites for future reference, and nothing held back with no trial or upgrade. A violet button invites the visitor to create a free account. There is exactly one card; do not add monthly or annual tiers beside it.

## Footer and login
The footer is minimal: the fictional wordmark, links for Contact, Support, Privacy and Terms, a social link, a disclaimer link, and a newsletter sign-up link, all in small muted text on white or pale grey. A login dialog exists behind the Log in link with username and password fields, a lost-password link, a remember-me checkbox, and a login button; replicate it only as a simple modal or omit it behind a fictional link, but never wire it to a real service.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load / menu render (mobile) | Three hamburger menu lines | Stroke line draw-in | 1000ms | linear | CDP rendered |
| Hover / state change (mobile) | Header sign-up button | Opacity transition | 400ms | ease | CDP rendered |
| Hover / focus (mobile) | Login button | Border colour and box-shadow transition | 200ms | ease-in-out | CDP rendered |
| Hover (generic controls) | Links and buttons | Colour / opacity transition | 300ms–500ms | ease | CSS measured |
| Scroll reveal | Section blocks | not recorded | not recorded | not recorded | not recorded |
| Desktop load and scroll | Whole page | No animation events recorded | not recorded | not recorded | CDP rendered (none) |

Motion is restrained. Do not add parallax, marquee rows, autoplaying carousels, counters, or scroll-jacking. Any hover feedback should stay within the measured 200ms to 500ms range, and unobserved effects must remain absent rather than invented.

## Responsive
Measured breakpoints cluster around 479px, 567px, 767px, 768px, 1023px, and 1140px. Above roughly 1140px the content sits in a wide centred container. Between tablet and desktop widths the header navigation compresses and the three benefit blocks may wrap. At and below about 767px the category navigation collapses behind the hamburger control, benefit blocks stack vertically, the hero headline steps down, the account card spans the available width with side padding, and footer links wrap into multiple lines. Touch targets for Log in, search, and sign-up remain at least finger height on mobile. The mobile capture showed a much shorter effective page height than desktop, consistent with a login overlay state; the underlying content order remains the same.

## What does not exist
There is no cookie or consent banner to replicate, no dark-mode toggle, no pricing table with paid tiers, no testimonial carousel, no blog article grid on the homepage, no video hero, no chat bubble, and no visible search input until the search control is used. Do not add pattern-category browsing grids, app screenshot galleries with real imagery, or account dashboard elements; this is a marketing landing page only.

## Build
Build a single static page with semantic header, main, section, and footer landmarks. Use CSS custom properties for the seven measured colours, a system geometric-humanist sans stack, and fluid container padding. Placeholder media are bordered pale-grey boxes with centred labels and fixed aspect ratios so layout does not shift. The login dialog, if included, is a simple accessible modal with labelled fields and a close button. Keep JavaScript minimal: mobile menu toggle, optional login modal, and nothing else.

## Verify
Check at 1440x900 and 390x844: header collapses correctly, hero headline and violet sign-up button are visible without overlap, the three benefits align on desktop and stack on mobile, the single $0 card is centred, footer links wrap cleanly, placeholder labels are legible, no real brand words appear outside the source reference, all links use .example destinations, and hover transitions feel within the measured 200ms to 500ms range with no invented scroll animation.
