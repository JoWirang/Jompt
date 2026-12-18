# Camber Design House — Creative Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial creative-studio portfolios exactly as observed: huge elegant serif, pale grey canvas, black text, full-width project blocks.

## Goal
Build a 1:1 replica of the Camber Design House site (fictional independent design-driven creative house, camberdesignhouse.example): the homepage and an About view, in one self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`, no third-party widgets).

## Rules
- Copy text verbatim from the specification. Keep the misspelling "instagam" [sic].
- Colours: very pale grey background, black text, white panels; colourful project imagery (a gold pencil, a pink bottle, a dark car) as CSS gradient placeholders. No other accent.
- Type: a very large elegant serif for the logo and hero, regular and italic serif for the intro sentence, small plain sans-serif for nav and captions. Generic stacks only.
- Outline-oval labels "New!" and "Fresh!".
- A vertical live clock strip on the right edge shows two cities, "BA" (GMT -3) and "MAD" (GMT+1), in hour:minute AM/PM, ticking every minute. It is always visible (no in/out loop).
- The instagram marquee row exists; its motion was not verified in the browser (CSS shows 21s linear per loop, paused on hover). Build it as a repeating line with a slow loop that pauses on hover, stopped under reduced motion.
- No cookie banner. The footer shows a small captcha error line as observed text.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Camber Design House®". Site type: creative studio / creative house. English. Observed 29 Nov 2026 on desktop (two loads, full scroll, two hovers, About page, final reload).

## §2 Header
One row: "Work" / "About" / "Jobs" / "Contact" and the logo "Camber Design House®". Hovering "About" shows an underline (no motion).

## §3 Hero
Very large serif "Camber Design House®". Intro: "Camber Design House is an independent design-driven creative house that combines craft, storytelling and technology to create work for global brands." Featured project: "The Open Guild for Creativity. Emotion Meets Design —" / "Visual & Motion Toolkit" / "cgi / art direction / system" / "New!". Right-edge vertical clock strip, e.g. "BA 02:55PM — MAD 06:55PM ✳".

## §4 Project List
Full-width blocks, each with client title, work title and type label:
1. "Northwind. Teams —" / "Connecting Communities" / "branding / motion graphics / system"
2. "Lumea Skin & Lumea Beauty. —" / "Summer Campaign" / "cgi / motion graphics / campaign"
3. "Halberd Payments. —" / "Commerce Campaign 2025" / "cgi / live action / campaign" / "Fresh!"
4. "Northwind 365 —" / "Brand Refresh 2024" / "branding / motion graphics / system"
5. "Stackline. AI Powered, Human Driven —" / "Brand & Product Video" / "cgi / motion graphics / art direction"
— marquee row: "Check out our latest news on instagam → camberdesignhouse.example" repeated across the screen —
6. "Vantor. More of everything—" / "Demo video" / "cgi / art direction / branding" / "Fresh!"
7. "AURA. Whisper me a secret —" / "Teaser video" / "cgi / art direction / animation"
8. "Orbitly. Developer Groups —" / "Branding & Motion Toolkit" / "illustration / art direction / animation"
Project hover reveals "See the full project!" (not tested; CSS fades it in over 0.5s).

## §5 Footer
"2026 Camber Design House®" / "Back to top ↑" / "Instagram" / "Vimeo" / "Behance" / "LinkedIn". Small line below: "ERROR for site owner:" / "Invalid site key" / "Protected by captcha" / "Privacy - Terms".

## §6 About View
Same header. "We’re a creative house dedicated to building bold ideas through craft and storytelling — a team of directors, producers, designers, 3D artists and animators who love crafting brands, campaigns, products and experiences." / "BA: Buenos Aires (GMT -3)" / "MAD: Madrid (GMT+1)" / "New business" / "hello@camberdesignhouse.example". Disciplines: "Creative Direction", "Design Direction", "Animation Direction", "Live Action Direction", "Copywriting", "Creative Technology", "Production Management", "Managing Direction", "Animation & Design", "Production & Post", "Production". Roles: "Executive Producer", "Managing Director", "Design Director", "Head of 3D", "Managing Producer", "Senior Producer", "Producer", "Creative Director", "Head of Design", "Senior Art Director", "3D Artist & Designer". Skills: "Production Skills", "Creative Direction", "Global-team mindset". Opened via "About"; "Work" or the logo returns home.

## §8A Motion Table
| No. | Trigger | Element | Motion | Status | Duration |
| --- | --- | --- | --- | --- | --- |
| 1 | Load | Hero | Faded when returning from About, full after reload | Not verified (load difference) | not recorded |
| 2 | Time | Right clock strip | BA 02:55 → 02:57 → 03:00PM, MAD 06:55 → 06:57 → 07:00PM | Verified | 1-minute tick |
| 3 | Time | Instagram marquee | Repeating line | Not verified | not recorded (CSS: 21s linear) |
| 4 | Hover | "About" | Underline appears | Not verified | instant |
| 5 | Hover | Project image | "See the full project!" | Not tested | not recorded (CSS: 0.5s) |

## Responsive
Only desktop was observed. Fallback: project blocks and About lists stack to one column under 900px; the clock strip hides on phones.

## What Does Not Exist
No cookie banner or privacy panel, no forms, no login, no clock in/out loop, no faded-hero state in the build.

## Build
One `index.html`: header, hero, live clock strip, eight project blocks with the marquee row after the fifth, footer with the captcha error line, and an About view.

## Verify
- All copy verbatim, including "instagam".
- Clock ticks every minute in both zones; About view opens and returns; no external requests, no widgets, no `<video>`.
