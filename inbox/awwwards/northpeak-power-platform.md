---
title: NorthPeak Power Platform
sourceUrl: https://www.hut8.com/
siteType: Tech & SaaS
author: tole
tags: energy, infrastructure, dark, corporate, video-hero
---

# NorthPeak Power Platform

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page corporate website for a fictional energy-infrastructure company. You care about oversized typography, strict grids, restrained colour, and slow, confident, mechanical-feeling motion. You build exactly what this specification describes and nothing extra: no invented sections, no stock-photo clichés, no decorative gradients, no chat widgets, no popups of any kind.

## Goal

Produce one long, dark, editorial landing page for "NorthPeak", a fictional company that develops power assets, digital-infrastructure facilities, and specialised compute operations as one integrated platform. The page must feel like a piece of industrial infrastructure itself: near-black surfaces, off-white type, one acid-green accent, hairline rules, numbered layers, capacity figures in megawatts, and a full-screen menu that wipes down over the page. A muted looping video sits behind the hero. The visitor should understand, within one scroll, that this company controls energy first and builds everything else on top of it.

## Rules

- Everything is fictional: the brand, people, places, facilities, figures, dates, and headlines in this prompt are invented. Do not substitute any real company, real facility, or real statistic.
- Use labelled placeholder boxes for all photography and video. Each placeholder states what the finished asset should show, its aspect ratio, and its crop behaviour. Never hotlink external media.
- The only contact addresses allowed are on the `.example` domain, for example `hello@northpeak.example`. All outbound links are inert `#` links unless this specification says otherwise.
- Do not build a cookie banner, consent dialog, newsletter popup, exit-intent overlay, or marketing modal. The only form on the page is the inline email signup in the footer area.
- Colour and type values in §1 are measured from the reference and must be used as given. Do not introduce additional accent colours.
- Motion timings in §8A are measured. Where the table says "not recorded", choose a tasteful value in the same family as the neighbouring rows and do not claim it was measured.
- Keep the page fully usable with JavaScript disabled for content reading: text, figures, and links must exist in the initial HTML, with animation layered on top.
- Respect `prefers-reduced-motion`: disable the hero video autoplay, the menu wipe, and all scroll reveals, and show final states immediately.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Off-black `#080808` — the dominant page background, menu background, and footer background.
- Off-white `#f8f8f8` — primary text on dark, and the background of the light sections.
- Acid green `#b3ff00` — the single accent: menu toggle in its open state, active markers, hover fills, small status dots, and the capacity figure highlights.
- Pale acid green `#baff1a` — a lighter tint of the accent, used only inside the accent button hover fill so the fill feels luminous rather than flat.
- Sage `#bcbfb0` — a muted grey-green for secondary labels on light sections and for map/site-list meta text.
- Light grey `#e8e8e8` — hairline dividers and card borders on light sections.
- Mid grey `#888` — muted body text, footnote text, and inactive list items on dark.

Type character: one grotesque sans-serif family throughout, in the spirit of a mid-century American gothic — sturdy, slightly condensed letterforms, tight tracking on headlines, generous line-height only in body copy. Do not name or load any proprietary font; use a system grotesque stack or a freely licensed equivalent with the same character. Measured scale (desktop / small screens): the largest display heading runs about 255px on desktop and 130px on small screens, line-height 1.0, letter-spacing about -0.04em. Section headings run about 100px / 60px, line-height 1.0, tracking about -0.03em. Sub-headings run about 60px / 40px and 44px / 30px. Body copy sits around 16–18px with a 1.4–1.5 line-height. Small labels and eyebrows are 12–14px, uppercase, with wide letter-spacing. Figures (megawatts, percentages) use tabular numerals so columns of numbers align.

Layout system: an 8-column grid, 18px gutters, 18px page padding on small screens growing with the viewport, content capped at 1600px and centred. Hairline rules separate almost every block; sections breathe with 96–168px of vertical padding on desktop. Corners are square or nearly square everywhere; the only rounded shapes are pill buttons and the small notch cut into the menu toggle.

## §2 Fixed chrome: logo and menu toggle

Two fixed elements float above everything. Top-left: the wordmark "NorthPeak" set in the grotesque at roughly 74px wide, rendered in difference blend mode so it inverts against dark and light sections as the page scrolls. On hover the whole wordmark rotates 180 degrees (see §8A) — a playful, mechanical flip. It links back to the top of the page.

Beside it, a pill-shaped menu toggle labelled "Menu" with a small two-line icon. In its resting state it is off-white text on a translucent dark pill; when the menu opens it fills with acid green `#b3ff00`, its text and icon turn off-black, and its clip shape gains a notched corner. The toggle stays visible and clickable above the open menu at all times, and its label changes to "Close" while open. Both fixed elements fade/slide in once after load; the exact entrance timing is not recorded, so keep it under a second and ease it like the menu rows in §8A.

## §3 Full-screen menu overlay

Opening the menu wipes a full-viewport off-black panel down from the top using a clip-path inset animation (800ms, §8A), with a blurred backdrop behind it. Inside, two columns on desktop, one column on mobile:

- Primary navigation, very large type (section-heading scale), each row with a duplicated label treatment: the visible label plus a second copy that rolls up on hover. Items: "Home", "Our Platform", "About Us", "News & Insights", "Investors". The current page item carries a small acid-green marker.
- Secondary groups in smaller type: "Our Businesses" (Power / Digital Infrastructure / Compute), "Our Brands" (NorthPeak North / Summit Compute / Prairie Digital), and utility links (Careers, Client Portal, Terms, Privacy Policy).

Menu items start transparent and translated down about 20px, then rise and fade in with a 20ms-per-item stagger (§8A). Closing reverses the wipe. The menu must trap focus while open, close on Escape, and return focus to the toggle. On desktop the overlay height fits its content rather than forcing a scroll; on mobile it scrolls internally.

## §4 Hero: video, percentage, headline

The hero fills the first viewport. Behind everything: a full-bleed muted, looping, inline video placeholder labelled "[Placeholder: aerial video of a substation and rows of modular compute buildings at dusk, slow push-in, 16:9, object-fit cover, darkened with an off-black overlay at roughly 40% opacity]". No controls, no sound, poster frame shown until it can play.

Foreground, bottom-left aligned to the grid: a small eyebrow "Energy Infrastructure Platform", then the display headline across two lines: "Where Energy" / "Meets Ambition", set at the largest display scale, off-white, tight tracking. A thin horizontal rule with a short acid-green segment sits above the headline. In a corner, a small percentage readout counts during load (for example "0%" rising to "100%"); its counting duration is not recorded, so tie it to actual asset loading and never block content on it. A pill "Learn More" button with an arrow sits under the headline; on hover its fill sweeps to acid green and the arrow slides (see §8A). A scroll cue — a thin vertical line with a moving segment — sits at the bottom edge; its loop timing is not recorded.

## §5 Introduction statement

A light section (`#f8f8f8` background, off-black text) with a two-column editorial layout. Left: eyebrow "Energy Infrastructure Platform" and a large statement heading: "NorthPeak develops and operates an integrated portfolio of power, digital infrastructure, and compute assets built for the world's most demanding technologies." Right, aligned lower: a paragraph beginning "We take a power-first, innovation-driven approach to developing, commercialising, and operating the critical infrastructure behind the breakthrough technologies of today and tomorrow." A "Learn More" text link with an arrow underline follows. Hairline rules top and bottom. Reveal-on-scroll behaviour for this block is not recorded; if you add one, use the 400ms transform family from §8A and keep it subtle.

## §6 The three layers

Dark section headed "Our Platform". Three stacked rows, each separated by a hairline, each row containing: a large title, a layer tag, and a paragraph. On desktop the title occupies the left half and the paragraph the right; on mobile they stack.

- "Power" — tag "Layer 1.0" — "We acquire, develop, and manage critical energy assets such as powered land, interconnects, substations, switchyards, and related electrical systems."
- "Digital Infrastructure" — tag "Layer 2.0" — "We design, build, monetise, and operate purpose-built facilities for next-generation, energy-intensive technology applications."
- "Compute" — tag "Layer 3.0" — "We own, operate, and scale purpose-built businesses that acquire, deploy, and monetise specialised hardware for energy-intensive technologies."

Each row is a link with a large arrow at the right edge; on hover the title shifts slightly, the arrow translates diagonally, and the layer tag turns acid green (transform family, 400ms, §8A). Behind or beside each row, a wide image placeholder: "[Placeholder: transmission towers crossing flat farmland at dawn, 21:9]", "[Placeholder: interior aisle of a modular data hall, cool white light, 21:9]", "[Placeholder: close view of specialised compute hardware with green status lights, 21:9]". Images may be revealed on hover on desktop and shown statically on mobile; that behaviour is not recorded, so choose one and keep it consistent.

## §7 Ambition, capacity, and site list

This is the data centrepiece. It opens with a heading "Unlocking Human Potential" and a paragraph about energy-intensive technology placing pressure on a constrained electrical grid, and the platform being designed to meet that challenge at scale. Then a sub-block: eyebrow "Integrated Energy Infrastructure", a sentence explaining that NorthPeak integrates power, digital infrastructure, and compute at scale, a small "As of 6 May 2026" date label (fictional), and the headline figure: "Capacity Under Management" with a very large number followed by "MW". The fictional figure is 1,940 MW. Whether the number counts up on scroll is not recorded; a count-up is acceptable if it ends exactly on the stated figure and respects reduced motion.

Below, a "Powering the Future" block: eyebrow "Our Ambition", a paragraph about building a platform that evolves alongside energy-intensive technologies for decades, and a row of four energy-source labels with small line icons: Hydro, Nuclear, Wind, Solar.

Then the site list: a table-like index of fictional facilities, each row showing site name, capacity in MW, and status where relevant. Use exactly these invented rows: "Alder Flats — 212 MW", "Module One — 148.2 PH/s, 12.4 J/TH" style technical sub-figures are allowed for two module rows, "Cedar Crossing — 46 MW", "Medicine Creek — 71 MW", "Harbour Vault — 0.6 MW", "Harbour Annex — 0.4 MW", "Kelvin Ridge — 1.2 MW", "Salt Meadow — 64 MW", "Kingfisher Ridge — 286 MW", "Beacon Flats — 980 MW, Under Construction", "Riverbend — 340 MW, Under Construction", "Alder Flats East — 212 MW", "Lakeshore Depot — 0.9 MW", "Granite Yard — 0.5 MW", "Alpha Yard — 52 MW". Rows highlight on hover with a sage or acid-green wash and the capacity figure turns acid green. A small footnote marker system (superscript numerals) attaches to two rows. Sort order is as listed; do not add sorting controls.

## §8 Our businesses

Light or dark section (choose dark to alternate rhythm; the reference alternates) headed "Our Businesses" with an intro: "We strive to build enduring businesses at the intersection of energy and technology. Flexible by design, our platform is engineered to evolve alongside new technologies and the markets they create."

Three large cards in a row on desktop, stacked on mobile: "Power", "Digital Infrastructure", "Compute". Each card has a tall image placeholder ("[Placeholder: switchyard busbars against a pale sky, 4:5]", "[Placeholder: exterior of a windowless modular facility with a green door, 4:5]", "[Placeholder: technician silhouetted in a compute hall aisle, 4:5]"), the title repeated as a heading, and a paragraph: Power covers interconnects, substations, switchyards, generation assets, and portfolio optimisation for long-term risk-adjusted returns. Digital Infrastructure covers scalable, value-engineered facilities, application-agnostic and fueled by innovation. Compute covers direct exposure to markets created by transformative technologies such as artificial intelligence and digital-asset mining. Cards lift or their image scales slightly on hover (400ms transform family, §8A); the whole card is one link with a visible focus ring.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the behaviour exists or is implied but no trustworthy duration was captured; do not present an invented number as measured.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Divider reveal bars on load | Bar scales/slides out to reveal section edge | 500ms | cubic-bezier(.645,.045,.355,1) | Rendered capture + stylesheet |
| Email input focus border | Border blink loop while focused | 1000ms, infinite | linear | Rendered capture + stylesheet |
| Menu overlay open/close | clip-path inset wipe from top | 800ms | cubic-bezier(.86,0,.07,1) | Stylesheet |
| Menu backdrop | backdrop-filter blur to 5px | 800ms | cubic-bezier(.86,0,.07,1) | Stylesheet |
| Menu items entering | translateY(20px)→0 and opacity 0→1, 20ms stagger per item | 800ms transform / 700ms opacity | cubic-bezier(.86,0,.07,1) / ease-out | Stylesheet |
| Wordmark hover | rotate 180deg | 800ms | cubic-bezier(.83,0,.17,1) | Stylesheet |
| Page fade transition | opacity + translateY(10px) | 300ms | cubic-bezier(1,0,0,1) opacity; cubic-bezier(.68,-.55,.265,1.55) transform | Stylesheet |
| Nav fade | opacity | 350ms | cubic-bezier(.215,.61,.355,1) | Stylesheet |
| Cards, arrows, row hovers | transform | 400ms | cubic-bezier(.215,.61,.355,1) | Stylesheet |
| Accordion / expanding rows | grid-template-rows + margin-top | 400ms | cubic-bezier(.215,.61,.355,1) | Stylesheet |
| Border colour hovers | border-color | 400ms | cubic-bezier(.215,.61,.355,1) | Stylesheet |
| Pill button hover fill | clip-path + background-color + colour, filter alongside | 1100ms; filter 500ms | cubic-bezier(.86,0,.07,1); ease | Stylesheet |
| Button arrow stroke draw | stroke | 1100ms | ease | Stylesheet |
| Small fades (labels, meta) | opacity | 300ms | ease-in-out | Stylesheet |
| Image filter hover | filter | 300ms | ease-in-out | Stylesheet |
| Link colour change | colour | 300ms | ease | Stylesheet |
| Scripted intro tweens (logo, top/bottom bars) | position/opacity tweens | 500–600ms, delays up to 400ms, stagger 100ms | power2.inOut family | Script literals |
| Hero percentage counter | counts 0→100 | not recorded | not recorded | — |
| Capacity figure count-up | number tween on scroll | not recorded | not recorded | — |
| Scroll-triggered section reveals | rise/fade on entry | not recorded | not recorded | Capture timed out during scroll pass |
| Hero video | muted autoplay loop, inline | continuous | — | Markup |
| Scroll cue line | looping segment | not recorded | not recorded | — |

Loader/preloader bar animations exist in the reference but are loading artifacts; do not replicate a preloader beyond the small percentage readout described in §4.

## §9 News and insights

Section headed "Featured News & Insights" with an "Explore / All News & Insights" link at the right. Three article cards, each with an image placeholder ("[Placeholder: construction cranes over a new facility shell, 16:10]", "[Placeholder: quarterly results chart printed on paper, shallow focus, 16:10]", "[Placeholder: rows of cooling units under a clear sky, 16:10]"), a category label, a date, and a fictional headline:

- "NorthPeak Signs 15-Year, $6.4 Billion Lease with a Frontier AI Developer and Begins Its First In-House AI Data Centre Build-Out"
- "NorthPeak Reports Third Quarter 2026 Results"
- "NorthPeak Affirms Commitment to Responsible Data Centre Development in the Prairie Region"

Card hover: image scales a few percent and the headline underline sweeps in (400ms transform family; underline timing not recorded). Below the cards, a "Notes" block in small grey type with two numbered footnotes: one dating the capacity figures, one explaining that a named site is owned by a joint venture with a large renewable-energy producer in which NorthPeak holds an approximately 50% membership interest. Keep footnote text fictional and generic.

## §10 Signup, portal card, and footer

A signup block: heading "Sign up for our latest announcements", an email input with label "Your Email", a submit pill button, and small print: "By submitting your email, you consent to receive email from NorthPeak." On submit, validate inline and show a success message in place; never navigate away. The focused input shows the blinking border from §8A.

Beside or below it, a client-portal card: "NorthPeak North — Securely access your account, manage services, and track your infrastructure anytime, anywhere." with a "Client Portal" button.

Footer: off-black, top hairline. Columns: "Explore NorthPeak" (Home, Our Platform, About Us, Careers), "News & Insights" (Overview, Press Releases, In the News, Resources), "Investors" (Overview, Stock Information, Financials, Events & Presentations, SEC Filings, Governance, FAQ), and "Contact Us" with `hello@northpeak.example` and a fictional address: "400 Meridian Avenue, Suite 200, Austin, TX 78701". Bottom row: "©2026 NorthPeak Corp. All rights reserved." plus "Terms of Use" and "Privacy Policy" links. The wordmark appears once more at large scale, cropped by the footer edge if space allows.

## Responsive

Measured breakpoints cluster at 768px, 980px, 1024px, and 1440px, with hover-only rules gated behind `(hover: hover) and (pointer: fine)`. Behaviour: below 768px the grid padding stays 18px, display type drops to the small scale in §1, the menu becomes a single scrolling column, layer rows and business cards stack, and the site list keeps name and capacity on one line with status wrapping beneath. Between 768px and 1024px, cards go two-up where space allows and the menu secondary groups sit under the primary nav. At 1024px and above, the full two-column editorial layouts, three-up cards, and side-by-side menu columns apply; at 1440px the type reaches its largest scale and section padding peaks. The hero video remains full-bleed at every size with the headline anchored bottom-left; on narrow screens the headline wraps to three lines rather than shrinking below the small display scale.

Honesty note: the desktop rendered capture timed out during its scroll pass and the mobile rendered capture did not complete, so mobile behaviour above is specified from the measured stylesheet breakpoints rather than from a rendered mobile pass. Verify the 390px layout manually against this section and treat any conflict in favour of readability: no horizontal scrolling, no clipped headline, tap targets at least 44px.

## What does not exist

- No cookie or consent banner, no marketing popup, no exit-intent overlay, no chat widget, no back-to-top button.
- No search field, no language switcher, no dark/light mode toggle — the dark/light rhythm is fixed by section.
- No pricing table, no product catalogue, no shopping cart, no user account area beyond the inert Client Portal link.
- No carousel or slider; the news row is a static three-card grid.
- No map widget; facilities are presented as a typographic list only.
- No social-media icon row in the footer beyond, at most, plain text links if you must; the reference footer is link columns and legal text.
- No additional pages: every nav item is an inert link on this single page.

## Build

Build as a single static page with semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` (the hero headline), and heading order that never skips a level. Use CSS custom properties for the seven palette values and the type scale so the measured values live in one place. Implement the menu with a button controlling an overlay region (`aria-expanded`, `aria-controls`), focus trap, and Escape handling. Use IntersectionObserver only as an enhancement for reveals; content must be visible if it never fires. The hero video placeholder is a labelled box with a play-state note; if a real muted loop is supplied later it must keep `playsinline`, no controls, and a poster. Keep total custom CSS organised by section in the same order as this specification (§2 chrome through §10 footer) so a reviewer can diff behaviour section by section. No external fonts, no external images, no analytics, no third-party embeds.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the stylesheet; no other hex colours anywhere.
- Type audit: display, section, and sub-heading sizes match §1 at 1440px and 390px widths; tabular numerals in the site list.
- Menu: opens with the 800ms clip wipe, items stagger at 20ms, toggle turns acid green and reads "Close", Escape closes, focus returns to the toggle.
- Motion: every §8A row with a measured duration matches in the built CSS; "not recorded" rows are tasteful and not claimed as measured; reduced-motion disables video autoplay, wipe, and reveals.
- Content: brand, facilities, figures, headlines, address, and email are the fictional ones from this prompt; no real company or place names; only `.example` addresses.
- Responsive: no horizontal scroll at 390px, 768px, 1024px, or 1440px; headline never clips; site list rows remain readable; tap targets at least 44px.
- Absence check: no banner, popup, carousel, search, map, or extra page exists; the only form is the inline email signup with inline validation and success state.
- Accessibility: visible focus rings on every link, button, and input; colour contrast of grey `#888` text is reserved for large or non-essential text, with essential copy in off-white or off-black.
