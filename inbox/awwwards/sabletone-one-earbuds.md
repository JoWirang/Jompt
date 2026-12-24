---
title: Sabletone One — Immersive Earbuds Launch
sourceUrl: https://www.aether1.ai/
siteType: Tech & SaaS
author: tole
tags: earbuds, webgl, dark, product-launch, scroll-story
---

# Sabletone One — Immersive Earbuds Launch

## Role

You are a senior front-end engineer and motion designer building a single-page, scroll-driven product launch site for a fictional pair of premium wireless earbuds. You work in semantic HTML, modern CSS and vanilla JavaScript, with a canvas/WebGL-style visual layer simulated with labelled placeholder boxes and CSS/SVG shapes where real 3D assets are not available. You care about restraint: very little copy, huge negative space, one product idea per screen, and motion that feels like breathing rather than bouncing.

## Goal

Recreate the experience of a dark, cinematic, one-product microsite: a near-black blue void, a persistent minimal navigation, five full-height chapters (Hero, Sound, Craft, Controls, Power), a floating word-cloud / tag-cloud layer, a custom cursor, a sound-enable prompt, and a closing "ask the product" panel with specifications and preorder actions. The page should feel like drifting through deep water at night while a single object slowly turns in the centre of the frame. All brand names, product names, people, prices and copy in your build must be fictional, as specified below. Do not reproduce any real brand, real product name, or real marketing copy.

## Rules

- One page only. No routing, no shop, no checkout, no account system, no blog.
- Fictional identity only: the brand is "Sabletone", the product is "Sabletone One", the studio credit is "Northlight Studio", and contact addresses use the `.example` suffix only, for example `hello@sabletone.example`. Never use a real domain or a real email address.
- Copy is short and declarative. Each chapter gets one headline of two to five words and one supporting sentence of at most twelve words. No paragraphs of marketing text in the chapters.
- Media are labelled placeholder boxes: a bordered rectangle with a centred caption such as `[ 3D placeholder: earbud pair, slow rotation ]`. Do not hotlink images, do not invent image URLs, and do not use stock photography.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no age gate.
- Motion timings must come from the Motion Table in §8A. Where the table says "not recorded", use a tasteful default and do not claim a measured value in comments or documentation.
- Respect `prefers-reduced-motion`: disable the grain, the pulsing rings, the arrow cycle and any parallax, and show all chapter text immediately.
- The sound prompt is an invitation, never a blocker. The page must be fully readable and scrollable whether or not the visitor enables sound, and no audio may autoplay with sound.
- Keep the palette to the measured colours in §1. Do not introduce additional accent hues.
- Text must remain legible over the dark background at every viewport width, and interactive elements need visible focus states.

# Replica Specification

## §1 Palette and type

Measured palette (use only these values for coloured surfaces, text accents and glows; plain white may be used for primary text):

- Abyss background: `#050d15` — the page background and the colour behind every chapter.
- Deep navy panel: `#182a3d` — raised panels, modal surfaces, hairline-adjacent fills.
- Signal blue: `#41a5ff` — active states, rings, the brightest accent, focus outlines.
- Mid blue: `#2274ca` — secondary accent, links at rest, gradient stops.
- Pale ice: `#abd7ff` — soft highlights, secondary text on dark, glow falloff.
- Mist: `#eef6ff` — near-white tinted text and the lightest surface.
- Slate grey: `#8b929a` — muted labels, captions, inactive navigation text.

The overall impression is a very dark blue-black field with electric-blue light sources, like instrument lighting in a dark room. Gradients, where used, run from the abyss background through deep navy to a restrained signal-blue glow; never use purple, teal-green or warm gradients.

Typography, described by character only:

- Display / body sans: a geometric-humanist sans-serif, medium weight (around 500), tight line-height around 1.2, sentence case for headlines. Chapter headlines are large — roughly 5.4rem on desktop in a fluid root-size system — and never bold-black; the weight stays calm and even.
- Label mono: a monospace face for navigation labels, chapter indices, bracketed microcopy such as `[ close ]`, buttons and captions. Small sizes around 0.8–1rem, often uppercase, with generous letter spacing implied by the mono grid rather than added tracking.
- Supporting sentences: the same sans at roughly 1.4rem, slate grey or pale ice, maximum width around 20rem so they read as a narrow column beside or below the headline.
- Root sizing is fluid: the root font size scales with viewport width against a 1440-wide design grid on desktop, a 990-wide grid on tablet and a 390-wide grid on mobile, so rem-based sizes breathe with the window. Grid margins are wide on desktop (about 10rem) and narrow on smaller screens (about 2rem), with a 2rem gutter throughout.

## §2 Loader and sound invitation

On first load the body starts hidden and is revealed once the experience is ready, so the visitor never sees unstyled fragments. The loader is a large centred circular composition, roughly 50rem square on desktop and 34rem on smaller screens, built from concentric SVG circles and dots. It should feel like a sonar ring or an iris opening, not a progress bar. There is no percentage counter and no spinner with a percentage label.

Over or after the loader, a single bracketed mono prompt appears: `[ Click to enable sound ]`. It is a real button. Clicking it toggles an ambient-sound state (in the replica, simply toggle a pressed state and swap the label to `[ Sound on ]` / `[ Sound off ]`; do not ship actual audio files). A small `[ close ]` control dismisses the prompt. Dismissing or ignoring it must not block scrolling or hide any chapter.

A fine film-grain layer sits above the background across the whole viewport: a pseudo-element with a noise texture (simulated with an SVG turbulence filter or a repeating radial-gradient pattern in the placeholder build) jittering in small percentage steps. Its measured cycle is in §8A. The grain is subtle — it should be felt more than seen — and it must not intercept pointer events.

## §3 Navigation

A fixed header spans the top of the viewport. On the left, the wordmark "Sabletone : 1" in the mono label style. In the centre or right, a compact menu: Home, Sound, Craft, Controls, Power, Specs, Preorder. Each item is a mono label; the current chapter's item is marked active in signal blue or mist, the rest in slate grey. A separate sound toggle button with a small speaker-style SVG icon sits near the menu, and a burger-style menu button appears on narrow screens, opening a full-screen list of the same destinations.

Navigation behaviour: clicking Sound, Craft, Controls or Power smooth-scrolls to that chapter and updates the active state; Home returns to the hero; Specs opens the specifications panel described in §7; Preorder scrolls to the closing panel. Hovering a nav item brightens it from slate to mist; the colour change uses the short measured transition in §8A. The header itself has no solid background bar — it floats over the dark field, with at most a very subtle top gradient for legibility.

On mobile the header height shrinks (design tokens move from about 8rem to about 3.8rem), the inline list collapses behind the burger, and the wordmark and sound toggle remain visible.

## §4 Hero chapter

The first full-height chapter is almost empty. Centre stage is a labelled placeholder box for the 3D product: `[ 3D placeholder: single earbud and case, floating, slow rotation, blue rim light ]`, occupying the middle of the viewport with generous margins. Around or behind it, a sparse tag-cloud of small mono words drifts — fictional terms such as "resonance", "silence", "clarity", "weightless", "deep field", "still air" — each word a small span positioned absolutely, low contrast, reacting subtly to hover by brightening. These words are decorative; they are not links and must not be focusable.

Headline, lower-left or centred beneath the product: "Sound without edges" (fictional copy in the spirit of the layout, not a quotation). Supporting line: "Let every note arrive as if the room had gone quiet." A scroll-down indicator sits at the bottom centre: a small SVG of three stacked chevron/arrow paths with two concentric pulsing circles, animated with the measured arrow and pulse cycles in §8A. The indicator fades in with the measured opacity transition once the hero settles.

Projected-point markers: small dots with hairline labels may appear at points around the product placeholder, suggesting annotated features (for example "01 — driver", "02 — shell"). Keep them quiet: slate dots, mono micro-labels, no cards.

## §5 Sound, Craft, Controls and Power chapters

Four further chapters follow the same compositional grammar so the page reads as one continuous drift. Each chapter is a full-height section with: a small mono index and label (for example `02 / Sound`), one large headline, one short supporting sentence in a narrow column, and the product placeholder re-posed (a different caption per chapter). Alternate the text block between left-aligned and right-aligned, or between top and bottom, so scrolling feels like orbiting the object. A section row uses space-between alignment on desktop and stacks centred on mobile, with section height around 76% of viewport height for the text row inside the full-height chapter.

Fictional chapter copy:

- Sound — headline "Hear the quiet parts", support "Detail that survives at a whisper, without harshness at full volume." Placeholder caption: `[ 3D placeholder: earbud exploded view, driver highlighted ]`.
- Craft — headline "Shaped by hand, finished by light", support "A seamless shell, polished until the seams disappear." Placeholder caption: `[ 3D placeholder: earbud shell macro, brushed finish ]`.
- Controls — headline "Touch, answered instantly", support "Tap, press and hold — every gesture confirmed by a soft haptic pulse." Placeholder caption: `[ 3D placeholder: fingertip tap ripple on earbud stem ]`.
- Power — headline "Energy that outlasts the week", support "No cables, no countdown anxiety. It simply keeps playing." Placeholder caption: `[ 3D placeholder: charging case with glowing core ring ]`.

As each chapter enters the viewport, its headline and support line reveal with a soft rise-and-fade; the exact scroll-triggered timing for chapter text was not recorded, so use the measured generic reveal values in §8A as the ceiling for duration and easing character (long, decelerating, no bounce). The product placeholder may scale very slightly or shift vertically with scroll progress (parallax), but it must never rotate wildly or leave the frame. Chapter indices in the navigation update as chapters pass the viewport centre.

## §6 Custom cursor and micro-interactions

On devices with a fine pointer, replace the default cursor over the experience area with a small custom cursor: a fixed-position ring or dot in mist/signal blue with a tiny label slot beside it. The label is empty by default and may show contextual words such as "scroll", "open" or "drag" when hovering interactive zones. The cursor layer never intercepts clicks. On touch devices it is removed entirely and the native behaviour is untouched.

Buttons (Preorder, View Specs, Ask) are pill or hairline-outline shapes in mono uppercase. Hover states use the measured colour/background transitions in §8A — a calm cross-fade, not a scale pop. One primary button may carry a soft blue glow behind it that fades in on hover; the glow uses signal blue at low opacity and the measured opacity duration noted in §8A.

Accordion behaviour exists inside the closing panel (§7): a summary row with a question title and a rotating arrow; expanding it reveals content with a height/opacity transition. The arrow rotation timing was not recorded separately; keep it within the measured 300–600ms family.

## §7 Closing panel: ask, specs and preorder

The final section is a panel, not a chapter. It contains, in order:

1. A question area headed by a small mono label such as `[ question theme ]` and a prompt line "Ask Sabletone" with three animated thinking dots (small circles pulsing in sequence; use the measured pulse family in §8A and label the exact stagger as not recorded if you cannot verify it). A text input with placeholder "Ask about fit, battery, or sound…" and a submit button. Submitting shows a canned fictional answer in a response area with a small visual placeholder box beside it: `[ placeholder: answer visual ]`. No network calls; answers are local strings. Include a muted autoplaying-loop video placeholder box labelled `[ video placeholder: product film, muted loop ]` — a bordered box, not an actual video file.
2. An accordion with one fictional question, for example "What is in the box?" expanding to a short fictional list.
3. Action row: "View Specs", "Contact Northlight Studio", "Preorder" and "More". View Specs opens a modal: a centred panel on a dimmed abyss backdrop with a `[ close ]` control, a heading "Specifications", and a fictional spec table (driver size, battery hours, weight, water resistance, Bluetooth version — all invented, plausible, and clearly part of the fiction). Contact is a `mailto:hello@sabletone.example` link. Preorder scrolls to or highlights a simple fictional price line, for example "Sabletone One — 249 credits, ships spring 2027", with a button that shows a thank-you state locally. No real payment, no form posting anywhere.
4. A footer line with the wordmark, the fictional studio credit, and a bracketed mono link such as `[ xxx ]` replaced by `[ back to top ]`.

The modal traps focus while open, closes on Escape and on backdrop click, and returns focus to the View Specs button. Its entrance uses the measured slide-up family in §8A.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the motion exists or is implied but no trustworthy duration was observed; do not invent milliseconds for those rows.

| Motion | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|---|
| Film grain jitter | Always running | Full-viewport noise pseudo-element | Small percentage translate steps through ten positions | 300ms, infinite | steps(5) per keyframe | Rendered capture + stylesheet |
| Scroll-indicator arrows | Always running in hero | Three stacked arrow paths | Opacity and scale cycle, staggered by negative delays of 0ms, −500ms, −1000ms | 2000ms, infinite | ease per keyframe | Rendered capture + stylesheet |
| Scroll-indicator rings | Always running in hero | Two concentric circles | Scale from 0.2 to 1 while fading out, delays −700ms and −900ms | 2500ms, infinite, fill both | ease per keyframe | Rendered capture + stylesheet |
| Scroll indicator reveal | Hero settles after load | Scroll-down SVG container | Opacity fade-in | 550ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture + stylesheet |
| Generic opacity reveal | Element state change | Revealing blocks | Opacity fade | 550ms | cubic-bezier(0.23, 1, 0.32, 1) | Stylesheet |
| Card / block transform | Hover or state change | Interactive blocks | Transform settle | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Stylesheet |
| Large transform settle | Chapter / panel state change | Panels, product placeholder | Transform settle | 800ms | cubic-bezier(0.24, 0.34, 0, 1) | Stylesheet |
| Rise and fade | Reveal | Text blocks | Transform + opacity together | 500ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet |
| Slow blur-fade reveal | Reveal | Imagery / placeholder | Filter + opacity 750ms, transform 1500ms | 750ms / 1500ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Stylesheet |
| Delayed long rise | Reveal | Headline block | Transform 1600ms with 100ms delay, opacity 600ms with 100ms delay | 1600ms / 600ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Button colour cross-fade | Hover | Buttons and links | Colour, background and border cross-fade | 300ms colour/background, 800ms border | cubic-bezier(0.38, 0.005, 0.215, 1) | Stylesheet |
| Nav / link colour | Hover | Navigation links | Colour and background fade | 200ms colour/border, 350ms background | default ease (not further specified) | Stylesheet |
| Background wash | Hover | List rows / buttons | Background colour fade | 350ms | default ease (not further specified) | Stylesheet |
| Quick opacity toggle | State change | Small toggles | Opacity | 150ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet |
| Slow opacity | State change | Overlays | Opacity | 1000ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Stylesheet |
| Gradient slide | Always running | Gradient text / surfaces | Background position sweeps 100% to 0% | 2000ms, infinite alternate | ease-in-out | Stylesheet |
| Question ring rotation | Ask panel idle | Circular SVG ring | Full 360-degree rotation | 2000ms, infinite | linear | Stylesheet |
| Question ring dash | Ask panel idle | Circular SVG ring stroke | Stroke dash array/offset morph | 1500ms, infinite | ease-in-out | Stylesheet |
| Question ring colour | Ask panel idle | Circular SVG ring stroke | Stroke colour shifts between signal blue and pale ice | 6000ms, infinite | ease-in-out | Stylesheet |
| Shimmer sweep | Idle / loading | Shimmering surface | Background position x sweeps across | 3000ms, infinite alternate-reverse | linear | Stylesheet |
| Scroll line | Idle | Vertical line indicator | TranslateY −100% to 0% to 100% with opacity gate | 3000ms, infinite | default (not further specified) | Stylesheet |
| Slow orbit rotation | Idle | Decorative ring | Scale 1.05, translateY −4.4rem, rotate 360deg | 6000ms, infinite | linear | Stylesheet |
| Modal slide-up | Modal opens | Modal content | TranslateY 200% to −10% overshoot to 0% | 400ms, 400ms delay, forwards | cubic-bezier(0.24, 0.34, 0, 1) | Stylesheet |
| Stroke draw | Icon / ring entrance | SVG stroke | Stroke dash offset 580 to 0 | 800ms, forwards | ease-in-out | Stylesheet |
| Scripted scroll tweens | Scroll progress | Chapter elements | Script-driven transforms/opacity; common literal durations 150ms, 300ms, 500ms, 800ms, 1000ms, 2000ms | varies (literals) | power2.inOut, expo.inOut, power1.inOut most frequent | Script literals |
| Chapter headline reveal | Chapter enters viewport | Headline + support | Rise and fade | not recorded | not recorded | Implied, unobserved |
| Product rotation / orbit | Scroll and idle | 3D product placeholder | Slow rotation tied to scroll | not recorded | not recorded | Implied, unobserved |
| Tag-cloud drift | Idle / pointer move | Floating words | Gentle positional drift | not recorded | not recorded | Implied, unobserved |
| Custom cursor follow | Pointer move | Cursor ring and label | Lagged follow | not recorded | not recorded | Implied, unobserved |
| Loader exit | Load complete | Loader circles | Fade / scale out, body reveal | not recorded | not recorded | Implied, unobserved |
| Thinking dots stagger | Ask panel waiting | Three dots | Sequential pulse | not recorded | not recorded | Implied, unobserved |

Rendered-capture summary: on desktop, genuine animation events were observed for the grain, the three scroll arrows, the two pulsing rings and the scroll-indicator opacity reveal — all matching the stylesheet values above. No consent or loader-spinner artefacts are counted as genuine motion. Mobile rendered capture did not complete within its time budget in the reference pass, so mobile motion is specified from the stylesheet and the responsive rules below, and is honestly labelled unverified at the rendered level.

## Responsive

- Desktop (above 991px): fluid root size against the 1440 design grid, 10rem side margins, 12-column thinking, chapters alternate text alignment, custom cursor active on fine pointers, hover states enabled only where hover is genuinely available.
- Tablet (768–991px): design grid 990, side margins drop to 2rem, header height about 8rem, section text rows stack and centre, headline size steps down (section title around 2.2rem in the measured system at small sizes), product placeholder remains centred with smaller maximum width.
- Mobile (479px and below, design grid 390): header height about 3.8rem, burger menu replaces the inline list, chapters centre their text, section text row height around 69svh, supporting sentences centre under headlines, tag-cloud words reduce in number or opacity so they never collide with text, and the closing panel actions stack full-width. Touch targets are at least 44px.
- Honest limit: the mobile rendered pass timed out during reference capture, so exact mobile reveal behaviour is not verified; implement the layout rules above and reuse the desktop motion values, disabling hover-only effects on touch.
- At every size the page background stays the abyss colour, there is no horizontal scrolling, and the grain and cursor layers never cause overflow.

## What does not exist

- No real brand, real product, real studio, real price or real specification anywhere in the build.
- No shopping cart, checkout, payment form, account, login or order tracking.
- No blog, news section, press page, careers page or multi-page navigation.
- No cookie/consent banner, newsletter popup, chat widget or social feed embed.
- No actual audio files, no actual video files and no hotlinked imagery — placeholders only.
- No light mode or theme toggle; the experience is dark by design.
- No footer sitemap; only the single closing line described in §7.

## Build

Build a single self-contained page: semantic header/nav/main/section/footer structure, five chapter sections with ids for home, sound, craft, controls and power, a closing panel section, a modal dialog for specifications, CSS custom properties for the seven palette colours and the grid tokens, keyframes for grain, arrows, rings, gradient slide, question ring, shimmer, scroll line, orbit and modal slide-up using the exact durations and easings in §8A, an IntersectionObserver to mark the active chapter and trigger reveals, a small script for the sound toggle, burger menu, accordion, ask-panel canned answers, modal open/close with focus handling, and the custom cursor on fine pointers. Use labelled placeholder boxes for every visual asset. Keep JavaScript dependency-free; a scroll-linked transform on the product placeholder may be done with requestAnimationFrame and a lerp, labelled in code as an approximation since its reference timing was not recorded.

## Verify

- Load the page: body reveals without unstyled flash, loader composition is centred, sound prompt appears and can be dismissed without blocking scroll.
- Scroll through all five chapters: navigation active state follows, headlines reveal once, product placeholder stays centred, no horizontal overflow at 1440×900, 768×1024 and 390×844.
- Check the hero indicator: three arrows cycle at 2000ms with visible stagger, two rings pulse at 2500ms, grain jitters subtly at 300ms steps.
- Hover navigation and buttons: colour cross-fades match §8A durations, focus states are visible by keyboard alone.
- Open Specs: modal slides up, focus is trapped, Escape and backdrop click close it, focus returns to the button.
- Use the ask panel: submitting a question shows a canned fictional answer and thinking dots; accordion expands and collapses.
- Toggle sound prompt on and off; confirm no audio autoplays and the label state is announced.
- Enable reduced motion: grain, pulses, arrows and parallax stop, all text is immediately visible.
- Search the built files for any real brand or product name and for any non-`.example` email or external asset URL; there must be none.
- Confirm palette usage contains only the seven measured hex values plus white, and that no cookie or consent UI exists.
