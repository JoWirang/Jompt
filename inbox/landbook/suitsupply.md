---
title: Cortland and Seam — Tailoring Fitted to the Man
sourceUrl: https://suitsupply.com/en-us/
siteType: Fashion & Beauty
author: agot
tags: mens-tailoring, editorial-commerce, full-bleed-imagery, fit-service, monochrome
---

# Cortland and Seam — Tailoring Fitted to the Man

## Role

You are a senior front-end engineer and motion designer building a single-page storefront for Cortland and Seam, a fictional menswear tailoring house. You work like the art director of a printed campaign: full-bleed photography placeholders, black and white fields, one warm grey text colour, light-weight grotesque type at modest sizes, and almost no decoration. Motion is quiet commerce motion — header colour changes as the page scrolls from dark imagery to light sections, link colours easing on hover, image tiles whose captions fade, and panels that slide on a long soft curve. You do not invent sale badges, countdowns, pop-ups, or playful effects that this specification does not name.

## Goal

Build one self-contained page that presents the house in this order: a fixed transparent header over a full-viewport campaign image, a category navigation row, a sequence of large editorial image tiles for new arrivals and seasonal stories, a fit-services strip explaining personal styling, made-to-measure, a saved fit record, and in-store alterations, a store-visit invitation block, three service assurance columns, and a black footer with newsletter signup and link columns. The page must feel like a calm, expensive fitting room: photography carries the colour, type stays light and small, and every interaction answers in about 300ms.

## Rules

- Use only fictional names, fictional collections, fictional store details, and labelled placeholder media. Never use a real retailer name, a real brand name, a real email address, a real telephone number, or a real street address.
- Every photograph is a placeholder element with a visible label such as "Placeholder — campaign image, tailored jacket" so the page is complete without external assets. If real photography is wired in later, keep the same boxes, crops, and timings. There is no video anywhere in this design.
- Do not add prices, currency symbols, sale percentages, discount badges, or financing offers anywhere. This homepage sells fit and service, not numbers; product tiles carry names and categories only.
- Do not add a cookie banner, a chat bubble, a loyalty points banner, a testimonial carousel, or star ratings. None of those exist in this design.
- Motion values in section 8A are measured values, not suggestions. Implement them exactly, including delays. Rows labelled CDP-rendered were observed running in a rendered capture at 1920 by 1000 with hovering and scrolling; rows labelled CSS-measured were read from the shipped stylesheet and were not all triggered during capture, so implement the declaration faithfully without claiming it was seen running.
- Respect `prefers-reduced-motion: reduce`: content-enter and shimmer animations in the reference already sit behind motion-safe guards, so under reduced motion remove transforms, show content immediately, and set every transition duration to 1ms.
- Keep the page usable with JavaScript disabled: category links, tile captions, service copy, and footer links must all be readable without hover or scripting.
- Contact addresses use the reserved example domain in running text, for example write to service@cortlandandseam.example for help, and never end a sentence with that address. Do not print any telephone number; offer contact by message or appointment instead.

# Replica Specification

## §1 Palette and type

### Palette

Measured colours, in order of frequency in the stylesheet:

- Warm charcoal `#2d2e2c` — primary text on light sections and the captured body colour. This is the ink of the page; pure black is reserved for fields, not body text.
- White `#ffffff` — light section background, text on dark imagery and in the footer, and the captured body background.
- Black `#000000` — the footer field, dark editorial sections, and the thin top progress line.
- Mid grey `#898989` — secondary text, captions, and disabled states.
- Pale grey `#efefef` and `#e1e1e1` — section washes, tile placeholder fills, and hairline borders on light.
- Border grey `#c6c6c6` — input borders and stronger dividers.
- Dark grey `#454545` and `#202020` — hover text on light and near-black panel fills.
- Warm paper `#f3f2ee` — a rare warm wash behind service content; use at most once.
- Deep navy `#183051` — a rare accent inside placeholder imagery only, never for interface chrome.
- Error red `#c33333` and `#c0392b` — form validation messages only.
- Success green `#60a42a` — form confirmation only.

No gradients are used for section backgrounds; a soft black-to-transparent scrim over campaign imagery is the only gradient, holding white captions legible. Translucency appears as white at reduced opacity for secondary text on dark and black at reduced opacity for overlays and the top progress line.

### Type

One grotesque sans family carries everything, in light, regular, and medium weights. In the reference it is a licensed face; substitute a free grotesque such as Inter or Archivo with the same weights, keeping sizes and tracking. The captured body font stack resolves to that grotesque with system fallbacks, body colour `#2d2e2c` on white.

- Page headline: visually restrained. The single top-level heading is a descriptive line for assistive technology at 16px on desktop and 32px in the mobile capture; the visible hero statement is carried by the campaign image and a large caption, not by display type. Build the visible hero caption at 32px to 40px, weight 500, tight heading tracking, white on the image scrim.
- Section and tile captions: 20px to 24px, weight 500, line-height about 1.25, rising to about 30px on large screens for the biggest tiles. Captions are capped at about 280px wide on the large tiles and left-aligned.
- Body and navigation text: 14px, line-height about 1.43, weight 300 for descriptive copy and 400 to 500 for links and labels.
- Small labels and legal text: 12px, weight 400.
- Eyebrow markers: a small superscript-style note at 7px, uppercase, letter-spacing 0.4px, aligned to the top of its caption, used for collection notes beside tile titles.
- Footer headings: 14px, weight 500, white; footer links 14px, weight 300, white at reduced opacity, brightening on hover.

Tracking is tight on headings and normal on body copy. Nothing is set in a serif, nothing is italic except where a collection note needs emphasis, and uppercase appears only in the tiny eyebrow markers and the wordmark.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, 64px tall in effect, with 16px side padding rising to 20px on large screens, sitting above everything else. Over the dark campaign image it is transparent with white text; once the page scrolls into light sections it gains a white background and charcoal text. That theme change is the signature motion of the page: background colour transitions in 300ms with `cubic-bezier(0.49, 0.03, 0.13, 0.99)`, and every header link colour transitions in 300ms with `cubic-bezier(0.4, 0, 0.2, 1)`. In the rendered capture this header background transition and sixteen header link colour transitions fired during scrolling and hovering, so implement the scroll threshold at the end of the hero image and keep both timings exact.

Left of the header: a menu button labelled for assistive technology as "Open menu", then the Cortland and Seam wordmark as plain uppercase text linking home. Right of the header: icon buttons for search, account, favourites, and cart, each with a text label for assistive technology and a generous touch area. Icon colour follows the same 300ms colour transition as the links. On hover with a fine pointer, header items shift from white to a muted grey over the image, and from charcoal to `#454545` over light sections. No dropdown mega-menu is visible in the resting homepage state; the menu button opens a navigation panel whose slide timing is covered in section 8A as a CSS-measured panel transition.

A thin 2px progress line sits at the very top during page transitions in the reference, scaling from the left over 500ms; it is a loading artefact, not page choreography, so do not reproduce it as a design element. It is recorded here only so its absence is deliberate.

## §3 Campaign hero and category row

The hero is a full-viewport campaign image placeholder, edge to edge, with responsive crops: a wide crop for desktop, a taller crop for tablet, and a portrait crop for mobile. The label inside reads "Placeholder — campaign image, tailored jacket and trousers". A soft scrim darkens the lower third. The visible statement sits low and left: a caption at 32px to 40px, weight 500, white, in the shape of "Do not just fit in. Find your own perfect fit." — keep the wording fictional and close to that shape without copying a real campaign line word for word beyond this generic sentiment. The descriptive top-level heading for assistive technology reads "Tailored and custom clothing for men" and is visually quiet.

Beneath or overlaid at the base of the hero, a category navigation row lists the departments as plain text links at 14px: New Arrivals, Tailoring, Trousers, Knitwear and Sweaters, Coats and Vests, Jackets and Blazers, Tuxedos, Shirts, Polos and T-Shirts, Shoes, Accessories. On desktop the row is a single line with even spacing; on mobile it scrolls horizontally without a visible scrollbar. Link colour transitions run 300ms with `cubic-bezier(0.4, 0, 0.2, 1)`; the resting colour is white over imagery or charcoal on white depending on placement, and hover moves it one step muted. Keep the row free of icons, badges, and underlines at rest.

## §4 Editorial image tiles

Below the hero, a sequence of large editorial tiles presents the season. Each tile is a full-bleed or half-width image placeholder with a caption block capped near 280px, a 20px to 24px medium-weight title in white, an optional 7px uppercase collection note, and the whole tile acting as one link. Caption opacity transitions in 300ms with `cubic-bezier(0.4, 0, 0.2, 1)`, resting at full opacity and easing to 80 percent on hover; in the capture this caption opacity transition fired on the large tiles, so keep it exact. Tiles in order, with fictional collection names:

- New Arrivals — full-width tile, portrait-leaning crop on mobile, wide crop on desktop.
- Latest in Tailoring — large tile, the strongest caption, paired with a second crop of the same story.
- Winter Essentials — half-width tile beside the next story on desktop, stacked on mobile.
- Outerwear Guide — half-width tile completing the pair.
- Holiday Dressing — full-width closing tile before the service content.

Image placeholders use pale grey `#efefef` fills with centred labels naming the story, and a darker scrim at the caption edge. There are seven images on the captured homepage in total, counting repeated crops; build five story tiles plus the hero and one store image, and do not add a product grid, price labels, or add-to-cart buttons anywhere on this page. Tile corners are square. Gaps between tiles are hairline-thin or zero; the rhythm comes from alternating full-width and paired tiles, not from card chrome.

## §5 Fit services strip

A light section explains why the house exists, in four statements with short supporting lines. Present them as a two-by-two grid on desktop and a single column on mobile, each cell holding a 20px title at weight 500 and 14px light copy in `#2d2e2c`:

- Personal styling and fit advice, in store or by message.
- A comprehensive made-to-measure programme, cut to your measurements.
- A saved fit record, so reordering skips the fitting room.
- Alterations by expert in-store tailors, finished to the same standard as the garment.

Above the grid, a section line in the shape of "Get personalised styling and fit advice" at 24px. Cells are separated by hairlines in `#e1e1e1`, with 24px vertical padding. No icons are required; if small line icons are used, keep them 20px, charcoal, and decorative. Hover on a cell changes nothing except, where the cell is a link, its title colour over 300ms.

## §6 Store visit and service assurances

A store invitation block pairs a wide image placeholder labelled "Placeholder — store interior, fitting rooms" with the heading "Visit us in store" at 24px to 30px, the line "Book an appointment or walk in for customisation, fittings, and styling advice", and a text link "Find your nearest store" with an arrow. The block sits on white or on the warm paper wash `#f3f2ee`; keep the copy free of any real city, street, or country name.

Beneath it, three assurance columns with hairline top borders, each holding a 20px title, two lines of 14px light copy, and a text link:

- Get personal style advice — have a style or fit question; chat online or book a store appointment. Link: "Ask a style expert".
- Free delivery and returns — free delivery in two to five business days, free thirty-day returns, or pick up in store. Link: "Learn more".
- Get your perfect fit — in-store alterations done within thirty minutes to three days. Link: no link, or "Book alterations".

Numbers in this section are written as words or small plain counts of days; no prices, no currency, no percentages. Column links transition colour in 300ms with `cubic-bezier(0.4, 0, 0.2, 1)`.

## §7 Footer and newsletter

The footer field is black `#000000` with white text. Its top block holds the heading "Get the latest on products and styling" at 20px to 24px, an email field with the assistive label "Email address for newsletter subscription", and a Subscribe button. Validation messages use error red `#c33333`; the success line reads "You are signed up" in white with a green confirmation marker in `#60a42a` if a marker is used. Beside the form, a contact column offers message and appointment routes in words only, plus the address service@cortlandandseam.example placed mid-sentence. No telephone number appears anywhere.

Below, four link columns with 14px medium headings and 14px light links, each column expandable as an accordion on mobile with a chevron that rotates over 300ms:

- Shop By — Coats, Tailoring, Trousers, Knitwear, Shirts, Shoes, Accessories.
- Support — Shipping and Delivery, Returns and Exchanges, Perfect Fit Guides, Frequently Asked Questions, Terms and Conditions, Accessibility.
- Services — Plan Your Visit, Custom Tailoring, Alterations, Fit Record, Gift Cards.
- About — Store Experience, Our Story, Press, Sustainability, Careers.

Footer links rest at white with reduced opacity and brighten to full white on hover over 300ms with `cubic-bezier(0.4, 0, 0.2, 1)`; in the stylesheet this colour transition pattern repeats across dozens of links and is the dominant motion declaration on the page. A bottom row holds social links as text or simple glyphs labelled for assistive technology, a country selector reading "Select country" with a fictional region name, a language selector reading "English", and legal links for privacy and terms. The wordmark repeats at the foot of the footer in uppercase white.

## §8A Motion Table

Trust order: CDP-rendered values first, then CSS-measured declarations, then JS literals. The capture ran at 1920 by 1000 with hovering over header and tile links and scrolling the full page; it recorded twenty-five animation events, of which one was the top loading progress line and is excluded as an artefact, leaving twenty-four genuine events: header link colour transitions, header background transitions, and tile caption opacity transitions, all at 300ms. No video exists on the page. Script bundles are a React storefront framework with no recovered duration or easing literals for page choreography, so choreography beyond the table is CSS-driven.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll past hero | Fixed header, background colour | transparent → white `#ffffff`, text white → charcoal | 300ms, delay 0 | cubic-bezier(0.49, 0.03, 0.13, 0.99) | Fires at hero boundary during scroll; fired twice in capture | CSS transition with a scroll listener; free alternative is the same CSS | Instant change at 1ms | CDP-rendered |
| 2 | Hover and header theme change | Header links and icons, colour | white → muted grey over image; charcoal → `#454545` on light | 300ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | Also fires for every link when the header theme flips | CSS transition | 1ms | CDP-rendered |
| 3 | Hover | Editorial tile caption, opacity | 1 → 0.8 | 300ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | Caption stays at full opacity | CDP-rendered |
| 4 | Hover | Category, assurance, and footer links, colour | resting → one step muted on light, reduced white → full white in footer | 300ms, delay 0 | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | 1ms | CSS-measured, same declaration family as row 2 |
| 5 | Open menu, search, or cart panel | Side panel, translate and visibility | off-canvas → in place, visibility hidden → visible | 400ms translate, 400ms visibility, delay 0 | cubic-bezier(0.5, 0.05, 0.1, 1) | Panel locks page scroll while open | CSS transition; free alternative is the same CSS with a class toggle | Panel appears without sliding | CSS-measured, untriggered |
| 6 | Open overlay content | Overlay block, opacity and translate | opacity 0, translate offset → opacity 1, in place | 300ms opacity, 500ms translate, delay 0 | cubic-bezier(0.6, 0.03, 0.2, 1) | None | CSS transition | Content shown immediately | CSS-measured, untriggered |
| 7 | Staged overlay entry | Overlay block, opacity and translate with delay | opacity 0 → 1 after 100ms; translate settles over 800ms | 400ms opacity with 100ms delay, 800ms translate, delay 0 | cubic-bezier(0.6, 0.03, 0.2, 1) | None | CSS transition | No delay, shown immediately | CSS-measured, untriggered |
| 8 | Expand a look or size selector | Expanding pill, padding and gap; label max-width | compact padding, label width 0 → padding 16px and 20px, gap 6px, label width 200px | 300ms, delays 300ms and 900ms for the two stages | ease-in-out for the pill, ease-in for the label | None | CSS keyframes; free alternative is a width transition | Final state shown immediately | CSS-measured, untriggered |
| 9 | Attention nudge on a carousel | Track, translate | 0 → offset against direction → back to 0 | 350ms out after 350ms delay, then 800ms back after 950ms delay | cubic-bezier(0.42, 0, 0.21, 1) | None | CSS keyframes | No nudge | CSS-measured, untriggered |
| 10 | Content entry | Page content block, opacity | 0 → 1 | 150ms, delay 0 | ease-out | On first render only | CSS keyframes behind a motion-safe guard | Shown immediately | CSS-measured, untriggered |
| 11 | Underline sweep on a text link | Link underline, width | 0 → full width | 2000ms or 6000ms depending on the link variant, delay 0 | linear | None; long variants fit slow reading links, do not shorten them | CSS transition on a pseudo-element | Underline shown full | CSS-measured, untriggered |
| 12 | Border emphasis on a field or tab | Pseudo-element border colour | resting grey → charcoal | 120ms, delay 0 | ease-out | None | CSS transition | 1ms | CSS-measured, untriggered |
| 13 | Header height or offset change | Header offset property | previous offset → new offset | 400ms, delay 0 | cubic-bezier(0.5, 0.05, 0.1, 1) | Follows announcement or panel state | CSS transition on a registered custom property; free alternative is transitioning top | Instant | CSS-measured, untriggered |

Stylesheet census behind this table: the dominant declaration is a 300ms colour transition with `cubic-bezier(0.4, 0, 0.2, 1)`, repeated across header, category, tile, and footer links; panel and overlay work uses the longer soft curves `cubic-bezier(0.5, 0.05, 0.1, 1)` and `cubic-bezier(0.6, 0.03, 0.2, 1)` at 400ms to 800ms. Keyframes ship for a loading bar, a skeleton shimmer at 2000ms ease-in-out infinite, content entry, the nudge pair, fade-in, and the expanding pill pair; the loading bar and skeleton shimmer are artefacts and must not become design elements. An autofill rule transitions background and text colour over an effectively infinite duration to defeat browser autofill tinting; it is not motion and is excluded. Per-element duration and delay custom properties appear in one utility pattern; their values are set per element in markup, so the table records the fixed declarations instead.

## Responsive

Breakpoints in the stylesheet sit at 40rem, 48rem, 64rem, 80rem, 90rem, and 120rem, with hover rules guarded by fine-pointer and hover-capable media queries. The mobile capture at 390 by 844 showed no horizontal overflow, a 32px top-level heading, and a page height of about 3340px against 7142px on desktop, reflecting stacked tiles and collapsed footer columns; lazy-loaded lower content may account for part of that difference, so treat the mobile height as approximate.

- At or below 64rem: the category row scrolls horizontally, paired tiles stack full-width, the fit-services grid drops to one column, and assurance columns stack with hairlines between them.
- At or below 48rem: header side padding returns to 16px, tile captions step to 20px, the hero uses its portrait crop, and footer link columns become accordions.
- At or above 90rem: tile captions rise toward 30px, side padding widens, and the hero caption caps at 40px so the image stays dominant.
- Touch devices: hover opacity and colour changes must not hide information; captions rest at full opacity and every tile remains a plain link.

## What does not exist

No prices, no currency, no sale or discount messaging, no product grid with buy buttons, no video, no carousel on the homepage, no testimonials, no ratings, no loyalty programme banner, no cookie banner in this specification, no chat widget, no telephone number, no street address, and no real city or country name. The cart, account, and search icons exist in the header, but their panels are covered only by the panel transition in the motion table; do not build checkout, account, or search-results pages. If a component is not named in sections 2 to 7, do not add it.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per numbered block, and footer. Use CSS custom properties for the palette in section 1 and CSS transitions for every row of the motion table; no animation library is required, and the free alternative in each row is plain CSS. Placeholder images are labelled boxes with the crops named: hero full-viewport with desktop, tablet, and mobile variants, story tiles 4 by 5 on mobile and 16 by 9 or paired halves on desktop, store image 16 by 10. The header theme flips with a scroll listener at the hero boundary, throttled by animation frame, toggling one class. The menu button opens the side panel with the 400ms slide from the motion table, closes on escape, and returns focus to the button. Footer accordions on mobile are buttons with expanded state. The newsletter form validates an email shape locally and shows the success or error line without sending anything. All icon buttons carry text labels for assistive technology, and focus states are visible charcoal outlines on light and white outlines on dark.

## Verify

Check the finished page against this list before calling it done. Header fixed and transparent over the hero, white with charcoal text after scrolling past it, background easing in 300ms on the long soft curve and link colours easing in 300ms. Hero placeholder filling the first viewport with a white caption low and left and a category row of eleven departments. Five editorial tiles in order with captions capped near 280px and caption opacity easing to 80 percent on hover over 300ms. Fit-services grid with four statements. Store invitation with image placeholder and nearest-store link. Three assurance columns with delivery, returns, and alterations copy and no prices. Black footer with newsletter form, four link columns, social and selector row, and legal links. At 390px wide there is no horizontal overflow, tiles stack, the category row scrolls sideways, and footer columns become accordions. With reduced motion enabled, panels appear without sliding and every transition completes in 1ms. Search the page text to confirm no real retailer or brand name appears, no price or currency symbol appears, no telephone number appears, and the only email address uses the example domain mid-sentence.
