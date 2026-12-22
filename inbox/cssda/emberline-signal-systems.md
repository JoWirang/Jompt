---
title: Emberline Signal
sourceUrl: https://atmospherik.ai
siteType: SaaS & Product
author: tole
tags: dark, scroll-story, ai-service, canvas, sticky-scenes
---

# Emberline Signal

## Role

You are a senior front-end engineer and motion designer building a single, self-contained marketing page for a fictional operated artificial-intelligence service. You reproduce layout, hierarchy, scroll choreography, and interaction behaviour faithfully, using only the fictional brand, copy, and placeholder media specified below.

## Goal

Build a dark, cinematic, scroll-driven landing page for "Emberline Signal", a fictional company that finds and creates new customers for its clients as an operated service, measured on incremental customers rather than impressions. The page is one long vertical story: a full-viewport hero, a pinned particle-field chapter about audiences a client's existing tools cannot see, a pinned argument against assistants and dashboards, a very long pinned "orbit" scene that explains a five-step reasoning loop and a four-part operating model, a manifesto screen with a three-dimensional mascot placeholder, and a tall rounded-top footer with a contact call to action. A floating bottom-centre navigation dock and a circular scroll-progress indicator stay on screen throughout. The result must feel quiet, confident, and engineered: near-black teal surfaces, off-white type, one mint accent, one coral accent, monospace micro-labels, and enormous tight-tracked headlines.

## Rules

- Use only the fictional brand "Emberline Signal", its fictional reasoning system "Orin", and the fictional operating team "Emberline Studio" named in this specification. Invent no other brand, person, product, place, price, or statistic.
- Every email address and link target that is not an in-page anchor must use a `.example` address, for example `hello@emberline.example`. Never use a real domain.
- All imagery, video, canvas scenes, and the mascot are labelled placeholder boxes or procedural canvas effects you draw yourself. Do not hotlink, embed, or imitate any real logo, photograph, video, or three-dimensional model.
- Do not build any cookie banner, consent notice, privacy pop-up, or similar overlay. None is part of this specification.
- Respect `prefers-reduced-motion`: disable the looping drift and wheel animations and collapse transition durations to near zero, as measured.
- Keep the page usable without JavaScript for the headline, hero copy, and footer contact link; scroll scenes may then simply stack.
- No prices, testimonials, client logos, case-study numbers, or team biographies appear anywhere. Do not add them.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values you may use (seven maximum, all measured from the reference homepage and its own stylesheet):

- Ink background: `#02090c` — the page's near-black teal, also the browser theme colour.
- Hero surface: `#031016` — a fractionally lighter near-black teal behind the hero placeholder.
- Off-white text: `#f3f5f4` — primary text on dark.
- Mint accent: `#8effda` — link underlines and small highlights.
- Signal green: `#4bfaa9` — the bright end of the call-to-action gradient and glow states.
- Deep teal: `#368aa1` — pill borders, the scroll-progress arc, and translucent panel fills.
- Coral accent: `#ff6b47` — rare emphasis: the active pill border and form error text.

Everything else is derived with opacity: white at roughly 60–65% for secondary copy, white at 10–20% for hairlines, black at 30–70% for the dock, panels, and overlay scrims. The primary call-to-action fill is a radial gradient anchored off the bottom-right corner (about 82% across, 135% down) running from signal green through teal and deep blue into near-black; a second copy of that gradient sits on a pseudo-element at zero opacity and fades in on hover. Ambient glows are large, heavily blurred teal radial blobs at low opacity, never hard shapes.

Type is two voices only. Display and body text use a clean, neutral grotesque sans-serif with tight tracking: headlines at letter-spacing around −0.055em and line-height 0.85–0.95, weight 400 throughout — nothing is bold except tiny status marks. Labels, navigation micro-copy, chapter captions, and footer meta use a monospace face, mostly uppercase, 10–14px, letter-spacing 0.015–0.08em. Measured sizes: hero headline `clamp(86px, 9.72vw, 140px)`; section headlines `clamp(38px, 4.15vw, 76px)`; centred argument lines `clamp(42px, 5vw, 78px)`; reveal copy `clamp(30px, 3.15vw, 58px)`; orbit state headlines `clamp(30px, 2.6vw, 46px)`; manifesto headline `clamp(30px, 2.78vw, 40px)`; footer headline `clamp(48px, 5vw, 80px)`; summary paragraph `clamp(18px, 1.55vw, 26px)` at line-height 1.35; body and navigation 14–15px; micro-labels 10–12px. Radius is restrained: 12px on the dock, panels, and inputs; 6px on the dock call to action; 8px on small buttons; fully round (999px / 50px) on manifesto pills; 42px top corners on the footer sheet; circles for the orbit ring and progress indicator.

## §2 Fixed chrome: dock, brand plate, scroll progress

Three fixed elements float above every scene. First, a bottom-centre navigation dock: fixed, centred horizontally, 24px from the bottom, a horizontal flex row with 50px gaps, padding 5px 5px 5px 20px, 12px radius, translucent black fill with a backdrop blur of about 22px. From left to right it holds a small 30×26px mascot mark (a labelled placeholder glyph, no real logo), three text links — "ORIN", "METHOD", "TEAM" — at 14px, and the gradient call to action "CREATE CUSTOMERS" with 12px by 20px padding and 6px radius. Link colour transitions over 200ms; the call to action's gradient overlay fades in over 250ms on hover. On narrow screens the link row collapses behind a two-line menu toggle (two 18px bars, 1.4px tall) that opens a flyout panel repeating the links plus "PRIVACY"; the toggle icon morphs to a close cross. The dock may shrink its gaps and padding as the page scrolls; that behaviour is scroll-driven and its exact timing is not recorded.

Second, a fixed brand plate at the top: a 200px-wide centred block, 24px from the top, containing a bordered wordmark placeholder box (49px tall, hairline white border at 10% opacity, the word "emberline" in lowercase as placeholder text) above a two-line monospace strapline, "THE AI COMPANY / FOR NEW CUSTOMER CREATION", in 10px uppercase. It sits above the hero and fades or recedes as later scenes take over; exact scroll timing is not recorded.

Third, a scroll-progress indicator fixed at the bottom-right, 24px from each edge, 44px wide: an SVG circle (radius 21.5 in a 44 viewBox) with a faint teal track and a teal arc that fills clockwise from the top as the reader progresses, around a small rounded mouse outline (13.5×19px) whose wheel dot bobs down 4.6px and back on a 1900ms ease-in-out infinite loop. It is decorative and pointer-transparent.

## §3 Preloader and hero

On a first visit only, a full-screen black preloader covers the page: a muted autoplaying intro-video placeholder filling the viewport (labelled placeholder box, object-fit cover, focal point right of centre), a bottom row 30px from each side and 34px from the bottom holding a small avatar mark with a percentage counter on the left and an underlined monospace "SKIP VIDEO" button on the right, and a thin progress bar along the very bottom whose fill tracks loading. Returning visitors skip it entirely via a stored flag; pressing skip also sets that flag. Do not replicate any real video; a dark placeholder with a slow procedural aurora shimmer is enough. Behind everything, a fixed full-viewport canvas paints a very subtle aurora gradient field; it never intercepts pointer events.

The hero is 100vh tall (minimum 720px), hero-surface background, overflow hidden. A full-bleed placeholder image layer (labelled "hero still placeholder") covers it, focal point around 74% across and 38% down. The copy block sits top-left, about 2.6% from the left and 3% from the top: the headline "We create / customers." on two lines at the hero clamp size, then, 60px below, a 20px paragraph: "The customers you would not have won without us. / We can prove it." Near the bottom-left, at least 132px from the bottom, a 10px monospace two-liner reads "EVERY FEW YEARS MARKETING GETS A NEW NAME. / WE PICKED ONE JOB." Centred at the same height is a scroll hint: a 26px vertical hairline above 11px monospace "SCROLL DOWN" at 62% white with a soft text shadow. As the reader scrolls away, hero layers fade and translate at different rates; those scroll-linked rates are not recorded, so keep them gentle and scrubbed to scroll position.

## §4 Pinned particle chapter: the unseen audience

The first story scene pins a 100vh stage (minimum 620px) while the reader scrolls through it. A full-stage canvas particle field sits above two ambient blurred teal glows (one upper-left, one lower-right at 17% opacity) that drift on long alternate loops — 13000ms and 17000ms ease-in-out, translating roughly 9vw/−5vh with a slight scale — unless reduced motion is preferred. The headline sits top-left, 6.5vh from the top and 6.7vw from the left, at the section clamp size, maximum width 950px: "Your stack reaches the / customers it can already / see. It misses the rest." with the final sentence in a dimmer tone. A thin vertical side rule stands right of centre. At 63.5% across, vertically centred, a 300px-wide monospace chapter caption cycles through four statements as scroll progresses — "THE ONES IN YOUR CRM.", "THE ONES WHO CLICKED / LAST QUARTER.", "THE ONES A LOOKALIKE MODEL / ALREADY LABELLED.", "YOUR STACK REACHES THE / AUDIENCE IT KNOWS ABOUT." — each cross-fading over 200ms ease, the visible one at 82% opacity. Finally a reveal line appears at 61.5% across, 32vw wide, at the reveal clamp size: "The customers / worth the most are / the ones it doesn't." Its words rise from 115% below their masks with a 2-degree rotation, each word's transform running 640ms on a strong ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)) and its opacity 380ms ease, staggered 38ms per word. The particle field's own behaviour — density, mouse response, formation changes between chapters — is procedural; keep it sparse, teal-white, and slow, and treat exact counts as not recorded.

## §5 Pinned argument: assistants and dashboards

The second scene is 440vh tall with a sticky 100vh stage. Two centred lines at the argument clamp size, maximum width 760px, appear in sequence: "Copilots assist. / Dashboards report." then "Neither one / creates a customer." The stage can darken toward near-black as the sequence advances (a blackout overlay whose opacity is scroll-driven; exact curve not recorded). Below, a truth list up to 900px wide: five rows, each a flex row with 25px vertical padding, a 14px uppercase statement left and an 11px monospace coral tag right, separated by a hairline that draws itself left-to-right as the row enters. The rows read: "CHANNELS ARE UBIQUITOUS." / ACCESS; "IDENTITY IS TABLE STAKES." / SIGNAL; "THE NUMBERS DON'T REMEMBER." / RECALL; "EXPERIENCE CAN'T BE FAKED." / PRACTICE; "THE HIRING FILTER TAKES DECADES." / TIME. A centred summary paragraph (maximum 680px, summary clamp size) closes the scene: "Creating a customer who wasn't coming anyway is the hardest job in marketing. It takes judgment, a memory of what worked, and the nerve to measure yourself against the people you never reached. It is the only job we do." Row entrances combine opacity, translate, and blur; their precise durations are scroll-scrubbed and not recorded beyond the general pattern in §8A.

## §6 Pinned orbit scene: the reasoning loop and operating model

The longest scene is 1350vh tall with a sticky stage. At its centre, around 45% of the viewport height, sits a large circle — width the smaller of 55.21vw and 77.64vh — with a 1px teal border at 18% opacity and fully round radius. Inside it, a particle-field canvas inset by 7%, an SVG progress ring, a small status-avatar marker that travels the ring, and at the exact centre a pinwheel placeholder (labelled box) over a six-dot core. Five monospace node labels — SENSE, PERCEIVE, DECIDE, DELIVER, LEARN — sit around the orbit, connected by thin SVG paths, with an "APPROVAL" label and the caption "Orin acts. Our people approve. Nothing reaches a customer that a person didn't sign off on." Three centred state headlines cross-fade through the scroll, each fading and rising 28px over 350ms: "Are we agentic? Yes. / Every agent is tuned / to new customers." with a 10px monospace subline "NO GIMMICKS. NO WRAPPERS. NO SHORTCUTS. / WE CREATE CUSTOMERS."; then "Built to find the customers / your stack can't."; then "Orin creates customers." with the paragraph "Anyone can buy reach. We are measured on the customers it creates. High lifetime value, at a cost per customer you set."

The scene resolves into an operations panel: the headline "You don't run Orin. / We do." and, at 17% from the left, vertically centred, a 380px column where four articles cross-fade (opacity 350ms, transform 500ms), each an 18px heading, a 14px paragraph at 60% white, and a 10px monospace index number 55px below: 01 "WE OPERATE ORIN" — "Emberline Studio runs Orin. Our operators, our accountability. Your data stays where it already lives. The customers arrive in your channels, confirmed in your CRM."; 02 "THE WORK COMPOUNDS" — "What a campaign proves, Orin keeps. Decisions build on it instead of resetting with every campaign."; 03 "WE FIND THE OPENING" — "Orin reads the signals and picks who is worth going after, and when."; 04 "WE DELIVER THE CUSTOMER" — "The customer shows up in the channels you already run, ready to buy." An underlined 11px monospace link "SEE HOW WE OPERATE" sits centred near the bottom of the stage, underline offset 7px. Which article is active is scroll-driven; keep exactly one visible at a time.

## §7 Manifesto screen, footer, and contact overlay

After the orbit, a 100vh manifesto screen (minimum 760px), centred text, top padding 8vh: the headline "We've built this at scale before. / This time we built it to do one thing." at the manifesto clamp size, maximum width 682px, then a row of three pill links with 12px gaps — "THE BRAIN", "THE METHOD", "THE CUSTOMERS" — each padded 12px by 20px, 2px teal border, 50px radius, translucent black fill with 10px backdrop blur, 14px monospace uppercase; the current pill's border turns coral. Below, a wide mascot placeholder stage (up to about 876px, masked to fade out toward the bottom) labelled "three-dimensional mascot placeholder"; a gentle idle sway is acceptable, its exact motion not recorded.

The footer overlaps the manifesto by 14vh, is at least max(1280px, 100vh) tall, and has 42px rounded top corners. Its main block is centred with 95px top padding: a 12px monospace eyebrow at 40% opacity, "THE CUSTOMERS YOUR COMPETITORS NEVER FIND"; the footer headline "Context resets. / Memory compounds."; a 15px paragraph at 68% white — "We don't sell AI. We don't sell software. We create customers. The service is new customer creation. The software is how we deliver it. No platform fee. No seat licences. No migration. Either we're creating new customers or we're not. You'll always know which."; a gradient "LET'S CONNECT" button (minimum height 48px, padding 16px by 40px, 15px); and a nav row "ARCHITECTURE / HOW WE OPERATE / MEET THE PEOPLE" with mint-underlined links whose colour transitions over 200ms. A giant wordmark placeholder spans the width below (the word "emberline" as oversized placeholder text), then a monospace contact line "HELLO@EMBERLINE.EXAMPLE" linking to `mailto:hello@emberline.example`, legal links "PRIVACY POLICY / WEBSITE TERMS OF USE / COOKIE POLICY" (all `.example` targets), and a meta row: left "EMBERLINE SIGNAL © 2026. THE AI COMPANY FOR NEW CUSTOMER CREATION. ALL RIGHTS RESERVED.", a small circle glyph centre, right "ALL RIGHTS PRESERVED TO THE BUILDERS.", each side at most 36% wide.

Both calls to action open a contact overlay: a fixed full-screen scrim (black at 70%) fading over 320ms ease, holding a bottom-anchored panel up to 730px wide, 40px padding, 12px radius, translucent teal fill with 45px backdrop blur, rising 56px while fading in — transform 550ms on cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease. Inside: a 16px close button, labelled inputs (16px by 20px padding, 12px radius, black at 30% fill, 14px text), 11px monospace uppercase coral error text fading over 200ms, and a gradient submit button whose glow overlay fades over 250ms. Submitting does nothing real; show a polite fictional confirmation. The overlay is a contact form only — never a consent or cookie dialog.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Load, first visit | Preloader | Video placeholder plays, percentage counts, bar fills; skip button dismisses | not recorded | not recorded | Measured structure; timing not recorded |
| Load | Hero copy | Headline and paragraph settle into place | not recorded | not recorded | Scroll-linked; not recorded |
| Continuous | Scroll-progress wheel dot | TranslateY 0 → 4.6px → 0, infinite | 1900ms | ease-in-out | Rendered capture + measured keyframes |
| Continuous | Ambient glow A | Translate 9vw/−5vh, scale 1.16, alternate infinite | 13000ms | ease-in-out | Measured keyframes |
| Continuous | Ambient glow B | Translate −9vw/−7vh, scale 0.88, alternate infinite | 17000ms | ease-in-out | Measured keyframes |
| Scroll (pinned) | Chapter captions | Cross-fade, visible at 82% opacity | 200ms | ease | Rendered capture + measured transition |
| Scroll (pinned) | Reveal line words | Rise from 115% with 2° rotation, fade in, 38ms stagger per word | 640ms transform / 380ms opacity | cubic-bezier(0.16, 1, 0.3, 1) / ease | Rendered capture + measured transition |
| Scroll (pinned) | Argument lines, truth rows, summary | Fade, rise, unblur; hairlines draw left-to-right | not recorded | not recorded | Scroll-scrubbed; not recorded |
| Scroll (pinned) | Orbit state headlines | Fade and rise 28px | 350ms | ease (default) | Measured transition |
| Scroll (pinned) | Operations articles | Cross-fade with translate | 350ms opacity / 500ms transform | ease (default) | Measured transition |
| Hover | Dock links, footer nav links | Colour change | 200ms | ease | Measured transition |
| Hover | Gradient call to action overlay | Gradient glow fades in | 250ms | ease | Rendered capture + measured transition |
| Scroll | Scene headlines | Short opacity settle as states change | 120ms | ease | Rendered capture |
| Click | Contact overlay scrim | Fade in/out | 320ms | ease | Measured transition |
| Click | Contact panel | Rise 56px and fade in | 550ms transform / 380ms opacity | cubic-bezier(0.16, 1, 0.3, 1) / ease | Measured transition |
| Form error | Error text | Fade in | 200ms | ease | Measured transition |
| Scroll | Dock shrink, brand plate recede, hero parallax, particle fields, orbit marker travel, mascot idle | Scroll-scrubbed transforms and canvas motion | not recorded | not recorded | Not recorded; keep gentle |
| Reduced motion | All loops and transitions | Loops off; durations collapse to near zero | 0.01ms transitions | n/a | Measured media query |

General measured pattern for scripted tweens elsewhere on the page: short durations cluster at 100–600ms with occasional 900–1300ms moves, power-style ease-in-out curves dominate, and scroll-scrubbed scenes use smoothing around 0.3–1.1 (unitless scrub values, not durations). Apply that pattern where a row above says "not recorded" rather than inventing a precise figure.

## Responsive

Measured breakpoints: 1023px (tablet adjustments, four rules), 900px (one rule), 700px (phone layout, ten rules), plus a 520px maximum-height guard and the reduced-motion query. At and below 1023px the brand plate moves to 5vw from the left, the manifesto nav wraps with 14px gaps and 6vw side padding, and multi-column scene copy begins stacking. At and below 700px the dock link row collapses behind the menu toggle and flyout, hero type uses the small end of its clamp with phone-specific line breaks in the strapline, chapter and reveal copy move from the right-hand column to full-width stacked positions, the orbit circle sizes to the viewport width, and the operations column widens. Tablet behaviour between 701px and 1023px is breakpoint-inferred from the stylesheet rules rather than separately observed, and phone layout is likewise stylesheet-derived: rendered capture evidence exists for the desktop viewport only, the phone pass did not complete, so treat every sub-1024px behaviour as inferred, not observed. State that honestly in your build notes. Keep the dock and progress indicator clear of the phone safe areas, and never let the fixed chrome cover the call to action.

## What does not exist

There is no pricing table, no plan comparison, no testimonial or logo wall, no blog or article list, no team grid with photographs, no FAQ accordion, no search, no account or login, no shopping cart, and no cookie or consent banner of any kind. There are no statistics, percentages, or client names anywhere; the only numbers are the four operation indexes and the copyright year. Do not invent any of these to fill space — the emptiness and scale are the design.

## Build

Build one self-contained page: semantic header, main with the four scenes in order, and footer; a fixed canvas aurora layer behind everything; canvas particle fields for the pinned chapter and orbit; scroll-driven scene progress with sticky stages (440vh and 1350vh scene heights preserved so pacing matches); the dock, brand plate, and progress indicator as fixed chrome; and the contact overlay as a dialog. Use only the seven measured hex values, the two type voices by character (neutral grotesque sans, monospace labels), labelled placeholder boxes for the hero still, intro video, wordmarks, pinwheel, and mascot, and `.example` targets for every non-anchor link and the contact email. Honour reduced motion, keyboard focus visibility, a skip link to the main content, and aria labels on the dock, toggle, and decorative canvases (hidden from assistive tech).

## Verify

Check: the page opens on the hero with dock bottom-centre, brand plate top-centre, progress indicator bottom-right; scrolling pins each scene in turn with chapter captions cycling, reveal words rising with the 38ms stagger, truth-row hairlines drawing, orbit states and operation articles cross-fading one at a time; both calls to action open and close the contact overlay with the 550ms rise; hover states fade over 200–250ms; the wheel dot loops at 1900ms and ambient glows drift at 13000/17000ms; at 390px wide the dock collapses to the toggle and nothing overlaps; with reduced motion the loops stop; no cookie banner ever appears; every link and email uses `.example`; and no real brand, person, product, place, price, or statistic appears anywhere.
