# Velora 148 — Design & Development Subscription Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds small service landing pages exactly as observed, copying text verbatim and inventing nothing.

## Goal
Build a 1:1 replica of Velora 148 (velora148.example), a fictional one-engineer monthly product design and development service for fast startups. The live homepage is covered by a centred closing modal over a blurred page. One `index.html` with views: home (modal + blurred page), About (`#/about`, modal), Blog (`#/blog`, no modal) and a 404 view (`#/contact`, `#/careers`, modal).

## Rules
- Copy short strings verbatim (headlines, buttons, prices). Long copy behind the modal was not legible and is summarised in one line, marked as a summary.
- Testimonials show names only; no quote text. FAQ shows the label and 14 collapsed rows; question titles were not recorded and are not invented, answers are not built.
- No email address, street address or phone anywhere.
- Video becomes a labelled panel. No loader or cookie banner.
- System sans-serif stack; white page, near-black text, light grey borders.

---

# Replica Specification

## §1 Identity
Name "Velora 148"; tab title "Velora 148 | Monthly product design & development for fast startups". Site type: design + development subscription landing (Tech & SaaS). /pricing redirects to the homepage; /contact and /careers are 404 pages; /blog is live without the modal.

## §2 Closing modal (fixed, centred, static)
H2 "Big news. I’ve joined ovenworks.example!"; two short paragraphs (summary: the founder has joined another studio and the service is closing); "Got something you want designed and built? Let’s bake it together."; buttons "Go to ovenworks" and "Close". "Close" hides the modal and un-blurs the page.

## §3 Header (behind the modal)
"velora148.example" wordmark; nav "Home", "Process", "About", "X".

## §4 Hero
H1 "Monthly product design & development for fast startups"; H2 "Ship like a team. Pay for one dev."; service chips "Velora 148", "Fullstack", "Mobile app", "Design systems", "Product design", "Animations"; buttons "Book a call" and "Or send an email". Labelled video panel.

## §5 Testimonials
Name only: "Ravi Kade — Research at Northlab AI" (quote text not verified).

## §6 Pricing
H2 "I charge $5,000 a month."; "One plan, billed every four weeks. You can cancel before any new cycle."; "Not ready for a full month? Start with a 1-week trial for $1,250."; "Referrals: 10% off every month, for you and a friend, as long as they stay."; comparison table (Velora 148 vs a full-time hire vs an agency; cells not recorded, shown as dashes).

## §7 Is one engineer enough? + FAQ
H2 "Is one engineer enough?" (summary: one senior operator can cover design and build for a startup). Label "FAQ" with 14 collapsed rows. Button "Send email".

## §8 Footer
"©2026 Velora 148"; "CodeHub"; nav "Home", "Process", "About", "Blog".

## §9 About view
H1 "Why Velora 148 exists"; H2 "Who's behind it"; "Deniz"; "Velora 148 engineer & product designer from Lisbon with 7 years of experience, worked with startups and founders from all around the world." Summary: led design at Gridform and contract work at Northlab AI.

## §10 Blog view (no modal)
H1 "Blog"; posts: "We shipped our work to Northlab AI, twice." — Oct 31, 2026; "Stop building AI-powered, start building AI-first" — Oct 23, 2026; "We should stop designing in Framewise" — Oct 23, 2026; "How to design and code a better form" — Oct 21, 2026; "How to design a bolder hero section" — Oct 21, 2026; "What is a design engineer?" — Oct 21, 2026; "Why your startup doesn't need a design team" — Oct 21, 2026.

## §11 404 view
H1 "Page not found"; "This page doesn’t exist, or it has moved."; "Go to the homepage".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Menu item entrance (opacity 0, translateY(-4px) → rest) | 0.26s | ease | Verified |
| 2 | Default transition | 0.15s | cubic-bezier(.4,0,.2,1) | Verified |
| 3 | Duration classes | 150–300ms | cubic-bezier(.4,0,.2,1) | Verified |
| 4 | Closing modal | static | — | Verified |
| 5 | Hover/focus, blog list, FAQ, reload | not recorded | not recorded | Not observed |

All motion off under `prefers-reduced-motion`.

## Responsive
Breakpoints at 640px and 768px; H1 40px, 48px from 640px; H2 28px. Build stacks everything in one column below 640px.

## What Does Not Exist
Pricing page, contact page, careers page, FAQ answers, testimonial quotes, email/address/phone, loader, cookie banner.

## Build
One self-contained `index.html`; inline CSS/JS; hash routing; CSS gradient video panel; no external requests.

## Verify
- Modal shows on home, About and 404; not on Blog; "Close" removes it.
- Short strings match verbatim; no invented FAQ or testimonial text.
- No external URLs or media tags.
