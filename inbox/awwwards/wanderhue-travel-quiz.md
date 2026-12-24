---
title: Wanderhue — What Colour Is Your Wanderlust?
sourceUrl: https://experiencethebestyou.com/
siteType: Landing Page
author: tole
tags: quiz, interactive, travel, campaign, playful
---

# Wanderhue — What Colour Is Your Wanderlust?

## Role

You are a senior creative developer building a single-page, campaign-style interactive quiz microsite. The experience is a short, story-driven personality quiz about travel style: the visitor answers ten illustrated scenario questions by dragging and choosing cards, watches a playful journey unfold scene by scene, and lands on a shareable result card naming their traveller archetype, its key traits, and which archetypes they travel best and worst with. The whole thing lives on one full-viewport stage with an animated gradient backdrop, a fixed slim header, and a fixed footer. There is no scrolling page in the conventional sense; scenes replace one another on the stage like slides in a tiny theatre.

## Goal

Recreate the structure, pacing, and visual character of a polished award-style quiz microsite using entirely fictional branding, copy, archetypes, and artwork placeholders. The fictional brand is **Wanderhue**, a travel-booking companion. The visitor should be able to: start the quiz from an intro scene, answer ten questions (four illustrated options each, presented as a draggable card stack), pass through short animated interlude scenes between some questions, see a progress indicator fill as they advance, and finish on a results scene with a rotating sticker badge, trait lists, most/least compatible archetypes, and share, download, retake, and language controls. Everything must feel tactile: chunky pill buttons with inset highlights, soft drop shadows, springy easing, and a constantly drifting colourful background.

## Rules

- All branding, people, places, prices, and copy are fictional. Use only the invented names given in this specification or invent equivalents in the same spirit.
- Every image, illustration, character, map, and sticker is a clearly labelled placeholder box (for example `[Placeholder: illustrated aeroplane window scene]`) with a stated aspect ratio and a short description of what the artwork should depict. Never hotlink or reproduce real artwork.
- No cookie banner, consent dialog, notification toast, or privacy pop-up of any kind is built or replicated.
- Links and email addresses use `.example` domains only, such as `hello@wanderhue.example` and `https://wanderhue.example/privacy`.
- Motion timings come only from the measured values in §8A. Where a timing is marked "not recorded", choose a tasteful value in the same family but do not present it as measured.
- The quiz must be fully playable with mouse, touch, and keyboard: dragging is an enhancement, never the only way to choose an answer.
- Keep the stage to one viewport height with no page scroll during the quiz; the results scene may scroll internally on short screens.

# Replica Specification

## §1 Palette and type

The palette is a saturated sunset-and-soda scheme measured from the reference stylesheet. Use at most these seven measured hex values, and derive tints and shades from them rather than introducing new hues:

- Primary orange `#FF5B00` — calls to action, progress fill start, headline accents.
- Warm yellow `#FFD871` — backdrop fields, sticker badges, highlights.
- Lagoon teal `#00CBD0` — secondary gradient stops and option-card accents.
- Violet `#A059DA` — tertiary gradient stops, icon chips, result artwork fields.
- Deep indigo `#2C1D86` — links and small text on light surfaces.
- Off-black `#222222` — body text and outlines.
- Apricot `#FF8D4E` — the light end of the orange gradient and the progress-bar sweep.

White and black are used as neutrals for card faces, pill-button faces, and text on saturated fields. Signature gradients, all measured in the reference, are: an orange gradient running from apricot at the top to primary orange at the bottom; a teal gradient from lagoon teal down to a deeper teal; a violet gradient from a pale lilac down to violet; a near-white button gradient from white to a light grey; and a diagonal progress gradient sweeping apricot through magenta-pink to primary orange. The animated backdrop blends these fields into a slow, cloudy colour wash behind the stage; the exact shader is not recorded, so a layered CSS gradient animation or a lightweight canvas wash in the same hues is acceptable.

Type character (no proprietary names): headlines use a chunky, rounded, extra-bold display sans with tight letter-spacing (around −0.02em) and a line-height of 1, set very large — the intro headline reaches roughly 5rem on desktop and result titles about 2.5rem. Body and card text use a geometric humanist sans in regular and semibold weights, around 1rem to 1.625rem depending on role. Buttons use the same sans in a bold weight with slightly rounded terminals. A monospace is acceptable only for tiny technical labels, if any. Question titles sit around 1.625rem–2.5rem; option-card captions around 1rem–1.375rem. Root font size scales fluidly with viewport width and height, clamped between 10px and 16px, so the whole stage scales like a poster rather than reflowing like a document.

Surfaces are soft and toy-like: cards have a 0.75rem corner radius, pill buttons a fully rounded 3.125rem radius, panels around 1.25rem. Buttons and cards share a distinctive inset treatment — a 2px white inset highlight on the top-left and a 2px translucent black inset shade on the bottom-right — over the near-white button gradient, giving a gently embossed, squishy feel. Shadows are diffuse and low-contrast; nothing has a hard outline except occasional off-black text.

## Header and chrome

A fixed header spans the top of the stage with three zones. Left: the Wanderhue wordmark as a labelled placeholder logo box, about 7.125rem wide on small screens and 8.875rem from 768px up, keeping a roughly 114:32 aspect ratio. Centre: empty space, keeping the stage uncluttered. Right: a language selector button showing the current language name in semibold white text with a small chevron, and a round pill share button with an icon chip. Opening the language selector reveals a rounded white list panel (1rem padding) of fictional language options — English, 日本語， 香港繁體， 台灣繁體， Bahasa Indonesia, Bahasa Malaysia, ไทย — each a plain text row; choosing one closes the panel (actual translation is out of scope; the labels may stay as listed). A small pill-shaped confirmation message ("Link copied to your clipboard.") can appear anchored under the header after using the share control; it uses the near-white button gradient, off-black text, and a fully rounded radius.

A fixed footer sits at the bottom, pointer-transparent except for its links. It carries small print on one side — "Wanderhue, a fictional travel companion." plus Privacy Policy and Terms & Conditions links pointing at `.example` addresses — and, during the quiz, the progress indicator: a slim rounded track whose fill uses the diagonal apricot-to-magenta-to-orange gradient and advances by one tenth per answered question. The footer fades in and out between scenes (measured 400ms opacity transition, ease).

## Intro scene

The opening scene is a poster. A loading state precedes it: the word "Loading…" centred over the colour-wash backdrop with a labelled placeholder mascot illustration; it dismisses itself once assets are ready (duration not recorded). The intro itself centres a huge two-line display headline, "What colour is your wanderlust?" with a smaller line beneath, "Take this quick quiz!" Behind or below the headline, a horizontal marquee strip of the eight archetype names drifts slowly sideways in outlined display type, duplicated so it loops seamlessly (loop duration not recorded). A single chunky pill button labelled "Start the quiz" with a small arrow icon chip sits under the headline. The headline words animate in with a staggered rise (stagger values of 5–10ms per character/word were measured in the reference scripts; the exact intro choreography is not recorded). Clicking start advances to question one; there is no other navigation.

## Question scenes (ten)

The quiz is a linear story of ten questions. Each question scene shares one layout: a scene-setting line in display type at the top (the question), a fanned stack of four illustrated option cards in the centre, a hint line where relevant ("Drag the cards sideways to cycle through your options."), and a pill "Next" button with a swipe/arrow icon chip that stays disabled-looking until an option is chosen. Option cards are portrait rectangles about 22.5rem tall with 0.5rem padding, the near-white gradient face, 0.75rem radius, and the embossed inset treatment. Each card holds a labelled placeholder illustration filling most of the card and a caption line beneath it. The four cards overlap in a slight fan — centre card upright and fully visible, neighbours rotated a few degrees and peeking from behind, with left/right/centre gradient veils softening the buried cards. Dragging horizontally (or swiping, or using arrow keys, or clicking a buried card) cycles the stack with a springy rotation-and-shift so a new card comes to the front; the front card is the current selection. Pressing Next locks the answer, plays a short scene transition, advances the progress fill by one tenth, and moves on.

The ten fictional questions, in order, each with four options:

1. "First, set your out-of-office message." Options: "Off-grid mode: ON. If you need me… please don't." / "Away adventuring — expect many updates!" / "Recharging myself (and my camera battery)." / "Out of office. You, however, are not."
2. "And just like that — you're off! Which aeroplane seat matches your vibe?" Options: "First class, obviously." / "Window seat — best views, best naps." / "Wherever there's extra legroom." / "Middle seat — it's all about the adventure."
3. "Looking out of the window, you see…" Options: "Bustling neon-lit streets." / "Snow-draped slopes." / "Sun-kissed sand." / "Winding rivers and hidden caves."
4. "You ditch the queue for something more… you." Options: "Borrow an old bicycle from a stranger." / "A party bus with disco lights!" / "Forget queues — express train, here I come!" / "Rent a vintage scooter. Cruise, don't rush."
5. "Bag in hand, you step out — and the taxi queue snakes around the block. Where are you, really?" Options: "In a lush garden bursting with flowers." / "Soaring on a zipline above the forest!" / "At a pop-up art gallery in the middle of nowhere." / "In the middle of a lively flash mob!"
6. "Record time! Until — oops, wrong turn. You're lost. Game plan?" Options: "Ask a local and make a new friend." / "Meditate and let fate guide me." / "Trial and error — it's all part of it." / "Stand still, look confident, wait for help."
7. "You found your way! Where are you staying?" Options: "A luxury resort with a pillow menu." / "A cosy boutique hotel — all charm, no Wi-Fi." / "A lively hostel where friendships bloom." / "A quiet mountain cabin. Nothing but vibes."
8. "Refreshed and ready! First thing on the bucket list?" Options: "Coffee in a book café, planning the next trip." / "Leaping off the tallest peak — freefall into thrill!" / "Dancing till sunrise at the city's hottest spot." / "Tracking down street food in a secret alley."
9. "A market on the way — what catches your eye?" Options: "A hand-drawn map to the next adventure." / "Handmade crafts. Souvenirs should have soul." / "A candle that smells like weekends." / "An engraved golden locket with a backstory."
10. "Final adventure of the night?" Options: "A karaoke bar — singing my heart out." / "Glamming up for a fancy dinner." / "Fireworks. Every minute counts!" / "An early night. Sunrise waits for no one."

Each option silently scores points toward one or more of the eight archetypes; the exact scoring matrix is the builder's choice, but every archetype must be reachable and ties broken deterministically.

## Interlude scenes

Between some questions, short animated interludes advance the story and give the stage a breath. Build at least these four, each a full-stage labelled placeholder illustration with one or two lines of display text and an automatic or tap-to-continue advance (timings not recorded unless stated in §8A):

- **Email whoosh:** after question 1, an envelope placeholder streaks off-screen with the caption "[Email whooshes off]" and the line "And just like that — you're off!"
- **Cloud flight:** after question 3, the plane placeholder soars through layered clouds: "The plane soars through the clouds… soon, you arrive."
- **Suitcase unpack:** after question 8, an interactive moment — "You're all checked in. Now it's time to unpack!" with a suitcase placeholder and a "Drag to unpack" pill button; dragging (or clicking) it flings illustrated items out of the case one by one before continuing. The unpack button's transform transition was measured at 300ms with ease.
- **Night phone glow:** after question 10, a dusk gradient scene: "Sunset fades, and the night is yours. You crawl into bed, still buzzing… just as your eyes close, your phone lights up!" — leading into the result reveal.

## Results scene

The results scene is the payoff and the most information-dense stage. A heading announces "Your Wanderhue is…" above the winning archetype's name in large display type (about 2.5rem, line-height 1, letter-spacing −0.02em), with a labelled placeholder character illustration for that archetype and a circular rotating sticker badge overlapping its corner: a ring of curved text ("WANDERHUE • TRAVEL QUIZ •" repeated) around a small icon, rotating continuously (measured: 35,000ms per revolution, linear, infinite). Below, two labelled blocks: "Likely to say" with a short fictional catchphrase for the archetype, and "Key traits" with three or four trait chips. Then two compatibility rows: "Most compatible" and "Least compatible", each showing circular placeholder avatar chips for the other archetypes with the relevant one highlighted. The eight fictional archetypes are: Sunrise Cartographer, Velvet Voyager, Confetti Captain, Spreadsheet Sherpa, Chaos Conductor, Adrenaline Poet, Polaroid Romantic, and Vibe Millionaire. Each needs a catchphrase, traits, a most-compatible and a least-compatible partner, and a placeholder illustration description.

Actions at the foot of the results scene: a primary pill button "Download to share" (renders the result card as an image in a real build; here it may trigger a placeholder download), a "Share" pill button that copies a fictional link and shows the header confirmation pill, a "Let's travel" pill button linking to `https://wanderhue.example/`, and a quieter "Retake quiz" text button that resets answers, progress, and returns to the intro. Small print repeats the fictional credit line and the Privacy Policy / Terms & Conditions `.example` links. On short screens the results content area (stage height minus about 5.25rem of chrome) scrolls internally over a faint translucent black overlay wash.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything else is "not recorded" and must not be presented as measured. Notification/consent-style artifacts observed during capture are excluded from the genuine counts and are not replicated.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Result sticker ring, continuous | Full 360° rotation, infinite | 35,000ms | linear | Rendered capture, both viewports; also the only CSS keyframe rule (`rotate`) in the stylesheet |
| Unpack-suitcase pill button, state change | Transform shift | 300ms | ease | Rendered capture, desktop |
| Footer, scene change | Opacity fade | 400ms | ease | Rendered capture, desktop |
| Share pill button, hover/press | Transform shift | 300ms | ease | Rendered capture, desktop |
| Share button icon chip, hover/press | Box-shadow deepen | 300ms | ease | Rendered capture, desktop |
| Pill buttons generally, hover | Transform and/or box-shadow transition | 300ms (some variants 500ms) | default ease | Measured stylesheet |
| Text links and language rows, hover | Colour transition | 300ms | cubic-bezier(0.33, 1, 0.68, 1) | Measured stylesheet |
| Card stack / interactive elements | Transform transition | 300ms | cubic-bezier(0.33, 1, 0.68, 1) | Measured stylesheet |
| Header confirmation pill | Top and transform slide | 330ms | ease | Measured stylesheet |
| Scene fade layer | Opacity transition | 1,000ms | default | Measured stylesheet |
| Secondary fade layer | Opacity transition | 400ms | default | Measured stylesheet |
| Scripted scene/card tweens | Position, rotation, opacity, scale | Common literals: 100, 200, 250, 330, 500, 660, 700, 750, 800, 1,000, 1,100, 1,500, 2,000, 2,500ms (500ms most frequent) | Named custom eases plus power2/sine/back/elastic families | Script literals |
| Staggered text/item entrances | Per-item stagger | 5, 10, 20, 30, 100ms staggers measured | — | Script literals |
| Card drag cycling | Springy fan rotation while dragging | not recorded | not recorded | Interaction observed in copy; no timing captured |
| Archetype marquee on intro | Seamless horizontal loop | not recorded | not recorded | Layout observed; no timing captured |
| Backdrop colour wash | Slow drifting gradient | not recorded | not recorded | Canvas present; shader timing not captured |
| Loading state dismissal | Fade out | not recorded | not recorded | — |
| Interlude scene advances | Slide/fade between scenes | not recorded | not recorded | Use the 500–800ms script-literal family |

Genuine rendered animation events: desktop 6, mobile 1 (the sticker rotation in both, plus the desktop button/footer transitions above). Raw captured events were 17 desktop and 2 mobile, the remainder being cancellations and excluded notification artifacts. The mobile pass ended at the capture time limit before its final snapshot, so mobile motion beyond the sticker rotation is unverified rather than absent.

## Responsive

Breakpoints measured in the stylesheet: 500px, 768px, 1024px, 1366px, 1536px, and 1921px minimum widths, plus coarse-pointer (touch) variants and a short-screen variant (max-height 700px and max-width 800px). Hover-only affordances apply only where hover and a fine pointer exist at 1024px and up. The fluid root font size (clamped 10–16px, scaling with the smaller of viewport width/height proportions) means the stage scales down as a poster on phones rather than stacking: at 390×844 the intro headline, card stack, and Next button remain centred in one column, the header logo shrinks, and touch dragging cycles the cards. The results scene scrolls internally on short screens. Honest limits: the mobile capture reached its time limit before finishing, so mobile-specific animation timing beyond the rotating sticker is not verified; the desktop capture verified 1440×900. Layouts between breakpoints are inferred from the stylesheet rules, not separately rendered.

## What does not exist

- No cookie or consent banner, notification toast, or privacy pop-up.
- No account system, login, sign-up form, or email capture.
- No e-commerce, prices, booking flow, or checkout — "Let's travel" is a plain outbound link to a fictional address.
- No blog, article pages, search, or site navigation beyond the language selector and footer links.
- No real translations: the language list is presentational.
- No scrollable marketing page; the quiz stage replaces scenes in place.
- No real artwork, photography, logos, or archetype characters — labelled placeholders only.
- No social feed, comments, leaderboard, or friend-matching backend; sharing is copy-link and download only.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script) with a scene state machine: loading → intro → question/interlude sequence → results, with retake resetting to intro. Keep the backdrop as a fixed full-viewport layer (CSS gradient animation or a small canvas wash) behind a fixed header, a centred stage, and a fixed footer with the progress track. Implement the card stack with pointer events for drag cycling plus click-to-front and arrow-key support; the front card is the selection and enables Next. Score answers against the eight archetypes with a simple points table. Render the results scene from the winning archetype's data (name, catchphrase, traits, compatibility, placeholder illustration) and include the rotating sticker ring using the measured 35,000ms linear infinite rotation. Use the seven measured hex values and the gradient recipes from §1; use a chunky rounded display sans for headlines and a geometric humanist sans for body text, loaded from any open font source or system stack with the same character. Respect `prefers-reduced-motion` by pausing the marquee, backdrop drift, and sticker rotation and shortening scene transitions. All placeholder artwork is a labelled box with its aspect ratio preserved so a designer can drop real illustrations in later.

## Verify

- The quiz plays end to end: intro → ten questions with interludes → results → retake, with the progress fill advancing one tenth per answer.
- Every archetype is reachable through some answer path, and most/least compatible rows render for each.
- Dragging, swiping, clicking a buried card, and arrow keys all cycle the card stack; Next is inert until a card is front-and-selected.
- The sticker ring rotates once per 35 seconds, linear, without pausing; button hover transitions run at 300ms; the footer fades at 400ms.
- At 1440×900 and 390×844 the stage fits one viewport height with no page scroll during questions; results scroll internally only on short screens.
- No real brand names, artwork, or copy appear anywhere; all links and emails use `.example`; no consent or notification UI exists.
- Keyboard focus is visible on every control, the language panel opens and closes with Escape, and reduced-motion preferences are honoured.
