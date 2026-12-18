# Note & Type Group — Website Studio and Templates (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds motion-led studio sites: black hero and footer, light middle sections, tight grotesque headlines and scroll-driven pinned moments.

## Goal
Rebuild the one-page site of Note & Type Group, a fictional studio that designs websites on the fictional platform "Canvasly" (notetypegroup.example), as one `index.html`, with a generic platform 404 for `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`. Title "Note & Type Group — Canvasly Website Design & Templates".

## Rules
- Copy text verbatim; keep prices. No price for the implementation service.
- Only three of five testimonials were captured: do not invent the other two.
- Gallery projects have no titles. The reel is not playable.
- No cookie dialog or forms. The hamburger menu content was not observed.
- Screenshots, project images and the laptop are labelled placeholders.

---

# Replica Specification

## §1 Colours and type
Black #0A0A0A, white, off-white #F2F2F0, pale grey #D8D8D8 footer wordmark, green #22C55E availability dot, grey #888888. Tight large grotesque; outline "PLAY REEL". Radii pill, 40px, 12px. H1 88px desktop, 40px mobile.

## §2 Loader and header
Black loader: centred template image that changes, large counter 0% → 100%. Floating black pill header: "Note & Type Group", hamburger, "Get in touch".

## §3 Hero
Pill "Official Canvasly Expert"; "Turning ideas into high — impact Canvasly websites"; "Note & Type Group creates motion-rich, interactive websites that engage users and boost conversions."; green dot "Available for new projects" (twice); "For inquiries / hello@notetypegroup.example"; "Scroll for more". A fanned tilted collage of site screenshots behind (including "FORM STUDIO" and "We Design Dream Buildings").

## §4 Reel and about
"PLAY REEL", "[ 00:44 ]", round "PLAY" over a grey project image. "About": "You’ve already built something great… it deserves a website that matches the work you’ve put in. Note & Type Group has everything you need to make that happen." "Project completed / 15+" "We've designed and shipped websites for founders, SaaS companies, and agencies around the world." "Selected Work" gallery.

## §5 "Our Services" (sticky)
Black rounded panel of scrolling screenshots at right; services switch with scroll, list bottom right:
- "Landing Page" — "Starting from $4,000", 1–2 weeks, "1 page + CMS".
- "Marketing Site" — "Starting from $6,000", 2–4 weeks, "5+ pages".
- "Motion Design" — "Starting from $3,000", 1–2 weeks, "Video, explainer, or animation", "Motion that makes your product feel alive and trustworthy…".
Each "Start a project".

## §6 Testimonials (pinned)
Words darken from grey to black as you scroll, then fade. Indicators 1–5.
Tom Haller, OpenGrid: "I'm thrilled with how the final website turned out — just as I envisioned it… 10/10 would recommend!"; Aman Chand, BEYOND: about a Web3/crypto landing page for beyondtrade.example with staged payments; LumenCee Studio: "Note & Type Group is really professional, dedicated and thoughtful…".

## §7 Featured templates
Full-screen scroll carousel: central laptop, rotating dial 1–5, all $99: "1 Orbitra (Agency)", "2 Finlume (Finance)", "3 Intellix (AI)", "4 AURUM (Agency)", "5 Jamie Nolen (Portfolio)". "View all templates".

## §8 FAQ
"Question before you decide." / "Ask a question": "Who is this for?", "What do you actually help with?", "Are you a designer, or do you also build the site?", "Can you build my site from scratch?", "How much does it cost?", "How fast can you start?", "How do we work together day to day?", "What happens after the site launches?". Answers (summarised): founders, SaaS teams and agency owners wanting a site that looks like a $10k build without a $10k timeline; four services (landing pages, marketing sites, motion, Canvasly implementation); design and build both in Canvasly, no developer handoff; from an idea, deck or product; landing pages from $4k, marketing sites $6k, fixed price up front, no hourly billing; usually can start right away; kickoff call, async updates, review round; "No. Every project includes 2 weeks of support after launch for any fixes…".

## §9 CTA and footer
"Let’s get started!" with "Start a project" (blurs in and out). "For Inquiries: hello@notetypegroup.example", "Prefer to talk? Book a 30-minute call", Index "Home", "Store", "Contact"; Socials "Twitter (X)", "Instagram", "Thread", "Folio"; back-to-top arrow; giant wordmark; "Designed by LumenCee Studio".

## §10 404
Plain white: small platform mark, "Page not found", "This page doesn’t exist or has moved.", "Back to home".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Loader count and changing image | load | not recorded | verified |
| 2 | Hero collage parallax | scroll | — | verified |
| 3 | Service switching | scroll | — | verified |
| 4 | Testimonial words | scroll | 200ms ease-out | verified |
| 5 | Template carousel and dial | scroll | — | verified |
| 6 | CTA blur | scroll | — | verified |
| 7 | Text shimmer | time | 3s linear | measured |

## Responsive
Breakpoints 810px and 1200px: panels stack, the dial sits below the laptop.

## What Does Not Exist
Cookie dialog, forms, real sub-pages, playable video.

## Build
One `index.html`, inline CSS/JS, labelled placeholders. Reduced motion: no loader, all words dark, no pins.

## Verify
- Three services with their prices switch while pinned; five templates at $99.
