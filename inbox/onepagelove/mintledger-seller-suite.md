---
title: Mintledger — The AI Edge for Marketplace Sellers
sourceUrl: https://welcome.getvela.com/
siteType: Tech & SaaS
author: tole
tags: ecommerce, ai-tools, landing-page, saas, marketplace
---

# Mintledger — The AI Edge for Marketplace Sellers

## Role

You are a senior front-end engineer and product designer building a single, polished marketing landing page for a fictional software platform. You work from this specification alone: every brand name, person, shop, statistic, testimonial, and price-like figure below is invented for the replica and must be used as written. You do not fetch real logos, real product screenshots, real customer names, or any third-party brand assets. Where the specification calls for imagery or video, you build clearly labelled placeholder boxes with the exact aspect ratios, labels, and decorative treatments described, so the layout reads as finished even though no real media is supplied.

## Goal

Build one long, vertically scrolling landing page that persuades independent marketplace sellers to start a free trial of an all-in-one AI toolkit for their shops. The page must feel bright, confident, and generous: a huge centred headline over a soft mint-tinted hero, a single pill-shaped call to action, a row of four proof statistics pinned near the bottom of the hero, three value-proposition cards, an endlessly scrolling wall of feature chips, a tabbed product tour with a video placeholder and a progress indicator, a dark testimonial carousel with five-star reviews, a final trial call to action, and a quiet footer. The whole page is one route; there is no pricing page, no sign-up form, no dashboard, and no secondary navigation destination to build.

## Rules

- Fictional content only. Use the invented brand, statistics, feature names, shop names, and testimonials in this specification verbatim. Never introduce a real company, marketplace, product, or person.
- One page only. Every call to action is a placeholder link to `https://app.mintledger.example/sign-up`; footer links point to `.example` addresses listed in the footer section. No other external URLs anywhere.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or age gate of any kind. The page opens directly on the hero.
- No real photography or video files. All media are labelled placeholder boxes: a soft gradient panel with a centred label such as `[Hero product video placeholder]` and a subtle play glyph where specified.
- Motion must match the Motion Table in §8A exactly: use the stated durations, delays, and easings, and do not add extra entrance animations, parallax, or hover effects beyond those listed. Anything marked "not recorded" must be implemented as a plain, instant state change or left static.
- Colour discipline: use only the seven measured colours in §1, plus black at the stated opacities for text and hairlines. Do not introduce new hues for icons, charts, or decoration.
- Type discipline: one humanist geometric sans-serif family throughout, described by character in §1. Do not load a named proprietary font; a system sans stack with similar proportions is acceptable.
- Accessibility: every tab is a real button with `aria-selected`, the testimonial carousel is operable by keyboard, focus rings are visible in the deep pine colour, and all placeholder media carry descriptive `aria-label` text. Respect `prefers-reduced-motion` by disabling the marquee loops and entrance scaling.
- Responsive behaviour must follow the Responsive section, including hiding the hero statistics row below the large breakpoint rather than reflowing it.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, converted from the measured rgb values; use no others):

- Ink black `#000000` — headline and body text at full strength; secondary text is the same black at 80%, 70%, 60%, and 50% opacity; hairlines and chip borders are black at 7–15% opacity; soft shadows are black at 20% opacity.
- Paper white `#ffffff` — page background and text on dark sections.
- Mist grey `#f5f5f5` — the slightly darker neutral used for alternating section backgrounds and card fills.
- Clover teal `#009b8a` — accent for icons, star ratings on light backgrounds, links on hover, and small highlights.
- Pale jade `#def6ee` — large soft background tint behind the hero and the feature-chip wall.
- Mint `#7ddaba` — primary call-to-action fill, active tab indicator, and progress bar fill; its hover state is a slightly lighter mint described in words only, with no additional hex.
- Deep pine `#005351` — dark section background for testimonials, footer text accents, and focus rings.

No other hues appear. In particular there is no blue, purple, orange, or red anywhere on the page; error and success states do not exist on this page.

Typography, by character: a single humanist geometric sans-serif with open apertures, a tall x-height, softly rounded terminals, and a friendly, slightly informal voice. Headlines use the extra-bold weight (800) with tight line-height, roughly 1.1 times the font size, and near-zero letter-spacing. Body copy uses regular (400) and medium (500) weights. Small labels and statistics use medium weight. The measured size scale on desktop runs: hero headline about 87px, section headlines 54–68px, card headlines 24–34px, body text 16–20px, small print 12–14px, call-to-action text 22px. Corner radii are generous and pill-like: 15px on small cards, 20–24px on feature chips and panels, 30–33px on primary buttons, 46px on the largest call to action, and 50% on circular icon badges and avatars.

## §2 Header

A slim, transparent header sits over the top of the hero, full width, with generous side padding (about 40px on desktop, 20px on mobile). On the left, the fictional wordmark "mintledger" in lowercase extra-bold letters, about 24px, preceded by a small circular mint badge containing a white leaf-like glyph drawn with inline SVG. On the right, two pill buttons: "Sign in" as a quiet pill filled with black at 7% opacity and ink text, and "Get started" as a solid black pill with white text. Both are 46px tall with a 23px radius and 13px by 18px padding. There is no centre navigation menu or dropdown on desktop. On narrow screens a single round menu button appears at the top right; tapping it opens a small white panel (15px radius, soft shadow) with stacked links, transitioning opacity and vertical position over 200ms with ease. The panel links are the same fictional destinations as the footer plus sign-in. The header does not stick on scroll and does not gain a background or shadow. Its entrance is described in §8A.

## §3 Hero

The hero fills the first viewport on a pale jade background that deepens very slightly toward the bottom edge, with a large, soft, centred placeholder panel behind the text suggesting product imagery: a rounded rectangle (32px radius) filled with a mint-to-jade gradient, labelled `[Hero product video placeholder]`, treated as decorative background so the headline sits on top of it with a soft white glow for legibility. Content is centred in a single column:

1. A small pill badge above the headline reading "New: photo studio backgrounds" in 13px medium text on white at 70% opacity — if this badge feels crowded on mobile, it may be omitted below 413px.
2. The headline, two lines on desktop, extra-bold at about 87px with 98px line-height, centred: "The AI edge for marketplace sellers".
3. One primary call to action directly under the headline: a mint pill, 33px radius, 20px by 57px padding, 22px text reading "Get started", linking to `https://app.mintledger.example/sign-up`.
4. A single line of small print under the button, 14px, black at 60% opacity: "One week free trial · No credit card required".
5. A statistics row pinned near the bottom of the hero (about 50px from the bottom edge), four columns with wide 80px gaps, centred as a group. Each statistic is a large extra-bold count over a small label: "84K+ / Marketplace sellers", "96M+ / Listings managed", "23%+ / Average revenue lift", "18+ / Hours saved weekly". Counts are about 40px; labels about 14px at 60% opacity. This row is hidden entirely below the 1024px breakpoint — it is not stacked, shrunk, or moved.

There is no email input, no secondary button, and no scroll indicator in the hero. The hero placeholder panel auto-plays nothing; it is a static labelled box with a subtle centred play glyph at 40% opacity.

## §4 Three value cards

Directly below the hero, on paper white, three equal cards in a row on desktop (stacked on mobile), each with 50px side padding on desktop (40px by 20px on mobile), centred text, and a circular icon badge above the headline. The cards have no visible border or shadow; separation comes from whitespace and the alternating mist-grey fill on the middle card only.

- Card one, icon: a lightning bolt in clover teal inside a pale jade circle. Headline: "Work faster". Body: "Mintledger streamlines the hours spent on repetitive shop tasks, so sellers can focus on making and sourcing instead of spreadsheets."
- Card two, icon: a sparkle or wand glyph. Headline: "Sell smarter". Body: "Built-in AI tools work with your own shop data to surface practical insights across every listing, photo, and price."
- Card three, icon: a sprout or upward arrow. Headline: "Grow further". Body: "Connect several marketplaces, centralise every shop in one place, and open new sales channels without duplicating work."

Card headlines are about 30px extra-bold; body text is 18px at 70% black opacity with a comfortable 1.5 line-height. Icons are simple inline SVG line glyphs in clover teal; do not use an icon font or external icon set.

## §5 Feature-chip wall

A full-width section on pale jade with a centred two-line headline, extra-bold at about 54–68px: "90+ AI tools built for selling, in one platform". Below the headline, three vertical columns of feature chips scroll continuously in alternating directions on desktop, forming an endless marquee wall beside and beneath the headline; on mobile the same lists become horizontal rows scrolling sideways. Each chip is a white pill (20px radius) with a small clover-teal icon, 16–18px medium text, and a soft black-at-7% border. The fictional feature names, repeated to fill each row, are: "Create listings", "Spreadsheet import", "Bulk edit", "Listing scoring", "Scheduled publishing", "Print-on-demand support", "Active channels", "Media library", "Crop and expand", "Optimise listings", "Edit listings", "Copy listings", "Merge listings", "Attribute scoring", "Scheduled updates", "Listing profiles", "Photo unification", "Mockup generation", "Isolate products", "Cross-channel copy", "Video creation", "Photo backgrounds", "Publish listings", "Multi-channel sync", "Spreadsheet export", "Alt-text generation", and "Enhance photos". Lists are duplicated in the markup so the loop is seamless; duplicate lists are `aria-hidden`. The marquee pauses on hover and is fully static under `prefers-reduced-motion`. Edge fade masks in pale jade soften both ends of each column or row. On mobile the lists scroll horizontally; chips do not wrap into a grid.

## §6 Product tour tabs

A white section containing a three-tab product tour. The tab bar is a centred row of three large text buttons — "Optimise listings", "Photo studio", and "Activate channels" — at about 22–24px, inactive tabs at 50% black opacity, the active tab in full ink with a mint underline pill that slides between tabs. Below the tab bar, a wide video placeholder panel (32px radius, 16:9 aspect ratio, mist-grey to pale-jade gradient) labelled per tab: `[Optimise listings video placeholder]`, `[Photo studio video placeholder]`, and `[Activate channels video placeholder]`, each with a centred play glyph. Under the panel, a one-paragraph description swaps with the tab:

- Optimise listings: "Titles, descriptions, and tags can be improved in bulk or one by one in seconds, lifting listing scores, search ranking, and ultimately sales."
- Photo studio: "Everything needed for beautiful product photos: custom AI backgrounds, sizing for every marketplace and social channel, and one-click enhancement."
- Activate channels: "Connect multiple shops, adapt listings for each channel when copying between them, or open entirely new channels to reach more customers."

A thin progress bar (4px tall, black at 10% track, mint fill) sits under the description and fills over the placeholder's nominal duration; when it completes, the tour auto-advances to the next tab and loops. Clicking a tab switches immediately and restarts the progress bar. Auto-advance pauses while the section is off-screen, while the user hovers the panel, and under `prefers-reduced-motion` (where tabs change only on click). Only one placeholder panel is visible at a time; the others are removed from the accessibility tree.

## §7 Testimonials

A full-width deep pine section with white text. Five fictional five-star reviews rotate in a centred carousel: each review shows a row of five mint stars, a large quote in extra-bold type (about 34–44px on desktop, max width about 985px, centred), and the shop name below in 16px medium text at 80% white opacity. The invented reviews are:

1. "Harbour and Pine" — "Five stars. They keep adding features, support replies within the hour, and it simply does what it promises."
2. "Glasshouse by Marta" — "So easy to use, it made a whole weekend of listing updates take an afternoon. Massively thankful for this tool."
3. "POP Prints Studio" — "The AI tools are fantastic and have saved us countless hours tidying thousands of listings."
4. "Debra Lane Fine Art" — "Honestly the only way I can manage multiple listings in one shop, let alone across several channels."
5. "Tart and Timber Wholesale" — "Where has this been my entire life? I can update products across every platform in seconds."

The carousel auto-advances on a timer (see §8A), with the outgoing review fading and scaling down slightly while the incoming one fades in; neighbouring reviews are not peeked at the edges. Small dot indicators under the quote show position and are clickable. There are no avatar photos; if an avatar is desired, use a circular mint badge with the shop's initials. Keyboard users can move with left and right arrow keys when the carousel is focused.

## §8 Final call to action and footer

A closing section on pale jade, centred: a headline at about 54px extra-bold reading "Try Mintledger today", a row of small marketplace-style icon badges (generic shapes only — a bag, a tag, a box, a camera — in clover teal circles, no real logos), a paragraph reading "Join 84,000+ marketplace sellers already using Mintledger", the same mint pill "Get started" button linking to `https://app.mintledger.example/sign-up`, and the same small print: "One week free trial · No credit card required". A soft upward arrow or rocket glyph may animate beside the headline as described in §8A; it is decorative and `aria-hidden`.

The footer is quiet and small: on the left, "© Mintledger 2026. All rights reserved" in 13px at 60% opacity; on the right, four text links — "Pricing" (`https://mintledger.example/pricing`), "Affiliates" (`https://mintledger.example/affiliates`), "Help centre" (`https://help.mintledger.example/`), and "Privacy policy" (`https://help.mintledger.example/privacy`). A support email, `hello@mintledger.example`, may appear under the copyright line. There are no social icons, no app-store badges, no language selector, and no newsletter field in the footer.

## §8A Motion Table

Rendered capture evidence: desktop 1440×900 recorded 126 raw animation events, 64 started, all 64 genuine; mobile 390×844 recorded 166 raw events, 74 started, all 74 genuine. No consent, loader, spinner, or skeleton artifact was present in either viewport, so none had to be excluded. Zero-duration started events are initial-state sets paired with the 500ms animations below and are not separate motion.

Measured CSS and script evidence reconciled with the capture, in priority order: rendered capture first, then measured stylesheet values, then script literals. Consent, loader, spinner, and skeleton artifacts, if any appeared during capture, are excluded from the genuine counts and are not part of this specification; no consent control was clicked and no banner is replicated.

| Element / trigger | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- |
| Header, on load | Fades in while rising from 25% below its position to rest | 500ms | 200ms | sine ease-out |
| Hero headline, call to action, trial line, and each statistic, on load | Fade in while scaling down from 1.66 to 1 | 500ms | 500ms | sine ease-out |
| Value cards and section headlines, on entering viewport | Fade in while scaling from 0.9 to 1 | 500ms | 0–200ms stagger | sine ease-out |
| Final call-to-action headline, icon row, paragraph, and button, on entering viewport | Fade and scale in, staggered in reading order | 500ms | 200ms, 300ms, 400ms, 500ms | sine ease-out |
| Final call-to-action decorative glyph, on entering viewport | Rises from 50% below while fading in | 500ms | 700ms | sine ease-out |
| Feature-chip columns on desktop, continuous | Vertical marquee translating from 0 to −50% of the duplicated list height, looping seamlessly; direction alternates by column (three columns recorded) | 10000ms per loop | 0ms | linear |
| Feature-chip rows on mobile, continuous | Horizontal marquee translating from 0 to −50% of the duplicated list width, looping seamlessly; direction alternates by row | 20000ms per loop | 0ms | linear |
| Product tour tab switch | Description cross-fades; placeholder panel swaps | 200ms | 0ms | sine ease-in-out |
| Product tour progress bar | Fill grows linearly from empty to full over the placeholder's nominal duration, then auto-advances | matches placeholder duration; not recorded as a fixed value | 0ms | linear |
| Testimonial carousel auto-advance | Timer advances to the next review; layout animates colour and scale | 4000ms interval; 500ms transition | 0ms | sine ease-in-out |
| Buttons, navigation pills, footer links, on hover | Background colour or text colour transitions | 200ms | 0ms | ease |
| Dropdown-style panels, if any are added by the builder | Opacity and vertical transform transition | 200ms | 0ms | ease |
| Decorative arrow/rocket glyph swap in the final section | Vertical slide and fade between glyphs | 200ms | 0ms | sine ease-in-out |
| Scroll-triggered reveals beyond those listed | not recorded | not recorded | not recorded | not recorded |
| Page-load spinner or skeleton | not recorded — none is specified; content renders directly | not recorded | not recorded | not recorded |

Do not invent additional timings. If an interaction is not in this table, it is instant.

## Responsive

Both desktop (1440×900) and mobile (390×844) viewports were captured and rendered; tablet behaviour is breakpoint-inferred as noted. Measured breakpoints cluster at 413px, 767px, 1023px, and 1399px, giving five bands: up to 413px, 413–767px, 767–1023px, 1023–1399px, and above 1399px. Tablet behaviour between 767px and 1023px is breakpoint-inferred from the stylesheet rather than separately observed, and is described as such.

- Above 1399px: hero headline about 87px, statistics row visible with 80px gaps, three value cards in a row, testimonial quote max width about 985px, generous 40px-plus side padding.
- 1023–1399px: hero headline steps down to about 64–76px, statistics row remains visible with tighter gaps, value cards stay in a row with reduced padding, testimonial quote max width about 930px.
- 767–1023px (tablet, breakpoint-inferred): hero headline about 50–54px with a max width near 485px, statistics row hidden, value cards stack or wrap with 60px by 40px padding, product tour panel keeps 16:9, testimonial quote max width about 650px.
- 413–767px: hero headline about 44–50px, statistics row hidden, value cards stacked with 40px by 20px padding, tab bar wraps or scrolls horizontally, testimonial quote max width about 390px, call-to-action text 16–18px with 30–31px radius.
- Up to 413px: hero headline about 44px with 20px side margins, single-column everything, header pills shrink, feature chips keep marquee-scrolling horizontally, footer links wrap under the copyright line.

The hero statistics row is display-none below the large breakpoint in the measured stylesheet; replicate that exactly rather than reflowing it. No horizontal page scroll is allowed at any width; the marquee rows are clipped by their section.

## What does not exist

- No pricing table, plan comparison, or checkout flow.
- No sign-up or sign-in form; both buttons are placeholder links only.
- No dashboard, listing editor, or any logged-in product UI.
- No blog, resources, or content hub; no secondary pages of any kind.
- No centre navigation menu, dropdowns, or mega-menu on desktop; only the small mobile menu panel in §2.
- No cookie banner, consent bar, privacy pop-up, or tracking notice.
- No newsletter field, chat widget, support bubble, or exit-intent modal.
- No real marketplace logos, payment badges, app-store badges, or social icons.
- No search box, filters, product grid, or shopping cart — this page sells software, not goods.
- No FAQ accordion, comparison table, or feature matrix beyond the chip wall and tab tour.
- No dark-mode toggle; the pine testimonial section is the only dark area.

## Build

Build a single static page (one HTML file with embedded CSS and a small script, or a single component in any framework) implementing §§2–8 in order. Use semantic landmarks: `header`, `main` with one `section` per numbered block, and `footer`. Draw all icons as inline SVG. Implement the marquee by duplicating each chip list in markup and animating the track from 0 to −50% — vertically on desktop, horizontally on mobile — with the durations in §8A. Implement the product tour and testimonial carousel with the timers and transitions in §8A, pausing off-screen via `IntersectionObserver`. Entrance animations trigger once, on load for the header and hero and on first entering the viewport for lower sections; elements must be fully visible if scripting fails, so set initial hidden states from script rather than from CSS alone. Placeholder media are gradient panels with centred labels and `role="img"` plus an `aria-label`. All links use the `.example` addresses given; there are no other external references, fonts, or assets to load.

## Verify

- The page opens directly on the hero with no banner, modal, or gate.
- Header shows the fictional wordmark and exactly two pills; no menu exists at any width.
- Hero headline, mint call to action, trial small print, and four statistics match §3; statistics disappear below 1024px.
- Three value cards match §4 copy and stack on mobile.
- Chip wall shows three endlessly scrolling columns on desktop and horizontal rows on mobile with the §5 feature names, pausing on hover and static under reduced motion.
- Product tour tabs switch description and placeholder label, progress bar fills and auto-advances, and clicking a tab restarts it.
- Testimonial carousel cycles all five invented reviews with five mint stars each, dots, and keyboard support.
- Final call to action and footer match §8, with only `.example` links.
- Motion timings match §8A; nothing animates that is marked not recorded.
- Only the seven §1 colours appear; type is a single humanist geometric sans throughout.
- No real brand, person, shop, logo, or external URL appears anywhere on the page.
