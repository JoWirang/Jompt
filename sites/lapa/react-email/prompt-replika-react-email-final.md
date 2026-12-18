# Solstice Works 13 — Email Component Library (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds developer-tool sites 1:1: black backgrounds, code panels, tabbed feature blocks, component card grids and a rotating 3D hero ribbon.

## Goal
Build a 1:1 replica of Solstice Works 13 (solsticeworks13.example), an email component library for TypeScript — the homepage plus the Components page as a view in one `index.html`. Build only from this specification.

## Rules
1. Copy text verbatim, including "20.0K" in the header, "You have 1 error" and "<Button>" in the Linter tab.
2. Add nothing: no cookie banner, modal, pop-up, newsletter, badge or conventional navigation footer. The page ends at "Brought to you by" / "Postwave".
3. Build the hero ribbon rotating continuously (a tilted 3D band of miniature email templates). Stand-in speed: 12 s per turn (disclosed, not measured; §8A stays "not recorded").
4. Build Components as a view: 25 cards with verbatim component counts.
5. Do not guess unverified behaviour (hover, scroll fades). Never invent hex codes or font names beyond the measured values in §1.

---

# Replica Specification

## §1 Identity
- Name: Solstice Works 13 — email component library for TypeScript. Observed 29 Nov 2026, desktop; homepage loaded twice, Components page opened.
- Palette (described): black background; white text, medium grey secondary; bright blue/teal accents on the ribbon and in code. Measured: `#000`, `#fff`; accents green `#25BA72`, teal `#25AEBA`, lilac `#DB9AFF` / `#EAA1FF`, yellow `#ffca16`; component tokens dark `#1c1c1c`, border `#2e2e2e`, text `#ececec`, danger `#f87171`.
- Type (described): large bold headings; small plain body and code. Measured stacks: Norrin (sans) and ledgerMono (mono) — use generic sans/mono stacks.
- Radius `.75rem` for components; pills fully rounded. Breakpoints 40/48/64/80/96rem.

## §2 Header
"Solstice Works 13" / "Components" / "Templates" / "Editor" / "Docs" / "20.0K".

## §3 Hero
"The next generation of writing emails" / "Build beautiful emails with Solstice Works 13 and TypeScript" / "Explore components →" / "npx create-email@solsticeworks13" (with copy icon). Right: rotating ribbon; visible template text: "Elegant Style", "Avery Lane", "Co-Founder & CEO", "You left something in your cart", "1", "2", "3", "4", "5", "Customer Experience Research Team".

## §4 Style with any tools
"Style with any tools" / tabs "Utilicss" / "CSS" / "Use Utilicss or plain CSS to style your emails. Solstice Works 13 is unopinionated about styling." / code title "email-template.tsx" / preview "Welcome to Lumora, Priya!" / "Get Started".

## §5 Build with any AI
"Build with any AI" / "Quill Agent" / "Scriptor" / "Caretline" / "Wingmate" / "z1" / "Adorely" / "$ npx skills add postwave/solstice-email" / "Docs for LLMs".

## §6 Build for compatibility and deliverability
"Build for compatibility and deliverability" / "Email is the most difficult platform to build for, so we build and test your emails for you, across the most popular clients." / tabs "Linter" / "Compatibility" / "Spam Score" / "You have 1 error" / "<Button>" / "Buttons should only contain text, not other components." / "Preview" / "Check now".

## §7 Ready-to-use Components
"Ready-to-use Components" / "View all components". Cards: "Headers / 3 components", "Footers / 2 components", "Container / 1 component".

## §8 Battle-tested Primitives
"Battle-tested Primitives" / "Mailbox One" / "Orchard Mail" / "Lookout Mail" / "Yoohoo!" / "HOLA" / "Supermail".

## §9 Built with an Editor
"Built with an Editor" / "Local-first email editor that makes building emails easy." / "Get started" / "Edit in the browser" / "Preview on desktop and mobile" / "Send test emails".

## §10 Integrate and Closing
"Integrate with any service" / "Postwave" / "SendLattice" / "Mailcannon" / "CloudCrate" / "Postmarque" / "Brought to you by" / "Postwave". No navigation footer.

## §11 Components View
"Components" / "Build beautiful emails with pre-built components that you can copy-and-paste into your app." 25 cards: Headers 3, Footers 2, Container 1, Section 2, Grid 2, Divider 2, Heading 2, Text 2, Link 2, Buttons 3, Image 3, Avatars 4, Gallery 4, List 2, Code Inline 2, Code Block 4, Markdown 3, Articles 6, Features 5, Stats 2, Testimonials 2, Feedback 3, Pricing 2, Ecommerce 5, Marketing 1 (written "N components", or "1 component").

## §8A Motion Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Automatic / continuous | Hero template ribbon | Tilted ribbon rotates continuously (positions differ seconds apart) | verified | not recorded (stand-in 12 s/turn) |
| 2 | Hover | Header links, "Explore components" | No visible change | not observed | not recorded |
| 3 | Hover | Component cards | Dotted outline appears around hovered card; no motion | not observed | not recorded |
| 4 | Scroll | Section titles | Possible fade-in; no two states captured | not observed | not recorded |

Measured generic CSS (not §8A): `spin` 1s linear infinite (not bound to the ribbon), `shine` 1.5s ease-in-out, `shineTranslate` 6s `cubic-bezier(.36,.66,.6,1)` delay .504s; transitions mostly `.15s`.

## Responsive
Only desktop observed; tablet and mobile not verified. Stack two-column blocks on narrow screens.

## What Does Not Exist
No navigation footer, no cookie banner, no modal, no video. Click behaviour of "Templates", "Editor", "Docs", the copy button, "Check now" and "Get Started" not observed. Ribbon template contents beyond the listed text not recorded.

## Build
One `index.html`, inline CSS/JS. "Components", "Explore components →" and "View all components" open the Components view (`#/components`). Ribbon drawn with CSS 3D transforms; stops under prefers-reduced-motion.

## Verify
Copy verbatim; 25 component cards with correct counts; ribbon rotates; no footer nav; no external resources.
