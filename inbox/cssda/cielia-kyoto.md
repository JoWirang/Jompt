---
title: Auralis Homes — New Condominiums and Houses Portal
sourceUrl: https://cielia.com
siteType: Real Estate
author: tole
tags: real estate, property portal, condominiums, serif, carousel
---

# Auralis Homes — New Condominiums and Houses Portal

## Role

You are a front-end developer building a faithful, self-contained recreation of a Japanese residential developer's corporate homepage: a calm, editorial property portal for new condominiums and detached houses, organised around a brand philosophy of four kinds of living. All brand names, people, property names, and copy in your build must be fictional, as specified below; the structure, layout rhythm, palette, typography character, and motion behaviour should match this specification closely.

## Goal

Produce one long scrolling homepage that (1) presents a rotating full-width hero of three brand panels, (2) lets visitors search properties by region and prefecture-style area, (3) lists newly released properties, (4) showcases short brand films, (5) runs a pickup carousel of campaigns and featured content, and (6) closes with a news list and a deep sitemap footer. The tone is quiet, trustworthy, and print-like: generous white space, hairline rules, small English eyebrow labels paired with larger serif headlines, and deep navy as the single dominant brand colour.

## Rules

- Fictional content only: the developer is "Auralis Homes"; never use any real company, brand, property, or place-branding names from the reference.
- Media are labelled placeholder boxes (for example `[Placeholder: hero photograph — residents in a sunlit living room]`), never hot-linked images.
- Links and emails use `.example` addresses only, for example `https://auralis-homes.example/properties` and `hello@auralis-homes.example`.
- No cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- Honest evidence note: live rendered-motion verification was completed with a CDP capture at 1440×900 and 390×844 (317 genuine started events on desktop, 116 on mobile, excluding canceled events; no loader/spinner/consent artifacts). Timings in §8A marked CDP-measured come from that capture; stylesheet/script-literal rows are labelled as such, and anything not measured is explicitly marked "not recorded". Do not invent millisecond values.
- Keep the page usable with JavaScript disabled for the static content; carousels degrade to a horizontally scrollable row.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven values for brand colour; neutrals may be derived by opacity):

- Paper white `#fff` — page background and card surfaces.
- Deep brand navy `#0b318f` — primary brand colour: header accents, buttons, links, section markers, footer ground accents. This is by far the most-used colour after white.
- Warm dark brown `#403735` — headline and body ink with a warm cast.
- Mid grey `#c7c7c7` — hairline rules, borders, disabled states.
- Charcoal `#323237` — secondary text and footer ink.
- Warm ivory `#fbf5ef` — tinted section backgrounds (film and pickup areas).
- Antique bronze `#8d6338` — sparing award/heritage accents and small ornaments.

Typography character (no proprietary font names): display headlines use an elegant old-style Latin serif paired with a Japanese mincho-style serif for large headlines — high contrast, calm, bookish. Eyebrow labels and numerals use the same Latin serif in letterspaced small caps. Body copy, navigation, and property metadata use a clean Japanese gothic-style sans-serif at a modest size with generous line-height. Headlines are large and light in weight; nothing is bold-condensed or techno.

## §2 Header and global navigation

A slim white header: fictional wordmark at left, primary navigation at right with items "Find a Property", "About Auralis", "Four Ways of Living", "Designing Daily Life", and "Owners' Club", plus a "Menu" button that opens a full-screen overlay. The overlay menu lists the same sections with sub-items (history timeline, brand concept, craftsmanship, quality control, all-electric homes, sustainability, design selection, owner support) and a footer row of utility links (club terms, site terms, privacy, FAQ). Navigation text is small sans-serif; section names in the overlay pair a serif headline with a small English eyebrow. The header stays visually quiet — white ground, hairline bottom rule, navy only on hover/active states.

## §3 Hero — three rotating brand panels

Directly under the header, a full-bleed hero rotates through three panels, each combining a large photographic placeholder area with a text block: (1) the brand panel — wordmark, slogan "Designing the Shape of Happiness", and a call-to-action button; (2) the concept panel — a serif statement about designing everyday life with a supporting photograph; (3) an awards panel — a laurel-style placeholder noting consecutive design-award wins. Panels crossfade as a set: CDP capture measured slide opacity transitions of 2500 ms ease on both viewports (see §8A); the rotation interval itself was not recorded, so mark any interval you choose as a build choice, not a measured fact. A small scroll/swipe hint may sit at the hero's lower edge (see §8A for its measured sway).

## §4 Property search by region

First content section, headed "Find a Property" with a serif headline, small English eyebrow, and one line of description. Below, a region selector: a row/grid of region names (fictionalised equivalents such as "Kansai Area", "Tokai Area", "Capital Area", "Tohoku Area", "Hokuriku Area", "Shikoku Area", "Kyushu Area" — generic region words are fine) and, per region, a list of prefecture-style area links (use invented area labels such as "North Bay", "Old Capital", "Lake District" — generic geography words only, no real project names). Selecting a region highlights it in navy and reveals its area links; the interaction timing follows the standard 400 ms ease family in §8A. Include a secondary link to a resale/brokerage site as a plain text link.

## §5 New arrivals

A section headed "New Properties" listing freshly released developments as cards. Each card: photographic placeholder, property name (fictional, e.g. "Auralis North Terrace"), location line, nearest-station/access line, and a "Visit property site" link with a small arrow. Cards sit in a clean grid on desktop with hairline separators rather than heavy shadows; metadata is small sans-serif, property names serif. The list is data-driven in spirit — render at least six fictional cards so the grid rhythm reads correctly.

## §6 Brand films

On the warm ivory ground, a section headed "New Brand Films" with a short description. Two film entries side by side: a 16:9 thumbnail placeholder with a centred play button, a caption naming the film (fictional titles such as "The Shape of Happiness — Welcome" and "The Shape of Happiness — Found"), a "15 seconds" duration note, and a "Play film" affordance. The play button carries the measured ripple halo animation described in §8A. Clicking would open a video player; in this build, clicking shows a labelled placeholder player box — no real video, no autoplay, no sound.

## §7 Pickup carousel and news

Pickup: a section headed "Pickup" introducing featured content and campaigns, implemented as a carousel with Prev/Next controls and a row of thumbnail cards (anniversary event for owners, brokerage service, sustainability initiative, water/heritage story — all fictionalised). Cards advance one step per control click; CDP capture measured carousel track transform transitions of 1000 ms ease (see §8A), so use that for the slide movement.

News: a section headed "News" with a dated list. Each row: date, category label (What's New / Campaign / Press Release), and a headline, separated by hairlines. At least three fictional rows. Dates in `YYYY.MM.DD` format.

Footer: a deep sitemap mirroring the overlay menu (Find a Property, About, the four ways of living with sub-links, Designing Daily Life, Owners' Club), utility links, and a copyright line for the fictional developer. Small text, multi-column on desktop, accordion-like stacking on mobile.

## §8A Motion Table

Evidence priority used here: CDP rendered capture first (1440×900 desktop: 317 genuine started events; 390×844 mobile: 116 genuine started events; canceled events excluded, no loader/spinner/consent artifacts), then measured stylesheet values, then script literals. Rows are labelled by evidence source; unobserved behaviour stays "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Carousel rotation / advance | Hero/carousel slides | Opacity crossfade of incoming/outgoing slides | 2500 ms | ease | CDP-measured, both viewports (30 desktop / 26 mobile events) |
| Carousel advance | Carousel track | Horizontal transform slide | 1000 ms | ease | CDP-measured, both viewports (21 desktop / 18 mobile events) |
| Menu overlay open | Overlay menu items | Opacity + transform entrance, staggered per item | 400 ms each, delays 150–1350 ms in 150 ms steps | ease | CDP-measured, both viewports (9 items, identical stagger) |
| Hover / state change | Navigation links | Opacity fade | 400 ms (a few partial readings ≈321–400 ms) | ease | CDP-measured (dominant desktop event) |
| Hover / state change | Links, buttons, cards (opacity) | Opacity fade | 400 ms | ease | Measured stylesheet (most frequent transition); confirmed by CDP |
| Hover / state change | Sliding panels, arrows (transform) | Translate/slide | 400 ms | ease | Measured stylesheet |
| Hover / state change | Generic interactive elements (all) | Combined property change | 400 ms | ease | Measured stylesheet |
| Hover / state change | Small controls, menu bars, links | Opacity, transform, background-colour, top/bottom/margin-top shifts | 200 ms | ease | CDP-measured, both viewports; also measured stylesheet |
| Hover | Micro controls | Fast feedback | 100 ms | ease | Measured stylesheet |
| Idle loop | Film play-button halo | Ripple: scale 1.2 → 1.5 while fading out, centred | 2400 ms, infinite | cubic-bezier(0.075, 0.82, 0.165, 1) | Measured stylesheet keyframes (not observed firing in CDP capture) |
| Idle loop | Swipe/scroll hint | Sway translateX 7.5% → −7.5%, alternating | 1000 ms, infinite alternate | linear | Measured stylesheet keyframes (not observed firing in CDP capture) |
| Carousel / hero sequencing | Hero panels, pickup carousel | Rotation interval between advances | not recorded (slide crossfade 2500 ms and track slide 1000 ms are CDP-measured above; script literals 3600/2000/1600/1200 ms also present, assignment not recorded) | not recorded | CDP for transitions; interval unobserved |
| Scroll reveal | Section entrances | Fade/rise on scroll | not recorded | not recorded | No distinct scroll-reveal timing isolated in CDP capture — implement subtly or omit; do not claim a value |
| Menu overlay close | Full-screen menu | Fade/slide out | not recorded (open stagger is CDP-measured above: 400 ms ease, 150–1350 ms delays) | not recorded | Close not isolated in capture |

House motion character: everything is slow, soft, and ease-based; 400 ms ease is the default heartbeat, 200 ms for small controls, and carousels move much slower (1000 ms track, 2500 ms crossfade). No bounce, no spring overshoot in measured values, no parallax claims.

## Responsive

Breakpoints measured in the stylesheet cluster around 1500, 1200, 1024, 768, and 600 px (max-width steps at 1499, 1199, 1023, 767, 599). Desktop (1440×900): multi-column grids, overlay menu, hero text beside/over photography. Mobile (390×844): single column, hero stacks text over image, region selector becomes a compact list, property cards stack full-width, film entries stack, pickup carousel shows one card with Prev/Next, footer sitemap collapses to stacked groups. Touch targets stay generous; hover-only effects must not gate content on touch.

## What does not exist

- No cookie/consent banner, popup, or modal marketing overlay.
- No pricing tables, mortgage calculator, or e-commerce checkout on the homepage.
- No login form (owners' club is a link, not an embedded form).
- No dark mode, no language switcher in the header, no chat widget.
- No real photography, video, logos, or copy from the reference — placeholders and fictional text only.

## Build

Single-page static build (semantic HTML, one stylesheet, small vanilla script for menu overlay, region selector, hero rotation, and pickup carousel). Use CSS custom properties for the seven palette values. Serif display stack with a Japanese mincho character fallback; gothic sans for UI text. Placeholder boxes are bordered, labelled, and sized to the intended media aspect ratios. All links point to `.example` destinations. Respect `prefers-reduced-motion` by disabling the ripple and sway loops and shortening fades.

## Verify

- Header, hero (3 panels), search, new arrivals, films, pickup carousel, news, and sitemap footer all present in order.
- Only the seven measured hex values used for brand colour; navy `#0b318f` dominates accents on white/ivory.
- Motion matches §8A: 400 ms ease default, 200 ms small controls, 2500 ms carousel crossfade, 1000 ms carousel track slide, menu items staggered 150–1350 ms, 2400 ms ripple, 1000 ms sway; no invented timings presented as measured.
- No real brand/property names anywhere; fictional developer throughout; `.example` links only.
- Layout holds at 1440×900 and 390×844 with no horizontal scroll; carousel and menu operable by keyboard.
- No cookie banner or popup appears at any point.
