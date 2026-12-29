---
title: Aldenmere Split-Gateway Fashion Store
sourceUrl: https://www.marc-o-polo.com/en-us
siteType: E-commerce
author: tole
tags: fashion, e-commerce, split-hero, minimal, retail
---

# Aldenmere Split-Gateway Fashion Store

## Role

You are a front-end developer building a single, polished e-commerce gateway page for Aldenmere, a fictional premium casualwear label. The page is not a product catalogue and not a conventional scrolling homepage with dozens of merchandising blocks. Its whole job is to present a calm, confident choice between two departments, framed by a slim promotional banner, a quiet utility header, a newsletter invitation, and a complete retail footer. Build it as one self-contained page with semantic landmarks, real buttons and links, labelled placeholder media, and restrained motion. Every name, product reference, price, place, and line of copy in this specification is invented; use the fictional copy supplied here rather than substituting any real retailer, campaign, or catalogue content.

## Goal

A visitor should understand within two seconds that Aldenmere sells considered everyday clothing, that a seasonal promotion is running, and that the next step is choosing the women's or the men's department. The two photographic panels carry the page: large, edge-to-edge, equal in weight, with a single outlined call-to-action attached to each panel. Everything else stays deliberately quiet — white surfaces, black text, hairline borders, small uppercase labels, and generous breathing room. The finished page must feel like a fashion house doorway rather than a busy marketplace: no product grid, no price cards, no carousel, no pop-up, and no decorative clutter competing with the two panels. On a phone the same doorway stacks into two full-width photographic blocks with the calls to action still easy to tap.

## Rules

- Use only the fictional brand name Aldenmere and the fictional copy in this specification. Do not add real brand names, real campaign slogans, real store names, or real product names anywhere.
- Every email address and every external-looking link must use a `.example` address, for example `hello@aldenmere.example` or `https://aldenmere.example/women`. Never use a real domain.
- Media is represented by labelled placeholder boxes only. Each placeholder must state what photograph belongs there, its orientation, and its subject, for example "Placeholder: full-length studio photograph, model in a stone trench coat, portrait crop". Do not hotlink photographs and do not invent image URLs.
- Do not build a cookie banner, consent dialog, newsletter pop-up, chat widget, age gate, or promotional modal of any kind.
- Keep the palette to the measured values listed in §1. Do not introduce gradients, shadows with colour, or additional accent hues.
- Motion must stay within the measured timing scale in §8A. Where this specification says "not recorded", do not invent a duration; either omit that motion or use the standard measured transition and label it as a build choice.
- Respect `prefers-reduced-motion`: disable non-essential transitions and any looping animation for visitors who request reduced motion.
- All interactive elements need a visible focus state, a minimum 44px touch target on coarse pointers, and accessible names that describe their destination.
- The page must work with JavaScript disabled for its core content: both department choices, the newsletter field, and every footer link remain visible and usable.

# Replica Specification

## §1 Palette and type

The measured palette is almost entirely monochrome, which is the point: photography supplies the colour, and the interface supplies the frame. Use at most these seven measured values and no others:

- Pure white `#ffffff` — page background, header surface, footer surface, and text placed over dark imagery.
- Pure black `#000000` — primary text, the wordmark, icon strokes, button borders, and button text on light surfaces.
- Near-black neutral `#111111` — the darkest neutral step, suitable for pressed states and the deepest text tone where pure black would be too harsh.
- Warm mid-grey `#5a5c62` — secondary text, footer link resting colour, captions, and helper copy.
- Pale neutral `#f4f4f4` — the lightest neutral surface, used sparingly for the newsletter strip background and subtle section separation.
- Promotional red `#E9473F` — the background of the slim top banner only. It appears nowhere else: not on buttons, not on prices, not on badges.
- Sale red `#d63d3d` — reserved for a single sale-related text accent if one is needed; if the build has no sale text beyond the banner, omit this colour entirely rather than finding it a decorative job.

Borders are hairlines in black at low opacity or in a light neutral derived from the pale surface tone; do not add a separate border hue. The promotional banner pairs its red background with black text, not white text, which gives it a printed-poster directness. Department call-to-action buttons are transparent with a current-colour border, so they inherit black on light imagery and white on dark imagery without a second colour token.

Typography uses two voices. The working voice is a clean, neutral humanist sans-serif in regular and bold weights only — think of the character of a grotesque with open apertures, even stroke weight, and no quirky letterforms. It carries navigation, buttons, footer links, form labels, and body copy. The display voice is a condensed serif with tall, narrow letterforms, used only for an occasional editorial headline if the build adds one; the gateway itself can run entirely in the sans, and the serif must never be used for buttons, prices, or footer text. Do not name or load any proprietary typeface; choose a widely available sans and a condensed serif with the characters described, or use system stacks with those characters.

Type scale is small and disciplined. The promotional banner text and the header department links sit at roughly 12px with slight letter-spacing. Footer column headings are small, bold, and uppercase with noticeable tracking. Footer links are regular weight at a similar small size with comfortable line-height. The department call-to-action labels are uppercase, bold, and letterspaced, sized to read as labels rather than headlines — the photograph, not the type, is the headline. The wordmark in the header is set in the sans, bold, uppercase, with wide letter-spacing, sized modestly so it never dominates the panels below. Body copy, where it appears in the newsletter strip, is a plain 14–16px regular sans with a line-height around 1.5. Avoid italic entirely; emphasis comes from weight and case, not slant.

Spacing follows an 8px-based scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, and 96px steps. Global horizontal padding grows with viewport width — about 16px on small phones, 24px on larger phones and small tablets, 32px on tablets, 64px on laptops, and 80px on wide screens. Corner radius is restrained: 2px, 4px, 8px, 12px, and 24px steps exist in the system, but this page uses square or near-square corners for panels and buttons; fully round shapes are reserved for icon buttons. There are no drop shadows on the panels or buttons; separation comes from hairline borders and white space.

## §2 Promotional banner

At the very top of the page sits a single slim promotional banner, 32px tall, full width, filled with the promotional red and carrying black text centred on one line. The fictional copy reads "SEASON EDIT: UP TO 40% OFF SELECTED STYLES" followed by a small downward chevron icon, 16px square, aligned with the text. The whole banner behaves as a toggle-style teaser: it is focusable, it announces itself as a button-like control, and activating it would expand promotional detail in a fuller build; in this replica it may simply toggle an expanded line of fictional terms beneath it, such as "Discount applied to selected fictional styles until Sunday. No code needed." Keep the headline on one line with ellipsis truncation rather than wrapping, so the banner never grows taller than 32px at rest. On narrow screens the centred headline variant may be hidden in favour of a shorter left-aligned variant, but the red field and the 32px height remain. The banner text is uppercase, regular weight, small, with slight letter-spacing, and the chevron rotates or flips when the banner is expanded — the exact rotation timing is not recorded, so use the standard measured transition from §8A if you animate it at all. There is no close button on this banner and no countdown timer.

## §3 Header

Below the banner is a white header with a hairline bottom border. On the left, two department links sit side by side: "Women" and "Men", in the small sans, regular weight, black, with generous horizontal padding so each is an easy target. The Aldenmere wordmark sits centred or left-of-centre depending on width, uppercase and letterspaced, acting as the home link. On the right is a row of quiet icon controls: search, account, wishlist, and basket, drawn as thin black line icons with no fill and no badges, plus a visible "Search" text label paired with the search icon on wider screens. Icon buttons are at least 44px square on touch devices even though the glyphs themselves are small. The header is not sticky in this replica; it scrolls away so the photographic panels own the viewport. Hovering a department link or icon may fade its opacity slightly or underline the text; the measured system transitions opacity and colour over the standard duration in §8A, so use that rather than inventing a bespoke hover effect. A "Skip to main content" link is the first focusable element in the document, visually hidden until focused, then shown as a small black-on-white label at the top-left.

## §4 Split department gateway

The main content is a two-panel split gateway, and it is the entire merchandising story of the page. The container is a wrapping flex row. Each panel is exactly 50% of the container width on screens 768px and wider, positioned relatively, with no gap, no gutter, and no border between them — the two photographs meet at a clean vertical seam in the middle of the page. The left panel represents the women's department and the right panel the men's department. Each panel contains a large portrait-orientation placeholder photograph filling the panel, and a bottom bar that holds the call to action.

The left placeholder is labelled "Placeholder: full-length fashion photograph, woman in a long stone coat and white trainers against a pale studio wall, portrait crop, headroom above the subject". The right placeholder is labelled "Placeholder: full-length fashion photograph, man in a navy overshirt and ecru trousers against a pale studio wall, portrait crop, headroom above the subject". Both placeholders should be tall enough that the gateway fills most of the first viewport beneath the banner and header; a portrait aspect ratio in the region of 4:5 per panel works well. Placeholder boxes themselves are flat pale-neutral fields with a centred label in mid-grey small sans, so the layout reads correctly before any photography exists.

Each panel's bottom bar has 20px of vertical padding and is a flex row. On desktop the bottom bar is sticky to the bottom of the viewport while its panel scrolls, so the call to action remains reachable; the left panel's bar aligns its button toward the centre seam (flex-end) and the right panel's bar aligns its button toward the centre seam from the other side (flex-start), so the two buttons face each other across the seam with a small shared gap. Each button sits inside a wrapper with horizontal margins of about 2.78vw. The button itself is transparent, bordered in current colour, square-cornered, with an uppercase letterspaced label: "Women" on the left panel and "Men" on the right panel, linking to `https://aldenmere.example/women` and `https://aldenmere.example/men` respectively. Inside each button, a small 10px arrow glyph is hidden at rest; on devices with a fine pointer, hovering the button reveals the arrow absolutely positioned at the right edge, vertically centred, offset about 25px from the right side. The arrow reveal is a display toggle in the measured styles, so do not fade or slide it unless you label that as a build choice; the honest replica simply shows it on hover. Button text colour follows the panel: black over pale imagery, white over dark imagery, decided per panel by the placeholder's intended photograph.

There is no headline overlaid on either panel, no price, no product name, and no secondary link. The restraint is deliberate and must be preserved: two photographs, two labels, one seam.

## §5 Newsletter strip

Beneath the gateway, a pale-neutral strip invites newsletter registration. The fictional heading reads "Subscribe to the Aldenmere letter and stay up to date", set in the regular sans at a modest size, with a supporting line such as "One email a month: new fictional collections, studio notes, and early access to seasonal edits." The form contains a single email field with the label "Email address", placeholder text "you@aldenmere.example", and a black rectangular submit button labelled "Newsletter registration" or simply "Subscribe". Submitting the form in this replica shows an inline fictional confirmation, "Thank you — please check your inbox to confirm.", without navigating away and without any pop-up. Validation is inline and polite: an empty or malformed address produces a short message beneath the field in the sale-red tone, and the field border darkens. The strip's padding follows the global horizontal padding scale, and on mobile the field and button stack full width. No incentive discount is promised, no countdown appears, and the strip never becomes a modal.

## §6 Footer

The footer is white, separated from the newsletter strip by a hairline border, and organised as a row of link columns with small bold uppercase headings. The fictional columns are:

- CONTACT — a phone line "Phone", the fictional number "+44 20 7946 0958", hours "Mon–Sat 8:00 to 20:00", and links "Write to us" (`mailto:hello@aldenmere.example`) and "To the contact form" (`https://aldenmere.example/contact`).
- CUSTOMER SERVICE — links "Register return", "Withdraw order", "FAQ", "Shipping information", "Sustainability report", and "Track parcel", each pointing to a matching `https://aldenmere.example/...` address.
- OUR SERVICES — links "Gift voucher", "Newsletter", "Repairs and replacements", and "Store finder".
- MY ACCOUNT — links "Profile and preferences", "Profile", and "Orders and returns".
- COMPANY — links "About Aldenmere", "Career", "Sustainability", and "Press".

Footer links rest in mid-grey and darken to black on hover, using the standard measured colour transition. Column headings are black. On mobile each column collapses behind its heading as an expandable section, with the heading acting as a button; on desktop all columns are open and static. A "Change country/language" control appears in the footer area as a plain text button with a small globe or chevron glyph; in this replica it may open a simple inline list of fictional locales such as "United Kingdom / English" and "Ireland / English", or remain a non-navigating button with an accessible label. Do not build a full locale picker with flags.

## §7 Legal bar

The final strip is a legal bar with small mid-grey text. It carries the fictional line "© 2026 Aldenmere. All rights reserved." and a row of separated legal links: "General terms and conditions", "Imprint", "Privacy policy", and "Information on accessibility", separated by vertical bar characters, each linking to its `https://aldenmere.example/...` address. The bar wraps gracefully on narrow screens, keeping the copyright line and the links on separate lines if needed. No payment icons, no social icons, and no app-store badges appear in this bar; the page ends as quietly as it began.

## §8A Motion Table

Motion on this page is restrained and systemic. The measured design tokens define a duration scale — 150ms, 200ms, 250ms, 300ms, 400ms, and 500ms — with 250ms as the medium default used most often, and a standard easing of `cubic-bezier(.2, 0, 0, 1)`. A linear easing `cubic-bezier(0, 0, 1, 1)` is used for opacity fades of loading states, an emphasized accelerate `cubic-bezier(.3, 0, .8, .15)` for exits, and an emphasized decelerate `cubic-bezier(.05, .7, .1, 1)` for entrances. Evidence priority for every row below is: rendered capture first, then measured styles, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be given an invented number.

| Element | Trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Header department links | Hover | Background-colour transition | 250ms | cubic-bezier(.2, 0, 0, 1) | Rendered observation |
| Department button arrow | Hover, fine pointer only | Arrow glyph appears at right edge | not recorded (display toggle) | not recorded | Measured styles |
| Promotional banner chevron | Activate banner | Chevron flips; detail line expands | not recorded | not recorded | Not observed |
| Promotional banner loading fade | Banner content loads | Opacity fade | 300ms | cubic-bezier(0, 0, 1, 1) | Measured styles |
| Generic buttons and links | Hover / focus | Background, border, and colour transition | 250ms | cubic-bezier(.2, 0, 0, 1) | Measured styles |
| Short utility transitions | State change | Opacity shift | 200ms | cubic-bezier(.2, 0, 0, 1) | Measured styles |
| Transform transitions on panels | Hover / state change | Transform shift | 400ms | cubic-bezier(.2, 0, 0, 1) | Measured styles |
| Slow opacity fades | Content reveal | Opacity fade | 500ms | ease-in-out | Measured styles |
| Loading spinner | Waiting state | Rotation loop | 1000ms, infinite | linear | Measured styles |
| Skeleton placeholder pulse | Waiting state | Opacity pulse | 500ms token, infinite | ease-in-out | Measured styles |
| Gateway panels on load | Page load | Entrance animation | not recorded | not recorded | Not observed |
| Scroll-triggered reveals | Scroll | Reveal on entry | not recorded | not recorded | Not observed |
| Footer column expansion (mobile) | Tap heading | Column opens | not recorded | not recorded | Not observed |
| Newsletter confirmation | Form submit | Inline message appears | not recorded | not recorded | Not observed |

Rendered observation confirms the system rather than adding a separate choreography: at a 1440 by 900 viewport, hovering the header department links and a filled button produced genuine background-colour transitions of 250ms with the standard easing `cubic-bezier(.2, 0, 0, 1)`, exactly matching the measured token. At a 390 by 844 viewport, no genuine interface transition was recorded; the only observed animation was a 1000ms linear loading-spinner rotation, which is a waiting-state artifact and is excluded from the page motion described above. Builders should therefore implement the header and button hover transitions at 250ms with the standard easing, and should not invent entrance or scroll animations for the gateway panels.

Do not add parallax, scroll-jacking, autoplaying carousels, marquee text, or entrance choreography. If a builder wants a gentle fade for the gateway panels on load, that is a build choice outside the measured evidence and must be labelled as such in code comments, kept at or under the 500ms token, and disabled under reduced motion.

## Responsive

The measured breakpoints cluster around 767px, 1023px, and a ladder of wider thresholds at 1350px, 1440px, 1560px, and 1919px, with smaller adjustments at 320px, 460px, and 639px. The behaviour that matters for this page is:

- At 768px and wider, the gateway is a true split: two 50% panels side by side, bottom bars sticky, buttons facing the centre seam, arrow-on-hover active for fine pointers.
- At 767px and narrower, each panel becomes 100% wide and the gateway stacks vertically as a column; the right panel's image order is adjusted so its photograph and button read in a consistent sequence, and each button wrapper stretches to full width so the call to action is a large tap target.
- At 1023px and narrower, multi-column rows elsewhere on the page collapse toward a single column, and the promotional banner's centred headline variant gives way to its compact variant.
- Global horizontal padding steps through roughly 16px, 24px, 32px, 64px, and 80px as width grows, so text never touches the viewport edge and wide screens gain calm margins rather than longer lines.
- Hover-dependent behaviour (the button arrow, link fades) is gated behind a hover-capable, fine-pointer media query; touch devices never depend on hover to reveal essential controls.
- Footer columns become expandable sections on narrow screens and a static row on wide screens.

Honest limits: this specification is grounded in the homepage's own markup and styles at desktop and phone widths. Intermediate tablet behaviour between 768px and 1023px is described from the measured breakpoint rules rather than from a dedicated tablet render, so exact tablet spacing should be checked against the padding scale rather than assumed pixel-perfect. Very wide screens above 1919px are not recorded; cap the content sensibly and let the panels grow. Landscape phones, foldables, and print styles are not recorded and are left to sensible defaults.

## What does not exist

- No product grid, product cards, prices, sizes, or add-to-basket controls on this page.
- No hero headline, campaign slogan, or editorial copy overlaid on the gateway photographs.
- No carousel, slider, autoplay media, video background, or marquee.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or promotional modal.
- No search overlay behaviour beyond the header search control's presence; a full search experience is out of scope.
- No account dashboard, wishlist page, basket drawer, or checkout flow.
- No social media icons, payment badges, app-store badges, or trust seals in the footer.
- No breadcrumbs, category navigation tree, or mega-menu; the header carries only the two department links and utility icons.
- No real brand names, real domains, real phone numbers, or real campaign copy anywhere in the build.

## Build

Build a single page with semantic landmarks: a banner region for the promotional strip, a header, a main containing the gateway and newsletter sections, and a footer containing the link columns and legal bar. Use one stylesheet organised around the tokens in §1 — palette, spacing scale, padding steps, duration scale, and easing curves as custom properties — so the measured values live in exactly one place. The gateway uses a wrapping flex container; panels are 50% wide at 768px and above and 100% wide below it, with the bottom bar sticky on desktop and static in the stacked layout. Placeholder media are divs with an accessible label describing the intended photograph, a pale-neutral background, and a centred caption; give each placeholder the aspect ratio its photograph will occupy so the layout does not shift when real imagery is dropped in. Buttons are real links styled as outlined labels; the arrow glyph is an inline SVG shown only under a hover-capable fine-pointer media query. The newsletter form uses a labelled email input with inline validation messaging and a confirmation state that does not navigate. Footer columns use headings with lists of links; on narrow screens the headings become buttons toggling their lists, with `aria-expanded` kept in sync. All links point to `https://aldenmere.example/...` addresses and the single email link uses `hello@aldenmere.example`. Keep JavaScript minimal: banner toggle, footer accordions, and newsletter confirmation only, each degrading gracefully without it.

## Verify

- The promotional banner is 32px tall, red, black-text, single-line, with a chevron, and contains no close button.
- At 1440px wide the gateway shows two equal panels meeting at a centre seam, buttons facing the seam, arrows appearing only on hover with a fine pointer.
- At 390px wide the panels stack full width, buttons are full-width tap targets of at least 44px, and nothing scrolls horizontally.
- The palette contains no colour outside the seven measured values in §1, and the red appears only in the banner (and optionally one sale-text accent).
- Every link uses a `.example` address; every placeholder is labelled with its intended photograph; no real brand, domain, or campaign copy appears anywhere.
- No cookie banner, pop-up, modal, carousel, product grid, or price appears on the page.
- Keyboard-only navigation reaches the skip link, banner, department links, both gateway buttons, newsletter field, and every footer link in a logical order with visible focus.
- With reduced motion requested, transitions and looping animations are disabled and all content remains visible.
- With JavaScript disabled, both department choices, the newsletter form, and all footer links remain visible and usable.
- Motion timings in the build match §8A: 250ms standard transitions with the measured easing, and nothing labelled "not recorded" has been given an invented duration without being marked as a build choice.
