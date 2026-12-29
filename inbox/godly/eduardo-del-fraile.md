---
title: Grey Masonry Design Portfolio
sourceUrl: https://eduardodelfraile.com
siteType: Portfolio
author: tole
tags: portfolio, packaging, branding, masonry, minimal
---

# Grey Masonry Design Portfolio

## Role
You are a front-end developer building a single-page portfolio homepage for a fictional independent design studio specialising in branding, packaging and product design. The page is almost entirely a dense, image-led index of past projects: no hero slogan, no marketing sections, just a fixed header, a very long masonry wall of project covers, and a quiet footer with a contact overlay.

## Goal
Recreate the feel of a working studio archive. A visitor lands directly on the work, can filter the wall by discipline (Branding, Packaging, Product), hovers covers to see alternate imagery and a small category tag, and can open an about/contact route or a full-screen contact sheet. All project names, clients and imagery are fictional placeholders; the visual rhythm — flat mid-grey ground, bold uppercase grotesque labels, tight gutters, covers of mixed aspect ratios — is the point.

## Rules
- All names, project titles, clients and copy are fictional. Cover artwork is labelled placeholder boxes or muted colour fields, never real artwork, logos or photography.
- External links and any contact address use `.example` destinations only, e.g. `https://studio.example/work/olive-oil` and `hello@studio.example`.
- Do not add a cookie banner, newsletter popup, pricing, accounts, search or checkout.
- Motion values come only from the Motion Table in §8A; where it says "not recorded", choose a tasteful equivalent without claiming a measured duration.
- Filtering must keep the masonry layout coherent: non-matching items fade/scale out and matching items reflow, rather than leaving holes.
- Keep controls keyboard reachable, honour reduced-motion preferences, and keep labels legible over the grey ground.

# Replica Specification

## §1 Palette and type
Measured palette (seven values maximum): flat light-grey page ground `#dddddd`, mid-grey body text `#515151`, darker grey `#747474`, skeleton/placeholder grey `#c8c8c8`, near-black `#1a1a1a` (used for the corner-peel underside and as the dark-theme ground), pale dark-theme text `#c2c2c2`, and pure black `#000000` for the round hover cursor. A dark theme swaps ground and text to the near-black/pale pair. Type is a clean geometric-humanist sans in regular (400) and bold (700) only. Navigation and footer links are bold uppercase at about 22px desktop / 18px footer with slight letter-spacing (about 0.04em); project labels under covers are bold uppercase at about 13px; the small category tag that slides over a cover is bold uppercase at about 10px with wider tracking (about 0.08em). The studio wordmark in the header is a drawn SVG-style logotype about 54px tall on desktop, 36px on mobile. Corners are square throughout; the only circles are the hover cursor and small icon buttons.

## §2 Fixed header
A fixed header spans the top with the page-ground background, 34px padding on desktop, laid out as three zones: the logotype at left, discipline filter buttons (Branding, Packaging, Product) roughly centred-left, and About / Contact links at right, all bottom-aligned in one row. The header hides by translating fully upward while scrolling down and returns on scroll up. Hovering any nav item dims the sibling nav items to about 35% opacity while the hovered or active item stays at full opacity; the active filter is shown in full-strength text colour. In the extreme top-right corner sits a small "page peel" affordance: a 28px corner triangle that grows to about 52px on hover (and once on intro), revealing a dark underside with a small icon, acting as a theme/contact toggle. On mobile the filters and links disappear, leaving the logotype and a two-line burger at right.

## §3 Masonry project wall
Below the header, starting after about 112px of top padding (34px side padding), is a three-column masonry wall of roughly ninety project items, absolutely positioned into columns so covers of different heights pack tightly with narrow gutters. Each item is a link containing a cover area (skeleton-grey while loading) in one of a few aspect ratios — notably about 15/16 and 2/3 — filled edge-to-edge by the cover image or a muted autoplaying cover video with a poster frame, plus a label row underneath: the discipline list in regular weight, a separator, a plus sign, and the fictional project title in bold uppercase. The wall is very long (tens of thousands of pixels at mobile width) and simply scrolls; there are no section headings, dividers or calls to action between items. On load the wall fades in once layout is ready. Scrolling reveals items with a gentle fade-and-rise as they enter the viewport.

## §4 Cover hover behaviour
Hovering a cover scales its image or video slightly (to about 1.03) with a smooth ease-out; where a project has alternate cover artwork, the primary cover fades out and the alternate fades in on hover. A small category tag in the page-ground colour slides up from below the cover's bottom-left corner into place on hover and slides back on leave. A round black hover cursor, about 66px across, follows the pointer over the wall with a slight lag and fades in/out as it enters and leaves interactive covers; the native cursor is hidden over those areas. On touch devices none of this applies: covers are static and tapping navigates.

## §5 Filtering
The Branding / Packaging / Product buttons filter the wall in place. Selecting one marks it active and animates the wall: items that do not belong to the discipline fade and shrink away, remaining items glide to their new masonry positions, and the page height contracts accordingly. Selecting the active filter again (or an "all" state) restores the full wall with the same reflow animation. The same three filters appear inside the mobile menu. Filtering never navigates away and never reloads the page.

## §6 Footer and contact overlay
After the wall, a footer separated by a hairline border holds three zones at about 68px tall: social links at left, a centred email address (click-to-copy), and a professional-network link at right, all bold at about 18px, fading to half opacity on hover. Beneath it a small legal row shows a copyright range and a legal-notice link, separated by a short hairline. Activating Contact opens a full-screen overlay sheet in the page-ground colour with a close control, a large friendly heading (for example "Let's talk."), two fictional region lines, a phone number, two email addresses, and social links with handles — all `.example` destinations. The overlay slides/fades in over the wall and dismisses via its close control.

## §8A Motion Table
Evidence order: CDP capture first, then measured homepage CSS, then JS literals, then live observation. Durations below are measured; anything else is "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / intro | Corner-peel wrap | Width and height grow 0 → 52px | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP + CSS |
| Page load / intro | Corner-peel icon | Opacity fade | 300ms | ease | CDP + CSS |
| Scroll down / up | Fixed header | TranslateY to -100% / back to 0 | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP + CSS |
| Hover | Nav link / filter button | Opacity and colour change; siblings dim | 200ms | ease | CDP + CSS |
| Hover | Logotype | Opacity to 0.5 | 200ms | ease | CSS |
| Hover | Cover image / video | Scale to about 1.03 | 600ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP + CSS |
| Hover | Alternate cover / poster | Opacity crossfade | 350–400ms | ease | CDP + CSS |
| Hover | Category tag | Slide up into cover corner | 350ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS |
| Pointer move | Round hover cursor | Follow pointer, fade in/out | 150ms position, 250ms opacity | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS |
| Scroll into view | Project item | Fade and rise into place | 350–525ms opacity, 420–750ms transform | ease / cubic-bezier(0.25, 0.46, 0.45, 0.94) / cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| Filter select | Project items | Fade out / reflow to new positions | 200ms opacity, 420ms transform | ease / cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP |
| Tap burger (mobile) | Mobile menu | Opacity and visibility fade | 300ms | ease | CDP + CSS |
| Tap burger (mobile) | Burger lines | Rotate/translate into close icon | 250ms | ease | CDP + CSS |
| Hover | Footer link | Opacity to 0.5 | 200ms | ease | CDP + CSS |
| Open contact | Contact overlay | Slide/fade in | 600ms transform | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| Navigate to project | Page transition | Cover crossfade between pages | 180ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS |
| Theme toggle | Whole page | Colour swap light/dark | not recorded | not recorded | live |
| Load | Masonry wall | Fade in when layout ready | not recorded | not recorded | CSS/live |

## Responsive
At tablet widths (about 769–1024px) the header compresses into a flex row with slightly smaller nav type (clamp about 18–22px). At or below about 900px the wall padding tightens to 100px top / 24px sides. At or below 768px the header becomes logotype plus burger with 18px padding, the masonry collapses to a single column with about 8px gaps and 80px top / 18px side padding, items stack at full width, and the footer stacks vertically with centred links and a wrapped legal row. The mobile menu is a full-screen sheet in the page-ground colour with large centred filter and page links, using the same sibling-dimming hover/focus treatment. Hover-only effects (cover scale, alternate cover, category tag, round cursor) are disabled on touch.

## What does not exist
No hero headline or intro section, no about text on the homepage, no testimonials, client logos, awards list, services section, pricing, blog, newsletter form, search, account or checkout. No cookie banner is replicated. Project detail pages, the about page and the legal page exist as destinations but are outside this homepage replica; link to them only as `.example` placeholders.

## Build
Build a single static page (any framework or plain HTML/CSS/JS) with: a fixed three-zone header with filter buttons, About/Contact links, corner-peel toggle and mobile burger; a JS-positioned three-column masonry wall of about ninety fictional project items with mixed aspect ratios, skeleton placeholders, poster-plus-video covers and label rows; discipline filtering with animated reflow; cover hover scale, alternate-cover crossfade, sliding category tag and lagging round cursor on pointer devices; scroll-triggered item reveal and auto-hiding header; a three-zone footer with copy-email behaviour; and a full-screen contact overlay plus full-screen mobile menu. Support a light/dark theme toggle persisted locally, defaulting to the light grey theme. All imagery is placeholder colour fields or labelled boxes; all links are `.example`.

## Verify
Check at 1440×900: header zones and 34px padding, three masonry columns, cover hover scale/alternate/tag/cursor, filter reflow for each discipline and back to all, header hide/show on scroll, contact overlay open/close, footer layout. Check at 390×844: single-column wall, burger menu with filters, stacked footer, no horizontal scroll, no hover-only content required to understand a project. Confirm no real names, artwork or non-`.example` links appear, no cookie banner exists, and every duration used matches §8A or is an unlabelled tasteful choice where §8A says "not recorded".
