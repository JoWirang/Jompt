---
title: Corkmind — The Absurdly Intelligent Coaster
sourceUrl: https://oryzo.ai/
siteType: Tech & SaaS
author: agot
tags: satirical-product, scroll-story, webgl-placeholder, pinned-sections, cork-coaster
---

# Corkmind — The Absurdly Intelligent Coaster

## Role

You are a senior creative front-end engineer building a deadpan satirical product launch page for a fictional company, Studio Fablefield, and its fictional product Corkmind: a plain cork coaster marketed with the full vocabulary of an artificial-intelligence hardware launch. The comedy is in the contrast — enormous pinned scroll sections, a giant product render, benchmark tables, an open-weight model release, and breathless claims, all in service of a disc of cork that does nothing. Play it completely straight. Never wink in the interface copy beyond the jokes written in this specification, never add a real checkout, and close with the honest reveal that the product does not exist and the page is a portfolio piece for the studio.

## Goal

Produce one very long scroll-driven page, roughly fifty-six thousand pixels tall at a 1920 by 1000 viewport, made of pinned full-screen chapters: hero, an eight-viewport intelligence chapter, a thirteen-viewport wearable gallery, a ten-viewport features chapter, encryption and grip chapters of four viewports each, a sustainability chapter, testimonials, a horizontal social strip, a product configurator with three stack heights, an open-weight model release, and a footer reveal. A fixed header, a fixed scroll hint, and a right-edge scroll indicator frame the whole journey. The coaster itself is a labelled placeholder render — a warm cork disc drawn with CSS gradients or inline SVG, or a lightweight canvas — never a copied photograph and never a real product image.

## Rules

- Use only the fictional brand, studio, people, reviews, and figures written in this specification. Invent no real company, real person, real social account, or real publication.
- Every outbound link and email address ends in .example — for example https://fablefield.example and hello@fablefield.example (addresses are followed by a space or a closing bracket, never by a sentence-ending full stop).
- No currency symbols and no currency codes anywhere. The product has no price; the configurator compares stack heights, not prices.
- All imagery is labelled placeholder artwork: cork disc, mug silhouette, gallery panels, magazine cover, testimonial portraits as initials in circles. No photographs of people, no copied logos, no external video embed; the video overlay contains a labelled placeholder player.
- No real checkout, cart, payment, account, login, or waitlist backend. Buttons that imply commerce are inert or toggle local state only, and the footer states plainly that nothing is for sale.
- The newsletter form validates locally and shows a message; it sends nothing anywhere.
- Respect prefers-reduced-motion: pinned chapters become ordinary stacked sections, scrubbed transforms are replaced by final states, looping pulses stop, and the horizontal strip becomes a normally scrollable row.
- Keyboard and touch users must be able to reach every chapter and operate the flip button, product options, gallery, and forms without relying on hover or wheel input.

## Replica Specification

### Measurement caveat, stated honestly

This specification was measured from served HTML, CSS, and JavaScript plus a rendered-motion capture in a headless browser at 1920 by 1000. The full load event timed out in capture, so the successful rendered pass used the domcontentloaded variant followed by a long scroll pass; a commit variant with hover and wheel interaction was also run. The mobile rendered pass failed with an empty response on the domcontentloaded variant and only partially rendered on the commit variant (menu button present, headline still 32px, document width overflowing at 634px), so mobile behaviour below is described from the stylesheet media queries at 767.98px and is labelled CSS-measured. No live interactive browser session was used: states that capture never triggered — the video overlay, the mobile menu, newsletter states, copy-to-clipboard — are labelled CSS-measured or JS-measured. Scrubbed scroll motion is driven from JavaScript with damping and stiffness constants read from the bundle; exact per-frame easing of scrubbed transforms was not captured, so those rows are labelled JS-measured with the constants, while discrete transitions observed in capture are labelled CDP. The external video embed failed to load in capture, which is one more reason the replica uses a labelled placeholder player.

## §1 Palette and type

Palette, CSS-measured tokens confirmed rendered:

- Warm cream, the main ink and light surface: #ffedd7. A near-identical cream #ffedd6 appears in translucent overlays.
- Near-black brown, page background and dark ink: #100904.
- Burnt orange, primary accent and call-to-action fill: #dc5000, with glow tints #ffa000 and #e07010 used in the video thumbnail border and shadow.
- Dark brown, button fill on dark chapters: #382416.
- Grey-brown, muted text and progress track: #6c5f51.
- Deep green #445231, mid green #5d6c49, and pale green-cream #f6e0c6 for the sustainability chapter and the preloader field; the preloader background measured #4b5c3d.
- Error red #ff6b6b for newsletter messages.
- Cork placeholder gradient: radial from #e8c39a at the centre through #c98f5a to #a06a3c at the rim, with darker speckles. This gradient is an invented placeholder treatment, not a sampled photograph.

Type, CSS-measured with rendered confirmation at desktop:

- Display family: a variable neutral grotesque; substitute Inter or a similar grotesque with weight 500 as the workhorse. Body text uses the matching text cut at weight 400 to 500. Mono accents use a clean monospace for the citation block only. A serif italic appears for a few editorial asides; substitute Georgia italic.
- Fluid scale driven by a screen unit so type grows with the viewport: headline 164px at 1920 wide, line-height 0.9, letter-spacing -0.018em; chapter titles 68px, line-height 0.9, uppercase; feature titles 45px, line-height 1, uppercase; subheads 24px and 16px uppercase with line-height 1.09; body sizes 38px, 24px, and 18px; quote 30px; button and header links 16px uppercase.
- Uppercase is applied by CSS to titles, labels, buttons, and nav, not typed into the copy.
- Dashed rules are a signature detail: 1px tall repeating linear gradient, 2px dash and 2px gap, in cream on dark chapters and near-black on light chapters.

Grid and frame, CSS-measured:

- Sixteen-column grid on desktop with side padding 3.125vw, which is 60px at 1920 wide; vertical padding derived from the same unit, about 32px. Four columns on mobile with side padding about 16px at 375 wide.
- Fixed header at top, inset by the side padding: wordmark left, about 94 by 21px once settled, nav right with four links — Intro, Features, Product, Contact — 16px uppercase, each a flipper link whose label rolls vertically on hover. A dashed rule sits under the header. The header inverts to dark ink on light chapters.
- Fixed footer strip at bottom: scroll hint left with a small animated arrow glyph and the words Scroll to continue, a centre dot, and a right-aligned model label. It fades or hides as chapters demand.
- Right-edge scroll indicator: a cream bar 60px wide and 200px tall on desktop, 100px on mobile, sliding down the right edge in proportion to scroll progress, partially off-canvas at rest. In capture it sat translated about 46px right and moved from y 0 to about y 44px across the first chapters; build it as a progress thumb, not a native scrollbar, and hide the native scrollbar.
- Buttons are pills, border-radius 3em, padding 1.2em by 2em, uppercase, weight 500, white-space nowrap. Large buttons pad 1.5em by 3em. Variants: cream fill with dark text, orange fill #dc5000 with dark text, and dark brown fill #382416 with cream text and a 2px transparent border that glows orange on hover.

## §2 Preloader and hero

A full-screen preloader in deep green #4b5c3d with a canvas-style placeholder animation of the cork disc drawing itself; it clears to transparent once the page is ready and must never block content for more than a moment or trap keyboard focus. Treat it as an artefact: keep it brief, skippable, and absent under reduced motion.

Hero chapter, 100vh, inner stage fixed while it is active. Composition at 1920 by 1000: a tagline block top-left reading, in three short lines, Made for mugs. Built for tables. Designed to lift, insulate, and grip — followed by a sentence that the simplest moment should feel considered, and a credit line naming Studio Fablefield as the award-winning studio behind it. Centre stage is the giant cork disc placeholder, slowly rotating and tilting toward the pointer, with a soft shadow beneath it. Bottom-left is a hero card, about three grid columns wide and half the viewport tall, with a header row of small uppercase labels and a right-aligned description; a small blinking dot in the card header pulses opacity 1 to 0.2 to 1. Bottom-right is a video thumbnail, about 204 by 115px, 16:9, border-radius 0.75rem, wrapped in a glowing orange border — inset shadow in #ffa000 and #e07010 at about sixty-five percent opacity, outer glow #ff8c00 at forty percent — with a centred Play label in 13px uppercase cream. The thumbnail starts at opacity 0 and fades in as the hero settles. Clicking it opens the video overlay described in §11.

## §3 Intelligence chapter

An 800vh chapter with a fixed inner stage; scrolling scrubs the sequence. It opens with a pre-header row — small labels left and right — then the headline Is not just a coaster at 68px, then the giant line Powered by AI with an asterisk, set at 164px across about 955px, with a model badge reading Corkmind-1. A hand placeholder graphic invites a hover high-five; when the pointer passes over it, a sixth finger appears and a caption jokes that the model was asked for five and heard six, with a footnote that the asterisk stands for a familiar illustration program rather than artificial intelligence — phrase the footnote generically, for example: asterisk: actually an illustration tool. Then a wearable teaser: the disc worn as a pendant, a warning label that the stunt was performed by professionals, and a fake social prompt card with a Send button in orange, 108 by 56px, asking the product to wear a swimsuit; sending appends the request to a small gallery in the next chapter rather than contacting anyone. Copy stays short, uppercase labels over large statements, one idea per screenful of scroll.

## §4 Wearable gallery and magazine

A 1325vh chapter with a fixed stage. A large gallery panel, height eighty percent of the viewport and width in an 85:110 ratio, cycles through placeholder scenes of the disc worn in absurd ways: as a pendant, as a hat, as sunglasses, held between teeth, in a pocket. Thumbnails at thirty-five percent scale move in a strip beneath or beside the main panel; the active scene is labelled with a small caption. One scene is covered by a blurred overlay with a frosted white wash at thirty percent opacity and a message bar in near-black at ninety-two percent opacity, its send button ringed by a pulsing orange glow. The chapter ends as a magazine cover: issue number, a cover line about artificial-intelligence slop ideas for winter, a barcode placeholder, and the headline We are so cooked, with a short paragraph joking that the coaster is taking everyone's jobs. All panels are labelled placeholders with simple shapes; no people are depicted.

## §5 Features chapter

A 1050vh chapter with a fixed stage and the disc render centre-right. Three feature items occupy the left five grid columns, each full-height, spaced between top icon and bottom title, crossfading and sliding as scroll progresses. Item one: lift — a precision-engineered rise exactly one coaster thick, headline Elevate your coffee experience at 45px. Item two: temperature — handles extremes from piping-hot mugs to ice-cold drinks, headline Thermodynamic stability, with a vertical temperature slider whose bar is a gradient from pale #fdfeed through #ffbf02, #e9500e, #cd197d, #8c019c, and #250187 to #030310, scaling on its x-axis as the chapter scrubs, plus small equation footnotes in the bottom-right. Item three: circularity — headline Now 37.9 percent more circular, with a rotating circular logo placeholder, a curve canvas placeholder plotting roundness, and playful model labels for temperature settings and a thermal diffusion model disclaimer that the visualisation is not a warranty. Feature icons are 60px on desktop, 37px on mobile. Extra footnote items sit bottom-right at opacity 0 until their feature is active.

## §6 Encryption chapter

A 400vh chapter with a fixed stage, centred column. Tagline Secure communications simplified, title Smart flip encryption at 68px across about 456px, and a short paragraph: write a message, flip, instantly secure until someone flips it back. Below is a text field, centred text, padding 1em by 1.5em, and a pill flip button 216 by 54px in cream with dark text. The button label is a two-line roller: Encode message over Decode message, the inner strip translating up by 2.5em when active. Clicking flips the field content — reverse the string and swap a few characters so it looks encoded — and flips the label; clicking again restores the original. This is a toy, labelled as such by the copy; do not imply real security. The flip transition was observed rendered: transform 180ms ease-in-out.

## §7 Grip chapter

A 400vh chapter with a fixed stage, centred header. Tagline Precision grip, zero drama, title Grip-locked antislip technology at 68px across about 773px, paragraph about micro-textured cork so grippy the drink files a restraining order against gravity, spills politely discouraged. Centre is a zoom box, width thirty-five percent of viewport height, showing a magnified cork texture placeholder with a label chip and a friction coefficient readout of 0.80. Below, a scroll instruction icon: a small mouse-wheel glyph, 2em wide, at fifty percent opacity, its wheel dash animating stroke-dashoffset 2 to 0 over 1000ms linear infinite — observed rendered twice in capture, on both wheel paths. The disc in this chapter resists pointer drags with a spring and snaps back, demonstrating grip.

## §8 Sustainability chapter

A light chapter: pale green-cream #f6e0c6 background, dark ink, header inverting to dark. Hero portion 500vh with a sticky inner stage: tagline, title Sustainability with a small pre-title, and a paragraph that the cork is plant-based and vegan-friendly with a joke that no cows were harmed. Two large circular canvas placeholders, about 660px and 429px at desktop, show a harvest animation and rotating text as placeholders. Below, three item cards on #f6e0c6 with generous padding: average age of first harvest, twenty-five years; harvesting interval, about nine years for bark to regrow; power draw while in use, none — no compute, no tokens, say please and thank you guilt free. Each card has a number, a 45px uppercase title, and a short paragraph. Figures are presented as the fictional product's claims, in the same deadpan voice.

## §9 Testimonials and social strip

Testimonials hero, 100vh: title People all around the world love Corkmind at 68px across about 660px, a paragraph inviting the reader not to take the studio's word for it, and a ratings header with dashed rules: custom reviews count 364, average 4.9 of 5. Then a table of five reviews, each row flex space-between with 1em vertical padding, dashed separators, star ratings in orange, a quote at 30px, and a fictional reviewer with an absurd title: a space-station hopeful who cannot go to orbit without it, an old-school pirate guarding his coaster like treasure, an artificial-intelligence influencer calling it cinematic, a minimalist who tried wearable mode and achieved attention, and a flat-earth believer whose table has not been this protected since gravity lost trust. Invent names in that spirit; use no real person.

Social strip: a sticky 100vh stage with a horizontal row of tall cards, height eighty percent of the viewport, gap about 24px in the chapter's local unit, translating left as the reader scrolls vertically. Cards are sticker-like placeholders with short claims: runs on the edge, refuses the cloud, on-device always on, twenty-four seven uptime with no power required, deployable on a consumer graphics card, perfect by design, drop-tested with the damage being to the floor, legacy support since the fifth millennium before the common era. A progress row of segments beneath fills segment by segment; each segment transitions flex-grow and background colour over 300ms. Two cards are wide photographic placeholders, the rest are text stickers in cream, orange, and green.

## §10 Product configurator and open-weight release

Product hero, 100vh: centred caption Choose your own Corkmind, a giant wordmark placeholder about fifty percent of viewport width in a 809:174 ratio, the disc render beneath it, and three large dark pill options — Corkmind 157 by 70px, Corkmind Plus 196 by 70px, Corkmind Ultra 235 by 70px at desktop — the active one glowing. Selecting an option stacks one, two, or three discs in the render and swaps the details below with a flipper roll. Details chapter: three descriptions — the original, refined until inevitable; a little more presence, double the cork; maximum stack for maximum unnecessary satisfaction — each with a join-waitlist pill that toggles a local joined state and sends nothing. A comparison table lists stack count, lift in coaster thickness, material cork, connectivity none, pairing not required, updates never, and best-for lines from daily mugs to maximum lift. No prices anywhere.

Open-weight release: centred column about six grid columns wide, tagline Our state-of-the-art open-weight model, title with the model name, three dark pill links — Paper, Model (.obj), Code coming soon — pointing to https://fablefield.example/paper , https://fablefield.example/model , and a disabled-looking third pill. An abstract paragraph presents Corkmind-1 as an open-weight three-dimensional model of a cork coaster for rendering and gloriously unnecessary research, released in a plain mesh format with baseline results on a single-desk benchmark that was very possibly rigged. Limitations note heavy dependency on gravity, mugs, and human deployment. A peer-review quote from an anonymous forum user, and a citation block in monospace on cream at eleven percent opacity, padding 1.5em, with fictional title, author Studio Fablefield, year 2026, and a note that code is coming soon.

## §11 Video overlay, footer reveal, and forms

Video overlay, CSS-measured: fixed inset 0, background black at ninety percent opacity, z-index above header, hidden by default at opacity 0. Inside, a centred sixteen-nine placeholder player labelled as a product film placeholder, a circular mute button 2.5em in black at fifty percent opacity bottom area, a mobile close button 3em in dark brown top-right, and a custom cursor label that reads Play, Pause, or Close depending on pointer position, its glyph fading over 150ms. Escape and the close button dismiss it; focus returns to the thumbnail. No external embed is loaded.

Footer: top area offset five grid columns, width eleven columns, flex space-between, large title at 68px across about 933px: We caught your attention with a non-existent product. If we can sell a coaster, imagine what we can do for your brand. A dark pill link to https://fablefield.example sits beside it. Below, a share row with a Copy URL button; copying shows a copied state where an orange pill background fades in behind the label — the fade-in is instant on copy and the fade-out is a slow 3000ms ease, CSS-measured. A newsletter block: label Subscribe to the studio newsletter, an email input with a circular submit button 2.5em that translates up fifty percent, spins a loading glyph while busy, and shows a message line in uppercase 16px that turns error red #ff6b6b on invalid input. Contact columns list new-business and general email addresses at fablefield.example, social links labelled Chirp, Sketchloop, and Workloop pointing to https://social.example handles, and terms and privacy links to https://fablefield.example/terms and https://fablefield.example/privacy . Final line, small and plain: this entire site is a fictional creative project; the product does not exist, nothing is for sale, and all claims are satirical.

## §8A Motion Table

Trust order per row is CDP rendered first, then CSS-measured, then JS-measured. Scrubbed chapter motion is JavaScript-driven with damping and stiffness smoothing; discrete transitions are CSS.

| # | Element | Trigger | From to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Grip instruction wheel dash, two paths | Chapter present, looping | Stroke-dashoffset 2 to 0, opacity 0.6 | 1000ms, delay 0ms, infinite | Linear, declared and rendered linear | CDP, two events |
| 2 | Gallery message send-button glow ring | Scene present, looping; removed when the request is added | Scale 0.8 to 1 to 0.8, orange shadow ring | 1000ms, delay 0ms, infinite | Declared ease-in-out in CSS; rendered easing reported as linear in capture — build ease-in-out and note the discrepancy | CDP for duration and rendered easing, CSS for declared easing |
| 3 | Encryption flip button label roller | Click flip button | Inner strip translateY 0 to -2.5em, label Encode swaps to Decode | 180ms, delay 0ms | Ease-in-out, declared and rendered | CDP |
| 4 | All pill buttons | Hover or active state | Background and text colour swap between cream, orange, dark brown variants | 180ms, delay 0ms | Ease-in-out for background, plain ease timing for colour at the same 180ms | CSS-measured, not capture-triggered |
| 5 | Dark pill buttons | Hover | Border colour transparent to orange glow, inset shadow deepens | 250ms, delay 0ms | Default ease, no easing token declared | CSS-measured |
| 6 | Header nav items and dimming blocker | Menu open, chapter change | Opacity 0 to 1 for blocker in near-black at seventy-five percent; nav items fade | 180ms, delay 0ms | Default ease | CSS-measured |
| 7 | Mobile menu panel | Menu button | TranslateX 101 percent to 0, full-height dark panel from the right | 500ms, delay 0ms | Default ease; no easing token declared | CSS-measured, mobile pass failed in capture |
| 8 | Hero video thumbnail | Hover | Thumbnail scale up slightly; glow and border opacity and blur shift | 300ms, delay 0ms | Ease | CSS-measured |
| 9 | Hero play label | Hover | Scale up slightly | 300ms, delay 0ms | Ease | CSS-measured |
| 10 | Video overlay mute and close buttons | Hover | Background colour darkens | 200ms, delay 0ms | Ease | CSS-measured |
| 11 | Video overlay cursor glyph | Pointer zone change | Opacity 0 to 1 between Play, Pause, Close glyphs | 150ms, delay 0ms | Ease | CSS-measured |
| 12 | Gallery blurred overlay image | Request sent | Blur 0.75em holds while white wash opacity and background shift | 500ms filter, 1000ms opacity and background, delay 0ms | Default ease | CSS-measured |
| 13 | Gallery message bar | Scene enter | TranslateY into place with a slight overshoot curve | 500ms, delay 0ms | Cubic-bezier(0.3, 0, 0.66, -0.3) | CSS-measured |
| 14 | Social strip progress segments | Scroll progress | Flex-grow expands active segment, background grey-brown to cream | 300ms, delay 0ms | Default ease | CSS-measured |
| 15 | Footer copy button background | Copied state ends | Orange pill opacity 1 to 0 slowly; entering copied state is instant with transition unset | 3000ms fade-out, 0ms fade-in, delay 0ms | Ease on fade-out | CSS-measured |
| 16 | Newsletter submit button | Hover and busy | Opacity and translateY shift; busy glyph slides 0 to 0.25em and back, looping | 200ms hover, 1000ms busy loop, delay 0ms | Ease for hover, ease-in-out for busy loop | CSS-measured |
| 17 | Newsletter message line | Validation result | Colour transparent to cream or error red #ff6b6b | 200ms, delay 0ms | Ease | CSS-measured |
| 18 | Hero card header dot | Looping | Opacity 1 to 0.2 to 1 | Duration not declared in the extracted stylesheet; build 1600ms loop and label it an estimate | Ease-in-out | CSS-measured keyframes, duration estimated |
| 19 | Pinned chapters: intelligence 800vh, wearable 1325vh, features 1050vh, encryption 400vh, grip 400vh, sustainability hero 500vh | Scroll scrub | Fixed inner stages; headlines, disc rotation, gallery panels, feature items, and temperature bar transform and crossfade in proportion to chapter progress | Scrubbed, no fixed duration; smoothing by damping values 2 to 15 and stiffness 150 in the bundle | Damped follow, no CSS easing token; rendered scroll lag observed — twelve wheel steps of 900px advanced the page only about 2268px | JS-measured constants, CDP for scroll lag |
| 20 | Header wordmark | Scroll from hero into intelligence chapter | Giant hero wordmark scales down to the 94 by 21px header mark, opacity 0 to 1, settling at x 60px, y 32px with scale about 0.1115 | Scrubbed across roughly the first 1000px of scroll | Damped follow | CDP snapshots, JS-measured mechanism |
| 21 | Right-edge scroll indicator | Scroll | Cream bar 60 by 200px slides down the right edge, partially off-canvas | Scrubbed with scroll progress | Damped follow | CDP snapshots |
| 22 | Disc render | Pointer move and scroll | Tilts toward pointer, rotates with chapter progress, stacks one to three discs in the configurator | Continuous, damped | Damping 8 to 15 depending on axis | JS-measured |
| 23 | Whole page | prefers-reduced-motion: reduce | Chapters unpin into normal flow, final states shown, loops stopped, horizontal strip scrolls natively | 0ms | None | Build requirement; no reduced-motion block was measured in the stylesheet, so this is an accessibility addition |

Free alternatives: scrubbed chapters can be built with CSS scroll-driven animations or a small requestAnimationFrame damping loop; a three-dimensional disc can be a CSS radial-gradient disc with transform tilt, or a lightweight canvas, with no library required. If a library is used, keep it to one and keep the placeholder artwork self-drawn.

## Responsive

One breakpoint, CSS-measured at 767.98px; the mobile rendered pass failed or only partially rendered in capture, so treat these as stylesheet values.

- Desktop above 767.98px: sixteen columns, side padding 3.125vw, headline 164px, chapter titles 68px, feature titles 45px, body up to 38px, buttons 16px, scroll indicator bar 200px tall, feature icons 60px, hero card three columns wide, video thumbnail two columns wide.
- Mobile at and below 767.98px: four columns, side padding about 16px at 375 wide, headline 96px in the fluid unit with line-height 0.802, chapter titles 38px, feature titles 26px, body 18px, 16px, and 14px, buttons 10px, scroll indicator bar 100px, feature icons 37px, hero card two columns with left-aligned description at 14px, product wordmark eighty percent wide, open-weight column four columns wide, desktop-only elements hidden and mobile-only elements shown, including the menu button and the full-height slide-in menu panel, and a bottom mobile bar with the general email address and a Menu or Close toggle.
- Chapter heights in viewport units stay the same on mobile; pinned stages remain fixed while active, and the social strip insets by the side padding. Touch scrolling must drive the same scrubbed progress as wheel scrolling; the measured stylesheet sets touch-action none on the body, so the replica must implement its own touch handling or relax that rule to keep the page scrollable on touch devices — never ship an unscrollable mobile page.

## What does not exist

There is no real product, price, cart, checkout, payment, account, login, search, blog, press page, careers page, language switcher, theme toggle, cookie banner, chat widget, or analytics consent flow. There are no real photographs, real logos, real people, real reviews, or external video embeds. There is no working artificial intelligence, no model download beyond placeholder links, no real encryption, and no backend of any kind. If a component is not named in this specification, it does not exist on the page.

## Build

Build one long page with semantic sections per chapter, each chapter a tall scroll region with a sticky or fixed inner stage, driven by a single requestAnimationFrame loop that reads scroll progress per chapter and applies damped transforms. Keep the disc as a reusable placeholder component — radial-gradient cork disc with speckle, soft shadow, tilt and rotation via transform — used in hero, features, grip, and configurator with one to three stacked layers. Header, footer strip, and scroll indicator are fixed overlays with pointer-events managed so chapters remain interactive. Flipper links and buttons roll their labels with a two-line strip. The encryption toy, configurator, gallery send state, copy button, and newsletter validation are local state only. All links and emails use the .example suffix Under reduced motion, remove pinning and scrubbing, show final states, and stop loops. Ensure the page remains fully readable with JavaScript disabled: chapters collapse to their content in order, stages unpin, and no copy is hidden behind scroll progress.

## Verify

Check each item before calling the page done:

1. At 1920 by 1000 the document is roughly fifty-six thousand pixels tall, the header sits at 60px inset with four flipper links, and the scroll indicator bar rides the right edge.
2. Hero shows tagline top-left, disc centre, card bottom-left with blinking dot, and a glowing 204 by 115px video thumbnail bottom-right that opens a placeholder overlay with Play, Pause, and Close cursor states.
3. Scrolling scrubs each pinned chapter smoothly with damped lag; the wordmark shrinks into the header across the first chapter.
4. Features chapter crossfades three items on the left while the temperature gradient bar scales; encryption flip rolls its label in 180ms ease-in-out and transforms the field text both ways.
5. Grip wheel dash loops at 1000ms linear; gallery send ring pulses at 1000ms and stops once the request is added.
6. Sustainability chapter is pale #f6e0c6 with dark ink and an inverted header; testimonials show five fictional reviews and a 4.9 of 5 header; the social strip translates horizontally with segment progress.
7. Configurator stacks one, two, and three discs with matching comparison rows and no prices; open-weight chapter shows three pill links, abstract, limitations, and a monospace citation block.
8. Footer reveal states the product does not exist and nothing is for sale; copy button fades its orange background out over 3000ms; newsletter validates locally with an error-red message.
9. Button hovers swap colours in 180ms, dark buttons glow over 250ms, and the mobile menu slides in over 500ms at 390px wide with four-column layout and no horizontal overflow.
10. With reduced motion emulated, chapters unpin, loops stop, and all copy is reachable by ordinary scrolling and keyboard.
11. Every link and email ends in .example, no currency symbol or code appears, and no real brand, person, or photograph appears anywhere.
