# BeaconStack Group — Wealth Management Landing Page, Hero Screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the BeaconStack Group hero screen as a faithful, self-contained reconstruction of what was observed. This is a replica, not a redesign.

## Goal
Recreate one desktop hero screen (1440×900) of BeaconStack Group (beaconstackgroup.example), a company-profile landing page for a fintech wealth manager serving tech professionals. Match the observed copy, numbers, black-and-white palette, centred layout and static behaviour. The observation was a hero preview card on a screen-gallery explore page (22 Nov 2026), not a dedicated full-page capture, so only the hero is built.

## Rules
- Copy text verbatim. `Wealth managed from the palm of your hand` and `The modern wealth advisor, built for the age of acceleration` stay exactly as written. Do not turn `$1.1B` into `$1.2 Billion`, `0.4%` into `0.40%`, or `10` into `10+`.
- Do not fix spelling; no typos were recorded.
- Add nothing: no extra sections, pages, forms, popups, cookie banner, newsletter, eyebrow labels, marquee or decoration. Specifically do not add a `Book a 20-minute intro call` button, a `0.40% of assets under management` fee note, a `Disclosures` toggle, or an `Our clients work at…` caption.
- Do not reconcile the AUM conflict ($1.1B vs $1.2B); follow the preview card ($1.1B).
- Keep the interaction model: stats are static final-state text (no count-up); no scroll reveal, no dark-to-ivory hero, no logo fade-in.
- Keep the architecture: one 1440×900 hero screen; do not build the below-the-fold sections that exist only in secondary notes.
- Keep `See Disclosures` with the stats row. Headline weight is a large regular/medium, never extra-bold.
- Replace the copyrighted black-and-white skyline illustration with a redrawn inline SVG stand-in (buildings, trees, birds) and note it as a difference.
- Generic system sans-serif only; no named font files, external requests, video or audio. Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- BeaconStack Group, fintech / wealth management for tech professionals. Maker per secondary notes: BeaconStack Group Global Capital Management, Inc. (registered investment advisor, founded 2017). Gallery tags: `Hero Section, Finance, Black & White, Illustration, Minimal`.
- Status: preview card, not a dedicated screen capture.
- Palette (preview card, visual estimate): white background `#FFFFFF`, black text and illustration `#12100E`, primary button `#171717`. Third-party reported values (not used for the hero): canvas `#FDFEFA`, surfaces `#E2E2DE` / `#F3EFEB`, hairlines `#E9EAEB` / `#DFDDDA`.
- Type: one grotesque sans family across the site; editorial sentence-case headline with generous leading; compact small labels; fully rounded pill buttons; thin hairlines. Use a generic sans-serif stack.

## §2 Header
Left: wordmark `BeaconStack Group`. Links in this exact order: `Offerings`, `About`, `Blog`, `Login`, `Join BeaconStack Group`. No intro-call button. Link destinations not recorded; `Login` leads to a gated area (not built).

## §3 Announcement line
Small `NEW` label followed by `How BeaconStack Group is helping Big Tech Employees`.

## §4 Hero
- Headline: `Wealth managed from the palm of your hand`.
- Buttons: primary black pill `JOIN BeaconStack Group >`; secondary white pill with black outline `SEE WHY`.
- Sub-copy: `The modern wealth advisor, built for the age of acceleration`.
- Conflict: secondary notes report a live headline `The wealth manager for tech professionals`; the build follows the preview card.

## §5 Skyline illustration
A wide black-and-white city skyline (buildings, trees, birds) stretching under the hero text. Redrawn SVG stand-in, line-art style, no colour.

## §6 Stats row
At the bottom of the screen: `Assets Under Management` `$1.1B` — `All-in Advisory Fee` `0.4%` — `Awards Won` `10` — `See Disclosures`. Static values.
Conflict (not built): secondary notes list `$1.2 Billion / assets under management`, `10,000+ / Clients`, `SEC / Registered Investment Advisor`, `2017 / Founded` and the footnote `AUM and client count are as of 9/30/2026.`

## §7 Below the hero (secondary notes only — not built in this pass)
- Logo strip of eight employer marks (fictional stand-ins: Orchard, Microgrid, Metaform, CloudForce, Chatterly, Soundwave, Stayhub, Paywell).
- Audience line: `We manage wealth for professionals at leading tech companies, from pre-IPO stock options to public company RSUs.` with the four stat cells and `Learn more`.
- Testimonial `“Greater clarity and confidence”` from Priya Anand & Rohan Varma, mentioning advisor Elena and equity at Northwind, Quarry Data and Orchard; disclaimer `Testimonials were provided by current BeaconStack Group clients during September 2026 and no compensation was provided.`
- `Your journey with BeaconStack Group`: `1. Intro call`, `2. Your plan`, `3. Move & invest`, `4. Adjust as life changes`.
- `Resources` teaser and a product video with caption `For illustrative purposes only; not an actual client or actual client data.` (not watched).
- Footer content not recorded.

## §8A Motion Table
| # | Movement | Trigger | Status |
|---|---|---|---|
| 1 | Slow scroll reveals | Scroll | Claimed in notes, not verified — do not build |
| 2 | Dark hero turning ivory | Scroll | Claimed, not verified — do not build |
| 3 | Muted product video with poster | Auto | Claimed, not verified — do not build |
| 4 | Stat count-up | Scroll | Claimed, not verified — show final values |
| 5 | Employer logos fading in | Scroll | Claimed, not verified — section not built |
| 6 | Testimonial disclosure toggle | Click | Claimed, not verified — section not built |
| 7 | Journey steps highlighting | Scroll | Claimed, not verified — section not built |
| 8 | Text scramble on load | Load | Not observed |
| 9 | Loader / preloader | Load | Not observed — none |
| 10 | Hover animation on buttons | Hover | Not observed; a plain colour/underline hover is acceptable |
All durations and easings: not recorded.

## Responsive
Only desktop 1440×900 was observed. Keep the hero readable on narrow screens: wrap the nav, scale the headline down, stack the buttons and let the stats row wrap into two columns. Do not claim this matches the source.

## What Does Not Exist
No intro-call button, fee note, disclosures toggle, client-logo caption, form, search, cart, checkout, popup, modal, cookie banner, newsletter, video/audio player, language switcher, theme toggle, footer or below-the-fold sections.

## Build
One self-contained `index.html` with inline CSS and minimal JS: a centred single-column hero (header, announcement, headline, two pill buttons, sub-copy, SVG skyline, stats row) sized to fill a 1440×900 viewport. No external URLs, images, fonts, video or audio.

## Verify
Check the nav order, every verbatim string, `$1.1B` / `0.4%` / `10`, `See Disclosures` in the stats row, absence of the excluded elements, black-and-white palette, and narrow-width reflow.
