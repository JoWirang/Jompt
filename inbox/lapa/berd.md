---
title: Pippa — Less Typing, More Making
sourceUrl: https://berd.xyz
siteType: Tech & SaaS
author: tole
tags: playful, desktop-app, ai-agents, canvas, marquee
---
# Pippa — Less Typing, More Making

## Role
You are a front-end builder recreating a single playful desktop-app homepage as a faithful structural replica with entirely fictional branding and copy. The fictional product is **Pippa**, a weird, cheerful desktop workspace for making things with a small cast of AI helpers. Build one self-contained page: a minimal fixed chrome bar, a bouncy character-filled hero containing a working-looking miniature app window, four short feature panels, an examples marquee, a cast of six numbered helper cards, and an oversized playful footer. The tone is irreverent and tactile — rounded shapes, sticker-like characters, and plainspoken headlines — never corporate SaaS gloss.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, character name, and sentence with the invented equivalents below. In order, the visitor should grasp: this is a desktop app for building with helpers rather than chatting at one bot; the workspace is a customisable canvas; helpers have personalities and skills; chats, helpers, and model providers live in one owned place; models can be swapped per task; real-feeling example prompts exist; and six ready-made helpers can be adopted or remixed. The page ends with a download call to action and an open-source note. There is no pricing table, no signup form, and no account flow.

## Rules
- Use only the fictional brand, character names, and copy in this specification. Never copy a real brand, product, company, or person name into the build.
- Every link is a placeholder on an invented `.example` address, for example `https://pippa.example/download` and `https://pippa.example/privacy`. Email-style addresses, if needed, use the same invented domain.
- All artwork is a labelled placeholder box: a soft rounded rectangle in a palette colour with a small caption inside naming what would live there, such as `[Placeholder: round mascot character, front layer]`. Character placeholders may gently bob or drift where the motion table says so, because the movement is part of the design.
- Do not build any cookie banner, consent dialog, newsletter popup, toast, or chat widget, even as decoration.
- Keep the page a single scrolling document. The miniature app window in the hero is a visual replica with hover and pressed states only; it must not actually chat, save, or navigate anywhere real.

# Replica Specification

## §1 Palette and type
Measured colours (use these, and describe any other colour in words rather than inventing values):
- Page ground, warm pale grey-green: `#e4e4e0`
- Ink, near-black: `#050505`
- Deep panel black: `#0c0c0c`
- Paper white for cards and the app window: `#f5f5f5`
- Helper green accent: `#79c45c`
- Hot magenta accent: `#ff00a8`
- Warm orange accent: `#ff7f00`

Type is a friendly geometric-humanist sans throughout, with a matching monospace for eyebrows, card numbers, and small labels. Headlines are very large, bold, tightly leaded (about 0.9 line-height) with slightly negative letter-spacing; body copy is large and plainspoken with tight leading. Buttons and nav labels are small, bold, and uppercase. The fallback hero treatment uses a fluid headline size clamped between a large minimum and a very large maximum, with side padding of about 8vw.

## §2 Fixed chrome
A slim fixed header overlays the page: a small round bird-like mascot logo placeholder at the top-left (`[Placeholder: mascot logo]`, linking to the hero), and a pill-shaped uppercase download button at the top-right labelled "DOWNLOAD PIPPA", pointing at `https://pippa.example/download`. A small "Built by" credit with a wordmark placeholder sits fixed at the bottom-left. Chrome elements fade and recolour as sections pass beneath them, including a light-on-dark variant; the download pill recolours its background, border, and text together on hover.

## §3 Hero — bouncing cast and miniature app
The hero fills the first viewport on the pale ground, with a subtle club-like strobe pattern and glow behind everything. Rounded mascot and helper character placeholders are scattered at several depths — some large and cropped by the viewport edges in the foreground, some small in the back — gently bouncing and drifting so the scene feels alive. A small rotating karaoke-style ball placeholder spins continuously, and a bouncing hint arrow invites scrolling.

Centred in the hero is a large, detailed miniature of the desktop app window: traffic-light window dots, a top bar, and a sidebar with rows labelled Home, Helpers, Skills, Automations, Projects, Start a project, Chats, Start a chat, and Settings. The main pane shows a greeting, a composer box, a starter task list ("Connect a model provider", "Start a chat", "Create a project", "Build a helper", "Pin and unpin a helper"), and small floating widgets (a clock, a pin, a cube, a task card) that settle in with a springy overshoot. Beside or above the window, a typed headline appears character by character with a blinking caret: "Less typing, more making." A cheeky small button in the scene reads "DON'T CLICK HERE" and does nothing harmful — at most a playful wiggle.

## §4 Feature panels
Four stacked feature panels follow, each with an enormous two-line headline, one short paragraph, and a large labelled placeholder visual, alternating alignment as the page scrolls:
1. "Your canvas, / your rules" — customise the canvas, pin what matters, and link projects to the folders and repositories already in use.
2. "Build a crew, / not a chatbot" — assemble helpers with real personalities and the skills to back them up, not just a name on a chat window.
3. "Stop switching / tools" — bring chats, helpers, and providers into one place that is actually owned by the user.
4. "Not tied to / one model" — some tasks need the big brain and most do not; switch any time and stop paying for power that is not needed.
Each panel carries a large floating section number rendered as a canvas-like placeholder that drifts up and down continuously, the four numbers phase-shifted against each other. Headlines and paragraphs reveal on scroll with a long, soft rise-and-fade.

## §5 Examples marquee
A section titled "Built with Pippa" presents example prompts as cards on a continuously sliding horizontal track that loops seamlessly. Three fictional examples repeat to fill the loop: "Animate a logo" with a quoted prompt about a square body scaling up and eyes blinking; "Build a silly error page" with a quoted prompt about drawing in ink with avatars, an eraser, and undo; and "Create an interactive presentation" with a quoted prompt asking each slide to react as the story moves. Inside one card, a small presentation track cycles its slides; inside another, a checkerboard placeholder drifts slowly. The section title and the marquee itself reveal on scroll, the marquee slightly delayed behind the title.

## §6 Helper cast
An intro section, eyebrowed "Introducing Pippa Helpers", carries the headline "Give them a role / and watch them work" and a paragraph explaining that a helper is a specialist with matching skills and personality: use a ready-made one or build a custom one, call one in when a job needs it, or bring several to tackle a job from more than one angle.

Below, six numbered helper cards appear in a loose grid or wheel-like arrangement. Each card shows an eyebrow "PIPPA HELPER", a four-digit number, a portrait placeholder box, the helper's name, a one-sentence description, a "Good for:" line, and a "Vibes:" line:
- 0001 **Pip** — helps you work in the app and takes on the work you would rather hand off. Good for: showing the way, clearing your plate. Vibes: steady, familiar, always there.
- 0002 **Tinker** — knows when you need a helper, a skill, or something else entirely, then builds it. Good for: making what you need, in the app or out. Vibes: hands-on, resourceful.
- 0003 **Wildcard** — wild ideas and angles you would not find alone. Good for: shaking something loose. Vibes: unfiltered, a little feral.
- 0004 **Pushback** — the critical eye that makes things better; hand it a draft or add it to a chat. Good for: catching what "great idea" glosses over. Vibes: blunt, precise, no sugarcoating.
- 0005 **Choosey** — makes choices clearer without making them for you. Good for: getting off the fence. Vibes: deliberate, a little sceptical.
- 0006 **Echo** — helps you write without sounding like it helped you write, learning your style over time. Good for: not sounding like everyone else. Vibes: observant, a little uncanny.

## §7 Footer
The footer is a big playful sign-off: an enormous stacked headline "Never Be / Alone Again", a rotating circular badge placeholder, cycling word placeholders that swap on a stepped loop beside a "Click Me" prompt, and a typed quote line with a solid blinking caret. Small links read "Privacy Policy", "Website built in Pippa", and "Pippa is an open-source project", all pointing at `.example` placeholders. The footer chrome switches to its light variant while the footer is in view.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; no duration below is invented.

| Trigger | Element | Effect | Duration / easing (measured) |
|---|---|---|---|
| Load, looping | Rotating karaoke ball in hero | Continuous spin | 5000ms, linear, infinite |
| Load, looping | Scroll-hint arrow | Bounce | 1600ms, linear as rendered, infinite |
| Load, looping | Four floating section numbers | Gentle vertical float, phase-shifted | 4800ms, linear as rendered, infinite; delays 0ms, -1200ms, -2400ms, -3600ms |
| Load, looping | Examples track | Seamless horizontal slide | 42000ms, linear, infinite |
| Load, looping | Presentation track inside example card | Slide cycle | 5000ms, linear as rendered, infinite |
| Load, looping | Checkerboard placeholder | Slow drift | 16000ms, linear as rendered, infinite |
| Load, looping | Footer rotating badge | Continuous spin | 3000ms, linear, infinite |
| Load, looping | Footer cycling words | Stepped word swap | 2000ms, linear as rendered, infinite |
| Load, looping | Footer quote caret | Blink | 740ms, linear as rendered, infinite |
| Scroll into view | Feature headlines and paragraphs | Rise and fade in | Transform 950ms `cubic-bezier(0.16, 1, 0.3, 1)`; opacity 750ms ease |
| Scroll into view | Examples title | Rise and fade in | Transform 1000ms `cubic-bezier(0.16, 1, 0.3, 1)`; opacity 950ms ease |
| Scroll into view | Examples marquee | Rise and fade in, delayed | Transform 1000ms and opacity 950ms, both delayed 120ms |
| Load | Miniature app widgets, sidebar, composer | Fade/settle into place | Opacity 580ms ease |
| Load | Miniature app home pane | Fade in | Opacity 700ms ease |
| Hover | Sidebar nav rows in miniature app | Colour change | 250ms ease-in-out |
| Hover | Download pill and built-by credit | Background, border, and text recolour | 160ms ease |
| Scroll | Hero panel background | Colour wash change | Background-color 220ms ease |
| Pointer move | Custom cursor ring | Fade, grow, and shrink | Opacity 120ms ease; width and height 140ms ease |
| Load | Typed hero headline with caret | Typewriter reveal | Not recorded in rendered capture; stylesheet value exists but is not quoted here |
| Load | Bouncing hero characters | Physics-style bounce and drift | Not recorded as a single duration |
| Any | Mobile-viewport motion | Same effects at small width | Not recorded — not verified |

Reduced-motion preferences must disable or still the looping animations, the marquee, and the bouncing cast.

## Responsive
A measured breakpoint at 900px maximum width restructures the layout for small screens, with an additional short-viewport variant, and pointer-type queries separate fine-pointer behaviour (such as the custom cursor) from coarse-pointer behaviour. On narrow screens the fixed chrome stays, the miniature app window and character placeholders scale down and crop at the edges, feature panels stack with headlines still oversized, helper cards form a single column, and the examples marquee keeps sliding. Honest limits: the exact small-screen arrangement of the hero cast and miniature app was not verified in this pass, and no intermediate tablet layout was observed; keep those regions fluid rather than inventing precise positions.

## What does not exist
- No pricing, plans, checkout, or payment UI.
- No signup, login, or account form; the download button is the only conversion action.
- No blog, documentation, changelog, or support section on this page.
- No testimonials, logos row, statistics band, or FAQ.
- No cookie banner, consent dialog, newsletter popup, or chat widget.
- No real chat functionality inside the miniature app window.

## Build
Build a single self-contained page with semantic landmarks: fixed header, main with hero, feature, examples, and cast sections, and a footer. Use CSS custom properties for the seven palette colours, fluid type with clamp for the giant headlines, and placeholder boxes with captions for every character, portrait, badge, and visual. Implement the miniature app window with plain markup and hover states; implement reveals with an intersection observer adding a class that runs the measured transitions; implement loops with CSS keyframes at the measured durations; keep the marquee track duplicated for a seamless loop. Honour `prefers-reduced-motion` by stilling loops and reveals. All links point to `.example` placeholders.

## Verify
- The fictional brand and helper names appear everywhere; no real brand, company, product, or person name appears anywhere in the build.
- Every link uses an invented `.example` address, and every image-like region is a labelled placeholder box.
- Hero shows the bouncing cast, rotating ball, typed headline, and miniature app window with sidebar, starter tasks, and floating widgets.
- Four feature panels, the looping examples marquee, six numbered helper cards with "Good for" and "Vibes" lines, and the oversized footer all render in order.
- Looping animations run at the durations in the motion table, scroll reveals use the measured rise-and-fade, and reduced-motion stills the loops.
- At 900px and below the layout stacks without horizontal scrolling, and the fixed chrome remains usable.
- No cookie banner, popup, pricing, form, or real chat behaviour exists anywhere on the page.
