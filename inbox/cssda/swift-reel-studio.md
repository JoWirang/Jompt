---
title: Throttle and Reel — A Social Media Agency at Full Speed
sourceUrl: https://hyperspeed.agency/en/
siteType: Agency & Studio
author: agot
tags: [video-studio, social-media-agency, scroll-storytelling, kinetic-type, enquiry-dialog]
---

# Throttle and Reel — A Social Media Agency at Full Speed

## Role

You are a senior front-end engineer and motion designer. Build a complete, production-quality single-page marketing site for a fictional video and content studio called Throttle and Reel. The studio shoots, edits, animates, and publishes short-form social video and brand films for other companies. The page must feel like a speedometer crossed with a film set: deep green, warm cream, one hot orange, oversized rounded display type, looping muted video everywhere, and scroll-driven scenes that morph, fan, and stack as the visitor moves down the page.

## Goal

Deliver one self-contained page (semantic HTML, one stylesheet, one script; a framework is acceptable if the output stays a single page) that a visitor can scroll from a giant kinetic hero, through a rotating verb statement, three service panels, an artificial-intelligence video scene, a team section, a frequently-asked-questions accordion, and a huge closing call to action with a working enquiry dialog. Every interactive element must work: menu, sound toggle, language toggle, carousel arrows, accordion, dialog open and close, form validation states, and a fake submit that ends in a confirmation panel. Nothing may link to a real company, a real person, or a real address.

## Rules

- All brand names, people, places, statistics, and contact details are fictional. Invent them; never copy a real studio, client, or city address. Use placeholder media blocks (labelled gradient panels with a play glyph and a caption such as "placeholder reel 01") wherever video or photography would sit, and wire them so a real muted looping clip can be dropped in later without layout change.
- Use the exact palette, type scale, spacing, and motion values in this specification. Do not substitute a generic purple gradient, glassmorphism, or a default component-library look.
- Motion is part of the content, not decoration. Implement every row of the motion table in section 8A with its stated trigger, duration, delay, and easing. Respect prefers-reduced-motion everywhere: no pinned scenes, no morphing letters, no marquee, no autoplay motion beyond a static poster frame.
- The page must work with keyboard only: visible focus rings, dialog focus trap, escape closes overlays, accordion buttons expose expanded state.
- No currency symbols and no prices anywhere. The frequently-asked-questions section may discuss cost in words only.
- Keep the layout intact at 1920 by 1000, 1366 by 768, 390 by 844, and 360 by 640 with no horizontal overflow.

# Replica Specification

## §1 Palette and type

Colour tokens (use these hex values exactly):

- Forest green, primary ground: #006343
- Warm cream paper, primary text on green and ground for light scenes: #ffeebc
- Pale blue blush, secondary accent for large display words on cream: #d2e8ff
- Hot orange, call-to-action and hover accent: #ea672d
- Cocoa brown, scrim and secondary text on cream: #5d372a
- Near-black ink for the darkest footer strip: #06140e
- Pure white #ffffff only inside video placeholder gradients and the enquiry dialog surface.
- Traffic-light dots for a fake browser chrome in the artificial-intelligence scene: #ff5f57, #febc2e, #28c840.

The measured body background is rgb(0, 99, 67), which is #006343, and the measured body text colour is rgb(255, 238, 188), which is #ffeebc. Alternate scenes between the green ground and the cream ground; never introduce a third ground colour.

Typography:

- Display face: a heavy rounded grotesque in the spirit of "Gismo Round" with fallbacks "Oswald", Impact, sans-serif. Weight 900, uppercase, letter-spacing -0.03em, line-height 0.88 for the largest headings and 1.0 for reel rows. The hero display size measured 278.4px at a 1920px viewport, roughly 14.5vw; scale it with clamp so it never exceeds the viewport width.
- Body face: "Manrope", system-ui, sans-serif; weights 500, 600, 700, 800, 900. Body copy 16px to 18px, line-height 1.5.
- Section heading scale: clamp(1.5rem, 7.8vw, 2.5rem) on small screens rising to a maximum width of 42vw on desktop for the big two-line headings.
- Small meta text: 0.875rem to 1.0625rem, uppercase, letter-spacing 0.08em.
- Two easing tokens drive almost everything: camera ease cubic-bezier(0.62, 0.02, 0.16, 1) for colour, opacity, and shadow; snap ease cubic-bezier(0.18, 1, 0.24, 1) for transforms that should land with authority. A third curve, cubic-bezier(0.2, 0.8, 0.2, 1), drives the letter-grid morph items.

Layout constants: page gutter clamp(20px, 4vw, 72px); scenes are full-viewport height or taller; several scroll scenes are pinned for 300svh and 360svh of scroll travel; cards use 24px to 32px corner radius; pill buttons are fully rounded with 14px by 28px padding.

## §2 Header and hero

Fixed header, transparent over the hero, containing from left to right: a small square logo mark built from four morphing letter tiles, a counter reading "000" that counts up with scroll progress, a pill button labelled MENU, a pill labelled WITH AI that jumps to the artificial-intelligence scene, a hot-orange pill labelled LET'S SHOOT that opens the enquiry dialog, a SOUND toggle pill, and a language pill showing EN with BG as the alternative. On narrow screens keep only the logo, MENU, and LET'S SHOOT visible; move the rest into the menu overlay.

The hero is a pinned scene. Behind everything, two muted looping placeholder reels crossfade. In front, three enormous stacked words — SOCIAL, MEDIA, AGENCY — each duplicated in a clipped layer so the words appear to slide over themselves. A morphing letter grid (class hooks lg, lg-morph, lg-hero) animates four tiles through letter shapes on load. Under the words, a line reads "Get in touch" followed by a fictional phone number and an email address on the example domain, written as hello at throttleandreel.example in the footer contact block so it never reads as a real mailbox. A "Follow us" row lists three fictional social labels. Scrolling the first viewport height scrubs the hero words apart and fades the contact line out.

## §3 Rotating verb statement

A cream scene headed OUR AGENCY, then a vertical slot machine of verbs, one visible at a time: SHOOTS, EDITS, ANIMATES, TELLS STORIES, BUILDS BRANDS, FORMS COMMUNITIES, HOOKS, SELLS. Each verb rolls in from below with the snap ease while the previous rolls out upward; side slots peek at reduced opacity. Beside it, a paragraph: "We shoot with cameras, but more importantly we work with people. Attention to detail and understanding of clients is our specialty." Left and right arrows step the verb manually and pause the auto-advance for eight seconds. The scene is pinned for roughly 300svh so scrolling also advances the verbs.

## §4 Services

Heading block: "What we do" as a small eyebrow, then "Speeding up the job" as the big heading, a paragraph explaining that speed never costs quality and that work is shot in every resolution and format needed, and the line "Pick a frame and hit play." Then a three-panel fan of service cards under the heading "FROM 0 TO 100 IN ONE PLACE":

1. VIDEO PRODUCTION — "Got an idea? We turn it into a video people actually want to watch. Concept, production, edit, grade, all in one place."
2. CONTENT VIDEO — "Video that stops the scroll. We shoot frame after frame, edit for the platform, and leave you with enough content to keep posting for weeks."
3. MOTION AND POST — "We bring it all together: edit, sound, colour and motion. You get a polished final cut, ready for every channel and format."

Each card carries a placeholder reel, a big two-line title, the paragraph, and a LET'S SHOOT pill that opens the enquiry dialog with that service preselected. Cards fan out from a stacked deck as the scene scrolls into view, tilt slightly toward the cursor on hover, and their titles change colour over 620ms with the camera ease when the scene background flips from cream to green.

## §5 Artificial-intelligence video scene

A dark scene presenting a fake chat window for a fictional assistant. Browser chrome dots in #ff5f57, #febc2e, #28c840 sit in the title bar beside a fictional product name. A typed prompt appears character by character with a blinking caret: "Make me a really cool video for the business on the latest trends..." Then four status lines check in one by one — Reading the brief; Looking for the trend, not the cliche; Generating the shots; Of course, here you have the most modern frames with the right amount of throttle. Five vertical placeholder clips in 9 by 16 aspect fan out beneath the chat, each fading and rising in sequence. An "Ask anything" input with a spinning asterisk ring sits at the bottom; submitting it appends the visitor's text as a new prompt bubble and replays the status lines. Copy above the window explains that when the camera cannot get the shot, generated frames are made to belong in the same production.

## §6 Team and questions

Heading "WE ARE THROTTLE AND REEL" with the paragraph "A small team, big ideas and a lot of footage. The people who actually shoot, edit and publish. We work closely, think fast and make videos that look exactly the way they should." Five fictional first names appear as large reel rows — for example MARA, TOMAS, IVY, PETAR, LENA — each row revealing a placeholder portrait panel on hover or focus, the row text shifting from blush #d2e8ff to cream over 600ms.

Frequently asked questions, five items, each a button with a plus glyph that rotates to a cross:

- What does a video cost? It depends on format and how much is shot at once; a commercial and a batch of ten vertical clips are different jobs; describe the need and receive a figure, not a range.
- How long does it take? Usually two to three weeks from brief to finished file; a month of content can be shot in a single day.
- Who owns the footage? The client, final files and raw material, no time limit, no channel restriction.
- How many revisions are included? Two rounds, and the edit is reviewed together so the second is rarely needed.
- Can you shoot outside your home city? Yes, travel is itemised in the quote up front.

## §7 Closing call to action, dialog, and footer

A full-viewport green scene: MAKE IT REEL in display type, then an infinite marquee repeating LET'S SHOOT separated by middle dots, moving left at constant speed, pausing on hover. Clicking the marquee or the big heading opens the enquiry dialog.

Enquiry dialog: cream surface, 32px radius, close cross top right. Title "Enquiry". A radio-chip group: Ad, Social video, Motion and post, AI video, Other. Fields for name, email, and a short message. A consent checkbox labelled "I agree my details may be used to answer this enquiry." Submit button "Send it" with a right arrow. On valid submit, swap to a confirmation panel: "Done. The letter is open on your side. Send it and we will be in touch within one working day." with a Close button. Invalid fields shake once and show an inline message.

Footer: contact columns (Phone, Email, headquarters line reading "Based in a small capital, working globally"), a paragraph describing the studio, social labels, copyright line with the current year, "Made with love and code" credit, and links labelled Cookies, Privacy policy, Terms of use that open simple text panels rather than navigating away.

## §8A Motion Table

Source labels: CDP means measured in a real browser animation capture of the reference page; CSS means read from its stylesheet; JS means read from its script bundle. Rows marked untriggered were present in code but did not fire during capture; implement them as written and label them honestly in code comments. Every row: library GSAP with ScrollTrigger plus Lenis smooth scroll, free alternative in parentheses; reduced-motion column applies to all rows.

| # | Trigger | Element and property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library (free alternative) | Reduced motion | Source |
|---|---------|----------------------|---------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Page load | Hero letter tiles, transform and opacity | scattered tiles to assembled logo | 1250ms, delays 0 / 55 / 110 / 165ms | cubic-bezier(0.7, 0, 0.15, 1); opacity 875ms cubic-bezier(0.6, 0, 0.3, 1) | none | WAAPI (CSS transitions) | tiles appear assembled | CDP |
| 2 | Page load | Hero clip reveal, clip-path | inset fully closed to open | 1100ms, delay 80ms | cubic-bezier(0.7, 0, 0.2, 1) | none | CSS (same) | no clip, fade only | CDP |
| 3 | Scroll scrub | Letter-grid items, transform | grid A to grid B positions | scrubbed; settle transitions 380ms | cubic-bezier(0.3, 0, 0.2, 1) | pinned, scrub | GSAP ScrollTrigger (IntersectionObserver plus CSS) | static grid | CDP |
| 4 | Scroll scrub | Letter-grid items, transform micro-settle | overshoot to rest | 65ms to 750ms variable | cubic-bezier(0.2, 0.8, 0.2, 1) | pinned, scrub | GSAP (CSS) | none | CDP |
| 5 | Scroll into scene | Verb slot centre, transform | translateY 100 percent to 0 | 1040ms | cubic-bezier(0.18, 1, 0.24, 1) | pinned 300svh | GSAP (CSS keyframes) | verbs listed statically | CDP |
| 6 | Scroll into scene | Verb slot sides, transform and opacity | offset and 0 opacity to peek position | 840ms, delays 480ms then 1680ms and 1760ms for later lines | cubic-bezier(0.18, 1, 0.24, 1); opacity 600ms camera ease | pinned | GSAP (CSS) | static | CDP |
| 7 | Scroll into scene | Service cards fan, transform | stacked deck to fanned row | 1300ms | cubic-bezier(0.62, 0, 0.28, 1) | scrub | GSAP (CSS) | cards in final row | CDP |
| 8 | Hover or focus | Pill buttons, colour background shadow | cream pill to hot orange | 400ms | cubic-bezier(0.62, 0.02, 0.16, 1) | none | CSS (same) | instant colour change | CDP |
| 9 | Hover | Jelly asterisk in buttons, transform | rest to jelly wobble to rest | 980ms; leave animation 520ms | linear keyframes | none | CSS keyframes (same) | no wobble | CDP |
| 10 | Scene background flip | Big headings and side text, colour | brown to cream | 620ms | cubic-bezier(0.62, 0.02, 0.16, 1) | scroll-triggered class | CSS (same) | instant | CDP |
| 11 | Scroll into scene | Artificial-intelligence cards, opacity | 0 to 1, staggered | 320ms each | cubic-bezier(0.62, 0.02, 0.16, 1) | once on enter | GSAP (IntersectionObserver) | visible immediately | CDP |
| 12 | Typing loop | Chat caret, opacity blink | 1 to 0 to 1 | 1060ms infinite | linear | none | CSS keyframes (same) | caret steady | CDP |
| 13 | Typing loop | Status line dots, transform | rest to bounce | 1000ms, delay -330ms phase offset | linear | none | CSS keyframes (same) | dots static | CDP |
| 14 | Idle | Ask-ring asterisk, rotate | 0deg to 360deg | 16000ms infinite | linear | none | CSS keyframes (same) | no rotation | CDP |
| 15 | Idle | Sound equaliser bars | scaleY cycle | 1100ms infinite | linear | none | CSS keyframes (same) | bars static | CDP |
| 16 | Hover | Team reel rows, colour | blush #d2e8ff to cream | 600ms | cubic-bezier(0.62, 0.02, 0.16, 1) | none | CSS (same) | instant | CDP |
| 17 | Arrow hover | Carousel arrows, opacity | 0.35 to 1 | 300ms | cubic-bezier(0.62, 0.02, 0.16, 1) | none | CSS (same) | instant | CDP |
| 18 | Accordion toggle | Answer panel height and plus rotation | closed to open | 540ms | cubic-bezier(0.76, 0, 0.24, 1) | none | CSS grid-rows (same) | instant open | CSS, untriggered in capture |
| 19 | Dialog open | Enquiry dialog, transform and opacity | translateY 24px and 0 to rest and 1 | 520ms | cubic-bezier(0.3, 0, 0.2, 1) | locks scroll | CSS (same) | fade only | CSS, untriggered in capture |
| 20 | Idle | Closing marquee, translateX | 0 to -50 percent loop | 18000ms infinite | linear | none | CSS keyframes (same) | marquee static | CSS, untriggered in capture |
| 21 | Scroll | Smooth scrolling inertia | native to eased | continuous | Lenis default | whole page | Lenis (native scroll) | native scroll | JS |
| 22 | Preloader | Progress bar and subtitle fade | visible to hidden | opacity 160ms | linear | blocks scroll until done | CSS (same) | skip preloader | CDP, artefact-adjacent: implement a plain fade, never a spinner gate |

Honest caveats: the reference page sits behind a bot-verification interstitial that intermittently replaced the document during capture; the genuine animation events above were recorded in the runs where the real page loaded (587 events in the fullest run, of which the verification spinner repeats are excluded as artefacts). Palette, type, and section order were read from the served stylesheet and document once loaded. Exact pin distances for the 300svh and 360svh scenes come from section classes in the document; treat them as targets, not frame-perfect guarantees. Video content itself was not inspected frame by frame; placeholder reels stand in for it.

## Responsive

Breakpoints measured in the stylesheet: 1240px, 1180px, 980px, 860px, 820px, 700px, 600px, 360px, plus a combined max-width 860px or max-aspect-ratio 5/4 query. Behaviour: below 980px the service fan becomes a vertical stack with each card full width; below 860px the verb slot and its paragraph stack, arrows move under the slot; below 700px the header collapses to logo, MENU, and LET'S SHOOT, hero words scale to 18vw, team rows lose the hover portrait and show a small thumbnail instead; below 600px the artificial-intelligence cards become a horizontal snap-scroll row; below 360px display type clamps to 2.5rem maximum and pill padding shrinks to 10px by 18px. The enquiry dialog becomes a bottom sheet below 700px. Test at 390 by 844 and confirm no horizontal scrollbar and that pinned scenes still release.

## What does not exist

No pricing table, no currency amounts, no client logo wall with real brands, no blog, no careers page, no login, no search, no cookie-consent banner design (the Cookies link opens a plain text panel), no map embed, no real social embeds, no analytics dashboard, and no second language version beyond the EN and BG pill toggle which may swap only the hero words and navigation labels. Do not invent awards, view counts, or named clients.

## Build

Single page, semantic landmarks: header, main with one section per scene, footer. Placeholder media as figure elements with aspect-ratio boxes (16 by 9 for service reels, 9 by 16 for artificial-intelligence cards, 4 by 5 for portraits) so real muted looping video with playsinline and preload none can replace them. Use GSAP and ScrollTrigger from a public CDN and Lenis for smooth scroll, or the free alternatives named in the table; either way the page must remain fully readable with JavaScript disabled, with all scenes in final positions. Keep total custom CSS under roughly 60 kilobytes and script under 40 kilobytes before compression. Fonts: load Manrope weights 500 to 900 and a heavy rounded display face with font-display swap; fallbacks must not shift layout.

## Verify

Check each item and report pass or fail: hero words and letter tiles animate on load with the stated delays; verb slot advances by scroll, by arrows, and pauses after manual input; service cards fan and preselect the dialog chip; chat typing, status lines, and card fan run once on entry and replay on submit; accordion opens one item at a time with correct expanded state; dialog traps focus, closes on escape, validates, and shows confirmation; marquee loops seamlessly and pauses on hover; reduced-motion mode removes pinning, morphing, marquee, and typing; keyboard-only pass reaches every control with a visible ring; 390 by 844 and 360 by 640 show no horizontal overflow; no real names, addresses, prices, or currency symbols appear anywhere; all hex values match section 1.
