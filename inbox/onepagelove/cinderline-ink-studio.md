---
title: Cinderline Ink Studio
sourceUrl: https://sebastiancamargo.com/
siteType: Portfolio
author: tole
tags: portfolio, tattoo, dark, gallery, one-page
---
# Cinderline Ink Studio

## Role

You are a front-end developer and interaction designer rebuilding a single-page portfolio for a fictional black-ink tattoo artist. You care about restraint: near-black surfaces, white type, generous empty space, oversized display lettering that breaks across lines, and photography-led gallery tiles that carry all of the visual weight. You reproduce structure, rhythm, hierarchy, and measured motion faithfully, while every name, place, image, count, and line of copy in your build is invented for this fictional studio.

## Goal

Build one long, dark, editorial one-page site for "Rowan Cinder", a fictional illustrative and geometric black-ink tattoo artist working from a private studio in the invented city of Northhaven. The page must, in order: open with a minimal header and a full-height hero built from three short stacked statements; introduce the artist in a numbered About section with a portrait placeholder and two short paragraphs; present a numbered Selected Work section with a two-category gallery index and rows of large tattoo photograph placeholders; answer five common booking questions in a numbered, expandable FAQ section; and close with a numbered Contact section giving one email address and one social handle, followed by a compact footer with a back-to-top control. A visitor should be able to scan the whole page in under a minute, understand the two specialisms, browse the flavour of the work, learn how booking works, and reach the contact details without ever leaving the page except through the two gallery category links and the social link.

## Rules

- One page only. In-page anchors move between the hero, About, Work, FAQs, and Contact sections; the two gallery categories may link to placeholder category routes, and the social link may leave the page. Do not build booking forms, shops, blogs, account areas, or checkout flows.
- Every brand, person, place, date, count, price, and sentence is fictional. Use only the invented names and copy supplied in this specification. Contact details must use a `.example` address and an invented social handle; never use a real person's name, studio, city, or handle.
- All photography is represented by labelled placeholder boxes. Each box states what the photograph would show (for example, "Placeholder: healed geometric sleeve, forearm, studio light") and keeps the aspect ratio described for its slot. Do not hotlink, generate, or embed real tattoo photography.
- The palette is strictly monochrome. Use only the measured values listed in §1; do not introduce accent colours, gradients, coloured shadows, or tinted overlays. If a state needs emphasis, use weight, underline, inversion, or spacing instead of colour.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, age gate, or promotional overlay of any kind.
- Motion must stay quiet and physical: elements rise into place with a soft spring settle, gallery tiles scale very slightly, and accordions open smoothly. Nothing bounces theatrically, spins, flashes, or loops for decoration. Honour `prefers-reduced-motion` by removing travel and scale while keeping content fully visible.
- Type is set in a neutral grotesque sans for body and labels, with a tighter, heavier display cut of the same family character for the oversized headings. Do not load decorative, script, or novelty typefaces; the personality comes from scale, case, and line breaks.
- Keep the layout usable with a keyboard: visible focus outlines in white, logical tab order through header, gallery links, FAQ toggles, and contact links, and FAQ buttons that expose their expanded state to assistive technology.
- Do not invent extra sections, testimonials, price lists, award logos, press mentions, or client names. If something is not described here, it does not exist on the page (see "What does not exist").

# Replica Specification

## §1 Palette and type

Measured palette (the only colours permitted, six distinct values):

- Pure black `#000` — page background, header background, footer background, and the ground behind every photograph placeholder.
- Near-black `#1a1a1a` — raised panels: FAQ rows at rest, gallery tile backing, and subtle separation between stacked sections where a hairline is not enough.
- White `#fff` — primary text, display headings, hairline rules at full strength, focus outlines, and inverted button fills.
- Light grey `#ccc` — secondary text on black: captions, meta labels, footer small print, and the resting colour of the social handle.
- Mid grey `#999` — tertiary text: section numbers, counts in parentheses, placeholder labels inside empty image boxes, and disabled-looking meta.
- Dark grey `#666` — hairline dividers between FAQ rows and gallery rows, placeholder box borders, and the underline track beneath text links at rest.

No other colour appears anywhere, including hover states, selection colour (use white background with black text), scrollbar styling if any, and form-free interactive states. Photograph placeholders are flat near-black boxes with a dark grey border and a centred mid-grey label; they must not contain gradients or silhouettes.

Type character:

- One grotesque sans family character throughout, in two voices: a display voice (tight letter-spacing, heavy weight, very large sizes, often uppercase or title case with deliberate mid-word line breaks) and a text voice (regular weight, comfortable line-height, sentence case).
- Display sizes step down roughly as: hero statements and section titles at the largest scale (around 144px on wide desktop, stepping through about 104px and 96px at narrower widths), category names around 64px, FAQ questions around 40px, and lead paragraphs around 24px. Exact pixel values may flex with fluid sizing, but the ratios must hold: a section title should dwarf its body copy by at least four to one.
- Body copy sits at 16–20px with line-height around 1.4–1.5; labels, meta, and footer text sit at 12–14px, frequently uppercase with slight letter-spacing for eyebrow labels such as section numbers and "Tap to view" hints.
- Headings frequently break mid-word or mid-phrase across two lines with the second line indented or right-shifted, creating a staggered, poster-like stack. Preserve that behaviour: for example a one-word title may break near its end with the final letters dropping to a second, offset line, and two-word titles break after the first word with the second word shifted right. The effect to keep is the broken, oversized stack, not any specific letter split.
- Numbers are part of the design: each section carries a parenthesised index — (01), (02), (03), (04) — set small beside or above its title, and gallery categories carry parenthesised piece counts.

Layout character: a wide outer margin, content aligned to a loose twelve-column feel, hairline rules separating major blocks, and long vertical breathing room between sections (roughly one viewport of scroll per section on desktop). Nothing is centred except occasional hero statements and placeholder labels; most blocks hang from the left margin with meta pushed to the right edge.

## §2 Header and hero

The header is a slim, fixed or sticky black bar with no visible bottom border at rest. On the left sits a small wordmark placeholder: the studio name "Cinderline" in bold white sans, or a compact monogram box labelled "Placeholder: studio monogram". On the right sits a single text control labelled "Menu" in white at label size. Activating Menu opens a simple full-width black overlay panel listing four anchor links — About, Work, FAQs, Contact — in large display type with their section numbers, plus the email and social links in small type at the panel foot. The overlay closes with the same control (label switches to "Close") or by choosing a link. No other navigation, search, cart, or language switcher exists.

The hero fills at least the first viewport below the header. It is composed of three short stacked statements in the display voice, each on its own line, left-aligned with staggered indents, for example:

- "Black-Ink Tattooing"
- "Since 2017"
- "Northhaven / Studio"

Beneath or beside the statements sits a large portrait placeholder box (roughly portrait aspect, labelled "Placeholder: artist portrait, arms crossed, black backdrop") that overlaps the type block slightly on desktop, so the words pass in front of or behind the image edge. A small "Scroll" hint with a downward arrow or a thin vertical line sits at the bottom edge of the hero, linking to the About section. There is no hero button, no badge, no rating, and no subheading paragraph; the three statements and the portrait are the entire hero. On entry, the statements rise into place in sequence (see §8A) and the portrait settles from a slight scale.

## §3 About — section (01)

The About section opens with the index "(01)" in mid grey at label size, followed by the oversized title "About" in the broken-stack treatment. To one side (right column on desktop) sits a portrait placeholder, labelled "Placeholder: artist at work, machine in hand, close crop". The main column carries, in order:

- The artist's name, "Rowan Cinder", as a strong subheading.
- A lead paragraph (around 24px) introducing the practice, with the two specialisms emphasised as underlined in-page links: "Rowan Cinder is a black-ink tattoo artist based in Northhaven. The studio specialises in Illustrative Black-Ink and Geometric work." The words "Illustrative Black-Ink" link to the illustrative gallery anchor and "Geometric" links to the geometric gallery anchor.
- A body paragraph: "Rowan began tattooing in 2017 and built a reputation for calm, precise linework and honest advice about placement and ageing."
- A second body paragraph: "Every piece is drawn for one person only. Flash is never repeated, and large work is planned across sessions so the design can grow with the body."
- A closing prompt in stronger type: "Interested in getting tattooed?" followed by an underlined "Contact me" link to the Contact section and the trailing words "to book an appointment."

Keep the column narrow (roughly half the page width on desktop) so lines stay short and the portrait carries the other half. Hairline rule above the section; generous space below before Work begins.

## §4 Selected Work — section (02)

The Work section opens with "(02)" and the oversized broken-stack title "Selected Work". A short intro paragraph follows: "Over the years I have had the opportunity to make many pieces I am proud of. Here are a few favourites." A small eyebrow label reads "Tattoo Gallery" with a hint "Tap to view" aligned to the opposite edge.

Below, two category rows act as the gallery index. Each row is a full-width link with a hairline above it, containing the category name in display type (around 64px), a parenthesised count in mid grey, and a small arrow or "View" label at the right edge:

- "Illustrative Black-Ink" — count "(18)" — links to a placeholder category route.
- "Geometric Black-Ink" — count "(12)" — links to a placeholder category route.

Under the index, the page shows a film-strip style run of large photograph placeholders representing favourite pieces. On desktop these appear as two staggered columns of tall portrait boxes with captions beneath each, alternating vertical offsets so the grid feels editorial rather than mechanical. Eight placeholders is the right count. Captions are invented piece titles in small white type with a grey meta word, for example: "Harbour Fox — forearm", "Twin Herons — back", "Orchard Serpent — calf", "Paper Moon Moth — sternum", "Thorn Crown — upper arm", "River Saint — thigh", "Dotwork Atlas — shoulder", "Night Garden Sleeve — full arm". Each box is labelled inside as a placeholder describing the shot. Hovering a tile scales the placeholder very slightly and brightens its caption from light grey to white; the tile itself is not a link unless it belongs to a category row. There are no prices, no "book this design" buttons, and no filtering controls beyond the two category links.

## §5 FAQs — section (03)

The FAQ section opens with "(03)" and the oversized broken-stack title "FAQs". An intro paragraph reads: "Clients regularly ask about booking, deposits, and aftercare. The most common questions are collected here; for anything else, please contact me." — with "contact me" underlined and linking to Contact. An eyebrow label "Questions" sits opposite a hint "Tap to expand".

Five expandable rows follow, each separated by a dark grey hairline. Each row is a button containing the question in display-leaning type (around 40px on desktop, smaller on mobile) and a plus/minus or chevron indicator at the right edge. Only one answer needs to be open at a time; opening a second row may close the first. Answers are invented, practical, and two to four sentences each:

1. "What is your deposit policy?" — A non-refundable deposit of one fictional flat amount secures the date and comes off the final session price; rescheduling once with a week's notice moves the deposit.
2. "How do I book an appointment?" — Email with placement, approximate size, reference images, and availability; replies arrive within a few working days with proposed dates.
3. "How well does black-ink work age?" — Bold linework and clear negative space age gracefully; fine detail softens over years, sun protection keeps blacks deep, and a free touch-up window is offered.
4. "I booked an appointment. When will I see the design?" — Designs are shown on the day, with time set aside for adjustments; large custom work may get a rough sketch in advance.
5. "What should I do before my appointment?" — Sleep well, eat beforehand, moisturise the area in the preceding week, avoid alcohol the night before, and wear clothing that gives easy access to the placement.

Answers sit in the text voice at 16–20px in light grey, in a column no wider than about two-thirds of the page. The indicator rotates or swaps sign when open (see §8A).

## §6 Contact — section (04)

The Contact section opens with "(04)" and the oversized broken-stack title "Contact". A lead line reads: "Interested in getting tattooed? Let us make something lasting together." A supporting line follows: "To book an appointment, ask a question, or simply say hello, please email:"

The email address is the largest interactive element on the page: "hello@cinderline-ink.example" set in display type (wrapping across lines if needed), underlined or with an underline that draws in on hover, linking to a mailto for that same fictional address. Above it, a small label reads "Send me a message". Below, a social block: label "Follow along (no direct messages)" and the invented handle "@cinderline.ink" as an underlined link to a placeholder social route on an `.example` domain. No form fields, no map, no opening hours, no phone number, and no street address appear; email and the social handle are the only contact routes, and the copy explicitly steers booking away from direct messages.

## §7 Footer

The footer is a compact black block separated by a hairline. Left: "© 2026 Rowan Cinder" in small light grey type. Centre or right: a credit line "Site by Studio Northlight" (fictional) as a small underlined link to an `.example` route. A "Back to top" control with an upward arrow returns to the hero. A final row repeats the two contact shortcuts as small text links: "Email" and "Social". Nothing else: no newsletter field, no sitemap columns, no legal links beyond what is listed here, and no social icon row beyond the two text links.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Anything not observed by one of those routes is marked "not recorded" and must be implemented conservatively or left static. Durations are never guessed.

| Element / trigger | Effect | Duration | Easing / notes |
| --- | --- | --- | --- |
| Hero statements on load | Rise from below (large vertical offset, roughly 100–180px depending on line) into place, opacity held at full | about 1110ms rendered on mobile; desktop entrance not separately recorded | Spring settle: stiffness about 400, damping about 80, mass 1, rendered as a sampled linear easing curve; lines staggered by position |
| Hero portrait on load | Settles from about half scale and a small downward offset to natural size | about 1060ms rendered on mobile, after a 100ms delay | Same spring character (stiffness about 400, damping about 80) |
| Section titles and blocks on scroll into view | Rise from a vertical offset (commonly about 80–180px; some blocks about 48–128px) into place | not recorded as a fixed millisecond value; spring-driven | Spring settle as above; transform origin centred; perspective about 1200px on the rising elements |
| Gallery tiles on scroll into view | Rise and settle from a slight overscale (about 1.5× down to 1×) for feature tiles | not recorded | Spring character; do not add rotation |
| Gallery tile / link hover | Placeholder scales very slightly; caption brightens from light grey to white | 500ms rendered in both viewports | Sampled spring-like linear easing curve; no colour shift beyond the monochrome ramp |
| Category row hover | Underline or arrow shifts; row background may lift from black to near-black | not recorded | Text stays white; count stays mid grey |
| FAQ row expand / collapse | Answer region opens and closes smoothly; indicator rotates or swaps plus/minus | not recorded | Height animation must not jump the following rows abruptly |
| Menu overlay open / close | Panel fades or slides over the page; links rise in sequence | not recorded | Background stays pure black; focus moves into the panel |
| Scroll hint in hero | Static or gently pulsing arrow | not recorded | If animated, keep it subtle and disable under reduced motion |
| Back-to-top activation | Smooth scroll to hero | not recorded | Instant jump under reduced motion |
| Link underline hover (email, social, inline) | Underline draws in or thickens | not recorded | White on black only |
| Page-load loader or spinner | None observed as a designed element | not recorded | Do not add one |

Implementation guidance: because the observed entrances are spring-driven rather than fixed-duration tweens, implement them with a spring (stiffness roughly 400, damping roughly 80) or an equivalent ease-out curve whose settle feels the same; the only fixed durations to hard-code are the rendered ones above (500ms hover, roughly 1060–1110ms entrances). Elements start offset but fully opaque — the drama is travel, not fading — so content must never be invisible if scripts fail. Trigger scroll entrances once, when the element first enters the viewport, and do not replay them on scroll-up.

## Responsive

Three layout bands were observed in the stylesheet: wide desktop at 1200px and above, tablet between 800px and 1199px, and mobile below 800px. Desktop (1440×900) and mobile (390×844) are the reference viewports for this build.

- Wide desktop: full staggered hero with portrait overlap, two-column About, staggered two-column gallery, FAQ answers in a two-thirds column, email address on one or two display lines.
- Tablet (800–1199px): display sizes step down (hero and section titles nearer 104px), portrait overlap reduces, gallery columns stay two but with tighter gutters, margins narrow.
- Mobile (below 800px, reference 390×844): single column throughout. Hero statements stack at roughly 64–72px with the portrait full-width beneath them; section titles remain oversized but wrap within the viewport without horizontal scrolling; category rows keep name, count, and arrow on one line by shrinking the name; gallery tiles become one full-width column with captions beneath; FAQ questions drop to a readable display size and answers use the full width; the email address wraps mid-address if necessary rather than overflowing; header keeps wordmark left and Menu right. Tap targets for Menu, category rows, FAQ rows, and contact links must be at least 44px tall.
- At every width: no horizontal scrolling, hairlines span the content width, placeholder labels remain legible, and the monochrome palette is unchanged. Fluid type with clamp-style scaling between the bands is acceptable provided the hierarchy ratios in §1 hold.

## What does not exist

- No booking form, calendar, deposit payment, or checkout.
- No price list, hourly rate table, or gift-card shop.
- No testimonials, reviews, star ratings, or client logos.
- No blog, journal, news, or press section.
- No merchandise, prints, or flash-sheet store.
- No map, street address, opening hours, or phone number.
- No newsletter signup, pop-up, chat widget, age gate, or consent banner.
- No search, filters, sorting, or pagination in the gallery; only the two category links.
- No light mode or theme toggle; the page is always black.
- No video background, audio, or autoplaying media.
- No additional artists, guest spots, convention dates, or studio team grid.
- No social feed embed; the social presence is one text link and one handle.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small script for the menu overlay, FAQ accordion, smooth anchor scrolling, and scroll-triggered entrances) or the equivalent single-route component in a modern framework. Structure it as: header with menu overlay; main containing hero, About (01), Work (02), FAQs (03), and Contact (04) sections with matching anchor ids; footer. Use the six measured colours as the only colour tokens. Set type in a neutral grotesque sans with a heavier, tighter display voice; fluid sizes between the three bands. Every photograph is a labelled placeholder box with the aspect ratios described (portrait for hero and About, tall portrait for gallery tiles). Entrances use the spring character in §8A, triggered once on entering the viewport, with content visible by default if scripting is unavailable and travel removed under `prefers-reduced-motion`. FAQ rows are real buttons with expanded state; the menu overlay traps focus while open and returns focus to the Menu control on close. All copy, names, counts, and contact details come from this specification and are fictional; the only email domain used is `.example`.

## Verify

- Header shows wordmark and Menu only; the overlay lists About, Work, FAQs, Contact with numbers, and closes correctly by control, link choice, and Escape key.
- Hero shows exactly three stacked statements, one portrait placeholder, and a Scroll hint; no button or badge exists.
- Sections appear in order (01) About, (02) Work, (03) FAQs, (04) Contact, each with index, oversized broken-stack title, and hairline separation.
- About contains the name, lead paragraph with two underlined specialism links, two body paragraphs, and the contact prompt.
- Work contains the intro, gallery eyebrow with hint, two category rows with counts (18) and (12), and eight captioned placeholder tiles in a staggered arrangement.
- FAQs contain exactly five questions; each expands and collapses, exposes its state, and only the described answers appear.
- Contact shows the label, the fictional `.example` email in display type as a mailto, and the invented social handle; no form, map, hours, or phone number exists.
- Footer shows the fictional copyright line, fictional site credit, Back to top, and Email / Social text links only.
- Colour audit: only `#000`, `#1a1a1a`, `#fff`, `#ccc`, `#999`, and `#666` appear in the built styles; no other hex values, no gradients, no coloured shadows.
- Motion audit: entrances rise with a spring settle and full opacity, gallery hover is a slight scale plus caption brightening, accordion and menu animate smoothly, nothing loops decoratively, and reduced-motion removes travel while keeping all content visible.
- Responsive audit at 1440×900 and 390×844: no horizontal scrolling, hierarchy ratios hold, tap targets are at least 44px on mobile, and the email address wraps without overflow.
- Content audit: every name, place, count, and sentence is fictional; the only email and link domains are `.example`; no consent banner or pop-up appears at any width.
