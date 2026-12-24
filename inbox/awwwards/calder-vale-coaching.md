---
title: Calder Vale Coaching
sourceUrl: http://thementaledgeteam.com
siteType: Business & Services
author: tole
tags: coaching, consulting, scroll-story, illustration, cards
---

# Calder Vale Coaching

## Role

You are a front-end builder recreating a single long, illustrated, scroll-driven homepage for a fictional coaching and consulting practice. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. Do not use a framework, a build step, stock photography, or copied artwork. Every landscape, portrait, and decorative image is a labelled placeholder box or an original layered CSS/SVG illustration in the same spirit: rounded panels, huge serif display words, hand-lettered accents, saturated indigo and pine fields, and soft pink skies.

## Goal

A visitor should understand, within one continuous scroll, that Calder Vale helps individuals, performers, leaders, and organisations think clearly, work steadily, and grow with confidence. The page moves through five acts: a pinned mountain hero whose headline phrases dissolve into dust, a horizontal-feeling needs sequence over a pink canyon sky, a midnight stack of four audience cards that fly away as the next arrives, a deep-green grove containing contact, five services, and testimonials, and a hillside about teaser with two circular founder portraits. A large indigo footer card closes the page. The feeling is calm, painterly, and playful rather than corporate: enormous type, tilted cards, rotating circular badges, and colour fields that change as each act takes over the viewport.

## Rules

- Fictionalise everything: brand, people, clients, places, prices, and copy in this specification are invented. Do not introduce any real organisation, person, or contact detail.
- Homepage only. Navigation items may point to in-page anchors or to clearly fictional placeholder routes ending in `.example`; do not build extra pages.
- Use only the measured hex values listed in §1, at most seven distinct hex values in the whole build. Describe every other colour in words and derive tints with opacity or `color-mix` from those seven.
- Describe type by character only. Do not name or load a proprietary typeface.
- Media are labelled placeholder boxes or original CSS/SVG shapes. Never hotlink an image and never imitate a specific illustration stroke for stroke.
- No consent banner, no tracking notice, no pop-up offer, and no newsletter modal.
- Respect `prefers-reduced-motion`: remove pinning transforms, dust, rotation, and reveal offsets, and show the first hero phrase statically.
- Keep every interactive element keyboard reachable with a visible focus ring. Cards that are links must be real links with descriptive text, not clickable divs.
- Email addresses and external links use `.example` only, for example `hello@caldervale.example`.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Warm cream `#f7f3ea` — page ground, light header state, footer meta area.
- Indigo `#3f409e` — hero field, primary buttons, footer card.
- Midnight `#23214f` — journey panel, drawer, dark header state.
- Violet `#5849b4` — needs headline ink, light stack-card ink.
- Pine `#123a33` — grove accents, offer-card ink on pale cards.
- Forest night `#0d302b` — grove and about background.
- Coral pink `#ea9aa8` — needs-sky gradient end, badges, soft accents.

All other colours are described, not hexed: white for text on dark fields; a blush-to-rose pink ramp for the needs sky; iris, berry, cornflower, orchid, and brick for the five need cards; petal pink and blush for alternating stack cards; sage, wheat, spruce, and moss for offer cards; amethyst and salmon behind the founder portraits. Derive these as tints or shades of the seven measured values with `color-mix`, keeping them clearly distinguishable from one another.

Type character, three voices:

1. Display serif: a high-contrast, slightly soft serif at medium weight, tight letter-spacing around -0.02em, line-height 0.8. Used at enormous sizes: hero and journey words clamp roughly 88px to 250px (about 17vw), section titles 52px to 128px, stack titles 56px to 120px, offer titles 44px to 80px, testimonial quotes 28px to 56px. Ghost numerals behind cards use the same serif at 260px to 820px with very low opacity.
2. Humanist sans: light to semibold, 14px to 20px for body and lists, 15px semibold for buttons, 18px for nav links. Eyebrow lines use the sans at light weight, letter-spacing about 0.205em, sized at roughly one third of the display word, so an eyebrow reads as a wide, airy line above a giant serif word.
3. Hand-lettered script: a casual marker-like script for the wordmark suffix, rotating badge ring text, founder name labels, testimonial attributions, and offer-card link labels at 24px to 38px. Slight rotation, between -6deg and 8deg, is part of the voice.

Layout constants: page gutter clamp(12px, 2.4vw, 28px); container padding clamp(20px, 3.8vw, 56px); large radius clamp(20px, 2.6vw, 36px); small radius 6px for buttons and menu tiles. Panels are inset by the gutter and rounded, so the cream ground shows as a frame around hero and footer.

## §2 Header and navigation

Two nav states share one structure: wordmark left, links centre, call to action right, in a three-column grid with padding clamp(18px, 2.6vw, 30px) by the container padding.

The hero nav sits inside the hero card, white on indigo. The wordmark is the serif brand name at 18px to 25px with a script suffix tucked after it. Centre links — Services, About, FAQs — are 18px sans at 92% opacity. The right action is a white pill-ish button with 6px radius, indigo semibold 15px text, reading "Get in touch".

A second, fixed header starts translated fully above the viewport and slides down once the needs section approaches the top quarter of the viewport. Its background, ink, hairline, and button colours swap per section theme — cream, petal pink, midnight, violet, rose, forest, amethyst, berry, cornflower, spruce — so the bar always harmonises with the act beneath it. Colour changes cross-fade; the slide itself is timed in §8A. When hidden, the fixed header is inert and unfocusable.

On narrow screens the centre links and the call to action disappear and a 48px square menu button with three 20px bars appears at the right. It opens a full-screen drawer: a dim scrim plus an inset rounded midnight panel with a soft violet radial glow at the top right, wordmark and 48px close tile at the top, and large 48px serif links stacked at the bottom with hairline dividers and small arrows, followed by a full-width call to action. Opening locks body scroll and pauses smooth scrolling.

## §3 Hero — pinned mountain card

The hero section is 230svh tall with gutter padding. Inside, a sticky card fills the viewport minus gutters, rounded at the large radius, overflow hidden, indigo ground. Six illustrated layers stack inside, each a labelled placeholder layer in the build: sky, far mountains, mid mountains, near mountains, ridge, and a dark foreground silhouette. Layers are centred, wider than the card when needed to preserve their 1535/1090 proportion, and sink at different rates as scroll progress advances — far layer most, ridge least — while the whole art block rises by about 13% of its height. This is scroll-scrubbed, not timed.

Centred content sits above the art with generous bottom padding (about 22vh) so type floats over sky. The eyebrow is a grid stack of three phrases in the same cell, wide-tracked light sans: "what you believe", "what you feel", "what you do". Beneath, overlapping by -0.13em, the giant serif word "matters." completes the sentence. The three phrases cycle automatically while the hero is at least 60% visible: each holds, then its letters scatter as dust — each character translates up and sideways by a random amount, rotates, scales slightly, blurs up to 10px, and fades — while the next phrase condenses from the same dust. Timing is in §8A. On small screens the scatter distance halves and blur reduces to 6px.

As scroll progress passes roughly the halfway point, an intro row fades and rises into the bottom of the card: left, a lead paragraph at 18px to 27px, medium weight, max about 28em, with a soft text shadow — invented copy such as "Personal coaching and consulting that helps people and organisations think clearly, work steadily, and grow with confidence." Right, a circular rotating badge (see §7) labelled with repeating "learn more" text and a diagonal arrow, acting as the scroll-onward link. Before reveal, that link is not clickable. The eyebrow and giant word also drift horizontally in opposite directions with progress on desktop; on mobile they stay centred and a simple "Learn more" button replaces the badge.

## §4 Needs — pink sky horizontal pan

After a large top margin, the needs act is a tall scroll region (about 300vh before measurement, then sized by script) with a sticky full-viewport stage. The stage background is a vertical gradient from cream through petal, blush, rose, and flamingo to coral pink, with soft radial glows drifting sideways as the pan progresses and a dusk overlay deepening toward the end. A fade strip below the stage melts coral into midnight for the next act. A wide canyon illustration placeholder anchors the bottom and pans more slowly than the card track, giving parallax depth.

The opening composition centres a violet headline: wide-tracked eyebrow "what is it that" above the giant serif "you need?", rising and fading in as the stage enters. Continued scrolling splits the headline — eyebrow slides left, giant word slides right — and the whole track pans left, revealing four need cards in a row with 5vw gaps, sitting low over the canyon.

Each need card is a tall rounded panel, height about 45svh, width about 1.7 times its height, white text, generous padding, and a greyscale photo placeholder bleeding off the bottom-right corner, masked to at most 42% width and 80% height. Cards drop in from above as they enter: starting 62vh up, rotated -7deg, transparent, settling with a slight overshoot to individual rest tilts between -1.2deg and 1.2deg and rest offsets between -2vh and 3vh. Their photos sink by up to 22% as the card passes centre. Card colours in order: iris, berry, cornflower, orchid (a fifth brick style exists in the cycle). Content per card: a small letterspaced uppercase eyebrow ("help for", "help for my", "help with my", "help leading"), a huge serif word (ME, BUSINESS, CAREER, OTHERS), a five-item bulleted list in 14px to 22px sans with dot markers, and a rotating "learn more" badge at the bottom-right. Invented list items, for example for ME: "Goal setting and steady routines", "Stress management and emotional regulation", "Focus and concentration", "Confidence under pressure", "Performing when it counts". BUSINESS covers planning, identity, websites, operations, and people processes; CAREER covers strategy, résumé guidance, interview practice, personal branding, and transitions; OTHERS covers executive coaching, decisions, communication, high-stress settings, and resilience.

On mobile the pan is abandoned: the stage becomes a normal column, headline first with top padding, then the four cards stacked full-width at 86vw with 20px gaps, photos hidden, badges replaced by simple pill links, and the canyon art becomes a 300px-tall cover strip at the bottom.

## §5 Journey — midnight stack of audience cards

The journey panel is midnight with a violet radial glow near the top, padded clamp(96px, 12vw, 180px) at the top. Its intro mirrors the hero typography: wide-tracked kicker "show up with" above the giant serif "purpose.", the two lines drifting apart horizontally as the intro scrolls through the upper viewport. A rotating badge reading "book a consultation" overlaps the panel's right rim, half in and half out, in flamingo pink with midnight ink.

Below, four audience cards stack. Each item is sticky near the top of the viewport (about 92px offset), nearly full viewport height with a 520px minimum, separated by 10vh of scroll. As the next card arrives, the current card flies away: translating up to 75vw sideways and -60vh up, rotating up to 32deg, scaling to 0.7, direction alternating left and right per card. Entering cards rise 10vh, straighten from -6deg, and scale from 0.92. All of this is scroll-scrubbed with smoothstep easing.

Each stack card is a rounded colour field — iris with white ink, petal pink with violet ink, orchid with white ink, blush with violet ink — containing: a small index ("01" to "04"), a serif title at 56px to 120px (Individuals; Athletes and performers; Executives and leaders; Organisations and groups), a short paragraph at 17px to 20px and 85% opacity, a rotating "learn more" badge, a mountain silhouette placeholder along the bottom, and a giant ghost numeral at 7% opacity bleeding off the bottom-right. Content column is at most 56% wide with padding clamp(32px, 5vw, 88px) by clamp(28px, 5vw, 96px). Invented paragraphs, for example: "Break through personal plateaus, build healthier habits, and develop everyday resilience." On mobile the stack becomes a plain column of cards with 20px gaps, no sticky behaviour, no fly-away, titles at 9.5vw, and the mountain placeholder widened to 230% and centred.

## §6 Grove — contact, services, testimonials

The grove is a forest-night panel with layered gradients at the top dissolving from indigo-dark, a repeating illustrated texture placeholder, and white text. Sections inside are separated by clamp(96px, 12vw, 180px) gaps.

Contact comes first: a two-column grid, max 1320px, gap clamp(40px, 6vw, 96px). Left column: serif title "Let's talk." at 56px to 128px with a soft shadow, a lead paragraph ("Have questions about our programmes, or want to know how we can help? Reach out today."), and contact details using `hello@caldervale.example`. Right column: a form with fields Company, First name, Last name, Email, Phone number, and Message, each a labelled input with a hairline underline that brightens on focus. The submit control is a rotating badge whose ring repeats "send message". Submitting shows either an error line with the `.example` address or a thank-you state — "Thank you. Your message has been received." — rising and fading in, with a "Send another message" reset. No real submission occurs; handle it entirely on the client.

Services follow as a staggered two-column offer grid, max 1560px, column gap clamp(20px, 2.4vw, 40px). Odd items are translated down by a stagger of clamp(80px, 12vw, 200px), and the fifth card sits alone in the second column. Each offer card is at least clamp(380px, 38vw, 640px) tall, rounded, softly shadowed, slightly rotated between -1deg and 1.2deg, with a giant ghost numeral at 8% opacity. Card fields in order: pine with white ink, sage with pine ink, wheat with pine ink, spruce with white ink, moss with white ink. Inside: index, serif title at 44px to 80px, paragraph at 17px to 21px and 82% opacity, and a bottom link row with a script label and a wide pill arrow tile (120px to 170px by 64px to 88px) that scales on hover. The five invented services: "1-on-1 performance coaching", "Business development", "Career coaching", "People and HR consulting", "Workshops and group training", each with one sentence of invented description. At 900px and below the grid collapses to one column and the stagger disappears.

Testimonials close the grove: a three-column arrangement with 56px round arrow buttons either side of a centred quote stack, max 1500px. Seven invented quotes rotate manually via arrows, dots, or horizontal swipe (threshold about 40px, horizontal-dominant). The active quote is fully opaque at rest; inactive quotes are transparent, hidden, and shifted down 16px. Quote type is serif 28px to 56px, max about 22em; attribution is script 24px to 32px in wheat. Dots are 10px circles at 35% white; the current dot is wheat and scaled to 1.4. Example invented quote: "Calm, straightforward, and committed to helping people move forward. I left with clarity, confidence, and tools I still use." attributed to "Priya, coaching client". On mobile the arrows hide and swipe plus dots remain.

## §7 Rotating badges and cursor badge

The signature control is a circular badge, clamp(120px, 12vw, 170px), fully round, with a soft coloured glow shadow. Ring text on a circular path repeats a phrase separated by middots — "learn more · learn more · learn more ·" or "book a consultation · book a consultation ·" — in hand-lettered script, rotating continuously. A diagonal arrow sits in the centre, rotated -45deg. Hovering or focusing scales the whole badge to 1.06. Variants: flamingo with midnight ink, pine with white ink, and card-coloured versions that invert the host card's colours.

On fine-pointer devices, hovering a card link hides the native cursor over the card and shows a floating badge that follows the pointer with lagged smoothing (each frame closes about 22% of the remaining distance), scaling from 0 to 1 on entry. The floating badge adopts the hovered card's link colours. Keyboard focus on a card link instead reveals the badge fixed inside the card. On coarse pointers the cursor badge never appears and cards show a simple pill link.

## §8 About teaser and footer

The about teaser is a hillside panel: forest-night ground, an illustrated hills placeholder across the bottom, a cream fade at the very bottom boundary, and white text with strong soft shadows. Two circular founder portrait placeholders sit upper-left, overlapping the sky area: the first clamp(120px, 12vw, 200px) on amethyst, the second smaller at clamp(96px, 9vw, 156px) on salmon and offset down by clamp(40px, 4vw, 72px). Each has a script name label rotated -6deg or 8deg with a small hand-drawn arrow pointing at the portrait. Invented names, for example "Rowan Ellis" and "Maren Holt". Below, a serif title at 52px to 116px — "About the practice" — and a lead paragraph describing a small collective of coaches and specialists helping performers, leaders, and individuals build focus and resilience, ending with an "About us" link.

The footer is an indigo rounded card inset by the gutter, with a mountain illustration placeholder along its bottom, height at least 340px and otherwise proportional to width. Inside, top to bottom: centred nav links (Services, About us, FAQs, Contact), the giant wordmark in serif at about 19.5% of the card width, centred, line-height 0.8, slightly raised; then a bottom row with legal links left, social icon placeholders right (44px, 34px on mobile). Beneath the card, a meta row in muted ink at 14px carries copyright for the fictional practice, "Terms of Service" and "Privacy Policy" links that open modal dialogs, and a credit line. Legal modals are centred panels over a dim backdrop, rising 16px while fading in, with a close button and scrollable invented legal text; closing returns focus to the opener. On mobile the footer nav hides, the wordmark shrinks slightly, legal links stack, and the meta row centres.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Scroll-scrubbed effects have no fixed millisecond duration and are marked accordingly. Anything not observed is "not recorded" — never invent a number.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Load, hero at least 60% visible | Hero eyebrow phrases | Hold, then letters scatter as dust (translate, rotate, scale, blur to 10px, fade) while next phrase condenses | 1400ms hold, 1000ms swap | Smoothstep `t*t*(3-2t)`; outgoing completes in first 70%, incoming starts at 30% |
| Scroll through 230svh hero | Mountain layers and art block | Layers sink at 0.24 / 0.15 / 0.08 / 0.03 rates; art rises about 13%; eyebrow and title drift apart; intro fades in after about 45% progress | Scroll-scrubbed, not recorded | Ease-in `t*t*(2-t)` on progress |
| Needs section approaches top quarter | Fixed header | Slides from -100% to 0; theme colours cross-fade per section | 500ms slide; 400ms colour | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover / focus | Nav and footer links | Scale to 1.08, opacity 0.92 to 1 | 450ms transform, 200ms opacity | cubic-bezier(0.22, 1, 0.36, 1); ease |
| Hover / focus | Buttons, badges, offer arrow | Scale to 1.06 | 450ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Continuous | Badge ring text | Rotate 0 to 360deg, infinite | 18000ms per revolution | linear |
| Scroll through needs act | Headline split, track pan, canyon parallax, sky drift | Eyebrow left, title right; track pans left; art pans slower; dusk overlay fades in | Scroll-scrubbed, not recorded | Smoothstep on reveal and split |
| Card enters during pan | Need cards | Drop from -62vh and -7deg to rest tilt, opacity in; photo sinks up to 22% | Scroll-scrubbed, not recorded | Ease-out-back, overshoot 1.25, on entry |
| Scroll through journey | Kicker and giant word | Drift apart horizontally | Scroll-scrubbed, not recorded | Smoothstep |
| Next stack card arrives | Current stack card | Flies 75vw sideways, -60vh up, rotates 32deg, scales to 0.7; entering card rises and straightens | Scroll-scrubbed, not recorded | Smoothstep enter; ease-in fly |
| Element enters viewport | Reveal targets | Fade in, rise from 32px, once only | 800ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Pointer enters card link (fine pointer) | Cursor badge | Scales 0 to 1, then follows pointer with 0.22 per-frame lag | 350ms scale; follow not recorded | cubic-bezier(0.22, 1, 0.36, 1) |
| Testimonial arrow, dot, or swipe | Quote slides | Cross-fade with 16px rise; dots recolour and scale | 600ms slide; 450ms dot transform, 200ms dot colour | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover / focus | Testimonial arrows | Scale to 1.12 | 450ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Menu button (mobile) | Drawer scrim and panel | Scrim fades; panel fades and scales 0.97 to 1 from top-right | 300ms scrim; 300ms panel opacity, 400ms panel transform | ease; cubic-bezier(0.22, 1, 0.36, 1) |
| Drawer opens | Drawer links | Fade and rise from 8px, staggered | 350ms opacity, 450ms transform; delays 60ms, 100ms, 140ms | ease; cubic-bezier(0.22, 1, 0.36, 1) |
| Drawer closes | Drawer | Reverse, removed after timeout | 450ms | As above |
| Legal link | Modal and backdrop | Panel fades and rises from 16px; backdrop fades | 350ms | cubic-bezier(0.22, 1, 0.36, 1); ease |
| Form success | Thank-you block | Fades and rises from 12px | 600ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Focus / hover | Form fields, menu tile | Border and background colour shifts | 200ms to 400ms | ease; cubic-bezier(0.22, 1, 0.36, 1) |
| Page scroll | Whole page | Smooth scrolling with inertia, anchor support | Not recorded; lerp factor 0.11, wheel multiplier 0.9 | Library-defined |
| Hero phrase container | Phrase opacity guard | Opacity transition behind the dust swap | 900ms | ease |

Reduced motion: smooth scrolling off, badge rotation off, dust removed (first phrase only), reveals shown immediately, stack and need transforms removed, drawer and modal transitions removed.

## Responsive

Two main breakpoints, measured from the stylesheet: 900px and 760px, plus a 560px refinement whose exact targets were not fully verified — treat it as minor type and spacing tightening and say so in code comments if unsure.

- At 900px and below: contact grid and offer grid become single column; offer stagger and fifth-card offset are removed.
- At 760px and below: hero keeps its 230svh pin but headline drift stops, intro stacks vertically, badge link hides in favour of a button, and dust scatter halves. Needs pan, split, and card drop are replaced by a static column with photos hidden. Journey stack becomes a static column. Testimonial arrows hide. Nav links and call to action hide; menu button and drawer take over. Footer nav hides and meta centres. Card badges and cursor badge hide; pill links appear.
- Coarse pointers at any width: cursor badge disabled, need cards gain extra bottom padding so pill links clear the photo area.
- Fluid type and spacing use clamp throughout, so between breakpoints the layout scales rather than jumps. Verify at 1440x900 and 390x844 at minimum; the giant serif words must never overflow horizontally, and the needs track must not create a horizontal scrollbar on desktop.

## What does not exist

- No pricing table, booking calendar embed, blog, shop, search, login, or dashboard.
- No video, audio, map, chat widget, or social feed embed.
- No consent banner, tracking notice, pop-up, or exit-intent overlay.
- No second page in this build; Services, About, and FAQs are anchors or `.example` placeholders.
- No real photography, real names, real testimonials, or real contact details anywhere.
- No auto-advancing testimonial timer was observed; slides change only on arrow, dot, or swipe. If that cannot be confirmed in your build, keep it manual.
- No loading screen or intro gate; the hero is simply there, with phrases cycling once visible.

## Build

Build one page with semantic landmarks: header (hero nav plus fixed header), main with hero, needs, journey, grove, and about sections, footer, drawer dialog, and two legal dialogs. Use CSS custom properties for the seven measured colours, gutter, container padding, radii, display size, and the two shared transitions (200ms ease; 450ms with cubic-bezier(0.22, 1, 0.36, 1)). Implement scroll effects with a single passive scroll listener throttled by requestAnimationFrame, writing progress custom properties that CSS transforms consume — hero progress, needs reveal/split/pan, journey progress, stack enter/fly — rather than animating layout properties. Measure track widths and card bounds on resize and after fonts load. Use IntersectionObserver for the hero phrase cycle (threshold 0.6) and one-shot reveals (root margin -10% at the bottom). Smooth scrolling may use a small lerp-based scroller with factor 0.11 and wheel multiplier 0.9, disabled under reduced motion; native scrolling with the same progress math is acceptable. Placeholder art: layered SVG mountain silhouettes in indigo tints for the hero, a canyon silhouette for needs, ridge silhouettes for stack cards, a textured green field for the grove, hills for about, and labelled grey-pink boxes where photos belong, each with visible alt-style label text such as "Placeholder: performer portrait". Keep all copy invented and all links `.example` or in-page anchors.

## Verify

- Palette audit: exactly the seven listed hex values appear; every other colour is a word-described tint derived from them.
- Hero: phrases cycle with 1400ms hold and 1000ms dust swap only while at least 60% visible; scrolling pins the card for 230svh, layers sink at different rates, intro appears after mid-progress, and the badge link is inert before reveal.
- Header: fixed bar slides in over 500ms when needs approaches, recolours per section over 400ms, and is unfocusable while hidden.
- Needs: headline splits, track pans without horizontal scrollbar, cards drop with overshoot to their rest tilts, photos sink; mobile shows a static column with no pan.
- Journey: cards stick, fly away alternating direction with rotation, and the badge overlaps the panel rim; mobile is a static column.
- Grove: form validates, shows error and thank-you states without network calls; offer grid staggers on desktop and stacks at 900px; testimonials respond to arrows, dots, and swipe with 600ms cross-fades.
- Badges rotate once per 18000ms, scale to 1.06 on hover, and the cursor badge follows with lag on fine pointers only.
- Drawer and legal modals open, close, trap focus sensibly, and return focus; drawer links stagger at 60ms, 100ms, 140ms.
- Reduced motion removes pinning transforms, dust, rotation, and smooth scrolling while keeping all content readable.
- Check 1440x900 and 390x844 for overflow, overlap, and readable giant type; confirm no consent banner, no real names, and no non-`.example` external links exist.
