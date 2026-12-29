---
title: Milo Lark — Playful Product Portfolio
sourceUrl: https://www.designisfunny.co
siteType: Portfolio
author: tole
tags: portfolio, product-design, motion, typography, work-list
---

# Milo Lark — Playful Product Portfolio

## Role

You are a front-end builder recreating a single-page personal portfolio for a fictional product designer. Build the page described below as a faithful structural and visual replica, with all names, clients, projects, and copy replaced by the fictional equivalents given here. Do not add sections, commerce, or account features that are not specified.

## Goal

Produce one long scrolling page that opens with an oversized nameplate hero, moves into a large-type biography, then a numbered index of seven selected projects presented as huge typographic rows, and closes with an equally large contact invitation. The mood is warm, editorial, and quietly playful: a stone-coloured canvas, near-black ink, generous whitespace, a film-grain overlay, and motion that feels springy and confident rather than decorative for its own sake.

## Rules

- Use only the fictional names, projects, and copy in this specification. Contact links must use `.example` addresses, for example `hello@milolark.example` and `https://social.example/milolark`.
- Every photograph or project visual is a labelled placeholder box stating what belongs there, such as `[Portrait placeholder: designer in studio, warm light]`. Never hotlink real imagery.
- Do not build any cookie, consent, newsletter, or promotional banner or popup.
- Keep the page to one route with in-page anchors for the four numbered sections.
- Motion timings must follow the Motion Table; where a duration is marked not recorded, choose a restrained equivalent and do not present it as measured.

# Replica Specification

## §1 Palette and type

The measured palette is deliberately narrow. The page background and the light text used on dark areas are a warm stone `#D4CFC4`. Body ink and secondary text are a soft charcoal `#343434`, with pure black used for the darkest blocks, rules, and the footer field, and white `#FFFFFF` reserved for small highlights and translucent overlays. There is no accent hue; contrast, scale, and motion carry the personality. A subtle animated grain sits over the whole canvas at low opacity, so flat areas never look digitally clean.

Type is a single friendly grotesque sans-serif family used at every level: tight letter-spacing and very large sizes for display lines, regular weight for biography paragraphs, and small numbered labels for navigation and metadata. Headlines should feel rounded and human rather than corporate, with sentence case, tight leading, and occasional italic or outlined words for emphasis. Skill lists are set small, separated by slash characters, and project categories sit beside a bullet separator.

## §2 Fixed header and numbered navigation

A slim header stays available while scrolling. On the left is the wordmark `Milo Lark ®` with a small copyright year beside it. The navigation is numbered and plain-spoken: `01/Hello`, `02/About`, `03/Work`, and `04/Contact`, each linking to its section anchor. Keep the header height modest, roughly seven rem on desktop, and let the hero height subtract that header height on wide screens so the first screen fits exactly. Navigation items are magnetic on pointer devices: they drift slightly toward the cursor and settle back, with a blurred circular cursor companion following the pointer.

## §3 Hero — Hello

The hero fills the first viewport. The dominant element is the nameplate set across multiple lines at display size, for example `Milo Lark ®`, with words revealed one by one in a perspective container so each word rises and un-rotates into place. A portrait placeholder box sits within or beside the type block: `[Portrait placeholder: smiling designer, studio backdrop, warm stone tones]`. Small supporting labels give the role and city, such as `Staff Product Designer` and `Based in Lisbon`. A scroll hint or section number anchors the bottom edge. Nothing else competes with the name; the stone background, grain, and scale do the work.

## §4 About

The About section opens with a statement headline at large size: `Lark & Lilt ® is the practice of Milo *Lark, a Milanese designer now based in Lisbon. Currently Staff Product Designer at Northwave Audio.` Below it, two or three biography paragraphs in a narrower column describe a decade of practice, work with large technology and media clients alongside early-stage startups, recognition from international award programmes, jury and teaching work, and a belief in pushing boundaries and breaking rules when needed. A footnote explains the asterisk: `* Lark (pronounced lahrk) — a songbird, and also a bit of harmless mischief.` A square media placeholder, about eighty-five percent of viewport width on small screens and capped near thirty-eight percent of viewport width on desktop, holds studio imagery: `[Studio placeholder: desk, sketches, and prototypes]`. Small animated portrait thumbnails may cross-fade on hover at desktop widths.

## §5 Work index

The Work section is a list of seven projects, each a full-width typographic row and a link. Every row repeats its title in a doubled, stacked treatment used by the hover state, then shows a category line and a slash-separated skill list. Use these fictional rows in order: `Paper Stage` — Website, Creative Direction / Visual / Motion / Storytelling; `Quiet Mind` — Website Design, UX / Visual / Motion / Design System; `Signal Club` — Mobile App, UX / Visual / Motion / Design System; `Meadow Cart` — Mobile App, UX / Visual / Motion / Design System; `Ledger Lab` — App and Website Explorations, Art Direction / Visual / Motion; `Approval Club` — Brand and Mobile App, UX / Visual / Motion / Brand; and `Atlas Arts` — Digital Installation, UX / Visual / Motion. Rows are separated by hairline rules. On hover-capable devices, hovering the list dims every non-hovered row to about twenty percent opacity while the active row stays full strength, its title gaining an outlined text-stroke treatment. Each row should also reveal a project visual placeholder on hover or focus: `[Project placeholder: Paper Stage key visual]`, and so on for the other six.

## §6 Contact and footer

Contact opens with the oversized question `Want to reach out?` followed by the email address `hello@milolark.example` set large enough to act as the primary call to action, with an arrow glyph. Beneath it, a plain list of social links — LinkedIn, Dribbble, Behance, Instagram, and Twitter equivalents pointing at `.example` addresses — plus a `The Lark Shop` link. The footer repeats the social list, the wordmark, and a copyright line with the current year, set light on black so the page ends on a dark field. Keep the footer sparse: no newsletter form, no sitemap columns, no legal link farm.

## §7 Loading, grain, and cursor details

On first load a brief loading state counts through percentage steps — `0%`, `30%`, `70%`, `100%` — beside the word `Loading` and three flashing dots, then clears to reveal the hero. The grain overlay animates in stepped jumps rather than smooth fades, giving a film-like flicker. The custom cursor is a soft blurred disc using a backdrop blur, and magnetic elements preserve three-dimensional transform space so their drift feels physical. These details are atmosphere, not content: they must never block reading, trap focus, or delay access to the contact email.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing / evidence |
| --- | --- | --- | --- | --- |
| Load | Hero words | Words rise and un-rotate inside a perspective container | not recorded | Script-driven reveal; perspective measured in styles |
| Scroll into view | Section lines and headlines | Lines translate and fade in | 500 ms | cubic-bezier(0.22, 1, 0.36, 1) for transform, linear for opacity; CDP-measured on desktop and mobile |
| Scroll into view | Biography and work rows | Staggered fade-and-rise reveals | 700–1500 ms range | Expo and power easings appear as script literals; exact per-row pairing not recorded |
| Hover on work list | Non-hovered project rows | Opacity dims to about 0.2, active row returns to full opacity | 200 ms | cubic-bezier(0.445, 0.05, 0.55, 0.95); CDP-measured on desktop |
| Hover on project title and header links | Title and link text | Outlined text-stroke colour transitions | 150 ms | ease-out; CDP-measured on desktop and mobile |
| Always | Grain overlay | Stepped noise flicker, looping | 1000 ms, with a 90 ms fast variant | steps(2) at 1000 ms and steps(7) at 90 ms; CDP-measured on desktop and mobile |
| Loading | Three dots beside Loading | Dots flash on and off in sequence, looping | 2000 ms | Negative delays of 330 ms, 660 ms, and 1000 ms; CDP-measured on desktop and mobile |
| Pointer move | Magnetic nav and cursor disc | Elements drift toward pointer; blurred disc follows and scales | 500 ms for the cursor disc transform; magnetic drift not recorded | cubic-bezier(0.22, 1, 0.36, 1) for the cursor disc; CDP-measured on desktop; backdrop blur of 32 px measured in styles |
| Hover on utility links | Small interactive elements | Opacity, colour, or transform transitions | 100–700 ms range | Measured transition-duration utilities |
| Hover or active state on header links | Link underline pseudo-element | Underline transforms into place | 500 ms | cubic-bezier(0.22, 1, 0.36, 1); CDP-measured on desktop and mobile |
| Load | Intro link row and header pseudo-element | Elements fade in after a delay | 500 ms, with 500 ms and 750 ms delay variants | cubic-bezier(0.83, 0, 0.17, 1) for the 500 ms-delay fade, linear for the 750 ms-delay pseudo-element fade; CDP-measured on desktop and mobile |
| Hover on work row | Thick rule beneath the row | Rule scales vertically from half to full height | 300 ms | cubic-bezier(0.445, 0.05, 0.55, 0.95); CDP-measured on desktop and mobile |
| Hover on inline link group | Underline line | Line scales horizontally away and fades | 700 ms | cubic-bezier(0.22, 1, 0.36, 1) for transform, linear for opacity; CDP-measured, transform on desktop and opacity on desktop and mobile |
| Hover on inline link group | Adjacent label or arrow | Element shifts horizontally after a short delay | 500 ms, 100 ms delay | cubic-bezier(0.22, 1, 0.36, 1); CDP-measured on desktop |
| Scroll or hover reveal | Sliding visual panel | Panel translates horizontally into place | 700 ms, with a 200 ms delay variant | cubic-bezier(0.83, 0, 0.17, 1); the 200 ms-delay variant uses cubic-bezier(0.22, 1, 0.36, 1); CDP-measured on desktop |

## Responsive

The layout breakpoints are taken from the source styles, with the main structural breakpoint at 992 px and smaller adjustments near 640 px; rendered behaviour at specific device widths was not verified for this specification, so treat 390 px mobile and 1440 px desktop as build targets to check, not as observed results. On mobile the hero still fills the viewport height using small-viewport units, the nameplate stacks, the square media box spans about eighty-five percent of viewport width, and work rows stack title, category, and skills vertically. On desktop the hero height subtracts the header height, the media box caps near thirty-eight percent of viewport width, biography text sits in a narrower column beside imagery, and hover-only effects such as row dimming and thumbnail cross-fades apply only where hover is available. Intermediate tablet widths and very large displays beyond the measured breakpoints are not verified; keep type scaling fluid between the mobile and desktop targets rather than inventing new layouts.

## What does not exist

There is no shop checkout, cart, pricing table, blog, article feed, search, login, account area, comment system, newsletter signup, contact form, map, testimonial carousel, client logo wall, or cookie and consent banner. Project rows link outward to case-study pages that are outside this replica; do not build those pages. The only conversion action on the page is the email link in the Contact section.

## Build

Build a single-page site with semantic landmarks: a header with navigation, a main element containing Hello, About, Work, and Contact sections with matching anchor ids, and a footer. Use one sans-serif family throughout, the stone and charcoal palette above, hairline rules between work rows, and labelled placeholder boxes for every visual. Implement scroll-triggered reveals, the stepped grain overlay, magnetic navigation, the blurred cursor companion, and the percentage loading state with the timings in the Motion Table. Respect reduced-motion preferences by disabling grain flicker, magnetic drift, and word reveals while keeping all content visible. Ensure every project row is keyboard-focusable with a visible focus state equivalent to the hover state.

## Verify

Check that the four numbered nav links reach their sections, the hero fills the first viewport at both 390 px and 1440 px widths without horizontal scrolling, all seven work rows appear in order with category and slash-separated skills, hovering the work list dims sibling rows, the contact email uses a `.example` address, no banner or popup appears at any point, placeholder boxes are labelled, and the page remains fully readable with motion disabled and with images absent.
