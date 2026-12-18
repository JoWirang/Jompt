# Tomasz Novak Group — Creative Web-Design Studio One-Pager (1:1 Replica Prompt)

## Role
Rebuild the Tomasz Novak Group studio site (recorded as https://tomasznovakgroup.example, observed 26 Nov 2026) as an exact 1:1 replica: look, copy, numbers, colours, layout, components, motion and behaviour, without adding, changing or "improving" anything.

## Goal
One self-contained `index.html`: a long single page for a creative web-design studio that builds custom sites on the PageCraft builder — black hero with a 3D doll-face avatar and lime sparkles, ABOUT list, SELECTED work list with cursor-following previews, process, contact form, TEAM, GLOBAL, footer CTA and footer.

## Rules
- Copy text verbatim: no paraphrasing, shortening, case, punctuation, typo or number changes.
- Do not add sections, pages, buttons, forms, popups or a cookie banner that are not specified. Do not change the interaction model. If unsure, choose the closest version, do not invent, and log it in the difference report.
- Hex values are visual estimates. Generic grotesque sans-serif stack only; named source fonts are not available.
- Imagery (avatar, project previews, team portraits) as CSS / inline SVG placeholders. No video, audio, iframes or network requests. No branded loader, no cookie banner, no prices.
- Required behaviours: hero subtext rotates between two variants; the `Catch me :)` pill runs away on hover; hovering a work row shows a floating preview that follows the cursor; the nav pill turns lavender on scroll; sections reveal on scroll.
- Respect `prefers-reduced-motion` (the source has none; add it for accessibility).

---

# Replica Specification

## §1 Identity
- Name: Tomasz Novak Group (wordmark `TNG.Studio`). Creative web-design studio building landing pages, corporate sites and e-commerce stores on PageCraft.
- Page title: `Tomasz Novak Group Creative Web-design Studio — TNG Studio Webdesign`.

## §2 Site map
Single live page. `/pricing`, `/about`, `/blog`, `/contact`, `/careers` all redirect to the homepage (no 404). Nav items About / Work / Team / Contact are in-page anchors. The first work item links to an external client site (not replicated).

## §3 Palette (visual estimates)
Black `#0D0D0D` (hero); lime `#C6F135` (`Catch me :)` pill, hero sparkles, load gradient; terminal accent `#EAFB56`); white `#FFFFFF` (sections, text on black); lavender `#DCD6F7` (nav pill tint on scroll); grey `#6B7280` (secondary). Terminal also lists `#1F1F1F`, `#787878`, `#242424`.

## §4 Typography
Large grotesque display for H1; regular sans-serif body. Exact weights unverified.

## §5 Header
Logo `TNG.Studio`; `About`, `Work`, `Team`, `Contact`; button `Discuss project`. The nav pill takes a lavender tint while scrolling.

## §6 Hero
Black background, 3D doll-face avatar, lime sparkles.
H1: `We are a creative web design team TNG.Studio.` + `We build landing pages, corporate websites, & e-commerce stores using PageCraft.`
Rotating subtext (two variants):
- `We create websites that set your business apart from the competition. Bold visuals, smooth UX, powerful motion, and SEO baked right in.`
- `…powerful engaging storytelling — everything you need to turn clicks into customers.`
Lime pill button `Catch me :)` — moves away when hovered.

## §7 ABOUT
`ABOUT` — `(01) Full-cycle website development on PageCraft`; `(02) Clean UI, smart UX — no fluff, just flow`; `(03) Custom visuals and motion design`; `(04) Responsive across all devices`; `(05) Remote-friendly, worldwide collabs welcome`.
Statement: `Each of our websites is a story, told through stylish visuals and interactivity.`

## §8 SELECTED
Work list (name / tag):
- `Tomasz Novak Group` / `Multipage Portfolio`
- `Hearth Prod` / `E-comm`
- `Makewell` / `Multipage Portfolio`
- `Fungi Field` / `Winner “Website of the year ‘22” by PageCraft` / `Landing Page`
- `Hush` / `Landing + E-comm`
- `Kestrel Bay Studios` / `Landing Page`
- `Ensemble Lune` / `Landing Page`
Hovering a row shows a floating project preview that follows the cursor.

## §9 Process
`That’s how we develop fully custom websites on PageCraft ⓘ from audience analysis to launch.` — `(01) Discovery & Research`; `(02) Design that reflects your brand`; `(03) Build & Launch`; `(04) 2 months of online support`.

## §10 Contact form
`Want a website that attracts clients and helps your business grow?` / `Tell us about your business and your goals — and we’ll suggest a tailored solution just for you.` Fields `Your Name`, `Email`, `Message`; button `Send` (not submitted; result unverified).

## §11 TEAM
`TEAM` — `We are modern UI/UX designers who craft fresh, user-friendly and effective digital solutions.`
`(01) Trend-driven design that makes your brand shine`; `(02) Friendly, deep collaboration from day one`; `(03) Made for results — we design to convert`; `(04) Ongoing support at every step`.
- `Mara Kellin` — `I have 16 years of experience in graphic design, branding, game design, mobile and web interfaces`; `Founder of the freelance web design studio Tomasz Novak Group. Web designer & PageCraft course author.`
- `Paula Venn` / `Web designer & Developer`
- `Vera Stroud` / `Web designer & Developer`
- `Alina Torvik` / `Developer`
`Tomasz Novak Group isn’t just a web design studio. It’s a community of trained designers working on real projects.` — `More than 10 years of experience`.

## §12 GLOBAL
`GLOBAL` — `We deliver top-notch service and support all the way — from updates to personalized guidance.` — `yeah <3`.

## §13 Footer CTA and footer
`Got an idea, dream or business? We’ll make it pop online.` / `We’re all ears — let’s create something cool together.`
Footer: `Discuss project`, `Email ↗`, `Privacy Policy`, `© 2026 TNG.Studio`, plus 7–8 unlabelled social icon links.

## §8A Motion Table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | `Catch me :)` runs away | Hover | Pill position jumps away from the cursor | not recorded | Verified |
| 2 | Floating project preview | Hover work row | Preview appears and follows cursor | not recorded | Verified |
| 3 | Hero subtext rotation | Automatic | Alternates the two variants | not recorded | Verified |
| 4 | Nav pill lavender tint | Scroll | Pill turns lavender | not recorded | Verified |
| 5 | Section reveal | Enter viewport | Sections reveal on scroll | not recorded | Verified |
| 6 | `Catch me :)` click | Click | Unverified | — | Not observed |
| 7 | `Discuss project` click | Click | Not clicked | — | Not observed |
| 8 | Form submit | Click `Send` | Not submitted | — | Not observed |
| 9 | Previews for the other six rows | Hover | Unverified | — | Not observed |
| 10 | Branded loader | Load | None — only a brief blank phase and a plain lime-green-to-white gradient on first load | — | Does not exist |
| 11 | Video | — | None | — | Does not exist |
| 12 | Carousel / marquee / counter | — | None | — | Does not exist |
| 13 | Cookie banner / popup / modal | — | None | — | Does not exist |

Platform stylesheet values (builder runtime, not site motion): transitions 0.1–0.6 s ease / ease-out / ease-in-out. Custom cursor 187×180 px.

## Responsive
Only desktop was observed. Breakpoints in CSS: 768 px and 1024 px (`--min-desktop-width: 1024px`). Stack columns on narrow screens without inventing content.

## What Does Not Exist
No prices, plans or currency; no branded loader; no video; no carousel, marquee or counter; no cookie banner, popup or modal; no 404; no blog or careers content.

## Build
Single `index.html` with inline CSS/JS implementing every required behaviour above, placeholders for all imagery, and an inert contact form.

## Verify
Copy matches verbatim and in order; required behaviours work; no external requests; reduced motion disables rotation, runaway pill movement and reveals.
