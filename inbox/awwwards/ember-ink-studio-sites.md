---
title: Ember Ink Studio — Seriously Good Websites
sourceUrl: https://designwithblack.com/
siteType: Agency & Studio
author: tole
tags: agency, dark, typography, webgl, menu
---

# Ember Ink Studio — Seriously Good Websites

## Role

You are a senior front-end developer building a single-page marketing site for a fictional independent web-design studio. You care about oversized condensed typography, scroll-driven motion, a persistent animated background stage, and small details that reward hovering, tapping, and scrolling in either direction.

## Goal

Build a complete, self-contained homepage for **Ember Ink Studio**, a fictional UX/UI and web-design studio based in the fictional town of Harbor Falls. The page must feel like a poster that happens to be a website: a salmon loader with a giant counter, a full-screen menu with huge numbered links, a hero built around one enormous four-letter word, a drifting marquee, a scroll-scrubbed manifesto sentence, a five-card creed, seven full-width service rows that flood with colour on hover, a local-places section, a centred call to action, and a footer with an oversized wordmark. A fixed WebGL-style line constellation and an extruded letterform mark travel behind the content as the visitor scrolls. Three switchable colour themes (ink-dark, bone, salmon) re-skin the whole page, including the background stage.

All copy, names, places, and contact details in this specification are fictional. Use them exactly as written. Media are labelled placeholder boxes, never external images.

## Rules

- One page only. In-page anchors may scroll to sections; menu links to other pages are placeholder links to `https://emberink.example/` paths and must not be built out.
- No cookie banner, consent dialog, newsletter popup, chat widget, or marketing modal of any kind.
- No external images, stock photos, icon fonts, or CDN assets. Every visual is type, CSS shapes, inline SVG line work, a canvas/WebGL stage, or a labelled placeholder box.
- Never hijack or pin the scroll. Reveals play once and stay revealed. Anything tied to scroll position is driven by position, so it is instant and correct in both directions and never replays.
- Respect `prefers-reduced-motion`: no loader count, no marquee drift, no letter stretching, no reel rotation, content simply visible.
- The custom cursor exists only on fine-pointer, hover-capable devices. Touch devices keep native behaviour and get a finger-following hero effect instead.
- Emails use the `.example` domain only: `hello@emberink.example`. Links use `https://emberink.example/…` only.
- Keep the page usable with JavaScript disabled: no loader overlay, all copy visible, menu links reachable.

## Replica Specification

### Global frame

- Fixed background stage: a full-viewport canvas behind everything (z-index below content, pointer-events none) rendering a thin-line geometric constellation derived from a tall letterform, plus one solid extruded version of the same mark that travels, rotates, and re-poses per section as scroll progresses. It fades in over 1100 ms once ready rather than popping. If WebGL is unavailable, remove the canvas silently and keep the flat background colour.
- A film-grain overlay on the body: a repeating noise texture translated in small steps, 1200 ms, six steps, infinite.
- Scroll progress: a fixed 2 px bar at the very top, gradient from accent to hot colour, `scaleX` driven directly by scroll fraction, transform-origin left.
- Section rail: fixed at the right edge, vertically centred, one dot per section (Intro, Hello, Creed, Services, Local, Connect). Dots are 14 px hit areas with a small filled centre at 35% opacity; the active section's dot scales to 2×, full opacity, accent colour (transform 400 ms, opacity/colour 300 ms). Hovering or focusing a dot reveals its mono label sliding in from the right over 300 ms. Clicking glides to that section. Hidden at or below 760 px.
- Content wrapper: max-width 1680 px, centred, horizontal padding is a fluid gutter `clamp(20px, 4vw, 64px)`. Sections stack above the stage with translucent, slightly blurred backgrounds where specified so the constellation ghosts through.
- Smooth scrolling: light-touch eased wheel scrolling (lerp 0.14, wheel multiplier 1.15) that preserves native scroll distance. Anchor glides last 900 ms with an ease-out-quart curve. The menu and loader pause smooth scrolling while open/running.
- Reveal-once system: elements marked for reveal start at opacity 0, translated down 34 px; when they enter the viewport (with an 8% bottom root margin) they transition opacity 700 ms and transform 800 ms, staggered by 70 ms per index step, then stay.

## §1 Palette and type

Measured palette — use only these seven values, plus opacity mixes of them:

- Void ink (default background): `#0c0c0d`
- Coal (raised surface): `#161617`
- Bone (default foreground): `#efefef`
- Salmon (accent / pop): `#ff9797`
- Ember (hot accent): `#ff5a3c`
- Muted grey (secondary text on dark): `#8d8d8f`
- Warm bone-grey (raised surface in the light theme): `#e3e1dc`

Three themes cycle from one nav button, in this order, and the choice persists between visits:

1. **Ink** (default): void-ink background, bone text, salmon accent, ember hot colour, hairlines are bone at 14% opacity.
2. **Bone**: bone background, coal text, a deeper salmon-pink accent and a deeper ember (describe in words; do not add new hex values), raised surfaces in warm bone-grey, hairlines coal at 16% opacity.
3. **Salmon**: salmon background, near-ink text, ink accent, bone hot colour, hairlines near-ink at 20% opacity.

Theme changes cross-fade background and text colour over 600 ms on the body and every themed surface, and give the background stage a visible impulse (a brief energy kick) each time. The theme button shows three small dots (one per theme); the active dot scales to 1.45× over 400 ms.

Typography, by character only:

- **Display**: a very tall, condensed, bold grotesque in the spirit of vintage poster lettering; always uppercase, line-height 0.86, letter-spacing near zero. Used for the hero word, menu links, section headlines, card titles, service names, and the footer wordmark.
- **Sans**: a clean humanist sans, weights 400/500/600, for body copy at roughly 15–19 px fluid.
- **Mono**: a technical monospace, weights 400/500/700, uppercase with wide letter-spacing for kickers, labels, numbers, chips, and the rail. Kicker format is parenthesised, e.g. `( The creed )`.

Fluid type scale (measured clamps): loader counter `clamp(120px, 22vw, 300px)`; hero word sized by viewport (see Hero); marquee `clamp(54px, 9vw, 150px)`; menu links `clamp(64px, 15vh, 190px)`; manifesto `clamp(34px, 5.2vw, 96px)`; creed card titles `clamp(52px, 5.6vw, 104px)`; service names `clamp(48px, 6.6vw, 124px)`; section headlines around `clamp(44px, 4.4vw, 80px)` to `clamp(58px, 9vw, 118px)`.

## Loader

- Full-screen salmon overlay, near-ink text, shown in full only on the first visit of a session; returning within the session (or reduced motion, or no JavaScript) skips it entirely.
- Bottom-left mono note: `000 Ember Ink Studio` style label — use the text `Ember Ink Studio — loading the good stuff`.
- Centre: a three-digit counter (`000` → `100`) in the display face at `clamp(120px, 22vw, 300px)`, tabular numbers, beside a tall narrow mark glyph (placeholder box labelled `MARK`, roughly 26–54 px wide, 58–118 px tall) that pulses (scale/opacity) on a 1000 ms alternate loop.
- The count runs 1300 ms with an ease-out-cubic curve, so it races early and settles into 100. Scrolling is locked during the count.
- Exit: the whole overlay clips away upward (`clip-path` inset bottom to 100%) over 900 ms with a strong in-out curve, revealing the hero already animating beneath. The loader never reappears in the same session.

## Navigation and full-screen menu

- Fixed top bar: logo mark plus wordmark placeholder at left; at right, the three-dot theme button, a ghost pill button `Let's talk`, and a `Menu` button with a two-line burger (30 px wide, lines 2 px, 10 px apart).
- The bar hides by translating up 110% over 500 ms when scrolling down past 60% of a viewport, and returns on scroll up; it never hides while the menu is open.
- Burger lines morph to an × over 500 ms (lines move to centre, rotate ±45°) when the menu opens. Escape closes the menu.
- Menu overlay: full-screen, themed background, revealed by a `clip-path` inset wipe over 750 ms in-out; closing reverses it and delays visibility by the same 750 ms.
- Menu links, numbered in mono: `00 Main Page`, `01 About Us`, `02 Services`, `03 Contact`. Each link is a huge display-face word (`clamp(64px, 15vh, 190px)`) that rises from `translateY(110%)` inside an overflow-hidden row over 800 ms, staggered 0 / 60 / 120 / 180 ms, with letter-spacing settling over 500 ms.
- Hovering the list dims all links to 28% opacity over 300 ms; the hovered/focused link stays at 100%, its number rolls upward out of a small masked slot (450 ms), and a small mark glyph slides in beside it.
- Behind the links, an SVG geometric line drawing (the same letterform constellation, as placeholder line art labelled `GEO MARK`) draws itself in: lines animate stroke-dashoffset over 1300 ms with per-line delays, nodes scale in over 600 ms. The band of lines belonging to the hovered link lights up in accent colour at full opacity while the rest drop to 22%; lit lines replay a 900 ms dash "zap" and their nodes scale to 1.7×.
- A giant outlined index number (`00`–`03`) sits at the side and cross-fades/slides (700–900 ms) to match the hovered link. A reel of four mono captions — `( 00 / Main Page ) Seriously good websites`, `( 01 / About Us ) So… you're curious`, `( 02 / Services ) We put the nerve back in web design`, `( 03 / Contact ) We like coffee and bold thinkers` — translates vertically (700 ms) in sync with hover. The whole menu art tilts slightly toward the pointer (up to 14° Y, 8° X).
- Menu footer row: `hello@emberink.example`, `555.014.2200`, `Harbor Falls`, and social placeholder links. Choosing a link plays a letter-jump: each character of the word hops (`translateY(-16%) scaleY(1.14)` at 40%) over 550 ms, staggered 32 ms per character, with a tap-ping ring expanding from the tap point over 700 ms; navigation follows after 1250 ms. Choosing the current page closes the menu and glides to the top instead.

## Hero

- Full-viewport section. Top area holds a small mono kicker `Seriously good websites`, then the giant word **BOLD** in the display face, one letter per element, centred, line-height 0.74, sized `min(68vw, 96svh)` so it nearly fills the screen. Beneath it, `Good Websites` in display type, and a salmon mono tag `Oh… & graphic design too!` in bold, letter-spacing 0.2em.
- The tag sits inside a masked "hole" cut out of the giant word's area: after load, a mask transition (800 ms, delayed 1000 ms) opens the hole while the tag fades/rises in (800 ms, delayed 1000 ms), so the tag appears to punch through the letterforms. The hole tracks the title as it parallaxes.
- Hero foot row, pinned to the bottom gutter: a `Scroll` link with a thin vertical line whose fill drips downward on an 1800 ms infinite loop; centre, a muted blurb `A UX/UI & web design studio in Harbor Falls, telling brand stories better.` (max 34ch, 14 px); right, mono coordinates `41.2040° N, 73.5010° W`. The foot fades in over 800 ms, delayed 1100 ms.
- Pointer interaction: each giant letter stretches vertically (`scaleY`) toward the cursor with a Gaussian falloff — letters nearest the pointer grow up to about 1.16×, eased per frame (lerp 0.12). The whole title translates opposite the pointer by up to 10 px horizontally and parallaxes down at 18% of scroll while the hero is on screen. On touch devices, a finger drag drives the stretch; when untouched, a slow cosine sweep (period about 1700 ms in the formula) travels across the word on its own.
- A small award-badge placeholder box labelled `AWARD BADGE` may sit at the hero edge; keep it monochrome and quiet.

## Marquee

- A bordered strip (hairlines top and bottom, translucent themed background, 8 px backdrop blur) directly under the hero, padding about 18 px top / 12 px bottom.
- Track text repeats `Storytellers of brands` in display type at `clamp(54px, 9vw, 150px)`, separated by small accent mark glyphs (placeholder boxes labelled `MARK`, about 0.2em × 0.44em). Twelve repetitions make the loop seamless.
- Motion is per-frame, not a CSS animation: the track drifts left at 0.8 px per frame, scroll velocity adds 0.45× its value (so fast scrolling whips it, scrolling up reverses it), and the track skews up to ±8° proportional to velocity. It wraps by half its width. Reduced motion: static.

## Intro manifesto

- Kicker `( Web design — Harbor Falls )`, headline in display type: `Harbor Falls web design with a little nerve`.
- Body column: `Look… the internet has enough beige. We're a Harbor Falls web design studio building websites with a pulse, for brands across the valley, the coast, and wherever the wifi reaches.`
- Then the scroll-scrubbed statement, set in display type at `clamp(34px, 5.2vw, 96px)`, max-width about 64%: `Ask yourself the last time you felt the story of a brand. Where is the personality? That's the question that started Ember Ink, and it's the one we ask on every project. We're visual storytellers.` Each word starts at 16% opacity; as the block scrolls through the viewport, words light to full opacity one by one in reading order (250 ms linear fade per word), driven purely by scroll position so scrolling back un-lights them. Highlight words — *stories, better, personality, visual, storytellers* equivalents in the fictional copy: `story`, `personality?`, `visual`, `storytellers.` — light up in salmon instead of bone.
- Below, an inline link row in running text: `Website design, graphic design, UX/UI, online stores, branding, photo & video… all of it built to make people stop, look, and remember who you are.` Links are underlined with a salmon underline offset 4 px, colour shifting to salmon over 300 ms on hover. Closing link: `So… who are we? →`.

## Creed

- Kicker `( The creed )`. Headline: `Design with` followed by a rotating word reel in salmon — `Intention`, `Confidence`, `Swagger`, `Nerve`, `Ember` — inside a masked slot 0.86em tall. The reel translates up one word every 1700 ms, each move 800 ms in-out, looping.
- Five cards in a row (grid, gap `clamp(10px, 1.2vw, 20px)`, perspective 1400 px), each min-height `clamp(300px, 46vh, 470px)`, padding 22 px, 18 px radius, hairline border, faint foreground-tinted translucent background with backdrop blur:
  1. `01 Intention` — `Every pixel has a job. Nothing decorative gets a free ride.`
  2. `02 Confidence` — `Bold choices, made on purpose and backed by reasoning.`
  3. `03 Swagger` — `Personality you can feel before you read a single word.`
  4. `04 Nerve` — `Lofty goals, and the nerve to enjoy the chase.`
  5. `05 Ember` — `All of the above. That's the whole point.` This card is filled salmon with ink text and carries the mark glyph placeholder at top-right.
- Card internals: mono number in accent at top, display title (`clamp(52px, 5.6vw, 104px)`) pushed to the bottom, muted 14 px copy under it (max 24ch). Content layers sit at different Z depths (number 20 px, copy 30 px, title 50 px, mark 70 px).
- Pointer tilt: cards rotate toward the cursor up to 22° Y / 18° X (250 ms ease-out while tracking), with a 360 px radial glare in accent at 34% mix following the pointer, fading in over 400 ms; border warms toward accent over 300 ms. Leaving resets rotation. Cards also participate in the reveal-once system.

## Services

- Kicker `( Let us help )`, headline `We put the nerve back in web design`.
- Seven full-width rows, each a link, grid columns `70px 1.1fr 1fr 60px`, padding `clamp(14px, 2vh, 26px)` vertical, hairline bottom border, overflow hidden:
  1. `01 Brand Thinking` — `We think through what your brand stands for, who it impacts, and how that should be visually represented in every way.`
  2. `02 Company Websites` — `We know what it means to stand apart from competitors and we love to do it.`
  3. `03 Landing Pages` — `A concise and potent page with everything a user needs to become a buyer.`
  4. `04 Online Stores` — `People identify with brands. We love to create impactful online stores of any complexity that resonate with shoppers.`
  5. `05 "WOW" Websites` — `Like head-turning exotic cars, luxury homes, and shiny outfits, these websites catch attention just for existing.`
  6. `06 Graphic Design` — `If it requires pixels and provides an impact for your company, we've got it covered.`
  7. `07 Photo & Video` — `We know people consume with their eyes first. Capturing the details of your product isn't easy & that's why we love it.`
- Each row: mono number in accent, display name (`clamp(48px, 6.6vw, 124px)`, no wrap on desktop), muted 15 px description (max 44ch), and a `↗` arrow at right, initially faded/shifted.
- Hover is direction-aware: a salmon fill layer scales up from the edge the pointer entered (top half → origin top, bottom half → origin bottom) over 450 ms; text flips to ink, the name slides 18 px right over 500 ms, the arrow fades/slides in. Leaving collapses the fill toward the exit edge. Touch pointers do not trigger the fill. Entering a row also kicks the background stage with a small impulse.
- Closing link: `All services, the long version →`.

## Local

- Kicker `( 41.2040° N, 73.5010° W )`, headline `Made in Harbor Falls. Built for anywhere.`
- Two-column grid: left, body copy `We're proudly based in Harbor Falls. If you're local, we'll grab coffee. If you're two towns over or three time zones away… we'll hop on a call and bring our own.` Right, a wrap of mono chips with hairline borders: `Harbor Falls`, `Millbrook`, `Cedar Junction`, `Port Ellery`, `Northfield`, `Lakeview`, `Fairhaven`, `Stonebridge`, `…& anywhere with wifi`. Chips reveal with the stagger system and warm to accent on hover (colour 300 ms).

## Call to action

- Centred column, generous vertical padding (`clamp(70px, 12vh, 160px)` shared by all content sections). Kicker `( Let's connect )`, headline `You know good craftsmanship when you see it`, copy `You put in the effort to make your brand stand out, so why not your website?`, and a large link `Let's connect →` with an underline that sweeps in from the left over 500 ms on hover (and sweeps out to the right on leave) while the text turns salmon over 300 ms.
- Buttons elsewhere: pill-shaped; ghost buttons have a hairline border and a fill that wipes up over 500 ms on hover, flipping text to ink; solid buttons are bone-filled with an ember wipe and an arrow glyph that nudges 6 px right over 400 ms. Magnetic buttons (nav CTA, menu button) translate toward the pointer at 0.32× the offset with a 150 ms ease-out while tracking, and spring back over 700 ms with an overshoot curve `cubic-bezier(.2, 1.6, .3, 1)` on leave.

## Footer

- Translucent themed background, 3 px backdrop blur, hairline top border, padding `clamp(40px, 8vh, 90px)` top, 24 px bottom.
- Five-column grid (1.5fr 1.3fr 1fr 1fr 0.8fr): studio blurb (`Ember Ink — a UX/UI & web design studio proudly based in Harbor Falls.`), `Say hi` with `hello@emberink.example` and `555.014.2200`, `Look around` (Main Page, About Us, Services, Contact), `What we do` (Web design, Graphic design, UX/UI design, Online stores), `Elsewhere` (two social placeholder links). Column headings are mono in accent; links turn salmon over 300 ms on hover; the current page link is salmon.
- A full-width wordmark placeholder box labelled `EMBER INK WORDMARK` (aspect ratio about 203/77) below the columns.
- Legal row: `© 2026 Ember Ink Studio LLC`, `Privacy Policy`, `Terms & Conditions`, `Harbor Falls — ` plus a live clock in HH:MM:SS updating every 1000 ms, and `Back to top ↑` which glides to the top over 900 ms.

## Custom cursor

- Fine pointers only; native cursor hidden everywhere except text inputs. A 6 px accent dot follows the pointer exactly; a 44 px ring (1 px border, difference blend) trails with per-frame lerp 0.18.
- Ring states, all resizing over 350 ms: over links/buttons it grows to 70 px and fills light; over labelled targets it grows to 108 px, fills salmon, drops the blend, and shows a 10 px mono label (fading in over 200 ms); pressed it shrinks to 30 px; over the theme button it shrinks to 18 px with a 4 px dot; over text fields it becomes a 4 × 34 px caret bar. The dot hides in link/label states.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Counts: desktop raw 1635 events, genuine 1246 started events after excluding the loader pulse and scrollbar-colour noise; mobile raw 1595, genuine 1196 on the same basis. Cancelled events (375 desktop / 391 mobile) are not counted as genuine. No consent or popup artifacts exist to exclude.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| First load | Loader counter | 000→100, ease-out cubic | 1300 ms | script literal |
| First load | Loader mark | pulse, alternate infinite | 1000 ms, in-out curve | rendered + CSS |
| Load complete | Loader overlay | clip-path wipe upward | 900 ms, `cubic-bezier(.76,0,.24,1)` | CSS |
| Load complete | Hero tag + mask hole | fade/rise; hole opens in giant word | 800 ms, delay 1000 ms | CSS |
| Load complete | Hero foot | fade in | 800 ms, delay 1100 ms | CSS |
| Load, idle | Background stage | canvas fades in | 1100 ms ease | CSS |
| Always | Film grain | stepped translate jitter, infinite | 1200 ms, steps(6) | rendered + CSS |
| Always | Scroll cue line | fill drips down, infinite | 1800 ms, in-out curve | rendered + CSS |
| Scroll | Progress bar | scaleX = scroll fraction | per-frame, no transition | script literal |
| Scroll | Nav bar | hide/show translateY | 500 ms, `cubic-bezier(.2,.8,.2,1)` | CSS |
| Scroll | Manifesto words | opacity 0.16→1 in order, position-driven | 250 ms linear per word | rendered + CSS |
| Scroll | Marquee track | drift 0.8 px/frame + 0.45× velocity, skew ±8° | per-frame | script literal |
| Scroll | Stage mark | re-pose/rotate per section, position-driven | per-frame; exact poses not recorded | script literal |
| Pointer move | Hero letters | scaleY Gaussian stretch to ~1.16×, lerp 0.12 | per-frame | script literal |
| Pointer move | Cursor ring | trails dot, lerp 0.18; state resizes | 350 ms resize | rendered + CSS |
| Hover | Creed cards | tilt ≤22°/18°, glare follows | 250 ms ease-out; glare fade 400 ms | rendered + CSS |
| Hover | Service rows | direction-aware salmon fill, name +18 px | fill 450 ms, name 500 ms | rendered + CSS |
| Hover | Magnetic buttons | 0.32× pointer offset; spring back overshoot | 150 ms track, 700 ms return | script literal |
| Interval | Creed word reel | translateY one word, loop of 5 | every 1700 ms, move 800 ms in-out | rendered + script |
| Click | Theme button | theme cycle, colour cross-fade, stage impulse | 600 ms | rendered + CSS |
| Click | Menu button | overlay clip wipe; links rise staggered | 750 ms wipe; 800 ms rise, 60 ms stagger | rendered + CSS |
| Menu hover | Geo line art | band lights, dash zap, nodes 1.7× | zap 900 ms; dash draw 1300 ms | rendered + CSS |
| Menu click | Link word | per-letter jump, 32 ms stagger; tap ping | 550 ms jump; 700 ms ping; navigate at 1250 ms | CSS + script |
| Enter viewport | Reveal elements | opacity + rise 34 px, once, 70 ms stagger | 700 / 800 ms | rendered + CSS |
| Anchor click | Page glide | eased scroll to section | 900 ms ease-out-quart | script literal |
| Interval | Footer clock | HH:MM:SS update | every 1000 ms | script literal |

Anything not listed — exact WebGL geometry, per-section stage poses, award-badge behaviour — is not recorded; approximate it in the spirit above rather than inventing precise values.

## Responsive

- At or below 1100 px: creed cards become a horizontal snap-scroll row (five columns of at least 230 px, snap centre, scrollbar hidden, bleeding to the gutters); service rows reflow to `40px 1fr 40px` with the description under the name; footer columns become two; local/intro grids stack to one column.
- At or below 900 px: multi-column text blocks stack; headline max-widths release.
- At or below 760 px: rail, nav CTA, and hero coordinates hide; hero foot becomes two columns with the blurb right-aligned; hero word sizes to `min(82vw, 80svh)`; hero tag shrinks to 14 px with 0.14em spacing; menu links `clamp(56px, 11vh, 120px)`; marquee type `clamp(66px, 21vw, 150px)` with wider gaps; manifesto `clamp(44px, 13.5vw, 72px)` and its words are fully lit (no scrub dimming on small screens).
- Short landscape viewports (max-height 560 px): hero word capped by height so the foot row never collides.
- Hover-only effects (cursor, card tilt, service fill, magnetic buttons) are disabled on touch; the hero stretch follows touch drag or its idle sweep instead.

## What does not exist

- No portfolio/work grid, case studies, client logos, testimonials, pricing tables, blog, or FAQ on this homepage.
- No contact form on the homepage (contact lives on its own placeholder page); the only conversion actions are `Let's talk`, `Let's connect →`, email, and phone.
- No photographs anywhere: the visual system is type, line geometry, the travelling mark, grain, and colour.
- No cookie banner, popup, chat bubble, or sticky bottom bar. No autoplay audio or video.

## Build

- Single HTML file with embedded CSS and JS is acceptable; a small framework is fine if the output is one page. Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), real buttons for theme/menu, `aria-expanded` on the menu button, `aria-label` on icon-only controls, and visible focus states mirroring hover states (menu links, rail dots, service rows).
- Implement the stage with a 2D canvas line constellation if WebGL is too heavy, but keep: fixed position, fade-in, per-section re-posing driven by scroll position, theme-aware colours, and impulse kicks on theme change (strong), menu choice (medium), and service-row entry (small). Pause rendering when the tab is hidden.
- Split the hero word and menu words into per-letter spans in JS; split the manifesto into per-word spans in JS. Keep the original text accessible via `aria-label` on the containers.
- Persist theme choice in local storage and loader-seen state in session storage. Guard both in try/catch.
- Placeholder boxes: dashed hairline border, mono label centred, themed translucent fill. Labels used: `MARK`, `GEO MARK`, `AWARD BADGE`, `EMBER INK WORDMARK`.

## Verify

- Loader: first visit counts 000→100 in about 1300 ms and wipes up; reload in the same session skips it; reduced-motion and no-JS show content immediately.
- Themes: cycling Ink → Bone → Salmon re-skins page and stage with a 600 ms cross-fade, persists after reload, active dot is enlarged.
- Menu: opens with the clip wipe, links rise staggered, hover dims siblings and lights the matching geo band, Escape closes, choosing a link jumps its letters then navigates after about 1250 ms, choosing Main Page glides to top.
- Hero: letters stretch toward the pointer (or finger / idle sweep on touch), tag punches through the word after load, title parallaxes, foot row fades in.
- Scroll: progress bar tracks fraction, nav hides/shows, rail dot follows section, manifesto words light in order and un-light in reverse, marquee drifts, whips, reverses, and skews with velocity, reveals fire once only.
- Creed reel advances every 1700 ms; cards tilt with glare; service fills enter/exit from the correct edge and never trigger from touch; cursor states match hover targets; footer clock ticks each second.
- Responsive checks at 1440×900 and 390×844: no horizontal overflow, hero word fits, cards snap-scroll on small screens, rail/CTA/coordinates hidden at 760 px and below, manifesto fully lit on mobile.
- No external requests except fonts you choose to embed; no placeholder text other than the labelled boxes; all emails/links use `.example`.
