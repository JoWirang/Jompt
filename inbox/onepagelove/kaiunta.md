---
title: Hushpost — Anonymous Voice Feedback, Typed on Paper
sourceUrl: https://www.kaiunta.com
siteType: Tech & SaaS
author: tole
tags: anonymous-feedback, voice-recording, typewriter, landing-page, overlays
---

# Hushpost — Anonymous Voice Feedback, Typed on Paper

## Role

You are a front-end builder recreating a single-page product site for a fictional anonymous voice-feedback service. Build it as one self-contained page with inline styles and inline script, no framework, no build step, and no external assets beyond a monospace typeface loaded from a public font service. Every visual decision below is deliberate: this is a quiet, paper-like, typewriter-set page, and restraint is the design.

## Goal

Convince a team lead, in one scroll, that spoken anonymous feedback beats another survey form. The page must explain the four-step flow, let a visitor try a recording demo in place, show eight contexts where it fits, present two pricing tiers, and offer sign-up, legal, privacy, and contact as full-screen overlays rather than separate pages. A light/dark theme toggle sits in the header and persists between visits.

## Rules

- Fictional copy only, exactly in the spirit given below; never import real brand names, real testimonials, real logos, or real contact details. The only address allowed is hello@hushpost.example.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, no analytics notice. Nothing floats over the page except the four intentional overlays.
- No photographs and no stock imagery. The only media-like element is the waveform, drawn on a canvas; where a builder cannot draw it, use a labelled placeholder box reading "waveform canvas".
- Square corners everywhere except pill buttons and circular record/close buttons. Hairline rules instead of shadows; there are no drop shadows anywhere on the page.
- All animation timings come from the Motion Table. Do not add scroll-reveal effects, parallax, marquees, counters, or hover lifts that are not listed there.
- Lowercase is the house voice: headings, buttons, and body copy are set lowercase, with wide-tracked uppercase reserved for tiny labels and button text.

# Replica Specification

## §1 Palette and type

The palette is warm paper and near-black ink, with one muted red reserved solely for the record dot. Measured values, light theme first: paper #f7f4ee, ink #1a1a1a, mid ink for body copy #444, faint ink for labels #888, hairline rule #e0ddd6, record red #c0392b. The dark theme inverts to a near-black paper #141414 with warm off-white ink, softer mid and faint greys, and a dark hairline; the red dot does not change. Implement both themes as CSS custom properties switched by a data attribute on the root element, so every component recolours at once, including the canvas waveform, which reads the current paper and ink values when it redraws.

Type is a single typewriter-style monospace family throughout — slab-serifed, even-width, slightly inky — used for display, body, labels, and form fields alike, with its italic cut doing heavy lifting: the hero headline, step numbers, use-case titles, prices, overlay titles, and the demo prompt are all italic. Display size is fluid, clamping from about 2.8rem up to 6rem with tight negative tracking and line-height 1.0; the second line of the headline drops to mid ink. Body copy sits near 0.92rem with a generous 1.8 line-height. Labels are tiny, around 0.6rem, uppercase, tracked out to roughly 0.18em, in faint ink. Buttons use the same treatment at about 0.62–0.72rem. Nothing is bold; weight contrast comes from size, italic, and ink density alone.

Layout is a single centred column capped at 1400px with 2rem side padding. Sections breathe: 6rem of vertical padding is the norm, separated by full-width hairlines. Grids use 3rem column gaps and no card backgrounds — content sits directly on the paper, divided only by rules.

## §2 Fixed header

A 64px fixed header spans the top, paper background, one hairline underneath, content capped to the same 1400px column. Left: the wordmark in lowercase monospace at about 0.95rem, with a short italic suffix in mid ink. Right: three text links — "how it works", "pricing", "sign-in" — in the tiny uppercase label style, a pill-shaped filled "get started" button (36px tall, ink background, paper text), and a small circular-outline theme toggle showing an open circle glyph. The first two links smooth-scroll to their sections; "sign-in" and "get started" open the sign-up overlay. Header links darken from mid ink to full ink on hover; the pill simply fades slightly. The header never shrinks, hides, or gains a shadow on scroll.

## §3 Hero

The hero fills the first viewport height, left-aligned, vertically centred, with generous top padding to clear the fixed header. Order of elements: a tiny uppercase eyebrow ("anonymous voice feedback"), then the two-line italic headline at fluid display size — first line full ink, second line mid ink — reading along the lines of "give your people / a real voice." Below it a sub-paragraph in mid ink, capped near 52 characters per line, explaining that there are no surveys and no forms, just honest speech. Then an action row: a filled pill "start free →" (52px tall) beside a ghost pill "see how it works" with a hairline border that darkens on hover. A final tiny uppercase footnote sits under the buttons, noting no card is required. The four blocks rise and fade in on load in a staggered sequence; see the Motion Table. There is no hero image, illustration, badge row, or logo strip — type on paper is the entire first impression.

## §4 How it works — four steps

A hairline, then a section labelled "how it works" in the tiny uppercase style. Four columns, each with an oversized italic numeral (01–04) in the pale rule colour at about 3rem, a short lowercase title, and two or three lines of mid-ink body copy. The steps, in fictional wording: create a prompt — write one question and receive an embed code plus a link; share it — paste the embed into an intranet, chat tool, or email, or send the link directly; people speak — respondents tap record and talk, with no account and nothing identifying stored; you listen — answers arrive as a playable feed in a dashboard, like a playlist of honest voices. No icons, no connecting arrows, no card borders; the pale numerals are the only ornament.

## §5 Live demo frame

Directly under the steps, a labelled demo: tiny uppercase label "what your respondents see", then a hairline-bordered frame with a small tag straddling its top border reading "embed preview", the tag's background matching the paper so the border appears broken behind it. Inside, centred: an italic prompt question at up to about 1.5rem ("what do you wish leadership knew?" in spirit), a waveform canvas about 400px wide and 60px tall, a circular record button 70px across with a 2px ink ring and a solid red dot at its centre, and a tiny uppercase status line beneath ("tap to record · anonymous · no account"). At rest the waveform is a flat centre line of thin vertical strokes. Tapping record requests microphone access; while recording, the red dot becomes a rounded square that blinks, the status line changes, and the waveform dances with the live voice level, scrolling as new amplitude samples arrive. Tapping again stops, plays the clip back slightly slowed and pitch-shifted so the speaker sounds disguised, shows a transcribing state, then displays the transcript in quotes before resetting to the idle state. If microphone access is refused, the status line politely says access is needed for the demo and nothing else changes. This demo is fully functional in the replica, not a mock-up, but it sends nothing anywhere permanent; any transcription call is stubbed or omitted gracefully.

## §6 Use cases — eight contexts

A band bordered top and bottom by hairlines containing eight short entries in four columns. Each entry: tiny uppercase context label, italic title, mid-ink body of two or three lines, with bodies bottom-aligned within each row so the text baselines feel composed. Contexts to cover, in fictional wording: people teams (fear disappears when voice is anonymous), education (honest student feedback after a lecture), events and conferences (a QR code captures the room in real time), research and journalism (testimony with hesitation and emotion intact), leadership (what a team would never say one-to-one), onboarding and exit interviews (new starters and leavers both speak plainly), faith communities (a safe way to say hard things aloud), and a closing catch-all entry inviting any context where honesty matters, ending with a "get in touch" link that opens the contact overlay. No icons, no images, no alternating backgrounds.

## §7 Pricing — two tiers

Section labelled "pricing". A hairline-bordered grid holding two plans side by side, divided by a vertical hairline, each padded 2rem. Plan one, "taster": italic price "£0", then a feature list where each row is prefixed with a dash that becomes a tick for included items — one prompt, ten responses, dashboard with playback and transcript, embed code and direct link, QR code, and a note that upgrading comes when paid tiers launch. Its call to action is a filled ink button, "start free", opening the sign-up overlay. Plan two, "listen": a small bordered badge in the top corner reading "launching soon", the price line replaced by an italic "launching soon." with a blank period line beneath to keep alignment, unlimited prompts and responses in the feature list, and an outline button "try the free tier →" that also opens sign-up. Plan buttons invert on hover — outline becomes filled ink with paper text; the filled one fades slightly. There is no toggle for monthly/yearly, no comparison table, and no fine print beyond the feature rows.

## §8 Footer

A hairline, then a single row, wrapping on narrow screens: wordmark in mid ink on the left; centre links "legal", "privacy", "contact" in tiny uppercase, each opening its overlay; right, a small credit line in faint ink naming a fictional sibling project as plain underlined text. No social icons, no newsletter field, no copyright block, no sitemap columns.

## §9 Overlays — sign-up, legal, privacy, contact

Four full-screen overlays share one pattern: fixed, covering the viewport, paper background, content left-aligned in a column no wider than about 680px, vertically centred for forms and top-anchored with internal scrolling for long text. Each has a circular outline close button at top-left containing a left-arrow glyph, which fills with ink on hover. Overlays slide up from below the viewport when opened and slide back down when closed; the Escape key closes whichever is open. Opening the sign-up or contact overlay moves keyboard focus into its first field shortly after the slide completes.

Sign-up overlay: italic display title "get started.", a short sub-line explaining that a link will be emailed — no password, no card — then a single email field styled as an underline only (no box), placeholder in faint ink, and a filled pill submit "send my link →". Submitting with an empty field shows an italic status message asking for an email; a valid submit disables the button, shows a sending state, then a confirmation that the link is on its way, or an error message if the request fails. Enter in the field submits.

Legal and privacy overlays: italic titles "legal." and "privacy.", then a scrollable column of short sections, each with a tiny uppercase label and mid-ink paragraphs at 1.9 line-height, covering terms of use, responsibilities, liability, governing law, what is collected from organisations versus respondents, anonymity by design, transcription, storage, deletion rights, and a single session cookie with no tracking. Inline links are ink with a hairline underline that darkens on hover. The scroll area uses a slim 3px scrollbar thumb in the rule colour.

Contact overlay: italic title "get in touch.", a friendly sub-line, then three underline fields — email, subject, and a message textarea of at least 100px — and a filled pill "send →". Empty email or message prompts a status message; success clears the fields and confirms; failure invites a retry. All form fields share the underline style: hairline bottom border that darkens to full ink on focus, monospace text, faint placeholder.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; no duration below is invented.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Hero eyebrow | Fade in while rising 18px | 800ms | ease, 200ms delay, fills forwards |
| Page load | Hero headline | Fade in while rising 18px | 800ms | ease, 400ms delay, fills forwards |
| Page load | Hero sub-paragraph | Fade in while rising 18px | 800ms | ease, 600ms delay, fills forwards |
| Page load | Hero action row | Fade in while rising 18px | 800ms | ease, 800ms delay, fills forwards |
| Page load | Hero footnote | Fade in while rising 18px | 800ms | ease, 1000ms delay (stylesheet value; not separately observed in rendered capture) |
| Hover | Header links, footer links | Colour darkens toward ink | 150ms | default ease |
| Hover | Filled pill buttons | Opacity eases to about 0.8–0.85 | 150ms | default ease |
| Hover | Ghost pill button | Border and text darken to ink | 150ms | default ease |
| Hover | Plan outline button | Background fills ink, text turns paper | 150ms | default ease |
| Hover | Overlay close button | Background, border, and glyph invert | 150ms | default ease |
| Press | Primary pill button | Scales to 0.97 while held | 120ms | default ease |
| Press | Record button | Scales to 0.91 while held | 130ms | default ease |
| Recording state | Record dot | Becomes rounded square, opacity pulses between full and 0.25 | 1100ms per cycle | infinite loop |
| Recording / playback | Waveform canvas | Amplitude strokes scroll as voice level is sampled each animation frame | not recorded | frame-driven, no fixed duration |
| Click sign-in / get started / start free | Sign-up overlay | Slides up from below viewport to cover screen | 380ms | cubic-bezier(.4, 0, .2, 1) |
| Click legal / privacy / contact | Respective overlay | Same upward slide | 380ms | cubic-bezier(.4, 0, .2, 1) |
| Click close arrow or press Escape | Open overlay | Slides back down, then is removed from display after a 400ms script timeout | 380ms slide | cubic-bezier(.4, 0, .2, 1) |
| Overlay opens | First form field | Receives keyboard focus after a 400ms script timeout | not recorded | timed to land as the slide settles |
| Focus | Underline form fields | Bottom border darkens to ink | 200ms | default ease |
| Demo playback ends | Status line | Shows transcript, then resets to idle after 6000ms; on failure resets after 400ms | not recorded | script timeouts only |
| Click theme toggle | Whole page | Light/dark palette swaps and waveform redraws | not recorded | instant swap, no transition observed |
| Scroll | All sections below hero | No reveal, parallax, or sticky transformation | not recorded | none present |

## Responsive

Rendered behaviour was verified at a wide desktop viewport and a narrow phone viewport; intermediate widths below are taken from the stylesheet's own breakpoints and were not each rendered individually, so treat exact mid-range spacing as stylesheet-derived rather than observed. At or below 1100px the pricing grid collapses to one column, plans stacking with horizontal hairlines between them. At or below 900px the four steps and the eight use cases each become two columns. At or below 600px the header text links disappear (wordmark, pill, and theme toggle remain), the hero headline drops to about 1.9rem, hero and section side padding tightens to 1.5rem, and overlay titles gain top margin so they clear the close button. At or below 500px steps and use cases become a single column. Short landscape viewports get their own overlay treatment: content top-anchored with extra left padding and a smaller title. Very wide screens scale up rather than stretch: from 1600px the headline, body sizes, and section padding all step up, and from 2400px the headline reaches about 9rem, the header grows to 80px, and hero buttons grow taller. The demo frame, record button, and waveform remain centred and fully usable at phone width, and no horizontal scrolling occurs at either verified size.

## What does not exist

No cookie or consent banner of any kind. No photographs, illustrations, icons, logos, or avatar images. No testimonials, customer logos, star ratings, or statistics band. No FAQ accordion, no blog or resource links, no social icons, no app-store badges. No monthly/yearly pricing toggle, no feature-comparison matrix, no enterprise tier. No separate pages for sign-in, legal, privacy, or contact — overlays only. No scroll-triggered reveals, parallax, marquee, cursor follower, preloader, or page-transition curtain. No drop shadows, gradients, rounded cards, or coloured section backgrounds; the red record dot is the only saturated colour on the page. No bold type anywhere. No footer sitemap, newsletter form, or copyright line.

## Build

Build one HTML file with embedded style and script. Define the palette as custom properties for light and dark themes, persist the chosen theme in local storage, and apply it before first paint where possible. Structure the body as header, hero, steps, demo, use cases, pricing, footer, then the four overlays as fixed siblings. The demo uses the microphone and media-recording browser APIs with an analyser node feeding the canvas waveform; playback is pitch-shifted by resampling, and the transcript step may be stubbed with a graceful fallback message. Overlay open/close is class-driven so the slide transition runs, with display toggled around it and focus moved after opening. Anchor links scroll to section ids. Keep every timing from the Motion Table and add none of your own.

## Verify

Load the page and confirm the four hero blocks rise in staggered order and stay put. Toggle the theme and confirm every surface, hairline, and the waveform invert together, then reload and confirm the choice persisted. Open each overlay from every entry point that leads to it, close each with the arrow and with Escape, and confirm the slide direction and that focus lands in the first field. Submit the sign-up and contact forms empty, then valid, and confirm the status messages. Run the demo: allow the microphone, record, stop, hear the disguised playback, see the transcript state, and watch it reset; repeat while refusing microphone access and confirm the polite fallback. Resize through phone, tablet, desktop, and very wide widths checking the header links vanish on small screens, grids reflow at the stated breakpoints, pricing stacks, and nothing scrolls sideways. Finally, confirm the absences: no banner, no shadow, no image, no bold, and no animation that the Motion Table does not list.
