---
title: Lumenfield — Step Inside a Designer's Mind
sourceUrl: https://kerago.co
siteType: Agency & Studio
author: tole
tags: constellation, ai-chat, design-studio, webgl, portfolio
---

# Lumenfield — Step Inside a Designer's Mind

## Role

You are a senior creative developer and interaction designer rebuilding, from this specification alone, a single-screen immersive studio homepage. The page is not a conventional scrolling marketing site. It is a dark, full-viewport, three-dimensional constellation that represents one designer's body of work as points of light in space, with a conversational assistant layered over it. A visitor can listen to a short spoken introduction, fly between labelled lights, open an index of everything in the constellation, read individual topics in a panel, type or speak questions to an assistant that answers in the designer's voice, and eventually hand the conversation over to the real human by email.

Treat the experience as a small product, not a landing page with decoration. Every state matters: the waking/loading moment, the entry gate, the live constellation, the guided tour, the index sheet, the reading panel, the chat composer, the voice states, the no-WebGL fallback list, the reduced-motion behaviour, and the quiet corner chrome that stays available throughout. If any one of those states is missing, the replica will feel like a poster instead of a place.

## Goal

Build a fictional but fully realised version for **Lumenfield**, the one-person design and design-engineering studio of **Mara Venn**, based in a harbour city and working with product teams internationally. The homepage must communicate, within seconds, four things: who Mara is, what the studio does (design systems, design-system audits, websites and apps, and AI automation), that the work can be explored spatially rather than scrolled, and that the visitor can simply ask questions in plain language instead of hunting through case-study pages.

The tone is intimate and confident, never salesy. Copy is written in first person, short sentences, generous whitespace, and a sense that the interface itself is the portfolio piece: proof of design-engineering craft rather than a claim about it.

## Rules

1. **One screen, no page scroll.** The homepage occupies exactly the viewport height on desktop and mobile. Content moves by camera flight, panel changes, and sheet overlays — never by scrolling the document. Internal panels (the index sheet, the reading panel, the conversation log) may scroll within themselves.
2. **Fictional content only.** Every name, project, client, testimonial, price, and place in the build must be invented for Lumenfield and Mara Venn. Do not reproduce real copy, real client names, or real project titles from any reference. The structure and behaviour are the thing being replicated; the words are new.
3. **Dark, quiet, luminous.** The scene is near-black with off-white type and a single periwinkle-blue accent used for selection, focus, and the assistant's presence. No gradients-as-decoration, no stock photography, no card grids, no marketing hero with a stock image and two buttons.
4. **The constellation is real.** Lights are rendered in a WebGL canvas (or an equivalent GPU canvas) with depth, parallax, and camera flight. A flat list of dots with CSS transforms is not an acceptable substitute for the main state, although a list is exactly what the no-WebGL fallback should be.
5. **Sound is opt-in.** Nothing autoplays with audio. The entry gate offers "Step inside, sound on" and "Skip the story" as equal citizens. A corner sound toggle remains available afterwards, with animated wave bars showing state.
6. **Motion is measured, not decorative.** Use only the durations and easings listed in §8A. Where this specification says "not recorded", do not invent a number; choose a restrained value and keep it consistent, or leave the behaviour unanimated.
7. **Accessibility is part of the design.** Full keyboard operability, visible focus, a skip path past the intro, a text list equivalent of the constellation, respect for `prefers-reduced-motion`, and honest labelling of the assistant as an AI. The visitor is never tricked into thinking they are talking to the human.
8. **Privacy copy is plain and specific.** Where the interface remembers a returning visitor or sends a conversation to Mara, say exactly that, in one short sentence, next to the control that does it. No dark patterns, no pre-ticked boxes, no consent wall blocking the experience.
9. **Media are labelled placeholders.** Any portrait, project still, or story frame is a labelled placeholder box describing what belongs there (for example, "[Placeholder: duotone portrait of Mara, looking left, grain]"). Do not hotlink external imagery.
10. **Email and links use `.example` addresses only**, such as hello@lumenfield.example. Internal routes may be shown as paths (for example `/services/design-systems`) but the homepage itself must be complete without them.

# Replica Specification

## §1 Palette and type

### Palette (measured values only)

The homepage is a night scene. Seven measured colours carry the whole interface; everything else is opacity variation of these.

- **Deep space** `#05060a` — the darkest tone, used for text on the accent colour and for the deepest vignette of the scene.
- **Night panel** `#161719` — the dark surface tone behind sheets and panels when they need separation from the scene.
- **Light canvas** `#edeeef` — the pale grey reserved for light-mode surfaces and the fallback list background in light scheme.
- **Night ink** `#f4f4f5` — primary text on dark: headlines, labels, composer text.
- **Muted ink** `#a3a6ab` — secondary text on dark: captions, privacy lines, timestamps, helper text.
- **Hairline** `#2a2c31` — borders, dividers, sheet edges, and the thread line in the index.
- **Accent blue** `#6b8cff` — selection, focus rings, the assistant's breathing glow, active light labels, and link emphasis. Use it sparingly; it should feel like a signal, not a brand wash.

### Type

Three type voices, described by character rather than by proprietary name:

- **Display voice:** a contemporary grotesque with slightly condensed proportions and soft terminals, used at large sizes for the gate headline ("Step inside my mind."), panel titles, and the big index heading. Tight letter-spacing at display sizes, line-height near 1.02–1.1, weights from medium to semibold. It should feel editorial, not techno.
- **Body / voice voice:** a neutral humanist sans with a tall x-height, used for the assistant's replies, panel body copy, buttons, and the composer. This is the "speaking" voice of the interface; it must remain legible at 14–16px over a moving dark background, so pair it with scrims where needed.
- **Token voice:** a monospace used for small labels, counts, keyboard hints, timestamps, and the tiny uppercase eyebrows above sections. Letter-spaced slightly, never used for paragraphs.

### Layout skeleton

A fixed full-viewport stage. The WebGL canvas fills it. Above the canvas, in z-order: floating light labels, a soft scrim that deepens at the edges for legibility, corner chrome (studio mark top-left, Explore button beside it, sound toggle top-right, a "Not you?" returning-visitor control and an Intro replay link in the corners), the entry gate centred, the index sheet sliding over one side, the reading panel, the conversation log and composer anchored to the bottom, and transient guide/echo elements that point at things during the tour. Nothing in the chrome should compete with the lights; chrome is quiet until hovered or focused.

## §2 The waking moment and entry gate

On first load, before the scene is ready, the visitor sees a minimal waking state: a single line of muted text, "Waking the mind…", centred low in the viewport, rising gently into place. There is no spinner graphic, no progress bar, no logo animation. The line itself is the loader, and it should be honest: it disappears when the constellation can actually be drawn, not on a timer.

Once ready, the entry gate composes itself over the dimmed, slowly drifting constellation. From top to bottom, centred, with generous spacing:

1. A small line identifying the human: "Mara Venn, founder of Lumenfield" — muted ink, body voice, with "founder of Lumenfield" set as a quieter continuation.
2. The headline in display voice: "Step inside my mind."
3. A lede paragraph, two short sentences maximum: "A short story in my voice, just over a minute. Then ask my assistant how I can help you."
4. The primary action, a pill button: "Step inside, sound on", accompanied by three small vertical wave bars that idle-animate to suggest voice. Beside or beneath it, a plain text action: "Skip the story". Both must be reachable by keyboard in that order, and skipping must never feel like a lesser choice.
5. A privacy line in small muted text: "Your visit helps me learn, and I'll remember you on this device. Conversations are kept private." followed by a "Privacy" link.

Each gate element rises in with a blur-to-sharp fade (see §8A), staggered so the eye reads top to bottom. The constellation behind the gate is present but subdued — lights visible, labels hidden — so the visitor understands the gate is a threshold, not a splash screen. A "Skip intro" control is available for returning visitors who land on the gate again, and the corner chrome (mark, Explore, sound) fades in around the gate rather than waiting for entry.

## §3 The live constellation

The core scene. Several dozen lights of varying size and brightness hang in a loose three-dimensional volume, connected by faint threads where topics relate. A subset of lights are named topics with floating labels: the four services, selected work, testimonials, a book, an about topic, and a handful of personal or process topics that give the mind texture (for example "How I price", "Tools I trust", "First principles", "Studio hours"). Unnamed lights are atmosphere and depth; named lights are destinations.

Behaviour requirements:

- **Idle drift.** The camera breathes very slowly and lights twinkle with individual phase. The scene must feel alive at rest without demanding attention. Exact drift timing is not recorded; keep it slow enough that reading a panel over it is comfortable.
- **Parallax.** Pointer movement shifts the camera subtly; on touch devices, device orientation is not required — a gentle autonomous drift replaces it.
- **Labels.** Named labels sit beside their lights in the body voice, small, off-white, with the topic name and, for grouped topics, a faint count or category. Hovering or focusing a label brightens its light, draws a soft ring that expands and fades, and lifts the label colour to full ink. One special label — the visitor's own presence, "You" — beckons periodically with a pulsing ring and a highlighted label, inviting the first interaction.
- **Flight.** Activating a label flies the camera to that light over a smooth arc, neighbouring lights dimming as the chosen topic's panel opens (§5). A "Back to the mind" / "Pull back" control returns to the wide view. Flight duration is not recorded; it should feel like gliding, not teleporting, and must be interruptible by choosing another light.
- **Echo.** When the assistant mentions a topic in conversation, a small echo card appears near the relevant light showing who said what, and tapping it flies there. Echoes fade in from blur and are dismissible.
- **Guide.** During the guided tour ("Show me around"), a guide element — a soft dust of particles plus a tag and a short chat-style prompt — points at each stop in sequence, with a tap ring animation marking where to look. The tour can be exited at any time and never traps the visitor.

The canvas must handle resize gracefully, cap pixel ratio for performance, and pause rendering when the tab is hidden. If WebGL is unavailable, §7's fallback replaces the scene entirely; do not show a broken canvas.

## §4 Explore — the index sheet

The "Explore" button in the top chrome opens an index sheet over a dimmed backdrop. The sheet is a calm, readable list — the textual twin of the constellation — headed "Everything in my mind" with the subline "In order. Tap a light to read it, or fly to it." A close control and the backdrop both dismiss it; Escape closes it and returns focus to the Explore button.

Inside, in order:

- A prominent tour action: "Show me around →".
- Identity rows: "Mara Venn" and "Lumenfield" as single rows.
- A "Services" group heading with four rows: Design Systems, Design System Audit, Websites and Apps, AI Automation.
- Expandable rows for "Work" and "Testimonials" that unfold child rows (individual fictional projects and named fictional clients) with a thread line drawing down the group as it opens.
- Single rows: "Design, Rewired" (the book), "About Mara".
- A footer block: "Talk to the real Mara", the email hello@lumenfield.example, "Watch the story again", and a "Not you?" control for resetting the remembered visitor.

Selecting a row closes the sheet and flies to that light, opening its panel. Selecting a service or identity row may alternatively navigate to a conventional page in a full build, but in this replica the panel is the destination and the row must not dead-end.

## §5 Topic panel — reading a light

When a light is chosen, a reading panel presents the topic. Layout: a small eyebrow (category, in the token voice, uppercase), a display-voice title, a short standfirst in the voice voice, then body copy in short paragraphs. Depending on topic type, the panel includes:

- **Service topics:** what it is, who it is for, what Mara actually does week to week, a fictional indicative engagement shape (for example "Audits run two to three weeks; systems work is booked by the month"), and one proof point with an invented metric.
- **Work topics:** a labelled placeholder still, the fictional client and sector, Mara's role, the problem, the intervention, and an outcome line. Keep each to a screenful; this is a constellation, not a case-study archive.
- **Testimonials:** a quote in large voice type, attribution with fictional name and role, and a link-like row to the related work light.
- **Book topic:** placeholder cover box, a two-sentence premise, chapter list, and a "read a sample" row.
- **About topic:** placeholder portrait, a short biography, working principles as a small list, and studio facts (founded year, city, languages, availability) presented as token-voice label/value pairs.

Every panel ends with two actions: "Ask Mara about this" (which seeds the composer with a relevant question and focuses it) and "Pull back" to return to the wide constellation. Panel text lines animate in with a soft blur-clearing rise, staggered by line. The panel is dismissible by Escape, by pulling back, and by choosing another light. On mobile the panel docks to the bottom as a sheet with a drag handle affordance; on desktop it floats to one side so the chosen light remains visible.

## §6 Conversation — composer, log, voice, handover

The bottom of the screen belongs to conversation. A pill composer sits centred, containing a text input with the placeholder "Type, or tap the mic to talk", a microphone button, and a send button that activates when there is text. Above the composer, the conversation log shows the thread: assistant messages in the voice voice with a small "From Mara" attribution, visitor messages right-aligned or otherwise clearly distinguished, and suggested prompt chips such as "Show me around" and "How can Mara help?" when the thread is empty or at a natural pause.

States to build:

- **Idle invitation.** Before first interaction, an "Ask Mara" pill breathes gently with an expanding accent glow ring, drawing the eye to the composer without bouncing or flashing.
- **Typing and sending.** Enter sends; Shift+Enter adds a line. The visitor's message appears immediately; the assistant's reply streams or fades in phrase by phrase, each phrase clearing from a slight blur. While replying, a subtle "thinking" state shows — three dots or a soft shimmer, described in words; exact timing not recorded.
- **Voice input.** Tapping the mic requests microphone permission through the browser's own prompt. While listening, the mic button shows expanding rings and a live transcript line ("heard" text in muted ink, wrapped in quotation marks) updates as speech is recognised. Tapping again, or pausing, finalises the transcript into the composer or sends it directly — pick one behaviour and make it obvious. If permission is denied or speech recognition is unavailable, show a one-line explanation and return focus to typing; never dead-end.
- **Voice output.** When sound is on, assistant replies may be spoken; captions mirror the spoken text. The corner sound toggle mutes instantly, and its wave bars animate only while sound is enabled and playing.
- **Handover to the human.** A "Talk to the real Mara" action opens a small form: the visitor's email, a summary of the conversation so far, and the explicit line "Sends your email and this conversation to Mara, nothing else." with "Send" and "Not now" actions. On send, confirm in-thread: what was sent, to whom, and expected reply time ("usually within two working days"). No account creation, no newsletter checkbox.
- **Memory and identity.** A returning visitor is greeted by name if they gave one, with a "Not you?" control that clears the remembered identity on this device. The interface states plainly that it remembers the visitor on this device and keeps conversations private.

## §7 Fallbacks — no WebGL, no JavaScript, reduced motion

Three fallbacks are first-class states, not error pages:

- **No WebGL / 3D disabled.** Replace the scene with a composed list view on the night background: a headline "My mind lives in 3D", an honest explanation ("This browser has 3D graphics turned off, so it can't draw the constellation where you talk with my assistant. Everything is still here, in the list."), guidance to open the site in a modern browser with graphics on, the full index list from §4, and a "Talk to the real Mara" call to action. The composer may remain available in this state; if it does, it must work identically.
- **No JavaScript.** A centred noscript message in muted ink explaining that the constellation is drawn with JavaScript and pointing to Explore-equivalent content and the email address. Keep it short and dignified.
- **Reduced motion.** Honour `prefers-reduced-motion: reduce` throughout: gate elements appear without rise or blur, breathing and beckoning loops stop, camera flight becomes a cut or a very short fade, sheet and panel transitions collapse to near-instant, and wave bars sit still at full opacity. This must be implemented per-animation, not as a global afterthought.

## §8A Motion Table

Only measured motion is listed. Durations are milliseconds. "Not recorded" means the behaviour exists but no trustworthy timing was measured; do not present an invented figure as measured.

| Element / trigger | Effect | Duration | Easing | Notes |
|---|---|---:|---|---|
| Waking line on load | Rise: fade in, blur clears, translates up 14px | 1200 | cubic-bezier(0.2, 0.8, 0.2, 1) | Delayed 1500 before starting; fill both |
| Gate elements (who line, headline, lede, enter button, privacy line) | Rise: fade in, blur 6px clears, translateY 14px to 0 | 1600 | cubic-bezier(0.2, 0.8, 0.2, 1) | Staggered delays per element; fill both |
| Corner chrome (mark, Explore button, corner controls, scrim) | Opacity fade in | 1200 | not recorded | Fades in around the gate |
| Sound wave bars in enter button | Opacity pulse 0.35 → 1 → 0.35 | 3200 | ease-in-out | Infinite; two bars phase-offset |
| Ambient breathe halo | Opacity 0 → 0.25 → 0, scale 1 → 1.12 | 3200 | ease-in-out | Infinite |
| "Ask Mara" pill glow | Box-shadow ring expands to 7px with 22px blur, accent tint | 2800 | ease-in-out | Infinite; the idle invitation |
| Explore sheet open/close | Transform slide + opacity | 320 | cubic-bezier(0.2, 0.8, 0.2, 1) | Sheet and its opacity share the timing |
| Explore backdrop | Opacity fade | 450 | not recorded | Visibility flips after the fade on close |
| Index thread line on group expand | ScaleY 0 → 1, origin top | 700 | cubic-bezier(0.2, 0.8, 0.2, 1) | 80 delay before starting |
| Index row hover | Name colour transition | 200 | not recorded | Padding shift measured separately at 300 |
| Row / control border and background hovers | Colour, background, shadow transitions | 200–350 | not recorded | Background 250, shadow 350 on pill controls |
| Explore button press feedback | Web-animation nudge | 220 | not recorded | Small scale/translate acknowledgement |
| Beckoning "You" label | Ring scale 0.6 → 3.4 fading out; label highlight pulse | 2000 | cubic-bezier(0.2, 0.7, 0.3, 1) / ease-in-out | Infinite with per-label phase delay |
| Assistant phrase reveal | Fade in from blur 4px | 500 | cubic-bezier(0.2, 0.8, 0.2, 1) | Per phrase as replies stream |
| Panel line reveal | Opacity to 1, blur clears | 900 | cubic-bezier(0.2, 0.8, 0.2, 1) | Staggered by line |
| Generic fade (echoes, captions) | Opacity from 0 | 300–800 | not recorded | 300 small, 600 standard, 800 large surfaces |
| Mic listening rings | Scale 1 → 1.7, opacity 0.8 → 0 | 1100 / 1600 | ease-out | Two rings, offset durations, infinite while listening |
| Guide tap marker | Scale 0.4 → 1.8, opacity 0.9 → 0 | 1200 | cubic-bezier(0.2, 0.7, 0.3, 1) | Marks tour stops |
| Call / attention halo | Box-shadow ring to 10px with 40px blur | 1400–1800 | ease-in-out | Infinite while active |
| Secret light nudge / glow | TranslateX shake −3px/3px/−2px; scale to 1.18 | 500 / 2600 | not recorded / ease-in-out | A hidden light rewards discovery |
| Camera flight between lights | Glide along an arc, neighbours dim | not recorded | not recorded | Must be interruptible |
| Constellation idle drift and twinkle | Slow camera breathe, per-light phase | not recorded | not recorded | Keep slower than reading speed |
| Story caption phrases | Phrase-by-phrase reveal synced to voice | not recorded | not recorded | Captions mirror spoken words |

Reduced-motion: every row above collapses — loops stop, rises become instant appearance, flights become cuts. This is a requirement, not an enhancement.

## Responsive

- **Desktop (1440×900 reference):** full constellation with labels, side index sheet, floating side panel, centred composer with a maximum width, corner chrome at the edges with fluid gutters. The gate is centred with the constellation visible around it.
- **Mobile (390×844 reference):** the same single screen, recomposed. Corner chrome compresses (mark left, Explore and sound right, smaller targets but never below 40px). The gate headline scales down fluidly and the actions stack full-width. The index sheet becomes near-full-screen. The topic panel docks to the bottom. The composer anchors above the safe-area inset and must not be obscured by the on-screen keyboard; when the keyboard opens, the log shrinks rather than the composer jumping. Labels reduce in number — show named topics only, smaller, and prioritise the beckoning "You" label and service lights.
- **Breakpoints:** layout shifts are measured around 700px (sheet/panel behaviour) with additional refinements near 480px, 720px, and 960px for chrome and type. Between breakpoints everything is fluid; there are no fixed-width islands.
- **Touch:** tap targets at least 40px, flight triggered by tap on label or light, pinch or drag to look around the constellation is welcome but optional; a drag must not fight with panel scrolling. Hover states must have tap equivalents — nothing essential is hover-only.
Both desktop and mobile states were observed in a live capture for this specification; timings in §8A are shared across viewports unless noted.

## What does not exist

- No scrolling marketing homepage: no hero-plus-features-plus-testimonials-plus-footer stack, no pricing table, no logo wall, no blog grid on this page.
- No conventional top navigation bar with menu items; navigation is the constellation, the Explore sheet, and conversation.
- No cookie or consent banner, no newsletter popup, no exit-intent modal, no chat widget bubble in the corner — the composer is the interface, not an add-on.
- No account system, login, or dashboard. Identity is a remembered name on the device, clearable via "Not you?".
- No real client logos, real project screenshots, or real testimonials; all such content is fictional and media are labelled placeholders.
- No autoplay audio, no background music, no sound effects on hover.
- No second accent colour, no gradient meshes, no glassmorphism beyond the subtle scrims needed for legibility.
- No footer. Contact, privacy, and replay actions live in the index sheet and corner chrome.

## Build

Build as a single-page application with a component structure mirroring the states: Stage (canvas + labels + scrim), Gate, CornerChrome, ExploreSheet, TopicPanel, Conversation (log, chips, composer, mic), HandoverForm, Guide, EchoLayer, and FallbackList. A small state machine governs the top-level mode — waking, gated, story, live, touring, reading, conversing — so transitions are explicit and interruptible rather than a tangle of booleans.

Conversation: a local scripted assistant is acceptable for the replica — intent matching over the topics data with first-person templated replies and follow-up offers —. Voice uses the browser speech-recognition and speech-synthesis APIs where available, with the graceful fallbacks in §6. Persist remembered identity and conversation in local storage only, with the "Not you?" reset clearing both.

## Verify

Before calling the replica done, check each of the following by hand:

1. Cold load shows the waking line, then the gate composes over a dimmed constellation with staggered rises; corner chrome fades in; nothing scrolls.
2. "Skip the story" enters the live constellation with labels; "Step inside, sound on" starts the story with captions and a working mute; "Skip intro" works for a returning visitor.
3. Every named label can be hovered, focused by keyboard, and activated; flight opens the correct panel; "Pull back" and Escape return to the wide view; choosing another light mid-flight redirects smoothly.
4. Explore opens and closes with the measured slide/fade, groups expand with the thread drawing in, rows lean on hover, and selecting a row flies to that topic. Focus returns to the Explore button on close.
5. The composer accepts typing, Enter sends, replies reveal phrase by phrase, chips work, and "Ask Mara about this" from a panel seeds and focuses the composer.
6. Mic flow: permission prompt, listening rings, live transcript, finalisation; denial shows a one-line explanation and typing still works. Sound toggle mutes instantly and its bars reflect state.
7. Handover form shows the exact privacy line, sends to hello@lumenfield.example in the replica's fiction, and confirms in-thread. "Not you?" clears remembered identity.
8. With WebGL disabled, the fallback list appears with its honest explanation and full index; with JavaScript disabled, the noscript message appears; with reduced motion, loops stop and transitions collapse.
9. At 390×844 and 1440×900 the layout matches §Responsive: no overlap of composer and panel, no clipped gate actions, targets at least 40px, keyboard does not hide the composer.
10. Motion audit: every animated behaviour matches a §8A row's duration and easing, or is honestly unanimated where timing was not recorded. No invented milliseconds presented as measured.
11. Content audit: all names, projects, testimonials, and facts are fictional Lumenfield material; media are labelled placeholders; the only email domain used is `.example`; no consent banner or popup exists anywhere in the flow.
