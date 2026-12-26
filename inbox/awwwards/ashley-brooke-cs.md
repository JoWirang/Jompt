---
title: Kestrel & Vale — Creative Studio for Campaigns and Film
sourceUrl: https://ashleybrookecs.com/
siteType: Portfolio & Agency
author: tole
tags: agency, portfolio, editorial, scroll-animation, bold-type
---

# Kestrel & Vale — Creative Studio for Campaigns and Film

## Role

You are a front-end developer building a single-page homepage for a fictional creative studio called Kestrel & Vale. The studio sells creative strategy, brand design, campaign and film production, and experiential marketing to brands, agencies, and film clients. You work with a fixed pill-like navigation bar, a full-viewport typographic hero with a cursor image trail, a sticky chapter banner that counts 01 / 02 / 03 as the story changes, a scroll-scrubbed manifesto, a rotating explainer card, a client index with a sticky logo stage, four oversized service cards, a closing call to action, and a quiet footer. Every photograph, logo, portrait, and campaign still is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a confident, print-led studio that behaves like a poster that learned to move. The visitor first meets enormous stacked type, two short subtitle lines, one paragraph, and a single pill button, while photographs trail behind the cursor across the hero. Scrolling is smoothed and heavily choreographed: words rise out of line masks, a chapter banner sticks to the bottom of the viewport and swaps its label and number, a manifesto fills with colour as it is read, a card swings in rotated, client names light up one by one beside a sticky logo, and service cards tumble into place with random tilts. The palette is loud but disciplined — acid yellow and signal red-orange against near-black warm ink, pale blue-grey, and warm off-white. Success means the page feels like an editorial annual report crossed with a film title sequence: huge type, numbered chapters, long expo-eased reveals of 1000–1750ms, and fast, precise 200–600ms hover feedback. Nothing is decorative without a job, and every section announces itself like a chapter heading.

## Rules

- Fictional content only. The studio is "Kestrel & Vale", founded and directed by an invented creative director. Invent every client, campaign, person, place, statistic, and testimonial. Do not use any real brand, real client, real publication, real person, or real product name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — behind-the-scenes film still, crew silhouetted against studio lights]`, `[LOGO PLACEHOLDER — fictional streaming service wordmark]`, `[PORTRAIT PLACEHOLDER — studio founder laughing mid-shoot]`. Placeholder boxes may carry a subtle gradient or slow drift so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `studio@kestrelvale.example` and `work@kestrelvale.example`. Never link to a real site.
- Do not replicate any cookie banner, consent dialog, or privacy notice, even if one would normally appear on a site like this.
- Motion values in §8A are measured. Use those durations and easings exactly; do not substitute generic fades. Where §8A says "not recorded", choose a tasteful equivalent and do not present it as measured.
- Type is the hero. Headings are set very large, tight, and mostly uppercase or sentence-case grotesque; do not shrink them to conventional web sizes.
- Respect `prefers-reduced-motion`: disable the cursor trail, scrubbed rotations, and word-mask reveals, and show all content in its final state.
- The page must work with JavaScript disabled as a readable, fully visible document; animation is an enhancement layered on top, never a gate on content.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Acid yellow `#e2dc07` — the primary brand field; used for large section backgrounds, the selection highlight's partner colour, and accent panels behind cards.
- Signal red-orange `#f63d18` — the secondary brand field; used for the closing call-to-action background, text selection background, and hover states on secondary buttons.
- Warm near-black ink `#131410` — primary text on light fields, primary button background, and the dark section background.
- Deep warm brown `#2b1d15` — navigation text and button borders when the dropdown or mobile menu is open over the pale menu field.
- Muted olive-brown `#484133` — heading accent colour, used for emphasised words inside otherwise ink-coloured headings.
- Pale blue-grey `#d9e3e7` — secondary light field behind the navigation bar and quiet panels.
- Warm off-white `#ebe7e4` — dropdown and menu field background, and the resting background of open navigation states.

Plain white is also used for the base page background and reversed text; it is described here without a hex value. Text selection is signal red-orange behind warm ink text. Borders are hairlines in ink at low opacity; there are no drop shadows of consequence.

Type system, described by character only:

- Primary face: a warm, slightly condensed grotesque sans with tight apertures, used for body text, navigation, buttons, and most headings at semibold (600) and bold (700). This is the workhorse; roughly two thirds of the page is set in it.
- Secondary face: a heavier, more geometric grotesque with a black weight, used for the very largest display lines and chapter numbers so they read like poster type.
- Tertiary face: an elegant high-contrast serif with swash-like terminals, used sparingly for single emphasised words inside headings — the words that carry the emotional beat of a sentence are set in this serif while the rest stays grotesque.

Fluid type scale, measured from the stylesheet's clamp definitions (viewport range roughly 390px to 1920px):

- Display: clamp from 2.5rem to 10rem.
- Heading 1: clamp from 3rem to 8rem.
- Tertiary heading / chapter numerals: clamp from 4rem to 12.5rem.
- Huge text: clamp from 2.5rem to 6rem.
- Heading 4: clamp from 1.75rem to 2rem.
- Large text: 1.5rem fixed.
- Small text: clamp from 0.875rem to 1rem.
- Body text sits between small and large, semibold, with generous line-height.

Layout constants: a 12-column grid, gutter 1rem, page margin fluid from 1rem to 3rem, maximum content width about 120rem. Corner radii are small and consistent: 0.25rem for small elements and trail images, 0.5rem for cards and panels, and a fully round pill radius for buttons and the navigation bar. Buttons are 3rem tall at medium size and 5rem at large size.

## §2 Fixed navigation

A fixed navigation bar sits at the top of the viewport, full width, above everything else. On the left, a wordmark placeholder for the studio. In the centre, a horizontal list of three links with trailing commas — "Work,", "Services,", "About," — set as a single typographic run, followed by a primary pill button reading "Create with us". The commas are part of the design: the menu reads like the start of a sentence the visitor finishes by clicking.

Each centre link can open a dropdown panel. On hover or keyboard focus, a pale warm off-white field grows downward behind the bar: the background panel animates its height over 450ms, a soft page scrim fades in over 200ms, the bar's text and borders shift to deep warm brown over 200ms, and the dropdown chevron rotates 180 degrees over 450ms. Dropdown items start transparent and offset 4em to the right, then slide and fade in over 450ms with staggered delays of 180ms, 240ms, 300ms, 360ms, and 440ms. Dropdown entries pair a label with a small image placeholder; on hover the image scales to 1.1 and its overlay fades out. Plain dropdown rows highlight with a slightly deeper warm grey on hover and focus.

Link and button labels use a character-roll hover: each character is duplicated in a shadow copy offset 1.3em below, and on hover every character translates up 1.3em over 600ms with a strong ease-out curve, staggered per character, so the word appears to roll like a slot machine. This is the signature micro-interaction of the site and appears on navigation links and pill buttons alike.

On narrow screens the centre list collapses behind a two-line menu button. Tapping it expands the background field to the full viewport height over 450ms, the two lines rotate into an X (135 degrees and −135 degrees), and the link list fades and slides in with a 100ms delay. Dropdowns inside the mobile menu expand with an animated grid-row transition over 450ms.

## §3 Hero

The hero fills the first viewport. It is split into two halves. The left half carries two stacked subtitle lines in large grotesque type — a short positioning statement in two beats, for example "A creative studio" over "for brands that refuse to whisper" — followed lower down by one paragraph of body copy introducing the founder: a former public-relations strategist turned producer turned creative director who refuses to stay in a single lane. The right half carries the studio name as enormous stacked display type, two lines, each line masked so the words can rise into view, with a pill button beneath reading "About us".

Behind and between the type sits an invisible media layer covering the hero. As the visitor moves the pointer across it, campaign still placeholders spawn at the cursor every time the pointer has travelled roughly one eighth of the viewport width. Each spawned image is 11.875rem by 13.75rem with 0.25rem corners, randomly offset and rotated up to about 10 degrees, scales down from 1.3 with an elastic ease over 600ms while drifting in the direction of pointer movement over 1500ms, then shrinks to half size over 300ms and is removed. The images cycle through a small set of campaign stills. The effect is a playful trail of work following the hand, never covering the type for long.

On load, after a brief loader moment, the hero choreographs itself in: navigation items rise from below their masks over 1500ms with 125ms stagger; the first subtitle's words rise over 1500ms with 50ms stagger; the second subtitle follows 125ms later; the giant heading words follow at a 1250ms offset; the paragraph lines rise over 1750ms with 75ms stagger; and the pill button swings up from 175% below its position, rotating from 7.5 degrees, over 1750ms. Everything uses a long expo ease-out. Scrolling is locked until the intro completes, then released. Load-animated elements start invisible so there is no flash of unstyled final state.

## §4 Sticky chapter banner

Immediately after the hero, a chapter banner sticks to the bottom of the viewport, offset 1.5rem from the bottom edge, and stays pinned while the following story sections scroll beneath it. The banner shows a small label — "the first thing you should know about us" — and a large chapter number, starting at 01. As each story section enters, the label and number swap: words of the old label are masked out and the new label's words rise in over 1500ms with 33ms stagger, expo ease-out, and the number does the same. There are three chapters: 01, 02, and 03. The banner is the page's table of contents, always visible, always current. On the final chapter it releases and scrolls away with the content.

## §5 Chapter 01 — the story

The first chapter is a manifesto. A huge uppercase statement fills the width: "WE GREW FOR SEVEN YEARS WITHOUT A WEBSITE, BECAUSE WE DIDN'T NEED ONE" — set in display type, with one or two words picked out in the serif accent face and olive-brown. Beneath it, a quieter paragraph in large text tells the story in short beats separated by line breaks: the studio could have had a site sooner, but its success lived in the work and the stories it created for others; it learned, edited, and perfected what was worth saying; what is worth sharing now is the point of view the real work built.

The manifesto heading exists in two layers: a muted "behind" layer and a full-ink "front" layer clipped by a polygon. As the visitor scrolls through the section, the front layer's clip-path expands from the top edge to full height, scrubbed directly to scroll position, so the statement fills with ink line by line as it is read. Beside the text, a column of campaign image placeholders parallaxes upward — from 20% below to 10% above its resting position across the section's scroll — and each image skews on the Y axis in proportion to scroll velocity, clamped to ±30 degrees, springing back to zero over 800ms when scrolling slows. A pill button reading "See our work" closes the chapter.

## §6 Chapter 02 — the explainer card

The second chapter opens with a full-bleed card that swings into view: it starts rotated −15 degrees and translated a full height above its resting place, then settles upright, scrubbed to scroll over the section's entry. The card's heading lines rise from −180% inside their masks with 50ms stagger, also scrubbed. The copy plays on language: "We are multilingual. We speak film, logic, emotion — boardroom and design, spreadsheets and scripts." Individual emphasised words sit in overflow-hidden wrappers and roll upward into place as their line crosses the lower half of the viewport, scrubbed. A short paragraph follows: the studio's language is intentional, unique, and built to move clients toward their goals. The section clips its overflow so the rotating card never causes horizontal scrolling.

## §7 Chapter 03 — clients

The third chapter is the client index, headed by a statement built around the serif word "Trusted": most of the studio's work arrives through referrals, and that is how a studio that stayed off the grid found success — through trust, consistency, and a shared ethos. Two short paragraphs follow, describing partners who are curious, transparent, ambitious, and passionate, meeting people where they are, collaborating at the right time for the right reasons. A hand-drawn-style arrow graphic placeholder loops beside the word "referrals".

Below, under the label "The brands that bet on us", the index is a three-part composition. On one side, a vertical column lists ten fictional client names in large type, one per row, all dimmed except the active one. In the middle, a sticky stage holds the active client's logo placeholder. On the other side, a one-sentence statement describes what was made for that client — for example "Launch moments that jumped off the timeline and into culture" for a fictional streaming service, "A desert reimagined as a brand curators' playground" for a fictional festival, "Innovation translated into a story people could touch" for a fictional technology company. Invent all ten clients across health, streaming, hospitality, music, electronics, festivals, art fairs, fashion, social platforms, and search technology; none may resemble a real company.

As the visitor scrolls, each name crossing the centre of the viewport becomes active: names cross-fade over 500ms, the outgoing statement fades, shrinks to 0.75 scale, and slides 25% to the right over 660ms while the incoming statement reverses that path, and logos rotate and scale between states over 1000ms with expo ease-out. When the stage first enters, the whole logo wrap un-rotates from 45 degrees and scales from zero over 1000ms, the first logo follows with a 220ms delay, and the first statement arrives with a 440ms delay. Scrolling back up reverses the sequence.

## §8 Services

The services section opens with a giant two-word heading, "We Do", where the second word is a vertical rotator: four stacked words cycle upward — for example "Campaigns.", "Branding.", "Film.", and back to the first — each step translating the stack up 100% over 500ms with an ease-in-out curve, pausing one second between steps, looping indefinitely while the heading is on screen and resetting when it leaves. A supporting line reads "Campaigns. Branding. Film. And everything it takes to make them seamless." with a pill button, "Our services".

Below are four oversized service cards, numbered 01 to 04 with the digits split across two lines:

- 01 Brand & Creative — "We find your truth. Then define your brand identity and creative structure." Keywords: Strategy, Narrative, Direction.
- 02 Campaign & Film — "We tell stories that connect emotionally and perform commercially." Keywords: Concept, Production, Storytelling.
- 03 Visual & Experiential — "We turn spaces into experiences you can feel." Keywords: Design, Environments, Merchandising.
- 04 Growth & Partnership — "We connect creativity with operations so ideas ship and don't die in a deck." Keywords: Public relations, Process, Procurement.

Each card carries a large image placeholder, the title, the one-sentence description, and three keyword chips. On desktop the cards tumble in as they enter: each starts 15% below its place, scaled to 1.25, rotated a random amount between −25 and 25 degrees in 5-degree steps, and settles upright scrubbed to scroll with a back ease-out. The section's sticky header panel blurs to 16px and fades to half opacity as the cards scroll over it. On mobile the four cards become a swipeable carousel showing 1.25 slides at a time with 16px gaps and 400ms slide transitions.

## §9 Closing call to action

The final section is a full-bleed signal red-orange field. A statement in display type reads "We take pride in challenging norms, making stories that matter, and building work that performs because it refuses to behave", with "Matter" set in the serif accent face at oversized scale. Beneath it, the line "We're ready when you are" repeats as a typographic rhythm, a short paragraph invites the visitor to make important work and see it through, and a large pill button reads "Let's create together". The button uses the same character-roll hover as the navigation.

## §10 Footer

The footer is quiet after the red field: three text links — Work, Services, About — a "Business enquiries" label with `studio@kestrelvale.example`, a "Work with us" label with `work@kestrelvale.example`, a copyright line for the fictional studio, a small "site by" credit to an invented collaborator, and a single social link labelled with a fictional professional network name. Email links use the character-roll hover where they are set as buttons, and a simple colour transition elsewhere.

## §8A Motion Table

Measured rows only. "Rendered" means the animation was observed starting in a real browser capture at desktop and mobile sizes; "CSS" means the value was read from the site's stylesheets; "JS" means the value was read from the site's scripts. One loader spinner rotation (1000ms, linear, infinite) was observed in both captures and is excluded from the genuine count as a loading artifact; it is not part of the design to replicate beyond a brief loader moment. Scroll-scrubbed rows have no fixed duration because they are bound to scroll position; their easing and trigger are the measured values.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Loader element | Rotation spinner, excluded as artifact | 1000ms | linear, infinite | rendered |
| Page load, after ~500ms loader delay | Navigation items | Rise from yPercent 110 inside masks, fade in, 125ms stagger | 1500ms | expo.out | JS |
| Page load, ~1500ms offset | Hero subtitle one, per word | Rise from yPercent 110 inside line masks, 50ms stagger | 1500ms | expo.out | JS |
| Page load, ~1625ms offset | Hero subtitle two, per word | Rise from yPercent 110 inside line masks, 50ms stagger | 1500ms | expo.out | JS |
| Page load, ~1750ms offset | Hero display heading, per word | Rise from yPercent 110 inside line masks, 50ms stagger | 1500ms | expo.out | JS |
| Page load, ~2500ms offset | Hero paragraph, per line | Rise from yPercent 110 inside line masks, 75ms stagger | 1750ms | expo.out | JS |
| Page load, ~2250ms offset | Hero pill button | Rise from yPercent 175, rotate from 7.5deg, fade in | 1750ms | expo.out | JS |
| Pointer move across hero, every ~1/8 viewport width | Spawned trail image | Scale 1.3 to 1, random offset and rotation | 600ms | elastic.out(2, 0.6) | JS |
| Same spawn | Spawned trail image | Drift 4x pointer delta, re-rotate randomly | 1500ms | power4.out | JS |
| Trail image end of life, 100ms delay | Spawned trail image | Shrink to scale 0.5, then remove | 300ms | back.in(1.5) | JS |
| Hover / focus | Button and nav label characters | Roll up 1.3em to shadow copy, per-character stagger | 600ms | cubic-bezier(0.625, 0.05, 0, 1) | rendered + CSS |
| Hover | Navigation bar text and borders | Colour shift to deep warm brown | 200ms | cubic-bezier(0.525, 0, 0, 1) | CSS |
| Hover / focus on nav link | Dropdown background field | Height grows to menu height | 450ms | cubic-bezier(0.525, 0, 0, 1) | rendered + CSS |
| Hover / focus on nav link | Page scrim | Fade in | 200ms | cubic-bezier(0.525, 0, 0, 1) | rendered + CSS |
| Hover / focus on nav link | Dropdown chevron | Rotate 180deg | 450ms | cubic-bezier(0.525, 0, 0, 1) | CSS |
| Dropdown opens | Dropdown items | Slide from x 4em and fade in, delays 180/240/300/360/440ms | 450ms | cubic-bezier(0.525, 0, 0, 1) | CSS |
| Hover on dropdown entry | Entry image placeholder | Scale to 1.1, overlay fades out | not recorded | not recorded | CSS |
| Scroll, section top at 87.5% viewport | Chapter banner label and number, per word | Rise from yPercent 110 inside masks, 33ms stagger, reverse on scroll back | 1500ms | expo.out | JS |
| Scroll through manifesto | Manifesto front layer | Clip-path polygon expands top to full height, scrubbed | scrubbed | custom ease, fast start | JS |
| Scroll through manifesto | Image column | Parallax yPercent 20 to −10, scrubbed | scrubbed | linear scrub | JS |
| Scroll velocity | Manifesto images | SkewY proportional to velocity, clamped ±30deg, spring back | 800ms return | power3 | JS |
| Scroll, explainer enters | Explainer card | Rotate from −15deg, rise from yPercent −100, scrubbed with 0.5 smoothing | scrubbed | power1.inOut | JS |
| Scroll, explainer enters | Explainer heading lines | Rise from yPercent −180, 50ms stagger, scrubbed | scrubbed | not recorded | JS |
| Scroll, word crosses lower viewport | Emphasised explainer words | Roll from yPercent −120 to 0, scrubbed | scrubbed | not recorded | JS |
| Scroll, logo stage enters | Logo wrap | Rotate 45deg to 0, scale 0 to 1 | 1000ms | expo.out | JS |
| Scroll, logo stage enters | First logo / first statement | Same settle, delays 220ms / 440ms, statement from scale 0.75 and xPercent −25 | 1000ms | expo.out | JS |
| Scroll, client name crosses centre | Client names | Cross-fade active name | 500ms | expo.out | JS |
| Scroll, client changes | Client statements | Outgoing fade, scale 0.75, xPercent 25; incoming reverses | 660ms | expo.out | JS |
| Scroll, client changes | Client logos | Rotate and scale between states | 1000ms | expo.out | JS |
| Heading on screen, looping | Services rotator word stack | Step up 100% per word, 1000ms pause between steps, infinite | 500ms per step | power2.inOut | JS |
| Scroll, service card enters | Service cards | From yPercent 15, scale 1.25, random rotation −25 to 25deg, scrubbed 0.5 | scrubbed | back.out | JS |
| Scroll past services header | Sticky services header | Blur to 16px, fade to opacity 0.5, scrubbed | scrubbed | linear scrub | JS |
| Mobile swipe | Services carousel | Slide transition, 1.25 slides visible, 16px gap | 400ms | not recorded | JS |
| Tap menu button, mobile | Menu background field | Height to full viewport | 450ms | cubic-bezier(0.525, 0, 0, 1) | rendered + CSS |
| Tap menu button, mobile | Menu button lines | Rotate to X, 135deg and −135deg | 450ms | cubic-bezier(0.525, 0, 0, 1) | rendered + CSS |
| Menu opens, mobile | Link list | Fade and slide in, 100ms delay | 450ms | cubic-bezier(0.525, 0, 0, 1) | CSS |
| Hover | Primary and secondary buttons | Colour and background swap | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered + CSS |
| Page transition on internal link click | Loading grid overlay | Grid reveal in, then out | 1000ms in, 500ms hold, 1000ms out | expo.out | JS |

Smooth scrolling with inertia is applied to the whole page and paused during the hero intro; its exact smoothing factor is not recorded. A generic scroll-reveal for smaller elements (fade and rise) exists in the scripts; its per-element values are not recorded beyond the rows above.

## Responsive

Breakpoints measured in the stylesheets: 991px, 767px, and 479px maximum-width steps, with desktop dropdown behaviour from 768px up and the mobile menu at 767px and below. The fluid type scale does most of the work between breakpoints; display type shrinks from 10rem toward 2.5rem as the viewport narrows rather than jumping.

Verified by capture at 1440x900 and 390x844: the page renders at both sizes, the mobile menu button opens the full-height menu, and the character-roll and colour transitions fire on both. The services carousel, cursor trail, card tumble, and explainer rotation are desktop-leaning behaviours; the carousel replaces the card stack on mobile, and the trail has no pointer to follow on touch, so it simply does not spawn. Exact intermediate layouts between 480px and 991px, landscape-phone behaviour beyond a menu-button reveal, and the hero's two-half split stacking order on small screens are not verified; choose a sensible single-column stack with the display heading first, subtitles second, paragraph and button last, and keep the chapter banner pinned above content at all sizes.

## What does not exist

- No pricing, packages, or rate cards anywhere on the page.
- No blog, news, or article list; the homepage is a single narrative scroll.
- No contact form on the homepage; contact is two email addresses and a call-to-action button.
- No search, filtering, or sorting on the homepage.
- No testimonial carousel with quotes and headshots; client proof is the name/logo/statement index instead.
- No statistics band with animated counters.
- No video hero or autoplaying background film; motion comes from type, images, and scroll.
- No cookie banner or consent dialog is to be replicated.
- No dark-mode toggle; colour fields change per section, not per user preference.
- No footer sitemap columns; the footer is a single quiet row of links and emails.

## Build

Build a single static page with semantic sections in this order: fixed navigation, hero, sticky chapter banner, chapter 01 manifesto, chapter 02 explainer, chapter 03 clients, services, closing call to action, footer. Use CSS custom properties for the seven palette colours, the fluid type scale, radii, and the two signature easing curves — cubic-bezier(0.625, 0.05, 0, 1) for character rolls and cubic-bezier(0.525, 0, 0, 1) for navigation — so every component shares them.

Implement word and line masking by wrapping split words in overflow-hidden line containers and translating the inner spans; this one primitive powers the hero intro, chapter banner swaps, and explainer heading. Implement scroll choreography with an intersection/scroll-progress system: scrubbed effects (manifesto clip fill, parallax, card rotation, service tumble, header blur) map scroll progress directly to transform, while triggered effects (banner swaps, client changes, logo stage) play timed expo-eased transitions when thresholds cross. Add inertia smooth scrolling, paused during the intro and disabled under reduced-motion. The cursor trail is a pointermove handler on the hero media layer with a distance accumulator, spawning absolutely positioned placeholder images that animate and remove themselves.

All media are labelled placeholder boxes with the palette colours as flat fills or subtle gradients. Keep the JavaScript enhancement-only: content is visible by default in the markup, and the script adds initial hidden states immediately before animating, so a script failure never blanks the page.

## Verify

- Load the page: navigation items, subtitles, heading, paragraph, and button rise in sequence with expo easing; scrolling unlocks only after the intro.
- Move the pointer across the hero: image placeholders trail behind it, elastic-settle, drift, shrink, and disappear; they never block text selection or clicks.
- Hover every nav link and pill button: characters roll upward one by one over 600ms; dropdown fields grow, items stagger in from the right, chevrons flip.
- Scroll slowly through the chapters: the sticky banner swaps 01, 02, 03 with masked word rises; the manifesto fills with ink; images parallax and skew with scroll speed, then spring straight.
- Scroll the client index: each name lights up at viewport centre, statements slide and scale between clients, logos rotate on the sticky stage; scrolling back up reverses cleanly.
- Watch the services heading: the second word cycles every 1.5 seconds while visible; cards tumble upright as they enter; the sticky header blurs behind them.
- Resize to a phone width: the menu button opens a full-height menu with an X morph, services become a swipeable carousel showing a peek of the next card, and no horizontal scrollbar appears at any width.
- Enable reduced motion and reload: no trail, no scrubbed rotation, all copy visible in final position.
- Disable JavaScript and reload: the full page reads top to bottom with every heading, paragraph, client, and service present.
