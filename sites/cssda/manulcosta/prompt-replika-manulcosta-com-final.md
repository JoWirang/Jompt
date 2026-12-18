# Freja Lind Craft — Design Systems Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp, white, type-led designer portfolios with a live "component playground", theme dots and numbered case studies.

## Goal
Build a 1:1 replica of the portfolio of Freja Lind Craft (frejalindcraft.example), a fictional lead product designer focused on design systems and AI. One `index.html`: the long home page plus a login-gate view (`#/login`) reached from "View full case →". English copy verbatim.

## Rules
- Copy text verbatim; the Halcyon project text is cut off mid-sentence and must stay cut.
- Colours: --bg #fafafa, --fg #000, --border #292929, --card-bg #f0f0f0, greys #9ca3af / #a1a1a1. Theme dots: black #000000, red #E85D3A, blue #5B6BF0, green, yellow, purple.
- Type: a geometric sans for display and body (generic stack). H1 clamp(42px,7vw,88px), bold, line-height .98, letter-spacing -0.03em; the second H1 line is outlined (hollow).
- Theme transition 180ms ease-out; playground radius 20px; pills 9999px.
- Theme dots, "AI theme" and "Pause motion" are static controls (theme switching was never tested). Never build a working sign-in.
- No cookie banner.

---

# Replica Specification

## §1 Identity
Freja Lind Craft — "LEAD PRODUCT DESIGNER · DESIGN SYSTEMS · AI". Based in Harrowmere.

## §2 Header
"FL Freja Lind Craft", "Work", "Experiences", "Approach", "Contact", six theme dots, black pill "AI theme", "Pause motion".

## §3 Component playground
"Component playground": input "Type here...", button "Button", card "Imagine a new theme" / "Make this portfolio feel like a retro arcade. Use a dark background, electric lime, a monospace face, sharp corners and a subtle grid." / "Try in AI theme ↗", card "This portfolio is a living design system." / "Try creating a theme with AI."

## §4 Hero
Label "LEAD PRODUCT DESIGNER · DESIGN SYSTEMS · AI"; H1 "I make complex products" / "make sense." (outline); paragraph "I work on the parts of a product most people never see: tokens, components, templates and the docs that explain them. When those are clear, teams build faster and AI stops guessing."

## §5 Stats
"20 years shaping digital products" / "5+ years focused on Design Systems" / "3 recent enterprise engagements".

## §6 SELECTED WORK
"Three recent projects." / "Novamind, Halcyon and Lexora. Some details stay vague because of NDAs, but the numbers are real."
- 01 "NOVAMIND 2026 AI-NATIVE WORKFLOWS" — "DESIGN SYSTEMS · DESIGN TOOL + CODE · TOOLING" — "Making the design tool match the code." — "Auditing component libraries against production, fixing what had drifted, and building a design-tool plugin and HTML playgrounds so the checks could be repeated." Tags "Component architecture", "Design–code alignment", "Library audits", "Playgrounds & plugins". Links "Read the approach", "View full case →".
- 02 "HALCYON · CHATLINE 2025–26 IOS + ANDROID" — "Getting a Design System ready for AI." — "Reorganising every template library, fixing iOS and Android against code and" (cut).
- 03 "LEXORA 2025 GLOBAL REBRAND" — "FOUNDATIONS · MULTIBRAND · GOVERNANCE" — "One rebrand, six product systems." — "Lexora's new brand had to reach six product systems at very different stages. I helped design the shared tokens and three ways to adopt them, so no team had to migrate all at once." Tags "Token architecture", "Design-tool Variables", "Component hierarchy", "Documentation".

## §7 Experiences
2026 Design System Consultant Novamind; 2025 Design System Consultant Halcyon; 2023 Lead Designer – Design System Mapwell; 2023 Senior Design System Designer Autora Connected; 2022 Senior Design System Designer Liftform.

## §8 HOW I WORK
"What I do on every project." / "A few habits that have held up across very different teams and systems."
01 / NAMING "Name things by what they're for." — "surface and on-surface still work after a rebrand. purple-500 doesn't. Names are cheap to get right early and expensive to fix later."
02 / STRUCTURE "Make it obvious where things belong." — "Foundation, component, pattern or template. If a team can't tell which one they're looking at, they'll end up building their own."
03 / ADOPTION "Give teams more than one way in." — "At Lexora, some products could take the full Toolkit and some could only update their colours. Both counted as progress."
04 / ACCESSIBILITY "Put accessibility in the tokens." — "When contrast pairs are defined at the token level, a lot of accessibility problems never get built in the first place."
05 / CODE "Check production before changing the design tool." — "I look at how a component really behaves before I touch the design file. Often it's the design tool that's out of date."
06 / AI "Write docs an AI can follow." — "At Chatline, the same prompts gave much better results once the docs said when to use a component and when not to. People benefit too."

## §9 Closing + contact
"More and more, the Design System is what AI builds with. So it has to be written clearly enough for a model to follow, and reviewed by people who know what good looks like." Then "Working on a Design System?", "ProfileNet ↗", "Email ↗", "Freja Lind Craft", "Based in Harrowmere. Open to senior and lead work."

## §10 Login gate view
"PROTECTED AREA", "Enter password", "This portfolio is private. If you reached this page by mistake, the public visuals live at /case-visuals.", label "PASSWORD", button "Sign in" (inert).

## §8A Motion Table
| # | Motion | Trigger | Value | Status |
|---|---|---|---|---|
| 1 | Playground content changes | scroll | not recorded | unverified |
| 2 | "Work" hover | hover | none visible | unverified |
| 3 | Playground "Button" hover | hover | pointer only | unverified |
| 4 | Section reveal | scroll | not recorded | unverified |
| 5 | Theme dots / AI theme | click | 180ms ease-out (CSS) | unverified |

## Responsive
Only desktop observed. Below 768px stats and tags stack, header controls wrap.

## What Does Not Exist
Cookie banner, working theme switcher, working sign-in, case study content.

## Build
One `index.html`, inline CSS/JS, hash route `#/login`, subtle section reveal disabled under prefers-reduced-motion and by "Pause motion".

## Verify
- H1 second line is hollow; three projects numbered 01–03 with verbatim copy.
- Six numbered habits; login view has no working submit.
- No external requests or media tags.
