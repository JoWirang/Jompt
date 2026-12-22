---
title: Feedtile Photo Embed
sourceUrl: https://getserva.com/
siteType: SaaS & Product
author: tole
tags: photo-feed, embed-widget, saas-landing, pricing, faq
---

# Feedtile Photo Embed

## Role

You are a front-end builder recreating a cheerful one-page marketing site for a fictional embeddable photo-feed widget. Build it as a single self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the pricing toggle, the FAQ accordion, scroll reveals, and the looping badge strip. Everything on the page is fictional: the brand, the product name, the prices, the feature limits, the article titles, and all copy below are invented for this replica and must be used as written rather than replaced with any real-world names.

## Goal

The page sells one simple idea: a site owner can drop a live grid of their recent social photos into any website in about a minute, with no coding and no wrestling with a platform API. The visitor should understand the offer in the hero, see how little installation involves, compare a free plan against a paid plan, skim two short guides, optionally join a launch mailing list, look at a dark live-demo band, and finish with a long FAQ that removes every remaining objection. The mood is bright, friendly, and slightly playful — soft pastel section bands, black hairline borders, rounded cards, drifting cloud shapes in the hero, and small photo tiles that tilt and change tint as they move.

## Rules

- Use only the fictional brand name Feedtile and the fictional copy supplied in this specification. Do not introduce any real company, product, platform, publication, or person names anywhere in the page, its metadata, alt text, or comments.
- Colours: use only the seven measured hex values listed in §1, plus plain black and plain white described in words. Do not invent additional hex values; tints and shadows should be derived from black or white at low opacity.
- Type: describe and choose type by character only — a rounded, geometric, slightly quirky display sans for headings and a clean neutral humanist sans for body text. Do not name or load any proprietary typeface; system or openly licensed equivalents with the same character are fine.
- All links and email addresses must use the `.example` domain (for example `hello@feedtile.example` or `https://feedtile.example/pricing`). Never link to a real site.
- Media: every photograph, logo, screenshot, and badge is a labelled placeholder box — a rounded rectangle with a soft pastel fill, a thin black outline, and a short centred label such as "Photo tile placeholder" or "Guide cover placeholder". Do not hotlink or generate real imagery.
- Do not build any cookie banner, consent bar, privacy pop-up, or similar overlay. None exists in this replica.
- Keep the page honest and static: the email form, sign-in, and get-started buttons are visual only and must not submit anywhere; clicking them may show a small inline "demo only" note.
- Motion must follow §8A exactly. Where a duration is given in milliseconds, use that duration; where the table says "not recorded", do not invent a timing — either omit the animation or use an instant state change.
- Respect `prefers-reduced-motion`: disable the cloud drift, the badge marquee, and the scroll reveals, and show all content immediately.
- Accessibility: visible focus outlines, sufficient contrast on pastel bands (black text on pastel), accordion buttons with `aria-expanded`, a pricing toggle operable by keyboard, and alt-style labels on every placeholder box via `role="img"` and `aria-label`.

# Replica Specification

## §1 Palette and type

Measured palette (seven hex values, the complete set allowed):

- Warm off-white page background: `#faf9f5`
- Pale lemon accent (primary buttons, highlights): `#fcfda8`
- Soft lilac (pricing band and plan cards): `#e6d4fa`
- Paler lilac wash (newsletter band, footer): `#f6edff`
- Lilac tint for photo tiles and chips: `#eee2fb`
- Near-black for the dark demo band: `#181818`
- Coral accent, used sparingly for small marks and the savings badge: `#ff6a57`

Plain black is the ink colour for text, hairline borders, and outlines; plain white fills cards that sit on pastel bands. Section bands alternate off-white, lilac, off-white, pale lilac, near-black, then off-white again, each separated by a 1px black top border. Buttons are pill-shaped with a black outline; the primary button is pale lemon, the secondary is white or transparent, and on hover a soft black outline ring appears around the button rather than a colour change.

Type character: headings use a rounded geometric display sans, semibold, tight line-height (about 0.95–1.05) and slightly tight letter-spacing. The hero headline is very large — roughly 4rem on desktop, stepping down through about 3.5rem, 3rem, and 2.5rem at narrower widths. Section headings sit around 2.5–3rem; card titles around 1.5–1.75rem. Body text is a neutral humanist sans at 1rem with 1.5 line-height and letter-spacing around -0.01em; supporting text is 1.125–1.25rem; small print and feature lists are 0.875rem. Eyebrow labels and badges are small, semibold, and letter-spaced. Corner radii are generous: about 0.75rem on cards, 0.5rem on tiles and inputs, and fully round (2rem or 100px) on pills and badges.

Layout: a centred content column with generous side padding, wide enough for two pricing cards side by side on desktop. Vertical rhythm is roomy — large top and bottom padding per section, with heading blocks centred for pricing, resources, newsletter, demo, and FAQ, while the hero and installation sections mix centred text with visual elements below or beside it.

## §2 Header navigation

A slim top bar on the off-white background with a black hairline underneath. Left: a small square logo placeholder labelled "Feedtile logo placeholder" beside the wordmark "Feedtile" in the display sans. Centre or right: three text links — "Pricing", "Resources", "Demo" — each scrolling smoothly to its section. Far right: a quiet "Log in" text link and a pale-lemon pill button "Get started". On narrow screens the links collapse behind a simple menu button that toggles a stacked list; the logo and get-started button remain visible. The bar is not sticky in any dramatic way — if it sticks, it does so plainly with no shadow change (any scroll-triggered header change is not recorded, so keep it static).

## §3 Hero with drifting clouds and photo tiles

The hero sits on off-white with two layers of soft cloud shapes — large, pale, rounded blob silhouettes rendered as placeholder shapes — drifting very slowly up and down behind and below the copy (see §8A for the two different drift periods). Centred copy: a small pill badge reading "Drop-in photo feed", then the headline "Your latest photos, on any website" in the display sans at the largest size, then one supporting sentence: "Showcase your newest posts in a tidy grid that updates itself. No coding, no API headaches, no heavy scripts." Below, two pill buttons side by side: pale-lemon "Get started for free" and white "See the demo".

Under the buttons, a row or shallow arc of six small photo-tile placeholders in the lilac tint, each a rounded square labelled "Photo tile placeholder", slightly rotated at alternating angles like pinned snapshots. These tiles are the page's signature motion element: they transition transform and background colour over 750ms with an ease curve when their state changes (for example on hover they straighten, lift a little, and deepen in tint). Keep the movement gentle; the tiles never spin, bounce, or leave the hero.

Hero copy and tiles fade in on load in a quick staggered cascade (200ms per element, 20ms stagger, starting after a 300ms delay, linear) rather than sliding or scaling.

## §4 One-minute installation

An off-white section with a black top border. Centred heading: "Installed in about a minute, literally". A short paragraph explains the three steps in plain language, presented as three numbered cards in a row on desktop (stacking on mobile): "1 — Connect your photo account", "2 — Copy one small snippet", "3 — Paste it where the grid should live". Each card is white with a black hairline border, 0.75rem radius, a large display-sans numeral, a title, and one sentence. Under the cards, the same button pair as the hero repeats: "Get started for free" and "See the demo". A wide, low placeholder panel labelled "Installation walkthrough placeholder" may sit beneath the buttons to suggest a product screenshot; it is a static box with no playback controls.

## §5 Pricing with billing toggle

A soft-lilac band (`#e6d4fa`) with a black top border. Centred heading "Pricing", then a pill-shaped toggle with two options, "Yearly — save 30%" and "Monthly", the yearly option selected by default and marked with a small coral savings badge. Two plan cards sit side by side on the lilac band; each card is also lilac-toned with a black border and 0.75rem radius, so separation comes from the border and inner white feature area rather than contrast.

Card one, "Starter": tagline "For small sites and side projects", price "$0 /mo", sub-line "Free forever", a white pill button "Get started", then a feature list with small check marks: "Unlimited sites", "2,000 views per month", "9 photos per feed", "1 feed", "Syncs every 24 hours", "Small Feedtile badge on hover", "Email support".

Card two, "Studio": tagline "White-label and unlimited", price "$6.40 /mo" with sub-line "Billed yearly" when the yearly toggle is active, switching to "$8.90 /mo" with sub-line "Billed monthly" when monthly is chosen. Button "Get started", features: "Unlimited sites", "Unlimited views", "Unlimited photos", "Unlimited feeds", "Syncs every 60 minutes", "No badge, fully white-label", "Priority support".

Toggling updates only the Studio price and sub-line (and the toggle's selected state); the Starter card never changes. The price swap itself has no recorded animation — change the text instantly. Feature rows use a small check icon placeholder; any unavailable feature would be shown muted with a dash, though both fictional plans list everything as included.

## §6 Resources

An off-white section, heading "Resources", sub-line "Short guides, tips, and walkthroughs". Two article cards side by side. Each card: a wide cover placeholder labelled "Guide cover placeholder", a title in the display sans, one sentence of summary, and a "Read more" text link with a small arrow. Fictional articles: "Placing the embed snippet without breaking your layout" — "Where the snippet can safely go, and how to keep the grid responsive inside any column." And: "Creating your first feed in under a minute" — "Connect an account, pick a grid size, and publish — the whole flow, start to finish." Card images have a subtle outline treatment: on hover a soft dark outline ring fades in around the cover over 250ms with a standard ease curve; the card itself does not lift or scale (any card lift is not recorded).

## §7 Newsletter band

A pale-lilac wash band (`#f6edff`). Centred heading "Hear about new features first", one sentence: "One short email when something meaningful ships. No spam, unsubscribe anytime." Below, a single row: an email input with placeholder "Email address" and a pale-lemon pill button "Subscribe". Submitting (demo only) swaps the form for a thank-you line: "Thank you — keep an eye on your inbox." A brief "Loading…" state may appear on the button, but its timing is not recorded, so keep it instant or omit it. The input has a 0.5rem radius, black border, and a visible focus ring.

## §8 Dark demo band

A near-black band (`#181818`) with white text — the page's one dark moment. Centred heading "See it in action", sub-line "This grid refreshes itself every hour. No manual updates, ever." Below, a large white or lilac-tinted placeholder panel labelled "Live feed demo placeholder" containing a neat 3×2 grid of photo-tile placeholders. Under the panel, a pale-lemon pill button "Get started for free". The tiles inside the demo are static; do not animate them beyond the section's standard scroll reveal.

## §9 Frequently asked questions

An off-white section, heading "Frequently asked questions". A single column of accordion rows, each separated by a black hairline top border, with the question in semibold display sans on the left and a small chevron icon on the right. The first answer is open on load; opening a row closes any other. The answer height animates over 300ms with an ease curve, and the chevron rotates 180 degrees over 200ms. Fifteen fictional questions, answered in one or two plain sentences each:

1. "What is Feedtile?" — a lightweight widget that embeds a photo feed into any website without slowing it down.
2. "How does the embed work?" — connect an account, copy the snippet, paste it in; updates happen automatically.
3. "Do I need to manage API tokens?" — no; Feedtile handles the platform connection internally.
4. "Will it slow my site down?" — no heavy scripts; the grid loads lazily and stays out of the way.
5. "Which site builders are supported?" — any builder or hand-written page that allows a custom HTML block.
6. "Is there a free plan?" — yes, free forever, no card required.
7. "What happens if I pass the free view limit?" — the grid pauses updates and shows a small notice until the next reset or an upgrade.
8. "What does Studio add?" — faster syncing, no limits, and removal of the hover badge.
9. "How often does the grid refresh?" — daily on Starter, hourly on Studio.
10. "Do I need a credit card to start?" — no.
11. "Can I cancel anytime?" — yes, from the dashboard, keeping access until the period ends.
12. "What if the photo platform changes its API?" — Feedtile absorbs the change; your snippet keeps working.
13. "Is visitor data collected?" — no personal data about your visitors is stored.
14. "Can I run several feeds?" — yes, Studio allows unlimited feeds; Starter includes one.
15. "Who is Feedtile for?" — designers, developers, and site owners who want a clean photo grid without maintenance.

## §10 Badge marquee and footer

Above or within the footer area, a single-row marquee strip of small badge placeholders labelled "Directory badge placeholder", scrolling horizontally in a seamless linear loop. The loop duration is computed from the strip width at a constant speed (about 45 pixels per second); in the measured capture one loop took roughly 26,233ms at desktop width — implement it as width-dependent so the speed, not the duration, stays constant, and pause it under reduced-motion. The strip duplicates its content so the loop has no visible seam.

The footer sits on the pale-lilac wash with a black top border: logo placeholder and wordmark on the left, a line "© 2026 Feedtile. All rights reserved.", a credit line "Designed by Studio Northlight" (fictional), and two text links, "Privacy" and "Terms", pointing to `.example` addresses. Contact email `hello@feedtile.example` may appear here. Nothing else — no social icon row is recorded, so do not invent one.

## §8A Motion Table

Reconciled from rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero text and tiles | Opacity 0 → 1, staggered cascade after a short delay | 200ms per element, 20ms stagger, 300ms initial delay | Linear |
| Scroll into view | Each section's text elements | Opacity 0 → 1 staggered as the section enters; fades back out when scrolled away upward | 200ms per element, 20ms stagger in; 150ms, 10ms stagger out | Linear |
| Continuous | Front cloud layer | Gentle vertical drift, -1.5% → +1.5% → -1.5%, infinite | 8000ms per cycle | Ease-in-out |
| Continuous | Back cloud layer | Same vertical drift, slower, infinite | 12000ms per cycle | Ease-in-out |
| Hover / state change | Hero photo tiles | Transform (straighten/lift) and background-colour change | 750ms | Ease |
| Click | FAQ question row | Answer height expands/collapses; only one open at a time | 300ms | Ease |
| Click | FAQ chevron icon | Rotates 180 degrees | 200ms | Ease |
| Hover | Guide cover image | Soft outline ring fades in | 250ms | Standard ease curve |
| Hover | Pill buttons | Outline ring appears around button | Not recorded — instant or omit | — |
| Continuous | Badge marquee strip | Horizontal translate to -50%, seamless loop, constant ~45px/s speed | Width-dependent; ≈26233ms measured at desktop width | Linear |
| Click | Pricing billing toggle | Studio price and sub-line text swap | Not recorded — instant | — |
| Click | Anchor nav links | Smooth scroll to section | Not recorded (browser-native smooth behaviour) | — |
| Load | Page-loader line animation | Decorative lines scale in, then loader fades | Not replicated — omit any loader entirely | — |
| Hover | Pricing cards, article cards, footer links | Any lift, scale, or colour shift | Not recorded — keep static | — |

Notes: the cloud drift, marquee, tile transitions, and chevron rotation were all observed rendering at both desktop and mobile widths with the durations above. The staggered fade reveals come from script literals consistent with the rendered page; elements are never translated or scaled during reveals, only faded. No parallax, pinning, scroll-jacking, cursor follower, or page-transition effect was observed.

## Responsive

Measured breakpoints: 991px, 767px, and 479px (max-width), with a min-width step at 768px. Desktop layout was captured at 1440×900 and mobile at 390×844; both rendered the same sections, cloud drift, marquee, tile transitions, and FAQ behaviour, so the design is genuinely responsive rather than desktop-only. Tablet behaviour between those widths is breakpoint-inferred from the stylesheet, not directly captured: expect the two pricing cards and two article cards to stack into one column at or below 991px, the three installation cards to stack at or below 767px, headline sizes to step down through the recorded sizes, and the nav links to collapse behind a menu button on narrow screens. At 390px wide, buttons remain pill-shaped and may stack full-width, the hero tiles shrink but stay in a row or wrap to two rows, the newsletter input and button stack vertically, and FAQ rows keep the chevron at the right edge. Nothing may overflow horizontally; the marquee strip is clipped by its container at every width.

## What does not exist

- No cookie banner, consent bar, or privacy pop-up of any kind.
- No page loader or intro gate in the replica, even though decorative loader lines exist in the source; content is visible immediately (subject only to the fade reveals).
- No real photographs, logos, screenshots, badges, or social icons — labelled placeholders only.
- No sign-up flow, dashboard, checkout, or working form submission; every call to action is visual only.
- No blog index, article pages, or additional routes — one page, with anchor scrolling only.
- No dark-mode toggle, language switcher, search, chat widget, or back-to-top button.
- No video, audio, carousel, slider, or testimonial section.
- No pricing comparison table beyond the two cards, and no third plan.
- No invented motion: anything marked not recorded in §8A stays static or instant.

## Build

Build one page with semantic landmarks: header/nav, main with one section per §3–§9, and a footer containing the marquee strip. Use CSS custom properties for the seven palette hex values plus black and white. Implement the cloud layers as absolutely positioned rounded placeholder shapes behind the hero copy, animated with the two drift keyframes from §8A. Implement reveals with an intersection observer that adds a visible class; elements start at opacity 0 only when JavaScript is running, so no-JS visitors still see everything. The FAQ accordion measures each answer's natural height and animates to it over 300ms, closing siblings. The pricing toggle is two buttons with `aria-pressed`, swapping the Studio price text instantly. The marquee duplicates its badge list once, translates the track to -50% linearly, and sets its duration from measured track width divided by 45 pixels per second, recomputed on resize. All placeholder boxes share one component style: pastel fill, black hairline border, radius, centred small label. Keep total JavaScript small and dependency-free.

## Verify

- Header block present with fictional title, exact sourceUrl, canonical site type, author, and five tags.
- Brand check: the only product name anywhere is Feedtile; no real company, platform, or publication names appear outside the sourceUrl line.
- Colour check: search the built page for hex values — only the seven §1 values may appear; everything else is black, white, or opacity-derived.
- Link check: every href and email uses the `.example` domain.
- Motion check: cloud cycles at 8000ms and 12000ms, tiles at 750ms, FAQ height at 300ms, chevron at 200ms, reveals at 200ms with 20ms stagger, marquee speed constant at about 45px/s; nothing marked not recorded has been given an invented duration.
- Interaction check: pricing toggle swaps only the Studio price; FAQ keeps one answer open with the first open on load; nav anchors smooth-scroll; form and buttons submit nothing.
- Responsive check: at 1440px, 991px, 767px, 479px, and 390px widths there is no horizontal overflow, cards stack as described, and the marquee stays clipped.
- Reduced-motion check: with `prefers-reduced-motion`, clouds, marquee, and reveals are disabled and all content is visible.
- Absence check: no cookie or consent UI, no loader, no real imagery, no extra sections.
