# Sable & Co East — Software Engineer Portfolio SPA (1:1 Replica Prompt)

## Role
Rebuild the Sable & Co East portfolio (recorded as https://sablecoeast.example, observed 26 Nov 2026) as an exact 1:1 replica: look, copy, numbers, colours, layout, components, motion and behaviour, without adding, changing or "improving" anything.

## Goal
One self-contained `index.html`: a single-viewport app with a white text panel on the left (about 575 px) and a 3D coverflow carousel on the right. Five swappable panels (About, Corral, Halo, Tempora, Career) change both the left panel and the centred card.

## Rules
- Copy text verbatim: no paraphrase, no shortening, no case, punctuation, typo or number changes.
- Do not add sections, pages, buttons, forms, popups or a cookie banner that are not in this spec. Do not change the interaction model.
- Where a detail is uncertain, pick the version closest to the source, do not invent, and log it in the difference report.
- Hex values are visual estimates. Use generic system sans-serif and monospace stacks; the named source fonts are not available.
- Carousel cards are labelled placeholders (CSS / inline SVG), not photos. No video, audio, iframes or network requests.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Sable & Co East. Type: single-page portfolio app — design engineer / software engineer.
- Page title: `Sable & Co East - Software Engineer`.

## §2 Site map
Single-page, single-viewport app. Only `/` is live.
- `/pricing`: not a 404 and not a redirect — URL stays `/pricing`, the app loads the same About panel. No pricing anywhere.
- `/about`, `/blog`, `/contact`, `/careers`: redirect to `/`, showing the About panel.
- No visible 404 text on any path. The closest live equivalent of contact is the Career panel's contact card (hello@sablecoeast.example, `Copy email address`) and the Chirp / Codehub / Linkwork links in the About panel.

## §3 Palette (visual estimates)
White `#FFFFFF` (page, left panel, carousel area); near-black `#111111` (text, headings); grey `#6B7280` (secondary text, panel meta); blue `#2563EB` (ticket-shaped `For hire.` button, link accent); light grey `#F3F4F6` (placeholder card fill, dividers). Terminal tokens also include `#e6e6e6`, `#1a1a1a`, `#fafafa`, accents `#e44ce7`, `#00f`, `#0096ff`, `#ffd84d`.

## §4 Typography
Modern sans-serif display at medium weight for panel H1; regular sans-serif body; a mono face for the live clock and small labels (`№ 008`). All left-panel text is left-aligned. H1 largest; meta smaller; body medium; notes smallest.

## §5 Layout
- One full viewport, no vertical scroll: the mouse wheel advances the carousel instead of the page.
- Two columns: left text panel (~575 px, white) + right 3D coverflow carousel on white.
- No conventional nav header, no hero, no footer.
- Small radii on buttons (common radius 6 px; 999 px pills); the `For hire.` button is ticket-shaped and blue. Soft shadows on carousel cards.

## §6 Left panel header
In order: breadcrumb button `Sable & Co East` / heading of the active panel, and the blue ticket button `For hire.` (opens the Career panel). Tab controls exist in the page structure and work — `About Sable & Co East`, `Corral`, `Halo`, `Tempora`, `Career` — but are not shown as a separate visible row (expose them accessibly, visually minimal).

## §7 Panels (verbatim copy)

### §7.1 About (default)
H1 `About`
- `I'm Sam, a software engineer based in Lindhaven, Northland.`
- `I've built interfaces across everything from esports and fashion to skincare, online sports and entertainment, and web3. Ten years in, I've learned that the field doesn't really matter. I just want to build the best possible experiences for people.`
- `Outside work, most of my time belongs to my family: my girlfriend and the sweetest four-year-old ever. When there's time left, I try to spend a day at the beach kitesurfing or some time tinkering with my homelab. It could always use another container, right?`
- `Find me on Chirp, Codehub and Linkwork, or email me at hello@sablecoeast.example` (links Chirp, Codehub, Linkwork; button `Copy email address` showing `hello@sablecoeast.example`).

### §7.2 Corral
H1 `Corral`. Meta `Built at Keystone Labs · iOS · Web`.
- `An onchain social network for experimental creators, built at Keystone Labs in 2024. Every post was collectable — fans could tip a creator and hold a stake in the work, with the crypto kept invisible.`
- `It grew to over 20,000 daily active users before sunsetting in 2026. I owned every user-facing surface on both web and native, from onboarding to account deletion.`

### §7.3 Halo
H1 `Halo`. Meta `Built at Keystone Labs · iOS`.
- `A prediction game for pop-culture fanatics, built with Keystone Labs in 2025. Players trade virtual Halo on what happens next in their favourite TV shows — no wallets, no real money — across tag-based markets with a global leaderboard and spoiler protection.`
- `For the Castaway 49 finale we onboarded an entire Riverside watch party live: proof that prediction markets work as entertainment layered on culture. Keystone Labs wound down in 2026; I owned the app's design engineering throughout.`

### §7.4 Tempora
H1 `Tempora`. Meta `Freelance · Web`.
- `Rebuilt Tempora.example as a headless React-framework and hosted-commerce platform — UX, performance, and brand in one sweep, contributing to a 36x increase in sales.` (link `tempora.example ↗`)

### §7.5 Career
H1 `Career`. Meta `2015–2026 · Eastport & Lindhaven`.
Contact card: label `software engineer`; `№ 008`; H2 `For hire.`; live ticking clock (seen at `12:31:37`); `I'm based in Lindhaven, Northland. That's 2h behind you, but my hours are flexible.`; `Email me at` `hello@sablecoeast.example` (button `Copy email address`).
Work history, in order:
1. `Swiftline Apr–Aug 2026 Staff Mobile Design Engineer`
2. `Keystone Labs Jun 2024–Mar 2026 Senior Software Engineer`
3. `Tempora May 2021–Jun 2024 Senior Frontend Developer`
4. `Marshal Jan 2020–Jun 2021 Senior Frontend Developer`
5. `Printhouse Apr 2019–Apr 2020 Frontend Developer`
6. `Vantage Mar 2018–May 2019 Frontend Developer`
7. `Farshore Jan 2015–Feb 2018 Intern, then Frontend Developer`
Button: `Your company — highlight the contact card`.

## §8 Carousel cards (right)
Labelled placeholders, in order:
1. Home screen — clock 16:17, map widget, app icons Farshore, Vantage, Printhouse, Marshal, Tempora, Keystone, Swiftline, `You?`, dock Browser/Music/Chat/Messages, `Search`.
2. Beach selfie. 3. Ski slope photo. 4. Man feeding a steer. 5. Man eating a burger outside a columned building.
6. Corral phone — `THE creative SOCIAL NETWORK`, `Get started`, `I already have an account`, `By using Corral, you accept our Terms of Use and Privacy Policy.`
7. Halo phone — `this culture stock exchange`.
8. Tempora phone — `No other supplement does this.`
Tab → centre card: Corral → Corral phone; Halo → Halo phone; Tempora → Tempora phone; About and Career → home screen (unverified).

## §8A Motion Table

| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Coverflow advances one card | Mouse wheel | Carousel moves one card in scroll direction | not recorded | Verified |
| 2 | Carousel re-centres | Click Corral / Halo / Tempora tab | Matching phone card moves to centre | not recorded | Verified |
| 3 | Panel swap | Click a tab | Left panel changes | 150 ms ease (enter/exit) | Verified |
| 4 | Career clock ticks | Automatic | Live local time, updates every second | not recorded | Verified |
| 5 | Idle auto-rotate | none observed | Do not claim auto-rotate | — | Not observed |
| 6 | Hover on tabs / buttons / links | Hover | Not tested | 150–180 ms (general CSS) | Not observed |
| 7 | `Copy email address` click | Click | Not observed | — | Not observed |
| 8 | `Your company — highlight the contact card` click | Click | Not observed | — | Not observed |
| 9 | Loader | Page load | None on source | — | Does not exist |
| 10 | Video / autoplay | — | None on source | — | Does not exist |
| 11 | Vertical page scroll | Scroll | None; scroll advances the carousel | — | Does not exist |

Terminal values: default transition 150 ms; enter/exit 150 ms ease; ping 1 s cubic-bezier(0,0,.2,1) infinite; shine-once .7 s ease-out; common transitions .12/.15/.18/.2 s; `prefers-reduced-motion: reduce` present (1 rule).

## Responsive
Only desktop (1919×998) was observed. Breakpoints in CSS: 640 px, 1024 px, 1050 px; max-width 720 px. For narrow screens, stack the panel above the carousel without inventing new content.

## What Does Not Exist
No nav header, hero, vertical scroll or footer; no loader, video, cookie banner, popup, modal or form; no prices; no 404 text; no separate About/blog/contact/careers pages; no visible tab row.

## Build
Single `index.html`: left panel with breadcrumb, ticket button and hidden-but-accessible tabs; five panels; coverflow carousel of eight placeholder cards driven by wheel, arrow keys and tab selection; live clock; copy button that copies the email when clipboard is available.

## Verify
All copy matches verbatim; tab switching swaps panel and centre card; wheel advances carousel; no page scroll on desktop; no external requests; reduced motion removes transitions.
