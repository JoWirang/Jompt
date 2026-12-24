---
title: Kestrel Carbonworks — Precision Carbon Wheels
sourceUrl: https://lightweight.info/
siteType: Shopping & Retail
author: tole
tags: cycling, carbon wheels, product story, editorial, monochrome
---

# Kestrel Carbonworks — Precision Carbon Wheels

## Role

You are a senior front-end engineer and interaction designer rebuilding a premium cycling-equipment homepage as a single, self-contained web page. Work from this specification alone. Every brand, product, person, place, quotation, and contact detail below is fictional; use the fictional names exactly as given and do not substitute real-world names.

## Goal

Recreate the feeling of a restrained, engineering-led product story for hand-built carbon bicycle wheels: a near-monochrome palette, oversized uppercase headlines, full-bleed riding photography (represented here by labelled placeholder boxes), a five-chapter scrolling narrative, a social-proof card row, journal cards, a short brand statement, a newsletter block, and a dense utility footer. The page should feel quiet, precise, and expensive rather than loud or promotional. There is no price list, no cart, and no checkout on this homepage; commerce is reached only through a Shop link in the navigation.

## Rules

- Build one homepage only. Navigation items may be links, but they do not need working destination pages; point them at in-page anchors or at fictional `.example` addresses where a full address is required.
- Use only the measured colours listed in §1. Do not introduce accent colours, gradients with new hues, or coloured badges.
- Describe and select type by character only: a clean grotesque sans for everything. Do not load or name any proprietary typeface.
- All imagery is a labelled placeholder box: a flat panel in one of the §1 greys with a short caption naming the intended photograph, for example `[Photo: rider leaning through a rocky mountain pass at dawn]`. No external image URLs, no stock-photo links, no generated artwork.
- Fictional contact details only, using `.example` addresses such as `studio@kestrel-carbonworks.example`. Never use a real domain for email or links.
- Do not add a cookie banner, consent dialog, age gate, newsletter pop-up, chat widget, or promotional modal of any kind. The newsletter is an inline section near the footer, nothing more.
- Motion must follow §8A exactly. Where §8A says "not recorded", either leave the element static or use a plain opacity change with no stated duration claim in comments or copy.
- Keep copy in English, short, and declarative. Headlines are uppercase; body copy is sentence case; eyebrow labels are small uppercase with wide letter-spacing.
- Respect `prefers-reduced-motion`: disable chapter transitions and hover rotation, and show all chapter copy without scroll-triggered movement.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for every surface, line, and text colour on the page:

- Paper white `#fff` — page background for light sections, text on dark photography, button text on dark fills.
- Pure black `#000` — strongest text, icon strokes, and the deepest photographic overlays at reduced opacity.
- Near-black `#101010` — dark section backgrounds, the footer field, and the mobile menu panel.
- Charcoal `#191919` — secondary dark panels, card backgrounds on dark sections, and hover fills.
- Mid grey `#353535` — body text on light sections, hairline borders on light sections, and placeholder-box fills for dark photographs.
- Stone grey `#717170` — secondary text, captions, eyebrow labels on light sections, disabled states, and hairlines on dark sections.
- Mist `#f8f8f8` — alternate light section background, newsletter field background, and placeholder-box fills for light photographs.

No other hex values may appear. Tints are achieved only by opacity over these values, for example black at 40–60% opacity over a photograph placeholder to keep white headline text legible.

Type character: one neutral grotesque sans-serif family throughout, with no serif and no display face. Headlines are bold, uppercase, tightly leaded (roughly 0.95–1.05 line-height), and set very large — the chapter headlines should dominate their viewport, roughly 56–96px on desktop and 34–48px on mobile. Eyebrow labels are 11–13px, medium weight, uppercase, with letter-spacing around 0.18em. Body copy is 16–18px regular with 1.5–1.65 line-height and a maximum measure near 34–40 characters per line in the chapter text column, so paragraphs read as narrow editorial columns rather than wide blocks. Navigation and footer links are 13–15px. Buttons are 13–14px, medium weight, with generous horizontal padding and fully rounded pill ends. Numerals, where they appear in specifications or the footer, use the same sans; do not switch to a mono face.

Layout character: full-bleed sections edge to edge, generous vertical rhythm, hairline rules separating footer columns, and a strict grid in which text sits in a left or right column while photography fills the remaining width or the entire background. Corners are mostly square; pill buttons and the newsletter input are the only strongly rounded elements, with a modest radius on social cards.

## §2 Header and navigation

A slim fixed header overlays the top of the hero. On the left, the wordmark "KESTREL" in bold uppercase letterspaced sans, paired with a small square mark. In the centre or right, primary links in this order: Wheels, About Us, Dealer, Service, Shop. The Shop link is visually equal to the others, not a filled button. A search icon button sits at the far right of the header; activating it expands a search bar within the header whose border and text colours transition over 750ms ease-out, as measured in rendered capture. Search results behaviour is not recorded; implement a plain expanding input with a fictional placeholder such as "Search wheels, technology, athletes" and no live results. Header text starts white over the dark hero and, once the page scrolls into light sections, the header gains a white or near-black background with contrasting text; the colour change is a measured 750ms ease-out background transition (see §8A). Link hover is a colour change over 300ms ease-out, with no underline animation recorded.

"Wheels" and "About Us" open a mega-menu panel beneath the header on hover or focus. The Wheels panel lists three product names in large type — AURELION ARC, BRACKEN PEAK, SOLSTICE TOUR — plus a "See all" link. The About Us panel lists About Us, Technology, Athletes, and Partners under a small "Who we are" heading. The panel background is near-black `#101010` with white text, or white with black text when the header is in its light state; keep one treatment consistently. Menu links shift colour on hover over 300ms ease-out. No dropdown timing beyond that colour change was recorded; panel appearance itself is "not recorded", so a simple fade or instant toggle is acceptable without claiming a measured duration.

On mobile the header collapses to wordmark plus a menu button. The opened menu is a full-height near-black panel listing Wheels with its three product names, About Us with its four sub-links, then Dealer, Service, and Shop, followed by a compact utility row (Dealers, Service, Jobs, legal links) mirroring the footer. Menu button icon may rotate on toggle; icon rotation transitions of 300ms ease-out were measured in the stylesheet, so use that value if rotation is implemented.

## §3 Chapter one — Welcome

The hero is a full-viewport chapter. Background: a labelled placeholder box filling the screen, captioned `[Photo: rider leaning low through a rocky mountain pass, dramatic side light]`, darkened with black at roughly 40% opacity. Content sits low-left: eyebrow "WELCOME", then the headline "THE EVOLUTION OF PERFORMANCE" in stacked uppercase lines, then a pill "Learn more" button in white fill with black text. No sub-headline paragraph in this chapter; the headline carries it. A small scroll hint may sit at the bottom edge, but no animated scroll indicator timing was recorded, so keep it static text or a plain chevron.

## §4 Chapter two — Philosophy

Eyebrow "PHILOSOPHY", headline "PERFORMANCE ENGINEERED", and a short paragraph in the narrow text column: performance is control in every turn, balance on rough surfaces, and confidence in how the wheel answers the road; decades of development sit behind that response, and the result is a riding experience built on precision and trust. Write two to three sentences in that spirit, fictional and generic, without naming real races, teams, or riders. Photography: `[Photo: rider climbing a cobbled mountain road through green forest]`, either as a full-bleed background with dark overlay and white text, or as a large right-hand panel beside dark text on white. Keep the alternating rhythm described in §7: chapters alternate between photographic full-bleed and light editorial layouts so the scroll feels like turning magazine spreads.

## §5 Chapter three — Craft

Eyebrow "CRAFT", headline "HANDMADE IN THE ALDER VALLEY", paragraph: each wheel is laid up by hand from the studio's own carbon composite, using aerospace-style engineering and a rim-to-rim one-piece construction for low weight, high stiffness, and a ride that feels tuned to the rider. Photography: `[Photo: close-up of a carbon cockpit surface with a small workshop decal]`. If a specification strip is added, keep it to three fictional figures maximum (for example a rim depth, a wheelset weight, and a rider weight limit) in small uppercase labels with large numerals, separated by hairlines in stone grey. No prices appear in this chapter.

## §6 Chapter four — Innovation

Eyebrow "INNOVATION", headline "INNER RIB ARCHITECTURE", paragraph: an internal rib structure strengthens the rim from the inside out, raising lateral stiffness without adding weight, so more of the rider's power reaches the road. Photography: `[Photo: cutaway detail of a carbon rim showing internal ribbing]`. A simple line diagram may be drawn with CSS borders or inline SVG strokes in stone grey on near-black, showing a rim cross-section with internal ribs; keep it schematic, unlabelled except for the caption, and free of invented measurements. Do not present engineering claims beyond the qualitative paragraph above.

## §7 Chapter five — Evolution, and chapter rhythm

Eyebrow "EVOLUTION", headline "AURELION ARC", paragraph: the newest all-round road wheel in the range, re-engineered for aerodynamics, stiffness, and control across climbs, descents, and flat terrain, and the first model to carry the internal rib structure. A pill "Learn more" button closes the chapter. Photography: `[Photo: two riders on a gravel road through rugged mountains under overcast sky]`.

Chapter rhythm across §3–§7: five chapters, each at least one viewport tall on desktop, each with the same eyebrow-headline-paragraph order, alternating dark photographic and light editorial treatments, with the text column alternating sides where the layout is split. On mobile the same five chapters stack in the same order with photography above text; the mobile copy may be the shorter variant of each paragraph. Chapter-to-chapter movement is ordinary document scroll; any pinned or crossfading chapter behaviour beyond the measured transitions in §8A is "not recorded", so do not claim scroll-jacking, pinning durations, or parallax rates. A restrained reveal — copy fading and easing in with the measured opacity and position transitions — is within the evidence. A slim scroll-timeline indicator, a vertical list of small ticks at the page edge marking the five chapters, may accompany the sequence; its items transition opacity over 300ms ease-out as the active chapter changes, matching rendered capture.

## §8 Social proof row

After the chapters, a light section headed by the hashtag "#ridekestrel" in large bold type, with a small "Play" affordance if a video placeholder is included: a wide placeholder box captioned `[Video still: rider at dusk wearing a white helmet and tinted glasses]`. Below or beside it, three quote cards in a row on desktop, stacked on mobile. Each card is a photograph placeholder on top and a short quotation beneath, attributed to a fictional handle such as `@maren.rides`, `@tomashillclimb`, and `@thequietpeloton`. Quotations are one or two sentences about riding further, climbing stronger, or the feeling of the wheels, written fresh for this fictional brand. Cards use mist `#f8f8f8` or white backgrounds, hairline stone-grey borders, and a modest corner radius. Hover may shift border colour using the measured 300ms ease-out colour transition; no card lift distance or shadow timing was recorded, so keep any transform unclaimed or omit it. Cards link to fictional `.example` profile addresses, never to a real social network.

## §8B Journal cards and background motif

Below the social row, a journal strip of editorial cards: each card carries a photograph placeholder, a small category eyebrow, and a headline near 24px, for example fictional stories about altitude training, rim aerodynamics testing, and a winter workshop diary. Three cards on desktop, stacked on mobile, hairline-separated rather than boxed, with headline colour transitioning over 500ms ease-out on hover. Card dates and authors, if shown, are fictional. Behind the light sections, a very subtle grain overlay and one oversized thin circle outline in stone grey at low opacity drift across section boundaries as a background motif; the circle's position transitions were rendered at 1600ms ease-out for left and top movement and its slow rotation at 2000ms linear, so implement it as a decorative, pointer-events-none element that eases between chapter positions rather than spinning continuously.

## §9 Brand statement

A centred statement section on white or mist: "At Kestrel, we craft more than wheels. We shape instruments of performance." Set it large, roughly 32–44px on desktop, regular or medium weight, sentence case, maximum width near 720px, centred. Beneath it a single text link "About Us" with a small arrow glyph, colour transitioning over 300ms ease-out on hover. No photograph in this section; the whitespace is the design.

## §10 Newsletter

A light section with heading "Subscribe to our newsletter", one supporting sentence ("Stay informed with the latest from Kestrel Carbonworks."), an email input labelled "Your email*" and a pill "Sign up" button in black fill with white text. Beneath the form, a required consent checkbox with the sentence "I agree to the collection and processing of my personal data as described in the Privacy Policy." where "Privacy Policy" is a link. This inline checkbox is part of the form only; it is not a banner and must not be expanded into one. Input background is mist `#f8f8f8` with a stone-grey hairline; focus state darkens the border using the measured 250ms ease-out background and border transition. Validation and success messages are "not recorded"; implement a plain inline confirmation sentence after submit and an inline error sentence for an empty or malformed address, with no timing claims. The form does not send data anywhere; prevent default submission.

## §11 Footer

Near-black `#101010` footer with white text, organised in columns. Column one, "Wheels": AURELION ARC, SOLSTICE TOUR, BRACKEN PEAK. Column two, "About us": About us, Technology, Athletes, Partners. Column three, "Additional": Dealers, Service, Jobs, Documents, Privacy Policy, Terms & Conditions, Imprint. Column four, "Contact": a fictional telephone number in international format using a clearly fictional range, an email link `studio@kestrel-carbonworks.example`, and a "Contact us" link. A language selector labelled "English" may sit in the footer utility row as a plain select element; its open and close timing is "not recorded". Bottom row: a hairline in stone grey, then the legal line "© 2026 KESTREL CARBONWORKS, Alder Valley" on the left and utility links on the right. Footer link hover is the measured 300ms ease-out colour change. Do not include a cookie-settings link, social icons row, payment marks, or app-store badges; none are part of this specification.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet transitions, then script literals. Rows marked "not recorded" must not be given invented durations in code comments or copy. Loader, spinner, and consent-banner artefacts are excluded from this table entirely.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Rendered capture (desktop) | Chapter and timeline elements | Left position change, the most frequent rendered transition | 300ms | ease-out |
| Rendered capture (desktop) | Copy, captions, timeline items | Opacity change | 300ms | ease-out |
| Rendered capture (desktop) | Headlines and links | Colour change | 500ms | ease-out |
| Rendered capture (desktop) | Header, search bar, controls | Colour and border-colour change | 750ms | ease-out |
| Rendered capture (desktop) | Large media and circle motif | Transform, width, and height change | 1200ms | cubic-bezier(0.33, 0, 0, 1) |
| Rendered capture (desktop) | Panels and controls | Background, border-colour, and corner-radius change | 1000ms | cubic-bezier(0.33, 0, 0, 1) |
| Rendered capture (desktop) | Background circle motif | Left and top position change | 1600ms | ease-out |
| Rendered capture (desktop) | Background circle motif | Rotation | 2000ms | linear |
| Hover / focus | Navigation, menu, footer, and text links | Colour change | 300ms | ease-out |
| Scroll into light section | Fixed header | Background colour change | 750ms | ease-out |
| Hover | Buttons and link fills | Background colour change | 750ms | ease-out |
| Hover | Secondary buttons | Background colour change | 500ms | ease-out |
| Hover / toggle | Menu and disclosure icons | Rotation | 300ms | ease-out |
| Reveal | Chapter copy and media | Opacity change | 500ms | ease-out |
| Reveal (fast variant) | Small captions and labels | Opacity change | 250ms | ease-out |
| Reveal (slow variant) | Large media panels | Opacity change | 400ms | ease-out |
| Layout change | Expanding panels, width | Width change | 1000ms | ease-in-out |
| Layout change | Expanding panels, height | Height change | 1500ms | ease-out |
| Layout change | Media frame resize | Width and height change | 800ms | ease-in-out |
| Layout change | Sliding indicator | Left position change | 800ms | ease-in-out |
| Layout change | Grid spacing | Gap change | 1000ms | ease-out |
| Focus | Newsletter input | Background and border colour change | 250ms | ease-out |
| Hover | Cards and controls | Border colour change | 750ms | ease-out |
| Script-driven reveal | Chapter elements | Script literal durations of 400ms, 500ms, 750ms, 850ms, 1000ms, 1200ms, and 1500ms appear in page scripts; assign them only to generic fade and slide reveals | as listed | cubic-bezier(0.33, 0, 0, 1) measured in stylesheet |
| Media viewer slide | Full-screen media panels | Slide in and out | 850ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Chapter pinning / parallax | Chapter sections | not recorded | not recorded | not recorded |
| Mega-menu panel appearance | Header panels | not recorded | not recorded | not recorded |
| Mobile menu open/close | Menu panel | not recorded | not recorded | not recorded |
| Newsletter validation feedback | Form messages | not recorded | not recorded | not recorded |

Rendered-capture note: desktop capture at 1440×900 recorded genuine transitions throughout the chapter sequence (position, opacity, colour, size, and radius changes listed above); the mobile capture timed out before writing results, so mobile motion is specified from the measured stylesheet breakpoints and transitions only, not from rendered mobile evidence. No consent or cookie control was activated during capture, and no loader or spinner timing is included above.

## Responsive

Two measured breakpoints structure the layout: a tablet boundary near 952px and a mobile boundary near 767px, with hover-only treatments gated behind hover-capable pointers and reduced-motion preferences respected. Above 952px: full header navigation with mega-menus, split chapter layouts with side text columns, three social cards in a row, and four footer columns. Between 768px and 952px: navigation may compress, chapter text columns widen, social cards may go two-plus-one, and footer columns wrap to two. At or below 767px: hamburger header with full-height menu, chapters stack with photography above copy, headlines step down to the mobile sizes in §1, social cards stack full width, the newsletter form stacks input above button, and footer columns stack in the order Wheels, About us, Additional, Contact, legal row last. Touch targets are at least 44px tall. No horizontal scrolling at 390px width; placeholder boxes keep a 4:3 or 16:9 ratio with `aspect-ratio` rather than fixed heights. Mobile layout above is derived from the measured 767px and 952px breakpoints; the rendered mobile capture timed out, so mobile-specific motion and exact mobile spacing are not recorded and must not be presented as verified.

## What does not exist

- No prices, product cards with buy buttons, cart, checkout, or account sign-in on this homepage.
- No cookie banner, consent dialog, privacy pop-up, or cookie-settings link.
- No chat widget, support bubble, promotional modal, exit-intent overlay, or countdown timer.
- No event calendar or dealer map on this homepage; Dealer and Service are navigation links only, and the journal strip is a card row, not a full blog index.
- No specification comparison table, geometry chart, or sizing calculator on this homepage.
- No real photography, real logos, real social embeds, or real external links; every visual is a labelled placeholder and every address is fictional.
- No always-visible search field; search is an icon button that expands a header search bar, with no recorded results behaviour.
- No breadcrumbs, pagination, or sidebar.

## Build

Build a single static page with semantic landmarks: `header`, `nav`, `main` with one `section` per chapter and per content block, and `footer`. Use one `h1` for the hero headline, `h2` for chapter and section headlines, and `h3` for footer column headings and card attributions where needed. Implement the header state change with a scroll listener toggling a class, mega-menus with hover and focus-within, the expanding search bar with a button toggling `aria-expanded`, and the mobile menu likewise. Chapter reveals use an intersection observer adding a visible class that transitions opacity and position with the §8A values; elements must be fully visible when JavaScript is disabled or reduced motion is preferred. Placeholder boxes are `figure` elements with a flat §1 background and a visible `figcaption` carrying the bracketed photo description. Keep all CSS in one style block or one stylesheet, all script in one script block, and no external requests of any kind. The page must work opened directly from disk.

## Verify

- Header shows wordmark plus Wheels, About Us, Dealer, Service, Shop, and a search icon button in order, and both mega-menus list exactly the fictional products and sub-links named in §2.
- Five chapters appear in order — Welcome, Philosophy, Craft, Innovation, Evolution — each with eyebrow, uppercase headline, and the specified copy themes; only chapters one and five carry a "Learn more" button.
- The hashtag section shows three fictional quote cards, the journal strip shows three fictional editorial cards, the brand statement matches §9, and the newsletter form includes the required checkbox sentence.
- Footer columns match §11, the legal line is fictional, and every email or external-style address ends in `.example`.
- Only the seven §1 hex values appear anywhere in the code; type is a single grotesque sans with no proprietary names.
- Every image area is a labelled placeholder box; there are no external URLs, no banner or modal of any kind, and no prices.
- Motion timings in code match §8A rows; anything marked "not recorded" carries no invented duration.
- At 1440px, 768px, and 390px widths there is no horizontal scroll, the mobile menu opens and closes, and reduced-motion mode shows all copy statically.
