---
title: Nell Calder — Creative Developer and Tinkerer
sourceUrl: https://yeahright.co
siteType: Portfolio
author: tole
tags: portfolio, creative-developer, motion, arcade, dark
---

# Nell Calder — Creative Developer and Tinkerer

## Role

You are a senior front-end engineer and motion designer building a single-page personal portfolio for a fictional creative developer. You care about typographic scale, split-character reveals, clip-path wipes, a time-aware colour system, and small playful interactions that reward curiosity without blocking the work. You build semantic, accessible markup first, then layer animation on top so the page remains fully readable when motion is reduced or scripting is unavailable.

## Goal

Build a dark, full-bleed, one-page portfolio that introduces Nell Calder, a fictional creative developer based in the fictional city of Brindleford, shows eight selected projects in a chaptered carousel, and ends with a large contact call to action. The visitor should understand within seconds that Nell builds expressive websites for agencies, startups, and brands, has more than a decade of experience, and is available for new work. A secondary goal is delight: a sound toggle, a palette that changes with the time of day, and a hidden paddle-and-ball arcade game opened from a "Bored?" control.

All names, places, projects, and copy in this specification are fictional placeholders. Replace media with clearly labelled placeholder boxes; do not hotlink real photography, video, logos, or fonts.

## Rules

- One page only: entry gate, fixed header, hero, about, selected work, footer contact, and a full-screen arcade overlay. No separate routes are required.
- No cookie or consent banner of any kind.
- Colours: use only the seven measured hex values listed in section 1. Do not invent additional hex colours; derive tints with opacity or colour-mixing from those values.
- Type by character only: an extra-condensed, heavy, uppercase display face for headlines; a technical monospace for body text, captions, labels, and controls; a chunky pixel face reserved for the arcade overlay. Do not name or load proprietary font families; choose freely licensed equivalents with the same character.
- Every headline is split into characters for reveal animation, but the accessible name must remain the plain headline text for screen readers, with the split copy hidden from assistive technology.
- Media are labelled placeholder boxes with an aspect ratio, a short label such as "Project film placeholder — Chapter 01", and a subtle outline. No stock imagery.
- Contact links use a fictional address on a reserved example domain, for example hello@nellcalder.example. External profile links point to placeholder addresses on the same reserved domain.
- Honour reduced-motion preferences: disable character transforms, flicker, spinning, and smooth scrolling, and show all content in its final state.
- Hover effects apply only on devices that support hover. Touch targets stay at least 44 pixels tall where practical.
- The entry gate must never trap the visitor: provide a clear enter control, allow keyboard activation, and reveal the page even if media fails to load.

# Replica Specification

## §1 Palette and type

The page is dark by default. Four time-of-day palettes share one structure — a very dark ground, a pale tinted foreground, a bright accent, and a muted secondary — and the active palette is chosen from the visitor's local hour, with a manual swatch switcher in the footer to override it. The default daytime palette is: ground #071919, foreground #e5f9d7, accent #c9f7b2, muted #768978. The other three palettes keep the same roles and swap the accent and ground warmth: a morning accent of #ffbe7a, an evening accent of #ff7452, and a late-night accent of #a9b8ff, each paired with a correspondingly warmer or cooler dark ground derived by darkening the accent family with opacity over the default ground. Only these seven hex values may appear in the build.

Palette schedule, by local hour: morning from 06:00, daytime from 10:00, evening from 18:00, late night from 22:00 until morning. Persist a manual choice for the session. A small caption in the footer shows the current local time, the active palette name, and an "Auto" state when no manual override is set.

Typography is fluid and viewport-driven. Display headlines use the condensed heavy face, uppercase, tight line-height around 0.95 to 1.01, and sizes that scale with viewport width: the hero title may reach roughly 30vw on desktop, section headlines around 18vw with a floor near 52 pixels, and sub-headlines around 4vw with a floor near 25 pixels. Captions, labels, navigation, and body copy use the monospace at roughly 11 to 15 pixels, also fluid, with slightly tight letter-spacing and frequent uppercase. Bracketed asides such as "[Part-time ramen enthusiast]" appear in the monospace at caption size. The pixel face appears only inside the arcade overlay for scores and prompts.

Layout uses a twelve-column grid with narrow fluid gutters of about 1vw. Corners are mostly square; circular elements — status dots, palette swatches, a rotating badge — use a 50 percent radius, and a few small controls use a fluid radius around 7 to 16 pixels. Hairline rules separate sections, drawn in the foreground at low opacity.

## Entry gate

Before the hero, a full-screen entry screen in the ground colour presents a large percentage counter built from rolling digit columns, a small clock and direction caption, a greeting line such as "Ey up!" in the display face, a "Sound on" caption, and a bracketed "[Click to enter]" control near the bottom ( "[Tap to enter]" on touch devices). The counter digits are outlined display numerals that roll vertically as the percentage climbs. A thin progress bar sits above the enter control. Activating enter dismisses the gate and triggers the hero reveal sequence; the header logo then types itself in character by character with a blinking block cursor. Keep this gate brief and skippable — it is a theatrical threshold, not a loading wall — and never show a consent prompt on it.

## Header

A fixed header spans the top with three zones. Left: a monospace wordmark "Nell Calder _" where the underscore is a blinking cursor; after entry the wordmark types in over about half a second. Centre or right: a "Bored?" button in caption type, which opens the arcade overlay. Far right: a circular sound toggle showing a rotating reel-like glyph; toggling mutes or unmutes interface sounds, and the glyph's fill shifts to the accent on hover. The header stays legible over every section, using the foreground colour, and does not gain a solid background bar.

## Hero

The hero fills the first viewport. The headline "Creative Developer" is set in the display face at enormous scale, split into characters that rise from behind a mask line by line. Beneath or beside it, a second line reads "Full-Time Tinkerer", followed by the bracketed aside "[Part-time ramen enthusiast]" and the bracketed name "[Nell Calder]". A rotating circular badge — a ring of caption text or a simple asterisk glyph spinning very slowly — overlaps the headline block, revealed by a circular clip. A small portrait or object placeholder box, labelled "Portrait placeholder", sits at one edge, revealed by a vertical clip wipe. A downward-pointing arrow glyph bobs gently to invite scrolling. A custom cursor follower, a small ring or dot in the accent, trails the pointer on hover-capable devices.

Below the headline, a four-column fact row in monospace captions lists: Role — Creative developer; Base — Brindleford, UK; Stack — server code, modern frameworks, real-time graphics, static generation; For — Agencies, startups and brands. Each label is muted and each value is in the foreground.

## About

The about section opens with the headline "Over 12 years experience" in the display face, again split into rising characters, with the bracketed aside "[and occasionally out loud]" following a smaller line "Screaming internally". A wide media placeholder labelled "Studio film placeholder" with a play affordance sits beside or below the headline; activating it would play a short loop, but in the replica it remains a labelled box with a caption. Short monospace paragraphs describe Nell's practice in plain, dry language: building expressive marketing sites, prototypes, and interactive toys; preferring hand-built detail over templates; and collaborating with designers rather than merely implementing handoffs. Keep paragraphs short, left-aligned, and at caption-to-body size so the display type carries the section.

## Selected work

The work section is a chaptered carousel. A huge display headline names the current project — fictional titles such as "The Copper Kettle", "Northlight Studio", "Fernway Padel Club", "Orbital Records", "Juniper Bakery", "Harbour FM", "Paperplane Post", and "Velvet Static" — with a one-line monospace description under each, for example "Savour the moment with a bespoke pour-over kettle" for the first chapter. Each chapter has a large 16:9 film placeholder box labelled with the project name.

Controls: a "CH 01" chapter indicator, previous and next arrow buttons, and a row of numbered buttons 01 to 08 (with the sequence wrapping). Changing chapter animates the headline characters out and the new headline in, swaps the description and placeholder, and updates the indicator. A "Visit site" link with an outward arrow sits under the description and points to a placeholder address on the reserved example domain. Only one project is visible at a time; the section height stays stable between chapters so the page does not jump.

## Footer and contact

The footer is the contact section. A status line shows a pulsing accent dot beside "Available for work", the base city "Brindleford, UK", and the live local clock with the active palette name and its swatches: four circular swatches, the active one ringed, each selectable to override the palette. The giant display headline reads "Let's build stuff" with the bracketed aside "[Death to template sites]". 

Below, an "Elsewhere" caption introduces profile links — "Photo diary", "Code sketches", and "Ramen log" — each with an outward arrow, pointing to placeholder addresses. A "Still bored?" line offers a "Play the arcade game" button that opens the same overlay as the header control. The primary call to action is a large bracketed "[Start a project]" block paired with the email address hello@nellcalder.example; hovering fills the block with the accent from the left and inverts the text. A separate "Copy" button copies the address and swaps its label to "Copied" briefly, the two labels rolling vertically. The footer closes with a hairline, a copyright line "© 2026 Nell Calder .. or whatever", the line "Hand-built in Brindleford. Mostly.", a large outlined wordmark repeating the name, and a "Back to top" button that smooth-scrolls to the hero.

## Arcade overlay

Activating "Bored?" or "Play the arcade game" opens a full-screen dark overlay containing a two-player-style paddle-and-ball game rendered on a canvas, in the pixel face. It shows "YOU 0 : CPU 0", a "READY?" prompt, and after a point or a finished match, "Click to play again". On narrow portrait screens it shows a rotating-phone glyph with "[Turn your phone]". A "Close" control with an "[ESC]" hint dismisses the overlay and returns focus to the control that opened it; the Escape key does the same. The game is a garnish: it must not block scrolling or navigation when closed, and it should pause when the overlay is hidden.

## §8A Motion Table

Motion was reconciled from rendered capture first, then measured stylesheet values, then script literals. Entry-gate digit rolling, progress-bar filling, spinner-like rotation inside the gate, scrollbar-thumb movement, and zero-duration no-ops are excluded from the genuine counts below and are not to be treated as content motion. Character reveals repeat per letter and per scroll pass, so counts are large; the table lists each distinct behaviour once with its measured timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Entry confirmed / section enters view | Split headline characters | Rise from translateY(100%) behind a mask to place, staggered about 50 ms per character within a word | 1000 ms | cubic-bezier(1, 0.01, 0.43, 0.95) |
| Section enters view | Split caption characters | Same masked rise, shorter travel | 300 ms | cubic-bezier(1, 0.01, 0.43, 0.95) |
| Hover | Buttons, links, footer call to action | Accent fill wipes in via clip-path inset from one side; link underline grows from the right | 500–600 ms | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Section enters view | Footer blocks, contact rows, hairlines | Clip-path inset wipe from right-hidden to fully revealed, staggered by roughly 200–500 ms delays | 1000 ms | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Section enters view | Footer top rule | Clip-path wipe across the full width | 1200 ms | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Section enters view | Hero badge | Circular clip expands from centre to reveal the badge | 1000 ms, about 600 ms delay | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Idle loop | Hero badge ring | Continuous slow rotation | 30000 ms per turn | linear |
| Idle loop | Selected headline characters | Neon-style flicker: brief opacity and outline-weight dips at irregular offsets, three speeds assigned to different letters | 2000 ms / 3000 ms / 5000 ms, infinite | linear with stepped keyframe offsets |
| After entry | Header wordmark | Types in character by character, width stepping one character at a time | 550 ms | step-end |
| Idle loop | Wordmark and footer cursors | Block cursor blinks on and off | 700 ms header, 1100 ms footer, infinite | steps(1) |
| Idle loop | Sound toggle glyph | Continuous reel rotation | 4000 ms per turn | linear |
| Idle loop | Hero scroll arrow | Bobs upward and returns | 3000 ms, infinite | cubic-bezier(0.92, 0, 0.46, 0.99) |
| Idle loop | Availability dot | Expanding ring pulse fading out | 2000 ms, infinite | ease-out |
| Section enters view | Availability dot | Scales from 0 to full with about 300 ms delay | 600 ms | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Hover / active | Palette swatches | Ring clip expands around the swatch; swatch itself scales in on reveal with per-swatch delay | 400 ms ring, 500 ms scale | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Click | Copy email button | "Copy" and "Copied" labels roll vertically to swap | 500 ms | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Load | Hero container | Settles from a slight scale-down to natural size after a pause | 4000 ms with 2000 ms delay | ease-in-out |
| Scroll | Whole page | Smooth scrolling with inertia; script literal lerp 0.1 over a 1200 ms duration | 1200 ms | not recorded |
| Chapter change | Work headline and placeholder | Characters exit and enter with the masked rise; placeholder swaps | 1000 ms characters; placeholder swap timing not recorded | cubic-bezier(1, 0.01, 0.43, 0.95) |
| Overlay open, portrait phone | Rotate-phone glyph | Rotates to -90 degrees, holds, returns | 2400 ms, infinite | cubic-bezier(0.4, -0.01, 0, 0.99) |
| Overlay idle | Arcade prompt | Blinking visibility for the ready prompt | duration not recorded | steps |

Anything not listed — exact cursor-follower lag, game ball speed, sound design, and the precise digit-roll easing on the entry gate — is not recorded; choose tasteful values and do not present them as measured. The dominant easing across the site is cubic-bezier(0.4, -0.01, 0, 0.99); the character-reveal easing cubic-bezier(1, 0.01, 0.43, 0.95) is the second signature.

## Responsive

Breakpoints follow a familiar ladder: small from 576 pixels, medium from 768, large from 992, and extra-large from 1200, with matching max-width queries just below each step. Type is fluid throughout, so headlines shrink continuously rather than jumping; the hero title has a floor around 139 pixels on small screens and the work headline a floor around 113 pixels. On mobile the fact row stacks two-by-two, the footer status line wraps, the giant contact headline wraps to two lines, and the entry control reads "[Tap to enter]". The arcade overlay asks portrait phones to rotate. Hover-only effects are disabled on touch, and the custom cursor follower does not appear. This behaviour was verified at desktop 1440 by 900 and mobile 390 by 844 viewports; intermediate widths follow the fluid rules above but were not separately verified, so treat exact mid-range wrapping as approximate.

## What does not exist

There is no navigation menu beyond the header controls, no blog, no services pricing table, no testimonial section, no client logo wall, no contact form, no newsletter signup, no search, and no cookie banner. Project chapters do not open case-study pages in this replica; the "Visit site" link is a placeholder. There are no social feeds embedded, no chat widget, and no analytics prompt. If a feature is not described above, do not add it.

## Build

Build a single static page with semantic landmarks: header, main with hero, about, and work sections, footer, and a dialog-like overlay for the arcade game. Implement the palette as CSS custom properties switched by a data attribute on the root element, chosen on load from the local hour and overridable from the footer swatches. Split headlines into character spans at build time or on load, preserving an accessible plain-text label. Use an intersection observer to add an in-view class that triggers the character rises and clip wipes exactly once per section. Implement smooth scrolling with a small inertia loop matching the lerp and duration in the motion table, disabled under reduced motion. The work carousel is a simple state machine over eight chapters with arrow and number controls, keyboard support, and aria-live announcement of the current chapter. The arcade game is a canvas loop with paddle, ball, simple opponent tracking, score, and ready/game-over states. All media are labelled placeholder boxes with fixed aspect ratios. Keep the whole page usable with scripting disabled except for the game and palette switching: content must not be hidden behind animation initial states without a no-script fallback.

## Verify

Check that the entry gate can be dismissed by mouse, touch, and keyboard, and that the hero characters rise with roughly 50 ms stagger over 1000 ms. Confirm the palette matches the local hour on first load, that each footer swatch overrides it, and that only the seven permitted hex values appear in the styles. Scroll through every section and confirm reveals fire once, the footer wipes stagger, the availability dot pulses, and selected headline letters flicker at three speeds. Cycle the work carousel through all eight chapters with arrows, numbers, and keyboard, checking the indicator and description update together. Open the arcade overlay from both entry points, play a point, close with the button and with Escape, and confirm focus returns. Test at 1440 by 900 and 390 by 844, with hover disabled, and with reduced motion enabled; in reduced motion nothing should flicker, spin, or smooth-scroll, and all text must be visible immediately. Finally, grep the build for any real brand names, real email addresses, or non-example domains, and confirm none are present.
