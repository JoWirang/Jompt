---
title: Amberline Risk Partners
sourceUrl: https://www.shepherdinsurance.com/
siteType: Finance
author: tole
tags: commercial-cover, construction, clean-power, underwriting, risk-platform
---

# Amberline Risk Partners

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional commercial risk-cover provider. The company serves large building projects and clean-power operators, and its whole personality rests on one contrast: a loud, saturated yellow field and oversized editorial serif headlines on one side, and calm, precise, data-led product cards on the other. Build the page as a faithful structural replica of the reference layout described below, with every brand name, person, place, figure, and sentence replaced by the fictional material supplied in this specification. Do not fetch, hotlink, or imitate any real logo, photograph, or copy.

## Goal

The finished page should convince a busy operations director, within one screen, that this provider decides faster and prices more fairly than a traditional broker-led process. It does this in a strict sequence: a yellow hero with a giant mixed-media headline and a scrolling strip of partner wordmarks; a white section pairing a split savings card with three benefit cards; a warm beige section built around a full-bleed video panel with three counting statistics; a white section that first states a vision, then presents four cover products as dark image cards plus one wide industry card; a yellow closing call-to-action card; and a pale warm-grey footer with four link columns. Every section must be present, in that order, with the spacing, corner treatment, and motion described below.

## Rules

- Use only the fictional brand "Amberline Risk Partners" and the fictional copy in this document. Never introduce a real company, product, person, award, or place name.
- Contact details, if shown, must use a fictional address ending in `.example`, for example `hello@amberline.example`. Never use a real domain.
- Every photograph, logo, video, and animated icon is a labelled placeholder box (for example `[Photo: crane crew at dawn]`, `[Partner wordmark 07]`, `[Video: site walkthrough]`, `[Animated arrow glyph]`). Do not generate or fetch real media.
- Do not build a cookie or consent banner of any kind, and do not add popups, chat widgets, newsletter modals, or pricing tables; none of those belong to this page.
- Keep the palette to the seven measured colours listed in §1. Do not introduce a second accent colour; yellow, black, white, and the warm neutrals carry the entire design.
- Motion must follow §8A exactly. Where §8A says "not recorded", either omit the effect or implement it without claiming a measured duration; never invent a millisecond value.
- Buttons are pill-shaped with a small triangular play-style glyph before the label, even when the button does not play anything. That glyph is part of the identity; keep it.
- Cards have one clipped, folded corner (a diagonal cut with a white triangle) rather than four rounded corners. Do not substitute ordinary rounded rectangles.
- The page is one long scrolling document. Navigation links may point to in-page anchors or `#`; no secondary pages are required.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours allowed anywhere in the build:

- Brand yellow `#fdc331` — hero background, closing call-to-action card, heading accents, selection and focus emphasis. This is the single saturated colour on the page; everything else is neutral.
- Ink black `#000` — primary text on yellow, white, beige, and grey; dark product cards; primary button fill on light sections.
- Paper white `#fff` — light section background, text on dark cards, the folded-corner triangles, and the translucent video button.
- Pale warm grey `#efe8e1` — footer background and quiet panel fills.
- Warm beige `#d6c5b5` — the video section background and the split savings card.
- Taupe `#6e665a` — secondary text, captions, hairlines, and muted labels on light backgrounds.
- Deep warm brown-black `#3a352e` — softened dark surfaces and body text where pure black would be too harsh.

Borders are hairlines derived from the current text colour at roughly half strength; overlays on imagery are black at low opacity (about one tenth, rising to about one fifth on the video panel). The partner-logo strip uses multiply blending so wordmarks sit directly on the yellow.

Type is a two-family system described by character only. The primary family is a high-contrast editorial serif with tight letter-spacing (about -0.03em) and a line-height near 1.0–1.1; it carries every headline, the giant statistics, and card titles, at weights from regular to bold. The secondary family is a clean, slightly geometric grotesque sans used for navigation, buttons, eyebrows, and small labels, often in uppercase with modest tracking. Body copy sits between them at a fluid size. Fluid scale, measured from the stylesheet: display type clamps from 4rem to 7rem, the hero headline from 2.5rem to 6.25rem, section headlines (h2) from 2.5rem to 5.25rem, h3 from 1.5rem to 3.25rem, h4 from 1.25rem to 2.5rem, large text from 1rem to 1.2rem, main text from 1rem to 1.65rem, and small text from 0.875rem to 1rem. Layout uses a twelve-column grid, a fluid page margin that grows from 1rem to 1.5rem, a 1rem gutter, a maximum content width tied to a 100rem viewport scale, small radius 0.5rem, main radius 1rem, and fully round (pill) radius for buttons. Section spacing is generous: main sections breathe with roughly 3rem to 4rem of vertical padding, and the largest blocks considerably more.

## Announcement bar and navigation

Above everything sits a slim announcement bar, about 2.4rem tall, carrying one line of small uppercase text on the left — fictional copy such as "AMBERLINE NAMED TO A FICTIONAL LIST OF FAST-GROWING FIRMS" — a "READ MORE" link, and a close (×) button at the far right. The whole bar is one link except for the close button. Below it, the navigation is a 4rem-tall bar that shares the yellow hero background at the top of the page: wordmark on the left, then uppercase menu items "PRODUCTS", "INDUSTRIES", and "RESOURCES", each opening a dropdown panel on hover, followed by plain links such as "SAVINGS", "CAREERS", and "ABOUT", and finally two pill buttons on the right — a secondary outlined "About" and a primary filled "Contact", each prefixed with the small triangle glyph. Dropdown items are large serif rows (for example "CORE LIABILITY", "EXTENDED LIABILITY", "PROJECT WORKS", "SITE POLLUTION" under Products; "Building projects" and "Clean power" under Industries; "Guides", "Stories", and "Journal" under Resources). A soft backdrop dims the page behind an open dropdown. On scroll down the whole navigation slides up out of view; scrolling back up returns it (see §8A). On narrow screens the menu collapses to a wordmark and a two-line hamburger button that opens a full-height menu panel.

## §2 Hero — yellow field, giant headline, partner ticker

The hero section background is brand yellow `#fdc331` with black text. Its centrepiece is a single enormous serif headline, left-aligned, wrapping over roughly four lines, with small animated glyphs embedded inline inside the text flow — a sideways arrow after the first phrase, an upward arrow and a small square motif later in the sentence — each about 0.75em tall and sitting on the baseline like punctuation. Fictional headline copy in the same rhythm: "Making risk feel effortless — cover for the builders and operators shaping our physical world." Certain words may be set in italic serif for contrast. Beneath the headline sits one primary pill button, black fill with yellow or white text, labelled "Contact us" with the triangle glyph.

Below the button, a two-line small label reads "Trusted by leading regional brokerages", followed by a horizontally scrolling ticker of partner wordmarks. The ticker contains fifteen fictional wordmark placeholders, duplicated once so the loop is seamless, spaced about 4rem apart, multiply-blended into the yellow, with soft gradient fades at the left and right edges. It scrolls continuously and pauses on hover (timing in §8A). The hero has no photograph; the yellow field, the type, and the ticker are the entire visual.

## §3 Underwriting intro, savings split card, and three benefit cards

The second section is white. It opens with a two-column header: a large serif headline on the left, "Sharper underwriting, powered by project data", and a paragraph of main text on the right explaining, in fictional terms, that the firm provides financial protection for the companies that build and run physical infrastructure. Below the header is a wide split card on beige `#d6c5b5` with the folded-corner treatment: the left half is a full-height photo placeholder `[Photo: engineer reviewing a tablet on site]`, and the right half carries a small heading icon (a simple geometric mark), the title "Amberline Savings", one sentence about rewarding builders who invest in safety technology, and an underlined text-link button "Learn more" that fades on hover rather than inverting.

Under the split card, a second header row introduces "Cover designed for a changing build environment" with a supporting sentence about faster decisions and clearer risk insight. Then three equal benefit cards sit in a row. Each card is a light panel with a clipped corner, a small animated-icon placeholder near the top, a large-text title, and two lines of body copy. Fictional card content: "Speed that keeps pace" (decisions in hours, not weeks; automation removes paperwork), "Pricing that rewards care" (premiums that respond to safer behaviour on site), and "One connected system" (a single suite instead of scattered policies). The cards are centred in their content, quiet, and identical in structure; only the icon placeholder and words change.

## §4 Beige video section with counting statistics

The third section background is beige `#d6c5b5`. A header row pairs the serif headline "Accelerating the industries that build the future" with a paragraph about technology, underwriting, and partnerships helping firms move faster and more safely. The dominant element is a wide, full-bleed video panel: a poster placeholder `[Video: aerial pass over a fictional solar field and tower cranes]`, a dark overlay at about one-fifth opacity, a centred translucent white pill button with a play triangle and the label "PLAY VIDEO" (frosted-glass effect, becoming more opaque on hover), and a row of three statistics anchored along the bottom of the panel in display-size serif type. Fictional figures in the same format: "2,400+ programmes placed", "85% faster first indications", and "$250B+ of project value protected". Each number counts up from a lower starting value when the panel enters the viewport (starting offsets are part of the design; the count duration is not recorded — see §8A). The video itself is muted, looping, and inline where supported; in the replica a labelled placeholder with the play button is sufficient, and clicking play may simply toggle a pressed state.

## §5 Vision card, four cover products, and industry card

The fourth section returns to white. First, a wide light card with a folded corner contains the headline "A new vision for commercial cover", a primary pill button "ABOUT AMBERLINE", and a supporting sentence about speed, intelligence, and human judgement working together. Next, a header row: "Essential protection for annual programmes or single projects" on the left, with a paragraph on the right about serving mid-market to enterprise customers. Then a grid of four dark product cards, each a full-bleed photo placeholder with a dark overlay, white text, a folded corner, a large title, one sentence, and an underlined "LEARN MORE" link. Hovering a card slowly zooms its image and deepens the overlay (§8A). Fictional products: "Core Liability" (the foundational layer that steadies a project when something goes wrong), "Extended Liability" (an additional layer for larger or more complex exposures), "Project Works" (first-party protection for a structure while it is still taking shape), and "Site Pollution Cover" (protection for pollution arising from contracting work, filling the gap standard liability leaves). Finally, one wide dark industry card, same treatment, titled "Built for your industry", with a sentence inviting the reader to explore how the firm partners with building and clean-power leaders.

## §6 Closing call to action

The fifth section is white with a single wide card in brand yellow `#fdc331`, folded corner, generous padding. Inside: the serif headline "Turn risk management into a competitive advantage", a primary black pill button "CONTACT US", and one line of supporting copy such as "Join the hundreds of fictional builders and operators already saving with Amberline." The card is left-aligned and calm; the yellow does the shouting. No form fields appear here — the button is the only action.

## §7 Footer

The footer background is pale warm grey `#efe8e1` with black text. Four link columns, each headed by a small uppercase label: "PRODUCTS" (Core Liability, Extended Liability, Project Works, Site Pollution), "INDUSTRIES" (Building Projects, Clean Power), "RESOURCES" (Customer Stories, Cover Guides, Journal, Amberline Savings), and "COMPANY" (About, Licences, Careers, Contact us). Footer links fade slightly on hover (§8A). A bottom legal row, separated by a hairline, carries a fictional copyright line such as "© 2026 Amberline Risk Partners, Inc.", followed by "Privacy Policy", "Terms of Use", "Licences", and a "LinkedIn" text link. No newsletter field, no social icon row beyond that single text link, and no address block.

## §8A Motion Table

Rendered evidence outranks stylesheet values, which outrank script literals. Durations below are measured; anything not observed is marked "not recorded" and must not be assigned an invented value. Loader, spinner, and consent artefacts: none were observed in the rendered evidence, so nothing is excluded from the counts on that basis.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, continuous | Partner ticker strip (duplicated list) | Translates horizontally from 0 to calc(-100% - 4rem), looping seamlessly | 90000ms | linear | Rendered, both viewports, infinite iterations |
| Hover | Partner ticker | Pauses while hovered | not recorded | not recorded | Declared in markup; pause timing not measured |
| Scroll down / up | Navigation bar | Slides up out of view (translateY(-100%)) on scroll down, returns on scroll up | 400ms | cubic-bezier(0.76, 0, 0.24, 1) | Rendered transition; reduced-motion users get no transition |
| Tap hamburger (mobile) | Mobile menu panel | Reveals with a clip-path polygon wipe from top edge to full panel | 400ms | ease-in-out per stylesheet (rendered effect easing reported linear) | Rendered on mobile; close wipe exists in stylesheet at the same 400ms but was not rendered |
| Hover / focus | Desktop dropdown items and backdrop | Item opacity and backdrop opacity fade in and out; chevron rotates via transform | 200ms | ease | Rendered transitions |
| Hover / focus | Primary and secondary pill buttons | Colour, background, and border colours swap (inversion) across all properties | 200ms | ease | Rendered transitions |
| Hover | Underlined text-link buttons | Opacity fades to about 0.4 | 200ms | ease | Rendered and stylesheet |
| Hover | Video play pill | Translucent white background deepens (about 40% to 80% white) with backdrop blur | 200ms | ease | Rendered and stylesheet |
| Hover | Product and industry card images | Image scales to 1.05 inside its frame | 600ms | ease | Rendered on mobile hover pass; stylesheet rule |
| Hover | Card image overlay | Overlay opacity deepens | 300ms | ease | Rendered transitions |
| Hover | Footer links | Opacity fades | 100ms | ease | Rendered transitions |
| Tap hamburger | Hamburger lines | Two lines transform into a close mark; menu backdrop fades | 200ms lines, 400ms backdrop | ease | Rendered transitions |
| Scroll into view | Three video statistics | Numbers count up from lower starting values to their final figures | not recorded | not recorded | Starting offsets present in markup; count timing not measured |
| Continuous | Inline headline glyphs and benefit-card icons | Small looping animated motifs inside the text and cards | not recorded | not recorded | Animated assets present; loop timing not measured |
| Scroll | Section headlines and cards | No entrance animation was observed in rendered evidence | not recorded | not recorded | Do not add fade-up reveals and claim they were measured |

## Responsive

Breakpoints measured in the stylesheet: 991px (tablet and below — desktop menu gives way to the hamburger pattern and multi-column grids compress), 767px (large phones — split cards and header rows stack, the announcement bar wraps and the fixed navigation grows taller), and 479px (small phones — single-column cards, tighter margins). Fluid type and spacing do most of the work between breakpoints; the hero headline, statistics, and section titles scale continuously rather than jumping. The partner ticker keeps scrolling at every width. Product cards go from a multi-column grid to a single stacked column, the savings split card stacks image-over-text, and the footer columns wrap. Honest limits: rendered evidence was captured at a desktop viewport (1440×900) and a phone viewport (390×844) only; tablet behaviour between those widths is inferred from the stylesheet breakpoints, not directly observed, and the mobile menu close animation and ticker hover-pause timing were not rendered.

## What does not exist

There is no pricing table, no quote calculator, no login or client portal, no search box, no blog index on this page, no testimonial carousel, no FAQ accordion, no newsletter signup, no chat widget, and no cookie or consent banner — do not add any of them. There are no secondary pages in scope, no form fields anywhere (contact is a button, not a form), no map, no team grid, and no logo wall beyond the scrolling partner ticker. The only saturated colour is the brand yellow; there is no dark mode. If an element is not described in this specification, leave it out.

## Build

Build a single static page (semantic HTML with one stylesheet and a small script) implementing, in order: announcement bar, navigation with hover dropdowns and scroll-hide behaviour, yellow hero with inline glyph placeholders and the looping partner ticker, white underwriting section with beige split card and three benefit cards, beige video section with placeholder panel, play pill, and counting statistics, white vision card plus four dark product cards and one wide industry card, yellow closing call-to-action card, and the pale grey four-column footer. Use CSS custom properties for the seven colours, the fluid type scale, radii (0.5rem small, 1rem main, pill for buttons), and spacing. Implement the folded corner with a clip-path diagonal cut plus a white triangle, or an equivalent technique that reads identically. Implement ticker, navigation hide/show, dropdown fades, button inversions, card zoom, and mobile menu wipe at exactly the §8A durations and easings, honouring `prefers-reduced-motion` for the navigation transition at minimum. Placeholder boxes must be clearly labelled and sized to the aspect ratios implied by their slots (wide video panel, tall split-card image, portrait-leaning product cards). Keep the script minimal: ticker pause on hover, scroll-direction navigation toggle, mobile menu toggle, statistic count-up on intersection, and dropdown handling for touch.

## Verify

Check the finished page against this list before calling it done: (1) section order and backgrounds are yellow, white, beige, white, white-with-yellow-card, pale grey; (2) only the seven §1 colours appear, with yellow as the sole saturated colour; (3) the hero headline contains inline glyph placeholders and the ticker loops seamlessly with fifteen wordmarks duplicated once, pausing on hover; (4) every button is a pill with the triangle glyph, and text-link buttons fade instead of inverting; (5) every card shows exactly one folded corner; (6) navigation hides on scroll down and returns on scroll up over 400ms with the specified easing, dropdowns fade over 200ms, card images zoom to 1.05 over 600ms, overlays deepen over 300ms, and footer links fade over 100ms; (7) the three statistics count up when the video panel enters view; (8) at 390px wide the hamburger opens the menu with the 400ms clip-path wipe and all grids stack without horizontal scrolling; (9) no real brand, person, place, figure, or domain appears anywhere, and any email shown ends in `.example`; (10) no cookie banner, form, pricing table, or other element from "What does not exist" has crept in.
