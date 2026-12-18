# Bramble Labs 79 — Creator Mini-Website Builder Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, white SaaS landing pages for creator tools, with product carousels, a product marquee and a cookie panel.

## Goal
Build a 1:1 replica of the Bramble Labs 79 home page (fictional, https://bramblelabs79.example): a mini website builder for creators to showcase, sell and grow. One `index.html`, home page only. English copy verbatim.

## Rules
- Copy short strings verbatim; long copy is summarised. Keep "Earn your first $dollar selling digital products" exactly as written.
- FAQ shows questions only with an "Answer not recorded" note. No subscription prices on the home page, no testimonials.
- Colour and type in words only: white background, black text, thin nav, grey faint logo row under the hero (unreadable — do not name logos), rounded cards (radii 20–64px). Neutral geometric sans; a handwritten script for small notes. Generic font stacks only.
- Videos are labelled panels. No `<video>`, no external images or resources.
- A cookie panel exists bottom right on the source (kept, summarised). Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Bramble Labs 79, mini website builder for creators. OnePageLove gallery. Sub-paths show a bare "Site not found." page; /about redirects to a claim-your-address onboarding (not built here).

## §2 Nav
Logo "Bramble Labs 79"; "Features", "Pricing", "Templates", "FAQs", "Login", "Create Bramble Labs 79 — for free", "Start".

## §3 Hero
H1 "A mini website for all your creators." Buttons "Build your site", "Explore templates"; notes "No credit card needed", "Free forever plan". Mini-site preview on the right. Faint grey logo row below.

## §4 The tools you need to start selling
Carousel with arrows (no autoplay observed): "Link-in-bio", "Online store", "Digital products", "Blogs", "Custom pages", "Portfolios".

## §5 More than link-in-bio. One site for everything you create
"Showcase your world in one place", "Build with no code", "Take payments in minutes", "Share with one link" (feature tabs with a 5s progress play bar).

## §6 Earn your first $dollar selling digital products
"Sell your product", "Sell in 30+ currencies, $0 fees", "Let your audience discover you where they already are".

## §7 See what sells — no spreadsheets needed
Grid "Top sellers" (10, also running as a 50s marquee): Gym program $99, Photo presets $39+, Habit Tracker $25+, New Fonts Free, Kid eBooks $105, Swift Shader $499, Sketch Brush $21, Recipes for dog lover $0+, Movie Sound Pack $105, Nomad Travel guide Free.

## §8 Grow — with no extra apps
Short section with an analytics card (chart cells load with stagger; digits pop in).

## §9 Frequently asked questions
"How much does Bramble Labs 79 cost?", "What is Bramble Labs 79?", "What is the difference between Bramble Labs 79 and other link in bio tools like LinkHub?", "Can I use Bramble Labs 79 as a website instead of a link in bio?", "Can I sell digital products on Bramble Labs 79?", "Do you offer a free plan?" — answers not recorded.

## §10 Ready to turn your audience into a business?
"Create Bramble Labs 79 — for free", "Start selling — it's free", "Free forever."

## §11 Footer
hello@bramblelabs79.example, "© 2026 Bramble Labs 79", "Bramble Labs 79 Ltd", links "Overview", "Pricing", "Compare Bramble Labs 79 vs LinkHub", "Terms", "Privacy", "AUP", "Cookie settings", "Bramble Labs 79 on X".

## §12 Cookie panel
Bottom right: "We use cookies" (body summarised), buttons "I accept", "I reject", "Customize".

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | Product marquee | 50s linear infinite | Verified |
| 2 | Slide up/down columns | 6s linear infinite | Verified |
| 3 | Name enter/leave | 0.56s cubic-bezier(.22,1,.36,1) | Verified |
| 4 | Tick fade-in | 0.3s ease-in-out | Verified |
| 5 | Chart cell load | 1.2s, stagger i × 0.12s, cubic-bezier(.6,.6,0,1) | Verified |
| 6 | Digit pop-in | 0.5s cubic-bezier(.34,1.45,.64,1) | Verified |
| 7 | Feature play bar | 5s linear | Verified |
| 8 | Default transition | 0.15s ease | Verified |

## Responsive
Breakpoints 500–1100px; hero stacks below 1000px; grids collapse to two then one column.

## What Does Not Exist
No subscription prices, no testimonials, no readable partner logos, no video.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks.

## Verify
Carousel arrows move; marquee loops; feature tabs auto-advance; FAQ rows toggle a note; cookie buttons dismiss the panel.
