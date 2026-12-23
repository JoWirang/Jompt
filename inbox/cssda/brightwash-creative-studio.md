---
title: Brightwash Creative Studio
sourceUrl: https://www.milkable.com.au
siteType: Agency & Studio
author: tole
tags: agency, branding, blue, motion, portfolio
---
# Brightwash Creative Studio

## Role
You are a senior front-end developer building a single-page marketing site for a fictional creative agency. Work only from this specification. Every brand, person, client, place, quote, and contact detail below is invented for the build; do not substitute real-world names, logos, photographs, or copy from anywhere else.

## Goal
Build a bright, playful, award-style agency homepage that sells strategy, identity, design, film, digital products, and 3D motion work. The page should feel fluid and buoyant: saturated blue fields, huge condensed display type, floating chunky 3D-style object placeholders, a services grid that reacts as a group on hover, a portfolio band of video-like tiles, a rotating review quote, and a friendly contact form in the footer area. Motion is a core part of the identity, not decoration added afterwards.

## Rules
- One self-contained page; no external images, fonts, videos, or libraries are required. Use labelled placeholder boxes wherever media is described.
- All copy is the fictional copy given here or close paraphrases of it. Never invent real client names, awards bodies, ratings from a named platform, street addresses, or phone numbers.
- Contact links use the `.example` suffix only, for example `hello@brightwash.example` and `https://brightwash.example/work`.
- Do not build any cookie banner, consent dialog, age gate, newsletter pop-up, chat widget, or tracking notice. None of those belong on this page.
- Respect `prefers-reduced-motion`: when it is set, disable smooth scrolling, floating loops, split-word reveals, and the circular menu reveal; show all content in its final state immediately.
- Keep every interactive element keyboard reachable with a visible focus ring. The menu button must expose expanded/collapsed state, and Escape must close the menu and return focus to the button.
- Placeholder media must carry a short visible label describing what would sit there, such as "3D object placeholder: glossy brain".

# Replica Specification

## §1 Palette and type
Use only these measured colours, plus transparency variations of them:

- Primary blue `#0097e1` — hero field, links, buttons, active states.
- Pale cyan `#71eaff` — accents on blue, hover text in navigation, small highlights.
- Deep ink navy `#0e1b3d` — body text on light sections and the darkest panels.
- White `#fff` — text on blue, card surfaces, button text.
- Warm yellow `#fed31b` — review stars and tiny celebratory accents only.
- Signal orange `#fe7e2d` — sparing secondary accent, for example one object placeholder tint or a small badge.
- Mist blue-grey `#e8eef7` — light section backgrounds, form field fills, hairline-adjacent panels.

The overall balance is roughly: blue hero and footer energy, white and mist for the middle reading sections, ink for text, cyan as the electric highlight, yellow and orange used in pinches so they stay surprising.

Typography is a two-voice system. Display headings use a very condensed, heavy, poster-like sans with tight line-height (around 0.95) and slight negative letter spacing; uppercase is used for the largest statements. Body and UI text use a clean humanist sans, regular to bold, with generous line-height around 1.5. Eyebrow labels are small (about 14px), extra-bold, uppercase, and letter-spaced. Lead paragraphs run 18–23px fluidly. The hero headline scales fluidly from about 64px on small screens to about 220px on wide screens. Section display headings scale from about 56px to about 139px; a secondary extra-large heading style scales from about 48px to about 122px. Body text sits near 16–18px, small UI text near 14–15px, and tag pills near 12–14px.

Layout tokens: page side padding clamps from 20px to 80px; the standard gap clamps from 10px to 20px; card corner radius clamps from 12px to 20px, with fully round pills and circular buttons at a 999px or 50% radius; section vertical padding clamps from 70px to 130px; a secondary rhythm spacing clamps from 52px to 120px. Hairlines are 1px. Shadows are soft and blue-tinted rather than grey-black, used mainly under raised tiles and the floating menu button.

## §2 Header and circular menu
There is no conventional top bar. Instead, a single circular menu button floats near the top-right of the viewport, roughly 64–80px across, filled with a labelled placeholder for a chunky animated character/object mark. It stays visible while scrolling and subtly leans against scroll velocity: as the visitor scrolls, it drifts up or down by up to about 26px on touch layouts (22px with a fine pointer) and rotates up to 5 degrees, then settles back. On hover with a fine pointer it scales to 1.08.

Activating the button opens a full-screen navigation overlay. The overlay background reveals as an expanding circle centred on the button, growing until it covers the viewport; a large wordmark in the overlay reveals with a matching circular clip from the same origin. Inside, the primary menu is a vertical stack of very large links — Home, About, Work, What we do, Contact — with a small sub-menu of service links (Creative, Branding, Design, Film and photo, Digital) presented as outlined pills. Menu links are white on blue; hovering or focusing one shifts its colour toward pale cyan over 400ms, and pill borders shift colour over the same duration.

Near the bottom of the overlay sits a playful "random fun fact" module: a short invented fact (for example, "Our studio plant has a name and a performance review."), a counter such as "3 of 12", and a small "Another one" button with a circular arrow icon. Pressing it swaps the fact: the old text fades and rises out, then the new text fades in from below (see §8A). The arrow icon rotates 180 degrees on hover. When the overlay is open, the page behind it is inert and does not scroll; closing reverses the circle and restores focus to the menu button.

A "Skip to content" link is the first focusable element, visually hidden until focused.

## §3 Hero
The hero fills the first viewport with the primary blue field. Behind the type, a fluid, liquid-like canvas layer slowly fades in (a labelled placeholder panel reading "Fluid simulation placeholder" is acceptable where a real simulation is not built); it should feel like slow ink moving in water, in deeper and paler blues. A static fallback layer shows until the fluid layer is ready, then cross-fades away.

Top-left, a small eyebrow reads "Creative studio in" followed by three fictional city names stacked or cycling: "Porthaven", "Kingsmere", "Westvale". The main headline, in the condensed display face, reads "Award-winning creative marketing and design studio" — set across several lines with the largest words dominating the width. Words reveal one by one from behind masks on load (see §8A). A short supporting line may sit beneath, but the headline is the hero; keep the first screen mostly type, fluid, and air.

At the bottom centre, a circular scroll-down button (60px, translucent blue with a white border and a down-arrow icon) gently bobs up and down in a loop. Hovering deepens its background. Activating it smooth-scrolls to the intro section over about 1600ms with a quartic ease-out. The button fades in late, after the headline reveal.

## §4 Intro and awards
Below the hero, on white, an intro section opens with an extra-bold eyebrow and a large lead paragraph: "Insight-led strategies designed to perform in the real world. We go beyond campaigns — we build brands people believe in, from strategy and identity to websites, content, and advertising, every project crafted to cut through." Key phrases inside the paragraph are inline links; hovering them shifts their colour to cyan and animates the underline over 300ms.

Beside or beneath the paragraph, a floating 3D-style object placeholder (labelled, for example, "3D object placeholder: smiling mascot") drifts up and down in a slow alternate loop. A row of award-badge placeholders follows — five labelled boxes such as "Award badge placeholder" — rendered at reduced opacity; hovering one brings it to full opacity while it lifts slightly. Do not name real award programmes.

## §5 Services grid
The services section is the visual centrepiece of the middle page. Six services are arranged in a two-column grid on desktop (one column on small screens), each cell generously padded, separated by hairlines, with a huge display title, a one-line description, and a row of tag pills:

1. Creative — "Big ideas grounded in what your customers care about." Tags: Strategy and planning, Campaigns, Copywriting.
2. Branding — "Names, identities, and guidelines built to last." Tags: Naming, Identity design, Style guides.
3. Design — "Packaging, print, and everything in between." Tags: Print design, Packaging design.
4. Film and photo — "Concept to final delivery, shot and edited in-house." Tags: Concept, Production, Post-production.
5. Digital — "Custom websites and online stores that sell." Tags: Web design and build, E-commerce, Apps and interfaces.
6. 3D and motion — "Renders and animation that make complex things look simple." Tags: Modelling, Rendering, Animation.

Each service carries a chunky 3D-style object placeholder positioned overlapping its title — a brain for Creative, a hand for Branding, oversized glasses for Design, a camera for Film and photo, a phone for Digital, and a small dinosaur for 3D and motion. Each object floats on its own loop with a different period and negative delay so they never move in sync (periods between 2400ms and 3600ms; see §8A), and casts a soft shadow that fades in as the service enters.

Group hover behaviour is essential: when the pointer is over one service on a fine-pointer device, that service's object scales up to about 1.22 and lifts by about 6%, while every other service's title, description, and tags fade to 50% opacity over 700ms. Tag pills have an underline bar that sweeps in from the left on hover over 500ms. On small screens the tag rows are hidden and the title column gains left padding so the object can overlap without colliding. Service titles reveal word-by-word from masks as they scroll into view; descriptions and tags follow with a short stagger.

## §6 Work band
A full-bleed band introduces recent work. Six project tiles are arranged in an offset, editorial rhythm — alternating widths and vertical offsets rather than a rigid uniform grid. Each tile is a rounded-corner media placeholder (labelled "Project film placeholder" or "Project image placeholder") with a soft blue tint overlay, a client name in small bold text, a project title in display type, and a row of discipline tags. All clients and projects are fictional, for example:

- Northwind Ferries — "Sail like a friend" — Film, Campaign, Photography.
- Terracore Machines — "The smart move" — 3D animation, Strategy, Digital.
- Bloombox Toys — "Petal party" — 3D animation, Campaign, Film.
- Veloce Air — "Say hello to clean air" — 3D rendering, 3D animation.
- Pocketpay — "Meet the mascot" — 3D animation, Design.
- Harborline Finance — "Free thinkers" — Strategy, Campaign, Identity, Web.

Tiles wipe in with a clip-path reveal as they enter (from the left, right, or bottom depending on the tile), while the media inside settles from a slight scale. Where a tile represents film, the placeholder cross-fades in over 800ms and its scale eases over 1600ms, suggesting a video starting to play. Tile text rises and fades in as the tile's bottom approaches the viewport. Below the tiles, a pill button reads "Explore all our work" and links to `https://brightwash.example/work`; buttons scale to 1.05 on hover with a soft shadow growing beneath.

A logo strip of fictional client wordmarks (labelled placeholder boxes) may sit under the tiles at reduced opacity, brightening on hover.

## §7 Reviews
A reviews section on a mist background centres one large quote at a time in display-adjacent type, with five yellow stars above it. Quotes are invented and attributed to invented first names with an initial, for example: "Simply the best at what they do, and also the nicest, most genuine people to work with." — "They brought our vision to life and life to our vision." — "Working with this team was one of the most exciting parts of growing my business." A small caption reads "A real review from a happy client", and an "Another one" button advances to the next quote. Quotes also auto-advance roughly every 9000ms, pausing on hover or focus. The quote text splits into lines; outgoing lines slide up behind masks while incoming lines rise in, and the stars pop in with a slight overshoot and stagger. A compact rating badge ("5.0" with five stars) may float at a corner; it is a button that opens a simple panel listing a few short invented reviews. Do not reproduce any real platform's branding, badge artwork, or review text.

## §8 Contact call to action and footer
The closing section returns to saturated blue. A small eyebrow reads "Alright, time for a call to action", followed by the huge display line "Let's make awesome together!" revealing word by word. Beside or below it, a contact form with fields for Name (required), Company, Email (required), Phone, and "How can we help?", plus a pill submit button labelled "Send it". Fields are translucent white or mist panels with ink text, rounded corners, and a clear focus state; the submit button follows the same hover scale as other buttons. The form is a front-end demonstration: submitting shows an inline thank-you message and sends nothing anywhere.

The footer lists "Say hello" with `hello@brightwash.example`, three fictional studio locations (Porthaven, Kingsmere, Westvale) with invented street lines clearly presented as placeholder text, social links labelled Instagram and LinkedIn pointing to `https://brightwash.example/social`, a short discipline link list, a Privacy link, and a copyright line for the fictional studio. A final playful line reads "Made in a facility that also processes good ideas." Footer text is white or pale cyan on blue, small and tidy.

## §8A Motion Table
Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. Anything not observed or measured is marked "not recorded" rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero fluid layer | Fades from transparent to opaque over the static fallback | 900ms | cubic-bezier(.16, 1, .3, 1) |
| Scroll into view (heading top at 75% of viewport) | Split display headings | Words rise from 150% below their masks to place, staggered 150ms per word | 1500ms | expo.out |
| After a split heading starts | Sibling block under heading | Children fade in and rise 12px, staggered | 1200ms | expo.out (default) |
| Page load, delayed | Scroll-down button | Fades in after the headline | 1600ms, delay 1600ms | expo.out (default) |
| Continuous loop | Scroll-down button | Bobs between -2px and 3px vertical offset | 2400ms, infinite | cubic-bezier(.65, 0, .35, 1) |
| Click scroll-down / anchor link | Page scroll | Smooth scroll to target section | 1600ms | Quartic ease-out, 1-(1-t)^4 |
| Scrolling | Floating menu button | Leans against scroll velocity, up to about 26px drift and 5deg rotation, then settles | 900ms drift, 1100ms rotation | power3.out |
| Hover (fine pointer) | Menu button | Scales to 1.08 | 500ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Click menu button | Navigation overlay and wordmark | Circular clip expands from the button to cover the viewport | 1000ms | power3.inOut |
| Menu opening, overlapping the reveal | Menu items and fact module | Fade in and rise 24px to place, staggered 60ms | 800ms | power3.out |
| Click menu button / Escape | Menu items, then overlay | Items fade and rise out (stagger 30ms), circle contracts to the button | 350ms items, 800ms circle | power2.in, then power3.inOut |
| Hover / focus | Menu links and sub-menu pills | Colour and border colour shift toward pale cyan | 400ms | ease (default) |
| Click "Another one" in menu | Fun-fact text | Fades and rises out, swaps text, fades in from 10px below | 300ms out, 600ms in | power2.in, then power3.out |
| Hover | Fact button arrow icon | Rotates 180deg | 800ms | cubic-bezier(.16, 1, .3, 1) |
| Continuous loop | Intro mascot placeholder | Floats between 0 and 20px vertical offset, alternate direction | 3600ms, infinite | ease-in-out |
| Hover | Award badge placeholders | Opacity to full and slight lift | 400ms opacity, 600ms transform | cubic-bezier(.16, 1, .3, 1) |
| Hover | Inline links in intro | Colour and underline colour shift | 300ms | ease (default) |
| Continuous loop | Service object placeholders | Float 10–20px vertical, alternate, each with its own period and negative delay: brain 2600ms/-400ms, hand 3200ms/-1200ms, glasses 2400ms/-800ms, camera 3000ms/-2000ms, phone 2800ms/-1600ms, dinosaur 3400ms/-200ms | 2400–3600ms, infinite | ease-in-out |
| Service enters view | Object shadow | Soft shadow fades in under the object | 1600ms | ease-out |
| Hover one service (fine pointer) | Hovered object; other services' text | Object scales to 1.22 and lifts 6%; siblings' title, description, and tags fade to 50% | 600ms object, 700ms sibling fade | cubic-bezier(0.68, -0.55, 0.265, 1.55) object; cubic-bezier(0.45, 0, 0.25, 1) fade |
| Hover | Tag pill underline | Bar sweeps in horizontally (scaleX 0 to 1) | 500ms | cubic-bezier(.16, 1, .3, 1) |
| Scroll into view (tile top at 85% of viewport) | Work tiles | Clip-path wipe opens from left, right, or bottom; inner media settles from slight scale | 1800ms wipe | expo.inOut |
| Tile media becomes active | Film placeholder inside tile | Fades in while scale settles | 800ms opacity, 1600ms scale | cubic-bezier(.16, 1, .3, 1) for scale |
| Scroll into view | Tile text | Rises and fades in | 900ms | cubic-bezier(.16, 1, .3, 1) |
| Hover | Pill buttons | Scale to 1.05 with shadow growing | 500ms | cubic-bezier(.16, 1, .3, 1) |
| Review change (auto about every 9000ms, or button) | Quote lines and stars | Lines slide through masks; stars pop with overshoot, staggered 80ms | 1600ms lines (stagger 160ms), 1000ms stars | expo.out lines; back.out(2.2) stars |
| General scroll reveals | Blocks (top at 82% of viewport) | Fade and rise into place | 1400ms default | expo.out |
| Smooth scrolling | Whole page | Inertial smooth wheel scrolling, lerp 0.085, wheel multiplier 0.9 | Continuous | not recorded |
| Menu button character mark | Sprite-style placeholder animation | Frame sequence plays on load and on open/close at 25 frames per second | not recorded | not recorded |
| Form field focus | Input borders | Border colour transitions | 300ms | ease (default) |

Reduced-motion behaviour: with `prefers-reduced-motion: reduce`, smooth scrolling, loops, split reveals, and the circular menu reveal are disabled and content appears in final state; the menu still opens and closes instantly.

## Responsive
Breakpoints measured in the stylesheet cluster at 767px, 1023px, 1100px, 1199px, and 1300px, with an additional short-viewport rule (max-height 700px with min-width 768px) and a portrait aspect rule (max-aspect-ratio 4/5). Below 768px: the services grid becomes one column, tag rows are hidden, service titles size at about 14vw, menu links size at about 12.5vw, and sub-menu pills shrink. Between 768px and 1300px, service titles use a reduced fluid size (about 6.3vw) so two columns still breathe. Display type, padding, gaps, radius, and section spacing are all fluid clamps, so the layout scales continuously rather than jumping. Hover-only effects (service group dimming, object pop, badge brightening) apply only where hover and a fine pointer exist; on touch devices every service stays at full opacity. The floating menu button, hero, reviews, and form remain fully usable at 390px wide; the form fields stack to one column. Exact tile offsets at intermediate widths were not separately verified beyond the fluid tokens above, so keep the editorial offset rhythm proportional rather than pixel-fixed.

## What does not exist
- No top navigation bar, logo lockup in a header, search field, or account/sign-in controls.
- No pricing table, product catalogue, cart, checkout, or booking flow.
- No blog index, article pages, team directory, or careers listing on this page.
- No cookie banner, consent dialog, chat widget, newsletter pop-up, or exit-intent overlay — do not add any.
- No real photography, real client logos, real award badges, or named review-platform branding; placeholders only.
- No dark-mode toggle, language switcher, or currency selector.
- No autoplaying audio, and no sound effects on hover or click.

## Build
Build one page with semantic landmarks: a skip link, a floating menu button with an overlay navigation region, a main element containing hero, intro, services, work, and reviews sections, and a footer containing the call to action, form, and footer links. Use CSS custom properties for the seven palette colours, the fluid padding/gap/radius/section tokens, and the two easing curves cubic-bezier(.16, 1, .3, 1) and cubic-bezier(.65, 0, .35, 1). Implement split-word heading reveals by wrapping words in masked spans and animating them when their heading crosses 75% of the viewport height; implement block reveals at 82% and tile wipes at 85%. Implement the circular menu with a clip-path circle animated from the button centre, inert background content while open, and focus management. Floating objects are labelled placeholder boxes with the float loops and delays from §8A. The reviews rotator cross-fades quotes on a roughly 9000ms timer that pauses on hover, focus, or when the tab is hidden. The form validates required fields inline and shows a thank-you message without network activity. Everything must work with JavaScript disabled as a readable static page: content visible, menu links reachable, form fields present.

## Verify
- At 1440x900 and 390x844, the hero headline, fluid placeholder, city eyebrow, and scroll-down button are visible without overlap, and the menu button floats clear of text.
- Opening the menu shows the circular reveal from the button, staggered links, and the fun-fact module; Escape closes it and returns focus; the background does not scroll while open.
- Scrolling triggers word-mask heading reveals, service object shadow fade-ins, tile clip wipes, and tile text rises exactly once each.
- Hovering one service pops its object and dims siblings to 50%; moving away restores everything; on touch widths nothing is dimmed.
- Reviews auto-advance about every 9000ms, pause on hover/focus, and the next button works by keyboard.
- The form rejects empty required fields with inline messages and shows a thank-you state on valid submit, sending nothing.
- With reduced motion enabled, there is no smooth scrolling, floating, or split animation, and all content is immediately visible.
- No cookie or consent UI appears at any point, no external assets are requested, and every link or email uses the `.example` suffix.
