---
title: Marigold Table Events
sourceUrl: https://www.joyeux-repas.fr/
siteType: Agency & Studio
author: tole
tags: food-events, catering, hero-reveal, project-grid, colour-switcher
---

# Marigold Table Events

## Role

You are a front-end developer building a one-page homepage for Marigold Table Events, a fictional food-event production agency that conceives, coordinates and produces memorable meals for brands, private hosts and chefs. Build a warm, playful, editorial page: a cream ground, one hot orange accent, very large condensed uppercase headlines, small monospace body copy, pill-shaped buttons and tags, full-bleed food photography placeholders, a long filterable grid of past events, and a closing invitation to sit down at the table. Everything here is fictional — the agency, clients, couples, chefs, venues, credits and contact details are invented placeholders and must be used exactly as written.

## Goal

Recreate the structure, rhythm and motion character of the reference homepage without copying its identity. A visitor lands on a staged hero reveal: cream panels slide away from a table photograph while a giant wordmark rises letter by letter, then a headline, a colour-theme switcher and a contact pill settle in. From there the page explains three services (for companies, for private hosts, for chefs), shows a filterable wall of past events in grid or list view with credits on each card, presents an about section with four values, and ends with a huge "shall we sit down?" invitation, a newsletter field and a compact footer. Motion is confident and theatrical at load, then quiet: short fades, pill hovers and scroll-triggered entrances. Nothing bounces or springs.

## Rules

- Use only the fictional names, copy and contact details given in this specification. Do not invent additional clients, awards, statistics or testimonials.
- Media are labelled placeholder boxes: a flat panel with a short centred label such as "Hero photograph — long table laden with dishes at dusk" and a subtle diagonal hatch or tonal gradient so layout proportions are visible without real imagery.
- Emails and links use the `.example` domain only, for example `hello@marigoldtable.example`. Never use a real-looking address.
- No cookie banner, consent bar, pop-up, chat widget, newsletter modal or loading spinner may be added. The newsletter is an inline footer field only.
- Buttons and tags are fully rounded pills. Square corners appear only on photographs and the large colour panels.
- Keep the palette to the measured colours in §1. The theme switcher recolours the accent surfaces only; the cream ground and near-black text never change.
- Respect `prefers-reduced-motion`: skip the hero panel reveal and letter rise, show all hero content immediately at full opacity, and disable the image-trail effect.
- All interactive controls (menu, filters, grid/list toggle, theme dots, contact pill) must be keyboard reachable with visible focus states and accessible labels.
- Copy is in English throughout, in the agency's cheerful first-person voice. Headlines are uppercase; body copy is sentence case.

## §1 Palette and type

Measured colours (use only these; at most these seven distinct values may appear):

- Cream ground: `#f1ede6` — the page background, panel colour and light text on accent.
- Hot orange accent: `#ff5224` — primary buttons, theme dot, highlights, hover states.
- White: `#fff` — card surfaces and text on photographs.
- Near-black: `#222` — headline and body text on cream.
- Leaf green: `#2b9720` — second theme-switcher option and its tinted surfaces.
- Cocoa brown: `#7d4600` — third theme-switcher option and its tinted surfaces.
- Iris purple: `#9076d6` — fourth theme-switcher option and its tinted surfaces.

Tints of the four accent colours at roughly 6%, 8% and 40% opacity over cream are used for tag backgrounds, card washes and borders; derive them from the values above rather than introducing new hues. Photographs supply all other colour.

Type character (do not use proprietary font names; match the character with any similar face):

- Display: a tall, condensed, grotesque sans with tight letter spacing, used uppercase at very large sizes for the wordmark, section titles and project names. Fluid sizing around 4.75em for the largest headings, stepping down through roughly 3.25em, 2.875em and 2.5em.
- Body and labels: a plain monospace at small sizes (about 14–18px, with 0.875em micro-labels), giving the page its typewritten, menu-card feel. Navigation, tags, credits and buttons all use this mono voice, mostly uppercase with modest letter spacing.
- Line height is tight on display type (about 0.95–1.05) and comfortable on body copy (about 1.5).

## §2 Fixed chrome: menu, contact pill, language switch

Three fixed elements frame the page. Top-left, a small wordmark link. Top-right (or a centred bar on wide screens), a pill navigation with four links — Home, Services, Work, About — each label duplicated in a stacked pair so the text can roll upward on hover. A fixed "Contact us" pill sits at a screen edge, and a small FR / EN language switch sits beside it; switching language is decorative in this build but the control must be present, focusable and clearly indicate the active language. On load these fixed elements start translated down out of view and slide in once the hero reveal is under way (see §8A). A full-screen menu overlay, opened from a "menu" pill on smaller screens, lists the same four destinations in huge display type with the contact block beneath. Opening the menu locks body scroll; closing restores the previous scroll position.

## §3 Hero: panel reveal and wordmark

The hero fills the viewport. Behind everything is a full-bleed placeholder photograph of a long table crowded with dishes, desserts and glasses. Four cream panels (top, bottom, left, right) initially cover it like a closed aperture. On load the top and bottom panels scale away vertically and the left and right panels scale away horizontally over 2000 ms with an exponential in-out ease, while the photograph itself scales up from 0.25 and its inner frame settles from 1.4, both over 1200 ms starting at 1600 ms with a smooth custom ease that is slow at both ends and fastest in the middle. A soft overlay fades in over 400 ms at 2100 ms so text stays legible.

Over the photograph, the agency wordmark "MARIGOLD TABLE" appears in enormous condensed uppercase letters, each letter rising from below a clipped mask over 1400 ms, staggered by 40 ms per letter, exponential in-out. Above it, a small mono eyebrow reads "FOOD EVENT PRODUCTION AGENCY". Below, a two-line headline in display type: "Here we organise your happiest moments, mostly around a table." Each headline line is masked and rises 100% with a fade over 1000 ms, staggered by 100 ms, power3-out, starting at 2400 ms. A "Contact us" pill rises and fades in over 1000 ms at 2500 ms.

In a corner of the hero sits the colour switcher: a pill-shaped track that scales open horizontally over 600 ms (power3-out, at 2200 ms), containing four circular dots — orange, green, brown, purple — that pop from scale 0 over 600 ms, staggered by 100 ms, starting at 2600 ms. Choosing a dot recolours the accent surfaces across the page (buttons, tags, section washes) to that theme colour; orange is the default. The whole hero section fades from transparent to opaque over the first 200 ms, linear, so there is never a flash of unstyled content.

## §4 Services: three audiences

A section titled "our services" in huge lowercase display type, followed by three stacked audience blocks, each with a display heading, a paragraph and a row of pill tags:

1. "for companies" — copy about being a creative partner who proposes the most relevant reception for the client's context, audience and goals, pairing the very beautiful with the very good so the event makes a splash and the brand stands out; "give us the substance, we shape the form together." Tags: Venue research, Chef and menu proposals, Scenography, Art direction, Table art, Branding, Turnkey offer.
2. "for private hosts" — copy about standing beside the host, shaping a unique, end-to-end experience from conception to delivery that tells their story, with an organised, attentive team guaranteeing a complete project in their image. Tags: Vendor selection, Needs identification, Quotes, Art direction, Budget tracking, Planning, Appointments.
3. "for chefs" — copy about helping chefs take their cooking beyond their own walls with logistical support: global organisation, grounded advice, a partner network and a rental catalogue, so they can concentrate on the menu while the team handles the rest. Tags: Costing help, Client relations, Scouting, Pop-up kitchen build, Equipment supply, Timeline, Staff booking.

Above the three blocks, three small mono words — "production", "conception", "coordination" — sit as a summary strip. Tags are cream pills with a thin accent border and mono uppercase micro-labels; on hover they fill with the accent tint.

## §5 Work: filterable event wall

A section titled "past events" with a filter bar: category pills (All, Conception, Coordination, Production) and a grid/list view toggle labelled "grid" and "list". Filtering animates cards in and out with a 300 ms ease-in and 100 ms ease-out tab-style transition. In grid view, cards sit in a multi-column masonry-like wall of photographs of varying heights; in list view, each event becomes a full-width row with a wide photograph and its title beside it. Moving the pointer across the section may spawn a short trail of small food photographs that scale in and fade out (see §8A); this is decorative and must not block clicks.

Each card shows: a photograph placeholder, a client or couple name in display uppercase, an event title, a mono meta line such as "Brand event — 45 guests" or "Wedding — 90 guests", and on hover or focus an overlay panel with "credits & references" listing roles (art direction and production, food, flowers, venue, photos) with fictional names, plus a "shall we sit down?" line and a "Contact us" pill. Use these twelve fictional events, in this order, repeating the set once if a longer wall is needed:

1. NORTHWIND RUNNING — "River Marathon Dinner", brand event, 45 guests. Food: Saffron & Sage. Flowers: Poppy Studio. Photos: A. Linden.
2. LUMEN SKINCARE — "Glow House Launch", brand event, 70 guests. Concept: Lumen. Food: F. Marceau. Photos: M. Noel.
3. VELA RUNNING — "Breaking Four Press Dinner", brand event, 30 guests. Food: K. Fern. Flowers: Poppy Studio. Venue: Paradise Gallery. Photos: M. Hart.
4. ATLAS x DISTANCE — "Marathon Pasta Party", brand event, 20 guests. Food: I. Garcia. Flowers: Maison Cinder. Photos: M. Hart.
5. MAISON LUMIÈRE — "Beauty Dinner", brand event, 80 guests. Food: E. Aflalo. Flowers: Maison Cinder. Photos: A. Cheran.
6. LONGFIELD — "Energy Lunch", brand event, 20 guests. Food: Night Lunch. Flowers: Wild Tipi. Photos: J. Binet.
7. FREE MEADOW — "Beach Lunch", brand event, 15 guests. Food: Green Pantry. Flowers: Wild Tipi. Photos: The India Edit.
8. CLARA & THEO — "Welcome Dinner", wedding, 40 guests. Food: Nelly's Table. Flowers: Wild Tipi. Photos: C. Lecrenay.
9. CLARA & THEO — "Wedding Day & Night", wedding, 90 guests. Food: Cantina Ember. Flowers: Wild Tipi. Photos: M. Hemon.
10. CLARA & THEO — "Sunday Brunch", wedding, 90 guests. Food: Cantina Ember. Flowers: Wild Tipi. Photos: M. Hemon.
11. THERESE & PAUL — "Wedding Day & Night", wedding, 90 guests. Food: Cantina Ember. Flowers: Simple House. Photos: W. Lecart.
12. HUGO & ISAURE — "Wedding Night", wedding, 150 guests. Food: The Biting Kitchen. Flowers: Nose in the Grass. Photos: E. Eychenne.

A "See more" pill below the wall reveals further cards. Card photographs scale very slightly on hover; the credit overlay fades in. Exact hover timing for the overlay is not recorded — use the measured 200 ms opacity transition from §8A.

## §6 About: vision and values

A section headed "About" with a sub-heading "OUR VISION" and a paragraph: the agency gathers talent to design memorable tables, crossing gastronomy, scenography and storytelling so each meal becomes a statement in its own right, showcasing the brand while respecting places, seasons and craft. Four values follow, each a display word with a short definition:

- "Bespoke": cultivating each client's singularity, adapting proposals to their stakes for fair, striking activations.
- "Collective": bringing together complementary experts with a shared vision to create coherent, inspired experiences.
- "Essential": doing well rather than doing too much; designing with measure and limiting impact.
- "Playful": hunting for the wink, the detail that makes people smile, the lightness proper to this world.

A portrait placeholder of the founder sits beside the text, captioned "Maren, founder of Marigold Table Events". The three service words — Conception, Coordination, Production — reappear as a small strip above this section.

## §7 Closing invitation, contact and footer

A full-width closing block with the giant display question "shall we sit down?" and a large "Contact us" pill. The contact overlay (opened from any contact pill) shows "say hi!", a fictional address "12 Lantern Lane, Port Marigold", the email `hello@marigoldtable.example`, a fictional phone number, and a short form: name, email, "How did you hear about us?" with options Word of mouth, Search engine, Social media, Sales contact, Other, and a message field, ending with a send pill. Success and error messages are provided inline ("Your message has been sent, thank you!" / "Oops! Something went wrong, please try again later.").

The footer repeats the four navigation links in display type with the rolling-label hover, a newsletter line "sign up to our newsletter" with an email field and submit pill (success: "Thank you! Your subscription is confirmed."; error: "An error occurred, please try again later."), a copyright line "Copyright — Marigold Table Events © 2024", a "Back to top" link, and Privacy policy / Legal notice links pointing to `.example` destinations.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded"; no duration below is invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero section, page load | Fade to full opacity | 200 ms | linear | Script literal |
| Hero cream panels (top/bottom), load | Scale Y to 0, aperture opens | 2000 ms | expo.inOut | Script literal |
| Hero cream panels (left/right), load | Scale X to 0 | 2000 ms | expo.inOut | Script literal |
| Hero photograph frame, load (from 1600 ms) | Scale from 0.25 to 1 | 1200 ms | custom ease, slow–fast–slow | Script literal |
| Hero inner image, load (from 1600 ms) | Scale from 1.4 to 1 | 1200 ms | custom ease, slow–fast–slow | Script literal |
| Hero overlay, load (from 2100 ms) | Fade in | 400 ms | ease | Script literal |
| Wordmark letters, load | Rise from masked 100% offset, 40 ms stagger | 1400 ms | expo.inOut | Script literal |
| Colour-switcher track, load (from 2200 ms) | Scale X from 0 | 600 ms | power3.out | Script literal |
| Colour-switcher dots, load (from 2600 ms) | Scale from 0, 100 ms stagger | 600 ms | power3.out | Script literal |
| Headline lines, load (from 2400 ms) | Rise 100% + fade, 100 ms stagger | 1000 ms | power3.out | Script literal |
| Hero contact pill, load (from 2500 ms) | Rise 100% + fade | 1000 ms | power3.out | Script literal |
| Fixed menu / contact / language switch, scroll | Slide from 150% offset to 0, reverses on scroll back | 300 ms | power2.inOut | Script literal |
| Work filter tabs, click | Panel in / out | 300 ms in, 100 ms out | ease | Markup data attributes |
| Image trail over work section, pointer move | Photographs scale in, then fade out after 50 ms delay; main life 800 ms, fade 600 ms | 800 ms / 600 ms | power4 | Markup data attributes |
| Generic opacity transitions (overlays, hovers) | Fade | 200 ms | ease | Rendered capture (mobile) + measured stylesheet |
| Service cards, scroll/hover | Transform settle | 800 ms | cubic-bezier(.19, 1, .22, 1) | Rendered capture (desktop and mobile) |
| Language switch link, hover/state | Background-colour and colour change | 200 ms | ease | Rendered capture (desktop and mobile) |
| Work filter controls, hover/state | Border-colour change | 200 ms | ease | Rendered capture (mobile) |
| Border-colour transitions | Colour change | 200 ms and 300 ms variants | default | Measured stylesheet |
| Button background/colour hover | Colour swap | 100 ms | default | Measured stylesheet |
| Card / panel transform transition | Transform settle | 800 ms | cubic-bezier(.19, 1, .22, 1) | Measured stylesheet |
| General "all" transition | Property settle | 600 ms | cubic-bezier(.23, 1, .32, 1) | Measured stylesheet |
| Loading spinner (form states only) | Rotation loop | 800 ms, infinite | linear | Measured stylesheet |
| Smooth scrolling | Exponential smoothing, factor from 1 − 2^(−10t) | not recorded | exponential | Markup data attribute |
| Menu overlay open/close | Full-screen panel | not recorded | not recorded | Not observed |
| Card credit overlay reveal | Fade/slide on hover | not recorded | not recorded | Not observed |
| Section entrance animations below hero | Scroll-triggered reveals | not recorded | not recorded | Not observed |

## Responsive

Measured breakpoints in the stylesheet are 991px, 767px and 479px (max-width), with a min-width 768px rule and a min-width 1920px rule for very large screens. Below 991px the work wall drops to fewer columns and the service blocks stack; below 767px navigation collapses to the menu pill, display headings step down, and the fixed contact pill moves to the bottom edge; below 479px tags wrap tightly, the colour switcher shrinks, and card meta lines stack under titles. The hero wordmark and headline scale fluidly with viewport width at all sizes so they never overflow. Touch targets for pills and theme dots stay at least 44px. Rendered capture was verified at both a 1440×900 desktop viewport and a 390×844 mobile viewport; intermediate widths between the measured breakpoints were not separately rendered, so behaviour there follows the stylesheet rules above rather than direct observation.

## What does not exist

- No pricing table, rates or package prices anywhere.
- No blog, journal or news section.
- No testimonial carousel or client-quote block.
- No map embed; the address is text only.
- No booking calendar or availability checker; contact is form and email only.
- No dark mode; the colour switcher changes accent hue only, never the cream ground.
- No cookie banner, consent bar, chat widget or pop-up of any kind.
- No real photography, logos or brand marks; every image is a labelled placeholder.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) with sections in order: fixed chrome, hero, services, work wall, about, closing invitation, footer, plus menu and contact overlays. Implement the hero load timeline exactly with the durations, staggers, start offsets and easings in §8A; use CSS custom properties for the seven palette colours and swap the accent variable when a theme dot is chosen. Split the headline into masked lines and the wordmark into masked letters for the rise animations. The work wall filters by category with the 300 ms / 100 ms tab transition and toggles between grid and list layouts without reloading. The image trail is pointer-only, throttled, and disabled for touch and reduced-motion. Forms validate inline and show the provided success/error messages without navigating away. All links point to `.example` destinations or in-page anchors.

## Verify

- Load the page: cream panels open over 2000 ms, photograph settles by about 2800 ms, headline lines and contact pill are fully visible by about 3500 ms, and nothing flashes unstyled.
- Switch each theme dot: buttons, tags and washes recolour to green, brown and purple respectively, and back to orange; ground and text never change.
- Filter the work wall by each category and toggle grid/list: cards animate with the tab timing and no card is lost or duplicated.
- Hover and keyboard-focus a card: the credits overlay appears with roles, fictional names and the contact pill.
- Open and close the menu and contact overlays: body scroll locks and restores to the same position; Escape closes both.
- Resize through 991px, 767px and 479px: no horizontal scroll, wordmark never overflows, pills remain tappable.
- Enable reduced motion: hero content appears immediately, no panel reveal, no image trail.
- Search the built page for any real brand name, real email domain or consent banner: there must be none; every address ends in `.example`.
