# Cinder Press 27 — Product Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial portfolio sites: cream pages, mixed serif-italic and bold-sans headlines, small pill labels and generous white space.

## Goal
Build a 1:1 replica of the Cinder Press 27 portfolio (fictional product designer "Wren", who designs for social good). One `index.html` holds three views switched by hash routes: the home page (`#/`), the About page (`#/about`) and a 404 view (`#/404`, also shown for `#/pricing`, `#/blog`, `#/contact` and `#/careers`). English copy verbatim where the report quotes it; where the report only summarised body copy, use the short English paraphrase given below.

## Rules
- Copy quoted text verbatim: the H1 "Wren is a product designer building for social good.", "Let's work together.", "Hello, I'm Wren!", "This page could not be found.", "another world is possible", "good systems bear fruit", "cdmx snapshot".
- The H1 mixes two type styles: "Wren is a " and "building for " in an italic serif; "product designer " and "social good." in a bold sans. On About, "Hello, I'm" is italic and "Wren!" is bold.
- Colours in words: cream page background, near-black text, white and off-white panels, a thin dark forest-green rule under the header, small accents of vivid orange, signal red and deep navy. Fonts: a geometric sans for UI and bold words, an italic serif for the soft words, a monospace for tags. Generic stacks only.
- All photos become outlined, rounded placeholder boxes (on the source they never rendered and showed as empty outlined boxes). No `<img>`, `<video>` or `<audio>`.
- The phone mock-up of the Ballotline project is built from HTML: it cycles through three screens on a loop with a small black cursor arrow moving inside the screen.
- One `<h1>` per view. Do not add pages, prices, stats, testimonials or content that is not listed here. No loader, no cookie dialog, no announcement bar.
- Inline CSS and JS only, no external resources. Honour `prefers-reduced-motion` (no fades, no phone loop, scroll-to-top appears without transition).

---

# Replica Specification

## §1 Identity
- Site: Cinder Press 27. Tab title on home and 404: "Cinder Press 27 | Product Designer"; on About: "About | Cinder Press 27".
- Language English. Type: single product-designer portfolio — hero, one case study, approach, contact call, footer; one About page; other paths are 404.

## §2 Header (all views)
Sticky header on cream. Left: mark "◆" and "Cinder Press 27". Right: "work", "play", "about", then three icon links labelled "View resume", "Linkedup", "Email". A thin dark-green line runs under the header. On About, the "about" link is underlined. No pricing, blog, contact or careers links.

## §3 Hero (home)
- Pill "Welcome".
- H1 "Wren is a product designer building for social good." (mixed serif italic / bold sans, about 60 px on desktop, 48 px tablet, 36 px mobile, tight leading).
- Sub-copy: "I design research-driven, human-centred experiences for a more just and resilient world, with a soft spot for food, climate and community building."
- Link "View my work".
- Two image placeholders side by side: "Mountain landscape" with caption "another world is possible", and "Oranges on a tree" with caption "good systems bear fruit".

## §4 Work (home)
- Pill "Work".
- One project only. H2 "Ballotline"; tags "civic tech" and "0→1".
- Description: "A civic-engagement app that makes it easy to find and contact your elected officials."
- Project image: misty mountain backdrop (gradient) with a phone mock-up on top. The phone loops through three screens:
  1. "Legislative activity" — bills "Keep Early Learning Funded Act of 2025", "SECURE Homes Act", "Fair Loans for Growers Act of 2025".
  2. "Your representatives" — "Owen Thatcher", "Marisa Delacorte".
  3. Profile screen "Marisa Delacorte".
  Then back to screen 1. A small black cursor arrow moves inside the phone.

## §5 Approach (home)
Label "Approach" (a small section label, not an H2). Three cards with H3:
- "Start with curiosity" — "Come to problems with an open mind. Listen and learn before drawing conclusions, and keep human experience at the centre."
- "Make, test, improve" — "Experiment often, look for feedback early, and work imperfectly across many iterations."
- "Design as a form of care" — "Design with communities, not just for them, because the people closest to a problem understand it best."

## §6 Contact call (home)
- H2 "Let's work together."
- Copy: "I'm open to full-time roles, contracts and collaborations — especially work where design, technology and social impact meet. If that sounds like you, reach out."
- Email link "hello@cinderpress27.example".

## §7 Footer (home and About)
Left: "hello@cinderpress27.example". Centre: "email • resume • linkedup". Right: "© Cinder Press 27, 2026". A round "Scroll to top" button (up arrow) sits fixed bottom-right and appears only after the page has been scrolled.

## §8 About view
- Pill "About me 👋".
- H1 "Hello, I'm Wren!" ("Hello, I'm" italic serif, "Wren!" bold sans).
- Copy: "My path to design ran through an urban farm, a café counter and startup teams — each one deepened my appreciation for thoughtfully made experiences that bring people together. I see design as a powerful tool for imagining and building a more liveable future for people and the planet, and I pursue it through human-centred design, systems thinking and equity work. Outside of work I make (and eat) ice cream, explore the outdoors and play with my cat, Pickle." Inline links "my resume" and "hello@cinderpress27.example" (add the sentence "Read my resume or say hi at hello@cinderpress27.example.").
- Two outlined placeholders: portrait "Cinder Press 27 in Chinatown holding green grapes on a skewer" with credit "photo by Ines Varga", and a smaller "Sunlit living room with garden view in Mexico City" with caption "cdmx snapshot".
- Start of the next section at the bottom: pill "Experience", first entry "Product Designer • Ballotline", "2025–Present". Nothing further was observed; do not invent more entries.

## §9 404 view
Header as normal; H1 "404"; H2 "This page could not be found."; large empty area below; no footer in view. The header fades in on load.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Hero and header fade in | load | First paint is an almost empty cream page, then header, H1, sub-copy and link appear | 0.15 s ease (measured) | verified |
| 2 | Images load progressively | load | Grey/empty placeholders first, then the Ballotline image and phone appear | 0.15 s ease | verified |
| 3 | Phone screens cycle | auto, loop | Legislative activity → Your representatives → profile → back; cursor arrow moves | per-screen time not recorded (stand-in 2.4 s) | verified |
| 4 | Scroll-to-top button appears | scroll | Hidden at top, visible bottom-right after scrolling | no duration in CSS | verified |
| 5 | 404 header fades in | load | Header starts faded, then full dark green | 0.15 s ease | verified |
| 6 | Video | — | None; the phone is an image sequence | — | does not exist |
| 7 | Cookie dialog / pop-up | — | None | — | does not exist |
| 8 | Loader / spinner | — | None | — | does not exist |

## Responsive
Breakpoints at 640, 768, 1024, 1280 px. Cards and hero images stack to one column under 768 px. Card radii 24–32 px.

## What Does Not Exist
Prices, statistics, testimonials, video, loader, cookie dialog, announcement bar, contact form, pricing/blog/contact/careers pages (all 404).

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks, CSS-drawn placeholders.

## Verify
- Exactly one H1 per view; About H1 is "Hello, I'm Wren!".
- The phone loops through three screens; the scroll-to-top button only appears after scrolling.
- `#/pricing`, `#/blog`, `#/contact`, `#/careers` show the 404 view.
