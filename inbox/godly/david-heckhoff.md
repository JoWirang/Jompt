---
title: Milo Varen — Interactive 3D Developer Portfolio
sourceUrl: https://david-hckh.com
siteType: Portfolio
author: tole
tags: portfolio, webgl, 3d, scroll, developer
---

# Milo Varen — Interactive 3D Developer Portfolio

## Role
You are a front-end developer building a single-page portfolio for a fictional creative developer who specialises in interactive 3D web experiences and real-time applications. The page is a scroll-driven stage: a stylised 3D room and avatar stay pinned behind the content while hero, about, selected-work and contact chapters pass over them.

## Goal
Recreate the feel of a playful, technically showy developer portfolio on a warm beige ground. A short logo preloader fills and fades, a huge two-line name sits over a real-time 3D room scene, an about chapter switches the scene into a cyan hologram "lab" mode with pixel-font data boxes, a grid of themed project cards follows, and the page closes with a full-height contact chapter and a quiet footer. Smooth scrolling, a custom cursor, subtle interface sounds (muted by default behind a toggle) and scroll-scrubbed camera moves tie it together.

## Rules
- All names, projects, copy and artwork are fictional. Use labelled placeholder panels for project imagery and a simple low-poly room/avatar built from primitives; never real screenshots, logos or models.
- External links and any contact address use `.example` destinations only, e.g. `https://work.example/project-one` and `hello@varen.example`.
- Do not add a cookie banner, newsletter popup, pricing, accounts, blog or checkout.
- Motion values come only from the Motion Table below; where it says "not recorded", choose a tasteful equivalent without claiming a measured duration.
- Keep navigation keyboard reachable, honour reduced-motion preferences for looping indicators, and keep the 3D canvas decorative (aria-hidden) so text remains fully usable without it.

# Replica Specification

## §1 Palette and type
Measured palette (seven values maximum): warm beige page background `#f5efe6`, deeper beige theme tone `#dfd1bc`, near-black warm ink `#2d2a24`, muted brown-grey secondary text `#5f5646`, a vivid orange accent `#ff8400` for calls to action, hologram cyan `#0086bb` for the about/lab chapter, and white `#ffffff` for text on dark and coloured surfaces. Individual project cards each carry their own theme colours (deep blue, green, red, yellow and near-black variants), applied through per-card CSS variables for background, text, accent and hover. Type pairs a geometric humanist sans — regular 400, bold 700 and black 900 — for headlines and body, with a pixel/bitmap-style monospace (400/700) reserved for the hologram about boxes and small technical labels. Letter-spacing is slightly open (about 0.02em); title line-height is 1.1 and copy line-height 1.3. Title sizes step through a measured scale of 18, 22, 28, 44, 56, 72, 88 and 112px; body sizes run 12–26px. Layout uses a 12-column grid, 16px outer padding, gaps of 18px rising to 36px on wide screens, radii of 6/12/16/24px, and a 72px header height.

## §2 Preloader
On load the whole viewport is covered by the beige background with a centred geometric cube-like logo mark (about 56×61 units) drawn twice: once at 30% opacity, and once clipped by a mask whose rectangle scales up from the bottom as assets load, so the mark appears to fill with ink. When loading completes the overlay fades out and is removed; the header and hero settle in behind it. No percentage counter or spinner is shown.

## §3 Header and custom cursor
A fixed header holds a small logo mark at the left, a centred pill of three text links — About, Projects, Contact — with an animated underline/bar marking the chapter currently in view, and at the right an orange "Get in touch" button, a round music/sound toggle with a speaker icon whose sound waves animate when active, and an EN/DE language switch. Header colours invert (dark text becomes light) when a dark project theme is behind it, and the centred pill slides up out of view on project detail views. On fine-pointer devices the native cursor is replaced by a custom one with several states: a black circle, a white circle, a plain arrow over cards, and an external-link arrow over outbound links, scaling up over interactive elements.

## §4 Hero — sticky 3D room
The first chapter is a full-viewport hero inside a tall sticky intro wrapper. The fictional developer's first and last name stack in two lines of black-weight type at the largest title size, with a "Web Developer" banner label that repeats/scrolls as a ticker strip. Behind and around the type sits a real-time 3D scene: a cosy low-poly room (desk, chair, shelf, plant, carpet, framed picture, a small bird/penguin figure) with a stylised avatar who idles, waves on entry, and reacts as scrolling begins. A scroll indicator sits at the bottom: on desktop a mouse outline (22×34px, pill radius) with a dot travelling inside it; on mobile a swipe-up arrow. As the visitor scrolls, the hero copy drifts and fades while the camera moves through the room toward the about chapter; these scroll-scrubbed moves are continuous, not timed tweens.

## §5 About — hologram lab
The about chapter keeps the canvas pinned (the spacer is about 250 viewport-heights tall) and restyles the scene as a cyan hologram: the avatar and room are re-lit in blues, floating icon sprites appear, and the copy is set in the pixel monospace in pale cyan over the scene. Content is arranged as projected data boxes with thin borders and corner notches: a description box (name, location line with a pin icon, and a short paragraph about building interactive 3D experiences and real-time apps), a details box with icon rows, and a services box listing five items — 3D & WebGL, Node & WebSockets, React & Vue, Kubernetes & Redis, Real-time Multiplayer. A progress counter with a thin bar and percentage tracks how far through the about sequence the visitor has scrolled. Headings and labels use a character-scramble "appearing text" effect as they enter.

## §6 Selected projects
After the intro, a "Selected Projects" title block with its own ticker banner introduces a vertical stack/grid of large preview cards (six fictional projects). Each card is a rounded (24px) themed panel with a top row (index/label and a round arrow button), a big project title, a one-line description, technology tags, and a large image area; decorative notch cut-outs sit at the card's lower corners. On hover a soft halo panel behind the card fades in, the image container shifts/scales slightly, and the custom cursor becomes an arrow. Clicking a card opens a project detail view: the home wrapper scales down slightly as it leaves, the project background colour floods in, the project title rises from behind a mask, and the detail page offers hero media, tags, live-view and source-code buttons, alternating image/text blocks, captioned media, feature lists and a "next project" footer card. For this replica the detail view may be a single reusable overlay populated from card data.

## §7 Contact and footer
The contact chapter is a full-viewport scene of its own: the 3D avatar returns in a sleeping/waking pose beside a huge black-weight "Let's work together" headline and a prominent contact button linking to `hello@varen.example`, with social links nearby. The footer is quiet and small: legal and privacy links, a credits line (including a music credit), a language note, and a back-to-top button with an upward arrow, separated by a notched edge echoing the project cards.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Load | Preloader logo mask rectangle | scaleY fill from bottom, repeated steps | 300ms per step | ease-in-out | rendered |
| Load complete | Preloader overlay | opacity fade out | 300ms | ease-in-out | rendered |
| Load | Header pill | opacity/transform settle in | 300ms | ease-in-out | rendered |
| Idle loop (desktop) | Scroll-indicator mouse dot | translateY 0 to 3px, alternate, infinite | 1000ms | linear | rendered |
| Idle loop (mobile) | Swipe-up arrow | translateY 0 to -10px, alternate, infinite | 1000ms | linear | rendered |
| Hover | Buttons, links, music toggle, cursor states | background-color / color / fill / opacity / transform | 100ms | ease-in-out | rendered |
| Hover | Project card halo and image container | opacity fade, slight transform | 100–200ms | ease-in-out | rendered |
| Scroll (chapter change) | Header links and active bar | color and bar transform | 200ms | ease-in-out | rendered |
| Scroll | Hero copy, camera, avatar, about boxes, progress bar | scrubbed drift, fade and camera move | not recorded | not recorded | scroll-driven |
| Enter view | About headings/labels | character-scramble appearing text | not recorded | not recorded | script literal only |
| Route change | Home wrapper | scale 1 to 0.95 (out) / 0.95 to 1 (in) | 500ms | cubic-bezier(0.6, 0, 0.25, 1) | measured CSS |
| Route change | Project hero title | translateY 100% to 0 from mask | 500ms | cubic-bezier(0.6, 0, 0.25, 1) | measured CSS |
| Click | Nav links (About/Projects/Contact) | smooth-scroll to chapter | not recorded | not recorded | rendered interaction |

## Responsive
Breakpoints measured in the stylesheet: 480, 840, 1024, 1280, 1600 and 1920px. Below 840px the centred header pill is hidden (logo, contact button and toggles remain), the hero title drops to the 56px step, hero content is vertically centred with extra bottom padding so the 3D scene stays visible, project cards stack in one column with title/description full width, and the scroll indicator becomes the swipe-up arrow. From 840px the pill appears, titles step up (72px, then 88/112px at wider widths), about boxes spread across the 12-column grid, and project title blocks narrow to columns 3–8 on large screens. The canvas always fills the viewport width and large-viewport height; hover-only effects are gated behind hover-capable, fine-pointer media queries.

## What does not exist
No cookie or consent banner, no newsletter or marketing popup, no pricing, accounts, sign-in, search, blog, comments or checkout. There is no conventional top navigation menu beyond the three chapter links, no hamburger menu, and no text-only fallback page — the 3D canvas is integral, though all copy must remain readable if it fails. Sound never autoplays audibly without the visitor enabling the toggle.

## Build
Build a single-page app (any component framework) with a WebGL layer (Three.js-style) for the room/avatar scene, a smooth-scroll wrapper, and scroll-triggered chapter state driving the header bar, hologram mode and progress counter. Structure: preloader overlay, fixed header, custom cursor layer, sticky intro (hero + about over one pinned canvas), projects section, contact section, footer, and a project-detail overlay. Drive per-project theming with CSS variables. Keep all copy fictional, imagery as labelled placeholders, and links on `.example` domains.

## Verify
Check at 1440×900 and 390×844: preloader fills then fades; hero name and ticker sit over the 3D room; scrolling moves the camera, fades hero copy, switches to the cyan hologram about with pixel-font boxes and a rising progress percentage; header bar tracks About/Projects/Contact and nav clicks smooth-scroll; project cards show halo and cursor change on hover and open the detail overlay with the title rising from its mask; contact chapter and footer render with working `.example` links; no cookie banner appears at any point; reduced-motion stops the looping scroll indicator.
