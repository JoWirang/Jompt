---
title: Pondbloom Club
sourceUrl: https://algaeexplorers.org
siteType: SaaS & Product
author: tole
tags: kids science, interactive simulation, classroom quiz, home lab, ecology
---
# Pondbloom Club

## Role
You are a front-end builder recreating a playful, classroom-ready interactive science site for children aged roughly five to fourteen, their teachers, and families learning at home. Build a single-page application feel: one long, bright page whose centrepiece is a set of tappable pond-ecology simulations, organised by age band, with a friendly round green cell mascot and a small fish companion who narrate, react, and read lessons aloud.

## Goal
A child should be able to pick their age band, poke at sunlight, temperature, and nutrient controls, watch the pond change, answer short detective questions, and — for the oldest band — follow a guided build for a small living culture bottle at home. A teacher should be able to open a class quiz, tally raised hands, and print a worksheet. Everything must feel like a toy laboratory: chunky rounded cards, pill buttons, emoji-style markers, speech bubbles, and constant gentle motion.

## Rules
- Invent all copy, names, prices, and figures in the spirit described; use the fictional brand, mascots, and labels given here.
- Media are labelled placeholder boxes (for example `[video placeholder: what is pond green?]`); never hotlink real assets.
- Contact and community links use `.example` addresses only, such as `hello@pondbloom.example`.
- No consent banner of any kind.
- Motion timings come only from the Motion Table; anything not listed there is not recorded and must not be given an invented duration.
- Keep tap targets large, text short, and every simulation understandable without reading a paragraph first.

# Replica Specification

## §1 Palette and type
Measured accent colours, used as flat fills, glows, and gradient stops on a near-white and pale-mint ground with deep slate ink described in words: emerald `#10b981`, deep emerald `#059669`, teal `#14b8a6`, blue `#3b82f6`, sky `#38bdf8`, amber `#f59e0b`, and white `#fff`. Warm amber and yellow washes mark warnings and nutrient themes; rose washes mark danger states; both are described in words rather than given extra hex values. Type is a rounded, chunky display sans for headings, buttons, and badges — soft terminals, heavy weights, tight tracking — paired with a clean humanist sans for body copy and a monospace for readings, ratios, and meter values. Body text is small and dense by adult standards (many 11–14px labels, 12px captions, 16–24px card headings, one 30–36px page heading), always semibold or bold. Corners are generously rounded throughout: pills for badges and toggles, roughly 12px on small cards, 16px on panels, 24px on hero containers. Borders are 1–2px tinted lines in the same hue family as their card, with soft coloured shadows rather than grey ones.

## Header and age-band switcher
A slim sticky header carries a round green mascot mark in a labelled placeholder box, the wordmark with a small pill reading "Ages 5–14 Lab", and a prominent pill button that opens the class quiz. Below it, a three-way segmented switcher chooses the experience: "Little Explorers" for the youngest band, "Ecosystem Detectives" for the middle band, and "DIY Home Lab" for the oldest. The active segment is a filled emerald or teal pill with white text; switching swaps the whole page body below while the header and quiz button stay put. A short hero strip under the switcher states the promise in one rounded-display line — interactive pond science for young explorers — with two or three trust pills such as "Classroom ready", "Adult supervision for home builds", and "Free for schools and homeschool".

## Youngest band: pond play lab
The youngest view opens with "Meet Pippa, the happy pond cell!" beside a large rounded pond scene placeholder: layered blue-green water, a sun, drifting bubbles, Pippa the round green mascot, and Milo the little fish. A hint pill invites tapping the sun, the mascot, the water, or the fish; each tap swaps a speech bubble with a short spoken-style line and a "Hear Pippa" / "Hear Milo" button. Under the scene, three chunky control groups — Sunshine (Cloudy / Sunny / Hot), Temperature (Chilly / Cozy / Boiling), and Yummy Snacks (a sprinkle button plus a Clean reset) — drive the scene: Pippa smiles and bubbles in cozy sun, shivers in the cold, wilts in heat, and multiplies into green soup when overfed, while Milo's bubble reports oxygen comfort or distress. Below, a mini-lesson grid of six tappable cards (tiny water plants, sunbeam catchers, tiny-to-giant, fresh-air makers, pond food, planet cleaners) each flips or expands to a one-line quote and a read-aloud button, with a voice tip banner noting audio is on.

## Middle band: ecosystem detective story
The middle view is a four-step mystery, "How does pond green take over?", with a progress bar of four labelled steps — nutrient wash-in, green blanket, crash and sink, oxygen theft — and Back / Next buttons plus tappable step cards. Each step pairs a scene placeholder (rain over fields, a surface blanket blocking light, sinking flakes like underwater snow, bacteria consuming bubbles at the lakebed) with a two-sentence summary, a fun-fact callout, a listen button, and one detective question with two or three answer buttons that respond with a celebratory or corrective bubble. Interleaved mini-labs include: a multiplier lab where one unit of nutrient becomes five hundred units of green growth with weight comparisons (pandas, pianos, a small car); a blackout simulator toggling clear water versus dense blanket, showing light percentage by depth and a five-second skim-hole; a sinking simulator with a button that drops the surface layer in stages; and an oxygen-rescue lab with a dissolved-oxygen meter, bacteria level buttons, and a spectrum bar split into lethal, caution, and optimal zones. A "big science word" card teaches the long name for lake suffocation with syllable breakdown, a pronunciation button, and a four-icon cause chain. A leaky-barrel panel explains limiting nutrients: four staves (nutrient A, nutrient B, sun, temperature) with sliders and preset buttons, water spilling at the shortest stave. Advanced file tabs cover the cell recipe ratio, three lake-healing tools (wetland sponge, solar bubbler, zero-nutrient lawn), and spotting blooms from orbit versus a clarity disk lowered into the water.

## Oldest band: simulation and home lab
The oldest view leads with a three-step lake-health simulation: set conditions with preset buttons (clear lake, shady trees, farm runoff) or sliders for sunlight, temperature, and two nutrients; choose a duration; run it and watch population and dissolved-oxygen readouts, a limiting-factor indicator, and Milo's health verdict update, with reset. Below, a guided home-lab build turns an ordinary bottle into a living culture: stat pills (about 45 minutes, a modest invented budget, ten days to harvest), a labelled anatomy diagram placeholder (air pump, exhaust plug, airstone, check valve, drip loop, lamp), a gather-your-gear checklist with tick boxes and buy-or-setup buttons, a four-step assembly sequence, a day-one-to-day-ten growth slider, a clarity-stick ripeness test, a filter harvest guide, and a troubleshooting list (pale culture, stopped bubbles, contamination) with safety notes about water, power, and adult supervision. Supporting panels compare light sources, explain continuous aeration and gas exchange, give the nutrient ratio, and offer four hands-on experiment protocols as cards. Prices, where shown, are invented round figures in a single currency and clearly part of the fiction.

## Class quiz dock and worksheet
A floating pill docked at the lower right, labelled with an apple marker and "Class Quiz", unfolds into a panel: age-band tabs, warm-up versus debrief toggle, one question at a time with large answer buttons, hint and takeaway lines, a teacher hand-raise tally mode with reset, previous/next navigation, a celebrate button, and a print-worksheet flow offering a blank student sheet or a teacher answer key with name, date, period, and score fields. The dock folds away to a slim tab and never covers the header. Quiz cards glow gently in emerald, blue, or teal variants to invite a tap.

## Explainers, footer, and community
Tappable explainer dialogs open over a dimmed, blurred backdrop: "What is pond green?" with pronunciation, a video placeholder, and a few-versus-too-many comparison; and the big-science-word dialog described above. Each has a read-aloud button and a friendly closing button. The footer repeats the wordmark, a one-line mission, safety and educational-use notes, and placeholder community links on `.example` addresses, plus a social-card preview panel showing a labelled 1200×630 placeholder. Nothing in the footer asks for payment or an account.

## §8A Motion Table
Rendered capture evidence (22 Dec 2026, desktop 1440×900 and mobile 390×844, load + stepwise scroll + hover pass; no enter-gate or menu/tab/carousel click targets were present, so no clicks were made and the other age bands were not switched during capture): genuine CDP `animationStarted` events after excluding consent/loader/preloader/spinner/skeleton/progress artefacts (none found, zero exclusions) were 104 desktop (105 raw events, 104 started, 1 canceled) and 10 mobile (10 raw, 10 started). Rendered-verified rows below are the floating mascot/badge loop, the amber/emerald/teal lesson-card glows, the mobile quiz-dock glow, the pulse/ping/bounce ambient loops, and the 150ms/300ms hover transitions, with duration and easing taken from CDP/WAAPI. Every other row is a measured-CSS fallback from terminal inspection of the homepage stylesheet, labelled as such in its notes, because that state (another age band, a dialog, a cold/overfed scene) did not render during capture.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Ambient loop | Mascot and floating badges | Rise 8px and tilt 2 degrees, then return | 3000ms | ease-in-out, infinite (rendered capture, both viewports) |
| Cold state | Mascot | Rapid shiver, ±2px jitter | 120ms | infinite while cold (measured-CSS fallback) |
| Ambient loop | Quiz invitation cards | Lift 2px with a swelling emerald, blue, or teal glow shadow | 2600ms | ease-in-out, infinite (emerald variant rendered capture, mobile; other variants measured-CSS fallback) |
| Ambient loop | Youngest-band lesson cards | Brightness and inner-glow breathing in amber, teal, or emerald | 3000ms | ease-in-out, infinite (rendered capture, both viewports) |
| Ambient loop | Hero promise line and small status labels | Opacity pulse | 2000ms | cubic-bezier(0.4, 0, 0.6, 1) at midpoint, infinite (rendered capture, both viewports) |
| Ambient loop | Live-status dot halo | Expanding ring fading out | 1000ms | cubic-bezier(0, 0, 0.2, 1), infinite (rendered capture, both viewports) |
| Ambient loop | Hint pill and its marker | Vertical bounce | 1000ms | cubic-bezier(0.8, 0, 1, 1) / cubic-bezier(0, 0, 0.2, 1), infinite (rendered capture, both viewports) |
| Ambient loop | Sinking flakes in lake scene | Drift down about 54px with side sway and fade | 2200ms | cubic-bezier(0.4, 0, 0.6, 1), infinite (measured-CSS fallback) |
| Ambient loop | Fast sinking flakes | Drift down about 58px, stronger sway | 1500ms | cubic-bezier(0.35, 0, 0.65, 1), infinite (measured-CSS fallback) |
| Step advance | Step badge | Scale to 1.08 with an indigo ring glow | 750ms | ease-in-out, two iterations, forwards (measured-CSS fallback) |
| Call to action appears | Primary button | Fade in, scale 0.92 to 1, rise 8px | 350ms | cubic-bezier(0.22, 1, 0.36, 1), forwards (measured-CSS fallback) |
| Guide hint | Travelling guide marker | Slides left about 68px or down about 52px, fading at both ends | 1050ms | cubic-bezier(0.22, 1, 0.36, 1), forwards (measured-CSS fallback) |
| Step focus | First-step panel | Pulsing sky ring and shadow spotlight | 2400ms | ease-in-out, forwards (measured-CSS fallback) |
| Ambient loop | Home-lab lamp | Opacity breathing with a warm drop-shadow glow | 3600ms | ease-in-out, infinite (measured-CSS fallback) |
| Ambient loop | Light particles toward culture | Travel 130px horizontally, fading in and out, staggered delays of 700ms, 1300ms, and 1900ms | 2200–2800ms | linear, infinite (measured-CSS fallback) |
| Ambient loop | Air line in anatomy diagram | Dashed stroke flows toward the bottle | 1400ms | linear, infinite (measured-CSS fallback) |
| Ambient loop | Bubbles in culture bottle | Rise 165px, scale 0.7 to 1.15, staggered delays up to 1850ms | 1900–2700ms | ease-in, infinite (measured-CSS fallback) |
| Ambient loop | Exhaust vapour | Rise 22px, scale to 1.6, fade out | 1800ms and 2200ms | ease-out, infinite, second delayed 900ms (measured-CSS fallback) |
| Ambient loop | Air pump body | Sub-pixel vibration | 100ms | ease-in-out, infinite (measured-CSS fallback) |
| Ambient loop | Indicator light | Blink to 35% opacity | 1200ms | ease-in-out, infinite (measured-CSS fallback) |
| Loading / attention dots | Three dots | Bounce, staggered by 100ms steps | 600ms | infinite (measured-CSS fallback) |
| Hover / press | Buttons and cards | Colour, shadow, border-colour, rotate, and scale transitions; press shrinks slightly | 150ms and 300ms rendered; 200ms or 500ms by component (measured-CSS fallback) | cubic-bezier(0.4, 0, 0.2, 1) (rendered capture, desktop hover pass); most interactive elements use 300ms |
| Dialog open | Explainer dialog and backdrop | Fade in | 200ms | not recorded beyond duration (measured-CSS fallback) |
| Scroll reveal, page transitions, slider thumb physics | — | not recorded | not recorded | not recorded |

## Responsive
Breakpoints measured in the stylesheet step at 640px, 768px, 1024px, 1280px, and 1536px, with extra fine steps between 340px and 540px for small phones and a landscape-orientation variant. Layouts are single-column on phones, two columns from 640px for lesson and answer grids, three columns for control groups, and four for step and protocol cards on wide screens. The quiz dock, header quiz button, and segmented switcher remain reachable at phone width, with labels truncating rather than wrapping. Desktop 1440×900 and mobile 390×844 were rendered and scrolled in the 22 Dec 2026 capture; tablet behaviour between 768px and 1024px is inferred from those breakpoints rather than directly observed. Reduced-motion preferences are honoured in the stylesheet and must disable the ambient loops.

## What does not exist
No accounts, login, checkout, payment, or real prices. No real video, photography, logos, or external embeds — placeholders only. No consent banner, no newsletter form, no comments, no search, and no dark mode. Read-aloud, printing, and tally features are interface states to build, not services to connect.

## Build
Build one self-contained page with three switchable age-band views, the quiz dock, and the explainer dialogs. Implement the pond scene, lake scenes, and bottle anatomy as layered labelled placeholder boxes with CSS shapes for bubbles, flakes, particles, and meters so every Motion Table loop has something to animate. Wire controls to visible state changes: mascot expression and speech, blanket coverage and light percentages, sinking stages, oxygen meter and zones, barrel spill level, simulation readouts, checklist ticks, growth slider, quiz navigation and tally, and worksheet print view. Use only the seven measured hex colours plus tints and shades described in words.

## Verify
Check that all three age bands switch cleanly, every control changes its scene or readout, quiz answers give feedback, the dock folds and unfolds without covering content, dialogs open and close, and the page holds together at phone, tablet-inferred, and desktop widths. Confirm each Motion Table duration and easing matches the built CSS exactly, that no unlisted animation has an invented timing, that reduced-motion stops the ambient loops, and that no real brand, domain, person, product, or price appears anywhere in the build.
