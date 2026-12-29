---
title: Northlight Climate Venture Builder
sourceUrl: https://marble.studio
siteType: Landing Page
author: tole
tags: climate, venture, founders, deeptech, landing
---

# Northlight Climate Venture Builder

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for a fictional climate venture builder. Work only from this specification. Every brand, person, company, product, place, statistic, quotation, and contact detail below is invented for the replica; do not substitute real organisations, real product names, or real copy.

## Goal

Recreate the feel of a bold, editorial landing page that recruits scientists, engineers, and operators to found deep-technology companies aimed at cutting emissions and removing carbon. The story runs in one confident sweep: a photographic and moving-image hero with an oversized stacked headline and a single application call to action; a light section explaining a twelve-month company-building programme; a second photographic section inviting unconventional applicants, with a founder quotation overlaid or set beside the image; a very large closing statement about taking on the defining problem of the century, with another application action; a newsletter sign-up; and a dense dark footer with navigation columns and a fictional address. The page alternates full-bleed imagery, white, and near-black, uses very large tight headlines, small uppercase labels, pill buttons, and restrained purple and red-orange accents. It should feel urgent and optimistic rather than corporate: short declarative lines, generous white space, and type doing most of the visual work.

## Rules

- Build one self-contained page; no external images, fonts, scripts, or data calls.
- Use labelled placeholder boxes for every photograph, logo, portrait, and diagram. Each placeholder states what it represents, for example `[Photo placeholder: researchers beside prototype equipment]`.
- All links are inert placeholders using `.example` addresses only, for example `https://northlight.example/apply`. Any email shown uses an `.example` domain.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, pricing table, checkout, or application form beyond the newsletter field specified below. None of those belongs in this replica.
- Keep the fictional copy supplied here. Do not invent extra statistics, awards, certifications, investor names, or portfolio companies beyond the placeholders and examples specified.
- Motion must follow the measured table in §8A. Where a timing is marked not recorded, do not invent a millisecond value; use an instant state change or omit the effect.
- Respect reduced-motion preferences: stop entrance movement and hover transforms when the visitor requests reduced motion, while keeping all content visible.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as the only literal colours in the build:

- Page background white: `#ffffff`
- Primary ink, a soft near-black: `#262626`
- Deep section background, a darker near-black: `#0e0e0e`
- Pale grey for light fills and hairlines on white: `#f4f4f4`
- Mid grey for secondary text on dark: `#9c9c9c`
- Violet accent for themed highlights and selected actions: `#781edc`
- Red-orange accent for error states and sparing highlights: `#fe3514`

Everything else is derived with opacity from these values: hairline borders are primary ink at low opacity on light sections and white at low opacity on dark sections, photographic overlays are deep near-black at partial opacity, and disabled or muted states use mid grey. Do not introduce additional literal colours for charts, icons, or gradients; describe any photographic colour in words inside its placeholder label.

Type character: a clean grotesque sans-serif throughout, in regular, medium, and bold weights, with a slightly more characterful grotesque for display headlines if available from system fonts; no proprietary font names. Headlines are very large, bold, tight in letter-spacing and line height, and often stacked one or two words per line. Section headings are large and sentence case or title case. Eyebrow labels are small, medium weight, uppercase, and letterspaced. Body copy sits at a comfortable reading size with relaxed line height. Navigation links and footer links are small and quiet until hovered. Buttons are pill-shaped with medium-weight labels and a small circular marker or arrow where specified.

Layout character: a wide container with consistent side padding of roughly five percent of the viewport width, full-bleed photographic bands, and sections separated by large vertical padding rather than heavy rules. Two-column splits pair a heading on one side with explanatory paragraphs and a text link on the other. Cards, where used, are flat with thin borders and modest corner radius. The overall impression is editorial, spacious, and mission-led.

## §2 Header and navigation

A slim top bar sits over the hero photograph, transparent at first, with the fictional wordmark "Northlight" at the left as a text placeholder `[Logo placeholder: Northlight wordmark]`. Navigation items read About, Companies, How It Works, Opportunities, Careers, and Community. At the right is a pill button "Apply". Links are white over the photograph and gain an animated underline on hover using the measured timing in §8A. The header should remain legible when the page scrolls into light sections, switching to primary ink on white if a sticky treatment is implemented; the exact scroll-triggered header timing is not recorded, so switch instantly rather than inventing a duration. On narrow screens the centre links collapse behind a menu button labelled "Menu"; the expanded panel is a full-height overlay with the same items stacked in large type, plus FAQ, Careers, and Apply at the bottom, over a photographic placeholder background. Opening and closing the mobile menu uses the measured opacity and transform timings in §8A where they apply; otherwise switch instantly.

## §3 Hero

The hero is a full-viewport photographic and moving-image band: `[Video placeholder: slow aerial footage over a renewable-energy installation under a dramatic sky, with a still photographic fallback]`, darkened with a deep near-black overlay so white type stays legible. Near the lower left, an oversized headline stacks in short lines: "Tackle" / "Tough" / "Climate" / "Challenges". Each line is bold, white, and tight, entering with the staggered delay pattern recorded in §8A. Beside or below the headline, a supporting paragraph reads: "We team up with researchers, engineers, and operators to create companies that cut emissions, pull carbon from the air, and cool the planet." A single pill button "Apply Now" follows, white with primary-ink text, with a small arrow that shifts on hover. No secondary action, statistic row, logo strip, or scroll indicator is required in the hero. On narrow screens the photograph crops to a tall portrait placeholder, the headline remains stacked at a reduced size, and the paragraph and button sit below it in one column.

## §4 Build a climate company

A light section on white. Heading: "Build a Climate Company". The layout pairs the heading on the left with three short paragraphs on the right. First paragraph: "Over twelve months, you will work with our team to surface high-impact opportunities and shape the strongest idea into a new venture." Second paragraph: "You receive funding, mentoring, hands-on support, and access to a deep bench of experts, potential co-founders, and advisers." Third paragraph: "If the venture succeeds, we become its first investor and help you raise a seed round." Below the paragraphs, a text link with an arrow reads "How it works" and points to `https://northlight.example/how-it-works`. The link underline animates on hover with the measured timing in §8A. Keep the section free of cards, icons, and numbers; the contrast between the large heading and the quiet paragraphs carries it. On narrow screens the heading stacks above the paragraphs and the link follows them.

## §5 Bold builders welcome

A second photographic band: `[Photo placeholder: founder team reviewing a prototype in a bright workshop]`, again darkened for white type. Heading: "Bold Builders Welcome". Supporting copy asks three short questions in sequence: "Do you believe the climate crisis is the problem worth your career?" "Would you rather start building than keep publishing?" "Do you dream of founding your own company?" A paragraph follows: "Explore the hard climate problems we want to solve and what we look for in applicants." A final line, smaller and quieter, reads: "No prior idea required — but if you have one and people call it unrealistic, we especially want to hear it." An uppercase text link "Opportunities" with an arrow points to `https://northlight.example/opportunities`. Within or directly beneath this band, set a founder quotation in large type: "Northlight brought the right advice, network, and support. It changed the course of my journey to becoming a climate-tech founder." Attribute it to an invented person: "Elena Voss, PhD — Co-founder, fictional carbon-removal venture". Include a small portrait placeholder `[Portrait placeholder: fictional founder]`. The quotation should feel like an editorial pull-quote, not a testimonial card with stars or logos.

## §6 Closing statement

A light section dominated by a second oversized stacked headline in primary ink: "Ready" / "to" / "Work" / "on" / "the" / "Defining" / "Problem" / "of" / "Our" / "Time?" Set the words in short lines with tight leading, allowing one or two words per line on desktop and a similar stack on mobile. Below it, two paragraphs in a narrower column. First: "We are alarmed by climate change — and we are optimists. With the right people building the right solutions, we can reach net zero in time, reshape whole industries, and cool the planet." Second: "This decade is the inflection point. What are you waiting for?" A pill button "Apply Now" in primary ink with white text follows, pointing to `https://northlight.example/apply`. The headline words enter with the staggered pattern in §8A when the section comes into view; using the measured duration and delays in §8A. Keep the rest of the section empty: no image, no statistics, no partner logos.

## §7 Newsletter and footer

The footer sits on the deep near-black background with white text. At the top, a newsletter block: heading "Sign up to our newsletter:" followed by an email input with a placeholder such as `you@northlight.example`, a required checkbox, and the label "I accept the privacy and terms", where "privacy and terms" is a link to `https://northlight.example/privacy`. Submitting is inert in the replica; show an inline error in the red-orange accent if the field is empty or the box is unchecked, using the measured error-message timing in §8A, and do not send anything anywhere. Below, three link columns. First column heading "Support" with links About, Companies, How It Works, Opportunities, Community, and FAQ. Second column heading "Connect" with links Careers and Contact Us, the latter pointing to `https://northlight.example/contact`. Third, an address block: "Harbour Works, 12 Lantern Quay, Northport" as plain text, not a map. A bottom row carries "Privacy and Terms", a copyright line "© 2026 Northlight", and a quiet credit line "Made by [fictional design partner placeholder]". Footer links are mid grey at rest and white on hover, with the measured colour timing in §8A. On narrow screens the newsletter stacks full width and the columns stack in order: newsletter, Support, Connect, address, bottom row.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Every row gives trigger, element, effect, and duration in milliseconds where measured. Unobserved behaviour is marked not recorded; do not invent a value for it.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Hero headline lines and navigation labels | Transform entrance, staggered in sequence | 1200 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98), with delays of 50 ms, 100 ms, 150 ms, 200 ms, 250 ms, 300 ms, and 350 ms |
| Page load / route change | Whole page | Opacity fade-in on entry | 600 ms, quartic ease-out (script literal) |
| Scroll into view | Closing headline words | Transform entrance, staggered in sequence | 1200 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98), delay pattern 50 ms to 350 ms |
| Scroll into view | Closing supporting copy blocks | Opacity fade-in, staggered | 2000 ms, cubic-bezier(0.26, 1.04, 0.54, 1), with delays of 300 ms, 400 ms, and 500 ms |
| Page load / scroll | Hero moving-image layer and photographic section layers | Opacity fade-in | 500 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98) for the moving-image layer; 500 ms, cubic-bezier(0.26, 1.04, 0.54, 1) for photographic layers |
| Hover | Navigation and text links | Underline sweeps in via transform on the link pseudo-element | 600 ms, cubic-bezier(0.77, 0, 0.175, 1); a second measured underline variant uses 600 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Hover | Header and footer links | Colour change | 500 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Hover | Pill buttons | Background, border, and label colour shift | 600 ms, cubic-bezier(0.26, 1.04, 0.54, 1) |
| Hover | Button arrow / icon | Opacity or transform nudge | 500 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Hover | Photographic placeholders | Opacity shift | 500 ms, cubic-bezier(0.26, 1.04, 0.54, 1) |
| Hover | Large display words | Transform movement | 1200 ms, cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Menu open / close | Mobile menu overlay | Opacity and visibility change | 500 ms |
| Form validation | Newsletter error message | Opacity and visibility change, red-orange text | 500 ms |
| Focus / hover | Newsletter input label and border | Colour and border-colour change | 500 ms to 1000 ms depending on state, cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Click | Apply buttons | Navigation to application destination | not recorded |
| Scroll | Header background switch from transparent to solid | Colour / background change | not recorded |
| Hover | Founder quotation and portrait | Any lift, scale, or shadow change | not recorded |

A rotating loading indicator exists in the measured styles at 700 ms linear infinite, and consent-related moving text was also observed in rendered capture; both are artifacts excluded from the genuine motion evidence above and must not be replicated as page content. Spring-based script motion was measured only as tension and friction literals without a fixed duration, so no millisecond value is claimed for spring-driven movement; reproduce those moments with the measured stylesheet timings above or leave them static.

## Responsive

Desktop and mobile viewports were both captured for this specification: a wide desktop viewport and a narrow phone viewport. The measured stylesheet breakpoints switch layout at 600 px and 1024 px, with hover-only rules gated behind a hover-capable media query. At desktop widths, keep the wide side padding, two-column heading-and-copy splits, and short-line stacked headlines. Between 600 px and 1023 px, keep the same section order with reduced headline sizes and narrower columns. Below 600 px, use tall portrait photographic placeholders, stack every split into one column, collapse navigation behind the menu button, and stack the footer blocks. Tablet-specific behaviour between the two captured viewports is inferred from the measured breakpoints only and is not separately verified; do not invent intermediate layouts beyond stacking and scaling as described.

## What does not exist

- No pricing table, plan comparison, or checkout.
- No portfolio grid of companies, investor logos, or partner logo strip on this page.
- No statistics band, animated counters, or impact metrics.
- No blog, news list, or article cards.
- No chat widget, pop-up, or cookie banner.
- No application form on the page itself; application actions are outbound placeholder links only.
- No video player, audio player, map embed, or social feed embed.
- No search field, language switcher, or account sign-in.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per listed part above, and footer. Use the seven measured colours only, system grotesque sans-serif type, and labelled placeholder boxes with descriptive text and a pale grey or deep near-black fill depending on section. Implement the hero and photographic bands as placeholder blocks with overlay opacity, the stacked headlines as separate line elements so the stagger can apply, pill buttons with arrow markers, animated link underlines, the mobile menu overlay, and the inert newsletter validation. Links use `.example` addresses only. Keep JavaScript minimal: menu toggle, newsletter validation message, and entrance triggers. Honour reduced-motion preferences by disabling entrance and hover-transform motion while leaving content visible.

## Verify

- Check that no real brand, person, company, place, or product name appears anywhere in the build; every name is the fictional one supplied here.
- Check that only the seven measured colours appear as literal values and that no proprietary font name is used.
- Check that every link and email uses an `.example` address and that no external asset is loaded.
- Check the hero, programme, photographic invitation, quotation, closing statement, newsletter, and footer appear in that order at desktop and phone widths, with navigation collapsing behind the menu button on narrow screens.
- Check each motion row in §8A against the build: measured durations match, not-recorded rows have no invented millisecond value, and no loader or consent artifact is replicated.
- Check keyboard focus is visible on links, buttons, the menu control, and the newsletter field, and that reduced-motion settings stop entrance movement.
