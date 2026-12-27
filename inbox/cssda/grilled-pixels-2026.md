---
title: Jonas Vale Design and Engineering Portfolio
sourceUrl: https://www.grilledpixels.com
siteType: Portfolio
author: tole
tags: portfolio, dark, red-accent, case-studies, marquee
---

# Jonas Vale Design and Engineering Portfolio

## Role
You are a front-end developer rebuilding a senior designer-developer's portfolio homepage as a static, self-contained page. All names, project titles, copy and imagery are fictional placeholders; use placeholder images from a `.example` host (for example `https://images.example/vale-case-01.jpg`) and never hotlink real photography or video.

## Goal
Recreate the feel of a dark, award-chasing personal portfolio: a percentage loader, a fixed header, an oversized name hero, a services list, a giant manifesto headline with multiplier stats, six full-bleed case-study chapters each headed by a repeating title marquee, and a loud call-to-action footer. A contact overlay and a persistent "Hire me today" pill sit on top of everything. The page reads as one long cinematic scroll with staggered word rises, slow fades and very slow marquees.

## Rules
- Fictional identity only: call the person "Jonas Vale" everywhere; invent all six project names, descriptions and tag lists.
- No cookie or consent banner, no marketing popup, no chat widget.
- No real form submission, audio playback, video streaming or booking: those controls are inert visual states with a simulated success message.
- Keep every animation timing from the motion table; anything marked "not recorded" must not be given an invented duration.
- Use only the seven palette colours listed in §1.

# Replica Specification

## §1 Palette and type
Measured palette (maximum seven): signal red `#ee344a`, white `#ffffff`, black `#000000`, near-black panel `#0d0d0d`, deep indigo `#0f0b2d`, violet `#3a189c`, pale grey `#f1f1f1`. Black and near-black dominate; red is the single loud accent for buttons, highlights and hover states; indigo and violet appear only as dark gradient washes behind individual case chapters, fading to transparent. White text sits at full strength for headings and at reduced opacity for secondary copy; hairlines and card fills are white at roughly 6% opacity.
Type: one neo-grotesque sans in regular, medium, bold and italic for display and body, paired with two monospace families for labels, tags, counters and buttons. The root size is 62.5%, so body copy sits around 1.2–1.6rem, service rows around 1.8–2.4rem, and display lines scale through roughly 4.8rem, 6.4rem, 9.6rem and 14rem up to a viewport-clamped hero size. Corners are essentially square; the only rounded shapes are pill buttons.

## §2 Loader, header and contact overlay
On load a loader shows a large percentage counter starting at "0%" over the dark background, then clears to reveal the hero. The fixed header carries a small animated SVG monogram at the left, centre-right links "Projects", "About" and "Blog", and two pill buttons, "Contact" and "Get an estimate" (the estimate button is the red one). Nav links and buttons shift colour on hover with an underline-style width sweep. On mobile the links collapse behind a menu toggle that opens a full-screen list with "Contact" and "Get an estimate" stacked beneath.
"Contact" and "Get an estimate" open a full-screen overlay headed "Leave your details", with three selectable enquiry types ("Freelance", "Job/Contract", "Other"), required Name, Email and Message fields, a "Send" button that shows a "Sending…" state, a "Close (esc)" control, social links, and a success state reading "Thanks! I'll be in touch within the day." A red "Hire me today" pill stays pinned near the bottom of the viewport while scrolling.

## §3 Hero and services
The hero is a full-viewport dark stage: the name set huge on two lines ("Jonas" / "Vale") with "Design &" / "Engineering" as a companion block, words rising into place with staggered delays. Below, a "What I do" block states "I create high-impact digital experiences for brands, websites and digital products", followed by a "Services" list: Branding; Creative Direction & Strategy; UX / UI Design; Web Development; eCommerce, Product, 3D, WebGL; Video & Animation. A showreel area carries a centred "Play" control over a poster image. The manifesto headline follows in very large type across three lines: "I bring the / unexpected / to brand & digital / experiences", with the middle word emphasised, and three multiplier stats ("×2", "×8", "×26") beside small award-style marks. The "What I do" services block repeats once more before the cases begin.

## §4 Six case chapters
Six case chapters follow, each with the same anatomy: a horizontal marquee repeating the project name separated by bullet dots, a large cover image or video poster, two short paragraphs of first-person case copy, a wrapped row of monospace discipline/tool tags, and an action row with "View project" (or "Coming soon" on the first case), the word "or", and a "Listen" audio control with a "00:00" time readout. Invent six fictional cases in this order of flavour: (1) a SaaS inspiration-collection app for designers, marked "Coming soon"; (2) a large-scale gaming metaverse hub; (3) a web3 engineering agency site with 3D exploration; (4) an invoicing app for freelancers turned SaaS product; (5) a wellness-retreat booking experience; (6) a nature photographer's award-winning portfolio; and close the run with a luxury agency site built around conversational forms if space allows a seventh visual beat — otherwise fold that flavour into case six. Each chapter background is a dark vertical gradient wash (black, indigo, violet or near-black) fading out at the bottom, and cover images fade in as chapters enter.

## §5 Footer call to action
The footer opens with two huge stacked actions, "BOOK A CALL" and "GET AN ESTIMATE", then a meta row: "Copyright © 2026 • All rights reserved" and "Cases (6) • Archive (76)". Beneath, a very slow marquee repeats "Let's work together •" across many lines/rows. Small fixed controls for "Unmute" and "Say Hi" sit at the viewport corners. Keep the footer black with white type and red hover accents.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Loader monogram / word spans | Rise from translateY(110%) with a slight overshoot to rest, delays 200ms and 400ms | 400ms | cubic-bezier(0.43, 0.195, 0.02, 1) | CDP |
| Page load | Hero headline words and their underline blocks | Staggered rise/fade, delays stepping 0–600ms in 100ms increments | 800ms | linear (effect level) | CDP |
| Page load | Header and first section | Transform settle into place | 1200ms | cubic-bezier(0.43, 0.195, 0.02, 1) | CDP |
| Page load | Hero supporting blocks | Opacity fade-in, delays 800–1200ms | 600–1000ms | cubic-bezier(0.8, 0, 0, 1) | CDP |
| Always (loop) | Animated SVG monogram groups | Small positional drift cycle, repeating indefinitely | 4000ms | linear | CDP |
| Always (loop) | Case-title and footer marquees | Horizontal scroll of one full copy width, repeating indefinitely, mostly paused until in view | 200000ms | linear | CDP |
| Hover | Nav links and header buttons | Colour change | 600ms | cubic-bezier(0.8, 0, 0, 1) | CDP |
| Hover | Link underline pseudo-elements | Width and colour sweep | 600ms | cubic-bezier(0.8, 0, 0, 1) | CDP |
| Hover | Button background pseudo-element | Colour fill | 1000ms | cubic-bezier(0.8, 0, 0, 1) | CDP |
| Hover | Icon/arrow pseudo-elements | Opacity toggle | 250ms | ease-out | CDP |
| Showreel hover/state | Centred play controls | Opacity fade | 1000ms | ease | CDP |
| Image enter | Case cover images | Opacity fade-in | 500ms | ease | CDP |
| Overlay open/close | Contact overlay panel and its button | Web-animation entrance | 400–450ms | ease-out / cubic-bezier(0.43, 0.195, 0.02, 1) | CDP |
| Hover | Cards and media frames | Filter change | 500ms | ease-in-out | CSS |
| Invalid submit | Form feedback icon | Shake (rotate ±20deg with slight scale) | 600ms | ease-in-out | CSS |
| Scroll | Case chapters, manifesto, stats | Scroll-driven reveals and parallax | not recorded | not recorded | not recorded |
| Click | Listen audio controls, Unmute, Play showreel | Playback state change | not recorded | not recorded | not recorded |
| Load | Percentage counter | Count from 0% to complete | not recorded | not recorded | not recorded |

## Responsive
Breakpoints cluster at 320px, 700px, 1024px, 1200px and 1400px, with hover-only effects gated behind hover-capable pointers. Below 1024px the header links collapse behind the menu toggle; below 700px the hero name, manifesto and footer actions scale down to fit 390px without horizontal overflow, service rows stack, case tag rows wrap tighter, and the "Hire me today" pill remains reachable. Marquees and the monogram loop run at both sizes; the same staggered word rise plays on mobile.

## What does not exist
No cookie/consent banner, no newsletter block, no pricing table, no testimonial carousel, no blog index on this page, no light mode, no real checkout, account system or search. Do not invent any of these.

## Build
Build one static page (semantic HTML, one stylesheet, small vanilla JS for the loader counter, overlay, menu, marquees and scroll reveals). Use `.example` placeholder image URLs with descriptive alt text. Implement the loader, staggered word rises, hover sweeps, marquee loops and overlay exactly at the §8A timings; for "not recorded" rows use plain class toggles or IntersectionObserver fades without claiming a measured duration. Keep the DOM order exactly as §2–§5.

## Verify
Check at 1440×900 and 390×844: loader percentage appears then clears, header links and both pill buttons present, hero name and services render, manifesto with three multiplier stats shows, six case chapters each carry marquee, cover, two paragraphs, tags and View/Listen actions, footer actions and slow marquee close the page, contact overlay opens and closes with Escape, no consent banner appears, no horizontal scroll on mobile, and every animation duration matches §8A with nothing invented for "not recorded" rows.
