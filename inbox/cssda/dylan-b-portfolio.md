---
title: Rowan Vale — Brand and Web Designer Portfolio
sourceUrl: https://www.dylan-b.com
siteType: Portfolio
author: tole
tags: portfolio, designer, sticky-projects, invert-cursor, typography
---

# Rowan Vale — Brand and Web Designer Portfolio

## Role

You are a front-end developer recreating a one-page freelance designer portfolio as a single self-contained page. The fictional designer is Rowan Vale, who builds identities and websites for small businesses.

## Goal

Reproduce the reference homepage's structure and feel: a light full-viewport typographic hero with an inverting follower circle, a near-black manifesto section, three full-screen sticky project panels that stack as the visitor scrolls, and a near-black footer. Use only the fictional copy and placeholder boxes specified below.

## Rules

- Fictional person, projects, and copy throughout; do not use any real name, brand, project title, or contact detail from the reference.
- Every link must point to a `.example` domain, for example `https://rowanvale.example/work` and `hello@rowanvale.example`.
- Project covers, the side-ribbon mark, social icons, and arrows are plain labelled placeholder boxes or simple drawn glyphs — no external images.
- Do not add a cookie or consent banner, a contact form, a shop, a blog, or any section not specified here.
- Motion timings may only be used where §8A gives a measured value; anything marked "not recorded" must be implemented without claiming a specific duration.

# Replica Specification

## §1 Palette and type

Measured palette (use only these): off-white page background `#f7f7f7`, near-black section background `#080808`, white `#ffffff`, black `#000000`, and a declared royal-blue accent `#2969ff` that is barely visible and should stay that way. Everything else is black-on-off-white or white-on-near-black; project covers are placeholder boxes in muted photographic tones of your choosing, darkened by a near-black overlay gradient.

Type is a deliberate clash of two families, described by character only: a high-contrast display serif, used mostly in italic uppercase for the large headline words and project titles, and a clean geometric-humanist sans, used light-to-medium for the opposing headline words, body copy, and navigation. Headline words alternate serif-italic and sans within the same stack, tight line-height around 0.9–0.95, uppercase, no wrapping on desktop. Body copy is the sans at roughly 14px base, with large light italic paragraphs in the dark section.

## Fixed navigation and full-screen menu

A fixed top bar, about 9vh tall, full width, transparent, with `mix-blend-mode: difference` so it inverts over light and dark sections. Inside a max-width container of about 1400px with generous side padding: on the left an italic bold wordmark "ROWAN VALE" with a small note beside it reading "new site on its way"; on the right a "Menu" / "close" toggle label. A small custom cursor dot (about 20px, circular, backdrop-inverting, pointer-events none) follows the pointer over the whole page.

Activating the menu opens a full-screen off-white overlay below the bar: on the left a large circular outline button about 300px across reading "Start a project", on the right two huge right-aligned serif-italic uppercase links, "Work" with the sub-line "See what I have been up to" and "About" with "Learn a little about me", and a bottom row with the email address, three small social icon placeholder boxes, and an "Honours" link. Menu link hover fades the word to about 45% opacity. The overlay is hidden by default; its open/close animation timing is not recorded (see §8A).

## Hero

A 100vh off-white section, content centred, overflow hidden. Behind the headline sits an enormous circular follower (about 2000px across on desktop) with a thin black border and `backdrop-filter: invert()`, pointer-events none, drifting with the pointer so the headline inverts where the circle passes. The headline itself also uses difference blending and is a left-aligned stack of three uppercase lines at roughly 8em: a serif-italic line "Identities &", a serif-italic line "Digital", and a sans line "Experiences", each line paired with a thin black rule about 5px tall that starts at zero width and draws across. Below-left, a paragraph at about 30px: "*I help small brands look bigger than they are". A wide arrow placeholder sits bottom-right as a scroll cue. On the far left edge, vertically centred, a narrow black side ribbon about 60px wide and 200px tall holds a small award-mark placeholder box at the top and the word "Honours" at the bottom.

## Dark manifesto section

A near-black section with about 100px top and 130px bottom padding, centred column, overflow hidden. Two headline groups in white at roughly 8em, alternating serif-italic and light sans lines with alternating left/right alignment inside a full-width container: first "Let's make" / "Your ideas" / "Come true", then "Wild ideas" / "become" / "Not so wild". Underneath, a light italic paragraph at about 40px, width about 75%: "Let's get you online or refresh what you already have — gyms, membership sites, online stores, product pages and more." Then a pill button: white background, black uppercase italic semibold text "Let's get to work", about 25px by 34px padding, fully rounded, 2px white border; on hover it becomes transparent with white text. A small inverting expander circle (about 100px, backdrop invert, pointer-events none) floats in the section, and the section's bottom edge is a wide shallow curve dipping into the next panel.

## Sticky project panels

Three project panels follow, each in a wrapper about 125vh tall that sticks to the top of the viewport so the next panel slides over the previous one. Each panel is a full-viewport link with a full-bleed cover placeholder box, darkened by a near-black overlay that gradients from solid at the top to transparent. Centred in each panel is a thin white circular outline about 400px across containing an inverting backdrop disc, the project title in uppercase serif-italic bold at about 60px, and a category line beneath it. A small rank marker "1 / 1" sits near the top of each panel, and a wide arrow placeholder sits bottom-right. The three fictional projects are: "Fernwood" — "Painting & Decorating"; "Northpeak" — "Gym"; and "Lantern" — "App". Each panel links to its own `.example` project address.

## Footer

A near-black footer with very large top padding (about 12em) and 40px bottom padding. A row near the top pairs the words "Website" and "Brand design" in large uppercase type with an italic ampersand between them, alongside three white social icon placeholder boxes. Below, a bottom row holds a copyright line "© 2024 rowanvale.example, all rights reserved", and small links "terms & conditions" and "privacy policy", both pointing to `.example` addresses. Footer text links share the pill button's transition behaviour (see §8A).

## §8A Motion Table

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Hover / scroll reveal | Pill button in dark section | Colour, background, border colours, opacity and transform transition; hover inverts to transparent background with white text; sampled opacity goes 0 to 1 on reveal | 200ms, cubic-bezier(0.39, 0.575, 0.565, 1), no delay | CDP rendered (desktop and mobile) |
| Hover | Footer text links | Box-shadow and outline-width transition | 200ms, cubic-bezier(0.39, 0.575, 0.565, 1) | CDP rendered |
| Hover | Full-screen menu links | Opacity fades to about 0.45 | 150ms, cubic-bezier(0.39, 0.575, 0.565, 1) | Measured CSS |
| Page load | Hero headline lines and paragraph | Start offset (about 50px down, some elements about 150px left, rules at 0% width) and settle into place | not recorded | Initial inline styles observed; no rendered timing captured |
| Pointer move | Hero follower circle, custom cursor dot, dark-section expander | Backdrop-inverting circles follow / react to the pointer | not recorded | CSS observed; no rendered timing captured |
| Scroll | Project panels | Each 125vh wrapper sticks at the top; the next panel covers the previous | not recorded (scroll-driven, no duration) | Measured CSS |
| Menu toggle | Full-screen menu overlay | Overlay shows/hides | not recorded | Not captured in the rendered passes |

No other animation durations were measured; do not invent millisecond values for the "not recorded" rows.

## Responsive

Measured breakpoints are at about 991px, 767px, and 479px. At tablet width the hero follower shrinks to about 1250px, menu links drop from about 130px to 90px, the menu layout stacks in reverse column order, the circular "Start a project" button shrinks to about 200px, and the dark-section paragraph drops to about 30px. At small widths navigation side padding tightens from about 75px to 30px then 20px, hero headline lines drop to about 5em, dark-section headline lines to about 5.5em, menu links to about 70px, the project circle to about 360px, the side ribbon narrows to about 48px and moves toward the top, and the footer rows wrap to near-full width. Mobile rendering was verified at 390×844 and desktop at 1440×900; intermediate widths between the breakpoints were not individually verified, so interpolate sensibly rather than claiming exact behaviour.

## What does not exist

There is no cookie or consent banner, no contact form on the homepage, no pricing, no testimonials, no client logo strip, no blog or news list, no search, and no e-commerce. The only homepage content is the navigation and menu, hero, dark manifesto, three project panels, and footer described above.

## Build

Build one static page with semantic sections in the order above, the fixed difference-blend navigation, the hidden full-screen menu toggled by the Menu/close label, the inverting follower and cursor, sticky project wrappers, and placeholder boxes for every image. Keep all copy fictional, all links on `.example` domains, and the palette limited to §1.

## Verify

Check at 1440×900 and 390×844: the hero fills the viewport with the three-line clash headline and inverting follower; the dark section's pill button inverts on hover over about 200ms; scrolling stacks the three project panels over each other with centred circular titles; the menu overlay opens with the circular button and huge links; the footer closes the page; and no real name, brand, external image, or non-`.example` link appears anywhere.
