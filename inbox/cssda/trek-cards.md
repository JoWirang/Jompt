---
title: Roamdeck
sourceUrl: https://trek.cards/
siteType: Games & Sports
author: agot
tags: card game, collectible cards, mobile game, dark purple, playful motion
---

# Roamdeck

## Role

You are a front-end developer building a single-page marketing site for a fictional collectible card game played on phones. Build one self-contained page with semantic HTML, one stylesheet, and one script. No build step and no framework are required: plain HTML, CSS, and vanilla JavaScript are enough, with every animation below reproducible through CSS transitions, CSS keyframes, one IntersectionObserver, pointer events for tilt and drag, and small canvas or DOM particle bursts. The page is a playable-feeling story: the visitor crafts a card, loses a battle, follows the card around the world, levels up, and opens a pack, all as scroll-driven scenes on one long page.

## Goal

Recreate the structure, layout rhythm, and motion behaviour of a dark, starry, purple-and-pink game homepage told in chapters: a hero with floating collectible cards and a giant display headline, a short prologue statement whose words light up on scroll, then five numbered chapters covering crafting a one-of-one card, winner-takes-all battles, tracking a lost card as it travels, levelling through legacy rewards, and building a collection with a tear-open pack and a rarity gem row, ending in a download section, a footer, and a notify-me modal. Every brand, character, person, place, and sentence in this specification is fictional. Use exactly the fictional names given here and invent no real-world references.

## Rules

- Fictional brand throughout: the game is Roamdeck. The fictional sample character is Bramblewick the Moss Collector. The fictional opponent in the battle scene is Wrenna. The fictional cities in the tracking scene are Port Sable and Kestrel Bay. Rarity names are fictional: Common, Uncommon, Rare, Epic, Relic, Singular, and Mythic, seven ranks in total, with Singular meaning a one-of-one crafted card and Mythic the rarest upgrade.
- No currency symbols anywhere, and no amount written with digits plus a currency code. Any amount is written in words, for example "a free pack every day" in prose, although plain counts, experience points, and streak numbers may stay as numerals because they are game counts, not money.
- Contact details use a reserved example domain, written mid-sentence like this: write to support@roamdeck.example for help with an account, and the sentence continues after the address. Never place an example address at the end of a sentence, and never let a full stop follow the example domain directly.
- No photographs of people. Character artwork is shown as labelled placeholder panels with captions naming what belongs there, for example "Placeholder: painted moss-covered collector character holding a lantern". Card frames, gems, and pack artwork are drawn with CSS gradients and shapes, never traced from real artwork.
- Motion values are exact. Use the millisecond durations and cubic-bezier curves in the motion table; do not substitute generic easing keywords where a curve is specified. The signature curve of the whole site is cubic-bezier(0.2, 0.8, 0.2, 1), a fast-start, long-settle ease-out used for almost every deliberate movement.
- Respect prefers-reduced-motion: under that media query every animation and transition duration collapses to a thousandth of a millisecond, floating and twinkling loops stop, confetti bursts are removed, and every scene is shown in its final state immediately.
- The page must work with JavaScript disabled: all copy and card placeholders are visible by default, and the script only adds pre-reveal hidden states before observing, so a no-script render shows the complete page.
- Store buttons are fictional: label them "Download on the phone store" and "Get it on the other store" with plain text, never real store badges, logos, or trademarked names.

# Replica Specification

## §1 Palette and type

Colours, measured from the reference stylesheet tokens and used as design tokens:

- Deep ground `#18001a` — the darkest page background, behind the hero and footer.
- Background purple `#1a0a2e` — the main section background, a very dark violet.
- Surface `#221041` — card and panel surfaces one step above the background.
- Surface raised `#2e1650` — hovered and elevated panels, menus, and the modal panel.
- Brand purple `#6a00ff` — primary fills, buttons, and the start of the brand gradient.
- Brand pink `#ff00ee` — the hot accent: highlights, active states, glow, and the end of the brand gradient.
- Lilac `#b176ff` — secondary accent for labels, borders, and soft glows.
- Ink white `#ffffff` — primary text.
- Muted lavender `#b6a6d6` — secondary text, captions, and inactive labels.
- Soft white at seventy-two percent opacity — body copy on dark panels where pure white is too harsh.
- Stroke white at eight percent opacity — hairline borders on panels and cards.
- Reward green `#68ff8e` — experience points, success ticks, and positive deltas only.
- Coral pink `#ff5a7a` and soft rose `#ff8fa6` — loss states, hearts, and warm highlights.
- Pale pink `#ffc2fa` and blush `#ff8df6` — gradient stops, chip fills, and glow tints.
- The brand gradient runs at fifty-five degrees from `#7b22ff` at zero percent through `#c215f6` at thirty-eight percent to `#ff00ee` at eighty-two percent. It fills primary buttons, headline accent words, rarity gems, and progress fills.

Type: one rounded, chunky display face for headlines and one friendly sans for everything else. The reference uses a heavy rounded display font; use "Baloo 2" or "Fredoka" from a free font library as the closest free substitute, weight 600 to 800, falling back to system-ui and sans-serif. Body text uses "Rubik" from a free font library, falling back to system sans. The hero headline is the display face at clamp(38px, 6vw, 92px), line-height near 1.02, white with one accent word in the brand gradient. Chapter headlines are clamp(36px, 6vw, 68px) display face. The giant background word in the download section reaches clamp(54px, 11vw, 150px). Eyebrow and chapter labels are 12px to 13px sans, uppercase, letter-spacing around 0.12em, lilac. Body copy is 15px to 16px sans, line-height 1.55, maximum measure near 560px. Small metadata is 11px to 13px. Buttons are 15px semibold sans.

Layout tokens, measured: horizontal page padding clamp(20px, 5vw, 72px); content maximum width near 1200px; section vertical padding in the range of 96px to 160px; card corner radius in the range of 16px to 24px; pill buttons with full radius; panel radius near 20px. The collectible card component is portrait, roughly a five-by-seven ratio, with a gradient frame, an artwork window, a name plate, a rarity tag, and stat chips along the bottom. Starfields are two layered backgrounds of tiny radial dots drifting upward at different speeds behind everything.

Duration tokens, measured and named by role: micro 150ms to 250ms, interface 300ms to 400ms, scene 500ms to 900ms, celebration 1000ms to 1900ms, ambient loops 5000ms to 210000ms. The signature curve cubic-bezier(0.2, 0.8, 0.2, 1) governs deliberate movement; plain ease governs colour and opacity-only changes; linear governs ambient loops and confetti physics; ease-in-out governs floating and breathing loops.

## §2 Starfield, cursor glow, and navigation

Two fixed starfield layers sit behind the page, each a repeating field of small white dots at low opacity. The first layer rises slowly over 130000ms linear infinite, translating upward by its own tile height, while twinkling opacity between 0.3 and 1 over 5000ms ease-in-out infinite alternate. The second layer rises over 210000ms with a 7000ms twinkle delayed by negative 3000ms, so the two layers drift at different speeds and never pulse together. A cursor glow follows the pointer on fine-pointer devices: a soft radial pink-violet disc, blurred, fading in over 600ms when the pointer first moves and out when it leaves. It must never intercept clicks and must be absent on touch devices.

The navigation is a fixed top bar that slides and fades with scroll direction: transform over 500ms signature curve, opacity over 400ms. Left is the Roamdeck wordmark in the display face. Centre links are Craft, Battle, Journey, Legacy, and Collect, anchoring to the five chapters; link colour transitions over 200ms on hover toward white, and the active chapter link is lit in pink. Right is a Notify me text button and a Get the app pill button in the brand gradient. The Get the app button opens a small menu listing the two fictional stores with platform notes; the menu fades and rises over 350ms signature curve with opacity over 250ms and visibility over 350ms, and each store row highlights its background over 200ms while its arrow chip shifts over 250ms signature curve. Buttons generally lift on hover: transform over 250ms signature curve, box-shadow over 300ms, with a glass variant whose sheen layer fades in over 400ms. A chevron inside expandable buttons rotates over 350ms signature curve.

## §3 Hero

A full-viewport hero on the deep ground with the starfield, a breathing radial burst behind the cards scaling to 1.08 and fading to 0.8 opacity at its midpoint over 6000ms ease-in-out infinite, and two slowly rotating dashed rings, one spinning over 10000ms linear infinite and its partner over 22000ms linear infinite in the opposite visual rhythm. Three collectible card placeholders float in a loose fan at the centre-right, each bobbing with the float keyframes, translateY 0 to negative 14px at the midpoint, over 7000ms ease-in-out infinite, with negative delays of 2000ms, 4000ms, and 0ms so they never bob together. Small floating chips orbit the cards, bobbing over 6000ms ease-in-out infinite with negative delays of 1000ms, 3500ms, and 5000ms; one chip reads "Crafted in Port Sable", another "Now held in Kestrel Bay", a third "Five game streak" with a "+25 XP" reward tag in green. The cards tilt toward the pointer: while tilting, transform follows the pointer with an 80ms linear transition for tight tracking; on release the card settles back over 500ms signature curve.

Copy sits at the left. An eyebrow pill reads "Live now on the phone store". The headline reads "Every card has a story." with the word story in the brand gradient, preceded by a smaller line "Where losing is only the beginning". A lead paragraph explains, in fictional copy, that Roamdeck is the card game where you craft Singular cards to battle players around the world, and that victor or vanquished, your cards fight on while you track them and earn experience when they play. Below are the two fictional store buttons and a Notify me button. Hero elements reveal on load in sequence: each marked element fades and rises over 900ms signature curve, staggered by 90ms per element index, so the eyebrow, headline, lead, and buttons cascade. The whole hero scene fades in over 1400ms ease. A scroll hint at the bottom centre, a small dot inside a ring, pings outward: scale 0.5 and opacity 0.95 to scale 3 and opacity 0 over 2000ms cubic-bezier(0.2, 0.6, 0.35, 1) infinite, with a second ring delayed 1000ms. Hover notes near the cards fade and scale over 300ms, opacity with ease and scale with the signature curve.

## §4 Prologue

A short centred statement section. One sentence in the display face at clamp(22px, 2.6vw, 34px), split into individual words. As the section scrolls through the viewport, words light up one by one from muted lavender to white, with key words lighting in pink; each word colour transitions over 400ms. The fictional sentence reads: "Somewhere in your imagination is a character nobody has ever seen. Describe them in your own words, and bring them to life." A small caption beneath reads "Start yours". The lighting is scroll-progress driven, not time driven: word index maps to scroll position through the section, and scrolling back up un-lights words in reverse.

## §5 Chapter 01, craft your Singular

Chapter header pattern used by all five chapters: an eyebrow "Chapter 01", a display headline "Craft your Singular" with Singular in gradient, and a lead paragraph. A circular chapter number badge sits beside the header; when the chapter becomes active the badge background, colour, and shadow transition over 600ms ease to a lit gradient state. The fictional lead explains that it starts with a sentence: describe your character, the crafting engine gives them a persona, painted artwork is generated, and the card is crafted once as a true one-of-one.

The interactive scene is a three-step crafting bench. Step one, "Describe your character", offers a prompt picker: a field that opens a menu of sample prompts, the menu fading and rising over 350ms signature curve, options highlighting over 200ms. Step two, "Choose a frame", offers frame swatches; each swatch lifts over 250ms signature curve with shadow over 250ms, and the selected swatch gains a pink ring. Step three, "Make it yours", holds the mint button. Step headers fade over 400ms, their number chips transition background, shadow, and colour over 300ms, 300ms, and 200ms. The card preview sits in a wrapper with an aura glow behind it; while crafting is busy the aura breathes, scale 1 to 1.1 at midpoint, over 1200ms ease-in-out infinite, a swirl ring spins over 800ms linear infinite, and a veil covers the card fading over 700ms. On completion a sheen sweeps the card: a skewed white band translating from negative 115 percent to 130 percent, opacity peaking between twenty and eighty percent, over 1750ms delayed 220ms with cubic-bezier(0.37, 0, 0.63, 1), fill both. The card number and tag slide and fade in, transform 500ms signature curve and opacity 400ms. A redo button appears, fading and rising over 400ms, its icon spinning 360 degrees over 600ms signature curve when clicked. A quote line under the bench fades over 400ms. A toast announces "You crafted your first Singular", rising over 600ms signature curve with opacity 500ms, and leaving over 800ms signature curve with opacity 700ms. A note explains that on the rarest occasions a crafted card upgrades to Mythic, rarer than any Singular and impossible to buy. The crafting sequence timing in script: a burst and reveal after roughly 620ms, with particle cleanup after 1500ms.

## §6 Chapter 02, winner takes all

Centred chapter header: "Chapter 02", headline "Winner takes all", lead explaining that every match has real stakes: a coin flip, one stat, call your best number against a real opponent, and the higher one takes both cards. The battle scene shows two seats facing each other, the opponent Wrenna with one card and You with one card, a versus badge between them, and stat chips on each card. Cards deal in from the sides: the left card from translate 30 percent, negative 7 percent, rotate 9 degrees, opacity 0, settling over 750ms signature curve backwards; the right card mirrors it from negative 30 percent and negative 9 degrees; the second seat is delayed 140ms. The versus badge deals in from scale 0.7 and opacity 0 over 500ms delayed 400ms signature curve backwards, and thereafter transitions opacity 400ms and transform 600ms signature curve between states. Seats and their cards transition transform over 800ms signature curve and opacity over 600ms as stages advance; in the final stage the last seat slides away over 800ms with opacity over 80ms. Stat chips transition background, shadow, and opacity over 250ms, 250ms, and 300ms, transform over 200ms, and the picked stat glows. The result headline pops in: scale 0.6 and opacity 0, overshoot scale 1.12 at sixty percent, settle at scale 1, over 500ms signature curve. A burst ring expands behind the result, opacity peaking at twenty percent and ending at scale 1.5 and opacity 0, over 1000ms ease-out, tinted green for a win and coral for a loss. The fictional outcome shown is a loss: "Game over. You lost. You are now tracking Bramblewick the Moss Collector." A battle log panel and a reward panel rise in sequence, opacity 600ms and 450ms, transform 700ms and 600ms signature curve, shadow 500ms. A closing line reads "This is where the game truly starts."

## §7 Chapter 03, your cards live on

Chapter header: "Chapter 03", headline "Your cards live on", lead explaining that even when you lose, the journey continues: your crafted card stays yours, follow it as it battles for you in the hands of others, earning you experience. The scene is a journey tracker: a stylised world map panel drawn with dots or a simple land mask, a route line, and a passport panel listing Cities, Holders, and experience earned, counting up as the visitor scrolls. Passport rows fade and rise, opacity 600ms and transform 700ms signature curve, staggered with delays of 70ms and 140ms on the second and third rows. A progress track fills over 700ms signature curve; nodes along it transition background and shadow over 400ms and transform over 300ms signature curve as they activate. An experience tag floats up and fades, translateY 10px and scale 0.7 to rest at fifteen percent, ending translateY negative 90px and opacity 0, over 1600ms ease-out forwards. A glow behind the tracked card fades in over 1200ms ease, and a circular progress ring draws its stroke over 1300ms cubic-bezier(0.45, 0, 0.25, 1). Confetti pieces burst from the card on arrival, translating outward by per-piece offsets and rotating, opacity 1 to 0, over a per-piece duration with cubic-bezier(0.5, 1, 0.89, 1) forwards. Below are three feature blocks: "Always your craft", "Tracked, every step", and "Win it back", each a heading and a short fictional paragraph. A hint reads "Keep scrolling to follow it".

## §8 Chapter 04, level through legacy

Centred chapter header: "Chapter 04", headline "Level through legacy", lead explaining that you earn rewards when your crafted Singulars win in the wild, and levelling unlocks frame designs, illustration styles, bonus tokens, and packs. The scene shows three reward items, a pack, a crafting kit, and a frame, arranged around a glow. Items enter with an overshoot: transform over 1100ms cubic-bezier(0.2, 0.9, 0.25, 1.15) and opacity over 600ms ease; the pack enters faster at 800ms, the kit delayed 250ms, the frame delayed 350ms. The glow behind them fades in over 1200ms ease. Item images then float gently, 7000ms ease-in-out infinite, the kit delayed negative 2500ms, the frame over 8000ms delayed negative 5000ms. When the scene activates, confetti bursts from the centre: pieces scale from 0.3, fly outward to per-piece offsets at fifty percent, then drift down and fade by one hundred percent, over 1900ms cubic-bezier(0.12, 0.7, 0.3, 1), fill both, staggered with delays between 250ms and 450ms. Below are three reward blocks: "Free daily packs", "Premium frame designs", and "Rewarded from referrals", each with a short fictional paragraph; small captions inside them transition colour over 300ms on hover.

## §9 Chapter 05, build your world

Centred chapter header: "Chapter 05", headline "Build your world", lead "Collect. Customise. Compete." The scene has three parts. First, a daily pack: a sealed pack placeholder with the caption "Tap the pack to tear it open"; clicking tears it open, the pack scaling over 400ms signature curve, cards flipping out with an inner flip transition of 700ms signature curve, the staged card flip duration 600ms, and a board sheen sweeping behind, transform 1200ms cubic-bezier(0.25, 0.8, 0.3, 1) with opacity 1000ms ease. Second, a rarity gem row: seven gems, one per rank from Common to Mythic, under the caption "Seven ranks. Hover a gem." Each gem lifts over 300ms signature curve on hover while its glow fades in over 300ms ease, and a label names the rank and its character. Third, a look-inside gallery: a draggable horizontal strip of app-screen placeholders captioned "Drag or swipe to explore", with screens labelled Welcome, Choose a style, Minted one of one, Your collection, Your turn first, Round lost, Crafted by them held by you, Level up, and Daily pack. Dragging uses pointer events with momentum; a thin custom scrollbar thumb below transitions width and background over 150ms ease, and its track fades over 350ms ease. Copy explains that every Common is part of a numbered edition with its own rolled stats, arriving at one of seven rarities, found in daily packs, won in battle, unlocked by levelling, or picked up in the store. Gems use the brand gradient family, each rank a different hue stop, with Mythic the brightest pink.

## §10 Download, footer, and notify modal

The download section centres a giant display headline, "Crafted by you, played by the world." at up to clamp(54px, 11vw, 150px) for its largest word, with a burst glow behind it scaling in over 1600ms signature curve and fading over 800ms ease. Three cards float beneath, bobbing over 7000ms ease-in-out infinite with negative delays of 0ms, 3000ms, and 5000ms. Copy invites the visitor to open a first pack, play a first game, and craft the card nobody else will ever have. The two fictional store buttons and a Notify me button repeat here. A line notes the game is for players aged thirteen and over. Share buttons lift over 250ms signature curve and their tooltip fades over 300ms.

The footer carries the wordmark, links for Terms of Service, Privacy Policy, Support, and Cookies, with link colour transitioning over 200ms, plus fictional legal lines: character artwork is generated with automated tools, a copyright line with the fictional company name and year, a registered-in line with no real place, and a support address written mid-sentence: questions go to support@roamdeck.example and are answered on working days. No street address and no company registration number appear.

The notify modal opens from any Notify me button. Its scrim fades over 350ms ease; the panel fades over 350ms ease and rises over 500ms signature curve. The panel headline reads "Be the first to know", with copy asking for name, email, and country. Fields transition border colour and shadow over 200ms on focus. A consent tick box fills over 200ms, its tick mark scaling in over 200ms signature curve. The modal has four states with matching headlines: the form, "Check your inbox" after submitting, "You are on the list" after confirming, and "That link has expired" for a stale confirmation, each with one button. The close button highlights its background over 200ms. A consent bar for cookies may slide in at the bottom, opacity 350ms ease and transform 450ms signature curve, dismissible and never blocking the modal.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Ambient | Starfield layer one rise and twinkle | translateY 0 to negative tile height; opacity 0.3 to 1 | 130000 rise; 5000 twinkle alternate | linear; ease-in-out | CSS measured, CDP rendered |
| Ambient | Starfield layer two rise and twinkle | same, slower | 210000 rise; 7000 twinkle, delay negative 3000 | linear; ease-in-out | CSS measured, CDP rendered |
| Pointer move | Cursor glow opacity | opacity 0 to 1 | 600 / 0 / none | ease | CSS measured |
| Scroll direction | Navigation bar transform and opacity | shown to hidden | 500 transform; 400 opacity | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Hover | Navigation and footer link colour | muted to white | 200 / 0 / none | ease | CSS measured |
| Click Get the app | Store menu opacity, transform, visibility | opacity 0, rise 8px to rest | 250 opacity; 350 transform and visibility | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Hover | Buttons lift and shadow | translateY 0 to negative 2px | 250 transform; 300 shadow | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Page load | Hero elements reveal | opacity 0, rise 24px to rest | 900 / 0 / 90 stagger | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured, CDP rendered |
| Page load | Hero scene fade | opacity 0 to 1 | 1400 / 0 / none | ease | CSS measured |
| Ambient | Hero burst breathe | scale 1 to 1.08, opacity 1 to 0.8 midpoint | 6000 infinite | ease-in-out | CSS measured, CDP rendered |
| Ambient | Hero rings spin | rotate 0 to 360 degrees | 10000 and 22000 infinite | linear | CSS measured, CDP rendered |
| Ambient | Hero cards and chips float | translateY 0 to negative 14px midpoint | 7000 cards, 6000 chips, negative delays 1000 to 5000 | ease-in-out | CSS measured, CDP rendered |
| Pointer tilt | Card transform while tilting, then settle | pointer-tracked rotation to rest | 80 tracking; 500 settle | linear; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Ambient | Scroll hint ping rings | scale 0.5, opacity 0.95 to scale 3, opacity 0 | 2000 infinite, second ring delay 1000 | cubic-bezier(0.2, 0.6, 0.35, 1) | CSS measured, CDP rendered |
| Hover near card | Hero note opacity and scale | opacity 0, scale 0.95 to rest | 300 / 0 / none | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured, CDP rendered |
| Scroll progress | Prologue words colour | muted lavender to white, key words pink | 400 per word, scroll mapped | ease | CSS measured, CDP rendered |
| Chapter active | Chapter number badge background, colour, shadow | muted to lit gradient | 600 / 0 / none | ease | CSS measured, CDP rendered |
| Click prompt field | Sample prompt menu | opacity 0, rise to rest | 250 opacity; 350 transform and visibility | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Hover | Frame swatches lift and shadow | translateY 0 to negative 3px | 250 / 0 / none | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Crafting busy | Aura breathe, swirl spin, veil fade | scale 1 to 1.1 midpoint; rotate 360; opacity | 1200 infinite; 800 infinite; 700 | ease-in-out; linear; ease | CSS measured |
| Craft complete | Card sheen sweep | translateX negative 115 percent to 130 percent, skew negative 14 degrees | 1750 / 220 delay / none | cubic-bezier(0.37, 0, 0.63, 1) | CSS measured |
| Craft complete | Card number and tag | slide and fade in | 500 transform; 400 opacity | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Craft complete | Toast in and out | rise and fade | 600 in, 800 out; opacity 500 in, 700 out | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Click redo | Redo button and icon spin | fade-rise in; icon rotate 360 | 400; 600 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Battle start | Seat cards deal in | translate 30 percent, negative 7 percent, rotate 9 degrees, opacity 0 to rest, mirrored | 750 / second seat 140 delay | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Battle start | Versus badge deal in | scale 0.7, opacity 0 to rest | 500 / 400 delay | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Battle stages | Seats and seat cards | position and opacity between stages | 800 transform; 600 opacity; final exit opacity 80 | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured, CDP rendered |
| Battle result | Result headline pop | scale 0.6, opacity 0, overshoot 1.12 at 60 percent, settle 1 | 500 / 0 / none | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured, CDP rendered |
| Battle result | Burst ring | opacity peak 20 percent, scale to 1.5, opacity 0 | 1000 / 0 / none | ease-out | CSS measured |
| Battle result | Log and reward panels | rise and fade | 700 and 600 transform; 600 and 450 opacity | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured, CDP rendered |
| Scroll into view | Passport rows | opacity 0, rise to rest | 600 opacity; 700 transform; delays 0, 70, 140 | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured, CDP rendered |
| Scroll into view | Journey track fill and nodes | width 0 to full; nodes light | 700 fill; 400 node colour; 300 node transform | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Arrival | Experience tag float | translateY 10px scale 0.7 to rest, out at negative 90px | 1600 / 0 / none | ease-out | CSS measured |
| Scroll into view | Tracked glow and progress ring | opacity 0 to 1; stroke draw | 1200; 1300 | ease; cubic-bezier(0.45, 0, 0.25, 1) | CSS measured |
| Arrival | Confetti pieces | centre to per-piece offsets, rotate, fade | per piece / staggered | cubic-bezier(0.5, 1, 0.89, 1) | CSS measured |
| Scroll into view | Legacy items overshoot in | rise with overshoot, opacity 0 to 1 | 1100, pack 800; delays 0, 250, 350; opacity 600 | cubic-bezier(0.2, 0.9, 0.25, 1.15); ease | CSS measured, CDP rendered |
| Ambient | Legacy item images float | translateY 0 to negative 14px midpoint | 7000, frame 8000, negative delays 2500 and 5000 | ease-in-out | CSS measured, CDP rendered |
| Scene active | Legacy confetti burst | scale 0.3 to outward offsets, drift down, fade | 1900 / delays 250 to 450 stagger | cubic-bezier(0.12, 0.7, 0.3, 1) | CSS measured, CDP rendered |
| Click pack | Pack scale, card flip, board sheen | scale pulse; flip rotateY; sheen sweep | 400; 700 flip, 600 staged; 1200 sheen, 1000 opacity | cubic-bezier(0.2, 0.8, 0.2, 1); cubic-bezier(0.25, 0.8, 0.3, 1) | CSS measured, CDP rendered |
| Hover | Rarity gems lift and glow | translateY 0 to negative 4px; glow opacity | 300 / 0 / none | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured |
| Drag gallery | Custom scrollbar thumb | width and background change | 150 / 0 / none; track fade 350 | ease | CSS measured, CDP rendered |
| Scroll into view | Download burst | scale and opacity in | 1600 transform; 800 opacity | cubic-bezier(0.2, 0.8, 0.2, 1); ease | CSS measured, CDP rendered |
| Ambient | Download cards float | translateY 0 to negative 14px midpoint | 7000, negative delays 0, 3000, 5000 | ease-in-out | CSS measured, CDP rendered |
| Click Notify me | Modal scrim and panel | opacity 0 to 1; panel rise | 350 scrim; 350 opacity and 500 transform panel | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Focus and tick | Form fields and consent tick | border and shadow; tick scale in | 200 / 0 / none | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Page load | Cookie consent bar | opacity 0, rise to rest | 350 opacity; 450 transform | ease; cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |

Notes: rendered capture confirmed the ambient loops, hero stagger, prologue lighting, badge lighting, battle transitions, passport stagger, legacy overshoot with confetti delays, pack flip, and download burst as measured. Script literals add crafting burst timing near 620ms, cleanup near 1500ms. Under reduced motion durations collapse, loops and confetti stop, scenes render final.

## Responsive

Breakpoints measured in the stylesheet: 340px, 360px, 374px, 380px, 420px, 571px, 600px, 760px, 820px, 860px, 900px, 1000px, and 1100px, plus short-viewport rules at max-height 520px. The main structural change is at 900px, with a second at 820px and phone tightening at 600px. Below 900px chapter scenes stack: the crafting bench steps go full width above the card preview, battle seats shrink and move closer, the journey map sits above the passport panel, and legacy items form a row of three smaller items. Below 820px the centre navigation links hide, leaving the wordmark, Notify me, and Get the app; hero copy centres above the card fan. Below 600px the hero headline follows its clamp toward 38px, store buttons stack full width, feature blocks go single column, and the rarity gem row wraps. At 390px wide there is no horizontal overflow and the document is roughly fifteen and a half thousand pixels tall, so a long chaptered scroll is expected. Short landscape viewports compress hero spacing so the headline, cards, and buttons remain visible together. Hover-only behaviours, tilt, cursor glow, and gem lift, apply only on hover-capable fine-pointer devices; touch devices get tap states and the drag gallery by swipe.

## What does not exist

- No video anywhere on the page: no hero video, no trailer embed, no background video. All motion is CSS, canvas, and DOM animation.
- No real store badges, logos, or trademarked store names; store buttons are fictional text.
- No prices, no shop, no cart, and no checkout. Packs and frames are described, never sold on the page.
- No account login, no playable full game, and no live multiplayer; the battle is a scripted scene.
- No photographs of people and no traced character artwork; artwork is labelled placeholder panels.
- No light mode or theme toggle; the dark purple palette is fixed.
- No blog, no news list, and no social feed embed.
- No street address, company registration number, or telephone number in the footer.
- No search field and no language switcher.

## Build

Build one HTML file with embedded or linked CSS and JavaScript, semantic landmarks (header, main, section, footer), and labelled placeholder panels inside CSS-drawn card frames. Implement the palette and type tokens from section 1 as CSS custom properties, including the signature curve and brand gradient. Implement reveals and chapter activation with one IntersectionObserver, the prologue word lighting from scroll progress, card tilt from pointer position with the 80ms tracking and 500ms settle transitions, the drag gallery with pointer capture and momentum, the crafting bench as a small state machine with the busy, sheen, toast, and redo states, the battle as a staged class sequence, counters for the passport panel, and confetti as absolutely positioned pieces with per-piece custom properties for offset and rotation. The modal must trap focus, close on escape and scrim click, and return focus to the opening button. All interactive elements need visible focus styles and aria-expanded or aria-pressed where they toggle. Keep every fictional name exactly as specified and add no real-world references.

## Verify

Check the finished page against this list: signature curve cubic-bezier(0.2, 0.8, 0.2, 1) on deliberate movement; hero reveal 900ms with 90ms stagger; starfields rising over 130000ms and 210000ms with 5000ms and 7000ms twinkles; floating cards 7000ms with negative delays; tilt tracking 80ms linear and settle 500ms; prologue words lighting on scroll with 400ms colour transitions; chapter badges lighting over 600ms; crafting sheen 1750ms delayed 220ms cubic-bezier(0.37, 0, 0.63, 1); toast in 600ms and out 800ms; battle deal-in 750ms with 140ms second-seat delay and versus badge 500ms delayed 400ms; result pop 500ms with 1.12 overshoot; passport stagger delays 70ms and 140ms; legacy overshoot cubic-bezier(0.2, 0.9, 0.25, 1.15) at 1100ms with confetti 1900ms delayed 250ms to 450ms; pack flip 700ms; modal panel 500ms rise over a 350ms scrim; no horizontal overflow at 390px; reduced-motion collapses durations and stops loops and confetti; no-script render shows all copy; no currency symbols, no real names, no people photography, and every example address sits mid-sentence.
