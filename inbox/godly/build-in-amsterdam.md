---
title: North Canal Flagship Studio
sourceUrl: https://www.buildinamsterdam.com
siteType: Agency
author: tole
tags: agency, portfolio, flagship-stores, editorial, case-studies
---

# North Canal Flagship Studio

Capture note: a rendered animation capture was completed at 1440 by 900 and 390 by 844, including load, stepwise scroll, hover, and non-anchor button clicks. The motion table below lists only rows measured in that capture; anything not observed there is marked not recorded.

## Role
You are a front-end developer recreating a fictional digital design studio homepage: an agency that designs flagship online stores and the systems connecting every customer touchpoint. All names, clients, and copy in your version are invented.

## Goal
Produce a single-page agency homepage with an oversized editorial hero, a short positioning statement, a long index of fictional case studies, and a closing exploration menu, in a restrained black, white, and warm off-white palette.

## Rules
- Invent every brand, client, person, and sentence; never reuse real names or copy.
- Use placeholder boxes for all photography and video; no external media.
- Any example address uses a .example domain only.
- Never include a cookie or consent banner.
- Respect prefers-reduced-motion by disabling non-essential animation.

# Replica Specification

## §1 Palette and type
Measured colours (homepage and its own linked stylesheets only): near-black ink #231f20, pure black #000, white #fff, warm off-white #f2efe6, ochre accent #c38133, muted clay #ba7160, and cobalt #3c4cc7. Type pairs an elegant, light, high-contrast serif for display headlines with a neutral grotesque sans for labels, navigation, and body text; headlines are very large, tight-leaded, and set across several short lines.

## §2 Header
A slim top bar carries a small wordmark for the fictional studio on the left, a partner-badge style label, and a menu control on the right. It stays quiet against the hero and inverts cleanly over dark sections.

## §3 Hero
The hero fills the first viewport. A huge serif statement reads, in fictional form, "We craft brands and digital flagship stores", followed by a smaller line about the system connecting every touchpoint. Beneath it, a short paragraph argues that emotional connection drives performance and that small details turn a purchase into an experience. Two text links follow: one to the work index and one to an about page. A showreel play control sits over a wide placeholder media panel.

## §4 Positioning strip
A short manifesto band repeats the studio promise in three beats: driven by feeling, directed by expertise, accelerated by technology. Keep it typographic, with generous whitespace and no cards.

## §5 About teaser
A section headed with a fictional "About the studio" line explains, in invented copy, that strategy, design, and technology combine to create flagship stores that go beyond logic and redefine conversion. One paragraph, large type, left aligned.

## §6 Work index
A long editorial list of roughly thirty fictional case studies. Each row shows an invented client name, an em dash, and a one-line description of the engagement, such as a creative partnership, a gift finder, a connected commerce experience, a rebrand with scalable commerce, or a campaign site. Rows are separated by hairlines, set in the grotesque sans, and a thumbnail placeholder appears beside the active row on wide screens. All client names and descriptions are fictional.

## §7 Explore footer
A closing section headed "Explore" lists large links to work, expertise, articles, about, and contact, plus a menu control. The footer is dark, sparse, and typographic, with small legal links in fictional form.

## §8A Motion Table
Measured in a rendered capture at 1440 by 900 (desktop) and 390 by 844 (mobile). Durations and easings are the recorded values; unobserved behaviour is marked not recorded.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Load | Hero tagline and partner-badge lines | Lines animate into place (web animation, repeated per line) | 800 ms, 300 ms delay | cubic-bezier(0.45, 0.02, 0.09, 0.98) | CDP animation events, desktop and mobile |
| Load | Thin vertical rule in the footer badge artwork | Rule draws in | 300 ms, 300 ms delay | cubic-bezier(0.45, 0.02, 0.09, 0.98) per keyframe | CDP animation event, desktop and mobile |
| Load | Footer badge artwork (wide SVG and its inner group) | Artwork wipes/slides into place | 1000 ms, 300 ms delay | cubic-bezier(0.19, 1, 0.22, 1) per keyframe | CDP animation events, desktop and mobile |
| Load | Hero media panel layers | Panel layers translate into place in a short sequence | 700 ms | cubic-bezier(0.42, 0, 0.21, 1) | CDP web-animation events, desktop and mobile |
| Load | Hero overlay layer | Two-stage entrance, a short fade/slide then a longer settle | 400 ms with 350 ms delay, then 650 ms with 50 ms delay | cubic-bezier(0.42, 0, 0.21, 1) | CDP web-animation events, desktop |
| Load | Hero panel container | Entrance settle | 1000 ms | cubic-bezier(0.45, 0.02, 0.09, 0.98) | CDP web-animation event, desktop and mobile |
| Load | Small badge wrapper | Short entrance fade/slide | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP web-animation event, desktop and mobile |
| Load (mobile) | Reveal block under the hero copy | Vertical scale reveal with a mid keyframe near 39 percent | 1550 ms | cubic-bezier(0.45, 0.02, 0.09, 0.98) per keyframe | CDP web-animation event, mobile |
| Hover / scroll | Case-grid tile overlays | Opacity cross-fade | 250 ms | cubic-bezier(0.45, 0.02, 0.09, 0.98) | CDP transition events, seven per viewport |
| Idle loop | Menu button icon artwork | Icon redraws itself; new starts observed at roughly 3 s intervals during capture | 750 ms per cycle | Custom sampled linear easing curve | CDP web-animation events with start timestamps, desktop and mobile |
| Scroll | Sections and work rows below the hero | Entrance behaviour | not recorded | not recorded | Not observed in capture |
| Click | Menu and showreel controls | Open/play behaviour | not recorded | not recorded | Clicked in capture; no distinct resulting animation recorded |

## Responsive
Measured breakpoints in the homepage stylesheets include 448 px, 768 px, 1024 px, 1280 px, 1440 px, and 1920 px, with hover-only rules gated behind hover-capable, fine-pointer media queries and reduced-motion variants present. On narrow screens the hero headline stacks into short lines, the work index becomes a single column of rows, and the explore links stack vertically. Rendered capture ran at both 1440 by 900 and 390 by 844 and the same load sequence fired at each size; do not claim pixel-verified layout beyond that.

## What does not exist
No pricing table, no checkout, no login, no blog grid on the homepage, no testimonial carousel, and no newsletter form were present in the inspected homepage markup.

## Build
Create one self-contained page with semantic sections in the order above, placeholder media boxes labelled by aspect ratio, fictional copy throughout, and the motion values from the table implemented with CSS transitions and keyframes. Keep the palette to the seven measured colours and the two type characters described.

## Verify
Check that the hero statement, positioning strip, about teaser, work index, and explore footer all render; that no real brand or client name appears anywhere; that example addresses use .example only; that reduced-motion disables the load wipes; and that the layout holds at 1440 by 900 and 390 by 844 without horizontal scrolling.
