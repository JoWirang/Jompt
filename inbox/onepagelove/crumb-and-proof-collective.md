---
title: Crumb & Proof Collective
sourceUrl: https://www.tempergroup.com.au
siteType: Business & Services
author: tole
tags: baking-group, brand-portfolio, vertical-navigation, editorial, corporate
---

# Crumb & Proof Collective

## Role

You are a front-end developer building Crumb & Proof Collective, a fictional baking-industry group homepage on a warm cream ground. The page presents one parent group that makes, sells, supplies, and teaches around home and professional baking: a fixed vertical navigation rail at the left edge, a large editorial hero statement with a gradient image panel, four ruled capability rows, a statistics band, an about passage, a six-person team grid, a latest-news list, and a footer. After the home content, two full-height panels follow as stacked sections of the same document: a brands panel listing three fictional product brands with static product carousels plus a fourth education brand, and a contact panel with enquiry details, a static inert enquiry area, and a recruitment note. Add nothing beyond this specification: no shop checkout, no cart, no pricing tables, no testimonials, no frequently-asked-questions block, no search, and no second page.

## Goal

One self-contained page that feels like a long-established family baking business presenting its brands with editorial calm: warm cream ground, deep brown ink, elegant serif headlines against clean sans-serif body text, small uppercase labels, ruled bands instead of cards and shadows, and orange-to-purple gradient imagery with one muted blue accent. Motion is restrained and exact where measured: navigation items change colour and background over 400 ms ease-in-out, a small custom cursor ring resizes over 400 ms, text-link underlines grow over 600 ms, and everything else rests settled in its final readable state. Load nothing external, play no audio, and use labelled placeholder panels for every image.

## Rules

- Use only the fictional group name, brand names, people, statistics, and copy written in this prompt. No real company, brand, person, product, or place of business is named anywhere.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@crumbandproof.example.
- Every image is a labelled placeholder panel, for example "Placeholder: gradient hero image", "Placeholder: product packshot", or "Placeholder: team portrait". Draw no real logo, packaging, or portrait, and embed no external media.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: hover changes apply instantly, the custom cursor ring is removed, and no element moves on scroll.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Nothing is submittable: the contact enquiry area is static and inert, with no form element, no working inputs, and no send button that transmits anything. Carousel controls are inert decoration.
- There is no loading screen or preloader in the build; the page opens settled on the hero.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used for the interface only:

- `#e3e1d3` — the warm cream page ground and the panel grounds.
- `#2b0608` — deep brown primary ink for headlines, body text, rules, and the navigation rail text.
- `#ddd2c2` — a paler warm tan for band grounds, hairline rules, and placeholder fills.
- `#ff7f2b` — the orange end of the hero and brand gradient imagery.
- `#7e35bd` — the purple end of that gradient, used only inside gradient panels and gradient headline words.
- `#0f7cad` — the muted blue accent for small labels, links, and the active navigation state.
- `#fff` — white text on gradient panels and the lightest placeholder surfaces.

The signature imagery is a smooth diagonal gradient running from the orange to the purple; use it for the hero panel, brand panel headers, and one gradient word or line inside major serif headings, where the gradient is clipped to the text. Everything else stays cream, tan, brown, and the single muted blue. Introduce no further hex values; tints and shades come from opacity on the brown ink.

Typography by character only, never by name. Headlines are a large, elegant, high-contrast serif with tight leading and generous size — the hero statement is the biggest text on the page, section headings step down from it, and brand names in the brands panel are set in the same serif. Body copy, navigation, buttons, and footer text are a clean, neutral sans-serif at a comfortable reading size with relaxed leading. Small labels above sections and above the statistics are sans-serif, uppercase, letter-spaced, and small. Statistics figures are large serif numerals. Corners are mostly square or barely softened; the page reads as ruled editorial bands, not rounded cards, and shadows are absent or negligible.

## Vertical navigation rail

A narrow fixed rail runs down the left edge of the viewport for the full height, its links stacked vertically and centred within the rail, each link a tall, narrow target roughly four em wide. From top to bottom it holds a small square placeholder labelled "Placeholder: group mark", then three panel links reading "Home", "Brands", and "Contact", pointing at the home, brands, and contact sections of this same document. The active link carries the muted blue accent or a filled tan ground so the current panel is legible at a glance. On hover or keyboard focus a link changes its text colour and background colour over 400 ms with an ease-in-out curve; the same 400 ms ease-in-out timing also governs the outline width, so focus rings grow smoothly rather than snapping. The content column scrolls beside the rail and never underneath it. The rail carries no search, no sign-in, and no menu button on desktop widths.

A small custom cursor ring, about 20 px square at rest, may follow the pointer as a purely decorative outline in brown ink; when the pointer passes over a link or button the ring resizes, its width and height transitioning over 400 ms with the default ease curve. The native cursor stays visible, the ring never intercepts clicks, it is hidden from assistive technology, and it disappears entirely on touch devices and under reduced-motion preferences. If the ring is omitted, nothing else on the page changes.

## Hero

The hero opens the content column with a small uppercase label in the muted blue, in the spirit of "A baking group, est. three decades ago", followed by one very large serif statement across several lines, in the spirit of "We are Crumb & Proof. Building baking brands people reach for." One word or short phrase inside the statement carries the orange-to-purple gradient clipped to the text. Beneath the statement, a paragraph of fictional copy explains that the group brings together makers, retailers, distributors, and teachers so that good ingredients, tools, and know-how reach home bakers and professionals alike. A single quiet text link reading "Explore our brands" points down to the brands section; its underline grows from nothing to full width over 600 ms with a cubic-bezier(.25, .8, .25, 1) curve on hover and focus. Beside or below the text sits a large gradient image panel labelled "Placeholder: gradient hero image", running orange to purple diagonally, with no photograph, logo, or product drawn inside it. The hero is present in its final state on load: no preloader covers it, no headline slides or fades in, and no timed reveal runs.

## Capability rows

Below the hero, four full-width ruled rows present what the group does, each row separated by a hairline rule in tan or low-opacity brown. Every row pairs a short serif heading with one or two sentences of fictional copy and a small uppercase index label:

1. "Make" — the group develops and manufactures baking mixes, decorations, and tools under its own brands, tested in its own kitchens before they reach a shelf.
2. "Sell" — its retail stores and online shelves put those products in front of home bakers, with staff who bake with what they sell.
3. "Supply" — a distribution arm ships ingredients and equipment to bakeries, cafés, and retailers across many countries.
4. "Teach" — classes, demonstrations, and an education brand pass on decorating and baking skills to beginners and professionals.

Rows do not lift, expand, or reveal on hover or scroll; they are plain ruled bands. Any small arrow or index mark is decorative text, not a control.

## Statistics band

A tan-ground band holds four statistics in a row, each a large serif figure above a small uppercase label, using fictional stand-in data:

- "28" — retail stores
- "140+" — product lines
- "1.2M" — social followers
- "35" — distribution countries

The figures are static text. They do not count up, tick, or animate when scrolled into view; no such timing was recorded, so the band rests in its final state. On narrow screens the four figures wrap into two rows of two, keeping figure above label.

## About passage

A two-part editorial passage follows: a serif heading in the spirit of "Three decades around the mixing bowl", with one gradient word, and two short paragraphs of fictional copy describing how the group grew from a single decorating-supply shop into a family of brands, and how it still judges every product by whether its own bakers would use it at home. A small gradient placeholder panel labelled "Placeholder: bakery interior" may sit beside the text. Nothing in this section moves, expands, or links anywhere real; an optional text link points to the contact section with the same 600 ms underline growth as the hero link.

## Team grid

A section headed "Our team" in the serif presents six fictional people in a grid of portrait discs. Each entry is a circular placeholder labelled "Placeholder: team portrait" showing the person's initials in serif type on tan, the fictional name in sans-serif, and the role in small uppercase muted blue beneath:

- "Mara Ellison" — Group Director
- "Tomás Rivera" — Head of Brands
- "Priya Nair" — Supply Chain Lead
- "Jonah Feld" — Retail Operations
- "Sofia Marchetti" — Education Principal
- "Ben Okafor" — Digital and Community

The discs do not flip, zoom, or reveal biographies on hover, and the entries are not links. The grid is three columns on wide screens and collapses gracefully as width narrows.

## Latest news

A section headed "Latest news" lists three or four fictional news items as ruled rows. Each row carries a small uppercase date label, a serif headline in the spirit of "A new decorating studio opens its doors", one sentence of fictional summary, and a small arrow mark at the right edge. A quiet "All news" text link sits at the section head or foot. Rows are plain anchors to .example addresses or in-page anchors; hovering a row changes nothing except, at most, the headline colour applying instantly or through the standard 400 ms ease-in-out colour transition used by navigation — do not invent a slide, lift, or image reveal for the rows, as none was recorded. No dates, headlines, or summaries refer to real events.

## Footer

The home content ends with a footer on the cream or tan ground, divided by a hairline rule. It holds the group placeholder mark, a short fictional address block such as "14 Mixing Bowl Lane, Exampleton", the contact address hello@crumbandproof.example, and a fictional phone number clearly in stand-in form such as "+00 0000 0000". A "Navigation" column repeats the Home, Brands, and Contact anchors, and a "Social" column holds one text link reading "Instagram" pointing at an .example address. A final small-print line carries a fictional copyright line and a stand-in company registration note such as "Registered example company no. 000000". Footer links use the same growing underline over 600 ms with cubic-bezier(.25, .8, .25, 1) on hover and focus. The footer contains no newsletter field, no payment marks, and no award badges.

## Brands panel

Following the home content as a full-height stacked section, the brands panel opens with a large serif heading in the spirit of "Our brands.", one word carrying the gradient, and an introductory paragraph naming the three product brands and the education brand. Three brand blocks follow, each with the fictional brand name in large serif, two or three sentences of fictional copy, a static product carousel strip, and small contact details ending in an .example address:

1. "Golden Crust Co." — everyday baking mixes and pantry staples for home bakers.
2. "Petal & Piping" — cake-decorating tools, colours, and finishes for celebration cakes.
3. "Hearthstone Bakeware" — tins, trays, and ovenware built for daily use.

Each carousel strip shows three placeholder panels labelled "Placeholder: product packshot" side by side in a row, with inert previous and next arrow marks at the edges. The strips do not auto-advance, loop, or respond to clicks or swipes in this build; they render settled, showing their slides as a static row, because the panel is presented as a following section rather than an interactive overlay. A fourth, smaller block names the education brand "The Proofing Room" with one sentence about classes and a link to the contact section. A "Visit website" text link under each brand points at an .example address and uses the 600 ms growing underline. No real packaging, logo, or product photography appears anywhere in the panel.

## Contact panel

The final full-height stacked section is the contact panel, headed "Contact us." in the serif with a gradient word. It presents fictional enquiry details — the hello@crumbandproof.example address, the stand-in phone number, and the fictional street address — beside a static enquiry area that sketches the shape of a form without being one: labelled empty fields for name, email, and message drawn as inert boxes, and a button-shaped label reading "Send enquiry" that does nothing. There is no form element, nothing can be typed into a working field, and nothing is transmitted. Below, a short recruitment note in the spirit of "Bake with us" invites fictional applicants to write to careers@crumbandproof.example. The panel closes with the same small-print line as the footer. No map, embed, or external widget appears.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 8 animation events and the mobile capture at 390 by 844 recorded 11 events, with no errors in either capture and no consent control clicked. The headline findings: the only motion that genuinely fired in rendered capture is the 400 ms ease-in-out colour, background-colour, and outline-width transition on navigation links, plus the custom cursor ring resizing its width and height over 400 ms with the default ease on desktop. No scroll-triggered entrance, keyframed reveal, preloader fade timing, panel expansion, or carousel slide fired in either capture; the panel and carousel values below are measured stylesheet and script values disclosed for fidelity but rendered settled in this build. Anything marked not recorded must stay in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Vertical rail links and mobile navigation buttons | Text colour and background colour change; outline width grows on focus | 400 ms | ease-in-out |
| Pointer over link or button | Custom cursor ring (desktop only, decorative) | Width and height resize around the pointer target | 400 ms | ease |
| Hover / focus | Text links (hero, brands, footer) | Underline grows from nothing to full width; measured stylesheet value | 600 ms | cubic-bezier(.25, .8, .25, 1) |
| Hover / focus | Button-shaped labels | Colour and background change; measured stylesheet value | 400 ms | ease-in-out |
| Click | Brands and contact panels | Panel width expansion on the reference page; measured stylesheet value, rendered here as settled stacked sections, so the width motion is not built | 900 ms | cubic-bezier(.165, .84, .44, 1) |
| Click or swipe | Product carousel strips | Slide advance on the reference page; measured script speed, rendered here as static rows with inert controls, so the slide motion is not built | 900 ms | not recorded |
| Load | Logo preloader | Observed fading on the reference page, but no timing maps to it; no preloader is built and the hero opens settled | not recorded | not recorded |
| Scroll | Headings and sections | Gradient background positions scrub with scroll on the reference page and reveals were observed, but no elapsed reveal duration is recorded; sections rest in their final state | not recorded | not recorded |
| Scroll | Statistics figures | No count-up timing recorded; figures are static text | not recorded | not recorded |
| Continuous | Whole page | No looping, ambient, or keyframed animation runs anywhere | not recorded | not recorded |

## Responsive

A desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the 400 ms navigation transition behaves identically in both. Measured stylesheet breakpoints step at about 991 px, 768 px, 767 px, and 479 px; beyond the two rendered viewports, narrow behaviour is described from those steps and is otherwise not verified. At mobile widths the vertical rail gives way to a compact bottom navigation bar holding the same three Home, Brands, and Contact buttons, as seen in the mobile capture, and the custom cursor ring is absent. The hero statement steps down in size and wraps into more lines, the gradient panel stacks below the text, capability rows become single-column ruled bands, the statistics wrap two by two, the team grid drops from three columns toward two and then one, news rows keep date above headline, carousel strips show their placeholder panels in a narrower row or a short stack, and the footer columns stack vertically. Nothing may scroll horizontally at 390 px wide, tap targets in the bottom bar stay comfortably large, and every link remains keyboard reachable with the 400 ms ease-in-out outline growth visible on focus.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No loading screen or preloader; the page opens settled on the hero.
- No shop, cart, checkout, pricing, testimonials, frequently-asked-questions block, search, or second page of any kind.
- No real company, brand, product, person, address, or registration number; fictional names, stand-in data, and labelled placeholders only.
- No working form, inputs, or send action; the enquiry area and carousel controls are inert.
- No auto-advancing or swipeable carousel, no expanding overlay panel, and no scroll-triggered reveal, parallax, or count-up.
- No audio, video, canvas artwork, map, embed, or external media of any kind.

## Build

One self-contained page with semantic landmarks: a navigation landmark for the fixed rail (and its mobile bottom-bar form), a main region holding the hero, capability rows, statistics band, about passage, team grid, and news list, then the brands and contact sections, and a footer. Custom properties hold the seven measured palette values; the orange-to-purple gradient is built from the two measured gradient stops and clipped to heading words where specified. Apply the measured durations exactly: navigation colour, background, and outline transitions at 400 ms ease-in-out, the decorative cursor ring resizing at 400 ms ease on desktop only, and text-link underlines growing at 600 ms cubic-bezier(.25, .8, .25, 1). The 900 ms panel and carousel values are disclosed in the motion table but not built, because the panels render as settled stacked sections and the carousels as static rows. Every placeholder carries a text alternative naming what belongs there, the cursor ring is hidden from assistive technology, and the page remains fully readable with scripting disabled because every section is present in its final state and the only motion is hover- and focus-driven.

## Verify

Check the finished page against this prompt: a fixed vertical rail with a group-mark placeholder and Home, Brands, and Contact links changing colour and background over 400 ms ease-in-out, becoming a bottom bar at mobile widths; a hero with an uppercase label, a large serif statement with one gradient word, fictional group copy, an "Explore our brands" link whose underline grows over 600 ms, and a labelled orange-to-purple gradient panel, opening settled with no preloader; four ruled capability rows for making, selling, supplying, and teaching; a tan statistics band with four static fictional figures; an about passage with a gradient heading word; a six-person team grid of initial discs with fictional names and roles; a latest-news list of ruled rows with an "All news" link; a footer with fictional address, .example contact and social links, and stand-in registration small print; a brands section with three fictional brands, static three-panel carousel strips with inert controls, an education brand, and .example "Visit website" links; a contact section with fictional details, an inert enquiry sketch with no form element, and a recruitment note; the decorative cursor ring resizing at 400 ms on desktop only and vanishing on touch and reduced motion; nothing scrolling horizontally at 390 px; no real brand or person named anywhere, no addresses other than .example, no consent banner, and reduced-motion mode applying every hover change instantly.
