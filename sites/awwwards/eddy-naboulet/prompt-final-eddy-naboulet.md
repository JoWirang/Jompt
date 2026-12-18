# Final Prompt — 1:1 Replica of Lina Bergstrom North

Rebuild the Lina Bergstrom North website so it is EXACTLY 1:1 with the observed design: appearance, text, numbers, colours, layout, components, animation and behaviour — without adding, changing or "fixing" anything. Build ONLY from the specification below. Copy text verbatim. Do not change numbers or dates. Do not add any section, page, text, button, form, popup, cookie banner, newsletter or decoration that is not in the specification. Video, moving images, WebGL and 3D canvases are replaced by labelled panels plus CSS animation, NOT a video tag. Technology: HTML + CSS + JS, no video tag. Do not write three-letter currency codes in the build. Use only the generic brand `Lina Bergstrom North`, the domain `linabergstromnorth.example` and the email `hello@linabergstromnorth.example`. Photographs are never reproduced: use mockup or generated particle/placeholder panels that keep the composition (size, position, colour mood, general subject).

## 1. Identity

- Site name: Lina Bergstrom North
- URL: https://linabergstromnorth.example
- Site type: personal portfolio of a senior front-end developer, presented as a retro operating system.
- Observation date: 27 Nov 2026, desktop viewport 1919×998. The homepage was opened and reloaded once; /pricing, /about, /blog, /contact and /careers were opened in separate tabs. The only key press used was Enter to pass the site's own boot prompt.

## 2. Site Map

The homepage is one fixed retro-OS viewport (not scrolled). /about redirects (client side) to /profile. /contact loads. /pricing, /blog and /careers show the same custom shooter 404.

| Page | Path | Observation status |
|---|---|---|
| Homepage | / | Loaded, no redirect |
| About | /about | Client-side redirect to /profile |
| Profile | /profile | Loaded (tab title "Profile · Lina Bergstrom North, senior front-end developer") |
| Contact | /contact | Loaded (title "Contact — Lina Bergstrom North") |
| Pricing | /pricing | Shooter 404 ("File not found — Lina Bergstrom North") |
| Blog | /blog | Shooter 404 (identical, footer "ls: ~/desktop/blog: not found") |
| Careers | /careers | Shooter 404 (identical, footer "ls: ~/desktop/careers: not found") |

- NO cookie dialog on any page. NO prices or money figures on any page. NO award badge on the site itself.
- The boot screen appears on first load and again after a reload; pressing Enter enters the site.

## 3. Colour Palette

- Background: dark olive-brown (#3A3423 estimated)
- Text: warm cream (#F2E8C9 estimated)
- Accent: amber-orange (#E8821E estimated); red-orange emphasis (#D94F1E estimated)
- Black for the initial boot screen and dark text on light panels.
- Measured tokens (terminal inspection): --papier #14100A, --creme #FFE2B0, --encre #FFA02E, --braise #E0501E, --rouille #8C2A18, --grid #3A2A14.

## 4. Typography

- Body and labels: small monospace (system monospace; measured face DotGothic16).
- Headings and names: pixelated blackletter display face (measured face Jacquard 12; the replica may use a heavy pixel-style serif as an approximation).
- Small orange capitals for labels such as "SENIOR FRONT-END DEVELOPER".

## 5. General Layout

- Homepage: one fixed 1919×998 viewport, not scrolled; thin top menu bar; a giant name and a particle portrait in the centre; four desktop corners (Projects, Experience, Profile, Contact) as buttons.
- /profile: a long page with slow, lerped scrolling; breadcrumb "~/desktop / profil.sys" and "ESC — back to desktop" at the top right.
- /contact: dimmed desktop behind two open windows (form and shortcuts).

## 6. Section Order per Page

- Homepage: boot screen → top menu bar → hero (name + particle portrait) + four desktop corners.
- About (content of /profile): hero "08 / PROFIL.SYS" → "TODAY" / "MY BACKGROUND" → "The four hats I wear" → "HOW I WORK" → typewriter closing line.
- Contact: breadcrumb → window "contact.app — new message" + window "shortcuts…".
- 404: "ERROR 404 · SECTOR NOT FOUND" → game HUD → particle portrait + ship → footer "ls: ~/desktop/pricing: not found".

## 7. Per-Section Spec

### Homepage — boot screen
- A black screen, then a dark olive-brown boot screen: "Lina Bergstrom North OS © MMXXVI", "Lina Bergstrom North — Lina Bergstrom North", "PRESS ANY KEY TO ENTER" with a blinking block cursor, "S Sound [ OFF ]", "loading kernel…", "mounting volumes…", a progress bar and a segmented block bar, "LOADING" with a rising percentage, and "design memory" and "engineering memory" counters counting up (seen at low values, then 15 years and 10 years). Static lines: "10 years of designing", "6 years of engineering", "2 worlds connected". The boot takes a few seconds; the exact duration was not timed. Pressing Enter enters the site.

### Homepage — top menu bar
- Dark with a thin orange line and small orange monospace type: a pixelated blackletter "EN" logo on the left, then "[ File ]", "[ Extras ]", "[ System ]", "[ EN ]" (labelled "Langue / Language"), and on the right "● available" and a live clock "Fri 27 · 05:38" that ticks forward. The menus were NOT clicked.

### Homepage — hero
- A giant cream pixelated-blackletter name "Lina Bergstrom North", with "SENIOR FRONT-END DEVELOPER" in small orange capitals above it. Around the name: a large portrait of a bearded man in a red/orange shirt with the right hand raised in a wave, rendered as thousands of orange and cream dots/particles, with a small photographic face patch inside the particle portrait (a labelled placeholder panel in the replica). NO separate hero heading, subheading or CTA button beyond this.

### Homepage — four desktop corners (all buttons, NOT clicked)
- Top left "01 / projets.vol / Projects"; top right "02 / parcours.log / Experience"; bottom left "03 / profil.sys / Profile"; bottom right "04 / contact.app / Contact".
- Hover (tested by hovering only): the hovered label turns cream, its number turns red and an orange pill "ENTER ▸" appears under it; the same behaviour is seen on Projects and Experience.

### Homepage — sleep/wake
- When the tab stays hidden, the browser-tab title becomes "▮ sleeping — Lina Bergstrom North" and the portrait particles scatter into a loose cloud. Moving the mouse over the tab wakes it (title back to "Lina Bergstrom North — Senior front-end developer · React, TypeScript, WebGL") and the particles re-form the portrait within a few seconds; exact duration not timed.

### About (/profile) — hero
- Label "08 / PROFIL.SYS", H1 "Trained as a designer, building front-ends for ten years" — the heading is made of orange particles that start scattered and merge into readable text as the page settles or scrolls.

### About (/profile) — "TODAY" / "MY BACKGROUND"
- Two columns of text, summarised: a senior front-end developer freelancing since 2020, currently on the front end of a SaaS lab product and an online print editor, joining teams or building whole interfaces through to production; after five years as a graphic designer, joined a coding school, started with C and graphics programming using OpenCL and OpenGL, moved to the web and then React over three agency years, and now uses React, TypeScript and WebGL on the web and SwiftUI on iOS.

### About (/profile) — "The four hats I wear"
- A row of four halftone/particle portraits in different guises (with a laptop; with a paintbrush and a book; in a hoodie with a laptop; in a turtleneck with a mug — labelled placeholder panels), then a pinned horizontal sequence: each hat is a full-screen panel with a nearly empty transition frame between them:
  - "Front-end developer" — tags REACT, TYPESCRIPT, KEYCLOAK, STORYBOOK, E2E. Summary: at a biotech software lab, led front-end work alongside biologists, built the app in React and TypeScript, handled authentication and E2E tests in CI.
  - "Interface designer" — tags UI DESIGN, INFORMATION ARCHITECTURE, DESIGN SYSTEMS, PROTOTYPING. Summary: designs interfaces together with their logic, organises information, defines components and plans state and interactions before code.
  - "Creative developer" — tags THREE.JS, WEBGL, GLSL, GSAP. Summary: creative development for studios and brands, including interactive WebGL experiences.
  - "Product maker" — tags IOS APPS, FROM IDEA TO APP STORE. Summary: builds iOS products end to end, from a concrete problem through scope, design and SwiftUI development to business model, in-app purchases, localisation, store optimisation and publishing.

### About (/profile) — "HOW I WORK" — "AI moves forward. I steer."
- A section labelled "AI speeds things up. I set the direction." A pinned 3D wireframe scene — an orange isometric grid board with white/orange faceted shapes, gates and changing labels such as "Lina Bergstrom North", "I DEFINE THE PROBLEM", "I REVIEW, I DECIDE", "THE AGENTS — EXPLORE, CODE, TEST", "BOUNDED ACTION RUNS ON ITS OWN", "JOURNAL — EVERY ACTION LOGGED", "SEPARATE WORKER", "ONE CREDENTIAL PER DOMAIN" — animating through phases while scrolling, with a three-step progress indicator and scene buttons "The method", "The agents", "The guardrails" (NOT clicked). Three scenes:
  - "01 BUILD AND REVIEW — I define the scope. I review." Tags: CODING ASSISTANTS, SKILLS & HOOKS, MULTI-AGENT PR REVIEW, ISSUE TRACKER. Summary: uses coding assistants with skills and hooks, sets the scope, reviews every change and merges only after checks pass, with multi-agent reviews on pull requests and specs in the issue tracker.
  - "02 OBSERVE AND PROPOSE — Evidence. Choices." Tags: 8 PROFILES, ROADMAP · CODE HOST · DOCS · ERRORS · ANALYTICS, SELF-HOSTED. Summary: a self-hosted agent system links the roadmap, code host, docs, error tracking, usage data, app store and infrastructure; eight agents gather evidence, detect incidents and opportunities, and submit attributed proposals that are weighed and prioritised by hand.
  - "03 EXECUTE WITHIN LIMITS — Two paths." Tags: EXPLICIT APPROVAL, ONE CREDENTIAL PER DOMAIN, SEPARATE WORKER, ACTION LOG. Summary: bounded, repetitive, reversible tasks run on their own while sensitive actions wait for explicit approval; each agent only reaches what it needs with one credential per domain, execution is separate from reasoning, every action is logged, and direction, judgement and responsibility stay with the person.

### About (/profile) — closing
- A typewriter-style line that finishes typing as "A project to design, build or improve?" (done within a 5-second wait; exact typing duration not timed), next to an orange button "Let's talk about your project" (NOT clicked). The page ends there; NO footer links are visible. No prices.

### Contact
- Title "Contact — Lina Bergstrom North", breadcrumb "~/desktop / contact.app", "ESC — close window" at the top right (NOT clicked). The desktop sits dimmed behind two open windows.
- Main window "contact.app — new message": "TO hello@linabergstromnorth.example", "Availability to be confirmed together · updated 17 September 2026"; field "FROM" with placeholder "hello@linabergstromnorth.example"; "SUBJECT" with placeholder "Front-end project / Product / Collaboration"; dropdown "PROJECT" "Type (optional)"; dropdown "TIMELINE" "Timing (optional)"; message area with placeholder "Hi Lina Bergstrom North, We're working on… Our needs, team and timeline…"; an "Anti-bot verification" area; a full-width orange button "▸ SEND MESSAGE" (nothing typed or sent — the form is display only, the button is non-functional).
- Small window "shortcuts…": "LinkedIn /in/linabergstromnorth", "GitHub github.com/linabergstromnorth" (generic placeholders, not links to real profiles), "PDF résumé print / save" (NOT clicked). No prices.

### 404 game (used by /pricing, /blog, /careers)
- Browser title "File not found — Lina Bergstrom North". "ERROR 404 · SECTOR NOT FOUND", H1 "This page has disappeared.", footer "ls: ~/desktop/pricing: not found" plus a link "Desktop ↗" (NOT clicked).
- Game HUD: "WAVE 01 / 03", three pixel hearts, "SCORE 000000", "Record 000000", "×1 · Combo", "D Double · S Shield · B Bomb", "0 / 6 enemies defeated", "SHOTS 000".
- Instructions (accessible text is truncated): "Survive three waves, disable the two 4 turrets, then destroy my portrait. You have three lives. Coll…" — do NOT invent the rest.
- Controls shown: "↑ ↓ ← → or ZQSD / WASD · space to fire" and "Drag in any direction to fly and fire."
- Centre: the portrait assembles as an orange/cream particle cloud above an orange pixel-art ship, with "Loading portrait…" under it; after a 5-second wait it still says "Loading portrait…" and the "Play" button and ship controls (up/left/Fire/right/down) stay disabled, so the game cannot be started from what was observed — the replica uses a static labelled game page with non-functional buttons.
- /blog: footer "ls: ~/desktop/blog: not found"; the particle portrait has not appeared (only "Loading portrait…" and the ship). /careers: footer "ls: ~/desktop/careers: not found"; the portrait is still loading and "Play" is disabled. NO pricing/blog/careers content.

## 8. Components & Interactions

- Boot screen: percentage + memory counters + blinking cursor; Enter enters the site (the Enter key works in the replica).
- Live clock in the top bar (JS, every second).
- Corner hover: cream label + red number + orange "ENTER ▸" pill.
- Sleep/wake: when the tab is hidden the tab title changes and the particles scatter; when visible again they re-form (JS visibilitychange).
- /profile: particle H1 merging on load/scroll; lerped scrolling (CSS smooth scrolling); pinned horizontal sequence of four hats; wireframe scene label changes per scroll phase; closing typewriter.
- Contact form: display only, non-functional button. 404 game: static labelled, non-functional buttons.

### 8A. Motion table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Boot LOADING % + progress bar + memory counters | Page load | Dark olive-brown boot screen with a rising percentage, a progress bar and a segmented block bar; "design memory" and "engineering memory" counters count up (low values, then 15 years and 10 years) | 0.78s cubic-bezier(.2,.9,.3,1.15) tube-on + 0.44s ease-in tube-off; percentage driven by JS, total duration not recorded | Verified |
| 2 | Blinking block cursor at the boot prompt | Page load | "PRESS ANY KEY TO ENTER" with a blinking block cursor | 1.1s steps(2,end) infinite blink (block 8×14px) | Verified |
| 3 | Hero particle portrait | Page load | Portrait rendered as thousands of orange and cream dots with a small photographic face patch | not recorded | Verified |
| 4 | "ENTER ▸" pill hover on the four corners | Hover | Hovered label turns cream, its number red, an orange "ENTER ▸" pill appears under it; seen on Projects and Experience | 0.1s steps(2,end) label colour + 0.16s steps(3,end) pill slide | Verified |
| 5 | Live top-bar clock | Page load (continuous) | "Fri 27 · 05:38" ticks forward during the visit | every second | Verified |
| 6 | Sleep/wake: particles scatter then re-form | Tab hidden then visible | Tab title "▮ sleeping — Lina Bergstrom North", particles scatter into a loose cloud; with the mouse over the tab they re-form the portrait (within a few seconds) | exact duration not timed | Verified |
| 7 | /profile H1 merges from particles | Page load / scroll | The H1 is made of orange particles that start scattered and merge into readable text as the page settles/scrolls | not recorded | Verified |
| 8 | Slow, lerped scrolling on /profile | Scroll | Each wheel step advances the page only a little; Page Down moves in full-screen steps | not recorded | Verified |
| 9 | "The four hats" pinned horizontal sequence | Scroll | Row of 4 halftone/particle portraits, then a pinned horizontal sequence: each hat is a full-screen panel with a nearly empty transition frame between | not recorded | Verified |
| 10 | "HOW I WORK" wireframe scene animates per phase | Scroll | Orange isometric grid board + white/orange faceted shapes + changing labels + three-step progress indicator | 0.55s cubic-bezier(.2,1.45,.4,1) panel title + 0.4s cubic-bezier(.2,1.6,.4,1) proof scale | Verified |
| 11 | Typewriter closing line | Scroll to the bottom | Finishes typing "A project to design, build or improve?" (within a 5 s wait) | exact typing duration not timed | Verified |
| 12 | Playable 404 shooter | Page load of /pricing /blog /careers | "Play" and ship controls stay disabled; portrait still "Loading portrait…" after 5 s — the game cannot be started from what was observed | not recorded | NOT verified |
| 13 | Autoplay video | Page load | NO video observed on any page | 1 video tag in the raw HTML (a project-detail gallery, muted + loop + inline, no autoplay, plays on request) | Does not exist |

## Measured CSS Values (terminal inspection)

- Source: the live site, checked from the terminal on 27 Nov 2026: homepage 303,419 bytes, 2 CSS files, 110,709 characters in total plus one inline style block of 630 characters.
- Fonts: "Jacquard 12" (blackletter display) + DotGothic16 (monospace).
- Colour tokens: --papier #14100A, --creme #FFE2B0, --encre #FFA02E, --braise #E0501E, --rouille #8C2A18, --grid #3A2A14.
- Main element: no form/prompt box; the main element is the retro-OS desktop (top menu bar, four desktop corners, windows).
- Durations and easings: boot tube-on 0.78s cubic-bezier(.2,.9,.3,1.15); tube-off 0.44s ease-in; boot block cursor 1.1s steps(2,end) infinite; "available" indicator / boot text blink 1.2s / 2s steps(2,end) infinite; boot element pop 0.18s steps(3,end); AI nudge 1.2s step-end infinite; corner hover 0.1s colour / 0.16s slide with steps(2,end) / steps(3,end); menu bar buttons 0.16s opacity / 0.18s translate steps(3,end); AI diagram 0.55s title / 0.4s proof scale cubic-bezier(.2,1.45,.4,1) / cubic-bezier(.2,1.6,.4,1); window buttons 0.1s ease-out.
- Layout: breakpoints width ≤ 767px / 720px / 600px / 540px / 500px and width ≥ 1001px; the homepage H1 is screen-reader only (the hero name is rendered by particles/WebGL); most common radius 50%; `prefers-reduced-motion: reduce` present.
- Not observed: particle scatter/merge on sleep/wake (WebGL/JS, no CSS values); lerped scrolling (smooth-scroll JS); typewriter typing duration; the four-hats sequence and wireframe scene beyond the diagram values above (scroll-driven JS).

## 9. Flows

- Load → boot screen → press Enter → fixed desktop → hover the four corners (non-functional in the replica) → /profile (long scroll) → /contact (form) → /pricing, /blog, /careers = 404 game.

## 10. Responsive

- Not observed beyond the 1919×998 desktop viewport. The replica uses the desktop layout; on small screens the panels stack vertically.

## 11. What Does Not Exist

- NO cookie dialog, NO prices, NO video, NO autoplay carousel, NO footer links on /profile, NO real content on /pricing /blog /careers (only the 404 game), NO award badge on the site.

## 12. Still Uncertain

- The exact boot duration (a few seconds); the particle re-form duration on wake; the typewriter typing duration (done within 5 s); the 404 game cannot be started (Play disabled, portrait "Loading portrait…").
- /about redirects client side to /profile — about is built from the /profile content.
- The 404 footer varies per path (pricing / blog / careers) — the replica uses the pricing variant.
