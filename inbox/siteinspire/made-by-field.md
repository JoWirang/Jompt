---
title: Northbeam Atelier — Commerce Design Studio
sourceUrl: https://madebyfield.co.uk
siteType: Agency & Studio
author: tole
tags: agency, ecommerce, portfolio, monochrome, marquee
category: Digital Agency
style: Minimal monochrome editorial
---

# Northbeam Atelier — Commerce Design Studio

## Role

You are a senior front-end designer and developer building a single-page agency homepage for a fictional commerce design studio. Work from this specification alone. Every brand, person, client, statistic, quotation, and contact detail below is invented for the replica; keep the invented copy as written and do not substitute real organisations.

## Goal

Recreate the structure, pacing, and restrained monochrome character of a premium online-store design studio homepage: a quiet pale hero with one large sentence over a full-bleed image sequence, a two-column services index, an endless text ticker, a grid of eight case-study cards, a dark statistics and testimonial band, an integrations statement, and a large contact footer. The page should feel calm, exact, and expensive through spacing and typography rather than decoration.

## Rules

- Build one self-contained page with semantic landmarks: header, navigation, main, sections, and footer.
- Use only the three measured colours listed in §1. Do not introduce accent colours, gradients, or coloured imagery treatments; photography placeholders are neutral grey boxes with visible labels.
- Use a neutral grotesque sans-serif in regular and medium weights only. No display serif, no monospace accents, no proprietary typeface names.
- Media are labelled placeholder boxes, never external images. Each placeholder states what the photograph would show, for example `[Placeholder: studio portrait, model in a tailored coat]`.
- Links that would leave the page point to `https://northbeam-atelier.example/...` addresses, and the contact email is `hello@northbeam-atelier.example`.
- Do not add a cookie banner, consent bar, newsletter popup, chat widget, pricing table, blog feed, or search overlay. None of those belong in this replica.
- Respect `prefers-reduced-motion`: stop both tickers, disable the image zoom, and show revealed content immediately.
- Keep every animation duration exactly as specified in §8A. Where the table says "not recorded", use a plain instant or opacity change with no invented timing claim in comments or copy.

# Replica Specification

## §1 Palette and type

Measured palette, three colours only:

- Ink black `#000000` — dark section backgrounds, primary text on pale ground, footer ground.
- Paper white `#ffffff` — text on dark ground, button fills, card tag chips.
- Pale grey `#f5f5f5` — hero and light section ground.

Muted text is black or white at reduced opacity (roughly 30–50 percent), never a fourth grey. Hairlines are 1–1.6px in the current text colour at full or reduced opacity. Buttons and tag chips use a small 5px corner radius; circular controls are fully round. There are no drop shadows except, at most, a very soft shadow under an opened menu panel.

Typography: one neutral grotesque sans-serif family, regular for body and medium for emphasis, tight letter-spacing on large text (about −0.01em). The hero sentence is the largest text on the page, set across roughly eight of twelve columns with a line-height near 1.2. Section statements are the next size down. Navigation and the wordmark sit around 20–21px. Body copy is about 16px; tag chips and footer small print are about 11–12px. Headings are sentence case, never uppercase, never bold beyond medium weight. The overall impression is a quiet Swiss-editorial grid: generous side margins (about 40px on desktop, 15px on small screens), a 20px gutter, and long vertical pauses between sections.

Layout grid: twelve columns on desktop. The header wordmark occupies the left half; navigation occupies the right half. Content sections alternate pale and black grounds, and the header text colour inverts to stay legible against whichever section sits beneath it.

## §2 Header and menu

The header is positioned over the page top, full width, with the same side margins as the content. On the left, the wordmark reads "Studio" in muted text followed by "Northbeam" underlined with a 1.6px rule, forming one link to the homepage. On the right, a horizontal navigation lists Work, Services, Studio, and Contact, each link carrying a transparent underline that becomes the current text colour on hover. At the far right sits a Careers link with a small circled numeral "2" raised beside it, indicating open roles. A separate Menu button, also underlined, stays fixed at the top-right corner above other content; its label switches to Close while the menu is open.

Activating Menu opens a full-screen overlay panel in the opposite ground colour: very large menu links (around 60px on desktop, 30px on small screens) stacked with tight leading, plus smaller secondary links and the contact email near the bottom. The header wordmark and inline navigation fade out while the overlay is open; the Menu/Close button remains visible and inverts colour. Closing returns the header. On tablet and phone widths the inline navigation disappears entirely and only the wordmark and Menu button remain.

## §3 Hero

The hero occupies the first viewport on a pale grey ground. A single large sentence is anchored low in the viewport, left-aligned across about two-thirds of the width: "Distinctive online stores with an uncompromising attention to detail". Behind and beneath the sentence, a full-bleed image sequence cycles through campaign photographs; in the replica each frame is a labelled placeholder box, for example `[Placeholder: fashion campaign, model against a stone wall]`, `[Placeholder: homeware still life on linen]`, and `[Placeholder: skincare products on a pale backdrop]`. The sequence crossfades slowly from one frame to the next; the exact crossfade duration was not recorded, so use a gentle opacity blend and do not state a timing. On desktop the sentence appears to rest over the lower portion of the imagery as the visitor begins to scroll, then the page content slides over it. On small screens the sentence moves into normal flow above a tall image block with a roughly 6:5 height ratio. No hero button, badge, logo strip, or scroll indicator appears in the hero.

## §4 Services index

Directly after the hero, on the pale ground, a large statement reads: "We have been commerce specialists for over a decade, crafting considered online stores for ambitious brands." Beneath it, two columns list eight services as plain text rows, four per column: Design and UX; Bespoke store development; Platform migration; Internationalisation; Digital commerce strategy; Speed optimisation; CRM integration; Backend and API integration. The rows have no icons, numbers, or dividers; spacing alone separates them. A single underlined text link, "Find out more", sits below the columns. On narrow screens the two columns stack into one.

## §5 Text ticker

A full-width ticker band follows, on the pale ground with black text. One line of phrases separated by em dashes repeats seamlessly: "Brand and Design — Strategy — UI/UX — Commerce Plus — Replatforming —" and then repeats. The strip moves continuously in one direction at a constant linear speed, looping without a visible jump; duplicate the phrase set enough times that the loop is seamless at any width. The text is medium-sized, on one line, never wrapping. This ticker is decorative; hide the duplicated copies from assistive technology.

## §6 Selected work

A section heading line reads: "Countless brands have trusted us to grow their business online." Below it, a grid of eight case-study cards, two per row on desktop with a narrow gutter. Each card contains: a large image placeholder with a slow zoom on hover, a row of small outlined tag chips above or below the image (for example "Commerce Plus", "Design + UX", "Digital Identity"), the fictional client name, and one sentence describing the project. The eight fictional projects are:

1. Harbor & Grey — "Bringing a premium tailoring label to life through a new digital flagship." Tags: Commerce Plus, Design + UX, Digital Identity.
2. Alder Menswear — "Subverting the classics with a reimagined identity for a heritage menswear house." Tags: Commerce Plus, Design + UX, Digital Identity.
3. Fernwick Country — "Weaving the texture of the countryside into a new digital experience." Tags: Rebrand, Commerce Plus, Design + UX.
4. Stillwater Labs — "Unifying brand and science in an efficacy-led digital flagship." Tags: Design + UX, Commerce Plus.
5. Marigold & Vine — "A warm, confident rebrand and bespoke replatform for a garden retailer." Tags: Rebrand, Migration, Design + UX, Commerce Plus.
6. Little Acorn — "A considered rebrand for a much-loved organic childrenswear label." Tags: Rebrand, Commerce Plus, Design + UX, Guidelines.
7. The Motion Edit — "A new store for a multi-brand sports retailer." Tags: Commerce Plus, Digital Design, UX/UI.
8. Solene — "A new storefront for a premium multi-brand fashion retailer." Tags: Commerce Plus, Digital Design, UI/UX, Email.

Card images are labelled placeholders describing the photograph, such as `[Placeholder: menswear campaign, model in a checked overshirt]`. On hover the image scales up very slowly and a small caption or arrow fades in; on touch devices the caption is simply present or omitted. Below the grid, a centred underlined link reads "All projects". On phones the cards stack in a single column, and the tag chips become filled white chips with black text for legibility.

## §7 Statistics, testimonials, and logo ticker

A black section follows. First, three statistics in a row, each a large number over a muted caption: "120+" over "Brands we have helped grow"; "£28m+" over "Generated for our clients each month"; "4+" over "Years average partnership". The numbers count up from zero when the section first enters the viewport.

Below the statistics, a testimonial carousel shows one large quotation at a time in white, with the speaker's name and role in muted text, two result figures (for example "+48% Revenue year on year" and "+21% New customer conversion"), and an underlined "View case study" link. Previous and next controls are 60px circular outline buttons with arrow glyphs; the unavailable direction dims to low opacity. Include three fictional testimonials:

- "Northbeam have been the best recommendation we have received. They bring the perfect mix of technical expertise and creative thinking, and have transformed our store into something that feels a cut above the rest." — Priya Shah, Head of E-commerce, Alder Menswear. Results: +48% revenue year on year; +21% new customer conversion.
- "The team instantly understood the brand, the requirements, and our customer base. We continue to trust their judgement, expertise, and knowledge as a key partner." — Tom Ellery, Head of E-commerce, Fernwick Country. Results: +12% average order value; +14% order volume.
- "We could not be happier with the work produced. From the moment we launched, we saw an immediate and marked improvement in engagement and conversion." — Daniel Osei, Chief Executive, Stillwater Labs. Results: +£40m growth in two years; +19% conversion rate.

A second, slower ticker of client names runs along the bottom of the dark section or the top of the next: fictional names such as "Alder Menswear (Commerce Plus)", "Fernwick Country (Rebrand)", and "Solene (Commerce Plus)" repeat in one line, moving continuously at constant linear speed. This logo ticker moves more slowly than the phrase ticker in §5.

## §8 Integrations statement

On the pale ground, a small muted eyebrow reads "Integration experts", followed by a large statement: "We have experience seamlessly integrating online stores with some of the best third-party services available." An underlined "Learn more" link follows. No logos, grid of partner marks, or cards appear here; the statement stands alone with wide empty space around it.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the motion exists but no trustworthy duration was measured; do not invent one.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load, continuous | Phrase ticker strip (§5) | Translates horizontally in a seamless linear loop, infinite | 18230 ms per loop on desktop; 8610 ms on mobile |
| Page load, continuous | Client-name ticker strip (§7) | Translates horizontally in a seamless linear loop, infinite, slower than the phrase ticker | 66700 ms per loop on desktop; 61900 ms on mobile |
| Hover | Navigation and Careers links | Underline border colour fades from transparent to current colour | 300 ms |
| Hover | Underlined text buttons | Background and text colour swap between black and white | 300 ms |
| Hover | Footer small links | Text colour fades toward half-opacity white | 150 ms |
| Pointer move | Small circular cursor follower dot | Opacity fades in and out as it tracks the pointer | 150 ms |
| Hover | Case-study card image | Image scales up slowly toward about 1.1× with a soft ease-out curve | 3000 ms |
| Hover | Card caption text | Caption opacity fades from hidden to visible while the card padding shifts slightly | 300 ms |
| Scroll into view | Section headings and blocks | Fade in with a slight upward drift | not recorded |
| Scroll into view | Statistic numbers | Count up from zero to the final value, snapping to whole numbers | 2000 ms |
| Page load | Header wordmark and navigation | Fade in after a short delay | 300 ms, after a 500 ms delay |
| Menu open/close | Header elements and overlay | Header fades out; overlay panel reveals with a clip-path wipe | 500 ms fade; 1000 ms clip-path |
| Carousel controls | Testimonial previous/next buttons | Opacity dims for the unavailable direction; slide change itself | 500 ms opacity; slide duration not recorded |
| Hero, continuous | Hero image sequence | Frames crossfade from one photograph to the next | not recorded |
| Scroll | Menu button | Slides in from off-canvas right as the page scrolls, scrubbed to scroll position | not recorded (scroll-scrubbed) |
| Image load | Photograph placeholders | Blur clears and opacity rises as each image arrives | not recorded |

Easing character: colour and opacity transitions use a standard ease curve equivalent to cubic-bezier(0.4, 0, 0.2, 1); the card image zoom uses a long soft ease-out; both tickers are strictly linear. Nothing bounces, springs, or overshoots.

## §9 Contact and footer

The final section is black with white text. A very large heading reads: "Got a project to discuss? We would love to hear from you." Below it, an underlined "Get in touch" link, then a line of body text: "Email us at hello@northbeam-atelier.example or fill in the form below." A simple form follows with inputs for name, email, and a message textarea, plus a filled white "Submit" button and a quiet "Cancel" text button. The form is presentational in the replica; submitting shows a brief thank-you line in place and sends nothing.

The footer proper sits at the very bottom of the black ground: a copyright line "© 2016 – 2026", social links labelled Instagram and LinkedIn pointing to `https://northbeam-atelier.example/instagram` and `https://northbeam-atelier.example/linkedin`, and a Legal link. A back-to-top circular button with an upward arrow appears near the footer; it rotates gradually as the visitor scrolls and returns to the top when activated. Footer small links fade toward half-opacity white on hover.

## Responsive

Both a desktop viewport (1440×900) and a phone viewport (390×844) were observed, and the layout adapts as follows. Desktop: twelve-column grid, 40px side margins, inline navigation visible, hero sentence low over full-bleed imagery, services in two columns, work cards two per row, statistics three across. Tablet and below: inline navigation hidden, Menu button only, hero sentence in normal flow above a tall image block, card image zoom disabled. Phone: 15px side margins, single-column stacking throughout, tag chips become filled white, menu links shrink to about 30px, statistics stack or compress, and the testimonial controls remain 60px circles. The phrase ticker loops faster on the phone viewport than on desktop, and the client-name ticker likewise; use the per-viewport loop durations in §8A. Text never overlaps imagery illegibly: the header inverts colour over dark sections at every width.

## What does not exist

No cookie or consent banner. No newsletter popup or exit-intent modal. No pricing, plans, or checkout. No blog, journal, or article list on this page. No search box or filter controls over the work grid. No team portraits or staff directory on the homepage. No map, address block, or phone number. No video player or autoplaying film. No coloured accent, gradient, or illustration style anywhere; the palette is strictly black, white, and pale grey.

## Build

Build a single page with the sections in order: header with menu overlay, hero, services index, phrase ticker, selected work, dark statistics and testimonials with client-name ticker, integrations statement, contact and footer. Use semantic HTML, one stylesheet, and a small script for the menu toggle, testimonial carousel, statistic count-up, scroll reveals, and header colour inversion. Implement both tickers with duplicated content and a linear infinite translation. Use labelled placeholder boxes for every photograph, with the label visible in muted text centred on a pale grey or dark grey box as appropriate. Keep the fictional copy exactly as supplied, including the invented statistics and quotations. Ensure keyboard focus is visible on every link, button, and form input, and that the menu overlay traps focus while open and closes with the Escape key.

## Verify

Check the finished page against this list: only `#000000`, `#ffffff`, and `#f5f5f5` appear as colours; the hero sentence, services list, eight work cards, three statistics, three testimonials, integrations statement, and contact form are all present with the fictional copy; both tickers loop seamlessly at the §8A durations and stop under reduced-motion; navigation underlines, button colour swaps, and the slow card image zoom match the table; the menu opens, inverts, and closes correctly; the header stays legible over pale and black sections; at 390px wide nothing overlaps, the inline navigation is gone, and cards stack in one column; no consent banner, popup, or external image appears anywhere.
