---
title: Crimson Orbit Studio
sourceUrl: https://evilmartians.com
siteType: Agency & Studio
author: tole
tags: agency, dark, monospace, carousel, ai-engineering
---
# Crimson Orbit Studio

## Role
You are a senior front-end engineer rebuilding a single long agency homepage from this specification alone. Build a faithful, self-contained page with fictional copy, fictional client names, and placeholder artwork drawn with CSS/SVG. Do not fetch or hotlink any real logo, portrait, or brand asset.

## Goal
Recreate the feel of a frontier design-and-engineering studio for AI transformation at software companies: a dark plum, planet-themed hero, bracketed monospace link labels, auto-advancing card carousels, a dense services grid, research and open-source proof sections, a contact block with team portraits, investor and partner logo strips, a podcast feature, and a long FAQ accordion. The page is long (roughly 8,800px at desktop, 10,700px at mobile in the reference) and reads like a technical field report rather than a glossy brochure.

## Rules
- Fictionalise everything: studio name "Crimson Orbit Studio", invented clients, invented products, invented people. Any external link must use a `.example` domain, e.g. https://crimson-orbit.example/start; internal links are `#` anchors.
- No cookie or consent banner, popup, or preferences dialog of any kind.
- No invented animation timings: use only the durations in §8A; anything marked "not recorded" must be instant or use a plain state change with no fabricated millisecond value.
- Respect `prefers-reduced-motion`: disable the rotating sweep, twinkles, blink, and carousel auto-advance.
- Keep all interactive elements keyboard reachable with visible focus, `aria-expanded` on accordion and menu buttons, and `aria-label`s on icon-only controls (menu, search, previous, next, play).
- Carousels must not trap scroll; prev/next are real buttons labelled `[ < ]` and `[ > ]`.

# Replica Specification

## §1 Palette and type
Measured theme colours are specified in OKLCH in the source. Hero/background plum: `oklch(13.59% 0.0648 343.41)`. Primary accent and button colour, a hot orange-red: `oklch(67.7% 0.2678 30.39)`. Headline cream: `oklch(98.87% 0.0094 80.48)`. Navigation/logo mauve: `oklch(59.13% 0.0761 338.95)`. Supporting measured tones: deep plum `oklch(32.23% 0.0505 341.66)`, pale pink `oklch(89.76% 0.0515 337.49)`, warm paper `oklch(97.77% 0.0399 93.56)`, and a translucent orange wash `oklch(76.83% 0.1983 54.02 / 0.5)`. Sections alternate dark plum, warm paper, and pale pink so the page feels like stacked themed panels, with the header and buttons re-theming to match the panel beneath them.
Measured hex values, used sparingly for text, rules, and small product-card accents only: #000, #fff, #1a77fc, #a885ed, #e3776d, #50b97f, #c4c4c4.
Type: a custom grotesk for display headings paired with a custom monospace for body copy, labels, buttons, and card text. Fall back to a system grotesk stack and `ui-monospace, Consolas, monospace`. Root size 15px with a generous 36px root line-height; common sizes are 12.5px labels, 15px body, 20–25px subheads, 30–50px section headings, and a very large hero wordmark. Headings are tight and uppercase-leaning; link labels are lowercase monospace, often wrapped in square brackets like `[ see clients ]`.

## §2 Header, side navigation, and event strip
Desktop: a slim left rail holds the studio logo mark at top and a vertical stack of navigation links (Services, Results, Products, Agent Skills, Blog), plus social icons and a search button; a solid accent "Hire us" button sits in the header area. The header re-themes as differently coloured sections scroll beneath it. Above the hero, a thin event strip announces a dated conference meetup, e.g. "19 Mar — Meet us at a developer conference", with small twinkling gem sparkles. Mobile: a sticky top bar with logo, a compact accent call-to-action, search, and a burger button that opens a full menu panel; the bar gains a background and bottom border once stuck.

## §3 Hero
Full-viewport dark plum panel with a large planet illustration centred behind the content (CSS/SVG circles and gradients, max about 640px). A huge studio wordmark is the H1, followed by the H2 claim: "The frontier design and engineering team for AI transformation at software companies." A solid accent "Hire us" button follows. Below, an interactive "targets" widget lists numbered goals as buttons, e.g. "Target #1 — Ship your flagship AI feature", "Target #2 — Raise agent accuracy", each selectable. A featured case-study block pairs a click-to-play video thumbnail (play button, no autoplay, no embedded player until clicked) with a headline like "We are scaling a browser IDE" and a stat line ("3M users and strong ARR growth in five months"), ending in a `[ Read the story ]` bracket link. A slowly rotating conic "sweep" overlay glows behind part of the hero artwork.

## §4 Clients carousel
Heading row with a "Clients" label, `[ < ]` / `[ > ]` buttons, and a `[ see clients ]` link. Cards show a fictional client logo, a funding-stage tag (Series B/C/D, venture capital), and one outcome sentence, e.g. "Forward-deployed engineering for an AI support platform" or "New UX driving large efficiency gains". The track shows 3 cards per view on desktop, 2 on tablet, 1 on mobile, and auto-advances one card at a time, looping with duplicated entries so it never shows a gap. Cards are links with a small illustration or logo area, title, subtitle, and description.

## §5 Services grid
Heading "Companies hire us for" with a `[ see services ]` link, then a grid (3 columns on desktop) of twelve service entries. Each entry is a linked block: bold title plus a one-to-two-line monospace description. Fictionalised services: forward-deployed engineering, AI automation, implementation partner, AI search visibility, product development, coding-agent benchmarks, harness engineering, design for developer tools, MCP servers and SDKs, web-framework consulting, platform engineering, and writing QA for agentic teams. Entries are separated by hairline rules, not boxed cards with shadows.

## §6 Research feature and articles carousel
A feature panel: "A foundation tests coding agents with our harness", a short paragraph with a concrete cost-saving result, an illustration of toy race cars on a track, and a `[ See the results ]` link. Below, a research heading and a second auto-advancing carousel of five article cards, each with a category tag (agent research, security, visibility) and a descriptive title plus summary, with `[ < ]` / `[ > ]` controls and a `[ see chronicles ]` link.

## §7 Open source proof
Heading "Most web products are built with our code". A flagship stat block: a giant "1.7×" figure, caption "More downloads than a famous UI library", a simple line/bar download-growth graph drawn in SVG, and a `[ Source ]` link. A line noting "144 open source projects and tools", then a third carousel of six product cards (real-time server, test-speed tool, code-review explainer, git-hooks manager, tiny state manager, agent-visibility scanner), each with a usage stat like "14M" or "23M/wk", a free/paid tag, and a short description. Controls and a `[ see open source ]` link match the other carousels.

## §8 Contact, investors, podcast, partners
"Let's grow your company" section: a sentence naming three grown clients, three leader portrait cards (fictional names and roles, e.g. "Ada (CEO)"), a "Start a project" accent button, a "Grab coffee" secondary link, and a plain email link `hello@crimson-orbit.example`. The contact panel fades in when it enters the viewport. Then an investor strip ("VC and PE investors trust us with their portfolio companies") with a row of fictional fund logos, a podcast feature card with cover art and a one-line description of founder interviews, and a "Partners" logo row. All logos are simple fictional wordmarks in SVG/text.

## §9 FAQ accordion and footer
"Frequently asked questions" with thirteen accordion items. Questions cover who the studio is, what makes it different, how consultancy works, location, pricing model, developer-tool and AI-startup experience, security, vertical SaaS, framework and infrastructure expertise. Each item is a full-width button row with a plus/minus icon; the answer is monospace text on the dark panel. Only the answer fade/slide is timed (see §8A); height change itself is not recorded, so do not invent a height duration. Footer: navigation columns (Events, Podcast, Team, Careers, Contact), brand and merch links, a language link, legal links, social icons, and a "Designed and developed by Crimson Orbit Studio" credit line.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Auto-advance / next | Carousel track (all three carousels) | translateX by one card (`-100% / per-view`) | 300ms | ease-in-out | CDP + CSS |
| Previous | Carousel track | translateX back one card | 300ms | ease-in-out | CSS |
| Continuous | Hero sweep overlay | rotate 0deg to 360deg, infinite | 4000ms | linear | CDP |
| Scroll into view | Contact panel | opacity 0 to 1 | 400ms | ease-in-out | CDP |
| Hover / theme change | Accent CTA button | background-color and color shift | 150ms | ease-in | CDP |
| Hover | Navigation and bracket links | color shift | 100–200ms | ease-in | CDP |
| Scroll (stuck state) | Mobile sticky header | background-color and border-bottom-color | 300ms | ease | CDP |
| Burger tap | Mobile menu nav | transform slide; menu visibility flips after delay | 300ms; visibility 0ms with 300ms delay | ease-out | CDP |
| Play tap (loading) | Video play button icon | transform and filter change; blinking indicator, infinite | 300ms; blink 1000ms | ease-out; linear | CDP |
| Continuous | Event-strip gem sparkles | opacity/scale twinkle, infinite, staggered delays | 4200ms | ease-in-out | CSS |
| FAQ toggle | Answer text | opacity 0 to 1 and translateY(-8px) to 0 | 200ms | not recorded | CSS |
| Hover | Cards and logo | opacity/transform micro-shift | 150–300ms | ease-in / ease-out | CSS |
| Search open | Search overlay | fade | not recorded | not recorded | not recorded |
| Hero target select | Target buttons | selected state change | not recorded | not recorded | not recorded |

## Responsive
Breakpoints measured in the stylesheet: 768px, 900px, 1280px, and 1440px. Below 900px the left rail collapses into the sticky mobile header with burger menu; carousels show 1 card below 768px, 2 cards from 768–899px, and 3 cards at 900px and up. Services and card grids go from 3 columns at 900px and up to a single column on phones. The hero wordmark and planet scale down, the contact portraits stack, and footer columns wrap. Hover-only effects are gated behind `(hover: hover)`; touch layouts rely on tap targets of at least 44px. Verify at 1440×900 and 390×844 with no horizontal overflow.

## What does not exist
No cookie/consent banner or popup. No contact form or any form fields — contact is buttons and an email link. No pricing table, cart, checkout, or account/login area. No autoplaying video and no canvas/WebGL scene; the only video is click-to-play. No testimonial slider separate from the client carousel, no newsletter signup, no chat widget, and no dark-mode toggle — section theming is fixed by design.

## Build
Single-page build with semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one H1, and section headings in order. Implement carousels with a flex track, `--per-view` custom property (1 / 2 / 3 by breakpoint), duplicated loop entries, and a 300ms transform transition; auto-advance on a timer but pause on hover, focus, and reduced motion. Use CSS custom properties for the OKLCH theme tokens so header, buttons, and panels re-theme per section. Draw the planet, sweep, graph, sparkles, and logos as inline SVG/CSS; portraits and illustrations are abstract placeholder blocks with fictional alt text. Keep JavaScript minimal: carousel advance/prev/next, mobile menu toggle, FAQ accordion, target selection, click-to-play video facade, and an IntersectionObserver for the contact fade.

## Verify
Check: hero wordmark, claim, CTA, targets, and case-study block visible without scrolling on desktop; all three carousels auto-advance, loop, and respond to `[ < ]` / `[ > ]`; services grid shows twelve entries; FAQ opens and closes with correct `aria-expanded`; mobile menu opens from the burger and the header sticks with its background; no consent banner appears; no real brand names, logos, or non-`.example` external links anywhere; reduced-motion disables sweep, twinkle, blink, and auto-advance; layout holds at 1440×900 and 390×844 with no horizontal scroll.
