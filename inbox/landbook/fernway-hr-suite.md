---
title: Fernway People Suite
sourceUrl: https://zelt.app/
siteType: SaaS
author: tole
tags: hr-software, saas, landing-page, people-ops, warm-minimal
---

# Fernway People Suite

## Role

You are a senior front-end engineer and product designer rebuilding a single marketing homepage for a fictional all-in-one people-operations platform. You work from this specification alone: every colour, size, spacing rhythm, section order, interaction, and motion value you need is stated here. Where this document says a value was measured, reproduce it faithfully; where it says "not recorded", choose a calm, restrained default and do not invent a precise-looking number to fill the gap. The result should feel warm and editorial: cream canvas, near-black ink, one amber accent, generous whitespace, rounded cards, slow easing.

## Goal

Build one self-contained homepage for "Fernway", a fictional software platform that unifies employee records, payroll, benefits, payments, time off, app access, devices, surveys, reviews, goals, and scheduling in a single system. The page must persuade a people-operations leader in one scroll: a full-viewport hero with a large lifecycle headline, a tabbed platform overview covering eleven modules, a logo strip, three deep feature stories, a horizontal wall of customer quotes, a trust-and-security band, a big closing call to action, an FAQ accordion, and a dense footer. All copy, names, companies, statistics, and prices in your build are fictional and written by you in the spirit described below; nothing is copied from any real site.

## Rules

- Fictional everything: brand name "Fernway", invented customer names, invented companies, invented numbers. Never use a real company, product, person, review site, certification body, or domain name anywhere in the build.
- Contact links use `.example` addresses only, for example `hello@fernway.example` and `https://fernway.example/pricing`. Never use a real-looking domain.
- Media is labelled placeholder boxes only: soft-toned rectangles with a centred caption such as "Product screenshot — payroll dashboard" or "Portrait placeholder". No external images, no stock photos, no icon fonts loaded from a network.
- No cookie banner, consent dialog, chat widget, newsletter pop-up, or exit-intent overlay of any kind.
- One page only. Navigation links may point at in-page anchors or `.example` URLs; nothing navigates to a real site.
- Motion must follow the §8A Motion Table exactly where values are given. Do not add parallax, marquees, cursor followers, or scroll-jacking beyond what is specified.
- Keep the page fully usable with JavaScript disabled for reading: tabs and accordion may degrade to stacked, visible content, but no text may be hidden behind a script-only reveal.
- Respect `prefers-reduced-motion`: disable non-essential animation and transitions there.

# Replica Specification

## §1 Palette and type

The palette is warm and restrained, measured from the reference stylesheet. Use at most these seven distinct hex values in the whole build:

- Canvas cream `#f6f3ef` — the page background and the fill of overview cards; this is the dominant surface, not white.
- Ink `#121718` — body text, headings, and dark UI details; a near-black with a cool green-grey cast.
- White `#fff` — raised cards (FAQ items, review cards, the opened navigation panel) sitting on the cream.
- Amber `#ffcd6d` — the single accent: primary call-to-action fill, small highlights, active states. Use it sparingly so it stays precious.
- Sand line `#eae4dd` — hairline dividers, card borders, and quiet separators on cream.
- Hero wash `#e3deda` — the slightly deeper greige behind the hero scene, one step darker than the canvas.
- Soft amber tint `#ffd687` — hover/pressed companion to the accent and pale highlight washes.

Do not introduce blues, greens, or saturated brand colours. Status colours inside placeholder product UI should be described in words ("a muted sage pill") rather than added as new hex values, or reuse the amber and ink.

Typography is a single humanist sans-serif character throughout — clean, slightly warm, tight tracking. Headings and body share the family; hierarchy comes from size and weight, not from a second display face. Letter-spacing is tight, around `-0.03em`, globally. The root font size scales fluidly with viewport width on desktop and steps to a fixed size on very wide screens, so the whole layout breathes proportionally; reproduce that behaviour with a viewport-relative root size capped at large widths. Measured type steps to use: body copy around 1.4–1.6rem with comfortable line-height; small labels and nav items around 1.2–1.4rem; card titles around 2.4–2.8rem; section titles around 4–5rem at desktop, tightening to roughly 2.8rem on mobile; the largest feature headline reaches about 8rem at desktop with 100% line-height; the closing call-to-action title is about 4.5rem desktop / 2.8rem mobile at 120% line-height, weight 500. Weights are mostly regular-to-medium (400–500); avoid heavy 700+ display weights — the voice is calm, not shouty. Buttons and links inherit the sans, sentence case, no uppercase tracking tricks except tiny eyebrow labels.

Shape language: cards and panels use a 12px corner radius as the default, smaller controls 8px, pills fully round. Borders are hairlines in the sand tone or absent, relying on the cream-to-white tonal step instead of shadows. Shadows, if any, are extremely soft and diffuse; the design reads flat and papery.

## §2 Announcement bar and navigation

Above everything sits a slim announcement bar: a small label chip (for example "Webinar") followed by one line of fictional event copy with a date and time, the whole bar acting as a single link. Keep it one line on desktop, truncating gracefully on mobile, in ink on a slightly deeper cream or amber-tinted strip.

The main navigation is a fixed strip, 70px tall, padded 25px horizontally, floating over the page. On the left, the Fernway wordmark in ink. In the centre or left-of-centre, two top-level entries — "Product" and "Resources" — each opening a mega-menu panel; then plain links "Pricing" and a "Login" text link, and a filled amber pill button "See demo" on the right. The strip itself is transparent over the hero and gains a translucent white, blurred, 12px-radius backing panel once the page scrolls or a menu opens; its top offset, padding, and margin animate together over 300ms with `ease` when it compacts.

The Product mega-menu is organised in four labelled groups with a short descriptor line each: "People — the employee system of record" (People, Time Off, Scheduling), "Growth — excel at performance and engagement" (Reviews, Surveys, Goals), "Money — get employees and contractors paid" (Benefits, Payroll, Payments), and "Tech — manage equipment and accounts" (Apps, Devices). Each entry is a title plus a one-line description, with a small thumbnail placeholder on some entries. The Resources menu lists Knowledge Center, Case Studies, About Us, Careers, and Blog, plus a "Featured" column with two case-study cards (label chip, headline, placeholder image). Opening a menu expands a full-width white panel behind the strip: it scales vertically from the top edge (`scaleY` 0 → 1, transform-origin top centre) over 300ms with the signature easing `cubic-bezier(.16, 1, .3, 1)`, and menu items fade/slide in. Closing reverses it. On mobile the strip collapses to wordmark, "Login", "See demo", and a burger; the burger's two lines morph into a close cross with 150ms `ease-out` transitions, staggered by 150ms between the position and rotation phases. The mobile menu is a full-screen white panel with the same grouped links stacked, large tap targets, and the demo button pinned at the bottom.

## §3 Hero

The hero fills the first viewport over the greige wash `#e3deda`, overflow hidden, with an absolutely positioned full-height scene layer behind the content. In the reference this layer is an animated canvas scene; in your build, render a labelled placeholder scene — a soft, abstract arrangement of rounded cards, avatar dots, and connecting lines drawn with plain elements, captioned discreetly "Animated product scene placeholder" — occupying the full hero height, with content layered above it (z-index 1).

Content is left-aligned in a wide container: a very large headline in ink, two or three lines, in the spirit of "People software for the whole employee lifecycle" (write your own fictional variant), followed by a one-line subheading promising a complete 360-degree view across HR, payroll, and IT. Below, a single amber pill button "Get started" and, optionally, a quiet secondary text link. Keep the hero text block narrow enough that the scene remains visible on the right two-thirds at desktop. Entrance motion for hero copy is described in §8A; if a value is marked not recorded, use a gentle fade-and-rise and say so in code comments only, not in visible copy.

Directly beneath the hero, a statement section on cream: a small eyebrow or short heading pair — a compact line like "Hire to retire" and a larger two-line statement such as "Not just another HR tool" — with one supporting sentence explaining that the whole lifecycle lives in one flexible platform. This section is mostly typography and whitespace; let it breathe with the large vertical padding rhythm used across the page (section padding roughly doubles from mobile to desktop).

## §4 Platform overview — eleven modules

A tabbed overview presents eleven modules: Payroll, Benefits, Payments, Time Off, Apps, Devices, Surveys, Reviews, Goals, Scheduling, and People. A row (wrapping on smaller screens) of module labels acts as the tab list; the active label is ink-filled or amber-highlighted, inactive labels are quiet ink on cream with a 200ms background/opacity hover transition.

Each module panel pairs a text block — module name as heading, two to three sentences of fictional copy explaining the automation, and a "Find out more" text link with a small arrow — with a large product-visual placeholder (labelled, e.g. "Product screenshot — time-off calendar") and, where the reference uses small looping animations, a labelled animation placeholder box. On desktop (≥1024px) panels are stacked absolutely in a fixed-height stage and cross-fade: the visible panel is fully opaque, others transparent and visibility-hidden, with opacity transitioning over about 400–600ms (see §8A for measured values). On mobile the panels become a horizontal snap-scrolling row of cream cards, each about 93% of the viewport width with 3rem padding and 12px radius, or a simple vertical stack if snap-scrolling complicates accessibility — but keep every module reachable and labelled. Auto-advance, if you implement it, must pause on hover, focus, and reduced-motion, and must never fight the user; a manual-only tab set is acceptable and safer.

Write distinct, plausible copy per module: payroll that bridges timesheets and expenses; benefits enrolment for pension and healthcare; one-click local and global payments after approval; time-off requests, approvals, and custom policies; central app-access management for joiners and leavers; devices as a service embedded in people processes; surveys launched in minutes; review cycles with timelines and anonymity; goals with key results in one connected system; rota and shift scheduling from planning to payroll; and People as the shared source of truth for records and workflows.

## §5 Logo strip and social proof

A logo-reel section follows: a centred heading in the spirit of "Used by people leaders at 400+ high-performing organisations" (fictional number, your wording), then a row/grid of eight to twelve fictional company wordmarks rendered as styled text placeholders in muted ink at reduced opacity — varied weights and letterforms to suggest real logos, each labelled only with an invented company name. No real brand names, no image files. The strip sits between hairline sand dividers. If the logos drift or scroll in your build, keep it slow and pausable; a static wrapped grid is equally acceptable — mark any marquee timing as not recorded rather than inventing one.

## §6 Feature stories

Three large feature sections alternate text and visual, each with an eyebrow label chip, a big title (the largest reaches ~8rem desktop, 100% line-height, tight tracking), a paragraph, and a wide product placeholder image with 12px radius. The three stories, in order:

1. "All in one" — build processes around people, self-service and seamless approvals, no chasing across tools.
2. "Easy to use" — pay, benefits, software, hardware, and time off in one place, with dedicated human support when needed; this section may include small floating notification-card placeholders (fictional alerts such as "2 new joiners onboarding this week" or a payroll-cost summary with an invented figure) layered over the main visual.
3. "Data-driven" — real-time insight into workforce, headcount cost, device security, and tool stack; followed by a companion "Simple" statement block arguing that fewer tools means fewer things to go wrong.

Feature images use the signature slow hover: on fine pointers, the image container transitions `transform` over 3000ms with `cubic-bezier(.16, 1, .3, 1)` and scales to 0.98 on hover — a barely-there settle, not a zoom. Reveal-on-scroll for feature text and media follows §8A. Keep generous vertical padding; these sections are the editorial heart of the page.

## §7 Reviews, trust band, closing CTA, FAQ, footer

Reviews: a horizontally scrollable row of white quote cards, 12px radius, generous padding (about 3rem mobile, 6rem desktop), fixed card width (about 31rem mobile, 56rem desktop), each card a flex column with the quote at top and attribution pinned at the bottom: fictional person's name, role, and invented company, with a small portrait placeholder. Write nine or ten distinct quotes praising implementation speed, contract automation, support responsiveness, and consolidation of tools — all invented, no real people or companies, no star ratings copied from anywhere. The row scrolls natively with snap points; drag-to-scroll is optional. Card hover, if any, is a subtle transform/opacity shift around 200–300ms.

Trust band: a section headed in the spirit of "As seen on" or "Why teams trust Fernway", with three columns — "Reliable" (support hours and an uptime figure), "Trusted" (review scores from fictional-sounding sources described generically, e.g. "4.7 average across review platforms" without naming real ones), and "Secure" (certification and compliance claims phrased generically, e.g. "independently audited security controls", "data-protection compliant", without naming real standards bodies or schemes). Keep every claim clearly fictional.

Closing call to action: a jumbotron panel, centred, with a small eyebrow ("All-in-one people software"), a large title in the spirit of "See Fernway in action" (~4.5rem desktop / 2.8rem mobile, weight 500, 120% line-height), and one amber pill button. The panel may sit on white or a deeper cream with 12px radius and large padding.

FAQ: a heading "Frequently asked questions" and a stack of white accordion cards, 12px radius, padding about 2rem mobile / 4.5rem by 6rem desktop, separated by 1.2rem gaps. Each item is a full-width button row — question left, plus/minus or chevron indicator right — expanding to reveal a paragraph answer. Expansion animates `max-height` over 300ms with `cubic-bezier(.16, 1, .3, 1)`, opacity over 300ms `ease`, and margin over 300ms `ease`. Write seven fictional Q&As: what the product is, who it is for, what HR software means, what makes it different, whether it is the best option, whether payroll and HR truly share one system, and how security/compliance is handled. Only one item open at a time is a reasonable default; answers must be reachable by keyboard and announced correctly.

Footer: a dense, quiet footer on cream or ink — decide from the palette and keep text legible — with columns Product (People, Time Off, Reviews, Goals, Surveys, Payroll, Benefits, Payments, Apps, Devices), Resources (Knowledge Center, Case Studies, About Us, Pricing, Blog), and Legal (Legal, Security), plus the wordmark, a short fictional tagline, a "Scan with phone" app-badge placeholder box, and a bottom row with copyright line for the fictional company and `.example` contact email. Footer links hover with a 200ms colour or underline transition.

## §8A Motion Table

Evidence priority for this table: rendered capture first, then measured stylesheet values, then script literals. Anything not observed by any of those is marked "not recorded" — no duration has been invented. In rendered capture, the desktop pass recorded 3 genuine animation events out of 3 raw events, and the mobile pass recorded 8 genuine events out of 8 raw events; there were no consent, loader, or spinner artifacts to exclude in either viewport. The desktop pass stayed within the first viewport height, so desktop scroll-triggered reveals below the fold are evidenced from the measured stylesheet rather than from rendered capture; the mobile pass scrolled the full page height.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / announcement bar present | Fixed navigation strip | `margin-top` shift as the strip offsets below the announcement bar | 300ms | ease | Rendered capture, desktop and mobile |
| Page load | Fixed navigation strip | `transform` settle into place | 600ms desktop / 300ms mobile | cubic-bezier(.16, 1, .3, 1) desktop; ease mobile | Rendered capture |
| Page load | Fixed navigation strip | `opacity` fade-in | 600ms | cubic-bezier(.16, 1, .3, 1) | Rendered capture, desktop |
| Scroll into view / asset loaded | Module animation placeholder boxes | `opacity` fade from 0 to 1 when loaded | 400ms | ease | Rendered capture, mobile (five instances) |
| Menu open | Mega-menu / mobile menu white panel | `scaleY` 0 → 1 from top-centre origin, visibility toggled | 300ms | cubic-bezier(.16, 1, .3, 1) | Measured stylesheet |
| Scroll | Navigation strip compaction | `top`, `padding`, and `margin-top` animate together | 300ms each | ease | Measured stylesheet |
| Hover (fine pointer only) | Feature and entry images | `transform` scale to 0.98, a slow settle | 3000ms | cubic-bezier(.16, 1, .3, 1) | Measured stylesheet |
| Hover | Buttons and pill controls | `background` and `transform` shift | 300ms / 300ms | default (not recorded) | Measured stylesheet |
| Hover | Text links and footer links | `color`, `background-color`, or underline transition | 200ms | ease | Measured stylesheet |
| Hover | Tab labels and quiet controls | `background` / `opacity` change | 200ms | default (not recorded) | Measured stylesheet |
| Tab change (desktop overview) | Module panels | Cross-fade `opacity`, with `transform` on the incoming panel | 400–600ms opacity; 600ms transform with 100ms delay on some panels | cubic-bezier(.16, 1, .3, 1) | Measured stylesheet |
| FAQ toggle | Accordion answer region | `max-height` expand/collapse, `opacity`, and `margin` | 300ms / 300ms / 300ms | cubic-bezier(.16, 1, .3, 1) for height; ease for opacity and margin | Measured stylesheet |
| Burger toggle (mobile) | Burger lines morph to close cross | `top` and `transform` in two staggered phases | 150ms + 150ms delay, order reverses on close | ease-out | Measured stylesheet |
| Reveal on scroll | Section text and media blocks | `opacity` and `transform` rise into place | 600ms with 100ms delay | default (not recorded) | Measured stylesheet |
| Reveal on scroll | Secondary blocks | `opacity` fade | 600ms | ease | Measured stylesheet |
| Card hover | Review / entry cards | `transform` and `opacity` micro-shift | 200–350ms | ease | Measured stylesheet |
| Dropdown / popover open | Small overlay panels | `transform` slide (translateY −0.5rem → 0) via keyframes | 300ms | default (not recorded) | Measured stylesheet keyframes |
| Loading placeholder | Skeleton blocks | Background pulse between two greys, alternating | 1000ms, infinite alternate | linear | Measured stylesheet keyframes — exclude from genuine content motion; do not replicate unless a real loading state exists |
| Hero scene | Animated canvas scene behind hero copy | Continuous ambient motion | not recorded | not recorded | Observed as a scene layer; internal timing not recorded — build a static or gently looping placeholder |
| Logo strip | Company wordmarks | Drift/marquee if present | not recorded | not recorded | Not observed in capture; a static grid is acceptable |
| Review row | Quote cards | Native horizontal scroll with snap | not recorded | not recorded | No scripted carousel timing observed |
| Module auto-advance | Overview tabs | Automatic rotation if present | not recorded | not recorded | Not observed; manual tabs are acceptable |

The signature easing of the whole page is `cubic-bezier(.16, 1, .3, 1)` — a fast-out, long-settle curve used for the menu panel, image hovers, tab cross-fades, and FAQ height. Secondary easings are plain `ease` for small state changes and `ease-out` for the burger morph. Script-side literals (200–800ms, expo-out style) could not be tied to specific elements in capture, so they are not listed as element facts; implement the stylesheet values above.

## Responsive

Breakpoints measured in the reference stylesheet: the dominant breakpoint is 768px (tablet-and-up layout), with further steps at 1024px (desktop overview stage and wider grids), 1200px, and 1600px (root font size caps at a fixed 8px-equivalent step so the fluid scaling stops growing). Mobile-first below 768px: single column, hero text full width over a dimmed scene, overview as snap cards or stack, review cards narrower, FAQ padding tighter, navigation collapsed to burger. Between 768px and 1023px, two-column feature layouts begin and type steps up. At 1024px and above, the overview becomes the absolute-stacked cross-fade stage, feature titles reach full size, and the mega-menu is available. Pointer capability matters as much as width: hover-only effects (image scale settle, menu hover intent) apply only under `(pointer: fine)`; touch devices get tap targets and no hover dependence. The fluid root font size (viewport-relative on desktop, larger relative step on mobile) means spacing in rem scales with the screen — preserve that proportional feel rather than fixing everything in pixels, while keeping the 70px nav strip and 12px radii as fixed anchors. Test at 390×844 and 1440×900 at minimum: no horizontal scroll, no overlapping hero text, tabs and accordion fully operable, footer columns wrap cleanly.

## What does not exist

There is no pricing table on this homepage (pricing is a nav link only), no sign-up form, no email capture field, no chat widget, no cookie or consent banner, no video player with controls, no testimonial carousel with arrows or dots (the review row scrolls natively), no dark-mode toggle, no language switcher, no search box, no blog feed or article cards beyond the two featured case-study teasers in the menu, no customer-logo images (text wordmarks only), no star-rating widgets, no countdown timers, and no exit pop-ups. The hero scene is decorative; it contains no interactive controls. Do not add any of these.

## Build

Build a single static page (one HTML file with embedded CSS and a small amount of vanilla JavaScript for the menu, tabs, and accordion) unless the host environment dictates otherwise. Semantic landmarks: header/nav, main, sections with labelled headings, footer. Interactive elements are real buttons with `aria-expanded`/`aria-controls` for menu and accordion, and a proper tab pattern (`role="tablist"`, arrow-key navigation) for the module overview. Placeholder media are `div`/`figure` elements with visible captions and `role="img"` plus an accessible label. All colours come from the seven measured hex values in §1; define them once as custom properties. Fonts: system sans stack with a humanist character; no webfont downloads. JavaScript must be progressive enhancement — content readable and reachable without it. Keep total custom JavaScript small and dependency-free; no animation libraries are required, since every specified motion is achievable with CSS transitions and the measured easing curves.

## Verify

Before finishing, check: (1) the seven-hex palette is respected and cream, not white, is the page canvas; (2) section order matches §2–§7 and all eleven modules, nine-plus reviews, and seven FAQs are present with fictional copy; (3) no real brand, person, company, certification, review-site, or domain name appears anywhere, and every email/link uses `.example`; (4) menu, tabs, and accordion work by mouse, touch, and keyboard, with visible focus states; (5) motion timings match §8A — especially the 300ms mega-menu scale with `cubic-bezier(.16, 1, .3, 1)`, the 3000ms feature-image hover settle to scale 0.98 on fine pointers, the 300ms FAQ expansion, and 200ms link/button hovers — and reduced-motion disables them; (6) layouts hold at 390×844 and 1440×900 with no horizontal scroll or overlap; (7) no cookie banner, form, chat widget, or other item from "What does not exist" has crept in; (8) the page reads completely with JavaScript disabled.
