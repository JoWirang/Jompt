# BeaconStack — AI Inference Infrastructure Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds technical SaaS landing pages exactly as observed: alternating pale sage and black bands, pill navigation, halftone graphics and data panels.

## Goal
Build a 1:1 replica of the BeaconStack homepage, a fictional company that continuously optimizes LLM inference (kernels, engines, serving stack). Page title "Inference that keeps getting better | BeaconStack". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Colours (visual estimates): pale sage `#D8E8DC` (hero, "Four ways to run", final CTA), black `#0A0A0A` (testimonials, Dedicated, Technology, footer), orange `#FF7A1A` (pixel-cloud ribbon, small accents), white `#FFFFFF` (cards, buttons), grey `#888888` (small body copy).
- Type: clean sans for everything; very large headline (≈48px, weight 500, max-width 760px); small uppercase labels; monospace-looking numbers in data panels ("230 TOK/S"). Generic font stacks only.
- Rounded cards (6px), pill buttons and nav. Dotted/halftone treatment for the giant "BeaconStack" wordmark.
- No photos of people; visuals are the pixel-cloud ribbon, halftone graphics, line charts and number panels.
- No pricing table, no cookie dialog, no loader. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
BeaconStack, beaconstack.example. Multi-page (Home, Blog, careers board); this build is the homepage.

## §2 Announcement Bar & Nav
Black pill bar: "BeaconStack raises $40M in Series A funding" + "Learn more". Floating dark pill nav, always visible: round mark "BeaconStack", "Product" (dropdown: Ways to run, Cases, Dedicated, Pricing), "Company" (Team, Careers, Manifesto, Brand Assets, Events), "Blog", moon theme toggle, white pill button "Open App".

## §3 Hero
Sage background with an orange/grey pixel-cloud ribbon along the bottom edge. Label "50T+ TOKENS OF CONTINUAL INFERENCE". Headline "Inference that keeps getting better". Sub-copy "BeaconStack learns how your workload behaves and continuously optimizes the serving stack for better performance, reliability, and efficiency." Buttons: dark "Bring us your workload", light "Start building →". Three-column strip: "engine tuned — 230 TOK/S", "kernels fused — 315 TOK/S", "traffic re-tuned — 400 TOK/S".

## §4 Testimonials (dark)
Quote carousel with "Pause" and "Next": Hale Brennan (Co-founder & CTO, Lumen Health); Jordan Fielding (Northgate Accelerator) — "BeaconStack is absolutely crushing Monolith Chips on latency!"; Bram Golding (Brightpath) — "lowered our inference costs by 50%"; Bluetide Cloud × BeaconStack — "11.33× faster on Ardent" for Orca 2.5. Slide 0.62s cubic-bezier(.33,.02,.16,1), 9s interval (auto-rotation not verified). Below: customer logo marquee (40s linear) with "Pause logo animation", showing "Evergrove Labs" and "Linzo".

## §5 Dedicated (dark)
Label "DEDICATED". Heading "The inference your product actually needs". Copy "Bring us your model, traffic shape, and latency target. BeaconStack tunes the full stack to your workload and keeps optimizing after it goes live." Big number "400 TOK/S". Cards: "Tailored to your traffic" (numbers 0.71 0.84 0.66 0.92 1.08 0.96 1.14 1.02 0.23 0.31 0.18 0.27); "The whole stack searched"; "Reliable by design"; "Never finished optimizing" with a line chart "FUSED / TUNED / RE-TUNED / ADAPTED" and "380/s".

## §6 Four Ways To Run (sage)
Heading "Four ways to run on BeaconStack." Cards: "Serverless" — "Pay per token for open models through a standard chat-compatible API." [Start building]; "Reserved" — "Reserve throughput for predictable traffic, backed by an uptime SLA." [Talk to sales]; "Dedicated" — "An isolated endpoint tuned to your model and traffic, with performance targets in your SLA." [Bring us your workload]; "Batch" tag "Coming soon" — "Asynchronous inference for large offline jobs." [Join the waitlist].

## §7 Technology (dark)
Label "BeaconStack TECHNOLOGY". Heading "Why across-the-stack optimization matters". Steps "01 Find the Bottlenecks", "02 Try Many Paths", "03 Ship the Measured Winner" with their copy. Halftone "BeaconStack" graphic. Grid "An agent reasoning across interacting layers" / "Real performance is not won at a single layer": "Heterogeneous by design" (chips Verdant V200/V300, Ardent A350X/A355X, Cloudyard Trainer, Searchwell TPUs); "Custom kernels per traffic shape" (VCL, ACL, Tridex, CKI); "Engine configs per workload" (Scheduler, KV cache, Runtime); "Decode strategy search" (Speculative Decode, FP8/FP4, Batching, Expert Sharding).

## §8 Final CTA & Footer
Label "YOUR WORKLOAD, OPTIMIZED". Heading "Find the fastest configuration for your workload". Copy "Bring your model and real traffic. BeaconStack profiles the full serving stack and deploys only verified improvements." Button "Bring us your workload". Black footer: PRODUCT (Pricing, Cases, Blog), COMPANY (Team, Careers, Manifesto, Brand Assets, Events, Info for AI), SOCIAL (Codehub, Linkline, Chirp), LEGAL (Privacy Policy, Terms of Service, Service Level Agreement, Security); box "Have questions? We'd be happy to chat. Email hello@beaconstack.example — Need help? Contact support"; "© 2026 BeaconStack. All rights reserved." with "SOC2 TYPE 2" and "HIPAA" badges; giant halftone wordmark; pixel-cloud strip at the very bottom.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Quote slide | Next / auto | 0.62s cubic-bezier(.33,.02,.16,1), 9s interval | Controls verified, auto-rotate not |
| 2 | Logo marquee | auto, Pause button | 40s linear infinite | Controls verified |
| 3 | Chart curves | auto | 8s linear infinite | From CSS |
| 4 | Navbar transition | scroll | 0.38s ease-out | From CSS |
| 5 | Hover | hover | 0.2s ease-out | From CSS |

## Responsive
Desktop 1919×998 observed. Breakpoints 1023px and 767px; headline 32px/34px on mobile; grids collapse to one column.

## What Does Not Exist
No pricing table ("Pay per token" without numbers), no contact form, no cookie dialog, no loader, no autoplay video, no people photos.

## Build
Single `index.html` in the order above. Links to "#".

## Verify
Compare section by section; list differences as No. | Section | Source | Replica | Fix | Priority.
