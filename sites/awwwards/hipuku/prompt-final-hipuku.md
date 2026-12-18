# Oakhaven Studio Press — Design Engineer Portfolio (1:1 Replica Prompt)

## Role
You are a senior design engineer who builds playful, dark, token-driven portfolio sites with a multicolour wordmark, thin connector lines and small, precise UI details.

## Goal
Build a 1:1 replica of the Oakhaven Studio Press site, a fictional design-engineer portfolio about design systems. One `index.html` with three view types: a single-viewport home, a long About page (`#/about`) and a shared custom 404 (`#/pricing`, `#/blog`, `#/contact`, `#/careers`). English copy verbatim.

## Rules
- Copy quoted text verbatim, including capitalisation. Do not "fix" lower-case navigation.
- Keep numbers exactly: work 6, experiments 5, writing 6, snippets 15, the header readouts, "2026".
- Do not add sections, forms, pricing, a newsletter, a cookie dialog or a loader.
- No video tags. The portrait is a labelled panel drawn with CSS/SVG.
- Never write a three-letter currency code. There are no prices anywhere.
- Colours are visual estimates; use generic font stacks (a very large rounded heavy sans for the wordmark, a clean small sans for body, a monospace for the readout).

---

# Replica Specification

## §1 Identity
- Name: Oakhaven Studio Press. Domain: oakhavenstudiopress.example.
- Type: design engineer portfolio (design systems). Observed at a 1919×998 desktop viewport.

## §2 Site map
| View | Route | State |
|---|---|---|
| Home | `/` | one viewport, no scroll, no footer |
| About | `#/about` | long scrolling page with footer |
| Pricing, Blog, Contact, Careers | `#/pricing` `#/blog` `#/contact` `#/careers` | the same custom 404, no form |

## §3 Palette
| Token | Hex | Used for |
|---|---|---|
| near black | #121213 | page background, with a faint dark grey grid |
| lavender | #BF9FF1 | wordmark letters |
| pink | #F28BAD | wordmark letters |
| red-orange | #E15E42 | wordmark letters |
| orange | #F78D2C | wordmark letters, highlighted "about" nav on About |
| blue | #7193ED | wordmark letters |
| white | #FFFFFF | main text |
| grey | #9AA0A6 | secondary text |
| dark grey | #1C1C20 | toolbar pill, cards |

## §4 Typography
Wordmark and hero: very large, very heavy rounded sans. Body: small clean white and grey sans. Readout: monospace.

## §5 Shared header
Dark glass bar (12px backdrop blur). Left: multicolour wordmark "Oakhaven Studio Press" with a live performance readout beside it ("LCP 1.9s SLOW 752ms WIRE 0kB" on home). Centre nav: "work, experiments, writing, snippets, about". Right: icon links for Figma, GitHub, CodePen, RSS feed and Email. A "Skip to content" link exists. Right screen edge: a black vertical tab "S." with "Honors" written vertically. Hovering the header logo bounces its letters (550ms, linear, 0–225ms stagger).

## §6 Home (exactly one viewport)
1. Giant wordmark "Oakhaven Studio Press", every letter in a different colour from the palette, width `min(70vw, 78svh)`.
2. Thin white connector lines run from the letters up to small pill labels "WRITING", "EXPERIMENTS", "WORK", "SNIPPETS", "ABOUT".
3. Area counts: work 6 "case studies"; experiments 5 "small builds, end to end"; writing 6 "essays on design systems"; snippets 15 "motion, taken apart"; about "me" "who and how".
4. Sub-copy: "Design engineer working on design systems. I design the interface and write the code for it."
5. Dark toolbar pill with five coloured icons labelled "COLOUR", "TYPE", "SPACING", "RADIUS", "OPACITY", and the instruction "hover the letters for a new hue".

## §7 About (`#/about`)
Header readout "LCP 7.1s WIRE 50kB"; "about" nav item highlighted orange. Sections in order:
1. **"Hello"** — large multicolour letters, a tall portrait-style labelled panel on the right, and an intro saying the author designs interfaces and builds them too, from colour tokens upwards; links to design systems, small tools, GitHub, Figma, CodePen and writing.
2. **"Journey"** — nearly three years at Tallymark, a Port Ellery SaaS platform, joining to design and build the website and then moving onto the product; also runs a small studio, "nine41", designing and building client sites and the internal apps the studio runs on.
3. **"On this site"** — "hearth" (token-first design system in OKLCH, published to npm), "tideline" (reports the design system a site actually ships, crawled with Playwright), "alder" (where a design studio keeps every client's brand, with Postgres row-level security), "strongbox" (offline Mac app for colour and type, Electron on native SQLite), standalone "small tools" at "bench", essays on defaults, naming, motion, colour scales and disabled states, and "Snippets" collecting motion and interaction techniques as live demos.
4. **"Recognition"** — essays featured by Interface Dispatch, Pixel Weekly, Margin Notes, Hello Maker, Brief Design, Utility Weekly, Access Digest, srcroll (all marked [2026]); "wemakethings" — Internet Gem; "Night Theme Index" — Featured; "Sitehonors" — Honorable Mention; "Gallerino" — Editor's pick; Cobalt Design Prizes — Gold in Website Design and Digital for Mira's Notebook (an education platform, with Tess Orne), Shortlisted Freelancers of the Year (studio), Gold in Mobile App, Silver in Branding, Animation & Illustration for Calmwell, and Gold in Website Design, Silver in Interactive Design for UNIFORMA (an ecommerce site).
5. **"What I use"** — 20 items with icons: Figma, TypeScript, JavaScript, HTML, CSS, React, Next.js, Tailwind, GSAP, Electron, Vite, Node, Storybook, Chromatic, Vitest, Shopify, Git, GitHub, npm, Vercel.
6. **"The particulars"** — the site is set in a rounded sans and a monospace, written in TypeScript and React on Next.js, with GSAP for motion and Playwright for checks, served from Vercel; the small tools live at "bench". Closes by inviting work on design systems, components and product work where design and code meet.

## §7B Shared footer (About and 404 only)
Heading "that's the bottom. say hello?", email "hello@oakhavenstudiopress.example" with a "Copy address" button, footer nav "work, experiments, writing, snippets, about, privacy", an "Elsewhere" list "Figma, GitHub, CodePen, Bluesky, RSS feed", a giant cropped multicolour wordmark, "© 2026 oakhavenstudiopress.example" and the link "Oakhaven Studio Press on Sitehonors, Honorable Mention".

## §7C Custom 404
Heading "404 / this page isn't here". Copy: "It may have moved, or it may never have existed. Either way that is the site's bookkeeping, not your typing. Four things that are, picked at random:" followed by four tilted, stacked cards — "What the 500 in Blue-500 Means" (WRITING), "tallymark" (WORK), "specsheet" (EXPERIMENT), "Velocity marquee" (SNIPPET). The real selection rotates; show these four and note that the pick is random. Peach cards. Readout "LCP 2.7s SLOW 1.1s WIRE 33kB" on Pricing, "WIRE 33kB" on the others.

## §8 Interactions
"Copy address" copies the email. Hovering a hero letter gives it a new hue (not tested in the source; implement simply). Other destinations are unverified.

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Coloured band wipes across the top (peach on Pricing, blue on Contact) | route change | — | verified |
| 2 | 404 cards deal in | page load | 700ms cubic-bezier(.22,1,.36,1), delays .05s/.17s/.29s/.41s | verified |
| 3 | About header background fade and blur | scroll | 300ms cubic-bezier(.45,0,.55,1) | verified |
| 4 | Header logo letter bounce | hover | 550ms linear, 0–225ms stagger | measured |
| 5 | Hero code line enters | load | 280–300ms cubic-bezier(.22,1,.36,1) | measured |
| 6 | Hero letter hue change | hover | — | unverified |

## Responsive
Container max-width 64rem; breakpoints 64rem, 48rem, 40rem; radii 4/8/12/16px. Only desktop was observed: on narrow screens the home wordmark scales down, connector pills wrap into a row, and the nav moves under the wordmark.

## What Does Not Exist
Prices, plans, salaries, video, carousels, a loader spinner, a cookie dialog, a contact form, real pricing/blog/careers pages.

## Build
One `index.html`, inline CSS and inline JS, hash routing, inline SVG icons, `prefers-reduced-motion` turns off the wipe, deal and bounce. No external requests.

## Verify
- Home fits one desktop viewport without scrolling and has no footer.
- All four stray routes show the same 404 with four cards; there is no form anywhere.
- "Copy address" works; the About page lists exactly 20 tools.
