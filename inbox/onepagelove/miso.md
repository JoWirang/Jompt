---
title: Velaire — Travel Booked by Text
sourceUrl: https://miso.com
siteType: Landing Page
author: tole
tags: travel, concierge, video hero, minimal, serif
---

# Velaire — Travel Booked by Text

## Role

You are a front-end builder recreating a single-page landing site for a fictional premium travel concierge. Work only from this specification. Every brand name, person, product, place, price, and line of copy in this document is invented for the build; use the fictional copy given here rather than substituting real-world names. Media is represented by clearly labelled placeholder boxes and placeholder video areas, never by copied imagery.

## Goal

Build one quiet, confident page that sells a simple idea: a traveller sends a text message, and a dedicated team books the flights and hotels. The page has exactly two movements. First, a full-viewport video hero with almost no visible text and one small pill-shaped call to action fixed at the top right. Second, a single narrow column of editorial serif text — one statement headline, four short benefit articles separated by hairlines, a tiny looping icon, and a small underlined footer. Nothing else competes for attention. The restraint is the design: white space, near-black ink, and typography carry the whole page.

## Rules

- One page, two sections, in this order: video hero, then the text column with its footer inside it. Do not add pricing tables, testimonials, logos, forms, menus, cards, or extra sections.
- The only persistent interactive element is the pill call to action. It stays fixed at the top right while the visitor scrolls.
- All copy is fictional and supplied below. Contact-style links, if any are needed, use the `.example` domain only, for example `hello@velaire.example`.
- Media areas are labelled placeholder boxes describing what would play there. Do not hotlink or imitate real photography or footage.
- Never build a cookie banner, consent dialog, newsletter popup, chat widget, or any overlay of that kind.
- Colours come only from the measured palette in §1. Do not introduce accent hues; the page is monochrome with a metallic grey gradient reserved for the call-to-action pill.
- Type is described by character, not by named typeface: a traditional transitional serif for all reading text, and a neutral grotesque sans only where small interface chrome needs it.
- Motion values come only from the measured table in §8A. Where a duration is marked not recorded, do not invent one; either omit the animation or keep it instantaneous.
- Respect reduced-motion preferences: the fixed blur veil described below loses its backdrop blur under that preference, and looping placeholder motion should pause.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Page white `#fff` — the background of both sections and of the mobile top fade band.
- Ink `#111` — primary text colour for interface chrome, the loading spinner arc, and the focus outline of the pill.
- Soft ink `#161616` — the colour of the serif reading column and the footer.
- Hairline `#e9e9e9` — the one-pixel rules between the four benefit articles.
- Mid grey `#818181` — muted secondary text where a quieter tone is needed.
- Card wash `#f7f7f7` — a barely-there grey reserved for any raised surface; in practice the page stays flat white and this tone is almost invisible.
- Metal grey `#9ea2aa` — the mid tone of the vertical metallic gradient that fills the call-to-action pill when it is rendered without its animated surface, running from near-white at the top through this grey to a near-black band low on the pill, like brushed chrome.

No other hex values are permitted. Shadows are soft, neutral, and translucent black; describe them in words rather than adding new colour values. Body copy in the reading column sits at 75 percent opacity over white, which produces its muted tone without a separate colour.

Typography. The reading column and footer use a traditional transitional serif — bracketed serifs, moderate stroke contrast, the character of a classic book face — at regular weight throughout; nothing is bold anywhere on the page. The statement headline is 28px on desktop with a line height of 1.18. Benefit headings are 18px with a line height of 1.3. Benefit paragraphs are 16px with a line height of 1.45. Footer text is 12px with a line height of 1.5, underlined with a 3px underline offset. Letter spacing is normal everywhere; margins on headings and paragraphs are zero, with spacing supplied by the layout instead. Small interface chrome, if it ever becomes visible, uses a neutral grotesque sans. The hero carries its headline and summary only as visually hidden text for assistive technology, so the visible hero is pure moving image plus the pill.

## §2 Fixed pill call to action

A single pill-shaped button labelled "Join" (the label may be visually hidden behind its metallic surface, but it must exist for assistive technology) is fixed at the top right of the viewport. On desktop it sits 28px from the top and 40px from the right, respecting device safe-area insets, and measures 98 by 39px. Its face is the metallic chrome gradient described in §1, fully rounded, with a soft inner highlight along the top edge and a soft inner shadow along the bottom, giving a liquid-metal lozenge. An inner pseudo-surface, 87 by 30px and centred, carries the drop shadow: when the pill is in its resting hero state the shadow is effectively transparent; once the visitor has scrolled and the pill is pinned over the text column, a soft neutral shadow fades in beneath it. That shadow change is measured at 350ms with an ease curve (see §8A). Keyboard focus shows a 2px solid ink outline offset by 5px. The pill links to a fictional app-listing address on the `.example` domain. There is no other navigation: no menu, no visible logo lockup in the header area, no secondary links. A small emblem may exist in the markup at 40 by 40px but it is not displayed in the measured layout, so do not show one.

## §3 Video hero

The first section fills the viewport height (using the small-viewport-height unit so mobile browser chrome does not crop it) and is a centred flex column on white. Its entire visible content is one large looping video area: a placeholder box labelled "Placeholder video: a traveller posing beside stacked luggage in a bright studio, looping silently". The video autoplays muted, loops, and plays inline; it has a poster frame (a labelled still placeholder) shown before playback. On desktop the video area is capped at 80 percent of the available width and flexes to fill the section height, with 28px of padding above and 20px below the section content, plus 40px of bottom padding on wider screens. The section is positioned relative so the fixed pill and any absolute chrome anchor to it. Behind the scenes the hero also carries a visually hidden heading — "Velaire — Personal Travel Concierge" — and a visually hidden paragraph summarising the service for screen readers, ending with a link reading "Get the Velaire app". None of that text is visible. A poster overlay layer cross-fades by opacity over a measured 300ms when the video becomes ready; no easing was recorded for that fade, so use a plain linear or default curve and do not claim a measured one. Do not add a headline, subheading, scroll cue, or badge over the video.

## §4 Statement and benefit column

The second section is at least one full small-viewport height, white, and uses a grid that centres a single column. The column is at most 488px wide, centred with automatic inline margins, inside section padding of 90px vertically and 24px horizontally on desktop. All text is left-aligned soft ink serif. Vertical rhythm inside the column is driven by a spacing unit that clamps between 4px and 32px depending on viewport height, so the column breathes more on tall screens and compresses on short ones; paragraph gaps are 14px, and the gap before the footer is 1.2 times the spacing unit.

The section opens with the statement headline at 28px: "Velaire is a travel agent that lives in your messages, designed for founders, creatives, and frequent flyers." Below it, after a gap of 1.5 spacing units, four articles stack vertically. Each article except the first is separated by a 1px hairline in the measured hairline colour, with vertical padding of one spacing unit; the first article has no top rule and no top padding, and the last has no bottom padding. Each article is a benefit heading at 18px followed by a paragraph at 16px and 75 percent opacity. On desktop each paragraph is split into two block-level spans, so the copy breaks into two deliberate lines; on mobile those spans flow inline as one paragraph. The fictional copy is:

1. Heading: "Text to book your flights and hotels." Paragraph: "We are connected directly to the airlines you already fly. No markups, no hidden fees. Our prices come from the source."
2. Heading: "Finally, one traveller profile that knows you." Paragraph: "Saved travel partners, payment details, even your dog. Loyalty accounts and status applied on every booking."
3. Heading: "Round-the-clock support for changes and cancellations." Paragraph: "Missed an evening connection, or changed plans two hours before departure? We get your trip back on track."
4. Heading: "Benefits you will not find elsewhere." Paragraph: "Seat upgrades, trackable airline credits, and price tracking, plus room upgrades, late checkout, and breakfast credit at select hotels."

Below the articles, centred, sits a tiny looping icon video, 35 by 35px on desktop, contained without cropping, with a labelled placeholder: "Placeholder looping icon: two glossy cherries on a stem". It autoplays muted and loops like the hero. Its top margin is 1.2 spacing units. It is decorative and hidden from assistive technology.

## §5 Footer

The footer lives inside the reading column, directly under the icon, at the same column width. It is 12px serif in soft ink, line height 1.5. On desktop its links form a single row spread across the full column width with space between them: "Terms of service", "Privacy policy", "Photo feed", "Short posts", and "Your Privacy Choices", each underlined with a 3px offset, inheriting the footer colour, never wrapping. Hovering a link thickens its underline to 2px; no transition duration was measured for that change, so apply it instantly. Keyboard focus shows a 1px solid outline offset by 5px. All links point to fictional addresses on the `.example` domain. There is no copyright line, no address, no logo, and no newsletter field.

## §6 Scroll veil

A fixed, non-interactive veil softens the edge where the text column passes under the fixed chrome. On desktop it is anchored to the bottom of the viewport, its height is the larger of 24px or the bottom safe-area inset, plus 67px, and it applies a 5px backdrop blur masked by a vertical gradient that fades from transparent to solid over the first 28px, so copy dissolves rather than being cut off as it scrolls beneath. On narrow screens (800px and below) the veil moves to the top of the viewport instead, becomes a plain white fade band with no blur — height the larger of 28px or the top safe-area inset, plus 59px, masked over 20px — keeping the serif copy clear of the fixed pill. A small script toggles the veil's visibility as the column scrolls in and out of the band, scheduled through animation frames on scroll and resize; no duration is involved. Under a reduced-motion preference the desktop backdrop blur is removed. The veil never intercepts clicks and is hidden from assistive technology.

## §7 Loading state

On first paint a full-screen white loading layer covers the page with a small centred spinner: a 28px circle with a 2px border in translucent ink and a solid ink top arc, rotating once every measured 800ms, linear, infinite. While loading, page scroll is locked. When the page is ready the layer fades to transparent over a measured 400ms ease and stops intercepting pointer events. This is a loading artifact only; it is not part of the page's genuine motion design and must never reappear after load. No logo, percentage, or loading text is shown.

## §8A Motion Table

Only measured values appear here. Anything not listed was not observed and is not recorded; do not invent durations for it.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page ready after load | Loading layer | Opacity fades from solid white to transparent, then pointer events switch off | 400ms, ease |
| Loading | Spinner arc | Full rotation, linear, infinite | 800ms per revolution |
| Video ready | Hero poster overlay | Opacity cross-fade revealing the looping video | 300ms, easing not recorded |
| Scroll pins the pill over the text column | Pill inner surface shadow | Soft neutral drop shadow fades in beneath the pill | 350ms, ease |
| Continuous | Hero video placeholder | Silent muted loop, plays inline | Loop length not recorded |
| Continuous | Tiny icon placeholder | Silent muted loop, contained in its square | Loop length not recorded |
| Scroll or resize | Scroll veil | Visibility toggles as the column enters or leaves the band, frame-scheduled | No duration; instantaneous |
| Hover | Footer link | Underline thickens to 2px | Not recorded; apply instantly |
| Hover or press | Pill call to action | No measured transform or colour change | Not recorded |

Entrance animations for the headline, articles, or footer were not measured; the text column is simply present when scrolled to. Do not add scroll-triggered reveals, parallax, marquees, or hover lifts.

## Responsive

Two layout regimes were measured from the stylesheet, and the capture viewports were desktop 1440 by 900 and mobile 390 by 844.

At 640px wide and below: the pill shrinks and moves to 16px from the top and 20px from the right (16px from the right at 359px and below); the hero video area takes the full width with no cap; the reading column padding becomes 36px horizontally, with bottom padding of the larger of 24px or the bottom safe-area inset plus 46px; the spacing unit is fixed at 20px; the statement headline drops to 20px, benefit headings to 14px, and paragraphs to 12px, with paragraph spans flowing inline instead of breaking into two lines; the tiny icon grows to 45 by 45px; the footer sits above the veil layer. At 340px and below the footer links switch to a two-column grid with 12px row and 16px column gaps, every second link right-aligned, and link text allowed to wrap. Between 641px and 800px the top white fade veil still applies while the rest of the desktop layout holds. On short desktop viewports (height 800px and below, width at least 641px) paragraph gaps clamp between 12px and 14px based on viewport height; at height 719px and below the column's vertical padding grows to 104px. Safe-area insets are respected for the pill and both veil positions.

Honest limits: the breakpoints and sizes above come from measured stylesheet rules. Behaviour between the two captured viewports, and on very large displays beyond the column's 488px cap, follows those same rules but was not separately verified. The exact appearance of the pill's animated metallic surface and the true loop lengths of the videos were not recorded.

## What does not exist

- No visible headline, subheading, or body copy in the hero; that text is visually hidden only.
- No navigation menu, visible logo, search, or account links.
- No pricing, plans, comparison table, or checkout.
- No testimonials, ratings, press logos, partner logos, or statistics band.
- No cards, feature grid with icons, screenshots, or device mockups beyond the two placeholder video areas.
- No form, email capture, booking widget, calendar, or chat interface.
- No cookie banner, consent dialog, popup, toast, or promotional overlay of any kind.
- No dark mode, theme toggle, or language switcher.
- No blog, FAQ, accordion, tabs, carousel, or additional pages described here.
- No bold type anywhere, and no accent colour beyond the monochrome palette and the pill's metallic gradient.
- No scroll-triggered reveal animations, parallax, or marquee.

## Build

Build a single static page with semantic landmarks: a main element containing the hero section and the text-column section, the footer inside the column, and the fixed pill and veil as siblings. Use the visually hidden technique for the hero heading, summary, and pill label so assistive technology still receives them. Implement the spacing unit as a CSS custom property clamped by viewport height exactly as described, and drive article padding, the features gap, the icon margin, and the footer gap from it. Render both videos as labelled placeholder boxes with poster placeholders, muted, looping, and inline playback attributes. Give the pill its metallic gradient, inner highlight and shadow, the measured shadow transition, and the measured focus outline. Implement the veil with a masked backdrop blur on desktop, the white top fade on narrow screens, the frame-scheduled visibility toggle, and the reduced-motion removal of blur. Include the loading layer with its measured fade and spinner, removing it from the tab order and pointer flow once faded. All links use the `.example` domain. No external fonts, images, scripts, or trackers are required; type is a system serif stack chosen for the transitional character described in §1.

## Verify

- The page shows exactly two sections: full-viewport video hero, then the centred 488px serif column with four hairline-separated articles, the tiny icon, and the footer.
- The pill is fixed top right at the measured offsets and sizes for desktop and mobile, with its shadow fading in over 350ms once pinned over the column.
- Palette audit: only the seven measured hex values from §1 appear in the build.
- Type audit: serif reading text at 28/18/16px desktop and 20/14/12px mobile, footer 12px, no bold anywhere.
- Motion audit: loading fade 400ms ease, spinner 800ms linear infinite, poster cross-fade 300ms, pill shadow 350ms ease, and no other timed animation; unmeasured effects are instantaneous.
- The hero's heading and summary are present for assistive technology but invisible on screen.
- At 390px wide the column padding, type sizes, icon size, and top white veil match the responsive section; at 340px the footer becomes a two-column grid.
- No cookie banner, popup, form, menu, pricing, or extra section exists anywhere in the build.
- Every link resolves to the `.example` domain and every media area is a labelled placeholder.
