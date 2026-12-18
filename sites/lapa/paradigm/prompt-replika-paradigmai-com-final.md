# Metrik House — AI Research Platform for Investment Teams (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites 1:1: a restrained B2B SaaS site with a dark navy-black header and footer, a white page, very large high-contrast display headings in black, plain medium-grey body text, pale blue pill labels and dark outlined buttons.

## Goal
Build a 1:1 replica of the Metrik House site (metrikhouse.example), a fictional AI knowledge layer for investors. One `index.html` with two views: the homepage and Pricing (hash route `#/pricing`, opened from "PRICING" in the footer). English copy verbatim. Page title "Metrik House". Build only from the specification below; do not add, change or "improve" anything.

## Rules
- Copy text verbatim: no paraphrasing, no shortening, no case changes, no punctuation changes (keep curly apostrophes in "firm’s", "team’s"). Do not fix original typos.
- Do not change numbers or prices: "$250/ month", "$1,250/ month", "Annual (save 20%)", "20k", "100k", "50", "75", "50%".
- Add nothing that is not in the specification: no extra sections, pages, buttons, forms, popups, newsletter, badges, eyebrow labels, marquee/ticker, arrow icons or decoration.
- The "Trusted by" logo grid and the Agent harness product screenshot were BLANK in every screenshot: build labelled placeholder blocks ("[IMAGE]"), never invented logos or screenshots.
- Do not build the cookie card. The small bottom-right cookie card did not cover the page; its text is recorded in §13 only.
- Pricing is built as a view: Individual $250/month, Business $1,250/month, Enterprise custom. "Monthly" is the selected (black) option of the toggle; the toggle does not change prices (not observed).
- "Optional tenant isola…" stays truncated as-is (covered by the cookie card); do not complete it.
- The Research headings "Enrich with external intelligence" and "Apply your firm’s criteria at scale" are built DIM / pale as observed — do not "fix" them to full black.
- No motion was verified (0 of 4 rows in §8A): build no fades, slides or hover animations. Terminal values in the Notes under §8A are documentation only.
- Colours are described in words: white page, dark navy-black header and footer bars, black headings, medium-grey body, pale blue pill labels, dark outlined buttons. Measured tokens (#07090d, #080b12, #0a33ff, #f6f7f8) may be used. Fonts: generic serif-like display for headings, generic sans for body, generic monospace where needed.
- Links other than "PRICING" (footer) and the "Metrik House" mark are non-functional (click behaviour not observed).

---

# Replica Specification

## §1 Identity
- Site name: Metrik House. Type: AI research platform for investment teams ("AI knowledge layer"). Address: metrikhouse.example.
- Observed 29 Nov 2026 on desktop: homepage loaded twice, full scroll, hover twice, second page opened, final reload once.
- Multi-page: homepage + Pricing (built as a view).
- Layout: dark header → centred hero → "Trusted by" (blank logo grid) → Research (three points) → Connectors → Agent harness → Signals → "Turn data into action" → Trust & Compliance (four items) → footer link columns → giant dark wordmark. Radius, max width and side padding were not recorded visually.

## §2 Header
- Verbatim: "Metrik House" / "Careers" / "Log in" / "Request a demo".
- Dark navy-black bar.

## §3 Hero
- Verbatim: "Turn what your business knows into its next opportunity" / "Metrik House is the AI knowledge layer for investors — turning fragmented knowledge into clear, measurable conviction." / "Request a demo →" / "A research platform built for investment teams. Metrik House transforms how firms source, evaluate, and monitor opportunities."
- The hero product shot stayed blank.

## §4 Trusted by
- Verbatim: "Trusted by".
- The logo grid below is BLANK WHITE (images never rendered); no brand names visible — labelled "[IMAGE]" placeholder blocks.

## §5 Research
- Verbatim: "Research" / "Your research, built to scale." / "Metrik House turns your investment process into a system — automating and compounding work to accelerate smarter decisions." / "Make internal knowledge agent-ready." / "Enrich with external intelligence" / "Apply your firm’s criteria at scale" / "Learn more".
- The last two headings appear very dim / pale in two separate screenshots.

## §6 Connectors
- Verbatim: "Connectors" / "Plug into the data sources you rely on." / "From CRMs and cloud storage to internal records and portfolio systems, Connectors sync your firm’s knowledge into one research-ready workspace." / "Explore Connectors".

## §7 Agent harness
- Verbatim: "Agent harness" / "Builds and runs on" (section heading).
- The product screenshot area below is BLANK — labelled "[IMAGE]" placeholder block.

## §8 Signals
- Verbatim: "Signals" / "Never miss a market move." / "Signals continuously track market movements and surface what matters, delivering timely alerts tuned to your thesis." / "Learn about Signals" / "Research platform".

## §9 Turn data into action
- Verbatim: "The AI knowledge layer for investors." / "Turn data into action".

## §10 Trust & Compliance
- Verbatim: "Trust & Compliance" / "Built for your team’s security" / "Our systems are designed with investment workflows in mind." / "SOC 2 Type II" / "Enterprise-grade security" / "SSO / SAML" / "Single sign-on" / "Role-based access" / "Granular permissions" / "Audit trails" / "Full activity logs".

## §11 Footer
- Verbatim: "Product" / "SIGNALS" / "CONNECTORS" / "PRICING" / "Company" / "CAREERS" / "CONTACT SALES" / "Resources" / "DOCUMENTATION" / "TRUST CENTER" / "Legal" / "TERMS OF SERVICE" / "PRIVACY POLICY" / "ACCEPTABLE USE" / "© COPYRIGHT 2026. ALL RIGHTS RESERVED." / "120 HARBOR LANE, SUITE 900" / "BAYPORT, NM 00000" / "Cookie settings" / giant wordmark "Metrik House".

## §12 Pricing view
- Verbatim: "Pricing" / "Annual (save 20%)" / "Monthly" (selected, black).
- Individual card verbatim: "Individual" / "$250/ month" / "Get started" / "Features" / "20k credits per month" / "Top-ups: 50 credits per dollar" / "Unlimited signals" / "Unlimited datasets" / "Individual Connectors".
- Business card verbatim: "Business" / "50% more top-up credits" / "$1,250/ month" / "Get started" / "100k credits per month" / "Top-ups: 75 credits per dollar" / "Unlimited signals" / "Unlimited datasets" / "Workspace Connectors" / "Team & Support" / "Unlimited team members" / "Optional onboarding call" / "Shared chat channel".
- Enterprise card verbatim: "Enterprise" / "Custom pricing" / "Contact us" / "All of Business, plus" / "Custom credit limits" / "Custom data sources" / "Advanced team analytics".
- Verbatim: "Metrik House Enterprise" / "The most powerful version of Metrik House" / "Custom seat count" / "Full role-based access controls" / "Domain auto-verification" / "SAML/OIDC SSO" / "Dedicated account team" / "In-depth onboarding" / "Optional tenant isola…" (truncated, covered by the cookie card).
- "FAQs" verbatim (11 questions, answers not observed): "What is a credit?" / "How many credits does running a typical cell use?" / "How much do credits cost?" / "How can I estimate how many credits a task will use?" / "What if my actual cost is different from my estimate?" / "Why does the number of credits used per cell vary?" / "How do included credits differ from top-up credits?" / "What happens when I run out of credits?" / "Do team members share the same usage?" / "What is a workflow?" / "What are the benefits of an enterprise plan?"

## §13 Cookie card (recorded, not built)
- Small, bottom-right, did not cover the page; no button clicked: "Cookie preferences" / "We use necessary cookies to run the site. You can also allow cookies that measure site usage and advertising performance." / "Privacy policy" / "Reject optional" / "Accept all" / "Customize".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Research headings "Enrich with external intelligence" and "Apply your firm’s criteria at scale" | Suspected fade-in; equally dim on first capture and after scrolling away and back | unverified | not recorded |
| 2 | Hover "Request a demo" / "Get started" | Black buttons | Brightens to dark grey; no motion | unverified | not recorded |
| 3 | Hover "Careers" / "Log in" | Header links | No visible change | unverified | not recorded |
| 4 | Scroll | Section headings, product images | Suspected fade/slide-in; images never rendered | unverified | not recorded |

Documented: 0 verified motions. Not observed: 4.

### Notes — measured terminal values (documentation only, never used to fill §8A)
- Stack: a static-site framework with a headless CMS component layer; two CSS files and one small JS bundle (no IntersectionObserver, reveal or fade code).
- Fonts in the source CSS: a light display face for headings (stand-in name "Sierra Display", weight 300–400) and a grotesque sans for body (stand-in name "Lakeside Grotesk", weight 500); mono = system monospace stack.
- Colour tokens: #07090d (dark tone background), #080b12 (dark text), #0a33ff (blue accent), #f6f7f8 / #f6f6f8 (light backgrounds), #fff.
- No width media queries: layout uses `clamp()` and container queries; display size `clamp(3.75rem,1.43rem + 9.52vw,10rem)`, section `clamp(2.5rem,1.87rem + 1.74vw,3.5rem)`. Body .9375rem.
- Radius literals .5rem, .25rem, 3px, full pill. Easing tokens `--mh-ease-hover` cubic-bezier(.33,0,.15,1), `--mh-ease-out-expo` cubic-bezier(.16,1,.3,1). Common transitions .15s–.4s; keyframes tab-progress, carousel-slide (durations not recovered), steps-spark .6s; counter .75s; accordion block-size .3s.
- No fade-in on scroll exists in the code; rows 1 and 4 stay unverified with no value; rows 2 and 3 have only the generic colour transition (.15s) as candidates.

## Responsive
- Only desktop was observed; tablet and mobile: not verified. Use fluid `clamp()` sizes and let grids collapse to one column on narrow screens without new content.

## What Does Not Exist
- No logos or product screenshots (blank areas become labelled placeholders).
- No cookie card in the build (text recorded in §13 only).
- No completion of "Optional tenant isola…"; no FAQ answers.
- No motion of any kind; no video.

## Build
- One `index.html`, inline CSS and JS only, generic font stacks, hash route `#/pricing` for Pricing and `#/` for home. Monthly/Annual toggle shows Monthly selected; clicking it changes nothing.
- `prefers-reduced-motion` respected. No external requests.

## Verify
- Copy matches §2–§12 verbatim; the two Research headings are dim; "Trusted by" and Agent harness show "[IMAGE]" placeholders.
- "PRICING" in the footer opens the Pricing view with three cards, the enterprise list and 11 FAQ questions.
- No cookie card, no motion, no `<video>`, no external URLs.
