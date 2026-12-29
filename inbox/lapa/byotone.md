---
title: Ondara Resonance
sourceUrl: https://byotone.com
siteType: Health & Wellness
author: tole
tags: dark, sound-bath, webgl, chapters, monospace
---
# Ondara Resonance

## Role
You are a front-end builder recreating a single dark, immersive homepage for a fictional live-frequency sound practice as a faithful structural replica with entirely invented branding and copy. Build one self-contained page: a sound-gate preloader, a fixed header with a lettered chapter rail (A–H), then eight full-height lettered chapters — intro, concept, benefits, science, testimonials, services, FAQ, contact — floating over a fixed generative WebGL-shaped backdrop with a grain texture, drifting frequency labels, and a live hertz readout in the footer. The mood is a dark instrument panel for the nervous system: near-black ground, white type, one pastel accent at a time, pill buttons with orbiting dots, and mono micro-labels everywhere.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, person, number, and sentence with the invented equivalents below. The visitor should understand, in order: their nervous system is overloaded and can be regulated; what the practice is; what a session feels like; why it works; what past guests say (with playable voice notes); what can be booked for body and space; answers to common questions; and how to send a signal back. It is an experiential brochure with booking exits, not a shop: no prices, cart, checkout, or account form.

## Rules
- Use only the fictional brand, chapter titles, people, and copy supplied here. Do not copy any real brand, person, company, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, e.g. `https://ondara.example/sessions`. Contact-style addresses use the same domain, e.g. `signal@ondara.example`.
- All photography, audio, and the generative backdrop are labelled placeholder boxes or a simple canvas/CSS stand-in with a small uppercase caption such as `[Placeholder: drifting frequency field]`. Voice-note players are drawn UI only; they must not load real audio.
- The opening gate offers "Enter with sound" and "Enter quietly"; either choice dismisses it. Never autoplay audible sound, and never build any cookie banner, consent dialog, newsletter popup, toast, or chat widget.
- Keep the palette to the measured hex values in §1. Accent colour shifts per chapter; never introduce a new hue.
- Motion timings must match the Motion Table exactly where a duration is given. Where it says "not recorded", use an instant change or a plainly labelled approximation, never presented as measured.
- Respect `prefers-reduced-motion`: stop the orbiting dots, drifting labels, dash travel, and typewriter reveals, and show all copy statically.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Page ground, cards, theme colour: `#191a1e`
- Primary text, outlines, hairlines at full strength: `#fff`
- Default accent (intro chapter, primary pill): `#acffce`
- Chapter accent, violet: `#a2a7ff`
- Chapter accent, cyan: `#89eefa`
- Chapter accent, yellow: `#ffe990`
- Chapter accent, pink: `#f4a2c3`

Secondary text and borders are white at reduced opacity steps (roughly 65/50/30/15/10/6 percent), never a separate grey hex. Accent changes cross-fade rather than snap (see Motion Table). A photographic grain texture overlays the whole page at low opacity as a fixed layer.

Type has three voices. Display headings use a mono-flavoured display face with tight, slightly condensed letterforms, sentence case, fluid sizes from about `clamp(2.5rem, 4.5vw, 4.5rem)` up to `clamp(4rem, 6.5vw, 8.5rem)` for the hero, weight 400. Body copy uses a clean humanist sans at roughly 1–1.125rem with generous leading and narrow measures. Labels, chapter letters, buttons, and readouts use a small uppercase monospace with letter-spacing, in bold and regular weights. Use generic system stacks (monospace display fallback, system sans, monospace) rather than loading any named commercial font.

Layout rhythm: an 8-column grid inside a container capped near 1800px, 16px side margins growing on wide screens, 8px gutters, spacing steps of 16/24/48/80/120px. Cards and panels use 8px corners; buttons and chapter badges are full pills/circles. Breakpoints measured at 550, 768, 992, 1200, and 1320px, with the main layout switch at 768px.

## §2 Preloader sound gate
First paint is a centred gate on the dark ground: the fictional wordmark, a short line ("Experience a new audio journey"), a recommendation to enable sound, a primary pill button "Enter with sound" with small dots orbiting its outline, and a quieter text button "Enter quietly" beneath. Choosing either fades the gate out and reveals the hero; the choice only toggles a sound-on state flag. A thin sound-wave glyph animates beside the gate copy.

## §3 Header and chapter rail
Fixed header: wordmark left (small circular mark plus name), centre/right a row of eight letter badges A–H linking to the chapters, then text links "Sessions", "About", "Contact". Each letter sits in a circle with a tiny dot orbiting it; the active chapter's badge fills with the current accent. On mobile the letter row collapses behind a "Menu" button opening a full overlay listing "Chapters" as "A. Intro" through "H. Contact", plus the three text links. Header text colour transitions on hover; the header stays legible over every chapter.

## §4 Chapter A — Intro (hero)
Full-height centred composition over the drifting backdrop. The headline is set word by word in huge display type across several lines, invented copy in the same shape: "Your / nervous / system / is / overloaded — / It's / time / to / regulate / it". Words reveal with a typewriter-style staggered fade. Beneath: one supporting sentence about live somatic experiences moving the body from stress to calm, a primary accent pill "Book a session", a secondary pill "Discover" scrolling to Chapter B, and a small animated scroll arrow. Floating mono labels naming brainwave bands (Gamma, Beta, Alpha, Theta, Delta) drift slowly at the edges, each paired with a chapter letter.

## §5 Chapters B–D — Concept, Benefits, Science
Each chapter follows one pattern: a large letter badge with orbiting dot, a display heading, one or two paragraphs, one pill link, floating band labels, and the accent colour rotating through the §1 set.
- B "A regulator for your nervous system": paragraph placing the practice at the convergence of breath work, somatic practice, and ambient listening; pill "Step inside".
- C "What to expect": a quoted-feeling paragraph about deep calm, renewed energy, vivid imagery, and emotional release; pill "Why it works".
- D "We are all harmonic beings": paragraph about composed live frequencies, spatial movement, and low vibration the body can follow; pill "See how it works".
Chapter containers fade/slide in on scroll; headings may use a clip-path reveal. A dashed circular outline with travelling dashes decorates section transitions.

## §6 Chapter E — Testimonials
Heading "Real voices, real shifts", one intro sentence, and a voice-note player card: play/pause round button labelled "Listen", an animated bars-wave waveform, a transcript that types out word by word while "playing", the guest's invented name and role, and a counter "1 / 6" with previous/next round arrow buttons cycling six invented testimonials. Only the drawn player UI is built; no real audio loads. Transcript text is fictional, first-person, and sensory in tone.

## §7 Chapters F–H — Services, FAQ, Contact, footer
- F "Sound for body and space": paragraph about live sound rituals, nervous-system resets, and bespoke sonic environments; pills "Work with us" and "Book a meeting call".
- G "Questions, answered": intro sentence plus six expandable question rows (what happens in a session; how it differs from a traditional sound bath; whether you must meditate; how sound changes brain state; whether there is real science; whether it is loud), each opening a short fictional answer. Only one open at a time is acceptable.
- H "Send us your signal": invitation to leave a voice message, with a drawn voice-message recorder panel (record button, waveform, range slider) that records nothing.
Footer: "newsletter", "Terms", "Privacy" links, `signal@ondara.example`, an "Imagined by" credit link, "Instagram" and "LinkedIn" text links, and a mono readout "Alpha • 8.0 Hz" that may tick between band names. All links point at `.example` placeholders.

## §8A Motion Table
Measured by CDP capture at 1440×900 and 390×844 (started events: desktop 3305, mobile 2356; no consent or popup control was clicked or hovered — gate targets were only "Enter with sound"/"Enter quietly", clicks were Listen, testimonial arrows, and the mobile Menu), cross-checked against homepage CSS. CDP > CSS > JS > live; anything unobserved is "not recorded".

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Load, loop | Chapter letter badge dot | Dot orbits the badge circle (`chapter-orbit`, 14 instances) | 5000ms | linear, infinite |
| Load, loop | Dashed outline strokes | Stroke dashes travel (`dash-travel`, 15 instances) | 750ms | linear, infinite |
| Load, loop | Pill button orbit dots | Dots orbit the button outline, staggered per dot | 2000/2500/3000/3750/4250ms | linear, infinite |
| Load, loop | Floating band labels | Very slow drift (`float-drift`, negative delays −13000/−26000ms) | 45000/52000/59000/66000/73000ms | linear, infinite |
| Load, loop | Scroll arrow | Fade in, sink 4px, fade out (`scroll-arrow`) | 2250ms | cubic-bezier(0.33, 1, 0.68, 1) per keyframe, infinite |
| Load, loop | Sound-wave glyph | Wave bars pulse | ≈692ms observed | linear, infinite; CSS scales it by a per-instance factor |
| Scroll into view | Chapter container | Opacity + content-visibility fade | 800ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Scroll into view | Delayed chapter content | Opacity fade after delay | 1200ms, delay 700ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Scroll into view | Heading reveal | Clip-path wipe | 600ms | ease (CSS) |
| Chapter change | Accent colour mix | `--mix` custom property cross-fade on orbit buttons | 1100ms (500ms partial states also observed) | cubic-bezier(0.33, 1, 0.68, 1) |
| Hover | Nav / label colour | Colour transition | 400ms desktop, 200–300ms mobile labels | cubic-bezier(0.165, 0.84, 0.44, 1) family |
| Hover | Button background / border | Background and border colour shift | 400ms (200ms mobile) | as above |
| Hover | Icon rotate | Small icon rotation | 500ms | not recorded beyond duration |
| Play / typewriter | Transcript and hero words | Per-word Web Animations, mostly 200ms with 0/220/275/330/385/440/495/550/770ms variants | 200ms typical | linear, fill forwards |
| Gate choice | Preloader dismissal | Fade out of gate, hero reveal | not recorded | — |
| Menu open (mobile) | Chapter overlay | Overlay appearance | not recorded | — |
| FAQ toggle | Answer rows | Expand/collapse | not recorded | — |
| Backdrop | Generative field | Continuous shader drift | not recorded | placeholder canvas/CSS only |
| Footer readout | Band / hertz label | Value changes | not recorded | — |

CSS-only values also measured on the homepage and safe to reuse: hover transition 200ms, accent transition 500ms, toggle transition 750ms, fade transition 800ms, easings cubic-bezier(0.33, 1, 0.68, 1), cubic-bezier(0.165, 0.84, 0.44, 1), and cubic-bezier(0.76, 0, 0.24, 1). Where CDP and CSS disagree, CDP wins per the table.

## Responsive
Verified by capture at 1440×900 (page height ≈14994px) and 390×844 (page height ≈14061px): the same eight chapters stack full-height in both, the header letter rail collapses to a Menu overlay on mobile, hero type scales fluidly via the §1 clamps, floating labels persist at reduced density, and the testimonial player and FAQ remain single-column. CSS breakpoints at 550/768/992/1200/1320px govern the switches; intermediate widths between the two captured sizes were not individually verified.

## What does not exist
No prices, cart, checkout, booking calendar, account or login form, search, blog index, cookie/consent banner, newsletter popup, chat widget, or social feed. No real audio playback or recording, no video, and no light theme. The only form-like control is the decorative range slider in the voice-message panel.

## Build
One self-contained HTML file, inline CSS and JS, no external requests. Fixed grain overlay and placeholder backdrop behind eight `<section>` chapters with ids `intro`, `concept`, `benefits`, `science`, `testimonials`, `services`, `faq`, `contact`. Implement the gate, header rail with active-chapter tracking, accent rotation per chapter, orbiting dots and travelling dashes in pure CSS, scroll-triggered fades via IntersectionObserver, the testimonial cycler with typewriter transcript, single-open FAQ, and the mobile menu overlay. All copy fictional as specified; all links `.example`; all media labelled placeholders.

## Verify
- Gate appears first; both choices dismiss it; no sound autoplays; no consent banner exists anywhere.
- Eight chapters A–H in order with rotating accents from §1 only; hex audit finds no values outside §1.
- Header rail highlights the active chapter; mobile Menu overlay lists A–H plus Sessions/About/Contact.
- Motion matches §8A durations; "not recorded" items are instant or labelled approximations.
- Testimonial counter cycles 1/6–6/6 with arrows; transcript types while playing; no audio file is requested.
- At 390×844 nothing overflows horizontally; at 1440×900 chapters are full-height and centred.
- No real brand, person, or company name appears anywhere in the build; every link is an `.example` placeholder.
