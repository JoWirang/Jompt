---
title: Tallow and Fenn — Brand Identity and Creative Direction Studio
sourceUrl: https://hankdesigns.com/
siteType: Agency & Studio
author: agot
tags: brand-identity, creative-direction, dark-portfolio, clip-reveal, condensed-type
---

# Tallow and Fenn — Brand Identity and Creative Direction Studio

## Role

You are a senior front-end engineer building a one-page marketing site for a fictional independent branding and creative-direction studio. You work from this specification alone: every brand name, project, person, place, address and sentence of copy below is invented for the build, and the finished page must read as a complete, self-contained studio homepage rather than a wireframe. Where this document gives a measurement, treat it as a requirement; where it gives a range, pick a value inside the range and keep it consistent everywhere.

## Goal

Build a single long scrolling homepage for Tallow and Fenn, a small studio that designs brand identities, campaigns and packaging for ambitious clients. The page opens dark, stays dark through a grid of eight featured projects, flips to white for a services list and a client wordmark wall, then returns to dark for an oversized contact footer. The emotional register is loud and confident: huge condensed uppercase headlines, one coral-red accent, slab-serif body text, and scroll-triggered reveals in which text fades in with a fine stagger while images wipe open with a slanted clip edge. A visitor should understand within one screen that this is a branding studio, see proof of work immediately below the fold, and finish at an unmissable invitation to start a project.

## Rules

- One page only. Navigation items labelled Work, About and Contact may point to in-page anchors or placeholder routes; do not build separate pages, a shop, a blog, a cart or an account area.
- All copy is the fictional copy supplied in this specification. Do not add real client names, real testimonials, awards, statistics, prices or dates.
- Every photograph, project thumbnail and wordmark is a labelled placeholder box with its intended aspect ratio and subject written inside it. No external image URLs, no stock photography, no embedded video players.
- The contact address is hello@tallowandfenn.example and every outbound link uses a .example address or an in-page anchor. Never end a sentence with a .example address followed by a full stop; put the address mid-sentence or on its own line.
- No currency symbols, no currency codes and no prices anywhere on the page.
- Motion is part of the design, not decoration: implement the reveal system, header behaviour and hover states exactly as timed in the motion table, and honour the reduced-motion fallback for every row.
- Keep the page usable with JavaScript disabled: content must never be permanently hidden waiting for a reveal class that never arrives.

# Replica Specification

## §1 Palette and type

The palette is a near-black stage, a white middle act and one coral accent. Use these exact values:

- Stage black: #181818 — background of the hero, the whole work grid and the footer.
- Paper white: #FFFFFF — background of the services section and the wordmark wall.
- Page base: #F9FDFE — the underlying body background, visible only at overscroll edges.
- Coral accent: #EF5B5B — the announcement bar background and small accent details. It is the only saturated colour on the page; never use it for large text blocks.
- Ink indigo: #22223B — dark text on the white sections.
- Deep navy-black: #07090F — button fills and the darkest text on white.
- Pure white text: #FFFFFF on the dark sections, with secondary lines at 70 percent white.

Type is a two-voice system. Headlines use a bold condensed grotesque in the spirit of a poster face: uppercase, weight 700, letter-spacing minus 0.03em, line-height between 1.0 and 1.3 depending on size. A free stand-in such as Oswald, Archivo Narrow or Anton is acceptable; Anton is closest in weight, Oswald closest in width. Body text, navigation and captions use a slab serif with soft bracketed serifs, weight 400, letter-spacing minus 0.03em, line-height 1.2 to 1.5; Roboto Slab or Zilla Slab are suitable free stand-ins. A neutral sans may appear inside placeholder labels only.

Scale at a 1920 by 1000 viewport, measured on the reference build: the hero headline renders at about 152 to 161 pixels across its two lines, the services heading at about 145 pixels, and the footer invitation at about 110 pixels. Drive these with fluid sizing so the hero headline is roughly 8vw, capped near 165 pixels, and never smaller than 44 pixels on a phone. Body copy sits at 18 to 20 pixels, project captions at 16 to 18 pixels, navigation at 16 pixels, and the announcement bar text at 14 to 15 pixels. The page is about 9500 pixels tall at desktop width; that length comes from generous section padding, roughly 5vmax above and below each section's content, with a maximum content width near 1935 pixels and side padding of 2vw.

Buttons are pills: fully rounded ends, an outline style for the primary action in the header, and filled or outlined variants in the body. Primary buttons invert on hover over 100 milliseconds, background and text colour swapping together.

## §2 Announcement bar and header

At the very top sits a slim announcement bar, about 45 pixels tall, filled with the coral accent #EF5B5B and carrying one centred line of small dark text: "New site in the works — stay tuned for the full relaunch" with a small close control at the right edge. Dismissing it collapses the bar and the header moves up to take its place; the dismissal does not need to persist between visits.

Below it, the header is fixed, transparent over the dark hero, and about 171 pixels tall at desktop width including its generous vertical padding. Layout is centred navigation: the studio wordmark sits in the middle as a placeholder box labelled "Tallow and Fenn wordmark, light version", navigation links split around it or sit in a centred row beneath it, and a pill button labelled "Start a Project" anchors the right side. The five navigation items are Home, Work, About, Contact and a fifth item, "Kindling Co", which reads as a sister venture and links to https://kindlingco.example in a new tab. Link text is white on the dark stage, slab serif, 16 pixels, with no underline at rest.

When the visitor scrolls down, the header shrinks: its vertical padding contracts over 140 milliseconds ease-in-out and a solid background fades in over 300 milliseconds ease-in-out, so the bar reads as a compact dark strip. Scrolling back to the top restores the tall transparent state with the same timings. On narrow screens the navigation collapses to a centred wordmark with a three-line burger control at the right; opening it fades in a full-screen dark menu overlay with the five links stacked large in the condensed headline face, a close control, and the Start a Project button. The overlay fade is specified in the motion table.

## §3 Hero

The hero fills the first viewport on stage black #181818, content vertically centred, left-aligned within the 2vw page padding. The headline is two stacked lines in the condensed face, white, uppercase, the second line slightly larger than the first:

Line one: "Making good brands"
Line two: "impossible to ignore."

Beneath it, one paragraph of slab-serif body text at about 20 pixels, maximum width near 640 pixels, white at full opacity: "Tallow and Fenn is an independent branding and creative studio partnering with teams and ambitious brands that turn first impressions into lasting ones." Two pill buttons follow in a row with a 16 pixel gap: a filled light button labelled "Let's Talk" and an outlined button labelled "View Our Work" that scrolls to the work grid. Both buttons invert colours on hover over 100 milliseconds linear.

The hero contains no photograph; the type is the image. On load, the headline lines, paragraph and buttons fade in with the staggered opacity system described in the motion table, each element starting a few tens of milliseconds after the previous one, so the whole hero settles within about one second. Nothing loops, pulses or autoplays in the hero.

## §4 Featured work grid

Immediately below the hero, still on stage black, eight featured projects appear as large image tiles, each followed by or overlaid with its title in the condensed face and a discipline caption in slab serif. Tiles alternate between full-width rows and two-column pairs, so the rhythm is: one wide tile, two half tiles side by side, one wide tile, two half tiles, one wide tile, and a final wide tile — eight projects in total, each section of the grid roughly 770 to 1180 pixels tall at desktop width including its caption. Every tile is a labelled placeholder box stating its subject and aspect ratio, for example "Project image placeholder — packaging suite on a studio table, 4:3". One tile is explicitly a motion piece and its placeholder is labelled as an animated loop; it must be a still placeholder box, never an autoplaying video.

The eight fictional projects, in order, with their captions:

1. "Harbourlight Ferries" — Brand Identity. Wide tile, placeholder subject: ferry livery and wayfinding.
2. "Marigold Pantry" — Brand Identity. Half tile, placeholder subject: jar labels and shelf packaging.
3. "Northgate School Leavers" — Art Direction and Illustration. Half tile, placeholder subject: illustrated yearbook cover.
4. "Fieldnotes Festival 2026" — Art Direction. Wide tile, placeholder subject: festival poster wall. The year is part of the fictional project name only.
5. "Loop and Ledger" — Art Direction and Animation. Half tile, placeholder subject: animated logo loop, shown as a still.
6. "The Long Table" — Brand Identity. Half tile, placeholder subject: restaurant menu and signage.
7. "Lowland Atlas Society" — Identity and Art Direction. Wide tile, placeholder subject: printed atlas spreads.
8. "All Roads Lead Home" — Art Direction and Branding. Wide tile, placeholder subject: city campaign billboards.

Project titles render large, roughly 40 to 64 pixels in the condensed face, white, uppercase; captions sit directly beneath at 16 to 18 pixels in white at 70 percent. As each tile scrolls into view its image wipes open with the slanted clip reveal from the motion table while its title and caption fade in with the stagger. Tiles are links in spirit only: hovering a tile may lift its caption opacity to full white over 300 milliseconds, but no case-study pages exist, so clicks go to an in-page anchor or a .example address.

## §5 See more work strip

After the eighth project, a short dark strip about 234 pixels tall centres a single outlined pill button labelled "See More Work". It is the only element in its section, with generous space above and below, and it links to the work anchor or a .example address. Its reveal is the standard staggered fade.

## §6 Services

The page flips to paper white #FFFFFF for services. The heading "Services" appears in the condensed face at about 145 pixels at desktop width, ink indigo #22223B, left-aligned. Below it, sixteen services are listed in two columns of slab-serif text at 20 to 24 pixels, each item on its own line with comfortable leading, no bullets, no icons and no dividing rules. The fictionalised list, in order: Brand Identity Design; Art Direction; Campaign Design; Packaging; Storyboarding; Creative Direction; Motion Design; Print Design; Web Design; Digital Design; Strategy; Custom Lettering; Brand Guidelines; Photo Retouching; Environmental Design; Illustration.

The two columns split eight and eight. On a phone they collapse to one column. Each line fades in with the staggered system as the section enters the viewport, the stagger running down the first column and continuing into the second, so the list appears to cascade. There are no prices, no packages and no enquiry form in this section.

## §7 Wordmark wall

Still on white, a centred heading in the condensed face reads across three stacked lines: "Clients who" / "became" / "regulars". Beneath it, a wall of sixteen client wordmarks in a four-by-four grid, each a labelled placeholder box of equal height, roughly 120 pixels, containing the words "Client wordmark placeholder" and a number. The placeholders are monochrome, ink indigo on white, evenly spaced with the 2vw page padding at the edges. The heading lines fade in first, then the wordmark boxes cascade with the same stagger. No client names, no logos and no testimonial quotes appear here; the wall is proof by presence, not by copy.

## §8 Contact footer

The final section returns to stage black #181818 and is about 950 pixels tall at desktop width. It is a footer and a call to action combined. Near the top, three large condensed-face links stack or sit in a row: "See Work", "About" and "Contact", white, uppercase, roughly 48 to 64 pixels. Below them a social row lists four text links — Instagram, Twitter, Facebook, YouTube — in slab serif at 16 pixels, each pointing to a .example address. A contact block follows with the label "Contact" and the address hello@tallowandfenn.example on its own line, then a smaller "Manage Account" text link to a .example address, kept visually quiet.

The dominant element is the invitation, centred, in the condensed face at about 110 pixels: "How can we help?" on one line and "Got a project?" beneath it, followed by the email address hello@tallowandfenn.example repeated large beneath, as a mailto link styled as display type. The very bottom line is small print at 13 to 14 pixels in white at 60 percent: "Copyright 2026 Tallow and Fenn Studio. All rights reserved." plus a "Site Credit" text link. Everything in the footer fades in with the stagger as it enters view; the email display line inverts or underlines on hover over 100 milliseconds linear, matching the button hover language.

## §8A Motion Table

Sources are labelled per row. CDP means the value was measured from rendered animation events in a headless browser capture of the reference page; CSS means the value was measured from stylesheet declarations and the state was not triggered during capture; JS means a script literal. Rendered values win over declared ones where they differ, and any such difference is noted. The reference build's own reveal system is a two-part scheme: text and buttons fade, images clip-wipe. Reproduce that scheme rather than inventing per-section effects.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load and scroll into view | Headlines, paragraphs, captions, buttons, nav items: opacity | 0 to 1 | 800ms duration; per-element delay 0 to 990ms, stagger step roughly 9 to 53ms between siblings, hero group settling inside about 1000ms | ease | Fires once when the element enters the viewport; does not reverse on scroll up | Plain CSS transitions plus an IntersectionObserver; free alternative is the same, no library needed | No fade: elements render at opacity 1 immediately | CDP, 59 events measured |
| 2 | Scroll into view | Project tiles and content images: clip-path polygon | polygon(0 0, 10% 0, 0 100%, 0 100%) to polygon(0 0, 100% 0, 100% 100%, 0 100%), a slanted left-to-right wipe | 800ms duration, 0ms delay, fill forwards | linear as rendered; the declared curve setting suggests ease, but rendered events report linear, so ship linear | Fires once per tile on entry; tiles below the fold wait hidden until reached | CSS keyframe animation toggled by IntersectionObserver; free alternative identical | No wipe: image shown fully clipped open at once | CDP, 38 events measured |
| 3 | Initial page load | Whole content wrappers: opacity hold | 0 held, then released | 2000ms hold animation, 0ms delay, one iteration | linear | Load only; prevents a flash of unstyled or pre-reveal content | CSS keyframe; free alternative is to omit the hold and rely on rows 1 and 2, which is acceptable and safer | Omit entirely | CDP, 13 events measured |
| 4 | Scroll down past the hero threshold | Fixed header: transform and background-color as it shrinks | Tall transparent header to compact solid header | 140ms duration; 140ms delay when shrinking, 0ms when expanding; background also cross-fades over 300ms | ease-in-out | Tied to scroll position; reverses at the top of the page | CSS transition on a scrolled class; free alternative identical | Instant state change, no transition | CDP |
| 5 | Hover and focus | Pill buttons: background-color and color | Filled to outline or outline to filled, colours swapping | 100ms duration, 0ms delay | linear | None | Plain CSS hover transition; no library | Instant colour swap | CDP, 40 events measured |
| 6 | Hover | Footer email display line and large footer links: color or underline | White at rest to accent or underlined | 100ms duration, 0ms delay | linear | None | Plain CSS; no library | Instant change | CSS, matching the measured button language |
| 7 | Tap burger, narrow screens | Mobile menu overlay: opacity and visibility | Hidden to full-screen dark overlay | 600ms duration, 0ms delay | cubic-bezier(0.4, 0, 0.2, 1) | Locks page scroll while open | CSS transition plus a class toggle; free alternative identical | Overlay appears instantly | CSS, state not triggered in capture |
| 8 | Image finishes loading | Project tile image inside its placeholder frame: opacity | 0 to 1 | 600ms duration, 0ms delay, fill forwards | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS keyframe; no library | Image visible immediately | CSS |
| 9 | Click announcement close control | Announcement bar: height and opacity | 45px tall to collapsed | 300ms duration, 0ms delay | ease-in-out | Header shifts up as the bar collapses | CSS transition; no library | Bar removed instantly | CSS, state not triggered in capture |
| 10 | Anchor navigation, for example View Our Work | Page scroll position | Current position to target section | Browser-native smooth scroll, duration browser-defined | Browser-defined | Smooth scrolling is declared on the root element | Native CSS scroll-behavior; free alternative is instant jump | Instant jump | CSS |

Honest caveats on motion evidence. Capture was headless, not a live browser session: the standard load and domcontentloaded captures timed out on this heavy page, and the successful captures used a commit navigation with a long wait, then slow scrolling, plus a second pass hovering links and buttons. Rows 1 to 5 are rendered measurements from those passes. Rows 6 to 10 are stylesheet-measured; the mobile menu, announcement dismissal and anchor scrolling were not triggered during capture, so their timings are declared values, not rendered ones. The stylesheet also contains a hover-opacity rule set, fading certain blocks from opacity 0 to 1 over 1000 milliseconds at rest and 500 milliseconds on hover, but the blocks it targets do not exist on this homepage, so that effect is deliberately excluded from the table and must not be built. Likewise the stylesheet carries gallery, shop, form and course components that never appear on this page; their animations are out of scope. The mobile capture pass did not finish rendering, so small-screen behaviour in the next section is derived from the stylesheet's breakpoints rather than measured on a phone viewport. There is no video element anywhere in the reference markup; the one motion project tile is an animated image, represented here as a still placeholder.

## Responsive

Breakpoints that matter: 767 pixels and below for the phone layout, and a fluid middle range where type scales with viewport width. At 390 by 844, the announcement bar text wraps to at most two lines, the header shows a centred wordmark with the burger control at the right and no inline navigation or Start a Project button, and the hero headline drops to roughly 52 to 60 pixels while keeping its two-line stack. Work tiles become a single column, half tiles stacking full-width in order, captions beneath each image. The services list becomes one column of sixteen lines. The wordmark wall becomes two columns of eight. The footer invitation scales to about 44 to 52 pixels and the email display line wraps or shrinks so it never overflows; there must be no horizontal scrolling at any width. Section padding stays near 5vmax, side padding 2vw with a floor of 16 pixels. The reveal system behaves identically on touch devices, triggered by scroll position alone, and hover states must not be required to reveal any content.

## What does not exist

No shop, cart, checkout, pricing, packages or currency of any kind. No blog, news, journal or article pages. No case-study detail pages behind the project tiles. No contact form, newsletter signup or account login beyond the quiet Manage Account text link. No testimonials, client quotes, awards list, team page or statistics band. No video player, embedded video or autoplaying media. No search, filtering or sorting of the work grid. No cookie banner in the build, even though the reference platform can show one. No dark-mode toggle; the dark and white sections are fixed as specified. No custom cursor, preloader percentage, marquee or horizontal scroll section.

## Build

Build as a single static page with semantic landmarks: announcement region, header with nav, main containing hero, work, see-more, services and wordmark sections, and a footer. Use CSS custom properties for the palette and the two type voices so the dark and white sections share one system. Implement reveals with one IntersectionObserver that adds a visible class once per element; text elements transition opacity over 800 milliseconds ease with a per-element delay assigned from their order within their section, capped near 990 milliseconds, and image frames run the 800 millisecond linear clip keyframe from the slanted polygon to the full rectangle. Guard the hidden pre-reveal state behind a class added by script, so no-JavaScript visitors see everything. The header shrink is a scrolled class toggled past a small threshold, transitioning transform and background over 140 milliseconds ease-in-out with the 300 millisecond background cross-fade. Buttons and the footer email line share the 100 millisecond linear colour swap. Placeholder boxes carry visible labels and fixed aspect ratios so layout never shifts. Keep all links to anchors or .example addresses, and keep the email address on its own line wherever it appears.

## Verify

Check the finished page against this list before calling it done. The announcement bar is coral #EF5B5B, about 45 pixels tall, and dismissible. The header is fixed, transparent over the hero, shrinks on scroll with the 140 and 300 millisecond timings, and the burger menu fades in on narrow screens. The hero headline is two condensed uppercase lines near 152 to 161 pixels at 1920 width, with the paragraph and two pill buttons beneath, all fading in staggered inside about one second. Eight project tiles appear in the wide, pair, wide, pair, wide, wide rhythm with fictional titles and discipline captions, each image wiping open with the slanted clip over 800 milliseconds linear. The See More Work strip contains only its button. Services is white, heading near 145 pixels, sixteen slab-serif lines in two columns cascading in. The wordmark wall is white, three-line heading, sixteen labelled placeholders in four columns. The footer is dark, with large links, four social text links, the How can we help and Got a project invitation near 110 pixels, the .example email address displayed large, and the small-print line. Confirm no currency symbols or codes, no prices, no real names, no external images or video, no horizontal overflow at 390 pixels wide, content visible with JavaScript disabled, and every animation in the motion table disabled or instant under prefers-reduced-motion.
