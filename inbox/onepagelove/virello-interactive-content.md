---
title: Virello — Interactive Content Beyond Video
sourceUrl: https://flamapp.com/
siteType: Tech & SaaS
author: tole
tags: ai, interactive-content, landing-page, 3d-streaming, saas
---

# Virello — Interactive Content Beyond Video

## Role

You are a front-end developer building a one-page marketing site for Virello, a fictional company that makes artificial-intelligence models and products for interactive content: short swappable clips, camera-based 3D streaming, and lifelike visual agents that people can talk to. The page is a long, calm, editorial product story — an announcement bar, a quiet top navigation, a large rounded hero panel, three interactive-format stories with headline statistics, a catalogue of five fictional models, a prompt-driven creation studio mock-up, three distribution cards, a full-screen closing invitation, and a plain footer. Every brand, person, product, model name, statistic, price, address and sentence in this prompt is fictional and invented for the build; nothing on the page may point at a real company or a real service.

## Goal

A visitor should leave understanding three things in order: first, that Virello turns flat video into content a viewer can touch, swap and talk to; second, that a named family of five models powers those formats; and third, that the result can be distributed everywhere — embedded in a page, sent as a link, or launched from a printed code. The single conversion is a demo request, repeated in the navigation and the closing section. The page persuades with scale and polish rather than pricing: there is no price table, no sign-up form and no checkout anywhere in the build.

## Rules

- One page only. Navigation and card links point to in-page anchors or to addresses ending in .example. The single contact address is hello@virello.example. Never link to a real service, store, social network or video platform.
- All media are labelled placeholder boxes: a soft gradient panel with a small centred caption naming what belongs there, such as "Placeholder: hero scene, a presenter beside a floating product". Never hot-link, embed or imitate real photography, real logos or real interface screenshots.
- No cookie banner, consent bar, age gate, newsletter pop-up or chat widget is built, shown or hinted at.
- Colour is rationed. The page rests on near-black ink, pale grey and an off-white lavender ground, with one pastel gradient — pale lemon through mint to lavender-white — reserved for headline accents, the announcement bar and small highlights. Peach and plum appear only inside placeholder artwork and model-row accents.
- Motion is gentle and purposeful: crossfades between format stories, a slow marquee, soft hover scaling on cards, and short colour and opacity transitions on controls. Nothing bounces, spins for decoration, or moves without a trigger named in section 8A. Respect prefers-reduced-motion by disabling the marquee, the pulsing rings and all entrance movement.
- Every interactive element is keyboard reachable with a visible focus ring, the format switcher works with arrow keys, and statistics are real text, never baked into an image.
- Copy is plain and confident. Short declarative headlines, one supporting sentence each, statistics stated as a large number over a small label. No lorem ipsum, no exclamation marks, no superlatives stacked on superlatives.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only. Ink near-black #0f0f0f carries headlines, body text and the dark closing panel. Pale grey #ebebeb is the hairline, card-border and quiet-panel colour. Lavender-white #faf9ff is the page ground. The signature gradient runs from pale lemon #fcf6bf through mint #9cc8bc to lavender-white #faf9ff and is used for the announcement bar, one gradient word in the hero headline, and thin accent rules. Peach #ffd1c2 and plum #61486c appear sparingly inside placeholder artwork and as small model-row markers. Everything else is a tint or transparency of these seven; do not introduce a saturated blue, a brand red or a pure-white section that breaks the lavender ground.

Type is a three-voice system described by character. Headlines and body use a humanist sans with open apertures and a slightly warm feel, set tight at display sizes with negative letter-spacing and relaxed at reading sizes. A high-contrast elegant serif appears only for italic accent words inside headlines and for the closing invitation, giving the page its editorial softness. A clean monospace is reserved for eyebrow labels, statistics captions, model version numbers and the studio mock-up chrome, always uppercase or small with wide tracking. Display headlines run roughly 56 to 84 px on desktop and 36 to 44 px on phones; section headlines 40 to 56 px; body 16 to 18 px with 1.55 line height; eyebrows and captions 11 to 13 px monospace. Corners are generously rounded throughout: 24 px on the hero and closing panels, 20 px on format and distribution cards, 16 px on studio panels, full pills on buttons and chips.

## §2 Announcement bar and navigation

A slim full-width bar sits above everything, near-black with the lemon-to-mint-to-lavender gradient panning slowly across it at low opacity. Centred inside, white text reads "Series C", a thin vertical divider, "$62M", then "Led by Northgate Ventures with participation from the Halden family office", then a gradient-clipped link "Read the announcement" pointing to a .example address. Its pieces rise in with a short stagger on load, and on narrow screens two short phrases alternate in the same slot on a seven-second cycle. The bar never dismisses and carries no close button.

Below it, the navigation is a quiet row on the lavender ground, its links gathered in a floating glass pill with a hairline stroke and soft blur: at the left, a small ring-and-dot placeholder mark beside the wordmark "Virello" in medium ink. Centre links read Models, Products and Press as rounded-full pills whose text colour transitions on hover, each with a small chevron where a menu would open; in this build the menus are simple white dropdown panels listing the five fictional models and three fictional products respectively, opening on hover and on keyboard focus. At the right, a language control labelled "English" with a chevron opens a short list — English, Deutsch, Español, हिन्दी — and choosing one only changes the label. Beside it, a dark pill button reads "Get a demo". On narrow screens the centre links collapse behind a menu button that opens a full-width white panel with the same links stacked; the demo button stays visible.

## §3 Hero

The hero is a large panel inset by a 16 px margin on all sides, 24 px radius, at least 82 percent of the small-viewport height on phones and a full screen on desktop, with overflow hidden. Its background is a labelled placeholder scene: a soft photographic-style gradient in peach, plum and mint suggesting a presenter standing beside a floating product, captioned "Placeholder: hero scene". A gentle darkening gradient rises from the bottom so text stays legible.

Centred low in the panel, the headline reads "AI for the internet beyond videos" across two lines, the word "beyond" set in the serif italic with the pastel gradient clipped to the text. Under it, one supporting line: "Models and products for content people can touch, swap and talk to." A white pill button "Get a demo" and a quiet underlined link "Explore the formats" sit beneath. In a corner of the panel, a small monospace caption chip reads "LIVE DEMO — TAP TO SWAP" as decoration only. Nothing in the hero autoplays sound, and the placeholder scene does not move on its own beyond the slow ring pulse described in section 8A.

## §4 Interactive streaming formats

A section on the lavender ground opens with the headline "Interactive streaming formats" and one supporting sentence: "Three AI-native formats built to change every piece of content on the internet." Beneath, a pill tab bar holds three tabs — "Clips", "Skyboards" and "Visual Agents" — with the active tab filled ink and white text. Selecting a tab crossfades the story panel below; the three stories are:

1. Clips — headline "Swap the character, the product or the scene", copy explaining that one clip holds many variations and switches between them with no visible pause. Statistics: "under 8 ms — switching latency" and "58% — smaller asset size". The visual is a dark glass card — translucent black, backdrop blur, 24 px radius, generous padding — holding a labelled placeholder scene captioned "Placeholder: swappable clip with three variant thumbnails", with three small variant chips beneath it.
2. Skyboards — headline "High-fidelity 3D streaming on the camera interface", copy about streaming 3D content like video and interacting through touch, voice and haptic feedback. Statistics: "280 ms — time to first buffer" and "No app — nothing to download". Placeholder caption: "Placeholder: phone camera view with a 3D product anchored to a table".
3. Visual Agents — headline "Visual agents for human-like communication", copy about a hyperreal person generated from one image, talking with natural expressions in more than sixty languages. Statistics: "750 ms — response latency" and "Photoreal — visual avatars". Placeholder caption: "Placeholder: portrait of a visual agent mid-conversation".

Each story ends with an "Explore" text link with a small arrow, pointing to a .example address. On desktop the story text sits left and the visual right; on phones they stack with the tab bar horizontally scrollable. The inactive stories remain in the document, hidden, so the switch is a pure crossfade with no layout jump.

## §5 The model family

A section headed by the eyebrow "OUR FAMILY OF MODELS" and the headline "Frontier intelligence built for human–machine interaction" carries one paragraph of belief: "Our models were built on a simple belief — the most powerful interactions are not transactional. They are creative, tactile and alive." Below, five model rows stack with pale-grey hairlines between them. Each row shows a small plum or peach marker, the model name in medium ink, its version in monospace, a one-line description, and a quiet arrow link to a .example address:

- Marlow 2.0 — a flow-matching diffusion transformer for product animation and 3D content.
- Sable 1.0 — identity-preserving video synthesis from a single face image and an audio track.
- Kestrel 1.0 — a 26-billion-parameter mixture-of-experts language model.
- Lilt 1.0 — a non-autoregressive speech synthesis engine supporting more than sixty languages.
- Anvil 1.0 — a video editing model for swapping objects, characters and environments.

Rows lift their background to white on hover with the short colour transition in section 8A. On phones the description wraps under the name and the arrow stays at the right edge. No benchmarks, parameter tables or pricing appear; the catalogue is a story, not a spec sheet.

## §6 Prompt-powered creation studio

A section headlined "Prompt-powered creation" with the supporting line "Cut weeks to seconds — generate interactive content from a prompt" presents a large mock studio panel, white, 16 px radius, hairline border, faint shadow. The panel is a labelled placeholder interface, built from boxes and text rather than a screenshot: a top chrome row with three dots, the title "Virello Studio" and undo, redo, zoom-out, zoom-in and reset-zoom icon buttons with tooltips; a left rail listing Text, Image, Layers, Audio, Motion and Styles; a canvas holding three connected node cards — "Text node: create an interactive advert for a perfume, surreal, realistic, rocks, 3D render", "Image node: direction 1" and "Edit node: direction 2" — joined by thin connector lines; and a prompt bar along the bottom reading "Enter a prompt" with an ellipsis button and a dark "Generate" pill. A small aspect chip reads "1:1". The panel is inert: buttons show tooltips and hover states but generate nothing, and a caption under the panel reads "Placeholder interface — illustration only". On phones the left rail collapses to icons and the node cards stack vertically inside a taller canvas.

## §7 Omni-channel distribution

A section headlined "Omni-channel distribution for massive scale" with the supporting line "Integrate and distribute over any channel" holds three equal cards in a row, 20 px radius, white, hairline border, each with a placeholder visual area at the top, a monospace eyebrow, a headline, one sentence and no button:

1. Eyebrow "WEB EMBED", headline "Seamless native integration", copy about embedding a visual agent directly into a website with a simple snippet. Placeholder: "Placeholder: browser window with an embedded agent".
2. Eyebrow "LINK", headline "Access via shareable links", copy about distributing through a link that launches across digital adverts, social media, text messages and email. Placeholder: "Placeholder: phone showing a shared link opening".
3. Eyebrow "CODES", headline "Launch with printed codes", copy about adding a code to physical channels such as outdoor adverts, connected television, retail stores and events. Placeholder: "Placeholder: poster with a scannable code".

Cards scale very slightly on hover with the measured transform timing in section 8A and do not tilt or cast coloured shadows. On phones the three cards stack full width. Above the cards, a slow marquee strip of fictional channel words — "Websites · Adverts · Social · Text messages · Email · Retail · Events · Television" — drifts continuously and pauses under reduced-motion settings.

## §8 Closing invitation and footer

The closing section is a full-screen ink panel with 24 px radius and the same 16 px inset as the hero. Centred, a small monospace eyebrow reads "POWERING THE NEXT WAVE OF CONTENT", then a large serif-italic-accented headline "Get in touch", one line "Explore Virello for your business", and a white pill button "Get a demo" beside the contact address hello@virello.example as an underlined link. A faint concentric-ring placeholder motif pulses slowly behind the text. There is no form; the demo request leaves the page through the .example link.

The footer returns to the lavender ground: the wordmark and one line "AI interactive content — taking the internet beyond videos with lifelike visuals and fluid interaction", then two quiet columns, Resources (Privacy policy, Terms of use) and Company (About us, Blog, Careers, Press, Contact us), every link a .example address. A final hairline row reads "© 2026 Virello — all rights reserved" at the left and "Made for the interactive internet" at the right. No social icons, no newsletter field, no app-store badges.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is written as not recorded and must be built static.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero headline block | Fades and settles into place | 800 ms | ease-out | Script literal |
| Tab select | Format story panel | Crossfade, outgoing hidden after fade | 500 ms | ease-in-out | Script literal |
| Hover | Format and distribution cards | Scale to 1.015 | 300 ms | not recorded | Script literal |
| Pointer move | Studio canvas highlight | Spring follow, stiffness 400, damping 35, mass 0.8; opacity companion 300 ms | spring; 300 ms | ease-in-out for opacity | Script literal |
| Continuous | Channel marquee strip | Translate loop across duplicated content, 42 px gap | 40 s per loop | linear | Script literal |
| Continuous | Ring motif in hero and closing | Slow rotate and pulse | 2.5 s rotate; 3 s pulse | linear; ease-in-out | Script literal and measured stylesheet |
| Continuous | Announcement phrase swap (narrow screens) | Two phrases alternate, rising 4 px as they trade, offset by half a cycle | 7 s cycle | ease-in-out | Rendered capture |
| Load | Announcement bar pieces | Rise-in of 6 px with fade, staggered 0–240 ms | 600 ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Continuous | Announcement gradient | Background position pan, alternating direction | 22 s | ease-in-out | Rendered capture |
| Hover / focus | Navigation pills, links, buttons, model rows | Colour change; opacity and background companions | 200 ms colour; 150 ms opacity/background | not recorded | Rendered capture |
| Hover | Tooltips in studio chrome | Opacity fade in | 150 ms | not recorded | Script literal |
| Scroll into view | Section headlines and cards | Fade-up with blur clearing, from 100 px below | not recorded | not recorded | Measured keyframes, duration not recorded |
| Accordion open/close | Navigation menus on phones | Height expand and collapse | 200 ms | ease-out | Measured stylesheet |
| Everything else | — | No motion | not recorded | not recorded | Not observed |

Entrance fades measured in the stylesheet run 1.2 s for a plain fade-in where used. Spinner, pulse-dot and ripple keyframes exist in the stylesheet for interface chrome; they are not page decoration and must not be added to marketing sections. If a timing above says not recorded, build that element static rather than inventing a number.

## Responsive

Desktop is the reference layout at 1440 × 900: centred container, three-column distribution cards, side-by-side format stories, full navigation. At tablet widths the format story keeps two columns with a narrower visual, distribution cards stay three across until roughly 900 px, then stack. On phones at 390 × 844 the announcement wraps to two lines, navigation collapses behind a menu button, the hero keeps its 16 px inset and 24 px radius at 82 percent of the small-viewport height with the headline at 36 to 44 px, format tabs scroll horizontally, stories stack text over visual, model rows wrap their descriptions, the studio rail becomes icons, distribution cards stack, and the closing panel remains a full screen. Statistics stay as large-number-over-label pairs at every width and never shrink below readable size. Horizontal scrolling never occurs outside the tab bar and the marquee. Exact intermediate breakpoints beyond these behaviours were not verified and should follow the stacking rules above.

## What does not exist

There is no pricing section, no plan comparison, no sign-up or login form, no checkout, no blog index, no testimonial carousel, no logo wall of customers, no frequently-asked-questions accordion, no newsletter field, no chat widget, no cookie or consent banner, no age gate, no video player with real footage, no app-store badges and no social-media icon row. The studio panel generates nothing, the language control translates nothing, and the demo buttons lead only to .example addresses. If a component is not described in sections 2 to 8, it is not on the page.

## Build

Build one static page with semantic landmarks: header for the announcement and navigation, main with one section per numbered part above, footer last. Use the seven measured colours as the only colour tokens, the three type voices by character, and the radius scale from section 1. Implement the format switcher as a real tab list with arrow-key support and crossfading panels, the marquee as duplicated content translating on a linear loop, and the studio as inert labelled boxes with tooltips. All links go to in-page anchors or .example addresses; the only email is hello@virello.example. Keep every placeholder labelled, keep statistics as text, and honour prefers-reduced-motion by stilling the marquee, rings and entrances.

## Verify

Check at 1440 × 900 and 390 × 844: announcement bar wraps without clipping; navigation menus open by hover, focus and tap; hero headline gradient word and serif italic render; each format tab crossfades in 500 ms with no layout jump and its statistics match section 4; five model rows are present with correct versions; the studio panel shows three nodes, a prompt bar and its placeholder caption; three distribution cards scale slightly on hover; the marquee loops seamlessly and stills under reduced motion; the closing panel fills the screen with a working .example demo link; the footer columns and copyright line are present. Confirm no real brand names, no real links, no cookie banner, no prices and no unlabelled imagery anywhere, and that keyboard focus is visible on every control.
