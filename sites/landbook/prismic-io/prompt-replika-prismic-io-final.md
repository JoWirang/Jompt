# LatticeCore Nine — Headless CMS SaaS Marketing Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean SaaS marketing pages: a thin announcement bar with a purple pill, a horizontal nav with three actions, an audience-tabbed hero with huge rounded bold type and a customer logo row.

## Goal
Build a 1:1 replica of what was observable on LatticeCore Nine (https://latticecorenine.example), a fictional CMS product. A "Privacy Settings" consent modal covered the page on every load after the first screenshot, so only the top bar, navigation, hero, logo row and the next heading were captured on the home page, and only the title area of Pricing. One `index.html` with two views: Home (`#/`) and Pricing (`#/pricing`). English copy verbatim.

## Rules
- Build only what was captured. Content below "Built for your brand.", the Pricing plan details, the footer and hover effects were not observed and are not built.
- Do not build the consent modal (its text is listed under What Does Not Exist only).
- Colours: pale off-white grey page, near-black text, purple "Webinar" pill, dark buttons with light text. Measured tokens: `#151515` (ink), `#fff`, `#f7f7f7` (surface), `#a4a4a4` and `#505050` (greys), `#0000001a` (hairlines), purple `#8e44ec`, green `#3bbb96`, orange `#ed6b22`.
- Type: a bold, upright, slightly rounded sans for headings and a plain upright sans for body and nav (original names not recorded; generic stacks only). Common sizes 1rem, .875rem, 1.75rem, .75rem, 1.5rem, 4rem, 1.25rem. Radii .75rem, 1rem, 20px, .25rem, 9999px, .5rem.
- Measured durations exist in CSS (.15s, .2s, .3s, .5s, .1s, .25s, 1s) with easings linear, cubic-bezier(.4,0,.2,1), ease-out, but none could be tied to an observed motion: keep the build static apart from 150ms colour transitions on buttons and tab switching. Breakpoints 400 / 420 / 640 / 768 / 1024 / 1280 / 1441 / 1920px.

---

# Replica Specification

## §1 Identity
- Name: LatticeCore Nine. URL: https://latticecorenine.example. Type: SaaS CMS product site — marketing home page plus an internal Pricing page. Language English. No login gate.
- Observed live on 29 Nov 2026, desktop, two loads, scroll, hover, a second page and a final reload. Text taken only from screenshots.

## §2 Announcement bar
Purple pill "Webinar" | "Can AI improve your website without breaking it? See how we built an AI brain for latticecorenine.example, live 3 Dec." | link "Save your spot".

## §3 Navigation
Logo "LatticeCore Nine" | "Platform" | "Solutions" | "Developers" | "Case studies" | "Resources" | "Pricing" | "Login" | "Get started" | "Request a demo". Only "Pricing" opens a view; the other items are inert.

## §4 Hero
Tabs "For Marketers" / "For Developers"; large heading "Prompt new pages."; line "No credit card required".

## §5 Logo row
"Rovelo" | "MARZENA" | "Mindwell" (drawn as text wordmarks).

## §6 Next heading
"Built for your brand." — cut at the bottom edge of the screenshot; nothing below it was observed.

## §7 Pricing view
Visible above the modal: eyebrow "LatticeCore Nine PRICING", heading "Simple plans from free to enterprise", switch "Monthly" / "Annually", plan names "Free", "Medium", "Platinum", "Enterprise", logos "PARCELO" | "Arcadeon" | "MARZENA" | "Rovelo". Plan details were covered and are not built (show the four plan names as headers only).

## §8A Motion Table
| No | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / scroll | Privacy Settings modal | Appears over the dimmed home page; no motion captured within one load; not built | Not verified | not recorded |
| 2 | Hover | Main interactive elements | Not tested — the modal covered the page | Not verified | not recorded |
| 3 | Load | Hero / page content | No change captured between screenshots in one load | Not verified | not recorded |

Verified: 0. Not verified: 3.

## Responsive
Only desktop was checked; other sizes not verified. Wrap the nav and stack the logo row on narrow screens.

## What Does Not Exist
Built content below "Built for your brand.", Pricing plan details, footer, hover effects, and the consent modal. For reference only, the modal read: "Privacy Settings" | "We use cookies to provide website functionality, to analyze traffic on our websites, personalize content, serve targeted advertisements, and to enable social media functionality." | "Read more..." | "Privacy policy" | "More Information" | "Decline All" | "Accept and close" | "Powered by ConsentHub Consent Management".

## Build
One self-contained `index.html`, inline CSS and JS, hash views Home and Pricing, working hero tabs and Monthly/Annually switch (visual state only), generic font stacks, no external requests.

## Verify
- Home shows exactly: announcement bar → nav → tabs → "Prompt new pages." → "No credit card required" → three logos → "Built for your brand." and nothing more.
- Pricing shows the title area, the switch, four plan names and four logos only.
- No consent modal, no footer, no `<video>`, no external requests.
