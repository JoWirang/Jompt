# ClearLedger 21 — Scheduling Platform Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean SaaS marketing pages: white canvas, black pill buttons, large display headlines and product UI panels.

## Goal
Build a 1:1 replica of the ClearLedger 21 scheduling platform homepage (clearledger21.example) plus a second Pricing view inside the same `index.html` (clicking "Pricing" opens it; a back link returns home).

## Rules
- Copy text verbatim from this spec; do not complete text that is cut off.
- No cookie banner, pop-up or chat widget (none were seen). No login, no form submission.
- Sections skipped in observation (Agents, Trusted-by, Events, Discover, FAQ, final CTA) are not built.
- Fonts: a geometric display sans for headlines, a system sans for body, a mono stack for code (generic stacks only).
- Colours: white background, black text, black pill buttons; measured tokens #242424, #fafafa, #171717, #e5e7eb, accent blue #0b6bdb, green #19a874 / #4ade80; black footer.
- No video, no external images; screenshots and photos are CSS/SVG placeholders.

---

# Replica Specification

## §1 Identity
ClearLedger 21 — scheduling platform: booking meetings and calendar sync. English, no login gate, no age gate.

## §2 Header
Wordmark "ClearLedger 21"; nav "Products", "Use cases", "AI", "Features", "Resources", "Enterprise", "Pricing"; right "Talk to sales", "Sign in", black pill "Get started".

## §3 Hero
- Badge "NEW ClearLedger 21 launches v7".
- H1 "Where [photo] people / find [clock] the time to meet" (a small photo and an analog clock inline in the headline; the clock is static). Size 80px desktop / 60px / 42px tablet, max-width 980px.
- "Making time for millions of people every month."
- Buttons "Sign up with a work account", "Sign up with an office account", "Sign up with email. No credit card required."; link "For Agents: Read ClearLedger 21".
- Calendar panel: "Design review in 5m", "Mon 2 Nov 9:55", "November 2026", "Mon 30th", "12h 24h", "Intro call", "30m", "4:00 PM", "Mon 30".

## §4 Email section
- Top line cut at the edge: "a week of emails. Now it's one link." (show as cut).
- "Stop chasing a time over email" / "Four people, three time zones, eleven emails and still no slot." / "Send one link with your free hours" / "Let them pick the time" / "Payrollo spends 35% less time scheduling across support, sales and ops, and gets back more than 6,000 hours a week."
- Inbox panel: "Inbox", "4 unread"; rows "Felix Marlow 16:22 Re: sorry, that's 3am for me Could we do afternoon? I'm in Porto Nova this week.", "me 13:40 Re: does Thursday still work? 10am my time, so 4am for Felix?", "Clara Vane 11:03 Re: Re: Intro call? Thursday at 10 then? I'll send an invite.", "Felix Marlow 09:52 Re: Intro call? Sure. Thursday morning works for me.", "Clara Vane 09:14 Intro call? Hi both, could we find 30 minutes this week?".

## §5 App store
"Where your calendar goes" / "Let ClearLedger 21 fill the blanks. Share your availability, and ClearLedger 21 will sync your schedules and show real free times, so a meeting can happen without the extra steps." / "App store / Find the app that fits your workflows"; tiles "PlannerOne", "MeetBox", "ChatHub", "TrackLine", "PayStream", "CRMForce", "GrowthDesk", "NoteBase", "FlowLink"; "Browse all".

## §6 Wall of love
Three readable testimonials: "Love it. This is by far the most beautiful, intuitive, and well thought-out scheduling experience I have ever seen in my life." — Dana Avery; "This is by far the most beautiful and functional calendar app I've ever used." — Adam; "ClearLedger 21 is the fastest growing and most reliable company." — Jack. Other short cards were not transcribed: build as a placeholder card grid.

## §7 Enterprise
"Enterprise-grade scheduling for everyone." / "From individual users to the most demanding organisations." / "Talk to Sales" / "Learn more"; features "Unlimited calendar connections", "One-on-one onboarding", "SSO & SCIM", "SAML", "Directory Sync", "Advanced workflows", "Enterprise support", "Custom data retention", "White-label", "Custom domains".

## §8 Footer
Black multi-column footer. Columns include Products ("Book a meeting", "Event types", "Workflows", "Routing forms"), Resources ("Docs", "Blog", "Changelog", "Free scheduling tools", "Open source"), Developers ("SDK", "API docs", "Platform", "Embed", "Marketplace", "Community", "Download"), Company ("Pricing", "Privacy", "Terms", "DPA", "Security", "Careers", "Contact", "Press kit", "Customers"), Solutions ("For Sales", "For Recruiting", "For Support", "For Education", "For Marketing", "For Remote Teams"), Comparisons ("SlotPicker alternative", "PollTime alternative", "BookWell alternative"). "English", "Need support?", "Contact Support", "© 2026 ClearLedger 21, Inc. All rights reserved." Giant light wordmark "ClearLedger 21" at the bottom.

## §9 Pricing view
"Choose your ClearLedger 21 subscription"; Individuals "Free" "For you to get started with ClearLedger 21"; Teams "$12" "per user/month" "Save 25%" ("Most popular"); Organizations "$28" "per user/month" "Save 20%"; Enterprise "Custom" "Our solution for large companies"; buttons "Choose a plan"; links "Explore all features", "Compare all plans".

## §8A Motion Table
| # | Trigger | Element | Observed | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero analog clock | no change seen | not verified | not recorded |
| 2 | Hover | "Products" | no dropdown, no visible change | not verified | not recorded |
| 3 | Hover | "Get started" | no visible change | not verified | not recorded |
| 4 | Scroll | Section fade/reveal | mid-transition not captured | not verified | not recorded |
| 5 | Between loads | Inbox unread count | "4 unread" on load 1 | not verified | not recorded |
Terminal-only reference values: default transition 0.15s; hero hp-slot-in 0.4s cubic-bezier(.19,1,.22,1); hp-swap 0.2s ease-out; appear-up 0.5–0.7s.

## Responsive
Only desktop was checked. Use sensible stacking below 1024px and 640px; H1 steps 80 → 60 → 42px.

## What Does Not Exist
No cookie banner, pop-up or chat widget; Agents, Trusted-by, Events, Discover, FAQ and final CTA sections are not built; extra wall-of-love cards are not transcribed.

## Build
One self-contained `index.html` with inline CSS/JS, generic font stacks, CSS/SVG placeholders, `prefers-reduced-motion` support, no external resources; Pricing as a second view toggled by JS.

## Verify
- Header, hero, email, app store, wall of love, enterprise and footer appear in that order.
- Clicking "Pricing" shows the four plans with exact prices; back returns home.
- No `<video>`, `<audio>`, `<iframe>`, external fonts or http(s) resources.
