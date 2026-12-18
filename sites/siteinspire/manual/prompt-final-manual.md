# Vespera 100 — Brand Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds restrained, white, system-font brand studio sites with case-study grids, a journal and a fixed rotating badge.

## Goal
Build a 1:1 replica of Vespera 100 (vespera100.example), a fictional brand studio in San Francisco and Amsterdam. One `index.html` with hash views: home (title "Vespera 100 | The brand studio for ambitious ideas."), `#/about`, `#/contact` and `#/careers` (shared "Inquiries" template), and a 404 view for `#/pricing` and `#/blog` (title "Page not found | Vespera 100"). English copy verbatim.

## Rules
- Do not invent copy; summarised paragraphs stay summarised as below.
- White background, dark ink (#111), system sans stack; video areas pale grey (#e8e8e8); 404 area pale grey (#f0f0f0).
- The home H1 exists in structure but the hero showed only a blank white area with a centred "PLAY" control.
- The 404 view has no H1 or H2.
- All media are placeholders ("Unable to play media" on About videos); no `<video>`.
- Cookie banner (white, black border, bottom-left, every page, never dismissed in observation): build it, session-dismissable. A circular black badge with lettering "Vespera 100" is fixed bottom-right and slowly rotates (inferred).
- Motion (measured): ticker 42s linear; about intro fade .8s delay .2s and slide .8s delay .4s, cubic-bezier(.22,1,.36,1); blink cursor .7s step-end; journal logo reveal .6s delay .2s; filter pill .25s. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Vespera 100", brand studio; offices San Francisco and Amsterdam. No prices, no testimonials.

## §2 Header
Logo "Vespera 100"; nav About / Work / Contact / Careers.

## §3 Hero
H1 "The brand studio for ambitious ideas." (structural); blank white media area with a centred "PLAY" button.

## §4 Intro
H2 "The best brands are built on a strong foundation." — a brand studio that makes things people love and builds brands on a strong foundation.

## §5 Case Studies
"Case Studies" / "View all work". Eight cards (image, name, year, "Brand Identity", tagline, "VIEW CASE STUDY"): "In Your Hands" 2025 "A brand that's built to last."; "Volt Fusion" 2025 "Energizing a new era." (solid pale yellow-green card); "The Big One" 2025; "Kiro" 2024; "Pavo" 2024; "Framewise" 2024; "Aircurrent" 2024; "Sorrel" 2024 — all others with "A brand that's built to last."

## §6 Beliefs
H2 "We believe in brands that are bold, clear, and built to last." H3s: "We build identities that connect.", "We design experiences that people love.", "We build products. Not just brands.", "Our work is a reflection of the people we work with." Services: brand strategy, identity, naming, art direction, digital, motion and product work.

## §7 Journal
"Journal" / "View all". Entries with "2025 — Brand Strategy" and "READ MORE": "Why we rebranded" ("A new chapter for Vespera 100."), "What happens when a brand stops growing?", "What makes a brand feel alive?", "How to scale your brand: Lessons from Vespera 100", "Why is everyone obsessed with brand purpose?"

## §8 Studio and careers
H2 "Ambition takes many forms." H3 "Our Studio", "Our Team" — an intentionally small, independent team. H2 "Join us." with "Careers" / "Get in Touch"; then a large black blank band.

## §9 Footer
"Let's work together." / "Get in Touch" / "Sign up for our newsletter" / "PRIVACY POLICY", "TERMS OF USE", "COOKIES" / "SITE BY STUDIO EXAMPLE". No email, address or phone. Cookie banner: "We use cookies to improve your experience and measure site usage." "CUSTOMIZE" / "REJECT" / "ACCEPT".

## §10 Sub-views
- About: H1 "About Vespera 100"; Vespera 100 helps ambitious brands find their voice and build identities, with a studio approach covering strategy, design and craft; three video panels "Unable to play media".
- Contact: H1 "Inquiries", pills "CONTACT" (active) / "CAREERS"; pale blank area; "San Francisco" — "100 Example St, Suite 100, San Francisco, CA 00000" — hello@vespera100.example; "Amsterdam" — "Canalweg 10A, 0000 AA, Amsterdam, The Netherlands" — hello@vespera100.example; "Social links: Instagram, LinkedIn."
- Careers: same template, "CAREERS" active; "SAN FRANCISCO" — "Internship Program" — "LEARN MORE" — "Currently there are no full time positions at Vespera 100." — "Portfolios are invited by email:" hello@vespera100.example; H2 "Internship Program": a ~3–4 month programme in Autumn, Summer and Spring/Winter for students and emerging designers in the Harborside studio in San Francisco.
- 404: big "404", magnifier over a tilted "404 Error" label (SVG), "404 Error", "Back to home".

## §8A Motion Table
| # | Motion | Duration | Easing |
|---|---|---|---|
| 1 | Ticker | 42s infinite | linear |
| 2 | About intro fade / slide | .8s (delay .2s / .4s) | cubic-bezier(.22,1,.36,1) |
| 3 | Blink cursor | .7s | step-end |
| 4 | Video play-in | .5s delay .75s | not recorded |
| 5 | Journal logo reveal | .6s delay .2s | not recorded |
| 6 | Badge rotation | not recorded (inferred) | — |

## Responsive
Main breakpoint 48rem: grids to one column, nav collapses.

## What Does Not Exist
Prices, testimonials, phone numbers, H1/H2 on 404, playing video.

## Build
One `index.html`, inline CSS/JS, hash routing, placeholders, rotating SVG badge.

## Verify
Eight case cards, five journal entries, Inquiries template shared by contact/careers, no media tags or external requests.
