---
title: Vantek Racing Group — We Engineer Performance
sourceUrl: https://www.oreca.com
siteType: Landing Page
author: tole
tags: motorsport, corporate, hero-video, navy-orange, editorial
---

# Vantek Racing Group — We Engineer Performance

## Role

You are a front-end developer building a single-page corporate group site for a fictional motorsport and sport-business group with three divisions: a race-car constructor, an events agency, and a retail operation. Build it as one self-contained page with placeholder media boxes instead of real photography or video.

## Goal

Recreate the feel of a confident, engineering-led group homepage: a full-viewport video hero in deep navy with one huge statement line, bracketed mono labels such as `[ manifesto ]` and `[ 01 ]`, a light-grey editorial body, two business pillars, a navy key-figures band, a partner-logo slider, a newsroom grid, and a navy footer revealed at the end. The fictional group name is Vantek; every name, headline, statistic label and news item below is invented for this build.

## Rules

- Use only the fictional copy given here; do not add real company, championship, car-model or partner names.
- All media are labelled placeholder boxes (for example "Placeholder: hero race video", "Placeholder: workshop photo") with the aspect ratios specified; never hotlink real images.
- Any email or external link uses a `.example` address, such as hello@vantek.example.
- No cookie banner, consent dialog, newsletter popup or chat widget anywhere on the page.
- Motion timings come only from the Motion Table in §8A; where it says "not recorded", use a plain instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion` by disabling the mouse follower, slider auto-advance and reveal transforms.

# Replica Specification

## §1 Palette and type

Measured palette, used sparingly: signal orange `#FA8000` for the play/pause pill, small accents and hover states; deep navy `#0B233E` for the hero, key-figures band and footer; near-black navy `#040C15` for text on orange and darkest surfaces; light grey `#EEEEEE` as the editorial page background; white `#FFFFFF` for text on navy and card surfaces; a mid navy `#113053` for secondary navy surfaces. Hairlines are navy or white at roughly 30% opacity. Corners are almost square: a very small radius (about 2–4px) on images, cards and buttons, with the orange play/pause control as a fully rounded pill.

Type is a clean geometric-humanist sans in regular, medium, semibold and bold for everything from the huge hero statement (fluid, roughly 54px on mobile scaling toward 150px on wide desktop, tight letter-spacing, tight line-height) down to 14px body and caption text. A monospace face is used for the bracketed labels, indices like `[ 01 ]`, dates and small captions, always lowercase inside square brackets with spaces, for example `[ news ]`. Headings are sentence case, left-aligned, often indented so the bracketed label sits in the left margin column.

## §2 Header

A fixed header, about 74px tall, transparent over the navy hero with white text and a white 30% bottom hairline; on hover over the hero it flips to a white background with navy text, and once scrolled past the hero it hides on downward scroll and reappears on upward scroll. Left: a simple fictional wordmark placeholder. Centre/right on desktop: "Group" (with a dropdown), "Constructor", "Agency", "Newsroom", "Careers", "Contact", plus a small language/menu button at the far right. The Group dropdown is a full-width white panel listing `[01] The group`, `[02] History`, `[03] Commitments`, `[04] Endowment fund`; each row carries a small thumbnail placeholder that scales slightly on hover and the row text slides in from the right when the panel opens. On mobile the nav collapses to a burger button opening a full-screen white menu with the same links grouped under bracketed headings `[ Group ]`, `[ Activities ]`, `[ Contact ]`, each link underlined by a hairline that grows in width.

## §3 Hero

A full-viewport section (viewport height plus the header offset) in deep navy, white text, containing a full-bleed placeholder box labelled "Placeholder: hero race video — cars at speed, dusk" with a dark navy overlay. The native cursor is hidden over this section on desktop and replaced by a small orange pill (about 48×24px) showing a pause glyph that follows the pointer; clicking toggles play/pause and swaps the glyph. Near the top-left, the single huge statement: "We engineer performance." across two lines. Along the bottom, a 12-column row: a `[ manifesto ]` label with a small 128×72px video-thumbnail placeholder and a white play triangle; a `[ news ]` label with a date in brackets and a one-line fictional headline, "Vantek chosen as engine supplier for two international single-seater championships"; and a `[ Pause ]` text control for the hero media. Below or beside this row, three division links `[ 01 ] Vantek Racing`, `[ 02 ] Vantek Events`, `[ 03 ] Vantek Retail`.

## §4 Group introduction

On the light-grey background, a 12-column editorial block: a small portrait placeholder image in the left columns and, offset to the right, the heading with a bracketed `[ The group ]` label in the margin: "The Vantek group has shaped performance in motorsport, automotive and sport business for over 50 years." Under it, a text link "Discover the group" with a small diagonal arrow and an underline that grows on hover. A hairline with a short vertical tick separates this block from the next, a recurring divider motif across the page.

## §5 Two pillars

Heading: a small "Pillars" caption above "Two pillars, one standard of success". Two large side-by-side cards (stacked on mobile), each a full-card link: `01` "Race-car constructor" and `02` "Experience-creating agency", each with a wide 16:9 placeholder image ("Placeholder: prototype race car in pit lane", "Placeholder: hospitality suite at a circuit") above its title. Images sit in overflow-hidden frames with the small corner radius and scale gently on hover; a clip-path reveal plays as each card enters the viewport.

## §6 Key figures

A wide cinematic placeholder image band (about 450px tall on desktop, 250px on mobile) with a parallax-style crop, overlapped by a navy panel pulled up over its lower edge. The panel has an orange geometric mark placeholder at top-left and the heading "Key figures", then a grid of six statistics in large white numerals with small labels: "+50 years of history", "+450 employees", "+300 events per year", "+20 e-commerce platforms operated under licence", "+500 races won", "05 sites across three continents". Numerals are tabular and left-aligned; hairlines separate rows on mobile.

## §7 Partners and newsroom

Partners: heading with `[ Partners ]` label — "Long-standing partners who build our success with us." — above a looping horizontal slider of about thirty monochrome partner-logo placeholder boxes, each about 120px wide, with a `[ Pause ]` control; the same orange pill mouse-follower appears over this section on desktop. Newsroom: heading with `[ News ]` label — "Follow Vantek news in real time" — a short intro line, a "All news" link, then a grid of six news cards. Each card: 16:9 placeholder image, fictional headline (for example "Vantek launches a behind-the-scenes video series", "First track laps for the new endurance prototype"), and a mono meta line `[ Racing ] [ 12/10/26 ]`. Card images scale to about 105% on hover inside their clipped frames.

## §8 Activities and footer

An activities block on light grey: `[ Activities ]` label, heading "Discover our know-how through our activities", and three large numbered rows `[ 01 ] Vantek Racing`, `[ 02 ] Vantek Events`, `[ 03 ] Vantek Retail`, each row a full-width link with hairline separators. Then a pre-footer on light grey with four link columns (group links, activities, careers/newsroom/contact, socials `[ 01 ] LinkedIn` through `[ 05 ] Video channel`, all pointing to `.example` addresses), legal links in small text, and a "2026©" line. The final footer is a fixed navy panel behind the page content, revealed as the pre-footer scrolls away: a giant fictional wordmark placeholder in white, the three division links again, and small print. Keep the reveal simple: content scrolls over the fixed footer.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing / delay | Evidence |
|---|---|---|---|---|---|
| Hover header over hero | Header bar | Background, text and border colours flip white ↔ navy | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop and mobile |
| Open Group dropdown | Dropdown panel and rows | Panel fades/clips in; each row link slides from right and fades in | 500ms | cubic-bezier(0.25, 0, 0, 1), delays 200ms, 300ms, 400ms, 500ms by row | Rendered capture, desktop |
| Pointer move in hero / partners | Orange pill follower | Follows pointer with a short lag; fades in and out | 100ms transform, 200ms opacity | cubic-bezier(0.25, 1, 0.5, 1) transform; ease opacity | Rendered capture, desktop |
| Hover manifesto thumbnail | Thumbnail image | Scales to about 105% | 500ms | cubic-bezier(0.25, 0, 0, 1) | Measured CSS |
| Hover news card | Card image | Scales to about 105% inside clipped frame | 500ms | cubic-bezier(0.25, 0, 0, 1) | Rendered capture, desktop and mobile |
| Card enters viewport | Pillar / news image frame | Clip-path reveal | 300ms | ease | Rendered capture, desktop and mobile |
| Open mobile menu | Menu links | Links rise and fade in, staggered | 500ms | cubic-bezier(0.25, 0, 0, 1), delays 400ms, 500ms, 600ms | Rendered capture, mobile |
| Open mobile menu | Link underline hairline | Width grows from 0 | 500ms | cubic-bezier(0.25, 0, 0, 1), delay 400ms | Rendered capture, mobile |
| Scroll down / up | Header | Slides away on downward scroll, returns on upward scroll | 500ms | cubic-bezier(0.25, 0, 0, 1) | Rendered capture, mobile |
| Hero video controls appear | Centre playback controls | Opacity fade | 250ms and 1000ms observed | ease | Rendered capture, desktop and mobile |
| Page load | Hero statement line reveal | Masked line rise | not recorded | not recorded | Not observed as a timed event |
| Partners slider | Logo track | Continuous loop with pause control | not recorded | not recorded | Slider present; timing not observed |
| Key-figures band scroll | Wide image | Parallax crop shift | not recorded | not recorded | Not observed as a timed event |

## Responsive

Breakpoints cluster at 640px, 768px, 1024px, 1280px and 1536px, with 768px doing most of the work. Below 768px: the header shows only wordmark and burger; the hero statement drops to about 54px and the bottom row stacks manifesto above news; pillar cards and news cards stack in one column; statistics form a two-column then single-column list; the partner slider shows fewer, narrower logo boxes; the mouse follower and hidden cursor are disabled entirely. At 768px and above the 12-column editorial grid, side-by-side pillars, three-column news grid and four-column pre-footer apply. Page gutters are about 16px on mobile and 24px on desktop. Nothing may overflow horizontally; the partner slider is the only intentionally overflowing element and it is clipped.

## What does not exist

No cookie or consent banner, no newsletter signup, no contact form, no search box, no pricing, no product catalogue or cart, no account login, no chat widget, no testimonial carousel, and no real photography, video, logos or brand names — every visual is a labelled placeholder and every outbound link is a `.example` address.

## Build

Build one semantic page: fixed header with dropdown and mobile menu, main with hero, group introduction, pillars, key figures, partners slider, newsroom and activities sections, pre-footer, and the fixed revealed footer. Use CSS custom properties for the six palette colours, a fluid clamp for the hero statement size, and the 12-column grid at desktop widths. Implement the dropdown, mobile menu, mouse follower, slider pause and header hide-on-scroll in vanilla JavaScript; keep the slider a simple looping track translation. All placeholder boxes carry visible labels and descriptive alt text such as "Placeholder: prototype race car in pit lane".

## Verify

Check at 1440×900 and 390×844: header flips colour on hero hover and hides/reveals on scroll; dropdown rows stagger in at the table timings; the orange pill follows the pointer only on desktop and toggles its glyph on click; news and manifesto images scale on hover without layout shift; the mobile menu links and underlines stagger as specified; statistics, partners and news grids reflow without horizontal scroll; reduced-motion disables follower and slider movement; and no consent banner, real brand name or non-`.example` external link appears anywhere.
