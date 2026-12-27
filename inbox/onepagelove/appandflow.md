---
title: Pocketcurrent — Agentic App Design Engineering Studio
sourceUrl: https://appandflow.com/
siteType: Agency & Studio
author: tole
tags: agency, mobile-apps, design-engineering, dark-mode, one-page
---

# Pocketcurrent — Agentic App Design Engineering Studio

## Role

You are a front-end developer and design engineer building a one-page marketing site for a fictional mobile-app studio called Pocketcurrent. The studio designs, builds, and maintains flagship phone apps for other companies, works alongside software agents, and shows its hand in public through open-source contributions. You build the whole page as one narrow, centred column: a small top bar, a centred hero with a 3D-feeling placeholder and partner marks, two service cards, a stance-on-agents statement, a sticky section pill navigation, an expandable year memo, an expertise and open-source block, a recent-work list, an about story with a team avatar stack, and a quiet footer. A contact dialog and per-service detail dialogs sit on top of the page, and a circular light/dark theme switch floats at the bottom-right corner. Every photograph, logo, app icon, avatar, and 3D object is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a confident specialist studio that has compressed itself into a phone-width column on a desktop screen. Nothing is wide, nothing shouts: the largest heading is only about twice body size, most copy sits at 12–16px, and the whole composition is centred text, soft white cards on a pale grey ground, pill shapes, and hairline borders. The visitor reads top to bottom like a long, well-set note — hero promise, services, principles, a dated memo, proof of expertise, selected work, then the team story — while a sticky pill bar quietly tracks which section is on screen and a small arrow glides beside the active label. Playfulness is rationed to micro-motion: cards squash and rebound slightly on hover, avatars pop when touched, partner marks colourise, a blurred magenta glow drifts behind one panel, and copy-to-clipboard pills confirm with a tiny floating "Copied!" label. Success means the page feels calm, precise, and hand-finished in both light and dark themes, at desktop and phone widths, with no element wider than the column and no motion that calls attention to itself.

## Rules

- Fictional content only. The studio is "Pocketcurrent", based in the fictional harbour city of Port Sable. Invent every client, partner, product, project, contributor, team member, place, date, and statistic. Do not use any real brand, real studio, real person, real product, real framework name, or real place name anywhere in the interface, the code comments, or the placeholder labels. Generic craft words are fine — "native modules", "design engineering", "open source", "software agents" — but named third-party technologies and companies are not.
- All media are labelled placeholder boxes, for example `[3D PLACEHOLDER — glossy rounded phone floating over soft shadow]`, `[LOGO PLACEHOLDER — partner mark, monochrome]`, `[AVATAR PLACEHOLDER — team member portrait]`, `[APP ICON PLACEHOLDER — rounded-square icon]`. Placeholder boxes may carry a subtle animated gradient so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown in the interface must be fictional and use a `.example` address, for example `hello@pocketcurrent.example`, `newbusiness@pocketcurrent.example`, and `https://journal.pocketcurrent.example`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, newsletter modal, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using openly licensed or system equivalents.
- Colour is restricted to the measured palette in §1 plus opacity variations of those colours. Do not invent accent colours or extra hex values.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The contact form is a front-end simulation only: validate locally, show sending/sent/error states, and never transmit anything anywhere.
- Sound is off by default and nothing autoplays audibly. The whole experience must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents, and reduced-motion preferences must disable the squash, drift, pulse, and marquee animations as specified in §8A.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity of these. The page ships in two themes, light by default, with a dark theme that swaps the same roles:

| Role | Hex | Usage |
|---|---|---|
| Ground, light theme | `#f0f0f0` | Page background, inset panels, footer wash at 50% opacity |
| Card, light theme | `#ffffff` | Service and memo cards, dialog surfaces, menu wash at about 49% opacity |
| Ink | `#121212` | Primary text and filled buttons in the light theme; page background in the dark theme |
| Secondary text, light theme | `#828282` | Captions, labels, inactive navigation, supporting copy |
| Brand blue, light theme | `#3891ffff` | Active section indicator, selection wash at about 13% opacity, focus and link accents |
| Card, dark theme | `#1e2121` | Raised cards and panels in the dark theme |
| Brand blue, dark theme | `#7bb6ff` | Active indicator and accents in the dark theme, used at full and about 44% opacity |

Derived tones, all measured as alpha variants of the palette above: hairline borders are ink at about 6% opacity in the light theme and white at about 13% in the dark theme; the floating theme switch sits on the ground colour at 50% opacity with a 7px backdrop blur; secondary text in the dark theme is a mid grey roughly halfway between the card and ink values; one decorative glow behind the agents panel is a magenta-violet blur at about 71% opacity with a 16px blur radius and overlay blending — reproduce it as a soft coloured glow, not a hard shape. Text selection uses the brand blue wash. There are no gradients except two measured fades: a vertical fade from transparent into the card colour at the foot of the collapsed memo (§6), and horizontal edge fades from the ground colour to transparent over the first 6% of the app-icon marquee (§7).

Type character, three voices:

- A neutral grotesque sans-serif for body copy, weight 500, with tight −3% letter-spacing and −2% word-spacing. Body sizes are 16px at 150% line-height for lead copy and 12px at 140% for standard copy and captions.
- A rounded, slightly quirky display sans-serif, weight 600, for headings, buttons, and labels: the hero heading is 32px at 120% line-height with −4% letter-spacing, section headings are 24px, card titles 20px, and small display labels 12px at 140%.
- A monospace voice, weight 500, for eyebrows, counts, dates, and code-flavoured labels at 10–12px. Eyebrow labels are uppercase in the copy itself, not by text transform; no text-transform is used anywhere.
- The smallest text on the page is 10px (sticky navigation labels, meta lines). Nothing exceeds 32px. Hierarchy comes from weight, colour, and spacing, never from display scale. Text is antialiased; headings are centre-aligned, long-form copy is left-aligned inside its card.

Layout constants measured from the reference: one centred column at most 620px wide with 20px side padding (16px vertical) in the top region; sections stack in a single flex column with 128px gaps between major blocks, 64px between sub-blocks, 32px inside cards, and 16px or 8px between related lines. Cards use 24px or 26px corner radius and 32px padding; pills and buttons use a 40px radius (fully rounded at their heights); avatars and app icons use an 18px radius; small chips and icon tiles use 6px or 8px; the theme switch and close buttons are circles. Borders are 1px hairlines in the border tone, except avatars and icons, which carry a 2px card-coloured ring so overlaps read cleanly. Shadows are nearly absent: one soft 0 4px 12px border-tone shadow under floating pills, one 0 4px 16px −4px black-at-15% shadow under the theme switch, and an inset brand-tone pulse inside two small status squares (§7). The page background fills at least 100dvh, horizontal overflow is clipped, and horizontal overscroll is contained.

## §2 Top bar and hero

The page opens with a slim top bar inside the column: at the left, a small logo placeholder with a shader-like shimmer layer (§8A) that squashes on hover; at the right, a text link styled like a code comment, `< Journal/ >`, and a pill button labelled "Let's talk" that opens the contact dialog (§10). Exact top-bar height was not recorded; keep it to one 32–52px row with 16px vertical padding.

Below it, the hero is fully centred. First a large placeholder for a 3D object — label it `[3D PLACEHOLDER — glossy rounded phone, slow idle turn]` — with a small circular badge placeholder (114px) overlapping or sitting beside it. Then the heading on two lines, 32px display type, for example "Craft at machine speed." Under it, a lead paragraph at most 480px wide: a bold-ish first sentence naming the fictional city and specialism, then a secondary-coloured sentence about partnering with leading brands to build and maintain flagship apps. Then a filled ink pill button, 52px tall, 32px horizontal padding, 12px display type, labelled "Book a discovery call", which opens the contact dialog. Beneath the button, the studio email `hello@pocketcurrent.example` in secondary text; clicking it copies the address and shows a floating "Copied!" pill above it (§8A). Finally a row of four partner logo placeholders, each 24–32px tall, greyscale at 40–55% opacity, colourising to full opacity on hover or focus. One partner mark is hidden at viewport widths of 630px and below. The hero has no background image, no video, and no scroll cue; the ground colour is the backdrop.

## §3 Services

A section eyebrow "SERVICES" in monospace, a 24px heading such as "New build or rescue, we do both.", and one supporting sentence. Below, two cards side by side on desktop (each flexing to half the column), stacked on narrow screens. Each card: a small icon placeholder tile, a one-word category label ("Product" and "Consulting" in the reference shape — invent equivalents such as "Build" and "Extend"), a 20px title ("the best app, from scratch" / "your team, upgrade your app" in shape), then two labelled blocks, "WHAT IT IS" and "WHY US", each with two or three short secondary-coloured lines. Cards have the card background, 24px radius, 32px padding, and a hairline border that deepens on hover. The whole card is clickable and tilts in 3D toward the pointer (§8A); clicking opens a service detail dialog (§10) listing five feature rows with 16px icon placeholders, a description, and a "Book a call" button that swaps to the contact dialog. A small "click here" icon placeholder in the card corner swaps between idle and active variants on hover, crossfading at 400ms. Do not add prices, tiers, or feature checklists to the cards themselves; the detail lives in the dialog.

## §4 Stance on software agents

Directly under the services, a full-column panel with the card background and 24px radius. At its top, a wide statement graphic placeholder — label it `[GRAPHIC PLACEHOLDER — bold statement lettering about agents]` — in dark and light variants that crossfade with the theme. An eyebrow reads "OUR STANCE ON AGENTS", followed by three short paragraphs: agents help the team write better code faster and act as a co-pilot to human taste; the studio owns everything it ships and has outsourced neither the work nor the judgement; careful review and training of teammates and agents alike is integral to the path forward. Behind or within the panel, the magenta-violet glow (§1) drifts slowly on a 2000ms ease-in-out infinite alternate loop through four offset positions (±10% translations). The panel is text and glow only — no illustration, no chart, no call to action.

## §5 Sticky section navigation

After the agents panel, a sticky pill bar that docks to the top of the viewport and stays for the rest of the page. It contains five items — Services, Memo, Expertise, Recent Work, About — each a 10px label with a small masked icon placeholder above or beside it, inactive items at 40% opacity, the active item at full opacity with its icon filled in brand blue. Behind the active item sits a rounded indicator box that springs between items as the visitor scrolls (shared-layout animation, 200ms ease-out fade for the box itself; the glide timing is in §8A). A small arrow glyph glides vertically beside the active label on a spring, nudging −3px and back on a 1100ms ease-in-out infinite loop once settled. Clicking an item smooth-scrolls to its section. The bar's background is the menu wash (card colour at about 49% opacity) with backdrop blur; on screens 600px and below it stretches edge to edge with square corners and a hairline bottom border that appears once stuck, transitioning shadow and border over 200ms. The bar never hides, never shrinks to a hamburger, and carries no logo.

## §6 The year memo

A card with the card background, 26px radius, 32px padding, and a hairline border. Header row: a small memo icon placeholder, the eyebrow "YEAR" with a year such as 2026 and a 12px arrow glyph, and a 24px heading in the shape of "Small screen, big moments." The body is five or six left-aligned paragraphs of 12px/140% copy — a dated studio letter about the year: platform shifts, design fashion swinging between skeuomorphic and flat, agents enhancing rather than replacing engineers, a new emphasis on interaction quality, and a closing rallying line in capitals. It ends with a signature line, "Signed: JAN 2027" in shape, in secondary text, and a small visual placeholder. Collapsed, the memo shows only about 128px of body height on desktop (170px on small screens) under an 80px vertical fade into the card colour with a 2px backdrop blur; a centred "Show more" text button, 50px tall, overlapping the fade, expands the card to full height on a spring (§8A) and becomes "Show less". The fade overlay fades out over 200ms when expanded. The show-more button squashes on hover like the logo. No date picker, no archive list, no other years.

## §7 Expertise and open source

An eyebrow "EXPERTISE", a 24px heading such as "Build like the best", and a paragraph claiming the world's top brands build apps the same way, with a decade of specialism. Then a wrapping row of pill chips, each 32px tall with 16px horizontal padding, hairline border, 40px radius, 12px text: about sixteen capability chips in the shape of "Native Modules", "Brownfield Integrations", "Custom SDKs", "Local First", "Subscriptions", "In-App Purchases", "Wallet Passes", "Augmented Reality", "Offline Sync" — all generic craft terms, no named technologies. A closing line invites unusual requests: "Need something special? We're always up for something new."

Below, an "OPEN SOURCE" block: a short paragraph about giving back, then a list of five recent contribution rows. Each row shows a merge icon placeholder, a commit-style title in the shape of "fix: flicker on layout effect", a fictional repository path such as `pocketcurrent/scroll-kit@a1b2c3d`, and a fictional contributor handle with a 35px avatar placeholder. Rows are links to `https://code.pocketcurrent.example` addresses. Two small 24px status squares with 6px radius carry the inset brand pulse (§8A). A footer row for the block reads "View our contributions" with an arrow and a code-host logo placeholder. Beside or below the list, a marquee strip of 28 app-icon placeholders at 105px, duplicated for a seamless loop, translating −1694px over 30000ms linear infinite, masked by the horizontal edge fades from §1. The marquee does not pause on hover in the reference; whether it pauses for reduced motion was not recorded, so pause it under reduced-motion preferences and mark that choice as an estimate.

## §8 Recent work

An eyebrow row: "Recent Work" as a 24px heading and a monospace count in the shape of "10 YEARS, 35+ APPS" with an arrow. Then a vertical list of seven work rows. Each row: a 48px app-icon placeholder with 18px radius, a 16px project name, and a one-line secondary-coloured outcome in the shape of "Recommending us since 2016", "Acquired by a national insurer", "Backed by a major fund", "Coffee meets culture", "Messenger built on a peer network", "The most fun wallet", "30m attendees brought together" — invent fictional equivalents with fictional companies. Rows sit on the card background with hairline borders and 18–24px radius, 16–32px padding, and lift slightly on hover with the squash rebound. Each row links to a fictional `https://work.pocketcurrent.example/<slug>` address. There are no screenshots, no case-study pages, no filters, and no logos beyond the icon placeholders.

## §9 About, team, and footer

An "About" heading with a meta line in monospace: "HQ -> PORT SABLE" and a UTC offset such as "UTC − 4". Then four short paragraphs of studio history: it started with a how-to journal in the early days of phone development; a few clients later the studio was founded in 2016 in Port Sable; it went all-in on cross-platform app engineering the same year; early involvement was noticed by a platform partner, leading to work with venture-backed startups; the philosophy has not changed — give our best, over-communicate, take ownership, aim high — ending with a peace-sign emoji or a plain equivalent glyph. Then an overlapping avatar stack: eleven 35px avatar placeholders, each offset −10px over the previous, 18px radius, 2px card-coloured ring, ascending z-index; hovering or focusing one scales it up over 100ms. A paragraph describes a close-knit team of developers, non-conformists, and old friends. Two contact rows follow, each a full-width pill card: a label ("General" / "New Business"), an emoji or glyph, and an email address (`team@pocketcurrent.example` / `newbusiness@pocketcurrent.example`); clicking copies the address and shows the "Copied!" pill at the card's top-right for 750ms.

The footer is a centred stack: a social navigation with three pill links (code host, microblog, professional network — label them generically, linking to `.example` addresses), a language toggle reading "EN / FR" with the active language at full opacity and the inactive at 40%, and a small secondary-coloured line with the studio name and year. Switching language may swap a few labels or simply toggle the active state; full translation was not recorded, so do not fake a complete second language — mark the toggle behaviour as an estimate in code comments. On screens 700px and below the page gains 76px bottom padding so the floating theme switch never covers the footer.

## §10 Contact and service dialogs

Two dialog types share one shell: a dimmed overlay (black at about 67% opacity), a centred panel at most the column width and 96% of the viewport, card background, 24px radius, 32px padding, a 24px circular close button at the top-right on a border-tone disc, and fade-in/fade-out at 200ms ease-in-out for both overlay and panel. Dialogs trap focus, close on Escape and overlay click, and return focus to the opener.

The contact dialog opens from "Let's talk", "Book a discovery call", and the service dialog's call button. It shows a heading in the shape of "Contact Pocketcurrent", one paragraph about services from conception to store release, then a form: name field, email field, message area, each with a 12px label above and a hairline-bordered rounded input; placeholder text uses fictional examples such as "Robin Vale" and `robin@vale.example`. The submit button is a full-width filled pill, disabled until all three fields are non-empty and while sending. On submit it cycles through "Sending", then "Sent" or "Error", clearing the fields on success and returning to "Send" after 5000ms. Nothing is transmitted. On short or narrow viewports (700px wide or 1170px tall and below) the introductory block hides so the form fits.

The service dialog opens from either service card (§3): category title, description paragraph, five feature rows with 16px icon placeholders and secondary-coloured text, and a "Book a call" pill that replaces the dialog content with the contact dialog. Only one dialog is open at a time.

## §11 Theme switch

A fixed circular button, 48px, 16px from the right and bottom edges, z-index above content, ground colour at 50% opacity, 7px backdrop blur, soft shadow, 50% radius. Inside, sun and moon icon placeholders crossfade and blur-swap over 350ms (opacity and filter) depending on the active theme; the button itself scales on hover over 300ms. It is a switch role with an aria-label "Toggle color theme" and aria-checked reflecting dark mode. Toggling swaps every colour role to the dark values in §1, swaps dark/light variants of logo, statement, and icon placeholders (crossfade 400ms), and every element transitions background, text, border, fill, and stroke colours over 250ms ease. Whether the choice persists across visits or follows the operating system was not recorded; implement persistence plus system preference as a sensible default and mark it as an estimate. The theme never changes layout, type sizes, or spacing.

## §8A Motion Table

Measured rows only. "Rendered" means observed in the live rendered page, "CSS" means measured in the stylesheet, "JS" means a literal in the page script. Anything not listed here was not recorded.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Logo mark, hover/focus | Squash scale (1,1) → (1.05,0.95) at 33% → (0.95,1.05) at 66% → (1,1), origin bottom centre; shimmer layer fades in | 300ms | ease-out | CSS |
| Buttons, nav items, show-more, hover | Gentle squash (1,1) → (1.02,0.98) → (0.99,1.01) → (1,1) | 300ms | ease-out | Rendered + CSS |
| Partner logos, hover/focus | Greyscale(1) at 40–55% opacity → greyscale(0) at 100% | 250ms | ease | Rendered + CSS |
| Theme change, all elements | Background, text, border, fill, stroke colour swap | 250ms | ease | Rendered + CSS |
| Dark/light image variants | Opacity crossfade | 400ms | ease | Rendered + CSS |
| Service card, hover | 3D tilt, perspective 1000px, rotateY/rotateX up to ±5deg following pointer; no transition while tilting | not recorded | — | CSS |
| Service card, hover | Shadow and border deepen | 250–400ms | ease | CSS |
| Card corner icon, hover | Idle/active variant crossfade | 400ms | ease | CSS |
| Sticky nav label, active change | Colour change | 200ms | default | CSS |
| Sticky nav indicator box | Shared-layout glide between items; fade in/out | 200ms | ease-out | Rendered + JS |
| Sticky nav arrow, section change | Vertical glide to active label, spring stiffness 300, damping 30 | spring | — | JS |
| Sticky nav arrow, settled | Nudge x 0 → −3px → 0, infinite repeat | 1100ms | ease-in-out | JS |
| Sticky nav arrow, appear | Opacity 0→1 with x −9px→0 | 200ms | ease-out | JS |
| Sticky nav arrow, hide | Opacity to 0 | 180ms | ease-out | JS |
| Sticky bar, stuck state (≤600px) | Shadow and bottom border appear | 200ms | ease | CSS |
| Memo expand/collapse | Height 128px (170px small) ↔ full, spring stiffness 300, damping 30 | spring | — | JS |
| Memo fade overlay | Opacity out when expanded | 200ms | default | JS |
| Agents panel glow | Translate loop (±10%, ±10%) four positions, infinite alternate | 2000ms | ease-in-out | Rendered + CSS |
| Status squares | Inset brand shadow pulse 0 → 6px spread → 0, infinite | 6000ms | ease-in | Rendered + CSS |
| Dashed outline rect | Stroke-dashoffset 0 → −100, infinite | 10000ms | linear | Rendered + CSS |
| App-icon marquee | TranslateX 0 → −1694px, infinite loop | 30000ms | linear | Rendered + CSS |
| Avatar stack, hover/focus | Scale up (factor not recorded) | 100ms | default | CSS |
| Email text, hover | Opacity to 65% | 150ms | default | CSS |
| "Copied!" pill | Opacity in/out; visible for 750ms after click | 350ms | default | CSS + JS |
| Social pills, hover/focus | Opacity 40% → 100%, scale to 1.1 | 300ms | ease | Rendered + CSS |
| Work row title, hover | Colour change | 250ms | default | CSS |
| Contribution row, hover | Border change | 300ms | default | CSS |
| Dialog overlay and panel, open/close | Opacity fade in / fade out | 200ms | ease-in-out | CSS |
| Theme switch icons | Sun/moon opacity and filter swap | 350ms | ease | CSS |
| Theme switch button, hover | Scale (factor not recorded) | 300ms | ease | CSS |
| Hero badge popover | Opacity 0→1, scale 0.8→1, spring duration-based | 350ms | spring | JS |
| Contact form status | Sending → Sent/Error → back to Send | 5000ms | — | JS |
| Reduced motion | Squash, pulse, dash, and glow animations removed | — | — | CSS |

Scroll-triggered entrance animations for sections, hero 3D idle motion, marquee pause behaviour, and page-load sequencing were not recorded; if you add entrances, keep them to a 200–400ms opacity rise and mark them as estimates in code comments.

## Responsive

Measured breakpoints: 700px, 632px, 630px, 600px, plus a combined 700px-wide / 1170px-tall rule inside the contact dialog. The column is already phone-width, so adaptation is mostly stacking and trimming, not re-layout:

- At 700px and below: major gaps shrink (128px blocks keep their rhythm but inner rows stack vertically with 8–16px gaps), card padding drops to 16px in places, side padding drops to 8px, some decorative elements hide, and the page gains 76px bottom padding for the theme switch.
- At 632px and below: two-column rows (services, contact rows) stack into one column aligned to the start with 16–32px gaps; full-width elements take 100%; two secondary elements hide.
- At 630px and below: one partner logo hides, leaving three.
- At 600px and below: the sticky bar goes edge-to-edge with square corners (§5), the memo collapsed height becomes 170px, dialog intro copy hides, and the hero badge hover opacity rule changes.
- Type sizes do not change at any breakpoint; the 32px hero heading and 10px nav labels are constant. Touch targets stay at least 32px tall for chips and 48px for the theme switch.

Honest limits: behaviour between 620px and 700px, landscape phones, and very tall desktop windows was not recorded beyond the rules above. The 3D hero placeholder's size at small widths was not recorded; scale it to the column width and mark the choice as an estimate.

## What does not exist

- No wide desktop layout, sidebar, mega-menu, or hamburger menu; the column and sticky pill bar are the whole navigation.
- No hero video, background photograph, carousel, slider, or scroll-jacking; the page scrolls natively.
- No pricing table, plan comparison, checkout, account system, login, or dashboard.
- No blog index, article pages, case-study pages, or detail pages of any kind; work rows and contribution rows are outbound links only.
- No testimonials, client-quote carousel, awards strip, statistics counters, or animated numbers.
- No newsletter signup, cookie or consent banner, chat widget, or notification toast beyond the "Copied!" pill.
- No search, filtering, sorting, or pagination anywhere.
- No footer sitemap, address block, map, or legal link farm; the footer is social pills, language toggle, and one line.
- No sound, music, or audible autoplay.
- No second language fully translated; the EN/FR toggle is a state switch unless you choose to translate labels as an estimate.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script; a component framework is acceptable but not required). Structure: top bar, hero, services, agents panel, sticky nav, memo, expertise/open-source, recent work, about, footer, two dialogs, theme switch. Use CSS custom properties for the seven palette colours and swap them under a dark-theme attribute on the root; transition colours globally at 250ms ease. Implement the squash keyframes, glow drift, pulse, dash, and marquee as CSS animations with the exact durations in §8A, all disabled under `prefers-reduced-motion`. Implement the sticky nav with an intersection observer for the active section, a shared-layout indicator (or a manually positioned box gliding with a spring approximation), and the arrow nudge loop. Implement memo expansion by animating height with a spring approximation (stiffness 300, damping 30) or a measured-height transition marked as an estimate. Service-card tilt follows pointer position with perspective 1000px and ±5deg clamps, resetting on leave; disable tilt for touch and reduced motion. Copy-to-clipboard uses the clipboard API with a fallback, showing the "Copied!" pill for 750ms. Dialogs use the native dialog element or an equivalent focus-trapped overlay with 200ms fades. The contact form validates locally and simulates sending; it must not make network requests. All media are labelled placeholder boxes with the exact label style from the Rules; partner and statement placeholders need dark/light variants. Keep every timing from §8A; mark any estimate in code comments.

## Verify

- Column never exceeds 620px; at 1440px wide the page is a centred column on the ground colour, and at 390px nothing overflows horizontally.
- Light theme matches §1 exactly; toggling dark swaps all roles, crossfades image variants at 400ms, and transitions colours at 250ms with no layout shift.
- Hero heading is 32px, body 12–16px, nav labels 10px; no text larger than 32px anywhere.
- Partner logos colourise on hover/focus at 250ms; one hides at 630px and below.
- Service cards tilt to ±5deg under the pointer, squash elements rebound at 300ms ease-out, and each card opens its detail dialog; "Book a call" swaps to the contact dialog.
- Sticky bar docks, tracks the active section, glides its indicator and arrow, and goes edge-to-edge at 600px and below.
- Memo expands and collapses smoothly from 128px (170px small), fade overlay clears, and the button label swaps.
- Marquee loops seamlessly at 30000ms linear with edge fades; status squares pulse at 6000ms; glow drifts at 2000ms alternate.
- Avatar stack overlaps at −10px with 2px rings and scales on hover/focus at 100ms.
- Both email rows copy to the clipboard and show "Copied!" for 750ms.
- Contact form disables submit until complete, cycles Sending → Sent → Send over 5000ms, and makes no network request.
- Dialogs trap focus, close on Escape and overlay click, fade at 200ms, and return focus to the opener.
- With reduced motion enabled, squash, glow, pulse, dash, and marquee animations are off and the page remains fully usable.
- No real brand, person, place, technology name, or non-`.example` address appears anywhere; every media element is a labelled placeholder.
