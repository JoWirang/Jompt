---
title: Velvet Anvil
sourceUrl: https://www.papertiger.com
siteType: Agency & Studio
author: agot
tags: agency, billboard hero, poster slider, stats marquee, dark footer
---

# Velvet Anvil

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Velvet Anvil, a fictional business-to-business web design and build studio. You reproduce layout, rhythm, colour, typography, and motion behaviour with measured precision, while every brand, person, client, project, place, and sentence of copy is invented for this build. Media is never a real photograph of a person and never a real client asset: every image and film is a labelled placeholder box with a short caption describing what belongs there, for example "Placeholder: fintech dashboard on a laptop, three-quarter view, 4:3 crop".

## Goal

Build one long, confident homepage. A visitor lands inside a full-viewport black billboard hero: a muted looping background film sits behind an enormous two-line uppercase headline, four small mono-spaced statistics anchor the corners, and a tilted poster card floats in the centre, cross-fading between fictional project covers. Scrolling is pinned through a tall hero track so the billboard scales and hands over to a white page. Below come a client wordmark strip, a draggable latest-work slider of ten project cards, a three-tab expertise section where each tab swaps a large poster, a three-card news row, a playful statistics marquee band, four testimonials, and a black footer with an oversized contact call to action. The feel is a design studio that sweats details: hairline rules, mono labels, pastel accent chips, and motion that is long, expo-eased, and deliberate rather than bouncy.

## Rules

- Fictionalise everything. The studio is Velvet Anvil. Clients, people, projects, and places are invented names written for this page. No real company, person, city, or product name appears anywhere in the build.
- No prices, fees, budgets, or funding figures appear on the page at all. Statistics are plain counts only, such as years, projects, awards, and countries.
- Contact details are fictional. The only email address is hello@velvet-anvil.example and it must never sit at the end of a sentence. There is no telephone number anywhere; area-code jokes in the statistics band use invented three-digit codes in parentheses with no subscriber number.
- Every photograph and film is a labelled placeholder box. Never use a portrait of a real person, never hot-link stock imagery, and never leave an empty grey rectangle without its caption.
- Honour the measured values in this specification exactly: durations, delays, staggers, and easing curves are given in milliseconds and cubic-bezier form. Do not substitute vague words such as smooth or snappy for a measured value.
- Respect prefers-reduced-motion in full, as detailed in the motion table. The reference contains a small number of reduced-motion rules; the fuller fallback in this specification is a requirement you add, not only a behaviour you copy.
- States that could not be observed are labelled "not recorded" in the motion table. Build them to the stated values and do not invent extra choreography for them.
- Keep the page self-contained: one HTML document, embedded styles, embedded scripts, a system sans fallback stack plus one mono-spaced face, and no build step.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet, are the only colours allowed:

- Ink black: #000000, hero and footer background, primary text on light sections.
- White: #ffffff, page background and text on black.
- Lavender accent: #9589d3, expertise tab and chip accent.
- Tart red accent: #fa435b, small highlights, active markers, hover fills.
- Rose accent: #f19ec2, poster and news chip accent.
- Pale pink: #ffdce0, soft section tint behind selected cards.
- Lagoon accent: #6dc9bc, expertise and testimonial chip accent.
- Lemon tint: #fdf9c9, statistics band tint.
- Mid grey: #333333, secondary text on white.
- Hairline grey: #cccccc and #dddddd, dividers and card borders.
- Muted slate: #5d6c7b, captions and inactive labels.

Typography uses three voices. Display headlines use a tight, heavy grotesque, uppercase, letter-spacing near zero, line-height 0.95 to 1.0; the hero display size is 6em at desktop, stepping to 5em and then 4em at narrower widths, and section display headings are 4em stepping to 3em, 2.5em, and 2em. Body text uses a neutral grotesque at a fluid base size with line-height 1.4. Labels, statistics, eyebrows, and metadata use a mono-spaced face at 11px to 12px, uppercase, letter-spacing 0.04em. One italic serif accent word may appear inside a display heading at inherited size. The layout is a fluid container with side padding of 2.5em at desktop, a twenty-four column grid with a 1.5em gutter, and section spacing in multiples of 2em. Corner radius is restrained: cards 0.75em to 1.25em, chips fully rounded, buttons fully rounded.

## §2 Header and navigation

The header is fixed to the top of the viewport, full width, height clamp(80px, 5em, 96px), z-index 99, pointer-events none on the bar itself and auto on its children, so the hero remains interactive between the logo and the links. Left sits the wordmark "Velvet Anvil" in the display face at about 1.25em. Centre-right sit four text links in mono uppercase: Work, Expertise, Agency, News. Far right sits a pill contact button labelled "contact" in lowercase mono. Over the black hero the header text is white; once the white page scrolls beneath it, the header inverts to black text and gains a hairline bottom border. That theme swap transitions opacity, colour, height, and border-colour over 400ms with cubic-bezier(0.76, 0, 0.24, 1). On narrow screens the four links collapse behind a "Menu" button that opens a full-screen overlay listing Work, Expertise, Agency, News, and Contact in large display type, followed by three social links and a "New business inquiries" line, with a Close control. The overlay behaviour values are in the motion table; its exact open choreography was not recorded, so build it to the stated values only.

## §3 Billboard hero

The hero section is a 300vh scroll track containing a sticky 100vh stage, minimum height 600px, black background, white text, overflow hidden. A muted, looping, autoplaying background film placeholder fills the stage at opacity 0.7 with mix-blend-mode screen, so it glows against the black rather than covering it; serve a lower-resolution source under 768px viewport width and a higher-resolution source above it, and if autoplay is blocked show the poster still and start the film on the first tap, click, or key press. Centred on the stage is a tilted poster card, width min(60vw, 52svh times 0.633, 429px), aspect-ratio 1.9 / 3, rotated -5 degrees, pointer-events none, cross-fading between six fictional project covers; pressing it scales it to 0.97. The headline is two stacked uppercase display lines, invented copy in the shape of "Clarity first" over "impact forever", with the second line optionally offset and given an alternate outline treatment. Four mono statistics sit in the stage corners: "18+ years", "600+ projects", "2 days without incident", and "0 scrubs", each with the number larger than its label. Beneath the headline, a one-sentence positioning statement reads in the shape of "Velvet Anvil is a strategic design partner helping brands win new customers, engage users, and infuriate their competition", followed by a small line "We work with brands that care about the details". As the visitor scrolls through the 300vh track, the stage content scales down slightly, the poster straightens, and the whole billboard hands over to the white page with a clip-path reveal; the measured clip and scale values are in the motion table. A visually hidden heading carries the full headline sentence for assistive technology while the visible lines are decorative fragments.

## §4 Client wordmark strip

Directly under the hero, on white, a strip of eleven fictional client wordmarks runs in a single row separated by hairlines, each wordmark a labelled placeholder box of equal height with the invented client name in mono type, for example Northbeam Health, Calder Capital, and Fernway Systems. The strip is quiet: no colour, opacity 0.5 at rest, full opacity on hover over 300ms ease. It does not auto-scroll at desktop; on narrow screens it becomes a slow horizontal marquee using the marquee keyframes in the motion table. Above the strip a mono eyebrow reads "Selected clients" and the strip is introduced by the line "We work with brands that care about the details" if that line is not already used in the hero; use it once only.

## §5 Latest work slider

A white section headed by a display heading "Latest work" and a supporting line "See how we have helped our clients grow". Below is a draggable horizontal slider of ten project cards. Each card is a tall placeholder cover image with a small arrow chip in one corner, a project title in display type, and a one-line description in body text. Invent ten projects in this shape: a product-filtering redesign for an optics maker, a care-platform site for a senior-health startup, a brand system for a venture firm, a private-markets platform with motion, a design system for a finance product, a brand and site for a mission-driven fund, a county-wide identity system, a brand refresh for an advertising platform, an animated site for a health-records startup, and a growth site for an advisory firm. Cards lift on hover: the cover scales inside its frame and the arrow chip fills with the tart red accent. Dragging uses inertia so the row glides and settles; the measured drag and settle values are in the motion table, and the exact throw distance was not recorded. A progress indicator under the row shows position as a thin track with a filled portion. Keyboard users can tab through cards and use arrow keys to move the row by one card.

## §6 Expertise poster tabs

A section headed "What do we do, exactly?" with a counter reading "01 / 03". Three tabs, Design, Build, and Plan, sit as large display words; selecting one swaps a large poster placeholder beside the text and cross-fades the copy. Design copy describes design systems that scale, art direction, responsive web design, and visual content, with machine assistance on planning and production volume while creative direction stays with the team. Build copy describes sites founders and marketers can update, test, and measure themselves, a background in full-stack development, and large migrations from older content platforms with every page reviewed before launch. Plan copy describes strategy grounded in the competitive landscape, project goals, and search and conversion planning, moving quickly and deliberately. Each tab has its own accent: lavender for Design, lagoon for Build, rose for Plan. The poster items enter with a staggered rise: transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) and opacity 800ms cubic-bezier(0.33, 0, 0.2, 1), delays stepping 0ms, 120ms, and 240ms across the three items; these rendered values were captured directly and outrank any stylesheet reading. Tab labels repeat as a small mono row under the poster. On mobile the poster stacks above the copy and the tabs become a horizontal scroll row.

## §7 News row

A section with a mono eyebrow "Latest news", a "View all news" link, and three news cards in a row. Each card has a category chip (News or Insights), a date in mono type, and a headline in display type. Invent three items: two launch announcements and one opinion piece about a public rebrand being judged by people who never asked for it. Cards have hairline borders, a pale pink or lemon tint on hover, and the headline underlines with a background-size sweep. Dates are written in full, for example "November 6" with a year, and are fictional. The first card may span wider than the other two on desktop, with its headline at 24px and line-height 1.15 on small screens.

## §8 Statistics marquee band

A full-bleed band, lemon tint or black depending on theme, carrying two counter-scrolling marquee rows of playful statistics separated by small icons: "18+ years", "600+ projects", an invented area code with a fictional city name, "8 boring stats", "zero scrubs", "6 countries", "3 dogs", "17 awards", "zero reptilians", "2 brothers", and similar invented entries, each entry a link to a relevant section. Horizontal rows use the marquee keyframes translating to var(--direction) over 70s and 140s linear infinite for the two speeds, with a 10s variant for a short row; a vertical variant translates on the Y axis over 40s linear infinite, direction down at 100 percent and up at -100 percent. Duplicate the list in the markup for a seamless loop and mark duplicates aria-hidden. Hovering pauses the row. This band is the one place the tone is openly jokey; keep the jokes invented and harmless.

## §9 Testimonials

A white section with four testimonials in a two-by-two grid on desktop, stacking on mobile. Each entry shows a small client wordmark placeholder, a quote of two to four sentences, the invented author name, their role, and their invented company. Write the quotes in the shape of praise for fresh and modern brand work, trust across a portfolio of launches, a smooth redesign process with thoughtful updates, and turning supplied designs into functional sites with care. Quotes are body text at 1.125em, author names in mono uppercase, and each card fades and rises on scroll entry with the standard reveal values in the motion table. No star ratings, no scores, no portraits.

## §10 Footer

The footer is black with white text. Top row: the four navigation links Work, Expertise, Agency, News, and Contact in display type. Middle: an oversized call to action in the shape of "Click here for new business inquiries" spanning the container width, with a pill button. Bottom row: a Privacy link, three social links, and a copyright line in mono type with an invented year and a wry invented tagline in the shape of "All rights reserved. All wrongs reversed." The email hello@velvet-anvil.example appears in the footer contact block mid-sentence, for example "Write to hello@velvet-anvil.example for new business", never as the final token of a sentence. Footer links underline on hover with the 750ms colour transition in the motion table.

## §8A Motion Table

Source labels: CDP rendered means captured from the running page; CSS measured means read from the stylesheet; JS literal means read from script code; not recorded means the state exists but its timing could not be observed, so the stated value is the build requirement. Reduced-motion fallback applies to every row: with prefers-reduced-motion reduce, remove transforms, clip-paths, marquees, and parallax, show final states immediately, keep opacity changes at 1ms or none, pause the background film on its poster, and make the slider a plain scrollable row.

| # | Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Hero display lines, transform and opacity | translateY(24px), opacity 0 to none, opacity 1 | 1000 / 0 / 120 | cubic-bezier(0.16, 1, 0.3, 1) transform; cubic-bezier(0.33, 0, 0.2, 1) opacity 800 | CDP rendered |
| 2 | Page load | Expertise poster items, transform and opacity | translateY(32px), opacity 0 to none, opacity 1 | 1000 / 0, 120, 240 / 120 | cubic-bezier(0.16, 1, 0.3, 1); opacity 800 cubic-bezier(0.33, 0, 0.2, 1) | CDP rendered |
| 3 | Scroll through hero track | Billboard stage, clip-path and transform | inset(0) scale 1 to inset(4%) scale 0.96 | 1400 scrubbed / 0 / 0 | cubic-bezier(0.4, 0.3, 0, 1) | CSS measured |
| 4 | Interval | Hero poster card, opacity cross-fade | opacity 1 to 0 to 1, rotate -5deg held | 500 / 0 / 0 | ease | CDP rendered |
| 5 | Pointer down | Hero poster card, scale | 1 to 0.97 | 200 / 0 / 0 | ease | CSS measured |
| 6 | Scroll | Header theme swap, colour and border | white text transparent border to black text hairline border | 400 / 0 / 0 | cubic-bezier(0.76, 0, 0.24, 1) | CDP rendered |
| 7 | Hover | Buttons and footer links, colour and background | ink to tart red accent fill | 750 / 0 / 0 | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| 8 | Hover | Nav links, transform and colour | translateY(0) to translateY(-2px) | 750 / 0 / 0 | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 9 | Scroll entry | Section headings and cards, opacity and transform | translateY(40px) opacity 0 to none opacity 1 | 1200 / 0 / 100 | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured |
| 10 | Scroll entry | Split headline words, transform | translateY(110%) to 0, masked | 1000 / 0 / 50 | expo.out | JS literal |
| 11 | Drag | Work slider row, transform with inertia | pointer follow to glide settle | 300 settle / 0 / 0 | power1.out; power1.inOut for snap | JS literal |
| 12 | Hover | Work card cover, transform scale | 1 to 1.06 inside frame | 1000 / 0 / 0 | cubic-bezier(0.19, 1, 0.22, 1), opacity 750 same curve | CSS measured |
| 13 | Tab select | Expertise poster swap, clip-path | inset(0 0 100% 0) to inset(0) | 1000 / 0 / 0 | cubic-bezier(0.87, 0, 0.13, 1) | CSS measured |
| 14 | Tab select | Expertise copy, opacity and transform | translateY(16px) opacity 0 to none opacity 1 | 600 / 0 / 0 | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 15 | Always | Statistics marquee rows, transform | translateX(0) to translateX(-100%) loop | 70000 and 140000 / 0 / 0 | linear | CSS measured |
| 16 | Always | Vertical marquee variant, transform | translateY(0) to translateY(-100%) or 100% loop | 40000 / 0 / 0 | linear | CSS measured |
| 17 | Hover | News card tint and headline underline | transparent to pale pink; underline width 0 to 100% | 400 / 0 / 0 | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 18 | Menu open | Mobile menu overlay, clip-path and links | inset(0 0 100% 0) to inset(0); links rise | 800 / 0 / 60 | cubic-bezier(0.76, 0, 0.24, 1) | not recorded |
| 19 | Scroll entry | Testimonial cards, opacity | 0 to 1 | 900 / 0 / 120 | ease | CSS measured |
| 20 | Page transition | Route change slide, transform and opacity | translateY(24px) opacity 0 to none opacity 1 | 600 / 0 / 0 | cubic-bezier(0.76, 0, 0.24, 1) | CSS measured |
| 21 | Hover | Client wordmarks, opacity | 0.5 to 1 | 300 / 0 / 0 | ease | CSS measured |
| 22 | Scroll | Hero statistics, opacity | 1 to 0 as stage hands over | 600 / 0 / 0 | ease | CSS measured |

Library note: the reference behaviour is consistent with a GSAP-style tween engine with scroll triggering, split-text masking, draggable inertia, and a smooth-scroll wrapper. Build with GSAP plus ScrollTrigger and Draggable if available, or with the free Web Animations API plus IntersectionObserver and a small inertia loop; either route must reproduce the table values exactly. Smooth scrolling, if added, must not hijack keyboard scrolling and must disable itself under reduced motion.

## Responsive

Breakpoints measured from the stylesheet: 992px and above is desktop; 991px and below is tablet; 767px and below is large phone; 479px and below is small phone, with an extra rule at 479px wide and 700px tall, and height-aware rules at min-height 887px and 1100px on desktop. At 991px and below the header height becomes 4em, the four nav links collapse behind the Menu button, the work slider cards narrow to about 70vw, and the expertise poster stacks above its copy. At 767px and below the hero display size steps to 4em, corner statistics move into a two-by-two grid under the headline, the poster card width follows the min() formula in section 3, news cards stack, and testimonials stack. At 479px and below container side padding becomes 1.25em, display headings step to 2em, and the footer call to action wraps to three lines. A mobile viewport check at 390 by 844 showed no horizontal overflow; keep overflow-x hidden on the body and test the marquee rows and slider for sideways scroll leaks. Touch targets are at least 44px; the draggable slider must still allow vertical page scroll on touch.

## What does not exist

- No pricing table, rate card, or budget selector anywhere.
- No contact form on the homepage; contact is a link and an email address only.
- No blog index on the homepage beyond the three news cards.
- No team grid, portrait photography, or named staff list.
- No cookie banner, chat widget, or newsletter signup in the observed homepage.
- No dark-mode toggle; black and white sections are fixed by design.
- No search field, filter bar, or pagination on the homepage work slider.
- No video controls on the hero film; it is muted, looping, and decorative.

## Build

Build one self-contained HTML document with embedded styles and scripts. Structure: fixed header, mobile menu overlay, main containing hero track with sticky stage, client strip, work slider, expertise tabs, news row, statistics marquee, testimonials, and footer. Use semantic landmarks, one h1, section headings in order, alt text on every placeholder box describing the intended image, and aria-hidden on duplicated marquee content. Implement the motion table with a tween engine or the Web Animations API, scroll triggers with IntersectionObserver or a scroll-linked library, drag with pointer events and inertia, and tab logic with proper tablist roles and arrow-key support. The hero film placeholder is a labelled box with a play-state note; if a real muted loop is supplied later it must keep the opacity, blend mode, poster fallback, and reduced-motion pause described above. All copy is invented in the shapes described; do not copy sentences from any real site.

## Verify

- Header, hero, strip, slider, tabs, news, marquee, testimonials, and footer appear in that order with no extra sections.
- Every colour on the page matches a section 1 token; no other hex values appear.
- Hero poster cross-fade, tab swap, slider drag with inertia, marquee loop, and header theme swap match the motion table durations and easings when measured in browser tooling.
- With prefers-reduced-motion reduce, marquees are static, the film shows its poster, reveals appear instantly, and no element is left invisible.
- At 390 by 844 there is no horizontal overflow, the menu overlay opens and closes, and all touch targets are at least 44px.
- Keyboard only: nav, menu, slider cards, tabs, news cards, and footer links are reachable with a visible focus ring, and tabs respond to arrow keys.
- No real brand, person, client, city, price, telephone number, or external image appears; the only email is the fictional example address mid-sentence.
- The page works with scripts disabled: all copy, cards, and footer links remain readable in document order.
