---
title: Curio Ledger — One Operations Platform for Cultural Institutions
sourceUrl: https://www.musesoftware.ai/
siteType: Tech & SaaS
author: tole
tags: museum software, saas platform, ticketing, membership, dark tabs
---

# Curio Ledger — One Operations Platform for Cultural Institutions

## Role

You are a senior front-end engineer rebuilding the homepage and about-page content of a fictional software company, Curio Ledger, which sells one operations platform to museums and other cultural institutions. Invent every brand name, institution name, person, testimonial, partner and line of copy; do not reproduce any real company, product, logo, photograph or wording. Where this specification gives a measured value, use it exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured.

## Goal

Build one self-contained page that feels like a calm, modern B2B software site for the cultural sector: white and warm cream grounds, black text and black pill buttons, blue-grey secondary text, and soft pale-blue-to-sand gradient bands. A slim utility bar sits above a sticky navigation with four dropdown menus and a demo button. The hero pairs a large headline — with one institution type rotating through alternatives — beside layered product panels over a museum photograph placeholder. Below come a trusted-by logo row on a gradient band, a long dark platform section with nine selectable areas, a legacy-versus-platform comparison, four half-width feature sections, a dark testimonial, a final demo call to action, then the about content (story, partners, team, careers) after a divider, and a large footer.

## Rules

- Fictionalise everything: the company is Curio Ledger. Testimonial institutions, partner associations, founders, guide titles and logo-row names are all invented. Generic words such as ticketing, membership, fundraising and reporting are fine.
- One file only. All links are inert placeholders pointing at `https://curio-ledger.example/` paths or `#` anchors; the login link, demo buttons and footer links must not navigate anywhere real. Contact details use `.example` domains only, for example `hello@curio-ledger.example`.
- No cookie, consent or privacy banner or dialog of any kind, in any language, even though such banners commonly appear on sites like this. No chat widget, newsletter prompt or age gate.
- No real photography, logos or product screenshots. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: museum atrium photograph" or "Placeholder: admissions dashboard". Never hotlink media; no playing video or audio.
- Use only the measured hex values listed in §1, at most seven. Other tones are described in words or derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a clean modern grotesque sans for headlines and body, with an elegant serif italic reserved for accent words inside headlines, and small uppercase labels for navigation and buttons.
- Motion timings come only from the Motion Table in §8A, whose rendered rows come from completed rendered captures at desktop and mobile widths (213 animations and transitions started on desktop, 69 on mobile). Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- The header search box is a static, inert element; there is no working search and no submitting form.
- Respect `prefers-reduced-motion`: the rotating hero word rests on one institution type, the logo row stops drifting, and hover transitions become instant. No content may depend on an animation finishing to be readable.
- Keep it accessible: one `main` landmark, logical heading order, visible focus states, real buttons for menus and tabs, and captions or accessible names on placeholder boxes.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Black `#000000` — primary text, the dark platform and testimonial sections, and the filled pill buttons.
- White `#FFFFFF` — the main page ground and text on dark sections.
- Blue-grey `#496077` — secondary text, supporting paragraphs and quiet labels.
- Pale blue `#9FC0E0` — the soft accent in gradient bands and small highlights.
- Mist blue `#E7F0F8` — one end of the sunset-style gradient behind the logo row and comparison.
- Pale sage-grey `#E4E5DE` — the middle tone of that gradient.
- Warm cream `#EFEFEB` — warm section grounds and the far end of the gradient.

Described in words only, with no further hex claimed: colourful museum photography placeholders range across warm timber, stone, gallery white, deep green planting and bright exhibit colours; product panels are light interface cards with quiet grey rules. Render placeholders in flat tones from that family, derived by opacity where needed.

Typography by character: a modern grotesque sans at regular-to-medium weight for body text, larger and tighter for headlines, with single serif italic accent words woven into several headlines for contrast. Navigation and button labels are small, uppercase, around 1rem with roughly 0.8px letter-spacing on buttons. Corners are gently rounded on cards and panels (around 10px) and fully rounded pill ends on buttons (around 23px radius). Logo placeholders sit about 45px tall and at most about 175px wide, with roughly 10px horizontal padding.

## §2 Utility bar, header and hero

A slim utility bar carries a static search box, an accessibility menu button and a login link. Below it, a sticky main navigation holds the Curio Ledger wordmark linking inertly home, four dropdown menus in the spirit of "Solutions", "Who We Serve", "Why Curio Ledger" and "Resources", and a black pill demo button in the spirit of "Book a demo". Each dropdown panel holds a list of links with short invented descriptions plus its own demo call to action: solutions cover ticketing and admissions, constituent records, membership, fundraising, retail and café point of sale, programs, rentals and reporting; audiences cover art museums, zoos, aquariums, botanical gardens, science centres, children's museums, history museums, halls of fame and similar; company links cover success stories, about, contact, careers and implementation; resources cover a blog, press releases, webinars and guides. Panels start hidden and transparent and open on hover or click with the rendered 300ms linear timing in §8A; the build may render them as accessible disclosure panels, but must not invent an opening timing beyond the table.

The hero is two columns. On one side: a large headline in the spirit of "The current benchmark for software that runs a museum", a subhead naming the product as an operating system for a rotating institution type, supporting copy about one current, easy platform spanning admissions, constituent records, membership, giving, shop sales and programming, and two calls to action — the demo button and a secondary tour button. The rotating word cycles through ten invented-but-generic institution types: art museums, zoos, aquariums, botanical gardens, science centres, children's museums, history museums, halls of fame, heritage houses and transport museums, stepping upward through a clipped word stack (see §8A). On the other side, layered product placeholder panels overlap a museum photograph placeholder.

## §3 Trusted-by row and dark platform tabs

A gradient band in the mist-blue, sage-grey and cream tones carries a small heading in the spirit of "Trusted by" and a continuous row of five invented institution logo placeholders, repeated in sets so the row can drift sideways in a seamless loop (see §8A). Each logo is a labelled placeholder box, never a real mark.

Next, a long dark section on the black ground is headed by a three-part headline in the spirit of "A single operations platform for museums, covering each department and shaped around you". A tab list offers nine platform areas: Ticketing & Admissions; Constituent Records; Membership; Fundraising; Retail & Café Point of Sale; Programs; Rentals; Reporting & Analytics; Integrations. Each of the nine panes carries the area name, one invented descriptive paragraph, a learn-more link and product placeholder imagery. Write the paragraphs in this spirit: admissions sells entry online and at the door with flexible prices, timed slots and members recognised automatically; constituent records keep every buyer, member, donor, shop customer and participant in one record; membership automates renewals with a self-service portal and phone cards; fundraising turns each interaction into a chance to ask; retail keeps shop and café connected with members recognised at the till; programs manage camps, classes and lectures with each registration connected; rentals manage weddings and events with bookings, proposals and payments together; reporting surfaces attendance, membership, giving, retail and programme insight live; integrations keep existing tools working through ready-made connections. The first tab starts active. Tab and link colour, visibility, and panel-height changes run at the rendered 300ms linear timing in §8A. Any scroll-driven tab advancement timing was not recorded, so the build makes the tabs selectable by click and keyboard and claims no scroll-driven timing.

## §4 Comparison, features, testimonial and closing call

A gradient comparison section is headed in the spirit of "Your museum, finally operating as a single whole", with supporting copy about older software splitting data and departments apart. Two columns contrast legacy systems against this platform with six short invented points each: legacy points cover separate departmental databases, integrations layered on over time, hand-stitched reporting, limited sight of the whole operation, costly changes and implementation measured in months; platform points cover one constituent record institution-wide, a single shared database, live data across operations, full sight of each member relationship, room to adapt and a start measured in weeks.

Four half-content, half-image feature sections follow, each with a small eyebrow label, a headline with a serif italic accent word, one paragraph and a placeholder panel, alternating sides. Their spirits: purpose-built — most software is merely adapted for museums, this was built for them after time embedded with museum staff; unified — every department runs on the same platform with one constituent record as the single source of truth; intuitive — simple enough for the front desk, strong enough for leadership, running within weeks and learnable within hours; insights — data in one place flags members likely to lapse or guests yet to donate, so less time goes on reports and more on the mission.

A dark testimonial section is headed in the spirit of "Built for mission-driven teams" and holds one invented quoted endorsement about updating systems, simplifying operations and growing revenue through one joined-up system, attributed to an invented institution such as "Harbourlight Air and Space Museum". A closing band asks in the spirit of "Ready museum — ready software?" with a line inviting the visitor to see how joined-up operations software ought to feel, plus the demo button.

## §5 About content and footer

After a plain divider label (a build navigation aid, not company copy), the about content repeats the same header and footer treatment only once. It opens with an eyebrow in the spirit of "About Curio Ledger", a large headline in the spirit of "Museums merit better software, and this team builds it for them", and supporting copy about a joined-up platform uniting admissions, retail and constituent records. The same gradient trusted-by row appears again. A story section (eyebrow in the spirit of "Our story", headline in the spirit of "Created alongside museums, for museums") carries invented paragraphs about the patchwork of disconnected systems, the unified replacement, the market shift toward native all-in-one platforms, an invented founder, and a younger cohort of museums rethinking its stack. A partners section (eyebrow "Our partners", headline in the spirit of "Grounded in the museum world") names invented associations and shows partner logo placeholders. A team section (eyebrow "Our team", headline in the spirit of "Made by people who have stood where you stand") cites an invented combined-experience figure and a contact link. A dark careers section (eyebrow "Join us", headline in the spirit of "Careers here") invites people with curiosity and craft to build alongside, with an open-roles link. The closing call to action repeats with a slightly different supporting line.

The large footer carries a demo button, solution links, company links, resource and guide links with invented guide titles, social links as inert placeholders, legal links and a copyright line carrying the fictional company name and a year. Thin rules separate footer columns.

## §6 Small controls and states

Buttons and links change colour on hover; the filled pill button swaps its background, text and border colours (see §8A). Dropdown panels open on hover and click. Platform tabs are selectable; the active tab is marked by a small rounded indicator bar about 5px by 23px. The search box and accessibility button are present but inert in the build. There is no working form, checkout, cart or account area anywhere; the login link is a placeholder.

## §8A Motion Table

Evidence key: "Rendered" means the exact duration, delay, and easing were recorded as started in completed rendered captures at a desktop viewport of 1440 by 900 (213 animations and transitions started) and a mobile viewport of 390 by 844 (69 started). Anything else is not recorded and must stay static or instant. Interrupted transitions that started part-way through are not listed as separate nominal timings.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Hero institution type rotates | Page load, continuous loop | Rotating hero word stack, stepping up by 100% at each 10% mark to −1000% | 27000ms | 0ms | linear | Rendered — desktop and mobile, infinite |
| 2 | Buttons, links, and tabs change on hover or selection | Hover on a button, link, or tab; tab selected | Buttons, links, and platform tabs: colour, background colour, border colour, outline width, and indicator position (top and transform) | 300ms | 0ms | linear | Rendered — desktop and mobile |
| 3 | Navigation dropdown panel opens | Hover on, or click on, a main menu | Dropdown panels and their links: visibility, max-height, opacity, and colour, from hidden and transparent to visible | 300ms | 0ms | linear | Rendered — desktop |
| 4 | Header surface settles | Scroll or menu state change | Sticky header: background colour, shadow, and transform | 300ms | 0ms | linear | Rendered — desktop and mobile |
| 5 | Trusted-by logo row drifts sideways | Page load, continuous loop | Repeated logo sets translating horizontally in a loop | 25000ms | 0ms | linear | Rendered — desktop and mobile, infinite |
| 6 | Top banner strip animates in | Page load | Slim top banner strip above the utility bar | 500ms | 0ms | linear | Rendered — desktop and mobile; this is a plain content strip, never a consent or privacy banner |
| 7 | Sticky platform tabs advance on scroll | Scrolling through the dark platform section | Tab list, indicator bar and panes | not recorded | not recorded | not recorded | No scroll-advance timing isolated in the captures, so the build uses selectable tabs only |
| 8 | Logos and product panels reveal on scroll | Scrolling | Logo row and platform imagery | not recorded | not recorded | not recorded | No distinct rendered reveal timing isolated; render everything in its final state |

Motion rules: only the hero rotation and logo drift loop, both slowly and continuously. Hover, dropdown, tab, and header changes are short and linear; nothing bounces or overshoots. Under `prefers-reduced-motion`, loops stop on a resting state and transitions become instant.

## Responsive

Honest account: the reference stylesheet carries measured width breakpoints at 576px, 601px, 768px, 783px, 960px, 992px, 1200px and 1400px. The navigation collapses behind togglers with back controls on smaller screens, and the platform tab list gains a mobile toggler below the large breakpoint. The hero, comparison, feature and about layouts stack from two columns to one on smaller screens; the logo row and tab panes remain full width. Rendered captures were completed at 1440 by 900 and at 390 by 844, so desktop and phone widths are verified for motion, including the rotating hero word, the logo drift, and the 300ms linear colour transitions at mobile width; the build follows the measured breakpoint structure between those widths, and at 390px wide nothing may overlap and labels must stay legible.

## What does not exist

- No cookie, consent or privacy banner or dialog, in any language.
- No working search, submitting form, login, cart, checkout or account area.
- No playing video or audio, no music player and no sound toggle.
- No real institution logos, partner marks, photographs, screenshots or social profiles; every destination is an example placeholder.
- No pricing table, FAQ accordion, testimonial carousel or blog article pages in the build; those links are inert.
- No second file: homepage and about content live in one page with the header and footer rendered once.

## Build

Single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the dropdowns and selectable tabs. Structure: top banner strip, utility bar, sticky header with four dropdown menus and demo button, hero with rotating institution word and layered placeholder panels, gradient trusted-by row, dark nine-tab platform section, gradient comparison, four alternating feature sections, dark testimonial, closing call to action, divider, about hero, trusted-by row again, story, partners, team and dark careers sections, closing call again, and the large footer. Use exactly the §8A timings for the hero rotation, logo drift, hover, dropdown, tab, header, and top banner strip transitions; everything marked not recorded is static or instant. Colours come only from the seven measured hexes in §1, with placeholder tones described in words or derived by opacity. Type uses a generic sans-serif stack with a generic serif italic for accent words, described by character. All links point at `.example` destinations or `#` anchors and do nothing. The page must remain complete and readable with JavaScript disabled, with all nine tab panes reachable or stacked.

## Verify

- The utility bar, sticky navigation with four menus and demo button, and the two-column hero with rotating institution word appear first, with no consent or privacy banner of any kind.
- The hero word stack steps through ten institution types over a 27000ms linear infinite loop, and rests on one type under reduced motion.
- The gradient trusted-by row drifts sideways over a 25000ms linear loop using repeated sets of five invented logo placeholders.
- The dark platform section offers nine selectable tabs with the nine panes, paragraphs and learn-more links specified; no scroll-advance timing is claimed.
- The comparison shows two six-point columns; four feature sections alternate sides; the dark testimonial and closing call follow.
- Buttons, links, tabs, dropdown panels, and the sticky header transition over 300ms linear on hover, selection, or open, and the top banner strip animates in over 500ms linear; nothing else claims a timing.
- The about content follows the divider with story, partners, team and careers sections, and the footer closes the page with invented links and copyright.
- At small widths the navigation collapses behind a toggler, two-column sections stack, and at 390px wide nothing overlaps.
- No cookie or consent dialog appears, no media plays, no link leaves the page, and no real name, logo or photograph appears anywhere.
- Only the seven hexes from §1 appear in the CSS.
