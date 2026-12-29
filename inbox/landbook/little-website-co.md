---
title: Northfield Studio — Design and Technology
sourceUrl: https://littlewebsite.co
siteType: Agency & Studio
author: tole
tags: dark, minimal, agency, slider, halftone
---

# Northfield Studio — Design and Technology

## Role

You are a senior front-end developer rebuilding a dark, editorial one-page studio homepage from the specification below. Work only from this specification: invent no extra sections, no extra pages, and no decorative elements that are not described here. Where copy is given, treat it as fictional placeholder copy that fixes length, tone, and hierarchy rather than as text to extend.

Evidence note, stated plainly so the build stays honest: rendered-motion capture was completed at desktop (1440×900) and mobile (390×844) sizes, and §8A lists only durations and easings measured in that capture. Behaviours that produced no captured animation event are labelled "not recorded" rather than given an invented duration.

## Goal

Produce a single homepage for a small design-and-development studio. The page should feel quiet, precise, and typographically led: a near-black canvas, off-white text, one hot red-orange accent used sparingly, hairline rules between sections, a full-height hero with a two-line headline over a halftone-treated video panel, a client logo row, a long services index, two horizontally scrolling sliders (testimonials, then recent work), and a closing call to action with a single e-mail link. Motion is slow and soft: long fades, line-by-line reveals, and a clip-path wipe for the navigation overlay.

## Rules

- One page only. Navigation links point to in-page anchors or placeholder routes; do not build sub-pages.
- Every photograph, video, logo, and portrait is a labelled placeholder box (for example "Placeholder: halftone video panel", "Placeholder: client logo") with the aspect ratio stated in its section. Never hotlink or invent image URLs.
- The only e-mail address allowed is hello@northfield.example. All other links are "#" or in-page anchors.
- Use only the measured hex values listed in §1. Do not introduce additional hex colours anywhere in the build.
- Do not name or load any proprietary typeface; follow the type character description in §1 with a system sans stack.
- Never build a cookie banner, consent dialog, newsletter popup, chat widget, or age gate. None of these exist on the page.
- Respect prefers-reduced-motion: when it is set, every reveal resolves instantly to its final state and the hero video stays on its poster frame.
- Keep the page fully readable with JavaScript disabled: nothing may stay hidden waiting for a script to reveal it.

# Replica Specification

## §1 Palette and type

Measured palette (homepage only, from its own linked stylesheets):

- Page background: near-black `#111`.
- Primary text: soft off-white `#f3f3f3`.
- Accent: hot red-orange `#f9290e`, reserved for small highlights such as the plus sign in the hero headline, active slider page dots, and hover states on key links.
- Pure white `#fff` appears only inside media chrome (slider divider and drag-handle details over imagery).
- Hairline rules and borders are the off-white text colour at roughly nine percent opacity; muted text is the off-white mixed toward the background at roughly sixty percent; raised surfaces are the off-white at roughly five percent opacity. Derive these three tones from the two base colours rather than adding new hex values.

Type character: a neutral grotesque sans throughout, in two voices — a slightly tighter, more characterful grotesque for headings and a plain, highly legible grotesque for body text. Headings are medium weight (around 500), tightly leaded (line-height near 1.0–1.1), and set large with fluid sizing: the hero headline scales from about 3.5rem to about 6.4rem, section headings from about 2.8rem to about 4.5rem. Body text sits near 1rem–1.25rem with line-height around 1.3–1.4. Small labels (section eyebrows, slider hints, card meta) are around 0.75em–0.9rem, sometimes letter-spaced by about 0.06em. Layout rhythm: fluid side padding from 1rem up to 5rem, a fixed header about 3.4rem tall, and generous vertical spacing between sections separated by hairline rules.

## Header and navigation dialog

A fixed header, about 3.4rem tall, transparent over the hero and remaining legible as the page scrolls. Left: the studio wordmark "Northfield Studio" as a text link home. Right: a single "Menu" button that toggles to "Close". There is no inline desktop link row; all navigation lives in the overlay. Activating Menu opens a full-screen navigation dialog over the dark background: four very large links stacked vertically — Home, About, Work, Contact — each line masked and rising into place as the panel wipes open with a clip-path animation (timing in §8A). Behind the dialog the rest of the page is inert. Choosing a link, pressing Escape, or activating Close reverses the wipe. A skip-to-content link is the first focusable element. When the closing call-to-action section scrolls under the header, the header inverts its ink so it stays readable against that section.

## Hero — headline over halftone video

A full-viewport-height opening panel. Behind everything sits a wide media panel: a muted, looping, autoplaying video treated with a coarse halftone dither (pixel size about 4px, rendered on a canvas over the video, with a poster placeholder box labelled "Placeholder: halftone video panel" until playback starts). A round play/pause button sits over the panel, labelled for assistive technology as "Pause video" / "Play video" and fading in after the headline. The headline is two lines, huge and tight: "Design +" on the first line, with the plus sign in the accent colour, and "Technology." on the second. The headline's bottom edge slightly overlaps the media panel below it. On load, each headline line rises a fraction of an em while un-blurring and fading in, staggered line by line; the media panel then fades in while scaling down from about 1.08 to 1 and un-blurring. As the visitor scrolls away, the hero stage scales slightly, darkens, and blurs under a scrubbed scroll effect. No sub-headline, no buttons, and no scroll indicator in the hero.

## Intro — digital products statement

Directly under the hero, a text-with-heading block. Heading: "Digital products, beautifully built." Body: one short paragraph of about forty words in the studio voice, along the lines of a small studio doing careful, considered work, every project built from scratch, designed with intent, and delivered with expertise, never compromising on security, performance, or accessibility. The heading and paragraph reveal line by line on scroll entry (split into lines, each line fading in with a long stagger; timing in §8A). A hairline rule closes the section, itself fading in on entry.

## Client logos row

A section headed "Working with" in the small-label style. Beneath it, a single row (wrapping on narrow screens) of five client logos, each a labelled placeholder box ("Placeholder: client logo") at a consistent optical height, rendered in muted off-white so the row reads as a quiet strip rather than a billboard. Logos fade in one after another with a noticeable stagger when the row enters the viewport. No links, no captions, no statistics beside the logos.

## Services index

A section headed "Services". Below the heading, a long index of about nineteen service names presented as a plain list, each item separated by a hairline rule, set at a large readable size (around 1.3rem–1.5rem). Fictionalised service names, in this spirit and order: Accessibility; Development Partner; AI; APIs and Integrations; Consultation; Content Management Systems; Content Strategy; Copywriting; Headless CMS Builds; Design Systems; E-commerce; Front-end Development; Information Architecture; Membership Platforms; Migrations; Performance Optimisation; Prototyping; Structured Content Builds; Security and Data Protection; User Interface Design. Four of the items (Development Partner, Content Management Systems, and the two CMS build entries) are links with a subtle colour transition on hover; the rest are plain text. Items fade in with a short stagger as the list enters the viewport. There are no icons, numbers, descriptions, or accordion behaviour.

## Testimonials slider

A section headed "Testimonials", with a small hint line: "Swipe, or use the arrow keys, to move between slides." The slider is a horizontally scrolling track with scroll-snap, drag-to-scroll with the pointer (a few pixels of movement before dragging engages), and page-dot buttons beneath it that jump to each page and mark the current page for assistive technology. Four testimonial cards. Each card: a quote of two to four sentences praising the studio as a partner rather than a supplier, then a meta row with a small round portrait placeholder ("Placeholder: portrait"), the person's fictional name, and their role and organisation — for example a managing director of an awards body, a senior creative manager at a fresh-produce brand, a chief operating officer at a maritime association, and a creative director at a communications agency. Cards fade in with a stagger on entry. No star ratings, no logos inside cards, no autoplay.

## Recent work slider

A section headed "Recent work", with the same swipe/arrow-keys hint line and the same slider mechanics as the testimonials: snap scrolling, pointer drag, page dots. Three case-study cards, each a tall portrait-format image placeholder ("Placeholder: case study image", roughly 3:4) with a headline and client name beneath: for example "A home for fifty years of screen advertising" for an awards archive, "A specialist agency, repositioned" for a communications agency, and "A suite of tools for the maritime industry" for a harbour-services guide. The whole card is a link ("#" placeholder) with a slow image transform on hover. Cards fade in with a stagger on entry. No category tags, dates, or result metrics on the cards.

## Closing call to action

The final section is a tall, mostly empty stage headed "Get started." in the largest heading size, with a single large e-mail link beneath it: hello@northfield.example, labelled "E-mail us". As the section scrolls into view under a scrubbed effect, the stage fades from transparent, scales up from about 0.9 to 1, brightens, and un-blurs, so the heading appears to settle into place; the header ink inverts while this section passes beneath it. There is no form, no address block, no social links, and no footer navigation after this section — the e-mail link is the end of the page.

## §8A Motion Table

Durations and easings below are measured values only, taken from rendered capture at 1440×900 and 390×844. Only rows observed in that capture carry a millisecond value; "not recorded" means the behaviour is specified but no duration was measured for it, so do not invent one. Repeated hover-in/hover-out passes and interrupted or reversed transitions produced shortened remaining durations in the capture; the nominal full durations are listed here.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero headline lines | Rise 0.08em, un-blur from 8px, fade in, line by line | not recorded | not recorded |
| Page load | Hero media panel | Fade in | not recorded | not recorded |
| Page load | Hero media image/video | Scale 1.08 to 1 | not recorded | not recorded |
| Page load | Hero media image/video | Un-blur from 20px | not recorded | not recorded |
| Page load / playback state | Hero video centre controls | Opacity fade | 250ms and 1000ms | ease |
| Scroll (scrubbed) | Hero stage | Scale, darken, blur while scrolling away | not recorded (scrubbed) | not recorded |
| Menu open | Navigation dialog panel | Clip-path wipe open | 500ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Menu open | Navigation links | Rise from 110% masked lines, staggered | not recorded | not recorded |
| Menu close | Navigation links | Sink to 110% masked lines, from the last item, staggered | not recorded | not recorded |
| Menu close | Navigation dialog panel | Clip-path wipe closed after links | 500ms | cubic-bezier(0.65, 0, 0.35, 1), 275ms delay |
| Scroll into view | Section headings and hairline rules | Fade in once | not recorded | not recorded |
| Scroll into view | Intro heading and paragraph lines | Line-by-line fade in once, staggered | not recorded | not recorded |
| Scroll into view | Client logos | Fade in once, item by item, staggered | not recorded | not recorded |
| Scroll into view | Services list items | Fade in once, item by item, staggered | not recorded | not recorded |
| Scroll into view | Testimonial cards | Fade in once, card by card, staggered | not recorded | not recorded |
| Scroll into view | Recent work cards | Fade in once, card by card, staggered | not recorded | not recorded |
| Scroll (scrubbed) | Closing call-to-action stage | Fade, scale 0.9 to 1, brighten, un-blur | not recorded (scrubbed) | not recorded |
| Hover | Header wordmark and menu trigger | Colour change | 300ms | ease |
| Hover | Closing call-to-action button | Background and colour change | 300ms | ease |
| Hover | Case-study card image | Transform | 1200ms | cubic-bezier(0.2, 0.6, 0.2, 1) |
| Hover | Case-study card image, title, and client line | Filter, colour, opacity, and background-colour change | 300ms | ease |
| Hover | Slider page dots | Background/opacity/border change | not recorded | not recorded |
| Slider interaction | Slider track | Smooth scroll to page or snapped card | not recorded | not recorded |
| Page navigation | Route change | Cover wipe before swap, reveal after | not recorded | not recorded |

Reduced motion: every reveal above resolves instantly to its final state; scrubbed effects are disabled; sliders scroll without smoothing.

## Responsive

Two measured breakpoints: 700px and 1000px (min-width). Below 700px everything stacks in a single column: side padding near 1rem, hero headline near its 3.5rem floor, logos wrap, slider cards take most of the viewport width with a small peek of the next card (about 2rem) and a 1rem gap. At 700px and above, side padding grows fluidly toward 5rem, slider gaps widen (1.5rem, then 2rem at the largest sizes), and more cards fit per slider page. At 1000px and above the widest type sizes and spacing apply. The header, menu overlay, and section order never change; there is no separate mobile navigation pattern beyond the same full-screen dialog. Verify at 1440×900 and 390×844.

## What does not exist

- No cookie banner, consent dialog, newsletter popup, chat widget, or age gate.
- No footer with columns, social links, address, or legal links; the page ends at the e-mail call to action.
- No contact form, booking widget, pricing table, team grid, blog list, or search.
- No statistics band, award badges, star ratings, or client logos inside testimonial cards.
- No hero buttons, sub-headline, scroll indicator, or background gradient orbs.
- No light mode or theme toggle; the page is dark throughout.
- No autoplay on either slider, and no carousel arrows — only swipe, drag, arrow keys, and page dots.

## Build

Build one self-contained page (semantic header, main, sections, and a navigation dialog element) with the palette and type character from §1, the sections in the order specified, labelled placeholder boxes for all media, and the motion behaviours from §8A implemented with CSS transitions for hover states and a small script for line-split reveals, scroll-triggered fades, the navigation wipe, slider drag/snap/dots, the halftone canvas over the hero video placeholder, and the play/pause toggle. Gate every pre-reveal hidden state behind a JavaScript-enabled flag so content is visible without scripts, and honour prefers-reduced-motion throughout.

## Verify

- Header shows wordmark left and Menu right at both 1440×900 and 390×844; the overlay wipes open with links rising in stagger, and closes with the reverse.
- Hero headline reads "Design +" / "Technology." with the plus in the accent colour, overlapping the halftone media panel; play/pause toggles its label.
- Sections appear in order: intro, logos, services index, testimonials slider, recent work slider, closing call to action; hairlines separate them.
- Both sliders snap, drag, respond to arrow keys, and their page dots jump and mark the current page.
- Only the four hex values from §1 appear in the build; the only e-mail address is hello@northfield.example; all media are labelled placeholders.
- With JavaScript disabled and with prefers-reduced-motion set, all content is immediately visible and readable.
