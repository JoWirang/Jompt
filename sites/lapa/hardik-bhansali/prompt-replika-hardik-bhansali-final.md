# Lina Bergstrom Nine — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic one-page portfolios: an intro gate, a glowing full-viewport canvas hero, section-snapped scrolling and a pinned dot navigation.

## Goal
Build a 1:1 replica of the Lina Bergstrom Nine portfolio (linabergstromnine.example), a fictional creative developer and designer. One long page, entered through a "CLICK ANYWHERE TO ENTER" gate. English copy, verbatim. Desktop observation only.

## Rules
- Copy text verbatim, including uppercase, apostrophes ("Lina Bergstrom Nine'S DREAMS") and spelling.
- Testimonials are audio buttons only: never write quote text. The buttons play nothing.
- Do not ask for camera access and do not build gesture tracking; show the instructions and the "INITIALIZING..." status only.
- No nav bar, menu or header logo beyond the pinned name; no CTA in the hero; no forms, cookie banner, social links or copyright.
- Colours are visual estimates: black #000000, warm off-white #F5F0E8, gold #C9A227, hero orange #FF7A00 and yellow #FFC400. No font names are known: uppercase sans display for headlines, sentence-case sans for body. Do not make weights extra-bold.
- The WebGL hero is approximated with a 2D canvas: an abstract orange/yellow glow with a large "2" motif.

---

# Replica Specification

## §1 Identity
- Lina Bergstrom Nine — creative developer and designer. Email hello@linabergstromnine.example. Award badges "PixelLaurels Site of the Day" and "SPOTLIGHT" are embedded in the hero.

## §2 Intro gate
- Black screen; "CLICK ANYWHERE TO ENTER" appears slowly, letter by letter from blur. A click anywhere enters; the hero then fades in.

## §3 Pinned chrome
- Top-left: "Lina Bergstrom Nine" with a small yellow intro box. Right edge: 9-dot navigation; the active dot is yellow; clicking a dot jumps to its section.

## §4 Hero
- Label "Lina Bergstrom Nine - CREATIVE DEVELOPER & DESIGNER".
- "Lina Bergstrom Nine is a designer, a digital experience designer who can lucid dream design concepts and bring them to life on a digital canvas. It's a super power to bend reality in today's time and age."
- Cycling headline: "THE WORLD WITNESSED THE BIRTH OF / a designer, and his power to bend reality with his craft."

## §5 Birth / Manifesto
- "The World Witnessed The Birth Of"; "14.03.2001"; "based in Āryāvarta (modern day India)"; "BORN IN THE AGE OF MACHINES (KAL-YUGA), TO SERVE THE WORLD WITH DIGITAL DESIGN."

## §6 Testimonials (audio buttons only)
- "MATEO RUIZ CALVO, CEO - PIXELLAURELS", "RAVI DEV MALHOTRA, DESIGN COLLEAGUE", "KUNAL SETHI, VICE PRESIDENT - SITEFORGE". Section title not recorded; do not add one.

## §7 Featured Projects
- Six cards, each with "View Project": "WTF - NIRAV KAPUR", "NOCODE SHADER", "THE GRID", "ACTRESS BELLA ASHFORD", "SKULL CRUSHER", "GOOFY DEV". Images not observed: gradient stand-ins with the project name.

## §8 Lucid Dreams
- "EXPERIENCE Lina Bergstrom Nine'S DREAMS"; "🖐 Left Hand: Orbit View"; "✊ Make a Fist → Take One Step Forward"; "🫴 Open Your Hand → Stop"; "Repeat the fist gesture to move forward step by step."; status "INITIALIZING..."; a large blank white experience panel and a webcam box reading "Unable to play media.".

## §9 Personal story and timeline
- "he never thought of being a designer" / "he was always destined to be one".
- "45 websites design PixelLaurels" / "Founded Lumora Studio".

## §10 Personal life
- "a peek into Lina Bergstrom Nine's personal life".
- Music: "Lina Bergstrom Nine doesn't listen to modern day music, he loves to hear Raam katha and Raam bhajan" — "HUMARE SAATH SHREE RAGHUNAATH", "AAYI GAYE RAGHUNANDAN", "BHAYE PRAGAT KRIPALA", "RAAMCHARITMANAS CHAUPAI".
- Games: "Lina Bergstrom Nine enjoys playing these games in his free time" — "DARK LEGEND MONKEY", "SUPER PLUMBER BROS.", "FATAL KOMBAT 1", "CONTRADICT".

## §11 Contact
- "hello@linabergstromnine.example" only.

## §8A Motion Table
| No | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Gate text blurs in letter by letter | auto | not recorded | verified |
| 2 | Hero fade-in after entry | click | within 5s, easing not recorded | verified |
| 3 | Hero glow drifts; headline cycles slowly | auto | not recorded | verified |
| 4 | Section-snapped scroll; chrome and dots pinned | scroll | not recorded | verified |
| 5 | Dot nav jump | click | not recorded | verified |
| 6 | Testimonial button hover | hover | no visible change | verified |
| 7 | Webcam gestures | gesture | not recorded | not observed |
| 8 | Smooth scroll reveals / parallax | scroll | claim only | not verified |

## Responsive
Only desktop was observed. Keep the layout fluid; stack project cards under 800px; hide the dot nav labels.

## What Does Not Exist
No nav bar or menu, no hero CTA, no testimonial quotes, no forms, popups, cookie banner, newsletter, language switcher, theme toggle, child pages, social links, address or copyright.

## Build
One self-contained `index.html`, inline CSS/JS, 2D canvas hero, no external requests. Under prefers-reduced-motion: no blur-in, no canvas animation (draw one static frame), no smooth scrolling.

## Verify
Gate works; nine dots track sections; testimonials have no quotes; no camera prompt; the page makes no network request.
