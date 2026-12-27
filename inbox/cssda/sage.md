---
title: Vireo Orbit — Own a Share of the Model
sourceUrl: https://sage.fantik.studio/?ref=cssda
siteType: Landing Page
author: tole
tags: 3d, dark, scroll, ai-models, monochrome
---
# Vireo Orbit — Own a Share of the Model

## Role
You are a front-end builder recreating a dark, scroll-driven, real-time 3D landing page as a single self-contained page. Build the experience described below with fictional copy only. Every brand, person, product, place, price, and contact detail in your build must be the fictional material supplied here or a clearly invented equivalent. Do not reproduce any real-world branding, artwork, model files, logos, or copy from the reference.

## Goal
Present a fictional platform, Vireo Orbit, where independent builders publish artificial-intelligence models, supporters buy small access credits called shards, and creators earn a share when their models are used. The page must feel like a black stage with one large metallic 3D coin-like object at its centre, oversized display type, thin white outlines, dotted texture, film grain, and a very long scroll journey. Scrolling is the main interaction: chapters fade, rise, and hand over to one another while the central object rotates, drifts, scales, and changes pose. A visitor should understand the offer in the first screen, then learn the mission, the four-step loop, and the closing manifesto without ever leaving the page.

## Rules
- Fictional content only. Use the invented name Vireo Orbit, invented people, invented prices, and `.example` links such as `hello@vireo-orbit.example` and `https://vireo-orbit.example/start`. Never use a real domain or a real contact address.
- Media are labelled placeholder boxes or simple generated geometry. Label them, for example `[Placeholder: metallic 3D coin, front emblem]`, `[Placeholder: creator portrait]`, and `[Placeholder: model card artwork]`. Do not hotlink artwork and do not imitate a real logo.
- Do not add a cookie banner, consent bar, newsletter popup, chat widget, pricing table, sign-up form, dashboard, marketplace grid, blog, or multi-page navigation. None of those belong to this specification.
- Keep the palette monochrome. Colour comes from light, reflection, opacity, and the placeholder 3D material, not from extra hues.
- Motion durations below are measured values. Where a row says "not recorded", do not invent a number; choose a restrained implementation and label it as your own choice in code comments if needed.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, remove the grain movement, dock transitions, label rolls, and large transforms, and present each chapter statically.
- The page is a landing experience, not a working marketplace. Buttons may be inert anchors to `.example` destinations; do not fake a checkout, wallet connection, upload flow, or account system.

# Replica Specification

## §1 Palette and type
Measured homepage colours, recomputed from the homepage document plus its own linked stylesheet only, are deliberately spare. Use at most these measured values:
- Stage black `#000` for the page background, cards, buttons, icon discs, loader, and the floating dock.
- Primary white `#fff` for display type, outlines, icons, the active progress lines, and filled hover states.
- Muted grey `#9ca3af` for secondary interface text where a softer neutral is needed.
- Translucent white `#ffffff80` for supporting copy on black, footer notes, and quiet metadata.
Derive every other tone from opacity of white over black: hairlines at roughly thirty to forty percent white, dotted background texture at roughly ten percent white, inactive progress lines at roughly forty percent white, and loader supporting text at roughly thirty percent white. Do not introduce a brand accent colour, gradient wash, or coloured glow. A subtle radial dot field sits behind the stage: tiny pale dots on a regular grid over black, fading into darkness at the edges. Over everything sits a fine animated grain layer at low opacity, pointer-transparent, so the black never feels flat or digital-clean.

Typography has two voices. The display voice is a tall, condensed, slightly futuristic sans with tight spacing and monumental scale, used for the wordmark, the giant hero word, chapter headings, and numerals. It should feel carved and poster-like rather than friendly. The text voice is a clean neutral grotesque sans for paragraphs, buttons, labels, and footer copy, regular weight, comfortable line height, and sentence case. Small eyebrow labels use the display voice at about twelve pixels with wide presence. Body copy sits around fourteen to sixteen pixels. The loader wordmark is about fifty-four pixels with a tiny raised registered-style mark. The hero display word reaches about one hundred sixty pixels on desktop and about eighty-eight pixels on a narrow phone. Supporting hero lines are small, centred, and stacked above and below the giant word inside bordered pill-like frames. Never name or embed a proprietary typeface; pick a freely available condensed display sans and a neutral grotesque with similar character.

Shape language is rounded but precise: twenty-pixel radius on the main call-to-action, full circles for icon buttons, fifty-pixel pills for the progress-line capsule, twenty-four-pixel radius on tall cards and the floating dock card, and hairline white borders everywhere. Buttons are black with a translucent white outline until hover fills them through a difference-blend disc. Layout is centred, symmetrical, and theatrical, with fixed chrome at the top and bottom edges and the 3D object owning the middle.

## Loader
The experience opens on a full-viewport black loader. A canvas fills the screen and a huge pale placeholder word sits behind it, centred slightly above the middle, at about one hundred forty-four pixels. Near the bottom, centred, a three-hundred-pixel column holds the fictional wordmark "VIREO®" in the display voice at about fifty-four pixels, with a twelve-pixel supporting line under it: "A fictional market for model makers and the people who back them." A percentage counter advances as assets would load. The loader is pointer-transparent once complete and fades away to reveal the hero; it never blocks scrolling after the reveal and never shows a spinner ring, progress bar track, or skeleton screen. If assets are placeholders, simulate the count quickly and honestly rather than stalling the visitor.

## Fixed chrome and progress lines
After loading, fixed chrome frames every chapter. On desktop, a top bar sits about forty pixels from the top with horizontal padding of about forty pixels: a small circular icon button at the left, the fictional logo placeholder centred, and a matching circular control at the right. A bottom bar mirrors it about forty pixels from the bottom: social icon discs at the left, the main call-to-action centred, and a vertical progress capsule at the right. All fixed chrome uses difference blending where it crosses the pale 3D object, so white marks invert cleanly instead of disappearing. The logo placeholder is about sixty-four by forty pixels and scales up slightly on hover; clicking it returns to the top of the scroll journey.

The progress capsule is about twenty pixels wide and fifty-six pixels tall, black, hairline-bordered, fully rounded, holding five short vertical white lines. Active lines are about eighteen pixels tall; inactive lines about twelve pixels and translucent. The five lines pulse in a staggered rhythm described in the motion table, acting as a quiet chapter indicator rather than a labelled navigation menu. There are no text nav links, no hamburger menu on desktop, and no breadcrumb. A custom thin scrollbar hugs the right edge: a ten-pixel-wide, thirty-pixel-tall translucent white thumb with four-pixel radius inside a fixed track, brightening while scrolling or while hovered, and draggable to scrub the journey.

## Hero — the coin and the claim
The first chapter is a full-viewport centred composition. Behind the type, a large metallic coin-like 3D object turns slowly in real time: a thick disc with a raised emblem, beveled rim, and reflective studio lighting, rendered as a labelled placeholder if no model is available. In front, a bordered frame about five hundred twenty-five pixels wide holds two small display-voice lines, "OWN THE" and "INTELLIGENCE", separated by hairlines, and beneath it the giant word "VIREO" at about one hundred sixty pixels, tight and uppercase, overlapping the coin. The composition should read as a poster: small claim, monumental name, object glowing through the letterforms.

Below, centred in the bottom chrome, the primary button reads "Enter the Orbit" twice in a rolling label stack inside a two-hundred-twenty-four by fifty-six pixel black pill with twenty-pixel radius and hairline outline. On hover, a white difference-blend disc expands from the centre, the label rolls upward to its duplicate, and the whole button scales up; on press it scales down. The button links to `https://vireo-orbit.example/start`. No secondary hero button, no email field, no statistics row, and no customer logos appear in this chapter. The only supporting sentence is the small claim inside the frame; let scale and motion carry the persuasion.

## Mission chapter
Scrolling moves the coin aside and brings in a chapter built from three tall cards. Each card is about three hundred eighty pixels wide and six hundred pixels tall, black, hairline white border, twenty-four-pixel radius, forty pixels of padding, with content spaced between top and bottom. Card one is headed "Speed up invention" with copy: "Give builders a direct path from a working model to a paying audience, without waiting for a gatekeeper to notice them." Card two is headed "Reward the makers" with copy: "Create a community where the value of a model is recognised in public and returned to the person who built it." Card three is headed "Share the upside" with copy: "Offer curious backers a small stake in the models they believe in, starting with a fictional five-credit shard." Each card carries a labelled placeholder for artwork, a small index numeral in the display voice, and a short footer line such as "Chapter 01 — Invention". Cards arrive one after another as the scroll progresses; the outgoing card fades and drifts while the next takes the stage. Do not turn this into a three-column pricing row: on desktop the cards occupy the stage in sequence, and only their scale and spacing suggest a set.

## How it works chapter
The next chapter is titled with the bracketed display line "< how it works >" and walks through four steps, each paired with a small 3D placeholder object that bobs gently and grows slightly on hover. Step one, "Upload a model": "Publish a model or link an existing one, set your terms, and keep control of the weights." Step two, "Backers collect shards": "Supporters buy access shards, fictional credits priced from five credits, that unlock runs of the model." Step three, "Creators earn": "Every paid run returns a percentage to the creator, rewarding quality instead of noise." Step four, "Owners use the model": "Shard holders run the model as they please, within the licence the creator chose." Steps are presented as a scroll sequence, not a tab set or accordion: each step's heading, copy, and object take the centre in turn, with the progress lines advancing. Small captions under each object name the placeholder, for example `[Placeholder: upload arrow object]`, `[Placeholder: shard stack object]`, `[Placeholder: coin object]`, and `[Placeholder: key object]`.

## Manifesto chapter
After the steps, the coin returns to centre and a manifesto block appears in large neutral type, left-aligned within a measured column: "Vireo Orbit is a fictional platform that widens access to artificial intelligence by letting people buy, sell, and trade fractional shares in models. It is facilitated through adjustable bonding curves and secured by smart contracts." A second, shorter line follows in the display voice: "Bring intelligence into the open and help pave the way for shared ownership." Supporting words fade in sequence as the visitor scrolls, each line settling at full opacity while earlier lines dim to about forty percent, so reading itself becomes the animation. No pull-quote attribution, portrait, or press mention belongs here.

## Footer and floating dock
The final chapter settles into a footer. A hairline divider crosses the width, above it the giant display word returns at a smaller scale, and below it three quiet columns: left, "© 2026 Vireo Orbit. A fictional demonstration."; centre, links to `https://vireo-orbit.example/terms` and `https://vireo-orbit.example/privacy`; right, a rolling text link reading "Built by Northlight Atelier" that rolls upward on hover to reveal "Want one like this?", linking to `https://northlight-atelier.example`. Social icon discs for two fictional channels sit beside the footer copy, each a fifty-pixel black circle with hairline outline, a difference-blend hover disc, and a rolling icon. Contact is `hello@vireo-orbit.example` only.

Separately, a floating dock rests at the bottom right, offset from the edge, as a compact pill about one hundred ninety-eight by fifty pixels with a small mark and a rolling label. It can collapse to a fifty-pixel circle and expand again, and it yields by fading out when it would collide with footer content. Activating it opens a floating card about three hundred forty-four pixels wide, black, twenty-four-pixel radius, with a dashed eyebrow pill reading "Case study", a thirty-two-pixel title "A brand and 3D landing, rebuilt as fiction", supporting copy in translucent white, a fifty-six-pixel call-to-action "Start a project", and a quiet footer row. A circular close button sits at the card's top right. This dock is part of the page furniture; it is not a chat widget, not a consent prompt, and must never ask for personal data.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the timing was not measured; do not invent it.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Five progress lines in the capsule | Height pulses between about eight and eighteen pixels, infinite, staggered delays of 0, 200, 400, 600, and 800 ms across the set, ease-in-out keyframes | 2000 ms per cycle, rendered |
| Page load | Floating dock | Fades in while translating up about twelve pixels, cubic-bezier(0.33, 1, 0.68, 1) | 500 ms, rendered |
| Scroll / dock yield | Floating dock | Opacity transition, linear | 200 ms, rendered |
| Scroll / dock yield | Floating dock | Transform transition, cubic-bezier(0.33, 1, 0.68, 1) | 450 ms, rendered |
| Load complete | Loader overlay | Fades to transparent after the counter completes, ease-out | 1000 ms, script literal |
| Load progress | Percentage counter | Counts toward the loaded percentage, ease-out | 800 ms, script literal |
| Load | Loader coin object | Rotates through several full turns, repeating, exponential ease-out | 3000 ms per repeat, script literal |
| Hover | Main call-to-action and icon discs | Scales to about 1.2, ease-in-out | 300 ms, script literal |
| Press | Main call-to-action and icon discs | Scales to about 0.9, ease-in-out | 300 ms, script literal |
| Hover | Button difference disc | Expands from a fifteen-pixel circle to fill the button, ease-out; shrinks on leave, ease-out | 500 ms, script literal |
| Hover | Rolling button label | Duplicate label rolls up into place, ease-in-out | 300 ms, script literal |
| Hover | Logo placeholder | Scales to about 1.2 | 300 ms, script literal |
| Click | Logo placeholder | Smooth-scrolls back to the top | 2000 ms, script literal |
| Scroll | Hero content block | Fades out across the first scroll segment, ease-in-out scrub | not recorded |
| Scroll | Bottom button group | Rises from about two hundred pixels below into place, scrubbed | not recorded |
| Idle | Manifesto supporting words | Opacity cycles between about forty percent and full, staggered by 100 ms per word, yoyo, ease-in-out | 300 ms per word, script literal |
| Hover (desktop only) | Step 3D objects | Scale to about 1.12, ease-out; shader progress fills | 500 ms scale, 1000 ms progress, script literal |
| Idle (desktop only) | Step 3D objects | Gentle vertical bob of about a tenth of a unit, yoyo, infinite, ease-in-out, delay grows by step index | 1000 ms plus 100 ms per step index, script literal |
| Scroll | Custom scrollbar thumb | Brightens to full white while scrolling, then settles back to translucent | 200 ms in, 500 ms out, script literal |
| Hover | Custom scrollbar thumb | Brightens to full white, ease-out; dims on leave | 300 ms, script literal |
| Drag | Custom scrollbar thumb | Page scroll follows the thumb with a short catch-up tween | 100 ms, script literal |
| Hover | Floating dock button | Scales via its hover variable, ease-in-out | 300 ms, measured stylesheet |
| Press | Floating dock button | Scales to 0.9 | not recorded |
| Hover | Dock rolling label and expanding blob | Label rolls up; white difference blob scales up to fill, ease-in-out | 300 ms, measured stylesheet |
| Expand / collapse | Dock pill width and sliding label | Width animates between fifty and one hundred ninety-eight pixels; label slides, ease-in-out | 450 ms, measured stylesheet |
| Open | Floating dock card | Fades in, linear; inner content rises with a 150 ms delay, cubic-bezier(0.33, 1, 0.68, 1) | 200 ms card, 450 ms content, measured stylesheet |
| Close | Floating dock card | Fades out in reverse, linear | 250 ms, measured stylesheet |
| Hover | Footer rolling link | Text rolls upward to its duplicate, ease | 300 ms, measured stylesheet |
| Idle | Grain overlay | Oversized grain layer shifts position in a stepped loop | not recorded |
| Scroll | Central 3D coin | Rotates, drifts, and changes pose between chapters, scrubbed to scroll position | not recorded |
| Chapter change | Mission cards and step blocks | Fade, rise, and hand over as scroll progresses | not recorded |

## Responsive
Desktop is the primary composition at around fourteen hundred forty by nine hundred: fixed top and bottom chrome, giant one-hundred-sixty-pixel display word, three-hundred-eighty-pixel cards, and the dock offset from the bottom right. At widths of seven hundred sixty-seven pixels and below, the layout switches to a dedicated mobile arrangement rather than merely shrinking: padding tightens to about twenty pixels, the hero frame narrows to about three hundred pixels, the display word drops to about eighty-eight pixels, eyebrow text to about ten pixels, and the call-to-action centres near the bottom with social discs revealed by a toggle that slides them down in sequence. The floating dock moves to twenty pixels from the right and bottom edges, its card stretches between sixteen-pixel side margins, the card title drops to about thirty pixels, and some supporting dock copy is hidden on short screens. At very narrow widths around three hundred eighty-nine and three hundred fifty-nine pixels, type and spacing tighten further so nothing clips. On short viewports up to about five hundred twenty pixels tall, the dock card caps its height and scrolls internally. Honest limits: intermediate tablet widths and landscape phones were not separately verified, so interpolate carefully between the desktop and mobile arrangements, keep the coin behind the type, and never let fixed chrome overlap the call-to-action. Touch targets stay at least forty-eight pixels on mobile.

## What does not exist
There is no cookie or consent banner, no newsletter capture, no account creation, no wallet connection, no checkout, no live marketplace, no model catalogue, no search, no pricing page, no blog, no documentation, no team page, no testimonial carousel, no partner logo wall, no chat support, and no second page. There are no coloured brand accents, no light theme, no hamburger menu on desktop, and no text navigation links. Prices, percentages, people, and organisations named here are fictional demonstration content. If an element is not described in this specification, leave it out rather than inventing a plausible extra.

## Build
Build one self-contained page with a fixed full-viewport stage, a tall scroll container of roughly twelve thousand six hundred pixels to drive the chapter sequence, and chapters positioned as fixed layers whose opacity and transform are scrubbed by scroll progress. Render the coin and step objects with real-time 3D if available, otherwise with labelled placeholder boxes that still rotate, bob, and scale on the same triggers. Implement the loader, fixed chrome, progress capsule, custom scrollbar, grain overlay, dotted background, mission cards, four steps, manifesto, footer, and floating dock exactly as specified. Keep all copy fictional, all links on `.example` destinations, and all media as labelled placeholders. Honour reduced-motion preferences and keyboard focus visibility, including a clear two-pixel white focus outline offset from dock buttons.

## Verify
Check the build at a desktop viewport near fourteen hundred forty by nine hundred and a phone viewport near three hundred ninety by eight hundred forty-four. Confirm the loader fades, the hero word overlaps the coin, the five progress lines pulse with staggered delays, the call-to-action rolls and scales on hover and press, scrolling hands over between mission cards, steps, manifesto, and footer, the dock expands, collapses, opens its card, and closes, and the custom scrollbar thumb brightens and drags. Confirm no consent banner, form, checkout, or extra page exists, no real brand or domain appears anywhere, every link uses `.example`, and reduced-motion mode presents a calm static sequence. Finally, re-read the motion table and confirm every implemented duration matches a measured row or is honestly marked not recorded.
