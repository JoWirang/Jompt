---
title: Brightcause Studio — Branding for Good
sourceUrl: https://www.hyperakt.com/
siteType: Agency & Studio
author: tole
tags: branding, nonprofit, agency, portfolio, editorial
---

# Brightcause Studio — Branding for Good

## Role

You are a front-end developer building a single-page marketing homepage for a fictional branding agency that works only with nonprofits, foundations, and arts organisations. Build it as one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the menu overlay and scroll-aware header. Every brand, client, person, publication, award, and statistic named below is fictional; use exactly the fictional names given here and invent no real organisations.

## Goal

Recreate the structure, rhythm, and feel of a bold, editorial, purpose-driven agency homepage: a dark indigo hero with an oversized headline, a bright self-assessment strip, a long stream of large featured case-study cards, an insights row, a testimonial beside a newsletter form, a values statement, a news list, a closing call to action, and a dense multi-column footer. The page should feel confident, warm, and print-like rather than corporate: huge type, flat colour fields, generous whitespace, pill-shaped arrow buttons, and colour that changes section by section.

## Rules

- Use only the fictional copy, names, and labels in this specification. Do not add real client names, real publications, real awards, or real social handles.
- Media are labelled placeholder boxes, never external images. Each placeholder states what artwork would sit there, keeps the stated aspect ratio, and uses flat colour from the palette with simple geometric shapes drawn in CSS or inline SVG.
- Links are in-page anchors or fictional `.example` addresses only, for example `hello@brightcause.example` and `https://brightcause.example/work`. Never link to a real website.
- No cookie banner, consent bar, pop-up, chat widget, loader, spinner, or skeleton screen anywhere on the page.
- Motion must follow the measured timings in §8A exactly. Do not invent additional animation durations; anything not listed there stays still or uses the shared 500 ms ease.
- Respect `prefers-reduced-motion`: disable the fade-in, menu slide, and hover transitions for users who request reduced motion.
- Keep the page fully usable with JavaScript disabled except for the menu overlay, which must still expose its links in the footer.

# Replica Specification

## §1 Palette and type

Measured palette — use at most these seven colours, plus black and white only as text neutrals where a section needs maximum contrast:

- Warm cream `#fffcf1` — the default page background and the text colour on dark sections.
- Deep indigo `#0f0450` — the hero, menu overlay, and footer background; also the main text colour on cream.
- Signal orange-red `#ff4d00` — the single accent: logo mark, arrow buttons, hover states, and small labels.
- Soft lavender `#b9adfb` — case-study colour fields and the assessment strip background tint.
- Pale sky `#7cddf2` — case-study colour fields and secondary section text accents.
- Marigold yellow `#ffd549` — case-study colour fields and highlight shapes.
- Acid lime `#ddfc79` — sparing highlight shapes and one case-study field.

Type character, described rather than named: headings use a warm, slightly condensed grotesque sans with tight letter-spacing and a line-height near 1.0–1.05, set very large and often sentence case. Body copy uses a neutral humanist sans at a comfortable reading size with line-height around 1.4. Small section labels use the same sans in a medium weight, sometimes uppercase with modest tracking. A serif is not used; the editorial feel comes from scale contrast, not from a display serif. Use a system sans stack that matches that character; do not load a proprietary typeface.

Measured fluid type scale to reproduce with `clamp()` or viewport-based `calc()`:

- Hero headline (H1): about 50 px on a 320 px phone, about 70 px at 375 px, growing fluidly to about 128 px at 1440 px and capping near 200 px on very wide screens. Line-height 1.05, tightening to 1.0 above 1600 px.
- Section headings (H2): about 30 px on small phones, about 40 px at 375 px, about 80 px at 1440 px, capping near 140 px.
- Card titles (H3): about 30 px small, 40 px at 375 px, 80 px at 1440 px.
- Sub-headings (H4–H6): roughly 24–28 px on phones growing to 28–50 px on desktop.
- Body sizes: large body about 20 px growing to 28 px; standard body about 18 px growing to 24 px; small body about 16 px growing to 22 px.
- Pull-quote: about 26 px on phones, 32 px at 375 px, 40 px at 1440 px, capping near 60 px.
- Small labels: about 18–24 px. Navigation height is 60 px.

Spacing: a fluid page gutter that starts near 12–16 px on phones and grows to roughly 76 px at 1440 px and beyond. Section padding is generous — roughly 50 px vertical on phones, 100 px on desktop, up to 200 px for the largest statement sections. Corners are mostly square; the exceptions are fully round pill buttons (40 px radius or 50% on circular arrow discs) and a barely-rounded 3 px radius on form fields. Cards and images have square corners.

## Header and menu overlay

A fixed header, 60 px tall, transparent over the hero at first, containing: at the left, a compact wordmark "Brightcause" with a small orange-red geometric mark (a square with a quarter-circle cut out, drawn as inline SVG); in the centre-right on desktop, text links Services, Work, Insights, Brand Score; at the far right, a Contact link and a pill-shaped "Open Menu" toggle button. Header text starts cream on the indigo hero. As the visitor scrolls, the header background and inner bar slide/translate as one unit (see §8A) so a solid bar settles behind the links; link colour transitions on hover to the accent over 500 ms ease.

The "Open Menu" toggle opens a full-screen indigo overlay that slides down from above the viewport (translateY from −100% of its height to 0) over 500 ms ease. Inside, oversized cream links stack vertically: Services, Work, Insights, Brand Score, About, Careers, News, Contact, each with a 500 ms colour transition to orange-red on hover. The toggle label switches to "Close Menu" while open, its own colour transitioning over 1000 ms ease. The overlay traps focus while open, closes on Escape, and returns focus to the toggle. On mobile the centre links disappear and only the wordmark and toggle remain.

## Hero

Full-width deep indigo `#0f0450` section with cream text, padded by the fluid gutter, starting below the fixed header. The H1 reads "Brave branding from the inside out" in the oversized fluid size, wrapping over roughly three lines on desktop and four on mobile, left-aligned, occupying most of the width. Beneath it, a large-body paragraph, maximum width about 60% of the container on desktop and full width on mobile: "We help purpose-driven organisations find the clarity and confidence they need to claim their place in the world." Below the paragraph sits a pill-shaped arrow button labelled "See What We Do": cream outline, cream label, and a circular disc containing a right-pointing arrow; on hover the disc fills orange-red and the arrow's stroke and fill transition over 300 ms ease. The whole hero content fades in on load (see §8A). A decorative row of flat geometric shapes — quarter-circles, squares, and a semicircle in lavender, sky, marigold, and lime — sits at the hero's lower edge as a labelled placeholder strip: "[Placeholder: geometric brand-pattern strip]".

## Brand Score assessment strip

Directly under the hero, a contrasting strip (lavender field with indigo text) laid out as a two-column row on desktop: left, the question "How confident do you feel about your nonprofit's brand?" in sub-heading size with a supporting line "Learn in five minutes."; right, a pill arrow button "Evaluate Your Brand" in indigo outline. On mobile the question stacks above the button, full width. This is a link card, not a form; no inputs here.

## Featured Work

A cream section headed "Featured Work" in the H2 size, with the heading left-aligned and generous space above. Below it, a vertical stream of six large case-study cards, one per row, each card a single link. Each card contains: a wide image placeholder at a 2:1 aspect ratio (labelled, flat colour field with simple shapes and the fictional client wordmark set in type), then below the image a card title in H3 size and a one- or two-sentence description in standard body size. On desktop the image spans roughly two-thirds of the container width and alternates alignment — odd cards flush left, even cards pushed right — so the stream zig-zags down the page; the title and description sit under the image, aligned with it. On mobile every card is full width, stacked.

Hover behaviour on desktop: a second placeholder layer fades in over the card image (opacity 0 to 1 over 300 ms ease) showing an alternate colour field, and a circular arrow badge fades in at the image corner (opacity over 300 ms ease); the card title colour transitions to orange-red over 500 ms ease. On touch devices there is no hover layer; the first placeholder simply shows.

The six fictional case studies, in order, with their placeholder colour fields:

1. Harborlight Community Trust — lavender field. "A refreshed identity to mark a century of neighbours looking out for neighbours across the harbour districts."
2. The Meridian Foundation — marigold field. "A global funder steps out of the spotlight so the grantees advancing fairness can take centre stage."
3. Civic Voice Alliance — sky field. "Telling a powerful story about one alliance's singular role in the work of social change statewide."
4. Climate Lantern — lime field. "Redefining climate giving with a brand built to inspire immediate and far-reaching action."
5. Classroom Cart — lavender field. "After twenty years of bringing joy to classrooms, a beloved education charity reintroduces itself with a fresh face."
6. Mara for Mayor — marigold field. "A first-time candidate, uniquely placed to bridge the divides tearing her city apart."

After the sixth card, a centred pill arrow button "More Work" links to `https://brightcause.example/work`.

## Insights

A cream section headed "Insights" (H2), followed by three article cards in a row on desktop, stacked on mobile. Each card: a 4:3 placeholder illustration (labelled, flat shapes — a pitch diagram with connected dots, a single flower in a sunbeam, and an open book with a speech bubble respectively), an article title in sub-heading size, and a one-line standfirst in small body size. The fictional articles:

1. "The World Cup of Branding" — "What purpose-driven brands can learn about why football fans stay loyal to their teams."
2. "Do You Really Need a Tagline?" — "Nonprofits often chase the perfect short phrase, but does it add clarity?"
3. "Is It Time to Ditch Your Mission Statement?" — "Why purpose and promise communicate what mission and vision often can't."

Article titles transition colour to orange-red over 500 ms ease on hover. A "More Insights" pill arrow button sits below the row.

## Testimonial and newsletter

A two-column section on a pale sky-tinted cream background. Left column: a large pull-quote in the quote size — "Brightcause's newsletter is one of many missives I receive from design firms, but one of only a few I read regularly with interest." — attributed to "June Okafor, editor of The Daily Margin and author of twelve books on design" in small body size. Right column: the line "Get our insights delivered to your inbox as soon as they drop!" followed by a simple form with two labelled required fields, Email Address and First Name, and a pill submit button "Sign Up". Inputs are cream with a 1 px indigo border and 3 px radius; on focus the border transitions to orange-red over 500 ms ease. Submitting shows an inline thank-you message in place of the form; nothing is sent anywhere. On mobile the quote stacks above the form.

## Values statement

A full-width indigo section with cream text and the largest vertical padding on the page. H2: "Founded by newcomers. Women-owned. Driven by purpose." Below, a large-body paragraph: "We believe everyone, regardless of identity, should have the freedom and opportunity to pursue their dreams without fear. We work with clients who agree." Two pill arrow buttons follow: "Our Founding Story" and "Our Clients". Beneath the buttons, a quiet grid of twenty-eight small client wordmark placeholders — plain text wordmarks in cream at low opacity, four to seven per row depending on width, each a fictional name such as Harborlight, Meridian, Civic Voice, Climate Lantern, Classroom Cart, Northgate Arts, Riverbend Health, and twenty more in the same spirit. These are text only, no logos, no links.

## News

A cream section headed "News" (H2) with three press items as large text links, each with a small orange-red source label above the headline: "Brightcause's work for Civic Voice Alliance named a finalist in the 2025 Lantern Awards" (source: The Lantern Awards); "Why nonprofit marketers should think of their organisations as living beings, by Brightcause partner Dana Whitfield" (source: Campaigns Weekly); "Brightcause wins silver at the 2024 Prism Awards for two rebrands" (source: Prism Awards). Headline colour transitions to orange-red over 500 ms ease on hover. A "More News" pill arrow button closes the section.

## Closing call to action

A marigold `#ffd549` full-width section, indigo text, centred: H2 "Ready to unlock the potential of your nonprofit's brand?" and a solid indigo pill arrow button "Reach Out" with cream label, linking to `mailto:hello@brightcause.example`.

## Footer

Deep indigo background, cream text, dense and editorial. Top area: four link columns with small uppercase headings — Work (Services, Work, Insights, Brand Score); Issues (Cities, Culture, Democracy, Education, Environment, Health, Economic Justice, Legal Justice, Rights, Social Justice, Technology); About Us (About, Our Story, Our Values, Careers, Library, News, Work Archive, Lunch Talks); Connect (Contact, LinkedIn, Instagram — both pointing to `https://brightcause.example/social`). Footer links transition colour to sky `#7cddf2` over 500 ms ease on hover. Below the columns, a newsletter mini-row: label "Receive Brightcause Insights" with an email field and arrow submit. Bottom row: the wordmark, "© Brightcause 2026", and the line "Brightcause is a certified women-owned business enterprise." in small body size. On mobile the columns collapse to two, then one, with the Issues list remaining fully visible.

## §8A Motion Table

Timings below are reconciled from rendered observation first, then measured stylesheet values. Consent, loader, spinner, and skeleton artefacts were excluded from the counts; none were part of the genuine motion. Interrupted hover transitions that reversed mid-flight produced shortened durations in observation; the intended full durations are the round values listed. Anything not listed is not recorded and must not be animated with an invented duration.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Hero content wrapper (two fade-in layers) | Opacity 0 → 1, fill forwards | 500 ms | 300 ms | linear at effect level, ease per keyframe |
| Scroll | Header background bar and inner bar | TranslateY settle as solid bar appears behind links | 500 ms | 0 ms | ease |
| Click "Open Menu" | Full-screen menu overlay | TranslateY −100% → 0 slide-down | 500 ms | 0 ms | ease |
| Click menu toggle | Toggle button colour | Colour change between states | 1000 ms | 0 ms | ease |
| Hover | Navigation and footer links | Colour to accent (or sky in footer) | 500 ms | 0 ms | ease |
| Hover | Case-study card title, article title, news headline | Colour to orange-red | 500 ms | 0 ms | ease |
| Hover | Case-study image alternate layer | Opacity 0 → 1 | 300 ms | 0 ms | ease |
| Hover | Case-study circular arrow badge | Opacity 0 → 1 | 300 ms | 0 ms | ease |
| Hover | Arrow-button disc icon paths | Stroke and fill colour change | 300 ms | 0 ms | ease |
| Hover | Logo mark paths | Path shape (`d`) and stroke-opacity morph | 500 ms | 0 ms | ease |
| Focus / hover | Form fields and buttons | Background, border, and text colour | 500 ms | 0 ms | ease |
| — | Blinking caret-style keyframe exists in the stylesheet (opacity 0 → 1, alternate, infinite) | 2000 ms | 1000 ms | linear — only if a text-caret motif is used; otherwise omit |
| Scroll reveal of sections below the hero | — | not recorded |
| Parallax, marquee, carousel, or auto-playing media | — | not recorded; do not add |

The shared transition token behind most rows is 500 ms; the faster 300 ms token is reserved for image overlays, arrow badges, and icon strokes. Keep that two-speed system and nothing else.

## Responsive

Observed at desktop 1440×900 and mobile 390×844; both viewports rendered the full page (roughly 10,600 px tall on desktop, 11,400 px on mobile) with the same sections in the same order. Measured breakpoints in the stylesheet cluster at 400, 450, 500, 600, 700, 768, 800, 900, 1000, 1024, 1100, 1200, 1400, and 1600 px, with fluid type anchors at 320, 375, 1440, and 2880 px. Tablet behaviour between the two observed viewports is breakpoint-inferred, not directly observed: around 768–1024 px the case-study images widen toward full container width, the insights row moves from three columns to one, footer columns drop from four to two, and the header centre links give way to the menu toggle. On mobile: single column throughout, hero headline near 70 px, case cards full width with no hover layer, assessment strip and testimonial stack vertically, and the menu overlay covers the full screen. No horizontal scrolling at any width; placeholder boxes keep their aspect ratios with `aspect-ratio` and never overflow the gutter.

## What does not exist

No cookie or consent banner. No loader, preloader, spinner, or skeleton screen. No carousel, slider, marquee, or auto-playing video. No pricing table, shopping cart, or checkout. No search box. No chat widget. No modal other than the full-screen menu overlay. No parallax scrolling and no scroll-jacking. No real client logos, photographs, or external media of any kind — placeholders only. No dark-mode toggle; the indigo sections are part of the design, not a theme.

## Build

Build one HTML file with embedded CSS and a short script for the menu overlay, header scroll state, and newsletter thank-you message. Use CSS custom properties for the seven palette colours, the fluid gutter, and the two transition tokens (500 ms and 300 ms, both ease). Use semantic landmarks: header, nav, main, section with labelled headings, footer. Every placeholder is a `div` with `role="img"` and an `aria-label` describing the artwork, containing its visible label text. Arrow buttons are a single component: pill outline, label, circular disc with inline SVG arrow. Ensure visible focus states (2 px orange-red outline offset by 2 px) on every interactive element, sufficient contrast for cream on indigo and indigo on cream/marigold, and alt-equivalent labels for all placeholders. The fictional contact address is `hello@brightcause.example`; all other links are anchors or `https://brightcause.example/...` paths.

## Verify

Check that: the hero headline scales fluidly and never overflows at 320, 390, 768, 1024, and 1440 px widths; the menu overlay slides down in 500 ms, traps focus, and closes on Escape; the hero fades in once after a 300 ms delay over 500 ms; card hover layers and arrow badges fade in 300 ms while titles change colour in 500 ms; no element animates with any duration other than 300, 500, or 1000 ms (plus the optional 2000 ms caret blink); the palette uses no colours beyond the seven listed plus black/white neutrals; every name, client, award, and publication is fictional; every link is an anchor, a `mailto:` to the `.example` address, or a `brightcause.example` URL; placeholders keep 2:1 (case studies) and 4:3 (insights) ratios; and with reduced motion enabled, all transitions and the fade-in are disabled while the page remains fully readable.
