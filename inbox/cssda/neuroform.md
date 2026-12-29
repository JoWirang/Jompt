---
title: Stratovell Layered Altitude Shell
sourceUrl: https://www.neuroformtech.com
siteType: Landing Page
author: tole
tags: wearable, hud, 3d, dark, product
---

# Stratovell Layered Altitude Shell

## Role

You are a senior front-end engineer and motion designer building a single-screen, cinematic product landing page for a fictional high-altitude breathing shell. Reproduce the observed composition, hierarchy, and interaction behaviour faithfully, using only the fictional brand, copy, numbers, and placeholder media specified below. Do not copy any real brand name, logo, product photography, model file, or wording from the reference.

## Goal

The page presents one fictional wearable device as a piece of precision equipment. A visitor should understand, within one viewport and without scrolling through a conventional marketing page, that the device supports breathing in thin air, that three shell variants exist, and that the next step is to get in touch. The experience is a heads-up display (HUD) wrapped around a large central 3D object, with a dense right-hand control column and an oversized three-line headline. Everything else — navigation, telemetry labels, coordinates, altitude figures — is small, uppercase, and instrument-like, so the contrast between the huge headline and the tiny labels carries the design.

## Rules

- Build one homepage screen only: a full-viewport hero with navigation, a left HUD panel, a right control column, a mobile menu sheet, and a dedicated small-screen gate screen. No additional marketing sections, pricing tables, testimonials, or footer sitemap exist in this specification.
- Use only the fictional copy given here. The fictional brand is Stratovell; the fictional device line is the Layered Altitude Shell; contact links use a `.example` address such as `hello@stratovell.example` and in-page anchors only.
- All imagery and 3D are labelled placeholder boxes: a central placeholder labelled "3D shell model placeholder", three thumbnail placeholders labelled "Shell variant 1/2/3 placeholder", and small glyph placeholders for brackets, ticks, a scan icon, a recycle mark, and a warning mark. Never hotlink or recreate real product imagery.
- No cookie banner, consent dialog, newsletter popup, chat widget, or promotional overlay of any kind.
- Motion must follow the measured timings in §8A. Where a duration is marked "not recorded", do not invent a millisecond value; choose a restrained equivalent and keep it subtle.
- Respect `prefers-reduced-motion`: disable looping stripe drift, blinking, scramble, and entrance movement, and show all content immediately.
- Content must remain visible if scripts fail: any pre-hidden state for entrance animation may only be applied by script, never hard-coded into the markup.
- Keep the page usable with a keyboard: visible focus states on every link and button, `aria-pressed` on the variant thumbnails, and `aria-expanded`/`aria-controls` on the mobile menu button.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, each with one role:

- Ground black `#000000` — the page ground, the hero background, text on cream bars, and the small-screen gate background.
- Cream ink `#fdf4df` — every label, the wordmark, the headline, the contact bar fill, and the scan button fill.
- Soft cream `#faf1dd` — the fill of the selected variant thumbnail only, a hair away from the main cream.
- HUD line grey `#56524a` — corner brackets and thumbnail frame corners at rest.
- Soft line `#c3bdb0` — inner corners of the selected thumbnail frame.
- Signal red `#ff0000` — only the thin progress underline beneath the selected thumbnail.
- Deep red `#b30000` — the top of the dark red gradient wash behind the hero, fading down through darker reds to black; treat the lower stops as near-black reds described in words rather than extra palette entries.

Type is a single condensed, heavy sans-serif character throughout: narrow letterforms, black weight, tight leading around 0.85, no visible letter-spacing, kerning effectively off, and uppercase for every label. There are only two type sizes in the frame. The instrument label size is 12px and is used for navigation, HUD labels, coordinates, viewer labels, and button text. The headline is fluid, sized as a proportion of its column width (roughly one fifth of the column width per line, about 116px on a 568px column at the 1440×900 reference frame), so it scales as one block with the column. Text selection inverts to cream background with black text. A fine cream grain/speckle texture sits over the headline lettering at low opacity with a luminosity blend, and the same speckle appears faintly over the whole scene; reproduce this with a generated noise texture clipped to the headline text, never with a copied image.

Layout constants measured from the frame: a 5px inset governs the wordmark, navigation bar, HUD brackets, the right column edges, thumbnails, and the scan button. The reference frame is 1440×900. The left HUD panel's right edge sits at about 59.86% of the width; the right column starts at about 60.21% and runs to the 5px inset. The hero is exactly one dynamic viewport height with a 620px minimum height on desktop and hidden overflow.

## §2 Global chrome and navigation

The wordmark sits at the top-left, inset 5px, in a box about 167×33px: render the fictional word "STRATOVELL" as a labelled placeholder wordmark in the condensed black type, cream on black. Top navigation sits at the same 5px top inset, aligned to the right edge of the left panel, as a horizontal list with a 5px gap containing two 12px uppercase links: "Overview" and "Index". The links are cream, undecorated, and dim to 60% opacity on hover and on keyboard focus. There is no other header content: no search, no account link, no language switcher, no cart.

Behind everything sits the scene layer: a fixed full-screen canvas placeholder for the 3D shell, and behind that a fixed gradient wash that begins deep red at the top and darkens to black at the bottom, multiplied with the speckle texture. The wash fades out as the visitor progresses deeper into the scroll-driven sequence. The canvas itself is decorative (`aria-hidden`) and must never block clicks on the controls above it.

## §3 Left HUD panel

The left roughly 60% of the screen is an instrument frame drawn over the 3D object. Four corner brackets (17×17px glyph placeholders) mark the panel corners, inset 5px from the left and aligned to the panel's right edge, the top pair about 43px from the top and the bottom pair about 22px from the bottom. Four T-shaped ticks mark the midpoints of the panel edges: top and bottom tees are 17×9px, left and right tees are 9×17px. A vertical rule runs down the panel's centre line and a horizontal rule crosses it at mid-height; both rules are cream gradients that fade to transparent near the middle (around 45% of their length) and return to cream at the ends, at roughly 20% opacity, so they read as etched crosshairs rather than solid lines.

Five telemetry labels in 12px uppercase cream sit inside the frame: top-left "Thin-Air Zone", top-centre "Assistance layer active", top-right "Adaptive oxygen support", bottom-left "Breathing shell", and bottom-right "Wearable care device". The right-hand labels are right-aligned to the panel edge. Two coordinate readouts sit on the centre cross: a vertical pair reading "418" over "Y" on the left of the vertical rule, and a horizontal pair reading "X" then "307" on the right. The whole HUD is decorative: mark it `aria-hidden`, keep it non-interactive, and let the central 3D placeholder show through it. The 3D object — a placeholder box labelled "3D shell model placeholder", roughly centred in the left panel — is the visual anchor; in the full experience it rotates and changes pose as the visitor scrolls, and a lighter version of the same object serves as the loading visual before the main scene takes over.

## §4 Right column: contact bar and viewer

The right column is a vertical flex stack from the 5px top inset to 9px above the bottom. First comes a contact bar, 20px tall, filled cream with black 12px uppercase text centred inside reading "Get in touch". It is a link to a `.example` contact address. On hover or focus its opacity drops to 85%.

Below it, separated by 5px, is the viewer: a flexible panel that takes all remaining height above the headline, with hidden overflow and a background of fine diagonal stripes. The stripes are cream at about 6% opacity, 2px wide with a 4px period, rotated to a measured angle of about 112.6 degrees, and they drift slowly and evenly across the panel in a seamless loop (see §8A). Three small 6×6px tick glyphs mark the viewer's top-left, bottom-left, and bottom-right corners. Inside the viewer, absolute-positioned 12px labels read, at the top-left, "Built in solitude" on the first line and "Worn for the thin air" on the second; along the bottom edge, "Altitude range" at the left, "2 800" near the right, and "6 900" at the far right, implying a fictional operating range in metres. A square scan button, 34×34px, cream-filled with a dark scan glyph placeholder, sits centred horizontally about 39px above the viewer's bottom edge; its accessible label is "View in 3D".

## §5 Variant thumbnails

At the viewer's top-right, inset 5px, a horizontal row of three square thumbnail buttons, each 78×78px with about 4px gaps, lets the visitor choose a shell variant. Each button contains a corner-frame glyph placeholder and a centred variant image placeholder (labelled "Shell variant 1 placeholder", and so on, at differing aspect ratios: roughly 44×32, 55×53, and 65×30px). The second variant is selected by default. The selected thumbnail is filled soft cream, its frame glyph swaps to the active version with soft-line inner corners, its image placeholder inverts to dark-on-cream, and a 1px signal-red progress line runs along its bottom edge, scaling from left to right as the variant's turn elapses. Unselected thumbnails are transparent with cream imagery and grey frames. Selection auto-advances on a cycle (measured progress behaviour in §8A) and clicking a thumbnail selects it immediately, updates `aria-pressed` on all three, and restarts the progress line. Switching must never flash: keep both image states available so the swap is instant.

## §6 Headline block

Beneath the viewer, the headline block occupies the full column width with an aspect ratio of roughly 568:291 at the reference frame. Three lines of condensed black uppercase type, cream, fluid-sized to the column: line one "Layered" aligned left, line two "Altitude" aligned left below it, and line three "Shell" pushed far right so it ends at the column's right edge. A bold diagonal slash glyph, part of the headline's ink, sits to the right of the second line, and a solid cream circle, about one sixth of the column width, sits below the slash at the left-of-centre, level with the third line. Two small 24×24px glyph placeholders — a recycle mark and a warning mark — sit at the bottom-left, level with the circle. The speckle texture is clipped inside the letterforms and the circle at about 40% opacity. The headline is real text in a single heading element with an accessible name such as "Layered altitude shell"; the slash and circle are decorative.

## §7 Small-screen gate and menu sheet

At widths of 720px and below the full experience is replaced by a gate screen: the heavy 3D scene never loads. The gate is a black full-screen frame with the same HUD language — corner brackets, edge tees, a vertical centre rule and a horizontal rule at about 70% height, all at low opacity — a lighter rotating shell placeholder in the upper portion, and a three-line condensed headline reading "The experience is / best viewed on / desktop". Two small labels, "Breathing shell" and "Wearable care device", sit left and right above the horizontal rule, and a cream "Get in touch" bar links to a `.example` address. A fine cream grain overlays the gate at about 16% opacity.

Where the compact layout is shown instead of the gate (narrow desktop windows and the menu behaviour), the navigation links collapse into a single "Menu" button at the top-right; opening it reveals a full-screen black sheet with the two links listed at 20px row height, each paired with a roman numeral ("I", "II") at the right edge. In the compact column, the viewer comes first, then the headline at a 365:164 aspect ratio, then the contact bar, each separated by 5px, with the wordmark shrunk to about 125×25px, the scan button moved to the viewer's top-left, and the viewer's top-left tick hidden.

## §8A Motion Table

Evidence priority: rendered CDP capture first (desktop 1440×900 and mobile 390×844 animationStarted events), then measured stylesheet values, then script literals; anything not observed is "not recorded" and no duration may be invented for it.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Intro sequence (CDP, desktop) | Wordmark, navigation items, menu button, contact bar, HUD labels, coordinate readouts, headline glyphs, viewer ticks | Entrance animation, cubic-bezier(0.215, 0.61, 0.355, 1) | 700ms (CDP measured) |
| Intro sequence (CDP, desktop) | HUD corner brackets and edge tees | Entrance animation, cubic-bezier(0.215, 0.61, 0.355, 1) | 750ms (CDP measured) |
| Intro sequence (CDP, desktop) | HUD horizontal and vertical crosshair rules | Entrance animation, cubic-bezier(0.215, 0.61, 0.355, 1) | 1100ms (CDP measured) |
| Intro sequence (CDP, desktop) | Headline speckle texture and circle texture | Entrance animation, ease-out | 500ms (CDP measured) |
| Intro sequence (CDP, desktop) | 3D canvas placeholder | Entrance / fade animation, ease | 350ms (CDP measured) |
| Intro sequence (CDP, desktop) | Red gradient wash | Entrance / fade animation, ease | 900ms (CDP measured) |
| Page load (CDP, desktop) | Viewer stripe layer | Diagonal stripes drift, linear, looping infinitely | 234ms per loop (CDP measured) |
| Scroll sequence (CDP, desktop) | Status dots | Hard blink, steps(1), looping infinitely | 500ms per loop (CDP measured) |
| Scroll sequence (CDP, desktop) | Legend stripe layers | Stripes drift, linear, looping infinitely | 1800ms per loop (CDP measured) |
| Small-screen gate load (CDP, mobile) | Gate rules, corner brackets, edge tees | Entrance animation, cubic-bezier(0.215, 0.61, 0.355, 1), staggered delays 200ms–650ms | 600ms each (CDP measured) |
| Small-screen gate load (CDP, mobile) | Gate labels and contact bar | Entrance animation, cubic-bezier(0.215, 0.61, 0.355, 1), delays 1700ms, 1800ms, 1900ms | 700ms each (CDP measured) |
| Page navigation | Whole page (view transition) | Outgoing page held while the new page is revealed; group hold | 800ms (measured CSS) |
| Hover / focus | Contact bar | Opacity to 85% | 200ms (measured CSS transition) |
| Hover / focus | Navigation links | Opacity to 60%; no transition recorded, so duration not recorded | not recorded |
| Compact layout scroll | Wordmark and menu button | Opacity fade as the column moves | 300ms (measured CSS transition) |
| Hover (filter names) | Floating name tag | Opacity fade in/out, ease | 150ms (measured CSS transition) |
| Footer-style links | Text links | Opacity transition | 250ms (measured CSS transition) |
| Entrance, on scroll into view | Split text lines | Rise 28px and fade in, staggered line by line, ease-out, plays once, triggered when the element top reaches 80% of viewport height | 900ms per line, 50ms stagger (script literal) |
| Entrance | Viewer secondary labels | Line-by-line rise and fade with a small extra delay on the second label | 1200ms per line, 120ms stagger, 220ms label delay (script literal) |
| Page load | Headline lines | Each row resolves from blurred smudge to crisp, rows starting in sequence after an initial delay | 800ms per row, 320ms between row starts, 200ms initial delay (script literal) |
| Hover / entrance | Scrambled labels | Letters scramble then lock left to right, re-rolling about 25 times per second | 550ms total (script literal) |
| Scroll (wheel/touch) | Whole scene timeline | Scroll position glides to its target with a power2-out tail; 700 wheel pixels equal one timeline step; touch input weighted 1.6× | 900ms glide (script literal) |
| Chapter jump (keys) | Scene timeline | Eased move between key points, power3-in-out, capped | up to 2400ms (script literal) |
| Autoplay cycle | Selected thumbnail progress line | Red line fills the thumbnail width, then the next variant is selected | cycle length not recorded |
| Pointer move | HUD crosshair | Cross eases after the pointer, trailing slightly; smoothing factor recorded, duration not recorded | not recorded |
| Small-screen gate load | Gate headline lines | Line-by-line dissolve from smudge to crisp | 800ms per line, 280ms between starts, beginning at 700ms (script literal) |
| Load | Loading overlay and light shell | Covers the page before first paint, then hands over to the main scene; exact timings not recorded | not recorded |
| Scroll | 3D shell pose, gradient wash, HUD | Pose, wash opacity, and panel emphasis follow scroll progress continuously; no fixed duration | not recorded |

## Responsive

Two breakpoints were measured in the stylesheet: 1000px and 720px. At and below 720px the gate screen replaces the experience on phones, navigation links give way to the Menu button and full-screen sheet, the column reorders to viewer, headline, then contact bar, the wordmark shrinks, and the legend strip of the scroll sequence is hidden. Between 721px and the 1440px reference frame the layout is fluid: the left panel and right column keep their percentage split, the headline scales with the column, and fixed-size elements (12px labels, 78px thumbnails, 34px scan button, 20px contact bar) stay fixed, so the composition compresses rather than reflows. Honest limits: behaviour between 1000px and 720px beyond the measured rules, landscape phones, very short viewports below the 620px desktop minimum, and ultra-wide screens beyond 1440px were not verified; keep the percentage split and the 5px inset system and let the scene placeholder absorb the extra space. The mobile capture viewport is 390×844 and the desktop reference is 1440×900.

## What does not exist

There is no pricing, no shop or cart, no product specification table, no testimonial or press section, no blog, no newsletter form, no account or login, no search, no language selector, no cookie or consent banner, no chat widget, and no conventional multi-column footer on this homepage screen. There are no body-copy paragraphs: every text element is a 12px uppercase label, the three-line headline, or the gate headline. Do not add any of these. Secondary pages (an overview page and a contact destination) are linked but are outside this specification; link to them with `.example` addresses or in-page anchors only.

## Build

Build a single static page with semantic landmarks: a header containing the wordmark and navigation, a main region containing the hero section, the decorative HUD marked `aria-hidden`, the viewer with its thumbnail group as real buttons, and one heading for the headline. Use CSS custom properties for the seven palette values, the 12px label size, the 0.85 leading, and the 5px inset, so the whole frame is driven by tokens. Position HUD elements absolutely inside a relatively positioned panel using the measured percentages; use a flex column for the right stack. Implement the stripe drift, blink, and legend drift as CSS keyframe animations on transform only; implement entrances, scramble, headline resolve, and the scroll glide with a small script using the §8A timings, and gate every pre-hidden state behind a script-added class. The 3D scene, variant imagery, and glyphs are labelled placeholder boxes with dashed or corner-frame styling in the palette; the central placeholder should gently rotate or shift with scroll progress if a simple transform can suggest the pose change, without pretending to be a real model. The gate screen is a separate small-screen presentation of the same page, shown at 720px and below on touch devices, and must not load the heavy scene placeholder logic.

## Verify

Check the finished page at 1440×900 and 390×844. At desktop size: the wordmark and navigation sit on the 5px inset, the HUD brackets frame the left panel, the crosshair rules fade at the centre, all five telemetry labels and both coordinate pairs are present, the contact bar is 20px tall and cream, the viewer stripes drift seamlessly, three 78px thumbnails sit at the viewer's top-right with the second selected and its red progress line advancing, the altitude labels read 2 800 and 6 900, and the three headline lines scale with the column with the slash, circle, and two glyphs in place. Hover and keyboard-focus every link and button and confirm the opacity changes and visible focus. Click each thumbnail and confirm selection, `aria-pressed`, and progress restart. At 390×844 confirm the gate screen appears with its headline, labels, and contact bar, and that no heavy scene loads. Enable reduced motion and confirm looping and entrance motion stop and all content is visible. Disable scripts and confirm the page is still fully readable. Confirm no cookie banner, popup, pricing, or extra section exists, and that every link uses a `.example` address or an in-page anchor.
