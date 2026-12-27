---
title: Boldfield Atelier — Creative Studio for Ambitious Brands
sourceUrl: https://studionamma.com/
siteType: Agency & Studio
author: agot
tags: creative-studio, branding, dark-mode, gsap, video-hero
---

# Boldfield Atelier — Creative Studio for Ambitious Brands

## Role

You are a senior front-end engineer rebuilding a single-page studio site for a fictional creative studio, from this specification alone. Every name, client, place, and line of copy is invented; never substitute real ones. Placeholder box means a labelled neutral box with the stated aspect ratio and caption, never fetched photography. Placeholder video means a labelled neutral panel with a play glyph and caption, never a hotlinked clip.

## Goal

Build one long, loud, editorial homepage for a branding and web-design studio that sells obsession with detail. The page reads as a sequence of oversized condensed headlines on a pale grey ground, with a fixed difference-blend top bar, a full-height hero whose giant statement is interrupted by inline video chips, a showreel band, a manifesto paragraph with hover-spawned image trails, four selected-project video cards, an eight-row services list in enormous type, a client-logo strip, a giant call to action, and a footer with a scroll-stretched wordmark. A full-screen menu rotates the whole page away in three dimensions, a dark mode inverts the palette, a custom cursor follows the pointer and expands into a labelled pill over interactive areas, and smooth scrolling with masked word and line reveals carries every section in. Motion is theatrical but systematic: one signature custom easing for entrances, a two-second power curve for the menu and page transition, and short CSS transitions for theme and hover states, each with a reduced-motion fallback.

## Rules

- One page only. Menu, dark-mode toggle, and contact overlay are in-page states; project, services, studio, plans, approach, and news links are inert anchors that trigger the page-transition animation and then stay on the page.
- No prices, no checkout, no account system, no search, and no blog index anywhere on the page.
- All imagery and video are labelled placeholder boxes or placeholder video panels with captions naming what the final artwork would show. Do not hotlink media and do not draw photorealistic people.
- Contact address, where shown, is hello@boldfield.example, followed by a comma in running text so it never ends a sentence.
- Never add a currency symbol or a currency code, and never show a telephone number; the contact form asks for a number as a field, but no number is printed anywhere.
- Headline character animation must preserve word wrapping: split into word spans containing character spans, never break a word across lines mid-animation.
- Content must be visible if JavaScript fails. Any element hidden before animation needs a timed safety reveal, and the reduced-motion path must skip hiding entirely.
- The custom cursor is decorative. The native cursor stays usable, keyboard focus is always visible, and every hover-only effect has a focus equivalent.
- Keep the palette exact. Pale grey and near-black carry the page, signal yellow and pure blue appear only in small accents, and dark mode swaps the same tokens rather than introducing new colours.

# Replica Specification

## §1 Palette and type

Palette, measured from the source stylesheet custom properties and used verbatim:

- Pale studio grey #e4e4e4: light-mode page ground, text on dark ground, card fills.
- Near-black ink #111111: light-mode text, dark-mode page ground, footer ground in dark mode.
- Menu charcoal #1c1c1c: full-screen menu ground and page-transition overlay in dark mode.
- Paper off-white #fafafa: transition overlay start colour in light mode, raised panels.
- Pure black #000000: logo parts, hairlines, deepest shadows.
- Signal yellow #f9fe02: small badges, selection highlight, one accent word in the call to action.
- Pure blue #0000ff: custom-cursor fill in light mode before hover, link underline accent.
- Mid grey #999999 and light line grey #dddddd: secondary labels, form borders, dividers.
- White #ffffff: text on video panels, form field ground in light mode.

Dark mode is a token swap, not a second design: background becomes #111111, text becomes #e4e4e4, the menu ground becomes #1c1c1c, the cursor fill becomes #e4e4e4 with #111111 text, and client logos switch from ink to pale grey. The choice persists in local storage, defaults to light on first visit regardless of operating-system preference, and a no-transitions class suppresses theme animation during first paint.

Type, three families with system fallbacks, never fetched from a font service in the replica:

- Display: a very condensed extra-bold sans in the spirit of a compressed grotesque, fallback Verdana, sans-serif. Always uppercase, weight 800, letter-spacing about -0.6rem at hero size and -0.3rem at services size, line-height between 0.84 and 1.0.
- Body: the same condensed family at regular width, fallback Verdana, sans-serif, 1.4rem on desktop with 1.7rem line-height, stepping down to 1.25rem and then 1.2rem at narrower widths.
- Mono labels: a mono-spaced grotesque, fallback Georgia, sans-serif in the source stack, 0.9rem, weight 300, letter-spacing 0.121875rem, always uppercase. Every navigation label, eyebrow, clock, and button caption uses this style.

Type scale as CSS custom properties: main 1.4rem, h1 13rem with 10.5rem line-height, h2 10rem with 8.6rem line-height, h3 3.5rem, h4 1.9rem, mono 0.9rem, container padding 1.25rem, corner radius 0.4rem. At tablet width h1 drops to 9.5rem and h2 to 7rem; at small width h1 is 5.5rem, h2 is 4rem, and container padding is 0.75rem. The hero statement itself is 6rem condensed uppercase, centred, maximum width 76rem, letter-spacing -0.18rem.

## §2 Fixed chrome: top bar, bottom bar, clocks

A fixed top bar sits 1.25rem from the top edge, full width, mix-blend-mode difference so its pale text inverts over any ground, z-index 10000. Inside, a three-column grid of 8fr, 2fr, 2fr holds: left, the studio wordmark as a rolling two-line link beside a Dark mode toggle; centre, a Menu toggle whose second line reads Open; right, a Let's talk link. Each rolling link is a masked two-line stack: the first line visible, the second absolutely positioned at 120 percent below, and on hover both translate up so the duplicate rolls into place. The bottom bar is fixed 1.25rem from the bottom, also difference-blended, holding a row of city clocks in mono type: four fictional cities with live local times, for example Northport, Westbay, Southfield, and Eastgate, each label followed by its current time, updating once per minute. On mobile landscape and below, the dark-mode toggle and clocks hide and only wordmark, menu, and talk link remain.

## §3 Hero

The hero fills at least one viewport height, padded by the container padding, content spaced between top and bottom. Its centrepiece is the giant statement in three stacked lines of condensed uppercase, fictional copy in the same spirit: Creative studio for brands that refuse to be average. Between words sit inline rounded video chips, about 0.35rem radius, each a placeholder video panel roughly one word wide and one line tall, muted and looping in the real build. Under the statement, a mono scroll cue reads [ Scroll ]. Behind or below, a row of small hero visuals fades out when the showreel band enters the viewport and fades back when it leaves, driven by an intersection observer at threshold 0.1 with a 200ms opacity transition at small widths. The hero section suppresses the custom cursor label so the statement stays clean. Character reveal on load: characters start translated down 150 percent inside word masks and rise to 9 percent offset with a 27ms stagger over 1500ms on a power4-out curve, triggered when the heading top crosses 95 percent of the viewport.

## §4 Showreel band and manifesto

Directly after the hero, a full-width showreel placeholder video panel with rounded corners, captioned as the studio showreel, autoplaying muted and looping in the real build, with a cursor label reading Portfolio on hover. Then the manifesto: an eyebrow in mono, then a centred paragraph at 6rem condensed uppercase, maximum width 76rem, fictional copy: We think, craft, and design. It is never just a website. Every detail matters. Two phrases inside the paragraph are underlined hover targets with a 3px bottom border; hovering one spawns a trail of small placeholder images, maximum 20rem in each dimension, absolutely positioned at the pointer, cycling through five images per phrase at a short interval, each fading and scaling away, pointer-events none, border radius 0.4rem. The underline colour and text colour transition over 400ms with the default ease. Below, a supporting line repeats the creed in smaller type: Your design, our obsession. Your brand, our playground.

## §5 Selected projects

A section headed Selected projects in h2 condensed uppercase, with a mono eyebrow and a Playground link at the side. Four project cards in a two-column grid, each a placeholder video panel with 0.4rem radius, a mono caption row naming a fictional client and discipline, for example Harborline, brand identity; Lumen Health, website; Northwind Legal, editorial design; and Fieldnotes, campaign. Hovering a card expands the custom cursor into a pill labelled with the client name. Cards enter with a grow-appear: opacity from 0 and scale from below 1 to full over 1000ms on the signature overshoot easing, delayed 50ms per index, triggered once when the card top crosses 92 percent of the viewport. The whole card is a link; clicking runs the page transition and stays on the page.

## §6 Services

A section headed Services, then eight full-width rows, each row one enormous condensed uppercase word or phrase at 8rem, weight 800, letter-spacing -0.3rem, line-height 0.84, alternating left and right alignment, with a small placeholder visual chip embedded beside or inside the word. Fictional rows in the same spirit: Art direction, Brand identity, Site-builder build, Interface design, Motion and 3D, Creative advertising, Search and content, and Storytelling. Each row carries a mono sub-label naming two deliverables, for example Identity and guidelines. On desktop, hovering a row reveals its visual chip and dims siblings. On mobile at 767px and below, a scrubbed timeline tied to each row crossing the viewport centre sets all rows to 0.15 opacity instantly and restores the centred row, so the list reads as a spotlight while scrolling. A See all link with cursor label Services closes the section.

## §7 Clients, call to action, footer

A client strip: six fictional client wordmarks as text logos in a row, ink in light mode and pale grey in dark mode, entering with masked word reveals. Then the call to action: an h2 reading Let's work together, a line reading Work with us if average is not your thing, and a huge condensed button reading Drop it, we will build it, whose embedded visual chip grows from 0rem to 10rem wide over 1200ms after a 400ms delay on the signature easing when it crosses 95 percent of the viewport; chip width is 7rem at tablet and 4rem at mobile landscape. The footer holds four link columns in mono type: site pages Home, Work, Services, Studio, Plans, Approach, News; social channels Video, Network, and Photos as inert links; Legal; and a language switch pair. A short line states the studio is based in three fictional cities. The contact address hello@boldfield.example, appears twice as a rolling link. At the very bottom, the studio wordmark spans the full width and stretches vertically from height 0 to 100 percent, scrubbed with a 0.05 smoothing factor as the footer logo area crosses the bottom of the viewport, easing none. A copyright line with the current year closes the page.

## §8 Contact overlay and menu overlay

Let's talk opens a full-screen contact overlay: heading Let's work together, then a form with Name, Email, and Phone fields at 4rem condensed uppercase with transparent ground and a single bottom border, an Interest radio group with three options Design, Site-builder development, and Full package, a Message area, and a Send button styled as a dark pill that grows padding and scales to 1.2 on hover over 200ms ease-in-out. Placeholder text is fictional and labelled as placeholder. Submitting shows a thank-you state reading Thank you, your submission has been received, with a Continue browsing button; no data leaves the page. The menu overlay is a full-screen charcoal panel, ground #1c1c1c in dark mode and pale grey in light mode, containing seven giant rolling links Home, Work, Services, Studio, Plans, Approach, News, each with a small placeholder visual that appears on hover, plus the city clocks and talk link. Opening the menu rotates the page container 10 degrees, translates it 300px right and 450px down, scales it to 1.5, and fades it to 0, while the menu content un-rotates from -15 degrees, offset -100px, -100px, scale 1.5, opacity 0.25, and the overlay clip-path opens from a collapsed top polygon to full; the whole timeline runs 2000ms on power4-in-out. Closing reverses it. Body scroll locks while open, aria-expanded updates, and Escape closes.

## §8A Motion Table

Capture honesty: live capture of the reference ran in a headless browser through a chain proxy. Standard, media-block, and interact variants were attempted; the page load event never fired because of heavy autoplaying video, and the preloader blocked interaction in those runs. The successful variant fulfilled the index, stylesheet, and script assets from locally fetched copies of the same files, blocked media, image, and font requests, stubbed three third-party marketing and player scripts empty, and preset the session flag that skips the first-visit preloader, all disclosed here. That run recorded 307 animation events, of which 306 are genuine: 298 custom-cursor transform transitions, 4 theme colour transitions, and 4 manifesto underline transitions. One cookie-banner opacity transition of 600ms is a consent artefact and is excluded, never replicated. An earlier standard run recorded only a 2000ms rotate and 1500ms dash on a spinner circle, a loader artefact, also excluded. Scroll-driven library animation runs on requestAnimationFrame and does not emit browser animation events, so those rows are labelled JS-measured from the site code, not CDP-rendered. Rendered easing is reported where capture observed it; declared easing is reported where only code was read.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Custom cursor follows pointer, desktop above 1024px | transform translate to pointer, offset 24px, lerp speed 0.3 per frame | 100ms transition per move, 298 events observed | linear, rendered | CDP-rendered |
| 2 | Custom cursor expands over labelled targets | width 16px to auto, height 16px to 3rem, radius 50 percent to 0.5rem, background swap | width 150ms, height 150ms, background 400ms | ease, declared | CSS-measured, untriggered in capture |
| 3 | Dark mode toggle click | body and menu background-color and color token swap | 300ms | ease, rendered | CDP-rendered |
| 4 | Manifesto underlined phrase hover | color and border-bottom-color | 400ms | ease, rendered | CDP-rendered |
| 5 | Hero heading characters on load | yPercent 150 to 9 inside word masks | 1500ms, stagger 27ms per character | power4-out, declared | JS-measured |
| 6 | Masked word reveal, text and mono labels on scroll | yPercent 100 to 0 inside word masks, trigger top 95 percent | 1000ms class, stagger 50ms | signature custom curve, declared | JS-measured |
| 7 | Masked line reveal, quote and line labels on scroll | yPercent 110 to 0 inside line masks | 1500ms class, stagger 20ms | power4-out, declared | JS-measured |
| 8 | Project card grow-appear on scroll | opacity 0 to 1, scale below 1 to 1, trigger top 92 percent, once | 1000ms, delay 50ms per index | overshoot curve cubic-bezier(0.175, 0.885, 0.327, 1.41), declared | JS-measured |
| 9 | Simple appear blocks on scroll | opacity 0 to 1, y offset to 0, trigger top 95 percent | 1500ms, delay 600ms | power4-out, declared | JS-measured |
| 10 | Menu open and close | page rotate 10deg, x 300px, y 450px, scale 1.5, opacity 0; menu content from rotate -15deg, scale 1.5, opacity 0.25; clip-path polygon opens | 2000ms timeline | power4-in-out, declared | JS-measured; click operated in capture, no browser events emitted |
| 11 | Page transition on internal link click | page and menu rotate 10deg, x 300px, y -450px, scale 1.5, opacity 0; overlay clip-path opens, colour #fafafa to #e4e4e4 light, #1c1c1c to #111111 dark | 2000ms timeline | power4-in-out, declared | JS-measured, untriggered |
| 12 | Call-to-action visual chip on scroll | width 0rem to 10rem, 7rem tablet, 4rem mobile | 1200ms, delay 400ms | signature custom curve, declared | JS-measured |
| 13 | Small link arrow on scroll | opacity 0 to 1 | 1500ms | signature custom curve, declared | JS-measured |
| 14 | Footer wordmark stretch on scroll | height 0px to 100 percent, origin top, scrub smoothing 0.05 | scrubbed, nominal 1000ms | none, declared | JS-measured |
| 15 | Services spotlight, mobile 767px and below | sibling rows opacity to 0.15 instantly, centred row restored, scrubbed between top 50 percent and bottom 50 percent | scrubbed, instant set | none, declared | JS-measured, untriggered at desktop capture width |
| 16 | Hero visuals fade when showreel enters | opacity 1 to 0 and back, intersection threshold 0.1 | 200ms at small widths | default ease, declared | CSS-measured plus JS observer |
| 17 | Contact submit and radio hover | padding grows, font-size shifts, scale to 1.2, translate -6px | 200ms | ease-in-out, declared | CSS-measured, untriggered |
| 18 | Menu ground colour on theme change | color and background-color | 400ms | ease, declared | CSS-measured |
| 19 | Smooth scrolling, desktop above 1024px | wheel and touch scroll lerped, wheel multiplier 1, touch multiplier 2, not infinite | lerp 0.05 continuous | exponential smoothing, declared | JS-measured |
| 20 | Manifesto image trail on phrase hover | spawned images at pointer, cycle five per phrase, fade and scale away | interval spawn, short fade | default, declared | JS-measured, untriggered in capture |

Signature easing definitions, measured from code: the custom entrance curve is a cubic path through control points 0.819, 0.077 and 0, 1; the element-appear curve passes through 0.42, 0 and 0.596, 1.001; the overlay curve is cubic-bezier(0.77, 0, 0.181, 1.001); the overshoot curve is cubic-bezier(0.175, 0.885, 0.327, 1.41), shared by the card grow-appear and the hover scale on visual wrappers, which scale to 0.98 over 400ms where that class is present. Duration census from code: 200ms, 400ms, 500ms, 600ms, 800ms, 1000ms, 1100ms, 1200ms, 1400ms, 1500ms, and 2000ms, with 1000ms and 1500ms most frequent; staggers of 20ms, 27ms, 50ms, 100ms, and 120ms; delays of 400ms, 500ms, 600ms, and 800ms. No spring physics is used; overshoot comes from the bezier curve alone.

Reduced motion: the source ships no reduced-motion stylesheet block, so the replica must add one. Under prefers-reduced-motion, disable smooth scrolling, the cursor trail, image trails, menu rotation, and character splitting; show all text immediately, swap the menu and contact overlay with instant visibility, keep theme change instant, and pause placeholder video panels on their captions.

## Responsive

Breakpoints measured from the stylesheet: 1440px and 1280px minimum-width refinements, then maximum widths 1234px, 1024px, 991px, 767px, 479px, and 478px. JavaScript breakpoints match: tablet 1024px gates smooth scrolling and the custom cursor, landscape 767px gates the services spotlight, portrait 478px is the smallest tier. At 991px and below the menu visuals clear their desktop width and the type scale steps down; at 767px and below clocks and the dark-mode toggle hide, services rows shrink and gain the scrubbed spotlight, and project cards stack to one column; at 479px and below hero visuals gain their 200ms opacity transition and the statement wraps to more lines. Mobile capture at 390 by 844 recorded h1 at 64px, document scroll width equal to the 390px viewport with no horizontal overflow, and a page height of about 5479px against about 9028px to 9445px on desktop. Touch targets for menu, talk, and theme stay at least 44px tall even though the mono labels are small.

## What does not exist

No prices, no currency, no checkout, no cart, no account or login, no search, no blog index, no newsletter form, no pricing table, no testimonial carousel, no map, no cookie banner in the replica, no preloader in the replica beyond a brief first-paint guard, no third-party marketing or player scripts, and no real client names, logos, photography, or video. The plans, approach, studio, and news destinations do not exist as pages; their links only run the transition animation. A lightbox, slider dots, and commerce buttons exist in the source stylesheet as unused platform defaults and must not be built.

## Build

Single self-contained page, semantic landmarks, one h1. Use a motion library with scroll triggers and text splitting, for example GSAP with ScrollTrigger and SplitText, plus a smooth-scroll helper such as Lenis; free alternatives are the Web Animations API with IntersectionObserver for reveals, manual word and line splitting, and native scrolling with CSS scroll-behavior for smoothing. Register the four custom easings exactly as specified. Theme state in local storage with a first-paint guard class. Menu, contact overlay, and page transition as timelines with scroll lock and Escape handling. Custom cursor only above 1024px and only for fine pointers. All media as labelled placeholder boxes and placeholder video panels with aspect ratios matching their slots: hero chips one line tall, showreel 16 by 9, project cards 4 by 3, services chips square. Clocks from the visitor clock with fictional city labels. No external requests of any kind.

## Verify

Check at 1920 by 1000 and 390 by 844: no horizontal overflow, h1 about 64px on mobile, hero statement fully visible with chips inline, clocks updating, dark mode swapping tokens and persisting across reload, menu rotating the page away and back over about two seconds, contact overlay opening with all fields and a thank-you state on submit, cursor expanding into labelled pills over projects and links, services spotlight working at mobile width, footer wordmark stretching on scroll, and every reveal completing once without leaving hidden text. With JavaScript disabled, all copy, projects, services, and footer links are readable. With reduced motion emulated, nothing rotates, trails, or smooth-scrolls, and all content is present immediately. Confirm no currency symbol, no printed telephone number, no real names, and the contact address never ends a sentence.
