---
title: Lumen and Loam Studio
sourceUrl: https://madeinuxstudio.com/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, branding, ux-ui, editorial
---

# Lumen and Loam Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a premium, strategy-led brand and digital design studio homepage as a single-page experience. Work from this specification only. Invent no extra pages, products, prices, client logos, awards, statistics, or claims beyond the fictional copy and structure given here.

## Goal

Build a calm, elegant, warm-neutral studio homepage that persuades founders and growing businesses to enquire. The page should feel refined rather than flashy: generous whitespace, very large quiet typography, soft sage and sand accents, full-bleed photographic placeholder panels, numbered service rows, a horizontally-feeling featured-work showcase, principles, testimonials, an about statement, and an oversized closing call to action above a structured footer. Motion is smooth and deliberate, never bouncy or playful for its own sake.

## Rules

- Use only the fictional brand, people, projects, and copy in this specification. Do not reproduce any real studio name, project name, client name, testimonial, email address, or social handle.
- Every email and external link must use a `.example` address, for example `hello@lumenloam.example` and `https://social.example/lumenloam`. Never use a real domain for fictional contact details.
- All photography, portfolio imagery, portraits, and logos are labelled placeholder boxes. Each placeholder states what the image would show, its aspect ratio, and its crop. Do not hotlink stock photography and do not invent image URLs.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, preloader with a percentage counter, pricing table, blog grid, or e-commerce elements. None of those belong in this build.
- Keep one page only. Navigation items may point to in-page anchors or to `.example` placeholder destinations; they must not open invented sub-pages with fabricated content.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable parallax, marquee-style drift, and large reveal translations, and show all content in its final state immediately.
- Keep text readable at every size. Large display type may crop at the viewport edge in the footer wordmark only; body copy must never overflow horizontally.

# Replica Specification

## §1 Palette and type

### Palette

Use exactly these measured colours as the core palette; derive tints only by applying black or white at low opacity over them, and describe any other colour in words rather than adding new hex values.

- Warm ivory page background: `#f7f3ed`
- Soft charcoal ink for text and dark panels: `#333335`
- Pale sage accent: `#b9bdab`
- Muted taupe accent: `#9e8f7b`
- Warm sand accent: `#d5c8b0`
- Deep ochre-bronze accent, used sparingly for small marks and emphasis: `#986c32`
- Pure white for text on dark panels and for card surfaces: `#fff`

The overall impression is warm paper with charcoal ink. Sage, taupe, and sand appear as large soft fields behind services, project imagery, and the testimonial or about areas, never as saturated blocks. Bronze is a punctuation colour: a dot, a small index number, an arrow, or a short rule. Borders are hairlines made from charcoal at roughly ten percent opacity. Dark sections invert to charcoal with ivory text rather than pure black.

### Type character

Use a single humanist-grotesque sans-serif family throughout, with a clean, slightly warm character, open apertures, and no decorative terminals. Do not name or load a proprietary typeface; a widely available neutral sans with medium and regular weights is correct. Headings and body share the family; hierarchy comes from size, weight, and spacing, not from a contrasting display face. Kerning is visually relaxed and letter-spacing stays normal except for tiny uppercase labels, which may track out slightly.

Fluid root sizing drives the whole layout: the root font size scales with viewport width so rem-based type grows smoothly on large screens. Reference sizes at the design width are: body large 2rem with 155 percent line height, body standard 1.8rem with 140 percent line height, body small 1.4rem with 115 percent line height, small heading 2.6rem, section heading 4.8rem with 120 percent line height, and large heading 6.4rem with 125 percent line height. The footer wordmark and the closing call to action are far larger, cropped display type. Body copy is mostly medium weight; long paragraphs may drop to regular. Buttons and navigation labels are small, medium weight, and sentence case or title case, never shouty all-caps except for tiny eyebrow labels.

### Layout system

Desktop uses a twelve-column grid with a margin of about two percent of viewport width on each side and gutters of about one percent. Tablet narrows to eight columns; mobile collapses to two columns with wider relative margins. Sections breathe: vertical padding is large, headings often sit in the left half while supporting copy sits in the right half, and full-bleed image panels break the grid edge to edge. Corners are mostly square or gently rounded on image panels; circular buttons are fully round.

## §2 Fixed header and navigation

The header is fixed to the top of the viewport, full width, about 9rem tall on desktop and shorter on mobile, with a hairline bottom border. It uses an exclusion blend with inverted colours so the wordmark and links stay legible over both ivory and charcoal sections as the page scrolls beneath it; implement this with mix-blend-mode and filter inversion, or an equivalent contrast-safe treatment.

Left: the fictional wordmark "Lumen & Loam" as text, compact, medium weight. Centre or right: four navigation items, each pairing a small muted descriptor with a bold label stacked or side by side, for example "Selected projects / Work", "Work with us / Services", "Meet the studio / About", and "Get in touch / Contact". Each item carries a small diagonal arrow icon. On hover, the label rolls vertically: the visible word slides up and an identical copy slides in from below, while the arrow slides diagonally through its clipped box. The roll is a clipped two-line stack translating on the Y axis; see the motion table for timing.

On mobile the four items collapse behind a two-line burger button at the top right. Tapping it opens a full-screen menu overlay in charcoal or ivory with the four items as very large stacked titles, each with a small muted descriptor label above it, a diagonal arrow, and a hairline rule beneath. Items reveal in a staggered rise. A close control returns to the page. The menu must trap focus while open and close on Escape.

## §3 Hero

The hero fills the first viewport beneath the fixed header. It opens with a small line near the top, "An independent studio for brands with somewhere to go.", set as a quiet eyebrow, followed by the main statement in large heading type across two or three lines: "Design that helps good brands earn trust, get chosen, and stay remembered." Supporting copy sits below or to the right in body-large size: "Lumen and Loam is a small brand and digital studio building strategy-first websites, product interfaces, identities, and packaging for founders whose businesses are outgrowing their first look." A small availability pill reads "Available for new projects" with a bronze dot.

Two photographic placeholder panels anchor the hero: a tall portrait panel labelled "Placeholder: warm studio portrait, founder reviewing printed brand boards, 3:4 crop" and a wider landscape panel labelled "Placeholder: laptop and packaging mockups on a sand-coloured desk, 16:10 crop". The panels are offset from each other so the composition feels editorial rather than symmetrical, and they drift at slightly different rates on scroll for a gentle parallax. A contact line with the fictional email `hello@lumenloam.example` and a circular arrow button sit near the bottom of the hero. Nothing in the hero is a carousel; there are no dots, arrows, or auto-advancing slides.

## §4 Mission statement

Below the hero, a mission section pairs a small eyebrow, "Our mission", with a large statement: "Founders deserve a clear head, steady support, and a brand they can grow into with pride." A paragraph follows: "We turn scattered ideas into one joined-up system across identity, web, product, and packaging, so every touchpoint feels calm, credible, and ready for the next stage." Four small image placeholders in a row or staggered grid illustrate brand boards, a phone interface, packaging, and a website on a tablet, each labelled with its subject and crop. The images reveal with a soft clip or fade as they enter the viewport. Two text links with underlines, "Service pricing" and "Enquire", sit at the section edge; the enquiry link leads to the closing call to action anchor.

## §5 Services

The services section is a numbered list of four offerings, presented as large rows separated by hairlines, on ivory or a very soft sand field. Each row shows a large index numeral, the service title in heading size, a one-sentence description, and a circular arrow button at the right edge. Rows are:

1. Brand Identity — "The visual foundations: logo system, colour, type, and guidance that make a young company look established."
2. Website Design — "Bespoke marketing sites that explain the offer quickly, feel effortless to use, and turn visits into enquiries."
3. Product and App Design — "Clear, friendly interfaces for apps, dashboards, and customer portals, designed around real tasks."
4. Packaging Design — "Shelf and unboxing systems that look considered from three metres away and still read clearly in the hand."

On desktop, hovering a row reveals or enlarges a photographic placeholder thumbnail associated with that service, floating near the cursor or expanding within the row, while the title shifts slightly and the circular button fills or rotates its arrow. The thumbnail follows the pointer with a smoothed lag rather than snapping. On touch devices there is no hover reveal; each row instead shows a static labelled placeholder strip beneath its description. Rows are links to the enquiry anchor, not expandable accordions; do not hide the descriptions behind clicks.

## §6 Featured work showcase

A featured-work section presents four fictional projects as a large showcase. An eyebrow reads "Latest work" with a counter in the form "/ 01" through "/ 04" and a small "Scroll" hint. Each project occupies a large panel with a full-bleed labelled image placeholder, the project name in heading type, a category line, and a "View project" circular button. Fictional projects are: "Fernwick Botanics" (brand identity and packaging), "Alto Haircare" (e-commerce website), "Kindred Journal App" (product design), and "Puddle and Pine Studio" (website and identity).

As the visitor scrolls, the showcase moves through the four projects: the image panels translate horizontally or crossfade with a clip reveal while the counter updates, and the active project title rolls or fades to the next. Implement this as a scroll-driven sequence pinned for its duration on desktop, with progress tied to scroll position and no autoplay. On mobile, simplify to a vertical stack of the four project cards with the counter shown statically on each card; do not pin or hijack scrolling on small screens. A "Coming soon" muted label may appear on the final card. Project cards link to `.example` placeholder destinations only.

## §7 Principles

A principles section headed "Why considered design pays for itself" lists four numbered principles in a two-by-two grid or staggered columns: "Decisions before decoration", "Polish with a purpose", "A process you can follow", and "Made to launch, built to last". Each principle has a short supporting sentence written in the same calm voice, for example "Each choice should make the business easier to grasp, easier to believe, and easier to buy from." A longer paragraph explains the approach from first strategy call to final handoff, and a text link "See how we work" with an animated underline sits below. Numbering uses small bronze numerals. Cards, if used, are flat ivory or sage-tinted panels with hairline borders, not drop-shadowed boxes.

## §8 Testimonials

A client-feedback section on a charcoal or deep taupe field with ivory text. An eyebrow reads "Client feedback" and a lead line reads "Working with them changed how customers see us." Three fictional testimonials appear as large quote text with attribution beneath: "Our new site finally matches the service we deliver: calm, clear, and easy for clients to explore." — Mara Ellison, Chief Executive, Northgate Property Group. "Thoughtful, precise, and a pleasure to work with; the identity they built finally looks like the business we want to become." — Ana Beltran, Co-founder, Casa Verde. "A tight timeline, a full brand and website, and copy that sings. I recommend them without hesitation." — Samir Haddad, Co-founder, Brightcard. Quotes may be shown one at a time with manual previous and next controls, or as a staggered three-column layout; if a slider is used it must not auto-advance faster than a reader can finish a quote, and it must pause on hover and focus. Small portrait placeholders, labelled as headshots with square crops, may accompany each attribution.

## §9 About statement

An about section headed "Considered design, delivered gently" with the line "Designed around people, finished with intention." Two columns of copy describe a small, non-egotistic team that listens closely: "We build identities, websites, product experiences, and packaging for founders who want to look as capable as they already are. Ego stays out of the room: the work exists to help your business explain itself, reach the right people, and feel proud in public." Two photographic placeholders flank the text, labelled "Placeholder: designers reviewing wireframes at a shared table, 4:3 crop" and "Placeholder: printed packaging samples in sage and sand, 4:3 crop", with gentle parallax at different rates. A "More about us" underlined text link closes the section.

## §10 Closing call to action

The closing section is a large charcoal panel or ivory panel with charcoal type, dominated by the oversized heading "Let us build the next version of your brand." set in cropped display type across the full width. Above it, a short line reads "Tell us where the brand needs to go next and we will reply with a tailored estimate within one working day." A prominent pill or circular "Enquire" button links to `mailto:hello@lumenloam.example`. The heading words reveal with a masked rise as the section enters the viewport. Keep generous empty space around the heading; this section should feel like a poster, not a form. There is no contact form on this page.

## §11 Footer

The footer sits on charcoal with ivory text, or continues the closing panel without a visible seam. It contains a numbered sitemap in large type: "01. Home", "02. Services", "03. About", "04. Work", "05. Contact", each row with a hairline rule and the same rolling-label hover as the header. Beside or below the sitemap are three small columns: "Contact" with `hello@lumenloam.example`, "Connect" with fictional social links to `https://social.example/lumenloam` labelled Instagram and LinkedIn, and "Others" with a Privacy Policy link to `https://lumenloam.example/privacy`. A subscribe line may appear as plain text with an email input and submit button that does nothing beyond showing a fictional confirmation message; it must not send data anywhere. The very bottom carries an enormous cropped wordmark, "Lumen & Loam", spanning the full width and bleeding off the bottom edge, with a small copyright line "Lumen and Loam Studio, all rights reserved." above or beside it.

## §8A Motion Table

Motion evidence is graded in this order: rendered observation first, then measured stylesheet values, then script literals, then general impression. Anything not observed or measured is written as "not recorded" and must not be invented. Rendered observation confirmed the signature ease in practice: desktop navigation rolls and arrow slides ran as 550 ms transform transitions, image panels faded in over 500 ms, and on mobile the circular-button arrows repeatedly transitioned over 500 ms with a 350 ms delay, alongside 600 ms colour transitions and a small number of 1200 ms opacity fades. Counts of repeated hover-triggered transitions are not a design requirement; the durations and easings are.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Header nav label, hover | Clipped two-line label rolls up, duplicate rolls in; arrow slides diagonally | 550 ms transform observed on desktop; 500 ms in stylesheet | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered observation, then measured stylesheet |
| Circular arrow button, hover | Arrow pair slides through the circle; button surface transitions | 500 ms transform with 350 ms delay observed on mobile; 850 ms button transform in stylesheet | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered observation, then measured stylesheet |
| Small icon and link shifts, hover | Transform nudge on arrows and inline icons | 250 ms transform | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet transition |
| Text link underline, hover | Underline scales out to the right, then regrows from the left | Duration not recorded in stylesheet; keyframe stops at 0, 49.9, 50, and 100 percent | not recorded | Measured stylesheet keyframes |
| Fade reveals on scroll | Image panels and section content fade from transparent to full | 500 ms opacity observed for image panels; 300 ms to 500 ms in stylesheet; occasional 1200 ms opacity fade observed on mobile | ease for image fade; signature ease elsewhere | Rendered observation, then measured stylesheet |
| Image panel reveals on scroll | Transform rise or clip reveal of placeholder panels | 600 ms to 800 ms transform | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet transition |
| Staggered children in menus and lists | Successive items delayed in small steps | Delays of 150 ms, 250 ms, and 350 ms measured in stylesheet | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet transition-delay |
| Mobile menu open | Overlay fades, panel rises, titles, labels, arrows, and rules stagger in | 800 ms default tween, stagger steps of about 50 ms to 80 ms per item | Custom ease matching cubic-bezier(0.215, 0.61, 0.355, 1) | Script literal |
| Mobile menu close | Overlay and panel reverse out | 600 ms default tween | Custom ease as above | Script literal |
| Service row thumbnail follow, pointer move | Floating thumbnail trails the cursor with smoothed lag | 400 ms to 600 ms quick-follow tween | power3.out | Script literal |
| Button background sweep, hover | A fill layer sweeps across the button and exits on leave | 600 ms each direction | Custom ease as above | Script literal |
| Featured-work showcase, scroll | Panels translate horizontally with scroll progress; counter updates | Tied to scroll distance, no fixed duration | Linear scrub, ease none | Script literal |
| Project image entrance | Image slides in and clip-path opens to full frame | 1400 ms slide, 1800 ms clip reveal | Custom ease as above | Script literal |
| Page transition blocks, navigation | Column blocks clip open in a staggered sweep | 800 ms, stagger 24 ms per column | power3.out | Script literal |
| Shared-element image transition, navigation | Image morphs from card position to hero position | 1400 ms | expo.inOut | Script literal |
| Hero and about parallax, scroll | Image panels drift at differing rates | Tied to scroll, duration not recorded | not recorded | Observed structure; exact rate not recorded |
| Testimonial change | Quote crossfade or slide | not recorded | not recorded | Not observed with a measured value |
| Footer wordmark | Static cropped type, no entrance motion specified | not recorded | not recorded | Not observed with a measured value |

General motion character: one signature ease, cubic-bezier(0.215, 0.61, 0.355, 1), is reused for stylesheet transitions and registered as the default script ease, so hovers, reveals, menus, and page transitions all share the same soft, fast-start, long-settle feel. Smooth scrolling with inertia is present; keep it subtle and disable it under reduced-motion preferences. Nothing loops infinitely except, at most, a barely perceptible drift; there are no spinning badges, marquees with readable text, or bouncing elements in this specification.

## Responsive

Breakpoints measured in the stylesheet are 767 px and below for mobile, 768 px to 1199 px for tablet, and 1200 px and above for desktop, with hover-only effects gated behind a hover-capable, fine-pointer media query. The grid goes from twelve columns on desktop to eight on tablet to two on mobile, margins widen relatively on small screens, and the header height shrinks from about 9rem to about 7.2rem. Fluid root type scaling means headings shrink proportionally rather than jumping at breakpoints; body-large text steps from 2rem to 1.6rem on mobile.

On mobile: the header shows wordmark and burger only; the hero stacks statement, supporting copy, availability pill, then the two image placeholders full width; service rows keep numeral, title, and description with a static image strip and no cursor-follow thumbnail; the featured-work showcase becomes a vertical card stack with no pinning; principles stack in one column; testimonials stack or use manual controls with large tap targets; the closing heading wraps to two or three lines without horizontal overflow; the footer sitemap stays large and tappable, columns stack, and the cropped wordmark still bleeds off the bottom. Both a wide desktop layout and a narrow mobile layout were observed rendering completely, with the mobile page considerably taller because sections stack; no viewport timed out, so the stacking behaviour above is specified from observation rather than guesswork.

## What does not exist

- No cookie or consent banner, and no consent settings control of any kind.
- No contact form, quote calculator, or booking widget; enquiry is by fictional email link only.
- No pricing table or published prices; the pricing link is a text link only.
- No blog, journal, news grid, or article pages.
- No client logo wall, awards strip, statistics counters, or star ratings.
- No e-commerce, cart, checkout, or product catalogue; packaging is a service, not a shop.
- No chat widget, pop-up, exit-intent modal, or newsletter modal.
- No video background, audio, or autoplaying media of any kind.
- No dark-mode toggle; the ivory and charcoal sections are fixed by design.
- No search field, language switcher, or account sign-in.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per numbered part above, and footer. Use CSS custom properties for the seven palette colours, the signature ease, grid margins, and header height. Implement the rolling nav labels with clipped duplicate spans, the underline effect with a scaleX keyframe that exits right and re-enters left, circular buttons as real links with accessible names, and the mobile menu as a dialog-like overlay with focus trapping and Escape to close. Use an intersection observer or a scroll-animation library for reveals, parallax, the pinned featured-work sequence on desktop only, and the cursor-follow service thumbnail on fine pointers only. Placeholder boxes should be styled divs with a soft sage, sand, or taupe fill, a centred label describing the intended image, and the correct aspect ratio, so the layout is complete without any external assets. All fictional links use `.example` destinations and the only email is `hello@lumenloam.example`.

## Verify

- Header, hero, mission, services, featured work, principles, testimonials, about, closing call to action, and footer all appear in order, with the fictional copy given here and no real brand, project, client, or person named anywhere.
- Only the seven palette hex values appear; every other colour is an opacity derivative or described in words.
- Nav labels roll on hover, underlines exit and regrow, circular buttons respond within the stated durations, and the signature ease is consistent across hovers and reveals.
- The mobile menu opens with staggered items, traps focus, and closes on Escape and on its close control.
- The featured-work counter advances from 01 to 04 while scrolling on desktop and the sequence does not pin or trap scroll on mobile.
- At 390 px wide there is no horizontal scrolling, body text remains at least 1.4rem equivalent, and tap targets are comfortably large.
- With reduced motion enabled, parallax and large translations stop and all content is visible immediately.
- No cookie banner, form, pricing table, logo wall, or autoplaying media exists anywhere on the page.
- Every email and external link uses a `.example` address, and every image is a labelled placeholder box with subject, aspect ratio, and crop.
