---
title: Mara Vell — Digital Designer Portfolio
sourceUrl: https://ning-h.com/
siteType: Portfolio
author: tole
tags: portfolio, motion, 3d-cube, dark, interactive
---

# Mara Vell — Digital Designer Portfolio

## Role

Act as a senior creative developer who builds award-level portfolio sites. You care about typography first, motion second, and decoration last. Every section is a full-viewport stage, every label is set in small uppercase mono type, and every large word is set at poster scale. You build the whole page as one self-contained front-end piece with no build step and no external assets.

## Goal

Recreate a dark, theatrical, single-page portfolio for a fictional digital designer named Mara Vell. The page should feel like a sequence of stages: a percentage preloader, a hero built around a large rotating 3D cube with a marquee title wrapped across it, an about overlay, a showreel statement, a services list that turns a small cube as each row is hovered, a projects stage with five large cards and a detail modal, and a playful outro with draggable folder objects above a full-height footer. A visitor should leave with three impressions: the designer mixes interaction, code, and imagination; the work is playful but precise; and contact is one obvious click away at all times.

## Rules

- All names, places, employers, awards, project titles, and contact details in this specification are fictional. Use them exactly as written; do not substitute real brands, real people, or real addresses.
- Media is represented by labelled placeholder boxes only. Each placeholder states its role and aspect ratio in small mono type, for example `[ SHOWREEL VIDEO — 16:9 ]` or `[ PROJECT COVER — 4:3 ]`. Do not fetch stock photos, do not hotlink images, and do not draw fake screenshots.
- Contact links use `.example` addresses only, such as `hello@maravell.example` and `https://social.example/maravell`.
- Colour comes only from the measured palette in §1. Do not add accent colours, gradients, or tinted shadows.
- Type is described by character, not by product name. Use a neutral grotesque sans for display text, an elegant italic serif for single accent words, and a plain monospace for labels and body copy.
- Motion timings come only from the measured table in §8A. Where a duration is marked not recorded, choose a restrained value and keep it consistent; never present an invented number as measured.
- The page must work with a keyboard: the about overlay and the project modal open from real buttons, close with Escape, and return focus to the control that opened them.
- Respect reduced-motion preferences: with reduced motion requested, skip the preloader count, stop the marquee, and show every section in its final state.
- No popups, banners, or consent-style overlays of any kind. The only overlays are the about panel and the project modal described below.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome. Four measured values carry the entire design:

- Near-black `#080808` — page background, preloader background, services stage background.
- Soft white `#f0f0f0` — primary text on dark stages, light stage background, cube face fill.
- Bright white `#fcfcfc` — text on the darkest areas where maximum contrast is needed.
- Charcoal `#2a2a2d` — footer background, slightly lifted from the page black so the footer reads as a separate room.

That is the complete colour system. Imagery inside placeholder boxes is the only place colour may appear, and even there the placeholders themselves stay flat grey with mono labels. Borders are hairlines in soft white at low opacity on dark stages and in near-black at low opacity on light stages. Corner radius is zero everywhere except circular arrow badges on project cards.

Type has three voices:

1. **Display sans** — a neutral grotesque, regular weight, uppercase, line-height 1.0, tight tracking. Used for the hero marquee, section titles, service rows, and project titles. The largest size is fluid, roughly `clamp(4.8rem, 8vw + 4rem, 16rem)` on a 10px root, so the hero word fills the viewport width.
2. **Italic serif accent** — an elegant high-contrast italic used for one or two words inside a display line, never for a whole sentence. It creates the fashion-editorial contrast against the grotesque.
3. **Mono labels and body** — a plain monospace at small sizes (about 1.0–1.6rem on the same root), uppercase for labels, sentence case only inside longer paragraphs. Letter-spacing is slightly negative, which gives the labels a dense, technical feel.

The type scale is fluid between a 320px and a 1440px reference width. Page side margins are fluid too, from 1rem on small screens to 2rem on wide screens. Scrollbars are hidden. Text selection and focus outlines stay visible and use soft white on dark, near-black on light.

## §2 Preloader

On first load a fixed full-viewport near-black layer covers everything. Centred on it is a mono counter in the format `[ 42 % ]`, with the brackets and percent sign always present and only the number changing. The count runs from 0 to 100 while hero elements wait in their offset states: header labels translated down and transparent, the hero title paths translated down, the cube transparent. As the count completes, the counter layer slides up and away, the black background lifts partway and then clears, header labels rise into place with a short stagger, and the page becomes scrollable. The exact counter duration is not recorded; keep the whole sequence under about three seconds and never block content if scripts fail — without JavaScript the preloader must not appear at all.

## §3 Header and hero stage

A fixed header sits above all stages. On the left, a small mono wordmark reads `Design — folio`. On the right, two text links read `(About)` and `(Contact)`, set in mono with the parentheses as part of the label. Link labels use a rollover effect: each label is duplicated in a clipped stack and the stack translates on hover so the second copy rolls into view character by character with a tiny stagger. The header uses difference blend mode once the visitor scrolls past the hero, so it stays legible over both black and white stages.

The hero is a full-viewport near-black stage. Its centrepiece is a large 3D cube, fluid-sized between about 30rem and 60rem, built from six faces. Each face carries a labelled placeholder: four faces hold portrait image placeholders, one holds the showreel video placeholder, and one holds a solid soft-white face with a single asterisk glyph. The cube rotates slowly and continuously, and it also responds to pointer drag with inertia, settling back into its idle rotation afterwards. Across the cube runs a marquee band at about 14vw tall: the words `MARA VELL` repeat in display sans, with `Design —` set smaller above the band and `Portfolio '26` plus a `00` index marker placed as mono labels at the corners. The marquee moves at a constant speed, pauses on hover, and its direction can reverse with scroll direction. In the hero corners sit small mono captions: bottom-left `Mixing interactions, code, & imagination`, bottom-right another `(Contact)` link. A custom cursor label follows the pointer over interactive areas, showing contextual mono text such as `Drag`, `View`, or `Open` in difference blend mode; the native cursor stays visible.

## §4 About overlay

Activating `(About)` opens a full-screen overlay. The backdrop is soft white. A content card slides and rotates in from the lower right, settling at a slight resting angle of zero degrees. Inside, a mono heading introduces the designer, followed by a short paragraph: Mara Vell is a designer focused on digital experience and creative development, with a strong eye for visual storytelling and interaction, crafting expressive websites that blend design with code. Below the paragraph are three mono columns:

- **Experience** — `Northlight Studio 24 – 26`, `Fieldwork Digital 22 – 24`.
- **Recognition** — `Site of the Day (fictional awards)`, `Developer Award`, `Honourable Mention`, `Site of the Day (design index)`, `Showcase Pick`.
- **Press** — `Designer spotlight (fictional journal)`.

A portrait placeholder sits beside the columns, and a large `×` close control sits in the top corner. Clicking the backdrop, the close control, or pressing Escape closes the overlay and reverses the entrance. The overlay traps focus while open.

## §5 Statement and showreel stage

After the hero, a light stage carries a large statement in display sans with italic serif accents: `I design & build websites with a passion for motion.` A second line in smaller type reads `Through self-initiated projects, I explore ideas with curiosity & care.` Above it, a mono eyebrow reads `What I have been crafting along the way` and a supporting line reads `A glimpse into the creative tools that shape my work.` A showreel video placeholder (16:9, muted, looping, plays inline) sits inside a frame that scales down slightly as it enters the viewport, and the word `Showreel` repeats as a mono ticker beneath it. A short manifesto block follows: `I love Design & Motion` in display type, `And bring ideas to life with playful code` as the supporting line, and `/ Here is some of my work` as a mono pointer toward the projects. A hidden-link joke is allowed here: one small mono line reading `● shhh — you found a hidden link` that reveals a `Visit` link on hover. Keep it subtle and keyboard reachable.

## §6 Services stage

A near-black full-viewport stage lists five services as huge display rows, each row a single line at fluid poster size: `Art Direction`, `Web Design`, `Interaction`, `3D Rendering`, `Web Development`. A small cube floats at the side of the list; each of its faces carries a different placeholder image. Hovering or focusing a row rotates the small cube to a different face — quarter turns around the vertical axis, one face per row — while the non-hovered rows drop to 40% opacity and blur by about 8px. The hovered row stays sharp and full opacity. On touch devices, tapping a row produces the same state. Rows are not links; they are a capability statement, so they must not look clickable beyond the hover response. A mono index `01 – 05` sits beside each row.

## §7 Projects stage and modal

The projects stage opens with a very wide sticky title, `projects`, set at poster scale across a band roughly two and a half viewport widths wide, translating horizontally as the visitor scrolls so the word pans across the stage. A mono subheading reads `Here are some of my projects`. Five project cards follow in a staggered vertical rhythm on a light background. Each card contains a cover placeholder, a circular arrow badge, a display-size title, and a two-line mono description:

1. **Paper Garden Gallery** — a minimalist gallery for machine-made imagery, clean layout, subtle distorted hover states.
2. **Verdant Table Guide** — a curated guide to plant-based restaurants in a fictional harbour city, made for curious travellers.
3. **Mara Vell Portfolio '25** — the previous personal portfolio, a study in type and motion.
4. **Layout Studies** — experiments with grid systems and oversized typography.
5. **Rendered Objects** — a set of still-life 3D renders and turntable clips.

Hovering a card reveals its cover image state, moves the arrow badge diagonally, swaps the badge background, and dims the sibling cards. A background image layer behind the list crossfades to match the hovered card. Activating a card opens a project modal: the backdrop fades in, the modal panel expands from a narrow central clip window to full size in two steps, and the inner content rises with a stagger. Inside the modal are a swipeable gallery of placeholder slides with previous/next arrows and keyboard support, the project title, a longer fictional description, a mono meta row (year, role, tools), and a `Visit site` link pointing to a `.example` address. Switching projects from inside the modal crossfades the body content. Closing returns focus to the card.

## §8 Outro and footer

The outro is a full-viewport dark stage with the heading `Have an idea in mind? Feel free to contact.` in display type. Scattered across a bounded drag area are three folder objects labelled `Party!`, `CV`, and `Playlist`, drawn as simple folder shapes with mono labels. Each folder can be dragged with inertia inside the stage; dragging one over a circular target badge scales the badge up, and dropping it there opens a small modal with a fictional message and a link. Releasing a folder elsewhere lets it glide back toward its home position. Below, a `Back to Top` control with an upward arrow returns to the hero with smooth scrolling.

The footer is a full-viewport charcoal stage. It repeats the wordmark `Design & Dev by Mara Vell`, social links labelled `Instagram` and `LinkedIn` with the same rollover label effect as the header, and the email address `hello@maravell.example` set large in mono. Footer links point to `.example` addresses. The footer is the final stage; there is no content after it.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the measured values; anything else is marked not recorded.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Header | Visibility transition as header reveals | 300ms | ease-out | Rendered capture, both viewports |
| Hero entry | Cloned hero element | Scale-down keyframe animation, fills forwards | 1000ms | linear (keyframe ease) | Rendered capture, both viewports |
| Scroll / state change | Header text links | Transform rollover reveal | 200ms | ease-out | Rendered capture |
| Hover on service row | Small cube | Rotate to next face (transform) | 500ms | ease-out | Rendered capture + stylesheet |
| Hover on service row | Sibling service rows | Opacity drop and blur (filter) | 500ms | ease-out | Rendered capture + stylesheet |
| Hover on project card | Card arrow badge | Transform and colour change | 300ms | ease-out | Rendered capture |
| Hover on project card | Card badge disc | Background colour change | 200ms | ease-out | Rendered capture |
| Hover on outro folder | Folder object | Scale change | 300ms | ease-out | Rendered capture, desktop |
| Hover, general | Links and controls | All-property transition | 300ms | ease-out | Stylesheet (most common value) |
| Hover, general | Service rows, project cover layer | All-property / opacity transition | 500ms | ease-out | Stylesheet |
| Cursor label appear | Custom cursor | Opacity fade | 200ms | default | Stylesheet |
| Continuous | Rotating badge element | Full 360-degree rotation, infinite | 2000ms | linear | Stylesheet keyframes |
| Preloader sequence | Counter, layers, header labels | Count to 100, layers slide away, labels rise with 30ms stagger | 1000ms per move | expo.out | Script literal |
| Preloader exit | Black background layer | Slides up and clears | 1200ms | expo.out | Script literal |
| Scroll past hero | Header and hero bottom bar | Blend mode switch to difference | 800ms | power3.out | Script literal |
| Pointer move | Custom cursor label | Follows pointer with lag | 900ms | power3 | Script literal |
| About open | Overlay backdrop | Opacity fade in | 300ms | power3.inOut | Script literal |
| About open | Overlay card | Slides and rotates in from lower right | 800ms | power3.out | Script literal |
| Project modal open | Backdrop | Opacity fade in | 250ms | power2.out | Script literal |
| Project modal open | Modal panel | Clip window expands, two steps | 600ms then 1000ms | expo.inOut | Script literal |
| Project modal open | Modal content | Rises and fades with 30ms stagger | 1000ms | expo.out | Script literal |
| Project switch in modal | Modal body | Crossfade between projects | 300ms | default | Script literal |
| Folder drag over target | Target badge | Scale up / back down | 200ms | default | Script literal |
| Folder release | Folder object | Glides back home | 400ms | power2.out | Script literal |
| Smooth scrolling | Whole page | Inertial scroll smoothing | 1200ms | exponential decay curve | Script literal |
| Hero cube idle rotation | Large cube | Continuous slow rotation | not recorded | not recorded | Observed behaviour only |
| Marquee band | Hero title ticker | Constant horizontal travel | not recorded | linear assumed | Observed behaviour only |
| Projects title pan | Wide sticky title | Horizontal travel tied to scroll | not recorded | scrubbed | Observed behaviour only |

## Responsive

The layout is fluid rather than breakpoint-driven: type, margins, cube size, and outro imagery all scale with viewport width through clamp expressions, and the reference range runs from 320px to 1440px. A small number of explicit breakpoints exist at 478px, 768px, and 1024px. On narrow screens the header keeps only the wordmark and the about/contact links, service rows stay single-line at reduced fluid size, project cards stack in one column, and the about overlay columns stack vertically. Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured with genuine animation activity in each, and the mobile page height was slightly shorter than desktop, which matches the fluid scaling. Hover-only states (service cube faces, card dimming, cursor label) must have tap equivalents, and the custom cursor label is hidden on touch devices. Exact mobile arrangements of the outro folders and the modal gallery were not separately verified beyond the capture, so keep them simple: folders remain draggable within the stage, and the modal gallery remains swipeable with visible arrows.

## What does not exist

- No blog, news section, or article pages.
- No shop, pricing table, booking form, or checkout.
- No contact form; contact is a mail link only.
- No search, filters, or category pages for projects; the five cards are the whole list.
- No testimonials, client logo wall, or statistics counters beyond the preloader percentage.
- No light/dark theme toggle; stages alternate dark and light by design.
- No newsletter signup and no popups of any kind.
- No separate about page; the about content lives only in the overlay.
- No footer navigation columns; the footer is wordmark, two social links, and email.

## Build

Build one self-contained page. Structure it as: preloader layer, fixed header, hero stage, statement/showreel stage, services stage, projects stage, outro stage, footer, about overlay, project modal, folder modal, custom cursor label. Use semantic landmarks, real buttons for overlay and modal triggers, and labelled placeholder boxes for every image and video. Implement the cubes with CSS 3D transforms (six faces, preserve-3d) driven by script for drag and idle rotation. Implement the marquee, rollover labels, and card states with CSS transitions at the measured durations, and the preloader, overlay, modal, and folder physics with a small script using the easings named in §8A. Smooth scrolling may be added with the measured 1200ms inertial feel, but native scrolling must remain fully usable if the script is removed. Everything must degrade gracefully: no script means no preloader, all sections visible, overlays reachable as plain content or omitted, and all links still functional.

## Verify

- Load the page: preloader counts to 100 in bracket format, clears, and the hero cube, marquee, and header are visible and interactive.
- Hover each service row: the small cube turns to a new face within about half a second and sibling rows blur and dim; keyboard focus produces the same state.
- Open and close the about overlay by button, backdrop, and Escape; focus returns to the `(About)` control.
- Open each project card: the modal expands from a central clip window, the gallery arrows and keyboard move between slides, switching projects crossfades, and Escape closes.
- Drag each outro folder: it follows with inertia, the target badge scales when hovered by a folder, dropping on the target opens its modal, and releasing elsewhere glides it home.
- Check the palette: only the four measured hex values appear, plus placeholder greys.
- Check at 390px wide: no horizontal scrolling, header links reachable, cards stacked, modal usable, cursor label absent.
- Enable reduced motion: no preloader count, no marquee travel, all content in final state.
- Confirm every email and external link uses a `.example` address and every media slot is a labelled placeholder.
